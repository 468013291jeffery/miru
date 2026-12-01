# 下一站，别替我决定


⟦CHAR|诺亚|m|36|m1|36岁，美国人，修车师、共同养育女儿的父亲|宽肩、深金短发、靛蓝工装；有话少、替人多做一步的习惯，学会先问⟧
⟦CHAR|马特奥|m|30|m1|30岁，墨西哥人，纪录片摄影师|黑卷发、暖棕皮肤、旧帆布夹克；争取真实镜头，也愿意为不拍付出代价⟧
⟦CHAR|贾斯珀|m|28|m1|28岁，爱尔兰人，巡演贝斯手兼音响维修|铜棕碎发、黑丝绒演出夹克；拿幽默遮住失约史，开始给出具体日程⟧
⟦CHAR|西拉斯|m|34|m1|34岁，加拿大人，山地志愿救援员兼林业技术员|深褐寸发、橄榄绿防雨衣；擅长让别人停下，自己也得学着交班⟧
⟦CHAR|朱利安|m|37|m1|37岁，法国人，海岸渡船船长|黑发带少许灰、藏蓝防风短外套；习惯靠班表掌控生活，学会给改期和重逢留余地⟧
⟦CHAR|艾达|f|58|f1|58岁，美国人，受访者与社区档案志愿者|银发、红色雨衣；保留撤回与再授权的权利⟧

# CHAPTER 1｜旧车只租单程
⟦ORIENT|bg⟧
⟦SET|native_v2,authored~dont-pick-my-next-stop-v1⟧

⟦GOAL|确认上路条件并保住十七号社区电台的交付机会|确认上路条件并保住十七号社区电台的交付机会⟧
⟦DONE|say|玩家对路费与乘车边界提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|road_c01_fact|完成事实核验|⟧

# SCENE｜租车棚·加州外缘
⟦BG|bg_road_c01s01|%E7%A7%9F%E8%BD%A6%E6%A3%9A%C2%B7%E5%8A%A0%E5%B7%9E%E5%A4%96%E7%BC%98⟧
⟦TIME|%E7%AC%AC1%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧

诺亚：“你订的是海景。合同没说海在哪一边。”
旁白：你是艾薇，29岁，独立电台主持人。
旁白：姨妈留下了一车口述录音。你答应主持十七号电台最后一期直播。
旁白：周日晚八点前，获授权的录音才能赶上电台告别直播。


⟦MG|g_road_c01_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜维修坑
⟦BG|bg_road_c01s02|%E7%BB%B4%E4%BF%AE%E5%9D%91⟧
⟦TIME|%E7%AC%AC1%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

诺亚：“换胎会晚走两小时。旧胎我不会签字放行。”
旁白：你的预算够换胎和第一夜住宿，留不出第二笔大开支。
诺亚：“我去盐谷给女儿送东西。如果你愿意，可以分担油费。”
# CHOICE｜路费与乘车边界
#### A｜换胎并接受诺亚分摊至盐谷
旁白：分摊保住一晚住宿费，同行范围只到盐谷。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~5o2i6IOO5bm25o6l5Y-X6K-65Lqa5YiG5pGK6Iez55uQ6LC3,share_noah⟧
#### B｜换胎并自付，按各自路线到盐谷
旁白：住宿改为合规营地，诺亚保留自己的车与行程。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~5o2i6IOO5bm26Ieq5LuY77yM5oyJ5ZCE6Ieq6Lev57q_5Yiw55uQ6LC3,solo_first⟧
⟦SET|journey_group~share_noah~solo_first⟧
# ·

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜旧便利站
⟦BG|bg_road_c01s03|%E6%97%A7%E4%BE%BF%E5%88%A9%E7%AB%99⟧
⟦TIME|%E7%AC%AC1%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

旁白：新胎装好。柜台上有一张受访者寄来的撤回单。
诺亚：“所以这车真正值钱的，是后备箱那堆塑料？”
旁白：撤回单的编号在褪色处断掉，下一站盐谷有人留了底联。
⟦SET|road_c01_fact⟧


⟦MG|g_road_c01_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 2｜追上来的修车人

⟦GOAL|确认录音归属和撤回请求|确认录音归属和撤回请求⟧
⟦DONE|say|玩家对撤回单与原录音提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|road_c02_fact|完成事实核验|⟧

# SCENE｜盐谷加油站
⟦BG|bg_road_c02s01|%E7%9B%90%E8%B0%B7%E5%8A%A0%E6%B2%B9%E7%AB%99⟧
⟦TIME|%E7%AC%AC2%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|share_noah⟧
旁白：分摊保住一晚住宿费，同行范围只到盐谷。
⟦/IF⟧
⟦IF|solo_first⟧
旁白：住宿改为合规营地，诺亚保留自己的车与行程。
⟦/IF⟧

诺亚：“我追的是账本。这本签了字，得交给你。”
旁白：他从修车铺赶到约好的公共站点，先把账本交给你。
旁白：撤回单编号指向一盘母女录音。


⟦MG|g_road_c02_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜露天球场
⟦BG|bg_road_c02s02|%E9%9C%B2%E5%A4%A9%E7%90%83%E5%9C%BA⟧
⟦TIME|%E7%AC%AC2%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

