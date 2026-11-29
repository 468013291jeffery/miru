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


/* ===== 2026-11-30 「创作」「我的」两页整理 =====
   老板：这两页逻辑有点乱；相册可以不要；有些可以折叠；做好看一点。
   「我的」：去掉相册（照片还在，只是这里不再展示）；账号操作（改密码 / 登出 / 删除）收进「管理」；角色音色、我的声音、安全与举报默认折叠，点标题展开；
            顺序：账号 → 钻石 → 推广 →【故事与关系】我的故事 / 身份 / 情侣房 / 恋爱人格 →【偏好与设置】口味 / 尺度 / 音色 / 我的声音 / 安全。
   「创作」：创作中心 → 本周创作主题 → 我的作品 →【更多玩法】拍贴机、创建世界并排两格。只动排版和显示，功能和点击都是原来的。 */
(function () {
  "use strict";
  const LI = () => { try { return { zh: 0, en: 1, ja: 2, ko: 3, es: 4 }[CL()] ?? 1; } catch (_) { return 1; } };
  const T = a => a[LI()] || a[1];
  const TX = {
    story: ["故事与关系", "Stories & relationships", "ストーリーと関係", "스토리와 관계", "Historias y relaciones"],
    pref: ["偏好与设置", "Preferences & settings", "好みと設定", "취향과 설정", "Preferencias y ajustes"],
    more: ["更多玩法", "More to try", "ほかの遊び方", "다른 즐길 거리", "Más para probar"],
    manage: ["管理", "Manage", "管理", "관리", "Gestionar"],
    open: ["展开", "Show", "開く", "펼치기", "Ver"], close: ["收起", "Hide", "閉じる", "접기", "Ocultar"],
    empty: ["还没有作品。点上面的「创作中心」，写你的第一部剧。", "No stories yet. Tap Creation Hub above to write your first one.", "まだ作品がありません。上の「創作センター」から最初の一本を書きましょう。", "아직 작품이 없어요. 위의 '창작 센터'에서 첫 작품을 써 보세요.", "Aún no tienes historias. Toca el Centro de creación para escribir la primera."]
  };
  try {
    const st = document.createElement("style");
    st.textContent = [
      ".me12 .me-album{display:none!important}",
      ".me12 .pr167card{order:2!important}.me12 .lp96me{order:5!important}",
      ".lab172{font-size:12px;letter-spacing:.14em;color:var(--faint,rgba(255,255,255,.5));font-weight:700;margin:10px 2px -2px}",
      ".me12 .fold172>.eyebrow{cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:10px}",
      ".me12 .fold172>.eyebrow::after{content:attr(data-more);font-size:12px;letter-spacing:0;font-weight:500;color:var(--gold,#F0B77E);text-transform:none;flex:none}",
      ".me12 .fold172:not(.open)>:not(.eyebrow){display:none!important}",
      ".me12 .acct68:not(.open) .au70acts{display:none!important}",
      ".me12 .acct68>.row{align-items:center}",
      ".acc172{flex:none;border:1px solid var(--line,rgba(255,255,255,.14));background:transparent;color:var(--dim,rgba(255,255,255,.7));border-radius:99px;padding:6px 12px;font-size:12.5px;font-family:inherit;cursor:pointer}",
      ".cre172>*{order:4}.cre172>.crhub{order:1}.cre172>[data-cretopic]{order:2}.cre172>.sec{order:3}.cre172>.lab172{order:8}.cre172>.more172{order:9}",
      ".more172{display:grid;grid-template-columns:1fr 1fr;gap:10px}",
      ".more172>button{display:flex!important;flex-direction:column!important;align-items:flex-start!important;justify-content:flex-start;gap:8px;text-align:left;height:100%;margin:0!important;padding:14px!important}",
      ".more172>button>span:last-child:not(.grow){display:none}",
      ".more172>button>span:first-child{font-size:24px;width:auto;height:auto;background:none!important;line-height:1}",
      ".more172>button b{display:block;font-size:15px}.more172>button .grow span,.more172>button p{display:block;font-size:12px;line-height:1.5;margin-top:3px;opacity:.7}"
    ].join("");
    document.head.appendChild(st);
  } catch (_) {}
  const opened = {};
  const lab = (txt, order) => { const d = document.createElement("div"); d.className = "lab172"; d.textContent = txt; if (order != null) d.style.order = order; return d; };
  function fixMe() {
    const m = document.querySelector("#s-main .me12"); if (!m) return;
    if (!m.querySelector(":scope>.lab172")) { m.insertAdjacentElement("afterbegin", lab(T(TX.pref), 8)); m.insertAdjacentElement("afterbegin", lab(T(TX.story), 3)); }
    [".me-voice", ".me-myv", ".me95"].forEach(sel => {
      const c = m.querySelector(":scope>" + sel), e = c && c.querySelector(":scope>.eyebrow"); if (!c || !e) return;
      if (!c.classList.contains("fold172")) c.classList.add("fold172");
      c.classList.toggle("open", !!opened[sel]); c.dataset.f172 = sel;
      const want = T(opened[sel] ? TX.close : TX.open) + (opened[sel] ? " ▴" : " ▾"); if (e.dataset.more !== want) e.dataset.more = want;
    });
    const a = m.querySelector(":scope>.acct68"), row = a && a.querySelector(":scope>.row");
    if (a && row && a.querySelector(".au70acts")) {
      a.classList.toggle("open", !!opened.acct);
      let b = row.querySelector(".acc172"); if (!b) { b = document.createElement("button"); b.type = "button"; b.className = "acc172"; row.appendChild(b); }
      const want = T(TX.manage) + (opened.acct ? " ▴" : " ▾"); if (b.textContent !== want) b.textContent = want;
    }
  }
  function fixCreate() {
    const hub = document.querySelector("#s-main .scroll>.crhub"); if (!hub) return; const v = hub.parentElement;
    if (!v.classList.contains("cre172")) v.classList.add("cre172");
    const booth = v.querySelector(":scope>[data-booth]"), world = v.querySelector(':scope>[data-cre="group"]');
    if (booth || world) {
      let g = v.querySelector(":scope>.more172"); if (!g) { g = document.createElement("div"); g.className = "more172"; v.appendChild(g); v.insertBefore(lab(T(TX.more)), g); }
      if (booth) g.appendChild(booth); if (world) g.appendChild(world);
    }
    const e = v.querySelector(":scope>p.empty"); if (e && !e.dataset.t172) { e.dataset.t172 = 1; e.textContent = T(TX.empty); }
  }
  document.addEventListener("click", ev => {
    const t = ev.target; if (!t.closest) return;
    const b = t.closest(".acc172"); if (b) { ev.preventDefault(); ev.stopPropagation(); opened.acct = !opened.acct; fixMe(); return; }
    const e = t.closest(".me12 .fold172>.eyebrow"); if (e) { const k = e.parentElement.dataset.f172; opened[k] = !opened[k]; fixMe(); }
  }, true);
  const run = () => { try { fixMe(); fixCreate(); } catch (_) {} };
  const go = () => { const m = document.getElementById("s-main"); if (!m) return setTimeout(go, 500); let t = 0; new MutationObserver(() => { clearTimeout(t); t = setTimeout(run, 40); }).observe(m, { childList: true, subtree: true }); run(); };
  go();
})();


