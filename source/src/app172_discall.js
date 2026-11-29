/* ===== app172 · 2026-11-29 发现页：所有上线的剧都能找到 =====
   老板反馈：发现页不是所有的剧都展示出来了。
   原因：发现页只有「MIRU 新剧」（最新 6 部）+ 按标签分的几排（只收 art/official/discover.json 里打过标签的剧）。
   后台新上线、还没进 discover.json 的剧（这次查到 13 部，比如《复仇的新娘》《余烬之吻》《假恋爱三十天》）哪一排都不在。
   现在在分类排后面加一排「全部作品」：所有上线的剧都在里面（按恋爱类型筛选；App 里照旧不显示成人作品），新的在前。 */
(function () {
  "use strict";
  if (typeof discMain !== "function" || typeof off94RCard !== "function") return;
  const z = () => (typeof CL === "function" ? CL() === "zh" : true);
  /* 2026-11-29 补：「全部作品」不受先导页「不喜欢的元素」影响（以前选了「不喜欢：保护欲」会少掉 12 部），只按恋爱类型筛 */
  const fit = w => {
    try {
      if (typeof orOK !== "function") return !S.or || S.or === "all" || (w.orient || "bg") === S.or;
      if (typeof prefExcluded !== "function") return orOK(w);
      const pe = prefExcluded; prefExcluded = () => false;
      try { return orOK(w); } finally { prefExcluded = pe; }
    } catch (_) { return true; }
  };
  const dm = discMain;
  discMain = function () {
    let h = dm.apply(this, arguments);
    try {
      const L = ((typeof OFFF94 !== "undefined" && OFFF94.list) || []).filter(fit);
      if (L.length < 2 || h.indexOf("s172all") >= 0) return h;
      const ws = L.slice().sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")));
      const sh = '<div class="shelf off94s s172all"><div class="shd"><h3>📚 ' + (z() ? "全部作品" : "All stories") + ' <small style="opacity:.6;font-weight:500">' + ws.length + '</small></h3></div><div class="rail2">' +
        ws.map(w => off94RCard(w).replace(/<span class="rbadge">[^<]*<\/span>/, "")).join("") + "</div></div>";
      const tpl = document.createElement("template"); tpl.innerHTML = h;
      const shelves = tpl.content.querySelectorAll(".shelf.off94s");
      if (shelves.length) { shelves[shelves.length - 1].insertAdjacentHTML("afterend", sh); h = tpl.innerHTML; }
      else h = sh + h;
    } catch (_) {}
    return h;
  };
  window.__disc172 = 1;
})();

/* ===== 2026-11-29 发现页顶部横幅文案 =====
   老板反馈：发现页写着「67 个免费 AI 回合等你使用」，不对。
   原因：横幅用的是 unitsLeft() = 免费回合 + 花钻石买的回合 + 旧会员回合，全算成「免费」。11-28 起免费只有 10 句（app164）。
   现在：还有免费的 → 「还有 N 句免费聊天」；免费用完但有买的回合 → 「剩余 N 个 AI 回合」（不再说免费）；都用完 → 「免费 10 句已用完 · 用钻石购买 AI 回合」。 */
(function () {
  "use strict";
  if (typeof t !== "function" || typeof uState !== "function") return;
  const LI = () => { try { return { zh: 0, en: 1, ja: 2, ko: 3, es: 4 }[CL()] ?? 1; } catch (_) { return 1; } };
  const t0 = t;
  t = function (k, v) {
    if (k === "dc.bannerH") {
      try {
        const u = uState(), fr = Number(u.trial) || 0, paid = (Number(u.pack) || 0) + (Number(u.pl) || 0), i = LI();
        if (fr > 0) return ["还有 " + fr + " 句免费聊天", fr + " free messages left", "無料チャットあと " + fr + " 回", "무료 채팅 " + fr + "회 남음", "Te quedan " + fr + " mensajes gratis"][i];
        if (paid > 0) return ["剩余 " + paid + " 个 AI 回合", paid + " AI turns left", "AI ターン残り " + paid, "AI 턴 " + paid + "회 남음", "Te quedan " + paid + " turnos de IA"][i];
        return ["免费 10 句已用完 · 用钻石购买 AI 回合", "Free messages used · get AI turns with gems", "無料チャットは使い切りました · ダイヤで AI ターンを購入", "무료 채팅을 모두 사용했어요 · 다이아로 AI 턴 구매", "Mensajes gratis agotados · consigue turnos con gemas"][i];
      } catch (_) {}
    }
    return t0.apply(this, arguments);
  };
})();