旁白：诺亚把鞋递给女儿，又把迟到原因告诉她。
诺亚：“以前我都说路太远。今天确实是我出发太晚。”
旁白：他转身去赴家人的约，把回城时刻写在自己的手机上。

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜旧邮务所
⟦BG|bg_road_c02s03|%E6%97%A7%E9%82%AE%E5%8A%A1%E6%89%80⟧
⟦TIME|%E7%AC%AC2%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

艾达：“我撤回我的声音，也得通知我女儿。我们俩都签过。”
# CHOICE｜撤回单与原录音
#### A｜封存涉事原件并请母女分别确认
旁白：艾达签下撤回回执，未获授权的部分从节目单剔除。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~5bCB5a2Y5raJ5LqL5Y6f5Lu25bm26K-35q-N5aWz5YiG5Yir56Gu6K6k,ada_signed⟧
#### B｜整盘先退出节目，另征艾达的新访谈
旁白：旧声带保持封存，新访谈须另外签署播出授权。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~5pW055uY5YWI6YCA5Ye66IqC55uu77yM5Y-m5b6B6Im-6L6-55qE5paw6K6_6LCI,ada_new⟧
⟦SET|journey_group~ada_signed~ada_new⟧
# ·
旁白：艾达同意给出编号，等女儿另行回复。
旁白：封存那段录音后，档案表还剩一处监护记录缺页。
⟦SET|road_c02_fact⟧
⟦CG|hl_road_02|半叠授权单和红色封存袋放在空柜台上⟧


⟦MG|g_road_c02_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 3｜他在追一班没有他的车

⟦GOAL|为暴风雨前的路线换乘核实信息|为暴风雨前的路线换乘核实信息⟧
⟦DONE|say|玩家对核验封路的依据提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|road_c03_fact|完成事实核验|⟧

# SCENE｜戈壁候车站
⟦BG|bg_road_c03s01|%E6%88%88%E5%A3%81%E5%80%99%E8%BD%A6%E7%AB%99⟧
⟦TIME|%E7%AC%AC3%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧

马特奥：“我错过一班车。它甚至不是我买票的那班。”
旁白：他是自由纪录片摄影师，下一站约好了拍县集市。
旁白：现场巴士刚停运，你的车有空位，但他的摄影需要单独授权。
# CHOICE｜核验封路的依据
#### A｜允许马特奥同行，只授权拍风景
旁白：他把镜头朝窗外，私人语音和车牌退出拍摄范围。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~5YWB6K646ams54m55aWl5ZCM6KGM77yM5Y-q5o6I5p2D5ouN6aOO5pmv,landscape_only⟧
#### B｜接受分开抵达并交换公开路况
旁白：马特奥搭获准运营的集市车辆，你先完成路线核验。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~5o6l5Y-X5YiG5byA5oq16L6-5bm25Lqk5o2i5YWs5byA6Lev5Ya1,mateo_separate⟧
⟦SET|journey_group~landscape_only~mateo_separate⟧
# ·


⟦MG|g_road_c03_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜风暴公告栏
⟦BG|bg_road_c03s02|%E9%A3%8E%E6%9A%B4%E5%85%AC%E5%91%8A%E6%A0%8F⟧
⟦TIME|%E7%AC%AC3%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

马特奥：“河床近路会更上镜。可它今天已经封了。”
旁白：绕行多四十分钟，县集市还来得及赶上尾声。
旁白：两份告示中只有一份印着更新时刻。

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜县集市卸货口
⟦BG|bg_road_c03s03|%E5%8E%BF%E9%9B%86%E5%B8%82%E5%8D%B8%E8%B4%A7%E5%8F%A3⟧
⟦TIME|%E7%AC%AC3%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

马特奥：“这趟素材可以只有一只气球。它表现力已经够了。”
旁白：工作人员确认封路仍有效，并盖下路线核验章。
旁白：临时广播让所有摊主查找失联的接驳车。
⟦SET|road_c03_fact⟧


⟦MG|g_road_c03_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 4｜先放下相机

⟦GOAL|确认失联接驳车人数并协助安全交接|确认失联接驳车人数并协助安全交接⟧
⟦DONE|say|玩家对救援证据与隐私提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|road_c04_fact|完成事实核验|⟧

# SCENE｜县集市服务台
⟦BG|bg_road_c04s01|%E5%8E%BF%E9%9B%86%E5%B8%82%E6%9C%8D%E5%8A%A1%E5%8F%B0⟧
⟦TIME|%E7%AC%AC4%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|landscape_only⟧
旁白：他把镜头朝窗外，私人语音和车牌退出拍摄范围。
⟦/IF⟧
⟦IF|mateo_separate⟧
旁白：马特奥搭获准运营的集市车辆，你先完成路线核验。
⟦/IF⟧

旁白：雨带吞没了接驳车最后报告的位置。
马特奥：“我拍到了它进东门。但那是半小时前。”
旁白：服务台需要最后可验证的位置和人数，不需要猜测。


⟦MG|g_road_c04_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜体育馆转运点
⟦BG|bg_road_c04s02|%E4%BD%93%E8%82%B2%E9%A6%86%E8%BD%AC%E8%BF%90%E7%82%B9⟧
⟦TIME|%E7%AC%AC4%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

