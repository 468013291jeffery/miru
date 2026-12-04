const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),crypto=require('crypto');
const hooks={},ctx={authoredMatch:async()=>-1,console,window:{addEventListener(){}},MG100:[],MG_T:{},off94Feed:async()=>[],mgMatch(){return 'previous'},mgResult(){return 'previous'},openThread(){},packPrompt(){return ''},S:{mine:{worlds:{},chars:{}},art:{},threads:{},works:[]},LL:a=>a,Lz:o=>typeof o==='string'?o:o?.zh||'',me:()=>'',wd:id=>ctx.S.mine.worlds[id],ch:id=>ctx.S.mine.chars[id],PARSE:{use:(n,v)=>hooks[n]=v},packSt:()=>({}),save(){},pkSet(th,flags){th.pk.flags=th.pk.flags||{};for(const f of Array.isArray(flags)?flags:[flags])th.pk.flags[f]=1;}};
vm.createContext(ctx);let p=fs.readFileSync('source/src/app51_import.js','utf8');vm.runInContext(p.slice(0,p.indexOf('const PARSE =')),ctx);let o=fs.readFileSync('source/src/app94_official2.js','utf8');vm.runInContext(o.slice(0,o.indexOf('/* ---- build:')),ctx);vm.runInContext(o.slice(o.indexOf('function off94Build('),o.indexOf('/* scene art registered again')),ctx);

vm.runInContext(o.slice(o.indexOf('const YOU94 ='),o.indexOf('PARSE.use("app94:you94"')),ctx);
Object.assign(ctx,{appendMsg(){},off94Assets:async()=>({}),packModes(){},packOpen(){},packPick(){},packAdvanceChapter(){},packAfterPick(){},stopResolve(){},packPanel(){return ''},stopResolve(){},reply:async()=>{},doSend(){},pkDirective(){return false;},PKREG:{add(){}},document:{createElement:()=>({}),head:{appendChild(){}}}});
let done=fs.readFileSync('source/src/app144_discfix.js','utf8'),ds=done.indexOf('(function () {',done.indexOf('每章要完成固定目标'));vm.runInContext(done.slice(ds,done.indexOf('/* ---- 运行时 ---- */',ds))+'})();',ctx);

