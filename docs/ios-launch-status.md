# MIRU iOS 首发状态
更新时间：2026-11-19。分支 codex/ios-app-store。海外首发，无广告，保留剧情、社区和 AI。Build 4–7 均已上传 App Store Connect 并处理完成（TestFlight 显示「准备提交」）；尚未提交审核。

## 2026-11-19 23:40：已提交审核

- 付费 App 协议、银行、税表（美国 W-8BEN、巴西、墨西哥）均已生效。
- 模拟器（Debug 临时钩子，已还原）23:02 实测 StoreKit 返回 7/7 商品：5=$0.99、16=$2.99、28=$4.99、60=$9.99、125=$19.99、330=$49.99、700=$99.99。gems_125 早先缺失为 Apple 侧同步延迟，配置无误。
- 充值页截图（iPhone 18 Pro，1206×2622，`iap-review/topup.png`）已上传到 7 个商品的「审核信息」。
- 提交草稿：iOS App 1.0 (Build 8) + 7 个内购，共 8 项，已点「提交以供审核」，版本状态「正在等待审核」。发布方式：手动发布。
- 未做：真实 Sandbox 购买与到账验证（服务器 `api/_iap.js` 支持 Sandbox 环境，签名夹具 33/33 通过）。审核员会走 Sandbox 购买，若被 2.1 拒绝优先查这条链路。
- 小问题（不影响审核）：充值页商品顺序按 StoreKit 返回顺序排列，未按数量排序，下个版本修。

## 2026-11-19 下午：Build 8 上传与提审准备
- Build 8（1.0/8）= Build 7 + 视频分块转发（ced7a0b），素材仍用服务器 b7（3330 个复核通过，未动服务器）。注意：`python3 source/build.py` 会用旧规则源重写 api/_rules.js、miru_rules.js、index.html，丢掉 11-17 加的「小游戏数量」「章节目标」两段；本次已还原这三个文件，只跑 prepare-ios / release-check / remote-check / cap copy。归档 Archives/MIRU-Build8.xcarchive，xcodebuild -exportArchive 直接上传成功，Connect 处理完成。
- Connect 已改：版本页构建换成 Build 8；版权「2026 Yingtai Shao」（账号持有人）；内容版权「含第三方内容（社区作品）且有必要权利」（依据 terms 用户授权条款）；审核备注追加在线媒体与扭蛋概率说明；发布方式改为手动发布；技术支持网址由 contact.html 改为 https://miru.plus/privacy.html（线上 contact.html、about.html 返回 404，生产从未部署；privacy 页「Your controls and contact」有联系邮箱）。年龄分级问卷已完整（18+，UGC/社交=是，未接 Declared Age Range API 故未满 13 岁限制=否），未改。审核账号登录线上实测 200。
- 已建「草稿提交」（含 iOS App 1.0 (8)），**未点提交**。阻塞：
  1. 付费 App 协议「等待用户信息」：缺 U.S. Certificate of Foreign Status of Beneficial Owner；银行信息「正在处理」。协议未生效时 StoreKit 返回 0 个商品——模拟器实测充值页显示「Products are unavailable」，`MIRUNative products → {"products":[]}`。
  2. 7 个内购加入草稿被拒：每个都缺「审核信息」截图。需在商品能加载后从充值页截图上传（协议生效后再截）。
- 部署待办：把 contact.html / about.html 部署到生产后，可把技术支持网址改回 contact.html（版本可编辑时）。

## 2026-11-19 Connect 实况与本轮修改
- Connect 版本页 1.0「准备提交」，**构建版本仍选的是 Build 5**（917 MB 全量包）。Build 7（149 MB 两层包）已处理完成但未被选中；审核备注尚未追加 Build 7 的在线媒体说明。版权栏现为「2026 tiger」，需持有人确认为真实权利人名称。TestFlight 没有任何测试群组，Build 7 尚未经真机安装验证。
- 模拟器（iPhone 18 Pro，iOS 27.2）实测 Build 7 在线媒体：3330 条清单、图片/音频整取、视频分段 206、中文文件名、缓存复用、北灯小游戏页全部正常；DEBUG 冒烟测试新增真实 `<video>` 播放检测（首帧时间、播放推进）。
- 发现 b7 中 19 个 MP4（约 138 MB，含多个首页封面视频）的 moov 索引在文件末尾（未 faststart）。原代码对 `bytes=0-` 会把整段视频下载完才交给播放器，慢网下起播要等整个文件。已改：转发给服务器的范围请求分块（首块 512 KB，之后每块 2 MB），播放器照常续取；本地缓存文件的 Range 解析改为严格解析（支持 `bytes=-n`，非法范围回退整文件）。17.3 MB 视频首帧：改前 2.8–9.6 s，改后 1.9–2.9 s（同一网络，波动较大；网速越慢差距越大）。11 项范围解析边界测试、7 项 iOS 自测、模拟器 Debug 和真机 Release 编译均通过。**此修改需打 Build 8 才生效。**
- 下一版内容（b8）建议：prepare-ios 对 MP4 做 `-movflags +faststart` 重封装（不转码）后再生成清单与服务器快照。

