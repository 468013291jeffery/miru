# 星铃学院：三位灵兽选了我


⟦CHAR|布兰|m|32|m1|32岁，岩熊，前冠军组防护员|灰棕岩熊与宽肩棕发男子，旧伤在左掌；容易把牺牲误认成可靠⟧
⟦CHAR|洛恩|m|27|m1|27岁，赤尾狐，交换生|颊部白纹的红狐与红棕发、琥珀眼的青年；用轻佻遮掩对再次失信的恐惧⟧
⟦CHAR|莱昂|m|30|m1|30岁，金鬃狮，原冠军组队长|有金色鬃缘的狮子与金发成年男子，墨蓝练习服；习惯承担别人的决定⟧
⟦CHAR|瑟琳|f|25|f1|25岁，速度赛强敌|银金短发、珐琅式礼服制服；争资助也对莱昂有好感，愿承担举证成本⟧
⟦CHAR|薇娅|f|24|f1|24岁，药园与路线赛对手|黑卷发、暖金护目镜、剪裁工装；强在路线推演，讨厌贡献被夺走⟧
⟦CHAR|奥黛尔|f|49|f1|49岁，照护教师|银灰卷发、学院医护制服；能主持照护流程，不能代替学生签名⟧
⟦CHAR|艾琳|f|43|f1|43岁，赛事赞助顾问|栗发低髻、精致深蓝披肩；保住资助的动机真实，为隐瞒与重启承担责任⟧
⟦CHAR|奈芙|f|39|f1|39岁，灵界守钟人|深蓝卷发、淡银斗篷、双岸钟徽；负责灵界侧撤离与授权，掌握自身辖域的停手权⟧

# CHAPTER 1｜认养大厅最后一盏灯
⟦ORIENT|bg⟧
⟦SET|native_v2,authored~star-bell-academy-v1⟧

⟦GOAL|完成照护登记并安置受伤的岩熊|完成照护登记并安置受伤的岩熊⟧
⟦DONE|say|玩家对照护期限与拒绝权提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|bell_c01_fact|完成事实核验|⟧

# SCENE｜精灵学院认养厅
⟦BG|bg_bell_c01s01|%E7%B2%BE%E7%81%B5%E5%AD%A6%E9%99%A2%E8%AE%A4%E5%85%BB%E5%8E%85⟧
⟦TIME|%E7%AC%AC1%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧

旁白：你是艾拉，24岁，精灵学院的成年转学生。
旁白：要保住助学名额，你必须完成照护实修和年末双冠赛。
瑟琳：“你是来挑稀有品种，还是来收拾大家挑剩的麻烦？”


⟦MG|g_bell_c01_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜岩熊休养舍
⟦BG|bg_bell_c01s02|%E5%B2%A9%E7%86%8A%E4%BC%91%E5%85%BB%E8%88%8D⟧
⟦TIME|%E7%AC%AC1%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

奥黛尔：“他是成年灵裔，受限制术影响才维持熊形。先按医疗规则照护。”
旁白：岩熊把标有拒绝的木牌推过围栏。
旁白：隔离室有安静通道，公开认养台则能留下见证。
# CHOICE｜照护期限与拒绝权
#### A｜请医师见证后走安静通道
旁白：布兰先获得独立休养位，问询安排在复查后。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~6K-35Yy75biI6KeB6K-B5ZCO6LWw5a6J6Z2Z6YCa6YGT,quiet_den⟧
#### B｜在公开台把期限和退出条款读清
旁白：竞争组见证短期登记，公开簿保留条款和拒绝记录。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5Zyo5YWs5byA5Y-w5oqK5pyf6ZmQ5ZKM6YCA5Ye65p2h5qy-6K-75riF,public_den⟧
⟦SET|journey_group~quiet_den~public_den⟧
# ·

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜认养复核台
⟦BG|bg_bell_c01s03|%E8%AE%A4%E5%85%BB%E5%A4%8D%E6%A0%B8%E5%8F%B0⟧
⟦TIME|%E7%AC%AC1%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

旁白：兽医核查伤势。布兰看过临时照护条件，按下同意印记。
奥黛尔：“满七日复核，同一张表也能解除照护。”
旁白：名单旁有一条旧赛场记录，布兰的姓名被墨涂黑。
⟦SET|bell_c01_fact⟧


⟦MG|g_bell_c01_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 2｜岩熊把门从里面打开

⟦GOAL|验证岩熊为何失形并交还自主门钥|验证岩熊为何失形并交还自主门钥⟧
⟦DONE|say|玩家对公开或匿名申诉提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|bell_c02_fact|完成事实核验|⟧

# SCENE｜休养舍清晨
⟦BG|bg_bell_c02s01|%E4%BC%91%E5%85%BB%E8%88%8D%E6%B8%85%E6%99%A8⟧
⟦TIME|%E7%AC%AC2%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|quiet_den⟧
旁白：布兰先获得独立休养位，问询安排在复查后。
⟦/IF⟧
⟦IF|public_den⟧
旁白：竞争组见证短期登记，公开簿保留条款和拒绝记录。
⟦/IF⟧

旁白：布兰在复查后自行解除第一道限制，化作高大的成年男人。
布兰：“你昨晚把灯调暗了。以前别人只问我为什么不表演。”
旁白：他把遮住掌心的布解开，露出旧赛章印痕。


⟦MG|g_bell_c02_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜岩熊照护间
⟦BG|bg_bell_c02_training|%E5%B2%A9%E7%86%8A%E7%85%A7%E6%8A%A4%E9%97%B4⟧
⟦TIME|%E7%AC%AC2%E7%AB%A0%E4%B8%93%E9%A1%B9%E5%AE%9E%E4%BF%AE⟧
布兰：“别替我掀开窗。我想听雨，但受不了风铃。”
旁白：资质册第一格要记录他的偏好、一处不适与停下信号。
# CHOICE｜岩熊照护间的实修安排
#### A｜先按布兰意愿调整暖垫与铃声，再请他说明停手信号

⟦OPT|A|set:authored~star-bell-academy-v1,intent~5YWI5oyJ5biD5YWw5oSP5oS_6LCD5pW05pqW5Z6r5LiO6ZOD5aOw77yM5YaN6K-35LuW6K-05piO5YGc5omL5L-h5Y-3,care_bear⟧
#### B｜先休息或请有资格的同伴代班，另约补练

⟦OPT|B⟧
⟦SET|journey_group~care_bear⟧
# ·
⟦IF|care_bear⟧
旁白：布兰将复健时段写进照护册。布兰把停手铃交给你测试。
⟦ELSE⟧
旁白：岩熊照护间的这一项留到下次复测，值班组按现有授权接手。
⟦/IF⟧

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜医务室
⟦BG|bg_bell_c02s02|%E5%8C%BB%E5%8A%A1%E5%AE%A4⟧
⟦TIME|%E7%AC%AC2%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

布兰：“我曾给冠军组守门。出事那天，我拒绝了加赛。”
旁白：印痕与竞技设备同源，伤记录有鉴定章。
旁白：布兰能申请成年领伴资格，也能先恢复原职业。
⟦CG|hl_bell_02|旧赛章与新伤记录并排贴在窗边⟧

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜空练习廊
⟦BG|bg_bell_c02s03|%E7%A9%BA%E7%BB%83%E4%B9%A0%E5%BB%8A⟧
⟦TIME|%E7%AC%AC2%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

