// 创作者等级（2026-12-02，level241）
// 老板：创作者是不是也可以升级，从新人创作者一直升级。
// 创作值 = 100 × 已上线作品 + 300 × 被选为精选的作品 + 1 × 播放 + 5 × 获赞 + 20 × 粉丝；按创作值分 8 级。
// 前台「我的作品」徽章、创作者主页、后台「创作者」页都用这一份表。
const LEVELS = [
  { lv: 1, icon: '🌱', zh: '新人创作者', en: 'New creator', xp: 0 },
  { lv: 2, icon: '✏️', zh: '见习创作者', en: 'Apprentice creator', xp: 200 },
  { lv: 3, icon: '⭐', zh: '潜力创作者', en: 'Promising creator', xp: 800 },
  { lv: 4, icon: '🔥', zh: '人气创作者', en: 'Rising creator', xp: 3000 },
  { lv: 5, icon: '💎', zh: '优质创作者', en: 'Quality creator', xp: 10000 },
  { lv: 6, icon: '🏅', zh: '金牌创作者', en: 'Gold creator', xp: 30000 },
  { lv: 7, icon: '👑', zh: '王牌创作者', en: 'Top creator', xp: 100000 },
  { lv: 8, icon: '🌟', zh: '殿堂创作者', en: 'Hall of Fame creator', xp: 300000 },
];
const RULES = { live: 100, featured: 300, play: 1, like: 5, follower: 20 };
function creatorXp(s) { s = s || {}; return Math.round((Number(s.live) || 0) * RULES.live + (Number(s.featured) || 0) * RULES.featured + (Number(s.plays) || 0) * RULES.play + (Number(s.likes) || 0) * RULES.like + (Number(s.followers) || 0) * RULES.follower); }
function creatorLevel(s) {
  const xp = creatorXp(s); let cur = LEVELS[0];
  for (const L of LEVELS) if (xp >= L.xp) cur = L;
  const next = LEVELS.find(L => L.lv === cur.lv + 1) || null;
  return { lv: cur.lv, icon: cur.icon, zh: cur.zh, en: cur.en, xp, floor: cur.xp, next: next ? { lv: next.lv, icon: next.icon, zh: next.zh, en: next.en, xp: next.xp } : null };
}
module.exports = { LEVELS, RULES, creatorXp, creatorLevel };
