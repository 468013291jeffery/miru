const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {PGlite}=require('@electric-sql/pglite');
(async()=>{
 const db=new PGlite();try{
  await db.exec("CREATE ROLE miru_ovh_20261104; REVOKE CREATE ON SCHEMA public FROM PUBLIC; GRANT USAGE ON SCHEMA public TO miru_ovh_20261104; CREATE TABLE public.reports(id BIGINT PRIMARY KEY); INSERT INTO public.reports VALUES(1)");
  const migration=fs.readFileSync(path.join(__dirname,'../deploy/migrations/20261204-moderation.sql'),'utf8');
  await db.exec(migration);await db.exec(migration);
  await db.exec('SET ROLE miru_ovh_20261104');
  await db.query('SELECT * FROM public.moderation_notifications');
  await db.exec('INSERT INTO public.moderation_notifications(report_id) VALUES(1); UPDATE public.moderation_notifications SET attempts=attempts+1 WHERE report_id=1');
  assert.equal((await db.query('SELECT attempts FROM public.moderation_notifications')).rows[0].attempts,1);
  await db.exec('DELETE FROM public.moderation_notifications WHERE report_id=1');
  assert.equal((await db.query("SELECT has_schema_privilege(current_user,'public','CREATE') AS allowed")).rows[0].allowed,false,'migration must not give runtime schema creation rights');
  await db.exec('RESET ROLE');assert.equal((await db.query('SELECT count(*)::int AS n FROM public.reports')).rows[0].n,1);
  console.log('PASS moderation migration: repeatable owner DDL, runtime table CRUD, existing reports retained, no runtime CREATE grant');
 }finally{await db.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1});
