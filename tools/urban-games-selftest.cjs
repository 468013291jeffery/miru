'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), assert = require('node:assert/strict');
class El {
  constructor(tag='div') { this.tagName=tag; this.children=[]; this.attrs={}; this.textContent=''; this.value=''; this.disabled=false; this.handlers={}; }
  appendChild(x){this.children.push(x);return x;}
  append(...xs){xs.forEach(x=>this.appendChild(x));}
  replaceChildren(...xs){this.children=[];this.append(...xs);}
  setAttribute(k,v){this.attrs[k]=String(v);}
  addEventListener(k,f){this.handlers[k]=f;}
  click(){if(!this.disabled)this.handlers.click?.({target:this});}
  querySelector(q){return this.nodes?.[q]||null;}
  querySelectorAll(){return [...this.all('button'),...this.all('select')];}
  closest(){return null;}
  all(tag){return this.children.flatMap(x=>[...(x.tagName===tag?[x]:[]),...x.all(tag)]);}
}
let language='zh', oldCalls=0, saves=0;
const ctx={window:{},MG_T:{},MG100:[],CL:()=>language,document:{createElement:t=>new El(t)},mgResult:()=>{oldCalls++;return ['old'];},pkSet:(th,k)=>{th.pk.flags[k]=true;},save:()=>saves++};
ctx.window.MG168={reg:gs=>gs.forEach(g=>[g.id,'g_'+g.id].forEach(id=>ctx.MG100.push({...g,id})))};
vm.createContext(ctx);
for(const f of ['app175_urban_games_data.js','app175_urban_games.js']) vm.runInContext(fs.readFileSync(path.join(__dirname,'../source/src',f),'utf8'),ctx,{filename:f});
const games=ctx.window.URBAN175_GAMES;
assert.equal(games.length,96);assert.equal(ctx.MG100.length,192);
const expected = [[1,2,0],[2,1,0],1,['work','work','private','private'],[1,0,2],[0,1,2],[0,2,3],[2,1,0],[3,2,1,0],[2,1,0],['local','remote','relocate'],[0,2,3],[0,1],[2,1,0],['bank','legal','personal'],[3,2,1,0],['business','business','personal','personal'],null];
assert.equal(JSON.stringify(games.slice(0,18).map(g=>g.answer)),JSON.stringify(expected),'exact authored indices/category IDs');
function open(g){const area=new El(),sub=new El(),results=[];ctx.MG_T.urban175(area,g,sub,r=>results.push(r),[],language==='zh');return {area,sub,results,buttons:()=>area.all('button'),selects:()=>area.all('select')};}
function button(o,action){return o.buttons().find(b=>b.attrs['data-urban-action']===action);}
function answer(o,g,a){
 if(['sort','sequence'].includes(g.mechanic)) a.forEach(i=>o.buttons().find(b=>b.attrs['data-urban-item']===String(i)).click());
 else if(['match','categorize'].includes(g.mechanic)) o.selects().forEach((s,i)=>{s.value=String(a[i]);s.handlers.change?.({target:s});});
 else a.forEach(i=>o.buttons().find(b=>b.attrs['data-urban-item']===String(i)).click());
 button(o,'submit').click();
}
for(const lang of ['zh','en','ja','ko','es']){
 language=lang;
 for(const g of games){
  assert.ok(g.l10n[lang].name); assert.equal(g.l10n[lang].items.length,g.items.length);
  const o=open(g); assert.ok(o.sub.textContent.length>5);
  let a=g.answer;if(g.mechanic==='fill_gap')a=[a];if(g.mechanic==='plan')a=[2];
  answer(o,g,a);assert.deepEqual(o.results,['win'],g.id+' '+lang);
  button(o,'submit').click();assert.deepEqual(o.results,['win'],'completed activity must settle once');
 }
}
// Exercise the same inherited header/skip/result nodes used in the real modal.
for(const lang of ['zh','en','ja','ko','es']){
 language=lang;
 const g=games[2], area=new El(), sub=new El(), overlay=new El(), title=new El('b'), skip=new El('button'), result=new El(), heading=new El('b'), back=new El('button');
 overlay.nodes={'.mghd b':title,'[data-mgskip]':skip,'.mgres':result}; result.nodes={'b':heading,'[data-mgback]':back};area.closest=()=>overlay;
 ctx.MG_T.urban175(area,g,sub,()=>{},[]);
 assert.ok(title.textContent.includes(g.l10n[lang].name));assert.ok(skip.textContent.length>1);
 const o={area,buttons:()=>area.all('button'),selects:()=>area.all('select')};answer(o,g,[g.answer]);
 assert.ok(back.textContent.length>2);assert.ok(heading.textContent.length>1);
 assert.ok(area.all('button').every(b=>b.disabled),'finished controls disabled');
}
language='en';
for(const g of games){
 const o=open(g); for(let n=0;n<3;n++)button(o,'submit').click();
 assert.deepEqual(o.results,['lose'],g.id+' exactly three failed attempts');
}
// Choosing just the final correct mapping must not accept unassigned earlier cards.
for(const g of games.filter(g=>['match','categorize'].includes(g.mechanic))){
 const o=open(g), last=o.selects().at(-1);last.value=String(g.answer.at(-1));last.handlers.change({target:last});
 button(o,'submit').click();assert.deepEqual(o.results,[],g.id+' rejects sparse assignment');
}
const plan=games.find(g=>g.mechanic==='plan');
for(let bits=1;bits<8;bits++){const o=open(plan);answer(o,plan,[0,1,2].filter(i=>bits&(1<<i)));assert.deepEqual(o.results,['win']);}
for(const g of games) for(const id of [g.id,'g_'+g.id]) for(const result of ['win','lose','skip']){
 const th={pk:{flags:{}},love:0,evidence:0};const beats=ctx.mgResult(th,{id,win:[['danger']],lose:[['danger']],skip:[['danger']]},result);
 assert.equal(th.pk.flags['mg_'+g.id+'_'+result],true);
 assert.equal(th.pk.optional_game_results[g.id],result);
 assert.equal(th.love,0);assert.equal(th.evidence,0);assert.ok(!JSON.stringify(beats).includes('danger'));
 assert.ok(JSON.stringify(beats).includes(g.l10n.en.success)||result!=='win');
}
assert.equal(oldCalls,0);assert.deepEqual(ctx.mgResult({},{id:'unrelated'},'win'),['old']);assert.equal(oldCalls,1);

