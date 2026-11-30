# 带着地球，奔向你
⟦CHAR|埃里克|m|34|m1|男主角01；挪威籍；埃里克·索尔贝格 Erik Solberg；地表救援队长|深金棕短发，灰蓝眼，左眉浅疤，187cm宽肩，短胡茬；石墨黑与暗橙救援服，手背第4章后有敷料⟧
⟦CHAR|朱利安|m|32|m1|男主角02；英国籍；朱利安·默瑟 Julian Mercer；协同控制首席科学家|深棕微卷短发，灰绿色眼，细框眼镜，184cm清瘦；海军蓝制服，旧机械表⟧
⟦CHAR|拉斐尔|m|28|m1|男主角03；巴西籍；拉斐尔·科斯塔 Rafael Costa；重载驾驶员与机电技师|棕色皮肤，深棕卷发，琥珀棕眼，浅酒窝，186cm；褪色深棕工装，虎口旧烫痕⟧
⟦CHAR|周岚|f|43|f1|控制区值班主任|短发，深蓝制服，沉稳利落⟧
⟦CHAR|许禾|f|35|f1|医疗与转运负责人；女性朋友|卷发束起，白橙医疗识别服⟧
⟦CHAR|韩启明|m|52|m1|老工程师|灰发，厚实工装，旧工具盒⟧
⟦CHAR|米拉|f|38|f1|轨道观测工程师；远程协作|棕发，蓝灰舱内服，只通过通信画面出现在地面场景⟧



# CHAPTER 1｜地球听见了自己的回声
⟦ORIENT|bg⟧
⟦SET|native_v2,authored~toward-you-with-earth-v1⟧
⟦GOAL|找到异常的独立证据，决定首轮同步是否应暂停|找到异常的独立证据，决定首轮同步是否应暂停⟧
⟦DONE|say|提出一种可验证的异常判断，或一种保护现场人员的办法|表达本章判断|旁白：当前问题仍留在桌上，对方等待你的判断。⟧
⟦DONE|flag|c01_fact|核实本章事实|旁白：已获得的材料完整保留，尚未表达的决定仍由你作出。⟧

# SCENE｜控制大厅
⟦BG|bg_c01s01|%E6%8E%A7%E5%88%B6%E5%A4%A7%E5%8E%85⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E6%B8%85%E6%99%A8⟧
旁白：太阳濒临毁灭，人类用行星发动机带着地球寻找新的恒星。
旁白：你是克莱尔·贝内特，二十九岁，美国籍发动机系统工程师。
旁白：你生活在地下城，曾提交一份被延期复核的公共参考源风险报告。
旁白：清晨，北陆七座发动机的波形突然完全重合，真实受力却在偏离。
周岚：“扩大同步还有四十分钟。你的异常报告，还成立吗？”
旁白：你必须找到独立证据，判断是否暂停同步，并把现场人员安全算进去。
朱利安：“不靠谁的头衔。我们用能复测的数据说话。”
旁白：桌上有离线时钟，也能向地表申请独立观测。
# CHOICE｜控制大厅的行动意图
#### A｜先用离线时钟复核
旁白：离线时钟被接入对照端，联网时间不再是唯一参照。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI55So56a757q_5pe26ZKf5aSN5qC4,c01s01_a⟧
#### B｜申请地表独立观测
旁白：地表观测申请获得回执，当前同步记录被完整封存。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~55Sz6K-35Zyw6KGo54us56uL6KeC5rWL⟧
# ·

# SCENE｜地表值勤联络间
⟦BG|bg_c01s02|%E5%9C%B0%E8%A1%A8%E5%80%BC%E5%8B%A4%E8%81%94%E7%BB%9C%E9%97%B4⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E6%B8%85%E6%99%A8⟧
⟦IF|c01s01_a⟧
旁白：离线时钟被接入对照端，联网时间不再是唯一参照。
⟦ELSE⟧
旁白：地表观测申请获得回执，当前同步记录被完整封存。
⟦/IF⟧
旁白：埃里克把一张有折痕的地表风险图铺平。
埃里克：“旧测站有独立基准。最后一次回报在十九分钟前。”
周岚：“你负责技术判断，他负责现场安全。”
旁白：测站附近的冰壳应力告警，与异常波形的起点重叠。
埃里克：“先给我你要证实的东西，再给我不能碰的条件。”
旁白：他在任务栏留下你的名字，旁边没有写随行顾问。
# CHOICE｜地表值勤联络间的行动意图
#### A｜优先确认人员和通道
旁白：救援队先查值守人员名单，测站信号同步保全。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5LyY5YWI56Gu6K6k5Lq65ZGY5ZKM6YCa6YGT,c01s02_a⟧
#### B｜优先交叉核对告警时间
旁白：冰壳告警与测量日志并列，搜索范围缩至旧测站一段。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5LyY5YWI5Lqk5Y-J5qC45a-55ZGK6K2m5pe26Ze0⟧
# ·

# SCENE｜地下运输车库
⟦BG|bg_c01s03|%E5%9C%B0%E4%B8%8B%E8%BF%90%E8%BE%93%E8%BD%A6%E5%BA%93⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E6%B8%85%E6%99%A8⟧
⟦IF|c01s02_a⟧
旁白：救援队先查值守人员名单，测站信号同步保全。
⟦ELSE⟧
旁白：冰壳告警与测量日志并列，搜索范围缩至旧测站一段。
⟦/IF⟧
旁白：车库里，拉斐尔蹲在轮组边，沾油的手套压住检修单。
拉斐尔：“欢迎乘坐。暖风是真热，路况是真差。”
朱利安：“你这句写进运输简报，会降低信心。”
拉斐尔：“那就写刹车检查通过。比信心管用。”
旁白：车载独立记录显示，地面振动已早于主屏告警出现。
旁白：一份来自控制网之外的证据，终于与旧报告相互印证。
⟦SET|c01_fact⟧
⟦MG|g_toward_you_with_earth_v1_c01_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜地下运输车库的行动意图
#### A｜封存车载记录并核实设备校准
旁白：运输队签署校准记录，原始数据有了完整来源。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5bCB5a2Y6L2m6L296K6w5b2V5bm25qC45a6e6K6-5aSH5qCh5YeG,c01s03_a⟧
#### B｜先复测振动再封存两次记录
旁白：备用振动计重复测到同类偏差，两次记录共同封存。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5aSN5rWL5oyv5Yqo5YaN5bCB5a2Y5Lik5qyh6K6w5b2V⟧
# ·

# SCENE｜控制区出发闸门
⟦BG|bg_c01s04|%E6%8E%A7%E5%88%B6%E5%8C%BA%E5%87%BA%E5%8F%91%E9%97%B8%E9%97%A8⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E6%B8%85%E6%99%A8⟧
⟦IF|c01s03_a⟧
旁白：运输队签署校准记录，原始数据有了完整来源。
⟦ELSE⟧
旁白：备用振动计重复测到同类偏差，两次记录共同封存。
⟦/IF⟧
旁白：周岚批准暂缓北陆扩大同步，其他控制区继续独立复核。
周岚：“这不是证明你永远正确，是给事实留出时间。”
旁白：埃里克检查安全绳，朱利安领取离线终端。
拉斐尔：“三位都上车吧。谁晕车，提前说。”
旁白：旧测站的自动求援灯，在闸门外的地图上亮起。
埃里克：“你决定先带哪套对照设备。两套都带，会挤掉担架位。”
⟦MG|g_toward_you_with_earth_v1_c01_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜控制区出发闸门的行动意图
#### A｜带便携独立测量组，保留担架位
旁白：便携组装入车厢，大型设备列入第二批运输。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5bim5L6_5pC654us56uL5rWL6YeP57uE77yM5L-d55WZ5ouF5p625L2N,c01s04_a⟧
#### B｜带封存和旁路工具，申请测量组另车随行
旁白：旁路工具随首车出发，测量组由后续合格车组运送。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5bim5bCB5a2Y5ZKM5peB6Lev5bel5YW377yM55Sz6K-35rWL6YeP57uE5Y-m6L2m6ZqP6KGM⟧
# ·

⟦IF|c01_fact⟧
⟦/IF⟧



# CHAPTER 2｜不要让同意变成默认
⟦GOAL|建立能回退的试验方案，明确职责与授权|建立能回退的试验方案，明确职责与授权⟧
⟦DONE|say|说清一种试验成功标准及对应的停试条件|表达本章判断|旁白：当前问题仍留在桌上，对方等待你的判断。⟧
⟦DONE|flag|c02_fact|核实本章事实|旁白：已获得的材料完整保留，尚未表达的决定仍由你作出。⟧

# SCENE｜出发前装备舱
⟦BG|bg_c02s01|%E5%87%BA%E5%8F%91%E5%89%8D%E8%A3%85%E5%A4%87%E8%88%B1⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c01s04_a⟧
旁白：便携组装入车厢，大型设备列入第二批运输。
⟦ELSE⟧
旁白：旁路工具随首车出发，测量组由后续合格车组运送。
⟦/IF⟧
旁白：出发前，许禾把你的氧量和任务工时分开登记。
许禾：“能工作，不等于不用休息。三位男士也一样。”
埃里克：“安全中止词统一，谁看见危险谁都能喊。”
旁白：表格上仍有一栏，把技术人员默认列为等待指令。
埃里克：“这条不合适。你来写你的权限边界。”
旁白：同一支笔，也会交到驾驶员和医疗负责人手中。
# CHOICE｜出发前装备舱的行动意图
#### A｜明确技术与安全双确认
旁白：试验须技术确认与现场安全确认同时有效，任何一方可中止。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5piO56Gu5oqA5pyv5LiO5a6J5YWo5Y-M56Gu6K6k,c02s01_a⟧
#### B｜要求按岗位逐项签字，不做笼统授权
旁白：各岗位分别签署职责，模糊的总授权栏被删除。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6KaB5rGC5oyJ5bKX5L2N6YCQ6aG5562-5a2X77yM5LiN5YGa56y857uf5o6I5p2D⟧
# ·

# SCENE｜移动分析舱
⟦BG|bg_c02s02|%E7%A7%BB%E5%8A%A8%E5%88%86%E6%9E%90%E8%88%B1⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c02s01_a⟧
旁白：试验须技术确认与现场安全确认同时有效，任何一方可中止。
⟦ELSE⟧
旁白：各岗位分别签署职责，模糊的总授权栏被删除。
⟦/IF⟧
旁白：朱利安把自己的模型放在你的旧报告旁。
朱利安：“我当时支持延期。因为模拟没有重现。”
旁白：他没有关掉显示审核日期的那一页。
朱利安：“现在先查模拟漏掉了什么，再谈我该负责什么。”
旁白：共享参考源在图上同时连着主测点和备用测点。
朱利安：“两个答案一样，也可能只是抄了同一份错题。”
# CHOICE｜移动分析舱的行动意图
#### A｜要求剥离共同参考源后重算
旁白：模型增加真正独立的输入，共源假设被单独检验。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~6KaB5rGC5Yml56a75YWx5ZCM5Y-C6ICD5rqQ5ZCO6YeN566X,c02s02_a⟧
#### B｜先检查备用测点是否实际独立
旁白：维护记录显示备用测点近月改接共源，冗余独立性存疑。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5qOA5p-l5aSH55So5rWL54K55piv5ZCm5a6e6ZmF54us56uL⟧
# ·

# SCENE｜车库侧试验位
⟦BG|bg_c02s03|%E8%BD%A6%E5%BA%93%E4%BE%A7%E8%AF%95%E9%AA%8C%E4%BD%8D⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c02s02_a⟧
旁白：模型增加真正独立的输入，共源假设被单独检验。
⟦ELSE⟧
旁白：维护记录显示备用测点近月改接共源，冗余独立性存疑。
⟦/IF⟧
旁白：韩启明从旧工具盒里取出一只机械时钟。
韩启明：“不够精确，但它不会跟网络一起撒谎。”
拉斐尔：“终于有一样东西，比我的车还需要上发条。”
旁白：短时对照出现可重复时差，尚不足以证明全球传播。
韩启明：“把它当尺，别当神。误差也得写进去。”
旁白：测试台留有保护负载，能在接触发动机前验证回退。
⟦SET|c02_fact⟧
⟦MG|g_toward_you_with_earth_v1_c02_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜车库侧试验位的行动意图
#### A｜先做保护负载下的回退测试
旁白：试验触发阈值被实测，回退路径在空载条件下有效。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5YGa5L-d5oqk6LSf6L295LiL55qE5Zue6YCA5rWL6K-V,c02s03_a⟧
#### B｜先标定时钟误差，再做回退测试
旁白：机械漂移被写入误差带，回退路径随后完成空载验证。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5qCH5a6a5pe26ZKf6K-v5beu77yM5YaN5YGa5Zue6YCA5rWL6K-V⟧
# ·

# SCENE｜联合值勤室
⟦BG|bg_c02s04|%E8%81%94%E5%90%88%E5%80%BC%E5%8B%A4%E5%AE%A4⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c02s03_a⟧
旁白：试验触发阈值被实测，回退路径在空载条件下有效。
⟦ELSE⟧
旁白：机械漂移被写入误差带，回退路径随后完成空载验证。
⟦/IF⟧
旁白：周岚只签发一站范围的调查权限，没有交出全球开关。
周岚：“先证明一小段能活下来，再谈让更多地方跟。”
埃里克：“现场撤离完成前，不上有载试验。”
朱利安：“试验不通过，也要把失败记录带回来。”
旁白：试验清单同时列出恢复旧模式与保留独立供能两条退路。
旁白：你的签字栏还空着，队伍在等你说明是否需要补项。
⟦MG|g_toward_you_with_earth_v1_c02_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜联合值勤室的行动意图
#### A｜增加独立观察员和全程记录
旁白：许禾指定安全观察员，试验留存双份不联网记录。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5aKe5Yqg54us56uL6KeC5a-f5ZGY5ZKM5YWo56iL6K6w5b2V,c02s04_a⟧
#### B｜增加通信中断时的自动回退
旁白：失联回退条件写入授权，现场另留手动中止装置。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5aKe5Yqg6YCa5L-h5Lit5pat5pe255qE6Ieq5Yqo5Zue6YCA⟧
# ·

⟦IF|c02_fact⟧
⟦/IF⟧



