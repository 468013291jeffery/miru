// /api/alipay — 支付宝充值（一人付 opcpay，2026-12-04）
//
// 老板：想接入「一人付」（碳基圈 × 支付宝），个人也能用支付宝收款。
// 一人付的模式：用户在支付宝里买「积分包」，积分由支付宝保存；我们的服务端查余额、正式核销，再把核销掉的积分换成钻石。
// 约定：1 积分 = 1 钻石（套餐和价格在一人付后台 / 支付宝里配置）。
//
// POST {op:'create'}          登录用户 → 向一人付创建购买入口（顾客在支付宝里自己选套餐）→ 返回 {url}
// POST {op:'sync'}            登录用户 → 查这个人在支付宝里的积分余额，有余额就全部核销并加钻（付款回来、页面轮询时调用）
// POST ?r=webhook             一人付通知（Yirenfu-Signature: v1=hex(HMAC-SHA256(secret, timestamp + "." + 原始正文))）
//                             权益变化事件 → 对这个用户做一次 sync；核销事件只记录。
// GET  ?r=status              {on}：是否已配好凭证
//
// 凭证：项目 API Key（yrp_live_ 开头）存 config.secret_opcpay_key（后台「系统配置」粘贴，或环境变量 YIRENFU_API_KEY）；
//       通知密钥 config.secret_opcpay_wh —— 后台保存 API Key 时服务器自动向一人付登记通知地址并保存密钥。
// 钱包流水 key = alipay:<支付宝消费流水号>，同一笔核销只加一次钻；核销请求的幂等号 = apc:<用户>:<total>:<used>，
// 超时重试用同一个号，不会重复扣积分。
const L = require('./_lib');
const W = require('./_wallet');
const crypto = require('crypto');
const BASE = process.env.YIRENFU_API_BASE || 'https://ai6666.com/opcpay/api/pay/v1'; /* 官方 npm 包 opcpay 的默认地址 */

