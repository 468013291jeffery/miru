# 王冠的最后誓言
⟦CHAR|凯兰|m|26|m1|王储；修钟与誓约调查|26岁的王储，公开场合措辞严谨，私下更克制。喜欢修钟、苦茶和手抄笔记；重视责任，也必须学习接受独立判断与公共监督。⟧
⟦CHAR|罗温|m|27|m1|禁卫统领；程序与安全|27岁的禁卫统领，表达简洁，重程序与安全。休息时喜欢烘焙，工作中需要不断分辨忠诚与职责的对象。⟧
⟦CHAR|埃莉拉|f|30|f1|平民议会代表；证词与政策|30岁的平民议会代表，重具体证据与政策落地。愿意支持可问责的改革，也会直接提出反对意见。⟧
⟦CHAR|马雷克|m|51|m1|摄政顾问；宫廷议事|51岁的摄政顾问，措辞客套，擅长议事与政治迂回。担忧制度崩塌，也需要为自己的程序选择与隐瞒承担责任。⟧
⟦CHAR|礼官|m||m1|典礼礼官；现场礼制|典礼礼官；现场礼制⟧
⟦CHAR|档案管理员|m||m1|档案管理员；卷宗与交接|档案管理员；卷宗与交接⟧
⟦CHAR|西境长老|m||m1|西境长老；古誓见证|西境长老；古誓见证⟧
⟦CHAR|莱昂王子|m||m1|百年前的王子；只通过历史文书出现|百年前的王子；只通过历史文书出现⟧
# CHAPTER 1｜王冠之前
⟦ORIENT|bg⟧
⟦SET|cast_all⟧
⟦SET|native_v2,authored~c175_crown⟧
⟦GOAL|确认记录员的发言依据，并决定如何提交典礼上的誓文疑点|确认记录员的发言依据，并决定如何提交典礼上的誓文疑点⟧
⟦DONE|say|就已经发生的本章事件提出明确行动、边界或暂缓安排|表达本章判断|可以先澄清疑点，暂缓也是有效表达。⟧
⟦DONE|flag|c175_ch01_fact|完成本章事实交接|请先核对本章已经出现的信息。⟧
# SCENE｜典礼失序
⟦BG|BG_001|%E5%85%B8%E7%A4%BC%E5%A4%B1%E5%BA%8F⟧
⟦SET|c175_scene~SCN_01_01⟧
旁白：艾林多王国的加冕大典正在进行。整座大殿浸在烛火与彩绘玻璃滤下的微光之中。
旁白：按照千年来的礼制，顺位王储凯兰应当屈膝下跪，向王冠宣誓继位，誓词会经由王冠魔法刻印，绑定下一任君主的义务。 然而，凯兰站定原地，脊背挺直，没有屈膝。
旁白：细碎的窃窃私语如同涟漪迅速席卷整片贵族席位。他侧过身，目光越过满殿惊愕的贵族，直直落在侧台，你的位置。
凯兰：记录员，你方才在卷宗上发现的异字。在这里，说出你的看法。
旁白：身旁的宫廷首席礼官脸色骤然铁青，两名银甲禁卫上前一步，靴底敲击大理石地面发出沉闷声响，意图将你驱离侧台。你手边摊开两份誓约抄稿：一份是典礼当众宣读版本，一份是库房调取的归档旧稿。
⟦CG|CG_001|典礼失序⟧
⟦MG|g_crown_01_1|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在典礼失序，你准备怎样处理？
#### A｜以记录员身份当众指出两份誓文的差异，并接受凯兰的程序协助
⟦OPT|A|set:authored~c175_crown,intent~5Lul6K6w5b2V5ZGY6Lqr5Lu95b2T5LyX5oyH5Ye65Lik5Lu96KqT5paH55qE5beu5byC77yM5bm25o6l5Y-X5Yev5YWw55qE56iL5bqP5Y2P5Yqp,c175_pick~SCN_01_01~A⟧
#### B｜请凯兰暂缓介入，依职业权限独立申辩并提交比对依据
⟦OPT|B|set:authored~c175_crown,intent~6K-35Yev5YWw5pqC57yT5LuL5YWl77yM5L6d6IGM5Lia5p2D6ZmQ54us56uL55Sz6L6p5bm25o-Q5Lqk5q-U5a-55L6d5o2u,c175_pick~SCN_01_01~B⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_01_01⟧

# SCENE｜谁有权发言
⟦BG|BG_002|%E8%B0%81%E6%9C%89%E6%9D%83%E5%8F%91%E8%A8%80⟧
⟦SET|c175_scene~SCN_01_02⟧
礼官：记录员，你的职责仅仅是誊写、留存文书，大典之上，你没有质询誓约的权限！这是历代流传的典礼规制。
凯兰：权限来自誓约条文本身。让她把凭证讲完。
凯兰：剥夺记录员陈述文书疑点的权利，本身就违背誓约。
旁白：周遭贵族议论声更大，一部分贵族低声附和礼官，少数人抱持观望态度。现在，你可以出示你刚刚比对完成的誓文抄本，辨析法律文本上的用词差异。
旁白：无论你选择公开质询或是暂时缄默，今天大殿之上发生的一切已经被在场见证者看在眼里。宫廷侍从已经将今日变故记入大典临时记事簿。
⟦MG|g_crown_01_2|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在谁有权发言，你准备怎样处理？
#### A｜拿出抄本，逐条宣读誓约原文的用词差别，展示纸面刮擦留下的物理痕迹
⟦OPT|A|set:authored~c175_crown,intent~5ou_5Ye65oqE5pys77yM6YCQ5p2h5a6j6K-76KqT57qm5Y6f5paH55qE55So6K-N5beu5Yir77yM5bGV56S657q46Z2i5Yiu5pOm55WZ5LiL55qE54mp55CG55eV6L-5,c175_pick~SCN_01_02~A⟧
#### B｜质疑流程：要求调取上一版存档誓约进行现场比对，请求安排文书侍从取卷宗
⟦OPT|B|set:authored~c175_crown,intent~6LSo55aR5rWB56iL77ya6KaB5rGC6LCD5Y-W5LiK5LiA54mI5a2Y5qGj6KqT57qm6L-b6KGM546w5Zy65q-U5a-577yM6K-35rGC5a6J5o6S5paH5Lmm5L6N5LuO5Y-W5Y235a6X,c175_pick~SCN_01_02~B⟧
#### C｜保持沉默，不继续当众争辩，只将抄本收好，保留证据
⟦OPT|C|set:authored~c175_crown,intent~5L-d5oyB5rKJ6buY77yM5LiN57un57ut5b2T5LyX5LqJ6L6p77yM5Y-q5bCG5oqE5pys5pS25aW977yM5L-d55WZ6K-B5o2u,c175_pick~SCN_01_02~C⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_01_02⟧

# SCENE｜回廊流言
⟦BG|BG_003|%E5%9B%9E%E5%BB%8A%E6%B5%81%E8%A8%80⟧
⟦SET|c175_scene~SCN_01_03⟧
旁白：加冕仪式被迫暂时中止。典礼内部需要贵族议事商议接下来流程。
旁白：你走到回廊稍作喘息，凯兰独自追了出来。他褪去一部分仪式上的紧绷，但神情带着浓重疲惫。
旁白：几名路过的贵族侍从刻意放慢脚步，偷听你们的对话。
凯兰：我察觉到誓约有问题，但我并不知道全部真相。旧王冠魔法牵扯甚广，贸然掀动，有可能牵动四领地安定。
凯兰：我不能向你保证一切都会平安落幕。
# CHOICE｜在回廊流言，你准备怎样处理？
#### A｜私下追问凯兰，询问他怀疑的线索，追问他最早察觉到异常的时机
⟦OPT|A|set:authored~c175_crown,intent~56eB5LiL6L-96Zeu5Yev5YWw77yM6K-i6Zeu5LuW5oCA55aR55qE57q_57Si77yM6L-96Zeu5LuW5pyA5pep5a-f6KeJ5Yiw5byC5bi455qE5pe25py6,c175_pick~SCN_01_03~A⟧
#### B｜拒绝私下谈话，转身跟随侍从离开，去找禁卫统领罗温了解档案交接
⟦OPT|B|set:authored~c175_crown,intent~5ouS57ud56eB5LiL6LCI6K-d77yM6L2s6Lqr6Lef6ZqP5L6N5LuO56a75byA77yM5Y675om-56aB5Y2r57uf6aKG572X5rip5LqG6Kej5qGj5qGI5Lqk5o6l,c175_pick~SCN_01_03~B⟧
#### C｜只做职业层面的简短交流，交换文书编号信息，结束对话离开回廊
⟦OPT|C|set:authored~c175_crown,intent~5Y-q5YGa6IGM5Lia5bGC6Z2i55qE566A55-t5Lqk5rWB77yM5Lqk5o2i5paH5Lmm57yW5Y-35L-h5oGv77yM57uT5p2f5a-56K-d56a75byA5Zue5buK,c175_pick~SCN_01_03~C⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_01_03⟧
⟦SET|c175_ch01_fact⟧

# CHAPTER 2｜王冠之前
⟦GOAL|核对誓文涂改，说明与王储合作或保持独立的条件|核对誓文涂改，说明与王储合作或保持独立的条件⟧
⟦DONE|say|就已经发生的本章事件提出明确行动、边界或暂缓安排|表达本章判断|可以先澄清疑点，暂缓也是有效表达。⟧
⟦DONE|flag|c175_ch02_fact|完成本章事实交接|请先核对本章已经出现的信息。⟧
# SCENE｜第一道涂改
⟦BG|BG_004|%E7%AC%AC%E4%B8%80%E9%81%93%E6%B6%82%E6%94%B9⟧
⟦SET|c175_scene~SCN_02_01⟧
旁白：你回到抄录室，关上屋门隔绝外界回廊的流言。你重新摊开多份版本的誓约。
旁白：你逐行比对字迹，在一处条款末尾，发现一处刻意刮刀刮除涂改的痕迹。一个人名被人为抹掉，只余下浅浅纸面上凹陷刮痕。
旁白：你确认，被抹去的是一名前代誓约记录员的姓名。但是，这个人为什么会出现在继位王冠誓约之中，目前没有任何线索。
旁白：你把勘查的物理痕迹记录写入个人笔记存入
⟦MG|g_crown_02_1|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在第一道涂改，你准备怎样处理？
#### A｜仔细比对，标记涂改痕迹，记录下残留笔画，尝试复原被删去的名字片段
⟦OPT|A|set:authored~c175_crown,intent~5LuU57uG5q-U5a-577yM5qCH6K6w5raC5pS555eV6L-577yM6K6w5b2V5LiL5q6L55WZ56yU55S777yM5bCd6K-V5aSN5Y6f6KKr5Yig5Y6755qE5ZCN5a2X54mH5q61,c175_pick~SCN_02_01~A⟧
#### B｜暂时放下疑点，优先整理大典事件的官方记录，完成本职工作
⟦OPT|B|set:authored~c175_crown,intent~5pqC5pe25pS-5LiL55aR54K577yM5LyY5YWI5pW055CG5aSn5YW45LqL5Lu255qE5a6Y5pa56K6w5b2V77yM5a6M5oiQ5pys6IGM5bel5L2c,c175_pick~SCN_02_01~B⟧
#### C｜如果凯兰在场，可以向他展示这份涂改过的副本，交换观察结论
⟦OPT|C|set:authored~c175_crown,intent~5aaC5p6c5Yev5YWw5Zyo5Zy677yM5Y-v5Lul5ZCR5LuW5bGV56S66L-Z5Lu95raC5pS56L-H55qE5Ymv5pys77yM5Lqk5o2i6KeC5a-f57uT6K66,c175_pick~SCN_02_01~C⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_02_01⟧

# SCENE｜外来的压力
⟦BG|BG_005|%E5%A4%96%E6%9D%A5%E7%9A%84%E5%8E%8B%E5%8A%9B⟧
⟦SET|c175_scene~SCN_02_02⟧
旁白：夜色降临。宫廷各方已经注意到你的发现。
旁白：抄录室外传来敲门声，先后两拨访客。先是摄政顾问马雷克派遣的文书官前来，试图取回全部誓约副本；之后凯兰才抵达门口。
⟦MG|g_crown_02_2|可跳过的现场核对；不代替正式判断和亲密同意⟧
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_02_02⟧

# SCENE｜留在局内
⟦BG|BG_006|%E7%95%99%E5%9C%A8%E5%B1%80%E5%86%85⟧
⟦SET|c175_scene~SCN_02_03⟧
旁白：宫廷已经注意到你的发现，继续追查这件事，会承担未知的风险。凯兰来到记录室门口，向你抛出合作的邀请。
旁白：他清楚，卷入这件事，对你一个没有贵族庇护的记录员而言代价沉重。
# CHOICE｜在留在局内，你准备怎样处理？
#### A｜接受调查合作的邀请，保留誓约副本，明确申明你保有独立判断权利
⟦OPT|A|set:authored~c175_crown,intent~5o6l5Y-X6LCD5p-l5ZCI5L2c55qE6YKA6K-377yM5L-d55WZ6KqT57qm5Ymv5pys77yM5piO56Gu55Sz5piO5L2g5L-d5pyJ54us56uL5Yik5pat5p2D5Yip,c175_pick~SCN_02_03~A⟧
#### B｜不接受合作，但保留副本，选择独立开展调查，不依附王储权限
⟦OPT|B|set:authored~c175_crown,intent~5LiN5o6l5Y-X5ZCI5L2c77yM5L2G5L-d55WZ5Ymv5pys77yM6YCJ5oup54us56uL5byA5bGV6LCD5p-l77yM5LiN5L6d6ZmE546L5YKo5p2D6ZmQ,c175_pick~SCN_02_03~B⟧
#### C｜拒绝卷入这件事，将副本上交归档，不再深究整件疑案
⟦OPT|C|set:authored~c175_crown,intent~5ouS57ud5Y235YWl6L-Z5Lu25LqL77yM5bCG5Ymv5pys5LiK5Lqk5b2S5qGj77yM5LiN5YaN5rex56m25pW05Lu255aR5qGI,c175_pick~SCN_02_03~C⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_02_03⟧
⟦SET|c175_ch02_fact⟧

# CHAPTER 3｜被删掉的名字
⟦GOAL|确认缺失档案与证人能公开的范围|确认缺失档案与证人能公开的范围⟧
⟦DONE|say|就已经发生的本章事件提出明确行动、边界或暂缓安排|表达本章判断|可以先澄清疑点，暂缓也是有效表达。⟧
⟦DONE|flag|c175_ch03_fact|完成本章事实交接|请先核对本章已经出现的信息。⟧
# SCENE｜旧档案的空位
⟦BG|BG_007|%E6%97%A7%E6%A1%A3%E6%A1%88%E7%9A%84%E7%A9%BA%E4%BD%8D⟧
⟦SET|c175_scene~SCN_03_01⟧
旁白：你来到王室档案库，想要调取那位被抹除名字的前代记录员完整卷宗。按照索引编号寻找，对应的存放位置只剩下空位。
旁白：不是自然虫蛀破损，卷宗是被人为抽走。年老的档案管理员守在这里数十年，熟悉全部档案流转规则。
档案管理员：那份卷宗，数月前就被人调走了。调阅记录有登记，但是登记签名，被人用特殊药剂消去。
⟦MG|g_crown_03_1|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在旧档案的空位，你准备怎样处理？
#### A｜仔细查阅档案出入登记册，追查卷宗被何人取走，追问药剂消去签名是什么宫廷手段
⟦OPT|A|set:authored~c175_crown,intent~5LuU57uG5p-l6ZiF5qGj5qGI5Ye65YWl55m76K6w5YaM77yM6L-95p-l5Y235a6X6KKr5L2V5Lq65Y-W6LWw77yM6L-96Zeu6I2v5YmC5raI5Y67562-5ZCN5piv5LuA5LmI5a6r5bu35omL5q61,c175_pick~SCN_03_01~A⟧
#### B｜寻找同一时期配套附属抄本、备忘录，寻找旁证材料
⟦OPT|B|set:authored~c175_crown,intent~5a-75om-5ZCM5LiA5pe25pyf6YWN5aWX6ZmE5bGe5oqE5pys44CB5aSH5b-Y5b2V77yM5a-75om-5peB6K-B5p2Q5paZ,c175_pick~SCN_03_01~B⟧
#### C｜如果凯兰在场，可以请求他动用权限协助调取隐藏的调阅日志副本
⟦OPT|C|set:authored~c175_crown,intent~5aaC5p6c5Yev5YWw5Zyo5Zy677yM5Y-v5Lul6K-35rGC5LuW5Yqo55So5p2D6ZmQ5Y2P5Yqp6LCD5Y-W6ZqQ6JeP55qE6LCD6ZiF5pel5b-X5Ymv5pys,c175_pick~SCN_03_01~C⟧
#### D｜向档案管理员许诺保密，请他回忆当年这名记录员相关的零碎往事
⟦OPT|D|set:authored~c175_crown,intent~5ZCR5qGj5qGI566h55CG5ZGY6K646K-65L-d5a-G77yM6K-35LuW5Zue5b-G5b2T5bm06L-Z5ZCN6K6w5b2V5ZGY55u45YWz55qE6Zu256KO5b6A5LqL,c175_pick~SCN_03_01~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_03_01⟧

# SCENE｜王城街巷的岔路
⟦BG|BG_008|%E7%8E%8B%E5%9F%8E%E8%A1%97%E5%B7%B7%E7%9A%84%E5%B2%94%E8%B7%AF⟧
⟦SET|c175_scene~SCN_03_02⟧
旁白：王宫档案线索中断。工坊街分成三条岔路，不同地点可以接触到不一样的民间记忆。
旁白：民间世代流传的口述记忆，也许会保存官方档案刻意抹去的信息。但在市井打听宫廷旧事，很容易引来密探注意。
⟦MG|g_crown_03_2|可跳过的现场核对；不代替正式判断和亲密同意⟧
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_03_02⟧

# SCENE｜见证人的顾虑
⟦BG|BG_009|%E8%A7%81%E8%AF%81%E4%BA%BA%E7%9A%84%E9%A1%BE%E8%99%91⟧
⟦SET|c175_scene~SCN_03_03⟧
旁白：你找到了一名听过前代记录员故事的平民证人。他年轻时，曾经和那名记录员有过一面之交。
旁白：但公开站出来作证，密探会找上门，他的小店、家人都会遭受牵连。他并不愿意直接站到王宫面前。
# CHOICE｜在见证人的顾虑，你准备怎样处理？
#### A｜尽力说服对方公开出面作证，向他说明可以提供王宫层面安全保证
⟦OPT|A|set:authored~c175_crown,intent~5bC95Yqb6K-05pyN5a-55pa55YWs5byA5Ye66Z2i5L2c6K-B77yM5ZCR5LuW6K-05piO5Y-v5Lul5o-Q5L6b546L5a6r5bGC6Z2i5a6J5YWo5L-d6K-B,c175_pick~SCN_03_03~A⟧
#### B｜接受对方的顾虑，只做匿名笔录，绝不泄露证人身份，只引用证词内容
⟦OPT|B|set:authored~c175_crown,intent~5o6l5Y-X5a-55pa555qE6aG-6JmR77yM5Y-q5YGa5Yy_5ZCN56yU5b2V77yM57ud5LiN5rOE6Zyy6K-B5Lq66Lqr5Lu977yM5Y-q5byV55So6K-B6K-N5YaF5a65,c175_pick~SCN_03_03~B⟧
#### C｜尊重对方的选择，不再追问，放弃这条证词
⟦OPT|C|set:authored~c175_crown,intent~5bCK6YeN5a-55pa555qE6YCJ5oup77yM5LiN5YaN6L-96Zeu77yM5pS-5byD6L-Z5p2h6K-B6K-N,c175_pick~SCN_03_03~C⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_03_03⟧
⟦SET|c175_ch03_fact⟧

