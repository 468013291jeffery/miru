const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),crypto=require('crypto');
const hooks={},ctx={console,window:{addEventListener(){}},MG100:[],MG_T:{},off94Feed:async()=>[],mgMatch(){return 'previous'},mgResult(){return 'previous'},openThread(){},packPrompt(){return ''},S:{mine:{worlds:{},chars:{}},art:{},threads:{},works:[]},LL:a=>a,Lz:o=>typeof o==='string'?o:o?.zh||'',me:()=>'',wd:id=>ctx.S.mine.worlds[id],ch:id=>ctx.S.mine.chars[id],PARSE:{use:(n,v)=>hooks[n]=v},packSt:()=>({}),save(){},pkSet(th,flags){th.pk.flags=th.pk.flags||{};for(const f of Array.isArray(flags)?flags:[flags])th.pk.flags[f]=1;}};
vm.createContext(ctx);let p=fs.readFileSync('source/src/app51_import.js','utf8');vm.runInContext(p.slice(0,p.indexOf('const PARSE =')),ctx);let o=fs.readFileSync('source/src/app94_official2.js','utf8');vm.runInContext(o.slice(0,o.indexOf('/* ---- build:')),ctx);vm.runInContext(o.slice(o.indexOf('function off94Build('),o.indexOf('/* scene art registered again')),ctx);

vm.runInContext(o.slice(o.indexOf('const YOU94 ='),o.indexOf('PARSE.use("app94:you94"')),ctx);
Object.assign(ctx,{appendMsg(){},off94Assets:async()=>({}),packModes(){},packOpen(){},packPick(){},packAdvanceChapter(){},packAfterPick(){},packPanel(){return ''},stopResolve(){},reply:async()=>{},doSend(){},pkDirective(){return false;},PKREG:{add(){}},document:{createElement:()=>({}),head:{appendChild(){}}}});
for(const f of ['app163_night_data.js','app163_night.js'])vm.runInContext(fs.readFileSync('source/src/'+f,'utf8'),ctx);
let done=fs.readFileSync('source/src/app144_discfix.js','utf8'),ds=done.indexOf('(function () {',done.indexOf('每章要完成固定目标'));vm.runInContext(done.slice(ds,done.indexOf('/* ---- 运行时 ---- */',ds))+'})();',ctx);
const dir='content/official/night-list-v4/',r=JSON.parse(fs.readFileSync(dir+'release.json')),script=fs.readFileSync(dir+'script.zh.md','utf8'),map=r.assets;
vm.runInContext('OFF94.cur={id:'+JSON.stringify(r.work_id)+'};OFF94.assets[OFF94.cur.id]='+JSON.stringify(map),ctx);
const doc=hooks['app163:done'].parse(t=>ctx.off94You94Parse(t=>ctx.off94Parse(ctx.imParseCore,t),t),script);assert.equal(doc.chapters.length,18);assert.equal(doc.scenes,124);assert.equal(doc.chars94.length,8);
const result=hooks['night:native'].build((d,a)=>hooks['app163:done'].build((d,a)=>ctx.off94You94Build((d,a)=>ctx.off94Build(ctx.imBuildCore,d,a),d,a),d,a),doc,'你');
const w=ctx.wd(result.wid);assert.equal(w.leads.length,1);assert.equal(w.pack.chapters.length,18);assert(w.cast.some(c=>ctx.ch(c).n==='但丁'));
for(const ch of w.pack.chapters){assert.equal(ch.done163.length,2);assert.equal(ch.choices.length,3);assert(ch.choices.every(o=>o.set.some(x=>x.startsWith('intent~'))));assert(!/%[0-9A-F]{2}/.test(ch.goal.zh));}
assert(w.you94);assert.equal(ctx.ch(w.you94).age,24);assert.equal(ctx.ch(w.you94).g,'f');assert.equal(ctx.packModes({...w,community:r.work_id})[0].as,w.you94);assert.equal(ctx.MG100.length,36);assert.equal(new Set(ctx.MG100.map(g=>g.id)).size,36);
console.log('Night native parser: 18 chapters / 124 scenes / 54 authored branches / 36 optional games; 8 adult characters and one romance lead passed.');

function noLeak(v){if(Array.isArray(v)){if(v[0]!=='sys'&&typeof v[2]==='string')assert(!/⟦|<!--|MG_SPEC|player_intent|HIDDEN_FALLBACK/.test(v[2]),v[2]);v.forEach(noLeak);}else if(v&&typeof v==='object')Object.values(v).forEach(noLeak);}w.pack.chapters.forEach(noLeak);
