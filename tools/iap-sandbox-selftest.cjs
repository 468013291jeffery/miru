// Signed, generated test certificates plus the real handler/wallet SQL; no Apple or production calls.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');
const { PGlite } = require('@electric-sql/pglite');
const W = require('../api/_wallet');
const I = require('../api/_iap');
const encoded = obj => Buffer.from(JSON.stringify(obj)).toString('base64url');
let passed = 0, failed = 0;
async function check(name, fn) { try { await fn(); passed++; console.log('PASS ' + name); } catch (e) { failed++; console.error('FAIL ' + name + ': ' + e.message); } }
(async () => {
  const generated = spawnSync(process.env.IAP_TEST_PYTHON || 'python3', [path.join(__dirname, 'fixtures/gen-iap-fixture.py')], { encoding: 'utf8' });
  if (generated.status !== 0) throw Error(generated.stderr || String(generated.error));
  const fixture = JSON.parse(generated.stdout), root = Buffer.from(fixture.rootDerB64, 'base64');
  const options = { roots: [new crypto.X509Certificate(root).fingerprint256], rootCertificates: [root], enableOnlineChecks: false };
  function signed(payload) {
    const header = { alg: 'ES256', x5c: [fixture.leafDerB64, fixture.intermediateDerB64, fixture.rootDerB64] };
    const input = encoded(header) + '.' + encoded(payload);
    const sig = crypto.sign('sha256', Buffer.from(input), { key: crypto.createPrivateKey(fixture.leafKeyPem), dsaEncoding: 'ieee-p1363' });
    return input + '.' + sig.toString('base64url');
  }
  const savedAllowlist = process.env.IAP_SANDBOX_USER_IDS;
  const db = new PGlite(), sql = async (q, args = []) => (await db.query(q, args)).rows;
  try {
    for (const q of [
      'CREATE TABLE wallet(user_id text PRIMARY KEY,gems integer NOT NULL DEFAULT 0,updated_at timestamptz DEFAULT now())',
      'CREATE TABLE ledger(id bigserial PRIMARY KEY,user_id text,delta integer,reason text,key text UNIQUE,balance integer,at timestamptz DEFAULT now())',
      'CREATE TABLE orders(id text PRIMARY KEY,user_id text,sku text,platform text,gems integer,price_cents integer,currency text,status text,test boolean,receipt text,at timestamptz DEFAULT now())',
      'CREATE TABLE usage(user_id text,day date,kind text,n integer DEFAULT 0,PRIMARY KEY(user_id,day,kind))'
    ]) await sql(q);
    // A rollout must retain ambiguous historical test labels and every existing balance.
    await sql("INSERT INTO wallet(user_id,gems) VALUES('pre-migration',42)");
    await sql("INSERT INTO orders(id,user_id,sku,platform,gems,status,test,receipt) VALUES('old-test','pre-migration','gems_5','ios',5,'paid',true,'iap:old-fixture')");
    for (const q of W.SCHEMA) await sql(q);
    const cfg = { first_purchase_double: true, skus: { gems_5: { gems: 5, usd: 99, apple: 'com.miru.plus.app.gems_5' } } };
    const L = { wrap: f => f, cors: () => true, needActive: async req => ({ uid: req.fixtureUid }), db: async () => sql, config: async () => cfg,
      jsonBody: req => req.body || {}, send: (res, code, body) => Object.assign(res, { code, body }), bad: (res, error, code = 400) => Object.assign(res, { code, body: { error } }) };
    const ctx = { module: { exports: {} }, process, String, Number, Object, Date, Math, console,
      require: name => {
        if (name === './_lib') return L;
        if (name === './_wallet') return W;
        if (name === './_iap') return { verifyTransaction: jws => I.verifyTransaction(jws, options) };
        if (name === './_board') return {};
        throw Error('Unexpected dependency ' + name);
      } };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../api/wallet.js'), 'utf8'), ctx);
    async function call(uid, body, method = 'POST') { const res = {}; await ctx.module.exports({ method, body, headers: {}, query: {}, fixtureUid: uid }, res); return { code: res.code, ...res.body }; }
    const balance = async uid => (await sql('SELECT gems FROM wallet WHERE user_id=$1', [uid]))[0]?.gems || 0;
    let nextId = 800000;
    async function transaction(uid, environment = 'Sandbox', extra = {}) {
      const token = (await call(uid, null, 'GET')).iap.appAccountToken;
      return signed({ transactionId: String(++nextId), originalTransactionId: String(nextId), bundleId: 'com.miru.plus.app',
        productId: 'com.miru.plus.app.gems_5', type: 'Consumable', quantity: 1, purchaseDate: Date.now(), signedDate: Date.now(), environment, appAccountToken: token, ...extra });
    }
    async function noCredit(uid) {
      assert.equal(await balance(uid), 0);
      assert.equal((await sql('SELECT * FROM ledger WHERE user_id=$1', [uid])).length, 0);
      assert.equal((await sql('SELECT * FROM orders WHERE user_id=$1', [uid])).length, 0);
    }
    await check('missing server allowlist denies signed Sandbox without credit', async () => {
      delete process.env.IAP_SANDBOX_USER_IDS;
      const uid = 'ordinary-default', r = await call(uid, { op: 'iap', jws: await transaction(uid) });
      assert.equal(r.code, 403); assert.equal(r.action, 'use_dedicated_test_account'); await noCredit(uid);
    });
    await check('dedicated review and test accounts can buy, spend and replay once', async () => {
      process.env.IAP_SANDBOX_USER_IDS = ' review-user,\n test-user ';
      for (const uid of ['review-user', 'test-user']) {
        const jws = await transaction(uid), bought = await call(uid, { op: 'iap', jws });
        assert.equal(bought.code, 200); assert.equal(bought.gems, 1000); assert.equal(bought.test, true); assert.equal(bought.environment, 'Sandbox');
        assert.equal((await call(uid, { op: 'spend', amount: 3, key: 'sandbox-spend' })).gems, 700);
        const replay = await call(uid, { op: 'iap', jws }); assert.equal(replay.code, 200); assert.equal(replay.dup, true); assert.equal(replay.gems, 700);
        const orders = await sql('SELECT test,environment FROM orders WHERE user_id=$1', [uid]);
        assert.equal(orders.length, 1); assert.equal(orders[0].test, true); assert.equal(orders[0].environment, 'Sandbox');
      }
    });
    await check('allowlist uses exact account IDs and never substring or wildcard matches', async () => {
      process.env.IAP_SANDBOX_USER_IDS = 'review-user,*';
      for (const uid of ['review-user-extra', 'review', 'REVIEW-user', 'ordinary-wildcard']) {
        assert.equal((await call(uid, { op: 'iap', jws: await transaction(uid) })).code, 403, uid); await noCredit(uid);
      }
    });
    await check('ordinary Production purchases remain available without Sandbox permission', async () => {
      delete process.env.IAP_SANDBOX_USER_IDS;
      const uid = 'production-user', jws = await transaction(uid, 'Production');
      const r = await call(uid, { op: 'iap', jws, environment: 'Sandbox', test: true });
      assert.equal(r.code, 200); assert.equal(r.gems, 1000); assert.equal(r.environment, 'Production'); assert.equal(r.test, false);
      const order = (await sql('SELECT test,environment FROM orders WHERE user_id=$1', [uid]))[0];
      assert.equal(order.test, false); assert.equal(order.environment, 'Production');
    });
    await check('client environment or user fields cannot bypass signed Sandbox policy', async () => {
      process.env.IAP_SANDBOX_USER_IDS = 'review-user';
      const uid = 'spoofed-body';
      const r = await call(uid, { op: 'iap', jws: await transaction(uid), environment: 'Production', test: false, user_id: 'review-user', uid: 'review-user' });
      assert.equal(r.code, 403); await noCredit(uid);
    });
    await check('editing signed environment to Production fails verification before credit', async () => {
      delete process.env.IAP_SANDBOX_USER_IDS;
      const uid = 'tampered-environment', parts = (await transaction(uid)).split('.');
      parts[1] = encoded({ ...JSON.parse(Buffer.from(parts[1], 'base64url')), environment: 'Production' });
      assert.equal((await call(uid, { op: 'iap', jws: parts.join('.') })).code, 400); await noCredit(uid);
    });
    await check('allowlisting cannot bypass signed account-token ownership', async () => {
      process.env.IAP_SANDBOX_USER_IDS = 'receipt-owner,receipt-thief';
      const jws = await transaction('receipt-owner');
      assert.equal((await call('receipt-thief', { op: 'iap', jws })).code, 400); await noCredit('receipt-thief');
    });
    await check('removing test permission denies replays without changing credited assets', async () => {
      process.env.IAP_SANDBOX_USER_IDS = 'removed-review';
      const uid = 'removed-review', jws = await transaction(uid);
      assert.equal((await call(uid, { op: 'iap', jws })).code, 200);
      delete process.env.IAP_SANDBOX_USER_IDS;
      assert.equal((await call(uid, { op: 'iap', jws })).code, 403);
      assert.equal(await balance(uid), 1000);
      assert.equal((await sql('SELECT * FROM orders WHERE user_id=$1', [uid])).length, 1);
      assert.equal((await sql('SELECT * FROM ledger WHERE user_id=$1', [uid])).length, 1);
    });
    await check('internal iOS purchase helper also rejects unauthorized Sandbox credit', async () => {
      delete process.env.IAP_SANDBOX_USER_IDS;
      const uid = 'direct-sandbox', r = await W.purchase(sql, uid, { sku: 'gems_5', gems: 5 }, cfg,
        { key: 'iap:direct-fixture', reason: 'iap', platform: 'ios', environment: 'Sandbox', test: true });
      assert.equal(r.code, 403); await noCredit(uid);
    });
    await check('rollout preserves historical balances and flags ambiguous labels for audit', async () => {
      assert.equal(await balance('pre-migration'), 42);
      const old = (await sql("SELECT test,environment FROM orders WHERE id='old-test'"))[0];
      assert.equal(old.test, true); assert.equal(old.environment, 'Production');
      assert.equal((await sql("SELECT * FROM orders WHERE test=true AND environment='Production'")).length, 1);
    });
  } finally {
    if (savedAllowlist === undefined) delete process.env.IAP_SANDBOX_USER_IDS; else process.env.IAP_SANDBOX_USER_IDS = savedAllowlist;
    await db.close();
  }
  console.log(`${passed} passed, ${failed} failed; signed fixture transactions, isolated PGlite; production/Apple calls: 0`);
  if (failed) process.exitCode = 1;
})().catch(e => { console.error(e); process.exitCode = 1; });