# CHAPTER 4｜被删掉的名字
⟦GOAL|区分原件、抄本与口述，确定证据保管和下一步调查|区分原件、抄本与口述，确定证据保管和下一步调查⟧
⟦DONE|say|就已经发生的本章事件提出明确行动、边界或暂缓安排|表达本章判断|可以先澄清疑点，暂缓也是有效表达。⟧
⟦DONE|flag|c175_ch04_fact|完成本章事实交接|请先核对本章已经出现的信息。⟧
# SCENE｜证据由谁保管
⟦BG|BG_010|%E8%AF%81%E6%8D%AE%E7%94%B1%E8%B0%81%E4%BF%9D%E7%AE%A1⟧
⟦SET|c175_scene~SCN_04_01⟧
旁白：此刻来到证据由谁保管。王宫记录室长桌；黄昏天光透过窄窗；烛火已经点燃；你手上握有拼凑得到的残缺证据抄本、民间口述笔录；凯兰可以到场，也可以不在场，取决于你上一章选择；桌面散落从民间带回的文书残片
⟦MG|g_crown_04_1|可跳过的现场核对；不代替正式判断和亲密同意⟧
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_04_01⟧

# SCENE｜档案碎片的拼图
⟦BG|BG_011|%E6%A1%A3%E6%A1%88%E7%A2%8E%E7%89%87%E7%9A%84%E6%8B%BC%E5%9B%BE⟧
⟦SET|c175_scene~SCN_04_02⟧
旁白：回到你的私人居所。这是不受宫廷各方监视的安全空间。
旁白：你铺开全部搜集来的线索碎片，尝试拼合真相。你已经可以复原出被删除的记录员姓名，但是关于王冠代价秘密转嫁的真相依旧被掩盖在白纸之后。
⟦MG|g_crown_04_2|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在档案碎片的拼图，你准备怎样处理？
#### A｜独自完整复盘全部线索，写完下一步调查方向清单
⟦OPT|A|set:authored~c175_crown,intent~54us6Ieq5a6M5pW05aSN55uY5YWo6YOo57q_57Si77yM5YaZ5a6M5LiL5LiA5q2l6LCD5p-l5pa55ZCR5riF5Y2V,c175_pick~SCN_04_02~A⟧
#### B｜发送消息邀约凯兰过来共同复盘线索，交换彼此掌握情报
⟦OPT|B|set:authored~c175_crown,intent~5Y-R6YCB5raI5oGv6YKA57qm5Yev5YWw6L-H5p2l5YWx5ZCM5aSN55uY57q_57Si77yM5Lqk5o2i5b285q2k5o6M5o-h5oOF5oql,c175_pick~SCN_04_02~B⟧
#### C｜身心疲惫，先休息，暂缓调查行动，搁置线索到翌日
⟦OPT|C|set:authored~c175_crown,intent~6Lqr5b-D55ay5oOr77yM5YWI5LyR5oGv77yM5pqC57yT6LCD5p-l6KGM5Yqo77yM5pCB572u57q_57Si5Yiw57-M5pel,c175_pick~SCN_04_02~C⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_04_02⟧

# SCENE｜深夜的警告
⟦BG|BG_012|%E6%B7%B1%E5%A4%9C%E7%9A%84%E8%AD%A6%E5%91%8A⟧
⟦SET|c175_scene~SCN_04_03⟧
旁白：夜深，就在你整理完线索之后。窗沿被轻轻叩响。
旁白：一名匿名的平民信使，受你白天接触过的工坊居民委托，送来一张匿名纸条。纸条上面简短警示：不要过度追查旧记录员的往事，会招来灾祸。
旁白：信使放下纸条就迅速消失在夜色，不留身份。
旁白：这是第一次直接来自暗处的无声警告，预示你的调查已经触动某些人的利益。
# CHOICE｜在深夜的警告，你准备怎样处理？
#### A｜仔细研读纸条，保存纸条物证，加入你的线索材料；
⟦OPT|A|set:authored~c175_crown,intent~5LuU57uG56CU6K-757q45p2h77yM5L-d5a2Y57q45p2h54mp6K-B77yM5Yqg5YWl5L2g55qE57q_57Si5p2Q5paZ77yb,c175_pick~SCN_04_03~A⟧
#### B｜认为只是普通恐吓，不予重视，丢弃纸条；
⟦OPT|B|set:authored~c175_crown,intent~6K6k5Li65Y-q5piv5pmu6YCa5oGQ5ZCT77yM5LiN5LqI6YeN6KeG77yM5Lii5byD57q45p2h77yb,c175_pick~SCN_04_03~B⟧
#### C｜立刻检查住处门窗，确认是否被人监视；
⟦OPT|C|set:authored~c175_crown,intent~56uL5Yi75qOA5p-l5L2P5aSE6Zeo56qX77yM56Gu6K6k5piv5ZCm6KKr5Lq655uR6KeG77yb,c175_pick~SCN_04_03~C⟧
#### D｜如果凯兰在此处，将匿名警告纸条展示给他，交换看法。
⟦OPT|D|set:authored~c175_crown,intent~5aaC5p6c5Yev5YWw5Zyo5q2k5aSE77yM5bCG5Yy_5ZCN6K2m5ZGK57q45p2h5bGV56S657uZ5LuW77yM5Lqk5o2i55yL5rOV44CC,c175_pick~SCN_04_03~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_04_03⟧
⟦SET|c175_ch04_fact⟧

# CHAPTER 5｜钟楼的秘密
⟦GOAL|核对钟楼旧图与机械误差的记录方式|核对钟楼旧图与机械误差的记录方式⟧
⟦DONE|say|就已经发生的本章事件提出明确行动、边界或暂缓安排|表达本章判断|可以先澄清疑点，暂缓也是有效表达。⟧
⟦DONE|flag|c175_ch05_fact|完成本章事实交接|请先核对本章已经出现的信息。⟧
# SCENE｜坏掉的时钟
⟦BG|BG_013|%E5%9D%8F%E6%8E%89%E7%9A%84%E6%97%B6%E9%92%9F⟧
⟦SET|c175_scene~SCN_05_01⟧
旁白：此刻来到坏掉的时钟。王宫高耸钟楼内部；巨大黄铜齿轮、连杆、钟表机械布满高大空间；阳光从钟楼狭长竖窗斜切而入，光柱中漂浮灰尘；木制工作台散落齿轮、铜螺丝、锉刀、润滑油罐；巨大沉重钟摆静止悬垂半空；角落坐着年迈守钟老人，整理维修工具；金属和木头混合气味
凯兰：这座钟记录王城每一日的时辰。可很多时候，时间本身，并不公平。
凯兰：它记录发生过的事，却无法抹除那些被刻意抹去的人和伤痛。
⟦MG|g_crown_05_1|可跳过的现场核对；不代替正式判断和亲密同意⟧
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_05_01⟧

# SCENE｜墙里旧图
⟦BG|BG_014|%E5%A2%99%E9%87%8C%E6%97%A7%E5%9B%BE⟧
⟦SET|c175_scene~SCN_05_02⟧
旁白：清理齿轮、检修机械的过程之中，你们注意到墙面松动石砖。撬开之后，一卷被遗忘封存数十年的王宫旧地图静静躺在夹层空洞。
旁白：图纸详细标记出早年王室密档在王宫内完整转运路径，其中明确写有：档案会经由钟楼夹层中转。
⟦MG|g_crown_05_2|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在墙里旧图，你准备怎样处理？
#### A｜仔细研读地图，标记档案流转节点，完整抄写关键路线
⟦OPT|A|set:authored~c175_crown,intent~5LuU57uG56CU6K-75Zyw5Zu-77yM5qCH6K6w5qGj5qGI5rWB6L2s6IqC54K577yM5a6M5pW05oqE5YaZ5YWz6ZSu6Lev57q_,c175_pick~SCN_05_02~A⟧
#### B｜和凯兰一起比对地图与你手上卷宗线索，互相提出疑问
⟦OPT|B|set:authored~c175_crown,intent~5ZKM5Yev5YWw5LiA6LW35q-U5a-55Zyw5Zu-5LiO5L2g5omL5LiK5Y235a6X57q_57Si77yM5LqS55u45o-Q5Ye655aR6Zeu,c175_pick~SCN_05_02~B⟧
#### C｜记录图纸信息，收好原件，留待之后回到住处深度研究
⟦OPT|C|set:authored~c175_crown,intent~6K6w5b2V5Zu-57q45L-h5oGv77yM5pS25aW95Y6f5Lu277yM55WZ5b6F5LmL5ZCO5Zue5Yiw5L2P5aSE5rex5bqm56CU56m2,c175_pick~SCN_05_02~C⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_05_02⟧

# SCENE｜钟摆与责任
⟦BG|BG_015|%E9%92%9F%E6%91%86%E4%B8%8E%E8%B4%A3%E4%BB%BB⟧
⟦SET|c175_scene~SCN_05_03⟧
旁白：钟楼内部维修工作暂时告一段落。夕阳落下转为暮色，你们来到露天阳台。
旁白：站在王城最高处之一，凯兰难得卸下王室的层层伪装。他内心埋藏对决策失误的深重恐惧，作为未来君主，他每一个选择，都牵动成千上万人命运。
⟦CG|CG_002|钟摆与责任⟧
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_05_03⟧
⟦SET|c175_ch05_fact⟧

# CHAPTER 6｜钟楼的秘密
⟦GOAL|处置检修失误，交接责任并明确后续联络边界|处置检修失误，交接责任并明确后续联络边界⟧
⟦DONE|say|就已经发生的本章事件提出明确行动、边界或暂缓安排|表达本章判断|可以先澄清疑点，暂缓也是有效表达。⟧
⟦DONE|flag|c175_ch06_fact|完成本章事实交接|请先核对本章已经出现的信息。⟧
# SCENE｜一次小小失误
⟦BG|BG_016|%E4%B8%80%E6%AC%A1%E5%B0%8F%E5%B0%8F%E5%A4%B1%E8%AF%AF⟧
⟦SET|c175_scene~SCN_06_01⟧
旁白：组装修复零件时出现一处小小的人为失误。钟表连杆部件卡滞。
旁白：此刻，凯兰性格中L2 CAELAN_BEH_001「风险决策代行倾向」显现：他下意识想要直接把故障全部处理妥当，跳过你的判断，直接把问题解决。
⟦MG|g_crown_06_1|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在一次小小失误，你准备怎样处理？
#### A｜默许，允许凯兰全权处理本次故障，自己在一旁观察学习
⟦OPT|A|set:authored~c175_crown,intent~6buY6K6477yM5YWB6K645Yev5YWw5YWo5p2D5aSE55CG5pys5qyh5pWF6Zqc77yM6Ieq5bex5Zyo5LiA5peB6KeC5a-f5a2m5Lmg,c175_pick~SCN_06_01~A⟧
#### B｜坚持由自己参与调整步骤，明确要求对方听取你的判断，共同解决故障
⟦OPT|B|set:authored~c175_crown,intent~5Z2a5oyB55Sx6Ieq5bex5Y-C5LiO6LCD5pW05q2l6aqk77yM5piO56Gu6KaB5rGC5a-55pa55ZCs5Y-W5L2g55qE5Yik5pat77yM5YWx5ZCM6Kej5Yaz5pWF6Zqc,c175_pick~SCN_06_01~B⟧
#### C｜直接暂停全部维修工作，就刚刚这件小事，讨论处事方式与边界问题
⟦OPT|C|set:authored~c175_crown,intent~55u05o6l5pqC5YGc5YWo6YOo57u05L-u5bel5L2c77yM5bCx5Yia5Yia6L-Z5Lu25bCP5LqL77yM6K6o6K665aSE5LqL5pa55byP5LiO6L6555WM6Zeu6aKY,c175_pick~SCN_06_01~C⟧
#### D｜呼叫守钟老人前来，交由专业老者处理机械故障
⟦OPT|D|set:authored~c175_crown,intent~5ZG85Y-r5a6I6ZKf6ICB5Lq65YmN5p2l77yM5Lqk55Sx5LiT5Lia6ICB6ICF5aSE55CG5py65qKw5pWF6Zqc,c175_pick~SCN_06_01~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_06_01⟧

# SCENE｜夜色之下的思考
⟦BG|BG_017|%E5%A4%9C%E8%89%B2%E4%B9%8B%E4%B8%8B%E7%9A%84%E6%80%9D%E8%80%83⟧
⟦SET|c175_scene~SCN_06_02⟧
旁白：钟楼的窗边放着未合上的笔记。窗外王城灯火稀疏，刚才的机械检修和誓约争论还没有得出统一结论。
⟦MG|g_crown_06_2|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在夜色之下的思考，你准备怎样处理？
#### A｜停留较长片刻，和凯兰一同眺望王城夜景，交换对当下调查局势的看法
⟦OPT|A|set:authored~c175_crown,intent~5YGc55WZ6L6D6ZW_54mH5Yi777yM5ZKM5Yev5YWw5LiA5ZCM55y65pyb546L5Z-O5aSc5pmv77yM5Lqk5o2i5a-55b2T5LiL6LCD5p-l5bGA5Yq_55qE55yL5rOV,c175_pick~SCN_06_02~A⟧
#### B｜简短道别，立刻离开钟楼返回王宫记录室继续推进调查
⟦OPT|B|set:authored~c175_crown,intent~566A55-t6YGT5Yir77yM56uL5Yi756a75byA6ZKf5qW86L-U5Zue546L5a6r6K6w5b2V5a6k57un57ut5o6o6L-b6LCD5p-l,c175_pick~SCN_06_02~B⟧
#### C｜说完你的想法，独自离开钟楼，把凯兰留在阳台，自己先行返回
⟦OPT|C|set:authored~c175_crown,intent~6K-05a6M5L2g55qE5oOz5rOV77yM54us6Ieq56a75byA6ZKf5qW877yM5oqK5Yev5YWw55WZ5Zyo6Ziz5Y-w77yM6Ieq5bex5YWI6KGM6L-U5Zue,c175_pick~SCN_06_02~C⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_06_02⟧

# SCENE｜离开钟楼之后
⟦BG|BG_018|%E7%A6%BB%E5%BC%80%E9%92%9F%E6%A5%BC%E4%B9%8B%E5%90%8E⟧
⟦SET|c175_scene~SCN_06_03⟧
旁白：你们沿着盘旋石阶一步步离开高耸钟楼。今夜共同劳动、地图线索、阳台的交谈已经成为真实共同记忆。
旁白：这份记忆不以恋爱作为前提，即便你们仅仅保持工作伙伴，记忆依旧生效。走到钟楼底层出口，你们即将分开，各自回到住处。
# CHOICE｜在离开钟楼之后，你准备怎样处理？
#### A｜和凯兰约定下一次会面的时间地点（工作性质邀约，非约会
⟦OPT|A|set:authored~c175_crown,intent~5ZKM5Yev5YWw57qm5a6a5LiL5LiA5qyh5Lya6Z2i55qE5pe26Ze05Zyw54K577yI5bel5L2c5oCn6LSo6YKA57qm77yM6Z2e57qm5Lya,c175_pick~SCN_06_03~A⟧
#### B｜不做任何约定，礼貌道别，之后依靠王宫公务流程再接触
⟦OPT|B|set:authored~c175_crown,intent~5LiN5YGa5Lu75L2V57qm5a6a77yM56S86LKM6YGT5Yir77yM5LmL5ZCO5L6d6Z2g546L5a6r5YWs5Yqh5rWB56iL5YaN5o6l6Kem,c175_pick~SCN_06_03~B⟧
#### C｜临别时，把你记录的部分调查笔记，选择性交付给他一部分
⟦OPT|C|set:authored~c175_crown,intent~5Li05Yir5pe277yM5oqK5L2g6K6w5b2V55qE6YOo5YiG6LCD5p-l56yU6K6w77yM6YCJ5oup5oCn5Lqk5LuY57uZ5LuW5LiA6YOo5YiG,c175_pick~SCN_06_03~C⟧
#### D｜提醒凯兰，你会坚持保留独立调查判断，不会盲从他的想法
⟦OPT|D|set:authored~c175_crown,intent~5o-Q6YaS5Yev5YWw77yM5L2g5Lya5Z2a5oyB5L-d55WZ54us56uL6LCD5p-l5Yik5pat77yM5LiN5Lya55uy5LuO5LuW55qE5oOz5rOV,c175_pick~SCN_06_03~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_06_03⟧
⟦SET|c175_ch06_fact⟧

# CHAPTER 7｜第一份誓言
⟦GOAL|核对听证资格，提出可向各方说明的调查立场|核对听证资格，提出可向各方说明的调查立场⟧
⟦DONE|say|就已经发生的本章事件提出明确行动、边界或暂缓安排|表达本章判断|可以先澄清疑点，暂缓也是有效表达。⟧
⟦DONE|flag|c175_ch07_fact|完成本章事实交接|请先核对本章已经出现的信息。⟧
# SCENE｜需要签字的人
⟦BG|BG_019|%E9%9C%80%E8%A6%81%E7%AD%BE%E5%AD%97%E7%9A%84%E4%BA%BA⟧
⟦SET|c175_scene~SCN_07_01⟧
旁白：一份王室调查委任文书摆在你的面前。这份法律文件，会直接定义你接下来调查整件疑案的身份、权限、义务，以及你将要承担的风险代价。
旁白：所有P0关键风险、限制、权力，全部写在文书条文，选择之前你有权逐条阅读。不看条文直接签字，你将背负你未曾预见的责任。
⟦MG|g_crown_07_1|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在需要签字的人，你准备怎样处理？
#### A｜逐字完整阅读全部委任条款，标记可疑条目，整理修改诉求
⟦OPT|A|set:authored~c175_crown,intent~6YCQ5a2X5a6M5pW06ZiF6K-75YWo6YOo5aeU5Lu75p2h5qy-77yM5qCH6K6w5Y-v55aR5p2h55uu77yM5pW055CG5L-u5pS56K-J5rGC,c175_pick~SCN_07_01~A⟧
#### B｜快速浏览，优先关注你能够获得的调查权限，忽略义务部分
⟦OPT|B|set:authored~c175_crown,intent~5b-r6YCf5rWP6KeI77yM5LyY5YWI5YWz5rOo5L2g6IO95aSf6I635b6X55qE6LCD5p-l5p2D6ZmQ77yM5b-955Wl5LmJ5Yqh6YOo5YiG,c175_pick~SCN_07_01~B⟧
#### C｜直接提出修改部分条款，不看完全文就和在场官员讨论修订诉求
⟦OPT|C|set:authored~c175_crown,intent~55u05o6l5o-Q5Ye65L-u5pS56YOo5YiG5p2h5qy-77yM5LiN55yL5a6M5YWo5paH5bCx5ZKM5Zyo5Zy65a6Y5ZGY6K6o6K665L-u6K6i6K-J5rGC,c175_pick~SCN_07_01~C⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_07_01⟧

# SCENE｜听证会前的多方接触
⟦BG|BG_020|%E5%90%AC%E8%AF%81%E4%BC%9A%E5%89%8D%E7%9A%84%E5%A4%9A%E6%96%B9%E6%8E%A5%E8%A7%A6⟧
⟦SET|c175_scene~SCN_07_02⟧
旁白：正式临时听证开启之前，你拥有一段缓冲时间。你可以分头会见各方关键人物，交换情报，提前了解他们各自立场，为听证做准备。
旁白：会见顺序会改变后续听证场上的舆论走向。
旁白：完成会见之后，进入听证厅堂
⟦MG|g_crown_07_2|可跳过的现场核对；不代替正式判断和亲密同意⟧
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_07_02⟧

