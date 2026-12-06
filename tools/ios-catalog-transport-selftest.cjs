const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const code=fs.readFileSync(require('node:path').join(__dirname,'../source/src/app68_cloud.js'),'utf8').split('/* Account copies live outside S')[0];
let release;const sent=[],web=[];const window={MIRU_NATIVE:{platform:'ios',getAPI:async options=>{sent.push(options);return await new Promise(r=>release=r)}}};
const ctx=vm.createContext({window,TTS_EP:'https://miru.plus/api/tts',S:{cloud:{uid:'reader',token:'fixture'}},fetch:async(url,init)=>{web.push({url,init});return {ok:true,status:200,json:async()=>({ok:true})}}});vm.runInContext(code,ctx);
(async()=>{
 const pending=vm.runInContext('capi("/works?limit=200&alllang=1")',ctx);
 assert.equal(sent.length,1,'iOS catalog GET uses native transport instead of stalled WebView fetch');assert.equal(sent[0].authorization,'Bearer fixture');
 release({status:200,body:'{"works":[{"id":"work"}]}'});assert.equal((await pending).j.works.length,1);
 const stale=vm.runInContext('capi("/health")',ctx);ctx.S.cloud={uid:'other',token:'other'};release({status:200,body:'{}'});assert.equal((await stale).stale,true,'late native reply cannot cross accounts');
 await vm.runInContext('capi("/works",{json:{op:"report"}})',ctx);assert.equal(web.at(-1).init.method,'POST','existing writes retain their transport');
 await vm.runInContext('capi("/wallet")',ctx);assert.match(web.at(-1).url,/wallet$/,'wallet behavior is preserved');
 console.log('iOS catalog transport: PASS (native GET, captured auth, account isolation, writes and wallet unchanged)');
})().catch(e=>{console.error(e);process.exitCode=1});
