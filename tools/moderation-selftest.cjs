/* Isolated real-handler/SQL checks. No network, production data or real email. */
const assert = require('node:assert/strict');
const { PGlite } = require('@electric-sql/pglite');
const L = require('../api/_lib');

(async () => {
  const db = new PGlite();
  const sql = async (q, a = []) => (await db.query(q, a)).rows;
  try {
    for (const q of L.SCHEMA) await sql(q);
    await sql("INSERT INTO users(id,email,name) VALUES ('reader','reader@example.invalid','Reader'),('author','author@example.invalid','Author')");
    await sql("INSERT INTO works(id,author,author_name,title,status,pack) VALUES ('w_one','author','Shared name','One','live',$1::jsonb),('w_two','author','Shared name','Two','live','{}'),('w_other','other-author','Shared name','Other','live','{}')", [JSON.stringify({world:{id:'local-one',authorId:'forged',authorName:'forged'}})]);
    let user = 'reader';
    L.wrap = f => f; L.cors = () => true; L.db = async () => sql;
    L.needActive = async () => ({uid:user}); L.who = () => ({uid:user});
    L.config = async () => ({report_threshold:5}); L.adultRegionOk = () => true;
    L.jsonBody = r => r.body || {};
    const handler = require('../api/works');
    async function call(body, query = {}, method = 'POST') {
      const res = {setHeader(){},status(n){this.code=n;return this},json(j){this.body=j}};
      await handler({method,body,query,headers:{}},res);
      return {code:res.code,...res.body};
    }
    const feed = await call(null, {}, 'GET');
    assert.equal(feed.works.find(w => w.id === 'w_one').author_id, 'author', 'feed must identify authors by stable ID');
    const detail = await call(null,{id:'w_one'},'GET');
    assert.equal(detail.pack.world.authorId,'author','pack author must come from the server, not uploaded JSON');
    assert.equal(detail.pack.world.authorName,'Shared name');
    assert.equal((await call({op:'block',id:'w_one'})).code,200);
    assert.equal((await sql("SELECT * FROM reports WHERE target_kind='user' AND target_id='author'")).length,1,'block creates a case for the developer');
    assert.equal((await sql('SELECT * FROM moderation_notifications')).length,1,'block creates a durable developer notification');
    await call({op:'block',id:'w_two'});
    assert.equal((await sql('SELECT * FROM moderation_notifications')).length,1,'repeated block is idempotent');
    assert.deepEqual((await call(null,{},'GET')).works.map(w=>w.id),['w_other'],'all blocked author stories hidden, same display name remains');
    assert.equal((await call(null,{id:'w_one'},'GET')).code,404,'direct link to blocked work is hidden');
    await call({op:'report',kind:'message',id:'test-thread',reason:'test only',snap:'private test text'});
    const cases = await sql('SELECT * FROM reports ORDER BY id');
    assert.equal(cases.length,2);
    assert.equal((await sql('SELECT * FROM moderation_notifications')).length,2);
    const M = require('../api/_moderation');
    let emails = [], allow = false;
    const mail = async (...args) => {emails.push(args);return allow;};
    await M.deliverPending(sql,{sendMail:mail});
    assert.equal(emails.length,2);
    assert.equal(emails.some(e=>e.join(' ').includes('private test text')),false,'email does not copy private report contents');
    assert.equal((await sql('SELECT * FROM moderation_notifications WHERE sent_at IS NULL AND attempts=1')).length,2,'failed mail remains pending with retry');
    await M.deliverPending(sql,{sendMail:mail});
    assert.equal(emails.length,2,'retry respects its next-attempt time');
    await sql("UPDATE moderation_notifications SET next_attempt_at=now()-interval '1 second'");
    allow = true;
    await M.deliverPending(sql,{sendMail:mail});
    assert.equal((await sql('SELECT * FROM moderation_notifications WHERE sent_at IS NOT NULL')).length,2,'successful delivery recorded');
    const before=emails.length; await M.deliverPending(sql,{sendMail:mail});
    assert.equal(emails.length,before,'already sent notifications are not resent');
    console.log('moderation: PASS (stable authors, block/report outbox, feed/detail filtering, mail retry and privacy)');
  } finally {await db.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
