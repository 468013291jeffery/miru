// 官方剧本的自动审查（D先生）—— 纯函数，服务端跑，也可以被 admin.html 的按钮触发。
//
// 为什么要有它：官方剧的 publish 路径原来只查两件事 ——「有章节」和「有人点了审改通过」，
// 而结构对不对**没人看**（浏览器里那套 R.check 查的是写作规则，不查"能不能播"）。
// 这里补的就是那一格：**结构上播不出来的东西**。
//
// 只查这几类（都能从文本直接判定，不需要渲染）：
//   章 / 场景 / 选择 / 「# ·」收尾 / 指令闭包 / 未知指令 / 「你：」
// 露骨与未成年**不在这里**：那由 api/_lib.js 的 safety() 管，publish 时会再跑一次。
//
// 口径来源：解析器在 source/src/app51_import.js（imParse）+ app90_youturn.js + app94_official2.js。
// 这份只做行级检查，不重实现解析 —— 想验"真的能播"，仍然要用 App 那份解析器跑一遍。

// 2026-10-29：⟦SET⟧ / ⟦IF⟧⟦ELSE⟧⟦/IF⟧ / ⟦OPT⟧ 进了剧本语法（运行时 app16_story2.js:27-28 与 app14_pack.js:471/233 早就支持），
// 这里必须同步认它们，否则审查会把合法的留痕/条件/选项效果句报成「未知指令」并挡住上线。
const KNOWN = new Set(['CHAR', 'BGM', 'TIME', 'BG', 'CG', 'VIDEO', 'PHOTO', 'MG', 'FREE', 'CALL', '/CALL', 'ITEM', 'SET', 'IF', 'ELSE', '/IF', 'OPT', 'GOAL', 'DONE', 'SECRET', 'REVEAL', 'ORIENT', 'LORE', 'FX', 'SFX']);
const RE_DIR = /^⟦([A-Z/]+)((?:\|[^|⟧]*)*)⟧$/;

