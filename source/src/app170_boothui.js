/* ===== app170 · 2026-11-29 拍贴机首页重做 =====
   2026-11-29 补：示例图按角色选套（女性角色用 GL 套，见 app171 boothSet）；AI 卡片里可以加入自己的照片，合照里的另一个人就是你。
   老板反馈：页面很 low；搜索框外面多一条白边；头像下面有一条灰色滚动条；「AI 暧昧合照」卡片文字排版乱（「| 4 张」被挤到下一行）；
   下面六个相框预览里根本看不到「搂腰贴脸 / 差一点吻上 / 身后耳语 / 额头相抵」，只是他的立绘重复四次。
   现在整页重新排：
     ① 和谁拍：自绘的搜索框（不再用全局 .inp，没有白边）+ 男/女/全部分段按钮 + 横向头像条（隐藏滚动条）。
     ② AI 暧昧合照：2×2 四张姿势示例（每张标中文姿势名），下面一行说明 + 一个大按钮，价格写在按钮上。
     ③ 相框：三列预览，每格都是四个姿势的合照——生成过 AI 合照就用他的，没生成过就用示例图（标「示例」）。
   点头像 / 点相框 / 点 AI 按钮沿用原来的 data-btc / data-btf / data-bt166ai，后面的拍照、生成、保存流程都不变。 */
