# 先救世界，再和你约会
⟦CHAR|托尼|m|44|m1|唯一恋爱男主；发明家、钢铁侠|深棕短发，棕眼，修整胡须，眼下有熬夜细纹；工作穿黑T与深色长裤，正式场合深色定制西装；战甲红金配色，伤痕随剧情记录，不跨场消失。⟧
⟦CHAR|佩珀|f|40|f1|斯塔克工业负责人；女主的职业盟友|浅棕偏红的整洁长发，清醒锐利的神情；象牙白衬衫、深蓝或黑色利落套装，功能明确的腕表。⟧
⟦CHAR|娜塔莎|f|33|f1|现场取证与撤离协调；可靠朋友|红棕发束起，观察细致，黑灰功能外套与轻便装备；伤情、武器携带与任务一致。⟧
⟦CHAR|史蒂夫|m|32|m1|地面救援与公共信任；非恋爱队友|浅金棕短发，蓝眼，端正结实；蓝色救援作战服，盾牌与任务一致。⟧
⟦CHAR|索尔|m|1000|m1|异界协助与体力救援；非恋爱队友|金发、蓝眼、短胡须，魁梧；深色阿斯加德护甲，红披风；日常穿简单深色衣物。⟧
⟦CHAR|布鲁斯|m|45|m1|能量建模与交叉复核；非恋爱队友|棕色略乱短发，神情疲倦；低饱和衬衫、针织外套、深色长裤。⟧
⟦CHAR|罗德|m|45|m1|空中救援指挥；非恋爱队友|深色皮肤，短发，目光沉稳；军用飞行服，战争机器装甲按任务出现。⟧
⟦CHAR|斯特兰奇|m|41|m1|魔法边界顾问；非恋爱队友|深发，两鬓微白，短须；深蓝法师衣，红色悬浮斗篷，手部旧伤保留。⟧
⟦CHAR|洛基|m|1000|m1|受监督证人与有限协作者；非恋爱队友|黑色向后梳的中长发，浅色眼睛，瘦高；黑绿长外套，金色细节克制。⟧
⟦CHAR|弗瑞|m|55|m1|联合取证与信息保全；非恋爱队友|深色皮肤，独眼眼罩，深色长外套，动作节制。⟧
⟦CHAR|维尔|f|42|f1|原创主要对手；灯塔基金会执行主任|黑色齐颌短发，棕眼，右眉一条细旧疤；灰白利落套装，平底鞋，佩戴普通救援纪念章。⟧
⟦CHAR|星期五|f|30|f1|设备助手，非真人|仅以设备光点出现，不生成真人脸⟧

# CHAPTER 1｜咖啡先违反了物理学
⟦ORIENT|bg⟧
⟦SET|native_v2,authored~save-world-then-dinner-v1⟧
⟦GOAL|确认异常来源，决定如何让托尼安全落地|确认异常来源，决定如何让托尼安全落地⟧
⟦DONE|say|指出一种可验证的异常，或提出一种保护现场人员的办法|表达判断与边界|旁白：对方把当前记录留在你看得见的位置，等你说明准备如何处理。⟧
⟦DONE|flag|c01_fact|核实本章事实|旁白：两份互不依赖的现场记录被并列保留，结论仍需要逐项核对。⟧

# SCENE｜斯塔克大厦访客厅
⟦BG|bg_c01s01|%E6%96%AF%E5%A1%94%E5%85%8B%E5%A4%A7%E5%8E%A6%E8%AE%BF%E5%AE%A2%E5%8E%85⟧
⟦TIME|08%3A10⟧
旁白：你的访客证刚印好，咖啡便从杯口倒着飞了出去。
旁白：半副战甲穿过天花板，托尼本人留在下面。
托尼：“初次见面。我通常不从这个角度招聘。”
旁白：接待台边缘浮出一道蓝色裂缝。
旁白：地上的安全绳和墙边的隔离开关都在伸手可及处。
托尼：“博士，先救我，还是先救你的咖啡？”
# CHOICE｜斯塔克大厦访客厅的当前决定
#### A｜先稳定隔离区，再处理被困人员
旁白：隔离带升起，维修机械臂开始承受托尼的重量。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI56iz5a6a6ZqU56a75Yy677yM5YaN5aSE55CG6KKr5Zuw5Lq65ZGY,c01s01_a⟧
#### B｜先用现场绳索协助托尼，再保留异常样本
旁白：救援绳挂上固定环，一枚凝固的咖啡滴被收入样品盒。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI55So546w5Zy657uz57Si5Y2P5Yqp5omY5bC877yM5YaN5L-d55WZ5byC5bi45qC35pys⟧
# ·
⟦CG|hl_01|托尼与半副战甲悬在接待厅，咖啡凝在半空，独立救援工具进入视野⟧

# SCENE｜访客厅检修台
⟦BG|bg_c01s02|%E8%AE%BF%E5%AE%A2%E5%8E%85%E6%A3%80%E4%BF%AE%E5%8F%B0⟧
⟦TIME|08%3A18⟧
⟦IF|c01s01_a⟧
旁白：隔离带升起，维修机械臂开始承受托尼的重量。
⟦ELSE⟧
旁白：救援绳挂上固定环，一枚凝固的咖啡滴被收入样品盒。
⟦/IF⟧
旁白：检修台的灯亮起，托尼终于把双脚放回地面。
星期五：“访客保险不覆盖天花板。”
托尼：“把它归类为欢迎仪式。”
旁白：护臂上有焦痕，接待台却向内结了一层霜。
旁白：托尼把扫描器推到你面前，扫描器的确认灯仍在闪烁。
托尼：“你觉得谁在对我们撒谎，热量还是空间？”
# CHOICE｜访客厅检修台的当前决定
#### A｜核对原始测量，区分温度与空间效应
旁白：两条扫描记录并列保留，异常不再被算进战甲故障。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5qC45a-55Y6f5aeL5rWL6YeP77yM5Yy65YiG5rip5bqm5LiO56m66Ze05pWI5bqU,c01s02_a⟧
#### B｜要求换独立仪器复测，先排除斯塔克设备偏差
旁白：一台离线仪表被接入，旧设备的结论被标为未核实。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~6KaB5rGC5o2i54us56uL5Luq5Zmo5aSN5rWL77yM5YWI5o6S6Zmk5pav5aGU5YWL6K6-5aSH5YGP5beu⟧
# ·

# SCENE｜大厦材料分析室
⟦BG|bg_c01s03|%E5%A4%A7%E5%8E%A6%E6%9D%90%E6%96%99%E5%88%86%E6%9E%90%E5%AE%A4⟧
⟦TIME|08%3A40⟧
⟦IF|c01s02_a⟧
旁白：两条扫描记录并列保留，异常不再被算进战甲故障。
⟦ELSE⟧
旁白：一台离线仪表被接入，旧设备的结论被标为未核实。
⟦/IF⟧
旁白：隔离箱里的碎片在没有电源时仍闪了一下。
旁白：两台互不联网的仪表同时记录到相位倒流。
托尼：“好吧，宇宙没有针对我的品牌。”
旁白：样本里混着一枚救援设备的旧式定位齿。
旁白：他把自己的签名授权撤下，留出并列签署栏。
托尼：“你要先查设备，还是先查把它送来的人？”
⟦SET|c01_fact⟧
⟦MG|g_save_world_then_dinner_v1_c01_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜大厦材料分析室的当前决定
#### A｜以样本来源为调查入口
旁白：定位齿编号被送交设备档案室，来源链开始建立。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5Lul5qC35pys5p2l5rqQ5Li66LCD5p-l5YWl5Y-j,c01s03_a⟧
#### B｜以投递流程为调查入口
旁白：访客投递录像获得保全，记录中的空白时段被圈出。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5Lul5oqV6YCS5rWB56iL5Li66LCD5p-l5YWl5Y-j⟧
# ·

# SCENE｜分析室观察窗
⟦BG|bg_c01s04|%E5%88%86%E6%9E%90%E5%AE%A4%E8%A7%82%E5%AF%9F%E7%AA%97⟧
⟦TIME|09%3A00⟧
⟦IF|c01s03_a⟧
旁白：定位齿编号被送交设备档案室，来源链开始建立。
⟦ELSE⟧
旁白：访客投递录像获得保全，记录中的空白时段被圈出。
⟦/IF⟧
⟦IF|c01_fact⟧
⟦/IF⟧
旁白：佩珀带来的文件没有保密期限，先写了你的退出权。
佩珀：“我负责公司。你不需要先讨好他。”
托尼：“我刚把天花板赔给她。”
旁白：窗外，一辆停着的汽车缓缓离开地面。
旁白：佩珀把临时调查权限放到你面前。
佩珀：“你愿意以独立顾问，还是联合负责人加入？”
⟦MG|g_save_world_then_dinner_v1_c01_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜分析室观察窗的当前决定
#### A｜保留独立顾问身份，接受有限现场授权
旁白：合同只开放样本与现场权限，研究归属仍在你名下。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5L-d55WZ54us56uL6aG-6Zeu6Lqr5Lu977yM5o6l5Y-X5pyJ6ZmQ546w5Zy65o6I5p2D,c01s04_a⟧
#### B｜接受联合负责人职责，但要求决策权与审计权对等
旁白：调查令增加双人审签，托尼的账户不再能单方覆盖你的意见。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5o6l5Y-X6IGU5ZCI6LSf6LSj5Lq66IGM6LSj77yM5L2G6KaB5rGC5Yaz562W5p2D5LiO5a6h6K6h5p2D5a-5562J⟧
# ·
旁白：窗外第二辆无人汽车的影子，停在了同一个高度。



# CHAPTER 2｜亿万富翁也要写会议纪要
⟦GOAL|建立合作边界，辨认异常与救援网络的联系|建立合作边界，辨认异常与救援网络的联系⟧
⟦DONE|say|说明自己的专业边界、信息权限或救援优先原则|表达判断与边界|旁白：对方把当前记录留在你看得见的位置，等你说明准备如何处理。⟧
⟦DONE|flag|c02_fact|核实本章事实|旁白：两份互不依赖的现场记录被并列保留，结论仍需要逐项核对。⟧

# SCENE｜大厦联合实验室
⟦BG|bg_c02s01|%E5%A4%A7%E5%8E%A6%E8%81%94%E5%90%88%E5%AE%9E%E9%AA%8C%E5%AE%A4⟧
⟦TIME|10%3A00⟧
⟦IF|c01s04_a⟧
旁白：合同只开放样本与现场权限，研究归属仍在你名下。
⟦ELSE⟧
旁白：调查令增加双人审签，托尼的账户不再能单方覆盖你的意见。
⟦/IF⟧
旁白：一个小时后，联合实验室的两张椅子并排摆好。
旁白：托尼把写着“禁止摸”的工具箱转向自己。
托尼：“这是针对我。法务要求字体再大一点。”
旁白：佩珀核对你的账户，没有沿用他的私人权限。
旁白：墙上同时亮起五个异常求救坐标。
佩珀：“现场判断冲突时，你要怎样留住异议？”
# CHOICE｜大厦联合实验室的当前决定
#### A｜要求双向记录异议，重大风险必须复核
旁白：一份双签审查记录被建立，反对意见不能被后台抹去。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~6KaB5rGC5Y-M5ZCR6K6w5b2V5byC6K6u77yM6YeN5aSn6aOO6Zmp5b-F6aG75aSN5qC4,c02s01_a⟧
#### B｜要求现场负责人先行救援，事后公开依据与责任
旁白：临时指挥流程增加救援例外，授权范围与追责人同步登记。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~6KaB5rGC546w5Zy66LSf6LSj5Lq65YWI6KGM5pWR5o-077yM5LqL5ZCO5YWs5byA5L6d5o2u5LiO6LSj5Lu7⟧
# ·

# SCENE｜战甲测试间
⟦BG|bg_c02s02|%E6%88%98%E7%94%B2%E6%B5%8B%E8%AF%95%E9%97%B4⟧
⟦TIME|10%3A35⟧
⟦IF|c02s01_a⟧
旁白：一份双签审查记录被建立，反对意见不能被后台抹去。
⟦ELSE⟧
旁白：临时指挥流程增加救援例外，授权范围与追责人同步登记。
⟦/IF⟧
旁白：罗德在防护线外，手里拿着一份被折过的测试报告。
罗德：“他的可靠性很好。嘴除外。”
托尼：“我们签了停火协议，詹姆斯。”
旁白：测试臂在移动到新坐标时，忽然回到原位。
旁白：星期五没有收到任何远程命令。
罗德：“先查路径，还是先查目的地？”
# CHOICE｜战甲测试间的当前决定
#### A｜用固定目的地改变路径，检验回跳规律
旁白：三条不同路线都回跳，目的地被确认是共同条件。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~55So5Zu65a6a55uu55qE5Zyw5pS55Y-Y6Lev5b6E77yM5qOA6aqM5Zue6Lez6KeE5b6L,c02s02_a⟧
#### B｜用固定路径改变目的地，寻找失效范围
旁白：只有标记过的终点回跳，测试范围缩小到救援坐标库。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~55So5Zu65a6a6Lev5b6E5pS55Y-Y55uu55qE5Zyw77yM5a-75om-5aSx5pWI6IyD5Zu0⟧
# ·

# SCENE｜救援网络展厅
⟦BG|bg_c02s03|%E6%95%91%E6%8F%B4%E7%BD%91%E7%BB%9C%E5%B1%95%E5%8E%85⟧
⟦TIME|11%3A10⟧
⟦IF|c02s02_a⟧
旁白：三条不同路线都回跳，目的地被确认是共同条件。
⟦ELSE⟧
旁白：只有标记过的终点回跳，测试范围缩小到救援坐标库。
⟦/IF⟧
旁白：展厅里的便携核心与样本中的定位齿完全吻合。
旁白：灯塔原本用于把撤离通道接到临时安全区。
佩珀：“项目执行主任是瑟莉娅·维尔。”
托尼：“她救过很多人。我签过它的预算。”
旁白：一份未经两人批准的全球扩容单浮上屏幕。
佩珀：“先叫停扩容，还是先保住现有撤离通道？”
⟦SET|c02_fact⟧
⟦MG|g_save_world_then_dinner_v1_c02_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜救援网络展厅的当前决定
#### A｜冻结新增部署，保留正在救人的旧节点
旁白：扩容端口被隔离，现有通道继续接受独立监测。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5Ya757uT5paw5aKe6YOo572y77yM5L-d55WZ5q2j5Zyo5pWR5Lq655qE5pen6IqC54K5,c02s03_a⟧
#### B｜让现有节点进入人工接管，再逐一撤下新模块
旁白：控制台转入人类值守，现场支援名单随之增加。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~6K6p546w5pyJ6IqC54K56L-b5YWl5Lq65bel5o6l566h77yM5YaN6YCQ5LiA5pKk5LiL5paw5qih5Z2X⟧
# ·

# SCENE｜大厦补给间
⟦BG|bg_c02s04|%E5%A4%A7%E5%8E%A6%E8%A1%A5%E7%BB%99%E9%97%B4⟧
⟦TIME|11%3A40⟧
⟦IF|c02s03_a⟧
旁白：扩容端口被隔离，现有通道继续接受独立监测。
⟦ELSE⟧
旁白：控制台转入人类值守，现场支援名单随之增加。
⟦/IF⟧
⟦IF|c02_fact⟧
⟦/IF⟧
旁白：补给间只剩两份没有署名的三明治。
旁白：托尼把其中一份推到桌子另一端。
托尼：“你可以批评方案，别顺便饿死。”
旁白：他自己的餐盒仍没打开。
旁白：地铁调度中心传来第一份人员失踪报告。
托尼：“我们先带什么去，检测设备还是备用坐标器？”
⟦MG|g_save_world_then_dinner_v1_c02_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜大厦补给间的当前决定
#### A｜带检测设备与离线地图，避免继续依赖可疑网络
旁白：离线仪表装车，现场测量将先于自动导航。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5bim5qOA5rWL6K6-5aSH5LiO56a757q_5Zyw5Zu-77yM6YG_5YWN57un57ut5L6d6LWW5Y-v55aR572R57uc,c02s04_a⟧
#### B｜带受控备用坐标器，同时要求独立人员监看
旁白：备用核心封入隔离盒，罗德被登记为外部监护人。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5bim5Y-X5o6n5aSH55So5Z2Q5qCH5Zmo77yM5ZCM5pe26KaB5rGC54us56uL5Lq65ZGY55uR55yL⟧
# ·
旁白：新的失踪回报里，出口编号与第一个异常节点相同。



