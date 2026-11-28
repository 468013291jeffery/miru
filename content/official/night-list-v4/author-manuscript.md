# 《夜名单》The Night List｜MIRU 2026-11-17 新规范修订版 v4
> 基于《夜名单》电影感浪漫修订版 v2.1；原14章、108场、原BG/CG/人物/道具槽位及原有对白和主要分支保留。
> 扩展第15—18章作为原第14章后的可选后续篇章，保留离开／留下／返回三类结局状态；新增16个背景槽位复用现有30张母版，不增加独立背景预算。
> **素材制作目标：94张独立核心美术资产；播放器兼容：原108背景槽位＋新增16槽位＝124个BG引用；旧槽位ID不改名。**
> 新增⟦GOAL⟧、⟦DONE⟧、⟦MG⟧与作者端player_intent说明。小游戏36项玩法规格与隐藏分支意图已补齐；24小时容量与平台模板仍有待验收，不能宣称已完全达标或已部署。
> 版本迁移：原存档保留原14章稳定节点；15—18章作为可选后续，不静默改写已提交结局。作者注释不作为玩家可见内容。

## 作者端｜素材解析约定（不作为玩家台词）
- `⟦BG|bg_cXXsYY|...⟧`：保留原场景ID；通过随附 `背景124槽位_30母版映射.csv` 解析至 `core/backgrounds/Bxx_*.jpg`。
- `⟦CG|hl_XX|...⟧`：保持20个高光槽位独立，不用背景母版替代。
- `⟦CHAR⟧` 与角色差分：使用 `人物差分复用映射.csv`，服装差异不得错误复用。
- 道具：15个核心道具+10个旧道具兼容，保留原 `prop_XX` ID；不把不同物品映射为同一图。
- 对于不支持共享路径的播放器，按CSV将母版复制成原槽位名；本MD保留稳定引用。
- 新增 `⟦SET⟧` 与扩展格式 `⟦MG⟧` 为待MIRU运行时适配的静态标记；未宣称平台已识别。
- 原14章分支作者注释已改为逐章逐项具体player_intent；含糊回复另设澄清兜底，不覆盖C剧情路线。
- 新规范的15—20章范围：现有18章（14原章+4可选延续章）。24小时以上有效游玩是**目标，未完成实测与内容预算**；不可仅靠这次扩展宣称达标。

---
# CHAPTER 1｜盐

⟦GOAL|查清停战宴上谁在替你做决定|Find who decides your fate at the truce banquet⟧
⟦DONE|say|明确拒绝把自己当成交易筹码|主动表态|请直接说出你准备怎么做。⟧
⟦DONE|flag|nl_c01_fact_seen|核实事实|先看看本章已经出现的关键事实。⟧
⟦VIDEO|trailer_12s|Red wine hitting a white shirt in slow motion, then a hand writing a name by lamplight⟧
⟦CHAR|你|f|24|char_me|玩家角色|维维亚娜·孔蒂，24，孔蒂家独女，壁画修复师⟧
⟦CHAR|但丁|m|34|char_dante|费拉罗家族首领|黑发剪得极短，灰绿色眼睛，左手无名指少一截指节，身上是雪松、烟草和很淡的血腥味⟧
⟦CHAR|塞尔吉奥|m|52|char_sergio|孔蒂家实际掌权人|银灰背头，右手常年一枚红宝石戒指⟧
⟦CHAR|比安卡|f|61|char_bianca|费拉罗宅管家|白发盘成髻，围裙永远雪白⟧
⟦CHAR|尼科|m|29|char_nico|但丁的表弟兼副手|卷发，笑起来一颗虎牙，手指上总有汽油味⟧
⟦ORIENT|bg⟧

# SCENE｜巴勒莫 · 费拉罗别墅 · 宴会厅
⟦BG|bg_c01s01|Ballroom of a Sicilian villa, long table, three chandeliers, black suits⟧
⟦TIME|21:40⟧
⟦BGM|c01_salt|slow strings, low cello, Sicilian folk undertone⟧
旁白：签字桌摆在宴会厅正中。两支笔，一份停战书，三盏灯。
旁白：你穿着借来的黑裙，裙摆长了两厘米，走一步踩一次。
旁白：托盘上有十二杯酒。你端起来，像端一盘证据。
塞尔吉奥：“笑。今晚你只需要被看见。”
你：“我不是来被看见的。我是来被卖掉的。”
塞尔吉奥：“区别在于，卖的人是我。”

# SCENE｜宴会厅 · 人群
⟦BG|bg_c01s02|Crowded ballroom from behind, backs in black suits, chandelier bokeh⟧
⟦SET|nl_c01_fact_seen⟧
⟦TIME|21:47⟧
⟦BGM|c01_salt|slow strings, low cello, Sicilian folk undertone⟧
旁白：你穿过人群。黑西装像一堵会呼吸的墙。
旁白：有人在你背后说：孔蒂家的小女儿，读过书，可惜。
旁白：另一个人说：可惜什么，她值一条航线。
你：“先生们，酒。”
旁白：你把托盘递过去，笑得像一把收在鞘里的刀。

# SCENE｜宴会厅 · 主桌
⟦BG|bg_c01s03|Head table, white linen, two pens, candlelight, empty chair⟧
⟦TIME|21:52⟧
⟦BGM|c01_salt|slow strings, low cello, Sicilian folk undertone⟧
旁白：他站在桌子的另一端，没坐。
旁白：黑西装，没有领带，衬衫最上面那颗扣子开着——像刚从什么地方赶来，来不及。
旁白：他的手搭在桌沿。指节有旧伤，左手无名指少了一截。
旁白：你走近，闻到他身上的雪松、烟草，还有一点很淡的血腥味。
但丁：“孔蒂小姐。”
你：“费拉罗先生。”
但丁：“你端酒的手很稳。”
你：“我端过更重的东西。我哥哥的棺材。”
旁白：全场的声音低了一格。

# SCENE｜主桌 · 签字前
⟦BG|bg_c01s04|Close up, a wine glass tipping, red spreading across a white shirt⟧
⟦TIME|21:56⟧
⟦BGM|c01_salt|slow strings, low cello, Sicilian folk undertone⟧
旁白：他伸手来接那杯酒。
旁白：你没有递给他。你把它泼了上去。
旁白：红酒在他白衬衫上开出一朵很慢的花。
⟦CG|hl_01|Red wine spreading across a white dress shirt, close up, candlelight, vertical⟧
旁白：没有人动。连乐队都停在半个小节上。
但丁：“……”
你：“这杯，给杀我哥哥的人。”
旁白：他低头看了一眼衬衫，然后抬眼看你。没有怒，只有一种很沉的、像在称重的东西。
但丁：“你泼得很准。”
但丁：“准的人，通常活得久一点。”

# SCENE｜别墅 · 侧厅
⟦BG|bg_c01s05|Side salon, marble floor, a servant holding a towel, dim sconces⟧
⟦TIME|22:20⟧
⟦BGM|c01_salt|slow strings, low cello, Sicilian folk undertone⟧
旁白：他换了衬衫。同一款，同一颗扣子开着。
旁白：他站在窗边，手里捏着那块沾了红酒的手帕，没扔。
但丁：“三个月。你住在这里。”
你：“我宁愿住监狱。”
但丁：“这里也是。”
你：“我不签任何东西。”
但丁：“不用签。你父亲已经签了。”
旁白：你的手指在裙摆里蜷起来。
你：“那我是什么？抵押品？”
但丁：“客人。”
但丁：“在这个家里，客人吃过盐，就受保护。”

# SCENE｜车内 · 回别墅的路上
⟦BG|bg_c01s06|Back seat of a black car at night, city lights through wet glass⟧
⟦TIME|00:20⟧
⟦BGM|c01_salt|slow strings, low cello, Sicilian folk undertone⟧
旁白：车里很静。雨刷来回，像有人在数秒。
旁白：你的礼服挡不住夜里的凉，膝盖先抖起来。
旁白：他没有看你，把外套脱下来，盖在你腿上。
旁白：外套很重，带着他的体温和烟草味。布料压在你大腿上，热度透过裙子渗进来。
你：“我不需要。”
但丁：“我知道。”
旁白：他的手停在离你膝盖三厘米的地方。三厘米。你能感觉到他掌心的热，却碰不到。雨刷又划了一下。
但丁：“三个月内，我不碰你。”
你：“你碰我，我就割你。”
但丁：“公平。”
旁白：他收回手，却没有立刻移开视线。灰绿色的眼睛在黑暗里很浅。他克制地靠回座椅，把距离留给你；车里只剩雨声和彼此平稳的呼吸。
但丁：“你抖的不是冷。我也是。但规则是规则。说停，我就停。现在……把外套拉紧一点。”

# SCENE｜别墅 · 客房
⟦BG|bg_c01s07|Guest bedroom, high ceiling, heavy curtains, a small salt cellar on the floor by the door⟧
⟦TIME|00:55⟧
⟦BGM|c01_salt|slow strings, low cello, Sicilian folk undertone⟧
旁白：房间很大，床太软，窗帘厚得能挡住一整个白天。
旁白：门内侧没有锁。锁孔被填平了，填得很仔细。
旁白：门边地上放着一只小陶罐，里面是粗盐。
⟦ITEM|一只盐罐|粗陶，罐口有一圈白色的盐渍|🔖⟧
比安卡：“牛奶。加了两勺蜂蜜，先生吩咐的。”
你：“他怎么知道我不喝黑咖啡。”
比安卡：“他知道的事，比他说出来的多得多。”
旁白：老太太走到门口，回头补了一句。
比安卡：“这栋房子里没有锁。除了书房。”

# SCENE｜别墅 · 二楼走廊 · 书房门外
⟦BG|bg_c01s08|Dark corridor, a line of warm light under a study door⟧
⟦MG|nl_c01_review⟧
<!-- MG_SPEC {"id":"nl_c01_review","chapter":1,"title_zh":"宴会厅里的交易·证据核对","title_en":"Evidence Check","type":"证据判断","scene":"本章末尾的背景场景","description":"对照“父亲已经签字”和“但丁说你是客人”，区分可以核实的事实与推断","options":"A:分别记录两条来源并标注未证实之处;B:直接把两条合并成定论;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c01_review_win","on_win":"记录核对方法正确，获得本章复查线索；不自动解锁真凶","on_lose":"由角色指出证据缺口，仍可继续","on_skip":"跳过核对，剧情继续","template":"需新建模板","fact_boundary":"玩法只验证证据分类方法，不替原剧情作出未经证实的结论"} -->
⟦TIME|23:00⟧
⟦BGM|c01_salt|slow strings, low cello, Sicilian folk undertone⟧
旁白：走廊尽头有一道门缝，透出一条暖光。
旁白：你赤脚走过去，地毯吞掉了声音。
旁白：他坐在桌前，衬衫袖子卷到手肘，一笔一笔地写。
旁白：桌上摊着一张纸，两栏。左栏一个字：护。右栏一个字：清。
旁白：左栏第一行是一个名字。
旁白：维维亚娜·孔蒂。
旁白：后面跟着日期——五年前，七月十九。
⟦CG|hl_02|Handwritten list with two columns on a dark desk, one name underlined, lamp glow⟧
⟦MG|g_list_night⟧
<!-- MG_SPEC {"id":"g_list_night","chapter":1,"title_zh":"名单排序","title_en":"Night List","type":"排序","scene":"宴会厅签字桌","description":"把夜里看到的三条线索按发生顺序排列","options":"A:签字桌→泼酒→名单;B:名单→签字桌→泼酒;C:泼酒→名单→签字桌","correct":"A","duration_seconds":35,"win":"mg_g_list_night_win","on_win":"获得记住名单与停战宴的先后关系的核对记录；不直接改变客观真相","on_lose":"保留当前线索但不获得额外核对旗标；剧情继续","on_skip":"不参与小游戏；剧情继续，不扣好感","template":"需新建模板","fact_boundary":"题目是作者端基于该章线索新增的玩法，不宣称原剧本已有这些正确答案"} -->
旁白：纸上有十二个名字，其中一行被同一支笔涂改过。
旁白：涂改的墨还没干。他涂掉的是日期，改成了今天。
你：“……”
旁白：他没抬头。笔尖在纸上停了一秒。
但丁：“站在门外冷。进来，或者回去睡。”

# CHOICE｜门缝里那条光，你要不要跨过去？
#### A｜推门进去
⟦OPT|A|set:entered_study;love_dante:2;trust_dante:1;attraction:3;suspicion:2;ax_body:2⟧
<!-- player_intent="询问为何名字写在第一位或主动进入书房"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“你为什么把我写在第一个？”
旁白：他放下笔，把纸转向你，像把一整面底牌推过来。
但丁：“因为从今天起，你在这栋房子里。”
#### B｜退回房间
⟦OPT|B|set:stayed_outside;attraction:1;trust_dante:-1;suspicion:1;ax_body:-1⟧
<!-- player_intent="选择暂不进书房、留在门外观察"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
旁白：你退回房间，把耳朵贴在门上，直到走廊的灯自己灭掉。
旁白：你不知道的是，他在门后站了很久，手里还捏着那支笔。
#### C｜去厨房拿那只盐罐
⟦OPT|C|set:took_salt;love_dante:1;trust_dante:2;suspicion:-1;ax_salt:2⟧
<!-- player_intent="取走盐罐或以盐的规矩保护自己"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“在一个没有锁的房子里，我总得留一样能保护自己的东西。”
旁白：你回到门边，把盐罐抱进怀里，像抱一块很小的盾。
# ·

<!-- HIDDEN_FALLBACK chapter=1: 若玩家表达不对应A/B/C，角色以当下语境追问一句澄清；不触发任何OPT效果，不替玩家选择；明确后再匹配。 -->
# CHAPTER 2｜墙

⟦GOAL|找到别墅围墙内能自由行动的路线|Find a safe route through the villa⟧
⟦DONE|say|说出你要独自调查哪条线索|主动表态|请直接说出你准备怎么做。⟧
⟦DONE|flag|nl_c02_fact_seen|核实事实|先看看本章已经出现的关键事实。⟧

# SCENE｜别墅 · 花园
⟦BG|bg_c02s01|Overgrown Sicilian garden at dawn, gravel path, lemon trees, low stone wall⟧
⟦TIME|07:10⟧
⟦BGM|c02_wall|sparse piano, sea wind, low drone⟧
旁白：天亮得很早，光从海那边过来，把石头晒出一层白。
旁白：一条三条腿的猎犬从橄榄树后面走出来，坐在你脚边。
尼科：“少校喜欢你。它不喜欢的人，会被它咬鞋。”
你：“它是你的？”
尼科：“先生的。他捡的，捡的时候只剩三条腿。”
旁白：尼科把一杯咖啡递给你，笑出一颗虎牙。
尼科：“小老板娘，早餐在温室。”
你：“我不是老板娘。”
尼科：“那你是什么？”
你：“人质。”
尼科：“人质没有早餐。这栋房子只给客人做早餐。”

# SCENE｜别墅 · 车库
⟦BG|bg_c02s02|Garage wall covered in hundreds of labeled keys, concrete floor, one empty hook⟧
⟦SET|nl_c02_fact_seen⟧
⟦TIME|09:00⟧
⟦BGM|c02_wall|sparse piano, sea wind, low drone⟧
旁白：车库的整面墙都是钥匙，一排一排，挂着纸牌，写着车牌号与年份。
旁白：你从头找到尾，手指擦过一层薄灰。
旁白：没有一把是车钥匙。车钥匙全在别人口袋里。
⟦MG|g_find_key⟧
<!-- MG_SPEC {"id":"g_find_key","chapter":2,"title_zh":"钥匙辨认","title_en":"Find the Key","type":"观察","scene":"车库钥匙墙","description":"根据车库钥匙墙上的标记找出能进入指定房间的钥匙","options":"A:先核对钥匙标记;B:随手取一把;C:跳过","correct":"A","duration_seconds":35,"win":"mg_g_find_key_win","on_win":"获得记下钥匙对应的区域而不是凭猜测闯入的核对记录；不直接改变客观真相","on_lose":"保留当前线索但不获得额外核对旗标；剧情继续","on_skip":"不参与小游戏；剧情继续，不扣好感","template":"需新建模板","fact_boundary":"题目是作者端基于该章线索新增的玩法，不宣称原剧本已有这些正确答案"} -->
旁白：最下面一行，有一个空钩子。纸牌还在，钥匙不在。
⟦ITEM|一张空钥匙牌|纸牌上写着 V.C. —— 2016，钩子上没有钥匙|🔖⟧
旁白：纸牌上写着：V.C. —— 2016。
你：“……”
旁白：那是你名字的缩写。2016 年，你在佛罗伦萨读书。

# SCENE｜别墅 · 后院矮墙
⟦BG|bg_c02s03|Low stone wall above the sea, dry grass, a woman's palm on the edge⟧
⟦TIME|09:40⟧
⟦BGM|c02_wall|sparse piano, sea wind, low drone⟧
旁白：墙只有一米六。墙外是斜坡，坡下是海。
旁白：你爬上墙，裙子勾在石头上，撕了一道。
旁白：他就站在墙下。没喊，也没拦，只是把手抬起来。
但丁：“跳。”
你：“你会接住我，然后把我关回去。”
但丁：“我会接住你。关不关，你自己决定。”
旁白：你跳了。
旁白：他接得很稳，一只手托住你的背，另一只手扣在你膝弯。
旁白：落地的时候，你的膝盖擦破了，他的衬衫肩膀被你抓出五道褶。
但丁：“墙外三十米有巡逻。四十米有海。海里有流。”
但丁：“你要走，我送你上船。但别用跳的。”
你：“为什么？”
但丁：“因为我懒得再捡一次。”

# SCENE｜别墅 · 医疗室
⟦BG|bg_c02s04|Small clinic room, glass cabinet, iodine, afternoon light through shutters⟧
⟦TIME|10:00⟧
⟦BGM|c02_wall|sparse piano, sea wind, low drone⟧
旁白：他让你坐在台子上，自己蹲下来，用镊子夹出你膝盖里的碎石。
旁白：动作很轻，像在处理一件不属于他的东西。他的呼吸打在你膝盖内侧，热的。
旁白：碘伏下去的时候，你的腿抖了一下。他的手停住，等你。拇指无意中擦过你腿上的软肉，又立刻移开。
你：“你不生气？”
但丁：“生气。”
你：“看不出来。”
但丁：“看得出来的人，已经不在了。”
旁白：他把纱布按上去，掌心覆在你的膝盖上，多停了两秒。掌心的茧很硬，却烫。
旁白：那两秒里，你听见自己心跳的位置变了。他的另一只手撑在台子边缘，离你大腿只有一指宽。他没有再近。
但丁：“疼就说。我停。”
旁白：他抬眼看你。灰绿色的眼睛很浅。你看见他喉结滚动了一下，却没有移开手。规则还在。三厘米。

# SCENE｜别墅 · 厨房
⟦BG|bg_c02s05|Large old kitchen, copper pots, a woman kneading dough, morning sun⟧
⟦TIME|11:30⟧
⟦BGM|c02_wall|sparse piano, sea wind, low drone⟧
旁白：厨房里全是面粉和黄油的甜味。比安卡在揉面，手腕一压一翻。
比安卡：“膝盖疼就坐着。别站着逞强。”
你：“他昨天在门口站到几点？”
比安卡：“你怎么知道他在门口。”
你：“地毯上有一道被踩塌的痕。”
比安卡：“三点。他怕你半夜跑，又不想让你听见他锁门。”
旁白：她把面团翻了个面，像顺口提起一件很小的事。
比安卡：“对了，橙花昨天全换了。你打喷嚏。”
你：“整栋房子？”
比安卡：“整栋房子。花园里那两棵也挖了。”

# SCENE｜别墅 · 书房（他不在）
⟦BG|bg_c02s06|Study, dark wood, a desk with a green lamp, drawers slightly open⟧
⟦TIME|15:00⟧
⟦BGM|c02_wall|sparse piano, sea wind, low drone⟧
旁白：他出门了。车声一走，整栋房子像松了一口气。
旁白：书房没有锁——今天没有。
旁白：抽屉里有钢笔、旧地图、一盒火柴，还有一张照片。
旁白：照片是五年前的葬礼，下雨。你站在墓前，抱着一幅画，浑身湿透。
旁白：照片背面有字，铅笔写的，很轻。
⟦PHOTO|葬礼上的照片|下雨的墓园，一个女孩抱着一幅画，浑身湿透|🔖⟧
旁白：别让她知道。
你：“……”
旁白：你把照片放回去，位置摆得和原来一样。
旁白：但你的手在抖，摆不准。

# SCENE｜别墅 · 客房 · 22:00
⟦BG|bg_c02s07|Bedroom door from inside, a folded paper slid under it, warm lamp⟧
⟦MG|nl_c02_review⟧
<!-- MG_SPEC {"id":"nl_c02_review","chapter":2,"title_zh":"围墙与书房规则·证据核对","title_en":"Evidence Check","type":"证据判断","scene":"本章末尾的背景场景","description":"对照“钥匙墙标记”和“第七条规矩”，区分可以核实的事实与推断","options":"A:分别记录两条来源并标注未证实之处;B:直接把两条合并成定论;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c02_review_win","on_win":"记录核对方法正确，获得本章复查线索；不自动解锁真凶","on_lose":"由角色指出证据缺口，仍可继续","on_skip":"跳过核对，剧情继续","template":"需新建模板","fact_boundary":"玩法只验证证据分类方法，不替原剧情作出未经证实的结论"} -->
⟦TIME|22:00⟧
⟦BGM|c02_wall|sparse piano, sea wind, low drone⟧
旁白：门缝下塞进来一张纸。打印的，七条。
旁白：一，不离开宅子，除非我陪。
旁白：二，不接陌生电话。
旁白：三，不吃别人递的东西。
旁白：四，晚上十点后不去西翼。
旁白：五，不问尼科关于港口的事。
旁白：六，不要问我为什么。
旁白：七，三个月后，你走，我不拦。
旁白：第六条被人用笔划掉了。划得很重，纸都破了。
旁白：你拉开门。走廊尽头，书房的门开着一条缝，暖光还是那条暖光。

