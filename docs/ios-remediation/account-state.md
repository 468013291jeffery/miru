# 账号、钱包异步归属与存档整改记录

日期：2026-12-04。基线：Build 8，`0d03bf4b251f99c4d4c6b56a6261b61456a37327`。实施目录为独立工作树 `miru-ios-remediation`，没有修改原工作树的 Aptoide 工作；本记录不代表上线或 App Review 通过。

## 复现与修复

补充报告 C02–C05 已转为正确行为测试，运行真实前端函数与真实 `api/state.js`。HTTP、DOM、浏览器存储使用合成边界；数据库为隔离内存 PGlite，没有生产账号、生产数据库或付费模型调用。

| 缺陷 | 修复行为 |
| --- | --- |
| 退出只清凭据，B 上传 A 的对话、记忆、角色 | 切换／退出前按 uid 将完整本机状态保留在独立 localStorage 键中，不复制凭据；B 先获得自己的副本或干净状态，再恢复云端。B 的空存档／读失败不会展示 A 的内容。切回 A 可恢复未同步本机进度。存储失败时阻止切换，保留当前数据并提示。 |
| 合理游客升级可能受账号清理影响 | 同 uid 的游客绑定保留进度与基础版本；未登录游客升级到新创建账号保留游客进度。已有正式 A 不能走游客迁移分支。 |
| WQ 延迟发送时读取 B 的凭据，旧响应修改 B 余额 | 请求在发起时捕获 uid、token、账号代次和账号对象；排队操作继续使用原账号凭据／原幂等 key。响应落地核验会话，包括 A→B→A；不允许旧响应改写当前余额、版本或 UI。 |
| 409 只改版本，下次用旧正文覆盖远端 | 409 保留本机版本与正文，暂停自动上传。在账号卡中提供云端／本机副本选择。被替换的副本保存在本机，可通过“恢复上次保留的副本”取回。明确选择本机时使用已确认远端版本做 CAS；若远端再次改变，继续冲突。 |
| 两个相同基础版本写入均成功 | 服务端非零版本使用带 `WHERE ver=$base` 的原子 UPDATE；首次写入使用带版本条件的 `ON CONFLICT`，并发首存也只有一个成功。失败返回最新副本和 409。`force` 不再绕过版本保护。 |
| 其他异步存档竞态 | 保存期间产生的新修改保持 dirty；旧 pull 不能覆盖较新的 pull；pull 与 push 相交时不回退已保存版本；选择云端期间的新编辑仍保留并要求再次选择。存档中的旧钻石不能覆盖钱包权威余额。切换前结束通话、停止声音，最终通话记忆先归入旧账号副本。 |

对集成公开 `cloudSession()`、`cloudCurrent(session)`；每次登录／退出发送 `miru:account-change`，detail 只有 uid 与 epoch。`cloudAuth()` 保持同步接口。通用 `capi` 丢弃过期会话响应；云端读写另外检查会话及各自请求身份。

## 测试证据

改生产代码前：

- `node tools/account-isolation-selftest.cjs`：3 PASS / 11 FAIL；直接观察到 B 凭据发送 A 扣钻、私有状态残留、旧响应污染、409 后继续上传等。
- `node tools/state-cas-selftest.cjs`：1 PASS / 5 FAIL；同基础版本及并发首存均实际得到 `[200,200]`，正确结果应为 `[200,409]`。
- `node tools/ios-login-selftest.cjs`：原基线 PASS。

补充边界测试亦先 RED：云存档旧余额覆盖钱包为 `999 !== 100`；同会话旧 pull、pull/push 相交、选云端期间新编辑三个场景为 15 PASS / 3 FAIL。

最终执行结果：

| 命令 | 结果 |
| --- | --- |
| `node tools/account-isolation-selftest.cjs` | 19 PASS / 0 FAIL |
| `node tools/state-cas-selftest.cjs` | 6 PASS / 0 FAIL；隔离 PGlite |
| `node tools/ios-login-selftest.cjs` | PASS；保留 iOS 权威登录余额快速进入、跨账号恢复等待和 Web 等待行为 |
| `node tools/save-instrument-check.mjs` | 6 PASS / 0 FAIL；已有生成产物的存档观测接线检查 |
| `node tools/server-runtime-selftest.cjs` | PASS |
| `node tools/iap-selftest.mjs` | 33 PASS / 0 FAIL |
| `node --check source/src/app68_cloud.js`、`app70_login.js`、`api/state.js` | PASS |

`tools/ios-login-selftest.cjs` 仅补齐账号选择／代次的新测试装配，原行为断言不变。钱包回归最初 21 PASS / 2 FAIL 是新鉴权入口使无 AUTH_SECRET 的旧 signup fixture 提前返回；固定合成测试密钥后为 23 PASS / 0 FAIL。Sandbox 策略另见 [钱包整改记录](sandbox-wallet.md)。`api/state.js` 原为 CRLF，本轮统一 LF；未改动记忆接口行为。

## 限制和发布前实测

- 本机备份沿用浏览器 localStorage；没有新增加密存储，也不会恢复已在旧版本中丢失或上传过的数据。清除应用数据将删除本机副本；空间不足时需要先释放空间，不能跳过保留步骤直接切换。
- 自动冲突合并未实现。用户明确选择一个副本，保留被替换副本；每账号只保留最近一次恢复副本。此前已经失去 uid 的旧版退出数据，无法凭历史匿名状态准确还原其原账号。
- 仍需两台真实 iOS 设备／专用 A、B 账号测试：A 未同步时退出、新 B、空 B、断网 B、重启后切回 A、延迟扣钻与回包、双设备冲突、手动选择及恢复副本、低存储空间。验证账号卡按钮的可见性、操作提示与实际流水。
- PostgreSQL 原子写入已在 PGlite 运行；部署后还需在隔离的真实后端账号验证并发 HTTP 请求。没有向线上部署，也没有执行真实扣费或 Sandbox 交易。

变更文件：`source/src/app68_cloud.js`、`source/src/app70_login.js`、`api/state.js`、`tools/account-isolation-selftest.cjs`、`tools/state-cas-selftest.cjs`、`tools/ios-login-selftest.cjs`、本记录。生成 `index.html` 与原生文件由集成任务处理。