vm.runInContext(fs.readFileSync('source/src/app175_crowns_data.js','utf8'),ctx);vm.runInContext(fs.readFileSync('source/src/app175_crowns.js','utf8'),ctx);
for(const slug of ['crown-last-oath-v1','two-suns-v3']){
const dir='content/official/'+slug+'/',r=JSON.parse(fs.readFileSync(dir+'release.json')),script=fs.readFileSync(dir+'script.zh.md','utf8');
vm.runInContext('OFF94.cur={id:'+JSON.stringify(r.work_id)+'};OFF94.assets[OFF94.cur.id]='+JSON.stringify(r.assets),ctx);
const doc=hooks['app163:done'].parse(t=>ctx.off94You94Parse(t=>ctx.off94Parse(ctx.imParseCore,t),t),script);
const out=hooks['c175:metadata'].build((d,a)=>hooks['app163:done'].build((d,a)=>ctx.off94You94Build((d,a)=>ctx.off94Build(ctx.imBuildCore,d,a),d,a),d,a),doc,'你');const w=ctx.wd(out.wid);w.community=r.work_id;
assert.equal(doc.chapters.length,r.chapters);assert.equal(doc.scenes,r.source_scene_count);assert.equal(w.leads.length,r.assets.leads.length);assert.equal(ctx.ch(w.you94).age,r.player_age);assert.equal(ctx.ch(w.you94).g,r.player_gender);assert.equal(w.cast.length,r.cast.filter(c=>!c.player).length+1);assert(!ctx.window.C175_RUNTIME.own({community:r.work_id,pack:{}}));assert.equal(r.games.length,36);const th={wid:w.id,pk:{flags:{}}};for(const g of r.games){for(const status of ['win','lose','skip']){const fresh={wid:w.id,pk:{flags:{}}};assert.equal(ctx.mgResult(fresh,{id:g.id},status).length,1);assert.equal(ctx.mgResult(fresh,{id:g.id},status).length,0);assert.equal(Object.keys(fresh.pk.flags).length,0);}}
let choices=0;function walk(v){if(Array.isArray(v)){if(v[0]!=='sys'&&typeof v[2]==='string')assert(!/⟦|<!--|竖屏9:16|无文字水印/.test(v[2]),v[2]);if(v[1]==='line'&&v[2]?.opts){choices++;assert(v[2].opts.every(o=>!o.set||o.set.some(x=>x.startsWith('intent~'))));}v.forEach(walk);}else if(v&&typeof v==='object')Object.values(v).forEach(walk);}w.pack.chapters.forEach(walk);assert(choices>=r.chapters);
for(const c of w.pack.chapters){assert.equal(c.done163.length,2);assert(c.goal.zh);}
for(const route of ['first','last']){const flags=new Set(),scenes=[];let decisions=0;flags.add('ts_primary_A');const cond=c=>c.flag?flags.has(c.flag):c.not?!flags.has(c.not):false;
function exec(bs){for(const b of bs||[]){assert(Array.isArray(b),'Uncompiled branch node');const d=b[2];if(b[0]==='sys'&&b[1]==='if'){exec(cond(d.cond)?d.then:d.else);continue;}if(b[0]==='sys'&&b[1]==='set')for(const f of d.flags||[])flags.add(f);if(b[0]==='sys'&&b[1]==='scene'&&d.bg94){assert(r.assets[d.bg94]);assert(Array.isArray(d.nativePresent));scenes.push(d.bg94);}if(b[1]==='line'&&d?.opts){decisions++;const o=d.opts[route==='first'?0:d.opts.length-1];for(const f of o.set||[])flags.add(f);exec(o.then);}}}
for(const c of w.pack.chapters){exec(c.beats.zh);if(!c.advanceOnly){const o=c.choices[route==='first'?0:c.choices.length-1];for(const f of o.set||[])flags.add(f);exec(o.then.zh);}}
for(let n=1;n<=r.chapters;n++)assert(flags.has('c175_ch'+String(n).padStart(2,'0')+'_fact'));assert(decisions>0);console.log(slug+' '+route+': all scenes, facts and conditional choices executed');}
console.log(JSON.stringify({slug,chapters:doc.chapters.length,scene_declarations:doc.scenes,in_scene_choices:choices,leads:w.leads.length,player_age:r.player_age,clean_runtime:true}));
}