# CHOICE｜他把第六条划掉了。你要问什么？
#### A｜问他为什么划掉第六条
⟦OPT|A|set:asked_why;trust_dante:3;suspicion:2;ax_know:2⟧
<!-- player_intent="追问被划掉的第七条规矩"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“你划掉的那条，是不是在说——我可以问？”
旁白：他抬眼，很久没说话，然后把笔放下。
但丁：“你可以问。我不一定答。”
#### B｜问他照片是谁放的
⟦OPT|B|set:asked_photo;love_dante:2;trust_dante:1;suspicion:3;ax_know:2⟧
<!-- player_intent="追问书房抽屉的照片"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“书房抽屉里那张照片，是你放的，还是你留的？”
旁白：他的手指在桌面上停住，指节白了一下。
但丁：“是我拍的。”
#### C｜什么都不问，把纸折好放进口袋
⟦OPT|C|set:said_nothing;trust_dante:2;love_dante:1;suspicion:-2;ax_salt:1⟧
<!-- player_intent="收起纸条、暂不继续问"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
旁白：你把纸折成四折，放进裙子口袋，转身回房。
旁白：走到一半，你听见身后有人说了一句很轻的话。
但丁：“第七条，是真的。”
# ·

<!-- HIDDEN_FALLBACK chapter=2: 若玩家表达不对应A/B/C，角色以当下语境追问一句澄清；不触发任何OPT效果，不替玩家选择；明确后再匹配。 -->
# CHAPTER 3｜保险箱

⟦GOAL|核对保险箱线索与哥哥的旧事|Verify evidence in the safe⟧
⟦DONE|say|决定先核实哪件证物|主动表态|请直接说出你准备怎么做。⟧
⟦DONE|flag|nl_c03_fact_seen|核实事实|先看看本章已经出现的关键事实。⟧
⟦SECRET|SEC-02|但丁匿名资助她十年：奖学金、工作室租金、那套她舍不得买的德国工具|knows:dante,bianca|reveal_from:3⟧

# SCENE｜别墅 · 书房 · 保险箱前
⟦BG|bg_c03s01|Study wall safe behind a hinged painting, four-dial lock, green desk lamp⟧
⟦TIME|14:00⟧
⟦BGM|c03_safe|single cello, clock-like pizzicato⟧
旁白：书房墙上有一幅画，画挂歪了三度。歪的那边，漆新。
旁白：画后面是保险箱。四位数字，黄铜转盘，边缘被摸得发亮。
旁白：你试了自己的生日。不动。
旁白：你试了签字那天。不动。
旁白：你试了七月十九。转盘咔地一声，像有人在你耳边应了一声。
⟦MG|g_code_safe⟧
<!-- MG_SPEC {"id":"g_code_safe","chapter":3,"title_zh":"保险箱线索","title_en":"Safe Clues","type":"比对","scene":"书房保险箱","description":"比较保险箱旁三件物品的日期与记录，选择可靠的核对方式","options":"A:逐件核对日期;B:直接试随机密码;C:跳过","correct":"A","duration_seconds":35,"win":"mg_g_code_safe_win","on_win":"获得得到一条可复查的时间线的核对记录；不直接改变客观真相","on_lose":"保留当前线索但不获得额外核对旗标；剧情继续","on_skip":"不参与小游戏；剧情继续，不扣好感","template":"需新建模板","fact_boundary":"题目是作者端基于该章线索新增的玩法，不宣称原剧本已有这些正确答案"} -->
旁白：门开了。里面没有钱，没有枪，没有账本。
旁白：三样东西，摆得很整齐。

# SCENE｜保险箱前 · 三件东西
⟦BG|bg_c03s02|Inside a wall safe, a wristwatch, a folded receipt, a deformed bullet on velvet⟧
⟦SET|nl_c03_fact_seen⟧
⟦TIME|14:06⟧
⟦BGM|c03_safe|single cello, clock-like pizzicato⟧
旁白：第一件是一只手表。表带磨白了，表盘有一道细裂。
旁白：第二件是一张收据，2016 年，佛罗伦萨修复学院，全额奖学金，受助人一栏写着 V. Conti。
⟦ITEM|一张旧收据|2016 年，佛罗伦萨修复学院，全额奖学金，受助人 V. Conti|🔖⟧
旁白：第三件是一枚子弹。变形了，铜壳上有一道很深的划痕。
⟦ITEM|一枚变形的子弹|铜壳上有很深的划痕，垫在深蓝色绒布上|🔖⟧
旁白：三件东西下面垫着一块深蓝色绒布，绒布上有折痕——说明它被打开过很多次。
⟦ITEM|一只旧手表|表带磨白，表盘有裂，背面刻着一行小字|🔖⟧

# SCENE｜书房 · 地板
⟦BG|bg_c03s03|Woman sitting on the floor of a study, watch in her palm, dust in the light⟧
⟦TIME|14:10⟧
⟦BGM|c03_safe|single cello, clock-like pizzicato⟧
旁白：你把表翻过来。
旁白：背面刻着：给卢卡，十八岁。
旁白：是你送的。你攒了四个月的钱，刻字那天刻错了两次。
旁白：你坐下去，坐在地板上，背靠着书架。
旁白：表还在走。秒针一格一格，像有人在里面很慢地敲门。
你：“你还走啊。”
旁白：你说话的时候，声音是平的。眼泪掉在表盘上，你赶紧擦掉。

# SCENE｜书房 · 他回来了
⟦BG|bg_c03s04|Man in a doorway, backlit, a safe open behind a woman on the floor⟧
⟦TIME|15:20⟧
⟦BGM|c03_safe|single cello, clock-like pizzicato⟧
旁白：门外有脚步声。不是比安卡——比安卡走路有面粉袋的沙沙声。
旁白：他站在门口，看见打开的保险箱，看见你手里的表。
旁白：他没有走过来。他把手插在口袋里，靠着门框。灰绿色的眼睛只看着你，像这栋房子里只剩你一个人。
但丁：“你可以问。”
你：“你为什么留着。”
但丁：“因为它是你的。十一年。我每天打开一次，确认还在。像确认你还活着。”
你：“我问的是表。”
但丁：“我答的也是表。但你真正想问的是——我有没有在想你。有。从五年前那个雨天开始，每天。名单第一行从来没换过。”
旁白：他停了一下，喉结轻动，仍站在三米外。他没有越过那道距离，只等你决定是否继续谈下去。
但丁：“我可以走过去。可以跪下来，把你的手按在我脸上。可以亲你掌心里的茧。说停，我就停。现在……你想让我站着，还是靠近？”

# SCENE｜别墅 · 餐厅
⟦BG|bg_c03s05|Long dinner table set for two, candles, one empty chair between them⟧
⟦TIME|19:30⟧
⟦BGM|c03_safe|single cello, clock-like pizzicato⟧
旁白：晚餐只有两个人。桌子却摆了十二个位子。全宅只有你和他的位置被用过。
旁白：你第一次没有把酒泼出去。你把杯子放在他够得到的地方。
你：“奖学金是你给的。”
但丁：“是。”
你：“十年。”
但丁：“十一年。第一年你还没考上。我查了你的成绩单，每一科。比安卡说我像疯了。”
你：“为什么。”
旁白：他切了一块鱼，把刺挑干净，才把盘子推到你面前。动作很慢，像在侍奉唯一值得侍奉的人。
但丁：“因为你画的一幅画。一个女人抱着一个孩子，从火里走出来。你十六岁画的。我看了那幅画，就知道这世界上只有一个人值得我把命放在她名字后面。”
旁白：你记得那幅画。你把它烧了。他却把烧之前的照片存了十一年。
但丁：“吃。我看着你吃，比自己吃更重要。你不吃，我今晚就不睡。”

# SCENE｜别墅 · 阳台
⟦BG|bg_c03s06|Stone balcony at night, sea wind, two glasses, a cigarette not lit⟧
⟦TIME|22:40⟧
⟦BGM|c03_safe|single cello, clock-like pizzicato⟧
旁白：他站在阳台上，手里有一支没点的烟，来回转。
旁白：海风把他的衬衫吹得贴在背上，你看见布料下面有一道很长的凸起——那道疤。他故意让你看见。
你：“你怎么会在葬礼上。”
但丁：“我在你家门口站了两个小时，等你父亲出来。雨把衬衫浇透了，我没动。因为我想看你。只看你。”
你：“他没出来。”
但丁：“没有。但你出来了。抱着一幅画，站在雨里，谁劝都不松手。”
旁白：他把烟收起来，没点。风太大了。他转过身，离你只有半步，体温烫过来。
但丁：“那时候我就知道，这家人里只有一个不是废物。只有你。我可以现在就亲你。可以把手放进你的衣服里，让你靠在栏杆上到一次。说停，我就停。风会盖住声音。你选。”
你：“你在夸我，还是在骂我父亲。”
但丁：“我在说——十一年了，我只想碰一个人。就是你。”

# SCENE｜书房门外 · 23:10
⟦BG|bg_c03s07|Study doorway from inside, a woman standing in it, a two-column list on the desk⟧
⟦MG|nl_c03_review⟧
<!-- MG_SPEC {"id":"nl_c03_review","chapter":3,"title_zh":"港口记录·证据核对","title_en":"Evidence Check","type":"证据判断","scene":"本章末尾的背景场景","description":"对照“货运单日期”和“名单左右栏”，区分可以核实的事实与推断","options":"A:分别记录两条来源并标注未证实之处;B:直接把两条合并成定论;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c03_review_win","on_win":"记录核对方法正确，获得本章复查线索；不自动解锁真凶","on_lose":"由角色指出证据缺口，仍可继续","on_skip":"跳过核对，剧情继续","template":"需新建模板","fact_boundary":"玩法只验证证据分类方法，不替原剧情作出未经证实的结论"} -->
⟦TIME|23:10⟧
⟦BGM|c03_safe|single cello, clock-like pizzicato⟧
旁白：今晚你没有躲在门外。你站在门口，敲了两下门框。
旁白：他抬头，把笔放下，往椅背上一靠。
旁白：桌上那张纸，左栏多了两个名字，右栏多了一个。
旁白：右栏那个名字是：塞尔吉奥·孔蒂。
你：“你要杀我叔叔。”
但丁：“我要护你。”
你：“这两个可以同时成立。”
但丁：“在这个家里，通常是的。”
旁白：你把盐罐放在他桌上，放在那张纸的右栏上，压住那个名字。
你：“那今晚，先护。”

# CHOICE｜盐罐压住了那个名字。你要往下问吗？
#### A｜问他叔叔做了什么
⟦OPT|A|set:knows_port;trust_dante:3;suspicion:3;love_dante:1;ax_know:2⟧
<!-- player_intent="追问父亲为何被写入名单右栏及港口货单"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“他做了什么，值得上你的右栏？”
旁白：他从抽屉里拿出一张港口的货运单，推过来。上面的签名，是你父亲的。
但丁：“看日期。你哥哥死的前一天。”
#### B｜问他名单的规则
⟦OPT|B|set:knows_rule;trust_dante:2;love_dante:2;suspicion:1;ax_list:1⟧
<!-- player_intent="追问名单左右栏是谁制定的"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“左栏右栏，谁定的？”
旁白：他把纸翻过来。背面写着一行更小的字：一个名字，一条命，不能两边都写。
但丁：“我定的。所以我从来不写自己。”
#### C｜把盐罐留在那里，转身走
⟦OPT|C|set:left_salt;attraction:2;trust_dante:1;suspicion:-1;ax_body:1⟧
<!-- player_intent="暂不追问，带着盐罐离开"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
旁白：你什么也没问，转身走了。
旁白：第二天早上，那只盐罐回到你门外，里面多了一小撮新的盐。
# ·

<!-- HIDDEN_FALLBACK chapter=3: 若玩家表达不对应A/B/C，角色以当下语境追问一句澄清；不触发任何OPT效果，不替玩家选择；明确后再匹配。 -->
# CHAPTER 4｜衣柜

⟦GOAL|查明衣柜事件背后是谁在隐瞒|Uncover the wardrobe incident⟧
⟦DONE|say|当面追问事件的关键细节|主动表态|请直接说出你准备怎么做。⟧
⟦DONE|flag|nl_c04_fact_seen|核实事实|先看看本章已经出现的关键事实。⟧
⟦SECRET|SEC-06|停战需要一个死人：卡普阿诺要她在三个月内死，协议才生效|knows:dante,sergio,capuano|reveal_from:4⟧

# SCENE｜别墅 · 会客厅
⟦BG|bg_c04s01|Formal salon, two leather armchairs facing each other, a third chair far away⟧
⟦TIME|11:00⟧
⟦BGM|c04_wardrobe|muffled strings, heartbeat, clock ticking⟧
旁白：卡普阿诺来的时候，带了六个人。他自己只坐一张椅子。
旁白：他六十岁，手背上有一块老年斑，笑起来像在数你的骨头。
旁白：但丁把你安排在最远的那张椅子上，靠门。
卡普阿诺：“这就是孔蒂家的女儿？比照片上瘦。”
但丁：“她住在这里。”
卡普阿诺：“住三个月。”
但丁：“对。”
卡普阿诺：“三个月之后呢？”
旁白：但丁没有立刻回答。他端起杯子，喝了一口水。
但丁：“三个月之后，她自己决定。”

# SCENE｜走廊 · 十一点二十
⟦BG|bg_c04s02|Narrow corridor, a man's hand on a woman's shoulder, urgent⟧
⟦SET|nl_c04_fact_seen⟧
⟦TIME|11:20⟧
⟦BGM|c04_wardrobe|muffled strings, heartbeat, clock ticking⟧
旁白：他出来接一个电话，走到走廊深处，回头看你一眼。
旁白：那一眼很短，但你读懂了：跟上来。
但丁：“回房间。”
你：“我没有锁。”
旁白：他停了一秒。然后抓住你的手腕，把你推进走廊尽头那间更衣室。
但丁：“衣柜。进去。别出声。”
你：“为什么。”
但丁：“因为他们现在要谈的事，你不能听。听完你就不能活了。”
旁白：柜门关上的时候，他的手指从门缝里伸进来，被你一把抓住。

# SCENE｜更衣室 · 衣柜内
⟦BG|bg_c04s03|Inside a dark wardrobe, slats of light, folded shirts, a woman's eye at the gap⟧
⟦TIME|11:24⟧
⟦BGM|c04_wardrobe|muffled strings, heartbeat, clock ticking⟧
旁白：衣柜里有他的衬衫，樟脑和雪松的味道压得很近。
旁白：门外，椅子被拖动。有人坐下。
卡普阿诺：“停战书第九条，你自己写的。担保人死，协议生效。”
但丁：“她不是担保人。她是客人。”
卡普阿诺：“在纸上她是担保人。”
卡普阿诺：“三个月。三个月后我要看见棺材。不然我们重新谈，用枪谈。”
⟦MG|g_hold_hide⟧
<!-- MG_SPEC {"id":"g_hold_hide","chapter":4,"title_zh":"衣柜静默","title_en":"Stay Hidden","type":"节拍","scene":"更衣室衣柜","description":"有人靠近衣柜时选择不暴露位置的做法","options":"A:先听脚步再行动;B:立刻推门;C:跳过","correct":"A","duration_seconds":35,"win":"mg_g_hold_hide_win","on_win":"获得记住客人离开的方向的核对记录；不直接改变客观真相","on_lose":"保留当前线索但不获得额外核对旗标；剧情继续","on_skip":"不参与小游戏；剧情继续，不扣好感","template":"需新建模板","fact_boundary":"题目是作者端基于该章线索新增的玩法，不宣称原剧本已有这些正确答案"} -->
旁白：你的呼吸在衣柜里变得很响。你用手背压住嘴。
旁白：门缝外，他的手指动了一下，回握住你。

# SCENE｜衣柜内 · 无声
⟦BG|bg_c04s04|Extreme close up of two hands clasped through a gap in a wardrobe door⟧
⟦TIME|11:31⟧
⟦BGM|c04_wardrobe|muffled strings, heartbeat, clock ticking⟧
旁白：卡普阿诺还在说话。数字，航线，码头，分成。
旁白：你一个字都听不进去。你只听见自己心跳，和门缝外另一个人的心跳。
旁白：他的手很热。掌心有茧，指腹压在你的指节上，一下一下，很慢。
旁白：像在数：一，二，三。
⟦CG|hl_03|Two hands clasped through the gap of a wardrobe door, slats of light, close up⟧
旁白：数到七，你的呼吸跟上了他的。
⟦FREE|此刻你要做什么？|握紧他的手|松开|敲一下柜门⟧

# SCENE｜会客厅 · 客人走后
⟦BG|bg_c04s05|Salon after guests leave, two glasses, one untouched, curtains breathing⟧
⟦TIME|12:40⟧
⟦BGM|c04_wardrobe|muffled strings, heartbeat, clock ticking⟧
旁白：大门关上。六辆车，一辆一辆开走。
旁白：柜门被拉开。光刺得你睁不开眼。
旁白：你站在一堆衬衫中间，手还在抖，抖得连裙摆都在动。樟脑和雪松的味道还贴在你皮肤上。
旁白：他没有说话。他伸手，把你从衣柜里抱出来。
旁白：他伸手扶住你，等你站稳才松开。你们离得很近，能听见他急促的心跳；他低声问你有没有受伤。
但丁：“呼吸。”
你：“我在呼吸。”
但丁：“你在发抖。”
你：“那也是呼吸的一种。”
旁白：他的拇指在你后颈轻轻摩挲了一下，然后停住。三厘米的规则还在，却已经破了半寸。
但丁：“我可以再抱一会儿。或者松手。你说。”
旁白：他没有亲你。只是把下巴搁在你头顶，呼吸打在你发顶，等你自己决定要不要把脸埋进他领口。

# SCENE｜客房 · 深夜
⟦BG|bg_c04s06|Bedroom at night, a chair pulled to the doorway, a man sitting in it⟧
⟦TIME|02:10⟧
⟦BGM|c04_wardrobe|muffled strings, heartbeat, clock ticking⟧
旁白：你睡不着。门开着，走廊的灯亮着。
旁白：他坐在门外的椅子上，衬衫没换，手里一杯冷掉的咖啡。整栋房子只有他的呼吸和你的。
你：“我会死吗。”
但丁：“不会。有人想动你，先从我尸体上跨过去。”
你：“你保证不了。”
但丁：“我保证得了。我把名字写在你前面十一年了。写的时候就决定了——你死，我先死。”
旁白：他把咖啡放在地上，声音很轻。灰绿色的眼睛在黑暗里只看着你。
但丁：“这栋房子里有二十三个人。二十二个听我的。第二十三个是你。只有你，我听你的。你说走，我送。你说留，我守。你说碰，我碰。现在……你想让我进来，还是继续坐在门外？”
你：“第二十三个呢。”
但丁：“第二十三个是你。永远是你。这栋房子里，我只为一个人破规矩。”

# SCENE｜别墅 · 早餐
⟦BG|bg_c04s07|Breakfast table, sunlight, a salt cellar pushed across the cloth⟧
⟦MG|nl_c04_review⟧
<!-- MG_SPEC {"id":"nl_c04_review","chapter":4,"title_zh":"客人来访·证据核对","title_en":"Evidence Check","type":"证据判断","scene":"本章末尾的背景场景","description":"对照“走廊十一点二十”和“衣柜里的脚步”，区分可以核实的事实与推断","options":"A:分别记录两条来源并标注未证实之处;B:直接把两条合并成定论;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c04_review_win","on_win":"记录核对方法正确，获得本章复查线索；不自动解锁真凶","on_lose":"由角色指出证据缺口，仍可继续","on_skip":"跳过核对，剧情继续","template":"需新建模板","fact_boundary":"玩法只验证证据分类方法，不替原剧情作出未经证实的结论"} -->
⟦TIME|08:30⟧
⟦BGM|c04_wardrobe|muffled strings, heartbeat, clock ticking⟧
旁白：早餐桌上只有两样东西是热的：面包，和他的手。全宅只有你的位置被他亲手摆过。
旁白：他把盐罐推到你面前，推得很慢，像在递一份合同。也像在递命。
但丁：“在这个家里，吃过盐的人，我护。撒过盐的人，我娶。十一年了，我只等一个人撒。”
旁白：你捏了一小撮盐。
旁白：你没有放进嘴里。你伸手，把盐撒在他的手背上。
旁白：他看了看手背上的盐粒，取过餐巾轻轻擦净，抬眼时却仍带着一点难以捉摸的笑意。
旁白：你忽然意识到，他始终没有替你作决定。那份安静的耐心，比任何逼近都更令人心绪不宁。
⟦CG|hl_04|Salt sprinkled on the back of a man's hand, his lips touching it, morning light⟧
但丁：“现在你也在名单上了。第一行。唯一一行。从今天起，这栋房子里所有人都知道——我只护你，只想你，只为你破规矩。”
你：“我本来就在。”
但丁：“不一样。这次是你自己写的。我可以现在就亲你。可以把手放进你的裙子里，让你在这张桌子上到一次。说停，我就停。早餐还热着。你选。”

# CHOICE｜他把你的盐吃了。你要往前一步吗？
#### A｜问他三个月后到底怎么打算
⟦OPT|A|set:knows_island;love_dante:2;attraction:2;suspicion:3;ax_family:1⟧
<!-- player_intent="追问三个月后的去向或母亲出生的岛"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“三个月后，你打算把我送到哪里？”
旁白：他把杯子放下，看着你，说了一个地名。那是你母亲出生的岛。
但丁：“那里有人等我一句话，护你一辈子。”
#### B｜伸手，碰他手背上被盐撒过的地方
⟦OPT|B|set:touched_hand;attraction:5;consent:10;love_dante:2;ax_body:3⟧
<!-- player_intent="主动请求或同意触碰但丁的手"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
旁白：你的指尖按在他的手背上。他没有躲。
旁白：他的呼吸慢了半拍，然后他把手翻过来，掌心朝上，让你放。
你：“这不算你碰我。”
但丁：“不算。”
#### C｜把盐罐推回去，说一句让他记住的话
⟦OPT|C|set:asked_truth;trust_dante:3;suspicion:4;love_dante:1;ax_know:1⟧
<!-- player_intent="要求先讲真相、不接受被保护代替知情"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“我不需要谁护我一辈子。我需要有人告诉我真话。”
旁白：他看了你很久，久到面包凉了。
但丁：“那你要有准备。真话通常不好听。”
# ·

