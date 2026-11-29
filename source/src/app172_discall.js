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

/* ===== 2026-11-30 卡顿第二轮（perf176）=====
   老板：App、网页、电脑都很卡，点回复、点按钮半天没反应。
   实测（打开一部剧到第一句台词）：
     · 每做一个动作都会把整个本地进度（约 1.3MB）重新写一遍：开一部剧要写 25 次，电脑上共 0.8 秒，手机上要好几秒，期间点什么都没反应；
     · 云端同步每 8 秒把 1.3MB 打包 3 次再上传，服务器每次都回「太大（413）」，白白卡一下，还一直重试；
     · 语音服务现在不通（/api/tts 全是 502），每一句台词都在反复请求。
   ⇒ ① 本地保存合并：连续的保存只在停手 0.7 秒后、浏览器空闲时写一次；切走 / 关页面 / 刷新前一定立刻写完，不会丢进度；
     ② 云端同步收到「太大」后 30 分钟内不再重试；
     ③ 语音服务连续失败 3 次，就暂停请求 3 分钟（这期间台词照常显示，只是没有配音），恢复后自动继续。 */
(function () {
  "use strict";
  /* ① 本地保存合并 */
  try {
    if (typeof saveRaw === "function" && !window.__save176) {
      const raw = saveRaw; let tm = 0, dirty = false;
      const flush = () => { if (!dirty) return; dirty = false; if (tm) { clearTimeout(tm); tm = 0; } try { raw(); } catch (_) {} };
      window.__save176 = flush;
      saveRaw = function () {
        dirty = true; if (tm) return;
        tm = setTimeout(() => { tm = 0; if (window.requestIdleCallback) requestIdleCallback(flush, { timeout: 1200 }); else flush(); }, 700);
      };
      addEventListener("pagehide", flush); addEventListener("beforeunload", flush);
      document.addEventListener("visibilitychange", () => { if (document.hidden) flush(); });
      /* 主动刷新 / 跳转前（代码里调 location.reload 等）也先写完 */
      try { const _r = location.reload.bind(location); location.reload = function () { flush(); return _r(); }; } catch (_) {}
    }
  } catch (_) {}
  /* ② 云端同步：太大就 30 分钟内别再打包上传 */
  try {
    if (typeof cloudPush === "function") {
      const _cp = cloudPush; let big = 0;
      cloudPush = async function (force) { if (big && Date.now() - big < 30 * 60e3 && !force) return; return _cp.apply(this, arguments); };
      if (typeof capi === "function") {
        const _capi = capi;
        capi = async function (path, opt) {
          const r = await _capi.apply(this, arguments);
          try { if (path === "/state" && opt && opt.method === "PUT") { if (r && r.status === 413) big = Date.now(); else if (r && r.ok) big = 0; } } catch (_) {}
          return r;
        };
      }
    }
  } catch (_) {}
  /* ③ 语音服务熔断 */
  try {
    const _f = window.fetch.bind(window); let fails = [], pauseUntil = 0;
    window.fetch = function (input, init) {
      let u = ""; try { u = typeof input === "string" ? input : (input && input.url) || ""; } catch (_) {}
      if (!/\/api\/tts\?/.test(u)) return _f(input, init);
      /* 2026-11-30 修：暂停期间不能「立刻」返回失败 —— 配音模块失败后会马上重试，立刻返回就成了死循环，整页卡死。延迟 0.8 秒再告诉它失败（不卡页面，也不拖慢台词）。 */
      if (Date.now() < pauseUntil) return new Promise(res => setTimeout(() => res(new Response("", { status: 503, statusText: "tts paused" })), 800));
      return _f(input, init).then(r => {
        if (r.status >= 500) { const n = Date.now(); fails = fails.filter(t => n - t < 60e3).concat([n]); if (fails.length >= 3) { pauseUntil = n + 3 * 60e3; fails = []; } }
        else if (r.ok) fails = [];
        return r;
      }, e => { const n = Date.now(); fails = fails.filter(t => n - t < 60e3).concat([n]); if (fails.length >= 3) { pauseUntil = n + 3 * 60e3; fails = []; } throw e; });
    };
  } catch (_) {}
})();

/* ===== 2026-11-30 剧内顶部栏强制统一（hdr175）=====
   老板：「最上部没统一，要和我上次发的（I Rejected the Alpha）一样，做成规则，强制一致」。
   规则：聊天 / 剧情页顶部第一行只允许出现这几样，顺序固定 ——
     ① 返回  ② 角色头像  ③ 剧名 + 关系进度（陌生人 · 5/20）  ④ 声音与特效（滑杆）  ⑤ 更多（…）  ⑥ 收起（⌄）
   其它后来各功能自己塞进顶部的按钮（📞 通话、⏱ 播放速度「慢 / 1×」、🎵 音乐、🔊 配音……）一律不放在顶部，
   自动收进「…」菜单最上面一排，功能照旧（点菜单里的按钮 = 点原来的按钮）。
   以后谁再往顶部加按钮，也会被这条规则自动收进「…」，顶部永远一致。 */
