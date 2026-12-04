/* Imported rescue stories: fixed player identity and scoped cast metadata. */
(function(){'use strict';
const release=w=>RESCUE_RELEASES.find(r=>r.work_id===w?.community);
function configure(w,r){if(!w?.pack||!r)return;w.pack.nativeV2=1;w.pack.authoredContract=1;w.pack.minRoundsPerChapter=0;w.leads=[];for(const id of w.cast||[]){const c=ch(id),x=r.cast.find(x=>x.name===(c?.n94?.zh||c?.n));if(!x)continue;c.g=x.gender;c.age=x.age;c.romanceable=x.romanceable;S.art[id]=r.assets['char_'+x.name];if(x.romanceable)w.leads.push(id);}if(w.you94){const c=ch(w.you94);c.n='你';c.n94={zh:'你',en:'You'};c.age=29;c.g='f';c.romanceable=false;}w.pack.endings=r.assets.endings;
function walk(bs){for(const b of bs||[]){const v=b?.[2];if(b?.[0]==='sys'&&b[1]==='scene'&&v){const names=r.assets.scene_present[v.bg94];if(names)v.nativePresent=names.map(n=>(w.cast||[]).find(id=>{const c=ch(id);return (c?.n94?.zh||c?.n)===n;})).filter(Boolean);}if(v&&typeof v==='object'){walk(v.then);walk(v.else);for(const o of v.opts||[])walk(o.then);}}}for(const c of w.pack.chapters){walk(c.beats.zh);for(const o of c.choices||[])walk(o.then?.zh);}}

PARSE.use('rescue:metadata',{build(next,doc,as){const out=next(doc,as),w=wd(out?.wid||out),r=RESCUE_RELEASES.find(r=>r.work_id===OFF94.cur?.id);if(r)configure(w,r);return out;}});
const opened=packOpen;packOpen=function(th){const w=wd(th.wid),r=release(w);if(r)configure(w,r);return opened.apply(this,arguments);};
const prompt=packPrompt;packPrompt=function(th){const out=prompt.apply(this,arguments),r=release(wd(th.wid));if(!r)return out;return out+'\n本作中文。'+r.you+'唯一可发展恋爱的角色：'+r.cast.filter(c=>c.romanceable).map(c=>c.name).join('、')+'。其余角色只参与工作、友情或冲突。具体关系只依已触发的标记；拒绝不惩罚职业或救援。不输出代码、制作说明和画面提示；不反复解释“没有替你决定”。正文已发生的事件优先，不提前透露真相。';};
if(typeof authoredDialogue142==='function'){const prior=authoredDialogue142;authoredDialogue142=function(th,id){const s=prior.apply(this,arguments),r=release(wd(th.wid)),c=ch(id),x=r?.cast.find(x=>x.name===(c?.n94?.zh||c?.n));return x?s+'\n仅此角色可用的档案，涉及未来章节的内容只用于避免矛盾，未揭示前不可对玩家讲出：\n'+x.bio:s;};}
MG_T.rescue_checks=MG_T.bride_cards;
for(const r of RESCUE_RELEASES)for(const g of r.games)MG100.push(g);
const previousResult=mgResult;mgResult=function(th,d,status){const r=release(wd(th.wid));if(!r?.games.some(g=>g.id===d.id))return previousResult.apply(this,arguments);const receipts=th.pk.rescueGames||(th.pk.rescueGames={});if(receipts[d.id])return [];receipts[d.id]=status;save();return [['n','act',status==='win'?'现场记录已核对，可以继续。':'必要线索仍保留，可以继续。']];};
window.RESCUE_RUNTIME={configure};
})();
