const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(require('node:path').join(__dirname,'../source/src/app76_official.js'),'utf8');
const code=source.slice(0,source.indexOf('/* official scripts get'));
const cached={id:'installed',community:'work',official76:1};
const response={ok:true,j:{author_id:'creator',author:'Creator',official:false,pack:{script:'cached',ver:1}}};
const ctx=vm.createContext({installWork(){},CL:()=> 'en',capi:async()=>response,S:{off76:{work:{wid:'installed',ver:1,imv:2}},mine:{worlds:{installed:cached},chars:{}}},wd:()=>cached,save(){},track(){}});
vm.runInContext(code,ctx);
(async()=>{
 assert.equal(await vm.runInContext('installWork("work")',ctx),'installed');
 assert.equal(cached.officialSource95,false,'cached community scripts are not treated as official');
 assert.equal(cached.authorId,'creator');
 response.j.official=true;await vm.runInContext('installWork("work")',ctx);assert.equal(cached.officialSource95,true);
 response.j.official=false;response.j.pack={world:{id:'world'},chars:{}};
 assert.equal(await vm.runInContext('installWork("work")',ctx),'world');
 assert.equal(ctx.S.mine.worlds.world.authorId,'creator');assert.equal(ctx.S.mine.worlds.world.officialSource95,false);
 console.log('community script provenance: PASS (cached script, official identity, world import)');
})().catch(e=>{console.error(e);process.exitCode=1});
