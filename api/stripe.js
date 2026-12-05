// /api/stripe — 网页版充值走 Stripe Checkout（2026-12-04）
//
// 老板：Xsolla 还在审核，先接 Stripe，网页上能用银行卡付款；Google Pay / Apple Pay 由 Stripe 付款页按设备自动显示。
//
// POST {op:'create', sku}      登录用户下单 → 向 Stripe 建一个 Checkout Session，返回 {url}；前端打开付款页。
//                              服务器没配私钥时回 501（前端会退回原来的付款方式）。
// POST ?r=webhook              Stripe 服务器回调（签名头 Stripe-Signature，HMAC-SHA256(时间戳.原始请求体, Webhook 密钥)）。
//                              checkout.session.completed 且 payment_status=paid → 按 metadata 里的用户和商品发钻；
//                              钱包流水 key=stripe:<session id>，同一笔只发一次。测试模式（livemode=false）的单记为测试单。
// GET  ?r=status               {on:true/false}：是否已配好（前端 / 后台用）。
//
// 密钥：私钥 secret_stripe_sk（后台「系统配置」粘贴，或环境变量 STRIPE_SECRET_KEY）；
//       Webhook 密钥 secret_stripe_wh —— 后台保存私钥时服务器自动在 Stripe 建好 Webhook 并保存，不用手动配。
const L = require('./_lib');
const W = require('./_wallet');
const crypto = require('crypto');

/* 价格（美元）和网页版钻石包一致 */
const PRICE = { gems_5: 99, gems_16: 299, gems_28: 499, gems_60: 999, gems_125: 1999, gems_330: 4999, gems_700: 9999 };
/* Stripe Managed Payments 要求每个商品带税码；默认「电子提供的服务」，可用环境变量 STRIPE_TAX_CODE 换 */
const TAX = process.env.STRIPE_TAX_CODE || 'txcd_10000000';
const GEMS = { gems_5: 5, gems_16: 16, gems_28: 28, gems_60: 60, gems_125: 125, gems_330: 330, gems_700: 700 };

async function sec(sql, k) { try { const r = (await sql('SELECT value FROM config WHERE key=$1', [k]))[0]; return r && typeof r.value === 'string' ? r.value : ''; } catch (_) { return ''; } }
async function skey(sql) { return process.env.STRIPE_SECRET_KEY || await sec(sql, 'secret_stripe_sk'); }

