const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),vm=require('node:vm'),{spawnSync}=require('node:child_process');
const repo=path.resolve(__dirname,'..'),read=file=>fs.readFileSync(path.join(repo,file),'utf8');
let passed=0,failed=0;async function check(name,run){try{await run();passed++;console.log('PASS '+name)}catch(e){failed++;console.error('FAIL '+name+': '+e.stack)}}
(async()=>{
 await check('admin probes and script generation send their existing admin session',async()=>{
  const sent=[],app={use(){},component(){},mount(){}},w={URLSearchParams,Headers,Response,console,location:{hostname:'miru.plus'},localStorage:{getItem:k=>k==='miru_admin_tok'?'fixture-admin-token':null},
   Vue:{createApp:()=>app,reactive:v=>v,ref:v=>({value:v}),computed:fn=>({get value(){return fn()}}),onMounted(){},watch(){},nextTick:async()=>{}},ElementPlus:{ElMessage:{error(){},success(){}},ElMessageBox:{}},ElementPlusLocaleZhCn:{},ElementPlusIconsVue:{},
   fetch:async(url,init={})=>{sent.push({url,headers:new Headers(init.headers)});return new Response(JSON.stringify({choices:[{message:{content:'Fixture'}}],embed:[]}))}};
  w.window=w;vm.createContext(w);const block=[...read('admin.html').matchAll(/<script>([\s\S]*?)<\/script>/g)].find(m=>m[1].includes('const ADMIN_API_BASE'));vm.runInContext(block[1],w);
  const config=vm.runInContext('Config.setup()',w);await config.probe();await config.probeEmbed();await config.probeQwen();assert.equal(await w.stuLLM('system','user'),'Fixture');assert.equal(sent.length,6);sent.forEach(r=>assert.equal(r.headers.get('Authorization'),'Bearer fixture-admin-token'));
 });
 for(const script of ['tools/build-husband-voices.cjs','tools/narration135-live.cjs'])await check(script+' refuses to start without a bearer token',async()=>{const env={...process.env};delete env.MIRU_AI_BEARER_TOKEN;const r=spawnSync(process.execPath,[path.join(repo,script)],{env,cwd:repo,encoding:'utf8'});assert.notEqual(r.status,0);assert.match(r.stderr,/MIRU_AI_BEARER_TOKEN is required/)});
 await check('voice asset builder authenticates synthesis without exposing the token in output',async()=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'miru-voice-auth-')),sent=[],output=[];try{
   const content=path.join(dir,'content/official/m110-husband-v3-1');fs.mkdirSync(content,{recursive:true});fs.writeFileSync(path.join(content,'story.json'),JSON.stringify({scenes:[],choice_groups:[]}));fs.writeFileSync(path.join(content,'asset-map.template.json'),'{}');
   const w={Buffer,URLSearchParams,AbortSignal,console:{log:s=>output.push(String(s))},process:{env:{MIRU_AI_BEARER_TOKEN:'fixture-ops-token'},argv:['node','script',dir]},require:n=>n==='child_process'?{execFileSync:(cmd,args)=>{if(cmd==='ffmpeg')fs.writeFileSync(args.at(-1),Buffer.alloc(4096));return JSON.stringify({format:{duration:1}})}}:require(n),fetch:async(url,init)=>{sent.push({url,headers:new Headers(init.headers)});return new Response(Buffer.alloc(4096))}};
   await vm.runInNewContext(read('tools/build-husband-voices.cjs'),w);assert.equal(sent.length,2);sent.forEach(r=>assert.equal(r.headers.get('Authorization'),'Bearer fixture-ops-token'));assert(!output.join('\n').includes('fixture-ops-token'));assert(!fs.readFileSync(path.join(dir,'art/official/m110-husband-v3-1/voice/manifest.json'),'utf8').includes('fixture-ops-token'));
  }finally{fs.rmSync(dir,{recursive:true,force:true})}
 });
 for(const failTransport of [false,true])await check('live narration harness protects credentials during '+(failTransport?'transport failure':'a successful request'),async()=>{
  const sent=[],logs=[];let handler;const page={on(){},addInitScript:async()=>{},route:async(pattern,fn)=>{handler=fn},goto:async()=>{await handler({request:()=>({url:()=> 'https://local.fixture/api/longcat',resourceType:()=> 'fetch',postDataJSON:()=>({messages:[{content:'fixture'}]})}),fetch:async init=>{sent.push(init);if(failTransport)throw Error('Authorization: Bearer fixture-ops-token timed out');return {status:()=>200,headers:()=>({})}},fulfill:async()=>{},abort:async()=>{}});throw new Error('fixture flow stopped after transport') }};
  const browser={newContext:async()=>({newPage:async()=>page}),close:async()=>{}};
  const w={Buffer,URL,URLSearchParams,console:{log:s=>logs.push(String(s)),error:s=>logs.push(String(s))},process:{env:{MIRU_AI_BEARER_TOKEN:'fixture-ops-token'},cwd:()=>repo},require:n=>n==='playwright'?{chromium:{launch:async()=>browser}}:require(n)};
  await vm.runInNewContext(read('tools/narration135-live.cjs'),w);assert.equal(sent.length,1);assert.equal(sent[0].url,'https://miru.plus/api/longcat');assert.equal(sent[0].headers.Authorization,'Bearer fixture-ops-token');assert(!logs.join('\n').includes('fixture-ops-token'));
 });
 console.log(passed+' passed, '+failed+' failed');if(failed)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