const derived=JSON.parse(fs.readFileSync(path.join(__dirname,'../content/official/miru-urban-secrets-v09/production/additional_games.json'),'utf8'));
assert.equal(derived.length,78);assert.equal(new Set(games.map(g=>g.scene_id)).size,96,'one activity per scene');
for(const story of ['office','friday','ex']) for(let chapter=1;chapter<=16;chapter++){
 const prefix=story+'_c'+String(chapter).padStart(2,'0');assert.equal(games.filter(g=>g.scene_id.startsWith(prefix)).length,2,prefix+' exactly two optional activities');
}
const localeFiles={zh:'zh-CN',en:'en-US',ja:'ja',ko:'ko',es:'es'};
for(const g of derived) for(const [lang,file] of Object.entries(localeFiles)){
 const story=g.scene_id.split('_')[0],base=path.join(__dirname,'../content/official/miru-urban-secrets-v09'),translated=path.join(base,'translations',story,'script.'+file+'.md'),chosen=fs.existsSync(translated)?translated:path.join(base,'source',story,'script.'+file+'.md'),text=fs.readFileSync(chosen,'utf8');
 let scene=text.split('⟦BG|'+g.scene_id+'|')[1].split(/\n# (?:SCENE|CHAPTER|CHOICE)/)[0].replace(/⟦IF\|[\s\S]*?⟦\/IF⟧/g,'');
 const records=scene.split('\n').filter(line=>/^[^#⟦\n]{1,40}：/.test(line));
 for(const card of g.l10n[lang].items) assert.ok(records.some(line=>line===card||line.slice(line.indexOf('：')+1)===card||line.slice(line.indexOf('：')+1)===card.slice(card.indexOf('：')+1)),g.id+' '+lang+' card grounded in unconditional scene');
 assert.ok(g.l10n[lang].instructions);assert.equal(g.max_attempts,3);assert.equal(g.skip_allowed,true);
 if(g.mechanic==='sort') assert.equal(JSON.stringify(g.answer),JSON.stringify([1,2,0]));
 if(g.mechanic==='match') assert.equal(JSON.stringify(g.answer),JSON.stringify([1,0,0]));
 if(g.mechanic==='categorize') assert.equal(JSON.stringify(g.answer),JSON.stringify(['stated','observed','observed']));
}

console.log('urban games: 96 activities × 5 languages, scene provenance, two per chapter, answers, 3-attempt cap, 7 viable plans, isolated win/lose/skip passed');
