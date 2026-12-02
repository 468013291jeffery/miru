const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const file=path.resolve(__dirname,'../source/src/app175_urban_secrets.js');
assert(fs.existsSync(file),'urban bindings module must exist');
const langs=['zh','en','ja','ko','es'];
const scene=()=>['sys','scene',{bg94:'urban_scene',nativePresent:['stale']}];
const w={id:'urban',community:'arbitrary-content-id',cast:['you','a','r','temp'],pack:{chapters:[{beats:{zh:[scene()]},choices:[{then:{zh:[scene()]}}]}]}};
const other={id:'legacy',community:'old-v22-id',cast:['old'],pack:{chapters:[]}};
const chars={you:{n:'你'},a:{n:'Adrian',n94:{zh:'Adrian',en:'Adrian'}},r:{n:'Rachel'},temp:{n:'接待员'},old:{n:'Legacy'}};
const data={schema:1,characters:[{canonical:'Adrian',names:{zh:'艾德里安',en:'Adrian',ja:'エイドリアン',ko:'에이드리언',es:'Adrian'},romanceable:true,voice:'urban_a',age:34,gender:'m',public_role:{zh:'策划',en:'Planner'},voice_and_boundaries:'Ask before touching.',psychology:'FUTURE_SECRET',knowledge_timeline:'FUTURE_SECRET'}, {canonical:'Rachel',names:{zh:'瑞秋',en:'Rachel'},romanceable:false,voice:'urban_r',public_role:{en:'Partner'},voice_and_boundaries:'Work comes first.'},{canonical:'接待员',names:{zh:'接待员',en:'Receptionist'},romanceable:false,public_role:{en:'Receptionist'},voice_and_boundaries:'Professional.'}],player:{age:32,occupation:'creative director',appearance:'brown hair',boundaries:'The player decides.'},final_flags:{ending_no:{intent:'decline',effect:'No further contact.'},ending_yes:{intent:'date',effect:'Ask for fresh consent.'}}};
let mergeFinished=false;
const hooks={},worlds={urban:w,legacy:other};
const ctx=vm.createContext({console,window:{},S:{lang:'zh',mine:{chars,worlds},threads:{}},OFF94:{assets:{[w.community]:{urban_v09:data,leads:['Adrian'],scene_present:{urban_scene:['Rachel'],alone:[]},bgm_urban_quiet:'/urban.mp3',sfx_urban_phone:'/phone.mp3'}}},PARSE:{use:(key,h)=>hooks[key]=h},wd:id=>worlds[id],ch:id=>chars[id],CL:()=>ctx.S.lang,off94Names:()=>{for(const c of Object.values(chars))if(c.n94)c.n=c.n94[ctx.S.lang]||c.n94.en;},off94MergeEn:(wid,P)=>{for(const lang of langs){w.pack.chapters[0].beats[lang]=[scene(),['sys','if',{then:[scene()],else:[['sys','scene',{bg94:'alone'}]],opts:[{then:[scene()]}]}]];}w.pack.chapters[0].done163Locales={en:['old']};mergeFinished=true;return 'merged';},imParse:src=>{assert(mergeFinished,'DONE locale hydration must run after the locale merge');return {done163:[[src]]};},castCardFace:()=> 'BASE_PRIVATE_FUTURE_SECRET',packPrompt:()=> 'shared native scene prompt',pkDirective:(th,b)=>{if(!th.hold)th.pk.q.shift();return !th.hold;},mgResult:()=>['shared result'],SFX100:[],SFX_FILES:{},BGM_MOODS:{},renderChat:()=> 'rendered'});
vm.runInContext(fs.readFileSync(file,'utf8'),ctx);
const bind=hooks['urban-secrets-v09:bindings'];assert(bind,'registered scoped parser bindings');
assert.equal(bind.build(()=>({wid:'urban'}),{},'你').wid,'urban');
assert.equal(w.pack.nativeV2,1);assert.equal(chars.a.romanceable,true);assert.equal(chars.r.romanceable,false);assert.equal(chars.a.voiceId,'urban_a');assert.equal(chars.a.n,'艾德里安');assert.equal(chars.a.n94.zh,'Adrian','canonical source key remains stable for locale remapping');assert.deepEqual([...w.leads],['a']);
assert.equal(ctx.window.BGM_FILES.urban_quiet,'/urban.mp3');assert.equal(ctx.SFX_FILES.urban_phone,'/phone.mp3');ctx.off94Names();assert.equal(ctx.SFX100.length,1,'reconfiguration cannot duplicate SFX');
const P=Object.fromEntries(langs.map(l=>['script'+(l==='zh'?'':'_'+l),'done-'+l]));
assert.equal(ctx.off94MergeEn('urban',P),'merged');
for(const lang of langs){const c=w.pack.chapters[0];assert.equal(c.done163Locales[lang][0],'done-'+lang);const beats=c.beats[lang];assert.deepEqual([...beats[0][2].nativePresent],['r']);assert.deepEqual([...beats[1][2].then[0][2].nativePresent],['r']);assert.deepEqual([...beats[1][2].else[0][2].nativePresent],[]);assert.deepEqual([...beats[1][2].opts[0].then[0][2].nativePresent],['r']);}
assert.deepEqual([...w.pack.chapters[0].choices[0].then.zh[0][2].nativePresent],['r']);
const th={wid:'urban',pk:{flags:{ending_no:1,ending_yes:0,unrelated:1}}};
for(const [lang,label] of [['zh','Simplified Chinese'],['en','English'],['ja','Japanese'],['ko','Korean'],['es','Spanish']]){ctx.S.lang=lang;ctx.off94Names();assert.equal(chars.a.n,data.characters[0].names[lang]);const card=ctx.castCardFace(th,'a');assert(card.includes(chars.a.n));assert(card.includes('Ask before touching.'));assert(!card.includes('FUTURE_SECRET'));const prompt=ctx.packPrompt(th);assert(prompt.includes('shared native scene prompt'));assert(prompt.includes(label));assert(prompt.includes('creative director'));assert(prompt.includes('ending_no'));assert(!prompt.includes('ending_yes'));assert(!prompt.includes('FUTURE_SECRET'));}
assert(ctx.castCardFace(th,'r').includes('not a romance route'));assert.equal(ctx.castCardFace({wid:'legacy'},'old'),'BASE_PRIVATE_FUTURE_SECRET');assert.equal(ctx.packPrompt({wid:'legacy'}),'shared native scene prompt');assert.deepEqual(ctx.mgResult(th),['shared result']);
ctx.off94MergeEn('urban',{script_en:'replacement'});assert.equal(w.pack.chapters[0].done163Locales.en[0],'replacement');
// Exercise the shipped mod196 wrapper: locale builds use temporary actor ids,
// then merge and delete those temporary worlds before urban metadata binds.
const discfix=fs.readFileSync(path.resolve(__dirname,'../source/src/app144_discfix.js'),'utf8');
const at=discfix.indexOf('  const LANGS = ["ja", "ko", "es"];',discfix.indexOf('/* ===== mod196'));
const end=discfix.indexOf('})();',at);
const actualMod196='(function () {\n'+discfix.slice(at,end)+'})();';
const w2=JSON.parse(JSON.stringify(w));w2.pack.chapters[0].done163Locales={zh:['old'],en:['old']};
let second;
const ctx2=vm.createContext({console,window:{},S:{lang:'ja',mine:{chars:JSON.parse(JSON.stringify(chars)),worlds:{urban:w2}},art:{},works:[]},OFF94:ctx.OFF94,PARSE:{use:()=>{}},CL:()=>second.S.lang,wd:id=>second.S.mine.worlds[id],ch:id=>second.S.mine.chars[id],save:()=>{},off94Names:()=>{},off94MergeEn:()=> 'base',castCardFace:()=> 'secret',packPrompt:()=> '',imParse:src=>({chapters:[{}],done163:[[src]],pov:'you'}),imBuild:()=>{const id='temporary',actor='temporary_r';second.S.mine.chars[actor]={n:'Rachel',n94:{zh:'Rachel',en:'Rachel'}};second.S.mine.worlds[id]={id,cast:[actor],pack:{chapters:[{beats:{zh:[scene(),[actor,'say','localized dialogue']]}}]}};return {wid:id};}});
second=ctx2;
vm.runInContext(actualMod196,ctx2);
vm.runInContext(fs.readFileSync(file,'utf8'),ctx2);
ctx2.off94MergeEn('urban',P);
assert.equal(ctx2.window.__mod196,1);
for(const lang of ['ja','ko','es']){assert.equal(w2['l196_'+lang],1);assert.equal(w2.pack.chapters[0].beats[lang][1][0],'r','mod196 resolves temporary actors with canonical speaker keys');assert.deepEqual([...w2.pack.chapters[0].beats[lang][0][2].nativePresent],['r']);assert.equal(w2.pack.chapters[0].done163Locales[lang][0],'done-'+lang);}
assert.equal(ctx2.S.mine.worlds.temporary,undefined);
console.log('urban bindings: five locales, nested scene presence, public cards, player identity, ending flags, media and legacy isolation passed');

// Actual late-loaded wrappers must observe consumed scene beats even though the
// original PKREG chain was already installed before native_v2 registered.
const liveBeat=['sys','scene',{place:'Meeting room',time:'09:00',nativePresent:['r']}];
const liveTh={wid:'urban',addr:'a',present:['a'],pk:{q:[liveBeat]}};
assert.equal(ctx.pkDirective(liveTh,liveBeat),true);assert.deepEqual([...liveTh.present],['r']);assert.equal(liveTh.addr,null);assert.equal(liveTh.pk.nativeScene.place,'Meeting room');
const held={wid:'urban',hold:true,present:['a'],pk:{q:[liveBeat]}};ctx.pkDirective(held,liveBeat);assert.equal(held.pk.nativeScene,undefined,'held scene cannot advance presence');
const legacy={wid:'legacy',present:['old'],pk:{q:[liveBeat]}};ctx.pkDirective(legacy,liveBeat);assert.deepEqual(legacy.present,['old']);assert.equal(legacy.pk.nativeScene,undefined);