# SCENE｜议会的疑问
⟦BG|BG_021|%E8%AE%AE%E4%BC%9A%E7%9A%84%E7%96%91%E9%97%AE⟧
⟦SET|c175_scene~SCN_07_03⟧
旁白：临时听证正式开启。平民议会代表埃莉拉向你抛出尖锐质询。
旁白：她不会因为王储的看重就无条件信任你。她需要实实在在证据，她关心的是：你的立场究竟代表王室，还是代表普通人遭受的苦难。
埃莉拉：你手握调查权限，这份权力来自王室。那你要如何证明，你不会只为王室的利益说话？
埃莉拉：当王室利益和平民苦难冲突的时候，谁为普通人的苦难负责？
# CHOICE｜在议会的疑问，你准备怎样处理？
#### A｜向埃莉拉完整展示你搜集全部证据与民间证词笔记，主动承诺接受平民议会外部监督
⟦OPT|A|set:authored~c175_crown,intent~5ZCR5Z-D6I6J5ouJ5a6M5pW05bGV56S65L2g5pCc6ZuG5YWo6YOo6K-B5o2u5LiO5rCR6Ze06K-B6K-N56yU6K6w77yM5Li75Yqo5om_6K-65o6l5Y-X5bmz5rCR6K6u5Lya5aSW6YOo55uR552j,c175_pick~SCN_07_03~A⟧
#### B｜回避尖锐立场问题，把讨论焦点收缩到誓约文本疑点本身，不谈立场
⟦OPT|B|set:authored~c175_crown,intent~5Zue6YG_5bCW6ZSQ56uL5Zy66Zeu6aKY77yM5oqK6K6o6K6654Sm54K55pS257yp5Yiw6KqT57qm5paH5pys55aR54K55pys6Lqr77yM5LiN6LCI56uL5Zy6,c175_pick~SCN_07_03~B⟧
#### C｜坦诚证据尚有缺口，提出需要更多时间搜集补充证据，暂缓回答这份质询
⟦OPT|C|set:authored~c175_crown,intent~5Z2m6K-a6K-B5o2u5bCa5pyJ57y65Y-j77yM5o-Q5Ye66ZyA6KaB5pu05aSa5pe26Ze05pCc6ZuG6KGl5YWF6K-B5o2u77yM5pqC57yT5Zue562U6L-Z5Lu96LSo6K-i,c175_pick~SCN_07_03~C⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_07_03⟧
⟦SET|c175_ch07_fact⟧

# CHAPTER 8｜第一份誓言
⟦GOAL|确认合作身份、查阅权限与不能让渡的边界|确认合作身份、查阅权限与不能让渡的边界⟧
⟦DONE|say|就已经发生的本章事件提出明确行动、边界或暂缓安排|表达本章判断|可以先澄清疑点，暂缓也是有效表达。⟧
⟦DONE|flag|c175_ch08_fact|完成本章事实交接|请先核对本章已经出现的信息。⟧
# SCENE｜凯兰伸出的手
⟦BG|BG_022|%E5%87%AF%E5%85%B0%E4%BC%B8%E5%87%BA%E7%9A%84%E6%89%8B⟧
⟦SET|c175_scene~SCN_08_01⟧
旁白：听证中场短暂休会。凯兰单独和你谈话。
旁白：系统读取
⟦CG|CG_003|凯兰伸出的手⟧
⟦MG|g_crown_08_1|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在凯兰伸出的手，你准备怎样处理？
#### A｜清晰提出你的明确边界条件，完整讲出底线，之后再考虑接受合作
⟦OPT|A|set:authored~c175_crown,intent~5riF5pmw5o-Q5Ye65L2g55qE5piO56Gu6L6555WM5p2h5Lu277yM5a6M5pW06K6y5Ye65bqV57q_77yM5LmL5ZCO5YaN6ICD6JmR5o6l5Y-X5ZCI5L2c,c175_pick~SCN_08_01~A⟧
#### B｜直接拒绝依附王储体系，坚持保持完全独立，不接受王室委任
⟦OPT|B|set:authored~c175_crown,intent~55u05o6l5ouS57ud5L6d6ZmE546L5YKo5L2T57O777yM5Z2a5oyB5L-d5oyB5a6M5YWo54us56uL77yM5LiN5o6l5Y-X546L5a6k5aeU5Lu7,c175_pick~SCN_08_01~B⟧
#### C｜暂时不给出答复，表示你需要权衡，继续观望各方局势
⟦OPT|C|set:authored~c175_crown,intent~5pqC5pe25LiN57uZ5Ye6562U5aSN77yM6KGo56S65L2g6ZyA6KaB5p2D6KGh77yM57un57ut6KeC5pyb5ZCE5pa55bGA5Yq_,c175_pick~SCN_08_01~C⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_08_01⟧

# SCENE｜第一份誓约
⟦BG|BG_023|%E7%AC%AC%E4%B8%80%E4%BB%BD%E8%AA%93%E7%BA%A6⟧
⟦SET|c175_scene~SCN_08_02⟧
旁白：回到听证大厅，来到三条重大分支选择
⟦MG|g_crown_08_2|可跳过的现场核对；不代替正式判断和亲密同意⟧
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_08_02⟧

# SCENE｜签字以后
⟦BG|BG_024|%E7%AD%BE%E5%AD%97%E4%BB%A5%E5%90%8E⟧
⟦SET|c175_scene~SCN_08_03⟧
旁白：听证落下帷幕。你已经确定自己在这场风波之中所处位置。
旁白：旧契约的冰山才刚刚露出一角，四领地之间积压已久经济、权力矛盾，正在等待爆发。
# CHOICE｜在签字以后，你准备怎样处理？
#### A｜去找禁卫统领罗温同步你的最新决定，争取安保层面的协助
⟦OPT|A|set:authored~c175_crown,intent~5Y675om-56aB5Y2r57uf6aKG572X5rip5ZCM5q2l5L2g55qE5pyA5paw5Yaz5a6a77yM5LqJ5Y-W5a6J5L-d5bGC6Z2i55qE5Y2P5Yqp,c175_pick~SCN_08_03~A⟧
#### B｜和埃莉拉交换信息，对齐民间立场，建立民间证据传递渠道
⟦OPT|B|set:authored~c175_crown,intent~5ZKM5Z-D6I6J5ouJ5Lqk5o2i5L-h5oGv77yM5a-56b2Q5rCR6Ze056uL5Zy677yM5bu656uL5rCR6Ze06K-B5o2u5Lyg6YCS5rig6YGT,c175_pick~SCN_08_03~B⟧
#### C｜和凯兰简短复盘整场听证，定下下一阶段短期调查目标
⟦OPT|C|set:authored~c175_crown,intent~5ZKM5Yev5YWw566A55-t5aSN55uY5pW05Zy65ZCs6K-B77yM5a6a5LiL5LiL5LiA6Zi25q6155-t5pyf6LCD5p-l55uu5qCH,c175_pick~SCN_08_03~C⟧
#### D｜谁都不见，独自离开王宫，回到住处梳理全部线索与未来计划
⟦OPT|D|set:authored~c175_crown,intent~6LCB6YO95LiN6KeB77yM54us6Ieq56a75byA546L5a6r77yM5Zue5Yiw5L2P5aSE5qKz55CG5YWo6YOo57q_57Si5LiO5pyq5p2l6K6h5YiS,c175_pick~SCN_08_03~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_08_03⟧
⟦SET|c175_ch08_fact⟧

# CHAPTER 9｜领地来信
⟦GOAL|比较领地来信，核实可由商队证词支持的事实|比较领地来信，核实可由商队证词支持的事实⟧
⟦DONE|say|就已经发生的本章事件提出明确行动、边界或暂缓安排|表达本章判断|可以先澄清疑点，暂缓也是有效表达。⟧
⟦DONE|flag|c175_ch09_fact|完成本章事实交接|请先核对本章已经出现的信息。⟧
# SCENE｜来自边境的封函
⟦BG|BG_025|%E6%9D%A5%E8%87%AA%E8%BE%B9%E5%A2%83%E7%9A%84%E5%B0%81%E5%87%BD⟧
⟦SET|c175_scene~SCN_09_01⟧
旁白：你抵达收发室时，两名领地信使正在低声争执。一人坚持所有内容必须经由摄政府审核；另一人认为地方疾苦不能被摘要删减、隐瞒。
⟦MG|g_crown_09_1|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在来自边境的封函，你准备怎样处理？
#### A｜主动提出帮忙核验信函，承诺妥善保管，不直接转交摄政府
⟦OPT|A|set:authored~c175_crown,intent~5Li75Yqo5o-Q5Ye65biu5b-Z5qC46aqM5L-h5Ye977yM5om_6K-65aal5ZaE5L-d566h77yM5LiN55u05o6l6L2s5Lqk5pGE5pS_5bqc,c175_pick~SCN_09_01~A⟧
#### B｜提醒信使遵守王宫递送制度，劝他们将全部信函交由摄政幕僚处理
⟦OPT|B|set:authored~c175_crown,intent~5o-Q6YaS5L-h5L2_6YG15a6I546L5a6r6YCS6YCB5Yi25bqm77yM5Yqd5LuW5Lus5bCG5YWo6YOo5L-h5Ye95Lqk55Sx5pGE5pS_5bmV5YOa5aSE55CG,c175_pick~SCN_09_01~B⟧
#### C｜单独拉住愿意冒险的北境信使，私下询问私函里面记录了什么
⟦OPT|C|set:authored~c175_crown,intent~5Y2V54us5ouJ5L2P5oS_5oSP5YaS6Zmp55qE5YyX5aKD5L-h5L2_77yM56eB5LiL6K-i6Zeu56eB5Ye96YeM6Z2i6K6w5b2V5LqG5LuA5LmI,c175_pick~SCN_09_01~C⟧
#### D｜先寻找凯兰，把领地信函异动这件事同步给他，再做决定
⟦OPT|D|set:authored~c175_crown,intent~5YWI5a-75om-5Yev5YWw77yM5oqK6aKG5Zyw5L-h5Ye95byC5Yqo6L-Z5Lu25LqL5ZCM5q2l57uZ5LuW77yM5YaN5YGa5Yaz5a6a,c175_pick~SCN_09_01~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_09_01⟧

# SCENE｜两套文本
⟦BG|BG_026|%E4%B8%A4%E5%A5%97%E6%96%87%E6%9C%AC⟧
⟦SET|c175_scene~SCN_09_02⟧
旁白：如果你成功取得信使信任，他将北境的两份文稿一并交给你。一眼就能看出巨大差别。
旁白：官方版本只写矿场产出稳定、赋税按期上缴；原始底稿密密麻麻记录着矿场频繁的伤病、停工，还有一条反复出现的短句：每一次王冠誓约启动，矿场里就有人莫名染病、失去力气。
旁白：这份底稿是第一个直接把王冠魔法的异常代价和领地普通人绑定在一起的证据。不同处理方式，会改变埃莉拉、马雷克后续对你的态度
⟦MG|g_crown_09_2|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在两套文本，你准备怎样处理？
#### A｜完整整理差异清单，保留底稿作为物证，做好封存标记
⟦OPT|A|set:authored~c175_crown,intent~5a6M5pW05pW055CG5beu5byC5riF5Y2V77yM5L-d55WZ5bqV56i_5L2c5Li654mp6K-B77yM5YGa5aW95bCB5a2Y5qCH6K6w,c175_pick~SCN_09_02~A⟧
#### B｜只抄写摘要，原件交还信使，避免自己持有敏感材料引火烧身
⟦OPT|B|set:authored~c175_crown,intent~5Y-q5oqE5YaZ5pGY6KaB77yM5Y6f5Lu25Lqk6L-Y5L-h5L2_77yM6YG_5YWN6Ieq5bex5oyB5pyJ5pWP5oSf5p2Q5paZ5byV54Gr54On6Lqr,c175_pick~SCN_09_02~B⟧
#### C｜联系埃莉拉，请平民议会安排专人抄录底稿、保护地方证人
⟦OPT|C|set:authored~c175_crown,intent~6IGU57O75Z-D6I6J5ouJ77yM6K-35bmz5rCR6K6u5Lya5a6J5o6S5LiT5Lq65oqE5b2V5bqV56i_44CB5L-d5oqk5Zyw5pa56K-B5Lq6,c175_pick~SCN_09_02~C⟧
#### D｜直接把两份文稿交给凯兰，交由他判断如何处理
⟦OPT|D|set:authored~c175_crown,intent~55u05o6l5oqK5Lik5Lu95paH56i_5Lqk57uZ5Yev5YWw77yM5Lqk55Sx5LuW5Yik5pat5aaC5L2V5aSE55CG,c175_pick~SCN_09_02~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_09_02⟧

# SCENE｜河湾的商队证词
⟦BG|BG_027|%E6%B2%B3%E6%B9%BE%E7%9A%84%E5%95%86%E9%98%9F%E8%AF%81%E8%AF%8D⟧
⟦SET|c175_scene~SCN_09_03⟧
旁白：河湾领地没有提交书面底稿，但这支常年往返王城与河湾渡口的商队管事，亲眼见过多年前一次誓约生效之后的怪事：渡口负责登记誓约副本的地方文书，一夜之间衰弱卧床，之后档案上他的名字慢慢消失。他不敢写进公函，只愿意口头讲述。
旁白：眼线就在不远处，长时间私下交谈风险很高，你需要斟酌提问顺序，同时留意周遭。
# CHOICE｜在河湾的商队证词，你准备怎样处理？
#### A｜快速、有条理地记录口述证词，做完笔录之后请管事按指印确认
⟦OPT|A|set:authored~c175_crown,intent~5b-r6YCf44CB5pyJ5p2h55CG5Zyw6K6w5b2V5Y-j6L-w6K-B6K-N77yM5YGa5a6M56yU5b2V5LmL5ZCO6K-3566h5LqL5oyJ5oyH5Y2w56Gu6K6k,c175_pick~SCN_09_03~A⟧
#### B｜提醒管事风险，不做书面记录，只把信息记在自己私人笔记中
⟦OPT|B|set:authored~c175_crown,intent~5o-Q6YaS566h5LqL6aOO6Zmp77yM5LiN5YGa5Lmm6Z2i6K6w5b2V77yM5Y-q5oqK5L-h5oGv6K6w5Zyo6Ieq5bex56eB5Lq656yU6K6w5Lit,c175_pick~SCN_09_03~B⟧
#### C｜询问管事是否愿意后续在听证会上匿名作证，和埃莉拉的证人保护渠道对接
⟦OPT|C|set:authored~c175_crown,intent~6K-i6Zeu566h5LqL5piv5ZCm5oS_5oSP5ZCO57ut5Zyo5ZCs6K-B5Lya5LiK5Yy_5ZCN5L2c6K-B77yM5ZKM5Z-D6I6J5ouJ55qE6K-B5Lq65L-d5oqk5rig6YGT5a-55o6l,c175_pick~SCN_09_03~C⟧
#### D｜话题浅尝辄止，避免引起摄政眼线注意，结束谈话
⟦OPT|D|set:authored~c175_crown,intent~6K-d6aKY5rWF5bCd6L6E5q2i77yM6YG_5YWN5byV6LW35pGE5pS_55y857q_5rOo5oSP77yM57uT5p2f6LCI6K-d,c175_pick~SCN_09_03~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_09_03⟧
⟦SET|c175_ch09_fact⟧

# CHAPTER 10｜领地来信
⟦GOAL|梳理四方诉求，决定是否接受西境的会面邀请|梳理四方诉求，决定是否接受西境的会面邀请⟧
⟦DONE|say|就已经发生的本章事件提出明确行动、边界或暂缓安排|表达本章判断|可以先澄清疑点，暂缓也是有效表达。⟧
⟦DONE|flag|c175_ch10_fact|完成本章事实交接|请先核对本章已经出现的信息。⟧
# SCENE｜摄政的解释
⟦BG|BG_028|%E6%91%84%E6%94%BF%E7%9A%84%E8%A7%A3%E9%87%8A⟧
⟦SET|c175_scene~SCN_10_01⟧
旁白：马雷克很快得知你接触领地信使、拿到原始底稿这件事。他主动邀约你过来谈话，提前准备好了一套逻辑自洽的说辞：领地动荡、粮荒、矿难、疫病都是地方治理本身的问题，和王冠誓约无关；信使是受到地方野心人士挑唆，刻意夸大灾情，想要向王室索要更多免税优待。
马雷克：记录员，你正在把地方治理的弊病，强行安到王冠誓约头上。一旦四领地相信魔法是灾祸源头，盟约松动，边境纷争立刻会死灰复燃。
马雷克：我们承担不起秩序崩塌的代价。
旁白：无论你选择对峙或是迂回打探，马雷克都会提高对你的警惕；他不会直接动用强制手段，但会收紧你调取王宫旧档案的权限（
⟦MG|g_crown_10_1|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在摄政的解释，你准备怎样处理？
#### A｜出示两份文稿的差异清单，质问他为什么允许幕僚篡改领地上报原文
⟦OPT|A|set:authored~c175_crown,intent~5Ye656S65Lik5Lu95paH56i_55qE5beu5byC5riF5Y2V77yM6LSo6Zeu5LuW5Li65LuA5LmI5YWB6K645bmV5YOa56-h5pS56aKG5Zyw5LiK5oql5Y6f5paH,c175_pick~SCN_10_01~A⟧
#### B｜不直接对峙，向他询问旧时代承誓制度、早年誓约代价的档案存放位置
⟦OPT|B|set:authored~c175_crown,intent~5LiN55u05o6l5a-55bOZ77yM5ZCR5LuW6K-i6Zeu5pen5pe25Luj5om_6KqT5Yi25bqm44CB5pep5bm06KqT57qm5Luj5Lu355qE5qGj5qGI5a2Y5pS-5L2N572u,c175_pick~SCN_10_01~B⟧
#### C｜承认地方确实有治理难题，但提出应当分开调查，不预设结论
⟦OPT|C|set:authored~c175_crown,intent~5om_6K6k5Zyw5pa556Gu5a6e5pyJ5rK755CG6Zq-6aKY77yM5L2G5o-Q5Ye65bqU5b2T5YiG5byA6LCD5p-l77yM5LiN6aKE6K6-57uT6K66,c175_pick~SCN_10_01~C⟧
#### D｜不再继续争辩，起身告辞，保留证据不交给对方
⟦OPT|D|set:authored~c175_crown,intent~5LiN5YaN57un57ut5LqJ6L6p77yM6LW36Lqr5ZGK6L6e77yM5L-d55WZ6K-B5o2u5LiN5Lqk57uZ5a-55pa5,c175_pick~SCN_10_01~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_10_01⟧

# SCENE｜灯下梳理四方诉求
⟦BG|BG_029|%E7%81%AF%E4%B8%8B%E6%A2%B3%E7%90%86%E5%9B%9B%E6%96%B9%E8%AF%89%E6%B1%82⟧
⟦SET|c175_scene~SCN_10_02⟧
旁白：此刻来到灯下梳理四方诉求。你的私人住处；木桌铺满北境底稿、河湾商队笔录、西境山地、东海岸的公函摘抄；烛灯放在桌子中央；你可以在墙上的线索图新增领地分支；壁炉小火静静燃烧；窗外王城夜色下沉；你可以独自复盘，也可以等候其他人前来
⟦MG|g_crown_10_2|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在灯下梳理四方诉求，你准备怎样处理？
#### A｜独自完成全部梳理，写完清单之后，决定优先调查哪一块线索
⟦OPT|A|set:authored~c175_crown,intent~54us6Ieq5a6M5oiQ5YWo6YOo5qKz55CG77yM5YaZ5a6M5riF5Y2V5LmL5ZCO77yM5Yaz5a6a5LyY5YWI6LCD5p-l5ZOq5LiA5Z2X57q_57Si,c175_pick~SCN_10_02~A⟧
#### B｜邀约埃莉拉过来，一起对齐民间视角，规划证人保护方案
⟦OPT|B|set:authored~c175_crown,intent~6YKA57qm5Z-D6I6J5ouJ6L-H5p2l77yM5LiA6LW35a-56b2Q5rCR6Ze06KeG6KeS77yM6KeE5YiS6K-B5Lq65L-d5oqk5pa55qGI,c175_pick~SCN_10_02~B⟧
#### C｜邀约凯兰过来，共同评估哪些诉求可以先拿到议事厅讨论
⟦OPT|C|set:authored~c175_crown,intent~6YKA57qm5Yev5YWw6L-H5p2l77yM5YWx5ZCM6K-E5Lyw5ZOq5Lqb6K-J5rGC5Y-v5Lul5YWI5ou_5Yiw6K6u5LqL5Y6F6K6o6K66,c175_pick~SCN_10_02~C⟧
#### D｜疲惫，搁置整理，先休息，明天再继续
⟦OPT|D|set:authored~c175_crown,intent~55ay5oOr77yM5pCB572u5pW055CG77yM5YWI5LyR5oGv77yM5piO5aSp5YaN57un57ut,c175_pick~SCN_10_02~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_10_02⟧

