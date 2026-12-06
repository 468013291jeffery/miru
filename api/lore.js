// 2026-12-03 世界书（Lorebook）—— 学 Storvia：世界书是一种独立的 UGC 资产，本身不是完整的剧，
// 可以发布、收藏、导入到任意互动剧 / 模拟器的存档（导入的是复制件），每轮按关键词把相关条目带给 AI。
// MIRU 多走一步：世界书详情页可以「进入这个世界」——AI 按世界书生成角色和开场，开一个新存档。
//
// GET  /api/lore?r=list&cat=&sort=hot|new&q=   世界书广场（已发布）
// GET  /api/lore?id=<id>                       一本世界书的全部内容（已发布的，或自己的）
// GET  /api/lore?r=mine                        我写的（含草稿）
// GET  /api/lore?r=favs                        我收藏的
// POST {op:'save', book}                       新建 / 修改自己的世界书（book.id 为空就新建）
// POST {op:'publish'|'unpublish'|'delete', id}
// POST {op:'fav'|'unfav', id}
// POST {op:'use', id}                          玩家导入或「进入这个世界」时记一次使用（热度）
// POST {op:'report', id, reason}
const L = require('./_lib');
const crypto = require('crypto');

const CATS = ['world', 'npc', 'map', 'romance', 'event', 'job', 'style', 'narrative', 'social', 'holiday', 'other'];
const KINDS = ['lore', 'char', 'place', 'event', 'rule'];
let ready = false;