# CHAPTER 3｜美国队长不会替你排队
⟦GOAL|疏散地铁乘客，找到回跳规律的现场证据|疏散地铁乘客，找到回跳规律的现场证据⟧
⟦DONE|say|给出一个疏散次序、无障碍安排或风险说明|表达判断与边界|旁白：对方把当前记录留在你看得见的位置，等你说明准备如何处理。⟧
⟦DONE|flag|c03_fact|核实本章事实|旁白：两份互不依赖的现场记录被并列保留，结论仍需要逐项核对。⟧

# SCENE｜地铁应急站厅
⟦BG|bg_c03s01|%E5%9C%B0%E9%93%81%E5%BA%94%E6%80%A5%E7%AB%99%E5%8E%85⟧
⟦TIME|12%3A20⟧
⟦IF|c02s04_a⟧
旁白：离线仪表装车，现场测量将先于自动导航。
⟦ELSE⟧
旁白：备用核心封入隔离盒，罗德被登记为外部监护人。
⟦/IF⟧
旁白：你们抵达地铁站时，史蒂夫已经站了二十分钟队。
史蒂夫：“有人说疏散按顺序。我觉得有道理。”
娜塔莎：“他拿到了最慢的那条队。”
旁白：有人从出口跑出去，又从对面入口冲了回来。
旁白：托尼没有接管扩音器，把它放在你身旁。
史蒂夫：“先安置行动不便的人，还是先腾出测量通道？”
# CHOICE｜地铁应急站厅的当前决定
#### A｜优先建立无障碍等候区，再安排分批测试
旁白：轮椅与伤员被移到稳定区域，测试区由志愿者协助清空。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5LyY5YWI5bu656uL5peg6Zqc56KN562J5YCZ5Yy677yM5YaN5a6J5o6S5YiG5om55rWL6K-V,c03s01_a⟧
#### B｜先划出短距离测量通道，同时为行动不便者配对协助
旁白：一条带安全员的测试线形成，无障碍协助队留在原地待命。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5YiS5Ye655-t6Led56a75rWL6YeP6YCa6YGT77yM5ZCM5pe25Li66KGM5Yqo5LiN5L6_6ICF6YWN5a-55Y2P5Yqp⟧
# ·

# SCENE｜地铁检修门内侧
⟦BG|bg_c03s02|%E5%9C%B0%E9%93%81%E6%A3%80%E4%BF%AE%E9%97%A8%E5%86%85%E4%BE%A7⟧
⟦TIME|12%3A35⟧
⟦IF|c03s01_a⟧
旁白：轮椅与伤员被移到稳定区域，测试区由志愿者协助清空。
⟦ELSE⟧
旁白：一条带安全员的测试线形成，无障碍协助队留在原地待命。
⟦/IF⟧
旁白：娜塔莎把一根普通绳索系在检修门把手上。
娜塔莎：“它的优点是不需要接受软件更新。”
托尼：“我宣布这段话不进入会议纪要。”
旁白：两枚标记器相隔一米，其中一枚显示已到达布鲁克林。
旁白：检修门一直开着，里面没有人消失。
娜塔莎：“你要比较标记器，还是比较出口记录？”
# CHOICE｜地铁检修门内侧的当前决定
#### A｜用无标记物对照，检查定位标签是否触发循环
旁白：普通绳索保持连续，带灯塔标签的信标却回跳了一次。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~55So5peg5qCH6K6w54mp5a-554Wn77yM5qOA5p-l5a6a5L2N5qCH562-5piv5ZCm6Kem5Y-R5b6q546v,c03s02_a⟧
#### B｜核对出口登记时间，检查循环是否随数据库更新
旁白：调度记录显示，循环从新增安全区标签生效后开始。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5qC45a-55Ye65Y-j55m76K6w5pe26Ze077yM5qOA5p-l5b6q546v5piv5ZCm6ZqP5pWw5o2u5bqT5pu05paw⟧
# ·

# SCENE｜站务控制室
⟦BG|bg_c03s03|%E7%AB%99%E5%8A%A1%E6%8E%A7%E5%88%B6%E5%AE%A4⟧
⟦TIME|13%3A00⟧
⟦IF|c03s02_a⟧
旁白：普通绳索保持连续，带灯塔标签的信标却回跳了一次。
⟦ELSE⟧
旁白：调度记录显示，循环从新增安全区标签生效后开始。
⟦/IF⟧
旁白：地图上，三个正式出口都被登记成灯塔安全点。
旁白：那扇未登记的检修门没有出现回跳。
托尼：“城市没坏。我们的‘安全’定义坏了。”
旁白：史蒂夫让志愿者把这一发现传给每个站台。
旁白：最后一批乘客仍需从狭窄通道离开。
史蒂夫：“怎样解释风险，才能让他们配合而不被吓散？”
⟦SET|c03_fact⟧
⟦MG|g_save_world_then_dinner_v1_c03_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜站务控制室的当前决定
#### A｜公开说明已知规律与未知部分，安排可复查的短段疏散
旁白：站务员先示范短段通行，再请每批乘客回报位置。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWs5byA6K-05piO5bey55-l6KeE5b6L5LiO5pyq55-l6YOo5YiG77yM5a6J5o6S5Y-v5aSN5p-l55qE55-t5q6155aP5pWj,c03s03_a⟧
#### B｜先示范安全路线，再逐组补充说明和陪同
旁白：第一组安全员完成往返，后续人员由两端值守确认。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI56S66IyD5a6J5YWo6Lev57q_77yM5YaN6YCQ57uE6KGl5YWF6K-05piO5ZKM6Zmq5ZCM⟧
# ·

# SCENE｜地铁出入口外平台
⟦BG|bg_c03s04|%E5%9C%B0%E9%93%81%E5%87%BA%E5%85%A5%E5%8F%A3%E5%A4%96%E5%B9%B3%E5%8F%B0⟧
⟦TIME|13%3A30⟧
⟦IF|c03s03_a⟧
旁白：站务员先示范短段通行，再请每批乘客回报位置。
⟦ELSE⟧
旁白：第一组安全员完成往返，后续人员由两端值守确认。
⟦/IF⟧
⟦IF|c03_fact⟧
⟦/IF⟧
旁白：最后一组乘客离开时，出租车仍悬在红绿灯旁。
旁白：托尼把乘客的氧气面罩收好，才重新开口。
托尼：“你的现场说明比我的产品发布会有效。”
娜塔莎：“因为她没有先介绍自己有多聪明。”
旁白：一只灯塔无人机沿着旧线缆向港区飞去。
娜塔莎：“跟无人机，还是带设备记录回去追源？”
⟦MG|g_save_world_then_dinner_v1_c03_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜地铁出入口外平台的当前决定
#### A｜跟踪无人机，保留现场路径与交接证据
旁白：娜塔莎给无人机附上可见追踪标记，港区路线被保留。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~6Lef6Liq5peg5Lq65py677yM5L-d55WZ546w5Zy66Lev5b6E5LiO5Lqk5o6l6K-B5o2u,c03s04_a⟧
#### B｜带回设备记录，以独立数据追查操作者
旁白：回传包被复制到离线介质，另一队负责监视港区。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5bim5Zue6K6-5aSH6K6w5b2V77yM5Lul54us56uL5pWw5o2u6L-95p-l5pON5L2c6ICF⟧
# ·
⟦CG|hl_02|史蒂夫与现场人员完成疏散，托尼把扩音器交回，第一人称视角⟧
旁白：港区无人机在两个从未相连的站点之间消失了一帧。



# CHAPTER 4｜你不能用资产负债表拯救纽约
⟦GOAL|核查灯塔的隐瞒条款，决定如何取得核心原件|核查灯塔的隐瞒条款，决定如何取得核心原件⟧
⟦DONE|say|明确需要核实哪项授权或如何保护证据|表达判断与边界|旁白：对方把当前记录留在你看得见的位置，等你说明准备如何处理。⟧
⟦DONE|flag|c04_fact|核实本章事实|旁白：两份互不依赖的现场记录被并列保留，结论仍需要逐项核对。⟧

# SCENE｜港区联合资料站
⟦BG|bg_c04s01|%E6%B8%AF%E5%8C%BA%E8%81%94%E5%90%88%E8%B5%84%E6%96%99%E7%AB%99⟧
⟦TIME|15%3A00⟧
⟦IF|c03s04_a⟧
旁白：娜塔莎给无人机附上可见追踪标记，港区路线被保留。
⟦ELSE⟧
旁白：回传包被复制到离线介质，另一队负责监视港区。
⟦/IF⟧
旁白：港区资料站接收了你们带回的记录。
弗瑞：“今天的城市地图比昨天更有想象力。”
托尼：“我猜你不是在夸城市规划。”
旁白：采购记录上的安全区签章，比实际测试早了两天。
旁白：娜塔莎把证据复制交给两位不同的保管人。
弗瑞：“先核对授权链，还是先找实际签发者？”
# CHOICE｜港区联合资料站的当前决定
#### A｜核查签名与测试时间，确认哪项批准被冒用
旁白：授权链露出一份被挪用的旧签章，伪造范围被圈定。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5qC45p-l562-5ZCN5LiO5rWL6K-V5pe26Ze077yM56Gu6K6k5ZOq6aG55om55YeG6KKr5YaS55So,c04s01_a⟧
#### B｜追查签发人与设备交接，确认谁拥有最终部署权
旁白：设备流转表指向维尔的独立部署组，执行责任不再含混。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~6L-95p-l562-5Y-R5Lq65LiO6K6-5aSH5Lqk5o6l77yM56Gu6K6k6LCB5oul5pyJ5pyA57uI6YOo572y5p2D⟧
# ·

# SCENE｜港区卸货棚
⟦BG|bg_c04s02|%E6%B8%AF%E5%8C%BA%E5%8D%B8%E8%B4%A7%E6%A3%9A⟧
⟦TIME|15%3A35⟧
⟦IF|c04s01_a⟧
旁白：授权链露出一份被挪用的旧签章，伪造范围被圈定。
⟦ELSE⟧
旁白：设备流转表指向维尔的独立部署组，执行责任不再含混。
⟦/IF⟧
旁白：卸货棚里只留下五个空箱。
旁白：托尼的工具还没接上，箱角就闪出同样的蓝光。
娜塔莎：“箱子比你的设备更急着开口。”
旁白：箱内原有的三枚主锚只剩运输痕迹。
旁白：一张晚宴邀请函夹在清关副本里。
托尼：“先确认主锚去向，还是确认晚宴展示的原件？”
# CHOICE｜港区卸货棚的当前决定
#### A｜从运输痕迹追踪三枚主锚的分流地点
旁白：三条运输线被锁定，设备并未全部送进晚宴场地。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5LuO6L-Q6L6T55eV6L-56L-96Liq5LiJ5p6a5Li76ZSa55qE5YiG5rWB5Zyw54K5,c04s02_a⟧
#### B｜从展示清单确认原始审计核心的交接窗口
旁白：晚宴将展出唯一未联网的审计原件，取证时间被限定。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5LuO5bGV56S65riF5Y2V56Gu6K6k5Y6f5aeL5a6h6K6h5qC45b-D55qE5Lqk5o6l56qX5Y-j⟧
# ·

# SCENE｜临时取证台
⟦BG|bg_c04s03|%E4%B8%B4%E6%97%B6%E5%8F%96%E8%AF%81%E5%8F%B0⟧
⟦TIME|16%3A00⟧
⟦IF|c04s02_a⟧
旁白：三条运输线被锁定，设备并未全部送进晚宴场地。
⟦ELSE⟧
旁白：晚宴将展出唯一未联网的审计原件，取证时间被限定。
⟦/IF⟧
旁白：离线条款里，安全目的地可由单一部署人全局重写。
旁白：所有节点都将服从新的“归巢中心”。
弗瑞：“不是传送门。是一张会收紧的网。”
旁白：托尼摘下眼镜，重新读了一遍自己的预算签名。
旁白：晚宴上可能出现能证明篡改过程的原件。
托尼：“公开申请审计，还是让证据先安静地离开？”
⟦SET|c04_fact⟧
⟦MG|g_save_world_then_dinner_v1_c04_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜临时取证台的当前决定
#### A｜公开发起独立审计，依法保全设备
旁白：正式审计请求被递交，维尔提前获知有人质疑项目。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWs5byA5Y-R6LW354us56uL5a6h6K6h77yM5L6d5rOV5L-d5YWo6K6-5aSH,c04s03_a⟧
#### B｜先保全离线副本，再申请外部见证
旁白：副本被送往双重保管，公开审计暂缓至取得原件后。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5L-d5YWo56a757q_5Ymv5pys77yM5YaN55Sz6K-35aSW6YOo6KeB6K-B⟧
# ·

# SCENE｜港区车库
⟦BG|bg_c04s04|%E6%B8%AF%E5%8C%BA%E8%BD%A6%E5%BA%93⟧
⟦TIME|16%3A30⟧
⟦IF|c04s03_a⟧
旁白：正式审计请求被递交，维尔提前获知有人质疑项目。
⟦ELSE⟧
旁白：副本被送往双重保管，公开审计暂缓至取得原件后。
⟦/IF⟧
⟦IF|c04_fact⟧
⟦/IF⟧
旁白：佩珀带来一份晚宴行动责任表。
佩珀：“我不接受‘随便看看’作为行动名称。”
托尼：“浪漫的说法被全面打压了。”
旁白：娜塔莎把你的独立通讯权限单独测试了一遍。
旁白：正式审计会从接待办公室开始，隐蔽取证要走展品交接处。
佩珀：“这次你准备让谁知道，我们为什么来？”
⟦MG|g_save_world_then_dinner_v1_c04_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜港区车库的当前决定
#### A｜以正式审计身份入场，公开质询项目
旁白：审计组被列入来宾名单，接待办公室必须保存现场记录。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5Lul5q2j5byP5a6h6K6h6Lqr5Lu95YWl5Zy677yM5YWs5byA6LSo6K-i6aG555uu,c04s04_a⟧
#### B｜以普通来宾掩护取证，先保护原件与证人
旁白：交接区的备用通道被标记，潜入组不得擅自删改任何记录。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5Lul5pmu6YCa5p2l5a6-5o6p5oqk5Y-W6K-B77yM5YWI5L-d5oqk5Y6f5Lu25LiO6K-B5Lq6⟧
# ·
旁白：晚宴展示清单上，原件的封条号码刚被人改过。



# CHAPTER 5｜今晚的着装要求是别毁灭世界
⟦GOAL|取回审计原件，辨认洛基的角色|取回审计原件，辨认洛基的角色⟧
⟦DONE|say|提出取得原件且不伤及来宾的做法|表达判断与边界|旁白：对方把当前记录留在你看得见的位置，等你说明准备如何处理。⟧
⟦DONE|flag|c05_fact|核实本章事实|旁白：两份互不依赖的现场记录被并列保留，结论仍需要逐项核对。⟧
⟦IF|c04s04_a⟧

# SCENE｜晚宴接待办公室
⟦BG|bg_c05s01|%E6%99%9A%E5%AE%B4%E6%8E%A5%E5%BE%85%E5%8A%9E%E5%85%AC%E5%AE%A4⟧
⟦TIME|19%3A00⟧
⟦IF|c04s04_a⟧
旁白：审计组被列入来宾名单，接待办公室必须保存现场记录。
⟦ELSE⟧
旁白：交接区的备用通道被标记，潜入组不得擅自删改任何记录。
⟦/IF⟧
旁白：晚宴接待办公室为正式审计组开了灯。
佩珀：“质询记录由我和场地方共同保管。”
旁白：托尼把备用证件递到桌面，没有替你决定怎么佩戴。
托尼：“我负责不说错话。理论上。”
旁白：审计原件被移到展品交接区，临时增加了守卫。
佩珀：“你要先固定交接记录，还是先见负责保管的人？”
⟦ELSE⟧

