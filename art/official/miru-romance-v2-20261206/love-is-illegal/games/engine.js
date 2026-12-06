(() => {
"use strict";
const same=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
function solve(g,input){
  if(g.type==="order"||g.type==="melody") return same(input,g.correct);
  if(g.type==="form") return same([...input].sort(),[...g.correct].sort());
  if(g.type==="match") return g.left.every(([id])=>input[id]===id)&&new Set(Object.values(input)).size===g.left.length;
  if(g.type==="compare") return g.rows.every(([id,,,,truth])=>input[id]===truth);
  if(g.type==="budget") return g.rows.every(([id,,min])=>Number(input[id])>=min)&&g.rows.reduce((sum,[id])=>sum+Number(input[id]||0),0)<=g.limit;
  return false;
}
function mount(g,id){
  const el=(t,txt,cls)=>{const n=document.createElement(t);if(txt!=null)n.textContent=txt;if(cls)n.className=cls;return n;};
  const q=id=>document.getElementById(id);
  const score=q("score"), body=q("board"), hint=q("hint");
  let state, active=null, audio, done=false;
  const btn=(txt,fn,pressed)=>{let b=el("button",txt);b.type="button";b.addEventListener("click",fn);if(pressed!=null)b.setAttribute("aria-pressed",String(pressed));return b;};
  const p=(s)=>el("p",s,"tiny");
  const report=(msg,kind="")=>{score.textContent=msg;score.dataset.kind=kind;};
  const action=(evt)=>{if(done)return;done=true;document.dispatchEvent(new CustomEvent("miru:minigame",{detail:{gameId:"eden_"+id, eventId:g.event, sceneId:g.scene, result:evt, required:false}}));if(window.parent!==window)window.parent.postMessage({type:"miru:minigame",gameId:"eden_"+id,eventId:g.event,sceneId:g.scene,result:evt,required:false},"*");};
  const init=()=>{state=["order","melody","form"].includes(g.type)?[]:{};active=null;done=false;report("");render();};
  const allKeys=(e,k)=>Object.hasOwn(e,k);
  function render(){
    body.replaceChildren();
    if(g.type==="order"||g.type==="form"||g.type==="melody"){
      const a=el("div",null,"controls");
      if(g.type==="melody")a.append(btn("▶ Play Oliver's phrase",()=>g.correct.forEach((v,i)=>tone(v,i*.34))));
      for(const [key,title] of g.entries) a.append(btn(title,()=>{if(g.type==="melody"){if(state.length>=g.correct.length)return;tone(key);state.push(key);}else if(state.includes(key))state=state.filter(i=>i!==key);else state.push(key);render();},g.type==="melody"?null:state.includes(key)));
      body.append(a);
      const labels=Object.fromEntries(g.entries);
      if(g.type==="melody")body.append(p("Printed guide: "+g.correct.join(" · ")));
      body.append(p("Your selection: "+(state.map(i=>labels[i]).join(" → ")||"None")));
      if(state.length)body.append(btn("Undo last",()=>{state.pop();render();}));
    } else if(g.type==="match"){
      const grid=el("div",null,"pairs");
      const left=el("section"),right=el("section");
      left.append(el("h2","Photographs"));
      right.append(el("h2","Public records"));
      for(const [key,label] of g.left)left.append(btn(label+(state[key]?" ✓":""),()=>{active=key;render();},active===key));
      for(const [key,label] of g.right)right.append(btn(label,()=>{if(!active){report("Select a photograph first.");return;}for(const k of Object.keys(state)){if(state[k]===key)delete state[k];}state[active]=key;active=null;report("");render();},Object.values(state).includes(key)));
      for(const [k,v] of Object.entries(state))right.append(p(Object.fromEntries(g.left)[k]+" ↔ "+Object.fromEntries(g.right)[v]));
      grid.append(left,right);body.append(grid);
    } else if(g.type==="compare"){
      for(const [key,label,a,b] of g.rows){
        const card=el("article",null,"record");card.append(el("h2",label),p("Record A: "+a),p("Record B: "+b));
        card.append(btn("Incompatible",()=>{state[key]=true;render();},state[key]===true),btn("Compatible",()=>{state[key]=false;render();},state[key]===false));
        body.append(card);
      }
    } else if(g.type==="budget"){
      for(const [k,label,min] of g.rows){
        const row=el("div",null,"allocation");row.append(el("label",label+" · target "+min),btn("−",()=>{state[k]=Math.max(0,(state[k]||0)-1);render();}),el("strong",String(state[k]||0)),btn("+",()=>{state[k]=Math.min(g.limit,(state[k]||0)+1);render();}));body.append(row);
      }
      body.append(p("Tokens available: "+(g.limit-Object.values(state).reduce((a,v)=>a+v,0))));
    }
  }
  function tone(n,delay=0){
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
    audio??=new AC();void audio.resume();
    let t=audio.currentTime+Math.max(.017,delay),o=audio.createOscillator(),v=audio.createGain();
    o.type="triangle";o.frequency.value={D:293.66,F:349.23,A:440,C:523.25}[n];
    v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(.14,t+.021);v.gain.exponentialRampToValueAtTime(.0001,t+.28);
    o.connect(v).connect(audio.destination);o.start(t);o.stop(t+.29);
  }
  document.title=g.name+" • Love Is Illegal";q("title").textContent=g.name;q("tag").textContent=g.tag+"  /  "+g.event.toUpperCase();
  q("line").textContent=g.line;hint.textContent=g.cue;
  q("check").onclick=()=>{if(solve(g,state)){report(g.win,"win");action("complete");}else report("Not quite. Review the evidence, then try again.","retry");};
  q("reset").onclick=init;
  q("skip").onclick=()=>{report("Skipped. No story choice or relationship has changed.","");action("skip");};
  init();
}
if(typeof module!=="undefined")module.exports={solve};
if(typeof document!=="undefined"&&typeof EDEN_GAMES!=="undefined"){
  const id=document.body.dataset.game;if(EDEN_GAMES[id])mount(EDEN_GAMES[id],id);
}
})();