旁白：清点表缺了一位带助行器的乘客。
# CHOICE｜救援证据与隐私
#### A｜请马特奥提供画面时间，公开只用救援信息
旁白：交接仅采用时间证据，私人镜头留在本地。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~6K-36ams54m55aWl5o-Q5L6b55S76Z2i5pe26Ze077yM5YWs5byA5Y-q55So5pWR5o-05L-h5oGv,mateo_credit⟧
#### B｜要求所有画面封存，用名单与广播完成交接
旁白：人数由转运站复核，摄影素材封存待授权。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~6KaB5rGC5omA5pyJ55S76Z2i5bCB5a2Y77yM55So5ZCN5Y2V5LiO5bm_5pKt5a6M5oiQ5Lqk5o6l,mateo_private⟧
⟦SET|journey_group~mateo_credit~mateo_private⟧
# ·
马特奥：“我拿灯。你核对名单。相机留在包里。”
旁白：乘客从另一个入口到达，名字经工作人员确认。

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜暖棚
⟦BG|bg_road_c04s03|%E6%9A%96%E6%A3%9A⟧
⟦TIME|%E7%AC%AC4%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

马特奥：“我喜欢你认真听。别误会，我也喜欢你挑我的毛病。”
旁白：他举起掌心示意问候，等你决定碰杯还是只点头。
旁白：工作人员指出一份未经许可上传的口述史节选。
⟦SET|road_c04_fact⟧
⟦CG|hl_road_04|两杯热汤在桌面留下湿圆环⟧


⟦MG|g_road_c04_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 5｜失物认领处的贝斯手

⟦GOAL|修好备用播放器并追查误传来源|修好备用播放器并追查误传来源⟧
⟦DONE|say|玩家对设备维修与取证提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|road_c05_fact|完成事实核验|⟧

# SCENE｜沙漠餐车
⟦BG|bg_road_c05s01|%E6%B2%99%E6%BC%A0%E9%A4%90%E8%BD%A6⟧
⟦TIME|%E7%AC%AC5%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧

贾斯珀：“如果是来认领我的人生，请出示两寸照片。”
旁白：他是巡演乐手，能修老音响，不能替你签录音授权。
旁白：两台播放器里，只有备用机能够离线复制。


⟦MG|g_road_c05_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜汽车旅馆洗衣房
⟦BG|bg_road_c05s02|%E6%B1%BD%E8%BD%A6%E6%97%85%E9%A6%86%E6%B4%97%E8%A1%A3%E6%88%BF⟧
⟦TIME|%E7%AC%AC5%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

旁白：贾斯珀从自己的演出设备上借出接头。
贾斯珀：“我借的是接头。你下次见我不欠一首情歌。”
旁白：修好的机器播放出与网传完全不同的后半句话。
# CHOICE｜设备维修与取证
#### A｜请他共同签维修记录并保留原始录音
旁白：设备维修可追溯，贾斯珀得到明确的技术署名。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~6K-35LuW5YWx5ZCM562-57u05L-u6K6w5b2V5bm25L-d55WZ5Y6f5aeL5b2V6Z-z,jasper_worker⟧
#### B｜用独立检测复核，邀请他保留私人邀约
旁白：证据由检测员核对，邀约和资料交接分开。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~55So54us56uL5qOA5rWL5aSN5qC477yM6YKA6K-35LuW5L-d55WZ56eB5Lq66YKA57qm,jasper_date⟧
⟦SET|journey_group~jasper_worker~jasper_date⟧
# ·

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜露天停车位
⟦BG|bg_road_c05s03|%E9%9C%B2%E5%A4%A9%E5%81%9C%E8%BD%A6%E4%BD%8D⟧
⟦TIME|%E7%AC%AC5%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

旁白：误传来自宣传商发给地方活动的试听片，并非你的档案原件。
贾斯珀：“我今晚去河谷演出。如果你想听，门票可以自己买。”
旁白：活动主办方要求明天开场前交一份可核查的来源说明。
⟦SET|road_c05_fact⟧


⟦MG|g_road_c05_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 6｜点歌只收一枚硬币

⟦GOAL|决定该不该在演出现场澄清和重新征集|决定该不该在演出现场澄清和重新征集⟧
⟦DONE|say|玩家对澄清的公开范围提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|road_c06_fact|完成事实核验|⟧

# SCENE｜河谷露天舞台
⟦BG|bg_road_c06s01|%E6%B2%B3%E8%B0%B7%E9%9C%B2%E5%A4%A9%E8%88%9E%E5%8F%B0⟧
⟦TIME|%E7%AC%AC6%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|mateo_credit⟧
旁白：交接仅采用时间证据，私人镜头留在本地。
⟦/IF⟧
⟦IF|mateo_private⟧
旁白：人数由转运站复核，摄影素材封存待授权。
⟦/IF⟧

贾斯珀：“有人点了分手歌。点歌机说请先投币。”
马特奥：“我来了。摄影授权我在入口另外核过，没带你的片段。”
旁白：两人在同一场活动有各自工作，你可以拒绝共同出镜。


⟦MG|g_road_c06_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜主办方侧台
⟦BG|bg_road_c06s02|%E4%B8%BB%E5%8A%9E%E6%96%B9%E4%BE%A7%E5%8F%B0⟧
⟦TIME|%E7%AC%AC6%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

