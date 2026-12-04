// /api/admin?r=growth — 增长分析（2026-12-02，growth241）
// 老板：后台还缺用户留存分析、ROI 分析（次日 / 7 日 / 30 日留存这些），别人通常怎么做我们也要做上去。
// 按行业常用口径（Adjust / AppsFlyer / 友盟 / GA4 一致）：
//   · 新增用户 = 当天创建的账号（users.created_at）；活跃 = user_days 里当天有一行（needActive 时写）
//   · 第 N 日留存（经典口径）= 第 0 天新增的用户里，第 N 天当天又活跃的比例；还没到第 N 天的批次不计入分母
//   · 周留存矩阵：按注册周分批，第 0~8 周各周有活跃的比例
//   · 收入只算 orders 里 status='paid' 且非测试单；LTV(N) = 该批用户注册后 0~N 天的累计收入 / 批次人数
//   · 渠道 = 用户首次打开时记下的来源（acq 事件：utm_source / 广告点击 id / 来源网站），没有记录的算「未知」
//   · 投放花费由运营在后台手动录入（按天 × 渠道），ROAS(N) = 该渠道当天新增用户 0~N 天收入 / 当天花费；ROI = (收入 − 花费) / 花费；回本天数 = 累计收入第一次 ≥ 花费的那天
// 广告变现收入（Monetag / Unity）不在数据库里，这里没算；渠道归因只从 growth241 上线后开始有。
const SPEND_KEY = 'growth_spend';
const KS = [1, 2, 3, 7, 14, 30];
const LTVK = [0, 1, 3, 7, 14, 30, 60, 90];