# SCENE｜一封秘密邀约
⟦BG|BG_030|%E4%B8%80%E5%B0%81%E7%A7%98%E5%AF%86%E9%82%80%E7%BA%A6⟧
⟦SET|c175_scene~SCN_10_03⟧
旁白：复盘接近尾声时，你发现窗台的匿名纸条。来自西境山地部族的联络人，他们不会主动进入王宫，邀请你秘密前往王城外围的山地临时营地见面。
旁白：他们手上保存着代代口传的、关于王冠誓约最初订立时的原始约定——那是和现在王宫执行版本完全不一样的规则。
旁白：风险清晰：私自出城和部族会面，会被马雷克派系定性为私下串联领地，成为指控你煽动分裂的把柄。但这是目前唯一能拿到原始誓约条文的机会。
# CHOICE｜在一封秘密邀约，你准备怎样处理？
#### A｜接受邀约，约定见面时间，同时想好如何规避王宫眼线
⟦OPT|A|set:authored~c175_crown,intent~5o6l5Y-X6YKA57qm77yM57qm5a6a6KeB6Z2i5pe26Ze077yM5ZCM5pe25oOz5aW95aaC5L2V6KeE6YG_546L5a6r55y857q_,c175_pick~SCN_10_03~A⟧
#### B｜拒绝邀约，回信请对方把文字材料匿名送到埃莉拉的平民议会据点
⟦OPT|B|set:authored~c175_crown,intent~5ouS57ud6YKA57qm77yM5Zue5L-h6K-35a-55pa55oqK5paH5a2X5p2Q5paZ5Yy_5ZCN6YCB5Yiw5Z-D6I6J5ouJ55qE5bmz5rCR6K6u5Lya5o2u54K5,c175_pick~SCN_10_03~B⟧
#### C｜把纸条交给凯兰，和他商量要不要赴约、能否安排安保掩护
⟦OPT|C|set:authored~c175_crown,intent~5oqK57q45p2h5Lqk57uZ5Yev5YWw77yM5ZKM5LuW5ZWG6YeP6KaB5LiN6KaB6LW057qm44CB6IO95ZCm5a6J5o6S5a6J5L-d5o6p5oqk,c175_pick~SCN_10_03~C⟧
#### D｜保存纸条，但暂时不做答复，继续在王宫内部寻找别的线索
⟦OPT|D|set:authored~c175_crown,intent~5L-d5a2Y57q45p2h77yM5L2G5pqC5pe25LiN5YGa562U5aSN77yM57un57ut5Zyo546L5a6r5YaF6YOo5a-75om-5Yir55qE57q_57Si,c175_pick~SCN_10_03~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_10_03⟧
⟦SET|c175_ch10_fact⟧

# CHAPTER 11｜西境的古誓
⟦GOAL|核对西境古誓资料，区分当面见证与来件信息|核对西境古誓资料，区分当面见证与来件信息⟧
⟦DONE|say|就已经发生的本章事件提出明确行动、边界或暂缓安排|表达本章判断|可以先澄清疑点，暂缓也是有效表达。⟧
⟦DONE|flag|c175_ch11_fact|完成本章事实交接|请先核对本章已经出现的信息。⟧
# SCENE｜出城的小路
⟦BG|BG_031|%E5%87%BA%E5%9F%8E%E7%9A%84%E5%B0%8F%E8%B7%AF⟧
⟦SET|c175_scene~SCN_11_01⟧
⟦IF|cr_camp_visit⟧
旁白：林间视线开阔，很容易被跟踪。你必须决定行进方式、是否带上同行人。
⟦ELSE⟧
旁白：据点收到西境来件：邀请函、石刻拓片和见证人名单分别装袋。会面安排与材料核对可以分开决定。
⟦/IF⟧
⟦MG|g_crown_11_1|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在出城的小路，你准备怎样处理？
#### A｜独自前行，保持低调，尽量不引起注意
⟦OPT|A|set:authored~c175_crown,intent~54us6Ieq5YmN6KGM77yM5L-d5oyB5L2O6LCD77yM5bC96YeP5LiN5byV6LW35rOo5oSP,c175_pick~SCN_11_01~A⟧
#### B｜联系凯兰，告知去向，邀请他一同前往西境营地
⟦OPT|B|set:authored~c175_crown,intent~6IGU57O75Yev5YWw77yM5ZGK55-l5Y675ZCR77yM6YKA6K-35LuW5LiA5ZCM5YmN5b6A6KW_5aKD6JCl5Zyw,c175_pick~SCN_11_01~B⟧
#### C｜找罗温，请求他派遣可信、不会上报摄政府的禁卫暗中掩护
⟦OPT|C|set:authored~c175_crown,intent~5om-572X5rip77yM6K-35rGC5LuW5rS-6YGj5Y-v5L-h44CB5LiN5Lya5LiK5oql5pGE5pS_5bqc55qE56aB5Y2r5pqX5Lit5o6p5oqk,c175_pick~SCN_11_01~C⟧
#### D｜临时放弃这次会面，折返王城，改用文书传递信息
⟦OPT|D|set:authored~c175_crown,intent~5Li05pe25pS-5byD6L-Z5qyh5Lya6Z2i77yM5oqY6L-U546L5Z-O77yM5pS555So5paH5Lmm5Lyg6YCS5L-h5oGv,c175_pick~SCN_11_01~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_11_01⟧

# SCENE｜图腾石板
⟦BG|BG_032|%E5%9B%BE%E8%85%BE%E7%9F%B3%E6%9D%BF⟧
⟦SET|c175_scene~SCN_11_02⟧
⟦IF|cr_camp_visit⟧
旁白：西境部族世代守护初代誓约的口述版本和这块图腾石刻。石刻不是文字，是一套符号叙事，对应王冠魔法最初的约定。
旁白：长老不会轻易向王城来的人开口，他会先观察你的态度，判断你是来夺取、审问，还是来求证真相。
旁白：你拿到古誓的核心内容：代价本属于王族。这条信息会永久改变你看待王冠魔法的框架
⟦ELSE⟧
旁白：石刻拓片标有拓印地点和时间。字迹清楚处可以逐字对照，磨损处仍留空，部族笔录作为另一来源保存。
⟦/IF⟧
⟦MG|g_crown_11_2|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在图腾石板，你准备怎样处理？
#### A｜认真记录符号对应的古誓内容，请求允许制作石板拓片带走
⟦OPT|A|set:authored~c175_crown,intent~6K6k55yf6K6w5b2V56ym5Y-35a-55bqU55qE5Y-k6KqT5YaF5a6577yM6K-35rGC5YWB6K645Yi25L2c55-z5p2_5ouT54mH5bim6LWw,c175_pick~SCN_11_02~A⟧
#### B｜向长老出示CH01涂改誓约的笔记，证明你正在追查条文篡改
⟦OPT|B|set:authored~c175_crown,intent~5ZCR6ZW_6ICB5Ye656S6Q0gwMea2guaUueiqk-e6pueahOeslOiusO-8jOivgeaYjuS9oOato-WcqOi_veafpeadoeaWh-evoeaUuQ,c175_pick~SCN_11_02~B⟧
#### C｜向长老询问，部族是否保留初代承誓者的名字记录
⟦OPT|C|set:authored~c175_crown,intent~5ZCR6ZW_6ICB6K-i6Zeu77yM6YOo5peP5piv5ZCm5L-d55WZ5Yid5Luj5om_6KqT6ICF55qE5ZCN5a2X6K6w5b2V,c175_pick~SCN_11_02~C⟧
#### D｜不急于追问秘密，先和部族的人简单交谈，表达尊重
⟦OPT|D|set:authored~c175_crown,intent~5LiN5oCl5LqO6L-96Zeu56eY5a-G77yM5YWI5ZKM6YOo5peP55qE5Lq6566A5Y2V5Lqk6LCI77yM6KGo6L6-5bCK6YeN,c175_pick~SCN_11_02~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_11_02⟧

# SCENE｜两种承诺
⟦BG|BG_033|%E4%B8%A4%E7%A7%8D%E6%89%BF%E8%AF%BA⟧
⟦SET|c175_scene~SCN_11_03⟧
⟦IF|cr_camp_visit⟧
旁白：长老完整讲完初代誓约之后，矛盾清晰浮出水面：王宫现行版本，悄悄把代价转嫁到誓约记录员这类底层执行者身上；部族认为这是背弃最初的盟约；但长老同时提醒你一件残酷事实——如果强行恢复古誓，代价重新落回王族身上，凯兰作为顺位继承人，会直接承担魔法伤害。
⟦ELSE⟧
旁白：来信分列古誓原句与部族的承诺。正式条文和传述意见需要区分，也可回函询问见证范围。
⟦/IF⟧
# CHOICE｜在两种承诺，你准备怎样处理？
#### A｜向长老确认：恢复古誓，是否还有折中、分摊代价的第三条道路
⟦OPT|A|set:authored~c175_crown,intent~5ZCR6ZW_6ICB56Gu6K6k77ya5oGi5aSN5Y-k6KqT77yM5piv5ZCm6L-Y5pyJ5oqY5Lit44CB5YiG5pGK5Luj5Lu355qE56ys5LiJ5p2h6YGT6Lev,c175_pick~SCN_11_03~A⟧
#### B｜如果凯兰在场，和他单独讨论：他是否愿意承担这份属于王族的代价
⟦OPT|B|set:authored~c175_crown,intent~5aaC5p6c5Yev5YWw5Zyo5Zy677yM5ZKM5LuW5Y2V54us6K6o6K6677ya5LuW5piv5ZCm5oS_5oSP5om_5ouF6L-Z5Lu95bGe5LqO546L5peP55qE5Luj5Lu3,c175_pick~SCN_11_03~B⟧
#### C｜先不讨论方案，把古誓内容完整抄写，带回王城和其他证据汇总
⟦OPT|C|set:authored~c175_crown,intent~5YWI5LiN6K6o6K665pa55qGI77yM5oqK5Y-k6KqT5YaF5a655a6M5pW05oqE5YaZ77yM5bim5Zue546L5Z-O5ZKM5YW25LuW6K-B5o2u5rGH5oC7,c175_pick~SCN_11_03~C⟧
#### D｜询问长老，部族是否愿意在公开听证会上出面作证
⟦OPT|D|set:authored~c175_crown,intent~6K-i6Zeu6ZW_6ICB77yM6YOo5peP5piv5ZCm5oS_5oSP5Zyo5YWs5byA5ZCs6K-B5Lya5LiK5Ye66Z2i5L2c6K-B,c175_pick~SCN_11_03~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_11_03⟧
⟦SET|c175_ch11_fact⟧

# CHAPTER 12｜西境的古誓
⟦GOAL|处理营地或来件的风险，保存可追溯的笔录|处理营地或来件的风险，保存可追溯的笔录⟧
⟦DONE|say|就已经发生的本章事件提出明确行动、边界或暂缓安排|表达本章判断|可以先澄清疑点，暂缓也是有效表达。⟧
⟦DONE|flag|c175_ch12_fact|完成本章事实交接|请先核对本章已经出现的信息。⟧
# SCENE｜密探突袭的预警
⟦BG|BG_034|%E5%AF%86%E6%8E%A2%E7%AA%81%E8%A2%AD%E7%9A%84%E9%A2%84%E8%AD%A6⟧
⟦SET|c175_scene~SCN_12_01⟧
⟦IF|cr_camp_visit⟧
旁白：有人跟踪你到了营地。密探没有立刻冲进来，但已经锁定大致方位。
旁白：留给你们的选择不多：原地隐蔽、从后方林间密道撤离，或是正面和密探对峙。一旦被抓，你私自串联部族的记录会直接送到议事厅，马雷克将拿到强力筹码指控你。
旁白：无论如何脱身，这次会面的痕迹已经留下；马雷克会收到密探的回报，对你的指控材料持续累积
⟦ELSE⟧
旁白：来件夹着营地巡逻预警和信使路线图。现场人员保留判断与撤离权，回函可以先询问安全和通信条件。
⟦/IF⟧
⟦MG|g_crown_12_1|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在密探突袭的预警，你准备怎样处理？
#### A｜跟随部族指引，走后山隐秘小径快速撤离，放弃继续谈话
⟦OPT|A|set:authored~c175_crown,intent~6Lef6ZqP6YOo5peP5oyH5byV77yM6LWw5ZCO5bGx6ZqQ56eY5bCP5b6E5b-r6YCf5pKk56a777yM5pS-5byD57un57ut6LCI6K-d,c175_pick~SCN_12_01~A⟧
#### B｜留下部分拓片、笔记作为诱饵，误导密探，掩护部族证人安全离开
⟦OPT|B|set:authored~c175_crown,intent~55WZ5LiL6YOo5YiG5ouT54mH44CB56yU6K6w5L2c5Li66K-x6aW177yM6K-v5a-85a-G5o6i77yM5o6p5oqk6YOo5peP6K-B5Lq65a6J5YWo56a75byA,c175_pick~SCN_12_01~B⟧
#### C｜若有罗温的禁卫掩护，安排对峙，拿出合法调查身份自证
⟦OPT|C|set:authored~c175_crown,intent~6Iul5pyJ572X5rip55qE56aB5Y2r5o6p5oqk77yM5a6J5o6S5a-55bOZ77yM5ou_5Ye65ZCI5rOV6LCD5p-l6Lqr5Lu96Ieq6K-B,c175_pick~SCN_12_01~C⟧
#### D｜凯兰同行分支：由凯兰出面亮明王储身份，压制密探行动
⟦OPT|D|set:authored~c175_crown,intent~5Yev5YWw5ZCM6KGM5YiG5pSv77ya55Sx5Yev5YWw5Ye66Z2i5Lqu5piO546L5YKo6Lqr5Lu977yM5Y6L5Yi25a-G5o6i6KGM5Yqo,c175_pick~SCN_12_01~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_12_01⟧

# SCENE｜连夜整理古誓笔录
⟦BG|BG_035|%E8%BF%9E%E5%A4%9C%E6%95%B4%E7%90%86%E5%8F%A4%E8%AA%93%E7%AC%94%E5%BD%95⟧
⟦SET|c175_scene~SCN_12_02⟧
⟦IF|cr_camp_visit⟧
旁白：回到王宫势力范围之内，你需要立刻整理刚刚拿到的古誓材料。这套材料是你目前最重要的核心证据，但它有短板：它是部族口述传承，没有王宫官方档案佐证，议事厅很多贵族会直接否定它的效力，称它是部族编造的传说。
⟦ELSE⟧
旁白：笔录、拓片与往来回执放在同一张桌上。你可以标注相互印证的部分，再把冲突处列入下一轮核问。
⟦/IF⟧
⟦MG|g_crown_12_2|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在连夜整理古誓笔录，你准备怎样处理？
#### A｜连夜整理完整证据包，次日一早交给埃莉拉，纳入民间议会的证据库
⟦OPT|A|set:authored~c175_crown,intent~6L-e5aSc5pW055CG5a6M5pW06K-B5o2u5YyF77yM5qyh5pel5LiA5pep5Lqk57uZ5Z-D6I6J5ouJ77yM57qz5YWl5rCR6Ze06K6u5Lya55qE6K-B5o2u5bqT,c175_pick~SCN_12_02~A⟧
#### B｜只把对比文稿交给凯兰，和他商议如何稳妥在议事厅抛出，避免直接引爆贵族恐慌
⟦OPT|B|set:authored~c175_crown,intent~5Y-q5oqK5a-55q-U5paH56i_5Lqk57uZ5Yev5YWw77yM5ZKM5LuW5ZWG6K6u5aaC5L2V56iz5aal5Zyo6K6u5LqL5Y6F5oqb5Ye677yM6YG_5YWN55u05o6l5byV54iG6LS15peP5oGQ5oWM,c175_pick~SCN_12_02~B⟧
#### C｜暂时封存这套古誓证据，继续去王宫档案库寻找能够印证古誓的旧官方卷宗
⟦OPT|C|set:authored~c175_crown,intent~5pqC5pe25bCB5a2Y6L-Z5aWX5Y-k6KqT6K-B5o2u77yM57un57ut5Y67546L5a6r5qGj5qGI5bqT5a-75om-6IO95aSf5Y2w6K-B5Y-k6KqT55qE5pen5a6Y5pa55Y235a6X,c175_pick~SCN_12_02~C⟧
#### D｜先休息，证据整理延后到第二天
⟦OPT|D|set:authored~c175_crown,intent~5YWI5LyR5oGv77yM6K-B5o2u5pW055CG5bu25ZCO5Yiw56ys5LqM5aSp,c175_pick~SCN_12_02~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_12_02⟧

# SCENE｜议事厅的风声
⟦BG|BG_036|%E8%AE%AE%E4%BA%8B%E5%8E%85%E7%9A%84%E9%A3%8E%E5%A3%B0⟧
⟦SET|c175_scene~SCN_12_03⟧
⟦IF|cr_camp_visit⟧
旁白：你去西境营地的消息已经在小范围传开。舆论开始分裂：保守贵族采信摄政府的说辞；一部分亲历领地苦难的低阶官员、文书开始观望，等待你拿出更多证据。
旁白：罗温主动来找你，带来一条情报：马雷克正在准备在下一轮议事会上提议，暂停你的调查权限。
⟦ELSE⟧
旁白：议事厅的来函催问资料来源。现有材料的取得方式、可公开范围与证人许可，需要分别记录。
⟦/IF⟧
# CHOICE｜在议事厅的风声，你准备怎样处理？
#### A｜和罗温交换情报，请他帮忙留意议事厅投票贵族的倾向
⟦OPT|A|set:authored~c175_crown,intent~5ZKM572X5rip5Lqk5o2i5oOF5oql77yM6K-35LuW5biu5b-Z55WZ5oSP6K6u5LqL5Y6F5oqV56Wo6LS15peP55qE5YC-5ZCR,c175_pick~SCN_12_03~A⟧
#### B｜加快节奏，提前提交古誓证据包，抢在权限被暂停之前公开
⟦OPT|B|set:authored~c175_crown,intent~5Yqg5b-r6IqC5aWP77yM5o-Q5YmN5o-Q5Lqk5Y-k6KqT6K-B5o2u5YyF77yM5oqi5Zyo5p2D6ZmQ6KKr5pqC5YGc5LmL5YmN5YWs5byA,c175_pick~SCN_12_03~B⟧
#### C｜去找埃莉拉，让平民议会提前发声，制衡摄政府的提案
⟦OPT|C|set:authored~c175_crown,intent~5Y675om-5Z-D6I6J5ouJ77yM6K6p5bmz5rCR6K6u5Lya5o-Q5YmN5Y-R5aOw77yM5Yi26KGh5pGE5pS_5bqc55qE5o-Q5qGI,c175_pick~SCN_12_03~C⟧
#### D｜去找凯兰，商量议事会上的应对策略
⟦OPT|D|set:authored~c175_crown,intent~5Y675om-5Yev5YWw77yM5ZWG6YeP6K6u5LqL5Lya5LiK55qE5bqU5a-5562W55Wl,c175_pick~SCN_12_03~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_12_03⟧
⟦SET|c175_ch12_fact⟧