/* ===== 2026-11-30 本周创作主题真正按周轮换 + 账号已删除时不再「假登录」 =====
   ① 老板：本周主题是死的。原来用「本周一日期的哈希 % 12」选主题，相邻几周常常撞到同一个（老板看到的一直是 #身份互换）。
      现在按「从 2026-01-05 起第几周」顺序轮换，每周一 0 点必换；卡片上写出本周日期和下周主题。主题从 12 个扩到 24 个。
      原文案「带主题标签的作品本周会被优先推上发现页」没有对应的推荐逻辑，改成如实的说明。
   ② 服务器回「account deleted」（这个账号已在别处删除）时，本地还显示已登录，导致推广、钱包、作品等全部「拿不到数据」。
      现在遇到这个回应就清掉本地登录、回到登录页，并提示原因。 */
(function () {
  "use strict";
  const LI = () => { try { return { zh: 0, en: 1, ja: 2, ko: 3, es: 4 }[CL()] ?? 1; } catch (_) { return 1; } };
  const ZH = () => LI() === 0;
  try {
    if (typeof CRE_TOPICS !== "undefined" && Array.isArray(CRE_TOPICS)) {
      [["契约婚姻", "Contract Marriage"], ["青梅竹马", "Childhood Friends"], ["保镖与我", "My Bodyguard"], ["禁忌师生", "Forbidden Mentor"], ["吸血鬼之夜", "Vampire Night"], ["末日避难所", "Last Shelter"],
       ["时间循环", "Time Loop"], ["偶像秘恋", "Secret Idol Romance"], ["王室联姻", "Royal Match"], ["黑帮软肋", "The Mafia's Weakness"], ["重生复仇", "Second Life Revenge"], ["圣诞奇遇", "Christmas Miracle"]]
        .forEach(t => { if (!CRE_TOPICS.some(x => x[0] === t[0])) CRE_TOPICS.push(t); });
      const BASE = Date.UTC(2026, 0, 5); /* 2026-01-05 是周一 */
      const monday = (off) => { const d = new Date(); const day = (d.getDay() + 6) % 7; return new Date(d.getFullYear(), d.getMonth(), d.getDate() - day + 7 * (off || 0)); };
      const idx = (off) => { const m = monday(off); const w = Math.round((Date.UTC(m.getFullYear(), m.getMonth(), m.getDate()) - BASE) / 604800000); return ((w % CRE_TOPICS.length) + CRE_TOPICS.length) % CRE_TOPICS.length; };
      window.weekTopic = weekTopic = function () { return CRE_TOPICS[idx(0)]; };
      window.__nextTopic = () => CRE_TOPICS[idx(1)];
      const md = d => (d.getMonth() + 1) + "/" + d.getDate();
      const range = () => { const a = monday(0), b = new Date(a); b.setDate(a.getDate() + 6); return md(a) + "–" + md(b); };
      if (typeof I18N !== "undefined") {
        Object.assign(I18N.zh, { "cre.topicH": "本周创作主题", "cre.topicS": "点一下，带着这个主题去二创。每周一换一个主题。" });
        Object.assign(I18N.en, { "cre.topicH": "This week's theme", "cre.topicS": "Tap to start a remix built around this theme. A new theme every Monday." });
      }
      const deco = () => {
        document.querySelectorAll("[data-cretopic]").forEach(c => {
          const g = c.querySelector(".grow"); if (!g || g.querySelector(".wk172")) return;
          const n = window.__nextTopic(); const p = document.createElement("p"); p.className = "xs faint wk172"; p.style.cssText = "margin-top:6px;opacity:.75";
          p.textContent = ZH() ? ("本周 " + range() + " · 下周主题：#" + n[0]) : ("This week " + range() + " · Next week: #" + n[1]);
          g.appendChild(p);
          const b = g.querySelector("b"); const cur = weekTopic(); if (b) b.textContent = "#" + (ZH() ? cur[0] : cur[1]);
        });
      };
      const go = () => { const m = document.getElementById("s-main"); if (!m) return setTimeout(go, 500); let t = 0; new MutationObserver(() => { clearTimeout(t); t = setTimeout(deco, 50); }).observe(m, { childList: true, subtree: true }); deco(); };
      go();
    }
  } catch (_) {}
  /* ② 账号已删除 */
  try {
    if (typeof capi === "function") {
      const C0 = capi; let shown = false;
      capi = async function () {
        const r = await C0.apply(this, arguments);
        try {
          if (r && r.status === 401 && r.j && r.j.error === "account deleted" && typeof cloudInfo === "function") {
            const c = cloudInfo(); ["token", "email", "uid", "provider", "name", "syncedAt"].forEach(f => delete c[f]); c.ver = 0; S.authChoice = null;
            try { save0(); } catch (_) { try { save(); } catch (__) {} }
            try { CL0.on = false; CL0.checked = false; } catch (_) {}
            if (!shown) { shown = true; toast(ZH() ? "这个账号已经删除，请重新登录或注册" : "This account was deleted. Please sign in or sign up again."); setTimeout(() => { try { startApp(); } catch (_) {} }, 600); }
          }
        } catch (_) {}
        return r;
      };
    }
  } catch (_) {}
})();


