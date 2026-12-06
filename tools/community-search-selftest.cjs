const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const code=fs.readFileSync(require('node:path').join(__dirname,'../source/src/app89_offsearch.js'),'utf8');
const story={id:'w_community',title:'沈砚',hook:'Story',author:'Creator',author_id:'creator',official:false,featured:false,tags:[]};
let html='',blocked=false;const requests=[];
const empty={set outerHTML(v){html=v}};const count={textContent:''};const host={querySelector:s=>s==='.empty'?empty:s==='.row b.sm'?count:null};
let session={uid:'reader',epoch:1};
const ctx=vm.createContext({CL0:{on:true},S:{off76:{}},wd:()=>null,disc:{mode:'stories',q:'沈砚'},renderDiscRes(){html=''},orOK:()=>true,discMatch:(tags,text)=>text.includes('沈砚'),hidden95:w=>blocked&&w.author_id==='creator',cloudSession:()=>session,cloudCurrent:s=>s===session,
 capi:async path=>{requests.push(path);return {ok:true,j:{works:path.includes('feed=creator')?[story]:[]}}},esc:String,fmtN:String,t:(s,{n})=>String(n),$:s=>s==='#discRes'?host:null,setTimeout(){},document:{createElement:()=>({}),head:{appendChild(){}}},window:{addEventListener(){}}});
vm.runInContext(code,ctx);
async function render(){vm.runInContext('renderDiscRes()',ctx);for(let n=0;n<12;n++)await Promise.resolve()}
(async()=>{
 await render();assert.match(html,/沈砚/,'uninstalled nonfeatured community story must appear in search');
 assert.ok(requests.some(p=>p.includes('feed=creator')));assert.doesNotMatch(html,/✦ MIRU/,'community work cannot be labeled official');
 assert.match(html,/data-author95="creator"/,'search cards support immediate block removal');
 blocked=true;await render();assert.equal(html,'','blocked author is excluded even from cached search');
 console.log('community search: PASS (nonfeatured story, author identity, blocked cached result)');
})().catch(e=>{console.error(e);process.exitCode=1});