const RT=ctx.window.C175_RUNTIME;
const qa=require('../api/_dslqa.js');
for(const slug of ['crown-last-oath-v1','two-suns-v3']){const md=fs.readFileSync('content/official/'+slug+'/script.zh.md','utf8');assert(qa.dslQA(md).ok,JSON.stringify(qa.dslQA(md).err));const hashes=JSON.parse(fs.readFileSync('content/official/'+slug+'/media-hashes.json'));assert.equal(hashes.length,slug==='crown-last-oath-v1'?86:92);for(const x of hashes)assert.equal(require('crypto').createHash('sha256').update(fs.readFileSync(x.path)).digest('hex'),x.sha256,x.path);}
const noChoice='# CHAPTER 1｜自由对话\n# SCENE｜会面\n旁白：他站在门外。\n⟦FREE|请回应⟧\n⟦GOAL|说明来意|说明来意⟧\n⟦DONE|say|来意|表达来意|说出判断⟧';
assert(!qa.dslQA(noChoice).ok);assert(!qa.dslQA('⟦SET|native_v2⟧\n'+noChoice).ok);assert(qa.dslQA('⟦SET|native_v2,authored~c175_crown⟧\n'+noChoice).ok);assert(!qa.dslQA('⟦SET|native_v2,authored~c175_crown⟧\n'+noChoice.replace(/⟦DONE[^\n]+/, '')).ok);
for(const t of ['Lucian，我不喜欢你','如果Lucian，我喜欢你','“Lucian，我喜欢你”','我喜欢你','Lucian，我想和你调情但不要碰我'])assert.equal(RT.literalRapport(t),'none');
assert.equal(RT.literalRapport('Lucian，我信任你'),'warm');
assert.equal(RT.literalRapport('Lucian，我想和你调情'),'flirt');
const localScore={stats:{}};assert(RT.rapportAward(localScore,1,'warm'));assert(!RT.rapportAward(localScore,1,'warm'));assert.equal(localScore.stats.Ember,12);
for(const slug of ['crown-last-oath-v1','two-suns-v3']){
 const r=JSON.parse(fs.readFileSync('content/official/'+slug+'/release.json'));const w=Object.values(ctx.S.mine.worlds).find(w=>w.community===r.work_id);const th={wid:w.id,present:[],pk:{flags:{},ch:1},msgs:[]};ctx.appendMsg=(t,m)=>t.msgs.push(m);
 const pick=(sid,index)=>ctx.pkSet(th,['c175_scene~'+sid,'c175_pick~'+sid+'~'+r.scenes.find(s=>s.id===sid).options[index].key]);
 if(r.source_id==='CROWN'){
  pick('SCN_14_02',0);assert.equal(RT.state(th).crown.access,'denied');assert(!th.pk.flags.cr_access_granted);
  pick('SCN_15_02',0);assert(!RT.state(th).crown.evidence);
  pick('SCN_17_06',0);assert.equal(RT.state(th).crown.relationship,'offered');assert(!th.pk.flags.cr_bond_romance);
  ctx.pkSet(th,['c175_bond~friend']);assert.equal(RT.state(th).crown.relationship,'friend');assert(th.pk.flags.cr_bond_friend);assert(!th.pk.flags.cr_bond_romance);
 }else{
  pick('SCN_05_02',1);assert(!th.pk.flags.ts_take6_contact);
  pick('SCN_15_02',1);assert(!RT.state(th).doorClosed);
  pick('SCN_17_03',1);assert(!RT.state(th).public);assert(!th.msgs.some(m=>m.txt.includes('发布了动态')));
 }
}
const base={primaryCompleted:true,stats:{Ember:450,Sparks:900},doorClosed:true,public:false,eggs:Object.fromEntries(Array.from({length:12},(_,i)=>[i+1,1])),style:{a:'B',b:'B',c:'B',d:'A',e:'A'},ringFound:true};
assert(RT.hidden(base).two);assert(RT.hidden(base).revised);
for(const changes of [{primaryCompleted:false},{stats:{Ember:449,Sparks:900}},{doorClosed:false},{public:true},{eggs:{1:1}}])assert(!RT.hidden({...base,...changes}).two);
for(const changes of [{primaryCompleted:false},{stats:{Ember:429,Sparks:900}},{stats:{Ember:450,Sparks:899}},{style:{a:'B',b:'A'}},{ringFound:false}])assert(!RT.hidden({...base,...changes}).revised);
for(const [proposal,expected]of [['shared','conditional_reform'],['unresolved','unresolved'],['silent','silent_rule'],['iron','iron_regency']])assert.equal(RT.vote({crown:{proposal,evidence:true,plan:true}}),expected);
assert.equal(RT.vote({crown:{proposal:'shared',evidence:false,plan:true}}),'unresolved');
assert.equal(RT.vote({crown:{proposal:'shared',evidence:true,plan:false}}),'unresolved');
const plus={stats:{Ember:449}};RT.addStats(plus,{Ember:5});assert.equal(plus.stats.Ember,454,'Story values must not clamp to 100');