<!-- HIDDEN_FALLBACK chapter=4: 若玩家表达不对应A/B/C，角色以当下语境追问一句澄清；不触发任何OPT效果，不替玩家选择；明确后再匹配。 -->
# CHAPTER 5｜晚宴

⟦GOAL|在晚宴上辨别谁在试探你|Identify who is testing you at dinner⟧
⟦DONE|say|明确回应席间的试探|主动表态|请直接说出你准备怎么做。⟧
⟦DONE|flag|nl_c05_fact_seen|核实事实|先看看本章已经出现的关键事实。⟧
⟦SECRET|SEC-01|卢卡的死是塞尔吉奥下的令；但丁赶到时晚到七分钟|knows:sergio,capuano|reveal_from:8⟧

# SCENE｜别墅 · 长餐厅
⟦BG|bg_c05s01|Long banquet hall, twenty seats, wine decanters, family portraits on dark walls⟧
⟦TIME|19:30⟧
⟦BGM|c05_dinner|waltz slightly out of tune, crowd murmur⟧
旁白：费拉罗家的晚宴，二十个位子，坐了十九个人。
旁白：所有人都在看你，看得很有礼貌。礼貌得像在量一件货物。
旁白：卢西亚坐在但丁右手边，黑色西装裙，袖口一枚很小的银别针。
卢西亚：“孔蒂小姐。听说你是修复师。”
你：“壁画。”
卢西亚：“墙上那种。”
你：“对。掉下来会砸死人的那种。”
旁白：她笑了一下，笑得很浅，但眼睛里有赞同。

# SCENE｜长餐厅 · 桌边
⟦BG|bg_c05s02|Woman carrying a tray of twelve wine glasses along a long table⟧
⟦SET|nl_c05_fact_seen⟧
⟦TIME|19:52⟧
⟦BGM|c05_dinner|waltz slightly out of tune, crowd murmur⟧
旁白：你主动去端酒。不是为了帮忙。
旁白：端着托盘的时候，没有人会停下来防你。
旁白：十二杯，从桌子的这一头走到那一头，你能听见每一段对话的尾巴。
⟦MG|g_balance_tray⟧
<!-- MG_SPEC {"id":"g_balance_tray","chapter":5,"title_zh":"托盘平衡","title_en":"Balance the Tray","type":"节拍","scene":"长餐厅","description":"在晚宴上稳住托盘，同时观察谁主动伸手碰杯","options":"A:稳住托盘并看清杯位;B:立即转身;C:跳过","correct":"A","duration_seconds":35,"win":"mg_g_balance_tray_win","on_win":"获得记住敬酒时杯子的位置的核对记录；不直接改变客观真相","on_lose":"保留当前线索但不获得额外核对旗标；剧情继续","on_skip":"不参与小游戏；剧情继续，不扣好感","template":"需新建模板","fact_boundary":"题目是作者端基于该章线索新增的玩法，不宣称原剧本已有这些正确答案"} -->
旁白：第七杯的时候，你听见有人在说：那孩子死得正好。
旁白：第十杯的时候，你听见另一个声音说：不是正好，是算好的。
旁白：你手很稳。你把最后一杯放在但丁面前。

# SCENE｜长餐厅 · 席间
⟦BG|bg_c05s03|Close up, a woman's wine glass, a man's hand beside it, candlelight⟧
⟦TIME|20:10⟧
⟦BGM|c05_dinner|waltz slightly out of tune, crowd murmur⟧
卢西亚：“你知道他上一任未婚妻怎么死的吗。”
你：“不知道。”
卢西亚：“车。山路。刹车。”
你：“你是想吓我，还是想帮我。”
卢西亚：“都有。这栋房子里，这两件事通常一起做。”
旁白：她端起杯子，碰了碰你的杯沿。
卢西亚：“我是他的表妹，也是他的律师。他让我查过你。”
你：“查出什么。”
卢西亚：“查出你干净得不像孔蒂家的人。”

# SCENE｜长餐厅 · 敬酒
⟦BG|bg_c05s04|Old man standing with a glass raised, red face, others laughing⟧
⟦TIME|20:40⟧
⟦BGM|c05_dinner|waltz slightly out of tune, crowd murmur⟧
旁白：一个上了年纪的男人站起来敬酒。衬衫绷在肚子上，戒指勒进肉里。
旁白：他讲了一个笑话。关于五年前，关于一个姓孔蒂的年轻人，关于一条没有被修好的路。
旁白：有人笑了。笑声很短，像被掐住。
老头：“那小子开车跟疯子一样。我们只是让他停一下。”
旁白：整张桌子安静下来。
旁白：你的手指在桌布下面抠住木头的边缘，指甲缝里进了蜡。

# SCENE｜长餐厅 · 他放下杯子
⟦BG|bg_c05s05|Man standing, glass set down, twenty faces turned toward him⟧
⟦TIME|20:42⟧
⟦BGM|c05_dinner|waltz slightly out of tune, crowd murmur⟧
旁白：但丁站起来。他把杯子放在桌上，放得很轻。
但丁：“是我签的命令。”
旁白：二十张脸一起转过来。
但丁：“七月十九，晚上十点四十。我签的字。”
旁白：他说话的时候不看你。他看着那个老头。
但丁：“谁再说这件事，就是说我。说我，可以。说她哥哥，不行。”
旁白：老头坐下了。椅子腿在地板上刮出一声很难听的声音。

# SCENE｜长餐厅 · 第二杯
⟦BG|bg_c05s06|Red wine thrown across a man's face, no one moving, candle flames⟧
⟦TIME|20:47⟧
⟦BGM|c05_dinner|waltz slightly out of tune, crowd murmur⟧
旁白：你站起来。你的杯子还在手里。
旁白：整个餐厅的人都在等你把它放下。
旁白：你泼了。这一次是脸上。
旁白：酒顺着他的下颌滴到领口里。他没有擦。
你：“你签的。”
但丁：“我签的。”
你：“为什么。”
但丁：“因为当时只有这个选择。”
旁白：你把杯子倒扣在桌上，转身走出去。裙摆扫过一排椅背。

# SCENE｜庭院 · 雨
⟦BG|bg_c05s07|Courtyard in rain, gravel, a woman walking away, a man under the arch not following⟧
⟦TIME|20:55⟧
⟦BGM|c05_dinner|waltz slightly out of tune, crowd murmur⟧
旁白：外面在下雨。西西里的雨不温柔，砸在地上会弹起来。
旁白：你走到院子中间，才发现自己没有鞋。
旁白：尼科追出来，把外套披在你肩上。
尼科：“签字的人不是他。”
你：“他自己说的。”
尼科：“他说的是命令从他这栋房子里出去的。签字的是另一个人。”
你：“谁。”
尼科：“我现在说，你今晚就会去杀他。然后你明天就会死。”
旁白：他抓住你的手臂，力气很大。
尼科：“你要是想活到知道真相那天，就先学会不动。”

# SCENE｜庭院 · 回头看
⟦BG|bg_c05s08|Man standing under a stone arch in the rain, hands at his sides, not moving⟧
⟦MG|nl_c05_review⟧
<!-- MG_SPEC {"id":"nl_c05_review","chapter":5,"title_zh":"晚宴试探·证据核对","title_en":"Evidence Check","type":"证据判断","scene":"本章末尾的背景场景","description":"对照“敬酒的杯位”和“雨中对话”，区分可以核实的事实与推断","options":"A:分别记录两条来源并标注未证实之处;B:直接把两条合并成定论;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c05_review_win","on_win":"记录核对方法正确，获得本章复查线索；不自动解锁真凶","on_lose":"由角色指出证据缺口，仍可继续","on_skip":"跳过核对，剧情继续","template":"需新建模板","fact_boundary":"玩法只验证证据分类方法，不替原剧情作出未经证实的结论"} -->
⟦TIME|21:05⟧
⟦BGM|c05_dinner|waltz slightly out of tune, crowd murmur⟧
旁白：你回头。
旁白：他站在拱门下，雨落在离他一寸的地方。
旁白：他没有追，也没有回屋。他就那样站着，像一根钉在地上的桩。
旁白：雨水从他额角流下来，经过那道旧伤，从下颌滴下去。
⟦CG|hl_05|Man standing under a stone arch in heavy rain, hands at his sides, wide shot⟧
旁白：你忽然意识到一件事：他刚才在所有人面前，把一件不属于他的罪，认了下来。
旁白：为了保护谁？
你：“……”
旁白：他隔着雨看你。嘴唇动了一下，没有出声。
旁白：你看懂了那两个字：回去。

# CHOICE｜雨里那个人在等你回去。你怎么走？
#### A｜走回去，站到他面前
⟦OPT|A|set:demanded_half;love_dante:3;attraction:4;suspicion:2;ax_salt:2⟧
<!-- player_intent="质问但丁在晚宴究竟保护了谁"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“你刚才那句话，是在护我，还是在护你自己？”
旁白：他低头看你，雨水落在他睫毛上。
但丁：“都在。”
你：“那就把另一半真话给我。”
#### B｜转身，从侧门自己回房
⟦OPT|B|set:walked_alone;attraction:3;love_dante:1;trust_dante:-1;ax_body:1⟧
<!-- player_intent="独自回房，不要陪同"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
旁白：你从侧门回房，一路滴水，把走廊的地毯踩出一串深色的印。
旁白：那串印第二天早上还在。没有人擦。
#### C｜把尼科的外套还给他，走进雨里
⟦OPT|C|set:three_steps;trust_dante:2;suspicion:-2;attraction:1;ax_body:-2⟧
<!-- player_intent="要求但丁保持三步距离"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“我自己走。”
旁白：你在雨里走了十步，身后的脚步声跟上来，不快不慢，隔着三步。
但丁：“三步。再近你就要骂人了。”
# ·

<!-- HIDDEN_FALLBACK chapter=5: 若玩家表达不对应A/B/C，角色以当下语境追问一句澄清；不触发任何OPT效果，不替玩家选择；明确后再匹配。 -->
# CHAPTER 6｜酒窖

⟦GOAL|查清酒窖里隐藏的名单关联|Trace the list through the wine cellar⟧
⟦DONE|say|决定是否向但丁说出你的发现|主动表态|请直接说出你准备怎么做。⟧
⟦DONE|flag|nl_c06_fact_seen|核实事实|先看看本章已经出现的关键事实。⟧
⟦SECRET|SEC-10|奥雷利奥·孔蒂知道儿子怎么死的，收了塞尔吉奥的钱，选择沉默|knows:aurelio,sergio|reveal_from:6⟧

# SCENE｜别墅 · 客房 · 冷战第三天
⟦BG|bg_c06s01|Bedroom, untouched breakfast tray, a woman at the window counting footsteps⟧
⟦TIME|08:00⟧
⟦BGM|c06_cellar|double bass, dripping water, low brass⟧
旁白：冷战第三天。你们在走廊里擦肩，谁都不看谁。
旁白：但你开始数他的脚步。
旁白：早上七点十二，经过你门口，停两秒。
旁白：下午三点四十，经过，不停。
旁白：晚上十一点，经过，走得很慢，像在等门开。
旁白：门没有开。第三天，你数到第三次慢下来的脚步时，手机响了。

# SCENE｜客房 · 父亲的电话
⟦BG|bg_c06s02|Phone on a bed, a woman sitting very straight, curtains half drawn⟧
⟦SET|nl_c06_fact_seen⟧
⟦TIME|21:15⟧
⟦BGM|c06_cellar|double bass, dripping water, low brass⟧
旁白：屏幕上是你父亲的号码。你盯着它响了四声才接。
⟦CALL|奥雷利奥|他喝了酒，声音发飘，背景里有电视⟧
奥雷利奥：“薇维。别再查了。”
你：“爸。”
奥雷利奥：“你叔叔说，只要你安安分分待三个月，家里什么都好。”
你：“卢卡是怎么死的。”
奥雷利奥：“……你别问了。”
你：“你告诉我一个字，我就停。”
旁白：电话那头有很长一段呼吸声，然后是一声很轻的、像被掐断的叹息。
奥雷利奥：“是我没本事。”
⟦/CALL⟧
旁白：电话挂了。你握着手机，握到屏幕自己黑掉。
旁白：他没说不是但丁。他只说，是他没本事。

# SCENE｜别墅 · 酒窖
⟦BG|bg_c06s03|Old wine cellar, brick vaults, dust in lamplight, bottles laid in racks⟧
⟦TIME|20:00⟧
⟦BGM|c06_cellar|double bass, dripping water, low brass⟧
旁白：酒窖在房子底下，砖拱，灯很暗。空气里是湿木头和旧酒的味道。
旁白：尼科在楼上喊，说今晚有盲品，客人到了，让你下去凑数。
旁白：你下去的时候，他已经站在那里，手里一只空杯。
旁白：他把杯子递给你，没说话。这是三天来他第一次主动递东西给你。
⟦MG|g_mem_wine⟧
<!-- MG_SPEC {"id":"g_mem_wine","chapter":6,"title_zh":"酒标记忆","title_en":"Wine Labels","type":"记忆","scene":"酒窖","description":"观察酒窖中酒瓶的标签并找出与名单对应的一项","options":"A:对照年份与批次;B:只凭颜色;C:跳过","correct":"A","duration_seconds":35,"win":"mg_g_mem_wine_win","on_win":"获得记下酒标上的可核查信息的核对记录；不直接改变客观真相","on_lose":"保留当前线索但不获得额外核对旗标；剧情继续","on_skip":"不参与小游戏；剧情继续，不扣好感","template":"需新建模板","fact_boundary":"题目是作者端基于该章线索新增的玩法，不宣称原剧本已有这些正确答案"} -->
旁白：六只杯子，六种酒。你喝到第四只的时候，忽然尝出一点很熟悉的东西。
旁白：橙花。是那种被挖掉的花。

# SCENE｜酒窖 · 深处
⟦BG|bg_c06s04|Two people between wine racks, a single lamp, deep shadows⟧
⟦TIME|21:40⟧
⟦BGM|c06_cellar|double bass, dripping water, low brass⟧
旁白：客人走了。他没有上楼。
旁白：他站在最里面那排酒架前，手指停在一瓶没有标签的酒上。
你：“命令是你签的吗。”
但丁：“不是。”
旁白：他转过身。灯光从下面打上来，把他的脸切成两半。
但丁：“签字的是你叔叔。用你父亲的名义。”
你：“那你为什么认。”
但丁：“因为那晚在场的人，现在只剩三个。一个是他，一个是我，一个是死人。”
但丁：“如果我认了，他就不会急着杀第二个。”

# SCENE｜酒窖 · 半句真话
⟦BG|bg_c06s05|Close up, a man's jaw, a woman's hand near his, a bottle between them⟧
⟦TIME|21:46⟧
⟦BGM|c06_cellar|double bass, dripping water, low brass⟧
你：“你到的时候，我哥哥还活着吗。”
旁白：他沉默了很久。久到你以为他不会答。
但丁：“活着。”
你：“……”
但丁：“车翻在路边，他还有气。我把他从驾驶座拖出来的时候，他抓着我领子。”
你：“他说什么。”
但丁：“他说，别让我妹妹查。”
旁白：你的膝盖软了一下，背撞在酒架上，一瓶酒晃了晃。
旁白：他伸手扶住那瓶酒，没有扶你。
但丁：“我没有救下他。我晚到了七分钟。”

# SCENE｜酒窖 · 手背
⟦BG|bg_c06s06|Two hands on a dusty wine rack, one finger touching the other's knuckle⟧
⟦TIME|21:52⟧
⟦BGM|c06_cellar|double bass, dripping water, low brass⟧
旁白：你伸手，碰了一下他的手背。
旁白：他没有躲。也没有反过来握。
旁白：他就让那只手停在那里，像一件被允许靠近的东西。掌心的茧很硬，却烫。
你：“七分钟。你在做什么。”
但丁：“在跟一个人说话。一个我以为能拖住的人。”
你：“谁。”
但丁：“你叔叔。”
旁白：酒窖的灯忽明忽暗。他下意识握住你的手腕，随即松开，退开半步让你站稳。两人之间只隔着一束摇晃的灯光。
但丁：“还有八十七天。八十七天里，我每天都想把你按在这里，让你叫我的名字。但我不会。除非你先说要。说停，我就停。现在……你想让我松手，还是继续？”
你：“什么。”
但丁：“你在这里的日子。每一天我都在数。不是因为期限，是因为我想把每一天都留给你。这栋房子里，只有你的名字值得我破规矩。”
旁白：他低头，嘴唇几乎贴上你的，却停在一厘米外。呼吸打在你唇上，热的。他在等你先动。

# SCENE｜书房 · 名单
⟦BG|bg_c06s07|Desk lamp, a list with two columns, a new name in the right column⟧
⟦MG|nl_c06_review⟧
<!-- MG_SPEC {"id":"nl_c06_review","chapter":6,"title_zh":"父亲的去向·证据核对","title_en":"Evidence Check","type":"证据判断","scene":"本章末尾的背景场景","description":"对照“酒窖名单”和“当面问父亲的机会”，区分可以核实的事实与推断","options":"A:分别记录两条来源并标注未证实之处;B:直接把两条合并成定论;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c06_review_win","on_win":"记录核对方法正确，获得本章复查线索；不自动解锁真凶","on_lose":"由角色指出证据缺口，仍可继续","on_skip":"跳过核对，剧情继续","template":"需新建模板","fact_boundary":"玩法只验证证据分类方法，不替原剧情作出未经证实的结论"} -->
⟦TIME|23:05⟧
⟦BGM|c06_cellar|double bass, dripping water, low brass⟧
旁白：你没敲门就进去了。他跟在你后面，没有拦。
旁白：桌上那张纸，右栏今晚多了一个名字。
旁白：奥雷利奥·孔蒂。
你：“那是我父亲。”
但丁：“我知道。”
你：“你要清他？”
但丁：“我要把他从右栏挪到左栏。但他自己得先站起来。”
旁白：他把笔递给你。
但丁：“你写。你比我更有资格决定他在哪一栏。”
旁白：笔很重。你握着它，手心出汗。

# CHOICE｜笔在你手里。你父亲的名字，写在哪一栏？
#### A｜写在左栏
⟦OPT|A|set:father_left;love_dante:2;trust_dante:3;suspicion:1;ax_family:1⟧
<!-- player_intent="明确决定将父亲写入名单左栏并承担后果"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
旁白：你写下去，笔尖压得很重，纸背都凸起来。
你：“他懦弱，但他是我爸。”
但丁：“那就护。”
#### B｜先不写，把笔放下
⟦OPT|B|set:want_meet_father;trust_dante:1;love_dante:3;suspicion:1;ax_family:1⟧
<!-- player_intent="要求先与父亲当面谈话"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“我要先见他一面。当着他的面问。”
旁白：他把纸收起来，折好，放进抽屉。
但丁：“我陪你去。他不会在你面前说真话，但会在我在的时候说。”
#### C｜写在右栏，然后划掉
⟦OPT|C|set:refused_choice;love_dante:4;trust_dante:2;attraction:2;ax_independence:2⟧
<!-- player_intent="拒绝由自己裁定父亲生死"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
旁白：你写了，又划掉。划了很多道，纸都破了。
你：“我不选。这不是我该做的选择。”
旁白：他看着那道破口，很久，然后说了一句你没想到的话。
但丁：“对。这是我该做的。所以给我。”
# ·

<!-- HIDDEN_FALLBACK chapter=6: 若玩家表达不对应A/B/C，角色以当下语境追问一句澄清；不触发任何OPT效果，不替玩家选择；明确后再匹配。 -->
# CHAPTER 7｜佛罗伦萨

⟦GOAL|在佛罗伦萨验证修复工作里的异常|Verify evidence in Florence⟧
⟦DONE|say|决定怎样保护工作室的证据|主动表态|请直接说出你准备怎么做。⟧
⟦DONE|flag|nl_c07_fact_seen|核实事实|先看看本章已经出现的关键事实。⟧
⟦SECRET|SEC-09|她三个月前画过一张他的侧脸，画完就忘了；那张画背面写着日期|knows:viviana|reveal_from:7⟧

# SCENE｜别墅 · 门厅 · 早晨
⟦BG|bg_c07s01|Villa foyer, a small suitcase, a woman in a coat, marble floor⟧
⟦TIME|07:20⟧
⟦BGM|c07_studio|piano and paper, distant church bells⟧
旁白：你以修复项目为由申请回佛罗伦萨。合同是真的，项目也是真的。
旁白：他把车钥匙放在门厅的托盘上，钥匙下面压着一张纸。
旁白：纸上写着两个车牌号，和一行字：这两辆车跟着你。
你：“我不需要保镖。”
但丁：“他们不进去。他们只在街对面喝咖啡。”
你：“你把我的生活安排得像一份行程表。”
但丁：“我安排的是别人不能碰你的时间。”
旁白：他把行李箱提起来，放进后备箱，动作很自然，像做过很多次。

# SCENE｜佛罗伦萨 · 工作室门外
⟦BG|bg_c07s02|Old Florentine street, wooden studio door, scratch marks around the lock⟧
⟦SET|nl_c07_fact_seen⟧
⟦TIME|16:00⟧
⟦BGM|c07_studio|piano and paper, distant church bells⟧
旁白：工作室在一栋老楼的二层，楼梯很窄，墙上有人用铅笔写过字。
旁白：门锁换了。换得很新，但装得很差，锁芯歪了半毫米。
旁白：屋里没有翻乱。抽屉是关着的，画架是正的。
旁白：太整齐了。整齐得像有人来过，并且很懂你。
旁白：你数了三遍，只少一样东西：卢卡的遗物盒。

# SCENE｜工作室 · 窗
⟦BG|bg_c07s03|Studio interior, window blown open, drawings lifting into the air, dust and light⟧
⟦TIME|16:40⟧
⟦BGM|c07_studio|piano and paper, distant church bells⟧
旁白：窗被风吹开。桌上的素描一张一张飞起来，像一群受惊的鸟。
旁白：你扑过去抓。纸边割手，你抓到第三张的时候，指尖已经有血。
⟦MG|g_catch_petals⟧
<!-- MG_SPEC {"id":"g_catch_petals","chapter":7,"title_zh":"修复碎片","title_en":"Restore the Fragment","type":"拼图","scene":"佛罗伦萨工作室","description":"从工作室窗边散落的纸片中找出能与旧画边缘吻合的一块","options":"A:按纸张边缘与颜料痕迹比对;B:选最鲜艳的;C:跳过","correct":"A","duration_seconds":35,"win":"mg_g_catch_petals_win","on_win":"获得保留能说明旧画来源的碎片的核对记录；不直接改变客观真相","on_lose":"保留当前线索但不获得额外核对旗标；剧情继续","on_skip":"不参与小游戏；剧情继续，不扣好感","template":"需新建模板","fact_boundary":"题目是作者端基于该章线索新增的玩法，不宣称原剧本已有这些正确答案"} -->
旁白：最后一张飘到窗台外面，挂在铁栏上，晃。
旁白：你伸手把它拿回来。翻过来的时候，你停住了。