布兰：“谢谢你来。下次你敲门，我自己决定开不开。”
旁白：照护登记仍由医师管理，双方已各存一份。
# CHOICE｜公开或匿名申诉
#### A｜提交异常扣分复核，同时保留布兰匿名
旁白：扣分规则被暂存质疑，伤者隐私进入密封档案。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5o-Q5Lqk5byC5bi45omj5YiG5aSN5qC477yM5ZCM5pe25L-d55WZ5biD5YWw5Yy_5ZCN,bear_anonymous⟧
#### B｜经布兰明确同意共同具名申诉
旁白：布兰在复核簿上亲自签字，并保留撤回授权。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~57uP5biD5YWw5piO56Gu5ZCM5oSP5YWx5ZCM5YW35ZCN55Sz6K-J,bear_named⟧
⟦SET|journey_group~bear_anonymous~bear_named⟧
# ·
旁白：第一份训练表上，拒绝次数竟被记为扣分。
⟦SET|bell_c02_fact⟧


⟦MG|g_bell_c02_s4|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 3｜红狐答对了你的名字

⟦GOAL|查获误导线索并让红狐选择临时搭档|查获误导线索并让红狐选择临时搭档⟧
⟦DONE|say|玩家对路线证据与见证提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|bell_c03_fact|完成事实核验|⟧

# SCENE｜镜面药园
⟦BG|bg_bell_c03s01|%E9%95%9C%E9%9D%A2%E8%8D%AF%E5%9B%AD⟧
⟦TIME|%E7%AC%AC3%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧

薇娅：“靠追尾巴拿分的话，我昨晚就赢了。”
旁白：红狐叼来一张更正纸条，指向真正的药园出口。
旁白：它拒领预设奖励，用笔推回临时接应协议。


⟦MG|g_bell_c03_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜药园后台
⟦BG|bg_bell_c03s02|%E8%8D%AF%E5%9B%AD%E5%90%8E%E5%8F%B0⟧
⟦TIME|%E7%AC%AC3%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

洛恩：“洛恩。我不希望以后你喊一声‘宠物’，我就得回头。”
旁白：他成年已久，以交换生身份来核查失物。
旁白：纸条证明两组收到的路线图不同。
⟦CG|hl_bell_03|同一面镜子映出红狐转为红棕发成年男人⟧

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜器材分发室
⟦BG|bg_bell_c03s03|%E5%99%A8%E6%9D%90%E5%88%86%E5%8F%91%E5%AE%A4⟧
⟦TIME|%E7%AC%AC3%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

洛恩：“试搭档只限药园。出了门，你还可以觉得我讨厌。”
薇娅：“还有一份图没送到我队。署名写我的，我要一起查。”
# CHOICE｜路线证据与见证
#### A｜与洛恩同查并邀请薇娅独立见证
旁白：洛恩提供原件，薇娅记录发放偏差。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5LiO5rSb5oGp5ZCM5p-l5bm26YKA6K-36JaH5aiF54us56uL6KeB6K-B,fox_witness⟧
#### B｜将两份图交给校方，约洛恩另就失物单谈
旁白：校方接收路线证据，私人会面可另外定时。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5bCG5Lik5Lu95Zu-5Lqk57uZ5qCh5pa577yM57qm5rSb5oGp5Y-m5bCx5aSx54mp5Y2V6LCI,fox_private⟧
⟦SET|journey_group~fox_witness~fox_private⟧
# ·
旁白：发放记录确认路线差异，线索指向裁判校准台。
⟦SET|bell_c03_fact⟧


⟦MG|g_bell_c03_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 4｜狮子没有为谁跪下

⟦GOAL|稳定试炼出口并维持狮裔的自主资格|稳定试炼出口并维持狮裔的自主资格⟧
⟦DONE|say|玩家对暂停试炼与复核旧誓提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|bell_c04_fact|完成事实核验|⟧

# SCENE｜金穹试炼场
⟦BG|bg_bell_c04s01|%E9%87%91%E7%A9%B9%E8%AF%95%E7%82%BC%E5%9C%BA⟧
⟦TIME|%E7%AC%AC4%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|fox_witness⟧
旁白：洛恩提供原件，薇娅记录发放偏差。
⟦/IF⟧
⟦IF|fox_private⟧
旁白：校方接收路线证据，私人会面可另外定时。
⟦/IF⟧

瑟琳：“冠军组需要你留下。按旧誓，不能退赛。”
旁白：狮子避开召令，护住仍开着的门。
旁白：安全席可立即暂停演练，赛表会记录原因。


⟦MG|g_bell_c04_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜安全通廊
⟦BG|bg_bell_c04s02|%E5%AE%89%E5%85%A8%E9%80%9A%E5%BB%8A⟧
⟦TIME|%E7%AC%AC4%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

莱昂：“我是莱昂。退赛要求是我提的，替我撤回的人请出来。”
旁白：裁判复位通廊后，所有选手离开试炼场。
旁白：冠军组的旧誓缺少个人退出签名。
# CHOICE｜暂停试炼与复核旧誓
#### A｜支持暂停并以安全委员会复核旧誓
旁白：旧誓离开选手控制台，委员会公开受理。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5pSv5oyB5pqC5YGc5bm25Lul5a6J5YWo5aeU5ZGY5Lya5aSN5qC45pen6KqT,lion_safety⟧
#### B｜与瑟琳共同递交缺签原件并申请重签
旁白：队伍暂不加赛，所有成员收到独自确认的机会。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5LiO55Gf55Cz5YWx5ZCM6YCS5Lqk57y6562-5Y6f5Lu25bm255Sz6K-36YeN562-,lion_joint⟧
⟦SET|journey_group~lion_safety~lion_joint⟧
# ·
⟦CG|hl_bell_04|金光收拢为披短外衣的成年男人⟧

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜金穹空看台
⟦BG|bg_bell_c04s03|%E9%87%91%E7%A9%B9%E7%A9%BA%E7%9C%8B%E5%8F%B0⟧
⟦TIME|%E7%AC%AC4%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

瑟琳：“我不能让整个队失去资格。但这张缺签表我得交。”
莱昂：“如果你问我，谁能跟我搭档，我今天会自己答。”
旁白：他接受一次单项联合训练，赛季名册照程序另审。
⟦SET|bell_c04_fact⟧


⟦MG|g_bell_c04_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 5｜公开榜单上有两种分

⟦GOAL|辨认排行榜混淆并提交有效成绩|辨认排行榜混淆并提交有效成绩⟧
⟦DONE|say|玩家对实修计分依据提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|bell_c05_fact|完成事实核验|⟧

# SCENE｜晴庭训练区
⟦BG|bg_bell_c05s01|%E6%99%B4%E5%BA%AD%E8%AE%AD%E7%BB%83%E5%8C%BA⟧
⟦TIME|%E7%AC%AC5%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧

旁白：照护榜要求恢复与信任，观赛榜却只记戏剧效果。
薇娅：“再闪点光，全场会以为我们已经治好了他。”
布兰：“我愿意挡模拟碎片。想看我摔倒的人请买别场票。”