# CHAPTER 3｜去冰原的路不只有一条
⟦GOAL|选择可执行的运输路线，控制暴露与载荷风险|选择可执行的运输路线，控制暴露与载荷风险⟧
⟦DONE|say|提出路线选择依据，并说明如何处理失联或道路恶化|表达本章判断|旁白：当前问题仍留在桌上，对方等待你的判断。⟧
⟦DONE|flag|c03_fact|核实本章事实|旁白：已获得的材料完整保留，尚未表达的决定仍由你作出。⟧

# SCENE｜地表升降平台
⟦BG|bg_c03s01|%E5%9C%B0%E8%A1%A8%E5%8D%87%E9%99%8D%E5%B9%B3%E5%8F%B0⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E7%99%BD%E5%A4%A9⟧
⟦IF|c02s04_a⟧
旁白：许禾指定安全观察员，试验留存双份不联网记录。
⟦ELSE⟧
旁白：失联回退条件写入授权，现场另留手动中止装置。
⟦/IF⟧
旁白：升降平台上升了二十分钟，地下城的暖光消失在脚下。
旁白：蓝色发动机尾焰照亮冰封楼群，地平线像一道裂口。
拉斐尔：“第一次跑这段？”
埃里克：“她的外勤记录比你想的厚。”
拉斐尔：“我问的是这段。想知道哪边能看见旧天文台。”
旁白：他把风景和道路风险分成两张图，没有混在一起。
# CHOICE｜地表升降平台的行动意图
#### A｜走已核验的长路，降低冰面风险
旁白：车队沿旧公路推进，抵达时间后延，氧量按新时长复核。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~6LWw5bey5qC46aqM55qE6ZW_6Lev77yM6ZmN5L2O5Yaw6Z2i6aOO6Zmp,c03s01_a⟧
#### B｜走工程支路，先由无人探测车验证
旁白：探测车先行，主车在承重结论返回前停留安全点。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6LWw5bel56iL5pSv6Lev77yM5YWI55Sx5peg5Lq65o6i5rWL6L2m6aqM6K-B⟧
# ·

# SCENE｜冰原检查点
⟦BG|bg_c03s02|%E5%86%B0%E5%8E%9F%E6%A3%80%E6%9F%A5%E7%82%B9⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E7%99%BD%E5%A4%A9⟧
⟦IF|c03s01_a⟧
旁白：车队沿旧公路推进，抵达时间后延，氧量按新时长复核。
⟦ELSE⟧
旁白：探测车先行，主车在承重结论返回前停留安全点。
⟦/IF⟧
旁白：前方新冰裂横穿路肩，无人探测车传回承重不足。
拉斐尔：“近路今天请假了。它没有通知导航。”
埃里克：“退到硬地，没人下车踩给我看。”
旁白：绕行会多用一小时，沿线补给点仍有暖舱。
拉斐尔：“我能开过去，和这条路能承受，不是一回事。”
旁白：地图上，两个绕行点分别靠近补给站与稳定岩脊。
# CHOICE｜冰原检查点的行动意图
#### A｜绕经补给站，先补足热量与氧量
旁白：车队取得补给，新增停留压缩后续非必要作业。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~57uV57uP6KGl57uZ56uZ77yM5YWI6KGl6Laz54Ot6YeP5LiO5rCn6YeP,c03s02_a⟧
#### B｜绕经岩脊，提前协调下一站补给
旁白：车队沿稳定岩脊行驶，下一站确认预留物资。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~57uV57uP5bKp6ISK77yM5o-Q5YmN5Y2P6LCD5LiL5LiA56uZ6KGl57uZ⟧
# ·

# SCENE｜运输车驾驶舱
⟦BG|bg_c03s03|%E8%BF%90%E8%BE%93%E8%BD%A6%E9%A9%BE%E9%A9%B6%E8%88%B1⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E7%99%BD%E5%A4%A9⟧
⟦IF|c03s02_a⟧
旁白：车队取得补给，新增停留压缩后续非必要作业。
⟦ELSE⟧
旁白：车队沿稳定岩脊行驶，下一站确认预留物资。
⟦/IF⟧
旁白：长途行驶中，自动驾驶只接管稳定路段。
拉斐尔：“你看过人造日出吗？地下城六点那种。”
旁白：他把备用保温杯放进固定槽，没有碰你的手。
拉斐尔：“我以前嫌假。后来觉得，人自己造出来的也算数。”
旁白：广播催促车队提速，前方弯道仍在限速区。
拉斐尔：“你想催，我也得把这段按规矩开完。”
⟦SET|c03_fact⟧
⟦MG|g_toward_you_with_earth_v1_c03_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜运输车驾驶舱的行动意图
#### A｜支持按安全限速并向后方说明
旁白：运输延时被公开记录，接应队按真实时间调整。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5pSv5oyB5oyJ5a6J5YWo6ZmQ6YCf5bm25ZCR5ZCO5pa56K-05piO,c03s03_a⟧
#### B｜提出交接驾驶与轮休，保持限速
旁白：合格副驾驶在安全点交接，车速保持，疲劳风险下降。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5o-Q5Ye65Lqk5o6l6am-6am25LiO6L2u5LyR77yM5L-d5oyB6ZmQ6YCf⟧
# ·
⟦CG|hl_03|驾驶舱里的热水⟧

# SCENE｜旧测站外缘
⟦BG|bg_c03s04|%E6%97%A7%E6%B5%8B%E7%AB%99%E5%A4%96%E7%BC%98⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E7%99%BD%E5%A4%A9⟧
⟦IF|c03s03_a⟧
旁白：运输延时被公开记录，接应队按真实时间调整。
⟦ELSE⟧
旁白：合格副驾驶在安全点交接，车速保持，疲劳风险下降。
⟦/IF⟧
旁白：抵达时，旧测站只剩一盏应急灯在闪。
旁白：车队确认绕行后的氧量尚能覆盖一次受控搜救。
埃里克：“两人失联，结构未稳。先听，再进。”
拉斐尔：“车载绞盘能拉门，拉不了整座楼。”
旁白：舱门内传来两次有规律的敲击。
埃里克：“你判断设备能否断开，我来判断人怎么进去。”
⟦MG|g_toward_you_with_earth_v1_c03_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜旧测站外缘的行动意图
#### A｜先以声学确认人员位置
旁白：受困者位置得到回应，救援绳路避开了压伤区域。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5Lul5aOw5a2m56Gu6K6k5Lq65ZGY5L2N572u,c03s04_a⟧
#### B｜先核查残余供电，再建立语音联系
旁白：残余电路隔离后语音恢复，受困者报出所在隔间。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5qC45p-l5q6L5L2Z5L6b55S177yM5YaN5bu656uL6K-t6Z-z6IGU57O7⟧
# ·

⟦IF|c03_fact⟧
⟦/IF⟧



# CHAPTER 4｜先把人带回来
⟦GOAL|救出值守者，保全足以证明事故链的原始记录|救出值守者，保全足以证明事故链的原始记录⟧
⟦DONE|say|提出不以人员生命交换数据的救援与取证安排|表达本章判断|旁白：当前问题仍留在桌上，对方等待你的判断。⟧
⟦DONE|flag|c04_fact|核实本章事实|旁白：已获得的材料完整保留，尚未表达的决定仍由你作出。⟧

# SCENE｜旧测站气闸
⟦BG|bg_c04s01|%E6%97%A7%E6%B5%8B%E7%AB%99%E6%B0%94%E9%97%B8⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c03s04_a⟧
旁白：受困者位置得到回应，救援绳路避开了压伤区域。
⟦ELSE⟧
旁白：残余电路隔离后语音恢复，受困者报出所在隔间。
⟦/IF⟧
旁白：门内的值守者还能说话，另一人被压住腿部。
许禾：“先稳结构，再搬。热休克和挤压伤都不能赌。”
埃里克：“我进内舱。你留在能看见撤离标记的位置。”
旁白：外部检修端口可隔离电路，不要求你钻入承重夹层。
埃里克：“这是岗位分工。不是说你不能进去。”
旁白：他把内舱摄像画面同步到你面前。
# CHOICE｜旧测站气闸的行动意图
#### A｜在外侧隔离电路并指导解锁
旁白：危险支路被隔离，内舱救援人员获得安全接近窗口。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5Zyo5aSW5L6n6ZqU56a755S16Lev5bm25oyH5a-86Kej6ZSB,c04s01_a⟧
#### B｜先确认承重与残电联动，再许可解锁
旁白：承重支架增设完成后断电，门框没有发生二次位移。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI56Gu6K6k5om_6YeN5LiO5q6L55S16IGU5Yqo77yM5YaN6K645Y-v6Kej6ZSB⟧
# ·

# SCENE｜测站记录间
⟦BG|bg_c04s02|%E6%B5%8B%E7%AB%99%E8%AE%B0%E5%BD%95%E9%97%B4⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c04s01_a⟧
旁白：危险支路被隔离，内舱救援人员获得安全接近窗口。
⟦ELSE⟧
旁白：承重支架增设完成后断电，门框没有发生二次位移。
⟦/IF⟧
旁白：救援组稳定了两名受困者，记录间获准短时进入。
韩启明：“主盘坏了，原始脉冲在墙里的旧盒子。”
朱利安：“只拿能复核的部分。没有完整来源的不要补写。”
旁白：检修盒被冻住，长时间加热会侵占撤离余量。
朱利安：“不是拿不到它，世界就不值得救。”
旁白：外接端口能复制部分数据，拆下整盒则需先做机械解冻。
# CHOICE｜测站记录间的行动意图
#### A｜复制可读片段，留下封存标记
旁白：原始片段和校验值带离现场，未取部分标为缺失。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5aSN5Yi25Y-v6K-754mH5q6177yM55WZ5LiL5bCB5a2Y5qCH6K6w,c04s02_a⟧
#### B｜请求小范围机械解冻，超时即放弃
旁白：解冻在安全窗内完成，整盒带离，超时线保留有效。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6K-35rGC5bCP6IyD5Zu05py65qKw6Kej5Ya777yM6LaF5pe25Y2z5pS-5byD⟧
# ·

# SCENE｜测站撤离坡道
⟦BG|bg_c04s03|%E6%B5%8B%E7%AB%99%E6%92%A4%E7%A6%BB%E5%9D%A1%E9%81%93⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c04s02_a⟧
旁白：原始片段和校验值带离现场，未取部分标为缺失。
⟦ELSE⟧
旁白：解冻在安全窗内完成，整盒带离，超时线保留有效。
⟦/IF⟧
旁白：第一副担架离开门口时，坡道上方落下一片薄冰。
埃里克：“全体停。不是快一点就更安全。”
拉斐尔：“绞盘锁住了，备份制动也在。”
许禾：“伤员状态允许等三分钟，不允许颠下去。”
旁白：备用路线较平，但需要重铺一段绳路。
旁白：医疗、路况和载荷记录同时送到你的终端。
⟦SET|c04_fact⟧
⟦MG|g_toward_you_with_earth_v1_c04_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜测站撤离坡道的行动意图
#### A｜改用平缓备用路线
旁白：绳路重铺，伤员转运延后但震动负荷降低。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5pS555So5bmz57yT5aSH55So6Lev57q_,c04s03_a⟧
#### B｜先加固当前坡道，再重新评估
旁白：坡道增设防坠保护，确认结构稳定后分批转运。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5Yqg5Zu65b2T5YmN5Z2h6YGT77yM5YaN6YeN5paw6K-E5Lyw⟧
# ·
⟦CG|hl_01|冰原救援绳⟧

# SCENE｜移动医疗舱
⟦BG|bg_c04s04|%E7%A7%BB%E5%8A%A8%E5%8C%BB%E7%96%97%E8%88%B1⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c04s03_a⟧
旁白：绳路重铺，伤员转运延后但震动负荷降低。
⟦ELSE⟧
旁白：坡道增设防坠保护，确认结构稳定后分批转运。
⟦/IF⟧
旁白：两名值守者都回到暖舱，现场记录显示无人滞留。
许禾：“数据可以慢慢看。现在先看你们的手指。”
旁白：埃里克的手背有擦伤，已清创固定，没有突然消失。
朱利安：“原始脉冲比系统日志晚了一拍。不是仪表噪声。”
埃里克：“你的方法救到了人，也留下了能用的证据。”
旁白：他在你旁边坐下，隔着一个足够你自由起身的空位。
⟦MG|g_toward_you_with_earth_v1_c04_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜移动医疗舱的行动意图
#### A｜先接受医疗检查，再安排共同复核
旁白：队员依次接受检查，数据由未超时人员接手保管。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5o6l5Y-X5Yy755aX5qOA5p-l77yM5YaN5a6J5o6S5YWx5ZCM5aSN5qC4,c04s04_a⟧
#### B｜先指定轮值复核者，自己随后检查
旁白：复核轮值明确，任何一人都不必靠拒绝检查维持进度。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5oyH5a6a6L2u5YC85aSN5qC46ICF77yM6Ieq5bex6ZqP5ZCO5qOA5p-l⟧
# ·

⟦IF|c04_fact⟧
⟦/IF⟧



# CHAPTER 5｜谁该为整齐的错误签字
⟦GOAL|证明共源失真，确定证据披露与证人保护方式|证明共源失真，确定证据披露与证人保护方式⟧
⟦DONE|say|说清证据支持什么、不支持什么，以及应向谁提交|表达本章判断|旁白：当前问题仍留在桌上，对方等待你的判断。⟧
⟦DONE|flag|c05_fact|核实本章事实|旁白：已获得的材料完整保留，尚未表达的决定仍由你作出。⟧

# SCENE｜临时分析间
⟦BG|bg_c05s01|%E4%B8%B4%E6%97%B6%E5%88%86%E6%9E%90%E9%97%B4⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c04s04_a⟧
旁白：队员依次接受检查，数据由未超时人员接手保管。
⟦ELSE⟧
旁白：复核轮值明确，任何一人都不必靠拒绝检查维持进度。
⟦/IF⟧
旁白：机械时钟、车载振动与测站脉冲第一次放到同一张桌上。
朱利安：“它们不够漂亮，但都指向真实时延。”
韩启明：“备用线三个月前改过。我当时只核了接通。”
旁白：维护表证明两套测点共享参考，不能证明有人故意破坏。
朱利安：“先写清能证明的。猜测单独放。”
旁白：你旧报告的延期批注也在材料中，没有被悄悄删掉。
# CHOICE｜临时分析间的行动意图
#### A｜先做因果隔离，区分相关与触发
旁白：局部回放显示共源改接会放大时延，事故链得到实验支持。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5YGa5Zug5p6c6ZqU56a777yM5Yy65YiG55u45YWz5LiO6Kem5Y-R,c05s01_a⟧
#### B｜先核对维护前后样本，再验证因果
旁白：维护前后差异明确，隔离试验随后重复同类放大结果。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5qC45a-557u05oqk5YmN5ZCO5qC35pys77yM5YaN6aqM6K-B5Zug5p6c⟧
# ·

