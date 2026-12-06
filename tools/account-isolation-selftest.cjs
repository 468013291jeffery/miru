// Real frontend source; HTTP, storage and DOM boundaries are isolated fixtures only.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = p => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');
const clone = x => JSON.parse(JSON.stringify(x));
const flush = () => new Promise(setImmediate);
const response = (status, j) => ({ ok: status >= 200 && status < 300, status, json: async () => clone(j) });
const deferred = () => { let resolve; const promise = new Promise(r => { resolve = r; }); return { promise, resolve }; };
const account = (id, extra = {}) => ({ user: { id, email: id + '@example.invalid', provider: 'google', name: id }, token: id + '-token', gems: 7, created: true, ...extra });
const initial = () => ({ lang: 'en', ob: true, lastTab: 'home', keys: 100,
  cloud: { uid: 'A', token: 'A-token', provider: 'google', email: 'a@example.invalid', known: 100, ver: 4, dirty: true },
  threads: { privateA: { id: 'privateA', cast: ['fixture'], msgs: [{ txt: 'A-only-fixture' }], mem: [{ t: 'A-only-memory' }] } },
  personas: [{ id: 'p1', name: 'A-only-persona' }], mine: { chars: { secret: { name: 'A-only-character' } }, worlds: {} }
});
function harness(fetcher, seed = initial()) {
  const storage = new Map([['miru_v2', JSON.stringify(seed)]]), handlers = [], events = [], requests = [], messages = [];
  let quota = false, backupQuota = false;
  const archived = new Map();
  let failArchive = false;
  const indexedDB = { open() {
    const request = {};
    queueMicrotask(() => {
      request.result = {
        createObjectStore() {}, close() {},
        transaction() {
          const transaction = { objectStore: () => ({
            get(key) {
              const read = { result: archived.get(key) };
              queueMicrotask(() => transaction.oncomplete());
              return read;
            },
            put(value, key) {
              queueMicrotask(() => {
                if (failArchive) { transaction.error = Error('fixture archive failure'); transaction.onabort(); }
                else { archived.set(key, value); transaction.oncomplete(); }
              });
              return {};
            }
          }) };
          return transaction;
        }
      };
      request.onsuccess();
    });
    return request;
  } };
  const c = { window: { MIRU_ACCOUNT: true, MIRU_NATIVE: { platform: 'ios' }, addEventListener() {}, dispatchEvent(e) { events.push(e); } },
    indexedDB,
    localStorage: { getItem: k => storage.get(k) ?? null, setItem(k, v) { if (quota || (backupQuota && k.startsWith('miru.account.v1.'))) { const error = Error('fixture quota'); error.name = 'QuotaExceededError'; throw error; } storage.set(k, v); }, removeItem: k => storage.delete(k), clear: () => storage.clear() },
    TTS_EP: 'https://fixture.invalid/api/tts', fetch: async (url, opt = {}) => {
      const req = { url, auth: opt.headers?.Authorization, method: opt.method || 'GET', body: opt.body ? JSON.parse(opt.body) : null };
      requests.push(req);
      if (fetcher) { const r = await fetcher(req); if (r) return r; }
      if (url.endsWith('/wallet')) return response(200, { gems: 7 });
      if (url.endsWith('/health')) return response(200, { db: false });
      if (url.endsWith('/state') && req.method === 'PUT') return response(200, { ver: 1 });
      return response(200, { data: null, ver: 0 });
    },
    document: { addEventListener(type, fn) { if (type === 'click') handlers.push(fn); }, createElement: () => ({}), head: { appendChild() {} } },
    CustomEvent: class { constructor(type, opt) { this.type = type; this.detail = opt.detail; } },
    setTimeout: () => 1, clearTimeout() {}, setInterval: () => 1, Date, Math, JSON, Promise, console,
    $: () => null, CL: () => 'en', esc: s => String(s), renderMe() {}, renderTab() {}, libOpen() {}, closeSheet() {},
    startApp() {}, au70After() {}, toast: s => messages.push(s), au: x => x, provName70: x => x, au70Loggedin: () => true, confirm: () => true
  };
  const ctx = vm.createContext(c), run = s => vm.runInContext(s, ctx);
  const core = read('source/src/app1_core.js');
  run(core.slice(0, core.indexOf('const $=')));
  run(read('source/src/app68_cloud.js'));
  if(process.env.MIRU_TEST_WALLET_SCALE==='1'){const x=read('source/src/app172_discall.js');run('(()=>{'+x.match(/const GX = \d+;/)[0]+x.slice(x.indexOf('  if (typeof walletDiff === "function")'),x.indexOf('  /* ③ 显示'))+'})();');}
  const login = read('source/src/app70_login.js');
  run(login.slice(login.indexOf('async function au70Done('), login.indexOf('/* after the sign-in page')));
  run(login.slice(login.indexOf('/* ---------- Me → account card ---------- */'), login.indexOf('/* ---------- suspended accounts ---------- */')));
  run('CL0.on=true');
  async function logout() {
    const e = { target: { closest: sel => sel === '[data-au70card]' ? { dataset: { au70card: 'out' } } : null }, preventDefault() {}, stopImmediatePropagation() {} };
    for (const fn of handlers) await fn(e);
    await flush();
  }
  return { c, run, storage, requests, events, messages, logout, setQuota: v => { quota = v; }, setBackupQuota: v => { backupQuota = v; }, setFailArchive: v => { failArchive = v; }, archived, get S() { return run('S'); } };
}