⟦MG|g_bell_c05_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜晴庭试盾墙
⟦BG|bg_bell_c05_training|%E6%99%B4%E5%BA%AD%E8%AF%95%E7%9B%BE%E5%A2%99⟧
⟦TIME|%E7%AC%AC5%E7%AB%A0%E4%B8%93%E9%A1%B9%E5%AE%9E%E4%BF%AE⟧
布兰：“我挡得住重一点的，前提是你帮我留出收盾时刻。”
旁白：一轮短盾、一轮间歇。看见砂线断开就要停试。
# CHOICE｜晴庭试盾墙的实修安排
#### A｜按砂线变化发出停手信号，确认布兰本人同意再完成短盾

⟦OPT|A|set:authored~star-bell-academy-v1,intent~5oyJ56CC57q_5Y-Y5YyW5Y-R5Ye65YGc5omL5L-h5Y-377yM56Gu6K6k5biD5YWw5pys5Lq65ZCM5oSP5YaN5a6M5oiQ55-t55u-,skill_bear⟧
#### B｜先休息或请有资格的同伴代班，另约补练

⟦OPT|B⟧
⟦SET|journey_group~skill_bear⟧
# ·
⟦IF|skill_bear⟧
旁白：布兰按约收盾，获得岩盾认证。下次可在撤离线接半程。
⟦ELSE⟧
旁白：晴庭试盾墙的这一项留到下次复测，值班组按现有授权接手。
⟦/IF⟧

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜训练记录台
⟦BG|bg_bell_c05s02|%E8%AE%AD%E7%BB%83%E8%AE%B0%E5%BD%95%E5%8F%B0⟧
⟦TIME|%E7%AC%AC5%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

洛恩：“看见没？他们用观众掌声填了恢复时长。”
旁白：真实训练完成，中途撤出的队员也签了记录。
旁白：裁判认可两套数据必须分列。
# CHOICE｜实修计分依据
#### A｜保留两榜并公布评价依据
旁白：观众仍可投人气，资格赛只采用可查的实修指标。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5L-d55WZ5Lik5qac5bm25YWs5biD6K-E5Lu35L6d5o2u,two_boards⟧
#### B｜要求旧成绩重新算分并给所有组申诉
旁白：重算公开进行，同一规则作用于所有组。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~6KaB5rGC5pen5oiQ57up6YeN5paw566X5YiG5bm257uZ5omA5pyJ57uE55Sz6K-J,recount_rank⟧
⟦SET|journey_group~two_boards~recount_rank⟧
# ·

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜阶梯广场
⟦BG|bg_bell_c05s03|%E9%98%B6%E6%A2%AF%E5%B9%BF%E5%9C%BA⟧
⟦TIME|%E7%AC%AC5%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

瑟琳：“凭人气我第一，凭安全流程你们更稳。下一轮再比。”
旁白：两榜正式拆开，你的组取得资格分。
旁白：有人向你的柜子塞了一张匿名违规举证通知。
⟦SET|bell_c05_fact⟧


⟦MG|g_bell_c05_s4|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 6｜模型走错了楼层

⟦GOAL|在图书塔训练里识别错误出口|在图书塔训练里识别错误出口⟧
⟦DONE|say|玩家对真门验证方法提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|bell_c06_fact|完成事实核验|⟧

# SCENE｜浮桥图书塔
⟦BG|bg_bell_c06s01|%E6%B5%AE%E6%A1%A5%E5%9B%BE%E4%B9%A6%E5%A1%94⟧
⟦TIME|%E7%AC%AC6%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|two_boards⟧
旁白：观众仍可投人气，资格赛只采用可查的实修指标。
⟦/IF⟧
⟦IF|recount_rank⟧
旁白：重算公开进行，同一规则作用于所有组。
⟦/IF⟧

洛恩：“幻象会给你最想看见的那扇门。我的门后有一张免罚单。”
薇娅：“我的门后站着我爸。我就知道是假的，他从不排队。”
旁白：出口识别须以队友复核和真实标记为依据。


⟦MG|g_bell_c06_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜图书塔听潮台
⟦BG|bg_bell_c06_training|%E5%9B%BE%E4%B9%A6%E5%A1%94%E5%90%AC%E6%BD%AE%E5%8F%B0⟧
⟦TIME|%E7%AC%AC6%E7%AB%A0%E4%B8%93%E9%A1%B9%E5%AE%9E%E4%BF%AE⟧
洛恩：“我会把假门敲得更好听。你选门之前先听它第二声。”
旁白：调低投影音量后，只有真门收到来自另一侧的回应。
# CHOICE｜图书塔听潮台的实修安排
#### A｜用第二声与另一名观察者的确认找出真门

⟦OPT|A|set:authored~star-bell-academy-v1,intent~55So56ys5LqM5aOw5LiO5Y-m5LiA5ZCN6KeC5a-f6ICF55qE56Gu6K6k5om-5Ye655yf6Zeo,skill_fox⟧
#### B｜先休息或请有资格的同伴代班，另约补练

⟦OPT|B⟧
⟦SET|journey_group~skill_fox⟧
# ·
⟦IF|skill_fox⟧
旁白：洛恩完成辨门认证，艾拉记下真正可跨界的回声。
⟦ELSE⟧
旁白：图书塔听潮台的这一项留到下次复测，值班组按现有授权接手。
⟦/IF⟧

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜缓冲平台
⟦BG|bg_bell_c06s02|%E7%BC%93%E5%86%B2%E5%B9%B3%E5%8F%B0⟧
⟦TIME|%E7%AC%AC6%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

旁白：错误方向的模拟计时停止，真实出口保持开放。
洛恩：“别问我能不能骗过它。你可以问，我愿不愿意跟你一起试。”
旁白：他停在你身侧，让你先开口选择分工。
# CHOICE｜真门验证方法
#### A｜先让全队口述标记再过真门
旁白：用时较长，记录表新增全员核验。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5YWI6K6p5YWo6Zif5Y-j6L-w5qCH6K6w5YaN6L-H55yf6Zeo,fox_team⟧
#### B｜分成两组验证门框并采用短路线
旁白：路线更短，每组都有能互相复核的人。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5YiG5oiQ5Lik57uE6aqM6K-B6Zeo5qGG5bm26YeH55So55-t6Lev57q_,fox_pairs⟧
⟦SET|journey_group~fox_team~fox_pairs⟧
# ·

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜登记柜台
⟦BG|bg_bell_c06s03|%E7%99%BB%E8%AE%B0%E6%9F%9C%E5%8F%B0⟧
⟦TIME|%E7%AC%AC6%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

旁白：两个组独立找到真门，复核路线通过。
薇娅：“我的路线少一步。你的解释让我队员少慌一次。”
旁白：评审的私人附注透露，初赛之后有人将继续锁形训练。
⟦SET|bell_c06_fact⟧


⟦MG|g_bell_c06_s4|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 7｜晚宴上不认主人

⟦GOAL|参加学院礼仪考核并自行决定舞伴|参加学院礼仪考核并自行决定舞伴⟧
⟦DONE|say|玩家对私人邀约与礼仪分开提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|bell_c07_fact|完成事实核验|⟧

# SCENE｜暖灯露台
⟦BG|bg_bell_c07s01|%E6%9A%96%E7%81%AF%E9%9C%B2%E5%8F%B0⟧
⟦TIME|%E7%AC%AC7%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧

布兰：“我只学了两种舞步。一种踩谁都算我输。”
洛恩：“我愿意让你选曲。输给慢歌不算丢脸。”
莱昂：“我来跳舞，不参加配对竞拍。”