function form(o, pre, out) {
  out = out || [];
  for (const k of Object.keys(o)) {
    const v = o[k], key = pre ? pre + '[' + k + ']' : k;
    if (v == null) continue;
    if (typeof v === 'object') form(v, key, out); else out.push(encodeURIComponent(key) + '=' + encodeURIComponent(String(v)));
  }
  return out.join('&');
}
async function stripe(key, method, path, body) {
  const r = await fetch('https://api.stripe.com/v1' + path, { method, headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/x-www-form-urlencoded', 'Stripe-Version': '2025-03-31.basil' }, body: body ? form(body) : undefined });
  const j = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, j };
}

/* 后台保存私钥后调用：没有就在 Stripe 建一个指向我们的 Webhook，把签名密钥存进 config */
async function ensureWebhook(sql, key, by) {
  const url = 'https://miru.plus/api/stripe?r=webhook';
  const list = await stripe(key, 'GET', '/webhook_endpoints?limit=100');
  if (!list.ok) return { ok: false, error: (list.j.error && list.j.error.message) || ('stripe ' + list.status) };
  const have = (list.j.data || []).find(e => e.url === url && e.status !== 'disabled');
  if (have && await sec(sql, 'secret_stripe_wh')) return { ok: true, existed: true, livemode: !!have.livemode };
  if (have) await stripe(key, 'DELETE', '/webhook_endpoints/' + have.id); /* 有端点但我们没存密钥（密钥只在创建时返回一次）→ 重建 */
  const mk = await stripe(key, 'POST', '/webhook_endpoints', { url, enabled_events: ['checkout.session.completed', 'checkout.session.async_payment_succeeded'], description: 'MIRU gems top-up' });
  if (!mk.ok || !mk.j.secret) return { ok: false, error: (mk.j.error && mk.j.error.message) || ('stripe ' + mk.status) };
  await sql('INSERT INTO config (key, value, updated_by, updated_at) VALUES ($1,$2::jsonb,$3,now()) ON CONFLICT (key) DO UPDATE SET value=$2::jsonb, updated_by=$3, updated_at=now()', ['secret_stripe_wh', JSON.stringify(mk.j.secret), by || 'stripe-setup']);
  return { ok: true, created: true, livemode: !!mk.j.livemode };
}

function verify(raw, header, secret) {
  const parts = {}; String(header || '').split(',').forEach(p => { const i = p.indexOf('='); if (i > 0) { const k = p.slice(0, i).trim(); (parts[k] = parts[k] || []).push(p.slice(i + 1).trim()); } });
  const t = parts.t && parts.t[0]; const sigs = parts.v1 || [];
  if (!t || !sigs.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > 600) return false;
  const want = crypto.createHmac('sha256', secret).update(t + '.' + raw).digest('hex');
  return sigs.some(s => s.length === want.length && crypto.timingSafeEqual(Buffer.from(s), Buffer.from(want)));
}

async function grant(sql, s) {
  const md = s.metadata || {}; const uid = String(md.uid || s.client_reference_id || '').slice(0, 80); const sku = String(md.sku || '');
  if (!uid || !GEMS[sku]) return 'skip';
  if (!(await sql('SELECT 1 FROM users WHERE id=$1', [uid]))[0]) return 'no-user';
  const cfg = await L.config();
  const sk = (cfg && cfg.skus) || {}; const mapped = { sku, gems: (sk[sku] && Number(sk[sku].gems)) || GEMS[sku] };
  /* 首充翻倍只在注册后 first_purchase_hours（默认 24）小时内有效 —— 和 /api/wallet 一致 */
  let inWindow = true;
  try { const r = await sql('SELECT created_at FROM users WHERE id=$1', [uid]); const age = r[0] && r[0].created_at ? Date.now() - new Date(r[0].created_at).getTime() : 0; inWindow = age < (Number(cfg.first_purchase_hours) || 24) * 3600e3; } catch (_) {}
  const test = s.livemode === false;
  try {
    await W.purchase(sql, uid, mapped, inWindow ? cfg : Object.assign({}, cfg, { first_purchase_double: false }), { key: ('stripe:' + s.id).slice(0, 120), reason: 'stripe', platform: 'web', environment: test ? 'Sandbox' : 'Production', test });
  } catch (e) { if (!/duplicate|unique/i.test(String(e && e.message))) throw e; }
  return 'ok';
}

module.exports = L.wrap(async (req, res) => {
  if (!L.cors(req, res, 'GET, POST, OPTIONS')) return;
  const sql = await L.db(), q = req.query || {};

  if (req.method === 'GET' && q.r === 'status') return L.send(res, 200, { on: !!(await skey(sql)) });

  if (req.method === 'POST' && q.r === 'webhook') {
    const whs = process.env.STRIPE_WEBHOOK_SECRET || await sec(sql, 'secret_stripe_wh');
    if (!whs) return L.send(res, 500, { error: 'not configured' });
    const raw = Buffer.isBuffer(req.rawBody) ? req.rawBody.toString('utf8') : (typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {}));
    if (!verify(raw, req.headers['stripe-signature'], whs)) return L.send(res, 400, { error: 'bad signature' });
    let ev = {}; try { ev = JSON.parse(raw); } catch (_) { return L.send(res, 400, { error: 'bad json' }); }
    const s = ev.data && ev.data.object;
    if ((ev.type === 'checkout.session.completed' || ev.type === 'checkout.session.async_payment_succeeded') && s && s.payment_status === 'paid') {
      try { await grant(sql, s); } catch (e) { return L.send(res, 500, { error: 'wallet error' }); }
    }
    return L.send(res, 200, { received: true });
  }

  if (req.method !== 'POST') return L.bad(res, 'unknown request');
  const b = L.jsonBody(req) || {};

  /* 后台用：保存私钥后建 Webhook（admin.js 保存私钥时直接调 ensureWebhook，这里留一个手动重试入口） */
  if (b.op === 'setup') {
    if (!L.isAdmin(req)) return L.bad(res, 'admin only', 403);
    const key = await skey(sql); if (!key) return L.send(res, 501, { error: 'stripe not configured' });
    return L.send(res, 200, await ensureWebhook(sql, key, 'admin'));
  }

  if (b.op === 'create') {
    const u = await L.needActive(req, res); if (!u) return;
    const key = await skey(sql); if (!key) return L.send(res, 501, { error: 'stripe not configured' });
    const sku = String(b.sku || ''); if (!PRICE[sku]) return L.bad(res, 'unknown product');
    const lang = /^(zh|en|ja|ko|es)$/.test(String(b.lang || '')) ? String(b.lang) : 'auto';
    const body = {
      mode: 'payment',
      client_reference_id: String(u.uid),
      success_url: 'https://miru.plus/?xs=done',
      cancel_url: 'https://miru.plus/',
      locale: lang === 'zh' ? 'zh' : lang,
      line_items: { 0: { quantity: 1, price_data: { currency: 'usd', unit_amount: PRICE[sku], product_data: { name: 'MIRU ' + ((((await L.config()).skus || {})[sku] && Number((await L.config()).skus[sku].gems) || GEMS[sku]) * 100) + ' Diamonds', description: 'MIRU in-app diamonds (' + sku + ')', tax_code: TAX } } } },
      metadata: { uid: String(u.uid), sku },
      payment_intent_data: { metadata: { uid: String(u.uid), sku } },
      payment_method_options: { wechat_pay: { client: 'web' } }   /* 2026-12-05：微信支付在 Checkout 里要声明 client=web 才会出现 */
    };
    /* 2026-12-06 老板：大陆用户反馈找不到微信支付 —— Stripe 默认按付款人 IP 所在地决定显示哪些方式，微信 / 支付宝只给「中国」IP 显示，
       大陆用户多半开着 VPN（IP 在美国 / 新加坡），于是只看到银行卡、Cash App。⇒ 中文界面下明确列出：银行卡（含 Apple Pay / Google Pay）+ 微信支付 + 支付宝（支付宝还在待批准，不支持时自动去掉）。 */
    if (lang === 'zh') body.payment_method_types = { 0: 'card', 1: 'wechat_pay', 2: 'alipay' };
    const pmErr = [];
    let r = await stripe(key, 'POST', '/checkout/sessions', body);
    if (!r.ok) pmErr.push(String((r.j && r.j.error && r.j.error.message) || r.status).slice(0, 200));
    if (!r.ok && body.payment_method_types && /alipay/i.test(String((r.j && r.j.error && r.j.error.message) || ''))) { body.payment_method_types = { 0: 'card', 1: 'wechat_pay' }; r = await stripe(key, 'POST', '/checkout/sessions', body); }
    if (!r.ok && body.payment_method_types && /wechat|payment_method_types/i.test(String((r.j && r.j.error && r.j.error.message) || ''))) { delete body.payment_method_types; r = await stripe(key, 'POST', '/checkout/sessions', body); }
    if (!r.ok && /wechat/i.test(String((r.j && r.j.error && r.j.error.message) || ''))) { delete body.payment_method_options; r = await stripe(key, 'POST', '/checkout/sessions', body); }   /* 账户不支持微信时去掉这项再建一次，不影响别的付款方式 */
    if (!r.ok || !r.j.url) return L.send(res, 502, { error: 'stripe create failed', detail: String((r.j.error && r.j.error.message) || r.status).slice(0, 240) });
    return L.send(res, 200, { url: r.j.url, id: r.j.id, test: r.j.livemode === false, pm: r.j.payment_method_types || null, pmErr: pmErr.length ? pmErr : undefined });
  }

  return L.bad(res, 'unknown op');
});
module.exports.ensureWebhook = ensureWebhook;
