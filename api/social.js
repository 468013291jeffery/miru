// 2026-12-03 社区互动（学 Talevo / ISEKAI ZERO）：作品评分、评论、本周热门排行
// 单独一个文件，不动 works.js（works.js 曾两次被卡住的旧上传覆盖）。数据都记在 events 表里，不需要改表结构。
//
// GET  /api/social?r=week&limit=10        本周热门：最近 7 天开始玩的人数（去重）排序，带评分
// GET  /api/social?r=rating&wid=<id>      某作品的评分 {avg, n, mine}
// GET  /api/social?r=comments&wid=<id>    某作品的评论（最新 50 条，每条带 b:{v 充值等级, c 创作者等级, ci 徽章}）
// GET  /api/social?r=badge                 我自己的头像框 / 徽章
// POST {op:'rate', wid, stars}            登录用户打分 1–5，同一人以最后一次为准
// POST {op:'comment', wid, text}          登录用户发评论（1–300 字，每人每天最多 30 条）
// POST {op:'uncomment', cid}              删除自己的评论
const L = require('./_lib');

async function ratings(sql, ids, uid) {
  if (!ids.length) return {};
  const r = await sql(`SELECT wid, round(avg(stars)::numeric, 1)::float AS avg, count(*)::int AS n, max(CASE WHEN user_id=$2 THEN stars END)::int AS mine FROM (
      SELECT DISTINCT ON (user_id, props->>'wid') props->>'wid' AS wid, user_id, (props->>'stars')::int AS stars FROM events
      WHERE name='work_rate' AND props->>'wid' = ANY($1) ORDER BY user_id, props->>'wid', at DESC) t GROUP BY wid`, [ids, uid || '']);
  const o = {}; r.forEach(x => { o[x.wid] = { avg: x.avg, n: x.n, mine: x.mine || null }; }); return o;
}

/* 2026-12-04 内置官方剧（heir 这类，不在 works 表里）也能评分和评论；
   玩家自己做、没发布的本地作品（cw 开头）和下架的作品不行。 */
async function rateable(sql, wid) {
  if ((await sql("SELECT 1 FROM works WHERE id=$1 AND status='live'", [wid]))[0]) return true;
  if (/^w_/.test(wid) || /^cw\d/.test(wid)) return false;
  return /^[a-z][a-z0-9_-]{1,40}$/.test(wid);
}

/* 2026-12-04 头像尊贵感（fr265）：充值等级 → 头像框（V1–V6，按累计充值到账的钻石），创作者等级 → 头像角上的徽章。
   门槛（累计钻石）：V1 16 · V2 100 · V3 300 · V4 800 · V5 2000 · V6 5000（只算真实付款到账的订单，测试单不算） */
