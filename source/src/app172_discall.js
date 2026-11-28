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
