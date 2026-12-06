'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const v33 = require('../api/_v33release');
const fixture = {
  'the-billion-dollar-heiress': { scenes: ['0102','0203','0302','0403','0803','0902'], ids: Array.from({length:6},(_,i) => 'rv3_the_heiress_mg_0'+(i+1)) },
  'everyone-wants-you': { scenes: ['0103','0302','0602','0903','1103','1201'], ids: Array.from({length:6},(_,i) => 'rv3_everyone_ew_g0'+(i+1)) },
  'love-is-illegal': { scenes: ['0103','0402','0901','1001','1201','1402'], ids: ['letters','mementos','melody','archive','appeal','relief'].map(s => 'rv3_love_'+s) },
};
function make(slug) {
  const { scenes, ids } = fixture[slug];
  const chapters = Array.from({length:15},(_,i) => ({n:i+1,md:'# CHAPTER '+(i+1)+'｜Chapter\n# SCENE｜Venue\nNarrator: Segment.'}));
  for (let i=0;i<6;i++) {
    const [ch,sc] = [scenes[i].slice(0,2), scenes[i].slice(2)], id=ids[i];
    chapters[Number(ch)-1].md += '\n⟦BG|bg_c'+ch+'s'+sc+'|Venue⟧\n⟦MG|'+id+'|Localized%20label⟧\n⟦IF|mg_'+id+'_win⟧\nNarrator: Success.\n⟦ELSE⟧\nNarrator: Keep going.\n⟦/IF⟧';
  }
  const rows = Object.fromEntries(['zh',...v33.LOCALES].map(lang=>[lang,{id:lang,title:slug,lang,chapters:structuredClone(chapters)}]));
  rows.zh.config={owner_id:'owner', official_release_slug:slug, en:{title:slug,hook:'Hook'}, hook:'Hook', leads:[{key:'lead',n:'Lead'}], ...Object.fromEntries(v33.LOCALES.map(lg=>[lg+'_sid',lg]))};
  rows.zh.orient='bg';
  return rows;
}
for (const slug of Object.keys(fixture)) {
  const rows = make(slug), good = v33.audit(rows.zh,rows);
  assert.deepEqual(good.errors,[]);
  assert.match(good.fingerprint,/^[a-f0-9]{64}$/);
  assert(v33.hasSlug(slug));
  const first = Number(fixture[slug].scenes[0].slice(0,2))-1;
  const scenarios = [
    [r => {r.en.chapters[first].md += '\n⟦MG|'+fixture[slug].ids[0]+'⟧';}, '最多一个'],
    [r => {r.en.chapters[first].md=r.en.chapters[first].md.replace('⟦ELSE⟧','');}, '赢输'],
    [r => {r.ko.chapters[first].md=r.ko.chapters[first].md.replace(/⟦BG\|[^|]+/,'⟦BG|bg_c01s99');}, '未绑定'],
    [r => {r.es.chapters[first].md=r.es.chapters[first].md.replace(/⟦MG\|[^⟧]+⟧/,'⟦MG|unsupported⟧');}, '未注册'],
    [r => {r.zh.config.en_sid='ja';}, '独立'],
    [r => {r.ja.lang='en';}, '独立'],
    [r => {r.en.chapters.pop();}, '15 章'],
    [r => {r.zh.lang='en';}, '中文主稿'],
  ];
  for (const [mutate,label] of scenarios) {
    const r=make(slug); mutate(r); const fail=v33.audit(r.zh,r);
    assert(fail.errors.some(e=>e.includes(label)),JSON.stringify(fail));
    assert.equal(fail.fingerprint,null);
  }
  rows.es.chapters.at(-1).md+='\nNarrator: Revised after approval.';
  assert.notEqual(v33.audit(rows.zh,rows).fingerprint,good.fingerprint);
}
assert(!v33.hasSlug('legacy')); assert(!v33.hasSlug('__proto__'));
assert(v33.roleCanAssign('owner') && v33.roleCanAssign('admin'));
assert(!v33.roleCanAssign('writer') && !v33.roleCanAssign('reviewer'));

