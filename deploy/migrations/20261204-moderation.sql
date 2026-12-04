-- Run as database owner before deploying the matching works handler/notification worker.
-- Application credentials with MIRU_SKIP_SCHEMA=1 do not perform this migration.
BEGIN;
CREATE TABLE IF NOT EXISTS public.moderation_notifications (
  report_id BIGINT PRIMARY KEY REFERENCES public.reports(id) ON DELETE CASCADE,
  attempts INT NOT NULL DEFAULT 0,
  next_attempt_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  locked_until TIMESTAMPTZ,
  sent_at TIMESTAMPTZ,
  last_error TEXT
);
CREATE INDEX IF NOT EXISTS moderation_notifications_due
  ON public.moderation_notifications(next_attempt_at) WHERE sent_at IS NULL;
-- Production runtime role verified from the application's current database connection.
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.moderation_notifications
  TO miru_ovh_20261104;
COMMIT;
