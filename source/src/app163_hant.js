/* ===== app163 · 2026-11-28 中文界面全部显示为繁体 =====
   需求：目前所有中文（界面文字、剧本正文、AI 回复、卡片标题简介……）全部换成繁体。
   做法：不改任何数据和源码里的简体字，只在「显示」这一层转换 —— 语言是中文时，
   按需加载 /opencc-cn2t.js（OpenCC 开源简繁转换词库，台湾字形 cn → tw，约 450KB 压缩后，浏览器会缓存），
   把页面上已有的文字整页转一遍，再用 MutationObserver 盯住之后新出现 / 变化的文字（新页面、AI 逐字输出等），
   在浏览器画出来之前就转成繁体。
   不转：用户正在输入的输入框 / 文本框 / 可编辑区域里的内容、<script> / <style>、带 data-no-hant 的元素。
   转：普通文字、placeholder、title、aria-label、alt、按钮 value、网页标题。
   英 / 日 / 韩 / 西语界面完全不受影响（不加载词库）。 */
(function () {
  "use strict";
  const SRC = "/opencc-cn2t.js";
  const SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, NOSCRIPT: 1, CODE: 1, PRE: 1 };
  const ATTRS = ["placeholder", "title", "aria-label", "alt"];
  const HAN = /[\u4e00-\u9fff]/;
  let conv = null, loading = false, obs = null, on = false, busy = false;
  /* 2026-11-30 防死循环（老板：App / 网页 / 电脑点剧情就卡死）：
     原因：别的模块看到文字被转成繁体，又把它改回简体（例如剧情页「✨ AI 帮我想」按钮），两边无限来回改，页面完全卡住。
     ① 同一个元素 2 秒内被转超过 6 次 ⇒ 这 2 秒内先不转它；
     ② 1 秒内变化回调超过 400 次 ⇒ 暂停 1 秒，再整页补转一次。 */
  const OBS_OPT = { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS };
  const HITS = new WeakMap();
  function loopy(el) { const now = Date.now(); let h = HITS.get(el); if (!h || now - h.t > 2000) { h = { t: now, c: 0 }; HITS.set(el, h); } return ++h.c > 6; }
  let stT = 0, stN = 0, paused = false;
  function storm() {
    if (paused) return true;
    const now = Date.now(); if (now - stT > 1000) { stT = now; stN = 0; }
    if (++stN <= 400) return false;
    paused = true; if (obs) obs.disconnect();
    setTimeout(() => { paused = false; if (!on || !obs) return; busy = true; try { walk(document.body); title(); } finally { busy = false; } obs.observe(document.documentElement, OBS_OPT); }, 1000);
    return true;
  }
  /* 2026-11-28 用户反馈「很多地方还不是繁体」：字形已经是繁体，但用词还是大陆说法（登錄 / 郵箱 / 充值 / 視頻…）。
     在字形转换之后再换一层台湾常用说法。只收界面里常见、放进剧情正文也不会改变意思的词；
     「文件 / 程序 / 質量 / 支持」这类在故事里另有意思的词不动。长词在前（先匹配「視頻通話」再匹配「視頻」）。 */
  const TERMS = [
    ["退出登錄", "登出"], ["註銷賬號", "刪除帳號"], ["登錄方式", "登入方式"], ["電子郵箱", "電子信箱"], ["視頻通話", "視訊通話"],
    ["人工智能", "人工智慧"], ["充值記錄", "儲值紀錄"], ["互聯網", "網際網路"], ["服務器", "伺服器"], ["二維碼", "QR Code"],
    ["登錄", "登入"], ["郵箱", "信箱"], ["賬號", "帳號"], ["賬戶", "帳戶"], ["賬單", "帳單"], ["充值", "儲值"], ["視頻", "影片"],
    ["軟件", "軟體"], ["硬件", "硬體"], ["默認", "預設"], ["加載", "載入"], ["短信", "簡訊"],
    ["鏈接", "連結"], ["屏幕", "螢幕"], ["搜索", "搜尋"], ["信息", "訊息"], ["反饋", "回饋"], ["網絡", "網路"],
    ["設備", "裝置"], ["打印", "列印"], ["音頻", "音訊"], ["昵稱", "暱稱"], ["博客", "部落格"],
    ["截屏", "截圖"], ["粘貼", "貼上"], ["圖標", "圖示"], ["界面", "介面"]
  ];
  const TMAP = new Map(TERMS);
  const TRX = new RegExp(TERMS.map(p => p[0]).sort((x, y) => y.length - x.length).join("|"), "g");
  /* 这几个词在剧情里另有意思（好消息、保存體力、菜單…），只在短文字（按钮、标签，12 个字以内）里才换 */
  const UI = new Map([["消息", "訊息"], ["保存", "儲存"], ["在線", "線上"], ["設置", "設定"], ["激活", "啟用"], ["撤銷", "復原"], ["菜單", "選單"]]);
  const UIRX = /消息|保存|在線|設置|激活|撤銷|菜單/g;
  const terms = s => { s = s.replace(TRX, m => TMAP.get(m) || m); return s.trim().length <= 12 ? s.replace(UIRX, m => UI.get(m) || m) : s; };

  const isZh = () => { try { return (typeof CL === "function" ? CL() : (window.S && S.lang)) === "zh"; } catch (_) { return false; } };

  function skipEl(el) {
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      if (SKIP[e.tagName] || e.isContentEditable || (e.dataset && e.dataset.noHant != null)) return true;
    }
    return false;
  }
  function cvText(n) {
    const v = n.nodeValue;
    if (!v || !HAN.test(v)) return;
    const p = n.parentElement;
    if (p && skipEl(p)) return;
    const w = conv(v);
    if (w !== v && !loopy(p || n)) n.nodeValue = w;
  }
  function cvAttrs(el) {
    if (el.nodeType !== 1 || skipEl(el.tagName === "INPUT" || el.tagName === "TEXTAREA" ? el.parentElement : el)) return;
    for (const a of ATTRS) {
      const v = el.getAttribute && el.getAttribute(a);
      if (v && HAN.test(v)) { const w = conv(v); if (w !== v && !loopy(el)) el.setAttribute(a, w); }
    }
    if (el.tagName === "INPUT" && /^(button|submit|reset)$/i.test(el.type) && HAN.test(el.value)) el.value = conv(el.value);
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { cvText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) { if (SKIP[root.tagName] && root.tagName !== "INPUT" && root.tagName !== "TEXTAREA") return; cvAttrs(root); }
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null);
    let n;
    while ((n = tw.nextNode())) { if (n.nodeType === 3) cvText(n); else cvAttrs(n); }
  }
  function title() { const t = document.title; if (t && HAN.test(t)) { const w = conv(t); if (w !== t) document.title = w; } }

  function start() {
    if (on || !conv) return;
    on = true;
    busy = true; try { walk(document.body); title(); } finally { busy = false; }
    obs = new MutationObserver(list => {
      if (!on || busy) return;
      if (storm()) return;
      busy = true;
      try {
        for (const m of list) {
          if (m.type === "characterData") cvText(m.target);
          else if (m.type === "attributes") cvAttrs(m.target);
          else for (const n of m.addedNodes) walk(n);
        }
        title();
      } finally { busy = false; }
    });
    obs.observe(document.documentElement, OBS_OPT);
  }
  function stop() { on = false; if (obs) { obs.disconnect(); obs = null; } }

  function load() {
    if (conv || loading) return;
    loading = true;
    const s = document.createElement("script");
    s.src = SRC; s.async = true;
    s.onload = () => {
      try { const cc = window.OpenCC.Converter({ from: "cn", to: "tw" }); conv = x => terms(cc(x)); window.toHant = conv; } catch (e) { console.warn("[hant]", e); }
      loading = false;
      if (isZh()) start();
    };
    /* 2026-12-01 词库下载失败（例如服务器部署时少了这个文件、手机网络断开）以前每秒重下一次、永远不停，还在页面里堆了几百个 <script>，手机会卡死。
       ⇒ 失败后等 5 秒、10 秒、15 秒……最多 1 分钟再试；失败的 <script> 删掉。 */
    s.onerror = () => { try { s.remove(); } catch (_) {} load.fails = (load.fails || 0) + 1; setTimeout(() => { loading = false; }, Math.min(60000, load.fails * 5000)); };
    document.head.appendChild(s);
  }

  /* 语言随时可能切换：每秒看一次，切到中文就开始转，切走就停（已转的文字在切语言时页面会重画） */
  function tick() { if (isZh()) { if (conv) start(); else load(); } else if (on) stop(); }
  tick();
  setInterval(tick, 1000);
  /* 首屏尽早开始：词库提前下载（只在中文时） */
  try { if (isZh()) load(); } catch (_) {}
})();
