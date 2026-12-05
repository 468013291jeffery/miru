// /api/events — product analytics + the exportable ledger.
//
// POST {events:[{name, props, at}]}                    batch up to 50
// GET  ?days=7                                          counts by event name (admin)
// GET  ?summary=1&days=&work=                           funnel / choice mix / chapter duration (admin)
// GET  ?export=csv&days=&work=&limit=                   the raw ledger as CSV (admin)
//
// The two GET views are built by api/_ledger.js, which is pure (no db, no clock) so the
// numbers can be checked offline: node tools/ledger-selftest.mjs
const L = require('./_lib');
const LED = require('./_ledger');

// props is stored as jsonb: never truncate the JSON *string* (that produces invalid json and
// fails the whole batch). Shrink the payload instead, and say so in the row.
function propsFor(p) {
  /* 2026-11-27 闪退堆栈太长时只截堆栈本身，别让整条记录退化成只剩 _trunc */
  if (p && typeof p.trace === 'string' && JSON.stringify(p).length > 2000) { p = Object.assign({}, p); while (p.trace.length > 200 && JSON.stringify(p).length > 1990) p.trace = p.trace.slice(0, p.trace.length - 100); }
  let s = JSON.stringify(p || {});
  if (s.length <= 2000) return s;
  const keep = {};
  for (const k of ['wid', 'ch', 'sess', 'key', 'ending', 'ms', 't', 'sku']) if (p && p[k] != null) keep[k] = p[k];
  keep._trunc = 1;
  s = JSON.stringify(keep);
  return s.length <= 2000 ? s : JSON.stringify({ _trunc: 1, wid: (p && p.wid) || null });
}

/* 2026-11-30 · 老板：后台要能看到用户的 IP、设备、地区。从 UA 粗略认出系统 / 机型 / App 还是网页。 */
function devOf(ua) {
  ua = String(ua || '');
  const os = /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) ? 'iPad' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Macintosh|Mac OS X/.test(ua) ? 'Mac' : /Linux/.test(ua) ? 'Linux' : '其他';
  const v = (ua.match(/Android ([\d.]+)/) || ua.match(/(?:iPhone|CPU) OS (\d+[_\d]*)/) || [])[1];
  const m = (ua.match(/Android [\d.]+; ([^;)]+?)(?: Build|\))/) || [])[1];
  const app = /; wv\)|MIRUApp|Capacitor/i.test(ua) ? 'App' : 'Web';
  return [os + (v ? ' ' + String(v).replace(/_/g, '.') : ''), m && m.trim() !== 'K' ? m.trim() : '', app].filter(Boolean).join(' · ');
}

module.exports = L.wrap(async (req, res) => {
  if (!L.cors(req, res, 'GET, POST, OPTIONS')) return;
  const sql = await L.db();
  const q = req.query || {};

  if (req.method === 'GET') {
    if (!L.isAdmin(req)) return L.bad(res, 'admin only', 403);
    const days = Math.min(Number(q.days) || 7, 90);
    const wid = q.work ? String(q.work) : null;

    if (q.export === 'csv' || q.summary) {
      const lim = Math.min(Number(q.limit) || (q.export === 'csv' ? 200000 : 50000), 500000);
      const args = [String(days)];
      let where = "at > now() - ($1 || ' days')::interval";
      if (wid) { args.push(wid); where += ` AND props->>'wid' = $${args.length}`; }
      args.push(lim);
      const rows = await sql(`SELECT user_id, name, props, at FROM events WHERE ${where} ORDER BY at LIMIT $${args.length}`, args);
      if (q.export === 'csv') {
        res.setHeader('Content-Type', 'text/csv; charset=utf-8');
        res.setHeader('Content-Disposition', `attachment; filename="miru-ledger-${days}d${wid ? '-' + wid : ''}.csv"`);
        res.setHeader('Cache-Control', 'no-store');
        return res.status(200).send(LED.csv(rows));
      }
      return L.send(res, 200, Object.assign({ days, work: wid, rows: rows.length },
        LED.summary(rows),
        { retention: LED.retention(rows), gates: LED.gates(rows, Number(q.chapter) || 3) }));
    }

    const r = await sql(`SELECT name, count(*)::int AS n, count(DISTINCT user_id)::int AS users FROM events WHERE at > now() - ($1 || ' days')::interval GROUP BY name ORDER BY n DESC`, [String(days)]);
    return L.send(res, 200, { days, events: r });
  }

  let u = L.who(req);
  if ((req.headers.authorization || '').trim()) { u = await L.needActive(req, res); if (!u) return; }
  const b = L.jsonBody(req);
  const evs = (Array.isArray(b.events) ? b.events : []).slice(0, 50);
  /* 幂等（2026-10-25）：事件可以带一个 `idem` 键（例如 `choice:gala:3:A`）。
     同一个键重复上报只落一条 —— 客户端重试、多设备同时上报都不会把流水写花。
     没带键的事件照旧全收（`key` 为 NULL 的事件之间不会互相冲突）。
     DDL（key 列 + 部分唯一索引）在 _lib.js 的建表清单里，老库下次请求时自动补上。 */
  let dupes = 0;
  for (const e of evs) {
    const k = (e && e.idem) ? String(e.idem).slice(0, 120) : null;
    const r = await sql('INSERT INTO events (user_id, name, props, key) VALUES ($1,$2,$3::jsonb,$4) ON CONFLICT (key) DO NOTHING RETURNING id',
      [u ? u.uid : null, String(e.name || '').slice(0, 40), propsFor(e.props), k]);
    if (k && (!r || !r.length)) dupes++;
  }
  /* 2026-11-30 · 登录用户每天每个 IP 记一条 seen（IP、地区、设备、UA），同一天同一 IP 只记一次 */
  if (u) { try { const ip = L.ip(req) || '', ua = String(req.headers['user-agent'] || '').slice(0, 300), day = new Date().toISOString().slice(0, 10); let cc = ''; try { cc = (L.region(req) || {}).code || ''; } catch (_) {} await sql('INSERT INTO events (user_id, name, props, key) VALUES ($1,$2,$3::jsonb,$4) ON CONFLICT (key) DO NOTHING', [u.uid, 'seen', JSON.stringify({ ip, cc, dev: devOf(ua), ua }), ('seen:' + u.uid + ':' + day + ':' + ip).slice(0, 120)]); } catch (_) {} }
  L.send(res, 200, { n: evs.length, dupes });
});
