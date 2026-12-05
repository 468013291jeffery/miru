// 2026-12-03 网页版充值：NOWPayments（加密货币，USDT / BTC / ETH 等）
// 老板：Xsolla 一直审核不通过，先把 NOWPayments 接上。
// 单独一个文件（wallet.js 部署时保留服务器版本，新的支付代码放这里）。
//
// POST /api/nowpay {op:'create', sku}   → 登录用户下单：按服务器里的商品价格（cfg.skus[sku].usd，美分）向 NOWPayments 建发票，返回付款页 url
// POST /api/nowpay?r=ipn                → NOWPayments 服务器回调（IPN）。不只信回调内容：拿 payment_id 再向 NOWPayments 查一次（带 API Key），
//                                         状态 finished、币种 usd、金额不少于商品价格、订单号签名对得上，才发钻；
//                                         钱包流水 key = nowpay:<payment_id>，同一笔只发一次。
// GET  /api/nowpay?r=check&id=<payment_id> → 登录用户付完回到网站时主动查一次（IPN 晚到也能及时到账），逻辑同上。
//
// 密钥：API Key 放环境变量 NOWPAYMENTS_API_KEY，或后台「系统配置」粘贴（config 表 secret_nowpay_api）；
//       IPN 密钥 NOWPAYMENTS_IPN_SECRET / secret_nowpay_ipn（有就校验回调签名 x-nowpayments-sig = HMAC-SHA512(按键名排序的 JSON)，签名不对的回调直接丢弃；
//       到账仍以向 NOWPayments 查询的结果为准）。
// 订单号：np.<用户ID>.<sku>.<随机>.<签名8位>，签名 = HMAC-SHA256(API Key) —— 别人伪造订单号给自己发钻做不到。
const L = require('./_lib');
const W = require('./_wallet');
const crypto = require('crypto');
const API = process.env.NOWPAYMENTS_API || 'https://api.nowpayments.io/v1';
const MIN = { at: 0, data: null };
const SKUS = { gems_5: 5, gems_16: 16, gems_28: 28, gems_60: 60, gems_125: 125, gems_330: 330, gems_700: 700 };

async function sec(sql, k) { try { const r = (await sql('SELECT value FROM config WHERE key=$1', [k]))[0]; return r && typeof r.value === 'string' ? r.value : ''; } catch (_) { return ''; } }
function mapSku(sku, cfg) { const s = String(sku || ''); if (!SKUS[s]) return null; const v = ((cfg && cfg.skus) || {})[s] || {}; return { sku: s, gems: Number(v.gems) || SKUS[s], usd: Number(v.usd) || 0 }; }
function tag(key, base) { return crypto.createHmac('sha256', key).update(base).digest('hex').slice(0, 8); }
function makeOrder(key, uid, sku) { const base = 'np.' + uid + '.' + sku + '.' + crypto.randomBytes(4).toString('hex'); return base + '.' + tag(key, base); }
function readOrder(key, oid) {
  const m = /^np\.(u_[A-Za-z0-9_-]{4,60})\.(gems_\d+)\.([0-9a-f]{8})\.([0-9a-f]{8})$/.exec(String(oid || ''));
  if (!m) return null; const base = 'np.' + m[1] + '.' + m[2] + '.' + m[3];
  const want = tag(key, base); if (!crypto.timingSafeEqual(Buffer.from(want), Buffer.from(m[4]))) return null;
  return { uid: m[1], sku: m[2] };
}
function sorted(o) { if (Array.isArray(o)) return o.map(sorted); if (o && typeof o === 'object') return Object.keys(o).sort().reduce((a, k) => { a[k] = sorted(o[k]); return a; }, {}); return o; }

