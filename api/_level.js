// 创作者等级（2026-12-02，level241 → level247）
// 老板：创作者是不是也可以升级，从新人创作者一直升级；门槛和奖励你帮我设计；除了分成比例，其他的你可以做了。
// 创作值（看读者，不看数量）：
//   每部上线作品 +50（最多算 20 部）· 被选为精选 +500 · 每个读者 +2（同一个人每部作品只算一次，作者自己不算）
//   · 每个赞 +10（自己给自己点的不算）· 每个粉丝 +30 · 只算公开上线的作品，下架 / 驳回的作品分数自动消失
//   读者去重从 level247 上线开始记；之前的播放数按「每次 +1」计入一次（老数据没法区分是不是同一个人）。
// 等级 = 分数够 + 质量条件满足；运营可以在后台手动指定（签约作者、违规降级），Lv8 只能手动授予（年度评选）。
const FW = require('./_follow');
const LEVELS = [
  { lv: 1, icon: '🌱', zh: '新人创作者', en: 'New creator', xp: 0, need: null, perks: { zh: ['发布作品', '创作者主页', '彩蛋收入五五分', 'AI 对话分成 5%'], en: ['Publish stories', 'Creator page', '50% of egg sales', '5% of AI chat spend'] } },
  { lv: 2, icon: '✏️', zh: '见习创作者', en: 'Apprentice creator', xp: 300, need: null, perks: { zh: ['新作品进「🌱 新人新作」推荐位'], en: ['New stories shown in “New voices”'] } },
  { lv: 3, icon: '⭐', zh: '潜力创作者', en: 'Promising creator', xp: 1500, need: { topReaders: 50 }, perks: { zh: ['主页写个人简介、置顶 1 部作品', '作品卡显示等级徽章'], en: ['Bio and a pinned story on your page', 'Level badge on your story cards'] } },
  { lv: 4, icon: '🔥', zh: '人气创作者', en: 'Rising creator', xp: 6000, need: { featured: 1 }, perks: { zh: ['作品审核优先处理', 'AI 对话分成提高到 7%'], en: ['Priority review', 'AI chat share up to 7%'] } },
  { lv: 5, icon: '💎', zh: '优质创作者', en: 'Quality creator', xp: 20000, need: { followers: 100 }, perks: { zh: ['优先进入「创作者精选」候选'], en: ['Priority for Creator Picks'] } },
  { lv: 6, icon: '🏅', zh: '金牌创作者', en: 'Gold creator', xp: 60000, need: { featured: 3 }, perks: { zh: ['每月 1 次首页推荐位（运营排期）', 'AI 对话分成提高到 10%'], en: ['One homepage feature slot per month', 'AI chat share up to 10%'] } },
  { lv: 7, icon: '👑', zh: '王牌创作者', en: 'Top creator', xp: 150000, need: { followers: 1000 }, perks: { zh: ['运营一对一对接', '可受邀签约 / 参与官方合作剧', 'AI 对话分成提高到 15%'], en: ['Dedicated partner manager', 'Invitations to sign / co-create official stories', 'AI chat share up to 15%'] } },
  { lv: 8, icon: '🌟', zh: '殿堂创作者', en: 'Hall of Fame creator', xp: 400000, need: { manual: true }, perks: { zh: ['年度荣誉榜'], en: ['Annual Hall of Fame'] } },
];
const RULES = { live: 50, liveCap: 20, featured: 500, reader: 2, legacyPlay: 1, like: 10, follower: 30 };
const NEEDTXT = { topReaders: n => ({ zh: '至少 1 部作品有 ' + n + ' 个读者', en: 'One story with ' + n + ' readers' }), featured: n => ({ zh: '至少 ' + n + ' 部作品被选为精选', en: n + ' featured stories' }), followers: n => ({ zh: '粉丝 ≥ ' + n, en: n + '+ followers' }), manual: () => ({ zh: '年度评选授予', en: 'Awarded annually' }) };
function needText(L) { if (!L.need) return null; const k = Object.keys(L.need)[0]; return NEEDTXT[k](L.need[k]); }
function needOk(L, s) { const n = L.need; if (!n) return true; if (n.manual) return false; if (n.topReaders && (s.topReaders || 0) < n.topReaders) return false; if (n.featured && (s.featured || 0) < n.featured) return false; if (n.followers && (s.followers || 0) < n.followers) return false; return true; }
function creatorXp(s) { s = s || {}; return Math.round(Math.min(Number(s.live) || 0, RULES.liveCap) * RULES.live + (Number(s.featured) || 0) * RULES.featured + (Number(s.readers) || 0) * RULES.reader + (Number(s.legacy) || 0) * RULES.legacyPlay + (Number(s.likes) || 0) * RULES.like + (Number(s.followers) || 0) * RULES.follower); }
function pack(L) { return L ? { lv: L.lv, icon: L.icon, zh: L.zh, en: L.en, xp: L.xp, need: needText(L) } : null; }
function creatorLevel(s, override) {
  s = s || {}; const xp = creatorXp(s); let cur = LEVELS[0], blocked = null;
  for (const L of LEVELS) { if (xp < L.xp) break; if (needOk(L, s)) cur = L; else { blocked = L; break; } }
  if (override && override.lv) cur = LEVELS.find(L => L.lv === Number(override.lv)) || cur;
  const next = LEVELS.find(L => L.lv === cur.lv + 1) || null;
  return { lv: cur.lv, icon: cur.icon, zh: cur.zh, en: cur.en, xp, floor: cur.xp, next: pack(next), blocked: blocked && blocked.lv === cur.lv + 1 ? pack(blocked) : null, manual: !!(override && override.lv), stats: s };
}
/* ---- 全部作者的统计（缓存 5 分钟） ---- */
let cache = null, cacheAt = 0;
async function cfgGet(sql, key) { const r = await sql('SELECT value FROM config WHERE key=$1', [key]); return (r[0] && r[0].value) || {}; }
async function cfgSet(sql, key, v, by) { await sql("INSERT INTO config (key, value, updated_by, updated_at) VALUES ($1, $2::jsonb, $3, now()) ON CONFLICT (key) DO UPDATE SET value=$2::jsonb, updated_by=$3, updated_at=now()", [key, JSON.stringify(v), by || 'system']); }
async function all(sql, force) {
  if (!force && cache && Date.now() - cacheAt < 300000) return cache;
  const F = await FW.src(sql);
  const [works, readers, selfLikes, fol, base, ov] = await Promise.all([
    sql("SELECT id, author, plays, likes, featured FROM works WHERE status='live' AND author IS NOT NULL"),
    sql("SELECT substr(work_id, 6) AS wid, count(*)::int AS n FROM work_likes WHERE work_id LIKE 'play:%' GROUP BY 1"),
    sql("SELECT l.work_id AS wid FROM work_likes l JOIN works w ON w.id=l.work_id AND l.user_id=w.author"),
    sql(`SELECT author_id, count(*)::int AS n FROM ${F} f GROUP BY 1`),
    cfgGet(sql, 'level_plays_base'), cfgGet(sql, 'level_override'),
  ]);
  const R = {}; readers.forEach(r => { R[r.wid] = r.n; });
  const SL = new Set(selfLikes.map(r => r.wid));
  const FO = {}; fol.forEach(r => { FO[r.author_id] = r.n; });
  let baseChanged = false; const out = {};
  works.forEach(w => {
    if (base[w.id] == null) { base[w.id] = Number(w.plays) || 0; baseChanged = true; }
    const a = out[w.author] || (out[w.author] = { live: 0, featured: 0, readers: 0, legacy: 0, likes: 0, followers: FO[w.author] || 0, topReaders: 0 });
    const legacy = Math.min(Number(base[w.id]) || 0, Number(w.plays) || 0), uniq = R[w.id] || 0;
    a.live++; if (w.featured) a.featured++; a.readers += uniq; a.legacy += legacy; a.likes += Math.max(0, (Number(w.likes) || 0) - (SL.has(w.id) ? 1 : 0));
    a.topReaders = Math.max(a.topReaders, legacy + uniq);
  });
  if (baseChanged) { try { await cfgSet(sql, 'level_plays_base', base); } catch (_) {} }
  const levels = {};
  Object.keys(out).forEach(id => { levels[id] = creatorLevel(out[id], ov[id]); });
  Object.keys(ov).forEach(id => { if (!levels[id]) levels[id] = creatorLevel({ followers: FO[id] || 0 }, ov[id]); });
  cache = { levels, ov, at: Date.now() }; cacheAt = Date.now();
  return cache;
}
async function of(sql, id) { const c = await all(sql); return c.levels[id] || creatorLevel({}, c.ov[id]); }
function reset() { cache = null; }
async function setOverride(sql, id, lv, note, by) { const ov = await cfgGet(sql, 'level_override'); if (lv) ov[id] = { lv: Number(lv), note: String(note || '').slice(0, 200), by, at: new Date().toISOString() }; else delete ov[id]; await cfgSet(sql, 'level_override', ov, by); reset(); }
/* 记一次独立读者（作者自己不算） */
async function readerHit(sql, uid, work) { if (!uid || !work || uid === work.author) return; try { await sql('INSERT INTO work_likes (user_id, work_id) VALUES ($1,$2) ON CONFLICT DO NOTHING', [uid, 'play:' + work.id]); } catch (_) {} }
/* 主页简介 / 置顶（Lv3 起） */
async function profiles(sql) { return cfgGet(sql, 'creator_profiles'); }
async function setProfile(sql, id, p) { const all0 = await cfgGet(sql, 'creator_profiles'); all0[id] = { bio: String(p.bio || '').slice(0, 300), pin: String(p.pin || '').slice(0, 40), at: new Date().toISOString() }; await cfgSet(sql, 'creator_profiles', all0, id); return all0[id]; }
module.exports = { LEVELS, RULES, creatorXp, creatorLevel, all, of, reset, setOverride, readerHit, profiles, setProfile };