# SCENE｜工作室 · 那张画
⟦BG|bg_c07s04|A pencil portrait of a man in profile, dated in pencil at the corner⟧
⟦TIME|16:45⟧
⟦BGM|c07_studio|piano and paper, distant church bells⟧
旁白：是一张侧脸。很短的黑发，眉骨很高，下颌有一道很淡的旧伤。
旁白：画得不算好。耳朵的比例错了，脖子太粗。
旁白：右下角有日期：三个月前。
旁白：三个月前，你还在佛罗伦萨，还不知道他叫什么。
旁白：你翻遍记忆，想起那个下午：你在教堂修一面剥落的壁画，有个人站在脚手架下面看了很久。
旁白：你没有看清他的脸。你只记得他站的位置，正好挡着风。
你：“……”
旁白：画纸在你手里抖。你不知道自己在抖什么。

# SCENE｜工作室 · 夜里他来了
⟦BG|bg_c07s05|Studio door at night, a tall man in a coat, rain on his shoulders, no umbrella⟧
⟦TIME|22:40⟧
⟦BGM|c07_studio|piano and paper, distant church bells⟧
旁白：楼下的门响了一声。不是邻居的脚步。
旁白：他站在门口，大衣肩上全是雨，头发湿了，贴在额角那道旧伤上。
旁白：他开了十一个小时的车。
但丁：“你手机关机了。”
你：“我在工作。”
但丁：“你手机关机了六个小时。”
你：“我不是你的。”
旁白：他走进来，一步，两步，停在你面前。
但丁：“我知道。”

# SCENE｜工作室 · 他发火
⟦BG|bg_c07s06|Man close to a woman, jaw tight, hand raised then lowered⟧
⟦TIME|22:44⟧
⟦BGM|c07_studio|piano and paper, distant church bells⟧
旁白：这是他第一次发火。不是喊，声音反而更低。
但丁：“门锁被换过。锁芯歪了半毫米，是从外面硬装的。”
但丁：“你今晚如果留下来睡觉，明天早上我就要来认人。”
你：“你在威胁我？”
但丁：“我在告诉你我看见了什么。”
旁白：他抬起手，你下意识往后一缩。他的手停在半空，然后放下去。
但丁：“我不打人。尤其不打你。”
但丁：“但你得学会一件事：你现在不是一个人在面对他们。”

# SCENE｜工作室 · 墙
⟦BG|bg_c07s07|Woman against a studio wall, man's forehead nearly touching hers, sketches underfoot⟧
⟦TIME|22:50⟧
⟦BGM|c07_studio|piano and paper, distant church bells⟧
旁白：你退了一步，背撞到墙上。画架倒了。
旁白：他没有退。他把手撑在你耳朵两侧的墙上，低下头。
旁白：近到你能看清他睫毛上挂着的雨水。
旁白：近到他的呼吸打在你唇上，一下，两下。
你：“你凭什么管我。”
但丁：“凭我在那晚晚到了七分钟。”
旁白：他的额头抵上来，很轻。没有吻。
但丁：“凭我不想再晚第二次。”
旁白：你的手抓住他的大衣前襟，抓得很紧，指节发白。
旁白：他只要再低一厘米。

# SCENE｜工作室 · 车灯
⟦BG|bg_c07s08|Window at night, headlights below going dark then bright again⟧
⟦MG|nl_c07_review⟧
<!-- MG_SPEC {"id":"nl_c07_review","chapter":7,"title_zh":"佛罗伦萨旧画·证据核对","title_en":"Evidence Check","type":"证据判断","scene":"本章末尾的背景场景","description":"对照“工作室墙面”和“教堂等待的时间”，区分可以核实的事实与推断","options":"A:分别记录两条来源并标注未证实之处;B:直接把两条合并成定论;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c07_review_win","on_win":"记录核对方法正确，获得本章复查线索；不自动解锁真凶","on_lose":"由角色指出证据缺口，仍可继续","on_skip":"跳过核对，剧情继续","template":"需新建模板","fact_boundary":"玩法只验证证据分类方法，不替原剧情作出未经证实的结论"} -->
⟦TIME|22:56⟧
⟦BGM|c07_studio|piano and paper, distant church bells⟧
旁白：楼下有车灯。熄了，又亮。
旁白：他整个人瞬间变了。手从墙上收回来，扣住你的后颈，把你按进阴影里。
但丁：“别动。”
旁白：他的身体挡在窗和你之间，你能听见他心跳，很稳，一点不乱。
旁白：车灯扫过天花板，慢慢移过去，走了。
旁白：他松开手，退开半步。
但丁：“收拾东西。今晚回巴勒莫。”
你：“画还没干。”
但丁：“那就带着湿的走。”

# CHOICE｜车灯走了。你要问哪一句？
#### A｜问那张画：你为什么站在脚手架下面
⟦OPT|A|set:knows_church;trust_dante:4;suspicion:3;love_dante:2;ax_know:3⟧
<!-- player_intent="追问教堂那天但丁等待多久"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“三个月前，教堂。你在下面站了多久？”
旁白：他把湿透的大衣脱下来，搭在椅背上，背对着你。
但丁：“四个小时。你一次都没抬头。”
#### B｜问刚才：你是不是差点吻我
⟦OPT|B|set:asks_kiss;attraction:6;consent:10;love_dante:3;ax_body:3⟧
<!-- player_intent="询问他为何停下亲吻或明确谈亲密边界"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“刚才在墙边，你为什么停下来。”
旁白：他转过身，看了你两秒，然后拿起你的外套递给你。
但丁：“因为你说过，我碰你，你就割我。”
#### C｜什么都不问，把画收进画筒
⟦OPT|C|set:kept_drawing;love_dante:2;attraction:3;trust_dante:2;ax_know:1⟧
<!-- player_intent="先保留画作，不立即谈感情"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
旁白：你把那张侧脸卷起来，塞进画筒，塞得很用力。
旁白：他看见了，什么都没说。下楼的时候，他走在你前面，替你挡着楼梯口的穿堂风。
# ·

<!-- HIDDEN_FALLBACK chapter=7: 若玩家表达不对应A/B/C，角色以当下语境追问一句澄清；不触发任何OPT效果，不替玩家选择；明确后再匹配。 -->
# CHAPTER 8｜侧厅

⟦GOAL|追查西翼警报与夜间闯入|Investigate the west-wing alarm⟧
⟦DONE|say|告诉同伴你准备怎么处理警报|主动表态|请直接说出你准备怎么做。⟧
⟦DONE|flag|nl_c08_fact_seen|核实事实|先看看本章已经出现的关键事实。⟧
⟦SECRET|SEC-08|那晚但丁也中了枪，背上那道伤是为把卢卡拖出车时挨的|knows:dante,nicola|reveal_from:8⟧

# SCENE｜别墅 · 车库 · 凌晨
⟦BG|bg_c08s01|Garage at 3 a.m., car ticking as it cools, two people getting out⟧
⟦TIME|03:00⟧
⟦BGM|c08_wing|cello harmonics, dust, slow pulse⟧
旁白：回到别墅是凌晨三点。车熄火以后，引擎还在轻轻响，像喘气。
旁白：他下车，绕到后备箱，把你的画筒拿出来，拎在手里。
旁白：你想接，他没给。
但丁：“湿的。我让人烘干。”
你：“那是我画的。”
但丁：“所以我更不给你。你会自己拿吹风机吹，然后毁掉。”
旁白：他说得对。你讨厌这一点。

# SCENE｜别墅 · 西翼走廊
⟦BG|bg_c08s02|West wing corridor, dust sheets, one door with a new alarm keypad⟧
⟦SET|nl_c08_fact_seen⟧
⟦TIME|03:12⟧
⟦BGM|c08_wing|cello harmonics, dust, slow pulse⟧
旁白：西翼的走廊没有地毯，脚步声会撞墙。
旁白：尽头那扇门，门框上有一道新的划痕，锁是五年前的款式，但门轴很新。
旁白：门边装了一个警报器。装了五年，指示灯还在闪。
旁白：你想起规则第四条：晚上十点后不去西翼。
旁白：现在是三点十二。是你能进这间屋子的唯一时间。

# SCENE｜西翼 · 警报器
⟦BG|bg_c08s03|Hands inside an alarm panel, colored wires, a flashlight held in the teeth⟧
⟦TIME|03:20⟧
⟦BGM|c08_wing|cello harmonics, dust, slow pulse⟧
旁白：警报器的外壳只有两颗螺丝。螺丝上有新的划痕——有人常拆。
旁白：里面六根线，红黄蓝白黑绿。
旁白：剪错一根，整栋房子的灯会亮，二十三双眼睛会往这边看。
⟦MG|g_wire_alarm⟧
<!-- MG_SPEC {"id":"g_wire_alarm","chapter":8,"title_zh":"警报线路","title_en":"Alarm Circuit","type":"线路观察","scene":"西翼走廊","description":"根据西翼警报器的提示找出需要先检查的线路","options":"A:先看警报源和标记;B:随便剪线;C:跳过","correct":"A","duration_seconds":35,"win":"mg_g_wire_alarm_win","on_win":"获得记录警报触发的位置的核对记录；不直接改变客观真相","on_lose":"保留当前线索但不获得额外核对旗标；剧情继续","on_skip":"不参与小游戏；剧情继续，不扣好感","template":"需新建模板","fact_boundary":"题目是作者端基于该章线索新增的玩法，不宣称原剧本已有这些正确答案"} -->
旁白：灯没有亮。门锁咔地一声，退开了。
旁白：你回头看走廊。他站在走廊那头，没有过来，也没有阻止。
旁白：他手里端着一杯水，像在等一个迟早会发生的夜晚。

# SCENE｜西翼 · 房间
⟦BG|bg_c08s04|A garage-like room under dust sheets, a crashed car covered in cloth⟧
⟦TIME|03:26⟧
⟦BGM|c08_wing|cello harmonics, dust, slow pulse⟧
旁白：房间里只有一样东西。一辆车，盖着灰白色的布。
旁白：你掀开布。布落到地上，扬起一层灰。
旁白：车头整个凹进去，挡风玻璃碎成一颗一颗的白点，驾驶座的安全带被人用刀割断。
旁白：副驾驶的座位上，有一块暗色的印子，边缘很清楚。
旁白：车牌还在。你认得。
你：“……”
旁白：身后有人把水杯放在窗台上。
但丁：“我没让人修。也没让人扔。”

# SCENE｜西翼 · 他脱下衬衫
⟦BG|bg_c08s05|Man pulling off his shirt in a dim room, a long scar across his back⟧
⟦TIME|03:34⟧
⟦BGM|c08_wing|cello harmonics, dust, slow pulse⟧
旁白：你问他为什么留着。
旁白：他没有回答。他把衬衫从下摆往上拉，转过身。
旁白：背上有一道很长的伤，从左肩胛斜到右腰，缝合的针脚很不整齐，像在很糟的条件下做的。
⟦CG|hl_06|Long scar across a man's back in dim light, woman's hand hovering above it⟧
旁白：伤口的位置，对着副驾驶那块印子。
但丁：“安全带是我割的。他不肯松手，他抓着方向盘。”
但丁：“我把他拖出来的时候，后面的人开了一枪。”
你：“打中你了。”
但丁：“擦过去。不算中。”
旁白：你伸手，指尖停在离那道伤两厘米的地方。
旁白：他没有躲。他的呼吸变重了一点。

# SCENE｜西翼 · 七分钟
⟦BG|bg_c08s06|Two people sitting on the floor beside a wrecked car, first light outside⟧
⟦TIME|03:48⟧
⟦BGM|c08_wing|cello harmonics, dust, slow pulse⟧
旁白：你们坐在地板上，背靠着那辆车。
旁白：他开始说那七分钟。说得很快，像在背一份已经背了五年的口供。
但丁：“十点四十，命令从这栋房子发出去。十点四十三，我的人告诉我，你叔叔改了口令。”
但丁：“十点四十七，我出门。十点五十二，我在路上被两辆车拦住。”
但丁：“十点五十九，我到。车已经翻了。”
旁白：他停下来，看着自己手上的疤。
但丁：“我花了四分钟才把他拖出来。他跟我说完那句话，就不说了。”
你：“他说的最后一句话，是别让我妹妹查。”
但丁：“对。”
旁白：你把手放在他的手背上。这次他没有让那只手停着——他反手握住你，很紧。

# SCENE｜西翼 · 缝针
⟦BG|bg_c08s07|Needle and thread, a woman's hands on a man's back, lamp light, blood on cotton⟧
⟦TIME|04:20⟧
⟦BGM|c08_wing|cello harmonics, dust, slow pulse⟧
旁白：他背上的旧伤裂开了一点。大概是刚才在工作室把你按到墙上时扯的。
旁白：医药箱在楼下。你跑下去拿，跑上来的时候喘得说不出话。
旁白：他坐在地上，背对着你。灯光把每一道疤都照得很清楚。
旁白：你消毒，穿线，第一针下去的时候，他的肩胛绷紧了。
你：“疼吗。”
但丁：“疼。”
你：“你倒是很老实。”
但丁：“对你说实话比较省事。”
旁白：你缝到第四针，手稳了。他的呼吸也慢了。
旁白：缝到第七针，他忽然开口。
但丁：“你的手很稳。”
你：“我说过，我端过更重的东西。”

# SCENE｜西翼 · 天亮前
⟦BG|bg_c08s08|Dawn through a dusty window, a man holding a woman's wrist, a wrecked car behind⟧
⟦MG|nl_c08_review⟧
<!-- MG_SPEC {"id":"nl_c08_review","chapter":8,"title_zh":"西翼警报·证据核对","title_en":"Evidence Check","type":"证据判断","scene":"本章末尾的背景场景","description":"对照“警报触发点”和“伤口与到场时间”，区分可以核实的事实与推断","options":"A:分别记录两条来源并标注未证实之处;B:直接把两条合并成定论;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c08_review_win","on_win":"记录核对方法正确，获得本章复查线索；不自动解锁真凶","on_lose":"由角色指出证据缺口，仍可继续","on_skip":"跳过核对，剧情继续","template":"需新建模板","fact_boundary":"玩法只验证证据分类方法，不替原剧情作出未经证实的结论"} -->
⟦TIME|04:52⟧
⟦BGM|c08_wing|cello harmonics, dust, slow pulse⟧
旁白：缝完了。你剪断线，手还停在他背上。
旁白：他没有动。窗外的天开始变灰。
但丁：“别对我好。”
你：“为什么。”
但丁：“我会当真。”
旁白：他握住你的手腕，把你的手从他背上拿下来。
旁白：但他没有松开。他把你的手翻过来，看着你指尖上被纸割的那道口子。
但丁：“这个也缝一下。”
你：“这个不用。”
但丁：“那就包上。”
旁白：他低头，很轻地，把嘴唇贴在你指尖那道口子上。
⟦CG|hl_07|Man kissing a woman's fingertip, dawn light through a dusty window, close up⟧
旁白：只有一秒。比一秒长一点。
旁白：然后他站起来，把衬衫穿回去，扣子一颗一颗扣好。
但丁：“天亮之前回房。今天开始，你搬到我隔壁。”

# CHOICE｜他说搬到他隔壁。你怎么答？
#### A｜答应，但提一个条件
⟦OPT|A|set:door_unlocked;trust_dante:3;love_dante:3;suspicion:3;ax_know:2⟧
<!-- player_intent="提出合作条件：书房从此不锁门"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“可以。但你的书房从今天起不锁门。”
旁白：他扣扣子的手停了一下，然后继续往上扣。
但丁：“成交。”
#### B｜问他为什么
⟦OPT|B|set:why_next_door;love_dante:2;attraction:3;trust_dante:1;ax_body:1⟧
<!-- player_intent="追问他住隔壁究竟怕什么"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“你怕我跑，还是怕我死。”
旁白：他走到门口，背对着你。
但丁：“我怕我再一次晚到。”
#### C｜不答，先问他背上那道伤是谁缝的
⟦OPT|C|set:knows_scar;trust_dante:5;love_dante:4;attraction:3;consent:10;ax_control:-2⟧
<!-- player_intent="追问他背上的伤由谁缝合"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“五年前这道伤，谁给你缝的。”
旁白：他沉默了两秒。
但丁：“我自己。对着镜子，缝了九针，歪了。”
# ·

<!-- HIDDEN_FALLBACK chapter=8: 若玩家表达不对应A/B/C，角色以当下语境追问一句澄清；不触发任何OPT效果，不替玩家选择；明确后再匹配。 -->
# CHAPTER 9｜契约

⟦GOAL|核对三份契约里互相矛盾的条款|Compare the three contracts⟧
⟦DONE|say|表明你接受或质疑哪一条|主动表态|请直接说出你准备怎么做。⟧
⟦DONE|flag|nl_c09_fact_seen|核实事实|先看看本章已经出现的关键事实。⟧
⟦SECRET|SEC-03|孔蒂家欠费拉罗家的债是伪造的：纸张是真的，墨是新的，签名是描的|knows:sergio|reveal_from:9⟧
⟦SECRET|SEC-04|婚约附件五年前就有她的名字，签字人是她父亲|knows:dante,aurelio,sergio|reveal_from:9⟧

# SCENE｜巴勒莫 · 中立地 · 复审判厅
⟦BG|bg_c09s01|Neutral hall, long table, six men, one woman, high windows, no ornament⟧
⟦TIME|10:00⟧
⟦BGM|c09_paper|string pizzicato, page turns⟧
旁白：复审会在中立地开。一张长桌，六把椅子，没有画，没有花。
旁白：中间人是个老头，姓里佐，抽很细的雪茄，说话前总要先舔一下手指翻纸。
旁白：你被安排在末位，桌角，离文件最远的地方。
里佐：“孔蒂家的债，二〇一六年起，三笔，合计一千四百万。”
里佐：“按第九条，债不清，担保人不能离开费拉罗家。”
你：“我要看原件。”
里佐：“原件不能离桌。”
你：“我不带走。我只看。”

# SCENE｜复审判厅 · 三份契约
⟦BG|bg_c09s02|Three aged contracts on green felt, a magnifier, a small UV torch⟧
⟦SET|nl_c09_fact_seen⟧
⟦TIME|10:20⟧
⟦BGM|c09_paper|string pizzicato, page turns⟧
旁白：三份契约摊开在绿绒布上。纸是真的，二〇一六年的证券纸，纤维里有一点点蓝。
旁白：你把手放在纸上，先不用眼睛。
旁白：修复师的第一课：纸会告诉你它多大年纪，墨会告诉你它什么时候被写上去。
⟦MG|g_trace_signature⟧
<!-- MG_SPEC {"id":"g_trace_signature","chapter":9,"title_zh":"笔迹核对","title_en":"Trace the Signature","type":"笔迹比对","scene":"复审判厅","description":"对照三份契约的签名笔画，找出需要复核的异常","options":"A:比对笔迹与日期;B:只看盖章;C:跳过","correct":"A","duration_seconds":35,"win":"mg_g_trace_signature_win","on_win":"获得保留有争议的签名页的核对记录；不直接改变客观真相","on_lose":"保留当前线索但不获得额外核对旗标；剧情继续","on_skip":"不参与小游戏；剧情继续，不扣好感","template":"需新建模板","fact_boundary":"题目是作者端基于该章线索新增的玩法，不宣称原剧本已有这些正确答案"} -->
旁白：第二份的签名有问题。笔画收尾的地方有一点点抖，抖的方向不对。
旁白：描的。描的人很熟练，但描不出一个人写字时的呼吸。
你：“这份是假的。”
里佐：“你说什么？”
你：“签名是描的。纸是二〇一六年的，墨是去年秋天的。”

# SCENE｜复审判厅 · 灯
⟦BG|bg_c09s03|UV torch on paper, a signature glowing differently, six faces leaning in⟧
⟦TIME|10:28⟧
⟦BGM|c09_paper|string pizzicato, page turns⟧
旁白：你把紫外灯打开，压在签名上。
旁白：真墨发暗。假墨发青。
旁白：那三个字母在灯下发青，像一块淤。
旁白：桌子周围响起椅子挪动的声音。
你：“二〇一六年的墨，在紫外灯下不会发青。除非它是二〇二五年的。”
里佐：“……这需要鉴定。”
你：“我就是鉴定。”
旁白：你说这句话的时候，声音很稳。稳得连你自己都意外。

# SCENE｜复审判厅 · 叔叔
⟦BG|bg_c09s04|Older man standing, ruby ring, hand flat on the table, a woman facing him⟧
⟦TIME|10:34⟧
⟦BGM|c09_paper|string pizzicato, page turns⟧
旁白：塞尔吉奥站起来。他的戒指在桌上磕了一下。
塞尔吉奥：“我侄女在佛罗伦萨读了几年书，就以为自己能鉴定一切。”
塞尔吉奥：“薇维，你母亲的墓，谁在付钱？”
旁白：全场安静。这是一句很轻的威胁，轻到可以当成关心。
你：“你。”
塞尔吉奥：“对。所以你想清楚。”
旁白：你的手在桌下握成拳。指甲掐进掌心。
旁白：然后你听见身后有人把椅子推开。

# SCENE｜复审判厅 · 他站起来
⟦BG|bg_c09s05|A tall man standing between a woman and six men, hand raised slightly⟧
⟦TIME|10:36⟧
⟦BGM|c09_paper|string pizzicato, page turns⟧
旁白：但丁站起来。他没有拍桌子，也没有提高声音。
旁白：他只是走到你侧前方，站定，把你挡在身后半个身位。
⟦CG|hl_08|Man standing between a woman and six seated men, neutral hall, low angle⟧
但丁：“里佐先生。这份契约如果作废，第九条就不成立。”
里佐：“那担保人……”
但丁：“担保人不需要担保。”
旁白：他从内袋里拿出一张折好的纸，放在桌上，推过去。
但丁：“婚约。孔蒂家与费拉罗家。签字即生效。”
旁白：桌子周围没有人说话。你听见自己的血在耳朵里响。
里佐：“……这是另一份契约。”
但丁：“对。现在谈这一份。”

