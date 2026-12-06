'use strict';
const fs=require('fs'),path=require('path'),zlib=require('zlib'),crypto=require('crypto'),assert=require('assert/strict');
const hash=x=>crypto.createHash('sha256').update(typeof x==='string'||Buffer.isBuffer(x)?x:JSON.stringify(x)).digest('hex');
const clone=x=>JSON.parse(JSON.stringify(x));
const stable=x=>JSON.stringify(x,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.keys(v).sort().reduce((a,k)=>(a[k]=v[k],a),{}):v);
const LANGS=['zh','en','ja','ko','es'];
function prepare(row,b){
 assert.equal(row.id,b.script_id);assert.equal(row.work_id,b.work_id);assert.equal(row.status,'live');assert.equal(row.script_status,'live');
 assert.equal(hash(row.pack.script),b.previous_script_sha256,'Live Chinese body changed since review: '+b.slug);
 assert.equal(row.pack.assets.vid_open,b.url,'Trailer changed');
 const cfg=clone(row.config),pk=clone(row.pack),variants=[];
 const profiles=(rows)=>rows.map(c=>{const a=b.assets.characters.find(a=>a.key===c.key);if(!a)return c;const n=typeof c.n==='object'?c.n:{zh:c.n};return {...c,n:{...n,...a.names,zh:b.metadata.zh.characters.find(x=>x.key===c.key)?.n?.zh||n.zh},role:{...c.role,...a.role},looks:{...c.looks,...a.looks},pitch:{...c.pitch,...a.pitch}};});
 for(const l of LANGS){assert.equal(b.chapters[l].length,row.chapters.length);const md='# '+b.metadata[l].title+'\n\n'+b.chapters[l].map(c=>c.md).join('\n\n');pk['script'+(l==='zh'?'':'_'+l)]=md;
  if(l==='zh')continue;
  const id=cfg[l+'_sid']||('sc_l10n_'+b.slug.replaceAll('-','_')+'_'+l);cfg[l+'_sid']=id;cfg[l]={...(cfg[l]||{}),...Object.fromEntries(['title','hook','premise','you'].map(k=>[k,b.metadata[l][k]]))};
  variants.push({id,lang:l,title:b.metadata[l].title,chapters:b.chapters[l],orient:row.orient,config:{locale_variant:true,parent_script_id:row.id,work_id:b.work_id,chinese_locale:'zh-Hant',langs:[l]}});
 }
 for(const k of ['hook','premise','you'])cfg[k]=b.metadata.zh[k];cfg.langs=LANGS;cfg.chinese_locale='zh-Hant';cfg.assets={...cfg.assets,seven_l10n:b.assets};if(cfg.leads)cfg.leads=profiles(cfg.leads);
 pk.assets={...pk.assets,seven_l10n:b.assets};pk.meta={...pk.meta,title:b.metadata.zh.title,hook:cfg.hook,premise:cfg.premise,you:cfg.you,langs:LANGS,chinese_locale:'zh-Hant'};
 for(const l of LANGS.slice(1))pk.meta[l]=cfg[l];if(pk.meta.leads)pk.meta.leads=profiles(pk.meta.leads);pk.ver=Date.now();
 // Prove that only readable fields and language bindings change; all rules/assets stay intact.
 assert.equal(stable(pk.games),stable(row.pack.games));assert.equal(stable(cfg.games),stable(row.config.games));
 for(const obj of [[pk.assets,row.pack.assets],[cfg.assets,row.config.assets]]){const a=clone(obj[0]),b0=clone(obj[1]);delete a.seven_l10n;delete b0.seven_l10n;assert.equal(stable(a),stable(b0),'Original media changed');}
 for(const k of ['tags','heat','taste','as','adult','disc'])assert.equal(stable(pk.meta[k]),stable(row.pack.meta[k]),'Metadata rule changed: '+k);
 const protectedCfg=c=>{c=clone(c);for(const k of ['hook','premise','you','langs','chinese_locale','assets','leads',...LANGS.slice(1).flatMap(l=>[l,l+'_sid'])])delete c[k];return c};assert.equal(stable(protectedCfg(cfg)),stable(protectedCfg(row.config)));
 if(cfg.leads)for(let i=0;i<cfg.leads.length;i++){const a=clone(cfg.leads[i]),b0=clone(row.config.leads[i]);for(const k of ['n','role','looks','pitch']){delete a[k];delete b0[k]}assert.equal(stable(a),stable(b0),'Character identity/rules changed');}
 return {id:row.id,work_id:row.work_id,title:b.metadata.zh.title,hook:cfg.hook,config:cfg,chapters:b.chapters.zh,pack:pk,config_hash:row.config_hash,chapters_hash:row.chapters_hash,pack_hash:row.pack_hash,variants};
}
module.exports={prepare,stable,hash};
async function main(){
 const args=process.argv.slice(2),apply=args.includes('--apply'),commit=args.find(x=>/^[a-f0-9]{40}$/.test(x));assert(commit,'Need exact GitHub commit SHA');
 const current=fs.realpathSync('/opt/miru/current'),content=process.env.MIRU_LANGUAGE_BUNDLE||path.join(current,'content/official/seven-languages-20261205.bundle.json.gz');
 const batch=JSON.parse(zlib.gunzipSync(fs.readFileSync(content)));assert.equal(batch.schema,1);assert.equal(batch.works.length,7);assert.deepEqual(batch.languages,LANGS);
 const sql=await require(current+'/api/_lib.js').db(),ids=batch.works.map(x=>x.script_id);
 const rows=await sql("SELECT s.id,s.work_id,s.title,s.orient,s.status AS script_status,s.config,s.chapters,w.pack,w.status,md5(s.config::text) AS config_hash,md5(s.chapters::text) AS chapters_hash,md5(w.pack::text) AS pack_hash FROM scripts s JOIN works w ON w.id=s.work_id WHERE s.id=ANY($1::text[])",[ids]);assert.equal(rows.length,7);
 const input=batch.works.map(b=>prepare(rows.find(r=>r.id===b.script_id),b));
 const variants=input.flatMap(x=>x.variants);assert.equal(variants.length,28);
 const old=await sql('SELECT id,config,work_id,lang FROM scripts WHERE id=ANY($1::text[])',[variants.map(x=>x.id)]);
 for(const r of old){const v=variants.find(v=>v.id===r.id);assert.equal(r.config.parent_script_id,v.config.parent_script_id);assert.equal(r.work_id,null);assert.equal(r.lang,v.lang);}
 const maps=batch.works.map(b=>{const p=path.join(current,'art/official',b.work_id+'.json'),before=fs.readFileSync(p),a=JSON.parse(before);assert.equal(a.vid_open,b.url);return {p,before,after:Buffer.from(JSON.stringify({...a,seven_l10n:b.assets},null,2)+'\n')};});
 console.log(JSON.stringify({mode:apply?'apply':'preflight',commit,app_release:current,works:input.map(x=>({work_id:x.work_id,title:x.title,languages:LANGS})),hidden_locale_scripts:28,game_rules_and_trailers_unchanged:true}));if(!apply)return;
 assert.equal(fs.realpathSync('/opt/miru/current'),current,'Production advanced');
 const backup=fs.mkdtempSync('/opt/miru/shared/seven-locales-20261205-');fs.chmodSync(backup,0o700);fs.writeFileSync(path.join(backup,'database-before.json'),JSON.stringify(rows));fs.writeFileSync(path.join(backup,'variants-before.json'),JSON.stringify(old));for(const m of maps)fs.writeFileSync(path.join(backup,path.basename(m.p)),m.before);
 const result=await sql(`WITH input AS (SELECT * FROM jsonb_to_recordset($1::jsonb) AS i(id text,work_id text,title text,hook text,config jsonb,chapters jsonb,pack jsonb,config_hash text,chapters_hash text,pack_hash text)), valid AS (SELECT COUNT(*)=7 AS ok FROM input i JOIN scripts s ON s.id=i.id AND s.work_id=i.work_id JOIN works w ON w.id=i.work_id WHERE s.status='live' AND w.status='live' AND md5(s.config::text)=i.config_hash AND md5(s.chapters::text)=i.chapters_hash AND md5(w.pack::text)=i.pack_hash), variants AS (INSERT INTO scripts (id,title,orient,lang,stage,status,config,chapters,created_by,updated_by) SELECT v.id,v.title,v.orient,v.lang,5,'draft',v.config,v.chapters,'MIRU locale update','MIRU locale update' FROM jsonb_to_recordset($2::jsonb) AS v(id text,title text,orient text,lang text,config jsonb,chapters jsonb),valid WHERE valid.ok ON CONFLICT(id) DO UPDATE SET title=EXCLUDED.title,chapters=EXCLUDED.chapters,config=EXCLUDED.config,updated_at=now() WHERE scripts.config->>'parent_script_id'=EXCLUDED.config->>'parent_script_id' AND scripts.work_id IS NULL AND scripts.lang=EXCLUDED.lang RETURNING id), saved AS (INSERT INTO script_versions(script_id,stage,note,data,by_name) SELECT s.id,5,'Before seven-language display update',jsonb_build_object('chapters',s.chapters,'config',s.config,'title',s.title),'MIRU locale update' FROM scripts s JOIN input i ON i.id=s.id,valid WHERE valid.ok RETURNING id), su AS (UPDATE scripts s SET title=i.title,config=i.config,chapters=i.chapters,updated_at=now(),updated_by='MIRU locale update' FROM input i,valid WHERE valid.ok AND s.id=i.id RETURNING s.id), wu AS (UPDATE works w SET title=i.title,hook=left(i.hook,240),pack=i.pack,updated_at=now() FROM input i,valid WHERE valid.ok AND w.id=i.work_id RETURNING w.id) SELECT (SELECT COUNT(*) FROM variants)::int AS variants,(SELECT COUNT(*) FROM saved)::int AS saved,(SELECT COUNT(*) FROM su)::int AS scripts,(SELECT COUNT(*) FROM wu)::int AS works`,[JSON.stringify(input),JSON.stringify(variants)]);
 assert.deepEqual(result[0],{variants:28,saved:7,scripts:7,works:7});
 for(const m of maps){assert.equal(hash(fs.readFileSync(m.p)),hash(m.before),'Asset map advanced');fs.writeFileSync(m.p+'.locale-tmp',m.after,{mode:0o644});fs.renameSync(m.p+'.locale-tmp',m.p);}
 const after=await sql('SELECT id,pack FROM works WHERE id=ANY($1::text[])',[batch.works.map(x=>x.work_id)]);for(const row of after){const x=input.find(x=>x.work_id===row.id);assert.equal(stable(row.pack),stable(x.pack));}
 const mf=path.join(current,'.miru-files.json');if(fs.existsSync(mf)){const manifest=JSON.parse(fs.readFileSync(mf));for(const m of maps)manifest[path.relative(current,m.p)]=hash(m.after);fs.writeFileSync(mf+'.tmp',JSON.stringify(manifest));fs.renameSync(mf+'.tmp',mf);}
 const receipt={commit,published_at:new Date().toISOString(),works:input.map(x=>x.work_id),languages:LANGS,chinese_locale:'zh-Hant',hidden_locale_scripts:28,backup,existing_game_rules_and_media_unchanged:true};fs.writeFileSync(path.join(current,'.miru-language-release.json'),JSON.stringify(receipt,null,2));console.log(JSON.stringify(receipt));
}
if(require.main===module)main().then(()=>process.exit(0)).catch(e=>{console.error(e.stack||e.message);process.exit(1)});