# SCENE｜地下城转运站
⟦BG|bg_c05s02|%E5%9C%B0%E4%B8%8B%E5%9F%8E%E8%BD%AC%E8%BF%90%E7%AB%99⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c05s01_a⟧
旁白：局部回放显示共源改接会放大时延，事故链得到实验支持。
⟦ELSE⟧
旁白：维护前后差异明确，隔离试验随后重复同类放大结果。
⟦/IF⟧
旁白：伤员被送往地下城医院，采访请求已经抵达。
许禾：“他刚脱险。证词不是谁都能来要的。”
拉斐尔：“我能挡镜头，不能替他说愿不愿意。”
旁白：公开原始数据有助于各地复核，也可能暴露值守者身份。
许禾：“技术问题和人的住址，没必要一起发出去。”
旁白：监督部门提供脱敏公开与受保护听证两种程序。
# CHOICE｜地下城转运站的行动意图
#### A｜优先脱敏公开技术证据
旁白：技术包准备公开，伤员身份和医疗信息被剔除。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5LyY5YWI6ISx5pWP5YWs5byA5oqA5pyv6K-B5o2u,c05s02_a⟧
#### B｜优先受保护听证，再分阶段公开
旁白：证据先送独立监督，证人获得保护后再安排公开。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5LyY5YWI5Y-X5L-d5oqk5ZCs6K-B77yM5YaN5YiG6Zi25q615YWs5byA⟧
# ·

# SCENE｜控制区证据室
⟦BG|bg_c05s03|%E6%8E%A7%E5%88%B6%E5%8C%BA%E8%AF%81%E6%8D%AE%E5%AE%A4⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c05s02_a⟧
旁白：技术包准备公开，伤员身份和医疗信息被剔除。
⟦ELSE⟧
旁白：证据先送独立监督，证人获得保护后再安排公开。
⟦/IF⟧
旁白：周岚要求把数据、推断、缺失项分开装订。
周岚：“你可以指责制度失误，但别让情绪替代证据。”
朱利安：“我支持延期的记录，也应随附。”
旁白：责任链有多个签字，既不能全推给老工程师，也不能假装无人负责。
周岚：“原件进监督程序。公开尺度由你提出理由。”
旁白：桌面两份封面分别写着具名技术说明与受保护审计。
⟦SET|c05_fact⟧
⟦MG|g_toward_you_with_earth_v1_c05_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜控制区证据室的行动意图
#### A｜具名公开技术结论，保护个人信息
旁白：技术结论具名发布，原始证据同步送独立监督。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YW35ZCN5YWs5byA5oqA5pyv57uT6K6677yM5L-d5oqk5Liq5Lq65L-h5oGv,c05s03_a⟧
⟦SET|evidence_public⟧
#### B｜先完成受保护审计，再定期公布进度
旁白：独立审计先行，公开进度设定期限，原件不对监督隐藏。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5a6M5oiQ5Y-X5L-d5oqk5a6h6K6h77yM5YaN5a6a5pyf5YWs5biD6L-b5bqm⟧
# ·

# SCENE｜控制区玻璃走廊
⟦BG|bg_c05s04|%E6%8E%A7%E5%88%B6%E5%8C%BA%E7%8E%BB%E7%92%83%E8%B5%B0%E5%BB%8A⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c05s03_a⟧
旁白：技术结论具名发布，原始证据同步送独立监督。
⟦ELSE⟧
旁白：独立审计先行，公开进度设定期限，原件不对监督隐藏。
⟦/IF⟧
旁白：提交完成，控制大厅还在争论该信谁。
朱利安：“你不必因为我愿意认错，就提前原谅我。”
埃里克：“下一班有人接。你可以先睡两个小时。”
旁白：玻璃外的人造夜色里，地下城照常响起下班铃。
朱利安：“我会把复核做完。你的休息不是我的奖励。”
旁白：两人都留在原地，等待你安排交接与自己的时间。
⟦MG|g_toward_you_with_earth_v1_c05_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜控制区玻璃走廊的行动意图
#### A｜明确轮休顺序，保留独处时间
旁白：交接表分配到各人，非紧急联络暂缓到休息结束。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5piO56Gu6L2u5LyR6aG65bqP77yM5L-d55WZ54us5aSE5pe26Ze0,c05s04_a⟧
#### B｜选择与队友短暂复盘后轮休
旁白：复盘设定时限，未结问题列单，随后按表轮休。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6YCJ5oup5LiO6Zif5Y-L55-t5pqC5aSN55uY5ZCO6L2u5LyR⟧
# ·

⟦IF|c05_fact⟧
⟦/IF⟧



# CHAPTER 6｜权限不是信任的情书
⟦GOAL|争取有限试验权限，并先安排受影响区域的安全措施|争取有限试验权限，并先安排受影响区域的安全措施⟧
⟦DONE|say|说明试验范围、风险、回退条件与撤离安排|表达本章判断|旁白：当前问题仍留在桌上，对方等待你的判断。⟧
⟦DONE|flag|c06_fact|核实本章事实|旁白：已获得的材料完整保留，尚未表达的决定仍由你作出。⟧

# SCENE｜区域听证室
⟦BG|bg_c06s01|%E5%8C%BA%E5%9F%9F%E5%90%AC%E8%AF%81%E5%AE%A4⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E6%B7%B1%E5%A4%9C⟧
⟦IF|c05s04_a⟧
旁白：交接表分配到各人，非紧急联络暂缓到休息结束。
⟦ELSE⟧
旁白：复盘设定时限，未结问题列单，随后按表轮休。
⟦/IF⟧
⟦IF|evidence_public⟧
旁白：具名结论引来公开质询，听证先核验脱敏与证据来源。
⟦ELSE⟧
旁白：受保护审计先核实原件，听证需向各区补足尚未公开的过程。
⟦/IF⟧
旁白：数小时后，独立监督确认收齐证据，各地代表接入听证。
周岚：“今天决定能不能试，不决定谁是救世主。”
朱利安：“模型中的两套参考实际共源，我的审核有责任。”
旁白：局部孤岛试验可验证方案，却会影响邻区短时供能。
周岚：“你能让受影响的人提前知道代价吗？”
旁白：供能图和地下城医疗转运图被同时投上屏幕。
# CHOICE｜区域听证室的行动意图
#### A｜先说明受影响人群与保障，再讲模型
旁白：医疗与通行保障先纳入审批，模型按实际约束重新计算。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI6K-05piO5Y-X5b2x5ZON5Lq6576k5LiO5L-d6Zqc77yM5YaN6K6y5qih5Z6L,c06s01_a⟧
#### B｜先界定试验边界，再逐项匹配保障
旁白：试验边界收窄，受影响岗位逐一确认备用供能与转运。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI55WM5a6a6K-V6aqM6L6555WM77yM5YaN6YCQ6aG55Yy56YWN5L-d6Zqc⟧
# ·

# SCENE｜分流口值班室
⟦BG|bg_c06s02|%E5%88%86%E6%B5%81%E5%8F%A3%E5%80%BC%E7%8F%AD%E5%AE%A4⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E6%B7%B1%E5%A4%9C⟧
⟦IF|c06s01_a⟧
旁白：医疗与通行保障先纳入审批，模型按实际约束重新计算。
⟦ELSE⟧
旁白：试验边界收窄，受影响岗位逐一确认备用供能与转运。
⟦/IF⟧
旁白：医院确认备用供能足够，旧分流口却仍有检修人员。
许禾：“不是名单上少了几个人，就算他们不存在。”
埃里克：“我能先撤人。也能先隔离外圈，给他们留稳定通道。”
旁白：两种顺序都需在人员离开危险区后才允许有载试验。
埃里克：“选顺序，不选谁值得活。”
旁白：警戒组和接应车辆正等调度。
# CHOICE｜分流口值班室的行动意图
#### A｜先撤离检修人员，再隔离外圈
旁白：检修人员先走备用通道，警戒组随后封闭外圈。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5pKk56a75qOA5L-u5Lq65ZGY77yM5YaN6ZqU56a75aSW5ZyI,c06s02_a⟧
⟦SET|evac_first⟧
#### B｜先隔离外圈危险支路，再分批撤人
旁白：危险支路先在空载下隔离，接应车沿保留通道分批转运。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI6ZqU56a75aSW5ZyI5Y2x6Zmp5pSv6Lev77yM5YaN5YiG5om55pKk5Lq6⟧
# ·

# SCENE｜试验权限核验台
⟦BG|bg_c06s03|%E8%AF%95%E9%AA%8C%E6%9D%83%E9%99%90%E6%A0%B8%E9%AA%8C%E5%8F%B0⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E6%B7%B1%E5%A4%9C⟧
⟦IF|c06s02_a⟧
旁白：检修人员先走备用通道，警戒组随后封闭外圈。
⟦ELSE⟧
旁白：危险支路先在空载下隔离，接应车沿保留通道分批转运。
⟦/IF⟧
旁白：韩启明找到一份未随电子图更新的接线说明。
韩启明：“我该早点拿出来。怕查到我，不是理由。”
周岚：“资料收下，责任照查。”
旁白：旧图说明一只手动隔离开关仍跨接备用线。
周岚：“它没核实之前，批准也不能变成开工。”
旁白：现场摄像端口与低压探测端口都可确认开关位置。
⟦SET|c06_fact⟧
⟦MG|g_toward_you_with_earth_v1_c06_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜试验权限核验台的行动意图
#### A｜要求现场影像与设备编号双核对
旁白：开关铭牌和线路位置对上旧图，核验记录由两人签署。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~6KaB5rGC546w5Zy65b2x5YOP5LiO6K6-5aSH57yW5Y-35Y-M5qC45a-5,c06s03_a⟧
#### B｜要求低压探测并交叉核对旧图
旁白：低压回路证明跨接存在，现场随后核对设备编号。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6KaB5rGC5L2O5Y6L5o6i5rWL5bm25Lqk5Y-J5qC45a-55pen5Zu-⟧
# ·

# SCENE｜控制井入口
⟦BG|bg_c06s04|%E6%8E%A7%E5%88%B6%E4%BA%95%E5%85%A5%E5%8F%A3⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E6%B7%B1%E5%A4%9C⟧
⟦IF|c06s03_a⟧
旁白：开关铭牌和线路位置对上旧图，核验记录由两人签署。
⟦ELSE⟧
旁白：低压回路证明跨接存在，现场随后核对设备编号。
⟦/IF⟧
旁白：试验权限只在撤离确认、开关核验和双人到岗后生效。
拉斐尔：“我送设备，不送人去赌运气。”
朱利安：“预计收益写好了。最坏情况也没藏在附件。”
旁白：埃里克看向入口，又看了一眼你的外勤钥匙。
埃里克：“我担心你进去后通信掉线。”
旁白：旁路通信与外部操控位都可用，但需要确定你的岗位。
⟦MG|g_toward_you_with_earth_v1_c06_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜控制井入口的行动意图
#### A｜选择外部技术位，要求保持现场视野
旁白：外部技术位接入双路画面，现场由合格人员执行。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~6YCJ5oup5aSW6YOo5oqA5pyv5L2N77yM6KaB5rGC5L-d5oyB546w5Zy66KeG6YeO,c06s04_a⟧
#### B｜选择受控现场技术位，按双人制度进入
旁白：现场技术位列入双人编组，通信与回退责任同步确认。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6YCJ5oup5Y-X5o6n546w5Zy65oqA5pyv5L2N77yM5oyJ5Y-M5Lq65Yi25bqm6L-b5YWl⟧
# ·

⟦IF|c06_fact⟧
⟦/IF⟧



# CHAPTER 7｜把钥匙还给我
⟦GOAL|完成局部试验，并把关心与控制分开|完成局部试验，并把关心与控制分开⟧
⟦DONE|say|指出安全顾虑与越权行为的区别，提出可共同执行的规则|表达本章判断|旁白：当前问题仍留在桌上，对方等待你的判断。⟧
⟦DONE|flag|c07_fact|核实本章事实|旁白：已获得的材料完整保留，尚未表达的决定仍由你作出。⟧

# SCENE｜控制井暖舱
⟦BG|bg_c07s01|%E6%8E%A7%E5%88%B6%E4%BA%95%E6%9A%96%E8%88%B1⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E5%87%8C%E6%99%A8⟧
⟦IF|c06s04_a⟧
旁白：外部技术位接入双路画面，现场由合格人员执行。
⟦ELSE⟧
旁白：现场技术位列入双人编组，通信与回退责任同步确认。
⟦/IF⟧
旁白：集合时，你发现外勤钥匙不在自己的装备袋。
埃里克：“我先收起来了。想等旁路通信稳定。”
旁白：他说完便停住，手里的钥匙没有继续藏。
埃里克：“这是你的权限。我没有资格替你撤销。”
旁白：安全中止机制本来就有，不需要扣留个人钥匙。
埃里克：“我先还你，再听你是否愿意继续跟我搭档。”
# CHOICE｜控制井暖舱的行动意图
#### A｜要求归还钥匙并记录这次越权
旁白：钥匙归还，越权事件进入复盘，埃里克停止替你安排岗位。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~6KaB5rGC5b2S6L-Y6ZKl5YyZ5bm26K6w5b2V6L-Z5qyh6LaK5p2D,c07s01_a⟧
#### B｜归还后重新制定平等安全规则
旁白：钥匙归还，双人制度扩展到所有岗位，包括埃里克本人。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5b2S6L-Y5ZCO6YeN5paw5Yi25a6a5bmz562J5a6J5YWo6KeE5YiZ⟧
# ·
⟦CG|hl_04|归还外勤钥匙⟧

