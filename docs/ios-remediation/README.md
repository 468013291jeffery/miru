# MIRU iOS 首次审核整改总记录

## 当前交接更新

最新核验请先阅读 [2026-12-04 接手后整改记录](closeout-2026-12-04.md) 和 [Build 9 实际归档记录](build9-artifact.json)。已完成应用隐私清单、arm64、废弃音频路由清理、本机发布配置、媒体物化、b9 独立媒体快照、外置主脚本/剧情文件打包、延迟网页广告排除及记忆同步账号隔离补修。

最终候选是 `native/Archives/MIRU-Build9-Remediation-r2.xcarchive`，签名验证和实际包内检查通过；20 组针对性自动化通过。音频台账当前是 **238 条（77 BGM / 161 音效）**，下方历史记录中的 120 条仅对应旧基线。

按产品负责人指示，全站成人开关已在生产关闭并验证直链返回 451/disabled，没有删除内容。新版后端尚未部署：通知表待 owner 迁移，现有生产数据库账号没有建表权限；审核 Sandbox 名单与旧 TTS 缓存也待发布接线。真机、真实 Sandbox 交易和实体录屏仍未验收，不能据此立即重新提交。以下保留原工程师阶段记录供追溯。

更新日期：2026-12-04。基线：Build 8 / `0d03bf4b251f99c4d4c6b56a6261b61456a37327`。工作树：`miru-ios-remediation`，分支 `codex/ios-review-remediation-20261204`。

**本记录不代表已具备重新提交条件。** 代码与自动化回归已完成到可验收的程度；实体 iPad 录音、真实 Sandbox 交易、Apple 审核后台资料和 UGC 录屏四项没有在本机执行，必须先做完才能提交。

## 一、结论

| 类别 | 状态 |
| - | - |
| 已确认拒审项（R01 录音、R02 屏蔽通知与即时移除） | 代码已改，自动化通过；**真机未验** |
| 必须落实或证明（R03 24 小时处置、R04 条款与录屏路径） | 后台能力与流程已就绪；**录屏未拍，值守人未确认替班** |
| 发布验收（R05 内购、R06 隐私与登录） | 代码与隔离测试通过；**真实 Sandbox 交易未做** |
| 条件性（R07 分级、R08 素材权利） | R07 已核对一致、无需改代码；R08 按产品负责人声明保留原音轨，台账已建，**逐条授权凭证待补** |
| 可延期项 | 未触碰（广告、订阅、推送、重构） |

## 二、需求对照表

| 编号 | 实现位置 | 证据 | 剩余 |
| - | - | - | - |
| R01 iPad 首次录音 | `native/ios/App/App/MIRUBridge.swift`、`native/ios-microphone.js`、`source/src/app144_discfix.js` | `node tools/native-microphone-selftest.cjs`（17 例，含真实 Swift 状态机与临时文件清理）、Swift 双 SDK 类型检查 | 实体 iPad／iPhone 干净安装录音与拒绝后恢复 |
| R02 屏蔽通知开发者＋即时移除 | `api/works.js`、`api/_moderation.js`、`source/src/app95_safety.js`、`source/src/app68_cloud.js` | `tools/moderation-selftest.cjs`、`tools/moderation-client-selftest.cjs` | 生产部署与真实邮件到达 |
| R03 24 小时处置 | 复用 `api/admin.js` 后台；流程见 `moderation-operations.md` | 后台审计字段与邮件重试逻辑在 selftest 中覆盖 | 值班人实际处置演练；替班人未定 |
| R04 条款与可发现路径 | `source/src/app70_login.js`、`source/src/app95_safety.js`、`terms.html` | 登录前条款块、举报/拉黑/解除拉黑入口保留 | 实体设备 UGC 录屏 + 审核备注路径核对 |
| R05 Sandbox 内购 | `api/_wallet.js`、`api/wallet.js` | `tools/iap-sandbox-selftest.cjs`（10 例）、`wallet-selftest` 23 例、`iap-selftest` 33 例 | 名单 uid 配置、真实 Sandbox 购买与补发、商务页状态 |
| R06 AI 许可与登录 | `api/longcat.js`、`api/tts.js`、`api/_lib.js`、`api/auth.js`、`source/src/app*.js` | `ai-auth-selftest`（60 例）、`ai-auth-client-selftest`（12 例）、`ios-ai-consent-selftest`、`ios-login-selftest` | 真机回归；`AUTH_SECRET` 部署配置 |
| R07 分级与玩法 | 无需改代码；见 `age-rating.md` | `gc.capHow` 已披露扭蛋概率；骰子为叙事道具 | 后台问卷逐项核对 |
| R08 素材权利 | 不改音频；`docs/ios-remediation/audio-assets.json` | `tools/ios-audio-selftest.cjs`（5 例）确保 120 条音轨全部入账且哈希一致 | 逐条授权凭证；`rightsStatement.verified` 仍为 false |