const SEED = [
  { id: 'lb_miru_xmas', cat: 'holiday', title: '🎄 圣诞节扩展包', intro: '给任何故事加上冬天和圣诞：初雪、圣诞集市、礼物交换、平安夜的约定。导入后，到了 12 月或者聊到圣诞相关的事，角色会自然地把节日带进剧情。', tags: ['圣诞', '节日', '冬天', '约会'],
    entries: [
      { t: '节日氛围', kind: 'rule', keys: [], always: true, text: '故事里现在是 12 月，临近圣诞。街上有灯饰和圣诞树，天气冷，偶尔下雪。角色会在合适的时候自然地提起节日安排，但不会每句话都说圣诞。' },
      { t: '圣诞集市', kind: 'place', keys: ['集市', '逛街', '热红酒', 'market'], text: '城里的圣诞集市在广场上，木头小摊卖热红酒、姜饼、手作装饰和烤栗子。人多、灯暖，适合两个人并肩慢慢走，也容易被人群挤得靠近。' },
      { t: '礼物交换', kind: 'event', keys: ['礼物', '送你', 'gift', '交换'], text: '角色会认真准备礼物，礼物体现TA对玩家的了解（玩家提过的小事、喜欢的东西）。收到礼物时会有真实的反应：惊喜、害羞、嘴硬或者偷偷珍藏。' },
      { t: '平安夜的约定', kind: 'event', keys: ['平安夜', '圣诞夜', '24号', 'christmas eve'], text: '平安夜是重要的约定。角色可能会提前约玩家，或者在当晚突然出现。这一晚适合说出平时说不出口的话。' },
      { t: '初雪', kind: 'event', keys: ['下雪', '初雪', '雪', 'snow'], text: '初雪那天，角色会给玩家发消息或者叫玩家出来看雪。初雪有个说法：和喜欢的人一起看初雪，就会在一起。' },
      { t: '槲寄生', kind: 'rule', keys: ['槲寄生', 'mistletoe', '门口'], text: '有人在门框上挂了槲寄生。按习俗，站在槲寄生下面的两个人要接吻（角色可以害羞、回避或者坦然，取决于性格和关系；不勉强）。' }
    ] },
  { id: 'lb_miru_married', cat: 'romance', title: '💍 恋爱与婚后生活扩展包', intro: '把关系往后推一步：纪念日、见家长、求婚、同居、婚后日常和小争吵。适合导入任何恋爱向的故事，让关系不止停在暧昧。', tags: ['恋爱', '婚后', '日常', '纪念日'],
    entries: [
      { t: '关系推进规则', kind: 'rule', keys: [], always: true, text: '关系按阶段推进：暧昧 → 确认关系 → 稳定交往 → 同居 / 订婚 → 婚后。每一步都要有契机和双方的意愿，不会一夜之间跳过。玩家拒绝时角色会尊重。' },
      { t: '纪念日', kind: 'event', keys: ['纪念日', '一周年', 'anniversary', '在一起多久'], text: '角色记得重要的日子（第一次见面、确认关系那天），会准备小惊喜；如果玩家忘了，角色会有点失落但不会大吵。' },
      { t: '见家长', kind: 'event', keys: ['见家长', '你爸妈', '父母', '家里人'], text: '见家长是件紧张的事：角色会提前告诉玩家家人的脾气和忌讳，饭桌上会护着玩家。家人对这段关系可能支持、怀疑或反对。' },
      { t: '求婚', kind: 'event', keys: ['求婚', '戒指', '嫁给我', '娶你', 'propose'], text: '求婚需要铺垫：角色会偷偷准备、紧张、找朋友商量。求婚的方式符合角色性格（隆重、笨拙或者很随意）。' },
      { t: '同居日常', kind: 'rule', keys: ['同居', '搬过来', '一起住', '家务', '早餐'], text: '同居后的日常：谁做饭、谁洗碗、牙膏怎么挤、周末睡到几点。小摩擦和小甜蜜都有，角色会在生活细节里表现爱意。' },
      { t: '婚后的争吵与和好', kind: 'rule', keys: ['吵架', '生气', '冷战', '和好'], text: '婚后也会吵架，原因通常很小（忘了事、工作太忙、家人插手）。角色吵架时有自己的方式，但最终会想办法和好，不会无缘无故翻脸。' }
    ] },
  { id: 'lb_miru_mystery', cat: 'event', title: '🕵️ 悬疑剧情扩展包', intro: '给任何故事加一层悬疑：匿名信、神秘人、隐藏身份、反转线索。导入后，AI 会在合适的时候埋线索，而不是一次把真相说完。', tags: ['悬疑', '反转', '秘密', '线索'],
    entries: [
      { t: '悬疑节奏', kind: 'rule', keys: [], always: true, text: '故事里有一个还没揭开的秘密。线索要一点点给：每次最多一条新线索，真相要经过玩家的调查和选择才逐步揭开。不要一次说完，也不要让谜题永远不解。' },
      { t: '匿名信', kind: 'event', keys: ['信', '纸条', '匿名', 'letter', 'note'], text: '玩家会不时收到没有署名的信或纸条，内容简短、像是警告或提示。字迹、纸张、出现的地点本身都是线索。' },
      { t: '神秘人', kind: 'char', keys: ['神秘人', '陌生人', '跟踪', '那个人'], text: '有一个总在附近出现的神秘人：穿深色外套、不爱说话、知道一些玩家的事。TA不一定是坏人，真实目的由剧情慢慢揭开。' },
      { t: '隐藏身份', kind: 'rule', keys: ['身份', '真实身份', '骗我', '你到底是谁'], text: '故事里至少有一个角色隐瞒了真实身份。被问到时TA会回避或给半真半假的答案，被拆穿时会有合理的解释和情绪。' },
      { t: '证据与推理', kind: 'rule', keys: ['证据', '线索', '推理', '调查', '查'], text: '玩家调查时，给出具体、可观察的细节（时间对不上、物品位置、说法矛盾），让玩家自己推理。推理对了要有回报，推理错了也能推进剧情。' }
    ] }
];

/* 数据库账号没有建表权限（permission denied for schema public），世界书存在现成的 events 表里：
   一本书 = 一行 name='lorebook'（key='lorebook:<id>'，props 里是整本书）；收藏 = name='lore_fav'（key 唯一，取消收藏就删掉这一行）；
   使用 = name='lore_use'；举报 = name='lore_report'。热度、收藏数都从这些行算出来。 */