async function routes() {
  const rows=make('everyone-wants-you');
  rows.legacy={id:'legacy',title:'Old work',lang:'zh',config:{owner_id:'writer'},chapters:rows.zh.chapters};
  let role='owner', inserts=0, work=null;
  const query=async (stmt,args) => {
    if (/^SELECT value FROM config/.test(stmt)) return [];
    if (/^SELECT (\*|id, title, lang, chapters|title, chapters|chapters) FROM scripts WHERE id=/.test(stmt)) return rows[args[0]] ? [rows[args[0]]] : [];
    if (stmt.startsWith('INSERT INTO scripts')) { inserts++; return []; }
    if (stmt.startsWith('UPDATE scripts SET qa=')) {
      rows[args[0]].qa=JSON.parse(args[1]); rows[args[0]].review=JSON.parse(args[2]); return [];
    }
    if (stmt.startsWith('UPDATE scripts SET review=')) {
      rows[args[0]].review=JSON.parse(args[1]); return [rows[args[0]]];
    }
    if (/^SELECT pack.*FROM works/.test(stmt)) return [];
    if (stmt.startsWith('INSERT INTO works')) {work={id:args[0],pack:JSON.parse(args[7])};return [];}
    if (stmt.startsWith('UPDATE scripts SET status=') || stmt.startsWith('UPDATE scripts SET work_id=')) return [];
    if (stmt.startsWith('INSERT INTO script_versions')) return [];

    throw new Error('Unmodeled SQL in fixture: '+stmt.slice(0,150));
  };
  const lib={wrap:x=>x,cors:()=>true,db:async()=>query,jsonBody:x=>x.body,whoAdmin:async()=>({id:role,role,name:role}),can:()=>true,audit:()=>{},safety:([md])=>md.includes('SYNTHETIC_SCREENING_FAILURE')?['screening']:[],newId:()=> 'sc_fixture',bad:(res,msg,status=400)=>{res.status=status;res.body={error:msg};},send:(res,status,body)=>{res.status=status;res.body=body;}};
  const mockRequire=x=>{
    if (x==='./_lib') return lib;
    if (x==='./_v33release') return v33;
    if (x==='./_dslqa') return {dslQA:()=>({ok:true,err:[],warn:[],stats:{},perCh:[{n:1,mg:1}]})};
    if (x==='./_stylecheck') return {checkDsl:()=>({err:[],warn:[]})};
    if (['./_geo','./_ledger','./_transcript'].includes(x)) return {};
    throw new Error('Unmodeled require: '+x);
  };
  const mod={exports:{}};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../api/admin.js'),'utf8'),{require:mockRequire,module:mod});
  const req=async (op, extra={})=>{const res={};await mod.exports({method:'POST',query:{r:'script'},body:{id:'zh',op,...extra}},res);return res;};
  const slug={official_release_slug:'everyone-wants-you'};
  role='writer'; assert.equal((await req('create',{title:'Unauthorized',config:slug})).status,403);
  role='reviewer'; assert.equal((await req('create',{title:'Unauthorized',config:slug})).status,403);
  role='owner'; assert.equal((await req('create',{title:'Authorized',config:slug})).status,200); assert.equal(inserts,1);
  assert.equal((await req('save',{id:'legacy',patch:{config:slug}})).status,400);
  const old=await req('autoreview',{id:'legacy'});
  assert(old.body.err.some(e=>e.includes('要求每章 2 个')));
  assert.equal((await req('autoreview')).body.ok,true);
  assert.equal((await req('publish',{force:true})).status,400); assert.equal(work,null);
  const originalKo=rows.ko.chapters[14].md;
  rows.ko.chapters[14].md+='\nNarrator: Not approved.';
  assert.equal((await req('publish')).status,400); assert.equal(work,null);
  rows.ko.chapters[14].md=originalKo;
  const originalEn=rows.en.chapters[14].md;
  rows.en.chapters[14].md+='\nNarrator: SYNTHETIC_SCREENING_FAILURE.';
  assert.equal((await req('autoreview')).body.ok,false);
  rows.en.chapters[14].md=originalEn;
  const approved=await req('autoreview');
  assert.equal(approved.body.ok,true);
  await req('save',{patch:{review:approved.body.review}});
  assert.equal((await req('publish')).status,400); assert.equal(work,null);
  assert.equal((await req('autoreview')).body.ok,true);
  const publish=await req('publish');
  assert.equal(publish.status,200,JSON.stringify(publish));
  assert.equal(work.pack.rules,'v3.3');
  assert.equal(work.pack.official,true);
  assert([...v33.LOCALES].every(lg=>Boolean(work.pack['script_'+lg])));
}
routes().then(()=>console.log('v3.3 review policy: three schedules and route regressions passed')).catch(e=>{console.error(e);process.exitCode=1;});
