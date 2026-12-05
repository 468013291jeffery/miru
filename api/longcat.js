// MIRU → LLM proxy (Vercel Edge Function) with automatic failover: LongCat → SCNet → GLM (order via LLM_ORDER).
// Keys are read from environment variables only and never reach the browser:
//   DEEPSEEK_API_KEY, DEEPSEEK_MODEL (default deepseek-chat) — main text model when set (automatic prefix caching: keep the static rules first)
//   LONGCAT_API_KEY
//   SCNET_API_KEY, SCNET_MODEL (required, e.g. the model name shown in SCNet 模型广场), SCNET_BASE_URL (default https://api.scnet.cn/api/llm/v1)
//   GLM_API_KEY,   GLM_MODEL (default glm-4.5-flash, free tier),  GLM_BASE_URL (default https://open.bigmodel.cn/api/paas/v4)
//   LLM_ORDER  e.g. "longcat,scnet,glm" (default) — first healthy provider wins; a provider that errors / times out before
//              its first token is skipped and the next one answers, so players never see a broken reply.
// POST {probe:true} → tests every configured provider with a tiny prompt and reports latency/status (for the ops console).
export const config = { runtime: 'edge' };

const LONGCAT_MODELS = ['LongCat-2.0', 'LongCat-2.5-Preview'];
const ALLOWED = [/^capacitor:\/\/localhost$/, /^https:\/\/(?:www\.)?miru\.plus$/, /^https:\/\/468013291jeffery\.github\.io$/, /^https:\/\/[a-z0-9-]+\.vercel\.app$/, /^http:\/\/localhost(:\d+)?$/, /^null$/];
const FIRST_TOKEN_MS = Number(process.env.MIRU_FIRST_TOKEN_MS) || 10000;

const env = (k, d) => (typeof process !== 'undefined' && process.env && process.env[k]) || d;
/* SCNet: one key reaches many models. Without SCNET_MODEL we read the account's model list once and pick a good chat model. */
let SCNET_AUTO = null, SCNET_LIST = null, SCNET_AT = 0, SCNET_PENDING = null;
const SCNET_PREF = [/^deepseek-v4\.1-flash$/i, /^scnet-max$/i, /^deepseek-v4[\w.-]*flash/i, /^qwen3\.\d+-flash/i, /^glm-5[\w.]*-flash$/i, /^deepseek-v4/i, /^qwen3\.\d+-plus/i, /^glm-5/i, /deepseek/i, /qwen/i, /glm/i];
async function scnetResolve() {
  if (env('SCNET_MODEL') || !env('SCNET_API_KEY')) return;
  if (SCNET_AT && Date.now() - SCNET_AT < (SCNET_AUTO ? 3600e3 : 60000)) return;
  if (SCNET_PENDING) return SCNET_PENDING;
  SCNET_PENDING = (async () => {
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 1500);
  try {
    const base = env('SCNET_BASE_URL', 'https://api.scnet.cn/api/llm/v1').replace(/\/+$/, '');
    const r = await fetch(base + '/models', { signal: ctl.signal, headers: { 'Authorization': 'Bearer ' + env('SCNET_API_KEY') } });
    if (!r.ok) throw new Error('model discovery failed');
    const j = await r.json();
    const ids = (j.data || j.models || []).map(m => typeof m === 'string' ? m : (m.id || m.name)).filter(Boolean);
    SCNET_LIST = ids;
    const chat = ids.filter(id => !/embed|rerank|vision|vl\b|-vl|ocr|tts|asr|whisper|image|reason|r1\b|-r1|think|-base$|code/i.test(id));
    for (const re of SCNET_PREF) { const hit = chat.find(id => re.test(id)); if (hit) { SCNET_AUTO = hit; break; } }
    if (!SCNET_AUTO) SCNET_AUTO = chat[0] || ids[0] || null;
    SCNET_AT = Date.now();
  } catch (_) {} finally { clearTimeout(timer); SCNET_AT = Date.now(); }
  })();
  try { await SCNET_PENDING; } finally { SCNET_PENDING = null; }
}
function providers() {
  const all = {
    openrouter: { id: 'openrouter', name: 'OpenRouter', url: env('OPENROUTER_BASE_URL', 'https://openrouter.ai/api/v1').replace(/\/+$/, '') + '/chat/completions', key: env('OPENROUTER_API_KEY'), model: () => env('OPENROUTER_MODEL', 'google/gemma-4-31b-it'), extra: { reasoning: { enabled: false } }, maxOut: 16000 },
    deepseek: { id: 'deepseek', name: 'DeepSeek', url: env('DEEPSEEK_BASE_URL', 'https://api.deepseek.com').replace(/\/+$/, '') + '/chat/completions', key: env('DEEPSEEK_API_KEY'), model: () => env('DEEPSEEK_MODEL', 'deepseek-chat'), extra: {}, maxOut: 32000 },
    longcat: { id: 'longcat', name: 'LongCat', url: 'https://api.longcat.chat/openai/v1/chat/completions', key: env('LONGCAT_API_KEY'), model: m => (LONGCAT_MODELS.includes(m) ? m : LONGCAT_MODELS[0]), extra: { thinking: { type: 'disabled' } }, maxOut: 32000 },
    scnet: { id: 'scnet', name: 'SCNet', url: env('SCNET_BASE_URL', 'https://api.scnet.cn/api/llm/v1').replace(/\/+$/, '') + '/chat/completions', key: env('SCNET_API_KEY'), model: () => env('SCNET_MODEL') || SCNET_AUTO, extra: { thinking: { type: 'disabled' } }, maxOut: 32000 },
    glm: { id: 'glm', name: 'GLM', url: env('GLM_BASE_URL', 'https://open.bigmodel.cn/api/paas/v4').replace(/\/+$/, '') + '/chat/completions', key: env('GLM_API_KEY'), model: () => env('GLM_MODEL', 'glm-4.5-flash'), extra: { thinking: { type: 'disabled' } }, maxOut: 32000 },
  };
  const order = String(env('LLM_ORDER', 'deepseek,scnet,longcat,glm')).split(',').map(s => s.trim().toLowerCase()).filter(k => all[k]);
  /* 2026-11-30：后台填了 OpenRouter Key（见 _lib.js loadOpenRouter）就排第一，出错自动换下一家 */
  if (all.openrouter.key && !order.includes('openrouter')) order.unshift('openrouter');
  for (const k of Object.keys(all)) if (!order.includes(k)) order.push(k);
  return order.map(k => all[k]).filter(p => p.key && p.model(''));
}