/* ===== 2026-11-29 发现页两处修正 =====
   ① 老板截图：「创作者专区」跑到了底部导航栏下面。原因：app144 挂载时如果发现页的滚动区还没渲染出来，就退而挂到 #s-main 上，
      之后的「挪到最后」把它放到了导航栏后面。现在：它只能待在发现页滚动区里；不在里面就挪进去，没有滚动区就先拿掉（下次进发现页会重新挂）。
      另外：目前还没有任何创作者作品时，整块不显示（以前会显示一块「这一类还没有作品」的空栏）。
   ② 服务器列表上限放开以后，最早的三部（10-26 上线）因为排在列表最前面，被「MIRU 新剧」当成了最新。现在官方剧列表统一按上线时间从新到旧排。 */
(function () {
  "use strict";
  if (typeof off94Feed === "function") {
    const F0 = off94Feed;
    off94Feed = async function () {
      const L = await F0.apply(this, arguments);
      try { if (Array.isArray(L)) L.sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || ""))); } catch (_) {}
      return L;
    };
  }
  let busy = false;
  const fix = () => {
    if (busy) return; busy = true;
    try {
      document.querySelectorAll(".cz207").forEach(z => {
        const sc = document.querySelector("#s-main .scroll");
        if (!z.parentElement || !z.parentElement.classList.contains("scroll")) {
          if (sc && !sc.querySelector(".cz207")) sc.appendChild(z); else { z.remove(); return; }
        }
        const firstOn = z.querySelector(".cz-chips button:first-child.on");
        const empty = !z.querySelector(".cz-feat") && z.querySelector(".cz-row .cz-empty") && firstOn && !/加载|載入|Loading/.test(z.querySelector(".cz-row .cz-empty").textContent);
        z.style.display = empty ? "none" : "";
      });
    } catch (_) {}
    busy = false;
  };
  const go = () => { const m = document.getElementById("s-main"); if (!m) return setTimeout(go, 500); new MutationObserver(fix).observe(m, { childList: true, subtree: true }); fix(); };
  go();
})();

/* ===== 2026-11-29 网页版「Continue with Google」点了没反应 =====
   原因：谷歌官方按钮要等登录配置（client id）拿到后才盖到我们的按钮上。如果打开登录页那一刻配置没取到（网络抖动、服务器刚好在重启），
   官方按钮就一直没盖上，下面露出来的是我们自己的按钮——而我们的按钮在「弹窗模式」下点了什么都不做。
   现在：① 没盖上就每 0.8 秒重试，最多 8 次；② 用户点到我们自己的按钮时，当场把官方按钮装上并弹出谷歌账号选择（One Tap），同时提示「再点一次」。 */
(function () {
  "use strict";
  if (typeof au70MountGoogle !== "function" || typeof au70Prov !== "function") return;
  const M0 = au70MountGoogle;
  const redirect = p => { try { return typeof au70GoogleRedirect === "function" && au70GoogleRedirect(p); } catch (_) { return false; } };
  au70MountGoogle = async function (id) {
    for (let i = 0; i < 8; i++) {
      try { await M0.call(this, id); } catch (_) {}
      const s = document.getElementById(id);
      if (!s || s.classList.contains("on")) return;
      try { const p = await au70Prov(); if (p && p.google && redirect(p)) return; } catch (_) {}
      await new Promise(z => setTimeout(z, 800));
    }
  };
  const tip = () => { try { const l = CL(); return { zh: "Google 登录已就绪，请再点一次", en: "Google sign-in is ready — tap it again", ja: "Google ログインの準備ができました。もう一度タップしてください", ko: "Google 로그인이 준비됐어요. 한 번 더 눌러 주세요", es: "El acceso con Google está listo; tócalo otra vez" }[l] || "Google sign-in is ready — tap it again"; } catch (_) { return "Google sign-in is ready — tap it again"; } };
  document.addEventListener("click", async e => {
    const b = e.target.closest && e.target.closest(".au70google"); if (!b) return;
    const slot = b.parentElement && b.parentElement.querySelector(".au70gslot");
    if (!slot || !slot.id || slot.classList.contains("on")) return;
    let p; try { p = await au70Prov(); } catch (_) { return; }
    if (!p || !p.google || redirect(p)) return;
    try { await M0(slot.id); } catch (_) {}
    if (slot.classList.contains("on")) { try { google.accounts.id.prompt(); } catch (_) {} try { toast(tip()); } catch (_) {} }
  }, true);
})();

/* ===== 2026-11-29 退出登录后也走开屏引导 =====
   老板：退出账号后没有开屏引导了，只有新注册的账号才有。
   原因：引导（app165）只看 S.ob（这台设备有没有走过新手流程），退出登录不会清掉它，所以退出后直接落到登录页。
   现在：没登录、也没选「先逛逛」时，先走一遍引导（起名 → 选口味 → 选剧 → 登录），引导页上也有「我已经有账号」直接登录。
   登录成功或选了先逛逛后，自动恢复「走过引导」的标记，老用户其他地方不受影响。?ob3=0 关掉新流程时也不走这里。 */