# SCENE｜控制井保护负载台
⟦BG|bg_c07s02|%E6%8E%A7%E5%88%B6%E4%BA%95%E4%BF%9D%E6%8A%A4%E8%B4%9F%E8%BD%BD%E5%8F%B0⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E5%87%8C%E6%99%A8⟧
⟦IF|c07s01_a⟧
旁白：钥匙归还，越权事件进入复盘，埃里克停止替你安排岗位。
⟦ELSE⟧
旁白：钥匙归还，双人制度扩展到所有岗位，包括埃里克本人。
⟦/IF⟧
⟦IF|evac_first⟧
旁白：先撤出的检修组已到暖区，空置通道仍待二次确认。
⟦ELSE⟧
旁白：外圈支路已隔离，分批转运结束后通道完成二次确认。
⟦/IF⟧
旁白：所有检修人员完成撤离，保护负载台进入空载窗口。
埃里克：“我在安全线内。你的技术位按你刚确认的安排。”
朱利安：“先断共源，不加实际推力。看误差是否重新出现。”
旁白：首轮结果没有完全分离，残余回路仍在传递同一参考。
埃里克：“按预案中止。没有人需要用勇气证明第一次就对。”
旁白：回退装置可先保留记录，再恢复原负载。
# CHOICE｜控制井保护负载台的行动意图
#### A｜立即回退，保存残余回路记录
旁白：试验安全回退，残余回路被锁定为下一轮排查对象。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~56uL5Y2z5Zue6YCA77yM5L-d5a2Y5q6L5L2Z5Zue6Lev6K6w5b2V,c07s02_a⟧
#### B｜在空载权限内先定位残余支路再回退
旁白：低压定位找到跨接支路，未加载推力，随后执行回退。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5Zyo56m66L295p2D6ZmQ5YaF5YWI5a6a5L2N5q6L5L2Z5pSv6Lev5YaN5Zue6YCA⟧
# ·

# SCENE｜旁路接线间
⟦BG|bg_c07s03|%E6%97%81%E8%B7%AF%E6%8E%A5%E7%BA%BF%E9%97%B4⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E5%87%8C%E6%99%A8⟧
⟦IF|c07s02_a⟧
旁白：试验安全回退，残余回路被锁定为下一轮排查对象。
⟦ELSE⟧
旁白：低压定位找到跨接支路，未加载推力，随后执行回退。
⟦/IF⟧
旁白：残余跨接位于旧图最边缘的一条辅助回路。
韩启明：“线没消失，是我们忘了它也会传信号。”
朱利安：“补正记录，重新走一次核验。别为了赶进度偷这步。”
旁白：断开跨接后，独立测点出现有差别但合理的真实波形。
韩启明：“不那么整齐，反倒活了。”
旁白：局部孤岛在批准范围内稳定，仍不能直接推广全球。
⟦SET|c07_fact⟧
⟦MG|g_toward_you_with_earth_v1_c07_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜旁路接线间的行动意图
#### A｜重复试验，检验可重复性
旁白：第二次孤岛试验保持稳定，结果与误差带共同留存。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~6YeN5aSN6K-V6aqM77yM5qOA6aqM5Y-v6YeN5aSN5oCn,c07s03_a⟧
#### B｜先交换观察者盲核，再重复试验
旁白：观察者盲核未发现抄录偏差，重复试验随后通过。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5Lqk5o2i6KeC5a-f6ICF55uy5qC477yM5YaN6YeN5aSN6K-V6aqM⟧
# ·

# SCENE｜控制井出口
⟦BG|bg_c07s04|%E6%8E%A7%E5%88%B6%E4%BA%95%E5%87%BA%E5%8F%A3⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E5%87%8C%E6%99%A8⟧
⟦IF|c07s03_a⟧
旁白：第二次孤岛试验保持稳定，结果与误差带共同留存。
⟦ELSE⟧
旁白：观察者盲核未发现抄录偏差，重复试验随后通过。
⟦/IF⟧
旁白：埃里克把自己的作业牌挂到双人栏，公开修订了队内规程。
埃里克：“我害怕失去人。但不能让你为我的害怕交出决定。”
旁白：复盘表由周岚监督，今后的越权可以独立申诉。
埃里克：“你可以不原谅。我会照规矩继续做事。”
旁白：他留着你能独自离开的通道，没有伸手拦住。
埃里克：“现在，需要我陪你走回去吗？”
⟦MG|g_toward_you_with_earth_v1_c07_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜控制井出口的行动意图
#### A｜接受陪同，仍保留对越界的态度
旁白：两人按同一条公共通道返回，陪同行为不被记成原谅或恋爱。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5o6l5Y-X6Zmq5ZCM77yM5LuN5L-d55WZ5a-56LaK55WM55qE5oCB5bqm,c07s04_a⟧
#### B｜选择独自返回，让他按交接表工作
旁白：埃里克回到交接岗位，队内规则不因你拒绝陪同而撤回。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6YCJ5oup54us6Ieq6L-U5Zue77yM6K6p5LuW5oyJ5Lqk5o6l6KGo5bel5L2c⟧
# ·

⟦IF|c07_fact⟧
⟦/IF⟧



# CHAPTER 8｜不是每一个答案都值得爱
⟦GOAL|用多种独立记录确认传播链，并处理朱利安的责任|用多种独立记录确认传播链，并处理朱利安的责任⟧
⟦DONE|say|指出模型遗漏的条件，明确责任与继续合作的边界|表达本章判断|旁白：当前问题仍留在桌上，对方等待你的判断。⟧
⟦DONE|flag|c08_fact|核实本章事实|旁白：已获得的材料完整保留，尚未表达的决定仍由你作出。⟧

# SCENE｜区域复核大厅
⟦BG|bg_c08s01|%E5%8C%BA%E5%9F%9F%E5%A4%8D%E6%A0%B8%E5%A4%A7%E5%8E%85⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c07s04_a⟧
旁白：两人按同一条公共通道返回，陪同行为不被记成原谅或恋爱。
⟦ELSE⟧
旁白：埃里克回到交接岗位，队内规则不因你拒绝陪同而撤回。
⟦/IF⟧
旁白：轨道观测窗口开始，米拉传来地球姿态的独立测量。
米拉：“有盲区，有时延。我不会把空白涂成确定。”
朱利安：“把空白留下。我们用地面基准交叉核对。”
旁白：独立测量与局部试验一致，公共参考源正在掩盖真实受力偏差。
米拉：“结论够启动跨区复核，还不够许诺零风险。”
旁白：主屏第一次画出误差带，而不是一根完美细线。
# CHOICE｜区域复核大厅的行动意图
#### A｜向跨区团队提交完整误差带
旁白：跨区团队获得原始观测与不确定范围，开始各自验证。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5ZCR6Leo5Yy65Zui6Zif5o-Q5Lqk5a6M5pW06K-v5beu5bim,c08s01_a⟧
#### B｜先组织独立反方复核，再提交
旁白：反方复核确认关键假设可检验，完整资料随后跨区共享。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI57uE57uH54us56uL5Y-N5pa55aSN5qC477yM5YaN5o-Q5Lqk⟧
# ·

# SCENE｜安静复盘室
⟦BG|bg_c08s02|%E5%AE%89%E9%9D%99%E5%A4%8D%E7%9B%98%E5%AE%A4⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c08s01_a⟧
旁白：跨区团队获得原始观测与不确定范围，开始各自验证。
⟦ELSE⟧
旁白：反方复核确认关键假设可检验，完整资料随后跨区共享。
⟦/IF⟧
旁白：朱利安把旧审核页转向你，签名没有遮住。
朱利安：“我当时相信漂亮的结果，也相信自己的经验。”
旁白：延期流程由多人参与，但他明确签过支持意见。
朱利安：“我没看见风险，是我的问题。不是你没说得够好。”
旁白：他已提交补充陈述，接受独立调查和必要的岗位限制。
朱利安：“继续合作也好，要求别人复核我也好，都合理。”
# CHOICE｜安静复盘室的行动意图
#### A｜保留合作，但增加独立复核
旁白：朱利安的关键计算改为独立双核，个人关系不改变监督。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5L-d55WZ5ZCI5L2c77yM5L2G5aKe5Yqg54us56uL5aSN5qC4,c08s02_a⟧
#### B｜暂缓私人交流，只保留工作沟通
旁白：沟通转入正式工作渠道，责任调查与技术复核继续。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5pqC57yT56eB5Lq65Lqk5rWB77yM5Y-q5L-d55WZ5bel5L2c5rKf6YCa⟧
# ·
⟦CG|hl_02|独立的双人复核⟧

# SCENE｜控制区休息走廊
⟦BG|bg_c08s03|%E6%8E%A7%E5%88%B6%E5%8C%BA%E4%BC%91%E6%81%AF%E8%B5%B0%E5%BB%8A⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c08s02_a⟧
旁白：朱利安的关键计算改为独立双核，个人关系不改变监督。
⟦ELSE⟧
旁白：沟通转入正式工作渠道，责任调查与技术复核继续。
⟦/IF⟧
旁白：许禾把三份冷掉的餐食换成热的。
许禾：“你们不是发动机，不能拿故障率计算多久不睡。”
拉斐尔：“我申请先吃。科研结论可以等我嚼完。”
旁白：一张空椅子留在你旁边，没有人擅自占下。
拉斐尔：“想聊就聊。不想聊，我负责把走廊留安静。”
旁白：接下来两小时由其他值班工程组接手监测。
⟦SET|c08_fact⟧
⟦MG|g_toward_you_with_earth_v1_c08_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜控制区休息走廊的行动意图
#### A｜吃饭并休息，非紧急问题交接班处理
旁白：值班组确认接手，私人终端进入仅紧急呼叫模式。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5ZCD6aWt5bm25LyR5oGv77yM6Z2e57Sn5oCl6Zeu6aKY5Lqk5o6l54-t5aSE55CG,c08s03_a⟧
#### B｜先与许禾核对疲劳状况，再安排休息
旁白：疲劳评估完成，轮休按个人状况调整，不以性别区分。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5LiO6K6456a-5qC45a-555ay5Yqz54q25Ya177yM5YaN5a6J5o6S5LyR5oGv⟧
# ·

# SCENE｜联席技术会
⟦BG|bg_c08s04|%E8%81%94%E5%B8%AD%E6%8A%80%E6%9C%AF%E4%BC%9A⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c08s03_a⟧
旁白：值班组确认接手，私人终端进入仅紧急呼叫模式。
⟦ELSE⟧
旁白：疲劳评估完成，轮休按个人状况调整，不以性别区分。
⟦/IF⟧
旁白：多个控制区复现了相同传播机制，也有人未受影响。
周岚：“不能因为找到一个答案，就把世界都装进它。”
朱利安：“受影响区先隔离传播，正常区保留协同。”
米拉：“下一次轨道窗口前，地面必须留独立基准。”
旁白：完整事故链得到跨区复核，局部成功仍需要分区验证。
旁白：会议等待你提出推广顺序与回退底线。
⟦MG|g_toward_you_with_earth_v1_c08_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜联席技术会的行动意图
#### A｜按受影响程度分区推进，逐区确认
旁白：推广列表分级，每区通过本地验证才进入下一阶段。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5oyJ5Y-X5b2x5ZON56iL5bqm5YiG5Yy65o6o6L-b77yM6YCQ5Yy656Gu6K6k,c08s04_a⟧
#### B｜先选代表区验证，再扩大到同类区域
旁白：不同负载代表区先行验证，推广以相同约束条件为边界。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI6YCJ5Luj6KGo5Yy66aqM6K-B77yM5YaN5omp5aSn5Yiw5ZCM57G75Yy65Z-f⟧
# ·

⟦IF|c08_fact⟧
⟦/IF⟧



# CHAPTER 9｜谁的家在地图下面
⟦GOAL|使地下城撤离和供能切换真正可执行|使地下城撤离和供能切换真正可执行⟧
⟦DONE|say|提出兼顾不同人群的撤离标准，并处理至少一个资源冲突|表达本章判断|旁白：当前问题仍留在桌上，对方等待你的判断。⟧
⟦DONE|flag|c09_fact|核实本章事实|旁白：已获得的材料完整保留，尚未表达的决定仍由你作出。⟧

# SCENE｜地下城居住环
⟦BG|bg_c09s01|%E5%9C%B0%E4%B8%8B%E5%9F%8E%E5%B1%85%E4%BD%8F%E7%8E%AF⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c08s04_a⟧
旁白：推广列表分级，每区通过本地验证才进入下一阶段。
⟦ELSE⟧
旁白：不同负载代表区先行验证，推广以相同约束条件为边界。
⟦/IF⟧
旁白：短暂轮休后，队伍回到受影响的地下城居住环。
旁白：公告上的一个方格，实际住着上千户人。
许禾：“拐杖、轮椅、透析设备，都不会自己走楼梯。”
拉斐尔：“车能运设备。人得有暖和的地方接着。”
旁白：备用安置区有床位，直达坡道却被临时仓储占用。
旁白：管理方等你说明清障、运输与供能的优先次序。
# CHOICE｜地下城居住环的行动意图
#### A｜先清障保无障碍通道，再分批转移设备
旁白：仓储调出替代位置，无障碍通道先恢复，设备分批转移。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5riF6Zqc5L-d5peg6Zqc56KN6YCa6YGT77yM5YaN5YiG5om56L2s56e76K6-5aSH,c09s01_a⟧
#### B｜先建立临时供能点，再集中清障
旁白：医疗设备获得临时供能，清障队随后恢复无障碍通道。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5bu656uL5Li05pe25L6b6IO954K577yM5YaN6ZuG5Lit5riF6Zqc⟧
# ·

# SCENE｜医疗转运登记台
⟦BG|bg_c09s02|%E5%8C%BB%E7%96%97%E8%BD%AC%E8%BF%90%E7%99%BB%E8%AE%B0%E5%8F%B0⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c09s01_a⟧
旁白：仓储调出替代位置，无障碍通道先恢复，设备分批转移。
⟦ELSE⟧
旁白：医疗设备获得临时供能，清障队随后恢复无障碍通道。
⟦/IF⟧
旁白：一位居民拒绝和依赖设备的母亲分开。
许禾：“需要解释，不需要把人写成不配合。”
埃里克：“救援席位按医疗需要排，不按谁声音大。”
旁白：同一车次能安排一名必要陪护，但要调整行李载荷。
许禾：“家属意见要问，医学风险也不能由他们替医生承担。”
旁白：登记台留下医疗签字、知情说明与载荷核验三个栏位。
# CHOICE｜医疗转运登记台的行动意图
#### A｜安排必要陪护，减少非必要行李
旁白：陪护获得相邻车次或同车确认，载荷以必要设备为优先。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5a6J5o6S5b-F6KaB6Zmq5oqk77yM5YeP5bCR6Z2e5b-F6KaB6KGM5p2O,c09s02_a⟧
#### B｜先由医疗人员解释，再由家庭选择可行安排
旁白：家庭理解两种安全转运方式，自主决定陪护安排并登记。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI55Sx5Yy755aX5Lq65ZGY6Kej6YeK77yM5YaN55Sx5a625bqt6YCJ5oup5Y-v6KGM5a6J5o6S⟧
# ·