# CHAPTER 13｜法阵秘研
⟦GOAL|在议事厅说明证据与尚未核实的部分|在议事厅说明证据与尚未核实的部分⟧
⟦DONE|say|就已经发生的本章事件提出明确行动、边界或暂缓安排|表达本章判断|可以先澄清疑点，暂缓也是有效表达。⟧
⟦DONE|flag|c175_ch13_fact|完成本章事实交接|请先核对本章已经出现的信息。⟧
# SCENE｜议事厅前厅
⟦BG|BG_037|%E8%AE%AE%E4%BA%8B%E5%8E%85%E5%89%8D%E5%8E%85⟧
⟦SET|c175_scene~SCN_13_01⟧
旁白：距离议事会正式开场还有半个时辰。马雷克的提案文本已经提前分发到所有参会贵族手中：以私通西境部族、散播动摇王冠誓约的流言为由，申请冻结你的全部调查权限，收回所有物证，交由摄政府单独复核。
旁白：前厅就是最后的游说窗口。中立贵族手里的摇摆票，决定这次投票的走向。
旁白：凯兰作为王储，席位在主位一侧；他不会直接替你决断，但可以选择在辩论阶段站在你这边、保持中立，或是遵从摄政一派的秩序主张
⟦MG|g_crown_13_1|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在议事厅前厅，你准备怎样处理？
#### A｜优先接触几位关键中立贵族，拿出部分证据，争取他们的摇摆票
⟦OPT|A|set:authored~c175_crown,intent~5LyY5YWI5o6l6Kem5Yeg5L2N5YWz6ZSu5Lit56uL6LS15peP77yM5ou_5Ye66YOo5YiG6K-B5o2u77yM5LqJ5Y-W5LuW5Lus55qE5pGH5pGG56Wo,c175_pick~SCN_13_01~A⟧
#### B｜和埃莉拉同步方案，让民间旁听代表准备好，抓住当庭发言机会
⟦OPT|B|set:authored~c175_crown,intent~5ZKM5Z-D6I6J5ouJ5ZCM5q2l5pa55qGI77yM6K6p5rCR6Ze05peB5ZCs5Luj6KGo5YeG5aSH5aW977yM5oqT5L2P5b2T5bqt5Y-R6KiA5py65Lya,c175_pick~SCN_13_01~B⟧
#### C｜找到凯兰，商定庭审上你们二人如何分工陈述、互相补话
⟦OPT|C|set:authored~c175_crown,intent~5om-5Yiw5Yev5YWw77yM5ZWG5a6a5bqt5a6h5LiK5L2g5Lus5LqM5Lq65aaC5L2V5YiG5bel6ZmI6L-w44CB5LqS55u46KGl6K-d,c175_pick~SCN_13_01~C⟧
#### D｜不主动游说，保存实力，等待进入议事厅再当众抛出证据
⟦OPT|D|set:authored~c175_crown,intent~5LiN5Li75Yqo5ri46K-077yM5L-d5a2Y5a6e5Yqb77yM562J5b6F6L-b5YWl6K6u5LqL5Y6F5YaN5b2T5LyX5oqb5Ye66K-B5o2u,c175_pick~SCN_13_01~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_13_01⟧

# SCENE｜当庭开辩
⟦BG|BG_038|%E5%BD%93%E5%BA%AD%E5%BC%80%E8%BE%A9⟧
⟦SET|c175_scene~SCN_13_02⟧
旁白：议事书记官宣读提案原文。马雷克率先起身发言，条理清晰地陈述指控：你越过规制私下联络边境领地、会见西境部族，采信没有官方佐证的口述传说，刻意放大地方灾异，正在撕裂王室与领地之间的信任。
旁白：他请求贵族们立刻终止调查。
马雷克：王冠誓约是维系四领地边界安宁的枷锁。一旦任由这些无根传言扩散，边境战火会再次燃起。
马雷克：秩序的代价，不能被同情心裹挟。
旁白：你的答辩结束后，贵族席会响起细碎议论；凯兰的表态节点开启
⟦CG|CG_004|当庭开辩⟧
⟦MG|g_crown_13_2|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在当庭开辩，你准备怎样处理？
#### A｜循序渐进：先出示北境、河湾的民生证据，再引出西境古誓
⟦OPT|A|set:authored~c175_crown,intent~5b6q5bqP5riQ6L-b77ya5YWI5Ye656S65YyX5aKD44CB5rKz5rm-55qE5rCR55Sf6K-B5o2u77yM5YaN5byV5Ye66KW_5aKD5Y-k6KqT,c175_pick~SCN_13_02~A⟧
#### B｜冒险破局：开篇直接呈上图腾拓片，直指初代誓约被篡改
⟦OPT|B|set:authored~c175_crown,intent~5YaS6Zmp56C05bGA77ya5byA56-H55u05o6l5ZGI5LiK5Zu-6IW-5ouT54mH77yM55u05oyH5Yid5Luj6KqT57qm6KKr56-h5pS5,c175_pick~SCN_13_02~B⟧
#### C｜策略保留：只陈述领地疾苦，暂时隐瞒古誓中原该由王族承担代价这一点
⟦OPT|C|set:authored~c175_crown,intent~562W55Wl5L-d55WZ77ya5Y-q6ZmI6L-w6aKG5Zyw55a-6Ium77yM5pqC5pe26ZqQ556S5Y-k6KqT5Lit5Y6f6K-l55Sx546L5peP5om_5ouF5Luj5Lu36L-Z5LiA54K5,c175_pick~SCN_13_02~C⟧
#### D｜不主动出示证据，向议事厅提出申请：请求设立独立核查委员会，而不是直接终止调查
⟦OPT|D|set:authored~c175_crown,intent~5LiN5Li75Yqo5Ye656S66K-B5o2u77yM5ZCR6K6u5LqL5Y6F5o-Q5Ye655Sz6K-377ya6K-35rGC6K6-56uL54us56uL5qC45p-l5aeU5ZGY5Lya77yM6ICM5LiN5piv55u05o6l57uI5q2i6LCD5p-l,c175_pick~SCN_13_02~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_13_02⟧

# SCENE｜王储的立场
⟦BG|BG_039|%E7%8E%8B%E5%82%A8%E7%9A%84%E7%AB%8B%E5%9C%BA⟧
⟦SET|c175_scene~SCN_13_03⟧
旁白：凯兰的发言是整场辩论里最重的一枚砝码。他清楚古誓意味着什么：如果核查通过，代价会重新落回王族，落在他身上。
旁白：他的立场不是简单站队，而是在民众安危、王族责任、王城秩序三者之间抉择。
# CHOICE｜在王储的立场，你准备怎样处理？
#### A｜在凯兰表态之后，简短补充发言，承接他的观点，巩固说服力
⟦OPT|A|set:authored~c175_crown,intent~5Zyo5Yev5YWw6KGo5oCB5LmL5ZCO77yM566A55-t6KGl5YWF5Y-R6KiA77yM5om_5o6l5LuW55qE6KeC54K577yM5bep5Zu66K-05pyN5Yqb,c175_pick~SCN_13_03~A⟧
#### B｜保持沉默，让凯兰的发言独立生效，不额外添话，避免画蛇添足
⟦OPT|B|set:authored~c175_crown,intent~5L-d5oyB5rKJ6buY77yM6K6p5Yev5YWw55qE5Y-R6KiA54us56uL55Sf5pWI77yM5LiN6aKd5aSW5re76K-d77yM6YG_5YWN55S76JuH5re76Laz,c175_pick~SCN_13_03~B⟧
#### C｜若凯兰选择中立延后，你提出折中方案，和马雷克协商核查边界
⟦OPT|C|set:authored~c175_crown,intent~6Iul5Yev5YWw6YCJ5oup5Lit56uL5bu25ZCO77yM5L2g5o-Q5Ye65oqY5Lit5pa55qGI77yM5ZKM6ams6Zu35YWL5Y2P5ZWG5qC45p-l6L6555WM,c175_pick~SCN_13_03~C⟧
#### D｜若凯兰选择支持暂停调查，你立刻调转方向，争取延后表决，保留翻盘机会
⟦OPT|D|set:authored~c175_crown,intent~6Iul5Yev5YWw6YCJ5oup5pSv5oyB5pqC5YGc6LCD5p-l77yM5L2g56uL5Yi76LCD6L2s5pa55ZCR77yM5LqJ5Y-W5bu25ZCO6KGo5Yaz77yM5L-d55WZ57-755uY5py65Lya,c175_pick~SCN_13_03~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_13_03⟧
⟦SET|c175_ch13_fact⟧

# CHAPTER 14｜法阵秘研
⟦GOAL|争取或记录查阅表决，确认实际获准的调查范围|争取或记录查阅表决，确认实际获准的调查范围⟧
⟦DONE|say|就已经发生的本章事件提出明确行动、边界或暂缓安排|表达本章判断|可以先澄清疑点，暂缓也是有效表达。⟧
⟦DONE|flag|c175_ch14_fact|完成本章事实交接|请先核对本章已经出现的信息。⟧
# SCENE｜摇摆票的私下交易
⟦BG|BG_040|%E6%91%87%E6%91%86%E7%A5%A8%E7%9A%84%E7%A7%81%E4%B8%8B%E4%BA%A4%E6%98%93⟧
⟦SET|c175_scene~SCN_14_01⟧
旁白：休庭时间很短。中立贵族有自己的顾虑：一部分害怕边境动乱，一部分担心赋税上涨，还有一部分只是不想得罪摄政。
旁白：他们有人愿意投给你，但会提出交换条件：比如承诺调查不会全盘废除誓约、优先保障领地赈济、不追究之前文书篡改的官员罪责等。
旁白：你可以选择做出承诺换取选票，或是拒绝妥协，坚持完整诉求。妥协能提高投票通过率，但会在后续核查阶段给自己戴上枷锁。
旁白：休庭结束，所有人返回议事厅，投票环节开启
⟦MG|g_crown_14_1|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在摇摆票的私下交易，你准备怎样处理？
#### A｜适度妥协：承诺本次核查只核验誓约条文变迁，不立刻推翻整套盟约，换取摇摆票
⟦OPT|A|set:authored~c175_crown,intent~6YCC5bqm5aal5Y2P77ya5om_6K-65pys5qyh5qC45p-l5Y-q5qC46aqM6KqT57qm5p2h5paH5Y-Y6L-B77yM5LiN56uL5Yi75o6o57-75pW05aWX55uf57qm77yM5o2i5Y-W5pGH5pGG56Wo,c175_pick~SCN_14_01~A⟧
#### B｜拒绝交易：不做任何让步，告诉贵族真相不能用来讨价还价，接受投票失败的风险
⟦OPT|B|set:authored~c175_crown,intent~5ouS57ud5Lqk5piT77ya5LiN5YGa5Lu75L2V6K6p5q2l77yM5ZGK6K-J6LS15peP55yf55u45LiN6IO955So5p2l6K6o5Lu36L-Y5Lu377yM5o6l5Y-X5oqV56Wo5aSx6LSl55qE6aOO6Zmp,c175_pick~SCN_14_01~B⟧
#### C｜找到埃莉拉，和民间代表商量：哪些让步是民间一方可以接受的底线
⟦OPT|C|set:authored~c175_crown,intent~5om-5Yiw5Z-D6I6J5ouJ77yM5ZKM5rCR6Ze05Luj6KGo5ZWG6YeP77ya5ZOq5Lqb6K6p5q2l5piv5rCR6Ze05LiA5pa55Y-v5Lul5o6l5Y-X55qE5bqV57q_,c175_pick~SCN_14_01~C⟧
#### D｜放弃游说，休庭期间复盘辩论漏洞，准备好投票失败后的后手方案
⟦OPT|D|set:authored~c175_crown,intent~5pS-5byD5ri46K-077yM5LyR5bqt5pyf6Ze05aSN55uY6L6p6K665ryP5rSe77yM5YeG5aSH5aW95oqV56Wo5aSx6LSl5ZCO55qE5ZCO5omL5pa55qGI,c175_pick~SCN_14_01~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_14_01⟧

# SCENE｜举牌投票
⟦BG|BG_041|%E4%B8%BE%E7%89%8C%E6%8A%95%E7%A5%A8⟧
⟦SET|c175_scene~SCN_14_02⟧
旁白：此刻来到举牌投票。议事厅主厅；贵族回到席位；书记官取出木质表决牌：黑牌=同意冻结你的调查权限，白牌=驳回提案、允许调查继续；马雷克端坐不动，目光扫过每一个举牌的人；旁听的领地代表不能投票，只能安静站在厅侧；烛火静静燃烧
⟦MG|g_crown_14_2|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在举牌投票，你准备怎样处理？
#### A｜以公开证据与程序支持，提议成立有独立见证的正式核查小组
⟦OPT|A|set:authored~c175_crown,intent~5Lul5YWs5byA6K-B5o2u5LiO56iL5bqP5pSv5oyB77yM5o-Q6K6u5oiQ56uL5pyJ54us56uL6KeB6K-B55qE5q2j5byP5qC45p-l5bCP57uE,c175_pick~SCN_14_02~A⟧
#### B｜争取限时查阅窗口，只摘抄，不带走原件
⟦OPT|B|set:authored~c175_crown,intent~5LqJ5Y-W6ZmQ5pe25p-l6ZiF56qX5Y-j77yM5Y-q5pGY5oqE77yM5LiN5bim6LWw5Y6f5Lu2,c175_pick~SCN_14_02~B⟧
#### C｜请求暂缓表决，先补足能公开核对的材料
⟦OPT|C|set:authored~c175_crown,intent~6K-35rGC5pqC57yT6KGo5Yaz77yM5YWI6KGl6Laz6IO95YWs5byA5qC45a-555qE5p2Q5paZ,c175_pick~SCN_14_02~C⟧
#### D｜记录未通过的表决，转向民间证词与守库人的非原件线索
⟦OPT|D|set:authored~c175_crown,intent~6K6w5b2V5pyq6YCa6L-H55qE6KGo5Yaz77yM6L2s5ZCR5rCR6Ze06K-B6K-N5LiO5a6I5bqT5Lq655qE6Z2e5Y6f5Lu257q_57Si,c175_pick~SCN_14_02~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_14_02⟧

# SCENE｜封存的地窖
⟦BG|BG_042|%E5%B0%81%E5%AD%98%E7%9A%84%E5%9C%B0%E7%AA%96⟧
⟦SET|c175_scene~SCN_14_03⟧
旁白：投票结果决定你进入地窖的方式： ✅投票成功（核查小组成立）：你可以凭借核查文书，申请合规入内查阅；马雷克只能派观察员跟着，无法直接拦阻 ⚖️票数持平（7天窗口期）：你需要拿到凯兰的许可手信，才能短暂入内摘抄，不能带走原件 ❌投票失败（权限冻结）：铁栅门对你彻底关闭，强行闯入属于重罪，只能放弃这条线索
旁白：地窖卷宗是补全证据链的最后一块拼图：里面会记录第一次修改誓约条文的年份、当时主事的王族姓名、修改理由。但卷宗同时藏着另一个隐藏秘密——当年修改誓约，并不只是王族单方面自私决定，背后还有一桩被掩埋的危机。
# CHOICE｜在封存的地窖，你准备怎样处理？
#### A｜立刻提交申请/找凯兰拿手信，进入地窖查阅初代卷宗
⟦OPT|A|set:authored~c175_crown,intent~56uL5Yi75o-Q5Lqk55Sz6K-3L-aJvuWHr-WFsOaLv-aJi-S_oe-8jOi_m-WFpeWcsOeqluafpemYheWIneS7o-WNt-Wulw,c175_pick~SCN_14_03~A⟧
#### B｜暂缓进入地窖，先回到住处整理本次议事厅全部记录，梳理派系名单
⟦OPT|B|set:authored~c175_crown,intent~5pqC57yT6L-b5YWl5Zyw56qW77yM5YWI5Zue5Yiw5L2P5aSE5pW055CG5pys5qyh6K6u5LqL5Y6F5YWo6YOo6K6w5b2V77yM5qKz55CG5rS-57O75ZCN5Y2V,c175_pick~SCN_14_03~B⟧
#### C｜通知埃莉拉，告知地窖卷宗的存在，商议证人保护的后续安排
⟦OPT|C|set:authored~c175_crown,intent~6YCa55-l5Z-D6I6J5ouJ77yM5ZGK55-l5Zyw56qW5Y235a6X55qE5a2Y5Zyo77yM5ZWG6K6u6K-B5Lq65L-d5oqk55qE5ZCO57ut5a6J5o6S,c175_pick~SCN_14_03~C⟧
#### D｜先去和马雷克做一次单独会面，试探他对地窖卷宗的态度
⟦OPT|D|set:authored~c175_crown,intent~5YWI5Y675ZKM6ams6Zu35YWL5YGa5LiA5qyh5Y2V54us5Lya6Z2i77yM6K-V5o6i5LuW5a-55Zyw56qW5Y235a6X55qE5oCB5bqm,c175_pick~SCN_14_03~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_14_03⟧
⟦SET|c175_ch14_fact⟧

# CHAPTER 15｜地窖里的修订记录
⟦GOAL|按已获权限核对修订记录，不把片段与推测当成原件事实|按已获权限核对修订记录，不把片段与推测当成原件事实⟧
⟦DONE|say|就已经发生的本章事件提出明确行动、边界或暂缓安排|表达本章判断|可以先澄清疑点，暂缓也是有效表达。⟧
⟦DONE|flag|c175_ch15_fact|完成本章事实交接|请先核对本章已经出现的信息。⟧
# SCENE｜铁栅之后
⟦BG|BG_043|%E9%93%81%E6%A0%85%E4%B9%8B%E5%90%8E⟧
⟦SET|c175_scene~SCN_15_01⟧
⟦IF|cr_access_granted⟧
旁白：守库人世代看管地窖卷宗，见过无数前来翻阅盟约记录的王族与官员，他话不多，却看得通透。
档案管理员：很多人只想找到‘谁改了誓约’，很少有人愿意读完整本手记。当年写下修订文书的那位王子，落笔时同样在发抖。
⟦ELSE⟧
旁白：铁栅尚未开放。守库人愿意提供的是可公开目录和转述线索，原件位置与传闻分别记在不同栏里。
⟦/IF⟧
⟦MG|g_crown_15_1|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在铁栅之后，你准备怎样处理？
#### A｜1. 优先取出王族私人手记，先读懂修订者本人的想法，再对照官方修订文书
⟦OPT|A|set:authored~c175_crown,intent~MS4g5LyY5YWI5Y-W5Ye6546L5peP56eB5Lq65omL6K6w77yM5YWI6K-75oeC5L-u6K6i6ICF5pys5Lq655qE5oOz5rOV77yM5YaN5a-554Wn5a6Y5pa55L-u6K6i5paH5Lmm,c175_pick~SCN_15_01~A⟧
#### B｜2. 先比对初代正本和修订后的正式文稿，逐条标记改动点，再翻看手记
⟦OPT|B|set:authored~c175_crown,intent~Mi4g5YWI5q-U5a-55Yid5Luj5q2j5pys5ZKM5L-u6K6i5ZCO55qE5q2j5byP5paH56i_77yM6YCQ5p2h5qCH6K6w5pS55Yqo54K577yM5YaN57-755yL5omL6K6w,c175_pick~SCN_15_01~B⟧
#### C｜3. 若观察员在场，刻意放缓节奏，先翻阅无关的领地赋税旧档，降低对方警惕
⟦OPT|C|set:authored~c175_crown,intent~My4g6Iul6KeC5a-f5ZGY5Zyo5Zy677yM5Yi75oSP5pS-57yT6IqC5aWP77yM5YWI57-76ZiF5peg5YWz55qE6aKG5Zyw6LWL56iO5pen5qGj77yM6ZmN5L2O5a-55pa56K2m5oOV,c175_pick~SCN_15_01~C⟧
#### D｜4. 先询问守库人，有没有卷宗在多年前遗失、损毁的记录
⟦OPT|D|set:authored~c175_crown,intent~NC4g5YWI6K-i6Zeu5a6I5bqT5Lq677yM5pyJ5rKh5pyJ5Y235a6X5Zyo5aSa5bm05YmN6YGX5aSx44CB5o2f5q-B55qE6K6w5b2V,c175_pick~SCN_15_01~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_15_01⟧