## 三、2026-12-04 本轮改动

- 撤销了「用自研音轨替换全部 120 条音频」的方案（产品负责人确认持有授权）。`tools/prepare-ios.mjs`、`tools/ios-package-selftest.mjs` 回到原打包逻辑，仅保留 `ios-microphone.js` 注入；`tools/ios-audio-selftest.cjs` 改为音频权利台账完整性测试。
- 新增 `docs/ios-remediation/audio-assets.json`：120 条（57 BGM / 63 音效）路径、时长、大小、SHA-256、权利声明。
- 新增 `docs/ios-remediation/age-rating.md`：R07 玩法与分级对照。
- 已知遗留：`native/ios-audio.js` 是上一版替换方案的残留文件，已不再被任何入口加载，需要手工删除（本轮删除操作被权限策略拦截）。

## 四、测试日志

全部在隔离环境执行，未连接生产数据库、未调用付费模型、未使用真实用户账号。

| 命令 | 结果 |
| - | - |
| `node tools/ios-audio-selftest.cjs` | 5 passed, 0 failed |
| `node tools/ios-package-selftest.mjs` | PASS |
| `node tools/account-isolation-selftest.cjs` | 19 passed, 0 failed |
| `node tools/state-cas-selftest.cjs` | 6 passed, 0 failed |
| `node tools/moderation-selftest.cjs` | PASS |
| `node tools/moderation-client-selftest.cjs` | PASS |
| `node tools/ai-auth-selftest.cjs` | 60 passed, 0 failed |
| `node tools/ai-auth-client-selftest.cjs` | 12 passed, 0 failed |
| `node tools/ai-auth-ops-selftest.cjs` | 6 passed, 0 failed |
| `node tools/ai-auth-vps-selftest.cjs` | PASS |
| `node tools/native-microphone-selftest.cjs` | 17 passed |
| `node tools/iap-sandbox-selftest.cjs` | 10 passed, 0 failed |
| `node tools/wallet-selftest.cjs` | 23 passed / 0 failed |
| `node tools/iap-selftest.mjs` | 33 passed, 0 failed |
| `node tools/ios-login-selftest.cjs` | PASS |
| `node tools/ios-ai-consent-selftest.cjs` | PASS |
| `node tools/ios-bridge-selftest.cjs` | PASS |
| `node tools/ios-network-selftest.cjs` | PASS |
| `node tools/native-policy-selftest.cjs` | PASS |
| `node tools/server-runtime-selftest.cjs` | PASS |
| `node tools/voice-delete-selftest.cjs` | 9 passed, 0 failed |
| `node tools/voice-privacy-selftest.cjs` | 2 passed, 0 failed |
| `node tools/apple-auth-selftest.cjs` | 19 passed, 0 failed |

详细行为说明见 `account-state.md`、`ai-auth.md`、`microphone.md`、`moderation-operations.md`、`sandbox-wallet.md`、`device-acceptance.md`。

## 五、提交前必须补的四件事

1. **实体 iPad 与 iPhone 干净安装录音**（T01–T04）。这是 Apple 本次直接拒审项，模拟器与类型检查不能替代。
2. **真实 Sandbox 交易闭环**（T12–T13），含名单账号配置与一笔中断补发。
3. **UGC 与录音两段实体设备录屏**，并确认审核人员能打开链接（T05、T07–T11、录屏脚本见 `device-acceptance.md`）。
4. **App Store Connect 后台核对**：年龄分级问卷、7 个内购与版本关联、付费协议与银行税务状态、隐私答案与实际数据流。

## 六、发布接线注意

- `AUTH_SECRET` 必须独立配置，缺失时认证返回 503 且不调用上游；不要在本次部署中无故更换仍有效的密钥。
- 新表（`moderation_notifications` 等）必须先由数据库 owner 迁移，再切后端；`MIRU_SKIP_SCHEMA=1` 时不会自动建表。
- 发布时清理旧 `/api/tts` 的动态 CDN 缓存（旧版曾允许一年共享缓存）。
- `IAP_SANDBOX_USER_IDS` 只能填审核／测试账号的完整 uid；不要为方便改成放行所有 Sandbox。
- 打包基线必须来自独立发布分支，不能拿混有 Aptoide 或其他渠道改动的工作目录归档。