⟦MG|g_bell_c07_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜舞厅边门
⟦BG|bg_bell_c07s02|%E8%88%9E%E5%8E%85%E8%BE%B9%E9%97%A8⟧
⟦TIME|%E7%AC%AC7%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

瑟琳：“我想邀莱昂。你有兴趣，我们都可以问他。”
薇娅：“我不跳。我想在乐队旁听完那首曲子。”
旁白：受邀的人可以拒绝，你也可以一个人去听音乐。
# CHOICE｜私人邀约与礼仪分开
#### A｜邀请玩家点名的一位成年同伴短舞
旁白：被邀者自主答复，拒绝则转听乐。共同起舞也只代表当下同意。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~6YKA6K-3546p5a6254K55ZCN55qE5LiA5L2N5oiQ5bm05ZCM5Ly055-t6Iie,dance_invite⟧
#### B｜独自听乐或与女性同学交谈
旁白：礼仪分按团队接待照记，你留有私人空间。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~54us6Ieq5ZCs5LmQ5oiW5LiO5aWz5oCn5ZCM5a2m5Lqk6LCI,dance_own⟧
⟦SET|journey_group~dance_invite~dance_own⟧
# ·
⟦IF|dance_invite⟧

⟦/IF⟧

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜独立露台
⟦BG|bg_bell_c07s03|%E7%8B%AC%E7%AB%8B%E9%9C%B2%E5%8F%B0⟧
⟦TIME|%E7%AC%AC7%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

旁白：礼仪考核只评团队互相介绍与接待，舞伴空栏也可通过。
奥黛尔：“这一届难得有人记得，舞会也是休息。”
旁白：匿名违规通知的署名暗纹与旧缰饰完全一致。
⟦SET|bell_c07_fact⟧


⟦MG|g_bell_c07_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 8｜被调包的契册

⟦GOAL|核验证据并赢得公开复议|核验证据并赢得公开复议⟧
⟦DONE|say|玩家对举证与隐私保护提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|bell_c08_fact|完成事实核验|⟧

# SCENE｜公开听证室
⟦BG|bg_bell_c08s01|%E5%85%AC%E5%BC%80%E5%90%AC%E8%AF%81%E5%AE%A4⟧
⟦TIME|%E7%AC%AC8%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|bear_anonymous⟧
旁白：扣分规则被暂存质疑，伤者隐私进入密封档案。
⟦/IF⟧
⟦IF|bear_named⟧
旁白：布兰在复核簿上亲自签字，并保留撤回授权。
⟦/IF⟧

艾琳：“资助方投诉，你在训练中强制三名灵裔留队。”
旁白：伪造件盖的是早已停用的旧赛章。
瑟琳：“我举报的是锁形训练，不是你的照护。我会出示回执。”


⟦MG|g_bell_c08_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜见证廊
⟦BG|bg_bell_c08s02|%E8%A7%81%E8%AF%81%E5%BB%8A⟧
⟦TIME|%E7%AC%AC8%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

布兰：“我来作证，是为我自己。”
洛恩：“签名是真的。内页被换，还有发放时间对不上。”
莱昂：“我有资格离开。请把这句话也记上。”
# CHOICE｜举证与隐私保护
#### A｜申请公开更正并遮盖医疗信息
旁白：赛场公告撤销指控，公开更正与密封原件分开。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~55Sz6K-35YWs5byA5pu05q2j5bm26YGu55uW5Yy755aX5L-h5oGv,audit_public⟧
#### B｜先封存个人证词，公开调查流程
旁白：参赛资格恢复，旧赛库存进入独立复核。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5YWI5bCB5a2Y5Liq5Lq66K-B6K-N77yM5YWs5byA6LCD5p-l5rWB56iL,audit_sealed⟧
⟦SET|journey_group~audit_public~audit_sealed⟧
# ·

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜旁听席出口
⟦BG|bg_bell_c08s03|%E6%97%81%E5%90%AC%E5%B8%AD%E5%87%BA%E5%8F%A3⟧
⟦TIME|%E7%AC%AC8%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

旁白：见证与原件经校方独立核实，指控撤销。
瑟琳：“我仍想赢你。今天的证据不必归我赢。”
旁白：伪造册的装订编号属于艾琳代管的旧赛库存。
⟦SET|bell_c08_fact⟧


⟦MG|g_bell_c08_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 9｜同行契约不是终身券

⟦GOAL|实习分工完成后解除临时照护对关系的影响|实习分工完成后解除临时照护对关系的影响⟧
⟦DONE|say|玩家对解除照护后的个人边界提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|bell_c09_fact|完成事实核验|⟧

# SCENE｜野外实习桥
⟦BG|bg_bell_c09s01|%E9%87%8E%E5%A4%96%E5%AE%9E%E4%B9%A0%E6%A1%A5⟧
⟦TIME|%E7%AC%AC9%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|lion_safety⟧
旁白：旧誓离开选手控制台，委员会公开受理。
⟦/IF⟧
⟦IF|lion_joint⟧
旁白：队伍暂不加赛，所有成员收到独自确认的机会。
⟦/IF⟧

旁白：桥边的幼年灵兽由专业监护员单独转运。
布兰：“我想亲手搭稳这段。做完它，我也算恢复工作了。”
莱昂：“我可以稳住光路。布兰的判断我不会代签。”


⟦MG|g_bell_c09_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜医务复核室
⟦BG|bg_bell_c09s02|%E5%8C%BB%E5%8A%A1%E5%A4%8D%E6%A0%B8%E5%AE%A4⟧
⟦TIME|%E7%AC%AC9%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

旁白：医疗处置交还专业人员，临时照护正式结束。
奥黛尔：“签照护和谈感情用的是两扇门，走出去再问。”
布兰：“那么下次，我想约你。以我自己的名字。”

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜金狮调息场
⟦BG|bg_bell_c09_training|%E9%87%91%E7%8B%AE%E8%B0%83%E6%81%AF%E5%9C%BA⟧
⟦TIME|%E7%AC%AC9%E7%AB%A0%E4%B8%93%E9%A1%B9%E5%AE%9E%E4%BF%AE⟧
莱昂：“全亮很容易。只亮需要的那一段，我练了两个月。”
旁白：连续照亮所有车道会累坏他。分段照明能给他回息。
# CHOICE｜金狮调息场的实修安排
#### A｜画出一段导向与一段回息区并请莱昂自选练习节奏

⟦OPT|A|set:authored~star-bell-academy-v1,intent~55S75Ye65LiA5q615a-85ZCR5LiO5LiA5q615Zue5oGv5Yy65bm26K-36I6x5piC6Ieq6YCJ57uD5Lmg6IqC5aWP,skill_lion⟧
#### B｜先休息或请有资格的同伴代班，另约补练

⟦OPT|B⟧
⟦SET|journey_group~skill_lion⟧
# ·
⟦IF|skill_lion⟧
旁白：莱昂完成导向认证，获得金径资格。
⟦ELSE⟧
旁白：金狮调息场的这一项留到下次复测，值班组按现有授权接手。
⟦/IF⟧

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜星池柳岸
⟦BG|bg_bell_c09s03|%E6%98%9F%E6%B1%A0%E6%9F%B3%E5%B2%B8⟧
⟦TIME|%E7%AC%AC9%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

