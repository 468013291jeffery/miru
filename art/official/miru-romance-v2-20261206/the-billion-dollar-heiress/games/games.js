"use strict";
(function(){
const data=[
{id:"heiress_mg_01",scene:"bg_c01s02",event:"heiress_01",name:"Chair at the Head",place:"Boardroom · 11:00",kind:"order",brief:"Sort four steps into a safe handover sequence. Inventory must follow the temporary hold; independent review comes before any decision. The decision is always yours.",items:["Sign-off decision","Independent review","Temporary hold","Inventory disclosure"],answer:["Temporary hold","Inventory disclosure","Independent review","Sign-off decision"],success:"The handover is ready for your decision. Nothing has been signed."},
{id:"heiress_mg_02",scene:"bg_c02s03",event:"heiress_02",name:"The Anonymous Ledger",place:"Estate study · 20:00",kind:"match",brief:"Match each clue to the record that could verify it. A match is not proof of who made the payments.",rows:[["Payments over ten years","Transfer register"],["Who was paid","Rent receipts"],["When the trust began","Trust deed"],["Envelope origin","Estate stationery log"]],success:"The audit packet is ready. The payer remains redacted."},
{id:"heiress_mg_03",scene:"bg_c03s02",event:"heiress_03",name:"Keep the Deal Separate",place:"Corporate negotiation room · 13:00",kind:"sort",brief:"Route each card to the deal file or the private file. Breakfast can never change the price of a business deal.",labels:["Deal file","Private file"],rows:[["Independent valuation",0],["Dinner invitation",1],["Debt schedule",0],["Breakfast plans",1],["Acquisition proposal",0],["Personal note",1]],success:"The deal and Julian’s personal invitation are now separate."},
{id:"heiress_mg_04",scene:"bg_c04s03",event:"heiress_04",name:"Signs on the Frame",place:"Gallery back room · 17:00",kind:"memory",brief:"Turn over two archive tiles at a time to pair the symbols from the gallery register and the back of the frame.",items:["Pendant","Frame","Canvas","Receipt"],success:"You matched the archive symbols. The pendant emblem has an independent lead."},
{id:"heiress_mg_05",scene:"bg_c08s03",event:"heiress_08",name:"After the Masquerade",place:"Museum lounge · 21:15",kind:"audit",brief:"Choose the records you can preserve as evidence. A record must be a directly obtained document with provenance; set rumor and guesses aside.",rows:[["Dated meeting agenda lawfully obtained by Maya",1],["Unnamed guest’s guess about the meeting",0],["Copy of the resolution draft with archive reference",1],["A party photo with no context",0],["Undated retelling by an unknown source",0]],success:"You preserved two traceable records without treating guesses as facts."},
{id:"heiress_mg_06",scene:"bg_c09s02",event:"heiress_09",name:"An Apology on the Record",place:"Restructuring hearing room · 15:00",kind:"budget",brief:"Allocate five review hours. Verify evidence for at least two hours; reserve one or more each for workers’ testimony and independent review. Use the entire window.",items:["Evidence","Workers’ testimony","Independent review"],success:"Your hearing agenda protects time for evidence, workers, and independent review. It does not commit funds."}
];
const app=document.getElementById("app");
const h=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
const b=(text,handler,opts={})=>{const n=h("button",text,opts.cls||"tile");n.type="button";if(opts.pressed!==undefined)n.setAttribute("aria-pressed",String(opts.pressed));n.disabled=!!opts.disabled;n.addEventListener("click",handler);return n};
const canonical=d=>({gameId:d.id,eventId:d.event,sceneId:d.scene});
function playBrain(d){return {order:[],matches:{},left:null,sort:{},opened:[],matched:[],moves:0,chosen:[],budget:[0,0,0],result:null,locked:false};}
function check(d,s){
 if(d.kind==="order")return s.order.join("|")===d.answer.join("|");
 if(d.kind==="match")return d.rows.every(([k,v])=>s.matches[k]===v);
 if(d.kind==="sort")return d.rows.every(([k,v])=>s.sort[k]===v);
 if(d.kind==="memory")return s.matched.length===d.items.length;
 if(d.kind==="audit")return d.rows.every(([k,v])=>s.chosen.includes(k)===!!v);
 if(d.kind==="budget")return s.budget[0]>=2&&s.budget[1]>=1&&s.budget[2]>=1&&s.budget.reduce((a,z)=>a+z,0)===5;
 return false;
}
if(typeof module!=="undefined"&&module.exports)module.exports={data,playBrain,check};
const params=new URLSearchParams(location.search), d=data.find(x=>x.id===params.get("game"));
if(!d){const H=h("div",undefined,"hero");H.append(h("div","Six optional mini-games","eyebrow"),h("h1","Make the estate yours"),h("p","No mini-game changes your money, relationships or story choices. Play in any order from this preview.","muted"));app.append(H);const list=h("div",undefined,"grid");data.forEach(g=>{const a=h("a",undefined,"game-link");a.href="?game="+g.id;a.append(h("small",g.place),h("strong",g.name));list.append(a)});app.append(list);return}
const frag=document.getElementById("card").content.cloneNode(true);frag.querySelector(".eyebrow").textContent=d.place;frag.querySelector("h1").textContent=d.name;frag.querySelector(".brief").textContent=d.brief;app.append(frag);
const board=document.getElementById("board"), feedback=document.getElementById("feedback"), reset=document.getElementById("reset"), finish=document.getElementById("finish"), skip=document.getElementById("skip");
let s,token=0;
const deck=["Pendant","Receipt","Canvas","Frame","Receipt","Frame","Pendant","Canvas"];
function sound(name){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const a=new Audio("../sfx/"+name+".wav");a.volume=.26;const p=a.play();if(p)p.catch(()=>{});}
function announce(t,good){feedback.textContent=t;feedback.className=good?"good":"warn";}
function result(status){s.result=status;finish.hidden=false;announce(status==="complete"?d.success:"You can continue without completing this activity.",status==="complete");sound(status==="complete"?"heiress_sfx_success":"heiress_sfx_paper");render();}
function returnResult(status){
 let detail={...canonical(d),status,moves:s.moves,flag:status==="complete"?d.id+"_complete":null};
 const name="miru:minigame:result";
 document.dispatchEvent(new CustomEvent(name,{detail}));
 if(parent!==window)parent.postMessage({type:name,...detail},"*");
 else {const row=h("p",status==="complete"?"Result ready. ":"Left without changing story progress.","good");const link=h("a","View all mini-games");link.href="index.html";row.append(link);feedback.replaceChildren(row);}
}
reset.onclick=()=>{
 token++;s=playBrain(d);finish.hidden=true;feedback.replaceChildren();render();
};skip.onclick=()=>{if(s.result!=="complete")s.result="skipped";returnResult(s.result);};finish.onclick=()=>returnResult(s.result||"skipped");
const collection=(cls="grid")=>h("div",undefined,cls);
function render(){
 board.replaceChildren();
 const locked=s.result==="complete"; const tap=()=>{s.moves++;sound("heiress_sfx_paper");};
 if(d.kind==="order"){
   board.append(h("p","Sequence: "+(s.order.join(" → ")||"nothing selected"),"progress"));
   const list=collection("list");d.items.forEach(k=>list.append(b(k,()=>{tap();s.order.push(k);render();},{pressed:s.order.includes(k),disabled:locked||s.order.includes(k)})));board.append(list);
   board.append(b("Undo last step",()=>{s.order.pop();render();},{cls:"secondary",disabled:locked||!s.order.length}));
 }
 if(d.kind==="match"){
   const list=collection();d.rows.forEach(([k])=>{const n=b(k,()=>{tap();s.left=k;render();},{pressed:s.left===k,disabled:locked||!!s.matches[k]});if(s.matches[k])n.append(h("span",s.matches[k],"slot"));list.append(n);});
   ["Trust deed","Estate stationery log","Transfer register","Rent receipts"].forEach(v=>list.append(b(v,()=>{if(!s.left)return;tap();s.matches[s.left]=v;s.left=null;render();},{disabled:locked||!s.left||Object.values(s.matches).includes(v)})));
   board.append(list,b("Clear matches",()=>{s.matches={};s.left=null;render();},{cls:"secondary",disabled:locked}));
 }
 if(d.kind==="sort"){
   d.rows.forEach(([k])=>{const row=h("div",undefined,"row");row.append(h("span",k));d.labels.forEach((label,i)=>row.append(b(label,()=>{tap();s.sort[k]=i;render();},{pressed:s.sort[k]===i,disabled:locked})));board.append(row);});
 }
 if(d.kind==="memory"){
   board.append(h("p",s.matched.length+" of "+d.items.length+" pairs · "+s.moves+" turns","progress"));
   const list=collection("grid memory");deck.forEach((v,i)=>{
    const shown=s.opened.includes(i)||s.matched.includes(v);
    const n=b(shown?v:"◇",()=>{s.opened.push(i);s.moves++;sound("heiress_sfx_paper");
     if(s.opened.length===2){const [a,z]=s.opened;if(deck[a]===deck[z]){s.matched.push(deck[a]);s.opened=[];if(check(d,s)){result("complete");return;}}else{const stamp=token;s.locked=true;setTimeout(()=>{if(token===stamp){s.opened=[];s.locked=false;render();}},750);}}
     render();},{pressed:shown,disabled:locked||shown||s.locked});
    n.setAttribute("aria-label",shown?v:"Face-down tile "+(i+1));list.append(n);});
   board.append(list);
 }
 if(d.kind==="audit"){
   const list=collection("list");d.rows.forEach(([k])=>list.append(b(k,()=>{tap();s.chosen=s.chosen.includes(k)?s.chosen.filter(v=>v!==k):[...s.chosen,k];render();},{pressed:s.chosen.includes(k),disabled:locked})));board.append(list);
 }
 if(d.kind==="budget"){
   const total=s.budget.reduce((a,z)=>a+z,0);board.append(h("p","Hours used: "+total+" / 5","progress numbers"));
   d.items.forEach((k,i)=>{const row=h("div",undefined,"row");row.append(h("span",k+" · "+s.budget[i]+"h"));[[-1,"−"],[1,"+"]].forEach(([delta,l])=>{const n=b(l,()=>{tap();s.budget[i]+=delta;render();},{disabled:locked||(delta<0?s.budget[i]===0:total===5)});n.setAttribute("aria-label",(delta>0?"Add":"Remove")+" one hour for "+k);row.append(n)});board.append(row);});
 }
 if(d.kind!=="memory"&&!locked){
   const row=h("div",undefined,"toolbar");row.append(b("Check my work",()=>{if(check(d,s)){result("complete");}else announce("Not quite. Review the instructions, or use Back to story to skip.",false);},{cls:""}));board.append(row);
 }
}
reset.onclick();
})();
