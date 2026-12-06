const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const base=path.resolve(process.argv[2]||'.','source/src'), listeners=new Map(), registered=[];
const window={MG168:{reg:xs=>registered.push(...xs)},addEventListener:(k,f)=>listeners.set(k,f),removeEventListener:(k,f)=>{assert.equal(f,listeners.get(k));listeners.delete(k);}};
const cv={window,URL,location:{origin:'https://miru.plus'},MG_T:{},mgResult:()=>['legacy'],save(){},
 pkSet:(th,k)=>{(th.pk.flags ||= {})[k]=1;},document:{createElement(kind){assert.equal(kind,'iframe');return {style:{},attrs:{},contentWindow:{},setAttribute(k,v){this.attrs[k]=v;}};}}};
vm.createContext(cv);
for(const f of ['app176_romance_v33_data.js','app176_romance_v33.js'])vm.runInContext(fs.readFileSync(path.join(base,f),'utf8'),cv);
assert.equal(registered.length,18);
for(const entry of window.MIRU_ROMANCE_V33_GAMES)for(const win of [true,false]){
 let frame,done=null;const sub={};cv.MG_T.romance176({replaceChildren(f){frame=f;}},{id:'g_'+entry.id},sub,r=>{assert.equal(done,null);done=r;});
 assert(frame.src.startsWith('/art/official/miru-romance-v2-20261206/'));assert.equal(frame.attrs.sandbox,'allow-scripts');
 const data={type:entry.type,gameId:entry.source_game_id,sceneId:entry.scene_id,eventId:entry.event_id,[entry.success_key]:win?entry.success_value:entry.skip_value};
 const event={source:frame.contentWindow,origin:'null',data};
 for(const bad of [{...event,source:{}},{...event,origin:'https://miru.plus'},{...event,data:{...data,gameId:'other'}},{...event,data:{...data,eventId:'other'}},{...event,data:{...data,sceneId:'other'}}]){listeners.get('message')(bad);assert.equal(done,null);}
 listeners.get('message')(event);assert.equal(done,win?'win':'skip');assert.equal(listeners.size,0);
 const th={pk:{}};cv.mgResult(th,{id:entry.id},done);assert.equal(th.pk.flags['mg_'+entry.id+'_'+done],1);
}
assert.deepEqual(cv.mgResult({},{id:'old'},'win'),['legacy']);
console.log('MIRU: 18 native optional game bridges × win and skip; source, event and scene mismatch rejected.');
