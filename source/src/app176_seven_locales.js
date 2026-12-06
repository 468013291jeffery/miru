/* Seven existing stories: presentation locales only; no new requests or game grading. */
(function(){'use strict';
const WORKS=new Set(['w_scmvgzcvbef7c6a40707','w_scmvgzd2sneff0fa38ae','w_scmx3h0jks03c2e42344','w_scmx3h0jlwb3a7cbfefe','w_scmwxs3naq1ce5fa7bc1','w_scmx4utndk7303207b9b','w_scmx4utnche0d1e07001']);
const data=w=>w&&WORKS.has(w.community)?OFF94.assets[w.community]?.seven_l10n:null;
const own=w=>!!(data(w)?.schema===1);
const lang=()=>['zh','en','ja','ko','es'].includes(CL())?CL():'en';
const pick=v=>v&&typeof v==='object'?(v[lang()]||v.en||v.zh||''):v||'';
function configure(w){const d=data(w);if(!d)return;
 for(const id of w.cast||[]){const c=ch(id);if(!c)continue;const canonical=c.l7Canonical||c.n94?.zh||c.n;c.l7Canonical=canonical;const r=d.characters.find(x=>x.canonical===canonical);
  if(r){c.n94={...(c.n94||{}),...r.names,zh:canonical};c.n=pick(r.names)||canonical;for(const k of ['role','looks','pitch'])if(r[k])c[k]={...(typeof c[k]==='object'?c[k]:{zh:c[k]||''}),...r[k]};if(r.binding_bio)c.vibe={...(typeof c.vibe==='object'?c.vibe:{zh:c.vibe||''}),...Object.fromEntries(Object.entries(r.binding_bio).map(([l,t])=>[l,t.slice(0,80)]))};}
  else if(id===w.you94){c.n94={zh:canonical,en:'You',ja:'あなた',ko:'당신',es:'Tú'};c.n=c.n94[lang()];}
 }
 if(w.pack?.endings)for(const [key,e]of Object.entries(w.pack.endings)){for(const field of ['t','txt','line']){const old=e[field];if(old==null)continue;let value={...(typeof old==='object'?old:{zh:old})};for(const l of d.locales){const v=d.endings[l]?.[key]?.[field];if(v!=null)value[l]=typeof v==='object'?(v[l]||v.zh||v.en||''):v;}e[field]=value;}}
 for(const field of ['title','hook','premise','you']){const value={...(typeof w[field]==='object'?w[field]:{zh:w[field]||''})};for(const l of d.locales)if(d.metadata[l]?.[field])value[l]=d.metadata[l][field];w[field]=value;}
}
const merge=off94MergeEn;
off94MergeEn=function(wid,P){const out=merge.apply(this,arguments),w=wd(wid);if(!own(w))return out;configure(w);
 for(const l of ['zh','en','ja','ko','es']){const src=P?.['script'+(l==='zh'?'':'_'+l)];if(!src)continue;const doc=imParse(src);for(let i=0;i<(w.pack.chapters||[]).length;i++){const c=w.pack.chapters[i];c.done163Locales=c.done163Locales||{};c.done163Locales[l]=doc.done163?.[i]||[];}}
 return out;};
const names=off94Names;off94Names=function(){const out=names.apply(this,arguments);for(const w of Object.values(S.mine.worlds||{}))if(own(w))configure(w);return out;};
const open=packOpen;packOpen=function(th){const w=wd(th?.wid);if(own(w))configure(w);const out=open.apply(this,arguments);if(own(w))configure(w);return out;};
// Change only the language label in the existing prompt; this does not initiate any request.
const prompt=packPrompt;packPrompt=function(th){const out=prompt.apply(this,arguments);if(!own(wd(th?.wid)))return out;const name={zh:'Traditional Chinese',en:'English',ja:'Japanese',ko:'Korean',es:'Spanish'}[lang()];return out.replace('本作中文。','Output language: '+name+'. ').replace('《夜名单》：仅中文。','Night List output language: '+name+'. ')+'\nCurrent display and response language: '+name+'. Use localized names; retain all existing identity, knowledge, consent, scoring and ending rules.';};
const title=off94Title,hook=off94Hook;
off94Title=function(w){const d=WORKS.has(w?.id)?(w.A||OFF94.assets[w.id])?.seven_l10n:null;return d?.metadata[lang()]?.title||title.apply(this,arguments);};
off94Hook=function(w){const d=WORKS.has(w?.id)?(w.A||OFF94.assets[w.id])?.seven_l10n:null;return d?.metadata[lang()]?.hook||hook.apply(this,arguments);};
function text(w,source){const d=data(w);if(!d||typeof source!=='string')return source;const exact=d.runtime[source]?.[lang()];if(exact)return exact;
 let out=source;for(const key of Object.keys(d.runtime).filter(k=>k.length>10||(d.runtime_prefixes||[]).includes(k)).sort((a,b)=>b.length-a.length))if(out.includes(key)&&d.runtime[key][lang()])out=out.split(key).join(d.runtime[key][lang()]);
 if(out!==source)for(const c of d.characters)out=out.split(c.canonical).join(pick(c.names)||c.canonical);return out;}
const panel=packPanel;packPanel=function(th){const out=panel.apply(this,arguments),w=wd(th?.wid);return own(w)?text(w,out):out;};
const modes=packModes;packModes=function(w){const out=modes.apply(this,arguments);return own(w)?out.map(m=>({...m,t:text(w,m.t)})):out;};
const append=appendMsg;appendMsg=function(th,m){const w=wd(th?.wid);if(own(w)&&m?.who!=='me'){m={...m};for(const key of ['txt','title','place','time','cap'])if(typeof m[key]==='string')m[key]=text(w,m[key]);}return append.call(this,th,m);};
const ui={zh:{optional:'可選核對：',start:'開始（也可跳過）',input:'輸入編號、配對或意思相同的回答',submit:'提交',unknown:'可以換種說法，也可跳過；必要線索仍會交代。',error:'暫時無法核對，可以重試或跳過。',skip:'跳過'},en:{optional:'Optional check: ',start:'Start (or skip)',input:'Enter a number, a match, or an equivalent answer',submit:'Submit',unknown:'Try another wording or skip. Essential clues remain available.',error:'The check is temporarily unavailable. Retry or skip.',skip:'Skip'},ja:{optional:'任意の確認：',start:'開始する（スキップ可）',input:'番号、組み合わせ、または同じ意味の答えを入力',submit:'送信',unknown:'別の言い方でも、スキップでも構いません。必要な手掛かりは残ります。',error:'現在は確認できません。再試行またはスキップできます。',skip:'スキップ'},ko:{optional:'선택 확인: ',start:'시작하기 (건너뛰기 가능)',input:'번호, 짝 또는 같은 뜻의 답을 입력하세요',submit:'제출',unknown:'다르게 표현하거나 건너뛸 수 있습니다. 필수 단서는 남습니다.',error:'지금은 확인할 수 없습니다. 다시 시도하거나 건너뛰세요.',skip:'건너뛰기'},es:{optional:'Comprobación opcional: ',start:'Empezar (o saltar)',input:'Escribe un número, una pareja o una respuesta equivalente',submit:'Enviar',unknown:'Prueba otra formulación o salta. Las pistas esenciales siguen disponibles.',error:'La comprobación no está disponible. Reintenta o salta.',skip:'Saltar'}};
// Passive text-only localization: do not replace game handlers, specs, answers or the original judge.
function gameText(){const w=wd(S.threads[curT]?.wid),d=data(w);if(!d)return;const u=ui[lang()];for(const overlay of document.querySelectorAll('.mg60')){
 let id=overlay.dataset.l7Game;const content=overlay.textContent||'';
 if(!id)id=Object.keys(d.games).find(k=>[d.games[k].canonical,...Object.values(d.games[k].specs)].some(g=>g.question&&content.includes(g.question)));
 if(!id)continue;overlay.dataset.l7Game=id;const game=d.games[id],g=game.specs[lang()]||game.specs.en;
 const resultLabels={zh:['成功！','差一點……','回到劇情'],en:['You did it!','So close…','Back to the story'],ja:['成功！','あと少し……','物語に戻る'],ko:['성공!','아쉬워요…','이야기로 돌아가기'],es:['¡Lo lograste!','Casi…','Volver a la historia']};
 const pairs=new Map();
 for(const labels of [['成功！','差一点……','回到剧情'],...Object.values(resultLabels)])labels.forEach((old,i)=>pairs.set(old,resultLabels[lang()][i]));
 for(const spec of [game.canonical,...Object.values(game.specs)]){
  for(const prefix of ['可选核查：','可選核查：',...Object.values(ui).map(x=>x.optional)])pairs.set(prefix+spec.question,u.optional+g.question);
  pairs.set(String(spec.options),String(g.options));
 }
 const fixed={start:['开始（也可直接跳过）'],submit:['提交'],unknown:['可以换种说法，也可跳过；必要线索仍会交代。'],error:['暂时没能核对，可以重试或跳过。']};
 for(const [key,raw]of Object.entries(fixed))for(const old of [...raw,...Object.values(ui).map(x=>x[key])])pairs.set(old,u[key]);
 const placeholders=['输入编号、配对或意思相同的回答',...Object.values(ui).map(x=>x.input)];
 for(const node of overlay.querySelectorAll('*')){if(placeholders.includes(node.placeholder))node.placeholder=u.input;
  if(node.childNodes.length===1&&node.firstChild.nodeType===3){const old=node.firstChild.nodeValue,translated=pairs.get(old);if(translated&&translated!==old)node.firstChild.nodeValue=translated;}}
 const skip=overlay.querySelector('[data-mgskip]');if(skip&&skip.textContent!==u.skip+' ›')skip.textContent=u.skip+' ›';
 const hd=overlay.querySelector('.mghd b');if(hd&&hd.textContent!=='🎮 '+pick(game.names))hd.textContent='🎮 '+pick(game.names);
}}
if(typeof MutationObserver==='function'){let queued=false;const observer=new MutationObserver(()=>{if(queued)return;queued=true;queueMicrotask(()=>{queued=false;gameText();});});observer.observe(document.body,{childList:true,subtree:true});}
window.SEVEN_L10N_RUNTIME={own,configure,text,gameText};
})();