旁白：主办方愿意撤下误传，也愿意播一段授权澄清。
贾斯珀：“我能把音乐停一分钟。台词我不会替你写。”
旁白：有人来交一段新口述，要求只匿名播出。
# CHOICE｜澄清的公开范围
#### A｜公开只讲误传来源与更正，不播放私人录音
旁白：勘误进入现场广播，匿名新内容待授权复核。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~5YWs5byA5Y-q6K6y6K-v5Lyg5p2l5rqQ5LiO5pu05q2j77yM5LiN5pKt5pS-56eB5Lq65b2V6Z-z,live_correction⟧
#### B｜要求书面撤稿，保留演出的原有节目
旁白：主办方在入口书面更正，录音继续离线处理。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~6KaB5rGC5Lmm6Z2i5pKk56i_77yM5L-d55WZ5ryU5Ye655qE5Y6f5pyJ6IqC55uu,quiet_correction⟧
⟦SET|journey_group~live_correction~quiet_correction⟧
# ·

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜空点唱亭
⟦BG|bg_road_c06s03|%E7%A9%BA%E7%82%B9%E5%94%B1%E4%BA%AD⟧
⟦TIME|%E7%AC%AC6%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

贾斯珀：“我明天还得赶下一城。想想看，你愿不愿意让我回来？”
旁白：主办方签收勘误，署名和匿名要求分别写入表格。
旁白：一张收据显示，电台的旧铁桥段已暂停通行。
⟦SET|road_c06_fact⟧


⟦MG|g_road_c06_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 7｜夜里没有捷径

⟦GOAL|在公开替代路线上安排山区同行和休整|在公开替代路线上安排山区同行和休整⟧
⟦DONE|say|玩家对停靠与休息提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|road_c07_fact|完成事实核验|⟧

# SCENE｜林线服务站
⟦BG|bg_road_c07s01|%E6%9E%97%E7%BA%BF%E6%9C%8D%E5%8A%A1%E7%AB%99⟧
⟦TIME|%E7%AC%AC7%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧

西拉斯：“我是志愿救援员。地图上那道虚线不是捷径。”
旁白：他要去山口交救援物资，你的路线与他重合四十公里。
旁白：强风将至，公共临时栖身点比露营地可靠。


⟦MG|g_road_c07_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜山路停车带
⟦BG|bg_road_c07s02|%E5%B1%B1%E8%B7%AF%E5%81%9C%E8%BD%A6%E5%B8%A6⟧
⟦TIME|%E7%AC%AC7%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

西拉斯：“你可以累。把这个说出来也不会扣分。”
旁白：你有条件换班，也可以暂停等公共接驳。
旁白：你总说自己只是顺路，可档案箱上的新划痕你每道都认得。
# CHOICE｜停靠与休息
#### A｜接受分段同行并设两次休息
旁白：行程拆分并分别留有退出与休息时间。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~5o6l5Y-X5YiG5q615ZCM6KGM5bm26K6-5Lik5qyh5LyR5oGv,silas_drive⟧
#### B｜共同等公共接驳并保留私人空间
旁白：栖身点留出独立休息位，次日走核验后的官方接驳。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~5YWx5ZCM562J5YWs5YWx5o6l6amz5bm25L-d55WZ56eB5Lq656m66Ze0,silas_wait⟧
⟦SET|journey_group~silas_drive~silas_wait⟧
# ·

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜公用暖屋
⟦BG|bg_road_c07s03|%E5%85%AC%E7%94%A8%E6%9A%96%E5%B1%8B⟧
⟦TIME|%E7%AC%AC7%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

旁白：替代路线已由值班员核验。
西拉斯：“我今晚交物资，有空的话我想和你喝杯不带任务的茶。”
旁白：值班表显示前方桥面封闭，绕行名单里有诺亚的车。
⟦SET|road_c07_fact⟧


⟦MG|g_road_c07_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 8｜第二次看见红皮卡

⟦GOAL|在受阻山路上重新分配车位与物资|在受阻山路上重新分配车位与物资⟧
⟦DONE|say|玩家对车位与疏散分工提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|road_c08_fact|完成事实核验|⟧

# SCENE｜山雾路障
⟦BG|bg_road_c08s01|%E5%B1%B1%E9%9B%BE%E8%B7%AF%E9%9A%9C⟧
⟦TIME|%E7%AC%AC8%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|silas_drive⟧
旁白：行程拆分并分别留有退出与休息时间。
⟦/IF⟧
⟦IF|silas_wait⟧
旁白：栖身点留出独立休息位，次日走核验后的官方接驳。
⟦/IF⟧

诺亚：“我来送零件。上一回我忘了问，这次你需要什么？”
西拉斯：“我们有四个座位。后面队伍有五个人。”
旁白：有一位行动受限者必须上第一辆有扶手的车。


⟦MG|g_road_c08_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜公路疏散柜台
⟦BG|bg_road_c08s02|%E5%85%AC%E8%B7%AF%E7%96%8F%E6%95%A3%E6%9F%9C%E5%8F%B0⟧
⟦TIME|%E7%AC%AC8%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

