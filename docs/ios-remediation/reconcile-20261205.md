# Production reconciliation — 2026-12-05

Production 3b7c692 omitted the prior remediation while retaining the VPS adapter that calls hasAuthSecret and the moderation worker. /healthz was HTTP 500. This merge starts from main 70bacf9a and retains its OpenRouter, geography and cost telemetry changes and GX=100. Only atomic asset charging and account-scoped wallet queuing required conflict resolution. Existing balances are not migrated or multiplied. Tests cover scaled purchase, single conversion of asset debit, idempotent receipts, transaction rollback, exact Sandbox account allowlisting and account isolation.

Fresh verification logs: reconcile-verification. Historical backend-verification logs describe the earlier GX=10 candidate, not this release. The physical Apple Sandbox purchase remains unverified. Native Build12 uses the earlier display scale and must not be selected for review; prepare a new native candidate from this merged source.
