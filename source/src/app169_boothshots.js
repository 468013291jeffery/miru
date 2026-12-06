/* ===== app169 · 2026-11-29 拍贴机「AI 暧昧合照」入口卡加四张示例图 =====
   老板生成的四个姿势示例（搂腰贴脸 / 差一点吻上 / 身后耳语 / 额头相抵），女性向和 BL 各一套，放在 art/booth/booth.json（八张 256×256 小图，打开拍贴机时才加载，不进主包）。
   按用户的取向（S.or === "bl"）切换；图片加载失败就整排隐藏，卡片照常可用。 */
(function () {
  "use strict";
  if (typeof boothOpen !== "function") return;
  const CAP = ["come closer", "stolen kiss", "eyes on me", "all yours tonight"];
  /* 2026-12-06 和 app170 共用同一份示例图请求（window.__boothPicsP），不重复下载 */
  const load = () => window.__boothPicsP || (window.__boothPicsP = fetch("/art/booth/booth.json").then(r => r.ok ? r.json() : null).catch(() => { window.__boothPicsP = null; return null; }));
  async function strip() {
    const card = document.querySelector("#s-booth .bt166ai"); if (!card || card.querySelector(".bt169")) return;
    const P = await load(); if (!P || card.querySelector(".bt169")) return;
    const set = (typeof S !== "undefined" && S.or === "bl") ? "bl" : "mf";
    const row = document.createElement("span"); row.className = "bt169";
    row.innerHTML = CAP.map((c, i) => '<i><img src="' + (P[set + "_" + (i + 1)] || "") + '" alt="" loading="lazy" decoding="async"><em>' + c + "</em></i>").join("");
    let bad = 0; row.querySelectorAll("img").forEach(im => im.addEventListener("error", () => { im.parentNode.remove(); if (++bad >= 4) row.remove(); }));
    card.insertBefore(row, card.firstChild);
  }
  const _open = boothOpen;
  boothOpen = async function () { const r = await _open.apply(this, arguments); strip().catch(() => {}); return r; };
  const st = document.createElement("style");
  st.textContent = ".bt166ai .bt169{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin:0 0 10px;width:100%}" +
    ".bt166ai .bt169 i{position:relative;display:block;aspect-ratio:1;border-radius:8px;overflow:hidden;background:#2a1830}" +
    ".bt166ai .bt169 img{width:100%;height:100%;object-fit:cover;object-position:42% 28%;display:block}" +
    ".bt166ai .bt169 em{position:absolute;left:4px;right:4px;bottom:3px;font:italic 700 9px/1.1 system-ui,sans-serif;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.8);text-align:left;letter-spacing:0}";
  document.head.appendChild(st);
})();
