import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
const root=process.argv[2]||process.cwd(),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const build=read('source/build.py');
for(const name of ['app100_fixes.js','app101_you.js','app100_dialogue.js','app128_fxlib.js','app129_catalog.js','app130_princes.js'])assert(build.includes('"'+name+'"'),'Missing build module: '+name);
assert(read('source/src/app15_home.js').includes('video/princes-home-e71e3487.mp4'));
assert(read('source/src/app94_official2.js').includes('const OFF94_SHOWCASE = "w_scmw2calg4a57f5c1974";'));
assert(read('source/src/app2_pages.js').includes('return w&&(c.ld126?'));
assert(read('source/src/app126_leads.js').includes('disc.mode === "chars"'));
const cards=JSON.parse(read('art/official/leads.json')).works.find(w=>w.wid==='w_scmw2calg4a57f5c1974');
assert.equal(cards?.leads?.length,8);assert.equal(new Set(cards.leads.map(c=>c.key)).size,8);
for(const c of cards.leads)assert(fs.statSync(path.join(root,c.art)).size>1000,c.key+' portrait missing');
const manifest=JSON.parse(read('art/official/eight-princes/upload-manifest.json'));
const images=Array.isArray(manifest)?manifest:manifest.files||manifest.assets;
assert(Array.isArray(images),'Image manifest shape changed');
assert.equal(images.length,85);
for(const x of images){const name=x.file||x.name||x.path;const b=fs.readFileSync(path.join(root,'art/official/eight-princes',path.basename(name)));assert.equal(crypto.createHash('sha256').update(b).digest('hex'),x.sha256,name+' hash mismatch');}
assert(fs.statSync(path.join(root,'video/princes-home-e71e3487.mp4')).size>1000000);
assert(Object.keys(JSON.parse(read('art/official/w_scmw2calg4a57f5c1974.json'))).length>=46);
console.log('Release contract: build modules, mainline map, 8 role cards, 85 image hashes and homepage video passed.');
assert(build.includes('"app131_m105.js"'),'Missing M105 runtime module');
execFileSync(process.execPath,['tools/build-m105-runtime.cjs','--check'],{cwd:root,stdio:'inherit'});
execFileSync(process.execPath,['tools/m105-selftest.cjs'],{cwd:root,stdio:'inherit'});
assert(build.includes('"app132_m105experience.js"'),'Missing M105 audiovisual module');
execFileSync(process.execPath,['tools/build-m105-experience.cjs','--check'],{cwd:root,stdio:'inherit'});
execFileSync(process.execPath,['tools/m105-experience-selftest.cjs'],{cwd:root,stdio:'inherit'});
assert(build.includes('"app133_unread.js"'),'Missing Unread Choice runtime');
execFileSync(process.execPath,['tools/build-unread-runtime.cjs','--check'],{cwd:root,stdio:'inherit'});
execFileSync(process.execPath,['tools/unread-selftest.cjs'],{cwd:root,stdio:'inherit'});
assert(build.includes('"app134_m107.js"'),'Missing Eclipse Oath runtime');
execFileSync(process.execPath,['tools/build-m107-runtime.cjs','--check'],{cwd:root,stdio:'inherit'});
execFileSync(process.execPath,['tools/m107-selftest.cjs'],{cwd:root,stdio:'inherit'});

assert(build.includes('\"app145_narration.js\"'),'Missing story narration v2 runtime');
execFileSync(process.execPath,['tools/build-narration145.cjs','--check'],{cwd:root,stdio:'inherit'});
execFileSync(process.execPath,['tools/narrative145-selftest.cjs'],{cwd:root,stdio:'inherit'});
execFileSync(process.execPath,['tools/north-light-selftest.cjs'],{cwd:root,stdio:'inherit'});
execFileSync(process.execPath,['tools/authored-runtime-selftest.cjs'],{cwd:root,stdio:'inherit'});

execFileSync(process.execPath,['tools/input146-selftest.cjs'],{cwd:root,stdio:'inherit'});

assert(build.includes('"app147_empress.js"'),'Missing independent Empress runtime');
execFileSync(process.execPath,['tools/empress-selftest.cjs'],{cwd:root,stdio:'inherit'});
execFileSync(process.execPath,['tools/empress-games-selftest.cjs'],{cwd:root,stdio:'inherit'});
execFileSync(process.execPath,['tools/empress-release-assets-selftest.cjs'],{cwd:root,stdio:'inherit'});

assert(build.includes('"app148_svf.js"'),'Missing SEVENFOLD runtime');
execFileSync(process.execPath,['tools/svf-selftest.cjs'],{cwd:root,stdio:'inherit'});

assert(build.includes('app151_onlyme.js'),'Missing ONLY ME runtime');
execFileSync(process.execPath,['tools/only-me-selftest.cjs'],{cwd:root,stdio:'inherit'});

execFileSync(process.execPath,['tools/hockey-selftest.cjs'],{cwd:root,stdio:'inherit'});

execFileSync(process.execPath,['tools/fantasy-v6-selftest.cjs'],{cwd:root,stdio:'inherit'});

execFileSync(process.execPath,['tools/dream-v2-selftest.cjs'],{cwd:root,stdio:'inherit'});

execFileSync(process.execPath,['tools/moonlit-v2-selftest.cjs'],{cwd:root,stdio:'inherit'});

execFileSync(process.execPath,['tools/dangerous-v2-selftest.cjs'],{cwd:root,stdio:'inherit'});

execFileSync(process.execPath,['tools/three-story-copy-selftest.cjs'],{cwd:root,stdio:'inherit'});

for (const name of ['song-selftest.cjs','song-parse-selftest.cjs','song-flow-selftest.cjs']) execFileSync(process.execPath,['tools/'+name],{cwd:root,stdio:'inherit'});

for(const name of ['bride-state-selftest.cjs','bride-parse-selftest.cjs','bride-flow-selftest.cjs']) execFileSync(process.execPath,['tools/'+name],{cwd:root,stdio:'inherit'});

for(const name of ['ashes-parse-selftest.cjs','ashes-flow-selftest.cjs']) execFileSync(process.execPath,['tools/'+name],{cwd:root,stdio:'inherit'});

execFileSync(process.execPath,['tools/three-stories-v22-selftest.cjs'],{cwd:root,stdio:'inherit'});
execFileSync(process.execPath,['content/official/miru-three-stories-v2-2/acceptance/multilingual-runtime.cjs'],{cwd:root,stdio:'inherit'});

for(const name of ['night-parse-selftest.cjs','night-flow-selftest.cjs']) execFileSync(process.execPath,['tools/'+name],{cwd:root,stdio:'inherit'});

execFileSync(process.execPath,["tools/rescue-parse-selftest.cjs"],{cwd:root,stdio:"inherit"});

execFileSync(process.execPath,["tools/journey-parse-selftest.cjs"],{cwd:root,stdio:"inherit"});

execFileSync(process.execPath,["tools/crowns-parse-selftest.cjs"],{cwd:root,stdio:"inherit"});
// Urban Secrets: real parser/locale merges, frozen-clock identities and scoped controls.
for(const name of ['urban-bindings-selftest.cjs','urban-games-selftest.cjs','urban-multilingual-runtime.cjs'])execFileSync(process.execPath,['tools/'+name],{cwd:root,stdio:'inherit'});
execFileSync(process.execPath,['tools/urban-multilingual-runtime.cjs'],{cwd:root,stdio:'inherit',env:{...process.env,MIRU_TEST_FROZEN_CLOCK:'1'}});
execFileSync('python3',['tools/urban-delivery-selftest.py'],{cwd:root,stdio:'inherit'});