## 已完成
- 真实 iPhone：用户确认邮箱、Apple、Google 登录成功，剧本 AI 收到完整回复，关闭后台重开后登录、剧情进度和对话保留。Google 授权后约 3–10 秒进入首页；继续延期性能优化。
- Apple 专用 Sign in with Apple Key 已经持有人当次确认创建并安全部署；服务端令牌加密密钥持久保存，未进入 Git。
- 合并当前 main 05db359，merge commit 5378563，保留最新剧情和播放器修复。语音删除等待服务器成功后再清理本机引用；失败保留重试状态。参考音频和自定义克隆结果改为 private, no-store；普通预设缓存不变。
- Build 5（1.0 / 5）实际 Release 签名归档与 App Store 分发导出成功。IPA：native/Archives/AppStoreExport-Build5/App.ipa，917,377,546 字节。已核验 Bundle、Team、版本、最终资源、概率披露与抽取实现、分发 profile 和无 GMA/UMP。Xcode 显示 App 1.0 (5) uploaded；仍须在 Connect 核对处理状态并选择构建，不等于审核通过。Build 4 先前验证和上传成功，现由 Build 5 取代作为提审候选。
- 专用普通权限审核账号已创建，真实邮箱密码登录 HTTP 200；随机密码仅存本机受限文件和 Connect 私密审核字段，不写入仓库。用户名和密码填写后保存按钮已禁用。
- Connect 已保存英文描述、关键词、审核说明、技术支持 URL、英文副标题及隐私政策 URL；主分类“娱乐”。联系人由持有人填写。重新查看时版权栏为空，已请持有人给出准确版权文字。
- 隐私标签 17 类已根据自有代码和实际 GoogleSignIn 隐私清单填写用途、账号关联及不追踪；持有人确认最终合规承诺后发布，Connect 显示发布成功。年龄问卷按持有人确认的内容频率填写，普通暴力与持续残酷细节区分，已保存覆盖为 18+；如韩国要求额外编号仍须按实际后台条件处理。
- 发现可购买钻石参与的心跳扭蛋缺少购买前概率披露。按 Apple 3.1.1 仅补中英说明，三种奖励改为等概率抽取，与角色各 1/2 的原选择一致；价格和免费次数保留。8 项回归通过，独立审查通过，最终 IPA 已包含。
- Build 5 模拟器实际专用账号登录、故事目录加载和英文多角色 AI 回复已观察；iPhone 18 Pro 原始截图已保存。其 1206×2622 是中屏规格，不能代替大屏必需截图；正以原生大屏与 iPad 采集，不拉伸伪造。
- App 和七个消耗型钻石商品均保存 17 个销售地区：美国、加拿大、南美洲 12 国、日本、韩国、台湾。无广告、无订阅。