(function () {
  "use strict";
  const Z = () => { try { return CL() === "zh"; } catch (_) { return true; } };
  const LZ = (zh, en) => Z() ? zh : en;
  const E = s => { try { return esc(s); } catch (_) { return String(s || ""); } };
  const ALLOW = el => el.matches("[data-back], .av, .avs, .av2, .avstack, .grow, .fx128, [data-fxp128], [data-cmenu], .hdx, [data-hdx], .hdr175box");
  let moved = [];
  function label(el) {
    const t = (el.getAttribute("aria-label") || el.title || el.textContent || "").replace(/\s+/g, " ").trim();
    if (el.matches(".callbtn,[data-callgo]")) return "📞 " + LZ("通话", "Call");
    if (el.matches("[data-bgm],.bgmtog")) return "🎵 " + LZ("背景音乐", "Music") + (el.classList.contains("on") ? LZ("（开）", " (on)") : LZ("（关）", " (off)"));
    if (el.matches("[data-vtog],.vtog")) return "🔊 " + LZ("角色配音", "Voices") + (el.classList.contains("on") ? LZ("（开）", " (on)") : LZ("（关）", " (off)"));
    if (/⏱/.test(t)) return t.replace(/^⏱\s*/, "⏱ " + LZ("播放速度：", "Speed: "));
    return t || LZ("更多功能", "More");
  }
  function fix() {
    try {
      const row = document.querySelector("#s-chat .chead > .row");
      if (!row) return;
      let box = row.querySelector(":scope > .hdr175box");
      if (!box) { box = document.createElement("span"); box.className = "hdr175box"; box.hidden = true; row.appendChild(box); }
      const grow = row.querySelector(":scope > .grow");
      let pastGrow = false;
      for (const el of Array.from(row.children)) {
        if (el === box) continue;
        if (el === grow) { pastGrow = true; continue; }
        if (!pastGrow) { if (el.matches("[data-back]") || el.matches(".av, .avs, .av2, .avstack, [class*='av']")) continue; }
        if (ALLOW(el)) continue;
        box.appendChild(el);
      }
      /* 固定顺序：滑杆 → … → ⌄ 放到最后 */
      const seq = ["[data-fxp128], .fx128", "[data-cmenu]", ".hdx, [data-hdx]"].map(sel => row.querySelector(":scope > " + sel.split(", ").join(", :scope > "))).filter(Boolean).concat([box]);
      for (let i = seq.length - 2; i >= 0; i--) if (seq[i].nextElementSibling !== seq[i + 1]) row.insertBefore(seq[i], seq[i + 1]);
      moved = Array.from(box.children);
    } catch (_) {}
  }
  /* 「…」菜单最上面一排：被收进来的按钮 */
  try {
    if (window.SHEET && typeof SHEET.add === "function") {
      SHEET.add("menu", "hdr175", "top", function () {
        fix(); const L = moved.filter(el => el.isConnected && !el.matches("[data-pace157], .pace157"));
        if (!L.length) return "";
        return '<div class="hdr175m">' + L.map((el, i) => '<button class="opt" data-hdr175="' + i + '"><span class="grow"><b>' + E(label(el)) + '</b></span></button>').join("") + '</div>';
      });
    }
  } catch (_) {}
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-hdr175]"); if (!b) return;
    e.stopImmediatePropagation(); e.preventDefault();
    const el = moved[Number(b.dataset.hdr175)];
    try { closeSheet(); } catch (_) {}
    if (el && el.isConnected) setTimeout(() => { try { el.click(); } catch (_) {} }, 60);
  }, true);
  try { if (window.UI && typeof window.UI.add === "function") window.UI.add("hdr175", fix); } catch (_) {}
  try {
    let tm = 0;
    const go = () => { const c = document.getElementById("s-chat"); if (!c) return setTimeout(go, 800); new MutationObserver(() => { clearTimeout(tm); tm = setTimeout(fix, 30); }).observe(c, { childList: true, subtree: true }); fix(); };
    go();
  } catch (_) {}
  try {
    const st = document.createElement("style");
    st.textContent = ".hdr175box{display:none!important}#s-chat .chead>.row:first-child{flex-wrap:nowrap}#s-chat .chead>.row:first-child>.grow{min-width:0}" +
      "#s-chat .chead>.row:first-child>.grow b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hdr175m{display:flex;flex-direction:column;gap:6px;margin-bottom:8px}";
    document.head.appendChild(st);
  } catch (_) {}
})();

/* ===== 2026-11-30 老板：「所有上边栏里的 慢速 / 中速 / 快速 都不要」（pace178）=====
   剧情页顶部的「⏱ 慢速 / 标准 / 快速」节奏按钮整个去掉（顶部和「…」菜单里都不出现），台词按默认节奏播放；
   想看快一点照旧可以点一下聊天区域马上出下一句。 */
(function () {
  try { const st = document.createElement("style"); st.textContent = "[data-pace157],.pace157{display:none!important}"; document.head.appendChild(st); } catch (_) {}
})();
