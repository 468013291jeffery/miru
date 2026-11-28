/* ===== app171 · 2026-11-29 拍贴机 AI 合照：照着示例图的姿势生成 =====
   老板反馈：选了角色以后，实际生成出来的合照根本达不到卡片上示例图的效果。
   原因：以前只给模型一张角色立绘 + 一段文字描述，模型自己想象姿势和构图，四张都差不多，和示例图对不上。
   现在用阿里云 wan2.5-i2i 的多图输入（最多 3 张，按顺序是 image 1/2/3）：
     image 1 = 角色立绘；（可选）image 2 = 用户自己的照片；最后一张 = 这个姿势的示例图（art/booth/pose_<套>_<n>.jpg）。
   提示词要求「照着最后一张的姿势、构图、光线重拍，只把黑发的那个人换成 image 1 的人（有自拍时另一个人换成用户）」。
   示例图分三套：女性向（男女）、BL（男男）、选女性角色时用 GL（女女）。示例里「被替换成角色」的始终是黑发的那位。
   服务端 /api/tts {img:{images:[…]}} 同步支持多图（api/tts.js editStart）。每张成功才扣钻，失败不扣，和原来一样。 */
(function () {
  "use strict";
  if (typeof QIMG_MCP === "undefined" || typeof BT === "undefined" || typeof boothStrip !== "function") return;
  const LI = () => { try { return { zh: 0, en: 1, ja: 2, ko: 3, es: 4 }[CL()] ?? 1; } catch (_) { return 1; } };
  const T = a => a[LI()] || a[1];
  const PR = () => (typeof PRICES !== "undefined" && PRICES.img) || 2;
  window.boothSet = function (cid) { try { const c = ch(cid || BT.cid); if (c && c.g === "f") return "gl"; } catch (_) {} return (typeof S !== "undefined" && S.or === "bl") ? "bl" : "mf"; };

  /* 多图：QIMG_MCP 原来只认 input_image，这里加上 input_images */
  const _call = QIMG_MCP.callTool.bind(QIMG_MCP);
  QIMG_MCP.callTool = async function (srv, tool, a) {
    if (!a || !Array.isArray(a.input_images) || !a.input_images.length) return _call(srv, tool, a);
    const images = []; for (const s of a.input_images.slice(0, 3)) images.push(await qimgShrink(s, 1024));
    const r = await fetch(QIMG.ep, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ img: { prompt: String(a.prompt || ""), images } }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.task) { const e = new Error(String(j.error || r.status)); e.code = r.status === 429 ? "rate_limited" : "tool_error"; throw e; }
    for (let i = 0; i < 50; i++) {
      await new Promise(z => setTimeout(z, 3000)); let p; try { p = await fetch(QIMG.ep + "?imgtask=" + encodeURIComponent(j.task)).then(x => x.json()); } catch (_) { continue; }
      if (p.state === "success" && p.data) return { content: [{ type: "image", data: p.data, mimeType: p.mime || "image/png" }] };
      if (p.state === "failed") { const e = new Error(p.err || "edit failed"); e.code = "tool_error"; throw e; }
    }
    const e = new Error("edit timeout"); e.code = "tool_error"; throw e;
  };

  function prompt(set, self) {
    const role = set === "gl" ? "dark-haired woman" : "dark-haired man";
    const ref = self ? 3 : 2;
    return "Image 1 is a reference photo of one person (person A)." + (self ? " Image 2 is a reference photo of another person (person B)." : "") +
      " Image " + ref + " is a photo-booth picture of a couple. Recreate image " + ref + " as faithfully as possible: the same pose, body contact, distance between them, framing, camera angle, facial expressions, lighting, colors, curtain and background." +
      " The " + role + " in image " + ref + " must become person A: use exactly person A's face, facial features, hairstyle, hair color, skin tone and build, as a photorealistic person." +
      (self ? " The other person in image " + ref + " must become person B: use exactly person B's face, hairstyle and hair color." : " Keep the other person exactly as in image " + ref + ".") +
      " Both are adults, fully clothed, tasteful and not explicit. Photorealistic, natural skin texture, sharp faces, no text, no watermark, no extra people.";
  }

  let busy = false;
  document.addEventListener("click", async e => {
    const btn = e.target.closest && e.target.closest("[data-btai]"); if (!btn) return;
    e.stopPropagation(); e.preventDefault();
    if (busy) return;
    const cid = BT.cid, c = ch(cid), msg = () => document.querySelector("[data-btaimsg]");
    const ref = typeof aiRefUrl === "function" ? aiRefUrl(cid) : null;
    if (!ref || typeof AIG === "undefined" || !AIG.mcp) { toast(T(["这个角色暂时不能生成合照", "Couple shots aren't available for this character yet", "このキャラはまだ撮影できません", "이 캐릭터는 아직 사진을 만들 수 없어요", "Aún no se pueden crear fotos con este personaje"])); return; }
    if (!S.plus && S.keys < PR()) { if (typeof paySheet === "function") paySheet(); else toast("💎"); return; }
    busy = true; BT.ai = [null, null, null, null]; BT.aiCid = cid; let ok = 0;
    const set = boothSet(cid), self = BT.selfAI || null;
    for (let i = 0; i < 4; i++) {
      const m = msg(); if (m) m.textContent = T(["正在生成第 " + (i + 1) + " / 4 张…", "Making photo " + (i + 1) + " of 4…", (i + 1) + " / 4 枚目を生成中…", (i + 1) + " / 4 장 만드는 중…", "Creando foto " + (i + 1) + " de 4…"]);
      if (!S.plus && S.keys < PR()) break;
      const pose = location.origin + "/art/booth/pose_" + set + "_" + (i + 1) + ".jpg";
      const imgs = self ? [ref, self, pose] : [ref, pose];
      try {
        const src = aiImgFrom(await AIG.mcp.callTool(AIG.srv, AIG.edit, { input_images: imgs, prompt: prompt(set, !!self) }, { cache: false }));
        if (src) { BT.ai[i] = /^data:/.test(src) && typeof shrink98 === "function" ? await shrink98(src) : src; ok++; if (!S.plus) spend(PR(), "img"); }
      } catch (err) { console.warn("[booth171]", err); if (i === 0) break; }
      if (ok) { try { BT.out = await boothStrip(BT.cid, BT.fr, BT.me, .6); const o = document.getElementById("btOut"); if (o) o.innerHTML = '<img src="' + BT.out.toDataURL("image/jpeg", .85) + '" alt="">'; } catch (_) {} }
    }
    busy = false; const m = msg(); if (m) m.textContent = "";
    if (!ok) { BT.ai = null; toast(T(["AI 合照暂时生成不了，没有扣钻石，稍后再试", "Couldn't make the photos right now — no gems used. Try again later.", "今は生成できませんでした。ダイヤは消費していません", "지금은 만들 수 없어요. 다이아는 차감되지 않았어요", "No se pudieron crear ahora; no se usaron gemas"])); return; }
    toast(T(["生成了 " + ok + " 张合照", ok + " couple photos ready", ok + " 枚できました", ok + "장 완성", ok + " fotos listas"]));
  }, true);
  window.__booth171 = 1;
})();