# SCENE｜残卷拼合
⟦BG|BG_044|%E6%AE%8B%E5%8D%B7%E6%8B%BC%E5%90%88⟧
⟦SET|c175_scene~SCN_15_02⟧
⟦IF|cr_access_granted⟧
旁白：第一次修订的原始草案没有妥善保存，只剩下一堆散落残卷。完整的官方公告只写“为稳固盟约，调整誓约承责人选”，一笔带过，抹去了背后全部背景。
旁白：只有残卷缝隙里零散句子，指向那场席卷全境的大灾疫。
旁白：子交互需要你拼接残片、辨认褪色墨字，还原当年的背景信息：灾疫之中，初代王族多名承誓者已经被王冠魔法侵蚀衰弱，再继续独自承载代价，不出一代人，王族血脉就会消亡，王冠力量失去持有者，四领地盟约立刻瓦解，战火重燃。
⟦ELSE⟧
旁白：现有抄件缺少若干页。你可以比对可见字句，却不能把缺页内容和推测写成已经核实的原文。
⟦/IF⟧
⟦MG|g_crown_15_2|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在残卷拼合，你准备怎样处理？
#### A｜在获准范围内逐条比对正本与修订稿，记录差异及出处
⟦OPT|A|set:authored~c175_crown,intent~5Zyo6I635YeG6IyD5Zu05YaF6YCQ5p2h5q-U5a-55q2j5pys5LiO5L-u6K6i56i_77yM6K6w5b2V5beu5byC5Y-K5Ye65aSE,c175_pick~SCN_15_02~A,cr_evidence_documented⟧
#### B｜请档案管理员见证拼合残卷，并区分原文、缺页与推测
⟦OPT|B|set:authored~c175_crown,intent~6K-35qGj5qGI566h55CG5ZGY6KeB6K-B5ou85ZCI5q6L5Y2377yM5bm25Yy65YiG5Y6f5paH44CB57y66aG15LiO5o6o5rWL,c175_pick~SCN_15_02~B,cr_evidence_documented⟧
#### C｜仅记录目前看到的片段，不把尚未核实的部分写成定论
⟦OPT|C|set:authored~c175_crown,intent~5LuF6K6w5b2V55uu5YmN55yL5Yiw55qE54mH5q6177yM5LiN5oqK5bCa5pyq5qC45a6e55qE6YOo5YiG5YaZ5oiQ5a6a6K66,c175_pick~SCN_15_02~C⟧
#### D｜暂缓查阅，先向独立见证人确认权限与材料保管范围
⟦OPT|D|set:authored~c175_crown,intent~5pqC57yT5p-l6ZiF77yM5YWI5ZCR54us56uL6KeB6K-B5Lq656Gu6K6k5p2D6ZmQ5LiO5p2Q5paZ5L-d566h6IyD5Zu0,c175_pick~SCN_15_02~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_15_02⟧

# SCENE｜王子的手记
⟦BG|BG_045|%E7%8E%8B%E5%AD%90%E7%9A%84%E6%89%8B%E8%AE%B0⟧
⟦SET|c175_scene~SCN_15_03⟧
⟦IF|cr_access_granted⟧
旁白：手记属于当年主持修订誓约的莱昂王子。他亲手设计了转移代价的仪式，也清楚仪式的隐患：代价不会完美剥离，会随机溢出，让领地之人染病衰弱。
旁白：他在手记里写下自我谴责，同时留下一句预言：“此策只能暂缓毁灭，代价向外漂流，终有一日，灾祸会反噬王冠本身。”
⟦ELSE⟧
旁白：一份转述提到莱昂王子的私人手记。原件未见，记录里先保留讲述者、时间与原话，动机判断仍待独立验证。
⟦/IF⟧
# CHOICE｜在王子的手记，你准备怎样处理？
#### A｜1. 完整抄录手记全部内容，包括他的自责、预言、仪式隐患记录，全部纳入证据包
⟦OPT|A|set:authored~c175_crown,intent~MS4g5a6M5pW05oqE5b2V5omL6K6w5YWo6YOo5YaF5a6577yM5YyF5ous5LuW55qE6Ieq6LSj44CB6aKE6KiA44CB5Luq5byP6ZqQ5oKj6K6w5b2V77yM5YWo6YOo57qz5YWl6K-B5o2u5YyF,c175_pick~SCN_15_03~A⟧
#### B｜2. 只记录仪式隐患和代价溢出的部分，隐去莱昂王子的挣扎与两难
⟦OPT|B|set:authored~c175_crown,intent~Mi4g5Y-q6K6w5b2V5Luq5byP6ZqQ5oKj5ZKM5Luj5Lu35rqi5Ye655qE6YOo5YiG77yM6ZqQ5Y676I6x5piC546L5a2Q55qE5oyj5omO5LiO5Lik6Zq-,c175_pick~SCN_15_03~B⟧
#### C｜3. 和凯兰讨论：现在是否还有第三种方案，既不让王族覆灭，也不再牺牲领地百姓
⟦OPT|C|set:authored~c175_crown,intent~My4g5ZKM5Yev5YWw6K6o6K6677ya546w5Zyo5piv5ZCm6L-Y5pyJ56ys5LiJ56eN5pa55qGI77yM5pei5LiN6K6p546L5peP6KaG54Gt77yM5Lmf5LiN5YaN54m654my6aKG5Zyw55m-5aeT,c175_pick~SCN_15_03~C⟧
#### D｜4. 把手记暂时合上，先冷静片刻，消化这个沉重的真相
⟦OPT|D|set:authored~c175_crown,intent~NC4g5oqK5omL6K6w5pqC5pe25ZCI5LiK77yM5YWI5Ya36Z2Z54mH5Yi777yM5raI5YyW6L-Z5Liq5rKJ6YeN55qE55yf55u4,c175_pick~SCN_15_03~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_15_03⟧

# SCENE｜溢出的代价
⟦BG|BG_046|%E6%BA%A2%E5%87%BA%E7%9A%84%E4%BB%A3%E4%BB%B7⟧
⟦SET|c175_scene~SCN_15_04⟧
⟦IF|cr_access_granted⟧
旁白：侧室卷宗印证了你在北境、河湾收集到的证词：百年来，代价溢出从未停止。矿场不明病痛、渡口文书莫名衰弱，全都是仪式天生的副作用。
旁白：当年莱昂王子的预言正在应验：被转嫁出去的魔法代价，不会凭空消失，只会缓慢累积。一旦累积到临界点，会反过来冲击王冠持有者，也就是当代王族。
旁白：马雷克清楚“代价溢出”的现象，但他一直对外宣称这只是地方疫病、劳作伤病，刻意隔绝了和誓约魔法的关联。他的立场根源，来自百年前的抉择：他相信保住王族、稳住盟约，是最低损失的选择。
旁白：你终于串联起所有线索：篡改不是起始的恶，却是持续百年、不断累积的隐患
⟦ELSE⟧
旁白：伤病笔录按地点与时间分列。它们可以支持继续调查，但尚不足以单独证明代价转移的全部机制。
⟦/IF⟧
# CHOICE｜在溢出的代价，你准备怎样处理？
#### A｜1. 摘抄溢出代价的备案记录，和领地证词一一对应，形成完整证据链
⟦OPT|A|set:authored~c175_crown,intent~MS4g5pGY5oqE5rqi5Ye65Luj5Lu355qE5aSH5qGI6K6w5b2V77yM5ZKM6aKG5Zyw6K-B6K-N5LiA5LiA5a-55bqU77yM5b2i5oiQ5a6M5pW06K-B5o2u6ZO-,c175_pick~SCN_15_04~A⟧
#### B｜2. 思考：马雷克是否知道莱昂手记里那句反噬预言，尝试在记录里寻找线索
⟦OPT|B|set:authored~c175_crown,intent~Mi4g5oCd6ICD77ya6ams6Zu35YWL5piv5ZCm55-l6YGT6I6x5piC5omL6K6w6YeM6YKj5Y-l5Y-N5Zms6aKE6KiA77yM5bCd6K-V5Zyo6K6w5b2V6YeM5a-75om-57q_57Si,c175_pick~SCN_15_04~B⟧
#### C｜3. 若观察员在场，判断要不要隐瞒侧室这批备案的存在，不向他展示
⟦OPT|C|set:authored~c175_crown,intent~My4g6Iul6KeC5a-f5ZGY5Zyo5Zy677yM5Yik5pat6KaB5LiN6KaB6ZqQ556S5L6n5a6k6L-Z5om55aSH5qGI55qE5a2Y5Zyo77yM5LiN5ZCR5LuW5bGV56S6,c175_pick~SCN_15_04~C⟧
#### D｜4. 停止查阅，向守库人询问：历史上有没有人尝试逆转这次誓约修订
⟦OPT|D|set:authored~c175_crown,intent~NC4g5YGc5q2i5p-l6ZiF77yM5ZCR5a6I5bqT5Lq66K-i6Zeu77ya5Y6G5Y-y5LiK5pyJ5rKh5pyJ5Lq65bCd6K-V6YCG6L2s6L-Z5qyh6KqT57qm5L-u6K6i,c175_pick~SCN_15_04~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_15_04⟧

# SCENE｜时限与证据整理
⟦BG|BG_047|%E6%97%B6%E9%99%90%E4%B8%8E%E8%AF%81%E6%8D%AE%E6%95%B4%E7%90%86⟧
⟦SET|c175_scene~SCN_15_05⟧
⟦IF|cr_access_granted⟧
旁白：此刻来到时限与证据整理。地窖主室；铜灯烛芯微微变短；守库人前来提醒剩余时间；桌面堆满抄稿、残卷拓印、手记摘录、侧室备案笔记；你可以在你的线索板上补全新的一环【百年前两难抉择+代价累积反噬预言】；
⟦ELSE⟧
旁白：下一轮议事已有时限。手边材料可以整理成公开问题清单，原件调阅与证人回访另外提出申请。
⟦/IF⟧
# CHOICE｜在时限与证据整理，你准备怎样处理？
#### A｜1. 定稿偏向危机叙事，以“反噬灾难”作为辩论核心，优先争取中立贵族
⟦OPT|A|set:authored~c175_crown,intent~MS4g5a6a56i_5YGP5ZCR5Y2x5py65Y-Z5LqL77yM5Lul4oCc5Y-N5Zms54G-6Zq-4oCd5L2c5Li66L6p6K665qC45b-D77yM5LyY5YWI5LqJ5Y-W5Lit56uL6LS15peP,c175_pick~SCN_15_05~A⟧
#### B｜2. 定稿偏向公平叙事，以“代价归属不公”作为辩论核心，守住民间诉求
⟦OPT|B|set:authored~c175_crown,intent~Mi4g5a6a56i_5YGP5ZCR5YWs5bmz5Y-Z5LqL77yM5Lul4oCc5Luj5Lu35b2S5bGe5LiN5YWs4oCd5L2c5Li66L6p6K665qC45b-D77yM5a6I5L2P5rCR6Ze06K-J5rGC,c175_pick~SCN_15_05~B⟧
#### C｜3. 两套说辞都保留，辩论现场随机应变，根据马雷克的发言切换重点
⟦OPT|C|set:authored~c175_crown,intent~My4g5Lik5aWX6K-06L6e6YO95L-d55WZ77yM6L6p6K66546w5Zy66ZqP5py65bqU5Y-Y77yM5qC55o2u6ams6Zu35YWL55qE5Y-R6KiA5YiH5o2i6YeN54K5,c175_pick~SCN_15_05~C⟧
#### D｜4. 优先记下“寻找第三条路”这个目标，辩论不急于给出最终方案，只请求开启全域研讨
⟦OPT|D|set:authored~c175_crown,intent~NC4g5LyY5YWI6K6w5LiL4oCc5a-75om-56ys5LiJ5p2h6Lev4oCd6L-Z5Liq55uu5qCH77yM6L6p6K665LiN5oCl5LqO57uZ5Ye65pyA57uI5pa55qGI77yM5Y-q6K-35rGC5byA5ZCv5YWo5Z-f56CU6K6o,c175_pick~SCN_15_05~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_15_05⟧

# SCENE｜地窖之外的暗流
⟦BG|BG_048|%E5%9C%B0%E7%AA%96%E4%B9%8B%E5%A4%96%E7%9A%84%E6%9A%97%E6%B5%81⟧
⟦SET|c175_scene~SCN_15_06⟧
⟦IF|cr_access_granted⟧
旁白：这将是整场故事到目前为止最艰难的一次辩论——不再是简单的“谁篡改了文书”，而是道德、秩序、生存之间的终极对撞。
⟦ELSE⟧
旁白：各方对调查范围仍有分歧。缺少一手卷宗会影响论证的力度，已核实与待核实的部分需要在听证前说明。
⟦/IF⟧
# CHOICE｜在地窖之外的暗流，你准备怎样处理？
#### A｜1. 立刻和埃莉拉会面，向平民议会同步手记内容，提前统一民间这边的回应口径
⟦OPT|A|set:authored~c175_crown,intent~MS4g56uL5Yi75ZKM5Z-D6I6J5ouJ5Lya6Z2i77yM5ZCR5bmz5rCR6K6u5Lya5ZCM5q2l5omL6K6w5YaF5a6577yM5o-Q5YmN57uf5LiA5rCR6Ze06L-Z6L6555qE5Zue5bqU5Y-j5b6E,c175_pick~SCN_15_06~A⟧
#### B｜2. 和凯兰单独商议，准备应对马雷克那道“王族灭绝”的诘问
⟦OPT|B|set:authored~c175_crown,intent~Mi4g5ZKM5Yev5YWw5Y2V54us5ZWG6K6u77yM5YeG5aSH5bqU5a-56ams6Zu35YWL6YKj6YGT4oCc546L5peP54Gt57ud4oCd55qE6K-Y6Zeu,c175_pick~SCN_15_06~B⟧
#### C｜3. 去找罗温，摸清议事厅下一轮听证到场贵族的最新立场变化
⟦OPT|C|set:authored~c175_crown,intent~My4g5Y675om-572X5rip77yM5pG45riF6K6u5LqL5Y6F5LiL5LiA6L2u5ZCs6K-B5Yiw5Zy66LS15peP55qE5pyA5paw56uL5Zy65Y-Y5YyW,c175_pick~SCN_15_06~C⟧
#### D｜4. 暂时不联系任何人，回到住处独自复盘，打磨答辩的核心底线
⟦OPT|D|set:authored~c175_crown,intent~NC4g5pqC5pe25LiN6IGU57O75Lu75L2V5Lq677yM5Zue5Yiw5L2P5aSE54us6Ieq5aSN55uY77yM5omT56Oo562U6L6p55qE5qC45b-D5bqV57q_,c175_pick~SCN_15_06~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_15_06⟧
⟦SET|c175_ch15_fact⟧

# CHAPTER 16｜王冠天平
⟦GOAL|提出代价分担与监督方案，记录公开表决的实际结果|提出代价分担与监督方案，记录公开表决的实际结果⟧
⟦DONE|say|就已经发生的本章事件提出明确行动、边界或暂缓安排|表达本章判断|可以先澄清疑点，暂缓也是有效表达。⟧
⟦DONE|flag|c175_ch16_fact|完成本章事实交接|请先核对本章已经出现的信息。⟧
# SCENE｜听证的高台
⟦BG|BG_049|%E5%90%AC%E8%AF%81%E7%9A%84%E9%AB%98%E5%8F%B0⟧
⟦SET|c175_scene~SCN_16_01⟧
旁白：这不再是封闭议事厅里的内部投票。听证对全城公开。
旁白：马雷克放弃了“你煽动领地”的浅层指控，准备直接抛出百年前的绝境，把沉重的选择题丢给所有人。
旁白：证人团已经就位：北境矿工代表、河湾商队管事、西境部族长老，一同等候传唤。广场上的民众，有人盼着誓约变革，有人恐惧秩序崩塌。
旁白：凯兰作为王储，是这场听证里最重要的锚点。
⟦MG|g_crown_16_1|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在听证的高台，你准备怎样处理？
#### A｜调整证人出场顺序：先民生证词，再西境古誓，最后抛出莱昂手记
⟦OPT|A|set:authored~c175_crown,intent~6LCD5pW06K-B5Lq65Ye65Zy66aG65bqP77ya5YWI5rCR55Sf6K-B6K-N77yM5YaN6KW_5aKD5Y-k6KqT77yM5pyA5ZCO5oqb5Ye66I6x5piC5omL6K6w,c175_pick~SCN_16_01~A⟧
#### B｜先和凯兰简短沟通，约定在你陷入诘问僵局时，他可以适时补充发言
⟦OPT|B|set:authored~c175_crown,intent~5YWI5ZKM5Yev5YWw566A55-t5rKf6YCa77yM57qm5a6a5Zyo5L2g6Zm35YWl6K-Y6Zeu5YO15bGA5pe277yM5LuW5Y-v5Lul6YCC5pe26KGl5YWF5Y-R6KiA,c175_pick~SCN_16_01~B⟧
#### C｜私下叮嘱埃莉拉：如果局面失控，由平民议会出面稳住广场民众情绪
⟦OPT|C|set:authored~c175_crown,intent~56eB5LiL5Y-u5Zix5Z-D6I6J5ouJ77ya5aaC5p6c5bGA6Z2i5aSx5o6n77yM55Sx5bmz5rCR6K6u5Lya5Ye66Z2i56iz5L2P5bm_5Zy65rCR5LyX5oOF57uq,c175_pick~SCN_16_01~C⟧
#### D｜不做额外安排，静待书记官鸣钟，正式开启听证
⟦OPT|D|set:authored~c175_crown,intent~5LiN5YGa6aKd5aSW5a6J5o6S77yM6Z2Z5b6F5Lmm6K6w5a6Y6bij6ZKf77yM5q2j5byP5byA5ZCv5ZCs6K-B,c175_pick~SCN_16_01~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_16_01⟧

