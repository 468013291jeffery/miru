// Real API handlers, an in-memory Postgres database and fake external model HTTP only.
const assert=require('node:assert/strict'),crypto=require('node:crypto'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {PGlite}=require('@electric-sql/pglite');
const fixtureToken=(payload,key)=>{const b=Buffer.from(JSON.stringify(payload)).toString('base64url');return b+'.'+crypto.createHmac('sha256',key).update(b).digest('base64url')};
const response=()=>({code:200,headers:{},chunks:[],setHeader(k,v){this.headers[k.toLowerCase()]=v},status(n){this.code=n;return this},writeHead(n,h){this.code=n;for(const [k,v]of Object.entries(h))this.setHeader(k,v);this.headersSent=true},write(b){this.chunks.push(b)},json(b){this.body=b;return this},send(b){this.body=b;return this},end(){}});
(async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'miru-ai-auth-'));
 Object.assign(process.env,{AUTH_SECRET:'fixture-independent-auth-key',DATABASE_URL:'postgresql://fixture@localhost/ai_auth',MIRU_VOICE_DIR:dir,LONGCAT_API_KEY:'fixture-model-key',LLM_ORDER:'longcat',TTS_URL:'https://speech.fixture',DOUBAO_RELAY_URL:'https://relay.fixture',DOUBAO_RELAY_SECRET:'fixture-relay-key',MIRU_AUTH_ORIGIN:'https://miru.plus'});
 for(const k of ['DEEPSEEK_API_KEY','SCNET_API_KEY','GLM_API_KEY','DASHSCOPE_API_KEY','DASHSCOPE_INTL_API_KEY','QWEN_API_KEY','INWORLD_API_KEY'])delete process.env[k];
 const db=new PGlite(),sql=async(q,p=[])=>(await db.query(q,p)).rows;
 const neonPath=require.resolve('@neondatabase/serverless'),originalNeon=require(neonPath);
 require.cache[neonPath].exports={...originalNeon,neon:()=>sql};
 const L=require('../api/_lib');try{await L.db()}finally{require.cache[neonPath].exports=originalNeon}
 const auth=require('../api/auth'),tts=require('../api/tts');
 const edge=await import('data:text/javascript;base64,'+fs.readFileSync(path.join(__dirname,'../api/longcat.js')).toString('base64'));
 const originalFetch=global.fetch;let network=[],introspection='normal',passed=0,failed=0;
 const req=(token,query={},body,method=body===undefined?'GET':'POST')=>({method,query,body,headers:{...(token?{authorization:'Bearer '+token}:{}),host:'miru.plus',origin:'https://miru.plus'}});
 const nodeCall=async(fn,token,query,body,method)=>{const res=response();await fn(req(token,query,body,method),res);return res};
 const event='data: '+JSON.stringify({choices:[{delta:{content:'Fixture response'},finish_reason:'stop'}]})+'\n\ndata: [DONE]\n\n';
 global.fetch=async(input,init={})=>{
  const url=new URL(typeof input==='string'?input:input.url);network.push({url:url.href,init});
  if(url.pathname==='/api/auth'){
   if(introspection==='offline')throw new Error('fixture network unavailable');
   if(introspection==='malformed')return new Response('{}',{status:200});
   if(introspection==='redirect')return new Response(null,{status:302,headers:{location:'https://attacker.fixture/steal'}});
   const h=new Headers(init.headers),res=response();await auth({method:'GET',query:Object.fromEntries(url.searchParams),headers:Object.fromEntries(h)},res);
   return new Response(JSON.stringify(res.body),{status:res.code,headers:{'Content-Type':'application/json'}});
  }
  if(url.host==='speech.fixture')return new Response(Buffer.alloc(4096,1),{headers:{'Content-Type':'audio/mpeg'}});
  if(url.host==='media.fixture')return new Response(Buffer.from('fixture-image'),{headers:{'Content-Type':'image/png'}});
  if(url.pathname.endsWith('/multimodal-generation/generation'))return new Response(JSON.stringify({output:{image:'https://media.fixture/image.png'}}));
  if(url.pathname.endsWith('/image2image/image-synthesis'))return new Response(JSON.stringify({output:{task_id:'fixture-image-task'}}));
  if(url.pathname==='/api/v1/tasks/fixture-image-task')return new Response(JSON.stringify({output:{task_status:'SUCCEEDED',image:'https://media.fixture/image.png'}}));
  if(url.pathname.endsWith('/ent/v2/img2video'))return new Response(JSON.stringify({task_id:'fixture-video-task'}));
  if(url.pathname.endsWith('/ent/v2/tasks/fixture-video-task/creations'))return new Response(JSON.stringify({state:'success',creations:[{url:'https://media.fixture/video.mp4'}]}));
  if(url.pathname.endsWith('/models'))return new Response(JSON.stringify({data:[{id:'scnet-max'}]}));
  return new Response(event,{headers:{'Content-Type':'text/event-stream'}});
 };
 const chat=async(token,body={messages:[{role:'user',content:'hello'}],stream:true},url='https://miru.plus/api/longcat')=>{
  const r=await edge.default(new Request(url,{method:'POST',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(body)}));
  return {code:r.status,body:await r.text(),headers:r.headers};
 };
 const modelCalls=()=>network.filter(x=>!new URL(x.url).pathname.startsWith('/api/auth'));
 async function check(name,run){network=[];introspection='normal';try{await run();passed++;console.log('PASS '+name)}catch(e){failed++;console.error('FAIL '+name+': '+e.stack)}}
 try{
  for(const [id,status,tv]of [['active','active',0],['banned','banned',0],['revoked','active',1],['deleted','deleted',0],['pending','deletion_pending',0]])await sql('INSERT INTO users(id,status,tv)VALUES($1,$2,$3)',[id,status,tv]);
  const valid=L.tokenFor('active'),tokens=[['missing','',401],['bogus','bogus',401],['expired',fixtureToken({uid:'active',exp:Date.now()-1000},process.env.AUTH_SECRET),401],['banned',L.tokenFor('banned'),403],['revoked',L.tokenFor('revoked'),401],['deleted',L.tokenFor('deleted'),401],['pending',L.tokenFor('pending'),409],['unknown',L.tokenFor('unknown'),401]];
  for(const [id,role,status,tv]of [['config-admin','admin','active',0],['writer-admin','writer','active',0],['analyst-admin','analyst','active',0],['revoked-admin','admin','active',1],['disabled-admin','admin','disabled',0]])await sql('INSERT INTO admins(id,role,status,tv)VALUES($1,$2,$3,$4)',[id,role,status,tv]);
  for(const [id,role,want]of [['config-admin','analyst',200],['writer-admin','owner',200],['analyst-admin','owner',403],['revoked-admin','owner',401],['disabled-admin','owner',401]])await check('AI permission uses stored role/status/version for '+id,async()=>{const token=L.adminToken({id,role,tv:0});assert.equal((await chat(token)).code,want);assert.equal((await nodeCall(tts,token,{t:'hello'})).code,want);assert.equal(modelCalls().length,want===200?2:0)});
  for(const [label,token,status]of tokens){
   await check('Longcat rejects '+label+' account before model network',async()=>{const r=await chat(token);assert.equal(r.code,status);assert.equal(modelCalls().length,0)});
   await check('TTS rejects '+label+' account before synthesis',async()=>{const r=await nodeCall(tts,token,{t:'hello',v:'m1'});assert.equal(r.code,status);assert.equal(modelCalls().length,0)});
  }
  for(const [label,query,body]of [['omni',{}, {omni:{msgs:[{role:'user',text:'hello'}]}}],['image',{}, {img:{prompt:'fixture'}}],['video',{}, {vid:{image:'fixture'}}],['clone save',{}, {clone:{audio:'fixture'}}],['clone delete',{}, {cloneDel:'u00000000000000000000'}],['image polling',{imgtask:'fixture'}],['video polling',{vid:'fixture'}],['voice probe',{ping:'qwen'}],['provider probe',{ping:'inworld'}],['realtime ticket',{doubao:'1'}]]){
   await check('TTS '+label+' requires an active account',async()=>{const r=await nodeCall(tts,'',query,body);assert.equal(r.code,401);assert.equal(modelCalls().length,0)});
  }
  for(const body of [{probe:true},{probe:true,embed:true},{probe:true,qwen:true},{omni:{msgs:[]}}])await check('Longcat '+JSON.stringify(body)+' requires authentication',async()=>{assert.equal((await chat('',body)).code,401);assert.equal(modelCalls().length,0)});
  await check('Longcat permits an active user and preserves the streaming response',async()=>{const r=await chat(valid);assert.equal(r.code,200);assert.match(r.body,/Fixture response/);assert.equal(modelCalls().length,1);assert.equal(new Headers(modelCalls()[0].init.headers).get('Authorization'),'Bearer fixture-model-key')});
  await check('Longcat preserves the non-streaming OpenAI response for an active user',async()=>{const r=await chat(valid,{messages:[{role:'user',content:'hello'}]});assert.equal(r.code,200);assert.equal(JSON.parse(r.body).choices[0].message.content,'Fixture response')});
  await check('authentication runs before automatic SCNet model discovery',async()=>{process.env.SCNET_API_KEY='fixture-discovery-key';try{assert.equal((await chat('bogus')).code,401);assert.equal(modelCalls().length,0)}finally{delete process.env.SCNET_API_KEY}});
  await check('TTS permits an active user and returns audio',async()=>{const r=await nodeCall(tts,valid,{t:'hello',v:'m1'});assert.equal(r.code,200);assert.equal(r.body.length,4096);assert.equal(modelCalls().length,1);assert.doesNotMatch(r.headers['cache-control'],/public/)});
  await check('auth session response is small and uses the same status checks',async()=>{const r=await nodeCall(auth,valid,{session:'1'});assert.equal(r.code,200);assert.deepEqual(r.body,{ok:true});assert.equal((await nodeCall(auth,L.tokenFor('banned'),{session:'1'})).code,403)});
  await check('Longcat forwards credentials only to the configured auth origin',async()=>{const r=await chat(valid,undefined,'https://attacker.fixture/api/longcat');assert.equal(r.code,200);const a=network.find(x=>new URL(x.url).pathname==='/api/auth');assert.equal(new URL(a.url).origin,'https://miru.plus');assert.equal(new Headers(a.init.headers).get('Authorization'),'Bearer '+valid);assert.equal(a.init.redirect,'error')});
  for(const mode of ['offline','malformed','redirect'])await check('Longcat fails closed when auth is '+mode,async()=>{introspection=mode;assert.equal((await chat(valid)).code,503);assert.equal(modelCalls().length,0)});
  await check('preflight permits Authorization without calling auth or models',async()=>{const r=await edge.default(new Request('https://miru.plus/api/longcat',{method:'OPTIONS',headers:{origin:'capacitor://localhost'}}));assert.equal(r.status,204);assert.match(r.headers.get('Access-Control-Allow-Headers'),/Authorization/i);assert.equal(network.length,0)});
  await check('untrusted preflight origins remain blocked',async()=>{const r=await edge.default(new Request('https://miru.plus/api/longcat',{method:'OPTIONS',headers:{origin:'https://attacker.fixture'}}));assert.equal(r.status,403);assert.equal(network.length,0)});
  await check('uncredentialed voice reference capability remains accessible',async()=>{fs.writeFileSync(path.join(dir,'u00000000000000000000.wav'),Buffer.from('RIFF fixture'));const r=await nodeCall(tts,'',{vref:'u00000000000000000000'});assert.equal(r.code,200);assert.equal(r.body.toString(),'RIFF fixture');assert.equal(modelCalls().length,0)});
  await check('uncredentialed Doubao callback still verifies its signed capability',async()=>{const t=fixtureToken({u:'active',exp:Date.now()+60000},process.env.DOUBAO_RELAY_SECRET);assert.equal((await nodeCall(tts,'',{doubao_check:t})).code,200);assert.equal((await nodeCall(tts,'',{doubao_check:t+'bad'})).code,403);assert.equal(modelCalls().length,0)});
  await check('realtime ticket rejects revoked accounts and remains valid for active accounts',async()=>{assert.equal((await nodeCall(tts,L.tokenFor('revoked'),{doubao:'1'})).code,401);const r=await nodeCall(tts,valid,{doubao:'1'});assert.equal(r.code,200);const t=new URL(r.body.url).searchParams.get('t');assert.equal((await nodeCall(tts,'',{doubao_check:t})).code,200)});
  await check('a public voice reference parameter cannot bypass the POST account gate',async()=>{assert.equal((await nodeCall(tts,'',{vref:'u00000000000000000000'},{omni:{}})).code,401);assert.equal(modelCalls().length,0)});
  await check('an account disabled after a successful call is rejected on its next request',async()=>{assert.equal((await chat(valid)).code,200);await sql("UPDATE users SET status='banned' WHERE id='active'");try{assert.equal((await chat(valid)).code,403);assert.equal((await nodeCall(tts,valid,{t:'hello'})).code,403);assert.equal(modelCalls().length,1)}finally{await sql("UPDATE users SET status='active' WHERE id='active'")}});
  await check('missing AUTH_SECRET cannot sign or trust provider-key/default signatures',async()=>{const key=process.env.AUTH_SECRET;try{delete process.env.AUTH_SECRET;assert.throws(()=>L.tokenFor('active'),e=>e.code===503);assert.equal(L.verify(fixtureToken({uid:'active',exp:Date.now()+60000},process.env.LONGCAT_API_KEY)),null);assert.equal(L.verify(fixtureToken({uid:'active',exp:Date.now()+60000},'miru-dev-secret-change-me')),null);assert.equal((await nodeCall(auth,'',{}, {op:'guest'})).code,503);assert.equal((await nodeCall(tts,valid,{t:'hello'})).code,503);assert.equal((await chat(valid)).code,503);assert.equal(modelCalls().length,0)}finally{process.env.AUTH_SECRET=key}});
  await check('existing independent AUTH_SECRET sessions remain compatible',async()=>{assert.equal(L.verify(valid).uid,'active');assert.equal((await chat(valid)).code,200)});
  await check('blank AUTH_SECRET cannot sign or authenticate',async()=>{const key=process.env.AUTH_SECRET;try{process.env.AUTH_SECRET='   ';assert.throws(()=>L.tokenFor('active'),e=>e.code===503);assert.equal(L.verify(valid),null);assert.equal((await nodeCall(auth,valid,{session:'1'})).code,503)}finally{process.env.AUTH_SECRET=key}});
  await check('legacy Doubao provider-key fallback is no longer a usable capability',async()=>{const key=process.env.AUTH_SECRET,relay=process.env.DOUBAO_RELAY_SECRET;try{delete process.env.AUTH_SECRET;delete process.env.DOUBAO_RELAY_SECRET;const derived=crypto.createHash('sha256').update('doubao-relay:'+process.env.LONGCAT_API_KEY).digest('hex'),t=fixtureToken({exp:Date.now()+60000},derived);assert.equal((await nodeCall(tts,'',{doubao_check:t})).code,403)}finally{process.env.AUTH_SECRET=key;process.env.DOUBAO_RELAY_SECRET=relay}});
  for(const origin of ['http://attacker.fixture','https://user:pass@attacker.fixture'])await check('invalid auth origin configuration is rejected before forwarding credentials',async()=>{process.env.MIRU_AUTH_ORIGIN=origin;try{assert.equal((await chat(valid)).code,503);assert.equal(network.length,0)}finally{process.env.MIRU_AUTH_ORIGIN='https://miru.plus'}});
  process.env.DASHSCOPE_INTL_API_KEY='fixture-qwen-key';process.env.VIDU_API_KEY='fixture-video-key';
  await check('active users retain Qwen-Omni SSE through both supported handlers',async()=>{const body={omni:{voice:'m1',msgs:[{role:'user',text:'hello'}]}};const r=await nodeCall(tts,valid,{},body);assert.equal(r.code,200);assert.match(Buffer.concat(r.chunks).toString(),/Fixture response/);const e=await chat(valid,body);assert.equal(e.code,200);assert.match(e.body,/Fixture response/);for(const call of modelCalls())assert.equal(new Headers(call.init.headers).get('Authorization'),'Bearer fixture-qwen-key')});
  await check('active users retain image generation and asynchronous edit polling',async()=>{const image=await nodeCall(tts,valid,{}, {img:{prompt:'fixture'}});assert.equal(image.code,200);assert.equal(Buffer.from(image.body.data,'base64').toString(),'fixture-image');const start=await nodeCall(tts,valid,{}, {img:{prompt:'fixture',image:'data:image/png;base64,Zml4dHVyZQ=='}});assert.equal(start.code,200);const poll=await nodeCall(tts,valid,{imgtask:start.body.task});assert.equal(poll.code,200);assert.equal(poll.body.state,'success');for(const call of modelCalls().filter(x=>new URL(x.url).host!=='media.fixture'))assert.equal(new Headers(call.init.headers).get('Authorization'),'Bearer fixture-qwen-key')});
  await check('active users retain video generation and polling',async()=>{const start=await nodeCall(tts,valid,{}, {vid:{image:'data:image/png;base64,Zml4dHVyZQ==',prompt:'fixture'}});assert.equal(start.code,200);const poll=await nodeCall(tts,valid,{vid:start.body.id});assert.equal(poll.code,200);assert.equal(poll.body.url,'https://media.fixture/video.mp4');for(const call of modelCalls())assert.equal(new Headers(call.init.headers).get('Authorization'),'Token fixture-video-key')});
 }finally{global.fetch=originalFetch;await db.close();fs.rmSync(dir,{recursive:true,force:true})}
 console.log(passed+' passed, '+failed+' failed');if(failed)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