# SCENE｜晚宴展品后侧交接间
⟦BG|bg_c05s01_alt|%E6%99%9A%E5%AE%B4%E5%B1%95%E5%93%81%E5%90%8E%E4%BE%A7%E4%BA%A4%E6%8E%A5%E9%97%B4⟧
⟦TIME|19%3A00⟧
⟦IF|c04s04_a⟧
旁白：审计组被列入来宾名单，接待办公室必须保存现场记录。
⟦ELSE⟧
旁白：交接区的备用通道被标记，潜入组不得擅自删改任何记录。
⟦/IF⟧
旁白：晚宴后侧交接间为普通来宾保留了一条取证通路。
旁白：娜塔莎把封条与时间一并交给第三方保管员核对。
托尼：“今晚最贵的东西，大概是这张收货单。”
旁白：原件仍在现场，没有人得到删改记录的权限。
旁白：交接门外传来舞曲，前厅的来宾没有察觉异常。
娜塔莎：“先锁定交接，还是先保护愿意作证的人？”
⟦/IF⟧
# CHOICE｜晚宴接待办公室的当前决定
#### A｜先固定原件交接与封条记录
旁白：场地方签署保全单，原件不能再被悄悄换走。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI5Zu65a6a5Y6f5Lu25Lqk5o6l5LiO5bCB5p2h6K6w5b2V,c05s01_a⟧
#### B｜先接触保管员，确认他是否受到胁迫
旁白：保管员获得独立联络渠道，交接时将有第三方在场。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5o6l6Kem5L-d566h5ZGY77yM56Gu6K6k5LuW5piv5ZCm5Y-X5Yiw6IOB6L-r⟧
# ·

# SCENE｜宴会厅舞池边
⟦BG|bg_c05s02|%E5%AE%B4%E4%BC%9A%E5%8E%85%E8%88%9E%E6%B1%A0%E8%BE%B9⟧
⟦TIME|19%3A25⟧
⟦IF|c05s01_a⟧
旁白：场地方签署保全单，原件不能再被悄悄换走。
⟦ELSE⟧
旁白：保管员获得独立联络渠道，交接时将有第三方在场。
⟦/IF⟧
旁白：索尔认真地端着两个迷你汉堡。
索尔：“中庭的宴会，为何把晚餐缩小了？”
娜塔莎：“为了给阴谋留下空间。”
旁白：交接门旁有一块无反射区域，只在舞池这一侧看得见。
旁白：托尼停在半步之外，把手掌摊开。
托尼：“借一支舞，还是我们站着把它研究明白？”
# CHOICE｜宴会厅舞池边的当前决定
#### A｜愿意与托尼跳舞，以双方舒适距离观察交接区
旁白：一段缓慢的舞步形成观察角度，肢体距离以你的反馈为准。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5oS_5oSP5LiO5omY5bC86Lez6Iie77yM5Lul5Y-M5pa56IiS6YCC6Led56a76KeC5a-f5Lqk5o6l5Yy6,c05s02_a⟧
#### B｜不跳舞，改从舞池边与娜塔莎配合观察
旁白：娜塔莎转移守卫视线，侧面的玻璃同样显出无反射区域。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5LiN6Lez6Iie77yM5pS55LuO6Iie5rGg6L655LiO5aic5aGU6I6O6YWN5ZCI6KeC5a-f⟧
# ·
⟦IF|c05s02_a⟧
⟦CG|hl_03|托尼与女主经许可完成一小段舞步，交接门在背景，女主只画过肩⟧
⟦/IF⟧

# SCENE｜展品交接区
⟦BG|bg_c05s03|%E5%B1%95%E5%93%81%E4%BA%A4%E6%8E%A5%E5%8C%BA⟧
⟦TIME|19%3A45⟧
⟦IF|c05s02_a⟧
旁白：一段缓慢的舞步形成观察角度，肢体距离以你的反馈为准。
⟦ELSE⟧
旁白：娜塔莎转移守卫视线，侧面的玻璃同样显出无反射区域。
⟦/IF⟧
旁白：洛基从空无一人的玻璃后显了形。
洛基：“人类居然先发明了保密协议，再理解空间。”
托尼：“你们神界没有法务，真令人羡慕。”
旁白：审计盒记录着洛基出售坐标片的交接时间。
旁白：归巢命令却在他离场后，由维尔的权限写入。
娜塔莎：“你要留住人，还是先确保盒子是真原件？”
⟦SET|c05_fact⟧
⟦MG|g_save_world_then_dinner_v1_c05_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜展品交接区的当前决定
#### A｜先核验原件与时间戳，要求洛基留下可复查说明
旁白：原件通过离线核验，洛基的说法被单独记录为待证证词。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI5qC46aqM5Y6f5Lu25LiO5pe26Ze05oiz77yM6KaB5rGC5rSb5Z-655WZ5LiL5Y-v5aSN5p-l6K-05piO,c05s03_a⟧
#### B｜先限制洛基接触设备，再由场地方见证核验
旁白：坐标片被隔离，原件在多方见证下打开，证词仍未被当成结论。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI6ZmQ5Yi25rSb5Z-65o6l6Kem6K6-5aSH77yM5YaN55Sx5Zy65Zyw5pa56KeB6K-B5qC46aqM⟧
# ·

# SCENE｜宴会厅外露台
⟦BG|bg_c05s04|%E5%AE%B4%E4%BC%9A%E5%8E%85%E5%A4%96%E9%9C%B2%E5%8F%B0⟧
⟦TIME|20%3A10⟧
⟦IF|c05s03_a⟧
旁白：原件通过离线核验，洛基的说法被单独记录为待证证词。
⟦ELSE⟧
旁白：坐标片被隔离，原件在多方见证下打开，证词仍未被当成结论。
⟦/IF⟧
⟦IF|c05_fact⟧
⟦/IF⟧
旁白：洛基留在能被看见的位置，出口由娜塔莎值守。
旁白：托尼把一只战甲手套收进礼服口袋。
托尼：“你今晚做得最危险的事，是让我少说话。”
旁白：露台下的车辆同时朝同一个方向偏了一米。
旁白：原件显示，归巢中心将在两天后完成对全球节点的接管。
托尼：“把真相先交给公众，还是先让现有节点有退路？”
⟦MG|g_save_world_then_dinner_v1_c05_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜宴会厅外露台的当前决定
#### A｜先向公众公开已证实风险，同时启动受监控的关停
旁白：公众收到可核实的风险说明，维尔转向公开反驳。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI5ZCR5YWs5LyX5YWs5byA5bey6K-B5a6e6aOO6Zmp77yM5ZCM5pe25ZCv5Yqo5Y-X55uR5o6n55qE5YWz5YGc,c05s04_a⟧
#### B｜先建立关停退路，再分阶段向公众说明风险
旁白：现有救援通道得到交接时限，信息公开的责任人被登记。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5bu656uL5YWz5YGc6YCA6Lev77yM5YaN5YiG6Zi25q615ZCR5YWs5LyX6K-05piO6aOO6Zmp⟧
# ·
旁白：三枚主锚的倒计时，第一次出现在同一份报告里。



# CHAPTER 6｜世界还没完，晚餐已经糊了
⟦GOAL|建立可执行的救援替代方案，决定私人关系的节奏|建立可执行的救援替代方案，决定私人关系的节奏⟧
⟦DONE|say|说明一个可行替代步骤，或明确工作与私人相处的边界|表达判断与边界|旁白：对方把当前记录留在你看得见的位置，等你说明准备如何处理。⟧
⟦DONE|flag|c06_fact|核实本章事实|旁白：两份互不依赖的现场记录被并列保留，结论仍需要逐项核对。⟧

# SCENE｜大厦应急实验室
⟦BG|bg_c06s01|%E5%A4%A7%E5%8E%A6%E5%BA%94%E6%80%A5%E5%AE%9E%E9%AA%8C%E5%AE%A4⟧
⟦TIME|21%3A30⟧
⟦IF|c05s04_a⟧
旁白：公众收到可核实的风险说明，维尔转向公开反驳。
⟦ELSE⟧
旁白：现有救援通道得到交接时限，信息公开的责任人被登记。
⟦/IF⟧
旁白：晚宴后，布鲁斯把三个微型模型摆成三角形。
布鲁斯：“这是缩小版。它暂时只会毁掉桌子。”
托尼：“桌子不是我的设计，随便。”
旁白：简单断电只能让异常沉默几秒，随后又被其他节点拉回。
旁白：模型旁留着一条未联网的机械旁路。
布鲁斯：“先验证旁路，还是先测清重新拉回的条件？”
# CHOICE｜大厦应急实验室的当前决定
#### A｜先验证机械旁路，证明救援不必依赖灯塔
旁白：模拟货物通过旁路抵达，替代运输恢复了最小可用范围。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI6aqM6K-B5py65qKw5peB6Lev77yM6K-B5piO5pWR5o-05LiN5b-F5L6d6LWW54Gv5aGU,c06s01_a⟧
#### B｜先测重连条件，再为旁路设置隔离范围
旁白：三个重连条件被逐项排除，机械旁路的隔离边界得到记录。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5rWL6YeN6L-e5p2h5Lu277yM5YaN5Li65peB6Lev6K6-572u6ZqU56a76IyD5Zu0⟧
# ·

# SCENE｜大厦共享厨房
⟦BG|bg_c06s02|%E5%A4%A7%E5%8E%A6%E5%85%B1%E4%BA%AB%E5%8E%A8%E6%88%BF⟧
⟦TIME|22%3A10⟧
⟦IF|c06s01_a⟧
旁白：模拟货物通过旁路抵达，替代运输恢复了最小可用范围。
⟦ELSE⟧
旁白：三个重连条件被逐项排除，机械旁路的隔离边界得到记录。
⟦/IF⟧
旁白：测试暂停的十分钟里，托尼坚持接管了厨房。
旁白：锅里传出一声令人不安的轻响。
托尼：“它只是对热力学有不同意见。”
旁白：他把关火旋钮让开，递来没有署名的盘子。
旁白：星期五默默打开了外卖界面。
托尼：“你来指挥晚餐，还是批准一次预算外采购？”
# CHOICE｜大厦共享厨房的当前决定
#### A｜一起处理还能挽救的食物，并分担厨房工作
旁白：未烧焦的部分被重新装盘，托尼留下清理锅具。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5LiA6LW35aSE55CG6L-Y6IO95oy95pWR55qE6aOf54mp77yM5bm25YiG5ouF5Y6o5oi_5bel5L2c,c06s02_a⟧
#### B｜接受外卖或其他食物，让托尼负责善后
旁白：厨房的采购界面更新，托尼自己处理了冒烟的锅。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5o6l5Y-X5aSW5Y2W5oiW5YW25LuW6aOf54mp77yM6K6p5omY5bC86LSf6LSj5ZaE5ZCO⟧
# ·

# SCENE｜厨房餐桌
⟦BG|bg_c06s03|%E5%8E%A8%E6%88%BF%E9%A4%90%E6%A1%8C⟧
⟦TIME|22%3A30⟧
⟦IF|c06s02_a⟧
旁白：未烧焦的部分被重新装盘，托尼留下清理锅具。
⟦ELSE⟧
旁白：厨房的采购界面更新，托尼自己处理了冒烟的锅。
⟦/IF⟧
旁白：饭端上桌后，托尼把作战投影彻底关掉了。
旁白：三分钟前停用的模型，却被远端信号重新唤醒。
星期五：“离线模型确认。重连来自标记，不是电源。”
旁白：托尼把模型推回隔离罩，没有把警报声开到最大。
托尼：“我们有十分钟。你想听我的解释，还是先安静吃饭？”
⟦SET|c06_fact⟧
⟦MG|g_save_world_then_dinner_v1_c06_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜厨房餐桌的当前决定
#### A｜先简短核对新发现，再约定休息时间
旁白：模型重连条件被写进交接单，餐桌留下不被工作占用的一段时间。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI566A55-t5qC45a-55paw5Y-R546w77yM5YaN57qm5a6a5LyR5oGv5pe26Ze0,c06s03_a⟧
#### B｜先休息，由值班人员监看模型，稍后再核对
旁白：监看任务交给布鲁斯，托尼没有继续用设备吸引你的注意。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5LyR5oGv77yM55Sx5YC854-t5Lq65ZGY55uR55yL5qih5Z6L77yM56iN5ZCO5YaN5qC45a-5⟧
# ·

# SCENE｜大厦玻璃走廊
⟦BG|bg_c06s04|%E5%A4%A7%E5%8E%A6%E7%8E%BB%E7%92%83%E8%B5%B0%E5%BB%8A⟧
⟦TIME|23%3A00⟧
⟦IF|c06s03_a⟧
旁白：模型重连条件被写进交接单，餐桌留下不被工作占用的一段时间。
⟦ELSE⟧
旁白：监看任务交给布鲁斯，托尼没有继续用设备吸引你的注意。
⟦/IF⟧
⟦IF|c06_fact⟧
⟦/IF⟧
⟦IF|romance_closed⟧
旁白：玻璃外的纽约终于安静了一会儿。
旁白：托尼把未写日期的餐厅卡留在自己手里。
托尼：“我想多认识你一点。工作之外也算。”
旁白：他没有把卡递进你的私人空间。
旁白：合作安排与私人回答分开放着。
托尼：“你希望我们保持怎样的距离？”
⟦ELSE⟧
旁白：玻璃外的纽约终于安静了一会儿。
旁白：托尼拿出一张没写时间的订位卡。
托尼：“今天这顿不算。我想认真约你。”
旁白：他把卡停在两人之间，没有塞进你的口袋。
托尼：“你可以慢慢想，也可以让我停止这个提议。”
旁白：电梯停在远处，门还没有打开。
⟦/IF⟧
⟦MG|g_save_world_then_dinner_v1_c06_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜大厦玻璃走廊的当前决定
#### A｜愿意在任务之外继续了解托尼，但自行决定时间与节奏
旁白：空白订位卡留在桌面，私人相处不再被默认写入工作安排。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5oS_5oSP5Zyo5Lu75Yqh5LmL5aSW57un57ut5LqG6Kej5omY5bC877yM5L2G6Ieq6KGM5Yaz5a6a5pe26Ze05LiO6IqC5aWP,c06s04_a⟧
#### B｜暂缓进一步亲密，希望继续了解且由自己决定节奏
旁白：私人关系停在已确认的程度，工作权限保持独立。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5pqC57yT6L-b5LiA5q2l5Lqy5a-G77yM5biM5pyb57un57ut5LqG6Kej5LiU55Sx6Ieq5bex5Yaz5a6a6IqC5aWP⟧
#### C｜明确只做朋友或停止恋爱追求
旁白：托尼收住追求，不以工作、装备或失望要求你改口。
⟦SET|romance_closed⟧
⟦OPT|C|set:authored~save-world-then-dinner-v1,intent~5piO56Gu5Y-q5YGa5pyL5Y-L5oiW5YGc5q2i5oGL54ix6L-95rGC⟧
# ·
旁白：走廊门禁留下一行没有单独授权的位置记录。



# CHAPTER 7｜定位不是浪漫
⟦GOAL|面对未经授权的追踪，要求具体修复|面对未经授权的追踪，要求具体修复⟧
⟦DONE|say|说明需要删除、披露或限制哪类个人数据|表达判断与边界|旁白：对方把当前记录留在你看得见的位置，等你说明准备如何处理。⟧
⟦DONE|flag|c07_fact|核实本章事实|旁白：两份互不依赖的现场记录被并列保留，结论仍需要逐项核对。⟧

# SCENE｜大厦早餐台
⟦BG|bg_c07s01|%E5%A4%A7%E5%8E%A6%E6%97%A9%E9%A4%90%E5%8F%B0⟧
⟦TIME|07%3A30⟧
⟦IF|c06s04_a⟧
旁白：空白订位卡留在桌面，私人相处不再被默认写入工作安排。
⟦ELSE⟧
旁白：订位卡被托尼收回，之后的私人邀请以朋友身份重写。
⟦/IF⟧
旁白：第二天早上，你的通行徽章被退回权限台。
佩珀：“它在没有单独同意时记录了位置。”
旁白：托尼放下杯子，笑话没有接上来。
托尼：“是我的默认设置。不是你的错。”
旁白：位置记录在昨晚形成，删除与留证不能同时自动完成。
佩珀：“你希望这份记录先怎样处理？”
# CHOICE｜大厦早餐台的当前决定
#### A｜要求删除非必要定位数据，同时保留独立违规审计
旁白：原始位置内容被隔离清除，违规发生的证据由独立审计保留。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~6KaB5rGC5Yig6Zmk6Z2e5b-F6KaB5a6a5L2N5pWw5o2u77yM5ZCM5pe25L-d55WZ54us56uL6L-d6KeE5a6h6K6h,c07s01_a⟧
#### B｜要求自己先取得完整副本，再决定删除与用途
旁白：密封副本交给你控制，所有继续采集的权限先行关闭。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~6KaB5rGC6Ieq5bex5YWI5Y-W5b6X5a6M5pW05Ymv5pys77yM5YaN5Yaz5a6a5Yig6Zmk5LiO55So6YCU⟧
# ·