旁白：一辆车能先走，一辆车要等确认。
西拉斯：“普通物资可以放下。不能让人靠挤进去证明自己轻。”
旁白：官方接驳确认十分钟后补来第二趟。
# CHOICE｜车位与疏散分工
#### A｜自己跟第二趟并留在站点办理交接
旁白：诺亚先送配件，你在留守点拿到迟到乘客的签收凭证。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~6Ieq5bex6Lef56ys5LqM6Laf5bm255WZ5Zyo56uZ54K55Yqe55CG5Lqk5o6l,cross_noah_wait⟧
#### B｜随头车核对落点，授权站员办第二趟
旁白：诺亚与西拉斯在两端换岗，你先记录接收站的无障碍条件。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~6ZqP5aS06L2m5qC45a-56JC954K577yM5o6I5p2D56uZ5ZGY5Yqe56ys5LqM6Laf,cross_noah_first⟧
⟦SET|journey_group~cross_noah_wait~cross_noah_first⟧
# ·

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜高处避险点
⟦BG|bg_road_c08s03|%E9%AB%98%E5%A4%84%E9%81%BF%E9%99%A9%E7%82%B9⟧
⟦TIME|%E7%AC%AC8%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

诺亚：“如果我再找你，我会先问。不是因为你总需要修车。”
旁白：乘客和物资已经按批准车位清点。
旁白：诺亚带来的纸质地图显示，末站一段海堤旧线被改作步行道。
⟦SET|road_c08_fact⟧
⟦CG|hl_road_08|水浸道路在远处，露营灯落在半开的车窗上⟧


⟦MG|g_road_c08_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 9｜停航的船长也得走路

⟦GOAL|确认海堤路线并安排停航后的同行|确认海堤路线并安排停航后的同行⟧
⟦DONE|say|玩家对高堤路线与交接提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|road_c09_fact|完成事实核验|⟧

# SCENE｜海堤镇小码头
⟦BG|bg_road_c09s01|%E6%B5%B7%E5%A0%A4%E9%95%87%E5%B0%8F%E7%A0%81%E5%A4%B4⟧
⟦TIME|%E7%AC%AC9%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧

朱利安：“订婚包船取消了。花没领到退款。”
旁白：朱利安是海岸渡船船长。封港后，他要步行送还沿线托运物品。
旁白：寄存柜里还有码头工人补录的口述带，领取窗口一小时后关闭。


⟦MG|g_road_c09_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜码头空餐馆
⟦BG|bg_road_c09s02|%E7%A0%81%E5%A4%B4%E7%A9%BA%E9%A4%90%E9%A6%86⟧
⟦TIME|%E7%AC%AC9%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

旁白：低堤的旧便桥已封，值班员在图上标出高堤步道。
朱利安：“一起走的话，我照搬货的速度。你觉得慢，可以明说。”
# CHOICE｜高堤路线与交接
#### A｜接受朱利安同行，到高堤寄存点取带
旁白：朱利安推托运车与你同行，沿途可聊他为何回到渡口。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~5o6l5Y-X5pyx5Yip5a6J5ZCM6KGM77yM5Yiw6auY5aCk5a-E5a2Y54K55Y-W5bim,jules_walk⟧
#### B｜独立走高堤，与他约定影院交接
旁白：你先核验采访意愿，朱利安按时把未开封的录音带带到影院。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~54us56uL6LWw6auY5aCk77yM5LiO5LuW57qm5a6a5b2x6Zmi5Lqk5o6l,jules_meet⟧
⟦SET|journey_group~jules_walk~jules_meet⟧
# ·
旁白：你的节目还有一处空白，等一位愿意开口的码头工人。

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜海堤步行入口
⟦BG|bg_road_c09s03|%E6%B5%B7%E5%A0%A4%E6%AD%A5%E8%A1%8C%E5%85%A5%E5%8F%A3⟧
⟦TIME|%E7%AC%AC9%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

旁白：公开步道与寄存窗口已核验。
朱利安：“以前我只负责准点。直到有人告诉我，准点也有把人落下的时候。”
旁白：汽车影院今晚要试播码头旧录音，朱利安来交那盘托运带。
⟦SET|road_c09_fact⟧


⟦MG|g_road_c09_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 10｜五分钟放映

⟦GOAL|解决偷拍疑云并决定试映对象|解决偷拍疑云并决定试映对象⟧
⟦DONE|say|玩家对试映授权提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|road_c10_fact|完成事实核验|⟧

# SCENE｜汽车影院入口
⟦BG|bg_road_c10s01|%E6%B1%BD%E8%BD%A6%E5%BD%B1%E9%99%A2%E5%85%A5%E5%8F%A3⟧
⟦TIME|%E7%AC%AC10%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|jules_walk⟧
旁白：朱利安推托运车与你同行，沿途可聊他为何回到渡口。
⟦/IF⟧
⟦IF|jules_meet⟧
旁白：你先核验采访意愿，朱利安按时把未开封的录音带带到影院。
⟦/IF⟧

旁白：朱利安来交托运录音。你在影院门口再次撞见了马特奥。
马特奥：“不是你在暖棚那段。我今天来交气球的片子。”
朱利安：“要看原始拍摄清单，你完全有资格。”


⟦MG|g_road_c10_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜放映室
⟦BG|bg_road_c10s02|%E6%94%BE%E6%98%A0%E5%AE%A4⟧
⟦TIME|%E7%AC%AC10%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