# SCENE｜人造黎明步道
⟦BG|bg_c09s03|%E4%BA%BA%E9%80%A0%E9%BB%8E%E6%98%8E%E6%AD%A5%E9%81%93⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c09s02_a⟧
旁白：陪护获得相邻车次或同车确认，载荷以必要设备为优先。
⟦ELSE⟧
旁白：家庭理解两种安全转运方式，自主决定陪护安排并登记。
⟦/IF⟧
旁白：交接确认后，拉斐尔带路经过换班步道。
旁白：穹顶的暖金灯带逐段亮起，清洁车慢慢驶过。
拉斐尔：“到了。地下六点的太阳。”
旁白：他没有把公共照明说成只为你准备的奇迹。
拉斐尔：“以后没任务的时候，我想正式约你来一次。”
旁白：他顿了顿，又把手从你可以经过的位置收回。
⟦SET|c09_fact⟧
⟦MG|g_toward_you_with_earth_v1_c09_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜人造黎明步道的行动意图
#### A｜表达愿意了解，但不做立即承诺
旁白：这次同行保持轻松，未来邀约仍需另行确认。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~6KGo6L6-5oS_5oSP5LqG6Kej77yM5L2G5LiN5YGa56uL5Y2z5om_6K-6,c09s03_a⟧
#### B｜把这次同行定义为队友相处
旁白：拉斐尔接受队友定义，没有把你留下来当成默认约会。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5oqK6L-Z5qyh5ZCM6KGM5a6a5LmJ5Li66Zif5Y-L55u45aSE⟧
# ·
⟦CG|hl_05|地下城的人造黎明⟧

# SCENE｜地下城调度室
⟦BG|bg_c09s04|%E5%9C%B0%E4%B8%8B%E5%9F%8E%E8%B0%83%E5%BA%A6%E5%AE%A4⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c09s03_a⟧
旁白：这次同行保持轻松，未来邀约仍需另行确认。
⟦ELSE⟧
旁白：拉斐尔接受队友定义，没有把你留下来当成默认约会。
⟦/IF⟧
旁白：清障、床位和医疗接应都有了签字回执。
周岚：“别告诉我计划覆盖了多少人。告诉我还有谁没接上。”
许禾：“最后一组需保温转运，不能塞进普通货舱。”
旁白：保温车不足，可调整已完成转运的车次，或调入邻区运力。
周岚：“两条都可行，代价是时间或其他货运。”
旁白：总表等待你说明调度依据，并公开尚未消除的风险。
⟦MG|g_toward_you_with_earth_v1_c09_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜地下城调度室的行动意图
#### A｜回收已完成车次，优先保温转运
旁白：保温车返回接最后一组，非必要货运顺延。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5Zue5pS25bey5a6M5oiQ6L2m5qyh77yM5LyY5YWI5L-d5rip6L2s6L-Q,c09s04_a⟧
#### B｜申请邻区合格运力，保留本地应急车
旁白：邻区确认车辆与时间，本地应急车继续待命。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~55Sz6K-36YK75Yy65ZCI5qC86L-Q5Yqb77yM5L-d55WZ5pys5Zyw5bqU5oCl6L2m⟧
# ·

⟦IF|c09_fact⟧
⟦/IF⟧



# CHAPTER 10｜别用逞强向我告白
⟦GOAL|处理车辆故障，组织能准时且安全抵达的替代运输|处理车辆故障，组织能准时且安全抵达的替代运输⟧
⟦DONE|say|提出不依靠隐瞒或超限驾驶的运输补救方案|表达本章判断|旁白：当前问题仍留在桌上，对方等待你的判断。⟧
⟦DONE|flag|c10_fact|核实本章事实|旁白：已获得的材料完整保留，尚未表达的决定仍由你作出。⟧

# SCENE｜重载车检修沟
⟦BG|bg_c10s01|%E9%87%8D%E8%BD%BD%E8%BD%A6%E6%A3%80%E4%BF%AE%E6%B2%9F⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c09s04_a⟧
旁白：保温车返回接最后一组，非必要货运顺延。
⟦ELSE⟧
旁白：邻区确认车辆与时间，本地应急车继续待命。
⟦/IF⟧
旁白：运送旁路设备前，拉斐尔主动报告刹车反馈异常。
拉斐尔：“还能动。但不能载着你们假装它没事。”
韩启明：“换总成要时间。这趟主驾驶可能轮不到你。”
旁白：拉斐尔签下停运单，没把纸压回工具箱。
拉斐尔：“我以前瞒过一次。这次不拿别人给我长记性。”
旁白：备用车辆载荷较低，必须拆分设备或等待合格换车。
# CHOICE｜重载车检修沟的行动意图
#### A｜拆分非关键载荷，使用两辆合格车辆
旁白：关键设备分装至合格车辆，非关键物资后送。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5ouG5YiG6Z2e5YWz6ZSu6L296I2377yM5L2_55So5Lik6L6G5ZCI5qC86L2m6L6G,c10s01_a⟧
#### B｜先调入同级替代车，修车组留后
旁白：同级替代车确认到位时间，修车组与任务车组分开。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI6LCD5YWl5ZCM57qn5pu_5Luj6L2m77yM5L-u6L2m57uE55WZ5ZCO⟧
# ·

# SCENE｜运输调度台
⟦BG|bg_c10s02|%E8%BF%90%E8%BE%93%E8%B0%83%E5%BA%A6%E5%8F%B0⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c10s01_a⟧
旁白：关键设备分装至合格车辆，非关键物资后送。
⟦ELSE⟧
旁白：同级替代车确认到位时间，修车组与任务车组分开。
⟦/IF⟧
旁白：周岚调整主驾驶席位，由持证且已休息的备用驾驶员接手。
周岚：“主动报故障是应当的，不会因此取消车辆调查。”
拉斐尔：“明白。我能跟维修组，也能做装载复核。”
旁白：他仍有专业贡献，但没有靠坦白自动拿回原岗位。
拉斐尔：“别替我争面子。你看哪边真缺人。”
旁白：维修与装载岗位都能保留必要的独立检查。
# CHOICE｜运输调度台的行动意图
#### A｜让他参与装载复核，司机独立验收
旁白：拉斐尔核验设备固定，主驾驶独立确认车辆安全。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~6K6p5LuW5Y-C5LiO6KOF6L295aSN5qC477yM5Y-45py654us56uL6aqM5pS2,c10s02_a⟧
#### B｜让他留维修组，任务车由原班组接手
旁白：拉斐尔留后排查故障，任务车获得完整装载与驾驶交接。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6K6p5LuW55WZ57u05L-u57uE77yM5Lu75Yqh6L2m55Sx5Y6f54-t57uE5o6l5omL⟧
# ·

# SCENE｜运输站暖棚
⟦BG|bg_c10s03|%E8%BF%90%E8%BE%93%E7%AB%99%E6%9A%96%E6%A3%9A⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c10s02_a⟧
旁白：拉斐尔核验设备固定，主驾驶独立确认车辆安全。
⟦ELSE⟧
旁白：拉斐尔留后排查故障，任务车获得完整装载与驾驶交接。
⟦/IF⟧
旁白：完成分工后，拉斐尔在暖棚边坐了几分钟。
拉斐尔：“我总怕一停下来，就只剩个会讲笑话的人。”
旁白：他看向检修沟，没有等你夸他才能继续。
拉斐尔：“不是让你安慰我。我只是想把真话也给你看。”
旁白：旁边的热水机冒着白汽，远处传来换班铃。
拉斐尔：“你要赶下一段，就去。我会把这边做好。”
⟦SET|c10_fact⟧
⟦MG|g_toward_you_with_earth_v1_c10_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜运输站暖棚的行动意图
#### A｜愿意听他继续说，同时明确自己的时间
旁白：谈话设下可行时限，拉斐尔讲完后按分工回岗。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5oS_5oSP5ZCs5LuW57un57ut6K-077yM5ZCM5pe25piO56Gu6Ieq5bex55qE5pe26Ze0,c10s03_a⟧
#### B｜认可他的专业选择，保留私人距离
旁白：拉斐尔接受界限，后续交接保持专业，不以失落要挟。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6K6k5Y-v5LuW55qE5LiT5Lia6YCJ5oup77yM5L-d55WZ56eB5Lq66Led56a7⟧
# ·

# SCENE｜中继站物资接收舱
⟦BG|bg_c10s04|%E4%B8%AD%E7%BB%A7%E7%AB%99%E7%89%A9%E8%B5%84%E6%8E%A5%E6%94%B6%E8%88%B1⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c10s03_a⟧
旁白：谈话设下可行时限，拉斐尔讲完后按分工回岗。
⟦ELSE⟧
旁白：拉斐尔接受界限，后续交接保持专业，不以失落要挟。
⟦/IF⟧
旁白：数小时后，合格车组把关键设备送到中继站。
旁白：拉斐尔的检修结果通过正式渠道送达，不是突然赶来的惊喜。
朱利安：“设备齐了。备用车的成本也写在记录里。”
埃里克：“最后一批撤离人员已进入暖区，现场还不能直接加载。”
旁白：故障车留修、备用运输抵达，载荷与时限均在可接受范围。
旁白：下一步需要验证设备状态，或先组织全员交接。
⟦MG|g_toward_you_with_earth_v1_c10_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜中继站物资接收舱的行动意图
#### A｜先核验关键设备，再做全员交接
旁白：封条和校准状态核对完成，全员随后接收新版本任务表。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5qC46aqM5YWz6ZSu6K6-5aSH77yM5YaN5YGa5YWo5ZGY5Lqk5o6l,c10s04_a⟧
#### B｜先明确岗位交接，再逐项核验设备
旁白：岗位与责任先确认，设备由独立双人组逐项验收。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5piO56Gu5bKX5L2N5Lqk5o6l77yM5YaN6YCQ6aG55qC46aqM6K6-5aSH⟧
# ·

⟦IF|c10_fact⟧
⟦/IF⟧



# CHAPTER 11｜如果明天不是末日
⟦GOAL|完成轮休，决定如何回应三位男主的私人邀请|完成轮休，决定如何回应三位男主的私人邀请⟧
⟦DONE|say|表达自己愿意的亲近程度，或清楚设下拒绝与休息边界|表达本章判断|旁白：当前问题仍留在桌上，对方等待你的判断。⟧
⟦DONE|flag|c11_fact|核实本章事实|旁白：已获得的材料完整保留，尚未表达的决定仍由你作出。⟧

# SCENE｜救援休息区外廊
⟦BG|bg_c11s01|%E6%95%91%E6%8F%B4%E4%BC%91%E6%81%AF%E5%8C%BA%E5%A4%96%E5%BB%8A⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E6%B7%B1%E5%A4%9C⟧
⟦IF|c10s04_a⟧
旁白：封条和校准状态核对完成，全员随后接收新版本任务表。
⟦ELSE⟧
旁白：岗位与责任先确认，设备由独立双人组逐项验收。
⟦/IF⟧
⟦IF|stop_lu⟧
旁白：埃里克保持你已提出的队友边界，没有再次发出恋爱邀请。
埃里克：“这边是公共休息区。你想一个人待着，我就先走。”
⟦ELSE⟧
旁白：跨区验证需要等待，其他值班组接手，队伍获准轮休。
旁白：埃里克已换好敷料，把终端设成仅紧急呼叫。
埃里克：“我想约你散步。不检查装备，不谈任务。”
旁白：外廊是公共暖区，去留不影响下一班工作。
埃里克：“你不愿意，我就把这句话留在今天。”
旁白：他没有把过去的救援列成你应当答应的理由。
⟦/IF⟧
# CHOICE｜救援休息区外廊的行动意图
#### A｜愿意按当前双方认可的边界相处，不自动升级关系
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5oS_5oSP5oyJ5b2T5YmN5Y-M5pa56K6k5Y-v55qE6L6555WM55u45aSE77yM5LiN6Ieq5Yqo5Y2H57qn5YWz57O7,c11s01_a⟧
#### B｜明确不希望他继续追求
旁白：埃里克接受拒绝，今后保持队友边界，不再主动提出恋爱邀约。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5piO56Gu5LiN5biM5pyb5LuW57un57ut6L-95rGC⟧
⟦SET|stop_lu⟧
# ·

# SCENE｜休息区小餐桌
⟦BG|bg_c11s02|%E4%BC%91%E6%81%AF%E5%8C%BA%E5%B0%8F%E9%A4%90%E6%A1%8C⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E6%B7%B1%E5%A4%9C⟧
⟦IF|c11s01_a⟧
⟦ELSE⟧
旁白：埃里克接受拒绝，今后保持队友边界，不再主动提出恋爱邀约。
⟦/IF⟧
⟦IF|stop_pei⟧
旁白：朱利安保持你已提出的队友边界，没有再次发出恋爱邀请。
朱利安：“这边是公共休息区。你想一个人待着，我就先走。”
⟦ELSE⟧
旁白：朱利安把终端装进包里，桌上没有待批的文件。
朱利安：“我准备了三种开场白。”
旁白：他看了一眼写着休息区的牌子，自己先笑了。
朱利安：“第一种像答辩。第二种更像。第三种是一起吃饭吗？”
旁白：工作评审由独立小组继续，不取决于你在这里的回答。
朱利安：“我喜欢你。你不用现在给我一个漂亮答案。”
⟦/IF⟧
# CHOICE｜休息区小餐桌的行动意图
#### A｜愿意按当前双方认可的边界相处，不自动升级关系
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5oS_5oSP5oyJ5b2T5YmN5Y-M5pa56K6k5Y-v55qE6L6555WM55u45aSE77yM5LiN6Ieq5Yqo5Y2H57qn5YWz57O7,c11s02_a⟧
#### B｜明确不接受他的追求
旁白：朱利安接受拒绝，今后的交流保留工作或你允许的友谊范围。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5piO56Gu5LiN5o6l5Y-X5LuW55qE6L-95rGC⟧
⟦SET|stop_pei⟧
# ·

