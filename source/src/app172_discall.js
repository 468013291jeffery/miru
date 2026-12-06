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

/* ===== 2026-11-29 网页 / App 卡死修复（perf173）=====
   老板：很多人反应网页非常卡，弹「页面无响应」，进不去。
   实测：切到「我的 / 发现 / 聊天」时主线程一次卡 1～38 秒。头号原因是 poster()：没有正式封面的作品 / 角色，
   每个都用 420×540 的 canvas 现画一张占位封面，还逐像素加噪点再转 JPEG，一张约 9ms；作品一多（创作者作品、我的作品）
   一次渲染就要画几百张，整页卡死。
   ⇒ ① poster() 改成 SVG 占位图（同样的配色 / 首字母 / 名字牌），生成只要零点几毫秒，结果照样缓存；
     ② 长列表（聊天页动态、热搜帖子）用 content-visibility:auto，屏幕外的卡片不排版不绘制；
     ③ 头像图片懒加载、异步解码。 */
(function () {
  "use strict";
  const X = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  try {
    if (typeof poster === "function" && typeof POSTER !== "undefined") {
      poster = function (id) {
        if (POSTER[id]) return POSTER[id];
        let c = null, w = null;
        try { c = ch(id); } catch (_) {}
        try { w = wd(id); } catch (_) {}
        const pal = (c && c.pal) || (w && w.pal) || ["#8C7AA8", "#141019"];
        let name = String(c ? c.n : w ? (typeof Lz === "function" ? Lz(w.title) : w.title) : id || "").replace(/^(Dr\.|Prince)\s+/, "") || "M";
        let hx = 0; try { hx = hash(String(id)); } catch (_) {}
        const lx = 30 + (hx % 40), ly = 18 + (hx % 25);
        const first = Array.from(name)[0] || "M";
        const sub = (c ? (String(c.n).split(" ").slice(1).join(" ") || "MIRU") : "MIRU").toUpperCase().split("").join(" ");
        const top = name.split(" ")[0].slice(0, 18);
        const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="420" height="540" viewBox="0 0 420 540">' +
          '<defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + X(pal[1]) + '"/><stop offset="1" stop-color="#050407"/></linearGradient>' +
          '<radialGradient id="b" cx="' + lx + '%" cy="' + ly + '%" r="95%"><stop offset="0" stop-color="' + X(pal[0]) + '" stop-opacity=".94"/><stop offset=".3" stop-color="' + X(pal[0]) + '" stop-opacity=".33"/><stop offset="1" stop-color="' + X(pal[0]) + '" stop-opacity="0"/></radialGradient>' +
          '<linearGradient id="c" x1="0" y1=".2" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient></defs>' +
          '<rect width="420" height="540" fill="url(#a)"/><rect width="420" height="540" fill="url(#b)"/>' +
          '<text x="218" y="432" text-anchor="middle" font-family="Fraunces, Georgia, \'Times New Roman\', serif" font-style="italic" font-weight="600" font-size="430" fill="' + X(pal[0]) + '" fill-opacity=".9">' + X(first) + '</text>' +
          '<rect width="420" height="540" fill="url(#c)"/>' +
          '<rect x="16" y="16" width="388" height="508" fill="none" stroke="rgba(240,183,126,.55)" stroke-width="1.5"/>' +
          '<rect x="16" y="448" width="388" height="76" fill="rgba(5,4,7,.55)"/>' +
          '<text x="34" y="490" font-family="Fraunces, Georgia, serif" font-weight="600" font-size="30" fill="#F4EFF5">' + X(top) + '</text>' +
          '<text x="34" y="512" font-family="Manrope, Helvetica, sans-serif" font-weight="800" font-size="12" fill="rgba(240,183,126,.9)">' + X(sub.slice(0, 40)) + '</text></svg>';
        return POSTER[id] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      };
    }
  } catch (_) {}
  try {
    const st = document.createElement("style");
    st.textContent = [
      "#s-main .scroll>.post,#s-main .cmsec>.cmpost,#fdl96>.fp96{content-visibility:auto;contain-intrinsic-size:auto 240px}"
    ].join("");
    document.head.appendChild(st);
  } catch (_) {}
  /* 新插进来的图片：懒加载 + 异步解码（不改已经设好的） */
  try {
    const fix = root => { try { (root || document).querySelectorAll("img:not([loading])").forEach(im => { im.loading = "lazy"; im.decoding = "async"; }); } catch (_) {} };
    let tm = 0;
    new MutationObserver(() => { clearTimeout(tm); tm = setTimeout(() => fix(document.getElementById("s-main")), 120); }).observe(document.documentElement, { childList: true, subtree: true });
    fix();
  } catch (_) {}
})();

/* ===== 2026-11-29 热搜 / 动态：回复后角色自动接话（reply173）=====
   老板：热搜里我回复了、聊天动态里我回复了，AI 都没有自动回复；有些地方点了没反应。
   原因：① 热搜的回复框用的是浏览器 prompt() 弹窗，App 和桌面版里这个弹窗被屏蔽，点「💬」没反应；
         ② AI 回一次没解析出来就静默放弃，什么都不显示；
         ③ 角色动态里的回复只发进私聊，动态底下看不到任何回应。
   ⇒ 热搜：点「💬」在帖子下面直接出输入框；发出后原帖作者 / 粉丝 / 角色自动回 1～2 条；AI 失败会再试一次，还不行就退回 💎。
     动态：回复显示在这条动态底下，发动态的角色马上回你一句（同时照旧发进你们的私聊）。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const LZ = (zh, en) => Z() ? zh : en;
  const E = s => { try { return esc(s); } catch (_) { return String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); } };
  const pickArr = r => { if (!r) return []; if (Array.isArray(r)) return r; for (const k of ["replies", "comments", "items", "data"]) if (Array.isArray(r[k])) return r[k]; if (r.text || r.reply) return [r]; return []; };
  async function askTwice(prompt, max) {
    for (let k = 0; k < 2; k++) {
      try { const r = await ask(prompt, { maxTokens: max || 500 }); const a = pickArr(r); if (a.length) return a; } catch (e) { if (e && e.code === "na") break; }
    }
    return [];
  }

  /* ---------- 热搜（app96 的社交平台） ---------- */
  try {
    if (typeof commentFeed96 === "function") {
      commentFeed96 = function (pid) {
        const box = document.querySelector('#fdl96 [data-pid="' + pid + '"] .grow'); if (!box) return;
        let f = box.querySelector(".fr173");
        if (!f) {
          f = document.createElement("div"); f.className = "fr173";
          f.innerHTML = '<input maxlength="140" placeholder="' + E(LZ("写下你的回复…", "Write a reply…")) + '"><button data-frs173="' + E(pid) + '">' + E(LZ("回复", "Reply")) + ' · ' + (P96.comment || 1) + '💎</button>';
          box.appendChild(f);
        }
        const i = f.querySelector("input"); if (i) i.focus();
      };
      const send = async (pid, txt) => {
        const th = S.threads[curT]; if (!th) return; const F = feed96(th), p = F.posts.find(x => x.id === pid); if (!p) return;
        if (!spend(P96.comment, "card")) return;
        p.cm = p.cm || []; p.cm.push({ name: youName96(th), text: txt.slice(0, 140) }); save(); openFeed96();
        const zh = Z();
        const prompt = (zh ? "剧中社交平台。帖子：" : "In-world social feed. Post: ") + p.name + ": " + p.text + "\n" +
          (p.cm.length > 1 ? (zh ? "已有评论：" : "Earlier comments: ") + p.cm.slice(0, -1).slice(-4).map(c => c.name + ": " + c.text).join(" / ") + "\n" : "") +
          (zh ? "玩家（" + youName96(th) + "）刚回复：" : "The player (" + youName96(th) + ") just replied: ") + txt + "\n" +
          (zh ? "角色：" : "Cast: ") + castLine96(th) + "\n" +
          (zh ? "写 1～2 条对玩家这条回复的回应：第一条必须是原帖作者「" + p.name + "」本人回的（语气符合他的身份），第二条可以是粉丝、路人或剧中角色。每条不超过 40 字，口语。"
              : "Write 1-2 replies to the player's reply. The first MUST be from the original poster \"" + p.name + "\" in their own voice; the second may be a fan, passer-by or cast member. Each under 25 words, casual.") +
          '\nReply with ONLY JSON: {"replies":[{"name":"...","text":"..."}]} in ' + (zh ? "Simplified Chinese" : "English") + ".";
        const L = document.querySelector('#fdl96 [data-pid="' + pid + '"] .fc96'); if (L) L.insertAdjacentHTML("beforeend", '<div class="fw173">' + E(LZ(p.name + " 正在回复…", p.name + " is replying…")) + '</div>');
        const a = await askTwice(prompt, 500);
        if (!a.length) { S.keys += (P96.comment || 1); save(); try { keysChip && keysChip(); } catch (_) {} if ($("#fd96") && !$("#fd96").hidden) openFeed96(); toast(LZ("AI 这会儿没回上，已退回 💎，稍后再试", "No reply right now — diamond refunded, try again later")); return; }
        a.slice(0, 2).forEach((x, k) => p.cm.push({ name: String(x.name || (k ? LZ("路人", "Someone") : p.name)).slice(0, 24), text: String(x.text || x.reply || "").slice(0, 160) }));
        p.likes = (p.likes || 0) + 50; save(); if ($("#fd96") && !$("#fd96").hidden) openFeed96();
      };
      document.addEventListener("click", e => {
        const b = e.target.closest && e.target.closest("[data-frs173]"); if (!b) return;
        e.stopPropagation(); const i = b.parentElement.querySelector("input"), v = (i && i.value || "").trim(); if (!v) return; i.value = ""; send(b.dataset.frs173, v);
      }, true);
      document.addEventListener("keydown", e => {
        if (e.key !== "Enter" || !e.target.closest || !e.target.closest(".fr173")) return; e.preventDefault();
        const b = e.target.closest(".fr173").querySelector("[data-frs173]"); if (b) b.click();
      }, true);
    }
  } catch (_) {}

  /* ---------- 聊天页「动态」（角色发的动态） ---------- */
  try {
    if (typeof cmHTML === "function") {
      const _cm = cmHTML;
      cmHTML = function (p) {
        let h = _cm(p); if (!h || !p || !p.mine || !p.mine.length) return h;
        let c = null; try { c = ch(p.who); } catch (_) {}
        const nm = c ? E(first(c.n)) : "";
        let my = ""; try { my = typeof window.me === "function" ? window.me() : ""; } catch (_) {}
        my = E(my || LZ("你", "You"));
        const mine = '<div class="cmcm cm173">' + p.mine.map(x => '<div><b>' + my + '</b> ' + E(x.txt) + '</div>' +
          (x.re ? '<div class="re"><b>' + nm + '</b> ' + LZ("回复", "→") + ' <b>' + my + '</b> ' + E(x.re) + '</div>' : x.wait ? '<div class="re faint">' + nm + ' ' + LZ("正在回复…", "is replying…") + '</div>' : '')).join("") + '</div>';
        const k = h.lastIndexOf('<div class="reply">');
        return k > 0 ? h.slice(0, k) + mine + h.slice(k) : h + mine;
      };
      const rerender = () => { try { if (typeof chatSeg !== "undefined" && chatSeg === "moments" && S.lastTab === "chats") renderTab("chats"); } catch (_) {} };
      document.addEventListener("click", async e => {
        const x = e.target.closest && e.target.closest("[data-cmre]"); if (!x) return;
        e.stopImmediatePropagation();
        const [cid, pid] = x.dataset.cmre.split("|"); const i = document.getElementById("r_" + pid), v = (i && i.value || "").trim(); if (!v) return; i.value = "";
        const p = (S.cmoms || []).find(q => q.id === pid); if (!p) return;
        const item = { txt: v.slice(0, 200), at: Date.now(), wait: true }; p.mine = (p.mine || []).concat([item]); save(); rerender();
        try { sendDM(cid, LZ("（回复你的动态「" + p.mem + "」）", "(replying to your post about \"" + p.mem + "\") ") + v); } catch (_) {}
        let c = null; try { c = ch(cid); } catch (_) {}
        const zh = Z();
        const prompt = (zh ? "你是恋爱互动剧里的角色 " : "You are ") + (c ? c.n : "") + (c && c.vibe ? "（" + (typeof Lz === "function" ? Lz(c.vibe) : c.vibe) + "）" : "") +
          (zh ? "。你刚发了一条朋友圈：「" : ". You just posted a moment: \"") + p.txt + (zh ? "」\n评论区：" : "\"\nComments: ") + (p.cm || []).map(y => { try { return first(ch(y.who).n) + ": " + y.txt; } catch (_) { return ""; } }).filter(Boolean).join(" / ") +
          (zh ? "\n玩家（你在意的人）在你这条动态下回复：「" : "\nThe player (the person you care about) replied under it: \"") + v +
          (zh ? "」\n用你的口吻回一句，不超过 40 字，像真人回评论，有点在意但别太直白。" : "\"\nReply in your own voice, under 25 words, like a real comment reply — you care, but stay a little guarded.") +
          '\nReply with ONLY JSON: {"reply":"..."} in ' + (zh ? "Simplified Chinese" : "English") + ".";
        const a = await askTwice(prompt, 300);
        item.wait = false; item.re = a.length ? String(a[0].reply || a[0].text || "").slice(0, 200) : "";
        if (!item.re) toast(LZ("他这会儿没回，消息已经发进你们的私聊", "No reply yet — your message is in your chat"));
        save(); rerender();
      }, true);
    }
  } catch (_) {}

  try {
    const st = document.createElement("style");
    st.textContent = ".fr173{display:flex;gap:6px;margin-top:8px}.fr173 input{flex:1;min-width:0;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:8px 10px;color:inherit;font:inherit;font-size:13.5px}" +
      ".fr173 button{flex:none;border-radius:10px;padding:0 12px;font-weight:700;font-size:12.5px;background:var(--gold,#F0B77E);color:#241a10;border:0}.fw173{opacity:.6;font-size:12px}.cm173{margin-top:6px}";
    document.head.appendChild(st);
  } catch (_) {}
})();

/* ===== 2026-11-29 邀请好友（真的发钻）+ 首充 24 小时倒计时（真的作废）（inv174）=====
   老板：「邀请好友得到奖励请真正做出来」「倒计时也要真的，新用户 24 小时没充值就作废这个优惠」。
   以前：邀请码是本机随便算的一串字，服务器不认，填了也没奖励；首充翻倍没有时间限制，倒计时只是摆设。
   现在（服务器 api/wallet.js 的 invite_info / invite_redeem / first）：
     · 邀请码由服务器发，每个账号固定一个；分享出去的是带码的链接 miru.plus/?inv=码。
     · 新账号（注册 7 天内）打开带码的链接会自动领；也可以在「发现 → 赚钻石」里手动填码。双方各 +30 💎，一个账号只能领一次。
     · 首充翻倍只在注册后 24 小时内有效：倒计时按服务器的注册时间算，到点后充值页的「首充 ×2」自动消失，服务器也不再翻倍。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const LZ = (zh, en) => Z() ? zh : en;
  const E = s => { try { return esc(s); } catch (_) { return String(s || ""); } };
  const on = () => { try { return typeof CL0 !== "undefined" && CL0.on && typeof capi === "function"; } catch (_) { return false; } };
  const INV = { info: null, at: 0, busy: false };
  try { const m = /[?&]inv=([A-Za-z0-9]{6,20})/.exec(location.search); if (m) { S.invPending = m[1].toUpperCase(); save(); } } catch (_) {}

  function applyFirst(f) {
    if (!f || !f.until) return;
    try {
      const until = new Date(f.until).getTime(), hrs = Number(f.hours) || 24;
      S.joinAt = until - hrs * 36e5;
      if (!f.eligible) { S.firstPaid = true; S.firstBuy = true; }
      save();
    } catch (_) {}
  }
  async function load(force) {
    if (!on() || INV.busy || (!force && Date.now() - INV.at < 60e3)) return INV.info;
    INV.busy = true; INV.at = Date.now(); let got = false;
    try {
      const r = await capi("/wallet", { json: { op: "invite_info" } });
      if (r.ok && r.j && r.j.code) { INV.info = r.j; S.invCode = r.j.code; applyFirst(r.j.first); save(); got = true; }
    } catch (_) {}
    INV.busy = false; if (got) { refresh(); await redeemPending(); } return INV.info;
  }
  async function redeem(code, quiet) {
    code = String(code || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (code.length < 6) { if (!quiet) toast(LZ("邀请码不对，再检查一下", "That code doesn't look right")); return false; }
    if (!on()) { if (!quiet) toast(LZ("联网登录后才能领邀请奖励", "Sign in to claim the invite reward")); return false; }
    const r = await capi("/wallet", { json: { op: "invite_redeem", code } });
    if (r.ok) {
      if (typeof r.j.gems === "number") { S.keys = r.j.gems; try { cloudInfo().known = r.j.gems; } catch (_) {} }
      delete S.invPending; save(); try { keysChip && keysChip(); } catch (_) {}
      toast(LZ("邀请奖励到账 +", "Invite reward +") + (r.j.got || 30) + " 💎"); load(true); return true;
    }
    const why = (r.j && r.j.error) || "";
    const msg = r.status === 404 ? LZ("没有这个邀请码", "No such code") :
      why === "own code" ? LZ("不能填自己的邀请码", "You can't use your own code") :
      why === "already redeemed" ? LZ("你已经领过邀请奖励了", "You've already used an invite code") :
      why === "account too old" ? LZ("邀请码只限注册 7 天内的新账号使用", "Invite codes are for accounts under 7 days old") :
      why === "mutual invite" ? LZ("你们已经互相邀请过了", "You two already invited each other") :
      r.status === 429 ? LZ("这个网络今天领得太多了，明天再试", "Too many claims from this network today") : LZ("领取失败，稍后再试", "Couldn't claim — try again");
    if (why === "own code" || why === "already redeemed" || why === "account too old" || r.status === 404 || why === "mutual invite") { delete S.invPending; save(); }
    if (!quiet || r.status !== 404) toast(msg);
    return false;
  }
  async function redeemPending() { if (S.invPending && INV.info && INV.info.canRedeem) { const c = S.invPending; delete S.invPending; save(); await redeem(c, false); } }

  /* 邀请码 / 分享文案用服务器的码 */
  try {
    inviteCode = function () { return (INV.info && INV.info.code) || S.invCode || LZ("加载中…", "loading…"); };
  } catch (_) {}
  const link = () => "https://miru.plus/?inv=" + encodeURIComponent(inviteCode());
  const shareMsg = () => LZ("我在玩 MIRU——你当主角的互动恋爱剧。用我的邀请码 " + inviteCode() + " 注册，我们俩各得 💎30：" + link(),
    "I'm hooked on MIRU — interactive romance dramas where you play the lead. Sign up with my code " + inviteCode() + " and we both get 💎30: " + link());
  async function share() {
    if (!INV.info) await load(true);
    if (!INV.info) { toast(LZ("联网登录后才有邀请码", "Sign in to get your invite code")); return; }
    const msg = shareMsg();
    try { if (navigator.share) { await navigator.share({ text: msg }); return; } } catch (_) {}
    try { await navigator.clipboard.writeText(msg); toast(LZ("邀请链接已复制，发给好友吧", "Invite link copied — send it to a friend")); } catch (_) { toast(inviteCode()); }
  }
  document.addEventListener("click", e => {
    const x = e.target.closest && e.target.closest("[data-invite],[data-inv174]"); if (!x) return;
    e.stopImmediatePropagation(); e.preventDefault(); share();
  }, true);
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-invr174]"); if (!b) return;
    e.stopImmediatePropagation(); const i = document.getElementById("inv174q"); const v = i && i.value; if (!v) return;
    b.disabled = true; redeem(v, false).finally(() => { b.disabled = false; });
  }, true);

  /* 「发现 → 赚钻石」最上面：我的邀请码 + 填好友的码 */
  function card() {
    const I = INV.info;
    if (!on()) return '<div class="inv174"><b>🎁 ' + E(LZ("邀请好友，双方各得 💎30", "Invite a friend — you both get 💎30")) + '</b><p class="xs faint">' + E(LZ("联网登录后就有你的邀请码。", "Sign in to get your invite code.")) + '</p></div>';
    if (!I) { load(); return '<div class="inv174"><b>🎁 ' + E(LZ("邀请好友，双方各得 💎30", "Invite a friend — you both get 💎30")) + '</b><p class="xs faint">' + E(LZ("正在加载你的邀请码…", "Loading your invite code…")) + '</p></div>'; }
    let h = '<div class="inv174"><div class="row"><div class="grow"><b>🎁 ' + E(LZ("邀请好友，双方各得 💎", "Invite a friend — you both get 💎") + I.reward) + '</b>' +
      '<p class="xs faint">' + E(LZ("我的邀请码 ", "My code ")) + '<span class="inv174c">' + E(I.code) + '</span> · ' + E(LZ("已邀请 " + I.invited + " 人", I.invited + " invited")) + '</p></div>' +
      '<button class="btn btn-p btn-xs" data-inv174="1">' + E(LZ("分享", "Share")) + '</button></div>';
    if (I.canRedeem) h += '<div class="inv174r"><input id="inv174q" maxlength="20" placeholder="' + E(LZ("填好友的邀请码", "Friend's invite code")) + '"><button class="btn btn-g btn-xs" data-invr174="1">' + E(LZ("领 +", "Claim +") + I.reward) + '💎</button></div>';
    else if (I.redeemed) h += '<p class="xs faint" style="margin-top:6px">' + E(LZ("你已经领过好友的邀请奖励。", "You've claimed a friend's invite reward.")) + '</p>';
    return h + '<p class="xs faint" style="margin-top:6px">' + E(LZ("好友用你的链接或邀请码注册（7 天内的新账号），你们俩各得 💎" + I.reward + "。", "When a friend signs up with your link or code (new accounts, first 7 days), you each get 💎" + I.reward + ".")) + '</p></div>';
  }
  try {
    if (typeof tasksHTML === "function") {
      const _t = tasksHTML;
      tasksHTML = function () { const h = _t.apply(this, arguments); try { return h.replace('<div class="tasklist"', card() + '<div class="tasklist"'); } catch (_) { return h; } };
    }
  } catch (_) {}
  function refresh() { try { if (typeof homeTab !== "undefined" && homeTab === "earn") { const b = document.getElementById("htabBody"); if (b) b.innerHTML = tasksHTML(); } } catch (_) {} }

  try {
    const st = document.createElement("style");
    st.textContent = ".inv174{margin:10px 16px 0;padding:12px 14px;border-radius:16px;background:linear-gradient(135deg,rgba(240,183,126,.14),rgba(255,255,255,.03));border:1px solid rgba(240,183,126,.35)}" +
      ".inv174 .row{display:flex;align-items:center;gap:10px}.inv174 b{font-size:14.5px}.inv174c{font-weight:800;letter-spacing:.06em;color:var(--gold,#F0B77E)}" +
      ".inv174r{display:flex;gap:6px;margin-top:10px}.inv174r input{flex:1;min-width:0;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:10px;padding:8px 10px;color:inherit;font:inherit;font-size:13.5px;text-transform:uppercase}";
    document.head.appendChild(st);
  } catch (_) {}

  /* 联网后拿一次；之后每 5 分钟刷新一次（倒计时到点、首充状态以服务器为准） */
  let tries = 0;
  const boot = () => { if (on()) { load(true); setInterval(() => load(true), 5 * 60e3); } else if (++tries < 40) setTimeout(boot, 1500); };
  setTimeout(boot, 1200);
})();

/* ===== 2026-11-30 剧内顶部栏强制统一（hdr180，纯样式版）=====
   老板：「最上部要和 I Rejected the Alpha 一样，做成规则，强制一致」。
   规则：聊天 / 剧情页顶部第一行只显示 —— 返回、角色头像、剧名 + 关系进度、声音与特效（滑杆）、更多（…）、收起（⌄）。
   其它按钮（📞 通话、🎵 音乐、🔊 配音……，以后新加的也一样）在顶部一律不显示，改在「…」菜单最上面一排出现，点了和原来一样。
   这一版只用样式隐藏、不搬动页面元素（上一版搬动元素，和别的模块互相触发，会让页面卡住）。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const LZ = (zh, en) => Z() ? zh : en;
  const E = s => { try { return esc(s); } catch (_) { return String(s || ""); } };
  const KEEP = "[data-back], .av, .chavs, .grow, .fx128, [data-fxp128], [data-cmenu], .hdx, [data-hdx]";
  try {
    const st = document.createElement("style");
    st.textContent = "#s-chat .chead>.row:first-child>:not(" + KEEP.split(", ").join("):not(") + "){display:none!important}" +
      "[data-pace157],.pace157{display:none!important}.hdr180m{display:flex;flex-direction:column;gap:6px;margin-bottom:8px}";
    document.head.appendChild(st);
  } catch (_) {}
  function hidden() {
    const row = document.querySelector("#s-chat .chead > .row"); if (!row) return [];
    return Array.from(row.children).filter(el => !el.matches(KEEP) && !el.matches("[data-pace157], .pace157"));
  }
  function label(el) {
    const t = (el.getAttribute("aria-label") || el.title || el.textContent || "").replace(/\s+/g, " ").trim();
    if (el.matches(".callbtn,[data-callgo]")) return "📞 " + LZ("通话", "Call");
    if (el.matches("[data-bgm],.bgmtog")) return "🎵 " + LZ("背景音乐", "Music") + (el.classList.contains("on") ? LZ("（开）", " (on)") : LZ("（关）", " (off)"));
    if (el.matches("[data-vtog],.vtog")) return "🔊 " + LZ("角色配音", "Voices") + (el.classList.contains("on") ? LZ("（开）", " (on)") : LZ("（关）", " (off)"));
    /* 2026-12-04 老板：用户说模拟器 / 剧本里找不到文游模式 —— 按钮在顶部被统一隐藏、收进「…」，但标签是一句说明，看不出是什么 ⇒ 写清楚 */
    if (el.matches(".wy262b,[data-wy262]")) return document.body.classList.contains("wy262") ? "📜 " + LZ("文游模式（已开 · 点一下换回气泡）", "Novel mode (on · tap for bubbles)") : "📜 " + LZ("文游模式：一轮连成一整段（点一下打开）", "Novel mode: one passage per turn (tap to turn on)");
    if (el.matches(".sk263b,[data-sk263set]")) return "Aa " + LZ("回复篇幅与视角", "Reply length & POV");
    return t || LZ("更多功能", "More");
  }
  try {
    if (window.SHEET && typeof SHEET.add === "function") {
      SHEET.add("menu", "hdr180", "top", function () {
        const L = hidden(); if (!L.length) return "";
        return '<div class="hdr180m">' + L.map((el, i) => '<button class="opt" data-hdr180="' + i + '"><span class="grow"><b>' + E(label(el)) + '</b></span></button>').join("") + '</div>';
      });
    }
  } catch (_) {}
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-hdr180]"); if (!b) return;
    e.stopImmediatePropagation(); e.preventDefault();
    const el = hidden()[Number(b.dataset.hdr180)];
    try { closeSheet(); } catch (_) {}
    if (el) setTimeout(() => { try { el.click(); } catch (_) {} }, 60);
  }, true);
})();

/* ===== 2026-11-30 同一部剧多语版本只显示当前语言（lang181）=====
   老板截图：「MIRU 新剧」里《急诊夜班的三位医生》中文 / 韩文 / 日文 / 英文 / 西语五个版本排成一排。
   「不是什么语言，就显示什么吗」⇒ 同一部剧（五个语言版本共用同一张封面）只留一张：
     界面语言有对应版本就显示那一版；没有的话中文界面显示中文版、其它界面显示英文版；都没有就显示第一版。
   做法：官方剧列表（OFFF94.list）读出来时按语言过滤，原始完整列表留着，切换语言后马上换成对应版本。 */
(function () {
  "use strict";
  if (typeof OFFF94 === "undefined" || !OFFF94) return;
  const key = w => { const c = String((w.A && w.A.cover) || w.cover || ""); return c ? c.split("?")[0] : ""; };
  const lang = () => { try { return (window.S && S.lang) || "en"; } catch (_) { return "en"; } };
  function pick(L) {
    if (!Array.isArray(L)) return L;
    const ui = lang(), groups = new Map();
    L.forEach(w => { const k = key(w); if (!k || !w.lang) return; if (!groups.has(k)) groups.set(k, new Set()); groups.get(k).add(w.lang); });
    const want = new Map();
    groups.forEach((ls, k) => {
      if (ls.size < 2) return;
      const fb = ui === "zh" ? "zh" : "en";
      want.set(k, ls.has(ui) ? ui : ls.has(fb) ? fb : ls.has("en") ? "en" : ls.values().next().value);
    });
    if (!want.size) return L;
    return L.filter(w => { const k = key(w), l = want.get(k); return !l || !w.lang || w.lang === l; });
  }
  let full = OFFF94.list || null, memo = null, memoFull = null, memoLang = "";
  try {
    Object.defineProperty(OFFF94, "list", {
      configurable: true, enumerable: true,
      get() {
        if (!full) return full;
        if (full === memo) return memo;
        if (memoFull !== full || memoLang !== lang()) { memoFull = full; memoLang = lang(); memo = pick(full); }
        return memo;
      },
      set(v) { if (v && v === memo) return; full = v; memo = null; memoFull = null; }
    });
  } catch (_) {}
  /* 切换语言后重画一次首页 / 发现页，换成对应版本 */
  let last = lang();
  setInterval(() => {
    const now = lang(); if (now === last) return; last = now;
    try { if (S.lastTab === "home" && typeof renderHome === "function" && $("#tabv")) { const f = $("#feed"); if (f) f.querySelectorAll(".off94").forEach(x => x.remove()); renderHome($("#tabv")); } } catch (_) {}
  }, 1500);
})();

/* ===== 2026-11-30 《未读的选择 The Unread Choice》中文上线（lang182）=====
   老板：「这一部给翻译成中文上线」。
   这部剧的中文译文早就在剧本资源里（art/official/unread-v14/runtime.json 的 zh 对照表，正文 792 句全部有中文，
   界面是中文时剧里自动显示中文），只是作品登记的上线语言只写了 en，所以中文界面的首页 / 发现页把它过滤掉了。
   ⇒ 这里给作品补登记语言：列表接口取回不过滤的完整列表（alllang=1），再按同一条规则过滤，规则里把这部算作「有中文」。
   以后还有「剧里已经有某种语言、但登记漏了」的作品，往 EXTRA 里加一行即可。 */
(function () {
  "use strict";
  const EXTRA = { w_scmw6aio565cb9b9e448: ["zh"] };
  const cur = () => { try { return (typeof CL === "function" ? CL() : "en") || "en"; } catch (_) { return "en"; } };
  const ok = w => {
    let L = w && w.langs; if (!Array.isArray(L) || !L.length) return true;
    if (w && EXTRA[w.id]) L = L.concat(EXTRA[w.id]);
    return L.indexOf(cur()) >= 0 || (w.lang || "zh") === cur();
  };
  window.__langOK194 = ok;
  const F = window.fetch; if (typeof F !== "function") return;
  window.fetch = async function (input, init) {
    let url = ""; try { url = typeof input === "string" ? input : (input && input.url) || ""; } catch (_) {}
    if (typeof input !== "string" || !/\/api\/works\?(?:[^#]*&)?feed=/.test(url) || /[?&]alllang=1/.test(url)) return F.apply(this, arguments);
    const res = await F.call(this, url + "&alllang=1", init);
    try {
      if (!res.ok) return res;
      const j = await res.clone().json();
      const k = Array.isArray(j.works) ? "works" : (Array.isArray(j.rows) ? "rows" : null);
      if (!k) return res;
      j[k] = j[k].filter(ok);
      return new Response(JSON.stringify(j), { status: res.status, statusText: res.statusText, headers: { "Content-Type": "application/json; charset=utf-8" } });
    } catch (_) { return res; }
  };
  /* 已经缓存过的首页列表里没有它：清一下缓存时间，下次进首页 / 发现页重新取 */
  try { if (typeof OFFF94 !== "undefined") OFFF94.at = 0; if (typeof OFF89 !== "undefined") OFF89.at = 0; } catch (_) {}
})();

/* ===== 2026-11-30 自由模式 · 模拟器（sim184）=====
   老板：「按照方案做，所有的剧都支持，以后每上一部剧自动支持」。
   ⇒ 每部剧的「你想怎么玩？」里都多一个「🎲 自由模式」：没有固定剧本和选项，AI 当旁白兼这部剧的所有角色，玩家想做什么就打什么。
   · 自动支持：世界设定直接从这部剧现有的资料拼出来（剧名、简介、玩家身份、地点、人物卡、背景图），新上的剧不用另外写任何东西。
   · 两种开局：从头开始；或接着我的剧本进度（剧本里最近发生的事带进来）。
   · 一致性：沿用现有的群聊引擎（人物卡、记忆、关系值、时间地点都在提示词里），外加自由模式规则。
   · 每日事件：每天第一次进来，按这部剧的设定发生一件新事。
   · 收费：每天前 30 轮自由模式免费（不扣次数）；之后和剧情聊天一样，每轮扣 1 次 AI 次数，不另外扣钻（避免重复收费）。
   · 「…」菜单：重开一局、回到剧本模式。 */
(function () {
  "use strict";
  const FREE = 30;
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const LZ = (zh, en) => Z() ? zh : en;
  const E = s => { try { return esc(s); } catch (_) { return String(s || ""); } };
  const L = o => { try { return Lz(o) || ""; } catch (_) { return typeof o === "string" ? o : ""; } };
  const SIM = { wid: null, at: 0, free: false };
  window.SIM184 = SIM;

  /* ---------- 每天免费轮数 ---------- */
  function cnt() { if (!S.sim184 || S.sim184.d !== "once") S.sim184 = { d: "once", n: (S.sim184 && S.sim184.n) || 0, paid: 0 }; return S.sim184; }   /* 2026-12-05 老板：免费 30 轮是一次性的，不是每天 */
  const freeLeft = () => Math.max(0, FREE - cnt().n);

  /* ---------- 这部剧的资料 → 自由模式设定 ---------- */
  function youId(w) {
    try { if (w.bible98 && typeof bOf98 === "function" && typeof cid98 === "function") { const b = bOf98(w); if (b && b.player) return cid98(w.id, b.player.key); } } catch (_) {}
    if (typeof w.you94 === "string") return w.you94;
    if (w.pack && typeof w.pack.pov === "string" && ch(w.pack.pov)) return w.pack.pov;
    return null;
  }
  function castOf(w) {
    const me = youId(w), seen = new Set(), out = [];
    [].concat(w.leads || [], w.cast || []).forEach(id => { if (id && id !== me && !seen.has(id) && ch(id)) { seen.add(id); out.push(id); } });
    return out.slice(0, 8);
  }
  function places(w) {
    const out = [];
    try { (w.pack && w.pack.chapters || []).forEach(c => { const p = L(c.place) || L(c.t); if (p) out.push(p); }); } catch (_) {}
    try { if (w.bible98 && typeof bOf98 === "function") { const b = bOf98(w); (b && b.chapters || []).forEach(c => { const p = L(c.place) || L(c.title); if (p) out.push(p); }); } } catch (_) {}
    return [...new Set(out)].slice(0, 12);
  }
  function storyThread(wid) { return Object.values(S.threads || {}).filter(t => t && t.wid === wid && !t.sim && (t.msgs || []).length).sort((a, b) => (b.at || 0) - (a.at || 0))[0] || null; }
  function recap(th) {
    if (!th) return "";
    return th.msgs.slice(-16).map(m => { const who = m.who === "me" ? LZ("我", "Me") : m.who === "n" ? "" : ((ch(m.who) || {}).n || ""); return (who ? who + "：" : "") + String(m.txt || "").replace(/\s+/g, " ").slice(0, 120); }).join("\n").slice(0, 1400);
  }
  /* 老板：「中文就全中文，英文就全英文」⇒ 按当前界面语言，旁白、台词、动作全部用同一种语言，不许夹别的语言；每轮回复前按当时的界面语言重写这一条 */
  const LN = { zh: "Simplified Chinese", en: "English", ja: "Japanese", ko: "Korean", es: "Spanish" };
  const lang = () => { try { return LN[CL()] || "English"; } catch (_) { return "English"; } };
  const langRule = () => "LANGUAGE: write EVERY line — speech, actions, inner thoughts and narration — in " + lang() + " ONLY. Never mix in any other language (no English action lines in a Chinese story, no Chinese in an English one).";
  function setting(w, from) {
    const pl = places(w);
    return [
      "FREE MODE — a sandbox inside the story \"" + L(w.title) + "\". There is NO fixed script and NO choice menu: the player can do or say anything, go anywhere, talk to anyone.",
      "WORLD: " + L(w.premise),
      pl.length ? "PLACES IN THIS WORLD: " + pl.join("; ") : "",
      from ? "WHERE THE STORY ALREADY IS (continue from here, keep these facts):\n" + from : "",
      "RULES: You are the narrator, the world and every other character. Keep each character's personality, relationships and everything that already happened consistent. Never write the player's words, actions, thoughts or decisions. Every reply moves something: new information, someone arrives, the place or time changes, or a small event happens — then hand the moment back to the player. Do not reveal the original story's ending. Intimacy only when the player clearly asks for it.",
      langRule()
    ].filter(Boolean).join("\n");
  }

  /* ---------- 背景图：用这部剧已有的封面 / 场景图 ---------- */
  async function bgList(w) {
    let A = {};
    try { if (w.community && typeof off94Assets === "function") A = (await off94Assets(w.community)) || {}; } catch (_) {}
    /* 场景图的命名各剧不一样（bg_ch01_s1 / m128_c01_s01 / BG01…）：凡是图片、又不是人物 / 插图 / 封面的，都当场景图 */
    const keys = Object.keys(A).filter(k => typeof A[k] === "string" && /\.(jpe?g|png|webp)(\?|$)/i.test(A[k]) && !/^(char|cg|avatar|icon|poster|cover|home)/i.test(k));
    const list = keys.sort().map(k => A[k]);
    const cover = A.cover || A.poster || (S.art && S.art[w.id]) || "";
    if (cover && /^(https?:|\/|art\/|data:)/.test(cover)) list.unshift(cover);
    return list.filter(Boolean).slice(0, 60);
  }
  function setBg(th, url) {
    if (!url) return; const key = "sim184:" + url;
    (window.SCENE_FILES = window.SCENE_FILES || {})[key] = url; th.sim.bg = url;
    try { if (curT === th.id && typeof sceneBg === "function") sceneBg(th, key); } catch (_) {}
  }
  function bgForPlace(th) {
    const list = th.sim.bgs || []; if (!list.length) return;
    const p = String(th.status && th.status.place || ""); if (!p || p === th.sim.place) return;
    th.sim.place = p; let h = 0; for (const c of p) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    setBg(th, list[1 + (h % Math.max(1, list.length - 1))] || list[0]);
  }

  /* ---------- 开一局 ---------- */
  async function start(wid, cont, ident) {
    const w = wd(wid); if (!w) return;
    try { closeSheet(); } catch (_) {}
    try { toast(LZ("正在布置这个世界…", "Setting up the world…")); } catch (_) {}
    const cast = castOf(w); if (!cast.length) { toast(LZ("这部剧的角色还没准备好，请先开始一次剧本模式", "This story's cast isn't ready yet — start it once in story mode first")); return; }
    const from = cont ? recap(storyThread(wid)) : "";
    const now = Date.now(), p = (typeof persona === "function" ? persona() : {}) || {};
    const th = { id: "s:" + wid + ":" + now, kind: "group", wid: null, cast, title: L(w.title) + LZ(" · 自由", " · Free"), msgs: [], love: {}, rounds: 0,
      status: { time: "", place: "", mood: {} }, tasks: {}, mem: [], created: now, at: now,
      setting: setting(w, from), you: L(w.you).replace(/\s*·\s*$/, "") || LZ("你自己", "yourself"),
      sim: { wid, day: 1, evDay: today(), bgs: [], bg: "", place: "", cont: !!cont } };
    cast.forEach(c => { try { loveWrite(th, c, 0, "sim184:init", { absolute: 5 }); } catch (_) {} });
    th.persona = Object.assign({}, p);
    /* 2026-12-01 选身份（sim190）：我自己 / 剧里的身份 / 自定义 */
    if (ident && ident.mode === "me") th.you = (p.name || LZ("你自己", "yourself")) + LZ("（玩家本人）", " (the player)");
    if (ident && ident.mode === "custom") { th.you = ident.name + (ident.you ? LZ("，", ", ") + ident.you : ""); th.persona.name = ident.name; th.sim.ident = ident; }
    let op = null; const pre = window.S253 && S253.takeOpening ? S253.takeOpening(wid) : "";
    if (!pre) try {
      op = await ask("You open a FREE MODE session of an interactive romance story.\n" + th.setting + "\nCAST: " + cast.map(id => ch(id).n + " — " + L(ch(id).role)).join("; ") +
        "\nTHE PLAYER: " + (typeof personaDesc === "function" ? personaDesc(th.persona) : (th.persona.name || "")) + " — role in this world: " + th.you +
        "\nWrite the opening: 2-4 vivid sentences of narration that set time, place and who is there, end on something that invites the player to act. Do not write the player's actions." +
        "\nReturn JSON {\"opening\":\"...\",\"time\":\"short\",\"place\":\"short\"} in " + lang() + " only.", { modelTier: "default", timeout: 30000 });
    } catch (_) {}
    const text = pre || (op && op.opening) || (L(w.premise) + LZ(" 接下来，你想做什么？", " What do you do?"));
    if (op && op.time) th.status.time = String(op.time).slice(0, 30);
    if (op && op.place) th.status.place = String(op.place).slice(0, 40);
    th.msgs.push({ who: "n", k: "act", txt: text, at: Date.now() });
    S.threads[th.id] = th; save();
    try { th.sim.bgs = await bgList(w); } catch (_) {}
    openThread(th.id);
    setBg(th, th.sim.bgs[0]); th.sim.place = th.status.place; save();
    try { track && track("sim184_start", { wid, cont: !!cont }); } catch (_) {}
  }

  SIM.start = start;

  /* ---------- 每日事件 ---------- */
  async function dailyEvent(th) {
    const d = today(); if (!th.sim || th.sim.evDay === d) return; th.sim.evDay = d; th.sim.day = (th.sim.day || 1) + 1; save();
    let r = null;
    try {
      r = await ask("FREE MODE daily event for an interactive romance story.\n" + th.setting + "\nCAST: " + th.cast.map(id => (ch(id) || {}).n).join(", ") +
        "\nRECENT:\n" + th.msgs.slice(-8).map(m => String(m.txt || "").slice(0, 120)).join("\n") +
        "\nA new day begins. Write ONE short narration (2-3 sentences) of something new that happens today because of this world and these people (a visitor, a secret slipping out, an invitation, trouble). End on a hook. Do not write the player's actions." +
        "\nReturn JSON {\"event\":\"...\"} in " + lang() + " only.", { modelTier: "default", timeout: 25000, optional: true });
    } catch (_) {}
    if (!r || !r.event) return;
    th.msgs.push({ who: "n", k: "act", txt: LZ("【第 " + th.sim.day + " 天】", "[Day " + th.sim.day + "] ") + String(r.event), at: Date.now() }); th.at = Date.now(); save();
    if (curT === th.id) { try { renderChat(); scrollChat(); } catch (_) {} }
  }

  /* ---------- 回复：沿用现有群聊引擎，只管免费轮数和背景 ---------- */
  if (typeof reply === "function") {
    const R0 = reply;
    reply = async function (th, ctx) {
      if (!th || !th.sim) return R0.apply(this, arguments);
      try { th.setting = String(th.setting || "").replace(/\n?LANGUAGE:[^\n]*$/, "") + "\n" + langRule(); } catch (_) {}
      const user = ctx && ctx.kind === "user";
      /* 2026-12-06 老板定价：作者测试自己做的模拟器，每个存档前 100 轮免费，不占玩家那一次性 30 轮、不扣钻；玩家照旧 30 轮免费、之后每 10 轮 1 💎 */
      const own290 = (() => { try { const w = typeof wd === "function" ? wd(th.sim.wid || th.wid) : null; return !!(w && !w.community && !w.official); } catch (_) { return false; } })();
      if (user && own290 && ((th.sim.test290 || 0) < 100 || ctx._retry185)) {
        if (!ctx._retry185) { th.sim.test290 = (th.sim.test290 || 0) + 1; if (th.sim.test290 === 1) { try { toast(LZ("作者测试：你自己做的模拟器，前 100 轮免费", "Creator test: your own simulator, first 100 turns free")); } catch (_) {} } }
        SIM.free = true; save();
      } else if (user) {
        const c = cnt(); if (!ctx._retry185) c.n++;
        /* 2026-12-01 老板：30 轮用完之后扣钻 ⇒ 每 10 轮 1 💎（这 10 轮里不再扣 AI 次数）；钻不够弹充值，这一轮不回复 */
        if (c.n > FREE) {
          const blk = Math.floor((c.n - FREE - 1) / 10); c.paid = c.paid || 0;
          if (blk >= c.paid) {
            if (c.n === FREE + 1) { try { toast(LZ(FREE + " 轮免费体验用完了，之后每 10 轮 2 💎", "Your " + FREE + " free turns are used — then 2 💎 per 10 turns")); } catch (_) {} }
            let ok = false; try { ok = typeof spend === "function" ? spend(2, "sim")   /* 2026-12-06 老板同意：模拟器每 10 轮 1 → 2（显示为 200 钻），原价扣掉首充翻倍后贴着成本 */ : true; } catch (_) {}
            if (!ok) { if (!ctx._retry185) c.n--; save(); return false; }
            c.paid = blk + 1;
          }
        }
        SIM.free = true; save();
      }
      try { return await R0.apply(this, arguments); }
      finally { SIM.free = false; try { bgForPlace(th); save(); } catch (_) {} }
    };
  }
  if (typeof useUnits === "function") { const U0 = useUnits; useUnits = function () { if (SIM.free) return true; return U0.apply(this, arguments); }; }
  if (typeof aiGate === "function") { const A0 = aiGate; aiGate = function () { if (SIM.free) return true; try { const th = S.threads[curT]; if (th && th.sim) return true; /* sim190：自由模式自己收费（免费 30 轮，之后每 10 轮 1 💎） */ } catch (_) {} return A0.apply(this, arguments); }; }

  /* ---------- 入口：每部剧的「你想怎么玩？」里加「🎲 自由模式」 ---------- */
  const note = wid => { if (wid) { SIM.wid = wid; SIM.at = Date.now(); } };
  if (typeof startSheet === "function") { const s0 = startSheet; startSheet = function (wid) { note(wid); return s0.apply(this, arguments); }; }
  if (typeof start98 === "function") { const s1 = start98; start98 = function (wid) { note(wid); return s1.apply(this, arguments); }; }
  if (typeof authoredStartSheet98 === "function") { const s2 = authoredStartSheet98; authoredStartSheet98 = function (wid) { note(wid); return s2.apply(this, arguments); }; }
  document.addEventListener("click", e => { const x = e.target.closest && e.target.closest("[data-newt],[data-pkstart]"); if (x) note(x.dataset.newt || x.dataset.pkstart); }, true);
  function inject(sh) {
    if (!sh || sh.querySelector(".sim184opt")) return;
    const txt = sh.textContent || "";
    if (!/你想怎么玩|你想怎麼玩|How do you want to play/.test(txt)) return;
    let wid = SIM.wid && Date.now() - SIM.at < 15000 ? SIM.wid : null;
    if (!wid) { const g = sh.querySelector("[data-b98go]"); if (g) wid = g.dataset.b98go.split("|")[0]; }
    if (!wid || !wd(wid)) return;
    const has = !!storyThread(wid);
    const html = '<div class="sim184opt" style="margin-top:12px;display:flex;flex-direction:column;gap:8px">' +
      '<button class="opt" data-sim184go="' + E(wid) + '"><span class="ic">🎲</span><span class="grow"><b>' + LZ("自由模式", "Free mode") + '</b><span>' + LZ("没有剧本和选项，想做什么都行；AI 演整个世界和所有角色", "No script, no choices — do anything; AI plays the whole world and cast") + '</span></span></button>' +
      (has ? '<button class="opt" data-sim184go="' + E(wid) + '" data-sim184cont="1"><span class="ic">🎲</span><span class="grow"><b>' + LZ("自由模式 · 接着我的剧本进度", "Free mode · continue from my story") + '</b><span>' + LZ("把剧本里最近发生的事带进来，从那里自由发展", "Brings in what just happened in the story and goes free from there") + '</span></span></button>' : '') +
      '<small class="xs faint">' + LZ("前 " + FREE + " 轮免费体验，之后每 10 轮 2 💎", "First " + FREE + " turns free, then 2 💎 per 10 turns") + '</small></div>';
    const st = sh.querySelector(".sheet-card .stack");
    if (st) st.insertAdjacentHTML("afterend", html);
    else { const card = sh.querySelector(".sheet-card"); if (card) card.insertAdjacentHTML("beforeend", html); }
  }
  try {
    const go = () => { const dev = document.getElementById("dev") || document.body; new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1 && n.classList && n.classList.contains("sheet")) setTimeout(() => inject(n), 0); }).observe(dev, { childList: true }); };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
  } catch (_) {}
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-sim184go]"); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    (SIM.pick || start)(b.dataset.sim184go, b.dataset.sim184cont === "1");
  }, true);

  /* ---------- 对话页：状态条 + 背景 + 每日事件 ---------- */
  try {
    if (window.UI && typeof UI.add === "function") UI.add("sim184", th => {
      if (!th || !th.sim) return;
      const head = document.querySelector("#s-chat .chead"); if (!head) return;
      let bar = head.querySelector(".sim184bar");
      const t = LZ("第 " + (th.sim.day || 1) + " 天", "Day " + (th.sim.day || 1)) + (th.status && th.status.time ? " · " + th.status.time : "") + (th.status && th.status.place ? " · " + th.status.place : "");
      if (!bar) { head.insertAdjacentHTML("beforeend", '<div class="sim184bar"></div>'); bar = head.querySelector(".sim184bar"); }
      if (bar.textContent !== "🎲 " + t) bar.textContent = "🎲 " + t;
      const box = document.getElementById("cbImg");
      if (th.sim.bg && box && box.dataset.scene !== th.sim.bg && box.dataset.sceneSrc !== th.sim.bg) setBg(th, th.sim.bg);
      if (th.sim.evDay !== today()) setTimeout(() => dailyEvent(th), 400);
    });
    const st = document.createElement("style");
    st.textContent = ".sim184bar{font-size:12px;opacity:.8;padding:4px 2px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}";
    document.head.appendChild(st);
  } catch (_) {}

  /* ---------- 「…」菜单 ---------- */
  try {
    if (window.SHEET && typeof SHEET.add === "function") SHEET.add("menu", "sim184", "top", function () {
      const th = S.threads[curT]; if (!th || !th.sim) return "";
      return '<div style="display:flex;flex-direction:column;gap:6px;margin-bottom:8px">' +
        '<button class="opt" data-sim184m="restart"><span class="grow"><b>🎲 ' + LZ("重开一局自由模式", "Start a new free-mode run") + '</b></span></button>' +
        '<button class="opt" data-sim184m="script"><span class="grow"><b>📖 ' + LZ("回到剧本模式", "Back to story mode") + '</b></span></button></div>';
    });
  } catch (_) {}
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-sim184m]"); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const th = S.threads[curT]; if (!th || !th.sim) return;
    try { closeSheet(); } catch (_) {}
    if (b.dataset.sim184m === "restart") start(th.sim.wid, false);
    else { try { const ex = storyThread(th.sim.wid); if (ex) openThread(ex.id); else startSheet(th.sim.wid); } catch (_) {} }
  }, true);
})();

/* ===== 2026-11-30 回复语言兜底（lang185）=====
   老板：「中文就全中文，英文就全英文」。实测模型偶尔会在中文回复里夹一句英文动作、甚至一个韩文词（「당연히是我」）。
   ⇒ 每次 AI 回复完，检查这一轮新出来的角色台词 / 动作 / 旁白：夹了别的语言的那几句，马上让模型按当前界面语言重写一遍再显示。
   人名（Riven、Lucas…）不算夹杂；只有成句的外语或别的文字才改。所有剧情、聊天、自由模式都生效。 */
(function () {
  "use strict";
  const LN = { zh: "Simplified Chinese", en: "English", ja: "Japanese", ko: "Korean", es: "Spanish" };
  const cur = () => { try { return CL() || "en"; } catch (_) { return "en"; } };
  const HANGUL = /[가-힯]/, KANA = /[぀-ヿ]/, HAN = /[一-鿿]/;
  const LATIN_SENT = /[A-Za-z]{2,}(?:[\s,'’-]+[A-Za-z]{2,}){3,}/; /* 连着 4 个以上英文单词才算一句英文，单个人名不算 */
  function bad(txt, l) {
    const s = String(txt || ""); if (!s) return false;
    if (l === "zh") return HANGUL.test(s) || KANA.test(s) || LATIN_SENT.test(s);
    if (l === "ja") return HANGUL.test(s) || (LATIN_SENT.test(s) && !KANA.test(s) && !HAN.test(s));
    if (l === "ko") return KANA.test(s) || (HAN.test(s) && !HANGUL.test(s)) || (LATIN_SENT.test(s) && !HANGUL.test(s));
    return HAN.test(s) || HANGUL.test(s) || KANA.test(s); /* en / es */
  }
  async function fix(th, from) {
    const l = cur(), idx = [];
    th.msgs.slice(from).forEach((m, i) => { if (m && m.who !== "me" && m.who !== "sys" && typeof m.txt === "string" && bad(m.txt, l)) idx.push(from + i); });
    if (!idx.length) return;
    let r = null;
    try {
      r = await ask("Rewrite each line ENTIRELY in " + (LN[l] || "English") + ". Keep the meaning, tone, the grammatical person (I / he) and every name exactly (names may stay as they are). Do not add or drop anything.\nLINES: " + JSON.stringify(idx.map(i => th.msgs[i].txt)) +
        "\nReturn JSON {\"lines\":[...]} with the same number of lines in the same order.", { modelTier: "default", timeout: 20000, optional: true });
    } catch (_) {}
    const out = r && Array.isArray(r.lines) && r.lines.length === idx.length ? r.lines : null; if (!out) return;
    let n = 0;
    idx.forEach((i, k) => { const v = String(out[k] || "").trim(); if (v && !bad(v, l)) { th.msgs[i].txt = v; n++; } });
    if (!n) return;
    try { save(); } catch (_) {}
    if (curT === th.id) { try { renderChat(); scrollChat(); } catch (_) {} }
    try { track && track("lang185_fix", { n, l }); } catch (_) {}
  }
  /* 2026-11-30 老板截图：自由模式里连着三条「回覆暫時失敗，你的話已保留。請點重試。」
     原因：人多（八位王子）时模型偶尔输出被截断、格式不对，这一轮就判失败。⇒ 失败时先自动再试一次（玩家看不到失败提示），第二次还不行才显示「请点重试」。 */
  if (typeof reply === "function") {
    const R0 = reply;
    const once = async function (self, args) {
      const th = args[0], from = th && Array.isArray(th.msgs) ? th.msgs.length : 0;
      try { return await R0.apply(self, args); }
      finally { try { if (th && Array.isArray(th.msgs) && th.msgs.length > from) fix(th, from); } catch (_) {} }
    };
    reply = async function (th, ctx, silent) {
      const from = th && Array.isArray(th.msgs) ? th.msgs.length : 0;
      const res = await once(this, arguments);
      try {
        const last = th && th.msgs && th.msgs[th.msgs.length - 1];
        if (res === false && !silent && th.replyFailed && th.msgs.length > from && last && last.who === "sys" && last.k === "warn" && !(ctx && ctx._retry185)) {
          th.msgs.pop(); th.replyFailed = false;
          const rb = document.querySelector("[data-reply-retry]"); if (rb) rb.remove();
          try { save(); if (curT === th.id) renderChat(); } catch (_) {}
          await new Promise(r => setTimeout(r, 800));
          try { track && track("reply_autoretry185", { wid: th.wid || (th.sim && th.sim.wid) || "" }); } catch (_) {}
          return await once(this, [th, Object.assign({}, ctx || {}, { _retry185: 1 }), silent]);
        }
      } catch (_) {}
      return res;
    };
  }
})();

/* ===== 2026-11-30 「我的作品」去掉假数据（real187）=====
   老板截图：「Adrian Cole · 创建角色 · 47 次游玩 · 已赚 $0.11」问「这是真的吗」。
   不是真的：老代码按「发布后过了多少分钟 × 1.7」编出游玩次数，再按次数算收益，右上角标着「演示数据」。
   ⇒ 改成只显示真实数据：作品发布到社区的，显示服务器上的真实游玩次数；没发布的写「还没发布到社区，暂无游玩数据」。
     不再显示编出来的收益和「演示数据」标签。 */
(function () {
  "use strict";
  if (typeof renderCreate !== "function") return;
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const LZ = (zh, en) => Z() ? zh : en;
  let mine = null, at = 0;
  async function load() {
    if (mine && Date.now() - at < 120000) return mine;
    at = Date.now();
    /* 没登录 / 网络失败时也要有结果，不能一直显示「加载中」 */
    try { const r = await capi("/works?mine=1"); mine = (r && r.ok && r.j && r.j.works) || mine || []; } catch (_) { mine = mine || []; }
    return mine || [];
  }
  const norm = s => String(s || "").replace(/\s+/g, "").toLowerCase();
  function fix() {
    const scr = document.querySelector("#s-main") || document;
    scr.querySelectorAll("span.xs.faint").forEach(x => { if (/^(演示数据|演示數據|Demo data|デモ数値|데모 수치|Cifras de demo)$/i.test(x.textContent.trim())) x.remove(); });
    scr.querySelectorAll(".card p.xs.faint").forEach(p => {
      if (p.dataset.real187) return;
      const txt = p.textContent || "";
      if (!p.dataset.kind187) { if (!/\$\d+\.\d\d\s*$/.test(txt)) return; p.dataset.kind187 = txt.split(" · ")[0]; }
      const card = p.closest(".card"), title = card && card.querySelector("b") ? card.querySelector("b").textContent : "";
      const kind = p.dataset.kind187;
      const pub = (mine || []).find(m => norm(m.title) === norm(title) || norm((m.en && m.en.title) || "") === norm(title));
      p.textContent = kind + " · " + (pub ? LZ((pub.plays || 0) + " 次游玩", (pub.plays || 0) + " plays") + (pub.status === "private" ? LZ("（🔒 仅自己可见）", " (🔒 only me)") : pub.status && pub.status !== "live" ? LZ("（审核中）", " (in review)") : "")
        : (mine ? LZ("还没发布到社区，暂无游玩数据", "Not published to the community yet — no plays") : LZ("游玩数据加载中…", "Loading plays…")));
      if (mine) p.dataset.real187 = "1";
    });
  }
  const R = renderCreate;
  renderCreate = function () {
    const r = R.apply(this, arguments);
    try { fix(); } catch (_) {}
    load().then(() => { try { fix(); } catch (_) {} });
    return r;
  };
})();

/* ===== 2026-11-30 搜索结果只放线上真实存在的剧（srch188）=====
   老板截图：搜「冰场」出来一张《冰場之外》，图片不显示，标签还是老的（#慢熱 #運動戀愛）。
   原因：搜索会把这台手机以前装过的官方剧也列进去；《冰场之外》已经不在线上（服务器作品列表里没有了），
   手机里留的是旧副本 —— 封面链接已经失效，标签也是当时的老标签。
   ⇒ 搜索时：本机装过、但线上已经没有的官方剧不再列出来；线上还在的，用线上最新的封面和标签。
     已经在玩的进度不受影响（聊天列表里照常能打开）。 */
(function () {
  "use strict";
  if (typeof renderDiscRes !== "function" || typeof allWorlds !== "function") return;
  let live = null, at = 0, busy = null;
  function load() {
    if (live && Date.now() - at < 300000) return Promise.resolve(live);
    if (busy) return busy;
    busy = fetch("/api/works?limit=200&alllang=1").then(r => r.ok ? r.json() : null).then(j => {
      if (j && Array.isArray(j.works)) { live = new Map(j.works.map(w => [w.id, w])); at = Date.now(); }
      return live;
    }).catch(() => live).finally(() => { busy = null; });
    return busy;
  }
  load();
  const official = w => !!(w && w.community && (w.official76 || w.bible98 || w.official));
  const AW = allWorlds;
  const R0 = renderDiscRes;
  renderDiscRes = function () {
    if (!live) { load().then(() => { try { if (document.getElementById("discRes")) R0.apply(this, arguments); } catch (_) {} }); }
    const saved = allWorlds;
    allWorlds = function () {
      const L = AW.apply(this, arguments);
      if (!live) return L;
      return L.filter(w => !official(w) || live.has(w.community)).map(w => {
        if (!official(w)) return w;
        const s = live.get(w.community); if (!s) return w;
        const tags = Array.isArray(s.tags) && s.tags.length ? s.tags : w.tags;
        return Object.assign(Object.create(Object.getPrototypeOf(w)), w, { tags });
      });
    };
    try { return R0.apply(this, arguments); }
    finally {
      allWorlds = saved;
      try {
        /* 线上封面：本机副本的封面失效时换成线上封面 */
        if (live) document.querySelectorAll("#discRes [data-story]").forEach(b => {
          const w = wd(b.dataset.story), s = w && live.get(w.community), img = b.querySelector(".art img");
          if (s && s.cover && img && img.getAttribute("src") !== s.cover) img.setAttribute("src", s.cover);
        });
      } catch (_) {}
    }
  };
})();

/* ===== 2026-12-01 私密发布（priv190）=====
   老板：「可以加一个私密发布嘛，方便测试调试一下」。
   ⇒ 所有「发布到 MIRU」按钮上方加一个勾选框「仅自己可见」。勾上后发布请求带 private:true，服务器把作品存成 status='private'：
     首页、发现、搜索、排行都只查 status='live'，所以别人看不到；作者自己在「我的作品」里照常能打开、能玩、能测试。
     想正式公开时，取消勾选再点一次发布就行。勾选状态记在本机。 */
(function () {
  "use strict";
  const K = "miru_pub_private";
  const on = () => { try { return localStorage.getItem(K) === "1"; } catch (_) { return false; } };
  const set = v => { try { localStorage.setItem(K, v ? "1" : "0"); } catch (_) {} };
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const say = m => { try { if (typeof toast === "function") toast(m); } catch (_) {} };
  const F = window.fetch;
  window.fetch = async function (u, o) {
    try {
      const url = typeof u === "string" ? u : (u && u.url) || "";
      if (/\/api\/works(\?|$)/.test(url) && o && String(o.method || "").toUpperCase() === "POST" && typeof o.body === "string" && on()) {
        const b = JSON.parse(o.body);
        if (b && b.op === "publish") {
          b.private = true;
          const r = await F.call(this, u, Object.assign({}, o, { body: JSON.stringify(b) }));
          try { r.clone().json().then(j => { if (j && j.status === "private") setTimeout(() => say(Z() ? "🔒 已私密发布：只有你自己能看到，在「我的作品」里打开测试" : "🔒 Published privately — only you can see it. Open it from My Works."), 600); }).catch(() => {}); } catch (_) {}
          return r;
        }
      }
    } catch (_) {}
    return F.apply(this, arguments);
  };
  const css = document.createElement("style");
  css.textContent = ".priv190{display:flex;gap:8px;align-items:flex-start;margin:10px 0 8px;font-size:13px;line-height:1.5;opacity:.92;cursor:pointer;text-align:left}.priv190 input{margin-top:3px;flex:none}";
  document.head.appendChild(css);
  function inject() {
    document.querySelectorAll("button").forEach(b => {
      if (b.dataset.priv190) return;
      const t = (b.textContent || "").trim();
      if (!/(发布到 ?MIRU|發布到 ?MIRU|Publish to MIRU)/i.test(t)) return;
      b.dataset.priv190 = "1";
      const lab = document.createElement("label"); lab.className = "priv190";
      const cb = document.createElement("input"); cb.type = "checkbox"; cb.checked = on(); cb.onchange = () => set(cb.checked);
      const sp = document.createElement("span");
      sp.textContent = Z() ? "🔒 仅自己可见（私密发布，方便测试；别人在首页、发现、搜索里都看不到）" : "🔒 Only me (private publish for testing — hidden from Home, Discover and Search)";
      lab.append(cb, sp);
      b.parentNode && b.parentNode.insertBefore(lab, b);
    });
  }
  let tm = 0;
  new MutationObserver(() => { clearTimeout(tm); tm = setTimeout(inject, 250); }).observe(document.documentElement, { childList: true, subtree: true });
  inject();
})();

/* ===== 2026-12-01 创作页顶部「作者中心」入口（auth190）=====
   老板截图（创作页）：「这里可以增加一个作者查看我的作品吗，原来在我的那里，是不是放在这里更合适」。
   ⇒ 创作页最上面加一张「作者中心 · 我的作品」卡：显示发布到社区的作品数（公开 / 仅自己可见 / 审核中）和总游玩次数，
     点一下滚到下面「我的作品」那一栏。「我的」页原来的入口不动。 */
(function () {
  "use strict";
  if (typeof renderCreate !== "function") return;
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  let mine = null, at = 0, busy = null;
  function load() {
    if (mine && Date.now() - at < 60000) return Promise.resolve(mine);
    if (busy) return busy;
    busy = (async () => { try { const r = await capi("/works?mine=1"); if (r && r.ok && r.j) { mine = r.j.works || []; at = Date.now(); } } catch (_) {} busy = null; return mine; })();
    return busy;
  }
  const css = document.createElement("style");
  css.textContent = ".auth190{display:flex;align-items:center;gap:12px;width:100%;margin:6px 0 4px;padding:14px 16px;border-radius:16px;border:1px solid rgba(255,255,255,.12);background:linear-gradient(135deg,rgba(158,123,255,.18),rgba(255,140,180,.10));color:inherit;text-align:left;cursor:pointer}.auth190 b{display:block;font-size:15px}.auth190 small{display:block;opacity:.75;font-size:12.5px;margin-top:2px}.auth190 i{font-style:normal;font-size:26px}.auth190 em{margin-left:auto;font-style:normal;opacity:.6}";
  document.head.appendChild(css);
  function worksSec() {
    let w = "我的作品"; try { w = t("cre.works"); } catch (_) {}
    return [...document.querySelectorAll(".eyebrow")].find(e => (e.textContent || "").trim() === w || /^(我的作品|我的作品|My works|My Works)$/.test((e.textContent || "").trim()));
  }
  function paint() {
    const sec = worksSec(); if (!sec) return;
    const host = sec.closest(".sec"); const root = host && host.parentNode; if (!root || root.querySelector(".auth190")) return;
    const b = document.createElement("button"); b.className = "auth190"; b.type = "button";
    const ic = document.createElement("i"); ic.textContent = "📚";
    const tx = document.createElement("span"); const h = document.createElement("b"); const s = document.createElement("small");
    h.textContent = Z() ? "作者中心 · 我的作品" : "Creator Center · My Works";
    const L = mine || [];
    const pub = L.filter(x => x.status === "live").length, pri = L.filter(x => x.status === "private").length, rev = L.filter(x => x.status !== "live" && x.status !== "private").length;
    const plays = L.reduce((a, x) => a + (Number(x.plays) || 0), 0);
    s.textContent = mine == null ? (Z() ? "正在读取你发布的作品…" : "Loading your published works…")
      : !L.length ? (Z() ? "还没有发布到社区的作品。写好之后点「发布到 MIRU」，可以先选仅自己可见" : "Nothing published yet. You can publish privately first to test.")
      : (Z() ? ("公开 " + pub + " · 仅自己可见 " + pri + " · 审核中 " + rev + " · 共 " + plays + " 次游玩") : (pub + " public · " + pri + " private · " + rev + " in review · " + plays + " plays"));
    tx.append(h, s); const em = document.createElement("em"); em.textContent = "›";
    b.append(ic, tx, em);
    b.onclick = () => { const x = worksSec(); if (x) x.scrollIntoView({ behavior: "smooth", block: "start" }); };
    root.insertBefore(b, root.firstChild);
  }
  const R = renderCreate;
  renderCreate = function () {
    const r = R.apply(this, arguments);
    try { paint(); } catch (_) {}
    load().then(() => { try { const o = document.querySelector(".auth190"); if (o) o.remove(); paint(); } catch (_) {} });
    return r;
  };
})();

/* ===== 2026-12-01 回复长度按剧情自动切换 + 台词加粗短段落（len190）=====
   老板：参考 Tipsy / 星野这类长回复，「按剧情自动切换：日常对话短、剧情节点中长、高光时刻长」，「排版也按你说的做」，再加一个玩家设置。
   ⇒ 1) 每次 AI 回复前判断这一轮是什么时刻：
        日常 → 2～4 段，每段短（聊天的来回感）；
        剧情节点（刚换场景 / 刚出系统提示 / 玩家写了一大段）→ 4～7 段，旁白可以两三句；
        高光（告白、吻、真相、分手、结局这类）→ 6～10 段，氛围和情绪写足。
      2) 「…」菜单里加「回复长度：简短 / 适中 / 沉浸」。简短 = 永远短；适中 = 自动切换（默认）；沉浸 = 自动切换但整体再长一档。
      3) 排版：角色说的话（引号里的）加粗；很长的旁白每两句断一段，手机上不会一整块。
      不额外扣钻，只改提示词里的篇幅要求。 */
(function () {
  "use strict";
  if (typeof ask !== "function" || typeof reply !== "function") return;
  const K = "miru_len190";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const mode = () => { try { return localStorage.getItem(K) || "mid"; } catch (_) { return "mid"; } };
  const setMode = v => { try { localStorage.setItem(K, v); } catch (_) {} };
  const HL = /(告白|表白|喜欢你|爱你|吻|亲你|亲了|接吻|分手|真相|秘密|结局|求婚|在一起|我愿意|永别|别走|kiss|love you|i love|confess|truth|secret|break up|propose|marry|ending|stay with me|don't go)/i;
  let cur = null;
  function level(th) {
    const m = mode(); if (m === "short") return 0;
    let lv = 0;
    try {
      const L = (th && Array.isArray(th.msgs)) ? th.msgs : [];
      let me = null, k = L.length - 1; for (; k >= 0; k--) if (L[k] && L[k].who === "me") { me = L[k]; break; }
      const txt = String((me && me.txt) || "");
      if (HL.test(txt)) lv = 2;
      else {
        const recent = L.slice(Math.max(0, L.length - 6));
        const sceneTurn = recent.some(x => x && (x.who === "sys" || x.k === "scene" || x.k === "chapter" || x.k === "event"));
        if (sceneTurn || txt.length >= (Z() ? 40 : 110)) lv = 1;
      }
      const tail = L.slice(Math.max(0, L.length - 3)).map(x => String((x && x.txt) || "")).join(" ");
      if (lv < 2 && /(结局|最终章|ENDING|Ending|【结局)/.test(tail)) lv = 2;
    } catch (_) {}
    if (m === "long") lv = Math.min(2, lv + 1);
    return lv;
  }
  const RULE = [
    "beats: 2 to 4 items, each under 30 words. Keep it light and quick like texting back and forth; one short narration beat at most.",
    "beats: 4 to 7 items, each under 42 words. This is a scene turn: narration beats may run two or three sentences (one sensory detail, one small physical action, emotion shown through the body).",
    "beats: 6 to 10 items, each under 60 words. This is a key emotional moment: let it breathe. Rich narration with atmosphere and body language, the character's lines charged with feeling, a pause before the most important line. Still never write the user's actions or feelings."
  ];
  const TOK = [1200, 1900, 2700];
  const A0 = ask;
  ask = function (prompt, opts) {
    try {
      if (typeof prompt === "string" && /"beats"\s*:/.test(prompt) && /beats: \d+ to \d+ items, each under \d+ words;?/.test(prompt)) {
        const lv = level(cur);
        prompt = prompt.replace(/beats: \d+ to \d+ items, each under \d+ words;?/, RULE[lv] + " ");
        opts = Object.assign({}, opts || {});
        opts.maxTokens = Math.max(Number(opts.maxTokens) || 0, TOK[lv]);
        if (lv === 2) opts.timeout = Math.max(Number(opts.timeout) || 0, 45000);
        try { track && track("len190", { lv, m: mode() }); } catch (_) {}
      }
    } catch (_) {}
    return A0.call(this, prompt, opts);
  };
  const R0 = reply;
  reply = async function (th) { cur = th; try { return await R0.apply(this, arguments); } finally { if (cur === th) cur = null; } };

  /* 设置：「…」菜单 */
  const css = document.createElement("style");
  css.textContent = ".len190{padding:6px 2px 10px}.len190 .ttl{font-size:12.5px;opacity:.7;margin:0 4px 6px}.len190 .row{display:flex;gap:8px}.len190 button{flex:1;padding:9px 6px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:transparent;color:inherit;font-size:13.5px}.len190 button.on{background:rgba(158,123,255,.28);border-color:rgba(158,123,255,.7);font-weight:600}.len190 small{display:block;font-size:11.5px;opacity:.65;margin:6px 4px 0}"
    + "#msgs .bubble b.q190{font-weight:700}#msgs .bubble .p190{display:block;height:.55em}";
  document.head.appendChild(css);
  const LBL = () => Z() ? [["short", "简短"], ["mid", "适中"], ["long", "沉浸"]] : [["short", "Short"], ["mid", "Balanced"], ["long", "Immersive"]];
  const HINT = () => ({ short: Z() ? "每次都短短几句，像聊天一样来回快" : "Always a few quick lines, like texting", mid: Z() ? "日常短、剧情节点中长、告白和结局这种高光时刻写长（推荐）" : "Short for everyday talk, longer at story turns and big moments (recommended)", long: Z() ? "整体更长、更像在看小说" : "Longer overall, more like reading a novel" })[mode()];
  if (window.SHEET && typeof SHEET.add === "function") SHEET.add("menu", "len190", "top", function () {
    return ""; /* 2026-12-04：合并进 sk263 的「篇幅与视角」，不再单独显示 */
    return '<div class="len190"><div class="ttl">' + (Z() ? "回复长度" : "Reply length") + '</div><div class="row">' +
      LBL().map(([k, v]) => '<button data-len190="' + k + '" class="' + (mode() === k ? "on" : "") + '">' + v + '</button>').join("") + '</div><small>' + HINT() + '</small></div>';
  });
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-len190]"); if (!b) return;
    e.stopImmediatePropagation(); e.preventDefault();
    setMode(b.dataset.len190);
    const box = b.closest(".len190"); if (box) { box.querySelectorAll("[data-len190]").forEach(x => x.classList.toggle("on", x === b)); const s = box.querySelector("small"); if (s) s.textContent = HINT(); }
  }, true);

  /* 排版：引号里的台词加粗；长旁白每两句断一段 */
  const QRE = /(“[^”]{1,200}”|「[^」]{1,200}」|"[^"\n]{2,200}")/g;
  function fmt(root) {
    root.querySelectorAll("#msgs .bubble:not([data-l190])").forEach(bub => {
      bub.dataset.l190 = "1";
      if (bub.closest(".m-row.me,.pkme")) return; /* 玩家自己的话不动；沉浸阅读模式的旁白框（.m-box.ctx）没有 .m-row 外层，也要处理 */
      const walker = document.createTreeWalker(bub, NodeFilter.SHOW_TEXT, { acceptNode: n => (n.parentNode && /^(B|STRONG|SMALL|BUTTON)$/.test(n.parentNode.nodeName)) || n.parentNode.closest(".bubn,.m-who") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
      const nodes = []; let n; while ((n = walker.nextNode())) nodes.push(n);
      nodes.forEach(tn => {
        const s = tn.nodeValue; if (!s || s.length < 4) return;
        const hasQ = QRE.test(s); QRE.lastIndex = 0;
        const sents = s.match(/[^。！？!?.…]+[。！？!?.…」”"]*/g) || [s];
        const long = s.length > (/[一-鿿]/.test(s) ? 90 : 240) && sents.length >= 3;
        if (!hasQ && !long) return;
        const frag = document.createDocumentFragment();
        const chunks = [];
        if (long) { for (let i = 0; i < sents.length; i += 2) chunks.push(sents.slice(i, i + 2).join("")); } else chunks.push(s);
        chunks.forEach((c, ci) => {
          if (ci) frag.appendChild(Object.assign(document.createElement("span"), { className: "p190" }));
          let last = 0; c.replace(QRE, (m, _g, off) => { if (off > last) frag.appendChild(document.createTextNode(c.slice(last, off))); const b = document.createElement("b"); b.className = "q190"; b.textContent = m; frag.appendChild(b); last = off + m.length; return m; });
          if (last < c.length) frag.appendChild(document.createTextNode(c.slice(last)));
        });
        tn.parentNode.replaceChild(frag, tn);
      });
    });
  }
  if (window.UI && typeof UI.add === "function") UI.add("len190", () => { try { fmt(document); } catch (_) {} });
  let tm = 0;
  new MutationObserver(() => { clearTimeout(tm); tm = setTimeout(() => { try { fmt(document); } catch (_) {} }, 120); }).observe(document.documentElement, { childList: true, subtree: true });
})();

/* ===== 2026-12-01 「我的」页加原生「App 设置与每日提醒」入口（hub190）=====
   Uptodown 审核：「只是网页壳」不收。新安装包里加了原生设置页（每日剧情提醒通知、固定到桌面、系统分享、离线状态）。
   新安装包启动网址带 hub=1 → 记下来；只有在这样的安装包里，「我的」页才显示这个入口（网页版和旧安装包都不显示）。点了跳 miru-app://settings。 */
(function () {
  "use strict";
  try { if (new URLSearchParams(location.search).get("hub") === "1") localStorage.setItem("miru_hub", "1"); } catch (_) {}
  if (typeof renderMe !== "function") return;
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const css = document.createElement("style");
  css.textContent = ".hub190{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:16px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:inherit;text-decoration:none}.hub190 i{font-style:normal;font-size:22px}.hub190 b{display:block;font-size:15px}.hub190 small{display:block;opacity:.7;font-size:12.5px}.hub190 em{margin-left:auto;font-style:normal;opacity:.6}";
  document.head.appendChild(css);
  const R = renderMe;
  renderMe = function (v) {
    const r = R.apply(this, arguments);
    try {
      let on = false; try { on = localStorage.getItem("miru_hub") === "1"; } catch (_) {}
      const sc = v && v.querySelector && v.querySelector(".scroll");
      if (on && sc && !sc.querySelector(".hub190")) {
        const a = document.createElement("a"); a.className = "hub190"; a.href = "miru-app://settings";
        const i = document.createElement("i"); i.textContent = "🔔";
        const s = document.createElement("span"); const b = document.createElement("b"); const m = document.createElement("small");
        b.textContent = Z() ? "App 设置与每日提醒" : "App settings & daily reminder";
        m.textContent = Z() ? "每天提醒你回来看下一章 · 固定到桌面 · 分享" : "Daily story reminder · pin to home screen · share";
        s.append(b, m); const e = document.createElement("em"); e.textContent = "›";
        a.append(i, s, e);
        sc.insertBefore(a, sc.children[1] || null);
      }
    } catch (_) {}
    return r;
  };
})();

/* ===== 2026-12-01 自由模式升级成「模拟器」（sim190）=====
   老板：「自由模式和别人网站的模拟器差距很大」，并点名要做：选身份、关系值、查看记忆、里程碑 / 阶段大事件、30 轮之后扣钻、创作者编辑器。
   这一块在 sim184 的基础上加：
   1) 开局先选身份：我自己（我的角色卡）/ 剧里的身份 / 自定义一个身份。
   2) 状态面板（HUD）：顶部可展开，显示第几天、时间、地点，和每个角色的好感度、关系阶段、此刻心情。
   3) 世界书：聊到某个人 / 某个地方 / 作者写的关键词时，自动把对应设定放进这一轮的提示词，聊久了也不跑偏。
      作者在专业版编辑器「模拟器」页写的世界书、规则、事件池（pack.sim）优先使用。
   4) 回忆录：每 10 轮自动把这段压成一条「卷」，「…」菜单里能翻看（最近动态 + 已完结的卷 + AI 记住的事）。
   5) 关系里程碑：和某个角色升到新阶段时，解锁一张这部剧的插图（换成背景）并发一张卡。
   6) 阶段大事件：每 25 轮来一次大转折，并生成一张「你的故事到目前为止」卡片，可以分享。
   7) 收费：每天前 30 轮免费；之后每 10 轮扣 1 💎（钻不够会弹充值），这 10 轮里不再另扣 AI 次数。 */
(function () {
  "use strict";
  const SIM = window.SIM184; if (!SIM || typeof reply !== "function") return;
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const LZ = (zh, en) => Z() ? zh : en;
  const E = s => { try { return esc(s); } catch (_) { return String(s || ""); } };
  const L = o => { try { return Lz(o) || ""; } catch (_) { return typeof o === "string" ? o : ""; } };
  const LN = { zh: "Simplified Chinese", en: "English", ja: "Japanese", ko: "Korean", es: "Spanish" };
  const lang = () => { try { return LN[CL()] || "English"; } catch (_) { return "English"; } };
  const simOf = w => { try { return (w && w.pack && w.pack.sim) || (w && w.sim190) || null; } catch (_) { return null; } };

  /* ---------- 1) 选身份 ---------- */
  SIM.pick = function (wid, cont) {
    const w = wd(wid); if (!w) return;
    const p = (typeof persona === "function" ? persona() : {}) || {};
    const def = L(w.you).replace(/\s*·\s*$/, "");
    const cs = simOf(w), ids = (cs && Array.isArray(cs.identities) ? cs.identities : []).slice(0, 4);
    const opt = (k, ic, t, d) => '<button class="opt" data-sim190id="' + k + '"><span class="ic">' + ic + '</span><span class="grow"><b>' + E(t) + '</b><span>' + E(d) + '</span></span></button>';
    sheet('<div class="stack" style="gap:8px"><h3 style="margin:0 0 4px">' + LZ("🎲 你想以谁的身份进入这个世界？", "🎲 Who do you want to be in this world?") + '</h3>' +
      opt("me", "🙋", LZ("我自己", "Myself"), (p.name ? p.name + " · " : "") + LZ("用我的角色卡（名字、外貌、喜好）", "Use my persona card (name, looks, likes)")) +
      (def ? opt("story", "📖", LZ("剧里的身份", "The story's role"), def.slice(0, 60)) : "") +
      ids.map((x, i) => opt("pre" + i, "🎭", L(x.name) || LZ("预设身份", "Preset role"), L(x.desc).slice(0, 60))).join("") +
      opt("custom", "✏️", LZ("自定义一个身份", "Make up a role"), LZ("自己写名字和一句话身份", "Write a name and a one-line role")) +
      '<div class="sim190cus" style="display:none;flex-direction:column;gap:8px"><input class="inp" data-sim190n maxlength="20" placeholder="' + LZ("名字", "Name") + '"><input class="inp" data-sim190d maxlength="80" placeholder="' + LZ("一句话身份，例如：新来的私人医生，25 岁", "One line, e.g. the new private doctor, 25") + '"><button class="btn btn-p" data-sim190id="go">' + LZ("用这个身份开始", "Start as this role") + '</button></div></div>',
      d => { d.dataset.sim190w = wid; d.dataset.sim190c = cont ? "1" : ""; });
  };
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-sim190id]"); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const sh = b.closest(".sheet"); if (!sh) return;
    const wid = sh.dataset.sim190w, cont = sh.dataset.sim190c === "1", k = b.dataset.sim190id, w = wd(wid); if (!w || !SIM.start) return;
    if (k === "custom") { const c = sh.querySelector(".sim190cus"); if (c) { c.style.display = "flex"; const n = c.querySelector("[data-sim190n]"); n && n.focus(); } return; }
    let ident = null;
    if (k === "me") ident = { mode: "me" };
    else if (k === "story") ident = { mode: "story" };
    else if (/^pre\d$/.test(k)) { const x = (simOf(w).identities || [])[+k.slice(3)] || {}; ident = { mode: "custom", name: L(x.name), you: L(x.desc) }; }
    else if (k === "go") {
      const n = (sh.querySelector("[data-sim190n]") || {}).value || "", d = (sh.querySelector("[data-sim190d]") || {}).value || "";
      if (!n.trim()) { try { toast(LZ("先写一个名字", "Write a name first")); } catch (_) {} return; }
      ident = { mode: "custom", name: n.trim().slice(0, 20), you: d.trim().slice(0, 80) };
    }
    SIM.start(wid, cont, ident);
  }, true);

  /* ---------- 3) 世界书 ---------- */
  function lore(th) {
    const w = wd(th.sim.wid); const out = [];
    try { (th.cast || []).forEach(id => { const c = ch(id); if (!c) return; const n = String(c.n || ""); const keys = [n, n.split(/[\s·]/)[0]].filter(x => x && x.length >= 2); out.push({ keys, text: n + ": " + [L(c.role), L(c.p || c.persona || c.bio || "")].filter(Boolean).join(" — ").slice(0, 300) }); }); } catch (_) {}
    const cs = simOf(w);
    if (cs && Array.isArray(cs.lore)) cs.lore.slice(0, 60).forEach(x => { const keys = [].concat(x.keys || x.k || []).map(String).filter(Boolean); const text = L(x.text || x.t); if (keys.length && text) out.push({ keys, text: text.slice(0, 400), always: !!x.always }); });
    return out;
  }
  function withLore(th) {
    const recent = th.msgs.slice(-4).map(m => String(m.txt || "")).join(" ");
    const hit = lore(th).filter(x => x.always || x.keys.some(k => recent.toLowerCase().includes(String(k).toLowerCase()))).slice(0, 8);
    const cs = simOf(wd(th.sim.wid));
    let s = String(th.setting || "").replace(/\n?(LORE \(relevant now\)|CREATOR RULES|EVENT POOL[^:]*):[\s\S]*?(?=\nLANGUAGE:|$)/g, "");
    const add = [];
    if (cs && L(cs.rules)) add.push("CREATOR RULES: " + L(cs.rules).slice(0, 1200));
    if (cs && Array.isArray(cs.events)) { const ev = cs.events.map(x => String(L(x) || "").trim()).filter(Boolean); if (ev.length) add.push("EVENT POOL (when a new day starts or the scene stalls, make one of these happen): " + ev.slice(0, 20).join(" | ")); }
    if (hit.length) add.push("LORE (relevant now):\n" + hit.map(x => "- " + x.text).join("\n"));
    if (add.length) s = s.replace(/(\nLANGUAGE:[^\n]*)?$/, m => "\n" + add.join("\n") + (m || ""));
    th.setting = s;
  }

  /* ---------- 4) 回忆录：每 10 轮压一卷 ---------- */
  async function compress(th) {
    const v = th.sim.vols = th.sim.vols || []; const from = v.length ? v[v.length - 1].to : 0; const to = th.msgs.length;
    if (to - from < 12) return;
    let r = null;
    try {
      r = await ask("Summarize this stretch of an interactive story as ONE memory entry for the player, 60-120 words, past tense, second person (\"you\"), names kept exactly. Also give a 2-6 word title.\n" +
        th.msgs.slice(from, to).map(m => (m.who === "me" ? "PLAYER: " : m.who === "n" || m.who === "sys" ? "" : ((ch(m.who) || {}).n || "") + ": ") + String(m.txt || "").slice(0, 200)).join("\n").slice(0, 6000) +
        "\nReturn JSON {\"title\":\"...\",\"text\":\"...\"} in " + lang() + " only.", { modelTier: "default", timeout: 25000, optional: true });
    } catch (_) {}
    if (!r || !r.text) return;
    v.push({ from, to, at: Date.now(), title: String(r.title || "").slice(0, 40), txt: String(r.text).slice(0, 600) });
    if (v.length > 30) v.splice(0, v.length - 30);
    try { save(); } catch (_) {}
  }
  function memoirSheet(th) {
    const v = th.sim.vols || [];
    const recent = th.msgs.filter(m => m && m.txt && m.who !== "sys").slice(-6).map((m, i) => '<div class="sim190t"><i>' + (m.who === "me" ? LZ("你", "You") : m.who === "n" ? LZ("旁白", "Story") : E((ch(m.who) || {}).n || "")) + '</i><span>' + E(String(m.txt).slice(0, 90)) + '</span></div>').join("");
    const vols = v.slice().reverse().map((x, i) => '<details' + (i ? '' : ' open') + '><summary>' + LZ("第 " + (v.length - i) + " 卷", "Vol. " + (v.length - i)) + (x.title ? " · " + E(x.title) : "") + '</summary><p>' + E(x.txt) + '</p></details>').join("");
    const mem = (th.mem || []).slice(-12).map(m => '<li>' + E(typeof m === "string" ? m : (m.t || m.txt || "")) + '</li>').join("");
    sheet('<div class="sim190mem"><h3>📖 ' + LZ("你的回忆录", "Your memoir") + '</h3>' +
      '<div class="lab">' + LZ("最近 · 短期记忆", "Recent") + '</div>' + (recent || '<p class="xs faint">—</p>') +
      '<div class="lab">' + LZ("已完结的卷（每 10 轮自动记一卷）", "Volumes (one every ~10 turns)") + '</div>' + (vols || '<p class="xs faint">' + LZ("再聊几轮就会出现第一卷", "Your first volume appears after a few more turns") + '</p>') +
      (mem ? '<div class="lab">' + LZ("AI 记住的事", "What the AI remembers") + '</div><ul>' + mem + '</ul>' : '') + '</div>');
  }

  /* ---------- 5) 里程碑插图 + 6) 阶段大事件 ---------- */
  async function cgList(th) {
    if (th.sim.cgs) return th.sim.cgs;
    let A = {}; const w = wd(th.sim.wid);
    try { if (w && w.community && typeof off94Assets === "function") A = (await off94Assets(w.community)) || {}; } catch (_) {}
    th.sim.cgs = Object.keys(A).filter(k => /(^cg|_cg$|_cg_|cg_)/i.test(k) && typeof A[k] === "string").sort().map(k => A[k]).slice(0, 40);
    return th.sim.cgs;
  }
  function showBg(th, url) {
    const key = "sim184:" + url; (window.SCENE_FILES = window.SCENE_FILES || {})[key] = url; th.sim.bg = url;
    try { if (curT === th.id && typeof sceneBg === "function") sceneBg(th, key); } catch (_) {}
  }
  async function milestones(th, before) {
    const up = (th.cast || []).filter(c => typeof stageOf === "function" && stageOf(th, c) > (before[c] || 0));
    if (!up.length) return;
    const cgs = await cgList(th); th.sim.cgUsed = th.sim.cgUsed || [];
    const left = cgs.filter(u => !th.sim.cgUsed.includes(u)); if (!left.length) return;
    const url = left[0]; th.sim.cgUsed.push(url); showBg(th, url);
    const n = (ch(up[0]) || {}).n || "";
    appendMsg(th, { who: "sys", k: "card", title: "🖼 " + LZ("解锁插图", "Scene unlocked"), txt: LZ("你和 " + n + " 的关系更进一步，解锁了一张新插图（已设为背景）。", "You and " + n + " grew closer — a new scene is unlocked (now your background)."), at: Date.now() });
  }
  async function bigEvent(th) {
    let r = null;
    try {
      r = await ask("FREE MODE milestone for an interactive romance story.\n" + th.setting + "\nCAST: " + (th.cast || []).map(id => (ch(id) || {}).n).join(", ") +
        "\nSTORY SO FAR (memoir):\n" + (th.sim.vols || []).map(x => x.txt).join("\n").slice(-2500) +
        "\nRECENT:\n" + th.msgs.slice(-10).map(m => String(m.txt || "").slice(0, 160)).join("\n") +
        "\n1) Write a BIG TURNING POINT that happens now (3-4 sentences of narration): a secret comes out, a rival appears, a place is lost, an invitation that changes everything. Do not write the player's actions. End on a hook." +
        "\n2) Write \"so far\": 3-4 sentences summarizing the player's story so far, second person, warm and shareable." +
        "\nReturn JSON {\"event\":\"...\",\"sofar\":\"...\"} in " + lang() + " only.", { modelTier: "default", timeout: 30000, optional: true });
    } catch (_) {}
    if (!r || !r.event) return;
    appendMsg(th, { who: "n", k: "act", txt: "【" + LZ("大事件", "Turning point") + "】" + String(r.event), at: Date.now() });
    if (r.sofar) appendMsg(th, { who: "sys", k: "card", title: "✨ " + LZ("你的故事到目前为止", "Your story so far"), txt: String(r.sofar), btn: LZ("分享我的故事", "Share my story"), act: "sim190share", at: Date.now() });
    try { save(); if (curT === th.id) { renderChat(); scrollChat(); } } catch (_) {}
  }
  document.addEventListener("click", async e => {
    const x = e.target.closest && e.target.closest("[data-cardbtn]"); if (!x) return;
    const th = S.threads[curT], m = th && th.msgs[+x.dataset.cardbtn]; if (!m || m.act !== "sim190share") return;
    e.preventDefault(); e.stopImmediatePropagation();
    const text = "《" + String(th.title || "").replace(/ · .*$/, "") + "》\n" + m.txt + "\n— MIRU https://miru.plus/?src=sim";
    try { if (navigator.share) { await navigator.share({ title: "MIRU", text }); return; } } catch (_) {}
    try { await navigator.clipboard.writeText(text); toast(LZ("已复制，去粘贴分享吧", "Copied — paste it anywhere")); } catch (_) { try { toast(text.slice(0, 80)); } catch (__) {} }
  }, true);

  /* ---------- 每轮：世界书 + 里程碑 + 回忆录 + 大事件 ---------- */
  const R0 = reply;
  reply = async function (th, ctx) {
    if (!th || !th.sim) return R0.apply(this, arguments);
    try { withLore(th); } catch (_) {}
    const before = {}; try { (th.cast || []).forEach(c => { before[c] = typeof stageOf === "function" ? stageOf(th, c) : 0; }); } catch (_) {}
    const res = await R0.apply(this, arguments);
    if (ctx && ctx.kind === "user" && res !== false && !ctx._retry185) {
      th.sim.turns = (th.sim.turns || 0) + 1;
      try { await milestones(th, before); } catch (_) {}
      if (th.sim.turns % 10 === 0) compress(th).catch(() => {});
      if (th.sim.turns % 25 === 0) setTimeout(() => bigEvent(th), 1500);
      try { save(); } catch (_) {}
    }
    return res;
  };

  /* ---------- 2) 状态面板 HUD ---------- */
  const css = document.createElement("style");
  css.textContent = ".sim190hud{margin:6px 0 2px;border-radius:14px;background:rgba(10,6,16,.55);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.12);font-size:12.5px;overflow:hidden}" +
    ".sim190hud summary{list-style:none;cursor:pointer;padding:7px 12px;display:flex;gap:8px;align-items:center;white-space:nowrap;overflow:hidden}.sim190hud summary::-webkit-details-marker{display:none}.sim190hud summary em{margin-left:auto;font-style:normal;opacity:.6}" +
    ".sim190hud .rows{padding:2px 12px 10px;display:grid;gap:7px}.sim190hud .r{display:grid;grid-template-columns:72px minmax(0,1fr) 34px;gap:8px;align-items:center}.sim190hud .r b{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
    ".sim190hud .bar{height:6px;border-radius:9px;background:rgba(255,255,255,.12);overflow:hidden}.sim190hud .bar i{display:block;height:100%;background:linear-gradient(90deg,#a07bff,#ff7fb0)}.sim190hud .md{grid-column:2/4;opacity:.7;font-size:11.5px;margin-top:-4px}" +
    ".sim190mem h3{margin:0 0 6px}.sim190mem .lab{font-size:11.5px;letter-spacing:.06em;opacity:.65;margin:12px 0 6px}.sim190t{display:grid;grid-template-columns:44px minmax(0,1fr);gap:8px;font-size:13px;padding:5px 0;border-top:1px dashed rgba(255,255,255,.12)}.sim190t i{font-style:normal;opacity:.6}.sim190mem details{border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:8px 12px;margin-top:8px;font-size:13px}.sim190mem summary{font-weight:600;cursor:pointer}.sim190mem ul{margin:0;padding-left:18px;font-size:13px}";
  document.head.appendChild(css);
  let open = false;
  if (window.UI && typeof UI.add === "function") UI.add("sim190", th => {
    if (!th || !th.sim) return;
    const head = document.querySelector("#s-chat .chead"); if (!head) return;
    const old = head.querySelector(".sim184bar"); if (old) old.style.display = "none";
    let hud = document.querySelector("#s-chat .sim190hud");
    if (!hud) { hud = document.createElement("details"); hud.className = "sim190hud"; hud.addEventListener("toggle", () => { open = hud.open; }); head.insertAdjacentElement("afterend", hud); }
    hud.open = open;
    const top = "🎲 " + LZ("第 " + (th.sim.day || 1) + " 天", "Day " + (th.sim.day || 1)) + (th.status && th.status.time ? " · " + th.status.time : "") + (th.status && th.status.place ? " · " + th.status.place : "");
    const rows = (th.cast || []).slice(0, 8).map(id => {
      const c = ch(id) || {}, lv = Math.max(0, Math.min(100, Number((th.love || {})[id]) || 0));
      let st = ""; try { st = typeof stageOf === "function" ? t("stage." + stageOf(th, id)) : ""; } catch (_) {}
      const md = th.status && th.status.mood && th.status.mood[id] ? String(th.status.mood[id]) : "";
      return '<div class="r"><b>' + E(String(c.n || "").split(/[\s·]/)[0]) + '</b><span class="bar"><i style="width:' + lv + '%"></i></span><span>' + lv + '</span>' + ((st || md) ? '<span class="md">' + E([st, md].filter(Boolean).join(" · ")) + '</span>' : '') + '</div>';
    }).join("");
    const html = '<summary><span>' + E(top) + '</span><em>' + LZ("状态 ▾", "Status ▾") + '</em></summary><div class="rows">' + rows + '</div>';
    if (hud.dataset.h !== html) { hud.innerHTML = html; hud.dataset.h = html; }
  });

  /* ---------- 「…」菜单：回忆录 ---------- */
  if (window.SHEET && typeof SHEET.add === "function") SHEET.add("menu", "sim190", "top", function () {
    const th = S.threads[curT]; if (!th || !th.sim) return "";
    return '<button class="opt" data-sim190m="memoir" style="margin-bottom:8px"><span class="grow"><b>📖 ' + LZ("回忆录 · 查看记忆", "Memoir · what's remembered") + '</b></span></button>';
  });
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-sim190m]"); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const th = S.threads[curT]; if (th && th.sim) memoirSheet(th);
  }, true);
})();

/* ===== 2026-12-01 右滑收起文字、只看整张画面（view191，改版）=====
   老板发来 Tipsy 的录屏：文字面板压在角色海报上，收起后露出整张海报。
   第一版是右侧「🖼」按钮；老板：「改成手右滑一下，不是按钮的设计」。
   ⇒ 剧情 / 聊天页手指向右滑一下：对话、输入框、顶部栏淡出，只看背景插图；向左滑或点一下屏幕回来。
     从屏幕最左边缘开始的滑动不算（留给系统返回手势）；在输入框里滑动也不算。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const css = document.createElement("style");
  css.textContent =
    "#s-chat.view191 .msgs,#s-chat.view191 .chead,#s-chat.view191 .sim190hud,#s-chat.view191 .composer,#s-chat.view191 .cbar,#s-chat.view191 .inputbar,#s-chat.view191 .sugs,#s-chat.view191 .suggest,#s-chat.view191 [class*=\"input\"],#s-chat.view191 [class*=\"chips\"]{opacity:0!important;pointer-events:none!important;transition:opacity .35s}" +
    "#s-chat .msgs,#s-chat .chead{transition:opacity .35s}" +
    ".view191tip{position:absolute;left:50%;bottom:28px;transform:translateX(-50%);z-index:31;font-size:12px;color:#fff;background:rgba(0,0,0,.45);padding:6px 12px;border-radius:99px;pointer-events:none;transition:opacity .4s}" +
    "#s-chat .sim190hud{position:relative;z-index:5;margin:6px 12px 2px}";
  document.head.appendChild(css);
  let tip = null;
  function hide(s) {
    if (s.classList.contains("view191")) return;
    if (getComputedStyle(s).position === "static") s.style.position = "relative";
    s.classList.add("view191");
    tip = document.createElement("div"); tip.className = "view191tip";
    tip.textContent = Z() ? "向左滑或点一下屏幕回到对话" : "Swipe left or tap to return"; s.appendChild(tip);
    setTimeout(() => { if (tip) tip.style.opacity = "0"; }, 2200);
  }
  function show(s) { s.classList.remove("view191"); if (tip) { tip.remove(); tip = null; } }
  function bind() {
    const s = document.getElementById("s-chat"); if (!s || s.dataset.v191) return;
    s.dataset.v191 = "1";
    let x0 = 0, y0 = 0, t0 = 0, ok = false;
    s.addEventListener("touchstart", e => {
      const t = e.touches[0]; if (!t || e.touches.length > 1) { ok = false; return; }
      ok = t.clientX > 28 && !e.target.closest("input,textarea,select,[contenteditable],.sheet,.modal");
      x0 = t.clientX; y0 = t.clientY; t0 = Date.now();
    }, { passive: true });
    s.addEventListener("touchend", e => {
      if (!ok) return; ok = false;
      const t = e.changedTouches[0]; if (!t) return;
      const dx = t.clientX - x0, dy = t.clientY - y0;
      if (Date.now() - t0 > 800 || Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.6) return;
      if (dx > 0) hide(s); else show(s);
    }, { passive: true });
    s.addEventListener("click", e => { if (s.classList.contains("view191")) { e.preventDefault(); e.stopPropagation(); show(s); } }, true);
  }
  window.VIEW191 = { hide: () => { const s = document.getElementById("s-chat"); if (s) hide(s); }, show: () => { const s = document.getElementById("s-chat"); if (s) show(s); } };
  if (window.UI && typeof UI.add === "function") UI.add("view191", () => { try { bind(); } catch (_) {} });
})();


/* ===== 2026-12-01 人物头像 / 背景图对不上的修复（art192）=====
   老板截图：《五位冠军》详情页「男主」头像是几张不相干的脸；自由模式的背景也是一张不相干的人像；「其他剧本是不是也这样」。
   查到三个原因：
   1) 官方剧的素材表要有一份 art/official/<作品ID>.json，新上的《五位冠军》没有 → App 拿不到任何素材，头像和背景全部退回到通用占位图。
      ⇒ 素材表读不到（或几乎是空的）时，直接用作品自己上传的素材（服务器上的 pack.assets），以后新上的剧不用再另外放 JSON。
   2) 头像是按「char_ + 剧本里的角色名」去找的，必须一字不差：素材里叫 char_jaxon、剧本里叫 Jaxon（大小写不同）；
      《急诊夜班》素材叫 char_silas、剧本里叫「西拉斯」 → 找不到就显示占位图。
      ⇒ 依次试：原名、小写、名字第一段、中文名对照表（西拉斯 → silas）、作品人物卡（leads）里同名角色的 key；「主角 / 你」用 char_heroine。
   3) 完全没有上传图的配角（例如《五位冠军》的 Marcus / Rosa / Theo），以前会随便配一张通用人像 —— 看起来像「图对错了」。
      ⇒ 改成显示带名字的字母头像，不再冒充是这个角色。
   另外，自由模式开局时如果拿到的是占位图，换成这部剧真正的场景图。 */
(function () {
  "use strict";
  if (typeof off94Assets !== "function") return;
  const cache = {};
  const hot = id => { try { const th = S.threads && S.threads[curT]; const w = th && wd(th.wid || (th.sim && th.sim.wid)); return !!(w && w.community === id); } catch (_) { return false; } }; /* perf201：只给当前打开的这部剧去下整包查人物卡 */
  async function packOf(id) {
    if (cache[id]) return cache[id];
    cache[id] = (async () => {
      try { const j = await (await fetch("/api/works?id=" + encodeURIComponent(id))).json(); const w = j.work || j; const p = (w && w.pack) || {}; return { A: p.assets || {}, leads: (p.meta && p.meta.leads) || [] }; }
      catch (_) { return { A: {}, leads: [] }; }
    })();
    return cache[id];
  }
  const ZH = { "西拉斯": "silas", "加布": "gabe", "诺亚": "noah", "玛琳": "marlene", "朴主任": "park", "黑尔": "hale", "莉娜": "lena" };
  const ME = /^(主角|你|女主|the lead|you|me)$/i;
  const nm = c => { try { return String((c.n94 && (c.n94.zh || c.n94.en)) || c.n || ""); } catch (_) { return ""; } };
  async function fixArt(id, A) {
    if (!A || typeof allWorlds !== "function") return;
    const ws = allWorlds().filter(w => w && w.community === id); if (!ws.length) return;
    let leads = null, changed = false;
    for (const w of ws) for (const cid of (w.cast || [])) {
      const c = ch(cid); if (!c) continue;
      const n = nm(c); if (!n) continue;
      const tries = ["char_" + n, "char_" + n.toLowerCase(), "char_" + n.split(/[\s·・]/)[0].toLowerCase()];
      if (ZH[n]) tries.push("char_" + ZH[n]);
      if (ME.test(n)) tries.push("char_heroine", "char_you", "char_lead");
      let url = tries.map(k => A[k]).find(Boolean);
      if (!url && hot(id)) {
        if (!leads) leads = (await packOf(id)).leads || [];
        const L = leads.find(l => l && l.n && [l.n.zh, l.n.en, l.n.ja, l.n.ko, l.n.es].filter(Boolean).some(x => String(x) === n || String(x).toLowerCase() === n.toLowerCase()));
        if (L) url = L.art || A["char_" + L.key];
      }
      if (url && S.art[cid] !== url) { S.art[cid] = url; changed = true; }
      else if (!url && /^\/art\/inline\//.test(S.art[cid] || "")) { delete S.art[cid]; changed = true; }
    }
    if (changed) { try { save(); } catch (_) {} }
  }
  const O = off94Assets;
  off94Assets = async function (id) {
    let a = null; try { a = await O.apply(this, arguments); } catch (_) {}
    if (id && (!a || Object.keys(a).length < 3)) {
      const p = await packOf(id);
      if (Object.keys(p.A).length) { a = Object.assign({}, p.A, a || {}); try { OFF94.assets[id] = a; } catch (_) {} }
    }
    try { await fixArt(id, a); } catch (_) {}
    return a;
  };
  /* 打开 App 后，把已经装在本机的官方剧头像各修一遍（每部剧一次，不阻塞界面） */
  setTimeout(async () => {
    try {
      const ids = (() => { try { const th = S.threads && S.threads[curT]; const w = th && wd(th.wid || (th.sim && th.sim.wid)); return w && w.community ? [w.community] : []; } catch (_) { return []; } })(); /* perf201：以前开 App 就把本机所有官方剧的整包各下载一遍（50 多个、约 10MB），手机会卡死；现在只修当前打开的这部 */
      for (const id of ids) { try { await off94Assets(id); } catch (_) {} await new Promise(r => setTimeout(r, 150)); }
      if (typeof render === "function") { try { render(); } catch (_) {} }
    } catch (_) {}
  }, 3000);
  /* 自由模式：背景如果还是占位图，换成这部剧的场景图 */
  const isScene = (k, v) => typeof v === "string" && /\.(jpe?g|png|webp)(\?|$)/i.test(v) && !/^(char|cg|avatar|icon|poster|cover|home|vid|m\d+_char)/i.test(k) && !/_cg$|_cg_|char/i.test(k);
  if (window.UI && typeof UI.add === "function") UI.add("art192", th => {
    if (!th || !th.sim || th.sim.art192) return;
    const w = wd(th.sim.wid); if (!w || !w.community) return;
    th.sim.art192 = 1;
    off94Assets(w.community).then(A => {
      const list = Object.keys(A || {}).filter(k => isScene(k, A[k])).sort().map(k => A[k]);
      if (!list.length) return;
      th.sim.bgs = list.slice(0, 60);
      if (!list.includes(th.sim.bg)) {
        const url = list[0], key = "sim184:" + url; (window.SCENE_FILES = window.SCENE_FILES || {})[key] = url; th.sim.bg = url;
        try { if (curT === th.id && typeof sceneBg === "function") sceneBg(th, key); } catch (_) {}
      }
      try { save(); if (curT === th.id && typeof renderChat === "function") renderChat(); } catch (_) {}
    }).catch(() => {});
  });
})();

/* ===== 2026-12-01 说话方式发布后失效 + 玩家调整角色性格（tune192）=====
   1) 老板：创作者在「说话方式」里写了规则（例如每句前面带【状态：…】【心声：…】状态栏），测试聊天里有效，发布以后玩就没了。
      查到：发布后安装角色时只带了 性格→vibe、身份→role、开场白→solo，「说话方式」「边界」被丢掉；
      给 AI 的角色卡（castCard）里也根本没有「说话方式」这一栏；Pro 编辑器的剧本把说话方式拼在 CHAR 描述里，进了「外貌」那一栏。
      ⇒ 安装后从作品的 pack.characters 把 speech / boundary 补回角色；剧本角色从描述里把「说话方式：…」拆出来；
        角色卡里加一行「说话方式（创作者规定，格式要求也要照做）」，排在最后、优先级最高。
   2) 老板：在聊天「…」菜单里加「调整角色性格」。
      ⇒ 菜单加一行「🎭 调整 TA 的性格」：每个角色可以勾几个方向（更温柔 / 更霸道 / 更毒舌…）+ 自己写一句；
        只对这一局生效，不改创作者的原始设定，可以随时恢复。 */
(function () {
  "use strict";
  if (typeof castCard !== "function") return;
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const T = (a, b) => Z() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const ME = /^(主角|你|女主|the lead|you|me)$/i;
  const LZs = x => { try { return typeof Lz === "function" ? String(Lz(x) || "") : String((x && (x.zh || x.en)) || x || ""); } catch (_) { return ""; } };

  /* ---- 1. 说话方式 ---- */
  function speechOf(c) {
    if (c.speech94) return c.speech94;
    const s = LZs(c.looks) + "；" + LZs(c.vibe);
    const m = s.match(/说话方式[:：]\s*([\s\S]+?)(?=[；;]\s*(?:边界|外貌|性格)[:：]|$)/);
    return m ? m[1].replace(/[；;]\s*$/, "").trim() : "";
  }
  async function fillSpeech() {
    try {
      const ws = (typeof allWorlds === "function" ? allWorlds() : []).filter(w => { try { const th = S.threads && S.threads[curT]; const cw = th && wd(th.wid || (th.sim && th.sim.wid)); return w && w.community && cw && cw.community === w.community; } catch (_) { return false; } }); /* perf201：只补当前打开的这部剧 */
      const seen = {};
      for (const w of ws) {
        if (seen[w.community]) continue; seen[w.community] = 1;
        const st = (S.tune192s = S.tune192s || {}); if (st[w.community]) continue; st[w.community] = 1;
        let j = null; try { const r = await fetch("/api/works?id=" + encodeURIComponent(w.community)); if (r.ok) j = await r.json(); } catch (_) {}
        const p = j && ((j.work || j).pack); if (!p) continue;
        const list = p.characters || [];
        st[w.community] = 1;
        if (!list.length) continue;
        (allWorlds().filter(x => x && x.community === w.community)).forEach(x => (x.cast || []).forEach(cid => {
          const c = S.mine && S.mine.chars && S.mine.chars[cid]; if (!c) return;
          const n = String(c.n || "");
          const k = list.find(o => o && String(o.name || "") === n);
          if (!k) return;
          if (k.speech) c.speech94 = String(k.speech).slice(0, 1200);
          if (k.boundary) c.bound94 = String(k.boundary).slice(0, 400);
        }));
        try { save(); } catch (_) {}
        await new Promise(r => setTimeout(r, 120));
      }
    } catch (_) {}
  }
  /* perf201：不再开 App 就把所有剧的整包下一遍；打开哪部剧时补哪部 */
  if (window.UI && typeof UI.add === "function") UI.add("tune192fill", () => { try { fillSpeech(); } catch (_) {} });
  try { if (typeof installWork === "function") { const IW = installWork; installWork = async function (id) { const r = await IW.apply(this, arguments); try { if (S.tune192s) delete S.tune192s[id]; fillSpeech(); } catch (_) {} return r; }; } } catch (_) {}

  /* ---- 2. 玩家这一局的性格调整 ---- */
  const DIRS = () => [["soft", T("更温柔", "Gentler")], ["dom", T("更霸道", "More dominant")], ["tease", T("更毒舌", "Sharper tongue")], ["cling", T("更黏人", "Clingier")], ["cool", T("更克制冷淡", "Cooler, restrained")], ["bold", T("更主动", "Makes the first move")], ["shy", T("更害羞", "Shyer")], ["fun", T("更幽默", "Funnier")]];
  const DIR_EN = { soft: "gentler and warmer", dom: "more dominant and possessive", tease: "sharper-tongued, more teasing", cling: "clingier, wants more contact", cool: "cooler and more restrained", bold: "takes the initiative more", shy: "shyer, gets flustered", fun: "funnier, more playful" };
  const tuneOf = (th, cid) => (th && th.tune192 && th.tune192[cid]) || null;

  const CC = castCard;
  castCard = function (th, cid) {
    let s = CC.apply(this, arguments);
    try {
      const c = ch(cid); if (!c) return s;
      const sp = speechOf(c);
      if (sp) s += " How he talks — the creator's rules, follow them exactly every reply, including any required format (status lines, inner-voice tags, brackets, length): " + sp.replace(/\s+/g, " ") + ".";
      if (c.bound94) s += " Boundaries set by the creator: " + String(c.bound94).replace(/\s+/g, " ") + ".";
      const t = tuneOf(th, cid);
      if (t && ((t.d && t.d.length) || t.note)) s += " PLAYER'S ADJUSTMENT for this playthrough (apply it, but stay recognisably the same person with the same history): " + [(t.d || []).map(k => DIR_EN[k]).filter(Boolean).join(", "), t.note ? "\"" + String(t.note).slice(0, 200) + "\"" : ""].filter(Boolean).join("; ") + ".";
    } catch (_) {}
    return s;
  };

  const css = document.createElement("style");
  css.textContent = ".t192 h3{margin:4px 0 4px;font-size:17px}.t192 .sub{font-size:12.5px;opacity:.65;margin:0 0 12px}.t192 .who{display:flex;gap:6px;overflow-x:auto;margin:0 0 12px;padding-bottom:2px}.t192 .who button{flex:none;padding:7px 12px;border-radius:99px;border:1px solid rgba(255,255,255,.16);background:transparent;color:inherit;font-size:13px}.t192 .who button.on{background:rgba(158,123,255,.28);border-color:rgba(158,123,255,.7)}"
    + ".t192 .base{font-size:12.5px;line-height:1.6;opacity:.75;background:rgba(255,255,255,.05);border-radius:10px;padding:8px 10px;margin:0 0 12px;max-height:96px;overflow:auto}.t192 .dirs{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.t192 .dirs button{padding:8px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:transparent;color:inherit;font-size:13.5px}.t192 .dirs button.on{background:rgba(240,183,126,.2);border-color:#F0B77E;color:#F0B77E}"
    + ".t192 textarea{width:100%;box-sizing:border-box;min-height:70px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:inherit;padding:10px;font:inherit;font-size:14px}.t192 .row{display:flex;gap:8px;margin-top:12px}.t192 .row button{flex:1;padding:11px;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:transparent;color:inherit;font-size:14px}.t192 .row .go{background:#9E7BFF;border-color:#9E7BFF;color:#fff;font-weight:600}";
  document.head.appendChild(css);

  function castOf(th) {
    const w = th && th.wid && typeof wd === "function" ? wd(th.wid) : null;
    const ids = (th && th.cast && th.cast.length) ? th.cast : (w && w.cast && w.cast.length) ? w.cast : [th && (th.cid || th.c)].filter(Boolean); /* 自由模式的对话没有 wid，角色在 th.cast */
    return ids.filter(id => { const c = ch(id); return c && !ME.test(String(c.n || "")); }).slice(0, 12);
  }
  function open(th, pick) {
    const ids = castOf(th); if (!ids.length) { try { toast(T("这里没有可以调整的角色", "No character to adjust here")); } catch (_) {} return; }
    const cid = ids.includes(pick) ? pick : ids[0], c = ch(cid);
    const t = Object.assign({ d: [], note: "" }, tuneOf(th, cid) || {});
    const base = [LZs(c.vibe), speechOf(c) ? T("说话方式：", "Voice: ") + speechOf(c) : ""].filter(Boolean).join("\n");
    const html = '<div class="t192"><h3>🎭 ' + T("调整 TA 的性格", "Adjust their personality") + '</h3><p class="sub">' + T("只对这一局生效，不改创作者的原始设定；随时可以恢复。", "Only for this playthrough — the creator's original stays untouched. Reset anytime.") + '</p>'
      + (ids.length > 1 ? '<div class="who">' + ids.map(id => '<button data-t192who="' + E(id) + '" class="' + (id === cid ? "on" : "") + '">' + E(String(ch(id).n || "").split(/[\s·]/)[0]) + '</button>').join("") + '</div>' : '')
      + (base ? '<div class="base"><b>' + T("原始设定", "Original") + '</b><br>' + E(base).replace(/\n/g, "<br>") + '</div>' : '')
      + '<div class="dirs">' + DIRS().map(([k, v]) => '<button data-t192d="' + k + '" class="' + (t.d.includes(k) ? "on" : "") + '">' + v + '</button>').join("") + '</div>'
      + '<textarea data-t192note maxlength="200" placeholder="' + T("想让 TA 怎样？例：叫我宝贝；吃醋时别冷战，直接说出来；少说教", "Anything else? e.g. call me babe; say it out loud when jealous; no lecturing") + '">' + E(t.note) + '</textarea>'
      + '<div class="row"><button data-t192reset>' + T("恢复原设定", "Reset") + '</button><button class="go" data-t192save>' + T("保存", "Save") + '</button></div></div>';
    sheet(html, root => {
      const box = (root && root.querySelector) ? root : document;
      box.querySelectorAll("[data-t192who]").forEach(b => b.onclick = () => open(th, b.dataset.t192who));
      box.querySelectorAll("[data-t192d]").forEach(b => b.onclick = () => { b.classList.toggle("on"); });
      const done = (val, msg) => { th.tune192 = th.tune192 || {}; if (val) th.tune192[cid] = val; else delete th.tune192[cid]; try { save(); } catch (_) {} try { closeSheet(); } catch (_) {} try { toast(msg); } catch (_) {} try { track && track("tune192", { on: !!val }); } catch (_) {} };
      const sv = box.querySelector("[data-t192save]"); if (sv) sv.onclick = () => {
        const d = [...box.querySelectorAll("[data-t192d].on")].map(b => b.dataset.t192d);
        const note = String((box.querySelector("[data-t192note]") || {}).value || "").trim().slice(0, 200);
        done((d.length || note) ? { d, note, at: Date.now() } : null, T("已保存，从下一句开始生效", "Saved — applies from the next reply"));
      };
      const rs = box.querySelector("[data-t192reset]"); if (rs) rs.onclick = () => done(null, T("已恢复原设定", "Back to the original"));
    });
  }
  if (window.SHEET && typeof SHEET.add === "function") SHEET.add("menu", "tune192", "top", function () {
    const th = S.threads && S.threads[curT]; if (!th || !castOf(th).length) return "";
    const n = th.tune192 ? Object.keys(th.tune192).length : 0;
    return '<button class="opt" data-t192open style="margin-bottom:8px"><span class="grow"><b>🎭 ' + T("调整 TA 的性格", "Adjust their personality") + '</b><br><small style="opacity:.65">' + (n ? T("已调整 " + n + " 个角色 · 只对这一局生效", n + " adjusted · this playthrough only") : T("更温柔、更霸道、更毒舌……只对这一局生效", "Gentler, bolder, sharper… this playthrough only")) + '</small></span></button>';
  });
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-t192open]"); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const th = S.threads && S.threads[curT]; if (!th) return;
    try { closeSheet(); } catch (_) {}
    setTimeout(() => open(th), 220);
  }, true);
})();

/* ===== 2026-12-01 剧本模式里「沉浸」也很短 + 男主头像人脸居中（len193 / face193）=====
   1) 老板：回复长度选了「沉浸」，剧本里聊还是很短。
      查到：len190 只认自由聊天提示词里的「beats: N to M items」那一句；剧本模式的自由对话（CTX.talk）写的是「2–4 beats，这条规则优先」，
      而且那一句早被别的补丁改写过，len190 根本没匹配上 ⇒ 永远 2–4 条。
      ⇒ len190 没生效的提示词，这里再补一次：把「2–4 beats」换成对应档位，并在最后加一句「玩家自己选的篇幅，优先于前面所有长度规则」。
   2) 老板：男主一排的头像「人脸要在正中间，能看清整张脸」。
      查到：头像会在本地找脸再居中（face147），但作品素材放在另一个域名（Vercel Blob），图片没带跨域标记 ⇒ 读不了像素、找不到脸，
      退回到「按全身立绘」的放大方式，于是只看到额头和眼睛。
      ⇒ 这类头像换成带跨域标记重新加载一次，找脸就能成功，脸会放到圆圈正中。 */
(function () {
  "use strict";
  /* ---- 1. 剧本模式的篇幅 ---- */
  if (typeof ask === "function") {
    const HL = /(告白|表白|喜欢你|爱你|吻|亲你|接吻|分手|真相|秘密|结局|求婚|在一起|我愿意|别走|kiss|love you|confess|truth|secret|break up|propose|ending|don't go)/i;
    const RULE = [
      "2 to 4 beats, each under 30 words — light and quick.",
      "4 to 7 beats; narration beats may run two or three sentences (a sensory detail, a small physical action, emotion shown through the body); dialogue lines carry real feeling.",
      "6 to 10 beats; rich narration with atmosphere and body language, the character's lines charged with feeling, a pause before the most important line. Still never write the player's actions or feelings."
    ];
    const N = ["2–4", "4–7", "6–10"], TOK = [1200, 2000, 2800];
    const A1 = ask;
    ask = function (prompt, opts) {
      try {
        if (typeof prompt === "string" && /"beats"\s*:/.test(prompt) && !/beats: \d+ to \d+ items, each under \d+ words/.test(prompt)) {
          let m = "mid"; try { m = localStorage.getItem("miru_len190") || "mid"; } catch (_) {}
          let lv = 0;
          try {
            const th = S.threads && S.threads[curT], L = (th && th.msgs) || [];
            let me = ""; for (let k = L.length - 1; k >= 0; k--) if (L[k] && L[k].who === "me") { me = String(L[k].txt || ""); break; }
            lv = HL.test(me) ? 2 : (me.length >= 40 ? 1 : 0);
          } catch (_) {}
          if (m === "long") lv = Math.min(2, lv + 1);
          if (m === "short") lv = 0;
          if (lv > 0 || m === "short") {
            prompt = prompt.replace(/\b2[–-]4 beats\b/g, N[lv] + " beats") + "\n\nLENGTH — the player's own setting; this overrides every earlier length rule: " + RULE[lv];
            opts = Object.assign({}, opts || {});
            opts.maxTokens = Math.max(Number(opts.maxTokens) || 0, TOK[lv]);
            if (lv === 2) opts.timeout = Math.max(Number(opts.timeout) || 0, 45000);
          }
        }
      } catch (_) {}
      return A1.call(this, prompt, opts);
    };
  }
  /* ---- 2. 头像找脸：跨域图片带上跨域标记重新加载 ---- */
  const SEL = ".ld101c img, .rkpod .av img, .rrow .av img, .rkbias .av img";
  function fix(img) {
    try {
      if (img.dataset.face193 || img.crossOrigin) return;
      const u = img.getAttribute("src") || ""; if (!/^https:\/\/[^/]+\.blob\.vercel-storage\.com\//.test(u)) return;
      img.dataset.face193 = "1"; img.crossOrigin = "anonymous";
      img.addEventListener("error", function back() { img.removeEventListener("error", back); img.removeAttribute("crossorigin"); img.src = u; });
      img.src = u + (u.includes("?") ? "&" : "?") + "cors=1";
    } catch (_) {}
  }
  const scan = () => { try { document.querySelectorAll(SEL).forEach(fix); } catch (_) {} };
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; requestAnimationFrame(() => { q = 0; scan(); }); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
  setTimeout(scan, 600);
})();

/* ===== 2026-12-01 自由模式背景有黑边（bg194）=====
   老板截图：《五位冠军》自由模式，背景是 Dante 的立绘，只占左边七成，右边一条黑边。
   查到：自由模式的对话不算「官方剧」，每次有人说话，背景逻辑就退回到「说话人立绘双人模式」（.duo，图片宽 78%、右侧渐隐 → 黑边），
   而且旧的自由模式背景列表把 m128_char_… 这类人物立绘也当成了场景图。
   ⇒ 自由模式的背景只跟场景走：永远用这一局的场景图，不切成说话人立绘；当前背景如果是人物立绘，换成第一张真正的场景图。 */
(function () {
  "use strict";
  if (typeof chatBgSet !== "function" || typeof sceneBg !== "function") return;
  const isChar = u => /char|portrait|avatar/i.test(String(u || "").split("/").pop());
  const CB = chatBgSet;
  chatBgSet = function (who, pose) {
    const th = S.threads && S.threads[curT];
    if (th && th.sim) {
      try {
        if (!th.sim.bg || isChar(th.sim.bg)) { const alt = (th.sim.bgs || []).find(u => !isChar(u)); if (alt) th.sim.bg = alt; }
        const k = th.sim.bg ? "sim184:" + th.sim.bg : null;
        if (k) (window.SCENE_FILES = window.SCENE_FILES || {})[k] = th.sim.bg;
        const box = document.getElementById("cbImg");
        if (box && box.classList.contains("duo")) { box.classList.remove("duo"); box.dataset.scene = ""; [...box.children].forEach(x => x.remove()); }
        sceneBg(th, k);
      } catch (_) {}
      return;
    }
    return CB.apply(this, arguments);
  };
  if (window.UI && typeof UI.add === "function") UI.add("bg194", th => { try { if (th && th.sim && curT === th.id) { if (Array.isArray(th.sim.bgs) && th.sim.bgs.some(isChar)) th.sim.bgs = th.sim.bgs.filter(u => !isChar(u)); chatBgSet(); } } catch (_) {} });
})();

/* ===== 2026-12-01 自由模式「这一局的设定」+ 一键开局 + 自己的配角 + 可改的记忆（sim195）=====
   老板：自由模式和别的平台编辑器比体验不够好 —— 按我说的三点改；另外编辑器里还要能设定「自己的配角，围绕自己转」。
   1) 开局太慢 ⇒ 选身份弹窗最上面一个大按钮「⚡ 直接开始」，其它身份收进「换个身份」。
   2) 能调的东西太散 ⇒ 「…」菜单最上面加「🎛 这一局的设定」，一个面板里改：我的身份、回复长度、角色性格、我的配角、
      剧情走向、永远不能变的设定、TA 必须记住的事、回忆录（可改可删）。保存后从下一句开始生效。
   3) 记忆不能直接改 ⇒ 回忆录每一卷都能改、能删；可以加「必须记住的事」，也可以写「别再提的事」。
   另外按「定制春梦」那篇文章里女生们的吐槽加了几条默认规则：同一个小细节别反复提（冰美式）、名字和设定锁死、
   不要把一句要求机械地套到每一句话上（「无奈又心疼地说」）、角色要有自己的脾气和情绪，不是无限包容。 */
(function () {
  "use strict";
  const SIM = window.SIM184; if (!SIM || typeof reply !== "function") return;
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const T = (a, b) => Z() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const LZs = x => { try { return typeof Lz === "function" ? String(Lz(x) || "") : String((x && (x.zh || x.en)) || x || ""); } catch (_) { return ""; } };
  const cur = () => { try { const th = S.threads[curT]; return th && th.sim ? th : null; } catch (_) { return null; } };

  /* ---------- 1) 一键开局 ---------- */
  if (typeof SIM.pick === "function") {
    const P0 = SIM.pick;
    SIM.pick = function (wid, cont) {
      const r = P0.apply(this, arguments);
      try {
        const sh = document.querySelector(".sheet"); if (!sh || sh.querySelector(".s195go")) return r;
        const box = sh.querySelector(".stack"); if (!box) return r;
        const hasStory = !!box.querySelector('[data-sim190id="story"]');
        const opts = [...box.querySelectorAll(".opt, .sim190cus")];
        const go = document.createElement("button"); go.className = "btn btn-p s195go"; go.dataset.sim190id = hasStory ? "story" : "me";
        go.style.cssText = "padding:14px;font-size:16px;font-weight:700;margin:4px 0 2px";
        go.textContent = T("⚡ 直接开始", "⚡ Start now");
        const more = document.createElement("button"); more.type = "button"; more.className = "s195more";
        more.style.cssText = "background:none;border:0;color:inherit;opacity:.7;font-size:13.5px;padding:6px;text-decoration:underline";
        more.textContent = T("换个身份 ▾", "Choose a different role ▾");
        opts.forEach(o => { o.dataset.s195h = o.style.display || ""; o.style.display = "none"; });
        const h3 = box.querySelector("h3"); if (h3) h3.textContent = T("🎲 自由模式", "🎲 Free mode");
        const sub = document.createElement("p"); sub.style.cssText = "margin:0;font-size:13px;opacity:.7"; sub.textContent = T("没有剧本，AI 演整个世界。开始后在「…」→「🎛 这一局的设定」里随时改身份、配角、剧情走向。", "No script — the AI plays the whole world. Change your role, side characters and direction anytime in ⋯ → 🎛 This run's setup.");
        (h3 || box.firstChild).after(sub); sub.after(go); go.after(more);
        more.onclick = e => { e.preventDefault(); e.stopPropagation(); opts.forEach(o => { if (!o.classList.contains("sim190cus")) o.style.display = o.dataset.s195h; }); more.remove(); };
      } catch (_) {}
      return r;
    };
  }

  /* ---------- 2) 设定写进提示词 ---------- */
  const DEF_RULES = "Keep it alive: don't keep bringing back the same small detail, prop or preference (a favourite drink, a trip the player once mentioned) — mention such things only when they truly matter, and let old topics fade like real life. Names, family facts and established backstory never change. Never apply a style request mechanically to every line (if asked for 'a little helpless and tender', vary how it shows). Characters have their own moods, jealousy, pride and limits — they are not endlessly accommodating.";
  function setupBlock(th) {
    const s = th.s195 || {}, out = [];
    if (s.dir) out.push("Story direction the player wants: " + s.dir);
    if (s.locks) out.push("FACTS THAT MUST NEVER CHANGE: " + s.locks.split(/\n+/).map(x => x.trim()).filter(Boolean).join(" | "));
    if (s.pins && s.pins.length) out.push("They must remember: " + s.pins.join(" | "));
    if (s.forget && s.forget.length) out.push("Never bring these up again: " + s.forget.join(" | "));
    const sup = (th.cast || []).map(id => ch(id)).filter(c => c && c.sup195);
    if (sup.length) out.push("Side characters the player added to this world (real people here; bring them in naturally, the story revolves around the player): " + sup.map(c => c.n + " — " + LZs(c.role) + (LZs(c.vibe) ? "; " + LZs(c.vibe) : "")).join(" | "));
    out.push(DEF_RULES);
    return "PLAYER SETUP (highest priority): " + out.join(" ");
  }
  function inject(th) {
    let s = String(th.setting || "").replace(/\n?PLAYER SETUP \(highest priority\):[^\n]*/g, "");
    const b = setupBlock(th);
    s = /\nLANGUAGE:/.test(s) ? s.replace(/(\nLANGUAGE:)/, "\n" + b + "$1") : s + "\n" + b;
    th.setting = s;
  }
  const R0 = reply;
  reply = async function (th) { try { if (th && th.sim) inject(th); } catch (_) {} return R0.apply(this, arguments); };

  /* ---------- 3) 面板 ---------- */
  const css = document.createElement("style");
  css.textContent = ".s195{display:block;width:100%}.s195 .s5sec{display:block}.s195 .s5row select{flex:0 0 76px}.s195 h3{margin:2px 0 2px;font-size:17px}.s195 .s5sub{font-size:12.5px;opacity:.65;margin:0 0 10px}.s195 .s5sec{border-top:1px solid rgba(255,255,255,.08);padding:12px 0 4px}.s195 .s5lab{font-size:13px;font-weight:700;margin:0 0 6px;display:flex;justify-content:space-between;align-items:center}.s195 .s5lab small{font-weight:400;opacity:.6}"
    + ".s195 input,.s195 textarea,.s195 select{width:100%;box-sizing:border-box;border-radius:10px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:inherit;padding:9px 10px;font:inherit;font-size:14px;margin:0 0 6px}.s195 textarea{min-height:58px}"
    + ".s195 .s5row{display:flex;gap:8px}.s195 .s5row>*{flex:1}.s195 .s5seg button{flex:1;padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,.14);background:transparent;color:inherit;font-size:13.5px}.s195 .s5seg button.on{background:rgba(158,123,255,.28);border-color:rgba(158,123,255,.7);font-weight:600}"
    + ".s195 .s5chip{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.05);margin:0 0 6px;font-size:13.5px}.s195 .s5chip span{flex:1;min-width:0}.s195 .s5chip button,.s195 .s5mini{background:none;border:1px solid rgba(255,255,255,.16);color:inherit;border-radius:8px;padding:4px 9px;font-size:12.5px}"
    + ".s195 .s5save{position:sticky;bottom:0;padding:10px 0 4px;background:rgba(20,16,28,.96)}.s195 .s5save button{width:100%;padding:13px;border-radius:12px;border:0;background:#9E7BFF;color:#fff;font-size:15px;font-weight:700}";
  document.head.appendChild(css);

  function panel(th) {
    const s = th.s195 = th.s195 || {};
    const lenM = (() => { try { return localStorage.getItem("miru_len190") || "mid"; } catch (_) { return "mid"; } })();
    const sup = (th.cast || []).map(id => [id, ch(id)]).filter(x => x[1] && x[1].sup195);
    const vols = (th.sim.vols || []);
    const html = '<div class="s195"><h3>🎛 ' + T("这一局的设定", "This run's setup") + '</h3><p class="s5sub">' + T("只改这一局，保存后从下一句开始生效。", "Only this run. Applies from the next reply.") + '</p>'
      + '<div class="s5sec"><div class="s5lab">' + T("我的身份", "My role") + '</div><input data-s195="pn" maxlength="20" placeholder="' + T("名字", "Name") + '" value="' + E((th.persona && th.persona.name) || "") + '"><input data-s195="you" maxlength="120" placeholder="' + T("一句话身份", "One-line role") + '" value="' + E(th.you || "") + '"></div>'
      + '<div class="s5sec"><div class="s5lab">' + T("回复长度", "Reply length") + '</div><div class="s5row s5seg">' + [["short", T("简短", "Short")], ["mid", T("适中", "Balanced")], ["long", T("沉浸", "Immersive")]].map(([k, v]) => '<button data-s195len="' + k + '" class="' + (lenM === k ? "on" : "") + '">' + v + '</button>').join("") + '</div></div>'
      + '<div class="s5sec"><div class="s5lab">' + T("角色性格", "Personalities") + '<button class="s5mini" data-t192open>' + T("调整 ›", "Adjust ›") + '</button></div><p class="s5sub" style="margin:0">' + T("更温柔、更霸道、更毒舌……每个角色单独调", "Gentler, bolder, sharper… per character") + '</p></div>'
      + '<div class="s5sec"><div class="s5lab">' + T("我的配角", "My side characters") + '<small>' + T("围绕你转的人，最多 4 个", "People around you, up to 4") + '</small></div>'
      + sup.map(([id, c]) => '<div class="s5chip"><span><b>' + E(c.n) + '</b> · ' + E(LZs(c.role)) + '</span><button data-s195del="' + E(id) + '">' + T("移除", "Remove") + '</button></div>').join("")
      + (sup.length < 4 ? '<div class="s5row"><input data-s195="sn" maxlength="12" placeholder="' + T("名字", "Name") + '"><select data-s195="sg"><option value="f">' + T("女", "F") + '</option><option value="m">' + T("男", "M") + '</option></select></div><input data-s195="sr" maxlength="40" placeholder="' + T("和我的关系，例如：我的闺蜜 / 前男友 / 经纪人", "Relation to me, e.g. my best friend / ex / manager") + '"><input data-s195="sp" maxlength="80" placeholder="' + T("性格一句话，例如：嘴硬心软，总替我出头", "Personality in one line") + '"><button class="s5mini" data-s195add>＋ ' + T("加入这个配角", "Add this character") + '</button>' : '')
      + '</div>'
      + '<div class="s5sec"><div class="s5lab">' + T("剧情走向", "Story direction") + '</div><textarea data-s195="dir" maxlength="300" placeholder="' + T("例：慢热，先暧昧拉扯，第 3 天以后才确定关系；多一点吃醋", "e.g. slow burn, flirt first, only together after day 3; more jealousy") + '">' + E(s.dir || "") + '</textarea></div>'
      + '<div class="s5sec"><div class="s5lab">' + T("永远不能变的设定", "Facts that never change") + '<small>' + T("一行一条", "one per line") + '</small></div><textarea data-s195="locks" maxlength="500" placeholder="' + T("例：他父母双亡\n我的名字叫林夏，不许改", "e.g. his parents are gone\nmy name is Lin Xia") + '">' + E(s.locks || "") + '</textarea></div>'
      + '<div class="s5sec"><div class="s5lab">' + T("TA 必须记住的事", "They must remember") + '<small>' + T("一行一条", "one per line") + '</small></div><textarea data-s195="pins" maxlength="500">' + E((s.pins || []).join("\n")) + '</textarea>'
      + '<div class="s5lab">' + T("别再提的事", "Never bring up again") + '</div><textarea data-s195="forget" maxlength="300" placeholder="' + T("例：冰美式；去韩国旅行", "e.g. iced americano; the Korea trip") + '">' + E((s.forget || []).join("\n")) + '</textarea></div>'
      + '<div class="s5sec"><div class="s5lab">' + T("回忆录", "Memoir") + '<small>' + T("可以改、可以删", "edit or delete") + '</small></div>'
      + (vols.length ? vols.map((v, i) => '<div class="s5lab" style="font-weight:400;font-size:12.5px;margin:4px 0">' + T("第 " + (i + 1) + " 卷", "Vol. " + (i + 1)) + (v.title ? " · " + E(v.title) : "") + '<button class="s5mini" data-s195vdel="' + i + '">' + T("删除", "Delete") + '</button></div><textarea data-s195vol="' + i + '" maxlength="600">' + E(v.txt || "") + '</textarea>').join("") : '<p class="s5sub">' + T("每聊 10 轮左右自动记一卷", "A volume is written every ~10 turns") + '</p>')
      + '</div><div class="s5save"><button data-s195save>' + T("保存", "Save") + '</button></div></div>';
    sheet(html, d => {
      const q = k => d.querySelector('[data-s195="' + k + '"]');
      const val = k => String((q(k) || {}).value || "").trim();
      const lines = k => val(k).split(/\n+/).map(x => x.trim()).filter(Boolean).slice(0, 12);
      d.querySelectorAll("[data-s195len]").forEach(b => b.onclick = () => { try { localStorage.setItem("miru_len190", b.dataset.s195len); } catch (_) {} d.querySelectorAll("[data-s195len]").forEach(x => x.classList.toggle("on", x === b)); });
      const keep = () => { s.dir = val("dir"); s.locks = val("locks"); s.pins = lines("pins"); s.forget = lines("forget"); };
      d.querySelectorAll("[data-s195del]").forEach(b => b.onclick = () => { keep(); th.cast = (th.cast || []).filter(x => x !== b.dataset.s195del); try { save(); } catch (_) {} panel(th); });
      d.querySelectorAll("[data-s195vdel]").forEach(b => b.onclick = () => { keep(); th.sim.vols.splice(+b.dataset.s195vdel, 1); try { save(); } catch (_) {} panel(th); });
      const add = d.querySelector("[data-s195add]"); if (add) add.onclick = () => {
        const n = val("sn"); if (!n) { try { toast(T("先写名字", "Write a name first")); } catch (_) {} return; }
        keep();
        const id = "u" + Date.now(), r = val("sr"), p = val("sp"), g = (q("sg") || {}).value === "m" ? "m" : "f";
        S.mine = S.mine || {}; S.mine.chars = S.mine.chars || {};
        S.mine.chars[id] = { n, g, age: 24, sup195: true, by: "me", pal: ["#8E7CC3", "#1B1520"], role: { zh: r, en: r }, vibe: { zh: p, en: p }, looks: { zh: "", en: "" }, v: { pitch: 1, rate: 1 } };
        th.cast = (th.cast || []).concat(id);
        try { save(); } catch (_) {}
        try { toast(T(n + " 加入了这个世界", n + " joined this world")); } catch (_) {}
        panel(th);
      };
      const sv = d.querySelector("[data-s195save]"); if (sv) sv.onclick = () => {
        keep();
        const pn = val("pn"), you = val("you");
        th.persona = th.persona || {}; if (pn) th.persona.name = pn; if (you) th.you = you;
        d.querySelectorAll("[data-s195vol]").forEach(t => { const v = th.sim.vols[+t.dataset.s195vol]; if (v) v.txt = String(t.value || "").slice(0, 600); });
        try { inject(th); save(); } catch (_) {}
        try { closeSheet(); toast(T("已保存，从下一句开始生效", "Saved — applies from the next reply")); } catch (_) {}
        try { track && track("sim195", { sup: (th.cast || []).filter(id => (ch(id) || {}).sup195).length }); } catch (_) {}
      };
    });
  }
  window.SIM195 = { panel: () => { const th = cur(); if (th) panel(th); } };
  if (window.SHEET && typeof SHEET.add === "function") SHEET.add("menu", "sim195", "top", function () {
    if (!cur()) return "";
    return '<button class="opt" data-s195open style="margin-bottom:8px"><span class="grow"><b>🎛 ' + T("这一局的设定", "This run's setup") + '</b><br><small style="opacity:.65">' + T("身份、配角、剧情走向、记忆……都在这里改", "Role, side characters, direction, memory — all here") + '</small></span></button>';
  });
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-s195open]"); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const th = cur(); if (!th) return;
    try { closeSheet(); } catch (_) {}
    setTimeout(() => panel(th), 200);
  }, true);
})();

/* ===== 2026-12-01 角色档案卡 + 彩蛋付费解锁 + 买断角色卡（egg196）=====
   老板定的：彩蛋由创作者在剧本 / 角色卡里设计；玩家付钻解锁，收入创作者和平台五五分；可以买断整个角色卡。
   ⇒ 剧里「…」菜单加「📇 角色档案」：每个角色一张档案卡 —— 立绘、身份、性格、说话方式、好感阶段、秘密（关系到「摊牌」免费解锁）、
     创作者放的彩蛋（标题和价格先看到，付钻看全文；可以要求好感到某个阶段才能买）、「买断 TA」一次解锁全部彩蛋（包括以后新加的）。
   彩蛋数据来自作品包 pack.characters[].eggs（Pro 编辑器「人物卡」里填），买断价 pack.characters[].buyout（没填 = 彩蛋总价 6 折，最少 10 💎）。
   付钻走服务器 /api/promo {op:'egg'}：价格按作品包里创作者填的来、从钱包扣钻、创作者自动分一半（五五分，官方作品不分）。
   彩蛋来源（按顺序）：作品包 pack.characters[].eggs（Pro 编辑器）→ 角色卡 studio.eggs（角色工作室）→ 官方剧的 /art/official/<作品ID>.eggs.json。 */
(function () {
  "use strict";
  if (typeof sheet !== "function") return;
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const T = (a, b) => Z() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const LZs = x => { try { return typeof Lz === "function" ? String(Lz(x) || "") : String((x && (x.zh || x.en)) || x || ""); } catch (_) { return ""; } };
  const ME = /^(主角|你|女主|the lead|you|me)$/i;
  const STG = () => [0, 1, 2, 3, 4].map(i => { try { return t("stage." + i); } catch (_) { return String(i); } });
  const price = e => Math.max(1, Math.min(50, Math.round(Number(e && e.price) || 5)));
  const cache = {};
  function packChars(id) {
    if (!cache[id]) cache[id] = (async () => { try { const r = await fetch("/api/works?id=" + encodeURIComponent(id)); if (!r.ok) return []; const j = await r.json(); const p = (j.work || j).pack || {}; return Array.isArray(p.characters) ? p.characters : []; } catch (_) { return []; } })();
    return cache[id];
  }
  const offC = {};
  const offEggs = id => (offC[id] = offC[id] || fetch("/art/official/" + encodeURIComponent(id) + ".eggs.json").then(r => r.ok ? r.json() : {}).catch(() => ({})));
  async function buy(wid, name, k, n) {
    let on = false; try { on = typeof capi === "function" && typeof cloudInfo === "function" && !!cloudInfo().token; } catch (_) {}
    if (!on) { try { toast(T("登录后才能解锁彩蛋", "Sign in to unlock")); } catch (_) {} return false; }
    if ((S.keys || 0) < n) { try { spend(n, "egg196"); } catch (_) {} return false; }
    let r = null; try { r = await capi("/promo", { json: { op: "egg", wid, c: name, k: String(k), n } }); } catch (_) {}
    const j = r && r.j;
    if (r && r.ok && j && j.ok) {
      if (typeof j.gems === "number") { S.keys = j.gems; try { cloudInfo().known = j.gems; } catch (_) {} try { document.querySelectorAll(".chip.num").forEach(x => { x.textContent = "💎 " + S.keys; }); } catch (_) {} }
      return true;
    }
    if (r && r.status === 402) { try { if (typeof paySheet === "function") paySheet(); } catch (_) {} return false; }
    try { toast(T("解锁没成功，没有扣钻，稍后再试", "Couldn't unlock — no diamonds were taken. Try again later")); } catch (_) {}
    return false;
  }
  const workOf = th => { try { const w = wd(th.wid || (th.sim && th.sim.wid)); return w && w.community ? w.community : null; } catch (_) { return null; } };
  const own = () => (S.egg196 = S.egg196 || {});
  const kE = (w, n, k) => w + "|" + n + "|" + k, kB = (w, n) => w + "|" + n + "|*";
  const buyPrice = pc => { const eg = (pc.eggs || []).filter(e => e && e.title); const sum = eg.reduce((a, e) => a + price(e), 0); return Number(pc.buyout) > 0 ? Math.round(Number(pc.buyout)) : Math.max(10, Math.round(sum * 0.6)); };
  const castOf = th => { const w = th && th.wid && typeof wd === "function" ? wd(th.wid) : null; const ids = (th && th.cast && th.cast.length) ? th.cast : (w && w.cast) || []; return ids.filter(id => { const c = ch(id); return c && !ME.test(String(c.n || "")) && !c.sup195; }).slice(0, 12); };

  const css = document.createElement("style");
  css.textContent = ".e196{display:block;width:100%}.e196 .e6who{display:flex;gap:6px;overflow-x:auto;margin:0 0 12px;padding-bottom:2px}.e196 .e6who button{flex:none;padding:6px 12px;border-radius:99px;border:1px solid rgba(255,255,255,.16);background:transparent;color:inherit;font-size:13px}.e196 .e6who button.on{background:rgba(240,183,126,.2);border-color:#F0B77E;color:#F0B77E}"
    + ".e196 .e6top{display:flex;gap:14px;align-items:flex-start;margin:0 0 12px}.e196 .e6pic{flex:none;width:96px;height:128px;border-radius:14px;overflow:hidden;background:rgba(255,255,255,.06);box-shadow:0 0 0 1px rgba(240,183,126,.45)}.e196 .e6pic img{width:100%;height:100%;object-fit:cover;object-position:50% 18%}"
    + ".e196 .e6nm{font-size:20px;font-weight:800;margin:2px 0 4px}.e196 .e6role{font-size:13px;opacity:.75;line-height:1.5}.e196 .e6stage{display:inline-block;margin-top:8px;padding:3px 10px;border-radius:99px;background:rgba(255,120,160,.16);color:#FF9DBB;font-size:12.5px}"
    + ".e196 .e6row{border-top:1px solid rgba(255,255,255,.08);padding:10px 0}.e196 .e6lab{font-size:12px;opacity:.6;margin:0 0 4px;letter-spacing:.04em}.e196 .e6txt{font-size:14px;line-height:1.65;white-space:pre-wrap}"
    + ".e196 .e6egg{border:1px solid rgba(240,183,126,.3);border-radius:12px;padding:10px 12px;margin:0 0 8px;background:rgba(240,183,126,.05)}.e196 .e6egg b{display:block;font-size:14px;margin:0 0 4px}.e196 .e6egg .e6lock{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12.5px;opacity:.85}"
    + ".e196 .e6btn{padding:7px 12px;border-radius:10px;border:0;background:#F0B77E;color:#1B1520;font-weight:700;font-size:13px;flex:none}.e196 .e6btn[disabled]{opacity:.45}.e196 .e6buy{width:100%;margin-top:6px;padding:13px;border-radius:12px;border:0;background:linear-gradient(90deg,#9E7BFF,#FF8FB1);color:#fff;font-size:15px;font-weight:700}.e196 .e6own{text-align:center;font-size:13px;color:#F0B77E;margin-top:6px}";
  document.head.appendChild(css);

  const med = e => e && e.media && e.media.url ? (e.media.type === "video" ? '<video src="' + E(e.media.url) + '" controls playsinline style="width:100%;border-radius:10px;margin:4px 0 8px;background:#000"></video>' : '<img src="' + E(e.media.url) + '" alt="" style="width:100%;border-radius:10px;margin:4px 0 8px">') : "";
  async function open(th, pick) {
    const ids = castOf(th); if (!ids.length) { try { toast(T("这里没有角色档案", "No character files here")); } catch (_) {} return; }
    const cid = ids.includes(pick) ? pick : ids[0], c = ch(cid), wid = workOf(th), name = String(c.n || "");
    const list = wid ? await packChars(wid) : [];
    let pc = list.find(o => o && String(o.name || "") === name) || {};
    if (!(Array.isArray(pc.eggs) && pc.eggs.length) && c.studio && Array.isArray(c.studio.eggs) && c.studio.eggs.length) pc = { eggs: c.studio.eggs, buyout: c.studio.buyout, speech: pc.speech };
    if (!(Array.isArray(pc.eggs) && pc.eggs.length) && wid) { const off = await offEggs(wid); if (off[name]) pc = Object.assign({ speech: pc.speech }, off[name]); }
    const eggs = (Array.isArray(pc.eggs) ? pc.eggs : []).filter(e => e && e.title).slice(0, 8);
    const st = typeof stageOf === "function" ? stageOf(th, cid) : 0, lv = Math.round((th.love && th.love[cid]) || 0), S5 = STG();
    const bought = !!(wid && own()[kB(wid, name)]);
    const has = k => bought || !!(wid && own()[kE(wid, name, k)]);
    let art = ""; try { art = artSrc(cid); } catch (_) {}
    const secret = LZs(c.secret);
    const row = (lab, txt) => txt ? '<div class="e6row"><div class="e6lab">' + lab + '</div><div class="e6txt">' + E(txt) + '</div></div>' : "";
    const html = '<div class="e196">'
      + (ids.length > 1 ? '<div class="e6who">' + ids.map(id => '<button data-e196who="' + E(id) + '" class="' + (id === cid ? "on" : "") + '">' + E(String(ch(id).n || "").split(/[\s·]/)[0]) + '</button>').join("") + '</div>' : "")
      + '<div class="e6top"><div class="e6pic">' + (art ? '<img src="' + E(art) + '" alt="">' : "") + '</div><div style="min-width:0"><div class="e6nm">' + E(name) + '</div><div class="e6role">' + E(LZs(c.role)) + (c.age ? " · " + E(c.age) + T(" 岁", "") : "") + '</div><span class="e6stage">💗 ' + E(S5[st] || "") + " · " + lv + '/100</span></div></div>'
      + row(T("性格", "Personality"), LZs(c.vibe))
      + row(T("喜欢", "Likes"), LZs(c.likes))
      + row(T("说话方式", "How he talks"), c.speech94 || pc.speech || "")
      + (secret ? '<div class="e6row"><div class="e6lab">' + T("秘密", "Secret") + '</div>' + (st >= 3 ? '<div class="e6txt">' + E(secret) + '</div>' : '<div class="e6txt" style="opacity:.6">🔒 ' + T("关系到「" + S5[3] + "」自动解锁", "Unlocks when you reach \"" + S5[3] + "\"") + '</div>') + '</div>' : "")
      + '<div class="e6row"><div class="e6lab">🥚 ' + T("彩蛋", "Easter eggs") + (eggs.length ? " · " + eggs.filter((_, k) => has(k)).length + "/" + eggs.length : "") + '</div>'
      + (eggs.length ? eggs.map((e, k) => {
          if (has(k)) return '<div class="e6egg"><b>' + E(e.title) + '</b>' + med(e) + '<div class="e6txt">' + E(e.body || "") + '</div></div>';
          const need = Math.max(0, Math.min(4, Number(e.need) || 0)), ok = st >= need;
          return '<div class="e6egg"><b>🔒 ' + E(e.title) + (e.media && e.media.url ? (e.media.type === "video" ? " · 🎬" : " · 🖼") : "") + '</b><div class="e6lock"><span>' + (ok ? T("付钻解锁全文", "Unlock with diamonds") : T("好感到「" + S5[need] + "」才能解锁", "Needs \"" + S5[need] + "\"")) + '</span><button class="e6btn" data-e196buy="' + k + '"' + (ok ? "" : " disabled") + '>💎 ' + price(e) + '</button></div></div>';
        }).join("")
        + (bought ? '<div class="e6own">✓ ' + T("已买断 · 以后新加的彩蛋也会自动解锁", "Owned — future eggs unlock automatically") + '</div>' : '<button class="e6buy" data-e196all>💎 ' + buyPrice(pc) + " · " + T("买断 TA（全部彩蛋，含以后新增）", "Own them (all eggs, incl. future ones)") + '</button>')
        : '<div class="e6txt" style="opacity:.6">' + T("作者还没给这个角色放彩蛋", "The author hasn't added eggs for this character yet") + '</div>')
      + '</div></div>';
    sheet(html, d => {
      d.querySelectorAll("[data-e196who]").forEach(b => b.onclick = () => open(th, b.dataset.e196who));
      d.querySelectorAll("[data-e196buy]").forEach(b => b.onclick = async () => {
        const k = +b.dataset.e196buy, e = eggs[k]; if (!e || !wid) return;
        b.disabled = true;
        const ok = await buy(wid, name, k, price(e)); b.disabled = false;
        if (!ok) return;
        own()[kE(wid, name, k)] = Date.now(); try { save(); } catch (_) {}
        try { track && track("egg196", { w: wid, c: name, k, n: price(e) }); } catch (_) {}
        try { toast(T("解锁了：", "Unlocked: ") + e.title); } catch (_) {}
        open(th, cid);
      });
      const all = d.querySelector("[data-e196all]"); if (all) all.onclick = async () => {
        if (!wid) return; const n = buyPrice(pc);
        all.disabled = true;
        const ok = await buy(wid, name, "*", n); all.disabled = false;
        if (!ok) return;
        own()[kB(wid, name)] = Date.now(); try { save(); } catch (_) {}
        try { track && track("egg196_buy", { w: wid, c: name, n }); } catch (_) {}
        try { toast(T("已买断 " + name, "You own " + name + " now")); } catch (_) {}
        open(th, cid);
      };
    });
  }
  window.EGG196 = { open: pick => { const th = S.threads && S.threads[curT]; if (th) open(th, pick); } };
  if (window.SHEET && typeof SHEET.add === "function") SHEET.add("menu", "egg196", "top", function () {
    const th = S.threads && S.threads[curT]; if (!th || !castOf(th).length) return "";
    return '<button class="opt" data-e196open style="margin-bottom:8px"><span class="grow"><b>📇 ' + T("角色档案", "Character files") + '</b><br><small style="opacity:.65">' + T("秘密 · 彩蛋 · 买断角色卡", "Secrets · easter eggs · own the card") + '</small></span></button>';
  });
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-e196open]"); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const th = S.threads && S.threads[curT]; if (!th) return;
    try { closeSheet(); } catch (_) {}
    setTimeout(() => open(th), 200);
  }, true);
})();

/* ===== 2026-12-01 角色工作室也能放彩蛋（studio196）=====
   老板：「只在专业模式里不行，很多用户自己会建角色卡，角色卡这边也要添上类似的内容。」
   ⇒ 角色工作室的「模板」页最下面加「🥚 彩蛋」：标题、内容、价格、好感要求，最多 8 个；再加买断价。
     跟角色一起存进 studio（发布到社区时一起带上），玩家在「📇 角色档案」里解锁，收入创作者和平台五五分（服务器 /api/promo op:'egg' 结算）。 */
(function () {
  "use strict";
  if (typeof sdTplHTML !== "function") return;
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const T = (a, b) => Z() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const NEED = () => [T("不限", "Any"), T("熟起来", "Friendly"), T("暧昧", "Flirting"), T("摊牌", "Confession"), T("在一起", "Together")];
  const css = document.createElement("style");
  css.textContent = ".sd196{margin-top:4px}.sd196 .sd6egg{border:1px solid rgba(240,183,126,.3);border-radius:12px;padding:10px;margin:0 0 10px;background:rgba(240,183,126,.04)}.sd196 .sd6egg input,.sd196 .sd6egg textarea,.sd196 .sd6egg select{width:100%;box-sizing:border-box;margin:0 0 6px}"
    + ".sd196 .sd6row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:12.5px}.sd196 .sd6row input{width:72px!important;margin:0!important}.sd196 .sd6row select{width:auto!important;margin:0!important}.sd196 .sd6del{margin-left:auto;background:none;border:1px solid rgba(255,255,255,.16);color:inherit;border-radius:8px;padding:4px 9px;font-size:12px}";
  document.head.appendChild(css);
  function html() {
    if (!window.SD && typeof SD === "undefined") return "";
    const sd = SD; if (!sd) return "";
    const eg = Array.isArray(sd.eggs) ? sd.eggs : (sd.eggs = []);
    return '<div class="sdsec">🥚 ' + T("彩蛋（玩家付钻解锁，收入你和平台五五分）", "Easter eggs (players unlock with diamonds — 50/50 with you)") + '</div>'
      + '<div class="sd196"><p class="xs faint" style="margin:0 0 8px;line-height:1.5">' + T("只属于这个角色的隐藏内容：一段回忆、一封没寄出的信、手机里那张照片背后的故事……玩家在聊天里打开「📇 角色档案」能看到标题和价格，付钻后看全文。最多 8 个。", "Hidden content only this character has. Players see the title and price in 📇 Character files and pay to read it. Up to 8.") + '</p>'
      + eg.map((e, k) => '<div class="sd6egg"><input data-sd196="' + k + ':title" maxlength="30" placeholder="' + E(T("标题（解锁前玩家能看到）", "Title (visible before unlocking)")) + '" value="' + E(e.title || "") + '">'
        + '<textarea data-sd196="' + k + ':body" rows="3" maxlength="1500" placeholder="' + E(T("内容（付钻解锁后才看到）", "Content (after unlocking)")) + '">' + E(e.body || "") + '</textarea>'
        + '<div class="sd6row" style="margin:0 0 8px">' + (e.media && e.media.url ? (e.media.type === "video" ? '<video src="' + E(e.media.url) + '" muted playsinline controls style="width:120px;border-radius:8px"></video>' : '<img src="' + E(e.media.url) + '" style="width:120px;border-radius:8px">') : '<span class="xs faint">' + T("可以配一张图片或一段视频（解锁后才看到）", "Add an image or a video (shown after unlocking)") + '</span>') + '<label class="sd6del" style="margin-left:0;cursor:pointer">' + (e.media && e.media.url ? T("换一个", "Replace") : T("＋ 上传图片 / 视频", "+ Image / video")) + '<input type="file" accept="image/*,video/mp4,video/quicktime,video/webm" data-sd196up="' + k + '" style="display:none"></label>' + (e.media && e.media.url ? '<button class="sd6del" style="margin-left:0" data-sd196rm="' + k + '">' + T("去掉", "Remove") + '</button>' : "") + '</div>'
        + '<div class="sd6row"><span>' + T("价格 💎", "Price 💎") + '</span><input type="number" min="1" max="50" data-sd196="' + k + ':price" value="' + E(e.price || 5) + '"><span>' + T("好感要求", "Needs") + '</span><select data-sd196="' + k + ':need">' + NEED().map((n, j) => '<option value="' + j + '"' + ((+e.need || 0) === j ? " selected" : "") + '>' + n + '</option>').join("") + '</select><button class="sd6del" data-sd196del="' + k + '">' + T("删除", "Delete") + '</button></div></div>').join("")
      + (eg.length < 8 ? '<button class="btn btn-g btn-sm" data-sd196add="1">＋ ' + T("加一个彩蛋", "Add an egg") + '</button>' : "")
      + '<div class="field" style="margin-top:10px"><label>' + T("买断价 💎（玩家一次解锁全部彩蛋，含以后新加的；留空 = 总价 6 折，最少 10）", "Buyout 💎 (all eggs incl. future ones; empty = 60% of total, min 10)") + '</label><input type="number" min="0" max="500" data-sd196="buyout" value="' + E(sd.buyout || "") + '" placeholder="' + E(T("自动", "Auto")) + '"></div></div>';
  }
  const TP = sdTplHTML;
  sdTplHTML = function () { let h = TP.apply(this, arguments); try { h += html(); } catch (_) {} return h; };
  const put = (x, v) => {
    const sd = SD; if (!sd) return; sd.eggs = Array.isArray(sd.eggs) ? sd.eggs : [];
    const f = x.dataset.sd196;
    if (f === "buyout") { sd.buyout = Math.max(0, Math.min(500, Math.round(Number(v) || 0))) || ""; return; }
    const [k, key] = f.split(":"); const e = sd.eggs[+k]; if (!e) return;
    if (key === "price") e.price = Math.max(1, Math.min(50, Math.round(Number(v) || 1)));
    else if (key === "need") e.need = Math.max(0, Math.min(4, Number(v) || 0));
    else if (key === "title") e.title = String(v).slice(0, 30);
    else if (key === "body") e.body = String(v).slice(0, 1500);
  };
  document.addEventListener("input", e => { const x = e.target.closest && e.target.closest("[data-sd196]"); if (x) put(x, x.value); });
  document.addEventListener("change", e => { const x = e.target.closest && e.target.closest("[data-sd196]"); if (x) put(x, x.value); });
  /* 彩蛋配图 / 视频：跟 Pro 编辑器一样走 /api/pkg（图 ≤4MB；视频 ≤1 分钟、40MB，前 10 秒免费，之后每 10 秒 💎1） */
  document.addEventListener("change", async e => {
    const x = e.target.closest && e.target.closest("[data-sd196up]"); if (!x || typeof SD === "undefined" || !SD) return;
    const k = +x.dataset.sd196up, file = x.files && x.files[0]; x.value = ""; if (!file) return;
    const isVid = /^video\//.test(file.type || ""); if (!isVid && !/^image\//.test(file.type || "")) { try { toast(T("请选图片或视频文件", "Pick an image or a video")); } catch (_) {} return; }
    let tk = ""; try { tk = cloudInfo().token || ""; } catch (_) {} if (!tk) { try { toast(T("请先登录", "Please sign in first")); } catch (_) {} return; }
    try {
      let sec = 0;
      if (isVid) {
        if (file.size > 40 * 1048576) throw new Error(T("视频不能超过 40MB", "Video must be under 40MB"));
        sec = await new Promise(ok => { const v = document.createElement("video"); v.preload = "metadata"; v.onloadedmetadata = () => { ok(v.duration || 0); URL.revokeObjectURL(v.src); }; v.onerror = () => ok(0); v.src = URL.createObjectURL(file); });
        if (!(sec > 0)) throw new Error(T("读不到视频时长，请换一个 mp4 文件", "Can't read the video length — try an mp4"));
        if (sec > 60.5) throw new Error(T("视频最长 1 分钟", "Videos can be up to 1 minute"));
      } else if (file.size > 4 * 1048576) throw new Error(T("图片不能超过 4MB", "Image must be under 4MB"));
      try { toast(T("上传中…", "Uploading…")); } catch (_) {}
      const slot = (isVid ? "VID_egg_" : "CG_egg_") + k + "_" + Date.now().toString(36);
      const r = await fetch("/api/pkg?work=" + encodeURIComponent("studio_" + (SD.edit || "new")) + "&slot=" + encodeURIComponent(slot) + "&mime=" + encodeURIComponent(file.type) + "&name=" + encodeURIComponent(file.name) + (isVid ? "&sec=" + sec.toFixed(1) : ""), { method: "PUT", headers: { Authorization: "Bearer " + tk, "Content-Type": file.type }, body: file });
      const j = await r.json().catch(() => ({})); const url = j.url || (j.asset && j.asset.url);
      if (!r.ok || !url) throw new Error(j.error || r.status);
      SD.eggs = Array.isArray(SD.eggs) ? SD.eggs : []; if (SD.eggs[k]) SD.eggs[k].media = { url, type: isVid ? "video" : "image" };
      try { toast(T("已上传", "Uploaded")); } catch (_) {}
      try { sdRender(1); } catch (_) {}
    } catch (err) { try { toast(T("上传失败：", "Upload failed: ") + (err.message || err)); } catch (_) {} }
  }, true);
  document.addEventListener("click", e => {
    const x = e.target.closest && e.target.closest("[data-sd196rm]"); if (!x || typeof SD === "undefined" || !SD) return;
    e.preventDefault(); e.stopPropagation();
    const g = (SD.eggs || [])[+x.dataset.sd196rm]; if (g) delete g.media;
    try { sdRender(1); } catch (_) {}
  }, true);
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("[data-sd196add],[data-sd196del]"); if (!a || typeof SD === "undefined" || !SD) return;
    e.preventDefault(); e.stopPropagation();
    SD.eggs = Array.isArray(SD.eggs) ? SD.eggs : [];
    if (a.dataset.sd196add) SD.eggs.push({ title: "", body: "", price: 5, need: 0 }); else SD.eggs.splice(+a.dataset.sd196del, 1);
    try { sdRender(1); } catch (_) {}
  }, true);
})();

/* ===== 2026-12-01 手机经常「无法打开此网页」（perf197）=====
   老板截图：iPhone Chrome 打开 miru.plus 经常是「无法打开此网页」那一页 —— 这是页面占内存太多被系统强制关掉，不是服务器挂了。
   查到：① 每次打开都会下载并执行约 13.7MB 的脚本，其中旧版 36 部剧的五语全文包（content36_packs.js，5.7MB）在启动 8 秒后
         会在后台自动加载，哪怕玩家根本不玩那些剧；
         ② 手机本地存档约 4.4MB，接近浏览器 5MB 上限（iPhone 上更紧），其中约 1.8MB 是可以随时重新下载的缓存
         （首页列表 miru_off94_v1、作品包素材 miru_pk180、人物卡 miru_leads165b），而且每次保存都要整段重写。
   ⇒ ① 不再后台预加载 36 部旧剧的全文包：真正打开其中一部时才加载（原来的按需加载 PK36() 还在）。
     ② 本地存档超过 2.4MB 时，先清掉上面三个缓存（下次打开会自动重新下载）；iPhone / iPad 上这三个缓存不再写进本地存档，
        只在这次打开期间放在内存里。 */
(function () {
  "use strict";
  /* ① 拦掉 content36_packs.js 的后台预加载（PK36() 的同步按需加载不经过这里） */
  try {
    const AC = Node.prototype.appendChild;
    Node.prototype.appendChild = function (n) {
      try { if (n && n.tagName === "SCRIPT" && /content36_packs\.js/.test(n.src || "") && !window.PACK36_FULL && !window.__pk36want) return n; } catch (_) {}
      return AC.apply(this, arguments);
    };
  } catch (_) {}
  /* ② 本地存档瘦身 */
  const CACHE = ["miru_off94_v1", "miru_pk180", "miru_leads165b"];
  const IOS = /iPhone|iPad|iPod/i.test(navigator.userAgent || "") || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const total = () => { let n = 0; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); n += k.length + (localStorage.getItem(k) || "").length; } } catch (_) {} return n; };
  try {
    if (IOS || total() > 2400000) CACHE.forEach(k => { try { localStorage.removeItem(k); } catch (_) {} });
    if (IOS) {
      const SI = Storage.prototype.setItem;
      Storage.prototype.setItem = function (k, v) {
        if (this === window.localStorage && CACHE.includes(k)) return;
        return SI.apply(this, arguments);
      };
    }
  } catch (_) {}
  try { track && track("perf197", { ios: IOS ? 1 : 0, ls: Math.round(total() / 1024) }); } catch (_) {}
})();

/* ===== 2026-12-01 「以你为主角的定制故事」（dream198）=====
   老板转来一篇文章：很多女生用 AI 给自己写「以我为主角」的恋爱故事（文章里叫「定制春梦」），这是个大市场，要我们提供。
   ⇒ 创作页最上面加一张卡「💭 定制我的故事」：写一句他是什么样的人、你们怎么认识，选一下基调，
     一键生成一个只属于你的原创男主（或女主）+ 开场，直接进入一对一的故事，之后一直往下写。
   规则：只做原创角色 —— 描述里如果是真实存在的人（明星、网红、现实里认识的人），AI 只取性格类型，换成原创名字和身份。
   文章里女生们的吐槽，做成这个角色的默认规则：同一个小细节别反复提（冰美式）、名字和设定锁死、要求不要句句照搬、
   他要有自己的脾气和情绪，不是无限包容。生成成功才扣钻（💎2）。 */
(function () {
  "use strict";
  if (typeof sdNew !== "function" || typeof sdPublish !== "function" || typeof ask !== "function") return;
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const T = (a, b) => Z() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const PRICE = 2;
  const LN = { zh: "Simplified Chinese", en: "English", ja: "Japanese", ko: "Korean", es: "Spanish" };
  const lang = () => { try { return LN[CL()] || "English"; } catch (_) { return "English"; } };
  const WHO = () => Z() ? ["冷脸霸总", "温柔竹马", "禁欲医生", "痞帅学长", "危险的黑道少主", "年下小狼狗", "冷淡的大学教授", "毒舌搭档"] : ["Cold CEO", "Childhood friend", "Reserved doctor", "Bad-boy senior", "Dangerous heir", "Younger puppy", "Aloof professor", "Sharp-tongued partner"];
  const MEET = () => Z() ? ["多年后重逢", "公司新来的上司", "相亲认识", "他是我的保镖", "合租室友", "暗恋多年的人", "一次意外救了我", "前任回来了"] : ["Reunited after years", "My new boss", "A blind date", "He's my bodyguard", "Roommates", "My long-time crush", "He saved me once", "My ex is back"];
  const TONE = () => [["sweet", T("甜", "Sweet")], ["push", T("拉扯暧昧", "Push & pull")], ["slow", T("慢热", "Slow burn")], ["angst", T("虐一点", "A bit of angst")]];
  const DEF = "Keep it alive: don't keep bringing back the same small detail, prop or preference — mention such things only when they truly matter, and let old topics fade like real life. Names and established backstory never change. Never apply a style request mechanically to every line; vary how it shows. He has his own moods, pride, jealousy and limits — not endlessly accommodating.";

  /* 生成的角色带 dream198 标记：给 AI 的角色卡里多一段「定制故事规则」 */
  if (typeof castCard === "function") {
    const CC = castCard;
    castCard = function (th, cid) {
      let s = CC.apply(this, arguments);
      try { const c = ch(cid); if (c && c.dream198) s += " CUSTOM STORY RULES (the player designed this story with themself as the lead): " + DEF + (c.dream198.tone ? " Tone the player wants: " + c.dream198.tone + "." : ""); } catch (_) {}
      return s;
    };
  }

  const css = document.createElement("style");
  css.textContent = ".dr198card{display:flex;align-items:center;gap:12px;width:100%;margin:6px 0 4px;padding:16px;border-radius:16px;border:1px solid rgba(255,143,177,.35);background:linear-gradient(135deg,rgba(255,143,177,.22),rgba(158,123,255,.16));color:inherit;text-align:left;cursor:pointer}.dr198card b{display:block;font-size:16px}.dr198card small{display:block;opacity:.8;font-size:12.5px;margin-top:3px;line-height:1.5}.dr198card i{font-style:normal;font-size:28px}.dr198card em{margin-left:auto;font-style:normal;opacity:.6}"
    + ".dr198{display:block;width:100%}.dr198 h3{margin:2px 0 4px;font-size:18px}.dr198 .d8sub{font-size:12.5px;opacity:.7;margin:0 0 12px;line-height:1.55}.d8lab{font-size:13px;font-weight:700;margin:12px 0 6px}.dr198 textarea,.dr198 input{width:100%;box-sizing:border-box;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:inherit;padding:10px;font:inherit;font-size:14px}.dr198 textarea{min-height:64px}"
    + ".d8chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 0}.d8chips button{padding:6px 11px;border-radius:99px;border:1px solid rgba(255,255,255,.16);background:transparent;color:inherit;font-size:12.5px}.d8chips button.on{background:rgba(255,143,177,.2);border-color:#FF8FB1;color:#FF8FB1}"
    + ".d8seg{display:flex;gap:6px}.d8seg button{flex:1;padding:9px 4px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:transparent;color:inherit;font-size:13px}.d8seg button.on{background:rgba(158,123,255,.28);border-color:rgba(158,123,255,.7);font-weight:600}"
    + ".d8go{width:100%;margin-top:14px;padding:14px;border-radius:14px;border:0;background:linear-gradient(90deg,#FF8FB1,#9E7BFF);color:#fff;font-size:16px;font-weight:800}.d8go[disabled]{opacity:.6}.d8note{font-size:11.5px;opacity:.55;margin-top:8px;line-height:1.5}";
  document.head.appendChild(css);

  let st = { who: "", meet: "", g: "m", tone: "push", me: "" };
  /* 2026-12-04 老板：「定制我的故事」和「定制我的角色」一样，不对。⇒ 角色分区进来是角色模式（CH=1）：做一张原创角色卡（存进我的角色），
     不是「你是主角」的专属故事；不问你们怎么认识、不问你在故事里的名字，按钮是「生成角色」。互动剧分区进来还是定制故事。 */
  let CH = 0;
  function sheetHTML() { if (CH) return charHTML();
    let myName = ""; try { myName = (persona() || {}).name || ""; } catch (_) {}
    return '<div class="dr198"><h3>💭 ' + T("定制我的故事", "My custom story") + '</h3><p class="d8sub">' + T("你是主角。写一句他是什么样的人、你们怎么认识，生成一个只属于你的原创角色和开场，之后想怎么写就怎么写。", "You're the lead. Describe who he is and how you met — we create an original character and an opening just for you.") + '</p>'
      + '<div class="d8lab">' + T("TA 是", "They are") + '</div><div class="d8seg">' + [["m", T("他", "He")], ["f", T("她", "She")]].map(([k, v]) => '<button data-d8g="' + k + '" class="' + (st.g === k ? "on" : "") + '">' + v + '</button>').join("") + '</div>'
      + '<div class="d8lab">' + T("TA 是什么样的人", "What kind of person") + '</div><textarea data-d8="who" maxlength="300" placeholder="' + E(T("例：表面冷淡、说话很少的外科医生，只在我面前会笑；手很好看，生气时声音会变低", "e.g. a quiet surgeon who only smiles around me")) + '">' + E(st.who) + '</textarea>'
      + '<div class="d8chips">' + WHO().map(x => '<button data-d8chip="who" data-v="' + E(x) + '">' + E(x) + '</button>').join("") + '</div>'
      + '<div class="d8lab">' + T("你们怎么认识 / 现在是什么关系", "How you met / where things stand") + '</div><textarea data-d8="meet" maxlength="300" placeholder="' + E(T("例：高中坐我后排，毕业七年没联系，今天我去医院看病，接诊的是他", "e.g. he sat behind me in high school; seven years later he's my doctor")) + '">' + E(st.meet) + '</textarea>'
      + '<div class="d8chips">' + MEET().map(x => '<button data-d8chip="meet" data-v="' + E(x) + '">' + E(x) + '</button>').join("") + '</div>'
      + '<div class="d8lab">' + T("基调", "Tone") + '</div><div class="d8seg">' + TONE().map(([k, v]) => '<button data-d8tone="' + k + '" class="' + (st.tone === k ? "on" : "") + '">' + v + '</button>').join("") + '</div>'
      + '<div class="d8lab">' + T("你在故事里的名字", "Your name in the story") + '</div><input data-d8="me" maxlength="20" placeholder="' + E(myName || T("留空就用你的昵称", "Leave empty to use your nickname")) + '" value="' + E(st.me) + '">'
      + '<button class="d8go" data-d8go>' + T("生成我的故事 · 💎" + PRICE, "Create my story · 💎" + PRICE) + '</button>'
      + '<p class="d8note">' + T("只生成原创角色：描述里如果是真实存在的人（明星、网红、身边认识的人），会换成原创的名字和身份。生成失败不扣钻。", "Original characters only: real people (celebrities, people you know) become original names and identities. No charge if it fails.") + '</p></div>';
  }
  function charHTML() {
    return '<div class="dr198"><h3>🧬 ' + T("定制我的角色", "Custom character") + '</h3><p class="d8sub">' + T("描述一个你想要的角色，AI 帮你补全外貌、性格、小习惯、秘密和开场白，做成一张原创角色卡，存进「我的角色」，可以自己聊，也可以发布给别人来聊。", "Describe a character — AI fills in looks, personality, habits, a secret and an opening line, and saves it as an original character card you can chat with or publish.") + '</p>'
      + '<div class="d8lab">' + T("性别", "Gender") + '</div><div class="d8seg">' + [["m", T("男", "Male")], ["f", T("女", "Female")]].map(([k, v]) => '<button data-d8g="' + k + '" class="' + (st.g === k ? "on" : "") + '">' + v + '</button>').join("") + '</div>'
      + '<div class="d8lab">' + T("这个角色是什么样的人", "Who is this character") + '</div><textarea data-d8="who" maxlength="300" placeholder="' + E(T("例：表面冷淡、说话很少的外科医生，只对熟的人笑；手很好看，生气时声音会变低", "e.g. a quiet surgeon who only smiles at people he trusts")) + '">' + E(st.who) + '</textarea>'
      + '<div class="d8chips">' + WHO().map(x => '<button data-d8chip="who" data-v="' + E(x) + '">' + E(x) + '</button>').join("") + '</div>'
      + '<div class="d8lab">' + T("身份 / 背景（可选）", "Background (optional)") + '</div><textarea data-d8="meet" maxlength="300" placeholder="' + E(T("例：私立医院的心外科主任，家里是医学世家，和父亲关系很差", "e.g. head of cardiology at a private hospital, estranged from his father")) + '">' + E(st.meet) + '</textarea>'
      + '<div class="d8lab">' + T("聊天风格", "Chat style") + '</div><div class="d8seg">' + TONE().map(([k, v]) => '<button data-d8tone="' + k + '" class="' + (st.tone === k ? "on" : "") + '">' + v + '</button>').join("") + '</div>'
      + '<button class="d8go" data-d8go>' + T("生成角色 · 💎" + PRICE, "Create character · 💎" + PRICE) + '</button>'
      + '<p class="d8note">' + T("只生成原创角色：真实存在的人会换成原创的名字和身份。生成失败不扣钻。", "Original characters only. No charge if it fails.") + '</p></div>';
  }
  const TONE_EN = { sweet: "sweet and warm", push: "push-and-pull, charged flirting", slow: "slow burn", angst: "a little angst before the sweetness" };
  async function generate(d) {
    const who = st.who.trim(), meet = st.meet.trim();
    if (who.length < 2) { try { toast(T("先写一句 TA 是什么样的人", "Describe them first")); } catch (_) {} return; }
    if ((S.keys || 0) < PRICE) { try { spend(PRICE, "dream198"); } catch (_) {} return; }
    let myName = st.me.trim(); if (!myName) { try { myName = (persona() || {}).name || ""; } catch (_) {} }
    const go = d.querySelector("[data-d8go]"); if (go) { go.disabled = true; go.textContent = T("正在为你写…（约 20 秒）", "Writing your story… (~20s)"); }
    let r = null;
    try {
      r = await ask((CH ? "Create ONE original character card for an AI character-chat app (anyone can chat with this character; the user is the creator, not necessarily the love interest)." +
        "\nThe creator describes the character: \"" + who.slice(0, 300) + "\"" +
        "\nBackground: \"" + (meet || "your choice, specific and believable").slice(0, 300) + "\"" +
        "\n'rel' = how they usually treat a stranger who starts talking to them; 'opening' = their first message to whoever opens the chat." :
        "Create ONE original romance character and an opening scene for an interactive story where the PLAYER is the lead." +
        "\nThe player describes the love interest: \"" + who.slice(0, 300) + "\"" +
        "\nHow they met / where things stand: \"" + (meet || "your choice, make it intimate and specific").slice(0, 300) + "\"") +
        "\nThe love interest is " + (st.g === "f" ? "a woman" : "a man") + ", an adult (24-38). Tone: " + TONE_EN[st.tone] + "." + (myName && !CH ? " The player's name in the story: " + myName + "." : "") +
        "\nIMPORTANT: if the description names or clearly points to a real, identifiable person (a celebrity, influencer, public figure, or someone the player knows in real life), do NOT use their name, likeness or identifying details — create an original character inspired only by the general personality type." +
        "\nGive them a real flaw and their own wants; not a perfect, endlessly accommodating partner." +
        "\nReturn JSON only: {\"name\":\"full name\",\"age\":30,\"role\":\"who they are, one line\",\"rel\":\"their relationship to the player, one line\",\"looks\":\"appearance, 1-2 sentences\",\"vibe\":\"personality and contradiction, 2 sentences\",\"tells\":\"3 small habits separated by ' / '\",\"style\":\"how they love, one line\",\"setting\":\"city · place where the story opens\",\"secret\":\"one secret they keep\",\"speech\":\"how they talk, one line\",\"opening\":\"the opening message: *a short action in asterisks* then what they say to the player, 2-4 sentences, ending on a hook\",\"callYou\":\"what they call the player\"}" +
        "\nWrite every field in " + lang() + ".", { modelTier: "default", timeout: 40000, maxTokens: 1400 });
    } catch (_) {}
    if (!r || !r.name || !r.opening) { if (go) { go.disabled = false; go.textContent = T("再试一次 · 💎" + PRICE, "Try again · 💎" + PRICE); } try { toast(T("这次没写出来，没扣钻，再试一次", "Didn't work this time — no charge. Try again")); } catch (_) {} return; }
    let ok = false; try { ok = spend(PRICE, "dream198"); } catch (_) {}
    if (!ok) { if (go) { go.disabled = false; go.textContent = T("生成我的故事 · 💎" + PRICE, "Create my story · 💎" + PRICE); } return; }
    const S2 = v => String(v == null ? "" : v).slice(0, 600);
    try {
      SD = { name: "", age: "", g: "m", callYou: "", role: "", rel: "", style: "", setting: "", looks: "", vibe: "", tells: "", secret: "", opening: "", gong: [], shou: [], pair: "bl", img: null, chat: [], step: 0, filled: {}, ver: 0, edit: null };
      Object.assign(SD, { name: S2(r.name).slice(0, 30), age: String(Math.max(21, Math.min(45, parseInt(r.age) || 28))), g: st.g, role: S2(r.role), rel: S2(r.rel), looks: S2(r.looks), vibe: S2(r.vibe) + (r.speech ? (Z() ? " 说话方式：" : " How they talk: ") + S2(r.speech) : ""), tells: S2(r.tells), style: S2(r.style), setting: S2(r.setting), secret: S2(r.secret), opening: S2(r.opening), callYou: S2(r.callYou).slice(0, 20), chat: [], step: 99, filled: {} });
      const before = new Set(Object.keys(S.mine.chars || {}));
      try { closeSheet(); } catch (_) {}
      sdPublish();
      const id = Object.keys(S.mine.chars || {}).find(k => !before.has(k) && S.mine.chars[k].n === SD_nameOf(r));
      const cid = id || Object.keys(S.mine.chars || {}).filter(k => !before.has(k))[0];
      if (cid && S.mine.chars[cid] && !CH) { S.mine.chars[cid].dream198 = { tone: TONE_EN[st.tone], who: who.slice(0, 300), meet: meet.slice(0, 300), at: Date.now() }; if (r.speech) S.mine.chars[cid].speech94 = S2(r.speech); try { save(); } catch (_) {} }
      try { track && track("dream198", { tone: st.tone, g: st.g }); } catch (_) {}
      st = { who: "", meet: "", g: st.g, tone: st.tone, me: st.me };
    } catch (e) { try { console.warn("[dream198]", e); toast(T("出了点问题，请再试一次", "Something went wrong — try again")); } catch (_) {} }
  }
  const SD_nameOf = r => String(r.name || "").slice(0, 30);
  function open(o) {
    CH = o && o.char ? 1 : 0;
    sheet(sheetHTML(), d => {
      d.querySelectorAll("[data-d8]").forEach(x => x.addEventListener("input", () => { st[x.dataset.d8] = x.value; }));
      d.querySelectorAll("[data-d8g]").forEach(b => b.onclick = () => { st.g = b.dataset.d8g; d.querySelectorAll("[data-d8g]").forEach(x => x.classList.toggle("on", x === b)); });
      d.querySelectorAll("[data-d8tone]").forEach(b => b.onclick = () => { st.tone = b.dataset.d8tone; d.querySelectorAll("[data-d8tone]").forEach(x => x.classList.toggle("on", x === b)); });
      d.querySelectorAll("[data-d8chip]").forEach(b => b.onclick = () => {
        const k = b.dataset.d8chip, ta = d.querySelector('[data-d8="' + k + '"]'); if (!ta) return;
        const v = b.dataset.v; ta.value = ta.value.trim() ? ta.value.trim() + "，" + v : v; st[k] = ta.value; b.classList.add("on");
      });
      const go = d.querySelector("[data-d8go]"); if (go) go.onclick = () => generate(d);
    });
  }
  window.DREAM198 = { open, openChar: () => open({ char: 1 }) };
  function paint() {
    let w = "我的作品"; try { w = t("cre.works"); } catch (_) {}
    const sec = [...document.querySelectorAll(".eyebrow")].find(e => (e.textContent || "").trim() === w || /^(我的作品|My works|My Works)$/.test((e.textContent || "").trim()));
    if (!sec) return; const host = sec.closest(".sec"); const root = host && host.parentNode; if (!root || root.querySelector(".dr198card")) return;
    const b = document.createElement("button"); b.className = "dr198card"; b.type = "button";
    b.innerHTML = '<i>💭</i><span><b>' + T("定制我的故事", "My custom story") + '</b><small>' + T("你是主角 · 一句话描述 TA，生成只属于你的原创恋人和开场", "You're the lead — describe them in a line, get an original love interest and opening") + '</small></span><em>›</em>';
    b.onclick = open;
    root.insertBefore(b, root.firstChild);
  }
  if (typeof renderCreate === "function") {
    const R = renderCreate;
    renderCreate = function () { const r = R.apply(this, arguments); try { paint(); } catch (_) {} setTimeout(() => { try { paint(); } catch (_) {} }, 600); return r; };
  }
})();

/* ===== 2026-12-01 成人内容那边完全不加载 AdSense（ads199）=====
   AdSense 审核没过（「需要符合 AdSense 计划政策」），原因大概率是站里有 18+ 内容 —— AdSense 不允许广告出现在成人内容旁边。
   老板定：成人内容那边完全不加载 AdSense。
   ⇒ 「成人场景」= 正在看 / 玩的作品标了 18+（w.adult76 / w.adult）：剧情聊天、自由模式、作品详情页。
     · 在成人场景里：AdSense 脚本不加载（等回到全年龄页面再加载）；页面上已有的广告位、自动广告、插页广告全部隐藏；
       看广告领钻（adBreak）也不弹，直接按「广告没准备好」处理。
     · 全年龄页面照常。 */
(function () {
  "use strict";
  const isAdultW = w => !!(w && (w.adult76 || w.adult === true || w.adult76 === 1));
  let lastW = null;
  ["openStory", "storyPage"].forEach(fn => { try { const F = window[fn] || eval(fn); if (typeof F !== "function") return; const W = function (id) { lastW = id; return F.apply(this, arguments); }; try { eval(fn + " = W"); } catch (_) { window[fn] = W; } } catch (_) {} });
  const visible = id => { const e = document.getElementById(id); return !!(e && !e.hidden && e.offsetParent !== null); };
  function adultNow() {
    try {
      if (visible("s-chat")) {
        const th = S.threads && S.threads[curT]; if (!th) return false;
        if (isAdultW(wd(th.wid || (th.sim && th.sim.wid)))) return true;
        const c = ch((th.cast || [])[0]); if (c && c.w && isAdultW(wd(c.w))) return true;
        return false;
      }
      if ((visible("s-story") || visible("s-play")) && lastW && isAdultW(wd(lastW))) return true;
    } catch (_) {}
    return false;
  }
  window.__adultNow199 = adultNow;
  /* 1) 成人场景里不插 AdSense 脚本；回到全年龄页面再补插 */
  let pending = null;
  try {
    const AC = Node.prototype.appendChild;
    Node.prototype.appendChild = function (n) {
      try { if (n && n.tagName === "SCRIPT" && /adsbygoogle\.js/.test(n.src || "") && adultNow()) { pending = { host: this, n }; return n; } } catch (_) {}
      return AC.apply(this, arguments);
    };
    setInterval(() => { try { if (pending && !adultNow()) { const p = pending; pending = null; AC.call(p.host, p.n); } } catch (_) {} }, 1500);
  } catch (_) {}
  /* 2) 成人场景里隐藏所有广告元素 */
  const css = document.createElement("style");
  css.textContent = "html.noads199 ins.adsbygoogle,html.noads199 .google-auto-placed,html.noads199 iframe[id^='aswift'],html.noads199 iframe[src*='googlesyndication'],html.noads199 iframe[src*='doubleclick'],html.noads199 [id^='google_ads_iframe'],html.noads199 .adsbygoogle-noablate{display:none!important;visibility:hidden!important}";
  document.head.appendChild(css);
  const tick = () => { try { document.documentElement.classList.toggle("noads199", adultNow()); } catch (_) {} };
  setInterval(tick, 1000);
  if (window.UI && typeof UI.add === "function") UI.add("ads199", tick);
  /* 3) 成人场景里不弹看广告（插页 / 激励） */
  const wrap = () => {
    const B = window.adBreak; if (typeof B !== "function" || B.__ads199) return;
    const W = function (o) {
      if (adultNow()) { try { o && typeof o.adBreakDone === "function" && o.adBreakDone({ breakStatus: "notReady", breakType: o.type }); } catch (_) {} return; }
      return B.apply(this, arguments);
    };
    W.__ads199 = 1; window.adBreak = W;
  };
  wrap(); setInterval(wrap, 3000);
})();

/* ===== 2026-12-01 用户反映「无法注册」（reg200）=====
   截图：「创建账号」点了只提示「请先获取邮箱验证码」，可页面上根本没有验证码输入框和「发送验证码」按钮 —— 死循环，谁都注册不了。
   查到：服务器已经开了邮箱验证（/api/auth?providers=1 → verify:true，注册必须带验证码），
         但 App 里读到的是缓存的旧登录配置（没有 verify 这一项），所以从来不插验证码那一栏。
   ⇒ 注册表单出现时（弹窗、切到「注册」页签、引导页最后一步都算），直接向服务器重新要一次最新配置；
     需要验证码就补上「验证码」输入框和「发送验证码」按钮（发送、倒计时、注册时带上验证码，都沿用原来那套）。 */
(function () {
  "use strict";
  if (typeof authSheet70 !== "function") return;
  let prov = null, at = 0;
  const fresh = () => { if (!prov || Date.now() - at > 5 * 60e3) { at = Date.now(); prov = fetch("/api/auth?providers=1", { cache: "no-store" }).then(r => r.json()).catch(() => null); } return prov; };
  const lbl = k => { try { return typeof rc87 === "function" ? rc87(k) : (k === "send" ? "发送验证码" : ""); } catch (_) { return "发送验证码"; } };
  const ph = () => { try { return au("code"); } catch (_) { return "验证码"; } };
  const ES = s => { try { return esc(s); } catch (_) { return String(s || ""); } };
  function addCode() {
    if (!document.querySelector("#au7n") || document.querySelector("#au7rc")) return;
    fresh().then(p => {
      if (!p || !p.verify) return;
      const pw = document.querySelector("#au7p"); if (!pw || !document.querySelector("#au7n") || document.querySelector("#au7rc")) return;
      pw.insertAdjacentHTML("afterend", '<div class="rc87"><input id="au7rc" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="' + ES(ph()) + '" class="up66i"><button class="btn btn-g" data-rc87="1">' + ES(lbl("send")) + '</button></div>');
      try { track && track("reg200", { add: 1 }); } catch (_) {}
    });
  }
  const A = authSheet70;
  authSheet70 = function (mode) { const r = A.apply(this, arguments); if (mode === "register") { addCode(); setTimeout(addCode, 500); } return r; };
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; if (document.querySelector("#au7n") && !document.querySelector("#au7rc")) addCode(); }, 150); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
  fresh();
})();

/* ===== 2026-12-01 新用户点「我已有帳號」提示「伺服器暫時連不上」（acct203）=====
   原因：后台关掉了游客模式（guest_allowed=false，新设备不能先当游客），App 启动时建游客账号会被服务器拒绝（403 please sign in），
         于是「已连上服务器」的标记一直是关的；点「我已有帳號 / 注册」时只看这个标记，就误报「伺服器暫時連不上」，新用户根本进不了登录页。
   ⇒ 这两个按钮改成：服务器健康检查能通就直接打开登录 / 注册页（不再要求先有游客账号）；真的连不上才提示。 */
(function () {
  "use strict";
  document.addEventListener("click", async e => {
    const x = e.target.closest && e.target.closest('[data-acct69="login"],[data-acct69="register"]'); if (!x) return;
    try { if (typeof CL0 !== "undefined" && CL0.on) return; } catch (_) { return; }
    e.preventDefault(); e.stopImmediatePropagation();
    const m = x.dataset.acct69;
    let ok = false;
    try { const r = await fetch("/api/health", { cache: "no-store" }); const j = await r.json(); ok = r.ok && j && j.ok; } catch (_) {}
    if (!ok) { try { toast(CL() === "zh" ? "服务器暂时连不上，请稍后再试" : "Can't reach the server right now — try again soon"); } catch (_) {} return; }
    try { CL0.checked = false; } catch (_) {}
    try { if (typeof authSheet70 === "function") authSheet70(m === "login" ? "login" : "register"); else acctSheet(m === "login" ? "login" : "register"); } catch (err) { try { acctSheet(m); } catch (_) {} }
    try { track && track("acct203", { m }); } catch (_) {}
  }, true);
})();

/* ===== 2026-12-01 老板：把引导页最下方的「我已有帳號」删掉（ob204）===== */
(function () {
  "use strict";
  const css = document.createElement("style");
  css.textContent = "#obLogin{display:none!important}";
  document.head.appendChild(css);
  const rm = () => { try { const b = document.getElementById("obLogin"); if (b) b.remove(); } catch (_) {} };
  rm(); setInterval(rm, 1500);
})();

/* ===== 2026-12-01 老板：点「专业版」整页黑、像卡死（pro205）=====
   专业版是一个单独的编辑器页面，用一层全屏黑底的框打开；框里的编辑器还没加载出来（或加载失败）时，用户只看到一整页黑，没有任何提示，也关不掉。
   ⇒ 打开时黑底上显示「正在打开专业版…」和右上角「✕ 关闭」；编辑器画出来以后这些自动隐藏；
     12 秒还没出来，就提示「打开得有点慢」，给「重新打开」和「关闭」两个按钮。 */
(function () {
  "use strict";
  if (typeof window.openStudioPro !== "function") return;
  const O = window.openStudioPro;
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  window.openStudioPro = function () {
    (window.__bc||function(){})("p205:start"); const r = O.apply(this, arguments); (window.__bc||function(){})("p205:orig-done");
    try {
      const d = document.getElementById("prox"); if (!d || d.querySelector(".pro205")) return r;
      const f = d.querySelector("iframe"); if (f) { f.style.position = "relative"; f.style.zIndex = "1"; }
      const ov = document.createElement("div"); ov.className = "pro205";
      ov.style.cssText = "position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:#fff;font:15px system-ui,sans-serif;background:#0e0b14";
      ov.innerHTML = '<div class="pro205s" style="width:34px;height:34px;border-radius:50%;border:3px solid rgba(255,255,255,.18);border-top-color:#FF8FB1;animation:pro205 .9s linear infinite"></div><div class="pro205t">' + (Z() ? "正在打开专业版…" : "Opening Studio Pro…") + '</div><div class="pro205b" style="display:none;gap:10px"><button data-pro205="re" style="padding:10px 18px;border-radius:12px;border:0;background:#9E7BFF;color:#fff;font-size:14px">' + (Z() ? "重新打开" : "Retry") + '</button><button data-pro205="x" style="padding:10px 18px;border-radius:12px;border:1px solid rgba(255,255,255,.25);background:transparent;color:#fff;font-size:14px">' + (Z() ? "关闭" : "Close") + '</button></div>';
      const x = document.createElement("button"); x.textContent = "✕"; x.setAttribute("data-pro205", "x");
      x.style.cssText = "position:absolute;top:10px;right:12px;z-index:3;width:36px;height:36px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.4);color:#fff;font-size:16px";
      if (!document.getElementById("pro205k")) { const k = document.createElement("style"); k.id = "pro205k"; k.textContent = "@keyframes pro205{to{transform:rotate(360deg)}}"; document.head.appendChild(k); }
      d.append(ov, x);
      const ready = () => { try { const b = f && f.contentDocument && f.contentDocument.body; const rt = b && b.querySelector("#root"); return !!(b && ((b.innerText || "").trim().length > 20 || (rt && rt.querySelectorAll("*").length > 25))); } catch (_) { return false; } };
      const t0 = Date.now();
      const iv = setInterval(() => {
        if (!document.body.contains(d)) { clearInterval(iv); return; }
        if (ready()) { clearInterval(iv); ov.remove(); x.style.display = "none"; return; }
        if (Date.now() - t0 > 12000) { const t = ov.querySelector(".pro205t"); if (t) t.textContent = Z() ? "打开得有点慢，网络可能不太好" : "This is taking a while — the network may be slow"; const b = ov.querySelector(".pro205b"); if (b) b.style.display = "flex"; const s = ov.querySelector(".pro205s"); if (s) s.style.display = "none";
          /* 2026-12-04 老板：电脑上专业版一直打不开 ⇒ 卡住时查一下原因写在提示里（编辑器文件 404 / 网络错误 / 页面报错），再给一个「在新标签页打开」 */
          if (!ov.dataset.diag) { ov.dataset.diag = 1; (async () => { let why = "";
            try { const doc = f && f.contentDocument; const sc = doc && doc.querySelector('script[type="module"][src]'); const src = sc ? sc.src : null;
              if (!doc || !doc.body) why = Z() ? "编辑器页面没有载入" : "Editor page didn't load";
              else if (src) { const r = await fetch(src, { method: "GET", cache: "no-store" }); if (!r.ok) why = (Z() ? "编辑器文件取不到（" : "Editor file failed (") + r.status + (Z() ? "），请按 Ctrl+Shift+R 强制刷新整个网站后再试" : ") — hard-refresh the site (Ctrl+Shift+R) and retry"); else why = Z() ? "编辑器文件已下载但没有显示，可能是浏览器插件拦截了脚本" : "Editor downloaded but didn't start — a browser extension may be blocking scripts"; }
            } catch (e2) { why = (Z() ? "网络错误：" : "Network error: ") + String(e2 && e2.message || e2).slice(0, 60); }
            try { const pe = (f && f.contentWindow && f.contentWindow.__pe) || []; if (pe.length) why = (why ? why + " · " : "") + pe.slice(0, 2).join(" | ").slice(0, 160); const b0 = f && f.contentDocument && f.contentDocument.body; track && track("pro205_fail", { why: why.slice(0, 300), len: b0 ? (b0.innerText || "").length : -1, kids: b0 ? b0.querySelectorAll("*").length : -1, ua: navigator.userAgent.slice(0, 120) }); } catch (_) {}
            const t2 = ov.querySelector(".pro205t"); if (t2 && why) t2.innerHTML = t2.textContent + '<br><small style="opacity:.7;font-size:12.5px">' + why.replace(/[<>&]/g, "") + "</small>";
            const bx = ov.querySelector(".pro205b"); if (bx && !bx.querySelector(".pro205n")) { const a2 = document.createElement("a"); a2.className = "pro205n"; a2.href = "/web/dist/index.html?v=" + Date.now() + "#pro"; a2.target = "_blank"; a2.rel = "noopener"; a2.textContent = Z() ? "在新标签页打开" : "Open in new tab"; a2.style.cssText = "padding:9px 16px;border-radius:12px;border:1px solid rgba(255,255,255,.25);color:#fff;text-decoration:none;font-size:14px"; bx.appendChild(a2); }
          })(); } }
      }, 300);
      d.addEventListener("click", e => {
        const b = e.target.closest && e.target.closest("[data-pro205]"); if (!b) return;
        clearInterval(iv); d.remove();
        if (b.dataset.pro205 === "re") setTimeout(() => window.openStudioPro(), 50);
      });
      try { track && track("pro205", { open: 1 }); } catch (_) {}
    } catch (_) {}
    return r;
  };
})();

/* ===== 2026-12-01 长回复（沉浸）附「角色状态」栏（stat206）=====
   老板：长回复要做成「角色状态栏」那种 —— 当前互动的角色、外在、身体、对玩家的好感度（带原因）、内心OS。
         所有剧本、自由模式、用户自建作品、用户自建角色卡、快速 / 专业编辑器做出来的剧本都要有。
   ⇒ 这些地方的聊天都走同一个 reply() / ask()，所以在这里统一加：
     · 回复长度选「沉浸」时，让模型在同一次回复里多给一个 card206 字段（不多调一次模型、不扣钻）；
     · 好感度数字用游戏里真实的好感值（th.love），模型只写「为什么是这个感觉」，前后不会对不上；
     · 卡片存进那条消息（m.card206），翻聊天记录、重开 App 都还在；点标题可以折叠。
     · 尺度跟作品本身的尺度走；亲密场景里角色的状态只写你情我愿，不写恐惧、痛苦、被强迫。 */
(function () {
  "use strict";
  if (typeof ask !== "function" || typeof reply !== "function") return;
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const on = () => { try { return (localStorage.getItem("miru_len190") || "mid") === "long"; } catch (_) { return false; } };
  const ES = s => { try { return esc(s); } catch (_) { return String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]); } };
  const nm = id => { try { const c = ch(id); return c ? (typeof first === "function" ? first(c.n) : c.n) : ""; } catch (_) { return ""; } };
  const meName = () => { try { return me() || (Z() ? "你" : "you"); } catch (_) { return Z() ? "你" : "you"; } };
  let cur = null, pend = null;
  const RULE = () => [
    'ALSO add one more top-level key to the same JSON: "card206":{"who":"<cast id of the character the player is mainly interacting with this turn>","outer":"...","body":"...","feel":"...","os":"..."} — a character status panel shown under the reply.',
    "outer = how they look right now (expression, eyes, hair, clothes, posture), 1–2 vivid sentences.",
    "body = their physical state right now (breath, heartbeat, temperature, tension, what their hands are doing), 1–2 sentences, matching this story's heat level.",
    "feel = in a few words, how they feel about the player right now and why (no numbers).",
    "os = their inner monologue, first person, raw and fragmented, may trail off with …… ; it may reveal what they would never say aloud, but never a secret they don't know yet.",
    "Write it in the same language as the beats. In intimate moments the character's state always reflects willing, mutual desire — never fear, pain or being forced; if the character is upset, it shows the scene slowing down.",
  ].join("\n");
  const A0 = ask;
  ask = async function (prompt, opts) {
    let want = false;
    try {
      if (on() && typeof prompt === "string" && /"beats"\s*:/.test(prompt) && prompt.indexOf("card206") < 0) {
        want = true;
        prompt = prompt + "\n\nSTATUS PANEL — " + RULE();
        opts = Object.assign({}, opts || {});
        opts.maxTokens = Math.max(Number(opts.maxTokens) || 0, 3300);
        opts.timeout = Math.max(Number(opts.timeout) || 0, 45000);
      }
    } catch (_) { want = false; }
    const r = await A0.call(this, prompt, opts);
    try { if (want && r && r.card206 && typeof r.card206 === "object") pend = r.card206; } catch (_) {}
    return r;
  };
  const R0 = reply;
  reply = async function (th) {
    cur = th; pend = null;
    const n0 = (th && Array.isArray(th.msgs)) ? th.msgs.length : 0;
    let ok;
    try { ok = await R0.apply(this, arguments); }
    finally {
      try {
        const c = pend; pend = null;
        if (c && th && Array.isArray(th.msgs) && th.msgs.length > n0) {
          let i = th.msgs.length - 1;
          for (; i >= n0; i--) { const m = th.msgs[i]; if (m && m.who !== "me" && m.who !== "sys") break; }
          if (i >= n0) {
            let who = String(c.who || "");
            if (!nm(who)) { try { who = (typeof mainOf === "function" ? mainOf(th) : "") || (th.cast || [])[0] || ""; } catch (_) { who = (th.cast || [])[0] || ""; } }
            th.msgs[i].card206 = { who, outer: String(c.outer || "").slice(0, 300), body: String(c.body || "").slice(0, 300), feel: String(c.feel || "").slice(0, 120), os: String(c.os || "").slice(0, 300), love: Number((th.love || {})[who]) || 0 };
            try { save(); } catch (_) {}
            try { track && track("stat206", { ok: 1 }); } catch (_) {}
            setTimeout(paint, 60);
          }
        }
      } catch (_) {}
      if (cur === th) cur = null;
    }
    return ok;
  };

  const css = document.createElement("style");
  css.textContent = ".st206{margin:6px 12px 12px 46px;max-width:560px;border-radius:14px;background:rgba(250,250,253,.94);color:#1f2230;box-shadow:0 4px 18px rgba(0,0,0,.25);font-size:14px;line-height:1.75;overflow:hidden}"
    + ".st206 .h{display:flex;align-items:center;gap:8px;padding:11px 16px 9px;font-weight:700;font-size:14.5px;border-bottom:1px solid rgba(40,50,90,.14);cursor:pointer;user-select:none}"
    + ".st206 .h i{font-style:normal;margin-left:auto;font-weight:400;font-size:12px;opacity:.5}"
    + ".st206 .b{padding:10px 16px 14px;display:flex;flex-direction:column;gap:4px}.st206 .b p{margin:0}.st206 .b b{font-weight:600;color:#4a3f8f}"
    + ".st206 .lv{font-variant-numeric:tabular-nums;font-weight:700}.st206.cl .b{display:none}"
    + ".st206 .os{color:#5b5f73;font-style:italic}";
  document.head.appendChild(css);
  const L = () => Z() ? { t: "角色状态", who: "当前主要互动的角色", outer: "外在", body: "身体", aff: "对{u}好感度", os: "内心OS", fold: "收起", open: "展开" }
                      : { t: "Character status", who: "Interacting with", outer: "Looks", body: "Body", aff: "Affection for {u}", os: "Inner voice", fold: "hide", open: "show" };
  const html = (c, mi) => {
    const l = L(), n = nm(c.who) || c.who || "";
    const row = (k, v, cls) => v ? '<p' + (cls ? ' class="' + cls + '"' : '') + '><b>' + ES(k) + (Z() ? "：" : ": ") + '</b>' + ES(v) + '</p>' : "";
    return '<div class="st206" data-st206="' + mi + '"><div class="h">◈ ' + ES(l.t) + '<i>' + ES(l.fold) + '</i></div><div class="b">'
      + row(l.who, n) + row(l.outer, c.outer) + row(l.body, c.body)
      + '<p><b>' + ES(l.aff.replace("{u}", meName())) + (Z() ? "：" : ": ") + '</b><span class="lv">' + (Number(c.love) || 0) + '</span>' + (c.feel ? (Z() ? "（" : " (") + ES(c.feel) + (Z() ? "）" : ")") : "") + '</p>'
      + row(l.os, c.os, "os") + '</div></div>';
  };
  function paint() {
    try {
      const box = document.getElementById("msgs"); if (!box) return;
      const th = S.threads && S.threads[curT]; if (!th || !Array.isArray(th.msgs)) return;
      box.querySelectorAll(".m-row[data-mi]").forEach(row => {
        const mi = row.getAttribute("data-mi"), m = th.msgs[+mi];
        if (!m || !m.card206) return;
        let nx = row.nextElementSibling;
        while (nx && !nx.classList.contains("m-row") && !nx.classList.contains("st206")) nx = nx.nextElementSibling;
        if (nx && nx.classList.contains("st206") && nx.getAttribute("data-st206") === mi) return;
        if (box.querySelector('.st206[data-st206="' + mi + '"]')) return;
        row.insertAdjacentHTML("afterend", html(m.card206, mi));
      });
    } catch (_) {}
  }
  document.addEventListener("click", e => {
    const h = e.target.closest && e.target.closest(".st206 .h"); if (!h) return;
    const card = h.parentNode; card.classList.toggle("cl");
    const i = h.querySelector("i"); if (i) i.textContent = card.classList.contains("cl") ? L().open : L().fold;
  }, true);
  /* 「回复长度」里说明一下：沉浸 = 长回复 + 角色状态栏 */
  function hint() {
    try {
      document.querySelectorAll(".len190").forEach(b => {
        let s = b.querySelector(".st206n");
        if (!s) { s = document.createElement("small"); s.className = "st206n"; b.appendChild(s); }
        const tx = on() ? (Z() ? "◈ 沉浸模式下，每次回复下面会附上「角色状态」：外在、身体、好感度、内心OS" : "◈ Immersive adds a character status panel under each reply") : "";
        if (s.textContent !== tx) s.textContent = tx;
      });
    } catch (_) {}
  }
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest("[data-len190]")) setTimeout(hint, 30); });
  if (window.UI && typeof UI.add === "function") UI.add("stat206", () => { paint(); hint(); });
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; paint(); hint(); }, 150); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
})();

/* ===== 2026-12-01 专业版打开太慢（pro207）=====
   老板：点「专业版」要转好几秒圈。
   实测（桌面、美国机房）：从点下去到编辑器出来约 5.2 秒 ——
     编辑器页面 0.3～1.7 秒 → 再下载 256KB 的编辑器程序 1.5～2.4 秒 → 解析运行 → 最后才出界面；
     而且编辑器程序每次都要重新跟服务器确认一遍（服务器给的是 no-cache），国内网络每确认一次就是一个来回。
   ⇒ 用户一进「创作」页，就在后台悄悄把编辑器页面、程序和样式先下好（只下一次，约 260KB）；
     真点「专业版」时直接从缓存拿，基本只剩解析的时间。
     （服务器那边同时把带版本号的编辑器文件改成长期缓存，见部署说明。） */
(function () {
  "use strict";
  let done = false;
  function warm() {
    if (done) return; done = true;
    try {
      const c = navigator.connection; if (c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ""))) return;
    } catch (_) {}
    fetch("/web/dist/index.html", { cache: "no-cache" }).then(r => r.ok ? r.text() : "").then(h => {
      const urls = []; h.replace(/(?:src|href)="(\/web\/dist\/assets\/[^"]+\.(?:js|css))"/g, (_, u) => { urls.push(u); return _; });
      urls.forEach(u => {
        if (document.querySelector('link[data-pro207="' + u + '"]')) return;
        const l = document.createElement("link"); l.rel = "prefetch"; l.href = u; l.setAttribute("data-pro207", u);
        if (/\.js$/.test(u)) l.as = "script"; else l.as = "style";
        l.crossOrigin = "anonymous";
        document.head.appendChild(l);
        /* Safari 不认 prefetch：再用普通请求拉一次进缓存 */
        try { fetch(u, { credentials: "same-origin", mode: "cors", priority: "low" }).catch(() => {}); } catch (_) {}
      });
      try { track && track("pro207", { warm: urls.length }); } catch (_) {}
    }).catch(() => {});
  }
  const onCreate = () => { const s = document.querySelector("[data-cretopic]"); return !!(s && s.offsetParent !== null); };
  try {
    if (typeof renderCreate === "function") {
      const R = renderCreate;
      renderCreate = function () { const r = R.apply(this, arguments); setTimeout(warm, 800); return r; };
    }
  } catch (_) {}
  /* 兜底：创作页已经可见、或者鼠标移到「专业版」按钮上，也先热起来 */
  const iv = setInterval(() => { if (done) return clearInterval(iv); if (onCreate()) warm(); }, 1500);
  document.addEventListener("pointerover", e => { const t = e.target; if (!done && t && t.closest && t.closest("[data-pro],[data-studio-pro],.pro-entry,[onclick*='openStudioPro']")) warm(); }, { passive: true });
  document.addEventListener("touchstart", () => { if (!done && onCreate()) warm(); }, { passive: true });
})();

/* ===== 2026-12-02 「我的」页点「📖 我的故事」没反应（mys208）=====
   老板截图：点「我的故事」那一栏毫无反应。
   查到：那一栏原来只是一张统计卡（故事包数 / 结局数），本身不可点；而且只统计老的「故事包」，
         官方剧、自建作品玩过的都不算，所以永远显示「0 个故事包」。
   ⇒ 整张卡可点：打开「我的故事」列表 —— 玩过的每一部作品（按最近游玩排序）：封面、名字、第几章、上次时间，
     「继续」回到原来的对话，「重新开始」从作品页重开；已拥有的故事包也列在里面。
     卡片说明改成「玩过 N 部 · 已收集 M 个结局」。右边的 ✦ 按钮保持原样。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const ES = s => { try { return esc(s); } catch (_) { return String(s == null ? "" : s); } };
  const lang = () => { try { return CL(); } catch (_) { return "zh"; } };
  const titleOf = (wid, th) => { let w = null; try { w = wd(wid); } catch (_) {} const t = w && (w.t || w.title || w.n); if (t && typeof t === "object") return t[lang()] || t.zh || t.en || (th && th.title) || wid; return t || (th && th.title) || wid; };
  const coverOf = wid => { try { const w = wd(wid) || {}; return w.cover || w.img || w.poster || ""; } catch (_) { return ""; } };
  function list() {
    const by = {};
    try { Object.values(S.threads || {}).forEach(th => { if (!th || !th.wid || !Array.isArray(th.msgs) || !th.msgs.length) return; const at = th.at || th.created || 0; if (!by[th.wid] || at > by[th.wid].at) by[th.wid] = { wid: th.wid, th, at }; }); } catch (_) {}
    try { (typeof packWorlds === "function" ? packWorlds() : []).forEach(w => { if (owns(w.id) && !by[w.id]) by[w.id] = { wid: w.id, th: null, at: 0, pack: 1 }; }); } catch (_) {}
    return Object.values(by).sort((a, b) => b.at - a.at);
  }
  const ago = at => { if (!at) return ""; const d = (Date.now() - at) / 1000; if (d < 3600) return Z() ? Math.max(1, Math.round(d / 60)) + " 分钟前" : Math.max(1, Math.round(d / 60)) + "m ago"; if (d < 86400) return Z() ? Math.round(d / 3600) + " 小时前" : Math.round(d / 3600) + "h ago"; return Z() ? Math.round(d / 86400) + " 天前" : Math.round(d / 86400) + "d ago"; };
  const endN = () => { try { return Object.values(S.packs || {}).reduce((n, p) => n + Object.keys((p && p.end) || {}).length, 0); } catch (_) { return 0; } };
  function open() {
    const L = list();
    const row = x => { const th = x.th, ch = th && ((th.pk && th.pk.ch) || th.ch), cv = coverOf(x.wid);
      return '<div class="mys208r">' + (cv ? '<img src="' + ES(cv) + '" alt="" loading="lazy">' : '<div class="ph">📖</div>') +
        '<div class="tx"><b>' + ES(titleOf(x.wid, th)) + '</b><small>' + [ch ? (Z() ? "第 " + ch + " 章" : "Ch. " + ch) : "", x.pack ? (Z() ? "已拥有" : "Owned") : "", ago(x.at)].filter(Boolean).join(" · ") + '</small></div>' +
        '<div class="bt">' + (th ? '<button class="btn btn-sm" data-mys208c="' + ES(th.id) + '">' + (Z() ? "继续" : "Continue") + '</button>' : '') +
        '<button class="btn btn-g btn-sm" data-mys208o="' + ES(x.wid) + '">' + (th ? (Z() ? "重新开始" : "Restart") : (Z() ? "打开" : "Open")) + '</button></div></div>'; };
    const html = '<div class="mys208"><h3>📖 ' + (Z() ? "我的故事" : "My stories") + '</h3>' + (L.length ? L.map(row).join("") : '<p class="faint" style="padding:18px 0">' + (Z() ? "还没有玩过任何故事。去首页挑一部开始吧。" : "No stories yet. Pick one from Home to start.") + '</p>') + '</div>';
    try { sheet(html); } catch (_) {}
  }
  const css = document.createElement("style");
  css.textContent = ".me-packs{cursor:pointer}.mys208 h3{margin:4px 2px 12px;font-size:17px}.mys208r{display:flex;align-items:center;gap:12px;padding:10px 2px;border-top:1px solid rgba(255,255,255,.08)}.mys208r img,.mys208r .ph{width:48px;height:64px;border-radius:10px;object-fit:cover;flex:none;background:rgba(255,255,255,.06);display:grid;place-items:center}.mys208r .tx{flex:1;min-width:0}.mys208r .tx b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mys208r .tx small{opacity:.6;font-size:12px}.mys208r .bt{display:flex;gap:6px;flex:none}";
  document.head.appendChild(css);
  document.addEventListener("click", e => {
    const t = e.target;
    const c = t.closest && t.closest("[data-mys208c]");
    if (c) { e.preventDefault(); try { closeSheet(); } catch (_) {} try { openThread(c.getAttribute("data-mys208c")); } catch (_) {} return; }
    const o = t.closest && t.closest("[data-mys208o]");
    if (o) { e.preventDefault(); try { closeSheet(); } catch (_) {} try { openStory(o.getAttribute("data-mys208o")); } catch (_) {} return; }
    const card = t.closest && t.closest(".me-packs");
    if (card && !(t.closest("[data-units]") || t.closest(".rail2"))) { e.preventDefault(); e.stopPropagation(); open(); }
  }, true);
  function fix() {
    try { document.querySelectorAll(".me-packs .grow p").forEach(p => { const n = list().length, m = endN(), key = n + "|" + m + "|" + lang(); if (p.dataset.mys208 === key) return; p.dataset.mys208 = key; p.textContent = Z() ? "玩过 " + n + " 部 · 已收集 " + m + " 个结局 ›" : n + " played · " + m + " endings ›"; }); } catch (_) {}
  }
  if (window.UI && typeof UI.add === "function") UI.add("mys208", fix);
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; if (document.querySelector(".me-packs")) fix(); }, 300); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
})();

/* ===== 2026-12-02 会议反馈：已发布作品不能再改 + 网页端重新登录后草稿丢失（fix210）=====
   1) 「我的作品」每一行只有「分享」，没有编辑入口 ⇒ 创作者只能一遍遍重新上传（剧本二、剧本三…），同一个角色冒出好几个版本。
      ⇒ 每一行加「✏️ 编辑」：
         · 专业版做的（工程里记着 cloudId）→ 直接打开专业版里那个工程，改完点「🌐 更新已发布的作品」覆盖原作品，不会多出新作品；
         · 剧本工坊做的 → 打开原工程；角色卡 → 打开角色工作室「打磨角色」；
         · 这台设备上找不到工程（换了设备 / 清过浏览器）→ 从服务器上已发布的版本还原成专业版工程再打开，cloudId 不变，改完照样是更新原作品。
      另外在「我的作品」上面列出「已发布到社区」的作品（服务器上的，含专业版发布的），每个都有「编辑」。
   2) 网页端隔天重新登录，草稿箱的角色、上传的剧本、没写完的工程都不见了。
      查到：· 登录时会用「账号里的进度」整个替换这台设备上的进度 —— 登录前在这台设备上做的草稿直接被盖掉；
            · 专业版工程、剧本工坊的草稿只存在浏览器本地（localStorage），从来没有同步到账号。
      ⇒ · 登录时先把本机的作品、角色、世界、草稿记下来，账号进度拉回来以后再合并回去（同一个按 id 去重，不覆盖账号里的）；
        · 专业版 / 剧本工坊的草稿也随账号进度一起存到云端（大图另存、不放进去），在别的设备、隔天重新登录都能找回；
        · 本地草稿有改动时（专业版里改了也算），30 秒内同步一次。 */
(function () {
  "use strict";
  if (typeof stateForCloud !== "function" || typeof cloudPull !== "function") return;
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const KEYS = ["miru_pro_v1", "miru.creator.v2.works", "miru.creator.v2.project", "miru.creator.v2.wizard"];
  const lsGet = k => { try { return localStorage.getItem(k); } catch (_) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} };
  const J = s => { try { return JSON.parse(s); } catch (_) { return null; } };
  const strip = o => { if (!o || typeof o !== "object") return o; for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === "string" && v.length > 40000 && /^data:/.test(v)) o[k] = ""; else if (v && typeof v === "object") strip(v); } return o; };
  const SFC = stateForCloud;
  stateForCloud = function () {
    const c = SFC.apply(this, arguments);
    try {
      const ls = {}; let tot = 0;
      KEYS.forEach(k => { const v = lsGet(k); if (!v) return; const o = J(v); const s = o ? JSON.stringify(strip(o)) : v; if (tot + s.length > 600000) return; ls[k] = s; tot += s.length; });
      c.ls210 = ls;
    } catch (_) {}
    return c;
  };
  function mergeLS(k, localV, cloudV) {
    if (!cloudV) return localV; if (!localV) return cloudV;
    const a = J(localV), b = J(cloudV); if (!a || !b) return localV;
    if (k === "miru_pro_v1") {
      const m = {}; (b.projects || []).concat(a.projects || []).forEach(p => { if (!p || !p.id) return; if (!m[p.id] || (p.updated || 0) >= (m[p.id].updated || 0)) m[p.id] = p; });
      return JSON.stringify(Object.assign({}, b, a, { projects: Object.values(m).sort((x, y) => (y.updated || 0) - (x.updated || 0)) }));
    }
    if (k === "miru.creator.v2.works") {
      const m = Object.assign({}, b); Object.keys(a).forEach(id => { const x = a[id], y = m[id]; const t = o => (o && (o.updated || o.at || (o.project && o.project.updated))) || 0; if (!y || t(x) >= t(y)) m[id] = x; });
      return JSON.stringify(m);
    }
    return localV;
  }
  const CP = cloudPull;
  cloudPull = async function () {
    let snap = null;
    try {
      snap = JSON.parse(JSON.stringify({ works: S.works || [], mine: S.mine || null, crmap: S.crmap || null, personas: S.personas || [] }));
      snap.art = {}; const ids = Object.keys((S.mine && S.mine.chars) || {}); ids.forEach(id => { if (S.art && S.art[id]) snap.art[id] = S.art[id]; });
      snap.ls = {}; KEYS.forEach(k => { snap.ls[k] = lsGet(k); });
    } catch (_) {}
    const r = await CP.apply(this, arguments);
    try {
      if (snap) {
        S.works = Array.isArray(S.works) ? S.works : [];
        const have = new Set(S.works.map(w => w && w.id));
        snap.works.slice().reverse().forEach(w => { if (w && w.id && !have.has(w.id)) S.works.unshift(w); });
        if (snap.mine) { S.mine = S.mine || {}; Object.keys(snap.mine).forEach(k => { const lv = snap.mine[k]; if (lv && typeof lv === "object" && !Array.isArray(lv)) { S.mine[k] = S.mine[k] || {}; Object.keys(lv).forEach(id => { if (!(id in S.mine[k])) S.mine[k][id] = lv[id]; }); } else if (!(k in S.mine)) S.mine[k] = lv; }); }
        if (snap.crmap) { S.crmap = S.crmap || {}; Object.keys(snap.crmap).forEach(k => { if (!(k in S.crmap)) S.crmap[k] = snap.crmap[k]; }); }
        S.art = S.art || {}; Object.keys(snap.art).forEach(id => { if (!S.art[id]) S.art[id] = snap.art[id]; });
        if (Array.isArray(snap.personas) && Array.isArray(S.personas)) { const pids = new Set(S.personas.map(p => p && p.id)); snap.personas.forEach(p => { if (p && p.id && !pids.has(p.id)) S.personas.push(p); }); }
      }
      const cl = S.ls210 || {}; delete S.ls210;
      KEYS.forEach(k => { const v = mergeLS(k, snap && snap.ls ? snap.ls[k] : lsGet(k), cl[k]); if (v) lsSet(k, v); });
      try { save(); } catch (_) {}
      try { track && track("fix210", { merged: 1 }); } catch (_) {}
    } catch (_) {}
    return r;
  };
  try { if (S.ls210) { const cl = S.ls210; delete S.ls210; KEYS.forEach(k => { const v = mergeLS(k, lsGet(k), cl[k]); if (v) lsSet(k, v); }); } } catch (_) {}
  let lastSig = "";
  setInterval(() => {
    try {
      if (!CL0.on) return;
      let sig = ""; KEYS.forEach(k => { const v = lsGet(k) || ""; sig += v.length + ":" + v.slice(-48) + "|"; });
      if (sig !== lastSig) { lastSig = sig; save(); }
    } catch (_) {}
  }, 30000);
  const proDB = () => J(lsGet("miru_pro_v1")) || { projects: [] };
  function openPro(pid) { lsSet("miru_pro_open", pid); try { (window.openStudioPro || openStudioPro)(); } catch (_) { try { toast(Z() ? "专业版打不开，请稍后再试" : "Couldn't open Studio Pro"); } catch (__) {} } }
  function fromPack(w) {
    const pk = w.pack || {}, md = String(pk.script || "");
    const parts = md.split(/^#\s*CHAPTER\s*\d+\s*[｜|]\s*/m).slice(1);
    const chapters = parts.map(s => { const nl = s.indexOf("\n"); const t = (nl < 0 ? s : s.slice(0, nl)).trim(); let rest = nl < 0 ? "" : s.slice(nl + 1); const g = (rest.match(/^⟦GOAL\|([^|⟧]*)/m) || [])[1] || ""; rest = rest.replace(/^⟦(CHAR|GOAL)\|.*$/gm, "").trim(); return { t, goal: g, body: rest }; });
    const base = { key: "lead", name: "", gender: "m", age: "28", identity: "", personality: "", speech: "", boundary: "", openingLine: "", looks: "", portrait: "" };
    const cast = (pk.characters || []).map(c => Object.assign({}, base, c, { age: String((c && c.age) || "") }));
    const A = Object.assign({}, pk.assets || {});
    return { id: "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), title: w.title || "", hook: w.hook || "", premise: (pk.meta && pk.meta.premise) || "", you: (pk.meta && pk.meta.you) || "", orient: w.orient || "bg", lang: w.lang || "zh", langs: ["en"], tags: w.tags || [], cast: cast.length ? cast : [base], chapters: chapters.length ? chapters : [{ t: "", goal: "", body: md }], assets: A, cover: w.cover || A.cover || "", games: pk.games || [], tr: {}, cloudId: w.id, updated: Date.now() };
  }
  async function editWork(id) {
    const db = proDB();
    const p = (db.projects || []).find(x => x && x.cloudId === id);
    if (p) return openPro(p.id);
    const pid = Object.keys(S.crmap || {}).find(k => S.crmap[k] === id);
    if (pid && typeof crOpenWork === "function") { try { return crOpenWork(pid, "pro"); } catch (_) {} }
    try {
      const wk = (S.works || []).find(w => w.id === id) || {};
      let cid = null;
      if (wk.kind === "char" && ch(id)) cid = id;
      else { const w = wd(id); const cs = w && (w.cast || w.chars || []); if (Array.isArray(cs)) cid = cs.find(c => { const x = ch(c); return x && x.studio; }) || null; }
      if (cid && typeof createStudio === "function") return createStudio(cid);
    } catch (_) {}
    try {
      const r = await capi("/works?id=" + encodeURIComponent(id));
      if (r && r.ok && r.j && r.j.pack && r.j.pack.script) {
        const np = fromPack(r.j); db.projects = [np].concat(db.projects || []); lsSet("miru_pro_v1", JSON.stringify(db));
        try { save(); } catch (_) {}
        toast(Z() ? "已从发布的版本还原成工程，改完点「🌐 更新已发布的作品」就会覆盖原作品" : "Restored from the published version — edit, then tap “Update published work”");
        return openPro(np.id);
      }
    } catch (_) {}
    toast(Z() ? "这个作品在这台设备上没有可编辑的工程（可能是很早以前在别的设备上做的）" : "No editable project for this work on this device");
  }
  let mine = null, at = 0;
  async function loadMine() { if (mine && Date.now() - at < 60000) return mine; at = Date.now(); try { const r = await capi("/works?mine=1"); mine = (r && r.ok && r.j && r.j.works) || []; } catch (_) { mine = mine || []; } return mine; }
  const css = document.createElement("style");
  css.textContent = ".pub210{display:flex;flex-direction:column;gap:8px;margin:8px 0 4px}.pub210 h4{margin:6px 2px 0;font-size:12.5px;opacity:.65;font-weight:600}.pub210 .card .row{gap:8px}";
  document.head.appendChild(css);
  const ES = s => { try { return esc(s); } catch (_) { return String(s == null ? "" : s); } };
  function worksSec() {
    let w = "我的作品"; try { w = t("cre.works"); } catch (_) {}
    return [...document.querySelectorAll(".eyebrow")].find(e => { const x = (e.textContent || "").trim(); return x === w || /^(我的作品|我的作品|My works|My Works)$/.test(x); });
  }
  function paint() {
    const local = new Set((S.works || []).map(w => w && w.id));
    document.querySelectorAll("button[data-share]").forEach(b => {
      const id = b.getAttribute("data-share"); if (!local.has(id)) return;
      if (b.parentNode.querySelector("[data-wedit210]")) return;
      const e = document.createElement("button"); e.className = "btn btn-sm"; e.setAttribute("data-wedit210", id); e.textContent = Z() ? "✏️ 编辑" : "✏️ Edit"; e.style.marginRight = "6px";
      b.parentNode.insertBefore(e, b);
    });
    const sec = worksSec(); if (!sec || !mine) return;
    const host = sec.closest(".sec"); if (!host) return;
    const extra = mine.filter(w => w && !local.has(w.id));
    const key = extra.map(w => w.id + w.status).join(",");
    let box = host.parentNode.querySelector(".pub210");
    if (box && box.dataset.k === key) return;
    if (box) box.remove();
    if (!extra.length) return;
    box = document.createElement("div"); box.className = "pub210"; box.dataset.k = key;
    const st = s => s === "live" ? (Z() ? "已公开" : "Public") : s === "private" ? (Z() ? "🔒 仅自己可见" : "🔒 Only me") : (Z() ? "审核中" : "In review");
    box.innerHTML = '<h4>' + (Z() ? "已发布到社区" : "Published to the community") + '</h4>' + extra.map(w => '<div class="card"><div class="row"><div class="grow"><b>' + ES(w.title) + '</b><p class="xs faint" style="margin-top:3px">' + st(w.status) + ' · ' + (Z() ? (w.plays || 0) + " 次游玩" : (w.plays || 0) + " plays") + '</p></div><button class="btn btn-sm" data-wedit210="' + ES(w.id) + '">' + (Z() ? "✏️ 编辑" : "✏️ Edit") + '</button><button class="btn btn-g btn-sm" data-wopen210="' + ES(w.id) + '">' + (Z() ? "打开" : "Open") + '</button></div></div>').join("");
    host.insertAdjacentElement("afterend", box);
  }
  document.addEventListener("click", e => {
    const t = e.target, a = t.closest && t.closest("[data-wedit210]");
    if (a) { e.preventDefault(); e.stopPropagation(); editWork(a.getAttribute("data-wedit210")); return; }
    const o = t.closest && t.closest("[data-wopen210]");
    /* 2026-12-04 老板：私密发布后在作者中心点「打开」测试，直接跳回创作页 —— 这里传的是社区作品编号，本机没装过这部作品时 openStory 找不到。
       ⇒ 本机没有就先从服务器装进来（和社区里点开作品同一条路），再打开；模拟器 / 游戏会走开始游戏的弹窗。 */
    if (o) { e.preventDefault(); e.stopPropagation(); const id = o.getAttribute("data-wopen210"); (async () => { let wid = null; try { if (typeof wd === "function" && wd(id)) wid = id; else if (typeof installWork === "function") wid = await installWork(id); } catch (_) {} if (wid) { try { openStory(wid); } catch (_) {} } })(); }
  }, true);
  if (typeof renderCreate === "function") {
    const R = renderCreate;
    renderCreate = function () { const r = R.apply(this, arguments); try { paint(); } catch (_) {} loadMine().then(() => { try { paint(); } catch (_) {} }); return r; };
  }
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; if (document.querySelector("button[data-share]")) { try { paint(); } catch (_) {} if (!mine) loadMine().then(() => { try { paint(); } catch (_) {} }); } }, 400); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
})();

/* ===== 2026-12-02 云端存档一直没存上（fit211）=====
   接着查「重新登录后草稿丢失」时发现真正的根：老板账号这台设备要上传的进度有 2.9MB，
   其中 1.9MB 是「已经装进来的官方剧 / 社区作品」整本剧本（每部 10～66 万字），服务器收不下（413），
   于是云端存档停在很久以前那一版（ver 68）——每次重新登录，拉回来的就是那一版，之后做的东西全没了。
   ⇒ 1) 上传云端时，官方剧 / 社区作品只记「作品编号」，不带整本剧本（这些随时能从服务器重新下载）；
        对话的「回到这里」存档点只留在本机（不上传），对话记录太长时只带最近的部分。整份控制在 80 万字以内，保证能存上。
      2) 登录拉回进度后：这台设备上本来就有的剧本直接接回去；没有的，在后台按作品编号重新下载，
        仍然挂在原来那个故事上，原来的对话、进度都接得上。
      3) 「我的故事」里封面图加载失败时，换成占位图，不再显示破图。 */
(function () {
  "use strict";
  if (typeof stateForCloud !== "function" || typeof cloudPull !== "function") return;
  const LIM = 800000;
  const SFC = stateForCloud;
  stateForCloud = function () {
    const c = SFC.apply(this, arguments);
    try {
      const W = c.mine && c.mine.worlds;
      if (W) Object.keys(W).forEach(id => { const w = W[id]; if (w && w.community && !w.mine && w.pack) { w.pack = null; w._ref211 = w.community; } });
      Object.values(c.threads || {}).forEach(th => { if (th && th.cps) delete th.cps; });
      let n = JSON.stringify(c).length;
      for (const keep of [60, 30, 12]) {
        if (n <= LIM) break;
        Object.values(c.threads || {}).forEach(th => { if (th && Array.isArray(th.msgs) && th.msgs.length > keep) th.msgs = th.msgs.slice(-keep); });
        n = JSON.stringify(c).length;
      }
      if (n > LIM) { delete c.daily; delete c.off94L; delete c._dataGap; delete c._voiceLog; delete c._pkTrace; }
    } catch (_) {}
    return c;
  };
  async function rehydrate() {
    const W = (S.mine && S.mine.worlds) || {};
    const need = Object.keys(W).filter(id => { const w = W[id]; return w && w._ref211 && !w.pack; });
    for (const wid of need) {
      const w = W[wid], cid = w._ref211;
      try {
        S.off76 = S.off76 || {};
        const old = S.off76[cid]; delete S.off76[cid];
        const nw = await installWork(cid);
        if (nw && nw !== wid && S.mine.worlds[nw] && S.mine.worlds[nw].pack) {
          w.pack = S.mine.worlds[nw].pack; delete w._ref211;
          delete S.mine.worlds[nw];
          S.off76[cid] = Object.assign({}, S.off76[cid] || old || {}, { wid });
        } else if (old) S.off76[cid] = old;
      } catch (_) {}
    }
    if (need.length) { try { save(); } catch (_) {} try { track && track("fit211", { rehydrated: need.length }); } catch (_) {} }
  }
  const CP = cloudPull;
  cloudPull = async function () {
    const keep = {}, cps = {};
    try { const W = (S.mine && S.mine.worlds) || {}; Object.keys(W).forEach(id => { if (W[id] && W[id].pack) keep[id] = W[id].pack; }); } catch (_) {}
    try { Object.values(S.threads || {}).forEach(th => { if (th && th.id && th.cps) cps[th.id] = th.cps; }); } catch (_) {}
    const r = await CP.apply(this, arguments);
    try {
      const W = (S.mine && S.mine.worlds) || {};
      Object.keys(W).forEach(id => { const w = W[id]; if (w && !w.pack && keep[id]) { w.pack = keep[id]; delete w._ref211; } });
      Object.values(S.threads || {}).forEach(th => { if (th && th.id && !th.cps && cps[th.id]) th.cps = cps[th.id]; });
      save();
      setTimeout(() => { rehydrate(); }, 1500);
    } catch (_) {}
    return r;
  };
  setTimeout(() => { try { rehydrate(); } catch (_) {} }, 6000);
  document.addEventListener("error", e => {
    const t = e.target; if (!t || t.tagName !== "IMG" || !t.closest || !t.closest(".mys208r")) return;
    const d = document.createElement("div"); d.className = "ph"; d.textContent = "📖"; t.replaceWith(d);
  }, true);
})();

/* ===== 2026-12-02 剧本里选了「沉浸」也看不到角色状态（stat212）=====
   老板截图：《六个坏男孩》里回复长度选了「沉浸」，回复下面没有「角色状态」卡。
   查到：模型那边已经把状态写回来了，但剧本模式的回复不走 stat206 包的那一层 reply()（别的模块更早就拿走了原来的函数），
         所以状态卡生成了却没有挂到消息上。
   ⇒ 不再依赖 reply()：只要模型这一轮给了状态，就等这一轮的台词全部出完（消息数 1.5 秒不再变），
     挂到这一轮最后一条角色消息下面。已经挂上的不重复挂。 */
(function () {
  "use strict";
  if (typeof ask !== "function") return;
  const A0 = ask;
  ask = async function (prompt, opts) {
    let th0 = null, n0 = 0;
    try { th0 = S.threads && S.threads[curT]; n0 = th0 && Array.isArray(th0.msgs) ? th0.msgs.length : 0; } catch (_) {}
    const r = await A0.apply(this, arguments);
    try {
      const c = r && r.card206;
      if (c && typeof c === "object" && th0) {
        const th = th0; let last = -1, stable = 0, tries = 0;
        const tick = () => {
          tries++;
          const L = th.msgs || [], n = L.length;
          if (n === last) stable++; else { stable = 0; last = n; }
          if (stable < 3 && tries < 80) return setTimeout(tick, 500);
          for (let i = n - 1; i >= n0; i--) if (L[i] && L[i].card206) return;
          let i = n - 1; for (; i >= n0; i--) { const m = L[i]; if (m && m.who !== "me" && m.who !== "sys" && m.who !== "n") break; }
          if (i < n0) { i = n - 1; for (; i >= n0; i--) { const m = L[i]; if (m && m.who !== "me" && m.who !== "sys") break; } }
          if (i < n0) return;
          let who = String(c.who || "");
          try { if (!ch(who)) { const cs = th.cast || []; who = cs.find(x => { const y = ch(x); return y && String(y.n || "").toLowerCase().indexOf(String(c.who || "").toLowerCase()) >= 0; }) || (L[i].who !== "n" ? L[i].who : cs[0]) || ""; } } catch (_) {}
          L[i].card206 = { who, outer: String(c.outer || "").slice(0, 300), body: String(c.body || "").slice(0, 300), feel: String(c.feel || "").slice(0, 120), os: String(c.os || "").slice(0, 300), love: Number((th.love || {})[who]) || 0 };
          try { save(); } catch (_) {}
          try { const x = document.createComment("s212"); document.body.appendChild(x); setTimeout(() => x.remove(), 50); } catch (_) {}
          try { track && track("stat212", { ok: 1 }); } catch (_) {}
        };
        setTimeout(tick, 800);
      }
    } catch (_) {}
    return r;
  };
})();

/* ===== 2026-12-02 「我的故事」= 我创作的故事（mys213）=====
   老板：「我的故事，指的是我创作的故事，你误会了。」
   ⇒ 「我的」页点「📖 我的故事」打开的是**自己创作的作品**，不是玩过的剧：
     · 已发布：服务器上我发布的作品（公开 / 仅自己可见 / 审核中）+ 这台设备上「我的作品」里的；每个都有「✏️ 编辑」「打开」；
     · 草稿：专业版里还没发布的工程、剧本工坊里没发布的作品，点「继续写」回到原来的编辑器；
       完全空白的「未命名」工程不列出来。
     「编辑」沿用 fix210 的逻辑（打开原工程；找不到就从发布的版本还原），改完是更新原作品，不会多出新作品。
     卡片说明改成「我创作的故事 · 已发布 N 部 · 草稿 M 个」。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const ES = s => { try { return esc(s); } catch (_) { return String(s == null ? "" : s); } };
  const J = s => { try { return JSON.parse(s); } catch (_) { return null; } };
  const lsGet = k => { try { return localStorage.getItem(k); } catch (_) { return null; } };
  let mine = null, at = 0;
  async function loadMine() { if (mine && Date.now() - at < 60000) return mine; at = Date.now(); try { const r = await capi("/works?mine=1"); mine = (r && r.ok && r.j && r.j.works) || mine || []; } catch (_) { mine = mine || []; } return mine; }
  const proProjects = () => ((J(lsGet("miru_pro_v1")) || {}).projects || []).filter(p => p && p.id);
  const hasContent = p => !!(String(p.title || "").trim() || String(p.hook || "").trim() || (p.chapters || []).some(c => c && String(c.body || "").trim()));
  function data() {
    const pub = [], seen = new Set();
    (mine || []).forEach(w => { if (!w || seen.has(w.id)) return; seen.add(w.id); pub.push({ id: w.id, title: w.title, st: w.status, plays: w.plays || 0, cover: w.cover || "" }); });
    (S.works || []).forEach(w => { if (!w || seen.has(w.id)) return; seen.add(w.id); pub.push({ id: w.id, title: w.title, st: "local", kind: w.kind, at: w.at }); });
    const drafts = [];
    proProjects().forEach(p => { if (p.cloudId && seen.has(p.cloudId)) return; if (!hasContent(p)) return; drafts.push({ pro: p.id, title: p.title, at: p.updated || 0, cover: p.cover || "" }); });
    const shelf = J(lsGet("miru.creator.v2.works")) || {}, crm = S.crmap || {};
    Object.keys(shelf).forEach(pid => { const w = shelf[pid]; if (!w || (crm[pid] && seen.has(crm[pid]))) return; const pr = w.project || {}; const tt = pr.title || w.title || ""; if (!tt && !pr.premise) return; drafts.push({ cr: pid, title: tt, at: w.at || w.updated || pr.updated || 0 }); });
    drafts.sort((a, b) => (b.at || 0) - (a.at || 0));
    return { pub, drafts };
  }
  const ago = t => { if (!t) return ""; const d = (Date.now() - t) / 1000; if (d < 3600) return Z() ? Math.max(1, Math.round(d / 60)) + " 分钟前" : Math.max(1, Math.round(d / 60)) + "m ago"; if (d < 86400) return Z() ? Math.round(d / 3600) + " 小时前" : Math.round(d / 3600) + "h ago"; return Z() ? Math.round(d / 86400) + " 天前" : Math.round(d / 86400) + "d ago"; };
  const stTxt = s => s === "live" ? (Z() ? "已公开" : "Public") : s === "private" ? (Z() ? "🔒 仅自己可见" : "🔒 Only me") : s === "local" ? (Z() ? "这台设备上的作品" : "On this device") : (Z() ? "审核中" : "In review");
  const untitled = () => Z() ? "未命名" : "Untitled";
  function render() {
    const { pub, drafts } = data();
    const img = c => c ? '<img src="' + ES(c) + '" alt="" loading="lazy">' : '<div class="ph">✍️</div>';
    const rowP = w => '<div class="mys208r">' + img(w.cover) + '<div class="tx"><b>' + ES(w.title || untitled()) + '</b><small>' + stTxt(w.st) + (w.st !== "local" ? " · " + (Z() ? w.plays + " 次游玩" : w.plays + " plays") : "") + '</small></div><div class="bt"><button class="btn btn-sm" data-wedit210="' + ES(w.id) + '">' + (Z() ? "✏️ 编辑" : "✏️ Edit") + '</button><button class="btn btn-g btn-sm" data-wopen210="' + ES(w.id) + '">' + (Z() ? "打开" : "Open") + '</button></div></div>';
    const rowD = d => '<div class="mys208r">' + img(d.cover) + '<div class="tx"><b>' + ES(d.title || untitled()) + '</b><small>' + (Z() ? "草稿" : "Draft") + (d.at ? " · " + ago(d.at) : "") + (d.pro ? (Z() ? " · 专业版" : " · Studio Pro") : (Z() ? " · 剧本工坊" : " · Workshop")) + '</small></div><div class="bt"><button class="btn btn-sm" ' + (d.pro ? 'data-pro213="' + ES(d.pro) + '"' : 'data-cr213="' + ES(d.cr) + '"') + '>' + (Z() ? "继续写" : "Continue") + '</button></div></div>';
    const h4 = t => '<h4 style="margin:14px 2px 4px;font-size:12.5px;opacity:.65">' + t + '</h4>';
    return '<div class="mys208 mys213"><h3>📖 ' + (Z() ? "我的故事" : "My stories") + '</h3>' +
      (mine == null ? '<p class="faint" style="padding:6px 2px">' + (Z() ? "正在读取你发布的作品…" : "Loading your published works…") + '</p>' : "") +
      (pub.length ? h4((Z() ? "已发布 " : "Published ") + pub.length) + pub.map(rowP).join("") : "") +
      (drafts.length ? h4((Z() ? "草稿 " : "Drafts ") + drafts.length) + drafts.map(rowD).join("") : "") +
      (!pub.length && !drafts.length && mine != null ? '<p class="faint" style="padding:18px 2px">' + (Z() ? "还没有创作的故事。去「创作」页写一个吧。" : "You haven't created any stories yet. Start one from Create.") + '</p>' : "") +
      '<button class="btn btn-p btn-block" style="margin-top:14px" data-new213="1">＋ ' + (Z() ? "写一个新故事" : "Write a new story") + '</button></div>';
  }
  function open() {
    try { sheet(render()); } catch (_) {}
    loadMine().then(() => { const box = document.querySelector(".mys213"); if (box) box.outerHTML = render(); fix(); });
  }
  window.addEventListener("click", e => {
    const t = e.target; if (!t || !t.closest) return;
    const card = t.closest(".me-packs");
    if (card && !t.closest("[data-units]") && !t.closest(".rail2")) { e.preventDefault(); e.stopImmediatePropagation(); e.stopPropagation(); open(); return; }
    const p = t.closest("[data-pro213]");
    if (p) { e.preventDefault(); e.stopPropagation(); try { closeSheet(); } catch (_) {} try { localStorage.setItem("miru_pro_open", p.getAttribute("data-pro213")); } catch (_) {} try { (window.openStudioPro || openStudioPro)(); } catch (_) {} return; }
    const c = t.closest("[data-cr213]");
    if (c) { e.preventDefault(); e.stopPropagation(); try { closeSheet(); } catch (_) {} try { crOpenWork(c.getAttribute("data-cr213"), "pro"); } catch (_) {} return; }
    if (t.closest("[data-new213]")) { e.preventDefault(); e.stopPropagation(); try { closeSheet(); } catch (_) {} try { const b = [...document.querySelectorAll('[data-tab="create"]')].find(x => x.offsetParent); if (b) b.click(); } catch (_) {} return; }
    if (t.closest(".mys213 [data-wedit210], .mys213 [data-wopen210]")) { try { closeSheet(); } catch (_) {} }
  }, true);
  function fix() {
    try {
      const { pub, drafts } = data();
      document.querySelectorAll(".me-packs .grow p").forEach(p => {
        const key = "213|" + pub.length + "|" + drafts.length + "|" + (mine ? 1 : 0) + "|" + (Z() ? 1 : 0);
        if (p.dataset.mys213 === key && /已[发發]布|published/i.test(p.textContent || "")) return;
        p.dataset.mys213 = key;
        p.textContent = Z() ? "我创作的故事 · 已发布 " + pub.length + " 部 · 草稿 " + drafts.length + " 个 ›" : "Stories I made · " + pub.length + " published · " + drafts.length + " drafts ›";
      });
    } catch (_) {}
  }
  if (window.UI && typeof UI.add === "function") UI.add("mys213", fix);
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; if (document.querySelector(".me-packs")) { fix(); if (!mine) loadMine().then(fix); } }, 350); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
})();

/* ===== 2026-12-02 「编辑」打开错了编辑器 + 作品行挤成一条（ed214）=====
   老板截图：用「简单版」（剧本工坊一步步问答）做的《深夜有个受伤的吸血鬼敲门》，点「✏️ 编辑」却进了专业版；
           而且一行塞了 4 个按钮，标题被挤成一个字一行。
   ⇒ 1) 「编辑」「继续写」按作品原来用的编辑器打开：剧本工坊问答做的 → 回到剧本工坊继续改；专业版做的 → 专业版。
        行里单独的「🛠 专业版」按钮照旧是进专业版。
      2) 作品行改成两层：上面标题和说明占满一行，下面一排按钮，按钮多了自动换行。 */
(function () {
  "use strict";
  if (typeof crOpenWork !== "function") return;
  const J = s => { try { return JSON.parse(s); } catch (_) { return null; } };
  function modeOf(pid) {
    try { const w = (J(localStorage.getItem("miru.creator.v2.works")) || {})[pid]; if (w && w.wizard && Array.isArray(w.wizard.answers) && w.wizard.answers.length) return "guide"; } catch (_) {}
    return "pro";
  }
  let forcePro = 0;
  window.addEventListener("click", e => { if (e.target && e.target.closest && e.target.closest("[data-crpro]")) { forcePro = 1; setTimeout(() => { forcePro = 0; }, 0); } }, true);
  const O = crOpenWork;
  crOpenWork = function (pid, tab) {
    if (tab === "pro" && !forcePro) tab = modeOf(pid);
    return O.call(this, pid, tab);
  };
  const css = document.createElement("style");
  css.textContent = ".card>.row:has(>[data-share]){flex-wrap:wrap;gap:8px}.card>.row:has(>[data-share])>.grow{flex:1 0 100%;min-width:0}.card>.row:has(>[data-share])>.btn{flex:0 0 auto}";
  document.head.appendChild(css);
})();

/* ===== 2026-12-02 AI 引导创作里找不到「仅自己可见」（priv215）=====
   老板截图：AI 引导创作里没看到私密发布的勾选框。
   查到：AI 引导创作是一层单独的编辑器页面（iframe），priv190 只在 App 主页面里找「发布到 MIRU」按钮，
         编辑器里的「🚀 发布到 MIRU」「发布并开始玩」按钮上方就没有勾选框（勾了也能生效，只是看不到入口）。
   ⇒ 编辑器打开后，在它里面的发布按钮上方同样加「🔒 仅自己可见」勾选框，和主页面共用同一个设置；
     发布请求是从主页面发出去的，priv190 会按这个设置带上 private:true。 */
(function () {
  "use strict";
  const K = "miru_pub_private";
  const on = () => { try { return localStorage.getItem(K) === "1"; } catch (_) { return false; } };
  const set = v => { try { localStorage.setItem(K, v ? "1" : "0"); } catch (_) {} };
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const RX = /(发布到 ?MIRU|發布到 ?MIRU|发布并开始玩|發布並開始玩|Publish to MIRU)/i;
  function inject(doc) {
    try {
      if (!doc.getElementById("priv215css")) { const s = doc.createElement("style"); s.id = "priv215css"; s.textContent = ".priv215{display:flex;gap:8px;align-items:flex-start;margin:10px 0 8px;font-size:13px;line-height:1.5;opacity:.92;cursor:pointer;text-align:left;color:inherit}.priv215 input{margin-top:3px;flex:none}"; (doc.head || doc.documentElement).appendChild(s); }
      doc.querySelectorAll("button").forEach(b => {
        if (b.dataset.priv215) return;
        if (!RX.test((b.textContent || "").trim())) return;
        const prev = b.previousElementSibling; if (prev && prev.classList && prev.classList.contains("priv215")) { b.dataset.priv215 = "1"; return; }
        b.dataset.priv215 = "1";
        const lab = doc.createElement("label"); lab.className = "priv215";
        const cb = doc.createElement("input"); cb.type = "checkbox"; cb.checked = on();
        cb.onchange = () => { set(cb.checked); doc.querySelectorAll(".priv215 input").forEach(x => { x.checked = cb.checked; }); };
        const sp = doc.createElement("span");
        sp.textContent = Z() ? "🔒 仅自己可见（私密发布，方便测试；别人在首页、发现、搜索里都看不到）" : "🔒 Only me (private publish for testing — hidden from Home, Discover and Search)";
        lab.append(cb, sp);
        b.parentNode && b.parentNode.insertBefore(lab, b);
      });
    } catch (_) {}
  }
  const seen = new WeakSet();
  setInterval(() => {
    try {
      const f = document.querySelector("#crx iframe"); if (!f) return;
      const doc = f.contentDocument; if (!doc || !doc.body) return;
      inject(doc);
      if (!seen.has(doc)) { seen.add(doc); let t = 0; new MutationObserver(() => { clearTimeout(t); t = setTimeout(() => inject(doc), 250); }).observe(doc.body, { childList: true, subtree: true }); }
    } catch (_) {}
  }, 1200);
})();

/* ===== 2026-12-02 「沉浸」下还是看不到角色状态（stat218）=====
   老板手机截图：《六个坏男孩》里还是没有「角色状态」卡。
   查到两处会让人看不到：
     1) 菜单里有两个都叫「沉浸」的东西：🧘「沉浸模式」（只留最新几句的简洁画面，默认就开着）和「回复长度：沉浸」。
        角色状态以前只跟「回复长度：沉浸」走，开的是 🧘 那个就不会有状态卡 —— 名字一样，很容易以为开了。
     2) 开着自动朗读时，台词是读完一句才出下一句，状态卡等「台词出完」的时间不够，偶尔没挂上就放弃了。
   ⇒ 1) 🧘 那个改名「简洁画面」，不再和回复长度的「沉浸」撞名；
      2) 聊天「…」菜单里加一个单独的开关「◈ 角色状态」：回复长度选「沉浸」时自动开；也可以单独开 / 关，
         单独开时回复长度不变，只是每次回复下面多一张状态卡（同一次回复里一起生成，不多扣钻）；
      3) 状态卡等台词出完：至少等到这一轮出了第一句，最长等 2 分钟（朗读慢也能挂上）。 */
(function () {
  "use strict";
  if (typeof ask !== "function") return;
  const K = "miru_stat218";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const lsG = k => { try { return localStorage.getItem(k); } catch (_) { return null; } };
  const lsS = (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} };
  const isLong = () => (lsG("miru_len190") || "mid") === "long";
  const statOn = () => { const v = lsG(K); return v === "1" ? true : v === "0" ? false : isLong(); };
  const RULE = [
    'ALSO add one more top-level key to the same JSON: "card206":{"who":"<cast id of the character the player is mainly interacting with this turn>","outer":"...","body":"...","feel":"...","os":"..."} — a character status panel shown under the reply.',
    "outer = how they look right now (expression, eyes, hair, clothes, posture), 1–2 vivid sentences.",
    "body = their physical state right now (breath, heartbeat, temperature, tension, what their hands are doing), 1–2 sentences, matching this story's heat level.",
    "feel = in a few words, how they feel about the player right now and why (no numbers).",
    "os = their inner monologue, first person, raw and fragmented, may trail off with …… ; it may reveal what they would never say aloud, but never a secret they don't know yet.",
    "Write it in the same language as the beats. In intimate moments the character's state always reflects willing, mutual desire — never fear, pain or being forced; if the character is upset, it shows the scene slowing down.",
  ].join("\n");
  const A0 = ask;
  ask = async function (prompt, opts) {
    let th0 = null, n0 = 0, want = false;
    try { th0 = S.threads && S.threads[curT]; n0 = th0 && Array.isArray(th0.msgs) ? th0.msgs.length : 0; } catch (_) {}
    try {
      const beats = typeof prompt === "string" && /"beats"\s*:/.test(prompt);
      if (beats && lsG(K) === "0" && isLong()) {
        prompt = prompt + "\n(no card206 this turn)";
      } else if (beats && statOn() && prompt.indexOf("card206") < 0) {
        want = true;
        prompt = prompt + "\n\nSTATUS PANEL — " + RULE;
        opts = Object.assign({}, opts || {});
        opts.maxTokens = Math.max(Number(opts.maxTokens) || 0, isLong() ? 3300 : 2200);
        opts.timeout = Math.max(Number(opts.timeout) || 0, 45000);
      } else if (beats && statOn()) want = true;
    } catch (_) {}
    const r = await A0.call(this, prompt, opts);
    try {
      if (r && r.card206 && lsG(K) === "0") delete r.card206;
      const c = r && r.card206;
      if (want && c && typeof c === "object" && th0) {
        const th = th0; let last = -1, stable = 0, tries = 0;
        const tick = () => {
          tries++;
          const L = th.msgs || [], n = L.length;
          if (n === last) stable++; else { stable = 0; last = n; }
          const got = L.slice(n0).some(m => m && m.who !== "me" && m.who !== "sys");
          if ((!got || stable < 4) && tries < 240) return setTimeout(tick, 500);
          for (let i = n - 1; i >= n0; i--) if (L[i] && L[i].card206) return;
          let i = n - 1; for (; i >= n0; i--) { const m = L[i]; if (m && m.who !== "me" && m.who !== "sys" && m.who !== "n") break; }
          if (i < n0) { i = n - 1; for (; i >= n0; i--) { const m = L[i]; if (m && m.who !== "me" && m.who !== "sys") break; } }
          if (i < n0) return;
          let who = String(c.who || "");
          try { if (!ch(who)) { const cs = th.cast || []; who = cs.find(x => { const y = ch(x); return y && String(y.n || "").toLowerCase().indexOf(String(c.who || "").toLowerCase()) >= 0; }) || (L[i].who !== "n" ? L[i].who : cs[0]) || ""; } } catch (_) {}
          L[i].card206 = { who, outer: String(c.outer || "").slice(0, 300), body: String(c.body || "").slice(0, 300), feel: String(c.feel || "").slice(0, 120), os: String(c.os || "").slice(0, 300), love: Number((th.love || {})[who]) || 0 };
          try { save(); } catch (_) {}
          try { const x = document.createComment("s218"); document.body.appendChild(x); setTimeout(() => x.remove(), 50); } catch (_) {}
          try { track && track("stat218", { ok: 1, tries }); } catch (_) {}
        };
        setTimeout(tick, 1000);
      }
    } catch (_) {}
    return r;
  };
  try {
    if (window.SHEET && typeof SHEET.add === "function") SHEET.add("menu", "stat218", "bottom", function () {
      const on = statOn();
      return '<button class="opt" data-st218="1"><span class="ic">◈</span><span class="grow"><b>' + (Z() ? "角色状态" : "Character status") + '</b><span>'
        + (Z() ? "每次回复下面附一张卡：外在、身体、好感度、内心OS" : "A card under each reply: looks, body, affection, inner voice")
        + '</span></span><span class="check' + (on ? " on" : "") + '">' + (on ? "✓" : "") + '</span></button>';
    });
  } catch (_) {}
  document.addEventListener("click", e => {
    if (!e.target.closest || !e.target.closest("[data-st218]")) return;
    lsS(K, statOn() ? "0" : "1");
    try { closeSheet(); } catch (_) {}
    try { toast && toast(statOn() ? (Z() ? "角色状态已打开，下一次回复开始显示" : "Character status on — shows from the next reply") : (Z() ? "角色状态已关闭" : "Character status off")); } catch (_) {}
  }, true);
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest('[data-len190="long"],[data-s195len="long"]');
    if (b) lsS(K, "1");
  }, true);
  function rename() {
    try {
      document.querySelectorAll("[data-cleantog] .grow b").forEach(b => {
        const t = b.textContent || "";
        if (/沉浸模式/.test(t)) b.textContent = t.replace(/沉浸模式/, "简洁画面");
        else if (/^Clean screen$/i.test(t.trim()) && Z()) b.textContent = "简洁画面";
      });
    } catch (_) {}
  }
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; requestAnimationFrame(() => { q = 0; rename(); }); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
})();

/* ===== 2026-12-02 电脑网页很卡、偶尔整个浏览器卡死（perf219）=====
   老板：电脑端网页真的好卡，而且经常会让整个浏览器死机。
   查到：首页推荐流一次放了 70 张作品卡，每张都是整屏大小的视频封面 + 一直在慢慢放大的「镜头推进」动画，
         70 个动画同时跑（屏幕外的也在跑）。浏览器要给每张卡单独开一块显存图层，电脑屏幕越大、分辨率越高越吃显存，
         显卡内存吃满时整个浏览器都会卡住甚至崩掉。
   ⇒ 只有屏幕上看得到的那 1～2 张卡跑「镜头推进」动画；屏幕外的卡停掉动画，并且浏览器不去画它们（滑到附近才画）。
      看起来和以前一模一样，只是屏幕外不再白白耗显卡。 */
(function () {
  "use strict";
  const css = document.createElement("style");
  css.textContent = ".feed>.fcard{content-visibility:auto;contain-intrinsic-size:auto 720px}"
    + ".fcard:not(.vis219) .fvid,.fcard:not(.vis219) .fimg,.fcard:not(.vis219) .fimg2{animation:none!important}";
  document.head.appendChild(css);
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(es => {
    es.forEach(e => e.target.classList.toggle("vis219", e.isIntersecting));
  }, { rootMargin: "0px", threshold: 0.01 });
  const seen = new WeakSet();
  function scan() {
    try { document.querySelectorAll(".fcard").forEach(c => { if (!seen.has(c)) { seen.add(c); io.observe(c); } }); } catch (_) {}
  }
  scan();
  let q = 0;
  try {
    new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; scan(); }, 400); })
      .observe(document.body, { childList: true, subtree: true });
  } catch (_) {}
})();

/* ===== 2026-12-02 AI 引导创作最后一步没有「发布」（pub220）=====
   老板截图：AI 引导创作走到最后一步「结局发布」，只有「保存并继续」，没有发布按钮，也选不了「仅自己可见 / 公开」。
   查到：发布按钮只藏在「故事编辑」里的检查页，问答流程本身走完也看不到。
   ⇒ 在「结局发布」这一步、以及问答全部填完的「故事配置完成了」页面，直接加一块「发布到 MIRU」：
     · 两个选项：🌐 公开发布（审核通过后出现在首页、发现、搜索）/ 🔒 仅自己可见（只有自己能玩，适合先测试）；
     · 「🚀 发布作品」按钮走原来的发布流程（结构检查 → 确认 → 发布并开始玩），选的是哪种就按哪种发；
     · 和其它地方的「仅自己可见」勾选框是同一个设置，改一处其它地方跟着变。 */
(function () {
  "use strict";
  const K = "miru_pub_private";
  const priv = () => { try { return localStorage.getItem(K) === "1"; } catch (_) { return false; } };
  const setPriv = v => { try { localStorage.setItem(K, v ? "1" : "0"); } catch (_) {} };
  const CSS = ".pub220{margin:14px 0 6px;padding:16px;border-radius:18px;border:1px solid rgba(244,170,140,.45);background:linear-gradient(160deg,rgba(244,170,140,.10),rgba(236,120,160,.06))}"
    + ".pub220 h4{margin:0 0 4px;font-size:16px}.pub220 p.s{margin:0 0 12px;font-size:12.5px;opacity:.7;line-height:1.6}"
    + ".pub220 .o{display:flex;gap:10px;align-items:flex-start;padding:11px 12px;border-radius:14px;border:1px solid rgba(255,255,255,.12);margin-bottom:8px;cursor:pointer;text-align:left;width:100%;background:rgba(255,255,255,.03);color:inherit;font:inherit}"
    + ".pub220 .o.on{border-color:rgba(244,170,140,.9);background:rgba(244,170,140,.14)}"
    + ".pub220 .o i{font-style:normal;flex:none;width:18px;height:18px;border-radius:50%;border:2px solid rgba(255,255,255,.4);margin-top:2px;box-sizing:border-box}"
    + ".pub220 .o.on i{border-color:#f4aa8c;background:radial-gradient(#f4aa8c 45%,transparent 50%)}"
    + ".pub220 .o b{display:block;font-size:14px}.pub220 .o small{display:block;font-size:12px;opacity:.7;margin-top:2px;line-height:1.5}"
    + ".pub220 .go{width:100%;margin-top:6px}";
  function html() {
    const p = priv();
    return '<h4>🚀 发布到 MIRU</h4><p class="s">发布后会变成一部能玩的剧，出现在「我的作品」里；之后还能回来改，再发布一次就会更新。</p>'
      + '<button type="button" class="o' + (p ? "" : " on") + '" data-pub220="0"><i></i><span><b>🌐 公开发布</b><small>审核通过后出现在首页、发现和搜索里，所有人都能玩</small></span></button>'
      + '<button type="button" class="o' + (p ? " on" : "") + '" data-pub220="1"><i></i><span><b>🔒 仅自己可见</b><small>只有你自己能玩，别人看不到，适合先测试效果</small></span></button>'
      + '<button class="btn primary go" data-action="publish">🚀 发布作品</button>';
  }
  function inject(doc) {
    try {
      if (!doc.getElementById("pub220css")) { const s = doc.createElement("style"); s.id = "pub220css"; s.textContent = CSS; (doc.head || doc.documentElement).appendChild(s); }
      const ph = [...doc.querySelectorAll(".wizardPhase")];
      const last = ph.length ? ph[ph.length - 1] : null;
      const onLast = !!(last && last.classList.contains("active"));
      const ready = /STORY READY/i.test((doc.querySelector(".wizardShell") || doc.body).innerText || "") && !doc.querySelector(".wizardBottom [data-action=wizard-next]");
      let box = doc.querySelector(".pub220");
      if (!onLast && !ready) { if (box) box.remove(); return; }
      if (box && box.isConnected) {
        const p = priv();
        box.querySelectorAll("[data-pub220]").forEach(b => b.classList.toggle("on", (b.getAttribute("data-pub220") === "1") === p));
        return;
      }
      box = doc.createElement("div"); box.className = "pub220"; box.innerHTML = html();
      const bottom = doc.querySelector(".wizardBottom");
      if (bottom && bottom.parentNode) bottom.parentNode.insertBefore(box, bottom);
      else { const sh = doc.querySelector(".wizardShell"); if (!sh) return; sh.appendChild(box); }
      box.addEventListener("click", e => {
        const o = e.target.closest("[data-pub220]"); if (!o) return;
        e.preventDefault(); e.stopPropagation();
        setPriv(o.getAttribute("data-pub220") === "1");
        box.querySelectorAll("[data-pub220]").forEach(b => b.classList.toggle("on", b === o));
        doc.querySelectorAll(".priv215 input").forEach(x => { x.checked = priv(); });
      });
    } catch (_) {}
  }
  const seen = new WeakSet();
  setInterval(() => {
    try {
      const f = document.querySelector("#crx iframe"); if (!f) return;
      const doc = f.contentDocument; if (!doc || !doc.body) return;
      inject(doc);
      if (!seen.has(doc)) { seen.add(doc); let t = 0; new MutationObserver(() => { clearTimeout(t); t = setTimeout(() => inject(doc), 200); }).observe(doc.body, { childList: true, subtree: true }); }
    } catch (_) {}
  }, 1200);
})();

/* ===== 2026-12-02 上传的剧本 / AI 引导的作品都能进专业版，人物自动识别（imp221）=====
   老板反馈：
     1) 传了自己写的剧本文档（里面写好了人物设定），角色还得一个个重新输入；
     2) 点「编辑」时，AI 引导做的回 AI 引导没问题，但也想能直接进专业版调整 —— 旁边加一个「专业版」按钮；
        上传文档做的，点编辑也要进专业版；
     3) 找不到封面的入口。
   ⇒ 1) 人物自动识别：剧本里的「人物设定 / 角色介绍」段落（「- 林夜：男，27岁，……」这类写法）、⟦CHAR⟧ 标记、
        以及所有说过台词的人（「名字：“……”」），都自动变成专业版里的角色：名字、性别、年龄、身份、外貌、性格，
        第一句台词当开场白。AI 引导做的作品，主角 / 配角 / 其他角色也原样带过去。
      2) 「我的作品」「我的故事」里每部作品的「✏️ 编辑」旁边加「⌘ 专业版」：
        · 已经有专业版工程的直接打开；
        · 发布过的作品从发布版本还原成工程（章节 + 人物 + 素材），改完点「更新已发布的作品」覆盖原作品；
        · AI 引导还没发布的，把设定和人物带进专业版。
        以前那个「🛠 专业版」打开的其实是 AI 引导里的结构编辑器，名字撞了，收起来（结构编辑器在 AI 引导里照样能进）。
      3) 上传剧本的结果页加「⌘ 用专业版继续编辑」；上传后直接发布的，也会自动存一份专业版工程，
        以后点「编辑」就进专业版，人物都在。封面、立绘在专业版「素材」页最上面的「封面与人物立绘」里上传或 AI 生成。
      4) 打开专业版时，如果某个工程一个有名字的角色都没有，但正文里有人物，就自动补上。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const J = s => { try { return JSON.parse(s); } catch (_) { return null; } };
  const lsG = k => { try { return localStorage.getItem(k); } catch (_) { return null; } };
  const lsS = (k, v) => { try { localStorage.setItem(k, v); return true; } catch (_) { return false; } };
  const T = (z, e) => Z() ? z : e;
  const proDB = () => J(lsG("miru_pro_v1")) || { projects: [] };
  const saveDB = db => lsS("miru_pro_v1", JSON.stringify(db));
  const uid = () => "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const BASE = () => ({ key: "lead", name: "", gender: "m", age: "28", identity: "", personality: "", speech: "", boundary: "", openingLine: "", looks: "", portrait: "" });
  const NOT_CHAR = /^(旁白|旁白音|你|我|您|玩家|主角你|pov|narrator|you|me|系统|系統|字幕|画外音|畫外音|众人|眾人|所有人|全体|全體|【心理】|心理|os|内心|內心|提示|注|备注|備註|场景|場景|时间|時間|地点|地點|人物|标题|標題|简介|簡介|章节|章節|选项|選項)$/i;
  const LOOKS = /发|髮|眼|瞳|眸|身高|cm|公分|穿|长相|長相|皮肤|皮膚|疤|纹身|紋身|身材|五官|脸|臉|胡|鬍|戴|西装|西裝|外套|肌肉|个子|個子/;
  const PERS = /性格|冷|暖|温柔|溫柔|傲|嘴硬|寡言|开朗|開朗|腹黑|毒舌|心软|心軟|偏执|偏執|霸道|阳光|陽光|沉稳|沉穩|忠诚|忠誠|骄|驕|善良|狠|痞|safe|kind|cold|warm|shy|cocky|loyal|gentle/i;
  function parseDesc(c, desc) {
    const d = String(desc || "").trim();
    if (!d) return;
    if (/(^|[，,；;\s(（])(男|男性|male|man)([，,；;\s)）]|$)/i.test(d)) c.gender = "m";
    else if (/(^|[，,；;\s(（])(女|女性|female|woman)([，,；;\s)）]|$)/i.test(d)) c.gender = "f";
    const ag = d.match(/(\d{1,3})\s*(岁|歲|y\/?o|years?)/i) || d.match(/age\s*[:：]?\s*(\d{1,3})/i);
    if (ag) c.age = ag[1];
    const parts = d.split(/[，,；;。]/).map(s => s.trim()).filter(s => s && !/^(男|女|男性|女性|male|female)$/i.test(s) && !/^\d{1,3}\s*(岁|歲)$/.test(s));
    const looks = [], pers = [], idn = [];
    parts.forEach(s => { const x = s.replace(/^(身份|职业|職業|外貌|外表|长相|長相|性格|个性|個性)\s*[:：]\s*/, ""); if (/^(外貌|外表|长相|長相)\s*[:：]/.test(s) || LOOKS.test(s)) looks.push(x); else if (/^(性格|个性|個性)\s*[:：]/.test(s) || PERS.test(s)) pers.push(x); else idn.push(x); });
    if (!c.identity && idn.length) c.identity = idn.slice(0, 2).join("，").slice(0, 120);
    if (!c.looks && looks.length) c.looks = looks.join("，").slice(0, 160);
    if (!c.personality) c.personality = (pers.length ? pers : idn.slice(2)).join("，").slice(0, 160);
  }
  function castFromText(md, extra) {
    const L = String(md || "").replace(/\r/g, "").split("\n");
    const out = [], by = {};
    const add = (name, o) => {
      name = String(name || "").replace(/[*_\x60#]/g, "").replace(/^[-•·\d.、)\s]+/, "").trim();
      if (!name || name.length > 12 || NOT_CHAR.test(name) || /[，。,.!?！？]/.test(name)) return null;
      if (!by[name]) { by[name] = Object.assign(BASE(), { key: "", age: "", name, _n: 0, _set: 0 }); out.push(by[name]); }
      const c = by[name]; Object.keys(o || {}).forEach(k => { if (o[k] && !c[k]) c[k] = o[k]; }); return c;
    };
    (extra || []).forEach(x => { const c = add(x.name, x); if (c) c._set = 1; });
    L.forEach(l => { const m = l.trim().match(/^⟦CHAR\|([^⟧]*)⟧/); if (m) { const a = m[1].split("|"); const c = add(a[0], { gender: a[1] === "f" ? "f" : a[1] === "m" ? "m" : "", age: a[2] || "", identity: a[4] || "", personality: a[5] || "" }); if (c) c._set = 1; } });
    let inSec = false;
    for (const raw of L) {
      const l = raw.trim(); if (!l) continue;
      const head = l.replace(/^#{1,6}\s*/, "").replace(/^[【\[]|[】\]]$/g, "").replace(/[:：]\s*$/, "").trim();
      if (/^(主要)?(人物|角色|登场人物|登場人物)(设定|設定|介绍|介紹|表|小传|小傳|档案|檔案|关系|關係)?$/.test(head) || /^(characters?|cast|main characters)$/i.test(head)) { inSec = true; continue; }
      if (inSec && (/^#{1,6}\s/.test(l) || /^第\s*[0-9一二三四五六七八九十百]+\s*[章幕场場集]/.test(l) || /^(CHAPTER|SCENE)\b/i.test(l))) inSec = false;
      if (!inSec) continue;
      const m = l.match(/^[-*•·\d.、)\s]*\**([^：:（(，,\s*]{1,12})\**\s*(?:[（(]([^）)]*)[）)])?\s*[：:，,—-]\s*(.+)$/);
      if (!m) continue;
      const c = add(m[1], {}); if (c) { c._set = 1; parseDesc(c, (m[2] ? m[2] + "，" : "") + m[3]); }
    }
    L.forEach(l => {
      const s = l.trim(); const m = s.match(/^([^\s：:“”"「」#⟦【\[(（]{1,12})\s*(?:[（(][^）)]{0,12}[）)])?\s*[：:]\s*[“"「]/);
      if (!m) return; const c = add(m[1], {}); if (!c) return; c._n++;
      if (!c.openingLine) { const i = s.search(/[“"「]/); c.openingLine = s.slice(i + 1).replace(/[”"」]\s*$/, "").slice(0, 80); }
    });
    const keep = out.filter(c => c._set || c._n > 0);
    keep.sort((a, b) => (b._set - a._set) || (b._n - a._n));
    return keep.slice(0, 12).map((c, i) => { const o = Object.assign({}, c, { key: "c" + (i + 1) }); delete o._n; delete o._set; if (!o.age) o.age = "28"; return o; });
  }
  function chaptersFrom(md) {
    const src = String(md || "").replace(/\r/g, "");
    const L = src.split("\n"), ch = []; let cur = null;
    for (const raw of L) {
      const l = raw.trim();
      let m = l.match(/^#+\s*CHAPTER\s*\d+\s*[｜|:：]?\s*(.*)$/i) || l.match(/^#*\s*第\s*[0-9一二三四五六七八九十百]+\s*[章幕集]\s*[｜|:：]?\s*(.*)$/);
      if (m) { cur = { t: (m[1] || "").trim(), goal: "", body: [] }; ch.push(cur); continue; }
      if (!cur) continue;
      const g = l.match(/^⟦GOAL\|([^|⟧]*)/); if (g && !cur.goal) { cur.goal = g[1]; continue; }
      if (/^⟦CHAR\|/.test(l)) continue;
      cur.body.push(raw);
    }
    if (!ch.length) return [{ t: "", goal: "", body: src.trim() }];
    return ch.map(c => ({ t: c.t, goal: c.goal, body: c.body.join("\n").replace(/^\n+|\n+$/g, "") }));
  }
  function projFromScript(md, meta, chars) {
    const m = meta || {};
    const extra = (chars || []).map(c => ({ name: c.name, gender: c.gender, age: String(c.age || ""), identity: c.identity || c.role || "", personality: c.personality || c.desc || "", looks: c.looks || "", speech: c.speech || c.voice || "", openingLine: c.openingLine || "", portrait: c.portrait || "" }));
    const cast = castFromText(md, extra);
    const title = m.title || ((String(md).match(/^#\s+(?!CHAPTER|SCENE|CHOICE)(.+)$/im) || [])[1] || "").trim();
    return { id: uid(), title, hook: m.hook || "", premise: m.premise || "", you: m.you || "", orient: (m.orient && m.orient !== "all") ? m.orient : "bg", lang: m.lang || "zh", langs: ["en"], tags: m.tags || [], cast: cast.length ? cast : [BASE()], chapters: chaptersFrom(md), assets: Object.assign({}, m.assets || {}), cover: m.cover || "", games: m.games || [], tr: {}, cloudId: m.cloudId || undefined, updated: Date.now() };
  }
  function projFromGuide(g, cloudId) {
    const p = projFromScript("", { title: g.title || "", hook: g.hook || "", premise: [g.premise, g.world, g.conflict].filter(Boolean).join("\n"), cloudId });
    const list = [g.lead].concat(g.support ? [g.support] : [], Array.isArray(g.extraCast) ? g.extraCast : []).filter(x => x && x.name);
    if (list.length) p.cast = list.slice(0, 12).map((x, i) => Object.assign(BASE(), { key: i ? "c" + (i + 1) : "lead", name: x.name, identity: x.role || x.identity || "", personality: [x.personality, x.goal ? T("目标：", "Goal: ") + x.goal : ""].filter(Boolean).join("；"), speech: x.voice || "", boundary: x.boundary || "" }));
    const sc = g.advanced && Array.isArray(g.advanced.scenes) ? g.advanced.scenes : [];
    if (sc.length) p.chapters = sc.slice(0, 30).map(s => { const o = s || {}; return { t: String(o.title || o.name || ""), goal: String(o.goal || ""), body: String(o.body || o.text || o.summary || o.desc || "") }; });
    return p;
  }
  function openPro(pid, msg) {
    lsS("miru_pro_open", pid);
    try { closeSheet(); } catch (_) {}
    try { (window.openStudioPro || openStudioPro)(); } catch (_) {}
    if (msg) try { toast(msg); } catch (_) {}
  }
  function addProj(p) { const db = proDB(); db.projects = [p].concat(db.projects || []); if (!saveDB(db)) { try { toast(T("这台设备的存储满了，专业版工程存不下", "Storage is full on this device")); } catch (_) {} return false; } try { save(); } catch (_) {} return true; }
  const named = p => (p.cast || []).some(c => c && String(c.name || "").trim());
  const nCast = p => (p.cast || []).filter(c => c && String(c.name || "").trim()).length;
  async function toPro(id) {
    const db = proDB();
    const ex = (db.projects || []).find(x => x && x.cloudId === id);
    if (ex) return openPro(ex.id);
    const pid = Object.keys(S.crmap || {}).find(k => S.crmap[k] === id);
    const shelf = J(lsG("miru.creator.v2.works")) || {};
    const g = pid && shelf[pid] && shelf[pid].project;
    try { toast(T("正在整理成专业版工程…", "Preparing a Studio Pro project…")); } catch (_) {}
    let w = null;
    if (!/^cw/.test(id)) { try { const r = await capi("/works?id=" + encodeURIComponent(id)); if (r && r.ok && r.j && r.j.pack) w = r.j; } catch (_) {} }
    if (w && w.pack && w.pack.script) {
      const pk = w.pack;
      const chars = (pk.characters || []).concat(g ? [g.lead].concat(g.support ? [g.support] : [], g.extraCast || []).filter(x => x && x.name).map(x => ({ name: x.name, identity: x.role, personality: x.personality, speech: x.voice })) : []);
      const p = projFromScript(pk.script, { title: w.title, hook: w.hook, premise: pk.meta && pk.meta.premise, you: pk.meta && pk.meta.you, orient: w.orient, lang: w.lang, tags: w.tags, assets: pk.assets, cover: w.cover || (pk.assets && pk.assets.cover) || "", games: pk.games, cloudId: id }, chars);
      if (!addProj(p)) return;
      return openPro(p.id, T("已从发布的版本整理成专业版工程，认出 " + nCast(p) + " 个人物；改完点「更新已发布的作品」覆盖原作品", "Restored as a Studio Pro project with " + nCast(p) + " characters"));
    }
    if (g) {
      const p = projFromGuide(g, /^cw/.test(id) ? undefined : id);
      if (!addProj(p)) return;
      return openPro(p.id, T("已把 AI 引导的设定和 " + nCast(p) + " 个人物带进专业版", "Brought the setup and " + nCast(p) + " characters into Studio Pro"));
    }
    try { toast(T("这个作品没有能带进专业版的内容", "Nothing to bring into Studio Pro for this work")); } catch (_) {}
  }
  const css = document.createElement("style");
  css.textContent = "[data-crpro]{display:none!important}.pro221{margin-right:6px}.impro221{margin-top:8px}";
  document.head.appendChild(css);
  function paint() {
    try {
      document.querySelectorAll("[data-wedit210]").forEach(b => {
        const id = b.getAttribute("data-wedit210");
        if (b.parentNode.querySelector('[data-pro221="' + CSS.escape(id) + '"]')) return;
        const x = document.createElement("button");
        x.className = (b.className || "btn btn-sm").replace(/\bbtn-p\b/, "") + " btn-g pro221";
        x.setAttribute("data-pro221", id); x.textContent = T("⌘ 专业版", "⌘ Pro");
        b.insertAdjacentElement("afterend", x);
      });
      const pub = document.querySelector("[data-impub]");
      if (pub && typeof IM !== "undefined" && IM && IM.text && !document.querySelector("[data-impro221]")) {
        const x = document.createElement("button");
        x.className = "btn btn-g btn-block impro221"; x.setAttribute("data-impro221", "1");
        x.textContent = T("⌘ 用专业版继续编辑（人物自动识别，可加封面、立绘）", "⌘ Continue in Studio Pro (characters detected, add a cover)");
        pub.insertAdjacentElement("afterend", x);
      }
    } catch (_) {}
  }
  function fromUpload() {
    try {
      if (typeof IM === "undefined" || !IM || !IM.text) return null;
      const m = IM.pkg && IM.pkg.manifest, d = IM.doc || {};
      const ti = document.querySelector("#imTitle");
      return projFromScript(IM.text, { title: (ti && ti.value.trim()) || d.title || "", hook: m && m.work && m.work.hook, premise: m && m.work && m.work.premise, you: m && m.work && m.work.you, lang: (m && m.work && m.work.lang) || (Z() ? "zh" : "en"), tags: m && m.work && m.work.tags, cloudId: IM.pkgId || undefined }, (m && m.characters) || []);
    } catch (_) { return null; }
  }
  window.addEventListener("click", e => {
    const t = e.target; if (!t || !t.closest) return;
    const b = t.closest("[data-pro221]");
    if (b) { e.preventDefault(); e.stopImmediatePropagation(); try { closeSheet(); } catch (_) {} toPro(b.getAttribute("data-pro221")); return; }
    if (t.closest("[data-impro221]")) {
      e.preventDefault(); e.stopImmediatePropagation();
      const db = proDB(), ex = IM && IM.pkgId && (db.projects || []).find(x => x && x.cloudId === IM.pkgId);
      if (ex) return openPro(ex.id);
      const p = fromUpload(); if (!p || !addProj(p)) return;
      try { IM._pro221 = p.id; } catch (_) {}
      openPro(p.id, T("已转成专业版工程：" + p.chapters.length + " 章，认出 " + nCast(p) + " 个人物。封面和立绘在「素材」页上传或 AI 生成", "Converted: " + p.chapters.length + " chapters, " + nCast(p) + " characters"));
    }
  }, true);
  if (typeof imPublish === "function") {
    const P0 = imPublish;
    imPublish = async function () {
      const r = await P0.apply(this, arguments);
      try {
        if (IM && IM.pkgId && IM.text) {
          const db = proDB();
          let p = (db.projects || []).find(x => x && (x.cloudId === IM.pkgId || (IM._pro221 && x.id === IM._pro221)));
          if (p) { if (!p.cloudId) { p.cloudId = IM.pkgId; saveDB(db); } }
          else { p = fromUpload(); if (p) { p.cloudId = IM.pkgId; addProj(p); } }
        }
      } catch (_) {}
      return r;
    };
  }
  function fillAll(db) {
    let ch = 0;
    (db.projects || []).forEach(p => {
      if (!p || named(p) || p._cast221) return;
      const md = (p.chapters || []).map(c => c && c.body || "").join("\n");
      if (!md.trim()) return;
      const cast = castFromText(md); p._cast221 = 1; ch++;
      if (cast.length) p.cast = cast;
    });
    return ch;
  }
  if (typeof window.openStudioPro === "function") {
    const O = window.openStudioPro;
    const wrapped = async function () {
      const args = arguments, self = this;
      try {
        (window.__bc||function(){})("imp:start"); const db = proDB(); (window.__bc||function(){})("imp:db", { n: (db.projects || []).length, len: (lsG("miru_pro_v1") || "").length }); let ch = fillAll(db); (window.__bc||function(){})("imp:fill", { ch });
        const want = lsG("miru_pro_open"), p = want && (db.projects || []).find(x => x && x.id === want);
        if (p && p.cloudId && !named(p) && !p._pack221) {
          p._pack221 = 1; ch++; (window.__bc||function(){})("imp:cloud", { id: p.cloudId });
          const r = await Promise.race([capi("/works?id=" + encodeURIComponent(p.cloudId)), new Promise(res => setTimeout(() => res(null), 3500))]);
          const pk = r && r.ok && r.j && r.j.pack;
          (window.__bc||function(){})("imp:pack", { ok: !!pk, len: pk && pk.script ? pk.script.length : 0 }); if (pk && pk.script) { const cast = castFromText(pk.script, pk.characters || []); if (cast.length) p.cast = cast; } (window.__bc||function(){})("imp:cast");
        }
        if (ch) saveDB(db); (window.__bc||function(){})("imp:saved");
      } catch (_) {}
      (window.__bc||function(){})("imp:call"); const rr = O.apply(self, args); (window.__bc||function(){})("imp:done"); return rr;
    };
    window.openStudioPro = wrapped;
    try { openStudioPro = wrapped; } catch (_) {}
  }
  if (window.UI && typeof UI.add === "function") UI.add("imp221", paint);
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; paint(); }, 300); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
  window.MIRU_CAST221 = castFromText;
  window.MIRU_CH221 = chaptersFrom;
})();

/* ===== 2026-12-02 选了「沉浸」回复还是不长（len223）=====
   老板截图：《星铃学院》回复长度选了「沉浸」、角色状态也开了，回复还是一句一句很短。
   查到：剧本 / 自由对话里「沉浸」现在只是比「适中」多一档：4～7 条、每条一两句，整轮加起来两百来字，
         而且提示词里前面还有好几条「每条少于 N 个词」的旧规则，模型照旧写短句。
   ⇒ 选「沉浸」时，在发给模型的最后加一条「篇幅以这条为准」：6～10 条，整轮约 450～700 字；
     旁白每条 2～4 句（环境、光线、声音、气味、小动作、身体反应），角色台词每条 2～4 句（有潜台词、停顿、反问）；
     除了一处刻意的停顿，不写一行就完的短句。仍然不替玩家写动作和感受。
     这条加在所有其它规则后面（模型最后看到的那一句），不会被前面的长度限制盖掉；回复上限也放宽，免得写一半被截断。 */
(function () {
  "use strict";
  /* fix231：SAMPLE（模型接口）是页面加载后异步才就绪的，加载时检查会直接退出 —— 改成就绪后再挂上（见下面的 setInterval） */
  const isLong = () => { try { return (localStorage.getItem("miru_len190") || "mid") === "long"; } catch (_) { return false; } };
  /* novel235（老板发来 Rubii 的回复做样板：一整段小说式长文 —— 开头一行「所在 / 时辰 / 在场」，然后几大段第三人称叙述，
     台词嵌在叙述里，写足动作、微表情、身体反应、内心挣扎和口是心非，结尾留一个让玩家接话的钩子）。沉浸模式按这个写。 */
  const RULE = "IMMERSIVE LENGTH (len223, novel235) — the player chose the longest, novel-like replies. This is the final word on length and form and overrides every beat count or word limit given above.\n"
    + "Write this turn like a chapter of a romance web novel, about 700–1100 Chinese characters in total (or 450–700 words in English), in 6 to 10 beats:\n"
    + "1) The FIRST beat is a narration beat that is only a scene header on one line: 📍 place · 🕒 time and weather · 👥 who is present.\n"
    + "2) Then mostly NARRATION beats that are full paragraphs of 3–6 sentences each (100–220 Chinese characters): what the character does with his hands and body, micro-expressions, breathing, heartbeat, a blush spreading to the ears, the light and sounds of the place, and his inner struggle in third person (what he wants to say vs. what he actually says, the tsundere gap).\n"
    + "3) Dialogue beats carry his actual lines (1–3 sentences, may be short and clipped for contrast); put the most important line after a pause.\n"
    + "4) Show, don't tell; react specifically to exactly what the player just said or did; end on a small action or line that hands the moment back to the player (a hook), never a question menu.\n"
    + "Still never write the player's own actions, words or feelings; stay in the story's language; keep his established personality.";
  const inst223 = () => { if (!SAMPLE || typeof SAMPLE.json !== "function" || SAMPLE.__l223) return;
  const J0 = SAMPLE.json;
  SAMPLE.json = function (input, opts) {
    try {
      if (isLong() && typeof input === "string" && /"beats"\s*:/.test(input) && input.indexOf("(len223)") < 0) {
        /* fix234：前面规则里的「每条少于 N 个词」「2–4 / 4–7 条」会把模型压短，沉浸模式下直接改掉 */
        input = input.replace(/each under \d+ words/gi, "each 2–4 full sentences").replace(/\b(2|4)[–-](4|7) beats\b/g, "6–10 beats").replace(/beats: (2|4) to (4|7) items/g, "beats: 6 to 10 items");
        input = input + "\n\n" + RULE;
        opts = Object.assign({}, opts || {});
        opts.maxTokens = Math.max(Number(opts.maxTokens) || 0, 3600);
      }
    } catch (_) {}
    return J0.call(this, input, opts);
  };
  SAMPLE.__l223 = 1;   /* fix234：标记记在模型接口对象上，不记在函数上 —— 记在函数上会被别的包装盖掉，导致每 0.7 秒重复包一层 */ };
  setInterval(inst223, 700); inst223();
})();

/* ===== 2026-12-02 一句话里同时写台词、动作、内心OS（mix224）=====
   反馈表 03：台词、动作和内心 OS 不能同时描写，不支持混合输入。
   查到：输入框一次只能是一种（台词 / 动作 / 心声），整句被当成一种发出去；写「*推开门* 你好（他好帅）」会整句变成台词。
   ⇒ 一条消息里可以混着写，发出去时自动拆开、按顺序变成几条：
       *动作* 或 ✱动作✱ → 动作；（心声）或 (心声) 或 【心声】 → 内心OS；「台词」“台词” 或没加符号的部分 → 台词（按当前模式）。
     例：*推开门* 「你还好吗？」（他看起来好虚弱）→ 动作 + 台词 + 心声，角色这一轮会把三样都看到再回应，只回一次。
     输入框上方加一行小提示，告诉玩家可以这样混写。 */
(function () {
  "use strict";
  if (typeof doSend !== "function") return;
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const RX = /(\*[^*\n]+\*|✱[^✱\n]+✱|（[^）\n]+）|\([^)\n]+\)|【[^】\n]+】|「[^」\n]+」|“[^”\n]+”)/g;
  function split(text, dflt) {
    const s = String(text || "").trim(); if (!s) return [];
    const out = []; let last = 0, m;
    RX.lastIndex = 0;
    while ((m = RX.exec(s))) {
      const pre = s.slice(last, m.index).trim(); if (pre) out.push({ k: dflt, t: pre });
      const tok = m[0], a = tok.charAt(0);
      const k = (a === "*" || a === "✱") ? "act" : (a === "（" || a === "(" || a === "【") ? "think" : "say";
      const inner = tok.slice(1, -1).trim(); if (inner) out.push({ k, t: inner });
      last = m.index + tok.length;
    }
    const tail = s.slice(last).trim(); if (tail) out.push({ k: dflt, t: tail });
    const merged = [];
    out.forEach(x => { const p = merged[merged.length - 1]; if (p && p.k === x.k) p.t += (x.k === "act" ? "，" : " ") + x.t; else merged.push({ k: x.k, t: x.t }); });
    return merged;
  }
  const D0 = doSend;
  doSend = function (txt, mode, typed, echoed) {
    try {
      if (typeof txt === "string" && !echoed) {
        let raw = txt.trim(), md = mode || (typeof cmode !== "undefined" ? cmode : "say");
        if (md !== "dir") {
          const pairs = [["「", "」"], ["*", "*"], ["（", "）"]];
          for (const [a, b] of pairs) if (raw.startsWith(a) && raw.endsWith(b) && raw.length > 2) { const inner = raw.slice(1, -1); if (RX.test(inner)) { raw = inner; } RX.lastIndex = 0; break; }
          const parts = split(raw, md === "act" || md === "think" ? md : "say");
          const kinds = new Set(parts.map(p => p.k));
          if (parts.length >= 2 && kinds.size >= 2) {
            const th = S.threads && S.threads[curT];
            if (th && Array.isArray(th.msgs)) {
              parts.slice(0, -1).forEach(p => { const m = { who: "me", k: p.k, txt: p.t, typed: !!typed, at: Date.now() }; if (typeof appendMsg === "function") appendMsg(th, m); else th.msgs.push(m); }); /* 2026-12-04 老板：混合发出去只剩台词 —— 前面的动作 / 心声以前只塞进记录、没画到屏幕上，改用 appendMsg 一起显示 */
              const lastP = parts[parts.length - 1];
              try { track && track("mix224", { n: parts.length }); } catch (_) {}
              return D0.call(this, lastP.t, lastP.k, typed, echoed);
            }
          }
        }
      }
    } catch (_) {}
    return D0.apply(this, arguments);
  };
  const css = document.createElement("style");
  css.textContent = ".mix224{font-size:11.5px;opacity:.55;padding:0 14px 4px;line-height:1.5;pointer-events:none}";
  document.head.appendChild(css);
  function hint() {
    try {
      const c = document.querySelector("#s-chat .composer"); if (!c || c.querySelector(".mix224")) return;
      const d = document.createElement("div"); d.className = "mix224";
      d.textContent = Z() ? "可以混着写：*动作*「台词」（内心OS）—— 一次发出去" : "Mix it: *action* \"line\" (inner thought) — sent together";
      c.insertBefore(d, c.firstChild);
    } catch (_) {}
  }
  if (window.UI && typeof UI.add === "function") UI.add("mix224", hint);
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; hint(); }, 400); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
  window.MIRU_MIX224 = split;
})();

/* ===== 2026-12-02 创作导览 + 真机试玩（guide225）=====
   老板：别人（Storvia）的创作文档、导览做得很好，我们没有导览，也得有。
         反馈表 02：预览和正式发布效果不一致，创作者感知不到玩家体验。
   ⇒ 1) 「创作」页最上面加「📘 创作导览」：点开是一份分步骤的说明 ——
        先选写法（AI 引导 / 上传剧本 / 专业版 / 角色卡）→ 每种写法怎么一步步做 → 剧本写法规则 →
        专业版九个步骤各是干什么的 → 模拟器（自由模式）怎么配 → 怎么试玩、怎么发布 → 写得好看的小技巧。
        第一次进创作页时，导览按钮会轻轻闪一下提醒。
      2) 真机试玩：专业版「⑨ 语言与发布」里加「▶ 真机试玩」—— 用和玩家完全一样的播放器打开（背景、插图、
         选项、小游戏、角色状态都一样），试玩版只有自己能看到，不影响已发布的作品。这里提供主站这一侧的打开方法。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  window.MIRU_TESTPLAY225 = async function (cid) {
    try {
      S.off76 = S.off76 || {};
      const old = S.off76[cid];
      if (old && old.wid && S.mine && S.mine.worlds && S.mine.worlds[old.wid]) { delete S.mine.worlds[old.wid]; }
      delete S.off76[cid];
      const wid = await installWork(cid);
      if (!wid) return false;
      try { save(); } catch (_) {}
      try { closeStudioPro && closeStudioPro(); } catch (_) {}
      setTimeout(() => { try { openStory(wid); } catch (_) {} }, 300);
      return true;
    } catch (_) { return false; }
  };
  const SEC = [
    ["① 先选一种写法", [
      "<b>✨ AI 引导创作</b>：一步步回答问题（每一步都能点「AI 帮我想」），AI 帮你把故事、人物、世界、互动、素材、结局都配好。最适合第一次写。",
      "<b>📄 上传剧本文件</b>：已经有写好的稿子（.md / .txt / .docx / .doc / .pdf），上传后按 MIRU 规则直接变成能玩的剧，免费。",
      "<b>⌘ 专业版（Studio Pro）</b>：和官方剧同一套编辑器，章节、选项、条件分支、插图、视频、来电、小游戏、多语言都能精细控制。",
      "<b>🎭 角色卡</b>：只做一个可以聊天的角色，不写剧情。",
      "三种写法可以互通：AI 引导或上传的作品，在「我的故事」里点「⌘ 专业版」就能继续精修，人物会自动带过去。"
    ]],
    ["② AI 引导创作怎么走", [
      "一共 6 个阶段：<b>故事灵感 → 人物关系 → 世界剧情 → 剧情互动 → 素材音视频 → 结局发布</b>。",
      "每个问题都可以直接选、自己写，或点「✨ AI 帮我想」（免费）；「其他要求」里可以补充任何想法，比如「必须发生在纽约、同时出现三个男主」。",
      "随时可以点「跳过」或「总览」，所有设置都保存在当前作品里，下次从「我的故事 → 草稿 → 继续写」回来接着写。",
      "最后一步「结局发布」里选 <b>🌐 公开发布</b> 或 <b>🔒 仅自己可见</b>，再点「🚀 发布作品」。"
    ]],
    ["③ 上传剧本：怎么写最省事", [
      "<code># CHAPTER 1｜标题</code> 或 <code>第1章 标题</code> → 一章",
      "<code># SCENE｜地点</code> → 换场景",
      "<code>名字：“台词”</code> → 角色说话；<code>【心理】“……”</code> → 内心独白；没有名字的段落 → 旁白",
      "<code># CHOICE｜问题</code> 加 <code>#### A｜选项</code> → 选择题，选项下面写这个选项之后的内容",
      "开头写一段 <b>人物设定</b>（例：<code>- 林夜：男，27岁，受伤的吸血鬼，银发红瞳，冷淡寡言</code>），转进专业版时会自动变成人物卡：名字、性别、年龄、身份、外貌、性格都会填好。",
      "上传后的结果页可以直接发布，也可以点「⌘ 用专业版继续编辑」加封面、立绘、小游戏。"
    ]],
    ["④ 专业版的九个步骤", [
      "<b>① 设定</b>：标题、一句话简介（发现页卡片上显示）、故事前提、玩家扮演谁、向（男主向 / 女主向等）、标签。",
      "<b>② 人物卡</b>：每个角色的名字、性别、年龄、身份、外貌、性格、说话方式、边界、开场白；还可以设计 🥚 彩蛋（玩家付钻解锁，收入五五分）。",
      "<b>③ 剧本</b>：按章写正文，上方有快捷插入：场景、旁白、台词、你说、自由回复、选择、插图、视频、照片、来电、音乐、特效、记一笔（变量）。",
      "<b>④ 素材</b>：最上面是 <b>封面与人物立绘</b>，下面是每个场景的背景、插图、视频位置；都可以上传或 AI 生成。",
      "<b>⑤ 小游戏</b>：每章可以放小游戏，从游戏库里挑或按剧情定制。",
      "<b>🎲 模拟器</b>：给这部剧配「自由模式」—— 见下一节。",
      "<b>⑥ 音乐</b>：逐场选背景音乐，点一首可以试听。",
      "<b>⑦ 检查</b>：和发布审查同一套规则，红色的必须改，黄色的是建议。",
      "<b>⑧ 版本</b>：每次发布自动存一个版本，改大段前也可以手动存；可以对比、恢复。",
      "<b>⑨ 语言与发布</b>：翻译成其他语言、<b>▶ 真机试玩</b>、发布 / 更新已发布的作品。"
    ]],
    ["⑤ 模拟器（自由模式）怎么配", [
      "在专业版「🎲 模拟器」里填：<b>模拟器规则</b>（这个世界怎么运转、玩家能做什么）、<b>世界书</b>（关键词触发的设定，提到某个词时 AI 才会想起来）、<b>可选身份</b>（玩家开局可以选的身份）、<b>每日事件池</b>（每天随机发生的事）。",
      "全部可以不填，不填就用剧本自带的人物和世界；发布或更新后生效，玩家在作品详情里点「🎲 自由模式」就能玩到。"
    ]],
    ["⑥ 试玩和发布", [
      "<b>真机试玩</b>：专业版「⑨ 语言与发布」里点「▶ 真机试玩」，用和玩家一模一样的播放器打开，背景、插图、选项、小游戏、角色状态都和正式上线后一样。试玩版只有你自己能看到。",
      "AI 引导创作里想看真实效果：选「🔒 仅自己可见」发布，点「发布并开始玩」。",
      "<b>🔒 仅自己可见</b>：别人在首页、发现、搜索里都看不到，适合先测试；确认没问题后取消勾选，再发布一次就公开。",
      "<b>改了再发布</b>：从「我的故事」点「✏️ 编辑」或「⌘ 专业版」打开原作品，改完点「更新已发布的作品」，会覆盖原作品，不会多出一部。",
      "公开发布会先做内容审核（成年角色、无露骨内容、无侵权），通过后上线。"
    ]],
    /* 2026-12-03 老板：创作导览没说游戏怎么创作 */
    ["🎮 游戏怎么创作", [
      "入口：「创作」页最上面的 <b>🎮 游戏创作</b>（和模拟器工坊分开）。不会做就点 <b>✨ 让 AI 帮我做一个</b>：一句话说想做什么（题材、你是谁、主要玩什么），AI 把名称、简介、设定、世界书、数值、角色、物品、事件、开场、快捷指令、界面风格全部填好（💎3），你再慢慢改。没灵感点 <b>🎲 换一批灵感</b>（💎1）。",
      "三种模式：<b>✏️ 轻量</b> 只写一段核心设定，AI 管理一切；<b>🧩 深度（推荐）</b> 用表单填玩家数值、角色和角色属性、关系、物品、事件，系统自动追踪并显示在面板里；<b>🎮 沉浸</b> 整个游戏界面你说了算（直播间、手机聊天、卡牌对决……）。",
      "五个页签：<b>介绍</b>（名称、简介、封面、标签、模式）→ <b>设定</b>（核心设定、世界书、世界状态、数值、角色、事件）→ <b>开场</b>（开场白、开局建档、推进选项、快捷指令）→ <b>美化</b> → <b>发布</b>。",
      "<b>美化</b>：深度 / 轻量用 MIRU 标准游戏界面，挑一套风格（星夜、墨韵古风、霓虹都市、晴空校园、暗夜哥特、星际科幻、甜心粉），可改主色、背景图；<b>场景图</b>按地点关键词上传（例如「藏经阁」），玩家走到那里背景就换成这张；角色立绘在「设定 → 角色」里上传头像，说话时会显示。",
      "<b>沉浸</b>：在美化页点 <b>✨ AI 设计</b>，描述界面和玩法（💎8），AI 先列出界面清单再写整套游戏并自动检查；不满意点「让 AI 改一改」。会写代码的话在「开发者选项」里上传 HTML / ZIP、复制 SDK 文档。",
      "随时点底部 <b>👁 试玩</b> 预览（不存档）；满意了在「发布」页选 🔒 仅自己可见 或 🌐 公开（公开前审核）。发布后在 <b>发现页「🎮 游戏」</b> 一行、你的创作者主页里都能找到，玩家每一轮按聊天价格扣 AI 回合。"
    ]],
    ["⑦ 让作品更好看的小技巧", [
      "每章写一个 <b>本章目标</b>，玩家会更有方向感，知道这一章要做成什么。",
      "给每个主要角色写 <b>开场白</b> 和 <b>说话方式</b>，AI 演出来更像他。",
      "玩家那一侧可以在聊天「…」菜单里选 <b>回复长度：沉浸</b>、打开 <b>◈ 角色状态</b>（外在、身体、好感度、内心OS），这些对所有作品都生效，不用作者另外设置。",
      "玩家输入可以混着写：<code>*推开门*「你还好吗？」（他好虚弱）</code> —— 写剧本时也可以这样设计选项。"
    ]]
  ];
  function html() {
    const zh = Z();
    return '<div class="g225"><h3>📘 ' + (zh ? "创作导览" : "Creator guide") + '</h3><p class="s">' + (zh ? "3 分钟看懂怎么在 MIRU 写一部互动剧。点标题展开。" : "How to make an interactive story on MIRU. Tap a title to expand.") + '</p>'
      + SEC.map((s, i) => '<details' + (i === 0 ? " open" : "") + '><summary>' + s[0] + '</summary><ul>' + s[1].map(x => "<li>" + x + "</li>").join("") + '</ul></details>').join("")
      + '<button class="btn btn-p btn-block" data-g225go="1" style="margin-top:12px">' + (zh ? "开始写一部 →" : "Start writing →") + '</button></div>';
  }
  const css = document.createElement("style");
  css.textContent = ".g225card{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:14px 16px;border-radius:16px;border:1px solid rgba(240,183,126,.45);background:linear-gradient(135deg,rgba(240,183,126,.14),rgba(236,120,160,.08));color:inherit;font:inherit;cursor:pointer}"
    + ".g225card i{font-style:normal;font-size:24px}.g225card b{display:block;font-size:15px}.g225card small{display:block;opacity:.7;font-size:12px;margin-top:2px}.g225card em{margin-left:auto;font-style:normal;color:var(--gold,#f0b77e)}"
    + ".g225card.pulse{animation:g225p 1.6s ease-in-out 3}@keyframes g225p{50%{box-shadow:0 0 0 6px rgba(240,183,126,.25)}}"
    + ".g225 h3{margin:0 0 4px}.g225 .s{opacity:.7;font-size:12.5px;margin:0 0 10px}.g225 details{border-top:1px solid var(--line,rgba(255,255,255,.1));padding:10px 0}"
    + ".g225 summary{font-weight:700;font-size:14.5px;cursor:pointer;list-style:none}.g225 summary::-webkit-details-marker{display:none}.g225 summary::after{content:'＋';float:right;opacity:.5}.g225 details[open] summary::after{content:'－'}"
    + ".g225 ul{margin:8px 0 0;padding-left:18px;display:flex;flex-direction:column;gap:6px}.g225 li{font-size:13px;line-height:1.65;opacity:.92}.g225 code{font-size:12px;background:rgba(255,255,255,.08);padding:1px 5px;border-radius:5px}";
  document.head.appendChild(css);
  function paint() {
    try {
      const host = document.querySelector(".cre172"); if (!host || host.querySelector(".g225card")) return;
      const b = document.createElement("button"); b.className = "g225card"; b.setAttribute("data-g225", "1");
      b.innerHTML = "<i>📘</i><span><b>" + (Z() ? "创作导览" : "Creator guide") + "</b><small>" + (Z() ? "3 分钟看懂：选哪种写法、每一步做什么、怎么试玩和发布" : "Which way to write, each step, testing and publishing") + "</small></span><em>›</em>";
      let seen = false; try { seen = localStorage.getItem("miru_g225") === "1"; } catch (_) {}
      if (!seen) b.classList.add("pulse");
      const first = host.firstElementChild;
      if (first && first.nextSibling) host.insertBefore(b, first.nextSibling); else host.appendChild(b);
    } catch (_) {}
  }
  window.addEventListener("click", e => {
    const t = e.target; if (!t || !t.closest) return;
    if (t.closest("[data-g225]")) { e.preventDefault(); e.stopPropagation(); try { localStorage.setItem("miru_g225", "1"); } catch (_) {} document.querySelectorAll(".g225card.pulse").forEach(x => x.classList.remove("pulse")); try { sheet(html()); } catch (_) {} try { track && track("guide225", { open: 1 }); } catch (_) {} return; }
    if (t.closest("[data-g225go]")) { e.preventDefault(); e.stopPropagation(); try { closeSheet(); } catch (_) {} try { if (typeof crHub === "function") crHub(); } catch (_) {} }
  }, true);
  if (window.UI && typeof UI.add === "function") UI.add("guide225", paint);
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; paint(); }, 400); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
})();

/* ===== 2026-12-02 角色状态卡可以自己改，并影响剧情（edit228）=====
   老板：角色状态卡，用户要求可以自己进行编辑，并因此影响剧情。
   ⇒ 状态卡标题右边加「✏️ 改」：外在、身体、对你的感觉、内心OS 都可以直接改。
     改完点「保存」：
       · 这张卡换成你写的内容（标一个「已改」）；
       · 接下来两轮，角色会把你写的状态当成「此刻的真实状态」来演 —— 他的动作、台词、情绪都从这个状态出发，
         下一张状态卡也接着你写的往下变，不会突然跳回去。
     好感度数字是游戏里真实累计的值，不能直接改；想让关系变化，改「对你的感觉」和「内心OS」，剧情会顺着走。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const T = (z, e) => Z() ? z : e;
  const ES = s => { try { return esc(s); } catch (_) { return String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]); } };
  const nm = id => { try { const c = ch(id); return c ? (typeof first === "function" ? first(c.n) : c.n) : String(id || ""); } catch (_) { return String(id || ""); } };
  const css = document.createElement("style");
  css.textContent = ".st206 .h .e228{margin-left:auto;font-size:12px;font-weight:600;padding:2px 10px;border-radius:999px;border:1px solid rgba(74,63,143,.35);background:transparent;color:#4a3f8f;cursor:pointer}"
    + ".st206 .h .e228+i{margin-left:10px!important}.st206 .tag228{font-size:11px;font-weight:600;color:#b0572f;margin-left:6px}"
    + ".f228{padding:10px 16px 14px;display:flex;flex-direction:column;gap:8px}.f228 label{display:flex;flex-direction:column;gap:3px;font-size:12.5px;font-weight:600;color:#4a3f8f}"
    + ".f228 textarea{font:inherit;font-size:13.5px;line-height:1.6;color:#1f2230;background:#fff;border:1px solid rgba(40,50,90,.2);border-radius:10px;padding:7px 9px;resize:vertical;min-height:44px}"
    + ".f228 .r{display:flex;gap:8px;justify-content:flex-end}.f228 .r button{font:inherit;font-size:13px;padding:6px 14px;border-radius:999px;border:1px solid rgba(40,50,90,.25);background:#fff;color:#1f2230;cursor:pointer}"
    + ".f228 .r .ok{background:#4a3f8f;color:#fff;border-color:#4a3f8f}.f228 small{font-size:11.5px;opacity:.6;line-height:1.5}";
  document.head.appendChild(css);
  function decorate() {
    try {
      document.querySelectorAll(".st206").forEach(card => {
        const h = card.querySelector(".h"); if (!h || h.querySelector(".e228")) return;
        const th = S.threads && S.threads[curT]; const m = th && th.msgs && th.msgs[+card.getAttribute("data-st206")];
        const b = document.createElement("button"); b.className = "e228"; b.setAttribute("data-e228", "1"); b.textContent = T("✏️ 改", "✏️ Edit");
        const i = h.querySelector("i"); h.insertBefore(b, i || null);
        if (m && m.card206 && m.card206.edited && !h.querySelector(".tag228")) { const s = document.createElement("span"); s.className = "tag228"; s.textContent = T("已改", "edited"); h.insertBefore(s, b); }
      });
    } catch (_) {}
  }
  function openEdit(card) {
    const th = S.threads && S.threads[curT]; const mi = +card.getAttribute("data-st206"); const m = th && th.msgs && th.msgs[mi];
    if (!m || !m.card206) return;
    const c = m.card206, body = card.querySelector(".b"); if (!body) return;
    card.classList.remove("cl");
    const f = document.createElement("div"); f.className = "f228";
    const fld = (k, lab, v, rows) => '<label>' + lab + '<textarea data-k228="' + k + '" rows="' + rows + '">' + ES(v || "") + '</textarea></label>';
    f.innerHTML = '<small>' + T("改成你想要的样子，保存后接下来两轮，" + ES(nm(c.who)) + " 会按这个状态来演。", "Rewrite it the way you want — for the next two turns " + ES(nm(c.who)) + " will act from this state.") + '</small>'
      + fld("outer", T("外在", "Looks"), c.outer, 2) + fld("body", T("身体", "Body"), c.body, 2)
      + fld("feel", T("对你的感觉（好感度数字不能改，写感觉和原因）", "How they feel about you (the number can't be edited)"), c.feel, 2)
      + fld("os", T("内心OS", "Inner voice"), c.os, 3)
      + '<div class="r"><button data-x228="1">' + T("取消", "Cancel") + '</button><button class="ok" data-s228="1">' + T("保存", "Save") + '</button></div>';
    body.style.display = "none"; body.insertAdjacentElement("afterend", f);
    const ta = f.querySelector("textarea"); if (ta) ta.focus();
  }
  function saveEdit(card) {
    const th = S.threads && S.threads[curT]; const mi = +card.getAttribute("data-st206"); const m = th && th.msgs && th.msgs[mi];
    const f = card.querySelector(".f228"); if (!m || !m.card206 || !f) return;
    const v = k => { const x = f.querySelector('[data-k228="' + k + '"]'); return x ? String(x.value || "").trim() : ""; };
    const c = m.card206;
    c.outer = v("outer").slice(0, 300); c.body = v("body").slice(0, 300); c.feel = v("feel").slice(0, 160); c.os = v("os").slice(0, 300); c.edited = 1;
    th.st228 = { who: c.who, outer: c.outer, body: c.body, feel: c.feel, os: c.os, left: 2, at: Date.now() };
    try { save(); } catch (_) {}
    card.remove();
    try { toast(T("改好了。接下来 " + nm(c.who) + " 会按你写的状态来演", "Saved — " + nm(c.who) + " will act from this state")); } catch (_) {}
    try { track && track("edit228", { ok: 1 }); } catch (_) {}
  }
  window.addEventListener("click", e => {
    const t = e.target; if (!t || !t.closest) return;
    const card = t.closest(".st206"); if (!card) return;
    if (t.closest("[data-e228]")) { e.preventDefault(); e.stopImmediatePropagation(); if (!card.querySelector(".f228")) openEdit(card); return; }
    if (t.closest("[data-s228]")) { e.preventDefault(); e.stopImmediatePropagation(); saveEdit(card); return; }
    if (t.closest("[data-x228]")) { e.preventDefault(); e.stopImmediatePropagation(); const f = card.querySelector(".f228"); if (f) f.remove(); const b = card.querySelector(".b"); if (b) b.style.display = ""; return; }
    if (t.closest(".f228")) { e.stopImmediatePropagation(); }
  }, true);
  const inst228 = () => { if (!SAMPLE || typeof SAMPLE.json !== "function" || SAMPLE.__e228) return;
    const J0 = SAMPLE.json;
    SAMPLE.json = function (input, opts) {
      try {
        const th = S.threads && S.threads[curT], st = th && th.st228;
        if (st && st.left > 0 && typeof input === "string" && /"beats"\s*:/.test(input) && input.indexOf("(edit228)") < 0) {
          const who = nm(st.who);
          input += "\n\nPLAYER-SET CHARACTER STATE (edit228) — the player rewrote " + who + "'s current state. Treat it as true right now and let it drive this turn: "
            + who + "'s behaviour, body language, lines and emotional direction must follow from it, and any card206 you write continues from it (it may evolve, but never jump back to the old state)."
            + (st.outer ? "\nLooks: " + st.outer : "") + (st.body ? "\nBody: " + st.body : "") + (st.feel ? "\nFeeling toward the player: " + st.feel : "") + (st.os ? "\nInner thoughts: " + st.os : "");
          st.left--; if (st.left <= 0) delete th.st228;
          try { save(); } catch (_) {}
        }
      } catch (_) {}
      return J0.call(this, input, opts);
    };
    SAMPLE.__e228 = 1;   /* fix234：标记记在模型接口对象上，不记在函数上 —— 记在函数上会被别的包装盖掉，导致每 0.7 秒重复包一层 */ };
  setInterval(inst228, 700); inst228();
  if (window.UI && typeof UI.add === "function") UI.add("edit228", decorate);
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; decorate(); }, 200); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
})();

/* ===== 2026-12-02 自由模式做成「真正的模拟器」第一步（sim229）=====
   老板：去玩 Storvia、Rubii 的模拟器，咱们做的不好，要学人家做真正的模拟器。
   试玩下来，它们和我们差在这几样（我们已有：选身份、顶部时间地点、好感、世界书、回忆录、里程碑）：
     · 玩家自己有一套会变的数值：体力、伤势、金钱、声望……每轮按剧情加减，面板里能看到「-2」这种变化；
     · 每个出场角色都有一张卡：好感、戒备、此刻穿着、内心OS、正在做什么，随剧情变化；
     · 人物羁绊：角色和你之间的信任、交情；
     · 随身行囊：剧情里拿到的东西自动收进去，用掉自动减；
     · 每一轮结尾都给「你打算做什么？」+ 4 个带动作和台词的选项，也可以直接输入；
     · 一排快捷指令：剧情加速、制造暧昧、触发修罗场、到新地点、推进到结局；
     · 面板有更新时，入口上亮一个小红点；第一次进来有一步步的新手导览。
   ⇒ 这一版在自由模式里全部加上：
     1) 输入框上方一排入口：🧍 我的状态 · 👥 局中人物 · 🕸 人物羁绊 · 🎒 随身行囊（有变化亮红点），点开是面板；
     2) AI 每轮在同一次回复里顺带更新这些数值和卡片（不多调一次模型、不多扣钻）；
     3) 每轮最后一张「你打算做什么？」卡：4 个选项一点就发；下面一排快捷指令；
     4) 第一次进自由模式有 5 步新手导览，「…」菜单里能重看。
     作者以后可以在专业版「🎲 模拟器」里自己定义数值（下一步做）；现在先按通用的四项：体力、心情、金钱、声望。 */
(function () {
  "use strict";
  /* fix231：SAMPLE（模型接口）是页面加载后异步才就绪的，加载时检查会直接退出 —— 改成就绪后再挂上（见下面的 setInterval） */
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const T = (a, b) => Z() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const cur = () => { try { const th = S.threads[curT]; return th && th.sim ? th : null; } catch (_) { return null; } };
  const nm = id => { try { const c = ch(id); return c ? (typeof first === "function" ? first(c.n) : c.n) : String(id || ""); } catch (_) { return String(id || ""); } };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const DEF = () => Z()
    ? [{ k: "体力", max: 100, v: 100 }, { k: "心情", max: 100, v: 60 }, { k: "金钱", max: 0, v: 200 }, { k: "声望", max: 100, v: 10 }]
    : [{ k: "Stamina", max: 100, v: 100 }, { k: "Mood", max: 100, v: 60 }, { k: "Money", max: 0, v: 200 }, { k: "Reputation", max: 100, v: 10 }];
  function st(th) {
    if (!th.s229) {
      let tpl = null;
      try { const w = wd(th.sim && th.sim.wid); const s = w && w.pack && w.pack.sim; if (s && Array.isArray(s.stats) && s.stats.length) tpl = s.stats.slice(0, 8).map(x => ({ k: String(x.k || x.name || "").slice(0, 8), max: Number(x.max) || 0, v: Number(x.v != null ? x.v : x.init) || 0 })).filter(x => x.k); } catch (_) {}
      th.s229 = { me: { stats: tpl || DEF(), outfit: "", os: "", now: "" }, chars: {}, rel: {}, bag: {}, upd: {}, choices: null };
    }
    return th.s229;
  }
  function rule(th) {
    const s = st(th), cast = (th.cast || []).slice(0, 8);
    const meLine = s.me.stats.map(x => x.k + "=" + x.v + (x.max ? "/" + x.max : "")).join(", ");
    const chars = cast.map(id => { const c = s.chars[id]; return '"' + id + '" ' + nm(id) + (c ? " (affection " + (c.aff || 0) + ", guard " + (c.guard || 0) + ")" : ""); }).join("; ");
    const bag = Object.keys(s.bag).map(g => g + ": " + Object.keys(s.bag[g]).map(n => n + "×" + (s.bag[g][n].n || 1)).join(", ")).join(" | ") || "(empty)";
    return "\n\nSIMULATOR STATE (sim229) — this free-mode session is a life simulator with visible numbers. Current player stats: " + meLine + ". Characters: " + chars + ". Player's bag: " + bag + "."
      + "\nAdd ONE more top-level key to the same JSON: \"sim229\":{"
      + "\"me\":{\"d\":{\"<stat name>\":<integer change this turn, e.g. -2>},\"outfit\":\"what the player is wearing now (short)\",\"now\":\"what the player is doing now (short)\"},"
      + "\"chars\":{\"<cast id>\":{\"aff\":<affection toward the player 0-100>,\"guard\":<wariness 0-100>,\"outfit\":\"...\",\"os\":\"their inner thought, first person, one line\",\"now\":\"what they are doing now\"}},"
      + "\"rel\":[{\"to\":\"<cast id>\",\"trust\":<0-100 how much they trust the player>,\"bond\":<0-100 closeness>}],"
      + "\"bag\":{\"add\":[{\"g\":\"group\",\"n\":\"item name\",\"c\":1,\"d\":\"short description\"}],\"use\":[{\"n\":\"item name\",\"c\":1}]},"
      + "\"q\":\"one short question to the player, e.g. 你打算怎么做？\",\"opts\":[\"(an action) “a line the player could say”\", \"...\", \"...\", \"...\"]}"
      + "\nRules: only include characters who appeared this turn in chars/rel. Stat changes must follow what actually happened (running costs stamina, buying costs money, being praised raises reputation); most turns change 0–2 stats by small amounts. Items only enter the bag when the player actually gets them in the story. opts: exactly 4 different moves the PLAYER could make next (one safe, one bold, one emotional, one that changes the scene), each an action in parentheses plus a short line, in the story's language. Never write the player's choice for them in the beats.";
  }
  function apply(th, x) {
    if (!x || typeof x !== "object") return;
    const s = st(th), up = s.upd;
    try {
      if (x.me && typeof x.me === "object") {
        const d = x.me.d || {}; let ch0 = false;
        s.me.stats.forEach(o => { const v = Number(d[o.k]); if (isFinite(v) && v) { o.v = o.max ? clamp(o.v + Math.round(v), 0, o.max) : Math.max(0, o.v + Math.round(v)); o.last = Math.round(v); ch0 = true; } else delete o.last; });
        if (x.me.outfit) s.me.outfit = String(x.me.outfit).slice(0, 120);
        if (x.me.now) s.me.now = String(x.me.now).slice(0, 120);
        if (ch0) up.me = 1;
      }
      if (x.chars && typeof x.chars === "object") Object.keys(x.chars).forEach(id => {
        if (!(th.cast || []).includes(id)) return;
        const c = x.chars[id] || {}, o = s.chars[id] || (s.chars[id] = { aff: Number(c.aff) || 30, guard: Number(c.guard) || 40 });
        ["aff", "guard"].forEach(k => { const v = Number(c[k]); if (isFinite(v)) { o["d_" + k] = Math.round(v) - (o[k] || 0); o[k] = clamp(Math.round(v), 0, 100); } });
        ["outfit", "os", "now"].forEach(k => { if (c[k]) o[k] = String(c[k]).slice(0, 160); });
        up.chars = 1;
      });
      if (Array.isArray(x.rel)) x.rel.slice(0, 8).forEach(r => {
        if (!r || !(th.cast || []).includes(r.to)) return;
        const o = s.rel[r.to] || (s.rel[r.to] = {});
        ["trust", "bond"].forEach(k => { const v = Number(r[k]); if (isFinite(v)) o[k] = clamp(Math.round(v), 0, 100); });
        up.rel = 1;
      });
      if (x.bag && typeof x.bag === "object") {
        (Array.isArray(x.bag.add) ? x.bag.add : []).slice(0, 5).forEach(i => { if (!i || !i.n) return; const g = String(i.g || T("杂物", "Misc")).slice(0, 12), n = String(i.n).slice(0, 20); const G = s.bag[g] || (s.bag[g] = {}); const o = G[n] || (G[n] = { n: 0, d: "" }); o.n += Math.max(1, Number(i.c) || 1); if (i.d) o.d = String(i.d).slice(0, 80); up.bag = 1; });
        (Array.isArray(x.bag.use) ? x.bag.use : []).slice(0, 5).forEach(i => { if (!i || !i.n) return; Object.keys(s.bag).forEach(g => { const o = s.bag[g][i.n]; if (o) { o.n -= Math.max(1, Number(i.c) || 1); if (o.n <= 0) delete s.bag[g][i.n]; if (!Object.keys(s.bag[g]).length) delete s.bag[g]; up.bag = 1; } }); });
      }
      if (Array.isArray(x.opts) && x.opts.length) s.choices = { q: String(x.q || "").slice(0, 60), opts: x.opts.slice(0, 4).map(o => String(o || "").slice(0, 90)).filter(Boolean), at: th.msgs.length };
    } catch (_) {}
  }
  const inst229 = () => { if (!SAMPLE || typeof SAMPLE.json !== "function" || SAMPLE.__s229) return;
  const J0 = SAMPLE.json;
  SAMPLE.json = async function (input, opts) {
    const th = cur();
    let on = false;
    try {
      if (th && typeof input === "string" && /"beats"\s*:/.test(input) && input.indexOf("(sim229)") < 0) {
        input += rule(th); on = true;
        opts = Object.assign({}, opts || {}); opts.maxTokens = Math.max(Number(opts.maxTokens) || 0, 3800);
      }
    } catch (_) { on = false; }
    const r = await J0.call(this, input, opts);
    try { if (on && r && r.sim229) { apply(th, r.sim229); try { save(); } catch (_) {} setTimeout(paint, 400); } } catch (_) {}
    return r;
  };
  SAMPLE.__s229 = 1;   /* fix234：标记记在模型接口对象上，不记在函数上 —— 记在函数上会被别的包装盖掉，导致每 0.7 秒重复包一层 */ };
  setInterval(inst229, 700); inst229();
  const css = document.createElement("style");
  css.textContent = ".s229bar{display:flex;gap:6px;overflow-x:auto;padding:4px 12px 6px;scrollbar-width:none}.s229bar::-webkit-scrollbar{display:none}"
    + ".s229bar button{flex:none;position:relative;font:inherit;font-size:12.5px;padding:6px 11px;border-radius:999px;border:1px solid var(--line,rgba(255,255,255,.14));background:rgba(20,16,28,.72);color:inherit;cursor:pointer;backdrop-filter:blur(8px)}"
    + ".s229bar button i{position:absolute;top:1px;right:3px;width:7px;height:7px;border-radius:50%;background:#ff5d73}"
    + ".s229p h3{margin:0 0 10px}.s229p .sec{margin:12px 0 4px;font-size:12px;opacity:.6;font-weight:600}.s229p .bar{display:flex;align-items:center;gap:8px;margin:6px 0;font-size:13.5px}"
    + ".s229p .bar b{width:56px;flex:none}.s229p .bar .tr{flex:1;height:8px;border-radius:5px;background:rgba(255,255,255,.1);overflow:hidden}.s229p .bar .tr span{display:block;height:100%;background:linear-gradient(90deg,#f0b77e,#ec78a0)}"
    + ".s229p .bar em{font-style:normal;font-variant-numeric:tabular-nums;min-width:70px;text-align:right;font-size:12.5px}.s229p .dn{color:#ff7b8b}.s229p .uq{color:#7be0a6}"
    + ".s229p .kv{font-size:13px;line-height:1.65;margin:3px 0}.s229p .kv b{opacity:.65;font-weight:600;margin-right:4px}.s229p .card{padding:12px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid var(--line,rgba(255,255,255,.1));margin:8px 0}"
    + ".s229p .card h4{margin:0 0 6px;font-size:14.5px}.s229p .empty{opacity:.6;font-size:13px;padding:10px 0}.s229p .it{display:flex;gap:8px;font-size:13px;padding:6px 0;border-bottom:1px solid var(--line,rgba(255,255,255,.08))}.s229p .it b{flex:none}.s229p .it small{opacity:.65}"
    + ".s229c{margin:10px 12px 14px;padding:14px;border-radius:16px;background:rgba(120,80,190,.18);border:1px solid rgba(190,150,255,.28);backdrop-filter:blur(10px)}"
    + ".s229c .q{font-weight:700;font-size:14px;margin-bottom:10px}.s229c .o{display:block;width:100%;text-align:left;font:inherit;font-size:13.5px;line-height:1.55;padding:9px 12px;margin:0 0 8px;border-radius:12px;border:1px solid rgba(190,150,255,.3);background:rgba(120,80,190,.22);color:inherit;cursor:pointer}"
    + ".s229c .tip{font-size:12px;opacity:.6;margin:2px 0 8px}.s229c .cmd{display:flex;flex-wrap:wrap;gap:6px}.s229c .cmd button{font:inherit;font-size:12px;padding:5px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.18);background:transparent;color:inherit;cursor:pointer}"
    + ".s229g{position:fixed;inset:0;z-index:9500;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;padding:16px}.s229g .bx{max-width:420px;width:100%;margin-bottom:90px;padding:18px;border-radius:18px;background:#1b1626;border:1px solid rgba(190,150,255,.35);color:#fff}"
    + ".s229g .bx b{display:block;font-size:16px;margin-bottom:6px}.s229g .bx p{margin:0 0 14px;font-size:13.5px;line-height:1.65;opacity:.9}.s229g .r{display:flex;justify-content:space-between;align-items:center}.s229g .r small{opacity:.55}.s229g .r button{font:inherit;padding:7px 16px;border-radius:999px;border:0;background:#8b5cf6;color:#fff;cursor:pointer}.s229g .r .sk{background:transparent;color:#bbb}";
  document.head.appendChild(css);
  const TABS = () => [["me", T("🧍 我的状态", "🧍 Me")], ["chars", T("👥 局中人物", "👥 People")], ["rel", T("🕸 人物羁绊", "🕸 Bonds")], ["bag", T("🎒 随身行囊", "🎒 Bag")]];
  function paint() {
    try {
      const th = cur(), comp = document.querySelector("#s-chat .composer");
      document.querySelectorAll(".s229bar").forEach(b => { if (!th || !comp || !comp.contains(b)) b.remove(); });
      if (!th || !comp) return;
      const s = st(th);
      let bar = comp.querySelector(".s229bar");
      if (!bar) { bar = document.createElement("div"); bar.className = "s229bar"; comp.insertBefore(bar, comp.firstChild); }
      const html = TABS().map(([k, t]) => '<button data-s229="' + k + '">' + t + (s.upd[k] ? "<i></i>" : "") + "</button>").join("");
      if (bar.innerHTML !== html) bar.innerHTML = html;
      const box = document.getElementById("msgs");
      const old = box && box.querySelector(".s229c");
      const c = s.choices;
      const busyNow = (typeof busy !== "undefined" && busy);
      if (!box || !c || !c.opts || !c.opts.length || th.msgs.length - c.at > 12 || busyNow || (th.msgs.length && th.msgs[th.msgs.length - 1].who === "me")) { if (old) old.remove(); return; }
      const key = c.at + "|" + c.opts.join("|");
      if (old && old.dataset.k === key) return;
      if (old) old.remove();
      const d = document.createElement("div"); d.className = "s229c"; d.dataset.k = key;
      const CMD = Z() ? [["剧情加速", "（剧情加速：跳过平淡的部分，直接推进到下一个关键事件）"], ["制造暧昧", "（制造一个暧昧的契机，让我和在场的人之间多一点心跳）"], ["触发修罗场", "（触发修罗场：让几个在意我的人同时出现、互相较劲）"], ["到新地点", "（换一个新的地点，开启新的场景）"], ["推进到结局", "（把故事推向这一段的结局）"]]
        : [["Speed up", "(Skip the slow part and jump to the next key event)"], ["Spark romance", "(Create a charged, flirty moment)"], ["Love triangle", "(Have the people who care about me clash in the same scene)"], ["New place", "(Move to a new location and open a new scene)"], ["Push to ending", "(Push this arc toward its ending)"]];
      d.innerHTML = '<div class="q">' + E(c.q || T("你打算怎么做？", "What do you do?")) + "</div>" + c.opts.map((o, i) => '<button class="o" data-s229o="' + E(o) + '">' + (i + 1) + ". " + E(o) + "</button>").join("")
        + '<div class="tip">' + T("也可以直接在下面输入你想做的事", "Or type anything you want to do") + '</div><div class="cmd">' + CMD.map(x => '<button data-s229d="' + E(x[1]) + '">' + E(x[0]) + "</button>").join("") + "</div>";
      box.appendChild(d);
    } catch (_) {}
  }
  function bars(list) {
    return list.map(o => { const pct = o.max ? Math.round(o.v / o.max * 100) : 100; const dl = o.last ? '<span class="' + (o.last < 0 ? "dn" : "uq") + '"> (' + (o.last > 0 ? "+" : "") + o.last + ")</span>" : ""; return '<div class="bar"><b>' + E(o.k) + '</b><div class="tr"><span style="width:' + clamp(pct, 0, 100) + '%"></span></div><em>' + o.v + (o.max ? "/" + o.max : "") + dl + "</em></div>"; }).join("");
  }
  function panel(k) {
    const th = cur(); if (!th) return; const s = st(th); delete s.upd[k]; try { save(); } catch (_) {}
    let h = '<div class="s229p">';
    const hud = th.status || {};
    if (k === "me") {
      let who = ""; try { who = (th.persona && th.persona.name) || (typeof me === "function" ? me() : "") || T("你", "You"); } catch (_) { who = T("你", "You"); }
      h += "<h3>🧍 " + E(who) + "</h3>" + '<div class="kv"><b>' + T("第", "Day ") + (th.sim.day || 1) + T(" 天", "") + "</b>" + E([hud.time, hud.place].filter(Boolean).join(" · ")) + "</div>"
        + '<div class="sec">' + T("数值", "Stats") + "</div>" + bars(s.me.stats)
        + '<div class="sec">' + T("实时状态", "Right now") + "</div>"
        + (s.me.outfit ? '<div class="kv"><b>' + T("服装", "Wearing") + "</b>" + E(s.me.outfit) + "</div>" : "")
        + (s.me.now ? '<div class="kv"><b>' + T("当前状态", "Doing") + "</b>" + E(s.me.now) + "</div>" : "")
        + (!s.me.outfit && !s.me.now ? '<div class="empty">' + T("聊一轮之后，这里会显示你此刻的样子。", "After a turn, your current state shows here.") + "</div>" : "");
    } else if (k === "chars") {
      const ids = (th.cast || []).filter(id => s.chars[id]);
      h += "<h3>👥 " + T("局中人物", "People") + "</h3>" + (ids.length ? ids.map(id => { const c = s.chars[id], mood = (hud.mood || {})[id];
        return '<div class="card"><h4>' + E(nm(id)) + (mood ? ' <small style="opacity:.6;font-weight:400">· ' + E(mood) + "</small>" : "") + "</h4>"
          + bars([{ k: T("好感", "Affection"), v: c.aff || 0, max: 100, last: c.d_aff || 0 }, { k: T("戒备", "Wariness"), v: c.guard || 0, max: 100, last: c.d_guard || 0 }])
          + (c.outfit ? '<div class="kv"><b>' + T("服装", "Wearing") + "</b>" + E(c.outfit) + "</div>" : "") + (c.now ? '<div class="kv"><b>' + T("当前状态", "Doing") + "</b>" + E(c.now) + "</div>" : "") + (c.os ? '<div class="kv"><b>' + T("内心OS", "Thinking") + "</b><i>" + E(c.os) + "</i></div>" : "") + "</div>"; }).join("")
        : '<div class="empty">' + T("角色出场后，这里会显示他们的好感、戒备、穿着和内心OS。", "Characters show up here once they appear.") + "</div>");
    } else if (k === "rel") {
      const ids = Object.keys(s.rel);
      h += "<h3>🕸 " + T("人物羁绊", "Bonds") + "</h3>" + (ids.length ? ids.map(id => { const r = s.rel[id];
        return '<div class="card"><h4>' + E(nm(id)) + " → " + T("你", "you") + "</h4>" + bars([{ k: T("信任", "Trust"), v: r.trust || 0, max: 100 }, { k: T("交情", "Bond"), v: r.bond || 0, max: 100 }]) + "</div>"; }).join("")
        : '<div class="empty">' + T("和人有了来往之后，这里会显示他们对你的信任和交情。", "Bonds appear once you interact with people.") + "</div>");
    } else if (k === "bag") {
      const gs = Object.keys(s.bag);
      h += "<h3>🎒 " + T("随身行囊", "Bag") + "</h3>" + (gs.length ? gs.map(g => '<div class="sec">' + E(g) + "</div>" + Object.keys(s.bag[g]).map(n => { const o = s.bag[g][n]; return '<div class="it"><b>' + E(n) + " ×" + o.n + "</b><small>" + E(o.d || "") + "</small></div>"; }).join("")).join("")
        : '<div class="empty">' + T("剧情里拿到的东西都会自动收在这里，用掉会自动减少。", "Things you get in the story are kept here automatically.") + "</div>");
    }
    h += "</div>";
    try { sheet(h); } catch (_) {}
    paint();
  }
  const GUIDE = () => [
    [T("这是模拟器模式", "This is simulator mode"), T("没有固定剧本：你说什么、做什么，世界就怎么变。顶部是第几天、时间和地点。", "No fixed script — the world reacts to whatever you say or do. The top shows the day, time and place.")],
    [T("🧍 我的状态", "🧍 Me"), T("体力、心情、金钱、声望会随剧情变化，变化会标出「-2」「+5」。输入框上方这排入口亮红点，就是有新变化。", "Your stats change with the story. A red dot means something changed.")],
    [T("👥 局中人物 · 🕸 人物羁绊", "👥 People · 🕸 Bonds"), T("每个出场的人都有好感、戒备、穿着和内心OS；羁绊里看他们对你的信任和交情。", "Everyone who appears has affection, wariness, outfit and inner thoughts; Bonds show trust and closeness.")],
    [T("🎒 随身行囊", "🎒 Bag"), T("剧情里拿到的东西自动收进来，用掉自动减少。", "Things you get are stored automatically and used up as you go.")],
    [T("选项和快捷指令", "Choices and shortcuts"), T("每一轮最后有 4 个选项，一点就发；也可以直接输入。下面一排「剧情加速 / 制造暧昧 / 触发修罗场 / 到新地点 / 推进到结局」随时可用。「…」菜单里能重看这份导览。", "Each turn ends with 4 choices, or type your own. Shortcuts below are always there. Reopen this guide from the … menu.")]
  ];
  function guide(i) {
    document.querySelectorAll(".s229g").forEach(x => x.remove());
    const G = GUIDE(); if (i >= G.length) { try { localStorage.setItem("miru_s229g", "1"); } catch (_) {} return; }
    const d = document.createElement("div"); d.className = "s229g";
    d.innerHTML = '<div class="bx"><b>' + E(G[i][0]) + "</b><p>" + E(G[i][1]) + '</p><div class="r"><button class="sk" data-s229gx="1">' + T("跳过", "Skip") + "</button><small>" + (i + 1) + " / " + G.length + '</small><button data-s229gn="' + (i + 1) + '">' + (i + 1 < G.length ? T("下一步", "Next") : T("开始玩", "Start")) + "</button></div></div>";
    document.body.appendChild(d);
  }
  try {
    if (window.SHEET && typeof SHEET.add === "function") SHEET.add("menu", "sim229", "top", function () {
      return cur() ? '<button class="opt" data-s229g0="1"><span class="ic">🧭</span><span class="grow"><b>' + T("模拟器新手导览", "Simulator guide") + "</b><span>" + T("状态、人物、羁绊、行囊、选项怎么用", "How stats, people, bonds, bag and choices work") + "</span></span></button>" : "";
    });
  } catch (_) {}
  window.addEventListener("click", e => {
    const t = e.target; if (!t || !t.closest) return;
    let x;
    if ((x = t.closest("[data-s229]"))) { e.preventDefault(); e.stopPropagation(); panel(x.getAttribute("data-s229")); return; }
    if ((x = t.closest("[data-s229o]"))) { e.preventDefault(); e.stopPropagation(); const v = x.getAttribute("data-s229o"); const c = x.closest(".s229c"); if (c) c.remove(); try { doSend(v); } catch (_) {} return; }
    if ((x = t.closest("[data-s229d]"))) { e.preventDefault(); e.stopPropagation(); const v = x.getAttribute("data-s229d"); const c = x.closest(".s229c"); if (c) c.remove(); try { doSend(v, "dir"); } catch (_) { try { doSend(v); } catch (__) {} } return; }
    if ((x = t.closest("[data-s229gn]"))) { e.preventDefault(); e.stopPropagation(); guide(+x.getAttribute("data-s229gn")); return; }
    if (t.closest("[data-s229gx]")) { e.preventDefault(); e.stopPropagation(); guide(99); return; }
    if (t.closest("[data-s229g0]")) { e.preventDefault(); e.stopPropagation(); try { closeSheet(); } catch (_) {} guide(0); return; }
  }, true);
  let lastT = null;
  function tick() {
    paint();
    const th = cur();
    if (th && th.id !== lastT) { lastT = th.id; let seen = false; try { seen = localStorage.getItem("miru_s229g") === "1"; } catch (_) {} if (!seen) setTimeout(() => { if (cur()) guide(0); }, 1200); }
    if (!th) lastT = null;
  }
  if (window.UI && typeof UI.add === "function") UI.add("sim229", tick);
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; tick(); }, 350); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
  setInterval(paint, 1500);   /* 这一轮朗读 / 出字结束后（不一定有页面变化）也能把选项卡挂上 */
  window.SIM229 = { st, apply, panel, guide };
})();

/* ===== 2026-12-02 聊天顶部的状态行可以收起来（hud238）=====
   老板截图：自由模式顶部一连四行（关系 / 模型 / 回合、五项情绪值、「第 1 天 · 正午 · 认养厅 状态」、时间地点和每个人的心情），太占地方。
   ⇒ 默认收起，只留标题那一行；标题右边加一个「▾ 状态」按钮，点一下展开这四行，再点收起。记住你上次的选择。 */
(function () {
  "use strict";
  const K = "miru_hud238";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const open = () => { try { return localStorage.getItem(K) === "open"; } catch (_) { return false; } };
  const css = document.createElement("style");
  css.textContent = "#s-chat.hud238c .chead>.row:nth-child(2),#s-chat.hud238c .chead>.dimrow,#s-chat.hud238c>.sim190hud,#s-chat.hud238c>.status{display:none!important}"
    + ".hud238b{flex:none;margin-left:6px;font:inherit;font-size:12px;padding:4px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.18);background:rgba(20,16,28,.6);color:inherit;cursor:pointer;white-space:nowrap}";
  document.head.appendChild(css);
  function paint() {
    try {
      const sc = document.getElementById("s-chat"); if (!sc) return;
      const on = open();
      sc.classList.toggle("hud238c", !on);
      const row = sc.querySelector(".chead > .row"); if (!row) return;
      let b = row.querySelector(".hud238b");
      if (!b) { b = document.createElement("button"); b.className = "hud238b"; b.setAttribute("data-hud238", "1"); const g = row.querySelector(".grow"); if (g) g.insertAdjacentElement("afterend", b); else row.appendChild(b); }
      const t = on ? (Z() ? "▴ 收起" : "▴ Hide") : (Z() ? "▾ 状态" : "▾ Status");
      if (b.textContent !== t) b.textContent = t;
    } catch (_) {}
  }
  window.addEventListener("click", e => {
    if (!e.target.closest || !e.target.closest("[data-hud238]")) return;
    e.preventDefault(); e.stopPropagation();
    try { localStorage.setItem(K, open() ? "closed" : "open"); } catch (_) {}
    paint();
  }, true);
  if (window.UI && typeof UI.add === "function") UI.add("hud238", paint);
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; paint(); }, 250); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
  paint();
})();

/* ===== 2026-12-02 模拟器工坊（sim240）=====
   老板：模拟器功能非常重要，作者可以自己创作；在发布作品这部分单独拆出来；最终效果至少比 Storvia、Rubii 丰富。
   参考 Storvia「深度创作」的完整字段（核心设定、拓展设定、世界状态、时间节奏、推进选项、快捷指令、玩家属性、道具、角色属性、关系、预设角色、开场）
   和 RPG Maker 的「事件编辑器」（条件 → 结果），做成一个独立的创作入口：
   ⇒ 创作页「🎲 模拟器工坊」：七个页签
     ① 介绍：名称、简介、封面、标签、可见性
     ② 世界：核心设定、拓展设定（常驻 / 关键词触发，可单条开关）、世界状态（时间 / 日期 / 地点 / 地区 / 天气 + 初始值）、时间节奏、每日随机事件
     ③ 玩家：属性分组（数值 / 文字，范围、初始值）、开局物品（分组、数量、说明）
     ④ 角色：预设角色（人设只给 AI 看、介绍给玩家看、立即出场、头像）、角色属性模板、关系字段
     ⑤ 事件：条件（数值、好感、地点、时间、物品、回合、关键词，可多条同时满足）→ 结果（一段必发生的剧情、数值加减、获得物品、换一张画面），一次性或可重复
     ⑥ 开场：开场白、开局建档表单（名字 + 作者自定义字段：选择题 / 填空，填空可留空让 AI 写）、推进选项、快捷指令
     ⑦ 发布：检查清单 → 公开 / 仅自己可见发布、▶ 真机试玩
   运行时（玩家这一侧）：
     · 打开模拟器作品直接进模拟器介绍页 →「开始游戏」→ 建档表单 → 进入；
     · 顶部世界状态、数值面板、人物卡（含作者定义的角色属性、内心OS）、羁绊（作者定义的关系字段）、行囊（开局物品）；
     · 事件引擎：每轮发送前按作者的条件判断，满足就把那段剧情交给 AI 这一轮必须演出来，并立即结算数值 / 物品 / 画面；
     · 角色独立记忆：每个角色只知道自己在场看到、或被告知的事（只告诉 A 的秘密，B 不会知道）；
     · 存档 / 读档：「…」菜单里存档会连同数值、关系、物品、记忆一起存；读档开出一条平行线，不覆盖原来的进度。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const T = (a, b) => Z() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const J = s => { try { return JSON.parse(s); } catch (_) { return null; } };
  const uid = () => "sm" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const nm = id => { try { const c = ch(id); return c ? (typeof first === "function" ? first(c.n) : c.n) : String(id || ""); } catch (_) { return String(id || ""); } };
  const toastS = m => { try { toast(m); } catch (_) {} };

  /* ================= 数据 ================= */
  const DB = () => { S.ss240 = S.ss240 || { projects: [] }; return S.ss240; };
  const blank = () => ({
    id: uid(), title: "", intro: "", cover: "", tags: [], priv: true,
    core: "", lore: [], world: { time: true, date: false, place: true, region: false, weather: true, initTime: "", initPlace: "" }, rhythm: "", daily: [],
    pgroups: [{ name: T("基础", "Basics"), attrs: [{ name: T("体力", "Stamina"), type: "num", min: 0, max: 100, init: 100 }, { name: T("金钱", "Money"), type: "num", min: 0, max: 0, init: 100 }] }],
    items: [], chars: [], cattrs: [{ name: T("好感", "Affection"), type: "num", min: 0, max: 100, init: 30 }, { name: T("戒备", "Wariness"), type: "num", min: 0, max: 100, init: 40 }],
    rels: [{ name: T("信任", "Trust"), type: "num", min: 0, max: 100 }, { name: T("交情", "Bond"), type: "num", min: 0, max: 100 }],
    triggers: [], opening: "", profile: { on: true, fields: [{ name: T("身份", "Role"), kind: "text", options: "", hint: T("例如：转学生", "e.g. new student") }, { name: T("外貌", "Looks"), kind: "text", options: "", hint: T("留空让 AI 来写", "Leave empty for AI") }] },
    opts: [], cmds: [], cloudId: "", updated: Date.now()
  });
  const getP = id => (DB().projects || []).find(p => p.id === id);
  let CUR = null, TAB = "intro", KIND = "sim";
  function setPath(o, path, v) { const ks = path.split("."); let x = o; for (let i = 0; i < ks.length - 1; i++) { const k = /^\d+$/.test(ks[i]) ? +ks[i] : ks[i]; if (x[k] == null) x[k] = {}; x = x[k]; } const last = /^\d+$/.test(ks[ks.length - 1]) ? +ks[ks.length - 1] : ks[ks.length - 1]; x[last] = v; }
  function getPath(o, path) { return path.split(".").reduce((x, k) => x == null ? x : x[/^\d+$/.test(k) ? +k : k], o); }
  let svT = 0; const persist = () => { const p = getP(CUR); if (p) p.updated = Date.now(); clearTimeout(svT); svT = setTimeout(() => { try { save(); } catch (_) {} }, 400); };

  /* ================= 编辑器界面 ================= */
  const css = document.createElement("style");
  css.textContent = "#ss240{position:absolute;inset:0;z-index:80;overflow:hidden;background:#0f0c16;color:#f2eef8;display:flex;flex-direction:column;font-size:14px}"
    + "#ss240 .hd{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid rgba(255,255,255,.08)}#ss240 .hd b{font-size:16px;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"
    + "#ss240 .tabs{display:flex;gap:4px;overflow-x:auto;padding:8px 10px;border-bottom:1px solid rgba(255,255,255,.08);scrollbar-width:none}#ss240 .tabs button{flex:none;font:inherit;font-size:13px;padding:7px 12px;border-radius:999px;border:0;background:transparent;color:#bdb3cc;cursor:pointer}#ss240 .tabs .on{background:#8b5cf6;color:#fff}"
    + "#ss240 .bd{flex:1;overflow-y:auto;padding:14px 14px 90px;max-width:760px;width:100%;margin:0 auto;box-sizing:border-box}"
    + "#ss240 h3{margin:18px 0 6px;font-size:15px}#ss240 h3:first-child{margin-top:4px}#ss240 .tip{font-size:12.5px;opacity:.62;line-height:1.6;margin:0 0 8px}"
    + "#ss240 label.f{display:block;margin:10px 0}#ss240 label.f>span{display:block;font-size:12.5px;opacity:.75;margin-bottom:4px}"
    + "#ss240 input[type=text],#ss240 input[type=number],#ss240 textarea,#ss240 select{width:100%;box-sizing:border-box;font:inherit;font-size:14px;color:#f2eef8;background:#1b1626;border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:9px 11px}"
    + "#ss240 textarea{resize:vertical;line-height:1.6}#ss240 .box{padding:12px;border-radius:14px;background:#17121f;border:1px solid rgba(255,255,255,.08);margin:10px 0;display:grid;gap:8px}"
    + "#ss240 .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}#ss240 .row>*{flex:1 1 120px;min-width:0}#ss240 .row>.n{flex:0 0 80px}"
    + "#ss240 .b{font:inherit;font-size:13px;padding:8px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.18);background:transparent;color:inherit;cursor:pointer;flex:none}#ss240 .b.p{background:#8b5cf6;border-color:#8b5cf6;color:#fff}#ss240 .b.d{color:#ff8a9a;border-color:rgba(255,138,154,.4)}#ss240 .b.sm{padding:5px 10px;font-size:12px}"
    + "#ss240 .chk{display:inline-flex;gap:6px;align-items:center;font-size:13px;margin-right:12px;cursor:pointer}#ss240 .tags{display:flex;flex-wrap:wrap;gap:6px}#ss240 .tags button{font:inherit;font-size:12.5px;padding:5px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.16);background:transparent;color:inherit;cursor:pointer}#ss240 .tags .on{background:rgba(139,92,246,.35);border-color:#8b5cf6}"
    + "#ss240 .cov{flex:0 0 auto!important;width:120px;height:160px;border-radius:12px;background:#1b1626 center/cover no-repeat;border:1px dashed rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:12px;opacity:.85;cursor:pointer}"
    + "#ss240 .qa li{margin:4px 0;font-size:13.5px}#ss240 .qa .bad{color:#ff8a9a}#ss240 .qa .ok{color:#7be0a6}#ss240 .qa .warn{color:#f0c674}#ss240 .ft{position:absolute;left:0;right:0;bottom:0;padding:10px 14px;background:#0f0c16;border-top:1px solid rgba(255,255,255,.08);display:flex;gap:8px;justify-content:flex-end}"
    + "#ss240 .list .it{display:flex;gap:10px;align-items:center;padding:12px;border-radius:14px;background:#17121f;margin:8px 0;cursor:pointer}#ss240 .list .it b{display:block}#ss240 .list .it small{opacity:.6}";
  document.head.appendChild(css);
  /* 2026-12-02 老板：这些标签很不美国 → 换成美区发现页同一套英文标签（值存英文，和发现页分类、搜索一致；中文界面显示中文名） */
  const TAGS = [["Simulator", "模拟器"], ["Romance", "恋爱"], ["Romantasy", "奇幻恋爱"], ["Dark Romance", "暗黑恋爱"], ["Mafia", "黑帮"], ["Billionaire", "亿万富豪"], ["Vampires", "吸血鬼"], ["Werewolves", "狼人"], ["Fae", "精灵"], ["Dragons", "巨龙"], ["Royal Court", "王室"], ["Campus", "校园"], ["Hockey", "冰球"], ["Celebrity", "明星"], ["Workplace", "职场"], ["Enemies to Lovers", "宿敌变恋人"], ["Second Chance", "破镜重圆"], ["Fake Dating", "假戏真做"], ["Arranged Marriage", "联姻"], ["Slow Burn", "慢热"], ["Forbidden", "禁忌之恋"], ["Love Triangle", "三角恋"], ["Reverse Harem", "逆后宫"], ["Bodyguard", "保镖"], ["Possessive", "占有欲"], ["Revenge", "复仇"], ["Hidden Identity", "隐藏身份"], ["Romantic Suspense", "悬疑恋爱"], ["Survival", "生存"], ["Apocalypse", "末日"], ["Sci-Fi", "科幻"], ["Life Sim", "人生模拟"], ["MM Romance", "男男"], ["WLW", "女女"]];
  const TABS = () => { const P0 = getP(CUR); if (P0 && P0.kind === "game") return [["intro", T("介绍", "Intro")], ["set", T("设定", "Setup")], ["open", T("开场", "Opening")], ["look", T("美化", "Style")], ["pub", T("发布", "Publish")]]; return TABS0(); };
  /* 2026-12-05 老板：模拟器也要能像剧本创作那样加背景音乐 —— 和剧本用同一个曲库（BGM100），玩家进入游戏后自动循环播放，右上角 🎵 可以关 */
  const bgmHTML = P => { let L = []; try { L = typeof BGM100 !== "undefined" ? BGM100 : []; } catch (_) {} return '<h3>🎵 ' + T("背景音乐", "Background music") + '</h3><p class="tip">' + T("玩家进入后自动循环播放，右上角 🎵 可以关掉。和剧本创作用的是同一个曲库。", "Loops while playing; players can mute it with 🎵. Same library as the script studio.") + '</p><div class="row" style="gap:8px;align-items:center;margin-bottom:14px"><select data-k="bgm" style="flex:1;min-width:0"><option value="">' + T("不放音乐", "No music") + "</option>" + L.map(m => '<option value="' + E(m.id) + '"' + (P.bgm === m.id ? " selected" : "") + ">" + E(T(m.zh, m.en)) + "</option>").join("") + '</select><button class="b sm" data-ssbgmt="1">▶ ' + T("试听", "Preview") + "</button></div>"; };
  const TABS0 = () => [["intro", T("① 介绍", "① Intro")], ["world", T("② 世界", "② World")], ["player", T("③ 玩家", "③ Player")], ["chars", T("④ 角色", "④ Characters")], ["events", T("⑤ 事件", "⑤ Events")], ["open", T("⑥ 开场", "⑥ Opening")], ["game", T("⑦ 🖼 美化", "⑦ 🖼 Style")], ["pub", T("⑧ 发布", "⑧ Publish")]];
  const inp = (k, v, ph, type) => '<input type="' + (type || "text") + '" data-k="' + k + '" value="' + E(v == null ? "" : v) + '" placeholder="' + E(ph || "") + '">';
  const ta = (k, v, ph, rows) => '<textarea data-k="' + k + '" rows="' + (rows || 3) + '" placeholder="' + E(ph || "") + '">' + E(v || "") + "</textarea>";
  const chk = (k, v, label) => '<label class="chk"><input type="checkbox" data-k="' + k + '"' + (v ? " checked" : "") + ">" + E(label) + "</label>";
  const sel = (k, v, opts) => '<select data-k="' + k + '">' + opts.map(([a, b]) => '<option value="' + a + '"' + (v === a ? " selected" : "") + ">" + E(b) + "</option>").join("") + "</select>";
  const F = (label, html) => '<label class="f"><span>' + E(label) + "</span>" + html + "</label>";
  const del = path => '<button class="b d sm" data-del="' + path + '">' + T("删除", "Delete") + "</button>";
  const add = (path, label) => '<button class="b sm" data-add="' + path + '">＋ ' + E(label) + "</button>";
  const NUMTXT = () => [["num", T("数值", "Number")], ["text", T("文字", "Text")]];
  function attrRow(path, a, withInit) {
    return '<div class="box"><div class="row">' + inp(path + ".name", a.name, T("名称，例如：修为", "Name, e.g. Cultivation")) + sel(path + ".type", a.type || "num", NUMTXT()) + del(path) + "</div>"
      + (a.type === "text" ? (withInit ? '<div class="row">' + inp(path + ".init", a.init, T("初始值（选填）", "Initial value")) + "</div>" : "")
        : '<div class="row"><span style="flex:0 0 auto;font-size:12px;opacity:.6">' + T("范围", "Range") + '</span><input class="n" type="number" data-k="' + path + '.min" value="' + E(a.min == null ? 0 : a.min) + '"><span style="flex:0 0 auto">~</span><input class="n" type="number" data-k="' + path + '.max" value="' + E(a.max == null ? 100 : a.max) + '" title="' + T("0 表示不设上限", "0 = no cap") + '">' + (withInit ? '<span style="flex:0 0 auto;font-size:12px;opacity:.6">' + T("初始", "Init") + '</span><input class="n" type="number" data-k="' + path + '.init" value="' + E(a.init == null ? 0 : a.init) + '">' : "") + "</div>")
      + "</div>";
  }
  const COND = () => [["stat", T("玩家数值", "Player stat")], ["aff", T("角色属性", "Character attribute")], ["place", T("地点包含", "Place contains")], ["time", T("时间包含", "Time contains")], ["item", T("拥有物品", "Has item")], ["turn", T("回合数 ≥", "Turn ≥")], ["kw", T("玩家说到关键词", "Player mentions")]];
  const OPS = [[">=", "≥"], ["<=", "≤"], [">", ">"], ["<", "<"], ["==", "="]];
  function body(P, tt) {
    const t = tt || TAB;
    /* game249：游戏创作的页签（介绍 / 设定 / 开场 / 美化 / 发布）复用模拟器工坊的各段表单 */
    /* 2026-12-03 老板：模拟器也可以让 AI 帮我创作，然后收费 */
    if (P.kind !== "game" && !tt && t === "intro" && window.GAME249) return GAME249.aiBox() + body(P, "intro");
    if (P.kind === "game" && !tt && window.GAME249) {
      const m = P.mode || "deep";
      if (t === "intro") return GAME249.modeHTML(P) + body(P, "intro");
      if (t === "set") return m === "lite" ? GAME249.liteTip() + body(P, "world") : body(P, "world") + body(P, "player") + body(P, "chars") + (m === "deep" ? body(P, "events") : "");
      if (t === "look") return GAME249.lookHTML(P);
    }
    if (t === "intro") return '<h3>' + T("基本信息", "Basics") + '</h3>'
      + F(P.kind === "game" ? T("游戏名称（最多 50 字）", "Name") : T("模拟器名称（最多 50 字）", "Name"), inp("title", P.title, T("例如：修仙模拟器 · 直上九霄", "e.g. Cultivation Simulator")))
      + F(T("简介（给玩家看，写清楚玩什么、怎么玩）", "Intro for players"), ta("intro", P.intro, T("你是……，在这个世界里你可以……", "You are... In this world you can..."), 5))
      + '<h3>' + T("封面", "Cover") + '</h3><div class="row" style="align-items:flex-end"><div class="cov" data-upcover="1" style="background-image:url(\'' + E(P.cover) + '\')">' + (P.cover ? "" : T("点击上传", "Upload")) + '</div><div style="flex:1">' + F(T("或者粘贴图片链接", "Or paste an image URL"), inp("cover", P.cover, "https://")) + '<p class="tip">' + T("建议 3:4 竖图，JPG / PNG / WEBP，4MB 以内", "3:4 portrait, under 4MB") + "</p></div></div>"
      + '<h3>' + T("标签", "Tags") + '</h3><div class="tags">' + TAGS.map(([g, zh]) => '<button data-tag="' + E(g) + '" class="' + ((P.tags || []).includes(g) ? "on" : "") + '">' + E(Z() ? zh : g) + "</button>").join("") + "</div>";
    if (t === "world") return '<h3>' + T("核心设定", "Core setting") + '</h3><p class="tip">' + T("世界背景、运行规则、玩家能做什么、AI 演出的风格。这是 AI 每一轮都会看的内容。", "World, rules, what the player can do, style. Sent every turn.") + "</p>" + ta("core", P.core, T("例：灵气复苏的第三百年，宗门林立……玩家从外门弟子做起，可以修炼、做任务、结交道侣……", "e.g. ..."), 8)
      + '<h3>' + T("拓展设定 · 世界书", "Lorebook") + '</h3><p class="tip">' + T("分条写人物背景、地点、势力、名词解释。勾「常驻」每轮都带上；不勾就只在玩家或 AI 提到关键词时才带上，聊再久也不跑偏、也更省。", "Always-on or keyword-triggered entries.") + "</p>"
      + (P.lore || []).map((x, i) => '<div class="box">' + inp("lore." + i + ".kw", (x.keys || []).join("，"), T("关键词，用逗号隔开：灵根，测灵石", "Keywords, comma separated")) + ta("lore." + i + ".text", x.text, T("设定内容", "Content"), 2) + '<div class="row">' + chk("lore." + i + ".always", x.always, T("常驻", "Always on")) + chk("lore." + i + ".off", x.off, T("先关闭", "Disabled")) + del("lore." + i) + "</div></div>").join("") + add("lore", T("加一条设定", "Add entry")) + ' <button class="b sm" data-sslore="1">📥 ' + T("导入我做好的世界书", "Import a world book") + "</button>"
      + '<h3>' + T("世界状态", "World status") + '</h3><p class="tip">' + T("勾选的项目显示在玩家顶部，AI 每轮自动更新。", "Shown at the top; AI updates each turn.") + "</p><div>" + [["time", T("时间", "Time")], ["date", T("日期", "Date")], ["place", T("地点", "Place")], ["region", T("地区", "Region")], ["weather", T("天气", "Weather")]].map(([k, l]) => chk("world." + k, P.world[k], l)).join("") + "</div>"
      + '<div class="row">' + inp("world.initTime", P.world.initTime, T("初始时间，例如：第1天 清晨 06:40", "Initial time")) + inp("world.initPlace", P.world.initPlace, T("初始地点，例如：外门·杂役院", "Initial place")) + "</div>"
      + F(T("时间节奏（选填）", "Time pace"), ta("rhythm", P.rhythm, T("例：每轮推进 15～60 分钟；睡觉直接跳到第二天早上", "e.g. each turn moves 15–60 minutes"), 2))
      + F(T("每日随机事件（一行一件，选填）", "Daily random events"), ta("dailyTxt", (P.daily || []).join("\n"), T("宗门大比报名开始\n山门外来了一个受伤的陌生人", "One per line"), 4));
    if (t === "player") return '<h3>' + T("玩家属性", "Player attributes") + '</h3><p class="tip">' + T("可以分组（例如：修为、资源、人际）。数值类显示进度条和「-2」「+5」这样的变化；文字类例如「境界：炼气三层」。最多 20 个。", "Grouped; number or text. Up to 20.") + "</p>"
      + (P.pgroups || []).map((g, gi) => '<div class="box" style="background:#130f1a"><div class="row">' + inp("pgroups." + gi + ".name", g.name, T("分组名称", "Group name")) + del("pgroups." + gi) + "</div>" + (g.attrs || []).map((a, ai) => attrRow("pgroups." + gi + ".attrs." + ai, a, true)).join("") + add("pgroups." + gi + ".attrs", T("加一个属性", "Add attribute")) + "</div>").join("") + add("pgroups", T("加一个分组", "Add group"))
      + '<h3>' + T("开局物品 · 资源与道具", "Starting items") + '</h3><p class="tip">' + T("玩家一开始就带着的东西；剧情里拿到的东西会自动收进行囊，用掉会自动减少。", "Items the player starts with.") + "</p>"
      + (P.items || []).map((x, i) => '<div class="box"><div class="row">' + inp("items." + i + ".group", x.group, T("分组，例如：丹药", "Group")) + inp("items." + i + ".name", x.name, T("名称，例如：聚气丹", "Name")) + '<input class="n" type="number" data-k="items.' + i + '.count" value="' + E(x.count || 1) + '">' + del("items." + i) + "</div>" + inp("items." + i + ".desc", x.desc, T("说明（选填）", "Description")) + "</div>").join("") + add("items", T("加一个物品", "Add item"));
    if (t === "chars") return '<h3>' + T("预设角色", "Preset characters") + '</h3><p class="tip">' + T("「人设」只给 AI 看（性格、秘密、说话方式、对玩家的态度）；「介绍」显示给玩家。没勾「立即出场」的角色会在剧情需要时才登场。", "Persona is AI-only; intro is shown to players.") + "</p>"
      + (P.chars || []).map((c, i) => '<div class="box"><div class="row"><div class="cov" data-upav="' + i + '" style="width:64px;height:64px;border-radius:50%;flex:0 0 64px;background-image:url(\'' + E(c.avatar) + '\')">' + (c.avatar ? "" : T("头像", "Avatar")) + "</div>" + inp("chars." + i + ".name", c.name, T("名字", "Name")) + sel("chars." + i + ".gender", c.gender || "m", [["m", T("男", "Male")], ["f", T("女", "Female")], ["x", T("其他", "Other")]]) + '<input class="n" type="number" data-k="chars.' + i + '.age" value="' + E(c.age || 24) + '"></div>'
        + ta("chars." + i + ".persona", c.persona, T("人设（只给 AI 看）：性格、背景、秘密、说话方式、对玩家的态度", "Persona (AI only)"), 3) + ta("chars." + i + ".intro", c.intro, T("介绍（玩家看得到）", "Intro (shown to players)"), 2)
        + '<div class="row">' + chk("chars." + i + ".appear", c.appear !== false, T("立即出场", "Appears at start")) + del("chars." + i) + "</div></div>").join("") + add("chars", T("加一个角色", "Add character"))
      + '<h3>' + T("角色属性", "Character attributes") + '</h3><p class="tip">' + T("所有角色共用的一套属性（例如：好感、戒备、黑化值、醋意），会随剧情变化，显示在「局中人物」里。最多 20 个。", "Shared by all characters.") + "</p>"
      + (P.cattrs || []).map((a, i) => attrRow("cattrs." + i, a, true)).join("") + add("cattrs", T("加一个属性", "Add attribute"))
      + '<h3>' + T("关系与情感变化", "Relationships") + '</h3><p class="tip">' + T("最多 3 个字段，角色和玩家之间、角色和角色之间都会记录（例如：信任、暧昧、敌意）。", "Up to 3 fields, between player and characters and among characters.") + "</p>"
      + (P.rels || []).map((a, i) => attrRow("rels." + i, a, false)).join("") + ((P.rels || []).length < 3 ? add("rels", T("加一个关系字段", "Add field")) : "");
    if (t === "events") return '<h3>' + T("事件规则", "Event rules") + '</h3><p class="tip">' + T("像 RPG Maker 的事件编辑器：当所有条件同时满足时，这件事一定会在这一轮发生 —— AI 会把你写的剧情演出来，同时结算数值、物品、画面。例：好感 ≥ 80 且 时间包含「夜」且 地点包含「办公室」→「他合上文件，走到你面前告白」。", "When all conditions hold, the event happens this turn.") + "</p>"
      + (P.triggers || []).map((x, i) => '<div class="box"><div class="row">' + inp("triggers." + i + ".name", x.name, T("事件名，例如：深夜告白", "Event name")) + chk("triggers." + i + ".repeat", x.repeat, T("可重复触发", "Repeatable")) + del("triggers." + i) + "</div>"
        + '<p class="tip" style="margin:4px 0 0">' + T("条件（全部满足）", "Conditions (all)") + "</p>"
        + (x.conds || []).map((c, ci) => '<div class="row">' + sel("triggers." + i + ".conds." + ci + ".t", c.t || "stat", COND()) + (["stat", "aff"].includes(c.t || "stat") ? inp("triggers." + i + ".conds." + ci + ".a", c.a, (c.t === "aff" ? T("角色名·属性，如：沈既明·好感", "Name·attr") : T("属性名，如：修为", "Attribute"))) + sel("triggers." + i + ".conds." + ci + ".op", c.op || ">=", OPS) : "") + inp("triggers." + i + ".conds." + ci + ".v", c.v, c.t === "item" ? T("物品名", "Item") : c.t === "kw" ? T("关键词", "Keyword") : T("值", "Value")) + del("triggers." + i + ".conds." + ci) + "</div>").join("")
        + add("triggers." + i + ".conds", T("加条件", "Add condition"))
        + '<p class="tip" style="margin:6px 0 0">' + T("结果", "Result") + "</p>" + ta("triggers." + i + ".story", x.story, T("这一轮必须发生的剧情，例：他合上手里的文件，走到你面前：“你真以为我每天留到这么晚只是为了工作？”", "What must happen this turn"), 3)
        + inp("triggers." + i + ".stat", x.stat, T("数值变化（选填），例：金钱-50，声望+5，沈既明·好感+10", "Stat changes, e.g. Money-50")) + '<div class="row">' + inp("triggers." + i + ".give", x.give, T("获得物品（选填），例：私人房卡", "Give item")) + inp("triggers." + i + ".img", x.img, T("换一张画面（图片链接，选填）", "Image URL")) + "</div></div>").join("") + add("triggers", T("加一个事件", "Add event"));
    if (t === "open") return '<h3>' + T("开场白", "Opening") + '</h3><p class="tip">' + T("玩家进入后看到的第一段（留空就由 AI 按设定写）。", "First text players see (AI writes it if empty).") + "</p>" + ta("opening", P.opening, T("例：✓ 世界载入完成 …… 你在外门杂役院醒来……", "Opening text"), 6)
      + '<h3>' + T("其他开局情景（选填，最多 3 个）", "Alternative openings (up to 3)") + '</h3><p class="tip">' + T("学 ISEKAI ZERO：同一个世界给玩家几种不同的开场，玩家在开局页挑一个。例如「入门第一天」「三年后的大比」「被逐出师门」。", "Players pick one on the start page.") + "</p>"
      + (P.alts || []).map((x, i) => '<div class="box">' + inp("alts." + i + ".name", x.name, T("情景名，例如：被逐出师门", "Name")) + ta("alts." + i + ".text", x.text, T("这个情景的开场白", "Opening text"), 4) + del("alts." + i) + "</div>").join("") + ((P.alts || []).length < 3 ? add("alts", T("加一个开局情景", "Add an opening")) : "")
      + '<h3>' + T("开局建档", "Character creation") + '</h3><p class="tip">' + T("玩家开始前填的表：名字一定有，下面的字段你自己定。「选择」填选项（用 / 隔开），例如种族：人类/精灵/血族；「填空」可以留空让 AI 来写。", "Players fill this before starting.") + "</p>"
      + chk("profile.on", P.profile.on !== false, T("启用开局建档", "Enable")) + (P.profile.fields || []).map((f, i) => '<div class="box"><div class="row">' + inp("profile.fields." + i + ".name", f.name, T("字段名，例如：种族", "Field name")) + sel("profile.fields." + i + ".kind", f.kind || "text", [["text", T("填空", "Text")], ["pick", T("选择", "Choice")]]) + del("profile.fields." + i) + "</div>" + (f.kind === "pick" ? inp("profile.fields." + i + ".options", f.options, T("选项，用 / 隔开：人类/林间精灵/血族", "Options, separated by /")) : inp("profile.fields." + i + ".hint", f.hint, T("提示（选填）", "Hint"))) + "</div>").join("") + add("profile.fields", T("加一个字段", "Add field"))
      + '<h3>' + T("推进选项（选填，最多 5 项）", "Choice styles (optional)") + '</h3><p class="tip">' + T("每轮结尾给玩家的 4 个选项按这里的风格出，例如「稳妥」「冒险」「暧昧」「搞事」。不填用系统默认。", "Style of the 4 choices each turn.") + "</p>"
      + (P.opts || []).map((o, i) => '<div class="row">' + inp("opts." + i + ".cmd", o.cmd, T("风格，例如：冒险", "Style")) + inp("opts." + i + ".ex", o.ex, T("示例，例如：(拔剑) 让开", "Example")) + del("opts." + i) + "</div>").join("") + ((P.opts || []).length < 5 ? add("opts", T("加一项", "Add")) : "")
      + '<h3>' + T("快捷指令（选填，最多 5 个）", "Shortcuts (optional)") + '</h3><p class="tip">' + T("输入框上方的固定按钮。不填用默认的「剧情加速 / 制造暧昧 / 触发修罗场 / 到新地点 / 推进到结局」。", "Fixed buttons; defaults if empty.") + "</p>"
      + (P.cmds || []).map((c, i) => '<div class="row">' + inp("cmds." + i, c, T("例如：闭关修炼", "e.g. Meditate")) + del("cmds." + i) + "</div>").join("") + ((P.cmds || []).length < 5 ? add("cmds", T("加一个", "Add")) : "");
    if (t === "game") return bgmHTML(P) + (window.GAME249 ? '<p class="tip">' + T("这里上传的场景图会用作聊天背景：对话里的地点出现关键词就自动换图；没写关键词的那张当默认背景。下面的「游戏界面」是可选的进阶玩法。", "Scene images become the chat background (matched by place keyword; one without a keyword is the default).") + "</p>" + GAME249.scenesHTML(P) + (P.game && P.game.on && P.game.std && !P.game.html ? GAME249.themeHTML(P) : "") : "") + (window.ENGINE246 ? window.ENGINE246.editorHTML(P) : "");
    if (t === "pub") { const q = qa(P); return '<h3>' + T("发布前检查", "Checklist") + '</h3><ul class="qa">' + q.map((x, i) => { const soft = !x[0] && (i === 5 || (P.priv && (i === 1 || i === 2))); return '<li class="' + (x[0] ? "ok" : soft ? "warn" : "bad") + '">' + (x[0] ? "✓ " : soft ? "⚠ " : "⛔ ") + E(x[1]) + (soft && i !== 5 ? T("（私密发布可以先不写，公开时需要）", " (needed only for public)") : "") + "</li>"; }).join("") + "</ul>"
      + '<h3>' + T("可见性", "Visibility") + "</h3>" + chk("priv", P.priv, T("🔒 仅自己可见（先自己测试；取消勾选再发布一次就公开，公开前会做内容审核）", "🔒 Only me (test first)"))
      + '<div class="row" style="margin-top:14px"><button class="b" data-sstest="1">' + T("▶ 真机试玩", "▶ Test play") + '</button><button class="b p" data-sspub="1">' + (P.cloudId ? T("🌐 更新已发布的模拟器", "🌐 Update") : T("🌐 发布模拟器", "🌐 Publish")) + "</button></div>"
      + '<p class="tip" style="margin-top:12px">' + T("所有修改都自动保存在你的账号里（草稿），随时回来接着改。", "Everything autosaves to your account.") + "</p>"; }
    return "";
  }
  function qa(P) {
    const n = (P.pgroups || []).reduce((a, g) => a + (g.attrs || []).length, 0);
    return [[!!String(P.title).trim(), T("有名称", "Has a name")], [String(P.intro).trim().length >= 10, T("简介至少 10 个字", "Intro ≥ 10 chars")], [String(P.core).trim().length >= 30, T("核心设定至少 30 个字", "Core setting ≥ 30 chars")], [true, (P.chars || []).some(c => String(c.name).trim()) ? T("有预设角色", "Has preset characters") : T("没有预设角色：开局由 AI 按世界设定和玩家建档随机生成 NPC（可以不写）", "No preset characters: AI generates NPCs at start (optional)")], [n <= 20, T("玩家属性不超过 20 个", "≤ 20 player attributes")], [!!P.cover, T("有封面（没有也能发，但发现页不好看）", "Has a cover (optional)")]];
  }
  /* 2026-12-02 老板：私密卡先让作者自己测，公开再审 → 仅自己可见只要有名称；公开发布才要求简介和核心设定 */
  const qaOk = (P, test) => { const q = qa(P); return (test || P.priv) ? q[0][0] && q[4][0] : q.slice(0, 5).every(x => x[0]); };
  function render() {
    let box = document.getElementById("ss240");
    if (!box) { box = document.createElement("div"); box.id = "ss240"; (document.querySelector("#dev") || document.body).appendChild(box); }
    if (!CUR) {
      const L = (DB().projects || []).filter(p => (p.kind || "sim") === KIND).slice().sort((a, b) => (b.updated || 0) - (a.updated || 0));
      if (KIND === "game") { box.innerHTML = '<div class="hd"><button class="b sm" data-ssx="1">‹ ' + T("返回", "Back") + "</button><b>🎮 " + T("游戏创作", "Game Studio") + '</b></div><div class="bd"><div class="g249ai"><div><b>✨ ' + T("让 AI 帮我做一个游戏", "Let AI make a game") + "</b><small>" + T("一句话说想法，AI 把设定、数值、角色、开场、界面风格全部做好，你再改。", "One line in, a full game out.") + '</small></div><button class="b p" data-g249aistart="1">✨ ' + T("开始", "Start") + '</button></div><button class="b" data-ssnew="1" style="margin:6px 0 12px">＋ ' + T("自己从头做", "Start from scratch") + '</button><div class="list">'
        + (L.length ? L.map(p => '<div class="it" data-ssopen="' + p.id + '"><div class="cov" style="width:48px;height:64px;flex:0 0 48px;background-image:url(\'' + E(p.cover) + '\')"></div><div style="flex:1;min-width:0"><b>' + E(p.title || T("未命名游戏", "Untitled")) + "</b><small>" + ({ lite: T("轻量", "Lite"), deep: T("深度", "Deep"), immersive: T("沉浸", "Immersive") }[p.mode || "deep"]) + " · " + (p.cloudId ? (p.priv ? T("🔒 已私密发布", "🔒 Private") : T("🌐 已发布", "🌐 Published")) : T("草稿", "Draft")) + " · " + new Date(p.updated || Date.now()).toLocaleString() + "</small></div></div>").join("") : '<p class="tip">' + T("还没有游戏。", "No games yet.") + "</p>") + "</div></div>"; return; }
      box.innerHTML = '<div class="hd"><button class="b sm" data-ssx="1">‹ ' + T("返回", "Back") + "</button><b>🎲 " + T("模拟器工坊", "Simulator Studio") + '</b></div><div class="bd"><p class="tip">' + T("自己设计一个能长期玩下去的世界：作者定规则（数值、角色、关系、事件），引擎来执行，AI 演出剧情。参考 Storvia、Rubii 和 RPG Maker，并多了事件编辑器、角色独立记忆和存档平行线。", "Design a world: you set the rules, the engine runs them, AI performs.") + '</p><button class="b p" data-ssnew="1" style="margin:6px 0 12px">＋ ' + T("新建模拟器", "New simulator") + '</button><div class="list">'
        + (L.length ? L.map(p => '<div class="it" data-ssopen="' + p.id + '"><div class="cov" style="width:48px;height:64px;flex:0 0 48px;background-image:url(\'' + E(p.cover) + '\')"></div><div style="flex:1;min-width:0"><b>' + E(p.title || T("未命名模拟器", "Untitled")) + "</b><small>" + (p.cloudId ? (p.priv ? T("🔒 已私密发布", "🔒 Private") : T("🌐 已发布", "🌐 Published")) : T("草稿", "Draft")) + " · " + new Date(p.updated || Date.now()).toLocaleString() + "</small></div></div>").join("") : '<p class="tip">' + T("还没有模拟器。", "No simulators yet.") + "</p>") + "</div></div>";
      return;
    }
    const P = getP(CUR); if (!P) { CUR = null; return render(); }
    const st = document.querySelector("#ss240 .bd"), y = st ? st.scrollTop : 0, same = box.dataset.tab === TAB && box.dataset.pid === CUR;
    box.dataset.tab = TAB; box.dataset.pid = CUR;
    box.innerHTML = '<div class="hd"><button class="b sm" data-ssback="1">‹</button><b>' + E(P.title || (P.kind === "game" ? T("未命名游戏", "Untitled") : T("未命名模拟器", "Untitled"))) + '</b><button class="b sm" data-ssguide="1">' + T("怎么做", "Guide") + '</button></div><div class="tabs">' + TABS().map(([k, l]) => '<button data-sstab="' + k + '" class="' + (k === TAB ? "on" : "") + '">' + l + "</button>").join("") + '</div><div class="bd">' + body(P) + "</div>"
      + (P.kind === "game" ? '<div class="ft"><button class="b" data-g249ai="1">✨ ' + T("AI 创作", "AI") + '</button><button class="b" data-g249pv="1">👁 ' + T("试玩", "Preview") + "</button>" + (TAB !== "pub" ? '<button class="b p" data-ssnext="1">' + T("下一步 ›", "Next ›") + "</button>" : '<button class="b p" data-sspub="1">' + (P.cloudId ? T("更新发布", "Update") : T("发布", "Publish")) + "</button>") + "</div>"
        : '<div class="ft"><button class="b" data-g249ai="1">✨ ' + T("AI 创作", "AI") + "</button>" + (TAB !== "pub" ? '<button class="b p" data-ssnext="1">' + T("下一步 ›", "Next ›") + "</button>" : "") + "</div>");
    if (same) { const b2 = document.querySelector("#ss240 .bd"); if (b2) b2.scrollTop = y; }
  }
  function openStudio(kind) { KIND = kind === "game" ? "game" : "sim"; CUR = null; TAB = "intro"; render(); try { track && track("sim240", { open: 1 }); } catch (_) {} }
  window.SS240_PERSIST = () => persist(); window.SS240_RENDER = () => render();
  window.MIRU_SIMSTUDIO = () => openStudio("sim");
  window.MIRU_GAMESTUDIO = () => openStudio("game");
  window.SS240_NEW = kind => { KIND = kind === "game" ? "game" : "sim"; const p = blank(); p.kind = KIND; if (KIND === "game") { p.mode = "deep"; p.theme = { k: "night" }; } DB().projects.unshift(p); CUR = p.id; TAB = "intro"; persist(); render(); return p; };
  /* 输入 */
  document.addEventListener("input", e => {
    const el = e.target; if (!el.closest || !el.closest("#ss240") || !el.dataset.k) return;
    const P = getP(CUR); if (!P) return;
    const k = el.dataset.k; let v = el.type === "checkbox" ? el.checked : el.value;
    if (el.type === "number") v = Number(v) || 0;
    if (/^lore\.\d+\.kw$/.test(k)) { setPath(P, k.replace(/kw$/, "keys"), String(v).split(/[,，、]+/).map(s => s.trim()).filter(Boolean).slice(0, 8)); }
    else if (k === "dailyTxt") P.daily = String(v).split("\n").map(s => s.trim()).filter(Boolean).slice(0, 40);
    else setPath(P, k, v);
    persist();
    if (el.tagName === "SELECT" || el.type === "checkbox") render();
    if (k === "title") { const b = document.querySelector("#ss240 .hd b"); if (b) b.textContent = v || T("未命名模拟器", "Untitled"); }
  }, true);
  document.addEventListener("change", e => { const el = e.target; if (el.closest && el.closest("#ss240") && (el.tagName === "SELECT")) { /* handled in input */ } }, true);
  const NEWOF = path => {
    if (path === "lore") return { keys: [], text: "", always: false };
    if (path === "alts") return { name: "", text: "" };
    if (path === "pgroups") return { name: "", attrs: [] };
    if (/^pgroups\.\d+\.attrs$/.test(path) || path === "cattrs") return { name: "", type: "num", min: 0, max: 100, init: 0 };
    if (path === "rels") return { name: "", type: "num", min: 0, max: 100 };
    if (path === "items") return { group: "", name: "", count: 1, desc: "" };
    if (path === "chars") return { name: "", gender: "m", age: 24, persona: "", intro: "", avatar: "", appear: true };
    if (path === "triggers") return { name: "", conds: [{ t: "stat", a: "", op: ">=", v: "" }], story: "", stat: "", give: "", img: "", repeat: false };
    if (/^triggers\.\d+\.conds$/.test(path)) return { t: "stat", a: "", op: ">=", v: "" };
    if (path === "profile.fields") return { name: "", kind: "text", options: "", hint: "" };
    if (path === "opts") return { cmd: "", ex: "" };
    if (path === "cmds") return "";
    if (path === "game.scenes") return { key: "", text: "" };
    return {};
  };
  async function upFile(file, slot, P) {
    if (!file) return ""; if (!/^image\//.test(file.type || "")) { toastS(T("请选图片", "Pick an image")); return ""; }
    if (file.size > 4 * 1048576) { toastS(T("图片不能超过 4MB", "Max 4MB")); return ""; }
    try { const r = await capi("/pkg?work=" + encodeURIComponent(P.id) + "&slot=" + encodeURIComponent(slot) + "&mime=" + encodeURIComponent(file.type) + "&name=" + encodeURIComponent(file.name), { method: "PUT", headers: { "Content-Type": file.type }, body: file }); if (r && r.ok && r.j && r.j.asset) return r.j.asset.url; toastS((r && r.j && r.j.error) || T("上传失败（要先登录）", "Upload failed (sign in first)")); } catch (_) { toastS(T("上传失败", "Upload failed")); }
    return "";
  }
  function pick(cb) { const i = document.createElement("input"); i.type = "file"; i.accept = "image/*"; i.onchange = () => cb(i.files && i.files[0]); i.click(); }
  document.addEventListener("click", async e => {
    const x = e.target && e.target.closest && e.target.closest("[data-ssloreid]"); if (!x) return;
    e.preventDefault(); e.stopPropagation();
    const P = getP(CUR); if (!P) return;
    let b = null; try { const r = await capi("/lore?id=" + encodeURIComponent(x.dataset.ssloreid)); b = r && r.ok && r.j.book; } catch (_) {}
    if (!b) { try { toast(T("这本世界书打不开了", "Unavailable")); } catch (_) {} return; }
    P.lore = P.lore || []; const room = 80 - P.lore.length;
    const add = (b.entries || []).filter(en => en && en.text && !en.off).slice(0, Math.max(0, room)).map(en => ({ keys: (en.keys && en.keys.length ? en.keys : (en.t ? [en.t] : [])).slice(0, 8), text: ((en.t ? en.t + "：" : "") + en.text).slice(0, 600), always: !!en.always }));
    P.lore = P.lore.filter(en => en && (String(en.text || "").trim() || (en.keys || []).length)).concat(add);
    persist(); try { closeSheet(); } catch (_) {} render();
    try { toast(T("已导入「" + b.title + "」的 " + add.length + " 条", "Imported " + add.length + " entries")); } catch (_) {}
    try { capi("/lore", { json: { op: "use", id: b.id, how: "sim" } }); } catch (_) {}
  }, true);
  document.addEventListener("click", async e => {
    const t = e.target; if (!t.closest || !t.closest("#ss240")) return;
    let x;
    if (t.closest("[data-ssx]")) { document.getElementById("ss240").remove(); KIND = "sim"; return; }
    if (t.closest("[data-ssnew]")) { window.SS240_NEW(KIND); return; }
    if ((x = t.closest("[data-ssopen]"))) { CUR = x.dataset.ssopen; TAB = "intro"; render(); const b0 = document.getElementById("ss240"); if (b0) b0.dataset.pid = CUR; return; }
    if (t.closest("[data-ssback]")) { CUR = null; render(); return; }
    if (t.closest("[data-ssbgmt]")) { const P0 = getP(CUR); if (!P0 || !P0.bgm) { toastS(T("先在下拉框里选一首", "Pick a track first")); return; } try { if (window.__ssbgm) { bgmStop(); window.__ssbgm = 0; } else { bgmPlay(P0.bgm); window.__ssbgm = 1; setTimeout(() => { if (window.__ssbgm) { try { bgmStop(); } catch (_) {} window.__ssbgm = 0; } }, 20000); } } catch (_) {} return; }
    if ((x = t.closest("[data-sstab]"))) { TAB = x.dataset.sstab; render(); const b = document.querySelector("#ss240 .bd"); if (b) b.scrollTop = 0; return; }
    if (t.closest("[data-ssnext]")) { const ks = TABS().map(a => a[0]); TAB = ks[Math.min(ks.length - 1, ks.indexOf(TAB) + 1)]; render(); const b = document.querySelector("#ss240 .bd"); if (b) b.scrollTop = 0; return; }
    if (t.closest("[data-ssguide]")) { try { sheet('<div class="stack" style="gap:8px"><h3 style="margin:0">🎲 ' + T("怎么做一个好模拟器", "How to build a simulator") + '</h3><p class="faint" style="line-height:1.7">' + T("1）世界：核心设定写清楚「玩家是谁、能做什么、世界怎么运转」；名词和人物背景放进世界书，按关键词触发。<br>2）玩家：定 3～8 个会变的数值（修为、灵石、心情……），再给几件开局物品。<br>3）角色：每个人写人设（只给 AI 看），共用一套角色属性（好感、戒备、黑化值……）。<br>4）事件：把你最想让玩家遇到的名场面写成「条件 → 剧情」，到了就一定发生。<br>5）开场：开场白 + 建档表单（种族、身份、外貌……），推进选项和快捷指令按你的玩法改。<br>6）先「仅自己可见」发布，真机试玩几轮，满意了再公开。", "...") + '</p></div>'); } catch (_) {} return; }
    const P = getP(CUR); if (!P) return;
    if ((x = t.closest("[data-tag]"))) { const g = x.dataset.tag; P.tags = (P.tags || []).includes(g) ? P.tags.filter(a => a !== g) : (P.tags || []).concat(g).slice(0, 8); persist(); render(); return; }
    if (t.closest("[data-sslore]")) {
      /* 2026-12-03 从「📖 世界书」导入：我写的 / 收藏的 / 广场上的，条目复制进这个模拟器的世界设定（复制件，之后可以改） */
      const get = async q => { try { const r = await capi("/lore?" + q); return (r && r.ok && r.j.books) || []; } catch (_) { return []; } };
      let tk = ""; try { tk = cloudInfo().token; } catch (_) {}
      const [mine, favs, sq] = await Promise.all([tk ? get("r=mine") : [], tk ? get("r=favs") : [], get("r=list")]);
      const seen = {}, books = [];
      mine.map(b => Object.assign({}, b, { from: T("我写的", "Mine") })).concat(favs.map(b => Object.assign({}, b, { from: T("收藏", "Saved") })), sq.map(b => Object.assign({}, b, { from: T("广场", "Square") }))).forEach(b => { if (!seen[b.id]) { seen[b.id] = 1; books.push(b); } });
      try { sheet('<div class="stack" style="gap:8px"><h3 style="margin:0">📥 ' + T("导入世界书", "Import a world book") + '</h3><p class="faint" style="margin:0;font-size:12.5px">' + T("选一本，里面的条目会复制到这个模拟器的「世界设定」里，导入后可以逐条改。想自己写一本，去创作页的「📖 世界书」（可以让 AI 帮你写）。", "Entries are copied into this simulator's lore; edit them afterwards.") + "</p>" + (books.length ? books.map(b => '<button class="opt" data-ssloreid="' + E(b.id) + '"><span class="grow">' + E(b.title) + '</span><small class="faint">' + E(b.from) + " · " + b.n + T(" 条", "") + (b.status === "draft" ? T(" · 草稿", " · draft") : "") + "</small></button>").join("") : '<p class="faint">' + T("还没有世界书", "No world books yet") + "</p>") + "</div>"); } catch (_) {}
      return;
    }
    if ((x = t.closest("[data-add]"))) { const path = x.dataset.add; const arr = getPath(P, path) || []; if (!getPath(P, path)) setPath(P, path, arr); arr.push(NEWOF(path)); persist(); render(); return; }
    if ((x = t.closest("[data-del]"))) { const path = x.dataset.del; const ks = path.split("."); const i = +ks.pop(); const arr = getPath(P, ks.join(".")); if (Array.isArray(arr)) arr.splice(i, 1); persist(); render(); return; }
    if (t.closest("[data-upcover]")) { pick(async f => { const u = await upFile(f, "cover", P); if (u) { P.cover = u; persist(); render(); } }); return; }
    if ((x = t.closest("[data-upav]"))) { const i = +x.dataset.upav; pick(async f => { const u = await upFile(f, "char_c" + (i + 1), P); if (u) { P.chars[i].avatar = u; persist(); render(); } }); return; }
    if (t.closest("[data-sspub]")) { publish(P, false); return; }
    /* 2026-12-03 老板：试玩为什么要跳转首页再跳转进去 → 有游戏界面的模拟器 / 游戏直接在这里打开预览，不用先发布 */
    if (t.closest("[data-sstest]")) { if ((P.kind === "game" || (P.game && P.game.on)) && window.GAME249) { GAME249.preview(P); return; } publish(P, true); return; }
  }, true);

  /* ================= 发布：打包成作品（pack.sim 是完整的模拟器配置；script 是最小可播的开场） ================= */
  function packOf(P) {
    const chars = (P.chars || []).filter(c => String(c.name).trim()).slice(0, 12);
    const keyOf = i => "c" + (i + 1);
    const clean = s => String(s == null ? "" : s).replace(/[|⟦⟧\n\r]/g, " ").trim();
    const place = P.world.initPlace || T("开场", "Opening");
    const lines = ["# " + clean(P.title || T("未命名模拟器", "Untitled")), "", "# CHAPTER 1｜" + clean(T("开局", "Start")), "⟦ORIENT|all⟧"]
      .concat(chars.map(c => "⟦CHAR|" + [clean(c.name), (c.gender || "m").charAt(0), clean(c.age || 24), "", clean(c.intro).slice(0, 80), clean(c.persona).slice(0, 160)].join("|") + "⟧"))
      .concat(["⟦GOAL|" + clean(T("在这个世界里活出你自己的故事", "Live your own story")) + "⟧", "# SCENE｜" + clean(place), "⟦BG|bg_c1s1|" + clean(place) + "⟧"])
      .concat(String(P.opening || P.intro || "").split("\n").map(s => s.trim()).filter(Boolean).slice(0, 12).map(s => "旁白：" + s));
    const nar = lines.filter(l => /^旁白：/.test(l)).length;
    if (nar < 1) lines.push("旁白：" + clean(P.intro || P.title));
    if (nar < 3) lines.push("旁白：" + clean(T("故事从这里开始。", "The story begins here.")));
    /* 剧本规范要求章末有选择题：给一个「进入自由模拟」的入口（玩家实际进的是模拟器，这段只是兜底） */
    lines.push("# CHOICE｜" + clean(T("准备好了吗？", "Ready?")), "#### A｜" + clean(T("进入世界", "Enter the world")), "旁白：" + clean(T("世界在你面前展开。", "The world opens before you.")), "#### B｜" + clean(T("先四处看看", "Look around first")), "旁白：" + clean(T("你深吸一口气，打量四周。", "You take a breath and look around.")), "# ·");
    const numAttrs = [].concat(...(P.pgroups || []).map(g => (g.attrs || []).filter(a => a.name && a.type !== "text").map(a => ({ k: String(a.name).slice(0, 8), max: Number(a.max) || 0, v: Number(a.init) || 0, min: Number(a.min) || 0, g: g.name }))));
    const sim = {
      kind: "sim", v: 240, bgm: String(P.bgm || "").slice(0, 60), rules: String(P.core || "").slice(0, 6000),
      lore: (P.lore || []).filter(x => x && x.text && !x.off).slice(0, 80).map(x => ({ keys: x.keys || [], text: String(x.text).slice(0, 600), always: !!x.always })),
      identities: [], events: (P.daily || []).slice(0, 40),
      stats: numAttrs, ptext: [].concat(...(P.pgroups || []).map(g => (g.attrs || []).filter(a => a.name && a.type === "text").map(a => ({ k: a.name, v: a.init || "", g: g.name })))),
      world: P.world, rhythm: P.rhythm || "", items: (P.items || []).filter(x => x.name).map(x => ({ g: x.group || T("杂物", "Misc"), n: x.name, c: Number(x.count) || 1, d: x.desc || "" })),
      cattrs: (P.cattrs || []).filter(a => a.name).slice(0, 20), rels: (P.rels || []).filter(a => a.name).slice(0, 3),
      chars: chars.map((c, i) => ({ key: keyOf(i), name: c.name, appear: c.appear !== false })),
      triggers: (P.triggers || []).filter(x => x && (x.story || x.stat || x.give || x.img)).slice(0, 60),
      opening: P.opening || "", alts: (P.alts || []).filter(a => a && String(a.text || "").trim()).slice(0, 3).map(a => ({ name: String(a.name || "").slice(0, 20) || "—", text: String(a.text).slice(0, 3000) })), profile: P.profile, opts: (P.opts || []).filter(o => o.cmd), cmds: (P.cmds || []).filter(Boolean).slice(0, 5),
      gk: P.kind === "game" ? (P.mode || "deep") : undefined, theme: P.theme || null, scenes: (P.scenes || []).filter(x => x && x.img).slice(0, 30).map(x => ({ kw: String(x.kw || "").slice(0, 30), img: x.img })),
      std: P.kind === "game" ? (P.mode || "deep") !== "immersive" : !!(P.game && P.game.on && P.game.std && !P.game.html),
      game: P.game && P.game.on && P.game.html && !P.game.std && !(P.kind === "game" && (P.mode || "deep") !== "immersive") ? { html: P.game.html, name: P.game.name || "", scenes: (P.game.scenes || []).filter(x => x && x.key && x.text).slice(0, 20), v: Date.now() } : null
    };
    const assets = {}; if (P.cover) assets.cover = P.cover;
    chars.forEach((c, i) => { if (c.avatar) assets["char_" + keyOf(i)] = c.avatar; });
    return {
      script: lines.join("\n"), assets, games: [], sim, ver: Date.now(),
      characters: chars.map((c, i) => ({ key: keyOf(i), name: c.name, gender: c.gender || "m", age: Number(c.age) || 24, identity: String(c.intro || "").slice(0, 120), personality: String(c.persona || "").slice(0, 600), portrait: c.avatar || "" })),
      meta: { premise: String(P.intro || "").slice(0, 600), studio: P.kind === "game" ? "game" : "sim", format: "sim", original: { v: 2, at: new Date().toISOString() } }
    };
  }
  async function publish(P, test) {
    if (!qaOk(P, test)) { TAB = "pub"; render(); return toastS((test || P.priv) ? (P.kind === "game" ? T("先给游戏起个名字", "Give it a name first") : T("先给模拟器起个名字", "Give it a name first")) : T("公开发布前需要：简介至少 10 个字、核心设定至少 30 个字（私密发布不需要）", "Public publish needs an intro and core setting")); }
    let tk = ""; try { tk = cloudInfo().token; } catch (_) {}
    if (!tk) return toastS(T("请先登录", "Please sign in"));
    toastS(test ? T("正在生成试玩版…", "Preparing test play…") : T("发布中…", "Publishing…"));
    try {
      const pack = packOf(P);
      const r = await capi("/works", { json: { op: "publish", private: test ? true : !!P.priv, work: { id: test ? (P.testId || undefined) : (P.cloudId || undefined), title: (test ? T("【试玩】", "[Test] ") : "") + (P.title || T("未命名模拟器", "Untitled")), hook: String(P.intro || "").slice(0, 200), lang: Z() ? "zh" : "en", orient: "all", tags: [P.kind === "game" ? "Game" : "Simulator"].concat((P.tags || []).filter(g => g !== "Simulator" && g !== "Game" && TAGS.some(t => t[0] === g))).slice(0, 10), cover: P.cover || null, pack } } });
      if (!r || !r.ok) { /* 2026-12-06 老板：发布被挡只显示一句英文「blocked by safety review」，不知道为什么 ⇒ 说清楚原因和怎么办 */ const rs = (r && r.j && r.j.reasons) || []; if (r && r.status === 422 && rs.length) return toastS(T("没通过内容检查：", "Content check failed: ") + rs.map(x => /^explicit/.test(x) ? T("公开作品里有露骨词（" + x.replace(/^explicit:\s*/, "") + "），改掉这些词，或者先勾「仅自己可见」发布", "explicit words (" + x.replace(/^explicit:\s*/, "") + ") — remove them or publish as Only me") : /minor/.test(x) ? T("出现了未成年人和恋爱内容，角色必须是成年人", "minors in a romance — characters must be adults") : x).join("；")); return toastS((r && r.j && (r.j.error || rs.join("，"))) || T("发布没成功", "Publish failed")); }
      const id = r.j.id;
      if (test) { P.testId = id; persist(); if (window.MIRU_TESTPLAY225) { document.getElementById("ss240").remove(); await window.MIRU_TESTPLAY225(id); } return; }
      P.cloudId = id; persist(); render();
      toastS(r.j.status === "private" ? T("🔒 已私密发布：只有你自己能玩", "🔒 Published privately") : r.j.status === "live" ? T("🌐 已上线", "🌐 Live") : T("🌐 已提交审核，通过后上线", "🌐 Submitted for review"));
    } catch (err) { toastS(String((err && err.message) || err).slice(0, 120)); }
  }
  /* 创作页入口 */
  const css2 = document.createElement("style");
  css2.textContent = ".ss240card{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:14px 16px;border-radius:16px;border:1px solid rgba(139,92,246,.5);background:linear-gradient(135deg,rgba(139,92,246,.22),rgba(236,120,160,.08));color:inherit;font:inherit;cursor:pointer}.ss240card i{font-style:normal;font-size:26px}.ss240card b{display:block;font-size:15px}.ss240card small{display:block;opacity:.7;font-size:12px;margin-top:2px}.ss240card em{margin-left:auto;font-style:normal}";
  document.head.appendChild(css2);
  function entry() {
    try {
      const host = document.querySelector(".cre172"); if (!host || host.querySelector(".ss240card")) return;
      const b = document.createElement("button"); b.className = "ss240card"; b.setAttribute("data-ss240", "1");
      b.innerHTML = "<i>🎲</i><span><b>" + T("模拟器工坊", "Simulator Studio") + "</b><small>" + T("自己设计一个能长期玩的世界：数值、角色、关系、事件、建档，作者定规则，AI 演剧情", "Design a world: stats, characters, relations, events") + "</small></span><em>›</em>";
      const g = host.querySelector(".g225card"); if (g) g.insertAdjacentElement("afterend", b); else host.insertBefore(b, host.firstElementChild ? host.firstElementChild.nextSibling : null);
    } catch (_) {}
  }
  window.addEventListener("click", e => { if (e.target.closest && e.target.closest("[data-ss240]")) { e.preventDefault(); e.stopPropagation(); openStudio(); } }, true);

  /* ================= 运行时 ================= */
  const cur = () => { try { const th = S.threads[curT]; return th && th.sim ? th : null; } catch (_) { return null; } };
  const specOf = th => { try { const w = wd(th.sim && th.sim.wid); const sp = (w && w.pack && w.pack.sim) || (w && w.sim240) || null; if (sp && sp.kind === "sim") { if (w && !w.sim240) w.sim240 = sp; return sp; } return null; } catch (_) { return null; } };
  const st240 = th => { th.s240 = th.s240 || { fired: {}, knows: {}, cv: {}, rv: {}, world: {}, ptext: {}, profile: null, seeded: false }; return th.s240; };
  /* 开局：物品、文字属性、世界初始值 */
  function seed(th, sp) {
    const s = st240(th); if (s.seeded) return; s.seeded = true;
    try { const b = window.SIM229 && SIM229.st(th); if (b) (sp.items || []).forEach(i => { const G = b.bag[i.g] || (b.bag[i.g] = {}); G[i.n] = { n: i.c || 1, d: i.d || "" }; }); } catch (_) {}
    (sp.ptext || []).forEach(a => { s.ptext[a.k] = a.v || ""; });
    if (sp.world) { if (sp.world.initTime) s.world.time = sp.world.initTime; if (sp.world.initPlace) s.world.place = sp.world.initPlace; }
    try { save(); } catch (_) {}
  }
  const num = v => Number(String(v).replace(/[^\d.-]/g, "")) || 0;
  const cmp = (a, op, b) => op === ">=" ? a >= b : op === "<=" ? a <= b : op === ">" ? a > b : op === "<" ? a < b : a == b;
  function findChar(th, name) { return (th.cast || []).find(id => { const n = nm(id); return n && name && (n === name || n.indexOf(name) >= 0 || name.indexOf(n) >= 0); }); }
  function attrOf(th, id, a) { const s = st240(th), b = window.SIM229 && SIM229.st(th); if (/好感|affection/i.test(a) && b && b.chars[id]) return b.chars[id].aff || 0; if (/戒备|wariness/i.test(a) && b && b.chars[id]) return b.chars[id].guard || 0; return num(((s.cv[id] || {})[a])); }
  function condOk(th, c, lastMe) {
    const b = window.SIM229 && SIM229.st(th), s = st240(th), hud = th.status || {};
    const t = c.t || "stat", v = c.v;
    if (t === "stat") { const o = b && b.me.stats.find(x => x.k === c.a); return !!o && cmp(Number(o.v) || 0, c.op || ">=", num(v)); }
    if (t === "aff") { const [n, a] = String(c.a || "").split(/[·.:：]/); const id = findChar(th, (n || "").trim()); return !!id && cmp(attrOf(th, id, (a || T("好感", "Affection")).trim()), c.op || ">=", num(v)); }
    if (t === "place") return String(s.world.place || hud.place || "").indexOf(v) >= 0;
    if (t === "time") return String(s.world.time || hud.time || "").indexOf(v) >= 0;
    if (t === "item") return !!b && Object.keys(b.bag).some(g => b.bag[g][v]);
    if (t === "turn") return (th.msgs || []).filter(m => m.who === "me").length >= num(v);
    if (t === "kw") return String(lastMe || "").indexOf(v) >= 0;
    return false;
  }
  function applyStat(th, txt) {
    const b = window.SIM229 && SIM229.st(th), s = st240(th); if (!txt) return;
    String(txt).split(/[，,；;]/).forEach(part => {
      const m = part.trim().match(/^(.+?)\s*([+-]\s*\d+)$/); if (!m) return;
      const key = m[1].trim(), d = num(m[2].replace(/\s/g, ""));
      if (/[·.:：]/.test(key)) { const [n, a] = key.split(/[·.:：]/); const id = findChar(th, n.trim()); if (!id) return; if (b && /好感|affection/i.test(a)) { const o = b.chars[id] || (b.chars[id] = { aff: 30, guard: 40 }); o.aff = Math.max(0, Math.min(100, (o.aff || 0) + d)); o.d_aff = d; b.upd.chars = 1; } else { s.cv[id] = s.cv[id] || {}; s.cv[id][a.trim()] = num(s.cv[id][a.trim()]) + d; } return; }
      const o = b && b.me.stats.find(x => x.k === key); if (o) { o.v = o.max ? Math.max(0, Math.min(o.max, o.v + d)) : Math.max(0, o.v + d); o.last = d; b.upd.me = 1; }
    });
  }
  function fireEvents(th, sp) {
    const s = st240(th); let lastMe = ""; for (let i = th.msgs.length - 1; i >= 0; i--) if (th.msgs[i].who === "me") { lastMe = String(th.msgs[i].txt || ""); break; }
    const out = [];
    (sp.triggers || []).forEach((x, i) => {
      const key = x.name || ("ev" + i); if (s.fired[key] && !x.repeat) return;
      const conds = (x.conds || []).filter(c => c && (c.v !== "" || c.t === "turn"));
      if (!conds.length || !conds.every(c => condOk(th, c, lastMe))) return;
      s.fired[key] = (s.fired[key] || 0) + 1;
      applyStat(th, x.stat);
      if (x.give) { try { const b = SIM229.st(th); const G = b.bag[T("剧情物品", "Story items")] || (b.bag[T("剧情物品", "Story items")] = {}); const o = G[x.give] || (G[x.give] = { n: 0, d: "" }); o.n++; b.upd.bag = 1; } catch (_) {} }
      if (x.img) { try { th.sim.bg = x.img; (window.SCENE_FILES = window.SCENE_FILES || {})["sim240:" + x.img] = x.img; } catch (_) {} }
      if (x.story) out.push((x.name ? "「" + x.name + "」" : "") + x.story);
      try { track && track("sim240_event", { k: key }); } catch (_) {}
    });
    if (out.length) { try { save(); } catch (_) {} }
    return out;
  }
  function rule240(th, sp) {
    const s = st240(th), parts = [];
    parts.push("SIMULATOR SPEC (sim240) — this is an author-built simulator. Follow the author's world exactly.");
    if (sp.rhythm) parts.push("TIME PACE: " + sp.rhythm);
    const wf = sp.world || {}, fields = ["time", "date", "place", "region", "weather"].filter(k => wf[k]);
    if (fields.length) parts.push("WORLD STATUS fields to track: " + fields.join(", ") + ". Current: " + fields.map(k => k + "=" + (s.world[k] || "?")).join("; ") + ".");
    if (s.profile) parts.push("PLAYER PROFILE (the player created this; keep it consistent): " + Object.keys(s.profile).map(k => k + ": " + (s.profile[k] || "(AI decides)")).join("; ") + ".");
    if ((sp.ptext || []).length) parts.push("PLAYER TEXT ATTRIBUTES: " + (sp.ptext || []).map(a => a.k + "=" + (s.ptext[a.k] || "?")).join("; ") + ".");
    const ca = (sp.cattrs || []).filter(a => !/好感|戒备|affection|wariness/i.test(a.name));
    if (ca.length) parts.push("CHARACTER ATTRIBUTES (author-defined, besides affection/wariness): " + ca.map(a => a.name + (a.type === "text" ? " (text)" : " (" + (a.min || 0) + "–" + (a.max || 100) + ")")).join(", ") + ". Current: " + (th.cast || []).map(id => s.cv[id] ? nm(id) + " " + Object.keys(s.cv[id]).map(k => k + "=" + s.cv[id][k]).join(",") : "").filter(Boolean).join("; ") + ".");
    if ((sp.rels || []).length) parts.push("RELATIONSHIP FIELDS: " + sp.rels.map(a => a.name).join(", ") + " — track them between the player and characters AND between characters.");
    const kn = (th.cast || []).map(id => (s.knows[id] || []).length ? nm(id) + " knows: " + s.knows[id].slice(-8).join(" / ") : "").filter(Boolean);
    parts.push("CHARACTER KNOWLEDGE — each character only knows what they witnessed or were told. If the player told only one character something, the others do NOT know it unless someone tells them in the story." + (kn.length ? " " + kn.join(" | ") : ""));
    if ((sp.opts || []).length) parts.push("CHOICE STYLES for opts: " + sp.opts.map(o => o.cmd + (o.ex ? " (e.g. " + o.ex + ")" : "")).join("; ") + ".");
    parts.push("Add ONE more top-level key \"sim240\":{\"world\":{" + fields.map(k => "\"" + k + "\":\"...\"").join(",") + "},\"cv\":{\"<cast id>\":{\"<attribute>\":<value>}},\"rel\":[{\"a\":\"<cast id or player>\",\"b\":\"<cast id or player>\"," + (sp.rels || []).map(a => "\"" + a.name + "\":<value>").join(",") + "}],\"ptext\":{\"<text attribute>\":\"...\"},\"know\":{\"<cast id>\":[\"new fact this character learned this turn\"]}} — only include what changed.");
    try { const r = window.S253 && S253.rule(); if (r) parts.push(r); } catch (_) {}
    return "\n\n" + parts.join("\n");
  }
  function apply240(th, x) {
    if (!x || typeof x !== "object") return; const s = st240(th);
    try {
      if (x.world && typeof x.world === "object") Object.keys(x.world).forEach(k => { if (x.world[k]) s.world[k] = String(x.world[k]).slice(0, 60); });
      if (x.cv && typeof x.cv === "object") Object.keys(x.cv).forEach(id => { if (!(th.cast || []).includes(id)) return; s.cv[id] = Object.assign(s.cv[id] || {}, x.cv[id]); });
      if (Array.isArray(x.rel)) x.rel.slice(0, 12).forEach(r => { if (!r || !r.a || !r.b) return; const k = r.a + "→" + r.b; s.rv[k] = Object.assign(s.rv[k] || {}, r); });
      if (x.ptext && typeof x.ptext === "object") Object.keys(x.ptext).forEach(k => { s.ptext[k] = String(x.ptext[k]).slice(0, 80); });
      if (x.know && typeof x.know === "object") Object.keys(x.know).forEach(id => { if (!(th.cast || []).includes(id) || !Array.isArray(x.know[id])) return; s.knows[id] = (s.knows[id] || []).concat(x.know[id].map(f => String(f).slice(0, 80))).slice(-16); });
      try { const b = SIM229.st(th); b.upd.chars = 1; } catch (_) {}
    } catch (_) {}
  }
  const inst240 = () => {
    if (!SAMPLE || typeof SAMPLE.json !== "function" || SAMPLE.__s240) return;
    const J0 = SAMPLE.json;
    SAMPLE.json = async function (input, opts) {
      const th = cur(), sp = th && specOf(th); let on = false;
      try {
        if (sp && typeof input === "string" && /"beats"\s*:/.test(input) && input.indexOf("(sim240)") < 0) {
          seed(th, sp);
          const ev = fireEvents(th, sp);
          input += rule240(th, sp) + (ev.length ? "\n\nEVENT — MUST HAPPEN THIS TURN (author-scripted; perform it fully and naturally, in character): " + ev.join(" ／ ") : "");
          on = true; opts = Object.assign({}, opts || {}); opts.maxTokens = Math.max(Number(opts.maxTokens) || 0, 4000);
        }
      } catch (_) { on = false; }
      const r = await J0.call(this, input, opts);
      try { if (on && r && r.sim240) { apply240(th, r.sim240); try { save(); } catch (_) {} } } catch (_) {}
      return r;
    };
    SAMPLE.__s240 = 1;
  };
  setInterval(inst240, 700); inst240();

  /* 面板补充：作者定义的角色属性、角色之间的关系、文字属性、世界状态 */
  function enrich() {
    try {
      const th = cur(), sp = th && specOf(th); if (!sp) return; const s = st240(th);
      const p = document.querySelector(".sheet .s229p"); if (!p || p.dataset.s240) return; p.dataset.s240 = "1";
      const h = (p.querySelector("h3") || {}).textContent || "";
      if (/🧍/.test(h)) {
        const wf = sp.world || {}, rows = ["time", "date", "place", "region", "weather"].filter(k => wf[k] && s.world[k]).map(k => '<div class="kv"><b>' + ({ time: T("时间", "Time"), date: T("日期", "Date"), place: T("地点", "Place"), region: T("地区", "Region"), weather: T("天气", "Weather") })[k] + "</b>" + E(s.world[k]) + "</div>").join("");
        const tx = (sp.ptext || []).map(a => '<div class="kv"><b>' + E(a.k) + "</b>" + E(s.ptext[a.k] || "—") + "</div>").join("");
        const pf = s.profile ? Object.keys(s.profile).map(k => '<div class="kv"><b>' + E(k) + "</b>" + E(s.profile[k] || "—") + "</div>").join("") : "";
        p.insertAdjacentHTML("beforeend", (rows ? '<div class="sec">' + T("世界状态", "World") + "</div>" + rows : "") + (tx ? '<div class="sec">' + T("身份与状态", "Status") + "</div>" + tx : "") + (pf ? '<div class="sec">' + T("建档", "Profile") + "</div>" + pf : ""));
      }
      if (/👥/.test(h)) p.querySelectorAll(".card").forEach(card => {
        const n = (card.querySelector("h4") || {}).textContent || ""; const id = findChar(th, n.split("·")[0].trim()); if (!id || !s.cv[id]) return;
        card.insertAdjacentHTML("beforeend", Object.keys(s.cv[id]).map(k => '<div class="kv"><b>' + E(k) + "</b>" + E(s.cv[id][k]) + "</div>").join("") + ((s.knows[id] || []).length ? '<div class="kv"><b>' + T("知道的事", "Knows") + "</b>" + E(s.knows[id].slice(-4).join("；")) + "</div>" : ""));
      });
      if (/🕸/.test(h)) { const ks = Object.keys(s.rv).filter(k => !/player|玩家/i.test(k)); if (ks.length) p.insertAdjacentHTML("beforeend", '<div class="sec">' + T("角色之间", "Between characters") + "</div>" + ks.map(k => { const r = s.rv[k]; const [a, b] = k.split("→"); return '<div class="kv"><b>' + E(nm(a)) + " → " + E(nm(b)) + "</b>" + E(Object.keys(r).filter(x => x !== "a" && x !== "b").map(x => x + " " + r[x]).join(" · ")) + "</div>"; }).join("")); }
    } catch (_) {}
  }
  /* 作者的快捷指令替换默认的五个 */
  function cmds() {
    try { const th = cur(), sp = th && specOf(th); if (!sp || !(sp.cmds || []).length) return; const box = document.querySelector(".s229c .cmd"); if (!box || box.dataset.s240) return; box.dataset.s240 = "1"; box.innerHTML = sp.cmds.map(c => '<button data-s229d="（' + E(c) + '）">' + E(c) + "</button>").join(""); } catch (_) {}
  }
  /* 开局建档表单 */
  function profileForm(th, sp) {
    const s = st240(th); if (s.profile || s.formShown || !sp.profile || sp.profile.on === false) return;
    s.formShown = true;
    const fs = (sp.profile.fields || []).filter(f => f && f.name);
    if (window.S254 && S254.form(th, sp, fs)) return;
    const h = '<div class="stack ss240pf" style="gap:10px"><h3 style="margin:0">🪪 ' + T("建立你的档案", "Create your profile") + '</h3><p class="faint" style="margin:0">' + T("填好后进入世界。留空的项目由 AI 按世界设定来写。", "Empty fields are written by AI.") + "</p>"
      + '<label><div class="faint" style="font-size:12px">' + T("名字", "Name") + '</div><input class="ss240in" data-pf="' + E(T("名字", "Name")) + '" style="width:100%;padding:9px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);color:inherit" value="' + E((th.persona && th.persona.name) || "") + '"></label>'
      + fs.map(f => '<label><div class="faint" style="font-size:12px">' + E(f.name) + "</div>" + (f.kind === "pick" ? '<select class="ss240in" data-pf="' + E(f.name) + '" style="width:100%;padding:9px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);color:inherit"><option value="">' + T("（让 AI 决定）", "(AI decides)") + "</option>" + String(f.options || "").split(/[\/／|、]/).map(o => o.trim()).filter(Boolean).map(o => "<option>" + E(o) + "</option>").join("") + "</select>" : '<input class="ss240in" data-pf="' + E(f.name) + '" placeholder="' + E(f.hint || "") + '" style="width:100%;padding:9px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);color:inherit">') + "</label>").join("")
      + '<button class="btn btn-p btn-block" data-pfok="1">' + T("进入世界", "Enter") + "</button></div>";
    try { sheet(h); } catch (_) {}
  }
  window.addEventListener("click", e => {
    if (!e.target.closest || !e.target.closest("[data-pfok]")) return;
    e.preventDefault(); e.stopPropagation();
    const th = cur(); if (!th) return; const s = st240(th); const pf = {};
    document.querySelectorAll(".ss240pf .ss240in").forEach(el => { pf[el.dataset.pf] = String(el.value || "").trim(); });
    s.profile = pf; const name = pf[T("名字", "Name")]; if (name) { th.persona = th.persona || {}; th.persona.name = name; }
    try { const ov = document.getElementById("s254"); if (ov) { const img = ov.dataset.img; if (img) { th.persona = th.persona || {}; th.persona.avatar = img; } ov.remove(); } } catch (_) {}
    try { save(); } catch (_) {} try { closeSheet(); } catch (_) {}
    toastS(T("档案已建好，开始吧", "Profile saved — let's go"));
  }, true);

  /* 模拟器作品：打开时直接进模拟器介绍 */
  if (typeof window.openStory === "function") {
    const O = window.openStory;
    const wrapped = function (wid) {
      try {
        const w = wd(wid), sp = (w && w.pack && w.pack.sim) || (w && w.sim240);
        if (sp && sp.kind === "sim" && window.SIM184 && typeof SIM184.pick === "function") {
          const pk0 = w.pack || {}, cover = (pk0.assets && pk0.assets.cover) || w.cover || "";
          if (window.S253 && S253.open(wid)) return;
          sheet('<div class="stack" style="gap:10px">' + (cover ? '<div style="height:200px;border-radius:14px;background:url(\'' + E(cover) + '\') center/cover"></div>' : "") + '<h3 style="margin:0">' + (sp.gk ? "🎮 " : "🎲 ") + E((typeof Lz === "function" ? Lz(w.title) : w.title) || "") + '</h3><p class="faint" style="line-height:1.7;white-space:pre-wrap;margin:0">' + E(String((pk0.meta && pk0.meta.premise) || (w.premise && typeof Lz === "function" ? Lz(w.premise) : "") || "").slice(0, 600)) + "</p>"
            + '<div class="faint" style="font-size:12.5px">' + (sp.gk ? T("AI 文字游戏 · 作者设计规则，AI 实时演出", "AI text game · designed by the author") : T("模拟器 · 数值、角色、关系、事件由作者设计；AI 演出剧情", "Simulator · designed by the author")) + "</div>"
            + '<button class="btn btn-p btn-block" data-s240go="' + E(wid) + '">▶ ' + T("开始游戏", "Start") + '</button><button class="btn btn-g btn-block" data-s240story="' + E(wid) + '">' + T("看作品详情", "Details") + "</button></div>");
          return;
        }
      } catch (_) {}
      return O.apply(this, arguments);
    };
    window.openStory = wrapped; try { openStory = wrapped; } catch (_) {}
    window.addEventListener("click", e => {
      const t = e.target; if (!t.closest) return; let x;
      if ((x = t.closest("[data-s240go]"))) { e.preventDefault(); e.stopPropagation(); const wid = x.dataset.s240go; try { closeSheet(); } catch (_) {} setTimeout(() => { try { const w2 = wd(wid), sp2 = (w2 && w2.pack && w2.pack.sim) || (w2 && w2.sim240); if (sp2 && ((sp2.game && sp2.game.html) || sp2.std || sp2.gk) && window.ENGINE246) window.ENGINE246.open(wid); else SIM184.pick(wid); } catch (_) {} }, 200); return; }
      if ((x = t.closest("[data-s240story]"))) { e.preventDefault(); e.stopPropagation(); try { closeSheet(); } catch (_) {} setTimeout(() => { try { O(x.dataset.s240story); } catch (_) {} }, 200); }
    }, true);
  }

  /* 存档 / 读档（平行线） */
  const SAVES = () => { S.saves240 = S.saves240 || {}; return S.saves240; };
  function savePanel() {
    const th = cur(); if (!th) return; const list = SAVES()[th.id] || [];
    sheet('<div class="stack" style="gap:8px"><h3 style="margin:0">💾 ' + T("存档 / 读档", "Save / Load") + '</h3><p class="faint" style="margin:0;line-height:1.6">' + T("存档会连同数值、关系、物品、角色记忆一起保存。读档会开出一条「平行线」，原来的进度不受影响 —— 可以体验另一种人生。最多 6 个。", "Saves include stats, bonds, items and memories. Loading opens a parallel line.") + "</p>"
      + '<button class="btn btn-p btn-block" data-sv240="1">＋ ' + T("存一个档", "Save now") + "</button>"
      + (list.length ? list.map((x, i) => '<div class="card" style="display:flex;gap:8px;align-items:center"><div class="grow"><b>' + E(x.label) + '</b><div class="faint" style="font-size:12px">' + new Date(x.at).toLocaleString() + " · " + x.n + T(" 条对话", " lines") + '</div></div><button class="btn btn-sm" data-ld240="' + i + '">' + T("读档", "Load") + '</button><button class="btn btn-g btn-sm" data-rm240="' + i + '">' + T("删除", "Delete") + "</button></div>").join("") : '<p class="faint">' + T("还没有存档。", "No saves yet.") + "</p>") + "</div>");
  }
  window.addEventListener("click", e => {
    const t = e.target; if (!t.closest) return; let x; const th = cur();
    if (t.closest("[data-sv240o]")) { e.preventDefault(); e.stopPropagation(); try { closeSheet(); } catch (_) {} setTimeout(savePanel, 150); return; }
    if (!th) return;
    if (t.closest("[data-sv240]")) {
      e.preventDefault(); e.stopPropagation(); const L = SAVES()[th.id] = SAVES()[th.id] || [];
      const snap = JSON.parse(JSON.stringify({ msgs: (th.msgs || []).slice(-80), s229: th.s229, s240: th.s240, status: th.status, love: th.love, sim: th.sim, mem: th.mem, cast: th.cast, persona: th.persona, title: th.title, kind: th.kind, rounds: th.rounds, tasks: th.tasks }));
      const hud = th.status || {};
      L.unshift({ at: Date.now(), n: snap.msgs.length, label: T("第 ", "Day ") + ((th.sim && th.sim.day) || 1) + T(" 天 · ", " · ") + (hud.place || hud.time || T("存档", "Save")), snap }); SAVES()[th.id] = L.slice(0, 6);
      try { save(); } catch (_) {} toastS(T("已存档", "Saved")); savePanel(); return;
    }
    if ((x = t.closest("[data-ld240]"))) {
      e.preventDefault(); e.stopPropagation(); const L = SAVES()[th.id] || []; const it = L[+x.dataset.ld240]; if (!it) return;
      const now = Date.now(), id = "s:" + ((th.sim && th.sim.wid) || "x") + ":" + now;
      const nth = Object.assign({}, th, JSON.parse(JSON.stringify(it.snap)), { id, at: now });
      const k = Object.values(S.threads).filter(t2 => t2.sim && t2.sim.wid === (th.sim && th.sim.wid)).length;
      nth.title = String(it.snap.title || th.title).replace(/ · 平行线\d+$/, "") + T(" · 平行线", " · Line ") + k;
      S.threads[id] = nth; try { save(); } catch (_) {} try { closeSheet(); } catch (_) {}
      try { openThread(id); } catch (_) {} toastS(T("已读档：这是一条平行线，原来的进度还在", "Loaded as a parallel line")); return;
    }
    if ((x = t.closest("[data-rm240]"))) { e.preventDefault(); e.stopPropagation(); const L = SAVES()[th.id] || []; L.splice(+x.dataset.rm240, 1); try { save(); } catch (_) {} savePanel(); }
  }, true);
  try {
    if (window.SHEET && typeof SHEET.add === "function") SHEET.add("menu", "sim240", "top", function () {
      return cur() ? '<button class="opt" data-sv240o="1"><span class="ic">💾</span><span class="grow"><b>' + T("存档 / 读档", "Save / Load") + "</b><span>" + T("连同数值、关系、物品、记忆一起存；读档开一条平行线", "Parallel lines") + "</span></span></button>" : "";
    });
  } catch (_) {}

  function tick() {
    entry(); enrich(); cmds();
    const th = cur(), sp = th && specOf(th);
    if (sp) { seed(th, sp); if ((th.msgs || []).filter(m => m.who === "me").length === 0) setTimeout(() => { const t2 = cur(); if (t2 === th && !document.querySelector(".sheet .ss240pf") && !document.querySelector(".s229g")) profileForm(th, sp); }, 1500); }
  }
  if (window.UI && typeof UI.add === "function") UI.add("sim240", tick);
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; tick(); }, 350); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
  /* 2026-12-03 场景图接进普通模拟器的聊天背景：作者在「⑦ 美化」上传的场景图，地点里出现关键词就换成这张 */
  const scene240 = () => {
    try {
      const th = cur(); if (!th || !th.sim) return;
      try { const av = th.persona && th.persona.avatar, head = document.querySelector("#s-chat .chead"); if (av && head && !head.querySelector(".s254me")) (head.querySelector(".row") || head).insertAdjacentHTML("afterbegin", '<img class="s254me" alt="" src="' + av + '" style="width:30px;height:30px;border-radius:50%;object-fit:cover;border:1px solid rgba(232,194,126,.6);margin-left:6px;flex:none">'); } catch (_) {}
      const sp = specOf(th); if (!sp || !(sp.scenes || []).length) return;
      const s = st240(th), w = (s && s.world) || {};
      const loc = [w.place, th.status && th.status.place, w.region].filter(Boolean).join(" ");
      let img = ""; if (loc) (sp.scenes || []).forEach(x => { if (!img && x && x.kw && x.img && loc.indexOf(x.kw) >= 0) img = x.img; });
      if (!img && !th.sim.bg && !(th.sim.bgs || []).length) { const x = (sp.scenes || []).find(y => y && y.img && !y.kw); if (x) img = x.img; }
      if (!img || (th.sim.bg === img && th.sim.sc240 === img)) return;
      th.sim.sc240 = img; const key = "sim240:" + img;
      (window.SCENE_FILES = window.SCENE_FILES || {})[key] = img; th.sim.bg = img;
      if (typeof sceneBg === "function") sceneBg(th, key);
    } catch (_) {}
  };
  setInterval(scene240, 1200);
  window.SIM240 = { packOf, specOf, fireEvents, st240 };
})();

/* ===== 2026-12-02 创作者主页 + 关注（author240）=====
   老板：创作者主页咱们也没做（参考 Rubii 的作者页）。
   ⇒ 作品详情页上作者名字可以点 → 打开创作者主页：头像、名字、作品数 / 总播放 / 获赞 / 粉丝 / 关注，「＋ 关注」按钮，作品列表（模拟器作品有 🎲 标）。
     「创作」页加「👤 我的创作者主页」，作者可以看自己的数据；「我关注的创作者」列表。
     后台「创作者」页用的是同一套数据。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const T = (a, b) => Z() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const N = n => { n = Number(n) || 0; return n >= 10000 ? (n / 10000).toFixed(1).replace(/\.0$/, "") + T("万", "w") : n >= 1000 && !Z() ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "k" : String(n); };
  const toastS = m => { try { toast(m); } catch (_) {} };
  const css = document.createElement("style");
  css.textContent = "#au240{position:absolute;inset:0;z-index:80;background:var(--bg,#0f0c16);color:var(--ink,#f2eef8);overflow-y:auto}"
    + "#au240 .top{position:sticky;top:0;display:flex;align-items:center;gap:8px;padding:12px 14px;background:inherit;z-index:2}#au240 .top button{font:inherit;border:0;background:transparent;color:inherit;font-size:20px;cursor:pointer;padding:2px 8px}"
    + "#au240 .hero{display:flex;flex-direction:column;align-items:center;gap:8px;padding:6px 16px 16px;text-align:center}#au240 .av{width:84px;height:84px;border-radius:50%;background:linear-gradient(135deg,#8b5cf6,#ec78a0) center/cover;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:700;color:#fff}"
    + "#au240 h2{margin:4px 0 0;font-size:20px}#au240 .nums{display:flex;gap:22px;justify-content:center;margin:6px 0}#au240 .nums div{display:flex;flex-direction:column;align-items:center}#au240 .nums b{font-size:17px}#au240 .nums small{font-size:11.5px;opacity:.6}"
    + "#au240 .fb{font:inherit;font-size:14px;font-weight:600;padding:9px 28px;border-radius:999px;border:0;background:#8b5cf6;color:#fff;cursor:pointer}#au240 .fb.on{background:transparent;border:1px solid rgba(255,255,255,.3);color:inherit}"
    + "#au240 .sec{padding:4px 16px;font-weight:700;font-size:15px}#au240 .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px;padding:10px 16px 40px}"
    + "#au240 .grid button{font:inherit;color:inherit;text-align:left;border:0;background:transparent;padding:0;cursor:pointer;display:flex;flex-direction:column;gap:4px}#au240 .grid .im{aspect-ratio:3/4;border-radius:12px;background:#1b1626 center/cover;position:relative}"
    + "#au240 .grid .im em{position:absolute;left:6px;top:6px;font-style:normal;font-size:11px;padding:2px 7px;border-radius:999px;background:rgba(0,0,0,.55);color:#fff}#au240 .grid b{font-size:13.5px;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}#au240 .grid small{font-size:11.5px;opacity:.6}"
    + ".au240lnk{cursor:pointer;text-decoration:underline;text-decoration-style:dotted;text-underline-offset:3px}"
    + ".au240card{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:14px 16px;border-radius:16px;border:1px solid rgba(120,200,255,.35);background:linear-gradient(135deg,rgba(120,200,255,.14),rgba(139,92,246,.08));color:inherit;font:inherit;cursor:pointer}.au240card i{font-style:normal;font-size:24px}.au240card b{display:block;font-size:15px}.au240card small{display:block;opacity:.7;font-size:12px;margin-top:2px}.au240card em{margin-left:auto;font-style:normal}";
  document.head.appendChild(css);
  let CUR = null;
  window.MIRU_AUTHOR240_CUR = () => CUR;
  async function openAuthor(aid) {
    if (!aid) return;
    let box = document.getElementById("au240"); if (!box) { box = document.createElement("div"); box.id = "au240"; (document.querySelector("#dev") || document.body).appendChild(box); }
    box.innerHTML = '<div class="top"><button data-au240x="1">‹</button></div><div class="hero"><div class="av">…</div></div>';
    try {
      const r = await capi("/works?author=" + encodeURIComponent(aid));
      if (!r || !r.ok) { box.innerHTML = '<div class="top"><button data-au240x="1">‹</button></div><p style="padding:20px;opacity:.7">' + T("打不开这个创作者主页", "Couldn't open this page") + "</p>"; return; }
      CUR = r.j; paint();
      try { track && track("author240", { open: 1, self: r.j.self ? 1 : 0 }); } catch (_) {}
    } catch (_) {}
  }
  function paint() {
    const box = document.getElementById("au240"); if (!box || !CUR) return; const d = CUR, a = d.author || {};
    const ini = String(a.name || "M").trim().charAt(0).toUpperCase();
    box.innerHTML = '<div class="top"><button data-au240x="1">‹</button><span style="flex:1;font-weight:600">' + E(a.name) + '</span></div><div class="hero"><div class="av"' + (a.avatar ? ' style="background-image:url(\'' + E(a.avatar) + '\')"' : "") + ">" + (a.avatar ? "" : E(ini)) + "</div><h2>" + E(a.name) + (a.official ? " ✔" : "") + "</h2>"
      + (d.level ? '<button class="lv241" data-lv241="1">' + E(d.level.icon) + " Lv" + d.level.lv + " " + E(Z() ? d.level.zh : d.level.en) + "</button>" : "")
      + '<div class="nums"><div><b>' + N(d.totals.works) + "</b><small>" + T("作品", "Stories") + "</small></div><div><b>" + N(d.totals.plays) + "</b><small>" + T("播放", "Plays") + "</small></div><div><b>" + N(d.totals.likes) + "</b><small>" + T("获赞", "Likes") + "</small></div><div><b>" + N(d.followers) + "</b><small>" + T("粉丝", "Followers") + "</small></div><div><b>" + N(d.following) + "</b><small>" + T("关注", "Following") + "</small></div></div>"
      + (d.self ? '<div style="font-size:12.5px;opacity:.65">' + T("这是你的创作者主页，别人看到的就是这样", "This is how others see your page") + "</div>" : '<button class="fb' + (d.followed ? " on" : "") + '" data-au240f="1">' + (d.followed ? T("已关注", "Following") : T("＋ 关注", "＋ Follow")) + "</button>") + "</div>"
      + '<div class="sec">' + T("作品", "Stories") + " · " + d.works.length + "</div>"
      + (d.works.length ? '<div class="grid">' + d.works.map(w => '<button data-cwork="' + E(w.id) + '" data-au240w="1"><div class="im"' + (w.cover ? ' style="background-image:url(\'' + E(w.cover) + '\')"' : "") + ">" + (w.sim ? "<em>🎲 " + T("模拟器", "Sim") + "</em>" : w.featured ? "<em>★ " + T("精选", "Pick") + "</em>" : "") + "</div><b>" + E(w.title) + "</b><small>▶ " + N(w.plays) + " · ♥ " + N(w.likes) + "</small></button>").join("") + "</div>" : '<p style="padding:10px 16px;opacity:.6">' + T("还没有公开的作品", "No public stories yet") + "</p>");
  }
  async function follow() {
    if (!CUR) return; let tk = ""; try { tk = cloudInfo().token; } catch (_) {}
    if (!tk) return toastS(T("登录后才能关注", "Sign in to follow"));
    const op = CUR.followed ? "unfollow" : "follow";
    try { const r = await capi("/works", { json: { op, author: CUR.author.id } }); if (r && r.ok) { CUR.followed = r.j.followed; CUR.followers = r.j.followers; paint(); toastS(CUR.followed ? T("已关注，TA 发新作品你会在这里看到", "Following") : T("已取消关注", "Unfollowed")); } else toastS((r && r.j && r.j.error) || T("没成功", "Failed")); } catch (_) {}
  }
  async function followingList() {
    let tk = ""; try { tk = cloudInfo().token; } catch (_) {}
    if (!tk) return toastS(T("请先登录", "Please sign in"));
    const r = await capi("/works?following=1"); const L = (r && r.ok && r.j.following) || [];
    try { sheet('<div class="stack" style="gap:8px"><h3 style="margin:0">' + T("我关注的创作者", "Creators I follow") + "</h3>" + (L.length ? L.map(x => '<button class="opt" data-au240="' + E(x.author_id) + '"><span class="ic">👤</span><span class="grow"><b>' + E(x.name || T("创作者", "Creator")) + "</b><span>" + x.works + T(" 部作品", " stories") + "</span></span></button>").join("") : '<p class="faint">' + T("还没有关注任何创作者。在作品详情里点作者名字就能进 TA 的主页关注。", "Not following anyone yet.") + "</p>") + "</div>"); } catch (_) {}
  }
  window.MIRU_AUTHOR240 = openAuthor;
  window.addEventListener("click", e => {
    const t = e.target; if (!t.closest) return; let x;
    if (t.closest("[data-au240x]")) { e.preventDefault(); const b = document.getElementById("au240"); if (b) b.remove(); return; }
    if (t.closest("[data-au240f]")) { e.preventDefault(); e.stopPropagation(); follow(); return; }
    if (t.closest("[data-au240w]")) { setTimeout(() => { const b = document.getElementById("au240"); if (b) b.remove(); }, 600); return; }
    if (t.closest("[data-au240me]")) { e.preventDefault(); e.stopPropagation(); let tk = ""; try { tk = cloudInfo().token; } catch (_) {} if (!tk) return toastS(T("请先登录", "Please sign in")); openAuthor("me"); return; }
    if (t.closest("[data-au240fl]")) { e.preventDefault(); e.stopPropagation(); followingList(); return; }
    if ((x = t.closest("[data-au240]"))) { e.preventDefault(); e.stopPropagation(); try { closeSheet(); } catch (_) {} openAuthor(x.dataset.au240); }
  }, true);
  /* 作品详情页：作者名字变成链接（社区作品才有作者主页） */
  const AID = {};
  async function authorOf(cid) {
    if (AID[cid] !== undefined) return AID[cid];
    AID[cid] = null;
    try { const r = await capi("/works?id=" + encodeURIComponent(cid)); if (r && r.ok && r.j.author_id) AID[cid] = r.j.author_id; } catch (_) {}
    return AID[cid];
  }
  function decorate() {
    try {
      document.querySelectorAll("[data-fav]").forEach(b => {
        const sp = b.previousElementSibling; if (!sp || sp.dataset.au240d || !sp.classList.contains("sm")) return; sp.dataset.au240d = "1";
        const w = wd(b.dataset.fav); const cid = w && w.community; if (!cid) return;
        authorOf(cid).then(aid => { if (!aid) return; sp.classList.add("au240lnk"); sp.setAttribute("data-au240", aid); sp.title = T("看作者主页", "Creator page"); if (!/›$/.test(sp.textContent)) sp.textContent = sp.textContent + " ›"; });
      });
      const host = document.querySelector(".cre172");
      if (host && !host.querySelector(".au240card")) {
        const b = document.createElement("button"); b.className = "au240card"; b.setAttribute("data-au240me", "1");
        b.innerHTML = "<i>👤</i><span><b>" + T("我的创作者主页", "My creator page") + "</b><small>" + T("作品、播放、获赞、粉丝 —— 别人看到的样子", "Stories, plays, likes, followers") + "</small></span><em>›</em>";
        const ref = host.querySelector(".ss240card") || host.querySelector(".g225card"); if (ref) ref.insertAdjacentElement("afterend", b); else host.appendChild(b);
        const f = document.createElement("button"); f.className = "au240card"; f.setAttribute("data-au240fl", "1"); f.style.borderColor = "rgba(255,255,255,.14)"; f.style.background = "transparent";
        f.innerHTML = "<i>⭐</i><span><b>" + T("我关注的创作者", "Creators I follow") + "</b></span><em>›</em>";
        b.insertAdjacentElement("afterend", f);
      }
    } catch (_) {}
  }
  if (window.UI && typeof UI.add === "function") UI.add("author240", decorate);
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; decorate(); }, 400); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
})();

/* ===== 2026-12-02 渠道归因（acq241）+ 创作者等级（level241）=====
   老板：后台要有留存、ROI 分析 → ROI 要知道用户从哪个渠道来：第一次打开时记下来源（投放链接的 utm_source / 广告点击 id / 来源网站），
         登录后发一条 acq 事件，后台「留存与 ROI」按它分渠道。
   老板：创作者是不是也可以升级，从新人创作者一直升级 → 8 级（🌱新人 → ✏️见习 → ⭐潜力 → 🔥人气 → 💎优质 → 🏅金牌 → 👑王牌 → 🌟殿堂），
         按创作值升级：上线作品、被选精选、播放、获赞、粉丝都加分。「我的作品」的徽章换成真实等级，点开看进度和升级规则；创作者主页也显示等级。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const T = (a, b) => Z() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const LS = { get: k => { try { return localStorage.getItem(k); } catch (_) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} } };
  /* ---- 渠道归因 ---- */
  try {
    if (!LS.get("miru_acq1")) {
      const P = new URLSearchParams(location.search), g = k => (P.get(k) || "").trim().toLowerCase().slice(0, 40);
      let src = g("utm_source"), med = g("utm_medium"), camp = (P.get("utm_campaign") || "").trim().slice(0, 60), paid = 0;
      if (!src) { if (P.get("gclid")) { src = "google"; paid = 1; } else if (P.get("fbclid")) { src = "meta"; paid = 1; } else if (P.get("ttclid")) { src = "tiktok"; paid = 1; } else if (P.get("twclid")) { src = "x"; paid = 1; } else if (P.get("msclkid")) { src = "bing"; paid = 1; } }
      let ref = ""; try { ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : ""; } catch (_) {}
      if (!src) {
        const cap = window.Capacitor && typeof Capacitor.getPlatform === "function" ? Capacitor.getPlatform() : "";
        if (ref && !/miru\.plus$/.test(ref)) src = /(^|\.)(google|bing|duckduckgo|yahoo|baidu|yandex|ecosia|brave)\./.test(ref + ".") ? "search" : /(facebook|instagram|t\.co|twitter|x\.com|reddit|tiktok|youtube|pinterest|discord|threads|tumblr|snapchat|linkedin)/.test(ref) ? "social" : "referral";
        else src = cap === "android" ? "android" : cap === "ios" ? "ios" : "direct";
      }
      LS.set("miru_acq1", JSON.stringify({ src, med, camp, paid, ref, lp: location.pathname.slice(0, 60), at: Date.now() }));
    }
  } catch (_) {}
  let tries = 0;
  const sendAcq = () => {
    try {
      if (++tries > 120) return clearInterval(acqT);
      let tk = ""; try { tk = cloudInfo().token || ""; } catch (_) {}
      if (!tk) return; const key = "miru_acq_sent", tag = String(tk).slice(-16);
      if (LS.get(key) === tag) return clearInterval(acqT);
      const a = JSON.parse(LS.get("miru_acq1") || "null"); if (!a) return clearInterval(acqT);
      track("acq", { src: a.src, med: a.med, camp: a.camp, paid: a.paid, ref: a.ref, lp: a.lp, first: a.at });
      try { if (typeof evFlush === "function") evFlush(); } catch (_) {}
      LS.set(key, tag); clearInterval(acqT);
    } catch (_) {}
  };
  const acqT = setInterval(sendAcq, 5000); setTimeout(sendAcq, 1500);

  /* ---- 创作者等级 ---- */
  const css = document.createElement("style");
  css.textContent = ".lv241{font:inherit;font-size:13px;font-weight:600;padding:5px 12px;border-radius:999px;border:1px solid rgba(238,111,151,.45);background:rgba(238,111,151,.12);color:inherit;cursor:pointer}"
    + ".lv241s .bar{height:10px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden}.lv241s .bar i{display:block;height:100%;background:linear-gradient(90deg,#8b5cf6,#ee6f97)}"
    + ".lv241s .lad{display:flex;flex-direction:column;gap:6px}.lv241s .lad div{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.04);font-size:13.5px}.lv241s .lad div.on{background:rgba(238,111,151,.16);border:1px solid rgba(238,111,151,.45)}.lv241s .lad div.past{opacity:.55}.lv241s .lad b{flex:1}.lv241s .lad small{opacity:.6}"
    + ".lv241s .rules{display:grid;grid-template-columns:1fr 1fr;gap:6px}.lv241s .rules span{font-size:12.5px;padding:7px 9px;border-radius:10px;background:rgba(255,255,255,.04)}";
  document.head.appendChild(css);
  let ME = null, meAt = 0, busy = false;
  async function loadMe(force) {
    if (busy || (!force && ME && Date.now() - meAt < 300000)) return ME;
    let tk = ""; try { tk = cloudInfo().token; } catch (_) {} if (!tk) return null;
    busy = true; try { const r = await capi("/works?author=me"); if (r && r.ok) { ME = r.j; meAt = Date.now(); } } catch (_) {} busy = false; return ME;
  }
  function sheetFor(d) {
    if (!d || !d.level) return; const L = d.level, nx = L.next, R = d.rules || {}, lv = d.levels || [];
    const p = nx ? Math.max(0, Math.min(100, Math.round((L.xp - L.floor) / (nx.xp - L.floor) * 100))) : 100;
    const nm = x => Z() ? x.zh : x.en;
    try {
      sheet('<div class="stack lv241s" style="gap:12px"><div style="text-align:center"><div style="font-size:44px">' + E(L.icon) + '</div><h3 style="margin:4px 0 2px">Lv' + L.lv + " " + E(nm(L)) + '</h3><div class="faint" style="font-size:12.5px">' + T("创作值 ", "Creator points ") + L.xp + "</div></div>"
        + '<div><div class="bar"><i style="width:' + p + '%"></i></div><div class="faint" style="font-size:12px;margin-top:6px;text-align:center">' + (nx ? T("再得 " + (nx.xp - L.xp) + " 创作值升到 ", (nx.xp - L.xp) + " more points to ") + E(nx.icon) + " Lv" + nx.lv + " " + E(nm(nx)) : T("已经是最高等级", "Highest level reached")) + "</div></div>"
        + (d.totals ? '<div class="faint" style="font-size:12.5px;text-align:center">' + T("上线作品 ", "Live stories ") + d.totals.works + " · " + T("播放 ", "plays ") + d.totals.plays + " · " + T("获赞 ", "likes ") + d.totals.likes + " · " + T("粉丝 ", "followers ") + (d.followers || 0) + "</div>" : "")
        + "<b>" + T("怎么升级", "How to level up") + '</b><div class="rules"><span>📖 ' + T("每部上线作品", "Each live story") + " +" + R.live + T("（最多算 " + (R.liveCap || 20) + " 部）", " (max " + (R.liveCap || 20) + ")") + "</span><span>★ " + T("被选为精选", "Featured story") + " +" + R.featured + "</span><span>👀 " + T("每个读者（同一人每部只算一次）", "Each reader (once per story)") + " +" + (R.reader || 2) + "</span><span>♥ " + T("每个赞", "Each like") + " +" + R.like + "</span><span>👤 " + T("每个粉丝", "Each follower") + " +" + R.follower + "</span><span>🚫 " + T("自己的播放和点赞不算", "Your own plays/likes don't count") + "</span></div>"
        + (L.blocked && L.blocked.need ? '<div class="faint" style="font-size:12.5px;color:#f0c674">' + T("分数已经够 Lv" + L.blocked.lv + "，还差一个条件：", "Points are enough for Lv" + L.blocked.lv + "; still need: ") + E(Z() ? L.blocked.need.zh : L.blocked.need.en) + "</div>" : "")
        + "<b>" + T("等级与奖励", "Levels & perks") + '</b><div class="lad">' + lv.map(x => '<div class="' + (x.lv === L.lv ? "on" : x.lv < L.lv ? "past" : "") + '" style="flex-wrap:wrap"><span style="font-size:20px">' + E(x.icon) + "</span><b>Lv" + x.lv + " " + E(nm(x)) + "</b><small>" + (x.lv === 8 ? T("年度评选", "annual") : x.xp) + "</small>" + '<div style="flex-basis:100%;font-size:12px;opacity:.75;padding-left:30px">' + (x.need ? "🔒 " + E((({ topReaders: n => T("至少 1 部作品有 " + n + " 个读者", "One story with " + n + " readers"), featured: n => T("至少 " + n + " 部精选", n + " featured"), followers: n => T("粉丝 ≥ " + n, n + "+ followers"), manual: () => T("年度评选授予", "Awarded annually") })[Object.keys(x.need)[0]] || (() => ""))(x.need[Object.keys(x.need)[0]])) + " · " : "") + E(((x.perks && (Z() ? x.perks.zh : x.perks.en)) || []).join(" · ")) + "</div></div>").join("") + "</div>"
        + '<div class="faint" style="font-size:12px;line-height:1.6">' + T("只有公开上线的作品计分，私密作品和草稿不算；被下架的作品分数会扣掉。等级只升不降，违规除外。", "Only public stories count. Levels never drop except for violations.") + "</div></div>");
    } catch (_) {}
  }
  window.addEventListener("click", e => {
    const t = e.target; if (!t.closest) return;
    if (t.closest("[data-lv241]")) { e.preventDefault(); e.stopPropagation(); const c = window.MIRU_AUTHOR240_CUR && window.MIRU_AUTHOR240_CUR(); sheetFor(c && c.level ? c : ME); return; }
    if (t.closest("[data-lv241me]")) { e.preventDefault(); e.stopPropagation(); loadMe(true).then(d => { if (d) sheetFor(d); else try { toast(T("登录后才能看创作者等级", "Sign in to see your level")); } catch (_) {} }); }
  }, true);
  const OLD = ["新人创作者", "人气创作者", "王牌创作者", "新人創作者", "人氣創作者", "王牌創作者", "New creator", "Rising creator", "Top creator"];
  function badge() {
    try {
      const chips = Array.from(document.querySelectorAll(".chip.on")).filter(c => !c.dataset.lv241me && OLD.some(o => c.textContent.indexOf(o) >= 0));
      if (!chips.length) return;
      chips.forEach(c => { c.dataset.lv241me = "1"; c.style.pointerEvents = "auto"; c.style.cursor = "pointer"; });
      loadMe().then(d => { if (!d || !d.level) return; const L = d.level; chips.forEach(c => { c.textContent = L.icon + " Lv" + L.lv + " " + (Z() ? L.zh : L.en) + " ›"; }); });
    } catch (_) {}
  }
  if (window.UI && typeof UI.add === "function") UI.add("level241", badge);
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; badge(); }, 400); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
})();

/* ===== 2026-12-02 混合输入真正能用 + 模拟器试玩直接进模拟器（mix241）=====
   老板（截图：剧情里的输入框）：这个地方台词、心态、动作又不能一起说了。
   查到：输入框会把整句自动套成一种（选了「台词」就整句套「」，第一个字打 * 就整句变动作），光标被关在套子里面，
         想写 *推门*「你还好吗」（他好虚弱）会被套乱；发出去前虽然会拆（mix224），但打字时就已经被改坏了。
   ⇒ 只要一句话里出现第二种符号（* / 「」/ （）），输入框就不再自动套，切到「🎭 混合」：怎么写就怎么留，
     多出来的自动收尾符号去掉；发送时按顺序拆成 动作 + 台词 + 心声，角色一次看到再回应。下面的示例也改成混合写法。
   另外：模拟器作品「真机试玩」进去的是剧情模式（开局 · 本章目标），没进模拟器 ——
         因为作品装到本机时只保留了转好的剧情，模拟器配置（pack.sim）丢了。现在装作品时把模拟器配置一起留下，打开就进模拟器介绍 →「开始游戏」。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  try { if (typeof I18N !== "undefined") { I18N.zh && (I18N.zh["st6.tip"] = "例：*推开门*「你还好吗？」（他好虚弱）—— 可以混着写"); I18N.en && (I18N.en["st6.tip"] = "e.g. *opens the door* \"You okay?\" (he looks so weak) — mix freely"); } } catch (_) {}
  const RX = /\*[^*\n]+\*|✱[^✱\n]+✱|（[^）\n]*）|\([^)\n]*\)|「[^」\n]*」|“[^”\n]*”/g;
  const kindOf = tok => { const a = tok.charAt(0); return a === "*" || a === "✱" ? "act" : a === "（" || a === "(" ? "think" : "say"; };
  const PAIRS = [["「", "」"], ["*", "*"], ["（", "）"], ["“", "”"]];
  function outer(s) { for (const [a, b] of PAIRS) if (s.length > 2 && s.startsWith(a) && s.endsWith(b)) { const inner = s.slice(1, -1); RX.lastIndex = 0; if ((inner.match(RX) || []).length) return inner; } return null; }
  function mixed(raw) {
    const s = String(raw || "").trim(); if (!s) return false;
    if (outer(s) != null) return true;
    const toks = s.match(RX) || []; const kinds = new Set(toks.map(kindOf));
    const rest = s.replace(RX, "").trim();
    return kinds.size >= 2 || (toks.length >= 1 && rest.length > 0 && !(toks.length === 1 && toks[0].length === s.length));
  }
  function tidy(raw) {
    let s = String(raw || ""); const o = outer(s.trim()); if (o != null) s = o;
    const cnt = (c) => s.split(c).length - 1;
    if (cnt("*") % 2 === 1 && s.endsWith("*")) s = s.slice(0, -1);
    if (cnt("）") > cnt("（") && s.endsWith("）")) s = s.slice(0, -1);
    if (cnt("」") > cnt("「") && s.endsWith("」")) s = s.slice(0, -1);
    return s;
  }
  function label(on) {
    try {
      const m = document.querySelector("[data-inputmenu124]"); if (!m) return;
      const i = m.querySelector("i"), sp = m.querySelector("span");
      if (on) { if (i && i.textContent !== "🎭") i.textContent = "🎭"; if (sp && sp.textContent !== (Z() ? "混合" : "Mixed")) sp.textContent = Z() ? "混合" : "Mixed"; }
    } catch (_) {}
  }
  if (typeof composerMark146 === "function") {
    const CM0 = composerMark146;
    composerMark146 = function () {
      try {
        const ta = document.getElementById("cin");
        if (ta && typeof cmode !== "undefined" && cmode !== "dir" && mixed(ta.value)) {
          const v = tidy(ta.value); if (v !== ta.value) { const pos = ta.selectionStart; ta.value = v; try { ta.setSelectionRange(Math.min(pos, v.length), Math.min(pos, v.length)); } catch (_) {} }
          ta.dataset.mix241 = "1"; label(true); return;
        }
        if (ta) delete ta.dataset.mix241;
      } catch (_) {}
      return CM0.apply(this, arguments);
    };
  }
  window.MIRU_MIX241 = { mixed, tidy };

  /* ---- 模拟器配置随作品一起装到本机 ---- */
  const SIMP = {};
  if (typeof capi === "function") {
    const C0 = capi;
    capi = async function (path) {
      const r = await C0.apply(this, arguments);
      try { if (/^\/works\?id=/.test(String(path || "")) && r && r.ok && r.j && r.j.pack && r.j.pack.sim && r.j.pack.sim.kind === "sim") SIMP[r.j.id] = r.j.pack.sim; } catch (_) {}
      return r;
    };
  }
  if (typeof installWork === "function") {
    const I0 = installWork;
    installWork = async function (id) {
      const wid = await I0.apply(this, arguments);
      try { if (wid && SIMP[id] && S.mine && S.mine.worlds && S.mine.worlds[wid]) { S.mine.worlds[wid].sim240 = SIMP[id]; save(); } } catch (_) {}
      return wid;
    };
  }
  /* 已经装过、但当时没留下模拟器配置的社区作品：后台补一次 */
  let chk = 0;
  setTimeout(async function fix() {
    try {
      const W = (S.mine && S.mine.worlds) || {};
      for (const wid of Object.keys(W)) {
        const w = W[wid]; if (!w || !w.community || w.sim240 || w._s241) continue; w._s241 = 1;
        if (!/模拟器|Simulator|試玩|试玩|\[Test\]/i.test(JSON.stringify(w.title || "") + JSON.stringify(w.tags || ""))) continue;
        if (++chk > 8) break;
        try { const r = await capi("/works?id=" + encodeURIComponent(w.community)); if (r && r.ok && r.j.pack && r.j.pack.sim && r.j.pack.sim.kind === "sim") { w.sim240 = r.j.pack.sim; save(); } } catch (_) {}
      }
    } catch (_) {}
  }, 6000);
})();

/* ===== 2026-12-02 二期：角色动态（Moment）+ NPC 之间的关系 + 回滚（phase242）=====
   老板：二期的 Character+Moment、NPC 之间的关系、回滚 —— 继续做。
   1) NPC 之间的关系：所有模拟器 / 自由模式里，AI 每轮顺带记下「角色和角色之间」的关系（一个 2~6 字的标签 + 冷暖 −100~100 + 一句原因），
      比如「沈既明 → 苏晚棠：青梅竹马 · +60 · 从小一起长大」；🕸 人物羁绊里画成一张关系图（你在中间，线的颜色 = 冷暖），下面是明细。
      角色之间的关系会反过来进到提示词里，他们彼此说话、吃醋、拆台都按这张图来。
   2) 角色动态（Moment）：剧情里发生了值得发的事（告白、吵架、一起做了什么），出场的角色会发一条朋友圈，
      别的角色在下面评论 / 互怼（按他们之间的关系），他回复。发到「聊天 → 动态」里，和其他角色的动态在一起，你可以点赞、回复他。
      最多每 6 轮一条，不刷屏；和剧情同一次生成，不额外花钱。
   3) 回滚：每轮输入框上方（选项卡片里）多一个「↶ 回滚上一轮」，「…」菜单里有「↶ 回滚到…」列出最近 10 步，
      点哪一步就回到那一步之前：对话、数值、好感、关系、物品、状态栏全部还原（原地回退，不开新线）；
      想保留原来那条、开一条新线，用消息工具条里原有的「⑂ 从这一步重来」。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const T = (a, b) => Z() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const nm = id => { try { const c = ch(id); return c ? (typeof first === "function" ? first(c.n) : c.n) : String(id || ""); } catch (_) { return String(id || ""); } };
  const cur = () => { try { const th = S.threads[curT]; return th && th.sim ? th : null; } catch (_) { return null; } };
  const toastS = m => { try { toast(m); } catch (_) {} };
  const N = th => { th.n242 = th.n242 || { rel: {}, lastMom: -99 }; return th.n242; };
  const turns = th => (th.msgs || []).filter(m => m.who === "me").length;

  /* ---------- 1+2) 提示词：角色之间的关系 + 偶尔一条动态 ---------- */
  function rule(th) {
    const n = N(th), cast = (th.cast || []).filter(id => { try { return !!ch(id); } catch (_) { return false; } });
    if (cast.length < 1) return "";
    const known = Object.keys(n.rel).map(k => { const r = n.rel[k], [a, b] = k.split("|"); return nm(a) + "→" + nm(b) + ": " + r.label + " (" + r.warm + ")" + (r.why ? " — " + r.why : ""); });
    const momOk = turns(th) - n.lastMom >= 6;
    let s = "\n\nNPC RELATIONSHIPS (phase242) — the characters have relationships with EACH OTHER, not only with the player (rivalry, old friends, crush, family, grudge, alliance…). Keep them consistent and let them show in how characters talk to and about each other." + (known.length ? " Current: " + known.join("; ") + "." : "")
      + " Cast ids: " + cast.map(id => id + "=" + nm(id)).join(", ") + ".";
    s += "\nAdd ONE more top-level key \"npc242\":{\"rel\":[{\"a\":\"<cast id>\",\"b\":\"<cast id>\",\"label\":\"2-6 word relationship label\",\"warm\":<-100..100>,\"why\":\"one short reason\"}]" + (momOk ? ",\"moment\":null" : "") + "} — rel lists only pairs that are new or changed this turn (directional a→b; empty array if none).";
    if (momOk && cast.length) s += " moment: ONLY if something notable just happened (confession, fight, a date, a big event), one cast member posts a social-media moment about it: {\"who\":\"<cast id>\",\"txt\":\"the post, 15-60 words, in character, hinting at the player without naming the app\",\"mem\":\"the specific thing the player did/said, short\",\"cm\":[{\"who\":\"<other cast id>\",\"txt\":\"comment shaped by their relationship\",\"re\":\"poster's reply\"}]}; otherwise null.";
    s += " Write labels/posts in the same language as the beats.";
    return s;
  }
  function apply(th, x) {
    if (!x || typeof x !== "object") return; const n = N(th), cast = th.cast || [];
    if (Array.isArray(x.rel)) x.rel.slice(0, 10).forEach(r => {
      if (!r || !r.a || !r.b || r.a === r.b || !cast.includes(r.a) || !cast.includes(r.b)) return;
      const k = r.a + "|" + r.b, old = n.rel[k];
      n.rel[k] = { label: String(r.label || (old && old.label) || "").slice(0, 16), warm: Math.max(-100, Math.min(100, Math.round(Number(r.warm) || 0))), why: String(r.why || "").slice(0, 60), d: old ? Math.round(Number(r.warm) || 0) - old.warm : 0, at: Date.now() };
    });
    const m = x.moment;
    if (m && m.who && m.txt && cast.includes(m.who)) {
      try { if (!ch(m.who)) return; } catch (_) { return; }
      n.lastMom = turns(th);
      const others = cast.filter(id => id !== m.who);
      const p = { id: "cm" + Date.now(), who: m.who, tid: th.id, txt: String(m.txt).slice(0, 300), mem: String(m.mem || "").slice(0, 60) || T("刚才发生的事", "what just happened"), at: Date.now(), likes: others.slice(0, 3), photo: false, n242: 1,
        cm: (Array.isArray(m.cm) ? m.cm : []).filter(c => c && c.who && c.txt && others.includes(c.who)).slice(0, 3).map(c => ({ who: c.who, txt: String(c.txt).slice(0, 120), re: c.re ? { who: m.who, txt: String(c.re).slice(0, 120) } : null })) };
      S.cmoms = [p].concat(S.cmoms || []).slice(0, 30);
      toastS("📱 " + nm(m.who) + T(" 发了一条动态（聊天 → 动态）", " posted a moment (Chats → Moments)"));
      try { track && track("phase242_moment", {}); } catch (_) {}
    }
  }
  const inst = () => {
    if (!SAMPLE || typeof SAMPLE.json !== "function" || SAMPLE.__p242) return;
    const J0 = SAMPLE.json;
    SAMPLE.json = async function (input, opts) {
      const th = cur(); let on = false;
      try { if (th && typeof input === "string" && /"beats"\s*:/.test(input) && input.indexOf("(phase242)") < 0) { const r = rule(th); if (r) { input += r; on = true; } } } catch (_) { on = false; }
      const res = await J0.call(this, input, opts);
      try { if (on && res && res.npc242) { apply(th, res.npc242); try { save(); } catch (_) {} } } catch (_) {}
      return res;
    };
    SAMPLE.__p242 = 1;
  };
  setInterval(inst, 700); inst();

  /* ---------- 关系图：🕸 人物羁绊 ---------- */
  const css = document.createElement("style");
  css.textContent = ".g242{width:100%;max-width:420px;margin:4px auto 8px;display:block}.g242 text{font-size:11px;fill:currentColor}.g242 .lb{font-size:10px;opacity:.85}"
    + ".rb242{display:inline-flex;align-items:center;gap:4px;font:inherit;font-size:12px;padding:5px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.2);background:transparent;color:inherit;cursor:pointer;opacity:.85}"
    + ".rl242 .it{display:flex;gap:8px;align-items:center;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.04);margin:6px 0;cursor:pointer}.rl242 .it b{flex:1;font-size:13.5px}.rl242 .it small{opacity:.6;font-size:11.5px}";
  document.head.appendChild(css);
  const col = w => w >= 40 ? "#ee6f97" : w >= 10 ? "#f0b77e" : w > -10 ? "#9a93a8" : w > -40 ? "#7aa7e0" : "#5b6cff";
  function graph(th) {
    const n = N(th), s229 = th.s229 || {}, chars = s229.chars || {};
    const ids = Array.from(new Set((th.cast || []).filter(id => chars[id] || Object.keys(n.rel).some(k => k.split("|").includes(id))))).slice(0, 8);
    if (!ids.length) return "";
    const W = 360, H = 300, cx = W / 2, cy = H / 2, R = 115, pos = { me: [cx, cy] };
    ids.forEach((id, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / ids.length; pos[id] = [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
    let lines = "", labels = "";
    ids.forEach(id => { const c = chars[id]; if (!c) return; const w = (c.aff || 0) - 50; const [x, y] = pos[id]; lines += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="' + col(w * 2) + '" stroke-width="2" stroke-opacity=".55" stroke-dasharray="4 3"/>'; });
    const seen = {};
    Object.keys(n.rel).forEach(k => {
      const [a, b] = k.split("|"); if (!pos[a] || !pos[b]) return; const r = n.rel[k], pk = [a, b].sort().join("|"), dup = seen[pk]; seen[pk] = 1;
      const [x1, y1] = pos[a], [x2, y2] = pos[b], mx = (x1 + x2) / 2, my = (y1 + y2) / 2, off = dup ? 12 : -4;
      lines += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + col(r.warm) + '" stroke-width="' + (1.5 + Math.abs(r.warm) / 40).toFixed(1) + '"/>';
      labels += '<text class="lb" x="' + mx.toFixed(1) + '" y="' + (my + off).toFixed(1) + '" text-anchor="middle" style="paint-order:stroke;stroke:#17121f;stroke-width:3px">' + E(r.label) + "</text>";
    });
    let nodes = '<circle cx="' + cx + '" cy="' + cy + '" r="20" fill="#8b5cf6"/><text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" style="fill:#fff;font-weight:700">' + T("你", "You") + "</text>";
    ids.forEach(id => { const [x, y] = pos[id]; nodes += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="17" fill="#2a2136" stroke="' + col(((chars[id] || {}).aff || 50) * 2 - 100) + '" stroke-width="2"/><text x="' + x.toFixed(1) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="middle">' + E(nm(id).slice(0, 3)) + '</text>'; });
    return '<svg class="g242" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + T("人物关系图", "Relationship map") + '">' + lines + labels + nodes + "</svg>"
      + '<div class="faint" style="font-size:11.5px;text-align:center;margin-bottom:6px">' + T("实线 = 角色之间 · 虚线 = 对你 · 粉 = 亲近，蓝 = 敌对", "Solid = between them · dashed = toward you · pink = close, blue = hostile") + "</div>";
  }
  function enrich() {
    try {
      const th = cur(); if (!th) return;
      const p = document.querySelector(".sheet .s229p"); if (!p || p.dataset.p242) return;
      const h = (p.querySelector("h3") || {}).textContent || ""; if (!/🕸/.test(h)) return; p.dataset.p242 = "1";
      const g = graph(th); const n = N(th), ks = Object.keys(n.rel);
      const h3 = p.querySelector("h3"); if (g && h3) h3.insertAdjacentHTML("afterend", g);
      const emp = p.querySelector(".empty"); if (emp && (g || ks.length)) emp.remove();
      if (ks.length && !p.querySelector(".p242list") && !/角色之间|Between characters/.test(p.textContent)) p.insertAdjacentHTML("beforeend", '<div class="sec p242list">' + T("角色之间", "Between characters") + "</div>" + ks.map(k => { const r = n.rel[k], [a, b] = k.split("|"); return '<div class="kv"><b>' + E(nm(a)) + " → " + E(nm(b)) + "</b>" + E(r.label) + ' <span style="color:' + col(r.warm) + '">' + (r.warm > 0 ? "+" : "") + r.warm + "</span>" + (r.d ? ' <small style="opacity:.6">(' + (r.d > 0 ? "+" : "") + r.d + ")</small>" : "") + (r.why ? '<div style="opacity:.6;font-size:12px">' + E(r.why) + "</div>" : "") + "</div>"; }).join(""));
    } catch (_) {}
  }

  /* ---------- 3) 回滚（原地） ---------- */
  const SKIP = { msgs: 1, cps: 1, mem: 1, mem2: 1, vers: 1, _pre73: 1, _ctx73: 1, persona: 1 };
  function rollTo(th, cp) {
    if (!th || !cp || !cp.st) return false;
    const st = JSON.parse(JSON.stringify(cp.st));
    Object.keys(th).forEach(k => { if (!SKIP[k] && !(k in st) && k !== "id") delete th[k]; });
    Object.keys(st).forEach(k => { if (k !== "id") th[k] = st[k]; });
    let msgs = (th.msgs || []).slice(0, cp.mi);
    while (msgs.length && msgs[msgs.length - 1].who === "me" && (msgs[msgs.length - 1].at || 0) >= (cp.at || 0) - 8000) msgs.pop();
    th.msgs = msgs;
    th.mem = (th.mem || []).slice(0, cp.memN);
    if (cp.m2ids) { const keep = new Set(cp.m2ids); th.mem2 = (th.mem2 || []).filter(x => keep.has(x.id)); }
    th.cps = (th.cps || []).filter(c => c.mi < cp.mi);
    th.sugg = [];
    try { save(); } catch (_) {}
    try { renderChat(); scrollChat(); } catch (_) {}
    try { track && track("rollback242", { k: cp.kind }); } catch (_) {}
    return true;
  }
  const lastCp = th => { const L = (th.cps || []).filter(c => c.mi <= (th.msgs || []).length && c.mi > 0); return L.length ? L[L.length - 1] : null; };
  function rollSheet() {
    const th = S.threads[curT]; if (!th) return; const L = (th.cps || []).filter(c => c.mi > 0 && c.mi <= (th.msgs || []).length).slice().reverse();
    try { sheet('<div class="stack rl242" style="gap:6px"><h3 style="margin:0">↶ ' + T("回滚到…", "Roll back to…") + '</h3><p class="faint" style="margin:0 0 4px;line-height:1.6;font-size:12.5px">' + T("回到那一步之前：对话、数值、好感、关系、物品、状态全部还原，之后的内容会删掉。想保留原来的进度，用消息工具条里的「⑂ 从这一步重来」开一条新线。", "Everything after that step is removed and all stats are restored. To keep the current line, use “⑂ Redo from here” on a message.") + "</p>"
      + (L.length ? L.map((c, i) => '<div class="it" data-rb242="' + (L.length - 1 - i) + '"><span>' + (i === 0 ? "↶" : "⟲") + "</span><b>" + E(c.label || T("（选择）", "(choice)")) + "</b><small>" + new Date(c.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) + "</small></div>").join("") : '<p class="faint">' + T("还没有可以回滚的步骤。", "Nothing to roll back yet.") + "</p>") + "</div>"); } catch (_) {}
  }
  window.addEventListener("click", e => {
    const t = e.target; if (!t.closest) return; let x;
    if (t.closest("[data-rb242last]")) { e.preventDefault(); e.stopPropagation(); const th = S.threads[curT]; const cp = th && lastCp(th); if (!cp) return toastS(T("没有可以回滚的上一轮", "Nothing to roll back")); x = t.closest("[data-rb242last]"); if (x.dataset.armed !== "1") { x.dataset.armed = "1"; x.textContent = T("再点一次确认回滚", "Tap again to confirm"); setTimeout(() => { if (x.isConnected) { x.dataset.armed = ""; x.textContent = "↶ " + T("回滚上一轮", "Undo last turn"); } }, 3000); return; } rollTo(th, cp); toastS(T("已回滚到上一轮之前", "Rolled back one turn")); return; }
    if (t.closest("[data-rb242o]")) { e.preventDefault(); e.stopPropagation(); try { closeSheet(); } catch (_) {} setTimeout(rollSheet, 150); return; }
    if ((x = t.closest("[data-rb242]"))) {
      e.preventDefault(); e.stopPropagation(); const th = S.threads[curT]; if (!th) return;
      const L = (th.cps || []).filter(c => c.mi > 0 && c.mi <= (th.msgs || []).length); const cp = L[+x.dataset.rb242]; if (!cp) return;
      if (x.dataset.armed !== "1") { document.querySelectorAll("[data-rb242]").forEach(y => { y.dataset.armed = ""; y.style.outline = ""; }); x.dataset.armed = "1"; x.style.outline = "1px solid #ee6f97"; toastS(T("再点一次确认回滚到这一步", "Tap again to confirm")); return; }
      try { closeSheet(); } catch (_) {} rollTo(th, cp); toastS(T("已回滚", "Rolled back"));
    }
  }, true);
  try {
    if (window.SHEET && typeof SHEET.add === "function") SHEET.add("menu", "phase242", "top", function () {
      const th = S.threads && S.threads[curT]; return th && (th.cps || []).length ? '<button class="opt" data-rb242o="1"><span class="ic">↶</span><span class="grow"><b>' + T("回滚到…", "Roll back to…") + "</b><span>" + T("回到之前某一步，数值、关系、物品一起还原", "Go back a step; stats and bonds restored") + "</span></span></button>" : "";
    });
  } catch (_) {}
  function rbBtn() {
    try {
      const th = S.threads && S.threads[curT]; if (!th || !lastCp(th)) return;
      const box = document.querySelector(".s229c .cmd"); if (box && !box.querySelector("[data-rb242last]")) { const b = document.createElement("button"); b.className = "rb242"; b.setAttribute("data-rb242last", "1"); b.textContent = "↶ " + T("回滚上一轮", "Undo last turn"); box.appendChild(b); }
    } catch (_) {}
  }
  function tick() { enrich(); rbBtn(); }
  if (window.UI && typeof UI.add === "function") UI.add("phase242", tick);
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; tick(); }, 300); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
  window.PHASE242 = { rule, apply, graph, rollTo, N };
})();

/* ===== 2026-12-02 模拟器打不开 + 角色主页（char243）=====
   老板（截图）：模拟器「我的测试」点开提示「这部剧的角色还没准备好，请先开始一次剧本模式」。
   查到：模拟器作品装到本机时，只有剧本里「开口说过话」的人会被建成角色；模拟器的开场剧本里预设角色还没说话，
         所以世界里只有一个「主角」，自由模式一个角色都找不到。
   ⇒ 进模拟器前，按作者在工坊里填的预设角色（名字、性别、年龄、介绍、人设、头像）把角色补建出来，再开局；不用先玩剧本模式。
   二期补全 · 角色主页（Character + Moment）：「👥 局中人物」里点一个人 → 角色主页：头像、介绍、对你的好感 / 戒备、此刻的样子和内心OS、
         TA 知道的事（独立记忆）、TA 和其他角色的关系、TA 发过的动态（可以直接回复），底部「私聊 TA」。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const T = (a, b) => Z() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const x0 = s => ({ en: String(s || ""), zh: String(s || "") });
  const nm = id => { try { const c = ch(id); return c ? (typeof first === "function" ? first(c.n) : c.n) : String(id || ""); } catch (_) { return String(id || ""); } };
  const isMe = c => !c || /^(主角|你|我|you|lead)$/i.test(String(c.n || "").trim());
  function realCast(w) { return (w.cast || []).filter(id => { try { const c = ch(id); return c && !isMe(c); } catch (_) { return false; } }); }
  async function ensureCast(wid) {
    const w = wd(wid); if (!w) return false;
    const sp = (w.pack && w.pack.sim) || w.sim240; if (!sp || sp.kind !== "sim") return true;
    if (realCast(w).length) return true;
    let chars = sp._chars, assets = sp._assets || {};
    if (!chars && w.community) { try { const r = await capi("/works?id=" + encodeURIComponent(w.community)); if (r && r.ok && r.j.pack) { chars = r.j.pack.characters || []; assets = r.j.pack.assets || {}; } } catch (_) {} }
    chars = (chars || []).filter(c => c && c.name);
    if (!chars.length && Array.isArray(sp.chars)) chars = sp.chars.map(c => ({ key: c.key, name: c.name }));
    /* 作者没写预设角色：按世界设定 + 玩家资料随机生成 2~4 个 NPC（老板：模拟器的核心是作者写系统设定，根据玩家喜好随机生成 NPC） */
    if (!chars.length) {
      try { toast(T("正在按世界设定生成这一局的人物…", "Generating this run's characters…")); } catch (_) {}
      let p = {}; try { p = (typeof persona === "function" ? persona() : {}) || {}; } catch (_) {}
      const lore = (sp.lore || []).filter(x => x.always).map(x => x.text).join("\n").slice(0, 1500);
      let r = null;
      try {
        r = await ask("You design the starting NPCs for a text simulator game.\nWORLD RULES (by the author):\n" + String(sp.rules || "").slice(0, 4000) + (lore ? "\nLORE:\n" + lore : "") +
          "\nTAGS: " + ((w.tags || []).join(", ")) + "\nTHE PLAYER: " + (p.name || "") + (p.gender ? " (" + p.gender + ")" : "") + (p.likes ? "; likes: " + p.likes : "") + (p.bio ? "; " + p.bio : "") +
          "\nCreate 3 distinct, vivid NPCs who fit this world and would make it fun for THIS player (vary roles: one ally, one rival or obstacle, one romantic or mysterious interest; all adults 18+). Original names that fit the setting." +
          "\nReturn JSON {\"npcs\":[{\"name\":\"...\",\"gender\":\"m|f\",\"age\":25,\"identity\":\"role in this world, short\",\"personality\":\"2-3 sentences: personality, secret, how they speak, attitude to the player\"}]} in " + (Z() ? "Simplified Chinese" : "English") + " only.", { modelTier: "default", timeout: 40000 });
      } catch (_) {}
      chars = ((r && r.npcs) || []).filter(c => c && c.name).slice(0, 5).map((c, i) => ({ key: "g" + (i + 1), name: String(c.name).slice(0, 20), gender: c.gender === "f" ? "f" : "m", age: Math.max(18, Number(c.age) || 24), identity: String(c.identity || "").slice(0, 80), personality: String(c.personality || "").slice(0, 500) }));
      if (!chars.length) { try { toast(T("人物生成失败，请再点一次开始", "Couldn't generate characters — try again")); } catch (_) {} return false; }
    }
    const now = Date.now(), pal = [["#C98A6B", "#1B1520"], ["#7A63C9", "#141024"], ["#5E9E96", "#13212A"]];
    const appearKeys = new Set((sp.chars || []).filter(c => c.appear !== false).map(c => c.key));
    w.cast = (w.cast || []).slice(); w.leads = (w.leads || []).slice();
    chars.slice(0, 12).forEach((c, i) => {
      const id = "u" + (now + i + 1); if (S.mine.chars[id]) return;
      S.mine.chars[id] = { n: c.name, age: Number(c.age) || 24, g: c.gender === "f" ? "f" : "m", h: "", w: wid, pal: pal[i % 3], a: "charm", v: { pitch: 1, rate: 1 }, by: "@creator",
        role: x0(c.identity || ""), looks: x0(""), vibe: x0(c.personality || ""), tells: { en: [], zh: [] }, twist: x0(""), likes: x0(""), secret: x0(""), pitch: x0(""), solo: x0("…"), sim243: 1 };
      const av = c.portrait || assets["char_" + (c.key || ("c" + (i + 1)))]; if (av) { try { S.art[id] = av; } catch (_) {} }
      w.cast.push(id); if (!appearKeys.size || appearKeys.has(c.key)) w.leads.push(id);
    });
    try { save(); } catch (_) {}
    try { track && track("char243", { n: chars.length }); } catch (_) {}
    return realCast(w).length > 0;
  }
  /* 进模拟器前先补角色 */
  function wrapPick() {
    const SIM = window.SIM184; if (!SIM || typeof SIM.pick !== "function" || SIM.pick.__c243) return;
    const P0 = SIM.pick;
    const f = async function (wid) { const args = arguments, self = this; try { await ensureCast(wid); } catch (_) {} return P0.apply(self, args); };
    f.__c243 = 1; SIM.pick = f;
  }
  setInterval(wrapPick, 1000); wrapPick();
  /* 以后新装的模拟器作品：把预设角色资料一起留下（不用再联网取） */
  if (typeof capi === "function") {
    const C0 = capi;
    capi = async function (path) {
      const r = await C0.apply(this, arguments);
      try { if (/^\/works\?id=/.test(String(path || "")) && r && r.ok && r.j && r.j.pack && r.j.pack.sim && r.j.pack.sim.kind === "sim") { r.j.pack.sim._chars = r.j.pack.characters || []; r.j.pack.sim._assets = r.j.pack.assets || {}; } } catch (_) {}
      return r;
    };
  }
  window.MIRU_ENSURECAST243 = ensureCast;

  /* ---------- 角色主页 ---------- */
  const css = document.createElement("style");
  css.textContent = ".cp243 .hd{display:flex;gap:12px;align-items:center}.cp243 .hd .av{flex:0 0 64px}.cp243 .hd b{font-size:18px}.cp243 .tg{font-size:12px;opacity:.65}"
    + ".cp243 .sec{font-weight:700;font-size:13.5px;margin:12px 0 4px}.cp243 .kv{font-size:13px;line-height:1.6;margin:3px 0}.cp243 .kv b{opacity:.65;font-weight:600;margin-right:6px}"
    + ".cp243 .mo{padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.04);margin:6px 0;font-size:13.5px;line-height:1.6}.cp243 .mo small{display:block;opacity:.55;font-size:11.5px;margin-top:4px}.cp243 .mo .c{font-size:12.5px;opacity:.8;margin-top:4px}"
    + ".s229p .card h4[data-cp243]{cursor:pointer}.s229p .card h4[data-cp243]::after{content:' ›';opacity:.5}";
  document.head.appendChild(css);
  function page(id) {
    const th = S.threads && S.threads[curT]; let c = null; try { c = ch(id); } catch (_) {} if (!c) return;
    const L = o => { try { return typeof Lz === "function" ? Lz(o) : (o && (o.zh || o.en)) || ""; } catch (_) { return ""; } };
    const s = (th && th.s229 && th.s229.chars && th.s229.chars[id]) || {}, s240 = (th && th.s240) || {}, n242 = (th && th.n242) || { rel: {} };
    const knows = ((s240.knows || {})[id] || []).slice(-6);
    const rel = Object.keys(n242.rel || {}).filter(k => k.split("|").includes(id)).map(k => { const [a, b] = k.split("|"), r = n242.rel[k]; return (a === id ? T("对 ", "→ ") + nm(b) : nm(a) + T(" 对TA", " → them")) + "：" + r.label + "（" + (r.warm > 0 ? "+" : "") + r.warm + "）"; });
    const moms = (S.cmoms || []).filter(p => p.who === id).slice(0, 5);
    const cv = (s240.cv || {})[id] || {};
    const h = '<div class="stack cp243" style="gap:4px"><div class="hd">' + (typeof avatar === "function" ? avatar(id, 64) : "") + '<div><b>' + E(c.n) + '</b><div class="tg">' + E([L(c.role), c.age ? c.age + T("岁", "") : ""].filter(Boolean).join(" · ")) + "</div></div></div>"
      + (L(c.vibe) ? '<div class="kv" style="opacity:.8">' + E(L(c.vibe).slice(0, 140)) + "</div>" : "")
      + (th && th.s229 ? '<div class="sec">' + T("对你", "Toward you") + '</div><div class="kv"><b>' + T("好感", "Affection") + "</b>" + (s.aff == null ? "—" : s.aff) + "　<b>" + T("戒备", "Wariness") + "</b>" + (s.guard == null ? "—" : s.guard) + Object.keys(cv).map(k => "　<b>" + E(k) + "</b>" + E(cv[k])).join("") + "</div>" : "")
      + (s.outfit || s.now || s.os ? '<div class="sec">' + T("此刻", "Right now") + "</div>" + (s.outfit ? '<div class="kv"><b>' + T("穿着", "Wearing") + "</b>" + E(s.outfit) + "</div>" : "") + (s.now ? '<div class="kv"><b>' + T("在做", "Doing") + "</b>" + E(s.now) + "</div>" : "") + (s.os ? '<div class="kv"><b>' + T("内心OS", "Thinking") + "</b><i>" + E(s.os) + "</i></div>" : "") : "")
      + (knows.length ? '<div class="sec">' + T("TA 知道的事", "What they know") + "</div>" + knows.map(k => '<div class="kv">· ' + E(k) + "</div>").join("") : "")
      + (rel.length ? '<div class="sec">' + T("TA 和别人的关系", "Their relationships") + "</div>" + rel.map(k => '<div class="kv">' + E(k) + "</div>").join("") : "")
      + '<div class="sec">' + T("动态", "Moments") + "</div>" + (moms.length ? moms.map(p => '<div class="mo">' + E(p.txt) + (p.cm || []).slice(0, 2).map(x => '<div class="c"><b>' + E(nm(x.who)) + "</b>：" + E(x.txt) + (x.re ? "　↳ " + E(x.re.txt) : "") + "</div>").join("") + "<small>" + new Date(p.at).toLocaleString() + "</small></div>").join("") + '<button class="btn btn-g btn-sm" data-cp243moms="1">' + T("去动态里回复 TA", "Reply in Moments") + "</button>" : '<div class="kv" style="opacity:.6">' + T("剧情里发生大事时，TA 会发动态。", "They post when something big happens.") + "</div>")
      + (typeof newThread === "function" ? '<button class="btn btn-p btn-block" style="margin-top:10px" data-cp243dm="' + E(id) + '">💬 ' + T("私聊 TA", "Message them") + "</button>" : "") + "</div>";
    try { sheet(h); } catch (_) {}
    try { track && track("char243_page", {}); } catch (_) {}
  }
  window.MIRU_CHARPAGE243 = page;
  function mark() {
    try {
      const th = S.threads && S.threads[curT]; if (!th || !th.sim) return;
      const p = document.querySelector(".sheet .s229p"); if (!p || p.dataset.c243) return;
      if (!/👥/.test((p.querySelector("h3") || {}).textContent || "")) return; p.dataset.c243 = "1";
      p.querySelectorAll(".card h4").forEach(h4 => { const n = (h4.textContent || "").split("·")[0].trim(); const id = (th.cast || []).find(x => nm(x) === n); if (id) h4.setAttribute("data-cp243", id); });
    } catch (_) {}
  }
  window.addEventListener("click", e => {
    const t = e.target; if (!t.closest) return; let x;
    if ((x = t.closest("[data-cp243]"))) { e.preventDefault(); e.stopPropagation(); const id = x.getAttribute("data-cp243"); try { closeSheet(); } catch (_) {} setTimeout(() => page(id), 120); return; }
    if (t.closest("[data-cp243moms]")) { e.preventDefault(); e.stopPropagation(); try { closeSheet(); } catch (_) {} try { chatSeg = "moments"; show("s-main"); renderTab("chats"); } catch (_) {} return; }
    if ((x = t.closest("[data-cp243dm]"))) { e.preventDefault(); e.stopPropagation(); try { closeSheet(); } catch (_) {} try { const cid = x.getAttribute("data-cp243dm"); const t2 = (typeof dmThread96 === "function") ? dmThread96(cid) : (S.threads["c:" + cid] || newThread("solo", cid)); save(); openThread(t2.id); } catch (_) {} }
  }, true);
  if (window.UI && typeof UI.add === "function") UI.add("char243", mark);
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; mark(); }, 300); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
})();

/* ===== 2026-12-02 新人物自动入局（npc245）=====
   老板：模拟器的核心是作者写系统设定，根据玩家喜好随机生成 NPC。
   ⇒ 开局没有预设角色时由 AI 生成（char243）；玩下去时，剧情里出现了新的、有名有姓的人（说了话、起了作用），
     自动建成角色、加入这一局（最多 10 人）：有自己的好感 / 戒备 / 内心OS、独立记忆、关系，能私聊、会发动态。提示「🆕 某某 加入了故事」。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const T = (a, b) => Z() ? a : b;
  const x0 = s => ({ en: String(s || ""), zh: String(s || "") });
  const cur = () => { try { const th = S.threads[curT]; return th && th.sim ? th : null; } catch (_) { return null; } };
  const names = th => (th.cast || []).map(id => { try { return ch(id).n; } catch (_) { return ""; } }).filter(Boolean);
  function rule(th) {
    if ((th.cast || []).length >= 10) return "";
    return "\n\nNEW CHARACTERS (npc245) — current cast: " + names(th).join(", ") + ". If this turn introduces a NEW named character (not the player, not in the cast) who speaks or matters to the scene, add top-level \"newnpc245\":[{\"name\":\"...\",\"gender\":\"m|f\",\"age\":25,\"identity\":\"short role\",\"personality\":\"1-2 sentences\"}] (adults only); otherwise omit it. Unnamed extras (a waiter, a guard) do not count.";
  }
  function apply(th, list) {
    if (!Array.isArray(list)) return;
    const have = new Set(names(th).map(n => n.trim()));
    const w = th.sim && th.sim.wid ? wd(th.sim.wid) : null;
    list.slice(0, 2).forEach((c, i) => {
      if (!c || !c.name || (th.cast || []).length >= 10) return;
      const n = String(c.name).trim().slice(0, 20); if (!n || have.has(n) || /^(你|我|玩家|you|player)$/i.test(n)) return;
      const id = "u" + (Date.now() + i + 7);
      S.mine.chars[id] = { n, age: Math.max(18, Number(c.age) || 24), g: c.gender === "f" ? "f" : "m", h: "", w: (th.sim && th.sim.wid) || "", pal: [["#C98A6B", "#1B1520"], ["#7A63C9", "#141024"], ["#5E9E96", "#13212A"]][i % 3], a: "charm", v: { pitch: 1, rate: 1 }, by: "@ai",
        role: x0(String(c.identity || "").slice(0, 80)), looks: x0(""), vibe: x0(String(c.personality || "").slice(0, 400)), tells: { en: [], zh: [] }, twist: x0(""), likes: x0(""), secret: x0(""), pitch: x0(""), solo: x0("…"), npc245: 1 };
      th.cast = (th.cast || []).concat(id); have.add(n);
      if (w) { w.cast = (w.cast || []).concat(id); }
      try { loveWrite(th, id, 0, "npc245:init", { absolute: 5 }); } catch (_) {}
      try { toast("🆕 " + n + T(" 加入了故事", " joined the story")); } catch (_) {}
      try { track && track("npc245", {}); } catch (_) {}
    });
  }
  const inst = () => {
    if (!SAMPLE || typeof SAMPLE.json !== "function" || SAMPLE.__n245) return;
    const J0 = SAMPLE.json;
    SAMPLE.json = async function (input, opts) {
      const th = cur(); let on = false;
      try { if (th && typeof input === "string" && /"beats"\s*:/.test(input) && input.indexOf("(npc245)") < 0) { const r = rule(th); if (r) { input += r; on = true; } } } catch (_) { on = false; }
      const res = await J0.call(this, input, opts);
      try { if (on && res && res.newnpc245) { apply(th, res.newnpc245); try { save(); } catch (_) {} } } catch (_) {}
      return res;
    };
    SAMPLE.__n245 = 1;
  };
  setInterval(inst, 700); inst();
  window.NPC245 = { rule, apply };
})();

/* ===== 2026-12-02 MIRU 游戏引擎 · 沉浸创作（engine246）=====
   老板：Storvia 的游戏引擎很值得我们学习 —— 这个你怎么压根没提起来。
   参考 Storvia「沉浸创作」：作者用 HTML / JavaScript 自己写整个游戏界面（直播间、社交平台、卡牌对战、文字冒险……），
   通过 SDK 调用平台的 AI 对话和游戏状态。MIRU 版本：
   ⇒ 模拟器工坊「⑦ 🎮 游戏界面」：上传游戏文件（单个 .html，或 Vite 等打包出来的 .zip，自动合成一个文件），
     可配「场景设定」（sceneKey，比如 私聊 / 直播 / 群聊，调用 AI 时带上对应设定）；一键「📋 复制 SDK 文档」（按你配置的字段生成，
     直接丢给 Claude / ChatGPT 帮你写游戏）；「🧪 放入示例游戏」马上能试；「👁 预览」不存档。
   ⇒ 玩家打开这部作品 →「开始游戏」→ 全屏运行作者的游戏（安全沙箱，拿不到玩家账号和本站数据）。
   ⇒ MIRU SDK（游戏里 const miru = await createMiruSDK()）：
       chat：send / generate / once / save / messages / edit / delete / retry / rollback（topic 隔离对话历史，sceneKey 引用场景设定；
             AI 每轮自动维护下面的状态，并告诉游戏这轮改了什么）
       world（时间 / 日期 / 地点 / 地区 / 天气）、player（资料 + 分组属性）、characters（角色列表、人设、分组属性、新角色）、
       relationships（角色之间 / 和玩家的关系）、inventory（物品）、custom（自定义字段）、save（游戏自己的存档 JSON）、memory（永久记忆）、state（全量快照）
     数据以「一局」为单位：每开一局是一份全新的存档，互不串；「存档」菜单里可以新开一局、切换到以前的局。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const T = (a, b) => Z() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const toastS = m => { try { toast(m); } catch (_) {} };
  const MAXH = 900 * 1024;
  const clone = o => JSON.parse(JSON.stringify(o == null ? null : o));
  const uid = p => (p || "m") + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  /* ================= 示例游戏 ================= */
  const SAMPLE_GAME = [
    '<!doctype html><html lang="zh"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<style>body{margin:0;font-family:system-ui,sans-serif;background:#120e1a;color:#f3eef8;display:flex;flex-direction:column;height:100vh}',
    '#top{padding:10px 14px;background:#1d1729;font-size:13px;display:flex;gap:10px;flex-wrap:wrap}#top b{color:#ee6f97}',
    '#log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}.u{align-self:flex-end;background:#8b5cf6;padding:8px 12px;border-radius:14px 14px 4px 14px;max-width:80%}',
    '.a{background:#241d33;padding:10px 12px;border-radius:14px 14px 14px 4px;max-width:88%;line-height:1.65;white-space:pre-wrap}.d{font-size:11.5px;color:#f0c674}',
    '#bar{display:flex;gap:8px;padding:10px}#in{flex:1;padding:10px;border-radius:12px;border:1px solid #3a3150;background:#1a1524;color:inherit;font:inherit}button{padding:10px 16px;border:0;border-radius:12px;background:#ee6f97;color:#fff;font:inherit}</style></head>',
    '<body><div id="top">加载中…</div><div id="log"></div><div id="bar"><input id="in" placeholder="你想做什么？"><button id="go">发送</button></div>',
    '<script>',
    '(async function(){',
    '  const miru = await createMiruSDK();',
    '  const log = document.getElementById("log"), top = document.getElementById("top");',
    '  function add(cls, t){ const d=document.createElement("div"); d.className=cls; d.textContent=t; log.appendChild(d); log.scrollTop=1e9; return d; }',
    '  async function hud(){ const s = await miru.state.get(); const w=s.world||{}; const st=[]; Object.values(s.player.state||{}).forEach(g=>Object.entries(g).forEach(([k,v])=>st.push(k+" "+v.value)));',
    '    top.innerHTML = "<b>"+(w.location||"")+"</b> "+(w.time||"")+" · "+st.join(" · "); }',
    '  (await miru.chat.messages({topic:"main"})).forEach(m=>add(m.role==="user"?"u":"a", m.content));',
    '  if(!log.children.length){ const r = await miru.chat.generate({topic:"main"}); add("a", r.content); }',
    '  await hud();',
    '  async function send(){ const i=document.getElementById("in"); const t=i.value.trim(); if(!t) return; i.value=""; add("u", t); const box=add("a","…");',
    '    try{ const r = await miru.chat.send({message:t, topic:"main"}); box.textContent=r.content;',
    '      if(r.delta && Object.keys(r.delta).length){ const d=document.createElement("div"); d.className="d"; d.textContent="状态变化："+JSON.stringify(r.delta); log.appendChild(d); }',
    '    }catch(e){ box.textContent="（出错了："+e.message+"）"; } await hud(); }',
    '  document.getElementById("go").onclick=send; document.getElementById("in").onkeydown=e=>{ if(e.key==="Enter") send(); };',
    '})();',
    '</scr' + 'ipt></body></html>'
  ].join("\n");

  /* ================= 编辑器（模拟器工坊 ⑦） ================= */
  /* 2026-12-03 老板：普通用户看不懂 SDK → 默认只给两个不用写代码的选择（标准界面 / ✨ AI 设计），上传文件、SDK 文档、场景设定收进「开发者选项」 */
  function editorHTML(P) {
    const g = P.game || {};
    const sc = g.scenes || [];
    const inp = (k, v, ph) => '<input type="text" data-k="' + k + '" value="' + E(v || "") + '" placeholder="' + E(ph || "") + '">';
    const ta = (k, v, ph) => '<textarea data-k="' + k + '" rows="3" placeholder="' + E(ph || "") + '">' + E(v || "") + "</textarea>";
    const isGame = P.kind === "game";
    const std = !isGame && !!g.on && (g.std || !g.html);
    const status = g.html ? "✓ " + T("正在用：", "Using: ") + E(g.ai ? T("AI 设计的界面", "AI-designed UI") + (g.spec && g.spec.parts ? T("（", " (") + g.spec.parts.join("、") + T("）", ")") : "") : (g.name || "game.html")) + " · " + new Date(g.at || Date.now()).toLocaleString() : (isGame ? T("还没有游戏界面 —— 点上面「✨ AI 设计」，一句话就能做出来", "No game UI yet — use ✨ AI design above") : std ? "✓ " + T("正在用：MIRU 标准游戏界面（下面挑风格）", "Using: MIRU standard UI") : T("正在用：模拟器聊天界面。想要游戏画面，选上面任意一种。", "Using the simulator chat view. Pick one above for a game UI."));
    return (isGame ? "" : '<h3>' + T("🎮 游戏界面", "🎮 Game UI") + '</h3><p class="tip">' + T("玩家玩这个模拟器时看到的画面。不会写代码也没关系：用标准界面挑个风格，或者让 AI 帮你设计一套。", "What players see. No coding needed.") + "</p>"
        + '<div class="row"><button class="b' + (std ? " p" : "") + '" data-g246sample="1">' + (std ? "✓ " : "") + T("MIRU 标准界面（推荐）", "MIRU standard UI") + '</button><button class="b' + (!std ? " p" : "") + '" data-g249aiui="1">✨ ' + T("AI 帮我设计界面", "AI designs a UI") + "</button></div>")
      + '<div class="box"><b>' + T("当前界面", "Current UI") + '</b><div class="tip" style="margin:0">' + status + '</div><div class="row"><button class="b" data-g246prev="1">👁 ' + T("试玩看看", "Preview") + "</button>" + (g.html ? '<button class="b" data-g249aiui="1">✨ ' + T("让 AI 改一改", "Ask AI to change it") + "</button>" : "") + "</div></div>"
      + '<details class="box" style="display:block"><summary style="cursor:pointer"><b>🛠 ' + T("开发者选项（会写代码才需要）", "Developer options (coders only)") + '</b></summary><p class="tip" style="margin:8px 0">' + T("自己用 HTML / JavaScript 写游戏，上传单个 .html 或打包好的 .zip（≤ 900KB）。也可以复制 SDK 文档给 Claude / ChatGPT 帮你写。", "Upload your own HTML/ZIP game, or copy the SDK doc for an AI coding assistant.") + "</p>"
        + '<div class="row"><button class="b p" data-g266live="1">💻 ' + T("在线写代码 · 实时预览", "Code editor · live preview") + '</button></div>'
        + '<div class="row"><button class="b" data-g246up="1">⬆ ' + T("上传 .html / .zip", "Upload .html / .zip") + '</button><button class="b" data-g246doc="1">📋 ' + T("复制 SDK 文档", "Copy SDK doc") + "</button></div>"
        + '<p class="tip" style="margin:10px 0 4px"><b>' + T("场景设定（sceneKey）", "Scenes (sceneKey)") + "</b> · " + T("游戏调用 AI 时传 sceneKey，带上对应设定", "Pass sceneKey to include a setting") + "</p>"
        + sc.map((x, i) => '<div class="box"><div class="row">' + inp("game.scenes." + i + ".key", x.key, T("场景 key，例如 dm / live", "key, e.g. dm")) + '<button class="b d sm" data-del="game.scenes.' + i + '">' + T("删除", "Delete") + "</button></div>" + ta("game.scenes." + i + ".text", x.text, T("这个场景下 AI 要遵守的设定", "Setting for this scene")) + "</div>").join("")
        + '<button class="b sm" data-add="game.scenes">＋ ' + T("加一个场景", "Add scene") + "</button></details>";
  }

  /* ---- 上传：html 直接用；zip 解压后把脚本 / 样式 / 图片合成一个 html ---- */
  function loadJSZip() {
    return new Promise((res, rej) => { if (window.JSZip) return res(window.JSZip); const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"; s.onload = () => res(window.JSZip); s.onerror = () => rej(new Error("jszip")); document.head.appendChild(s); });
  }
  const MIME = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", svg: "image/svg+xml", mp3: "audio/mpeg", ogg: "audio/ogg", wav: "audio/wav", m4a: "audio/mp4", mp4: "video/mp4", webm: "video/webm", woff: "font/woff", woff2: "font/woff2", ttf: "font/ttf", json: "application/json", css: "text/css", js: "text/javascript" };
  async function zipToHtml(file) {
    const JSZip = await loadJSZip(); const z = await JSZip.loadAsync(file);
    const names = Object.keys(z.files).filter(n => !z.files[n].dir && !/(^|\/)(__MACOSX|\.DS_Store|node_modules)\b/.test(n));
    let idx = names.find(n => n === "index.html") || names.find(n => /^[^/]+\/index\.html$/.test(n));
    if (!idx) throw new Error(T("ZIP 里没有找到 index.html（要放在根目录或一层文件夹里）", "index.html not found"));
    const base = idx.replace(/index\.html$/, "");
    const norm = (from, ref) => { ref = ref.split(/[?#]/)[0]; if (/^(https?:|data:|blob:|\/\/)/.test(ref)) return null; let p = ref.startsWith("/") ? base + ref.slice(1) : (from.replace(/[^/]*$/, "") + ref); const out = []; p.split("/").forEach(s => { if (s === "..") out.pop(); else if (s && s !== ".") out.push(s); }); return out.join("/"); };
    const dataURI = async p => { const f = z.file(p); if (!f) return null; const ext = (p.split(".").pop() || "").toLowerCase(); const b64 = await f.async("base64"); return "data:" + (MIME[ext] || "application/octet-stream") + ";base64," + b64; };
    const fixCss = async (css, from) => { const parts = css.split(/url\(/); let out = parts[0]; for (let i = 1; i < parts.length; i++) { const m = parts[i].match(/^\s*(['"]?)([^'")]+)\1\s*\)/); if (m) { const p = norm(from, m[2]); const d = p ? await dataURI(p) : null; out += "url(" + (d ? '"' + d + '"' : m[1] + m[2] + m[1]) + ")" + parts[i].slice(m[0].length); } else out += "url(" + parts[i]; } return out; };
    let html = await z.file(idx).async("string");
    /* 样式 */
    const links = html.match(/<link\b[^>]*rel=["']?stylesheet["']?[^>]*>/gi) || [];
    for (const l of links) { const h = (l.match(/href=["']([^"']+)["']/i) || [])[1]; const p = h && norm(idx, h); const f = p && z.file(p); if (f) { const css = await fixCss(await f.async("string"), p); html = html.split(l).join("<style>" + css + "</style>"); } }
    /* 脚本 */
    const scripts = html.match(/<script\b[^>]*\bsrc=["'][^"']+["'][^>]*>\s*<\/script>/gi) || [];
    for (const sc of scripts) { const h = (sc.match(/src=["']([^"']+)["']/i) || [])[1]; const p = h && norm(idx, h); const f = p && z.file(p); if (f) { const js = (await f.async("string")).split("</scr" + "ipt").join("<\\/scr" + "ipt"); const isMod = /type=["']module["']/i.test(sc); html = html.split(sc).join("<script" + (isMod ? ' type="module"' : "") + ">" + js + "</scr" + "ipt>"); } }
    /* 图片 / 音视频 */
    const refs = html.match(/\b(?:src|href|poster)=["'][^"']+["']/gi) || [];
    for (const r of [...new Set(refs)]) { const v = r.replace(/^[a-z]+=["']|["']$/gi, ""); if (/\.(html?|css|js)$/i.test(v)) continue; const p = norm(idx, v); const d = p ? await dataURI(p) : null; if (d) html = html.split(r).join(r.split("=")[0] + '="' + d + '"'); }
    if (/<style>/.test(html)) { const st = html.match(/<style>[\s\S]*?<\/style>/g) || []; for (const s0 of st) html = html.split(s0).join(await fixCss(s0, idx)); }
    return html;
  }
  async function upload(P) {
    const i = document.createElement("input"); i.type = "file"; i.accept = ".html,.htm,.zip,text/html,application/zip";
    i.onchange = async () => {
      const f = i.files && i.files[0]; if (!f) return;
      if (f.size > 20 * 1048576) return toastS(T("文件超过 20MB", "File over 20MB"));
      try {
        toastS(T("正在读取游戏文件…", "Reading game file…"));
        const html = /\.zip$/i.test(f.name) || f.type === "application/zip" ? await zipToHtml(f) : await f.text();
        if (!/<html|<body|<script|<div/i.test(html)) return toastS(T("这不像一个网页文件", "This doesn't look like an HTML file"));
        if (html.length > MAXH) return toastS(T("合成后 " + Math.round(html.length / 1024) + "KB，超过 900KB：请压缩图片或改用图片链接", "Too large after inlining (" + Math.round(html.length / 1024) + "KB > 900KB)"));
        if (/sk-[a-z0-9_-]{16,}/i.test(html)) return toastS(T("文件里像是有 API 密钥，请删掉后再上传", "Looks like an API key is inside — remove it first"));
        P.game = Object.assign(P.game || {}, { on: true, std: false, html, name: f.name, at: Date.now() }); window.SS240_PERSIST && window.SS240_PERSIST();
        toastS(T("✓ 已上传，可以点「预览」试玩", "✓ Uploaded — try Preview")); window.SS240_RENDER && window.SS240_RENDER();
      } catch (e) { toastS(T("读取失败：", "Failed: ") + String((e && e.message) || e).slice(0, 80)); }
    };
    i.click();
  }

  /* ---- SDK 文档（按作者配置生成） ---- */
  function sdkDoc(P) {
    const stats = [].concat(...(P.pgroups || []).map(g => (g.attrs || []).filter(a => a.name).map(a => "  - 分组「" + (g.name || "基础") + "」· " + a.name + "（" + (a.type === "text" ? "文字" : "数值 " + (a.min || 0) + "~" + (a.max || "不限")) + "，初始 " + (a.init == null ? "空" : a.init) + "）")));
    const chars = (P.chars || []).filter(c => c.name).map(c => "  - " + c.name + "：" + (c.intro || ""));
    const items = (P.items || []).filter(x => x.name).map(x => "  - 「" + (x.group || "杂物") + "」" + x.name + " ×" + (x.count || 1));
    const cattrs = (P.cattrs || []).filter(a => a.name).map(a => a.name).join("、");
    const rels = (P.rels || []).filter(a => a.name).map(a => a.name).join("、");
    const scenes = ((P.game && P.game.scenes) || []).filter(x => x.key).map(x => "  - `" + x.key + "`：" + String(x.text || "").slice(0, 60));
    return [
      "# MIRU 游戏 SDK 说明（" + (P.title || "我的游戏") + "）", "",
      "这是 MIRU 互动剧平台的「沉浸创作」游戏。请用**一个自包含的 HTML 文件**写游戏（CSS/JS 内联，图片用链接或 data URI），在 MIRU 的沙箱 iframe 里运行，手机竖屏为主（宽约 400px）。不能访问外部 API、不能放任何密钥；AI 和存档全部通过 SDK。", "",
      "## 初始化", "```js", "const miru = await createMiruSDK();   // 全局函数，平台自动注入，不需要引入任何脚本", "```",
      "所有方法都返回 Promise。数据以「一局」为单位自动隔离：每开一局都是全新的存档，用固定的 key 读写即可，不要自己加局号。", "",
      "## 对话 miru.chat", "- `send({ message, topic?, sceneKey? })` → `{ id, content, changes, delta, full, options, createdNames }`：保存玩家消息 → AI 回复 → 保存。**界面上显示变化请用 `changes`（已经写好的文字数组，例如「体力 95→90」），不要直接打印 `delta` 对象**；`full` 是改完后的全量状态；`options` 是 3 个推荐行动。",
      "- 美术素材：`(await miru.game.info()).assets` → `{ cover, scenes: [{ kw, img }], characters: [{ name, avatar }] }`。scenes 是作者上传的场景图（地点里包含 kw 就用这张当背景），characters 是角色立绘 / 头像 —— 请用它们做背景和说话人立绘。",
      "- `generate({ topic?, sceneKey?, instruction?, save? = true })` → `{ id, content, delta, full }`：不发玩家消息，让 AI 接着演（开场白、NPC 主动说话、群聊里某个角色发言）。`instruction` 是这一次额外的导演指令。",
      "- `once({ prompt, json? })` → `{ content }` 或 `{ data }`：一次性生成（不进历史、不改状态），例如生成随机事件、商店货架、NPC 名字；`json: true` 时返回解析好的对象。",
      "- `save({ role: 'user'|'assistant'|'system', content, topic? })`、`messages({ topic?, limit? })`、`edit({ id, content })`、`delete({ id })`",
      "- `retry({ topic? })`：重新生成最后一条 AI 回复；`rollback({ id })`：回到这条消息，之后的消息删掉，状态恢复到那时。",
      "- **topic**：不同 topic 的对话历史互不可见，例如 `main`、`dm_角色名`、`group`。不传 topic 等于 `main`。同一个 topic 请串行 await。",
      "- **sceneKey**：带上作者配置的场景设定（只影响这一次调用，不进历史）。" + (scenes.length ? "本作品的场景：\n" + scenes.join("\n") : ""), "",
      "## 状态（AI 会读这些数据，并在每轮回复时自动更新）",
      "- `miru.world.get()` / `update({ time, date, location, region, weather })`（只有这 5 个字段）",
      "- `miru.player.get()` → `{ name, gender, description }`；`player.update({...})`",
      "- `miru.player.state.get(group?)` → `{ 分组: { 字段: { value, type, min, max } } }`；`player.state.update(group, { 字段: 值 })`（数值会自动夹在范围内）；`remove(group, [字段])`、`removeGroup(group)`。可用全局 `extractFieldValue(v)` 取原始值。" + (stats.length ? "\n  本作品的玩家属性：\n" + stats.join("\n") : ""),
      "- `miru.characters.list()` → `[{ name, intro, state }]`（人设只给 AI 看，不返回）；`characters.get(name)`；`characters.create({ name, description, intro })`；`characters.update(name, { description?, intro? })`；`characters.remove(name)`；`characters.state.get(name, group?)` / `characters.state.update(name, group, values)`" + (chars.length ? "\n  本作品的预设角色：\n" + chars.join("\n") : "\n  本作品没有预设角色：开局 AI 会按世界设定生成，剧情里出现的新人物会自动加入（send 返回的 createdNames）。") + (cattrs ? "\n  角色属性：" + cattrs : ""),
      "- `miru.relationships.list()` → `[{ a, b, label, ...字段 }]`；`relationships.set({ a, b, label?, ...字段 })`；`relationships.remove(a, b)`（a/b 是角色名，玩家写 \"player\"）" + (rels ? "\n  关系字段：" + rels : ""),
      "- `miru.inventory.list()` → `{ 分组: { 物品名: { count, description } } }`；`inventory.add({ group?, name, count?, description? })`；`inventory.remove({ name, count? })`" + (items.length ? "\n  开局物品：\n" + items.join("\n") : ""),
      "- `miru.custom.get(key?)` / `custom.set(key, value)` / `custom.update({ ... })`：自定义字段（默认 AI 也能看到，适合好感阶段、剧情开关）",
      "- `miru.save.get()` / `save.set(obj)` / `save.clear()`：游戏自己的运行状态（任意 JSON，≤ 256KB，**AI 看不到**），例如关卡、UI 状态",
      "- `miru.memory.get()` / `memory.set(text)` / `memory.append(text)`：永久记忆，每轮都给 AI 看",
      "- `miru.state.get()`：一次拿到 world / player / characters / relationships / inventory / custom / memory 全部", "",
      "## 其他", "- `miru.game.info()` → `{ title, sessionId, lang }`；`miru.toast(text)` 平台提示条；`miru.game.newSession()` 开新的一局（会重新加载游戏）",
      "- 出错时方法会抛异常（`err.message`），请 try/catch 并在界面上提示。", "",
      "## 世界设定（AI 已经知道，游戏里不用重复发）", String(P.core || "").slice(0, 2000)
    ].join("\n");
  }

  /* ---- 2026-12-04 在线写代码 · 实时预览（g266）----
     老板：游戏「开发者选项」里要能边写代码边看页面效果，不用每次上传 / 保存。
     ⇒ 开发者选项里「💻 在线写代码」：左边（手机在上面）是代码，右边是实时预览，停手 0.5 秒自动刷新；
       预览里有一个模拟的 miru SDK（对话会回一句示例文字、状态读写在内存里），方便调界面；真正的 AI 对话在「试玩看看」里。
       「保存为游戏界面」才会替换作品当前的界面；没保存就关掉会提醒。可以从当前界面、空白模板开始，也能一键复制 SDK 文档。 */
  const MOCK = "<scr" + "ipt>(function(){var st={world:{time:'夜晚',location:'预览场景'},player:{name:'玩家'},custom:{},save:{},memory:'',inv:{},chars:[{name:'示例角色',intro:'预览里的角色'}]};"
    + "var ok=function(v){return function(){return Promise.resolve(v===undefined?{}:(typeof v==='function'?v.apply(null,arguments):v));};};"
    + "window.miru={chat:{send:ok(function(o){return {id:Date.now(),content:'（预览模式：这里会是 AI 对「'+((o&&o.message)||'')+'」的回复。真实对话请在「试玩看看」里测试）',changes:['好感 10→12'],delta:{},options:['继续','离开']};}),generate:ok({content:'（预览：AI 接着演的内容）'}),once:ok({content:'（预览：一次性生成）',data:{}}),save:ok({}),messages:ok([]),edit:ok({}),delete:ok({}),retry:ok({content:'（预览：重新生成）'}),rollback:ok({})},"
    + "world:{get:ok(function(){return st.world;}),update:ok(function(o){Object.assign(st.world,o||{});return st.world;})},"
    + "player:{get:ok(function(){return st.player;}),update:ok(function(o){Object.assign(st.player,o||{});return st.player;}),state:{get:ok({}),update:ok({}),remove:ok({}),removeGroup:ok({})}},"
    + "characters:{list:ok(function(){return st.chars;}),get:ok(function(n){return st.chars[0];}),create:ok({}),update:ok({}),remove:ok({}),state:{get:ok({}),update:ok({})}},"
    + "relationships:{list:ok([]),set:ok({}),remove:ok({})},inventory:{list:ok(function(){return st.inv;}),add:ok({}),remove:ok({})},"
    + "custom:{get:ok(function(k){return k?st.custom[k]:st.custom;}),set:ok(function(k,v){st.custom[k]=v;}),update:ok(function(o){Object.assign(st.custom,o||{});})},"
    + "save:{get:ok(function(){return st.save;}),set:ok(function(o){st.save=o||{};}),clear:ok({})},memory:{get:ok(function(){return st.memory;}),set:ok(function(t){st.memory=t;}),append:ok(function(t){st.memory+=t;})},"
    + "state:{get:ok(function(){return st;})},game:{info:ok({title:'预览',sessionId:'preview',lang:'zh',assets:{cover:'',scenes:[],characters:[]}}),newSession:ok({})},"
    + "toast:function(t){var d=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;left:50%;bottom:20px;transform:translateX(-50%);background:#000c;color:#fff;padding:8px 14px;border-radius:999px;font:13px system-ui;z-index:99999';document.body.appendChild(d);setTimeout(function(){d.remove()},1800);}};"
    + "window.extractFieldValue=function(v){return v&&typeof v==='object'&&'value' in v?v.value:v;};"
    + "window.addEventListener('error',function(e){parent.postMessage({g266err:String(e.message||e)+(e.lineno?' （第 '+e.lineno+' 行）':'')},'*');});})();</scr" + "ipt>";
  const STARTER = '<!doctype html>\n<html lang="zh">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<style>\n  body{margin:0;font:15px/1.7 system-ui;background:#120f18;color:#f2eef8}\n  #log{padding:16px;display:flex;flex-direction:column;gap:10px;min-height:70vh}\n  .ai{background:#221b2e;border-radius:14px;padding:10px 14px}\n  .me{align-self:flex-end;background:linear-gradient(140deg,#8b5cff,#ff7fb0);border-radius:14px;padding:8px 12px}\n  form{display:flex;gap:8px;padding:12px;position:sticky;bottom:0;background:#120f18}\n  input{flex:1;padding:10px;border-radius:10px;border:1px solid #333;background:#1b1724;color:inherit}\n  button{padding:0 16px;border:0;border-radius:10px;background:#f0b77e;font-weight:700}\n</style>\n</head>\n<body>\n<div id="log"><div class="ai">欢迎来到这个世界。说点什么吧。</div></div>\n<form id="f"><input id="in" placeholder="说点什么…"><button>发送</button></form>\n<script>\n  const log = document.getElementById("log");\n  document.getElementById("f").onsubmit = async e => {\n    e.preventDefault();\n    const v = document.getElementById("in").value.trim(); if (!v) return;\n    log.insertAdjacentHTML("beforeend", "<div class=me></div>"); log.lastChild.textContent = v;\n    document.getElementById("in").value = "";\n    const r = await miru.chat.send({ message: v });\n    log.insertAdjacentHTML("beforeend", "<div class=ai></div>"); log.lastChild.textContent = r.content;\n  };\n</script>\n</body>\n</html>';
  function live(P) {
    const cur = (P.game && P.game.html) || STARTER;
    let d = document.getElementById("g266"); if (!d) { d = document.createElement("div"); d.id = "g266"; document.body.appendChild(d); }
    d.innerHTML = '<div class="hd"><button data-g266x="1">‹</button><b>💻 ' + T("在线写代码", "Code editor") + '</b><span class="st"></span><button class="g266sv" data-g266save="1">' + T("保存为游戏界面", "Save as game UI") + "</button></div>"
      + '<div class="tb"><button data-g266tpl="cur">' + T("从当前界面开始", "From current UI") + '</button><button data-g266tpl="new">' + T("空白模板", "Starter template") + '</button><button data-g266doc="1">📋 SDK</button><button data-g266full="1">⛶ ' + T("放大预览", "Bigger preview") + "</button></div>"
      + '<div class="bd"><textarea spellcheck="false" autocapitalize="off" autocomplete="off"></textarea><div class="pv"><iframe sandbox="allow-scripts allow-modals" referrerpolicy="no-referrer"></iframe><div class="err"></div></div></div>';
    const ta = d.querySelector("textarea"), fr = d.querySelector("iframe"), er = d.querySelector(".err"), stt = d.querySelector(".st");
    ta.value = cur; d.dataset.pid = P.id; d._P = P; d._saved = cur;
    const run = () => { er.textContent = ""; const h = ta.value; const inj = /<head[^>]*>/i.test(h) ? h.replace(/<head[^>]*>/i, m => m + MOCK) : MOCK + h; fr.srcdoc = inj; stt.textContent = (ta.value === d._saved ? "" : "● ") + Math.round(h.length / 1024) + "KB"; };
    let tm = 0; ta.addEventListener("input", () => { clearTimeout(tm); tm = setTimeout(run, 500); stt.textContent = "● " + Math.round(ta.value.length / 1024) + "KB"; });
    ta.addEventListener("keydown", e => { if (e.key === "Tab") { e.preventDefault(); const a = ta.selectionStart, b = ta.selectionEnd; ta.value = ta.value.slice(0, a) + "  " + ta.value.slice(b); ta.selectionStart = ta.selectionEnd = a + 2; ta.dispatchEvent(new Event("input")); } });
    run();
  }
  window.addEventListener("message", e => { const d = document.getElementById("g266"); if (!d || !e.data || !e.data.g266err) return; const er = d.querySelector(".err"); if (er) er.textContent = "⚠ " + e.data.g266err; });
  window.addEventListener("click", async e => {
    const t = e.target; if (!t.closest || !t.closest("#g266")) return; const d = document.getElementById("g266"), P = d._P, ta = d.querySelector("textarea");
    if (t.closest("[data-g266x]")) { if (ta.value !== d._saved && !d._warned) { d._warned = 1; toastS(T("还没保存，再点一次 ‹ 就不保存直接关掉", "Not saved — tap ‹ again to discard")); return; } d.remove(); return; }
    if (t.closest("[data-g266tpl]")) { ta.value = t.closest("[data-g266tpl]").dataset.g266tpl === "new" ? STARTER : ((P.game && P.game.html) || STARTER); ta.dispatchEvent(new Event("input")); return; }
    if (t.closest("[data-g266full]")) { d.classList.toggle("big"); return; }
    if (t.closest("[data-g266doc]")) { try { await navigator.clipboard.writeText(sdkDoc(P)); toastS(T("✓ 已复制 SDK 文档", "✓ Copied")); } catch (_) { toastS(T("复制失败，可以在开发者选项里点「复制 SDK 文档」", "Copy failed")); } return; }
    if (t.closest("[data-g266save]")) {
      const html = ta.value;
      if (!/<html|<body|<script|<div/i.test(html)) return toastS(T("这不像一个网页文件", "This doesn't look like an HTML file"));
      if (html.length > MAXH) return toastS(T("代码 " + Math.round(html.length / 1024) + "KB，超过 900KB", "Over 900KB"));
      if (/sk-[a-z0-9_-]{16,}/i.test(html)) return toastS(T("代码里像是有 API 密钥，请删掉后再保存", "Looks like an API key is inside"));
      P.game = Object.assign(P.game || {}, { on: true, std: false, ai: false, html, name: "code.html", at: Date.now() }); window.SS240_PERSIST && window.SS240_PERSIST();
      d._saved = html; d._warned = 0; d.querySelector(".st").textContent = Math.round(html.length / 1024) + "KB ✓"; toastS(T("✓ 已保存为游戏界面，可以点「试玩看看」测真实对话", "✓ Saved — use Preview to test real AI")); window.SS240_RENDER && window.SS240_RENDER();
    }
  }, true);
  { const c2 = document.createElement("style");
    c2.textContent = "#g266{position:fixed;inset:0;z-index:8500;display:flex;flex-direction:column;background:#0c0a10;color:#f2eef8}"
      + "#g266 .hd{display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 8px;background:#15111d}#g266 .hd b{flex:1;font-size:15px}#g266 .hd .st{font-size:12px;opacity:.6}"
      + "#g266 .hd button{flex:none;width:auto!important;height:34px;padding:0 12px;border-radius:999px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:inherit}#g266 .hd .g266sv{position:static!important;inset:auto!important;background:linear-gradient(140deg,#8b5cff,#ff7fb0);border:0;font-weight:700}"
      + "#g266 .tb{display:flex;gap:6px;padding:8px 12px;overflow-x:auto;background:#120e18;border-bottom:1px solid rgba(255,255,255,.06)}#g266 .tb button{flex:none;width:auto!important;padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:inherit;font-size:12.5px}"
      + "#g266 .bd{flex:1;min-height:0;display:grid;grid-template-rows:1fr 1fr}@media(min-width:760px){#g266 .bd{grid-template-rows:none;grid-template-columns:1fr 1fr}}"
      + "#g266 textarea{width:100%;height:100%;resize:none;border:0;outline:0;padding:12px;background:#0f0c15;color:#e9e3f3;font:12.5px/1.6 ui-monospace,Menlo,Consolas,monospace;tab-size:2;white-space:pre;overflow:auto}"
      + "#g266 .pv{position:relative;min-height:0;border-left:1px solid rgba(255,255,255,.08);border-top:1px solid rgba(255,255,255,.08);background:#fff}#g266 iframe{width:100%;height:100%;border:0;display:block;background:#fff}"
      + "#g266 .err{position:absolute;left:8px;right:8px;bottom:8px;font:12px/1.5 ui-monospace,monospace;color:#ffb3b3;background:rgba(40,0,0,.85);border-radius:8px;padding:0 8px}#g266 .err:empty{display:none}#g266 .err:not(:empty){padding:6px 8px}"
      + "#g266.big .bd{grid-template-rows:1fr 3fr}@media(min-width:760px){#g266.big .bd{grid-template-rows:none;grid-template-columns:1fr 2fr}}";
    document.head.appendChild(c2); }

  document.addEventListener("click", async e => {
    const t = e.target; if (!t.closest || !t.closest("#ss240")) return;
    const pid = (document.getElementById("ss240") || {}).dataset && document.getElementById("ss240").dataset.pid;
    const P = pid && S.ss240 && (S.ss240.projects || []).find(p => p.id === pid); if (!P) return;
    if (t.closest("[data-g266live]")) { e.preventDefault(); e.stopPropagation(); live(P); return; }
    if (t.closest("[data-g246up]")) { e.preventDefault(); e.stopPropagation(); upload(P); return; }
    if (t.closest("[data-g246sample]")) { e.preventDefault(); e.stopPropagation(); P.game = Object.assign(P.game || {}, { on: true, std: true, html: "", name: "", at: Date.now() }); P.theme = P.theme || { k: "night" }; window.SS240_PERSIST && window.SS240_PERSIST(); window.SS240_RENDER && window.SS240_RENDER(); toastS(T("已换成 MIRU 标准游戏界面，点「预览」看看", "Standard UI on — try Preview")); return; }
    if (t.closest("[data-g246doc]")) { e.preventDefault(); e.stopPropagation(); const d = sdkDoc(P); try { await navigator.clipboard.writeText(d); toastS(T("✓ 已复制 SDK 文档，贴给 AI 编程助手就行", "✓ Copied")); } catch (_) { try { sheet('<div class="stack"><h3 style="margin:0">SDK</h3><textarea style="width:100%;height:60vh;font-size:12px">' + E(d) + "</textarea></div>"); } catch (__) {} } return; }
    if (t.closest("[data-g246prev]")) { e.preventDefault(); e.stopPropagation(); if (window.GAME249) { GAME249.preview(P); return; } if (!P.game || !P.game.html) return; const W = window.SIM240 && SIM240.packOf ? SIM240.packOf(P) : null; open(null, { preview: true, title: P.title, spec: W && W.sim, chars: W && W.characters, html: P.game.html, scenes: P.game.scenes || [] }); }
  }, true);

  /* ================= 运行时 ================= */
  const css = document.createElement("style");
  css.textContent = "#g246{position:absolute;inset:0;z-index:95;background:#0c0a10;display:flex;flex-direction:column}#g246 .hd{display:flex;align-items:center;gap:8px;padding:8px 10px;background:#15111d;color:#f2eef8;font-size:14px}#g246 .hd b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#g246 .hd button{font:inherit;font-size:13px;border:1px solid rgba(255,255,255,.18);background:transparent;color:inherit;border-radius:999px;padding:5px 11px;cursor:pointer}#g246 iframe{flex:1;width:100%;border:0;background:#0c0a10}#g246 .pv{font-size:11px;color:#f0c674}";
  document.head.appendChild(css);
  const DB = () => { S.games246 = S.games246 || {}; return S.games246; };
  function newSession(ctx) {
    const sp = ctx.spec || {}, chars = ctx.chars || [];
    const ps = {};
    (sp.stats || []).forEach(a => { const g = a.g || T("基础", "Basics"); ps[g] = ps[g] || {}; ps[g][a.k] = { value: Number(a.v) || 0, type: "number", min: Number(a.min) || 0, max: a.max ? Number(a.max) : undefined }; });
    (sp.ptext || []).forEach(a => { const g = a.g || T("基础", "Basics"); ps[g] = ps[g] || {}; ps[g][a.k] = { value: a.v || "", type: "text" }; });
    const inv = {}; (sp.items || []).forEach(x => { const g = x.g || T("杂物", "Misc"); inv[g] = inv[g] || {}; inv[g][x.n] = { count: x.c || 1, description: x.d || "" }; });
    const ch0 = {}; const CA = (sp.cattrs || []).filter(a => a && a.name); const cst = () => { if (!CA.length) return {}; const g = {}; CA.forEach(a => { g[a.name] = a.type === "text" ? { value: a.init || "", type: "text" } : { value: Number(a.init) || 0, type: "number", min: Number(a.min) || 0, max: Number(a.max) || undefined }; }); return { [T("属性", "Stats")]: g }; };
    const hid = {}; (sp.chars || []).forEach(x => { if (x && x.appear === false) hid[x.name] = 1; });
    chars.forEach(c => { if (c && c.name) ch0[c.name] = { description: c.personality || "", intro: c.identity || "", avatar: c.portrait || "", hidden: !!hid[c.name], state: cst() }; });
    let p = {}; try { p = (typeof persona === "function" ? persona() : {}) || {}; } catch (_) {}
    return { id: uid("g"), at: Date.now(), world: { time: (sp.world && sp.world.initTime) || "", location: (sp.world && sp.world.initPlace) || "" }, player: { name: p.name || "", gender: p.gender || "", description: p.bio || "", state: ps }, chars: ch0, rels: [], inv, custom: {}, save: {}, memory: "", msgs: {}, snaps: {} };
  }
  let CTX = null, FRAME = null;
  function ctxSession() { return CTX && CTX.sess; }
  function persist() { if (!CTX || CTX.preview) return; try { const all = DB(); const G = all[CTX.wid] = all[CTX.wid] || { cur: null, sessions: {} }; Object.values(CTX.sess.msgs).forEach(L => { if (L.length > 200) L.splice(0, L.length - 200); }); const ks = Object.keys(CTX.sess.snaps); if (ks.length > 12) ks.slice(0, ks.length - 12).forEach(k => delete CTX.sess.snaps[k]); G.sessions[CTX.sess.id] = CTX.sess; G.cur = CTX.sess.id; const ids = Object.keys(G.sessions).sort((a, b) => G.sessions[b].at - G.sessions[a].at); ids.slice(6).forEach(k => delete G.sessions[k]); save(); } catch (_) {} }
  const full = s => ({ world: clone(s.world), player: { name: s.player.name, gender: s.player.gender, description: s.player.description, state: clone(s.player.state) }, characters: Object.keys(s.chars).map(n => ({ name: n, intro: s.chars[n].intro || "", avatar: s.chars[n].avatar || "", hidden: !!s.chars[n].hidden, state: clone(s.chars[n].state || {}) })), relationships: clone(s.rels), inventory: clone(s.inv), custom: clone(s.custom), memory: s.memory });
  function stateForAI(s) {
    const f = full(s);
    return JSON.stringify({ world: f.world, player: { name: f.player.name, state: f.player.state }, characters: Object.keys(s.chars).map(n => ({ name: n, persona_secret: String(s.chars[n].description || "").slice(0, 400), state: s.chars[n].state })), relationships: f.relationships, inventory: f.inventory, custom: f.custom }).slice(0, 9000);
  }
  function lore(sp, text) { return (sp.lore || []).filter(x => x.always || (x.keys || []).some(k => k && String(text).indexOf(k) >= 0)).map(x => x.text).join("\n").slice(0, 3000); }
  /* 2026-12-02 game249：AI 偶尔多包一层 {"state":{"资源":{"体力":90}}}，界面上就成了「资源 [object Object]」→ 拍平成 { 分组: { 字段: 标量 } } */
  function normG(o, defG, known) {
    const out = {}; if (!o || typeof o !== "object") return out;
    if (o.state && typeof o.state === "object" && Object.keys(o).length === 1) o = o.state;
    const put = (g, k, v) => { if (v == null || typeof v === "object") return; (out[g] = out[g] || {})[k] = v; };
    const findG = k => { for (const g of Object.keys(known || {})) if (known[g] && k in known[g]) return g; return null; };
    Object.keys(o).forEach(g => { const v = o[g];
      if (v && typeof v === "object" && !Array.isArray(v) && "value" in v && typeof v.value !== "object") put(findG(g) || defG, g, v.value);
      else if (v && typeof v === "object" && !Array.isArray(v)) Object.keys(v).forEach(k => { const x = v[k];
        if (x && typeof x === "object" && !Array.isArray(x)) { if ("value" in x) put(findG(k) || g, k, x.value); else Object.keys(x).forEach(k2 => put(findG(k2) || k, k2, x[k2] && typeof x[k2] === "object" ? x[k2].value : x[k2])); }
        else put(findG(k) || g, k, x); });
      else put(findG(g) || defG, g, v); });
    return out;
  }
  function applyDelta(s, d) {
    const out = {}; if (!d || typeof d !== "object") return out;
    if (d.player && typeof d.player === "object") d = Object.assign({}, d, { player: normG(d.player, T("状态", "Status"), s.player.state) });
    if (d.characters && typeof d.characters === "object") { const cc = {}; Object.keys(d.characters).forEach(n => { const c = s.chars[n]; cc[n] = normG(d.characters[n], T("属性", "Stats"), c && c.state); }); d = Object.assign({}, d, { characters: cc }); }
    if (d.world && typeof d.world === "object") { ["time", "date", "location", "region", "weather"].forEach(k => { if (d.world[k]) { s.world[k] = String(d.world[k]).slice(0, 80); (out.world = out.world || {})[k] = s.world[k]; } }); }
    if (d.player && typeof d.player === "object") Object.keys(d.player).forEach(g => { const vals = d.player[g]; if (!vals || typeof vals !== "object") return; s.player.state[g] = s.player.state[g] || {}; Object.keys(vals).forEach(k => { const o = s.player.state[g][k] || { type: typeof vals[k] === "number" ? "number" : "text" }; let v = vals[k]; if (o.type === "number") { v = Number(v); if (isNaN(v)) return; if (o.min != null) v = Math.max(o.min, v); if (o.max != null) v = Math.min(o.max, v); } o.value = v; s.player.state[g][k] = o; ((out.player = out.player || {})[g] = out.player[g] || {})[k] = v; }); });
    if (d.characters && typeof d.characters === "object") Object.keys(d.characters).forEach(n => { const c = s.chars[n]; if (!c) return; const gs = d.characters[n]; if (!gs || typeof gs !== "object") return; Object.keys(gs).forEach(g => { const vals = gs[g]; if (!vals || typeof vals !== "object") return; c.state[g] = c.state[g] || {}; Object.keys(vals).forEach(k => { const o0 = c.state[g][k] || { type: typeof vals[k] === "number" ? "number" : "text" }; let v0 = vals[k]; if (o0.type === "number") { v0 = Number(v0); if (isNaN(v0)) return; if (o0.min != null) v0 = Math.max(o0.min, v0); if (o0.max != null) v0 = Math.min(o0.max, v0); } c.state[g][k] = Object.assign(o0, { value: v0 }); if (c.hidden) c.hidden = false; (((out.characters = out.characters || {})[n] = out.characters[n] || {})[g] = out.characters[n][g] || {})[k] = vals[k]; }); }); });
    if (Array.isArray(d.relationships)) d.relationships.slice(0, 12).forEach(r => { if (!r || !r.a || !r.b) return; const i = s.rels.findIndex(x => x.a === r.a && x.b === r.b); const o = Object.assign(i >= 0 ? s.rels[i] : {}, r); if (i >= 0) s.rels[i] = o; else s.rels.push(o); (out.relationships = out.relationships || []).push(o); });
    if (d.inventory && typeof d.inventory === "object") { (d.inventory.add || []).slice(0, 10).forEach(x => { if (!x || !x.name) return; const g = x.group || T("物品", "Items"); s.inv[g] = s.inv[g] || {}; const o = s.inv[g][x.name] || { count: 0, description: x.description || "" }; o.count += Number(x.count) || 1; s.inv[g][x.name] = o; (out.inventory = out.inventory || { add: [], remove: [] }).add.push(x); }); (d.inventory.remove || []).slice(0, 10).forEach(x => { if (!x || !x.name) return; Object.keys(s.inv).forEach(g => { const o = s.inv[g][x.name]; if (!o) return; o.count -= Number(x.count) || 1; if (o.count <= 0) delete s.inv[g][x.name]; }); (out.inventory = out.inventory || { add: [], remove: [] }).remove.push(x); }); }
    if (d.custom && typeof d.custom === "object") Object.keys(d.custom).forEach(k => { s.custom[k] = d.custom[k]; (out.custom = out.custom || {})[k] = d.custom[k]; });
    const created = [];
    if (Array.isArray(d.newCharacters)) d.newCharacters.slice(0, 2).forEach(c => { if (!c || !c.name || s.chars[c.name] || Object.keys(s.chars).length >= 10) return; s.chars[c.name] = { description: String(c.description || "").slice(0, 400), intro: String(c.intro || "").slice(0, 120), state: {} }; created.push(c.name); });
    if (created.length) out.createdNames = created;
    return out;
  }
  /* 2026-12-03 老板截图：AI 设计的界面上显示「world → [object Object]」—— 游戏直接把 delta 对象打印出来了。
     ⇒ 每轮另外给一份能直接显示的文字 changes（「体力 95→90」「苏晚棠·好感 30→35」「获得 聚气丹」），SDK 文档要求界面用它。 */
  function describe(d, b) {
    const out = []; if (!d) return out; const v = x => x && typeof x === "object" && "value" in x ? x.value : x;
    const W = { time: T("时间", "Time"), date: T("日期", "Date"), location: T("地点", "Place"), region: T("地区", "Region"), weather: T("天气", "Weather") };
    if (d.world) Object.keys(d.world).forEach(k => out.push((W[k] || k) + " → " + d.world[k]));
    if (d.player) Object.keys(d.player).forEach(g => Object.keys(d.player[g] || {}).forEach(k => { let o; try { o = v(b.player.state[g][k]); } catch (_) {} const n = d.player[g][k]; out.push(typeof n === "number" && typeof o === "number" ? k + " " + o + "→" + n : k + " → " + n); }));
    if (d.characters) Object.keys(d.characters).forEach(nm => { const oc = (b.characters || []).find(c => c.name === nm) || {}; Object.keys(d.characters[nm] || {}).forEach(g => Object.keys(d.characters[nm][g] || {}).forEach(k => { let o; try { o = v(oc.state[g][k]); } catch (_) {} const n = d.characters[nm][g][k]; out.push(nm + "·" + (typeof n === "number" && typeof o === "number" ? k + " " + o + "→" + n : k + " → " + n)); })); });
    (d.relationships || []).forEach(r => out.push((r.a === "player" ? T("你", "You") : r.a) + " → " + (r.b === "player" ? T("你", "You") : r.b) + "：" + Object.keys(r).filter(k => k !== "a" && k !== "b").map(k => (k === "label" ? "" : k + " ") + r[k]).join(" ")));
    if (d.inventory) { (d.inventory.add || []).forEach(x => out.push(T("获得 ", "Got ") + x.name + (x.count > 1 ? "×" + x.count : ""))); (d.inventory.remove || []).forEach(x => out.push(T("失去 ", "Lost ") + x.name)); }
    (d.createdNames || []).forEach(n => out.push(T("新人物 ", "New: ") + n));
    return out.map(x => String(x).slice(0, 60)).slice(0, 12);
  }
  async function aiTurn(o) {
    const s = ctxSession(), sp = CTX.spec || {}, topic = o.topic || "main", hist = (s.msgs[topic] || []).slice(-30);
    const scene = o.sceneKey ? ((CTX.scenes || []).find(x => x.key === o.sceneKey) || {}).text || "" : "";
    const lastText = (o.message || "") + " " + hist.slice(-4).map(m => m.content).join(" ");
    const prompt = "You are the AI engine of an author-built interactive game on MIRU (narrator + every character). Stay in the author's world and rules. Adults only; no explicit sexual content." +
      "\nAUTHOR WORLD & RULES:\n" + String(sp.rules || "").slice(0, 6000) + (lore(sp, lastText) ? "\nLORE:\n" + lore(sp, lastText) : "") + (sp.rhythm ? "\nTIME PACE: " + sp.rhythm : "") +
      (scene ? "\nSCENE (" + o.sceneKey + "): " + scene : "") + (s.memory ? "\nPERMANENT MEMORY: " + s.memory : "") +
      "\nCURRENT GAME STATE (JSON): " + stateForAI(s) +
      "\nCONVERSATION (topic " + topic + "):\n" + hist.map(m => (m.role === "user" ? "PLAYER" : m.role === "system" ? "SYSTEM" : "AI") + ": " + m.content).join("\n") +
      (o.message != null ? "\nPLAYER: " + o.message : "") + (o.instruction ? "\nDIRECTOR NOTE FOR THIS REPLY: " + o.instruction : (o.message == null ? "\nContinue the scene (no new player input)." : "")) +
      "\nWrite the next reply (vivid, in character; the player's own actions are never written for them). Then update the state to reflect what happened." +
      ((() => { let ln = "mid", pv = "2"; try { ln = localStorage.getItem("miru_len190") || "mid"; pv = localStorage.getItem("miru_pov263") || "2"; } catch (_) {} /* 2026-12-05 老板：模拟器也要像剧本一样有篇幅 / 视角，文游排版 */ return "\nREPLY FORMAT: novel style. Narration in its own short paragraphs (one paragraph per line). Every spoken line on its own line as Name：“line” (Chinese) / Name: \"line\"." + (ln === "long" ? " LENGTH: long and immersive, 5-9 short paragraphs (about 350-600 Chinese characters), weaving narration, small actions and lines." : ln === "short" ? " LENGTH: short, 2-4 brief lines." : " LENGTH: adapt, brief for small talk, 3-6 paragraphs when the plot moves.") + (pv === "1" ? " POV: narration in first person from the main character's own perspective." : pv === "3" ? " POV: narration in third person; call the player by name, never you in narration." : " POV: second person; narration calls the player 你 / you.") + " Include \"options\": 3 short things the player could say or do next, in the player's own voice."; })()) + tweakBlock() +
      "\nReturn ONLY JSON: {\"reply\":\"...\",\"state\":{\"world\":{},\"player\":{\"<group>\":{\"<field>\":<value>}},\"characters\":{\"<name>\":{\"<group>\":{\"<field>\":<value>}}},\"relationships\":[{\"a\":\"<name or player>\",\"b\":\"<name or player>\",\"label\":\"...\"}],\"inventory\":{\"add\":[{\"group\":\"\",\"name\":\"\",\"count\":1,\"description\":\"\"}],\"remove\":[{\"name\":\"\",\"count\":1}]},\"custom\":{},\"newCharacters\":[{\"name\":\"\",\"description\":\"persona, AI-only\",\"intro\":\"short public intro\"}]}} — include only what changed. For player and characters use ONLY the group and field names that already exist in CURRENT GAME STATE, and every value is a plain number or a short text (never an object). Also add a top-level key \"options\":[3 short, different next actions the player could take, written from the player's side, max 18 characters each]. Language: " + (Z() ? "Simplified Chinese" : "English") + ".";
    let r = null; try { r = await ask(prompt, { modelTier: "default", timeout: 60000, maxTokens: 2400 }); } catch (e) { throw new Error(T("AI 暂时没有回应，请再试一次", "AI didn't respond — try again")); }
    const reply = String((r && (r.reply || r.text || r.content)) || "").trim(); if (!reply) throw new Error(T("AI 暂时没有回应，请再试一次", "AI didn't respond — try again"));
    const before = full(s);
    const delta = applyDelta(s, r.state || {});
    const changes = describe(delta, before);
    const options = (Array.isArray(r.options) ? r.options : []).map(x => String(x || "").trim()).filter(Boolean).slice(0, 4);
    return { reply, delta, options, changes };
  }
  const H = {
    /* 2026-12-05 老板：模拟器也要有剧本里每条消息下面的 🔊 配音、🖼 生图 —— 游戏页在沙盒里，通过这两个接口请主页面代办 */
    "ui.tts": async a => { const tx = String((a && a.text) || "").replace(/<[^>]+>/g, "").replace(/^[^：:\n]{1,10}[：:]/gm, "").slice(0, 600).trim(); if (!tx) return false; try { speak(tx, null); return true; } catch (_) { return false; } },
    "ui.image": async a => {
      if (typeof AIG === "undefined" || !AIG.mcp) throw new Error(T("这里暂时不能生图", "Image generation isn't available here"));
      const price = (typeof PRICES === "object" && PRICES.img) || 2;
      if (typeof spend === "function" && !spend(price, "img")) throw new Error(T("钻石不够", "Not enough diamonds"));
      const sp = CTX.spec || {}; let prompt = "";
      try { const r = await ask("Write ONE English prompt (max 70 words) for the FLUX text-to-image model: a photoreal cinematic vertical still of this exact moment of an interactive story. Adults only, fully clothed, no text or letters in the image. Output JSON {\"prompt\":\"...\"}.\nWORLD: " + String(sp.rules || "").slice(0, 600) + "\nMOMENT: " + String((a && a.text) || "").slice(0, 900), { modelTier: "quick", timeout: 20000 }); prompt = String((r && (r.prompt || r.text)) || ""); } catch (_) {}
      if (!prompt) prompt = "cinematic vertical still, moody light, " + String((a && a.text) || "").slice(0, 200);
      const res = await AIG.mcp.callTool(AIG.srv, AIG.tool, { prompt, width: 576, height: 1024, num_inference_steps: 24, randomize_seed: true }, { cache: false });
      const src = typeof aiImgFrom === "function" ? aiImgFrom(res) : null; if (!src) throw new Error(T("这次没画出来，再试一次", "Couldn't draw it — try again"));
      return { src };
    },
    "chat.send": async a => { const s = ctxSession(), topic = a.topic || "main"; if (!a.message) throw new Error("message required"); const L = s.msgs[topic] = s.msgs[topic] || []; const um = { id: uid("u"), role: "user", content: String(a.message).slice(0, 4000), at: Date.now() }; s.snaps[um.id] = clone({ world: s.world, player: s.player, chars: s.chars, rels: s.rels, inv: s.inv, custom: s.custom, memory: s.memory }); const r = await aiTurn({ topic, sceneKey: a.sceneKey, message: um.content, histBefore: true }); L.push(um); const am = { id: uid("a"), role: "assistant", content: r.reply, at: Date.now() }; L.push(am); persist(); return { id: am.id, userId: um.id, content: r.reply, delta: r.delta, changes: r.changes, options: r.options, full: full(s), createdNames: r.delta.createdNames || [] }; },
    "chat.generate": async a => { const s = ctxSession(), topic = a.topic || "main"; const r = await aiTurn({ topic, sceneKey: a.sceneKey, instruction: a.instruction }); const am = { id: uid("a"), role: "assistant", content: r.reply, at: Date.now() }; if (a.save !== false) { (s.msgs[topic] = s.msgs[topic] || []).push(am); } persist(); return { id: am.id, content: r.reply, delta: r.delta, changes: r.changes, options: r.options, full: full(s), createdNames: r.delta.createdNames || [] }; },
    "chat.once": async a => { const sp = CTX.spec || {}; const q = "Game world (for context): " + String(sp.rules || "").slice(0, 2500) + "\nTASK: " + String(a.prompt || a.message || "").slice(0, 4000) + (a.json ? "\nReturn ONLY the JSON object the task asks for." : "\nReturn ONLY JSON {\"text\":\"...\"}."); const r = await ask(q, { modelTier: "default", timeout: 45000 }); return a.json ? { data: r } : { content: String((r && (r.text || r.content || r.reply)) || "") }; },
    "chat.save": async a => { const s = ctxSession(), topic = a.topic || "main"; const m = { id: uid(a.role === "user" ? "u" : "a"), role: ["user", "assistant", "system"].includes(a.role) ? a.role : "assistant", content: String(a.content || "").slice(0, 4000), at: Date.now() }; (s.msgs[topic] = s.msgs[topic] || []).push(m); persist(); return m; },
    "chat.messages": async a => { const L = (ctxSession().msgs[(a && a.topic) || "main"] || []); return clone(L.slice(-(Number(a && a.limit) || 200))); },
    "chat.edit": async a => { const s = ctxSession(); for (const t of Object.keys(s.msgs)) { const m = s.msgs[t].find(x => x.id === a.id); if (m) { m.content = String(a.content || "").slice(0, 4000); persist(); return m; } } throw new Error("message not found"); },
    "chat.delete": async a => { const s = ctxSession(); Object.keys(s.msgs).forEach(t => { s.msgs[t] = s.msgs[t].filter(x => x.id !== a.id); }); persist(); return true; },
    "chat.retry": async a => { const s = ctxSession(), topic = (a && a.topic) || "main", L = s.msgs[topic] || []; let i = L.length - 1; while (i >= 0 && L[i].role !== "assistant") i--; if (i < 0) throw new Error("nothing to retry"); let u = i - 1; while (u >= 0 && L[u].role !== "user") u--; const um = u >= 0 ? L[u] : null; if (um && s.snaps[um.id]) Object.assign(s, clone(s.snaps[um.id])); L.splice(um ? u : i); const r = await aiTurn({ topic, sceneKey: a && a.sceneKey, message: um ? um.content : null }); if (um) L.push(um); const am = { id: uid("a"), role: "assistant", content: r.reply, at: Date.now() }; L.push(am); persist(); return { id: am.id, content: r.reply, delta: r.delta, changes: r.changes, options: r.options, full: full(s) }; },
    "chat.rollback": async a => { const s = ctxSession(); for (const t of Object.keys(s.msgs)) { const L = s.msgs[t], i = L.findIndex(x => x.id === a.id); if (i >= 0) { const cut = L[i].role === "user" ? i : i + 1; const firstCut = L.slice(cut).find(x => x.role === "user" && s.snaps[x.id]); const um = L[i].role === "user" ? L[i] : firstCut; if (um && s.snaps[um.id]) Object.assign(s, clone(s.snaps[um.id])); s.msgs[t] = L.slice(0, cut); persist(); return { full: full(s) }; } } throw new Error("message not found"); },
    "world.get": async () => clone(ctxSession().world),
    "world.update": async a => { const s = ctxSession(); Object.keys(a || {}).forEach(k => { if (!["time", "date", "location", "region", "weather"].includes(k)) throw new Error("world only has time/date/location/region/weather"); s.world[k] = String(a[k]).slice(0, 80); }); persist(); return clone(s.world); },
    "player.get": async () => { const p = ctxSession().player; return { name: p.name, gender: p.gender, description: p.description }; },
    "player.update": async a => { const p = ctxSession().player; ["name", "gender", "description"].forEach(k => { if (a && a[k] != null) p[k] = String(a[k]).slice(0, k === "description" ? 4000 : 40); }); persist(); return { name: p.name, gender: p.gender, description: p.description }; },
    "player.state.get": async a => { const st = ctxSession().player.state; return clone(a && a.group ? st[a.group] || {} : st); },
    "player.state.update": async a => { const out = applyDelta(ctxSession(), { player: { [a.group]: a.values || {} } }); persist(); return clone(ctxSession().player.state[a.group] || {}); },
    "player.state.remove": async a => { const g = ctxSession().player.state[a.group]; if (g) (a.keys || []).forEach(k => delete g[k]); persist(); return true; },
    "player.state.removeGroup": async a => { delete ctxSession().player.state[a.group]; persist(); return true; },
    "characters.list": async () => full(ctxSession()).characters,
    "characters.get": async a => { const c = ctxSession().chars[a.name]; return c ? { name: a.name, intro: c.intro || "", state: clone(c.state) } : null; },
    "characters.create": async a => { const s = ctxSession(); if (!a.name) throw new Error("name required"); if (Object.keys(s.chars).length >= 10 && !s.chars[a.name]) throw new Error("max 10 characters"); s.chars[a.name] = Object.assign(s.chars[a.name] || { state: {} }, { description: String(a.description || "").slice(0, 2000), intro: String(a.intro || "").slice(0, 300) }); persist(); return { name: a.name }; },
    "characters.update": async a => { const c = ctxSession().chars[a.name]; if (!c) throw new Error("character not found"); if (a.data && a.data.description != null) c.description = String(a.data.description).slice(0, 2000); if (a.data && a.data.intro != null) c.intro = String(a.data.intro).slice(0, 300); persist(); return true; },
    "characters.remove": async a => { delete ctxSession().chars[a.name]; persist(); return true; },
    "characters.state.get": async a => { const c = ctxSession().chars[a.name]; if (!c) return null; return clone(a.group ? c.state[a.group] || {} : c.state); },
    "characters.state.update": async a => { applyDelta(ctxSession(), { characters: { [a.name]: { [a.group]: a.values || {} } } }); persist(); const c = ctxSession().chars[a.name]; return c ? clone(c.state[a.group] || {}) : null; },
    "relationships.list": async () => clone(ctxSession().rels),
    "relationships.set": async a => { applyDelta(ctxSession(), { relationships: [a] }); persist(); return clone(ctxSession().rels); },
    "relationships.remove": async a => { const s = ctxSession(); s.rels = s.rels.filter(x => !(x.a === a.a && x.b === a.b)); persist(); return true; },
    "inventory.list": async () => clone(ctxSession().inv),
    "inventory.add": async a => { applyDelta(ctxSession(), { inventory: { add: [a] } }); persist(); return clone(ctxSession().inv); },
    "inventory.remove": async a => { applyDelta(ctxSession(), { inventory: { remove: [a] } }); persist(); return clone(ctxSession().inv); },
    "custom.get": async a => { const c = ctxSession().custom; return clone(a && a.key ? c[a.key] : c); },
    "custom.set": async a => { if (Object.keys(ctxSession().custom).length >= 100 && !(a.key in ctxSession().custom)) throw new Error("max 100 custom fields"); ctxSession().custom[a.key] = a.value; persist(); return true; },
    "custom.update": async a => { Object.assign(ctxSession().custom, a || {}); persist(); return clone(ctxSession().custom); },
    "save.get": async () => clone(ctxSession().save || {}),
    "save.set": async a => { const j = JSON.stringify(a || {}); if (j.length > 256 * 1024) throw new Error("save is over 256KB"); ctxSession().save = JSON.parse(j); persist(); return true; },
    "save.clear": async () => { ctxSession().save = {}; persist(); return true; },
    "memory.get": async () => ctxSession().memory || "",
    "memory.set": async a => { ctxSession().memory = String((a && a.text) || "").slice(0, 3000); persist(); return true; },
    "memory.append": async a => { const s = ctxSession(); s.memory = (s.memory ? s.memory + "\n" : "") + String((a && a.text) || ""); s.memory = s.memory.slice(-3000); persist(); return true; },
    "state.get": async () => full(ctxSession()),
    "game.info": async () => { const sp = CTX.spec || {}; return { title: CTX.title || "", sessionId: ctxSession().id, lang: Z() ? "zh" : "en", preview: !!CTX.preview, theme: CTX.theme || sp.theme || null, opening: String(sp.opening || ""), cmds: (sp.cmds || []).filter(Boolean).slice(0, 6), cover: CTX.cover || "", intro: String(CTX.intro || "").slice(0, 400), world: sp.world || null, assets: { cover: CTX.cover || "", scenes: (sp.scenes || []).filter(x => x && x.img).slice(0, 30).map(x => ({ kw: String(x.kw || ""), img: x.img })), characters: (CTX.chars || []).filter(c => c && c.name).map(c => ({ name: c.name, avatar: c.portrait || c.avatar || "" })) } }; },
    "game.newSession": async () => { CTX.sess = newSession(CTX); persist(); setTimeout(mount, 50); return true; },
    "toast": async a => { toastS(String((a && a.text) || "").slice(0, 120)); return true; }
  };
  /* 注入到游戏里的 SDK（在沙箱 iframe 里运行，只能通过 postMessage 和平台说话） */
  function sdkBoot() {
    var seq = 0, wait = {};
    window.addEventListener("message", function (e) { var d = e.data; if (!d || !d.g246r) return; var w = wait[d.id]; if (!w) return; delete wait[d.id]; if (d.ok) w[0](d.res); else { var er = new Error(d.err || "error"); w[1](er); } });
    function call(m, a) { return new Promise(function (res, rej) { var id = ++seq; wait[id] = [res, rej]; parent.postMessage({ g246: 1, id: id, m: m, a: a || {} }, "*"); }); }
    function streamWrap(m, a) { a = a || {}; var cb = { c: a.onChunk, d: a.onDone, s: a.onState, n: a.onCreatedCharacters }; var clean = {}; Object.keys(a).forEach(function (k) { if (typeof a[k] !== "function") clean[k] = a[k]; }); return call(m, clean).then(function (r) { try { (function lbl(o) { if (!o || typeof o !== "object") return; Object.keys(o).forEach(function (k) { lbl(o[k]); }); try { Object.defineProperty(o, "toString", { enumerable: false, configurable: true, value: function () { var self = this; return Object.keys(self).map(function (k) { var v = self[k]; return (/^\d+$/.test(k) ? "" : k + " ") + (v && typeof v === "object" ? String(v) : v); }).join("，"); } }); } catch (_) {} })(r && r.delta); } catch (_) {} try { if (cb.c) cb.c(r.content); if (cb.s && r.delta && Object.keys(r.delta).length) cb.s(r.delta, r.full); if (cb.n && r.createdNames && r.createdNames.length) cb.n(r.createdNames); if (cb.d) cb.d(r.id, { truncated: false }); } catch (_) {} return r; }); }
    var miru = {
      ui: { tts: function (t) { return call("ui.tts", { text: t }); }, image: function (t) { return call("ui.image", { text: t }); } },
      chat: { send: function (a) { return streamWrap("chat.send", a); }, generate: function (a) { return streamWrap("chat.generate", a); }, once: function (a) { return call("chat.once", a); }, save: function (a) { return call("chat.save", a); }, messages: function (a) { return call("chat.messages", a); }, edit: function (a) { return call("chat.edit", a); }, "delete": function (a) { return call("chat.delete", a); }, retry: function (a) { return streamWrap("chat.retry", a); }, rollback: function (a) { return call("chat.rollback", a); } },
      world: { get: function () { return call("world.get"); }, update: function (a) { return call("world.update", a); } },
      player: { get: function () { return call("player.get"); }, update: function (a) { return call("player.update", a); }, state: { get: function (g) { return call("player.state.get", { group: g }); }, update: function (g, v) { return call("player.state.update", { group: g, values: v }); }, remove: function (g, k) { return call("player.state.remove", { group: g, keys: k }); }, removeGroup: function (g) { return call("player.state.removeGroup", { group: g }); } } },
      characters: { list: function () { return call("characters.list"); }, get: function (n) { return call("characters.get", { name: n }); }, create: function (a) { return call("characters.create", a); }, update: function (n, d) { return call("characters.update", { name: n, data: d }); }, remove: function (n) { return call("characters.remove", { name: n }); }, state: { get: function (n, g) { return call("characters.state.get", { name: n, group: g }); }, update: function (n, g, v) { return call("characters.state.update", { name: n, group: g, values: v }); } } },
      relationships: { list: function () { return call("relationships.list"); }, set: function (a) { return call("relationships.set", a); }, remove: function (a, b) { return call("relationships.remove", { a: a, b: b }); } },
      inventory: { list: function () { return call("inventory.list"); }, add: function (a) { return call("inventory.add", a); }, remove: function (a) { return call("inventory.remove", a); } },
      custom: { get: function (k) { return call("custom.get", { key: k }); }, set: function (k, v) { return call("custom.set", { key: k, value: v }); }, update: function (o) { return call("custom.update", o); } },
      save: { get: function () { return call("save.get"); }, set: function (o) { return call("save.set", o); }, clear: function () { return call("save.clear"); } },
      memory: { get: function () { return call("memory.get"); }, set: function (t) { return call("memory.set", { text: t }); }, append: function (t) { return call("memory.append", { text: t }); } },
      state: { get: function () { return call("state.get"); } },
      game: { info: function () { return call("game.info"); }, newSession: function () { return call("game.newSession"); } },
      toast: function (t) { return call("toast", { text: t }); }
    };
    window.miru = miru;
    window.createMiruSDK = function () { return Promise.resolve(miru); };
    window.extractFieldValue = function (v) { return v && typeof v === "object" && "value" in v ? v.value : v; };
  }
  function srcdoc(html) {
    const boot = "<script>(" + sdkBoot.toString() + ")();</scr" + "ipt>";
    if (/<head[^>]*>/i.test(html)) return html.replace(/<head[^>]*>/i, m => m + boot);
    if (/<html[^>]*>/i.test(html)) return html.replace(/<html[^>]*>/i, m => m + "<head>" + boot + "</head>");
    return boot + html;
  }
  window.addEventListener("message", async e => {
    const d = e.data; if (!d || !d.g246 || !FRAME || e.source !== FRAME.contentWindow || !CTX) return;
    const reply = (ok, res, err) => { try { FRAME.contentWindow.postMessage({ g246r: 1, id: d.id, ok, res, err }, "*"); } catch (_) {} };
    const h = H[d.m]; if (!h) return reply(false, null, "unknown method " + d.m);
    try { reply(true, await h(d.a || {})); } catch (err) { reply(false, null, String((err && err.message) || err).slice(0, 200)); }
  });
  /* 2026-12-03 老板：打开模拟器，后台一直在放八王子的视频 → 游戏打开期间把页面上其它视频全部暂停、静音 */
  let vidT = null;
  function hushVideos() { try { document.querySelectorAll("video").forEach(v => { if (!v.closest("#g246") && !v.paused) { v.dataset.g246p = "1"; v.pause(); } }); } catch (_) {} }
  const wyOn = () => { try { return localStorage.getItem("miru_wy262b") !== "0"; } catch (_) { return true; } };   /* 2026-12-05 老板：模拟器默认就用剧本那样的排版（旁白铺底 + 台词卡片） */
  function mount() {
    if (!CTX) return;
    hushVideos(); clearInterval(vidT); vidT = setInterval(() => { if (!document.getElementById("g246")) { clearInterval(vidT); vidT = null; return; } hushVideos(); }, 800);
    let box = document.getElementById("g246");
    if (!box) { box = document.createElement("div"); box.id = "g246"; (document.querySelector("#dev") || document.body).appendChild(box); }
    box.innerHTML = '<div class="hd"><button data-g246x="1">‹</button><b>' + E(CTX.title || "") + (CTX.preview ? ' <span class="pv">' + T("预览 · 不存档", "Preview · not saved") + "</span>" : "") + '</b><button data-sk263set="1" title="' + T("篇幅与视角", "Length & POV") + '">Aa</button><button data-g246wy="1" title="' + T("文游模式 / 气泡模式", "Novel / bubble mode") + '">' + (wyOn() ? "📜" : "💬") + '</button><button data-g246s="1">' + T("存档", "Saves") + '</button><button data-g246more="1" title="' + T("更多", "More") + '">⋯</button></div><button class="g246immx" data-g246imm="1" title="' + T("退出沉浸", "Exit immersive") + '">⤢</button>';
    try { const m = (CTX.spec && CTX.spec.bgm) || ""; if (m && typeof bgmPlay === "function") { const on = localStorage.getItem("miru_g246bgm") !== "0"; const hb = document.createElement("button"); hb.setAttribute("data-g246bgm", "1"); hb.title = T("背景音乐", "Music"); hb.textContent = on ? "🎵" : "🔇"; const ref = box.querySelector("[data-sk263set]"); if (ref) ref.parentNode.insertBefore(hb, ref); if (on) bgmPlay(m); } } catch (_) {}   /* 作者选了背景音乐：进游戏自动播 */
    FRAME = document.createElement("iframe");
    /* 2026-12-04 老板：模拟器里没有文游模式 —— 游戏界面在独立的沙盒页面里，聊天页的设置传不进去 ⇒ 顶栏加 📜/💬，和聊天页共用同一个开关，加载后告诉游戏页 */
    FRAME.addEventListener("load", () => { try { FRAME.contentWindow.postMessage({ g246wy: wyOn() }, "*"); } catch (_) {} });
    FRAME.setAttribute("sandbox", "allow-scripts allow-forms allow-pointer-lock");
    FRAME.setAttribute("allow", "autoplay");
    FRAME.srcdoc = srcdoc(CTX.html);
    box.appendChild(FRAME);
  }
  async function open(wid, opt) {
    opt = opt || {};
    if (wid) {
      const w = wd(wid); const sp = (w && w.pack && w.pack.sim) || (w && w.sim240); if (!sp || !(sp.game || sp.std || sp.gk)) return toastS(T("这部作品没有游戏界面", "No game UI"));
      let chars = sp._chars;
      if (!chars && w.community) { try { const r = await capi("/works?id=" + encodeURIComponent(w.community)); if (r && r.ok && r.j.pack) chars = r.j.pack.characters || []; } catch (_) {} }
      const pk = w.pack || {}; CTX = { wid, title: (typeof Lz === "function" ? Lz(w.title) : w.title) || "", spec: sp, chars: chars || (pk.characters || []), html: (sp.game && sp.game.html) || (window.GAME249 && GAME249.STD) || SAMPLE_GAME, scenes: (sp.game && sp.game.scenes) || [], theme: sp.theme || null, cover: (pk.assets && pk.assets.cover) || w.cover || "", intro: (pk.meta && pk.meta.premise) || "" };
      const G = DB()[wid]; CTX.sess = (G && G.cur && G.sessions[G.cur]) || newSession(CTX);
      persist();
      try { track && track("engine246_play", {}); } catch (_) {}
    } else {
      CTX = Object.assign({ wid: "preview", preview: true }, opt); CTX.sess = newSession(CTX);
    }
    mount();
  }
  /* ---------- 2026-12-05 老板：剧本「…」菜单里的功能接进模拟器：沉浸模式 · 角色档案 · 调整 TA 的性格 · 回退上一轮 · 背景音乐 ---------- */
  function tweakBlock() { try { const tw = (ctxSession() && ctxSession().tweaks) || {}; const L = Object.keys(tw).filter(n => String(tw[n] || "").trim()); return L.length ? "\nPLAYER-REQUESTED PERSONALITY ADJUSTMENTS (follow them from now on, keep the character recognisable): " + L.map(n => n + ": " + String(tw[n]).slice(0, 300)).join(" | ") : ""; } catch (_) { return ""; } }
  const flatSt = o => { const out = []; (function walk(x, pre) { Object.keys(x || {}).forEach(k => { const v = x[k]; if (v && typeof v === "object" && !("value" in v) && !("count" in v)) walk(v, k); else out.push((pre && pre !== k ? "" : "") + k + " " + (v && typeof v === "object" ? ("value" in v ? v.value : v.count) : v)); }); })(o, ""); return out; };
  function moreSheet() {
    if (!CTX) return; const s = ctxSession(), hasBgm = !!(CTX.spec && CTX.spec.bgm);
    const row = (k, ic, t, sub) => '<button class="btn btn-g btn-block" style="text-align:left;display:flex;gap:10px;align-items:center" data-g246m="' + k + '"><span style="font-size:20px">' + ic + '</span><span style="flex:1"><b>' + t + '</b><br><small class="faint">' + sub + "</small></span></button>";
    try { sheet('<div class="stack" style="gap:8px"><h3 style="margin:0">⋯ ' + T("更多", "More") + "</h3>"
      + row("imm", "🧘", T("沉浸模式", "Immersive mode"), T("隐藏顶栏，只留故事；点右上角 ⤢ 退出", "Hide the top bar; tap ⤢ to exit"))
      + row("prof", "👥", T("角色档案", "Character profiles"), T("看看每个人的设定和现在的状态", "Who they are and their current state"))
      + row("tw", "🎭", T("调整 TA 的性格", "Adjust their personality"), T("告诉 AI 你希望某个角色变成什么样", "Tell the AI how a character should act"))
      + row("rb", "↩", T("回退上一轮", "Undo last turn"), T("撤回你上一句话和 AI 的回复，数值一起还原", "Take back your last line and the reply"))
      + (hasBgm ? row("bgm", localStorage.getItem("miru_g246bgm") === "0" ? "🔇" : "🎵", T("背景音乐", "Background music"), T("开 / 关", "On / off")) : "")
      + "</div>"); } catch (_) {}
  }
  function profSheet() {
    const s = ctxSession(); if (!s) return; const names = Object.keys(s.chars || {});
    const pic = n => { const c = (CTX.chars || []).find(x => x && x.name === n); return c && (c.portrait || "") || ""; };
    try { sheet('<div class="stack" style="gap:10px"><h3 style="margin:0">👥 ' + T("角色档案", "Character profiles") + "</h3>" + (names.length ? names.map(n => { const c = s.chars[n] || {}, st = flatSt(c.state || {}).slice(0, 12), p = pic(n); return '<div class="card" style="display:flex;gap:10px">' + (p ? '<img src="' + E(p) + '" alt="" style="width:56px;height:74px;object-fit:cover;border-radius:10px;flex:0 0 56px">' : "") + '<div style="flex:1;min-width:0"><b>' + E(n) + "</b>" + (c.description ? '<p class="faint" style="margin:4px 0 0;font-size:12.5px;line-height:1.55">' + E(String(c.description).slice(0, 260)) + "</p>" : "") + (st.length ? '<p style="margin:6px 0 0;font-size:12px;opacity:.85">' + st.map(E).join(" · ") + "</p>" : "") + (s.tweaks && s.tweaks[n] ? '<p style="margin:6px 0 0;font-size:12px;color:var(--gold)">🎭 ' + E(s.tweaks[n]) + "</p>" : "") + "</div></div>"; }).join("") : '<p class="faint">' + T("还没有角色登场", "No characters yet") + "</p>") + "</div>"); } catch (_) {}
  }
  function twSheet() {
    const s = ctxSession(); if (!s) return; const names = Object.keys(s.chars || {}); if (!names.length) return toastS(T("还没有角色登场", "No characters yet"));
    s.tweaks = s.tweaks || {};
    try { sheet('<div class="stack" style="gap:8px"><h3 style="margin:0">🎭 ' + T("调整 TA 的性格", "Adjust personality") + '</h3><p class="faint" style="margin:0;font-size:12.5px">' + T("比如「对我更温柔一点」「说话再毒舌些」「别那么快原谅我」。从下一轮开始生效，只影响这一局。", "e.g. “gentler with me”, “sharper tongue”. Applies from the next turn, this run only.") + '</p><select id="g246twn">' + names.map(n => '<option value="' + E(n) + '">' + E(n) + "</option>").join("") + '</select><textarea id="g246twt" rows="3" maxlength="300" placeholder="' + E(T("希望 TA 变成什么样…", "How should they act…")) + '">' + E(s.tweaks[names[0]] || "") + '</textarea><button class="btn btn-p btn-block" data-g246tws="1">' + T("保存", "Save") + "</button></div>"); } catch (_) {}
    const sel = document.getElementById("g246twn"); if (sel) sel.onchange = () => { const ta = document.getElementById("g246twt"); if (ta) ta.value = s.tweaks[sel.value] || ""; };
  }
  async function rollbackLast() {
    const s = ctxSession(); if (!s) return; let last = null;
    Object.keys(s.msgs || {}).forEach(t => (s.msgs[t] || []).forEach(m => { if (m && m.role === "user" && (!last || (m.at || 0) >= (last.at || 0))) last = m; }));
    if (!last) return toastS(T("还没有可以回退的对话", "Nothing to undo"));
    try { await H["chat.rollback"]({ id: last.id }); toastS(T("已回退到你上一句话之前", "Undid the last turn")); mount(); } catch (e) { toastS(T("这一轮回退不了", "Couldn't undo this turn")); }
  }
  const imcss = document.createElement("style"); imcss.textContent = "#g246 .g246immx{display:none}#g246.imm .hd{display:none!important}#g246.imm .g246immx{display:block;position:absolute;top:calc(8px + env(safe-area-inset-top,0px));right:10px;z-index:5;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(0,0,0,.45);color:#fff;font-size:15px;opacity:.6}#g246.imm iframe{height:100%!important}body:has(#g246) .sheet{z-index:130!important}";   /* 存档 / 更多 等弹层原来被游戏界面（z-index 95）挡在下面 */
  document.head.appendChild(imcss);
  window.addEventListener("click", e => {
    const t = e.target; if (!t || !t.closest) return; let x;
    if (t.closest("[data-g246more]")) { e.preventDefault(); e.stopPropagation(); moreSheet(); return; }
    if (t.closest("[data-g246imm]")) { e.preventDefault(); const b = document.getElementById("g246"); if (b) b.classList.remove("imm"); return; }
    if (t.closest("[data-g246tws]")) { e.preventDefault(); e.stopPropagation(); const s = ctxSession(), n = (document.getElementById("g246twn") || {}).value, v = String((document.getElementById("g246twt") || {}).value || "").trim(); if (s && n) { s.tweaks = s.tweaks || {}; if (v) s.tweaks[n] = v.slice(0, 300); else delete s.tweaks[n]; persist(); } try { closeSheet(); } catch (_) {} toastS(T("好的，下一轮开始按这个演", "Got it — applies from the next turn")); return; }
    if ((x = t.closest("[data-g246m]"))) {
      e.preventDefault(); e.stopPropagation(); const k = x.dataset.g246m; try { closeSheet(); } catch (_) {}
      setTimeout(() => {
        if (k === "imm") { const b = document.getElementById("g246"); if (b) b.classList.add("imm"); }
        else if (k === "prof") profSheet();
        else if (k === "tw") twSheet();
        else if (k === "rb") rollbackLast();
        else if (k === "bgm") { const mb = document.querySelector("[data-g246bgm]"); if (mb) mb.click(); }
      }, 120);
    }
  }, true);
  function savesSheet() {
    if (!CTX) return;
    if (CTX.preview) { try { sheet('<div class="stack" style="gap:8px"><h3 style="margin:0">' + T("预览", "Preview") + '</h3><p class="faint">' + T("预览不存档。", "Preview isn't saved.") + '</p><button class="btn btn-p btn-block" data-g246new="1">' + T("重新开始", "Restart") + "</button></div>"); } catch (_) {} return; }
    const G = DB()[CTX.wid] || { sessions: {} }; const L = Object.values(G.sessions).sort((a, b) => b.at - a.at);
    try { sheet('<div class="stack" style="gap:8px"><h3 style="margin:0">💾 ' + T("存档", "Saves") + '</h3><p class="faint" style="margin:0">' + T("每一局是一份独立的存档，最多保留 6 局。", "Each run is its own save (up to 6).") + '</p><button class="btn btn-p btn-block" data-g246new="1">＋ ' + T("开新的一局", "New run") + "</button>"
      + L.map(s => '<div class="card" style="display:flex;gap:8px;align-items:center"><div class="grow"><b>' + E((s.world && (s.world.location || s.world.time)) || T("一局", "Run")) + (s.id === G.cur ? T("（当前）", " (current)") : "") + '</b><div class="faint" style="font-size:12px">' + new Date(s.at).toLocaleString() + " · " + Object.values(s.msgs || {}).reduce((a, l) => a + l.length, 0) + T(" 条", " msgs") + "</div></div>" + (s.id === G.cur ? "" : '<button class="btn btn-sm" data-g246ld="' + s.id + '">' + T("继续", "Load") + "</button>") + "</div>").join("") + "</div>"); } catch (_) {}
  }
  window.addEventListener("click", e => {
    const t = e.target; if (!t.closest) return; let x;
    if (t.closest("[data-g246x]")) { e.preventDefault(); const b = document.getElementById("g246"); if (b) b.remove(); if (CTX && CTX.spec && CTX.spec.bgm) { try { bgmStop(); } catch (_) {} } FRAME = null; CTX = null; return; }
    { const mb = t.closest("[data-g246bgm]"); if (mb) { e.preventDefault(); const on = localStorage.getItem("miru_g246bgm") === "0"; try { localStorage.setItem("miru_g246bgm", on ? "1" : "0"); } catch (_) {} mb.textContent = on ? "🎵" : "🔇"; try { if (on && CTX && CTX.spec && CTX.spec.bgm) bgmPlay(CTX.spec.bgm); else bgmStop(); } catch (_) {} return; } }
    if (t.closest("[data-g246s]")) { e.preventDefault(); savesSheet(); return; }
    { const wb = t.closest("[data-g246wy]"); if (wb) { e.preventDefault(); const on = !wyOn(); try { localStorage.setItem("miru_wy262b", on ? "1" : "0"); } catch (_) {} wb.textContent = on ? "📜" : "💬"; try { document.body.classList.toggle("wy262", on); } catch (_) {} try { FRAME && FRAME.contentWindow.postMessage({ g246wy: on }, "*"); } catch (_) {} toastS(on ? T("📜 文游模式：一轮连成一整段", "Novel mode") : T("💬 气泡模式", "Bubble mode")); return; } }
    if (t.closest("[data-g246new]")) { e.preventDefault(); e.stopPropagation(); try { closeSheet(); } catch (_) {} CTX.sess = newSession(CTX); persist(); mount(); return; }
    if ((x = t.closest("[data-g246ld]"))) { e.preventDefault(); e.stopPropagation(); try { closeSheet(); } catch (_) {} const G = DB()[CTX.wid]; const s = G && G.sessions[x.dataset.g246ld]; if (s) { CTX.sess = s; s.at = Date.now(); persist(); mount(); } }
  }, true);
  window.ENGINE246 = { editorHTML, open, sdkDoc, SAMPLE_GAME, zipToHtml, _H: H, _ctx: () => CTX };
})();

/* ===== 2026-12-02 创作者等级 · 奖励落地（level247）=====
   老板：门槛和奖励你帮我设计；除了分成比例，其他的你可以做了。
   ⇒ 升级时弹祝贺卡（解锁了什么、离下一级还差多少）；
     Lv2：新作品进发现页「创作者专区」上方的「🌱 新人新作」；
     Lv3：创作者主页写个人简介、置顶 1 部作品；作品卡上显示等级徽章（Lv3 起）；
     Lv4 审核优先、Lv5 精选候选优先、Lv6 首页推荐位、Lv7 运营对接 —— 在后台对应页面生效 / 标出。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const T = (a, b) => Z() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const LS = { get: k => { try { return localStorage.getItem(k); } catch (_) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} } };
  const tok = () => { try { return cloudInfo().token || ""; } catch (_) { return ""; } };
  const css = document.createElement("style");
  css.textContent = ".lvb247{display:inline-block;font-size:10.5px;font-weight:700;padding:1px 6px;border-radius:999px;background:rgba(238,111,151,.18);color:#ee6f97;margin-left:4px;vertical-align:1px}"
    + ".cg247{text-align:center}.cg247 .big{font-size:64px;line-height:1;margin:6px 0}.cg247 ul{text-align:left;margin:8px 0;padding-left:20px;line-height:1.8;font-size:13.5px}"
    + ".bio247{font-size:13px;line-height:1.6;opacity:.85;max-width:340px;margin:2px auto 4px;white-space:pre-wrap}.ed247{font:inherit;font-size:12px;padding:4px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:transparent;color:inherit;cursor:pointer;margin-top:4px}"
    + ".nb247 .cr8-row{display:flex;gap:10px;overflow-x:auto;padding-bottom:4px}";
  document.head.appendChild(css);

  /* ---- 1) 升级祝贺卡 ---- */
  async function checkUp() {
    if (!tok()) return;
    let r = null; try { r = await capi("/works?author=me"); } catch (_) {} if (!r || !r.ok || !r.j.level) return;
    const L = r.j.level, key = "miru_lv247_" + String(r.j.author && r.j.author.id || "").slice(-12), seen = Number(LS.get(key) || 0);
    if (!seen) { LS.set(key, String(L.lv)); return; }
    if (L.lv <= seen) return;
    LS.set(key, String(L.lv));
    const got = (r.j.levels || []).filter(x => x.lv > seen && x.lv <= L.lv);
    const perks = [].concat(...got.map(x => (x.perks && (Z() ? x.perks.zh : x.perks.en)) || []));
    try {
      sheet('<div class="stack cg247" style="gap:6px"><div class="big">' + E(L.icon) + '</div><h3 style="margin:0">' + T("升级啦！", "Level up!") + " Lv" + L.lv + " " + E(Z() ? L.zh : L.en) + "</h3>"
        + (perks.length ? '<div class="faint">' + T("新解锁：", "Unlocked:") + "</div><ul>" + perks.map(p => "<li>" + E(p) + "</li>").join("") + "</ul>" : "")
        + (L.next ? '<div class="faint" style="font-size:12.5px">' + T("下一级 ", "Next: ") + E(L.next.icon) + " " + E(Z() ? L.next.zh : L.next.en) + T(" · 还差 ", " · ") + Math.max(0, L.next.xp - L.xp) + T(" 创作值", " points to go") + (L.next.need ? T("，且", ", and ") + E(Z() ? L.next.need.zh : L.next.need.en) : "") + "</div>" : "")
        + '<button class="btn btn-p btn-block" data-lv241me="1">' + T("看我的等级", "See my level") + "</button></div>");
    } catch (_) {}
    try { track && track("level247_up", { lv: L.lv }); } catch (_) {}
  }
  setTimeout(checkUp, 9000); setInterval(checkUp, 15 * 60000);

  /* ---- 2) 创作者主页：简介 + 置顶 ---- */
  function decoAuthor() {
    try {
      const box = document.getElementById("au240"); const d = window.MIRU_AUTHOR240_CUR && window.MIRU_AUTHOR240_CUR(); if (!box || !d) return;
      const hero = box.querySelector(".hero"); if (!hero || hero.dataset.l247) return; hero.dataset.l247 = "1";
      const pf = d.profile || {}, lv = (d.level && d.level.lv) || 1;
      const nums = hero.querySelector(".nums");
      if (pf.bio && nums) nums.insertAdjacentHTML("beforebegin", '<div class="bio247">' + E(pf.bio) + "</div>");
      if (pf.pin) { const b = box.querySelector('.grid [data-cwork="' + pf.pin + '"] .im'); if (b) b.insertAdjacentHTML("beforeend", '<em style="left:auto;right:6px">📌 ' + T("置顶", "Pinned") + "</em>"); }
      if (d.self) hero.insertAdjacentHTML("beforeend", lv >= 3 ? '<button class="ed247" data-ed247="1">✏️ ' + T("编辑简介 / 置顶作品", "Edit bio / pinned story") + "</button>" : '<div class="faint" style="font-size:11.5px;margin-top:4px">' + T("Lv3 起可以写个人简介、置顶作品", "Bio and pinned story unlock at Lv3") + "</div>");
    } catch (_) {}
  }
  window.addEventListener("click", async e => {
    const t = e.target; if (!t.closest) return;
    if (t.closest("[data-ed247]")) {
      e.preventDefault(); e.stopPropagation(); const d = window.MIRU_AUTHOR240_CUR && window.MIRU_AUTHOR240_CUR(); if (!d) return; const pf = d.profile || {};
      try { sheet('<div class="stack" style="gap:8px"><h3 style="margin:0">' + T("编辑主页", "Edit your page") + '</h3><textarea id="bio247" rows="4" maxlength="300" style="width:100%;padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--panel2);color:inherit;font:inherit" placeholder="' + T("介绍一下你自己和你写的故事（300 字以内）", "About you and your stories (300 chars)") + '">' + E(pf.bio || "") + '</textarea><select id="pin247" style="width:100%;padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--panel2);color:inherit"><option value="">' + T("不置顶", "No pinned story") + "</option>" + (d.works || []).map(w => '<option value="' + E(w.id) + '"' + (w.id === pf.pin ? " selected" : "") + ">" + E(w.title) + "</option>").join("") + '</select><button class="btn btn-p btn-block" data-sv247="1">' + T("保存", "Save") + "</button></div>"); } catch (_) {}
      return;
    }
    if (t.closest("[data-sv247]")) {
      e.preventDefault(); e.stopPropagation();
      const bio = (document.getElementById("bio247") || {}).value || "", pin = (document.getElementById("pin247") || {}).value || "";
      const r = await capi("/works", { json: { op: "profile", bio, pin } });
      if (r && r.ok) { try { closeSheet(); } catch (_) {} try { toast(T("已保存", "Saved")); } catch (_) {} try { window.MIRU_AUTHOR240 && window.MIRU_AUTHOR240("me"); } catch (_) {} }
      else try { toast((r && r.j && (r.j.error || (r.j.reasons || []).join("，"))) || T("没保存成功", "Failed")); } catch (_) {}
    }
  }, true);

  /* ---- 3) 发现页「🌱 新人新作」 + 4) 作品卡等级徽章 ---- */
  const LVW = {};
  if (typeof capi === "function") {
    const C0 = capi;
    capi = async function (path) {
      const r = await C0.apply(this, arguments);
      try { if (/^\/works\?(feed|author)=/.test(String(path || "")) && r && r.ok && r.j && Array.isArray(r.j.works)) r.j.works.forEach(w => { if (w && w.id && w.author_lv) LVW[w.id] = w.author_lv; }); } catch (_) {}
      return r;
    };
  }
  let nbBusy = false, nbAt = 0, nbList = null;
  async function newbie() {
    try {
      const hs = Array.from(document.querySelectorAll(".cr8-h")).filter(h => /创作者专区|Creator stories/.test(h.textContent || ""));
      if (!hs.length) return; const h = hs[0]; if (h.previousElementSibling && h.previousElementSibling.classList && h.previousElementSibling.classList.contains("nb247")) return;
      if (!nbList || Date.now() - nbAt > 600000) { if (nbBusy) return; nbBusy = true; try { const r = await capi("/works?feed=newbie&limit=60"); nbList = (r && r.ok && r.j.works) || []; nbAt = Date.now(); } catch (_) { nbList = []; } nbBusy = false; }
      if (!nbList.length || (h.previousElementSibling && h.previousElementSibling.classList.contains("nb247"))) return;
      const bg = w => w.cover ? ' style="background-image:url(\'' + E(w.cover) + '\');background-size:cover;background-position:center"' : "";
      h.insertAdjacentHTML("beforebegin", '<div class="nb247"><div class="cr8-h">🌱 ' + T("新人新作", "New voices") + '</div><div class="cr8-row">' + nbList.slice(0, 12).map(w => '<button class="cr8-pos" data-cwork="' + E(w.id) + '"><div class="cr8-pimg"' + bg(w) + "></div><b>" + E(w.title) + "</b><small>" + E(w.author || "") + "</small></button>").join("") + "</div></div>");
    } catch (_) {}
  }
  const ICON = { 3: "⭐", 4: "🔥", 5: "💎", 6: "🏅", 7: "👑", 8: "🌟" };
  function badges() {
    try {
      document.querySelectorAll("[data-cwork]").forEach(b => {
        if (b.dataset.l247) return; const lv = LVW[b.getAttribute("data-cwork")]; if (!lv) return; b.dataset.l247 = "1";
        if (lv < 3) return; const sm = b.querySelector("small"); if (sm) sm.insertAdjacentHTML("beforeend", '<span class="lvb247">' + (ICON[lv] || "") + "Lv" + lv + "</span>");
      });
    } catch (_) {}
  }
  function tick() { decoAuthor(); newbie(); badges(); }
  if (window.UI && typeof UI.add === "function") UI.add("level247", tick);
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; tick(); }, 400); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
})();

/* ===== 2026-12-02 AI 对话分成（share248）=====
   老板：创作者分成按你说的比例做（参考 Postype：5% / 7% / 10%）。
   ⇒ 玩家在某位创作者的作品里花钻石（剧情 / 模拟器里的 AI 对话），记一条 ugc_spend；服务器按创作者等级结算：Lv1–3 5%、Lv4–5 7%、Lv6 起 10%，
     打进创作者钱包（彩蛋仍是五五分）。创作者在自己的主页上能看到当前比例、作品里的对话流水和已到账钻石。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const T = (a, b) => Z() ? a : b;
  if (typeof spend === "function") {
    const S0 = spend;
    spend = function (n, why) {
      const ok = S0.apply(this, arguments);
      try {
        if (ok && n > 0 && !(S.plus && typeof PLUS_COVERS !== "undefined" && PLUS_COVERS.includes(why))) {
          const th = S.threads && S.threads[curT]; const wid = th && (th.wid || (th.sim && th.sim.wid)); const w = wid ? wd(wid) : null;
          if (w && w.community) track("ugc_spend", { cid: w.community, n: Math.min(200, Number(n) || 0), why: String(why || "").slice(0, 30) });
        }
      } catch (_) {}
      return ok;
    };
  }
  /* 创作者主页（自己看）显示分成 */
  let busy = false;
  function deco() {
    try {
      const box = document.getElementById("au240"); const d = window.MIRU_AUTHOR240_CUR && window.MIRU_AUTHOR240_CUR(); if (!box || !d || !d.self) return;
      const hero = box.querySelector(".hero"); if (!hero || hero.dataset.s248 || busy) return; hero.dataset.s248 = "1"; busy = true;
      capi("/promo?r=chatshare").then(r => {
        busy = false; if (!r || !r.ok || !r.j || r.j.rate == null) return;
        hero.insertAdjacentHTML("beforeend", '<div class="faint" style="font-size:12px;line-height:1.6;margin-top:6px;max-width:340px">💰 ' + T("分成：彩蛋 50% · AI 对话 ", "Earnings: eggs 50% · AI chat ") + Math.round(r.j.rate * 100) + "%" + T("（Lv1–3 5%、Lv4–5 7%、Lv6 起 10%）", " (Lv1–3 5%, Lv4–5 7%, Lv6+ 10%)") + "<br>" + T("作品里的对话流水 ", "Chat spend in your stories: ") + (r.j.gross || 0) + T(" 钻 · 已到账 ", " 💎 · paid ") + (r.j.paid || 0) + T(" 钻", " 💎") + "</div>");
      }).catch(() => { busy = false; });
    } catch (_) { busy = false; }
  }
  if (window.UI && typeof UI.add === "function") UI.add("share248", deco);
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; deco(); }, 500); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
})();

/* ===== 2026-12-02 游戏创作单独拿出来 + 好看的标准游戏界面 + AI 帮你做游戏（game249）=====
   老板：这个画面好粗糙啊，你看人家 Storvia 做的很好看；游戏有没有 AI 帮忙制作（除了专业版，游戏制作界面我也不太会用）；
         Storvia 是把游戏单独拿出来的，不是你这样子的。
   参考 Storvia：创作 → 新建创作 → 游戏，三种模式（轻量 / 深度 / 沉浸），页签「介绍 / 设定 / 开场 / 美化」，底部「AI 创作 · 预览 · 发布」。
   ⇒ 创作页最上面单独一个「🎮 游戏创作」入口（和模拟器工坊分开），作品列表只放游戏；
   ⇒ 新建游戏先选模式：轻量（只写一段设定）/ 深度（表单填数值、角色、关系、物品、事件，推荐）/ 沉浸（自己的界面：AI 写或上传 HTML）；
   ⇒ 「✨ AI 创作」：一句话说想做什么，AI 把名称、简介、设定、世界书、数值、角色、物品、事件、开场、快捷指令、界面风格全部填好；
     已经有内容时可以「在现有基础上改」（例如：加一个反派、改成修仙数值体系）；沉浸模式还能「✨ AI 设计游戏界面」直接生成整套 HTML；
   ⇒ MIRU 标准游戏界面（轻量 / 深度默认用它，模拟器也能选）：顶部地点 + 时间天气 + 数值条，叙事卡片（对白高亮、动作斜体、说话人标签），
     每轮变化用小标签显示（体力 −10、苏晚棠·好感 +5、获得 聚气丹），三个推荐行动，快捷指令，换个回复 / 撤回，
     「面板」里看状态、人物、关系、行囊；开局有封面页。7 套风格（星夜 / 墨韵古风 / 霓虹都市 / 晴空校园 / 暗夜哥特 / 星际科幻 / 甜心粉），
     可改主色、背景图、自定义 CSS；
   ⇒ 发现页单独一行「🎮 游戏」。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const T = (a, b) => Z() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const toastS = m => { try { toast(m); } catch (_) {} };

  /* ---- 收费（2026-12-03 老板：咱们有成本，按成本的 5 倍收）----
     成本按最贵的情况算：DeepSeek V4 Pro 高峰价 输入 $1.32 / 百万 token、输出 $3.96 / 百万 token（官方价，2026-12-03 查）；
     1 💎 按最大礼包实付约 $0.15、扣掉商店 15% 抽成约 ¥0.9 算（和配音、视频的定价口径一致）。
     · ✨ AI 创作（一次生成整份游戏设定）：约 5k 输入 + 7k 输出 ≈ $0.034；解析失败会升档重试一次，最坏 ≈ ¥0.5 → ×5 ≈ ¥2.5 → 💎3
     · ✨ AI 设计游戏界面（清单 + 整套 HTML + 不合格时补一次）：最坏约 35k 输入 + 35k 输出 ≈ $0.18 ≈ ¥1.3 → ×5 ≈ ¥6.5 → 💎8
     · 玩游戏的每一轮：和聊天一样扣「AI 回合」（MIRU_TUNE 里聊天的价格，免费 10 句用完后要买回合）；游戏里额外的一次性生成（弹幕、商店货架等）也算一回合。
     生成失败自动退回钻石。 */
  const PRICE_AI = 3, PRICE_UI = 8;
  const pay = (n, why) => { try { return typeof spend === "function" ? spend(n, why) : true; } catch (_) { return false; } };
  const refund = n => { try { S.keys = (S.keys || 0) + n; save(); toastS(T("没生成成功，💎" + n + " 已退回", "Failed — 💎" + n + " refunded")); } catch (_) {} };

  /* ================= 风格 ================= */
  const SERIF = '"Songti SC","Noto Serif SC","Source Han Serif SC","STSong",Georgia,serif';
  const SANS = 'system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif';
  const THEMES = {
    night: { zh: "星夜", en: "Starry night", v: { bg: "#0f0b17", sf: "#1a1426", sf2: "#251d35", fg: "#f3eef8", mute: "#a99cbd", acc: "#a78bfa", acc2: "#f472b6", line: "rgba(255,255,255,.08)", veil: "rgba(15,11,23,.82)", up: "#4ade80", down: "#fb7185", font: SANS, hfont: SANS, me: "#ffffff" } },
    ink: { zh: "墨韵古风", en: "Ink & paper", v: { bg: "#efe7d6", sf: "#fbf6ea", sf2: "#e8dcc4", fg: "#2b2420", mute: "#7d6e5f", acc: "#a33a2c", acc2: "#3c5a4a", line: "rgba(60,40,20,.14)", veil: "rgba(239,231,214,.86)", up: "#2f7d4f", down: "#a33a2c", font: SERIF, hfont: SERIF, me: "#ffffff" } },
    neon: { zh: "霓虹都市", en: "Neon city", v: { bg: "#07070d", sf: "#12121f", sf2: "#1c1c30", fg: "#eaf6ff", mute: "#8e9bb5", acc: "#ff3d9a", acc2: "#22d3ee", line: "rgba(34,211,238,.16)", veil: "rgba(7,7,13,.8)", up: "#22d3ee", down: "#ff3d9a", font: SANS, hfont: SANS, me: "#ffffff" } },
    campus: { zh: "晴空校园", en: "Blue-sky campus", v: { bg: "#eaf3ff", sf: "#ffffff", sf2: "#dde9fb", fg: "#1d2a3a", mute: "#62758c", acc: "#3b82f6", acc2: "#f59e0b", line: "rgba(29,42,58,.1)", veil: "rgba(234,243,255,.86)", up: "#16a34a", down: "#e11d48", font: SANS, hfont: SANS, me: "#ffffff" } },
    gothic: { zh: "暗夜哥特", en: "Gothic night", v: { bg: "#0b0606", sf: "#1a0e10", sf2: "#2a1518", fg: "#f1e6e6", mute: "#b29a9a", acc: "#d23a46", acc2: "#d4af37", line: "rgba(212,175,55,.16)", veil: "rgba(11,6,6,.82)", up: "#d4af37", down: "#ff5a66", font: SERIF, hfont: SERIF, me: "#ffffff" } },
    scifi: { zh: "星际科幻", en: "Sci-fi", v: { bg: "#050b14", sf: "#0d1a2b", sf2: "#14263d", fg: "#d9f1ff", mute: "#7f9bb3", acc: "#38bdf8", acc2: "#34d399", line: "rgba(56,189,248,.18)", veil: "rgba(5,11,20,.82)", up: "#34d399", down: "#f87171", font: SANS, hfont: 'ui-monospace,"SF Mono",Menlo,monospace', me: "#04121f" } },
    sweet: { zh: "甜心粉", en: "Sweet pink", v: { bg: "#fff0f5", sf: "#ffffff", sf2: "#ffe0ec", fg: "#3b1f2b", mute: "#9a6b80", acc: "#ec4899", acc2: "#8b5cf6", line: "rgba(59,31,43,.1)", veil: "rgba(255,240,245,.86)", up: "#16a34a", down: "#e11d48", font: SANS, hfont: SANS, me: "#ffffff" } }
  };

  /* ================= MIRU 标准游戏界面（在沙箱 iframe 里跑，只用 SDK） ================= */
  function stdGame(TH) {
    var miru, info = {}, ZH = true, busy = false, last = null, ptab = "me", lastUserId = null;
    window.addEventListener("message", function (e) { var d = e.data; if (d && typeof d === "object" && "g246wy" in d) document.body.classList.toggle("wy", !!d.g246wy); });
    function L(a, b) { return ZH ? a : b; }
    function $(s) { return document.querySelector(s); }
    function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
    function val(v) { return v && typeof v === "object" && "value" in v ? v.value : v; }
    function isNum(o) { return o && (o.type === "number" || typeof val(o) === "number"); }
    function hue(s) { var h = 0; s = String(s || ""); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360; return h; }
    function av(c, size) { size = size || 40; var st = 'width:' + size + 'px;height:' + size + 'px'; if (c.avatar) return '<span class="av" style="' + st + ';background-image:url(\'' + esc(c.avatar) + '\')"></span>'; return '<span class="av" style="' + st + ';background:hsl(' + hue(c.name) + ',55%,52%)">' + esc(String(c.name || "?").charAt(0)) + "</span>"; }
    function theme(t) {
      t = t || {}; var b = TH[t.k] || TH.night, r = document.documentElement.style;
      Object.keys(b.v).forEach(function (k) { r.setProperty("--" + k, b.v[k]); });
      if (t.acc && /^#[0-9a-f]{3,8}$/i.test(t.acc)) r.setProperty("--acc", t.acc);
      if (t.bg && /^(https?:|data:image)/.test(t.bg)) document.body.style.backgroundImage = 'linear-gradient(var(--veil),var(--veil)),url("' + String(t.bg).replace(/"/g, "") + '")';
      if (t.css) { var st = document.createElement("style"); st.textContent = String(t.css).slice(0, 20000); document.head.appendChild(st); }
      document.body.setAttribute("data-th", t.k || "night");
      var sf = String(getComputedStyle(document.documentElement).getPropertyValue("--sf")).trim(), m = /^#([0-9a-f]{6})$/i.exec(sf);
      if (m) { var n = parseInt(m[1], 16); r.setProperty("--glass", "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + ",.80)"); r.setProperty("--glass2", "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + ",.92)"); }
      if (t.bg) BGFIX = t.bg;
    }
    /* ---- 背景（场景图 / 封面）+ 立绘（2026-12-03 老板：不是有背景立绘吗，怎么比不上剧本模式）---- */
    var BGFIX = "", BGCUR = "", ASSETS = { scenes: [], characters: [], cover: "" };
    function setBg(url) { if (!url || url === BGCUR) return; BGCUR = url; var a = document.getElementById("bg"); var b = document.createElement("div"); b.className = "bgl"; b.style.backgroundImage = 'url("' + String(url).replace(/"/g, "") + '")'; a.appendChild(b); requestAnimationFrame(function () { b.classList.add("on"); }); setTimeout(function () { while (a.children.length > 1) a.removeChild(a.firstChild); }, 900); document.body.classList.add("hasbg"); }
    function sceneFor(loc) { loc = String(loc || ""); var hit = null; (ASSETS.scenes || []).forEach(function (x) { if (!hit && x.kw && loc.indexOf(x.kw) >= 0) hit = x.img; }); return hit || BGFIX || ASSETS.cover || ""; }
    function avatarOf(name) { var c = null; (ASSETS.characters || []).forEach(function (x) { if (x.name === name && x.avatar) c = x.avatar; }); if (!c && last && last.characters) last.characters.forEach(function (x) { if (x.name === name && x.avatar) c = x.avatar; }); return c; }
    function knownNames() { var n = {}; (ASSETS.characters || []).forEach(function (x) { n[x.name] = 1; }); if (last && last.characters) last.characters.forEach(function (x) { if (!x.hidden) n[x.name] = 1; }); return Object.keys(n).filter(Boolean).sort(function (a, b) { return b.length - a.length; }); }
    function speakerOf(text) { var t = String(text || ""), names = knownNames(), m = t.match(/^\s*([^\s：:“"「（(]{1,10})[：:]/m); if (m && names.indexOf(m[1]) >= 0) return m[1]; var best = null, pos = 1e9; names.forEach(function (n) { var i = t.indexOf(n); if (i >= 0 && i < pos && i < 60) { pos = i; best = n; } }); return best; }
    function inline(s) {
      return esc(s).replace(/(“[^”]{0,400}”|「[^」]{0,400}」|&quot;[^&]{1,400}&quot;)/g, "<q>$1</q>").replace(/\*([^*]{1,200})\*/g, "<i>$1</i>").replace(/（([^）]{1,80})）/g, "<i>（$1）</i>").replace(/\(([^)]{1,80})\)/g, "<i>($1)</i>").replace(/【([^】]{1,40})】/g, '<span class="tag">$1</span>');
    }
    function fmt(text) {
      text = String(text || "").replace(/\s*([^\s：:“”"「」（(，。！？、,.!?]{1,8})[：:]\s*(?=[“「"])/g, "\n$1：").replace(/([”」])[ \t]*(?=[^\s，。！？、,.!?”」])/g, "$1\n");   /* 模型常把台词和旁白挤成一大段 ⇒ 每句台词单独一行，才能排成剧本那样 */
      return String(text || "").split(/\n+/).map(function (l) {
        l = l.trim(); if (!l) return "";
        var m = l.match(/^([^\s：:“"「（(]{1,10})[：:]\s*(.+)$/);
        if (m && !/^(第|当|在|你|旁白|系统)$/.test(m[1])) return '<p class="say"><b class="who">' + esc(m[1]) + "</b>" + inline(m[2]) + "</p>";
        if (m && /^(旁白|系统)$/.test(m[1])) return "<p>" + inline(m[2]) + "</p>";
        return "<p>" + inline(l) + "</p>";
      }).join("");
    }
    /* ---- 顶部 ---- */
    var WI = { time: "🕐", date: "📅", location: "📍", region: "🗺️", weather: "🌤️" };
    function hud(s) {
      var w = s.world || {}, chips = [];
      ["time", "date", "region", "weather"].forEach(function (k) { if (w[k]) chips.push("<span>" + WI[k] + " " + esc(w[k]) + "</span>"); });
      try { var pres = (s.characters || []).filter(function (c) { return c && c.name && !c.hidden; }).map(function (c) { return c.name; }).slice(0, 5); if (pres.length) chips.push("<span>👥 " + esc(pres.join("、")) + "</span>"); } catch (e) {}   /* 「在场人物」和剧本一样 */
      var stats = [];
      var ps = (s.player && s.player.state) || {};
      Object.keys(ps).forEach(function (g) { Object.keys(ps[g] || {}).forEach(function (k) { var o = ps[g][k]; var v = val(o); if (v === "" || v == null) return;
        if (isNum(o)) { var mx = Number(o.max) || 0, pc = mx ? Math.max(0, Math.min(100, (Number(v) - (Number(o.min) || 0)) / (mx - (Number(o.min) || 0)) * 100)) : 0; stats.push('<div class="st"><small><span>' + esc(k) + "</span><b>" + esc(v) + (mx ? "<em>/" + mx + "</em>" : "") + "</b></small>" + (mx ? '<div class="bar"><i style="width:' + pc + '%"></i></div>' : '<div class="bar nb"></div>') + "</div>"); }
        else stats.push('<div class="st txt"><small><span>' + esc(k) + "</span></small><b>" + esc(String(v).slice(0, 16)) + "</b></div>"); }); });
      setBg(sceneFor(w.location));
      var cast = ((s.characters) || []).filter(function (c) { return !c.hidden; }).slice(0, 8);
      var castH = cast.length ? '<div class="cast">' + cast.map(function (c) { var a = avatarOf(c.name); return '<span class="cm" data-pan="1">' + (a ? '<i style="background-image:url(\'' + esc(a) + '\')"></i>' : '<i style="background:hsl(' + hue(c.name) + ',55%,52%)">' + esc(String(c.name).charAt(0)) + "</i>") + "<b>" + esc(c.name) + "</b></span>"; }).join("") + "</div>" : "";
      $("#hud").innerHTML = castH + '<div class="loc"><span class="lc">' + (w.location ? "📍 " + esc(w.location) : esc(info.title || "")) + '</span><button class="pb" data-pan="1">☰ ' + L("面板", "Panel") + "</button></div>" + (chips.length ? '<div class="wc">' + chips.join("") + "</div>" : "") + (stats.length ? '<div class="stats">' + stats.join("") + "</div>" : "");
    }
    /* ---- 本轮变化 → 小标签 ---- */
    function findOld(st, g, k) { try { return val(st[g][k]); } catch (e) { return undefined; } }
    function chips(d, before, after) {
      var out = []; if (!d) return "";
      if (d.world) Object.keys(d.world).forEach(function (k) { out.push(["w", (WI[k] || "") + " " + d.world[k]]); });
      var bp = (before && before.player && before.player.state) || {};
      if (d.player) Object.keys(d.player).forEach(function (g) { Object.keys(d.player[g] || {}).forEach(function (k) { var v = d.player[g][k], o = findOld(bp, g, k);
        if (typeof v === "number" && typeof o === "number") { var df = Math.round((v - o) * 10) / 10; if (df) out.push([df > 0 ? "up" : "dn", k + " " + (df > 0 ? "+" : "") + df]); }
        else if (v !== o) out.push(["t", k + " → " + v]); }); });
      if (d.characters) Object.keys(d.characters).forEach(function (n) { var oc = ((before && before.characters) || []).filter(function (c) { return c.name === n; })[0]; var os = (oc && oc.state) || {};
        Object.keys(d.characters[n] || {}).forEach(function (g) { Object.keys(d.characters[n][g] || {}).forEach(function (k) { var v = d.characters[n][g][k], o = findOld(os, g, k);
          if (typeof v === "number" && typeof o === "number") { var df = Math.round((v - o) * 10) / 10; if (df) out.push([df > 0 ? "up" : "dn", n + "·" + k + " " + (df > 0 ? "+" : "") + df]); }
          else if (v !== o) out.push(["t", n + "·" + k + "：" + v]); }); }); });
      (d.relationships || []).forEach(function (r) { var extra = Object.keys(r).filter(function (k) { return k !== "a" && k !== "b"; }).map(function (k) { return (k === "label" ? "" : k + " ") + r[k]; }).join(" "); out.push(["t", "🕸 " + (r.a === "player" ? L("你", "You") : r.a) + " → " + (r.b === "player" ? L("你", "You") : r.b) + (extra ? " · " + extra : "")]); });
      if (d.inventory) { (d.inventory.add || []).forEach(function (x) { out.push(["up", "🎒 " + L("获得 ", "+ ") + x.name + (x.count > 1 ? "×" + x.count : "")]); }); (d.inventory.remove || []).forEach(function (x) { out.push(["dn", "🎒 " + L("失去 ", "− ") + x.name + (x.count > 1 ? "×" + x.count : "")]); }); }
      (d.createdNames || []).forEach(function (n) { out.push(["new", "🆕 " + L("新人物 ", "New: ") + n]); });
      if (!out.length) return "";
      return '<div class="chips">' + out.slice(0, 10).map(function (c) { return '<span class="chip ' + c[0] + '">' + esc(c[1]) + "</span>"; }).join("") + "</div>";
    }
    /* ---- 消息 ---- */
    var log;
    function scroll() { log.scrollTop = log.scrollHeight; }
    function addMe(t) { var d = document.createElement("div"); d.className = "me"; d.textContent = t; log.appendChild(d); scroll(); return d; }
    function addAi(t) { var d = document.createElement("div"); d.className = "ai"; var sp = speakerOf(t), a = sp && avatarOf(sp); d.innerHTML = (sp ? '<div class="spk">' + (a ? '<i style="background-image:url(\'' + esc(a) + '\')"></i>' : '<i style="background:hsl(' + hue(sp) + ',55%,52%)">' + esc(sp.charAt(0)) + "</i>") + "<b>" + esc(sp) + "</b></div>" : "") + fmt(t); if (a) { d.classList.add("hasp"); d.style.setProperty("--por", 'url("' + String(a).replace(/"/g, "") + '")'); } tbar(d, t); log.appendChild(d); scroll(); return d; }
    /* 每条 AI 回复下面：😊 表情 · 🔊 配音 · 🖼 生图（和剧本一样） */
    function tbar(d, t) {
      var bar = document.createElement("div"); bar.className = "mt"; bar.innerHTML = '<span class="re"></span><button data-mr="1">😊</button><button data-mv="1">🔊</button><button data-mi="1">🖼</button>'; d.appendChild(bar);
      bar.querySelector("[data-mr]").onclick = function () { var pk = bar.querySelector(".pk"); if (pk) { pk.remove(); return; } pk = document.createElement("span"); pk.className = "pk"; ["❤️", "😊", "😳", "😢", "😡", "😂"].forEach(function (e) { var b = document.createElement("button"); b.textContent = e; b.onclick = function () { bar.querySelector(".re").textContent = e; pk.remove(); }; pk.appendChild(b); }); bar.insertBefore(pk, bar.firstChild); };
      bar.querySelector("[data-mv]").onclick = function () { try { miru.ui.tts(t); } catch (e) {} };
      bar.querySelector("[data-mi]").onclick = function () { var b = this; if (b.disabled) return; b.disabled = true; b.textContent = "…"; miru.ui.image(t).then(function (r) { if (r && r.src) { var im = document.createElement("img"); im.className = "gimg"; im.src = r.src; d.insertBefore(im, bar); scroll(); } }).catch(function (e) { var s = document.createElement("small"); s.className = "ger"; s.textContent = (e && e.message) || "error"; bar.appendChild(s); setTimeout(function () { s.remove(); }, 4000); }).then(function () { b.disabled = false; b.textContent = "🖼"; }); };
    }
    function typing() { var d = document.createElement("div"); d.className = "ai typing"; d.innerHTML = "<span></span><span></span><span></span>"; log.appendChild(d); scroll(); return d; }
    function tools() { var old = log.querySelector(".tools"); if (old) old.remove(); var d = document.createElement("div"); d.className = "tools"; d.innerHTML = '<button data-retry="1">↻ ' + L("换个回复", "Regenerate") + "</button>" + (lastUserId ? '<button data-undo="1">↶ ' + L("撤回这一步", "Undo") + "</button>" : ""); log.appendChild(d); }
    function options(list) {
      var box = $("#opts"); box.innerHTML = "";
      (list || []).slice(0, 3).forEach(function (o, i) { var b = document.createElement("button"); b.innerHTML = "<em>" + "ABC".charAt(i) + "</em>" + esc(o); b.onclick = function () { send(o); }; box.appendChild(b); });
    }
    async function refresh() { last = await miru.state.get(); hud(last); return last; }
    async function send(t) {
      t = String(t || "").trim(); if (!t || busy) return; busy = true; $("#go").disabled = true; $("#in").value = ""; grow(); options([]);
      var tl = log.querySelector(".tools"); if (tl) tl.remove();
      addMe(t); var ty = typing(); var before = last;
      try { var r = await miru.chat.send({ message: t, topic: "main" }); ty.remove(); lastUserId = r.userId || null; var a = addAi(r.content); var c = chips(r.delta, before, r.full); if (c) a.insertAdjacentHTML("afterend", c); last = r.full || last; hud(last); tools(); options(r.options); if (r.delta && Object.keys(r.delta).length) $(".pb").classList.add("dot"); }
      catch (e) { ty.remove(); var er = addAi(L("（", "(") + (e && e.message || "error") + L("）", ")")); er.classList.add("err"); var rb = document.createElement("button"); rb.className = "again"; rb.textContent = L("重试", "Try again"); rb.onclick = function () { er.remove(); rb.remove(); var mine = log.querySelectorAll(".me"); if (mine.length) mine[mine.length - 1].remove(); send(t); }; log.appendChild(rb); }
      busy = false; $("#go").disabled = false; scroll();
    }
    async function retry() { if (busy) return; busy = true; var tl = log.querySelector(".tools"); if (tl) tl.remove(); var ais = log.querySelectorAll(".ai"); var lastAi = ais[ais.length - 1]; var nx = lastAi && lastAi.nextElementSibling; if (nx && nx.classList.contains("chips")) nx.remove(); if (lastAi) lastAi.remove(); options([]); var ty = typing(); var before = last;
      try { var r = await miru.chat.retry({ topic: "main" }); ty.remove(); var a = addAi(r.content); var c = chips(r.delta, before, r.full); if (c) a.insertAdjacentHTML("afterend", c); last = r.full || last; hud(last); tools(); options(r.options); } catch (e) { ty.remove(); addAi(L("（换不了，再试一次）", "(Couldn't regenerate)")); }
      busy = false; scroll(); }
    async function undo() { if (busy || !lastUserId) return; busy = true; try { await miru.chat.rollback({ id: lastUserId }); lastUserId = null; await load(); } catch (e) {} busy = false; }
    async function load() {
      log.innerHTML = ""; options([]);
      var ms = await miru.chat.messages({ topic: "main" });
      ms.forEach(function (m) { if (m.role === "user") { addMe(m.content); lastUserId = m.id; } else if (m.role === "assistant") addAi(m.content); });
      await refresh(); if (ms.length && ms[ms.length - 1].role === "assistant" && ms.length > 1) tools();
      return ms.length;
    }
    async function opening() {
      var ty = typing();
      try {
        if (info.opening && info.opening.trim()) { await miru.chat.save({ role: "assistant", content: info.opening.trim(), topic: "main" }); ty.remove(); addAi(info.opening.trim()); await refresh(); return; }
        var r = await miru.chat.generate({ topic: "main", instruction: L("写开场：用第二人称把玩家带进这个世界，交代地点、处境和眼前的第一件事，结尾留一个钩子。", "Write the opening: second person, set the scene and the first hook.") }); ty.remove(); var a = addAi(r.content); last = r.full || last; hud(last); options(r.options);
      } catch (e) { ty.remove(); addAi(L("（开场没生成出来，直接说说你想做什么吧）", "(Couldn't write the opening — just tell me what you do)")); }
    }
    /* ---- 面板 ---- */
    function panel() {
      var s = last || {}, h = "";
      var tabs = [["me", L("状态", "Status")], ["ppl", L("人物", "People")], ["rel", L("关系", "Bonds")], ["bag", L("行囊", "Bag")]];
      if (ptab === "me") { var ps = (s.player && s.player.state) || {}; var gs = Object.keys(ps);
        h = (s.player && s.player.name ? '<div class="pname">' + esc(s.player.name) + "</div>" : "") + (gs.length ? gs.map(function (g) { return '<div class="grp"><h4>' + esc(g) + "</h4>" + Object.keys(ps[g]).map(function (k) { var o = ps[g][k], v = val(o); if (isNum(o)) { var mx = Number(o.max) || 0, pc = mx ? Math.max(0, Math.min(100, (Number(v) - (Number(o.min) || 0)) / (mx - (Number(o.min) || 0)) * 100)) : 0; return '<div class="row"><span>' + esc(k) + "</span><b>" + esc(v) + (mx ? " / " + mx : "") + "</b></div>" + (mx ? '<div class="bar"><i style="width:' + pc + '%"></i></div>' : ""); } return '<div class="row"><span>' + esc(k) + "</span><b>" + esc(v || "—") + "</b></div>"; }).join("") + "</div>"; }).join("") : '<p class="empty">' + L("还没有数值", "No stats yet") + "</p>"); }
      if (ptab === "ppl") { var cs = s.characters || []; h = cs.length ? cs.map(function (c) { if (c.hidden) return '<div class="pc"><span class="av q">?</span><div><b>' + L("未出场", "Not met yet") + "</b><small>" + L("剧情推进后登场", "Appears later") + "</small></div></div>"; var st = c.state || {}; var rows = Object.keys(st).map(function (g) { return Object.keys(st[g] || {}).map(function (k) { var o = st[g][k], v = val(o); if (isNum(o) && Number(o.max)) { var pc = Math.max(0, Math.min(100, (Number(v) - (Number(o.min) || 0)) / (Number(o.max) - (Number(o.min) || 0)) * 100)); return '<div class="mini"><span>' + esc(k) + " " + esc(v) + '</span><div class="bar"><i style="width:' + pc + '%"></i></div></div>'; } return '<div class="mini"><span>' + esc(k) + "：" + esc(v) + "</span></div>"; }).join(""); }).join(""); return '<div class="pc">' + av(c, 46) + "<div><b>" + esc(c.name) + "</b><small>" + esc(c.intro || "") + "</small>" + rows + "</div></div>"; }).join("") : '<p class="empty">' + L("还没有遇到任何人", "No one met yet") + "</p>"; }
      if (ptab === "rel") { var rs = s.relationships || []; h = rs.length ? rs.map(function (r) { var ex = Object.keys(r).filter(function (k) { return k !== "a" && k !== "b"; }).map(function (k) { return '<span class="chip">' + (k === "label" ? "" : esc(k) + " ") + esc(r[k]) + "</span>"; }).join(""); return '<div class="rl"><b>' + esc(r.a === "player" ? L("你", "You") : r.a) + "</b> → <b>" + esc(r.b === "player" ? L("你", "You") : r.b) + "</b><div>" + ex + "</div></div>"; }).join("") : '<p class="empty">' + L("关系会随着剧情出现在这里", "Bonds appear as the story goes") + "</p>"; }
      if (ptab === "bag") { var inv = s.inventory || {}; var gk = Object.keys(inv).filter(function (g) { return Object.keys(inv[g] || {}).length; }); h = gk.length ? gk.map(function (g) { return '<div class="grp"><h4>' + esc(g) + '</h4><div class="items">' + Object.keys(inv[g]).map(function (n) { var it = inv[g][n]; return '<div class="it" title="' + esc(it.description || "") + '"><b>' + esc(n) + "</b><em>×" + esc(it.count) + "</em>" + (it.description ? "<small>" + esc(it.description) + "</small>" : "") + "</div>"; }).join("") + "</div></div>"; }).join("") : '<p class="empty">' + L("行囊空空", "Your bag is empty") + "</p>"; }
      var p = $("#pan"); p.innerHTML = '<div class="sh"><div class="grab"></div><div class="tb">' + tabs.map(function (t) { return '<button data-pt="' + t[0] + '" class="' + (t[0] === ptab ? "on" : "") + '">' + t[1] + "</button>"; }).join("") + '<button class="x" data-pclose="1">✕</button></div><div class="pb2">' + h + "</div></div>"; p.classList.add("on"); $(".pb").classList.remove("dot");
    }
    function grow() { var i = $("#in"); i.style.height = "auto"; i.style.height = Math.min(120, i.scrollHeight) + "px"; }
    function splash(go) {
      var sp = $("#splash"); sp.innerHTML = '<div class="cv"' + (info.cover ? ' style="background-image:url(\'' + esc(info.cover) + '\')"' : "") + '></div><div class="sc"><h1>' + esc(info.title || "") + "</h1>" + (info.intro ? "<p>" + esc(info.intro) + "</p>" : "") + '<button id="start">▶ ' + L("开始游戏", "Start") + "</button></div>"; sp.classList.add("on");
      $("#start").onclick = function () { sp.classList.remove("on"); go(); };
    }
    document.addEventListener("click", function (e) {
      var t = e.target; if (!t.closest) return;
      if (t.closest("[data-pan]")) { panel(); return; }
      if (t.closest("[data-pclose]") || t.id === "pan") { $("#pan").classList.remove("on"); return; }
      var x = t.closest("[data-pt]"); if (x) { ptab = x.getAttribute("data-pt"); panel(); return; }
      if (t.closest("[data-retry]")) { retry(); return; }
      if (t.closest("[data-undo]")) { undo(); return; }
      x = t.closest("[data-cmd]"); if (x) { send(x.getAttribute("data-cmd")); return; }
    });
    (async function () {
      log = $("#log");
      try { miru = await createMiruSDK(); info = await miru.game.info(); } catch (e) { log.innerHTML = '<div class="ai err">SDK error</div>'; return; }
      ZH = info.lang !== "en"; ASSETS = info.assets || ASSETS; if (!ASSETS.cover) ASSETS.cover = info.cover || ""; theme(info.theme); setBg(BGFIX || ASSETS.cover);
      $("#in").placeholder = L("你想做什么？也可以直接说话", "What do you do? Or just talk"); $("#go").textContent = L("发送", "Send");
      var cm = (info.cmds && info.cmds.length ? info.cmds : [L("四处看看", "Look around"), L("推进剧情", "Move on"), L("找人聊聊", "Talk to someone")]);
      $("#cmds").innerHTML = cm.map(function (c) { return '<button data-cmd="' + esc(c) + '">' + esc(c) + "</button>"; }).join("");
      $("#go").onclick = function () { send($("#in").value); };
      $("#in").addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); send($("#in").value); } });
      $("#in").addEventListener("input", grow);
      var n = await load();
      if (!n) splash(opening);
    })();
  }
  const STD_CSS = ":root{--bg:#0f0b17;--sf:#1a1426;--sf2:#251d35;--fg:#f3eef8;--mute:#a99cbd;--acc:#a78bfa;--acc2:#f472b6;--line:rgba(255,255,255,.08);--veil:rgba(15,11,23,.82);--up:#4ade80;--down:#fb7185;--font:system-ui,sans-serif;--hfont:system-ui,sans-serif;--me:#fff}"
    + "*{box-sizing:border-box}html,body{margin:0;height:100%}body{background:var(--bg) center/cover no-repeat;color:var(--fg);font:15.5px/1.8 var(--font);display:flex;flex-direction:column;overflow:hidden;-webkit-font-smoothing:antialiased}"
    + "button{font:inherit;cursor:pointer}"
    + "#hud{flex:none;padding:10px 14px 9px;background:var(--sf);border-bottom:1px solid var(--line);box-shadow:0 6px 18px rgba(0,0,0,.12);position:relative;z-index:2}"
    + ".loc{display:flex;align-items:center;gap:8px}.lc{font-family:var(--hfont);font-weight:700;font-size:16px;color:var(--acc);letter-spacing:.02em;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"
    + ".pb{flex:none;position:relative;font-size:12.5px;color:var(--fg);background:var(--sf2);border:1px solid var(--line);border-radius:999px;padding:4px 11px}.pb.dot:after{content:'';position:absolute;top:-2px;right:-2px;width:8px;height:8px;border-radius:50%;background:var(--acc2)}"
    + ".wc{display:flex;gap:6px;flex-wrap:wrap;margin-top:5px}.wc span{font-size:12px;line-height:1.5;color:var(--mute);background:var(--sf2);border-radius:999px;padding:2px 9px}"
    + ".stats{display:flex;gap:12px;overflow-x:auto;margin-top:8px;padding-bottom:2px;scrollbar-width:none}.stats::-webkit-scrollbar{display:none}"
    + ".st{flex:0 0 auto;min-width:78px}.st small{display:flex;justify-content:space-between;gap:6px;font-size:11.5px;line-height:1.5;color:var(--mute)}.st small b{color:var(--fg);font-weight:700}.st small em{font-style:normal;color:var(--mute);font-weight:400}.st.txt b{display:block;font-size:12.5px;line-height:1.4}"
    + ".bar{height:5px;border-radius:9px;background:var(--sf2);overflow:hidden;margin-top:2px}.bar.nb{opacity:0}.bar i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,var(--acc),var(--acc2));transition:width .7s cubic-bezier(.2,.8,.2,1)}"
    + "#log{flex:1;overflow-y:auto;padding:16px 14px 10px;display:flex;flex-direction:column;gap:12px;scroll-behavior:smooth}"
    + ".ai{background:var(--sf);border:1px solid var(--line);border-radius:6px 18px 18px 18px;padding:13px 16px;max-width:96%;box-shadow:0 8px 26px rgba(0,0,0,.12);animation:in .4s ease both}"
    + ".ai p{margin:0 0 .6em}.ai p:last-child{margin:0}.ai q{quotes:none;color:var(--acc);font-weight:500}.ai i{color:var(--mute)}.ai.err{color:var(--down)}"
    + ".say .who{display:inline-block;font-size:12px;line-height:1.6;font-weight:700;color:var(--me);background:var(--acc);border-radius:6px;padding:0 7px;margin-right:7px;vertical-align:1px;font-family:var(--hfont)}"
    + ".tag{font-size:12px;border:1px solid var(--acc2);color:var(--acc2);border-radius:6px;padding:0 6px}"
    + ".me{align-self:flex-end;background:linear-gradient(135deg,var(--acc),var(--acc2));color:var(--me);border-radius:18px 6px 18px 18px;padding:8px 14px;max-width:82%;white-space:pre-wrap;animation:in .25s ease both;box-shadow:0 6px 18px rgba(0,0,0,.14)}"
    + ".chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:-4px}.chip{font-size:12px;line-height:1.5;padding:2px 9px;border-radius:999px;background:var(--sf2);color:var(--fg);border:1px solid var(--line);animation:pop .45s ease both}.chip.up{color:var(--up)}.chip.dn{color:var(--down)}.chip.new{color:var(--acc2)}.chip.w{color:var(--mute)}"
    + ".tools{display:flex;gap:4px;margin-top:-6px}.tools button{font-size:12px;background:none;border:0;color:var(--mute);padding:2px 6px}.again{align-self:flex-start;font-size:13px;border:1px solid var(--line);background:var(--sf2);color:var(--fg);border-radius:999px;padding:4px 12px}"
    + ".typing{display:flex;gap:5px;padding:16px}.typing span{width:7px;height:7px;border-radius:50%;background:var(--mute);animation:bl 1.1s infinite}.typing span:nth-child(2){animation-delay:.18s}.typing span:nth-child(3){animation-delay:.36s}"
    + "#opts{flex:none;display:flex;flex-direction:column;gap:6px;padding:0 14px 8px}#opts:empty{display:none}#opts button{text-align:left;font-size:14px;line-height:1.5;color:var(--fg);background:var(--sf);border:1px solid var(--line);border-radius:12px;padding:8px 12px;display:flex;gap:9px;align-items:baseline;animation:in .3s ease both}#opts button em{font-style:normal;font-weight:700;color:var(--acc);font-family:var(--hfont)}#opts button:active{transform:scale(.99)}"
    + "#cmds{flex:none;display:flex;gap:6px;overflow-x:auto;padding:0 12px 6px;scrollbar-width:none}#cmds::-webkit-scrollbar{display:none}#cmds button{flex:none;font-size:12.5px;line-height:1.5;border-radius:999px;border:1px solid var(--line);background:var(--sf2);color:var(--fg);padding:4px 11px}"
    + "#bar{flex:none;display:flex;gap:8px;align-items:flex-end;padding:8px 12px 12px;background:var(--sf);border-top:1px solid var(--line)}"
    + "#in{flex:1;min-width:0;resize:none;height:42px;max-height:120px;font:inherit;font-size:15px;line-height:1.5;color:var(--fg);background:var(--bg);border:1px solid var(--line);border-radius:16px;padding:9px 13px;outline:none}#in:focus{border-color:var(--acc)}"
    + "#go{flex:none;height:42px;border:0;border-radius:16px;padding:0 18px;font-weight:700;color:var(--me);background:linear-gradient(135deg,var(--acc),var(--acc2))}#go:disabled{opacity:.45}"
    + "#pan{position:fixed;inset:0;z-index:10;background:rgba(0,0,0,.42);display:none;align-items:flex-end}#pan.on{display:flex}"
    + ".sh{width:100%;max-height:78%;background:var(--sf);border-radius:20px 20px 0 0;display:flex;flex-direction:column;animation:up .28s ease both}.grab{width:38px;height:4px;border-radius:9px;background:var(--line);margin:8px auto 2px}"
    + ".tb{display:flex;gap:4px;padding:6px 12px 8px;border-bottom:1px solid var(--line)}.tb button{font-size:13.5px;border:0;background:none;color:var(--mute);padding:6px 12px;border-radius:999px}.tb button.on{background:var(--acc);color:var(--me)}.tb .x{margin-left:auto}"
    + ".pb2{overflow-y:auto;padding:12px 16px 22px}.grp{margin-bottom:14px}.grp h4{margin:0 0 6px;font-size:12.5px;color:var(--acc);letter-spacing:.06em;font-family:var(--hfont)}"
    + ".row{display:flex;justify-content:space-between;gap:10px;font-size:14px;margin-top:6px}.row span{color:var(--mute)}.pname{font-family:var(--hfont);font-size:18px;font-weight:700;margin-bottom:10px}"
    + ".pc{display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--line)}.pc>div{flex:1;min-width:0}.pc b{display:block}.pc small{display:block;color:var(--mute);font-size:12.5px;line-height:1.55}.mini{font-size:12px;margin-top:5px;color:var(--fg)}"
    + ".av{flex:none;border-radius:50%;background:center/cover no-repeat;display:inline-flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:17px;box-shadow:0 0 0 2px var(--line)}.av.q{width:46px;height:46px;background:var(--sf2);color:var(--mute)}"
    + ".rl{padding:10px 0;border-bottom:1px solid var(--line);font-size:14px}.rl div{display:flex;flex-wrap:wrap;gap:6px;margin-top:5px}"
    + ".items{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}.it{background:var(--sf2);border-radius:12px;padding:8px 10px;font-size:13.5px}.it em{font-style:normal;color:var(--acc);margin-left:5px}.it small{display:block;color:var(--mute);font-size:11.5px;line-height:1.5;margin-top:2px}"
    + ".empty{color:var(--mute);font-size:13.5px;text-align:center;padding:24px 0}"
    + "#splash{position:fixed;inset:0;z-index:20;background:var(--bg);display:none;flex-direction:column}#splash.on{display:flex}.cv{flex:1;background:linear-gradient(160deg,var(--acc),var(--acc2)) center/cover no-repeat;position:relative}.cv:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,var(--bg))}"
    + ".sc{padding:0 22px 28px;margin-top:-40px;position:relative}.sc h1{font-family:var(--hfont);font-size:24px;line-height:1.35;margin:0 0 8px}.sc p{margin:0 0 18px;color:var(--mute);font-size:14px;line-height:1.75;max-height:9em;overflow:auto}"
    + "#start{width:100%;height:48px;border:0;border-radius:999px;font-size:16px;font-weight:700;color:var(--me);background:linear-gradient(135deg,var(--acc),var(--acc2));box-shadow:0 10px 30px rgba(0,0,0,.25)}"
    + "#bg{position:fixed;inset:0;z-index:-1;background:var(--bg)}#bg .bgl{position:absolute;inset:0;background:center/cover no-repeat;opacity:0;transition:opacity .9s ease}#bg .bgl.on{opacity:1}#bg:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.18),rgba(0,0,0,.05) 35%,rgba(0,0,0,.45))}"
    + "body.hasbg{background:transparent}body.hasbg #hud{background:var(--glass2,var(--sf));backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}body.hasbg .ai{background:var(--glass,var(--sf));backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}body.hasbg #bar{background:var(--glass2,var(--sf))}body.hasbg #opts button{background:var(--glass2,var(--sf))}"
    + ".cast{display:flex;gap:10px;overflow-x:auto;margin:-2px 0 8px;scrollbar-width:none}.cast::-webkit-scrollbar{display:none}.cm{flex:none;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;width:52px}.cm i{width:44px;height:44px;border-radius:50%;background:center/cover no-repeat;display:flex;align-items:center;justify-content:center;color:#fff;font-style:normal;font-weight:700;box-shadow:0 0 0 2px var(--acc)}.cm b{font-size:11px;font-weight:600;max-width:52px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"
    + ".spk{display:flex;align-items:center;gap:8px;margin:-2px 0 8px}.spk i{width:30px;height:30px;border-radius:50%;background:center/cover no-repeat;display:inline-flex;align-items:center;justify-content:center;color:#fff;font-style:normal;font-size:13px;font-weight:700;box-shadow:0 0 0 2px var(--acc)}.spk b{font-family:var(--hfont);font-size:14px;color:var(--acc)}"
    + ".ai.hasp{position:relative;padding-right:96px;overflow:hidden}.ai.hasp:after{content:'';position:absolute;right:-6px;bottom:0;width:104px;height:100%;max-height:220px;background:var(--por) center top/cover no-repeat;opacity:.9;-webkit-mask-image:linear-gradient(90deg,transparent,#000 40%);mask-image:linear-gradient(90deg,transparent,#000 40%)}"
    /* 文游模式（body.wy）：每一轮铺成整宽的一段长卷，不要气泡尖角和头像竖条；名字一行金色小字，正文行距放宽 */
    + "body.wy #log{gap:6px}body.wy #log .ai,body.hasbg.wy #log .ai{max-width:100%;border:0;border-radius:16px;box-shadow:none;padding:6px 10px;font-size:15.5px;line-height:1.95;background:rgba(8,6,12,.34);backdrop-filter:blur(2px);-webkit-backdrop-filter:blur(2px)}body.wy #log .ai.hasp{padding-right:10px}body.wy #log .ai.hasp:after{display:none}body.wy #log .ai>.spk{display:none}"
    + "body.wy #log .ai p{margin:.5em 0;color:#F4EFF6;text-shadow:0 0 2px #000,0 1px 3px rgba(0,0,0,.95),0 0 14px rgba(0,0,0,.85)}body.wy #log .ai q{color:inherit;font-weight:700}"
    + "body.wy #log .ai p.say{margin:.7em 0;padding:10px 14px;border-radius:14px;background:rgba(16,12,22,.86);border:1px solid rgba(232,185,138,.18);color:#FFF7EE;font-weight:600;text-shadow:none}body.wy #log .ai p.say b.who{display:block;font-size:12px;letter-spacing:.05em;color:#E8B98A;margin:0 0 3px;font-weight:700}"
    + "#log .ai .mt{display:flex;gap:6px;align-items:center;justify-content:flex-end;margin-top:6px;flex-wrap:wrap}#log .ai .mt button{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:999px;color:inherit;font-size:13px;line-height:1;padding:5px 9px;cursor:pointer}#log .ai .mt .re{margin-right:auto;font-size:18px}#log .ai .mt .pk{display:flex;gap:4px;margin-right:auto}#log .ai .mt .ger{opacity:.7;font-size:12px}#log .ai .gimg{display:block;width:100%;max-width:360px;border-radius:12px;margin:8px 0}"
    + "body.wy #log .chips{display:none}body.wy .me{margin:6px 0}"
    + "body.wy #opts{flex-direction:row;flex-wrap:nowrap;overflow-x:auto;gap:8px;scrollbar-width:none}body.wy #opts::-webkit-scrollbar{display:none}body.wy #opts button{flex:none;max-width:78vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-radius:999px;padding:7px 14px;background:rgba(16,12,22,.82);border-color:rgba(232,185,138,.3);font-size:13.5px}body.wy #opts button em{font-style:normal;opacity:.6;margin-right:2px}"
    + "@keyframes in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}@keyframes pop{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:none}}@keyframes up{from{transform:translateY(40px);opacity:.4}to{transform:none;opacity:1}}@keyframes bl{0%,80%,100%{opacity:.25}40%{opacity:1}}";
  const STD = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1"><style>' + STD_CSS + '</style></head><body><div id="bg"></div><div id="hud"></div><div id="log"></div><div id="opts"></div><div id="cmds"></div><div id="bar"><textarea id="in" rows="1"></textarea><button id="go">发送</button></div><div id="pan"></div><div id="splash"></div><script>(' + stdGame.toString() + ")(" + JSON.stringify(THEMES).replace(/</g, "\\u003c") + ");</scr" + "ipt></body></html>";

  /* ================= 编辑器：模式 / 美化 / AI 创作 ================= */
  const MODES = () => [["lite", "✏️", T("轻量创作", "Lite"), T("只写一段设定，AI 管理一切。最快上手。", "Write one setting; AI handles the rest.")], ["deep", "🧩", T("深度创作（推荐）", "Deep (recommended)"), T("用表单填数值、角色、关系、物品、事件，系统自动追踪，界面自动显示。", "Fill in stats, characters, relations, items and events with forms.")], ["immersive", "🎮", T("沉浸创作", "Immersive"), T("整个游戏界面你说了算：说说你想要什么样的界面，AI 帮你做出来，不用懂代码。", "Describe the UI you want and AI builds it — no coding.")]];
  const aiBox = () => '<div class="g249ai"><div><b>✨ ' + T("不会做？让 AI 帮你做", "Let AI build it for you") + "</b><small>" + T("一句话说说你想做什么，AI 把设定、世界书、数值、角色、事件、开场全部填好（💎3），你再慢慢改。", "Describe it in one line — AI fills everything in (💎3).") + '</small></div><button class="b p" data-g249ai="1">✨ ' + T("AI 创作", "AI create") + "</button></div>";
  function modeHTML(P) {
    const m = P.mode || "deep";
    return '<div class="g249ai"><div><b>✨ ' + T("不会做？让 AI 帮你做", "Let AI build it for you") + "</b><small>" + T("一句话说说你想做什么游戏，AI 把设定、数值、角色、开场、界面风格都填好，你再慢慢改。", "Describe your game in one line — AI fills everything in.") + '</small></div><button class="b p" data-g249ai="1">✨ ' + T("AI 创作", "AI create") + "</button></div>"
      + "<h3>" + T("创作模式", "Mode") + '</h3><div class="g249modes">' + MODES().map(([k, ic, t, d]) => '<button data-g249mode="' + k + '" class="' + (k === m ? "on" : "") + '"><i>' + ic + "</i><b>" + E(t) + "</b><small>" + E(d) + "</small></button>").join("") + "</div>";
  }
  /* 2026-12-03 老板：美化自己传图片的在哪里，没看到 → 场景图单独一块，标准界面、AI 设计界面、模拟器 ⑦ 都显示 */
  function scenesHTML(P) {
    return ""
      + "<h3>" + T("场景图（背景）", "Scene backgrounds") + '</h3><p class="tip">' + T("按地点关键词放背景图：地点里出现这个词就换成这张（例如「藏经阁」「杂役院」）。没有匹配的就用封面。角色立绘：在「角色」里（游戏创作在「设定」页的预设角色）点每个角色左边的圆形「头像」上传，角色说话时会显示在对话旁边。建议竖图 9:16，4MB 以内。", "Background per place keyword; character portraits come from the character avatars.") + "</p>"
      + (P.scenes || []).map((x, i) => '<div class="box"><div class="row"><div class="cov" data-g249scene="' + i + '" style="width:72px;height:110px;flex:0 0 72px;background-image:url(\'' + E(x.img || "") + '\')">' + (x.img ? "" : T("上传", "Upload")) + '</div><div style="flex:1;display:grid;gap:6px"><input type="text" data-k="scenes.' + i + '.kw" value="' + E(x.kw || "") + '" placeholder="' + E(T("地点关键词，例如：藏经阁", "Place keyword")) + '"><input type="text" data-k="scenes.' + i + '.img" value="' + E(x.img || "") + '" placeholder="' + E(T("或贴图片链接 https://", "or image URL")) + '"><button class="b d sm" data-del="scenes.' + i + '" style="justify-self:start">' + T("删除", "Delete") + "</button></div></div></div>").join("")
      + '<button class="b sm" data-add="scenes">＋ ' + T("加一张场景图", "Add scene") + "</button>";
  }
  function themeHTML(P) {
    const th = P.theme || {}, k0 = th.k || "night";
    return "<h3>" + T("界面风格", "Look") + '</h3><p class="tip">' + T("玩家看到的游戏界面。选一套风格，再按需要改主色、背景图。", "Pick a style, then tweak colour and background.") + '</p><div class="g249th">' + Object.keys(THEMES).map(k => { const v = THEMES[k].v; return '<button data-g249th="' + k + '" class="' + (k === k0 ? "on" : "") + '" style="background:' + v.bg + ";color:" + v.fg + ";font-family:" + E(v.hfont).replace(/&quot;/g, "'") + '"><span class="sw"><i style="background:' + v.sf + ";border-color:" + v.line + '">' + T("“你来了。”", "“You came.”") + '</i><i class="m" style="background:linear-gradient(135deg,' + v.acc + "," + v.acc2 + ")\">" + T("嗯", "Hi") + "</i></span><b>" + E(Z() ? THEMES[k].zh : THEMES[k].en) + "</b></button>"; }).join("") + "</div>"
      + '<div class="row" style="margin-top:10px"><label class="f" style="flex:0 0 auto;margin:0"><span>' + T("主色", "Accent") + '</span><input type="color" data-k="theme.acc" value="' + E(th.acc || THEMES[k0].v.acc) + '" style="width:56px;height:38px;padding:2px"></label><label class="f" style="margin:0"><span>' + T("背景图（链接，选填）", "Background image URL") + '</span><input type="text" data-k="theme.bg" value="' + E(th.bg || "") + '" placeholder="https://"></label><button class="b sm" data-g249bg="1" style="align-self:flex-end">⬆ ' + T("上传", "Upload") + "</button></div>"
      + (th.acc ? '<button class="b sm" data-g249acc0="1" style="margin-top:6px">' + T("恢复默认主色", "Reset accent") + "</button>" : "")
      + '<details style="margin-top:10px"><summary class="tip" style="cursor:pointer">' + T("高级：自定义 CSS", "Advanced: custom CSS") + '</summary><textarea data-k="theme.css" rows="5" placeholder=".ai{border-radius:4px}\n.say .who{background:#000}" style="font-family:ui-monospace,monospace;font-size:12.5px">' + E(th.css || "") + "</textarea></details>"
      + scenesHTML(P)
      + '<div class="row" style="margin-top:12px"><button class="b p" data-g249pv="1">👁 ' + T("预览游戏界面", "Preview") + "</button></div>";
  }
  function lookHTML(P) {
    if ((P.mode || "deep") === "immersive") return '<div class="g249ai"><div><b>✨ ' + T("AI 设计游戏界面", "AI designs your game UI") + "</b><small>" + T("说说你想要的界面和玩法（例如：直播间，弹幕滚动、礼物榜、观众好感；或者：手机聊天界面，多个角色私聊），AI 直接写好整套游戏文件，接上 MIRU 的 AI 和数值。", "Describe the UI and gameplay — AI writes the whole game file.") + '</small></div><button class="b p" data-g249aiui="1">✨ ' + T("AI 设计", "AI design") + "</button></div>"
      + scenesHTML(P) + (window.ENGINE246 ? window.ENGINE246.editorHTML(P) : "");
    return themeHTML(P);
  }
  const liteTip = () => '<p class="tip" style="padding:10px 12px;border-radius:12px;background:rgba(139,92,246,.12)">' + T("轻量创作：把世界、玩家身份、玩法、AI 的说话风格都写进「核心设定」就行；数值和人物会由 AI 在故事里自己管理。想要可视化的数值面板，换成「深度创作」。", "Lite: write everything in the core setting; AI manages the rest.") + "</p>";
  const css = document.createElement("style");
  css.textContent = ".g249ai{display:flex;gap:12px;align-items:center;padding:14px;border-radius:16px;background:linear-gradient(135deg,rgba(139,92,246,.28),rgba(244,114,182,.14));border:1px solid rgba(167,139,250,.45);margin:4px 0 6px}.g249ai>div{flex:1;min-width:0}.g249ai b{display:block;font-size:15px}.g249ai small{display:block;opacity:.75;font-size:12.5px;line-height:1.55;margin-top:3px}"
    + ".g249modes{display:grid;gap:8px}.g249modes button{display:grid;grid-template-columns:34px 1fr;column-gap:10px;text-align:left;padding:12px 14px;border-radius:14px;border:1px solid rgba(255,255,255,.12);background:#17121f;color:inherit;font:inherit;cursor:pointer}.g249modes button i{grid-row:span 2;font-style:normal;font-size:24px;align-self:center}.g249modes button small{opacity:.65;font-size:12.5px;line-height:1.5}.g249modes .on{border-color:#a78bfa;background:rgba(139,92,246,.18)}"
    + ".g249th{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.g249th button{border:2px solid transparent;border-radius:14px;padding:10px;cursor:pointer;text-align:left;font-size:13px}.g249th button.on{border-color:#a78bfa;box-shadow:0 0 0 2px rgba(167,139,250,.35)}.g249th .sw{display:flex;flex-direction:column;gap:5px;margin-bottom:8px}.g249th .sw i{font-style:normal;font-size:11.5px;padding:5px 8px;border-radius:4px 10px 10px 10px;border:1px solid;align-self:flex-start}.g249th .sw i.m{align-self:flex-end;color:#fff;border:0;border-radius:10px 4px 10px 10px}"
    + ".g249cre{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:16px;border-radius:18px;border:1px solid rgba(244,114,182,.55);background:linear-gradient(135deg,rgba(244,114,182,.28),rgba(139,92,246,.2));color:inherit;font:inherit;cursor:pointer;margin-bottom:10px}.g249cre i{font-style:normal;font-size:30px}.g249cre b{display:block;font-size:16px}.g249cre small{display:block;opacity:.75;font-size:12.5px;margin-top:2px;line-height:1.5}.g249cre em{margin-left:auto;font-style:normal}"
    + ".pub210 .card>.row{flex-wrap:wrap;gap:8px}.pub210 .card>.row>.grow{flex:1 0 100%;min-width:0}.pub210 .card>.row>.btn{flex:0 0 auto}"
    + ".g249ex{display:flex;flex-wrap:wrap;gap:6px}.g249ex button{font:inherit;font-size:12.5px;padding:5px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.18);background:transparent;color:inherit;cursor:pointer}"
    + ".g249gm{margin:4px 0 14px}.g249gm .row9{display:flex;gap:10px;overflow-x:auto;padding:2px 2px 6px;scrollbar-width:none}.g249gm .row9::-webkit-scrollbar{display:none}.g249gm .gc{flex:0 0 132px;text-align:left;border:0;background:none;color:inherit;font:inherit;cursor:pointer;padding:0}.g249gm .gi{height:176px;border-radius:14px;background:linear-gradient(160deg,#7c3aed,#ec4899) center/cover no-repeat;position:relative;overflow:hidden}.g249gm .gi span{position:absolute;left:6px;top:6px;font-size:11px;padding:1px 7px;border-radius:999px;background:rgba(0,0,0,.55);color:#fff}.g249gm .gc b{display:block;font-size:13px;margin-top:6px;line-height:1.4;max-height:2.8em;overflow:hidden}.g249gm .gc small{opacity:.6;font-size:11.5px}";
  document.head.appendChild(css);

  /* ---- 项目 ---- */
  const curP = () => { const b = document.getElementById("ss240"); const pid = b && b.dataset.pid; return pid && S.ss240 && (S.ss240.projects || []).find(p => p.id === pid); };
  const persist = () => { try { window.SS240_PERSIST && window.SS240_PERSIST(); } catch (_) {} };
  const rerender = () => { try { window.SS240_RENDER && window.SS240_RENDER(); } catch (_) {} };
  function preview(P) {
    if (!window.ENGINE246 || !window.SIM240) return;
    const W = SIM240.packOf(P); const imm = (P.kind === "game" ? (P.mode || "deep") === "immersive" : !!(P.game && P.game.html && !P.game.std));
    if (imm && !(P.game && P.game.html)) return toastS(T("还没有游戏界面：先「✨ AI 设计」或上传 HTML", "No game UI yet — design or upload one first"));
    ENGINE246.open(null, { preview: true, title: P.title || T("未命名游戏", "Untitled"), spec: W.sim, chars: W.characters, html: imm ? P.game.html : STD, scenes: (P.game && P.game.scenes) || [], theme: P.theme || null, cover: P.cover || "", intro: P.intro || "" });
  }

  /* ---- AI 创作 ---- */
  const TAGLIST = ["Romance", "Romantasy", "Dark Romance", "Mafia", "Billionaire", "Vampires", "Werewolves", "Fae", "Dragons", "Royal Court", "Campus", "Celebrity", "Workplace", "Enemies to Lovers", "Slow Burn", "Forbidden", "Reverse Harem", "Revenge", "Hidden Identity", "Romantic Suspense", "Survival", "Apocalypse", "Sci-Fi", "Life Sim", "MM Romance", "WLW"];
  const EXAMPLES = () => Z() ? ["修仙宗门：杂役弟子一路逆袭，三位师姐各怀心事", "豪门契约婚姻：一年后离婚，账户、名声、心动值都要经营", "末日第 30 天：带着幸存者守住超市，物资和人心都在流失", "校园恋爱养成：转学第一周，学习、社团、三个人的好感", "深夜电台主播：每晚接听一个陌生来电，慢慢拼出一桩旧案", "吸血鬼王庭：人类使者在血族宫廷里周旋，信任和渴望都是数值"] : ["Cultivation sect: rise from servant to master", "Contract marriage with a billionaire, one year deadline", "Day 30 of the apocalypse: hold the supermarket", "Campus romance sim: first week at a new school", "Late-night radio host solving a cold case", "Human envoy in a vampire court"];
  function aiSheet(P) {
    const has = !!(String(P.core || "").trim() || (P.chars || []).length);
    try {
      sheet('<div class="stack" style="gap:10px"><h3 style="margin:0">✨ ' + T("AI 创作", "AI create") + '</h3><p class="faint" style="margin:0;line-height:1.6">' + T("说说你想做一个什么样的游戏：题材、玩家是谁、主要玩什么、有哪些人。越具体越好，一句话也行。", "Describe your game: genre, who the player is, what they do, who's in it.") + "</p>"
        + '<textarea id="g249idea" rows="4" style="width:100%;box-sizing:border-box;font:inherit;padding:10px;border-radius:12px" placeholder="' + E(EXAMPLES()[0]) + '"></textarea>'
        + '<div class="g249ex" id="g249exbox">' + EXAMPLES().map(x => '<button data-g249ex="' + E(x) + '">' + E(x.length > 30 ? x.slice(0, 30) + "…" : x) + "</button>").join("") + '</div><button class="btn btn-g btn-block" data-g249more="idea" style="padding:6px">🎲 ' + T("换一批灵感（AI 想 · 💎1）", "More ideas (AI · 💎1)") + "</button>"
        + (has ? '<label style="display:flex;gap:8px;align-items:center;font-size:13.5px"><input type="checkbox" id="g249keep" checked> ' + T("在现有内容基础上修改（不勾就整份重做）", "Edit what's already there (untick to start over)") + "</label>" : "")
        + '<button class="btn btn-p btn-block" data-g249go="1">✨ ' + T("开始生成 · 💎" + PRICE_AI + "（约 30 秒）", "Generate · 💎" + PRICE_AI + " (~30s)") + "</button></div>");
    } catch (_) {}
  }
  function snapshot(P) {
    return JSON.stringify({ title: P.title, intro: P.intro, tags: P.tags, core: P.core, lore: P.lore, world: P.world, rhythm: P.rhythm, pgroups: P.pgroups, items: P.items, chars: (P.chars || []).map(c => ({ name: c.name, gender: c.gender, age: c.age, persona: c.persona, intro: c.intro, appear: c.appear })), cattrs: P.cattrs, rels: P.rels, triggers: P.triggers, opening: P.opening, profile: P.profile, cmds: P.cmds, theme: P.theme && P.theme.k }).slice(0, 14000);
  }
  async function aiGo(P, idea, keep) {
    const mode = P.kind === "game" ? (P.mode || "deep") : "deep";
    const lang = Z() ? "Simplified Chinese" : "English";
    const prompt = "You are a senior game designer for MIRU, a mobile platform for AI-driven text games (an AI game master narrates and plays every character; the platform tracks stats, characters, relationships and items and shows them in the UI)."
      + "\n" + (keep ? "CURRENT GAME CONFIG (JSON):\n" + snapshot(P) + "\nAUTHOR'S CHANGE REQUEST: " + idea + "\nApply the request and return the COMPLETE updated config (keep everything the author didn't ask to change)." : "AUTHOR'S IDEA: " + idea + "\nDesign a complete, fun, playable game from this idea.")
      + "\nMODE: " + mode + (mode === "lite" ? " (keep pgroups/items/chars light; the core setting carries most of the design)" : "")
      + "\nReturn ONLY JSON with exactly these keys:"
      + '\n{"title":"<=20 chars, catchy","intro":"2-4 sentences for players: who you are, what you do, the hook","tags":[up to 4 from: ' + TAGLIST.join(", ") + '],'
      + '"core":"core setting for the AI game master, 400-1200 chars: world, the player\'s role, what the player can do, rules of the world, how the stats rise and fall, pacing, tone and writing style",'
      + '"lore":[{"keys":["keyword"],"text":"one lore entry, 40-150 chars","always":false}] (3-6 entries: places, factions, terms, backstory),'
      + '"world":{"time":true,"date":false,"place":true,"region":false,"weather":true,"initTime":"e.g. Day 1 · early morning","initPlace":"starting place"},"rhythm":"how much time one turn moves",'
      + '"pgroups":[{"name":"group","attrs":[{"name":"stat","type":"num","min":0,"max":100,"init":50},{"name":"text stat","type":"text","init":"..."}]}] (1-3 groups, 4-8 attributes total, names <=6 chars, fit the genre),'
      + '"items":[{"group":"","name":"","count":1,"desc":""}] (2-5 starting items),'
      + '"chars":[{"name":"","gender":"m|f|x","age":24,"persona":"AI-only, 80-220 chars: personality, secret, speech style, attitude toward the player","intro":"one public sentence","appear":true}] (3-5 characters, every one an adult; at most one with appear:false),'
      + '"cattrs":[{"name":"e.g. affection","type":"num","min":0,"max":100,"init":30}] (2-3 attributes every character has),'
      + '"rels":[{"name":"","type":"num","min":0,"max":100}] (1-2 relationship fields),'
      + '"triggers":[{"name":"","conds":[{"t":"stat|aff|place|time|item|turn|kw","a":"stat name, or Name·attribute for aff","op":">=","v":"value"}],"story":"what must happen when it fires","stat":"e.g. Money-50, Name·affection+10","give":"","repeat":false}] (2-4 memorable events),'
      + '"opening":"opening narration, 150-350 chars, second person, sets the scene and ends on a hook",'
      + '"profile":{"on":true,"fields":[{"name":"","kind":"text|pick","options":"a/b/c (for pick)","hint":""}]} (1-3 fields the player fills before starting),'
      + '"cmds":[4 shortcut buttons, <=6 chars each],"theme":"one of night|ink|neon|campus|gothic|scifi|sweet that fits the genre"}'
      + "\nRules: no real people; all characters are adults; no explicit sexual content. Write everything in " + lang + ".";
    let r = null;
    try { r = await ask(prompt, { modelTier: "complex", timeout: 150000, maxTokens: 7000 }); } catch (e) { r = null; }
    if (!r || typeof r !== "object" || !(r.core || r.title)) return false;
    const S2 = s => String(s == null ? "" : s);
    const num = (v, d) => { const n = Number(v); return isNaN(n) ? d : n; };
    if (r.title) P.title = S2(r.title).slice(0, 50);
    if (r.intro) P.intro = S2(r.intro).slice(0, 2000);
    if (Array.isArray(r.tags)) P.tags = r.tags.filter(t => TAGLIST.includes(t)).slice(0, 6);
    if (r.core) P.core = S2(r.core).slice(0, 12000);
    if (Array.isArray(r.lore)) P.lore = r.lore.filter(x => x && x.text).slice(0, 30).map(x => ({ keys: (Array.isArray(x.keys) ? x.keys : []).map(S2).filter(Boolean).slice(0, 8), text: S2(x.text).slice(0, 800), always: !!x.always }));
    if (r.world && typeof r.world === "object") P.world = Object.assign({ time: true, date: false, place: true, region: false, weather: true, initTime: "", initPlace: "" }, P.world || {}, { time: r.world.time !== false, date: !!r.world.date, place: r.world.place !== false, region: !!r.world.region, weather: r.world.weather !== false, initTime: S2(r.world.initTime).slice(0, 40), initPlace: S2(r.world.initPlace).slice(0, 40) });
    if (r.rhythm) P.rhythm = S2(r.rhythm).slice(0, 300);
    const attr = a => a.type === "text" ? { name: S2(a.name).slice(0, 12), type: "text", init: S2(a.init).slice(0, 40) } : { name: S2(a.name).slice(0, 12), type: "num", min: num(a.min, 0), max: num(a.max, 100), init: num(a.init, 0) };
    if (Array.isArray(r.pgroups)) { let n = 0; P.pgroups = r.pgroups.filter(g => g && Array.isArray(g.attrs)).slice(0, 4).map(g => ({ name: S2(g.name).slice(0, 12), attrs: g.attrs.filter(a => a && a.name && n++ < 20).map(attr) })); }
    if (Array.isArray(r.items)) P.items = r.items.filter(x => x && x.name).slice(0, 30).map(x => ({ group: S2(x.group).slice(0, 12), name: S2(x.name).slice(0, 20), count: Math.max(1, num(x.count, 1)), desc: S2(x.desc).slice(0, 120) }));
    if (Array.isArray(r.chars)) { const old = {}; (P.chars || []).forEach(c => { if (c.name) old[c.name] = c; }); P.chars = r.chars.filter(c => c && c.name).slice(0, 12).map(c => ({ name: S2(c.name).slice(0, 20), gender: ["m", "f", "x"].includes(c.gender) ? c.gender : "m", age: Math.max(18, num(c.age, 24)), persona: S2(c.persona).slice(0, 1200), intro: S2(c.intro).slice(0, 200), avatar: (old[c.name] && old[c.name].avatar) || "", appear: c.appear !== false })); }
    if (Array.isArray(r.cattrs)) P.cattrs = r.cattrs.filter(a => a && a.name).slice(0, 20).map(attr);
    if (Array.isArray(r.rels)) P.rels = r.rels.filter(a => a && a.name).slice(0, 3).map(a => ({ name: S2(a.name).slice(0, 12), type: a.type === "text" ? "text" : "num", min: num(a.min, 0), max: num(a.max, 100) }));
    if (Array.isArray(r.triggers)) P.triggers = r.triggers.filter(x => x && x.story).slice(0, 20).map(x => ({ name: S2(x.name).slice(0, 30), conds: (Array.isArray(x.conds) ? x.conds : []).slice(0, 4).map(c => ({ t: ["stat", "aff", "place", "time", "item", "turn", "kw"].includes(c && c.t) ? c.t : "turn", a: S2(c && c.a).slice(0, 30), op: [">=", "<=", ">", "<", "=="].includes(c && c.op) ? c.op : ">=", v: S2(c && c.v).slice(0, 30) })), story: S2(x.story).slice(0, 600), stat: S2(x.stat).slice(0, 120), give: S2(x.give).slice(0, 40), img: "", repeat: !!x.repeat }));
    if (r.opening) P.opening = S2(r.opening).slice(0, 3000);
    if (r.profile && Array.isArray(r.profile.fields)) P.profile = { on: r.profile.on !== false, fields: r.profile.fields.filter(f => f && f.name).slice(0, 6).map(f => ({ name: S2(f.name).slice(0, 12), kind: f.kind === "pick" ? "pick" : "text", options: S2(f.options).slice(0, 120), hint: S2(f.hint).slice(0, 60) })) };
    if (Array.isArray(r.cmds)) P.cmds = r.cmds.map(S2).filter(Boolean).slice(0, 5).map(s => s.slice(0, 10));
    if (r.theme && THEMES[r.theme] && !(P.theme && P.theme.k && keep)) P.theme = Object.assign({}, P.theme || {}, { k: r.theme });
    return true;
  }
  /* ---- 沉浸：AI 写整套游戏 HTML ---- */
  function aiUiSheet(P) {
    const has = !!(P.game && P.game.html);
    const ex = Z() ? ["直播间：我是主播，弹幕实时滚动，观众送礼，人气和粉丝数会涨", "手机聊天界面：几个角色分别私聊我，还有一个群聊", "卡牌对决：每回合抽三张行动牌，和对手斗智，AI 解说战况", "侦探事务所：线索板上拖拽线索，审问嫌疑人"] : ["Live stream: chat scrolling, gifts, follower count", "Phone messenger with several DMs and a group chat", "Card duel with three action cards per turn", "Detective office with a clue board"];
    try {
      sheet('<div class="stack" style="gap:10px"><h3 style="margin:0">✨ ' + T("AI 设计游戏界面", "AI designs the game UI") + '</h3><p class="faint" style="margin:0;line-height:1.6">' + T("描述界面长什么样、玩家怎么玩。AI 会写好整个游戏文件，自动接上 MIRU 的 AI 对话、数值、人物和物品。生成要 1～2 分钟。", "Describe the UI and how to play. Takes 1–2 minutes.") + "</p>"
        + '<textarea id="g249ui" rows="4" style="width:100%;box-sizing:border-box;font:inherit;padding:10px;border-radius:12px" placeholder="' + E(ex[0]) + '"></textarea><div class="g249ex" id="g249uibox">' + ex.map(x => '<button data-g249uiex="' + E(x) + '">' + E(x.slice(0, 12)) + "…</button>").join("") + '</div><button class="btn btn-g btn-block" data-g249more="ui" style="padding:6px">🎲 ' + T("换一批灵感（AI 想 · 💎1）", "More ideas (AI · 💎1)") + "</button>"
        + (has ? '<label style="display:flex;gap:8px;align-items:center;font-size:13.5px"><input type="checkbox" id="g249uikeep"> ' + T("只在现在的界面上小改（不勾 = 按描述重新设计）", "Only tweak the current UI (untick = redesign)") + "</label>" : "")
        + '<button class="btn btn-p btn-block" data-g249uigo="1">✨ ' + T("开始生成 · 💎" + PRICE_UI + "（2～3 分钟）", "Generate · 💎" + PRICE_UI) + "</button></div>");
    } catch (_) {}
  }
  /* 2026-12-03 老板：写「直播间：弹幕滚动、观众送礼、人气和粉丝数会涨」，出来的还是普通聊天框 —— 货不对板。
     原因：①「在现在的界面上修改」默认勾着，AI 只在旧界面上小改；② 提示词里世界设定 + SDK 文档太长，作者那一句需求被淹没；③ 没有验收。
     ⇒ 三步：先让 AI 把需求拆成「界面清单」（每个部件一个 id、要显示什么数据、每轮怎么变、要新增哪些数值），给作者看；
        再按清单写 HTML（作者的界面需求优先于世界设定，世界设定融进这个形式里）；最后机器验收：清单里每个部件 id 都在、新数值都建了、
        不是一个光秃秃的聊天框 —— 缺了就带着缺项让 AI 补一次。「在现在的界面上修改」默认不勾。 */
  async function uiSpec(P, want) {
    const lang = Z() ? "Simplified Chinese" : "English";
    const prompt = "You are the lead designer of a mobile AI text game. The author wants this GAME FORMAT / UI:\n\"" + want + "\"\n"
      + "Game title: " + (P.title || "") + "\nWorld (fit the world INTO the requested format, never ignore the format): " + String(P.core || P.intro || "").slice(0, 900)
      + "\nExisting player stats: " + JSON.stringify((P.pgroups || []).map(g => ({ g: g.name, a: (g.attrs || []).map(a => a.name) }))).slice(0, 600)
      + "\nCharacters: " + (P.chars || []).filter(c => c.name).map(c => c.name).join(", ")
      + "\nBreak the requested format down into concrete UI components. Every visible thing the author asked for MUST become a component (for a livestream: the streamer video area, a scrolling danmaku/comment layer, gift popups, viewer count / popularity / followers counters, a gift leaderboard...)."
      + "\nReturn ONLY JSON: {\"concept\":\"one sentence\",\"layout\":\"top-to-bottom layout in one sentence\",\"components\":[{\"id\":\"kebab-case-id\",\"name\":\"short name in " + lang + "\",\"what\":\"what it shows and how it moves/animates\",\"data\":\"where its data comes from: a stat, chat.send reply, chat.once json, or a timer\"}] (5-9 components),"
      + "\"stats\":[{\"group\":\"group name\",\"name\":\"stat name\",\"init\":0,\"min\":0,\"max\":0}] (new numeric stats this format needs that are not in the existing stats; max 0 = no cap),"
      + "\"turn\":\"what happens when the player acts once, step by step\",\"palette\":[\"#hex\",\"#hex\",\"#hex\",\"#hex\"],\"mood\":\"visual style in a few words\"}. Names and texts in " + lang + ".";
    try { const r = await ask(prompt, { modelTier: "complex", timeout: 90000, maxTokens: 2500 }); if (r && Array.isArray(r.components) && r.components.length) { r.components = r.components.filter(c => c && c.id).slice(0, 10).map(c => Object.assign(c, { id: String(c.id).toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/^-+|-+$/g, "").slice(0, 30) || "part" })); r.stats = (Array.isArray(r.stats) ? r.stats : []).filter(x => x && x.name).slice(0, 8); return r; } } catch (_) {}
    return null;
  }
  function uiCheck(html, spec) {
    const miss = [];
    if (!/createMiruSDK/.test(html)) miss.push("call createMiruSDK()");
    (spec.components || []).forEach(c => { if (!new RegExp("id=[\"']" + c.id.replace(/[-]/g, "\\-") + "[\"']").test(html)) miss.push("component #" + c.id + " (" + (c.name || "") + ": " + (c.what || "") + ")"); });
    (spec.stats || []).forEach(x => { if (html.indexOf(String(x.name)) < 0) miss.push("create and show the stat \"" + x.name + "\" (group \"" + x.group + "\") with miru.player.state.update"); });
    if (!/chat\.(send|generate)/.test(html)) miss.push("use miru.chat.send for the player's actions");
    return miss;
  }
  async function genHtml(prompt) {
    try { const r = await SAMPLE(prompt, { modelTier: "complex", maxTokens: 16000, timeout: 240000, cache: false }); const t = String((r && r.text) || ""); const m = t.match(/<!doctype html[\s\S]*<\/html>/i) || t.match(/<html[\s\S]*<\/html>/i); return m ? m[0] : ""; } catch (_) { return ""; }
  }
  async function aiUiGo(P, want, keep, onStep) {
    if (typeof SAMPLE !== "function") return null;
    const step = s => { try { onStep && onStep(s); } catch (_) {} };
    step(T("① 正在理解你的需求，拆成界面清单…", "① Breaking your request into UI parts…"));
    const spec = await uiSpec(P, want);
    if (!spec) return null;
    const cur = keep && P.game && P.game.html && P.game.html.length < 60000 ? P.game.html : "";
    const statsTxt = (spec.stats || []).map(x => "  - group \"" + x.group + "\" · \"" + x.name + "\" (init " + (x.init || 0) + ", min " + (x.min || 0) + (x.max ? ", max " + x.max : ", no cap") + ")").join("\n");
    const brief = "CONCEPT: " + spec.concept + "\nLAYOUT: " + spec.layout + "\nCOMPONENTS (each MUST exist as an element with exactly this id, and must really work/animate as described):\n" + spec.components.map(c => "  - #" + c.id + " — " + (c.name || "") + ": " + (c.what || "") + " [data: " + (c.data || "") + "]").join("\n")
      + (statsTxt ? "\nNEW STATS — on first run create them with miru.player.state.update(group, {name: init}) if missing, show them in the UI, and the platform AI will then update them every turn:\n" + statsTxt : "")
      + "\nONE TURN: " + spec.turn + "\nPALETTE: " + (spec.palette || []).join(" ") + " · MOOD: " + (spec.mood || "");
    step(T("② 正在按清单写游戏（约 1～2 分钟）…\n清单：", "② Writing the game (1–2 min)…\nParts: ") + spec.components.map(c => c.name || c.id).join("、"));
    const sdk = window.ENGINE246 ? ENGINE246.sdkDoc(P) : "";
    const base = "You are an expert front-end game developer. Build the game below as ONE self-contained HTML file for the MIRU platform. THE DESIGN BRIEF IS THE PRIORITY: the result must look and play like the requested format, NOT like a plain chat window."
      + "\n\n=== AUTHOR'S REQUEST (verbatim) ===\n" + want + "\n\n=== DESIGN BRIEF ===\n" + brief
      + "\n\n=== HOW TO USE THE PLATFORM ===\n- const miru = await createMiruSDK(); (already global)\n- Player actions: const r = await miru.chat.send({message}); r.content is the narration/reply, r.delta what changed, r.full the full state. Show r.content in the format's own way (e.g. as the streamer's live line, a chat bubble in a phone, a duel log), never only as a generic bubble list.\n- Extra structured content per turn (e.g. 8 audience danmaku with usernames, a gift event, NPC messages, cards): const g = await miru.chat.once({prompt:'...describe exactly the JSON you want...', json:true}); use g.data.\n- Keep the screen alive with timers/CSS animations (scrolling comments, popups, counters ticking).\n- Read stats: const s = await miru.state.get(); value = extractFieldValue(s.player.state[group][name]).\n- If there are no messages yet (await miru.chat.messages()), start with miru.chat.generate().\n- Show a loading state while waiting; catch errors and show a retry.\n\n=== SDK REFERENCE ===\n" + sdk.slice(0, 5000)
      + (cur ? "\n\n=== CURRENT FILE (the author asked to modify it) ===\n" + cur : "")
      + "\n\n=== QUALITY BAR ===\n- Portrait phone (about 400x800), polished: the palette above, rounded cards, soft shadows, smooth animations, clear typography, no external scripts/fonts/images (CSS gradients, emoji, inline SVG).\n- All visible text in " + (Z() ? "Simplified Chinese" : "English") + ".\nReturn ONLY the HTML file, starting with <!doctype html>. No explanation.";
    let html = await genHtml(base);
    if (!html) return null;
    let miss = uiCheck(html, spec);
    if (miss.length) {
      step(T("③ 验收：还差 ", "③ Check: missing ") + miss.length + T(" 项，正在补…", " items, fixing…"));
      const fixed = await genHtml(base + "\n\n=== YOUR PREVIOUS ATTEMPT (incomplete) ===\n" + html.slice(0, 60000) + "\n\nIt is MISSING:\n- " + miss.join("\n- ") + "\nReturn the COMPLETE corrected HTML file.");
      if (fixed && uiCheck(fixed, spec).length < miss.length) { html = fixed; miss = uiCheck(html, spec); }
    }
    if (!/createMiruSDK/.test(html) || html.length > 900 * 1024) return null;
    return { html, spec, miss };
  }

  /* ---- 点击 ---- */
  document.addEventListener("click", async e => {
    const t = e.target; if (!t.closest) return; let x;
    if ((x = t.closest("[data-g249ex]"))) { e.preventDefault(); const a = document.getElementById("g249idea"); if (a) a.value = x.dataset.g249ex; return; }
    if ((x = t.closest("[data-g249uiex]"))) { e.preventDefault(); const a = document.getElementById("g249ui"); if (a) a.value = x.dataset.g249uiex; return; }
    /* 2026-12-03 老板：只给四个模板，能不能让 AI 换一换，给出更多灵感 → 「🎲 换一批」：按这部作品的题材现想 6 个，每次都不一样（很便宜，不收钻） */
    if ((x = t.closest("[data-g249more]"))) {
      e.preventDefault(); e.stopPropagation(); if (x.disabled) return;
      const kind = x.dataset.g249more, P = curP(); const box = document.getElementById(kind === "ui" ? "g249uibox" : "g249exbox"); if (!box) return;
      const old = Array.from(box.querySelectorAll("button")).map(b => b.dataset.g249uiex || b.dataset.g249ex).filter(Boolean);
      if (!pay(1, "event")) return;
      x.disabled = true; const lbl = x.textContent; x.textContent = T("🎲 AI 正在想…", "🎲 Thinking…");
      const lang = Z() ? "Simplified Chinese" : "English";
      const ctx = P ? ("Game title: " + (P.title || "(none yet)") + "\nWorld: " + String(P.core || P.intro || "").slice(0, 500)) : "";
      const prompt = (kind === "ui"
        ? "Suggest 6 fresh, very different GAME UI / FORMAT ideas for a mobile AI text game (how the screen looks and how the player plays: e.g. livestream room, phone messenger, card duel, detective clue board, social feed, dating-app swipe, radio call-in, survival map, shop management, diary...). Fit them to the game if one is given, but vary the formats widely."
        : "Suggest 6 fresh, very different GAME concepts for a mobile AI text game. These must read like GAMES, not story synopses: each one names who the player is, the 1-3 stats or resources the player manages (money, reputation, sanity, affection…), and the goal or limit (survive 30 days, reach rank 1, pay off the debt, win her trust before the wedding). Format: '题材：玩家做什么 · 管理什么 · 目标', e.g. '赛博诊所：经营黑市诊所 · 钱/名声/警方关注 · 撑过30天'. Romance-friendly, all characters adults, no real people.")
        + "\n" + ctx + "\nAvoid these, already shown: " + old.join(" | ") + "\nEach idea is ONE line, 20-46 characters, concrete. Return ONLY JSON {\"ideas\":[\"...\"]}. Language: " + lang + ".";
      let ideas = [];
      try { const r = await ask(prompt, { modelTier: "default", timeout: 40000, maxTokens: 900 }); ideas = ((r && r.ideas) || []).map(v => String(v || "").trim()).filter(Boolean).slice(0, 6); } catch (_) {}
      x.disabled = false; x.textContent = lbl;
      if (!ideas.length) { refund(1); return toastS(T("这次没想出来，再点一次", "No ideas this time — try again")); }
      const attr = kind === "ui" ? "data-g249uiex" : "data-g249ex";
      box.innerHTML = ideas.map(v => "<button " + attr + '="' + E(v) + '">' + E(v.length > 30 ? v.slice(0, 30) + "…" : v) + "</button>").join("");
      const ta = document.getElementById(kind === "ui" ? "g249ui" : "g249idea"); if (ta && !ta.value.trim()) ta.placeholder = ideas[0];
      try { track && track("game249_more", { kind }); } catch (_) {}
      return;
    }
    if (t.closest("[data-g249aistart]")) { e.preventDefault(); e.stopPropagation(); if (window.SS240_NEW) { window.SS240_NEW("game"); setTimeout(() => { const P = curP(); if (P) aiSheet(P); }, 80); } return; }
    if (t.closest("[data-g249go]")) {
      e.preventDefault(); e.stopPropagation();
      const P = curP(); if (!P) return; const idea = ((document.getElementById("g249idea") || {}).value || "").trim(); if (idea.length < 4) return toastS(T("先写一句你想做什么", "Write a line first"));
      const keep = !!(document.getElementById("g249keep") || {}).checked; const btn = t.closest("[data-g249go]");
      if (!pay(PRICE_AI, "event")) return; btn.disabled = true; btn.textContent = T("✨ AI 正在设计…（约 30 秒，别关）", "✨ Designing… (~30s)");
      const ok = await aiGo(P, idea, keep);
      try { closeSheet(); } catch (_) {}
      if (!ok) { refund(PRICE_AI); return toastS(T("这次没生成出来，换个说法再试一次", "Didn't work this time — try rephrasing")); }
      persist(); rerender(); toastS(T("✓ AI 已经填好了：各页看一看，点「👁 试玩」马上能玩", "✓ Done — check each tab, then Preview"));
      try { track && track("game249_ai", { keep: keep ? 1 : 0 }); } catch (_) {}
      return;
    }
    if (t.closest("[data-g249uigo]")) {
      e.preventDefault(); e.stopPropagation();
      const P = curP(); if (!P) return; const want = ((document.getElementById("g249ui") || {}).value || "").trim(); if (want.length < 4) return toastS(T("先描述一下你想要的界面", "Describe the UI first"));
      const keep = !!(document.getElementById("g249uikeep") || {}).checked; const btn = t.closest("[data-g249uigo]");
      if (!pay(PRICE_UI, "event")) return; btn.disabled = true;
      const sh = btn.closest(".stack"); let st = sh && sh.querySelector(".g249st"); if (sh && !st) { st = document.createElement("p"); st.className = "g249st faint"; st.style.cssText = "margin:0;white-space:pre-wrap;line-height:1.6;font-size:13px"; btn.insertAdjacentElement("beforebegin", st); }
      btn.textContent = T("✨ AI 正在做…（2～3 分钟，别关）", "✨ Working… (2–3 min)");
      const res = await aiUiGo(P, want, keep, m => { if (st) st.textContent = m; });
      try { closeSheet(); } catch (_) {}
      if (!res) { refund(PRICE_UI); return toastS(T("这次没写出来，换个说法再试一次", "Didn't work — try again")); }
      P.game = Object.assign(P.game || {}, { on: true, std: false, html: res.html, name: T("AI 设计.html", "ai-design.html"), at: Date.now(), ai: want.slice(0, 200), spec: { concept: res.spec.concept, parts: res.spec.components.map(c => c.name || c.id) } }); persist(); rerender();
      toastS(res.miss.length ? T("界面写好了，有 " + res.miss.length + " 项没做到位，可以点「让 AI 改一改」补", "Done, " + res.miss.length + " parts may be missing") : T("✓ 按你的描述做好了：", "✓ Built: ") + res.spec.components.map(c => c.name || c.id).slice(0, 5).join("、"));
      try { track && track("game249_aiui", { miss: res.miss.length }); } catch (_) {}
      return;
    }
    if (!t.closest("#ss240")) return;
    const P = curP(); if (!P) return;
    if ((x = t.closest("[data-g249mode]"))) { e.preventDefault(); e.stopPropagation(); P.mode = x.dataset.g249mode; persist(); rerender(); return; }
    if ((x = t.closest("[data-g249th]"))) { e.preventDefault(); e.stopPropagation(); P.theme = Object.assign({}, P.theme || {}, { k: x.dataset.g249th }); delete P.theme.acc; persist(); rerender(); return; }
    if (t.closest("[data-g249acc0]")) { e.preventDefault(); e.stopPropagation(); if (P.theme) delete P.theme.acc; persist(); rerender(); return; }
    if ((x = t.closest("[data-g249scene]"))) { e.preventDefault(); e.stopPropagation(); const i = +x.dataset.g249scene; const inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*"; inp.onchange = async () => { const f = inp.files && inp.files[0]; if (!f) return; if (f.size > 4 * 1048576) return toastS(T("图片不能超过 4MB", "Max 4MB")); try { const r = await capi("/pkg?work=" + encodeURIComponent(P.id) + "&slot=scene_" + (i + 1) + "&mime=" + encodeURIComponent(f.type) + "&name=" + encodeURIComponent(f.name), { method: "PUT", headers: { "Content-Type": f.type }, body: f }); if (r && r.ok && r.j && r.j.asset) { P.scenes[i].img = r.j.asset.url; persist(); rerender(); } else toastS(T("上传失败（要先登录）", "Upload failed (sign in first)")); } catch (_) { toastS(T("上传失败", "Upload failed")); } }; inp.click(); return; }
    if (t.closest("[data-g249bg]")) { e.preventDefault(); e.stopPropagation(); const i = document.createElement("input"); i.type = "file"; i.accept = "image/*"; i.onchange = async () => { const f = i.files && i.files[0]; if (!f) return; if (f.size > 4 * 1048576) return toastS(T("图片不能超过 4MB", "Max 4MB")); try { const r = await capi("/pkg?work=" + encodeURIComponent(P.id) + "&slot=gamebg&mime=" + encodeURIComponent(f.type) + "&name=" + encodeURIComponent(f.name), { method: "PUT", headers: { "Content-Type": f.type }, body: f }); if (r && r.ok && r.j && r.j.asset) { P.theme = Object.assign({}, P.theme || {}, { bg: r.j.asset.url }); persist(); rerender(); } else toastS(T("上传失败（要先登录）", "Upload failed (sign in first)")); } catch (_) { toastS(T("上传失败", "Upload failed")); } }; i.click(); return; }
    if (t.closest("[data-g249ai]")) { e.preventDefault(); e.stopPropagation(); aiSheet(P); return; }
    if (t.closest("[data-g249aiui]")) { e.preventDefault(); e.stopPropagation(); aiUiSheet(P); return; }
    if (t.closest("[data-g249pv]")) { e.preventDefault(); e.stopPropagation(); preview(P); return; }
  }, true);

  /* ---- 创作页入口：🎮 游戏创作（最上面，和模拟器工坊分开） ---- */
  function entry() {
    try {
      const host = document.querySelector(".cre172"); if (!host || host.querySelector(".g249cre")) return;
      const b = document.createElement("button"); b.className = "g249cre"; b.setAttribute("data-g249open", "1");
      b.innerHTML = "<i>🎮</i><span><b>" + T("游戏创作", "Create a game") + "</b><small>" + T("做一个 AI 文字游戏：轻量 / 深度 / 沉浸三种模式，不会做就让 AI 帮你做", "Make an AI text game — or let AI make it for you") + "</small></span><em>›</em>";
      host.insertBefore(b, host.firstElementChild ? host.firstElementChild.nextSibling : null);
    } catch (_) {}
  }
  window.addEventListener("click", e => { if (e.target.closest && e.target.closest("[data-g249open]")) { e.preventDefault(); e.stopPropagation(); if (window.MIRU_GAMESTUDIO) window.MIRU_GAMESTUDIO(); } }, true);

  /* ---- 发现页：单独一行「🎮 游戏」 ---- */
  let gl = null, gAt = 0, gBusy = false;
  async function discover() {
    try {
      /* 2026-12-03 老板：游戏目前还少，放在发现页最下面，顶部不单独放标签 */
      const body0 = document.getElementById("htabBody");
      if (!body0 || body0.style.display === "none" || document.querySelector(".g249gm")) return;
      if (!gl || Date.now() - gAt > 600000) { if (gBusy) return; gBusy = true; try { const r = await capi("/works?feed=game&limit=40"); gl = (r && r.ok && r.j.works) || []; gAt = Date.now(); } catch (_) { gl = []; } gBusy = false; }
      if (document.querySelector(".g249gm")) return;
      if (typeof discChip !== "undefined" && discChip !== "main") return; /* 只放在「精选」最下面，排行等其他标签保持原样 */
      const anchor = document.getElementById("htabBody"); if (!anchor) return;
      const MK = { lite: T("轻量", "Lite"), deep: T("深度", "Deep"), immersive: T("沉浸", "Immersive") };
      anchor.insertAdjacentHTML("beforeend", '<div class="g249gm" style="margin-top:18px"><div class="cr8-h">🎮 ' + T("游戏", "Games") + '</div><div class="row9">' + gl.slice(0, 16).map(w => '<button class="gc" data-cwork="' + E(w.id) + '"><div class="gi"' + (w.cover ? ' style="background-image:url(\'' + E(w.cover) + '\')"' : "") + "><span>" + E(MK[w.gamekind] || T("游戏", "Game")) + "</span></div><b>" + E(w.title) + "</b><small>" + E(w.author_name || "") + "</small></button>").join("") + '<button class="gc" data-g249open="1"><div class="gi" style="display:flex;align-items:center;justify-content:center;font-size:30px;background:linear-gradient(160deg,#2a2140,#14111c)">＋</div><b>' + (gl.length ? T("做一个游戏", "Make a game") : T("还没有游戏 · 做第一个", "No games yet · make one")) + '</b><small>' + T("AI 帮你做", "AI helps") + '</small></button>' + "</div></div>");
    } catch (_) {}
  }
  function tick() { entry(); discover(); }
  /* UI.add 的钩子只在聊天页重绘时跑；创作页、发现页靠 DOM 变化触发（和 sim240 一样） */
  if (window.UI && typeof UI.add === "function") UI.add("game249", tick);
  let q9 = 0;
  try { new MutationObserver(() => { if (q9) return; q9 = 1; setTimeout(() => { q9 = 0; tick(); }, 350); }).observe(document.body, { childList: true, subtree: true }); } catch (_) { setInterval(tick, 1500); }

  /* ---- 玩游戏每一轮扣 AI 回合（和聊天同价） ---- */
  (function wrapTurns() {
    const H = window.ENGINE246 && ENGINE246._H; if (!H || H.__g249) return; H.__g249 = 1;
    const cost = () => { try { return typeof aiCost === "function" ? aiCost() : 1; } catch (_) { return 1; } };
    /* 2026-12-04 老板：钻石够，试玩游戏还是「AI 回合用完了」—— 回合（AI 回合）和钻石是两样，买回合的弹窗开在游戏画面后面看不见。
       ⇒ 回合不够时直接用钻石换一包回合（和「AI 回合」弹窗里的按钮同价），提示一下；钻石也不够才报错。 */
    const gate = () => {
      try {
        const need = cost(), left = typeof unitsLeft === "function" ? unitsLeft() : 99, live = typeof liveOn !== "function" || liveOn();
        if (live && left < need && typeof TOPUP !== "undefined" && typeof uState === "function" && typeof spend === "function" && (S.keys || 0) >= TOPUP.cost && spend(TOPUP.cost, "units")) {
          uState().pack += TOPUP.n; save(); try { unitChip(); } catch (_) {}
          toastS(T("AI 回合用完了，已用 💎" + TOPUP.cost + " 换了 " + TOPUP.n + " 个回合", "Out of AI turns — used 💎" + TOPUP.cost + " for " + TOPUP.n + " turns"));
        }
      } catch (_) {}
      if (typeof aiGate === "function" && !aiGate()) { try { closeSheet(); } catch (_) {} throw new Error(T("AI 回合和钻石都不够了，先去「我的 → 储值」充一点再接着玩", "Out of AI turns and diamonds — top up in Me → Wallet")); }
    };
    const take = n => { try { if (typeof useUnits === "function") useUnits(n); } catch (_) {} };
    ["chat.send", "chat.generate", "chat.retry"].forEach(k => { const f = H[k]; if (typeof f !== "function") return; H[k] = async function (a) { gate(); const r = await f.call(this, a); take(cost()); return r; }; });
    const fo = H["chat.once"]; if (typeof fo === "function") H["chat.once"] = async function (a) { gate(); const r = await fo.call(this, a); take(1); return r; };
  })();

  window.GAME249 = { STD, THEMES, aiBox, modeHTML, lookHTML, themeHTML, scenesHTML, liteTip, preview, aiSheet, aiUiSheet, aiGo, aiUiGo };
})();

/* ===== 2026-12-03 模拟器 / 游戏开局页（s253）=====
   老板：Talevo、ISEKAI ZERO 做得好，学人家优点。
   ⇒ 点开模拟器 / 游戏作品不再是一个小弹窗，而是一整屏「开局页」：封面做背景、大标题、简介（可展开）、
     「登场人物」立绘横排（点一下看身份简介）、「开局设置」（叙事视角 第一/第二/第三人称、每轮篇幅 短/标准/长），
     底部一个大的「开始」按钮。开局设置记在本机，模拟器每轮出剧情时按这个视角和篇幅写。 */
(function () {
  "use strict";
  const zh = () => (typeof CL === "function" ? CL() === "zh" : true);
  const T = (a, b) => zh() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const KEY = "miru_s253";
  let P = { pov: "2", len: "std" };
  try { P = Object.assign(P, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (_) {}
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (_) {} };
  const POV = () => [["1", T("第一人称", "1st person")], ["2", T("第二人称", "2nd person")], ["3", T("第三人称", "3rd person")]];
  const LEN = () => [["short", T("短", "Short")], ["std", T("标准", "Standard")], ["long", T("长", "Long")]];
  function rule() {
    const r = [];
    if (P.pov === "1") r.push("NARRATIVE VOICE: write the narration in FIRST person from the player's point of view (\"I/我\").");
    else if (P.pov === "3") r.push("NARRATIVE VOICE: write the narration in THIRD person, referring to the player by name.");
    else r.push("NARRATIVE VOICE: write the narration in SECOND person, addressing the player as \"you/你\".");
    if (P.len === "short") r.push("LENGTH: keep each turn short — about 80–150 words (150–250 Chinese characters) in total.");
    else if (P.len === "long") r.push("LENGTH: write a rich, long turn — about 350–600 words (600–1000 Chinese characters) in total, with more scene detail and dialogue.");
    return "PLAYER READING SETTINGS (chosen by the player before starting): " + r.join(" ");
  }
  function chars(w) {
    const pk = w.pack || {}, A = pk.assets || {};
    return (pk.characters || []).filter(c => c && c.name && !/player|玩家/i.test(c.key || "")).slice(0, 12).map(c => ({
      name: c.name, role: String(c.identity || "").slice(0, 40), bio: String(c.personality || c.identity || "").slice(0, 160),
      img: c.portrait || A["char_" + c.key] || c.avatar || ""
    }));
  }
  function chips(list, cur, k) { return list.map(([v, l]) => '<button class="s253c' + (cur === v ? " on" : "") + '" data-s253set="' + k + "|" + v + '">' + l + "</button>").join(""); }
  function open(wid) {
    try {
      const w = typeof wd === "function" ? wd(wid) : null; if (!w) return false;
      const sp = (w.pack && w.pack.sim) || w.sim240; if (!sp || sp.kind !== "sim") return false;
      const pk = w.pack || {}, cover = (pk.assets && pk.assets.cover) || w.cover || "";
      const title = (typeof Lz === "function" ? Lz(w.title) : w.title) || "";
      const intro = String((pk.meta && pk.meta.premise) || (w.premise && typeof Lz === "function" ? Lz(w.premise) : "") || "").slice(0, 1200);
      const cs = chars(w), tags = (w.tags || (pk.meta && pk.meta.tags) || []).slice(0, 4);
      const kind = sp.gk ? T("AI 文字游戏", "AI text game") : T("模拟器", "Simulator");
      document.getElementById("s253") && document.getElementById("s253").remove();
      const d = document.createElement("div"); d.id = "s253";
      d.innerHTML = '<div class="bg"' + (cover ? ' style="background-image:url(\'' + E(cover) + '\')"' : "") + '></div><div class="sh"></div>'
        + '<div class="top"><button data-s253x="1" aria-label="close">‹</button><button data-s253cfg="1">⚙ ' + T("开局设置", "Settings") + "</button></div>"
        + '<div class="mid"><div class="kd">' + (sp.gk ? "🎮 " : "🎲 ") + E(kind) + (tags.length ? " · " + tags.map(x => E(typeof x === "object" ? (typeof Lz === "function" ? Lz(x) : x.zh || x.en) : x)).join(" · ") : "") + "</div>"
        + "<h1>" + E(title) + "</h1>"
        + (intro ? '<p class="in">' + E(intro) + '</p><button class="more" data-s253more="1">' + T("展开", "More") + "</button>" : "")
        + (cs.length ? '<div class="ch">' + T("登场人物 · 点一下看简介", "Cast · tap for bio") + '</div><div class="cast">' + cs.map((c, i) => '<button class="cc" data-s253c="' + i + '"><div class="im"' + (c.img ? ' style="background-image:url(\'' + E(c.img) + '\')"' : "") + ">" + (c.img ? "" : "<i>" + E(String(c.name).slice(0, 1)) + "</i>") + "</div><b>" + E(c.name) + "</b><small>" + E(c.role) + '</small><div class="bio">' + E(c.bio) + "</div></button>").join("") + "</div>" : "")
        + "</div>"
        + ((sp.alts || []).length ? '<div class="op"><div class="ch">' + T("选择开局情景", "Choose your opening") + '</div><div class="ops"><button class="s253o on" data-s253op="">' + T("默认开场", "Default") + "</button>" + sp.alts.map((a, i) => '<button class="s253o" data-s253op="' + i + '">' + E(a.name) + "</button>").join("") + "</div></div>" : "")
        + '<div class="bot"><button class="go" data-s240go="' + E(wid) + '">' + T("开 始", "Start") + '</button><button class="dt" data-s240story="' + E(wid) + '">' + T("作品详情", "Details") + "</button></div>"
        + '<div class="cfg" hidden><div class="box"><h3>' + T("开局设置", "Settings") + "</h3><label>" + T("叙事视角", "Point of view") + '</label><div class="row" data-s253row="pov">' + chips(POV(), P.pov, "pov") + "</div><label>" + T("每轮篇幅", "Length per turn") + '</label><div class="row" data-s253row="len">' + chips(LEN(), P.len, "len") + '</div><p class="tip">' + T("设置只影响你自己的游玩，随时可以回来改。", "Only affects your own play.") + '</p><button class="ok" data-s253ok="1">' + T("完成", "Done") + "</button></div></div>";
      document.body.appendChild(d);
      try { document.querySelectorAll("video").forEach(v => { try { v.pause(); } catch (_) {} }); } catch (_) {}
      return true;
    } catch (_) { return false; }
  }
  function close() { const d = document.getElementById("s253"); if (d) d.remove(); }
  window.addEventListener("click", e => {
    const t = e.target; if (!t.closest || !t.closest("#s253")) return; let x;
    if ((x = t.closest("[data-s240go]"))) { try { const d = document.getElementById("s253"), i = d && d.dataset.op; if (i !== undefined && i !== "") { const w = wd(x.dataset.s240go), sp = w && ((w.pack && w.pack.sim) || w.sim240), a = sp && (sp.alts || [])[+i]; if (a) PICK = { wid: x.dataset.s240go, text: a.text, at: Date.now() }; } else PICK = null; } catch (_) {} setTimeout(close, 0); return; }
    if (t.closest("[data-s240story]")) { setTimeout(close, 0); return; }
    if (t.closest("[data-s253x]")) { e.preventDefault(); close(); return; }
    const box = document.querySelector("#s253 .cfg");
    if (t.closest("[data-s253cfg]")) { e.preventDefault(); if (box) box.hidden = false; return; }
    if (t.closest("[data-s253ok]") || (box && t === box)) { e.preventDefault(); box.hidden = true; return; }
    if ((x = t.closest("[data-s253set]"))) { e.preventDefault(); const [k, v] = x.dataset.s253set.split("|"); P[k] = v; keep(); const row = x.parentNode; row.querySelectorAll(".s253c").forEach(b => b.classList.toggle("on", b === x)); return; }
    if ((x = t.closest("[data-s253more]"))) { e.preventDefault(); const p = document.querySelector("#s253 .in"); if (p) { const on = p.classList.toggle("full"); x.textContent = on ? T("收起", "Less") : T("展开", "More"); } return; }
    if ((x = t.closest("[data-s253c]"))) { e.preventDefault(); x.classList.toggle("open"); return; }
    if ((x = t.closest("[data-s253op]"))) { e.preventDefault(); x.parentNode.querySelectorAll(".s253o").forEach(b => b.classList.toggle("on", b === x)); const d = document.getElementById("s253"); if (d) d.dataset.op = x.dataset.s253op; return; }
  }, true);
  const st = document.createElement("style");
  st.textContent = "#s253{position:fixed;inset:0;z-index:9000;display:flex;flex-direction:column;color:#F4EEE6;background:#0B0A0F;overflow:hidden}"
    + "#s253 .bg{position:absolute;inset:-20px;background:#1a1622 center/cover;filter:blur(2px) brightness(.55);transform:scale(1.04)}"
    + "#s253 .sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,10,15,.35) 0%,rgba(11,10,15,.55) 40%,rgba(11,10,15,.96) 78%)}"
    + "#s253 .top,#s253 .mid,#s253 .bot{position:relative}"
    + "#s253 .top{display:flex;justify-content:space-between;padding:calc(env(safe-area-inset-top,0px) + 10px) 14px 0}"
    + "#s253 .top button{background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.18);color:#F4EEE6;border-radius:999px;padding:6px 12px;font-size:13px}"
    + "#s253 .mid{flex:1;overflow:auto;padding:18vh 22px 12px;display:flex;flex-direction:column;align-items:center;text-align:center}"
    + "#s253 .kd{font-size:12px;letter-spacing:.12em;color:#E8C27E}"
    + "#s253 h1{margin:10px 0 12px;font:600 30px/1.25 'Noto Serif SC','Songti SC',serif;letter-spacing:.06em;text-wrap:balance;text-shadow:0 2px 18px rgba(0,0,0,.6)}"
    + "#s253 .in{margin:0;max-width:34em;font-size:14px;line-height:1.85;color:#E6DED4;white-space:pre-wrap;display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden}"
    + "#s253 .in.full{-webkit-line-clamp:unset;display:block}"
    + "#s253 .more{background:none;border:0;color:#E8C27E;font-size:13px;margin-top:6px}"
    + "#s253 .ch{margin:22px 0 10px;font-size:12px;letter-spacing:.1em;color:#BFB3A6}"
    + "#s253 .cast{display:flex;gap:10px;overflow-x:auto;max-width:100%;padding:0 2px 8px;scroll-snap-type:x mandatory}"
    + "#s253 .cc{flex:0 0 116px;scroll-snap-align:start;background:rgba(20,17,26,.72);border:1px solid rgba(232,194,126,.28);border-radius:12px;padding:0 0 8px;color:inherit;text-align:center;overflow:hidden}"
    + "#s253 .cc .im{height:150px;background:#2a2333 center top/cover;display:flex;align-items:center;justify-content:center}"
    + "#s253 .cc .im i{font-style:normal;font-size:34px;color:#E8C27E}"
    + "#s253 .cc b{display:block;margin-top:6px;font-size:14px}#s253 .cc small{display:block;font-size:11px;color:#BFB3A6;padding:0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"
    + "#s253 .cc .bio{display:none;font-size:11.5px;line-height:1.55;color:#E6DED4;padding:6px 8px 0;text-align:left}#s253 .cc.open .bio{display:block}#s253 .cc.open{flex-basis:180px}"
    + "#s253 .bot{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px 22px calc(env(safe-area-inset-bottom,0px) + 18px)}"
    + "#s253 .go{width:min(320px,100%);padding:14px 0;border:0;border-radius:6px;background:linear-gradient(180deg,#F2D29A,#C9994F);color:#2A1B0B;font:600 17px/1 'Noto Serif SC',serif;letter-spacing:.3em;box-shadow:0 6px 24px rgba(201,153,79,.35)}"
    + "#s253 .dt{background:none;border:0;color:#BFB3A6;font-size:13px}"
    + "#s253 .op{position:relative;padding:0 22px;text-align:center}#s253 .op .ch{margin:4px 0 8px}#s253 .ops{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}"
    + "#s253 .s253o{border:1px solid rgba(232,194,126,.35);background:rgba(20,17,26,.7);color:#E6DED4;border-radius:6px;padding:7px 12px;font-size:13px}#s253 .s253o.on{border-color:#E8C27E;color:#F2D29A;background:#2c2416}"
    + "#s253 .cfg{position:absolute;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:20px}#s253 .cfg[hidden]{display:none}"
    + "#s253 .box{width:min(380px,100%);background:#17141D;border:1px solid rgba(232,194,126,.25);border-radius:16px;padding:18px;text-align:left}"
    + "#s253 .box h3{margin:0 0 12px;font-size:17px}#s253 .box label{display:block;font-size:12.5px;color:#BFB3A6;margin:12px 0 8px}"
    + "#s253 .row{display:flex;gap:8px;flex-wrap:wrap}#s253 .s253c{border:1px solid #3a3342;background:#221E29;color:#E6DED4;border-radius:8px;padding:7px 14px;font-size:13px}"
    + "#s253 .s253c.on{border-color:#E8C27E;color:#F2D29A;background:#2c2416}#s253 .tip{font-size:12px;color:#8F8597;margin:14px 0 0}"
    + "#s253 .ok{display:block;margin:14px 0 0 auto;border:0;border-radius:8px;background:#E8C27E;color:#2A1B0B;padding:8px 18px;font-weight:600}";
  document.head.appendChild(st);
  let PICK = null; /* 开局页选的情景，SIM184.start 开场时取走（10 分钟内有效） */
  const takeOpening = wid => { const p = PICK; if (p && p.wid === wid && Date.now() - p.at < 600000) { PICK = null; return p.text; } return ""; };
  window.S253 = { open, close, rule, takeOpening, prefs: () => Object.assign({}, P) };
})();

/* ===== 2026-12-03 开局建档页（s254）=====
   学 Talevo「入宗名录」：建档不再是普通表单，而是一整屏的「入世名录」——
   🎲 随机身份（一键把空着的项填上，不满意再点一次）、主角立绘（上传一张图当你的头像）、名字 / 性别 / 年龄，
   作者设的其他项目做成一张张卡片；底部金色「进入世界」。留空的项仍由 AI 按世界设定来写。 */
(function () {
  "use strict";
  const zh = () => (typeof CL === "function" ? CL() === "zh" : true);
  const T = (a, b) => zh() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const R = a => a[Math.floor(Math.random() * a.length)];
  const NAMES = () => zh()
    ? ["沈砚", "林晚", "顾临", "苏念", "陆遥", "江离", "温言", "许知意", "秦朗", "叶清欢", "白砚舟", "谢辞", "云舒", "季然", "宋初", "唐棠"]
    : ["Ash", "Rowan", "Elena", "Kai", "Mira", "Jules", "Theo", "Iris", "Leo", "Nova", "Ezra", "Lena", "Rhys", "Ivy", "Silas", "Maeve"];
  const POOL = {
    role: () => zh() ? ["转学生", "落魄贵族之后", "流浪剑客", "新来的实习生", "隐姓埋名的天才", "普通外门弟子", "失忆的旅人", "小镇医生的孩子"] : ["new student", "fallen noble", "wandering swordsman", "new intern", "hidden genius", "ordinary disciple", "amnesiac traveler", "doctor's kid"],
    look: () => zh() ? ["黑发，眼神清亮，个子偏高", "银白短发，左眼下有颗痣", "栗色长发，总穿一件旧斗篷", "清瘦，笑起来有酒窝", "肩宽腿长，手上有旧伤疤"] : ["dark hair, bright eyes, tall", "short silver hair, a mole under the left eye", "long chestnut hair, an old cloak", "slim, dimples when smiling", "broad shoulders, an old scar on one hand"],
    vibe: () => zh() ? ["嘴硬心软", "冷静寡言", "开朗爱闹", "谨慎多疑", "温柔但有底线", "胆大包天"] : ["sharp-tongued but kind", "calm and quiet", "cheerful", "cautious", "gentle but firm", "fearless"],
    age: () => [String(17 + Math.floor(Math.random() * 14))]
  };
  const poolFor = n => /身份|职业|出身|role|job|origin/i.test(n) ? POOL.role : /外貌|长相|look|appear/i.test(n) ? POOL.look : /性格|个性|personality|vibe/i.test(n) ? POOL.vibe : /年龄|age/i.test(n) ? POOL.age : null;
  const opts = f => String(f.options || "").split(/[\/／|、]/).map(o => o.trim()).filter(Boolean);
  function form(th, sp, fs) {
    try {
      const w = typeof wd === "function" && th.sim ? wd(th.sim.wid) : null, pk = (w && w.pack) || {};
      const cover = (pk.assets && pk.assets.cover) || (w && w.cover) || "";
      const has = re => fs.some(f => re.test(f.name));
      const extra = [];
      if (!has(/性别|gender/i)) extra.push({ name: T("性别", "Gender"), kind: "pick", options: T("男/女/不限", "Male/Female/Any") });
      if (!has(/年龄|age/i)) extra.push({ name: T("年龄", "Age"), kind: "text", hint: T("例如 20", "e.g. 20") });
      const all = extra.concat(fs);
      const field = f => {
        const o = opts(f);
        return '<div class="fd"><div class="lb">' + E(f.name) + '<span>' + T("选填", "optional") + "</span></div>"
          + (f.kind === "pick" && o.length
            ? '<div class="pk" data-s254pk="' + E(f.name) + '">' + o.map(x => '<button data-s254o="' + E(x) + '">' + E(x) + "</button>").join("") + '</div><input type="hidden" class="ss240in" data-pf="' + E(f.name) + '">'
            : (/外貌|look|背景|story|经历/i.test(f.name) ? '<textarea class="ss240in" rows="2" data-pf="' + E(f.name) + '" placeholder="' + E(f.hint || T("留空由 AI 来写", "Leave empty for AI")) + '"></textarea>' : '<input class="ss240in" data-pf="' + E(f.name) + '" placeholder="' + E(f.hint || T("留空由 AI 来写", "Leave empty for AI")) + '">'))
          + "</div>";
      };
      document.getElementById("s254") && document.getElementById("s254").remove();
      const d = document.createElement("div"); d.id = "s254"; d.className = "ss240pf";
      d.innerHTML = '<div class="bg"' + (cover ? ' style="background-image:url(\'' + E(cover) + '\')"' : "") + '></div><div class="sh"></div>'
        + '<div class="hd"><div class="kd">' + E((w && (typeof Lz === "function" ? Lz(w.title) : w.title)) || "") + '</div><h2>' + T("入 世 名 录", "Who are you?") + '</h2><p>' + T("填好这一卷，故事从你开始。留空的由 AI 按世界设定来写。", "Fill this in and the story begins. Empty fields are written by AI.") + "</p></div>"
        + '<div class="bd"><button class="roll" data-s254roll="1">🎲 ' + T("随机身份 · 让天意替你落笔", "Random identity") + "</button>"
        + '<div class="me"><button class="av" data-s254av="1"><i>＋</i><small>' + T("主角立绘", "Portrait") + '</small></button><div class="fd" style="flex:1"><div class="lb">' + T("名字", "Name") + '<span class="req">' + T("必填", "required") + '</span></div><input class="ss240in" data-pf="' + E(T("名字", "Name")) + '" maxlength="20" value="' + E((th.persona && th.persona.name) || "") + '"></div></div>'
        + all.map(field).join("") + "</div>"
        + '<div class="ft"><button class="go" data-pfok="1">' + T("进 入 世 界", "Enter the world") + '</button><button class="sk" data-s254skip="1">' + T("跳过，全交给 AI", "Skip — let AI decide") + "</button></div>";
      document.body.appendChild(d);
      return true;
    } catch (_) { return false; }
  }
  function roll(d) {
    d.querySelectorAll(".ss240in").forEach(el => {
      const n = el.dataset.pf;
      if (/名字|Name/.test(n)) { el.value = R(NAMES()); return; }
      const pk = d.querySelector('[data-s254pk="' + CSS.escape(n) + '"]');
      if (pk) { const bs = [...pk.querySelectorAll("button")]; const b = R(bs); bs.forEach(x => x.classList.toggle("on", x === b)); el.value = b.dataset.s254o; return; }
      const pf = poolFor(n); if (pf) el.value = R(pf());
    });
  }
  function avatar(d, btn) {
    const inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*";
    inp.onchange = () => {
      const f = inp.files && inp.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => { const im = new Image(); im.onload = () => { const S = 320, c = document.createElement("canvas"), r = Math.max(S / im.width, S / im.height); c.width = c.height = S; c.getContext("2d").drawImage(im, (S - im.width * r) / 2, (S - im.height * r) / 2, im.width * r, im.height * r); const u = c.toDataURL("image/jpeg", 0.82); d.dataset.img = u; btn.style.backgroundImage = "url('" + u + "')"; btn.classList.add("set"); }; im.src = rd.result; };
      rd.readAsDataURL(f);
    };
    inp.click();
  }
  window.addEventListener("click", e => {
    const t = e.target; if (!t.closest) return; const d = t.closest("#s254"); if (!d) return; let x;
    if (t.closest("[data-s254roll]")) { e.preventDefault(); roll(d); return; }
    if ((x = t.closest("[data-s254av]"))) { e.preventDefault(); avatar(d, x); return; }
    if ((x = t.closest("[data-s254o]"))) { e.preventDefault(); const pk = x.parentNode, n = pk.dataset.s254pk, on = !x.classList.contains("on"); pk.querySelectorAll("button").forEach(b => b.classList.toggle("on", on && b === x)); const inp = d.querySelector('.ss240in[data-pf="' + CSS.escape(n) + '"]'); if (inp) inp.value = on ? x.dataset.s254o : ""; return; }
    if (t.closest("[data-s254skip]")) { e.preventDefault(); d.querySelectorAll(".ss240in").forEach(el => { if (!/名字|Name/.test(el.dataset.pf)) el.value = ""; }); const ok = d.querySelector("[data-pfok]"); if (ok) ok.click(); return; }
  }, true);
  const st = document.createElement("style");
  st.textContent = "#s254{position:fixed;inset:0;z-index:9000;display:flex;flex-direction:column;color:#F4EEE6;background:#0B0A0F}"
    + "#s254 .bg{position:absolute;inset:-20px;background:#1a1622 center/cover;filter:blur(6px) brightness(.4)}#s254 .sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,10,15,.5),rgba(11,10,15,.92))}"
    + "#s254 .hd,#s254 .bd,#s254 .ft{position:relative}"
    + "#s254 .hd{text-align:center;padding:calc(env(safe-area-inset-top,0px) + 22px) 20px 12px;border-bottom:1px solid rgba(232,194,126,.18)}"
    + "#s254 .kd{font-size:12px;letter-spacing:.12em;color:#E8C27E}#s254 h2{margin:8px 0 6px;font:600 26px/1.2 'Noto Serif SC','Songti SC',serif;letter-spacing:.1em}#s254 .hd p{margin:0;font-size:13px;color:#BFB3A6}"
    + "#s254 .bd{flex:1;overflow:auto;padding:16px 20px;display:flex;flex-direction:column;gap:14px;max-width:560px;width:100%;margin:0 auto;box-sizing:border-box}"
    + "#s254 .roll{align-self:flex-start;border:1px solid rgba(232,194,126,.55);background:rgba(232,194,126,.08);color:#F2D29A;border-radius:6px;padding:9px 14px;font-size:14px}"
    + "#s254 .me{display:flex;gap:12px;align-items:flex-end}"
    + "#s254 .av{flex:0 0 84px;height:112px;border-radius:8px;border:1px dashed rgba(232,194,126,.5);background:#1b1722 center/cover;color:#E8C27E;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}"
    + "#s254 .av i{font-style:normal;font-size:24px}#s254 .av small{font-size:11px;color:#BFB3A6}#s254 .av.set i,#s254 .av.set small{display:none}#s254 .av.set{border-style:solid}"
    + "#s254 .fd{display:flex;flex-direction:column;gap:6px}#s254 .lb{font-size:13.5px;color:#E6DED4}#s254 .lb span{margin-left:8px;font-size:11px;color:#8F8597;border:1px solid #3a3342;border-radius:4px;padding:0 5px}#s254 .lb .req{color:#F2D29A;border-color:rgba(232,194,126,.5)}"
    + "#s254 input.ss240in,#s254 textarea.ss240in{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:6px;border:1px solid #3a3342;background:rgba(10,9,14,.75);color:#F4EEE6;font:inherit;font-size:14px;resize:vertical}"
    + "#s254 .pk{display:flex;flex-wrap:wrap;gap:8px}#s254 .pk button{border:1px solid #3a3342;background:rgba(10,9,14,.75);color:#E6DED4;border-radius:6px;padding:7px 14px;font-size:13px}#s254 .pk button.on{border-color:#E8C27E;color:#F2D29A;background:#2c2416}"
    + "#s254 .ft{display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px 20px calc(env(safe-area-inset-bottom,0px) + 16px);border-top:1px solid rgba(232,194,126,.18)}"
    + "#s254 .go{width:min(320px,100%);padding:13px 0;border:0;border-radius:6px;background:linear-gradient(180deg,#F2D29A,#C9994F);color:#2A1B0B;font:600 16px/1 'Noto Serif SC',serif;letter-spacing:.2em}#s254 .sk{background:none;border:0;color:#8F8597;font-size:12.5px}";
  document.head.appendChild(st);
  window.S254 = { form };
})();

/* ===== 2026-12-03 评分 · 本周热门 · 评论（s255）=====
   学 Talevo：发现页最上面一块「🏆 本周热门」Top 10（1/2/3 名金银铜，带 ★ 评分和本周在玩人数）；
   作品详情页底部加「评分」（点星星打 1–5 分）和「评论」（看大家说什么、自己发一句）。数据走 /api/social。 */
(function () {
  "use strict";
  if (typeof capi !== "function") return;
  const zh = () => (typeof CL === "function" ? CL() === "zh" : true);
  const T = (a, b) => zh() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const tr = x => { if (!x) return ""; if (typeof x === "object") return zh() ? (x.zh || x.en || "") : (x.en || x.zh || ""); return String(x); };
  const fmt = n => n >= 10000 ? (n / 10000).toFixed(1) + T("万", "0k") : String(n || 0);
  const ago = t => { const m = Math.max(1, Math.round((Date.now() - new Date(t).getTime()) / 60000)); return m < 60 ? m + T(" 分钟前", "m ago") : m < 1440 ? Math.round(m / 60) + T(" 小时前", "h ago") : Math.round(m / 1440) + T(" 天前", "d ago"); };
  const toastX = m => { try { toast(m); } catch (_) {} };
  /* ---- ① 发现页「本周热门」 ---- */
  let WK = null, wAt = 0, wBusy = false;
  async function week() {
    try {
      const body = document.getElementById("htabBody");
      if (!body || body.style.display === "none" || body.querySelector(".s255wk")) return;
      if (!WK || Date.now() - wAt > 600000) { if (wBusy) return; wBusy = true; try { const r = await capi("/social?r=week&limit=10"); WK = (r && r.ok && r.j && r.j.works) || []; wAt = Date.now(); } catch (_) { WK = []; } wBusy = false; }
      if (!WK.length || body.querySelector(".s255wk")) return;
      const title = w => zh() ? tr(w.title) : ((w.en && w.en.title) || tr(w.title));
      const hook = w => zh() ? tr(w.hook) : ((w.en && w.en.hook) || tr(w.hook));
      body.insertAdjacentHTML("afterbegin", '<div class="s255wk"><div class="hd"><b>🏆 ' + T("本周热门", "Hot this week") + '</b><small>' + T("按最近 7 天在玩的人数", "by players in the last 7 days") + '</small></div><div class="ls">'
        + WK.map(w => '<button class="it" data-cwork="' + E(w.id) + '"><em class="r' + Math.min(w.rank, 4) + '">' + w.rank + '</em><div class="cv"' + (w.cover ? ' style="background-image:url(\'' + E(w.cover) + '\')"' : "") + '></div><div class="tx"><b>' + E(title(w)) + "</b><small>" + E(hook(w)) + '</small><span>' + (w.rating && w.rating.n ? '<i>★ ' + w.rating.avg.toFixed(1) + "</i>" : "") + "👥 " + fmt(w.week || 0) + T(" 本周", " this week") + "</span></div></button>").join("") + "</div></div>");
    } catch (_) {}
  }
  /* ---- ② 作品页：评分 + 评论 ---- */
  async function social(id) {
    try {
      if (/^cw\d/.test(String(id || ""))) return; /* 自己做的本地作品（没发布）不显示评分评论 */
      const box = document.querySelector("#s-story .scroll"); if (!box || box.querySelector(".s255so")) return;
      let aid = ""; try { const w = typeof wd === "function" ? wd(id) : null; aid = (w && (w.author_id || (w.pack && w.pack.meta && w.pack.meta.author_id))) || ""; } catch (_) {}
      box.insertAdjacentHTML("beforeend", '<div class="s255so" data-wid="' + E(id) + '">' + (aid && aid !== "miru" ? '<button class="au" data-au240="' + E(aid) + '">👤 ' + T("作者主页 · 关注作者", "Author page · Follow") + " ›</button>" : "") + '<div class="sec"><b>⭐ ' + T("评分", "Rating") + '</b><span class="avg">…</span></div><div class="stars">' + [1, 2, 3, 4, 5].map(i => '<button data-s255rate="' + i + '">★</button>').join("") + '<small class="mine"></small></div>'
        + '<div class="sec"><b>💬 ' + T("评论", "Comments") + '</b><span class="cn"></span></div><div class="cin"><input maxlength="300" placeholder="' + E(T("说说你的感受…", "Say something…")) + '"><button data-s255send="1">' + T("发送", "Send") + '</button></div><div class="cl"><p class="faint">…</p></div></div>');
      const [ra, cm] = await Promise.all([capi("/social?r=rating&wid=" + encodeURIComponent(id)), capi("/social?r=comments&wid=" + encodeURIComponent(id))]);
      const so = document.querySelector('.s255so[data-wid="' + CSS.escape(id) + '"]'); if (!so) return;
      paintRate(so, ra && ra.ok ? ra.j : null); paintCm(so, cm && cm.ok ? cm.j : null);
    } catch (_) {}
  }
  function paintRate(so, r) {
    const a = so.querySelector(".avg"), m = so.querySelector(".mine");
    a.textContent = r && r.n ? "★ " + Number(r.avg).toFixed(1) + " · " + r.n + T(" 人评分", " ratings") : T("还没有人评分，来当第一个", "No ratings yet");
    so.querySelectorAll("[data-s255rate]").forEach(b => b.classList.toggle("on", !!(r && r.mine && +b.dataset.s255rate <= r.mine)));
    m.textContent = r && r.mine ? T("你打了 ", "You gave ") + r.mine + T(" 星", "★") : T("点星星打分", "Tap to rate");
  }
  function cmHTML(c) { const bg = c.b || {}; return '<div class="c"><div class="u">' + (window.FR265 ? FR265.av(c.name, bg, 28) : "") + '<b class="' + (bg.v >= 6 ? "fr265nm" : "") + '">' + E(c.name || "MIRU") + "</b><small>" + ago(c.at) + "</small>" + (c.mine ? '<button data-s255del="' + E(c.cid) + '">' + T("删除", "Delete") + "</button>" : "") + "</div><p>" + E(c.text) + "</p></div>"; }
  function paintCm(so, r) {
    const l = so.querySelector(".cl"), n = so.querySelector(".cn");
    const cs = (r && r.comments) || []; n.textContent = r && r.n ? r.n + T(" 条", "") : "";
    l.innerHTML = cs.length ? cs.map(cmHTML).join("") : '<p class="faint">' + T("还没有评论，说第一句吧", "No comments yet") + "</p>";
  }
  /* 失败时带上原因，方便排查（2026-12-04） */
  const why = r => { const m = String((r && r.j && r.j.error) || ""); if (/unknown work/.test(m)) return T("（作品还没发布或已下架）", " (not published)"); if (r && r.status === 403) return T("（账号暂时不能发言）", " (account restricted)"); return r && r.status ? "（" + r.status + (m ? " " + m.slice(0, 40) : "") + "）" : T("（网络问题）", " (network)"); };
  const needLogin = r => { if (r && r.status === 401) { toastX(T("请先登录账号", "Please sign in first")); return true; } return false; };
  window.addEventListener("click", async e => {
    const t = e.target; if (!t.closest) return; let x;
    const so = t.closest(".s255so"); if (!so) return; const id = so.dataset.wid;
    if ((x = t.closest("[data-s255rate]"))) { e.preventDefault(); const r = await capi("/social", { json: { op: "rate", wid: id, stars: +x.dataset.s255rate } }); if (needLogin(r)) return; if (r && r.ok) { paintRate(so, r.j); toastX(T("谢谢评分", "Thanks for rating")); } else toastX(T("这部作品暂时不能评分", "Rating unavailable") + why(r)); return; }
    if (t.closest("[data-s255send]")) { e.preventDefault(); const inp = so.querySelector(".cin input"), text = String(inp.value || "").trim(); if (!text) return; const r = await capi("/social", { json: { op: "comment", wid: id, text } }); if (needLogin(r)) return; if (r && r.ok && r.j.comment) { inp.value = ""; const l = so.querySelector(".cl"); if (l.querySelector("p.faint")) l.innerHTML = ""; l.insertAdjacentHTML("afterbegin", cmHTML(r.j.comment)); } else toastX(r && r.status === 429 ? T("今天评论太多了，明天再来", "Too many comments today") : T("发送失败", "Failed to send") + why(r)); return; }
    if ((x = t.closest("[data-s255del]"))) { e.preventDefault(); const r = await capi("/social", { json: { op: "uncomment", cid: x.dataset.s255del } }); if (r && r.ok) { const c = x.closest(".c"); if (c) c.remove(); } return; }
  }, true);
  if (typeof storyPage === "function") {
    const SP = storyPage;
    storyPage = function (id) { const out = SP.apply(this, arguments); setTimeout(() => social(id), 60); return out; };
    try { window.storyPage = storyPage; } catch (_) {}
  }
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; /* 老板：精选、排行改回原样 —— 本周热门不再插进发现页 */ try { if (typeof curStory !== "undefined" && curStory && document.querySelector("#s-story .scroll") && !document.querySelector("#s-story .s255so")) social(curStory); } catch (_) {} }, 400); }).observe(document.body, { childList: true, subtree: true }); } catch (_) { setInterval(week, 2000); }
  const st = document.createElement("style");
  st.textContent = ".s255wk{margin:4px 0 18px}.s255wk .hd{display:flex;align-items:baseline;gap:8px;margin-bottom:8px}.s255wk .hd b{font-size:16px}.s255wk .hd small{font-size:11.5px;opacity:.6}"
    + ".s255wk .ls{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:8px}"
    + ".s255wk .it{display:flex;align-items:center;gap:10px;text-align:left;background:var(--panel,#16141C);border:1px solid var(--line,#2A2531);border-radius:12px;padding:8px;color:inherit;min-width:0}"
    + ".s255wk em{flex:0 0 22px;font:700 italic 18px/1 Georgia,serif;text-align:center;color:#8F8597}.s255wk em.r1{color:#F0B77E}.s255wk em.r2{color:#C9CED6}.s255wk em.r3{color:#C98B5A}"
    + ".s255wk .cv{flex:0 0 52px;height:68px;border-radius:8px;background:#221E29 center/cover}"
    + ".s255wk .tx{min-width:0;display:flex;flex-direction:column;gap:3px}.s255wk .tx b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"
    + ".s255wk .tx small{font-size:12px;opacity:.65;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}.s255wk .tx span{font-size:11.5px;opacity:.75}.s255wk .tx i{font-style:normal;color:#F0B77E;margin-right:8px}"
    + ".s255so{padding:6px 16px 28px;display:flex;flex-direction:column;gap:10px}.s255so .sec{display:flex;align-items:baseline;gap:8px;margin-top:10px}.s255so .sec b{font-size:15px}.s255so .sec span{font-size:12.5px;opacity:.7}"
    + ".s255so .au{align-self:flex-start;border:1px solid var(--line,#2A2531);background:var(--panel,#16141C);color:inherit;border-radius:999px;padding:7px 14px;font-size:13px}.s255so .stars{display:flex;align-items:center;gap:4px}.s255so .stars button{background:none;border:0;font-size:28px;line-height:1;color:#3a3342;padding:0 2px}.s255so .stars button.on{color:#F0B77E}.s255so .stars small{margin-left:8px;font-size:12px;opacity:.65}"
    + ".s255so .cin{display:flex;gap:8px}.s255so .cin input{flex:1;min-width:0;padding:10px 12px;border-radius:10px;border:1px solid var(--line,#2A2531);background:var(--panel2,#1d1a25);color:inherit;font:inherit}"
    + ".s255so .cin button{border:0;border-radius:10px;background:#F0B77E;color:#2A1B0B;padding:0 16px;font-weight:600}"
    + ".s255so .c{border-bottom:1px solid var(--line,#2A2531);padding:8px 0}.s255so .c .u{display:flex;align-items:baseline;gap:8px}.s255so .c .u b{font-size:13px}.s255so .c .u small{font-size:11px;opacity:.55}"
    + ".s255so .c .u button{margin-left:auto;background:none;border:0;color:inherit;opacity:.5;font-size:11.5px}.s255so .c p{margin:4px 0 0;font-size:14px;line-height:1.6;white-space:pre-wrap;word-break:break-word}";
  document.head.appendChild(st);
  window.S255 = { week, social };
})();

/* ===== 2026-12-03 世界书（s256）=====
   学 Storvia：世界书是独立的创作资产 —— 不是一部剧，是「设定 + 规则 + 人物 + 地点 + 事件」的条目集合。
   · 创作页「📖 世界书」：广场（按世界观 / 人物 / 地图 / 恋爱 / 事件 / 职业 / 文风 / 叙事 / 社交 / 节日分类）、我的、收藏。
   · 编辑器：封面、标题、分类、简介、标签、条目（标题 / 类型 / 关键词 / 内容 / 常驻 / 关闭）。存草稿、发布。
   · 导入：任何存档（互动剧、模拟器、单聊）顶栏的「📖」→ 导入世界书。导入的是复制件，原作者以后修改不影响玩家手里那份；
     玩家可以逐条开关、移除。每轮 AI 出剧情前，只把「常驻」条目和最近对话里出现关键词的条目带进去（控制成本）。
   · MIRU 多走一步「🌍 进入这个世界」：选世界书里的人物（或让 AI 安排一个）、填自己的名字和身份，AI 按世界书写角色和开场，
     开一个新的单聊存档，世界书已经导入。💎2，失败退钻。 */
(function () {
  "use strict";
  if (typeof capi !== "function") return;
  const zh = () => (typeof CL === "function" ? CL() === "zh" : true);
  const T = (a, b) => zh() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const toastX = m => { try { toast(m); } catch (_) {} };
  const PRICE_ENTER = 2, PRICE_BOOK = 3, PRICE_ENTRY = 1; /* 按成本约 5 倍定价（和游戏 AI 创作一致） */
  const CATS = () => [["", T("全部", "All")], ["world", T("世界观", "Worlds")], ["npc", T("人物", "Characters")], ["map", T("地图", "Places")], ["romance", T("恋爱玩法", "Romance")], ["event", T("事件", "Events")], ["job", T("职业", "Jobs")], ["style", T("文风", "Styles")], ["narrative", T("叙事规则", "Narrative")], ["social", T("社交", "Social")], ["holiday", T("节日", "Holidays")], ["other", T("其他", "Other")]];
  const KINDS = () => [["lore", T("设定", "Lore")], ["char", T("人物", "Character")], ["place", T("地点", "Place")], ["event", T("事件", "Event")], ["rule", T("规则", "Rule")]];
  const catName = k => (CATS().find(x => x[0] === k) || [0, T("其他", "Other")])[1];
  const kindName = k => (KINDS().find(x => x[0] === k) || [0, T("设定", "Lore")])[1];
  const token = () => { try { return cloudInfo().token; } catch (_) { return ""; } };
  const curThread = () => { try { return (typeof curT !== "undefined" && curT && S.threads[curT]) || null; } catch (_) { return null; } };

  /* ---------- 导入到存档（复制件）+ 每轮按关键词带入 ---------- */
  function importInto(th, book) {
    if (!th || !book) return false;
    th.lore = (th.lore || []).filter(b => b.id !== book.id);
    th.lore.push({ id: book.id, title: book.title, from: book.author_name || "", at: Date.now(), entries: (book.entries || []).filter(e => e && e.text).map(e => ({ t: e.t || "", kind: e.kind || "lore", keys: (e.keys || []).slice(0, 10), text: String(e.text).slice(0, 1500), always: !!e.always, off: !!e.off })) });
    try { save(); } catch (_) {}
    capi("/lore", { json: { op: "use", id: book.id, how: "import" } }).catch(() => {});
    return true;
  }
  function loreFor(th, prompt) {
    const books = (th && th.lore) || []; if (!books.length) return "";
    const recent = ((th.msgs || []).slice(-6).map(m => String(m.txt || "")).join(" ") + " " + String(prompt || "").slice(-1500)).toLowerCase();
    const hits = [];
    books.forEach(b => (b.entries || []).forEach(e => { if (e.off) return; if (e.always || (e.keys || []).some(k => k && recent.indexOf(String(k).toLowerCase()) >= 0)) hits.push({ b: b.title, e }); }));
    if (!hits.length) return "";
    hits.sort((x, y) => (y.e.always ? 1 : 0) - (x.e.always ? 1 : 0));
    let out = "", n = 0;
    for (const h of hits) { const line = "- [" + h.b + (h.e.t ? " · " + h.e.t : "") + "] " + h.e.text + "\n"; if (out.length + line.length > 3500 || n >= 14) break; out += line; n++; }
    return "\n\nPLAYER WORLD BOOK (lore the player imported into this save; treat it as true in this story and use it when relevant, without dumping it all at once):\n" + out;
  }
  const inst = () => {
    if (typeof SAMPLE === "undefined" || !SAMPLE || typeof SAMPLE.json !== "function" || SAMPLE.__s256) return;
    const J0 = SAMPLE.json;
    SAMPLE.json = async function (input, opts) {
      try {
        const th = curThread();
        if (th && th.lore && th.lore.length && typeof input === "string" && input.length > 600 && input.indexOf("PLAYER WORLD BOOK") < 0 && !(opts && opts.modelTier === "quick")) input += loreFor(th, input);
      } catch (_) {}
      return J0.call(this, input, opts);
    };
    SAMPLE.__s256 = 1;
  };
  setInterval(inst, 800); inst();

  /* ---------- 界面：广场 / 我的 / 收藏 / 详情 / 编辑 ---------- */
  let V = { tab: "square", cat: "", q: "", sort: "hot", pick: null }; /* pick = 要导入的存档 id */
  function shell(inner) {
    let d = document.getElementById("lb256");
    if (!d) { d = document.createElement("div"); d.id = "lb256"; document.body.appendChild(d); }
    d.innerHTML = inner; return d;
  }
  function close() { const d = document.getElementById("lb256"); if (d) d.remove(); }
  function cardHTML(b) {
    return '<button class="bk" data-lb256open="' + E(b.id) + '"><div class="cv"' + (b.cover ? ' style="background-image:url(\'' + E(b.cover) + '\')"' : "") + ">" + (b.cover ? "" : "<i>📖</i>") + (b.status === "draft" ? '<em>' + T("草稿", "Draft") + "</em>" : "") + '</div><b>' + E(b.title) + "</b><small>" + E(catName(b.cat)) + " · " + b.n + T(" 条", " entries") + "</small><span>" + E(b.author_name || "") + (b.uses ? " · " + T("导入 ", "used ") + b.uses : "") + "</span></button>";
  }
  async function home() {
    const tabs = [["square", T("广场", "Square")], ["mine", T("我写的", "Mine")], ["favs", T("收藏", "Saved")]];
    const d = shell('<div class="top"><button data-lb256x="1">‹</button><b>📖 ' + T("世界书", "World books") + '</b><button class="new" data-lb256new="1">＋ ' + T("写一本", "New") + "</button></div>"
      + (V.pick ? '<div class="pickbar">' + T("选一本世界书导入到当前存档", "Pick a world book to import into this save") + "</div>" : "")
      + '<div class="tabs">' + tabs.map(([k, l]) => '<button class="' + (V.tab === k ? "on" : "") + '" data-lb256tab="' + k + '">' + l + "</button>").join("") + "</div>"
      + (V.tab === "square" ? '<div class="flt"><input data-lb256q="1" placeholder="' + E(T("搜世界书：名字、标签", "Search")) + '" value="' + E(V.q) + '"><div class="cats">' + CATS().map(([k, l]) => '<button class="' + (V.cat === k ? "on" : "") + '" data-lb256cat="' + k + '">' + l + "</button>").join("") + '</div><div class="sorts"><button class="' + (V.sort === "hot" ? "on" : "") + '" data-lb256sort="hot">' + T("最热", "Hot") + '</button><button class="' + (V.sort === "new" ? "on" : "") + '" data-lb256sort="new">' + T("最新", "New") + "</button></div></div>" : "")
      + (V.tab === "square" && !V.pick ? '<p class="intro">' + T("世界书不是一部剧，而是一组设定和规则：世界观、人物、地点、玩法、节日……导入到你正在玩的任何故事里，AI 就会按它来写；也可以直接「进入这个世界」开一个新故事。", "A world book is a set of lore and rules you can import into any story — or enter as a new world.") + "</p>" : "")
      + '<div class="grid"><p class="faint">…</p></div>');
    let r;
    if (V.tab === "square") r = await capi("/lore?r=list&sort=" + V.sort + (V.cat ? "&cat=" + V.cat : "") + (V.q ? "&q=" + encodeURIComponent(V.q) : ""));
    else { if (!token()) { d.querySelector(".grid").innerHTML = '<p class="faint">' + T("登录后才能看到你的世界书", "Sign in to see your books") + "</p>"; return; } r = await capi("/lore?r=" + V.tab); }
    const books = (r && r.ok && r.j.books) || [];
    const g = d.querySelector(".grid"); if (!g) return;
    g.innerHTML = books.length ? books.map(cardHTML).join("") : '<p class="faint">' + (V.tab === "mine" ? T("还没写过世界书，点右上角「＋ 写一本」", "No books yet — tap + New") : V.tab === "favs" ? T("还没收藏世界书", "Nothing saved yet") : T("这个分类还没有世界书", "Nothing here yet")) + "</p>";
  }
  let BOOK = null;
  async function detail(id) {
    const d = shell('<div class="top"><button data-lb256back="1">‹</button><b>📖</b><span></span></div><div class="dt"><p class="faint">…</p></div>');
    const r = await capi("/lore?id=" + encodeURIComponent(id));
    if (!r || !r.ok) { d.querySelector(".dt").innerHTML = '<p class="faint">' + T("这本世界书打不开了（可能已下架）", "This book is unavailable") + "</p>"; return; }
    const b = BOOK = r.j.book, th = V.pick ? S.threads[V.pick] : null;
    d.querySelector(".dt").innerHTML = '<div class="hero"' + (b.cover ? ' style="background-image:url(\'' + E(b.cover) + '\')"' : "") + '><div class="vl"></div><div class="cap"><small>' + E(catName(b.cat)) + (b.status === "draft" ? " · " + T("草稿（只有你能看到）", "Draft (only you)") : "") + "</small><h2>" + E(b.title) + "</h2><span>" + E(b.author_name || "") + " · " + (b.entries || []).length + T(" 条", " entries") + (b.uses ? " · " + T("导入 ", "used ") + b.uses : "") + "</span></div></div>"
      + (b.intro ? '<p class="in">' + E(b.intro) + "</p>" : "") + ((b.tags || []).length ? '<div class="tags">' + b.tags.map(x => "<span>#" + E(x) + "</span>").join("") + "</div>" : "")
      + '<div class="acts">'
      + (th ? '<button class="pri" data-lb256imp="1">📥 ' + T("导入到「", "Import into “") + E(th.title || "") + T("」", "”") + "</button>" : '<button class="pri" data-lb256enter="1">🌍 ' + T("进入这个世界 · 💎", "Enter this world · 💎") + PRICE_ENTER + '</button><button data-lb256impto="1">📥 ' + T("导入到我的存档", "Import into a save") + "</button>")
      + (b.mine ? '<button data-lb256edit="1">✎ ' + T("编辑", "Edit") + "</button>" + (b.status === "live" ? '<button data-lb256pub="unpublish">' + T("取消发布", "Unpublish") + "</button>" : '<button data-lb256pub="publish">🚀 ' + T("发布到广场", "Publish") + "</button>") + '<button class="dl" data-lb256del="1">' + T("删除", "Delete") + "</button>"
        : '<button data-lb256fav="1">' + (b.faved ? "★ " + T("已收藏", "Saved") : "☆ " + T("收藏", "Save")) + '</button><button class="dl" data-lb256rep="1">' + T("举报", "Report") + "</button>")
      + "</div>"
      + '<div class="sec">' + T("条目", "Entries") + " · " + (b.entries || []).length + "</div>"
      + (b.entries || []).map(e => '<details class="en"><summary><em>' + E(kindName(e.kind)) + "</em><b>" + E(e.t || String(e.text).slice(0, 18)) + "</b>" + (e.always ? '<i>' + T("常驻", "Always") + "</i>" : (e.keys || []).length ? '<small>' + E(e.keys.slice(0, 4).join(" / ")) + "</small>" : "") + "</summary><p>" + E(e.text) + "</p></details>").join("");
  }
  /* 编辑器 */
  let ED = null;
  function edit(b) {
    ED = b ? JSON.parse(JSON.stringify(b)) : { id: "", title: "", cat: "world", intro: "", tags: [], cover: "", entries: [{ t: "", kind: "lore", keys: [], text: "", always: true }] };
    paintEd();
  }
  function paintEd() {
    const b = ED;
    shell('<div class="top"><button data-lb256edx="1">‹</button><b>' + (b.id ? T("编辑世界书", "Edit book") : T("写一本世界书", "New world book")) + '</b><button class="new" data-lb256save="1">' + T("保存", "Save") + "</button></div>"
      + '<div class="ed"><div class="row"><button class="cvb" data-lb256cv="1"' + (b.cover ? ' style="background-image:url(\'' + E(b.cover) + '\')"' : "") + ">" + (b.cover ? "" : "＋<small>" + T("封面", "Cover") + "</small>") + '</button><div class="col"><input data-lbk="title" maxlength="60" placeholder="' + E(T("书名，例如：纽约吸血鬼世界", "Title")) + '" value="' + E(b.title) + '"><select data-lbk="cat">' + CATS().slice(1).map(([k, l]) => '<option value="' + k + '"' + (b.cat === k ? " selected" : "") + ">" + l + "</option>").join("") + '</select><input data-lbk="tags" placeholder="' + E(T("标签，用逗号隔开：吸血鬼，都市，恋爱", "Tags, comma separated")) + '" value="' + E((b.tags || []).join("，")) + '"></div></div>'
      + '<button class="aib" data-lb256ai="1">✨ ' + T("AI 帮我写 · 说一句想法，AI 写出整本世界书 · 💎", "AI writes it for me · 💎") + PRICE_BOOK + "</button>"
      + '<div class="row" style="gap:8px"><button class="add" style="flex:1" data-lb256json="1">📥 ' + T("导入 JSON", "Import JSON") + '</button><button class="add" style="flex:1" data-lb256jout="1">📤 ' + T("导出 JSON", "Export JSON") + "</button></div>"
      + '<p class="tip" style="margin-top:-4px">' + T("支持 SillyTavern / 酒馆世界书（World Info）、带世界书的角色卡（.json / .png）、MIRU 导出的 JSON。导入的条目加在下面，导入后照样能逐条编辑。", "Supports SillyTavern World Info, character cards with a lorebook (.json/.png) and MIRU exports. Imported entries stay editable.") + "</p>"
      + '<textarea data-lbk="intro" rows="3" maxlength="800" placeholder="' + E(T("简介：这本世界书讲什么、适合导入什么样的故事", "What is this book about?")) + '">' + E(b.intro) + "</textarea>"
      + '<p class="tip">' + T("每个条目是一条设定。「关键词」出现在对话里时 AI 才会读到这条；勾「常驻」就每轮都带上（总规则、世界基调用常驻，其他尽量用关键词，省成本也更准）。人物条目会出现在「进入这个世界」的角色列表里。", "Entries are read by AI when a keyword appears; ‘Always’ entries are read every turn.") + "</p>"
      + (b.entries || []).map((e, i) => '<div class="ent"><div class="row"><input data-lbe="' + i + '.t" maxlength="40" placeholder="' + E(T("条目名，例如：血族议会", "Entry title")) + '" value="' + E(e.t) + '"><select data-lbe="' + i + '.kind">' + KINDS().map(([k, l]) => '<option value="' + k + '"' + (e.kind === k ? " selected" : "") + ">" + l + "</option>").join("") + '</select></div><input data-lbe="' + i + '.keys" placeholder="' + E(T("关键词，用逗号隔开：议会，长老", "Keywords")) + '" value="' + E((e.keys || []).join("，")) + '"><textarea data-lbe="' + i + '.text" rows="3" maxlength="1500" placeholder="' + E(T("内容：写给 AI 看的设定，越具体越好", "Content for the AI")) + '">' + E(e.text) + '</textarea><div class="row sm"><label><input type="checkbox" data-lbe="' + i + '.always"' + (e.always ? " checked" : "") + "> " + T("常驻", "Always") + '</label><label><input type="checkbox" data-lbe="' + i + '.off"' + (e.off ? " checked" : "") + "> " + T("先关闭", "Off") + '</label><button class="aie" data-lb256aie="' + i + '">✨ ' + T("AI 补全这条 · 💎", "AI fill · 💎") + PRICE_ENTRY + '</button><button data-lb256edel="' + i + '">' + T("删除这条", "Delete") + "</button></div></div>").join("")
      + '<button class="add" data-lb256eadd="1">＋ ' + T("加一个条目", "Add entry") + "</button>"
      + '<div class="acts"><button data-lb256save="1">' + T("保存草稿", "Save draft") + '</button><button class="pri" data-lb256save="pub">🚀 ' + T("保存并发布", "Save & publish") + "</button></div></div>");
  }
  function readEd() {
    const d = document.getElementById("lb256"); if (!d || !ED) return;
    d.querySelectorAll("[data-lbk]").forEach(el => { const k = el.dataset.lbk; ED[k] = k === "tags" ? String(el.value || "").split(/[,，、]+/).map(x => x.trim()).filter(Boolean).slice(0, 6) : el.value; });
    d.querySelectorAll("[data-lbe]").forEach(el => { const [i, k] = el.dataset.lbe.split("."); const e = ED.entries[+i]; if (!e) return; e[k] = el.type === "checkbox" ? el.checked : k === "keys" ? String(el.value || "").split(/[,，、]+/).map(x => x.trim()).filter(Boolean).slice(0, 10) : el.value; });
  }
  async function saveEd(pub) {
    readEd(); if (!token()) return toastX(T("请先登录账号", "Please sign in first"));
    if (!String(ED.title || "").trim()) return toastX(T("先写书名", "Add a title first"));
    if (!ED.entries.some(e => String(e.text || "").trim())) return toastX(T("至少写一条条目", "Add at least one entry"));
    const r = await capi("/lore", { json: { op: "save", book: ED } });
    if (!r || !r.ok) return toastX(T("保存失败：", "Save failed: ") + ((r && r.j && r.j.error) || ""));
    ED.id = r.j.book.id;
    if (pub) { const p = await capi("/lore", { json: { op: "publish", id: ED.id } }); toastX(p && p.ok ? T("已发布到世界书广场", "Published") : T("已保存，发布失败", "Saved; publish failed")); }
    else toastX(T("已保存草稿", "Draft saved"));
    detail(ED.id);
  }
  function cover() {
    const inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*";
    inp.onchange = () => { const f = inp.files && inp.files[0]; if (!f) return; const rd = new FileReader(); rd.onload = () => { const im = new Image(); im.onload = () => { readEd(); const W = 480, H = 640, c = document.createElement("canvas"), r = Math.max(W / im.width, H / im.height); c.width = W; c.height = H; c.getContext("2d").drawImage(im, (W - im.width * r) / 2, (H - im.height * r) / 2, im.width * r, im.height * r); ED.cover = c.toDataURL("image/jpeg", 0.78); paintEd(); }; im.src = rd.result; }; rd.readAsDataURL(f); };
    inp.click();
  }
  /* ✨ AI 帮写：整本 / 单条 */
  const refundX = n => { try { S.keys = (S.keys || 0) + n; save(); } catch (_) {} toastX(T("没写成功，💎" + n + " 已退回", "Failed — 💎" + n + " refunded")); };
  const IDEAS = () => zh() ? ["纽约地下的吸血鬼世界：血族议会、猎人公会、只在夜里营业的酒吧", "修仙宗门扩展包：灵根、宗门大比、秘境、师徒规矩", "豪门生活扩展包：家族晚宴、继承权之争、私人飞机和管家", "校园恋爱玩法包：社团、考试周、文化祭、天台", "末日废土世界：辐射区、避难所、交易站和变异生物"] : ["Vampire New York: the Blood Council, hunters’ guild, a bar open only at night", "Cultivation sect pack: spirit roots, sect tournament, secret realms", "High-society pack: family dinners, inheritance fights, private jets", "Campus romance pack: clubs, exam week, school festival, the rooftop", "Post-apocalyptic wasteland: radiation zones, shelters, trading posts"];
  function aiSheet() {
    readEd();
    try {
      sheet('<div class="stack" style="gap:10px"><h3 style="margin:0">✨ ' + T("AI 帮你写世界书", "AI writes your world book") + '</h3><p class="faint" style="margin:0;font-size:12.5px">' + T("说说你想要什么样的世界、玩法或扩展包，越具体越好。AI 会写出书名、简介、标签和 8–12 个条目（设定、人物、地点、事件、规则，都配好关键词）。写完你还可以逐条改。", "Describe the world or pack you want; AI writes the title, intro, tags and 8–12 entries you can edit.") + "</p>"
        + '<textarea id="lb256idea" rows="4" maxlength="600" placeholder="' + E(IDEAS()[0]) + '" style="width:100%;padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);color:inherit;font:inherit">' + E(ED.intro && !ED.entries.some(e => e.text) ? ED.intro : "") + "</textarea>"
        + '<div class="row wrap" style="gap:6px">' + IDEAS().slice(0, 4).map(x => '<button class="chip" data-lb256idea="' + E(x) + '">' + E(x.split(/[：:]/)[0]) + "</button>").join("") + "</div>"
        + (ED.entries.some(e => String(e.text || "").trim()) ? '<label class="row" style="gap:8px;font-size:13px"><input type="checkbox" id="lb256keep" checked> ' + T("保留我已经写的条目，AI 写的接在后面", "Keep my entries and append AI ones") + "</label>" : "")
        + '<button class="btn btn-p btn-block" data-lb256aigo="1">✨ ' + T("开始写 · 💎", "Write it · 💎") + PRICE_BOOK + T("（约 30 秒）", " (~30s)") + "</button></div>");
    } catch (_) {}
  }
  async function aiBook(btn) {
    const box = btn.closest(".stack"), idea = String((box.querySelector("#lb256idea") || {}).value || "").trim(), keepOld = !!(box.querySelector("#lb256keep") || {}).checked;
    if (idea.length < 4) return toastX(T("先写一句你的想法", "Describe your idea first"));
    if (typeof ask !== "function") return toastX(T("现在连不上 AI，稍后再试", "AI unavailable"));
    if (typeof spend === "function" && !spend(PRICE_BOOK, "event")) return;
    btn.disabled = true; btn.textContent = T("✨ AI 正在写…（约 30 秒，别关）", "✨ Writing… (~30s)");
    const cats = CATS().slice(1).map(x => x[0]).join("|");
    let r = null;
    try {
      r = await ask("You are a skilled worldbuilder writing a WORLD BOOK (lorebook) for an AI interactive-romance story platform. A world book is NOT a story: it is a set of entries the AI storyteller reads when keywords come up in play, and it can be imported into any story."
        + "\nTHE CREATOR'S IDEA: " + idea.slice(0, 600)
        + (ED.title ? "\nTITLE SO FAR: " + ED.title : "") + (keepOld && ED.entries.length ? "\nENTRIES THE CREATOR ALREADY HAS (don't repeat them): " + ED.entries.filter(e => e.text).map(e => (e.t || "") + ": " + String(e.text).slice(0, 80)).join(" | ").slice(0, 1500) : "")
        + "\nWrite 8-12 entries. Mix kinds: 1-2 'rule' entries marked always=true for the overall tone and core rules (keep these short); the rest triggered by keywords — places ('place'), characters ('char', fictional adults 21+, with look, personality, way of speaking, what they want), factions/terms/backstory ('lore'), and situations that can happen ('event'). Each entry 60-250 characters, concrete and usable by a storyteller, written as facts about the world (not a story). Each non-always entry gets 2-5 short keywords that players would naturally type (include synonyms). All original — no existing franchises or real people."
        + "\nReturn ONLY JSON {\"title\":\"short evocative title with one emoji\",\"cat\":\"" + cats + "\",\"intro\":\"2-3 sentences: what this book adds and what stories it suits\",\"tags\":[\"3-5 short tags\"],\"entries\":[{\"t\":\"entry title\",\"kind\":\"lore|char|place|event|rule\",\"keys\":[\"keyword\"],\"text\":\"...\",\"always\":false}]} in " + (zh() ? "Simplified Chinese" : "English") + ".", { modelTier: "complex", timeout: 60000, maxTokens: 6000 });
    } catch (_) {}
    const ents = r && Array.isArray(r.entries) ? r.entries.filter(e => e && e.text).slice(0, 14) : [];
    if (!ents.length) { btn.disabled = false; btn.textContent = T("再试一次", "Try again"); return refundX(PRICE_BOOK); }
    const K = KINDS().map(x => x[0]), C2 = CATS().slice(1).map(x => x[0]);
    const mapped = ents.map(e => ({ t: String(e.t || "").slice(0, 40), kind: K.includes(e.kind) ? e.kind : "lore", keys: (Array.isArray(e.keys) ? e.keys : []).map(k => String(k).slice(0, 24)).filter(Boolean).slice(0, 8), text: String(e.text).slice(0, 1500), always: !!e.always }));
    ED.entries = keepOld ? ED.entries.filter(e => String(e.text || "").trim()).concat(mapped) : mapped;
    if (!String(ED.title || "").trim() && r.title) ED.title = String(r.title).slice(0, 60);
    if (!String(ED.intro || "").trim() && r.intro) ED.intro = String(r.intro).slice(0, 800);
    if (!(ED.tags || []).length && Array.isArray(r.tags)) ED.tags = r.tags.map(x => String(x).slice(0, 16)).filter(Boolean).slice(0, 6);
    if (r.cat && C2.includes(r.cat) && (!ED.id || ED.cat === "world")) ED.cat = r.cat;
    try { closeSheet(); } catch (_) {}
    paintEd(); toastX(T("写好了 " + mapped.length + " 条，看看哪里要改，满意就保存或发布", mapped.length + " entries written — edit, then save"));
    try { track && track("lore_ai_book", { n: mapped.length }); } catch (_) {}
  }
  async function aiEntry(i, btn) {
    readEd(); const e = ED.entries[i]; if (!e) return;
    if (!String(e.t || "").trim() && !(e.keys || []).length && !String(e.text || "").trim()) return toastX(T("先写个条目名或几个字，AI 才知道要补什么", "Write a title or a few words first"));
    if (typeof ask !== "function") return toastX(T("现在连不上 AI，稍后再试", "AI unavailable"));
    if (typeof spend === "function" && !spend(PRICE_ENTRY, "event")) return;
    btn.disabled = true; btn.textContent = T("✨ 写…", "✨ …");
    let r = null;
    try {
      r = await ask("You help a creator write ONE entry of a world book (lorebook) for an AI interactive-romance story platform. The AI storyteller reads this entry when its keywords come up."
        + "\nWORLD BOOK: " + (ED.title || "(untitled)") + (ED.intro ? " — " + String(ED.intro).slice(0, 300) : "")
        + "\nOTHER ENTRIES: " + ED.entries.filter((x, j) => j !== i && x.t).map(x => x.t).join(", ").slice(0, 600)
        + "\nTHIS ENTRY — kind: " + e.kind + "; title: " + (e.t || "(none)") + "; keywords: " + ((e.keys || []).join(", ") || "(none)") + "; draft: " + (String(e.text || "").slice(0, 600) || "(empty)")
        + "\nWrite or improve it: 80-250 characters, concrete facts usable by a storyteller (characters are fictional adults 21+). Keep anything the creator already wrote. Original content only."
        + "\nReturn ONLY JSON {\"t\":\"title\",\"keys\":[\"2-5 keywords players would type\"],\"text\":\"...\"} in " + (zh() ? "Simplified Chinese" : "English") + ".", { modelTier: "default", timeout: 30000 });
    } catch (_) {}
    if (!r || !r.text) { btn.disabled = false; btn.textContent = T("再试一次", "Retry"); return refundX(PRICE_ENTRY); }
    if (!String(e.t || "").trim() && r.t) e.t = String(r.t).slice(0, 40);
    if (!(e.keys || []).length && Array.isArray(r.keys)) e.keys = r.keys.map(k => String(k).slice(0, 24)).filter(Boolean).slice(0, 8);
    e.text = String(r.text).slice(0, 1500);
    paintEd();
  }
  /* 选存档导入 */
  function chooseSave(book) {
    const ths = Object.values(S.threads || {}).filter(t => t && t.msgs && t.msgs.length).sort((a, b) => (b.at || 0) - (a.at || 0)).slice(0, 20);
    if (!ths.length) return toastX(T("你还没有存档，先去玩一个故事，或者点「进入这个世界」", "No saves yet — play a story or enter this world"));
    try { sheet('<div class="stack" style="gap:8px"><h3 style="margin:0">📥 ' + T("导入到哪个存档？", "Import into which save?") + '</h3><p class="faint" style="margin:0;font-size:12.5px">' + T("导入的是复制件，之后你可以在存档顶栏的 📖 里逐条开关。", "A copy is imported; toggle entries later via 📖 in the chat header.") + "</p>" + ths.map(t => '<button class="opt" data-lb256to="' + E(t.id) + '"><span class="grow">' + E(t.title || "") + '</span><small class="faint">' + ((t.lore || []).some(b => b.id === book.id) ? T("已导入", "imported") : "") + "</small></button>").join("") + "</div>"); } catch (_) {}
  }
  /* 存档里的世界书管理（顶栏 📖） */
  function manage(th) {
    const books = th.lore || [];
    try {
      sheet('<div class="stack lb256m" style="gap:10px"><h3 style="margin:0">📖 ' + T("这个存档的世界书", "World books in this save") + "</h3>"
        + (books.length ? books.map((b, bi) => '<div class="card" style="padding:10px"><div class="row" style="align-items:center"><b class="grow">' + E(b.title) + '</b><button class="chip" data-lb256rm="' + bi + '">' + T("移除", "Remove") + "</button></div>" + (b.entries || []).map((e, ei) => '<label class="row" style="gap:8px;align-items:flex-start;margin-top:8px;font-size:13px"><input type="checkbox" data-lb256tg="' + bi + "." + ei + '"' + (e.off ? "" : " checked") + '><span><b>' + E(e.t || kindName(e.kind)) + "</b> " + (e.always ? '<span class="faint">' + T("常驻", "always") + "</span>" : '<span class="faint">' + E((e.keys || []).join(" / ")) + "</span>") + "</span></label>").join("") + "</div>").join("")
          : '<p class="faint" style="margin:0">' + T("还没有导入世界书。导入后，AI 会在对话里提到相关关键词时按世界书来写。", "No world books yet.") + "</p>")
        + '<button class="btn btn-p btn-block" data-lb256addto="' + E(th.id) + '">＋ ' + T("导入世界书", "Import a world book") + "</button></div>");
    } catch (_) {}
  }
  /* 进入这个世界 */
  function enterSheet(b) {
    const chars = (b.entries || []).filter(e => e.kind === "char" && !e.off);
    const me = (typeof persona === "function" ? (persona() || {}).name : "") || "";
    try {
      sheet('<div class="stack" style="gap:10px"><h3 style="margin:0">🌍 ' + T("进入「", "Enter “") + E(b.title) + T("」", "”") + '</h3><p class="faint" style="margin:0;font-size:12.5px">' + T("选一个你想遇见的人，AI 会按这本世界书写出 TA 和你们的开场，开一个新存档（世界书已导入）。", "Pick who you want to meet; AI writes them and your opening.") + "</p>"
        + '<div class="faint" style="font-size:12px">' + T("你想遇见谁", "Who do you want to meet") + '</div><div class="row wrap" style="gap:6px">' + chars.map((e, i) => '<button class="chip' + (i === 0 ? " on" : "") + '" data-lb256who="' + i + '">' + E(e.t || String(e.text).slice(0, 8)) + "</button>").join("") + '<button class="chip' + (chars.length ? "" : " on") + '" data-lb256who="ai">✨ ' + T("让 AI 安排", "Let AI decide") + "</button></div>"
        + '<label><div class="faint" style="font-size:12px">' + T("TA 的性别", "Their gender") + '</div><div class="row" style="gap:6px"><button class="chip on" data-lb256g="m">' + T("男", "Male") + '</button><button class="chip" data-lb256g="f">' + T("女", "Female") + '</button><button class="chip" data-lb256g="">' + T("不限", "Any") + "</button></div></label>"
        + '<label><div class="faint" style="font-size:12px">' + T("你的名字", "Your name") + '</div><input id="lb256n" maxlength="20" value="' + E(me) + '" style="width:100%;padding:9px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);color:inherit"></label>'
        + '<label><div class="faint" style="font-size:12px">' + T("你在这个世界的身份（选填）", "Your role in this world (optional)") + '</div><input id="lb256y" maxlength="60" placeholder="' + E(T("例如：刚搬来的插画师", "e.g. a newly arrived illustrator")) + '" style="width:100%;padding:9px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);color:inherit"></label>'
        + '<button class="btn btn-p btn-block" data-lb256go="1">🌍 ' + T("生成并进入 · 💎", "Generate & enter · 💎") + PRICE_ENTER + T("（约 20 秒）", " (~20s)") + "</button></div>");
    } catch (_) {}
  }
  async function enterGo(btn) {
    const b = BOOK; if (!b) return;
    const box = btn.closest(".stack"); const whoB = box.querySelector("[data-lb256who].on"), gB = box.querySelector("[data-lb256g].on");
    const chars = (b.entries || []).filter(e => e.kind === "char" && !e.off), pickC = whoB && whoB.dataset.lb256who !== "ai" ? chars[+whoB.dataset.lb256who] : null;
    const name = String((box.querySelector("#lb256n") || {}).value || "").trim().slice(0, 20), you = String((box.querySelector("#lb256y") || {}).value || "").trim().slice(0, 60);
    if (typeof ask !== "function") return toastX(T("现在连不上 AI，稍后再试", "AI unavailable"));
    if (typeof spend === "function" && !spend(PRICE_ENTER, "event")) return;
    btn.disabled = true; btn.textContent = T("🌍 正在生成这个世界…（约 20 秒，别关）", "🌍 Building the world… (~20s)");
    const world = (b.entries || []).filter(e => !e.off).map(e => "- [" + kindName(e.kind) + (e.t ? " · " + e.t : "") + "] " + String(e.text).slice(0, 500)).join("\n").slice(0, 7000);
    let r = null;
    try {
      r = await ask("You are setting up a new interactive romance story inside a creator's WORLD BOOK.\nWORLD BOOK \"" + b.title + "\":\n" + (b.intro ? b.intro + "\n" : "") + world
        + "\n\nTHE PLAYER: name " + (name || "(player)") + (you ? "; role in this world: " + you : "; role: AI decides something that fits") + "."
        + "\nTHE CHARACTER THE PLAYER MEETS: " + (pickC ? "use this character from the world book — " + (pickC.t || "") + ": " + String(pickC.text).slice(0, 600) : "invent one compelling adult character who belongs in this world") + (gB && gB.dataset.lb256g ? " (gender: " + (gB.dataset.lb256g === "m" ? "male" : "female") + ")" : "") + ". The character is a fictional adult (21+)."
        + "\nWrite the character and the opening scene. The opening (solo) is 3-6 short lines: narration lines wrapped in *asterisks* setting time and place from the world book, then the character's first spoken line(s) to the player. Do not write the player's actions."
        + "\nReturn ONLY JSON {\"n\":\"name\",\"g\":\"m|f\",\"age\":25,\"role\":\"one line\",\"looks\":\"one line\",\"vibe\":\"personality + way of speaking, one line\",\"solo\":\"opening\",\"place\":\"short place\",\"time\":\"short time\"} in " + (zh() ? "Simplified Chinese" : "English") + ".", { modelTier: "complex", timeout: 45000 });
    } catch (_) {}
    if (!r || !r.n || !r.solo) { try { S.keys = (S.keys || 0) + PRICE_ENTER; save(); } catch (_) {} btn.disabled = false; btn.textContent = T("再试一次", "Try again"); return toastX(T("这次没生成出来，💎 已退回，再试一次", "Didn't work — 💎 refunded")); }
    const bi = v => ({ zh: String(v || ""), en: String(v || "") });
    const id = "lw" + Date.now().toString(36);
    S.mine = S.mine || {}; S.mine.chars = S.mine.chars || {};
    S.mine.chars[id] = { n: String(r.n).slice(0, 20), g: r.g === "f" ? "f" : "m", age: Math.max(21, Math.min(60, parseInt(r.age) || 25)), by: "@" + (b.author_name || "MIRU"), pal: ["#2B2238", "#0E0B14"], v: { pitch: 1, rate: 1 },
      role: bi(String(r.role || "").slice(0, 80)), looks: bi(String(r.looks || "").slice(0, 120)), vibe: bi(String(r.vibe || "").slice(0, 160)), solo: bi(String(r.solo).slice(0, 1200)), lb256: b.id };
    if (b.cover && S.art) S.art[id] = b.cover;
    let th = null; try { th = newThread("solo", id); } catch (_) {}
    if (!th) { toastX(T("开存档失败", "Couldn't start")); return; }
    th.title = String(r.n).slice(0, 20) + " · " + b.title;
    if (name) { th.persona = th.persona || {}; th.persona.name = name; }
    if (you) th.you = you;
    th.status = th.status || {}; if (r.place) th.status.place = String(r.place).slice(0, 40); if (r.time) th.status.time = String(r.time).slice(0, 30);
    importInto(th, b);
    capi("/lore", { json: { op: "use", id: b.id, how: "enter" } }).catch(() => {});
    try { closeSheet(); } catch (_) {} close();
    try { openThread(th.id); } catch (_) {}
    try { track && track("lore_enter", { lid: b.id }); } catch (_) {}
  }

  /* ---------- 入口 ---------- */
  function open(pickThread) { V.pick = pickThread || null; V.tab = "square"; home(); }
  function entry() {
    try {
      const host = document.querySelector(".cre172"); if (host && !host.querySelector(".lb256cre")) {
        const b = document.createElement("button"); b.className = "g249cre lb256cre"; b.setAttribute("data-lb256home", "1");
        b.innerHTML = "<i>📖</i><span><b>" + T("世界书", "World books") + "</b><small>" + T("写设定、人物、玩法，导入任何故事；也能直接「进入这个世界」", "Lore & rules you can import into any story — or enter as a world") + "</small></span><em>›</em>";
        const g = host.querySelector(".g249cre"); if (g && g.nextSibling) host.insertBefore(b, g.nextSibling); else host.appendChild(b);
      }
      const th = curThread(), head = document.querySelector("#s-chat .chead");
      const row = head && (head.querySelector(".row") || head), last = row && row.lastElementChild;
      if (th && head && !document.getElementById("s-chat").hidden && !head.querySelector(".lb256hb")) (last && row !== head ? last : row).insertAdjacentHTML(last && row !== head ? "beforebegin" : "beforeend", '<button class="lb256hb" data-lb256mg="1" title="' + E(T("世界书", "World books")) + '">📖' + ((th.lore || []).length ? "<sup>" + th.lore.length + "</sup>" : "") + "</button>");
    } catch (_) {}
  }
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; entry(); }, 400); }).observe(document.body, { childList: true, subtree: true }); } catch (_) { setInterval(entry, 1500); }

  /* 2026-12-06 老板：发现页「游戏」下面还要保留世界书 ⇒ 精选最下面、游戏那一行里再接一行「📖 世界书」（广场热门 16 本 + 看全部 / 写一本），点开是世界书详情 */
  let dl = null, dAt = 0, dBusy = false;
  async function discRow() {
    try {
      const body = document.getElementById("htabBody");
      if (!body || body.style.display === "none" || document.querySelector(".lb256gm")) return;
      if (typeof discChip !== "undefined" && discChip !== "main") return;
      if (!document.querySelector(".g249gm")) return;
      if (!dl || Date.now() - dAt > 600000) { if (dBusy) return; dBusy = true; try { const r = await capi("/lore?r=list&sort=hot"); dl = (r && r.ok && r.j.books) || []; dAt = Date.now(); } catch (_) { dl = []; } dBusy = false; }
      const g = document.querySelector(".g249gm"); if (!g || document.querySelector(".lb256gm")) return;
      const ph = 'display:flex;align-items:center;justify-content:center;font-size:30px;background:linear-gradient(160deg,#2a2140,#14111c)';
      g.insertAdjacentHTML("beforeend", '<div class="lb256gm" style="margin-top:18px"><div class="cr8-h">📖 ' + T("世界书", "World books") + '</div><div class="row9">' + dl.slice(0, 16).map(b => '<button class="gc" data-lb256disc="' + E(b.id) + '"><div class="gi" style="' + (b.cover ? "background-image:url('" + E(b.cover) + "')" : ph) + '">' + (b.cover ? "" : "📖") + "</div><b>" + E(b.title) + "</b><small>" + E(catName(b.cat)) + " · " + (b.n || 0) + T(" 条", " entries") + "</small></button>").join("") + '<button class="gc" data-lb256home="1"><div class="gi" style="' + ph + '">＋</div><b>' + (dl.length ? T("看全部 / 写一本", "See all / write one") : T("还没有世界书 · 写第一本", "No world books yet · write one")) + "</b><small>" + T("AI 也能帮你写", "AI can help") + "</small></button></div></div>");
    } catch (_) {}
  }
  let q8 = 0; try { new MutationObserver(() => { if (q8) return; q8 = 1; setTimeout(() => { q8 = 0; discRow(); }, 450); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}

  window.addEventListener("input", e => { const t = e.target; if (t && t.matches && t.matches("[data-lb256q]")) { clearTimeout(t._tm); t._tm = setTimeout(() => { V.q = t.value.trim(); home(); }, 500); } }, true);
  window.addEventListener("click", async e => {
    const t = e.target; if (!t.closest) return; let x;
    if (t.closest("[data-lb256home]")) { e.preventDefault(); e.stopPropagation(); open(null); return; }
    if ((x = t.closest("[data-lb256disc]"))) { e.preventDefault(); e.stopPropagation(); detail(x.dataset.lb256disc); return; }
    if (t.closest("[data-lb256mg]")) { e.preventDefault(); e.stopPropagation(); const th = curThread(); if (th) manage(th); return; }
    if ((x = t.closest("[data-lb256addto]"))) { e.preventDefault(); e.stopPropagation(); try { closeSheet(); } catch (_) {} open(x.dataset.lb256addto); return; }
    if ((x = t.closest("[data-lb256rm]"))) { e.preventDefault(); const th = curThread(); if (!th) return; th.lore.splice(+x.dataset.lb256rm, 1); try { save(); } catch (_) {} manage(th); return; }
    if ((x = t.closest("[data-lb256tg]"))) { const th = curThread(); if (!th) return; const [bi, ei] = x.dataset.lb256tg.split(".").map(Number); const en = th.lore[bi] && th.lore[bi].entries[ei]; if (en) { en.off = !x.checked; try { save(); } catch (_) {} } return; }
    if ((x = t.closest("[data-lb256to]"))) { e.preventDefault(); e.stopPropagation(); const th = S.threads[x.dataset.lb256to]; if (importInto(th, BOOK)) { try { closeSheet(); } catch (_) {} toastX(T("已导入到「", "Imported into “") + (th.title || "") + T("」", "”")); } return; }
    if ((x = t.closest("[data-lb256who]")) || (x = t.closest("[data-lb256g]"))) { e.preventDefault(); x.parentNode.querySelectorAll(".chip").forEach(b => b.classList.toggle("on", b === x)); return; }
    if ((x = t.closest("[data-lb256go]"))) { e.preventDefault(); e.stopPropagation(); enterGo(x); return; }
    if ((x = t.closest("[data-lb256idea]"))) { e.preventDefault(); const ta = document.getElementById("lb256idea"); if (ta) ta.value = x.dataset.lb256idea; return; }
    if ((x = t.closest("[data-lb256aigo]"))) { e.preventDefault(); e.stopPropagation(); aiBook(x); return; }
    const d = t.closest("#lb256"); if (!d) return;
    if (t.closest("[data-lb256x]")) { close(); return; }
    if ((x = t.closest("[data-lb256tab]"))) { V.tab = x.dataset.lb256tab; home(); return; }
    if ((x = t.closest("[data-lb256cat]"))) { V.cat = x.dataset.lb256cat; home(); return; }
    if ((x = t.closest("[data-lb256sort]"))) { V.sort = x.dataset.lb256sort; home(); return; }
    if ((x = t.closest("[data-lb256open]"))) { detail(x.dataset.lb256open); return; }
    if (t.closest("[data-lb256back]")) { home(); return; }
    if (t.closest("[data-lb256new]")) { if (!token()) return toastX(T("请先登录账号", "Please sign in first")); edit(null); return; }
    if (t.closest("[data-lb256edit]")) { edit(BOOK); return; }
    if (t.closest("[data-lb256edx]")) { if (ED && ED.id) detail(ED.id); else home(); return; }
    if (t.closest("[data-lb256cv]")) { cover(); return; }
    if (t.closest("[data-lb256ai]")) { aiSheet(); return; }
    if ((x = t.closest("[data-lb256aie]"))) { aiEntry(+x.dataset.lb256aie, x); return; }
    /* 2026-12-04 创作者：在自己的工具里写好了世界书，只能一条条复制过来 ⇒ 一键导入 / 导出 JSON（酒馆世界书、角色卡里的世界书、MIRU 格式），导入后照样逐条可改 */
    if (t.closest("[data-lb256json]")) {
      readEd();
      const inp = document.createElement("input"); inp.type = "file"; inp.accept = ".json,.png,application/json,image/png";
      inp.onchange = async () => {
        const f = inp.files && inp.files[0]; if (!f) return;
        try {
          let j = null;
          if (/\.png$/i.test(f.name) || f.type === "image/png") {
            const u8 = new Uint8Array(await f.arrayBuffer()); let p = 8; const dv = new DataView(u8.buffer);
            while (p + 8 <= u8.length && !j) { const len = dv.getUint32(p), ty = String.fromCharCode(u8[p + 4], u8[p + 5], u8[p + 6], u8[p + 7]); if (ty === "tEXt") { const txt = new TextDecoder("latin1").decode(u8.subarray(p + 8, p + 8 + len)); const z = txt.indexOf("\0"); const kw = txt.slice(0, z); if (/^(chara|ccv3)$/.test(kw)) { const bin = atob(txt.slice(z + 1)); j = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)))); } } p += 12 + len; }
          } else j = JSON.parse(await f.text());
          if (!j) throw new Error("no data");
          const d = j.data || j, book = d.character_book || (j.entries ? j : null) || (d.entries ? d : null);
          let raw = book && book.entries; if (raw && !Array.isArray(raw)) raw = Object.values(raw);
          const S0 = v => String(v == null ? "" : v);
          const list = (raw || []).filter(e => e && !e.disable && e.enabled !== false && S0(e.content || e.text).trim()).slice(0, 200).map(e => {
            const keys = (Array.isArray(e.keys) ? e.keys : Array.isArray(e.key) ? e.key : S0(e.keys || e.key).split(/[,，]/)).map(x => S0(x).trim()).filter(Boolean).slice(0, 10);
            const kind = KINDS().some(k => k[0] === e.kind) ? e.kind : "lore";
            return { t: S0(e.t || e.comment || e.name || keys[0] || "").slice(0, 40), kind, keys, text: S0(e.text || e.content).slice(0, 2000), always: !!(e.always || e.constant) };
          });
          if (!list.length) return toastX(T("这个文件里没有找到世界书条目", "No lorebook entries found in this file"));
          ED.entries = (ED.entries || []).filter(e => S0(e.text).trim() || S0(e.t).trim()).concat(list);
          if (!S0(ED.title).trim()) ED.title = S0(j.title || (book && book.name) || d.name || f.name.replace(/\.(json|png)$/i, "")).slice(0, 60);
          if (!S0(ED.intro).trim() && (j.intro || (book && book.description))) ED.intro = S0(j.intro || book.description).slice(0, 800);
          paintEd(); toastX(T("已导入 " + list.length + " 个条目，可以逐条修改后保存", "Imported " + list.length + " entries — edit and save"));
        } catch (_) { toastX(T("读不了这个文件：请选 SillyTavern 世界书 / 角色卡 JSON 或 PNG", "Couldn't read this file")); }
      };
      inp.click(); return;
    }
    if (t.closest("[data-lb256jout]")) {
      readEd();
      try {
        const out = { miru_lorebook: 1, title: ED.title || "", intro: ED.intro || "", tags: ED.tags || [], entries: (ED.entries || []).map((e, i) => ({ t: e.t || "", kind: e.kind || "lore", keys: e.keys || [], text: e.text || "", always: !!e.always, comment: e.t || "", key: e.keys || [], content: e.text || "", constant: !!e.always, uid: i })) };
        const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(out, null, 2)], { type: "application/json" })); a.download = (ED.title || "worldbook").replace(/[\\/:*?"<>|]/g, "_") + ".json"; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      } catch (_) {}
      return;
    }
    if (t.closest("[data-lb256eadd]")) { readEd(); ED.entries.push({ t: "", kind: "lore", keys: [], text: "", always: false }); paintEd(); const ents = document.querySelectorAll("#lb256 .ent"); if (ents.length) ents[ents.length - 1].scrollIntoView({ block: "center" }); return; }
    if ((x = t.closest("[data-lb256edel]"))) { readEd(); ED.entries.splice(+x.dataset.lb256edel, 1); paintEd(); return; }
    if ((x = t.closest("[data-lb256save]"))) { saveEd(x.dataset.lb256save === "pub"); return; }
    if ((x = t.closest("[data-lb256pub]"))) { const r = await capi("/lore", { json: { op: x.dataset.lb256pub, id: BOOK.id } }); toastX(r && r.ok ? (x.dataset.lb256pub === "publish" ? T("已发布到世界书广场", "Published") : T("已取消发布", "Unpublished")) : T("操作失败", "Failed")); detail(BOOK.id); return; }
    if ((x = t.closest("[data-lb256del]"))) { if (x.dataset.sure !== "1") { x.dataset.sure = "1"; x.textContent = T("再点一次确认删除", "Tap again to delete"); return; } await capi("/lore", { json: { op: "delete", id: BOOK.id } }); toastX(T("已删除", "Deleted")); V.tab = "mine"; home(); return; }
    if (t.closest("[data-lb256fav]")) { if (!token()) return toastX(T("请先登录账号", "Please sign in first")); const r = await capi("/lore", { json: { op: BOOK.faved ? "unfav" : "fav", id: BOOK.id } }); if (r && r.ok) { BOOK.faved = r.j.faved; detail(BOOK.id); } return; }
    if (t.closest("[data-lb256rep]")) { if (!token()) return toastX(T("请先登录账号", "Please sign in first")); await capi("/lore", { json: { op: "report", id: BOOK.id, reason: "user report" } }); toastX(T("已收到举报，我们会尽快处理", "Reported — thanks")); return; }
    if (t.closest("[data-lb256imp]")) { const th = S.threads[V.pick]; if (importInto(th, BOOK)) { toastX(T("已导入，AI 从下一轮开始参考这本世界书", "Imported")); close(); } return; }
    if (t.closest("[data-lb256impto]")) { chooseSave(BOOK); return; }
    if (t.closest("[data-lb256enter]")) { if (!token()) return toastX(T("请先登录账号", "Please sign in first")); enterSheet(BOOK); return; }
  }, true);

  const st = document.createElement("style");
  st.textContent = "#lb256{position:fixed;inset:0;z-index:8500;background:var(--bg,#0C0B10);color:var(--text,#F1ECF3);display:flex;flex-direction:column;overflow:auto}"
    + "#lb256 .top{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 10px) 14px 10px;background:var(--bg,#0C0B10);border-bottom:1px solid var(--line,#2A2531)}"
    + "#lb256 .top b{flex:1;font-size:16px}#lb256 .top button{background:none;border:1px solid var(--line,#2A2531);color:inherit;border-radius:999px;padding:5px 12px}#lb256 .top .new{border-color:#F0B77E;color:#F0B77E}"
    + "#lb256 .pickbar{margin:10px 14px 0;padding:8px 12px;border-radius:10px;background:rgba(240,183,126,.12);color:#F0B77E;font-size:13px}"
    + "#lb256 .tabs{display:flex;gap:18px;padding:10px 16px 0}#lb256 .tabs button{background:none;border:0;color:inherit;opacity:.6;font-size:15px;padding:4px 0;border-bottom:2px solid transparent}#lb256 .tabs button.on{opacity:1;border-color:#F0B77E}"
    + "#lb256 .flt{padding:10px 14px 0;display:flex;flex-direction:column;gap:8px}#lb256 .flt input{padding:9px 12px;border-radius:10px;border:1px solid var(--line,#2A2531);background:var(--panel2,#1d1a25);color:inherit;font:inherit}"
    + "#lb256 .cats,#lb256 .sorts{display:flex;gap:6px;overflow-x:auto}#lb256 .cats button,#lb256 .sorts button{flex:none;border:1px solid var(--line,#2A2531);background:var(--panel,#16141C);color:inherit;border-radius:999px;padding:5px 12px;font-size:12.5px}#lb256 .cats button.on,#lb256 .sorts button.on{border-color:#F0B77E;color:#F0B77E}"
    + "#lb256 .intro{margin:10px 16px 0;font-size:12.5px;line-height:1.7;opacity:.7}"
    + "#lb256 .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;padding:14px 16px 40px}"
    + "#lb256 .bk{text-align:left;background:none;border:0;color:inherit;display:flex;flex-direction:column;gap:4px;padding:0;min-width:0}"
    + "#lb256 .bk .cv{position:relative;aspect-ratio:3/4;border-radius:10px;background:linear-gradient(160deg,#2a2140,#14111c) center/cover;display:flex;align-items:center;justify-content:center;border:1px solid var(--line,#2A2531)}#lb256 .bk .cv i{font-style:normal;font-size:38px}"
    + "#lb256 .bk .cv em{position:absolute;top:6px;left:6px;font-style:normal;font-size:11px;background:rgba(0,0,0,.6);border-radius:4px;padding:1px 6px}"
    + "#lb256 .bk b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#lb256 .bk small,#lb256 .bk span{font-size:11.5px;opacity:.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"
    + "#lb256 .dt{padding-bottom:40px}#lb256 .hero{position:relative;height:240px;background:linear-gradient(160deg,#2a2140,#14111c) center/cover}#lb256 .hero .vl{position:absolute;inset:0;background:linear-gradient(180deg,transparent 30%,var(--bg,#0C0B10))}"
    + "#lb256 .hero .cap{position:absolute;left:16px;right:16px;bottom:12px}#lb256 .hero small{color:#F0B77E;font-size:12px}#lb256 .hero h2{margin:4px 0;font-size:24px}#lb256 .hero span{font-size:12px;opacity:.7}"
    + "#lb256 .in{margin:12px 16px 0;font-size:14px;line-height:1.75;white-space:pre-wrap}#lb256 .tags{display:flex;flex-wrap:wrap;gap:6px;margin:10px 16px 0}#lb256 .tags span{font-size:12px;border:1px solid var(--line,#2A2531);border-radius:999px;padding:2px 10px;opacity:.75}"
    + "#lb256 .acts{display:flex;flex-wrap:wrap;gap:8px;margin:14px 16px 0}#lb256 .acts button{border:1px solid var(--line,#2A2531);background:var(--panel,#16141C);color:inherit;border-radius:10px;padding:9px 14px;font-size:13.5px}#lb256 .acts .pri{background:#F0B77E;color:#2A1B0B;border-color:#F0B77E;font-weight:600}#lb256 .acts .dl{opacity:.6}"
    + "#lb256 .sec{margin:18px 16px 6px;font-size:13px;opacity:.7}#lb256 .en{margin:0 16px;border-bottom:1px solid var(--line,#2A2531);padding:10px 0}#lb256 .en summary{display:flex;gap:8px;align-items:baseline;cursor:pointer;list-style:none}"
    + "#lb256 .en em{font-style:normal;font-size:11px;border:1px solid rgba(240,183,126,.5);color:#F0B77E;border-radius:4px;padding:0 5px}#lb256 .en b{font-size:14px}#lb256 .en i{font-style:normal;font-size:11px;opacity:.6}#lb256 .en small{font-size:11.5px;opacity:.55;margin-left:auto}#lb256 .en p{margin:8px 0 0;font-size:13.5px;line-height:1.7;white-space:pre-wrap;opacity:.85}"
    + "#lb256 .ed{padding:14px 16px 60px;display:flex;flex-direction:column;gap:10px;max-width:640px;width:100%;margin:0 auto;box-sizing:border-box}#lb256 .ed .row{display:flex;gap:10px}#lb256 .ed .col{flex:1;display:flex;flex-direction:column;gap:8px;min-width:0}"
    + "#lb256 .ed input,#lb256 .ed select,#lb256 .ed textarea{width:100%;box-sizing:border-box;padding:9px 11px;border-radius:9px;border:1px solid var(--line,#2A2531);background:var(--panel2,#1d1a25);color:inherit;font:inherit;font-size:14px}#lb256 .ed input[type=checkbox]{width:auto}"
    + "#lb256 .cvb{flex:0 0 96px;height:128px;border-radius:10px;border:1px dashed rgba(240,183,126,.5);background:#1b1722 center/cover;color:#F0B77E;font-size:24px;display:flex;flex-direction:column;align-items:center;justify-content:center}#lb256 .cvb small{font-size:11px;opacity:.7}"
    + "#lb256 .tip{margin:4px 0;font-size:12px;line-height:1.65;opacity:.65}#lb256 .ent{border:1px solid var(--line,#2A2531);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px;background:var(--panel,#16141C)}"
    + "#lb256 .ent .row select{flex:0 0 96px}#lb256 .ent .sm{align-items:center;font-size:12.5px;gap:14px}#lb256 .ent .sm button{margin-left:auto;background:none;border:0;color:inherit;opacity:.55}"
    + "#lb256 .aib{border:1px solid rgba(240,183,126,.6);background:linear-gradient(120deg,rgba(240,183,126,.16),rgba(238,111,151,.12));color:#F2D29A;border-radius:12px;padding:12px;font-size:14px;font-weight:600;text-align:left}"
    + "#lb256 .ent .sm .aie{margin-left:auto;opacity:1;color:#F0B77E}#lb256 .ent .sm .aie+button{margin-left:0}"
    + "#lb256 .add{border:1px dashed var(--line,#2A2531);background:none;color:inherit;border-radius:12px;padding:10px}"
    + "body:has(.sheet) #lb256,body:has(.sheet) #ad258{z-index:80}" /* 底部弹层（选存档、AI 帮写、进入世界）要盖在世界书 / 日历上面 */
    + ".lb256hb{background:none;border:1px solid rgba(240,183,126,.45);color:#F0B77E;border-radius:999px;padding:2px 9px;font-size:14px;margin-left:6px;flex:none;position:relative}.lb256hb sup{font-size:10px;margin-left:2px}";
  document.head.appendChild(st);
  window.LORE256 = { open, importInto, loreFor, manage };
})();

/* ===== 2026-12-03 圣诞倒数日历（s258）=====
   学 ISEKAI ZERO：12 月 1–25 日每天开一扇门。门后是「今日小剧场」（一句圣诞情景，可以直接带进任何存档）+ 一部今日推荐作品，
   还能一键给存档装上官方「🎄 圣诞节扩展包」世界书。没到日子的门锁着；开过的门记在本机。入口：发现页「挑战」标签最上面。 */
(function () {
  "use strict";
  if (typeof capi !== "function") return;
  const zh = () => (typeof CL === "function" ? CL() === "zh" : true);
  const T = (a, b) => zh() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const SCENES = [
    ["十二月的第一天，TA 把一本倒数日历塞给你：「每天拆一格，不许偷看。」", "Day one of December: they hand you an advent calendar — “One door a day. No peeking.”"],
    ["加班到很晚，楼下的便利店换上了圣诞音乐，TA 拎着两杯热可可在门口等你。", "Working late; the corner store plays Christmas songs, and they wait outside with two hot cocoas."],
    ["TA 说要带你去挑一棵真正的圣诞树，结果两个人抬着树挤进了电梯。", "They insist on a real Christmas tree — and now you’re both wedged into the elevator with it."],
    ["初雪落下的时候，你的手机亮了：「往窗外看。」", "First snow. Your phone lights up: “Look out the window.”"],
    ["圣诞集市人太多，TA 很自然地牵住了你的手：「别走丢了。」", "The market is packed; they take your hand without a word — “Don’t get lost.”"],
    ["你们比赛做姜饼人，TA 的那个怎么看都像你。", "A gingerbread contest — and theirs looks suspiciously like you."],
    ["TA 偷偷打听你想要什么礼物，问得一点都不隐蔽。", "They try to find out what gift you want. Subtle, they are not."],
    ["公司年会抽到了和 TA 一组表演节目，排练的时候 TA 一直在笑场。", "Paired with them for the year-end party skit; they can’t stop laughing in rehearsal."],
    ["下雪天停电了，整栋楼只有蜡烛的光，TA 敲响了你的门。", "A snowy blackout; the whole building is candlelit when they knock on your door."],
    ["TA 第一次给你织围巾，针脚歪歪扭扭，却很暖。", "Their first hand-knitted scarf for you — crooked stitches, very warm."],
    ["在溜冰场，TA 嘴上说「我会」，然后抓着你不放。", "At the ice rink they swear they can skate — then refuse to let go of you."],
    ["你收到一张没有署名的圣诞卡，字迹有点眼熟。", "An unsigned Christmas card arrives. The handwriting looks familiar."],
    ["TA 拉你去听圣诞音乐会，散场时外面下着细雪。", "They drag you to a Christmas concert; it’s lightly snowing when you step out."],
    ["你们一起给朋友们包礼物，胶带全粘在了 TA 头发上。", "Wrapping gifts for friends; somehow all the tape ends up in their hair."],
    ["门框上挂着一枝槲寄生，你们刚好同时站在了下面。", "Mistletoe over the doorway — and you both stop right under it."],
    ["TA 生病了还嘴硬说没事，你煮了一锅姜汤过去。", "They’re sick but insist they’re fine; you show up with ginger soup."],
    ["深夜，TA 带你爬上天台看城市的圣诞灯光。", "Late at night they take you up to the rooftop to see the city lights."],
    ["你们在旧货店翻到一只音乐盒，打开是一首老圣诞歌。", "In a thrift store you find a music box that plays an old carol."],
    ["TA 说要给你一个惊喜，结果厨房冒出了烟。", "They promised a surprise dinner. The kitchen is now smoking."],
    ["圣诞前的周末，你们窝在家里看一整天的老电影。", "The last weekend before Christmas: a whole day of old movies on the couch."],
    ["TA 把你介绍给家人：「这是我……很重要的人。」", "They introduce you to their family: “This is someone… important to me.”"],
    ["你们在许愿树上挂卡片，TA 不让你看 TA 写了什么。", "Hanging wishes on the wishing tree; they won’t let you see theirs."],
    ["回家的末班车上，TA 靠在你肩上睡着了。", "On the last train home, they fall asleep on your shoulder."],
    ["平安夜，钟声快响的时候，TA 说有话要告诉你。", "Christmas Eve. As the bells are about to ring, they say there’s something they need to tell you."],
    ["圣诞节早上，门口放着一个系着红丝带的盒子。", "Christmas morning: a box with a red ribbon waits at your door."]
  ];
  const KEY = "miru_ad258";
  let opened = {}; try { opened = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (_) {}
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(opened)); } catch (_) {} };
  function today() { const d = new Date(Date.now() + 9 * 3600e3); return { m: d.getUTCMonth() + 1, d: d.getUTCDate(), y: d.getUTCFullYear() }; } /* 日本时间 */
  const live = () => { const t = today(); return t.m === 12 && t.d <= 31; };
  let PICKS = null;
  async function picks() { if (PICKS) return PICKS; try { const r = await capi("/social?r=week&limit=25"); PICKS = (r && r.ok && r.j.works) || []; } catch (_) { PICKS = []; } return PICKS; }
  async function open() {
    const t = today(), d0 = t.m === 12 ? t.d : 0;
    let d = document.getElementById("ad258"); if (!d) { d = document.createElement("div"); d.id = "ad258"; document.body.appendChild(d); }
    d.innerHTML = '<div class="top"><button data-ad258x="1">‹</button><b>🎄 ' + T("圣诞倒数日历", "Christmas countdown") + "</b></div>"
      + '<p class="sub">' + T("12 月 1 日到 25 日，每天开一扇门：一个圣诞小剧场 + 一部今日推荐。没到日子的门还锁着哦。", "One door a day, Dec 1–25: a Christmas scene + today’s pick.") + "</p>"
      + '<div class="doors">' + Array.from({ length: 25 }, (_, i) => { const n = i + 1, ok = n <= d0, op = opened[t.y + "-" + n]; return '<button class="dr' + (ok ? "" : " lk") + (op ? " op" : "") + (n === d0 ? " td" : "") + '" data-ad258d="' + n + '"' + (ok ? "" : " disabled") + "><b>" + n + "</b><small>" + (ok ? (op ? "✓" : "🎁") : "🔒") + "</small></button>"; }).join("") + "</div><div class=\"pane\"></div>";
    if (d0 >= 1 && d0 <= 25) door(d0);
  }
  async function door(n) {
    const t = today(); opened[t.y + "-" + n] = 1; keep();
    const btn = document.querySelector('#ad258 [data-ad258d="' + n + '"]'); if (btn) { btn.classList.add("op"); const s = btn.querySelector("small"); if (s) s.textContent = "✓"; }
    const sc = SCENES[n - 1], pane = document.querySelector("#ad258 .pane"); if (!pane) return;
    pane.innerHTML = '<div class="card"><div class="ey">' + T("第 " + n + " 天 · 今日小剧场", "Day " + n + " · Today’s scene") + '</div><p class="sc">' + E(zh() ? sc[0] : sc[1]) + '</p><div class="row"><button data-ad258use="' + n + '">💬 ' + T("把这个情景带进我的存档", "Use this scene in a save") + '</button><button data-ad258xmas="1">🎄 ' + T("给存档装上圣诞扩展包", "Add the Christmas world book") + '</button></div></div><div class="card pk"><div class="ey">' + T("今日推荐", "Today’s pick") + "</div><p class=\"faint\">…</p></div>";
    const P = await picks(), w = P.length ? P[(n - 1) % P.length] : null, pk = document.querySelector("#ad258 .pk");
    if (pk) pk.innerHTML = '<div class="ey">' + T("今日推荐", "Today’s pick") + "</div>" + (w ? '<button class="wk" data-cwork="' + E(w.id) + '" data-ad258go="1"><div class="cv"' + (w.cover ? ' style="background-image:url(\'' + E(w.cover) + '\')"' : "") + '></div><div><b>' + E(zh() ? (w.title && w.title.zh) || w.title : (w.en && w.en.title) || w.title) + "</b><small>" + E(zh() ? (w.hook && w.hook.zh) || w.hook : (w.en && w.en.hook) || w.hook) + "</small></div></button>" : '<p class="faint">' + T("今天的推荐还在路上", "Coming soon") + "</p>");
  }
  function threadsSheet(kind, n) {
    const ths = Object.values(S.threads || {}).filter(t => t && t.msgs && t.msgs.length).sort((a, b) => (b.at || 0) - (a.at || 0)).slice(0, 15);
    if (!ths.length) { try { toast(T("你还没有存档，先去玩一个故事吧", "No saves yet")); } catch (_) {} return; }
    try { sheet('<div class="stack" style="gap:8px"><h3 style="margin:0">' + (kind === "use" ? T("带进哪个存档？", "Which save?") : T("装到哪个存档？", "Which save?")) + "</h3>" + ths.map(t => '<button class="opt" data-ad258to="' + E(t.id) + '" data-k="' + kind + '" data-n="' + n + '"><span class="grow">' + E(t.title || "") + "</span></button>").join("") + "</div>"); } catch (_) {}
  }
  async function apply(id, kind, n) {
    const th = S.threads[id]; if (!th) return;
    if (kind === "use") {
      const sc = SCENES[n - 1];
      th.msgs.push({ who: "n", k: "act", txt: "🎄 " + (zh() ? sc[0] : sc[1]).replace(/TA/g, th.cast && th.cast[0] && typeof ch === "function" && ch(th.cast[0]) ? String(ch(th.cast[0]).n || "TA").split(/[\s·]/)[0] : "TA"), at: Date.now() });
      try { save(); } catch (_) {} try { closeSheet(); } catch (_) {} const d = document.getElementById("ad258"); if (d) d.remove();
      try { openThread(id); } catch (_) {}
      return;
    }
    const r = await capi("/lore?id=lb_miru_xmas"); const b = r && r.ok && r.j.book;
    if (b && window.LORE256 && LORE256.importInto(th, b)) { try { closeSheet(); } catch (_) {} try { toast(T("🎄 圣诞扩展包已装到「", "🎄 Added to “") + (th.title || "") + T("」", "”")); } catch (_) {} }
  }
  /* 入口：发现页「挑战」标签最上面一条横幅（12 月才显示） */
  function banner() {
    try {
      if (!live()) return; const body = document.getElementById("htabBody");
      if (!body || body.style.display === "none" || body.querySelector(".ad258b")) return;
      if (typeof discChip !== "undefined" && discChip !== "quest") return;
      const t = today(), left = Math.max(0, 25 - t.d);
      body.insertAdjacentHTML("afterbegin", '<button class="ad258b" data-ad258open="1"><b>🎄 ' + T("圣诞倒数日历", "Christmas countdown") + "</b><small>" + (t.d <= 25 ? T("今天第 " + t.d + " 扇门已经可以打开 · 距离圣诞还有 " + left + " 天", "Door " + t.d + " is open · " + left + " days to Christmas") : T("圣诞快乐！25 扇门都开了", "Merry Christmas!")) + "</small><em>›</em></button>");
    } catch (_) {}
  }
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; banner(); }, 450); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
  window.addEventListener("click", e => {
    const t = e.target; if (!t.closest) return; let x;
    if (t.closest("[data-ad258open]")) { e.preventDefault(); e.stopPropagation(); open(); return; }
    if ((x = t.closest("[data-ad258to]"))) { e.preventDefault(); e.stopPropagation(); apply(x.dataset.ad258to, x.dataset.k, +x.dataset.n); return; }
    if (!t.closest("#ad258")) return;
    if (t.closest("[data-ad258x]")) { document.getElementById("ad258").remove(); return; }
    if ((x = t.closest("[data-ad258d]"))) { door(+x.dataset.ad258d); return; }
    if ((x = t.closest("[data-ad258use]"))) { threadsSheet("use", +x.dataset.ad258use); return; }
    if (t.closest("[data-ad258xmas]")) { threadsSheet("xmas", 0); return; }
    if (t.closest("[data-ad258go]")) { setTimeout(() => { const d = document.getElementById("ad258"); if (d) d.remove(); }, 0); return; }
  }, true);
  const st = document.createElement("style");
  st.textContent = ".ad258b{display:flex;align-items:center;gap:10px;width:100%;text-align:left;margin:4px 0 14px;padding:12px 14px;border-radius:14px;border:1px solid rgba(214,69,69,.45);background:linear-gradient(120deg,rgba(120,20,30,.55),rgba(20,60,40,.55));color:#F6EFE6}"
    + ".ad258b b{font-size:15px;white-space:nowrap}.ad258b small{flex:1;font-size:12px;opacity:.85}.ad258b em{font-style:normal;opacity:.7}"
    + "#ad258{position:fixed;inset:0;z-index:8600;overflow:auto;background:radial-gradient(circle at 20% 0%,#3a1018 0%,transparent 50%),radial-gradient(circle at 90% 20%,#0f3a26 0%,transparent 45%),#0B0A0F;color:#F6EFE6;padding-bottom:40px}"
    + "#ad258 .top{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 10px) 14px 6px}#ad258 .top button{background:none;border:1px solid rgba(255,255,255,.2);color:inherit;border-radius:999px;padding:5px 12px}#ad258 .top b{font-size:17px}"
    + "#ad258 .sub{margin:4px 16px 12px;font-size:12.5px;opacity:.75;line-height:1.6}"
    + "#ad258 .doors{display:grid;align-content:start;grid-template-columns:repeat(5,1fr);gap:8px;padding:0 16px;max-width:520px;margin:0 auto}"
    + "#ad258 .dr{aspect-ratio:1;border-radius:10px;border:1px solid rgba(232,194,126,.4);background:linear-gradient(160deg,#5a1620,#2a0d12);color:#F6EFE6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}"
    + "#ad258 .dr:nth-child(even){background:linear-gradient(160deg,#16452f,#0b2219)}#ad258 .dr b{font:700 18px/1 Georgia,serif}#ad258 .dr small{font-size:12px}#ad258 .dr.lk{opacity:.4}#ad258 .dr.op{border-color:rgba(255,255,255,.15)}#ad258 .dr.td{box-shadow:0 0 0 2px #F2D29A}"
    + "#ad258 .pane{padding:24px 16px 16px;max-width:520px;margin:0 auto;display:flex;flex-direction:column;gap:12px}#ad258 .card{border:1px solid rgba(232,194,126,.3);border-radius:14px;padding:14px;background:rgba(20,16,22,.75)}"
    + "#ad258 .ey{font-size:12px;letter-spacing:.08em;color:#F2D29A}#ad258 .sc{margin:8px 0 12px;font-size:15.5px;line-height:1.75}#ad258 .row{display:flex;flex-wrap:wrap;gap:8px}"
    + "#ad258 .row button{border:1px solid rgba(232,194,126,.45);background:rgba(232,194,126,.1);color:#F2D29A;border-radius:9px;padding:8px 12px;font-size:13px}"
    + "#ad258 .wk{display:flex;gap:12px;align-items:center;margin-top:10px;background:none;border:0;color:inherit;text-align:left;padding:0;width:100%}#ad258 .wk .cv{flex:0 0 64px;height:86px;border-radius:8px;background:#221E29 center/cover}#ad258 .wk b{display:block;font-size:15px}#ad258 .wk small{display:block;font-size:12.5px;opacity:.7;margin-top:4px;line-height:1.5}";
  document.head.appendChild(st);
  window.AD258 = { open };
})();

/* ===== 2026-12-03 聊天输入区精简（in259）=====
   老板：「💬台词▾」下拉、「✱（动作）」「💭（心声）」两个按钮、两行「可以混着写」提示叠在一起，重复、占地方、难看。
   ⇒ 下拉菜单里本来就有 台词 / 动作 / 心声，两个按钮和两行提示都去掉；「可以混着写」的说明并进输入框的占位文字里。 */
(function () {
  "use strict";
  const zh = () => (typeof CL === "function" ? CL() === "zh" : true);
  const st = document.createElement("style");
  st.textContent = "#s-chat .composer .qchips,#s-chat .composer .mix224{display:none!important}";
  document.head.appendChild(st);
  function ph() {
    try {
      const ta = document.getElementById("cin"); if (!ta) return;
      const mode = (document.querySelector("#s-chat .im124 span") || {}).textContent || "";
      if (!/台词|臺詞|Line|Say/i.test(mode)) return;
      const p = ta.getAttribute("placeholder") || "";
      if (/混|\*/.test(p)) return;
      ta.setAttribute("placeholder", zh() ? "想说什么都行 · *动作*（心声）可以混着写" : "Say anything · mix *action* (thought)");
    } catch (_) {}
  }
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; ph(); }, 300); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["placeholder"] }); } catch (_) {}
  /* 老板：选「动作 / 心声」以前会把已经写好的整段都改成动作 / 心声，没法混着写。
     ⇒ 现在选哪个就在光标处插一对符号（动作 *  *、心声 （  ）、台词 「  」），光标放在中间接着写；选中了文字就把选中的那段包起来。
       已经写好的内容一个字不动，发出去时照旧按符号自动拆成几条。 */
  const PAIRS = { act: ["*", "*"], think: ["（", "）"], say: ["「", "」"] };
  window.addEventListener("click", e => {
    const x = e.target && e.target.closest && e.target.closest("#s-chat [data-input124]"); if (!x) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    document.querySelectorAll(".immenu124").forEach(m => { m.hidden = true; });
    document.querySelectorAll("[data-inputmenu124]").forEach(b => b.setAttribute("aria-expanded", "false"));
    try { if (typeof cmode !== "undefined" && cmode !== "dir") cmode = "say"; } catch (_) {}
    const ta = document.getElementById("cin"); if (!ta) return;
    const k = x.dataset.input124, pr = PAIRS[k] || PAIRS.say, v = ta.value || "";
    const s0 = ta.selectionStart == null ? v.length : ta.selectionStart, s1 = ta.selectionEnd == null ? v.length : ta.selectionEnd;
    if (k === "say" && !v.trim()) { ta.focus(); return; }
    const sel = v.slice(s0, s1);
    ta.value = v.slice(0, s0) + pr[0] + sel + pr[1] + v.slice(s1);
    const pos = s0 + pr[0].length + sel.length + (sel ? pr[1].length : 0);
    ta.focus(); try { ta.setSelectionRange(pos, pos); } catch (_) {}
    try { ta.dispatchEvent(new Event("input", { bubbles: true })); } catch (_) {}
  }, true);
})();

/* ===== 2026-12-03 创作页改版（cre261）=====
   老板：创作页很乱、要集中；分三个区，点进去是各自的创作页；游戏和模拟器合成一个区（模拟器也能做小游戏）；UI 也要更新。
   参考：Storvia「我的创作」只有一个大入口；手机桌面那种一格一格的图标。
   ⇒ 创作页最上面是三个大分区：📖 互动剧 / 🧬 角色 / 🎲 模拟器·游戏，点进去是那个分区的「创作台」——
     一屏图标格子（AI 引导、一句话、专业版、二创、模板、定制故事、模拟器、小游戏、世界书……），点哪个进哪个。
     原来散在页面上的入口卡片（创作中心、本周主题、定制故事、创作导览、游戏创作、世界书、模拟器工坊、更多玩法）都收进分区里，
     页面上只留三个分区 + 作者中心 + 我的作品。原来的功能一个都没删，只是换了入口。 */
(function () {
  "use strict";
  const zh = () => (typeof CL === "function" ? CL() === "zh" : true);
  const T = (a, b) => zh() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const crh = k => { const b = document.createElement("button"); b.setAttribute("data-crh", k); b.style.display = "none"; document.body.appendChild(b); b.click(); b.remove(); };
  const clickSel = sel => { const el = document.querySelector(sel); if (el) { el.click(); return true; } return false; };
  const draft = () => { try { return JSON.parse(localStorage.getItem("miru.creator.v2.project") || "null"); } catch (_) { return null; } };
  const ZONES = () => [
    { k: "story", ic: "📖", t: T("互动剧", "Stories"), d: T("写剧本 · 二创 · 定制故事", "Write · remix · custom"), bg: "linear-gradient(150deg,#5b2a4a,#24152b 70%)",
      tools: [
        ...(draft() && draft().title ? [["📝", T("继续草稿", "Continue"), () => crh("continue")]] : []),
        ["🧭", T("AI 引导", "AI guided"), () => crh("guide")], ["⚡", T("一句话", "One line"), () => crh("quick")], ["▦", T("灵感模板", "Templates"), () => crh("templates")],
        ["🛠", T("专业版", "Pro"), () => { try { if (typeof openStudioPro === "function") return openStudioPro(); } catch (_) {} crh("pro"); }], ["⑂", T("二创", "Remix"), () => crh("remix")],
        ["💭", T("定制故事", "My story"), () => clickSel(".cre172 .dr198card")], ["🏆", T("本周主题", "Weekly theme"), () => clickSel(".cre172 [data-cretopic]")],
        ["🗂", T("我的草稿", "Drafts"), () => crh("works")], ["🎨", T("美化工坊", "Style studio"), () => window.SK263 && SK263.studio()], ["🌐", T("一键翻译", "Translate"), () => window.TR264 && TR264.open()], ["📘", T("创作导览", "Guide"), () => clickSel(".cre172 [data-g225]")]] },
    { k: "char", ic: "🧬", t: T("角色", "Characters"), d: T("做角色卡 · 让别人来聊", "Make a character"), bg: "linear-gradient(150deg,#2a3f63,#151a2b 70%)",
      tools: [["🧬", T("做角色卡", "New character"), () => { if (window.CARD270 && CARD270.open) return CARD270.open(null); crh("char"); }], ["📥", T("导入酒馆卡", "Import card"), () => { if (!(window.CARD270 && CARD270.open)) return crh("char"); CARD270.open(null); setTimeout(() => { const b = document.querySelector("#c270 [data-c270imp]"); if (b) b.click(); }, 80); }], ["⚡", T("快速捏人", "Quick builder"), () => crh("char")], ["✨", T("AI 定制角色", "AI character"), () => { if (window.DREAM198 && DREAM198.openChar) return DREAM198.openChar(); crh("char"); }],
        ["🎭", T("我的角色卡", "My cards"), () => { close(); setTimeout(() => { if (window.MC291) MC291.open(); }, 60); }],
        ["📸", T("拍贴机", "Photo booth"), () => clickSel(".cre172 [data-booth]")], ["🎨", T("美化工坊", "Style studio"), () => window.SK263 && SK263.studio()], ["📘", T("创作导览", "Guide"), () => clickSel(".cre172 [data-g225]")]] },
    { k: "sim", ic: "🎲", t: T("模拟器 · 游戏", "Sims & games"), d: T("数值 · 事件 · 小游戏 · 世界书", "Stats · events · games · lore"), bg: "linear-gradient(150deg,#3d2a66,#17132a 70%)",
      tools: [["🎲", T("模拟器", "Simulator"), () => clickSel(".cre172 [data-ss240]")], ["🎮", T("小游戏", "Mini game"), () => clickSel(".cre172 [data-g249open]")],
        ["📖", T("世界书", "World books"), () => clickSel(".cre172 [data-lb256home]")], ["🌍", T("平行世界", "Group world"), () => clickSel('.cre172 [data-cre="group"]')],
        ["🎨", T("美化工坊", "Style studio"), () => window.SK263 && SK263.studio()], ["📘", T("创作导览", "Guide"), () => clickSel(".cre172 [data-g225]")]] }
  ];
  /* 2026-12-05 老板：电脑上点「二创」没反应 —— 格子以前按位置编号（第几个），「继续草稿」这一格有时有、有时没有，编号就错位，点「二创」实际执行的是别的格子。⇒ 改成按图标认格子。 */
  function tiles(z) { return z.tools.map((x, i) => '<button class="tl" data-cz261t="' + z.k + "|" + E(x[0]) + '"><span class="gl">' + x[0] + "</span><b>" + E(x[1]) + "</b></button>").join(""); }
  function render() {
    try {
      const host = document.querySelector(".cre172"); if (!host || host.querySelector(".cz261")) return;
      const d = document.createElement("div"); d.className = "cz261";
      d.innerHTML = '<div class="hi">' + T("今天想创作什么？", "What will you make today?") + "</div>"
        + '<div class="zs">' + ZONES().map(z => '<button class="z" data-cz261="' + z.k + '" style="background:' + z.bg + '"><span class="gl big">' + z.ic + "</span><b>" + E(z.t) + "</b><small>" + E(z.d) + "</small></button>").join("") + "</div>"
        + '<div class="hi">' + T("常用工具", "Shortcuts") + '</div><div class="qk">' + /* 2026-12-06 老板：下面的格子和上面三个大分区重复 ⇒ 去掉和分区本身重复的「模拟器 / 做角色卡」，二创、定制故事在「互动剧」里；只留 8 个常用工具，两行排满 */ [["story", "🧭"], ["story", "⚡"], ["story", "🛠"], ["story", "▦"], ["sim", "🎮"], ["sim", "📖"], ["char", "📸"], ["sim", "🌍"]].map(([zk, ic]) => { const z = ZONES().find(a => a.k === zk); const ii = z.tools.findIndex(t => t[0] === ic); const x = z.tools[ii]; return x ? '<button class="tl" data-cz261t="' + zk + "|" + E(x[0]) + '"><span class="gl">' + x[0] + "</span><b>" + E(x[1]) + "</b></button>" : ""; }).join("") + "</div>";
      host.insertBefore(d, host.firstChild);
    } catch (_) {}
  }
  function open(k) {
    const z = ZONES().find(a => a.k === k); if (!z) return;
    let d = document.getElementById("cz261p"); if (!d) { d = document.createElement("div"); d.id = "cz261p"; document.body.appendChild(d); }
    d.style.setProperty("--zbg", z.bg);
    d.innerHTML = '<div class="top"><button data-cz261x="1">‹</button><span class="gl sm">' + z.ic + "</span><b>" + E(z.t) + '</b></div><div class="sub">' + E(z.d) + '</div><div class="grid">' + tiles(z) + "</div>";
  }
  function close() { const d = document.getElementById("cz261p"); if (d) d.remove(); }
  window.addEventListener("click", e => {
    const t = e.target; if (!t.closest) return; let x;
    if ((x = t.closest("[data-cz261]"))) { e.preventDefault(); e.stopPropagation(); open(x.dataset.cz261); return; }
    if (t.closest("[data-cz261x]")) { e.preventDefault(); close(); return; }
    if ((x = t.closest("[data-cz261t]"))) {
      e.preventDefault(); e.stopPropagation();
      const [zk, i] = x.dataset.cz261t.split("|"); const z = ZONES().find(a => a.k === zk), it = z && (z.tools.find(tt => tt[0] === i) || (/^\d+$/.test(i) ? z.tools[+i] : null));
      if (!it) return; const inPage = !!t.closest("#cz261p");
      if (inPage && !/我的角色卡|My cards/.test(it[1])) close();
      setTimeout(() => { try { it[2](); } catch (_) {} }, inPage ? 60 : 0);
    }
  }, true);
  const st = document.createElement("style");
  st.textContent = ".cre172 .crhub,.cre172 [data-cretopic],.cre172 .dr198card,.cre172 .g225card,.cre172 .g249cre,.cre172 .ss240card,.cre172 .lab172,.cre172 .more172{display:none!important}"
    + ".cz261{display:flex;flex-direction:column;gap:14px;margin:2px 0 6px}.cz261 .hi{font-size:13px;opacity:.65;letter-spacing:.04em}"
    + ".cz261 .zs{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}"
    + ".cz261 .z{position:relative;overflow:hidden;min-height:150px;border-radius:20px;border:1px solid rgba(255,255,255,.12);padding:14px 10px 12px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;color:#F6F0F4;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.12)}"
    + ".cz261 .z::before{content:'';position:absolute;inset:-40% -20% auto;height:90%;background:radial-gradient(closest-side,rgba(255,255,255,.18),transparent);pointer-events:none}"
    + ".cz261 .z b{font-size:15px}.cz261 .z small{font-size:10.5px;opacity:.72;line-height:1.35}"
    + ".gl{display:grid;place-items:center;width:52px;height:52px;border-radius:16px;font-size:28px;line-height:1;background:linear-gradient(160deg,rgba(255,255,255,.28),rgba(255,255,255,.06));border:1px solid rgba(255,255,255,.25);box-shadow:inset 0 1px 1px rgba(255,255,255,.45),inset 0 -6px 12px rgba(0,0,0,.18),0 6px 14px rgba(0,0,0,.28);backdrop-filter:blur(6px)}"
    + ".gl.big{width:62px;height:62px;border-radius:20px;font-size:34px;margin-bottom:auto;margin-top:6px}.gl.sm{width:34px;height:34px;border-radius:11px;font-size:19px}"
    + ".cz261 .qk{display:grid;grid-template-columns:repeat(4,1fr);gap:14px 6px;padding:14px 8px;border-radius:20px;background:linear-gradient(160deg,rgba(255,255,255,.05),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.08)}"
    + ".tl{display:flex;flex-direction:column;align-items:center;gap:7px;background:none;border:0;color:inherit;padding:0;min-width:0}.tl b{font-size:12px;font-weight:500;opacity:.9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.tl:active .gl{transform:scale(.94)}"
    + "#cz261p{position:fixed;inset:0;z-index:8400;overflow:auto;color:#F6F0F4;background:var(--zbg),#120f18;padding-bottom:40px}"
    + "#cz261p::before{content:'';position:fixed;inset:0;background:radial-gradient(circle at 20% 10%,rgba(255,255,255,.08),transparent 40%),radial-gradient(circle at 90% 80%,rgba(255,255,255,.05),transparent 45%);pointer-events:none}"
    + "#cz261p .top{position:relative;display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px 6px}#cz261p .top button{background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.2);color:inherit;border-radius:999px;width:34px;height:34px}#cz261p .top b{font-size:18px}"
    + "#cz261p .sub{position:relative;padding:4px 18px 10px;font-size:13px;opacity:.72}"
    + "#cz261p .grid{position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:22px 8px;padding:18px 14px;margin:0 12px;border-radius:24px;background:rgba(10,8,16,.35);border:1px solid rgba(255,255,255,.1);backdrop-filter:blur(8px)}"
    + "#cz261p .gl{width:58px;height:58px;font-size:30px;border-radius:18px}";
  document.head.appendChild(st);
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; render(); }, 250); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
  window.CZ261 = { open, close };
})();

/* ===== 2026-12-04 作者中心单独成页（au262）=====
   老板：作者中心点了进不去；下面「已发布到社区 / 我的作品」和作者中心重复；之前的平行世界、拍贴机不见了。
   ⇒ 点作者中心打开一整页；创作页本身只留 作者中心卡 + 三个分区 + 图标格子（格子里补回 📸 拍贴机、🌍 平行世界、定制故事、灵感模板）。
   第二版（老板发了 Storvia / Rubii 的个人页做参考，「保留现在的元素」）：
   ⇒ 做成个人主页的样子：顶部渐变横幅 + 大头像 + 名字 + 等级徽章，下面一行数据（公开 / 仅自己可见 / 游玩），
     一排圆角按钮（💎 钱包 · 我的主页 · 我关注的 · 新建），（老板：现在没有会员，不放 MIRU+ 横条）
     再下面是标签页：已发布 / 我的作品 / 世界书 / 角色卡，内容就是原来那些卡片（编辑 / 专业版 / 打开都照旧）；右下角一个 ＋ 新建。 */
(function () {
  "use strict";
  const zh = () => (typeof CL === "function" ? CL() === "zh" : true);
  const T = (a, b) => zh() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const SEL = ".cre172>.sec,.cre172>.pub210,.cre172>div.card,.cre172>p.empty,.cre172>.au240card";
  let moved = [], tab = "pub", stats = null;
  const clickHidden = sel => { const el = document.querySelector(sel); if (el) el.click(); };
  async function loadStats() {
    try { const r = await capi("/works?mine=1"); const L = (r && r.ok && r.j && r.j.works) || []; stats = { pub: L.filter(x => x.status === "live").length, pri: L.filter(x => x.status === "private").length, plays: L.reduce((a, x) => a + (Number(x.plays) || 0), 0), likes: L.reduce((a, x) => a + (Number(x.likes) || 0), 0) }; paintStats(); } catch (_) {}
  }
  function paintStats() {
    const s = document.querySelector("#au262p .stats"); if (!s || !stats) return;
    s.innerHTML = [[stats.pub, T("公开", "Public")], [stats.pri, T("仅自己可见", "Private")], [stats.plays, T("游玩", "Plays")], [stats.likes, T("获赞", "Likes")]].map(([n, l]) => "<span><b>" + n + "</b> " + l + "</span>").join('<i>·</i>');
  }
  function show(k) {
    tab = k; const d = document.getElementById("au262p"); if (!d) return;
    d.querySelectorAll("[data-au262tab]").forEach(b => b.classList.toggle("on", b.dataset.au262tab === k));
    d.querySelectorAll(".pane").forEach(p => p.hidden = p.dataset.k !== k);
  }
  function open() {
    const host = document.querySelector(".cre172"); if (!host) return;
    let d = document.getElementById("au262p"); if (!d) { d = document.createElement("div"); d.id = "au262p"; document.body.appendChild(d); }
    const p = (typeof persona === "function" && persona()) || {}; const name = p.name || T("创作者", "Creator");
    const lvBtn = host.querySelector(".cre172>.sec button, .cre172>.sec .chip");
    d.innerHTML = '<div class="hero"><div class="bar"><button data-au262x="1">‹</button><span class="wal" data-au262w="1">💎 <b>' + (window.GX273 ? Math.round((S.keys || 0) * GX273 * 10) / 10 : (S.keys || 0)) + '</b><em>＋</em></span></div></div>'
      + '<div class="me"><div class="av">' + E(String(name).trim().charAt(0).toUpperCase() || "M") + '</div><div class="nm"><b>' + E(name) + '</b><span class="lv"></span></div><div class="sub">' + T("MIRU 创作者 · 作者中心", "MIRU creator · Creator Center") + "</div>"
      + '<div class="stats"><span>' + T("正在读取…", "Loading…") + "</span></div>"
      + '<div class="pills"><button data-au262w="1">💎 ' + T("钱包", "Wallet") + '</button><button data-au262go="me">👤 ' + T("我的主页", "My page") + '</button><button data-au262go="fl">⭐ ' + T("我关注的", "Following") + '</button><button data-fr265g="1">🖼 ' + T("头像框", "Frames") + '</button><button data-au262go="tr">🌐 ' + T("一键翻译", "Translate") + '</button><button data-au262go="new">✨ ' + T("新建", "Create") + "</button></div>"
      + "</div>"
      + '<div class="tabs">' + [["pub", T("已发布", "Published")], ["mine", T("我的作品", "My works")], ["lore", T("世界书", "World books")], ["char", T("角色卡", "Characters")]].map(([k, l]) => '<button data-au262tab="' + k + '">' + l + "</button>").join("") + "</div>"
      + '<div class="pane" data-k="pub"></div><div class="pane" data-k="mine"></div>'
      + '<div class="pane" data-k="lore"><button class="cta" data-au262go="lore"><span>📖</span><div><b>' + T("我的世界书", "My world books") + "</b><small>" + T("写设定、人物、玩法，导入任何故事；也能直接进入这个世界", "Settings, people, rules — import into any story") + "</small></div><em>›</em></button></div>"
      + '<div class="pane" data-k="char"><button class="cta" data-au262go="char"><span>🧬</span><div><b>' + T("做一张角色卡", "Make a character") + "</b><small>" + T("做好的角色在「我的」和发现页里", "Your characters show up in Me and Discover") + "</small></div><em>›</em></button><button class=\"cta\" data-au262go=\"booth\"><span>📸</span><div><b>" + T("拍贴机", "Photo booth") + "</b><small>" + T("和喜欢的角色拍四格大头贴", "Four-frame photos with a character") + '</small></div><em>›</em></button><button class="cta" data-au262go="style"><span>🎨</span><div><b>' + T("美化工坊", "Style studio") + "</b><small>" + T("自定输出格式和样式，边写边看效果", "Custom output format & CSS with live preview") + '</small></div><em>›</em></button></div>'
      + '<div class="pane-x"></div><button class="fab" data-au262go="new">＋</button>';
    moved = [...host.querySelectorAll(SEL)];
    if (lvBtn) d.querySelector(".lv").appendChild(lvBtn);
    const pub = d.querySelector('.pane[data-k="pub"]'), mine = d.querySelector('.pane[data-k="mine"]');
    moved.forEach(el => { if (el.classList.contains("pub210")) pub.appendChild(el); else if (el.matches("div.card,p.empty")) mine.appendChild(el); });
    if (!pub.children.length) pub.innerHTML = '<p class="none">📭 ' + T("还没有发布到社区的作品", "Nothing published yet") + "</p>";
    if (!mine.children.length) mine.innerHTML = '<p class="none">📝 ' + T("还没有作品，点右下角 ＋ 开始", "No works yet — tap ＋") + "</p>";
    show(pub.querySelector(".pub210") ? tab : "mine");
    paintStats(); loadStats();
  }
  function close() {
    const d = document.getElementById("au262p"); if (!d) return;
    const host = document.querySelector(".cre172");
    if (host && !host.querySelector(".cre172>.pub210,.cre172>.sec")) moved.forEach(el => host.appendChild(el));
    moved = []; d.remove();
    try { if (typeof renderCreate === "function" && document.querySelector(".cre172")) renderCreate(); } catch (_) {}
  }
  window.addEventListener("click", e => {
    const t = e.target; if (!t.closest) return; let x;
    if (t.closest(".cre172 .auth190")) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); open(); return; }
    if (t.closest("[data-au262x]")) { e.preventDefault(); close(); return; }
    if ((x = t.closest("[data-au262tab]"))) { e.preventDefault(); show(x.dataset.au262tab); return; }
    if (t.closest("[data-au262w]")) { e.preventDefault(); e.stopPropagation(); try { paySheet(); } catch (_) {} return; }
    if ((x = t.closest("[data-au262go]"))) {
      e.preventDefault(); e.stopPropagation(); const k = x.dataset.au262go; close();
      setTimeout(() => {
        if (k === "me") clickHidden("[data-au240me]"); else if (k === "fl") clickHidden("[data-au240fl]");
        else if (k === "lore") clickHidden(".cre172 [data-lb256home]"); else if (k === "booth") clickHidden(".cre172 [data-booth]");
        else if (k === "char") { const b = document.createElement("button"); b.setAttribute("data-crh", "char"); b.style.display = "none"; document.body.appendChild(b); b.click(); b.remove(); }
        else if (k === "new") { try { window.CZ261 && CZ261.open("story"); } catch (_) {} }
        else if (k === "style") { try { window.SK263 && SK263.studio(); } catch (_) {} }
        else if (k === "tr") { try { window.TR264 && TR264.open(); } catch (_) {} }
      }, 80);
      return;
    }
    /* 在作者中心里点了会跳走的按钮（编辑 / 专业版 / 打开），先把这页收起来；弹出的是小卡片就留着 */
    if (t.closest("#au262p .pane") && t.closest("button,a,[role=button]")) setTimeout(() => { if (!document.querySelector(".sheet")) close(); }, 350);
  }, true);
  const st = document.createElement("style");
  st.textContent = SEL + "{display:none!important}"
    + "#au262p{position:fixed;inset:0;z-index:8300;overflow:auto;background:#0b0a10;color:#F1ECF3;padding-bottom:110px}"
    + "#au262p .hero{height:170px;background:radial-gradient(120% 90% at 20% 0%,rgba(158,123,255,.55),transparent 60%),radial-gradient(90% 80% at 90% 10%,rgba(255,140,180,.35),transparent 60%),linear-gradient(180deg,#2a2240,#0b0a10);position:relative}"
    + "#au262p .bar{display:flex;align-items:center;justify-content:space-between;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px 0}"
    + "#au262p .bar button{width:38px;height:38px;border-radius:999px;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.3);color:inherit;font-size:18px}"
    + "#au262p .wal{display:flex;align-items:center;gap:6px;padding:6px 6px 6px 12px;border-radius:999px;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.18);font-size:14px;cursor:pointer}#au262p .wal em{font-style:normal;display:grid;place-items:center;width:24px;height:24px;border-radius:999px;background:#9e7bff;color:#fff}"
    + "#au262p .me{padding:0 20px;margin-top:-52px;position:relative}"
    + "#au262p .av{width:92px;height:92px;border-radius:999px;display:grid;place-items:center;font-size:38px;font-weight:800;color:#fff;background:linear-gradient(140deg,#b79cff,#ff8fb8);border:4px solid #0b0a10;box-shadow:0 8px 24px rgba(0,0,0,.45)}"
    + "#au262p .nm{display:flex;align-items:center;gap:10px;margin-top:12px;flex-wrap:wrap}#au262p .nm>b{font-size:24px;letter-spacing:.01em}#au262p .lv button,#au262p .lv .chip{font-size:12.5px!important;padding:4px 10px!important;margin:0!important}"
    + "#au262p .sub{font-size:13px;opacity:.55;margin-top:4px}"
    + "#au262p .stats{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:14px;font-size:13.5px;opacity:.85}#au262p .stats b{font-size:16px;margin-right:2px}#au262p .stats i{opacity:.35;font-style:normal}"
    + "#au262p .pills{display:flex;gap:8px;margin-top:16px;overflow-x:auto;scrollbar-width:none}#au262p .pills button{flex:none;padding:10px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);color:inherit;font-size:14px;font-weight:600}#au262p .pills button:first-child{background:rgba(158,123,255,.25);border-color:rgba(158,123,255,.6)}"
    + "#au262p .plus{display:flex;align-items:center;gap:10px;width:100%;margin-top:16px;padding:14px 16px;border-radius:16px;border:0;background:linear-gradient(90deg,#f6dfae,#fbf0dc);color:#1b1408;text-align:left}#au262p .plus span{font-size:22px}#au262p .plus b{font-size:16px}#au262p .plus small{flex:1;font-size:12.5px;opacity:.7}#au262p .plus em{font-style:normal;font-size:20px;opacity:.6}"
    + "#au262p .tabs{position:sticky;top:0;z-index:3;display:flex;gap:22px;padding:18px 20px 0;margin-top:8px;background:linear-gradient(180deg,#0b0a10 85%,transparent);border-bottom:1px solid rgba(255,255,255,.06)}"
    + "#au262p .tabs button{background:none;border:0;color:inherit;opacity:.5;font-size:16px;font-weight:700;padding:0 0 10px;position:relative}#au262p .tabs button.on{opacity:1}#au262p .tabs button.on::after{content:'';position:absolute;left:20%;right:20%;bottom:0;height:3px;border-radius:3px;background:#9e7bff}"
    + "#au262p .pane{display:flex;flex-direction:column;gap:12px;padding:14px 16px}#au262p .pane[hidden]{display:none}#au262p .pane>*{margin:0!important}#au262p .pane>.pub210{display:flex!important}#au262p .pane>div.card,#au262p .pane>p.empty{display:block!important}"
    + "#au262p .none{text-align:center;opacity:.5;padding:50px 0;font-size:14px}"
    + "#au262p .cta{display:flex;align-items:center;gap:12px;width:100%;padding:16px;border-radius:16px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);color:inherit;text-align:left}#au262p .cta span{font-size:26px}#au262p .cta b{display:block;font-size:15px}#au262p .cta small{display:block;font-size:12px;opacity:.6;margin-top:3px}#au262p .cta em{margin-left:auto;font-style:normal;opacity:.5}"
    + "#au262p .fab{position:fixed;right:20px;bottom:calc(env(safe-area-inset-bottom,0px) + 26px);width:60px;height:60px;border-radius:999px;border:0;background:linear-gradient(140deg,#8b5cff,#ff7fb0);color:#fff;font-size:30px;box-shadow:0 10px 30px rgba(139,92,255,.5)}"
    + "body:has(.sheet) #au262p{z-index:80}";
  document.head.appendChild(st);
  window.AU262 = { open, close };
})();

/* ===== 2026-12-04 篇幅 · 视角 · 美化工坊（sk263）=====
   老板 / 李逵：每一轮写得有点短；单聊和互动剧没有「篇幅」「叙事视角」可选；
   以往文游的创作板块可以自己定输出格式（旁白、台词、选项、状态栏这类标签）再配一份美化样式，边写边看效果 —— 我们做不到。
   ⇒ 1) 聊天顶栏加「Aa」：篇幅（简短 / 适中 / 长篇）+ 叙事视角（第二人称「你」/ 角色第一人称「我」/ 第三人称），单聊、互动剧、模拟器都生效。
        「长篇」= 一次写一大段，旁白、动作、台词穿插（沿用回复长度 miru_len190，「…」菜单里的设置是同一个）。
     2) 🎨 美化工坊（创作页图标格子 + 作者中心）：选一部自己的作品，写
        · 输出格式：告诉 AI 每轮要带哪些标签，例如 <status>时间｜地点｜好感</status>、<options>…</options>；
        · 全局 CSS：.narration 旁白 / .bubble 台词 / .name 名字 / .action 动作 / .player 玩家 / .options 选项 / .t-标签名 自定义标签；
        · 示例回复：贴一段，右边（手机在下面）实时显示美化后的效果，改一个字马上变。
        保存后：这部作品聊天时 AI 按格式带标签，标签渲染成卡片，整套样式套在聊天上；发布到社区时样式跟作品一起走（存在作品里）。
        CSS 只作用在聊天区域里，不会弄坏别的页面。 */
(function () {
  "use strict";
  const zh = () => (typeof CL === "function" ? CL() === "zh" : true);
  const T = (a, b) => zh() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const LK = "miru_len190", PK = "miru_pov263";
  const get = (k, d) => { try { return localStorage.getItem(k) || d; } catch (_) { return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} };
  const thW = th => { try { const id = th && (th.wid || String(th.id || "").split(":")[1]); return id && typeof wd === "function" ? wd(id) : null; } catch (_) { return null; } };
  const curTh = () => { try { return S.threads[curT]; } catch (_) { return null; } };
  const skinOf = th => { const w = thW(th); const s = w && w.skin263; return s && s.on ? s : null; };

  /* ---------- 1) 提示词：视角 + 篇幅（没有 beats 结构的提示词也管）+ 作者输出格式 ---------- */
  let CUR = null, N = 0;
  if (typeof reply === "function") { const R0 = reply; reply = async function (th) { CUR = th; N = 0; try { return await R0.apply(this, arguments); } finally { if (CUR === th) CUR = null; } }; }
  const POV = {
    "1": "NARRATION POINT OF VIEW: write the narration in FIRST PERSON from the speaking character's own perspective (\"I\" / 我), as his inner voice; address the player as \"you\" only in dialogue.",
    "3": "NARRATION POINT OF VIEW: write the narration in THIRD PERSON. Refer to the player by their name (or she/he), never \"you\" in narration; dialogue unchanged."
  };
  if (typeof ask === "function") {
    const A0 = ask;
    ask = function (prompt, opts) {
      try {
        if (CUR && typeof prompt === "string" && N++ === 0 && prompt.length > 400) {
          const add = [];
          const pv = get(PK, "2"); if (POV[pv]) add.push(POV[pv]);
          const ln = get(LK, "mid");
          if (!/beats: \d+ to \d+ items|"beats"\s*:/.test(prompt)) {
            if (ln === "long") add.push("LENGTH: this turn should be LONG and immersive — about 5 to 9 short paragraphs (roughly 350–600 Chinese characters or 250–400 English words), weaving narration, small physical actions and the characters' lines together like a novel passage. Never act or speak for the player.");
            if (ln === "short") add.push("LENGTH: keep this turn short — two to four brief lines.");
          }
          const sk = skinOf(CUR);
          if (sk && String(sk.fmt || "").trim()) add.push("AUTHOR OUTPUT FORMAT (the story's author asks for this; follow it exactly, putting the tags inside your normal text fields, never as separate JSON keys; keep tags in <tag>…</tag> form):\n" + String(sk.fmt).slice(0, 2500));
          if (add.length) { prompt = prompt + "\n\n" + add.join("\n\n"); if (ln === "long") { opts = Object.assign({}, opts || {}); opts.maxTokens = Math.max(Number(opts.maxTokens) || 0, 2600); } }
        }
      } catch (_) {}
      return A0.call(this, prompt, opts);
    };
  }

  /* ---------- 2) 标签渲染：<status>…</status> → 卡片（显示时处理，存档里原样保留） ---------- */
  const TAG = /<([a-z][a-z0-9_-]{0,20})((?:\s+[a-z_-]+="[^"<>]{0,60}")*)\s*>([\s\S]*?)<\/\1\s*>/gi;
  function tagHTML(name, attrs, body) {
    const nm = name.toLowerCase(); const an = (attrs.match(/name="([^"]*)"/i) || [])[1] || "";
    let inner;
    if (nm === "options" || nm === "choices") {
      const items = []; body.replace(/<(option|choice)[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, x) => { items.push(x.trim()); return ""; });
      const list = items.length ? items : body.split(/\n+/).map(x => x.replace(/^\s*(\d+[.、)]|[-•·])\s*/, "").trim()).filter(Boolean);
      inner = list.map(x => '<button class="option t-option" data-sk263o="' + E(x.replace(/<[^>]+>/g, "")) + '">' + E(x.replace(/<[^>]+>/g, "")) + "</button>").join("");
    } else {
      inner = E(body.replace(/<[^>]+>/g, "").trim()).replace(/\n/g, "<br>").replace(/[｜|]/g, '<i class="sep">｜</i>');
    }
    const cls = { narration: "narration", bubble: "bubble", options: "options", choices: "options", status: "status" }[nm] || "";
    return '<div class="sk263 t-' + E(nm) + (cls ? " " + cls : "") + '"' + (an ? ' data-name="' + E(an) + '"' : "") + ">" + (an && nm === "bubble" ? '<span class="name">' + E(an) + "</span>" : "") + inner + "</div>";
  }
  function split(txt) { const blocks = []; const rest = String(txt || "").replace(TAG, (m, n, a, b) => { blocks.push(tagHTML(n, a || "", b)); return " "; }).replace(/[ \t]{2,}/g, " ").trim(); return { rest, blocks }; }
  if (typeof msgHTML === "function") {
    const M0 = msgHTML;
    msgHTML = function (m, i, th) {
      try {
        if (m && m.who !== "me" && typeof m.txt === "string" && m.txt.indexOf("</") > 0 && TAG.test(m.txt)) {
          TAG.lastIndex = 0; const { rest, blocks } = split(m.txt);
          const base = rest ? M0.call(this, Object.assign({}, m, { txt: rest }), i, th) : "";
          return base + '<div class="m-sk263" data-mi="' + i + '">' + blocks.join("") + "</div>";
        }
        TAG.lastIndex = 0;
      } catch (_) {}
      return M0.apply(this, arguments);
    };
  }
  window.addEventListener("click", e => {
    const o = e.target.closest && e.target.closest("[data-sk263o]"); if (!o || o.closest("#sk263p")) return;
    const ta = document.getElementById("cin"); if (ta) { ta.value = o.dataset.sk263o; ta.dispatchEvent(new Event("input", { bubbles: true })); ta.focus(); }
  }, true);

  /* ---------- 3) 把作者 CSS 套到聊天上（只作用在 #s-chat 里） ---------- */
  function scope(css, pre) {
    let out = "", i = 0; css = String(css || "").replace(/\/\*[\s\S]*?\*\//g, "");
    while (i < css.length) {
      const open = css.indexOf("{", i); if (open < 0) break;
      const head = css.slice(i, open).trim();
      let d = 1, j = open + 1; while (j < css.length && d) { if (css[j] === "{") d++; else if (css[j] === "}") d--; j++; }
      const body = css.slice(open + 1, j - 1);
      if (/^@(media|supports)/i.test(head)) out += head + "{" + scope(body, pre) + "}";
      else if (/^@/.test(head)) out += head + "{" + body + "}";
      else if (head) out += head.split(",").map(s => s.trim()).filter(Boolean).map(s => /^(body|html|:root)\b/.test(s) ? pre : pre + " " + s).join(",") + "{" + body + "}";
      i = j;
    }
    return out;
  }
  const ROLE = [["#msgs > .m-narr", "narration"], ["#msgs > .m-act", "action"], ["#msgs > .m-react", "reaction"], ["#msgs > .m-row.me", "player"], ["#msgs > .m-row:not(.me)", "bubble-row"], ["#msgs > .m-row:not(.me) .bubble", "bubble"], ["#msgs .m-who", "name"], ["#msgs .bubn", "name"], ["#msgs > .s229c", "options"]];
  let skStyle = null, lastCss = null;
  window.__sk263apply = () => { try { applyChat(); const th = curTh(), sk = th && skinOf(th); return sk ? (sk.cssWy ? 2 : 1) : 0; } catch (_) { return 0; } };
  function applyChat() {
    try {
      const th = document.querySelector("#s-chat.on, #s-chat:not([hidden])") ? curTh() : null; const sk = th && skinOf(th);
      /* card279 · 李逵：作者的美化和平台的「📜 文游模式」叠在一起，两套样式混着出 ⇒ 有作者美化的作品，样式完全交给作者：
         💬 气泡 = 作者的「样式 CSS」，📜 文游 = 作者的「文游模式样式」（没写就继续用气泡那套），平台自己的文游长卷样式不再叠上去。 */
      let wy = false; try { wy = localStorage.getItem("miru_wy262b") === "1"; } catch (_) {}
      document.body.classList.toggle("sk263", !!sk);
      if (sk) document.body.classList.remove("wy262"); else document.body.classList.toggle("wy262", wy);
      document.body.classList.toggle("sk263wy", !!(sk && wy && sk.cssWy));
      const css = sk ? scope(wy && sk.cssWy ? sk.cssWy : sk.css, "body.sk263 #s-chat") : "";
      if (css !== lastCss) { if (!skStyle) { skStyle = document.createElement("style"); skStyle.id = "sk263css"; document.head.appendChild(skStyle); } skStyle.textContent = css; lastCss = css; }
      if (sk) ROLE.forEach(([q, c]) => document.querySelectorAll("#s-chat " + q + ":not(." + c + ")").forEach(el => el.classList.add(c)));
    } catch (_) {}
  }

  /* ---------- 4) 顶栏「Aa」：篇幅 + 视角 ---------- */
  function hdrBtn() {
    try {
      const head = document.querySelector("#s-chat .chead"); if (!head || head.querySelector(".sk263b")) return;
      const row = head.querySelector(".row") || head, last = row.lastElementChild;
      const b = document.createElement("button"); b.className = "sk263b"; b.setAttribute("data-sk263set", "1"); b.textContent = "Aa"; b.title = T("篇幅与视角", "Length & POV");
      if (last && row !== head) row.insertBefore(b, last); else row.appendChild(b);
    } catch (_) {}
  }
  function setHTML(withTitle) {
    const L = get(LK, "mid"), P = get(PK, "2");
    const seg = (k, cur, opts) => '<div class="seg">' + opts.map(([v, l, s]) => '<button data-sk263k="' + k + '" data-v="' + v + '" class="' + (cur === v ? "on" : "") + '"><b>' + l + "</b><small>" + s + "</small></button>").join("") + "</div>";
    const th = curTh(), w = thW(th), mine = w && !w.community && !w.official;
    return '<div class="sk263s">' + (withTitle ? "<h3>" + T("篇幅与视角", "Length & point of view") + "</h3>" : "")
      + '<div class="lb">' + T("每轮篇幅", "Length per turn") + "</div>" + seg("len", L, [["short", T("简短", "Short"), T("两三句，来回快", "Quick back-and-forth")], ["mid", T("适中", "Balanced"), T("日常短、剧情长（推荐）", "Adapts to the moment")], ["long", T("长篇", "Long"), T("一次一大段，像小说", "A full passage each turn")]])
      + '<div class="lb">' + T("叙事视角", "Point of view") + "</div>" + seg("pov", P, [["2", T("第二人称", "Second"), T("旁白叫你「你」", "Narration says “you”")], ["1", T("角色第一人称", "Character's “I”"), T("从他的视角写", "His inner voice")], ["3", T("第三人称", "Third"), T("像小说旁观", "Like a novel")]])
      + (mine ? '<button class="go" data-sk263open="' + E(w.id || "") + '">🎨 ' + T("给这部作品做美化 / 输出格式", "Style this story / output format") + "</button>" : "") + "</div>";
  }
  /* 顶栏按钮会被收进「…」菜单（hdr180），所以篇幅 / 视角直接放进「…」菜单最上面 */
  if (window.SHEET && typeof SHEET.add === "function") SHEET.add("menu", "sk263", "top", () => setHTML(false));
  function setSheet() {
    const L = get(LK, "mid"), P = get(PK, "2");
    const seg = (k, cur, opts) => '<div class="seg">' + opts.map(([v, l, s]) => '<button data-sk263k="' + k + '" data-v="' + v + '" class="' + (cur === v ? "on" : "") + '"><b>' + l + "</b><small>" + s + "</small></button>").join("") + "</div>";
    const th = curTh(), w = thW(th), mine = w && !w.community && !w.official;
    sheet('<div class="sk263s"><h3>' + T("篇幅与视角", "Length & point of view") + "</h3>"
      + '<div class="lb">' + T("每轮篇幅", "Length per turn") + "</div>" + seg("len", L, [["short", T("简短", "Short"), T("两三句，来回快", "Quick back-and-forth")], ["mid", T("适中", "Balanced"), T("日常短、剧情长（推荐）", "Adapts to the moment")], ["long", T("长篇", "Long"), T("一次一大段，像小说", "A full passage each turn")]])
      + '<div class="lb">' + T("叙事视角", "Point of view") + "</div>" + seg("pov", P, [["2", T("第二人称", "Second"), T("旁白叫你「你」", "Narration says “you”")], ["1", T("角色第一人称", "Character's “I”"), T("从他的视角写", "His inner voice")], ["3", T("第三人称", "Third"), T("像小说旁观", "Like a novel")]])
      + '<p class="ft">' + T("对所有单聊、互动剧和模拟器生效，从下一轮开始。", "Applies to every chat, story and simulator from the next turn.") + "</p>"
      + (mine ? '<button class="go" data-sk263open="' + E(w.id || "") + '">🎨 ' + T("给这部作品做美化 / 输出格式", "Style this story / output format") + "</button>" : "") + "</div>");
  }
  window.addEventListener("click", e => {
    const t = e.target; if (!t.closest) return; let x;
    if (t.closest("[data-sk263set]")) { e.preventDefault(); e.stopPropagation(); setSheet(); return; }
    if ((x = t.closest("[data-sk263k]"))) { e.preventDefault(); set(x.dataset.sk263k === "len" ? LK : PK, x.dataset.v); x.parentNode.querySelectorAll("button").forEach(b => b.classList.toggle("on", b === x)); return; }
    if ((x = t.closest("[data-sk263open]"))) { e.preventDefault(); e.stopPropagation(); try { closeSheet(); } catch (_) {} studio(x.dataset.sk263open || null); return; }
  }, true);

  /* ---------- 5) 美化工坊 ---------- */
  const SAMPLE_FMT = "每一轮按这个结构输出（标签必须成对）：\n<narration>场景与动作描写，2~4 句</narration>\n<bubble name=\"角色名\">角色说的话</bubble>（每个说话的人一个）\n<status>时间｜地点｜好感度 数字</status>\n<options><option>选项一</option><option>选项二</option><option>选项三</option></options>";
  const SAMPLE_CSS = ".narration{color:#e9e2ec;font-style:italic;line-height:1.9}\n.bubble{background:rgba(158,123,255,.18);border:1px solid rgba(158,123,255,.45);border-radius:16px;padding:10px 14px}\n.name{color:#ffb86b;font-weight:700;font-size:12px;display:block}\n.t-status{display:flex;gap:8px;justify-content:center;font-size:12px;color:#ffd9a0;background:rgba(0,0,0,.45);border-radius:999px;padding:6px 12px;margin:8px auto;width:fit-content}\n.options{display:flex;flex-direction:column;gap:8px}\n.option{border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.06);color:#fff;border-radius:12px;padding:10px;text-align:left}";
  const SAMPLE_TXT = "旁白：雨下得很大，他在门口站了很久才敲门。\nKael：「我不是来要回心脏的。」\n*他把湿透的斗篷放在门边，没有往里走一步。*\n你：「那你来做什么？」\n<status>深夜｜你的小屋｜好感 12</status>\n<options><option>让他进来</option><option>隔着门问清楚</option><option>关上门</option></options>";
  const BASE = ":host{all:initial;display:block;font:15px/1.8 system-ui,-apple-system,'PingFang SC',sans-serif;color:#F1ECF3}*{box-sizing:border-box}.chat{display:flex;flex-direction:column;gap:10px;padding:14px;min-height:100%;background:radial-gradient(120% 80% at 30% 0%,#3a2d55,#120f18 70%)}.narration,.action{padding:2px 4px}.action{font-style:italic;opacity:.85}.bubble-row{display:flex;flex-direction:column;align-items:flex-start;gap:2px}.bubble{background:rgba(255,255,255,.08);border-radius:14px;padding:8px 12px;max-width:88%}.name{font-size:11.5px;opacity:.7}.player{align-self:flex-end;background:linear-gradient(140deg,#8b5cff,#ff7fb0);color:#fff;border-radius:14px;padding:8px 12px;max-width:80%}.sk263{margin:4px 0}.options{display:flex;flex-direction:column;gap:6px}.option{font:inherit;color:inherit;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.18);border-radius:10px;padding:8px 10px;text-align:left}";
  function sampleHTML(txt) {
    const ph = []; let s = String(txt || "").replace(TAG, (m, n, a, b) => { ph.push(tagHTML(n, a || "", b)); return "\n\u0000" + (ph.length - 1) + "\u0000\n"; });
    return s.split(/\n+/).map(l => l.trim()).filter(Boolean).map(l => {
      let m;
      if ((m = l.match(/^\u0000(\d+)\u0000$/))) return ph[+m[1]];
      if ((m = l.match(/^(旁白|Narration|narration)[:：]\s*(.+)$/))) return '<div class="narration">' + E(m[2]) + "</div>";
      if ((m = l.match(/^\*(.+)\*$/))) return '<div class="action">' + E(m[1]) + "</div>";
      if ((m = l.match(/^(你|You|我)[:：]\s*(.+)$/))) return '<div class="player">' + E(m[2].replace(/^[「“"]|[」”"]$/g, "")) + "</div>";
      if ((m = l.match(/^([^:：\s]{1,16})[:：]\s*(.+)$/))) return '<div class="bubble-row"><span class="name">' + E(m[1]) + '</span><div class="bubble">' + E(m[2]) + "</div></div>";
      return '<div class="narration">' + E(l) + "</div>";
    }).join("");
  }
  function myWorlds() { try { const W = (S.mine && S.mine.worlds) || {}; return Object.keys(W).map(id => Object.assign({ _id: id }, W[id])).filter(w => w && !w.official && !w.community); } catch (_) { return []; } } /* 只列自己做的（装来玩的社区 / 官方作品不算） */
  function studio(wid) {
    const L = myWorlds(); if (!L.length) { try { toast(T("先做一部自己的作品，再来给它做美化", "Make a story first")); } catch (_) {} return; }
    const w0 = (wid && L.find(w => w._id === wid || w.id === wid)) || L[0];
    let d = document.getElementById("sk263p"); if (!d) { d = document.createElement("div"); d.id = "sk263p"; document.body.appendChild(d); }
    d.innerHTML = '<div class="top"><button data-sk263x="1">‹</button><b>🎨 ' + T("美化工坊", "Style studio") + '</b><button class="sk263sv" data-sk263save="1">' + T("保存", "Save") + "</button></div>"
      + '<div class="wrap"><div class="meta"><select data-sk263w>' + L.map(w => '<option value="' + E(w._id) + '"' + (w === w0 ? " selected" : "") + ">" + E((typeof Lz === "function" ? Lz(w.title) : w.title) || w._id) + "</option>").join("") + '</select><label class="sw"><input type="checkbox" data-sk263on><i></i><span>' + T("聊天里启用", "Use in chat") + "</span></label></div>"
      + '<div class="pv"><div class="pvh"><span>👁 ' + T("实时预览", "Live preview") + '</span><button data-sk263tpl="1">✨ ' + T("套用示例模板", "Use example") + '</button></div><div class="host"></div></div>'
      + '<div class="tabs"><button data-sk263tab="f" class="on">' + T("输出格式", "Format") + '</button><button data-sk263tab="c">' + T("样式 CSS", "CSS") + '</button><button data-sk263tab="t">' + T("示例回复", "Sample") + "</button></div>"
      + '<div class="pane" data-p="f"><p class="hint">' + T("告诉 AI 每一轮要带哪些标签，标签会在聊天里变成卡片。", "Tags the AI adds each turn; they render as cards in chat.") + '</p><textarea data-sk263f rows="6" placeholder="' + E(T("例：每轮最后带上 <status>时间｜地点｜好感</status>，再给 3 个选项 <options><option>…</option></options>。点下面「套用示例模板」看完整写法", "e.g. end each turn with <status>time | place | affection</status> and 3 <options>. Tap “Use example template” below")) + '"></textarea></div>'
      + '<div class="pane" data-p="c" hidden><p class="hint">' + T("可用的类名：", "Classes: ") + '<code>.narration .bubble .name .action .player .options .option .t-标签名</code><button data-sk263clr="1">' + T("清空", "Clear") + '</button></p><textarea data-sk263c rows="9" spellcheck="false" placeholder=".bubble{ background:#2a1f3d; border-radius:16px }\n.name{ color:#ffb86b }\n.t-status{ text-align:center }"></textarea><p class="hint">' + T("📜 文游模式样式（选填）：玩家在顶栏切到「📜 文游」时用这一套；不写就一直用上面这套。", "📜 Novel-mode CSS (optional): used when the player switches to novel mode.") + '</p><textarea data-sk263cw rows="6" spellcheck="false" placeholder=".narration{ font-size:16px; line-height:2 }\n.bubble{ background:none; border:0; padding:0 }"></textarea></div>'
      + '<div class="pane" data-p="t" hidden><p class="hint">' + T("贴一段回复：「旁白：」「名字：」「*动作*」「你：」和标签都能识别。", "Paste a reply: Narration:, Name:, *action*, You: and tags.") + '</p><textarea data-sk263t rows="8"></textarea></div></div>';
    const host = d.querySelector(".host"); const sh = host.attachShadow({ mode: "open" });
    const fill = w => { const s = w.skin263 || {}; d.querySelector("[data-sk263on]").checked = s.on !== false && !!(s.css || s.fmt); d.querySelector("[data-sk263f]").value = s.fmt || ""; d.querySelector("[data-sk263c]").value = s.css || ""; { const cw = d.querySelector("[data-sk263cw]"); if (cw) cw.value = s.cssWy || ""; } d.querySelector("[data-sk263t]").value = s.sample || SAMPLE_TXT; render(); };
    const render = () => { const css = d.querySelector("[data-sk263c]").value, txt = d.querySelector("[data-sk263t]").value; sh.innerHTML = "<style>" + BASE + "\n" + css.replace(/<\/style/gi, "") + '</style><div class="chat">' + sampleHTML(txt) + "</div>"; };
    let tm = 0; d.addEventListener("input", e => { if (e.target.matches("[data-sk263c],[data-sk263t]")) { clearTimeout(tm); tm = setTimeout(render, 120); } });
    d.addEventListener("change", e => { if (e.target.matches("[data-sk263w]")) { const w = L.find(x => x._id === e.target.value); if (w) fill(w); } });
    d._cur = () => L.find(x => x._id === d.querySelector("[data-sk263w]").value);
    d._fill = fill; d._render = render;
    fill(w0);
  }
  window.addEventListener("click", e => {
    const t = e.target; if (!t.closest || !t.closest("#sk263p")) return; const d = document.getElementById("sk263p");
    if (t.closest("[data-sk263x]")) { d.remove(); return; }
    { const tb = t.closest("[data-sk263tab]"); if (tb) { const k = tb.dataset.sk263tab; d.querySelectorAll("[data-sk263tab]").forEach(b => b.classList.toggle("on", b === tb)); d.querySelectorAll(".pane").forEach(p => p.hidden = p.dataset.p !== k); return; } }
    if (t.closest("[data-sk263tpl]")) { d.querySelector("[data-sk263f]").value = SAMPLE_FMT; d.querySelector("[data-sk263c]").value = SAMPLE_CSS; d.querySelector("[data-sk263t]").value = SAMPLE_TXT; d.querySelector("[data-sk263on]").checked = true; d._render(); return; }
    if (t.closest("[data-sk263clr]")) { d.querySelector("[data-sk263c]").value = ""; d._render(); return; }
    if (t.closest("[data-sk263save]")) {
      const w = d._cur(); if (!w) return; const real = S.mine.worlds[w._id]; if (!real) return;
      const css = d.querySelector("[data-sk263c]").value.slice(0, 20000), fmt = d.querySelector("[data-sk263f]").value.slice(0, 2500), sample = d.querySelector("[data-sk263t]").value.slice(0, 4000);
      real.skin263 = { on: d.querySelector("[data-sk263on]").checked, css, cssWy: ((d.querySelector("[data-sk263cw]") || {}).value || "").slice(0, 20000), fmt, sample, at: Date.now() };
      try { save(); } catch (_) {}
      try { toast(T("已保存。在这部作品的聊天里就能看到；发布或重新发布到社区后，别人玩也是这套样式", "Saved — applies in this story's chat and travels with it when published")); } catch (_) {}
      lastCss = null; applyChat();
      /* card276 · 李逵：点保存没反应（提示被工坊挡住）⇒ 按钮上直接显示已保存并关掉工坊；私密发布过的角色卡顺手同步到发布版本 */
      try { const b = d.querySelector("[data-sk263save]"); if (b) b.textContent = T("✓ 已保存", "✓ Saved"); setTimeout(() => { try { d.remove(); } catch (_) {} try { applyChat(); } catch (_) {} }, 700); } catch (_) {}
      try { const M = (S.mine && S.mine.chars) || {}; const cid = Object.keys(M).find(k => M[k] && M[k].w === w._id && M[k].c251cloud && M[k].c251st === "private"); if (cid && window.CARD251 && CARD251.publishChar) CARD251.publishChar(cid, true); } catch (_) {}
    }
  }, true);

  const st = document.createElement("style");
  st.textContent = ".sk263b{background:none;border:1px solid rgba(255,255,255,.22);color:inherit;border-radius:999px;padding:2px 9px;font-size:13px;font-weight:700;margin-left:6px;flex:none}"
    + ".sk263s h3{margin:2px 0 10px;font-size:17px}.sk263s .lb{font-size:12.5px;opacity:.65;margin:12px 2px 6px}.sk263s .seg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}"
    + ".sk263s .seg button{display:flex;flex-direction:column;gap:3px;padding:10px 6px;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:inherit;text-align:center}.sk263s .seg button b{font-size:14px}.sk263s .seg button small{font-size:11px;opacity:.6;line-height:1.35}"
    + ".sk263s .seg button.on{border-color:#e8b98a;background:rgba(232,185,138,.14)}.sk263s .ft{font-size:12px;opacity:.55;margin:12px 2px 4px}.sk263s .go{width:100%;margin-top:8px;padding:12px;border-radius:14px;border:1px solid rgba(158,123,255,.5);background:rgba(158,123,255,.16);color:inherit;font-weight:700}"
    + ".m-sk263{display:flex;flex-direction:column;gap:6px;margin:4px 12px 8px}.m-sk263 .sk263{border-radius:14px}"
    + ".m-sk263 .t-status{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;font-size:12.5px;padding:7px 14px;border-radius:999px;background:rgba(0,0,0,.5);border:1px solid rgba(255,255,255,.12);align-self:center}"
    + ".m-sk263 .options{display:flex;flex-direction:column;gap:6px}.m-sk263 .option{font:inherit;color:inherit;text-align:left;padding:10px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.18);background:rgba(20,16,26,.75)}"
    + ".m-sk263 .sk263:not(.t-status):not(.options){padding:10px 14px;background:rgba(20,16,26,.78);border:1px solid rgba(255,255,255,.1);line-height:1.8}.m-sk263 .name{display:block;font-size:11.5px;opacity:.75;font-weight:700}.m-sk263 .sep{opacity:.4;font-style:normal}"
    + "#sk263p{position:fixed;inset:0;z-index:8400;display:flex;flex-direction:column;background:#0d0b12;color:#F1ECF3}"
    + "#sk263p .top{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 10px) 14px 10px;border-bottom:1px solid rgba(255,255,255,.07)}#sk263p .top b{flex:1;font-size:17px}"
    + "#sk263p .top button{flex:none;width:auto!important;height:34px;min-width:34px;padding:0 14px;border-radius:999px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:inherit}"
    + "#sk263p .top .sk263sv{position:static!important;inset:auto!important;background:linear-gradient(140deg,#8b5cff,#ff7fb0);border:0;font-weight:700}"
    + "#sk263p .wrap{flex:1;min-height:0;display:flex;flex-direction:column;gap:10px;padding:10px 14px 14px;overflow:auto}"
    + "#sk263p .meta{display:flex;gap:10px;align-items:center}#sk263p .meta select{flex:1;min-width:0;height:40px;background:#16131d;color:inherit;border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:0 10px;font-size:14px}"
    + "#sk263p .sw{display:flex;align-items:center;gap:8px;font-size:13px;white-space:nowrap;cursor:pointer}#sk263p .sw input{display:none}#sk263p .sw i{width:40px;height:24px;border-radius:999px;background:rgba(255,255,255,.18);position:relative;transition:.2s}"
    + "#sk263p .sw i::after{content:'';position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:999px;background:#fff;transition:.2s}#sk263p .sw input:checked+i{background:#8b5cff}#sk263p .sw input:checked+i::after{left:19px}"
    + "#sk263p .pv{flex:none;height:42vh;min-height:240px;display:flex;flex-direction:column;border:1px solid rgba(255,255,255,.12);border-radius:18px;overflow:hidden;background:#120f18}"
    + "#sk263p .pvh{display:flex;align-items:center;justify-content:space-between;padding:6px 8px 6px 12px;font-size:12.5px;border-bottom:1px solid rgba(255,255,255,.08)}"
    + "#sk263p .pvh button{width:auto!important;padding:5px 12px;border-radius:999px;border:1px solid rgba(158,123,255,.5);background:rgba(158,123,255,.16);color:inherit;font-size:12px}#sk263p .host{flex:1;min-height:0;overflow:auto}"
    + "#sk263p .tabs{display:flex;gap:4px;padding:3px;border-radius:12px;background:rgba(255,255,255,.05)}#sk263p .tabs button{flex:1;width:auto!important;padding:8px 6px;border:0;border-radius:10px;background:none;color:inherit;opacity:.6;font-size:13.5px;font-weight:600}#sk263p .tabs button.on{background:rgba(255,255,255,.1);opacity:1}"
    + "#sk263p .pane{flex:1;min-height:180px;display:flex;flex-direction:column;gap:6px}#sk263p .pane[hidden]{display:none}"
    + "#sk263p .hint{margin:0;font-size:12px;opacity:.6;line-height:1.5;display:flex;flex-wrap:wrap;gap:6px;align-items:center}#sk263p .hint code{font:11px ui-monospace,monospace;opacity:.9}#sk263p .hint button{width:auto!important;margin-left:auto;padding:3px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.18);background:none;color:inherit;font-size:11.5px}"
    + "#sk263p textarea{flex:1;min-height:160px;width:100%;resize:vertical;background:#16131d;color:inherit;border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:12px;font:13px/1.6 ui-monospace,Menlo,monospace}"
    + "@media(min-width:760px){#sk263p .wrap{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:auto auto 1fr;align-content:start}#sk263p .meta,#sk263p .tabs,#sk263p .pane{grid-column:1}#sk263p .pv{grid-column:2;grid-row:1/4;height:auto;min-height:70vh}}";
  document.head.appendChild(st);
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; hdrBtn(); applyChat(); }, 300); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
  window.SK263 = { studio, setSheet, scope, sampleHTML };
})();

/* ===== 2026-12-04 AI 一键翻译多语种（tr264）=====
   老板：作者写完作品，一键让 AI 翻成英文、日文、韩文等，按字数收钻。
   ⇒ 作者中心 / 创作页图标格子里「🌐 一键翻译」：选一部自己的作品、勾目标语言，先显示字数和要花的钻石（每种语言 每 2000 字 1💎，最少 2💎），
     确认后 AI 分批翻译作品里所有给玩家看的文字（标题、简介、开场、章节、选项、人物设定、世界书……），角色名保持一致；
     每种语言生成一份「译本」放进我的作品（人物也各复制一份译好的），作者检查后可以单独发布，发布时自动标成那种语言，
     发现页会按读者的界面语言推给对应的人。翻译中途失败的那一批保留原文；整份都失败自动退钻。原作品一个字都不动。 */
(function () {
  "use strict";
  const zh = () => (typeof CL === "function" ? CL() === "zh" : true);
  const T = (a, b) => zh() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const LANGS = [["en", "English", "英文"], ["ja", "日本語", "日文"], ["ko", "한국어", "韩文"], ["es", "Español", "西班牙文"], ["zh", "中文", "中文"]];
  const LNAME = { en: "English", ja: "Japanese", ko: "Korean", es: "Spanish", zh: "Simplified Chinese" };
  const SKIP = /^(id|wid|cid|cast|img|image|art|cover|avatar|portrait|src|url|href|voice|pal|k|who|kind|type|or|lang|community|cloudId|css|at|created|updated|ts|tpl|key|keys|icon|ic|color|bg|fx|bgm|sfx|mood|v|pitch|rate|status|_.*)$/i;
  function walk(o, path, out) {
    if (Array.isArray(o)) { o.forEach((v, i) => walk(v, path.concat(i), out)); return; }
    if (!o || typeof o !== "object") return;
    for (const k of Object.keys(o)) {
      if (SKIP.test(k)) continue; const v = o[k];
      if (typeof v === "string") {
        const s = v.trim(); if (!s || s.length > 6000) continue;
        if (/^(https?:|data:|blob:|#[0-9a-f]{3,8}$)/i.test(s)) continue;
        if (!/[A-Za-z぀-ヿ㐀-鿿가-힯]/.test(s)) continue;
        if (/^[a-z0-9_\-:.]+$/.test(s) && s.length < 28) continue; /* 看起来是编号 / 关键字 */
        out.push({ path: path.concat(k), s: v });
      } else if (v && typeof v === "object") walk(v, path.concat(k), out);
    }
  }
  const setAt = (o, path, val) => { let x = o; for (let i = 0; i < path.length - 1; i++) x = x[path[i]]; x[path[path.length - 1]] = val; };
  const srcLang = w => w.lang264 || ((JSON.stringify(w.title || "").match(/[㐀-鿿]/) ? "zh" : "en"));
  function collect(wid) {
    const w = S.mine.worlds[wid]; if (!w) return null;
    const W = JSON.parse(JSON.stringify(w)); delete W.cloudId; delete W.community; if (W.skin263) { W.skin263 = Object.assign({}, W.skin263); }
    const chars = {}; (W.cast || []).forEach(id => { const c = S.mine.chars && S.mine.chars[id]; if (c) chars[id] = JSON.parse(JSON.stringify(c)); });
    const items = []; walk(W, ["w"], items); Object.keys(chars).forEach(id => walk(chars[id], ["c", id], items));
    const n = items.reduce((a, x) => a + x.s.length, 0);
    return { w, W, chars, items, n };
  }
  const cost = n => Math.max(2, Math.ceil(n / 2000));
  async function trBatch(list, from, to, names) {
    const prompt = "You are a professional game localizer. Translate each string in the JSON array below from " + LNAME[from] + " to " + LNAME[to] + ".\n"
      + "Rules: keep meaning, tone and romance/drama flavor; natural, fluent " + LNAME[to] + ". Keep these character names exactly as given (do not translate or transliterate them differently): " + names.join(", ") + ".\n"
      + "Keep any markup exactly: *asterisks*, 「」, （）, <tags>, {placeholders}, line breaks, emoji. If a string is already in " + LNAME[to] + " or is a proper name, return it unchanged.\n"
      + "Return JSON only: {\"t\":[...]} with exactly " + list.length + " strings in the same order. (SPOKEN STYLE rules do not apply.)\n\nINPUT:\n" + JSON.stringify(list);
    const r = await ask(prompt, { maxTokens: Math.min(8000, 400 + Math.ceil(JSON.stringify(list).length * 1.6)), timeout: 90000, modelTier: "default" });
    const arr = r && (Array.isArray(r) ? r : r.t);
    if (!Array.isArray(arr) || arr.length !== list.length) throw new Error("bad");
    return arr.map((x, i) => typeof x === "string" && x.trim() ? x : list[i]);
  }
  async function run(wid, langs, box) {
    const C = collect(wid); if (!C) return;
    const from = srcLang(C.w), need = cost(C.n) * langs.length;
    if (typeof spend === "function" && !spend(need, "translate264")) return;
    const names = Object.values(C.chars).map(c => String(c.n || "")).filter(Boolean).slice(0, 30);
    let okAny = false; const made = [];
    for (const to of langs) {
      const W = JSON.parse(JSON.stringify(C.W)), chars = JSON.parse(JSON.stringify(C.chars));
      const root = { w: W, c: chars };
      const batches = []; let cur = [], len = 0;
      C.items.forEach(it => { if (cur.length && (len + it.s.length > 3000 || cur.length >= 60)) { batches.push(cur); cur = []; len = 0; } cur.push(it); len += it.s.length; });
      if (cur.length) batches.push(cur);
      let done = 0, good = 0;
      for (const b of batches) {
        if (box) box.textContent = T("正在翻译成", "Translating to ") + LNAME[to] + " … " + Math.round(done / batches.length * 100) + "%";
        let out = null;
        for (let k = 0; k < 2 && !out; k++) { try { out = await trBatch(b.map(x => x.s), from, to, names); } catch (_) {} }
        if (out) { good++; b.forEach((x, i) => setAt(root, x.path, out[i])); }
        done++;
      }
      if (!good) continue;
      okAny = true;
      const stamp = Date.now().toString(36), map = {};
      Object.keys(chars).forEach(id => { const nid = "c264" + to + stamp + Object.keys(map).length; map[id] = nid; S.mine.chars[nid] = Object.assign(chars[id], { tr264: id }); });
      W.cast = (W.cast || []).map(id => map[id] || id);
      const nwid = "cw" + Date.now() + Math.floor(Math.random() * 1000);
      W.id = nwid; W.lang264 = to; W.tr264From = wid; W.tr264At = Date.now();
      S.mine.worlds[nwid] = W; made.push([to, nwid, good, batches.length]);
    }
    try { save(); } catch (_) {}
    if (!okAny) { S.keys += need; try { save(); toast(T("这次没翻译成功，钻石已退回", "Translation failed — diamonds refunded")); } catch (_) {} if (box) box.textContent = T("翻译失败，已退钻", "Failed — refunded"); return; }
    if (box) box.innerHTML = made.map(([to, id, g, n]) => "✅ " + LNAME[to] + (g < n ? T("（" + (n - g) + " 段没翻好，保留原文）", " (" + (n - g) + " parts kept original)") : "")).join("<br>") + "<br><small>" + T("译本已放进「我的作品」，检查后可以单独发布", "Copies are in My works — review, then publish") + "</small>";
    try { if (typeof renderCreate === "function" && document.querySelector(".cre172")) renderCreate(); } catch (_) {}
  }
  function myWorlds() { try { const W = (S.mine && S.mine.worlds) || {}; return Object.keys(W).filter(id => W[id] && !W[id].official && !W[id].community && !W[id].tr264From).map(id => [id, (typeof Lz === "function" ? Lz(W[id].title) : W[id].title) || id]); } catch (_) { return []; } }
  function open(wid) {
    const L = myWorlds(); if (!L.length) { try { toast(T("先做一部自己的作品", "Make a story first")); } catch (_) {} return; }
    const w0 = wid && L.find(x => x[0] === wid) ? wid : L[0][0];
    sheet('<div class="tr264"><h3>🌐 ' + T("AI 一键翻译", "AI translate") + '</h3><label>' + T("作品", "Story") + '<select data-tr264w>' + L.map(([id, t]) => '<option value="' + E(id) + '"' + (id === w0 ? " selected" : "") + ">" + E(t) + "</option>").join("") + '</select></label><div class="lb">' + T("翻译成", "Into") + '</div><div class="ls"></div><div class="est"></div><button class="go" data-tr264go="1">' + T("开始翻译", "Translate") + '</button><div class="st"></div><p class="ft">' + T("每种语言生成一份译本放进「我的作品」，原作品不动。按字数收钻：每 2000 字 1💎，每种语言最少 2💎。", "Each language becomes a copy in My works; the original stays as is. 1💎 per 2,000 characters per language, minimum 2💎.") + "</p></div>", d => paint(d));
  }
  function paint(d) {
    const wid = d.querySelector("[data-tr264w]").value, C = collect(wid); if (!C) return;
    const from = srcLang(C.w); const ls = d.querySelector(".ls");
    const prev = new Set([...ls.querySelectorAll("input:checked")].map(x => x.value));
    ls.innerHTML = LANGS.filter(([k]) => k !== from).map(([k, n, z]) => '<label class="ck"><input type="checkbox" value="' + k + '"' + (prev.size ? (prev.has(k) ? " checked" : "") : (k === "en" || (from === "en" && k === "zh") ? " checked" : "")) + "> " + (zh() ? z : n) + "</label>").join("");
    const est = () => { const k = ls.querySelectorAll("input:checked").length; d.querySelector(".est").innerHTML = T("约 ", "About ") + "<b>" + C.n.toLocaleString() + "</b>" + T(" 字 · ", " chars · ") + C.items.length + T(" 段", " parts") + " · " + T("需要 ", "costs ") + "<b>💎 " + cost(C.n) * k + "</b>" + T("（你有 💎 ", " (you have 💎 ") + (S.keys || 0) + "）"; };
    ls.onchange = est; est();
  }
  window.addEventListener("change", e => { if (e.target.matches && e.target.matches("[data-tr264w]")) paint(e.target.closest(".sheet") || document); }, true);
  window.addEventListener("click", e => {
    const t = e.target; if (!t.closest) return;
    const g = t.closest("[data-tr264go]"); if (g) { e.preventDefault(); e.stopPropagation(); const d = g.closest(".sheet"); const wid = d.querySelector("[data-tr264w]").value; const langs = [...d.querySelectorAll(".ls input:checked")].map(x => x.value); if (!langs.length) { try { toast(T("至少选一种语言", "Pick a language")); } catch (_) {} return; } g.disabled = true; run(wid, langs, d.querySelector(".st")).finally(() => { g.disabled = false; }); return; }
    if (t.closest("[data-tr264open]")) { e.preventDefault(); e.stopPropagation(); open(t.closest("[data-tr264open]").dataset.tr264open || null); }
  }, true);
  /* 发布译本时，标成译本的语言（发现页按语言推） */
  /* 二创拆分：发布二创时把原作的社区作品编号写进作品包（world.remixOrigin），服务器按它把分成 70 / 30 拆给二创作者和原作者 */
  if (typeof workPayload === "function") { const P0 = workPayload; workPayload = function (wid) { const p = P0.apply(this, arguments); try { const w = wd(wid); if (p && w && w.lang264) p.lang = w.lang264;
    if (p && w && w.remixOf && p.pack && p.pack.world) { const o = wd(w.remixOf); const oid = (o && (o.community || o.cloudId)) || (/^w_/.test(String(w.remixOf)) ? w.remixOf : null); if (oid && oid !== w.cloudId) p.pack.world.remixOrigin = String(oid).slice(0, 80); } } catch (_) {} return p; }; }
  const st = document.createElement("style");
  st.textContent = ".tr264 h3{margin:2px 0 10px;font-size:17px}.tr264 label{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600}.tr264 select{background:#16131d;color:inherit;border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:10px;font-size:14px}"
    + ".tr264 .lb{font-size:12.5px;opacity:.65;margin:12px 2px 6px}.tr264 .ls{display:flex;flex-wrap:wrap;gap:8px}.tr264 .ck{flex-direction:row;align-items:center;gap:6px;padding:8px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);font-weight:500}"
    + ".tr264 .est{margin:12px 2px;font-size:13px;opacity:.85}.tr264 .go{width:100%;padding:13px;border-radius:14px;border:0;background:linear-gradient(140deg,#8b5cff,#ff7fb0);color:#fff;font-weight:700;font-size:15px}.tr264 .go:disabled{opacity:.5}.tr264 .st{margin-top:10px;font-size:13px;line-height:1.7}.tr264 .ft{font-size:12px;opacity:.55;margin-top:10px}";
  document.head.appendChild(st);
  window.TR264 = { open, collect, cost };
})();

/* ===== 2026-12-04 头像尊贵感（fr265）=====
   老板：按创作者等级、充值等级，给头像不同的尊贵感（像 QQ 那种）；现在没有会员，会员标识不做。
   ⇒ 两条线互不影响：充值等级 → 头像框（V1 铜 · V2 银 · V3 金 · V4 铂金 · V5 钻石 · V6 传说；V4 起框带流光，V6 名字也变成流金色）；
     创作者等级 → 头像右下角的小徽章（🌱 ✏️ ⭐ 🔥 💎 🏅 👑 🌟，沿用创作者等级）。
     门槛按累计充值到账的钻石：16 / 100 / 300 / 800 / 2000 / 5000（服务器算，测试单不算）。
     先显示在：作品评论、作者中心头像。 */
(function () {
  "use strict";
  const E = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const NAMES = ["", "铜", "银", "金", "铂金", "钻石", "传说"];
  /* v300：已经叠出来的那一屏，打开作者中心时立刻收拾成一层 */
  setInterval(() => { try { document.querySelectorAll("#au262p .sub").forEach(s => { const m = String(s.textContent).match(/^(\s*V\d+\s*[^\s·]*\s*·\s*){2,}/); if (m) s.textContent = m[0].split("·")[0].trim() + " · " + s.textContent.slice(m[0].length); }); } catch (_) {} }, 1500);
  /* 第二版（老板：这个好 low）：头像框改成整张矢量框——铜 / 银：月桂叶环；金：月桂 + 小皇冠 + 红宝石；铂金：双翼 + 皇冠；
     钻石：大翼 + 顶上钻石 + 星光；传说：彩虹环 + 大皇冠 + 金翼 + 星光。V4 起带呼吸光。 */
  /* 头像框 SVG：viewBox 0..160，头像圆心 (80,80) 半径 44 */
  /* 第三版（老板：要动态的、会闪闪的、更好看；创作者徽章也一样）：每档加闪烁星点 + 旋转扫光，V6 彩虹环会转；徽章换成矢量金属勋章 */
  function FRSVG(v, id) {
    id = id || ("f" + v + Math.random().toString(36).slice(2, 7));
    const P = {
      1: { a: "#f2c08f", b: "#8a4f26", c: "#d9955e", g: "rgba(217,149,94,.0)" },
      2: { a: "#ffffff", b: "#8d97a8", c: "#d6dbe4", g: "rgba(214,219,228,.35)" },
      3: { a: "#fff1a8", b: "#b8791a", c: "#f2c443", g: "rgba(242,196,67,.45)" },
      4: { a: "#ffffff", b: "#8fb2d9", c: "#cfe0f5", g: "rgba(170,205,255,.55)" },
      5: { a: "#e9fdff", b: "#7b5cff", c: "#79e7ff", g: "rgba(140,170,255,.7)" },
      6: { a: "#fff6c9", b: "#d4572b", c: "#ffcf4a", g: "rgba(255,190,90,.85)" }
    }[v];
    if (!P) return "";
    const G = '<defs><linearGradient id="' + id + 'r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + P.a + '"/><stop offset=".5" stop-color="' + P.b + '"/><stop offset="1" stop-color="' + P.a + '"/></linearGradient>'
      + '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + P.a + '"/><stop offset="1" stop-color="' + P.b + '"/></linearGradient>'
      + (v === 6 ? '<linearGradient id="' + id + 'x" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff5f8f"/><stop offset=".25" stop-color="#ffc35e"/><stop offset=".5" stop-color="#7dfcc0"/><stop offset=".75" stop-color="#6dc8ff"/><stop offset="1" stop-color="#c58bff"/></linearGradient>' : "")
      + '<filter id="' + id + 'f" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter></defs>';
    const ring = (r, w, fill) => '<circle cx="80" cy="80" r="' + r + '" fill="none" stroke="' + fill + '" stroke-width="' + w + '"/>';
    const leaf = (x, y, rot, s, f) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (3.2 * s) + '" ry="' + (7 * s) + '" transform="rotate(' + rot + ' ' + x + ' ' + y + ')" fill="' + f + '"/>';
    function laurel(f, n, s) { let o = ""; for (let i = 0; i < n; i++) { const L = 165 - i * (60 / n), R = 15 + i * (60 / n); [L, R].forEach((d, k) => { const t = d * Math.PI / 180, r = 53; o += leaf(80 + r * Math.cos(t), 80 + r * Math.sin(t), d + (k ? -25 : 25), s, f); }); } return o; }
    const star = (x, y, r, f) => '<path d="M' + x + " " + (y - r) + " Q" + x + " " + y + " " + (x + r) + " " + y + " Q" + x + " " + y + " " + x + " " + (y + r) + " Q" + x + " " + y + " " + (x - r) + " " + y + " Q" + x + " " + y + " " + x + " " + (y - r) + 'Z" fill="' + f + '"/>';
    const crown = (f, big) => { const s = big ? 1.25 : 1; const w = 30 * s, h = 18 * s, x0 = 80 - w / 2, y0 = 30 - h; return '<path d="M' + x0 + " " + (y0 + h) + " L" + x0 + " " + (y0 + 5 * s) + " L" + (x0 + w * .25) + " " + (y0 + h * .55) + " L" + (80) + " " + y0 + " L" + (x0 + w * .75) + " " + (y0 + h * .55) + " L" + (x0 + w) + " " + (y0 + 5 * s) + " L" + (x0 + w) + " " + (y0 + h) + 'Z" fill="' + f + '" stroke="' + P.b + '" stroke-width="1"/>' + '<circle cx="80" cy="' + (y0 + h * .62) + '" r="' + (2.6 * s) + '" fill="#ff4d6d"/><circle cx="' + (x0 + 4) + '" cy="' + (y0 + 5 * s) + '" r="' + (2 * s) + '" fill="' + P.a + '"/><circle cx="' + (x0 + w - 4) + '" cy="' + (y0 + 5 * s) + '" r="' + (2 * s) + '" fill="' + P.a + '"/><circle cx="80" cy="' + y0 + '" r="' + (2.2 * s) + '" fill="' + P.a + '"/>'; };
    const wing = (side, f, big) => { const k = side < 0 ? -1 : 1, s = big ? 1.15 : 1; const bx = 80 + k * 44; let p = "M" + bx + " 72 "; p += "C " + (bx + k * 18 * s) + " " + (60 - 10 * s) + ", " + (bx + k * 34 * s) + " " + (52 - 12 * s) + ", " + (bx + k * 36 * s) + " " + (44 - 10 * s) + " "; p += "C " + (bx + k * 30 * s) + " 66, " + (bx + k * 28 * s) + " 74, " + (bx + k * 22 * s) + " 82 "; p += "C " + (bx + k * 28 * s) + " 86, " + (bx + k * 26 * s) + " 92, " + (bx + k * 18 * s) + " 96 "; p += "C " + (bx + k * 14 * s) + " 94, " + (bx + k * 6) + " 90, " + bx + " 88 Z"; let feathers = ""; for (let i = 0; i < 3; i++) feathers += '<path d="M' + (bx + k * (6 + i * 7) * s) + " " + (70 + i * 6) + " q " + (k * 8 * s) + " -6 " + (k * 12 * s) + " -14" + '" stroke="' + P.a + '" stroke-width="1.1" fill="none" opacity=".7"/>'; return '<path d="' + p + '" fill="' + f + '" stroke="' + P.b + '" stroke-width="1"/>' + feathers; };
    const gem = (y, f, s) => '<path d="M80 ' + (y - 8 * s) + " L" + (80 + 7 * s) + " " + y + " L80 " + (y + 9 * s) + " L" + (80 - 7 * s) + " " + y + 'Z" fill="' + f + '" stroke="#fff" stroke-width=".8"/><path d="M80 ' + (y - 8 * s) + " L" + (80 + 2 * s) + " " + y + " L80 " + (y + 9 * s) + '" fill="rgba(255,255,255,.45)"/>';
    const tw = (x, y, r, f, d, dur) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M0 ' + (-r) + ' Q0 0 ' + r + ' 0 Q0 0 0 ' + r + ' Q0 0 ' + (-r) + ' 0 Q0 0 0 ' + (-r) + 'Z" fill="' + f + '"><animateTransform attributeName="transform" type="scale" values="0;1.15;0" dur="' + (dur || 1.8) + 's" begin="' + d + 's" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="' + (dur || 1.8) + 's" begin="' + d + 's" repeatCount="indefinite"/></path></g>';
    const shine = (r, w, dur, len) => '<circle cx="80" cy="80" r="' + r + '" fill="none" stroke="url(#' + id + 's)" stroke-width="' + w + '" stroke-linecap="round" stroke-dasharray="' + len + ' ' + (2 * Math.PI * r) + '"><animateTransform attributeName="transform" type="rotate" from="0 80 80" to="360 80 80" dur="' + dur + 's" repeatCount="indefinite"/></circle>';
    const spin = (inner, dur) => '<g>' + inner + '<animateTransform attributeName="transform" type="rotate" from="0 80 80" to="360 80 80" dur="' + dur + 's" repeatCount="indefinite"/></g>';
    const glowp = (r, c, dur) => '<circle cx="80" cy="80" r="' + r + '" fill="none" stroke="' + c + '" stroke-width="10" filter="url(#' + id + 'f)"><animate attributeName="opacity" values=".35;1;.35" dur="' + dur + 's" repeatCount="indefinite"/></circle>';
    let o = G.replace("</defs>", '<linearGradient id="' + id + 's" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>');
    o += glowp(49, P.g, v >= 4 ? 2.2 : 3.2);
    if (v === 1) o += laurel("url(#" + id + "g)", 4, .8) + ring(47, 4, "url(#" + id + "r)") + ring(44.5, 1, P.a) + shine(47, 3, 4.5, 22) + tw(118, 58, 3.5, "#ffe2c4", 0) + tw(42, 110, 3, "#ffe2c4", .9);
    if (v === 2) o += laurel("url(#" + id + "g)", 5, .85) + ring(48, 5, "url(#" + id + "r)") + ring(44.5, 1.2, "#fff") + shine(48, 4, 4, 30) + tw(80, 128, 5, "#fff", 0) + tw(122, 52, 4, "#fff", .6) + tw(38, 52, 4, "#fff", 1.2);
    if (v === 3) o += laurel("url(#" + id + "g)", 6, .95) + ring(48, 6, "url(#" + id + "r)") + ring(44.5, 1.3, P.a) + crown("url(#" + id + "g)", false) + gem(129, "#ff4d6d", .7) + shine(48, 5, 3.5, 36) + tw(112, 30, 5, "#fff6c4", 0) + tw(44, 34, 4, "#fff6c4", .7) + tw(126, 108, 3.5, "#fff", 1.3);
    if (v === 4) o += wing(-1, "url(#" + id + "g)", false) + wing(1, "url(#" + id + "g)", false) + ring(48, 6, "url(#" + id + "r)") + ring(44.5, 1.3, "#fff") + crown("url(#" + id + "g)", false) + gem(129, "#9fd2ff", .8) + shine(48, 5, 3, 40) + tw(124, 112, 5, "#fff", 0) + tw(36, 112, 4, "#fff", .5) + tw(30, 40, 4, "#dff0ff", 1) + tw(130, 40, 4, "#dff0ff", 1.4);
    if (v === 5) o += wing(-1, "url(#" + id + "g)", true) + wing(1, "url(#" + id + "g)", true) + ring(49, 7, "url(#" + id + "r)") + ring(44.5, 1.5, "#fff") + gem(26, "url(#" + id + "g)", 1.5) + gem(130, "#79e7ff", .9) + shine(49, 6, 2.6, 46) + shine(49, 3, 4.2, 20) + tw(120, 30, 6, "#e9fdff", 0) + tw(40, 128, 5, "#e9fdff", .4) + tw(132, 100, 4, "#fff", .8) + tw(26, 70, 4, "#c9b8ff", 1.2) + tw(46, 22, 3.5, "#fff", 1.6);
    if (v === 6) o += wing(-1, "url(#" + id + "g)", true) + wing(1, "url(#" + id + "g)", true) + spin(ring(50, 8, "url(#" + id + "x)"), 6) + ring(45.5, 2, "url(#" + id + "r)") + shine(50, 7, 2.2, 50) + crown("url(#" + id + "g)", true) + gem(131, "#ff4d6d", 1) + tw(126, 28, 7, "#fff6c9", 0) + tw(30, 36, 5.5, "#fff6c9", .35) + tw(134, 104, 4.5, "#fff", .7) + tw(26, 108, 4.5, "#fff", 1.05) + tw(80, 6, 4, "#ffe08a", 1.4) + tw(150, 70, 3.5, "#ffb3d1", 1.75) + tw(10, 72, 3.5, "#b3e5ff", .2);
    return '<svg class="frsvg" viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">' + o + "</svg>";
  }
  if (typeof module !== "undefined") module.exports = FRSVG;
  /* 创作者徽章 SVG（Lv1–8）：金属圆章 + 外圈，Lv4 起星芒外缘，Lv6 起丝带，全部带一道扫光，Lv5 起有闪烁星点 */
  function BDSVG(lv, id) {
    lv = Math.max(1, Math.min(8, Number(lv) || 1)); id = id || ("b" + lv + Math.random().toString(36).slice(2, 7));
    const C = [null, ["#9be37a", "#2f8a3a", "🌱"], ["#7fe0d4", "#1f7f7a", "✏️"], ["#8fb8ff", "#2f55c8", "⭐"], ["#ffb36b", "#c8461f", "🔥"], ["#8ff0ff", "#5a5cff", "💎"], ["#ffe38a", "#b8791a", "🏅"], ["#d6a8ff", "#6a2fc8", "👑"], ["#fff1a8", "#d4572b", "🌟"]][lv];
    const pts = n => { let p = ""; for (let i = 0; i < n * 2; i++) { const r = i % 2 ? 40 : 48, a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2; p += (50 + r * Math.cos(a)).toFixed(1) + "," + (50 + r * Math.sin(a)).toFixed(1) + " "; } return p; };
    let o = '<defs><linearGradient id="' + id + 'm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + C[0] + '"/><stop offset=".55" stop-color="' + C[1] + '"/><stop offset="1" stop-color="' + C[0] + '"/></linearGradient><radialGradient id="' + id + 'i" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#3a3148"/><stop offset="1" stop-color="#120e18"/></radialGradient><linearGradient id="' + id + 's" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="' + id + 'c"><circle cx="50" cy="50" r="34"/></clipPath>' + (lv === 8 ? '<linearGradient id="' + id + 'x" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5f8f"/><stop offset=".33" stop-color="#ffc35e"/><stop offset=".66" stop-color="#6dc8ff"/><stop offset="1" stop-color="#c58bff"/></linearGradient>' : "") + "</defs>";
    if (lv >= 6) o += '<path d="M30 74 L22 98 L34 92 L40 100 L46 78Z" fill="' + C[1] + '"/><path d="M70 74 L78 98 L66 92 L60 100 L54 78Z" fill="' + C[1] + '"/>';
    o += lv >= 4 ? '<polygon points="' + pts(lv >= 7 ? 12 : 10) + '" fill="url(#' + id + (lv === 8 ? "x" : "m") + ')" stroke="rgba(255,255,255,.5)" stroke-width="1"/>' : '<circle cx="50" cy="50" r="44" fill="url(#' + id + 'm)" stroke="rgba(255,255,255,.5)" stroke-width="1"/>';
    o += '<circle cx="50" cy="50" r="36" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.5"/><circle cx="50" cy="50" r="34" fill="url(#' + id + 'i)"/>';
    o += '<text x="50" y="52" text-anchor="middle" dominant-baseline="middle" font-size="36">' + C[2] + "</text>";
    o += '<g clip-path="url(#' + id + 'c)"><rect x="-40" y="0" width="22" height="100" fill="url(#' + id + 's)" transform="skewX(-20)" opacity=".7"><animate attributeName="x" values="-60;120;120" dur="' + (lv >= 5 ? 2.6 : 3.6) + 's" repeatCount="indefinite"/></rect></g>';
    if (lv >= 5) [[84, 16, 0], [14, 26, .7], [88, 80, 1.3]].forEach(([x, y, d]) => { o += '<g transform="translate(' + x + " " + y + ')"><path d="M0 -6 Q0 0 6 0 Q0 0 0 6 Q0 0 -6 0 Q0 0 0 -6Z" fill="#fff"><animateTransform attributeName="transform" type="scale" values="0;1.1;0" dur="1.8s" begin="' + d + 's" repeatCount="indefinite"/></path></g>'; });
    return '<svg class="bdsvg" viewBox="0 0 100 104" xmlns="http://www.w3.org/2000/svg">' + o + "</svg>";
  }


  /* 2026-12-04 头像本体：自己上传的图 / 模板 / 默认首字母（老板：点头像要能上传自己的头像，也做些好看的模板直接选） */
  const AVT_L = [["#ffb3c7", "#ff6f9f", "🐱"], ["#ffd6e8", "#c79bff", "🐰"], ["#ffcf8a", "#ff7a45", "🦊"], ["#f0d2b0", "#a8714a", "🐻"], ["#eef2f8", "#8e9ab0", "🐼"], ["#a8e0ff", "#4a7cff", "🐧"], ["#ffd1f5", "#8fc8ff", "🦄"], ["#ffe6a8", "#f0a040", "🐶"], ["#4a3c8a", "#120e2a", "🌙"], ["#ffe0ec", "#ff8fb8", "🌸"], ["#ffd0d0", "#ff4d6d", "🍓"], ["#fff1a8", "#ffb347", "⭐"], ["#b3f0ff", "#2f8fd8", "🌊"], ["#d8ffd0", "#3fb86b", "🍀"], ["#ece8ff", "#a99cff", "👻"], ["#3a2c6e", "#c58bff", "🪐"], ["#ffe1c9", "#ff9a8b", "🍑"], ["#c9f7ef", "#6c8cff", "🐬"], ["#2b1d3a", "#ff6f9f", "🌹"], ["#fff3d6", "#ffbe55", "🐥"]];
  function AVT(n) {
    const t = AVT_L[(Number(n) || 0) % AVT_L.length], id = "t" + n + Math.random().toString(36).slice(2, 6);
    let dots = ""; for (let k = 0; k < 7; k++) { const a = k * 2.1 + n, r = 30 + (k * 7) % 14; dots += '<circle cx="' + (50 + r * Math.cos(a)).toFixed(1) + '" cy="' + (50 + r * Math.sin(a)).toFixed(1) + '" r="' + (1 + (k % 3) * .7) + '" fill="#fff" opacity="' + (.35 + (k % 3) * .15) + '"/>'; }
    return '<svg class="avt" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + t[0] + '"/><stop offset="1" stop-color="' + t[1] + '"/></linearGradient><radialGradient id="' + id + 'h" cx=".3" cy=".22" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="100" height="100" fill="url(#' + id + ')"/><rect width="100" height="100" fill="url(#' + id + 'h)"/>' + dots + '<ellipse cx="50" cy="84" rx="26" ry="6" fill="#000" opacity=".12"/><text x="50" y="56" text-anchor="middle" dominant-baseline="middle" font-size="52">' + t[2] + "</text></svg>";
  }
  function face(name, b) {
    const A = String((b && b.a) || "");
    if (/^tpl:\d+$/.test(A)) return '<i class="im">' + AVT(+A.slice(4)) + "</i>";
    if (/^(data:image\/[a-z]+;base64,[A-Za-z0-9+/=]+|https:\/\/[^"'()\s]+)$/.test(A)) return '<i class="im" style="background:#222 center/cover no-repeat url(&quot;' + A.replace(/"/g, "") + '&quot;)"></i>';
    return "<i>" + E(String(name || "M").trim().charAt(0).toUpperCase() || "M") + "</i>";
  }
  /* 2026-12-04 第四版（老板：高等级还是不够尊贵、不够华丽）：大头像（≥46px：我的页、作者中心、头像框一览、换头像预览）
     换成精绘的头像框图（铜月桂 / 银珍珠 / 金冠宝石 / 铂金天使翼 / 钻石水晶翼 / 传说凤凰金翼），上面再叠闪烁星光；
     小头像（评论区等）仍用矢量版，免得翅膀压到旁边的文字。 */
  const TWP = { 1: [[78, 30, 4], [24, 60, 3]], 2: [[50, 14, 4], [86, 44, 3.5], [16, 70, 3]], 3: [[50, 8, 5], [84, 38, 4], [18, 34, 3.5], [70, 88, 3.5]], 4: [[50, 10, 6], [92, 34, 5], [8, 38, 4.5], [80, 84, 4], [22, 86, 3.5]], 5: [[50, 8, 7], [90, 30, 5.5], [10, 30, 5], [86, 78, 4.5], [14, 78, 4.5], [50, 94, 4]], 6: [[50, 4, 7], [96, 22, 6], [4, 24, 6], [90, 70, 5], [10, 72, 5], [62, 96, 4.5], [34, 12, 4], [72, 14, 4]] };
  function RFR(v) {
    let tw = ""; (TWP[v] || []).forEach((p, i) => { tw += '<g transform="translate(' + p[0] + " " + p[1] + ')"><path d="M0 ' + (-p[2]) + " Q0 0 " + p[2] + " 0 Q0 0 0 " + p[2] + " Q0 0 " + (-p[2]) + " 0 Q0 0 0 " + (-p[2]) + 'Z" fill="#fff"><animateTransform attributeName="transform" type="scale" values="0;1.1;0" dur="' + (1.6 + (i % 3) * .35) + 's" begin="' + (i * .37).toFixed(2) + 's" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="' + (1.6 + (i % 3) * .35) + 's" begin="' + (i * .37).toFixed(2) + 's" repeatCount="indefinite"/></path></g>'; });
    return '<span class="rfw"><img class="rfi" src="/art/ui/fr' + v + '.webp" alt="" draggable="false" loading="lazy"><svg class="rft" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' + tw + "</svg></span>";
  }
  function av(name, b, size) {
    b = b || {}; const v = Math.max(0, Math.min(6, Number(b.v) || 0)); size = size || 30;
    return '<span class="fr265 v' + v + (v && size >= 46 ? " rf" : "") + '" style="--s:' + size + 'px" title="' + (v ? "V" + v + " " + NAMES[v] : "") + '">' + face(name, b) + (v ? (size >= 46 ? RFR(v) : FRSVG(v)) : "") + (b.c >= 1 || b.ci ? '<em class="bd265">' + BDSVG(b.c || 1) + "</em>" : "") + "</span>";
  }
  const st = document.createElement("style");
  st.textContent = ".fr265{position:relative;display:inline-grid;place-items:center;flex:none;width:var(--s);height:var(--s);border-radius:999px;margin-right:8px;vertical-align:middle}"
    + ".fr265>i.im{overflow:hidden}.fr265>i.im .avt{display:block;width:100%;height:100%}"
    + ".fr265>i{font-style:normal;display:grid;place-items:center;width:100%;height:100%;border-radius:999px;background:linear-gradient(140deg,#b79cff,#ff8fb8);color:#fff;font-weight:800;font-size:calc(var(--s) * .45);position:relative;z-index:1}"
    + ".fr265>em{position:absolute;right:-4px;bottom:-4px;z-index:3;font-style:normal;font-size:calc(var(--s) * .42);line-height:1;filter:drop-shadow(0 1px 2px rgba(0,0,0,.6))}.fr265>em.bd265{width:calc(var(--s) * .5);height:calc(var(--s) * .52);min-width:14px;min-height:14px;right:calc(var(--s) * -.12);bottom:calc(var(--s) * -.12)}.bdsvg{display:block;width:100%;height:100%;overflow:visible}"
    + ".fr265:not(.v0)::before{content:'';position:absolute;inset:calc(var(--s) * -.12);border-radius:999px;z-index:0;padding:calc(var(--s) * .08);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}"
    + ".fr265.v1::before{background:linear-gradient(140deg,#e0a370,#8a5530,#e8b48a)}"
    + ".fr265.v2::before{background:linear-gradient(140deg,#f4f6fa,#9aa3b2,#e6e9ef)}"
    + ".fr265.v3::before{background:linear-gradient(140deg,#ffe28a,#c9922b,#fff0b8)}"
    + ".fr265.v4::before{background:conic-gradient(from 0deg,#e9f1ff,#9fb6d8,#ffffff,#b9c9e4,#e9f1ff);animation:fr265r 4s linear infinite}"
    + ".fr265.v5::before{background:conic-gradient(from 0deg,#7ff3ff,#a78bff,#ff9ee8,#7ff3ff);animation:fr265r 3s linear infinite;box-shadow:0 0 10px rgba(167,139,255,.6)}"
    + ".fr265.v6::before{background:conic-gradient(from 0deg,#ff5f6d,#ffc371,#ffe66d,#6dffb0,#6dc8ff,#b46dff,#ff5f6d);animation:fr265r 2.4s linear infinite;box-shadow:0 0 14px rgba(255,195,113,.7)}"
    + ".fr265.v6::after{content:'✦';position:absolute;top:calc(var(--s) * -.32);left:50%;transform:translateX(-50%);z-index:3;font-size:calc(var(--s) * .38);color:#ffe28a;text-shadow:0 0 6px #ffb84d}"
    + "@keyframes fr265r{to{filter:hue-rotate(360deg)}}"
    + ".fr265:not(.v0)::before{display:none!important}.fr265.v6::after{display:none!important}"
    + ".fr265 .frsvg{position:absolute;left:50%;top:50%;width:calc(var(--s) * 1.82);height:calc(var(--s) * 1.82);transform:translate(-50%,-50%);pointer-events:none;z-index:2;overflow:visible}"
    + ".fr265.v4 .frsvg,.fr265.v5 .frsvg,.fr265.v6 .frsvg{animation:frglow 2.6s ease-in-out infinite}@keyframes frglow{0%,100%{filter:drop-shadow(0 0 2px rgba(255,255,255,.25))}50%{filter:drop-shadow(0 0 7px rgba(255,220,160,.75))}}"
    + ".fr265 .rfw{position:absolute;left:50%;top:50%;width:calc(var(--s) * 3.4);height:calc(var(--s) * 3.4);transform:translate(-50%,-50%);pointer-events:none;z-index:2}.fr265 .rfi{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 2px 6px rgba(0,0,0,.45))}.fr265 .rft{position:absolute;left:12%;top:10%;width:76%;height:76%;overflow:visible}"
    + ".fr265.rf.v4 .rfi,.fr265.rf.v5 .rfi{animation:rfglow 2.8s ease-in-out infinite}.fr265.rf.v6 .rfi{animation:rfglow6 2.4s ease-in-out infinite}@keyframes rfglow{0%,100%{filter:drop-shadow(0 0 3px rgba(190,220,255,.35))}50%{filter:drop-shadow(0 0 12px rgba(200,180,255,.9)) brightness(1.08)}}@keyframes rfglow6{0%,100%{filter:drop-shadow(0 0 4px rgba(255,190,90,.5))}50%{filter:drop-shadow(0 0 16px rgba(255,170,60,.95)) brightness(1.12) saturate(1.1)}}"
    + ".fr265.rf.v6::before{content:'';display:block!important;position:absolute;left:50%;top:50%;width:calc(var(--s) * 1.9);height:calc(var(--s) * 1.9);transform:translate(-50%,-50%);border-radius:50%;background:conic-gradient(from 0deg,rgba(255,95,109,.0),rgba(255,195,113,.55),rgba(109,200,255,.0),rgba(180,109,255,.5),rgba(255,95,109,.0));filter:blur(10px);z-index:0;animation:rf6spin 5s linear infinite}@keyframes rf6spin{to{transform:translate(-50%,-50%) rotate(360deg)}}"
    + ".fr265.rf{margin:calc(var(--s) * .55) calc(var(--s) * .6)!important}.fr265.rf.v4,.fr265.rf.v5,.fr265.rf.v6{margin:calc(var(--s) * .7) calc(var(--s) * 1.1)!important}.fr265.rf>em.bd265{z-index:3}"
    + ".fr265:not(.v0){margin:calc(var(--s) * .2) calc(var(--s) * .35) calc(var(--s) * .2) calc(var(--s) * .2)}.fr265g .c .fr265{margin:12px 0 6px}.fr265g .grid .c{padding-top:22px}"
    + ".fr265nm{background:linear-gradient(90deg,#ffd36b,#ff8fb8,#ffd36b);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;animation:fr265n 3s linear infinite}@keyframes fr265n{to{background-position:200% 0}}"
    + ".s255so .c .u{display:flex;align-items:center}"
    + "@media (prefers-reduced-motion:reduce){.fr265::before,.fr265nm{animation:none!important}}";
  document.head.appendChild(st);
  /* 作者中心大头像 */
  let mine = null, at = 0;
  async function me() { if (mine && Date.now() - at < 120000) return mine; try { const r = await capi("/social?r=badge"); if (r && r.ok) { mine = r.j; at = Date.now(); } } catch (_) {} return mine; }
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(async () => { q = 0; const a = document.querySelector("#au262p .av:not([data-fr])"); if (!a) return; a.dataset.fr = 1; const b = await me(); if (!b) return; const nm = a.textContent; a.outerHTML = '<div class="av fr" data-fr="1">' + av(nm, b, 84) + "</div>"; /* 2026-12-06 换上去的新头像也要带 data-fr，否则页面一有变化就再换一次、名字下面「V3 金 ·」越叠越长 */ const s = document.querySelector("#au262p .sub"); if (s && b.v) { const base = String(s.textContent).replace(/^(\s*V\d+\s*[^\s·]*\s*·\s*)+/, ""), want = "V" + b.v + " " + NAMES[b.v] + " · " + base; if (s.textContent !== want) s.textContent = want; } /* 2026-12-06 v300：老板手机上又叠成一整屏「V3 金 ·」⇒ 不管之前叠了多少层，先全部去掉再加一层，永远只有一个 */ if (b.v >= 6) { const n = document.querySelector("#au262p .nm>b"); if (n) n.classList.add("fr265nm"); }
      const lv = document.querySelector("#au262p .nm .lv"); if (lv && !lv.children.length) { const LN = ["", "新人创作者", "见习创作者", "潜力创作者", "人气创作者", "优质创作者", "金牌创作者", "王牌创作者", "殿堂创作者"]; const c = b.c || 1; lv.innerHTML = '<span class="lv267"><i class="bdi">' + BDSVG(c) + "</i> Lv" + c + " " + LN[c] + "</span>"; } }, 200); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
  const st2 = document.createElement("style");
  st2.textContent = ".lv267{display:inline-flex;align-items:center;gap:4px;font-size:12.5px;font-weight:700;padding:4px 10px;border-radius:999px;border:1px solid rgba(232,185,138,.5);background:rgba(232,185,138,.12);color:#f3cf9f}#au262p .av.fr{background:none;border:0;box-shadow:none;width:auto;height:auto;padding:8px}#au262p .av.fr .fr265{margin:0}#au262p .av.fr .fr265>i{border:4px solid #0b0a10}";
  document.head.appendChild(st2);
  /* 老板：不同等级的头像框能不能预览给用户 ⇒ 点作者中心的头像（或「🖼 头像框」按钮）弹出一张卡：六档头像框全部展示，
     标出我现在是哪一档、离下一档还差多少钻石；下面是创作者徽章一览。 */
  const BADGES = [["🌱", "新人", "New"], ["✏️", "见习", "Apprentice"], ["⭐", "潜力", "Promising"], ["🔥", "人气", "Rising"], ["💎", "优质", "Quality"], ["🏅", "金牌", "Gold"], ["👑", "王牌", "Top"], ["🌟", "殿堂", "Hall of Fame"]];
  async function gallery() {
    const zh = () => (typeof CL === "function" ? CL() === "zh" : true), T = (x, y) => zh() ? x : y;
    const b = (await me()) || { v: 0, c: 0 }; const steps = b.steps || [16, 100, 300, 800, 2000, 5000];
    const p = (typeof persona === "function" && persona()) || {}; const nm = p.name || "M";
    const NM_EN = ["", "Bronze", "Silver", "Gold", "Platinum", "Diamond", "Legend"];
    const cells = [1, 2, 3, 4, 5, 6].map(v => '<div class="c' + (b.v === v ? " me" : "") + (b.v >= v ? " got" : "") + '">' + av(nm, { v, c: b.c, ci: b.ci, a: b.a }, 56) + "<b" + (v >= 6 ? ' class="fr265nm"' : "") + ">V" + v + " " + (zh() ? NAMES[v] : NM_EN[v]) + "</b><small>" + T("累计 ", "") + steps[v - 1] + " 💎" + (b.v >= v ? " ✓" : "") + "</small></div>").join("");
    const next = b.v < 6 ? steps[b.v] : null;
    sheet('<div class="fr265g"><h3>' + T("头像框 · 尊贵等级", "Avatar frames") + '</h3><p class="lead">' + T("按累计充值到账的钻石升级，永久保留。铜 → 银 → 金冠 → 铂金天使翼 → 钻石水晶翼 → 传说凤凰金翼，每一档都会闪光；V4 起头像框会呼吸发光，V6 传说背后还有流光、名字变成流金色。", "Earned by total gems purchased — permanent. Animated from V4; V6 also gets a golden name.") + "</p>"
      + '<div class="now">' + av(nm, b, 64) + "<div><b>" + (b.v ? "V" + b.v + " " + (zh() ? NAMES[b.v] : NM_EN[b.v]) : T("还没有头像框", "No frame yet")) + "</b><small>" + (next ? T("累计充值到 " + next + " 💎 就升到 V" + (b.v + 1), "Reach " + next + " 💎 total for V" + (b.v + 1)) : T("已经是最高等级", "Top level reached")) + "</small></div></div>"
      + '<div class="grid">' + cells + "</div>"
      + "<h4>" + T("创作者徽章（显示在头像右下角）", "Creator badges (bottom-right of the avatar)") + '</h4><div class="bd">' + BADGES.map((x, i) => '<span class="' + (b.c === i + 1 ? "me" : "") + '"><i class="bdi">' + BDSVG(i + 1) + "</i>Lv" + (i + 1) + " " + (zh() ? x[1] : x[2]) + "</span>").join("") + "</div>"
      + '<p class="lead">' + T("创作者等级看作品的读者、点赞、粉丝和精选，在作者中心的等级徽章里能看到升级条件。", "Creator level comes from readers, likes, followers and features.") + "</p>"
      + '<button class="go" data-fr265pay="1">💎 ' + T("去充值", "Get gems") + "</button></div>");
  }
  window.addEventListener("click", e => {
    const t = e.target; if (!t.closest) return;
    if (t.closest("[data-fr265g]")) { e.preventDefault(); e.stopPropagation(); gallery(); return; }
    if (t.closest("[data-fr265pay]")) { e.preventDefault(); try { closeSheet(); paySheet(); } catch (_) {} }
  }, true);
  const st3 = document.createElement("style");
  st3.textContent = ".fr265g h3{margin:2px 0 6px;font-size:17px}.fr265g h4{margin:16px 0 8px;font-size:14px}.fr265g .lead{font-size:12.5px;opacity:.65;line-height:1.6;margin:0 0 10px}"
    + ".fr265g .now{display:flex;align-items:center;gap:14px;padding:12px 14px;border-radius:16px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);margin-bottom:14px}.fr265g .now b{display:block;font-size:16px}.fr265g .now small{display:block;font-size:12px;opacity:.65;margin-top:2px}"
    + ".fr265g .grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}.fr265g .grid .c{overflow:visible}.fr265g .c{display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 4px 10px;border-radius:16px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);opacity:.8}"
    + ".fr265g .c.got{opacity:1}.fr265g .c.me{border-color:#e8b98a;background:rgba(232,185,138,.1);opacity:1}.fr265g .c .fr265{margin:0}.fr265g .c b{font-size:13px}.fr265g .c small{font-size:11px;opacity:.6}"
    + ".fr265g .bd i.bdi{display:inline-block;width:22px;height:23px}.lv267 .bdi{display:inline-block;width:17px;height:18px}.fr265g .bd{display:flex;flex-wrap:wrap;gap:6px}.fr265g .bd span{display:flex;align-items:center;gap:4px;padding:5px 10px;border-radius:999px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);font-size:12px}.fr265g .bd span.me{border-color:#e8b98a;background:rgba(232,185,138,.12)}.fr265g .bd i{font-style:normal}"
    + ".fr265g .go{width:100%;margin-top:14px;padding:12px;border-radius:14px;border:0;background:linear-gradient(140deg,#8b5cff,#ff7fb0);color:#fff;font-weight:700}#au262p .av{cursor:pointer}";
  document.head.appendChild(st3);
  window.FR265 = { av, me, gallery, BDSVG, AVT, AVT_N: AVT_L.length, setMine: a => { if (mine) mine.a = a || undefined; } };
})();

/* ===== 2026-12-04 「我的」页改版（me267）=====
   老板发了 Storvia / Rubii 的个人页做参考：「参考这些给我的重新设计一下，保留现在的元素」。
   ⇒ 最上面换成个人主页式的头部：渐变横幅 + 大头像（带充值等级头像框和创作者徽章）+ 名字 + 等级标签 + 登录方式（邮箱只露前几位），
     一行数据（作品 / 已发布 / 游玩 / 获赞），一排圆角按钮（💎 钻石 · 📣 我的推广 · 🖼 头像框 · ⚙️ 账号管理）。
     原来的账号卡、钻石卡、推广卡收进这些按钮里（账号管理点开还是原来的登出 / 退出所有设备 / 删除账号）；
     现在没有会员，钻石卡里的 MIRU+ 一行不再显示。下面「故事与关系」「我的身份」等原有内容全部保留。 */
(function () {
  "use strict";
  const zh = () => (typeof CL === "function" ? CL() === "zh" : true);
  const T = (a, b) => zh() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  let st = null, stAt = 0, badge = null;
  async function loadStats() {
    if (st && Date.now() - stAt < 120000) return st;
    try { const r = await capi("/works?mine=1"); const L = (r && r.ok && r.j && r.j.works) || []; st = { pub: L.filter(x => x.status === "live").length, plays: L.reduce((a, x) => a + (Number(x.plays) || 0), 0), likes: L.reduce((a, x) => a + (Number(x.likes) || 0), 0) }; stAt = Date.now(); } catch (_) {}
    try { if (window.FR265) badge = await FR265.me(); } catch (_) {}
    return st;
  }
  const maskMail = s => s.replace(/([A-Za-z0-9._%+-]{1,4})[A-Za-z0-9._%+-]*(@[A-Za-z0-9.-]+)/g, "$1•••$2");
  function mine() { try { const W = (S.mine && S.mine.worlds) || {}; return Object.keys(W).filter(id => W[id] && !W[id].official && !W[id].community).length; } catch (_) { return 0; } }
  function paint() {
    const m = document.querySelector("#s-main .me12"); if (!m) return;
    const acct = m.querySelector(":scope>.acct68"); if (!acct) return;
    let h = m.querySelector(":scope>.me267");
    const name = (acct.querySelector(".grow b") || {}).textContent || T("我", "Me");
    const line = maskMail(((acct.querySelector(".grow p") || {}).textContent || "").trim());
    const sig = [name, line, S.keys, st && st.pub, st && st.plays, badge && badge.v, badge && badge.a ? String(badge.a).length + String(badge.a).slice(-12) : "", badge && badge.bn ? String(badge.bn).length + String(badge.bn).slice(-12) : "", mine(), document.body.classList.contains("me267acct")].join("|");
    if (h && h.dataset.sig === sig) return;
    if (!h) { h = document.createElement("div"); h.className = "me267"; m.insertBefore(h, m.firstChild); }
    h.dataset.sig = sig;
    const b = badge || { v: 0 };
    const av = window.FR265 ? FR265.av(name, b, 84) : '<span class="av0">' + E(name.charAt(0)) + "</span>";
    const vt = b.v ? '<span class="tag v">V' + b.v + " " + (["", "铜", "银", "金", "铂金", "钻石", "传说"][b.v]) + "</span>" : "";
    const ct = b.c ? '<span class="tag c">' + E(b.ci || "") + " Lv" + b.c + "</span>" : "";
    h.innerHTML = '<div class="bn"' + (window.BN268 ? BN268.style(b.bn) : "") + '></div><button class="bn268b" data-bn268="1">🖼 ' + T("换背景", "Cover") + '</button><div class="hd"><div class="avw" data-me267="avatar">' + av + '</div><div class="nm"><b class="' + (b.v >= 6 ? "fr265nm" : "") + '">' + E(name) + "</b>" + vt + ct + '</div><div class="ln">' + E(line) + "</div>"
      + '<div class="sts"><span><b>' + mine() + "</b> " + T("作品", "Works") + "</span><span><b>" + (st ? st.pub : "–") + "</b> " + T("已发布", "Published") + "</span><span><b>" + (st ? st.plays : "–") + "</b> " + T("游玩", "Plays") + "</span><span><b>" + (st ? st.likes : "–") + "</b> " + T("获赞", "Likes") + "</span></div>"
      + '<div class="pl"><button class="w" data-me267="wallet">💎 <b>' + (window.GX273 ? Math.round((S.keys || 0) * GX273 * 10) / 10 : (S.keys || 0)) + '</b><i>' + T("储值", "Top up") + '</i></button><button data-me267="promo">📣 ' + T("我的推广", "Promote") + '</button><button data-me267="frame">🖼 ' + T("头像框", "Frames") + '</button><button data-me267="acct">⚙️ ' + T("账号管理", "Account") + "</button></div></div>";
  }
  window.addEventListener("click", e => {
    const x = e.target.closest && e.target.closest("[data-me267]"); if (!x) return;
    e.preventDefault(); e.stopPropagation(); const k = x.dataset.me267;
    if (k === "wallet") { const b = document.querySelector(".me12 [data-keysadd]"); if (b) b.click(); else try { paySheet(); } catch (_) {} }
    else if (k === "promo") { const b = document.querySelector(".me12 [data-pr167me]"); if (b) b.click(); }
    else if (k === "frame") { try { window.FR265 && FR265.gallery(); } catch (_) {} }
    else if (k === "acct") { document.body.classList.toggle("me267acct"); const a = document.querySelector(".me12 .acct68"); if (a) { a.classList.add("open"); if (document.body.classList.contains("me267acct")) a.scrollIntoView({ behavior: "smooth", block: "center" }); } paint(); }
  }, true);
  const css = document.createElement("style");
  css.textContent = ".me12>.me267{order:-10}"
    + "body:not(.me267acct) .me12>.acct68,.me12>.me-wallet,.me12>.pr167card{display:none!important}body.me267acct .me12>.acct68{order:-9}"
    + ".me267{position:relative;margin:-6px -16px 6px;padding:0 16px 6px}.me267 .bn{position:absolute;left:0;right:0;top:0;height:150px;background:radial-gradient(120% 90% at 15% 0%,rgba(158,123,255,.5),transparent 60%),radial-gradient(90% 80% at 95% 10%,rgba(255,140,180,.32),transparent 60%),linear-gradient(180deg,#2a2240,transparent);pointer-events:none;-webkit-mask-image:linear-gradient(#000 60%,transparent);mask-image:linear-gradient(#000 60%,transparent)}"
    + ".me267 .hd{position:relative;padding-top:70px}.me267 .avw{display:inline-block;cursor:pointer;padding:6px}.me267 .avw .fr265{margin:0}.me267 .avw .fr265>i{border:3px solid var(--bg,#0d0b12)}"
    + ".me267 .nm{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:8px}.me267 .nm>b{font-size:24px;letter-spacing:.01em}.me267 .tag{font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:999px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06)}.me267 .tag.v{border-color:rgba(232,185,138,.5);color:#f3cf9f}"
    + ".me267 .ln{font-size:12.5px;opacity:.55;margin-top:4px;word-break:break-all}"
    + ".me267 .sts{display:flex;gap:18px;margin-top:14px;font-size:13px;opacity:.85;flex-wrap:wrap}.me267 .sts b{font-size:17px;margin-right:2px}"
    + ".me267 .pl{display:flex;gap:8px;margin-top:16px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}.me267 .pl button{flex:none;width:auto!important;display:flex;align-items:center;gap:6px;padding:10px 15px;border-radius:999px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);color:inherit;font-size:14px;font-weight:600}"
    + ".me267 .pl .w{background:rgba(158,123,255,.22);border-color:rgba(158,123,255,.6)}.me267 .pl .w i{font-style:normal;font-size:12px;opacity:.8;margin-left:2px;padding-left:8px;border-left:1px solid rgba(255,255,255,.25)}";
  document.head.appendChild(css);
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; if (document.querySelector("#s-main .me12")) { paint(); if (!st || Date.now() - stAt > 120000) loadStats().then(paint); } }, 250); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
})();


/* ===== 2026-12-04 自定义头像（av268）=====
   老板：点头像得能上传自己的头像；另外做一些好看的模板，直接选也行。
   ⇒ 「我的」页大头像、作者中心大头像点一下 → 「更换头像」：📷 上传照片（自动裁成正方形、压到很小）/ 20 个模板 / 恢复默认，
     预览里直接带上自己的头像框和创作者徽章。存到账号上（users.avatar），评论区里别人也能看到。头像框等级一览挪到「🖼 头像框」按钮。
   同时：「情侣房」「你的恋爱人格」两张卡有用户反馈点不进去（我这边复现不出来）⇒ 在最外层先接住这两个点击，直接打开，不再依赖后面的监听。 */
(function () {
  "use strict";
  const zh = () => (typeof CL === "function" ? CL() === "zh" : true);
  const T = (a, b) => zh() ? a : b;
  let cur = "", b0 = null, nm = "M";
  function myName() { const a = document.querySelector(".me12 .acct68 .grow b"); return (a && a.textContent) || ((typeof persona === "function" && persona()) || {}).name || "M"; }
  function pv() { const p = document.querySelector(".av268 .pv"); if (p && window.FR265) p.innerHTML = FR265.av(nm, Object.assign({}, b0 || {}, { a: cur }), 84); document.querySelectorAll(".av268 [data-av268t]").forEach(x => x.classList.toggle("on", cur === "tpl:" + x.dataset.av268t)); }
  async function open() {
    if (!window.FR265) return;
    nm = myName(); b0 = (await FR265.me()) || { v: 0, c: 1 }; cur = b0.a || "";
    let g = ""; for (let i = 0; i < (FR265.AVT_N || 20); i++) g += '<button data-av268t="' + i + '">' + FR265.AVT(i) + "</button>";
    sheet('<div class="av268"><h3>' + T("更换头像", "Change avatar") + '</h3><div class="pv"></div>'
      + '<div class="bt"><button class="up" data-av268up="1">📷 ' + T("上传照片", "Upload photo") + '</button><button data-av268rs="1">' + T("恢复默认", "Reset") + "</button></div>"
      + "<h4>" + T("或者选一个模板", "Or pick a template") + '</h4><div class="g">' + g + "</div>"
      + '<button class="ok" data-av268ok="1">' + T("保存", "Save") + '</button><button class="fr" data-fr265g="1">🖼 ' + T("看看头像框等级", "Avatar frame levels") + '</button><input type="file" accept="image/*" hidden id="av268f"></div>');
    pv();
  }
  function crop(file) {
    return new Promise((res, rej) => {
      const u = URL.createObjectURL(file), im = new Image();
      im.onload = () => { try { const S2 = 192, c = document.createElement("canvas"); c.width = c.height = S2; const k = Math.min(im.naturalWidth, im.naturalHeight), sx = (im.naturalWidth - k) / 2, sy = (im.naturalHeight - k) / 2 * .6; c.getContext("2d").drawImage(im, sx, sy, k, k, 0, 0, S2, S2); let q = .86, d = c.toDataURL("image/jpeg", q); while (d.length > 56000 && q > .4) { q -= .12; d = c.toDataURL("image/jpeg", q); } URL.revokeObjectURL(u); res(d); } catch (e) { rej(e); } };
      im.onerror = () => { URL.revokeObjectURL(u); rej(new Error("img")); }; im.src = u;
    });
  }
  async function save() {
    const btn = document.querySelector("[data-av268ok]"); if (btn) { btn.disabled = true; btn.textContent = "…"; }
    let ok = false; try { const r = await capi("/auth", { json: { op: "avatar", avatar: cur || null } }); ok = !!(r && r.ok); } catch (_) {}
    if (!ok) { if (btn) { btn.disabled = false; btn.textContent = T("保存", "Save"); } toast(T("保存失败，请确认已登录后再试", "Couldn't save — please sign in and try again")); return; }
    FR265.setMine(cur); try { closeSheet(); } catch (_) {}
    const b = Object.assign({}, b0 || {}, { a: cur });
    document.querySelectorAll("#au262p .av.fr").forEach(x => { x.innerHTML = FR265.av(nm, b, 84); });
    const h = document.querySelector(".me267"); if (h) h.dataset.sig = "";
    toast(T("头像已更新", "Avatar updated"));
  }
  window.addEventListener("click", e => {
    const t = e.target; if (!t.closest) return;
    /* 情侣房 / 恋爱人格：最外层直接打开 */
    if (t.closest("[data-couple]") && typeof coupleRoom === "function") { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); try { coupleRoom(); } catch (err) { console.warn(err); } return; }
    if (t.closest("[data-lplist96]") && typeof lpList96 === "function") { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); try { lpList96(); } catch (err) { console.warn(err); } return; }
    if (t.closest('[data-me267="avatar"], #au262p .av')) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); open(); return; }
    let x;
    if ((x = t.closest("[data-av268t]"))) { e.preventDefault(); cur = "tpl:" + x.dataset.av268t; pv(); return; }
    if (t.closest("[data-av268rs]")) { e.preventDefault(); cur = ""; pv(); return; }
    if (t.closest("[data-av268up]")) { e.preventDefault(); const f = document.getElementById("av268f"); if (f) { f.value = ""; f.click(); } return; }
    if (t.closest("[data-av268ok]")) { e.preventDefault(); save(); return; }
  }, true);
  document.addEventListener("change", async e => {
    if (!e.target || e.target.id !== "av268f") return; const f = e.target.files && e.target.files[0]; if (!f) return;
    try { cur = await crop(f); pv(); } catch (_) { toast(T("这张图读不出来，换一张试试", "Couldn't read that image")); }
  });
  const st = document.createElement("style");
  st.textContent = ".av268{display:flex;flex-direction:column;gap:12px}.av268 h3{margin:0;font-size:19px}.av268 h4{margin:4px 0 0;font-size:13.5px;opacity:.7}"
    + ".av268 .pv{display:flex;justify-content:center;padding:18px 0 8px}.av268 .pv .fr265{margin:0}"
    + ".av268 .bt{display:flex;gap:8px}.av268 .bt button{flex:1;padding:12px;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:inherit;font-size:14.5px;font-weight:700}.av268 .bt .up{background:linear-gradient(135deg,rgba(158,123,255,.35),rgba(255,143,184,.3));border-color:rgba(200,160,255,.55)}"
    + ".av268 .g{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}.av268 .g button{aspect-ratio:1;max-width:100%;padding:0;border-radius:50%;overflow:hidden;border:2px solid transparent;background:none;transition:transform .15s}.av268 .g button svg{display:block;width:100%;height:100%}.av268 .g button.on{border-color:#ffd36b;box-shadow:0 0 0 3px rgba(255,211,107,.3);transform:scale(1.06)}"
    + ".av268 .ok{padding:13px;border-radius:999px;border:0;background:linear-gradient(135deg,#9e7bff,#ff8fb8);color:#fff;font-size:15.5px;font-weight:800}.av268 .ok:disabled{opacity:.6}.av268 .fr{background:none;border:0;color:inherit;opacity:.7;font-size:13.5px;padding:4px}";
  document.head.appendChild(st);
  /* ---- 「我的」页顶部背景（老板：背景也可以换，做一些模板，用户也能上传自己的照片） ---- */
  const BNT = [
    ["url(/art/ui/b1.webp)", "星夜"], ["url(/art/ui/b2.webp)", "樱花"], ["url(/art/ui/b3.webp)", "海上日落"],
    ["radial-gradient(80% 120% at 20% 0%,rgba(110,255,200,.55),transparent 60%),radial-gradient(70% 120% at 85% 10%,rgba(150,110,255,.6),transparent 60%),linear-gradient(180deg,#0b1430,#141022)", "极光"],
    ["radial-gradient(90% 130% at 80% 0%,rgba(255,60,110,.55),transparent 60%),radial-gradient(60% 100% at 10% 20%,rgba(120,0,40,.7),transparent 60%),linear-gradient(180deg,#2a0612,#120509)", "玫瑰"],
    ["radial-gradient(70% 120% at 15% 10%,rgba(255,60,200,.6),transparent 55%),radial-gradient(70% 120% at 90% 0%,rgba(0,230,255,.5),transparent 55%),linear-gradient(180deg,#140a2e,#0a0816)", "霓虹"],
    ["radial-gradient(90% 140% at 50% 0%,rgba(255,210,120,.6),transparent 60%),linear-gradient(120deg,#2a1d08,#0e0b06 60%,#3a2a0c)", "鎏金"],
    ["radial-gradient(80% 130% at 30% 0%,rgba(120,200,255,.55),transparent 60%),radial-gradient(60% 120% at 90% 20%,rgba(60,90,255,.5),transparent 60%),linear-gradient(180deg,#071a33,#060c18)", "深海"],
    ["radial-gradient(80% 130% at 20% 0%,rgba(255,190,220,.6),transparent 60%),radial-gradient(70% 120% at 85% 0%,rgba(200,170,255,.55),transparent 60%),linear-gradient(180deg,#3a2440,#181020)", "棉花糖"]
  ];
  function bnCss(v) { v = String(v || ""); if (/^tpl:\d+$/.test(v)) { const t = BNT[+v.slice(4)]; return t ? t[0] : ""; } if (/^data:image\/[a-z]+;base64,[A-Za-z0-9+/=]+$/.test(v)) return 'url("' + v + '")'; return ""; }
  function bnStyle(v) { const c = bnCss(v); return c ? ' style="background:' + c.replace(/"/g, "&quot;") + ' center/cover no-repeat"' : ""; }
  let bcur = "";
  function bpv() { const p = document.querySelector(".bn268 .pv"); if (p) { const c = bnCss(bcur); p.style.background = c ? c + " center/cover no-repeat" : ""; p.classList.toggle("df", !c); } document.querySelectorAll(".bn268 [data-bn268t]").forEach(x => x.classList.toggle("on", bcur === "tpl:" + x.dataset.bn268t)); }
  async function bopen() {
    const b = window.FR265 ? ((await FR265.me()) || {}) : {}; bcur = b.bn || "";
    sheet('<div class="bn268 av268"><h3>' + T("更换背景", "Change cover") + '</h3><div class="pv"></div><div class="bt"><button class="up" data-bn268up="1">📷 ' + T("上传照片", "Upload photo") + '</button><button data-bn268rs="1">' + T("恢复默认", "Reset") + "</button></div><h4>" + T("或者选一个模板", "Or pick a template") + '</h4><div class="g2">'
      + BNT.map((t, i) => '<button data-bn268t="' + i + '" style="background:' + t[0].replace(/"/g, "&quot;") + ' center/cover no-repeat"><span>' + (zh() ? t[1] : "") + "</span></button>").join("") + '</div><button class="ok" data-bn268ok="1">' + T("保存", "Save") + '</button><input type="file" accept="image/*" hidden id="bn268f"></div>');
    bpv();
  }
  function bcrop(file) {
    return new Promise((res, rej) => { const u = URL.createObjectURL(file), im = new Image(); im.onload = () => { try { const W = 900, H = 330, c = document.createElement("canvas"); c.width = W; c.height = H; const r = Math.max(W / im.naturalWidth, H / im.naturalHeight), w = W / r, h = H / r; c.getContext("2d").drawImage(im, (im.naturalWidth - w) / 2, (im.naturalHeight - h) / 2, w, h, 0, 0, W, H); let q = .82, d = c.toDataURL("image/jpeg", q); while (d.length > 115000 && q > .35) { q -= .1; d = c.toDataURL("image/jpeg", q); } URL.revokeObjectURL(u); res(d); } catch (e) { rej(e); } }; im.onerror = () => { URL.revokeObjectURL(u); rej(new Error("img")); }; im.src = u; });
  }
  async function bsave() {
    const btn = document.querySelector("[data-bn268ok]"); if (btn) { btn.disabled = true; btn.textContent = "…"; }
    let ok = false; try { const r = await capi("/social", { json: { op: "banner", v: bcur || null } }); ok = !!(r && r.ok); } catch (_) {}
    if (!ok) { if (btn) { btn.disabled = false; btn.textContent = T("保存", "Save"); } toast(T("保存失败，请确认已登录后再试", "Couldn't save — please sign in and try again")); return; }
    try { const m = await FR265.me(); if (m) m.bn = bcur || null; } catch (_) {}
    try { closeSheet(); } catch (_) {}
    const bn = document.querySelector(".me267 .bn"); if (bn) { const c = bnCss(bcur); bn.style.background = c ? c + " center/cover no-repeat" : ""; }
    const h = document.querySelector(".me267"); if (h) h.dataset.sig = "";
    toast(T("背景已更新", "Cover updated"));
  }
  window.addEventListener("click", e => {
    const t = e.target; if (!t.closest) return; let x;
    if (t.closest("[data-bn268]")) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); bopen(); return; }
    if ((x = t.closest("[data-bn268t]"))) { e.preventDefault(); bcur = "tpl:" + x.dataset.bn268t; bpv(); return; }
    if (t.closest("[data-bn268rs]")) { e.preventDefault(); bcur = ""; bpv(); return; }
    if (t.closest("[data-bn268up]")) { e.preventDefault(); const f = document.getElementById("bn268f"); if (f) { f.value = ""; f.click(); } return; }
    if (t.closest("[data-bn268ok]")) { e.preventDefault(); bsave(); return; }
  }, true);
  document.addEventListener("change", async e => { if (!e.target || e.target.id !== "bn268f") return; const f = e.target.files && e.target.files[0]; if (!f) return; try { bcur = await bcrop(f); bpv(); } catch (_) { toast(T("这张图读不出来，换一张试试", "Couldn't read that image")); } });
  const st2 = document.createElement("style");
  st2.textContent = ".bn268 .pv{height:120px;border-radius:16px;border:1px solid rgba(255,255,255,.12);background-size:cover;background-position:center}.bn268 .pv.df{background:radial-gradient(120% 90% at 15% 0%,rgba(158,123,255,.5),transparent 60%),radial-gradient(90% 80% at 95% 10%,rgba(255,140,180,.32),transparent 60%),linear-gradient(180deg,#2a2240,#14111b)}"
    + ".bn268 .g2{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.bn268 .g2 button{aspect-ratio:2.2;border-radius:12px;border:2px solid transparent;position:relative;overflow:hidden;padding:0}.bn268 .g2 button span{position:absolute;left:6px;bottom:4px;font-size:11px;color:#fff;text-shadow:0 1px 3px #000;font-weight:700}.bn268 .g2 button.on{border-color:#ffd36b;box-shadow:0 0 0 3px rgba(255,211,107,.3)}"
    + ".me267 .bn268b{position:absolute;right:12px;top:10px;z-index:3;padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:rgba(0,0,0,.35);color:#fff;font-size:12.5px;font-weight:600;backdrop-filter:blur(6px);width:auto!important}"
    + ".me267 .bn{height:170px!important}.me267 .hd{display:flex;flex-direction:column;align-items:center;text-align:center;padding-top:62px!important}.me267 .nm,.me267 .sts{justify-content:center}.me267 .pl{align-self:stretch}";
  document.head.appendChild(st2);
  window.BN268 = { open: bopen, style: bnStyle };
  window.AV268 = { open };
})();


/* ===== 2026-12-03 文游模式（wy262）=====
   老板 / 创作者反馈：别家（传统文游）一次一大段，旁白和台词穿插着看很过瘾；我们一句一个气泡，沉浸感差。
   ⇒ 新增「📜 文游模式」（2026-12-04 起默认关）：同一轮里 AI 出的旁白、动作、各角色台词连成一整张半透明长卷——
     旁白是正常字，台词加粗带引号，多人时台词前面小字标名字；头像和每条下面的小按钮收起来，只在这一轮最后一段显示。
     玩家自己的话照旧是右边的气泡，所以一轮一轮分得清。顶栏「📜 / 💬」随时切回原来的气泡样式。只改显示，不改内容和存档。 */
(function () {
  "use strict";
  const zh = () => (typeof CL === "function" ? CL() === "zh" : true);
  /* 2026-12-04 老板：普通版本远远不如以前好看 ⇒ 默认改回原来的气泡样式；文游模式要在顶栏 💬/📜 自己打开（换了新键，所有人先回到气泡） */
  const KEY = "miru_wy262b";
  let on = false; try { on = localStorage.getItem(KEY) === "1"; } catch (_) {}
  const apply = () => { document.body.classList.toggle("wy262", on); const b = document.querySelector(".wy262b"); if (b) { b.textContent = on ? "📜" : "💬"; b.title = on ? (zh() ? "文游模式（点一下换成气泡）" : "Novel mode") : (zh() ? "气泡模式（点一下换成文游长卷）" : "Bubble mode"); } };
  function btn() {
    try {
      const head = document.querySelector("#s-chat .chead"); if (!head || head.querySelector(".wy262b")) return;
      const row = head.querySelector(".row") || head, last = row.lastElementChild;
      const b = document.createElement("button"); b.className = "wy262b"; b.setAttribute("data-wy262", "1");
      if (last && row !== head) row.insertBefore(b, last); else row.appendChild(b);
      apply();
    } catch (_) {}
  }
  window.addEventListener("click", e => {
    if (!e.target.closest || !e.target.closest("[data-wy262]")) return;
    e.preventDefault(); e.stopPropagation(); on = !on; try { localStorage.setItem(KEY, on ? "1" : "0"); } catch (_) {} apply();
    /* card279：有作者美化的作品由作者的两套样式切换 */
    { let r = 0; try { r = window.__sk263apply ? window.__sk263apply() : 0; } catch (_) {} if (r === 1) { try { toast(zh() ? "这部作品用的是作者做的美化样式（作者没有单独做文游版）" : "This story uses the creator's own style"); } catch (_) {} return; } if (r === 2) { try { toast(on ? (zh() ? "📜 作者的文游样式" : "Creator's novel style") : (zh() ? "💬 作者的气泡样式" : "Creator's bubble style")); } catch (_) {} return; } }
    try { if (typeof toast === "function") toast(on ? (zh() ? "📜 文游模式：一轮连成一整段" : "Novel mode") : (zh() ? "💬 气泡模式" : "Bubble mode")); } catch (_) {}
  }, true);
  const P = "body.wy262 #s-chat #msgs > ";
  const AI = ":is(.m-row:not(.me),.m-narr,.m-act,.m-react,.m-box.ctx)";
  const st = document.createElement("style");
  st.textContent = ".wy262b{background:none;border:1px solid rgba(255,255,255,.22);color:inherit;border-radius:999px;padding:2px 9px;font-size:14px;margin-left:6px;flex:none}"
    + P + AI + "{margin:0!important;padding:7px 20px!important;background:rgba(28,22,30,.62)!important;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-radius:0!important;border:0!important;box-shadow:none!important;max-width:100%!important;width:auto!important;font-size:15.5px;line-height:1.85;color:rgba(246,240,244,.86)!important;font-style:normal!important;opacity:1!important}"
    + P + ":is(.m-row.me) + " + AI + "," + P + AI + ":first-child{border-radius:18px 18px 0 0!important;padding-top:16px!important;margin-top:12px!important}"
    + P + AI + ":has(+ .m-row.me)," + P + AI + ":last-child{border-radius:0 0 18px 18px!important;padding-bottom:14px!important;margin-bottom:12px!important}"
    + P + ":is(.m-row.me) + " + AI + ":has(+ .m-row.me)," + P + AI + ":first-child:last-child{border-radius:18px!important}"
    + P + ".m-row:not(.me){display:block!important}"
    + P + ".m-row:not(.me) > .av{display:none!important}"
    + "body.wy262 #s-chat #msgs{gap:0!important}" + P + AI + "{text-align:left!important}"
    /* card281 · 老板：文游模式下玩家的气泡、约定卡片、心声这些全挤在一起 —— gap 清零是给 AI 长卷用的，其它东西要留出间距 */
    + P + ".m-row.me{margin:8px 0!important}" + P + ":not(.m-row,.m-narr,.m-act,.m-react,.m-box.ctx,#p270){margin-top:8px!important;margin-bottom:8px!important}"
    + P + ".m-row:not(.me) .bub.bubble[data-l190]," + P + ".m-row:not(.me) .bub{background:transparent!important;background-image:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;max-width:100%!important;backdrop-filter:none!important}"
    + P + ".m-row:not(.me) .bubn{display:inline!important;font-size:11.5px;opacity:.55;margin-right:6px;font-weight:600;letter-spacing:.02em}"
    + P + ".m-row:not(.me) .bac{display:inline;margin:0!important;color:#FFF8F2!important;font-weight:700}"
    + P + ".m-row:not(.me) .bac b{font-weight:700}"
    + P + AI + ":not(:last-child):not(:has(+ .m-row.me)) :is(.bt86,.rg73){display:none!important}"
    + P + AI + " :is(.bt86,.rg73){opacity:.6;margin-top:6px}"
    + P + ".m-react{font-size:14px!important;color:rgba(246,240,244,.7)!important}"
    /* 2026-12-04 老板：文游模式好丑 —— 半透明底在花背景上看不清、一截截深浅不一、名字太淡。
       改成一整张实色深底卷轴（左右留边、圆角、顶上一道金线），字全不透明；名字单独一行金色小字，台词亮白加粗，动作斜体，旁白正常字。 */
    + P + AI + "{background:rgba(18,13,22,.9)!important;margin:0 10px!important;padding:8px 18px!important;color:#F4EEF2!important;opacity:1!important;filter:none!important;-webkit-mask-image:none!important;mask-image:none!important;font-size:15.5px!important;line-height:1.9!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}"
    + P + AI + " *{opacity:1!important}"
    + P + ".m-row:not(.me) .bubn{display:block!important;font-size:11.5px!important;color:#E8B98A!important;opacity:1!important;margin:2px 0 0!important;font-weight:700;letter-spacing:.04em}"
    + P + ".m-row:not(.me) .bub{color:#FFF7EE!important;font-weight:600;font-size:15.5px!important;line-height:1.85!important}"
    + P + ".m-act{font-style:italic!important;color:#D9CCE0!important}"
    + P + ".m-narr," + P + ".m-react{color:#E9E2EC!important;font-weight:400}"
    + P + ":not(.m-row:not(.me),.m-narr,.m-act,.m-react,.m-box.ctx) + " + AI + "," + P + AI + ":first-child{margin-top:14px!important;padding-top:16px!important;border-radius:18px 18px 0 0!important;border-top:1px solid rgba(232,185,138,.25)!important}"
    + P + AI + ":has(+ :not(.m-row:not(.me),.m-narr,.m-act,.m-react,.m-box.ctx))," + P + AI + ":last-child{margin-bottom:14px!important;padding-bottom:16px!important;border-radius:0 0 18px 18px!important}"
    + P + ":not(.m-row:not(.me),.m-narr,.m-act,.m-react,.m-box.ctx) + " + AI + ":has(+ :not(.m-row:not(.me),.m-narr,.m-act,.m-react,.m-box.ctx))," + P + AI + ":first-child:last-child{border-radius:18px!important}"
    /* 2026-12-04 老板：模拟器那边也要接进文游长卷 —— 模拟器 / 自由模式里 AI 的纯旁白是 .m-box.ctx（里面一段段 .bn），
       开了「作品旁白」的剧还会把每段做成带「旁白」小标题的深色卡片（narrative135）。文游模式下这些都并进同一张长卷：去掉卡片底色、左边线和「旁白」标签，旁白就是正文。 */
    + P + ".m-box.ctx{display:block!important}"
    + P + ".m-narr.narrative135{font-family:inherit!important;font-style:normal!important;color:#E9E2EC!important;font-size:15.5px!important;line-height:1.9!important}"   /* 2026-12-05 老板：文游模式下旁白是衬线字、直接压在图上，很乱 ⇒ 旁白留在深色长卷里，字体和台词统一 */
    + P + ".m-box.ctx :is(.bn,.bth,.bac,.bn.narrative135){background:transparent!important;border:0!important;border-radius:0!important;padding:0!important;margin:0 0 .55em!important;box-shadow:none!important;max-width:100%!important;color:#E9E2EC!important;font-style:normal!important;font-size:15.5px!important;line-height:1.9!important}"
    + P + ".m-box.ctx :is(.bn,.bth,.bac):last-child{margin-bottom:0!important}"
    + P + ".m-box.ctx .bac{color:#FFF7EE!important;font-weight:600}"
    + P + ".m-box.ctx .bth{font-style:italic!important;color:#D9CCE0!important}"
    + "body.wy262 #s-chat #msgs .narrative135-label{display:none!important}"
    /* 2026-12-05 老板：剧本页背景图上的旁白是直接压在图上的字，看不清 ⇒ 所有模式下旁白都加一层文字阴影 */
    + "#s-chat #msgs :is(.m-narr,.m-box.ctx .bn,.m-act){text-shadow:0 0 2px rgba(0,0,0,.95),0 1px 3px rgba(0,0,0,.9),0 0 12px rgba(0,0,0,.75)}";
  document.head.appendChild(st);
  apply();
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; btn(); }, 300); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
})();

/* ===== 2026-12-04 被挡住的视频自动暂停（vid269）=====
   老板：做模拟器的时候，首页推荐的短剧一直在后台播，有声音。
   ⇒ 每秒看一次：正在播的视频如果被别的界面盖住（编辑器、游戏、弹窗）、或者根本不在屏幕上、或者网页切到后台，就暂停；
     重新露出来时，只恢复由这里暂停的那几个。全屏过场视频本身就在最上层，不受影响。 */
(function () {
  "use strict";
  const mine = new Set();
  function covered(v) {
    try {
      if (document.visibilityState !== "visible") return true;
      const r = v.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return true;
      const x = Math.min(Math.max(r.left + r.width / 2, 0), innerWidth - 1), y = Math.min(Math.max(r.top + r.height / 2, 0), innerHeight - 1);
      if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return true;
      const el = document.elementFromPoint(x, y); if (!el) return true;
      const card = v.closest(".fcard,.hk64s,.m-row,.sheet,article,section") || v.parentElement;
      return !(el === v || v.contains(el) || (card && card.contains(el)));
    } catch (_) { return false; }
  }
  function tick() {
    try {
      document.querySelectorAll("video").forEach(v => {
        if (!v.paused && !v.ended) { if (covered(v)) { try { v.pause(); mine.add(v); } catch (_) {} } }
        else if (mine.has(v)) { if (!v.isConnected) { mine.delete(v); return; } if (!covered(v)) { mine.delete(v); try { v.play().catch(() => {}); } catch (_) {} } }
      });
    } catch (_) {}
  }
  setInterval(tick, 1000);
  document.addEventListener("visibilitychange", tick);
})();

/* ===== 2026-12-03 网页充值加「加密货币支付」（pay250 · NOWPayments）=====
   老板：Xsolla 一直审核不通过，先把 NOWPayments 接上。
   ⇒ 网页版点钻石包：服务器配好 NOWPayments 后弹出选择 ——「💳 银行卡 / 钱包」（原来的 Xsolla 流程）和「🪙 加密货币」（USDT / BTC / ETH 等）；
     Xsolla 还没开通时直接走加密货币。付款页在新标签页打开；付完 NOWPayments 回调服务器、服务器向 NOWPayments 核实后才发钻，
     这里每 6 秒查一次余额，到账提示；回到网站（?np=done）时也会主动查一次。服务器没配 NOWPayments（501）时完全不出现，保持原样。 */
(function () {
  "use strict";
  if (typeof capi !== "function") return;
  const zh = () => (typeof CL === "function" ? CL() === "zh" : true);
  const T = (a, b) => zh() ? a : b;
  let npOn = null, poll = null, ORIG = null; /* ORIG = 原来的 Xsolla 流程 */
  async function probe() { if (npOn !== null) return npOn; try { const r = await capi("/nowpay", { json: { op: "ping" } }); npOn = !(r && r.status === 501); } catch (_) { npOn = false; } return npOn; }
  async function sync() {
    try {
      const r = await capi("/wallet");
      if (r && r.ok && r.j && typeof r.j.gems === "number") {
        const cc = cloudInfo(), before = Number(cc.known);
        cc.known = r.j.gems; S.keys = r.j.gems; save(); if (typeof keysChip === "function") keysChip();
        if (Number.isFinite(before) && r.j.gems > before) { toast(T("充值成功 · 💎 ", "Top-up done · 💎 ") + r.j.gems); return true; }
      }
    } catch (_) {}
    return false;
  }
  /* 各币种最低付款额（服务器 /nowpay?r=min，缓存 10 分钟）：USDT-TRC20 起付约 $10，小额礼包提示改选 BSC 等 */
  const USD = { gems_5: 0.99, gems_16: 2.99, gems_28: 4.99, gems_60: 9.99, gems_125: 19.99, gems_330: 49.99, gems_700: 99.99 };
  let MINP = null;
  function minTrc() { if (!MINP) MINP = capi("/nowpay?r=min").then(r => { const c = r && r.j && r.j.coins && r.j.coins.usdttrc20; return c && c.usd ? Math.ceil(c.usd * 100) / 100 : 10.69; }).catch(() => 10.69); return MINP; }
  function tipHTML(m, sku) { const p = USD[sku]; const low = !p || p < m; return '<p class="faint" data-np250tip="1" style="margin:0;font-size:12px;line-height:1.6;color:' + (low ? "#F0B77E" : "inherit") + '">' + T("⚠️ USDT 波场（TRC20）需 $" + m.toFixed(2) + " 以上" + (low ? "，这个礼包请选 USDT-BSC、USDT-ERC20、ETH、SOL 等其他币种" : "") + "。", "⚠️ USDT on TRON (TRC20) needs at least $" + m.toFixed(2) + (low ? " — for this pack choose USDT-BSC, USDT-ERC20, ETH, SOL or another coin" : "") + ".") + "</p>"; }
  function watch() { if (poll) clearInterval(poll); let n = 0; poll = setInterval(async () => { n++; if ((await sync()) || n > 200) { clearInterval(poll); poll = null; } }, 6000); }
  async function crypto(sku) {
    const c = typeof cloudInfo === "function" ? cloudInfo() : {};
    if (!c.token) { toast(T("请先登录账号再充值", "Please sign in to top up")); return; }
    let w = null; try { w = window.open("", "_blank"); } catch (_) {}
    toast(T("正在打开加密货币付款页…", "Opening crypto checkout…"));
    const r = await capi("/nowpay", { json: { op: "create", sku } });
    if (!r.ok || !r.j || !r.j.url) { try { if (w) w.close(); } catch (_) {} toast(T("下单失败：", "Checkout failed: ") + ((r.j && (r.j.detail || r.j.error)) || r.status)); return; }
    try { track && track("np_open", { sku }); } catch (_) {}
    if (w && !w.closed) { w.location.href = r.j.url; watch(); } else location.href = r.j.url;
  }
  const install = () => {
    const X = window.__webpay; if (typeof X !== "function" || X.__np) return;
    ORIG = X;
    const wrapped = async function (sku, n) {
      /* 2026-12-04 不再先等服务器回话再弹窗（网络慢时要等 20 多秒，用户以为点了没反应）：已知没开加密货币就直接走原来的；
         否则马上弹出选择窗口，后台再确认，确认没开就把「加密货币」按钮去掉。 */
      if (npOn === false) return X.apply(this, arguments);
      if (npOn === null) probe().then(v => { if (!v) { const el = document.querySelector('.sheet [data-np250="crypto"]'); if (el) { const t = document.querySelector("[data-np250tip]"); el.remove(); if (t) t.remove(); } } });
      try {
        sheet('<div class="stack" style="gap:10px"><h3 style="margin:0">💎 ' + (n || "") + ' · ' + T("选择付款方式", "Choose how to pay") + '</h3>'
          + '<button class="btn btn-p btn-block" data-np250="card" data-sku="' + sku + '">💳 ' + T("银行卡 / 钱包", "Card / wallet") + '</button>'
          + "</div>");   /* 2026-12-06 老板：加密货币暂时隐藏（按钮、提示都不显示；要恢复就把这三行加回来） */
        minTrc().then(m => { const el = document.querySelector("[data-np250tip]"); if (el) el.outerHTML = tipHTML(m, sku); });
      } catch (_) { crypto(sku); }
    };
    wrapped.__np = 1; window.__webpay = wrapped;
  };
  install(); setTimeout(install, 1500); setTimeout(install, 5000);
  setTimeout(() => { try { if (cloudInfo().token) probe(); } catch (_) {} }, 6000);
  window.addEventListener("click", e => {
    const x = e.target && e.target.closest && e.target.closest("[data-np250]"); if (!x) return;
    e.preventDefault(); e.stopPropagation(); try { closeSheet(); } catch (_) {}
    const sku = x.dataset.sku;
    if (x.dataset.np250 === "crypto") crypto(sku);
    else { try { ORIG && ORIG(sku); } catch (_) {} }
  }, true);
  try { if (/[?&]np=done/.test(location.search)) { history.replaceState(null, "", location.pathname + location.hash); setTimeout(() => { sync(); watch(); }, 1500); } } catch (_) {}
})();

/* ===== 2026-12-03 游戏能被搜到 + 用户角色卡上发现页（按热度加权）（card251）=====
   老板：「做好的游戏发布到哪里、用户怎么找到 —— 搜索加游戏分类；用户角色卡上发现页，按热度加权：玩得越多越容易被刷到」。
   ⇒ ① 发现页顶部「故事 / 角色」旁边多一个「🎮 游戏」：所有已发布的游戏（可搜索）；搜索框搜故事时，匹配的游戏单独列在最上面。
     ② 创作页「🎭 我的角色卡」：自己建的角色卡点「🌐 发布到发现页」（可以先「仅自己可见」，公开会先审核）；
        发现页「角色」里最上面一排「🔥 社区角色」，服务器按热度排：最近 7 天打开 / 聊天次数（取对数，免得一个爆款占满）+ 聊过的人数
        + 点赞，有举报的降权；每 5 个位置留 1 个给 7 天内的新卡（约两成曝光）。
     ③ 玩家打开 / 和社区角色聊天会记一次（card_open / card_chat，同一个角色 3 分钟内只记一次聊天），作为热度。 */
(function () {
  "use strict";
  if (typeof capi !== "function") return;
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const T = (a, b) => Z() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const toastS = m => { try { toast(m); } catch (_) {} };
  const tr = (n, p) => { try { track && track(n, p || {}); } catch (_) {} };
  const css = document.createElement("style");
  css.textContent = ".c251h{display:flex;align-items:center;justify-content:space-between;padding:14px 16px 6px}.c251h b{font-size:15px}.c251row{display:flex;gap:10px;overflow-x:auto;padding:4px 16px 10px;scrollbar-width:none}.c251row::-webkit-scrollbar{display:none}"
    + ".c251c{flex:0 0 118px;text-align:left;border:0;background:none;color:inherit;font:inherit;cursor:pointer;padding:0}.c251c .im{height:158px;border-radius:14px;background:linear-gradient(160deg,#6d28d9,#db2777) center/cover no-repeat;position:relative;overflow:hidden}.c251c .im span{position:absolute;left:6px;top:6px;font-size:10.5px;padding:1px 7px;border-radius:999px;background:rgba(0,0,0,.55);color:#fff}.c251c .im em{position:absolute;inset:auto 0 0 0;padding:28px 8px 6px;font-style:normal;font-size:11px;color:#fff;background:linear-gradient(transparent,rgba(0,0,0,.7))}.c251c b{display:block;font-size:13px;margin-top:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.c251c small{display:block;opacity:.6;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"
    + ".c251g{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;padding:6px 16px 24px}.c251g .c251c{flex:none;width:auto}.c251g .c251c .im{height:auto;aspect-ratio:3/4}"
    + ".c251mine .card{display:flex;gap:10px;align-items:center}.c251mine .card .grow{flex:1;min-width:0}.c251mine .card .row2{display:flex;gap:6px;flex-wrap:wrap}";
  document.head.appendChild(css);

  /* ---------- 数据 ---------- */
  let GAMES = null, gAt = 0, CARDS = null, cAt = 0;
  async function games() { if (GAMES && Date.now() - gAt < 300000) return GAMES; try { const r = await capi("/works?feed=game&limit=200"); GAMES = (r && r.ok && r.j.works) || GAMES || []; gAt = Date.now(); } catch (_) { GAMES = GAMES || []; } return GAMES; }
  async function cards() { if (CARDS && Date.now() - cAt < 180000) return CARDS; try { const r = await capi("/works?feed=cards&limit=200"); CARDS = (r && r.ok && r.j.works) || CARDS || []; cAt = Date.now(); } catch (_) { CARDS = CARDS || []; } return CARDS; }
  const MK = () => ({ lite: T("轻量", "Lite"), deep: T("深度", "Deep"), immersive: T("沉浸", "Immersive") });
  const match = (w, q) => { if (!q) return true; q = q.toLowerCase(); return [w.title, w.hook, w.author, (w.tags || []).join(" "), w.lead && (w.lead.n && (w.lead.n.zh || w.lead.n.en || w.lead.n))].join(" ").toLowerCase().indexOf(q) >= 0; };
  const gameCard = w => '<button class="c251c" data-cwork="' + E(w.id) + '"><div class="im"' + (w.cover ? ' style="background-image:url(\'' + E(w.cover) + '\')"' : "") + "><span>🎮 " + E(MK()[w.gamekind] || T("游戏", "Game")) + "</span></div><b>" + E(w.title) + "</b><small>" + E(w.author || "") + "</small></button>";
  const leadName = w => { const n = w.lead && w.lead.n; return (n && typeof n === "object" ? (Z() ? n.zh || n.en : n.en || n.zh) : n) || w.title; };
  const cardCard = w => { const L = w.lead || {}, role = L.role && typeof L.role === "object" ? (Z() ? L.role.zh || L.role.en : L.role.en || L.role.zh) : (L.role || w.hook || ""); return '<button class="c251c" data-c251="' + E(w.id) + '"><div class="im"' + (w.cover || L.art ? ' style="background-image:url(\'' + E(w.cover || L.art) + '\')"' : "") + ">" + (w.fresh ? "<span>🌱 " + T("新卡", "New") + "</span>" : w.hot ? "<span>🔥 " + E(w.hot) + "</span>" : "") + "<em>" + E(String(role).slice(0, 40)) + "</em></div><b>" + E(leadName(w)) + "</b><small>" + E(w.author || "") + "</small></button>"; };

  /* ---------- ① 发现页「🎮 游戏」+ 搜索 ---------- */
  if (typeof renderDiscover === "function") {
    const RD = renderDiscover;
    renderDiscover = function (v) {
      const wantGames = typeof disc !== "undefined" && disc.mode === "games";
      if (wantGames) disc.mode = "stories";
      const out = RD.apply(this, arguments);
      try {
        if (wantGames) disc.mode = "games";
        const dm = v && v.querySelector && v.querySelector(".dtop .dmode");
        /* 顶部「游戏」标签先不放（老板：游戏还少，放发现页最下面）；搜索里照样能搜到游戏 */
        if (wantGames && dm) {
          dm.querySelectorAll("[data-dmode2]").forEach(b => b.classList.remove("on"));
          const top = v.querySelector(".dtop"); while (top && top.nextSibling) top.parentNode.removeChild(top.nextSibling);
          top.insertAdjacentHTML("afterend", '<div class="scroll" id="discScroll"><div class="search" style="margin-top:4px"><input id="g251q" value="' + E(disc.q || "") + '" placeholder="' + E(T("搜游戏：名字、题材、作者", "Search games")) + '"></div><div id="g251res"><p class="empty">' + T("加载中…", "Loading…") + "</p></div></div>");
          drawGames();
        }
      } catch (_) {}
      return out;
    };
    try { window.renderDiscover = renderDiscover; } catch (_) {}
  }
  async function drawGames() {
    const L = await games(); const box = document.getElementById("g251res"); if (!box) return;
    const q = ((document.getElementById("g251q") || {}).value || "").trim();
    const hit = L.filter(w => match(w, q));
    box.innerHTML = hit.length ? '<div class="c251g">' + hit.map(gameCard).join("") + "</div>" : '<p class="empty">' + (L.length ? T("没有搜到相关游戏", "No matching games") : T("还没有游戏 —— 去「创作 → 🎮 游戏创作」做第一个", "No games yet — make one in Create → Game Studio")) + "</p>";
  }
  document.addEventListener("input", e => { if (e.target && e.target.id === "g251q") { try { disc.q = e.target.value.trim(); } catch (_) {} drawGames(); } });
  window.addEventListener("click", e => {
    const x = e.target && e.target.closest && e.target.closest("[data-dm251]"); if (!x) return;
    e.preventDefault(); e.stopPropagation();
    try { disc.mode = "games"; disc.q = ""; renderDiscover(document.getElementById("tabv")); } catch (_) {}
    tr("disc_games", {});
  }, true);
  /* 搜故事时，匹配的游戏单独列在最上面；「角色」里最上面一排社区角色 */
  if (typeof renderDiscRes === "function") {
    const RR = renderDiscRes;
    renderDiscRes = function () {
      const out = RR.apply(this, arguments);
      try {
        const host = document.getElementById("discRes"); if (!host || typeof disc === "undefined") return out;
        if (disc.mode === "stories" && disc.q) games().then(L => { const h = document.getElementById("discRes"); if (!h || h.querySelector(".g251in")) return; const hit = L.filter(w => match(w, disc.q)).slice(0, 12); if (!hit.length) return; h.insertAdjacentHTML("afterbegin", '<div class="g251in"><div class="c251h"><b>🎮 ' + T("游戏", "Games") + " · " + hit.length + '</b></div><div class="c251row">' + hit.map(gameCard).join("") + "</div></div>"); });
        if (disc.mode === "chars") cards().then(L => { const h = document.getElementById("discRes"); if (!h || h.querySelector(".c251in")) return; const hit = L.filter(w => match(w, disc.q)).slice(0, 30); if (!hit.length) return; h.insertAdjacentHTML("afterbegin", '<div class="c251in"><div class="c251h"><b>🔥 ' + T("社区角色", "Community characters") + '</b></div><div class="c251row">' + hit.map(cardCard).join("") + "</div></div>"); });
      } catch (_) {}
      return out;
    };
    try { window.renderDiscRes = renderDiscRes; } catch (_) {}
  }

  /* ---------- ③ 打开社区角色：读作品 → 注册成可以聊天的角色 → 打开角色页 ---------- */
  const bi = v => (v && typeof v === "object" ? { zh: String(v.zh || v.en || ""), en: String(v.en || v.zh || "") } : { zh: String(v || ""), en: String(v || "") });
  const CARDMAP = {}; /* 角色 id → 作品 id */
  async function openCard(wid) {
    let w = null; try { const r = await capi("/works?id=" + encodeURIComponent(wid)); if (r && r.ok) w = r.j.work || r.j; } catch (_) {}
    const p = (w && w.pack) || {}, L = ((p.meta && p.meta.leads) || [])[0];
    if (!L || typeof C === "undefined" || typeof W === "undefined") return toastS(T("这个角色暂时打不开", "Can't open this character"));
    const id = "uc_" + wid.replace(/[^a-z0-9]/gi, "").slice(-12), shell = "ucw_" + wid.replace(/[^a-z0-9]/gi, "").slice(-12);
    if (!C[id]) {
      const n = bi(L.n);
      C[id] = { n: Z() ? n.zh : n.en, n94: n, age: +L.age || 25, h: "", w: shell, g: L.g === "f" ? "f" : "m", pal: ["#2B2238", "#0E0B14"], a: "charm", v: { pitch: 1, rate: 1 }, by: "@" + String(w.author_name || w.author || "creator"),
        role: bi(L.role), looks: bi(L.looks), vibe: bi(L.vibe), pitch: bi(L.pitch), solo: bi(L.solo), likes: bi(L.likes), boundary: bi(L.boundary), secret: bi(L.secret),
        tells: { zh: [], en: [] }, twist: { zh: "", en: "" }, want: { zh: "", en: "" }, fear: { zh: "", en: "" }, c251: wid };
      if (L.card270 && typeof L.card270 === "object") { C[id].card270 = L.card270; if (L.card270.examples) C[id].examples = L.card270.examples; }   /* card270：完整人设 / 开场白 / 变量 / 状态栏随卡带过来 */
      const pic = L.art || w.cover; if (pic && S.art) S.art[id] = pic;
      if (!W.some(x => x.id === shell)) W.push({ id: shell, title: bi(w.title), or: w.orient || "all", tags: [], cast: [id], c251: wid, hook: bi(w.hook || ""), stats: [w.plays || 0, w.likes || 0], status: { time: { zh: "", en: "" }, place: { zh: "", en: "" } }, lore: Array.isArray(L.lore) ? L.lore : [] });
    }
    /* card276 · 李逵：重新发布后从「我的作品」打开，聊天里还是旧的美化 / 状态栏 —— 原来只有第一次打开才写入，之后一直用缓存的旧卡 ⇒ 每次打开都用最新发布的版本 */
    try { if (L.card270 && typeof L.card270 === "object") { C[id].card270 = L.card270; if (L.card270.examples) C[id].examples = L.card270.examples; } const sw = W.find(x => x.id === shell); if (sw) { if (Array.isArray(L.lore)) sw.lore = L.lore; sw.skin263 = L.skin263 || undefined; } } catch (_) {}
    CARDMAP[id] = wid;
    tr("card_open", { wid });
    try { openChar(id); } catch (_) { try { openThread(dmThread96(id).id); } catch (__) {} }
  }
  window.addEventListener("click", e => {
    const x = e.target && e.target.closest && e.target.closest("[data-c251]"); if (!x) return;
    e.preventDefault(); e.stopPropagation(); openCard(x.dataset.c251);
  }, true);
  /* 聊天热度：社区角色的单聊每多一条消息，3 分钟内最多记一次 */
  const lastN = {}, lastT = {};
  setInterval(() => {
    try {
      Object.keys(CARDMAP).forEach(id => { const th = S.threads && S.threads["c:" + id]; if (!th) return; const n = (th.msgs || []).length; if (lastN[id] == null) { lastN[id] = n; return; } if (n > lastN[id] && Date.now() - (lastT[id] || 0) > 180000) { lastT[id] = Date.now(); tr("card_chat", { wid: CARDMAP[id] }); } lastN[id] = n; });
      Object.values(S.threads || {}).forEach(th => { const id = th && th.kind === "solo" && th.cast && th.cast[0]; const c = id && typeof C !== "undefined" && C[id]; if (c && c.c251 && !CARDMAP[id]) CARDMAP[id] = c.c251; });
    } catch (_) {}
  }, 15000);

  /* ---------- ② 创作页「🎭 我的角色卡」：发布到发现页 ---------- */
  const clean = s => String(s == null ? "" : s).replace(/[|⟦⟧\n\r]/g, " ").trim();
  const txt = v => (v && typeof v === "object" ? (Z() ? v.zh || v.en : v.en || v.zh) : v) || "";
  function packOfChar(c, priv) {
    const name = clean(c.n), g = c.g === "f" ? "f" : "m", role = clean(txt(c.role)), looks = clean(txt(c.looks)), vibe = clean(txt(c.vibe)), solo = String(txt(c.solo) || txt(c.pitch) || "").trim();
    const lines = ["# " + name, "", "# CHAPTER 1｜" + clean(T("初次见面", "First meeting")), "⟦ORIENT|all⟧", "⟦CHAR|" + [name, g, clean(c.age || 25), "", role.slice(0, 80), (vibe + " " + looks).slice(0, 160)].join("|") + "⟧",
      "⟦GOAL|" + clean(T("和" + name + "聊聊", "Talk with " + name)) + "⟧", "# SCENE｜" + clean(T("相遇", "Meeting")), "⟦BG|bg_c1s1|" + clean(T("相遇", "Meeting")) + "⟧",
      "旁白：" + clean(role || T("你遇见了" + name + "。", "You meet " + name + ".")), "旁白：" + clean(looks || vibe || T("对方看向你。", "They look at you.")), name + "：“" + clean(solo.replace(/\*[^*]*\*/g, "")).slice(0, 120) + "”",
      "# CHOICE｜" + clean(T("你要怎么回应？", "How do you respond?")), "#### A｜" + clean(T("打个招呼", "Say hi")), "旁白：" + clean(T("你笑了笑。", "You smile.")), "#### B｜" + clean(T("先观察一下", "Watch first")), "旁白：" + clean(T("你没有急着开口。", "You hold back for a moment.")), "# ·"];
    const pic = (S.art && S.art[c._id]) || "";
    const lead = { key: "c1", n: { zh: c.n, en: c.n }, g, age: Number(c.age) || 25, role: c.role || "", looks: c.looks || "", vibe: c.vibe || "", pitch: c.pitch || "", solo: c.solo || "", likes: c.likes || "", secret: c.secret || "", boundary: c.boundary || "", art: /^https?:/.test(pic) ? pic : "" };
    try { if (c.card270) lead.card270 = c.card270; const w0 = c.w && typeof wd === "function" ? wd(c.w) : null; if (w0 && Array.isArray(w0.lore) && w0.lore.length) lead.lore = w0.lore; if (w0 && w0.skin263 && w0.skin263.on !== false) lead.skin263 = w0.skin263;   /* card276：美化工坊的样式跟卡一起发布 */ } catch (_) {}
    return { script: lines.join("\n"), assets: lead.art ? { cover: lead.art, char_c1: lead.art } : {}, games: [], ver: Date.now(), characters: [{ key: "c1", name: c.n, gender: g, age: Number(c.age) || 25, identity: role.slice(0, 120), personality: (vibe + " " + txt(c.secret)).slice(0, 600), portrait: lead.art }], meta: { premise: role.slice(0, 400), format: "card", studio: "card", leads: [lead], original: { v: 1, at: new Date().toISOString() } } };
  }
  async function publishChar(id, priv) {
    const c = S.mine && S.mine.chars && S.mine.chars[id]; if (!c) return;
    let tk = ""; try { tk = cloudInfo().token; } catch (_) {} if (!tk) return toastS(T("请先登录", "Please sign in"));
    toastS(T("发布中…", "Publishing…"));
    try {
      const pack = packOfChar(Object.assign({ _id: id }, c), priv);
      const r = await capi("/works", { json: { op: "publish", private: !!priv, work: { id: c.c251cloud || undefined, title: String(c.n || "").slice(0, 50), hook: String(txt(c.role) || "").slice(0, 200), lang: Z() ? "zh" : "en", orient: "all", tags: ["Character"], cover: (pack.assets && pack.assets.cover) || null, pack } } });
      if (!r || !r.ok) return toastS((r && r.j && (r.j.error || (r.j.reasons || []).join("，"))) || T("发布没成功", "Publish failed"));
      c.c251cloud = r.j.id; c.c251st = r.j.status; try { save(); } catch (_) {}
      toastS(r.j.status === "private" ? T("🔒 已私密发布：只有你自己能看到", "🔒 Published privately") : r.j.status === "live" ? T("🌐 已上线发现页「角色 · 社区角色」", "🌐 Live in Discover") : T("🌐 已提交审核，通过后出现在发现页", "🌐 Submitted for review"));
      CARDS = null; mine();
      tr("card_publish", { priv: priv ? 1 : 0 });
      return true;
    } catch (e) { toastS(String((e && e.message) || e).slice(0, 120)); }
  }
  let SRV = null, srvAt = 0;
  function srv() { if (Date.now() - srvAt < 60000) return; srvAt = Date.now(); let tk = ""; try { tk = cloudInfo().token; } catch (_) {} if (!tk) return; Promise.resolve(capi("/works?mine=1")).then(r => { SRV = ((r && r.ok && r.j && r.j.works) || []).filter(w => w && w.format === "card"); try { mine(); } catch (_) {} }).catch(() => {}); }
  function mine() {
    try {
      const host = document.querySelector(".cre172"); if (!host) return;
      const ids = Object.keys((S.mine && S.mine.chars) || {}).filter(id => { const c = S.mine.chars[id]; const w = c && typeof wd === "function" ? wd(c.w) : null; return c && c.n && w && (w.cast || []).length === 1 && !w.pack && !w.community; });
      let box = host.querySelector(".c251mine"); const key = ids.map(id => id + (S.mine.chars[id].c251st || "")).join(",");
      srv(); const have = new Set(ids.map(id => S.mine.chars[id].c251cloud).filter(Boolean)); const extra = (SRV || []).filter(w => w && w.id && !have.has(w.id)).slice(0, 20); const key2 = key + "|" + extra.map(w => w.id + w.status).join(",");
      if (box && box.dataset.k === key2) return; if (box) box.remove(); if (!ids.length && !extra.length) return;
      box = document.createElement("div"); box.className = "c251mine"; box.dataset.k = key2;
      const st = s => s === "live" ? T("🌐 已在发现页", "🌐 Live") : s === "private" ? T("🔒 仅自己可见", "🔒 Only me") : s ? T("审核中", "In review") : T("还没发布", "Not published");
      box.innerHTML = '<h4 style="margin:14px 0 6px">🎭 ' + T("我的角色卡", "My characters") + '</h4><p class="xs faint" style="margin:0 0 6px">' + T("发布后出现在发现页「角色 · 🔥 社区角色」，聊的人越多越靠前；新卡前 7 天有额外曝光。", "Published cards appear in Discover → Characters; more chats rank higher.") + "</p>"
        + ids.slice(0, 20).map(id => { const c = S.mine.chars[id]; return '<div class="card"><div class="grow"><b>' + E(c.n) + '</b><p class="xs faint" style="margin:3px 0 0">' + st(c.c251st) + "</p></div><div class=\"row2\">" + (c.c251st === "live" ? "" : '<button class="btn btn-sm" data-c251pub="' + E(id) + '">🌐 ' + T("公开发布", "Publish") + '</button><button class="btn btn-g btn-sm" data-c251priv="' + E(id) + '">🔒 ' + T("先自己看", "Private") + "</button>") + "</div></div>"; }).join("")
        /* card276 · 李逵：手机上私密发布的卡，电脑上（同一个账号）看不到 —— 这里原来只列这台设备上的卡 ⇒ 把账号里发布过、这台设备没有的角色卡也列出来 */
        + extra.map(w => { return '<div class="card"><div class="grow"><b>' + E(w.title || "") + '</b><p class="xs faint" style="margin:3px 0 0">' + st(w.status) + T(" · 其他设备做的", " · from another device") + '</p></div><div class="row2"><button class="btn btn-sm" data-wopen210="' + E(w.id) + '">💬 ' + T("试玩", "Play") + '</button><button class="btn btn-g btn-sm" data-wedit210="' + E(w.id) + '">✏️ ' + T("编辑", "Edit") + "</button></div></div>"; }).join("");
      const anchor = host.querySelector(".pub210") || host.lastElementChild; if (anchor) anchor.insertAdjacentElement("afterend", box); else host.appendChild(box);
    } catch (_) {}
  }
  window.addEventListener("click", e => {
    const t = e.target; if (!t.closest) return; let x;
    /* 2026-12-05 老板：点「公开发布 / 先自己看」后应该直接跳去试玩 ⇒ 发布成功就打开和这张卡的聊天 */
    /* card279 · 李逵：点「私密发布」有时没反应 —— 网络慢时要等好几秒，按钮没有任何变化，看起来像没点上；连点还会重复发布 ⇒ 点了按钮立刻变成「发布中…」并锁住，结束后恢复 */
    const busy = (x, p) => { if (x.dataset.c279) return null; x.dataset.c279 = "1"; const old = x.innerHTML; x.disabled = true; x.textContent = T("发布中…", "Publishing…"); return Promise.resolve(p).finally(() => { x.disabled = false; x.innerHTML = old; delete x.dataset.c279; }); };
    const go251 = id => ok => { if (!ok) return; setTimeout(() => { try { openThread(dmThread96(id).id); } catch (_) { try { openChar(id); } catch (__) {} } }, 300); };
    if ((x = t.closest("[data-c251pub]"))) { e.preventDefault(); e.stopPropagation(); if (x.dataset.c279) return; const id = x.dataset.c251pub; busy(x, publishChar(id, false)).then(go251(id)); return; }
    if ((x = t.closest("[data-c251priv]"))) { e.preventDefault(); e.stopPropagation(); if (x.dataset.c279) return; const id = x.dataset.c251priv; busy(x, publishChar(id, true)).then(go251(id)); }
  }, true);
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; mine(); }, 500); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
  window.CARD251 = { openCard, publishChar, packOfChar, games, cards };
})();


/* ===== 2026-12-04 专业版卡死诊断（prodiag）=====
   老板电脑上（Tabbit 浏览器）：单独打开 /web/dist 的专业版很正常，但在 MIRU 里点「专业版」整页卡住好几分钟。
   打开 https://miru.plus/?prodiag=1 ：页面加载完 8 秒后自动点开专业版，记录 25 秒里主线程被卡住的长任务、
   框里编辑器页面的状态、本地存档大小，结果显示在左上角并上报一条 prodiag 事件，方便定位到底是谁卡住了主线程。 */
(function () {
  "use strict";
  if (!/[?&]prodiag=1/.test(location.search)) return;
  const L = [], t0 = Date.now(); let lagMax = 0, last = performance.now();
  try { new PerformanceObserver(l => l.getEntries().forEach(e => { L.push([Math.round(e.startTime), Math.round(e.duration), (e.attribution && e.attribution[0] && (e.attribution[0].containerSrc || e.attribution[0].containerType || e.attribution[0].name)) || ""]); })).observe({ entryTypes: ["longtask"] }); } catch (_) {}
  const lagIv = setInterval(() => { const n = performance.now(); lagMax = Math.max(lagMax, n - last - 200); last = n; }, 200);
  setTimeout(() => {
    const tOpen = Date.now(); let tReady = 0;
    try { openStudioPro(); } catch (e) { L.push(["open-err", String(e)]); }
    const iv = setInterval(() => { try { const d = document.querySelector("#prox iframe").contentDocument; const r = d && d.getElementById("root"); if (!tReady && r && r.querySelectorAll("*").length > 25) tReady = Date.now(); } catch (_) {} }, 250);
    setTimeout(() => {
      clearInterval(iv); clearInterval(lagIv);
      let st = "";
      try { const f = document.querySelector("#prox iframe"), d = f.contentDocument; st = d.readyState + "|" + d.location.pathname + "|root=" + (d.getElementById("root") ? d.getElementById("root").querySelectorAll("*").length : "-") + "|pe=" + JSON.stringify(f.contentWindow.__pe || []); } catch (e) { st = "err " + e.message; }
      let ls = 0, big = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i), v = localStorage.getItem(k) || ""; ls += v.length; big.push([k, v.length]); } big.sort((a, b) => b[1] - a[1]); big = big.slice(0, 6); } catch (_) {}
      const app = [...document.scripts].map(s => s.src).filter(s => /app\./.test(s)).join(",");
      const longs = L.filter(x => typeof x[1] === "number" && x[0] >= tOpen - t0 - 500);
      const rep = { app, readyMs: tReady ? tReady - tOpen : -1, ifr: st, lagMax: Math.round(lagMax), longN: longs.length, longSum: longs.reduce((a, x) => a + x[1], 0), longTop: longs.sort((a, b) => b[1] - a[1]).slice(0, 8), ls, big, ua: navigator.userAgent.slice(0, 120) };
      const x = document.createElement("pre"); x.style.cssText = "position:fixed;left:10px;top:10px;z-index:2147483647;background:#fff;color:#000;font:12px/1.4 monospace;padding:10px;max-width:92vw;max-height:80vh;overflow:auto;white-space:pre-wrap;border:3px solid #e33";
      x.textContent = "PRODIAG\n" + JSON.stringify(rep, null, 1); document.body.appendChild(x);
      try { track && track("prodiag", rep); } catch (_) {}
      try { capi("/events", { json: { events: [{ name: "prodiag", props: rep }] } }); } catch (_) {}
    }, 25000);
  }, 8000);
})();


/* ===== 2026-12-04 返回键关闭弹窗（back268）=====
   用户反馈（安卓 App）：充值弹窗打开后付款失败，按返回键退不出来 / 直接退出了 App。
   ⇒ 打开任何底部弹窗时记一条浏览历史，按手机返回键（或浏览器后退）先关掉弹窗，而不是离开页面。 */
(function () {
  "use strict";
  if (typeof sheet !== "function" || typeof closeSheet !== "function") return;
  const S0 = sheet, C0 = closeSheet;
  let pushed = false, inner = false, skip = 0;
  try {
    sheet = function () {
      inner = true; let r; try { r = S0.apply(this, arguments); } finally { inner = false; }
      if (!pushed && document.querySelector(".sheet")) { try { history.pushState(Object.assign({}, history.state || {}, { sh268: 1 }), ""); pushed = true; } catch (_) {} }
      return r;
    };
    closeSheet = function () {
      const r = C0.apply(this, arguments);
      if (!inner && pushed && !document.querySelector(".sheet")) { pushed = false; try { if (history.state && history.state.sh268) { skip++; history.back(); } } catch (_) {} }
      return r;
    };
    window.sheet = sheet; window.closeSheet = closeSheet;
  } catch (_) { return; }
  window.addEventListener("popstate", () => {
    if (skip) { skip--; return; }
    if (pushed) { pushed = false; if (document.querySelector(".sheet")) { try { C0(); } catch (_) {} } }
  });
})();


/* ===== 2026-12-04 专业版卡死定位（prodiag=3）：URL 带 ?prodiag=3 时，点专业版的每一步都用 sendBeacon 报给服务器
   （主线程卡死前已经交给浏览器网络进程，卡死后也能送到），再加每 0.5 秒一次心跳，看最后停在哪一步。 */
(function () {
  "use strict";
  let on = false; try { if (/[?&]prodiag=3/.test(location.search)) sessionStorage.setItem("pd3", "1"); on = sessionStorage.getItem("pd3") === "1"; } catch (_) {}
  if (!on) return;
  const sid = Math.random().toString(36).slice(2, 8); let n = 0; const t0 = Date.now();
  window.__bc = function (step, extra) { try { const b = JSON.stringify({ events: [{ name: "prodiag", props: Object.assign({ pd3: 1, sid, n: ++n, step, ms: Date.now() - t0 }, extra || {}) }] }); navigator.sendBeacon("/api/events", new Blob([b], { type: "application/json" })); } catch (_) {} };
  window.__bc("boot");
  let hb = 0; window.addEventListener("click", e => { const t = e.target; if (t && t.closest && t.closest("[data-cz261t]")) { window.__bc("click", { txt: (t.closest("[data-cz261t]").textContent || "").slice(0, 20) }); if (!hb) hb = setInterval(() => window.__bc("hb"), 500); setTimeout(() => { clearInterval(hb); }, 30000); } }, true);
})();

/* ===== 2026-12-04 电脑上专业版在新标签页打开（pro268）=====
   在老板电脑（Tabbit 浏览器）上复现：在 MIRU 里点「专业版」，编辑器嵌在主站页面里时整页卡死（内存涨到 1.2GB，最后崩溃）；
   同一个编辑器单独打开（/web/dist/index.html）完全正常。⇒ 电脑网页版（不是安卓 App、屏幕够宽）点专业版时，
   在点击的那一刻先开一个新标签页，后面的准备工作做完再把编辑器装进去；编辑器通过 window.opener 继续用主站的钻石、AI、曲库。
   浏览器拦了新标签页就照旧嵌在页面里打开。 */
(function () {
  "use strict";
  /* 2026-12-05 在老板电脑上实测：Tabbit 里只要一调 window.open 开新标签页，整个浏览器就卡住 1 分钟以上（网络和画面都停，跟插件无关）。
     ⇒ 电脑上也和手机一样，直接在当前页面里嵌着打开，不再开新标签页；想要新标签页可以在控制台设 localStorage.miru_pro_newtab="1"。 */
  const desk = () => { try { return localStorage.getItem("miru_pro_newtab") === "1" && !window.MIRU_TWA && window.innerWidth >= 900; } catch (_) { return false; } };
  const wrapNow = () => {
    const O = window.openStudioPro; if (typeof O !== "function" || O.__pro268) return;
    const W = function () {
      (window.__bc||function(){})("w:start", { desk: desk() });
      if (desk() && !document.getElementById("prox")) { try { const w = window.open("", "miru_pro"); if (w) { try { w.document.title = "MIRU Studio Pro"; w.document.body.style.cssText = "background:#0e0b14;color:#fff;font:15px system-ui;display:grid;place-items:center;height:100vh;margin:0"; w.document.body.textContent = (typeof CL === "function" && CL() === "zh") ? "正在打开专业版…" : "Opening Studio Pro…"; } catch (_) {} window.__proWin = w; } } catch (_) {} }
      (window.__bc||function(){})("w:opened", { win: !!window.__proWin }); return O.apply(this, arguments);
    };
    W.__pro268 = 1; window.openStudioPro = W; try { openStudioPro = W; } catch (_) {}
  };
  wrapNow(); setTimeout(wrapNow, 0);
})();


/* ===== 2026-12-04 支付宝充值（ap268 · 一人付）=====
   网页版充值选付款方式时多一个「支付宝」：服务器向一人付要支付宝购买入口，新标签页打开，用户在支付宝里选钻石套餐付款；
   付完回来（或在原页面等着）每 6 秒问一次服务器，服务器查支付宝积分余额、核销、加钻，到账就提示。1 积分 = 1 钻石。
   只在网页版显示（Google Play 渠道包不能用其它付款方式）；服务器没配好一人付凭证时不显示。 */
(function () {
  "use strict";
  if (typeof capi !== "function") return;
  const T = (a, b) => { try { return CL() === "zh" ? a : b; } catch (_) { return a; } };
  let on = null, poll = null;
  async function enabled() { if (on !== null) return on; try { const r = await fetch("/api/alipay?r=status").then(x => x.json()); on = !!(r && r.on); } catch (_) { return false; /* 网络失败不记住，下次再问 */ } return on; }
  const allowed = () => { try { return !(window.MIRU_TWA && window.MIRU_STORE !== "web"); } catch (_) { return true; } };
  async function wallet() { try { const r = await capi("/wallet"); if (r && r.ok && typeof r.j.gems === "number") { S.keys = r.j.gems; try { const c = cloudInfo(); c.known = r.j.gems; } catch (_) {} save(); if (typeof keysChip === "function") keysChip(); return r.j.gems; } } catch (_) {} return null; }
  async function syncOnce() { try { const r = await capi("/alipay", { json: { op: "sync" } }); if (r && r.ok && r.j.added > 0) { const g = await wallet(); toast(T("支付宝充值到账 +" + r.j.added + " 💎", "Alipay top-up: +" + r.j.added + " 💎") + (g != null ? T("，现在有 ", " · now ") + g : "")); return true; } } catch (_) {} return false; }
  function watch() { if (poll) clearInterval(poll); let n = 0; poll = setInterval(async () => { n++; if ((await syncOnce()) || n > 100) { clearInterval(poll); poll = null; } }, 6000); }
  async function pay() {
    const c = typeof cloudInfo === "function" ? cloudInfo() : {};
    if (!c.token) { toast(T("请先登录账号再充值", "Please sign in to top up")); return; }
    const w = null; /* 2026-12-04 不再先开空白标签页：电脑上在本页弹二维码，手机直接唤起支付宝 */
    toast(T("正在打开支付宝…", "Opening Alipay…"));
    const r = await capi("/alipay", { json: { op: "create" } });
    if (!r || !r.ok || !r.j || !r.j.url) { try { w && w.close(); } catch (_) {} toast(T("支付宝下单失败：", "Alipay checkout failed: ") + ((r && r.j && (r.j.detail || r.j.error)) || (r && r.status))); return; }
    try { track && track("ap_open", {}); } catch (_) {}
    /* 2026-12-04 一人付返回的 url 是 alipays:// 唤起支付宝 App 的链接，电脑上打不开 ⇒ 电脑打开 qr（支付宝的扫码页，用手机支付宝扫）；
       手机直接唤起支付宝，2.5 秒后页面还在前台（没装支付宝）就改开扫码页。记一个「付款中」，回到网站时继续查到账。 */
    try { sessionStorage.setItem("ap268_pending", String(Date.now())); } catch (_) {}
    const mob = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");
    const qr = r.j.qr || "", app = r.j.url;
    watch();
    if (!mob) {
      if (!qr) { if (w && !w.closed) w.location.href = app; else location.href = app; return; }
      try { if (w) w.close(); } catch (_) {}
      const Eq = x => String(x).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
      try {
        sheet('<div class="stack" style="gap:10px;text-align:center"><h3 style="margin:0">' + T("支付宝扫码充值", "Pay with Alipay") + '</h3>'
          + '<img src="' + Eq(qr) + '" alt="QR" style="width:220px;height:220px;margin:4px auto;background:#fff;border-radius:14px;padding:10px;box-sizing:content-box">'
          + '<p style="margin:0;line-height:1.7">' + T("打开手机支付宝「扫一扫」，在支付宝里选钻石套餐付款（1 积分 = 100 钻石）。付完钻石会自动到账，这个窗口可以关掉。", "Scan with the Alipay app, pick a pack and pay (1 point = 100 diamonds). Diamonds arrive automatically.") + '</p>'
          + '<a href="' + Eq(qr) + '" target="_blank" rel="noopener" class="faint" style="font-size:12.5px">' + T("二维码显示不出来？点这里打开", "QR not showing? Open it here") + '</a></div>');
      } catch (_) { location.href = qr; }
      return;
    }
    try { if (w) w.close(); } catch (_) {}
    location.href = app;
    if (qr) setTimeout(() => { if (document.visibilityState === "visible") location.href = qr; }, 2500);
  }
  /* 付款方式弹窗里插入「支付宝」 */
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(async () => { q = 0; const card = document.querySelector('.sheet [data-np250="card"]'); if (!card || card.parentElement.querySelector("[data-ap268]") || !allowed() || !(await enabled())) return; if (card.parentElement.querySelector("[data-ap268]")) return; const b = document.createElement("button"); b.className = "btn btn-g btn-block"; b.setAttribute("data-ap268", "1"); b.innerHTML = T("支付宝（在支付宝里选钻石套餐）", "Alipay (pick a pack in Alipay)"); b.style.cssText = "background:#1677ff;color:#fff;border-color:#1677ff"; card.parentElement.insertBefore(b, card.nextSibling); }, 60); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
  window.addEventListener("click", e => { const t = e.target; if (t && t.closest && t.closest("[data-ap268]")) { e.preventDefault(); e.stopPropagation(); try { closeSheet(); } catch (_) {} pay(); } }, true);
  try { const t = Number(sessionStorage.getItem("ap268_pending") || 0); if (t && Date.now() - t < 30 * 60e3 && !/[?&]ap=done/.test(location.search)) setTimeout(() => { syncOnce().then(ok => { if (ok) { try { sessionStorage.removeItem("ap268_pending"); } catch (_) {} } else watch(); }); }, 2500); } catch (_) {}
  try { if (/[?&]ap=done/.test(location.search)) { history.replaceState(null, "", location.pathname + location.hash); setTimeout(() => { syncOnce().then(ok => { if (!ok) watch(); }); }, 1500); } } catch (_) {}
  window.AP268 = { pay, syncOnce };
})();


/* ===== card270 · 2026-12-05 角色卡专业编辑器 + 酒馆卡完整导入 + MVU 变量 + HTML 状态栏 =====
   老板 / 创作者反馈（2026-12-05）：
   ① 酒馆卡几千字，我们人设 600 字就截断、世界书每条 300 字 ⇒ 人设读不完整，AI 演不出来。
   ② 人设、世界书、标语、标签、开场白分散在好几个地方 ⇒ 合成「一个编辑页」，旁边实时预览开场白和状态栏。
   ③ 酒馆卡里的 MVU 变量（[initvar] / _.set）和前端（regex_scripts / HTML 状态栏）导进来全丢了。
   做法：
   · 数据都挂在角色上：c.card270 = { persona, examples, openings[], tagline, tags[], mvu:{init,rules}, regex[], html }
     世界书仍是 wd(c.w).lore（app117 按关键词挑；always 常驻条目由本模块每轮带上）。
   · 人设框上限 30000 字；每轮全量带前 12000 字，超出部分切成片段，和最近的对话做关键词重合检索，最多带 3 段。
   · MVU：每个线程一份 th.mvu270（第一次用时从 card270.mvu.init 拷贝）。每轮把当前变量给模型，模型在 JSON 里回
     "vars":[["路径", 新值, "原因"]]；兼容模型把 _.set('路径', 旧, 新) 写进正文 —— 系统执行并从正文里删掉。
     数值支持 {value,min,max} 写法，自动夹在范围里。
   · 前端：模型在 JSON 里回 "panel"（卡要求的原始标签文本），按卡的 regex_scripts 替换成 HTML；没有 panel 时用
     card270.html 模板（{{getvar::路径}} 取变量）。HTML 放在 sandbox="" 的 iframe 里：不跑任何 JS、不能碰账号。
   · 计费：带长人设 / MVU / 前端的卡每轮按 1~4 个 AI 单位扣（普通卡 1 个），编辑页和预览直接显示「每轮约 X 💎」。
     老板定：付费至少是模型成本的 3 倍 —— 单位价 24💎/100 单位，按 deepseek-flash 估算远高于 3 倍。 */
(function () {
  "use strict";
  const Z = () => { try { return (typeof CL === "function" ? CL() : S.lang) === "zh"; } catch (_) { return true; } };
  const T = (a, b) => (Z() ? a : b);
  const E = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const toastX = m => { try { toast(m); } catch (_) {} };
  const LIM = { persona: 30000, head: 12000, examples: 4000, opening: 3000, entry: 3000, entries: 500, tagline: 80, tags: 10, html: 20000 };
  const PER_UNIT_GEMS = () => { try { return (MIRU_TUNE.pay.topupCost || 24) / (MIRU_TUNE.pay.topupUnits || 100); } catch (_) { return 0.24; } };
  const TAGS = () => Z() ? ["恋爱", "霸总", "校园", "古风", "仙侠", "奇幻", "末日", "冒险", "悬疑", "恐怖", "治愈", "搞笑", "吸血鬼", "狼人", "兽人", "病娇", "年上", "年下", "竹马", "师生", "BL", "GL", "养成", "RPG"]
    : ["Romance", "CEO", "School", "Historical", "Xianxia", "Fantasy", "Apocalypse", "Adventure", "Mystery", "Horror", "Comfort", "Comedy", "Vampire", "Werewolf", "Beast", "Yandere", "Older", "Younger", "Childhood", "Teacher", "BL", "GL", "Raising", "RPG"];

  /* ---------- 数据 ---------- */
  function K(c) {
    if (!c) return null;
    const k = c.card270 = c.card270 || {};
    k.persona = String(k.persona || ""); k.examples = String(k.examples || ""); k.tagline = String(k.tagline || "");
    k.openings = Array.isArray(k.openings) ? k.openings.map(String) : []; k.tags = Array.isArray(k.tags) ? k.tags.map(String) : [];
    k.mvu = k.mvu && typeof k.mvu === "object" ? k.mvu : { init: {}, rules: "" }; if (!k.mvu.init || typeof k.mvu.init !== "object") k.mvu.init = {};
    k.regex = Array.isArray(k.regex) ? k.regex : []; k.html = String(k.html || ""); k.scripts = Array.isArray(k.scripts) ? k.scripts.filter(s => s && typeof s.content === "string") : [];
    return k;
  }
  const has = c => !!(c && c.card270 && (c.card270.persona || c.card270.html || c.card270.regex && c.card270.regex.length || c.card270.scripts && c.card270.scripts.length || Object.keys((c.card270.mvu || {}).init || {}).length));
  const loreOf = c => { try { const w = c && c.w ? wd(c.w) : null; return (w && ((w.pack && w.pack.lore) || w.lore)) || []; } catch (_) { return []; } };
  const txtOf = v => (v && typeof v === "object" ? (Z() ? v.zh || v.en : v.en || v.zh) : v) || "";

  /* MVU 值：允许 [值, "说明"]（MVU 原生写法）、{value,min,max}、普通值 */
  function norm(v) {
    if (Array.isArray(v) && v.length === 2 && typeof v[1] === "string" && (typeof v[0] !== "object" || v[0] === null)) return v[0];
    if (v && typeof v === "object" && !Array.isArray(v)) {
      if ("value" in v && Object.keys(v).every(k => ["value", "min", "max", "desc"].includes(k))) return v;
      const o = {}; Object.keys(v).forEach(k => { o[k] = norm(v[k]); }); return o;
    }
    return v;
  }
  const clone = o => { try { return JSON.parse(JSON.stringify(o || {})); } catch (_) { return {}; } };
  function getPath(o, p) { const ks = String(p).replace(/^stat_data\./, "").split(".").filter(Boolean); let x = o; for (const k of ks) { if (x == null) return undefined; x = x[k]; } return x && typeof x === "object" && "value" in x ? x.value : x; }
  function setPath(o, p, val) {
    const ks = String(p).replace(/^stat_data\./, "").split(".").filter(Boolean); if (!ks.length || ks.length > 6) return false;
    let x = o; for (let i = 0; i < ks.length - 1; i++) { if (ks[i] === "__proto__" || ks[i] === "constructor") return false; if (x[ks[i]] == null || typeof x[ks[i]] !== "object") x[ks[i]] = {}; x = x[ks[i]]; }
    const last = ks[ks.length - 1]; if (last === "__proto__" || last === "constructor") return false;
    const cur = x[last];
    if (cur && typeof cur === "object" && "value" in cur) {
      let v = val; if (typeof cur.value === "number") { v = Number(v); if (!isFinite(v)) return false; if (typeof cur.min === "number") v = Math.max(cur.min, v); if (typeof cur.max === "number") v = Math.min(cur.max, v); }
      cur.value = v; return true;
    }
    if (typeof cur === "number") { const v = Number(val); if (!isFinite(v)) return false; x[last] = v; return true; }
    x[last] = typeof val === "string" && val.length > 400 ? val.slice(0, 400) : val; return true;
  }
  const flat = o => { const out = {}; (function walk(x, pre) { Object.keys(x || {}).forEach(k => { const v = x[k]; const p = pre ? pre + "." + k : k; if (v && typeof v === "object" && !Array.isArray(v) && !("value" in v)) walk(v, p); else out[p] = v && typeof v === "object" && "value" in v ? v.value : v; }); })(o, ""); return out; };
  function vars(th, c) {
    if (!th) return null; const k = c && c.card270; if (!k || !k.mvu || !Object.keys(k.mvu.init || {}).length) return th.mvu270 || null;
    if (!th.mvu270) { th.mvu270 = norm(clone(k.mvu.init)); try { save(); } catch (_) {} }
    return th.mvu270;
  }

  /* 正文里的 _.set('a.b', 旧, 新) / _.set('a.b', 新) / <UpdateVariable>…</UpdateVariable> */
  const SET_RE = /_\.set\(\s*['"`]([^'"`]{1,120})['"`]\s*,\s*([^,()]{0,200}?)\s*(?:,\s*([^()]{0,200}?))?\s*\)\s*;?(?:\s*\/\/[^\n]*)?/g;
  const lit = s => { s = String(s == null ? "" : s).trim(); if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s); if (/^(true|false)$/i.test(s)) return /^true$/i.test(s); return s.replace(/^['"`]|['"`]$/g, ""); };
  function stripSets(text, apply) {
    let s = String(text || "");
    s = s.replace(/<UpdateVariable>[\s\S]*?<\/UpdateVariable>/gi, m => { m.replace(SET_RE, (_, p, a, b) => { apply(p, lit(b !== undefined ? b : a)); return ""; }); return ""; });
    s = s.replace(SET_RE, (_, p, a, b) => { apply(p, lit(b !== undefined ? b : a)); return ""; });
    return s.replace(/\n{3,}/g, "\n\n").trim();
  }

  /* ---------- 前端：regex + 模板 → 沙盒 HTML ---------- */
  function applyRegex(raw, list) {
    let s = String(raw || "");
    (list || []).forEach(r => {
      if (!r || r.disabled || !r.find) return;
      try {
        let src = String(r.find), fl = r.flags || "g"; const m = src.match(/^\/([\s\S]*)\/([gimsuy]*)$/); if (m) { src = m[1]; fl = m[2] || "g"; }
        if (src.length > 2000) return; s = s.replace(new RegExp(src, fl.includes("g") ? fl : fl + "g"), String(r.replace || "").replace(/\{\{match\}\}/gi, "$&"));
      } catch (_) {}
    });
    return s;
  }
  function macros(html, v, c) {
    return String(html || "").replace(/\{\{\s*(?:getvar|get_message_variable|get_chat_variable|getglobalvar|get_global_variable)::([^}]{1,120})\}\}/g, (_, p) => { const x = getPath(v || {}, p.trim()); return E(x == null ? "" : typeof x === "object" ? JSON.stringify(x) : x); })
      .replace(/\{\{\s*char\s*\}\}/gi, E(c && c.n || "")).replace(/\{\{\s*user\s*\}\}/gi, E((typeof me === "function" && me()) || T("你", "you")));
  }
  /* 没有正则脚本时，<标签>内容</标签> 渲染成卡片（不再原样露出尖括号） */
  function tagCards(raw) { const out = []; String(raw || "").replace(/<([A-Za-z_][\w-]{0,40})>([\s\S]*?)<\/\1>/g, (_, n, b) => { out.push('<div style="border:1px solid rgba(232,185,138,.3);border-radius:12px;padding:8px 12px;margin:0 0 6px;background:rgba(255,255,255,.04)"><div style="font-size:11px;color:#E8B98A;letter-spacing:.06em;margin-bottom:4px">' + E(n) + "</div>" + E(b.trim()).replace(/\n/g, "<br>") + "</div>"); return ""; }); return out.length ? out.join("") : "<pre>" + E(raw) + "</pre>"; }
  function panelHTML(c, th, rawOverride) {
    const k = c && c.card270; if (!k) return "";
    const v = th ? vars(th, c) : norm(clone(k.mvu.init));
    const raw = rawOverride != null ? rawOverride : th && th.panel270 ? th.panel270.raw : "";
    let body = "";
    if (raw && k.regex.length) body = applyRegex(raw, k.regex);
    else if (k.html) body = k.html;
    else if (raw) body = tagCards(raw);
    /* card277：酒馆助手脚本（卡里的 JS：小手机、存档面板、按钮）跟状态栏一起跑 */
    const sc = (k.scripts || []).filter(s => s.enabled !== false).map(s => "<script>" + String(s.content).replace(/<\/script/gi, "<\\/script") + "<\/script>").join("");
    if (!body && !sc) return "";
    return macros(body, v, c) + sc;
  }
  /* card277 · 老板：卡片前端要「做活、能用」——给卡片里的脚本一套酒馆助手（TavernHelper / MVU / SillyTavern）兼容接口。
     脚本跑在沙盒 iframe 里（不同源、不能联网），所有读写都通过 postMessage 交给 App：
     · 变量：getVariables / replaceVariables / insertOrAssignVariables / updateVariablesWith / Mvu.*  → 写进这个存档的变量（和 AI 每轮更新的是同一份）
     · 存档：localStorage → 存在这个聊天存档里（换设备随云存档走），卡里的「存档 / 读档」能用
     · 指令：triggerSlash('/send …|/trigger')、/setvar、/addvar、/getvar、/echo
     · 读聊天：getChatMessages、SillyTavern.getContext().chat、{{user}} {{char}}
     发消息必须是玩家点在卡片里之后（iframe 拿到焦点）才会发出，脚本不能偷偷替玩家发消息、花钻石。 */
  function shim274(C) {
    C = C || {}; var V = C.vars || {}, GV = C.gvars || {}, LS = C.ls || {}, MEM = {};
    function post(m) { try { parent.postMessage(m, "*"); } catch (e) {} }
    var lastH = 0; function hh() { var b = document.body; if (!b) return; var r = 0; for (var i = 0; i < b.children.length; i++) { var el = b.children[i]; if (/^(SCRIPT|STYLE|LINK|META)$/.test(el.tagName)) continue; var q = el.getBoundingClientRect(); if (q.height) r = Math.max(r, q.bottom + (window.scrollY || 0)); } var h = Math.ceil(r + 14);   /* card283：框高跟内容一致，不再出现框内滚动条 */ if (Math.abs(h - lastH) < 3) return; lastH = h; post({ c274: "h", h: h }); }   /* card281：原来量的是整页高度——页面至少和框一样高，框一调高页面又跟着变高，状态栏一直往下长、来回跳 ⇒ 改成量内容本身的底边 */
    addEventListener("load", hh); setTimeout(hh, 300); setTimeout(hh, 1500); try { new ResizeObserver(hh).observe(document.documentElement); } catch (e) {}
    function clone(o) { try { return JSON.parse(JSON.stringify(o == null ? {} : o)); } catch (e) { return {}; } }
    function strip(o) { return o && typeof o === "object" && o.stat_data && typeof o.stat_data === "object" ? o.stat_data : o; }
    function isG(o) { return !!(o && o.type === "global"); }
    function merge(a, b) { a = a && typeof a === "object" && !Array.isArray(a) ? a : {}; Object.keys(b || {}).forEach(function (k) { var x = b[k]; if (x && typeof x === "object" && !Array.isArray(x) && !("value" in x) && a[k] && typeof a[k] === "object" && !Array.isArray(a[k]) && !("value" in a[k])) a[k] = merge(a[k], x); else a[k] = x; }); return a; }
    function keys(p) { return String(p == null ? "" : p).replace(/^stat_data\./, "").split(".").filter(Boolean); }
    function getPath(o, p) { var ks = keys(p), x = o; for (var i = 0; i < ks.length; i++) { if (x == null) return undefined; x = x[ks[i]]; } return x && typeof x === "object" && "value" in x ? x.value : x; }
    function setLocal(o, p, val) { var ks = keys(p), x = o; if (!ks.length) return; for (var i = 0; i < ks.length - 1; i++) { if (x[ks[i]] == null || typeof x[ks[i]] !== "object") x[ks[i]] = {}; x = x[ks[i]]; } var l = ks[ks.length - 1]; if (x[l] && typeof x[l] === "object" && "value" in x[l]) x[l].value = val; else x[l] = val; }
    function lit(s) { s = String(s == null ? "" : s).trim(); if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s); if (/^(true|false)$/i.test(s)) return /^true$/i.test(s); try { if (/^[\[{]/.test(s)) return JSON.parse(s); } catch (e) {} return s.replace(/^["']|["']$/g, ""); }
    function setPath(p, val, opt) { if (isG(opt)) { setLocal(GV, p, val); post({ c274: "vars", scope: "global", mode: "replace", data: clone(GV) }); return; } setLocal(V, p, val); post({ c274: "set", path: String(p), val: val }); }
    function pushVars(mode, data, opt) { data = strip(clone(data)); if (isG(opt)) { GV = mode === "replace" ? data : merge(GV, data); post({ c274: "vars", scope: "global", mode: "replace", data: clone(GV) }); return; } V = mode === "replace" ? data : merge(V, data); post({ c274: "vars", scope: "chat", mode: mode, data: data }); }
    function getVariables(opt) { if (isG(opt)) return clone(GV); var o = clone(V); o.stat_data = clone(V); return o; }
    function toast(t) { post({ c274: "toast", t: String(t == null ? "" : t).slice(0, 200) }); }
    function send(t) { t = String(t == null ? "" : t).trim(); if (t) post({ c274: "send", t: t.slice(0, 500) }); }
    function slash(cmd) {
      var out = "";
      String(cmd || "").split(/\|(?![^{]*\})/).forEach(function (part) {
        part = part.trim(); var m;
        if (!part) return;
        if ((m = part.match(/^\/(send|sendas|sys|narrate|input)\b\s*([\s\S]*)$/i))) send(m[2].replace(/^(name|as)=("[^"]*"|\S+)\s*/i, ""));
        else if ((m = part.match(/^\/setvar\s+key=("?)([^"\s]+)\1\s+([\s\S]*)$/i)) || (m = part.match(/^\/setglobalvar\s+key=("?)([^"\s]+)\1\s+([\s\S]*)$/i))) setPath(m[2], lit(m[3]), /global/i.test(part.slice(0, 14)) ? { type: "global" } : null);
        else if ((m = part.match(/^\/(addvar|incvar|decvar)\s+key=("?)([^"\s]+)\2\s*([\s\S]*)$/i))) { var cur = Number(getPath(V, m[3])) || 0, dlt = m[1].toLowerCase() === "incvar" ? 1 : m[1].toLowerCase() === "decvar" ? -1 : (Number(m[4]) || 0); setPath(m[3], cur + dlt); }
        else if ((m = part.match(/^\/(getvar|getglobalvar)\s+(?:key=)?("?)([^"\s]+)\2/i))) { var g = getPath(/global/i.test(m[1]) ? GV : V, m[3]); out = g == null ? "" : typeof g === "object" ? JSON.stringify(g) : String(g); }
        else if ((m = part.match(/^\/(echo|toast|popup)\s+([\s\S]*)$/i))) toast(m[2]);
        else if (part.charAt(0) !== "/") send(part);
      });
      return Promise.resolve(out);
    }
    function mkStore(obj, persist) {
      var s = {
        getItem: function (k) { k = String(k); return Object.prototype.hasOwnProperty.call(obj, k) ? obj[k] : null; },
        setItem: function (k, v) { k = String(k); v = String(v); obj[k] = v; if (persist) post({ c274: "ls", k: k, v: v }); },
        removeItem: function (k) { k = String(k); delete obj[k]; if (persist) post({ c274: "ls", k: k, v: null }); },
        clear: function () { Object.keys(obj).forEach(function (k) { delete obj[k]; if (persist) post({ c274: "ls", k: k, v: null }); }); },
        key: function (i) { return Object.keys(obj)[i] || null; }
      };
      Object.defineProperty(s, "length", { get: function () { return Object.keys(obj).length; } });
      return s;
    }
    try { Object.defineProperty(window, "localStorage", { value: mkStore(LS, true), configurable: true }); } catch (e) {}
    try { Object.defineProperty(window, "sessionStorage", { value: mkStore(MEM, false), configurable: true }); } catch (e) {}
    var msgs = (C.msgs || []).map(function (m, i) { return { message_id: i, name: m.name, role: m.role, is_user: m.role === "user", message: m.message, mes: m.message, data: {} }; });
    var noop = function () { return { stop: function () {} }; };
    var api = {
      getVariables: getVariables, replaceVariables: function (o, opt) { pushVars("replace", o, opt); return Promise.resolve(); },
      insertOrAssignVariables: function (o, opt) { pushVars("merge", o, opt); return Promise.resolve(); }, insertVariables: function (o, opt) { pushVars("merge", o, opt); return Promise.resolve(); },
      updateVariablesWith: function (fn, opt) { var o = getVariables(opt), r = fn(o) || o; if (r && typeof r.then === "function") return r.then(function (x) { pushVars("replace", x || o, opt); return x; }); pushVars("replace", r, opt); return Promise.resolve(r); },
      deleteVariable: function (p, opt) { var o = isG(opt) ? GV : V, ks = keys(p), x = o; for (var i = 0; i < ks.length - 1; i++) { if (!x) return Promise.resolve(); x = x[ks[i]]; } if (x) delete x[ks[ks.length - 1]]; pushVars("replace", o, opt); return Promise.resolve({ delete_occurred: true }); },
      getvar: function (p) { return getPath(V, p); }, setvar: function (p, v) { setPath(p, v); },
      triggerSlash: slash, triggerSlashWithResult: slash, sendMessage: send, sendMessageAs: function (a, b) { send(b == null ? a : b); },
      getChatMessages: function () { return msgs.slice(); }, getLastMessageId: function () { return msgs.length - 1; }, getCurrentMessageId: function () { return msgs.length - 1; },
      substitudeMacros: function (s) { return String(s).replace(/\{\{user\}\}/gi, C.user || "").replace(/\{\{char\}\}/gi, C.char || ""); },
      generate: function (o) { var t = o && (o.user_input || o.prompt); if (t) send(t); return Promise.resolve(""); }, generateRaw: function () { return Promise.resolve(""); },
      eventOn: noop, eventOnce: noop, eventMakeFirst: noop, eventMakeLast: noop, eventOnButton: noop, eventRemoveListener: function () {}, eventEmit: function () { return Promise.resolve(); },
      getCharData: function () { return { name: C.char || "" }; }, getCurrentCharPrimaryLorebook: function () { return null; }, errorCatched: function (f) { return f; }
    };
    api.substituteMacros = api.substitudeMacros;
    Object.keys(api).forEach(function (k) { try { window[k] = api[k]; } catch (e) {} });
    window.TavernHelper = api;
    try { window.tavern_events = window.iframe_events = new Proxy({}, { get: function (t, k) { return String(k); } }); } catch (e) {}
    window.toastr = { success: toast, info: toast, warning: toast, error: toast, clear: function () {} };
    window.Mvu = { getMvuData: function () { return { stat_data: clone(V) }; }, replaceMvuData: function (d) { pushVars("replace", d); return Promise.resolve(); }, setMvuVariable: function (d, p, v) { setPath(p, v); return Promise.resolve(true); }, getMvuVariable: function (d, p) { return getPath(V, p); }, events: new Proxy({}, { get: function (t, k) { return String(k); } }) };
    window.SillyTavern = { getContext: function () { return { chat: msgs.map(function (m) { return { name: m.name, is_user: m.is_user, mes: m.message }; }), name1: C.user || "", name2: C.char || "", characters: [], chatMetadata: { variables: V }, variables: { local: { get: function (k) { return getPath(V, k); }, set: function (k, v) { setPath(k, v); } }, global: { get: function (k) { return getPath(GV, k); }, set: function (k, v) { setPath(k, v, { type: "global" }); } } }, executeSlashCommandsWithOptions: slash, executeSlashCommands: slash }; } };
    document.addEventListener("click", function (e) { var x = e.target && e.target.closest && e.target.closest("[data-send],[data-reply],[data-choice]"); if (x) send(x.getAttribute("data-send") || x.getAttribute("data-reply") || x.getAttribute("data-choice") || x.textContent); });
  }
  function ctx274(th, c) {
    try {
      const nm = (typeof me === "function" && me()) || T("你", "you");
      return { vars: (th && vars(th, c)) || (c && c.card270 ? norm(clone((c.card270.mvu || {}).init || {})) : {}), gvars: S.gv270 || {}, ls: (th && th.ls270) || {}, user: nm, char: (c && c.n) || "",
        msgs: ((th && th.msgs) || []).filter(m => m && typeof m.txt === "string").slice(-30).map(m => ({ name: m.who === "me" ? nm : m.who === "sys" ? "system" : (c && c.n) || "", role: m.who === "me" ? "user" : m.who === "sys" ? "system" : "assistant", message: String(m.txt).slice(0, 4000) })) };
    } catch (_) { return {}; }
  }
  function frame(html, h, ctx) {
    const J = JSON.stringify(ctx || {}).replace(/<\//g, "<\\/");
    const doc = '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data: https:; media-src data: https:; style-src \'unsafe-inline\'; font-src data:; script-src \'unsafe-inline\'; connect-src \'none\'">'
      + "<script>(" + shim274.toString() + ")(" + J + ");<\/script>"
      + '<meta name="color-scheme" content="dark"><style>html,body{margin:0;padding:8px;background:#17131f;color:#eee;font:13px/1.5 system-ui,sans-serif;overflow:hidden}img{max-width:100%}pre{white-space:pre-wrap;margin:0}</style>' + html;
    const f = document.createElement("iframe");
    f.setAttribute("sandbox", "allow-scripts");   /* card274/277：只开脚本，不给同源 / 网络 / 跳转 / 表单 */ f.setAttribute("referrerpolicy", "no-referrer");
    f.style.cssText = "width:100%;border:0;border-radius:12px;background:rgba(255,255,255,.04);height:" + (h || 220) + "px";
    f.srcdoc = doc; return f;
  }

  /* ---------- 每轮提示词 ---------- */
  function score(chunk, hay) {
    const toks = String(chunk).toLowerCase().match(/[a-z0-9]{3,}|[一-鿿]{2}/g) || []; if (!toks.length) return 0;
    let n = 0; const seen = {}; toks.forEach(t => { if (seen[t]) return; seen[t] = 1; if (hay.indexOf(t) >= 0) n++; }); return n;
  }
  function tailChunks(text) { const out = []; let s = String(text || ""); while (s.length) { let cut = Math.min(s.length, 800); const nl = s.lastIndexOf("\n", cut); if (nl > 300 && cut < s.length) cut = nl; out.push(s.slice(0, cut)); s = s.slice(cut); } return out; }
  window.card270Block = function (th, ctx) {
    try {
      if (!th || !Array.isArray(th.cast)) return "";
      const ids = (typeof speakersOf === "function" ? speakersOf(th) : th.cast).filter(id => has(ch(id))).slice(0, 2); if (!ids.length) return "";
      const hay = (((ctx && ctx.txt) || "") + "\n" + (th.msgs || []).slice(-8).map(m => m.txt || "").join("\n")).toLowerCase();
      const out = [];
      ids.forEach((id, i) => {
        const c = ch(id), k = K(c), head = i === 0 ? LIM.head : 3000;
        if (k.sim) out.push("SIMULATOR CARD — \"" + c.n + "\" is a simulator / game master, NOT one fixed character. Act as the system and narrator: let the player set their own identity (if they have not yet, briefly ask who they want to be), then generate NPCs, places, events and drama on the fly strictly within the creator's rules below. Give every NPC a name, a short look and a consistent personality, keep track of them, and voice them in dialogue. Every character is an adult (18+). Never present yourself as a single fixed persona.");
        if (k.persona) {
          let s = (k.sim ? "SIMULATOR RULES for " : "FULL CHARACTER CARD for ") + c.n + " (written by the creator — authoritative; stay true to every detail, never recite it, {{user}} means the player):\n" + k.persona.slice(0, head);
          if (k.persona.length > head) {
            const parts = tailChunks(k.persona.slice(head)).map(t => [score(t, hay), t]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, 3);
            if (parts.length) s += "\n[More details from the card that are relevant right now:]\n" + parts.map(x => x[1]).join("\n…\n");
          }
          out.push(s);
        }
        if (k.examples) out.push("HOW " + c.n + " TALKS (example exchanges from the card — match the voice and format, never repeat these lines):\n" + k.examples.slice(0, i === 0 ? LIM.examples : 1200));
        const always = loreOf(c).filter(e => e && e.always && e.txt).map(e => "- " + e.txt);
        if (always.length) { let n = 0; const keep = always.filter(x => (n += x.length) <= 6000); out.push("ALWAYS-ON WORLD RULES (from the card's world book):\n" + keep.join("\n")); }
        const v = vars(th, c);
        if (v) out.push("CURRENT VARIABLES (game state tracked by the app — treat as true; numbers are exact):\n" + JSON.stringify(v).slice(0, 4000) + (k.mvu.rules ? "\nVARIABLE RULES (from the creator):\n" + String(k.mvu.rules).slice(0, 3000) : ""));
      });
      if (out.length) out.push("OUT OF CHARACTER: if the player writes inside (( )) / （（ ）） or says OOC, 暂停剧情, 跳出角色, 作者 or similar, pause the roleplay and answer them plainly as the storyteller (short, helpful, in their language), then resume only when they continue the story.");   /* card276 · 李逵：叫 AI 暂停剧情它一直在扮演，完全不理 */
      return out.join("\n\n");
    } catch (e) { console.warn("[card270] block", e); return ""; }
  };
  window.card270Json = function (th) {
    try {
      if (!th) return ""; const c = (th.cast || []).map(ch).find(has); if (!c) return ""; const k = K(c); const bits = [];
      if (vars(th, c)) bits.push('"vars":[["<variable path, e.g. player.hp>", <new value>, "<why, few words>"]] — list EVERY variable that changed in this reply (empty array if none). Do the arithmetic yourself from CURRENT VARIABLES. Never write _.set(...) or variable updates inside beats.');
      if (k.regex.length || /panel|状态栏|<\w+>/i.test(k.mvu.rules || "") || loreOf(c).some(e => e.always && /<[A-Za-z_][\w-]*>/.test(e.txt || ""))) bits.push('"panel":"<if the card or world rules ask for a status block / tagged block, put that raw block here exactly in the card\'s format; otherwise empty string>" — never put such blocks inside beats.');
      return bits.length ? "Add to the same JSON: " + bits.join(" ") : "";
    } catch (_) { return ""; }
  };

  /* ---------- 回复之后：执行变量、收状态栏 ---------- */
  if (typeof playBeats === "function") {
    const PB0 = playBeats;
    playBeats = async function (th, r) {
      try {
        const c = th && (th.cast || []).map(ch).find(has);
        if (c && r && typeof r === "object") {
          const v = vars(th, c); let changed = 0;
          const apply = (p, val) => { if (v && setPath(v, p, val)) changed++; };
          if (Array.isArray(r.vars)) r.vars.slice(0, 40).forEach(x => { if (Array.isArray(x) && x.length >= 2) apply(x[0], x[1]); else if (x && typeof x === "object" && x.path) apply(x.path, x.value); });
          (r.beats || []).forEach(b => { if (b && typeof b.text === "string") { const t = stripSets(b.text, apply); const k = K(c); if (k.regex.length || r.panel !== undefined) { b.text = t.replace(/<([A-Za-z_][\w-]{0,40})>[\s\S]*?<\/\1>/g, m => { if (!r.panel) r.panel = m; else if (String(r.panel).indexOf(m) < 0) r.panel += "\n" + m; return ""; }).trim(); } else b.text = t; } });
          r.beats = (r.beats || []).filter(b => !b || typeof b.text !== "string" || b.text.trim());
          if (typeof r.panel === "string" && r.panel.trim()) th.panel270 = { raw: r.panel.slice(0, 20000), at: Date.now() };
          if (changed || th.panel270) { try { save(); } catch (_) {} setTimeout(pin, 50); }
        }
      } catch (e) { console.warn("[card270] after", e); }
      return PB0.apply(this, arguments);
    };
  }

  /* ---------- 计费：重卡每轮多扣单位 ---------- */
  function weight(c) {
    const k = c && c.card270; if (!k) return 1;
    const chars = Math.min(k.persona.length, LIM.head) + Math.min(k.examples.length, LIM.examples) + loreOf(c).filter(e => e.always).reduce((a, e) => a + Math.min((e.txt || "").length, 3000), 0);
    let u = chars <= 4000 ? 1 : chars <= 12000 ? 2 : 3;
    if (Object.keys(k.mvu.init || {}).length || k.html || k.regex.length) u += 1;
    return Math.min(4, u);
  }
  const gemsPerTurn = c => Math.round(weight(c) * PER_UNIT_GEMS() * 100) / 100;
  if (typeof aiCost === "function") {
    const A0 = aiCost;
    aiCost = function () { const base = A0.apply(this, arguments); try { const th = S.threads[curT]; const c = th && (th.cast || []).map(ch).find(has); if (c) return base * weight(c); } catch (_) {} return base; };
  }
  /* 多条开场白：新开单聊时随机挑一条 */
  if (typeof newThread === "function") {
    const N0 = newThread;
    newThread = function (kind, id) {
      let c = null, old;
      try { if (kind === "solo") { c = ch(id); const k = c && c.card270; if (k && k.openings.filter(Boolean).length > 1) { old = c.solo; const ops = k.openings.filter(Boolean); c.solo = ops[Math.floor(Math.random() * ops.length)]; } } } catch (_) {}
      let th; try { th = N0.apply(this, arguments); } finally { if (c && old !== undefined) c.solo = old; }
      /* 开场白里的 <status> 等标签：挪进状态栏，不在气泡里露出来 */
      try { const cc = kind === "solo" ? ch(id) : null; const T2 = th || (S.threads && S.threads["c:" + id]); if (T2 && cc && has(cc)) { const TG = /<([A-Za-z_][\w-]{0,40})>[\s\S]*?<\/\1>/g; let raw = ""; (T2.msgs || []).forEach(m => { if (typeof m.txt !== "string") return; const hit = m.txt.match(TG); if (hit) { raw += hit.join("\n") + "\n"; m.txt = m.txt.replace(TG, "").trim(); } }); T2.msgs = (T2.msgs || []).filter(m => typeof m.txt !== "string" || m.txt); if (raw.trim()) T2.panel270 = { raw: raw.trim(), at: Date.now() }; } } catch (_) {}
      return th;
    };
  }

  /* ---------- 聊天页：置顶状态栏 + 变量表 ---------- */
  let pinKey = "";
  /* card277：卡片脚本自己改了变量 / 存档时，不要因此重画状态栏（重画会把脚本的界面状态清掉，还可能来回刷新） */
  function ck270(th, v) { return curT + "|" + (th.panel270 ? th.panel270.at : 0) + "|" + JSON.stringify(v || {}); }
  function key270(th, v, p, box) { return curT + "|" + (th.panel270 ? th.panel270.at : 0) + "|" + JSON.stringify(v || {}).length + JSON.stringify(v || {}).slice(0, 200) + "|" + (p && p.parentNode === box && box.lastElementChild === p ? 1 : 0); }
  function pin() {
    try {
      const th = S.threads && S.threads[curT]; const box = document.getElementById("msgs");
      const c = th && (th.cast || []).map(ch).find(has);
      let p = document.getElementById("p270");
      if (!box || !c || !(c.card270.html || c.card270.regex.length || th.panel270 || vars(th, c))) { if (p) p.remove(); pinKey = ""; return; }
      const v = vars(th, c), html = panelHTML(c, th);
      /* card284 · 老板：状态卡留在聊天最下面，每来一条回复它就被挪到最后、重新载入，页面一直跳 ⇒
         状态栏改成固定在输入框上方的一条（默认折叠，只显示几个关键数值），点开才展开完整状态卡；不再跟着消息挪动，内容不变就不重画。 */
      const ck = ck270(th, v);
      const anchor = (() => { let a = document.getElementById("cin"); const scr = box.parentElement; while (a && a.parentElement && a.parentElement !== scr) a = a.parentElement; return a && a.parentElement === scr ? a : null; })();
      if (!p) { p = document.createElement("div"); p.id = "p270"; }
      if (anchor) { if (p.nextElementSibling !== anchor || p.parentNode !== anchor.parentNode) anchor.parentNode.insertBefore(p, anchor); }
      else if (p.parentNode !== box) box.appendChild(p);
      if (p.dataset.ck === ck && pinKey) return;
      pinKey = "k"; p.dataset.ck = ck;
      let open = p.dataset.open ? p.dataset.open !== "0" : false; if (!p.dataset.open) { try { open = localStorage.getItem("miru_p270open") === "1"; } catch (_) {} p.dataset.open = open ? "1" : "0"; }
      p.style.cssText = "margin:4px 12px;padding:6px 10px;border-radius:14px;background:rgba(20,16,28,.88);border:1px solid rgba(255,255,255,.1);flex:none;position:relative;z-index:2";
      const sum = v ? Object.entries(flat(v)).filter(([a, b]) => b == null || typeof b !== "object").slice(0, 4).map(([a, b]) => '<span style="white-space:nowrap">' + E(a.split(".").pop()) + " <b>" + E(b) + "</b></span>").join('<i style="opacity:.35"> · </i>') : "";
      const hd = '<div data-p270t="1" style="display:flex;gap:8px;align-items:center;cursor:pointer"><b style="font-size:12px;opacity:.85;flex:none">📊 ' + T("状态", "Status") + '</b><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;opacity:.8">' + (open ? "" : sum) + '</span><button data-p270v="1" class="btn btn-g btn-sm" style="padding:2px 8px">' + T("变量", "Variables") + '</button><span style="font-size:12px;opacity:.8">' + (open ? "▾" : "▸") + "</span></div>";
      /* card285 · 老板：回复时状态栏会闪 ⇒ 以前每次数值一变就把整块 innerHTML 清掉、iframe 重新载入（中间有一下空白）。
         现在标题行只在文字变了才换；状态卡先在后台载入新的一份（透明叠在旧的上面），载好再替换旧的，看起来就是数字直接变了。 */
      let H = p.querySelector(":scope>[data-p270t]"), W = p.querySelector(":scope>.p270w");
      if (!H || p.dataset.hd !== hd) { if (H) H.remove(); p.insertAdjacentHTML("afterbegin", hd); p.dataset.hd = hd; }
      [].forEach.call(p.children, x => { if (!x.matches("[data-p270t],.p270w")) x.remove(); });
      if (!open) { if (W) W.remove(); return; }
      if (!W) { W = document.createElement("div"); W.className = "p270w"; W.style.cssText = "max-height:46vh;overflow:auto;margin-top:6px;border-radius:12px;position:relative"; p.appendChild(W); }
      if (html) {
        W.querySelectorAll("iframe[data-p285n]").forEach(x => x.remove());
        [].forEach.call(W.children, x => { if (x.tagName !== "IFRAME") x.remove(); });
        const old = W.querySelector("iframe");
        const f = frame(html, Number(p.dataset.h) || 160, ctx274(th, c));
        if (old) {
          f.dataset.p285n = "1"; f.style.position = "absolute"; f.style.left = "0"; f.style.top = "0"; f.style.opacity = "0"; f.style.pointerEvents = "none";
          let done = false;
          const swap = () => { if (done || !f.isConnected) return; done = true; if (old.isConnected) old.remove(); delete f.dataset.p285n; f.style.position = ""; f.style.left = ""; f.style.top = ""; f.style.opacity = ""; f.style.pointerEvents = ""; };
          f.addEventListener("load", () => setTimeout(swap, 150)); setTimeout(swap, 1500);
        }
        W.appendChild(f);
      } else if (v) { W.innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:6px;font-size:12px">' + Object.entries(flat(v)).slice(0, 24).map(([a, b]) => '<span style="padding:2px 8px;border-radius:999px;background:rgba(255,255,255,.07)">' + E(a) + " <b>" + E(typeof b === "object" ? JSON.stringify(b) : b) + "</b></span>").join("") + "</div>"; }
    } catch (e) { console.warn("[card270] pin", e); }
  }
  setInterval(pin, 1200);
  function varSheet() {
    const th = S.threads[curT]; const c = th && (th.cast || []).map(ch).find(has); if (!c) return; const v = vars(th, c) || {};
    const d = sheet('<div class="top"><button data-c270x="1">‹</button><b>' + T("变量（只影响这个存档）", "Variables (this save only)") + '</b><button class="new" data-c270vs="1">' + T("保存", "Save") + "</button></div>"
      + '<div class="ed"><p class="xs faint">' + T("AI 每轮会按规则更新这些数值。也可以手动改，写成 JSON。", "The AI updates these each turn. You can edit the JSON by hand.") + '</p><textarea id="c270vj" rows="16" style="width:100%;font-family:monospace">' + E(JSON.stringify(v, null, 2)) + "</textarea>"
      + '<button data-c270vr="1" class="btn btn-g">' + T("恢复成角色卡里的初始值", "Reset to the card's initial values") + "</button></div>");
    d.addEventListener("click", e => {
      const t = e.target;
      if (t.closest("[data-c270vs]")) { try { th.mvu270 = norm(JSON.parse(d.querySelector("#c270vj").value)); save(); toastX(T("已保存", "Saved")); closeSheet(); pinKey = ""; pin(); } catch (_) { toastX(T("JSON 格式不对", "Invalid JSON")); } }
      if (t.closest("[data-c270vr]")) { th.mvu270 = norm(clone(c.card270.mvu.init)); save(); closeSheet(); pinKey = ""; pin(); }
    });
  }
  document.addEventListener("click", e => {
    const t = e.target; if (!t || !t.closest) return;
    if (t.closest("[data-p270v]")) { varSheet(); return; }
    if (t.closest("[data-p270t]")) { const p = document.getElementById("p270"); if (p) { p.dataset.open = p.dataset.open === "0" ? "1" : "0"; try { localStorage.setItem("miru_p270open", p.dataset.open); } catch (_) {} pinKey = ""; pin(); } return; }
    if (t.closest("[data-p270v]")) { varSheet(); return; }
  }, true);

  /* ---------- 编辑器外壳 ---------- */
  function sheet(html) {
    let d = document.getElementById("c270"); if (!d) { d = document.createElement("div"); d.id = "c270"; document.body.appendChild(d); }
    d.innerHTML = html; return d;   /* 重新渲染时保持滚动位置，不跳回顶部（手机上看起来像一直闪） */
  }
  function closeSheet() { const d = document.getElementById("c270"); if (d) d.remove(); }
  (function css() {
    if (document.getElementById("c270css")) return; const st = document.createElement("style"); st.id = "c270css";
    st.textContent = ".toast{z-index:10050!important}#c270{position:fixed;inset:0;z-index:9999;background:var(--bg,#0e0b14);color:var(--ink,#eee);overflow:auto;-webkit-overflow-scrolling:touch}"
      + "#c270 .top{position:sticky;top:0;z-index:3;display:flex;align-items:center;gap:8px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;background:inherit;border-bottom:1px solid rgba(255,255,255,.08)}#c270 .top b{flex:1;font-size:16px}#c270 .top button{background:none;border:0;color:inherit;font-size:15px;cursor:pointer}#c270 .top .new{background:linear-gradient(90deg,#e8b98a,#e87ea1);color:#1b1520;border-radius:999px;padding:6px 14px;font-weight:700}"
      + "#c270 .tabs270{display:none;gap:6px;padding:8px 14px}#c270 .tabs270 button{flex:1;padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:none;color:inherit}#c270 .tabs270 button.on{background:rgba(232,185,138,.18);border-color:#e8b98a}"
      + "#c270 .wrap{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:18px;padding:14px;max-width:1180px;margin:0 auto}#c270 .ed{display:flex;flex-direction:column;gap:12px;min-width:0;padding:14px}"
      + "#c270 .sec{border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:10px;background:rgba(255,255,255,.02)}#c270 .sec h4{margin:0;font-size:14px;display:flex;gap:8px;align-items:center}#c270 .sec h4 small{font-weight:400;opacity:.6;font-size:12px}"
      + "#c270 input,#c270 textarea,#c270 select{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:inherit;font:inherit}#c270 textarea{resize:vertical;line-height:1.6}"
      + "#c270 .row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}#c270 .grow{flex:1;min-width:0}#c270 .cnt{font-size:12px;opacity:.7}#c270 .cnt.bad{color:#ff8a8a;opacity:1}"
      + "#c270 .chips{display:flex;flex-wrap:wrap;gap:6px}#c270 .chips button{padding:5px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:none;color:inherit;font-size:12px;cursor:pointer}#c270 .chips button.on{background:#e8b98a;color:#1b1520;border-color:#e8b98a}"
      + "#c270 .av{width:84px;height:84px;border-radius:18px;background:rgba(255,255,255,.06) center/cover;border:1px dashed rgba(255,255,255,.2);color:inherit;font-size:12px;cursor:pointer;flex:none}"
      + "#c270 .gbtn{padding:8px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.14);background:none;color:inherit;cursor:pointer;font-size:13px}#c270 .pri{background:linear-gradient(90deg,#e8b98a,#e87ea1);color:#1b1520;border:0;font-weight:700}"
      + "#c270 .ent{border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px}#c270 details summary{cursor:pointer;font-size:13px;opacity:.85}"
      + "#c270 .pv{position:sticky;top:64px;align-self:start;border-radius:28px;border:1px solid rgba(255,255,255,.1);background:#120e19;overflow-x:hidden;overflow-y:auto;max-height:calc(100vh - 90px);display:flex;flex-direction:column}#c270 .tc{margin:10px 12px 14px;border:1px solid rgba(232,185,138,.25);border-radius:16px;background:rgba(255,255,255,.03);display:flex;flex-direction:column}#c270 .tc .tch{display:flex;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid rgba(255,255,255,.08);font-size:13px}#c270 .tc .tch small{opacity:.6;font-size:11px;flex:1}#c270 .tc .tcl{display:flex;flex-direction:column;gap:6px;padding:8px 10px;max-height:340px;overflow-y:auto}#c270 .tc .tcl .u{align-self:flex-end;background:rgba(158,123,255,.25);border-radius:14px 14px 4px 14px;padding:6px 10px;max-width:85%;font-size:13px;white-space:pre-wrap}#c270 .tc .tcl .bub{max-width:92%}#c270 .tc .ch{display:flex;flex-wrap:wrap;gap:4px;font-size:11px}#c270 .tc .ch span{padding:1px 7px;border-radius:999px;background:rgba(232,185,138,.15);color:#E8B98A}#c270 .tc .tcin{display:flex;gap:6px;padding:8px 10px;border-top:1px solid rgba(255,255,255,.08)}#c270 .tc .tcin input{flex:1;min-width:0;background:rgba(0,0,0,.3);border:1px solid rgba(255,255,255,.15);border-radius:999px;color:inherit;padding:8px 12px;font:inherit;font-size:13px}#c270 .pvf{resize:vertical;min-height:120px}"
      + "#c270 .pvh{display:flex;gap:10px;align-items:center;padding:12px;border-bottom:1px solid rgba(255,255,255,.08)}#c270 .pvh i{width:40px;height:40px;border-radius:50%;background:#2b2238 center/cover;flex:none}#c270 .pvh b{display:block}#c270 .pvh small{opacity:.7;font-size:12px}"
      + "#c270 .pvb{padding:12px;overflow:auto;display:flex;flex-direction:column;gap:10px}#c270 .bub{background:rgba(255,255,255,.06);border-radius:16px 16px 16px 4px;padding:10px 12px;line-height:1.7;white-space:pre-wrap;font-size:14px}#c270 .bub em{opacity:.7}"
      + "#c270 .sec,#c270 .sec h4,#c270 .row,#c270 .ed,#c270 .ent{text-align:left!important;justify-content:flex-start!important}#c270 .sec,#c270 .ent{align-items:stretch!important}#c270 .cost{font-size:12px;padding:8px 10px;border-radius:10px;background:rgba(232,185,138,.1);border:1px solid rgba(232,185,138,.25)}"
      + "@media (max-width:860px){#c270 .wrap{grid-template-columns:minmax(0,1fr);padding:0}#c270 .tabs270{display:flex}#c270 .wrap[data-tab=ed] .pv{display:none}#c270 .wrap[data-tab=pv] .ed{display:none}#c270 .pv{position:static;max-height:none;overflow:visible;margin:12px;border-radius:20px}}";
    document.head.appendChild(st);
  })();

  /* ---------- 编辑器 ---------- */
  let ED = null;   /* 正在编辑的草稿 */
  function draftOf(id) {
    const c = id ? ch(id) : null, k = c ? K(c) : null, w = c && c.w ? wd(c.w) : null;
    return {
      id: id || null, n: c ? c.n : "", g: c ? (c.g || "m") : "m", age: c ? String(c.age || 25) : "25", av: (id && S.art && S.art[id]) || "",
      tagline: k ? (k.tagline || txtOf(c.role)) : "", tags: k && k.tags.length ? k.tags.slice() : (w && w.tags) ? w.tags.slice(0, LIM.tags) : [],
      persona: k ? (k.persona || [txtOf(c.looks), txtOf(c.vibe)].filter(Boolean).join("\n\n")) : "",
      openings: k && k.openings.length ? k.openings.slice() : [c ? txtOf(c.solo) : ""],
      examples: k ? (k.examples || c.examples || "") : "",
      lore: (w ? ((w.pack && w.pack.lore) || w.lore || []) : []).map(e => ({ keys: (e.keys || []).slice(), txt: e.txt || "", always: !!e.always })),
      mvu: k ? JSON.stringify(k.mvu.init || {}, null, 2) : "{}", rules: k ? (k.mvu.rules || "") : "",
      html: k ? k.html : "", regex: k ? JSON.stringify(k.regex || [], null, 2) : "[]", tab: "ed", sim: !!(k && k.sim)
    };
  }
  function estimate(D) {
    const fake = { w: null, card270: { persona: D.persona, examples: D.examples, html: D.html, regex: safeJ(D.regex, []), mvu: { init: safeJ(D.mvu, {}) } } };
    const always = D.lore.filter(e => e.always).reduce((a, e) => a + Math.min(e.txt.length, 3000), 0);
    const chars = Math.min(D.persona.length, LIM.head) + Math.min(D.examples.length, LIM.examples) + always;
    let u = chars <= 4000 ? 1 : chars <= 12000 ? 2 : 3; if (Object.keys(fake.card270.mvu.init).length || D.html.trim() || fake.card270.regex.length) u += 1; u = Math.min(4, u);
    return { u, gems: Math.round(u * PER_UNIT_GEMS() * 100) / 100, chars };
  }
  function safeJ(s, d) { try { const v = JSON.parse(s); return v == null ? d : v; } catch (_) { return d; } }
  const cnt = (n, max) => '<span class="cnt' + (n > max ? " bad" : "") + '">' + n.toLocaleString() + " / " + max.toLocaleString() + T(" 字", "") + "</span>";

  function render() {
    const D = ED; if (!D) return; const est = estimate(D);
    const mvuOk = (() => { try { JSON.parse(D.mvu || "{}"); return true; } catch (_) { return false; } })(), rxOk = (() => { try { return Array.isArray(JSON.parse(D.regex || "[]")); } catch (_) { return false; } })();
    const d = sheet('<div class="top"><button data-c270x="1">‹ ' + T("返回", "Back") + '</button><b>' + (D.id ? T("编辑角色卡", "Edit character") : T("新建角色卡", "New character")) + '</b><button data-c270imp="1" class="gbtn">📥 ' + T("导入酒馆卡", "Import card") + '</button><button class="new" data-c270save="1">' + T("保存", "Save") + "</button></div>"
      + '<div class="tabs270"><button data-c270tab="ed" class="' + (D.tab === "ed" ? "on" : "") + '">✎ ' + T("编辑", "Edit") + '</button><button data-c270tab="pv" class="' + (D.tab === "pv" ? "on" : "") + '">👁 ' + T("预览", "Preview") + "</button></div>"
      + '<div class="wrap" data-tab="' + D.tab + '"><div class="ed">'
      + '<div class="cost" id="c270cost"></div>'
      /* ① 基本 */
      /* card280 · 会议纪要：模拟器不强制写固定人物 —— 选「模拟器」后，名字写模拟器的名字，人设里只写世界和生成规则（随机 NPC、事件、边界），AI 当系统 / 主持人，玩家开局自设身份 */
      + '<div class="sec"><h4>' + T("卡片类型", "Card type") + '</h4><div class="chips"><button data-c280sim="0" class="' + (D.sim ? "" : "on") + '">🧑 ' + T("角色卡（固定人物）", "Character (a fixed person)") + '</button><button data-c280sim="1" class="' + (D.sim ? "on" : "") + '">🎲 ' + T("模拟器（不固定人物，按规则随机生成）", "Simulator (no fixed character)") + "</button></div>" + (D.sim ? '<p class="cnt">' + T("名字填模拟器的名字（例如「人生模拟器」）；下面「背景 / 人设」里写世界观和生成规则：随机 NPC 的范围（年龄必须 18 岁以上、外貌、性格）、会发生哪些事件、哪些不能出现。玩家开局自己设定身份，AI 当系统和主持人按你的规则生成。", "Name = simulator name. In the persona box describe the world and generation rules; the player sets their own identity.") + "</p>" : "") + "</div>"
      + '<div class="sec"><h4>① ' + T("基本信息", "Basics") + '</h4><div class="row"><button class="av" data-c270av="1" style="' + (D.av ? "background-image:url('" + E(D.av) + "')" : "") + '">' + (D.av ? "" : "＋ " + T("头像", "Avatar")) + '</button><div class="grow" style="display:flex;flex-direction:column;gap:8px">'
      + '<input data-k="n" maxlength="40" placeholder="' + E(T("名字", "Name")) + '" value="' + E(D.n) + '"><div class="row"><div class="chips">' + [["m", T("男性", "Male")], ["f", T("女性", "Female")], ["x", T("非二元", "Non-binary")]].map(([k, l]) => '<button data-c270g="' + k + '" class="' + (D.g === k ? "on" : "") + '">' + l + "</button>").join("") + '</div><input data-k="age" type="number" min="18" max="999" style="width:90px" value="' + E(D.age) + '" placeholder="' + E(T("年龄", "Age")) + '"></div></div></div>'
      + '<div><input data-k="tagline" maxlength="' + LIM.tagline + '" placeholder="' + E(T("标语：一句话卖点，显示在卡片上", "Tagline: one-line pitch shown on the card")) + '" value="' + E(D.tagline) + '"></div>'
      + '<button class="gbtn" data-c270ai="tag" style="align-self:flex-start">✨ ' + T("AI 帮我写标语和标签", "AI: tagline & tags") + "</button>"
      + '<div><div class="cnt" style="margin-bottom:6px">' + T("标签（最多 " + LIM.tags + " 个）", "Tags (max " + LIM.tags + ")") + '</div><div class="chips">' + Array.from(new Set(TAGS().concat(D.tags))).map(t => '<button data-c270tag="' + E(t) + '" class="' + (D.tags.includes(t) ? "on" : "") + '">' + E(t) + "</button>").join("") + '</div><input data-c270tagadd="1" placeholder="' + E(T("自定义标签，回车添加", "Custom tag, press Enter")) + '" style="margin-top:8px"></div></div>'
      /* ② 人设 */
      + '<div class="sec"><h4>② ' + T("背景 / 人设", "Background / persona") + " <small>" + T("可以直接粘贴 YAML 或自由文本", "Plain text or YAML") + '</small></h4><textarea data-k="persona" rows="14" placeholder="' + E("name: …\ngender: …\nrace: …\npersonality: …\nappearance: …\nbackground: …") + '">' + E(D.persona) + "</textarea>"
      + '<div class="row"><button class="gbtn" data-c270ai="persona">✨ ' + T("AI 帮我写 / 扩写人设（根据名字、标语、标签和你写的几句话）", "AI: write / expand the persona") + "</button></div>"
      + '<div class="row"><span id="c270pc">' + cnt(D.persona.length, LIM.persona) + '</span><span class="cnt grow">' + T("每轮全量带前 " + LIM.head.toLocaleString() + " 字；超出部分按对话内容自动检索相关片段", "First " + LIM.head.toLocaleString() + " chars sent every turn; the rest is retrieved when relevant") + "</span></div></div>"
      /* ③ 开场白 + 示例 */
      + '<div class="sec"><h4>③ ' + T("开场白", "Opening messages") + " <small>" + T("写多条时，玩家进入会随机抽一条", "With several, one is picked at random") + "</small></h4>"
      + D.openings.map((o, i) => '<div class="ent"><div class="row"><b class="grow" style="font-size:12px">#' + (i + 1) + '</b><button class="gbtn" data-c270pv="' + i + '">👁 ' + T("预览这条", "Preview") + '</button>' + (D.openings.length > 1 ? '<button class="gbtn" data-c270odel="' + i + '">' + T("删除", "Delete") + "</button>" : "") + '</div><textarea data-o="' + i + '" rows="4" maxlength="' + LIM.opening + '" placeholder="' + E(T("*动作写在星号里* 台词直接写", "*Actions in asterisks* then dialogue")) + '">' + E(o) + "</textarea></div>").join("")
      + '<button class="gbtn" data-c270oadd="1">＋ ' + T("再加一条开场白", "Add another opening") + "</button>"
      + '<div class="row"><button class="gbtn" data-c270ai="open">✨ ' + T("AI 帮我写 3 条开场白", "AI: write 3 openings") + '</button><button class="gbtn" data-c270ai="ex">✨ ' + T("AI 帮我写对话示例", "AI: example dialogue") + "</button></div>"
      + '<details' + (D.examples ? " open" : "") + '><summary>' + T("对话示例（教 AI 说话的语气，选填）", "Example dialogue (optional)") + '</summary><textarea data-k="examples" rows="6" style="margin-top:8px" placeholder="{{user}}: …\n{{char}}: …">' + E(D.examples) + '</textarea><div id="c270ec">' + cnt(D.examples.length, LIM.examples) + "</div></details></div>"
      /* ④ 世界书 */
      + '<div class="sec"><h4>④ ' + T("角色世界书", "World book") + " <small>" + T("命中关键词才进入对话，不命中不计费；「常驻」每轮都带", "Entries load when a keyword comes up; Always = every turn") + '</small></h4><div class="row"><button class="gbtn" data-c270lj="1">📥 ' + T("上传世界书 JSON", "Upload world book JSON") + '</button><button class="gbtn" data-c270ladd="1">＋ ' + T("加一条", "Add entry") + '</button><span class="cnt">' + D.lore.length + " / " + LIM.entries + "</span></div>"
      + '<div class="row"><button class="gbtn" data-c270ai="lore">✨ ' + T("AI 帮我写世界书（5～8 条）", "AI: write 5-8 world book entries") + "</button></div>"
      + D.lore.map((e, i) => '<details class="ent"' + (i >= D.lore.length - 1 && !e.txt ? " open" : "") + '><summary>' + E((e.keys || []).join("，") || T("（无关键词）", "(no keywords)")) + (e.always ? " · " + T("常驻", "Always") : "") + " · " + e.txt.length + T(" 字", " chars") + '</summary><input data-lk="' + i + '" placeholder="' + E(T("关键词，用逗号隔开", "Keywords, comma separated")) + '" value="' + E((e.keys || []).join("，")) + '" style="margin-top:8px"><textarea data-lt="' + i + '" rows="4" maxlength="' + LIM.entry + '">' + E(e.txt) + '</textarea><div class="row"><label class="cnt"><input type="checkbox" data-la="' + i + '"' + (e.always ? " checked" : "") + ' style="width:auto"> ' + T("常驻", "Always on") + '</label><span class="grow"></span><button class="gbtn" data-c270ldel="' + i + '">' + T("删除", "Delete") + "</button></div></details>").join("")
      + "</div>"
      /* ⑤ MVU */
      + '<div class="sec"><h4>⑤ ' + T("变量（MVU）", "Variables (MVU)") + " <small>" + T("生命值、蓝条、金币、好感度…… AI 每轮按规则更新，数值由系统计算", "HP, MP, gold, affection… updated by the app each turn") + "</small></h4>"
      + '<textarea data-k="mvu" rows="7" style="font-family:monospace" placeholder=\'{"player":{"hp":{"value":100,"min":0,"max":100},"mp":50,"gold":10},"affection":0}\'>' + E(D.mvu) + "</textarea>" + (mvuOk ? "" : '<span class="cnt bad">' + T("JSON 格式不对", "Invalid JSON") + "</span>")
      + '<textarea data-k="rules" rows="3" placeholder="' + E(T("变量规则（选填）：例如 战斗每受一次伤扣 5~20 点 hp；hp 为 0 时角色倒下", "Variable rules (optional)")) + '">' + E(D.rules) + "</textarea>" + '<button class="gbtn" data-c270ai="mvu">✨ ' + T("AI 帮我写 / 修正变量（根据人设生成）", "AI: write / fix variables from the persona") + "</button></div>"
      /* ⑥ 前端 */
      + '<div class="sec"><h4>⑥ ' + T("状态栏 / 前端美化", "Status bar / HTML") + " <small>" + T("HTML + CSS，用 {{getvar::路径}} 显示变量；在沙盒里显示，不运行 JS", "HTML + CSS, {{getvar::path}} shows a variable; rendered in a sandbox without JS") + "</small></h4>"
      + '<textarea data-k="html" rows="6" style="font-family:monospace" placeholder=\'<div style="display:flex;gap:8px">❤️ {{getvar::player.hp}} · 💧 {{getvar::player.mp}} · 🪙 {{getvar::player.gold}}</div>\'>' + E(D.html) + "</textarea>" + '<button class="gbtn" data-c270ai="html">✨ ' + T("AI 帮我写 / 修正状态栏（用上面的变量）", "AI: write / fix the status bar from your variables") + "</button>"
      + '<details' + (D.regex.trim() !== "[]" ? " open" : "") + '><summary>' + T("正则脚本（从酒馆卡导入，高级）", "Regex scripts (imported, advanced)") + '</summary><textarea data-k="regex" rows="5" style="font-family:monospace;margin-top:8px" placeholder=\'[{"find":"<status>([\\\\s\\\\S]*?)</status>","replace":"<div class=s>$1</div>"}]\'>' + E(D.regex) + "</textarea>" + (rxOk ? "" : '<span class="cnt bad">' + T("JSON 格式不对", "Invalid JSON") + "</span>") + "</details></div>"
      + '<div class="row" style="padding-bottom:40px"><button class="gbtn pri grow" data-c270save="1">' + T("保存", "Save") + '</button><button class="gbtn grow" data-c270pub="1">🌐 ' + T("保存并公开发布", "Save & publish") + '</button><button class="gbtn grow" data-c270priv="1">🔒 ' + T("保存并私密发布", "Save & publish privately") + "</button></div>"
      + '</div><div class="pv" id="c270pv"></div></div>');
    paintPreview(); paintCost();
    return d;
  }
  let pvIdx = 0;
  function bubble(t) { return '<div class="bub">' + E(t).replace(/\*([^*\n]{1,400})\*/g, "<em>$1</em>").replace(/\{\{\s*user\s*\}\}/gi, T("你", "you")).replace(/\{\{\s*char\s*\}\}/gi, E(ED.n || "")) + "</div>"; }
  function paintPreview() {
    const D = ED, pv = document.getElementById("c270pv"); if (!D || !pv) return;
    const op = D.openings[Math.min(pvIdx, D.openings.length - 1)] || "";
    const TG = /<([A-Za-z_][\w-]{0,40})>[\s\S]*?<\/\1>/g, opTags = (op.match(TG) || []).join("\n"), opTxt = op.replace(TG, "").replace(/<!--[\s\S]*?-->/g, "").trim();   /* 开场白里的 <status> 之类：从正文拿出来，按状态栏样式显示 */
    pv.innerHTML = '<div class="pvh"><i style="' + (D.av ? "background-image:url('" + E(D.av) + "')" : "") + '"></i><div class="grow"><b>' + E(D.n || T("未命名", "Untitled")) + '</b><small>' + E(D.tagline || "") + '</small></div></div>'
      + '<div class="pvb"><div class="chips">' + D.tags.map(t => '<button class="on" style="pointer-events:none">' + E(t) + "</button>").join("") + "</div>"
      + (opTxt ? bubble(opTxt) : '<p class="cnt">' + T("写一条开场白，这里会显示玩家进入时看到的第一句话", "Write an opening message to preview it here") + "</p>") + '<div id="c270pvp"></div>'   /* 2026-12-05 老板：状态栏放在上面很怪 ⇒ 和酒馆一样放在回复下面 */
      + '<p class="cnt" style="text-align:center">' + T("↑ 玩家进入聊天时看到的样子", "↑ What the player sees first") + (D.openings.length > 1 ? T(" · 第 " + (pvIdx + 1) + "/" + D.openings.length + " 条", " · " + (pvIdx + 1) + "/" + D.openings.length) : "") + "</p></div>";
    const fake = { n: D.n, card270: { html: D.html, regex: safeJ(D.regex, []), mvu: { init: safeJ(D.mvu, {}) }, persona: "", examples: "", openings: [], tags: [] } };
    if (TC && TC.msgs.length) fake.card270.mvu.init = TC.v;   /* 测试聊天时，状态栏显示聊出来的变量 */
    const html = panelHTML(fake, null, (TC && TC.raw) || opTags || null), host = pv.querySelector("#c270pvp");
    if (host && html) { const fr = frame(html, 200); fr.className = "pvf"; host.appendChild(fr); }   /* 2026-12-05 李逵：状态栏 150px 看不全 ⇒ 300px，右下角可以拖高 */
    else if (host && Object.keys(fake.card270.mvu.init).length) host.innerHTML = '<div class="chips">' + Object.entries(flat(norm(fake.card270.mvu.init))).slice(0, 16).map(([a, b]) => '<button style="pointer-events:none">' + E(a) + " " + E(typeof b === "object" ? JSON.stringify(b) : b) + "</button>").join("") + "</div>";
    pv.insertAdjacentHTML("beforeend", tcHTML());
  }
  /* ---------- 2026-12-05 李逵：预览区「测试聊天」—— 在编辑页直接和角色聊几轮，看变量怎么变、状态栏长什么样（不扣钻、不保存，每次打开最多 20 轮） ---------- */
  let TC = null;
  const TCMAX = 20;
  function tcHTML() {
    const L = TC ? TC.msgs : [];
    return '<div class="tc"><div class="tch"><b>💬 ' + T("测试聊天", "Test chat") + "</b><small>" + T("不扣钻 · 不保存 · 最多 " + TCMAX + " 轮", "Free · not saved · up to " + TCMAX + " turns") + "</small>" + (L.length ? '<button class="gbtn" data-c270tcr="1">↺ ' + T("重来", "Reset") + "</button>" : "") + "</div>"
      + '<div class="tcl" id="c270tcl">' + (L.length ? L.map(m => m.u ? '<div class="u">' + E(m.t) + "</div>" : bubble(m.t) + (m.ch && m.ch.length ? '<div class="ch">' + m.ch.map(x => "<span>" + E(x) + "</span>").join("") + "</div>" : "")).join("") : '<p class="cnt">' + T("写好人设、变量和状态栏后，在这里说一句话，看看角色怎么回、变量怎么变、上面的状态栏怎么刷新。", "Say something to see how the character replies and how variables and the status bar update.") + "</p>") + (TC && TC.busy ? '<p class="cnt">' + T("对方正在输入…", "Typing…") + "</p>" : "") + "</div>"
      + '<div class="tcin"><input data-c270tci="1" maxlength="400" placeholder="' + E(T("说点什么试试…（回车发送）", "Say something… (Enter)")) + '"' + (TC && TC.busy ? " disabled" : "") + '><button class="gbtn" data-c270tcs="1">' + T("发送", "Send") + "</button></div></div>";
  }
  function tcScroll() { const l = document.getElementById("c270tcl"); if (l) l.scrollTop = l.scrollHeight; }
  async function tcSend() {
    const D = ED, inp = document.querySelector("#c270 [data-c270tci]"); if (!D || !inp) return;
    const tx = String(inp.value || "").trim(); if (!tx || (TC && TC.busy)) return;
    if (typeof ask !== "function") return toastX(T("AI 暂时不可用", "AI unavailable"));
    if (!TC) TC = { msgs: [], v: norm(safeJ(D.mvu, {})), raw: "", n: 0 };
    if (TC.n >= TCMAX) return toastX(T("测试聊天最多 " + TCMAX + " 轮，点「重来」再试", "Test chat limit reached — tap Reset"));
    TC.n++; TC.busy = 1; TC.msgs.push({ u: 1, t: tx }); paintPreview(); tcScroll();
    const op = D.openings[Math.min(pvIdx, D.openings.length - 1)] || "", hasV = Object.keys(TC.v || {}).length;
    const TG = /<([A-Za-z_][\w-]{0,40})>[\s\S]*?<\/\1>/g;
    try {
      const r = await ask("You are playing this character card in a short TEST chat inside the card editor. Stay fully in character. Reply in " + (Z() ? "Simplified Chinese" : "English") + ", 60-260 characters, actions in *asterisks*, address the player as 你/you. All characters are adults; no explicit sexual content.\nCHARACTER NAME: " + (D.n || "") + "\nCARD:\n" + String(D.persona || "").slice(0, 6000) + "\nEXAMPLE DIALOGUE:\n" + String(D.examples || "").slice(0, 1500) + "\nOPENING MESSAGE (already shown to the player):\n" + String(op).replace(TG, "").slice(0, 800)
        + (hasV ? "\nGAME VARIABLES NOW (JSON):\n" + JSON.stringify(TC.v).slice(0, 2500) + "\nVARIABLE RULES:\n" + String(D.rules || "").slice(0, 1500) + "\nAfter your reply, decide which variables change because of this turn (use dot paths like 好感度 or 角色.心情; numbers stay numbers)." : "")
        + "\nCHAT SO FAR:\n" + TC.msgs.slice(-12).map(m => (m.u ? "Player: " : (D.n || "Character") + ": ") + m.t).join("\n")
        + "\nReturn ONLY JSON {\"reply\":\"...\"" + (hasV ? ",\"set\":{\"path\":newValue}" : "") + "}.", { modelTier: "default", timeout: 45000, maxTokens: 1200 });
      let reply = String((r && (r.reply || r.text)) || "").trim(); if (!reply) throw new Error("empty");
      const ch = [];
      reply = stripSets(reply, (p, v) => { if (setPath(TC.v, p, v)) ch.push(p + " → " + v); });
      const tags = reply.match(TG); if (tags) { TC.raw = tags.join("\n"); reply = reply.replace(TG, "").trim(); }
      Object.entries((r && r.set && typeof r.set === "object") ? r.set : {}).slice(0, 12).forEach(([p, v]) => { if (v && typeof v === "object") return; const old = getPath(TC.v, p); if (old === v) return; if (setPath(TC.v, p, v)) ch.push(p + " " + (old === undefined ? "" : old + " ") + "→ " + getPath(TC.v, p)); });
      TC.msgs.push({ t: reply, ch });
      try { if (typeof track === "function") track("card270_testchat", { n: TC.n }); } catch (_) {}
    } catch (e) { TC.msgs.push({ t: T("（AI 这次没回上来，再发一次试试）", "(No reply this time — try again)"), ch: [] }); }
    TC.busy = 0; paintPreview(); tcScroll();
    const i2 = document.querySelector("#c270 [data-c270tci]"); if (i2) i2.focus();
  }
  document.addEventListener("click", e => {
    const t = e.target; if (!t || !t.closest || !t.closest("#c270")) return;
    if (t.closest("[data-c270tcs]")) { e.preventDefault(); tcSend(); }
    else if (t.closest("[data-c270tcr]")) { e.preventDefault(); TC = null; paintPreview(); }
  });
  document.addEventListener("keydown", e => { const t = e.target; if (t && t.dataset && t.dataset.c270tci && e.key === "Enter" && !e.isComposing) { e.preventDefault(); tcSend(); } });
  function paintCost() {
    const el = document.getElementById("c270cost"); if (!el || !ED) return; const est = estimate(ED);
    el.innerHTML = "💎 " + T("这张卡每轮约 <b>" + est.gems + " 💎</b>（" + est.u + " 个 AI 单位）· 每轮固定发送约 " + est.chars.toLocaleString() + " 字", "About <b>" + est.gems + " 💎</b> per turn (" + est.u + " AI units) · ~" + est.chars.toLocaleString() + " chars sent each turn")
      + '<br><span class="cnt">' + T("人设越长、带变量或状态栏，每轮消耗越高。核心人设写精，细节放进世界书（按关键词触发），既活又省。", "Longer personas, variables and status bars cost more per turn. Keep the core tight and move details into the world book.") + "</span>";
  }
  let paintT = 0;
  function soft() { clearTimeout(paintT); paintT = setTimeout(() => { paintPreview(); paintCost(); const pc = document.getElementById("c270pc"); if (pc) pc.innerHTML = cnt(ED.persona.length, LIM.persona); const ec = document.getElementById("c270ec"); if (ec) ec.innerHTML = cnt(ED.examples.length, LIM.examples); }, 250); }

  function openEditor(id) { ED = draftOf(id || null); pvIdx = 0; TC = null; render(); const dd = document.getElementById("c270"); if (dd) dd.scrollTop = 0; }
  /* 草稿每 3 秒存一份到 sessionStorage：页面刷新（比如发新版本）后回来自动恢复，不丢 */
  setInterval(() => { try { if (ED && document.getElementById("c270")) sessionStorage.setItem("c270draft", JSON.stringify({ at: Date.now(), D: ED, pv: pvIdx })); } catch (_) {} }, 3000);
  try { const j = JSON.parse(sessionStorage.getItem("c270draft") || "null"); if (j && j.D && Date.now() - j.at < 30 * 60e3) setTimeout(() => { if (!document.getElementById("c270")) { ED = j.D; pvIdx = j.pv || 0; render(); toastX(T("已恢复刚才没保存完的角色卡", "Restored your unsaved card")); } }, 3000); } catch (_) {}
  function bindEditor() {
    document.addEventListener("input", e => {
      const t = e.target; if (!ED || !t || !t.closest || !t.closest("#c270")) return;
      if (t.dataset.k) { ED[t.dataset.k] = t.value; if (t.dataset.k === "n" || t.dataset.k === "tagline" || t.dataset.k === "html" || t.dataset.k === "mvu" || t.dataset.k === "regex" || t.dataset.k === "persona" || t.dataset.k === "examples") soft(); }
      if (t.dataset.o != null) { ED.openings[+t.dataset.o] = t.value; pvIdx = +t.dataset.o; soft(); }
      if (t.dataset.lk != null) ED.lore[+t.dataset.lk].keys = t.value.split(/[,，、]+/).map(s => s.trim()).filter(Boolean).slice(0, 12);
      if (t.dataset.lt != null) ED.lore[+t.dataset.lt].txt = t.value.slice(0, LIM.entry);
      if (t.dataset.la != null) { ED.lore[+t.dataset.la].always = t.checked; soft(); }
    }, true);
    document.addEventListener("keydown", e => {
      const t = e.target; if (!ED || !t || !t.dataset || !t.dataset.c270tagadd || e.key !== "Enter") return; e.preventDefault();
      const v = t.value.trim().slice(0, 12); if (v && !ED.tags.includes(v) && ED.tags.length < LIM.tags) ED.tags.push(v); render();
    }, true);
    document.addEventListener("click", e => {
      const t = e.target; if (!t || !t.closest || !t.closest("#c270")) return; let x;
      if (t.closest("[data-c270x]")) { e.preventDefault(); if (ED || document.getElementById("c270vj")) { ED = null; try { sessionStorage.removeItem("c270draft"); } catch (_) {} closeSheet(); } return; }
      if ((x = t.closest("[data-c270tab]"))) { ED.tab = x.dataset.c270tab; render(); return; }
      if ((x = t.closest("[data-c270g]"))) { ED.g = x.dataset.c270g; render(); return; }
      if ((x = t.closest("[data-c280sim]"))) { ED.sim = x.dataset.c280sim === "1"; render(); return; }
      if ((x = t.closest("[data-c270tag]"))) { const v = x.dataset.c270tag; const i = ED.tags.indexOf(v); if (i >= 0) ED.tags.splice(i, 1); else if (ED.tags.length < LIM.tags) ED.tags.push(v); else toastX(T("最多 " + LIM.tags + " 个标签", "Max " + LIM.tags + " tags")); render(); return; }
      if (t.closest("[data-c270oadd]")) { ED.openings.push(""); render(); return; }
      if ((x = t.closest("[data-c270odel]"))) { ED.openings.splice(+x.dataset.c270odel, 1); pvIdx = 0; render(); return; }
      if ((x = t.closest("[data-c270pv]"))) { pvIdx = +x.dataset.c270pv; if (ED.tab === "ed" && window.innerWidth <= 860) ED.tab = "pv"; render(); return; }
      if (t.closest("[data-c270ladd]")) { if (ED.lore.length >= LIM.entries) return toastX(T("最多 " + LIM.entries + " 条", "Max " + LIM.entries)); ED.lore.push({ keys: [], txt: "", always: false }); render(); return; }
      if ((x = t.closest("[data-c270ldel]"))) { ED.lore.splice(+x.dataset.c270ldel, 1); render(); return; }
      if (t.closest("[data-c270lj]")) { pick(".json,application/json", async f => { const n = loreFromJSON(safeJ(await f.text(), null)); if (!n.length) return toastX(T("没在文件里找到世界书条目", "No entries found")); ED.lore = ED.lore.concat(n).slice(0, LIM.entries); toastX(T("导入了 " + n.length + " 条", "Imported " + n.length)); render(); }); return; }
      if (t.closest("[data-c270av]")) { pick("image/*", async f => { try { ED.av = await shrinkImg(f); render(); } catch (_) { toastX(T("图片读不了", "Couldn't read the image")); } }); return; }
      if (t.closest("[data-c270imp]")) { importInto(); return; }
      if ((x = t.closest("[data-c270ai]"))) { aiFix(x.dataset.c270ai, x); return; }
      if (t.closest("[data-c270save]")) { commit(null); return; }
      if (t.closest("[data-c270pub]")) { commit(false); return; }
      if (t.closest("[data-c270priv]")) { commit(true); return; }
    }, true);
  }
  bindEditor();
  /* ✨ AI 帮我写 / 修正：变量（MVU）和状态栏 —— 写错了也能一键修好 */
  async function aiFix(kind, btn) {
    if (!ED || typeof ask !== "function") return toastX(T("AI 暂时不可用", "AI unavailable"));
    const old = btn.textContent; btn.disabled = true; btn.textContent = T("✨ AI 正在写…", "✨ Writing…");
    try {
      const base = "CHARACTER: name=" + (ED.n || "") + "; gender=" + ED.g + "; age=" + ED.age + "; tagline=" + (ED.tagline || "") + "; tags=" + (ED.tags || []).join(",") + "\nPERSONA SO FAR:\n" + String(ED.persona || "").slice(0, 3500) + "\nWrite in " + (Z() ? "Simplified Chinese" : "English") + ". All characters are adults. No explicit sexual content.";
      const opt = { modelTier: "default", timeout: 40000, maxTokens: 2400 };
      if (kind === "persona") {
        const r = await ask("Write a rich, specific roleplay character card persona (800-1800 characters) as YAML-style 'key: value' lines: name, gender, age, identity, appearance, personality (shown through concrete behaviour), speech style, likes, dislikes, background, relationship to the player ({{user}}), a secret, boundaries. Keep everything the creator already wrote and expand it; invent the rest so it fits.\n" + base + "\nReturn ONLY JSON {\"persona\":\"...\"}.", opt);
        if (!r || !r.persona) throw new Error("x"); ED.persona = String(r.persona).slice(0, LIM.persona);
      } else if (kind === "tag") {
        const r = await ask("Give this character card a catchy one-line tagline (max 30 characters) and 3-6 short genre tags.\n" + base + "\nReturn ONLY JSON {\"tagline\":\"...\",\"tags\":[\"...\"]}.", opt);
        if (!r || !r.tagline) throw new Error("x"); ED.tagline = String(r.tagline).slice(0, LIM.tagline); (r.tags || []).forEach(t => { t = String(t).trim().slice(0, 12); if (t && !ED.tags.includes(t) && ED.tags.length < LIM.tags) ED.tags.push(t); });
      } else if (kind === "open") {
        const r = await ask("Write 3 different opening messages for this character (each 80-260 characters): a vivid scene in second person addressing the player as 你/you, the character's actions in *asterisks*, then his/her first line. Each sets a different situation.\n" + base + "\nReturn ONLY JSON {\"openings\":[\"...\",\"...\",\"...\"]}.", opt);
        const ops = (r && r.openings || []).map(String).filter(Boolean); if (!ops.length) throw new Error("x"); ED.openings = ED.openings.filter(o => String(o).trim()).concat(ops).slice(0, 10); pvIdx = Math.max(0, ED.openings.length - ops.length);
      } else if (kind === "ex") {
        const r = await ask("Write 3-4 short example exchanges that teach an AI this character's voice, format: '{{user}}: ...' then '{{char}}: ...' lines (actions in *asterisks*).\n" + base + "\nReturn ONLY JSON {\"examples\":\"...\"}.", opt);
        if (!r || !r.examples) throw new Error("x"); ED.examples = String(r.examples).slice(0, LIM.examples);
      } else if (kind === "lore") {
        const r = await ask("Write 5-8 world book (lorebook) entries for this character's world: places, people, organisations, items, rules, past events. Each has 1-4 trigger keywords and 60-300 characters of facts for the AI. Mark at most one core rule as always=true.\n" + base + "\nExisting entries: " + (ED.lore || []).map(e => (e.keys || []).join("/")).join("; ").slice(0, 600) + "\nReturn ONLY JSON {\"entries\":[{\"keys\":[\"...\"],\"text\":\"...\",\"always\":false}]}.", opt);
        const es = (r && r.entries || []).filter(e => e && e.text).map(e => ({ keys: [].concat(e.keys || []).map(String).filter(Boolean).slice(0, 6), txt: String(e.text).slice(0, LIM.entry), always: !!e.always })); if (!es.length) throw new Error("x"); ED.lore = ED.lore.concat(es).slice(0, LIM.entries);
      } else if (kind === "mvu") {
        const r = await ask("You design game-state variables (MVU) for an AI roleplay character card.\nCHARACTER CARD:\n" + String(ED.persona || "").slice(0, 3000) + "\nWHAT THE CREATOR WROTE IN THE VARIABLES BOX (may be broken or plain words):\n" + String(ED.mvu || "").slice(0, 1500) + "\nCREATOR RULES:\n" + String(ED.rules || "").slice(0, 1500) + "\nReturn ONLY JSON {\"init\":{...},\"rules\":\"...\"}. init: 3-8 variables that fit this character (e.g. affection, trust, location, mood, hp), numbers as {\"value\":N,\"min\":0,\"max\":100}, text as plain strings; keep any sensible variable the creator already meant. rules: short plain-language update rules in " + (Z() ? "Chinese" : "English") + ".", { modelTier: "default", timeout: 30000 });
        const init = r && r.init && typeof r.init === "object" ? r.init : null; if (!init) throw new Error("no json");
        ED.mvu = JSON.stringify(init, null, 2); if (r.rules) ED.rules = String(r.rules).slice(0, 3000);
      } else {
        const r = await ask("Write a compact status bar for an AI chat, as HTML + inline CSS only (no <script>, no external images or fonts). Dark translucent card, rounded, small gold labels, works at 360px width. Show these variables with the placeholder {{getvar::PATH}} (PATH uses dots for nesting):\n" + String(ED.mvu || "{}").slice(0, 2000) + "\nCharacter: " + String(ED.n || "") + ". Existing attempt (may be broken): " + String(ED.html || "").slice(0, 1500) + "\nReturn ONLY JSON {\"html\":\"...\"}.", { modelTier: "default", timeout: 30000 });
        const h = r && r.html ? String(r.html).replace(/<script[\s\S]*?<\/script>/gi, "") : ""; if (!h) throw new Error("no html");
        ED.html = h.slice(0, LIM.html);
      }
      toastX(T("✨ 写好了，看看右边预览；不满意可以再点一次", "Done — check the preview")); render();
    } catch (e) { toastX(T("AI 这次没写好，再点一次试试", "AI couldn't do it — try again")); btn.disabled = false; btn.textContent = old; }
  }
  function pick(accept, cb) { const inp = document.createElement("input"); inp.type = "file"; inp.accept = accept; inp.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0"; document.body.appendChild(inp); setTimeout(() => { try { inp.remove(); } catch (_) {} }, 120000); /* iOS Safari：不在页面里的 input 点了没反应 */ inp.addEventListener("change", () => { try { inp.remove(); } catch (_) {} const f = inp.files && inp.files[0]; if (f) Promise.resolve(cb(f)).catch(e => { console.warn("[card270] file", e); toastX(T("读取失败", "Read failed")); }); }); inp.click(); }
  async function shrinkImg(f) {
    const url = URL.createObjectURL(f);
    try { const im = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; }); const k = Math.min(1, 640 / Math.max(im.width, im.height)); const c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); return c.toDataURL("image/jpeg", 0.85); }
    finally { URL.revokeObjectURL(url); }
  }
  /* 世界书 JSON：ST World Info {entries:{0:{key,content,constant}}}、character_book {entries:[…]}、MIRU 导出 [{keys,txt}] */
  function loreFromJSON(j) {
    if (!j) return []; const d = j.data || j; const book = d.character_book || d;
    let arr = Array.isArray(book) ? book : book.entries ? (Array.isArray(book.entries) ? book.entries : Object.values(book.entries)) : [];
    return arr.filter(e => e && e.disable !== true && e.enabled !== false).map(e => ({
      keys: [].concat(e.keys || e.key || e.kw || []).map(String).map(s => s.trim()).filter(Boolean).slice(0, 12),
      txt: String(e.content != null ? e.content : e.txt != null ? e.txt : e.text || "").slice(0, LIM.entry), always: !!(e.constant || e.always)
    })).filter(e => e.txt.trim() && (e.keys.length || e.always)).slice(0, LIM.entries);
  }
  /* 从酒馆卡数据里拿 MVU / 前端 */
  function stExtras(d) {
    const out = { init: {}, rules: "", regex: [], lore: [] };
    try {
      /* card274 · 2026-12-05：酒馆 MVU 卡的 [InitVar] / 变量更新规则条目通常是「禁用 + 没有关键词」，名字写在 comment 里——原来 loreFromJSON 先把它们过滤掉了，变量一个都没导进来，所以聊天里变量永远不变 */
      const ents = (function () { const book = (d && d.character_book) || {}; const arr = Array.isArray(book.entries) ? book.entries : book.entries ? Object.values(book.entries) : [];
        return arr.filter(Boolean).map(e => ({ keys: [].concat(e.keys || e.key || []).map(String).map(s => s.trim()).filter(Boolean).slice(0, 12), txt: String(e.content != null ? e.content : e.txt != null ? e.txt : e.text || "").slice(0, 60000), always: !!(e.constant || e.always), off: e.disable === true || e.enabled === false, nm: String(e.comment || e.name || "") })).filter(e => e.txt.trim()); })();
      ents.forEach(e => {
        const tag = (e.nm + " " + e.keys.join(" ") + " " + e.txt.slice(0, 40)).toLowerCase();
        if (/\[initvar\]|initvar|init_var|初始变量|变量初始化/.test(tag)) { const m = e.txt.match(/\{[\s\S]*\}/); const j = m ? safeJ(m[0], null) || yamlish(e.txt) : yamlish(e.txt); if (j && typeof j === "object") Object.assign(out.init, j); return; }
        if (/\[mvu_update\]|mvu.?update|变量更新|变量规则|update rule|\[mvu/.test(tag)) { out.rules += (out.rules ? "\n" : "") + e.txt.slice(0, 3000); return; }
        if (!e.off && (e.keys.length || e.always) && out.lore.length < LIM.entries) out.lore.push({ keys: e.keys, txt: e.txt.slice(0, LIM.entry), always: e.always });
      });
      const ext = d.extensions || {};
      const rs = [].concat(ext.regex_scripts || [], (ext.SPreset && ext.SPreset.RegexBinding && ext.SPreset.RegexBinding.regexes) || []);
      rs.forEach(r => { if (!r || r.disabled) return; const placement = r.placement || [2]; if (placement.length && !placement.includes(2) && !placement.includes(1)) return; if (r.promptOnly) return; out.regex.push({ name: String(r.scriptName || "").slice(0, 60), find: String(r.findRegex || ""), replace: String(r.replaceString || "").slice(0, LIM.html) }); });
      const th = ext.tavern_helper || ext.TavernHelper_scripts; if (th) out.helper = true;
      /* card277：把酒馆助手脚本也收进来（新版 tavern_helper.scripts，可能套文件夹；旧版 TavernHelper_scripts） */
      out.scripts = []; const walk = a => (Array.isArray(a) ? a : []).forEach(s => { if (!s || typeof s !== "object") return; if (Array.isArray(s.scripts)) return walk(s.scripts); const content = s.content || s.script || ""; if (typeof content === "string" && content.trim() && out.scripts.length < 20) out.scripts.push({ name: String(s.name || "").slice(0, 60), content: content.slice(0, 60000), enabled: s.enabled !== false }); });
      if (th) walk(Array.isArray(th) ? th : th.scripts || []);
    } catch (e) { console.warn("[card270] extras", e); }
    return out;
  }
  /* 很宽松的 YAML（只认 key: value 和缩进对象），给 [initvar] 用 */
  function yamlish(s) {
    try {
      const root = {}; const stack = [[-1, root]];
      String(s).split(/\r?\n/).forEach(line => {
        if (!line.trim() || /^\s*#/.test(line) || /^\s*-\s/.test(line)) return; const m = line.match(/^(\s*)([^:]+):\s*(.*)$/); if (!m) return;
        const ind = m[1].length, key = m[2].trim().replace(/^['"]|['"]$/g, ""), val = m[3].trim();
        while (stack.length > 1 && stack[stack.length - 1][0] >= ind) stack.pop();
        const parent = stack[stack.length - 1][1];
        if (!val) { parent[key] = {}; stack.push([ind, parent[key]]); } else { const a = val.match(/^\[(.*),\s*['"]?(.*?)['"]?\]$/); parent[key] = a ? lit(a[1]) : lit(val); }
      });
      return Object.keys(root).length ? root : null;
    } catch (_) { return null; }
  }
  /* 导入到编辑器：PNG / JSON 走 app120 的安全闸（未成年拒收）后建角色，再把完整内容灌进来；YAML 直接进人设 */
  function importInto() {
    pick(".json,.png,.yaml,.yml,.txt,application/json,image/png", async f => {
      if (/\.(ya?ml|txt)$/i.test(f.name)) {
        const s = (await f.text()).slice(0, LIM.persona); ED.persona = s;
        const nm = s.match(/^\s*name\s*[:：]\s*(.+)$/im); if (nm && !ED.n) ED.n = nm[1].trim().slice(0, 40);
        const gd = s.match(/^\s*gender\s*[:：]\s*(.+)$/im); if (gd) ED.g = /女|female|woman|\bf\b/i.test(gd[1]) ? "f" : /非二元|non/i.test(gd[1]) ? "x" : "m";
        toastX(T("已把 YAML 放进「背景 / 人设」", "YAML added to the persona")); render(); return;
      }
      const buf = await f.arrayBuffer(); let obj = null, av = null;
      if (/\.png$/i.test(f.name) || f.type === "image/png") {
        const tx = window.cardIO ? cardIO.pngText(buf) : {}; const raw = tx.ccv3 || tx.chara; if (!raw) return toastX(T("这张图里没有角色卡数据", "No character data in this image"));
        obj = safeJ(cardIO.b64utf8(raw), null); try { av = await shrinkImg(new Blob([buf], { type: "image/png" })); } catch (_) {}
      } else obj = safeJ(new TextDecoder().decode(buf), null);
      if (!obj || !window.cardIO) return toastX(T("看不懂这个文件", "Couldn't read this file"));
      OPEN_AFTER = true; let id = null; try { id = cardIO.importCard(obj, av); } finally { OPEN_AFTER = false; }
      if (id && ch(id)) { if (ED && ED.id == null) { /* 新建时导入：直接换成导入出来的卡 */ } openEditor(id); }
    });
  }
  let OPEN_AFTER = false;
  /* app120 导入完成后调用：把完整人设、开场白、示例、MVU、正则灌进 card270 */
  function fromST(id, wid, d, sub) {
    const c = S.mine.chars[id], w = S.mine.worlds[wid]; if (!c) return; const k = K(c); sub = sub || (s => String(s || ""));
    const parts = [];
    if (d.description) parts.push(sub(d.description)); if (d.personality) parts.push((Z() ? "【性格】" : "[Personality] ") + sub(d.personality)); if (d.scenario) parts.push((Z() ? "【场景】" : "[Scenario] ") + sub(d.scenario));
    if (d.system_prompt) parts.push((Z() ? "【作者指令】" : "[Creator instructions] ") + sub(d.system_prompt)); if (d.post_history_instructions) parts.push(sub(d.post_history_instructions));
    k.persona = parts.join("\n\n").slice(0, LIM.persona);
    k.openings = [sub(d.first_mes)].concat((d.alternate_greetings || []).map(sub)).filter(Boolean).map(s => s.slice(0, LIM.opening)).slice(0, 20);
    k.examples = sub(d.mes_example).slice(0, LIM.examples); c.examples = k.examples;
    k.tagline = sub(d.creator_notes || "").split("\n")[0].slice(0, LIM.tagline); k.tags = (d.tags || []).map(String).slice(0, LIM.tags);
    const x = stExtras(d); k.mvu = { init: norm(x.init), rules: x.rules }; k.regex = x.regex; k.scripts = x.scripts || [];
    if (w) w.lore = x.lore.map(e => ({ keys: e.keys, txt: sub(e.txt), only: [], always: e.always }));
    if (x.helper || (k.regex.some(r => /<script/i.test(r.replace)))) setTimeout(() => toastX(T("这张卡用到了酒馆专用脚本（JS），MIRU 里只显示样式、不运行脚本", "This card uses Tavern scripts (JS); MIRU shows the styling but doesn't run scripts")), 1800);
    if (OPEN_AFTER) { try { c.__noOpen270 = 1; } catch (_) {} }
  }
  if (typeof openChar === "function") { const O0 = openChar; openChar = function (id) { try { const c = ch(id); if (c && c.__noOpen270) { delete c.__noOpen270; return; } } catch (_) {} return O0.apply(this, arguments); }; }

  /* 保存：写回角色和它的世界 */
  function commit(publish) { try { commit0(publish); } catch (e) { console.warn("[card270] save", e); toastX(T("保存失败：", "Save failed: ") + String((e && e.message) || e).slice(0, 80)); } }
  function commit0(publish) {
    const D = ED; if (!D) return;
    const bad = k => { try { const el = document.querySelector('#c270 [data-k="' + k + '"]'); if (el) { el.style.borderColor = "#ff6b6b"; const dt = el.closest("details"); if (dt) dt.open = true; el.scrollIntoView({ block: "center", behavior: "smooth" }); } } catch (_) {} };   /* 2026-12-05 老板：点保存没反应 —— 其实是变量 JSON 不对，提示被编辑页挡住了 ⇒ 提示放到最上层，并把出错的那一栏标红滚过去 */
    if (!D.n.trim()) { bad("n"); return toastX(T("先写名字", "Name is required")); }
    if (D.persona.length > LIM.persona) return toastX(T("人设超过 " + LIM.persona + " 字了", "Persona is over the limit"));
    let mv, rx; try { mv = norm(JSON.parse(D.mvu || "{}")); } catch (_) { const y = yamlish(D.mvu); if (y) mv = norm(y); else { mv = {}; if (String(D.mvu || "").replace(/[{}\s]/g, "")) { D.rules = (D.rules ? D.rules + "\n" : "") + String(D.mvu).replace(/^\s*\{\s*\}\s*/, "").trim(); D.mvu = "{}"; toastX(T("变量栏不是 JSON：这段文字已挪到「变量规则」，其余照常保存。点「✨ AI 帮我写」可以自动转成变量", "Variables weren't JSON: moved the text into rules and saved")); } } }   /* 2026-12-05 老板：变量写错就整张卡存不了 ⇒ 不再拦，自动兜底 */
    try { rx = JSON.parse(D.regex || "[]"); if (!Array.isArray(rx)) throw 0; } catch (_) { rx = []; D.regex = "[]"; }
    const age = Math.max(18, Math.min(999, parseInt(D.age, 10) || 25));
    if (/未成年|小学|初中|\bminor\b|\bloli\b|\bshota\b|\bchild\b/i.test(D.persona.slice(0, 3000) + " " + D.tagline) && age < 21) return toastX(T("⛔ 角色必须是成年人", "⛔ Characters must be adults"));
    let id = D.id, c = id ? S.mine.chars[id] : null;
    if (!c) {
      id = "u" + Date.now(); const wid = "uw" + Date.now(); const by = "@" + String((typeof me === "function" && me()) || "you").toLowerCase().replace(/\s+/g, "").slice(0, 24);
      c = S.mine.chars[id] = { n: D.n, age, g: D.g === "f" ? "f" : "m", h: "", w: wid, pal: ["#2B2238", "#0E0B14"], a: "charm", v: { pitch: 1, rate: 1 }, by, role: { en: "", zh: "" }, looks: { en: "", zh: "" }, vibe: { en: "", zh: "" }, tells: { en: [], zh: [] }, twist: { en: "", zh: "" }, likes: { en: "", zh: "" }, secret: { en: "", zh: "" }, pitch: { en: "", zh: "" }, solo: { en: "", zh: "" } };
      S.mine.worlds[wid] = { id: wid, or: D.g === "f" ? "gl" : "bl", cover: null, pal: c.pal, author: by, official: false, stats: [0, 0, 0], heat: S.heat, cast: [id], tags: [], title: { en: D.n, zh: D.n }, hook: { en: "", zh: "" }, premise: { en: "", zh: "" }, you: { en: "", zh: "" }, warn: { en: "", zh: "" }, rel: [], status: { time: { en: "", zh: "" }, place: { en: "", zh: "" } }, openings: [], lore: [] };
      S.works = S.works || []; S.works.unshift({ id, kind: "char", title: D.n, at: Date.now(), seed: 0 });
    }
    const bi = s => ({ en: s, zh: s });
    c.n = D.n.trim(); c.age = age; c.g = D.g === "f" ? "f" : "m"; if (D.g === "x") c.nb270 = 1; else delete c.nb270;
    const k = K(c);
    k.persona = D.persona; k.examples = D.examples.slice(0, LIM.examples); k.tagline = D.tagline.slice(0, LIM.tagline); k.tags = D.tags.slice(0, LIM.tags);
    k.openings = D.openings.map(s => String(s).slice(0, LIM.opening)).filter(s => s.trim()); k.mvu = { init: mv, rules: D.rules.slice(0, 3000) }; k.regex = rx.slice(0, 50); k.html = D.html.slice(0, LIM.html); k.sim = !!D.sim;
    c.examples = k.examples; c.role = bi(k.tagline); c.looks = bi(D.persona.slice(0, 600)); c.vibe = bi(D.persona.slice(0, 600));
    const op = k.openings[0] || ""; c.solo = bi(op); c.pitch = bi("“" + op.replace(/\*[^*]*\*/g, "").trim().slice(0, 80) + "”");
    const w = wd(c.w); if (w) { w.lore = D.lore.filter(e => e.txt.trim() && (e.keys.length || e.always)).slice(0, LIM.entries).map(e => ({ keys: e.keys, txt: e.txt.slice(0, LIM.entry), only: [], always: !!e.always })); w.tags = k.tags.slice(0, 6); w.hook = bi(k.tagline); w.title = bi(c.n); }
    if (D.av) { S.art = S.art || {}; S.art[id] = D.av; }
    try { Object.values(S.threads || {}).forEach(th => { if (th && th.kind === "solo" && th.cast && th.cast[0] === id && th.mvu270) { const fresh = norm(clone(mv)); Object.keys(fresh).forEach(key => { if (!(key in th.mvu270)) th.mvu270[key] = fresh[key]; }); } }); } catch (_) {}
    save(); ED.id = id; toastX(T("已保存", "Saved"));
    try { if (typeof track === "function") track("card270_save", { len: k.persona.length, lore: (w && w.lore || []).length, mvu: Object.keys(mv).length ? 1 : 0, fe: (k.html || k.regex.length) ? 1 : 0 }); } catch (_) {}
    if (publish !== null && window.CARD251 && CARD251.publishChar) {
      /* 2026-12-05 老板：发布完应该直接去试玩 ⇒ 发布成功后关掉编辑页，打开和这张卡的聊天 */
      Promise.resolve(CARD251.publishChar(id, !!publish)).then(ok => { if (!ok) return; ED = null; TC = null; try { sessionStorage.removeItem("c270draft"); } catch (_) {} try { closeSheet(); } catch (_) {} setTimeout(() => { try { openThread(dmThread96(id).id); } catch (_) { try { openChar(id); } catch (__) {} } }, 200); });
    }
    render();
    /* card274 · 2026-12-05 老板：保存完应该直接回到聊天页（看到新的状态栏 / 变量） */
    if (publish === null) setTimeout(() => { ED = null; TC = null; try { sessionStorage.removeItem("c270draft"); } catch (_) {} try { closeSheet(); } catch (_) {} pinKey = ""; try { openThread(dmThread96(id).id); } catch (_) { try { openChar(id); } catch (__) {} } setTimeout(() => { pinKey = ""; try { pin(); } catch (_) {} }, 400); }, 250);
  }

  /* ---------- 入口：创作页「我的角色卡」+ 新建按钮 ---------- */
  function entries() {
    try {
      return;   /* 2026-12-05 老板：入口放进「角色」分区（做角色卡 / 导入酒馆卡），不在创作页底部单独放大按钮 */
      const host = document.querySelector(".cre172"); if (!host || host.querySelector(".c270new")) return;
      const b = document.createElement("div"); b.className = "c270new"; b.style.cssText = "margin:12px 0";
      b.innerHTML = '<button class="btn" data-c270open="" style="width:100%">🎭 ' + T("新建角色卡（专业编辑 · 可导入酒馆卡 / 世界书 / 变量 / 状态栏）", "New character card (pro editor · import Tavern cards, world books, variables, status bars)") + "</button>";
      const anchor = host.querySelector(".c251mine") || host.querySelector(".pub210") || host.lastElementChild; if (anchor) anchor.insertAdjacentElement("beforebegin", b); else host.appendChild(b);
    } catch (_) {}
    try { document.querySelectorAll(".c251mine .card").forEach(card => { if (card.querySelector("[data-c270open]")) return; const pb = card.querySelector("[data-c251pub],[data-c251priv]"); const id = pb ? (pb.dataset.c251pub || pb.dataset.c251priv) : null; const row = card.querySelector(".row2"); if (!id || !row) return; row.insertAdjacentHTML("afterbegin", '<button class="btn btn-g btn-sm" data-c270open="' + E(id) + '">✎ ' + T("编辑", "Edit") + "</button>"); }); } catch (_) {}
  }
  document.addEventListener("click", e => { const x = e.target && e.target.closest && e.target.closest("[data-c270open]"); if (!x) return; e.preventDefault(); e.stopPropagation(); openEditor(x.dataset.c270open || null); }, true);
  let eq = 0; try { new MutationObserver(() => { if (eq) return; eq = 1; setTimeout(() => { eq = 0; entries(); }, 600); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}

  /* card274：状态栏 / 前端里的按钮（triggerSlash("/send …") 等）→ 填进聊天框发出去。只认我们自己画的沙盒 iframe */
  window.addEventListener("message", e => { try { const d = e.data || {}; if (d.c274 === "h" && typeof d.h === "number") { const f = [].find.call(document.querySelectorAll("iframe[sandbox]"), x => x.contentWindow === e.source); if (f) { f.style.height = Math.max(40, Math.min(1400, d.h + 6)) + "px"; const pp = document.getElementById("p270"); if (pp && pp.contains(f)) pp.dataset.h = Math.max(40, Math.min(1400, d.h + 6)); } return; }   /* card276：状态栏高度跟着内容走，不再固定 200px 再滚动 */
      const fr = [].find.call(document.querySelectorAll("iframe[sandbox]"), x => x.contentWindow === e.source); if (!fr) return;
      if (d.c274 === "toast") { toastX(String(d.t || "").slice(0, 160)); return; }
      if (d.c274 === "set" || d.c274 === "vars" || d.c274 === "ls") {
        const th = S.threads && S.threads[curT]; if (!th || !document.getElementById("p270") || !document.getElementById("p270").contains(fr)) return;   /* 只有聊天里的状态栏能写存档（编辑页预览不写） */
        const c = (th.cast || []).map(ch).find(has);
        const mergeInto = (a, b) => { Object.keys(b || {}).forEach(k => { if (k === "__proto__" || k === "constructor") return; const x = b[k]; if (x && typeof x === "object" && !Array.isArray(x) && !("value" in x) && a[k] && typeof a[k] === "object" && !Array.isArray(a[k]) && !("value" in a[k])) mergeInto(a[k], x); else a[k] = x; }); return a; };
        if (d.c274 === "ls") { th.ls270 = th.ls270 || {}; const k = String(d.k || "").slice(0, 200); if (d.v == null) delete th.ls270[k]; else { const s = String(d.v); if (s.length <= 200000 && JSON.stringify(th.ls270).length + s.length < 600000) th.ls270[k] = s; } }
        else if (d.c274 === "set") { if (!vars(th, c)) th.mvu270 = {}; setPath(vars(th, c), String(d.path || "").slice(0, 200), d.val); }
        else if (d.scope === "global") S.gv270 = norm(d.data && typeof d.data === "object" ? d.data : {});
        else { const nd = norm(d.data && typeof d.data === "object" ? d.data : {}); if (d.mode === "replace" || !vars(th, c)) th.mvu270 = nd; else mergeInto(vars(th, c), nd); }
        try { save(); } catch (_) {}
        try { const p = document.getElementById("p270"); if (p) p.dataset.ck = ck270(th, vars(th, c)); } catch (_) {}
        return;
      }
      if (d.c274 === "send" && typeof d.t === "string") { if (document.activeElement !== fr) return; if (Date.now() - (window.__c277s || 0) < 2500) return; window.__c277s = Date.now(); }   /* 只有玩家点在卡片里时才发，两次之间至少 2.5 秒 */
      if (d.c274 !== "send" || typeof d.t !== "string") return; const ok = [].some.call(document.querySelectorAll("iframe[sandbox]"), f => f.contentWindow === e.source); if (!ok) return; const ta = document.getElementById("cin"), b = document.querySelector("[data-send]"); if (!ta || !b) return toastX(T("先打开和角色的聊天", "Open the chat first")); ta.value = d.t.slice(0, 500); b.click(); } catch (_) {} });
  window.CARD270 = { open: openEditor, fromST, stExtras, loreFromJSON, applyRegex, panelHTML, setPath, getPath, stripSets, norm, yamlish, weight, gemsPerTurn, LIM };
})();


/* ===== 2026-12-05 李逵：角色卡发布后「打开」成了剧本、「编辑」跳去剧本制作台（card272）=====
   原因：「我的作品 / 我的故事」列表把所有发布的作品都当剧本处理（installWork → openStory，编辑走专业版工程）。
   ⇒ 角色卡（pack.meta.format = card，或本机角色卡里记着 c251cloud 的）：
     「打开」= 直接进和这个角色的聊天（状态栏、变量、开场白都在）；「编辑」= 打开角色卡编辑页。
     这台设备上没有这张卡的（别的设备做的）：先从发布的版本还原成本地角色卡，再打开编辑页。 */
(function () {
  "use strict";
  const T = (zh, en) => { try { return CL() === "zh" ? zh : en; } catch (_) { return zh; } };
  const toastY = m => { try { toast(m); } catch (_) {} };
  const FMT = {};   /* 作品 id → 是不是角色卡 */
  const mineChars = () => (typeof S !== "undefined" && S.mine && S.mine.chars) || {};
  const localOf = wid => { const m = mineChars(); return Object.keys(m).find(k => m[k] && m[k].c251cloud === wid) || null; };
  async function fetchWork(wid) { try { const r = await capi("/works?id=" + encodeURIComponent(wid)); return r && r.ok ? (r.j.work || r.j) : null; } catch (_) { return null; } }
  async function isCard(wid) {
    if (localOf(wid)) return true;
    if (wid in FMT) return FMT[wid];
    let w = await fetchWork(wid); if (!w) { await new Promise(r => setTimeout(r, 900)); w = await fetchWork(wid); }
    if (!w) return null;   /* card276 · 李逵「打开全凭运气」：网络慢时读不到作品，原来当成「不是角色卡」缓存起来，于是跳去剧本页 ⇒ 读不到就提示再点一次，不缓存 */
    const ok = !!(w && w.pack && w.pack.meta && (w.pack.meta.format === "card" || w.pack.meta.studio === "card")); /* card296：服务器以前把角色卡的 format 改成了 lite，看 studio 也算 */ FMT[wid] = ok; return ok;
  }
  const bi = v => (v && typeof v === "object" ? { zh: String(v.zh || v.en || ""), en: String(v.en || v.zh || "") } : { zh: String(v || ""), en: String(v || "") });
  async function ensureLocal(wid) {
    let id = localOf(wid); if (id) return id;
    const w = await fetchWork(wid); const L = w && w.pack && w.pack.meta && (w.pack.meta.leads || [])[0]; if (!L) return null;
    const nm = (L.n && typeof L.n === "object" ? (L.n.zh || L.n.en) : L.n) || w.title || "";
    id = "u" + Date.now(); const cw = "uw" + Date.now(), by = "@" + String((typeof me === "function" && me()) || "you").toLowerCase().replace(/\s+/g, "").slice(0, 24);
    const c = S.mine.chars[id] = { n: nm, age: Number(L.age) || 25, g: L.g === "f" ? "f" : "m", h: "", w: cw, pal: ["#2B2238", "#0E0B14"], a: "charm", v: { pitch: 1, rate: 1 }, by,
      role: bi(L.role), looks: bi(L.looks), vibe: bi(L.vibe), tells: { en: [], zh: [] }, twist: bi(""), likes: bi(L.likes), secret: bi(L.secret), pitch: bi(L.pitch), solo: bi(L.solo), boundary: bi(L.boundary), c251cloud: wid, c251st: w.status };
    if (L.card270 && typeof L.card270 === "object") { try { c.card270 = JSON.parse(JSON.stringify(L.card270)); if (c.card270.examples) c.examples = c.card270.examples; } catch (_) {} }
    S.mine.worlds[cw] = { id: cw, or: c.g === "f" ? "gl" : "bl", cover: null, pal: c.pal, author: by, official: false, stats: [0, 0, 0], heat: S.heat, cast: [id], tags: [], title: bi(nm), hook: bi(w.hook || ""), premise: bi(""), you: bi(""), warn: bi(""), rel: [], status: { time: bi(""), place: bi("") }, openings: [], lore: Array.isArray(L.lore) ? L.lore : [], skin263: L.skin263 || undefined };
    const pic = L.art || w.cover; if (pic) { S.art = S.art || {}; S.art[id] = pic; }
    S.works = S.works || []; S.works.unshift({ id, kind: "char", title: nm, at: Date.now(), seed: 0 });
    try { save(); } catch (_) {}
    return id;
  }
  function chat(id) { try { openThread(dmThread96(id).id); } catch (_) { try { openChar(id); } catch (__) {} } }
  window.addEventListener("click", e => {
    const t = e.target; if (!t || !t.closest) return;
    const a = t.closest("[data-wedit210],[data-wopen210]"); if (!a || a.dataset.c272pass) return;
    const edit = a.hasAttribute("data-wedit210"), id = a.getAttribute(edit ? "data-wedit210" : "data-wopen210");
    const charId = mineChars()[id] ? id : null;
    if (!charId && typeof wd === "function" && wd(id)) return;   /* 本机的剧本：照旧 */
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    (async () => {
      const card = charId ? true : await isCard(id);
      if (card === null) return toastY(T("网络有点慢，没读到这部作品，请再点一次", "Network is slow — please tap again"));
      if (!card) { a.dataset.c272pass = "1"; try { a.click(); } finally { delete a.dataset.c272pass; } return; }   /* 不是角色卡：交回原来的逻辑 */
      try { closeSheet(); } catch (_) {}
      if (edit) {
        const lid = charId || await ensureLocal(id);
        if (lid && window.CARD270 && CARD270.open) return CARD270.open(lid);
        return toastY(T("这张角色卡暂时打不开", "Can't open this card"));
      }
      const lid = charId || localOf(id);
      if (lid) return chat(lid);
      if (window.CARD251 && CARD251.openCard) CARD251.openCard(id);
    })();
  }, true);
  /* 「🎭 我的角色卡」每张卡加「💬 试玩」：直接进聊天 */
  window.addEventListener("click", e => { const x = e.target && e.target.closest && e.target.closest("[data-c272play]"); if (!x) return; e.preventDefault(); e.stopPropagation(); chat(x.dataset.c272play); }, true);
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; try { document.querySelectorAll(".c251mine .card").forEach(card => { if (card.querySelector("[data-c272play]")) return; const b = card.querySelector("[data-c270open]"); const id = b && b.dataset.c270open; const row = card.querySelector(".row2"); if (!id || !row) return; row.insertAdjacentHTML("afterbegin", '<button class="btn btn-sm" data-c272play="' + String(id).replace(/[^\w-]/g, "") + '">💬 ' + T("试玩", "Try") + "</button>"); }); } catch (_) {} }, 700); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
})();


/* ===== 2026-12-05 钻石数字 ×10（x10）=====
   老板：钻石数字整体放大 10 倍（价值不变）——充值到账、价格、消耗、免费奖励全部 ×10，看起来更大方。
   做法：服务器钱包里的数 ×10（老板在数据库执行 UPDATE … ×10，服务器写钱包时也统一 ×10）；
   App 里的价格、奖励等常量保持原来的「基础单位」不动，余额从服务器读回来时 ÷10，所以所有计算照旧；
   只在「显示」的时候把页面上所有「💎 数字」×10。这样几百处价格文案不用逐个改，也不会有漏改的地方对不上。
   ⚠ 换算过的数字后面带一个看不见的 U+2060，避免同一段文字被重复 ×10。聊天正文里的 💎 不动。 */
(function () {
  "use strict";
  const GX = 100; window.GX273 = GX;   /* 2026-12-05 老板：最终定为 ×100 */
  /* ① 服务器余额 ÷10（NOWPayments 的回执里 gems 是本次到账数，本来就是基础单位，不动） */
  if (typeof capi === "function" && !capi.__x10) {
    const C0 = capi;
    const W = async function (path) {
      const r = await C0.apply(this, arguments);
      try { if (r && r.j && typeof r.j === "object" && typeof r.j.gems === "number" && !/^\/nowpay/.test(String(path || ""))) r.j.gems = Math.round(r.j.gems / GX * 1000) / 1000; } catch (_) {}
      return r;
    };
    W.__x10 = 1; capi = W; try { window.capi = W; } catch (_) {}
  }
  /* ② 钱包同步：零头（比如聊天每轮 0.24）攒着，够 0.1 再报给服务器（服务器 ×10 后是整数），不再被取整吃掉 */
  if (typeof walletDiff === "function") {
    walletDiff = function () {
      const c = cloudInfo(); if (c.known == null) { c.known = S.keys; return; }
      const raw = (S.keys || 0) - c.known, sku = PENDING_SKU;
      const d = sku ? raw : (raw < 0 ? -Math.floor(-raw * GX + 1e-6) / GX : Math.floor(raw * GX + 1e-6) / GX);
      if (!d && !sku) return;
      c.known = sku ? S.keys : Math.round((c.known + d) * 1000) / 1000;
      const key = Date.now().toString(36) + Math.random().toString(36).slice(2, 7); PENDING_SKU = null;
      WQ = WQ.then(async () => {
        let r;
        if (sku) { r = await capi("/wallet", { json: { op: "purchase", sku, receipt: key } }); if (r && r.ok) track("purchase", { sku }); }
        else if (d < 0) r = await capi("/wallet", { json: { op: "spend", amount: Math.round(-d * 100) / 100, reason: "app", key } });
        else r = await capi("/wallet", { json: { op: "earn", amount: Math.min(d, 50), reason: "app", key } });
        const g = r && r.j && r.j.gems;
        if (r && r.status === 501) toast(CL() === "zh" ? "支付通道还在接入中，这次购买没有生效" : "Payments aren't connected yet — this purchase didn't go through");
        else if (r && r.status === 402) toast(CL() === "zh" ? "钻石不足（以服务器余额为准）" : "Not enough diamonds (server balance)");
        else if (r && r.status === 429 && d > 0) toast(CL() === "zh" ? "今天的免费钻石已经领满了" : "You've collected today's free diamonds");
        if (typeof g === "number") { const pend = Math.round(((S.keys || 0) - cloudInfo().known) * 1000) / 1000; S.keys = Math.round((g + pend) * 1000) / 1000; cloudInfo().known = g; save0(); keysChip(); }
      }).catch(() => {});
    };
  }
  /* ③ 显示：页面上所有「💎 N」「N 💎」×10 */
  const MK = "\u2060";
  const RE = /(💎\s?)(\d+(?:\.\d+)?)(?![\d.\u2060])|(\d+(?:\.\d+)?)(?![\d.\u2060])(\s?💎)/g;
  const fmt = v => { const x = Math.round(v * GX * 10) / 10; return (Number.isInteger(x) ? String(x) : x.toFixed(1)) + MK; };
  const conv = s => s.replace(RE, (m, a, b, c, d, off, all) => { if (a !== undefined) return a + fmt(+b); if (off > 0 && /[\d.]/.test(all[off - 1])) return m; return fmt(+c) + d; });
  window.X10conv = conv;
  const done = new WeakMap(), SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|CODE|PRE|NOSCRIPT)$/, SKC = /(^|\s)(msg|bub|bubble|m-narr|narrative135|say|ln|x10no)(\s|$)/;
  function skipEl(el) { for (let e = el, i = 0; e && e !== document.body && i < 12; e = e.parentElement, i++) { if (SKIP.test(e.tagName) || e.isContentEditable) return true; const c = e.className; if (typeof c === "string" && SKC.test(c)) return true; } return false; }
  function doText(n) { const v = n.data; if (!v || v.indexOf("💎") < 0 || done.get(n) === v) return; if (skipEl(n.parentElement)) { done.set(n, v); return; } const nv = conv(v); done.set(n, nv); if (nv !== v) n.data = nv; }
  function walk(root) {
    if (!root) return; if (root.nodeType === 3) return doText(root); if (root.nodeType !== 1 || SKIP.test(root.tagName)) return;
    if ((root.textContent || "").indexOf("💎") >= 0) { const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const L = []; let t; while ((t = tw.nextNode())) if (t.data.indexOf("💎") >= 0) L.push(t); L.forEach(doText); }
    ["title", "placeholder", "aria-label", "data-tip"].forEach(a => { try { (root.matches && root.matches("[" + a + "*='💎']") ? [root] : []).concat([...root.querySelectorAll("[" + a + "*='💎']")]).forEach(el => { const v = el.getAttribute(a), nv = conv(v); if (nv !== v) el.setAttribute(a, nv); }); } catch (_) {} });
  }
  function start() {
    walk(document.body);
    new MutationObserver(ms => { for (const m of ms) { if (m.type === "characterData") doText(m.target); else if (m.type === "attributes") walk(m.target); else m.addedNodes.forEach(walk); } })
      .observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["title", "placeholder", "aria-label"] });
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();

/* ===== 2026-12-05 专业版「打开得有点慢，网络可能不太好」（pro277）=====
   在老板电脑（Edge / Tabbit）上实测：点专业版后主线程一直正常（心跳每 0.5 秒都在），但编辑器页面本身迟迟下载不下来（框里 0 个元素），
   服务器收到的诊断记录也晚 13～40 秒才到 —— 是网络被占满了：背后的主站页面还在同时下载、播放几十个预告视频（首页一屏就加载 40 个左右），
   走 VPN / 网速一般时，编辑器的页面排在视频后面等。
   ⇒ 打开专业版的那一刻，把背后主站所有视频停下并断开下载（腾出网络给编辑器），关掉专业版后再恢复。 */
(function () {
  "use strict";
  const parked = [];
  function park() {
    document.querySelectorAll("video").forEach(v => {
      if (v.closest("#prox") || v.__p277) return;
      try { const src = v.getAttribute("src"); v.__p277 = { src, play: !v.paused }; v.pause(); if (src) { v.removeAttribute("src"); v.load(); } parked.push(v); } catch (_) {}
    });
  }
  function unpark() {
    while (parked.length) { const v = parked.pop(); const p = v.__p277; v.__p277 = null; try { if (p && p.src && !v.getAttribute("src")) v.setAttribute("src", p.src); if (p && p.play) { const r = v.play(); if (r && r.catch) r.catch(() => {}); } } catch (_) {} }
  }
  let open = false;
  new MutationObserver(() => {
    const on = !!document.getElementById("prox");
    if (on && !open) { open = true; park(); setTimeout(park, 1500); }
    else if (!on && open) { open = false; unpark(); }
  }).observe(document.body, { childList: true });
  window.__p277 = () => ({ open, parked: parked.length });
})();
/* ===== card280 · 2026-12-06 会议纪要（李逵）：长期记忆池 —— 导出 / 导入关系记忆，换个新档接着玩 =====
   「他记得的事」页面底部加两个按钮：
   · 📦 导出记忆：把这个存档的记忆（结构化记忆、到目前为止的摘要、好感度、变量）存成一个 .json 文件，也会复制到剪贴板；
   · 📥 导入记忆：选一个导出的文件（或粘贴内容），合并进当前存档（重复的不会重复记；好感度取较高的；已有的摘要后面接上导入的前情）。
   只动当前这个存档，不会改别的存档，也不会上传到别处。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const T = (a, b) => (Z() ? a : b);
  const say = m => { try { toast(m); } catch (_) {} };
  function pack(th) {
    const c = typeof ch === "function" && typeof mainOf === "function" ? ch(mainOf(th)) : null;
    return { miru_memory: 1, v: 1, at: new Date().toISOString(), title: th.title || "", char: c ? c.n : "", cast: (th.cast || []).map(id => { const x = ch(id); return { id, n: x ? x.n : "" }; }),
      mem2: (th.mem2 || []).filter(x => x && !x.del).map(x => ({ t: x.t, type: x.type, imp: x.imp, pin: x.pin || undefined, hush: x.hush || undefined, at: x.at })),
      mem: (th.mem || []).slice(-200), sum: th.sum && th.sum.t ? th.sum.t : "", love: th.love || {}, vars: th.mvu270 || null };
  }
  function exportMem() {
    const th = S.threads && S.threads[curT]; if (!th) return;
    const data = pack(th), txt = JSON.stringify(data, null, 2);
    try { navigator.clipboard && navigator.clipboard.writeText(txt).catch(() => {}); } catch (_) {}
    try { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([txt], { type: "application/json" })); a.download = "miru-memory-" + String(data.char || data.title || "save").replace(/[\\/:*?"<>|\s]+/g, "_").slice(0, 30) + "-" + new Date().toISOString().slice(0, 10) + ".json"; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); } catch (_) {}
    say(T("📦 已导出 " + data.mem2.length + " 条记忆（文件已下载，也复制到了剪贴板）", "📦 Exported " + data.mem2.length + " memories (downloaded + copied)"));
  }
  function importText(txt) {
    const th = S.threads && S.threads[curT]; if (!th) return;
    let d = null; try { d = JSON.parse(String(txt || "").trim()); } catch (_) {}
    if (!d || !d.miru_memory) return say(T("看不懂这个文件：请选从「导出记忆」得到的 .json", "Not a MIRU memory file"));
    let n = 0;
    (d.mem2 || []).slice(0, 400).forEach(x => { if (!x || !x.t) return; const r = typeof m2add === "function" ? m2add(th, { t: String(x.t), type: x.type, imp: x.imp, src: "import" }) : null; if (r) { if (x.pin) r.pin = true; if (x.hush) r.hush = true; n++; } });
    if (Array.isArray(d.mem)) { th.mem = th.mem || []; d.mem.forEach(s => { if (typeof s === "string" && !th.mem.includes(s)) th.mem.push(s); }); th.mem = th.mem.slice(-300); }
    if (d.sum) { const old = th.sum && th.sum.t ? th.sum.t : ""; th.sum = Object.assign({}, th.sum || {}, { t: (old ? old + "\n\n" : "") + T("【导入的前情】", "[Imported backstory] ") + String(d.sum).slice(0, 4000), at: Date.now() }); }
    if (d.love && typeof d.love === "object") { th.love = th.love || {}; const byName = {}; (d.cast || []).forEach(x => { if (x && x.n) byName[x.n] = x.id; });
      (th.cast || []).forEach(id => { const c = ch(id); const src = d.love[id] != null ? d.love[id] : (c && byName[c.n] != null ? d.love[byName[c.n]] : null); if (typeof src === "number") th.love[id] = Math.max(th.love[id] || 0, src); }); }
    if (d.vars && typeof d.vars === "object" && !th.mvu270) th.mvu270 = d.vars;
    try { save(); } catch (_) {}
    say(T("📥 已导入 " + n + " 条记忆，他会接着记得这些事", "📥 Imported " + n + " memories"));
    try { if (typeof m2Sheet === "function") m2Sheet(); } catch (_) {}
  }
  function importMem() {
    const inp = document.createElement("input"); inp.type = "file"; inp.accept = ".json,application/json,text/plain";
    inp.onchange = () => { const f = inp.files && inp.files[0]; if (!f) return; if (f.size > 3e6) return say(T("文件太大", "File too large")); f.text().then(importText); };
    inp.click();
  }
  document.addEventListener("click", e => {
    const t = e.target; if (!t || !t.closest) return;
    if (t.closest("[data-m280x]")) { e.preventDefault(); e.stopPropagation(); exportMem(); return; }
    if (t.closest("[data-m280i]")) { e.preventDefault(); e.stopPropagation(); importMem(); return; }
  }, true);
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; try { const s = document.querySelector(".m2s"); if (s && !s.querySelector("[data-m280x]")) s.insertAdjacentHTML("beforeend", '<div style="display:flex;gap:8px;margin-top:12px"><button class="btn btn-g" style="flex:1" data-m280x="1">📦 ' + T("导出记忆", "Export memory") + '</button><button class="btn btn-g" style="flex:1" data-m280i="1">📥 ' + T("导入记忆", "Import memory") + '</button></div><p class="xs faint" style="margin:6px 2px 0">' + T("聊崩了想重开？先导出，新开一局后再导入，他会记得你们之间发生过的事。", "Starting over? Export here, then import into the new save.") + "</p>"); } catch (_) {} }, 300); }).observe(document.body, { childList: true, subtree: true }); } catch (_) {}
  window.MEM280 = { pack, importText };
})();


/* ===== bgm286 · 2026-12-06 老板：在角色卡聊天页，后台还在放刚才短剧的音乐 =====
   原因：音乐只在离开聊天页（show 到别的页面）时才停；从一部剧的聊天直接换到另一段聊天，页面都是同一个聊天页，上一部剧的音乐就一直放。
   另外角色卡 / 自建角色没有所属的剧，以前也会套一首默认配乐。
   ⇒ 换到另一段对话时：新对话不属于任何剧 → 停掉音乐；属于另一部剧 → 先停掉，再按新剧的配乐放。没有所属剧的对话不再自动放配乐。 */
(function () {
  "use strict";
  if (typeof openThread !== "function" || typeof bgmStop !== "function") return;
  /* 角色卡（酒馆卡 / 自己做的卡）挂在一个自动生成的 uw… 世界下，不算「剧」，不放配乐 */
  /* 2026-12-06 老板：角色卡要自动放音乐 ⇒ 角色卡照常按它自己的世界配乐；只保留「换到另一段对话就先停掉上一首」 */
  const widOf = th => { try { if (!th) return null; if (th.wid) return th.wid; const c = typeof ch === "function" && th.cast ? ch(th.cast[0]) : null; return (c && c.w) || null; } catch (_) { return null; } };
  const O = openThread;
  openThread = function () {
    const prev = typeof curT !== "undefined" ? curT : null;
    const r = O.apply(this, arguments);
    try {
      if (curT !== prev) {
        const wid = widOf(S.threads && S.threads[curT]), want = typeof BGM !== "undefined" && BGM ? BGM.want : null;
        if (!wid || !want || want.wid !== wid) bgmStop();
      }
    } catch (_) {}
    return r;
  };
})();


/* ===== mc291 · 2026-12-06 老板：点「角色 → 我的角色卡」应该是单独一页 =====
   第三版（老板：还是丑；类名全部加 m291 前缀，之前 .mcb / .in / .top 和全站别的样式重名，被撑成一窄列）：做成和发现页一样的海报卡 —— 3:4 立绘铺满，名字和一句介绍压在图下方的渐变上，左上角状态标签；
   图下面一个主按钮「开始聊天」，再一排「编辑 / 公开发布」。电脑上一排 3～4 张，手机两张；第一格是「＋ 新角色卡」。 */
(function () {
  "use strict";
  const zh = () => (typeof CL === "function" ? CL() === "zh" : true);
  const T = (a, b) => zh() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  let tm = 0, lastK = null, SRV = null, srvAt = 0;
  const local = () => { try { return Object.keys((S.mine && S.mine.chars) || {}).filter(id => { const c = S.mine.chars[id]; const w = c && typeof wd === "function" ? wd(c.w) : null; return c && c.n && w && (w.cast || []).length === 1 && !w.pack && !w.community; }); } catch (_) { return []; } };
  function srv() { if (Date.now() - srvAt < 60000) return; srvAt = Date.now(); let tk = ""; try { tk = cloudInfo().token; } catch (_) {} if (!tk) return; Promise.resolve(capi("/works?mine=1")).then(r => { SRV = ((r && r.ok && r.j && r.j.works) || []).filter(w => w && w.format === "card"); lastK = null; paint(); }).catch(() => {}); }
  const chip = s => s === "live" ? '<i class="m291s live">' + T("已公开", "Live") + "</i>" : s === "private" ? '<i class="m291s priv">' + T("仅自己可见", "Only me") + "</i>" : s ? '<i class="m291s rev">' + T("审核中", "In review") + "</i>" : '<i class="m291s none">' + T("未发布", "Draft") + "</i>";
  const HUES = [[262, 330], [215, 280], [340, 20], [170, 220], [25, 340], [290, 200]];
  const ph = n => { const s = String(n || "?"); let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; const p = HUES[h % HUES.length]; return '<div class="m291p" style="background:linear-gradient(155deg,hsl(' + p[0] + ',55%,42%),hsl(' + p[1] + ',60%,22%))"><span>' + E(s.trim().charAt(0).toUpperCase()) + "</span></div>"; };
  const one = o => '<div class="m291c"><div class="m291v">' + (o.img ? '<img src="' + E(o.img) + '" alt="" loading="lazy">' : ph(o.name)) + chip(o.st) + '<div class="m291o"><b>' + E(o.name) + "</b>" + (o.sub ? "<small>" + E(o.sub) + "</small>" : "") + (o.far ? "<small>" + T("其他设备做的", "From another device") + "</small>" : "") + '</div></div><div class="m291a">' + o.btns + "</div></div>";
  function paint() {
    const d = document.getElementById("mc291"); if (!d) { clearInterval(tm); return; }
    srv();
    const ids = local(); const have = new Set(ids.map(id => S.mine.chars[id].c251cloud).filter(Boolean)); const extra = (SRV || []).filter(w => w && w.id && !have.has(w.id)).slice(0, 30);
    const k = ids.map(id => id + (S.mine.chars[id].c251st || "") + S.mine.chars[id].n).join(",") + "|" + extra.map(w => w.id + w.status).join(",");
    if (k === lastK) return; lastK = k;
    const body = d.querySelector(".m291b"); if (!body) return;
    const cnt = d.querySelector(".m291t em"); if (cnt) cnt.textContent = (ids.length + extra.length) || "";
    const add = '<button class="m291n" data-mc291new="1"><span>＋</span><b>' + T("新角色卡", "New character") + "</b><small>" + T("自己写，或导入酒馆卡", "Write one or import a card") + "</small></button>";
    body.innerHTML = '<div class="m291g">' + add
      + ids.map(id => { const c = S.mine.chars[id]; const sid = String(id).replace(/[^\w-]/g, ""); let img = ""; try { img = typeof artSrc === "function" ? String(artSrc(id) || "") : ""; } catch (_) {} if (/^data:image\/svg/.test(img)) img = "";
        let sub = ""; try { sub = String((c.card270 && c.card270.tagline) || (typeof L === "function" ? L(c.role) : "") || "").replace(/\s+/g, " ").slice(0, 44); } catch (_) {}
        return one({ img, name: c.n, sub, st: c.c251st, btns: '<button class="b1" data-c272play="' + sid + '">' + T("开始聊天", "Chat") + '</button><button data-c270open="' + E(id) + '">' + T("编辑", "Edit") + "</button>" + (c.c251st === "live" ? '<button disabled>' + T("已公开", "Live") + "</button>" : '<button data-c251pub="' + E(id) + '">' + T("公开发布", "Publish") + "</button>") }); }).join("")
      + extra.map(w => one({ img: typeof w.cover === "string" ? w.cover : "", name: w.title || "", sub: "", st: w.status, far: 1, btns: '<button class="b1" data-wopen210="' + E(w.id) + '">' + T("开始聊天", "Chat") + '</button><button class="wide" data-wedit210="' + E(w.id) + '">' + T("编辑", "Edit") + "</button>" })).join("") + "</div>"
      + '<p class="tip">' + T("公开发布后会出现在发现页「角色 · 社区角色」，聊的人越多越靠前；新卡前 7 天有额外曝光。", "Published cards appear in Discover → Characters; more chats rank higher.") + "</p>";
  }
  function open() {
    let d = document.getElementById("mc291"); if (!d) { d = document.createElement("div"); d.id = "mc291"; document.body.appendChild(d); }
    d.innerHTML = '<div class="m291t"><div class="m291h"><button data-mc291x="1" aria-label="back">‹</button><b>' + T("我的角色卡", "My characters") + '</b><em></em></div></div><div class="m291i"><div class="m291b"></div></div>';
    lastK = null; paint(); clearInterval(tm); tm = setInterval(paint, 1500);
  }
  function close() { const d = document.getElementById("mc291"); if (d) d.remove(); clearInterval(tm); }
  window.addEventListener("click", e => {
    const t = e.target; if (!t || !t.closest) return;
    if (t.closest("[data-mc291x]")) { e.preventDefault(); close(); return; }
    if (t.closest("[data-mc291new]")) { e.preventDefault(); close(); try { if (window.CARD270 && CARD270.open) CARD270.open(null); } catch (_) {} return; }
    if (t.closest("#mc291 .m291a button")) { if (t.closest("[data-c251pub],[data-c251priv]")) { [800, 2500, 6000].forEach(ms => setTimeout(() => { lastK = null; }, ms)); } else if (!t.closest("[disabled]")) setTimeout(close, 60); }
  }, true);
  const st = document.createElement("style");
  st.textContent = "#mc291{position:fixed;inset:0;z-index:9000;overflow:auto;color:#F6F0F4;background:radial-gradient(900px 500px at 80% -10%,rgba(232,126,161,.13),transparent 60%),radial-gradient(700px 500px at 0% 0%,rgba(122,99,201,.16),transparent 60%),#0e0b14}"
    + "#mc291 .m291t{position:sticky;top:0;z-index:3;background:rgba(14,11,20,.82);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid rgba(255,255,255,.07)}"
    + "#mc291 .m291h{max-width:1080px;margin:0 auto;display:flex;align-items:center;gap:12px;padding:calc(env(safe-area-inset-top,0px) + 12px) 20px 12px}#mc291 .m291h button{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);color:inherit;border-radius:999px;width:38px;height:38px;font-size:20px;line-height:1;cursor:pointer}#mc291 .m291h b{font-size:20px;font-weight:700;letter-spacing:.02em}#mc291 .m291h em{font-style:normal;font-size:13px;opacity:.5}"
    + "#mc291 .m291i{max-width:1080px;margin:0 auto;padding:22px 20px 70px}"
    + "#mc291 .m291g{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:18px;width:auto;max-width:none}"
    + "#mc291 .m291c{aspect-ratio:auto;width:auto;max-width:none;min-height:0;border-radius:20px;overflow:hidden;background:#17131f;border:1px solid rgba(255,255,255,.08);box-shadow:0 10px 30px rgba(0,0,0,.35);display:flex;flex-direction:column;transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease}#mc291 .m291c:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(0,0,0,.5);border-color:rgba(232,185,138,.35)}"
    + "#mc291 .m291v{position:relative;aspect-ratio:3/4;overflow:hidden;background:#201a2c}#mc291 .m291v img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}#mc291 .m291p{position:absolute;inset:0;display:grid;place-items:center}#mc291 .m291p span{font-size:72px;font-weight:800;color:rgba(255,255,255,.9);text-shadow:0 6px 24px rgba(0,0,0,.35)}"
    + "#mc291 .m291o{position:absolute;left:0;right:0;bottom:0;padding:54px 14px 12px;background:linear-gradient(transparent,rgba(12,9,18,.78) 45%,rgba(12,9,18,.96))}#mc291 .m291o b{display:block;font-size:17px;font-weight:700;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#mc291 .m291o small{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:12px;line-height:1.45;opacity:.72;margin-top:3px}"
    + "#mc291 .m291s{position:absolute;top:10px;left:10px;z-index:1;font-style:normal;font-size:11.5px;font-weight:600;padding:4px 10px;border-radius:999px;background:rgba(14,11,20,.62);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.14)}#mc291 .m291s.live{color:#8fe3b5;border-color:rgba(143,227,181,.4)}#mc291 .m291s.priv{color:#f0c896;border-color:rgba(240,200,150,.4)}#mc291 .m291s.rev{color:#a9c3ff;border-color:rgba(169,195,255,.4)}#mc291 .m291s.none{color:rgba(255,255,255,.75)}"
    + "#mc291 .m291a{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:12px}#mc291 .m291a button{padding:9px 6px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-size:13px;cursor:pointer;white-space:nowrap;transition:background .15s}#mc291 .m291a button:hover{background:rgba(255,255,255,.12)}#mc291 .m291a button[disabled]{opacity:.45;cursor:default}#mc291 .m291a .b1,#mc291 .m291a .wide{grid-column:1/-1}#mc291 .m291a .b1{background:linear-gradient(90deg,#e8b98a,#e87ea1);color:#1b1520;border:0;font-weight:700;font-size:14px;padding:10px 6px}#mc291 .m291a .b1:hover{filter:brightness(1.07);background:linear-gradient(90deg,#e8b98a,#e87ea1)}"
    + "#mc291 .m291n{border-radius:20px;border:1.5px dashed rgba(255,255,255,.22);background:rgba(255,255,255,.03);color:inherit;font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:260px;transition:background .15s,border-color .15s}#mc291 .m291n:hover{background:rgba(232,185,138,.08);border-color:rgba(232,185,138,.6)}#mc291 .m291n span{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;font-size:28px;background:linear-gradient(90deg,#e8b98a,#e87ea1);color:#1b1520}#mc291 .m291n b{font-size:15px}#mc291 .m291n small{font-size:12px;opacity:.55}"
    + "#mc291 .tip{font-size:12.5px;opacity:.45;margin:26px 0 0;line-height:1.7;text-align:center}"
    + "@media(max-width:560px){#mc291 .m291i{padding:16px 14px 60px}#mc291 .m291g{grid-template-columns:repeat(2,1fr);gap:12px}#mc291 .m291p span{font-size:54px}#mc291 .m291o b{font-size:15px}#mc291 .m291n{min-height:200px}}";
  document.head.appendChild(st);
  window.MC291 = { open, close };
})();

/* ===== au293 · 2026-12-06 老板：现在没有地方改创作者名字 =====
   作者中心名字旁边加 ✎：改的是账号的创作者名字（作品、世界书、创作者主页上显示的作者名），和「故事里的名字」无关。
   保存后服务器把已发布作品和世界书上的作者名一起换掉。 */
(function () {
  "use strict";
  const zh = () => (typeof CL === "function" ? CL() === "zh" : true);
  const T = (a, b) => zh() ? a : b;
  const E = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const say = m => { try { toast(m); } catch (_) {} };
  /* 「我的」页头部名字旁边也加一个 ✎（老板：这里加一个修改名字） */
  function mountMe() { try { const b = document.querySelector(".me267 .hd .nm>b"); if (!b || b.parentElement.querySelector("[data-au293]")) return; b.insertAdjacentHTML("afterend", '<button data-au293="me" title="' + T("改名字", "Rename") + '" style="background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);color:inherit;border-radius:999px;width:28px;height:28px;margin:0 6px;cursor:pointer;font-size:13px;vertical-align:middle">✎</button>'); } catch (_) {} }
  function mount() { mountMe(); try { const b = document.querySelector("#au262p .me .nm b"); if (!b || b.parentElement.querySelector("[data-au293]")) return; if (typeof S !== "undefined" && S.creatorName293) b.textContent = S.creatorName293; b.insertAdjacentHTML("afterend", '<button data-au293="1" title="' + T("改名字", "Rename") + '" style="background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);color:inherit;border-radius:999px;width:28px;height:28px;margin-left:8px;cursor:pointer;font-size:13px">✎</button>'); } catch (_) {} }
  function ask() {
    let tk = ""; try { tk = cloudInfo().token; } catch (_) {} if (!tk) return say(T("请先登录账号", "Please sign in first"));
    const cur = (document.querySelector("#au262p .me .nm b") || document.querySelector(".me267 .hd .nm>b") || {}).textContent || "";
    let d = document.getElementById("au293"); if (d) d.remove(); d = document.createElement("div"); d.id = "au293";
    d.style.cssText = "position:fixed;inset:0;z-index:10010;background:rgba(8,6,12,.72);display:grid;place-items:center;padding:20px";
    d.innerHTML = '<div style="width:min(420px,100%);background:#1a1524;border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:20px;color:#F6F0F4;box-shadow:0 20px 60px rgba(0,0,0,.5)"><b style="font-size:17px">' + T("创作者名字", "Creator name") + '</b><p style="font-size:12.5px;opacity:.6;margin:6px 0 14px;line-height:1.6">' + T("显示在你发布的作品、世界书和创作者主页上（2～24 个字）。改了以后，已发布的作品也会一起换成新名字。", "Shown on your works, world books and creator page (2–24 characters). Published works are updated too.") + '</p><input id="au293i" maxlength="24" value="' + E(cur) + '" style="width:100%;box-sizing:border-box;padding:12px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-size:15px"><div style="display:flex;gap:10px;margin-top:16px"><button data-au293x="1" style="flex:1;padding:11px;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:none;color:inherit;font:inherit;cursor:pointer">' + T("取消", "Cancel") + '</button><button data-au293s="1" style="flex:1;padding:11px;border-radius:12px;border:0;background:linear-gradient(90deg,#e8b98a,#e87ea1);color:#1b1520;font:inherit;font-weight:700;cursor:pointer">' + T("保存", "Save") + "</button></div></div>";
    document.body.appendChild(d); setTimeout(() => { const i = document.getElementById("au293i"); if (i) { i.focus(); i.select(); } }, 50);
  }
  async function saveName(btn) {
    const i = document.getElementById("au293i"); const name = String((i && i.value) || "").trim();
    if (name.length < 2) return say(T("名字至少 2 个字", "At least 2 characters"));
    btn.disabled = true; btn.textContent = T("保存中…", "Saving…");
    let r = null; try { r = await capi("/auth", { json: { op: "profile", name, creator: true } }); } catch (_) {}
    if (!r || !r.ok) { btn.disabled = false; btn.textContent = T("保存", "Save"); return say(r && r.j && /not allowed/.test(r.j.error || "") ? T("这个名字不能用，换一个", "That name isn't allowed") : T("没保存成功，稍后再试", "Couldn't save — try again")); }
    try { S.creatorName293 = name; cloudInfo().name = name; save(); } catch (_) {}
    try { const m = document.querySelector(".me267 .hd .nm>b"); if (m) m.textContent = name; document.querySelectorAll(".grow b").forEach(x => { if (x.textContent === (m && m.dataset.old)) x.textContent = name; }); } catch (_) {}
    try { if (document.querySelector(".me267") && typeof renderTab === "function" && S.lastTab) setTimeout(() => { try { renderTab(S.lastTab); } catch (_) {} }, 300); } catch (_) {}
    const b = document.querySelector("#au262p .me .nm b"); if (b) b.textContent = name; const av = document.querySelector("#au262p .me .av"); if (av && !av.querySelector("img")) av.textContent = name.charAt(0).toUpperCase();
    const d = document.getElementById("au293"); if (d) d.remove();
    const n = (r.j && r.j.works) || 0; say(n ? T("已改名，" + n + " 部作品的作者名也换好了", "Renamed — " + n + " works updated") : T("已改名", "Renamed"));
  }
  window.addEventListener("click", e => {
    const t = e.target; if (!t || !t.closest) return; let x;
    if (t.closest("[data-au293]")) { e.preventDefault(); e.stopPropagation(); ask(); return; }
    if (t.closest("[data-au293x]") || t.id === "au293") { e.preventDefault(); const d = document.getElementById("au293"); if (d) d.remove(); return; }
    if ((x = t.closest("[data-au293s]"))) { e.preventDefault(); saveName(x); return; }
  }, true);
  window.addEventListener("keydown", e => { if (e.key === "Enter" && e.target && e.target.id === "au293i") { const b = document.querySelector("[data-au293s]"); if (b) saveName(b); } });
  setInterval(mount, 800);
})();

/* ===== perf292 · 2026-12-06 老板：电脑网页版创作中心卡顿 / 点了没反应，我这边的浏览器复现不出来 =====
   ⇒ 电脑网页版常开一个很轻的卡顿探针：主线程一次卡住超过 1.5 秒，或者 1 秒一次的心跳断了 3 秒以上，就用 sendBeacon 报一条
   （卡了多久、当时在哪个页面、是哪个脚本 / iframe、页面上有多少 iframe 和视频、内存、浏览器）。每次打开最多报 30 条。查清楚后可以删。 */
(function () {
  "use strict";
  try {
    if (window.MIRU_TWA || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)) return;
    const BR = /[?&]bridge282=1/.test(location.search);   /* 专业版后台连接页也报（看它在老板的浏览器里有没有正常起来） */
    const sid = Math.random().toString(36).slice(2, 8), t0 = Date.now(); let n = 0, lastClick = "";
    const where = () => { try { const ov = ["prox", "cz261p", "au262p", "mc291", "c270", "lb256", "ss240", "g246"].filter(id => document.getElementById(id)); const sc = [...document.querySelectorAll(".screen")].filter(s => !s.hidden).map(s => s.id); return sc.concat(ov).concat(document.querySelector(".sheet") ? ["sheet"] : []).join(",") + "|" + ((typeof S !== "undefined" && S && S.lastTab) || ""); } catch (_) { return ""; } };
    const send = (step, extra) => { if (n >= 30) return; try { const m = performance.memory; const b = JSON.stringify({ events: [{ name: "prodiag", props: Object.assign({ p292: 1, sid, n: ++n, step, ms: Date.now() - t0, at: where(), click: lastClick, ifr: document.querySelectorAll("iframe").length, vid: [...document.querySelectorAll("video")].filter(v => !v.paused).length, nodes: document.getElementsByTagName("*").length, heap: m ? Math.round(m.usedJSHeapSize / 1e6) : 0, w: innerWidth, ua: navigator.userAgent.slice(-90) }, extra || {}) }] }); navigator.sendBeacon("/api/events", new Blob([b], { type: "application/json" })); } catch (_) {} };
    window.addEventListener("click", e => { try { const t = e.target && e.target.closest && e.target.closest("button,a,[data-cz261t],[data-cz261]"); lastClick = t ? (t.textContent || "").trim().slice(0, 16) + "@" + Math.round((Date.now() - t0) / 100) / 10 : ""; } catch (_) {} }, true);
    try { new PerformanceObserver(l => l.getEntries().forEach(e => { if (e.duration < 1500) return; const a = (e.attribution && e.attribution[0]) || {}; send("lt", { dur: Math.round(e.duration), who: [a.containerType, a.containerName, a.containerId, String(a.containerSrc || "").slice(0, 80)].filter(Boolean).join(" ") }); })).observe({ type: "longtask" }); } catch (_) {}
    let last = Date.now(); setInterval(() => { const now = Date.now(), gap = now - last - 1000; last = now; if (gap > 3000 && document.visibilityState === "visible") send("stall", { dur: gap }); }, 1000);
    /* 第二版：卡死不恢复的话上面两种都报不出来（要等卡完才有记录）⇒ 打开时报一条 boot；点创作页的格子 / 分区时，在点下去的那一刻先报一条，
       之后 40 秒每 0.5 秒一次心跳；专业版打开流程里原有的每一步路标（__bc）也接进来。心跳停在哪一步，就是卡在哪一步。 */
    send("boot", { path: location.pathname + location.hash, bridge: BR ? 1 : 0, top: window.top === window ? 1 : 0 }); if (BR) { setTimeout(() => send("bridge:5s", { ready: !!(window.MIRU_BRIDGE && typeof S !== "undefined") }), 5000); }
    if (!window.__bc) window.__bc = (step, extra) => { if (step !== "hb") send("bc:" + step, extra); };
    let hbT = 0, hbN = 0; const hbSend = () => { try { navigator.sendBeacon("/api/events", new Blob([JSON.stringify({ events: [{ name: "prodiag", props: { p292: 1, sid, step: "hb", ms: Date.now() - t0, at: where() } }] })], { type: "application/json" })); } catch (_) {} };
    window.addEventListener("click", e => { try { const x = e.target && e.target.closest && e.target.closest("[data-cz261t],[data-cz261],[data-crh],[data-back],.fab,[data-au262go]"); if (!x) return; n = Math.min(n, 20); send("tap", { txt: (x.textContent || "").trim().slice(0, 16) }); clearInterval(hbT); hbN = 0; hbT = setInterval(() => { if (++hbN > 80) return clearInterval(hbT); hbSend(); }, 500); } catch (_) {} }, true);
    window.addEventListener("pagehide", () => { try { send("hide", {}); } catch (_) {} });
    /* 2026-12-06 p296：每次点击到下一帧画出来超过 1.2 秒就记一条（点的是什么、卡了多久），老板说创作中心很多按钮都会卡，靠它找出是哪几个 */
    window.addEventListener("click", e => { try { const t0c = performance.now(); const tg = e.target && e.target.closest && e.target.closest("button,a,[data-cz261t],[data-cz261],[role=button]"); const txt = tg ? (tg.textContent || "").trim().slice(0, 18) : ""; const ds = tg ? Object.keys(tg.dataset || {}).slice(0, 2).join(",") : ""; requestAnimationFrame(() => setTimeout(() => { const d = Math.round(performance.now() - t0c); if (d > 1200) send("slowclick", { dur: d, txt, ds }); }, 0)); } catch (_) {} }, true);
    /* 头一分钟里同时在下的大请求（作品整包 / 图片），一分钟时汇总报一次，看开页时网络被什么占满 */
    setTimeout(() => { try { const R = performance.getEntriesByType("resource"); const g = {}; R.forEach(x => { const k = x.name.replace(location.origin, "").replace(/\?.*/, "").replace(/w_[a-z0-9]+/, "W").replace(/\/art\/.*/, "/art/*").slice(0, 40); g[k] = g[k] || [0, 0, 0]; g[k][0]++; g[k][1] += Math.round((x.transferSize || 0) / 1024); g[k][2] = Math.max(g[k][2], Math.round(x.duration)); }); const top = Object.entries(g).sort((p, q) => q[1][1] - p[1][1]).slice(0, 8).map(([k, v]) => k + ":" + v.join("/")).join(" ; "); send("net60", { top: top.slice(0, 400) }); } catch (_) {} }, 60000);
    /* 2026-12-06 p295：同步请求会把整页卡住（网速慢时十几秒），记下是谁发的、花了多久 */
    try { const XO = XMLHttpRequest.prototype.open, XS = XMLHttpRequest.prototype.send; XMLHttpRequest.prototype.open = function (m, u, a) { this.__p295 = a === false ? String(u || "").slice(0, 80) : ""; return XO.apply(this, arguments); }; XMLHttpRequest.prototype.send = function () { if (!this.__p295) return XS.apply(this, arguments); const t1 = Date.now(); try { return XS.apply(this, arguments); } finally { const d = Date.now() - t1; if (d > 300) send("syncxhr", { url: this.__p295, dur: d, why: String(new Error().stack || "").split("\n").slice(2, 6).join(" < ").slice(0, 240) }); } }; } catch (_) {}
    window.addEventListener("error", e => { try { if (e && e.message && !/ResizeObserver|Script error/.test(e.message)) send("err", { msg: String(e.message).slice(0, 120), src: String(e.filename || "").slice(-40) + ":" + (e.lineno || 0) }); } catch (_) {} });
  } catch (_) {}
})();

/* ===== 2026-12-06 sim295 · 用户发布的模拟器 =====
   老板截图：自己做的模拟器发布后，在「创作者专区」里成了一张没封面的📖剧本卡，点开也是按剧本（第 1 章 · 开局）在跑。
   原因：社区作品的点击统一走「装到本机 → 开剧本」，没有看作品是不是模拟器。
   ⇒ ① 模拟器不再进创作者专区，发现页「精选」最下面单独一行「🎲 模拟器」（带封面）；
      ② 凡是模拟器作品（不管从哪里点开），装好后进模拟器开局页（S253），不再当剧本打开。 */
(function () {
  "use strict";
  const T = (a, b) => { try { return CL() === "zh" ? a : b; } catch (_) { return a; } };
  const E = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  /* 老板：用户发布的是什么就按什么打开 —— 角色卡开角色卡、模拟器开模拟器、游戏开游戏、剧本开剧本（世界书本来就走自己的入口） */
  const SIMS = window.__sim295 = window.__sim295 || new Set(), CARDS = window.__card295 = window.__card295 || new Set();
  if (typeof capi === "function") {
    const C0 = capi;
    capi = async function () {
      const r = await C0.apply(this, arguments);
      try { const L = r && r.ok && r.j && r.j.works; if (Array.isArray(L)) L.forEach(w => { if (!w || !w.id) return; if (w.sim || w.gamekind) SIMS.add(w.id); else if (w.format === "card") CARDS.add(w.id); }); } catch (_) {}
      return r;
    };
  }
  let busy = 0;
  window.addEventListener("click", async e => {
    const t = e.target; if (!t || !t.closest) return;
    const x = t.closest("[data-cwork]"); if (!x) return;
    const id = x.getAttribute("data-cwork"); if (!id) return;
    if (CARDS.has(id)) { e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation(); const b = document.createElement("button"); b.hidden = true; b.setAttribute("data-c251", id); document.body.appendChild(b); try { b.click(); } catch (_) {} setTimeout(() => b.remove(), 0); return; }
    if (!(SIMS.has(id) || x.dataset.sim295 === "1")) return;
    e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    if (busy) return; busy = 1;
    try {
      const wid = await installWork(id); if (!wid) return;
      const w = wd(wid);
      if (w && !((w.pack && w.pack.sim) || w.sim240)) {
        try { const r = await capi("/works?id=" + encodeURIComponent(id)); if (r && r.ok && r.j && r.j.pack && r.j.pack.sim) { w.sim240 = r.j.pack.sim; save(); } } catch (_) {}
      }
      (window.openStory || openStory)(wid);
    } catch (_) {} finally { busy = 0; }
  }, true);

  const css = document.createElement("style");
  css.textContent = ".sim295{margin:18px 0 14px}.sim295 .row9{display:flex;gap:10px;overflow-x:auto;padding:2px 2px 6px;scrollbar-width:none}.sim295 .row9::-webkit-scrollbar{display:none}"
    + ".sim295 .gc{flex:0 0 132px;text-align:left;border:0;background:none;color:inherit;font:inherit;cursor:pointer;padding:0}"
    + ".sim295 .gi{height:176px;border-radius:14px;background:linear-gradient(160deg,#2a2140,#14111c) center/cover no-repeat;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;font-size:30px}"
    + ".sim295 .gi span{position:absolute;left:6px;top:6px;font-size:11px;padding:1px 7px;border-radius:999px;background:rgba(0,0,0,.55);color:#fff}"
    + ".sim295 .gc b{display:block;font-size:13px;margin-top:6px;line-height:1.4;max-height:2.8em;overflow:hidden}.sim295 .gc small{opacity:.6;font-size:11.5px}";
  document.head.appendChild(css);

  let sl = null, sAt = 0, sBusy = false;
  async function row() {
    try {
      const body = document.getElementById("htabBody"), old = document.querySelector(".sim295");
      if (!body || body.style.display === "none" || (typeof discChip !== "undefined" && discChip !== "main")) { if (old) old.remove(); return; }
      /* 放在整页最下面：创作者专区（.cz207）在发现页滚动区里、精选内容之后，有它就排在它后面 */
      const z = document.querySelector("#s-main .scroll > .cz207"), after = z && z.style.display !== "none" && z.parentElement.contains(body) ? z : null;
      const place = el => { if (after) { if (el.previousElementSibling !== after) after.after(el); } else if (el.parentElement !== body || body.lastElementChild !== el) body.appendChild(el); };
      if (old) { place(old); return; }
      if (!sl || Date.now() - sAt > 600000) { if (sBusy) return; sBusy = true; try { const r = await capi("/works?feed=sim&limit=40"); sl = (r && r.ok && r.j.works) || []; sAt = Date.now(); } catch (_) { sl = []; } sBusy = false; }
      if (!sl.length || document.querySelector(".sim295")) return;
      sl.forEach(w => SIMS.add(w.id));
      const box = document.createElement("div"); box.className = "sim295";
      box.innerHTML = ('<div class="sim295"><div class="cr8-h">🎲 ' + T("模拟器", "Simulators") + '</div><div class="row9">'
        + sl.slice(0, 16).map(w => '<button class="gc" data-cwork="' + E(w.id) + '" data-sim295="1"><div class="gi"' + (w.cover ? ' style="background-image:url(\'' + E(w.cover) + '\')"' : "") + ">" + (w.cover ? "<span>🎲 " + T("模拟器", "Simulator") + "</span>" : "🎲") + "</div><b>" + E(w.title) + "</b><small>" + E(w.author || "") + " · ▶ " + (w.plays || 0) + "</small></button>").join("")
        + "</div>").replace(/^<div class="sim295">/, "");
      place(box);
    } catch (_) {}
  }
  let q = 0;
  try { new MutationObserver(() => { if (q) return; q = 1; setTimeout(() => { q = 0; row(); }, 500); }).observe(document.body, { childList: true, subtree: true }); } catch (_) { setInterval(row, 1500); }
})();

/* ===== 2026-12-06 art297 · 角色头像兜底 =====
   老板截图（手机「创建世界」选角色）：一整页都是字母头像，没有人物。原因：官方剧男主的立绘只从 art/official/leads.json 里来，
   这个文件没加载成功、被旧缓存挡住，或者里面本来就没填图（如《谁是 S++》），就只剩按名字画的字母图。
   ⇒ 碰到这种角色（ld_ 开头、没有图），按它所属的作品去取作品包，用包里的人物立绘 / 角色卡图 / 素材 char_xx 按名字或 key 补上，
     同一部作品只取一次，取到后页面上的头像立刻换成真图，并存进本地。 */
(function () {
  "use strict";
  const asked = {};
  function put(cid, u) { try { S.art[cid] = u; document.querySelectorAll('img[data-art="' + cid + '"]').forEach(im => { if (im.src !== u) im.src = u; }); } catch (_) {} }
  async function fill(id) {
    let c = null; try { c = ch(id); } catch (_) {} const wid = c && c.ld126; if (!wid || asked[wid]) return; asked[wid] = 1;
    try {
      const r = await fetch("/api/works?id=" + encodeURIComponent(wid)).then(x => x.ok ? x.json() : null).catch(() => null); const p = r && r.pack; if (!p) return;
      const A = p.assets || {}, M = {};
      (p.characters || []).forEach(x => { const u = x.portrait || (x.key && A["char_" + x.key]) || ""; if (!u) return; if (x.key) M["#" + x.key] = u; if (x.name) M[x.name] = u; });
      ((p.meta && p.meta.leads) || []).forEach(L => { if (!L || !L.art) return; if (L.key) M["#" + L.key] = L.art; const n = L.n && typeof L.n === "object" ? L.n : { zh: L.n, en: L.n }; if (n.zh) M[n.zh] = L.art; if (n.en) M[n.en] = L.art; });
      const w = typeof wd === "function" ? wd(c.w) : null, cast = (w && w.cast) || [id];
      cast.forEach(cid => { try { if (S.art[cid]) return; const cc = ch(cid); if (!cc) return; const key = String(cid).split("_").slice(2).join("_"), n94 = cc.n94 || {}; const u = M["#" + key] || M[n94.zh] || M[n94.en] || M[typeof first === "function" ? first(cc.n) : cc.n] || M[cc.n]; if (u) put(cid, u); } catch (_) {} });
      try { save(); } catch (_) {}
    } catch (_) {}
  }
  if (typeof artSrc === "function") {
    const as = artSrc;
    artSrc = function (id) {
      const r = as.apply(this, arguments);
      try { if ((!r || /^data:image/.test(String(r))) && /^ld_/.test(String(id)) && !(S.art && S.art[id])) setTimeout(() => fill(id), 0); } catch (_) {}
      return r;
    };
  }
})();

/* ===== 2026-12-06 busy300 · 点了以后在等的时候给个转圈 =====
   老板：创作中心很多地方点下去是一段黑屏过渡，不知道是在加载还是卡死了，要有个「等待」的标识。
   ⇒ 点了按钮之后，如果 0.45 秒还没好、而且确实还在等（这次点击之后发出的网络请求还没回来），
     屏幕中间出一个转圈；请求回来就自动消失。点了没反应的普通按钮（只是换个状态）不会出现。最多转 8 秒。 */
(function () {
  "use strict";
  if (window.__busy300) return; window.__busy300 = 1;
  const st = document.createElement("style");
  st.textContent = "#busy300{position:fixed;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:rgba(14,11,20,.55);box-shadow:0 0 0 10px rgba(14,11,20,.35);z-index:2147483600;pointer-events:none;display:none}"
    + "#busy300::after{content:'';position:absolute;inset:6px;border-radius:50%;border:3px solid rgba(255,255,255,.16);border-top-color:#e8b98a;animation:busy300s .8s linear infinite}"
    + "#busy300.on{display:block}@keyframes busy300s{to{transform:rotate(360deg)}}";
  document.head.appendChild(st);
  let el = null, t0 = 0, inflight = 0, timer = 0;
  const F0 = window.fetch;
  window.fetch = function () {
    const mine = t0 && Date.now() - t0 < 1500; /* 只算点下去 1.5 秒内发出的请求 */ if (mine) inflight++;
    let p; try { p = F0.apply(this, arguments); } catch (e) { if (mine) inflight = Math.max(0, inflight - 1); throw e; }
    if (mine) p.then(() => { inflight = Math.max(0, inflight - 1); }, () => { inflight = Math.max(0, inflight - 1); });
    return p;
  };
  function tick() {
    const now = Date.now(), age = now - t0;
    const busy = t0 && age > 450 && age < 8000 && inflight > 0;
    if (!el) { el = document.createElement("div"); el.id = "busy300"; document.body.appendChild(el); }
    el.classList.toggle("on", !!busy);
    if (!t0 || age >= 8000 || (age > 450 && !busy)) { clearInterval(timer); timer = 0; t0 = 0; inflight = 0; el.classList.remove("on"); }
  }
  document.addEventListener("click", e => {
    try {
      const t = e.target && e.target.closest && e.target.closest("button,a,[role=button],[data-tab],[data-back],[data-cz261t],[data-cz261],[data-cwork],[data-c251]");
      if (!t || t.closest("#busy300,#s-chat,.chead,.composer")) return; /* 聊天里等 AI 回复有自己的提示，不叠转圈 */
      t0 = Date.now(); inflight = 0;
      if (!timer) timer = setInterval(tick, 120);
    } catch (_) {}
  }, true);
})();