# SCENE｜车内 · 回程
⟦BG|bg_c09s06|Back of a car, daylight, a woman staring at a man's profile⟧
⟦TIME|12:10⟧
⟦BGM|c09_paper|string pizzicato, page turns⟧
旁白：车里没有开空调。窗外的光很白，晒得人发昏。
你：“这是交易吗。”
但丁：“是。”
你：“你连想都不想。”
但丁：“想过的答案也是这个。”
旁白：你转头看窗外。棕榈树的影子一段一段扫过他的脸。
你：“那你为什么手在抖。”
旁白：他握着方向盘的手，指节是白的。
但丁：“因为我在开一百四十码。”
你：“限速九十。”
但丁：“对。”

# SCENE｜别墅 · 书房 · 下午
⟦BG|bg_c09s07|Study, a marriage contract open on the desk, an annex clipped behind it⟧
⟦TIME|16:40⟧
⟦BGM|c09_paper|string pizzicato, page turns⟧
旁白：婚约的正文只有两页。第三页是附件，别着一枚别针。
旁白：附件第一条：担保期间，双方不同居一室。
旁白：第二条：担保期满，女方去留自定。
旁白：第三条：如女方死亡，本约自动失效，费拉罗家不得追索。
旁白：你翻到最后一页，看见一个日期。
旁白：五年前，七月二十。卢卡死后的第二天。
旁白：附件末尾有一行手写的字：担保人姓名——维维亚娜·孔蒂。
旁白：签字人：奥雷利奥·孔蒂。
你：“……”
旁白：五年前，你父亲就把你的名字写在了这张纸上。

# SCENE｜书房 · 他进来
⟦BG|bg_c09s08|Man entering a study, woman holding a page, lamp between them⟧
⟦MG|nl_c09_review⟧
<!-- MG_SPEC {"id":"nl_c09_review","chapter":9,"title_zh":"三份契约·证据核对","title_en":"Evidence Check","type":"证据判断","scene":"本章末尾的背景场景","description":"对照“签名”和“附件条款”，区分可以核实的事实与推断","options":"A:分别记录两条来源并标注未证实之处;B:直接把两条合并成定论;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c09_review_win","on_win":"记录核对方法正确，获得本章复查线索；不自动解锁真凶","on_lose":"由角色指出证据缺口，仍可继续","on_skip":"跳过核对，剧情继续","template":"需新建模板","fact_boundary":"玩法只验证证据分类方法，不替原剧情作出未经证实的结论"} -->
⟦TIME|17:05⟧
⟦BGM|c09_paper|string pizzicato, page turns⟧
旁白：他进来的时候，你正拿着那页纸。
旁白：他看了一眼，没有惊讶。他早就知道。
你：“五年前你就拿到了这张纸。”
但丁：“拿到了。”
你：“你没用。”
但丁：“没用。”
你：“为什么。”
旁白：他走到窗边，把窗帘拉开一半，光涌进来。
但丁：“因为那时候你十九岁，还在读书。用这张纸，跟绑一个人没有区别。”
你：“现在呢。”
但丁：“现在你自己走进来的。”

# CHOICE｜这张纸五年前就有了。你要怎么处理它？
#### A｜把附件撕了
⟦OPT|A|set:tore_annex;trust_dante:3;suspicion:2;love_dante:3;ax_family:2⟧
<!-- player_intent="撕毁旧婚约附件并要求重签"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
旁白：你把它撕成两半，再撕成四半。纸很脆，撕起来声音很响。
你：“那就重写一份。这次我自己签。”
但丁：“你想清楚。”
你：“我从来没这么清楚过。”
#### B｜收起来，作为证据
⟦OPT|B|set:kept_annex;suspicion:4;trust_dante:1;love_dante:1;ax_know:2⟧
<!-- player_intent="保留附件作为证据"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“这个我要留着。它不只是婚约，它是我父亲五年前就把我卖了的证据。”
旁白：他看了你很久，然后点头。
但丁：“我让人做一份公证副本。”
#### C｜拿着它去问父亲
⟦OPT|C|set:confront_father;suspicion:5;trust_dante:-1;love_dante:2;ax_family:3⟧
<!-- player_intent="要求当面质问父亲"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“我要当面问他。我要看他怎么解释这一行字。”
旁白：他沉默了一下，从抽屉里拿出车钥匙。
但丁：“明天早上八点。我开车。”
# ·

<!-- HIDDEN_FALLBACK chapter=9: 若玩家表达不对应A/B/C，角色以当下语境追问一句澄清；不触发任何OPT效果，不替玩家选择；明确后再匹配。 -->
# CHAPTER 10｜闪光灯

⟦GOAL|面对闪光灯和外界传言保住主动权|Respond to cameras and rumors⟧
⟦DONE|say|决定公开回应还是暂时保留|主动表态|请直接说出你准备怎么做。⟧
⟦DONE|flag|nl_c10_fact_seen|核实事实|先看看本章已经出现的关键事实。⟧
⟦SECRET|SEC-07|把婚约卖给报社的是宅子里的账房，塞尔吉奥付的钱|knows:sergio,accountant|reveal_from:10⟧

# SCENE｜别墅 · 大门内 · 早晨
⟦BG|bg_c10s01|Inside a villa gate, iron bars, thirty photographers outside, flash glare⟧
⟦TIME|08:10⟧
⟦BGM|c10_press|percussive shutter clicks, tense strings⟧
旁白：门口全是人。铁门外三十几个，长焦镜头伸进栏杆的缝里，像一排黑色的管子。
旁白：有人喊你的名字。有人喊孔蒂。有人喊新娘。
旁白：尼科把门闩上，回头看你，脸色很难看。
尼科：“昨晚有人把婚约的复印件卖了。一整版。”
你：“谁。”
尼科：“还在查。但这栋房子里只有二十三个人。”

# SCENE｜大门 · 挤出去
⟦BG|bg_c10s02|Pushing through a crowd of photographers, hands and cameras, harsh flash⟧
⟦SET|nl_c10_fact_seen⟧
⟦TIME|08:25⟧
⟦BGM|c10_press|percussive shutter clicks, tense strings⟧
旁白：车停在一百米外。一百米，三十几个人。
旁白：尼科在前面开路，你跟在后面，眼睛被闪得发白。
旁白：有人在拉你的袖子。有人在问你是不是被强迫的。
⟦MG|g_whack_hearts⟧
<!-- MG_SPEC {"id":"g_whack_hearts","chapter":10,"title_zh":"镜头避让","title_en":"Camera Timing","type":"节拍","scene":"别墅大门","description":"闪光灯出现时在镜头与安全通道之间找到合适的移动时机","options":"A:等通道清楚再移动;B:冲进人群;C:跳过","correct":"A","duration_seconds":35,"win":"mg_g_whack_hearts_win","on_win":"获得记住记者所处的位置的核对记录；不直接改变客观真相","on_lose":"保留当前线索但不获得额外核对旗标；剧情继续","on_skip":"不参与小游戏；剧情继续，不扣好感","template":"需新建模板","fact_boundary":"题目是作者端基于该章线索新增的玩法，不宣称原剧本已有这些正确答案"} -->
旁白：你走到了车边。头发乱了，耳朵在响，手背上有一道被镜头磕出来的红印。
旁白：车门开着。他站在门边，没有伸手拉你。

# SCENE｜车门边 · 外套
⟦BG|bg_c10s03|A man taking off his coat and putting it over a woman's head, cameras behind⟧
⟦TIME|08:28⟧
⟦BGM|c10_press|percussive shutter clicks, tense strings⟧
旁白：他把大衣脱下来，罩在你头上。
旁白：布料很厚，一下子把所有声音压成闷响。
旁白：他的手隔着大衣压在你后脑上，把你往车里送。
但丁：“低头。别看他们。”
你：“我不怕。”
但丁：“我知道。但他们会写你的脸。”
旁白：车门关上。大衣还盖在你身上，带着他的体温。
旁白：你听见他在外面说了两句话。很短。然后快门声退潮了。

# SCENE｜别墅 · 客厅 · 中午
⟦BG|bg_c10s04|Living room, a laptop playing news footage, four people watching⟧
⟦TIME|12:40⟧
⟦BGM|c10_press|percussive shutter clicks, tense strings⟧
旁白：电视里在放早上的画面。你被一件大衣罩着头，被推进车里。
旁白：字幕写着：孔蒂家女儿卖身求和？停战协议背后的新娘。
旁白：卢西亚坐在沙发扶手上，抱着手臂。
卢西亚：“我挡了六个镜头。有一个是我前男友，所以我下手比较重。”
你：“你为什么帮我。”
卢西亚：“因为那三个字——卖身求和——也是我将来会被写的三个字。”
旁白：她把手里的文件丢在茶几上。
卢西亚：“账房。他儿子欠了赌债。塞尔吉奥替他还了。”

# SCENE｜别墅 · 客厅 · 电视
⟦BG|bg_c10s05|Close up of a television screen paused on a woman's covered head⟧
⟦TIME|12:52⟧
⟦BGM|c10_press|percussive shutter clicks, tense strings⟧
旁白：你把电视关了。屏幕黑下去，映出你自己的脸。
你：“我不需要谁替我决定我的名声。”
旁白：他站在门口，没有进来。
但丁：“你说得对。”
你：“那你为什么不反驳。”
但丁：“因为我一开口，他们就会写我说了什么。而你说的，才是你自己。”
旁白：他走进来，把一张纸放在茶几上。是那份报纸的完整版面。
但丁：“我买下了这一版。明天的头版是空的。”
但丁：“你想写什么，我让他们登。”

# SCENE｜别墅 · 门廊 · 傍晚
⟦BG|bg_c10s06|Villa portico at dusk, a man and a woman facing the gate, photographers far away⟧
⟦TIME|18:40⟧
⟦BGM|c10_press|percussive shutter clicks, tense strings⟧
旁白：傍晚，门口的记者还没散。他们不走，是因为还没有拿到一张“两个人”的照片。
旁白：他走到门廊下，站在你旁边，看着铁门外那一片黑。
但丁：“他们要一张照片。”
你：“那就给他们一张。”
旁白：你伸出手。
旁白：他看着你的手，看了三秒，然后握住。
旁白：铁门外快门声像下雨。
旁白：他的手很热，掌心有茧，握得不紧，刚好让你随时可以抽走。
但丁：“你可以随时松手。”
你：“我知道。”

# SCENE｜别墅 · 走廊 · 夜
⟦BG|bg_c10s07|Corridor at night, two people walking slowly, hands still together⟧
⟦TIME|22:10⟧
⟦BGM|c10_press|percussive shutter clicks, tense strings⟧
旁白：从门廊到走廊，你们一直没有松手。
旁白：走到你房门口，他停下来。
但丁：“今天早上，我不该替你决定怎么面对他们。”
旁白：他说得很慢，像在搬一件很重的东西。
但丁：“对不起。”
你：“你这个人说对不起的时候，会先停半秒。”
但丁：“因为我不常说。”
旁白：他松开手。你的手指在空中停了一下，才收回来。

# SCENE｜客房 · 深夜
⟦BG|bg_c10s08|Bedroom, a woman lying awake, city light on the ceiling, phone face down⟧
⟦MG|nl_c10_review⟧
<!-- MG_SPEC {"id":"nl_c10_review","chapter":10,"title_zh":"记者与短信·证据核对","title_en":"Evidence Check","type":"证据判断","scene":"本章末尾的背景场景","description":"对照“手机来信”和“账房内线07”，区分可以核实的事实与推断","options":"A:分别记录两条来源并标注未证实之处;B:直接把两条合并成定论;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c10_review_win","on_win":"记录核对方法正确，获得本章复查线索；不自动解锁真凶","on_lose":"由角色指出证据缺口，仍可继续","on_skip":"跳过核对，剧情继续","template":"需新建模板","fact_boundary":"玩法只验证证据分类方法，不替原剧情作出未经证实的结论"} -->
⟦TIME|01:20⟧
⟦BGM|c10_press|percussive shutter clicks, tense strings⟧
旁白：你躺着，睡不着。手机在床头，屏幕朝下。
旁白：你翻过来，看见一条没有存号码的短信。
旁白：短信只有一行：你叔叔今晚不在巴勒莫。他在港口。
旁白：下面还有一行，是另一个人的口吻：别去。
旁白：两条短信，隔了四十秒。第二条的号码，是这栋房子的内线。

# CHOICE｜两条短信，一条让你去，一条让你别去。你怎么做？
#### A｜叫醒他，把手机给他看
⟦OPT|A|set:showed_phone;trust_dante:5;love_dante:3;suspicion:1;ax_salt:2⟧
<!-- player_intent="把匿名短信直接拿给但丁看"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
旁白：你敲门的时候，他三秒就开了，衣服都没脱。
你：“有人从这栋房子里给我发消息。”
旁白：他看完，脸色第一次真正变了。
但丁：“今晚谁都不许出这栋房子。”
#### B｜自己查那个内线号码
⟦OPT|B|set:found_accountant;suspicion:4;trust_dante:2;love_dante:1;ax_know:2⟧
<!-- player_intent="根据内线07去查账房"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
旁白：你记下号码，去翻比安卡的通讯录。内线 07，账房的房间。
你：“原来是你。”
#### C｜什么都不做，把手机放回床头
⟦OPT|C|set:waited;trust_dante:3;suspicion:-2;love_dante:1;ax_control:1⟧
<!-- player_intent="暂时不行动，等到天亮"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
旁白：你把手机扣回去，闭上眼睛。
旁白：但你没有睡着。你在等天亮，也在等自己改变主意。
# ·

<!-- HIDDEN_FALLBACK chapter=10: 若玩家表达不对应A/B/C，角色以当下语境追问一句澄清；不触发任何OPT效果，不替玩家选择；明确后再匹配。 -->
# CHAPTER 11｜六十秒

⟦GOAL|在六十秒内完成温室里的约定|Keep the greenhouse promise⟧
⟦DONE|say|说清你愿意承担的行动|主动表态|请直接说出你准备怎么做。⟧
⟦DONE|flag|nl_c11_fact_seen|核实事实|先看看本章已经出现的关键事实。⟧

# SCENE｜别墅 · 客房 · 下午
⟦BG|bg_c11s01|Bedroom, an open suitcase on the bed, folded clothes, a drawing tube⟧
⟦TIME|15:00⟧
⟦BGM|c11_silence|near silence, low frequency, one piano note⟧
旁白：你把行李箱摊在床上。折衣服的时候，你发现自己折得很慢。
旁白：慢到一件衬衫折了三分钟。
旁白：画筒立在墙角，那张侧脸还在里面，卷着。
旁白：门开着，走廊里有脚步声经过，停了两秒，又走了。
旁白：他没有进来。这三天他都没有进来。

# SCENE｜别墅 · 走廊 · 18:00
⟦BG|bg_c11s02|Old bell in a stairwell, a rope, dust falling, the whole house going still⟧
⟦SET|nl_c11_fact_seen⟧
⟦TIME|18:00⟧
⟦BGM|c11_silence|near silence, low frequency, one piano note⟧
旁白：十八点整，楼梯间那口老钟响了。
旁白：一声，很长。整栋房子像被人按了暂停。
旁白：这是费拉罗家的老规矩：钟响之后六十秒，所有人不说话。
旁白：为死人，也为还没死的人。
⟦MG|g_hold_silence⟧
<!-- MG_SPEC {"id":"g_hold_silence","chapter":11,"title_zh":"六十秒约定","title_en":"Sixty Seconds","type":"记忆","scene":"栀子花温室","description":"在温室钟声间隙记住对方明确说过的承诺","options":"A:只记录明确说出口的话;B:把猜测当承诺;C:跳过","correct":"A","duration_seconds":35,"win":"mg_g_hold_silence_win","on_win":"获得区分真实承诺与自己的推测的核对记录；不直接改变客观真相","on_lose":"保留当前线索但不获得额外核对旗标；剧情继续","on_skip":"不参与小游戏；剧情继续，不扣好感","template":"需新建模板","fact_boundary":"题目是作者端基于该章线索新增的玩法，不宣称原剧本已有这些正确答案"} -->
旁白：六十秒里，你不能出声。说话的人，要替这栋房子里的死人做一件事。
旁白：你端着杯子站在走廊上，看见他站在楼梯口。
旁白：他抬手指了指温室的方向。

# SCENE｜别墅 · 温室 · 钟声里
⟦BG|bg_c11s03|Greenhouse at dusk, glass panes fogged, white gardenias, two people whispering⟧
⟦TIME|18:00⟧
⟦BGM|c11_silence|near silence, low frequency, one piano note⟧
旁白：温室里全是白色的栀子。橙花早就没了。
旁白：玻璃上有一层雾，把外面的世界磨成一片模糊的绿。
旁白：这里是唯一一个钟响时还能低声说话的地方——因为花需要人说话，老园丁这么讲的。
你：“这规矩是谁定的。”
但丁：“我祖母。她说一个家要有六十秒是安静的，不然人会把话说尽。”
你：“那你刚才指我过来，是想说话，还是不想说。”
但丁：“想。”

# SCENE｜温室 · 第一句
⟦BG|bg_c11s04|Close up, two faces very near, fogged glass behind, sixty seconds ticking⟧
⟦TIME|18:00⟧
⟦BGM|c11_silence|near silence, low frequency, one piano note⟧
旁白：钟声的余音还在玻璃上震。
旁白：他站在你面前，近得能看见他下颌上那道旧伤的颜色。
你：“你到底要不要我。”
旁白：他没有回答。
旁白：不是回避——他的嘴唇动了一下，又停住。
旁白：你忽然明白了：这六十秒里，谁先说出那句话，谁就要替这栋房子里的死人做一件事。
旁白：他在替你省这一件事。
你：“我不怕。”
但丁：“我怕。”

# SCENE｜温室 · 钟停
⟦BG|bg_c11s05|Bell rope still, silence ending, a man's hand closing around a woman's wrist⟧
⟦TIME|18:01⟧
⟦BGM|c11_silence|near silence, low frequency, one piano note⟧
旁白：钟停了。整栋房子重新开始呼吸。
旁白：走廊那头有人咳嗽，有人挪椅子，水龙头开了。
旁白：他开口，声音很低，低到只有你听得见。
但丁：“我要。”
旁白：就两个字。说完他就没有再补充，也没有解释。
旁白：你的手先动。你抓住他的衬衫前襟，把他拉下来。
旁白：他偏了一下头，避开你的唇，气息落在你耳后。
但丁：“你想清楚。”
你：“我从进这栋房子的第一天就在想。”

# SCENE｜温室 · 吻
⟦BG|bg_c11s06|Kiss in a greenhouse, hands in hair, a row of white flowers out of focus⟧
⟦TIME|18:03⟧
⟦BGM|c11_silence|near silence, low frequency, one piano note⟧
旁白：你吻上去。他停了一秒。
旁白：那一秒里，他的手还垂在身侧。然后他的手抬起来，扣住你的后颈。
旁白：他回应了这个吻，轻而短暂。分开时，他仍看着你，仿佛在确认这份亲近是你们共同的选择。
旁白：你的背抵上花架，陶盆晃了一下，土撒下来一点。栀子的香气混着他的雪松和烟草。
旁白：他的另一只手扶着木架，没有进一步靠近。温室里传来细微的雨声，他轻声问：“这样可以吗？”
但丁：“……你说过，我碰你，你就割我。”
你：“我改主意了。”
旁白：他低低地笑了一声，气息扫在你唇上。
⟦CG|hl_09|Kiss in a fogged greenhouse among white gardenias, dusk, close up⟧
但丁：“那我得重新学一遍规矩。说停，我就停。不说……我就把你的裙子掀到腰，用手指先让你到一次。花架会晃，声音会被雾盖住。你选。”

旁白：你点头后，他轻轻握住你的手，额头贴着你的额头。镜头掠过温室的白栀子与起雾的玻璃，留下一段只属于你们的静默。随后两人整理好衣装，继续谈起那封信。

但丁：“还好吗？我可以再慢一点。或者就这样抱着，直到钟声再响。今晚……如果你要我，我可以真正进来。你说。”

# SCENE｜客房 · 夜
⟦BG|bg_c11s07|Bedroom, a coat over a chair, two pairs of shoes by the door, lamp turned low⟧
⟦TIME|23:40⟧
⟦BGM|c11_silence|near silence, low frequency, one piano note⟧
旁白：回房的路很长。走廊上没有人，只有墙上的灯一盏一盏往后退。
旁白：门在你身后关上。这次不是因为有人推你。
旁白：他把你抵在门上，额头抵着你的额头，呼吸很重。
但丁：“最后问一次。”
你：“不用问。”
旁白：纽扣一颗一颗解开的时候，他的手在抖。这个连缝九针都没抖过的人，在抖。
旁白：灯被他伸手关掉。窗帘没有拉，月光落在地板上，很白。
旁白：他的唇从你的颈侧移到肩上，停在那里，很久，像在记住一个位置。
旁白：后面的时间变得很慢，也很沉。你只记得他一直叫你的名字，一次比一次轻。
旁白：灯没有开。窗外有海的声音。

# SCENE｜客房 · 天亮
⟦BG|bg_c11s08|Morning, two people asleep, one shirt on the floor, a salt cellar on the nightstand⟧
⟦MG|nl_c11_review⟧
<!-- MG_SPEC {"id":"nl_c11_review","chapter":11,"title_zh":"温室约定·证据核对","title_en":"Evidence Check","type":"证据判断","scene":"本章末尾的背景场景","description":"对照“钟声前说的话”和“港口行动”，区分可以核实的事实与推断","options":"A:分别记录两条来源并标注未证实之处;B:直接把两条合并成定论;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c11_review_win","on_win":"记录核对方法正确，获得本章复查线索；不自动解锁真凶","on_lose":"由角色指出证据缺口，仍可继续","on_skip":"跳过核对，剧情继续","template":"需新建模板","fact_boundary":"玩法只验证证据分类方法，不替原剧情作出未经证实的结论"} -->
⟦TIME|06:20⟧
⟦BGM|c11_silence|near silence, low frequency, one piano note⟧
旁白：天亮的时候，他还在。
旁白：他侧躺着，一只手搭在你腰上，没有收紧，也没有拿开。
旁白：你醒着看了他很久。睡着的时候，他脸上那道旧伤看起来不像伤，像一条路。
旁白：他睁开眼。灰绿色的眼睛在晨光里几乎透明。
但丁：“几点了。”
你：“六点二十。”
但丁：“我五年没有睡到六点二十。”
旁白：他坐起来，背对着你，把衬衫从地上捡起来。
旁白：你看见他背上那道新缝的伤，线还没拆。
你：“你要走。”
但丁：“我要去港口。”
你：“现在。”
但丁：“你叔叔昨晚在港口见了人。今晚之前，我必须知道是谁。”