# SCENE｜暖舱公共观景窗
⟦BG|bg_c11s03|%E6%9A%96%E8%88%B1%E5%85%AC%E5%85%B1%E8%A7%82%E6%99%AF%E7%AA%97⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E6%B7%B1%E5%A4%9C⟧
⟦IF|c11s02_a⟧
⟦ELSE⟧
旁白：朱利安接受拒绝，今后的交流保留工作或你允许的友谊范围。
⟦/IF⟧
⟦IF|stop_jiang⟧
旁白：拉斐尔保持你已提出的队友边界，没有再次发出恋爱邀请。
拉斐尔：“这边是公共休息区。你想一个人待着，我就先走。”
⟦ELSE⟧
旁白：拉斐尔按交接安排来到暖区，带着一张复印星图。
拉斐尔：“不是礼物换答案。看完你想还我也行。”
旁白：星图角落写着旧天文台的位置，纸边磨得发白。
拉斐尔：“我喜欢跟你说话，也想知道你下班是什么样。”
旁白：窗外看不见星星，只有远处发动机照亮的雪。
拉斐尔：“想一起看就一起。不想，我也能自己看。”
⟦/IF⟧
⟦SET|c11_fact⟧
⟦MG|g_toward_you_with_earth_v1_c11_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜暖舱公共观景窗的行动意图
#### A｜愿意按当前双方认可的边界相处，不自动升级关系
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5oS_5oSP5oyJ5b2T5YmN5Y-M5pa56K6k5Y-v55qE6L6555WM55u45aSE77yM5LiN6Ieq5Yqo5Y2H57qn5YWz57O7,c11s03_a⟧
#### B｜明确不接受他的追求
旁白：拉斐尔接受拒绝，把今后的邀请限定在你允许的队友范围。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5piO56Gu5LiN5o6l5Y-X5LuW55qE6L-95rGC⟧
⟦SET|stop_jiang⟧
# ·

# SCENE｜个人休息舱门前
⟦BG|bg_c11s04|%E4%B8%AA%E4%BA%BA%E4%BC%91%E6%81%AF%E8%88%B1%E9%97%A8%E5%89%8D⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E6%B7%B1%E5%A4%9C⟧
⟦IF|c11s03_a⟧
⟦ELSE⟧
旁白：拉斐尔接受拒绝，把今后的邀请限定在你允许的队友范围。
⟦/IF⟧
旁白：许禾替你挡住一条非紧急工作消息。
许禾：“你今天不用选出谁最值得被爱。”
旁白：她把休息时段贴到舱门上，没问你和谁吃过饭。
许禾：“觉得舒服、觉得不行，都能说。世界还没得救也一样。”
旁白：门可从内侧上锁，所有人都需敲门等待回应。
许禾：“现在，是睡觉，还是我陪你坐十分钟？”
⟦MG|g_toward_you_with_earth_v1_c11_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜个人休息舱门前的行动意图
#### A｜独自休息，不再接待私人来访
旁白：休息舱保持独处，非紧急来访均被延期。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~54us6Ieq5LyR5oGv77yM5LiN5YaN5o6l5b6F56eB5Lq65p2l6K6_,c11s04_a⟧
#### B｜请许禾短暂陪伴，再独自休息
旁白：许禾按约定时限陪伴，随后离开，轮休时段完整保留。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6K-36K6456a-55-t5pqC6Zmq5Ly077yM5YaN54us6Ieq5LyR5oGv⟧
# ·

⟦IF|c11_fact⟧
⟦/IF⟧



# CHAPTER 12｜四个人，也不是全世界
⟦GOAL|完成双通道验证，明确本区与各地的执行分工|完成双通道验证，明确本区与各地的执行分工⟧
⟦DONE|say|提出可以复核的执行顺序与失效回退条件|表达本章判断|旁白：当前问题仍留在桌上，对方等待你的判断。⟧
⟦DONE|flag|c12_fact|核实本章事实|旁白：已获得的材料完整保留，尚未表达的决定仍由你作出。⟧

# SCENE｜跨区联调厅
⟦BG|bg_c12s01|%E8%B7%A8%E5%8C%BA%E8%81%94%E8%B0%83%E5%8E%85⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c11s04_a⟧
旁白：休息舱保持独处，非紧急来访均被延期。
⟦ELSE⟧
旁白：许禾按约定时限陪伴，随后离开，轮休时段完整保留。
⟦/IF⟧
旁白：休息结束，各控制区回传独立验证结果，没有全体同时通过。
周岚：“未通过的保留旧方案。不能让他们为了合群签字。”
米拉：“下一观测窗口能做交叉确认，不能替地面签安全单。”
朱利安：“双通道都独立，才叫双通道。”
旁白：北陆还需完成控制井隔离与中继基准两份现场确认。
旁白：一份未经确认的状态，会挡住本区下一步加载。
# CHOICE｜跨区联调厅的行动意图
#### A｜先验证独立性，再安排分批加载
旁白：每区先核实独立测点，加载按本地约束分批进行。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI6aqM6K-B54us56uL5oCn77yM5YaN5a6J5o6S5YiG5om55Yqg6L29,c12s01_a⟧
#### B｜先列出不通过区回退保障，再排加载顺序
旁白：不通过区获得供能与调度保障，通过区随后分批排程。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5YiX5Ye65LiN6YCa6L-H5Yy65Zue6YCA5L-d6Zqc77yM5YaN5o6S5Yqg6L296aG65bqP⟧
# ·

# SCENE｜现场岗位分配室
⟦BG|bg_c12s02|%E7%8E%B0%E5%9C%BA%E5%B2%97%E4%BD%8D%E5%88%86%E9%85%8D%E5%AE%A4⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c12s01_a⟧
旁白：每区先核实独立测点，加载按本地约束分批进行。
⟦ELSE⟧
旁白：不通过区获得供能与调度保障，通过区随后分批排程。
⟦/IF⟧
旁白：控制井需要核验隔离反馈，中继站需要验证独立基准。
埃里克：“两个现场都有合格班组。你不用证明自己哪里都能去。”
朱利安：“我负责交叉验算，不替你选岗位。”
拉斐尔：“运输与维修都按交接表，不随约会安排走。”
旁白：女主可在任一现场主持技术判断，另一现场由授权工程组负责。
旁白：两处完成后会通过独立链路交换签字结果。
# CHOICE｜现场岗位分配室的行动意图
#### A｜选择控制井技术位
旁白：控制井为你预留技术位，中继基准由授权工程组现场负责。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~6YCJ5oup5o6n5Yi25LqV5oqA5pyv5L2N,c12s02_a⟧
⟦SET|post_control⟧
#### B｜选择中继站技术位
旁白：中继站为你预留技术位，控制井隔离由授权工程组现场负责。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6YCJ5oup5Lit57un56uZ5oqA5pyv5L2N⟧
# ·

# SCENE｜最后撤离核验点
⟦BG|bg_c12s03|%E6%9C%80%E5%90%8E%E6%92%A4%E7%A6%BB%E6%A0%B8%E9%AA%8C%E7%82%B9⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c12s02_a⟧
旁白：控制井为你预留技术位，中继基准由授权工程组现场负责。
⟦ELSE⟧
旁白：中继站为你预留技术位，控制井隔离由授权工程组现场负责。
⟦/IF⟧
旁白：一名夜班工人在旧版名单上，未进入新版清点。
许禾：“我找到人了，在暖棚替人值班。别把失联直接写成伤亡。”
埃里克：“先联系本人和当班负责人，核实离场。”
旁白：现场人清、设备空载和撤离通道可用，必须分别确认。
许禾：“我签人清，不能替你们签设备。”
旁白：两份独立签字抵达后，试验区才具备加载资格。
⟦SET|c12_fact⟧
⟦MG|g_toward_you_with_earth_v1_c12_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜最后撤离核验点的行动意图
#### A｜先修正人员名单，再复核设备状态
旁白：人员名单修订留痕，设备状态由工程组独立确认。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5L-u5q2j5Lq65ZGY5ZCN5Y2V77yM5YaN5aSN5qC46K6-5aSH54q25oCB,c12s03_a⟧
#### B｜先暂停本区排程，待三项核验齐全
旁白：本区暂停不牵动其他区，三项核验齐全后重新申请排程。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5pqC5YGc5pys5Yy65o6S56iL77yM5b6F5LiJ6aG55qC46aqM6b2Q5YWo⟧
# ·
⟦CG|hl_07|四岗位协作⟧

# SCENE｜预演控制间
⟦BG|bg_c12s04|%E9%A2%84%E6%BC%94%E6%8E%A7%E5%88%B6%E9%97%B4⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c12s03_a⟧
旁白：人员名单修订留痕，设备状态由工程组独立确认。
⟦ELSE⟧
旁白：本区暂停不牵动其他区，三项核验齐全后重新申请排程。
⟦/IF⟧
旁白：最后一次预演故意拔掉通信通道，系统按约回退。
朱利安：“这才是今天最好的结果。它知道什么时候停。”
周岚：“双通道证据齐，撤离齐，回退也实测了。”
旁白：分段卸载方案获得条件批准，各地仍保留本地中止权。
周岚：“你不能替他们保证成功。可以保证不藏已知风险。”
旁白：正式窗口尚有准备时间，可再做岗位口述或工具核验。
⟦MG|g_toward_you_with_earth_v1_c12_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜预演控制间的行动意图
#### A｜组织各岗位复述中止条件
旁白：各岗位用自己的话复述中止线，误解当场更正。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~57uE57uH5ZCE5bKX5L2N5aSN6L-w5Lit5q2i5p2h5Lu2,c12s04_a⟧
#### B｜组织工具与备用通道盲核
旁白：备用通道和工具经独立盲核，关键中止线在交接中再确认。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~57uE57uH5bel5YW35LiO5aSH55So6YCa6YGT55uy5qC4⟧
# ·

⟦IF|c12_fact⟧
⟦/IF⟧



# CHAPTER 13｜把另一个人交给他的岗位
⟦GOAL|完成现场双通道确认与最后撤离，保持不同岗位协作|完成现场双通道确认与最后撤离，保持不同岗位协作⟧
⟦DONE|say|根据当前现场证据判断能否放行，并说明未满足的条件|表达本章判断|旁白：当前问题仍留在桌上，对方等待你的判断。⟧
⟦DONE|flag|c13_fact|核实本章事实|旁白：已获得的材料完整保留，尚未表达的决定仍由你作出。⟧

⟦IF|post_control⟧
# SCENE｜控制井隔离台
⟦BG|bg_c13s01|%E6%8E%A7%E5%88%B6%E4%BA%95%E9%9A%94%E7%A6%BB%E5%8F%B0⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c12s04_a⟧
旁白：各岗位用自己的话复述中止线，误解当场更正。
⟦ELSE⟧
旁白：备用通道和工具经独立盲核，关键中止线在交接中再确认。
⟦/IF⟧
旁白：你按分工来到控制井，朱利安通过独立链路接入。
埃里克：“现场清空，安全线保持。开关位置还要你们复核。”
旁白：隔离开关亮着完成灯，机械位置指示却停在中间。
朱利安：“灯只能证明信号到了，不能证明机构走完。”
旁白：可先低压复测位置，也可更换同规格备用机构再复核。
埃里克：“你没确认前，不会有人因为倒计时催你签。”
# CHOICE｜控制井隔离台的行动意图
#### A｜先低压复测，确认机械到位再放行
旁白：低压复测定位卡滞，维修清除后机械与反馈一致，本地双签完成。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5L2O5Y6L5aSN5rWL77yM56Gu6K6k5py65qKw5Yiw5L2N5YaN5pS-6KGM,c13s01_a⟧
#### B｜更换备用机构并做全行程核验
旁白：合格备用机构完成空载全行程，机械与反馈一致，本地双签完成。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5pu05o2i5aSH55So5py65p6E5bm25YGa5YWo6KGM56iL5qC46aqM⟧
# ·

⟦ELSE⟧
# SCENE｜中继站独立基准台
⟦BG|bg_c13s01_relay|%E4%B8%AD%E7%BB%A7%E7%AB%99%E7%8B%AC%E7%AB%8B%E5%9F%BA%E5%87%86%E5%8F%B0⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E4%B8%8B%E5%8D%88⟧
旁白：你按分工来到中继站，控制井由另一组合格工程师负责。
拉斐尔：“固定架没动。但两台钟读数差了一点。”
旁白：网络时钟仍引用公共参考，独立钟却有自身机械漂移。
朱利安：“不能挑好看的信。先分清漂移和通信时延。”
旁白：可分别标定机械漂移，也可增加短时独立观测作交叉核验。
拉斐尔：“设备在这儿。你没确认，我就不签送电。”
# CHOICE｜中继站独立基准台的行动意图
#### A｜先标定机械漂移，再核验链路时延
旁白：机械漂移与链路时延分别标定，独立基准处于批准误差带内。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5qCH5a6a5py65qKw5ryC56e777yM5YaN5qC46aqM6ZO-6Lev5pe25bu2,c13s01_a⟧
#### B｜增加短时独立观测，再交叉拆分误差
旁白：新增观测拆分出漂移与时延，独立基准处于批准误差带内。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5aKe5Yqg55-t5pe254us56uL6KeC5rWL77yM5YaN5Lqk5Y-J5ouG5YiG6K-v5beu⟧
# ·

⟦/IF⟧
⟦IF|post_control⟧

⟦ELSE⟧

⟦/IF⟧
# SCENE｜双现场远程交换席
⟦BG|bg_c13s02|%E5%8F%8C%E7%8E%B0%E5%9C%BA%E8%BF%9C%E7%A8%8B%E4%BA%A4%E6%8D%A2%E5%B8%AD⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E4%B8%8B%E5%8D%88⟧
旁白：中继组回传独立基准结果，记录包含未修饰的误差带。
拉斐尔：“固定架验收过了。位置没问题，不等于读数就对。”
朱利安：“两站对照还差一个通信时延补偿。”
旁白：补偿值可由独立时钟测出，也能通过往返测量交叉核验。
拉斐尔：“哪种都做得成。别用我的猜测凑最后一位数。”
旁白：远端控制井同样在等本区交换确认，没人替另一处先签。
# CHOICE｜双现场远程交换席的行动意图
#### A｜用独立时钟标定后交换结果
旁白：独立标定进入误差带，两个现场互验通过后交换双签。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~55So54us56uL5pe26ZKf5qCH5a6a5ZCO5Lqk5o2i57uT5p6c,c13s02_a⟧
#### B｜用往返测量交叉核验后交换
旁白：往返测量给出时延范围，两个现场互验通过后交换双签。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~55So5b6A6L-U5rWL6YeP5Lqk5Y-J5qC46aqM5ZCO5Lqk5o2i⟧
# ·

