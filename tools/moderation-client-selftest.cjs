const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const code=fs.readFileSync(require('node:path').join(__dirname,'../source/src/app95_safety.js'),'utf8');
function fixture(){
  let release; const requests=[],events={},toasts=[],removed=[],menus={}; let session={uid:'reader',token:'fixture',epoch:1};
  const same={id:'w_other',author_id:'other',author:'Same'}, first={id:'w_one',author_id:'author',author:'Same'},second={id:'w_two',author_id:'author',author:'Same'};
  const S={mine:{worlds:{one:{id:'one',community:'w_one',authorId:'author'},two:{id:'two',community:'w_two',authorId:'author'},other:{id:'other',community:'w_other',authorId:'other'}}},threads:{}};
  const third={id:'w_three',author_id:'author',author:'Same'};
  const cards=[{dataset:{c251:'w_card',author95:'author'},remove(){removed.push('w_card')}},{dataset:{cwork:'w_one'},remove(){removed.push('w_one')}},{dataset:{cwork:'w_two'},remove(){removed.push('w_two')}},{dataset:{cwork:'w_three'},remove(){removed.push('w_three')}},{dataset:{cwork:'w_other'},remove(){removed.push('w_other')}}];
  const doc={addEventListener(){},querySelector:()=>null,querySelectorAll:()=>cards,createElement:()=>({}),head:{appendChild(){}},body:{}};
  const c={S,COMM:{list:[first,second,third,same],at:Date.now()},CL:()=> 'en',save(){},confirm:()=>true,toast:x=>toasts.push(x),go(){},allWorlds:()=>Object.values(S.mine.worlds),wd:id=>S.mine.worlds[id],
    cloudSession:()=>session,cloudCurrent:s=>s===session,window:{addEventListener:(k,f)=>events[k]=f},document:doc,MutationObserver:class{observe(){}},
    capi:async (path,opt)=>{requests.push({path,opt});if(opt?.json?.op==='block')return await new Promise(resolve=>{release=resolve});if(path.includes('blocked'))return {ok:true,j:{blocked:[]}};return {ok:true,j:{works:[first,second,same]}};},
    SHEET:{add(kind,file,position,render){menus[kind]=render}},openStory(){},renderAuth70(){},renderMe(){},$:()=>null,sheet(){},esc:String,console,setTimeout,clearTimeout,closeSheet(){}};
  const ctx=vm.createContext(c),run=s=>vm.runInContext(s,ctx);run(code);
  return {c,run,requests,toasts,removed,events,menus,finish:r=>release(r),switchAccount(){session={uid:'other-reader',epoch:2};c.S.blk95={works:[],authors:[],names:[]};}};
}
(async()=>{
  const provenance=fixture();
  provenance.c.S.mine.worlds.one.official76=1;
  provenance.c.S.mine.worlds.one.officialSource95=false;
  assert.equal(provenance.run("ugc95(S.mine.worlds.one) !== null"),true,"script importer must not hide community author controls");
  provenance.c.S.mine.worlds.one.officialSource95=true;
  assert.equal(provenance.run("ugc95(S.mine.worlds.one)"),null,"verified official stories retain official treatment");
  const chat=fixture();chat.c.curT='test';chat.c.S.threads.test={sim:{wid:'one'}};
  assert.match(chat.menus.menu(),/data-bk95w="one"/,'simulation chat exposes author blocking');
  const f=fixture();const pending=f.run("block95('w_one','Same','author')");
  assert.deepEqual(f.c.COMM.list.map(w=>w.id),['w_other'],'cached content removed before network completes');
  assert.deepEqual([...f.run('allWorlds()')].map(w=>w.id),['other'],'installed works hidden without deleting their saved progress');
  assert.equal(Object.keys(f.c.S.mine.worlds).length,3,'blocking does not delete progress');
  assert.deepEqual(f.removed,['w_card','w_one','w_two','w_three'],'current feed updates immediately, including not-installed stories, without same-name false positive');
  f.finish({ok:true,j:{author_id:'author',name:'Same'}});await pending;
  assert.equal(f.run('blk95().authors[0].pending'),false);
  const feed=await f.run("capi('/works?feed=new')");assert.deepEqual([...feed.j.works].map(w=>w.id),['w_other']);
  const late=fixture();const p=late.run("block95('w_one','Same','author')");late.switchAccount();late.finish({ok:true,j:{author_id:'author',name:'Same'}});await p;
  assert.equal(late.c.S.blk95.authors.length,0,'late block result cannot change another account');
  const offline=fixture();const p2=offline.run("block95('w_one','Same','author')");offline.finish({ok:false});await p2;
  assert.equal(offline.run('blk95().authors[0].pending'),true,'offline block retained for retry');
  assert.match(offline.toasts.at(-1),/device|reconnect|sync/i,'offline must not claim developer was notified');
  assert.equal(typeof offline.events.online,'function','reconnect retries pending blocks');
  console.log('moderation client: PASS (immediate removal, stable IDs, saved progress, account switch and offline retry)');
})().catch(e=>{console.error(e);process.exitCode=1});