# SCENE｜权限审计室
⟦BG|bg_c07s02|%E6%9D%83%E9%99%90%E5%AE%A1%E8%AE%A1%E5%AE%A4⟧
⟦TIME|08%3A00⟧
⟦IF|c07s01_a⟧
旁白：原始位置内容被隔离清除，违规发生的证据由独立审计保留。
⟦ELSE⟧
旁白：密封副本交给你控制，所有继续采集的权限先行关闭。
⟦/IF⟧
旁白：审计室的机器没有连接托尼的个人账户。
娜塔莎：“我们需要一条能复查的边界。”
旁白：托尼把自己的管理员钥匙放下。
托尼：“安全不是替你决定。我需要改。”
旁白：新的权限方案可以按任务启用，也能彻底不用。
娜塔莎：“你想保留哪些选择权？”
# CHOICE｜权限审计室的当前决定
#### A｜只保留每次任务单独同意的短时定位，并允许随时撤回
旁白：新徽章默认不定位，任务授权每次独立签发并自动过期。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5Y-q5L-d55WZ5q-P5qyh5Lu75Yqh5Y2V54us5ZCM5oSP55qE55-t5pe25a6a5L2N77yM5bm25YWB6K646ZqP5pe25pKk5Zue,c07s02_a⟧
#### B｜拒绝个人定位，使用自持信标与人工联络替代
旁白：徽章的定位模块被物理移除，替代联络由你自主开启。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5ouS57ud5Liq5Lq65a6a5L2N77yM5L2_55So6Ieq5oyB5L-h5qCH5LiO5Lq65bel6IGU57uc5pu_5Luj⟧
# ·
⟦CG|hl_04|托尼交出管理员钥匙，独立审计台与新权限记录清晰可见⟧

# SCENE｜战甲维护架
⟦BG|bg_c07s03|%E6%88%98%E7%94%B2%E7%BB%B4%E6%8A%A4%E6%9E%B6⟧
⟦TIME|08%3A40⟧
⟦IF|c07s02_a⟧
旁白：新徽章默认不定位，任务授权每次独立签发并自动过期。
⟦ELSE⟧
旁白：徽章的定位模块被物理移除，替代联络由你自主开启。
⟦/IF⟧
旁白：维护架上的版本记录连续，没有维尔的入侵痕迹。
旁白：追踪功能来自托尼自己批准的旧救援模板。
罗德：“别把它叫成敌人的阴谋。这样比较容易改。”
托尼：“我知道。也不能靠道歉结束。”
旁白：他把同类徽章的暂停指令送给佩珀复核。
罗德：“先改你的权限，还是连同所有人的一起审？”
⟦SET|c07_fact⟧
⟦MG|g_save_world_then_dinner_v1_c07_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜战甲维护架的当前决定
#### A｜扩大为所有受影响人员的审计，并分批替换徽章
旁白：整批徽章被列入公开审计，替换按实际风险分批执行。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5omp5aSn5Li65omA5pyJ5Y-X5b2x5ZON5Lq65ZGY55qE5a6h6K6h77yM5bm25YiG5om55pu_5o2i5b6956ug,c07s03_a⟧
#### B｜先落实自己与现场人员的修复，再要求外部团队检查全批
旁白：现场徽章先完成整改，其余交由独立团队开展全量复核。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI6JC95a6e6Ieq5bex5LiO546w5Zy65Lq65ZGY55qE5L-u5aSN77yM5YaN6KaB5rGC5aSW6YOo5Zui6Zif5qOA5p-l5YWo5om5⟧
# ·

# SCENE｜维护架外休息区
⟦BG|bg_c07s04|%E7%BB%B4%E6%8A%A4%E6%9E%B6%E5%A4%96%E4%BC%91%E6%81%AF%E5%8C%BA⟧
⟦TIME|09%3A10⟧
⟦IF|c07s03_a⟧
旁白：整批徽章被列入公开审计，替换按实际风险分批执行。
⟦ELSE⟧
旁白：现场徽章先完成整改，其余交由独立团队开展全量复核。
⟦/IF⟧
⟦IF|c07_fact⟧
⟦/IF⟧
旁白：休息区里没有花，也没有昂贵的替代品。
旁白：托尼让出靠门的位置，把确认单留在空椅上。
托尼：“你不需要现在原谅我。”
旁白：他停了一下，仍没有转移话题。
旁白：圣殿传来的空间异常读数出现在公共值班屏。
托尼：“下一段工作，你愿意怎样和我合作？”
⟦MG|g_save_world_then_dinner_v1_c07_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜维护架外休息区的当前决定
#### A｜继续合作，但要求独立监督与可撤回权限
旁白：娜塔莎被登记为第三方监督人，后续私人邀请不会替代整改。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~57un57ut5ZCI5L2c77yM5L2G6KaB5rGC54us56uL55uR552j5LiO5Y-v5pKk5Zue5p2D6ZmQ,c07s04_a⟧
#### B｜暂时减少与托尼直接接触，由佩珀或娜塔莎协调任务
旁白：任务接口改由第三方管理，托尼负责技术支持而不索取私人回复。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5pqC5pe25YeP5bCR5LiO5omY5bC855u05o6l5o6l6Kem77yM55Sx5L2p54-A5oiW5aic5aGU6I6O5Y2P6LCD5Lu75Yqh⟧
# ·
旁白：圣殿的门后，火花又回到了原来的弧线上。



# CHAPTER 8｜法师拒绝给科学家开票
⟦GOAL|识破维尔的归巢逻辑，决定是否接受洛基受监督协助|识破维尔的归巢逻辑，决定是否接受洛基受监督协助⟧
⟦DONE|say|提出验证证词的办法，或明确合作的监督条件|表达判断与边界|旁白：对方把当前记录留在你看得见的位置，等你说明准备如何处理。⟧
⟦DONE|flag|c08_fact|核实本章事实|旁白：两份互不依赖的现场记录被并列保留，结论仍需要逐项核对。⟧

# SCENE｜纽约圣殿大厅
⟦BG|bg_c08s01|%E7%BA%BD%E7%BA%A6%E5%9C%A3%E6%AE%BF%E5%A4%A7%E5%8E%85⟧
⟦TIME|10%3A00⟧
⟦IF|c07s04_a⟧
旁白：娜塔莎被登记为第三方监督人，后续私人邀请不会替代整改。
⟦ELSE⟧
旁白：任务接口改由第三方管理，托尼负责技术支持而不索取私人回复。
⟦/IF⟧
旁白：圣殿的门准时开了，里面的传送门却没有开。
斯特兰奇：“你带了三件会响的东西进来。”
托尼：“其中一件是我的心脏。请客气点。”
旁白：门后的火花落下去，又回到同一条弧线上。
旁白：地理出口和魔法出口都被同一种坐标标记锁住。
斯特兰奇：“先比较规则，还是先确认哪些门仍然自由？”
# CHOICE｜纽约圣殿大厅的当前决定
#### A｜让科学测量与法术测量互相对照，寻找共同限制
旁白：两套方法都指向目的地标记，任何一方都不能单独改写出口。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~6K6p56eR5a2m5rWL6YeP5LiO5rOV5pyv5rWL6YeP5LqS55u45a-554Wn77yM5a-75om-5YWx5ZCM6ZmQ5Yi2,c08s01_a⟧
#### B｜先确认未登记出口，建立可撤离的安全边界
旁白：圣殿保留一条本地未标记撤离线，外部传送继续暂停。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI56Gu6K6k5pyq55m76K6w5Ye65Y-j77yM5bu656uL5Y-v5pKk56a755qE5a6J5YWo6L6555WM⟧
# ·

# SCENE｜圣殿镜面前厅
⟦BG|bg_c08s02|%E5%9C%A3%E6%AE%BF%E9%95%9C%E9%9D%A2%E5%89%8D%E5%8E%85⟧
⟦TIME|10%3A40⟧
⟦IF|c08s01_a⟧
旁白：两套方法都指向目的地标记，任何一方都不能单独改写出口。
⟦ELSE⟧
旁白：圣殿保留一条本地未标记撤离线，外部传送继续暂停。
⟦/IF⟧
旁白：洛基没有得到接触设备的权限。
洛基：“至少给客人一把更体面的椅子。”
娜塔莎：“它已经没有轮子了。”
旁白：他承认卖出了稳定坐标，却否认写入吸附命令。
旁白：镜面映出三处主锚位置，与货运记录各有一项吻合。
娜塔莎：“要他解释差异，还是先用已知坐标做对照？”
# CHOICE｜圣殿镜面前厅的当前决定
#### A｜要求洛基解释不一致处，再逐一查证证词
旁白：证词被拆成三项可验证事实，无法证明的部分保持空白。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~6KaB5rGC5rSb5Z-66Kej6YeK5LiN5LiA6Ie05aSE77yM5YaN6YCQ5LiA5p-l6K-B6K-B6K-N,c08s02_a⟧
#### B｜先验证已有资料，不因洛基的魅力或信誉直接采信
旁白：独立记录确认两处坐标，第三处仍需现场测量。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI6aqM6K-B5bey5pyJ6LWE5paZ77yM5LiN5Zug5rSb5Z-655qE6a2F5Yqb5oiW5L-h6KqJ55u05o6l6YeH5L-h⟧
# ·

# SCENE｜圣殿隔离环
⟦BG|bg_c08s03|%E5%9C%A3%E6%AE%BF%E9%9A%94%E7%A6%BB%E7%8E%AF⟧
⟦TIME|11%3A20⟧
⟦IF|c08s02_a⟧
旁白：证词被拆成三项可验证事实，无法证明的部分保持空白。
⟦ELSE⟧
旁白：独立记录确认两处坐标，第三处仍需现场测量。
⟦/IF⟧
旁白：三枚主锚同时锁定时，模型向中心折叠了一寸。
旁白：那不是撤离，而是把更多地方变成同一处目的地。
斯特兰奇：“门不会带所有人回家。家会被拖进门里。”
旁白：托尼没有把模型叫成可以炸掉的盒子。
旁白：关掉一处主锚，另外两处就会抢占它的负载。
洛基：“现在，终于轮到你们问代价了。”
⟦SET|c08_fact⟧
⟦MG|g_save_world_then_dinner_v1_c08_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜圣殿隔离环的当前决定
#### A｜先核实三锚负载与撤离窗口，不接受口头保证
旁白：负载转移被逐项记录，后续行动必须保留分阶段退载。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI5qC45a6e5LiJ6ZSa6LSf6L295LiO5pKk56a756qX5Y-j77yM5LiN5o6l5Y-X5Y-j5aS05L-d6K-B,c08s03_a⟧
#### B｜先核实可逆条件，避免一次动作锁死整座城市
旁白：一个可逆的短时窗口得到确认，模型之外的风险仍待现场复核。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5qC45a6e5Y-v6YCG5p2h5Lu277yM6YG_5YWN5LiA5qyh5Yqo5L2c6ZSB5q275pW05bqn5Z-O5biC⟧
# ·

# SCENE｜圣殿书库外廊
⟦BG|bg_c08s04|%E5%9C%A3%E6%AE%BF%E4%B9%A6%E5%BA%93%E5%A4%96%E5%BB%8A⟧
⟦TIME|11%3A50⟧
⟦IF|c08s03_a⟧
旁白：负载转移被逐项记录，后续行动必须保留分阶段退载。
⟦ELSE⟧
旁白：一个可逆的短时窗口得到确认，模型之外的风险仍待现场复核。
⟦/IF⟧
⟦IF|c08_fact⟧
⟦/IF⟧
旁白：洛基把坐标片放下，终于没有附带一句赞美。
洛基：“我能修正其中一段边界。”
娜塔莎：“也可能修正成你喜欢的形状。”
旁白：托尼把接管权限和收益条款都留给你核对。
旁白：没有洛基，斯特兰奇也能用更慢的测量补足这一段。
娜塔莎：“让他在监督下工作，还是采用独立替代？”
⟦MG|g_save_world_then_dinner_v1_c08_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜圣殿书库外廊的当前决定
#### A｜接受洛基有限技术协助，设备隔离且成果逐步复核
旁白：洛基被纳入受监督的测量组，不能独立接触任何主锚。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5o6l5Y-X5rSb5Z-65pyJ6ZmQ5oqA5pyv5Y2P5Yqp77yM6K6-5aSH6ZqU56a75LiU5oiQ5p6c6YCQ5q2l5aSN5qC4,c08s04_a⟧
#### B｜不让洛基参与设备操作，由斯特兰奇完成独立测量
旁白：洛基保留证人身份，测量责任交给圣殿与实验室联合组。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5LiN6K6p5rSb5Z-65Y-C5LiO6K6-5aSH5pON5L2c77yM55Sx5pav54m55YWw5aWH5a6M5oiQ54us56uL5rWL6YeP⟧
# ·
旁白：旧测试预案上，一个人形占位符被标成了不可撤离。



# CHAPTER 9｜你不是他的备用电池
⟦GOAL|完成退载验证，面对托尼的牺牲惯性|完成退载验证，面对托尼的牺牲惯性⟧
⟦DONE|say|指出测试中谁承担风险，或提出对等的风险分担|表达判断与边界|旁白：对方把当前记录留在你看得见的位置，等你说明准备如何处理。⟧
⟦DONE|flag|c09_fact|核实本章事实|旁白：两份互不依赖的现场记录被并列保留，结论仍需要逐项核对。⟧

# SCENE｜大厦低温实验室
⟦BG|bg_c09s01|%E5%A4%A7%E5%8E%A6%E4%BD%8E%E6%B8%A9%E5%AE%9E%E9%AA%8C%E5%AE%A4⟧
⟦TIME|13%3A10⟧
⟦IF|c08s04_a⟧
旁白：洛基被纳入受监督的测量组，不能独立接触任何主锚。
⟦ELSE⟧
旁白：洛基保留证人身份，测量责任交给圣殿与实验室联合组。
⟦/IF⟧
旁白：联合实验室接回了圣殿的测量包。
旁白：布鲁斯把能量模型和人员名单放在两张不同的台上。
布鲁斯：“别把人的名字写进保险丝的位置。”
旁白：托尼看了他一眼，没有立刻反驳。
旁白：一种旧预案允许驾驶员留在核心内，直到全部退载。
托尼：“先审风险，还是先试不留人的办法？”
# CHOICE｜大厦低温实验室的当前决定
#### A｜先确认旧预案为什么需要留人，逐项拆解假设
旁白：旧预案的三项前提被分开，只有人工确认环节尚无替代。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI56Gu6K6k5pen6aKE5qGI5Li65LuA5LmI6ZyA6KaB55WZ5Lq677yM6YCQ6aG55ouG6Kej5YGH6K6-,c09s01_a⟧
#### B｜先测试外部接力控制，不让任何人预先承诺留下
旁白：离线机械接力进入测试，人员不被算进不可替换的部件。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5rWL6K-V5aSW6YOo5o6l5Yqb5o6n5Yi277yM5LiN6K6p5Lu75L2V5Lq66aKE5YWI5om_6K-655WZ5LiL⟧
# ·
⟦IF|c08s04_a⟧

# SCENE｜大厦边界测量间
⟦BG|bg_c09s02|%E5%A4%A7%E5%8E%A6%E8%BE%B9%E7%95%8C%E6%B5%8B%E9%87%8F%E9%97%B4⟧
⟦TIME|13%3A45⟧
⟦IF|c09s01_a⟧
旁白：旧预案的三项前提被分开，只有人工确认环节尚无替代。
⟦ELSE⟧
旁白：离线机械接力进入测试，人员不被算进不可替换的部件。
⟦/IF⟧
旁白：测量间根据监督协议只开放一段坐标。
洛基：“我第一次被要求把傲慢写成注释。”
托尼：“欢迎来到合作开发。”
旁白：那段边界能用短脉冲分段释放，不必一次吞下全部负载。
旁白：旁边的三枚机械确认键仍由不同人员保管。
托尼：“先验边界，还是先验三个人能否同步？”
⟦ELSE⟧

