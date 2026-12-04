// Run the actual OVH/VPS adapter; isolate all database, mail and provider work in the child.
const assert=require('node:assert/strict'),crypto=require('node:crypto'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),net=require('node:net'),{spawn}=require('node:child_process');
const repo=path.resolve(__dirname,'..');
const preload=String.raw`
const fs=require('node:fs'),path=require('node:path'),repo=process.env.MIRU_TEST_REPO;
const trace=x=>fs.appendFileSync(process.env.MIRU_TEST_TRACE,JSON.stringify(x)+'\n');
const {PGlite}=require(require.resolve('@electric-sql/pglite',{paths:[repo]})),db=new PGlite();
const np=require.resolve('@neondatabase/serverless',{paths:[repo]});require(np);require.cache[np].exports={neon:()=>async(q,p=[])=>{await ready;return (await db.query(q,p)).rows}};
const L=require(path.join(repo,'api/_lib'));L.sendMail=async()=>{trace({kind:'mail'});return true};
const ready=(async()=>{for(const q of L.SCHEMA)await db.query(q);await db.query("INSERT INTO users(id,status)VALUES('vps-user','active')");const r=await db.query("INSERT INTO reports(user_id,target_kind,target_id,reason)VALUES('vps-user','work','fixture','fixture') RETURNING id");await db.query('INSERT INTO moderation_notifications(report_id)VALUES($1)',[r.rows[0].id]);})().catch(e=>{console.error('fixture schema initialization failed: '+e.message);process.exit(1)});
const originalFetch=global.fetch;global.fetch=async(input,init={})=>{const u=new URL(typeof input==='string'?input:input.url);if(u.pathname==='/api/auth'){return originalFetch('http://127.0.0.1:'+process.env.PORT+u.pathname+u.search,init)}trace({kind:'model',providerAuth:new Headers(init.headers).get('Authorization')==='Bearer fixture-model-key'});if(u.host==='speech.fixture')return new Response(Buffer.alloc(4096),{headers:{'Content-Type':'audio/mpeg'}});return new Response('data: {"choices":[{"delta":{"content":"VPS fixture"},"finish_reason":"stop"}]}\n\ndata: [DONE]\n\n',{headers:{'Content-Type':'text/event-stream'}})};
`;
(async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'miru-vps-ai-')),traceFile=path.join(dir,'trace.jsonl'),preloadFile=path.join(dir,'preload.cjs');fs.writeFileSync(preloadFile,preload);fs.writeFileSync(traceFile,'');
 const socket=net.createServer();await new Promise(r=>socket.listen(0,'127.0.0.1',r));const port=socket.address().port;await new Promise(r=>socket.close(r));
 const child=spawn(process.execPath,['--require',preloadFile,'deploy/server.cjs'],{cwd:repo,env:{PATH:process.env.PATH,PORT:String(port),AUTH_SECRET:'fixture-vps-auth-key',DATABASE_URL:'postgresql://fixture@localhost/vps_test',MIRU_SKIP_SCHEMA:'1',LONGCAT_API_KEY:'fixture-model-key',LLM_ORDER:'longcat',TTS_URL:'https://speech.fixture',MIRU_TEST_REPO:repo,MIRU_TEST_TRACE:traceFile},stdio:['ignore','pipe','pipe']});let output='';child.stdout.on('data',b=>output+=b);child.stderr.on('data',b=>output+=b);const exited=new Promise(resolve=>child.once('exit',(code,signal)=>resolve({code,signal})));
 const base='http://127.0.0.1:'+port,records=()=>fs.readFileSync(traceFile,'utf8').trim().split('\n').filter(Boolean).map(s=>JSON.parse(s));
 try{
  for(let n=0;n<80;n++){if(child.exitCode!==null)throw Error('VPS child exited: '+output);try{const r=await fetch(base+'/healthz');if(r.ok)break}catch(_){}await new Promise(r=>setTimeout(r,50))}
  const health=await fetch(base+'/healthz').then(r=>r.json());assert.equal(health.authConfigured,true);assert(!JSON.stringify(health).includes('fixture-vps-auth-key'));
  let r=await fetch(base+'/api/longcat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:[{role:'user',content:'fixture'}],stream:true})});assert.equal(r.status,401);assert.equal(records().filter(x=>x.kind==='model').length,0);
  r=await fetch(base+'/api/tts?t=fixture');assert.equal(r.status,401);assert.equal(records().filter(x=>x.kind==='model').length,0);
  const body=Buffer.from(JSON.stringify({uid:'vps-user',role:'user',tv:0,exp:Date.now()+60000})).toString('base64url'),token=body+'.'+crypto.createHmac('sha256','fixture-vps-auth-key').update(body).digest('base64url');
  r=await fetch(base+'/api/longcat',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({messages:[{role:'user',content:'fixture'}],stream:true})});assert.equal(r.status,200);assert.match(await r.text(),/VPS fixture/);
  r=await fetch(base+'/api/tts?t=fixture',{headers:{Authorization:'Bearer '+token}});assert.equal(r.status,200);assert.equal((await r.arrayBuffer()).byteLength,4096);assert.match(r.headers.get('cache-control'),/private.*no-store/);
  const calls=records().filter(x=>x.kind==='model');assert.equal(calls.length,2);assert.equal(calls[0].providerAuth,true);
  for(let n=0;n<40&&!records().some(x=>x.kind==='mail');n++)await new Promise(r=>setTimeout(r,50));assert.equal(records().filter(x=>x.kind==='mail').length,1);
  assert(!output.includes(token));assert(!output.includes('fixture-vps-auth-key'));console.log('PASS actual VPS adapter: anonymous AI denied, active streamed chat/audio preserved, boolean auth readiness, startup moderation delivery isolated');
 }finally{child.kill('SIGTERM');await Promise.race([exited,new Promise(resolve=>setTimeout(()=>{child.kill('SIGKILL');resolve()},5000))]);fs.rmSync(dir,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exitCode=1});