(async()=>{for(const slug of ['crown-last-oath-v1','two-suns-v3']){const r=JSON.parse(fs.readFileSync('content/official/'+slug+'/release.json'));const w=Object.values(ctx.S.mine.worlds).find(w=>w.community===r.work_id);
const routes=slug==='two-suns-v3'?['A','B','C','HS','HR']:['A','B','C','D'];
for(const route of routes){const th={wid:w.id,present:[],pk:{flags:{},ch:1,as:w.you94},msgs:[]};ctx.appendMsg=(t,m)=>t.msgs.push(m);const cond=c=>c.flag?!!th.pk.flags[c.flag]:c.not?!th.pk.flags[c.not]:false;
async function run(bs){for(const b of bs||[]){assert(Array.isArray(b));const d=b[2];if(b[0]==='sys'&&b[1]==='if'){await run(cond(d.cond)?d.then:d.else);continue;}if(b[0]==='sys'&&b[1]==='set'){ctx.pkSet(th,d.flags);if(d.flags.some(x=>x.startsWith('c175_scene~'))&&r.source_id==='TWO_SUNS'){await ctx.reply(th,{kind:'user',txt:'我检查并核对折角、两下、7-04、表、空花篮、红笔、封条、名字、香菜、左肩、全名、07/07和戒圈'});if(['HS','HR'].includes(route))await ctx.reply(th,{kind:'user',txt:'Lucian，我信任你'});if(route==='HR')await ctx.reply(th,{kind:'user',txt:'Lucian，我想和你调情'});}continue;}
if(b[1]==='line'&&d?.opts){const authored=d.opts.filter(o=>o.set?.some(f=>f.startsWith('authored~c175_')));if(!authored.length)continue;const current=RT.state(th).current;let index=0;if(r.source_id==='TWO_SUNS'&&current==='SCN_17_05')index='ABC'.indexOf(['HS','HR'].includes(route)?'A':route);if(r.source_id==='TWO_SUNS'&&route==='HS'&&authored.length===4&&r.scenes.find(s=>s.id===current)?.source.includes('强势')&&current!=='SCN_16_02')index=3;if(r.source_id==='TWO_SUNS'&&route==='HR'&&authored.length===4&&r.scenes.find(s=>s.id===current)?.source.includes('强势'))index=1;if(r.source_id==='TWO_SUNS'&&current==='SCN_17_03')index=1;if(r.source_id==='CROWN'&&current==='SCN_16_05')index='ABCD'.indexOf(route);const choice=authored[index]||authored[0];ctx.pkSet(th,choice.set);await run(choice.then);}}}
for(let i=0;i<w.pack.chapters.length;i++){th.pk.ch=i+1;await run(w.pack.chapters[i].beats.zh);assert(th.pk.flags['c175_ch'+String(i+1).padStart(2,'0')+'_fact']);}
const z=RT.state(th);if(r.source_id==='TWO_SUNS'){assert(z.primaryCompleted);assert.equal(z.primary,['HS','HR'].includes(route)?'A':route);assert.equal(Object.keys(th.pk.flags).filter(k=>/^ts_primary_/.test(k)).length,1);assert(z.visits['SCN_18_0'+('ABC'.indexOf(['HS','HR'].includes(route)?'A':route)+1)]);assert.equal(['SCN_18_01','SCN_18_02','SCN_18_03'].filter(k=>z.visits[k]).length,1);if(route==='HS')assert.equal(z.hiddenCompleted,'HS');if(route==='HR')assert.equal(z.hiddenCompleted,'HR');console.log(slug+' '+route+': primary isolated, counters '+JSON.stringify(z.stats)+', eggs '+Object.keys(z.eggs).length);}else{assert.equal(z.crown.route,['shared_oath','unresolved','silent_rule','iron_regency']['ABCD'.indexOf(route)]);assert.equal(Object.keys(th.pk.flags).filter(k=>/^cr_route_/.test(k)).length,1);console.log(slug+' '+route+': '+z.crown.route+' reachable with guarded access, plan and informed volunteers');}
const count={...z.stats};const visited=Object.keys(z.visits)[0];ctx.pkSet(th,['c175_complete~'+visited]);assert.equal(JSON.stringify(z.stats),JSON.stringify(count),'Repeated scene must not farm points');
}
}
console.log('C175: hidden threshold boundaries, one-shot effects, all four Crown routes, all three primary Sun routes and other-story isolation passed');
})().catch(e=>{console.error(e);process.exitCode=1;});