洛恩：“我想被你看出来，也想允许你不选我。”
莱昂：“我会问你愿不愿意。比叫你宣誓难多了。”
旁白：三人均已能独立退出搭档协议，比赛名额互不绑定。
# CHOICE｜解除照护后的个人边界
#### A｜只确认实习职责，把私人答复留到赛后
旁白：实习签收生效，三份邀约保持各自的未决定状态。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5Y-q56Gu6K6k5a6e5Lmg6IGM6LSj77yM5oqK56eB5Lq6562U5aSN55WZ5Yiw6LWb5ZCO,independent_first⟧
#### B｜分别回应想了解的对象并可明确拒绝
旁白：仅记录玩家明确点名的对象与界限，其他人继续独立安排。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5YiG5Yir5Zue5bqU5oOz5LqG6Kej55qE5a-56LGh5bm25Y-v5piO56Gu5ouS57ud,personal_reply⟧
⟦SET|journey_group~independent_first~personal_reply⟧
# ·
⟦SET|bell_c09_fact⟧


⟦MG|g_bell_c09_s4|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 10｜女对手的一封信

⟦GOAL|与两位竞争者查清赞助方案和锁形事故|与两位竞争者查清赞助方案和锁形事故⟧
⟦DONE|say|玩家对独立审计方案提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|bell_c10_fact|完成事实核验|⟧

# SCENE｜瑟琳的筹备间
⟦BG|bg_bell_c10s01|%E7%91%9F%E7%90%B3%E7%9A%84%E7%AD%B9%E5%A4%87%E9%97%B4⟧
⟦TIME|%E7%AC%AC10%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|audit_public⟧
旁白：赛场公告撤销指控，公开更正与密封原件分开。
⟦/IF⟧
⟦IF|audit_sealed⟧
旁白：参赛资格恢复，旧赛库存进入独立复核。
⟦/IF⟧

瑟琳：“我需要冠军才能续资助。我也不想把我的队员押进去。”
旁白：旧赞助协议要求所有入围者接受统一力量计量。
旁白：第一个试测失败的名字正是布兰。


⟦MG|g_bell_c10_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜夜间档案室
⟦BG|bg_bell_c10s02|%E5%A4%9C%E9%97%B4%E6%A1%A3%E6%A1%88%E5%AE%A4⟧
⟦TIME|%E7%AC%AC10%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

薇娅：“艾琳没发明装备，她只是知道停机数据被藏在哪儿。”
旁白：原始安全告警与伪造库存单由不同人员双重签收。
旁白：艾琳正申请让旧装置重启作为决赛灯光系统。

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜往届纪念廊
⟦BG|bg_bell_c10s03|%E5%BE%80%E5%B1%8A%E7%BA%AA%E5%BF%B5%E5%BB%8A⟧
⟦TIME|%E7%AC%AC10%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

艾琳：“撤掉设备，会有十几个普通学生交不起学费。”
瑟琳：“那就改钱从哪来。别拿我们的人身自由贴账。”
# CHOICE｜独立审计方案
#### A｜和瑟琳共同交正式保护申请
旁白：双方赛后继续竞争，临时调措由学生会共同监督。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5ZKM55Gf55Cz5YWx5ZCM5Lqk5q2j5byP5L-d5oqk55Sz6K-3,rival_alliance⟧
#### B｜由薇娅独立提交审计，受影响队伍侧面见证
旁白：回避竞赛利益冲突，审计文本留双方证据。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~55Sx6JaH5aiF54us56uL5o-Q5Lqk5a6h6K6h77yM5Y-X5b2x5ZON6Zif5LyN5L6n6Z2i6KeB6K-B,rival_audit⟧
⟦SET|journey_group~rival_alliance~rival_audit⟧
# ·
旁白：校董批准分离资助与统一计量，旧装置使用仍待最终核验。
⟦SET|bell_c10_fact⟧


⟦MG|g_bell_c10_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 11｜她赢了一场

⟦GOAL|在双冠赛决赛第一轮取得资格并接受对手优势|在双冠赛决赛第一轮取得资格并接受对手优势⟧
⟦DONE|say|玩家对耗损与轮换提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|bell_c11_fact|完成事实核验|⟧

# SCENE｜银沙竞技场
⟦BG|bg_bell_c11s01|%E9%93%B6%E6%B2%99%E7%AB%9E%E6%8A%80%E5%9C%BA⟧
⟦TIME|%E7%AC%AC11%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|two_boards⟧
旁白：观众仍可投人气，资格赛只采用可查的实修指标。
⟦/IF⟧
⟦IF|recount_rank⟧
旁白：重算公开进行，同一规则作用于所有组。
⟦/IF⟧

旁白：莱昂自主选择发光时机，你负责队形和退场通告。
瑟琳：“你们配合很好。名字第一个，还得我先来写。”
旁白：她的队以更短时间完成路线，速度分确定领先。


⟦MG|g_bell_c11_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜考核后的药草温房
⟦BG|bg_bell_c11_training|%E8%80%83%E6%A0%B8%E5%90%8E%E7%9A%84%E8%8D%AF%E8%8D%89%E6%B8%A9%E6%88%BF⟧
⟦TIME|%E7%AC%AC11%E7%AB%A0%E4%B8%93%E9%A1%B9%E5%AE%9E%E4%BF%AE⟧
洛恩：“我想睡觉。为了赢说假话，听起来就很像以前的我。”
旁白：可以安排休息并复训一门，也可先退回备用保护岗。
# CHOICE｜考核后的药草温房的实修安排
#### A｜按三人的状态安排轮休和一次无负担补练

⟦OPT|A|set:authored~star-bell-academy-v1,intent~5oyJ5LiJ5Lq655qE54q25oCB5a6J5o6S6L2u5LyR5ZKM5LiA5qyh5peg6LSf5ouF6KGl57uD,rest_plan⟧
#### B｜先休息或请有资格的同伴代班，另约补练

⟦OPT|B⟧
⟦SET|journey_group~rest_plan⟧
# ·
⟦IF|rest_plan⟧
旁白：疲劳记录结清。缺认证者可在第十五章与外援并行复测。
⟦ELSE⟧
旁白：考核后的药草温房的这一项留到下次复测，值班组按现有授权接手。
⟦/IF⟧

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜计分雨廊
⟦BG|bg_bell_c11s02|%E8%AE%A1%E5%88%86%E9%9B%A8%E5%BB%8A⟧
⟦TIME|%E7%AC%AC11%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

薇娅：“你想追分可以。先别把力气借给坏掉的设备。”
布兰：“我还能继续。但你要问我愿不愿意，不是只问能不能。”
旁白：防护项允许重新分工，不允许隐瞒耗损。
# CHOICE｜耗损与轮换
#### A｜保住防护强项并公布完整耗损
旁白：资格分与耗损表一起提交，队友保留决赛恢复时间。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5L-d5L2P6Ziy5oqk5by66aG55bm25YWs5biD5a6M5pW06ICX5o2f,keep_guard⟧
#### B｜轮换队员，用备用方案追回部分精度分
旁白：精度成绩稳住，布兰由本人选择休息。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~6L2u5o2i6Zif5ZGY77yM55So5aSH55So5pa55qGI6L-95Zue6YOo5YiG57K-5bqm5YiG,rotate_guard⟧
⟦SET|journey_group~keep_guard~rotate_guard⟧
# ·

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜候场间
⟦BG|bg_bell_c11s03|%E5%80%99%E5%9C%BA%E9%97%B4⟧
⟦TIME|%E7%AC%AC11%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

