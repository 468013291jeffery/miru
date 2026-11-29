/* /api/music —— AI 生成原创背景音乐（2026-11-30 老板定：用 Runware 上的 ACE-Step 1.5 XL，便宜）。
   GET  /api/music            → { ready: true|false }   （后台「系统配置 → Runware」填了 API Key 才是 true）
   POST /api/music  {prompt, duration, vocals}  需要登录
        → 调 Runware（taskType audioInference，模型 runware:ace-step@v1.5-xl-turbo，纯音乐用 vocalLanguage:"unknown"），
          生成好的 mp3 转存到我们自己的文件存储（Runware 的链接会过期），返回 { url, seconds, cost }。
   钻石由客户端在成功后扣（和专业版其他 AI 功能一样：成功才扣）。每人每天最多 40 首，防止被刷。
   API Key：环境变量 RUNWARE_API_KEY，或后台「系统配置」粘贴（config 表 secret_runware）。 */
const L = require('./_lib');
const MODEL = process.env.RUNWARE_MUSIC_MODEL || 'runware:ace-step@v1.5-xl-turbo';
module.exports = L.wrap(async (req, res) => {
  if (!L.cors(req, res, 'GET, POST, OPTIONS')) return;
  const sql = await L.db();
  const sec = async k => { try { const r = (await sql('SELECT value FROM config WHERE key=$1', [k]))[0]; return r && typeof r.value === 'string' ? r.value : ''; } catch (_) { return ''; } };
  const key = process.env.RUNWARE_API_KEY || await sec('secret_runware');
  if (req.method === 'GET') return L.send(res, 200, { ready: !!key, model: MODEL });
  if (req.method !== 'POST') return L.bad(res, 'POST only', 405);
  const u = await L.needActive(req, res); if (!u) return;
  if (!key) return L.send(res, 501, { error: 'music not configured' });
  if (!(await L.bump(u.uid, 'music_gen', 40))) return L.bad(res, '今天生成的音乐太多了，明天再试', 429);
  const b = L.jsonBody(req);
  const prompt = String(b.prompt || '').replace(/\s+/g, ' ').trim().slice(0, 600);
  if (prompt.length < 4) return L.bad(res, 'prompt required');
  const sf = L.safety([prompt]); if (sf.length) return L.bad(res, '描述里有不允许的内容', 400);
  const duration = Math.max(30, Math.min(180, Math.round(Number(b.duration) || 60)));
  const task = { taskType: 'audioInference', taskUUID: require('crypto').randomUUID(), model: MODEL, positivePrompt: prompt + (b.vocals ? '' : ', instrumental, no vocals, background music'),
    duration, numberResults: 1, outputFormat: 'MP3', outputType: 'URL', deliveryMethod: 'sync', includeCost: true, settings: { vocalLanguage: b.vocals ? 'en' : 'unknown' } };
  let j = null;
  try {
    const r = await fetch('https://api.runware.ai/v1', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key }, body: JSON.stringify([task]), signal: AbortSignal.timeout(150000) });
    j = await r.json().catch(() => null);
    if (!r.ok && !(j && j.data)) return L.send(res, 502, { error: 'music provider error', detail: String((j && j.errors && j.errors[0] && (j.errors[0].message || j.errors[0].code)) || r.status).slice(0, 200) });
  } catch (e) { return L.send(res, 504, { error: 'music provider timeout' }); }
  if (j && j.errors && j.errors.length && !(j.data && j.data.length)) return L.send(res, 502, { error: 'music provider error', detail: String(j.errors[0].message || j.errors[0].code || '').slice(0, 200) });
  let d = ((j && j.data) || []).find(x => x && x.audioURL) || ((j && j.data) || [])[0];
  /* 超过 120 秒还没好会回 processing：按 taskUUID 轮询 */
  for (let i = 0; d && !d.audioURL && i < 20; i++) {
    await new Promise(z => setTimeout(z, 3000));
    try { const r2 = await fetch('https://api.runware.ai/v1', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key }, body: JSON.stringify([{ taskType: 'getResponse', taskUUID: task.taskUUID }]) }); const j2 = await r2.json().catch(() => null); const x = ((j2 && j2.data) || []).find(y => y && y.audioURL); if (x) d = x; if (j2 && j2.errors && j2.errors.length) break; } catch (_) {}
  }
  if (!d || !d.audioURL) return L.send(res, 502, { error: 'no audio returned' });
  let url = d.audioURL;
  try {
    if (L.hasBlob()) { const a = await fetch(d.audioURL); if (a.ok) { const buf = Buffer.from(await a.arrayBuffer()); if (buf.length > 1000 && buf.length < 20 * 1048576) url = await L.blobPut('music/' + u.uid + '/' + L.newId('m_') + '.mp3', buf, 'audio/mpeg'); } }
  } catch (_) {}
  return L.send(res, 200, { url, seconds: duration, cost: d.cost == null ? null : d.cost, model: MODEL });
});
