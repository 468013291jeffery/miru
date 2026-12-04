/* ================= 存档变更观测 v0.1（2026-10-27 · 第五件）=================
   Ann：「继续做吧，副作用都能修，但增强稳健性、做软件工程上的升级是最重要的事。」

   ## 病
   `save()` 在 app1_core.js:19，一行：`localStorage.setItem(KEY, JSON.stringify(S))`。
   **有 397 个调用点**，谁也不说自己在改什么。于是：
     · 出问题时无法回答「谁把 S 改成这样」（今晚查了好几次）
     · 一次交互里可以写上几十次（性能窗口量到过 288 次/60ms），但没人知道是哪些调用点

   ## 这一版做什么（只观测，不改写行为）
     SAVE.go(rawFn)    包住真正的 saveRaw，记：次数 / 总耗时 / 最慢一次 / 明细
     __save()          控制台读数：调用次数、最烧的几个调用点（文件:行）、空写次数

   · **归因靠调用栈**（不必改 397 个调用点）：抓 `new Error().stack` 第 3 行
   · **空写检测**：抽样算一个廉价签名（JSON 长度 + 前后各 40 字符），与上次相同 ⇒ 空写
   · 抽样不是省事，是因为 397 处里高频那几个本来就会重复上千次，抽样已足够排序

   ## 没做
   没有「值没变就不写」——那会改变行为（有些流程依赖写入时机）。先把数字量出来。
================================================================================== */
(function () {
  'use strict';
  const SV = {
    v: 1,
    n: 0, ms: 0, max: 0, maxAt: '',
    byCaller: {},          // "file:line" → 次数
    uniq: [],              // 最近若干次签名
    unchanged: 0,
    checked: 0,            // 做过签名比对的次数
    slow: []               // 最慢 10 次
  };

  const SAMPLE_STACK = 10;   // 每 10 次抓一次栈（抓栈不便宜）
  const SAMPLE_HASH = 20;    // 每 20 次算一次签名

  function callerOf() {
    try {
      const st = new Error().stack || "";
      const lines = st.split("\n");
      /* 跳过 save / saveRaw / SAVE.go 自己这几帧，取第一个真正的外部调用点。
         完整保留行号（index.html:NNNN）—— 用 tools/line2file.mjs 翻回源文件。 */
      for (let k = 2; k < lines.length; k++) {
        const ln = lines[k] || "";
        /* 跳过包装层自己（save / saveRaw / callerOf / go）的帧，取真正的外部调用点 */
        if (/^\s*at\s+(save|saveRaw|callerOf|go)\s+\(/.test(ln) || /\bsaveRaw\b|\bcallerOf\b|SV\.go/.test(ln)) continue;
        const m = /([\w.\-]+\.(?:js|html)):(\d+):(\d+)/.exec(ln);
        if (m) return m[1] + ":" + m[2];
      }
      return "?";
    } catch (_) { return "?" }
  }

  function sig(raw) {
    try {
      const s = JSON.stringify(window.S || {});
      return s.length + '|' + s.slice(0, 40) + '|' + s.slice(-40);
    } catch (_) { return '?'; }
  }

  SV.go = function (raw) {
    const t0 = performance.now();
    let out;
    try { out = raw() } finally {
      const dt = performance.now() - t0;
      SV.n++; SV.ms += dt;
      if (dt > SV.max) { SV.max = dt; SV.maxAt = callerOf(); }
      if (dt > 4) { SV.slow.push({ ms: Math.round(dt), at: callerOf() }); if (SV.slow.length > 10) SV.slow.shift() }
      /* 前 50 次全采（短启动也能出归因表），之后抽样 */
      if (SV.n < 50 || SV.n % SAMPLE_STACK === 0) {
        const k = callerOf();
        SV.byCaller[k] = (SV.byCaller[k] || 0) + 1;
      }
      if (SV.n % SAMPLE_HASH === 0) {
        const s = sig();
        SV.checked++;
        if (SV.uniq.length && SV.uniq[SV.uniq.length - 1] === s) SV.unchanged++;
        SV.uniq.push(s);
        if (SV.uniq.length > 40) SV.uniq.shift();
      }
    }
    return out;
  };

  SV.reset = function () { SV.n = 0; SV.ms = 0; SV.max = 0; SV.byCaller = {}; SV.slow = []; SV.unchanged = 0; SV.checked = 0; SV.uniq = [] };

  window.SAVE = SV;

  /* ===== 2026-12-04 合并写入（save268）=====
     老板：网页版很多人反映卡，专业版打不开，充值点了半天才弹窗，有时整页「崩溃啦」。
     查到：诊断记录里本地存档 miru_v2 有 1.37MB，而 save() 每次都把整个存档 JSON.stringify 再同步写进 localStorage，
     全仓 397 个调用点，一次操作里能连写几十上百次（量到过 288 次 / 60ms）—— 存档越大的老用户越卡，严重时页面直接卡死。
     ⇒ save() 只记「要存」，同一轮操作里的多次保存合并成一次真正的写入（下一个任务里写；距上次写不到 300ms 就等到 300ms）。
       不丢数据：页面隐藏 / 关闭 / 刷新前立刻写；有人直接读 miru_v2 时先把没写的写掉；有人直接写 / 删 miru_v2（比如云端恢复）
       时作废还没写的那次，不会用旧存档覆盖。内存里的 S 一直是最新的，读 S 不受影响。 */
  (function () {
    const KEY = "miru_v2", GAP = 300;
    const measured = SV.go;
    let pend = null, tm = 0, last = 0, busy = false;
    function flush() {
      if (tm) { clearTimeout(tm); tm = 0; }
      if (!pend || busy) return;
      const r = pend; pend = null; busy = true;
      try { measured(r); } catch (_) {} finally { busy = false; last = Date.now(); }
    }
    SV.go = function (raw) {
      pend = raw;
      if (!tm) tm = setTimeout(flush, Math.max(0, GAP - (Date.now() - last)));
    };
    SV.flush = flush;
    SV.pending = () => !!pend;
    try {
      const P = Storage.prototype, GI = P.getItem, SI = P.setItem, RI = P.removeItem, CL = P.clear;
      P.getItem = function (k) { if (pend && !busy && k === KEY && this === window.localStorage) flush(); return GI.apply(this, arguments); };
      P.setItem = function (k) { if (pend && !busy && k === KEY && this === window.localStorage) { pend = null; if (tm) { clearTimeout(tm); tm = 0; } } return SI.apply(this, arguments); };
      P.removeItem = function (k) { if (pend && k === KEY && this === window.localStorage) { pend = null; if (tm) { clearTimeout(tm); tm = 0; } } return RI.apply(this, arguments); };
      P.clear = function () { if (this === window.localStorage) { pend = null; if (tm) { clearTimeout(tm); tm = 0; } } return CL.apply(this, arguments); };
    } catch (_) {}
    try {
      addEventListener("pagehide", flush, true);
      addEventListener("beforeunload", flush, true);
      document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flush(); }, true);
      addEventListener("freeze", flush, true);
    } catch (_) {}
  })();
  window.__save = function (detail) {
    const top = Object.entries(SV.byCaller).sort((a, b) => b[1] - a[1]).slice(0, 10)
      .map(([k, v]) => ({ 调用点: k, 抽样次数: v }));
    const sum = {
      次数: SV.n, 总ms: Math.round(SV.ms), 平均ms: SV.n ? +(SV.ms / SV.n).toFixed(2) : 0,
      最慢ms: Math.round(SV.max), 最慢处: SV.maxAt,
      空写: SV.unchanged + '/' + SV.checked + '（抽样）'
    };
    if (!detail) return sum;
    return { 汇总: sum, 最烧调用点: top, 慢写: SV.slow };
  };
})();