# SCENE｜撤离车队接应端
⟦BG|bg_c13s03|%E6%92%A4%E7%A6%BB%E8%BD%A6%E9%98%9F%E6%8E%A5%E5%BA%94%E7%AB%AF⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c13s02_a⟧
旁白：独立标定进入误差带，两个现场互验通过后交换双签。
⟦ELSE⟧
旁白：往返测量给出时延范围，两个现场互验通过后交换双签。
⟦/IF⟧
旁白：两个现场分别完成技术交接，女主转入安全控制位。
旁白：埃里克留在撤离核验岗位，拉斐尔负责最后一批设备交接。
许禾：“人员都到暖区。最后一车不是最后一行数字。”
埃里克：“现场无滞留，安全线外保留应急队。”
拉斐尔：“车和司机都登记了。不会有人为来见你脱岗。”
旁白：双通道签字与撤离回执同时齐备，正式执行条件满足。
⟦SET|c13_fact⟧
⟦MG|g_toward_you_with_earth_v1_c13_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜撤离车队接应端的行动意图
#### A｜先公开宣布条件满足，再申请执行窗
旁白：各岗位收到相同条件说明，执行窗由区域调度确认。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5YWs5byA5a6j5biD5p2h5Lu25ruh6Laz77yM5YaN55Sz6K-35omn6KGM56qX,c13s03_a⟧
#### B｜先由独立观察员复核齐备性，再申请
旁白：观察员确认无缺项，执行窗随后获区域调度确认。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI55Sx54us56uL6KeC5a-f5ZGY5aSN5qC46b2Q5aSH5oCn77yM5YaN55Sz6K-3⟧
# ·

# SCENE｜安全控制舱
⟦BG|bg_c13s04|%E5%AE%89%E5%85%A8%E6%8E%A7%E5%88%B6%E8%88%B1⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c13s03_a⟧
旁白：各岗位收到相同条件说明，执行窗由区域调度确认。
⟦ELSE⟧
旁白：观察员确认无缺项，执行窗随后获区域调度确认。
⟦/IF⟧
旁白：三位男主出现在不同分屏里，身后的工作灯各不相同。
朱利安：“我守误差带。”
埃里克：“我守撤离线。”
拉斐尔：“我守旁路设备。不是特别押韵，但挺实用。”
旁白：周岚没有催你说鼓舞士气的话，只留下最后一次提问时间。
周岚：“现在有什么仍然不能确定？我们把它带着一起执行。”
⟦MG|g_toward_you_with_earth_v1_c13_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜安全控制舱的行动意图
#### A｜列明剩余不确定性与中止线
旁白：剩余风险被广播至各岗位，中止权保持有效。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YiX5piO5Ymp5L2Z5LiN56Gu5a6a5oCn5LiO5Lit5q2i57q_,c13s04_a⟧
#### B｜请各岗位报告最薄弱环节，再逐项确认
旁白：薄弱环节获得备用措施，未消除部分写入执行条件。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6K-35ZCE5bKX5L2N5oql5ZGK5pyA6JaE5byx546v6IqC77yM5YaN6YCQ6aG556Gu6K6k⟧
# ·

⟦IF|c13_fact⟧
⟦/IF⟧



# CHAPTER 14｜让地球重新听见真实的自己
⟦GOAL|分段卸载、隔离传播链并在独立观测下重同步|分段卸载、隔离传播链并在独立观测下重同步⟧
⟦DONE|say|依据独立数据作出推进、暂停或回退判断|表达本章判断|旁白：当前问题仍留在桌上，对方等待你的判断。⟧
⟦DONE|flag|c14_fact|核实本章事实|旁白：已获得的材料完整保留，尚未表达的决定仍由你作出。⟧

# SCENE｜区域主控舱
⟦BG|bg_c14s01|%E5%8C%BA%E5%9F%9F%E4%B8%BB%E6%8E%A7%E8%88%B1⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c13s04_a⟧
旁白：剩余风险被广播至各岗位，中止权保持有效。
⟦ELSE⟧
旁白：薄弱环节获得备用措施，未消除部分写入执行条件。
⟦/IF⟧
旁白：全球进入错峰执行，不同控制区各自确认窗口。
周岚：“北陆准备。其他区不会因我们暂停就失去中止权。”
朱利安：“先卸载，再断传播。顺序反了会把负担推给邻区。”
米拉：“观测进入有效范围。我保留原始数据，不替你签结论。”
旁白：第一段卸载后，邻机组的真实反馈仍在容许范围。
旁白：下一段可继续推进，也可先增加一个观测周期。
# CHOICE｜区域主控舱的行动意图
#### A｜按已批准条件推进下一段
旁白：下一段卸载按条件推进，邻区确认负载仍在阈值内。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5oyJ5bey5om55YeG5p2h5Lu25o6o6L-b5LiL5LiA5q61,c14s01_a⟧
#### B｜增加一个观测周期，确认后推进
旁白：新增观测未见负载越界，调度调整窗口后推进下一段。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5aKe5Yqg5LiA5Liq6KeC5rWL5ZGo5pyf77yM56Gu6K6k5ZCO5o6o6L-b⟧
# ·

# SCENE｜旁路联控台
⟦BG|bg_c14s02|%E6%97%81%E8%B7%AF%E8%81%94%E6%8E%A7%E5%8F%B0⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c14s01_a⟧
旁白：下一段卸载按条件推进，邻区确认负载仍在阈值内。
⟦ELSE⟧
旁白：新增观测未见负载越界，调度调整窗口后推进下一段。
⟦/IF⟧
旁白：旁路电源出现一次短促波动，主屏尚未报警。
拉斐尔：“独立表先看见了。别等网络替它承认。”
埃里克：“禁区无人，现场保持。备用通道已到岗。”
旁白：波动未超紧急线，但继续加载前需核查接点温升。
拉斐尔：“可以切备用，也可以先稳住现负载检查。”
旁白：两种处理都要等待现场实测，不能靠一句相信我越过。
# CHOICE｜旁路联控台的行动意图
#### A｜先切已验证备用通道，独立复核温升
旁白：备用通道稳定接管，原通道温升异常被隔离检修。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5YiH5bey6aqM6K-B5aSH55So6YCa6YGT77yM54us56uL5aSN5qC45rip5Y2H,c14s02_a⟧
#### B｜保持现负载暂停推进，完成温升核查
旁白：加载暂停，温升异常接点定位后切换备用通道。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5L-d5oyB546w6LSf6L295pqC5YGc5o6o6L-b77yM5a6M5oiQ5rip5Y2H5qC45p-l⟧
# ·

# SCENE｜独立观测席
⟦BG|bg_c14s03|%E7%8B%AC%E7%AB%8B%E8%A7%82%E6%B5%8B%E5%B8%AD⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c14s02_a⟧
旁白：备用通道稳定接管，原通道温升异常被隔离检修。
⟦ELSE⟧
旁白：加载暂停，温升异常接点定位后切换备用通道。
⟦/IF⟧
旁白：备用通道稳定后，回声传播被切断，真实曲线重新分离。
朱利安：“别把它们拉平。现在的差异才是信息。”
米拉：“轨道与地面趋势一致，下一盲窗仍需地面基准。”
旁白：各区返回本地确认，部分延后执行，未被记成失败或背叛。
朱利安：“我们救的是一颗有误差的地球，不是一张漂亮图。”
旁白：本区可按新参考重同步，但仍需连续稳定观测。
⟦SET|c14_fact⟧
⟦MG|g_toward_you_with_earth_v1_c14_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜独立观测席的行动意图
#### A｜先完成本区连续观测，再重同步
旁白：连续观测达到批准标准，本区按新参考重同步。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5a6M5oiQ5pys5Yy66L-e57ut6KeC5rWL77yM5YaN6YeN5ZCM5q2l,c14s03_a⟧
#### B｜等待相邻区交叉确认，再按窗口重同步
旁白：相邻区回传独立确认，本区在调整后的窗口重同步。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~562J5b6F55u46YK75Yy65Lqk5Y-J56Gu6K6k77yM5YaN5oyJ56qX5Y-j6YeN5ZCM5q2l⟧
# ·

# SCENE｜主控舱观察窗
⟦BG|bg_c14s04|%E4%B8%BB%E6%8E%A7%E8%88%B1%E8%A7%82%E5%AF%9F%E7%AA%97⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c14s03_a⟧
旁白：连续观测达到批准标准，本区按新参考重同步。
⟦ELSE⟧
旁白：相邻区回传独立确认，本区在调整后的窗口重同步。
⟦/IF⟧
旁白：数个观测周期后，真实姿态偏差停止扩大，转入受控修正。
周岚：“全球紧急传播解除。局部恢复照原定轮班做。”
埃里克：“撤离队平安。你不用现在站起来庆祝。”
拉斐尔：“车也平安。它要求别拿它当纪念碑。”
朱利安：“世界还在。晚饭应该也还能抢救。”
旁白：地球没有立刻抵达新太阳，但人们又有了继续前行的时间。
⟦MG|g_toward_you_with_earth_v1_c14_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜主控舱观察窗的行动意图
#### A｜完成正式交接，再允许自己停下
旁白：新班组接管监测，执行记录完整封存，轮休恢复。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5a6M5oiQ5q2j5byP5Lqk5o6l77yM5YaN5YWB6K646Ieq5bex5YGc5LiL,c14s04_a⟧
#### B｜先核对所有岗位安全回执，再交接
旁白：各岗位安全回执齐全，后续修复与主线交接分开安排。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5qC45a-55omA5pyJ5bKX5L2N5a6J5YWo5Zue5omn77yM5YaN5Lqk5o6l⟧
# ·

⟦IF|c14_fact⟧
⟦/IF⟧



# CHAPTER 15｜世界得救之后，也要问你愿不愿意
⟦GOAL|保留事故责任，决定自己的职业与关系边界|保留事故责任，决定自己的职业与关系边界⟧
⟦DONE|say|明确表达未来关系意愿，或说明暂不决定与独立生活的边界|表达本章判断|旁白：当前问题仍留在桌上，对方等待你的判断。⟧
⟦DONE|flag|c15_fact|核实本章事实|旁白：已获得的材料完整保留，尚未表达的决定仍由你作出。⟧

# SCENE｜事故复盘听证室
⟦BG|bg_c15s01|%E4%BA%8B%E6%95%85%E5%A4%8D%E7%9B%98%E5%90%AC%E8%AF%81%E5%AE%A4⟧
⟦TIME|%E6%95%B0%E5%91%A8%E5%90%8E⟧
⟦IF|c14s04_a⟧
旁白：新班组接管监测，执行记录完整封存，轮休恢复。
⟦ELSE⟧
旁白：各岗位安全回执齐全，后续修复与主线交接分开安排。
⟦/IF⟧
旁白：数周后，发动机群进入恢复期，独立调查继续。
周岚：“救援成功不是撤销调查的理由。”
朱利安：“我的审核责任照程序处理，研究权限接受限制。”
韩启明：“我补交维修记录，也接受岗位复训。”
旁白：你的早期报告被正式纳入事故时间线，没有被改成集体口号。
周岚：“你有权参与新标准，也有权先休整。不是领完奖继续透支。”
# CHOICE｜事故复盘听证室的行动意图
#### A｜参与新标准，但要求独立团队与轮休保障
旁白：新项目以独立团队配置启动，工时和复核制度写入任命。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5Y-C5LiO5paw5qCH5YeG77yM5L2G6KaB5rGC54us56uL5Zui6Zif5LiO6L2u5LyR5L-d6Zqc,c15s01_a⟧
#### B｜先安排休整，再决定后续岗位
旁白：休整获批，职业选择留待恢复后，贡献与署名完整保留。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5a6J5o6S5LyR5pW077yM5YaN5Yaz5a6a5ZCO57ut5bKX5L2N⟧
# ·

# SCENE｜地下城公共花园
⟦BG|bg_c15s02|%E5%9C%B0%E4%B8%8B%E5%9F%8E%E5%85%AC%E5%85%B1%E8%8A%B1%E5%9B%AD⟧
⟦TIME|%E6%95%B0%E5%91%A8%E5%90%8E⟧
⟦IF|c15s01_a⟧
旁白：新项目以独立团队配置启动，工时和复核制度写入任命。
⟦ELSE⟧
旁白：休整获批，职业选择留待恢复后，贡献与署名完整保留。
⟦/IF⟧
旁白：公共花园重新开放，土壤和水都有精细的配额。
许禾：“他们三个都很好。也不等于你欠谁一个结局。”
旁白：你的职业意向表，和私人联络表分开放在包里。
许禾：“选一个，慢慢来，或者谁也不选，都得先是你的意思。”
旁白：你可以撤回一次邀约，也可以主动重新讨论曾设下的边界。
许禾：“确定之前，要不要先说说你希望日子怎么过？”
# CHOICE｜地下城公共花园的行动意图
#### A｜先梳理关系需求，再决定向谁表达
旁白：关系需求被清楚梳理，未说出口的意愿不会自动通知任何人。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5qKz55CG5YWz57O76ZyA5rGC77yM5YaN5Yaz5a6a5ZCR6LCB6KGo6L6-,c15s02_a⟧
#### B｜先确认职业与居住安排，再讨论感情
旁白：职业与居住偏好先明确，恋爱选择不替代这些决定。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI56Gu6K6k6IGM5Lia5LiO5bGF5L2P5a6J5o6S77yM5YaN6K6o6K665oSf5oOF⟧
# ·

# SCENE｜私人会面安排台
⟦BG|bg_c15s03|%E7%A7%81%E4%BA%BA%E4%BC%9A%E9%9D%A2%E5%AE%89%E6%8E%92%E5%8F%B0⟧
⟦TIME|%E6%95%B0%E5%91%A8%E5%90%8E⟧
⟦IF|c15s02_a⟧
旁白：关系需求被清楚梳理，未说出口的意愿不会自动通知任何人。
⟦ELSE⟧
旁白：职业与居住偏好先明确，恋爱选择不替代这些决定。
⟦/IF⟧
旁白：周岚批准你的休假，排班表没有替你安排任何人的名字。
周岚：“工作到这里交接。私人时间归你。”
旁白：三人的联系方式安静地留在终端里，没有系统替你排序。
旁白：已经明确拒绝的追求保持关闭，除非你主动提出重新讨论。
旁白：你可以约一人说明心意，也可以明确继续了解或结束追求。
旁白：没有人会把你的沉默写成同意。
⟦SET|c15_fact⟧
⟦MG|g_toward_you_with_earth_v1_c15_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜由玩家明确表达关系意愿，不按好感值自动选择
⟦IF|stop_lu⟧

