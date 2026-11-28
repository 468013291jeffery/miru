/* ===== app168 · 2026-11-29 六种新玩法小游戏 + 《午夜妖契》(M128) 的 24 个剧情小游戏 =====
   老板：「不一定非要用游戏库，先做几个新玩法。」以前的定制模板（m111_*）都是选择 / 排序 / 分类这类文字题，
   这次做六种手上有动作的玩法，不用配图，画面全部用 CSS / SVG 画：
     m112_lamps   记忆灯阵：灯按顺序闪一遍，照着点一遍（Simon）            参数 lamps:[[五语言名字],…] colors:[…] len:序列长度
     m112_pulse   心跳同步：光圈收缩到心形上时点一下，命中够数就赢          参数 beats:需要命中数 bpm:速度
     m112_fog     擦雾显字：手指擦开起雾的镜面，看清藏着的字，再选出它       参数 secret:[五语言] opts:[[五语言],…] ans:序号
     m112_trace   连星描线：按顺序点亮星点，连成一条路径                    参数 pts:[[x,y],…]（0–100） labels:[[五语言],…] 可选
     m112_seal    转动印章：点碎片旋转 90°，把整枚印章拼正                  参数 size:2|3 glyph:"owl|moon|rose|key"
     m112_catch   接住落物：只接发光的那种，碰到坏的扣分                    参数 good:"🪶" bad:"🔔" need:数量
   所有文字都是 [中, 英, 日, 韩, 西] 五语言数组，按界面语言显示（游戏标题、说明、按钮、结果页都跟着换）。
   都可以跳过；输了或跳过剧情照常继续（沿用 app60 的游戏浮层）。模板名用 m112_ 前缀，后台作品包里的定制游戏也能直接用这六种。 */