(function () {
  "use strict";
  if (typeof startApp !== "function" || typeof renderOB !== "function" || typeof au70Loggedin !== "function") return;
  const off = () => { try { return localStorage.getItem("miru_ob3_off") === "1"; } catch (_) { return false; } };
  const S0 = startApp;
  startApp = function () {
    try {
      const out = !au70Loggedin() && !S.authChoice;
      if (out && !off()) {
        if (document.querySelector(".ob3")) return;                 /* 引导正在显示，别被登录页盖掉 */
        if (S.reob && S.ob3 && S.ob3.at) return S0.apply(this, arguments);   /* 引导走完了，到登录这一步 */
        if (!S.reob || S.ob) { S.reob = 1; S.ob = false; delete S.ob3; try { save(); } catch (_) {} }
        renderOB(); return;
      }
      if (!out && S.reob) { S.ob = true; delete S.reob; try { save(); } catch (_) {} }
    } catch (e) { try { console.warn("[reob]", e); } catch (_) {} }
    return S0.apply(this, arguments);
  };
})();

/* ===== 2026-11-30 首页「创作者」标签放到最后 + 说明；给专业版剧本工具开放曲库 =====
   老板：①「创作者」放在整排标签的最后面；② 下面加一行灰色小字，说明作品达到要求会进其他推荐标签，没达到的先放在这里。
   达标口径和后台「创作者作品评审」一致（api/works.js）：剧本检查通过、素材和小游戏配齐、播放和点赞达标。
   ③ 专业版剧本工具（web/src/Pro.jsx「⑥ 音乐」）要读 App 自带的 100 首曲库：这里把曲库清单挂到 window.MIRU_BGM_LIB。 */
(function () {
  "use strict";
  try { if (typeof BGM100 !== "undefined") window.MIRU_BGM_LIB = BGM100.map(m => ({ id: m.id, zh: m.zh, en: m.en, kw: m.kw })); } catch (_) {}
  try {
    if (typeof FEED_TABS !== "undefined") { const i = FEED_TABS.findIndex(x => x[0] === "creator"); if (i >= 0 && i !== FEED_TABS.length - 1) FEED_TABS.push(FEED_TABS.splice(i, 1)[0]); }
  } catch (_) {}
  const LI = () => { try { return { zh: 0, en: 1, ja: 2, ko: 3, es: 4 }[CL()] ?? 1; } catch (_) { return 1; } };
  const TXT = ["作品达到推荐要求（剧本检查通过、素材和小游戏配齐、播放和点赞达标）后，会出现在其他推荐标签里；还没达到的先展示在这里。",
    "Stories that meet the recommendation bar (script check passed, art and mini-games complete, enough plays and likes) also appear under the other tabs. The rest are shown here first.",
    "おすすめ基準（脚本チェック合格、素材とミニゲームが揃っている、再生数といいねが基準以上）を満たした作品は、ほかのタブにも表示されます。まだの作品はまずここに並びます。",
    "추천 기준(대본 검사 통과, 이미지·미니게임 완비, 재생 수와 좋아요 충족)을 채운 작품은 다른 탭에도 노출됩니다. 아직인 작품은 먼저 여기에 표시됩니다.",
    "Las historias que cumplen los requisitos de recomendación (guion aprobado, arte y minijuegos completos, suficientes reproducciones y me gusta) también aparecen en las otras pestañas. Las demás se muestran primero aquí."];
  const hint = () => {
    try {
      /* 标签栏已经画出来的话，把「创作者」按钮挪到最后一个标签后面 */
      const bar = document.querySelector("#ftabsc"), b = bar && bar.querySelector('[data-ftab="creator"]');
      if (b) { const all = bar.querySelectorAll("[data-ftab]"), last = all[all.length - 1]; if (last && last !== b) last.insertAdjacentElement("afterend", b); }
      document.querySelectorAll(".cr8 .cr8-chips").forEach(c => {
        if (c.parentElement.querySelector(".cr8-hint")) return;
        const p = document.createElement("p"); p.className = "cr8-hint"; p.textContent = TXT[LI()];
        p.style.cssText = "margin:2px 0 10px;font-size:12px;line-height:1.6;color:var(--faint,rgba(255,255,255,.45))";
        c.insertAdjacentElement("beforebegin", p);
      });
    } catch (_) {}
  };
  const go = () => { const m = document.getElementById("s-main"); if (!m) return setTimeout(go, 500); let t = 0; new MutationObserver(() => { clearTimeout(t); t = setTimeout(hint, 60); }).observe(m, { childList: true, subtree: true }); hint(); };
  go();
})();