/* 首充翻倍窗口（和 wallet.js 一致）：注册 first_purchase_hours（默认 24）小时内才翻倍 */
async function accAge(sql, uid) { const r = await sql('SELECT created_at FROM users WHERE id=$1', [uid]); return r[0] && r[0].created_at ? Date.now() - new Date(r[0].created_at).getTime() : 0; }
async function purchase(sql, uid, mapped, cfg, details) {
  let inWindow = true; try { inWindow = (await accAge(sql, uid)) < (Number(cfg.first_purchase_hours) || 24) * 3600e3; } catch (_) {}
  return W.purchase(sql, uid, { sku: mapped.sku, gems: mapped.gems }, inWindow ? cfg : Object.assign({}, cfg, { first_purchase_double: false }), details);
}

/* 向 NOWPayments 查这一笔，核对后发钻。返回 {status, credited, sku, gems?} */
async function settle(sql, cfg, key, paymentId, wantUid) {
  const pid = String(paymentId || '').replace(/[^0-9]/g, '').slice(0, 30); if (!pid) return { code: 400, error: 'bad payment id' };
  let j = null;
  try { const r = await fetch(API + '/payment/' + pid, { headers: { 'x-api-key': key } }); j = await r.json().catch(() => null); if (!r.ok || !j) return { code: 502, error: 'nowpayments lookup ' + r.status }; }
  catch (e) { return { code: 502, error: 'nowpayments lookup failed' }; }
  const st = String(j.payment_status || '');
  const o = readOrder(key, j.order_id); if (!o) return { code: 400, error: 'unknown order', status: st };
  if (wantUid && o.uid !== wantUid) return { code: 409, error: 'order belongs to another account', status: st };
  const mapped = mapSku(o.sku, cfg); if (!mapped) return { code: 400, error: 'unknown product', status: st };
  if (st !== 'finished') return { status: st, credited: false, sku: mapped.sku };
  if (String(j.price_currency || '').toLowerCase() !== 'usd' || Math.round(Number(j.price_amount || 0) * 100) < mapped.usd) return { code: 409, error: 'amount mismatch', status: st };
  if (!(await sql('SELECT 1 FROM users WHERE id=$1', [o.uid]))[0]) return { code: 400, error: 'unknown user', status: st };
  const lk = 'nowpay:' + pid;
  if ((await sql('SELECT 1 FROM ledger WHERE key=$1', [lk]))[0]) return { status: st, credited: true, already: true, sku: mapped.sku };
  try {
    const r = await purchase(sql, o.uid, mapped, cfg, { key: lk, reason: 'nowpay', platform: 'web', environment: 'Production', test: false });
    if (r && r.code && r.code >= 400) return Object.assign({ status: st }, r);
  } catch (e) { if (!/duplicate|unique/i.test(String(e && e.message))) return { code: 500, error: 'wallet error', status: st }; }
  try { await sql("INSERT INTO events(name,user_id,props) VALUES('nowpay_purchase',$1,$2::jsonb)", [o.uid, JSON.stringify({ sku: mapped.sku, pid, cur: j.pay_currency || '', paid: j.actually_paid || null })]); } catch (_) {}
  return { status: st, credited: true, sku: mapped.sku, gems: mapped.gems };
}

