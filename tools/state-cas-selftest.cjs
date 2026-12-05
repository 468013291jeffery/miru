// Exercise the real handler SQL against isolated in-memory PostgreSQL (PGlite).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { PGlite } = require('@electric-sql/pglite');
let passed = 0, failed = 0;
async function check(name, fn) { try { await fn(); passed++; console.log('PASS ' + name); } catch (e) { failed++; console.error('FAIL ' + name + ': ' + e.message); } }
(async () => {
  const db = new PGlite();
  const sql = async (q, a = []) => (await db.query(q, a)).rows;
  try {
    await sql('CREATE TABLE states(user_id text PRIMARY KEY,data jsonb,ver integer DEFAULT 0,updated_at timestamptz DEFAULT now())');
    const L = { wrap: f => f, cors: () => true, needActive: async req => ({ uid: req.fixtureUid }), db: async () => sql,
      jsonBody: req => req.body, config: async () => ({ state_max_kb: 900 }),
      send: (res, code, body) => Object.assign(res, { code, body }), bad: (res, error, code = 400) => Object.assign(res, { code, body: { error } }) };
    const ctx = { module: { exports: {} }, require: name => { assert.equal(name, './_lib'); return L; }, JSON, Number, Math, Date };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../api/state.js'), 'utf8'), ctx);
    const call = async (uid, body, method = 'PUT') => { const res = {}; await ctx.module.exports({ method, fixtureUid: uid, body, query: {} }, res); return res; };
    await check('same-base concurrent updates have exactly one winner', async () => {
      await sql('INSERT INTO states(user_id,data,ver) VALUES($1,$2,4)', ['existing', '{"old":true}']);
      const results = await Promise.all([call('existing', { ver: 4, data: { from: 'one' } }), call('existing', { ver: 4, data: { from: 'two' } })]);
      assert.deepEqual(results.map(r => r.code).sort(), [200, 409]);
      const [row] = await sql("SELECT data,ver FROM states WHERE user_id='existing'");
      assert.equal(row.ver, 5); assert.deepEqual(results.find(r => r.code === 409).body.data, row.data);
    });
    await check('concurrent first saves cannot overwrite the winning initial insert', async () => {
      const results = await Promise.all([call('first', { ver: 0, data: { from: 'one' } }), call('first', { ver: 0, data: { from: 'two' } })]);
      assert.deepEqual(results.map(r => r.code).sort(), [200, 409]);
      const [row] = await sql("SELECT ver FROM states WHERE user_id='first'"); assert.equal(row.ver, 1);
    });
    await check('stale force cannot bypass compare-and-set; confirmed latest base can save', async () => {
      await call('explicit', { ver: 0, data: { from: 'remote' } });
      const stale = await call('explicit', { ver: 0, force: true, data: { from: 'local' } });
      assert.equal(stale.code, 409); assert.equal(stale.body.data.from, 'remote');
      const selected = await call('explicit', { ver: stale.body.ver, data: { from: 'local' } });
      assert.equal(selected.code, 200); assert.equal(selected.body.ver, 2);
    });
    await check('future or missing nonzero base cannot fabricate a matching server copy', async () => {
      await call('future', { ver: 0, data: { original: true } });
      assert.equal((await call('future', { ver: 100, data: { bad: true } })).code, 409);
      assert.equal((await call('absent', { ver: 9, data: { bad: true } })).code, 409);
      assert.equal((await sql("SELECT * FROM states WHERE user_id='absent'")).length, 0);
    });
    await check('invalid base versions are rejected without changing stored data', async () => {
      await call('invalid', { ver: 0, data: { original: true } });
      for (const ver of [-1, 1.5, 'nonsense', null, true]) assert.equal((await call('invalid', { ver, data: { bad: true } })).code, 400, 'invalid base ' + ver);
      assert.equal((await sql("SELECT ver FROM states WHERE user_id='invalid'"))[0].ver, 1);
    });
    await check('GET, account isolation and payload size limit remain intact', async () => {
      assert.equal((await call('empty', null, 'GET')).body.data, null);
      await call('read', { data: { own: true } });
      const r = await call('read', null, 'GET'); assert.equal(r.code, 200); assert.equal(r.body.data.own, true); assert.equal(r.body.ver, 1);
      assert.equal((await call('other', null, 'GET')).body.data, null);
      assert.equal((await call('read', { ver: 1, data: { big: 'x'.repeat(901 * 1024) } })).code, 413);
      assert.equal((await sql("SELECT ver FROM states WHERE user_id='read'"))[0].ver, 1);
    });
  } finally { await db.close(); }
  console.log(`${passed} passed, ${failed} failed; database: isolated in-memory PGlite; production writes: 0`);
  if (failed) process.exitCode = 1;
})().catch(e => { console.error(e); process.exitCode = 1; });
