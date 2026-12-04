# AI 服务鉴权与认证配置整改

整改分支为 `codex/ios-review-remediation-20261204`，基于 Build 8 / `0d03bf4b`；所有修改留在隔离工作树 `miru-ios-remediation`。未修改原始脏工作树、暂存、提交或发布。

## 修复行为

- `/api/longcat` 在 SCNet 模型发现、文本请求、Omni、embedding 和各类探测之前验证会话。Edge 只使用 Web API，通过可信认证后端调用真实账户检查，保留现有流式、非流式和模型故障切换。
- `/api/tts` 对语音合成、Omni、图片/视频生成与查询、探测和豆包票据统一调用 `needAI`。普通用户仍使用原有 `needActive`，逐次检查账户状态及 `tv`。管理员必须经过 `whoAdmin` 的数据库状态、版本和角色检查，且当前数据库角色具备 `config` 或 `scripts` 权限；令牌中的角色不能授予此权限。
- 合法的 `GET ?vref=` 随机能力链接和 `GET ?doubao_check=` 签名回调保持可访问。它们只返回已有参考片段或校验结果，不合成内容。携带 `vref` 的 POST 不能绕过鉴权。
- 动态合成音频使用 `private, no-store`，避免共享缓存跳过账户检查。播放器继续复用设备内的音频 Blob；静态媒体文件未改动。
- Web、Android 和 iOS 的现有文本、配音、语音通话、图片、视频与豆包调用携带当前会话。图片缩放之前捕获凭据，并在同一任务查询时沿用。只有同源 HTTP(S) API 和明确列出的 MIRU 后端会收到账户凭据；用户指定的模型地址继续只收到其个人模型 Key。
- 豆包票据缓存按会话隔离，并在 60 秒后重新获取，短于服务端原有两分钟票据有效期。账户代理中的切换/退出清理会关闭通话和播放。
- 管理控制台的模型、embedding、千问探测及脚本生成沿用现有管理员令牌。两个离线工具改为显式读取 `MIRU_AI_BEARER_TOKEN`，缺少时在文件写入、浏览器启动或模型请求之前报错。
- 原生 bootstrap 增加四个已确认的录音方法转发。实时通话在 WebKit 缺少音频采集 API 时先请求原生麦克风权限，再给出可恢复的错误提示；Swift 与录音适配器详见 `microphone.md`。

## 独立认证密钥

`AUTH_SECRET` 必须独立配置。删除了 LongCat Key 和公开开发字符串作为认证密钥的回退；空值或全空白值也视为未配置。此时不能签发或验证会话，认证请求返回 503，AI 上游不会被调用。

已配置的 `AUTH_SECRET` 原始字节和 HMAC 格式保持不变，因此现有合法会话兼容。不要在本次部署中无故替换有效密钥。历史上依赖回退密钥的部署需要先配置独立密钥，再由用户重新登录。密钥应由部署的私密配置管理，不写入代码、日志或报告。

Edge 认证请求固定解析到 `MIRU_AUTH_ORIGIN` 下的 `/api/auth?session=1`，默认 `https://miru.plus`。该环境变量仅用于部署自己拥有的认证后端，例如独立预览环境；不能从客户端 Host、Origin 或 URL 推导。仅允许 HTTPS 且不允许 URL 用户名/密码；禁止跟随跳转。超时、跳转、无效认证响应或后端失败均返回 503，不请求模型。成功响应仅为 `{ "ok": true }`。

VPS `/healthz` 仅新增布尔值 `authConfigured`，不暴露密钥、令牌或密钥片段。离线工具需要的是有效的 MIRU 账户/授权管理员会话令牌，不能填入 `AUTH_SECRET` 或模型 API Key。

## 共享部署接线

按主代理要求，`_lib.SCHEMA` 引入 `_moderation.SCHEMA`；VPS 启动后立即尝试处理通知，随后每 60 秒重试，单进程禁止重叠，定时器 `unref`。失败日志只表示投递不可用/待重试，不输出异常或密钥。`MIRU_SKIP_SCHEMA=1` 时仍由部署迁移创建表，不能依赖线上请求自动建表。

发布时必须清理旧 `/api/tts` 的动态 CDN 缓存：旧版本明确允许一年共享缓存，单独改响应头不能证明已有缓存全部失效。无需清理静态配音/媒体资源。

## 测试证据

所有新增 API 用例执行真实处理器，数据库为内存 PGlite，外部模型 HTTP 与邮件被隔离。VPS 用例启动真实 `deploy/server.cjs` 子进程，未使用付费模型或生产数据库。

| 命令 | 结果 |
| --- | --- |
| `node tools/ai-auth-selftest.cjs` | 修复前 9 通过 / 40 失败；最终扩展为 60 通过 / 0 失败 |
| `node tools/ai-auth-client-selftest.cjs` | 首轮 2 通过 / 8 失败；原生权限和登录错误提示另经 RED→GREEN；最终 12 通过 / 0 失败 |
| `node tools/ai-auth-ops-selftest.cjs` | 首轮 0 通过 / 5 失败；最终 6 通过 / 0 失败 |
| `node tools/ai-auth-vps-selftest.cjs` | 首轮确认通知表缺失；接线后真实 VPS 匿名调用 401、已登录流式文本/音频 200、布尔就绪信息和启动投递均通过 |
| `node tools/voice-delete-selftest.cjs` | 9 通过 / 0 失败；缓存断言改为执行完整 TTS 处理器，保留六项删除/重录行为测试 |
| `node tools/voice-privacy-selftest.cjs` | 2 通过 / 0 失败 |
| `node tools/apple-auth-selftest.cjs` | 19 通过 / 0 失败 |
| `node tools/iap-selftest.mjs` | 33 通过 / 0 失败 |
| `node tools/wallet-selftest.cjs` | 增加独立测试密钥后 23 通过 / 0 失败；后续 Sandbox 修改由账户代理接管 |
| `node tools/native-policy-selftest.cjs` | 通过 |
| `node tools/ios-ai-consent-selftest.cjs` | 通过 |
| `node tools/ios-network-selftest.cjs` | 通过 |
| `node tools/ios-login-selftest.cjs` | 通过 |
| `node tools/ios-bridge-selftest.cjs` | 通过 |
| `node tools/server-runtime-selftest.cjs` | 通过，受限服务继续跳过 DDL，迁移仍包含完整 schema |
| `node --check`（13 个 CommonJS/浏览器源文件）及 `node --input-type=module --check < api/longcat.js` | 14 个修改后的运行时文件语法通过 |

覆盖缺失、伪造、过期、撤销、封禁、删除中、已删除及不存在账户；管理员数据库权限与版本；认证故障关闭；先鉴权再发现模型；流式/非流式文本、Omni、图片/编辑、视频的正常行为；能力链接；独立密钥与旧签名兼容；客户端凭据隔离和真实 VPS 适配器。

## 回移植与验收范围

遵守 `MERGE-RULES.md`，仅在 Build 8 对受保护的 `_lib.js`、`tts.js`、`longcat.js` 做局部补丁。主代理已抓取 `origin/main` 的 `954ac9e1` 并复核；对照快照包含额外 OpenRouter、geo 等线上行为。回移植必须保留主分支这些实现及全部既有导出，不得用 Build 8 整文件覆盖。CORS 中 `miru.plus`、原生精确来源和原有站点规则均保留。

未访问生产数据库、未发真实邮件、未调用付费 AI、未执行带真实令牌的离线生产内容生成。真实密钥配置、认证后端网络延迟、CDN 清理和上线后的设备实测仍需在部署验收完成；本文件不声称这些生产步骤已执行。