旁白：原始日志能证明现场片段不是出自他的设备。
马特奥：“你可以不信我说的，信这份记录。”
旁白：试映机已经预留了五分钟，可邀请授权作者，也可闭门复核。
# CHOICE｜试映授权
#### A｜邀请受访者参加匿名试听并接收反馈
旁白：新音轨在小范围试听，许可与意见逐项记录。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~6YKA6K-35Y-X6K6_6ICF5Y-C5Yqg5Yy_5ZCN6K-V5ZCs5bm25o6l5pS25Y-N6aaI,small_screening⟧
#### B｜闭门技术复核，向受访者发送摘要
旁白：公开面进一步收窄，录音持有者收到可撤回的摘要。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~6Zet6Zeo5oqA5pyv5aSN5qC477yM5ZCR5Y-X6K6_6ICF5Y-R6YCB5pGY6KaB,closed_screening⟧
⟦SET|journey_group~small_screening~closed_screening⟧
# ·

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜空银幕下
⟦BG|bg_road_c10s03|%E7%A9%BA%E9%93%B6%E5%B9%95%E4%B8%8B⟧
⟦TIME|%E7%AC%AC10%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

朱利安：“明早我会来收空箱。想多见你一次，是另一件事。”
旁白：码头工人确认录音内容及播出范围。宣传商撤下未授权的节选。
旁白：来电提示十七号电台那晚只剩一次短时播出机会。
⟦SET|road_c10_fact⟧
⟦CG|hl_road_10|雨后车位线把两人隔出舒服的距离⟧


⟦MG|g_road_c10_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 11｜五个人在同一间餐馆

⟦GOAL|处理一次真实的交叉重逢与关系边界|处理一次真实的交叉重逢与关系边界⟧
⟦DONE|say|玩家对告别及联系界限提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|road_c11_fact|完成事实核验|⟧

# SCENE｜公路餐馆门口
⟦BG|bg_road_c11s01|%E5%85%AC%E8%B7%AF%E9%A4%90%E9%A6%86%E9%97%A8%E5%8F%A3⟧
⟦TIME|%E7%AC%AC11%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|live_correction⟧
旁白：勘误进入现场广播，匿名新内容待授权复核。
⟦/IF⟧
⟦IF|quiet_correction⟧
旁白：主办方在入口书面更正，录音继续离线处理。
⟦/IF⟧

旁白：诺亚来还装备，马特奥来赴试映，贾斯珀来做电台演出。
贾斯珀：“我以为拼桌可以分账。原来碰巧也要分开解释。”
旁白：五个行程在同一个集合点有了重合，却各有目的。


⟦MG|g_road_c11_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜角落长桌
⟦BG|bg_road_c11s02|%E8%A7%92%E8%90%BD%E9%95%BF%E6%A1%8C⟧
⟦TIME|%E7%AC%AC11%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

西拉斯：“道路信息先讲完。我下一班再值勤，今晚不用当英雄。”
朱利安：“交接签完了。现在可以点一道不会在甲板上滑走的菜。”
旁白：你可留下聊天、选择一人散步，或先去安排最后一段路。
# CHOICE｜告别及联系界限
#### A｜定下共同聚餐边界和以后单独联系规则
旁白：每个人收到同样的联系规则，私人邀约仍可单独接受或拒绝。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~5a6a5LiL5YWx5ZCM6IGa6aSQ6L6555WM5ZKM5Lul5ZCO5Y2V54us6IGU57O76KeE5YiZ,table_boundary⟧
#### B｜选一位谈清兴趣或拒绝，其余保持开放
旁白：引擎记录你指定对象的真实意愿，聚餐其他人无额外承诺。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~6YCJ5LiA5L2N6LCI5riF5YW06Laj5oiW5ouS57ud77yM5YW25L2Z5L-d5oyB5byA5pS-,one_talk⟧
⟦SET|journey_group~table_boundary~one_talk⟧
# ·

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜餐馆公共露台
⟦BG|bg_road_c11s03|%E9%A4%90%E9%A6%86%E5%85%AC%E5%85%B1%E9%9C%B2%E5%8F%B0⟧
⟦TIME|%E7%AC%AC11%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

诺亚：“大家都可以有问题。艾薇可以今天一个都不答。”
旁白：同行清单和私人意愿被明确分开。
旁白：一条紧急气象通知砍掉了半小时通行窗口。
⟦SET|road_c11_fact⟧


⟦MG|g_road_c11_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 12｜夜路追的是信号

⟦GOAL|让授权母带和独立副本安全抵达|让授权母带和独立副本安全抵达⟧
⟦DONE|say|玩家对运输或远程交接提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|road_c12_fact|完成事实核验|⟧

# SCENE｜潮湿的维修停靠区
⟦BG|bg_road_c12s01|%E6%BD%AE%E6%B9%BF%E7%9A%84%E7%BB%B4%E4%BF%AE%E5%81%9C%E9%9D%A0%E5%8C%BA⟧
⟦TIME|%E7%AC%AC12%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|cross_noah_wait⟧
旁白：诺亚先送配件，你在留守点拿到迟到乘客的签收凭证。
⟦/IF⟧
⟦IF|cross_noah_first⟧
旁白：诺亚与西拉斯在两端换岗，你先记录接收站的无障碍条件。
⟦/IF⟧

旁白：直接路况转红，广播窗口仍在。
诺亚：“我可以把副本带到另一端。有指定交接点就行。”
西拉斯：“追进封路没有价值。准时需要两条合法路线。”


⟦MG|g_road_c12_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜山脊服务区
⟦BG|bg_road_c12s02|%E5%B1%B1%E8%84%8A%E6%9C%8D%E5%8A%A1%E5%8C%BA⟧
⟦TIME|%E7%AC%AC12%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