async function init(sql) {
  if (ready) return;
  for (const b of SEED) {
    await sql(`INSERT INTO events (name, user_id, props, key) VALUES ('lorebook', 'miru', $1::jsonb, $2) ON CONFLICT (key) DO NOTHING`,
      [JSON.stringify({ id: b.id, author: 'miru', author_name: 'MIRU 官方', title: b.title, cat: b.cat, status: 'live', intro: b.intro, tags: b.tags, cover: '', entries: b.entries, created: Date.now(), updated: Date.now() }), 'lorebook:' + b.id]);
  }
  ready = true;
}
const STATS = `(SELECT count(*) FROM events u WHERE u.name='lore_use' AND u.props->>'lid'=e.props->>'id')::int AS uses,
  (SELECT count(*) FROM events f WHERE f.name='lore_fav' AND f.props->>'lid'=e.props->>'id')::int AS favs,
  (SELECT count(*) FROM events x WHERE x.name='lore_report' AND x.props->>'lid'=e.props->>'id')::int AS reports`;
async function getBook(sql, id) { const r = await sql(`SELECT e.id AS rid, e.props AS p, ${STATS} FROM events e WHERE e.key=$1`, ['lorebook:' + id]); return r[0] || null; }
const S = (v, n) => String(v == null ? '' : v).replace(/\u0000/g, '').trim().slice(0, n);
function clean(b) {
  const entries = (Array.isArray(b.entries) ? b.entries : []).slice(0, 80).map(e => ({
    t: S(e.t, 40), kind: KINDS.includes(e.kind) ? e.kind : 'lore',
    keys: (Array.isArray(e.keys) ? e.keys : String(e.keys || '').split(/[,，、\s]+/)).map(k => S(k, 24)).filter(Boolean).slice(0, 10),
    text: S(e.text, 1500), always: !!e.always, off: !!e.off
  })).filter(e => e.text);
  let cover = S(b.cover, 400000); if (cover && !/^(https?:\/\/|\/|data:image\/(png|jpe?g|webp);base64,)/i.test(cover)) cover = '';
  return { title: S(b.title, 60) || '未命名世界书', cat: CATS.includes(b.cat) ? b.cat : 'other', intro: S(b.intro, 800), tags: (Array.isArray(b.tags) ? b.tags : []).map(x => S(x, 16)).filter(Boolean).slice(0, 6), cover, entries };
}
const card = r => { const d = r.p || {}; return { id: d.id, title: d.title, cat: d.cat, intro: d.intro || '', tags: d.tags || [], cover: d.cover && String(d.cover).length < 2000 ? d.cover : (d.cover ? '/api/lore?img=' + d.id : ''), n: (d.entries || []).length, author: d.author, author_name: d.author_name, favs: r.favs || 0, uses: r.uses || 0, status: d.status, updated_at: d.updated }; };

