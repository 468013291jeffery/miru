const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync(require.resolve('../source/src/app148_ios.js'),'utf8');
const flush=()=>new Promise(setImmediate);
async function test(stage){
 const timers=new Map(),box={textContent:'',innerHTML:''};Object.defineProperty(box,'innerHTML',{get(){return this.html||''},set(v){this.html=v;this.textContent=v.replace(/<[^>]*>/g,'')}});let next=0,calls=0,listener;
 const context={window:null,S:{},CL:()=> 'en',MIRU_NATIVE:{platform:'ios',addListener(){},products:()=>{calls++;return stage==='apple'?new Promise(()=>{}):Promise.resolve({products:[{productId:'p',displayPrice:'$0.99'}]})}},localStorage:{getItem(){return null}},document:{addEventListener(){},getElementById:()=>box},addEventListener:(n,f)=>{if(n==='click')listener=f},console,au70MountGoogle(){},au70Apple(){},walletPull(){},adLeft(){},adBtn(){},watchAd(){},cloudInfo:()=>({}),save0(){},keysChip(){},esc:x=>x,sheet:h=>{box.textContent=h;box.innerHTML=h},setTimeout:(fn)=>{timers.set(++next,fn);return next},clearTimeout:n=>timers.delete(n),capi:p=>stage==='server'?new Promise(()=>{}):Promise.resolve({ok:true,j:p==='/wallet'?{gems:1,iap:{available:true,productIds:['p']}}:{config:{skus:{one:{apple:'p',gems:6}}}}})};context.window=context;vm.runInNewContext(source,context);context.paySheet();await flush();
 if(stage==='success'){assert(box.innerHTML.includes('$0.99'));assert.equal(calls,1);assert.equal(timers.size,0)}
 else {assert.equal(calls,stage==='apple'?1:0);for(const fn of [...timers.values()])fn();await flush();assert.match(box.textContent,stage==='apple'?/App Store.*timed out/i:/MIRU.*timed out/i);assert(box.innerHTML.includes('data-ios-retry'),'timeout must offer retry');}
}
(async()=>{for(const x of ['server','apple','success']){await test(x);console.log('PASS '+x+' store loading')}})().catch(e=>{console.error(e.message);process.exitCode=1});