/* ===== 2026-11-30 「我的推广」里的搜索框和滚动条换样式 =====
   老板：搜索框（灰底、右下角一道白边）和列表右侧的系统滚动条不好看。
   搜索框：深色底、细边框、左边放大镜图标，聚焦时边框变金色；列表滚动条：细、圆角、半透明，和 App 主题一致（整个弹窗通用）。 */
(function () {
  "use strict";
  try {
    const st = document.createElement("style");
    st.textContent = [
      ".pr202 [data-pr202q]{-webkit-appearance:none;appearance:none;box-sizing:border-box;width:100%!important;height:42px!important;margin-top:10px!important;padding:0 16px 0 40px!important;border-radius:21px!important;border:1px solid var(--line,rgba(255,255,255,.12))!important;outline:none!important;box-shadow:none!important;color:var(--text,#fff);font-size:14.5px;",
      "background:var(--panel2,rgba(255,255,255,.05)) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23a59cb4' stroke-width='2.2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='m20 20-3.5-3.5'/%3E%3C/svg%3E\") no-repeat 15px center!important;transition:border-color .15s,background-color .15s}",
      ".pr202 [data-pr202q]::placeholder{color:var(--faint,rgba(255,255,255,.4))}",
      ".pr202 [data-pr202q]:focus{border-color:var(--gold,#F0B77E)!important;background-color:rgba(255,255,255,.07)!important}",
      ".pr202 [data-pr202l]{padding-right:4px;margin-right:-4px}",
      ".sheet *{scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.18) transparent}",
      ".sheet ::-webkit-scrollbar{width:6px;height:6px}",
      ".sheet ::-webkit-scrollbar-track{background:transparent}",
      ".sheet ::-webkit-scrollbar-thumb{background:rgba(255,255,255,.18);border-radius:99px}",
      ".sheet ::-webkit-scrollbar-thumb:hover{background:rgba(255,255,255,.3)}",
      ".sheet ::-webkit-scrollbar-button{display:none;width:0;height:0}"
    ].join("");
    document.head.appendChild(st);
  } catch (_) {}
})();