let passed = 0, failed = 0;
async function check(name, fn) { try { await fn(); passed++; console.log('PASS ' + name); } catch (e) { failed++; console.error('FAIL ' + name + ': ' + e.message); } }
(async () => {
  await check('logout isolates B and returning A retains unsynced private progress', async () => {
    const h = harness(req => req.auth === 'Bearer A-token' && req.method === 'PUT' ? Promise.reject(Error('fixture offline')) : null);
    await h.logout();
    assert(!h.S.threads.privateA, 'signed-out guest must not display A progress');
    await h.c.au70Done(account('B'), 'google'); await flush();
    const writes = h.requests.filter(r => r.method === 'PUT' && r.auth === 'Bearer B-token');
    assert(writes.length, 'new B account should still save its own progress');
    assert(!JSON.stringify(writes).includes('A-only'), 'B upload must exclude A conversations, memories, persona and characters');
    await h.c.au70Done(account('A', { restored: true, created: false }), 'google');
    assert.equal(h.S.threads.privateA.msgs[0].txt, 'A-only-fixture');
    assert(![...h.storage.values()].some(s => s.includes('A-token') && !s.includes('"cloud"')), 'backup must omit credentials');
  });
  await check('iOS quota fallback signs out durably and restores unsynced progress only to its owner', async () => {
    const h = harness();
    h.setBackupQuota(true);
    await h.logout();
    assert.equal(h.S.cloud.token, undefined);
    assert.equal(JSON.parse(h.storage.get('miru_v2')).cloud.token, undefined);
    assert(!h.S.threads.privateA);
    assert.equal(h.archived.size, 1);
    assert(![...h.archived.values()].join().includes('A-token'));
    h.setBackupQuota(false);
    await h.c.au70Done(account('B'), 'google');
    assert(!h.S.threads.privateA);
    await h.c.au70Done(account('A', { restored: true, created: false }), 'google');
    assert.equal(h.S.threads.privateA.msgs[0].txt, 'A-only-fixture');
  });
  await check('failure of both backup stores leaves the current login and progress intact', async () => {
    const h = harness();
    h.setBackupQuota(true);
    h.setFailArchive(true);
    await h.logout();
    assert.equal(h.S.cloud.token, 'A-token');
    assert(h.S.threads.privateA);
  });
  for (const status of [200, 503]) await check('existing B with ' + (status === 200 ? 'empty' : 'unreadable') + ' cloud stays isolated', async () => {
    const h = harness(req => req.url.endsWith('/state') && req.method === 'GET' ? response(status, { data: null, ver: 0 }) : null);
    await h.c.au70Done(account('B', { restored: true, created: false }), 'google');
    assert(!JSON.stringify(h.S).includes('A-only'), 'failed or empty restore must not leave A data active');
    assert(!h.messages.includes('welcomeBack'), 'empty or failed cloud read must not claim progress was restored');
    if (status === 503) { await h.c.cloudPush(true); assert.equal(h.requests.filter(r => r.method === 'PUT').length, 0, 'unread cloud must not be overwritten'); }
  });
  await check('anonymous new-account upgrade keeps legitimate guest progress', async () => {
    const seed = initial(); seed.cloud = {}; seed.threads.guestStory = seed.threads.privateA; delete seed.threads.privateA;
    const h = harness(null, seed);
    await h.c.au70Done(account('first-account'), 'google'); await flush();
    assert(h.S.threads.guestStory);
    assert(h.requests.some(r => r.method === 'PUT' && r.body.data.threads.guestStory));
  });
  await check('linked guest keeps its own progress and cloud base version', async () => {
    const seed = initial(); seed.cloud = { uid: 'guest', token: 'guest-token', provider: 'guest', known: 100, ver: 4 };
    const h = harness(null, seed);
    await h.c.au70Done(account('guest', { created: false, linked: true }), 'google'); await flush();
    assert(h.S.threads.privateA);
    assert.equal(h.requests.find(r => r.method === 'PUT').body.ver, 4);
  });
  await check('queued A spend captures A credentials and cannot change B balance', async () => {
    const h = harness();
    h.run('WQ=new Promise(r=>globalThis.releaseQueue=r);S.keys=90;walletDiff()');
    await h.c.au70Done(account('B'), 'google');
    h.c.releaseQueue(); await h.run('WQ');
    const spend = h.requests.find(r => r.body?.op === 'spend');
    assert.equal(spend?.auth, 'Bearer A-token'); assert.equal(spend.body.amount, 10);
    assert.equal(h.S.keys, 7); assert.equal(h.S.cloud.known, 7);
  });
  await check('late wallet response is discarded even after A to B to A', async () => {
    const gate = deferred(); let first = true;
    const h = harness(req => { if (req.url.endsWith('/wallet') && first) { first = false; return gate.promise; } });
    const pending = h.c.walletPull();
    await h.c.au70Done(account('B'), 'google');
    await h.c.au70Done(account('A', { restored: true, created: false }), 'google');
    gate.resolve(response(200, { gems: 999 })); await pending;
    assert.equal(h.S.keys, 7); assert.equal(h.S.cloud.known, 7);
  });
  await check('late A cloud pull cannot install A data under B', async () => {
    const gate = deferred();
    const h = harness(req => req.url.endsWith('/state') && req.method === 'GET' ? gate.promise : null);
    const pending = h.c.cloudPull();
    await h.c.au70Done(account('B'), 'google');
    gate.resolve(response(200, { data: { threads: { lateA: { cast: [], msgs: [] } } }, ver: 80 })); await pending;
    assert(!h.S.threads.lateA); assert.equal(h.S.cloud.uid, 'B'); assert.notEqual(h.S.cloud.ver, 80);
  });
  await check('late A save neither changes B version nor unlocks B in-flight save', async () => {
    const a = deferred(), b = deferred();
    const h = harness(req => req.method === 'PUT' ? (req.auth === 'Bearer A-token' ? a.promise : b.promise) : null);
    const pending = h.c.cloudPush(false);
    await h.c.au70Done(account('B'), 'google'); await flush();
    assert(h.requests.some(r => r.method === 'PUT' && r.auth === 'Bearer B-token'), 'B must not be blocked by old A save');
    a.resolve(response(200, { ver: 80 })); await pending;
    assert(h.run('!!CL0.busy'), 'old completion must not clear B save lock');
    assert.notEqual(h.S.cloud.ver, 80);
    b.resolve(response(200, { ver: 1 })); await flush();
    assert.equal(h.S.cloud.ver, 1);
  });
  await check('409 retains local base and stops subsequent automatic overwrites', async () => {
    const h = harness(req => req.method === 'PUT' ? response(409, { data: { threads: { remoteNew: { cast: [], msgs: [] } } }, ver: 5 }) : null);
    await h.c.cloudPush(false); await h.c.cloudPush(false); await h.c.cloudPush(true);
    assert.equal(h.requests.filter(r => r.method === 'PUT').length, 1);
    assert.equal(h.S.cloud.ver, 4); assert(h.S.threads.privateA); assert.equal(h.S.cloud.conflict.ver, 5);
    assert(h.c.acctCardHTML().includes('data-cloud-choice'), 'conflict must have a user recovery action');
  });
  await check('explicit remote choice preserves local backup before applying remote data', async () => {
    const remote = { lang: 'en', ob: true, threads: { remoteNew: { cast: [], msgs: [] } } };
    const h = harness(req => req.url.endsWith('/state') ? response(req.method === 'PUT' ? 409 : 200, { data: remote, ver: 5 }) : null);
    await h.c.cloudPush(false);
    await h.c.cloudResolve('remote');
    assert(h.S.threads.remoteNew); assert(!h.S.threads.privateA); assert.equal(h.S.cloud.ver, 5); assert(!h.S.cloud.conflict);
    const backups = [...h.storage.entries()].filter(([k]) => k !== 'miru_v2').map(([, v]) => v);
    assert(backups.some(s => s.includes('A-only-fixture')), 'replaced local copy must remain recoverable on device');
    assert(!backups.some(s => s.includes('A-token')), 'backup must contain no credentials');
    await h.c.cloudResolve('backup');
    assert(h.S.threads.privateA, 'saved local copy must be recoverable using the account UI action');
    assert.equal(h.S.cloud.conflict.ver, 5, 'recovered old copy must still require a conflict decision');
  });
  await check('explicit local choice uses confirmed remote base and still respects another conflict', async () => {
    let writes = 0;
    const h = harness(req => req.method === 'PUT' ? response(409, { data: { threads: {} }, ver: ++writes === 1 ? 5 : 6 }) : null);
    await h.c.cloudPush(false); await h.c.cloudResolve('local'); await h.c.cloudPush(false);
    const sent = h.requests.filter(r => r.method === 'PUT');
    assert.equal(sent.length, 2); assert.equal(sent[1].body.ver, 5); assert(!sent[1].body.force);
    assert.equal(h.S.cloud.ver, 4); assert.equal(h.S.cloud.conflict.ver, 6); assert(h.S.threads.privateA);
  });
  await check('new local changes during save stay dirty for a later save', async () => {
    const gate = deferred(), seed = initial(); seed.cloud.dirty = false;
    const h = harness(req => req.method === 'PUT' ? gate.promise : null, seed);
    const pending = h.c.cloudPush(false);
    h.run('S.threads.later={cast:[],msgs:[]};save()');
    gate.resolve(response(200, { ver: 5 })); await pending;
    assert.equal(h.S.cloud.dirty, true); assert(h.S.threads.later);
  });
  await check('storage failure aborts switching without discarding current private data', async () => {
    const h = harness(); h.setQuota(true);
    await assert.rejects(h.c.au70Done(account('B'), 'google'));
    assert.equal(h.S.cloud.uid, 'A'); assert(h.S.threads.privateA);
  });
  await check('cloud progress cannot replace an authoritative wallet balance', async () => {
    const seed = initial(); seed.cloud.dirty = false;
    const h = harness(req => req.url.endsWith('/state') ? response(200, { data: { keys: 999, threads: {} }, ver: 5 }) : null, seed);
    await h.c.cloudPull();
    assert.equal(h.S.keys, 100, 'cloud progress must not restore stale spendable diamonds');
    assert.equal(h.S.cloud.known, 100);
  });
  await check('older same-account pull cannot replace a newer completed pull', async () => {
    const old = deferred(), recent = deferred(), seed = initial(); seed.cloud.dirty = false; let reads = 0;
    const h = harness(req => req.url.endsWith('/state') ? (++reads === 1 ? old.promise : recent.promise) : null, seed);
    const first = h.c.cloudPull(), second = h.c.cloudPull();
    recent.resolve(response(200, { data: { threads: { newest: { cast: [], msgs: [] } } }, ver: 6 })); await second;
    old.resolve(response(200, { data: { threads: { obsolete: { cast: [], msgs: [] } } }, ver: 5 })); await first;
    assert(h.S.threads.newest); assert(!h.S.threads.obsolete); assert.equal(h.S.cloud.ver, 6);
  });
  await check('pull started during a save cannot roll back the completed local save', async () => {
    const write = deferred(), read = deferred();
    const h = harness(req => req.url.endsWith('/state') ? (req.method === 'PUT' ? write.promise : read.promise) : null);
    const saving = h.c.cloudPush(false), pulling = h.c.cloudPull();
    write.resolve(response(200, { ver: 5 })); await saving;
    read.resolve(response(200, { data: { threads: { obsolete: { cast: [], msgs: [] } } }, ver: 4 })); await pulling;
    assert(h.S.threads.privateA); assert.equal(h.S.cloud.ver, 5); assert(h.S.cloud.pullPending);
  });
  await check('edits made while choosing remote copy remain local and require another decision', async () => {
    const read = deferred();
    const h = harness(req => req.url.endsWith('/state') ? (req.method === 'PUT' ? response(409, { data: { threads: {} }, ver: 5 }) : read.promise) : null);
    await h.c.cloudPush(false); const resolving = h.c.cloudResolve('remote');
    h.run('S.threads.privateA.msgs.push({txt:"newer-local-edit"});save()');
    read.resolve(response(200, { data: { threads: {} }, ver: 5 })); await resolving;
    assert.equal(h.S.threads.privateA?.msgs.at(-1).txt, 'newer-local-edit'); assert(h.S.cloud.conflict);
  });
  await check('account switch closes old voice call before preserving its final memory', async () => {
    const h = harness();
    h.c.call = { active: true };
    h.c.endCall = () => { h.S.threads.privateA.mem.push({ t: 'final-A-call-memory' }); h.c.call = null; };
    await h.c.au70Done(account('B'), 'google');
    assert.equal(h.c.call, null, 'A microphone/socket must not remain active under B');
    assert(!JSON.stringify(h.S).includes('final-A-call-memory'));
    await h.c.au70Done(account('A', { restored: true, created: false }), 'google');
    assert.equal(h.S.threads.privateA.mem.at(-1).t, 'final-A-call-memory');
  });
  console.log(`${passed} passed, ${failed} failed; real network/database calls: 0`);
  if (failed) process.exitCode = 1;
})().catch(e => { console.error(e); process.exitCode = 1; });