(function () {
  "use strict";
  if (typeof boothOpen !== "function" || typeof boothStrip !== "function" || typeof BFR === "undefined") return;
  const LI = () => { try { return { zh: 0, en: 1, ja: 2, ko: 3, es: 4 }[CL()] ?? 1; } catch (_) { return 1; } };
  const T = a => a[LI()] || a[1];
  const TX = {
    h: ["拍贴机", "Photo Booth", "プリ機", "포토부스", "Fotomatón"],
    who: ["和谁拍", "Who's in the photo", "誰と撮る？", "누구랑 찍을까", "¿Con quién?"],
    q: ["搜名字或剧名", "Search a name or story", "名前・作品名で検索", "이름이나 작품 검색", "Busca un nombre o historia"],
    m: ["男", "Men", "男性", "남자", "Hombres"], f: ["女", "Women", "女性", "여자", "Mujeres"], all: ["全部", "All", "すべて", "전체", "Todos"],
    none: ["没找到，换个名字试试", "No one found — try another name", "見つかりません", "찾을 수 없어요", "No encontramos a nadie"],
    ai: ["AI 暧昧合照", "AI couple shots", "AI カップルフォト", "AI 커플 사진", "Fotos de pareja con IA"],
    aiT: ["和 {n} 贴近拍一组", "Get close with {n}", "{n}と密着ショット", "{n}와 가까이 한 컷", "Acércate a {n}"],
    aiS: ["用他的脸生成 4 张真人感合照，成功才扣钻石", "4 photoreal shots with his face — you only pay for the ones that work", "彼の顔で4枚生成。成功した分だけ課金", "그의 얼굴로 4장 생성, 성공한 장만 차감", "4 fotos realistas con su cara; solo pagas las que salen bien"],
    go: ["生成 4 张 · 每张 💎{p}", "Make 4 · 💎{p} each", "4枚生成 · 1枚💎{p}", "4장 만들기 · 장당 💎{p}", "Crear 4 · 💎{p} c/u"],
    fr: ["选相框", "Pick a frame", "フレームを選ぶ", "프레임 선택", "Elige un marco"],
    frS: ["点相框后可以上传 4 张自拍，或者在里面生成 AI 合照", "Tap a frame to add 4 selfies, or make AI shots inside", "フレームを選んで自撮り4枚、またはAI生成", "프레임을 눌러 셀카 4장 또는 AI 사진", "Toca un marco para subir 4 selfies o crear fotos con IA"],
    ex: ["示例", "Sample", "見本", "예시", "Muestra"],
    me: ["加入我的照片（可选）：合照里的另一个人就是你", "Add my photo (optional) — then the other person is you", "自分の写真を追加（任意）：もう一人があなたに", "내 사진 추가(선택): 다른 한 명이 내가 돼요", "Añade tu foto (opcional): la otra persona serás tú"],
    meOn: ["已加入你的照片，合照里的另一个人会是你", "Your photo is in — the other person will be you", "あなたの写真で撮影します", "내 사진으로 만들어요", "Usaremos tu foto"]
  };
  const POSES = [["搂腰贴脸", "Pulled in close", "抱き寄せ", "허리 감싸기", "Abrazo"], ["差一点吻上", "Almost a kiss", "キス寸前", "키스 직전", "Casi un beso"], ["身后耳语", "Whisper", "耳元で囁く", "귓속말", "Susurro"], ["额头相抵", "Foreheads", "おでこ合わせ", "이마 맞대기", "Frente a frente"]];
  const PR = () => (typeof PRICES !== "undefined" && PRICES.img) || 2;
  const esc2 = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const real = id => { try { const a = String(artSrc(id) || ""); return !!a && !/^data:/.test(a); } catch (_) { return false; } };
  /* 2026-12-06 老板：拍贴机打开后示例图要等好久才出来 ⇒ 示例图包（booth.json）全站共用一份请求，并且打开 App 十来秒后空闲时就先下好；
     图出来之前格子里放一层流动的占位光，不再是一块空白。 */
  /* 2026-12-06 bt300：网络慢时第一次没取到（或服务器回了错误），以前这份「空结果」被一直缓存，示例图永远出不来 ⇒ 没取到就清掉，下次重取 */
  const pics = () => window.__boothPicsP || (window.__boothPicsP = fetch("/art/booth/booth.json").then(r => r.ok ? r.json() : null).then(j => { if (!j) window.__boothPicsP = null; return j; }).catch(() => { window.__boothPicsP = null; return null; }));
  try { setTimeout(() => { const go = () => { try { pics(); } catch (_) {} }; if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 8000 }); else go(); }, 12000); } catch (_) {}
  try { const st = document.createElement("style"); st.textContent = "@keyframes b7shim{0%{background-position:-200% 0}100%{background-position:200% 0}}#s-booth .b7grid i:not([style*=background-image]),#s-booth .btprev .b7sk{background:linear-gradient(100deg,rgba(255,255,255,.03) 30%,rgba(255,255,255,.10) 50%,rgba(255,255,255,.03) 70%)!important;background-size:200% 100%!important;animation:b7shim 1.2s linear infinite}"; document.head.appendChild(st); } catch (_) {}
  const set = () => (typeof boothSet === "function") ? boothSet(BT.cid) : ((typeof S !== "undefined" && S.or === "bl") ? "bl" : "mf");
  let G = null, Q = "";
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("#s-booth [data-btg]"); if (b) G = b.dataset.btg; }, true);
  document.addEventListener("input", e => { if (e.target.dataset && e.target.dataset.btq) Q = e.target.value; }, true);

  const chip = id => '<button data-btc="' + esc2(id) + '" class="b7c' + (id === BT.cid ? " on" : "") + '"><span class="b7a">' + avatar(id, 56) + '</span><b>' + esc2(first(ch(id).n)) + "</b></button>";

  let seq = 0;
  boothOpen = async function (cid) {
    const my = ++seq;
    if (G == null) G = (typeof S !== "undefined" && S.or === "gl") ? "f" : "m";
    let L = []; try { L = boothChars(); } catch (_) {}
    const want = cid || BT.cid; if (L.length && (!want || !L.includes(want))) cid = L.find(real) || L[0];
    if (cid && cid !== BT.cid) BT.ai = null;
    BT.cid = cid || BT.cid || L[0];
    const c = (BT.cid && L.length) ? ch(BT.cid) : null, nm = c ? esc2(first(c.n)) : "";
    const segs = ["m", "f", "all"].map(g => '<button data-btg="' + g + '" class="' + (G === g ? "on" : "") + '">' + T(TX[g]) + "</button>").join("");
    screen("s-booth",
      '<div class="topbar"><button class="ibtn" data-back="1">' + ic("back") + '</button><h2 class="grow" style="font-size:19px;text-align:center">' + T(TX.h) + '</h2><span style="width:40px"></span></div>' +
      '<div class="scroll b7">' +
      '<section class="b7s"><h3>' + T(TX.who) + '</h3>' +
      '<div class="b7find"><label class="b7q"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input data-btq="1" placeholder="' + T(TX.q) + '" value="' + esc2(Q) + '"></label><div class="b7seg">' + segs + '</div></div>' +
      '<div class="btchars b7row">' + (L.length ? L.map(chip).join("") : '<p class="b7none">' + T(TX.none) + "</p>") + "</div></section>" +
      (c ? '<section class="b7s"><div class="b7ai"><div class="b7k">✨ ' + T(TX.ai) + '</div><h4>' + T(TX.aiT).replace("{n}", nm) + '</h4>' +
        '<div class="b7grid" id="b7g">' + POSES.map(p => '<figure><i></i><figcaption>' + T(p) + "</figcaption></figure>").join("") + "</div>" +
        '<label class="b7me">' + (BT.selfAI ? '<img src="' + BT.selfAI + '" alt=""><span>' + T(TX.meOn) + '</span><button type="button" data-b7mex="1" aria-label="remove">✕</button>' : '<i>📷</i><span>' + T(TX.me) + '</span>') + '<input type="file" accept="image/*" data-b7me="1" hidden></label>' +
        '<p class="b7sub">' + T(TX.aiS) + '</p><button class="b7go" data-bt166ai="1">' + T(TX.go).replace("{p}", PR()) + "</button></div></section>" : "") +
      '<section class="b7s"><h3>' + T(TX.fr) + '</h3><p class="b7sub">' + T(TX.frS) + '</p><div class="btgrid b7fr">' +
      BFR.map((f, i) => '<button data-btf="' + i + '"><div class="btprev" id="btp' + i + '"><span class="b7sk"></span></div><b>' + esc2(f.n) + "</b></button>").join("") + "</div></section></div>");
    show("s-booth");
    let P = await pics(); for (let k = 0; !P && k < 4 && my === seq; k++) { await new Promise(z => setTimeout(z, 1500 * (k + 1))); P = await pics(); } if (my !== seq) return; /* bt300：取不到就隔一会儿再取，最多 4 次 */
    const S4 = P ? [1, 2, 3, 4].map(i => P[set() + "_" + i]) : null;
    const g = document.getElementById("b7g");
    if (g && S4) g.querySelectorAll("i").forEach((el, i) => { el.style.backgroundImage = "url(" + S4[i] + ")"; });
    /* 相框预览：有他的 AI 合照就用他的，否则用示例图 */
    const mine = BT.ai && BT.aiCid === BT.cid && BT.ai.some(Boolean);
    const keep = { ai: BT.ai, aiCid: BT.aiCid };
    for (let i = 0; i < BFR.length; i++) {
      if (my !== seq) return;
      try {
        if (!mine && S4) { BT.ai = S4; BT.aiCid = BT.cid; }
        const cv = await boothStrip(BT.cid, BFR[i], [null, null, null, null], .34);
        BT.ai = keep.ai; BT.aiCid = keep.aiCid;
        const el = document.getElementById("btp" + i);
        if (el) el.innerHTML = '<img src="' + cv.toDataURL("image/jpeg", .82) + '" alt="">' + (!mine && S4 ? '<em class="b7ex">' + T(TX.ex) + "</em>" : "");
      } catch (_) { BT.ai = keep.ai; BT.aiCid = keep.aiCid; }
    }
  };
  document.addEventListener("change", e => { const t = e.target; if (!t.dataset || !t.dataset.b7me || !t.files || !t.files[0]) return;
    const f = t.files[0], done = d => { BT.selfAI = d; boothOpen(BT.cid); };
    if (typeof shrink === "function") shrink(f, done); else { const r = new FileReader(); r.onload = () => done(r.result); r.readAsDataURL(f); } });
  document.addEventListener("click", e => { const x = e.target.closest && e.target.closest("[data-b7mex]"); if (!x) return; e.preventDefault(); e.stopPropagation(); BT.selfAI = null; boothOpen(BT.cid); }, true);
  /* 搜索后原来的代码会把 .btchars 换成旧样式的按钮，这里换回新样式 */
  new MutationObserver(() => {
    const row = document.querySelector("#s-booth .b7row"); if (!row || !row.querySelector("button[data-btc]:not(.b7c)")) return;
    let L = []; try { L = boothChars(); } catch (_) {}
    row.innerHTML = L.length ? L.map(chip).join("") : '<p class="b7none">' + T(TX.none) + "</p>";
  }).observe(document.body, { childList: true, subtree: true });

  const st = document.createElement("style");
  st.textContent = [
    "#s-booth .b7{padding:0 0 36px}",
    ".b7s{padding:18px 16px 0}",
    ".b7s h3{margin:0 0 12px;font-size:15px;font-weight:700;color:#fff;letter-spacing:.01em}",
    ".b7find{display:flex;gap:10px;align-items:center}",
    ".b7q{flex:1;min-width:0;display:flex;align-items:center;gap:8px;height:40px;padding:0 14px;border-radius:12px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.10)}",
    ".b7q:focus-within{border-color:rgba(238,111,151,.7)}",
    ".b7q svg{width:16px;height:16px;flex:none;fill:none;stroke:rgba(255,255,255,.55);stroke-width:2;stroke-linecap:round}",
    ".b7q input{flex:1;min-width:0;height:100%;background:none;border:0;outline:0;box-shadow:none;color:#fff;font:15px/1 inherit;padding:0;-webkit-appearance:none;appearance:none}",
    ".b7q input::placeholder{color:rgba(255,255,255,.4)}",
    ".b7seg{display:flex;flex:none;padding:3px;border-radius:12px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.10)}",
    ".b7seg button{border:0;background:none;color:rgba(255,255,255,.65);font:600 13px/1 inherit;padding:9px 11px;border-radius:9px;cursor:pointer}",
    ".b7seg button.on{background:#EE6F97;color:#fff}",
    "#s-booth .b7row{display:flex;gap:14px;overflow-x:auto;padding:14px 2px 2px!important;margin:0;scrollbar-width:none;-ms-overflow-style:none}",
    "#s-booth .b7row::-webkit-scrollbar{display:none}",
    ".b7c{flex:none;display:flex;flex-direction:column;align-items:center;gap:6px;width:64px;background:none;border:0;padding:0;color:rgba(255,255,255,.75);cursor:pointer}",
    ".b7a{display:block;border-radius:50%;padding:2px;border:2px solid transparent;transition:border-color .2s}",
    ".b7a img,.b7a>*{display:block;border-radius:50%}",
    ".b7c.on .b7a{border-color:#EE6F97}",
    ".b7c b{font-size:11.5px;font-weight:600;max-width:64px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".b7c.on b{color:#fff}",
    ".b7none{margin:6px 0;font-size:13px;color:rgba(255,255,255,.5)}",
    ".b7ai{padding:16px;border-radius:20px;background:linear-gradient(160deg,#3a1630,#1c1024 70%);border:1px solid rgba(238,111,151,.35)}",
    ".b7k{font-size:12px;font-weight:700;color:#F6D3AE;letter-spacing:.04em}",
    ".b7ai h4{margin:6px 0 14px;font-size:20px;line-height:1.25;font-weight:700;color:#fff;font-family:Fraunces,Georgia,'Songti SC',serif}",
    ".b7grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}",
    ".b7grid figure{margin:0;position:relative;border-radius:12px;overflow:hidden;aspect-ratio:1;background:#2a1830}",
    ".b7grid i{position:absolute;inset:0;background:#2a1830 center/cover no-repeat}",
    ".b7grid figcaption{position:absolute;left:0;right:0;bottom:0;padding:18px 10px 8px;font-size:13px;font-weight:700;color:#fff;background:linear-gradient(transparent,rgba(20,6,18,.85))}",
    ".b7me{display:flex;align-items:center;gap:10px;margin-top:10px;padding:10px 12px;border-radius:12px;border:1px dashed rgba(246,211,174,.45);background:rgba(255,255,255,.04);cursor:pointer;font-size:13px;line-height:1.4;color:rgba(255,255,255,.85)}",
    ".b7me i{font-style:normal;font-size:20px}",
    ".b7me img{width:40px;height:40px;border-radius:50%;object-fit:cover;flex:none}",
    ".b7me span{flex:1;min-width:0}",
    ".b7me button{flex:none;width:28px;height:28px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;cursor:pointer}",
    ".b7sub{margin:12px 0 0;font-size:12.5px;line-height:1.5;color:rgba(255,255,255,.62)}",
    ".b7s>.b7sub{margin:-6px 0 12px}",
    ".b7go{display:block;width:100%;margin-top:12px;height:48px;border:0;border-radius:14px;background:linear-gradient(90deg,#F6C9A0,#EE6F97);color:#2a0c1c;font:700 16px/1 inherit;cursor:pointer}",
    "#s-booth .b7fr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:0;padding:0}",
    "#s-booth .b7fr button{display:flex;flex-direction:column;gap:6px;background:none;border:0;padding:0;color:rgba(255,255,255,.8);cursor:pointer;text-align:center}",
    "#s-booth .b7fr .btprev{position:relative;aspect-ratio:1/3;border-radius:8px;overflow:hidden;background:rgba(255,255,255,.05)}",
    "#s-booth .b7fr .btprev img{width:100%;height:100%;object-fit:cover;display:block}",
    "#s-booth .b7fr b{font-size:12px;font-weight:600}",
    ".b7ex{position:absolute;top:6px;right:6px;font:700 10px/1 inherit;font-style:normal;padding:4px 6px;border-radius:6px;background:rgba(0,0,0,.55);color:#fff}",
    ".b7sk{position:absolute;inset:0;background:linear-gradient(100deg,rgba(255,255,255,.03),rgba(255,255,255,.09),rgba(255,255,255,.03));background-size:200% 100%;animation:b7sk 1.2s linear infinite}",
    "@keyframes b7sk{to{background-position:-200% 0}}",
    "@media (max-width:360px){.b7seg button{padding:9px 8px}}"
  ].join("");
  document.head.appendChild(st);
  window.__booth170 = 1;
})();