function dslQA(md) {
  const text = String(md || '').replace(/\r\n?/g, '\n');
  const L = text.split('\n').map(s => s.trim());
  // Only the two reviewed new imports use this completion check; existing works keep their review rules.
  const nativeV2 = L.some(s => /^⟦SET\|[^⟧]*\bnative_v2\b[^⟧]*authored~c175_(?:crown|two_suns)(?:,|⟧)/.test(s));
  const st = { chapters: 0, scenes: 0, choices: 0, options: 0, dots: 0, you: 0, casts: 0, lines: 0, callsOpen: 0, callsClose: 0, ifs: 0, ifEnds: 0, unknown: [], mg: 0 };
  /* 取向：⟦ORIENT|bl|gl|bg⟧ 声明，或按角色卡推断（玩家性别 × 对手戏性别）。
     2026-10-29 的真实故障就是这里没有判据：五部女性向的稿子被发布成 bl，取向选女性向的读者看不到。
     判据与 app51_import.js 的 imOrient() 一致；改一处要改另一处。 */
  const orChars = []; let orDecl = '';
  /* 资产槽位：剧本里声明了多少个（BG / CG / VIDEO / PHOTO / ITEM）—— 回执里要能一眼看出这部还欠多少图。 */
  st.assets = { bg: 0, cg: 0, video: 0, photo: 0, item: 0, total: 0 };
  const perCh = [];
  /* 设定集（app117_lore.js）：关键词重复、内容超长、格式不对都要在发布前看见 */
  const lore = []; st.lore = 0;
  let cur = null;
  const closeCh = () => { if (cur) perCh.push(cur); };
  for (const raw of L) {
    if (!raw) continue;
    if (/^#+\s*CHAPTER\s+\d+/i.test(raw)) { closeCh(); cur = { t: raw.replace(/^#+\s*/, '').slice(0, 60), choices: 0, dots: 0, scenes: 0, lines: 0, mg: 0, free: 0, goal: 0, done: 0 }; st.chapters++; continue; }
    if (/^#\s*SCENE/i.test(raw)) { st.scenes++; if (cur) cur.scenes++; continue; }
    if (/^#\s*CHOICE/i.test(raw)) { st.choices++; if (cur) cur.choices++; continue; }
    if (/^#{1,6}\s*[A-E]\s*[｜|]/.test(raw)) { st.options++; continue; }
    if (/^#\s*·\s*$/.test(raw)) { st.dots++; if (cur) cur.dots++; continue; }
    if (/^(你|您|You)\s*[:：]/.test(raw)) { st.you++; continue; }
    if (raw.charAt(0) === '⟦') {
      const m = raw.match(RE_DIR);
      if (!m || !KNOWN.has(m[1])) { st.unknown.push(raw.slice(0, 24)); continue; }
      if (cur && ['FREE', 'GOAL', 'DONE'].includes(m[1])) cur[m[1].toLowerCase()]++;
      if (m[1] === 'CALL') st.callsOpen++;
      else if (m[1] === '/CALL') st.callsClose++;
      else if (m[1] === 'CHAR') { st.casts++; const p = raw.replace(/^⟦CHAR\|/, '').replace(/⟧$/, '').split('|'); if (p.length > 1) orChars.push({ n: String(p[0] || '').trim(), x: String(p[1] || '').trim().toLowerCase().charAt(0) }); }
      else if (m[1] === 'MG') { st.mg++; if (cur) cur.mg++; }
      else if (m[1] === 'IF') st.ifs++;
      else if (m[1] === '/IF') st.ifEnds++;
      else if (m[1] === 'LORE') { st.lore++; const p = raw.replace(/^⟦LORE\|/, '').replace(/⟧$/, '').split('|'); lore.push({ keys: String(p[0] || '').split(/[,，、]/).map(s => s.trim()).filter(Boolean), txt: String(p[1] || '').trim(), raw: raw.slice(0, 30) }); }
      else if (m[1] === 'ORIENT') { const v = raw.replace(/^⟦ORIENT\|/, '').replace(/⟧$/, '').trim().toLowerCase(); orDecl = /^(all|any|全性向|全部|不限)$/.test(v) ? 'all' : v; }
      else if (m[1] === 'BG' || m[1] === 'CG' || m[1] === 'VIDEO' || m[1] === 'PHOTO' || m[1] === 'ITEM') { const k = m[1].toLowerCase(); st.assets[k] = (st.assets[k] || 0) + 1; st.assets.total++; }
      continue;
    }
    st.lines++;
    if (cur) cur.lines++;
  }
  closeCh();

  const err = [], warn = [];
  if (!st.chapters) err.push('没有章节：找不到「# CHAPTER 1｜…」这样的标记');
  if (st.unknown.length) err.push('有 ' + st.unknown.length + ' 条不认识的 ⟦…⟧ 指令（会原样显示给玩家）：' + st.unknown.slice(0, 3).join(' / '));
  if (st.callsOpen !== st.callsClose) err.push('⟦CALL⟧ 与 ⟦/CALL⟧ 数量不等（' + st.callsOpen + ' / ' + st.callsClose + '）—— 没闭合的那一通会把后面的内容全吞掉');
  if (st.ifs !== st.ifEnds) warn.push('⟦IF⟧ 与 ⟦/IF⟧ 数量不等（' + st.ifs + ' / ' + st.ifEnds + '）—— 没闭合的条件块会按内容平铺播出（不丢字，但条件失效）');
  perCh.forEach((c, i) => {
    const n = i + 1;
    if (!c.scenes) warn.push('第 ' + n + ' 章没有 SCENE（没有背景卡）');
    // Native v2 advances through actual FREE turns plus GOAL/DONE; legacy packs require CHOICE.
    if (!c.choices && !(nativeV2 && c.free && c.goal && c.done)) err.push('第 ' + n + ' 章章末没有 CHOICE —— 这一章结尾只会显示「继续」');
    if (c.dots < c.choices) err.push('第 ' + n + ' 章：CHOICE ' + c.choices + ' 道，却只有 ' + c.dots + ' 个「# ·」收尾（少收尾会让后面的场景算进最后一个选项）');
    if (c.lines < 3) warn.push('第 ' + n + ' 章正文只有 ' + c.lines + ' 行');
    /* 2026-11-27 产品决定：每章 2 个小游戏。这里只提醒（老的官方稿、自测样本不带 ⟦MG⟧）；后台「自动审查」按 perCh.mg 把「少于 2 个」算硬错 */
    if (c.mg < 2) warn.push('第 ' + n + ' 章只有 ' + c.mg + ' 个小游戏 ⟦MG|…⟧：规范要求每章 2 个');
    else if (c.mg > 2) warn.push('第 ' + n + ' 章有 ' + c.mg + ' 个小游戏：规范是每章 2 个');
  });
  if (!st.you && !orChars.some(c => /^(你|您|you)$/i.test(c.n))) warn.push('正文里没有「你：…」—— 系统只能把说话最多的角色当成玩家（实测 danger→卢西恩、moon→凯尔）');
  if (st.options < st.choices * 2) warn.push('选项数 ' + st.options + ' 少于选择道数 ' + st.choices + ' 的两倍 —— 可能有选择题只剩 1 个选项');
  lore.forEach(e => {
    if (!e.keys.length || !e.txt) err.push('设定集格式不对：' + e.raw + '…（要写成 ⟦LORE|关键词1,关键词2|设定内容⟧）');
    else if (e.txt.length > 300) warn.push('设定集条目超过 300 字（会被截断）：' + e.raw + '…');
  });
  const seenK = {};
  lore.forEach(e => e.keys.forEach(k => { seenK[k] = (seenK[k] || 0) + 1; }));
  const dupK = Object.keys(seenK).filter(k => seenK[k] > 1);
  if (dupK.length) warn.push('设定集里有 ' + dupK.length + ' 个关键词被多条共用（' + dupK.slice(0, 4).join('、') + '）—— 一提到它会同时带出好几条');
  if (!st.casts) warn.push('没有 ⟦CHAR⟧ 角色卡 —— 演员表只能从台词里猜');
  /* 2026-11-27 套话占位检查（规则「日韩西版本」）：同一句台词 / 旁白在 4 处以上重复，多半是没翻或占位 */
  { const cnt = {}; L.forEach(l => { const m = l.match(/^[^⟦#：:]{1,24}[：:](.{8,})$/); if (m) { const k = m[1].trim(); cnt[k] = (cnt[k] || 0) + 1; } });
    const rep = Object.keys(cnt).filter(k => cnt[k] >= 4); st.repeats = rep.length;
    if (rep.length) warn.push('有 ' + rep.length + ' 句台词 / 旁白各重复了 4 次以上（像占位套话，日韩西版本尤其要查）：' + rep.slice(0, 2).map(k => '「' + k.slice(0, 24) + '」×' + cnt[k]).join('、')); }

  /* 取向：显式声明必须合法；与角色卡推断矛盾要拦；没写就给出推断值（warn，不拦）。
     「第一时间就能回复」的那句话就是 st.orient.final —— 上传时直接打给编剧看。 */
  const _me = orChars.find(c => /^(你|您|you|me|player|玩家)$/i.test(c.n) && /[fm]/.test(c.x));
  const _other = _me ? orChars.find(c => c !== _me && /[fm]/.test(c.x)) : null;
  const inferred = _me && _other ? (_me.x === _other.x ? (_me.x === 'm' ? 'bl' : 'gl') : 'bg') : '';
  /* 2026-12-02 老板：要接收全性向 → ⟦ORIENT|all⟧（或写「全性向」）合法，表示所有取向的读者都能看到，不和角色卡推断比对 */
  if (orDecl && !/^(bl|gl|bg|all)$/.test(orDecl)) err.push('⟦ORIENT|' + orDecl + '⟧ 不是合法取向：只能写 bl / gl / bg / all（全性向）');
  else if (orDecl === 'all') { /* 全性向 */ }
  else if (orDecl && inferred && orDecl !== inferred) err.push('取向声明与其角色卡矛盾：写的是 ' + orDecl + '，但角色卡推出来是 ' + inferred + '（玩家「' + _me.n + '」' + _me.x + ' + 「' + _other.n + '」' + _other.x + '）—— 两者必须先对齐');
  else if (!orDecl && inferred) warn.push('取向没有声明，按角色卡推断为 ' + inferred + '（玩家「' + _me.n + '」' + _me.x + ' + 「' + _other.n + '」' + _other.x + '）；建议在第一章写一行 ⟦ORIENT|' + inferred + '⟧');
  else if (!orDecl && !inferred) warn.push('取向没有声明，也无法从角色卡推断（需要一张「你」的 ⟦CHAR⟧ 卡）—— 发布时会落到默认值，可能不是编剧想要的');
  st.orient = { declared: orDecl || '', inferred: inferred || '', final: orDecl || inferred || '' };

  return { ok: !err.length, err, warn, stats: st, perCh: perCh.map((c, i) => ({ n: i + 1, choices: c.choices, dots: c.dots, scenes: c.scenes, lines: c.lines, mg: c.mg })) };
}

module.exports = { dslQA, KNOWN_DIRECTIVES: KNOWN };
