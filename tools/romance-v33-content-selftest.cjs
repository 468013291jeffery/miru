const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const read=x=>fs.readFileSync(x,'utf8'), parse=x=>JSON.parse(read(x));
const repo=path.resolve(process.argv[2]||'.'), base=path.join(repo,'content/official/miru-romance-v2-20261206');
const f=(part)=>path.join(repo,'source/src',part);
const readFirst=(file,tail)=>{const at=file.indexOf(tail);assert(at>0);return file.slice(0,at);};
const hooks={};
const ctx={window:{IM_ADULT:true},LL:(a,b)=>a,PARSE:{use:(n,v)=>hooks[n]=v},URL};
vm.createContext(ctx);
const core=read(f('app51_import.js')),w=read(f('app94_official2.js')),done=read(f('app144_discfix.js'));
vm.runInContext(readFirst(core,'/* ---------- build a MIRU world'),ctx);
vm.runInContext(readFirst(w,'/* ---- build:'),ctx);
const s=done.indexOf('(function () {',done.indexOf('每章要完成固定目标'));
const e=done.indexOf('/* ---- 运行时 ---- */',s);
assert(s>0&&e>s);vm.runInContext(done.slice(s,e)+'})();',ctx);
const zh=hooks['app163:done'];
let checked=0;
for(const {candidate_directory} of parse(path.join(base,'candidate-index.json')).works){
 const slug=path.basename(candidate_directory);
 const dir=path.join(base,slug,'integration'), games=parse(path.join(dir,'game-bridge-manifest.json'));
 const asset=parse(path.join(dir,'assets.candidate.json')), config=parse(path.join(dir,'config.candidate.json'));
 const locs=parse(path.join(dir,'import-manifest.json'));
 assert.equal(locs.length,5);assert.equal(games.length,6);assert.equal(asset.rv33.slug,slug);
 assert.equal(config.official_release_slug,slug);
 assert(Object.keys(config.assets.scene_present).length===45);
 for(const url of [...games.map(g=>g.url),...Object.values(asset).filter(x=>typeof x==='string')]){
   const uri=new URL(url);assert.equal(uri.origin,'https://miru.plus');
   assert(fs.statSync(path.join(repo,decodeURIComponent(uri.pathname))).size>0,url);
 }
 for(const file of locs){
  const src=read(path.join(dir,'script.'+file.locale+'.md'));
  const d=zh.parse(t=>ctx.off94Parse(ctx.imParseCore,t),'# '+file.title+'\n\n'+src);
  assert.equal(d.chapters.length,15);assert.equal(d.done163.length,15);
  let n=0, ngc=0;
  for(const [i,c] of d.chapters.entries()){
   assert.equal(d.done163[i].length,2);
   assert(d.done163[i].some(x=>x.type==='say'));
   const active=c.items.filter(v=>v[0]!=='sys');
   assert.equal(active.at(-1).choice?.opts?.length,3,'Chapter-ending options missing: '+slug+'/'+file.locale+'/'+(i+1));
   for(const opt of active.at(-1).choice.opts) assert(opt.then.length>=2,'No consequence or continuity');
   assert(c.items.filter(x=>x[0]==='sys'&&x[1]==='mg').length<=1);
   let bg;
   for(const row of c.items){
    if(row[0]==='n') assert(!/^⟦/.test(row[2]),'Exposed directive');
    if(row[0]!=='sys') continue;
    const [_,kind,value]=row;
    if(kind==='scene'){assert(asset[value.bg94]);bg=value.bg94;n++;}
    if(kind==='cg94'){assert(asset[value.slot]);ngc++;}
    if(kind==='bgm'){assert(asset[value.m]);}
    if(kind==='mg'){
      const game=games.find(g=>'g_'+g.id===value.id);assert.equal(game.scene_id,bg);
      const branch=c.items.find(x=>x[0]==='sys'&&x[1]==='if'&&x[2].cond.flag==='mg_'+game.id+'_win');
      assert(branch?.[2]?.then?.length&&branch?.[2]?.else?.length,'missing outcomes');
    }
   }
  }
  assert.equal(n,45);assert.equal(ngc,5);assert.equal(d.omit,0);checked++;
 }
}
assert.equal(checked,15);
console.log('MIRU: 15 localized scripts, 675 resolved scenes, 225 endings and 90 bound game instances.');