# SCENE｜大厦独立边界测量间
⟦BG|bg_c09s02_alt|%E5%A4%A7%E5%8E%A6%E7%8B%AC%E7%AB%8B%E8%BE%B9%E7%95%8C%E6%B5%8B%E9%87%8F%E9%97%B4⟧
⟦TIME|13%3A45⟧
⟦IF|c09s01_a⟧
旁白：旧预案的三项前提被分开，只有人工确认环节尚无替代。
⟦ELSE⟧
旁白：离线机械接力进入测试，人员不被算进不可替换的部件。
⟦/IF⟧
旁白：独立测量间没有接入洛基的操作权限。
旁白：斯特兰奇把圣殿记录与三份仪表读数逐条核对。
托尼：“我第一次觉得重复劳动很让人安心。”
旁白：他们用更慢的测量补足了第三段边界。
旁白：三枚机械确认键仍由不同人员保管。
托尼：“先验边界，还是先验三个人能否同步？”
⟦/IF⟧
# CHOICE｜大厦边界测量间的当前决定
#### A｜先验证边界释放的上限，再调整同步窗口
旁白：释放上限被明确写出，操作窗口留有可撤回余量。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI6aqM6K-B6L6555WM6YeK5pS-55qE5LiK6ZmQ77yM5YaN6LCD5pW05ZCM5q2l56qX5Y-j,c09s02_a⟧
#### B｜先验证多人同步，再决定可承受的释放步长
旁白：同步误差得到测量，释放步长按最慢的确认环节收紧。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI6aqM6K-B5aSa5Lq65ZCM5q2l77yM5YaN5Yaz5a6a5Y-v5om_5Y-X55qE6YeK5pS-5q2l6ZW_⟧
# ·

# SCENE｜大厦模拟控制台
⟦BG|bg_c09s03|%E5%A4%A7%E5%8E%A6%E6%A8%A1%E6%8B%9F%E6%8E%A7%E5%88%B6%E5%8F%B0⟧
⟦TIME|14%3A30⟧
⟦IF|c09s02_a⟧
旁白：释放上限被明确写出，操作窗口留有可撤回余量。
⟦ELSE⟧
旁白：同步误差得到测量，释放步长按最慢的确认环节收紧。
⟦/IF⟧
旁白：第三轮模型试验里，空着的座舱完成了退载。
旁白：记录没有出现任何活人永久锚点。
旁白：罗德把旧预案中的“驾驶员留守”划掉。
罗德：“你的遗嘱可以少更新一次了。”
旁白：托尼收起那张纸，嘴角动了一下。
布鲁斯：“把成功当结论，还是再验证一次最坏情况？”
⟦SET|c09_fact⟧
⟦MG|g_save_world_then_dinner_v1_c09_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜大厦模拟控制台的当前决定
#### A｜补做一轮故障退出测试，再提交方案
旁白：一枚确认键故障后，模型停在可恢复状态，没有带走操作者。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~6KGl5YGa5LiA6L2u5pWF6Zqc6YCA5Ye65rWL6K-V77yM5YaN5o-Q5Lqk5pa55qGI,c09s03_a⟧
#### B｜先独立复核现有记录，由另一组进行最坏情况验证
旁白：原始数据交给交叉小组，技术结论不再依靠托尼个人担保。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI54us56uL5aSN5qC4546w5pyJ6K6w5b2V77yM55Sx5Y-m5LiA57uE6L-b6KGM5pyA5Z2P5oOF5Ya16aqM6K-B⟧
# ·
⟦CG|hl_05|空座舱完成模拟，团队看到三枚确认灯依次亮起⟧

# SCENE｜大厦观测平台
⟦BG|bg_c09s04|%E5%A4%A7%E5%8E%A6%E8%A7%82%E6%B5%8B%E5%B9%B3%E5%8F%B0⟧
⟦TIME|15%3A00⟧
⟦IF|c09s03_a⟧
旁白：一枚确认键故障后，模型停在可恢复状态，没有带走操作者。
⟦ELSE⟧
旁白：原始数据交给交叉小组，技术结论不再依靠托尼个人担保。
⟦/IF⟧
⟦IF|c09_fact⟧
⟦/IF⟧
旁白：观测平台没有开庆功灯。
旁白：托尼把那份旧预案折了一次，又展开。
托尼：“我很擅长留下。不是那种好的留下。”
旁白：他把战甲手套放下，露出沾着笔墨的手。
托尼：“我想学会回来。不是让你负责看着我。”
旁白：窗下的交通灯终于恢复了正常顺序。
⟦MG|g_save_world_then_dinner_v1_c09_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜大厦观测平台的当前决定
#### A｜愿意讨论共同约定，但拒绝承担监督他活下来的全部责任
旁白：共同检查清单增加互相求援，任何一人都不被指定为另一人的治疗者。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5oS_5oSP6K6o6K665YWx5ZCM57qm5a6a77yM5L2G5ouS57ud5om_5ouF55uR552j5LuW5rS75LiL5p2l55qE5YWo6YOo6LSj5Lu7,c09s04_a⟧
#### B｜只讨论团队撤离规则，暂不进入私人承诺
旁白：统一撤离条款发给全队，托尼的个人预案接受同样的检查。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5Y-q6K6o6K665Zui6Zif5pKk56a76KeE5YiZ77yM5pqC5LiN6L-b5YWl56eB5Lq65om_6K-6⟧
# ·
旁白：维尔发来了邀请，主题只有救援队伍的最后一人。



# CHAPTER 10｜道歉不能附赠一架飞机
⟦GOAL|查明维尔的动机，公开团队责任|查明维尔的动机，公开团队责任⟧
⟦DONE|say|区分理解动机与认可手段，或要求责任公开|表达判断与边界|旁白：对方把当前记录留在你看得见的位置，等你说明准备如何处理。⟧
⟦DONE|flag|c10_fact|核实本章事实|旁白：两份互不依赖的现场记录被并列保留，结论仍需要逐项核对。⟧

# SCENE｜斯塔克新闻准备室
⟦BG|bg_c10s01|%E6%96%AF%E5%A1%94%E5%85%8B%E6%96%B0%E9%97%BB%E5%87%86%E5%A4%87%E5%AE%A4⟧
⟦TIME|16%3A00⟧
⟦IF|c09s04_a⟧
旁白：共同检查清单增加互相求援，任何一人都不被指定为另一人的治疗者。
⟦ELSE⟧
旁白：统一撤离条款发给全队，托尼的个人预案接受同样的检查。
⟦/IF⟧
旁白：新闻准备室里，佩珀划掉了“偶发技术现象”。
佩珀：“纽约人已经见过倒着走的出租车。”
托尼：“公关部失去了诗意表达的自由。”
旁白：罗德把独立测试证据放进公开文件。
旁白：是否公开你的名字，仍留着未勾选的单独授权栏。
佩珀：“你想实名说明，还是由团队统一发布？”
# CHOICE｜斯塔克新闻准备室的当前决定
#### A｜同意实名阐述自己的发现，同时保留研究归属
旁白：公告列出你的独立贡献与授权范围，不把发现归为斯塔克个人成果。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5ZCM5oSP5a6e5ZCN6ZiQ6L-w6Ieq5bex55qE5Y-R546w77yM5ZCM5pe25L-d55WZ56CU56m25b2S5bGe,c10s01_a⟧
#### B｜暂不公开身份，由团队发布结论与可核验数据
旁白：你的名字留在授权档案内，对外说明不泄露个人位置与履历。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5pqC5LiN5YWs5byA6Lqr5Lu977yM55Sx5Zui6Zif5Y-R5biD57uT6K665LiO5Y-v5qC46aqM5pWw5o2u⟧
# ·

# SCENE｜灯塔基金会会议室
⟦BG|bg_c10s02|%E7%81%AF%E5%A1%94%E5%9F%BA%E9%87%91%E4%BC%9A%E4%BC%9A%E8%AE%AE%E5%AE%A4⟧
⟦TIME|16%3A35⟧
⟦IF|c10s01_a⟧
旁白：公告列出你的独立贡献与授权范围，不把发现归为斯塔克个人成果。
⟦ELSE⟧
旁白：你的名字留在授权档案内，对外说明不泄露个人位置与履历。
⟦/IF⟧
旁白：维尔没有否认扩容单。
维尔：“英雄总在。只是从不同时到达所有地方。”
旁白：她展示五座城市争抢同一条救援通道的记录。
托尼：“所以你决定让所有城市变成一个地方？”
旁白：维尔把手放在归巢中心的模型上。
维尔：“你会怎样回答那些排在后面的人？”
# CHOICE｜灯塔基金会会议室的当前决定
#### A｜承认资源不公，要求以透明分配与可撤回试点修复
旁白：救援短缺记录被纳入整改，但强制合并仍被明确反对。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5om_6K6k6LWE5rqQ5LiN5YWs77yM6KaB5rGC5Lul6YCP5piO5YiG6YWN5LiO5Y-v5pKk5Zue6K-V54K55L-u5aSN,c10s02_a⟧
#### B｜聚焦未经同意的风险，要求先停用危险部署再议改革
旁白：团队正式提交停用与替代运输方案，改革讨论保留独立日程。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~6IGa54Sm5pyq57uP5ZCM5oSP55qE6aOO6Zmp77yM6KaB5rGC5YWI5YGc55So5Y2x6Zmp6YOo572y5YaN6K6u5pS56Z2p⟧
# ·

# SCENE｜基金会设备审计室
⟦BG|bg_c10s03|%E5%9F%BA%E9%87%91%E4%BC%9A%E8%AE%BE%E5%A4%87%E5%AE%A1%E8%AE%A1%E5%AE%A4⟧
⟦TIME|17%3A10⟧
⟦IF|c10s02_a⟧
旁白：救援短缺记录被纳入整改，但强制合并仍被明确反对。
⟦ELSE⟧
旁白：团队正式提交停用与替代运输方案，改革讨论保留独立日程。
⟦/IF⟧
旁白：维尔亲自签发的人工确认令从审计机打印出来。
旁白：没有隐身的AI，也没有替她作决定的外星程序。
维尔：“是我批准的。我不打算让你们替我开脱。”
旁白：佩珀把签名与设备时间线一同封存。
旁白：第三枚主锚已运往跨河调度站，部署时限提前了。
托尼：“你想把什么先交给独立调查组？”
⟦SET|c10_fact⟧
⟦MG|g_save_world_then_dinner_v1_c10_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜基金会设备审计室的当前决定
#### A｜先提交完整责任链与原始数据，阻止选择性披露
旁白：完整时间线进入第三方封存，托尼自己的失察也在其中。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI5o-Q5Lqk5a6M5pW06LSj5Lu76ZO-5LiO5Y6f5aeL5pWw5o2u77yM6Zi75q2i6YCJ5oup5oCn5oqr6Zyy,c10s03_a⟧
#### B｜先提交足以暂停部署的关键证据，再分批补齐人员保护材料
旁白：停用申请立即启动，涉及一线人员隐私的部分分开处理。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5o-Q5Lqk6Laz5Lul5pqC5YGc6YOo572y55qE5YWz6ZSu6K-B5o2u77yM5YaN5YiG5om56KGl6b2Q5Lq65ZGY5L-d5oqk5p2Q5paZ⟧
# ·

# SCENE｜大厦电梯前厅
⟦BG|bg_c10s04|%E5%A4%A7%E5%8E%A6%E7%94%B5%E6%A2%AF%E5%89%8D%E5%8E%85⟧
⟦TIME|18%3A00⟧
⟦IF|c10s03_a⟧
旁白：完整时间线进入第三方封存，托尼自己的失察也在其中。
⟦ELSE⟧
旁白：停用申请立即启动，涉及一线人员隐私的部分分开处理。
⟦/IF⟧
⟦IF|c10_fact⟧
⟦/IF⟧
旁白：佩珀把下一轮行动的指挥席留给你。
佩珀：“别以为我们对他客气，是因为他签支票。”
托尼：“我也正在适应。”
旁白：电梯没有被托尼设成只能停在顶层。
旁白：他拿出一张普通餐厅的地址，没有预约确认。
托尼：“休息窗口，你想出门，还是留在这里？”
⟦MG|g_save_world_then_dinner_v1_c10_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜大厦电梯前厅的当前决定
#### A｜愿意安排一次明确不执行任务的共同休息
旁白：行程只写地点与返回时间，私人意味仍以你已表达的边界为准。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5oS_5oSP5a6J5o6S5LiA5qyh5piO56Gu5LiN5omn6KGM5Lu75Yqh55qE5YWx5ZCM5LyR5oGv,c10s04_a⟧
#### B｜选择独处或与其他朋友休息，不接受此刻的邀约
旁白：休息安排交还给你，托尼没有制造必须同行的技术理由。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~6YCJ5oup54us5aSE5oiW5LiO5YW25LuW5pyL5Y-L5LyR5oGv77yM5LiN5o6l5Y-X5q2k5Yi755qE6YKA57qm⟧
# ·
旁白：未来一天的行动表里，终于出现一段没有任务的空白。



# CHAPTER 11｜第一次约会没有战术简报
⟦GOAL|在危机间隙明确亲密意愿与合作边界|在危机间隙明确亲密意愿与合作边界⟧
⟦DONE|say|表达愿意、暂缓或不愿意的相处节奏|表达判断与边界|旁白：对方把当前记录留在你看得见的位置，等你说明准备如何处理。⟧
⟦DONE|flag|c11_fact|核实本章事实|旁白：两份互不依赖的现场记录被并列保留，结论仍需要逐项核对。⟧

# SCENE｜纽约河边餐馆
⟦BG|bg_c11s01|%E7%BA%BD%E7%BA%A6%E6%B2%B3%E8%BE%B9%E9%A4%90%E9%A6%86⟧
⟦TIME|19%3A00⟧
⟦IF|c10s04_a⟧
旁白：行程只写地点与返回时间，私人意味仍以你已表达的边界为准。
⟦ELSE⟧
旁白：休息安排交还给你，托尼没有制造必须同行的技术理由。
⟦/IF⟧
⟦IF|romance_closed⟧
旁白：餐馆按两人确认的朋友式休息安排留了位置。
旁白：托尼看了眼菜单，没有启动任何评分软件。
托尼：“不做演示，不谈融资，只吃晚饭。”
旁白：战甲箱留在不挡出口的位置。
旁白：河面交通正常，值班组仍在工作。
托尼：“聊食物，还是聊今天谁的笑话最差？”
⟦ELSE⟧
旁白：餐馆的椅子比斯塔克大厦的便宜很多。
旁白：托尼看着菜单，第一次没有先调出评分。
托尼：“今晚我只承诺一件事，不评价烤箱。”
旁白：战甲箱安静地放在椅边，没有挡住出口。
旁白：服务员留给两人一段不被打断的时间。
托尼：“想听我说，还是先告诉我今天最糟的一刻？”
⟦/IF⟧
# CHOICE｜纽约河边餐馆的当前决定
#### A｜愿意谈私人感受，同时保留不回答某些问题的权利
旁白：菜单被推到一旁，话题按你愿意分享的范围展开。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5oS_5oSP6LCI56eB5Lq65oSf5Y-X77yM5ZCM5pe25L-d55WZ5LiN5Zue562U5p-Q5Lqb6Zeu6aKY55qE5p2D5Yip,c11s01_a⟧
#### B｜希望保持轻松话题或朋友式相处
旁白：两人把讨论留在食物与见闻，私人问题没有被追问。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5biM5pyb5L-d5oyB6L275p2-6K-d6aKY5oiW5pyL5Y-L5byP55u45aSE⟧
# ·