# SCENE｜马雷克的诘问
⟦BG|BG_050|%E9%A9%AC%E9%9B%B7%E5%85%8B%E7%9A%84%E8%AF%98%E9%97%AE⟧
⟦SET|c175_scene~SCN_16_02⟧
马雷克：诸位都已经听见他找到的秘密。百年之前，莱昂王子面临一个选择：要么王族独自承担王冠代价，血脉断绝，盟约破碎，四领地重回无休止战乱；要么转移代价，换取百年和平。
马雷克： 他今天告诉你们，这份转移是不公。那我要问在场所有人一个问题：如果恢复古誓，王族独担代价，凯兰殿下将首当其冲，承受魔法侵蚀，王族凋零。
马雷克：你们愿意用王储与王族的性命，换取这份‘公平’吗？
旁白：广场瞬间炸开细碎骚动。这就是马雷克准备许久的杀招。
旁白：他不否认誓约被修改，不否认百姓承受痛苦，他直接撕开选择的残酷本质——公平的代价，可能是王权崩塌、战火再起。
旁白：轮到你回应。你不能回避这个问题，回避就等于输掉整场听证。
旁白：你的回答落下，广场上的情绪会随之分化
⟦MG|g_crown_16_2|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在马雷克的诘问，你准备怎样处理？
#### A｜以反噬危机为核心答辩：旧方案注定毁灭所有人，我们必须寻找新路，而不是在两个毁灭里二选一
⟦OPT|A|set:authored~c175_crown,intent~5Lul5Y-N5Zms5Y2x5py65Li65qC45b-D562U6L6p77ya5pen5pa55qGI5rOo5a6a5q-B54Gt5omA5pyJ5Lq677yM5oiR5Lus5b-F6aG75a-75om-5paw6Lev77yM6ICM5LiN5piv5Zyo5Lik5Liq5q-B54Gt6YeM5LqM6YCJ5LiA,c175_pick~SCN_16_02~A⟧
#### B｜以公平为核心答辩：和平不能建立在持续牺牲底层之人的基础上，王族本就是誓约的立约人
⟦OPT|B|set:authored~c175_crown,intent~5Lul5YWs5bmz5Li65qC45b-D562U6L6p77ya5ZKM5bmz5LiN6IO95bu656uL5Zyo5oyB57ut54m654my5bqV5bGC5LmL5Lq655qE5Z-656GA5LiK77yM546L5peP5pys5bCx5piv6KqT57qm55qE56uL57qm5Lq6,c175_pick~SCN_16_02~B⟧
#### C｜转向证人团，传唤西境长老、北境矿工当庭讲述痛苦，用证词回应诘问
⟦OPT|C|set:authored~c175_crown,intent~6L2s5ZCR6K-B5Lq65Zui77yM5Lyg5ZSk6KW_5aKD6ZW_6ICB44CB5YyX5aKD55-_5bel5b2T5bqt6K6y6L-w55eb6Ium77yM55So6K-B6K-N5Zue5bqU6K-Y6Zeu,c175_pick~SCN_16_02~C⟧
#### D｜请求暂缓答复，邀请凯兰先行说出他作为承誓者本人的意愿
⟦OPT|D|set:authored~c175_crown,intent~6K-35rGC5pqC57yT562U5aSN77yM6YKA6K-35Yev5YWw5YWI6KGM6K-05Ye65LuW5L2c5Li65om_6KqT6ICF5pys5Lq655qE5oSP5oS_,c175_pick~SCN_16_02~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_16_02⟧

# SCENE｜天平两端的心声
⟦BG|BG_051|%E5%A4%A9%E5%B9%B3%E4%B8%A4%E7%AB%AF%E7%9A%84%E5%BF%83%E5%A3%B0⟧
⟦SET|c175_scene~SCN_16_03⟧
旁白：每一份证词，都在为你的论述增添重量。但王族老臣会抓住漏洞发难：部族口述不算律法、矿工病痛无法百分百证明来自王冠魔法、贸然改动誓约会直接动摇领地边界约束。
# CHOICE｜在天平两端的心声，你准备怎样处理？
#### A｜在凯兰发言结束后，顺势抛出你构思的全新誓约分摊框架
⟦OPT|A|set:authored~c175_crown,intent~5Zyo5Yev5YWw5Y-R6KiA57uT5p2f5ZCO77yM6aG65Yq_5oqb5Ye65L2g5p6E5oCd55qE5YWo5paw6KqT57qm5YiG5pGK5qGG5p62,c175_pick~SCN_16_03~A⟧
#### B｜先回应王族老臣的质疑，用地窖抄录的卷宗记录佐证证词效力
⟦OPT|B|set:authored~c175_crown,intent~5YWI5Zue5bqU546L5peP6ICB6Iej55qE6LSo55aR77yM55So5Zyw56qW5oqE5b2V55qE5Y235a6X6K6w5b2V5L2Q6K-B6K-B6K-N5pWI5Yqb,c175_pick~SCN_16_03~B⟧
#### C｜安抚证人，告诉他们他们的声音已经被所有人听见，不必继续承受盘问
⟦OPT|C|set:authored~c175_crown,intent~5a6J5oqa6K-B5Lq677yM5ZGK6K-J5LuW5Lus5LuW5Lus55qE5aOw6Z-z5bey57uP6KKr5omA5pyJ5Lq65ZCs6KeB77yM5LiN5b-F57un57ut5om_5Y-X55uY6Zeu,c175_pick~SCN_16_03~C⟧
#### D｜暂时收束证词环节，将话题引向“如何重构誓约”的讨论，不再纠结追责
⟦OPT|D|set:authored~c175_crown,intent~5pqC5pe25pS25p2f6K-B6K-N546v6IqC77yM5bCG6K-d6aKY5byV5ZCR4oCc5aaC5L2V6YeN5p6E6KqT57qm4oCd55qE6K6o6K6677yM5LiN5YaN57qg57uT6L-96LSj,c175_pick~SCN_16_03~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_16_03⟧

# SCENE｜新誓约的草图
⟦BG|BG_052|%E6%96%B0%E8%AA%93%E7%BA%A6%E7%9A%84%E8%8D%89%E5%9B%BE⟧
⟦SET|c175_scene~SCN_16_04⟧
旁白：不存在完美方案。你可以设计不同形式的分摊机制，每一种都有各自的短板与牺牲：
旁白：你的方案一经说出，广场、贵族席、证人团会出现截然不同的反响
# CHOICE｜在新誓约的草图，你准备怎样处理？
#### A｜提出四方自愿分担、独立监督及可中止复核的方案
⟦OPT|A|set:authored~c175_crown,intent~5o-Q5Ye65Zub5pa56Ieq5oS_5YiG5ouF44CB54us56uL55uR552j5Y-K5Y-v5Lit5q2i5aSN5qC455qE5pa55qGI,c175_pick~SCN_16_04~A,cr_shared_plan_ready⟧
#### B｜讨论王族先承担主要风险的方案，继续征询领地意见
⟦OPT|B|set:authored~c175_crown,intent~6K6o6K66546L5peP5YWI5om_5ouF5Li76KaB6aOO6Zmp55qE5pa55qGI77yM57un57ut5b6B6K-i6aKG5Zyw5oSP6KeB,c175_pick~SCN_16_04~B⟧
#### C｜暂缓定稿，补齐公开风险说明与证据
⟦OPT|C|set:authored~c175_crown,intent~5pqC57yT5a6a56i_77yM6KGl6b2Q5YWs5byA6aOO6Zmp6K-05piO5LiO6K-B5o2u,c175_pick~SCN_16_04~C⟧
#### D｜搁置改约，拒绝强迫任何个人承担尚未说明的代价
⟦OPT|D|set:authored~c175_crown,intent~5pCB572u5pS557qm77yM5ouS57ud5by66L-r5Lu75L2V5Liq5Lq65om_5ouF5bCa5pyq6K-05piO55qE5Luj5Lu3,c175_pick~SCN_16_04~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_16_04⟧

# SCENE｜表决与人心
⟦BG|BG_053|%E8%A1%A8%E5%86%B3%E4%B8%8E%E4%BA%BA%E5%BF%83⟧
⟦SET|c175_scene~SCN_16_05⟧
旁白：投票结果分四大类主线分支： ①新分摊方案通过：贵族多数接纳你的构想，启动新誓约的起草与仪式筹备；马雷克保留意见，但遵从表决结果
# CHOICE｜在表决与人心，你准备怎样处理？
#### A｜提交可复核的共同分摊、志愿承誓与外部监督方案
⟦OPT|A|set:authored~c175_crown,intent~5o-Q5Lqk5Y-v5aSN5qC455qE5YWx5ZCM5YiG5pGK44CB5b-X5oS_5om_6KqT5LiO5aSW6YOo55uR552j5pa55qGI,c175_pick~SCN_16_05~A,cr_propose_shared⟧
#### B｜承认尚未取得一致，提议继续公开协商
⟦OPT|B|set:authored~c175_crown,intent~5om_6K6k5bCa5pyq5Y-W5b6X5LiA6Ie077yM5o-Q6K6u57un57ut5YWs5byA5Y2P5ZWG,c175_pick~SCN_16_05~B,cr_propose_unresolved⟧
#### C｜暂不推动改约，保留民间记录与后续申诉
⟦OPT|C|set:authored~c175_crown,intent~5pqC5LiN5o6o5Yqo5pS557qm77yM5L-d55WZ5rCR6Ze06K6w5b2V5LiO5ZCO57ut55Sz6K-J,c175_pick~SCN_16_05~C,cr_propose_silent⟧
#### D｜支持摄政集中权力维持旧约，同时记录异议和代价
⟦OPT|D|set:authored~c175_crown,intent~5pSv5oyB5pGE5pS_6ZuG5Lit5p2D5Yqb57u05oyB5pen57qm77yM5ZCM5pe26K6w5b2V5byC6K6u5ZKM5Luj5Lu3,c175_pick~SCN_16_05~D,cr_propose_iron⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_16_05⟧

# SCENE｜黄昏的约定
⟦BG|BG_054|%E9%BB%84%E6%98%8F%E7%9A%84%E7%BA%A6%E5%AE%9A⟧
⟦SET|c175_scene~SCN_16_06⟧
旁白：听证落下帷幕，但王冠的故事远没有抵达终点。无论表决走向如何，裂痕已经公开：王城、贵族、四大领地、王族，所有人都清楚了誓约藏着百年的秘密。
旁白：马雷克不会轻易认输。就算投票通过新方案，他也会在仪式落地、条文起草的环节设置阻碍；若是他胜出，他会加紧管控档案与言论，压制所有关于誓约代价的讨论。
# CHOICE｜在黄昏的约定，你准备怎样处理？
#### A｜当晚召集起草代表，连夜启动新誓约条文撰写（变革线限定
⟦OPT|A|set:authored~c175_crown,intent~5b2T5pma5Y-s6ZuG6LW36I2J5Luj6KGo77yM6L-e5aSc5ZCv5Yqo5paw6KqT57qm5p2h5paH5pKw5YaZ77yI5Y-Y6Z2p57q_6ZmQ5a6a,c175_pick~SCN_16_06~A⟧
#### B｜和西境长老单独会面，确认部族愿意配合新仪式、提供古老魔法知识
⟦OPT|B|set:authored~c175_crown,intent~5ZKM6KW_5aKD6ZW_6ICB5Y2V54us5Lya6Z2i77yM56Gu6K6k6YOo5peP5oS_5oSP6YWN5ZCI5paw5Luq5byP44CB5o-Q5L6b5Y-k6ICB6a2U5rOV55-l6K-G,c175_pick~SCN_16_06~B⟧
#### C｜找马雷克单独谈话，试探他接下来的底线与行动
⟦OPT|C|set:authored~c175_crown,intent~5om-6ams6Zu35YWL5Y2V54us6LCI6K-d77yM6K-V5o6i5LuW5o6l5LiL5p2l55qE5bqV57q_5LiO6KGM5Yqo,c175_pick~SCN_16_06~C⟧
#### D｜和凯兰单独散步，坦诚说出你对未来的担忧与期许（浪漫/友谊分支触发
⟦OPT|D|set:authored~c175_crown,intent~5ZKM5Yev5YWw5Y2V54us5pWj5q2l77yM5Z2m6K-a6K-05Ye65L2g5a-55pyq5p2l55qE5ouF5b-n5LiO5pyf6K6477yI5rWq5ryrL-WPi-iwiuWIhuaUr-inpuWPkQ,c175_pick~SCN_16_06~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_16_06⟧
⟦SET|c175_ch16_fact⟧

# CHAPTER 17｜新誓之仪
⟦GOAL|逐项确认风险、志愿与中止权，再决定仪式是否具备条件|逐项确认风险、志愿与中止权，再决定仪式是否具备条件⟧
⟦DONE|say|就已经发生的本章事件提出明确行动、边界或暂缓安排|表达本章判断|可以先澄清疑点，暂缓也是有效表达。⟧
⟦DONE|flag|c175_ch17_fact|完成本章事实交接|请先核对本章已经出现的信息。⟧
# SCENE｜圣坛之地
⟦BG|BG_055|%E5%9C%A3%E5%9D%9B%E4%B9%8B%E5%9C%B0⟧
⟦SET|c175_scene~SCN_17_01⟧
⟦IF|cr_reform_candidate⟧
旁白：只有变革线会启动完整圣坛仪式。其余分支，场景替换为议事厅/民间据点。
旁白：祭司世代守护誓约法阵，他清楚重构纽带有多凶险。旧誓的力量缠绕百年，强行拆解、重编分摊规则，极易激起魔法震荡。
旁白：现场的证人说：纹路记得百年来流淌过的所有代价。我们不是抹去誓约，而是重新写下它承载的方式。
旁白：一旦法阵启动，就再也无法轻易退回原样。
⟦ELSE⟧
旁白：各方尚未形成启动仪式的共同授权。圣坛方案先作为待议资料保存，场地、人员和原件的实际权限分别核对。
⟦/IF⟧
⟦MG|g_crown_17_1|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在圣坛之地，你准备怎样处理？
#### A｜优先核验法阵安全，把风险排查放在条文确认之前
⟦OPT|A|set:authored~c175_crown,intent~5LyY5YWI5qC46aqM5rOV6Zi15a6J5YWo77yM5oqK6aOO6Zmp5o6S5p-l5pS-5Zyo5p2h5paH56Gu6K6k5LmL5YmN,c175_pick~SCN_17_01~A⟧
#### B｜单独和每一位领地承誓代表谈话，再次告知代价侵蚀的后果，给他们退出机会
⟦OPT|B|set:authored~c175_crown,intent~5Y2V54us5ZKM5q-P5LiA5L2N6aKG5Zyw5om_6KqT5Luj6KGo6LCI6K-d77yM5YaN5qyh5ZGK55-l5Luj5Lu35L616JqA55qE5ZCO5p6c77yM57uZ5LuW5Lus6YCA5Ye65py65Lya,c175_pick~SCN_17_01~B⟧
#### C｜同意马雷克派观察员列席，全程透明，减少后续他发难的理由
⟦OPT|C|set:authored~c175_crown,intent~5ZCM5oSP6ams6Zu35YWL5rS-6KeC5a-f5ZGY5YiX5bit77yM5YWo56iL6YCP5piO77yM5YeP5bCR5ZCO57ut5LuW5Y-R6Zq-55qE55CG55Sx,c175_pick~SCN_17_01~C⟧
#### D｜暂时封存文稿，和祭司讨论：法阵震荡失控时的紧急终止方案
⟦OPT|D|set:authored~c175_crown,intent~5pqC5pe25bCB5a2Y5paH56i_77yM5ZKM56Wt5Y-46K6o6K6677ya5rOV6Zi16ZyH6I2h5aSx5o6n5pe255qE57Sn5oCl57uI5q2i5pa55qGI,c175_pick~SCN_17_01~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_17_01⟧

# SCENE｜条文终校
⟦BG|BG_056|%E6%9D%A1%E6%96%87%E7%BB%88%E6%A0%A1⟧
⟦SET|c175_scene~SCN_17_02⟧
⟦IF|cr_reform_candidate⟧
旁白：轮换共担版本核心框架：王族与领地轮换承誓团共同承接王冠代价，设立监督议会，定期记录代价溢出病症，轮换周期固定，受伤的承誓者享有全域救治与抚恤。 每一处字句都暗藏博弈：轮换时长、议会投票权、出现溢出灾害时的处置优先权、承誓者的替补规则。
旁白：观察员的修改提案大多隐蔽：比如缩短王族轮换时长、取消领地代表的法阵监督权。你可以接纳、驳回，或是折中调整。
旁白：定稿落笔，这份文书会成为未来百年王城与领地之间的律法根基
⟦ELSE⟧
旁白：条文的已同意部分、保留意见与待补风险说明分列在案。任何草稿都不能代替尚未取得的授权。
⟦/IF⟧
⟦MG|g_crown_17_2|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在条文终校，你准备怎样处理？
#### A｜守住底线，驳回观察员带有偏向性的修改，保障领地承誓代表的权利
⟦OPT|A|set:authored~c175_crown,intent~5a6I5L2P5bqV57q_77yM6amz5Zue6KeC5a-f5ZGY5bim5pyJ5YGP5ZCR5oCn55qE5L-u5pS577yM5L-d6Zqc6aKG5Zyw5om_6KqT5Luj6KGo55qE5p2D5Yip,c175_pick~SCN_17_02~A⟧
#### B｜做有限让步，调整轮换间隔，换取摄政派系承认监督议会
⟦OPT|B|set:authored~c175_crown,intent~5YGa5pyJ6ZmQ6K6p5q2l77yM6LCD5pW06L2u5o2i6Ze06ZqU77yM5o2i5Y-W5pGE5pS_5rS-57O75om_6K6k55uR552j6K6u5Lya,c175_pick~SCN_17_02~B⟧
#### C｜重点补充危机条款，优先规避法阵爆发、大规模代价外泄的灾难
⟦OPT|C|set:authored~c175_crown,intent~6YeN54K56KGl5YWF5Y2x5py65p2h5qy-77yM5LyY5YWI6KeE6YG_5rOV6Zi154iG5Y-R44CB5aSn6KeE5qih5Luj5Lu35aSW5rOE55qE54G-6Zq-,c175_pick~SCN_17_02~C⟧
#### D｜先暂停校稿，去询问凯兰：作为王族承誓人，他对条文的底线在哪里
⟦OPT|D|set:authored~c175_crown,intent~5YWI5pqC5YGc5qCh56i_77yM5Y676K-i6Zeu5Yev5YWw77ya5L2c5Li6546L5peP5om_6KqT5Lq677yM5LuW5a-55p2h5paH55qE5bqV57q_5Zyo5ZOq6YeM,c175_pick~SCN_17_02~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_17_02⟧

# SCENE｜承誓者的心声
⟦BG|BG_057|%E6%89%BF%E8%AA%93%E8%80%85%E7%9A%84%E5%BF%83%E5%A3%B0⟧
⟦SET|c175_scene~SCN_17_03⟧
⟦IF|cr_reform_candidate⟧
旁白：他们不是王族，本不必背负王冠魔法。是听证之后，自愿站出来承担这份责任。
⟦ELSE⟧
旁白：候选人可以了解风险、申请诊疗，也可以拒绝。未逐人确认的项目仍保持待定。
⟦/IF⟧
# CHOICE｜在承誓者的心声，你准备怎样处理？
#### A｜逐项说明风险和退出条件后，请每位候选人分别确认意愿
⟦OPT|A|set:authored~c175_crown,intent~6YCQ6aG56K-05piO6aOO6Zmp5ZKM6YCA5Ye65p2h5Lu25ZCO77yM6K-35q-P5L2N5YCZ6YCJ5Lq65YiG5Yir56Gu6K6k5oSP5oS_,c175_pick~SCN_17_03~A,cr_volunteers_confirmed⟧
#### B｜延期确认，先补充诊疗和独立见证条件
⟦OPT|B|set:authored~c175_crown,intent~5bu25pyf56Gu6K6k77yM5YWI6KGl5YWF6K-K55aX5ZKM54us56uL6KeB6K-B5p2h5Lu2,c175_pick~SCN_17_03~B⟧
#### C｜暂不启动仪式，保留各方继续协商的权利
⟦OPT|C|set:authored~c175_crown,intent~5pqC5LiN5ZCv5Yqo5Luq5byP77yM5L-d55WZ5ZCE5pa557un57ut5Y2P5ZWG55qE5p2D5Yip,c175_pick~SCN_17_03~C⟧
#### D｜委托独立见证人逐人确认，同样保留拒绝与中止权
⟦OPT|D|set:authored~c175_crown,intent~5aeU5omY54us56uL6KeB6K-B5Lq66YCQ5Lq656Gu6K6k77yM5ZCM5qC35L-d55WZ5ouS57ud5LiO5Lit5q2i5p2D,c175_pick~SCN_17_03~D,cr_volunteers_confirmed⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_17_03⟧