旁白：瑟琳领到速度项第一，你的队凭防护得分进入总评。
奥黛尔：“优秀从来不只记一列，你们都晋级了。”
旁白：退役设备的状态灯在后台亮了，启动来源不在赛程内。
⟦SET|bell_c11_fact⟧


⟦MG|g_bell_c11_s4|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 12｜星门倒过来了

⟦GOAL|停赛疏散并找出替代路径|停赛疏散并找出替代路径⟧
⟦DONE|say|玩家对疏散分工提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|bell_c12_fact|完成事实核验|⟧

# SCENE｜赛场外环
⟦BG|bg_bell_c12s01|%E8%B5%9B%E5%9C%BA%E5%A4%96%E7%8E%AF⟧
⟦TIME|%E7%AC%AC12%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|keep_guard⟧
旁白：资格分与耗损表一起提交，队友保留决赛恢复时间。
⟦/IF⟧
⟦IF|rotate_guard⟧
旁白：精度成绩稳住，布兰由本人选择休息。
⟦/IF⟧

艾琳：“我只重新接了灯光链路。它开始对所有灵裔读数。”
旁白：关闭总闸会同时熄掉疏散导引，备用灯已获准启用。
莱昂：“给我一句明确需要做的事。想救你的冲动可以排第二。”


⟦MG|g_bell_c12_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜旧塔分流层
⟦BG|bg_bell_c12s02|%E6%97%A7%E5%A1%94%E5%88%86%E6%B5%81%E5%B1%82⟧
⟦TIME|%E7%AC%AC12%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

布兰：“我撑住这一边。不能动的时候，我会告诉你。”
洛恩：“我找到真门了。先让另一组再摸一次门框。”
旁白：复核显示备用出口在向外开，旧参赛者已撤离器材区。
⟦CG|hl_bell_12|灰熊在防护区承托光幕，红狐沿壁寻找真门⟧

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜星门值守台
⟦BG|bg_bell_c12s03|%E6%98%9F%E9%97%A8%E5%80%BC%E5%AE%88%E5%8F%B0⟧
⟦TIME|%E7%AC%AC12%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

瑟琳：“我先交人，再交分。谁缺席？”
旁白：两队报告一致，疏散点完成全部编号核验。
旁白：星门仍误读学院的照护网，最终隔离须取两份独立授权。
# CHOICE｜疏散分工
#### A｜先安排瑟琳带队去外院，你留守授权台
旁白：现场名单及时交给外院，你接收隔离审签。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5YWI5a6J5o6S55Gf55Cz5bim6Zif5Y675aSW6Zmi77yM5L2g55WZ5a6I5o6I5p2D5Y-w,gate_station⟧
#### B｜自己护送外院接诊，由瑟琳留守授权台
旁白：外院确认人员全齐，瑟琳依法接收审签。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~6Ieq5bex5oqk6YCB5aSW6Zmi5o6l6K-K77yM55Sx55Gf55Cz55WZ5a6I5o6I5p2D5Y-w,gate_yard⟧
⟦SET|journey_group~gate_station~gate_yard⟧
# ·
⟦SET|bell_c12_fact⟧


⟦MG|g_bell_c12_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 13｜三个人的停手权

⟦GOAL|使用各自独立的能力关闭星门误读|使用各自独立的能力关闭星门误读⟧
⟦DONE|say|玩家对停止条件与复盘提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|bell_c13_fact|完成事实核验|⟧

# SCENE｜备用通廊
⟦BG|bg_bell_c13s01|%E5%A4%87%E7%94%A8%E9%80%9A%E5%BB%8A⟧
⟦TIME|%E7%AC%AC13%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|gate_station⟧
旁白：现场名单及时交给外院，你接收隔离审签。
⟦/IF⟧
⟦IF|gate_yard⟧
旁白：外院确认人员全齐，瑟琳依法接收审签。
⟦/IF⟧

布兰：“再撑一次可以，超过约定就换第三梯队。”
洛恩：“那我把假门的回响剪掉。真门留下。”
莱昂：“我会等两边都明确，无人留在危险区。”


⟦MG|g_bell_c13_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜隔离授权台
⟦BG|bg_bell_c13s02|%E9%9A%94%E7%A6%BB%E6%8E%88%E6%9D%83%E5%8F%B0⟧
⟦TIME|%E7%AC%AC13%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

旁白：受影响者代表同意隔离，值守方确认备用指引有效。
奥黛尔：“你可以下达隔离，同伴各自确认安全才动作。”
旁白：学院抢险组同时回报旧照护记录已脱离误读。

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜星池观测楼
⟦BG|bg_bell_c13s03|%E6%98%9F%E6%B1%A0%E8%A7%82%E6%B5%8B%E6%A5%BC⟧
⟦TIME|%E7%AC%AC13%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

旁白：星门停止读取临时照护印形，备用引导正常。
薇娅：“看，停赛以后我们反而交了一张最好看的成绩单。”
# CHOICE｜停止条件与复盘
#### A｜隔离后完成现场复盘再恢复训练
旁白：布兰等人的停手权写入新制度，参与者取得实际工时记录。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~6ZqU56a75ZCO5a6M5oiQ546w5Zy65aSN55uY5YaN5oGi5aSN6K6t57uD,gate_review⟧
#### B｜委托独立组复盘，优先接回受惊灵兽
旁白：学院恢复照护秩序，完整证据交由独立小组核对。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5aeU5omY54us56uL57uE5aSN55uY77yM5LyY5YWI5o6l5Zue5Y-X5oOK54G15YW9,gate_rehab⟧
⟦SET|journey_group~gate_review~gate_rehab⟧
# ·
旁白：学院端恢复。下一声钟来自灵界，敲过一次就断了。
⟦SET|bell_c13_fact⟧


⟦MG|g_bell_c13_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 14｜敲钟的人在另一边

⟦GOAL|与灵界守钟人互报损伤并建立双界回声定位|与灵界守钟人互报损伤并建立双界回声定位⟧
⟦DONE|say|玩家对两岸分流与渡村意愿提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|bell_c14_fact|完成事实核验|⟧

# SCENE｜星池背面
⟦BG|bg_bell_c16s01|%E6%98%9F%E6%B1%A0%E8%83%8C%E9%9D%A2⟧
⟦TIME|%E7%AC%AC14%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|gate_review⟧
旁白：布兰等人的停手权写入新制度，参与者取得实际工时记录。
⟦/IF⟧
⟦IF|gate_rehab⟧
旁白：学院恢复照护秩序，完整证据交由独立小组核对。
⟦/IF⟧

旁白：学院止住了误读。原有裂缝仍把灵界河水吸进星门。
奈芙：“我们有一座渡村被水隔开了。请先听完，再替我们选路。”
洛恩：“幻象能学声音，学不出你上一声敲钟时的回音。”


⟦MG|g_bell_c14_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜折光石码头
⟦BG|bg_bell_c16s02|%E6%8A%98%E5%85%89%E7%9F%B3%E7%A0%81%E5%A4%B4⟧
⟦TIME|%E7%AC%AC14%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

