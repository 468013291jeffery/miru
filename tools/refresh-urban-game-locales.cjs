'use strict';
// Refresh only derived activities against the exact prose chosen for deployment.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const base=path.join(__dirname,'../content/official/miru-urban-secrets-v09');
const locales={zh:'zh-CN',en:'en-US',ja:'ja',ko:'ko',es:'es'};
const narrators=new Set(['旁白','Narrator','ナレーター','내레이션','Narrador','Narración']);
const narrativeLabel={zh:'旁白记录',en:'Narrative record',ja:'語りの記録',ko:'서술 기록',es:'Registro narrativo'};
const file=path.join(base,'production/additional_games.json');
const games=JSON.parse(fs.readFileSync(file,'utf8'));
function scenes(filename){
 const text=fs.readFileSync(filename,'utf8'), result=new Map();
 for(const m of text.matchAll(/⟦BG\|([^|]+)\|([^⟧]+)⟧([\s\S]*?)(?=\n# SCENE|\n# CHAPTER|\n# CHOICE|$)/g)){
  const body=m[3].replace(/⟦IF\|[\s\S]*?⟦\/IF⟧/g,'');
  const records=body.split('\n').filter(s=>/^[^#⟦\n]{1,40}：/.test(s)).map(s=>{
   const p=s.indexOf('：'), speaker=s.slice(0,p);return {speaker:narrators.has(speaker)?'narrator':speaker,text:s.slice(p+1)};
  });result.set(m[1],{title:m[2],records});
 }return result;
}
const scripts=new Map();
for(const story of ['office','friday','ex']) for(const [lang,locale] of Object.entries(locales)){
 const derived=path.join(base,'translations',story,'script.'+locale+'.md');
 const source=fs.existsSync(derived)?derived:path.join(base,'source',story,'script.'+locale+'.md');
 scripts.set(story+'|'+lang,{source,scenes:scenes(source)});
}
for(const g of games){
 const story=g.scene_id.split('_')[0];g.provenance.localized_scripts={};
 for(const lang of Object.keys(locales)){
  const script=scripts.get(story+'|'+lang), scene=script.scenes.get(g.scene_id), t=g.l10n[lang];
  assert.ok(scene,g.id+' '+lang+' missing scene');
  const records=scene.records;
  if(g.mechanic==='sort'){
   assert.ok(records.length>=3,g.id+' '+lang+' needs three scene records');
   t.items=[2,0,1].map(i=>(records[i].speaker==='narrator'?narrativeLabel[lang]:records[i].speaker)+'：'+records[i].text);
  }else{
   const spoken=records.find(r=>r.speaker!=='narrator'),observed=records.filter(r=>r.speaker==='narrator');
   assert.ok(spoken&&observed.length>=2,g.id+' '+lang+' needs dialogue and two narrative records');
   t.items=[spoken.text,observed[0].text,observed[1].text];
   if(g.mechanic==='match')t.choices=[narrativeLabel[lang],spoken.speaker];
  }
  // Keep the established localized activity suffix, feedback, and instructions.
  t.name=scene.title+' · '+t.name.split(' · ').slice(1).join(' · ');
  g.provenance.localized_scripts[lang]=path.relative(base,script.source);
 }
 g.name=g.l10n.zh.name;g.items=g.l10n.zh.items;
 if(g.mechanic==='match')g.targets=g.l10n.zh.choices;
}
const dataFile=path.join(__dirname,'../source/src/app175_urban_games_data.js');
const dataText=fs.readFileSync(dataFile,'utf8'),marker='window.URBAN175_GAMES = ',start=dataText.indexOf(marker);
assert.ok(start>=0,'Data assignment missing');
const originalData=JSON.parse(dataText.slice(start+marker.length).trim().replace(/;$/,''));
const original18=originalData.slice(0,18);assert.ok(original18.every(g=>!g.production_derived));
assert.equal(games.length,78);assert.equal(new Set(games.map(g=>g.id)).size,78);
fs.writeFileSync(file,JSON.stringify(games,null,2)+'\n');
fs.writeFileSync(dataFile,dataText.slice(0,start)+marker+JSON.stringify([...original18,...games],null,2)+';\n');
console.log('Refreshed 78 derived activities against preferred deployed translations; original 18 preserved.');
