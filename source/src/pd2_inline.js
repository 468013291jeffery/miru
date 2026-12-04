/* pd4（2026-12-04）：网页卡死定位。打开 miru.plus/?pd4=1（本标签页之后都生效）时，给定时器 / 事件 / DOM 观察 / Promise 回调计时，
   单次超过 300ms 的回调在跑完后用 sendBeacon 报到 /api/events（name=prodiag, pd4=1），带回调源码开头和注册位置，
   后台「行为数据 → 原始诊断记录」里能看到是哪段代码卡住了主线程。不带参数时什么都不做。 */
(function(){try{var W=window,SS=null;try{SS=W.sessionStorage}catch(e){}var on=/[?&]pd4=1/.test(W.location.search);try{if(on)SS.setItem("pd4","1");else on=SS&&SS.getItem("pd4")==="1"}catch(e){}if(!on||W!==W.parent)return;
var sid=Math.random().toString(36).slice(2,8),t0=Date.now(),n=0,depth=0,sent=0,cnt={};
function send(p){if(sent>60)return;sent++;try{p.pd4=1;p.sid=sid;p.n=++n;p.at=Date.now()-t0;navigator.sendBeacon("/api/events",new Blob([JSON.stringify({events:[{name:"prodiag",props:p}]})],{type:"application/json"}))}catch(e){}}
function where(){try{var s=(new Error().stack||"").split("\n").slice(3,7).map(function(x){return x.trim().replace(/https?:\/\/[^/]+\//,"").slice(0,90)});return s.join(" < ")}catch(e){return""}}
function src(f){try{return String(f).replace(/\s+/g," ").slice(0,200)}catch(e){return""}}
function wrap(f,kind){if(typeof f!=="function"||f.__pd4)return f;var reg=where();var g=function(){if(depth>0)return f.apply(this,arguments);depth++;var t=performance.now();try{return f.apply(this,arguments)}finally{depth--;var d=performance.now()-t;if(d>300){var k=kind+"|"+reg;cnt[k]=(cnt[k]||0)+1;if(cnt[k]<=3)send({step:"slow:"+kind,ms:Math.round(d),reg:reg,src:src(f)})}}};g.__pd4=1;return g}
var MO=W.MutationObserver;W.MutationObserver=function(cb){return new MO(wrap(cb,"mo"))};W.MutationObserver.prototype=MO.prototype;
var si=W.setInterval,st=W.setTimeout,raf=W.requestAnimationFrame,ric=W.requestIdleCallback;
W.setInterval=function(f,t){var a=[].slice.call(arguments,2);return si.apply(W,[wrap(f,"iv"),t].concat(a))};
W.setTimeout=function(f,t){var a=[].slice.call(arguments,2);return st.apply(W,[wrap(f,"to"),t].concat(a))};
if(raf)W.requestAnimationFrame=function(f){return raf.call(W,wrap(f,"raf"))};
if(ric)W.requestIdleCallback=function(f,o){return ric.call(W,wrap(f,"idle"),o)};
var PT=Promise.prototype.then;Promise.prototype.then=function(a,b){return PT.call(this,typeof a==="function"?wrap(a,"then"):a,typeof b==="function"?wrap(b,"catch"):b)};
var ael=EventTarget.prototype.addEventListener,rel=EventTarget.prototype.removeEventListener,map=new WeakMap();
EventTarget.prototype.addEventListener=function(type,fn,o){if(typeof fn==="function"){var w=map.get(fn);if(!w){w=wrap(fn,"ev:"+type);map.set(fn,w)}return ael.call(this,type,w,o)}return ael.call(this,type,fn,o)};
EventTarget.prototype.removeEventListener=function(type,fn,o){var w=fn&&map.get(fn);return rel.call(this,type,w||fn,o)};
try{new PerformanceObserver(function(l){l.getEntries().forEach(function(e){if(e.duration>1000)send({step:"longtask",ms:Math.round(e.duration),st:Math.round(e.startTime)})})}).observe({type:"longtask",buffered:true})}catch(e){}
var ls=0;try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);ls+=k.length+(localStorage.getItem(k)||"").length}}catch(e){}
send({step:"boot",ua:navigator.userAgent.slice(0,120),ls:ls});
ael.call(W,"load",function(){send({step:"load",ms:Math.round(performance.now())})});
}catch(e){}})();