# SCENE｜餐馆后侧露台
⟦BG|bg_c11s02|%E9%A4%90%E9%A6%86%E5%90%8E%E4%BE%A7%E9%9C%B2%E5%8F%B0⟧
⟦TIME|19%3A35⟧
⟦IF|c11s01_a⟧
旁白：菜单被推到一旁，话题按你愿意分享的范围展开。
⟦ELSE⟧
旁白：两人把讨论留在食物与见闻，私人问题没有被追问。
⟦/IF⟧
⟦IF|romance_closed⟧
旁白：露台的风吹起一角菜单。
旁白：托尼在普通社交距离停下，没有伸手。
托尼：“我们可以回去，也可以在这里待一会儿。”
旁白：他看了眼路灯，把话题留给你。
旁白：河面仍是一条普通灯带。
托尼：“你想怎样度过这段休息？”
⟦ELSE⟧
旁白：露台上没有布置花，也没有藏着摄像机。
旁白：托尼停在足够你转身的位置。
托尼：“我想靠近你。先问，不猜。”
旁白：他没有伸手，等着你决定这一刻的距离。
旁白：河面倒映着一条并不壮观的普通灯带。
托尼：“现在这样，还是再近一点？”
⟦/IF⟧
# CHOICE｜餐馆后侧露台的当前决定
#### A｜明确愿意靠近或接吻，并说明自己的舒适方式
旁白：托尼按已经表达的许可靠近，任何停顿或撤回都会使动作停止。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5piO56Gu5oS_5oSP6Z2g6L-R5oiW5o6l5ZC777yM5bm26K-05piO6Ieq5bex55qE6IiS6YCC5pa55byP,c11s02_a⟧
#### B｜暂缓或拒绝身体亲近，保持原来的距离
旁白：托尼留在原处，没有失落惩罚，也没有把拒绝包装成玩笑。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5pqC57yT5oiW5ouS57ud6Lqr5L2T5Lqy6L-R77yM5L-d5oyB5Y6f5p2l55qE6Led56a7⟧
# ·
⟦IF|c11s02_a⟧
⟦IF|romance_closed⟧
旁白：两人保留此前确认的朋友边界。
⟦ELSE⟧
⟦CG|hl_06|托尼在河岸露台等待明确许可后靠近，第一人称浪漫近景⟧
⟦/IF⟧
⟦/IF⟧

# SCENE｜餐馆入口内侧
⟦BG|bg_c11s03|%E9%A4%90%E9%A6%86%E5%85%A5%E5%8F%A3%E5%86%85%E4%BE%A7⟧
⟦TIME|19%3A50⟧
⟦IF|c11s02_a⟧
旁白：托尼按已经表达的许可靠近，任何停顿或撤回都会使动作停止。
⟦ELSE⟧
旁白：托尼留在原处，没有失落惩罚，也没有把拒绝包装成玩笑。
⟦/IF⟧
旁白：入口处的一只空杯浮起半寸，又落回原位。
星期五：“短暂涟漪。远端值班组已完成安全退载。”
旁白：没有伤员，也没有需要两人立刻接管的现场。
旁白：托尼把伸向战甲箱的手收了回来。
托尼：“有人会处理，不等于我不在乎。”
旁白：值班记录仍在，返回大厦或结束休息都来得及。
⟦SET|c11_fact⟧
⟦MG|g_save_world_then_dinner_v1_c11_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜餐馆入口内侧的当前决定
#### A｜认可值班组处理，按原约定完成休息
旁白：两人留出最后一段休息时间，技术复核由轮班组完成。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~6K6k5Y-v5YC854-t57uE5aSE55CG77yM5oyJ5Y6f57qm5a6a5a6M5oiQ5LyR5oGv,c11s03_a⟧
#### B｜愿意返回协助复核，但不把休息视为错误
旁白：复核请求进入公开值班队列，约会不会被登记成事故原因。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5oS_5oSP6L-U5Zue5Y2P5Yqp5aSN5qC477yM5L2G5LiN5oqK5LyR5oGv6KeG5Li66ZSZ6K-v⟧
# ·

# SCENE｜餐馆外河岸步道
⟦BG|bg_c11s04|%E9%A4%90%E9%A6%86%E5%A4%96%E6%B2%B3%E5%B2%B8%E6%AD%A5%E9%81%93⟧
⟦TIME|20%3A15⟧
⟦IF|c11s03_a⟧
旁白：两人留出最后一段休息时间，技术复核由轮班组完成。
⟦ELSE⟧
旁白：复核请求进入公开值班队列，约会不会被登记成事故原因。
⟦/IF⟧
⟦IF|c11_fact⟧
⟦/IF⟧
⟦IF|romance_closed⟧
旁白：路灯没有追着两人移动。
旁白：托尼把餐费单收起来，没有重新拿出订位卡。
托尼：“下次活动也会先问，不预留你的答案。”
旁白：他停在通往不同方向的路口。
旁白：远处警戒灯开始为明天的演练亮起。
托尼：“回去，还是你还有自己的安排？”
⟦ELSE⟧
旁白：步道的路灯没有追着两人移动。
旁白：托尼抬头看了一眼，笑了。
托尼：“我居然认真考虑过在空中订餐厅。”
旁白：他把那张空白订位卡重新拿出来。
托尼：“这次的下一顿，我希望也有你。”
旁白：远处警戒灯开始为明天的疏散演练亮起。
⟦/IF⟧
⟦MG|g_save_world_then_dinner_v1_c11_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜餐馆外河岸步道的当前决定
#### A｜愿意继续发展恋爱关系，但承诺仍需逐步兑现
旁白：下一次相处被记录为双方同意的约会，未定义任何排他承诺。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5oS_5oSP57un57ut5Y-R5bGV5oGL54ix5YWz57O777yM5L2G5om_6K-65LuN6ZyA6YCQ5q2l5YWR546w,c11s04_a⟧
#### B｜暂缓进一步亲密，希望继续了解且由自己决定节奏
旁白：私人关系停在已确认的程度，工作权限保持独立。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5pqC57yT6L-b5LiA5q2l5Lqy5a-G77yM5biM5pyb57un57ut5LqG6Kej5LiU55Sx6Ieq5bex5Yaz5a6a6IqC5aWP⟧
#### C｜明确只做朋友或停止恋爱追求
旁白：托尼收住追求，不以工作、装备或失望要求你改口。
⟦SET|romance_closed⟧
⟦OPT|C|set:authored~save-world-then-dinner-v1,intent~5piO56Gu5Y-q5YGa5pyL5Y-L5oiW5YGc5q2i5oGL54ix6L-95rGC⟧
# ·
旁白：第一枚主锚在远处完成了提前唤醒。



# CHAPTER 12｜全世界都想搭这班末班车
⟦GOAL|确定疏散原则，建立三锚联动计划|确定疏散原则，建立三锚联动计划⟧
⟦DONE|say|提出人员撤离优先级、信息说明或备用路线|表达判断与边界|旁白：对方把当前记录留在你看得见的位置，等你说明准备如何处理。⟧
⟦DONE|flag|c12_fact|核实本章事实|旁白：两份互不依赖的现场记录被并列保留，结论仍需要逐项核对。⟧

# SCENE｜城市联合指挥厅
⟦BG|bg_c12s01|%E5%9F%8E%E5%B8%82%E8%81%94%E5%90%88%E6%8C%87%E6%8C%A5%E5%8E%85⟧
⟦TIME|06%3A30⟧
⟦IF|c11s04_a⟧
旁白：下一次相处被记录为双方同意的约会，未定义任何排他承诺。
⟦ELSE⟧
旁白：私人关系按新的界限记录，工作上的信任与权限不受影响。
⟦/IF⟧
旁白：第三天清晨，三座主锚都开始响应归巢中心。
旁白：史蒂夫把疏散地图分成了能步行完成的小区块。
旁白：罗德标出空中运输的容量，没有把它画成无限。
托尼：“好消息，我们终于有一份不靠我临场发挥的计划。”
旁白：佩珀把行动不便者与医疗点单独列出。
史蒂夫：“你要先补哪一处缺口？”
# CHOICE｜城市联合指挥厅的当前决定
#### A｜先补无障碍与医疗撤离，其他人员按区块错峰
旁白：医疗撤离队获得明确通道，普通区块同步收到错峰说明。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI6KGl5peg6Zqc56KN5LiO5Yy755aX5pKk56a777yM5YW25LuW5Lq65ZGY5oyJ5Yy65Z2X6ZSZ5bOw,c12s01_a⟧
#### B｜先补公众信息与集合点，避免人群冲向同一出口
旁白：每个区块形成可核对的集合点，医疗与无障碍支援随组进入。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI6KGl5YWs5LyX5L-h5oGv5LiO6ZuG5ZCI54K577yM6YG_5YWN5Lq6576k5Yay5ZCR5ZCM5LiA5Ye65Y-j⟧
# ·

# SCENE｜指挥厅模型桌
⟦BG|bg_c12s02|%E6%8C%87%E6%8C%A5%E5%8E%85%E6%A8%A1%E5%9E%8B%E6%A1%8C⟧
⟦TIME|07%3A10⟧
⟦IF|c12s01_a⟧
旁白：医疗撤离队获得明确通道，普通区块同步收到错峰说明。
⟦ELSE⟧
旁白：每个区块形成可核对的集合点，医疗与无障碍支援随组进入。
⟦/IF⟧
旁白：三锚模型在单点断电后裂出一道更大的缺口。
旁白：布鲁斯把炸毁方案移出了可执行栏。
斯特兰奇：“我也不能把它圈起来假装不存在。”
托尼：“你毁掉了我最常见的两个备选方案。”
旁白：三枚确认键与独立中止键都已完成测试。
布鲁斯：“你希望怎样分配操作者与停止权？”
# CHOICE｜指挥厅模型桌的当前决定
#### A｜三名操作者分别控制一锚，任何一人可中止危险步骤
旁白：控制权被分散，所有人员能看见当前步骤与停止信号。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5LiJ5ZCN5pON5L2c6ICF5YiG5Yir5o6n5Yi25LiA6ZSa77yM5Lu75L2V5LiA5Lq65Y-v5Lit5q2i5Y2x6Zmp5q2l6aqk,c12s02_a⟧
#### B｜保留双重现场确认，设独立中止员监看全局
旁白：中止员不兼任主锚操作者，行动不依赖一个人同时处理所有信息。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5L-d55WZ5Y-M6YeN546w5Zy656Gu6K6k77yM6K6-54us56uL5Lit5q2i5ZGY55uR55yL5YWo5bGA⟧
# ·

# SCENE｜跨河调度站观察台
⟦BG|bg_c12s03|%E8%B7%A8%E6%B2%B3%E8%B0%83%E5%BA%A6%E7%AB%99%E8%A7%82%E5%AF%9F%E5%8F%B0⟧
⟦TIME|08%3A00⟧
⟦IF|c12s02_a⟧
旁白：控制权被分散，所有人员能看见当前步骤与停止信号。
⟦ELSE⟧
旁白：中止员不兼任主锚操作者，行动不依赖一个人同时处理所有信息。
⟦/IF⟧
旁白：远端三锚首次完成同步回报。
旁白：预演表明，必须先疏散人员，再分段退载与释放边界。
娜塔莎：“最难的步骤不是按键。是等别人说准备好了。”
旁白：托尼把本人的确认键锁在公开面板上。
旁白：地面通道较慢，容量稳定；空中通道更快，受天气限制。
娜塔莎：“你要让哪条成为主线，另一条怎样兜底？”
⟦SET|c12_fact⟧
⟦MG|g_save_world_then_dinner_v1_c12_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜跨河调度站观察台的当前决定
#### A｜以地面分区疏散为主，空中运输重点支援医疗与断路区
旁白：地面指挥与邻里协作成为首要网络，罗德预留医疗机位。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5Lul5Zyw6Z2i5YiG5Yy655aP5pWj5Li65Li777yM56m65Lit6L-Q6L6T6YeN54K55pSv5o-05Yy755aX5LiO5pat6Lev5Yy6,c12s03_a⟧
#### B｜以空中接力疏散为主，地面路线保留无障碍与天气备份
旁白：空中队先接断路区，地面安全队守住所有备用集合点。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5Lul56m65Lit5o6l5Yqb55aP5pWj5Li65Li777yM5Zyw6Z2i6Lev57q_5L-d55WZ5peg6Zqc56KN5LiO5aSp5rCU5aSH5Lu9⟧
# ·

# SCENE｜指挥厅出发区
⟦BG|bg_c12s04|%E6%8C%87%E6%8C%A5%E5%8E%85%E5%87%BA%E5%8F%91%E5%8C%BA⟧
⟦TIME|08%3A30⟧
⟦IF|c12s03_a⟧
旁白：地面指挥与邻里协作成为首要网络，罗德预留医疗机位。
⟦ELSE⟧
旁白：空中队先接断路区，地面安全队守住所有备用集合点。
⟦/IF⟧
⟦IF|c12_fact⟧
⟦/IF⟧
旁白：出发区的屏幕上，没有任何人的名字被写成可消耗资源。
旁白：史蒂夫和罗德都已准备好接受主次安排。
旁白：托尼扣好手套，转过头看你。
托尼：“决定路线。我负责把装备带到该去的地方。”
旁白：维尔的中心站向全部主锚发出了提前启动请求。
罗德：“现在定，还是先安排一次短段演练？”
⟦MG|g_save_world_then_dinner_v1_c12_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜指挥厅出发区的当前决定
#### A｜正式确定地面主线并分区推进，先处理医疗缺口
旁白：地面路线正式生效，空中机位保持定向支援与备用。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5q2j5byP56Gu5a6a5Zyw6Z2i5Li757q_5bm25YiG5Yy65o6o6L-b77yM5YWI5aSE55CG5Yy755aX57y65Y-j,c12s04_a⟧
#### B｜正式确定空中主线并演练失效回落，保住地面备份
旁白：空中接力正式生效，天气中止条件与地面接回点同时启用。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5q2j5byP56Gu5a6a56m65Lit5Li757q_5bm25ryU57uD5aSx5pWI5Zue6JC977yM5L-d5L2P5Zyw6Z2i5aSH5Lu9⟧
# ·
旁白：中心站门口，有一条未被归巢中心接管的检修线。



# CHAPTER 13｜你的城市，不是他的战损报表
⟦GOAL|兑现疏散方案，取得中央站的安全进入窗口|兑现疏散方案，取得中央站的安全进入窗口⟧
⟦DONE|say|协调一个具体分工、撤离调整或信息补救|表达判断与边界|旁白：对方把当前记录留在你看得见的位置，等你说明准备如何处理。⟧
⟦DONE|flag|c13_fact|核实本章事实|旁白：两份互不依赖的现场记录被并列保留，结论仍需要逐项核对。⟧
⟦IF|c12s04_a⟧

# SCENE｜地面疏散集结站
⟦BG|bg_c13s01|%E5%9C%B0%E9%9D%A2%E7%96%8F%E6%95%A3%E9%9B%86%E7%BB%93%E7%AB%99⟧
⟦TIME|09%3A00⟧
⟦IF|c12s04_a⟧
旁白：地面路线正式生效，空中机位保持定向支援与备用。
⟦ELSE⟧
旁白：空中接力正式生效，天气中止条件与地面接回点同时启用。
⟦/IF⟧
旁白：地面集结站按已确认的主线开放。
旁白：史蒂夫没有让队伍追着他的盾牌跑。
史蒂夫：“每组留下一个能复述路线的人。”
旁白：托尼半跪在支撑架边，检查最不起眼的一颗固定栓。
旁白：一段台阶因相位震动出现错位，轮椅队需要绕行。
史蒂夫：“改这组路线，还是先加固这一段？”
⟦ELSE⟧

# SCENE｜空中疏散接力平台
⟦BG|bg_c13s01_alt|%E7%A9%BA%E4%B8%AD%E7%96%8F%E6%95%A3%E6%8E%A5%E5%8A%9B%E5%B9%B3%E5%8F%B0⟧
⟦TIME|09%3A00⟧
⟦IF|c12s04_a⟧
旁白：地面路线正式生效，空中机位保持定向支援与备用。
⟦ELSE⟧
旁白：空中接力正式生效，天气中止条件与地面接回点同时启用。
⟦/IF⟧
旁白：空中接力平台按已确认的主线开放。
旁白：罗德逐一核对风速和每一组的重量余量。
罗德：“飞得快，不等于可以漏掉确认。”
旁白：托尼检查担架锁扣，没有擅自增加载客。
旁白：一组人员需要更长时间转移，天气窗口正在缩短。
罗德：“转到地面备份，还是先启用较近的平台？”
⟦/IF⟧
# CHOICE｜地面疏散集结站的当前决定
#### A｜将受影响组转入已验证的备用路线，优先保持医疗资源
旁白：受影响人员转向备用路线，医疗支援不被挤占，原路线注明限制。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5bCG5Y-X5b2x5ZON57uE6L2s5YWl5bey6aqM6K-B55qE5aSH55So6Lev57q_77yM5LyY5YWI5L-d5oyB5Yy755aX6LWE5rqQ,c13s01_a⟧
#### B｜先修复或缩短当前转移段，通过风险核对再放行
旁白：现场队调整当前通道或接力段，确认等候区容量和中止条件后放行。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5L-u5aSN5oiW57yp55-t5b2T5YmN6L2s56e75q6177yM6YCa6L-H6aOO6Zmp5qC45a-55YaN5pS-6KGM⟧
# ·

