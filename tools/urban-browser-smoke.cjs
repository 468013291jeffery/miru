/* Real compiled app + isolated browser. Authored playback and game controls only;
   account, billing, cloud writes and LLM requests never reach real services. */
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require(process.env.MIRU_PLAYWRIGHT_MODULE||'/Users/tiger/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const repo=path.resolve(__dirname,'..'),live=process.env.LIVE==='1';
const reportDir=path.resolve(process.env.MIRU_REPORT_DIR||'/private/tmp/miru-urban-browser-report');
const payloadFile=path.resolve(process.env.MIRU_BROWSER_PAYLOADS||path.join(repo,'../admin-payloads.json'));
const report={mode:live?'anonymous live /api/works':'local final admin-payload fixtures',viewport:{width:430,height:920},scope:'Real compiled boot/import/asset mapping, authored first-scene playback and real game DOM controls. Urban media is served from the local verified artifact directory; this is not external media availability acceptance. No LLM behavior or personal account tested. Live works GET removes play to avoid altering public play counts.',stories:[],games:[],assets:{loaded:[],missing:[]},pageErrors:[],blockedRequests:[],screenshots:[]};
function mime(file){return ({'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.mp3':'audio/mpeg','.woff2':'font/woff2'})[path.extname(file)]||'application/octet-stream';}
function localFile(url){const file=path.resolve(repo,'.'+decodeURIComponent(new URL(url).pathname==='/'?'/index.html':new URL(url).pathname));return file.startsWith(repo+path.sep)&&fs.existsSync(file)&&fs.statSync(file).isFile()?file:null;}
function fixtures(){
 const rows=JSON.parse(fs.readFileSync(payloadFile,'utf8'));
 return rows.filter(x=>x.locale==='zh-CN').map(row=>{
  const p=row.patch,c=p.config,id=c.assets.urban_v09.work_id;
  const script=r=>'# '+r.patch.title+'\n\n'+r.patch.chapters.slice().sort((a,b)=>a.n-b.n).map(x=>x.md).join('\n\n');
  const pack={script:script(row),ver:fs.statSync(payloadFile).mtimeMs,meta:{title:p.title,hook:c.hook,premise:c.premise,you:c.you,as:c.as,tags:c.tags,adult:false,leads:c.leads,langs:c.langs,en:c.en,ja:c.ja,ko:c.ko,es:c.es},assets:c.assets,games:c.games||null,official:true};
  for(const [locale,lang] of [['en-US','en'],['ja','ja'],['ko','ko'],['es','es']]){const r=rows.find(x=>x.story===row.story&&x.locale===locale);assert(r,locale+' fixture missing');pack['script_'+lang]=script(r);}
  return {id,story:row.story,title:p.title,hook:c.hook,cover:c.cover,orient:p.orient,author:'MIRU Originals',author_name:'MIRU Originals',plays:0,likes:0,pack};
 });
}
(async()=>{
 fs.mkdirSync(reportDir,{recursive:true});
 const packs=fixtures();let server,browser,context,page;
 try{
  let origin=process.env.MIRU_BROWSER_ORIGIN;
  if(!origin){server=http.createServer((req,res)=>{const file=localFile('http://localhost'+req.url);if(!file){res.writeHead(404);return res.end();}res.writeHead(200,{'content-type':mime(file)});fs.createReadStream(file).pipe(res);});await new Promise(r=>server.listen(0,'127.0.0.1',r));origin='http://127.0.0.1:'+server.address().port;}
  report.origin=origin;
  browser=await chromium.launch({headless:true,executablePath:process.env.MIRU_BROWSER_EXECUTABLE||undefined,args:['--disable-background-networking','--disable-sync','--no-first-run','--disable-background-timer-throttling','--disable-renderer-backgrounding']});
  context=await browser.newContext({viewport:report.viewport,deviceScaleFactor:1,reducedMotion:'reduce',serviceWorkers:'block'});page=await context.newPage();
  page.on('pageerror',e=>report.pageErrors.push(e.message));
  await page.addInitScript(({origin})=>{window.MIRU_PROXY=origin+'/api/longcat';window.AudioContext=undefined;window.webkitAudioContext=undefined;localStorage.setItem('miru_ob3_off','1');},{origin});
  await page.route('**/*',async route=>{
   const req=route.request(),url=new URL(req.url()),api=url.pathname.startsWith('/api/')||/^\/(works|health|auth|wallet|state|events|i18n|assets|longcat|tts)(?:$|\/)/.test(url.pathname);
   if(api){
    const endpoint=url.pathname.replace(/^\/api/,'');
    if(endpoint==='/works'&&req.method()==='GET'){
     if(live){const upstream=new URL('/api/works'+url.search,process.env.MIRU_PUBLIC_ORIGIN||'https://miru.plus');upstream.searchParams.delete('play');const r=await route.fetch({url:upstream.href,headers:{Accept:'application/json',Authorization:''}});return route.fulfill({response:r});}
     const id=url.searchParams.get('id'),w=packs.find(x=>x.id===id);
     return route.fulfill({status:id&&!w?404:200,contentType:'application/json',body:JSON.stringify(id?(w?{ok:true,...w}:{ok:false}):{ok:true,works:packs.map(({pack,...x})=>x)})});
    }
    report.blockedRequests.push({path:endpoint,method:req.method()});
    return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:true,db:false,rows:[],works:[],assets:[],gems:0})});
   }
   const urban=url.pathname.startsWith('/art/official/urban-secrets-v09/');
   if(urban){const file=localFile(url.href);if(file){report.assets.loaded.push(url.pathname);return route.fulfill({status:200,contentType:mime(file),path:file});}report.assets.missing.push(url.pathname);return route.fulfill({status:404,body:''});}
   if(url.origin===new URL(origin).origin)return route.continue();
   const file=localFile(url.href);if(file&&/miru\.plus$/.test(url.hostname))return route.fulfill({path:file,contentType:mime(file)});
   // Missing old-work images are out of scope and deliberately recognizable.
   if(req.resourceType()==='image')return route.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect width="32" height="32" fill="#291c27"/></svg>'});
   return route.fulfill({status:204,body:''});
  });
  await page.goto(origin,{waitUntil:'load',timeout:60000});
  await page.waitForFunction(()=>typeof installWork==='function'&&typeof mgOpen==='function'&&window.URBAN175_GAMES?.length===96,{timeout:60000});
  report.bundle=await page.locator('script[src*="app."]').getAttribute('src');
  await page.evaluate(()=>{S.ob=S.ageOk=true;S.authChoice='guest';S.lang='zh';S.welcomed=true;S.fxOff=S.sfxOff=true;S.bgm=false;S.voice=Object.assign({},S.voice,{auto:false});S.autoVoice=false;S.ciPrompt=today();S.cloud={};S.pkSpd=0;CL0.on=false;CL0.checked=true;startApp();closeSheet();});
  async function shot(name){const file=path.join(reportDir,name+'.png');await page.screenshot({path:file,animations:'disabled',timeout:20000});report.screenshots.push(file);}
  for(const story of packs){
   const wid=await page.evaluate(async id=>await installWork(id),story.id);assert(wid,story.story+' installWork returned null');
   for(const lang of ['zh','en','ja','ko','es']){
    const installed=await page.evaluate(({wid,lang})=>{S.lang=lang;off94Names();const w=wd(wid);return {title:Lz(w.title),chapters:w.pack.chapters.length,sceneCounts:Object.fromEntries(Object.entries(w.pack.chapters[0].beats).map(([k,v])=>[k,v.filter(b=>b[0]==='sys'&&b[1]==='scene').length])),doneLocales:Object.keys(w.pack.chapters[0].done163Locales||{}),native:!!w.pack.nativeV2,cast:w.cast.map(id=>({id,n:ch(id)?.n,canonical:ch(id)?.n94?.zh})),assetWork:OFF94.assets[w.community]?.urban_v09?.work_id};},{wid,lang});
    assert.equal(installed.chapters,16);assert(installed.native);assert.equal(installed.assetWork,story.id);assert(installed.sceneCounts[lang]>0,'missing locale scenes '+lang);assert(installed.doneLocales.includes(lang));
    if(lang==='zh'){console.log('REL_DIAGNOSTIC',JSON.stringify(await page.evaluate(wid=>{const w=wd(wid);return {wid,rel:w.rel,cast:w.cast.map(id=>({id,name:ch(id)?.n,exists:!!ch(id)}))}},wid)));await page.evaluate(wid=>{storyPage(wid);show('s-story');},wid);await page.locator('#s-story .hero img').first().waitFor({state:'visible'});await shot(story.story+'-cover');}
    // The app's chapter replay entry skips optional AI packaging, retaining all
    // authored beat processing, scene waits, media and ordinary chat rendering.
    const opened=await page.evaluate(({wid,lang})=>{const w=wd(wid);packStart(wid,w.you94||w.pack.pov,1);closeSheet();return {thread:curT,lang:CL()};},{wid,lang});assert.equal(opened.lang,lang);
    await page.locator('#s-chat').waitFor({state:'visible'});
    await page.waitForTimeout(450);
    // Advance only actual next-line DOM controls, stopping at the first free scene.
    for(let i=0;i<18;i++){const next=page.locator('[data-pknextl="1"]:visible');if(!(await next.count()))break;await next.first().click();await page.waitForTimeout(40);const state=await page.evaluate(()=>({stop:!!S.threads[curT]?.pk?.stop,count:S.threads[curT]?.msgs?.length||0}));if(state.stop&&state.count>3)break;}
    const playback=await page.evaluate(()=>{const th=S.threads[curT];return {thread:th.id,ch:th.pk.ch,messageCount:th.msgs.length,prose:th.msgs.filter(m=>m.who!=='me'&&m.txt).map(m=>String(m.txt)).slice(-10),nativeScene:th.pk.nativeScene,present:th.present,promptLanguage:packPrompt(th).match(/OUTPUT LANGUAGE OVERRIDE:[^\n]*/)?.[0],horizontalOverflow:document.documentElement.scrollWidth>innerWidth+1};});
    assert(playback.messageCount>1,'authored chat did not open');assert(playback.nativeScene,'first native scene did not execute');assert.equal(playback.ch,1);assert(playback.promptLanguage,'urban prompt binding missing');assert(!playback.horizontalOverflow,'chat viewport overflow');
    report.stories.push({story:story.story,lang,...installed,...playback});
    if((story.story==='office'&&lang==='zh')||(story.story==='friday'&&lang==='en')||(story.story==='ex'&&lang==='ja'))await shot(story.story+'-chat-'+lang);
   }
  }
  const games=await page.evaluate(()=>window.URBAN175_GAMES.map(g=>({id:g.id,mechanic:g.mechanic,answer:g.answer,max_attempts:g.max_attempts,l10n:g.l10n})));
  const registered=await page.evaluate(()=>window.URBAN175_GAMES.every(g=>[g.id,'g_'+g.id].every(id=>MG100.some(x=>x.id===id&&x.tpl==='urban175'))));assert(registered,'all games and g_ aliases must use urban175');
  const representatives=[...new Set(games.map(g=>g.mechanic))].map(kind=>games.find(g=>g.mechanic===kind));assert.equal(representatives.length,6,'all six mechanics required');
  for(const lang of ['zh','en','ja','ko','es'])for(const game of representatives){
   const id=lang==='en'?'g_'+game.id:game.id;
   async function open(){await page.evaluate(({id,lang})=>{S.lang=lang;window.__urbanSmokeResult=null;mgOpen(id,result=>{const th=S.threads[curT];window.__urbanSmokeResult={result,beats:mgResult(th,{id},result),saved:th.pk.optional_game_results};});},{id,lang});await page.locator('.mg60 .mgarea [data-urban-action="submit"]').waitFor({state:'visible'});}
   await open();
   const layout=await page.locator('.mgbox').evaluate(el=>({width:el.getBoundingClientRect().width,clientWidth:el.clientWidth,scrollWidth:el.scrollWidth,height:el.getBoundingClientRect().height,viewportHeight:innerHeight,title:el.querySelector('.mghd b').textContent,skip:el.querySelector('[data-mgskip]').textContent,submit:el.querySelector('[data-urban-action="submit"]').textContent}));
   await shot('game-'+game.mechanic+'-'+lang);assert(layout.width<=400.5,'game dialog exceeds 400px');assert(layout.scrollWidth<=layout.clientWidth+1,'game dialog content overflows');assert(layout.height<=920,'game dialog exceeds mobile viewport');
   if(game.mechanic==='match'||game.mechanic==='categorize'){for(const [i,value] of game.answer.entries())await page.locator('.mgarea select').nth(i).selectOption(String(value));}
   else if(game.mechanic==='fill_gap')await page.locator('[data-urban-item="'+game.answer+'"]').click();
   else {const answers=game.mechanic==='plan'?[0]:game.answer;for(const value of answers)await page.locator('[data-urban-item="'+value+'"]').click();}
   await page.locator('[data-urban-action="submit"]').click();await page.locator('.mgres[data-r="win"]').waitFor({state:'visible'});const winText=await page.locator('.mgres').innerText();await page.locator('[data-mgback]').click();let outcome=await page.evaluate(()=>window.__urbanSmokeResult);assert.equal(outcome.result,'win');assert.equal(outcome.saved[game.id],'win');
   await open();await page.locator('[data-mgskip]').click();outcome=await page.evaluate(()=>window.__urbanSmokeResult);assert.equal(outcome.result,'skip');assert.equal(outcome.saved[game.id],'skip');assert.equal(await page.locator('.mg60').count(),0);
   await open();for(let attempt=0;attempt<game.max_attempts;attempt++)await page.locator('[data-urban-action="submit"]').click();await page.locator('.mgres[data-r="lose"]').waitFor({state:'visible'});await page.locator('[data-mgback]').click();outcome=await page.evaluate(()=>window.__urbanSmokeResult);assert.equal(outcome.result,'lose');assert.equal(outcome.saved[game.id],'lose');
   report.games.push({id,mechanic:game.mechanic,lang,layout,winText,success:true,skip:true,loseAttempts:game.max_attempts});
  }
  report.assets.loaded=[...new Set(report.assets.loaded)];report.assets.missing=[...new Set(report.assets.missing)];assert.deepEqual(report.assets.missing,[],'new urban assets are missing');assert.equal(report.stories.length,15);assert.equal(report.games.length,30);assert.deepEqual(report.pageErrors,[],'browser uncaught errors');report.ok=true;
  console.log(JSON.stringify({ok:true,bundle:report.bundle,stories:report.stories.length,games:report.games.length,screenshots:report.screenshots.length,report:path.join(reportDir,'urban-browser-smoke.json')}));
 }catch(error){report.ok=false;report.error=error.stack;if(page)try{await page.screenshot({path:path.join(reportDir,'failure.png'),animations:'disabled',timeout:10000});}catch(_){}throw error;}
 finally{fs.writeFileSync(path.join(reportDir,'urban-browser-smoke.json'),JSON.stringify(report,null,2));if(context)await context.close();if(browser)await browser.close();if(server){server.closeAllConnections();await new Promise(r=>server.close(r));}}
})().catch(e=>{console.error(e);process.exitCode=1;});
