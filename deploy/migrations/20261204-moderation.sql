-- Run as database owner before deploying the matching works handler/notification worker.
-- Application credentials with MIRU_SKIP_SCHEMA=1 do not perform this migration.
BEGIN;
CREATE TABLE IF NOT EXISTS moderation_notifications (
  report_id BIGINT PRIMARY KEY REFERENCES reports(id) ON DELETE CASCADE,
  attempts INT NOT NULL DEFAULT 0,
  next_attempt_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  locked_until TIMESTAMPTZ,
  sent_at TIMESTAMPTZ,
  last_error TEXT
);
CREATE INDEX IF NOT EXISTS moderation_notifications_due
  ON moderation_notifications(next_attempt_at) WHERE sent_at IS NULL;
COMMIT;