# CHOICE｜他要出门。你要跟去吗？
#### A｜要跟去，并且不让他拒绝
⟦OPT|A|set:go_port;love_dante:4;attraction:4;consent:10;suspicion:2;ax_body:2⟧
<!-- player_intent="决定一起去港口"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“我换衣服。五分钟。”
但丁：“港口很脏。”
你：“我修过两百年的墙。脏这个字，你吓不到我。”
#### B｜让他去，但跟他要一个承诺
⟦OPT|B|set:promised_return;trust_dante:5;love_dante:4;ax_list:2⟧
<!-- player_intent="要求但丁独自去但必须回来"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“回来。不管你看见什么，回来。”
旁白：他站在门口，回头看你，看了很久。
但丁：“回来。”
#### C｜问他昨晚算什么
⟦OPT|C|set:what_was_last_night;attraction:5;love_dante:3;consent:10;suspicion:1;ax_body:2⟧
<!-- player_intent="追问昨晚的亲密意味着什么"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“昨晚，是那两个字的意思，还是三个月的意思。”
旁白：他把手放在门把上，没有立刻拧。
但丁：“是我这辈子第一次，先想再说。”
# ·

<!-- HIDDEN_FALLBACK chapter=11: 若玩家表达不对应A/B/C，角色以当下语境追问一句澄清；不触发任何OPT效果，不替玩家选择；明确后再匹配。 -->
# CHAPTER 12｜仓库

⟦GOAL|查清七号仓库里的真正交易|Expose the warehouse deal⟧
⟦DONE|say|决定如何应对仓库中的危险|主动表态|请直接说出你准备怎么做。⟧
⟦DONE|flag|nl_c12_fact_seen|核实事实|先看看本章已经出现的关键事实。⟧

# SCENE｜别墅 · 客厅 · 下午
⟦BG|bg_c12s01|Living room, a phone on a table, a woman reading a message, four people standing⟧
⟦TIME|14:30⟧
⟦BGM|c12_wharf|low drums, harbor wind, metal reverb⟧
旁白：短信是叔叔发来的。用你父亲的手机。
旁白：内容很短：一个人来。带卢卡的表。晚一秒，你父亲少一根手指。
旁白：尼科把手机抢过去看，看完骂了一句很难听的话。
尼科：“这是套。他要的不是表。”
你：“他要的是我。”
卢西亚：“那更要去。不去，他会换一个更贵的东西来换你。”
旁白：你站起来，把外套穿上。
你：“我一个人去。”

# SCENE｜别墅 · 车库 · 出发前
⟦BG|bg_c12s02|Garage, a woman opening a car door, a small device slipped under the seat⟧
⟦SET|nl_c12_fact_seen⟧
⟦TIME|15:10⟧
⟦BGM|c12_wharf|low drums, harbor wind, metal reverb⟧
旁白：你上车之前，做了两件事。
旁白：第一件，把你手机的定位共享给尼科，共享时长设成永久。
旁白：第二件，从工具箱里拿了一把最小的螺丝刀，塞进靴筒。
旁白：你关车门的时候，看见二楼窗口站着一个人。
旁白：他没有下来拦你。他只是站着，手贴在玻璃上。

# SCENE｜港口 · 七号仓库外
⟦BG|bg_c12s03|Port at night, containers, sodium lamps, wet concrete, a warehouse door ajar⟧
⟦TIME|23:30⟧
⟦BGM|c12_wharf|low drums, harbor wind, metal reverb⟧
旁白：七号仓库在码头最里面。灯是钠灯，橙色的，把所有东西照得像旧照片。
旁白：仓库门开了一条缝，里面没有开大灯，只有一盏工作灯。
旁白：你在门外站了十秒，听里面的声音。
旁白：三个人。一个人在踱步，一个人在抽烟，一个人在呼吸很重——那是你父亲。
⟦MG|g_hold_breath⟧
<!-- MG_SPEC {"id":"g_hold_breath","chapter":12,"title_zh":"仓库避险","title_en":"Warehouse Safety","type":"避险","scene":"七号仓库","description":"在七号仓库危急时先判断安全出口与求助方式","options":"A:寻找掩护并呼叫援助;B:贸然冲向危险处;C:跳过","correct":"A","duration_seconds":35,"win":"mg_g_hold_breath_win","on_win":"获得记住安全出口，不将胜利视为免受伤害的核对记录；不直接改变客观真相","on_lose":"保留当前线索但不获得额外核对旗标；剧情继续","on_skip":"不参与小游戏；剧情继续，不扣好感","template":"需新建模板","fact_boundary":"题目是作者端基于该章线索新增的玩法，不宣称原剧本已有这些正确答案"} -->
旁白：你贴着墙根进去，躲在一排空油桶后面。橙色的光把你的影子拉得很长。
旁白：你屏住呼吸，数到十二。没有人回头。

# SCENE｜仓库 · 三个人
⟦BG|bg_c12s04|Warehouse interior, three men under a work lamp, oil drums, shadows⟧
⟦TIME|23:36⟧
⟦BGM|c12_wharf|low drums, harbor wind, metal reverb⟧
旁白：塞尔吉奥站在灯下，手里转着那枚红宝石戒指。
旁白：你父亲坐在一只木箱上，嘴角有血，左手用领带绑着。
塞尔吉奥：“表呢。”
你：“在我这里。”
旁白：你从油桶后面走出来。三个人同时看你。
塞尔吉奥：“你比你哥哥听话。”
你：“我比他笨。”

# SCENE｜仓库 · 他承认
⟦BG|bg_c12s05|Close up, an older man's face lit from below, a ruby ring catching light⟧
⟦TIME|23:41⟧
⟦BGM|c12_wharf|low drums, harbor wind, metal reverb⟧
塞尔吉奥：“你想知道卢卡怎么死的？”
旁白：他把戒指戴回手上，慢慢转正。
塞尔吉奥：“他查账。查到第三笔，问我为什么数字对不上。”
塞尔吉奥：“我说，因为那笔钱买的是你的位置。”
旁白：他笑了一下，笑得很温和。
塞尔吉奥：“他要去告诉你父亲。我让人在路上让他停一下。”
塞尔吉奥：“只是让他停一下。他自己开得太快。”
旁白：你听见自己身体里有什么东西断了。很轻的一声。

# SCENE｜仓库 · 第二个真相
⟦BG|bg_c12s06|Two people facing each other across a work lamp, a gun on a crate⟧
⟦TIME|23:45⟧
⟦BGM|c12_wharf|low drums, harbor wind, metal reverb⟧
你：“所以但丁没有杀他。”
塞尔吉奥：“他晚到了。他要是早到七分钟，现在坐在这张桌子后面的人就不是我。”
塞尔吉奥：“你以为他留你干什么？他要孔蒂家的码头。你是一把钥匙。”
你：“他已经有码头了。”
塞尔吉奥：“他要的是干净的码头。你签了字，那些账就都成了你的。”
旁白：枪就放在木箱上，离你三步。
旁白：塞尔吉奥看了一眼那把枪，又看了一眼你。
塞尔吉奥：“拿啊。你哥哥的妹妹，总该会开枪。”

# SCENE｜仓库 · 枪
⟦BG|bg_c12s07|A woman holding a gun with both hands, arms shaking, a man's silhouette in the doorway⟧
⟦TIME|23:48⟧
⟦BGM|c12_wharf|low drums, harbor wind, metal reverb⟧
旁白：你拿起枪。比想象中重。
旁白：你的手抖得很厉害，抖到准星在你叔叔脸上晃。
旁白：你父亲在木箱上喊了一声你的名字，声音破了。
旁白：仓库门口有影子。有人到了。你没有回头。
旁白：塞尔吉奥往前走了一步，胸口顶在枪口上。
塞尔吉奥：“开枪啊。开了，你就成了我。”
旁白：你的手指在扳机上。你听见自己的心跳，一下一下，很慢。

# SCENE｜仓库 · 那一声
⟦BG|bg_c12s08|A man stepping in front of a woman, a white shirt blooming red, a gun falling⟧
⟦MG|nl_c12_review⟧
<!-- MG_SPEC {"id":"nl_c12_review","chapter":12,"title_zh":"七号仓库·证据核对","title_en":"Evidence Check","type":"证据判断","scene":"本章末尾的背景场景","description":"对照“仓库后门”和“伤者求援”，区分可以核实的事实与推断","options":"A:分别记录两条来源并标注未证实之处;B:直接把两条合并成定论;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c12_review_win","on_win":"记录核对方法正确，获得本章复查线索；不自动解锁真凶","on_lose":"由角色指出证据缺口，仍可继续","on_skip":"跳过核对，剧情继续","template":"需新建模板","fact_boundary":"玩法只验证证据分类方法，不替原剧情作出未经证实的结论"} -->
⟦TIME|23:49⟧
⟦BGM|c12_wharf|low drums, harbor wind, metal reverb⟧
旁白：你扣下去的时候，枪口被人从侧面推开了。
旁白：子弹打进天花板，灰尘落下来，落在那盏工作灯上。
旁白：第二声枪响是从另一个方向来的。
旁白：他挡在你前面。白衬衫上有一小块红，慢慢变大。
旁白：他往后退了一步，撞在你身上，把你整个人压到油桶后面。
但丁：“……低头。”
旁白：他说话的时候，血从嘴角出来了一点。
你：“你干什么。”
但丁：“我晚到过一次了。”
旁白：他的手抓住你的手腕，力气还很大，大得不像中枪的人。
但丁：“薇维。”
旁白：这是他第一次叫你的名字，不是姓。

# CHOICE｜他在你身上，血在流。你先做什么？
#### A｜压住伤口，喊尼科
⟦OPT|A|set:pressed_wound;trust_dante:4;love_dante:4;attraction:2;ax_salt:2⟧
<!-- player_intent="先按压伤口并叫尼科救援"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
旁白：你把他的手从腕上掰开，用整个手掌压住那块红色。
你：“尼科！仓库后面！现在！”
旁白：他在你手下笑了一下，很难看。
但丁：“你喊得比枪响。”
#### B｜去追塞尔吉奥
⟦OPT|B|set:chased_sergio;suspicion:4;love_dante:2;trust_dante:-1;ax_family:-2⟧
<!-- player_intent="追赶塞尔吉奥并承担风险"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
旁白：你从他身下爬出去，捡起那把枪。
旁白：他抓住你的脚踝，力气小了很多。
但丁：“别去。……别去。”
#### C｜抱住他，什么都不做
⟦OPT|C|set:held_him;love_dante:5;attraction:3;consent:10;ax_body:3⟧
<!-- player_intent="抱住但丁，留在他身边；需追加救援提醒"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
旁白：你没有压伤口，也没有喊人。你抱住他，抱得很紧。
旁白：他的血渗进你的衣服，热的。
你：“你答应过我要回来。”
但丁：“我回来了。”
# ·

<!-- HIDDEN_FALLBACK chapter=12: 若玩家表达不对应A/B/C，角色以当下语境追问一句澄清；不触发任何OPT效果，不替玩家选择；明确后再匹配。 -->
# CHAPTER 13｜白房间

⟦GOAL|在医院核实遗嘱与真实代价|Verify the hospital will⟧
⟦DONE|say|说出你对遗嘱安排的立场|主动表态|请直接说出你准备怎么做。⟧
⟦DONE|flag|nl_c13_fact_seen|核实事实|先看看本章已经出现的关键事实。⟧
⟦SECRET|SEC-05|但丁一年前立了遗嘱，受益人是维维亚娜·孔蒂；见证人是卢西亚|knows:dante,lucia|reveal_from:13⟧

# SCENE｜巴勒莫 · 医院 · 走廊
⟦BG|bg_c13s01|Hospital corridor at 2 a.m., green linoleum, plastic chairs, one woman standing⟧
⟦TIME|02:10⟧
⟦BGM|c13_white|monitor beep, soft strings, hospital hum⟧
旁白：手术室外的灯是白的，白得让人分不清时间。
旁白：你的衣服上有血，干了以后变硬，贴在身上像一层壳。
旁白：尼科在走廊尽头打电话，声音压得很低，一直在说同一个词：封锁。
旁白：卢西亚坐在塑料椅上，高跟鞋脱了，脚边放着一份文件袋。
卢西亚：“子弹擦过肋骨，没进肺。医生说运气。”
你：“他不信运气。”
卢西亚：“对。所以他穿了防弹衣。”
你：“那他为什么还流那么多血。”
卢西亚：“因为防弹衣不挡刀。有人在他背后捅了一下。”

# SCENE｜手术室外 · 监护仪
⟦BG|bg_c13s02|Through a glass door, a man on a bed, a heart monitor tracing a green line⟧
⟦SET|nl_c13_fact_seen⟧
⟦TIME|03:40⟧
⟦BGM|c13_white|monitor beep, soft strings, hospital hum⟧
旁白：隔着玻璃，你能看见那条绿色的线，一下一下地跳。
旁白：跳得很有规律，比他说话的时候还稳。
旁白：你把掌心贴在玻璃上，跟着那条线的节拍，一下一下地敲。
⟦MG|g_beat_heart⟧
<!-- MG_SPEC {"id":"g_beat_heart","chapter":13,"title_zh":"病房节拍","title_en":"Monitor Rhythm","type":"观察","scene":"医院走廊","description":"根据监护仪提示分辨病人状态变化并及时叫医护","options":"A:观察异常并叫医护;B:自行调整设备;C:跳过","correct":"A","duration_seconds":35,"win":"mg_g_beat_heart_win","on_win":"获得把异常及时交给医护处理的核对记录；不直接改变客观真相","on_lose":"保留当前线索但不获得额外核对旗标；剧情继续","on_skip":"不参与小游戏；剧情继续，不扣好感","template":"需新建模板","fact_boundary":"题目是作者端基于该章线索新增的玩法，不宣称原剧本已有这些正确答案"} -->
旁白：敲到第三十下，你的呼吸慢下来了。
旁白：敲到第六十下，你发现自己一直在心里数：一，二，三。
旁白：那是衣柜里他数过的节拍。你居然记得。

# SCENE｜走廊 · 遗嘱
⟦BG|bg_c13s03|A document folder opened on a plastic chair, a lawyer's hand on the seal⟧
⟦TIME|04:30⟧
⟦BGM|c13_white|monitor beep, soft strings, hospital hum⟧
旁白：卢西亚把文件袋打开。里面是一份遗嘱，一年前立的，公证过。
旁白：受益人一栏只有一个名字：维维亚娜·孔蒂。
旁白：不动产、账户、三处码头、佛罗伦萨那间工作室的产权。
旁白：见证人签名：卢西亚·费拉罗。
你：“一年前。”
卢西亚：“一年前。那时候你还不认识他。”
你：“他为什么要写我。”
卢西亚：“因为他知道自己活不长。这一行的人都知道。”
旁白：她把遗嘱合上，推到你面前。
卢西亚：“他还有一条附加条款：如果你死在他前面，全部捐给一个修复基金。”
卢西亚：“那个基金，是用你哥哥的名字命名的。”

# SCENE｜走廊 · 第一张名单
⟦BG|bg_c13s04|A woman writing on the back of a hospital form, two columns, cheap pen⟧
⟦TIME|05:10⟧
⟦BGM|c13_white|monitor beep, soft strings, hospital hum⟧
旁白：你从护士站拿了一张表格，翻到背面，画了两栏。
旁白：左边写：护。右边写：清。
旁白：左栏第一个名字：但丁·费拉罗。
旁白：右栏第一个名字：塞尔吉奥·孔蒂。
旁白：你写到第三个名字的时候，笔尖停住。
旁白：第三个名字是你父亲。
旁白：你把他的名子写在左栏，写完又在旁边画了一个很小的问号。
旁白：你终于明白他为什么每晚都要写这张纸。写下来，比记在心里轻一点。

# SCENE｜病房 · 天亮
⟦BG|bg_c13s05|Hospital room at dawn, blinds half open, a man waking, a woman asleep in a chair⟧
⟦TIME|07:20⟧
⟦BGM|c13_white|monitor beep, soft strings, hospital hum⟧
旁白：天亮的时候，他的手指动了一下。
旁白：你从椅子上弹起来，膝盖撞到床沿，疼得眼前发白。
旁白：他睁开眼。灰绿色的眼睛在白色的房间里显得很浅。
旁白：他看了你三秒，然后视线落到你的手上。

# SCENE｜病房 · 第一句话
⟦BG|bg_c13s06|Close up, a man's hand lifting to touch a woman's knuckles, dried blood⟧
⟦TIME|07:24⟧
⟦BGM|c13_white|monitor beep, soft strings, hospital hum⟧
但丁：“你手上有血。”
旁白：这是他醒来后的第一句话。
你：“不是我的。”
但丁：“我知道。”
旁白：他抬起手，很慢，指尖碰到你手背上的那块暗色。
但丁：“去洗掉。”
你：“你先说你疼不疼。”
但丁：“疼。”
你：“你现在倒是很会说实话。”
但丁：“因为你在。”

# SCENE｜病房 · 我不走
⟦BG|bg_c13s07|Hospital bed, a woman sitting on the edge, a man's hand around hers⟧
⟦TIME|07:40⟧
⟦BGM|c13_white|monitor beep, soft strings, hospital hum⟧
旁白：你坐在床沿。床很窄，你只能侧着坐。
旁白：他把手放在你腰后，没有用力，只是放着。
但丁：“三个月到了。”
你：“还有十一天。”
但丁：“你可以走。遗嘱里有钱，码头也有你一份。”
你：“你昨晚叫了我的名字。”
旁白：他没有说话。
你：“你叫的是薇维。不是孔蒂小姐。”
但丁：“……嗯。”
你：“那我就不走。”
旁白：他闭上眼睛，很久。再睁开的时候，眼眶是红的。
但丁：“我以为你会走。”
你：“我也以为。”

# SCENE｜病房 · 没有期限
⟦BG|bg_c13s08|Two hands clasped on a white sheet, morning light, no rings⟧
⟦MG|nl_c13_review⟧
<!-- MG_SPEC {"id":"nl_c13_review","chapter":13,"title_zh":"医院遗嘱·证据核对","title_en":"Evidence Check","type":"证据判断","scene":"本章末尾的背景场景","description":"对照“病房医嘱”和“遗嘱文件”，区分可以核实的事实与推断","options":"A:分别记录两条来源并标注未证实之处;B:直接把两条合并成定论;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c13_review_win","on_win":"记录核对方法正确，获得本章复查线索；不自动解锁真凶","on_lose":"由角色指出证据缺口，仍可继续","on_skip":"跳过核对，剧情继续","template":"需新建模板","fact_boundary":"玩法只验证证据分类方法，不替原剧情作出未经证实的结论"} -->
⟦TIME|08:10⟧
⟦BGM|c13_white|monitor beep, soft strings, hospital hum⟧
旁白：他握住你的手。这次握得很紧，紧到指节发白。
但丁：“没有期限了。”
你：“什么意思。”
但丁：“三个月的规矩，作废。”
但丁：“从今天起，我想碰你就碰你。你要是不愿意，就说停。”
旁白：他停了一下。伤口还在疼，他却把你的手拉到自己唇边，吻了一下你的指节。
但丁：“说停，我就停。现在……我可以亲你。可以把手放进你的衣服里。可以让你坐上来，慢慢动。医生说我不能用力。所以你来主导。你说。”

旁白：你坐到他身旁，小心避开他的伤口。他握住你的手，先确认你是否愿意留下。你说愿意，于是他把披肩搭在你肩上。

旁白：你们交换了一个很长的拥抱。灯光渐暗，镜头转向窗外摇动的树影。天亮时，你醒来发现他仍坐在床边，手里握着那张旧照片。

但丁：“……还好吗？我可以再慢一点。或者就这样抱着，直到护士来。没有期限了。真的。”
你：“那我现在说。”
旁白：他的手动了一下，准备松开。
你：“我说的是——别松。”

# CHOICE｜他问你要不要见你父亲。你怎么答？
#### A｜见，但要他陪着
⟦OPT|A|set:meet_father_with_him;trust_dante:4;love_dante:4;ax_family:2⟧
<!-- player_intent="与但丁一起见父亲"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“见。你坐我旁边。他怕你，比怕我多。”
旁白：他笑了一下，牵动了伤口，皱起眉。
但丁：“那我得坐直一点。”
#### B｜不见，先处理塞尔吉奥
⟦OPT|B|set:hunt_sergio;suspicion:3;love_dante:2;trust_dante:1;ax_list:1⟧
<!-- player_intent="先抓人再谈家事"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“先抓人。家事可以等。”
旁白：卢西亚在门口抬起头，看了你一眼，眼神变了。
卢西亚：“这句话，像一个要接手的人说的。”
#### C｜见，一个人见
⟦OPT|C|set:meet_father_alone;trust_dante:1;love_dante:2;suspicion:2;ax_independence:3⟧
<!-- player_intent="独自与父亲见面"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“我一个人去。有些话，只能我们两个人说。”
旁白：他看了你很久，最后点头。
但丁：“楼下有我的人。你只要敲两下窗。”
# ·

<!-- HIDDEN_FALLBACK chapter=13: 若玩家表达不对应A/B/C，角色以当下语境追问一句澄清；不触发任何OPT效果，不替玩家选择；明确后再匹配。 -->
# CHAPTER 14｜名字

⟦GOAL|为自己的名字和未来作出决定|Decide your own future⟧
⟦DONE|say|明确表达留下、离开或以后再来的意愿|主动表态|请直接说出你准备怎么做。⟧
⟦DONE|flag|nl_c14_fact_seen|核实事实|先看看本章已经出现的关键事实。⟧