# SCENE｜中央站外围检修口
⟦BG|bg_c13s02|%E4%B8%AD%E5%A4%AE%E7%AB%99%E5%A4%96%E5%9B%B4%E6%A3%80%E4%BF%AE%E5%8F%A3⟧
⟦TIME|10%3A10⟧
⟦IF|c13s01_a⟧
旁白：受影响人员转向备用路线，医疗支援不被挤占，原路线注明限制。
⟦ELSE⟧
旁白：现场队调整当前通道或接力段，确认等候区容量和中止条件后放行。
⟦/IF⟧
旁白：检修口没有被彻底封死，维尔站在门后。
维尔：“我保留了人能撤出去的路。”
娜塔莎：“你却准备替整座城决定进不进去。”
旁白：维尔没有把手从人工锁上拿开。
旁白：她愿意交出一段窗口，条件是公开说明救援分配的旧问题。
托尼：“你希望先确认哪一项能被兑现？”
# CHOICE｜中央站外围检修口的当前决定
#### A｜先确认窗口真实与人员撤离，再公开讨论改革诉求
旁白：检修门完成短时往返验证，改革诉求被交给独立公开程序。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI56Gu6K6k56qX5Y-j55yf5a6e5LiO5Lq65ZGY5pKk56a777yM5YaN5YWs5byA6K6o6K665pS56Z2p6K-J5rGC,c13s02_a⟧
#### B｜先留下公开见证，承诺调查旧问题但不交换免责
旁白：见证记录建立，维尔交出窗口不等于获得豁免或替你制定立场。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI55WZ5LiL5YWs5byA6KeB6K-B77yM5om_6K-66LCD5p-l5pen6Zeu6aKY5L2G5LiN5Lqk5o2i5YWN6LSj⟧
# ·

# SCENE｜中央站配电廊
⟦BG|bg_c13s03|%E4%B8%AD%E5%A4%AE%E7%AB%99%E9%85%8D%E7%94%B5%E5%BB%8A⟧
⟦TIME|11%3A00⟧
⟦IF|c13s02_a⟧
旁白：检修门完成短时往返验证，改革诉求被交给独立公开程序。
⟦ELSE⟧
旁白：见证记录建立，维尔交出窗口不等于获得豁免或替你制定立场。
⟦/IF⟧
旁白：配电廊仍使用旧式机械联锁。
旁白：娜塔莎用现场图验证了维尔留下的窗口。
布鲁斯：“它真的能停。只是没有自动程序愿意等这么久。”
旁白：托尼没有接入远程管理员权限。
旁白：第一批撤离人员已在外侧完成报数。
布鲁斯：“先完成设备隔离，还是先复核最后一组报数？”
⟦SET|c13_fact⟧
⟦MG|g_save_world_then_dinner_v1_c13_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜中央站配电廊的当前决定
#### A｜先完成隔离但不启动退载，等待最后一组确认
旁白：设备准备完毕，启动键仍保持锁定，不以进度替代人员确认。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI5a6M5oiQ6ZqU56a75L2G5LiN5ZCv5Yqo6YCA6L2977yM562J5b6F5pyA5ZCO5LiA57uE56Gu6K6k,c13s03_a⟧
#### B｜先复核人员报数，再让设备按确认节奏隔离
旁白：最后一组人数得到交叉核对，隔离步骤随之依次完成。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5aSN5qC45Lq65ZGY5oql5pWw77yM5YaN6K6p6K6-5aSH5oyJ56Gu6K6k6IqC5aWP6ZqU56a7⟧
# ·

# SCENE｜中央站内部门廊
⟦BG|bg_c13s04|%E4%B8%AD%E5%A4%AE%E7%AB%99%E5%86%85%E9%83%A8%E9%97%A8%E5%BB%8A⟧
⟦TIME|11%3A40⟧
⟦IF|c13s03_a⟧
旁白：设备准备完毕，启动键仍保持锁定，不以进度替代人员确认。
⟦ELSE⟧
旁白：最后一组人数得到交叉核对，隔离步骤随之依次完成。
⟦/IF⟧
⟦IF|c13_fact⟧
⟦/IF⟧
旁白：三枚主锚等待最终进入指令。
旁白：托尼打开战甲的前甲，先把主控座椅让了出来。
托尼：“不用证明你敢进去。告诉我你打算怎样出来。”
旁白：娜塔莎把最后一条外部通讯线留在门边。
旁白：中央站深处传来第一声不在计划内的设备重启。
托尼：“你要把谁放在最容易被忽略的位置？”
⟦MG|g_save_world_then_dinner_v1_c13_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜中央站内部门廊的当前决定
#### A｜自己协调主控，要求托尼与独立中止员分别守住退出链
旁白：主控、能源和中止权分别落位，任何一人失联都有替补。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~6Ieq5bex5Y2P6LCD5Li75o6n77yM6KaB5rGC5omY5bC85LiO54us56uL5Lit5q2i5ZGY5YiG5Yir5a6I5L2P6YCA5Ye66ZO-,c13s04_a⟧
#### B｜自己负责最薄弱锚点的判断，通过现场队回报，主控交给合资格人员
旁白：薄弱锚点由现场队向你直接回报，主控流程由合资格人员主持。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~6Ieq5bex6LSf6LSj5pyA6JaE5byx6ZSa54K555qE5Yik5pat77yM6YCa6L-H546w5Zy66Zif5Zue5oql77yM5Li75o6n5Lqk57uZ5ZCI6LWE5qC85Lq65ZGY⟧
# ·
旁白：中央站深处，一盏旧保护灯重新亮了起来。



# CHAPTER 14｜钢铁侠申请一次服从指挥
⟦GOAL|实施分段退载，阻止任何人被当成永久锚点|实施分段退载，阻止任何人被当成永久锚点⟧
⟦DONE|say|说明一个继续、中止或交接的可验证条件|表达判断与边界|旁白：对方把当前记录留在你看得见的位置，等你说明准备如何处理。⟧
⟦DONE|flag|c14_fact|核实本章事实|旁白：两份互不依赖的现场记录被并列保留，结论仍需要逐项核对。⟧

# SCENE｜中央站人工主控室
⟦BG|bg_c14s01|%E4%B8%AD%E5%A4%AE%E7%AB%99%E4%BA%BA%E5%B7%A5%E4%B8%BB%E6%8E%A7%E5%AE%A4⟧
⟦TIME|12%3A10⟧
⟦IF|c13s04_a⟧
旁白：主控、能源和中止权分别落位，任何一人失联都有替补。
⟦ELSE⟧
旁白：薄弱锚点由现场队向你直接回报，主控流程由合资格人员主持。
⟦/IF⟧
旁白：主控室接住了上一轮交接，权限状态与外部一致。
布鲁斯：“现在每一次成功，都要让另一个人也看得见。”
旁白：托尼把战甲的自主介入模式关到受控级。
托尼：“我努力把‘听你的’说得不那么像奇迹。”
旁白：第三锚尚未给出稳定确认，第一锚已接近释放窗口。
布鲁斯：“等待、缩小步长，还是先执行退出检查？”
# CHOICE｜中央站人工主控室的当前决定
#### A｜缩小释放步长，等待第三锚稳定后继续
旁白：第一锚保持低负载，第三锚得到补充确认时间。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~57yp5bCP6YeK5pS-5q2l6ZW_77yM562J5b6F56ys5LiJ6ZSa56iz5a6a5ZCO57un57ut,c14s01_a⟧
#### B｜执行退出检查，确认可恢复再重新同步
旁白：退出检查通过，已完成部分保持安全，下一轮同步重新开始。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5omn6KGM6YCA5Ye65qOA5p-l77yM56Gu6K6k5Y-v5oGi5aSN5YaN6YeN5paw5ZCM5q2l⟧
# ·

# SCENE｜中央站边界走廊
⟦BG|bg_c14s02|%E4%B8%AD%E5%A4%AE%E7%AB%99%E8%BE%B9%E7%95%8C%E8%B5%B0%E5%BB%8A⟧
⟦TIME|12%3A35⟧
⟦IF|c14s01_a⟧
旁白：第一锚保持低负载，第三锚得到补充确认时间。
⟦ELSE⟧
旁白：退出检查通过，已完成部分保持安全，下一轮同步重新开始。
⟦/IF⟧
旁白：边界走廊的灯一盏盏熄灭，又按旧顺序亮起。
斯特兰奇：“不是新敌人。是系统在回滚。”
托尼：“它跟我一样，不喜欢承认计划需要修改。”
旁白：旧保护程序正在把低负载误认成故障。
旁白：机械旁路就在计划标出的侧门内，不需要有人留下。
托尼：“按既定旁路走，还是先撤回一段保留余量？”
# CHOICE｜中央站边界走廊的当前决定
#### A｜按已验证旁路解除回滚，严格保留退出余量
旁白：保护回滚被逐段解除，通道没有把任何人锁进核心。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5oyJ5bey6aqM6K-B5peB6Lev6Kej6Zmk5Zue5rua77yM5Lil5qC85L-d55WZ6YCA5Ye65L2Z6YeP,c14s02_a⟧
#### B｜先撤回一段负载，再由两组交叉确认旁路
旁白：边界释放放慢，现场人员保持完整退出条件后继续。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5pKk5Zue5LiA5q616LSf6L2977yM5YaN55Sx5Lik57uE5Lqk5Y-J56Gu6K6k5peB6Lev⟧
# ·

# SCENE｜中央站确认平台
⟦BG|bg_c14s03|%E4%B8%AD%E5%A4%AE%E7%AB%99%E7%A1%AE%E8%AE%A4%E5%B9%B3%E5%8F%B0⟧
⟦TIME|13%3A00⟧
⟦IF|c14s02_a⟧
旁白：保护回滚被逐段解除，通道没有把任何人锁进核心。
⟦ELSE⟧
旁白：边界释放放慢，现场人员保持完整退出条件后继续。
⟦/IF⟧
旁白：空着的核心座舱连续完成两次释放。
旁白：布鲁斯把“需要活人留守”的旧标记彻底删除。
娜塔莎：“最后一组，先等回报。”
旁白：托尼看着你，没有抢先替你落下确认键。
旁白：外部安全员报来最后一个可撤离窗口。
托尼：“继续这一段，还是先让所有人重新核对出口？”
⟦SET|c14_fact⟧
⟦MG|g_save_world_then_dinner_v1_c14_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜中央站确认平台的当前决定
#### A｜确认外部与三锚全部回报后继续
旁白：最后一段退载进入同步，所有人的退出链保持开启。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~56Gu6K6k5aSW6YOo5LiO5LiJ6ZSa5YWo6YOo5Zue5oql5ZCO57un57ut,c14s03_a⟧
#### B｜先再次复核出口与人员，再授权最后一段
旁白：出口复核清楚，短暂延迟被吸收在已经保留的余量中。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5YaN5qyh5aSN5qC45Ye65Y-j5LiO5Lq65ZGY77yM5YaN5o6I5p2D5pyA5ZCO5LiA5q61⟧
# ·
⟦CG|hl_07|女主在主控位协调，托尼于独立能源位回报，空座舱保持安全⟧

# SCENE｜中央站撤离舱口
⟦BG|bg_c14s04|%E4%B8%AD%E5%A4%AE%E7%AB%99%E6%92%A4%E7%A6%BB%E8%88%B1%E5%8F%A3⟧
⟦TIME|13%3A20⟧
⟦IF|c14s03_a⟧
旁白：最后一段退载进入同步，所有人的退出链保持开启。
⟦ELSE⟧
旁白：出口复核清楚，短暂延迟被吸收在已经保留的余量中。
⟦/IF⟧
⟦IF|c14_fact⟧
⟦/IF⟧
旁白：撤离舱口打开，罗德先数了人，再数装备。
罗德：“少一块装甲我不会写遗书。少个人不行。”
托尼：“你的关怀方式很适合做横幅。”
旁白：最后一枚主锚被转为可公开检查的离线状态。
旁白：维尔仍在中心站内，控制权已经不在她手里。
罗德：“你要先接走她，还是先把证据交出去？”
⟦MG|g_save_world_then_dinner_v1_c14_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜中央站撤离舱口的当前决定
#### A｜安排受控救援维尔，同时由另一组转交证据
旁白：救援与取证分开执行，维尔被带离危险区且无法接触设备。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5a6J5o6S5Y-X5o6n5pWR5o-057u05bCU77yM5ZCM5pe255Sx5Y-m5LiA57uE6L2s5Lqk6K-B5o2u,c14s04_a⟧
#### B｜先固定核心证据，由具备权限的救援组接走维尔
旁白：证据交接完成，维尔被独立救援组带出，不以救援交换免责。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5Zu65a6a5qC45b-D6K-B5o2u77yM55Sx5YW35aSH5p2D6ZmQ55qE5pWR5o-057uE5o6l6LWw57u05bCU⟧
# ·
旁白：城市读数恢复后，调查组要求收到完整而非漂亮的版本。



# CHAPTER 15｜世界得救了，谁来收拾客厅
⟦GOAL|完成世界危机收束，决定技术与责任如何公开|完成世界危机收束，决定技术与责任如何公开⟧
⟦DONE|say|说明一种长期监督、公开或受控保留方案|表达判断与边界|旁白：对方把当前记录留在你看得见的位置，等你说明准备如何处理。⟧
⟦DONE|flag|c15_fact|核实本章事实|旁白：两份互不依赖的现场记录被并列保留，结论仍需要逐项核对。⟧

# SCENE｜城市恢复指挥厅
⟦BG|bg_c15s01|%E5%9F%8E%E5%B8%82%E6%81%A2%E5%A4%8D%E6%8C%87%E6%8C%A5%E5%8E%85⟧
⟦TIME|15%3A00⟧
⟦IF|c14s04_a⟧
旁白：救援与取证分开执行，维尔被带离危险区且无法接触设备。
⟦ELSE⟧
旁白：证据交接完成，维尔被独立救援组带出，不以救援交换免责。
⟦/IF⟧
旁白：恢复指挥厅没有立刻播放庆功视频。
旁白：佩珀先读完了伤员、失联与安置的实际回报。
旁白：史蒂夫把还没确认的人保留在屏幕上。
托尼：“这部分不剪掉。连同我的失察一起留着。”
旁白：五座城市的异常读数都回到稳定范围。
佩珀：“恢复方案里，谁最容易再次被忘掉？”
# CHOICE｜城市恢复指挥厅的当前决定
#### A｜先补安置、无障碍与心理支持，再安排设施修复
旁白：恢复预算增加公开的人员支援条目，设施项目不得占用这部分。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI6KGl5a6J572u44CB5peg6Zqc56KN5LiO5b-D55CG5pSv5oyB77yM5YaN5a6J5o6S6K6-5pa95L-u5aSN,c15s01_a⟧
#### B｜先公开修复次序与反馈渠道，再按实际缺口调配
旁白：修复队接受居民反馈，弱势群体得到独立的申诉和协助入口。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5YWs5byA5L-u5aSN5qyh5bqP5LiO5Y-N6aaI5rig6YGT77yM5YaN5oyJ5a6e6ZmF57y65Y-j6LCD6YWN⟧
# ·