## Build 7（2026-11-17）：两层打包
- Build 6（合并 main c0b2708 后）2.0 GB，主要是新剧的场景图、立绘、配音和视频。Build 7 改为两层：包内只留外壳、JS/JSON 数据、通用 UI 图音、首页引用和封面；其余 3330 个剧情媒体（约 1.99 GB）放服务器。
- 打包：tools/prepare-ios.mjs 生成 native/www/ios-remote.json（路径 → 大小 + SHA-256），包内 400 KB 以上 JPG 用 sips 重压；scripts/ 下只打包外壳引用的页面（北灯小游戏 games.html，修复 Build 6 小游戏空白）。
- 原生：MIRUBridge.swift 的 MIRUAssetHandler 接管 Capacitor 资源请求，包里没有且在清单里的媒体从 https://miru.plus/ios-assets/b7/ 下载，校验大小与 SHA-256 后缓存在 Caches/miru-remote/b7；视频 Range 请求直接转发，边下边播。只放行清单内的媒体文件，不下载任何代码。旧版本缓存在启动时清理。
- 服务器：/var/www/miru-ios-assets/b7 为不可变快照（从生产 release 硬链接，3330 个 SHA-256 全部一致），nginx `location ^~ /ios-assets/` 只放媒体，一年 immutable 缓存；配置备份 /etc/nginx/miru-production.conf.before-ios-assets。main 以后改名或删素材不影响已上架版本；下一版用新目录（b8…）。
- 检查：tools/ios-remote-check.mjs（`npm run copy` 自动执行）逐个核对服务器文件存在、大小一致、类型为媒体，抽样核对 SHA-256；不通过不 cap copy。
- iOS 隐藏新人福利卡里的「邀请好友 +💎30」（app148_ios.js），与推广分佣一样仅 Web。

## 生产部署与验证
当前生产基线 /opt/miru/releases/05db359；核心 _lib、_apple、_wallet、_iap、_voice、auth、longcat 已逐项匹配候选。保留 miru_ovh_20261104 DML 运行角色，未授予 DDL。
本轮六文件 api/works.js、api/tts.js、api/i18n.js、api/translate.js、privacy.html、terms.html 已同步 current 和 shared/overrides；备份 shared/backups/ios-closeout-20261114T032755Z。
语音持久目录为 /opt/miru/shared/voices，store ID 保留旧默认语义。首次验收暴露 ProtectSystem=strict 阻止写入，部署已自动回滚；补充仅此目录的 ReadWritePaths 后再次上线成功。该必要存储权限在 API 回滚时保留，避免新录音无法删除；其他文件系统保护保留。

线上 22 项隔离验收全部通过：云进度存取、七商品映射、原生成人内容隔离、普通作品读取、屏蔽/解除/列表、举报快照、私有翻译不公开、录音上传与归属、持久注册、参考音频 no-store、跨账号删除拒绝、本人删除、注销清理、注销后访问拒绝、重试幂等。合成账号及内容清理核验通过；没有使用真实用户内容或支付。
apex/www 两域名原始五语言 i18n URL 共 10 项均 HTTP 200 / Cache-Control: no-store。未发现已配置的 CDN/proxy cache；新客户端删除旧翻译缓存并换用 private_v2。不能据此声称已擦除远端旧浏览器里的历史字节。

## 验证边界
- 当前变更回归：voice-delete 9/9、voice-privacy 2/2、AI consent、translation privacy、生产公开配置检查均通过。合并后完整 release-contract 和 narrative145 22 项此前通过。
- 既有钱包 23/23、Apple 授权/注销 PostgreSQL 20/20、签名交易夹具 33/33；夹具不是实际 Apple Sandbox 购买。
- 用户实测撤回 AI 许可后无回复，重新允许后恢复；未出现关闭提示。无提示体验延期；无真机网络抓包，不将“无回复”当作没有传输的独立证据。
- Apple 真机授权撤销/注销、麦克风拒绝和真实内购取消/购买/交付/重试尚未完成。

## 提交前剩余必要项
1. 按用户要求暂搁置的税务证明：美国 OVH 机房与 Foreign Status Certificate 中设备资产声明的适用性，已授权提交 Apple 财务咨询，待回复。最近确认付费协议“等待用户信息”；W-8BEN“使用中”，810 信息“有效”，银行已登记。不把登记当作付款资料审核通过。
2. 完成真实 Sandbox 内购与交付验收；补七商品审核截图，并随首版关联提交。映射正常不等于 StoreKit 商品实际可买。
3. 从最终候选取得 Apple 要求的大屏 iPhone/iPad 产品截图并上传；Build 5 已上传，待 Apple 处理后选择该构建并核对出口合规。
4. 年龄 18+ 和 App Privacy 已完成；内容权利声明及版权文字仍待持有人准确提供，不替持有人猜测合法权利归属。
5. 核验历史已泄露提供方凭据已撤销；不读取、测试或提交旧密钥。确认审核期间举报处理和服务可用。

## 保持延期
广告、Google 登录性能、AI 撤回提示体验、广泛重构、历史孤立对象全面盘点、极端并发和独立测试经济系统。不将这些工程优化增加为首次上架前置。