# SCENE｜别墅 · 门厅 · 三个月整
⟦BG|bg_c14s01|Villa foyer, a suitcase still by the door, dust in a shaft of light⟧
⟦TIME|10:00⟧
⟦BGM|c14_name|warm strings, sea, piano resolution⟧
旁白：三个月整。你的行李箱还在门厅，蒙了一层薄灰。
旁白：没有人动它。也没有人敢动它。
旁白：比安卡从厨房出来，看见你站在箱子前面，把手在围裙上擦了擦。
比安卡：“先生吩咐，箱子不许收。”
你：“为什么。”
比安卡：“他说，走不走是你的事，收不收是他的事。”
旁白：老太太走过来，替你把箱子上的一点灰拂掉。
比安卡：“这栋房子二十年没这么安静过。你来了以后，连狗都胖了。”

# SCENE｜别墅 · 书房 · 夜
⟦BG|bg_c14s02|Study at night, a single sheet of paper on a bare desk, pen beside it⟧
⟦SET|nl_c14_fact_seen⟧
⟦TIME|22:50⟧
⟦BGM|c14_name|warm strings, sea, piano resolution⟧
旁白：书房的门没有锁。从他答应你的那天起，就没有锁过。
旁白：桌上只有一张纸。不是两张栏，是一张。
旁白：上面只有一个名字。
旁白：维维亚娜·孔蒂。
旁白：没有日期，没有左栏右栏，没有任何标记。
旁白：他坐在桌后，衬衫袖子卷到手肘，手里没有笔。

# SCENE｜书房 · 一个问题
⟦BG|bg_c14s03|Two people on opposite sides of a desk, one sheet of paper between them⟧
⟦TIME|22:56⟧
⟦BGM|c14_name|warm strings, sea, piano resolution⟧
你：“名单呢。”
但丁：“不写了。”
你：“为什么。”
但丁：“写名单的人，最后都会把自己写进去。”
旁白：他把那张纸拿起来，对着灯看。纸很薄，光透过来。
但丁：“我写了十一年。左边护，右边清。写到去年，我发现自己分不清了。”
你：“所以你写我。”
但丁：“我写你，是因为你是我唯一一个，写在哪一栏都不对的人。”

# SCENE｜书房 · 谁护你
⟦BG|bg_c14s04|Close up, a woman's finger drawing letters on a man's open palm⟧
⟦TIME|23:02⟧
⟦BGM|c14_name|warm strings, sea, piano resolution⟧
你：“以后谁护你。”
旁白：他把纸放下，看着你，没有回答。
旁白：你绕过桌子，走到他面前，拉起他的手。
旁白：他的掌心很热，有一道很浅的旧疤，从虎口斜到腕子。
旁白：你用指甲，一笔一笔，在他掌心写字。
旁白：维。维。亚。娜。
你：“我。”
旁白：他的手合起来，把那个名字握住。
但丁：“你知道这意味着什么。”
你：“意味着以后我半夜也要起来写名单。”
但丁：“意味着你会被写进别人的右栏。”
你：“那就让他们写。”

# SCENE｜书房 · 壁炉
⟦BG|bg_c14s05|Fireplace, a sheet of paper curling in the flames, two people watching⟧
⟦TIME|23:15⟧
⟦BGM|c14_name|warm strings, sea, piano resolution⟧
旁白：他把那张纸丢进壁炉。纸边先卷起来，然后整张亮了一下。
旁白：火光照在他脸上，把那些疤照得很清楚。
旁白：你忽然想起第一天晚上，门缝里那条暖光。
旁白：那时候你以为那是一道门。现在你知道，那是一个人在等你走过去。
但丁：“明天开始，名单烧完就忘。”
你：“忘得掉吗。”
但丁：“忘不掉。但可以不写下来。”
旁白：他伸手，把你拉近，额头抵着你的。
但丁：“写下来的东西会被人找到。记在脑子里的不会。”

# SCENE｜教堂 · 卢卡的墓
⟦BG|bg_c14s06|Small Sicilian church, a grave with fresh flowers, a woman placing a watch⟧
⟦TIME|11:00⟧
⟦BGM|c14_name|warm strings, sea, piano resolution⟧
旁白：教堂在山坡上，白色的墙，铁门，院子里有三棵柏树。
旁白：卢卡的墓碑上刻着名字和两个日期，中间那一段很短。
旁白：你把那只旧手表放在碑前，表还在走。
你：“我查到了。”
你：“不是你开得太快。是有人让你停。”
旁白：你在碑前站了很久。风从海那边过来，带着盐味。
你：“我不替你报仇了。我要替你把账算清楚。”
旁白：身后有人站着，一直没有出声。
旁白：你回头，看见他站在铁门边，没有进来。
但丁：“我在外面等。”
你：“进来。”
但丁：“他不喜欢我。”
你：“他更不喜欢我一个人来。”

# SCENE｜海 · 盐
⟦BG|bg_c14s07|Cliff above the sea, a small table, two chairs, a salt cellar between them⟧
⟦TIME|17:40⟧
⟦BGM|c14_name|warm strings, sea, piano resolution⟧
旁白：别墅后山的崖上有一张石桌，两张椅子，风大得说话要提高声音。
旁白：桌上放着一只陶罐，里面是粗盐。
旁白：他坐下来，把盐罐推到桌子中间。
旁白：你从口袋里掏出一张折了四折的纸，上面十个问题。
你：“考你。答对七个，这顿饭我请。”
但丁：“答错呢。”
你：“答错一个，说一件从来没说过的事。”
⟦MG|g_quiz_heart⟧
<!-- MG_SPEC {"id":"g_quiz_heart","chapter":14,"title_zh":"名字问答","title_en":"Name and Choice","type":"问答","scene":"别墅书房","description":"回看已发生的事实，区分他真正做过的事与别人替他说的话","options":"A:以实际行动和原话为准;B:以传闻为准;C:跳过","correct":"A","duration_seconds":35,"win":"mg_g_quiz_heart_win","on_win":"获得把最终决定建立在可确认的经历上的核对记录；不直接改变客观真相","on_lose":"保留当前线索但不获得额外核对旗标；剧情继续","on_skip":"不参与小游戏；剧情继续，不扣好感","template":"需新建模板","fact_boundary":"题目是作者端基于该章线索新增的玩法，不宣称原剧本已有这些正确答案"} -->
旁白：他答对了九个。第十个问题是：我最怕什么。
旁白：他想了很久，说：怕再一次被写进右栏。
旁白：你说：错。我怕的是有一天，这张桌子上只剩一个盐罐。
但丁：“规则改了。”
你：“改成什么。”
但丁：“吃过盐的人，我护。撒过盐的人，我娶。”
旁白：你捏了一撮盐，撒在他手背上。
旁白：他低头看着手背上的盐，取过餐巾擦净，目光重新落回你脸上。那一瞬间，餐桌上的喧闹仿佛远去。
旁白：这个动作他做过一次。第一次是交易，这一次不是。
你：“你现在可以碰我了。”
但丁：“我知道。说停，我就停。”
旁白：他伸手，把你连人带椅子拉过来，吻你。海风很大，把盐吹散了一点，落在你们的衣服上。他的手从你腰侧滑进裙摆，两根手指直接探入，已经湿了。

但丁：“这里没人。我可以让你先到一次，再真正进来。还是你想回去，关上门再做？”

旁白：你选择了留下。他先询问你的意愿，得到肯定后轻轻拥抱你。镜头缓缓移向夜色中的庭院，风掠过石桌上的玫瑰。次日清晨，你们并肩面对家族留下的难题。

但丁：“……还好吗？我可以再慢一点。或者就这样抱着，直到风停。盐还在桌上。我们还有一整夜。”
⟦CG|hl_10|Cliff above the sea, two chairs, a salt cellar on a stone table, wind⟧

# SCENE｜别墅 · 书房 · 深夜
⟦BG|bg_c14s08|Desk at midnight, a new sheet of paper, two columns, two names⟧
⟦MG|nl_c14_review⟧
<!-- MG_SPEC {"id":"nl_c14_review","chapter":14,"title_zh":"三个月的选择·证据核对","title_en":"Evidence Check","type":"证据判断","scene":"本章末尾的背景场景","description":"对照“名单的后果”和“留/走/再回来”，区分可以核实的事实与推断","options":"A:分别记录两条来源并标注未证实之处;B:直接把两条合并成定论;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c14_review_win","on_win":"记录核对方法正确，获得本章复查线索；不自动解锁真凶","on_lose":"由角色指出证据缺口，仍可继续","on_skip":"跳过核对，剧情继续","template":"需新建模板","fact_boundary":"玩法只验证证据分类方法，不替原剧情作出未经证实的结论"} -->
⟦TIME|23:00⟧
⟦BGM|c14_name|warm strings, sea, piano resolution⟧
旁白：那天晚上，桌上又出现了一张纸。
旁白：还是两栏。左栏一个字：护。右栏一个字：清。
旁白：左栏有两个名字。
旁白：但丁·费拉罗。
旁白：维维亚娜·孔蒂。
旁白：右栏是空的。
旁白：你拿起笔，在右栏写下第一个名字：塞尔吉奥·孔蒂。
旁白：他站在你身后，看着你写，没有拦。
旁白：写完，你把笔递给他。
你：“签个字。”
但丁：“这是什么。”
你：“合同。从今天起，两个人写，两个人负责。”
旁白：他接过笔，在纸的右下角签了名。
旁白：签名很慢，很稳。
旁白：窗外，海的声音一直在。

# CHOICE｜这张名单，你要怎么收尾？
#### A｜留在西西里，接下这个家
⟦OPT|A|set:route_stay;love_dante:5;trust_dante:3;ax_list:3⟧
<!-- player_intent="留在别墅共同管理后续"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“我不走。这栋房子需要一个会写名单的人，也需要一个会烧名单的人。”
旁白：他把笔放下，握住你的手，握得很紧。
但丁：“那你要先学会一件事：不怕被人恨。”
#### B｜带他离开，去一个没人认识的地方
⟦OPT|B|set:route_leave;love_dante:2;attraction:2;ax_independence:3⟧
<!-- player_intent="离开去佛罗伦萨生活"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“把码头交出去。我们去佛罗伦萨，我修墙，你做饭。”
旁白：他笑了。你第一次看见他笑得像一个人，而不是一把刀。
但丁：“我不会做饭。”
你：“那就学。”
#### C｜三年后再回来，以你自己的名字
⟦OPT|C|set:route_return;love_dante:4;trust_dante:2;ax_independence:2⟧
<!-- player_intent="先独立生活，约定未来可能返回"; choice_level=L2; branch_hidden=true; fallback=false; preserve_effects=true -->
你：“我要先有自己的名字。三年后我回来，不是为了孔蒂，也不是为了费拉罗。”
旁白：他沉默了很久，然后从抽屉里拿出一把钥匙，放在你掌心。
但丁：“佛罗伦萨的工作室。产权在我这儿，人在你那儿。”
# ·

<!-- HIDDEN_FALLBACK chapter=14: 若玩家表达不对应A/B/C，角色以当下语境追问一句澄清；不触发任何OPT效果，不替玩家选择；明确后再匹配。 -->


# CHAPTER 15｜余波
⟦GOAL|查清名单公开后谁承担了代价|Trace who bears the cost of the published list⟧
⟦DONE|say|决定先保护受牵连的工人还是先追查账目|明确下一步|把你想怎么做告诉在场的人。⟧
⟦DONE|flag|nl_c15_fact_seen|核实关键事实|先看清这件事有哪几份证据。⟧
<!-- CHAPTER_ENTRY chapter=15; preserve:route_stay,route_leave,route_return,trust_dante,knowledge,consent,unresolved_conflict; no forced romance or route overwrite. -->
⟦LORE|进入承接：若此前选择留在巴勒莫，场景由别墅日常进入；若选择离开，使用书信、预约或自行返回的明确动机进入；若选择未来再回来，必须先有玩家主动返回或同意远程沟通，不强制瞬移至别墅。⟧

# SCENE｜别墅 · 书房 · 清晨
⟦BG|bg_c15s01|别墅 · 书房 · 清晨，复用核心母版，人物位置随路线调整⟧
⟦TIME|09:00⟧
<!-- ENTRY_VARIANT stay:现场承接; leave:由工作或调查邀请自愿到场; return:经玩家主动确认后到场。若未到场，以电话/书信或本地场景承接，不能默认但丁在身边。 -->
旁白：名单公开后的第三天，书房门口堆了十七封信。大部分没有署名。
卢西亚：“港口暂停了两个班次。工人领不到钱。你想要的真相，先砸在他们头上了。”
但丁把工资簿放在桌上，没有替你翻页。
但丁：“你可以不管。但你有权知道，这件事会伤到谁。”
你发现其中一封信写着：七号仓库的搬运工被人要求在空白收据上按手印。
旁白：那张收据上没有金额，只有一枚熟悉的红色印章。
卢西亚：“要查账，就要先决定让谁承担调查期间的工资。”

# SCENE｜港口 · 新班次
⟦BG|bg_c15s02|港口 · 新班次，复用核心母版，人物位置随路线调整⟧
⟦TIME|11:20⟧
旁白：港口没有停工的样子。有人在卸货，有人站着等名字被叫到。
尼科：“这两个人都说自己签过同一张表。但一个记得周一，一个说是周三。”
搬运工安东尼奥：“我只想领工资。我不知道什么名单。”
另一名工人说：“我看见账房的人带走了原件。”
你把两人的话分开记下来，没有把猜测写成证词。
尼科：“如果先公开名字，账房可能会销毁账本。如果先保住账本，工人今天还领不到钱。”
⟦MG|nl_c15_timeline⟧
<!-- MG_SPEC {"id":"nl_c15_timeline","chapter":15,"title_zh":"工资账目","title_en":"Timeline Check","type":"比对","scene":"港口 · 新班次","description":"找出不能证明已付款的凭证","options":"A:只有签名没有金额的收据;B:银行入账记录;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c15_timeline_win","on_win":"记录正确核对方法，后续对话承认已核查；不自动替玩家决定","on_lose":"人物指出仍有待核实的地方，剧情继续","on_skip":"不设置失败死路，剧情继续","template":"需新建模板","fact_boundary":"新增续篇正文中的已明确事实"} -->
⟦SET|nl_c15_fact_seen⟧
旁白：核对结束后，你把确定的事实写在左边，把还没证实的说法写在右边。
尼科：“没核对出来也没关系。至少现在知道该找哪一份原件。”

# SCENE｜别墅 · 厨房
⟦BG|bg_c15s03|别墅 · 厨房，复用核心母版，人物位置随路线调整⟧
⟦TIME|17:30⟧
比安卡把一只面包篮放到桌上，里面压着一封旧信。
比安卡：“我认得这个印章。以前给厨师发工钱，也用过。”
旁白：信上的日期比仓库停工早两天。它能证明有人提前准备了空白收据，却不能证明是谁下的命令。
卢西亚：“我可以先垫工资，但你要让我把账本送去独立审计。”
但丁：“你不需要为了帮他们，就替我洗清责任。”
旁白：你终于知道今天真正的选择是什么：先解决眼前的生活，还是先锁住证据。两件事都重要，只是顺序不同。
⟦MG|nl_c15_evidence⟧
<!-- MG_SPEC {"id":"nl_c15_evidence","chapter":15,"title_zh":"证词分层","title_en":"Evidence Sort","type":"分类","scene":"别墅 · 厨房","description":"哪一项属于亲眼所见","options":"A:工人说亲眼看到账房取走原件;B:有人猜测但丁下令;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c15_evidence_win","on_win":"记录正确核对方法，后续对话承认已核查；不自动替玩家决定","on_lose":"人物指出仍有待核实的地方，剧情继续","on_skip":"不设置失败死路，剧情继续","template":"需新建模板","fact_boundary":"新增续篇正文中的已明确事实"} -->
旁白：你把记录放回文件夹。没得到答案的部分，仍然保留问号。

# SCENE｜别墅 · 门廊
⟦BG|bg_c15s04|别墅 · 门廊，复用核心母版，人物位置随路线调整⟧
⟦TIME|21:00⟧
雨停了。港口方向的灯还亮着。
但丁：“你父亲那一代最擅长的事，就是让别人替他们付账。”
他递来两份空白授权书，一份给工人工资，一份给独立审计。
但丁：“你可以都不签。也可以要求我先签。”
旁白：他没有碰你的手，只把笔放在桌上。
你可以要求优先发工资、先封存账本，或拒绝由费拉罗家控制审计。
卢西亚在门边等你的答复。她已经准备好联系第三方。

<!-- 隐藏分支触发：以下OPT均不显示按钮；仅当玩家明确表达对应意图时生效。其他表达进入澄清兜底，不自动选C。 -->
⟦OPT|A|set:prioritize_wages;relation_workers:2;trust_lucia:1⟧
<!-- player_intent="先让工人领到欠薪，审计由独立方接手"; choice_level=L2; branch_hidden=true; fallback=false; no automatic relationship consent -->
卢西亚：“我先把工资名单核实。审计机构由你指定，不从工资里扣钱。”
旁白：这项决定会被记住。后续人物按你实际说过的话行动，不把另一条路线的经历当成已经发生。
⟦OPT|B|set:secure_ledger;evidence_integrity:2;resource_relief:1⟧
<!-- player_intent="先封存账本，再安排紧急生活补助"; choice_level=L2; branch_hidden=true; fallback=false; no automatic relationship consent -->
尼科：“我去封存原件。今晚先给工人安排应急补助，别让人饿着等。”
旁白：这项决定会被记住。后续人物按你实际说过的话行动，不把另一条路线的经历当成已经发生。
⟦OPT|C|set:independent_audit;ax_independence:2;trust_dante:1⟧
<!-- player_intent="不授权费拉罗控制审计，要求外部机构接管"; choice_level=L2; branch_hidden=true; fallback=false; no automatic relationship consent -->
但丁：“可以。审计的人不必听我的。你挑机构，我负责把账本交出去。”
旁白：这项决定会被记住。后续人物按你实际说过的话行动，不把另一条路线的经历当成已经发生。
<!-- HIDDEN_FALLBACK chapter=15: 玩家提出第四种合理方案时先判断世界可行性；含糊表达时由角色问“你是想先做哪一步？”；不执行任何OPT效果直到确认。 -->
⟦SET|nl_c15_chapter_closed⟧
旁白：事情还没全部结束。但今天的这一步，是你自己决定的。

# CHAPTER 16｜边界
⟦GOAL|把安全、亲密和个人生活的界限说清楚|Set boundaries for safety, intimacy and work⟧
⟦DONE|say|说清你希望但丁尊重的一条边界|明确下一步|把你想怎么做告诉在场的人。⟧
⟦DONE|flag|nl_c16_fact_seen|核实关键事实|先看清这件事有哪几份证据。⟧
<!-- CHAPTER_ENTRY chapter=16; preserve:route_stay,route_leave,route_return,trust_dante,knowledge,consent,unresolved_conflict; no forced romance or route overwrite. -->
⟦LORE|进入承接：若此前选择留在巴勒莫，场景由别墅日常进入；若选择离开，使用书信、预约或自行返回的明确动机进入；若选择未来再回来，必须先有玩家主动返回或同意远程沟通，不强制瞬移至别墅。⟧

# SCENE｜别墅 · 客房
⟦BG|bg_c16s01|别墅 · 客房，复用核心母版，人物位置随路线调整⟧
⟦TIME|08:30⟧
<!-- ENTRY_VARIANT stay:现场承接; leave:由工作或调查邀请自愿到场; return:经玩家主动确认后到场。若未到场，以电话/书信或本地场景承接，不能默认但丁在身边。 -->
旁白：客房门口多了一把新钥匙。钥匙下面压着纸条：旧门锁已经拆了。
但丁站在门外，没有进来。
但丁：“昨天你说不想每次出门都有人跟着。我让人撤了走廊的人。”
你：“那楼下那辆车呢？”
但丁：“我安排的。你要是不愿意，我现在叫它走。”
旁白：你可以同意有限保护，也可以要求完全不被跟随。两种决定都不会让你失去离开的权利。
你打开自己的工作箱，里面的画笔已经三天没碰过。

# SCENE｜别墅 · 温室
⟦BG|bg_c16s02|别墅 · 温室，复用核心母版，人物位置随路线调整⟧
⟦TIME|12:10⟧
栀子花开得很密，玻璃顶上有刚干的雨痕。
但丁：“我知道怎么安排守卫，不知道怎么让人不觉得被看管。”
你：“那就先学会问。”
他停了片刻，把原本伸向你肩头的手收回去。
但丁：“现在我能抱你吗？”
旁白：你可以答应、拒绝，或者说现在不想回答。任何一种回答都被尊重。
但丁：“好。那我们先把温室里漏水的地方修好。”
你发现屋顶一块旧玻璃的补缝方式和佛罗伦萨工作室那幅画相似。
⟦MG|nl_c16_timeline⟧
<!-- MG_SPEC {"id":"nl_c16_timeline","chapter":16,"title_zh":"边界配对","title_en":"Timeline Check","type":"比对","scene":"别墅 · 温室","description":"把请求与是否需要同意正确配对","options":"A:拥抱前先询问;B:默认沉默就是同意;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c16_timeline_win","on_win":"记录正确核对方法，后续对话承认已核查；不自动替玩家决定","on_lose":"人物指出仍有待核实的地方，剧情继续","on_skip":"不设置失败死路，剧情继续","template":"需新建模板","fact_boundary":"新增续篇正文中的已明确事实"} -->
⟦SET|nl_c16_fact_seen⟧
旁白：核对结束后，你把确定的事实写在左边，把还没证实的说法写在右边。
尼科：“没核对出来也没关系。至少现在知道该找哪一份原件。”

