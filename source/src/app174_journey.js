/* Imported rescue stories: fixed player identity and scoped cast metadata. */
(function(){'use strict';
const release=w=>JOURNEY_RELEASES.find(r=>r.work_id===w?.community);
function configure(w,r){if(!w?.pack||!r)return;w.pack.nativeV2=1;w.pack.authoredContract=1;w.pack.minRoundsPerChapter=0;w.leads=[];for(const id of w.cast||[]){const c=ch(id),x=r.cast.find(x=>x.name===(c?.n94?.zh||c?.n));if(!x)continue;c.g=x.gender;c.age=x.age;c.romanceable=x.romanceable;S.art[id]=r.assets['char_'+x.name];if(x.romanceable)w.leads.push(id);}if(w.you94){const c=ch(w.you94);c.n='你';c.n94={zh:'你',en:'You'};c.age=r.player_age;c.g='f';c.romanceable=false;}w.pack.endings=r.assets.endings;
function walk(bs){for(const b of bs||[]){const v=b?.[2];if(b?.[0]==='sys'&&b[1]==='scene'&&v){const names=r.assets.scene_present[v.bg94];if(names)v.nativePresent=names.map(n=>(w.cast||[]).find(id=>{const c=ch(id);return (c?.n94?.zh||c?.n)===n;})).filter(Boolean);}if(v&&typeof v==='object'){walk(v.then);walk(v.else);for(const o of v.opts||[])walk(o.then);}}}for(const c of w.pack.chapters){walk(c.beats.zh);for(const o of c.choices||[])walk(o.then?.zh);}}

PARSE.use('journey:metadata',{build(next,doc,as){const out=next(doc,as),w=wd(out?.wid||out),r=JOURNEY_RELEASES.find(r=>r.work_id===OFF94.cur?.id);if(r)configure(w,r);return out;}});
const opened=packOpen;packOpen=function(th){const w=wd(th.wid),r=release(w);if(r)configure(w,r);return opened.apply(this,arguments);};
const prompt=packPrompt;packPrompt=function(th){const out=prompt.apply(this,arguments),r=release(wd(th.wid));if(!r)return out;return out+'\n本作中文。星铃学院的三位灵裔均有成年的人类心智，浪漫互动仅限成年的人形，且不处于照护权力关系中。兽形只用于非性化的诊疗、训练与守护。'+r.you+'唯一可发展恋爱的角色：'+r.cast.filter(c=>c.romanceable).map(c=>c.name).join('、')+'。其余角色只参与工作、友情或冲突。具体关系只依已触发的标记；拒绝不惩罚职业或救援。不输出代码、制作说明和画面提示；不反复解释“没有替你决定”。正文已发生的事件优先，不提前透露真相。';};
if(typeof authoredDialogue142==='function'){const prior=authoredDialogue142;authoredDialogue142=function(th,id){const s=prior.apply(this,arguments),r=release(wd(th.wid)),c=ch(id),x=r?.cast.find(x=>x.name===(c?.n94?.zh||c?.n));return x?s+'\n仅此角色可用的档案，涉及未来章节的内容只用于避免矛盾，未揭示前不可对玩家讲出：\n'+x.bio:s;};}
MG_T.journey_checks=MG_T.bride_cards;
for(const r of JOURNEY_RELEASES)for(const g of r.games)MG100.push(g);
const previousResult=mgResult;mgResult=function(th,d,status){const r=release(wd(th.wid));if(!r?.games.some(g=>g.id===d.id))return previousResult.apply(this,arguments);const receipts=th.pk.journeyGames||(th.pk.journeyGames={});if(receipts[d.id])return [];receipts[d.id]=status;save();return [['n','act',status==='win'?'现场记录已核对，可以继续。':'必要线索仍保留，可以继续。']];};

const setBefore=pkSet;pkSet=function(th,flags){const r=release(wd(th.wid));if(!r)return setBefore.apply(this,arguments);const incoming=Array.isArray(flags)?flags:[flags];th.pk.journey=th.pk.journey||{};const z=th.pk.journey;
if(incoming.some(f=>typeof f==='string'&&f.startsWith('authored~')))z.lastChoice=incoming.slice();const out=setBefore.apply(this,arguments);
for(const f of incoming){if(typeof f!=='string')continue;if(f.startsWith('journey_group~'))for(const key of f.split('~').slice(1))if(!(z.lastChoice||[]).includes(key))delete th.pk.flags[key];if(f==='journey_ending_offer'&&!z.ending)z.phase='select';}return out;};
const resolveBefore=stopResolve;let resolving=false;stopResolve=function(th){if(release(wd(th.wid))&&th.pk.journey?.phase&&!resolving)return;return resolveBefore.apply(this,arguments);};
function finish(th,r,key){const z=th.pk.journey;if(z.ending)return;const prefix=r.slug.startsWith('dont')?'road':'bond';delete th.pk.flags[prefix+'_romance_intent'];delete th.pk.flags[prefix+'_own_way'];th.pk.flags[prefix+(r.ending_keys.includes(key)?'_romance_intent':'_own_way')]=1;z.ending=key;delete z.phase;delete z.candidate;for(const k of Object.keys(r.endings))delete th.pk.flags['journey_end_'+k];th.pk.flags['journey_end_'+key]=1;appendMsg(th,{who:'n',k:'act',txt:r.endings[key],at:Date.now()});resolving=true;try{stopResolve(th,[]);}finally{resolving=false;}save();}
const replyBefore=reply,pending=new Set();reply=async function(th,ctx){const r=release(wd(th.wid)),z=th.pk?.journey;if(!r||!z?.phase||ctx?.kind!=='user'||!ctx.txt||!th.pk.stop)return replyBefore.apply(this,arguments);if(pending.has(th.id))return;pending.add(th.id);try{
const text=String(ctx.txt).trim();if(z.phase==='confirm'){
if(/^(不|否|拒绝|取消|算了|不要|停止)/.test(text)){z.phase='select';delete z.candidate;appendMsg(th,{who:'n',k:'act',txt:'邀约暂缓。你可以改选慢慢了解、独行，或重新说明想联系谁。',at:Date.now()});save();return;}
const answer=await authoredMatch('确认刚才点名对象的这一次交往邀约；只同意会面，不含身体接触。',[{t:{zh:'我明确确认刚才点名对象与具体会面安排'},set:[]},{t:{zh:'我还未决定，先保持开放慢慢了解'},set:[]}],text);if(answer===0)return finish(th,r,z.candidate);if(answer===1)return finish(th,r,'open');
}else{
const opts=r.ending_keys.map((key,i)=>({t:{zh:'点名'+r.assets.leads[i]+'，愿意与其继续交往并安排会面'},set:[]})).concat([{t:{zh:'暂缓关系，保持开放，慢慢了解'},set:[]},{t:{zh:'独行，独立生活，结束追求'},set:[]}]);const n=await authoredMatch('请确认玩家点名的对象；不凭好感或先前合作推定恋爱。',opts,text);if(n===r.ending_keys.length)return finish(th,r,'open');if(n===r.ending_keys.length+1)return finish(th,r,'solo');if(n>=0&&n<r.ending_keys.length){z.candidate=r.ending_keys[n];z.phase='confirm';appendMsg(th,{who:'n',k:'act',txt:r.assets.leads[n]+'回复了你的邀约，愿意按彼此空闲的时间见面。你愿意确认这次安排，还是先慢慢了解？身体接触仍需当时另行同意。',at:Date.now()});save();return;}}
appendMsg(th,{who:'n',k:'act',txt:'请说清希望联系谁、暂缓，或独行；尚未表达的选择保持空白。',at:Date.now()});save();
}finally{pending.delete(th.id);}};
window.JOURNEY_RUNTIME={configure,finish};
})();
