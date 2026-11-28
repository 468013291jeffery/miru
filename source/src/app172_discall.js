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
