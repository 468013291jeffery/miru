const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const code=fs.readFileSync(require('node:path').join(__dirname,'../source/src/app78_memsync.js'),'utf8');
const deadline=setTimeout(()=>{console.error('FAIL memory checks did not complete');process.exit(1)},2000);
function setup(){
 let session={uid:'A',epoch:1},release,replyCalls=0;const requests=[],timers=[],events={};
 const th={id:'same',cast:[],msgs:[{who:'me',txt:'A private query'}],mem:[{id:'m',t:'A private memory',who:[]}]};
 const c={S:{threads:{same:th}},CL0:{on:true},cloudSession:()=>session,cloudCurrent:s=>s===session,
   capi:(p,o)=>{requests.push({p,o,uid:session.uid});return new Promise(r=>{release=r})},m2:t=>t.mem,
   MEMT:{free:{mem:4}},reply:()=>{replyCalls++},appendMsg(){},m2Sheet(){},save(){},
   setTimeout:(fn,ms)=>{const t={fn,ms};timers.push(t);return t},clearTimeout:t=>{if(t)t.cancelled=true},
   document:{addEventListener(){}},window:{addEventListener:(n,f)=>events[n]=f},console};
 const context=vm.createContext(c),run=s=>vm.runInContext(s,context);run(code);
 return {c,th,run,requests,timers,finish:x=>release(x),get replyCalls(){return replyCalls},switch(){session={uid:'B',epoch:2};c.S.threads={same:{id:'same',msgs:[],mem:[],cast:[]}};events['miru:account-change']?.()}};
}
(async()=>{
 let f=setup();f.c.th=f.th;f.run('m78soon(th)');const timer=f.timers.find(t=>t.ms===3000);f.switch();timer.fn();assert.equal(f.requests.length,0,'old memory timer must not send A content with B credentials');
 f=setup();f.c.th=f.th;const pending=f.run('m78sync(th)');f.switch();f.finish({ok:true,j:{}});await pending;assert.equal(f.th.mem[0]._h,undefined,'old response cannot mark another account state synced');
 f=setup();f.c.th=f.th;const answer=f.run('reply(th)');f.switch();f.finish({ok:true,j:{items:[]}});await answer;assert.equal(f.replyCalls,0,'recall completion cannot continue an old private reply after account switch');
 console.log('PASS memory account ownership: queued sync, late response and recall-to-reply continuation');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>clearTimeout(deadline));