(function () {
  "use strict";
  if (typeof MG_T === "undefined" || !window.MG168) return;
  const LI = () => { try { return { zh: 0, en: 1, ja: 2, ko: 3, es: 4 }[CL()] ?? 1; } catch (_) { return 1; } };
  const tx = a => (Array.isArray(a) ? (a[LI()] || a[1] || a[0] || "") : (a || ""));
  const U = {
    check: ["核对", "Check", "確認", "확인", "Comprobar"], again: ["再来一次", "Try again", "もう一度", "다시", "Otra vez"],
    watch: ["看好顺序……", "Watch the order…", "順番を見て…", "순서를 잘 봐…", "Mira el orden…"], your: ["轮到你了", "Your turn", "あなたの番", "네 차례야", "Tu turno"],
    tap: ["点！", "Tap!", "タップ！", "탭!", "¡Toca!"], start: ["开始", "Start", "スタート", "시작", "Empezar"],
    wipe: ["用手指擦开镜子上的雾", "Rub the fog off the mirror with your finger", "指で鏡の曇りを拭って", "손가락으로 거울의 김을 닦아", "Frota el vaho del espejo con el dedo"],
    what: ["你看到的是哪一句？", "Which line did you see?", "見えたのはどれ？", "보인 문장은 어느 것?", "¿Qué frase viste?"],
    order: ["按顺序点亮星点", "Light the stars in order", "順番に星を灯して", "순서대로 별을 밝혀", "Enciende las estrellas en orden"],
    rot: ["点碎片旋转，把印章拼正", "Tap a piece to turn it until the seal is whole", "欠片をタップして回し、印を元に戻して", "조각을 눌러 돌려 인장을 맞춰", "Toca una pieza para girarla hasta completar el sello"],
    catchI: ["只接发光的，躲开别的", "Catch only the glowing ones", "光るものだけを受け止めて", "빛나는 것만 받아", "Atrapa solo los que brillan"],
    skip: ["跳过", "Skip", "スキップ", "건너뛰기", "Saltar"], win: ["成功！", "You did it!", "やった！", "성공!", "¡Lo lograste!"], lose: ["差一点……", "So close…", "あと少し…", "아깝다…", "Casi…"],
    back: ["回到剧情", "Back to the story", "物語に戻る", "이야기로 돌아가기", "Volver a la historia"], near: ["还差一点，再试一次。", "Not quite. One more try.", "あと少し。もう一回。", "조금만 더. 한 번 더.", "Casi. Una vez más."]
  };
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const sh = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* 外壳：标题 / 跳过 / 结果页都换成当前语言；说明、倒计时条、两次机会 */
  function shell(A, G, sub, done, T, instr, secs) {
    A.className = "mgarea m168 m112"; A.innerHTML = "";
    const box = A.closest(".mgbox");
    try { const h = box && box.querySelector(".mghd b"); if (h) h.textContent = "🎮 " + tx(G.t); const s = box && box.querySelector("[data-mgskip]"); if (s) s.textContent = tx(U.skip) + " ›"; } catch (_) {}
    sub.textContent = tx(instr);
    A.append(el("p", "pr", tx(G.p)));
    const tb = el("div", "tb"), bar = el("i"); tb.append(bar); A.append(tb);
    let over = false, tries = 0;
    const finish = r => {
      if (over) return; over = true; done(r);
      try { const res = box && box.querySelector(".mgres"); if (res && LI() > 1) { const b = res.querySelector("b"), bt = res.querySelector("[data-mgback]"); if (b) b.textContent = tx(r === "win" ? U.win : U.lose); if (bt) bt.textContent = tx(U.back); } } catch (_) {}
    };
    if (secs) { requestAnimationFrame(() => { bar.style.transitionDuration = secs + "s"; bar.style.width = "0%"; }); T.push(setTimeout(() => finish("lose"), secs * 1000)); } else tb.style.display = "none";
    const body = el("div", "m112b"); A.append(body);
    const hint = el("p", "hint"); A.append(hint);
    const miss = () => { if (over) return false; if (tries++ < 1) { hint.textContent = tx(U.near); return true; } finish("lose"); return false; };
    return { body, hint, finish, miss, isOver: () => over };
  }

  /* 1 · 记忆灯阵 */
  MG_T.m112_lamps = function (A, G, sub, done, T) {
    const c = shell(A, G, sub, done, T, U.watch, 0);
    const lamps = G.lamps || [], cols = G.colors || ["#f0b77e", "#c9d6e3", "#9b7bd8", "#8fd3ff", "#ff8fb1"], n = lamps.length;
    const seq = Array.from({ length: G.len || 4 }, () => Math.floor(Math.random() * n));
    const row = el("div", "lp"); const btns = lamps.map((l, i) => { const b = el("button", "lamp"); b.style.setProperty("--c", cols[i % cols.length]); b.append(el("i"), el("span", "", tx(l))); row.append(b); return b; });
    c.body.append(row);
    let at = 0, input = false;
    const flash = (i, ms) => { btns[i].classList.add("on"); T.push(setTimeout(() => btns[i].classList.remove("on"), ms || 420)); };
    const play = () => { input = false; at = 0; c.body.querySelector(".lp").classList.add("busy"); sub.textContent = tx(U.watch);
      seq.forEach((k, j) => T.push(setTimeout(() => flash(k), 700 + j * 650)));
      T.push(setTimeout(() => { input = true; row.classList.remove("busy"); sub.textContent = tx(U.your); }, 700 + seq.length * 650)); };
    btns.forEach((b, i) => b.onclick = () => {
      if (!input || c.isOver()) return; flash(i, 220);
      if (i === seq[at]) { at++; if (at === seq.length) { input = false; T.push(setTimeout(() => c.finish("win"), 350)); } }
      else { input = false; b.classList.add("bad"); T.push(setTimeout(() => b.classList.remove("bad"), 400)); if (c.miss()) T.push(setTimeout(play, 700)); }
    });
    T.push(setTimeout(play, 300));
  };

  /* 2 · 心跳同步 */
  MG_T.m112_pulse = function (A, G, sub, done, T) {
    const c = shell(A, G, sub, done, T, U.tap, 0);
    const need = G.beats || 5, per = 60000 / (G.bpm || 72);
    const st = el("div", "ps"); const ring = el("i", "ring"), heart = el("b", "", G.icon || "💗"), cnt = el("small", "", "0 / " + need);
    st.append(ring, heart, cnt); c.body.append(st);
    const go = el("button", "btn btn-p btn-block", tx(U.start)); c.body.append(go);
    let hits = 0, bad = 0, t0 = 0, run = false;
    const phase = () => (((performance.now() - t0) % per) / per);
    go.onclick = () => {
      if (c.isOver()) return;
      if (!run) { run = true; t0 = performance.now(); ring.style.animationDuration = per + "ms"; st.classList.add("run"); go.textContent = tx(U.tap); return; }
      const ph = phase(); const ok = ph > .76 || ph < .14;
      if (ok) { hits++; heart.classList.remove("pop"); void heart.offsetWidth; heart.classList.add("pop"); cnt.textContent = hits + " / " + need; if (hits >= need) T.push(setTimeout(() => c.finish("win"), 300)); }
      else { bad++; st.classList.remove("shake"); void st.offsetWidth; st.classList.add("shake"); if (bad >= 4) { bad = 0; if (!c.miss()) return; } }
    };
    T.push(setTimeout(() => { if (!c.isOver()) c.finish(hits >= need ? "win" : "lose"); }, 45000));
  };

  /* 3 · 擦雾显字 */
  MG_T.m112_fog = function (A, G, sub, done, T) {
    const c = shell(A, G, sub, done, T, U.wipe, 0);
    const wrap = el("div", "fg"); const word = el("div", "fw", tx(G.secret)); const cv = el("canvas"); wrap.append(word, cv); c.body.append(wrap);
    const W = 320, H = 150; cv.width = W * 2; cv.height = H * 2; const x = cv.getContext("2d");
    x.scale(2, 2); const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "rgba(206,214,230,.97)"); g.addColorStop(1, "rgba(160,170,200,.97)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 40; i++) { x.fillStyle = "rgba(255,255,255," + (Math.random() * .25) + ")"; x.beginPath(); x.arc(Math.random() * W, Math.random() * H, 2 + Math.random() * 8, 0, 7); x.fill(); }
    x.globalCompositeOperation = "destination-out"; x.lineCap = "round"; x.lineJoin = "round"; x.lineWidth = 34;
    let down = false, last = null, wiped = 0, asked = false;
    const pos = e => { const r = cv.getBoundingClientRect(), p = e.touches ? e.touches[0] : e; return [(p.clientX - r.left) * W / r.width, (p.clientY - r.top) * H / r.height]; };
    const move = e => { if (!down || asked) return; e.preventDefault(); const p = pos(e); x.beginPath(); x.moveTo(...(last || p)); x.lineTo(...p); x.stroke(); last = p; if (++wiped % 12 === 0) checkClear(); };
    const checkClear = () => { const d = x.getImageData(0, 0, cv.width, cv.height).data; let clear = 0, tot = 0; for (let i = 3; i < d.length; i += 64) { tot++; if (d[i] < 40) clear++; } if (clear / tot > .55) ask(); };
    cv.addEventListener("pointerdown", e => { down = true; last = pos(e); try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
    cv.addEventListener("pointermove", move); addEventListener("pointerup", () => { down = false; last = null; });
    function ask() {
      if (asked) return; asked = true; cv.style.transition = "opacity .5s"; cv.style.opacity = "0";
      T.push(setTimeout(() => { wrap.classList.add("small"); sub.textContent = tx(U.what);
        const opts = (G.opts || []).map((o, i) => ({ o, i })); const box = el("div", "fo");
        sh(opts).forEach(({ o, i }) => { const b = el("button", "row"); b.append(el("span", "", tx(o))); b.onclick = () => { if (c.isOver()) return; if (i === G.ans) c.finish("win"); else { b.classList.add("bad"); c.miss(); } }; box.append(b); });
        word.style.display = "none"; c.body.append(box); }, 1400));
    }
  };

  /* 4 · 连星描线 */
  MG_T.m112_trace = function (A, G, sub, done, T) {
    const c = shell(A, G, sub, done, T, U.order, 40);
    const pts = G.pts || [], labels = G.labels || [];
    const NS = "http://www.w3.org/2000/svg", sv = document.createElementNS(NS, "svg"); sv.setAttribute("viewBox", "0 0 100 70"); sv.classList.add("tr");
    const path = document.createElementNS(NS, "polyline"); path.setAttribute("class", "tl"); sv.append(path);
    let at = 0; const done2 = [];
    const dots = pts.map((p, i) => {
      const g = document.createElementNS(NS, "g"); g.setAttribute("class", "td" + (i === 0 ? " nx" : ""));
      const ci = document.createElementNS(NS, "circle"); ci.setAttribute("cx", p[0]); ci.setAttribute("cy", p[1] * .7); ci.setAttribute("r", 3.2);
      const hit = document.createElementNS(NS, "circle"); hit.setAttribute("cx", p[0]); hit.setAttribute("cy", p[1] * .7); hit.setAttribute("r", 7); hit.setAttribute("class", "th");
      g.append(ci, hit);
      if (labels[i]) { const t = document.createElementNS(NS, "text"); t.setAttribute("x", p[0]); t.setAttribute("y", p[1] * .7 + 8); t.textContent = tx(labels[i]); g.append(t); }
      g.addEventListener("click", () => {
        if (c.isOver()) return;
        if (i === at) { g.classList.remove("nx"); g.classList.add("ok"); done2.push(p[0] + "," + (p[1] * .7)); path.setAttribute("points", done2.join(" ")); at++; if (dots[at]) dots[at].classList.add("nx"); if (at === pts.length) T.push(setTimeout(() => c.finish("win"), 400)); }
        else if (!g.classList.contains("ok")) { g.classList.add("bad"); T.push(setTimeout(() => g.classList.remove("bad"), 400)); if (c.miss()) { at = 0; done2.length = 0; path.setAttribute("points", ""); dots.forEach((d, k) => { d.classList.remove("ok"); d.classList.toggle("nx", k === 0); }); } }
      });
      sv.append(g); return g;
    });
    c.body.append(sv);
  };

  /* 5 · 转动印章 */
  const GLYPH = {
    owl: '<circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="36" cy="44" r="9" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="64" cy="44" r="9" fill="none" stroke="currentColor" stroke-width="5"/><path d="M44 62 L50 70 L56 62" fill="none" stroke="currentColor" stroke-width="5"/><path d="M26 22 L36 32 M74 22 L64 32" stroke="currentColor" stroke-width="5"/>',
    moon: '<circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="5"/><path d="M60 22 A28 28 0 1 0 60 78 A22 22 0 1 1 60 22 Z" fill="currentColor"/><circle cx="70" cy="34" r="3" fill="currentColor"/><circle cx="76" cy="56" r="2" fill="currentColor"/>',
    rose: '<circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="5"/><path d="M50 30 C62 30 66 42 58 50 C66 58 58 70 50 64 C42 70 34 58 42 50 C34 42 38 30 50 30 Z" fill="none" stroke="currentColor" stroke-width="5"/><path d="M50 64 L50 84 M50 74 L40 68" stroke="currentColor" stroke-width="5"/>',
    key: '<circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="36" cy="40" r="11" fill="none" stroke="currentColor" stroke-width="5"/><path d="M44 48 L72 76 M60 64 L66 58 M66 70 L72 64" stroke="currentColor" stroke-width="5"/>'
  };
  MG_T.m112_seal = function (A, G, sub, done, T) {
    const c = shell(A, G, sub, done, T, U.rot, 45);
    const n = G.size === 3 ? 3 : 2, glyph = GLYPH[G.glyph] || GLYPH.owl, grid = el("div", "sl"); grid.style.gridTemplateColumns = "repeat(" + n + ",1fr)";
    const rot = [], turns = []; let moves = 0;
    for (let i = 0; i < n * n; i++) {
      let r = [1, 2, 3][Math.floor(Math.random() * 3)]; if (i === 0 && n === 2) r = 2; rot.push(r); turns.push(r);
      const cell = el("button", "sc"); const cx = (i % n) * 100 / n, cy = Math.floor(i / n) * 100 / n;
      cell.innerHTML = '<svg viewBox="' + cx + " " + cy + " " + 100 / n + " " + 100 / n + '">' + glyph + "</svg>";
      cell.style.transform = "rotate(" + r * 90 + "deg)";
      cell.onclick = () => { if (c.isOver()) return; rot[i] = (rot[i] + 1) % 4; moves++; turns[i]++; cell.style.transform = "rotate(" + turns[i] * 90 + "deg)"; if (rot.every(v => v === 0)) { grid.classList.add("whole"); T.push(setTimeout(() => c.finish("win"), 600)); } };
      grid.append(cell);
    }
    c.body.append(grid);
  };

  /* 6 · 接住落物 */
  MG_T.m112_catch = function (A, G, sub, done, T) {
    const c = shell(A, G, sub, done, T, U.catchI, 30);
    const need = G.need || 8, good = G.good || "✨", bads = [].concat(G.bad || "💧");
    const fld = el("div", "cf"), sc = el("small", "", "0 / " + need); c.body.append(fld, sc);
    let got = 0, oops = 0;
    const spawn = () => {
      if (c.isOver()) return;
      const isGood = Math.random() < .62, it = el("button", "cfi" + (isGood ? " g" : ""), isGood ? good : bads[Math.floor(Math.random() * bads.length)]);
      it.style.left = (6 + Math.random() * 80) + "%"; it.style.animationDuration = (2.6 + Math.random() * 1.6) + "s";
      it.onclick = () => { if (c.isOver()) return; it.remove(); if (isGood) { got++; sc.textContent = got + " / " + need; if (got >= need) c.finish("win"); } else { oops++; fld.classList.remove("shake"); void fld.offsetWidth; fld.classList.add("shake"); if (oops >= 3) { oops = 0; c.miss(); } } };
      it.addEventListener("animationend", () => it.remove());
      fld.append(it);
    };
    for (let i = 0; i < 40; i++) T.push(setTimeout(spawn, 300 + i * 650));
  };

  /* ---------- 样式 ---------- */
  const css = el("style");
  css.textContent = [
    ".m112 .m112b{display:flex;flex-direction:column;gap:10px;align-items:stretch}",
    ".m112 .hint{min-height:1.2em;margin:0;font-size:12.5px;color:#ff9fbf;text-align:center}",
    ".m112 .lp{display:flex;justify-content:space-between;gap:8px;padding:8px 0}.m112 .lp.busy{pointer-events:none}",
    ".m112 .lamp{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;color:#e9e1ff;font-size:12px;cursor:pointer}",
    ".m112 .lamp i{width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 50% 40%,#3a3150,#1b1528);border:2px solid var(--c);box-shadow:0 0 0 0 var(--c);transition:all .18s}",
    ".m112 .lamp.on i{background:radial-gradient(circle at 50% 40%,#fff,var(--c));box-shadow:0 0 26px 6px var(--c)}.m112 .lamp.bad i{border-color:#ff5f7a;box-shadow:0 0 18px 4px #ff5f7a}",
    ".m112 .ps{position:relative;height:170px;display:grid;place-items:center}.m112 .ps b{font-size:54px;position:relative;z-index:2}.m112 .ps b.pop{animation:m112pop .3s}",
    ".m112 .ps .ring{position:absolute;width:150px;height:150px;border-radius:50%;border:3px solid #ff8fb1;opacity:0}.m112 .ps.run .ring{animation:m112ring linear infinite}",
    ".m112 .ps small{position:absolute;bottom:4px;color:#cdbdf5}.m112 .shake{animation:m112shake .3s}",
    ".m112 .fg{position:relative;height:150px;border-radius:14px;overflow:hidden;background:linear-gradient(135deg,#241c38,#3b2a4d);transition:height .4s}.m112 .fg.small{height:0}",
    ".m112 .fg canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}",
    ".m112 .fw{position:absolute;inset:0;display:grid;place-items:center;padding:12px;text-align:center;font-family:Fraunces,Georgia,'Songti SC',serif;font-size:20px;color:#ffd9ea;text-shadow:0 0 14px rgba(255,143,177,.8)}",
    ".m112 .fo{display:flex;flex-direction:column;gap:8px}.m112 .row.bad{border-color:#ff5f7a}",
    ".m112 svg.tr{width:100%;background:radial-gradient(ellipse at 50% 0,#2c2350,#120e20);border-radius:14px}",
    ".m112 .tl{fill:none;stroke:#ffd27a;stroke-width:.9;stroke-linecap:round;filter:drop-shadow(0 0 1.5px #ffd27a)}",
    ".m112 .td circle{fill:#8f86b8;transition:all .2s}.m112 .td .th{fill:transparent;cursor:pointer}.m112 .td.nx circle:first-child{fill:#fff;animation:m112tw 1s infinite}",
    ".m112 .td.ok circle:first-child{fill:#ffd27a}.m112 .td.bad circle:first-child{fill:#ff5f7a}.m112 .td text{font-size:3.6px;fill:#cdbdf5;text-anchor:middle}",
    ".m112 .sl{display:grid;gap:3px;width:220px;max-width:100%;margin:6px auto;color:#f0b77e}.m112 .sl.whole{gap:0;filter:drop-shadow(0 0 10px #f0b77e)}",
    ".m112 .sc{aspect-ratio:1;padding:0;color:inherit;border:1px solid #4b3d73;background:#1a1530;border-radius:6px;transition:transform .25s;cursor:pointer}.m112 .sc svg{width:100%;height:100%;display:block}",
    ".m112 .cf{position:relative;height:230px;border-radius:14px;overflow:hidden;background:linear-gradient(180deg,#1b1530,#2b1f3d)}",
    ".m112 .cfi{position:absolute;top:-40px;font-size:28px;background:none;border:0;cursor:pointer;animation:m112fall linear forwards;filter:grayscale(.3)}.m112 .cfi.g{filter:drop-shadow(0 0 8px #ffd27a)}",
    "@keyframes m112ring{0%{transform:scale(1.6);opacity:0}30%{opacity:.9}88%{transform:scale(.55);opacity:1}100%{transform:scale(.45);opacity:0}}",
    "@keyframes m112pop{50%{transform:scale(1.25)}}@keyframes m112shake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}",
    "@keyframes m112tw{50%{r:4.4}}@keyframes m112fall{to{top:240px}}"
  ].join("");
  document.head.appendChild(css);

  /* ---------- 《午夜妖契》24 个剧情小游戏（每章 2 个） ---------- */
  const NAMES = [["Riven", "Riven", "リヴェン", "리븐", "Riven"], ["Ash", "Ash", "アッシュ", "애쉬", "Ash"], ["Silas", "Silas", "サイラス", "사일러스", "Silas"], ["Noel", "Noel", "ノエル", "노엘", "Noel"]];
  const C4 = ["#f0b77e", "#c9d6e3", "#9b7bd8", "#8fd3ff"];
  const G = (id, tpl, t, p, more) => Object.assign({ id: "m112_m128_" + id, tpl, t, zh: t[0], en: t[1], p, pz: p[0], pe: p[1], a: "", b: "", kw: [] }, more || {});
  const games = [
    G("c01a", "m112_lamps", ["点亮四枚灯符", "Light the Four Lamps", "四つの灯を灯す", "네 개의 등불 밝히기", "Enciende las cuatro lámparas"],
      ["四盏灯会按顺序亮一遍。记住顺序，照着点亮它们。", "The four lamps will flash in order. Remember it and light them the same way.", "四つの灯が順番に光る。順番を覚えて、同じように灯して。", "네 개의 등불이 순서대로 빛나. 순서를 기억해서 똑같이 밝혀.", "Las cuatro lámparas brillarán en orden. Recuérdalo y enciéndelas igual."],
      { lamps: NAMES, colors: C4, len: 4 }),
    G("c01b", "m112_fog", ["擦开镜廊的雾", "Clear the Mirror", "鏡の曇りを拭う", "거울의 김 닦기", "Despeja el espejo"],
      ["镜子里的男人在雾后对你说了一句话。擦开雾，看清他说什么。", "The man in the mirror said something to you behind the fog. Wipe it away and read it.", "鏡の中の男が、曇りの向こうで何か言った。拭って読んで。", "거울 속 남자가 김 너머로 무언가 말했어. 닦아서 읽어 봐.", "El hombre del espejo te dijo algo tras el vaho. Límpialo y léelo."],
      { secret: ["别怕。我不会进来。", "Don't be afraid. I won't come in.", "怖がらないで。入らないから。", "무서워하지 마. 들어가지 않을게.", "No tengas miedo. No entraré."],
        opts: [["别怕。我不会进来。", "Don't be afraid. I won't come in.", "怖がらないで。入らないから。", "무서워하지 마. 들어가지 않을게.", "No tengas miedo. No entraré."], ["快签名。", "Sign it, quickly.", "早く署名して。", "어서 서명해.", "Firma, rápido."], ["你逃不掉。", "You can't escape.", "逃げられない。", "넌 못 도망가.", "No puedes escapar."]], ans: 0 }),
    G("c02a", "m112_catch", ["接住Ash的早餐", "Catch Ash's Breakfast", "アッシュの朝ごはん", "애쉬의 아침밥 받기", "Atrapa el desayuno de Ash"],
      ["Ash一边煎蛋一边把食材抛给你。接住鸡蛋，别接到滚烫的铁锅盖。", "Ash tosses ingredients your way while he cooks. Catch the eggs, not the hot pan lids.", "アッシュが料理しながら食材を投げてくる。卵を受け止めて、熱い鍋蓋は避けて。", "애쉬가 요리하며 재료를 던져. 달걀만 받고 뜨거운 냄비 뚜껑은 피해.", "Ash te lanza ingredientes mientras cocina. Atrapa los huevos, no las tapas calientes."],
      { good: "🥚", bad: ["🍳", "🔥"], need: 8 }),
    G("c02b", "m112_seal", ["拼回猫头鹰火漆印", "Restore the Owl Seal", "フクロウの封蝋", "부엉이 봉랍 맞추기", "Restaura el sello del búho"],
      ["地图角落的火漆印裂成了几块。把碎片转正，看清是谁的印章。", "The wax seal on the map's corner has cracked. Turn the pieces upright to see whose seal it is.", "地図の隅の封蝋が割れている。欠片を正しく回して、誰の印か確かめて。", "지도 모서리의 봉랍이 갈라졌어. 조각을 돌려 누구의 인장인지 확인해.", "El sello de cera del mapa se ha roto. Gira las piezas para ver de quién es."],
      { size: 2, glyph: "owl" }),
    G("c03a", "m112_pulse", ["陪他稳住呼吸", "Steady His Breathing", "呼吸を合わせて", "숨을 맞춰 줘", "Calma su respiración"],
      ["月圆让Ash快撑不住了。光圈落到心上时点一下，在不靠近他的距离，陪他把呼吸放慢。", "The full moon is pulling at Ash. Tap as the ring lands on the heart and help him slow his breathing — from where you stand.", "満月がアッシュを揺さぶる。輪がハートに重なったらタップして、離れた場所から一緒に呼吸を落ち着かせて。", "보름달이 애쉬를 흔들고 있어. 고리가 하트에 닿을 때 눌러서, 다가가지 않은 채 함께 숨을 고르게 해 줘.", "La luna llena tira de Ash. Toca cuando el anillo llegue al corazón y ayúdalo a calmar su respiración desde donde estás."],
      { beats: 6, bpm: 66, icon: "🤍" }),
    G("c03b", "m112_trace", ["循月光走到喷泉", "Follow the Moonlight", "月光をたどる", "달빛 따라가기", "Sigue la luz de luna"],
      ["月光落在庭院的石板上。按顺序连起光点，走到干涸的喷泉边。", "Moonlight falls on the courtyard stones. Connect the points in order to reach the dry fountain.", "月光が中庭の石畳に落ちる。順番に光をつないで、涸れた噴水へ。", "달빛이 정원 돌길에 떨어진다. 순서대로 빛을 이어 마른 분수까지 가.", "La luz de luna cae sobre las losas. Une los puntos en orden hasta la fuente seca."],
      { pts: [[10, 85], [24, 62], [40, 72], [52, 48], [68, 58], [80, 32], [90, 14]], labels: [, , , , , , ["喷泉", "Fountain", "噴水", "분수", "Fuente"]] }),
    G("c04a", "m112_fog", ["擦开梦里的日历", "The Calendar in the Dream", "夢の中の暦", "꿈속의 달력", "El calendario del sueño"],
      ["梦里那段记忆的墙上挂着日历，蒙着灰。擦开它，看清是哪一年。", "A dusty calendar hangs on the wall in the dream. Wipe it clean and read the year.", "夢の記憶の壁に、埃をかぶった暦がある。拭いて、何年か読んで。", "꿈속 기억의 벽에 먼지 낀 달력이 걸려 있어. 닦아서 몇 년인지 읽어.", "En la pared del sueño cuelga un calendario polvoriento. Límpialo y lee el año."],
      { secret: ["1925年10月31日", "October 31, 1925", "1925年10月31日", "1925년 10월 31일", "31 de octubre de 1925"],
        opts: [["1925年10月31日", "October 31, 1925", "1925年10月31日", "1925년 10월 31일", "31 de octubre de 1925"], ["2026年10月31日", "October 31, 2026", "2026年10月31日", "2026년 10월 31일", "31 de octubre de 2026"], ["1952年3月13日", "March 13, 1952", "1952年3月13日", "1952년 3월 13일", "13 de marzo de 1952"]], ans: 0 }),
    G("c04b", "m112_seal", ["把颠倒的梦转正", "Turn the Dream Upright", "逆さの夢を戻す", "뒤집힌 꿈 바로잡기", "Endereza el sueño"],
      ["梦里的宅子是倒过来的。把月亮印记的碎片转正，找到出口。", "The house in the dream is upside down. Turn the moon sigil's pieces upright to find the way out.", "夢の屋敷は逆さまだ。月の印の欠片を正しく回して出口を見つけて。", "꿈속 저택은 거꾸로야. 달 문양 조각을 바로 돌려 출구를 찾아.", "La casa del sueño está al revés. Endereza las piezas del sello lunar para encontrar la salida."],
      { size: 3, glyph: "moon" }),
    G("c05a", "m112_pulse", ["踩准舞曲的拍子", "Keep the Waltz Time", "ワルツの拍子", "왈츠 박자 맞추기", "Al compás del vals"],
      ["戴面具的宾客在你身边旋转。光圈落到中心时踩下一步，别被人群卷走。", "Masked guests whirl around you. Step as the ring reaches the center so the crowd doesn't sweep you away.", "仮面の客があなたの周りを回る。輪が中心に重なったら一歩踏み出して、人波に流されないで。", "가면 쓴 손님들이 네 주위를 돈다. 고리가 가운데 닿을 때 한 걸음, 인파에 휩쓸리지 마.", "Los invitados enmascarados giran a tu alrededor. Da un paso cuando el anillo llegue al centro para que la multitud no te arrastre."],
      { beats: 6, bpm: 84, icon: "🎭" }),
    G("c05b", "m112_catch", ["接住飘落的狐火", "Catch the Falling Foxfire", "舞い落ちる狐火", "떨어지는 여우불 받기", "Atrapa el fuego zorro"],
      ["舞厅的烛火正一盏盏变蓝。接住Riven的金色狐火，避开冰冷的蓝焰。", "The ballroom candles are turning blue one by one. Catch Riven's golden foxfire and avoid the cold blue flames.", "舞踏室の灯が青に変わっていく。リヴェンの金の狐火を受け止め、冷たい青い炎は避けて。", "무도회장 촛불이 하나씩 파랗게 변해. 리븐의 금빛 여우불만 받고 차가운 푸른 불꽃은 피해.", "Las velas del salón se vuelven azules. Atrapa el fuego dorado de Riven y evita las llamas azules."],
      { good: "🔥", bad: ["💠", "🕯️"], need: 9 }),
    G("c06a", "m112_trace", ["渡鸦的航线", "The Raven's Route", "ワタリガラスの航路", "까마귀의 항로", "La ruta del cuervo"],
      ["Noel每天早上都飞同一条航线。按顺序连起灯塔、码头和镇子，画出他的路。", "Noel flies the same route every morning. Connect the lighthouse, docks and town in order to trace it.", "ノエルは毎朝同じ航路を飛ぶ。灯台、波止場、町を順につないで道を描いて。", "노엘은 매일 아침 같은 길을 날아. 등대, 부두, 마을을 순서대로 이어 길을 그려.", "Noel vuela la misma ruta cada mañana. Une el faro, el muelle y el pueblo en orden."],
      { pts: [[12, 70], [30, 30], [50, 55], [66, 22], [86, 48]], labels: [["宅子", "House", "屋敷", "저택", "Casa"], ["灯塔", "Lighthouse", "灯台", "등대", "Faro"], ["码头", "Docks", "波止場", "부두", "Muelle"], ["渔船", "Boats", "漁船", "어선", "Barcas"], ["镇子", "Town", "町", "마을", "Pueblo"]] }),
    G("c06b", "m112_catch", ["接住他的羽毛", "Catch His Feathers", "彼の羽根を受け止めて", "그의 깃털 받기", "Atrapa sus plumas"],
      ["窗外一阵风，把Noel的羽毛吹得满桌都是。接住黑羽毛，别碰到蜡烛和图钉。", "A gust from the window scatters Noel's feathers across the desk. Catch the black feathers — not the candles or the pins.", "窓からの風で、ノエルの羽根が机に散らばる。黒い羽根を受け止めて、蝋燭と画鋲は避けて。", "창밖 바람에 노엘의 깃털이 책상에 흩어진다. 검은 깃털만 받고, 촛불과 압정은 피해.", "Una ráfaga esparce las plumas de Noel por el escritorio. Atrapa las plumas negras, no las velas ni las chinchetas."],
      { good: "🪶", bad: ["🕯️", "📌"], need: 8 }),
    G("c07a", "m112_fog", ["柠檬汁密文", "The Lemon-Juice Clause", "レモン汁の密文", "레몬즙 비밀 조항", "La cláusula escrita con limón"],
      ["交易书背面一片空白。对着光擦一擦，看清猎人藏起来的代价。", "The back of the contract looks blank. Wipe it against the light to read the price the hunters hid.", "契約書の裏は白紙に見える。光にかざして拭い、狩人が隠した代償を読んで。", "계약서 뒷면은 비어 보여. 빛에 대고 닦아서 사냥꾼이 숨긴 대가를 읽어.", "El reverso del contrato parece en blanco. Frótalo a contraluz y lee el precio oculto."],
      { secret: ["继承人将永远留守此宅", "The heir shall guard this house forever", "継承人は永遠にこの屋敷を守る", "상속인은 영원히 이 저택을 지킨다", "La heredera custodiará esta casa para siempre"],
        opts: [["继承人将永远留守此宅", "The heir shall guard this house forever", "継承人は永遠にこの屋敷を守る", "상속인은 영원히 이 저택을 지킨다", "La heredera custodiará esta casa para siempre"], ["继承人可以随时离开", "The heir may leave at any time", "継承人はいつでも去れる", "상속인은 언제든 떠날 수 있다", "La heredera puede irse cuando quiera"], ["四灵将获得自由", "The four spirits go free", "四霊は自由になる", "네 정령은 자유가 된다", "Los cuatro espíritus serán libres"]], ans: 0 }),
    G("c07b", "m112_seal", ["修正假符阵", "Fix the False Circle", "偽の符陣を正す", "가짜 부적진 바로잡기", "Corrige el círculo falso"],
      ["地下室的符阵被人故意画歪了。把钥匙印记转正，让陷阱失效。", "Someone drew the basement circle crooked on purpose. Turn the key sigil upright to break the trap.", "地下室の符陣はわざと歪められている。鍵の印を正して罠を解いて。", "지하실 부적진은 일부러 비뚤게 그려졌어. 열쇠 문양을 바로 돌려 함정을 풀어.", "Alguien torció el círculo a propósito. Endereza el sello de la llave para romper la trampa."],
      { size: 3, glyph: "key" }),
    G("c08a", "m112_lamps", ["四段记忆的光", "Four Lights of Memory", "四つの記憶の光", "네 기억의 빛", "Cuatro luces de memoria"],
      ["墙上四团记忆在闪烁。记住它们亮起的顺序，按同样的顺序把记忆还给它们的主人。", "Four memories flicker on the wall. Remember the order they glow, and return them the same way.", "壁の四つの記憶が瞬く。光る順番を覚えて、同じ順で持ち主に返して。", "벽의 네 기억이 깜박여. 빛나는 순서를 기억해 같은 순서로 주인에게 돌려줘.", "Cuatro recuerdos parpadean en la pared. Memoriza el orden y devuélvelos igual."],
      { lamps: NAMES, colors: C4, len: 5 }),
    G("c08b", "m112_pulse", ["陪他取回记忆", "Breathe Through It", "記憶が戻るまで", "기억이 돌아올 때까지", "Respira con él"],
      ["Silas伸手去拿他最坏的那段记忆。光圈落到心上时点一下，陪他一起呼吸，直到记忆回来。", "Silas reaches for his worst memory. Tap as the ring lands on the heart and breathe with him until it comes back.", "サイラスが最悪の記憶に手を伸ばす。輪がハートに重なったらタップして、記憶が戻るまで一緒に呼吸して。", "사일러스가 가장 나쁜 기억에 손을 뻗는다. 고리가 하트에 닿을 때 눌러서, 기억이 돌아올 때까지 함께 숨 쉬어 줘.", "Silas alcanza su peor recuerdo. Toca cuando el anillo llegue al corazón y respira con él hasta que vuelva."],
      { beats: 7, bpm: 60, icon: "💜" }),
    G("c09a", "m112_catch", ["接住正在消失的东西", "Catch What's Disappearing", "消えていくものを", "사라지는 것 붙잡기", "Atrapa lo que desaparece"],
      ["宅子正在忘记他们。接住他们留下的东西——纽扣、羽毛、银铃——别接空白的影子。", "The house is forgetting them. Catch what they left behind — button, feather, bell — not the blank shadows.", "屋敷が彼らを忘れていく。ボタン、羽、鈴…残されたものを受け止めて。空白の影は避けて。", "저택이 그들을 잊고 있어. 단추, 깃털, 방울… 남긴 것을 받고 빈 그림자는 피해.", "La casa los está olvidando. Atrapa lo que dejaron —botón, pluma, campanilla—, no las sombras vacías."],
      { good: "✨", bad: ["🌫️", "▫️"], need: 10 }),
    G("c09b", "m112_lamps", ["记住每一个名字", "Remember Every Name", "すべての名前を覚えて", "모든 이름을 기억해", "Recuerda cada nombre"],
      ["午夜的钟声会抹去记忆。记住名字亮起的顺序，一个都别漏。", "The midnight bells erase memory. Remember the order the names light up — miss none.", "真夜中の鐘が記憶を消す。名前が灯る順番を覚えて、一つも逃さないで。", "자정의 종이 기억을 지워. 이름이 빛나는 순서를 기억해, 하나도 놓치지 마.", "Las campanadas borran la memoria. Recuerda el orden de los nombres, sin olvidar ninguno."],
      { lamps: NAMES, colors: C4, len: 6 }),
    G("c10a", "m112_seal", ["重铸新契约的印", "Seal the New Covenant", "新しい契約の印", "새 계약의 인장", "Sella el nuevo pacto"],
      ["新契约需要一枚新的印。把玫瑰印记的碎片拼正，没有主人，也没有锁。", "The new covenant needs a new seal. Turn the rose sigil's pieces upright — no master, no lock.", "新しい契約には新しい印が要る。薔薇の印を正して。主人も鍵もいらない。", "새 계약엔 새 인장이 필요해. 장미 문양 조각을 바로 맞춰. 주인도 자물쇠도 없이.", "El nuevo pacto necesita un nuevo sello. Endereza la rosa: sin amo, sin cerrojo."],
      { size: 3, glyph: "rose" }),
    G("c10b", "m112_fog", ["照出契约之心", "Reveal the Covenant's Heart", "契約の心臓を照らす", "계약의 심장 비추기", "Revela el corazón del pacto"],
      ["暗墙后面蒙着一层红雾。擦开它，看清真正的主人是谁。", "A red haze hides what's behind the wall. Wipe it away and see who the true master is.", "隠し壁の向こうに赤い霧。拭って、本当の主人が誰か見て。", "숨은 벽 뒤에 붉은 안개가 있어. 닦아서 진짜 주인이 누군지 봐.", "Una neblina roja oculta el muro. Límpiala y descubre quién es el verdadero amo."],
      { secret: ["一条不肯结束的规则", "A rule that refuses to end", "終わろうとしない規則", "끝나기를 거부하는 규칙", "Una regla que se niega a terminar"],
        opts: [["一条不肯结束的规则", "A rule that refuses to end", "終わろうとしない規則", "끝나기를 거부하는 규칙", "Una regla que se niega a terminar"], ["你的姑婆", "Your great-aunt", "大叔母", "너의 고모할머니", "Tu tía abuela"], ["Vesper", "Vesper", "ヴェスパー", "베스퍼", "Vesper"]], ans: 0 }),
    G("c11a", "m112_pulse", ["撑住签名的时间", "Hold Time Steady", "署名の時を支えて", "서명할 시간을 붙잡아", "Sostén el tiempo"],
      ["契约之心在反扑，钟乱成一片。光圈落到钟上时点一下，稳住时间，让最后一个人签完。", "The covenant's heart fights back and the clock goes wild. Tap as the ring lands on the clock and hold time steady for the last signature.", "契約の心臓が抗い、時計が狂う。輪が時計に重なったらタップして、最後の署名まで時を支えて。", "계약의 심장이 반격해 시계가 미쳐 돈다. 고리가 시계에 닿을 때 눌러서, 마지막 서명까지 시간을 붙잡아.", "El corazón del pacto contraataca y el reloj enloquece. Toca cuando el anillo llegue al reloj y sostén el tiempo hasta la última firma."],
      { beats: 8, bpm: 90, icon: "🕰️" }),
    G("c11b", "m112_trace", ["连起四个签名", "Join the Four Signatures", "四つの署名をつなぐ", "네 서명 잇기", "Une las cuatro firmas"],
      ["四个人各自签下了名字。按签名的顺序把它们连起来，让新契约生效。", "Each of them has signed. Connect the names in the order they signed to bring the new covenant to life.", "四人がそれぞれ署名した。署名した順につないで、新しい契約を発効させて。", "네 사람이 각자 서명했어. 서명한 순서대로 이어 새 계약을 완성해.", "Cada uno ha firmado. Une los nombres en el orden en que firmaron para activar el pacto."],
      { pts: [[20, 30], [70, 25], [80, 75], [30, 80]], labels: [NAMES[3], NAMES[2], NAMES[1], NAMES[0]] }),
    G("c12a", "m112_catch", ["收集温室的花瓣", "Gather the Greenhouse Petals", "温室の花びら", "온실 꽃잎 모으기", "Recoge los pétalos"],
      ["温室的玫瑰开满了玻璃墙。接住飘落的花瓣，做一个给明年春天的书签。", "The roses fill the greenhouse glass. Catch the falling petals for a bookmark for next spring.", "温室の薔薇がガラスいっぱいに咲いた。舞う花びらを受け止めて、来年の春の栞を作って。", "온실 장미가 유리벽 가득 피었어. 떨어지는 꽃잎을 받아 내년 봄 책갈피를 만들어.", "Las rosas llenan el invernadero. Atrapa los pétalos para un marcapáginas de primavera."],
      { good: "🌸", bad: ["🐝", "🍂"], need: 10 }),
    G("c12b", "m112_trace", ["画出你们的星图", "Draw Your Constellation", "あなたたちの星座", "너희의 별자리", "Dibuja vuestra constelación"],
      ["屋顶上的夜空很干净。把五颗星连起来，画出一个只属于这个家的星座。", "The sky over the roof is clear. Connect five stars into a constellation that belongs only to this home.", "屋根の上の夜空は澄んでいる。五つの星をつないで、この家だけの星座を描いて。", "지붕 위 밤하늘이 맑아. 다섯 별을 이어 이 집만의 별자리를 그려.", "El cielo sobre el tejado está despejado. Une cinco estrellas en una constelación solo de este hogar."],
      { pts: [[50, 12], [22, 40], [36, 82], [64, 82], [78, 40]], labels: [["你", "You", "あなた", "너", "Tú"], NAMES[0], NAMES[1], NAMES[2], NAMES[3]] })
  ];
  window.MG168.reg(games);
  window.M128G = games;
})();