# SCENE｜法阵启幕
⟦BG|BG_058|%E6%B3%95%E9%98%B5%E5%90%AF%E5%B9%95⟧
⟦SET|c175_scene~SCN_17_04⟧
⟦IF|cr_ceremony_ready⟧
旁白：魔力浪潮落下，新的纽带是否成型，在此一刻敲定
⟦ELSE⟧
旁白：目前不具备启动法阵的条件。工匠保存停手与复核安排，后续可以继续协商或补足验证。
⟦/IF⟧
⟦IF|cr_ceremony_ready⟧
⟦CG|CG_005|法阵启幕⟧
⟦/IF⟧
# CHOICE｜在法阵启幕，你准备怎样处理？
#### A｜仪式平稳：诵读祝祷，继续完成誓约订立流程
⟦OPT|A|set:authored~c175_crown,intent~5Luq5byP5bmz56iz77ya6K-16K-756Wd56W377yM57un57ut5a6M5oiQ6KqT57qm6K6i56uL5rWB56iL,c175_pick~SCN_17_04~A⟧
#### B｜法阵小幅震荡：配合祭司引导魔力，稳住纽带，安抚身旁承誓者
⟦OPT|B|set:authored~c175_crown,intent~5rOV6Zi15bCP5bmF6ZyH6I2h77ya6YWN5ZCI56Wt5Y-45byV5a-86a2U5Yqb77yM56iz5L2P57q95bim77yM5a6J5oqa6Lqr5peB5om_6KqT6ICF,c175_pick~SCN_17_04~B⟧
#### C｜遭遇爆发险情：选择让凯兰和王族先行吸纳冲击，保护领地代表
⟦OPT|C|set:authored~c175_crown,intent~6YGt6YGH54iG5Y-R6Zmp5oOF77ya6YCJ5oup6K6p5Yev5YWw5ZKM546L5peP5YWI6KGM5ZC457qz5Yay5Ye777yM5L-d5oqk6aKG5Zyw5Luj6KGo,c175_pick~SCN_17_04~C⟧
#### D｜险情爆发：下令祭司启动终止法阵，暂缓订立，重新复盘安全方案
⟦OPT|D|set:authored~c175_crown,intent~6Zmp5oOF54iG5Y-R77ya5LiL5Luk56Wt5Y-45ZCv5Yqo57uI5q2i5rOV6Zi177yM5pqC57yT6K6i56uL77yM6YeN5paw5aSN55uY5a6J5YWo5pa55qGI,c175_pick~SCN_17_04~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_17_04⟧

# SCENE｜誓音落定
⟦BG|BG_059|%E8%AA%93%E9%9F%B3%E8%90%BD%E5%AE%9A⟧
⟦SET|c175_scene~SCN_17_05⟧
⟦IF|cr_ceremony_ready⟧
旁白：变革线分支结果：
⟦ELSE⟧
旁白：本轮结果按实际授权与中止情况记录。没有执行的项目不会被记成已经生效的新誓。
⟦/IF⟧
# CHOICE｜在誓音落定，你准备怎样处理？
#### A｜仪式成功：当众宣读议会首份议事清单，向四方承诺监督不会落空
⟦OPT|A|set:authored~c175_crown,intent~5Luq5byP5oiQ5Yqf77ya5b2T5LyX5a6j6K-76K6u5Lya6aaW5Lu96K6u5LqL5riF5Y2V77yM5ZCR5Zub5pa55om_6K-655uR552j5LiN5Lya6JC956m6,c175_pick~SCN_17_05~A⟧
#### B｜仪式中止：和祭司、长老商定三个月后重新评估法阵，继续完善方案
⟦OPT|B|set:authored~c175_crown,intent~5Luq5byP5Lit5q2i77ya5ZKM56Wt5Y-444CB6ZW_6ICB5ZWG5a6a5LiJ5Liq5pyI5ZCO6YeN5paw6K-E5Lyw5rOV6Zi177yM57un57ut5a6M5ZaE5pa55qGI,c175_pick~SCN_17_05~B⟧
#### C｜新誓已成：和埃莉拉敲定领地伤病记录站点，立刻启动民生追踪
⟦OPT|C|set:authored~c175_crown,intent~5paw6KqT5bey5oiQ77ya5ZKM5Z-D6I6J5ouJ5pWy5a6a6aKG5Zyw5Lyk55eF6K6w5b2V56uZ54K577yM56uL5Yi75ZCv5Yqo5rCR55Sf6L-96Liq,c175_pick~SCN_17_05~C⟧
#### D｜仪式落定之后，和凯兰留在圣坛，单独交谈，确认彼此往后的同行方式
⟦OPT|D|set:authored~c175_crown,intent~5Luq5byP6JC95a6a5LmL5ZCO77yM5ZKM5Yev5YWw55WZ5Zyo5Zyj5Z2b77yM5Y2V54us5Lqk6LCI77yM56Gu6K6k5b285q2k5b6A5ZCO55qE5ZCM6KGM5pa55byP,c175_pick~SCN_17_05~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_17_05⟧

# SCENE｜长路向前
⟦BG|BG_060|%E9%95%BF%E8%B7%AF%E5%90%91%E5%89%8D⟧
⟦SET|c175_scene~SCN_17_06⟧
⟦IF|cr_route_shared_oath⟧
旁白：若是友谊线：你和凯兰成为共治的搭档，议会里彼此支撑，一同背负王冠带来的漫长责任； 若是浪漫线：在圣坛余晖之下，确认相伴的约定，往后所有风暴、所有漫长的值守，你们一同面对； 若是胶着/沉寂/铁腕线：走向对应收尾，或是长久观望，或是转入地下默默记录、等待时机。
⟦ELSE⟧
旁白：下一次议事、来信和个人会面可以各自安排。公共方案仍有分歧，也不妨碍分别说明私人来往的边界。
⟦/IF⟧
# CHOICE｜在长路向前，你准备怎样处理？
#### A｜向凯兰表达愿意建立恋爱关系，并先听他的明确答复
⟦OPT|A|set:authored~c175_crown,intent~5ZCR5Yev5YWw6KGo6L6-5oS_5oSP5bu656uL5oGL54ix5YWz57O777yM5bm25YWI5ZCs5LuW55qE5piO56Gu562U5aSN,c175_pick~SCN_17_06~A,cr_bond_propose⟧
#### B｜只保留友谊与共同工作，分别说明来往边界
⟦OPT|B|set:authored~c175_crown,intent~5Y-q5L-d55WZ5Y-L6LCK5LiO5YWx5ZCM5bel5L2c77yM5YiG5Yir6K-05piO5p2l5b6A6L6555WM,c175_pick~SCN_17_06~B,cr_bond_friend⟧
#### C｜暂缓私人关系决定，继续了解彼此
⟦OPT|C|set:authored~c175_crown,intent~5pqC57yT56eB5Lq65YWz57O75Yaz5a6a77yM57un57ut5LqG6Kej5b285q2k,c175_pick~SCN_17_06~C,cr_bond_open⟧
#### D｜保持职业距离，说明必要的公事联络范围
⟦OPT|D|set:authored~c175_crown,intent~5L-d5oyB6IGM5Lia6Led56a777yM6K-05piO5b-F6KaB55qE5YWs5LqL6IGU57uc6IyD5Zu0,c175_pick~SCN_17_06~D,cr_bond_distance⟧
# ·
⟦IF|cr_relationship_offer⟧
# CHOICE｜在凯兰明确答复之后，你是否确认这段关系？
#### A｜确认在各自职责与个人安排不被取代的前提下建立恋爱关系
⟦OPT|A|set:authored~c175_crown,intent~56Gu6K6k5Zyo5ZCE6Ieq6IGM6LSj5LiO5Liq5Lq65a6J5o6S5LiN6KKr5Y-W5Luj55qE5YmN5o-Q5LiL5bu656uL5oGL54ix5YWz57O7,c175_bond~romance⟧
#### B｜保留友谊，暂不确认恋爱关系
⟦OPT|B|set:authored~c175_crown,intent~5L-d55WZ5Y-L6LCK77yM5pqC5LiN56Gu6K6k5oGL54ix5YWz57O7,c175_bond~friend⟧
#### C｜撤回本次提议，保持职业距离
⟦OPT|C|set:authored~c175_crown,intent~5pKk5Zue5pys5qyh5o-Q6K6u77yM5L-d5oyB6IGM5Lia6Led56a7,c175_bond~distance⟧
# ·
⟦/IF⟧
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_17_06⟧
⟦SET|c175_ch17_fact⟧

# CHAPTER 18｜尾声：王冠与四方
⟦GOAL|整理所选制度路线下的记录、往来与自己的未来安排|整理所选制度路线下的记录、往来与自己的未来安排⟧
⟦DONE|say|就已经发生的本章事件提出明确行动、边界或暂缓安排|表达本章判断|可以先澄清疑点，暂缓也是有效表达。⟧
⟦DONE|flag|c175_ch18_fact|完成本章事实交接|请先核对本章已经出现的信息。⟧
# SCENE｜王城春信
⟦BG|BG_061|%E7%8E%8B%E5%9F%8E%E6%98%A5%E4%BF%A1⟧
⟦SET|c175_scene~SCN_18_01⟧
⟦IF|cr_route_shared_oath⟧
旁白：春日的信使带来四方的诊疗回报和议会复核日程，新制度仍接受各地提出修订。
⟦/IF⟧
⟦IF|cr_route_unresolved⟧
旁白：春日来信分列各方尚未接受的条款，下一轮公开议事的日期仍留有空位。
⟦/IF⟧
⟦IF|cr_route_silent_rule⟧
旁白：日常公文仍沿用旧约用语，民间寄来的伤病记录另装一袋，注明可公开与不可公开的范围。
⟦/IF⟧
⟦IF|cr_route_iron_regency⟧
旁白：王城来函收紧档案查阅手续，各地证人通过自己认可的渠道保存副本。
⟦/IF⟧
⟦MG|g_crown_18_1|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在王城春信，你准备怎样处理？
#### A｜给北境村落回信，告知医者队伍将在半月之内抵达（共治/沉寂线
⟦OPT|A|set:authored~c175_crown,intent~57uZ5YyX5aKD5p2R6JC95Zue5L-h77yM5ZGK55-l5Yy76ICF6Zif5LyN5bCG5Zyo5Y2K5pyI5LmL5YaF5oq16L6-77yI5YWx5rK7L-ayieWvgue6vw,c175_pick~SCN_18_01~A⟧
#### B｜在议事纪要上批注，提出下一轮会商优先调整轮换时长（共治/胶着线
⟦OPT|B|set:authored~c175_crown,intent~5Zyo6K6u5LqL57qq6KaB5LiK5om55rOo77yM5o-Q5Ye65LiL5LiA6L2u5Lya5ZWG5LyY5YWI6LCD5pW06L2u5o2i5pe26ZW_77yI5YWx5rK7L-iDtuedgOe6vw,c175_pick~SCN_18_01~B⟧
#### C｜将一份关键证词抄本交由信使，秘密送往西境部族（沉寂/铁腕线
⟦OPT|C|set:authored~c175_crown,intent~5bCG5LiA5Lu95YWz6ZSu6K-B6K-N5oqE5pys5Lqk55Sx5L-h5L2_77yM56eY5a-G6YCB5b6A6KW_5aKD6YOo5peP77yI5rKJ5a-CL-mTgeiFlee6vw,c175_pick~SCN_18_01~C⟧
#### D｜合上全部卷宗，邀约凯兰一同登上塔楼露台
⟦OPT|D|set:authored~c175_crown,intent~5ZCI5LiK5YWo6YOo5Y235a6X77yM6YKA57qm5Yev5YWw5LiA5ZCM55m75LiK5aGU5qW86Zyy5Y-w,c175_pick~SCN_18_01~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_18_01⟧

# SCENE｜旧人的去向
⟦BG|BG_062|%E6%97%A7%E4%BA%BA%E7%9A%84%E5%8E%BB%E5%90%91⟧
⟦SET|c175_scene~SCN_18_02⟧
⟦IF|cr_route_shared_oath⟧
旁白：凯兰、埃莉拉与各方代表分别公开下一季的职责和问责范围，合作不再只依赖私人信任。
⟦/IF⟧
⟦IF|cr_route_unresolved⟧
旁白：凯兰继续参加议事，埃莉拉保留异议。对人的来往与对制度的判断可以分别谈清。
⟦/IF⟧
⟦IF|cr_route_silent_rule⟧
旁白：熟悉的同伴回到各自的工作岗位，愿意保持联系的人留下可以撤回的往来安排。
⟦/IF⟧
⟦IF|cr_route_iron_regency⟧
旁白：公开会面受到限制，各方仍有自己的责任与风险，谁愿意继续通信须由本人确认。
⟦/IF⟧
⟦MG|g_crown_18_2|可跳过的现场核对；不代替正式判断和亲密同意⟧
# CHOICE｜在旧人的去向，你准备怎样处理？
#### A｜找到马雷克，和他做一次平静、不带敌意的简短交谈（共治线限定
⟦OPT|A|set:authored~c175_crown,intent~5om-5Yiw6ams6Zu35YWL77yM5ZKM5LuW5YGa5LiA5qyh5bmz6Z2Z44CB5LiN5bim5pWM5oSP55qE566A55-t5Lqk6LCI77yI5YWx5rK757q_6ZmQ5a6a,c175_pick~SCN_18_02~A⟧
#### B｜传信给埃莉拉，确认下一轮民间伤病普查的时间
⟦OPT|B|set:authored~c175_crown,intent~5Lyg5L-h57uZ5Z-D6I6J5ouJ77yM56Gu6K6k5LiL5LiA6L2u5rCR6Ze05Lyk55eF5pmu5p-l55qE5pe26Ze0,c175_pick~SCN_18_02~B⟧
#### C｜和凯兰并肩眺望原野，回应他方才的话语（羁绊分支锁定
⟦OPT|C|set:authored~c175_crown,intent~5ZKM5Yev5YWw5bm26IKp55y65pyb5Y6f6YeO77yM5Zue5bqU5LuW5pa55omN55qE6K-d6K-t77yI576B57uK5YiG5pSv6ZSB5a6a,c175_pick~SCN_18_02~C⟧
#### D｜不主动见任何人，独自留在露台消化所有结局
⟦OPT|D|set:authored~c175_crown,intent~5LiN5Li75Yqo6KeB5Lu75L2V5Lq677yM54us6Ieq55WZ5Zyo6Zyy5Y-w5raI5YyW5omA5pyJ57uT5bGA,c175_pick~SCN_18_02~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_18_02⟧

# SCENE｜留给后世的书页
⟦BG|BG_063|%E7%95%99%E7%BB%99%E5%90%8E%E4%B8%96%E7%9A%84%E4%B9%A6%E9%A1%B5⟧
⟦SET|c175_scene~SCN_18_03⟧
旁白：空白书页、原始证词和已经核对的卷宗分别放在案上。手记可以侧重分担、警示、客观记录，也可以暂不落笔；尚未证实的内容仍留空。
# CHOICE｜在留给后世的书页，你准备怎样处理？
#### A｜手记以“分担”为核心落笔，记录新誓的责任与风险（共治线推荐
⟦OPT|A|set:authored~c175_crown,intent~5omL6K6w5Lul4oCc5YiG5ouF4oCd5Li65qC45b-D6JC956yU77yM6K6w5b2V5paw6KqT55qE6LSj5Lu75LiO6aOO6Zmp77yI5YWx5rK757q_5o6o6I2Q,c175_pick~SCN_18_03~A⟧
#### B｜手记以“警示”为核心落笔，记下反噬的预言，提醒后人不可轻视魔法代价
⟦OPT|B|set:authored~c175_crown,intent~5omL6K6w5Lul4oCc6K2m56S64oCd5Li65qC45b-D6JC956yU77yM6K6w5LiL5Y-N5Zms55qE6aKE6KiA77yM5o-Q6YaS5ZCO5Lq65LiN5Y-v6L276KeG6a2U5rOV5Luj5Lu3,c175_pick~SCN_18_03~B⟧
#### C｜只客观记录全部始末，不加个人评判，把判断交给未来
⟦OPT|C|set:authored~c175_crown,intent~5Y-q5a6i6KeC6K6w5b2V5YWo6YOo5aeL5pyr77yM5LiN5Yqg5Liq5Lq66K-E5Yik77yM5oqK5Yik5pat5Lqk57uZ5pyq5p2l,c175_pick~SCN_18_03~C⟧
#### D｜停笔，不再撰写手记，让故事留在亲历者的记忆之中
⟦OPT|D|set:authored~c175_crown,intent~5YGc56yU77yM5LiN5YaN5pKw5YaZ5omL6K6w77yM6K6p5pWF5LqL55WZ5Zyo5Lqy5Y6G6ICF55qE6K6w5b-G5LmL5Lit,c175_pick~SCN_18_03~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_18_03⟧

# SCENE｜终章：天平恒在
⟦BG|BG_064|%E7%BB%88%E7%AB%A0%EF%BC%9A%E5%A4%A9%E5%B9%B3%E6%81%92%E5%9C%A8⟧
⟦SET|c175_scene~SCN_18_04⟧
⟦IF|cr_route_shared_oath⟧
旁白：新誓已生效，代价不再被藏进领地。王族、四方承誓者与平民代表共同监督；侵蚀并未消失，诊疗、复核和中止权仍需长期维护。
⟦/IF⟧
⟦IF|cr_route_unresolved⟧
旁白：公开辩论仍在继续，协议尚未落地。证词与异议各自留存；谁都不能把尚未取得的同意写成已经完成的改革。
⟦/IF⟧
⟦IF|cr_route_silent_rule⟧
旁白：旧秩序继续运转。民间书信与地方记录保存了已经核实的事实，等待下一次能够公开追问王冠代价的机会。
⟦/IF⟧
⟦IF|cr_route_iron_regency⟧
旁白：摄政派集中权力，王城限制档案与公开讨论。独立记录仍保存在各地，亲历者可以决定如何保护证词与自己的生活。
⟦/IF⟧
旁白：眼前仍有可以整理的记录与往来安排；职业、友谊、恋爱和去留分别由你说明。
# CHOICE｜在终章：天平恒在，你准备怎样处理？
#### A｜收下结局定格，故事完整结束，回到标题界面
⟦OPT|A|set:authored~c175_crown,intent~5pS25LiL57uT5bGA5a6a5qC877yM5pWF5LqL5a6M5pW057uT5p2f77yM5Zue5Yiw5qCH6aKY55WM6Z2i,c175_pick~SCN_18_04~A⟧
#### B｜存档当前进度，保留这个结局，开启二周目，尝试别的选择分支
⟦OPT|B|set:authored~c175_crown,intent~5a2Y5qGj5b2T5YmN6L-b5bqm77yM5L-d55WZ6L-Z5Liq57uT5bGA77yM5byA5ZCv5LqM5ZGo55uu77yM5bCd6K-V5Yir55qE6YCJ5oup5YiG5pSv,c175_pick~SCN_18_04~B⟧
#### C｜翻阅人物总录，回看一路遇见的所有人
⟦OPT|C|set:authored~c175_crown,intent~57-76ZiF5Lq654mp5oC75b2V77yM5Zue55yL5LiA6Lev6YGH6KeB55qE5omA5pyJ5Lq6,c175_pick~SCN_18_04~C⟧
#### D｜写下一句属于你自己的收尾寄语
⟦OPT|D|set:authored~c175_crown,intent~5YaZ5LiL5LiA5Y-l5bGe5LqO5L2g6Ieq5bex55qE5pS25bC-5a-E6K-t,c175_pick~SCN_18_04~D⟧
# ·
⟦FREE|可以追问、提出行动或拒绝；准备好再明确说继续。⟧
⟦SET|c175_complete~SCN_18_04⟧
⟦SET|c175_ch18_fact⟧