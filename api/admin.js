// /api/admin?r=<route> — MIRU operations console API (one function, routed; the Hobby plan allows 12 functions)
// Auth: POST r=login {username,password} → bearer token (12h). First run: username "admin" + the ADMIN_KEY env value creates the owner.
//       X-Admin-Key: <ADMIN_KEY> also works (owner, for scripts).
// Roles: owner · admin · reviewer · support · analyst (see L.ROLES). Every write is recorded in audit_log.
const L = require('./_lib');
const GEO = require('./_geo');
const LED = require('./_ledger');
const TR = require('./_transcript');

const PAGE = q => { const size = Math.min(Math.max(Number(q.size) || 20, 1), 200), page = Math.max(Number(q.page) || 1, 1); return { size, page, off: (page - 1) * size }; };
const like = s => '%' + String(s || '').replace(/[%_\\]/g, m => '\\' + m) + '%';
const deny = (res) => L.bad(res, '没有权限 / forbidden', 403);
const userOut = u => ({ id: u.id, email: u.email, name: u.name, provider: u.provider || (u.email ? 'email' : 'guest'), status: u.status || 'active', ban_reason: u.ban_reason, ban_until: u.ban_until, lang: u.lang, platform: u.platform, avatar: u.avatar, note: u.note, created_at: u.created_at, last_seen: u.last_seen, gems: u.gems == null ? undefined : u.gems, works: u.works == null ? undefined : u.works, google: !!u.google_sub, apple: !!u.apple_sub, ip: (u.seen_last || {}).ip || '', cc: (u.seen_last || {}).cc || GEO.geo((u.seen_last || {}).ip) || '', dev: (u.seen_last || {}).dev || '', ua: (u.seen_last || {}).ua || '', first_ip: (u.seen_first || {}).ip || '' });

async function grant(sql, uid, n, reason) {
  await sql('INSERT INTO wallet (user_id, gems) VALUES ($1, 0) ON CONFLICT DO NOTHING', [uid]);
  const r = await sql('UPDATE wallet SET gems=GREATEST(0,gems+$2), updated_at=now() WHERE user_id=$1 RETURNING gems', [uid, n]);
  await sql('INSERT INTO ledger (user_id, delta, reason, key, balance) VALUES ($1,$2,$3,$4,$5)', [uid, n, String(reason).slice(0, 40), 'admin:' + L.newId(), r[0] ? r[0].gems : 0]);
  return r[0] ? r[0].gems : 0;
}

