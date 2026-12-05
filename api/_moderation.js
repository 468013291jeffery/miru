// Durable, minimal notifications for the existing moderation queue. Never email report snapshots.
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS moderation_notifications (report_id BIGINT PRIMARY KEY REFERENCES reports(id) ON DELETE CASCADE, attempts INT NOT NULL DEFAULT 0, next_attempt_at TIMESTAMPTZ NOT NULL DEFAULT now(), locked_until TIMESTAMPTZ, sent_at TIMESTAMPTZ, last_error TEXT)`,
  `CREATE INDEX IF NOT EXISTS moderation_notifications_due ON moderation_notifications(next_attempt_at) WHERE sent_at IS NULL`
];
const RECIPIENT = '468013291jeffery@gmail.com';
async function withDeadline(task, ms) {
  let timer;
  try { return await Promise.race([task, new Promise(resolve => {timer=setTimeout(()=>resolve(false),ms);})]); }
  finally {clearTimeout(timer);}
}
async function deliverPending(sql, options = {}) {
  const limit = Math.max(1, Math.min(Number(options.limit) || 5, 20));
  const rows = await sql(`WITH due AS (
      SELECT report_id FROM moderation_notifications WHERE sent_at IS NULL AND next_attempt_at<=now()
      AND (locked_until IS NULL OR locked_until<now()) ORDER BY next_attempt_at,report_id FOR UPDATE SKIP LOCKED LIMIT $1
    ) UPDATE moderation_notifications n SET locked_until=now()+interval '2 minutes', attempts=n.attempts+1
      FROM due WHERE n.report_id=due.report_id RETURNING n.report_id`, [limit]);
  const sendMail = options.sendMail || require('./_lib').sendMail;
  const to = process.env.MODERATION_EMAIL || RECIPIENT;
  let sent=0, failed=0;
  for (const row of rows) {
    const id=String(row.report_id);
    let ok=false;
    try {ok=await withDeadline(Promise.resolve(sendMail(to,'MIRU moderation case #'+id,
      '<p>A new report or author block needs review within 24 hours.</p><p>Case #'+id+'</p><p><a href="https://miru.plus/admin.html">Open the MIRU moderation console</a></p>',
      'Review MIRU moderation case #'+id+' within 24 hours: https://miru.plus/admin.html')),options.deadlineMs || 10000) === true;} catch (_) {}
    if(ok) {await sql('UPDATE moderation_notifications SET sent_at=now(),locked_until=NULL,last_error=NULL WHERE report_id=$1',[id]);sent++;}
    else {await sql("UPDATE moderation_notifications SET next_attempt_at=now()+interval '5 minutes',locked_until=NULL,last_error='delivery_failed' WHERE report_id=$1",[id]);failed++;}
  }
  return {claimed:rows.length,sent,failed};
}
module.exports={SCHEMA,deliverPending};