/* ---------- Qwen-Omni voice calls (Alibaba Model Studio / DashScope) ----------
   DASHSCOPE_INTL_API_KEY (Singapore / international console) or DASHSCOPE_API_KEY (Beijing / China console).
   Optional: DASHSCOPE_BASE_URL (your workspace host, e.g. https://ws-xxxx.ap-southeast-1.maas.aliyuncs.com),
             QWEN_OMNI_MODEL (default qwen3.5-omni-flash, then qwen3-omni-flash), QWEN_OMNI_VOICES='{"m1":"Ethan",…}'.
   POST {omni:{voice:"m1", sys:"…", msgs:[{role:"user",audio:"<base64 wav>"}|{role:"user",text:"…"}|{role:"assistant",text:"…"}]}}
   → the upstream SSE stream as-is (delta.audio.data = base64 PCM16 24 kHz mono, delta.audio.transcript = what he says). */
const QWEN_WS = 'https://ws-cnxfgp13wlelgkbu.ap-southeast-1.maas.aliyuncs.com';
let QWEN_SITE = null; // the base that answered last time
function qwenSites() {
  const intl = env('DASHSCOPE_INTL_API_KEY'), cn = env('DASHSCOPE_API_KEY') || env('QWEN_API_KEY'), own = env('DASHSCOPE_BASE_URL');
  const out = [];
  const add = (base, key) => { if (key && base && !out.some(x => x.base === base && x.key === key)) out.push({ base: base.replace(/\/+$/, '').replace(/\/(compatible-mode|api)\/.*$/, ''), key }); };
  if (own) add(own, intl || cn);
  if (intl) { add(QWEN_WS, intl); add('https://dashscope-intl.aliyuncs.com', intl); }
  if (cn) { add('https://dashscope.aliyuncs.com', cn); add(QWEN_WS, cn); add('https://dashscope-intl.aliyuncs.com', cn); }
  if (QWEN_SITE) out.sort((a, b) => (b.base + b.key === QWEN_SITE) - (a.base + a.key === QWEN_SITE));
  return out;
}
const OMNI_VOICES = { m1: 'Raymond', m2: 'Ethan', m3: 'Andre', m4: 'Alek', m5: 'Theo Calm', m6: 'Aiden', m7: 'Ryan', f1: 'Serena', f2: 'Katerina' };
function omniVoice(v) { let m = {}; try { m = JSON.parse(env('QWEN_OMNI_VOICES', '{}')); } catch (_) {} return m[v] || OMNI_VOICES[v] || (String(v)[0] === 'f' ? 'Serena' : 'Ethan'); }
async function omni(o, headers) {
  const sites = qwenSites();
  if (!sites.length) return J({ error: { message: 'no Qwen key (DASHSCOPE_INTL_API_KEY / DASHSCOPE_API_KEY)' } }, 501, headers);
  const msgs = [{ role: 'system', content: String(o.sys || '').slice(0, 12000) }];
  for (const m of (Array.isArray(o.msgs) ? o.msgs : []).slice(-12)) {
    if (m.role === 'assistant') msgs.push({ role: 'assistant', content: String(m.text || '').slice(0, 1500) });
    else if (m.audio) msgs.push({ role: 'user', content: [{ type: 'input_audio', input_audio: { data: 'data:;base64,' + String(m.audio), format: 'wav' } }] });
    else msgs.push({ role: 'user', content: String(m.text || '').slice(0, 2000) });
  }
  const models = [env('QWEN_OMNI_MODEL', 'qwen3.5-omni-flash'), 'qwen3-omni-flash'].filter((x, i, a) => a.indexOf(x) === i);
  const sex = String(o.voice || '')[0] === 'f';
  let last = '';
  for (const site of sites) for (const model of models) for (const voice of [omniVoice(o.voice), sex ? 'Cherry' : 'Ethan']) {
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), +env('QWEN_HEAD_MS', 9000)); const t0 = Date.now();
    try {
      const up = await fetch(site.base + '/compatible-mode/v1/chat/completions', { method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + site.key },
        body: JSON.stringify({ model, messages: msgs, modalities: ['text', 'audio'], audio: { voice, format: 'wav' }, stream: true, stream_options: { include_usage: true }, max_tokens: Math.min(+o.max || 300, 800) }) });
      clearTimeout(tm); (o.trace || []).push(site.base.slice(8, 30) + ' ' + model + ' ' + voice + ' ' + up.status + ' ' + (Date.now() - t0) + 'ms');
      if (!up.ok) { const e = (await up.text().catch(() => '')).slice(0, 240); last = site.base.replace(/^https:\/\//, '').slice(0, 24) + ' ' + model + ' ' + up.status + ' ' + e;
        if (/voice/i.test(e)) continue; // try the safe voice
        if (up.status === 401 || up.status === 403 || up.status === 404) break; // wrong region / key / model → next model or site
        break; }
      QWEN_SITE = site.base + site.key;
      return new Response(up.body, { status: 200, headers: { ...headers, 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', 'X-MIRU-Provider': 'qwen:' + model + ':' + voice } });
    } catch (e) { clearTimeout(tm); last = site.base.slice(8, 30) + ' ' + model + ' ' + (e.name === 'AbortError' ? 'timeout ' + (Date.now() - t0) + 'ms' : String(e.message || e).slice(0, 160)); (o.trace || []).push(last); break; }
  }
  return J({ error: { message: 'qwen omni: ' + last, trace: o.trace } }, 502, headers);
}

function cors(origin) {
  const ok = !origin || ALLOWED.some(r => r.test(origin));
  return { ok, headers: { 'Access-Control-Allow-Origin': ok && origin ? origin : 'null', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Miru-Client', 'Access-Control-Expose-Headers': 'X-MIRU-Provider', 'Vary': 'Origin' } };
}
const J = (o, status, h) => new Response(JSON.stringify(o), { status, headers: { ...h, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

/* 2026-12-05 成本面板：从回复流里读出模型返回的 usage（token 数、OpenRouter 给的实际费用），每分钟汇总写一条 llm_cost 事件，
   后台「看板」按天算 AI 成本、每轮成本、收入/成本比。只记服务方真实返回的数，没有就不记。 */
const COST = { buf: {}, n: 0, t: 0 };
function costAdd(p, u) {
  if (!u || !(u.prompt_tokens || u.completion_tokens)) return;
  const model = String(u.model || p.model('') || '').slice(0, 80), k = p.id + '|' + model;
  const b = COST.buf[k] || (COST.buf[k] = { provider: p.id, model, n: 0, pt: 0, ct: 0, cost: 0, costN: 0 });
  b.n++; b.pt += Number(u.prompt_tokens) || 0; b.ct += Number(u.completion_tokens) || 0;
  if (u.cost != null && isFinite(Number(u.cost))) { b.cost = Math.round((b.cost + Number(u.cost)) * 1e8) / 1e8; b.costN++; }
  COST.n++; if (COST.n >= 50) costFlush(); else if (!COST.t) COST.t = setTimeout(costFlush, 60000);
}
async function costFlush() {
  clearTimeout(COST.t); COST.t = 0; const list = Object.values(COST.buf); COST.buf = {}; COST.n = 0; if (!list.length) return;
  try { await fetch('http://127.0.0.1:' + env('PORT', '3000') + '/api/events', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Origin': 'https://miru.plus' }, body: JSON.stringify({ events: list.map(x => ({ name: 'llm_cost', props: x })) }) }); } catch (_) {}
}
function sniffer(p) {
  let buf = '', last = null; const dec = new TextDecoder();
  return {
    eat(chunk) { try { buf += dec.decode(chunk, { stream: true }); const lines = buf.split('\n'); buf = lines.pop(); if (buf.length > 20000) buf = ''; for (const ln of lines) { if (ln.indexOf('"usage"') < 0) continue; try { const j = JSON.parse(ln.trim().replace(/^data:\s*/, '')); if (j && j.usage) last = Object.assign({ model: j.model }, j.usage); } catch (_) {} } } catch (_) {} },
    end() { try { if (buf.indexOf('"usage"') >= 0) { const j = JSON.parse(buf.trim().replace(/^data:\s*/, '')); if (j && j.usage) last = Object.assign({ model: j.model }, j.usage); } } catch (_) {} costAdd(p, last); last = null; }
  };
}

async function authorize(req, headers) {
  const authorization = req.headers.get('authorization') || '';
  if (!/^Bearer\s+\S+$/i.test(authorization)) return J({ error: { message: 'not signed in' } }, 401, headers);
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 5000);
  try {
    // Deployment configuration is trusted; the request Host/Origin must never select a credential recipient.
    const origin = new URL(env('MIRU_AUTH_ORIGIN', 'https://miru.plus'));
    if (origin.protocol !== 'https:' || origin.username || origin.password) throw new Error('invalid auth origin');
    const r = await fetch(new URL('/api/auth?session=1', origin.origin).href, { headers: { Authorization: authorization }, redirect: 'error', signal: ctl.signal });
    if ([401, 403, 409].includes(r.status)) return J({ error: { message: r.status === 403 ? 'account not permitted' : r.status === 409 ? 'account deletion pending' : 'session expired — please sign in again' } }, r.status, headers);
    if (!r.ok || (await r.json()).ok !== true) throw new Error('auth unavailable');
    return null;
  } catch (_) { return J({ error: { message: 'authentication unavailable' } }, 503, headers); }
  finally { clearTimeout(timer); }

}

/* open a streaming completion on one provider; resolves once the upstream answered with a 2xx and the first chunk arrived */
async function open(p, clean, deadline = Date.now() + 30000, solo = false) {
  /* 2026-11-11：只配了一家模型时，没有下一家可以切 ⇒ 不按 10 秒首字超时砍掉，等到本次回复的截止时间（最多 60 秒）。 */
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), Math.max(1, Math.min(solo ? 60000 : FIRST_TOKEN_MS, deadline - Date.now())));
  try {
    const body = { ...clean, ...p.extra, model: p.model(clean.model), max_tokens: Math.min(clean.max_tokens, p.maxOut), stream: true };
    if (p.id === 'openrouter') body.usage = { include: true };   /* 成本面板：让 OpenRouter 在最后一帧带上 token 数和实际费用 */
    const up = await fetch(p.url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + p.key }, body: JSON.stringify(body), signal: ctl.signal });
    if (!up.ok) { const e = await up.text().catch(() => ''); throw new Error(p.name + ' ' + up.status + ' ' + e.slice(0, 200)); }
    const rd = up.body.getReader(); const first = await rd.read(); // waits for the first bytes (still under the timer)
    clearTimeout(t);
    if (first.done) throw new Error(p.name + ' empty response');
    const head = new TextDecoder().decode(first.value);
    if (/"error"\s*:/.test(head) && !/"choices"/.test(head)) throw new Error(p.name + ' ' + head.slice(0, 200));
    const read = async () => {
      const idle = setTimeout(() => ctl.abort(), Math.max(1, Math.min(10000, deadline - Date.now())));
      try { return await rd.read(); } finally { clearTimeout(idle); }
    };
    return { rd, first: first.value, ctl, read };
  } catch (e) { clearTimeout(t); try { ctl.abort(); } catch (_) {} throw e.name === 'AbortError' ? new Error(p.name + ' timeout') : e; }
}

export default async function handler(req) {
  const origin = req.headers.get('origin');
  const c = cors(origin);
  if (!c.ok) return J({ error: { message: 'origin not allowed' } }, 403, c.headers);
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: c.headers });
  if (req.method !== 'POST') return new Response('POST only', { status: 405, headers: c.headers });
  const denied = await authorize(req, c.headers); if (denied) return denied;
  await scnetResolve();
  let body;
  try { body = await req.json(); } catch { return J({ error: { message: 'bad json' } }, 400, c.headers); }
  const native = req.headers.get('x-miru-client') === 'ios' || origin === 'capacitor://localhost';
  const policy = 'Safety rules: keep romantic fiction non-explicit; do not generate explicit sexual content, sexual content involving minors, sexual violence, or hateful harassment. Ordinary non-explicit adult romance and fictional conflict are allowed.';
  if (body.omni) { if (native) body.omni.sys = policy + '\n' + String(body.omni.sys || ''); return omni(body.omni, c.headers); }
  if (body.probe && body.qwen) { // is the voice-call model reachable? (tiny text turn, reports whether audio came back)
    const t0 = Date.now(), trace = []; const r = await omni({ voice: 'm2', sys: 'Reply in one short sentence.', msgs: [{ role: 'user', text: 'Say hi.' }], max: 40, trace }, c.headers);
    if (r.status !== 200) return J({ qwen: { ok: false, status: r.status, error: (await r.json().catch(() => ({}))).error, trace }, sites: qwenSites().map(x => x.base) }, 200, c.headers);
    const rd = r.body.getReader(), dec = new TextDecoder(); let txt = ''; const end = Date.now() + 12000;
    while (Date.now() < end) { const x = await Promise.race([rd.read(), new Promise(z => setTimeout(() => z({ done: true }), Math.max(1, end - Date.now())))]); if (x.done) break; txt += dec.decode(x.value, { stream: true }); if (/\[DONE\]/.test(txt)) break; }
    try { rd.cancel(); } catch (_) {} const audio = (txt.match(/"data":"/g) || []).length; const said = (txt.match(/"transcript":"([^"]*)"/g) || []).map(x => x.slice(14, -1)).join('');
    return J({ qwen: { ok: audio > 0, provider: r.headers.get('X-MIRU-Provider'), audio_chunks: audio, said, ms: Date.now() - t0, trace, head: audio ? undefined : txt.slice(0, 600) } }, 200, c.headers);
  }
  const list = providers();
  if (!list.length) return J({ error: { message: 'no LLM provider configured (LONGCAT_API_KEY / SCNET_API_KEY / GLM_API_KEY)' } }, 500, c.headers);

  /* ops probe: which providers answer right now */
  if (body.probe && body.embed) { // which embedding endpoints work (no secrets returned)
    const cands = [['openai', env('OPENAI_BASE_URL', 'https://api.openai.com/v1').replace(/\/+$/, ''), env('OPENAI_API_KEY'), [env('OPENAI_EMBED_MODEL', 'text-embedding-3-small')]], ['scnet', env('SCNET_BASE_URL', 'https://api.scnet.cn/api/llm/v1').replace(/\/+$/, ''), env('SCNET_API_KEY'), ['Qwen3-Embedding-8B']], ['glm', env('GLM_BASE_URL', 'https://open.bigmodel.cn/api/paas/v4').replace(/\/+$/, ''), env('GLM_API_KEY'), ['embedding-3', 'embedding-2']]];
    const out = [];
    for (const [id, base, key, models] of cands) for (const m of models) {
      if (!key) { out.push({ id, model: m, ok: false, error: 'no key' }); continue; }
      const t0 = Date.now();
      try { const r = await fetch(base + '/embeddings', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key }, body: JSON.stringify({ model: m, input: ['他记得你怕打雷', '下雨天'] }) }); const j = await r.json().catch(() => ({})); const v = j.data && j.data[0] && j.data[0].embedding; out.push({ id, model: m, ok: !!v, dims: v ? v.length : 0, ms: Date.now() - t0, error: v ? undefined : JSON.stringify(j).slice(0, 200) }); }
      catch (e) { out.push({ id, model: m, ok: false, error: String(e.message || e).slice(0, 160) }); }
    }
    return J({ embed: out }, 200, c.headers);
  }
  if (body.probe) {
    const sc = list.find(p => p.id === 'scnet');
    if (sc && body.scnet_raw) { // diagnostics: raw stream head for given extra params (no secrets returned)
      const out = [];
      for (const ex of (Array.isArray(body.scnet_raw) ? body.scnet_raw : [{}]).slice(0, 4)) {
        try { const r = await fetch(sc.url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + sc.key }, body: JSON.stringify({ model: sc.model(''), messages: [{ role: 'user', content: '你好，用一句话回答：今天心情怎么样？' }], max_tokens: 200, stream: true, ...ex }) });
          out.push({ extra: ex, status: r.status, head: (await r.text()).slice(0, 1500) }); } catch (e) { out.push({ extra: ex, error: String(e.message || e) }); }
      }
      return J({ scnet_raw: out }, 200, c.headers);
    }
    const tp = body.try_provider ? list.find(p => p.id === body.try_provider) : sc;
    if (tp && Array.isArray(body.scnet_try || body.try_models)) {
      const tries = await Promise.all((body.try_models || body.scnet_try).slice(0, 12).map(async m => { const p = { ...tp, model: () => String(m) }; const t0 = Date.now(); try { const o = await open(p, { model: '', messages: [{ role: 'user', content: '只回复：好' }], max_tokens: 8, temperature: 0 }); try { o.ctl.abort(); } catch (_) {} return { model: m, ok: true, ms: Date.now() - t0 }; } catch (e) { return { model: m, ok: false, error: String(e.message || e).slice(0, 120) }; } }));
      return J({ provider: tp.id, tries }, 200, c.headers);
    }
    const res = await Promise.all(list.map(async p => {
      const t0 = Date.now();
      try { const o = await open(p, { model: '', messages: [{ role: 'user', content: '只回复：好' }], max_tokens: 8, temperature: 0 }); try { o.ctl.abort(); } catch (_) {} return { id: p.id, name: p.name, model: p.model(''), ok: true, ms: Date.now() - t0 }; }
      catch (e) { return { id: p.id, name: p.name, model: p.model(''), ok: false, ms: Date.now() - t0, error: String(e.message || e).slice(0, 200) }; }
    }));
    return J({ order: list.map(p => p.id), providers: res, scnet_models: SCNET_LIST || undefined, scnet_auto: SCNET_AUTO || undefined, configured: { deepseek: !!env('DEEPSEEK_API_KEY'), longcat: !!env('LONGCAT_API_KEY'), scnet: !!env('SCNET_API_KEY'), glm: !!env('GLM_API_KEY') } }, 200, c.headers);
  }

  // Only pass through what MIRU uses, with hard caps so the proxy can't be used for huge jobs.
  const clean = {
    model: String(body.model || ''),
    messages: Array.isArray(body.messages) ? body.messages.slice(-40).map(m => ({ role: m.role === 'assistant' ? 'assistant' : m.role === 'system' ? 'system' : 'user', content: String(m.content || '').slice(0, m.role === 'system' ? 80000 : 40000) })) : [],
    max_tokens: Math.min(Number(body.max_tokens) || 8192, 32000),
    temperature: typeof body.temperature === 'number' ? body.temperature : 0.85,
  };
  if (!clean.messages.length) return J({ error: { message: 'no messages' } }, 400, c.headers);
  if (native) clean.messages.push({ role: 'system', content: policy });
  const only = body.provider && list.find(p => p.id === body.provider); // admin may force one provider
  const chain = only ? [only] : list;
  const deadline = Date.now() + (body.interactive ? 28000 : 90000);

  /* streaming callers: hand back the first provider that starts answering (SSE passes straight through) */
  if (body.stream) {
    const errs = [];
    for (const p of chain) {
      if (Date.now() >= deadline) { errs.push("reply deadline exceeded"); break; }
      try {
        const o = await open(p, clean, deadline, chain.length === 1);
        const sn = sniffer(p);
        const rs = new ReadableStream({ async start(ctrl) { ctrl.enqueue(o.first); sn.eat(o.first); for (;;) { const { done, value } = await o.read(); if (done) break; sn.eat(value); ctrl.enqueue(value); } sn.end(); ctrl.close(); }, cancel() { sn.end(); o.ctl.abort(); } });
        return new Response(rs, { status: 200, headers: { ...c.headers, 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', 'X-MIRU-Provider': p.id } });
      } catch (e) { errs.push(String(e.message || e)); }
    }
    return J({ error: { code: 'all_providers_failed', message: errs.join(' | ').slice(0, 600) } }, 502, c.headers);
  }

  // Non-streaming callers: answer at once and keep the connection alive with whitespace while the model writes, so a slow reply
  // never hits the platform's first-byte limit. Providers are tried in order; the full text is sent as one OpenAI-style JSON at the end.
  const enc = new TextEncoder(), dec = new TextDecoder(), ts = new TransformStream(), w = ts.writable.getWriter();
  (async () => {
    const ka = setInterval(() => { w.write(enc.encode(' ')).catch(() => {}); }, 4000);
    let out = null; const errs = [];
    for (const p of chain) {
      if (Date.now() >= deadline) { errs.push("reply deadline exceeded"); break; }
      let content = '', finish = null, buf = '';
      const eat = chunk => {
        buf += dec.decode(chunk, { stream: true }); const lines = buf.split('\n'); buf = lines.pop();
        for (const ln of lines) { const t = ln.trim(); if (!t.startsWith('data:')) continue; const d = t.slice(5).trim(); if (d === '[DONE]') continue; try { const j = JSON.parse(d), c0 = (j.choices || [])[0] || {}; if (c0.finish_reason) finish = c0.finish_reason; const dl = c0.delta && c0.delta.content; if (dl) content += dl; } catch (_) {} }
      };
      try {
        const o = await open(p, clean, deadline, chain.length === 1); const sn = sniffer(p); eat(o.first); sn.eat(o.first);
        for (;;) { const { done, value } = await o.read(); if (done) break; eat(value); sn.eat(value); }
        sn.end();
        if (!content.trim()) throw new Error(p.name + ' returned no text');
        out = { provider: p.id, model: p.model(clean.model), choices: [{ index: 0, finish_reason: finish || 'stop', message: { role: 'assistant', content } }] };
        break;
      } catch (e) { errs.push(String(e.message || e)); if (content.trim().length > 200) { out = { provider: p.id, partial: true, choices: [{ index: 0, finish_reason: 'length', message: { role: 'assistant', content } }] }; break; } }
    }
    clearInterval(ka);
    if (!out) out = { error: { code: 'all_providers_failed', message: errs.join(' | ').slice(0, 600) } };
    else if (errs.length) out.fallback_from = errs.map(s => s.slice(0, 120));
    try { await w.write(enc.encode(JSON.stringify(out))); await w.close(); } catch (_) {}
  })();
  return new Response(ts.readable, { status: 200, headers: { ...c.headers, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}