⟦ELSE⟧
#### A｜明确希望与埃里克建立排他的恋爱关系，并等待双方确认
旁白：会面被安排为认真讨论关系；只有双方明确同意后才记录恋爱状态。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5piO56Gu5biM5pyb5LiO5Z-D6YeM5YWL5bu656uL5o6S5LuW55qE5oGL54ix5YWz57O777yM5bm2562J5b6F5Y-M5pa556Gu6K6k,want_lu⟧
⟦/IF⟧
⟦IF|stop_pei⟧

⟦ELSE⟧
#### B｜明确希望与朱利安建立排他的恋爱关系，并等待双方确认
旁白：会面被安排为认真讨论关系；只有双方明确同意后才记录恋爱状态。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5piO56Gu5biM5pyb5LiO5pyx5Yip5a6J5bu656uL5o6S5LuW55qE5oGL54ix5YWz57O777yM5bm2562J5b6F5Y-M5pa556Gu6K6k,want_pei⟧
⟦/IF⟧
⟦IF|stop_jiang⟧

⟦ELSE⟧
#### C｜明确希望与拉斐尔建立排他的恋爱关系，并等待双方确认
旁白：会面被安排为认真讨论关系；只有双方明确同意后才记录恋爱状态。
⟦OPT|C|set:authored~toward-you-with-earth-v1,intent~5piO56Gu5biM5pyb5LiO5ouJ5paQ5bCU5bu656uL5o6S5LuW55qE5oGL54ix5YWz57O777yM5bm2562J5b6F5Y-M5pa556Gu6K6k,want_jiang⟧
⟦/IF⟧
#### D｜继续了解，暂不建立排他关系
旁白：继续了解的边界清楚传达，任何人都有不继续等待的自由。
⟦OPT|D|set:authored~toward-you-with-earth-v1,intent~57un57ut5LqG6Kej77yM5pqC5LiN5bu656uL5o6S5LuW5YWz57O7,want_slow⟧
#### E｜明确结束追求，选择独立生活
旁白：追求被明确结束，后续联系仅保留你允许的友谊与合作。
⟦OPT|E|set:authored~toward-you-with-earth-v1,intent~5piO56Gu57uT5p2f6L-95rGC77yM6YCJ5oup54us56uL55Sf5rS7,want_solo⟧
# ·

# SCENE｜公共交通平台
⟦BG|bg_c15s04|%E5%85%AC%E5%85%B1%E4%BA%A4%E9%80%9A%E5%B9%B3%E5%8F%B0⟧
⟦TIME|%E6%95%B0%E5%91%A8%E5%90%8E⟧
旁白：通勤车重新准点，一张车票不再像最后一次机会。
许禾：“事情会慢下来。慢下来之后，喜欢也该有自己的样子。”
旁白：职业安排继续按你的选择推进，不以恋爱对象分配岗位。
旁白：车门还开着，你可以说清下一次会面该以什么身份发生。
⟦IF|want_lu⟧
埃里克：“我愿意。一起生活的事，一项项商量，不替你决定。”
旁白：对方已明确回应，你仍可确认、放慢或改变自己的决定。
⟦/IF⟧
⟦IF|want_pei⟧
朱利安：“我愿意。工作归工作，喜欢你不附带任何评审条件。”
旁白：对方已明确回应，你仍可确认、放慢或改变自己的决定。
⟦/IF⟧
⟦IF|want_jiang⟧
拉斐尔：“我愿意。不是让你跟着我的路走，是我们都留出时间。”
旁白：对方已明确回应，你仍可确认、放慢或改变自己的决定。
⟦/IF⟧
⟦IF|want_slow⟧
旁白：继续了解的意愿已传达，你可再次确认，也可结束追求。
⟦/IF⟧
⟦IF|want_solo⟧
旁白：结束追求的意愿被接受，不会有人把它改写成欲擒故纵。
⟦/IF⟧
⟦MG|g_toward_you_with_earth_v1_c15_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜在对方回应后确认自己的最终意愿
#### A｜明确确认刚才提出且对方同意的关系安排
⟦IF|want_lu⟧
⟦SET|relationship_lu⟧
⟦/IF⟧
⟦IF|want_pei⟧
⟦SET|relationship_pei⟧
⟦/IF⟧
⟦IF|want_jiang⟧
⟦SET|relationship_jiang⟧
⟦/IF⟧
⟦IF|want_slow⟧
⟦SET|relationship_slow⟧
⟦/IF⟧
⟦IF|want_solo⟧
⟦SET|relationship_solo⟧
⟦/IF⟧
旁白：只有刚才明确表达并被双方接受的关系安排被确认。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5piO56Gu56Gu6K6k5Yia5omN5o-Q5Ye65LiU5a-55pa55ZCM5oSP55qE5YWz57O75a6J5o6S⟧
#### B｜放慢，暂不确认排他关系
旁白：你明确选择继续了解，对方也保有自己的选择权。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5pS-5oWi77yM5pqC5LiN56Gu6K6k5o6S5LuW5YWz57O7,relationship_slow⟧
#### C｜结束追求，选择独立生活
旁白：追求被明确结束，合作和你允许的友谊可以继续。
⟦OPT|C|set:authored~toward-you-with-earth-v1,intent~57uT5p2f6L-95rGC77yM6YCJ5oup54us56uL55Sf5rS7,relationship_solo⟧
# ·

⟦IF|c15_fact⟧
⟦/IF⟧



# CHAPTER 16｜带着地球，奔向你
⟦GOAL|在真实日常中落实自己的职业与感情选择|在真实日常中落实自己的职业与感情选择⟧
⟦DONE|say|说明一项愿意共同经营的安排，或一项自己要开始的计划|表达本章判断|旁白：当前问题仍留在桌上，对方等待你的判断。⟧
⟦DONE|flag|c16_fact|核实本章事实|旁白：已获得的材料完整保留，尚未表达的决定仍由你作出。⟧

# SCENE｜恢复后的值勤大厅
⟦BG|bg_c16s01|%E6%81%A2%E5%A4%8D%E5%90%8E%E7%9A%84%E5%80%BC%E5%8B%A4%E5%A4%A7%E5%8E%85⟧
⟦TIME|%E5%8F%88%E4%B8%80%E4%B8%AA%E6%9C%88%E5%90%8E⟧
旁白：又一个月后，新版复核制度开始试行，仍有人提出修改。
周岚：“好的制度不是不再出错，是有人看见时能停下来。”
旁白：你以自己的名字参加项目，研究选择不跟随任何男主的调动。
周岚：“今天按时交班。需要的人，会在你下班后等。”
旁白：你的终端里有工作回执，也有可以拒绝的私人消息。
旁白：离开前，你可以提出一项后续研究，或确认自己的休假。
# CHOICE｜恢复后的值勤大厅的行动意图
#### A｜提出独立课题与合作边界
旁白：课题进入正常评审，你的署名、权限和工作量明确记录。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5o-Q5Ye654us56uL6K--6aKY5LiO5ZCI5L2c6L6555WM,c16s01_a⟧
#### B｜确认休假或新的生活安排
旁白：休假与生活安排生效，职业路径不因暂时休整被关闭。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~56Gu6K6k5LyR5YGH5oiW5paw55qE55Sf5rS75a6J5o6S⟧
# ·

# SCENE｜地下城晚间街道
⟦BG|bg_c16s02|%E5%9C%B0%E4%B8%8B%E5%9F%8E%E6%99%9A%E9%97%B4%E8%A1%97%E9%81%93⟧
⟦TIME|%E5%8F%88%E4%B8%80%E4%B8%AA%E6%9C%88%E5%90%8E⟧
⟦IF|c16s01_a⟧
旁白：课题进入正常评审，你的署名、权限和工作量明确记录。
⟦ELSE⟧
旁白：休假与生活安排生效，职业路径不因暂时休整被关闭。
⟦/IF⟧
旁白：晚间街道重新有了热汤的气味，维修车仍停在路边。
许禾：“世界没变完美。好在不用等完美才开始生活。”
旁白：你收到一份普通的晚餐邀请，或给自己订的一张车票。
旁白：没有危机替任何人催促你的回答。
许禾：“记得，不舒服就说。不用为了结局好看把话咽回去。”
旁白：前方的路可以通向会面，也可以通向你自己的新计划。
# CHOICE｜地下城晚间街道的行动意图
#### A｜按已明确的意愿赴约或继续了解
旁白：下一次见面保持你已同意的身份，不自动增加承诺。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5oyJ5bey5piO56Gu55qE5oSP5oS_6LW057qm5oiW57un57ut5LqG6Kej,c16s02_a⟧
#### B｜保留独处，开始自己的安排
旁白：独处被当成完整选择，同行者接受你不来赴约的决定。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5L-d55WZ54us5aSE77yM5byA5aeL6Ieq5bex55qE5a6J5o6S⟧
# ·

# SCENE｜终点之前的暖灯
⟦BG|bg_c16s03|%E7%BB%88%E7%82%B9%E4%B9%8B%E5%89%8D%E7%9A%84%E6%9A%96%E7%81%AF⟧
⟦TIME|%E5%8F%88%E4%B8%80%E4%B8%AA%E6%9C%88%E5%90%8E⟧
⟦IF|c16s02_a⟧
旁白：下一次见面保持你已同意的身份，不自动增加承诺。
⟦ELSE⟧
旁白：独处被当成完整选择，同行者接受你不来赴约的决定。
⟦/IF⟧
旁白：你走到能看见地表投影的公共窗边。
旁白：蓝色发动机尾焰越过黑暗，照着这颗仍在航行的星球。
许禾：“今天有什么，是你想留下来的？”
旁白：可以是一段关系、一项工作，也可以是一点不再勉强自己的勇气。
旁白：你的贡献不会因为没有选择爱情就缩小。
旁白：最后一次会面的内容，等待你亲口决定。
⟦SET|c16_fact⟧
⟦MG|g_toward_you_with_earth_v1_c16_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜终点之前的暖灯的行动意图
#### A｜向对方表达自己愿意经营的具体日常
旁白：对话围绕可实行的安排展开，双方仍能提出不同意见。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5ZCR5a-55pa56KGo6L6-6Ieq5bex5oS_5oSP57uP6JCl55qE5YW35L2T5pel5bi4,c16s03_a⟧
#### B｜表达自己的独立计划与边界
旁白：独立计划获得明确空间，友谊与合作按双方意愿继续。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6KGo6L6-6Ieq5bex55qE54us56uL6K6h5YiS5LiO6L6555WM⟧
# ·

# SCENE｜地球继续向前
⟦BG|bg_c16s04|%E5%9C%B0%E7%90%83%E7%BB%A7%E7%BB%AD%E5%90%91%E5%89%8D⟧
⟦TIME|%E5%8F%88%E4%B8%80%E4%B8%AA%E6%9C%88%E5%90%8E⟧
⟦IF|c16s03_a⟧
旁白：对话围绕可实行的安排展开，双方仍能提出不同意见。
⟦ELSE⟧
旁白：独立计划获得明确空间，友谊与合作按双方意愿继续。
⟦/IF⟧
旁白：轮值铃响过，世界没有给爱情发布最后通牒。
旁白：你不必把自己变成谁的奖励，也不必独自扛住所有未来。
旁白：有人与你同行，是因为你们愿意，不是因为地球需要。
旁白：下一次远行，下一顿晚饭，下一项研究，都还来得及讨论。
旁白：窗外，地球沿着修正后的航向缓缓前进。
旁白：而你，拥有决定自己走向何处的时间。
⟦MG|g_toward_you_with_earth_v1_c16_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜地球继续向前的行动意图
#### A｜保留今天约定的生活方向
旁白：约定以双方实际同意的内容保留，未来仍可沟通修改。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5L-d55WZ5LuK5aSp57qm5a6a55qE55Sf5rS75pa55ZCR,c16s04_a⟧
#### B｜为未来留白，先过好今天
旁白：故事在完整的当下结束，没有把留白当成失败。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5Li65pyq5p2l55WZ55m977yM5YWI6L-H5aW95LuK5aSp⟧
# ·

⟦IF|c16_fact⟧
⟦/IF⟧


⟦IF|relationship_lu⟧
旁白：埃里克如约下班，身上没有响个不停的任务终端。
埃里克：“我想跟你过日子。轮班、争执、想一个人待着，都算。”
旁白：你们已分别明确愿意建立关系，并商量好各自的工作与住处。
埃里克：“以后担心你的时候，我会先说，不会先替你决定。”
旁白：他停在你愿意的距离里，等你决定是否靠近。
⟦/IF⟧

⟦IF|relationship_pei⟧
旁白：朱利安把晚餐里的胡萝卜挑得很认真，最后承认自己并不喜欢。
朱利安：“不是所有偏好都要有理论支持。”
旁白：你们已分别确认恋爱意愿，工作评审继续由独立团队主持。
朱利安：“今晚没有待验证的结论。只有我想和你多待一会儿。”
旁白：他把终端放远，你们终于可以慢慢吃完一顿饭。
⟦/IF⟧

⟦IF|relationship_jiang⟧
旁白：拉斐尔把车停在合规车位，步行来接你下班。
拉斐尔：“今天不坐我的副驾驶。你说去哪儿，我们一起走。”
旁白：你们已分别确认恋爱意愿，也谈好不能总由一个人等候。
拉斐尔：“你讲研究，我讲路。听不懂的时候，就多问一句。”
旁白：他伸出手，停在半途，等待你愿不愿意回应。
⟦/IF⟧

⟦IF|relationship_slow⟧
旁白：你清楚说明还想慢慢了解，不承诺排他，也不要求谁原地等候。
旁白：愿意继续来往的人留下各自的边界，不愿等待的人也得到尊重。
旁白：下一次见面可以只是吃饭。你不需要在饭前决定一生。
⟦/IF⟧

⟦IF|relationship_solo⟧
旁白：你明确结束了追求，新的生活安排已由自己决定。
旁白：三位同行者接受边界，友谊和合作不再附带等待你回心转意的条件。
旁白：新课题、休假、远行，或者先给自己做顿饭，都是完整的未来。
⟦/IF⟧

旁白：远处的灯亮着，新的生活从今晚继续。