旁白：两岸各报一个既定地标。你接过两份互不相同的记录。
洛恩：“我可用回声找活路。若你没练过，带薇娅来做第二核。”
旁白：奈芙确认真实路线，灵界护送队准备接应。
⟦CG|hl_bell_16|一真一假的渡口灯隔着暗河交替闪动⟧

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜灵界第一渡村
⟦BG|bg_bell_c16s03|%E7%81%B5%E7%95%8C%E7%AC%AC%E4%B8%80%E6%B8%A1%E6%9D%91⟧
⟦TIME|%E7%AC%AC14%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

奈芙：“有人愿意来学院避险。有人要留在熟悉的高地。”
布兰：“我可以护送第一组。你问人，我问脚下的桥。”
# CHOICE｜两岸分流与渡村意愿
#### A｜与奈芙同编两岸分流名单，接收愿意跨界的人
旁白：学院开放临时客房，奈芙负责本界同意与登记。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5LiO5aWI6IqZ5ZCM57yW5Lik5bK45YiG5rWB5ZCN5Y2V77yM5o6l5pS25oS_5oSP6Leo55WM55qE5Lq6,realm_receive⟧
#### B｜先替灵界开往高地的路线，学院保留跨界通道
旁白：灵界队护送大部分人去高地，自愿跨界者另登记。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5YWI5pu_54G155WM5byA5b6A6auY5Zyw55qE6Lev57q_77yM5a2m6Zmi5L-d55WZ6Leo55WM6YCa6YGT,realm_highground⟧
⟦SET|journey_group~realm_receive~realm_highground⟧
# ·
旁白：河面退开一瞬，露出两界共用的旧钟根。
⟦SET|bell_c14_fact⟧


⟦MG|g_bell_c14_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 15｜月下三门合练

⟦GOAL|复测三门接替和艾拉的界线修炼|复测三门接替和艾拉的界线修炼⟧
⟦DONE|say|玩家对三门接替与界线提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|bell_c15_fact|完成事实核验|⟧

# SCENE｜学院返照庭
⟦BG|bg_bell_c17s01|%E5%AD%A6%E9%99%A2%E8%BF%94%E7%85%A7%E5%BA%AD⟧
⟦TIME|%E7%AC%AC15%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|realm_receive⟧
旁白：学院开放临时客房，奈芙负责本界同意与登记。
⟦/IF⟧
⟦IF|realm_highground⟧
旁白：灵界队护送大部分人去高地，自愿跨界者另登记。
⟦/IF⟧

布兰：“石盾可以分两次交给别人。手抖一下，就退一步。”
旁白：共阵需要护行、辨门和导向同时交接。
瑟琳：“我接岩盾后的空档。谁受不住就说，秒表我关了。”


⟦MG|g_bell_c15_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜灵界回声台
⟦BG|bg_bell_c17s02|%E7%81%B5%E7%95%8C%E5%9B%9E%E5%A3%B0%E5%8F%B0⟧
⟦TIME|%E7%AC%AC15%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

洛恩：“你先听第二声。只有它从灵界真正传回来。”
旁白：你面前有历次辨声记录，也可以请薇娅独立对照。
薇娅：“没练过这一步，我能复核。你来判断哪扇退场门一直保留。”
⟦IF|skill_bear⟧
旁白：岩盾认证已在册，可由本人复测后担任主站。
⟦ELSE⟧
旁白：岩盾站缺个人认证，先排熟练组，也可以在这里补练。
⟦/IF⟧
⟦IF|skill_fox⟧
旁白：回声辨门认证已在册，可由本人复测后担任主站。
⟦ELSE⟧
旁白：回声辨门站缺个人认证，先排熟练组，也可以在这里补练。
⟦/IF⟧
⟦IF|skill_lion⟧
旁白：金径认证已在册，可由本人复测后担任主站。
⟦ELSE⟧
旁白：金径站缺个人认证，先排熟练组，也可以在这里补练。
⟦/IF⟧

⟦CG|hl_bell_17|手指触过石面，回声一快一慢从两端抵达⟧

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜双界钟架
⟦BG|bg_bell_c17s03|%E5%8F%8C%E7%95%8C%E9%92%9F%E6%9E%B6⟧
⟦TIME|%E7%AC%AC15%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

莱昂：“你画界线，我沿界线照过去。两边都要有人接光。”
奈芙：“护送名册和光路都已标好。最后确认撤退与接替。”
# CHOICE｜三门接替与界线
#### A｜由已通过复测的伙伴主站，双界班组轮换
旁白：实际解锁的技能进入主站，瑟琳与奈芙接替过载者。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~55Sx5bey6YCa6L-H5aSN5rWL55qE5LyZ5Ly05Li756uZ77yM5Y-M55WM54-t57uE6L2u5o2i,guard_direct⟧
#### B｜由两岸熟练守望组担任主站，你负责界线和编排
旁白：团队采用协作站位，训练不足的伙伴负责传讯和停手复核。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~55Sx5Lik5bK454af57uD5a6I5pyb57uE5ouF5Lu75Li756uZ77yM5L2g6LSf6LSj55WM57q_5ZKM57yW5o6S,guard_rotate⟧
⟦SET|journey_group~guard_direct~guard_rotate⟧
# ·
旁白：钟架复核通过，裂缝下一次反涌将在黎明。
⟦SET|bell_c15_fact⟧


⟦MG|g_bell_c15_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 16｜学院与灵界的同一声钟

⟦GOAL|完成双界隔潮并证明双方拥有停手权|完成双界隔潮并证明双方拥有停手权⟧
⟦DONE|say|玩家对双界停手与隔潮提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|bell_c16_fact|完成事实核验|⟧

# SCENE｜灵界潮岸
⟦BG|bg_bell_c18s01|%E7%81%B5%E7%95%8C%E6%BD%AE%E5%B2%B8⟧
⟦TIME|%E7%AC%AC16%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|guard_direct⟧
旁白：实际解锁的技能进入主站，瑟琳与奈芙接替过载者。
⟦/IF⟧
⟦IF|guard_rotate⟧
旁白：团队采用协作站位，训练不足的伙伴负责传讯和停手复核。
⟦/IF⟧

奈芙：“灵界十二人已撤到高地，最后一队走学院通道。”
布兰：“半程一个交接位。听见铃再换人。”
旁白：两岸都保有自己的退出点，学院通道暂不关闭。
⟦IF|guard_direct⟧
旁白：通过复测的伙伴进入各自主站，其余站位由两岸守望组补齐。
⟦ELSE⟧
旁白：两岸熟练组守住主站，三位伙伴负责复核、支援和交接。
⟦/IF⟧


⟦MG|g_bell_c16_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜星铃学院中庭
⟦BG|bg_bell_c18s02|%E6%98%9F%E9%93%83%E5%AD%A6%E9%99%A2%E4%B8%AD%E5%BA%AD⟧
⟦TIME|%E7%AC%AC16%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

洛恩：“那扇喊你名字的门是假的。真门没有声音。”
莱昂：“两岸都确认以后，主站才会把金光落到界线上。”
旁白：你核对两端清点和停手暗号，再发布最后一轮合阵。
⟦CG|hl_bell_18|学员沿地面金线撤离，远端真门单独亮起⟧

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜星铃交界塔
⟦BG|bg_bell_c18s03|%E6%98%9F%E9%93%83%E4%BA%A4%E7%95%8C%E5%A1%94⟧
⟦TIME|%E7%AC%AC16%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