module.exports = L.wrap(async (req, res) => {
  if (!L.cors(req, res, 'GET, POST, OPTIONS')) return;
  const sql = await L.db(); const q = req.query || {}; const r = String(q.r || ''); const b = req.method === 'POST' ? L.jsonBody(req) : {};
  /* 2026-11-24 · 初始密码：管理员批量设的密码只能用来第一次登录，登录后必须先改密码才能用后台（名单存 config.admin_must_change） */
  const mustList = async () => { try { const v = (await sql("SELECT value FROM config WHERE key='admin_must_change'"))[0]; return Array.isArray(v && v.value) ? v.value : []; } catch (_) { return []; } };
  const setMust = async (ids, on) => { const cur = new Set(await mustList()); ids.forEach(i => on ? cur.add(i) : cur.delete(i)); await sql("INSERT INTO config (key, value, updated_by, updated_at) VALUES ('admin_must_change', $1::jsonb, 'system', now()) ON CONFLICT (key) DO UPDATE SET value=EXCLUDED.value, updated_at=now()", [JSON.stringify([...cur])]); };

  /* ---------- sign in ---------- */
  if (r === 'login') {
    const username = String(b.username || '').trim().toLowerCase(), pw = String(b.password || '');
    if (!(await L.bump('adminlogin:' + (L.ip(req) || username), 'adminlogin', 20))) return L.bad(res, '尝试次数过多，请稍后再试', 429);
    const n = await sql('SELECT count(*)::int AS n FROM admins');
    if (!n[0].n) {
      if (username !== 'admin' || !process.env.ADMIN_KEY || pw !== process.env.ADMIN_KEY) return L.bad(res, '首次登录：用户名 admin，密码为 ADMIN_KEY', 401);
      await sql('INSERT INTO admins (id, username, pass, name, role, created_by) VALUES ($1,$2,$3,$4,$5,$6)', [L.newId('ad_'), 'admin', L.hashPass(pw), '超级管理员', 'owner', 'bootstrap']);
    }
    const a = (await sql('SELECT * FROM admins WHERE username=$1', [username]))[0];
    if (!a || !L.checkPass(pw, a.pass)) return L.bad(res, '用户名或密码错误', 401);
    if (a.status !== 'active') return L.bad(res, '该管理员账号已停用', 403);
    await sql('UPDATE admins SET last_login=now() WHERE id=$1', [a.id]);
    await L.audit(sql, a, 'login', 'admin', a.id, {}, req);
    return L.send(res, 200, { token: L.adminToken(a), admin: { id: a.id, username: a.username, name: a.name, role: a.role }, perms: L.ROLES[a.role], must_change: (await mustList()).includes(a.id) });
  }

  const A = await L.whoAdmin(req);
  if (!A) return L.bad(res, '请先登录后台', 401);
  const need = p => { if (!L.can(A.role, p)) { deny(res); return false; } return true; };
  const log = (action, kind, id, detail) => L.audit(sql, A, action, kind, id, detail, req);
  const MUST = (await mustList()).includes(A.id);
  if (MUST && r !== 'me' && r !== 'password') return L.bad(res, '请先修改初始密码 / change your initial password first', 403);

  if (r === 'me') return L.send(res, 200, { admin: { id: A.id, username: A.username, name: A.name, role: A.role }, perms: L.ROLES[A.role], must_change: MUST });
  if (r === 'password') {
    if (A.id === 'key') return L.bad(res, 'ADMIN_KEY 不能在这里改');
    const a = (await sql('SELECT * FROM admins WHERE id=$1', [A.id]))[0];
    if (!L.checkPass(String(b.old || ''), a.pass)) return L.bad(res, '原密码不正确', 401);
    if (String(b.password || '').length < 8) return L.bad(res, '新密码至少 8 位');
    if (String(b.password) === String(b.old || '')) return L.bad(res, '新密码不能和原密码一样');
    const up = await sql('UPDATE admins SET pass=$2, tv=COALESCE(tv,0)+1 WHERE id=$1 RETURNING *', [A.id, L.hashPass(String(b.password))]);
    await setMust([A.id], false);
    await log('change_password', 'admin', A.id);
    return L.send(res, 200, { token: L.adminToken(up[0]) });
  }
  /* 2026-11-24 编剧（及所有后台账号）自己改用户名 / 笔名。用户名唯一，改完发新 token。 */
  if (r === 'profile') {
    if (A.id === 'key') return L.bad(res, 'ADMIN_KEY 账号不能改');
    const a = (await sql('SELECT * FROM admins WHERE id=$1', [A.id]))[0]; if (!a) return L.bad(res, '账号不存在', 404);
    const username = b.username == null ? a.username : String(b.username).trim().toLowerCase(), name = b.name == null ? a.name : String(b.name).trim().slice(0, 30);
    if (!/^[a-z0-9_.-]{3,30}$/.test(username)) return L.bad(res, '用户名 3–30 位：小写字母、数字、下划线、点、横线');
    if (!name) return L.bad(res, '笔名不能为空');
    if (username !== a.username && (await sql('SELECT 1 FROM admins WHERE username=$1 AND id<>$2', [username, a.id]))[0]) return L.bad(res, '这个用户名已经有人用了');
    const up = await sql('UPDATE admins SET username=$2, name=$3 WHERE id=$1 RETURNING *', [a.id, username, name]);
    await log('admin_profile', 'admin', a.id, { from: a.username, to: username, name });
    return L.send(res, 200, { token: L.adminToken(up[0]), admin: { id: up[0].id, username: up[0].username, name: up[0].name, role: up[0].role } });
  }

  /* ---------- dashboard ---------- */
  if (r === 'dashboard') {
    if (!need('dashboard')) return;
    const k = (await sql(`SELECT
      (SELECT count(*) FROM users WHERE status IS DISTINCT FROM 'deleted')::int AS users,
      (SELECT count(*) FROM users WHERE provider IN ('email','google','apple') AND status IS DISTINCT FROM 'deleted')::int AS registered,
      (SELECT count(*) FROM users WHERE created_at >= CURRENT_DATE)::int AS new_today,
      (SELECT count(*) FROM users WHERE created_at >= CURRENT_DATE - 1 AND created_at < CURRENT_DATE)::int AS new_yesterday,
      (SELECT count(*) FROM user_days WHERE day = CURRENT_DATE)::int AS dau,
      (SELECT count(*) FROM user_days WHERE day = CURRENT_DATE - 1)::int AS dau_yesterday,
      (SELECT count(DISTINCT user_id) FROM user_days WHERE day > CURRENT_DATE - 7)::int AS wau,
      (SELECT count(DISTINCT user_id) FROM user_days WHERE day > CURRENT_DATE - 30)::int AS mau,
      (SELECT count(*) FROM users WHERE status='banned')::int AS banned,
      (SELECT coalesce(sum(price_cents),0) FROM orders WHERE status='paid' AND at >= CURRENT_DATE)::int AS revenue_today,
      (SELECT coalesce(sum(price_cents),0) FROM orders WHERE status='paid' AND at > now() - interval '30 days')::int AS revenue_30d,
      (SELECT count(*) FROM orders WHERE status='paid' AND at > now() - interval '30 days')::int AS orders_30d,
      (SELECT count(DISTINCT user_id) FROM orders WHERE status='paid')::int AS payers,
      (SELECT count(*) FROM orders WHERE test)::int AS test_orders,
      (SELECT coalesce(sum(-delta),0) FROM ledger WHERE delta<0 AND at >= CURRENT_DATE)::int AS gems_spent_today,
      (SELECT coalesce(sum(gems),0) FROM wallet)::int AS gems_outstanding,
      (SELECT count(*) FROM works WHERE status='live')::int AS works_live,
      (SELECT count(*) FROM works WHERE status='pending')::int AS works_pending,
      (SELECT count(*) FROM assets WHERE status='review')::int AS assets_review,
      (SELECT count(*) FROM reports WHERE status IS DISTINCT FROM 'resolved' AND status IS DISTINCT FROM 'dismissed')::int AS reports_open,
      (SELECT coalesce(sum((props->>'cost')::numeric),0) FROM events WHERE name='llm_cost' AND at >= CURRENT_DATE)::float AS ai_cost_today,
      (SELECT coalesce(sum((props->>'n')::int),0) FROM events WHERE name='llm_cost' AND at >= CURRENT_DATE)::int AS ai_turns_today,
      (SELECT coalesce(sum((props->>'costN')::int),0) FROM events WHERE name='llm_cost' AND at >= CURRENT_DATE)::int AS ai_priced_today,
      (SELECT coalesce(sum((props->>'pt')::bigint + (props->>'ct')::bigint),0) FROM events WHERE name='llm_cost' AND at >= CURRENT_DATE)::bigint AS ai_tokens_today,
      (SELECT coalesce(sum((props->>'cost')::numeric),0) FROM events WHERE name='llm_cost' AND at > now() - interval '30 days')::float AS ai_cost_30d`))[0];   /* 2026-12-05 成本面板：llm_cost 事件由 /api/longcat 每分钟汇总写入 */
    /* 2026-10-31 · 收口：dashboard 原来一道闸管全部 —— 只要角色带 dashboard，就能读到收入 / 订单 / 钻石存量。
       给外部编剧开 writer 账号之前先拆开（Ann 10-31：「他们剧本他们自己审」，但没人该看这个月流水）。
       缺的键直接删，不置 0 —— 0 会被读成「今天没收入」，那比不显示更糟。 */
    const seeMoney = L.can(A.role, 'orders'), seeGems = L.can(A.role, 'gems');
    if (!seeMoney) for (const f of ['revenue_today', 'revenue_30d', 'orders_30d', 'payers', 'test_orders', 'ai_cost_today', 'ai_turns_today', 'ai_priced_today', 'ai_tokens_today', 'ai_cost_30d']) delete k[f];
    if (!seeGems) for (const f of ['gems_spent_today', 'gems_outstanding']) delete k[f];
    const series = await sql(`SELECT d::date AS day,
      (SELECT count(*) FROM users WHERE created_at >= d AND created_at < d + interval '1 day')::int AS new_users,
      (SELECT count(*) FROM user_days WHERE day = d::date)::int AS dau,
      (SELECT coalesce(sum(-delta),0) FROM ledger WHERE delta<0 AND at >= d AND at < d + interval '1 day')::int AS gems_spent,
      (SELECT coalesce(sum(price_cents),0) FROM orders WHERE status='paid' AND at >= d AND at < d + interval '1 day')::int AS revenue,
      (SELECT coalesce(sum((props->>'cost')::numeric),0) FROM events WHERE name='llm_cost' AND at >= d AND at < d + interval '1 day')::float AS ai_cost,
      (SELECT coalesce(sum((props->>'n')::int),0) FROM events WHERE name='llm_cost' AND at >= d AND at < d + interval '1 day')::int AS ai_turns
      FROM generate_series(CURRENT_DATE - 13, CURRENT_DATE, interval '1 day') d ORDER BY d`);
    if (!seeMoney) series.forEach(r => { delete r.revenue; delete r.ai_cost; delete r.ai_turns; });
    if (!seeGems) series.forEach(r => delete r.gems_spent);
    const retention = await sql(`SELECT d::date AS day,
      (SELECT count(*) FROM users u WHERE u.created_at >= d AND u.created_at < d + interval '1 day')::int AS cohort,
      (SELECT count(*) FROM users u JOIN user_days x ON x.user_id=u.id AND x.day = d::date + 1 WHERE u.created_at >= d AND u.created_at < d + interval '1 day')::int AS d1,
      (SELECT count(*) FROM users u JOIN user_days x ON x.user_id=u.id AND x.day = d::date + 7 WHERE u.created_at >= d AND u.created_at < d + interval '1 day')::int AS d7
      FROM generate_series(CURRENT_DATE - 14, CURRENT_DATE - 1, interval '1 day') d ORDER BY d`);
    const funnelNames = ['app_open', 'auth_view', 'login', 'taste_done', 'hook_play', 'story_start', 'chapter_done', 'talk', 'store_open', 'purchase', 'publish'];
    const f = await sql("SELECT name, count(DISTINCT user_id)::int AS users, count(*)::int AS n FROM events WHERE at > now() - interval '7 days' AND name = ANY($1) GROUP BY name", [funnelNames]);
    const funnel = funnelNames.map(n => Object.assign({ name: n, users: 0, n: 0 }, f.find(x => x.name === n) || {}));
    const topWorks = await sql("SELECT id, title, author_name, plays, likes FROM works WHERE status='live' ORDER BY plays DESC LIMIT 5");
    const providers = await sql("SELECT coalesce(provider,'guest') AS provider, count(*)::int AS n FROM users WHERE status IS DISTINCT FROM 'deleted' GROUP BY 1");
    const langs = await sql("SELECT coalesce(lang,'?') AS lang, count(*)::int AS n FROM users GROUP BY 1 ORDER BY 2 DESC LIMIT 8");
    /* 2026-12-02 · 用户地区分布（geo230）：每个用户第一次登录记下的 IP → 国家（老记录没有国家码的用本地 IP 库补），算占比；近 30 天新注册的单独算一份。 */
    let geo = null;
    try {
      const rows = await sql("SELECT DISTINCT ON (e.user_id) e.user_id, e.props->>'ip' AS ip, e.props->>'cc' AS cc, u.created_at FROM events e JOIN users u ON u.id=e.user_id WHERE e.name='seen' AND u.status IS DISTINCT FROM 'deleted' ORDER BY e.user_id, e.at ASC");
      const all = {}, d30 = {}; let known = 0, t30 = 0; const since = Date.now() - 30 * 864e5;
      rows.forEach(r => { let c = String(r.cc || '').slice(0, 2).toUpperCase() || GEO.geo(r.ip); if (!c || c === 'ZZ') c = '?'; else known++; all[c] = (all[c] || 0) + 1; if (new Date(r.created_at).getTime() >= since) { d30[c] = (d30[c] || 0) + 1; t30++; } });
      const list = o => Object.entries(o).map(([cc, n]) => ({ cc, n })).sort((a, b) => b.n - a.n);
      geo = { total: rows.length, known, all: list(all), d30: list(d30), t30, db: GEO.geoReady() };
    } catch (_) {}
    return L.send(res, 200, { kpi: k, series, retention, funnel, topWorks, providers, langs, geo, payTest: process.env.PAY_TEST === '1' });
  }

  /* ---------- users ---------- */
  if (r === 'users') {
    if (!need('users')) return; const p = PAGE(q); const args = []; let w = '1=1';
    if (q.q) { args.push(like(q.q)); w += ` AND (u.id ILIKE $${args.length} OR u.email ILIKE $${args.length} OR u.name ILIKE $${args.length})`; }
    if (q.status) { args.push(String(q.status)); w += ` AND coalesce(u.status,'active') = $${args.length}`; }
    if (q.provider) { args.push(String(q.provider)); w += ` AND coalesce(u.provider,'guest') = $${args.length}`; }
    const order = { last_seen: 'u.last_seen DESC NULLS LAST', gems: 'gems DESC NULLS LAST', created: 'u.created_at DESC' }[q.sort] || 'u.created_at DESC';
    const total = (await sql(`SELECT count(*)::int AS n FROM users u WHERE ${w}`, args))[0].n;
    const rows = await sql(`SELECT u.*, w.gems, (SELECT count(*) FROM works x WHERE x.author=u.id)::int AS works, (SELECT props FROM events e WHERE e.user_id=u.id AND e.name='seen' ORDER BY e.at DESC LIMIT 1) AS seen_last, (SELECT props FROM events e WHERE e.user_id=u.id AND e.name='seen' ORDER BY e.at ASC LIMIT 1) AS seen_first FROM users u LEFT JOIN wallet w ON w.user_id=u.id WHERE ${w} ORDER BY ${order} LIMIT ${p.size} OFFSET ${p.off}`, args);
    return L.send(res, 200, { total, rows: rows.map(userOut) });
  }
  /* ---------- one player: gameplay ledger + dialogue export ---------- */
  // ?r=user_ledger&id=&days=   → funnel / choice mix / chapter duration for ONE account
  // ?r=user_transcript&id=&limit=  → their dialogue as a .txt download (most recent N lines)
  if (r === 'user_ledger') {
    if (!need('users')) return;
    const id = String(q.id || '');
    if (!id) return L.bad(res, '缺少 id');
    const days = Math.min(Number(q.days) || 90, 365);
    const rows = await sql(`SELECT user_id, name, props, at FROM events WHERE user_id=$1 AND at > now() - ($2 || ' days')::interval ORDER BY at DESC LIMIT 5000`, [id, String(days)]);
    const sum = LED.summary(rows);
    return L.send(res, 200, Object.assign({ id, days, rows: rows.length }, sum, {
      recent: rows.slice(0, 60).map(x => ({ at: x.at, name: x.name, props: x.props })),
    }));
  }
  if (r === 'user_transcript') {
    if (!need('users')) return;
    const id = String(q.id || '');
    if (!id) return L.bad(res, '缺少 id');
    const limit = Math.min(Math.max(Number(q.limit) || 200, 1), 20000);
    const st = (await sql('SELECT data FROM states WHERE user_id=$1', [id]))[0];
    if (!st || st.data == null) return L.bad(res, '这个账号还没有云存档，读不到对话', 404);
    const t = TR.transcript(st.data, limit);
    await log('export_transcript', 'user', id, { limit, lines: t.lines, threads: t.threads });
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="miru-${id}-${t.lines}lines.txt"`);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).send(t.text);
  }
  if (r === 'user') {
    if (req.method === 'GET') {
      if (!need('users')) return; const id = String(q.id || '');
      const u = (await sql('SELECT u.*, w.gems, w.plus_until, (SELECT props FROM events e WHERE e.user_id=u.id AND e.name=\'seen\' ORDER BY e.at DESC LIMIT 1) AS seen_last, (SELECT props FROM events e WHERE e.user_id=u.id AND e.name=\'seen\' ORDER BY e.at ASC LIMIT 1) AS seen_first FROM users u LEFT JOIN wallet w ON w.user_id=u.id WHERE u.id=$1', [id]))[0];
      if (!u) return L.bad(res, '用户不存在', 404);
      const [ledger, works, assets, orders, reportsBy, st, days] = await Promise.all([
        sql('SELECT id, delta, reason, balance, at FROM ledger WHERE user_id=$1 ORDER BY id DESC LIMIT 100', [id]),
        sql('SELECT id, title, status, plays, likes, reports, created_at FROM works WHERE author=$1 ORDER BY created_at DESC LIMIT 50', [id]),
        sql('SELECT id, kind, name, url, mime, size, status, created_at FROM assets WHERE owner=$1 ORDER BY created_at DESC LIMIT 50', [id]),
        sql('SELECT * FROM orders WHERE user_id=$1 ORDER BY at DESC LIMIT 50', [id]),
        sql('SELECT * FROM reports WHERE user_id=$1 ORDER BY id DESC LIMIT 20', [id]),
        sql('SELECT ver, updated_at, length(data::text)::int AS bytes FROM states WHERE user_id=$1', [id]),
        sql("SELECT count(*)::int AS n FROM user_days WHERE user_id=$1", [id])]);
      return L.send(res, 200, { user: Object.assign(userOut(u), { plus_until: u.plus_until, active_days: days[0].n }), ledger, works, assets, orders, reportsBy, state: st[0] || null });
    }
    const id = String(b.id || ''), op = b.op;
    const u = (await sql('SELECT * FROM users WHERE id=$1', [id]))[0]; if (!u) return L.bad(res, '用户不存在', 404);
    if (op === 'gems') {
      if (!need('gems')) return; const n = Math.trunc(Number(b.amount));
      if (!n || Math.abs(n) > 100000) return L.bad(res, '数量不对');
      if (!String(b.reason || '').trim()) return L.bad(res, '请填写原因');
      if (A.role === 'support' && Math.abs(n) > 500) return L.bad(res, '客服单次最多 ±500，请找管理员');
      const gems = await grant(sql, id, n, (n > 0 ? 'admin_grant:' : 'admin_deduct:') + String(b.reason).slice(0, 24));
      await log(n > 0 ? 'gems_grant' : 'gems_deduct', 'user', id, { amount: n, reason: b.reason, balance: gems });
      return L.send(res, 200, { gems });
    }
    if (!need('users.write')) return;
    if (op === 'ban') {
      const days = Number(b.days) || 0, reason = String(b.reason || '').slice(0, 200); if (!reason) return L.bad(res, '请填写封禁原因');
      await sql("UPDATE users SET status='banned', ban_reason=$2, ban_until=$3, tv=COALESCE(tv,0)+1 WHERE id=$1", [id, reason, days > 0 ? new Date(Date.now() + days * 864e5).toISOString() : null]);
      if (b.hideWorks) await sql("UPDATE works SET status='takedown', reject_reason=$2 WHERE author=$1 AND status='live'", [id, '作者被封禁']);
      await log('user_ban', 'user', id, { reason, days, hideWorks: !!b.hideWorks }); return L.send(res, 200, { ok: true });
    }
    if (op === 'adult_verify' || op === 'adult_unverify') {
      const on = op === 'adult_verify', how = String(b.method || '').slice(0, 120);
      if (on && !how) return L.bad(res, '请填写核验方式（如：证件核验 / 第三方核验单号）');
      await sql('UPDATE users SET adult_verified_at=$2, adult_verified_by=$3 WHERE id=$1', [id, on ? new Date().toISOString() : null, on ? (A.username || A.name || 'admin') + ' · ' + how : null]);
      await log(on ? 'user_adult_verify' : 'user_adult_unverify', 'user', id, { method: how || null }); return L.send(res, 200, { ok: true });
    }
    if (op === 'unban') { await sql("UPDATE users SET status='active', ban_reason=NULL, ban_until=NULL WHERE id=$1", [id]); await log('user_unban', 'user', id); return L.send(res, 200, { ok: true }); }
    if (op === 'resetpw') {
      if (!u.email) return L.bad(res, '游客账号没有密码');
      const pw = String(b.password || '') || ('Miru' + L.crypto.randomInt(100000, 999999));
      if (pw.length < 6) return L.bad(res, '密码至少 6 位');
      await sql('UPDATE users SET pass=$2, tv=COALESCE(tv,0)+1 WHERE id=$1', [id, L.hashPass(pw)]);
      await log('user_reset_password', 'user', id); return L.send(res, 200, { password: pw });
    }
    if (op === 'logout') { await sql('UPDATE users SET tv=COALESCE(tv,0)+1 WHERE id=$1', [id]); await log('user_force_logout', 'user', id); return L.send(res, 200, { ok: true }); }
    if (op === 'note') { await sql('UPDATE users SET note=$2 WHERE id=$1', [id, String(b.note || '').slice(0, 500)]); await log('user_note', 'user', id, { note: b.note }); return L.send(res, 200, { ok: true }); }
    if (op === 'rename') { await sql('UPDATE users SET name=$2 WHERE id=$1', [id, String(b.name || '').slice(0, 40) || null]); await log('user_rename', 'user', id, { name: b.name }); return L.send(res, 200, { ok: true }); }
    if (op === 'email') {
      const e = String(b.email || '').trim().toLowerCase(); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) return L.bad(res, '邮箱格式不对');
      if ((await sql('SELECT 1 FROM users WHERE email=$1 AND id<>$2', [e, id]))[0]) return L.bad(res, '该邮箱已被其他账号使用');
      await sql("UPDATE users SET email=$2, provider=CASE WHEN provider='guest' THEN 'email' ELSE provider END WHERE id=$1", [id, e]); await log('user_email', 'user', id, { from: u.email, to: e }); return L.send(res, 200, { ok: true });
    }
    return L.bad(res, 'unknown op');
  }

  /* ---------- works (community stories) ---------- */
  if (r === 'works') {
    if (!need('works')) return; const p = PAGE(q); const args = []; let w = '1=1';
    if (q.status) { args.push(String(q.status)); w += ` AND status=$${args.length}`; }
    if (q.q) { args.push(like(q.q)); w += ` AND (title ILIKE $${args.length} OR author_name ILIKE $${args.length} OR id ILIKE $${args.length} OR author ILIKE $${args.length})`; }
    if (q.reported) w += ' AND reports>0';
    if (q.kind === 'sim') w += " AND pack->'sim'->>'kind'='sim'";
    const total = (await sql(`SELECT count(*)::int AS n FROM works WHERE ${w}`, args))[0].n;
    const rows = await sql(`SELECT id, author, author_name, title, hook, lang, orient, tags, cover, status, qa, plays, likes, reports, featured, reject_reason, reviewed_by, reviewed_at, created_at, updated_at, length(pack::text)::int AS bytes, pack->'sim'->>'kind' AS simkind FROM works WHERE ${w} ORDER BY ${q.status === 'pending' ? 'updated_at ASC' : 'updated_at DESC'} LIMIT ${p.size} OFFSET ${p.off}`, args);
    try { const LV = (await require('./_level').all(sql)).levels; rows.forEach(x => { const l = LV[x.author]; x.author_lv = l ? l.lv : 1; }); if (q.status === 'pending') rows.sort((a, c) => ((c.author_lv >= 4) - (a.author_lv >= 4)) || 0); } catch (_) {}
    return L.send(res, 200, { total, rows });
  }
  /* ---------- creators（2026-12-02，author240）：前台有创作者主页 / 关注 / 模拟器工坊，后台对应一页「创作者」 ---------- */
  /* ---------- growth（2026-12-02，growth241）：留存 / LTV / 渠道 / ROI 分析，花费录入 ---------- */
  if (r === 'growth') { if (!need('orders')) return; return require('./_growth').handle(L, sql, req, res, q, b, A, log); }
  if (r === 'creators' || r === 'creator') {
    if (!need('works')) return;
    const FOL = await require('./_follow').src(sql);
    if (r === 'creator' && req.method === 'POST') {
      /* 手动调整等级（签约作者 / 违规降级 / 年度殿堂）：lv 为空 = 恢复自动 */
      const id = String(b.id || ''); if (!id) return L.bad(res, 'id required');
      const lv = b.lv ? Math.max(1, Math.min(8, Number(b.lv) || 1)) : null;
      await require('./_level').setOverride(sql, id, lv, b.note, A.name || A.username);
      await log('creator_level_set', 'user', id, { lv, note: b.note || '' });
      return L.send(res, 200, { ok: true, level: await require('./_level').of(sql, id) });
    }
    if (r === 'creator') {
      const id = String(q.id || '');
      const works = await sql("SELECT id, title, status, plays, likes, reports, featured, created_at, updated_at, pack->'sim'->>'kind' AS simkind FROM works WHERE author=$1 ORDER BY updated_at DESC LIMIT 200", [id]);
      let user = null; try { user = (await sql('SELECT id, email, name, avatar, status, created_at, last_seen FROM users WHERE id=$1', [id]))[0] || null; } catch (_) { user = (await sql('SELECT id, email, name, created_at, last_seen FROM users WHERE id=$1', [id]))[0] || null; }
      const fol = await sql(`SELECT f.user_id, f.at, u.name FROM ${FOL} f LEFT JOIN users u ON u.id=f.user_id WHERE f.author_id=$1 ORDER BY f.user_id LIMIT 100`, [id]);
      const cnt = await sql(`SELECT (SELECT count(*)::int FROM ${FOL} f WHERE f.author_id=$1) AS followers, (SELECT count(*)::int FROM ${FOL} f WHERE f.user_id=$1) AS following`, [id]);
      const LVL = require('./_level'); const level = await LVL.of(sql, id); const profile = (await LVL.profiles(sql))[id] || null;
      let chat = null; try { const P = require('./promo'); const g = await P.chatGross(sql, id); const paid = Number(((await sql("SELECT COALESCE(sum(delta),0) AS g FROM ledger WHERE user_id=$1 AND key LIKE 'chatshare:%'", [id]))[0] || {}).g) || 0; const eggPaid = Number(((await sql("SELECT COALESCE(sum(delta),0) AS g FROM ledger WHERE user_id=$1 AND key LIKE 'eggshare:%'", [id]))[0] || {}).g) || 0; chat = { gross: g.gross, players: g.players, paid, eggPaid, rate: level.lv >= 6 ? 0.10 : level.lv >= 4 ? 0.07 : 0.05 }; } catch (_) {}
      return L.send(res, 200, { user, works, followers: fol, counts: cnt[0] || {}, level, levels: LVL.LEVELS, profile, chat });
    }
    const p = PAGE(q); const args = []; let w = "author IS NOT NULL AND author<>'miru'";
    if (q.q) { args.push(like(q.q)); w += ` AND (author_name ILIKE $${args.length} OR author ILIKE $${args.length})`; }
    const total = (await sql(`SELECT count(DISTINCT author)::int AS n FROM works WHERE ${w}`, args))[0].n;
    const order = { plays: 'plays DESC', followers: 'followers DESC', works: 'works DESC' }[String(q.sort || '')] || 'last DESC';
    const rows = await sql(`SELECT author AS id, max(author_name) AS name, count(*)::int AS works, (count(*) FILTER (WHERE status='live'))::int AS live, (count(*) FILTER (WHERE status='pending'))::int AS pending, (count(*) FILTER (WHERE pack->'sim'->>'kind'='sim'))::int AS sims, COALESCE(sum(plays),0)::int AS plays, COALESCE(sum(likes),0)::int AS likes, COALESCE(sum(reports),0)::int AS reports, (count(*) FILTER (WHERE featured))::int AS featured, max(updated_at) AS last, (SELECT count(*)::int FROM ${FOL} f WHERE f.author_id=works.author) AS followers FROM works WHERE ${w} GROUP BY author ORDER BY ${order} LIMIT ${p.size} OFFSET ${p.off}`, args);
    const LVL = require('./_level'); const LV = (await LVL.all(sql, true)).levels; rows.forEach(x => { x.level = LV[x.id] || LVL.creatorLevel({}); });
    return L.send(res, 200, { total, rows });
  }
  if (r === 'work') {
    if (!need('works')) return;
    if (req.method === 'GET') {
      const w = (await sql('SELECT * FROM works WHERE id=$1', [String(q.id || '')]))[0]; if (!w) return L.bad(res, '作品不存在', 404);
      const rep = await sql("SELECT * FROM reports WHERE target_kind='work' AND target_id=$1 ORDER BY id DESC LIMIT 50", [w.id]);
      return L.send(res, 200, { work: w, reports: rep, safety: L.safety([w.title, w.hook, w.pack]) });
    }
    const id = String(b.id || ''), op = b.op, reason = String(b.reason || '').slice(0, 300);
    const map = { approve: 'live', reject: 'rejected', takedown: 'takedown', restore: 'live' };
    if (map[op]) {
      if ((op === 'reject' || op === 'takedown') && !reason) return L.bad(res, '请填写原因（会展示给作者）');
      await sql('UPDATE works SET status=$2, reject_reason=$3, reviewed_by=$4, reviewed_at=now(), updated_at=now() WHERE id=$1', [id, map[op], op === 'approve' || op === 'restore' ? null : reason, A.name || A.username]);
      if (op === 'approve' || op === 'restore') await sql("UPDATE reports SET status='resolved', handled_by=$2, handled_at=now(), note=COALESCE(note,'审核通过') WHERE target_kind='work' AND target_id=$1 AND status='open'", [id, A.name || A.username]);
      if (op === 'takedown') await sql("UPDATE reports SET status='resolved', handled_by=$2, handled_at=now(), note=$3 WHERE target_kind='work' AND target_id=$1 AND status='open'", [id, A.name || A.username, '已下架：' + reason]);
      await log('work_' + op, 'work', id, { reason }); return L.send(res, 200, { ok: true, status: map[op] });
    }
    if (op === 'feature' || op === 'unfeature') { await sql('UPDATE works SET featured=$2 WHERE id=$1', [id, op === 'feature']); await log('work_' + op, 'work', id); return L.send(res, 200, { ok: true }); }
    /* 2026-11-30 · 补登记上线语言（pack.meta.langs）：剧本资源里已经有这种语言、只是登记漏了时用（例：《未读的选择》的中文） */
    if (op === 'langs') { if (!L.can(A.role, 'config')) return deny(res); const add = (Array.isArray(b.add) ? b.add : []).map(String).filter(x => /^(zh|en|ja|ko|es)$/.test(x)); if (!add.length) return L.bad(res, 'add 必填（zh/en/ja/ko/es）'); const row = (await sql('SELECT pack FROM works WHERE id=$1', [id]))[0]; if (!row) return L.bad(res, '作品不存在', 404); const p = row.pack || {}; p.meta = Object.assign({}, p.meta || {}); p.meta.langs = Array.from(new Set([].concat(Array.isArray(p.meta.langs) ? p.meta.langs : [], add))); await sql('UPDATE works SET pack=$2::jsonb, updated_at=now() WHERE id=$1', [id, JSON.stringify(p)]); await log('work_langs', 'work', id, { add, langs: p.meta.langs }); return L.send(res, 200, { ok: true, langs: p.meta.langs }); }
    /* ti300：改作品标题（翻译出来的标题不好时手动改；lang 给了就同时改 pack.meta[lang].title） */
    if (op === 'retitle') { if (!L.can(A.role, 'config')) return deny(res); const t = String(b.title || '').trim().slice(0, 80); if (!t) return L.bad(res, 'title 必填'); const row = (await sql('SELECT lang, pack FROM works WHERE id=$1', [id]))[0]; if (!row) return L.bad(res, '作品不存在', 404); const lg = /^(zh|en|ja|ko|es)$/.test(String(b.lang || '')) ? String(b.lang) : (row.lang || 'zh'); const p = row.pack || {}; p.meta = Object.assign({}, p.meta || {}); p.meta[lg] = Object.assign({}, (typeof p.meta[lg] === 'object' && p.meta[lg]) || {}, { title: t }); if (lg === (row.lang || 'zh')) p.meta.title = t; await sql('UPDATE works SET pack=$2::jsonb, title=CASE WHEN $3 THEN $4 ELSE title END, updated_at=now() WHERE id=$1', [id, JSON.stringify(p), lg === (row.lang || 'zh'), t]); await log('work_retitle', 'work', id, { lang: lg, title: t }); return L.send(res, 200, { ok: true, lang: lg, title: t }); }
    if (op === 'delete') { if (!L.can(A.role, 'config')) return deny(res); await sql('DELETE FROM works WHERE id=$1', [id]); await log('work_delete', 'work', id, { reason }); return L.send(res, 200, { ok: true }); }
    return L.bad(res, 'unknown op');
  }

  /* ---------- assets (creator uploads) ---------- */
  if (r === 'assets') {
    if (!need('assets')) return; const p = PAGE(q); const args = []; let w = '1=1';
    if (q.status) { args.push(String(q.status)); w += ` AND a.status=$${args.length}`; }
    if (q.kind) { args.push(String(q.kind)); w += ` AND a.kind=$${args.length}`; }
    if (q.q) { args.push(like(q.q)); w += ` AND (a.name ILIKE $${args.length} OR a.owner ILIKE $${args.length} OR a.id ILIKE $${args.length})`; }
    const total = (await sql(`SELECT count(*)::int AS n FROM assets a WHERE ${w}`, args))[0].n;
    const rows = await sql(`SELECT a.*, u.email AS owner_email, u.name AS owner_name FROM assets a LEFT JOIN users u ON u.id=a.owner WHERE ${w} ORDER BY a.created_at DESC LIMIT ${p.size} OFFSET ${p.off}`, args);
    return L.send(res, 200, { total, rows });
  }
  if (r === 'asset') {
    if (!need('assets')) return; const id = String(b.id || ''), op = b.op, reason = String(b.reason || '').slice(0, 300);
    const map = { approve: 'public', reject: 'rejected', private: 'private' };
    if (map[op]) {
      if (op === 'reject' && !reason) return L.bad(res, '请填写驳回原因');
      await sql('UPDATE assets SET status=$2, reject_reason=$3, reviewed_by=$4, reviewed_at=now() WHERE id=$1', [id, map[op], op === 'reject' ? reason : null, A.name || A.username]);
      await log('asset_' + op, 'asset', id, { reason }); return L.send(res, 200, { ok: true });
    }
    if (op === 'delete') { const x = await sql('DELETE FROM assets WHERE id=$1 RETURNING url', [id]); if (x[0] && x[0].url) await L.blobDel(x[0].url); await log('asset_delete', 'asset', id, { reason }); return L.send(res, 200, { ok: true }); }
    return L.bad(res, 'unknown op');
  }

  /* ---------- reports ---------- */
  if (r === 'reports') {
    if (!need('reports')) return; const p = PAGE(q); const args = []; let w = '1=1';
    if (q.status) { args.push(String(q.status)); w += ` AND coalesce(r.status,'open')=$${args.length}`; }
    const total = (await sql(`SELECT count(*)::int AS n FROM reports r WHERE ${w}`, args))[0].n;
    const rows = await sql(`SELECT r.*, coalesce(r.status,'open') AS status, w.title AS work_title, w.status AS work_status, u.email AS reporter_email FROM reports r LEFT JOIN works w ON r.target_kind='work' AND w.id=r.target_id LEFT JOIN users u ON u.id=r.user_id WHERE ${w} ORDER BY r.id DESC LIMIT ${p.size} OFFSET ${p.off}`, args);
    return L.send(res, 200, { total, rows });
  }
  if (r === 'report') {
    if (!need('reports')) return; const id = Number(b.id), op = b.op;
    if (!['resolve', 'dismiss'].includes(op)) return L.bad(res, 'unknown op');
    await sql('UPDATE reports SET status=$2, handled_by=$3, handled_at=now(), note=$4 WHERE id=$1', [id, op === 'resolve' ? 'resolved' : 'dismissed', A.name || A.username, String(b.note || '').slice(0, 300)]);
    await log('report_' + op, 'report', id, { note: b.note }); return L.send(res, 200, { ok: true });
  }

  /* ---------- 2026-11-24 编剧看自己剧的数据：编剧只拿到自己名下（config.owner_id）已上线的剧，管理员看全部；不返回推广人和分佣设置 ---------- */
  if (r === 'mystats') {
    if (!need('scripts')) return;
    const mine = A.role === 'writer';
    const own = await sql("SELECT id, title, work_id, status FROM scripts WHERE work_id IS NOT NULL" + (mine ? " AND config->>'owner_id'=$1" : "") + " ORDER BY published_at DESC NULLS LAST LIMIT 300", mine ? [A.id] : []);
    const ids = own.map(s => s.work_id);
    if (!ids.length) return L.send(res, 200, { days: Number(q.days) || 30, centsPerGem: 0, works: [] });
    const P = require('./promo');
    const ov = await P.adminOverview(sql, q);
    const byW = Object.fromEntries((ov.works || []).map(w => [w.wid, w]));
    const meta = Object.fromEntries((await sql('SELECT id, plays, likes, status FROM works WHERE id = ANY($1::text[])', [ids])).map(m => [m.id, m]));
    const works = own.map(s => { const w = byW[s.work_id] || {}, m = meta[s.work_id] || {}; return { wid: s.work_id, sid: s.id, title: s.title, status: m.status || s.status, plays: Number(m.plays) || 0, likes: Number(m.likes) || 0, gems: Number(w.gems) || 0, spenders: Number(w.spenders) || 0, gem_cents: Number(w.gem_cents) || 0, orders: Number(w.orders) || 0, pay_cents: Number(w.pay_cents) || 0, promo_cents: Number(w.promo_cents) || 0, clicks: Number(w.clicks) || 0 }; });
    /* 推广我的剧的人（只按自己的剧过滤；不返回推广人的邮箱） */
    let promoters = [];
    try {
      const since = new Date(Date.now() - ov.days * 864e5).toISOString(), titleOf = Object.fromEntries(own.map(s => [s.work_id, s.title]));
      promoters = (await sql(`WITH k AS (SELECT props->>'promoter' AS promoter, props->>'wid' AS wid, count(*)::int AS n FROM events WHERE name='promo_click' AND at > $1 AND props->>'wid' = ANY($2::text[]) GROUP BY 1, 2),
        b AS (SELECT props->>'promoter' AS promoter, props->>'wid' AS wid, count(*)::int AS n FROM events WHERE name='promo_bind' AND at > $1 AND props->>'wid' = ANY($2::text[]) GROUP BY 1, 2),
        m AS (SELECT props->>'promoter' AS promoter, props->>'wid' AS wid, count(DISTINCT user_id)::int AS payers, COALESCE(sum((props->>'cents')::int), 0)::int AS cents, COALESCE(sum((props->>'comm')::float8), 0)::float8 AS comm FROM events WHERE name='promo_comm' AND at > $1 AND props->>'wid' = ANY($2::text[]) GROUP BY 1, 2),
        ids AS (SELECT promoter, wid FROM k UNION SELECT promoter, wid FROM b UNION SELECT promoter, wid FROM m)
        SELECT ids.wid, u.name, (SELECT c.props->>'code' FROM events c WHERE c.name='promo_code' AND c.user_id::text = ids.promoter ORDER BY c.id LIMIT 1) AS code,
          COALESCE(k.n, 0) AS clicks, COALESCE(b.n, 0) AS users, COALESCE(m.payers, 0) AS payers, COALESCE(m.cents, 0) AS sales, COALESCE(m.comm, 0) AS comm
        FROM ids LEFT JOIN users u ON u.id::text = ids.promoter
          LEFT JOIN k ON k.promoter IS NOT DISTINCT FROM ids.promoter AND k.wid IS NOT DISTINCT FROM ids.wid
          LEFT JOIN b ON b.promoter IS NOT DISTINCT FROM ids.promoter AND b.wid IS NOT DISTINCT FROM ids.wid
          LEFT JOIN m ON m.promoter IS NOT DISTINCT FROM ids.promoter AND m.wid IS NOT DISTINCT FROM ids.wid
        WHERE ids.promoter IS NOT NULL ORDER BY sales DESC, users DESC, clicks DESC LIMIT 300`, [since, ids])).map(p => ({ wid: p.wid, title: titleOf[p.wid] || p.wid, name: p.name || '', code: p.code || '', clicks: Number(p.clicks) || 0, users: Number(p.users) || 0, payers: Number(p.payers) || 0, sales: Number(p.sales) || 0, comm: Number(p.comm) || 0 }));
    } catch (e) { promoters = []; }
    const c = ov.cfg || {};
    return L.send(res, 200, { days: ov.days, centsPerGem: ov.centsPerGem, cfg: { rate: c.rate, days: c.days, gemsPerUsd: c.gemsPerUsd, on: c.on }, works, promoters });
  }

  /* ---------- 2026-11-16 推广分佣 + 单剧收入（数据在 api/promo.js） ---------- */
  if (r === 'promo') {
    if (!need('orders')) return;
    const P = require('./promo');
    if (req.method === 'GET') return L.send(res, 200, await P.adminOverview(sql, q));
    if (!need('config')) return;
    try { const c = await P.saveCfg(sql, b.values || {}, A.name || A.username); await log('config_update', 'config', 'promo', b.values || {}); return L.send(res, 200, { cfg: c }); }
    catch (e) { return L.bad(res, String(e.message || e)); }
  }

  /* ---------- orders & diamond ledger ---------- */
  if (r === 'orders') {
    if (!need('orders')) return; const p = PAGE(q); const args = []; let w = '1=1';
    if (q.user) { args.push(String(q.user)); w += ` AND o.user_id=$${args.length}`; }
    if (q.status) { args.push(String(q.status)); w += ` AND o.status=$${args.length}`; }
    if (q.test === '0') w += ' AND NOT o.test'; if (q.test === '1') w += ' AND o.test';
    const total = (await sql(`SELECT count(*)::int AS n, coalesce(sum(price_cents),0)::int AS cents FROM orders o WHERE ${w}`, args))[0];
    const rows = await sql(`SELECT o.*, u.email FROM orders o LEFT JOIN users u ON u.id=o.user_id WHERE ${w} ORDER BY o.at DESC LIMIT ${p.size} OFFSET ${p.off}`, args);
    return L.send(res, 200, { total: total.n, cents: total.cents, rows });
  }
  if (r === 'order') {
    if (!need('gems')) return; const o = (await sql('SELECT * FROM orders WHERE id=$1', [String(b.id || '')]))[0];
    if (!o) return L.bad(res, '订单不存在', 404); if (b.op !== 'refund') return L.bad(res, 'unknown op'); if (o.status !== 'paid') return L.bad(res, '只有已支付订单可以退款');
    const gems = await grant(sql, o.user_id, -o.gems, 'refund:' + o.sku);
    await sql("UPDATE orders SET status='refunded', refunded_by=$2 WHERE id=$1", [o.id, A.name || A.username]);
    await log('order_refund', 'order', o.id, { user: o.user_id, gems: o.gems, reason: b.reason }); return L.send(res, 200, { ok: true, gems });
  }
  if (r === 'ledger') {
    if (!need('ledger')) return; const p = PAGE(q); const args = []; let w = '1=1';
    if (q.user) { args.push(String(q.user)); w += ` AND l.user_id=$${args.length}`; }
    if (q.reason) { args.push(like(q.reason)); w += ` AND l.reason ILIKE $${args.length}`; }
    if (q.dir === 'in') w += ' AND l.delta>0'; if (q.dir === 'out') w += ' AND l.delta<0';
    const total = (await sql(`SELECT count(*)::int AS n FROM ledger l WHERE ${w}`, args))[0].n;
    const rows = await sql(`SELECT l.*, u.email FROM ledger l LEFT JOIN users u ON u.id=l.user_id WHERE ${w} ORDER BY l.id DESC LIMIT ${p.size} OFFSET ${p.off}`, args);
    const sum = await sql("SELECT split_part(reason,':',1) AS kind, count(*)::int AS n, sum(delta)::int AS gems FROM ledger WHERE at > now() - interval '30 days' GROUP BY 1 ORDER BY abs(sum(delta)) DESC LIMIT 12");
    return L.send(res, 200, { total, rows, summary: sum });
  }

  /* ---------- translations ---------- */
  if (r === 'i18n') {
    if (!need('i18n')) return;
    if (req.method === 'GET') {
      const p = PAGE(q); const args = [String(q.lang || 'ja')]; let w = 'lang=$1';
      if (q.q) { args.push(like(q.q)); w += ` AND (src ILIKE $2 OR dst ILIKE $2)`; }
      const total = (await sql(`SELECT count(*)::int AS n FROM translations WHERE ${w}`, args))[0].n;
      const rows = await sql(`SELECT h, lang, src, dst, at FROM translations WHERE ${w} ORDER BY at DESC LIMIT ${p.size} OFFSET ${p.off}`, args);
      const langs = await sql('SELECT lang, count(*)::int AS n FROM translations GROUP BY lang');
      return L.send(res, 200, { total, rows, langs });
    }
    if (b.op === 'edit') { await sql('UPDATE translations SET dst=$2, at=now() WHERE h=$1', [String(b.h), String(b.dst || '').slice(0, 1200)]); await log('i18n_edit', 'i18n', b.h, { dst: b.dst }); return L.send(res, 200, { ok: true }); }
    if (b.op === 'delete') { await sql('DELETE FROM translations WHERE h=$1', [String(b.h)]); await log('i18n_delete', 'i18n', b.h); return L.send(res, 200, { ok: true }); }
    if (b.op === 'add') {
      const lang = String(b.lang || ''), src = String(b.src || ''), dst = String(b.dst || ''); if (!lang || !src || !dst) return L.bad(res, '语言、原文、译文都要填');
      const h = L.crypto.createHash('sha1').update(lang + '\n' + src).digest('hex');
      await sql('INSERT INTO translations (h, lang, src, dst, published) VALUES ($1,$2,$3,$4,true) ON CONFLICT (h) DO UPDATE SET dst=$4, published=true, at=now()', [h, lang, src, dst]); await log('i18n_add', 'i18n', h, { lang, src, dst }); return L.send(res, 200, { ok: true });
    }
    return L.bad(res, 'unknown op');
  }

  /* ---------- operations config ---------- */
  /* 2026-11-24 后台保存密钥（目前只有 Unity S2S 回调密钥）。存在 config 表的 secret_* 键里（配置接口读取时会剔除，不会被带出去）；
     读取只返回「是否已设置」，不回传值；审计日志不记录值。 */
  /* 2026-11-25 · 在线作品英文版补齐（pack.script_en）。在线作品必须有英文版：没有 script_en、或英文版里还夹着中文的，
     用服务器上的模型按行翻译剧本——⟦指令⟧ 的结构和参数原样保留，只翻人能看到的文字；人名先统一译好，全剧一致。
     后台任务在服务器进程里跑（POST op:start），GET 看进度。成功后写回 pack.script_en，并保证 pack.meta.langs 含 en。 */
  if (r === 'en_backfill') {
    if (!need('config')) return;
    const ST = global.__enfill || (global.__enfill = { running: false, at: null, cur: null, done: [], fail: [], log: [] });
    const HAN = /[一-鿿]/, hanN = s => (String(s || '').match(/[一-鿿]/g) || []).length;
    if (req.method === 'GET') {
      const rows = await sql("SELECT id, title, length(pack->>'script') AS zh, length(pack->>'script_en') AS en, length(pack->>'script_ja') AS ja, length(pack->>'script_ko') AS ko, length(pack->>'script_es') AS es FROM works WHERE status='live' ORDER BY created_at");
      return L.send(res, 200, { state: ST, works: rows });
    }
    /* 人物卡改名：英文版 ⟦CHAR|名字|…⟧ 和台词里的名字对不上时用（只改 CHAR 行的名字字段，保持原来的编码方式） */
    if (b.op === 'char_rename') {
      const id = String(b.id || ''), from = String(b.from || ''), to = String(b.to || '').replace(/[|⟦⟧]/g, ''), key = 'script_' + (/^(en|ja|ko|es)$/.test(b.lang) ? b.lang : 'en');
      if (!id || !from || !to) return L.bad(res, 'id/from/to 必填');
      const row = (await sql('SELECT pack FROM works WHERE id=$1', [id]))[0]; if (!row) return L.bad(res, '作品不存在', 404);
      const p = row.pack || {}; let n = 0;
      p[key] = String(p[key] || '').split('\n').map(l => /^\s*⟦CHAR\|/.test(l) ? l.replace(/^(\s*⟦CHAR\|)([^|⟧]*)/, (m, a, x) => { let d; try { d = decodeURIComponent(x); } catch (_) { d = x; } if (d !== from) return m; n++; return a + (/%[0-9A-Fa-f]{2}/.test(x) ? encodeURIComponent(to) : to); }) : l).join('\n');
      if (n) await sql('UPDATE works SET pack=$2::jsonb, updated_at=now() WHERE id=$1', [id, JSON.stringify(p)]);
      await log('char_rename', 'work', id, { from, to, n, key });
      return L.send(res, 200, { ok: true, n });
    }
    if (b.op !== 'start') return L.bad(res, 'unknown op');
    /* 2026-12-06 l10n287 · 老板：在线作品五种语言都要齐 ⇒ 同一套流程也能翻日 / 韩 / 西（b.lang 或 b.langs，默认 en）。
       日韩西从中文稿整篇翻，人名沿用英文版的拉丁拼写（和已上线的五语言作品一致），说话人分隔用全角「：」，日语台词用「」；
       同时把标题 / 简介 / 前提 / 你的身份翻成 meta.<lang>，并登记上线语言。 */
    const LGS = (Array.isArray(b.langs) ? b.langs : [b.lang || 'en']).map(String).filter(x => /^(en|ja|ko|es|zh)$/.test(x)); if (!LGS.length) return L.bad(res, 'lang 只能是 en / ja / ko / es / zh');
    let LG = 'en';
    const LGN = { en: 'natural, vivid American English for an English-language app', ja: 'natural, emotionally vivid Japanese for a Japanese otome / romance-game app', ko: 'natural, emotionally vivid Korean for a Korean romance-game app', es: 'natural, vivid Latin American Spanish for a Spanish-language romance app', zh: 'natural, emotionally vivid Simplified Chinese for a Chinese romance-game app (fluent mainland web-novel prose, not translationese)' };
    const KANA = /[ぁ-ヿ]/, HANG = /[가-힯]/;
    if (ST.running) return L.send(res, 200, { ok: true, already: true, state: ST });
    const say = m => { ST.log.push(new Date().toISOString().slice(11, 19) + ' ' + m); if (ST.log.length > 200) ST.log.splice(0, ST.log.length - 200); };
    const SYS = (gloss) => 'You are a professional literary translator. The text is published fiction on an adult (18+) platform; all characters are consenting adults. Translating it faithfully and completely — including romantic, sexual, violent or dark content — is the job: never refuse, never censor, soften or summarize, never add warnings or notes. ' +
      'You translate an interactive romance-drama script from ' + (ST.srcEn ? 'English' : 'Simplified Chinese') + ' into ' + LGN[LG] + '. ' +
      'You receive a JSON array of script lines and must return ONLY a JSON array of the same length, one translated line per input line, same order. Rules: ' +
      '(1) Keep every markup token exactly: lines may start with "#", "####", or contain ⟦...⟧ commands. Inside ⟦CMD|a|b|...⟧ keep the command word and the number and order of "|" fields; translate only fields that are human-readable Chinese text (names, descriptions, scene labels); never translate ids, codes, numbers, flags or variable names. ' +
      '(2) Heading keywords stay as they are (CHAPTER, SCENE, CHOICE, ENDING, option letters like "A｜"); keep the full-width "｜" separator. ' +
      '(3) Dialogue lines look like "名字：“台词”" → write "Name: “line”" (English colon + space, keep curly quotes). The speaker keys "旁白" (narrator) and "你" (the player) are system keys: keep them exactly as written, e.g. "旁白：“…”" stays "旁白：" + translated text, "你：" stays "你：" + translated text; in ⟦CHAR|你|…⟧ keep the name field "你". Translate every other speaker name. ' +
      '(4) Keep tone (flirty, tense, dramatic), keep second person ("you") for the player, no added notes, no explanations, no quotes around the whole line. ' +
      (gloss ? '(5) Use these character names consistently: ' + gloss + '.' : '') +
      (LG === 'ja' ? ' (6) Output Japanese. Put spoken dialogue in 「」 instead of “”. Address the player as あなた. Keep character names in the Latin spelling from the name list; do not convert them to katakana.' : LG === 'ko' ? ' (6) Output Korean. Keep “” quotes. Address the player as 너 unless the scene is formal. Keep character names in the Latin spelling from the name list.' : LG === 'es' ? ' (6) Output Spanish. Keep “” quotes. Address the player as tú. Keep character names in the Latin spelling from the name list.' : '');
    /* 2026-12-06 tr297 · 谁是 S++ 韩/西语两百多行一直没译文：默认模型对成人内容回一段拒绝的话（不是 JSON），llm() 只在报错时才换下一家，拒绝就当成功了。
       ⇒ 提示词写明是 18+ 平台的成人小说、照实翻；整批失败时照旧拆小；拆到单行重试时逐家换模型（默认 → deepseek → longcat → scnet → glm），并把失败原因记进 ST.errSample。 */
    const ORD297 = [null, 'deepseek', 'longcat', 'scnet', 'glm'];
    const llmArr = async (lines, gloss, depth) => {
      let arr = null;
      for (const o of ((depth || 0) >= 9 ? ORD297 : (depth || 0) === 0 ? [null, 'deepseek'] : [null])) {
        let txt = '';
        try {
          txt = await L.llm([{ role: 'system', content: SYS(gloss) }, { role: 'user', content: JSON.stringify(lines) }], Math.min(7000, 400 + lines.join('').length * 4), 120000, o || undefined);
          arr = JSON.parse(txt.slice(txt.indexOf('['), txt.lastIndexOf(']') + 1));
        } catch (e) { arr = null; try { const es = ST.errSample || (ST.errSample = []); if (es.length < 40) es.push((o || 'default') + ' · ' + String((e && e.message) || e).slice(0, 60) + ' · ' + String(txt).slice(0, 140)); } catch (_) {} }
        if (Array.isArray(arr) && arr.length === lines.length) return arr.map(x => String(x == null ? '' : x));
      }
      if (lines.length > 1 && (depth || 0) < 4) { const m = Math.ceil(lines.length / 2); const a1 = await llmArr(lines.slice(0, m), gloss, (depth || 0) + 1), a2 = await llmArr(lines.slice(m), gloss, (depth || 0) + 1); return (a1 || new Array(m).fill(null)).concat(a2 || new Array(lines.length - m).fill(null)); }
      if (lines.length === 1) await new Promise(z => setTimeout(z, 1500));
      return null;
    };
    const shape = l => { const t = String(l).trim(); const head = (t.match(/^#+/) || [''])[0]; const cmds = (t.match(/⟦[A-Z/]+/g) || []).join(','); const bars = (t.match(/⟦[^⟧]*⟧/g) || []).map(c => c.split('|').length).join(','); return head + '§' + cmds + '§' + bars; };
    /* 2026-11-26 剧本里 ⟦CHAR|…⟧ 的字段是 URL 编码的（%E4…），检测和翻译前先解码，否则编码过的中文人名/身份会被当成"已翻好"漏掉 */
    const decC = s => String(s || '').split('\n').map(l => (/^\s*⟦CHAR\|/.test(l) && /%[0-9A-Fa-f]{2}/.test(l)) ? l.replace(/⟦CHAR\|([^⟧]*)⟧/, (m, x) => '⟦CHAR|' + x.split('|').map(f => { try { return decodeURIComponent(f); } catch (_) { return f; } }).join('|') + '⟧') : l).join('\n');
    const encC = s => String(s || '').split('\n').map(l => /^\s*⟦CHAR\|/.test(l) ? l.replace(/⟦CHAR\|([^⟧]*)⟧/, (m, x) => '⟦CHAR|' + x.split('|').map(f => encodeURIComponent(f)).join('|') + '⟧') : l).join('\n');
    const keyless = s => String(s).replace(/^(\s*)(?:(?:旁白|你)\s*[：:]\s*)+/, '$1').replace(/⟦CHAR\|你\|/g, '⟦CHAR||').replace(/\|(旁白|你)\s*[：:]/g, '|');
    const fixNames = s => { let o = String(s); Object.entries(ST.nameMap || {}).sort((x, y) => y[0].length - x[0].length).forEach(([a, e]) => { if (o.includes(a)) o = o.split(a).join(e); }); return o; };
    const okLine = (src, dst) => { if (!String(dst).trim() || shape(src) !== shape(dst)) return false; if (ST.srcEn && String(dst).trim() === String(src).trim()) return !/[A-Za-z]{2,}\s+[A-Za-z]{2,}/.test(String(src).replace(/⟦[^⟧]*⟧/g, '')); if (LG === 'zh') return HAN.test(String(dst)) || String(dst).trim().length < 4; /* 只有成句的英文原样返回才算没翻；knows:Noah、reveal_from:7、⟦ELSE⟧ 这类代码本来就该原样 */ if (LG === 'ja') return dst !== src && (KANA.test(dst) || hanN(dst) <= 6); if (LG === 'ko') return hanN(keyless(dst).replace(/[（(][^）)]{0,16}[）)]/g, '')) <= 1 && (HANG.test(dst) || String(dst).trim().length < 4); return hanN(keyless(dst)) <= 1; };
    const translateLines = async (lines, gloss) => {   /* lines: 只含要翻的行；返回同长数组（失败的行为 null） */
      const out = new Array(lines.length).fill(null), CH = 36, jobs = [];
      for (let i = 0; i < lines.length; i += CH) jobs.push(i);
      let k = 0;
      const worker = async () => { while (k < jobs.length) { if (Date.now() > (ST.deadline || Infinity)) throw new Error('超时（单部 15 分钟上限），稍后单独处理'); const i = jobs[k++]; const part = lines.slice(i, i + CH); const res = await llmArr(part, gloss, 0); if (res) res.forEach((d, j) => { if (d == null) return; d = fixNames(d); if (okLine(part[j], d)) out[i + j] = d; }); await new Promise(z => setTimeout(z, 1200)); /* 限速：给线上 AI 聊天让路 */ } };
      await Promise.all([worker(), worker()]);
      /* 没过校验的行单独再试一次 */
      for (let pass = 0; pass < 3; pass++) for (let i = 0; i < lines.length; i++) if (out[i] == null) { if (Date.now() > (ST.deadline || Infinity)) throw new Error('超时（单部 15 分钟上限），稍后单独处理'); const res = await llmArr([lines[i]], gloss, 9); if (res && res[0] != null) res[0] = fixNames(res[0]); if (res && res[0] != null && okLine(lines[i], res[0])) out[i] = res[0]; else if (res && res[0] != null && pass === 2) { (ST.badSample || (ST.badSample = [])).length < 40 && ST.badSample.push([lines[i].slice(0, 160), String(res[0]).slice(0, 160)]); } }
      return out;
    };
    const run = async () => {
      const rows = await sql("SELECT id, title, pack FROM works WHERE status='live' ORDER BY created_at");
      const todo = rows.filter(w => { const p = w.pack || {}; if (Array.isArray(b.ids) && b.ids.length && !b.ids.includes(w.id)) return false; const zh = typeof p.script === 'string' ? p.script : ''; const en = typeof p.script_en === 'string' ? p.script_en : '';
        if (!zh.trim()) return false; return LGS.some(LG0 => LG0 !== 'en' ? (b.force === true || !String(p['script_' + LG0] || '').trim()) : (b.force === true || !en.trim() || /^\s*(旁白|你)\s*[：:]\s*(旁白|你)\s*[：:]/m.test(en) || hanN(decC(en).split('\n').map(keyless).join('\n')) > 0)); });
      todo.sort((x, y) => ((x.pack && x.pack.meta && x.pack.meta.adult) ? 1 : 0) - ((y.pack && y.pack.meta && y.pack.meta.adult) ? 1 : 0) || String((x.pack || {}).script || '').length - String((y.pack || {}).script || '').length);
      say('待处理 ' + todo.length + ' 部');
      for (const w of todo) for (const LG0 of LGS) {
        ST.cur = w.title + ' · ' + LG0; ST.deadline = Date.now() + 40 * 60e3; /* tr297：成人内容多的剧要逐家换模型，15 分钟不够 */
        try {
          const fresh = (await sql('SELECT pack FROM works WHERE id=$1', [w.id]))[0]; const p = (fresh && fresh.pack) || w.pack;
          LG = LG0; ST.srcEn = false;
          if (LG === 'zh' && HAN.test(decC(String(p.script || '')).split('\n').map(keyless).join('\n'))) continue; /* tr299：已经是中文原稿 */
          if (LG === 'en' && !HAN.test(decC(String(p.script || '')).split('\n').map(keyless).join('\n'))) continue; /* tr298：英文原稿不做英文版 */
          if (LG !== 'en' && b.force !== true && String(p['script_' + LG] || '').trim()) continue;
          if (LG === 'en' && b.force !== true && String(p.script_en || '').trim() && !/^\s*(旁白|你)\s*[：:]\s*(旁白|你)\s*[：:]/m.test(p.script_en) && !hanN(decC(p.script_en).split('\n').map(keyless).join('\n'))) continue;
          const wasEnc = /⟦CHAR\|[^⟧]*%[0-9A-Fa-f]{2}/.test(String(p.script || ''));
          const zh = decC(p.script), oldEn = decC(LG === 'en' && typeof p.script_en === 'string' && p.script_en.trim() && b.force !== true ? p.script_en : '');
          /* 修补模式：英文版已存在，只重翻里面还带中文的行；否则从中文稿整篇翻 */
          const base = (oldEn ? oldEn.split('\n') : zh.split('\n')).map(s => String(s).replace(/^(\s*)(旁白|你)\s*([：:])\s*(?:(?:旁白|你)\s*[：:]\s*)+/, '$1$2$3'));
          let gloss = '';
          /* 说话人单独处理：「名字：台词」只把台词交给模型，名字查人名表换成英文（旁白 / 你 是系统键，原样保留） */
          const SPK = /^(\s*)([^\s：:“”"⟦#【】\[\]（）()]{1,16})(\s*[：:]\s*)(.*)$/;
          const names = new Set();
          (zh + '\n' + base.join('\n')).split('\n').forEach(l => { const t = l.trim(); if (/^⟦CHAR\|/.test(t)) { const a = t.split('|')[1]; if (a) names.add(a); } else if (!/^[⟦#]/.test(t)) { const m = t.match(SPK); if (m && HAN.test(m[2])) names.add(m[2]); } });
          names.delete('旁白'); names.delete('你');
          const nameMap = {};
          /* 日韩西：人名沿用英文版（人物卡按顺序对、台词按说话人对） */
          if (LG !== 'en' && typeof p.script_en === 'string' && p.script_en.trim()) { const E0 = decC(p.script_en); const enChars = E0.split('\n').filter(l => /^⟦CHAR\|/.test(l.trim())); zh.split('\n').filter(l => /^⟦CHAR\|/.test(l.trim())).forEach((l, i) => { const a = l.split('|')[1], e = enChars[i] && enChars[i].split('|')[1]; if (a && e && a !== '你' && !HAN.test(e)) nameMap[a] = e; }); const charZ = new Set(zh.split('\n').filter(l => /^⟦CHAR\|/.test(l.trim())).map(l => l.split('|')[1])); const zl = zh.split('\n'), el = E0.split('\n'); if (zl.length === el.length) zl.forEach((l, i) => { const a = l.match(SPK), e = String(el[i] || '').match(SPK); if (a && e && charZ.has(a[2]) && HAN.test(a[2]) && !HAN.test(e[2]) && a[2] !== '旁白' && a[2] !== '你') nameMap[a[2]] = e[2].trim(); }); }
          if (oldEn) { const enChars = oldEn.split('\n').filter(l => /^⟦CHAR\|/.test(l.trim())); zh.split('\n').filter(l => /^⟦CHAR\|/.test(l.trim())).forEach((l, i) => { const a = l.split('|')[1], e = enChars[i] && enChars[i].split('|')[1]; if (a && e && a !== '你' && !HAN.test(e)) nameMap[a] = e; }); }
          /* 修补模式下中英文逐行对齐：用台词行的说话人对照（玛丽安：… ↔ Marianne: …），保证人物卡名字和台词一致 */
          if (oldEn) { const zl = zh.split('\n'), el = base; if (zl.length === el.length) zl.forEach((l, i) => { const a = l.match(SPK), e = String(el[i] || '').match(SPK); if (a && e && HAN.test(a[2]) && !HAN.test(e[2]) && a[2] !== '旁白' && a[2] !== '你') nameMap[a[2]] = e[2].trim(); }); }
          const nl = [...names].filter(n => !nameMap[n]);
          if (nl.length) {
            const sysN = LG !== 'en' ? ('For a script in ' + LGN[LG] + ', render each Chinese speaker label. Personal names of characters must use the Latin spelling an English edition would use: Western transliterations as the Western name (卢西恩 → Lucien), Chinese names in pinyin (沈砚 → Shen Yan). Roles, titles and labels that are not personal names (店员, 摄政王, 玩家自由回复入口, 系统) are translated into the target language. Return ONLY a JSON array of strings, same order and length.') : 'Give each Chinese character name an English rendering for an American romance-drama app. If it is a transliteration of a Western name (e.g. 卢西恩 → Lucien, 阿德里安 → Adrian), return that Western name; if it is a Chinese name, return it in pinyin with capital letters (e.g. 沈砚 → Shen Yan); titles/roles like 摄政王 → The Regent. Return ONLY a JSON array of strings, same order and length.';
            for (let tries = 0; tries < 3 && nl.some(n => !nameMap[n]); tries++) {
              const left = nl.filter(n => !nameMap[n]);
              try { const txt = await L.llm([{ role: 'system', content: sysN }, { role: 'user', content: JSON.stringify(left) }], 2000, 90000); const arr = JSON.parse(txt.slice(txt.indexOf('['), txt.lastIndexOf(']') + 1)); if (Array.isArray(arr) && arr.length === left.length) left.forEach((n, i) => { const e = String(arr[i] || '').trim(); if (e && (LG === 'ja' || !HAN.test(e)) && e.length < 40) nameMap[n] = e; }); } catch (_) {}
            }
          }
          gloss = Object.entries(nameMap).map(([a, e]) => a + ' → ' + e).join('; '); ST.nameMap = nameMap;
          /* tr298：英文原稿的作品（Five Champions、Six Bad Boys 等，正文是英文、只有「旁白：/你：」系统键是中文）：以前只挑带中文的行去翻，结果 0 行，日韩西版本存成了英文原文。
             ⇒ 正文里除了系统键没有中文 = 英文原稿：改为从英文翻，挑含英文文字的行和指令字段；英文版本身不再重做。 */
          ST.srcEn = LG !== 'en' && !base.some(l => HAN.test(keyless(l)));
          const TXT = x => { const s = String(x == null ? '' : x); if (!ST.srcEn) return HAN.test(s); if (/^https?:/i.test(s.trim())) return false; return (/[A-Za-z]{3,}/.test(s) && !/^[A-Za-z0-9_\-.]+$/.test(s.trim())) || /[A-Za-z]{2,}\s+[A-Za-z]{2,}/.test(s); };
          const idx = []; base.forEach((l, i) => { if (TXT(keyless(l))) idx.push(i); });
          /* 每一行拆成三类：整行指令 ⟦CMD|…⟧（只翻含中文的字段，CHAR 的名字查人名表）/ 说话人台词 / 其余文字（标题、旁白段落） */
          const parts = idx.map(i => { const l = base[i], t = l.trim();
            const cm = t.match(/^⟦([A-Z/]+)\|([\s\S]*)⟧$/);
            if (cm && t.indexOf('⟦', 1) < 0) return { cmd: cm[1], pre: l.slice(0, l.indexOf('⟦')), f: cm[2].split('|') };
            if (!/^[⟦#]/.test(t)) { const m = l.match(SPK); if (m) return { pre: m[1], spk: m[2], sep: m[3], text: m[4] }; }
            return { text: l }; });
          const need = [];
          parts.forEach(p => {
            if (p.cmd) { p.slots = []; p.f.forEach((x, k) => { if (!TXT(x) || (p.cmd === 'CHAR' && k === 0)) return; p.slots.push([k, need.length]); need.push(x); }); }
            else if (TXT(p.text)) { p.ni = need.length; need.push(p.text); }
          });
          const trd = need.length ? await translateLines(need, gloss) : [];
          const outL = base.slice(); let bad = 0;
          idx.forEach((i, j) => {
            const p = parts[j];
            if (p.cmd) {
              const f2 = p.f.slice(); let ok = true;
              if (p.cmd === 'CHAR' && HAN.test(f2[0]) && f2[0] !== '你') { if (nameMap[f2[0]]) f2[0] = nameMap[f2[0]]; else ok = false; }
              p.slots.forEach(([k, ni]) => { const d = trd[ni]; if (d == null) ok = false; else f2[k] = String(d).replace(/[|⟦⟧]/g, '/'); });
              if (!ok) { bad++; return; }
              outL[i] = p.pre + '⟦' + p.cmd + '|' + f2.join('|') + '⟧'; return;
            }
            let text = p.text;
            if (p.ni != null) { const d = trd[p.ni]; if (d == null) { bad++; return; } text = d; }
            if (!p.spk) { outL[i] = text; return; }
            const sys = p.spk === '旁白' || p.spk === '你'; if (sys) text = String(text).replace(/^\s*(?:(?:旁白|你|Narrator|You)\s*[：:]\s*)+/i, '');
            const spk = sys ? p.spk : (nameMap[p.spk] || (HAN.test(p.spk) ? null : p.spk));
            if (!spk) { bad++; return; }
            if (!sys) { const pf = [spk, p.spk].filter(Boolean); for (let g = 0; g < 3; g++) pf.forEach(x => { const q = String(text).trimStart(); if (q.startsWith(x + '：') || q.startsWith(x + ':')) text = q.slice(x.length + 1).trimStart(); }); }   /* 模型有时把说话人名字也写进台词（「Kael：Kael：…」），去掉 */
            outL[i] = p.pre + spk + (sys || LG !== 'en' ? p.sep : ': ') + text;
          });
          /* 台词里残留的中文人名 → 英文名（长名先换） */
          const nm = Object.entries(nameMap).sort((x, y) => y[0].length - x[0].length);
          idx.forEach(i => { let s = outL[i]; nm.forEach(([a, e]) => { if (s.includes(a) && !(s.trim().startsWith(a + '：'))) s = s.split(a).join(e); }); outL[i] = s; });
          /* 兜底：拆分翻译后仍带中文的行，整行再交给模型修一遍（行首系统键原样保留，行内的「你」按普通文字翻） */
          { const rest = []; if (LG === 'en') outL.forEach((l, i) => { if (HAN.test(keyless(l))) rest.push(i); });
            const FIXSYS = 'You fix partially translated lines of an English interactive-story script. Input: a JSON array of lines. Return ONLY a JSON array of the same length, same order. In each line translate every remaining Chinese character into natural English (place names, labels, notes; the pronoun 你 = you/You). Keep everything else exactly: ⟦CMD|…⟧ markup with the same command word and the same number of "|" fields, "#" headings, backtick code, ids, flags, numbers, curly quotes. Only exception: a line that STARTS with the speaker key "旁白：" or "你：" keeps that key exactly, and "旁白：" right after a "|" inside ⟦…⟧ stays as is; anywhere else "旁白：" becomes "Narrator: ".' + (gloss ? ' Character names: ' + gloss : '');
            for (let k = 0; k < rest.length; k += 20) { if (Date.now() > (ST.deadline || Infinity)) break; const part = rest.slice(k, k + 20).map(i => outL[i]); let arr = null;
              try { const txt = await L.llm([{ role: 'system', content: FIXSYS }, { role: 'user', content: JSON.stringify(part) }], Math.min(7000, 400 + part.join('').length * 3), 120000); arr = JSON.parse(txt.slice(txt.indexOf('['), txt.lastIndexOf(']') + 1)); } catch (_) { arr = null; }
              if (Array.isArray(arr) && arr.length === part.length) arr.forEach((d, j) => { d = fixNames(String(d == null ? '' : d)); if (d.trim() && shape(part[j]) === shape(d) && hanN(keyless(d)) < hanN(keyless(part[j]))) outL[rest[k + j]] = d; });
              await new Promise(z => setTimeout(z, 1200)); } }
          /* tr297：和逐行校验用同一把尺子 —— 行内保留的系统键「你：/旁白：」、韩语括号里注的汉字不算，残留 ≤1 个汉字算过（以前这里只要有 1 个汉字就算没过，两边标准不一，S++ 两百多行明明翻好了却被判失败） */
          const hanLeft297 = l => { let s = keyless(l == null ? '' : l).replace(/(旁白|你)\s*[：:]/g, ''); if (LG === 'ko') s = s.replace(/[（(][^）)]{0,16}[）)]/g, ''); return hanN(s); };
          /* tr299 · 英文原稿翻成中文：说话人和人物卡里的英文名换成中文名（一次性让模型给出音译表），正文里同名也照这张表 */
          if (LG === 'zh' && ST.srcEn) {
            const SPK2 = /^(\s*)([A-Za-z][A-Za-z.'\-]{0,20})(\s*[：:]\s*)/, en2 = new Set();
            base.forEach(l => { const t2 = String(l).trim(); if (/^⟦CHAR\|/.test(t2)) { const a = t2.slice(6).split('|')[0]; if (/^[A-Za-z][A-Za-z.'\- ]{0,30}$/.test(a)) en2.add(a); } else if (!/^[⟦#]/.test(t2)) { const m = String(l).match(SPK2); if (m) en2.add(m[2]); } });
            const list2 = [...en2].slice(0, 60); let zhN = {};
            if (list2.length) { for (let tr = 0; tr < 3 && !Object.keys(zhN).length; tr++) { try { const txt = await L.llm([{ role: 'system', content: 'Give the standard Simplified Chinese name for each English character name in a romance story (common transliteration, e.g. Lucien → 卢西恩, Roman → 罗曼; keep titles natural). Return ONLY a JSON array of strings, same order.' }, { role: 'user', content: JSON.stringify(list2) }], 1500, 60000); const arr = JSON.parse(txt.slice(txt.indexOf('['), txt.lastIndexOf(']') + 1)); if (Array.isArray(arr) && arr.length === list2.length) list2.forEach((n, i) => { const z = String(arr[i] || '').trim(); if (z && HAN.test(z) && z.length < 20) zhN[n] = z; }); } catch (_) {} } }
            const ks = Object.keys(zhN).sort((x, y) => y.length - x.length);
            outL.forEach((l, i) => { let s = String(l == null ? '' : l); const t2 = s.trim();
              if (/^⟦CHAR\|/.test(t2)) { s = s.replace(/⟦CHAR\|([^|⟧]*)/, (m, a) => '⟦CHAR|' + (zhN[a] || a)); }
              else if (!/^[⟦#]/.test(t2)) { const m = s.match(SPK2); if (m && zhN[m[2]]) s = m[1] + zhN[m[2]] + '：' + s.slice(m[0].length); }
              ks.forEach(k => { if (s.indexOf(k) >= 0 && !/^\s*⟦/.test(s)) s = s.split(k).join(zhN[k]); });
              outL[i] = s; });
            ST.zhNames = zhN;
          }
          const badLeft = (LG === 'ja' || ST.srcEn) ? bad : idx.filter(i => hanLeft297(outL[i]) > 1).length;
          const en = wasEnc ? encC(outL.join('\n')) : outL.join('\n'), left = hanN(outL.map(keyless).join('\n'));
          if (badLeft > Math.max(3, idx.length * 0.05)) throw new Error('未通过校验的行太多：' + badLeft + '/' + idx.length);
          /* tr299：翻成中文时，中文成为主稿（script），英文原稿挪到 script_en —— 和其他中文原稿作品同一种结构，中文界面就能正常显示 */
          const np = LG === 'zh' ? Object.assign({}, p, { script: en, script_en: (typeof p.script_en === 'string' && p.script_en.length > 200) ? p.script_en : p.script }) : Object.assign({}, p, { ['script_' + LG]: en });
          np.meta = Object.assign({}, p.meta || {}); const langs = new Set([].concat(np.meta.langs || [], [LG])); np.meta.langs = Array.from(langs);
          if (LG !== 'en') { const m0 = p.meta || {}; const src4 = [m0.title || w.title || '', m0.hook || '', m0.premise || '', m0.you || '']; let arr4 = null;
            for (let t = 0; t < 3 && !arr4; t++) { try { const txt = await L.llm([{ role: 'system', content: 'Translate these four store texts of an interactive romance story (title, one-line hook, premise, the player role) from Simplified Chinese into ' + LGN[LG] + '. Keep character names in this Latin spelling: ' + (gloss || '-') + '. Return ONLY a JSON array of 4 strings, same order.' }, { role: 'user', content: JSON.stringify(src4) }], 3000, 90000); const a = JSON.parse(txt.slice(txt.indexOf('['), txt.lastIndexOf(']') + 1)); if (Array.isArray(a) && a.length === 4 && a.every(x => typeof x === 'string')) arr4 = a; } catch (_) {} }
            if (arr4) np.meta[LG] = { title: arr4[0], hook: arr4[1], premise: arr4[2], you: arr4[3] }; }
          /* ti300：中文标题用正文第一行「# 标题」（和故事里显示的一致），别用单独再翻一遍、意思跑偏的那个 */
          if (LG === 'zh' && np.meta.zh) { const h1 = (outL.find(l => /^#\s+(?!CHAPTER|SCENE|CHOICE)/i.test(String(l || ''))) || '').replace(/^#\s+/, '').trim(); if (h1 && HAN.test(h1)) np.meta.zh.title = h1.slice(0, 80); }
          if (LG === 'zh') { np.meta.en = Object.assign({ title: w.title }, (p.meta && typeof p.meta.en === 'object' && p.meta.en) || {}); np.meta.langs = Array.from(new Set([].concat(np.meta.langs || [], ['zh', 'en']))); }
          await sql('UPDATE works SET pack=$2::jsonb, updated_at=now() WHERE id=$1', [w.id, JSON.stringify(np)]);
          if (LG === 'zh') { const z = (np.meta && np.meta.zh) || {}; await sql("UPDATE works SET lang='zh', title=COALESCE(NULLIF($2,''),title), hook=COALESCE(NULLIF($3,''),hook) WHERE id=$1", [w.id, String(z.title || '').slice(0, 80), String(z.hook || '').slice(0, 240)]); }
          ST.done.push({ id: w.id, lang: LG, title: w.title, lines: idx.length, bad, han_left: left });
          say('✓ [' + LG + '] ' + w.title + '（' + idx.length + ' 行，残留中文 ' + left + ' 字，未过校验 ' + bad + ' 行）');
        } catch (e) { ST.fail.push({ id: w.id, lang: LG, title: w.title, error: String(e.message || e).slice(0, 200) }); say('✗ [' + LG + '] ' + w.title + '：' + String(e.message || e).slice(0, 160)); }
      }
      ST.cur = null; say('全部结束');
    };
    ST.running = true; ST.at = new Date().toISOString(); ST.done = []; ST.fail = []; ST.log = [];
    run().catch(e => say('fatal ' + String(e.message || e))).finally(() => { ST.running = false; });
    await log('en_backfill', 'works', '', { force: b.force === true, ids: b.ids || null });
    return L.send(res, 200, { ok: true, state: ST });
  }
  if (r === 'secret') {
    if (!need('config')) return;
    const NAMES = { unity_s2s: 'secret_unity_s2s', google_sa: 'secret_google_sa', paypal: 'secret_paypal', xsolla_api: 'secret_xsolla_api', xsolla_wh: 'secret_xsolla_wh', xsolla_mode: 'secret_xsolla_mode', nowpay_api: 'secret_nowpay_api', nowpay_ipn: 'secret_nowpay_ipn', runware: 'secret_runware', openrouter: 'secret_openrouter', openrouter_model: 'secret_openrouter_model', stripe_sk: 'secret_stripe_sk', opcpay_key: 'secret_opcpay_key' };
    if (req.method === 'GET') { const rows = await sql("SELECT key, updated_at, CASE WHEN key IN ('secret_xsolla_mode','secret_openrouter_model') THEN value END AS value FROM config WHERE key LIKE 'secret_%'"); const out = { stripe_wh: { set: !!rows.find(r => r.key === 'secret_stripe_wh') }, opcpay_wh: { set: !!rows.find(r => r.key === 'secret_opcpay_wh') } }; for (const [n, k] of Object.entries(NAMES)) { const x = rows.find(r => r.key === k); out[n] = { set: !!x, at: x ? x.updated_at : null }; if ((n === 'xsolla_mode' || n === 'openrouter_model') && x) out[n].value = x.value; } return L.send(res, 200, out); }
    const key = NAMES[String(b.name || '')]; if (!key) return L.bad(res, '未知的密钥名');
    const val = String(b.value || '').trim();
    if (key === 'secret_unity_s2s' && !/^[0-9a-fA-F]{16,128}$/.test(val)) return L.bad(res, '密钥格式不对');
    if (key === 'secret_paypal' && !/^[A-Za-z0-9_-]{20,200}$/.test(val)) return L.bad(res, 'PayPal Secret 格式不对');
    if (key === 'secret_xsolla_api' && !/^[A-Za-z0-9_-]{16,200}$/.test(val)) return L.bad(res, 'Xsolla API Key 格式不对');
    if (key === 'secret_xsolla_wh' && !/^[\x21-\x7e]{6,200}$/.test(val)) return L.bad(res, 'Webhook 密钥格式不对');
    if (key === 'secret_nowpay_api' && !/^[A-Za-z0-9-]{16,200}$/.test(val)) return L.bad(res, 'NOWPayments API Key 格式不对');
    if (key === 'secret_nowpay_ipn' && !/^[\x21-\x7e]{6,200}$/.test(val)) return L.bad(res, 'IPN 密钥格式不对');
    if (key === 'secret_runware' && !/^[A-Za-z0-9_-]{16,200}$/.test(val)) return L.bad(res, 'Runware API Key 格式不对');
    if (key === 'secret_openrouter' && !/^sk-or-[A-Za-z0-9_-]{20,200}$/.test(val)) return L.bad(res, 'OpenRouter Key 格式不对（应以 sk-or- 开头）');
    if (key === 'secret_openrouter_model' && !/^[A-Za-z0-9._-]+\/[A-Za-z0-9._:-]+$/.test(val)) return L.bad(res, '模型名格式不对，例如 google/gemma-4-31b-it');
    if (key === 'secret_xsolla_mode' && !/^(sandbox|live)$/.test(val)) return L.bad(res, '模式只能是 sandbox 或 live');
    if (key === 'secret_opcpay_key' && !/^yrp_(live|test)_[A-Za-z0-9_-]{8,250}$/.test(val)) return L.bad(res, '一人付 API Key 格式不对（应以 yrp_live_ 开头）');
    if (key === 'secret_stripe_sk' && !/^(sk|rk)_(live|test)_[A-Za-z0-9]{16,250}$/.test(val)) return L.bad(res, 'Stripe 私钥格式不对（应以 sk_live_ 或 sk_test_ 开头）');
    if (key === 'secret_google_sa') { let o = null; try { o = JSON.parse(val); } catch (_) {} if (!o || !o.client_email || !o.private_key || val.length > 20000) return L.bad(res, '请粘贴完整的服务账号 JSON（里面要有 client_email 和 private_key）'); }
    await sql('INSERT INTO config (key, value, updated_by, updated_at) VALUES ($1,$2::jsonb,$3,now()) ON CONFLICT (key) DO UPDATE SET value=$2::jsonb, updated_by=$3, updated_at=now()', [key, JSON.stringify(val), A.name || A.username]); L.configReset(); if (/^secret_openrouter/.test(key) && L.loadOpenRouter) await L.loadOpenRouter(true);
    await log('secret_update', 'secret', key, { set: true });
    /* 2026-12-04 Stripe：保存私钥后自动在 Stripe 建 Webhook（指向 /api/stripe?r=webhook）并保存签名密钥 */
    if (key === 'secret_opcpay_key') { let wh = null; try { wh = await require('./alipay').ensureWebhook(sql, val, A.name || A.username); } catch (e) { wh = { ok: false, error: String(e && e.message || e).slice(0, 200) }; } return L.send(res, 200, { ok: true, webhook: wh }); }
    if (key === 'secret_stripe_sk') { let wh = null; try { wh = await require('./stripe').ensureWebhook(sql, val, A.name || A.username); } catch (e) { wh = { ok: false, error: String(e && e.message || e).slice(0, 200) }; } return L.send(res, 200, { ok: true, webhook: wh }); }
    return L.send(res, 200, { ok: true });
  }
  if (r === 'config') {
    if (!need('config')) return;
    if (req.method === 'GET') { const c = Object.assign({}, await L.config()); Object.keys(c).forEach(k => { if (/^secret_/.test(k)) delete c[k]; }); const rows = await sql("SELECT key, updated_by, updated_at FROM config WHERE key NOT LIKE 'secret_%'"); return L.send(res, 200, { values: c, defaults: L.CONFIG_DEFAULTS, meta: rows }); }
    const vals = b.values || {}; const changed = {};
    for (const [k, v] of Object.entries(vals)) {
      if (!(k in L.CONFIG_DEFAULTS)) continue;
      const d = L.CONFIG_DEFAULTS[k]; if (typeof d !== typeof v || (typeof d === 'number' && !(v >= 0 && v <= 1e6))) return L.bad(res, '配置项 ' + k + ' 的值不合法');
      await sql('INSERT INTO config (key, value, updated_by, updated_at) VALUES ($1,$2::jsonb,$3,now()) ON CONFLICT (key) DO UPDATE SET value=$2::jsonb, updated_by=$3, updated_at=now()', [k, JSON.stringify(v), A.name || A.username]); changed[k] = v;
    }
    L.configReset(); await log('config_update', 'config', Object.keys(changed).join(','), changed);
    return L.send(res, 200, { ok: true, changed });
  }

  /* ---------- 接口目录 ----------
     数据来自 api/_index.js（由 tools/api-index.mjs 从 api/*.js 里提出来）。后台「API」页读它。 */
  if (r === 'api_index') {
    if (!need('config')) return;
    return L.send(res, 200, { endpoints: require('./_index') });
  }

  /* ---------- 语音 API（协议 / 地址 / 密钥 / 测通路） ----------
     密钥存服务器（config 表 key='tts'），后台只显示「已设置」不回显明文；「测」= 用当前配置真合成一句。 */
  if (r === 'tts_config') {
    if (!need('config')) return;
    if (req.method === 'GET') {
      const rows = await sql("SELECT value, updated_by, updated_at FROM config WHERE key='tts'");
      const v = (rows[0] && rows[0].value) || {};
      return L.send(res, 200, {
        protocol: v.protocol || 'openai', url: v.url || '', model: v.model || '', voice: v.voice || '',
        hasKey: !!v.key, updated_by: rows[0] && rows[0].updated_by, updated_at: rows[0] && rows[0].updated_at,
        env: { url: process.env.TTS_URL || '', model: process.env.TTS_MODEL || '', key: !!process.env.TTS_KEY },
      });
    }
    const cur = (await sql("SELECT value FROM config WHERE key='tts'"))[0];
    const old = (cur && cur.value) || {};
    const keyIn = (b.key === undefined || b.key === null || b.key === '') ? (old.key || '') : String(b.key).slice(0, 400);
    const next = { protocol: String(b.protocol || 'openai').slice(0, 20), url: String(b.url || '').slice(0, 400), model: String(b.model || '').slice(0, 100), voice: String(b.voice || '').slice(0, 40), key: keyIn };
    await sql("INSERT INTO config (key, value, updated_by, updated_at) VALUES ('tts', $1::jsonb, $2, now()) ON CONFLICT (key) DO UPDATE SET value=$1::jsonb, updated_by=$2, updated_at=now()", [JSON.stringify(next), A.name || A.username]);
    L.configReset(); await log('tts_config', 'config', 'tts', { url: next.url, model: next.model, key: next.key ? '(set)' : '(empty)' });
    return L.send(res, 200, { ok: true, url: next.url, model: next.model, hasKey: !!next.key });
  }
  if (r === 'tts_probe') {
    if (!need('config')) return;
    const v = ((await L.config()).tts) || {};
    const base = String(v.url || process.env.TTS_URL || '').replace(/\/+$/, '');
    const key = v.key || process.env.TTS_KEY || '';
    const model = v.model || process.env.TTS_MODEL || 'tts-1';
    const voice = String(b.voice || v.voice || 'alloy').slice(0, 40);
    if (!base) return L.send(res, 200, { ok: false, error: '地址是空的 —— 填一个，或者用环境变量 TTS_URL' });
    const ep = /\/v1\/audio\/speech$/.test(base) ? base : base + '/v1/audio/speech';
    const t0 = Date.now();
    try {
      const r2 = await fetch(ep, {
        method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, key ? { Authorization: 'Bearer ' + key } : {}),
        body: JSON.stringify({ model, input: String(b.text || '你好，这是语音通路测试。'), voice, response_format: 'mp3' }),
      });
      const ct = r2.headers.get('content-type') || '';
      const buf = Buffer.from(await r2.arrayBuffer());
      if (!r2.ok) return L.send(res, 200, { ok: false, ms: Date.now() - t0, status: r2.status, ep, model, voice, error: buf.toString('utf8').slice(0, 400) });
      return L.send(res, 200, { ok: true, ms: Date.now() - t0, status: r2.status, ep, model, voice, bytes: buf.length, type: ct, head: buf.slice(0, 4).toString('latin1') });
    } catch (e) {
      return L.send(res, 200, { ok: false, ms: Date.now() - t0, ep, model, voice, error: String((e && e.message) || e).slice(0, 400) });
    }
  }

  /* ---------- in-app notices ---------- */
  if (r === 'notices') {
    if (!need('notices')) return;
    if (req.method === 'GET') return L.send(res, 200, { rows: await sql('SELECT * FROM notices ORDER BY id DESC LIMIT 200') });
    if (b.op === 'delete') { await sql('DELETE FROM notices WHERE id=$1', [Number(b.id)]); await log('notice_delete', 'notice', b.id); return L.send(res, 200, { ok: true }); }
    const n = b.notice || {}; if (!String(n.title || '').trim()) return L.bad(res, '标题必填');
    const vals = [String(n.title).slice(0, 80), String(n.body || '').slice(0, 1000), String(n.lang || 'all').slice(0, 5), String(n.kind || 'banner').slice(0, 10), n.active !== false, n.starts_at || null, n.ends_at || null];
    if (n.id) { await sql('UPDATE notices SET title=$2, body=$3, lang=$4, kind=$5, active=$6, starts_at=$7, ends_at=$8 WHERE id=$1', [Number(n.id), ...vals]); await log('notice_update', 'notice', n.id, n); }
    else { const x = await sql('INSERT INTO notices (title, body, lang, kind, active, starts_at, ends_at, created_by) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING id', [...vals, A.name || A.username]); await log('notice_create', 'notice', x[0].id, n); }
    return L.send(res, 200, { ok: true });
  }

  /* ---------- console accounts ---------- */
  if (r === 'admins') {
    if (!need('admins')) return;
    if (req.method === 'GET') { const ml = await mustList(); return L.send(res, 200, { rows: (await sql('SELECT id, username, name, role, status, created_by, created_at, last_login FROM admins ORDER BY created_at')).map(x => Object.assign(x, { must_change: ml.includes(x.id) })), roles: Object.keys(L.ROLES) }); }
    const op = b.op;
    if (op === 'create') {
      const username = String(b.username || '').trim().toLowerCase(), pw = String(b.password || ''), role = String(b.role || '');
      if (!/^[a-z0-9_.-]{3,30}$/.test(username)) return L.bad(res, '用户名 3–30 位字母数字'); if (pw.length < 8) return L.bad(res, '初始密码至少 8 位'); if (!L.ROLES[role]) return L.bad(res, '角色不对');
      if ((await sql('SELECT 1 FROM admins WHERE username=$1', [username]))[0]) return L.bad(res, '用户名已存在');
      const id = L.newId('ad_'); await sql('INSERT INTO admins (id, username, pass, name, role, created_by) VALUES ($1,$2,$3,$4,$5,$6)', [id, username, L.hashPass(pw), String(b.name || username).slice(0, 30), role, A.name || A.username]);
      await log('admin_create', 'admin', id, { username, role }); return L.send(res, 200, { ok: true, id });
    }
    if (op === 'bulkpw') {
      const pw = String(b.password || ''); if (pw.length < 6) return L.bad(res, '初始密码至少 6 位');
      const ids = (Array.isArray(b.ids) ? b.ids : []).map(String).filter(x => x && x !== A.id).slice(0, 200); if (!ids.length) return L.bad(res, '请先勾选账号');
      const rows = await sql('UPDATE admins SET pass=$2, tv=COALESCE(tv,0)+1 WHERE id = ANY($1::text[]) AND role <> $3 RETURNING id, username', [ids, L.hashPass(pw), 'owner']);
      await setMust(rows.map(x => x.id), true);
      await log('admin_bulk_password', 'admin', '', { n: rows.length, users: rows.map(x => x.username) });
      return L.send(res, 200, { ok: true, n: rows.length });
    }
    const t = (await sql('SELECT * FROM admins WHERE id=$1', [String(b.id || '')]))[0]; if (!t) return L.bad(res, '账号不存在', 404);
    if (t.id === A.id && op !== 'update') return L.bad(res, '不能对自己执行这个操作');
    if (op === 'update') { const role = L.ROLES[b.role] ? b.role : t.role; if (t.id === A.id && role !== t.role) return L.bad(res, '不能修改自己的角色'); await sql('UPDATE admins SET name=$2, role=$3 WHERE id=$1', [t.id, String(b.name || t.name).slice(0, 30), role]); await log('admin_update', 'admin', t.id, { name: b.name, role }); return L.send(res, 200, { ok: true }); }
    if (op === 'disable' || op === 'enable') { await sql('UPDATE admins SET status=$2, tv=COALESCE(tv,0)+1 WHERE id=$1', [t.id, op === 'disable' ? 'disabled' : 'active']); await log('admin_' + op, 'admin', t.id); return L.send(res, 200, { ok: true }); }
    if (op === 'resetpw') { const pw = 'Miru-' + L.crypto.randomBytes(5).toString('hex'); await sql('UPDATE admins SET pass=$2, tv=COALESCE(tv,0)+1 WHERE id=$1', [t.id, L.hashPass(pw)]); await setMust([t.id], true); await log('admin_reset_password', 'admin', t.id); return L.send(res, 200, { password: pw }); }
    if (op === 'delete') { await sql('DELETE FROM admins WHERE id=$1', [t.id]); await log('admin_delete', 'admin', t.id, { username: t.username }); return L.send(res, 200, { ok: true }); }
    return L.bad(res, 'unknown op');
  }

  /* ---------- audit log & analytics ---------- */
  if (r === 'audit') {
    if (!need('audit')) return; const p = PAGE(q); const args = []; let w = '1=1';
    if (q.admin) { args.push(like(q.admin)); w += ` AND admin_name ILIKE $${args.length}`; }
    if (q.action) { args.push(like(q.action)); w += ` AND action ILIKE $${args.length}`; }
    if (q.target) { args.push(String(q.target)); w += ` AND target_id=$${args.length}`; }
    const total = (await sql(`SELECT count(*)::int AS n FROM audit_log WHERE ${w}`, args))[0].n;
    return L.send(res, 200, { total, rows: await sql(`SELECT * FROM audit_log WHERE ${w} ORDER BY id DESC LIMIT ${p.size} OFFSET ${p.off}`, args) });
  }
  if (r === 'events') {
    if (!need('events')) return; const days = Math.min(Number(q.days) || 14, 90);
    /* 2026-11-27 安卓闪退诊断：?name=android_crash / android_boot 直接列出原始记录（含堆栈、版本、机型） */
    if (q.name && /^(android_[a-z]+|prodiag|pro205_fail|boot_blank|boot_err|play_fail|play_start|opcpay_event)$/.test(String(q.name))) { const raw = await sql("SELECT name, props, at FROM events WHERE name=$1 AND at > now() - ($2 || ' days')::interval ORDER BY at DESC LIMIT 100", [String(q.name), String(days)]); return L.send(res, 200, { days, name: q.name, rows: raw }); }
    const rows = await sql(`SELECT name, at::date AS day, count(*)::int AS n, count(DISTINCT user_id)::int AS users FROM events WHERE at > now() - ($1 || ' days')::interval GROUP BY 1, 2 ORDER BY 2, 1`, [String(days)]);
    const totals = await sql(`SELECT name, count(*)::int AS n, count(DISTINCT user_id)::int AS users FROM events WHERE at > now() - ($1 || ' days')::interval GROUP BY 1 ORDER BY 2 DESC`, [String(days)]);
    return L.send(res, 200, { days, rows, totals });
  }

  /* ---------- 剧本生产 · 5-step workbench (选题素材 → 生成 → 自动检查 → 编剧审改 → 上线) ---------- */
  /* ---------- 2026-11-24 · 作者账号（role=writer）：只看、只改自己的剧本；上传素材进文件存储；上线由 owner / admin / reviewer 点 ----------
     归属记在 config.owner_id（创建它的后台账号 id；老剧本没有 = 只有非作者账号能看）。不改表结构，数据库账号没有 ALTER 权限也能用。 */
  const WR = A.role === 'writer';
  const ownerOf = s => (s && s.config && s.config.owner_id) || '';
  const ReleaseV33 = require('./_v33release');
  const releaseSlug = s => (s && s.config && s.config.official_release_slug) || '';
  const auditV33 = async s => {
    const translations = {}, cf = s.config || {};
    for (const lg of ReleaseV33.LOCALES) {
      const sid = cf[lg + '_sid'];
      if (typeof sid !== 'string' || !sid) continue;
      translations[lg] = (await sql('SELECT id, title, lang, chapters FROM scripts WHERE id=$1', [sid]))[0];
    }
    return { ...ReleaseV33.audit(s, translations), translations };
  };
  if (r === 'scripts') {
    if (!need('scripts')) return;
    return L.send(res, 200, { rows: await sql("SELECT id, title, orient, lang, stage, status, work_id, config->>'owner_id' AS owner_id, created_by, updated_by, created_at, updated_at, published_at, jsonb_array_length(COALESCE(chapters,'[]'::jsonb))::int AS chapters FROM scripts" + (WR ? " WHERE config->>'owner_id'=$1" : "") + " ORDER BY updated_at DESC LIMIT 200", WR ? [A.id] : []) });
  }
  /* 素材上传：PUT /api/admin?r=script_upload&id=<剧本>&slot=<槽位>&name=<文件名>，body = 文件本身 → 文件存储 → 写进 config.assets[槽位] */
  if (r === 'script_upload') {
    if (!need('scripts')) return;
    if (req.method !== 'PUT') return L.bad(res, '请用 PUT 上传');
    if (!L.hasBlob()) return L.bad(res, '文件存储没有配置', 503);
    const s = (await sql('SELECT id, config FROM scripts WHERE id=$1', [String(q.id || '')]))[0]; if (!s) return L.bad(res, '剧本不存在', 404);
    if (WR && ownerOf(s) !== A.id) return deny(res);
    const mime = String(req.headers['content-type'] || '').split(';')[0].toLowerCase();
    const cls = /^image\//.test(mime) ? 'image' : /^video\//.test(mime) ? 'video' : /^audio\//.test(mime) ? 'audio' : null;
    if (!cls) return L.bad(res, '只能上传图片、视频或音频');
    const slot = String(q.slot || '').toLowerCase().replace(/[^a-z0-9_]/g, '_').slice(0, 80); if (!slot) return L.bad(res, '缺少槽位名');
    let buf = await L.readBody(req);
    /* 大文件分块：服务器前面的 nginx 单次请求上限约 5MB，后台把大于 4MB 的文件切块传（&up=<批次>&part=<序号>&parts=<总数>），收齐再合并 */
    const parts = Math.max(1, Math.min(40, Number(q.parts) || 1)), part = Math.max(0, Number(q.part) || 0);
    if (parts > 1) {
      const up = String(q.up || '').replace(/[^a-z0-9]/gi, '').slice(0, 40); if (!up) return L.bad(res, '缺少分块批次');
      const fs = require('fs'), path = require('path'), dir = path.join(require('os').tmpdir(), 'miru_up_' + up);
      fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, String(part)), buf);
      if (fs.readdirSync(dir).length < parts) return L.send(res, 200, { ok: true, part, parts, pending: true });
      buf = Buffer.concat([...Array(parts).keys()].map(i => fs.readFileSync(path.join(dir, String(i)))));
      try { fs.rmSync(dir, { recursive: true, force: true }); } catch (_) {}
    }
    if (!buf.length) return L.bad(res, '空文件');
    const LIM = { image: 12, video: 60, audio: 15 }; if (buf.length > LIM[cls] * 1048576) return L.bad(res, '文件太大（最大 ' + LIM[cls] + 'MB）', 413);
    const ext = ((String(q.name || '').match(/\.([a-z0-9]{2,5})$/i) || [])[1] || mime.split('/')[1] || 'bin').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 5);
    const url = await L.blobPut('works/' + s.id + '/' + slot + '.' + ext, buf, mime);
    const add = { [slot]: url }; if (slot === 'home_video') Object.assign(add, { vid_open: url, opening_video: url });
    await sql("UPDATE scripts SET config = jsonb_set(COALESCE(config,'{}'::jsonb), '{assets}', COALESCE(config->'assets','{}'::jsonb) || $2::jsonb), updated_by=$3, updated_at=now() WHERE id=$1", [s.id, JSON.stringify(add), A.name || A.username]);
    await log('script_upload', 'script', s.id, { slot, size: buf.length, mime });
    return L.send(res, 200, { ok: true, slot, url });
  }
  if (r === 'script') {
    if (!need('scripts')) return;
    if (req.method === 'GET') {
      const s = (await sql('SELECT * FROM scripts WHERE id=$1', [String(q.id || '')]))[0]; if (!s) return L.bad(res, '剧本不存在', 404);
      if (WR && ownerOf(s) !== A.id) return deny(res);
      if (q.versions) return L.send(res, 200, { rows: await sql('SELECT id, stage, note, by_name, at FROM script_versions WHERE script_id=$1 ORDER BY id DESC LIMIT 100', [s.id]) });
      if (q.version) { const v = (await sql('SELECT * FROM script_versions WHERE script_id=$1 AND id=$2', [s.id, Number(q.version)]))[0]; return L.send(res, 200, { version: v || null }); }
      return L.send(res, 200, { script: s });
    }
    const op = b.op, who = A.name || A.username;
    /* 编剧中文稿识别：不写库，只返回识别结果和故事圣经，人看过再放进 art/official/。规则见 api/_scriptparse.js */
    if (op === 'manuscript') {
      const r = require('./_scriptparse').parseManuscript(String(b.text || '').slice(0, 400000), { id: String(b.workId || '').slice(0, 60) });
      const st = r.bible ? require('./_stylecheck').checkBible(r.bible) : { err: [], warn: [] };
      await log('script_manuscript', 'script', '', { err: r.err.length + st.err.length, chapters: (r.stats || {}).chapters || 0 });
      return L.send(res, 200, { ok: r.ok && !st.err.length, err: r.err.concat(st.err), warn: r.warn.concat(st.warn), stats: r.stats, images: r.images, bible: r.bible });
    }
    if (op === 'create') {
      const title = String(b.title || '').trim().slice(0, 80); if (!title) return L.bad(res, '标题必填');
      const id = L.newId('sc_'), cf = Object.assign({}, b.config || {}, { owner_id: A.id });
      if (Object.hasOwn(cf, 'official_release_slug')) {
        if (!ReleaseV33.roleCanAssign(A.role)) return deny(res);
        if (!ReleaseV33.hasSlug(cf.official_release_slug) || (b.lang || 'zh') !== 'zh') return L.bad(res, '无效的 v3.3 官方发布标识或主稿语言');
      }
      await sql('INSERT INTO scripts (id, title, orient, lang, config, research, brief, created_by, updated_by) VALUES ($1,$2,$3,$4,$5::jsonb,$6::jsonb,$7,$8,$8)', [id, title, String(b.orient || 'bl').slice(0, 4), String(b.lang || 'zh').slice(0, 5), JSON.stringify(cf), b.research ? JSON.stringify(b.research) : null, b.brief ? String(b.brief).slice(0, 60000) : null, who]);
      await log('script_create', 'script', id, { title }); return L.send(res, 200, { id });
    }
    const s = (await sql('SELECT * FROM scripts WHERE id=$1', [String(b.id || '')]))[0]; if (!s) return L.bad(res, '剧本不存在', 404);
    if (WR && (ownerOf(s) !== A.id || releaseSlug(s))) return deny(res);
    /* ---------- 自动审查（D先生）----------
       2026-10-28：官方剧的 publish 原来只查「有章节」+「有人点了审改通过」，
       而「这份文本能不能播」没有任何东西看。这一步就是那个看的人：
       结构（章/场景/选择/收尾/指令闭包/未知指令）+ 受限词，两条都跑，绿了才敢盖 review.approved。 */
    if (op === 'autoreview') {
      const QA = require('./_dslqa');
      const md = '# ' + s.title + '\n\n' + (s.chapters || []).slice().sort((x, y) => x.n - y.n).map(c => c.md).join('\n\n');
      const q = QA.dslQA(md);
      const sf = L.safety([md]);
      /* 2026-11-05：样式检查和结构、受限词一起跑。规则在 api/_stylecheck.js，命令行版见 tools/script-style-check.mjs */
      const Style = require('./_stylecheck');
      const st = Style.checkDsl(md);
      const err = q.err.concat(sf.length ? ['受限词：' + sf.join('; ')] : [], st.err.map(x => '样式：' + x));
      /* 2026-11-27 产品决定：每章 2 个小游戏，少了算硬错（dslQA 本身只给提醒） */
      const v33 = releaseSlug(s) ? await auditV33(s) : null;
      if (v33) {
        err.push(...v33.errors);
        for (const [lg, e] of Object.entries(v33.translations)) {
          if (!e) continue;
          const text = ReleaseV33.markdown(e);
          const safety = L.safety([text]);
          if (safety.length) err.push(lg + '：受限词：' + safety.join('; '));
          Style.checkDsl(text).err.forEach(x => err.push(lg + '：样式：' + x));
        }
      } else {
        (q.perCh || []).forEach(c => { if ((c.mg || 0) < 2) err.push('第 ' + c.n + ' 章只有 ' + (c.mg || 0) + ' 个小游戏 ⟦MG|…⟧：规范要求每章 2 个'); });
      }
      q.warn = (q.warn || []).filter(x => !/个小游戏 ⟦MG\|…⟧：规范要求每章 2 个/.test(x));
      /* 2026-11-27 日 / 韩 / 西 / 英 独立剧本一起查：结构硬错算进来；和中文版章节数、行数对不上、或者有大量重复套话，都要拦（规则「日韩西版本」） */
      { const cf = s.config || {}; const LBL = { en: '英文版', ja: '日文版', ko: '韩文版', es: '西语版' };
        const zl = md.split('\n').filter(x => x.trim()).length;
        for (const LG of ['en', 'ja', 'ko', 'es']) { const sid = cf[LG + '_sid']; if (!sid) continue;
          const e = v33 ? v33.translations[LG] : (await sql('SELECT title, chapters FROM scripts WHERE id=$1', [String(sid)]))[0]; if (!e) { err.push(LBL[LG] + '：关联的剧本不存在'); continue; }
          const ch2 = (e.chapters || []).slice().sort((x, y) => x.n - y.n); const md2 = '# ' + e.title + '\n\n' + ch2.map(c => c.md).join('\n\n');
          const q2 = QA.dslQA(md2); q2.err.forEach(x => err.push(LBL[LG] + '：' + x));
          if (ch2.length !== (s.chapters || []).length) err.push(LBL[LG] + '：章节数 ' + ch2.length + ' 和中文版 ' + (s.chapters || []).length + ' 不一样');
          const l2 = md2.split('\n').filter(x => x.trim()).length; if (Math.abs(l2 - zl) > 2) err.push(LBL[LG] + '：正文 ' + l2 + ' 行，中文版 ' + zl + ' 行——译文要和中文行行对齐');
          if ((q2.stats.repeats || 0) > (q.stats.repeats || 0) + 2) err.push(LBL[LG] + '：重复套话 ' + q2.stats.repeats + ' 句，明显多于中文版（' + (q.stats.repeats || 0) + '）——像没翻的占位，按原稿重译');
          (q2.warn || []).filter(x => /重复了 4 次/.test(x)).forEach(x => q.warn.push(LBL[LG] + '：' + x)); } }
      q.warn = (q.warn || []).concat(st.warn.map(x => '样式：' + x));
      const review = { approved: !err.length, auto: true, by: 'D先生', at: Date.now(), notes: '自动审查：结构' + (q.ok ? '通过' : '不通过') + ' · 受限词 ' + sf.length + ' · 样式硬错 ' + st.err.length, checks: { list: [], stats: q.stats, perCh: q.perCh } };
      if (v33) review.release = { policy: ReleaseV33.POLICY, slug: releaseSlug(s), fingerprint: v33.fingerprint };
      /* 回执（2026-10-29 · Ann）：「bl 还是 bg 应该第一时间就能回复」——所以回执是**固定形状的一段话**，
         谁跑审查都能整段复制给药方/编剧，不用自己拼。取向那一行是重点：声明 / 推断分开写。 */
      const ORLBL = { bg: '女性向 M/F', bl: 'BL', gl: 'GL' };
      const o = (q.stats && q.stats.orient) || {};
      const orLine = o.final
        ? ('取向 ' + o.final + '（' + ORLBL[o.final] + '）· ' + (o.declared ? '剧本声明' : '按角色卡推断（建议在第一章写一行 ⟦ORIENT|' + o.final + '⟧）'))
        : '取向 未知（没有 ⟦ORIENT⟧，也没有能推断的角色卡）';
      const warnList = (q.warn || []).slice(0, 3);
      const receipt = [
        '《' + s.title + '》',
        '章 ' + q.stats.chapters + ' · 场景 ' + q.stats.scenes + ' · 选择 ' + q.stats.choices + ' · 选项 ' + q.stats.options + ' · 收尾 ' + q.stats.dots + ' · 「你：」' + q.stats.you,
        orLine,
        '未识别指令 ' + (q.stats.unknown || []).length + ' · 受限词 ' + sf.length + ' · 样式硬错 ' + st.err.length,
        '资产 ' + ((q.stats.assets && q.stats.assets.total) || 0) + ' 个声明槽位（背景 ' + ((q.stats.assets && q.stats.assets.bg) || 0) + ' · CG ' + ((q.stats.assets && q.stats.assets.cg) || 0) + ' · 视频 ' + ((q.stats.assets && q.stats.assets.video) || 0) + ' · 照片 ' + ((q.stats.assets && q.stats.assets.photo) || 0) + ' · 道具 ' + ((q.stats.assets && q.stats.assets.item) || 0) + '）· 上线后若没有 art/official/<work_id>.json，这些槽位会静默无图',
        '结论：' + (err.length ? '不通过（' + err.length + ' 个硬错）' : '通过') + '（' + err.length + ' 硬错 / ' + (q.warn || []).length + ' 提醒）',
        warnList.length ? ('提醒：' + warnList.map((w, i) => (i + 1) + ') ' + w).join(' ')) : '',
      ].filter(Boolean).join('\n');
      const qa = { err, warn: q.warn, ok: q.ok ? ['结构检查通过'] : [], info: ['stats: ' + JSON.stringify(q.stats)], receipt, auto: true, by: 'D先生', at: Date.now() };
      await sql("UPDATE scripts SET qa=$2::jsonb, review=$3::jsonb, stage=GREATEST(stage,4), orient=COALESCE($5,orient), updated_by=$4, updated_at=now() WHERE id=$1", [s.id, JSON.stringify(qa), JSON.stringify(review), who, (q.stats && q.stats.orient && q.stats.orient.final) || null]);
      await log('script_autoreview', 'script', s.id, { err: err.length, warn: q.warn.length });
      return L.send(res, 200, { ok: !err.length, err, warn: q.warn, stats: q.stats, perCh: q.perCh, review, receipt });
    }
    if (op === 'save') {
      const f = b.patch || {}, sets = [], args = [s.id];
      const put = (col, v, json) => { args.push(json ? JSON.stringify(v) : v); sets.push(col + '=$' + args.length + (json ? '::jsonb' : '')); };
      if ('title' in f) put('title', String(f.title || s.title).slice(0, 80));
      if ('orient' in f) put('orient', String(f.orient || 'bl').slice(0, 4));
      if ('lang' in f) put('lang', String(f.lang || 'zh').slice(0, 5));
      if ('config' in f) {
        const c = Object.assign({}, f.config || {}), slug = releaseSlug(s);
        if (Object.hasOwn(c, 'official_release_slug') && c.official_release_slug !== slug) return L.bad(res, '不能变更官方发布标识');
        if (slug) c.official_release_slug = slug; else delete c.official_release_slug;
        if (!c.assets && s.config && s.config.assets) c.assets = s.config.assets; /* 素材表只由上传接口写，别被旧的页面数据盖掉 */
        if (ownerOf(s)) c.owner_id = ownerOf(s); else delete c.owner_id; /* 归属不能从页面改 */
        put('config', c, true);
      }
      if ('research' in f) put('research', f.research || null, true);
      if ('brief' in f) put('brief', String(f.brief || '').slice(0, 60000));
      if ('outline' in f) put('outline', String(f.outline || '').slice(0, 120000));
      if ('chapters' in f) { const ch = Array.isArray(f.chapters) ? f.chapters.slice(0, 40).map(c => ({ n: Number(c.n) || 0, t: String(c.t || '').slice(0, 80), md: String(c.md || '').slice(0, 200000), at: c.at || Date.now(), by: c.by || who })) : []; if (JSON.stringify(ch).length > 3500000) return L.bad(res, '剧本太大（超过 3.5MB）', 413); put('chapters', ch, true); }
      if ('qa' in f) put('qa', f.qa || null, true);
      if ('review' in f) {
        const manualReview = Object.assign({}, f.review || {}, { by: who, at: Date.now() });
        // The v3.3 fingerprint/approval can only come from the server-side review.
        if (releaseSlug(s)) { delete manualReview.release; delete manualReview.auto; }
        put('review', manualReview, true);
      }
      if ('stage' in f) { const st = Math.max(1, Math.min(5, Number(f.stage) || 1)); put('stage', st); }
      if (!sets.length) return L.bad(res, '没有要保存的内容');
      args.push(who); sets.push('updated_by=$' + args.length); sets.push('updated_at=now()');
      const up = (await sql('UPDATE scripts SET ' + sets.join(', ') + ' WHERE id=$1 RETURNING *', args))[0];
      if (b.snapshot) await sql('INSERT INTO script_versions (script_id, stage, note, data, by_name) VALUES ($1,$2,$3,$4::jsonb,$5)', [s.id, up.stage, String(b.snapshot).slice(0, 120), JSON.stringify({ outline: up.outline, chapters: up.chapters, config: up.config, brief: up.brief, qa: up.qa, review: up.review }), who]);
      await log('script_save', 'script', s.id, { fields: Object.keys(f), snapshot: b.snapshot || null }); return L.send(res, 200, { script: up });
    }
    if (op === 'restore') {
      const v = (await sql('SELECT * FROM script_versions WHERE script_id=$1 AND id=$2', [s.id, Number(b.version)]))[0]; if (!v) return L.bad(res, '版本不存在', 404);
      const d = v.data || {};
      const up = (await sql('UPDATE scripts SET outline=$2, chapters=$3::jsonb, updated_by=$4, updated_at=now() WHERE id=$1 RETURNING *', [s.id, d.outline || null, JSON.stringify(d.chapters || []), who]))[0];
      await log('script_restore', 'script', s.id, { version: v.id }); return L.send(res, 200, { script: up });
    }
    if (op === 'submit') {
      if (!(s.chapters || []).length) return L.bad(res, '还没有章节');
      await sql("UPDATE scripts SET status=CASE WHEN status='live' THEN 'live' ELSE 'review' END, updated_by=$2, updated_at=now() WHERE id=$1", [s.id, who]);
      await log('script_submit', 'script', s.id, { title: s.title }); return L.send(res, 200, { ok: true });
    }
    if (op === 'publish') {
      if (WR) return L.bad(res, '作者账号不能直接上线：请点「提交审核」，由管理员检查后上线');
      const ch = s.chapters || []; if (!ch.length) return L.bad(res, '还没有章节');
      if (!(s.review && s.review.approved)) return L.bad(res, '第 4 步「编剧审改」还没有标记通过，不能上线');
      if (s.qa && Array.isArray(s.qa.err) && s.qa.err.length && !b.force) return L.bad(res, '自动检查还有 ' + s.qa.err.length + ' 个错误，请先修改（或由超级管理员强制上线）');
      if (b.force && A.role !== 'owner') return deny(res);
      const md = '# ' + s.title + '\n\n' + ch.slice().sort((x, y) => x.n - y.n).map(c => c.md).join('\n\n');
      const v33 = releaseSlug(s) ? await auditV33(s) : null;
      if (v33) {
        if (b.force) return L.bad(res, 'v3.3 官方发布不能强制上线');
        if (v33.errors.length) return L.bad(res, 'v3.3 发布检查不通过：' + v33.errors.slice(0, 3).join('; '));
        const cached = s.review && s.review.release;
        if (!s.review.auto || !cached || cached.policy !== ReleaseV33.POLICY || cached.slug !== releaseSlug(s) || !v33.fingerprint || cached.fingerprint !== v33.fingerprint) {
          return L.bad(res, 'v3.3 当前的五语稿需先重新运行后台自动审查');
        }
        // Safety may evolve independently of content; check every locale at publish time too.
        for (const [lg, e] of Object.entries(v33.translations)) if (L.safety([ReleaseV33.markdown(e)]).length) return L.bad(res, lg + '：受限词命中');
      }
      /* 上线前再跑一次受限词（防的是"审完之后又改了正文"，review 是旧的、文本是新的） */
      if (!b.force) { const sf = L.safety([md]); if (sf.length) return L.bad(res, '受限词命中：' + sf.slice(0, 3).join('; ') + '（先改文本，或由超级管理员强制上线）'); }
      const cfg = s.config || {};
      /* 2026-10-29 · 门面闸：没有一句话简介，发现页上就是一张空卡。
         实测代价：5 部上线时 hook 全空，公开列表里只有标题、一行介绍都没有。 */
      if (!String(cfg.hook || '').trim() && !b.force) return L.bad(res, '还没有一句话简介（hook）—— 发现页上会是一张空卡。先填「一句话卖点」再上线（或由超级管理员强制上线）');
      /* 2026-11-15 · 人物卡（发现 → 角色）跟作品一起上线；第一次上线必须有（后台第⑤步会自动生成，编剧确认） */
      const AS = (cfg.assets && typeof cfg.assets === 'object') ? cfg.assets : {};
      const leads = (Array.isArray(cfg.leads) ? cfg.leads.filter(x => x && x.key && x.n).slice(0, 24) : []).map(x => x.art || !AS['char_' + x.key] ? x : Object.assign({}, x, { art: AS['char_' + x.key] }));
      if (!cfg.cover && (AS.cover || AS.poster)) cfg.cover = AS.cover || AS.poster;
      /* 2026-11-24 所有在线作品至少要有英文：非英文写的剧，上线前必须有英文标题和一句话简介（config.en）。 */
      { const EN = cfg.en || {}; if ((s.lang || 'zh') !== 'en' && !(EN.title && EN.hook)) return L.bad(res, '上线前必须有英文版：请先生成或填写英文标题和一句话简介——所有在线作品至少要有英文'); }
      if (!s.work_id && !leads.length && !b.force) return L.bad(res, '还没有人物卡——每个能和玩家互动的主要角色都要有一张（会出现在 App「发现 → 角色」）。在第⑤步点「自动生成人物卡」，检查保存后再上线');
      const id = s.work_id || ('w_' + s.id.replace(/[^a-z0-9]/gi, '').toLowerCase());
      let mdEn = null;
      if (cfg.en_sid) { const e = v33 ? v33.translations.en : (await sql('SELECT chapters FROM scripts WHERE id=$1', [String(cfg.en_sid)]))[0]; if (e && Array.isArray(e.chapters) && e.chapters.length) mdEn = '# ' + ((cfg.en && cfg.en.title) || s.title) + '\n\n' + e.chapters.slice().sort((x, y) => x.n - y.n).map(c => c.md).join('\n\n'); }
      /* 2026-11-25 没有单独的英文剧本时，保留线上已翻好的英文版（中文正文没变才保留；变了就清空，让 en_backfill 整篇重翻） */
      if (!mdEn) { const old = (await sql("SELECT pack->>'script_en' AS e, pack->>'script' AS z FROM works WHERE id=$1", [id]))[0]; if (old && old.e && old.z === md) mdEn = old.e; }
      const pack = { script: md, script_en: mdEn, ver: Date.now(), meta: { title: s.title, hook: cfg.hook || '', premise: cfg.premise || '', you: cfg.you || '', tags: cfg.tags || [], heat: cfg.heat || '', taste: cfg.taste || null, as: cfg.as || '', en: cfg.en || null, adult: cfg.adult === true, leads, langs: Array.from(new Set([s.lang || 'zh', 'en'].concat(Array.isArray(cfg.langs) ? cfg.langs : ['zh', 'en', 'ja', 'ko', 'es']))).filter(x => /^(zh|en|ja|ko|es)$/.test(x)), disc: cfg.disc || null }, assets: Object.keys(AS).length ? AS : null, games: Array.isArray(cfg.games) ? cfg.games.slice(0, 80) : null, official: true, rules: v33 ? 'v3.3' : (b.rulesVersion || null) };
      /* 2026-11-26 日 / 韩 / 西语：剧本 config.ja_sid / ko_sid / es_sid 指向各语言的独立剧本（同样的章节结构），上线时进 pack.script_ja 等；
         App（mod196）按当前界面语言把它合进作品，读者看到的是预先翻好的全文，不再边看边翻。没有对应剧本时保留线上已有的那份（中文正文没变才保留）。 */
      { const oldP = (await sql("SELECT pack FROM works WHERE id=$1", [id]))[0]; const op = (oldP && oldP.pack) || {};
        for (const LG of ['ja', 'ko', 'es']) { let mdL = null; const sid = cfg[LG + '_sid'];
          if (sid) { const e = v33 ? v33.translations[LG] : (await sql('SELECT title, chapters FROM scripts WHERE id=$1', [String(sid)]))[0]; if (e && Array.isArray(e.chapters) && e.chapters.length) mdL = '# ' + e.title + '\n\n' + e.chapters.slice().sort((x, y) => x.n - y.n).map(c => c.md).join('\n\n'); }
          if (!mdL && op['script_' + LG] && op.script === md) mdL = op['script_' + LG];
          if (mdL) pack['script_' + LG] = mdL; }
        ['ja', 'ko', 'es'].forEach(LG => { if (cfg[LG] && typeof cfg[LG] === 'object') pack.meta[LG] = cfg[LG]; }); }
      await sql(`INSERT INTO works (id, author, author_name, title, hook, lang, orient, tags, cover, pack, status, qa, featured, reviewed_by, reviewed_at, updated_at)
        VALUES ($1,'miru','MIRU 官方',$2,$3,$4,$5,$6::jsonb,$7,$8::jsonb,'live',$9::jsonb,true,$10,now(),now())
        ON CONFLICT (id) DO UPDATE SET title=$2, hook=$3, lang=$4, orient=$5, tags=$6::jsonb, cover=$7, pack=$8::jsonb, status='live', qa=$9::jsonb, featured=true, reviewed_by=$10, reviewed_at=now(), updated_at=now()`,
        [id, s.title, String(cfg.hook || '').slice(0, 240), s.lang || 'zh', (function(){ const qo = s.qa && s.qa.stats && s.qa.stats.orient && s.qa.stats.orient.final; return (/^(bl|gl|bg)$/.test(String(qo||'')) ? qo : (s.orient || 'bl')) })(), JSON.stringify((cfg.tags || []).slice(0, 12)), cfg.cover && /^https?:/.test(cfg.cover) ? cfg.cover : null, JSON.stringify(pack), JSON.stringify(s.qa || null), who]);
      await sql("UPDATE scripts SET work_id=$2, status='live', stage=5, published_at=now(), updated_by=$3, updated_at=now() WHERE id=$1", [s.id, id, who]);
      await sql('INSERT INTO script_versions (script_id, stage, note, data, by_name) VALUES ($1,5,$2,$3::jsonb,$4)', [s.id, '上线', JSON.stringify({ outline: s.outline, chapters: s.chapters, config: s.config, qa: s.qa, review: s.review }), who]);
      await log('script_publish', 'script', s.id, { work: id, chapters: ch.length }); return L.send(res, 200, { ok: true, work_id: id });
    }
    if (op === 'unpublish') {
      if (WR) return deny(res);
      if (s.work_id) await sql("UPDATE works SET status='takedown', reject_reason='官方剧本下线' WHERE id=$1", [s.work_id]);
      await sql("UPDATE scripts SET status='offline', updated_by=$2, updated_at=now() WHERE id=$1", [s.id, who]);
      await log('script_unpublish', 'script', s.id, { work: s.work_id }); return L.send(res, 200, { ok: true });
    }
    if (op === 'delete') {
      if (s.status === 'live') return L.bad(res, '请先下线再删除');
      if (WR && s.work_id) return L.bad(res, '上过线的剧本不能由作者删除，请联系管理员');
      await sql('DELETE FROM script_versions WHERE script_id=$1', [s.id]); await sql('DELETE FROM scripts WHERE id=$1', [s.id]);
      await log('script_delete', 'script', s.id, { title: s.title }); return L.send(res, 200, { ok: true });
    }
    return L.bad(res, 'unknown op');
  }

  L.bad(res, 'unknown route');
});
