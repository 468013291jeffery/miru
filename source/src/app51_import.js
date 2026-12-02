/* ---- v151 · 上传剧本文件 → 可玩的剧 ----
   Upload .md / .txt / .docx (or paste text, or a Creator export .json). The MIRU standard script rules turn it into a story pack:
   # CHAPTER n｜标题 / 第n章 → chapter · # SCENE｜地点 → scene · 名字：“台词” → dialogue · 【心理】+ “……” → inner voice ·
   # CHOICE｜问题 + #### A｜“选项” + 后续内容 → a choice (last one in a chapter = chapter ending choice, earlier ones = in-scene choices) ·
   #### 入口A｜… → plays only if the previous chapter ended on A · [EN] blocks are skipped · everything else → narration.
   Rule-based conversion is free. Lines over the content line (explicit sexual wording) are left out and reported. */
// 2026-10-28（Ann 拍板）：删掉「鼓起」。它是靠"鼓起=生理反应"的联想收进来的，
// 实际先咬到的是「心跳鼓起」这种正常描写 —— 一次误删整句，比漏掉一句的代价大得多。
// 口径对齐服务端 api/_lib.js 的 EXPLICIT（那边本来就没有「鼓起」）。
const IM_EXPLICIT=["性器","勃起","硬物","插入","抽动","抽插","内裤","下身","erection","crotch","groin","thrust","penetrat","bulge"];
/* 2026-10-28（Ann：硬物/抽动 也是同一种误伤，对齐）：
   同一个词表，但**先把正常用法拿掉再匹配**。这一条同时被 app57 的 qaSafety 复用
   （它原来自己写了一套同样的排除）⇒ 两把尺从此只有一个来源，不会再漂。
   被排除的都是"非情色的同形写法"：硬物砸/落/撞、指节/嘴角/喉结…抽动、鼓起勇气/腮/掌/嘴。 */
function imStrip(t){return String(t||"")
 .replace(/鼓起(勇气|腮|掌|嘴)/g,"")
 .replace(/(青筋|血管|脸颊|肌肉|腮帮)[^。，,.]{0,8}鼓起/g,"")
 .replace(/硬物(砸|落|撞)/g,"")
 .replace(/(手指|指尖|指节|嘴角|眉|眼皮|脸颊|喉结|肌肉)[^。，,.]{0,6}抽动/g,"")}