奈芙：“我这边能撤，也能停。灵界同意合阵。”
奥黛尔：“学院同意。你的界线准备好了，等你给两岸信号。”
# CHOICE｜双界停手与隔潮
#### A｜与灵界共同保留白天开放的渡口
旁白：双界各保留一把管理钥匙，开放与暂停都要两岸复核。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5LiO54G155WM5YWx5ZCM5L-d55WZ55m95aSp5byA5pS-55qE5rih5Y-j,covenant_crossing⟧
#### B｜先休养一季，只保留医护和通信通道
旁白：两岸共同安排修缮，普通通行随复查逐步恢复。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5YWI5LyR5YW75LiA5a2j77yM5Y-q5L-d55WZ5Yy75oqk5ZKM6YCa5L-h6YCa6YGT,covenant_recovery⟧
⟦SET|journey_group~covenant_crossing~covenant_recovery⟧
# ·
旁白：星门合拢到可双向管理的宽度，学院灯和灵界渡灯依次点亮。

⟦SET|bell_c16_fact⟧


⟦MG|g_bell_c16_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 17｜两座奖杯

⟦GOAL|在不同评分规则下领取荣誉并完成实修交接|在不同评分规则下领取荣誉并完成实修交接⟧
⟦DONE|say|玩家对获奖后的去向提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|bell_c17_fact|完成事实核验|⟧

# SCENE｜拱顶授勋台
⟦BG|bg_bell_c14s01|%E6%8B%B1%E9%A1%B6%E6%8E%88%E5%8B%8B%E5%8F%B0⟧
⟦TIME|%E7%AC%AC17%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|covenant_crossing⟧
旁白：双界各保留一把管理钥匙，开放与暂停都要两岸复核。
⟦/IF⟧
⟦IF|covenant_recovery⟧
旁白：两岸共同安排修缮，普通通行随复查逐步恢复。
⟦/IF⟧

奥黛尔：“速度杯给瑟琳队。守护奖章给艾拉队。”
旁白：你的助学名额通过独立复核，成绩取自照护和团队实修。
瑟琳：“下一届我会把安全分也练上去。你要不要来当陪练？”


⟦MG|g_bell_c17_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜资助复核台
⟦BG|bg_bell_c14s02|%E8%B5%84%E5%8A%A9%E5%A4%8D%E6%A0%B8%E5%8F%B0⟧
⟦TIME|%E7%AC%AC17%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

旁白：艾琳停任赛事顾问，继续接受调查并移交预算。
薇娅：“我把新预算抄了十份。有人当它是限量发行吗？”
旁白：灵裔伙伴与同学分别得到贡献署名。
⟦CG|hl_bell_14|公开资助新规和正式责任报告放在领奖区外⟧

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜奖后庭院
⟦BG|bg_bell_c14s03|%E5%A5%96%E5%90%8E%E5%BA%AD%E9%99%A2⟧
⟦TIME|%E7%AC%AC17%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

布兰：“我想和你一起守下一季的雪。”
洛恩：“我订了一张能改签的车票。你可以告诉我哪天想走。”
莱昂：“我会很高兴听到你说愿意。你也可以说还早。”
# CHOICE｜获奖后的去向
#### A｜接受奖章并组建面向全院的开放照护班
旁白：学院公布轮值，三位同伴可自愿参与。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5o6l5Y-X5aWW56ug5bm257uE5bu66Z2i5ZCR5YWo6Zmi55qE5byA5pS-54Wn5oqk54-t,award_open_clinic⟧
#### B｜接受奖章并留出毕业实习或休整时间
旁白：奖学金与嘉奖保留，你按个人计划安排下一季。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5o6l5Y-X5aWW56ug5bm255WZ5Ye65q-V5Lia5a6e5Lmg5oiW5LyR5pW05pe26Ze0,award_own_clinic⟧
⟦SET|journey_group~award_open_clinic~award_own_clinic⟧
# ·
⟦SET|bell_c17_fact⟧


⟦MG|g_bell_c17_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 18｜星铃为谁响

⟦GOAL|亲口决定恋爱进度与自己的学院未来|亲口决定恋爱进度与自己的学院未来⟧
⟦DONE|say|玩家对邀约对象或独立计划提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|bell_c18_fact|完成事实核验|⟧

# SCENE｜清晨训练场
⟦BG|bg_bell_c15s01|%E6%B8%85%E6%99%A8%E8%AE%AD%E7%BB%83%E5%9C%BA⟧
⟦TIME|%E7%AC%AC18%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|award_open_clinic⟧
旁白：学院公布轮值，三位同伴可自愿参与。
⟦/IF⟧
⟦IF|award_own_clinic⟧
旁白：奖学金与嘉奖保留，你按个人计划安排下一季。
⟦/IF⟧

瑟琳：“这局你拿奖。下局我照样争第一。”
薇娅：“我给你们留了两条赛道，不会再抄错地图。”
旁白：你可留校训练，申请实习，也可暂不作长期承诺。
⟦IF|covenant_crossing⟧
旁白：白天的渡口排起短队，学院与灵界各有一人值守。
⟦ELSE⟧
旁白：渡口暂留医护与通信。两岸守望组在修缮图上标下下一次复查日。
⟦/IF⟧


⟦MG|g_bell_c18_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜星池回廊
⟦BG|bg_bell_c15s02|%E6%98%9F%E6%B1%A0%E5%9B%9E%E5%BB%8A⟧
⟦TIME|%E7%AC%AC18%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

旁白：你可以点名一位接受邀约、慢慢了解，或让关系停在同伴。
莱昂：“我想听的是你准备好说的答案。”
旁白：由你选择是否约对方到私人会面场，奖章随你带走。
# CHOICE｜邀约对象或独立计划
#### A｜明确约一位成年化形同伴确认恋爱意愿
旁白：得到对方确认后才进入对应恋爱尾声，身体接触另行确认。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5piO56Gu57qm5LiA5L2N5oiQ5bm05YyW5b2i5ZCM5Ly056Gu6K6k5oGL54ix5oSP5oS_,bond_romance_intent⟧
#### B｜暂缓关系或选择独立毕业计划
旁白：同伴尊重你说明的界限，学业与守护奖照常兑现。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5pqC57yT5YWz57O75oiW6YCJ5oup54us56uL5q-V5Lia6K6h5YiS,bond_own_way⟧
⟦SET|journey_group~bond_romance_intent~bond_own_way⟧
# ·
⟦CG|hl_bell_15|三扇通向不同庭院的门并排敞开⟧

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜学院门前
⟦BG|bg_bell_c15s03|%E5%AD%A6%E9%99%A2%E9%97%A8%E5%89%8D⟧
⟦TIME|%E7%AC%AC18%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

奥黛尔：“两界守望站都向你发来邀请。学院留了见习导师位。”
旁白：你拿到通知书、课程钥和留有休息日的日历。
旁白：渡口亮起来自两界的灯。你可以守一岸，也可以教下一届。
⟦SET|bell_c18_fact⟧

⟦MG|g_bell_c18_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦SET|journey_ending_offer⟧
⟦FREE|请点名希望继续了解的人、暂缓关系，或选择独行；关系与学业职业分别结算。⟧