# SCENE｜独立调查室
⟦BG|bg_c15s02|%E7%8B%AC%E7%AB%8B%E8%B0%83%E6%9F%A5%E5%AE%A4⟧
⟦TIME|16%3A00⟧
⟦IF|c15s01_a⟧
旁白：恢复预算增加公开的人员支援条目，设施项目不得占用这部分。
⟦ELSE⟧
旁白：修复队接受居民反馈，弱势群体得到独立的申诉和协助入口。
⟦/IF⟧
旁白：调查室里的维尔不再握有任何主锚权限。
维尔：“你们证明了另一种办法。别让它只活三天。”
旁白：娜塔莎没有把这句话当成道歉。
旁白：佩珀把救援分配改革与刑事调查分开列出。
旁白：完整记录里，也包括她早期真正救过的人。
佩珀：“先公开哪些事实，怎样保护被牵连的人？”
# CHOICE｜独立调查室的当前决定
#### A｜公开完整责任与技术风险，隐去不必要的个人信息
旁白：公众得到可核实的责任链，普通工作人员与受助者的隐私被保护。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWs5byA5a6M5pW06LSj5Lu75LiO5oqA5pyv6aOO6Zmp77yM6ZqQ5Y675LiN5b-F6KaB55qE5Liq5Lq65L-h5oGv,c15s02_a⟧
#### B｜分阶段发布经核实的事实，先完成证人与受助者保护
旁白：第一份公告说明已证实的核心事实，后续发布有明确时间与独立监督。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YiG6Zi25q615Y-R5biD57uP5qC45a6e55qE5LqL5a6e77yM5YWI5a6M5oiQ6K-B5Lq65LiO5Y-X5Yqp6ICF5L-d5oqk⟧
# ·

# SCENE｜三锚拆解观察台
⟦BG|bg_c15s03|%E4%B8%89%E9%94%9A%E6%8B%86%E8%A7%A3%E8%A7%82%E5%AF%9F%E5%8F%B0⟧
⟦TIME|17%3A20⟧
⟦IF|c15s02_a⟧
旁白：公众得到可核实的责任链，普通工作人员与受助者的隐私被保护。
⟦ELSE⟧
旁白：第一份公告说明已证实的核心事实，后续发布有明确时间与独立监督。
⟦/IF⟧
旁白：三枚主锚逐一离线，归巢中心不再收到城市坐标。
旁白：斯特兰奇关掉最后一条临时边界，普通门又能通向原来的街。
布鲁斯：“这一次，我希望桌子能保留。”
托尼：“记我账上。但别把监督记我账上。”
旁白：技术还可以用于小范围救援，也可能再次被滥用。
布鲁斯：“封存它，还是在公众监督下保留有限用途？”
⟦SET|c15_fact⟧
⟦MG|g_save_world_then_dinner_v1_c15_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜三锚拆解观察台的当前决定
#### A｜封存高风险主锚，只保留不可联网的教学与审计资料
旁白：高风险设备被拆解封存，研究证据保留以供追责与学习。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5bCB5a2Y6auY6aOO6Zmp5Li76ZSa77yM5Y-q5L-d55WZ5LiN5Y-v6IGU572R55qE5pWZ5a2m5LiO5a6h6K6h6LWE5paZ,c15s03_a⟧
#### B｜建立可撤回、小规模、独立监督的救援试点
旁白：试点不恢复全局归巢功能，公众与现场人员都拥有独立停止权。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5bu656uL5Y-v5pKk5Zue44CB5bCP6KeE5qih44CB54us56uL55uR552j55qE5pWR5o-06K-V54K5⟧
# ·

# SCENE｜大厦共享客厅
⟦BG|bg_c15s04|%E5%A4%A7%E5%8E%A6%E5%85%B1%E4%BA%AB%E5%AE%A2%E5%8E%85⟧
⟦TIME|19%3A00⟧
⟦IF|c15s03_a⟧
旁白：高风险设备被拆解封存，研究证据保留以供追责与学习。
⟦ELSE⟧
旁白：试点不恢复全局归巢功能，公众与现场人员都拥有独立停止权。
⟦/IF⟧
⟦IF|c15_fact⟧
⟦/IF⟧
旁白：客厅的咖啡桌被索尔修得只剩三条腿。
索尔：“更少的腿，更明确的信念。”
旁白：史蒂夫默默塞进一块垫木。
旁白：佩珀终于收起预算表，把一份独立合同留给你。
旁白：托尼拿着两张普通电影票，没有作战附页。
托尼：“这次，先问你想怎样过明天。”
⟦MG|g_save_world_then_dinner_v1_c15_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜大厦共享客厅的当前决定
#### A｜愿意继续留在纽约，与团队共同建立新的生活和工作安排
旁白：长期合作进入对等谈判，私人关系仍留给两人明确表达。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5oS_5oSP57un57ut55WZ5Zyo57q957qm77yM5LiO5Zui6Zif5YWx5ZCM5bu656uL5paw55qE55Sf5rS75ZKM5bel5L2c5a6J5o6S,c15s04_a⟧
#### B｜决定先离开、恢复原本生活，合作保持可撤回和远程可选
旁白：独立合同不绑定居住地，团队安排归还设备与研究成果。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5Yaz5a6a5YWI56a75byA44CB5oGi5aSN5Y6f5pys55Sf5rS777yM5ZCI5L2c5L-d5oyB5Y-v5pKk5Zue5ZKM6L-c56iL5Y-v6YCJ⟧
# ·
旁白：那两张电影票上，没有写任何人的固定答案。



# CHAPTER 16｜请别把约会写进作战计划
⟦GOAL|为事件、职业与私人关系作出各自独立的决定|为事件、职业与私人关系作出各自独立的决定⟧
⟦DONE|say|明确自己的职业去向与对托尼的关系意愿|表达判断与边界|旁白：对方把当前记录留在你看得见的位置，等你说明准备如何处理。⟧
⟦DONE|flag|c16_fact|核实本章事实|旁白：两份互不依赖的现场记录被并列保留，结论仍需要逐项核对。⟧

# SCENE｜纽约公益修复站
⟦BG|bg_c16s01|%E7%BA%BD%E7%BA%A6%E5%85%AC%E7%9B%8A%E4%BF%AE%E5%A4%8D%E7%AB%99⟧
⟦TIME|%E4%B8%80%E5%91%A8%E5%90%8E18%3A30⟧
⟦IF|c15s04_a⟧
旁白：长期合作进入对等谈判，私人关系仍留给两人明确表达。
⟦ELSE⟧
旁白：独立合同不绑定居住地，团队安排归还设备与研究成果。
⟦/IF⟧
旁白：一周后，异常没有回来，恢复工作仍在继续。
旁白：佩珀把你的研究署名单独交给你确认。
娜塔莎：“有人想用‘钢铁侠的谁’替代你的名字。”
旁白：托尼抬头，拧紧了手里的最后一颗螺丝。
托尼：“那个人会学会你的名字。”
佩珀：“接下来的合作，你想保留什么，拒绝什么？”
# CHOICE｜纽约公益修复站的当前决定
#### A｜愿意继续科研或救援合作，但坚持独立归属与退出权
旁白：新合同保留你的研究与决策权，不以恋爱状态为生效条件。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5oS_5oSP57un57ut56eR56CU5oiW5pWR5o-05ZCI5L2c77yM5L2G5Z2a5oyB54us56uL5b2S5bGe5LiO6YCA5Ye65p2D,c16s01_a⟧
#### B｜选择回到原本领域，只保留个人认可的有限合作
旁白：设备与研究资料完成归还，团队认可这是一项完整的职业决定。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~6YCJ5oup5Zue5Yiw5Y6f5pys6aKG5Z-f77yM5Y-q5L-d55WZ5Liq5Lq66K6k5Y-v55qE5pyJ6ZmQ5ZCI5L2c⟧
# ·

# SCENE｜修复站后侧长廊
⟦BG|bg_c16s02|%E4%BF%AE%E5%A4%8D%E7%AB%99%E5%90%8E%E4%BE%A7%E9%95%BF%E5%BB%8A⟧
⟦TIME|19%3A10⟧
⟦IF|c16s01_a⟧
旁白：新合同保留你的研究与决策权，不以恋爱状态为生效条件。
⟦ELSE⟧
旁白：设备与研究资料完成归还，团队认可这是一项完整的职业决定。
⟦/IF⟧
⟦IF|romance_closed⟧
旁白：托尼在修复站后侧收好工作手套。
旁白：他没有把你带进需要通行证的地方。
托尼：“你之前说的边界，我记得。”
旁白：他把两杯咖啡放在门边，自己退开半步。
托尼：“合作和朋友，都不附赠别的义务。”
旁白：街道仍在，你可以继续谈任何自己愿意的话题。
⟦ELSE⟧
旁白：托尼离开作业区前，把手套放回公共工具柜。
旁白：他没有把你带进需要通行证的地方。
托尼：“我想和你谈恋爱。不是聘用你管理我的人生。”
旁白：他在你能决定距离的位置停下。
托尼：“如果答案不是现在，或者不是我，我也会认真听。”
旁白：两杯咖啡留在门边，任何一杯都可以被带走。
⟦/IF⟧
# CHOICE｜修复站后侧长廊的当前决定
#### A｜由自己主动表达想确定或重新发展恋爱，并讨论双方条件
旁白：两人开始核对时间、公开边界与独立生活，而非自动把亲密写成合同。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~55Sx6Ieq5bex5Li75Yqo6KGo6L6-5oOz56Gu5a6a5oiW6YeN5paw5Y-R5bGV5oGL54ix77yM5bm26K6o6K665Y-M5pa55p2h5Lu2,c16s02_a⟧
#### B｜暂缓进一步亲密，希望继续了解且由自己决定节奏
旁白：私人关系停在已确认的程度，工作权限保持独立。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5pqC57yT6L-b5LiA5q2l5Lqy5a-G77yM5biM5pyb57un57ut5LqG6Kej5LiU55Sx6Ieq5bex5Yaz5a6a6IqC5aWP⟧
#### C｜明确只做朋友或停止恋爱追求
旁白：托尼收住追求，不以工作、装备或失望要求你改口。
⟦SET|romance_closed⟧
⟦OPT|C|set:authored~save-world-then-dinner-v1,intent~5piO56Gu5Y-q5YGa5pyL5Y-L5oiW5YGc5q2i5oGL54ix6L-95rGC⟧
# ·

# SCENE｜大厦公开复盘厅
⟦BG|bg_c16s03|%E5%A4%A7%E5%8E%A6%E5%85%AC%E5%BC%80%E5%A4%8D%E7%9B%98%E5%8E%85⟧
⟦TIME|%E4%B8%A4%E5%A4%A9%E5%90%8E17%3A00⟧
⟦IF|c16s02_a⟧
旁白：两人开始核对时间、公开边界与独立生活，而非自动把亲密写成合同。
⟦ELSE⟧
旁白：托尼收住追求，友谊与专业合作不会被撤回作为惩罚。
⟦/IF⟧
旁白：公开复盘没有公布任何未经同意的私人关系。
旁白：三枚主锚的处置与调查进度都有第三方签收。
罗德：“世界得救了。会议仍然不能逃。”
旁白：托尼把手机静音，没有用战甲替自己签到。
旁白：你的职业安排仍按你自己的决定执行。
佩珀：“还有哪一项，需要在最终记录里改正？”
⟦SET|c16_fact⟧
⟦MG|g_save_world_then_dinner_v1_c16_1|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜大厦公开复盘厅的当前决定
#### A｜确认记录基本准确，补充自己的贡献、异议与下一步
旁白：完整记录增加你的原话与授权范围，任何遗漏都保留更正入口。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~56Gu6K6k6K6w5b2V5Z-65pys5YeG56Gu77yM6KGl5YWF6Ieq5bex55qE6LSh54yu44CB5byC6K6u5LiO5LiL5LiA5q2l,c16s03_a⟧
#### B｜指出仍有遗漏，要求暂缓相关发布并进行复核
旁白：有争议的部分暂停发布，其余已核实信息继续公开，修复不以沉默换速度。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5oyH5Ye65LuN5pyJ6YGX5ryP77yM6KaB5rGC5pqC57yT55u45YWz5Y-R5biD5bm26L-b6KGM5aSN5qC4⟧
# ·

# SCENE｜纽约河岸普通路灯下
⟦BG|bg_c16s04|%E7%BA%BD%E7%BA%A6%E6%B2%B3%E5%B2%B8%E6%99%AE%E9%80%9A%E8%B7%AF%E7%81%AF%E4%B8%8B⟧
⟦TIME|%E5%BD%93%E6%99%9A20%3A00⟧
⟦IF|c16s03_a⟧
旁白：完整记录增加你的原话与授权范围，任何遗漏都保留更正入口。
⟦ELSE⟧
旁白：有争议的部分暂停发布，其余已核实信息继续公开，修复不以沉默换速度。
⟦/IF⟧
⟦IF|c16_fact⟧
⟦/IF⟧
⟦IF|romance_closed⟧
旁白：河岸没有庆功烟花，只有按时驶过的渡轮。
旁白：托尼把电影票留在自己的口袋里。
托尼：“这周没有新的定位权限申请。”
旁白：他笑了一下，随即认真起来。
托尼：“你让我学会先问。我会继续做。”
旁白：他留出能离开的距离，等你决定今天如何告别。
⟦ELSE⟧
旁白：河岸没有庆功烟花，只有按时驶过的渡轮。
旁白：托尼把两张票的背面朝向你，没写任何任务代号。
托尼：“我准备了一句不聪明的话。”
旁白：他吸了一口气，没有让玩笑抢在前面。
托尼：“我喜欢你。想成为你生活里被允许留下的人。”
旁白：两张票之间留着一小段空隙，他等你自己说。
⟦/IF⟧
⟦MG|g_save_world_then_dinner_v1_c16_2|可跳过的现场证据核对；不影响关系选择⟧
# CHOICE｜你准备怎样回答托尼，以及怎样安排自己的未来
#### A｜明确愿意确立恋爱关系，并同意按双方确认的范围公开
旁白：两人先核对公开范围，再约定一次没有任务的见面。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5piO56Gu5oS_5oSP56Gu56uL5oGL54ix5YWz57O777yM5bm25ZCM5oSP5oyJ5Y-M5pa556Gu6K6k55qE6IyD5Zu05YWs5byA,ending_public_partners⟧
#### B｜明确愿意确立恋爱关系，但希望暂时保持私人
旁白：电影票被留在两人之间，私人关系不写进公开复盘。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5piO56Gu5oS_5oSP56Gu56uL5oGL54ix5YWz57O777yM5L2G5biM5pyb5pqC5pe25L-d5oyB56eB5Lq6,ending_private_love⟧
#### C｜愿意继续了解，但此刻不确立恋爱或排他承诺
旁白：下一次见面仍需要重新询问，未确认的亲密没有被预支。
⟦OPT|C|set:authored~save-world-then-dinner-v1,intent~5oS_5oSP57un57ut5LqG6Kej77yM5L2G5q2k5Yi75LiN56Gu56uL5oGL54ix5oiW5o6S5LuW5om_6K-6,ending_take_time⟧
#### D｜明确只做朋友，或决定离开这段追求、保留独立生活
旁白：托尼收好电影票，把你的职业与私人决定分别记清。
⟦OPT|D|set:authored~save-world-then-dinner-v1,intent~5piO56Gu5Y-q5YGa5pyL5Y-L77yM5oiW5Yaz5a6a56a75byA6L-Z5q616L-95rGC44CB5L-d55WZ54us56uL55Sf5rS7,ending_own_life⟧
# ·
⟦IF|ending_public_partners⟧
旁白：托尼把准备发出的消息停在草稿，没有替你公布。
托尼：“这一次，先让你看。”
旁白：河面仍然安稳，下一次约会的地点留给两人商量。
⟦CG|hl_08|两张普通电影票与彼此等待的手，河岸灯光平稳，不替玩家决定牵手⟧
⟦/IF⟧
⟦IF|ending_private_love⟧
旁白：托尼关掉公开行程同步，把手机收进口袋。
托尼：“好。这件事，不需要全世界一起开会。”
旁白：电影开场前仍有一段路，可以聊任何不关乎世界末日的事。
⟦CG|hl_08|两张普通电影票与彼此等待的手，河岸灯光平稳，不替玩家决定牵手⟧
⟦/IF⟧
⟦IF|ending_take_time⟧
旁白：托尼把两张票分开收好，没有把沉默解释成同意。
托尼：“慢一点。不是倒计时。”
旁白：下次休息前，他仍会先问你的安排。
⟦/IF⟧
⟦IF|ending_own_life⟧
旁白：托尼为你让开通向街道的位置，合作合同没有被收回。
托尼：“谢谢你说清楚。我会做到。”
旁白：路灯照着不同方向的路。你的明天不需要借他的名字开始。
⟦/IF⟧
旁白：远处的灯亮着，新的生活从今晚继续。