马特奥：“收到，你在哪儿才需要我去，别让我猜。”
贾斯珀：“电台借到旧播放器。我们缺的是你确认的那份清单。”
旁白：前方休息站有稳定线路，实体交接可以推迟。

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜公共通讯站
⟦BG|bg_road_c12s03|%E5%85%AC%E5%85%B1%E9%80%9A%E8%AE%AF%E7%AB%99⟧
⟦TIME|%E7%AC%AC12%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

旁白：获准播出的素材版号与授权书已经对应。
朱利安：“现在能证明交的是哪一份。要先交副本，还是你自己带过去？”
# CHOICE｜运输或远程交接
#### A｜远程交付授权副本，保留当面交还原件
旁白：电台先收到可播副本，原件由你带至次日返还。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~6L-c56iL5Lqk5LuY5o6I5p2D5Ymv5pys77yM5L-d55WZ5b2T6Z2i5Lqk6L-Y5Y6f5Lu2,remote_master⟧
#### B｜分站交接并由自己带到最后一程
旁白：地方接驳车交回一个密封箱，站务员核验签收。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~5YiG56uZ5Lqk5o6l5bm255Sx6Ieq5bex5bim5Yiw5pyA5ZCO5LiA56iL,hand_master⟧
⟦SET|journey_group~remote_master~hand_master⟧
# ·
旁白：导播打来电话，请你报出自己主持的节目名称。
⟦SET|road_c12_fact⟧
⟦CG|hl_road_12|带时间的签收和授权版本摆成两排⟧


⟦MG|g_road_c12_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 13｜车窗外开始有海

⟦GOAL|选择你自己的节目和职业落点|选择你自己的节目和职业落点⟧
⟦DONE|say|玩家对自己的工作方向提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|road_c13_fact|完成事实核验|⟧

# SCENE｜海边停车带
⟦BG|bg_road_c13s01|%E6%B5%B7%E8%BE%B9%E5%81%9C%E8%BD%A6%E5%B8%A6⟧
⟦TIME|%E7%AC%AC13%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|ada_signed⟧
旁白：艾达签下撤回回执，未获授权的部分从节目单剔除。
⟦/IF⟧
⟦IF|ada_new⟧
旁白：旧声带保持封存，新访谈须另外签署播出授权。
⟦/IF⟧

艾达：“你姨妈说要沿线留些声音。谁说只有悲伤才是真的？”
旁白：艾达的授权结果已按你第二章的处理记录生效。
诺亚：“我回盐谷。你还准备走多远，可以不跟我同步。”


⟦MG|g_road_c13_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜电台制作间
⟦BG|bg_road_c13s02|%E7%94%B5%E5%8F%B0%E5%88%B6%E4%BD%9C%E9%97%B4⟧
⟦TIME|%E7%AC%AC13%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

旁白：台长提供驻站主持席，也接受独立巡回节目提案。
贾斯珀：“没我的歌，片尾也能成立。想要的话，我们谈价格。”
马特奥：“下一部能不能合作，等你知道自己想拍什么再问。”

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜海堤台阶
⟦BG|bg_road_c13s03|%E6%B5%B7%E5%A0%A4%E5%8F%B0%E9%98%B6⟧
⟦TIME|%E7%AC%AC13%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

西拉斯：“今晚我有自己的班。以后也希望你有你的行程。”
朱利安：“我有固定航班。你主持哪里的节目，由你来排。咱们再对日历。”
旁白：职业意向各有代价，电台明天会等你亲口作答。
# CHOICE｜自己的工作方向
#### A｜申请驻站主持并独立制作，明确署名和预算
旁白：试用邀约入档，保留作者署名和外部合作权。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~55Sz6K-36am756uZ5Li75oyB5bm254us56uL5Yi25L2c77yM5piO56Gu572y5ZCN5ZKM6aKE566X,career_station⟧
#### B｜提出巡回项目或休整计划，保留节目权利
旁白：巡回提案或休整时段按玩家明确意愿记录，无额外合同义务。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~5o-Q5Ye65beh5Zue6aG555uu5oiW5LyR5pW06K6h5YiS77yM5L-d55WZ6IqC55uu5p2D5Yip,career_open⟧
⟦SET|journey_group~career_station~career_open⟧
# ·
⟦SET|road_c13_fact⟧


⟦MG|g_road_c13_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 14｜十七号直播

⟦GOAL|过最终授权复核并决定如何公开那段旅程|过最终授权复核并决定如何公开那段旅程⟧
⟦DONE|say|玩家对播出方式提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|road_c14_fact|完成事实核验|⟧

# SCENE｜十七号候播室
⟦BG|bg_road_c14s01|%E5%8D%81%E4%B8%83%E5%8F%B7%E5%80%99%E6%92%AD%E5%AE%A4⟧
⟦TIME|%E7%AC%AC14%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|remote_master⟧
旁白：电台先收到可播副本，原件由你带至次日返还。
⟦/IF⟧
⟦IF|hand_master⟧
旁白：地方接驳车交回一个密封箱，站务员核验签收。
⟦/IF⟧

旁白：未同意公开的声音都已经离开播出清单。
艾达：“可以留下路声。关车门那一下，我听着像我女儿回家。”
旁白：导播备好两条获授权音轨。你可以先试麦，或请艾达确认读名顺序。


