# Neon 控制台迁移交接

2026-12-04：协助者无数据库 owner 权限，仅连接 Windows，无法访问 Mac 路径。可直接转发 SQL 文件内容供其审查；执行可在 Neon 控制台完成，无需转交数据库凭证。

只读核对当前应用连接：数据库 `neondb`，schema `public`，应用角色 `miru_ovh_20261104`。这些标识不包含密码；项目和分支仍需与实际 MIRU 生产连接核对，不能只凭分支名字判断。

先创建生产分支的副本做演练/留存检查点。副本迁移通过后，回到真正生产分支、同一数据库，用有建表和授权权限的角色执行 `deploy/migrations/20261204-moderation.sql`。不要把应用连接切到演练分支，也不要把副本执行成功当作生产已迁移。

此次修订显式限定 `public` schema，并给已核实的应用角色授予新通知表的 SELECT/INSERT/UPDATE/DELETE 权限，不授予 schema CREATE 或数据库 owner 权限。否则 owner 建出的新表可能仍使应用报权限不足。

`tools/moderation-migration-selftest.cjs` 首次使用旧迁移失败：permission denied for table moderation_notifications；修订后通过。使用隔离 PGlite 真实 owner/运行角色验证：重复执行迁移、运行角色 CRUD、原 reports 保留、运行角色仍不能建表。既有 `moderation-selftest` 通过。

本轮没有在生产执行迁移。等待用户或有权限者从 SQL Editor 执行后，先核对表、索引、列与运行角色权限，再继续部署和实际通知验收。

参考：https://neon.com/docs/get-started/query-with-neon-sql-editor 与 https://neon.com/docs/manage/branches 。