module.exports = L.wrap(async (req, res) => {
  if (!L.cors(req, res, 'GET, POST, OPTIONS')) return;
  const q = req.query || {};
  const sql = await L.db(), cfg = await L.config();
  const key = process.env.NOWPAYMENTS_API_KEY || await sec(sql, 'secret_nowpay_api');

  /* ---- IPN 回调（NOWPayments 服务器调用，不带登录） ---- */
  if (q.r === 'ipn') {
    if (req.method !== 'POST') return L.send(res, 405, { error: 'POST only' });
    if (!key) return L.send(res, 503, { error: 'not configured' });
    const raw = Buffer.isBuffer(req.rawBody) ? req.rawBody.toString('utf8') : (typeof req.body === 'string' ? req.body : JSON.stringify(req.body || L.jsonBody(req) || {}));
    let body = {}; try { body = JSON.parse(raw); } catch (_) { body = L.jsonBody(req) || {}; }
    const ipn = process.env.NOWPAYMENTS_IPN_SECRET || await sec(sql, 'secret_nowpay_ipn');
    if (ipn) {
      const got = String(req.headers['x-nowpayments-sig'] || '').toLowerCase();
      const want = crypto.createHmac('sha512', ipn).update(JSON.stringify(sorted(body))).digest('hex');
      if (got.length !== want.length || !crypto.timingSafeEqual(Buffer.from(got), Buffer.from(want))) {
        try { await sql("INSERT INTO events(name,user_id,props) VALUES('nowpay_badsig',NULL,$1::jsonb)", [JSON.stringify({ pid: body.payment_id || null })]); } catch (_) {}
        return L.send(res, 400, { error: 'bad signature' });
      }
    }
    const r = await settle(sql, cfg, key, body.payment_id, null);
    /* 状态还没到 finished 也回 200，免得 NOWPayments 反复重试；真正的错误（查不到、金额不对）回 4xx/5xx 方便排查 */
    return L.send(res, r.code || 200, r);
  }

  const u = await L.needActive(req, res); if (!u) return;
  if (!key) return L.send(res, 501, { error: 'nowpayments not configured' });

  /* ---- 各币种最低付款额（美元等值）：GET /api/nowpay?r=min ，缓存 10 分钟 ---- */
  if (q.r === 'min') {
    const now = Date.now();
    if (!MIN.at || now - MIN.at > 600e3) {
      const coins = ['usdttrc20', 'usdterc20', 'usdtbsc', 'usdcsol', 'btc', 'eth', 'ltc', 'trx', 'sol', 'bnbbsc', 'doge', 'xrp'];
      const out = {};
      await Promise.all(coins.map(async c => {
        try { const r = await fetch(API + '/min-amount?currency_from=' + c + '&fiat_equivalent=usd', { headers: { 'x-api-key': key } }); const j = await r.json().catch(() => null); if (r.ok && j) out[c] = { min: Number(j.min_amount) || null, usd: Number(j.fiat_equivalent) || null, to: j.currency_to || null }; else out[c] = { error: String((j && (j.message || j.code)) || r.status).slice(0, 120) }; }
        catch (e) { out[c] = { error: 'unreachable' }; }
      }));
      MIN.at = now; MIN.data = out;
    }
    return L.send(res, 200, { at: MIN.at, coins: MIN.data });
  }

  /* ---- 付完回来主动查一次 ---- */
  if (q.r === 'check') { const r = await settle(sql, cfg, key, q.id, u.uid); return L.send(res, r.code || 200, r); }

  const b = L.jsonBody(req) || {};
  if (b.op === 'create') {
    const mapped = mapSku(b.sku, cfg); if (!mapped) return L.bad(res, 'unknown product');
    if (!(mapped.usd >= 50)) return L.bad(res, 'product has no price');
    const oid = makeOrder(key, u.uid, mapped.sku);
    const site = 'https://miru.plus';
    const body = {
      price_amount: Number((mapped.usd / 100).toFixed(2)), price_currency: 'usd', order_id: oid,
      order_description: 'MIRU ' + (mapped.gems * 100) + ' diamonds',
      ipn_callback_url: site + '/api/nowpay?r=ipn', success_url: site + '/?np=done', cancel_url: site + '/?np=cancel'
    };
    let j = null, st = 0;
    try { const r = await fetch(API + '/invoice', { method: 'POST', headers: { 'x-api-key': key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); st = r.status; j = await r.json().catch(() => null); }
    catch (e) { return L.send(res, 502, { error: 'nowpayments unreachable' }); }
    if (!j || !j.invoice_url) return L.send(res, 502, { error: 'nowpayments create failed', detail: String((j && (j.message || j.code)) || st).slice(0, 240) });
    try { await sql("INSERT INTO events(name,user_id,props) VALUES('nowpay_create',$1,$2::jsonb)", [u.uid, JSON.stringify({ sku: mapped.sku, invoice: j.id || null })]); } catch (_) {}
    return L.send(res, 200, { url: j.invoice_url, invoice: j.id || null, order_id: oid });
  }
  return L.bad(res, 'unknown op');
});
module.exports.settle = settle;
module.exports._order = { makeOrder, readOrder };