const IM_NOTNAME=new Set(["地点","时间","注","备注","提示","场景","说明","状态","标题","第","目标","人物","角色","背景","Note","Time","Place"]);
function imChunks(s){s=s.trim();if(s.length<=150)return [s];const out=[];let cur="";s.split(/(?<=[。！？!?…」”])/).forEach(p=>{if((cur+p).length>150&&cur){out.push(cur);cur=p}else cur+=p});if(cur)out.push(cur);return out}
function imQ(s){return String(s||"").trim().replace(/^[“"「『]+|[”"」』]+$/g,"").trim()}
function imParseCore(text){text=String(text||"").replace(/\r/g,"").replace(/ /g," ");const doc={title:"",chapters:[],sp:{},spq:{},warn:[],omit:0,think:0,scenes:0};
 let chap=null,choice=null,opt=null,variant=null,mode="zh",think=false,seenBody=false;
 const nc=t=>{chap={t:t||"",items:[]};doc.chapters.push(chap);return chap};
 const sink=()=>opt?opt.then:variant?variant.then:(chap||nc("")).items;
 const closeChoice=()=>{if(choice){(chap||nc("")).items.push({choice});choice=null;opt=null}};
 const closeVar=()=>{if(variant){(chap||nc("")).items.push({variant});variant=null}};
 const push=b=>{const txt=String(b[2]||"");const flat=imStrip(txt).toLowerCase();if(!window.IM_ADULT&&IM_EXPLICIT.some(w=>flat.includes(w))){doc.omit++;const s=sink(),l=s[s.length-1];if(!(l&&l[3]==="omit"))s.push(["n","act",LL("（这一段已省略）","(This part is left out.)"),"omit"]);return}seenBody=true;sink().push(b)};
 const titleOf=h=>{const m=h.split(/[｜|]/);return (m.length>1?(m.slice(1).join(" ").match(/[\u4e00-\u9fff]/)||!m[0].match(/[\u4e00-\u9fff]/)?m.slice(1).join(" "):m[0]):h.replace(/^(CHAPTER|Chapter|SCENE|Scene|CHOICE|Choice)\s*[\d.]*\s*[:：]?\s*/,"").replace(/^第\s*[0-9一二三四五六七八九十百]+\s*[章幕场]\s*[:：]?\s*/,"")).trim()};
 for(const line of text.split("\n")){let raw=line.trim();if(!raw||/^[=\-*_~]{3,}$/.test(raw))continue;
  if(/^\[(EN|ENGLISH)\]$/i.test(raw)){mode="en";continue}if(/^\[(ZH|CN|中文)\]$/i.test(raw)){mode="zh";continue}
  let hm=raw.match(/^(#{1,6})\s*(.+)$/),lvl=hm?hm[1].length:0,h=hm?hm[2].replace(/\*+/g,"").trim():"";
  if(!hm&&raw.length<70&&/^(CHAPTER|SCENE|CHOICE)\b/i.test(raw)){hm=1;lvl=1;h=raw.replace(/^(\w+)/,w=>w.toUpperCase())}
  if(!hm&&choice&&/^([A-E])\s*[｜|]\s*\S/.test(raw)&&raw.length<80){hm=1;lvl=choice.lvl+3;h=raw}
  if(!hm&&/^入口\s*[A-E]\s*[｜|]/.test(raw)&&raw.length<60){hm=1;lvl=4;h=raw}
  if(!hm){const pc=raw.match(/^(第\s*[0-9一二三四五六七八九十百]+\s*章.{0,30})$/);if(pc){hm=1;lvl=1;h=pc[1]}else if(/^(【?(选择|抉择)】?[:：｜|]?.{0,40})$/.test(raw)&&raw.length<44){hm=1;lvl=1;h="CHOICE｜"+raw.replace(/^【?(选择|抉择)】?[:：｜|]?/,"")}}
  if(hm){mode="zh";think=false;
   if(/^(CHAPTER|Chapter|第\s*[0-9一二三四五六七八九十百]+\s*章)/.test(h)){closeVar();closeChoice();nc(titleOf(h));continue}
   if(/^(SCENE|Scene|场景|第\s*[0-9一二三四五六七八九十]+\s*[幕场])/.test(h)){closeVar();closeChoice();doc.scenes++;push(["sys","scene",{place:titleOf(h)||h}]);continue}
   if(/^(CHOICE|Choice|选择|抉择|选项)/.test(h)){closeVar();closeChoice();choice={q:titleOf(h),lvl,opts:[]};continue}
   let m=h.match(/^([A-Ea-e])\s*[｜|:：.、)）]\s*(.*)$/);if(m&&choice){opt={k:m[1].toUpperCase(),t:imQ(m[2]),then:[]};choice.opts.push(opt);continue}
   m=h.match(/^(入口|分支|如果之前选了|若)\s*([A-Ea-e])\s*[｜|:：]?\s*(.*)$/);if(m){closeChoice();closeVar();variant={k:m[2].toUpperCase(),t:m[3],then:[]};continue}
   if(!doc.chapters.length&&!seenBody&&lvl<=2){if(!doc.title||/[｜|]/.test(h)&&!/[｜|]/.test(doc.title0||""))doc.title0=h,doc.title=titleOf(h)||h;continue}
   if(choice&&lvl<=choice.lvl)closeChoice();closeVar();continue}
  if(mode==="en")continue;
  if(!seenBody&&!doc.chapters.length&&!doc.title&&raw.length<40&&!/[：:“”"]/.test(raw)&&!/[。！？]$/.test(raw)){doc.title=titleOf(raw)||raw;continue}
  if(raw.startsWith(">")){raw=raw.replace(/^>+\s*/,"");if(!raw)continue;if(!seenBody&&!doc.chapters.length&&!/[：:]\s*[“"「]/.test(raw))continue;if(/^(状态说明|本文件|不得据此|已完成部分|未完成部分)/.test(raw))continue}
  if(choice&&!opt||choice&&/^([A-E])[.．、:：)）]\s*\S/.test(raw)&&raw.length<60){const m=raw.match(/^([A-E])[.．、:：)）]\s*(.+)$/);if(m){opt={k:m[1],t:imQ(m[2]),then:[]};choice.opts.push(opt);continue}}
  let m=raw.match(/^【(心理|内心|心声|OS|独白|内心独白)】\s*(.*)$/i);if(m){think=true;if(m[2]){push(["@pov","think",imQ(m[2])]);doc.think++;think=false}continue}
  if(/^【[^】]{1,8}】$/.test(raw))continue;
  m=raw.match(/^\*{0,2}([^\s：:“”"「」（）()*]{1,16})\*{0,2}(?:\s*[（(]([^）)]{0,20})[）)])?\s*[：:]\s*(.+)$/);
  if(m&&!IM_NOTNAME.has(m[1])&&!/^\d/.test(m[1])&&(/[“"「]/.test(m[3].slice(0,2))||m[1].length<=8&&m[3].length<160)||m&&m[1]==="旁白"){const nm=m[1],tx=imQ(m[3]);if(nm==="旁白"){imChunks(tx).forEach(c=>push(["n","act",c]));continue}
   const isThink=think||/心声|内心|OS/.test(m[2]||"");doc.sp[nm]=(doc.sp[nm]||0)+1;if(/[“"「]/.test(m[3].slice(0,2)))doc.spq[nm]=(doc.spq[nm]||0)+1;push(["@"+nm,isThink?"think":"say",tx]);if(isThink)doc.think++;think=false;continue}
  if(think&&/^[“"「]/.test(raw)){push(["@pov","think",imQ(raw)]);doc.think++;think=false;continue}
  think=false;imChunks(raw.replace(/\*\*/g,"")).forEach(c=>push(["n","act",c]))}
 closeVar();closeChoice();
 doc.chapters=doc.chapters.filter(c=>c.items.some(x=>Array.isArray(x)?x[0]!=="sys":true));
 if(!doc.title)doc.title=LL("我上传的剧本","My uploaded script");
 /* who does the reader play? the speaker who opens the most choice branches, else the top speaker */
 const votes={};doc.chapters.forEach(c=>c.items.forEach(x=>{if(x.choice)x.choice.opts.forEach(o=>{const f=o.then.find(b=>/^@/.test(b[0])&&b[0]!=="@pov");if(f)votes[f[0].slice(1)]=(votes[f[0].slice(1)]||0)+1})}));
 const anyQ=Object.keys(doc.spq).length>0,top=Object.entries(doc.sp).filter(([n])=>!anyQ||doc.spq[n]||doc.sp[n]>=6).sort((a,b)=>b[1]-a[1]);doc.pov=(Object.entries(votes).sort((a,b)=>b[1]-a[1])[0]||top[0]||[null])[0];
 doc.cast=top.filter(([n,c])=>c>=2&&(!anyQ||doc.spq[n]||c>=6)).slice(0,6).map(x=>x[0]);if(doc.pov&&!doc.cast.includes(doc.pov))doc.cast.unshift(doc.pov);
 doc.lines=Object.values(doc.sp).reduce((a,b)=>a+b,0);doc.choices=doc.chapters.reduce((a,c)=>a+c.items.filter(x=>x.choice).length,0);
 if(!doc.chapters.length)doc.warn.push(LL("没有读到正文。","No story text found."));
 if(!doc.lines)doc.warn.push(LL("没认出对白。对白请写成「名字：“台词”」。","No dialogue found. Write lines as Name: \"line\"."));
 if(!doc.choices)doc.warn.push(LL("没有选择题，章末会显示「进入下一章」。可以用「# CHOICE｜问题」加「#### A｜选项」。","No choices found — chapter endings will show Next chapter. Use # CHOICE｜question and #### A｜option."));
 if(doc.omit)doc.warn.push(LL(doc.omit+" 处露骨内容已省略。",doc.omit+" explicit passages were left out."));
 return doc}
/* ---------- build a MIRU world from the parsed doc ---------- */
// Reserve the whole actor-ID range: temporary locale builds can share a millisecond.
function imBuildCore(doc,as){let now=Date.now();const idStep=doc.cast.length+1;while(S.mine.worlds["cw"+now]||doc.cast.some((_,i)=>S.mine.chars["u"+(now+i)]))now+=idStep;const wid="cw"+now,x0=s=>({en:s,zh:s}),lib=window.STUDIO_LIB||{},keys=Object.keys(lib);
 const ids={};doc.cast.forEach((nm,i)=>{const id="u"+(now+i);ids[nm]=id;
  S.mine.chars[id]={n:nm,age:28,g:"m",h:"",w:wid,pal:[["#C98A6B","#1B1520"],["#7A63C9","#141024"],["#5E9E96","#13212A"]][i%3],a:"charm",v:{pitch:1,rate:1},by:"@"+(me()||"you").toLowerCase(),
   role:x0(i===0&&nm===doc.pov?LL("主角","Lead"):""),looks:x0(""),vibe:x0(""),tells:{en:[],zh:[]},twist:x0(""),likes:x0(""),secret:x0(""),pitch:x0(""),solo:x0("…"),
   studio:{name:nm,age:"28",g:"m",callYou:"",role:"",rel:"",style:"",setting:"",looks:"",vibe:"",tells:"",secret:"",opening:"",gong:[],shou:[],pair:"bl",img:null,chat:[],step:99,filled:{},ver:1}};
  if(keys.length)S.art[id]=lib[keys[i%keys.length]]});
 const pov=as&&as!=="watch"?as:doc.pov,povId=ids[pov]||"n";
 const mapB=b=>{if(b&&b.choice){return [povId==="n"?(ids[doc.cast[0]]||"n"):povId,"line",{hint:b.choice.q||"你怎么做？",opts:b.choice.opts.filter(o=>o.t).slice(0,5).map(o=>{const z={k:"say",t:o.t,then:(o.then||[]).map(mapB)};if(o.set)z.set=o.set;if(o.love)z.love=o.love;return z})}];}if(b[0]==="sys"){if(b[1]==="if")return ["sys","if",Object.assign({},b[2],{then:b[2].then.map(mapB).filter(Boolean),...(b[2].else?{else:b[2].else.map(mapB).filter(Boolean)}:{})})];return b}
  if(b[0]==="n")return ["n","act",b[2]];if(b[0]==="@pov")return povId==="n"?["n","act","（"+b[2]+"）"]:[povId,"think",b[2]];
  const nm=b[0].slice(1),id=ids[nm];if(!id)return ["n","act",nm+"："+"“"+b[2]+"”"];return [id,b[1],b[2]]};
 let place="",ci=0;const chs=doc.chapters.map((c,i)=>{const items=c.items.slice();while(items.length&&Array.isArray(items[items.length-1])&&items[items.length-1][3]==="omit"&&false)items.pop();
  const lastIdx=(()=>{for(let j=items.length-1;j>=0;j--){if(items[j].choice)return j;if(Array.isArray(items[j])&&items[j][0]!=="sys")return -1}return -1})();
  const beats=[];let endC=null;items.forEach((x,j)=>{
   if(x.choice){const opts=x.choice.opts.filter(o=>o.t);if(!opts.length)return;if(j===lastIdx){endC=x.choice;return}
    beats.push([povId==="n"?(ids[doc.cast[0]]||"n"):povId,"line",{hint:x.choice.q||LL("你怎么做？","What do you do?"),opts:opts.slice(0,5).map(o=>{const z={k:"say",t:o.t,then:o.then.map(mapB)};if(o.set)z.set=o.set;if(o.love)z.love=o.love;return z})}]);return}
   if(x.variant){if(i===0){if(x.variant.k==="A")x.variant.then.forEach(b=>beats.push(mapB(b)));return}beats.push(mapB(["sys","if",{cond:{pick:[i,x.variant.k]},then:x.variant.then}]));return}
   if(x[0]==="sys"&&x[1]==="scene"){place=x[2].place||place}beats.push(mapB(x))});
  if(!beats.length||beats[0][0]!=="sys"||beats[0][1]!=="scene")beats.unshift(["sys","scene",{place:place||doc.title,time:""}]);
  const opts=endC?endC.opts.filter(o=>o.t).slice(0,5):[];
  const choices=opts.length?opts.map((o,j)=>{const z={k:"ABCDE"[j],t:x0(o.t),then:{zh:o.then.map(mapB),en:o.then.map(mapB)},mem:x0(LL("你选择了：","You chose: ")+o.t)};if(o.set)z.set=o.set;return z}):[{k:"A",t:x0(LL("继续","Continue")),then:{zh:[],en:[]},mem:x0("")}];
  return {t:x0(c.t||LL("第 "+(i+1)+" 章","Chapter "+(i+1))),goal:c.goal94?{zh:c.goal94.zh,en:c.goal94.en||c.goal94.zh}:x0(endC&&endC.q||""),goalOwn:!!c.goal94,place:x0(place),time:x0(""),ask:x0(endC&&endC.q||LL("你怎么做？","What do you do?")),beats:{zh:beats,en:beats},choices,advanceOnly:!opts.length,outline:false}});
 const cast=doc.cast.map(n=>ids[n]),L=ids[pov]&&cast.length>1?cast.find(id=>id!==ids[pov]):cast[0];
 const end=(zh,en)=>({t:{zh,en},txt:x0(""),line:x0("")});
 const firstTxt=(chs[0]&&chs[0].beats.zh.find(b=>b[0]==="n")||[,,""])[2];
 const pack={chapters:chs,secrets:(doc.secrets||[]).slice(),endings:{A:end("在一起","Together"),B:end("各自安好","Apart, and okay"),C:end("反目","Enemies")},join:(ids[pov]?[{as:ids[pov],t:x0(LL("扮演"+pov,"Play as "+pov))}]:[]).concat([{as:"side",t:x0(LL("以你自己的身份进入","Walk in as yourself"))}]),pov:null,love:L,
  logline:x0(firstTxt.slice(0,60)),features:{game:x0(""),date:x0(""),gift:x0(""),photo:x0(""),voice:x0(""),room:x0("")},director:{allowed:[],au:[]},bonus:{t:x0(""),d:x0("")},ready:chs.length,mine:1,imported:{at:now,lines:doc.lines,omit:doc.omit},
  card:{title:doc.title,lead:{name:pov||"",role:""},sup:{name:L?S.mine.chars[L].n:"",role:""},place:place,time:"",obj:"",sec:"",con:"",hook:firstTxt.slice(0,60)},
  intro:{zh:{bg:[firstTxt.slice(0,80)].filter(Boolean),you:ids[pov]?"你扮演 "+pov+"。在关键时刻，由你决定他说什么、怎么做。":"你以自己的身份看这个故事。",cast:cast.map(id=>[id,Lz(S.mine.chars[id].role)||""])},
   en:{bg:[firstTxt.slice(0,80)].filter(Boolean),you:ids[pov]?"You play "+pov+". At key moments you decide what he says and does.":"You watch the story as yourself.",cast:cast.map(id=>[id,""])}}};
 /* 取向：剧本显式声明优先，其次按角色卡推断（玩家性别 × 对手戏性别），最后才退回 "bl"。
    这两者由 imOrient(doc) 一处算，导入页与上传链路都读同一个结果。 */
 const _or=imOrient(doc)||"bl";
 S.mine.worlds[wid]={id:wid,or:_or,pal:cast.length?S.mine.chars[cast[0]].pal:["#C98A6B","#1B1520"],author:"@"+(me()||"you").toLowerCase(),official:false,mine:1,mineAt:now,stats:[0,0,0],heat:"slow",cast,tags:[LL("上传剧本","Uploaded")],
  title:x0(doc.title),hook:x0(firstTxt.slice(0,60)),premise:x0(firstTxt.slice(0,80)),you:x0(ids[pov]?pov:LL("你自己","Yourself")),warn:x0(""),rel:L&&ids[pov]?[[ids[pov],L,x0("")]]:[],status:{time:x0(""),place:x0(place)},pack,cover:null};
 const ps=packSt(wid);ps.own=1;S.works.unshift({id:wid,kind:"story",title:doc.title,at:now,seed:0});save();return {wid,as:ids[pov]||"watch"}}
/* ================= 取向：一处判定，处处读同一个答案（2026-10-29）=================
   为什么要有这个函数：`or` 原来是**硬编码 "bl"**，而稿子里一个字都没提取向 ⇒
   五部女性向（玩家女 + 男主）的剧被发成 BL，取向选"女性向"的读者在发现页根本看不到。
   判据（可复现，不靠人拍）：
     ① 剧本显式写了 ⟦ORIENT|bl|gl|bg⟧ ⇒ 用它
     ② 否则按角色卡推：玩家（叫"你"的那个）性别 × 对手戏性别 —— 同男=bl / 同女=gl / 不同=bg
     ③ 推不出来 ⇒ null（调用方退回到旧行为），**不猜**
   `api/_dslqa.js` 里有一份等价实现给服务端审查用；两边判据必须一致，改一处要改另一处。 */
function imOrient(doc) {
  if (!doc) return null;
  if (doc.orient94) return doc.orient94;
  const cs = doc.chars94 || [];
  const g = cs.map(a => ({ n: String(a[0] || "").trim(), x: String(a[1] || "").trim().toLowerCase().charAt(0) }))
             .filter(c => c.n && (c.x === "f" || c.x === "m"));
  const me = g.find(c => /^(你|您|you|me|player|玩家)$/i.test(c.n));
  const other = me ? g.find(c => c !== me) : null;
  if (!me || !other) return null;
  if (me.x === other.x) return me.x === "m" ? "bl" : "gl";
  return "bg";
}
if (typeof window !== "undefined") window.__orient = imOrient;
/* ================= 剧本解析的唯一咽喉（2026-10-29）=================
   之前 imParse / imBuild 被 4 个文件各自「重赋值」包一层：
     app90（你：） → app94（⟦…⟧ 指令） → app94（你视角 you94） → app101（⟦ITEM⟧）
   层序只由 build.py 的 parts[] 决定 —— 包错一层不会报错，只会「结果怪一点」
   （⟦ITEM⟧ 能用纯粹是因为 app101 恰好排在 app94 之后）。
   现在换成和 VOICE.use 同一个形状的注册表，层序 = 注册顺序（先注册的在里层），
   与「后装载的包住先装载的」完全等价；而 `imParse` / `imBuild` 变成兼容门，
   老调用点（app76 / app53 / 上传页…）一个字都不用改。
   显示接口：`__parse()` 给出层表与调用次数 —— 出问题时先看这个，别猜谁包了谁。 */
const PARSE = (function () {
  const layers = [];
  const stat = { parse: 0, build: 0, err: 0 };
  const run = (kind, core, args) => {
    let f = core;
    for (let i = 0; i < layers.length; i++) {
      const L = layers[i];
      if (!L[kind]) continue;
      const prev = f;
      f = function () { return L[kind].apply(null, [prev].concat([].slice.call(arguments))) };
    }
    stat[kind]++;
    try { return f.apply(null, args) } catch (e) { stat.err++; throw e }
  };
  return {
    /* use(名字, {parse?(next,text), build?(next,doc,as)}) —— 名字进层表，出问题时能一眼看出是谁 */
    use: function (name, fns) {
      if (!name || !fns || (!fns.parse && !fns.build)) throw new Error("PARSE.use(name, {parse|build}) 参数不全");
      for (const L of layers) if (L.name === name) throw new Error("PARSE.use 重名：" + name);
      layers.push({ name: String(name), parse: fns.parse || null, build: fns.build || null });
      return layers.length;
    },
    parse: function (text) { return run("parse", imParseCore, arguments) },
    build: function (doc, as) { return run("build", imBuildCore, arguments) },
    list: function () { return layers.map(L => ({ name: L.name, parse: !!L.parse, build: !!L.build })) },
    stats: function () { return { layers: layers.length, parse: stat.parse, build: stat.build, err: stat.err } }
  };
})();
/* 兼容门：老调用点继续写 imParse(...) / imBuild(...)（app76、app53、上传页） */
function imParse(text) { return PARSE.parse.apply(null, arguments) }
function imBuild(doc, as) { return PARSE.build.apply(null, arguments) }
/* 显示接口：控制台 __parse() 给出层表与调用次数（没有 window 的环境就不挂，不用 try 兜） */
if (typeof window !== "undefined") window.__parse = function () { return { stats: PARSE.stats(), layers: PARSE.list() } };
/* ---------- .docx reader (zip + deflate-raw, no library) ---------- */
async function imDocx(buf){const u8=new Uint8Array(buf),dv=new DataView(buf);let e=-1;for(let i=u8.length-22;i>=Math.max(0,u8.length-66000);i--){if(dv.getUint32(i,true)===0x06054b50){e=i;break}}if(e<0)throw "zip";
 const n=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true);let hit=null;for(let k=0;k<n;k++){const nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true);const name=new TextDecoder().decode(u8.subarray(p+46,p+46+nl));
  if(name==="word/document.xml")hit={m:dv.getUint16(p+10,true),cs:dv.getUint32(p+20,true),off:dv.getUint32(p+42,true)};p+=46+nl+xl+cl}
 if(!hit)throw "nodoc";const lo=hit.off,data=u8.subarray(lo+30+dv.getUint16(lo+26,true)+dv.getUint16(lo+28,true),lo+30+dv.getUint16(lo+26,true)+dv.getUint16(lo+28,true)+hit.cs);
 let xml;if(hit.m===0)xml=new TextDecoder().decode(data);else{const ds=new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw")));xml=await ds.text()}
 const d=new DOMParser().parseFromString(xml,"application/xml"),W="http://schemas.openxmlformats.org/wordprocessingml/2006/main";
 return [...d.getElementsByTagNameNS(W,"p")].map(pp=>{const st=pp.getElementsByTagNameNS(W,"pStyle")[0],sv=st?st.getAttributeNS(W,"val")||st.getAttribute("w:val")||"":"";const tx=[...pp.getElementsByTagNameNS(W,"t")].map(t2=>t2.textContent).join("");
  const hm=sv.match(/(?:Heading|heading|标题)\s*(\d)/);return (hm&&tx.trim()?"#".repeat(+hm[1])+" ":"")+tx}).join("\n")}
/* ================= 剧本文件包（miru.package/1）=================
   创作者提交一个 zip：manifest.json + 剧本 + assets/。素材按剧本里的槽位挂：
     ⟦BG|槽位⟧ ⟦CG|槽位⟧ ⟦VIDEO|槽位⟧ ⟦BGM|提示⟧ ⟦MG|游戏⟧ ⟦CHAR|名字⟧
   这里只做三件事：读包、预览「缺什么」、发布时把文件按槽位传上去。
   槽位规则是 api/_package.js 的镜像（服务端是权威）；改一处要改另一处。 */
const IM_RE_DIR=/^⟦([A-Z/]+)((?:\|[^|⟧]*)*)⟧$/;
const IM_SLOT={BG:'bg',CG:'cg',VIDEO:'video',PHOTO:'photo',BGM:'bgm',MG:'mg',CHAR:'char'};
function imDec(s){try{return decodeURIComponent(s)}catch(_){return s}}
function imSlots(text){
 const o={bg:[],cg:[],video:[],photo:[],bgm:[],mg:[],char:[],orient:''};
 const seen={bg:new Set(),cg:new Set(),video:new Set(),photo:new Set(),bgm:new Set(),mg:new Set(),char:new Set()};
 const add=(k,v)=>{v=String(v||'').trim();if(!v||seen[k].has(v))return;seen[k].add(v);o[k].push(v)};
 for(const raw of String(text||'').replace(/\r\n?/g,'\n').split('\n')){
  const line=raw.trim();if(!line||line.charAt(0)!=='⟦')continue;
  const m=line.match(IM_RE_DIR);if(!m)continue;
  const a=m[2]?m[2].slice(1).split('|').map(imDec):[];
  if(m[1]==='ORIENT'){o.orient=String(a[0]||'').trim().toLowerCase();continue}
  const k=IM_SLOT[m[1]];if(!k)continue;
  if(m[1]==='MG')add('mg',/^g_/.test(a[0]||'')?a[0]:'g_'+(a[0]||''));
  else add(k,a[0]);
 }
 return o;
}
function imPkgQA(script,assets,characters){
 const slots=imSlots(script),A=Object.assign({},(assets&&typeof assets==='object')?assets:{}),missing=[],unused=[];
 /* 人物卡的立绘：包里给了就算有（发布时会按 char_<key> 上传），不要求此刻已经是 https */
 (Array.isArray(characters)?characters:[]).forEach(c=>{if(!c)return;const p=c.portrait||A["char_"+(c.key||"")]||A["char_"+(c.name||"")];if(!p)return;if(c.key&&!A["char_"+c.key])A["char_"+c.key]=p;if(c.name&&!A["char_"+c.name])A["char_"+c.name]=p});
 const has=(k)=>!!A[k];
 for(const kind of ['bg','cg','video','bgm','mg']){
  for(const s of slots[kind]){
   const keys=[s];if(kind==='bgm')keys.push('bgm_'+s);if(kind==='char')keys.push('char_'+s);
   if(!keys.some(has))missing.push(s);
  }
 }
 const ref=new Set();
 for(const kind of ['bg','cg','video','bgm','mg','char','photo']){
  for(const s of slots[kind]){ref.add(s);if(kind==='bgm')ref.add('bgm_'+s);if(kind==='char')ref.add('char_'+s)}
 }
 (Array.isArray(characters)?characters:[]).forEach(c=>{if(!c)return;if(c.key)ref.add('char_'+c.key);if(c.name)ref.add('char_'+c.name)});
 for(const k of Object.keys(A))if(!ref.has(k)&&!/^(cover|poster|opening_video|vid_open|home_video|endings|voices|leads|bible|trailer)$/i.test(k))unused.push(k);
 const coverage={};
 for(const kind of ['bg','cg','video','bgm','mg','char']){
  const keys=s=>kind==='bgm'?['bgm_'+s,s]:kind==='char'?['char_'+s,s]:[s];
  coverage[kind]={have:slots[kind].filter(s=>keys(s).some(has)).length,total:slots[kind].length};
 }
 return {slots,coverage,missing,unused};
}
function imMime(path){
 const e=String(path||'').split('.').pop().toLowerCase();
 const M={png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',gif:'image/gif',avif:'image/avif',mp4:'video/mp4',webm:'video/webm',mov:'video/quicktime',mp3:'audio/mpeg',m4a:'audio/mp4',ogg:'audio/ogg',wav:'audio/wav',json:'application/json'};
 return M[e]||'application/octet-stream';
}
/* zip: 中央目录 → 条目；method 0 直存 / 8 deflate-raw（与 .docx 读取同一套，不引库） */
async function imZip(buf){
 const u8=new Uint8Array(buf),dv=new DataView(buf);let e=-1;
 for(let i=u8.length-22;i>=Math.max(0,u8.length-66000);i--){if(dv.getUint32(i,true)===0x06054b50){e=i;break}}
 if(e<0)throw'zip';
 const n=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true);const out=new Map();
 for(let k=0;k<n;k++){
  const method=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),off=dv.getUint32(p+42,true);
  const name=new TextDecoder().decode(u8.subarray(p+46,p+46+nl)).replace(/\\/g,'/');
  p+=46+nl+xl+cl;
  if(name.endsWith('/')||!cs)continue;
  const lo=off,start=lo+30+dv.getUint16(lo+26,true)+dv.getUint16(lo+28,true),data=u8.subarray(start,start+cs);
  let bytes=null;
  if(method===0)bytes=data;
  else if(method===8){try{bytes=new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer())}catch(_){bytes=null}}
  if(bytes)out.set(name,bytes);
 }
 return out;
}
async function imReadPackage(buf){
 const files=await imZip(buf);let mf=null,mname='';
 for(const n of ['manifest.json','miru.package.json']){if(files.has(n)){try{mf=JSON.parse(new TextDecoder().decode(files.get(n)));mname=n}catch(_){}break}}
 if(!mf)for(const [n,b] of files){if(!/\.json$/i.test(n))continue;try{const j=JSON.parse(new TextDecoder().decode(b));if(j&&/^miru\.package\//.test(String(j.format||''))){mf=j;mname=n;break}}catch(_){}}
 const m=(mf&&typeof mf==='object')?mf:{},w=(m.work&&typeof m.work==='object')?m.work:m;
 const norm={format:String(m.format||'miru.package/1'),script:String(m.script||'script.md'),cover:m.cover?String(m.cover):'',opening_video:m.opening_video?String(m.opening_video):'',
  work:{title:String(w.title||'').slice(0,80),hook:String(w.hook||'').slice(0,240),premise:String(w.premise||''),you:String(w.you||''),lang:String(w.lang||'zh'),orient:['bl','gl','bg','all'].includes(String(w.orient||'').toLowerCase())?String(w.orient).toLowerCase():'all',tags:Array.isArray(w.tags)?w.tags.filter(x=>typeof x==='string'&&x.trim()).slice(0,12):[],adult:w.adult===true,as:String(w.as||'')},
  assets:(m.assets&&typeof m.assets==='object'&&!Array.isArray(m.assets))?m.assets:{},games:Array.isArray(m.games)?m.games.slice(0,100):[],
  characters:Array.isArray(m.characters||m.cast)?(m.characters||m.cast).filter(x=>x&&typeof x==='object').slice(0,40).map(c=>({key:String(c.key||c.id||'').toLowerCase(),name:String(c.name||c['名字']||''),gender:String(c.gender||c.g||c['性别']||'').toLowerCase().charAt(0),age:parseInt(String(c.age||c['年龄']||'').replace(/[^\d]/g,''),10)||0,identity:String(c.identity||c.role||c['身份']||''),looks:String(c.looks||c['外貌']||''),personality:String(c.personality||c['性格与反差']||''),sellingPoint:String(c.sellingPoint||c['一句话卖点']||''),openingLine:String(c.openingLine||c['单聊开场白']||''),speech:String(c.speech||c['说话方式']||''),likes:String(c.likes||c['喜好']||''),boundary:String(c.boundary||c['边界']||''),portrait:String(c.portrait||c['立绘']||'')})):[]};
 const sn=(norm.script&&files.has(norm.script))?norm.script:(files.has('script.md')?'script.md':[...files.keys()].find(n=>/\.(md|txt)$/i.test(n)));
 if(!sn)throw'noscript';
 return {manifest:norm,manifestName:mname,script:new TextDecoder().decode(files.get(sn)),scriptName:sn,files};
}
/* ---------- UI ---------- */
let IM=null;
function imOpen(){IM={doc:null,as:null,name:"",text:"",pkg:null,pkgId:"",busy:false};imRender()}
function imRender(){const d=IM.doc;let b='<div class="scroll pad stack" style="gap:12px;padding-bottom:30px">';
 if(!d){b+='<label class="imdrop"><input type="file" id="imFile" accept=".md,.markdown,.txt,.docx,.doc,.pdf,.json,.zip" hidden><span style="font-size:34px">📦</span><b>'+LL("选择剧本或文件包","Choose a script or a package")+'</b><small>'+LL("剧本 .md · .txt · .docx · .pdf，或创作文件包 .zip（manifest.json + 剧本 + assets/），最大 64MB","Script .md · .txt · .docx · .pdf, or a package .zip (manifest.json + script + assets/), up to 64MB")+'</small></label>'+
  '<div class="card"><b style="font-size:14px">'+LL("或者直接粘贴","Or paste it")+'</b><textarea id="imTxt" rows="6" class="imta" placeholder="'+esc(LL("# CHAPTER 1｜标题\n# SCENE｜地点\n正文……\nRoman：“台词”\n# CHOICE｜问题\n#### A｜“选项”","# CHAPTER 1｜Title\n# SCENE｜Place\nNarration…\nRoman: \"line\"\n# CHOICE｜Question\n#### A｜\"Option\""))+'"></textarea><button class="btn btn-p btn-block" style="margin-top:8px" data-imparse="1">'+LL("解析","Convert")+'</button></div>'+
  '<button class="btn btn-g btn-block" data-imrules="1">📘 '+LL("MIRU 标准剧本格式 · 下载模板","MIRU script format · download template")+'</button>'+
  '<p class="xs faint" style="line-height:1.6">'+LL("按 MIRU 标准规则自动转换：章节、场景、对白、心声、选择和分支都会变成可玩的剧。转换免费。所有角色须为成年人；露骨内容会被省略。","Converted by MIRU's standard rules: chapters, scenes, dialogue, inner voice, choices and branches become a playable story. Free. All characters must be adults; explicit passages are left out.")+'</p>'}
 else{const chip=(v,l)=>'<button class="chip'+(IM.as===v?" on":"")+'" data-imas="'+esc(v)+'">'+esc(l)+'</button>';
  b+='<div class="card"><div class="eyebrow" style="color:var(--gold)">✓ '+LL("解析完成","Converted")+(IM.name?' · '+esc(IM.name):'')+'</div><input id="imTitle" class="iminp" value="'+esc(d.title)+'">'+
   '<div class="imstats">'+[[d.chapters.length,LL("章","chapters")],[d.scenes,LL("场景","scenes")],[d.lines,LL("句对白","lines")],[d.choices,LL("个选择","choices")],[d.think,LL("段心声","thoughts")]].map(([n,l])=>'<span><b>'+n+'</b>'+l+'</span>').join("")+'</div></div>'+
   '<div class="card"><b style="font-size:14px">'+LL("人物","Cast")+'</b><p class="xs faint" style="margin-top:3px">'+d.cast.map(n=>esc(n)+" ×"+d.sp[n]).join(" · ")+'</p><b style="font-size:14px;display:block;margin-top:10px">'+LL("你扮演谁？","Who do you play?")+'</b><div class="row" style="flex-wrap:wrap;gap:6px;margin-top:6px">'+d.cast.map(n=>chip(n,n)).join("")+chip("watch",LL("👁 旁观","👁 Watch"))+'</div></div>'+
   '<div class="card"><b style="font-size:14px">'+LL("章节","Chapters")+'</b>'+d.chapters.map((c,i)=>{const nb=c.items.length,nc2=c.items.filter(x=>x.choice).length;return '<div class="imch"><i>'+(i+1)+'</i><span class="grow">'+esc(c.t||LL("第 "+(i+1)+" 章","Chapter "+(i+1)))+'</span><small>'+nb+LL(" 段"," parts")+(nc2?' · '+nc2+LL(" 个选择"," choices"):'')+'</small></div>'}).join("")+'</div>'+
   (d.warn.length?'<div class="card imwarn">'+d.warn.map(w=>'<p>⚠️ '+esc(w)+'</p>').join("")+'</div>':'')+
   (IM.pkg?imPackageCard():'')+
   '<button class="btn btn-p btn-block" data-impub="1">🚀 '+LL("发布到 MIRU","Publish to MIRU")+'</button>'+
   '<button class="btn btn-g btn-block" data-imgo="play">▶ '+LL("生成并试玩 · 免费","Build & play · free")+'</button><button class="btn btn-g btn-block" data-imgo="work">🛠 '+LL("生成后去工作台改","Build & open the Workbench")+'</button><button class="btn btn-g btn-block" data-imreset="1">↺ '+LL("换一个文件","Use another file")+'</button>'}
 screen("s-cimp",'<div class="topbar"><button class="ibtn" data-back="1">'+ic("back")+'</button><h2 class="grow" style="font-size:17px">📄 '+LL("上传剧本","Upload a script")+'</h2></div>'+b+'</div>');show("s-cimp")}
function imLoad(text,name){const d=imParse(text);if(!d.chapters.length){toast(LL("没读到正文，检查一下格式？","No story text found — check the format?"));return}IM.doc=d;IM.as=d.pov||"watch";IM.name=name||"";IM.text=text;IM.pkg=null;imRender()}
function imLoadPackage(pkg,name){const d=imParse(pkg.script);if(!d.chapters.length){toast(LL("没读到正文，检查一下剧本文件和 manifest 的 script 字段？","No story text — check the script file and manifest.script"));return}
 IM.doc=d;IM.as=d.pov||"watch";IM.name=name||pkg.scriptName;IM.text=pkg.script;IM.pkg=pkg;IM.pkgId=IM.pkgId||("w_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6));imRender()}
function imPackageCard(){
 const q=imPkgQA(IM.text||"",(IM.pkg&&IM.pkg.manifest.assets)||{},(IM.pkg&&IM.pkg.manifest.characters)||[]);
 const label={bg:LL("背景","BG"),cg:LL("CG","CG"),video:LL("视频","video"),bgm:LL("音乐","music"),mg:LL("互动","game")};
 return '<div class="card"><div class="eyebrow" style="color:var(--gold)">📦 '+LL("文件包","Package")+' · '+esc((IM.pkg&&IM.pkg.manifestName)||(IM.pkg&&IM.pkg.scriptName)||"")+'</div>'+
  '<div class="imstats">'+["bg","cg","video","bgm","mg"].map(k=>'<span><b>'+q.coverage[k].have+"/"+q.coverage[k].total+'</b>'+label[k]+'</span>').join("")+'</div>'+
  (q.missing.length?'<p class="xs" style="color:#F7D2A8;margin-top:8px">⚠️ '+LL("还缺 ","Missing ")+q.missing.length+LL(" 个位置："," slots: ")+esc(q.missing.slice(0,8).join(", "))+'</p>':'<p class="xs" style="color:#8bd5c4;margin-top:8px">✓ '+LL("所有剧本位置都有素材","Every slot has an asset")+'</p>')+
  (q.unused.length?'<p class="xs faint" style="margin-top:4px">'+LL("未引用：","Unused: ")+esc(q.unused.slice(0,6).join(", "))+'</p>':'')+
  '<p class="xs faint" style="margin-top:6px">'+LL("发布时按《MIRU 互动剧本写作规范 v2》检查：章节、场景、BG、CHOICE 收尾、人物卡。","Publishing runs the MIRU v2 checks: chapters, scenes, BG, CHOICE terminators, character cards.")+'</p></div>';
}
async function imPublish(){
 if(!IM||!IM.doc)return;
 const zh=CL()==="zh";
 const logged=(typeof cloudInfo==="function")&&cloudInfo().token;
 if(!logged){toast(zh?"发布前请先登录":"Sign in to publish");try{if(typeof authAll70==="function")setTimeout(authAll70,300)}catch(_){}return}
 const d=IM.doc,ti=$("#imTitle");if(ti&&ti.value.trim())d.title=ti.value.trim();
 const pkg=IM.pkg,m=pkg&&pkg.manifest,script=IM.text||"";
 if(!script.trim())return toast(zh?"没有可发布的剧本正文":"No script to publish");
 const id=IM.pkgId||(IM.pkgId="w_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6));
 const meta={title:d.title||"",hook:(m&&m.work.hook)||"",premise:(m&&m.work.premise)||"",you:(m&&m.work.you)||"",lang:(m&&m.work.lang)||CL(),orient:(m&&m.work.orient&&m.work.orient!=="all")?m.work.orient:(imOrient(d)||"all"),tags:(m&&m.work.tags)||[],adult:!!(m&&m.work.adult),as:IM.as||""};
 const btn=document.querySelector("[data-impub]"),label=btn?btn.textContent:"";
 const setT=t=>{if(btn)btn.textContent=t};
 const assets={};let done=0,total=0;
 try{
  const map=(m&&m.assets)||{},cover=(m&&m.cover)||"",open=(m&&m.opening_video)||"",cards=(m&&Array.isArray(m.characters))?m.characters:[];
  total=Object.keys(map).length+(cover?1:0)+(open?1:0)+cards.filter(c=>c&&c.portrait&&!/^https:\/\//i.test(c.portrait)).length;
  const up=async(slot,path)=>{
   const clean=String(path||"").replace(/^\.\//,"");
   if(/^https:\/\//i.test(clean)){assets[slot]=clean;return}
   const bytes=pkg&&pkg.files&&pkg.files.get(clean);
   if(!bytes)return;
   const r=await capi("/pkg?work="+encodeURIComponent(id)+"&slot="+encodeURIComponent(slot)+"&mime="+encodeURIComponent(imMime(clean))+"&name="+encodeURIComponent(clean.split("/").pop()),{method:"PUT",headers:{"Content-Type":"application/octet-stream"},body:bytes});
   if(!r.ok)throw new Error((r.j&&r.j.error)||("upload failed: "+slot));
   assets[slot]=r.j.asset.url;done++;setT("⬆ "+done+"/"+total);
  };
  for(const slot of Object.keys(map))await up(slot,map[slot]);
  if(open)await up("opening_video",open);
  for(const c of cards){const slot="char_"+String(c&&(c.key||c.name)||"").trim();if(!slot||slot==="char_")continue;await up(slot,c&&c.portrait);if(c&&c.name&&assets[slot])assets["char_"+c.name]=assets[slot]}
  let coverUrl="";
  if(cover){await up("cover",cover);coverUrl=assets.cover||"";delete assets.cover}
  setT(zh?"发布中…":"Publishing…");
  const r=await capi("/works",{json:{op:"publish",work:{id,title:meta.title,hook:meta.hook,lang:meta.lang,orient:meta.orient,tags:meta.tags,cover:coverUrl||null,pack:{script,meta,assets,games:(m&&m.games)||[],characters:(m&&m.characters)||[],opening_video:(m&&m.opening_video)||"",ver:Date.now()}}}});
  if(!r.ok){toast((r.j&&r.j.error)||(zh?"发布失败":"Publish failed"));setT(label);return}
  const q=(r.j&&r.j.qa)||{},miss=(q.assets&&q.assets.missing)||[];
  const okMsg=r.j.status==="live"
   ?(zh?"🌐 已发布到社区":"🌐 Live in the community")+(miss.length?(zh?"，还有 "+miss.length+" 个素材位待补":" — "+miss.length+" slots open"):"")
   :(zh?"🌐 已提交，审核通过后上线":"🌐 Submitted for review");
  toast(okMsg);
  setT(label);imRender();
 }catch(e){toast(String((e&&e.message)||e).slice(0,140));setT(label)}
}
document.addEventListener("change",async e=>{if(e.target.id!=="imFile"||!e.target.files||!e.target.files[0])return;const f=e.target.files[0];
 const zip=/\.zip$/i.test(f.name),cap=zip?64e6:10e6;
 if(f.size>cap){toast(zip?LL("文件包太大（最大 64MB）","Package too large (max 64MB)"):LL("文件太大（最大 10MB）","File too large (max 10MB)"));return}
 try{if(zip){const pk=await imReadPackage(await f.arrayBuffer());imLoadPackage(pk,f.name);return}
  if(/\.docx$/i.test(f.name)){imLoad(await imDocx(await f.arrayBuffer()),f.name);return}
  const txt=await f.text();if(/\.json$/i.test(f.name)){const o=JSON.parse(txt);if(o&&o.story&&o.project){const wid=crPublish(o.story,o.project,o.sourcebook||[]);toast(LL("已导入创作中心作品","Creator project imported"));packStart(wid,crAs(o.project,wd(wid)));return}toast(LL("这个 JSON 不是创作中心导出的作品","This JSON isn't a Creator export"));return}
  imLoad(txt,f.name)}catch(_){toast(zip?LL("读不出这个文件包：需要 manifest.json（或 bible.json）+ 剧本 + assets/","Couldn't read this package — it needs manifest.json (or bible.json) + script + assets/"):LL("读不出这个文件，可能已损坏或加了密码","Couldn't read this file — it may be damaged or password-protected"))}});
const IM_TPL="# 我的剧名｜MY STORY\n\n# CHAPTER 1｜第一章标题\n\n# SCENE 01｜纽约 · 深夜公寓\n\n门开了。他站在雨里，没有进来。\n\nRoman：“你还没睡。”\nAdrian：“你也没走。”\n\n【心理】\n> “他为什么偏偏今晚回来？”\n\n# CHOICE 01｜让他进来吗？\n\n#### A｜“进来吧。”\nAdrian侧身让开。\nRoman：“谢谢。”\n\n#### B｜“有话就在门口说。”\nRoman没有动。\nRoman：“好。”\n\n# CHAPTER 2｜第二章标题\n\n#### 入口A｜上一章让他进门了\n他坐在你的沙发上，外套还在滴水。\n\n#### 入口B｜上一章让他留在门口\n第二天早上，门口放着一把伞。\n\n# SCENE 02｜咖啡店\n……\n";
const IM_PKG_TPL=JSON.stringify({
 format:"miru.package/1",
 work:{title:"我的剧名",hook:"一句话钩子",premise:"3–9 段前情提要：异状或情感困局 → 你为何卷入 → 每位主要人物的魅力与反差 → 人物间的牵制 → 一个非你不可的难题。",you:"扮演……",lang:"zh",orient:"bg",tags:["恋爱","悬疑"],adult:false,as:"主角"},
 script:"script.md",
 cover:"assets/cover.jpg",
 opening_video:"assets/opening.mp4",
 characters:[{key:"adrian",name:"阿德里安",gender:"m",age:26,height:"189cm",identity:"克罗斯酒店集团继承人",looks:"深黑微卷短发、灰色眼睛、浅胡茬",personality:"外表慵懒毒舌，内里极度警觉、怕被抛弃",sellingPoint:"为了你，他叫停了一笔九位数的交易",openingLine:"他靠在落地窗边。你想从哪儿开始问我？",speech:"句子短，爱反问",likes:"凌晨的曼哈顿、拳击",boundary:"你说停，他就停",portrait:"assets/char_adrian.jpg"}],
 assets:{bg_c01s01:"assets/bg/c01s01.jpg",CG_C01:"assets/cg/c01.jpg",BGM_TENSE:"assets/bgm/tense.mp3",char_adrian:"assets/char_adrian.jpg",g_find_ring:"assets/games/find_ring.json"},
 games:[{id:"g_find_ring",tpl:"find",a:"戒指",b:"沙发"}]
},null,2);
document.addEventListener("click",e=>{let x;
 if(e.target.closest("[data-imparse]")){const v=($("#imTxt")||{}).value||"";if(v.trim().length<20){toast(LL("先粘贴剧本内容","Paste the script first"));return}imLoad(v,"");return}
 if(x=e.target.closest("[data-imas]")){IM.as=x.dataset.imas;imRender();return}
 if(e.target.closest("[data-impub]")){imPublish();return}
 if(e.target.closest("[data-imreset]")){IM={doc:null,as:null,name:"",text:"",pkg:null,pkgId:""};imRender();return}
 if(e.target.closest("[data-imrules]")){sheet('<h2>📘 '+LL("MIRU 标准剧本格式","MIRU script format")+'</h2><div class="imrules">'+[
   ["# CHAPTER 1｜标题","第几章；也可以写「第一章 标题」"],["# SCENE 01｜地点","新场景，地点会显示在顶部"],["正文段落","旁白 / 动作描写，一段一个气泡"],["Roman：“台词”","对白；名字出现 2 次以上会自动成为角色"],
   ["【心理】 + 下一行 “……”","心声（你扮演的角色）"],["# CHOICE｜问题","选择题；一章里最后一个是章末选择，前面的是剧情中的选择"],["#### A｜“选项”","选项，下面的内容是选了之后发生的事"],["#### 入口A｜说明","只有上一章结尾选了 A 才会播放"],["⟦BG｜槽位｜说明⟧","场景图；紧跟 # SCENE，槽位名和素材表里的一致（如 bg_c01s01）"],["⟦CG｜⟧ ⟦VIDEO｜⟧ ⟦BGM｜⟧ ⟦MG｜⟧","照片 / 视频 / 音乐 / 互动游戏挂在哪一句后面"],["manifest.json","文件包清单：work / characters / assets；剧本.md 只放剧本，人物卡和素材表放这里"],["[EN] … [ZH]","[EN] 段落会被跳过"]].map(r=>'<div><code>'+esc(r[0])+'</code><span>'+esc(r[1])+'</span></div>').join("")+'</div>'+
   '<button class="btn btn-p btn-block" style="margin-top:12px" data-imtpl="1">⬇ '+LL("下载剧本格式模板 .md","Download script template .md")+'</button><button class="btn btn-p btn-block" style="margin-top:8px" data-impkgtpl="1">⬇ '+LL("下载文件包模板 manifest.json","Download package manifest.json")+'</button><button class="btn btn-g btn-block" style="margin-top:8px" data-imtry="1">'+LL("用模板试一下","Try the template")+'</button>');return}
 if(e.target.closest("[data-imtpl]")){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([IM_TPL],{type:"text/markdown"}));a.download="MIRU_剧本模板.md";document.body.appendChild(a);a.click();a.remove();return}
 if(e.target.closest("[data-impkgtpl]")){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([IM_PKG_TPL],{type:"application/json"}));a.download="manifest.json";document.body.appendChild(a);a.click();a.remove();return}
 if(e.target.closest("[data-imtry]")){closeSheet();imLoad(IM_TPL,"MIRU_剧本模板.md");return}
 if(x=e.target.closest("[data-imgo]")){const d=IM.doc;if(!d)return;const ti=$("#imTitle");if(ti&&ti.value.trim())d.title=ti.value.trim();const r=imBuild(d,IM.as);IM=null;toast(LL("已生成《","Built “")+d.title+LL("》","”"));
  if(x.dataset.imgo==="work"){cWork(r.wid,"chs");return}packStart(r.wid,r.as);return}});
/* hub entry */
const _crHub51=crHub;crHub=function(){_crHub51();try{const st=$(".sheet .stack");const g=st&&st.querySelector('[data-crh="quick"]');if(g)g.insertAdjacentHTML("afterend",'<button class="opt crhopt" data-crh="upload"><span class="ic">📄</span><span class="grow"><b>'+LL("上传剧本文件","Upload a script")+'</b><span>'+LL(".md / .txt / .docx / .doc / .pdf，按 MIRU 标准规则转成能玩的剧 · 免费",".md / .txt / .docx → a playable story by MIRU's rules · free")+'</span></span><span style="color:var(--gold)">›</span></button>')}catch(_){}};
document.addEventListener("click",e=>{if(e.target.closest('[data-crh="upload"]')){e.stopImmediatePropagation();closeSheet();imOpen()}},true);
(function(){const st=document.createElement("style");st.textContent=`
.imdrop{display:flex;flex-direction:column;align-items:center;gap:6px;padding:26px 16px;border-radius:18px;border:1.5px dashed rgba(240,183,126,.55);background:rgba(240,183,126,.06);cursor:pointer;text-align:center}
.imdrop b{font-size:16px}.imdrop small{font-size:12px;color:#aaa}.imta{width:100%;margin-top:8px;background:var(--panel2);border:1px solid var(--line);border-radius:12px;color:#fff;padding:10px;font-size:13px;line-height:1.5;resize:vertical}
.iminp{width:100%;margin-top:6px;background:transparent;border:0;border-bottom:1px solid var(--line);color:#fff;font-size:19px;font-weight:800;padding:4px 0}
.imstats{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.imstats span{font-size:12px;color:#bbb;background:var(--panel2);border-radius:10px;padding:5px 9px}.imstats b{color:var(--gold);margin-right:3px;font-size:14px}
.imch{display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid var(--line);font-size:13px}.imch i{font-style:normal;font-weight:900;color:var(--gold);width:22px}.imch small{color:#999;font-size:11px;white-space:nowrap}
.imwarn p{font-size:12.5px;line-height:1.5;color:#F7D2A8;margin:2px 0}
.imrules{display:flex;flex-direction:column;gap:7px;margin-top:10px}.imrules div{display:flex;flex-direction:column;gap:2px;padding:8px 10px;border-radius:10px;background:var(--panel2)}.imrules code{font-size:12.5px;color:var(--gold)}.imrules span{font-size:12px;color:#bbb}`;document.head.appendChild(st)})();