module.exports = L.wrap(async (req, res) => {
  if (!L.cors(req, res, 'GET, POST, OPTIONS')) return;
  const sql = await L.db(); await init(sql);
  const q = req.query || {}, viewer = L.who(req);

  if (req.method === 'GET') {
    if (q.img) {
      const r = await getBook(sql, S(q.img, 80)); const m = r && /^data:(image\/[a-z]+);base64,(.+)$/i.exec((r.p && r.p.cover) || '');
      if (!m) { res.statusCode = 404; return res.end(); }
      res.setHeader('Content-Type', m[1]); res.setHeader('Cache-Control', 'public, max-age=86400'); return res.end(Buffer.from(m[2], 'base64'));
    }
    if (q.r === 'list') {
      const args = []; let where = "e.name='lorebook' AND e.props->>'status'='live'";
      if (CATS.includes(q.cat)) { args.push(q.cat); where += ` AND e.props->>'cat'=$${args.length}`; }
      if (q.q) { args.push('%' + S(q.q, 40) + '%'); where += ` AND (e.props->>'title' ILIKE $${args.length} OR e.props->>'intro' ILIKE $${args.length} OR (e.props->'tags')::text ILIKE $${args.length})`; }
      const r = await sql(`SELECT e.id AS rid, e.props AS p, ${STATS} FROM events e WHERE ${where} LIMIT 300`, args);
      const rows = r.filter(x => x.reports < 5).sort((a, b) => q.sort === 'new' ? (Number(b.p.updated) || 0) - (Number(a.p.updated) || 0) : (b.uses + 3 * b.favs) - (a.uses + 3 * a.favs) || (Number(b.p.updated) || 0) - (Number(a.p.updated) || 0)).slice(0, 60);
      const mine = {}; if (viewer) (await sql("SELECT props->>'lid' AS lid FROM events WHERE name='lore_fav' AND user_id=$1", [viewer.uid])).forEach(x => { mine[x.lid] = 1; });
      return L.send(res, 200, { books: rows.map(x => Object.assign(card(x), { faved: !!mine[x.p.id] })) });
    }
    if (q.r === 'mine' || q.r === 'favs') {
      const u = await L.needActive(req, res); if (!u) return;
      const r = q.r === 'mine'
        ? await sql(`SELECT e.id AS rid, e.props AS p, ${STATS} FROM events e WHERE e.name='lorebook' AND e.props->>'author'=$1 ORDER BY e.id DESC LIMIT 100`, [u.uid])
        : await sql(`SELECT e.id AS rid, e.props AS p, ${STATS} FROM events f JOIN events e ON e.key = 'lorebook:' || (f.props->>'lid') WHERE f.name='lore_fav' AND f.user_id=$1 AND (e.props->>'status'='live' OR e.props->>'author'=$1) ORDER BY f.id DESC LIMIT 100`, [u.uid]);
      return L.send(res, 200, { books: r.map(x => Object.assign(card(x), { faved: q.r === 'favs' })) });
    }
    if (q.id) {
      const r = await getBook(sql, S(q.id, 80));
      if (!r || (r.p.status !== 'live' && !(viewer && viewer.uid === r.p.author))) return L.send(res, 404, { error: 'not found' });
      const faved = viewer ? !!(await sql('SELECT 1 FROM events WHERE key=$1', ['lore_fav:' + viewer.uid + ':' + r.p.id]))[0] : false;
      return L.send(res, 200, { book: Object.assign(card(r), { cover: r.p.cover || '', entries: r.p.entries || [], mine: !!(viewer && viewer.uid === r.p.author), faved }) });
    }
    return L.bad(res, 'unknown request');
  }

  /* 2026-12-06 老板：发现页的世界书没配图 ⇒ 后台管理员（系统配置权限）可以给任何一本（含官方扩展包）换封面 */
  if (req.method === 'POST') { const b0 = L.jsonBody(req) || {}; if (b0.op === 'admin_cover') { const A = await L.whoAdmin(req); if (!A || !L.can(A.role, 'config')) return L.send(res, 403, { error: 'admin only' }); const r = await getBook(sql, S(b0.id, 80)); if (!r) return L.bad(res, 'no book', 404); const cv = clean({ cover: b0.cover }).cover; if (!cv) return L.bad(res, 'bad cover'); await sql("UPDATE events SET props = jsonb_set(props, '{cover}', to_jsonb($2::text)) WHERE key=$1", ['lorebook:' + r.p.id, cv]); return L.send(res, 200, { ok: true, len: cv.length }); } }
  const u = await L.needActive(req, res); if (!u) return;
  const b = L.jsonBody(req) || {}; const id = S(b.id || (b.book && b.book.id), 80);
  const own = async () => { const r = await getBook(sql, id); return r && r.p.author === u.uid ? r : null; };
  if (b.op === 'save') {
    const c = clean(b.book || {});
    if (JSON.stringify(c).length > 600000) return L.bad(res, 'too big');
    if (id) {
      const r = await own(); if (!r) return L.send(res, 403, { error: 'not yours' });
      const p = Object.assign({}, r.p, { title: c.title, cat: c.cat, intro: c.intro, tags: c.tags, cover: c.cover, entries: c.entries, updated: Date.now() });
      await sql('UPDATE events SET props=$1::jsonb WHERE id=$2', [JSON.stringify(p), r.rid]);
      return L.send(res, 200, { ok: true, book: card({ p, uses: r.uses, favs: r.favs }) });
    }
    const n = (await sql("SELECT count(*)::int AS n FROM events WHERE name='lorebook' AND props->>'author'=$1", [u.uid]))[0].n; if (n >= 50) return L.bad(res, 'too many books');
    const nm = (await sql('SELECT name FROM users WHERE id=$1', [u.uid]))[0];
    const nid = 'lb_' + crypto.randomBytes(8).toString('hex');
    const p = { id: nid, author: u.uid, author_name: S((nm && nm.name) || '', 40), title: c.title, cat: c.cat, status: 'draft', intro: c.intro, tags: c.tags, cover: c.cover, entries: c.entries, created: Date.now(), updated: Date.now() };
    await sql("INSERT INTO events (name, user_id, props, key) VALUES ('lorebook', $1, $2::jsonb, $3)", [u.uid, JSON.stringify(p), 'lorebook:' + nid]);
    return L.send(res, 200, { ok: true, book: card({ p, uses: 0, favs: 0 }) });
  }
  if (b.op === 'publish' || b.op === 'unpublish') {
    const r = await own(); if (!r) return L.send(res, 403, { error: 'not yours' });
    if (b.op === 'publish' && !(r.p.entries || []).length) return L.bad(res, 'add at least one entry');
    const st = b.op === 'publish' ? 'live' : 'draft';
    await sql('UPDATE events SET props = props || $1::jsonb WHERE id=$2', [JSON.stringify({ status: st, updated: Date.now() }), r.rid]);
    return L.send(res, 200, { ok: true, status: st });
  }
  if (b.op === 'delete') { const r = await own(); if (r) await sql("UPDATE events SET name='lorebook_deleted', key=NULL WHERE id=$1", [r.rid]); return L.send(res, 200, { ok: true }); }
  if (b.op === 'fav' || b.op === 'unfav') {
    const key = 'lore_fav:' + u.uid + ':' + id;
    if (b.op === 'fav') { if (!(await getBook(sql, id))) return L.bad(res, 'unknown book'); await sql("INSERT INTO events (name, user_id, props, key) VALUES ('lore_fav', $1, $2::jsonb, $3) ON CONFLICT (key) DO NOTHING", [u.uid, JSON.stringify({ lid: id }), key]); }
    else await sql("DELETE FROM events WHERE key=$1 AND name='lore_fav'", [key]);
    return L.send(res, 200, { ok: true, faved: b.op === 'fav' });
  }
  if (b.op === 'use') {
    const key = 'lore_use:' + u.uid + ':' + id + ':' + new Date().toISOString().slice(0, 10);
    try { await sql("INSERT INTO events(name,user_id,props,key) VALUES('lore_use',$1,$2::jsonb,$3) ON CONFLICT (key) DO NOTHING", [u.uid, JSON.stringify({ lid: id, how: S(b.how, 12) }), key]); } catch (_) {}
    return L.send(res, 200, { ok: true });
  }
  if (b.op === 'report') {
    try { await sql("INSERT INTO events(name,user_id,props,key) VALUES('lore_report',$1,$2::jsonb,$3) ON CONFLICT (key) DO NOTHING", [u.uid, JSON.stringify({ lid: id, reason: S(b.reason, 200) }), 'lore_report:' + u.uid + ':' + id]); } catch (_) {}
    return L.send(res, 200, { ok: true });
  }
  return L.bad(res, 'unknown op');
});
