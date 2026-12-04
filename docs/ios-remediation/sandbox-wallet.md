# iOS Sandbox 钱包：受控审核／测试账号方案

日期：2026-12-04。对应补充报告 F05／C07。已实现代码与隔离测试，尚未配置线上名单、执行生产资产审计或进行真实 Sandbox 交易；不代表部署或 App Review 通过。

## 策略与范围

- 服务端独立环境变量 `IAP_SANDBOX_USER_IDS` 保存允许接收 Sandbox 内购的专用 MIRU 用户 uid；使用逗号或空白分隔，按完整 uid 精确匹配，不支持通配符。空配置默认拒绝 Sandbox。
- `/api/wallet` 先使用现有 Apple 验签，再检查 bundle、账号 token、交易字段；只根据已验签的 `environment` 和已认证的 uid 执行名单策略。客户端的 `environment`、`test`、`uid`、`platform` 等字段不能覆盖判定。
- 名单账号可完整执行 Sandbox 充值、首充奖励、扣钻、幂等重放；仍记录 `test=true`、`environment=Sandbox`。普通账号收到 403 与 `use_dedicated_test_account` 提示，不产生余额、订单或流水入账。名单校验在已入账重放之前，移出名单后也不能继续重放 Sandbox 请求。
- `Production` 交易不受该名单限制，继续沿用原来的验签、账号绑定、商品映射、幂等与原子钱包逻辑。内部 `W.purchase` 的 iOS Sandbox 路径也执行同一策略。没有更改 Web 的显式 PAY_TEST 模式、Android Play 路径或现有钱包 SQL 函数；生产部署仍须保持 PAY_TEST 关闭。

这是按账号限制的最小受控方案。测试／审核账号仍使用现有钱包，不能当作正式用户账号使用，也不能宣称已实现全量的 Sandbox／Production 双钱包隔离。

## 审核与发布约束

部署负责人需要预建专用测试、审核账号，核对真实 uid 后设置名单，并在正确环境中验证。审核备注应提供可登录的专用审核账号及内购路径。

**审核员临时新建的 MIRU 账号会产生未知 uid，默认不能接收 Sandbox 充值。** 若审核必须覆盖自建账号内购，需要在核实后把该 uid 加入名单，或改为完整环境隔离方案；不能为了测试方便改成允许所有 Sandbox。已绑定普通账号的待交付交易不能转移到别的 MIRU 账号，需要在原账号获得许可后重试。本方案不适用于公开 TestFlight 的普通账号自由充值。

## 历史资产只读审计

本轮不删除、不扣减、不重标任何历史余额。部署前由有权限的负责人在只读会话执行以下审计，保留脱敏汇总与处置决定；本轮未连接生产数据库，以下是待执行查询。

```sql
BEGIN READ ONLY;
-- 按账号与历史标签盘点已入账测试／正式订单；金额包含原订单记载的奖励。
SELECT user_id, environment, test, status,
       count(*) AS orders, sum(gems) AS credited_gems
FROM orders
WHERE platform = 'ios'
GROUP BY user_id, environment, test, status
ORDER BY user_id, environment, test, status;

-- 早期 environment 列的默认值可能为 Production，test=true 的矛盾标签不能自动推断。
SELECT user_id, count(*) AS ambiguous_orders, sum(gems) AS ambiguous_gems
FROM orders
WHERE platform = 'ios'
  AND ((test = true AND environment <> 'Sandbox')
       OR (test = false AND environment = 'Sandbox'))
GROUP BY user_id;

-- 找出可能混有测试入账的当前钱包；不把历史测试总额直接当成可扣减余额。
SELECT w.user_id, w.gems AS current_balance,
       sum(CASE WHEN o.environment = 'Sandbox' OR o.test = true THEN o.gems ELSE 0 END) AS test_order_gems,
       sum(CASE WHEN o.environment = 'Production' AND o.test = false THEN o.gems ELSE 0 END) AS production_order_gems
FROM wallet w
JOIN orders o ON o.user_id = w.user_id AND o.platform = 'ios'
GROUP BY w.user_id, w.gems
HAVING bool_or(o.environment = 'Sandbox' OR o.test = true);
ROLLBACK;
```

将结果与完整 ledger、订单状态、退款及实际交易验签信息核对。历史测试钻石可能已消费，正式充值与奖励也可能混在余额中；不能简单从现有余额减去测试订单合计。任何后续迁移应按账号形成可追溯、可回滚的账务方案，保持正式用户资产不变，另行验证后实施。

## RED → GREEN 证据

`node tools/iap-sandbox-selftest.cjs` 在修复前为 **5 PASS / 5 FAIL**：无名单、子串账号、客户端伪报、撤销名单后的重放都实际返回 200；内部 helper 也继续发测试钻石。修复后为 **10 PASS / 0 FAIL**。

专项测试通过实时生成的测试证书签署 JWS，调用真实 Apple 验签库与真实钱包 handler／SQL，根信任仅由测试进程传入；隔离内存 PGlite，关闭测试证书的在线检查。没有使用生产信任覆盖、生产数据库、Apple 网络请求或真实交易。

| 回归 | 结果 |
| --- | --- |
| Sandbox 专项 | 10 PASS / 0 FAIL；名单默认拒绝、精确匹配、完整充值消费、幂等重放、Production、签名防篡改、账号 token 绑定、历史资产保留 |
| `node tools/wallet-selftest.cjs` | 23 PASS / 0 FAIL；为隔离测试设置固定 AUTH_SECRET 与专用 review 名单 |
| `node tools/iap-selftest.mjs` | 33 PASS / 0 FAIL |

仍需验证：部署配置中的真实审核／测试 uid、至少一笔允许账号 Sandbox 完整购买与消费、普通账号 Sandbox 拒绝且不入账、Production 回归、未完成交易重试，以及历史资产审计。不要在公开 TestFlight 前省略账号限制说明或把该方案误记为完整钱包隔离。

变更文件：`api/_wallet.js`、`api/wallet.js`、`tools/wallet-selftest.cjs`、`tools/iap-sandbox-selftest.cjs`、本记录。未新增数据库迁移、未自动调整现有资产。