const VT = [16, 100, 300, 800, 2000, 5000];
const vOf = g => VT.filter(x => (Number(g) || 0) >= x).length;
async function badges(sql, ids) {
  ids = [...new Set((ids || []).filter(Boolean))].slice(0, 100); const o = {}; if (!ids.length) return o;
  let G = {}; try { (await sql("SELECT user_id, COALESCE(sum(gems),0)::int AS g FROM orders WHERE user_id = ANY($1) AND status='paid' AND COALESCE(test,false)=false GROUP BY 1", [ids])).forEach(r => { G[r.user_id] = r.g; }); } catch (_) {}
  let LV = {}; try { LV = (await require('./_level').all(sql)).levels || {}; } catch (_) {}
  let AV = {}; try { (await sql("SELECT id, avatar FROM users WHERE id = ANY($1) AND avatar IS NOT NULL", [ids])).forEach(r => { const v = String(r.avatar || ''); if (/^tpl:\d+$/.test(v) || /^https:\/\//.test(v) || (/^data:image\//.test(v) && v.length <= 60000)) AV[r.id] = v; }); } catch (_) {}
  ids.forEach(id => { const l = LV[id]; o[id] = { v: vOf(G[id]), c: l ? l.lv : 1, ci: l ? l.icon : '🌱' }; if (AV[id]) o[id].a = AV[id]; }); /* 还没有上线作品的也是 Lv1 新人创作者 🌱 */
  return o;
}

module.exports = L.wrap(async (req, res) => {
  if (!L.cors(req, res, 'GET, POST, OPTIONS')) return;
  const sql = await L.db(), q = req.query || {};
  const viewer = L.who(req);

  if (req.method === 'GET') {
    if (q.r === 'week') {
      const lim = Math.min(Number(q.limit) || 10, 30);
      const adultOk = L.adultRegionOk(req, await L.config()) && !/MIRUApp|; wv\)|Capacitor/i.test(String(req.headers['user-agent'] || ''));
      const r = await sql(`SELECT w.id, w.title, w.hook, w.cover, w.author_name, w.plays, w.likes, w.tags, w.pack->'meta'->'en' AS en, w.pack->'meta'->'langs' AS langs, (w.pack->'sim'->>'kind') AS simkind,
          COALESCE(e.n, 0)::int AS n7 FROM works w
          LEFT JOIN (SELECT props->>'wid' AS wid, count(DISTINCT COALESCE(user_id, props->>'sess', '?'))::int AS n FROM events
                     WHERE name IN ('story_start','sim_start','card_open') AND at > now() - interval '7 days' GROUP BY 1) e ON e.wid = w.id
          WHERE w.status='live'` + (adultOk ? '' : " AND COALESCE(w.pack->'meta'->>'adult','false') <> 'true'") + `
          ORDER BY COALESCE(e.n,0) DESC, w.plays DESC NULLS LAST, w.created_at DESC LIMIT $1`, [lim]);
      const R = await ratings(sql, r.map(x => x.id), viewer && viewer.uid);
      return L.send(res, 200, { works: r.map((x, i) => ({ rank: i + 1, id: x.id, title: x.title, hook: x.hook, cover: x.cover, author_name: x.author_name, plays: x.plays, likes: x.likes, tags: x.tags, en: x.en || undefined, langs: x.langs || undefined, sim: x.simkind === 'sim' || undefined, week: x.n7, rating: R[x.id] || null })) });
    }
    if (q.r === 'badge') { if (!viewer || !viewer.uid) return L.send(res, 200, { v: 0, c: 0 }); const B = await badges(sql, [viewer.uid]); let bn = null; try { const r = await sql("SELECT props->>'v' AS v FROM events WHERE name='profile_banner' AND user_id=$1 ORDER BY id DESC LIMIT 1", [viewer.uid]); bn = (r[0] && r[0].v) || null; } catch (_) {} return L.send(res, 200, Object.assign({ steps: VT, bn }, B[viewer.uid] || { v: 0, c: 0 })); }
    const wid = String(q.wid || '').slice(0, 80); if (!wid) return L.bad(res, 'wid required');
    if (q.r === 'rating') { const R = await ratings(sql, [wid], viewer && viewer.uid); return L.send(res, 200, R[wid] || { avg: null, n: 0, mine: null }); }
    if (q.r === 'comments') {
      const r = await sql(`SELECT e.id::text AS cid, e.user_id, e.at, e.props->>'text' AS text, COALESCE(u.name, 'MIRU') AS name FROM events e LEFT JOIN users u ON u.id = e.user_id
          WHERE e.name='work_comment' AND e.props->>'wid' = $1 AND COALESCE(e.props->>'del','') = '' ORDER BY e.at DESC LIMIT 50`, [wid]);
      const n = (await sql("SELECT count(*)::int AS n FROM events WHERE name='work_comment' AND props->>'wid'=$1 AND COALESCE(props->>'del','')=''", [wid]))[0].n;
      const B = await badges(sql, r.map(x => x.user_id));
      return L.send(res, 200, { n, comments: r.map(x => ({ cid: x.cid, name: String(x.name || '').slice(0, 24), text: x.text, at: x.at, mine: !!(viewer && viewer.uid === x.user_id), b: B[x.user_id] || null })) });
    }
    return L.bad(res, 'unknown r');
  }

  const u = await L.needActive(req, res); if (!u) return;
  const b = L.jsonBody(req) || {};
  const wid = String(b.wid || '').slice(0, 80);
  /* 2026-12-04 「我的」页顶部背景：模板 tpl:N / 自己上传的图（data:image，≤120KB）/ 空 = 默认。每次存一条事件，读最新那条。 */
  if (b.op === 'banner') {
    const v = b.v == null ? '' : String(b.v);
    if (v && !(/^tpl:\d{1,2}$/.test(v) || (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v) && v.length <= 120000))) return L.bad(res, 'bad banner');
    await sql("INSERT INTO events(name,user_id,props) VALUES('profile_banner',$1,$2::jsonb)", [u.uid, JSON.stringify({ v })]);
    return L.send(res, 200, { ok: true, bn: v || null });
  }
  if (b.op === 'rate') {
    const stars = Math.round(Number(b.stars)); if (!wid || !(stars >= 1 && stars <= 5)) return L.bad(res, 'bad rating');
    if (!(await rateable(sql, wid))) return L.bad(res, 'unknown work');
    await sql("INSERT INTO events(name,user_id,props) VALUES('work_rate',$1,$2::jsonb)", [u.uid, JSON.stringify({ wid, stars })]);
    const R = await ratings(sql, [wid], u.uid); return L.send(res, 200, R[wid] || { avg: stars, n: 1, mine: stars });
  }
  if (b.op === 'comment') {
    const text = String(b.text || '').replace(/\s+/g, ' ').trim().slice(0, 300); if (!wid || !text) return L.bad(res, 'empty');
    if (!(await rateable(sql, wid))) return L.bad(res, 'unknown work');
    const today = (await sql("SELECT count(*)::int AS n FROM events WHERE name='work_comment' AND user_id=$1 AND at > now() - interval '1 day'", [u.uid]))[0].n;
    if (today >= 30) return L.send(res, 429, { error: 'too many comments today' });
    const r = await sql("INSERT INTO events(name,user_id,props) VALUES('work_comment',$1,$2::jsonb) RETURNING id::text AS cid, at", [u.uid, JSON.stringify({ wid, text })]);
    const nm = (await sql('SELECT name FROM users WHERE id=$1', [u.uid]))[0];
    return L.send(res, 200, { ok: true, comment: { cid: r[0].cid, name: String((nm && nm.name) || '').slice(0, 24), text, at: r[0].at, mine: true } });
  }
  if (b.op === 'uncomment') {
    const cid = String(b.cid || '').replace(/[^0-9]/g, ''); if (!cid) return L.bad(res, 'cid required');
    await sql("UPDATE events SET props = props || '{\"del\":\"1\"}'::jsonb WHERE id::text=$1 AND name='work_comment' AND user_id=$2", [cid, u.uid]);
    return L.send(res, 200, { ok: true });
  }
  return L.bad(res, 'unknown op');
});
