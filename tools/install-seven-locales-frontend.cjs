'use strict';
// Install only the opt-in locale module and locale-label selector into the CURRENT bundle.
// Existing generated application behavior is retained byte-for-byte elsewhere.
const fs=require('fs'),path=require('path'),crypto=require('crypto'),assert=require('assert/strict');
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const apply=process.argv.includes('--apply'),dir=process.env.MIRU_LOCALE_STAGE,commit=process.argv.find(x=>/^[a-f0-9]{40}$/.test(x));assert(dir&&commit);
const current=fs.realpathSync('/opt/miru/current');
const moduleText=fs.readFileSync(path.join(dir,'app176_seven_locales.js'),'utf8');assert(moduleText.includes('window.SEVEN_L10N_RUNTIME'));assert(!/\b(?:ask|fetch|authoredMatch)\s*\(/.test(moduleText),'No new request or game judge allowed');
const oldGoal='    const raw = (c.done163Locales && c.done163Locales[CL() === "zh" ? "zh" : "en"]) || c.done163 || c.done || [];';
const newGoal='    const localeWorld = wd(th.wid);\n    const fullLocale = localeWorld && typeof OFF94 !== "undefined" && OFF94.assets[localeWorld.community]?.seven_l10n?.schema === 1;\n    const goalLocale = fullLocale ? CL() : (CL() === "zh" ? "zh" : "en");\n    const raw = (c.done163Locales && c.done163Locales[goalLocale]) || c.done163 || c.done || [];';
function patchGoal(s){if(s.includes(newGoal))return s;assert.equal(s.split(oldGoal).length,2,'Unexpected goal selector; merge manually');return s.replace(oldGoal,newGoal);}
const idx=fs.readFileSync(path.join(current,'index.html'),'utf8'),names=[...new Set(idx.match(/app\.[a-f0-9]{12}\.js/g)||[])];assert.equal(names.length,1,'Current page must have one active application bundle');const oldName=names[0],old=fs.readFileSync(path.join(current,oldName),'utf8');
assert(old.includes('C175_RELEASES')&&old.includes('JOURNEY_RELEASES')&&old.includes('NIGHT_RELEASE')&&old.includes('RESCUE_RELEASES'),'Current application lacks story bindings');
let next=patchGoal(old);if(!next.includes('window.SEVEN_L10N_RUNTIME'))next+='\n'+moduleText;else assert(next.includes(moduleText),'Different locale module is already installed');
const nextName=next===old?oldName:'app.'+hash(next).slice(0,12)+'.js',changes=[];
function stage(rel,text){const p=path.join(current,rel),before=fs.existsSync(p)?fs.readFileSync(p):null;if(before?.equals(Buffer.from(text)))return;changes.push({rel,p,before,after:Buffer.from(text)});}
stage(nextName,next);stage('index.html',idx.split(oldName).join(nextName));
const lazy=path.join(current,'index.lazy.html');if(fs.existsSync(lazy)){const text=fs.readFileSync(lazy,'utf8');if(text.includes(oldName))stage('index.lazy.html',text.split(oldName).join(nextName));}
stage('source/src/app176_seven_locales.js',moduleText);stage('source/src/app144_discfix.js',patchGoal(fs.readFileSync(path.join(current,'source/src/app144_discfix.js'),'utf8')));
let build=fs.readFileSync(path.join(current,'source/build.py'),'utf8');if(!build.includes('"app176_seven_locales.js"')){const anchor='\ndef block(names):';assert(build.includes(anchor));build=build.replace(anchor,'\nparts.extend(["app176_seven_locales.js"])\n'+anchor);}stage('source/build.py',build);
assert.equal(patchGoal(old)+(old.includes('window.SEVEN_L10N_RUNTIME')?'':'\n'+moduleText),next);
console.log(JSON.stringify({mode:apply?'apply':'preflight',app_release:current,old_bundle:oldName,new_bundle:nextName,changed_files:changes.map(x=>x.rel),only_opt_in_language_display_patch:true}));if(!apply)process.exit(0);
const backup=fs.mkdtempSync('/opt/miru/shared/seven-locales-frontend-');fs.chmodSync(backup,0o700);for(const c of changes)if(c.before)fs.writeFileSync(path.join(backup,c.rel.replaceAll('/','__')),c.before);fs.writeFileSync(path.join(backup,'paths.json'),JSON.stringify(changes.map(x=>({path:x.rel,existed:!!x.before,before:cHash(x.before),after:cHash(x.after)}))));
function cHash(b){return b?hash(b):null;}
assert.equal(fs.realpathSync('/opt/miru/current'),current,'Production advanced');for(const c of changes)assert.equal(fs.existsSync(c.p)?hash(fs.readFileSync(c.p)):null,cHash(c.before),'File advanced: '+c.rel);
// Write the immutable bundle before switching the current HTML reference.
for(const c of changes){fs.mkdirSync(path.dirname(c.p),{recursive:true});fs.writeFileSync(c.p+'.locale-stage',c.after,{mode:0o644});fs.renameSync(c.p+'.locale-stage',c.p);}
const mf=path.join(current,'.miru-files.json');if(fs.existsSync(mf)){const m=JSON.parse(fs.readFileSync(mf));for(const c of changes)m[c.rel]=hash(c.after);fs.writeFileSync(mf+'.tmp',JSON.stringify(m));fs.renameSync(mf+'.tmp',mf);}
fs.writeFileSync(path.join(current,'.miru-language-frontend.json'),JSON.stringify({commit,at:new Date().toISOString(),previous_bundle:oldName,bundle:nextName,backup,other_application_code_unchanged:true},null,2));console.log(JSON.stringify({installed:true,backup,bundle:nextName}));
