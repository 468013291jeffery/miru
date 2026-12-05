# Backend release preparation

Base: current production and origin/main 824fc2e89abf9c47d357f21043eb74e58d8e1f31. Fix source: iOS remediation 4d64d782.

All production tracked files were checked against the exact main Git tree: only three official story mapping JSON files differ; the only three untracked files are public cover MP4 media. These six files have been captured unchanged into this release branch. Existing server adapters are byte-identical to main except those same media mappings; changed API adapters will be updated from the reviewed target before deployment, with a private server rollback backup. No secrets or user content are included.

Three source merge conflicts were resolved by preserving GX=10 and the latest main streaming usage/cost telemetry while adding sandbox controls/auth and atomic asset debits. Wallet tests use explicit expected deployed-unit balances, retain historical seeded balances unchanged, and check that a base-price 2 asset debits exactly 20. Fifteen focused suites passed.

The production baseline has never had a release manifest. After the full identity comparison above, this qualifies for the documented first reviewed baseline adoption; --adopt-current is not a substitute for reconciling an existing tracked release. The deployer must verify the captured current tree and exact current symlink, build from this descendant commit and pass all runtime/static/deployment checks before switching.

Mac deployment-guard checks require Linux flock; they are being executed in isolated fixtures on the Linux host. Existing production remains active until guarded publication succeeds.

Current live economic changes postdate Build9. Do not submit the existing Build9 candidate as if it has been validated against these new units; a native candidate must be aligned and verified after backend release.
