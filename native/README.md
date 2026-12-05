# MIRU iOS
海外首发保留剧情、社区、AI、邮箱/Apple/Google 登录和钻石内购；首版无广告、无订阅。Bundle com.miru.plus.app，Team H79A5X8935，Apple ID 6834383803，最低 iOS 15。

## 当前审核候选
Build 12：`Archives/MIRU-Build12-Review.xcarchive`，`Archives/MIRU-Build12-Export/App.ipa`（约133MB）。补充新版个人页推广入口的iOS隐藏与点击拦截；原有网页功能保留。候选包签名、隐私/无广告及入口回归检查通过。Build11已由Apple接收并开始处理；Build12上传状态以 `../docs/ios-remediation/build12-review-artifact.json` 为准。尚未提交正式审核，真实Sandbox交易与授权凭证仍待完成。

## 最新真机测试版本
Build 11 已签名归档、分发导出并覆盖安装 iPhone12：`Archives/MIRU-Build11-StoreLoading.xcarchive`，`Archives/MIRU-Build11-Export/App.ipa`（133,025,692 字节）。用于区分 MIRU 服务器与 App Store 商品查询超时，保留 b11 媒体及原支付规则。最新用户反馈为 MIRU 服务器超时，Sandbox 交易尚未验收，未上传 Apple。旧候选记录如下。

## 当前候选
优先采用 1.0 Build 10 Optimized：`Archives/MIRU-Build10-Optimized.xcarchive`，分发包 `Archives/MIRU-Build10-Optimized-Export/App.ipa`（133,025,527 字节）。远程媒体 b11；原始 Build10 未优化包保留作为历史备份。尚未上传 Apple，实体录音、媒体和 Sandbox 验收待完成；ASC 内购尚未实时核对。见 `../docs/ios-remediation/iap-and-package-progress-20261205.txt`。

## 之前候选
2026-12-05 UTC：当前候选为 **1.0 / Build 10**，`Archives/MIRU-Build10-Remediation.xcarchive`，App Store 分发导出 `Archives/MIRU-Build10-Export/App.ipa`。与生产后端 `921c23c1` 及最新 ×10 钻石规则对齐。签名、11 份隐私清单、arm64、OAuth 和无广告检查通过；远程媒体 b10 共 6,509 文件全部核对 SHA-256。尚未上传或提交审核；实体录音、真实 Sandbox 购买和运营演练仍待验收。详见 `../docs/ios-remediation/release-progress-20261205.md`。本机发布配置先运行 `node tools/ios-release-check.mjs --check` 生成，`ios/release.public.xcconfig` 保持忽略。旧包历史如下。

1.0（Build 5）：Archives/AppStoreExport-Build5/App.ipa（917,377,546 字节）。实际 Release 签名归档及 App Store 分发导出成功；包标识、最终资源、分发 profile 和无 GMA/UMP 已核验。已通过 Xcode 上传到 App Store Connect，尚未提交审核。
用户已确认真机邮箱/Apple/Google 登录、剧本 AI、重启后登录和进度对话保留。真实 Sandbox 内购、Apple 授权撤销与注销仍待验证。服务端隐私、社区屏蔽举报、录音归属删除已部署并通过 22 项线上隔离验收。详见 ../docs/ios-launch-status.md。

## 2026-11-19 更新
Build 7（1.0/7，149 MB，剧情媒体在线按需下载）已上传并处理完成，但 Connect 版本页当前选的仍是 Build 5。本地已改 MIRUBridge.swift 的视频分块转发（见 ../docs/ios-launch-status.md），需打 Build 8 生效。冒烟测试：Debug 模拟器构建后 `xcrun simctl launch <设备> com.miru.plus.app --miru-smoke`，结果在 App 的 Library/Caches/miru-smoke.json。

## 构建
Node 22+，Xcode 26+。仓库根目录：
```sh
python3 source/build.py
node tools/prepare-ios.mjs
node tools/ios-release-check.mjs --check
cd native
node node_modules/@capacitor/cli/bin/capacitor copy ios
DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Release -destination 'generic/platform=iOS' -derivedDataPath DerivedDataNoAds -archivePath Archives/MIRU-Build5.xcarchive -allowProvisioningUpdates archive
```
归档已存在时用 Xcode Organizer 中现成归档，或为下一构建使用新路径。使用 cap copy ios 保留自定义 SPM；cap sync 可能重生成 Package.swift。公开配置唯一来源 ios-release.public.json；私钥、生产环境和审核密码不得打包或提交。

## 无广告
SPM 不含 AdMob/UMP，无广告初始化、奖励任务或广告隐私入口。网页/Android 原有行为保留，广告源码留在 MIRU_ADS 条件内；本版不能远程开启广告。

## 提交
账号资料见 ../docs/ios-account-setup.md；材料见 ../docs/ios-app-store-submission.md。税务证明按用户决定暂搁置，其余截图、隐私/年龄、真实内购和上传继续完成。导出 IPA 不代表 Apple 已接收或通过审核。
