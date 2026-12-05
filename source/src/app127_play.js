/* ================= 安卓 App（Google Play）专用：Play 内购 + 隐藏成人作品（2026-11-05）=================
   安卓 App 是一个「可信网页壳」（TWA）：打开的就是线上的 miru.plus，所以网站一更新，App 里也就是新版（自动更新）。
   App 启动地址带 ?src=twa（见 android/ 工程），这里认出来后：
     1 · 充值：点钻石包 → 走 Google Play 结算（Digital Goods API + Payment Request），付完把 purchaseToken 交给
         /api/wallet {op:'play'}，服务器向 Google 验单、发钻、消耗；余额以服务器为准。网页版不受影响。
     2 · 成人作品：Google Play 不允许露骨内容 —— App 里作品列表把 adult 的作品过滤掉（网页版照常）。
   商品 ID（Play Console 里要建同名的「一次性商品 · 消耗型」）：gems_5 / gems_16 / gems_28 / gems_60 / gems_125 / gems_330 / gems_700 */
(function () {
  "use strict";
  if (window.MIRU_NATIVE && window.MIRU_NATIVE.platform === "ios") return;
  const PLAY_METHOD = "https://play.google.com/billing";
  const zh = () => (typeof CL === "function" ? CL() === "zh" : true);
  let twa = false;
  try {
    const q = new URLSearchParams(location.search);
    if (q.get("src") === "twa" || String(document.referrer || "").indexOf("android-app://") === 0) localStorage.setItem("miru_twa", "1");
    /* 2026-12-05 老板手机网页版点钻石包却跳 Google Play：TWA 和手机 Chrome 共用同一份 localStorage，
       在 App 里打开过一次，浏览器里的网页就一直被当成 App。⇒「在 App 里」只看这一次打开：
       启动网址带 src=twa / av= / st=、来源是 android-app://、或者是 App 窗口（standalone / WebView）才算；
       普通浏览器标签页把旧标记清掉，充值走网页版（Stripe 等）。 */
    const launch = q.get("src") === "twa" || q.has("av") || q.has("st") || String(document.referrer || "").indexOf("android-app://") === 0;
    if (launch) sessionStorage.setItem("miru_inapp", "1");
    const appWin = (window.matchMedia && (matchMedia("(display-mode: standalone)").matches || matchMedia("(display-mode: fullscreen)").matches)) || /; wv\)/.test(navigator.userAgent || "");
    if (!launch && !appWin && sessionStorage.getItem("miru_inapp") !== "1") { ["miru_twa", "miru_twa189", "miru_store"].forEach(k => localStorage.removeItem(k)); }
    twa = localStorage.getItem("miru_twa") === "1";
  } catch (e) { console.warn("[play] detect", e); }
  window.MIRU_TWA = twa;
  /* 2026-11-28 渠道：App 启动地址带 st=play / st=aptoide（见 android 工程 MiruLauncher）。
     Aptoide 渠道包（Aptoide、APKPure 等商店安装的）充值必须走 Aptoide 结算：点钻石包跳 miru-pay://aptoide，由原生页面付款，
     服务器按订单里的用户发钻；回到网页时重新拉一次余额。 */
  let store = "play";
  try { const q2 = new URLSearchParams(location.search).get("st"); if (q2 === "play" || q2 === "aptoide" || q2 === "web") localStorage.setItem("miru_store", q2); store = localStorage.getItem("miru_store") || "play"; } catch (e) { console.debug("[play] store", e); }
  window.MIRU_STORE = store;
  if (!twa) return;
  document.documentElement.classList.add("twa127");

  /* ---------- 2 · 作品列表里去掉成人作品 ---------- */
  const _fetch = window.fetch;
  window.fetch = async function (input, init) {
    const res = await _fetch.apply(this, arguments);
    /* 2026-11-29 老板要求成人向作品也全部展示：只有 Google Play 渠道包（st=play）因为 Play 政策继续隐藏；Aptoide / Uptodown 渠道包和网页版全部显示。 */
    if (store !== "play") return res;
    try {
      const u = String((input && input.url) || input || "");
      if (u.indexOf("/api/works") < 0 || /[?&]id=/.test(u) || !res.ok) return res;
      const j = await res.clone().json();
      const strip = a => Array.isArray(a) ? a.filter(w => !(w && (w.adult === true || (w.meta && w.meta.adult === true)))) : a;
      let changed = false;
      if (Array.isArray(j)) { const k = strip(j); changed = k.length !== j.length; if (changed) return new Response(JSON.stringify(k), { status: res.status, headers: res.headers }); }
      ["rows", "works", "items"].forEach(key => { if (Array.isArray(j[key])) { const k = strip(j[key]); if (k.length !== j[key].length) { j[key] = k; changed = true; } } });
      return changed ? new Response(JSON.stringify(j), { status: res.status, headers: res.headers }) : res;
    } catch (e) { return res; }
  };

  /* 2026-11-29 Uptodown 等第三方商店装的包（st=web）：没有 Google Play 结算，也不强制商店结算 → 充值直接用网页版（Xsolla），这里不接管。 */
  if (store === "web") return;

  /* ---------- 1 · Play 内购 ---------- */
  let svc = null, prices = {};
  async function service() {
    if (svc) return svc;
    if (!("getDigitalGoodsService" in window)) throw new Error("no-dgs");
    svc = await window.getDigitalGoodsService(PLAY_METHOD);
    if (!svc) throw new Error("no-dgs");
    return svc;
  }
  const SKUS = ["gems_5", "gems_16", "gems_28", "gems_60", "gems_125", "gems_330", "gems_700"];
  async function loadPrices() {
    try {
      const s = await service(); const d = await s.getDetails(SKUS);
      (d || []).forEach(x => { const p = x.price || {}; try { prices[x.itemId] = new Intl.NumberFormat(undefined, { style: "currency", currency: p.currency }).format(+p.value); } catch (_) { prices[x.itemId] = p.currency + " " + p.value; } });
      showPrices();
    } catch (e) { console.warn("[play] prices", e); }
  }
  function showPrices() {
    document.querySelectorAll(".packs84 [data-buy]").forEach(b => { const p = prices["gems_" + b.dataset.buy]; const sp = b.querySelector("span"); if (p && sp) sp.textContent = p; });
  }
  new MutationObserver(() => { if (document.querySelector(".packs84 [data-buy]")) showPrices(); }).observe(document.body, { childList: true, subtree: true });
  if (store !== "aptoide") setTimeout(loadPrices, 1500);

  let busy = false;
  let aptPend = 0;
  function aptoideBuy(sku) {
    const c = typeof cloudInfo === "function" ? cloudInfo() : (S.cloud || {});
    if (!c || !c.uid) { toast(zh() ? "請先登入再儲值" : "Please sign in to top up"); return; }
    try { if (typeof track === "function") track("aptoide_start", { sku: sku }); } catch (e0) { console.debug("[play]", e0); }
    aptPend = Date.now();
    location.href = "miru-pay://aptoide?sku=" + encodeURIComponent(sku) + "&u=" + encodeURIComponent(c.uid);
  }
  document.addEventListener("visibilitychange", async function () {
    if (document.visibilityState !== "visible" || !aptPend || Date.now() - aptPend < 1500) return;
    const t0 = aptPend; aptPend = 0;
    for (let i = 0; i < 6; i++) {
      await new Promise(r => setTimeout(r, i ? 2500 : 600));
      try {
        const r = await capi("/wallet"); if (!r || !r.ok || typeof r.j.gems !== "number") continue;
        if (r.j.gems !== S.keys) { S.keys = r.j.gems; S.firstBuy = true; if (typeof save === "function") save(); if (typeof keysChip === "function") keysChip(); if (typeof closeSheet === "function") closeSheet(); if (typeof refreshAfterPay === "function") refreshAfterPay(); return; }
      } catch (_) {}
      if (Date.now() - t0 > 120000) return;
    }
  });
  async function buy(sku) {
    if (store === "aptoide") return aptoideBuy(sku);
    /* 2026-12-04 用户视频：App 里点钻石包完全没反应。⇒ 一点就先提示「正在打开 Google Play 付款…」；上一笔还没结束时也明确说出来；
       Google 的付款窗口 25 秒都没弹出来 → 结束这次并说明原因（不再静悄悄地卡 90 秒）。 */
    if (busy) { toast(zh() ? "上一笔付款还在进行中，请稍等几秒" : "A payment is already in progress — please wait a moment"); return; }
    busy = true;
    toast(zh() ? "正在打开 Google Play 付款…" : "Opening Google Play checkout…");
    /* 2026-11-28 有用户反馈「点充值没反应」：以前失败原因只写在浏览器控制台，后台看不到。
       现在每次点击、每次失败都记一条事件（play_start / play_fail，带错误名和说明，不含任何付款信息），方便定位；
       另外 90 秒后自动解除「正在付款」状态，避免 Google 的付款窗口卡住后再点就没反应。 */
    const lock = setTimeout(() => { busy = false; }, 90000);
    try { if (typeof track === "function") track("play_start", { sku: sku, dgs: "getDigitalGoodsService" in window, pr: "PaymentRequest" in window }); } catch (e0) { console.debug("[play]", e0); }
    try {
      await service();
      const req = new PaymentRequest([{ supportedMethods: PLAY_METHOD, data: { sku: sku } }], { total: { label: "Total", amount: { currency: "USD", value: "0" } } });
      /* 付款窗口弹出时页面会失去焦点 / 被遮住 —— 以此判断「已经打开」，打开了就不计时（玩家慢慢付也没关系） */
      let opened = false; const seen = () => { if (document.hidden || !document.hasFocus()) opened = true; };
      window.addEventListener("blur", seen); document.addEventListener("visibilitychange", seen);
      let resp;
      try { resp = await Promise.race([req.show(), new Promise((_, rej) => { const chk = () => { if (opened) return; if (Date.now() - t0 > 25000) { try { req.abort(); } catch (_) {} rej(new Error("show-timeout")); } else setTimeout(chk, 1000); }; const t0 = Date.now(); setTimeout(chk, 1000); })]); }
      finally { window.removeEventListener("blur", seen); document.removeEventListener("visibilitychange", seen); }
      const token = resp && resp.details && resp.details.purchaseToken;
      if (!token) { await resp.complete("fail"); throw new Error("no-token"); }
      const r = await capi("/wallet", { json: { op: "play", sku: sku, token: token } });
      await resp.complete(r.ok ? "success" : "fail");
      if (!r.ok) {
        /* 没验上的单留给下次打开时补发（Google 那边不会丢，只要没消耗就还在） */
        keepPending(sku, token);
        toast(zh() ? "付款已收到，到账确认中，稍后会自动补上" : "Payment received — confirming, your diamonds will arrive shortly");
        return;
      }
      if (typeof r.j.gems === "number") { S.keys = r.j.gems; S.firstBuy = true; if (typeof save === "function") save(); if (typeof keysChip === "function") keysChip(); }
      if (typeof closeSheet === "function") closeSheet();
      toast((zh() ? "充值成功，现在有 💎 " : "Top-up done — you now have 💎 ") + (typeof r.j.gems === "number" ? r.j.gems : S.keys));
      try { if (typeof track === "function") track("play_purchase", { sku: sku, test: !!r.j.test }); } catch (e2) { console.debug("[play]", e2); }
      if (typeof refreshAfterPay === "function") refreshAfterPay();
    } catch (e) {
      const m = String((e && e.name) || "") + " " + String((e && e.message) || e);
      try { if (typeof track === "function") track("play_fail", { sku: sku, m: m.slice(0, 180), dgs: "getDigitalGoodsService" in window }); } catch (e0) { console.debug("[play]", e0); }
      /* 2026-12-04 用户视频：点了礼包，Google 付款页一闪就没了（RESULT_CANCELED），弹窗还挡着回不去。
         ⇒ 收起充值弹窗回到原来的页面；Google 自己关掉付款页时说清楚可能的原因（不是玩家点的取消）。 */
      if (/RESULT_CANCELED/.test(m)) { try { if (typeof closeSheet === "function") closeSheet(); } catch (_) {} toast(zh() ? "Google Play 没有完成这笔付款，没有扣费。请确认手机上的 Play 商店已登录、付款方式可用，稍后再试" : "Google Play didn't complete the payment — you weren't charged. Check that the Play Store is signed in with a working payment method, then try again", 6000); }
      else if (/AbortError|cancel/i.test(m)) { /* 玩家自己取消，或 Google 的付款窗口被关掉 */ try { if (typeof closeSheet === "function") closeSheet(); } catch (_) {} toast(zh() ? "付款已取消，没有扣费" : "Payment cancelled — you weren't charged"); }
      else if (/show-timeout/.test(m)) toast(zh() ? "Google Play 付款窗口没有打开。请确认 App 是从 Google Play 商店安装的、Play 商店已登录，然后重新打开 App 再试" : "Google Play checkout didn't open. Make sure the app was installed from Google Play and you're signed in to the Play Store, then reopen the app and try again", 6000);
      else if (/no-dgs/.test(m)) toast(zh() ? "请从 Google Play 安装的 MIRU App 里充值" : "Please top up in the MIRU app installed from Google Play");
      else { console.warn("[play] buy", e); toast(zh() ? "这次没有付款成功，没有扣费。请确认手机上的 Google Play 商店已登录、可以正常付款后再试" : "The purchase didn't go through — you weren't charged. Check that Google Play is signed in and can take payments, then try again"); }
    } finally { clearTimeout(lock); busy = false; }
  }
  function keepPending(sku, token) { try { const a = JSON.parse(localStorage.getItem("miru_play_pending") || "[]"); a.push({ sku: sku, token: token, at: Date.now() }); localStorage.setItem("miru_play_pending", JSON.stringify(a.slice(-10))); } catch (e) { console.warn("[play] keep", e); } }
  /* 打开 App 时：把上次没确认的单再交一次；以及 Google 那边「已付款但没消耗」的单（比如付款时断网） */
  async function restore() {
    let list = [];
    try { list = JSON.parse(localStorage.getItem("miru_play_pending") || "[]"); } catch (e2) { console.debug("[play]", e2); }
    try { const s = await service(); const ps = await s.listPurchases(); (ps || []).forEach(p => { if (!list.some(x => x.token === p.purchaseToken)) list.push({ sku: p.itemId, token: p.purchaseToken }); }); } catch (e) { console.warn("[play] list", e); }
    if (!list.length) return;
    const left = [];
    for (const x of list) {
      try { const r = await capi("/wallet", { json: { op: "play", sku: x.sku, token: x.token } }); if (r.ok) { if (typeof r.j.gems === "number") { S.keys = r.j.gems; if (typeof save === "function") save(); } } else if (r.status >= 500) left.push(x); }
      catch (_) { left.push(x); }
    }
    try { localStorage.setItem("miru_play_pending", JSON.stringify(left)); } catch (e2) { console.debug("[play]", e2); }
    if (typeof keysChip === "function") keysChip();
  }
  if (store !== "aptoide") setTimeout(restore, 4000);

  /* 抢在网页版充值逻辑之前：App 里点钻石包一律走 Google Play */
  /* 挂在 window 的捕获阶段：比 document 上的网页版充值处理（app84 / app68）更早，拦下来就不会在本机白送钻石 */
  window.addEventListener("click", function (e) {
    const x = e.target && e.target.closest && e.target.closest(".packs84 [data-buy],.packs [data-buy]"); if (!x) return;
    e.preventDefault(); e.stopImmediatePropagation();
    buy("gems_" + x.dataset.buy);
  }, true);

  try { const st = document.createElement("style"); st.textContent = ".twa127 [data-ccexp]{display:none!important}"; document.head.appendChild(st); } catch (e2) { console.debug("[play]", e2); }
  window.__play = () => ({ twa: twa, store: store, prices: prices, hasDGS: "getDigitalGoodsService" in window });
})();