function dstr(d) { return new Date(d).toISOString().slice(0, 10); }
function addDays(s, n) { const d = new Date(s + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return dstr(d); }
function diff(a, b) { return Math.round((new Date(a + 'T00:00:00Z') - new Date(b + 'T00:00:00Z')) / 864e5); }

async function spendList(sql) {
  const r = await sql('SELECT value FROM config WHERE key=$1', [SPEND_KEY]);
  const v = r[0] && r[0].value; return Array.isArray(v) ? v : [];
}

async function handle(L, sql, req, res, q, b, A, log) {
  if (req.method === 'POST') {
    const list = await spendList(sql);
    if (b.op === 'spend_add') {
      const rows = (Array.isArray(b.rows) ? b.rows : [b]).slice(0, 400);
      let n = 0;
      for (const x of rows) {
        const day = String(x.day || '').slice(0, 10), ch = String(x.channel || '').trim().slice(0, 40), cents = Math.round(Number(x.cost) * 100);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !ch || !(cents >= 0 && cents <= 1e10)) continue;
        const camp = String(x.campaign || '').trim().slice(0, 60);
        const i = list.findIndex(y => y.day === day && y.channel === ch && (y.campaign || '') === camp);
        const row = { id: (i >= 0 ? list[i].id : 'sp' + Date.now().toString(36) + n), day, channel: ch, campaign: camp, cents, installs: Number(x.installs) > 0 ? Math.round(Number(x.installs)) : undefined, note: String(x.note || '').slice(0, 120), by: A.name || A.username, at: new Date().toISOString() };
        if (i >= 0) list[i] = row; else list.push(row);
        n++;
      }
      if (!n) return L.bad(res, '没有有效的行：需要 日期(YYYY-MM-DD)、渠道、花费');
      list.sort((a, c) => a.day < c.day ? 1 : a.day > c.day ? -1 : 0);
      await sql("INSERT INTO config (key, value, updated_by, updated_at) VALUES ($1, $2::jsonb, $3, now()) ON CONFLICT (key) DO UPDATE SET value=$2::jsonb, updated_by=$3, updated_at=now()", [SPEND_KEY, JSON.stringify(list.slice(0, 5000)), A.name || A.username]);
      await log('growth_spend_add', 'config', SPEND_KEY, { n });
      return L.send(res, 200, { ok: true, n });
    }
    if (b.op === 'spend_del') {
      const next = list.filter(y => y.id !== b.id);
      await sql("INSERT INTO config (key, value, updated_by, updated_at) VALUES ($1, $2::jsonb, $3, now()) ON CONFLICT (key) DO UPDATE SET value=$2::jsonb, updated_by=$3, updated_at=now()", [SPEND_KEY, JSON.stringify(next), A.name || A.username]);
      await log('growth_spend_del', 'config', SPEND_KEY, { id: b.id });
      return L.send(res, 200, { ok: true });
    }
    return L.bad(res, 'unknown op');
  }

  const days = Math.min(Math.max(Number(q.days) || 30, 7), 180);
  const today = String((await sql('SELECT CURRENT_DATE::text AS d'))[0].d).slice(0, 10);
  const from = addDays(today, -(days - 1));
  const fch = String(q.channel || ''), fpf = String(q.platform || '');
  const U = `WITH acq AS (SELECT DISTINCT ON (e.user_id) e.user_id, NULLIF(e.props->>'src','') AS ch, NULLIF(e.props->>'camp','') AS camp FROM events e JOIN users uu ON uu.id=e.user_id WHERE e.name='acq' AND e.at <= uu.created_at + interval '2 days' ORDER BY e.user_id, e.at),
    u AS (SELECT u.id, u.created_at::date AS d0, COALESCE(a.ch, 'unknown') AS ch, COALESCE(NULLIF(u.platform,''), 'web') AS pf FROM users u LEFT JOIN acq a ON a.user_id=u.id
          WHERE u.status IS DISTINCT FROM 'deleted' AND u.created_at >= $1::date - 90)`;
  const [sizes, act, rev, firstPay, weekly, spend, stick] = await Promise.all([
    sql(`${U} SELECT ch, pf, d0::text AS d0, count(*)::int AS n FROM u GROUP BY 1,2,3`, [from]),
    sql(`${U} SELECT u.ch, u.pf, u.d0::text AS d0, (x.day - u.d0)::int AS k, count(*)::int AS n FROM u JOIN user_days x ON x.user_id=u.id AND x.day > u.d0 AND x.day <= u.d0 + 30 GROUP BY 1,2,3,4`, [from]),
    sql(`${U} SELECT u.ch, u.pf, u.d0::text AS d0, (o.at::date - u.d0)::int AS k, sum(o.price_cents)::bigint AS cents, count(*)::int AS orders FROM u JOIN orders o ON o.user_id=u.id AND o.status='paid' AND o.test IS NOT TRUE GROUP BY 1,2,3,4`, [from]),
    sql(`${U} SELECT u.ch, u.pf, u.d0::text AS d0, (min(o.at)::date - u.d0)::int AS k FROM u JOIN orders o ON o.user_id=u.id AND o.status='paid' AND o.test IS NOT TRUE GROUP BY u.id, u.ch, u.pf, u.d0`, [from]),
    sql(`${U} , w AS (SELECT id, date_trunc('week', d0)::date AS w0 FROM u WHERE ($2 = '' OR ch = $2) AND ($3 = '' OR pf = $3) AND d0 >= $1::date - 56)
      SELECT w.w0::text AS w0, -1 AS k, count(*)::int AS n FROM w GROUP BY 1
      UNION ALL SELECT w.w0::text, ((x.day - w.w0) / 7)::int AS k, count(DISTINCT x.user_id)::int FROM w JOIN user_days x ON x.user_id=w.id AND x.day >= w.w0 AND x.day < w.w0 + 63 GROUP BY 1,2`, [from, fch, fpf]),
    spendList(sql),
    sql(`SELECT d::date::text AS day, (SELECT count(*) FROM user_days WHERE day=d::date)::int AS dau,
      (SELECT count(DISTINCT user_id) FROM user_days WHERE day > d::date - 7 AND day <= d::date)::int AS wau,
      (SELECT count(DISTINCT user_id) FROM user_days WHERE day > d::date - 30 AND day <= d::date)::int AS mau,
      (SELECT coalesce(sum(price_cents),0) FROM orders WHERE status='paid' AND test IS NOT TRUE AND at::date = d::date)::bigint AS cents,
      (SELECT count(DISTINCT user_id) FROM orders WHERE status='paid' AND test IS NOT TRUE AND at::date = d::date)::int AS payers
      FROM generate_series($1::date, CURRENT_DATE, interval '1 day') d ORDER BY d`, [from]),
  ]);
  const ok = r => (!fch || r.ch === fch) && (!fpf || r.pf === fpf);
  const channels = {}, platforms = {};
  sizes.forEach(r => { if (r.d0 >= from) { channels[r.ch] = (channels[r.ch] || 0) + r.n; platforms[r.pf] = (platforms[r.pf] || 0) + r.n; } });

  /* ---- 按天的批次 ---- */
  const cohort = {};
  const C = d => cohort[d] || (cohort[d] = { day: d, n: 0, ret: {}, rev: {}, pay: {} });
  sizes.filter(ok).forEach(r => { C(r.d0).n += r.n; });
  act.filter(ok).forEach(r => { const c = C(r.d0); c.ret[r.k] = (c.ret[r.k] || 0) + r.n; });
  rev.filter(ok).forEach(r => { const c = C(r.d0); c.rev[r.k] = (c.rev[r.k] || 0) + Number(r.cents); });
  firstPay.filter(ok).forEach(r => { const c = C(r.d0); c.pay[r.k] = (c.pay[r.k] || 0) + 1; });
  const cum = (o, k) => Object.keys(o).reduce((a, x) => a + (+x <= k ? o[x] : 0), 0);
  const rows = [];
  for (let d = from; d <= today; d = addDays(d, 1)) {
    const c = cohort[d] || { day: d, n: 0, ret: {}, rev: {}, pay: {} }, age = diff(today, d);
    const r = { day: d, age, n: c.n, ret: {}, ltv: {}, payers: cum(c.pay, 9999), cents: cum(c.rev, 9999) };
    KS.forEach(k => { r.ret[k] = age >= k && c.n ? c.ret[k] || 0 : null; });
    r.curve = []; for (let k = 1; k <= 30; k++) r.curve.push(age >= k ? (c.ret[k] || 0) : null);
    LTVK.forEach(k => { r.ltv[k] = age >= k ? cum(c.rev, k) : null; });
    rows.push(r);
  }
  /* 平均留存曲线（只算已经到第 N 天的批次，人数加权） */
  const curve = [];
  for (let k = 1; k <= 30; k++) { let num = 0, den = 0; rows.forEach(r => { if (r.age >= k && r.n) { num += r.curve[k - 1]; den += r.n; } }); curve.push({ k, rate: den ? num / den : null, base: den }); }
  const avgRet = {}; KS.forEach(k => { avgRet[k] = curve[k - 1].rate; });
  const ltvAvg = {}; LTVK.forEach(k => { let num = 0, den = 0; rows.forEach(r => { if (r.ltv[k] != null && r.n) { num += r.ltv[k]; den += r.n; } }); ltvAvg[k] = den ? num / den : null; });

  /* ---- 周留存矩阵 ---- */
  const wk = {};
  weekly.forEach(r => { const w = wk[r.w0] || (wk[r.w0] = { week: r.w0, n: 0, ret: [] }); if (r.k < 0) w.n = r.n; else w.ret[r.k] = r.n; });
  const weeks = Object.values(wk).sort((a, c) => a.week < c.week ? 1 : -1).slice(0, 9).map(w => { const age = Math.floor(diff(today, w.week) / 7); return { week: w.week, n: w.n, ret: Array.from({ length: 9 }, (_, k) => k <= age ? (w.ret[k] || 0) : null) }; });

  /* ---- 渠道对比（同一时间段） ---- */
  const byCh = {};
  const B = (ch) => byCh[ch] || (byCh[ch] = { channel: ch, n: 0, r1n: 0, r1d: 0, r7n: 0, r7d: 0, r30n: 0, r30d: 0, rev: 0, rev0: 0, rev7: 0, rev30: 0, payers: 0, spend: 0, installs: 0, days: {} });
  sizes.forEach(r => { if (r.d0 < from || (fpf && r.pf !== fpf)) return; const x = B(r.ch), age = diff(today, r.d0); x.n += r.n; if (age >= 1) x.r1d += r.n; if (age >= 7) x.r7d += r.n; if (age >= 30) x.r30d += r.n; x.days[r.d0] = (x.days[r.d0] || 0) + r.n; });
  act.forEach(r => { if (r.d0 < from || (fpf && r.pf !== fpf)) return; const x = B(r.ch); if (r.k === 1) x.r1n += r.n; if (r.k === 7) x.r7n += r.n; if (r.k === 30) x.r30n += r.n; });
  rev.forEach(r => { if (r.d0 < from || (fpf && r.pf !== fpf)) return; const x = B(r.ch), c = Number(r.cents); x.rev += c; if (r.k <= 0) x.rev0 += c; if (r.k <= 7) x.rev7 += c; if (r.k <= 30) x.rev30 += c; });
  firstPay.forEach(r => { if (r.d0 < from || (fpf && r.pf !== fpf)) return; B(r.ch).payers++; });
  const spendIn = spend.filter(s => s.day >= from && s.day <= today);
  spendIn.forEach(s => { const x = B(s.channel); x.spend += s.cents || 0; x.installs += s.installs || 0; });
  /* 回本天数：按渠道把每天的批次收入按「注册后第几天」累加，和总花费比 */
  const payback = {};
  Object.keys(byCh).forEach(ch => {
    const x = byCh[ch]; if (!x.spend) return; const perK = {};
    rev.forEach(r => { if (r.ch === ch && r.d0 >= from && (!fpf || r.pf === fpf)) perK[r.k] = (perK[r.k] || 0) + Number(r.cents); });
    let acc = 0; for (let k = 0; k <= 180; k++) { acc += perK[k] || 0; if (acc >= x.spend) { payback[ch] = k; break; } }
  });
  const chRows = Object.values(byCh).map(x => ({ channel: x.channel, n: x.n, r1: x.r1d ? x.r1n / x.r1d : null, r7: x.r7d ? x.r7n / x.r7d : null, r30: x.r30d ? x.r30n / x.r30d : null, payers: x.payers, payRate: x.n ? x.payers / x.n : null, rev: x.rev, rev0: x.rev0, rev7: x.rev7, rev30: x.rev30, arpu: x.n ? x.rev / x.n : null, spend: x.spend, installs: x.installs || null, cpi: x.spend && x.n ? x.spend / x.n : null, cpp: x.spend && x.payers ? x.spend / x.payers : null, roas0: x.spend ? x.rev0 / x.spend : null, roas7: x.spend ? x.rev7 / x.spend : null, roas30: x.spend ? x.rev30 / x.spend : null, roi: x.spend ? (x.rev - x.spend) / x.spend : null, payback: payback[x.channel] == null ? null : payback[x.channel] })).sort((a, c) => (c.spend - a.spend) || (c.n - a.n));

  /* ---- 每天的投放 ROI（花费按天汇总，对应当天新增批次） ---- */
  const spendDay = {}; spendIn.filter(s => !fch || s.channel === fch).forEach(s => { spendDay[s.day] = (spendDay[s.day] || 0) + (s.cents || 0); });
  const roiDays = rows.map(r => { const sp = spendDay[r.day] || 0; return { day: r.day, spend: sp, n: r.n, cpi: sp && r.n ? sp / r.n : null, r1: r.ret[1] != null && r.n ? r.ret[1] / r.n : null, r7: r.ret[7] != null && r.n ? r.ret[7] / r.n : null, rev0: r.ltv[0], rev7: r.ltv[7], rev: r.cents, roas7: sp && r.ltv[7] != null ? r.ltv[7] / sp : null, roi: sp ? (r.cents - sp) / sp : null }; }).reverse();

  /* ---- 总览 ---- */
  const last = stick[stick.length - 1] || {};
  const n = rows.reduce((a, r) => a + r.n, 0), cents = rows.reduce((a, r) => a + r.cents, 0), payers = rows.reduce((a, r) => a + r.payers, 0);
  const totSpend = Object.values(spendDay).reduce((a, c) => a + c, 0);
  /* 投放口径：只算录了花费的渠道（自然量不摊进来，否则 ROI 会虚高） */
  const paid = chRows.filter(x => x.spend > 0 && (!fch || x.channel === fch));
  const pSpend = paid.reduce((a, x) => a + x.spend, 0), pN = paid.reduce((a, x) => a + x.n, 0), pRev = paid.reduce((a, x) => a + x.rev, 0), pRev7 = paid.reduce((a, x) => a + x.rev7, 0);
  const periodCents = stick.reduce((a, r) => a + Number(r.cents), 0);
  const kpi = {
    new_users: n, d1: avgRet[1], d7: avgRet[7], d30: avgRet[30],
    dau: last.dau || 0, mau: last.mau || 0, stickiness: last.mau ? last.dau / last.mau : null,
    revenue: periodCents, arpu: last.mau ? periodCents / last.mau : null,
    cohort_revenue: cents, cohort_payers: payers, pay_rate: n ? payers / n : null, arppu: payers ? cents / payers : null,
    ltv7: ltvAvg[7], ltv30: ltvAvg[30], spend: pSpend || totSpend, paid_users: pN, cpi: pSpend && pN ? pSpend / pN : null,
    roas7: pSpend ? pRev7 / pSpend : null,
    roi: pSpend ? (pRev - pSpend) / pSpend : null,
    attributed: Math.max(0, n - (fpf || fch ? 0 : (channels.unknown || 0))),
  };
  return L.send(res, 200, { days, from, today, filter: { channel: fch, platform: fpf }, channels, platforms, kpi, curve, ltvAvg, cohorts: rows.slice().reverse(), weeks, byChannel: chRows, roiDays, stick, spend: spendIn.concat(spend.filter(s => s.day < from).slice(0, 50)), KS, LTVK });
}
module.exports = { handle };