⟦MG|g_road_c14_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜旧电台直播间
⟦BG|bg_road_c14s02|%E6%97%A7%E7%94%B5%E5%8F%B0%E7%9B%B4%E6%92%AD%E9%97%B4⟧
⟦TIME|%E7%AC%AC14%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

贾斯珀：“还有十秒。没人欠全国听众一个私生活预告。”
旁白：导播亮起手势，请你报出片名和受访者同意的署名。
# CHOICE｜播出方式
#### A｜用自述串联节目，私事留在双方约定范围
旁白：播出含你的公开自述，未公开的关系继续保持私人。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~55So6Ieq6L-w5Liy6IGU6IqC55uu77yM56eB5LqL55WZ5Zyo5Y-M5pa557qm5a6a6IyD5Zu0,public_voice⟧
#### B｜以沿线声音收束，不用自述
旁白：播出使用受访者授权与环境音，你仍以主持兼制作人的身份署名。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~5Lul5rK_57q_5aOw6Z-z5pS25p2f77yM5LiN55So6Ieq6L-w,quiet_voice⟧
⟦SET|journey_group~public_voice~quiet_voice⟧
# ·
旁白：你可用一段自述开场，也可简短报题后把时间留给沿线居民。

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜电台外的观海人行道
⟦BG|bg_road_c14s03|%E7%94%B5%E5%8F%B0%E5%A4%96%E7%9A%84%E8%A7%82%E6%B5%B7%E4%BA%BA%E8%A1%8C%E9%81%93⟧
⟦TIME|%E7%AC%AC14%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

旁白：短时段播出完成，电台保留下一轮公开制作招募。
马特奥：“我花了那么多路费，结果最想记住的是没拍的五分钟。”
旁白：你可以先确定自己去哪儿，再决定要不要约谁同行。
⟦SET|road_c14_fact⟧
⟦CG|hl_road_14|五条去向不同的路分别亮起一段⟧


⟦MG|g_road_c14_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧

# CHAPTER 15｜明天走哪条路

⟦GOAL|完成公开承诺并选择下一程同行方式|完成公开承诺并选择下一程同行方式⟧
⟦DONE|say|玩家对邀约对象或独行安排提出明确且可执行的做法|表达判断|⟧
⟦DONE|flag|road_c15_fact|完成事实核验|⟧

# SCENE｜电台交接门厅
⟦BG|bg_road_c15s01|%E7%94%B5%E5%8F%B0%E4%BA%A4%E6%8E%A5%E9%97%A8%E5%8E%85⟧
⟦TIME|%E7%AC%AC15%E7%AB%A0%E7%AC%AC1%E5%9C%BA⟧
⟦IF|career_station⟧
旁白：试用邀约入档，保留作者署名和外部合作权。
⟦/IF⟧
⟦IF|career_open⟧
旁白：巡回提案或休整时段按玩家明确意愿记录，无额外合同义务。
⟦/IF⟧

旁白：所有应返还的原件都已有签收进度。
艾达：“我收的是我的声音。你的声音你自己留好。”
旁白：驻站邀约或独立计划按第十三章的明确选择确认。


⟦MG|g_road_c15_s1|可跳过的现场核对，不影响关系与职业进度⟧
⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜海岸交叉口
⟦BG|bg_road_c15s02|%E6%B5%B7%E5%B2%B8%E4%BA%A4%E5%8F%89%E5%8F%A3⟧
⟦TIME|%E7%AC%AC15%E7%AB%A0%E7%AC%AC2%E5%9C%BA⟧

旁白：你可以约一位说清下一次见面，也可以先走。
朱利安：“你只需要回答你愿意回答的那部分。”
旁白：车都停着。没有人会替你把行李搬到另一辆车。
# CHOICE｜邀约对象或独行安排
#### A｜明确邀约一位男主并讨论彼此行程
旁白：被点名者先回应意愿。双方确认后进入对应尾声。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~5piO56Gu6YKA57qm5LiA5L2N55S35Li75bm26K6o6K665b285q2k6KGM56iL,road_romance_intent⟧
#### B｜先独行或保持开放，说明各自联系边界
旁白：各自离开或约定以后再见，职业结局按既有选择生效。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~5YWI54us6KGM5oiW5L-d5oyB5byA5pS-77yM6K-05piO5ZCE6Ieq6IGU57O76L6555WM,road_own_way⟧
⟦SET|journey_group~road_romance_intent~road_own_way⟧
# ·

⟦FREE|你可以追问、说明行动、拒绝，准备好再继续。⟧
# SCENE｜清晨海堤
⟦BG|bg_road_c15s03|%E6%B8%85%E6%99%A8%E6%B5%B7%E5%A0%A4⟧
⟦TIME|%E7%AC%AC15%E7%AB%A0%E7%AC%AC3%E5%9C%BA⟧

旁白：路边电台开始重播节目，音量很轻。
艾达：“地图不必先折好。走到下一个路口再看也行。”
旁白：你在自己的车票背面留出下一站的空白。
⟦SET|road_c15_fact⟧
⟦CG|hl_road_15|一张捏皱的纸质地图和初照亮的海岸⟧

⟦MG|g_road_c15_s3|可跳过的现场核对，不影响关系与职业进度⟧
⟦SET|journey_ending_offer⟧
⟦FREE|请点名希望继续了解的人、暂缓关系，或选择独行；关系与学业职业分别结算。⟧