# SCENE｜别墅 · 书房
⟦BG|bg_c16s03|别墅 · 书房，复用核心母版，人物位置随路线调整⟧
⟦TIME|16:40⟧
旁白：你把修复工作和安保安排写在两张不同的纸上。
卢西亚：“安全协议可以签，但不等于关系协议。别把两件事混在一起。”
但丁：“工作室是你的。钥匙也是你的。我不派人进去。”
你问起上一回没有说完的事：他是否愿意把所有涉及你的文件交给你自己保存。
但丁把一只文件盒推过来。
但丁：“里面有我留下的副本。原件归谁，要按证据程序办。我不能为了让你放心就毁掉它。”
旁白：他第一次把不能答应的事说得很清楚。
⟦MG|nl_c16_evidence⟧
<!-- MG_SPEC {"id":"nl_c16_evidence","chapter":16,"title_zh":"文件分类","title_en":"Evidence Sort","type":"分类","scene":"别墅 · 书房","description":"哪份文件不能代替亲密关系的同意","options":"A:安保协议;B:本人当面表达;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c16_evidence_win","on_win":"记录正确核对方法，后续对话承认已核查；不自动替玩家决定","on_lose":"人物指出仍有待核实的地方，剧情继续","on_skip":"不设置失败死路，剧情继续","template":"需新建模板","fact_boundary":"新增续篇正文中的已明确事实"} -->
旁白：你把记录放回文件夹。没得到答案的部分，仍然保留问号。

# SCENE｜别墅 · 庭院
⟦BG|bg_c16s04|别墅 · 庭院，复用核心母版，人物位置随路线调整⟧
⟦TIME|20:20⟧
院子里的灯只开了一半。你和但丁隔着一张小桌坐着。
但丁：“我不想再用保护这个词，替自己做决定。”
你：“那以后我们有分歧怎么办？”
但丁：“你可以走开。明天再谈。我不会把沉默当同意。”
你可以提出独立工作、有限安全联络，或者暂时保持距离。
旁白：无论你怎么说，他都没有让人关上院门。
你看着门外的路，知道这次能不能留下，终于由你自己决定。

<!-- 隐藏分支触发：以下OPT均不显示按钮；仅当玩家明确表达对应意图时生效。其他表达进入澄清兜底，不自动选C。 -->
⟦OPT|A|set:consent_based_security;trust_dante:2;boundary_clear:1⟧
<!-- player_intent="接受提前询问与有限安全联络"; choice_level=L2; branch_hidden=true; fallback=false; no automatic relationship consent -->
但丁：“我每次先问。你说不需要，我就撤人。”
旁白：这项决定会被记住。后续人物按你实际说过的话行动，不把另一条路线的经历当成已经发生。
⟦OPT|B|set:independent_space;ax_independence:2;boundary_clear:1⟧
<!-- player_intent="要求独立生活和工作，不接受跟随"; choice_level=L2; branch_hidden=true; fallback=false; no automatic relationship consent -->
但丁：“好。钥匙你拿着，去哪里不用向我报备。”
旁白：这项决定会被记住。后续人物按你实际说过的话行动，不把另一条路线的经历当成已经发生。
⟦OPT|C|set:defer_relationship;boundary_clear:2;trust_dante:1⟧
<!-- player_intent="暂不决定亲密关系，先谈证据与工作"; choice_level=L2; branch_hidden=true; fallback=false; no automatic relationship consent -->
但丁：“我们先把文件理清。你不欠我一个答案。”
旁白：这项决定会被记住。后续人物按你实际说过的话行动，不把另一条路线的经历当成已经发生。
<!-- HIDDEN_FALLBACK chapter=16: 玩家提出第四种合理方案时先判断世界可行性；含糊表达时由角色问“你是想先做哪一步？”；不执行任何OPT效果直到确认。 -->
⟦SET|nl_c16_chapter_closed⟧
旁白：事情还没全部结束。但今天的这一步，是你自己决定的。

# CHAPTER 17｜证词
⟦GOAL|核实旧案证人的原话与记录|Verify witness accounts and records⟧
⟦DONE|say|决定公开证词、匿名递交还是继续保密|明确下一步|把你想怎么做告诉在场的人。⟧
⟦DONE|flag|nl_c17_fact_seen|核实关键事实|先看清这件事有哪几份证据。⟧
<!-- CHAPTER_ENTRY chapter=17; preserve:route_stay,route_leave,route_return,trust_dante,knowledge,consent,unresolved_conflict; no forced romance or route overwrite. -->
⟦LORE|进入承接：若此前选择留在巴勒莫，场景由别墅日常进入；若选择离开，使用书信、预约或自行返回的明确动机进入；若选择未来再回来，必须先有玩家主动返回或同意远程沟通，不强制瞬移至别墅。⟧

# SCENE｜佛罗伦萨 · 工作室
⟦BG|bg_c17s01|佛罗伦萨 · 工作室，复用核心母版，人物位置随路线调整⟧
⟦TIME|09:10⟧
<!-- ENTRY_VARIANT stay:现场承接; leave:由工作或调查邀请自愿到场; return:经玩家主动确认后到场。若未到场，以电话/书信或本地场景承接，不能默认但丁在身边。 -->
工作室的窗开着。你熟悉的松节油味盖过了街上的咖啡香。
桌上放着一只没有寄件人的纸盒，里面是一张画作修复记录和一段录音转写。
记录上写着：修复师曾在教堂壁画后发现被封住的名单。
但丁没有跟进工作室。他在门外问：“要我进来吗？”
你可以让他进来，也可以独自先核对记录。
旁白：纸张的水印和你见过的档案一致，但这只说明纸可能来自同一批，并不能证明记录内容都是真的。
你给原修复师留下的联系电话打过去。对方只肯在中立地点见面。

# SCENE｜巴勒莫 · 中立复审厅
⟦BG|bg_c17s02|巴勒莫 · 中立复审厅，复用核心母版，人物位置随路线调整⟧
⟦TIME|14:30⟧
复审厅里没有费拉罗家的人坐在主席位。
证人玛丽亚坐在窗边，手里捏着一张旧车票。
玛丽亚：“我那晚看见两个人进教堂后门。一个戴红宝石戒指。另一个，我没看清脸。”
你：“你是亲眼看见戒指，还是后来听别人说的？”
玛丽亚：“亲眼看见的。至于那个人是不是你父亲，我不能保证。”
旁白：她把车票交给独立记录员。车票能证明她那天在城里，不能证明她看见了全部事情。
卢西亚：“如果公开她的名字，可能有人会去找她。她有权选择保护方式。”
⟦MG|nl_c17_timeline⟧
<!-- MG_SPEC {"id":"nl_c17_timeline","chapter":17,"title_zh":"证词分层","title_en":"Timeline Check","type":"比对","scene":"巴勒莫 · 中立复审厅","description":"找出证人亲眼看到的部分","options":"A:看到红宝石戒指;B:确定戒指主人就是塞尔吉奥;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c17_timeline_win","on_win":"记录正确核对方法，后续对话承认已核查；不自动替玩家决定","on_lose":"人物指出仍有待核实的地方，剧情继续","on_skip":"不设置失败死路，剧情继续","template":"需新建模板","fact_boundary":"新增续篇正文中的已明确事实"} -->
⟦SET|nl_c17_fact_seen⟧
旁白：核对结束后，你把确定的事实写在左边，把还没证实的说法写在右边。
尼科：“没核对出来也没关系。至少现在知道该找哪一份原件。”

# SCENE｜别墅 · 侧厅
⟦BG|bg_c17s03|别墅 · 侧厅，复用核心母版，人物位置随路线调整⟧
⟦TIME|18:00⟧
比安卡把一只旧相框拿下来。相框背面藏着一张教堂维修付款单。
比安卡：“我当时替人收过这封信。我没拆开，也不知道里面是什么。”
你：“谁让你收的？”
比安卡：“尼科的叔叔。那时尼科还没接手车库。”
旁白：付款单上的金额与复审厅提交的另一份账目一致，签收人却不同。
但丁：“你不需要因为这是我家留下的东西，就相信它。”
你把两份复印件并排放好，标出来源、日期和还缺失的证据。
⟦MG|nl_c17_evidence⟧
<!-- MG_SPEC {"id":"nl_c17_evidence","chapter":17,"title_zh":"来源比对","title_en":"Evidence Sort","type":"分类","scene":"别墅 · 侧厅","description":"找出还需要独立核实的一项","options":"A:付款单签收人为何不同;B:海风的方向;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c17_evidence_win","on_win":"记录正确核对方法，后续对话承认已核查；不自动替玩家决定","on_lose":"人物指出仍有待核实的地方，剧情继续","on_skip":"不设置失败死路，剧情继续","template":"需新建模板","fact_boundary":"新增续篇正文中的已明确事实"} -->
旁白：你把记录放回文件夹。没得到答案的部分，仍然保留问号。

# SCENE｜海边 · 石阶
⟦BG|bg_c17s04|海边 · 石阶，复用核心母版，人物位置随路线调整⟧
⟦TIME|20:10⟧
海风很大，纸张被夹在文件板上。
玛丽亚通过安全线路发来最后一句话：“请不要把我的名字放到报纸上。”
卢西亚：“匿名提交可以保住她的身份，但公开听证时可能需要另行核实。”
但丁：“她的安全不能拿来交换我的清白。”
你可以选择先匿名提交、取得证人同意后公开，或者继续调查，不强迫她出面。
旁白：无论你选哪条路，证词都保留原话，推断另行标注。
你看着海面，第一次觉得真相不是一个人的胜利，而是每个人都能承担的事实。

<!-- 隐藏分支触发：以下OPT均不显示按钮；仅当玩家明确表达对应意图时生效。其他表达进入澄清兜底，不自动选C。 -->
⟦OPT|A|set:submit_anonymous;witness_safety:2;evidence_integrity:1⟧
<!-- player_intent="征得证人同意后匿名提交证词"; choice_level=L2; branch_hidden=true; fallback=false; no automatic relationship consent -->
卢西亚：“我会把名字遮掉，先向证人解释提交范围。”
旁白：这项决定会被记住。后续人物按你实际说过的话行动，不把另一条路线的经历当成已经发生。
⟦OPT|B|set:verify_receipt;evidence_integrity:2;time_cost:1⟧
<!-- player_intent="继续调查签收人，不急于公开"; choice_level=L2; branch_hidden=true; fallback=false; no automatic relationship consent -->
玛丽亚：“谢谢你愿意等。我不想让我的家人因为一句话被找到。”
旁白：这项决定会被记住。后续人物按你实际说过的话行动，不把另一条路线的经历当成已经发生。
⟦OPT|C|set:consent_to_publish;witness_safety:1;trust_lucia:1⟧
<!-- player_intent="与证人商量公开范围，尊重其拒绝权"; choice_level=L2; branch_hidden=true; fallback=false; no automatic relationship consent -->
卢西亚：“公开多少，由证人决定。她说不，就不公开身份。”
旁白：这项决定会被记住。后续人物按你实际说过的话行动，不把另一条路线的经历当成已经发生。
<!-- HIDDEN_FALLBACK chapter=17: 玩家提出第四种合理方案时先判断世界可行性；含糊表达时由角色问“你是想先做哪一步？”；不执行任何OPT效果直到确认。 -->
⟦SET|nl_c17_chapter_closed⟧
旁白：事情还没全部结束。但今天的这一步，是你自己决定的。

# CHAPTER 18｜新页
⟦GOAL|让工作、家族责任与关系有各自的位置|Choose the next chapter of work, family and love⟧
⟦DONE|say|明确未来的工作地点与关系安排|明确下一步|把你想怎么做告诉在场的人。⟧
⟦DONE|flag|nl_c18_fact_seen|核实关键事实|先看清这件事有哪几份证据。⟧
<!-- CHAPTER_ENTRY chapter=18; preserve:route_stay,route_leave,route_return,trust_dante,knowledge,consent,unresolved_conflict; no forced romance or route overwrite. -->
⟦LORE|进入承接：若此前选择留在巴勒莫，场景由别墅日常进入；若选择离开，使用书信、预约或自行返回的明确动机进入；若选择未来再回来，必须先有玩家主动返回或同意远程沟通，不强制瞬移至别墅。⟧

# SCENE｜别墅 · 书房
⟦BG|bg_c18s01|别墅 · 书房，复用核心母版，人物位置随路线调整⟧
⟦TIME|09:00⟧
<!-- ENTRY_VARIANT stay:现场承接; leave:由工作或调查邀请自愿到场; return:经玩家主动确认后到场。若未到场，以电话/书信或本地场景承接，不能默认但丁在身边。 -->
三个月后的名单已经装订成册。你没有把它锁回原来的抽屉。
卢西亚把港口的最新审计结果放在桌上：“工人工资补发了。旧案还在查。”
但丁：“这份文件由你决定存哪里。我只想知道你还需要我做什么。”
你说起佛罗伦萨工作室收到的新委托：一座老教堂的壁画修复。
但丁：“你该去。不是因为我同意，是因为那本来就是你的工作。”
旁白：他把通往书房的钥匙放回桌上。你不用拿它证明自己能进来。
你开始整理自己的工作计划，而不是别人替你写好的生活。

# SCENE｜别墅 · 早餐厅
⟦BG|bg_c18s02|别墅 · 早餐厅，复用核心母版，人物位置随路线调整⟧
⟦TIME|11:30⟧
比安卡端来烤面包和一只装着栀子花的小玻璃瓶。
尼科：“车库那辆旧车修好了。开去佛罗伦萨没问题。要留在巴勒莫也行。”
你：“你们都在等我宣布什么吗？”
比安卡：“不。我们在等你吃早餐。面包凉了可不好吃。”
旁白：大家笑了。几个月前，你无法想象自己能在这张桌上安心吃完一顿饭。
卢西亚问你愿不愿意参与工人档案的后续整理。你可以答应，也可以只提供专业建议。
尼科把两份日程放在桌上：一份写着工作，一份写着你自己想去的地方。
⟦MG|nl_c18_timeline⟧
<!-- MG_SPEC {"id":"nl_c18_timeline","chapter":18,"title_zh":"责任分类","title_en":"Timeline Check","type":"比对","scene":"别墅 · 早餐厅","description":"找出已经解决与仍需跟进的事","options":"A:工资已补发、旧案仍调查;B:所有问题已经解决;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c18_timeline_win","on_win":"记录正确核对方法，后续对话承认已核查；不自动替玩家决定","on_lose":"人物指出仍有待核实的地方，剧情继续","on_skip":"不设置失败死路，剧情继续","template":"需新建模板","fact_boundary":"新增续篇正文中的已明确事实"} -->
⟦SET|nl_c18_fact_seen⟧
旁白：核对结束后，你把确定的事实写在左边，把还没证实的说法写在右边。
尼科：“没核对出来也没关系。至少现在知道该找哪一份原件。”

# SCENE｜海崖 · 日落
⟦BG|bg_c18s03|海崖 · 日落，复用核心母版，人物位置随路线调整⟧
⟦TIME|18:15⟧
海崖上有风，石桌上只放着一支笔和一张空白明信片。
但丁：“我以前以为，留下一个人，就是把门关好。”
他笑了笑：“后来发现，门开着，人还愿意回来，才算真的留下。”
你：“如果我不回来呢？”
但丁：“我会难过。但我不会让人追你。”
旁白：你可以谈承诺，也可以谈距离；可以希望一起生活，也可以先把未来留给自己。
他没有要求你马上回答，只把明信片推到你手边。
你在上面写下一个真正属于自己的地址。
⟦MG|nl_c18_evidence⟧
<!-- MG_SPEC {"id":"nl_c18_evidence","chapter":18,"title_zh":"未来计划","title_en":"Evidence Sort","type":"分类","scene":"海崖 · 日落","description":"区分自己的决定与他人的建议","options":"A:自己决定工作地点;B:让名单决定生活;C:跳过","correct":"A","duration_seconds":35,"win":"mg_nl_c18_evidence_win","on_win":"记录正确核对方法，后续对话承认已核查；不自动替玩家决定","on_lose":"人物指出仍有待核实的地方，剧情继续","on_skip":"不设置失败死路，剧情继续","template":"需新建模板","fact_boundary":"新增续篇正文中的已明确事实"} -->
旁白：你把记录放回文件夹。没得到答案的部分，仍然保留问号。

# SCENE｜别墅 · 门厅
⟦BG|bg_c18s04|别墅 · 门厅，复用核心母版，人物位置随路线调整⟧
⟦TIME|20:30⟧
行李箱立在门边。它可以是出发的行李，也可以只是刚从车上搬下来的工具箱。
但丁：“车在外面。留下来也有房间。你自己决定。”
你：“那名单呢？”
但丁：“还在。可从今天起，它不能替任何人决定要爱谁、走哪条路。”
旁白：门外的灯亮着，没人挡住出口。
你说出下一步的计划。有人愿意陪你，有人会留在这里把工作做完。
无论你今天去哪儿，你都不是任何一份契约里的附属条款。
旁白：这一页写的是你的名字。

<!-- 隐藏分支触发：以下OPT均不显示按钮；仅当玩家明确表达对应意图时生效。其他表达进入澄清兜底，不自动选C。 -->
⟦OPT|A|set:stay_with_work;ax_independence:2;trust_dante:2⟧
<!-- player_intent="留在巴勒莫但继续独立工作"; choice_level=L2; branch_hidden=true; fallback=false; no automatic relationship consent -->
但丁：“我会在，但你的工作不需要我的许可。”
旁白：这项决定会被记住。后续人物按你实际说过的话行动，不把另一条路线的经历当成已经发生。
⟦OPT|B|set:leave_for_work;ax_independence:3;trust_dante:1⟧
<!-- player_intent="前往佛罗伦萨开展修复委托"; choice_level=L2; branch_hidden=true; fallback=false; no automatic relationship consent -->
但丁：“那就去。想回来时，先告诉我你想吃什么。”
旁白：这项决定会被记住。后续人物按你实际说过的话行动，不把另一条路线的经历当成已经发生。
⟦OPT|C|set:return_on_own_terms;ax_independence:3;boundary_clear:2⟧
<!-- player_intent="先离开一段时间，保持开放的联系"; choice_level=L2; branch_hidden=true; fallback=false; no automatic relationship consent -->
但丁：“好。什么时候联系、联系多少次，由我们一起商量。”
旁白：这项决定会被记住。后续人物按你实际说过的话行动，不把另一条路线的经历当成已经发生。
<!-- HIDDEN_FALLBACK chapter=18: 玩家提出第四种合理方案时先判断世界可行性；含糊表达时由角色问“你是想先做哪一步？”；不执行任何OPT效果直到确认。 -->
⟦SET|nl_c18_chapter_closed⟧
旁白：事情还没全部结束。但今天的这一步，是你自己决定的。

---
# ⟦LORE⟧ 作者端｜运行规则与素材复用 v4

## 入口、前情提要与状态
你受邀来到巴勒莫的费拉罗别墅。名义上，这是一场停战宴；实际上，你父亲已经替你谈好了条件。

你是维维亚娜·孔蒂，24岁，做壁画修复工作。哥哥的死一直没有说清楚，你不打算在这里假装什么都没发生。

但丁·费拉罗掌管这栋别墅。他看起来冷得不近人情，却没有权利替你决定去留。尼科是他的表弟，比安卡负责照顾别墅。你的父亲塞尔吉奥也在场，但你不确定他隐瞒了多少事。

今晚你可以问、可以拒绝，也可以自己找证据。没人能替你决定要相信谁。

- 唯一玩家入口：「扮演 我自己」；所有OPT为隐藏分支，UI不显示A/B/C按钮。
- 主线原第1—14章保留，新增15—18章为可选的后续故事；已完成第14章的结局不被重置。
- 若玩家选择离开/独立，后续章不得默认其仍住在别墅；必须有实际到访、通话或书信的合理承接。
- 人物知情受亲历、被告知和合理推断约束；猜测不能直接转为objective_truth。
- 不得把玩家沉默当作同意亲密；重要亲密动作要有当下明确同意，拒绝后剧情继续。
- 玩家提出合理的第四种方案时，角色先确认可行性；不以C分支强行覆盖。

## 36个小游戏的运行合同
- 各场景中 `⟦MG|id⟧` 紧随 `<!-- MG_SPEC {...} -->` 作者端完整JSON定义；另附 `小游戏36项完整规格.json`，两者相同。
- 每个小游戏：中英文名称、类型、场景、题面、A/B/C选项、正确答案、建议35秒、win/lose/skip后果和胜利旗标。
- 所有输/跳过均不阻断主线；不得因未玩小游戏而永久锁死真相或免费结局。
- 原有14个g_*小游戏的题面、答案是根据原章节事件**新增设计**，不是从原稿已经存在的题库提取。
- 小游戏胜利旗标由MG运行成功时设置，不应仅因模型说“你赢了”就设为true。
- 原14章的第二个review小游戏改为逐章不同的证据核对，避免机械复制同一题面。
- 第15—18章每章2个小游戏，分布于第2、3场；原14章同样每章2个，分布于不同场景。
- 平台不支持玩法模板时标注“需新建模板”，不要冒充已实现。

## 隐藏分支运行合同
- 原有14章每章保留A/B/C效果，已将每条的player_intent改为**对应剧情的具体行为**。
- `隐藏分支54条与兜底.json` 收录54个A/B/C分支及每章独立兜底说明；C是有意义的剧情路线，**不是兜底**。
- 含糊回复先澄清，不自动写入旗标；不同人物根据其知情范围做出不同反应。
- 关系与同意状态分离：原有 `consent:10` 不应视作永久同意，只能解释为该次互动的明确授权；后续接触仍需重新确认。
- 跨章合流保留路线、证据、承诺、关系、未修复冲突和已获得的MG旗标。

## 94张独立美术资产与播放器槽位
- 24人物及差分 + 30核心背景母版 + 20独立高光 + 15核心道具 + 5封面 = 94张。
- 原108个BG引用ID全部不变；新增16个BG引用ID，合计124个背景槽位。
- 124个背景槽位均映射至原30个背景母版；新增剧情不要求新增独立背景。
- 原25道具槽位保留，非核心10张使用已有legacy文件，不得将不同物品错配。
- 映射详见 `背景124槽位_30母版映射.csv`；播放器不支持路径别名时，按映射复制同一母版为槽位文件名。
- `⟦CG|hl_XX⟧` 仍指向20张独立剧情高光，不用背景代替。

## 仍需真实平台确认
- `⟦SET⟧`、`⟦DONE⟧` 和 `MG_SPEC` 注释需要MIRU引擎映射；仅在MD中存在不代表已经运行。
- 第15—18章已由重复样板改为各自独立事件和对话，但**24小时有效游玩容量尚未达到可证明的程度**。必须继续增加有因果的新经历、分支回收与互动，按单条可达路线测算，不用无限聊天凑时长。
- 剧本与玩法合同为创作/接入交付，不代表经过MIRU端到端测试或已发布。