async function sec(sql, k) { try { const r = (await sql('SELECT value FROM config WHERE key=$1', [k]))[0]; return r && typeof r.value === 'string' ? r.value : ''; } catch (_) { return ''; } }
async function akey(sql) { return process.env.YIRENFU_API_KEY || await sec(sql, 'secret_opcpay_key'); }
async function op(key, method, path, body) {
  const r = await fetch(BASE + path, { method, redirect: 'error', signal: AbortSignal.timeout(20000), headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, j };
}

/* 后台保存 API Key 后调用：登记通知地址；首次登记才会返回密钥，保存下来 */
async function ensureWebhook(sql, key, by) {
  const r = await op(key, 'PUT', '/webhook', { url: 'https://miru.plus/api/alipay', enabled: true });
  if (!r.ok) return { ok: false, error: String((r.j && (r.j.message || r.j.error || r.j.detail)) || ('opcpay ' + r.status)).slice(0, 200) };
  let secret = r.j.secret || '';
  if (!secret && !(await sec(sql, 'secret_opcpay_wh'))) { const x = await op(key, 'POST', '/webhook/rotate'); if (x.ok && x.j.secret) secret = x.j.secret; }
  if (secret) await sql('INSERT INTO config (key, value, updated_by, updated_at) VALUES ($1,$2::jsonb,$3,now()) ON CONFLICT (key) DO UPDATE SET value=$2::jsonb, updated_by=$3, updated_at=now()', ['secret_opcpay_wh', JSON.stringify(secret), by || 'opcpay-setup']);
  return { ok: true, saved: !!secret };
}

function verify(raw, ts, sig, secret) {
  if (!ts || !sig || !secret) return false;
  if (Math.abs(Date.now() / 1000 - Number(ts)) > 300) return false;
  const want = 'v1=' + crypto.createHmac('sha256', secret).update(ts + '.' + raw).digest('hex');
  const got = String(sig).trim();
  return got.length === want.length && crypto.timingSafeEqual(Buffer.from(got), Buffer.from(want));
}

/* 查余额 → 全部核销 → 加钻。返回 {gems, added} */
async function sync(sql, key, uid) {
  const a = await op(key, 'POST', '/access', { user_id: uid, amount: 1 });
  if (!a.ok) return { error: 'access ' + a.status };
  const rem = Number(a.j.remaining) || 0, total = Number(a.j.total) || 0, used = Number(a.j.used) || 0;
  if (a.j.quota_unit && a.j.quota_unit !== 'POINT' && a.j.quota_unit !== 'COUNT') return { added: 0 };
  if (rem <= 0) return { added: 0 };
  const idem = ('apc:' + uid + ':' + total + ':' + used).slice(0, 128);
  let c = await op(key, 'POST', '/consume', { user_id: uid, idempotency_key: idem, amount: rem, reason: 'MIRU 钻石到账' });
  if (!c.ok && (c.status >= 500 || c.status === 409)) c = await op(key, 'POST', '/consumption', { user_id: uid, idempotency_key: idem });
  const s = c.j || {};
  if (!(s.status === 'SUCCEEDED' && s.confirmed)) return { added: 0, pending: true };
  const n = Number(s.consumed) || rem;
  const cfg = await L.config();
  try {
    await W.purchase(sql, uid, (() => { /* 2026-12-06 老板：首充翻倍不能变 ⇒ 支付宝积分包的数量和某个钻石套餐一样时按那个套餐记，第一次充值同样翻倍（数据库只在从没付过款时才给翻倍） */ const hit = Object.keys(cfg.skus || {}).find(k => Number((cfg.skus[k] || {}).gems) === n); return { sku: hit || 'alipay', gems: n }; })(), cfg, { key: ('alipay:' + (s.consume_order_id || idem)).slice(0, 120), reason: 'alipay', platform: 'web', environment: 'Production', test: false });
  } catch (e) { if (!/duplicate|unique/i.test(String(e && e.message))) throw e; }
  return { added: n };
}

module.exports = L.wrap(async (req, res) => {
  if (!L.cors(req, res, 'GET, POST, OPTIONS')) return;
  const sql = await L.db(), q = req.query || {};
  if (req.method === 'GET' && q.r === 'status') return L.send(res, 200, { on: !!(await akey(sql)) });

  /* 一人付通知：通知地址登记的是 /api/alipay（不带查询参数），按请求头识别 */
  if (req.method === 'POST' && req.headers['yirenfu-signature']) {
    const whs = process.env.YIRENFU_WEBHOOK_SECRET || await sec(sql, 'secret_opcpay_wh');
    const raw = Buffer.isBuffer(req.rawBody) ? req.rawBody.toString('utf8') : (typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {}));
    if (!verify(raw, req.headers['yirenfu-timestamp'], req.headers['yirenfu-signature'], whs)) return L.send(res, 400, { error: 'bad signature' });
    let ev = {}; try { ev = JSON.parse(raw); } catch (_) { return L.send(res, 400, { error: 'bad json' }); }
    if (ev.id !== req.headers['yirenfu-event-id']) return L.send(res, 400, { error: 'event id mismatch' });
    try { await sql("INSERT INTO events(name,user_id,props,key) VALUES('opcpay_event',$1,$2::jsonb,$3) ON CONFLICT (key) DO NOTHING", [String(ev.user_id || '').slice(0, 80), JSON.stringify({ type: ev.type, data: ev.data || {} }).slice(0, 1900), ('opcpay:' + ev.id).slice(0, 120)]); } catch (_) {}
    if (/^entitlement\./.test(String(ev.type)) && ev.user_id && ev.data && Number(ev.data.remaining) > 0) {
      const key = await akey(sql);
      if (key && (await sql('SELECT 1 FROM users WHERE id=$1', [String(ev.user_id)]))[0]) { try { await sync(sql, key, String(ev.user_id)); } catch (_) { return L.send(res, 500, { error: 'sync failed' }); } }
    }
    return L.send(res, 200, { received: true });
  }

  if (req.method !== 'POST') return L.bad(res, 'unknown request');
  const b = L.jsonBody(req) || {};

  if (b.op === 'setup') {
    if (!L.isAdmin(req)) return L.bad(res, 'admin only', 403);
    const key = await akey(sql); if (!key) return L.send(res, 501, { error: 'opcpay not configured' });
    return L.send(res, 200, await ensureWebhook(sql, key, 'admin'));
  }

  const u = await L.needActive(req, res); if (!u) return;
  const key = await akey(sql); if (!key) return L.send(res, 501, { error: 'alipay not configured' });
  const uid = String(u.uid);

  if (b.op === 'create') {
    const idem = ('ap:' + uid + ':' + Date.now().toString(36)).slice(0, 128);
    const body = { user_id: uid, idempotency_key: idem, callback_url: 'https://miru.plus/?ap=done' };
    if (b.sku && /^[\w.-]{1,128}$/.test(String(b.sku))) body.sku_id = String(b.sku);
    const r = await op(key, 'POST', '/purchase', body);
    if (!r.ok || r.j.status !== 'READY' || !r.j.purchase_url) { let detail = String(r.j.reason_message || r.j.message || r.j.error || r.j.reason_code || r.status).slice(0, 200); if (!r.ok || r.j.status !== 'READY') { try { const pr = await op(key, 'GET', '/product'); if (pr.ok && pr.j.capability_status && pr.j.capability_status !== 'ENABLED') detail = '支付宝收款还没开通（' + (pr.j.reason_message || pr.j.capability_status) + '）'; } catch (_) {} } return L.send(res, 409, { error: 'alipay create failed', detail }); } /* 409 不是 502：Cloudflare 会把 502 换成它自己的错误页，用户只看到「502」 */
    return L.send(res, 200, { url: r.j.purchase_url, qr: r.j.purchase_qr_code || '', expire: r.j.expire_time || '' });
  }
  if (b.op === 'sync') {
    const s = await sync(sql, key, uid);
    return L.send(res, 200, s);
  }
  if (b.op === 'product') { const r = await op(key, 'GET', '/product'); return L.send(res, r.ok ? 200 : 502, r.j); }
  return L.bad(res, 'unknown op');
});
module.exports.ensureWebhook = ensureWebhook;
