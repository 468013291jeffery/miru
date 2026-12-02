// 关注关系（author240）。首选独立的 follows 表；数据库账号没有建表权限时，先存在 work_likes 里（work_id='author:<作者id>'）。
// 一旦 follows 表被建好（服务器上由数据库管理员执行一次建表 SQL），这里会自动把旧记录搬过去，之后都读写 follows。
const LEGACY = "(SELECT user_id, substr(work_id, 8) AS author_id, NULL::timestamptz AS at FROM work_likes WHERE work_id LIKE 'author:%')";
let mode = null, at = 0;
async function useTable(sql) {
  if (mode !== null && Date.now() - at < 60000) return mode;
  let ok = false;
  try { ok = !!(await sql("SELECT to_regclass('public.follows') IS NOT NULL AS ok"))[0].ok; } catch (_) {}
  if (ok && mode !== true) {
    try { await sql("INSERT INTO follows (user_id, author_id) SELECT user_id, substr(work_id, 8) FROM work_likes WHERE work_id LIKE 'author:%' ON CONFLICT DO NOTHING"); await sql("DELETE FROM work_likes WHERE work_id LIKE 'author:%'"); } catch (_) {}
  }
  mode = ok; at = Date.now(); return mode;
}
async function src(sql) { return (await useTable(sql)) ? '(SELECT user_id, author_id, at FROM follows)' : LEGACY; }
async function follow(sql, uid, aid, on) {
  if (await useTable(sql)) { if (on) await sql('INSERT INTO follows (user_id, author_id) VALUES ($1,$2) ON CONFLICT DO NOTHING', [uid, aid]); else await sql('DELETE FROM follows WHERE user_id=$1 AND author_id=$2', [uid, aid]); }
  else { if (on) await sql('INSERT INTO work_likes (user_id, work_id) VALUES ($1,$2) ON CONFLICT DO NOTHING', [uid, 'author:' + aid]); else await sql('DELETE FROM work_likes WHERE user_id=$1 AND work_id=$2', [uid, 'author:' + aid]); }
}
module.exports = { src, follow, useTable };
