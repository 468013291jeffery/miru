# 下一站，別替我決定


⟦CHAR|诺亚|m|36|m1|36歲，美國人，修車師、共同養育女兒的父親|寬肩、深金短髮、靛藍工裝；有話少、替人多做一步的習慣，學會先問|%E8%AB%BE%E4%BA%9E⟧
⟦CHAR|马特奥|m|30|m1|30歲，墨西哥人，紀錄片攝影師|黑捲髮、暖棕皮膚、舊帆布夾克；爭取真實鏡頭，也願意為不拍付出代價|%E9%A6%AC%E7%89%B9%E5%A5%A7⟧
⟦CHAR|贾斯珀|m|28|m1|28歲，愛爾蘭人，巡演貝斯手兼音響維修|銅棕碎髮、黑絲絨演出夾克；拿幽默遮住失約史，開始給出具體日程|%E8%B3%88%E6%96%AF%E7%8F%80⟧
⟦CHAR|西拉斯|m|34|m1|34歲，加拿大人，山地誌願救援員兼林業技術員|深褐寸發、橄欖綠防雨衣；擅長讓別人停下，自己也得學著交班|%E8%A5%BF%E6%8B%89%E6%96%AF⟧
⟦CHAR|朱利安|m|37|m1|37歲，法國人，海岸渡船船長|黑髮帶少許灰、藏藍防風短外套；習慣靠班表掌控生活，學會給改期和重逢留餘地|%E6%9C%B1%E5%88%A9%E5%AE%89⟧
⟦CHAR|艾达|f|58|f1|58歲，美國人，受訪者與社區檔案志願者|銀髮、紅色雨衣；保留撤回與再授權的權利|%E8%89%BE%E9%81%94⟧

# CHAPTER 1｜舊車只租單程
⟦ORIENT|bg⟧
⟦SET|native_v2,authored~dont-pick-my-next-stop-v1⟧

⟦GOAL|確認上路條件並保住十七號社區電臺的交付機會|確認上路條件並保住十七號社區電臺的交付機會⟧
⟦DONE|say|玩家對路費與乘車邊界提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|road_c01_fact|完成事實核驗|⟧

# SCENE｜租車棚·加州外緣
⟦BG|bg_road_c01s01|%E7%A7%9F%E8%BB%8A%E6%A3%9A%C2%B7%E5%8A%A0%E5%B7%9E%E5%A4%96%E7%B7%A3⟧
⟦TIME|%E7%AC%AC1%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧

诺亚：“你訂的是海景。合同沒說海在哪一邊。”
旁白：你是艾薇，29歲，獨立電臺主持人。
旁白：姨媽留下了一車口述錄音。你答應主持十七號電臺最後一期直播。
旁白：週日晚八點前，獲授權的錄音才能趕上電臺告別直播。


⟦MG|g_road_c01_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜維修坑
⟦BG|bg_road_c01s02|%E7%B6%AD%E4%BF%AE%E5%9D%91⟧
⟦TIME|%E7%AC%AC1%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

诺亚：“換胎會晚走兩小時。舊胎我不會簽字放行。”
旁白：你的預算夠換胎和第一夜住宿，留不出第二筆大開支。
诺亚：“我去鹽谷給女兒送東西。如果你願意，可以分擔油費。”
# CHOICE｜路費與乘車邊界
#### A｜換胎並接受諾亞分攤至鹽谷
旁白：分攤保住一晚住宿費，同行範圍只到鹽谷。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~5o2i6IOO5bm25o6l5Y-X6K-65Lqa5YiG5pGK6Iez55uQ6LC3,share_noah⟧
#### B｜換胎並自付，按各自路線到鹽谷
旁白：住宿改為合規營地，諾亞保留自己的車與行程。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~5o2i6IOO5bm26Ieq5LuY77yM5oyJ5ZCE6Ieq6Lev57q_5Yiw55uQ6LC3,solo_first⟧
⟦SET|journey_group~share_noah~solo_first⟧
# ·

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜舊便利站
⟦BG|bg_road_c01s03|%E8%88%8A%E4%BE%BF%E5%88%A9%E7%AB%99⟧
⟦TIME|%E7%AC%AC1%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

旁白：新胎裝好。櫃檯上有一張受訪者寄來的撤回單。
诺亚：“所以這車真正值錢的，是後備箱那堆塑料？”
旁白：撤回單的編號在褪色處斷掉，下一站鹽谷有人留了底聯。
⟦SET|road_c01_fact⟧


⟦MG|g_road_c01_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 2｜追上來的修車人

⟦GOAL|確認錄音歸屬和撤回請求|確認錄音歸屬和撤回請求⟧
⟦DONE|say|玩家對撤回單與原錄音提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|road_c02_fact|完成事實核驗|⟧

# SCENE｜鹽谷加油站
⟦BG|bg_road_c02s01|%E9%B9%BD%E8%B0%B7%E5%8A%A0%E6%B2%B9%E7%AB%99⟧
⟦TIME|%E7%AC%AC2%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|share_noah⟧
旁白：分攤保住一晚住宿費，同行範圍只到鹽谷。
⟦/IF⟧
⟦IF|solo_first⟧
旁白：住宿改為合規營地，諾亞保留自己的車與行程。
⟦/IF⟧

诺亚：“我追的是賬本。這本簽了字，得交給你。”
旁白：他從修車鋪趕到約好的公共站點，先把賬本交給你。
旁白：撤回單編號指向一盤母女錄音。


⟦MG|g_road_c02_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜露天球場
⟦BG|bg_road_c02s02|%E9%9C%B2%E5%A4%A9%E7%90%83%E5%A0%B4⟧
⟦TIME|%E7%AC%AC2%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

旁白：諾亞把鞋遞給女兒，又把遲到原因告訴她。
诺亚：“以前我都說路太遠。今天確實是我出發太晚。”
旁白：他轉身去赴家人的約，把回城時刻寫在自己的手機上。

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜舊郵務所
⟦BG|bg_road_c02s03|%E8%88%8A%E9%83%B5%E5%8B%99%E6%89%80⟧
⟦TIME|%E7%AC%AC2%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

艾达：“我撤回我的聲音，也得通知我女兒。我們倆都簽過。”
# CHOICE｜撤回單與原錄音
#### A｜封存涉事原件並請母女分別確認
旁白：艾達簽下撤回回執，未獲授權的部分從節目單剔除。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~5bCB5a2Y5raJ5LqL5Y6f5Lu25bm26K-35q-N5aWz5YiG5Yir56Gu6K6k,ada_signed⟧
#### B｜整盤先退出節目，另徵艾達的新訪談
旁白：舊聲帶保持封存，新訪談須另外簽署播出授權。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~5pW055uY5YWI6YCA5Ye66IqC55uu77yM5Y-m5b6B6Im-6L6-55qE5paw6K6_6LCI,ada_new⟧
⟦SET|journey_group~ada_signed~ada_new⟧
# ·
旁白：艾達同意給出編號，等女兒另行回覆。
旁白：封存那段錄音後，檔案表還剩一處監護記錄缺頁。
⟦SET|road_c02_fact⟧
⟦CG|hl_road_02|半疊授權單和紅色封存袋放在空櫃檯上⟧


⟦MG|g_road_c02_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 3｜他在追一班沒有他的車

⟦GOAL|為暴風雨前的路線換乘核實訊息|為暴風雨前的路線換乘核實訊息⟧
⟦DONE|say|玩家對核驗封路的依據提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|road_c03_fact|完成事實核驗|⟧

# SCENE｜戈壁候車站
⟦BG|bg_road_c03s01|%E6%88%88%E5%A3%81%E5%80%99%E8%BB%8A%E7%AB%99⟧
⟦TIME|%E7%AC%AC3%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧

马特奥：“我錯過一班車。它甚至不是我買票的那班。”
旁白：他是自由紀錄片攝影師，下一站約好了拍縣集市。
旁白：現場巴士剛停運，你的車有空位，但他的攝影需要單獨授權。
# CHOICE｜核驗封路的依據
#### A｜允許馬特奧同行，只授權拍風景
旁白：他把鏡頭朝窗外，私人語音和車牌退出拍攝範圍。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~5YWB6K646ams54m55aWl5ZCM6KGM77yM5Y-q5o6I5p2D5ouN6aOO5pmv,landscape_only⟧
#### B｜接受分開抵達並交換公開路況
旁白：馬特奧搭獲准運營的集市車輛，你先完成路線核驗。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~5o6l5Y-X5YiG5byA5oq16L6-5bm25Lqk5o2i5YWs5byA6Lev5Ya1,mateo_separate⟧
⟦SET|journey_group~landscape_only~mateo_separate⟧
# ·


⟦MG|g_road_c03_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜風暴公告欄
⟦BG|bg_road_c03s02|%E9%A2%A8%E6%9A%B4%E5%85%AC%E5%91%8A%E6%AC%84⟧
⟦TIME|%E7%AC%AC3%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

马特奥：“河床近路會更上鏡。可它今天已經封了。”
旁白：繞行多四十分鐘，縣集市還來得及趕上尾聲。
旁白：兩份告示中只有一份印著更新時刻。

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜縣集市卸貨口
⟦BG|bg_road_c03s03|%E7%B8%A3%E9%9B%86%E5%B8%82%E5%8D%B8%E8%B2%A8%E5%8F%A3⟧
⟦TIME|%E7%AC%AC3%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

马特奥：“這趟素材可以只有一隻氣球。它表現力已經夠了。”
旁白：工作人員確認封路仍有效，並蓋下路線核驗章。
旁白：臨時廣播讓所有攤主查找失聯的接駁車。
⟦SET|road_c03_fact⟧


⟦MG|g_road_c03_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 4｜先放下相機

⟦GOAL|確認失聯接駁車人數並協助安全交接|確認失聯接駁車人數並協助安全交接⟧
⟦DONE|say|玩家對救援證據與隱私提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|road_c04_fact|完成事實核驗|⟧

# SCENE｜縣集市服務檯
⟦BG|bg_road_c04s01|%E7%B8%A3%E9%9B%86%E5%B8%82%E6%9C%8D%E5%8B%99%E6%AA%AF⟧
⟦TIME|%E7%AC%AC4%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|landscape_only⟧
旁白：他把鏡頭朝窗外，私人語音和車牌退出拍攝範圍。
⟦/IF⟧
⟦IF|mateo_separate⟧
旁白：馬特奧搭獲准運營的集市車輛，你先完成路線核驗。
⟦/IF⟧

旁白：雨帶吞沒了接駁車最後報告的位置。
马特奥：“我拍到了它進東門。但那是半小時前。”
旁白：服務檯需要最後可驗證的位置和人數，不需要猜測。


⟦MG|g_road_c04_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜體育館轉運點
⟦BG|bg_road_c04s02|%E9%AB%94%E8%82%B2%E9%A4%A8%E8%BD%89%E9%81%8B%E9%BB%9E⟧
⟦TIME|%E7%AC%AC4%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

旁白：清點表缺了一位帶助行器的乘客。
# CHOICE｜救援證據與隱私
#### A｜請馬特奧提供畫面時間，公開只用救援訊息
旁白：交接僅採用時間證據，私人鏡頭留在本地。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~6K-36ams54m55aWl5o-Q5L6b55S76Z2i5pe26Ze077yM5YWs5byA5Y-q55So5pWR5o-05L-h5oGv,mateo_credit⟧
#### B｜要求所有畫面封存，用名單與廣播完成交接
旁白：人數由轉運站複核，攝影素材封存待授權。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~6KaB5rGC5omA5pyJ55S76Z2i5bCB5a2Y77yM55So5ZCN5Y2V5LiO5bm_5pKt5a6M5oiQ5Lqk5o6l,mateo_private⟧
⟦SET|journey_group~mateo_credit~mateo_private⟧
# ·
马特奥：“我拿燈。你核對名單。相機留在包裡。”
旁白：乘客從另一個入口到達，名字經工作人員確認。

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜暖棚
⟦BG|bg_road_c04s03|%E6%9A%96%E6%A3%9A⟧
⟦TIME|%E7%AC%AC4%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

马特奥：“我喜歡你認真聽。別誤會，我也喜歡你挑我的毛病。”
旁白：他舉起掌心示意問候，等你決定碰杯還是隻點頭。
旁白：工作人員指出一份未經許可上傳的口述史節選。
⟦SET|road_c04_fact⟧
⟦CG|hl_road_04|兩杯熱湯在桌面留下溼圓環⟧


⟦MG|g_road_c04_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 5｜失物認領處的貝斯手

⟦GOAL|修好備用播放器並追查誤傳來源|修好備用播放器並追查誤傳來源⟧
⟦DONE|say|玩家對裝置維修與取證提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|road_c05_fact|完成事實核驗|⟧

# SCENE｜沙漠餐車
⟦BG|bg_road_c05s01|%E6%B2%99%E6%BC%A0%E9%A4%90%E8%BB%8A⟧
⟦TIME|%E7%AC%AC5%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧

贾斯珀：“如果是來認領我的人生，請出示兩寸照片。”
旁白：他是巡演樂手，能修老音響，不能替你籤錄音授權。
旁白：兩臺播放器裡，只有備用機能夠離線複製。


⟦MG|g_road_c05_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜汽車旅館洗衣房
⟦BG|bg_road_c05s02|%E6%B1%BD%E8%BB%8A%E6%97%85%E9%A4%A8%E6%B4%97%E8%A1%A3%E6%88%BF⟧
⟦TIME|%E7%AC%AC5%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

旁白：賈斯珀從自己的演出裝置上借出接頭。
贾斯珀：“我借的是接頭。你下次見我不欠一首情歌。”
旁白：修好的機器播放出與網傳完全不同的後半句話。
# CHOICE｜裝置維修與取證
#### A｜請他共同籤維修記錄並保留原始錄音
旁白：裝置維修可追溯，賈斯珀得到明確的技術署名。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~6K-35LuW5YWx5ZCM562-57u05L-u6K6w5b2V5bm25L-d55WZ5Y6f5aeL5b2V6Z-z,jasper_worker⟧
#### B｜用獨立檢測複核，邀請他保留私人邀約
旁白：證據由檢測員核對，邀約和資料交接分開。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~55So54us56uL5qOA5rWL5aSN5qC477yM6YKA6K-35LuW5L-d55WZ56eB5Lq66YKA57qm,jasper_date⟧
⟦SET|journey_group~jasper_worker~jasper_date⟧
# ·

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜露天停車位
⟦BG|bg_road_c05s03|%E9%9C%B2%E5%A4%A9%E5%81%9C%E8%BB%8A%E4%BD%8D⟧
⟦TIME|%E7%AC%AC5%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

旁白：誤傳來自宣傳商發給地方活動的試聽片，並非你的檔案原件。
贾斯珀：“我今晚去河谷演出。如果你想聽，門票可以自己買。”
旁白：活動主辦方要求明天開場前交一份可核查的來源說明。
⟦SET|road_c05_fact⟧


⟦MG|g_road_c05_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 6｜點歌只收一枚硬幣

⟦GOAL|決定該不該在演出現場澄清和重新徵集|決定該不該在演出現場澄清和重新徵集⟧
⟦DONE|say|玩家對澄清的公開範圍提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|road_c06_fact|完成事實核驗|⟧

# SCENE｜河谷露天舞臺
⟦BG|bg_road_c06s01|%E6%B2%B3%E8%B0%B7%E9%9C%B2%E5%A4%A9%E8%88%9E%E8%87%BA⟧
⟦TIME|%E7%AC%AC6%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|mateo_credit⟧
旁白：交接僅採用時間證據，私人鏡頭留在本地。
⟦/IF⟧
⟦IF|mateo_private⟧
旁白：人數由轉運站複核，攝影素材封存待授權。
⟦/IF⟧

贾斯珀：“有人點了分手歌。點歌機說請先投幣。”
马特奥：“我來了。攝影授權我在入口另外核過，沒帶你的片段。”
旁白：兩人在同一場活動有各自工作，你可以拒絕共同出鏡。


⟦MG|g_road_c06_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜主辦方側臺
⟦BG|bg_road_c06s02|%E4%B8%BB%E8%BE%A6%E6%96%B9%E5%81%B4%E8%87%BA⟧
⟦TIME|%E7%AC%AC6%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

旁白：主辦方願意撤下誤傳，也願意播一段授權澄清。
贾斯珀：“我能把音樂停一分鐘。臺詞我不會替你寫。”
旁白：有人來交一段新口述，要求只匿名播出。
# CHOICE｜澄清的公開範圍
#### A｜公開只講誤傳來源與更正，不播放私人錄音
旁白：勘誤進入現場廣播，匿名新內容待授權複核。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~5YWs5byA5Y-q6K6y6K-v5Lyg5p2l5rqQ5LiO5pu05q2j77yM5LiN5pKt5pS-56eB5Lq65b2V6Z-z,live_correction⟧
#### B｜要求書面撤稿，保留演出的原有節目
旁白：主辦方在入口書面更正，錄音繼續離線處理。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~6KaB5rGC5Lmm6Z2i5pKk56i_77yM5L-d55WZ5ryU5Ye655qE5Y6f5pyJ6IqC55uu,quiet_correction⟧
⟦SET|journey_group~live_correction~quiet_correction⟧
# ·

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜空點唱亭
⟦BG|bg_road_c06s03|%E7%A9%BA%E9%BB%9E%E5%94%B1%E4%BA%AD⟧
⟦TIME|%E7%AC%AC6%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

贾斯珀：“我明天還得趕下一城。想想看，你願不願意讓我回來？”
旁白：主辦方簽收勘誤，署名和匿名要求分別寫入表格。
旁白：一張收據顯示，電臺的舊鐵橋段已暫停通行。
⟦SET|road_c06_fact⟧


⟦MG|g_road_c06_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 7｜夜裡沒有捷徑

⟦GOAL|在公開替代路線上安排山區同行和休整|在公開替代路線上安排山區同行和休整⟧
⟦DONE|say|玩家對停靠與休息提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|road_c07_fact|完成事實核驗|⟧

# SCENE｜林線服務站
⟦BG|bg_road_c07s01|%E6%9E%97%E7%B7%9A%E6%9C%8D%E5%8B%99%E7%AB%99⟧
⟦TIME|%E7%AC%AC7%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧

西拉斯：“我是志願救援員。地圖上那道虛線不是捷徑。”
旁白：他要去山口交救援物資，你的路線與他重合四十公里。
旁白：強風將至，公共臨時棲身點比露營地可靠。


⟦MG|g_road_c07_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜山路停車帶
⟦BG|bg_road_c07s02|%E5%B1%B1%E8%B7%AF%E5%81%9C%E8%BB%8A%E5%B8%B6⟧
⟦TIME|%E7%AC%AC7%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

西拉斯：“你可以累。把這個說出來也不會扣分。”
旁白：你有條件換班，也可以暫停等公共接駁。
旁白：你總說自己只是順路，可檔案箱上的新劃痕你每道都認得。
# CHOICE｜停靠與休息
#### A｜接受分段同行並設兩次休息
旁白：行程拆分並分別留有退出與休息時間。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~5o6l5Y-X5YiG5q615ZCM6KGM5bm26K6-5Lik5qyh5LyR5oGv,silas_drive⟧
#### B｜共同等公共接駁並保留私人空間
旁白：棲身點留出獨立休息位，次日走核驗後的官方接駁。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~5YWx5ZCM562J5YWs5YWx5o6l6amz5bm25L-d55WZ56eB5Lq656m66Ze0,silas_wait⟧
⟦SET|journey_group~silas_drive~silas_wait⟧
# ·

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜公用暖屋
⟦BG|bg_road_c07s03|%E5%85%AC%E7%94%A8%E6%9A%96%E5%B1%8B⟧
⟦TIME|%E7%AC%AC7%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

旁白：替代路線已由值班員核驗。
西拉斯：“我今晚交物資，有空的話我想和你喝杯不帶任務的茶。”
旁白：值班表顯示前方橋面封閉，繞行名單裡有諾亞的車。
⟦SET|road_c07_fact⟧


⟦MG|g_road_c07_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 8｜第二次看見紅皮卡

⟦GOAL|在受阻山路上重新分配車位與物資|在受阻山路上重新分配車位與物資⟧
⟦DONE|say|玩家對車位與疏散分工提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|road_c08_fact|完成事實核驗|⟧

# SCENE｜山霧路障
⟦BG|bg_road_c08s01|%E5%B1%B1%E9%9C%A7%E8%B7%AF%E9%9A%9C⟧
⟦TIME|%E7%AC%AC8%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|silas_drive⟧
旁白：行程拆分並分別留有退出與休息時間。
⟦/IF⟧
⟦IF|silas_wait⟧
旁白：棲身點留出獨立休息位，次日走核驗後的官方接駁。
⟦/IF⟧

诺亚：“我來送零件。上一回我忘了問，這次你需要什麼？”
西拉斯：“我們有四個座位。後面隊伍有五個人。”
旁白：有一位行動受限者必須上第一輛有扶手的車。


⟦MG|g_road_c08_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜公路疏散櫃檯
⟦BG|bg_road_c08s02|%E5%85%AC%E8%B7%AF%E7%96%8F%E6%95%A3%E6%AB%83%E6%AA%AF⟧
⟦TIME|%E7%AC%AC8%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

旁白：一輛車能先走，一輛車要等確認。
西拉斯：“普通物資可以放下。不能讓人靠擠進去證明自己輕。”
旁白：官方接駁確認十分鐘後補來第二趟。
# CHOICE｜車位與疏散分工
#### A｜自己跟第二趟並留在站點辦理交接
旁白：諾亞先送配件，你在留守點拿到遲到乘客的簽收憑證。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~6Ieq5bex6Lef56ys5LqM6Laf5bm255WZ5Zyo56uZ54K55Yqe55CG5Lqk5o6l,cross_noah_wait⟧
#### B｜隨頭車核對落點，授權站員辦第二趟
旁白：諾亞與西拉斯在兩端換崗，你先記錄接收站的無障礙條件。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~6ZqP5aS06L2m5qC45a-56JC954K577yM5o6I5p2D56uZ5ZGY5Yqe56ys5LqM6Laf,cross_noah_first⟧
⟦SET|journey_group~cross_noah_wait~cross_noah_first⟧
# ·

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜高處避險點
⟦BG|bg_road_c08s03|%E9%AB%98%E8%99%95%E9%81%BF%E9%9A%AA%E9%BB%9E⟧
⟦TIME|%E7%AC%AC8%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

诺亚：“如果我再找你，我會先問。不是因為你總需要修車。”
旁白：乘客和物資已經按批准車位清點。
旁白：諾亞帶來的紙質地圖顯示，末站一段海堤舊線被改作步行道。
⟦SET|road_c08_fact⟧
⟦CG|hl_road_08|水浸道路在遠處，露營燈落在半開的車窗上⟧


⟦MG|g_road_c08_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 9｜停航的船長也得走路

⟦GOAL|確認海堤路線並安排停航後的同行|確認海堤路線並安排停航後的同行⟧
⟦DONE|say|玩家對高堤路線與交接提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|road_c09_fact|完成事實核驗|⟧

# SCENE｜海堤鎮小碼頭
⟦BG|bg_road_c09s01|%E6%B5%B7%E5%A0%A4%E9%8E%AE%E5%B0%8F%E7%A2%BC%E9%A0%AD⟧
⟦TIME|%E7%AC%AC9%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧

朱利安：“訂婚包船取消了。花沒領到退款。”
旁白：朱利安是海岸渡船船長。封港後，他要步行送還沿線託運物品。
旁白：寄存櫃裡還有碼頭工人補錄的口述帶，領取窗口一小時後關閉。


⟦MG|g_road_c09_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜碼頭空餐館
⟦BG|bg_road_c09s02|%E7%A2%BC%E9%A0%AD%E7%A9%BA%E9%A4%90%E9%A4%A8⟧
⟦TIME|%E7%AC%AC9%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

旁白：低堤的舊便橋已封，值班員在圖上標出高堤步道。
朱利安：“一起走的話，我照搬貨的速度。你覺得慢，可以明說。”
# CHOICE｜高堤路線與交接
#### A｜接受朱利安同行，到高堤寄存點取帶
旁白：朱利安推託運車與你同行，沿途可聊他為何回到渡口。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~5o6l5Y-X5pyx5Yip5a6J5ZCM6KGM77yM5Yiw6auY5aCk5a-E5a2Y54K55Y-W5bim,jules_walk⟧
#### B｜獨立走高堤，與他約定影院交接
旁白：你先核驗採訪意願，朱利安按時把未開封的錄音帶帶到影院。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~54us56uL6LWw6auY5aCk77yM5LiO5LuW57qm5a6a5b2x6Zmi5Lqk5o6l,jules_meet⟧
⟦SET|journey_group~jules_walk~jules_meet⟧
# ·
旁白：你的節目還有一處空白，等一位願意開口的碼頭工人。

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜海堤步行入口
⟦BG|bg_road_c09s03|%E6%B5%B7%E5%A0%A4%E6%AD%A5%E8%A1%8C%E5%85%A5%E5%8F%A3⟧
⟦TIME|%E7%AC%AC9%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

旁白：公開步道與寄存窗口已核驗。
朱利安：“以前我只負責準點。直到有人告訴我，準點也有把人落下的時候。”
旁白：汽車影院今晚要試播碼頭舊錄音，朱利安來交那盤託運帶。
⟦SET|road_c09_fact⟧


⟦MG|g_road_c09_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 10｜五分鐘放映

⟦GOAL|解決偷拍疑雲並決定試映對象|解決偷拍疑雲並決定試映對象⟧
⟦DONE|say|玩家對試映授權提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|road_c10_fact|完成事實核驗|⟧

# SCENE｜汽車影院入口
⟦BG|bg_road_c10s01|%E6%B1%BD%E8%BB%8A%E5%BD%B1%E9%99%A2%E5%85%A5%E5%8F%A3⟧
⟦TIME|%E7%AC%AC10%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|jules_walk⟧
旁白：朱利安推託運車與你同行，沿途可聊他為何回到渡口。
⟦/IF⟧
⟦IF|jules_meet⟧
旁白：你先核驗採訪意願，朱利安按時把未開封的錄音帶帶到影院。
⟦/IF⟧

旁白：朱利安來交託運錄音。你在影院門口再次撞見了馬特奧。
马特奥：“不是你在暖棚那段。我今天來交氣球的片子。”
朱利安：“要看原始拍攝清單，你完全有資格。”


⟦MG|g_road_c10_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜放映室
⟦BG|bg_road_c10s02|%E6%94%BE%E6%98%A0%E5%AE%A4⟧
⟦TIME|%E7%AC%AC10%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

旁白：原始日誌能證明現場片段不是出自他的裝置。
马特奥：“你可以不信我說的，信這份記錄。”
旁白：試映機已經預留了五分鐘，可邀請授權作者，也可閉門複核。
# CHOICE｜試映授權
#### A｜邀請受訪者參加匿名試聽並接收回饋
旁白：新音軌在小範圍試聽，許可與意見逐項記錄。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~6YKA6K-35Y-X6K6_6ICF5Y-C5Yqg5Yy_5ZCN6K-V5ZCs5bm25o6l5pS25Y-N6aaI,small_screening⟧
#### B｜閉門技術複核，向受訪者發送摘要
旁白：公開面進一步收窄，錄音持有者收到可撤回的摘要。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~6Zet6Zeo5oqA5pyv5aSN5qC477yM5ZCR5Y-X6K6_6ICF5Y-R6YCB5pGY6KaB,closed_screening⟧
⟦SET|journey_group~small_screening~closed_screening⟧
# ·

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜空銀幕下
⟦BG|bg_road_c10s03|%E7%A9%BA%E9%8A%80%E5%B9%95%E4%B8%8B⟧
⟦TIME|%E7%AC%AC10%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

朱利安：“明早我會來收空箱。想多見你一次，是另一件事。”
旁白：碼頭工人確認錄音內容及播出範圍。宣傳商撤下未授權的節選。
旁白：來電提示十七號電臺那晚只剩一次短時播出機會。
⟦SET|road_c10_fact⟧
⟦CG|hl_road_10|雨後車位線把兩人隔出舒服的距離⟧


⟦MG|g_road_c10_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 11｜五個人在同一間餐館

⟦GOAL|處理一次真實的交叉重逢與關係邊界|處理一次真實的交叉重逢與關係邊界⟧
⟦DONE|say|玩家對告別及聯繫界限提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|road_c11_fact|完成事實核驗|⟧

# SCENE｜公路餐館門口
⟦BG|bg_road_c11s01|%E5%85%AC%E8%B7%AF%E9%A4%90%E9%A4%A8%E9%96%80%E5%8F%A3⟧
⟦TIME|%E7%AC%AC11%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|live_correction⟧
旁白：勘誤進入現場廣播，匿名新內容待授權複核。
⟦/IF⟧
⟦IF|quiet_correction⟧
旁白：主辦方在入口書面更正，錄音繼續離線處理。
⟦/IF⟧

旁白：諾亞來還裝備，馬特奧來赴試映，賈斯珀來做電臺演出。
贾斯珀：“我以為拼桌可以分賬。原來碰巧也要分開解釋。”
旁白：五個行程在同一個集合點有了重合，卻各有目的。


⟦MG|g_road_c11_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜角落長桌
⟦BG|bg_road_c11s02|%E8%A7%92%E8%90%BD%E9%95%B7%E6%A1%8C⟧
⟦TIME|%E7%AC%AC11%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

西拉斯：“道路訊息先講完。我下一班再值勤，今晚不用當英雄。”
朱利安：“交接簽完了。現在可以點一道不會在甲板上滑走的菜。”
旁白：你可留下聊天、選擇一人散步，或先去安排最後一段路。
# CHOICE｜告別及聯繫界限
#### A｜定下共同聚餐邊界和以後單獨聯繫規則
旁白：每個人收到同樣的聯繫規則，私人邀約仍可單獨接受或拒絕。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~5a6a5LiL5YWx5ZCM6IGa6aSQ6L6555WM5ZKM5Lul5ZCO5Y2V54us6IGU57O76KeE5YiZ,table_boundary⟧
#### B｜選一位談清興趣或拒絕，其餘保持開放
旁白：引擎記錄你指定對象的真實意願，聚餐其他人無額外承諾。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~6YCJ5LiA5L2N6LCI5riF5YW06Laj5oiW5ouS57ud77yM5YW25L2Z5L-d5oyB5byA5pS-,one_talk⟧
⟦SET|journey_group~table_boundary~one_talk⟧
# ·

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜餐館公共露臺
⟦BG|bg_road_c11s03|%E9%A4%90%E9%A4%A8%E5%85%AC%E5%85%B1%E9%9C%B2%E8%87%BA⟧
⟦TIME|%E7%AC%AC11%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

诺亚：“大家都可以有問題。艾薇可以今天一個都不答。”
旁白：同行清單和私人意願被明確分開。
旁白：一條緊急氣象通知砍掉了半小時通行窗口。
⟦SET|road_c11_fact⟧


⟦MG|g_road_c11_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 12｜夜路追的是信號

⟦GOAL|讓授權母帶和獨立副本安全抵達|讓授權母帶和獨立副本安全抵達⟧
⟦DONE|say|玩家對運輸或遠程交接提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|road_c12_fact|完成事實核驗|⟧

# SCENE｜潮溼的維修停靠區
⟦BG|bg_road_c12s01|%E6%BD%AE%E6%BA%BC%E7%9A%84%E7%B6%AD%E4%BF%AE%E5%81%9C%E9%9D%A0%E5%8D%80⟧
⟦TIME|%E7%AC%AC12%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|cross_noah_wait⟧
旁白：諾亞先送配件，你在留守點拿到遲到乘客的簽收憑證。
⟦/IF⟧
⟦IF|cross_noah_first⟧
旁白：諾亞與西拉斯在兩端換崗，你先記錄接收站的無障礙條件。
⟦/IF⟧

旁白：直接路況轉紅，廣播窗口仍在。
诺亚：“我可以把副本帶到另一端。有指定交接點就行。”
西拉斯：“追進封路沒有價值。準時需要兩條合法路線。”


⟦MG|g_road_c12_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜山脊服務區
⟦BG|bg_road_c12s02|%E5%B1%B1%E8%84%8A%E6%9C%8D%E5%8B%99%E5%8D%80⟧
⟦TIME|%E7%AC%AC12%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

马特奥：“收到，你在哪兒才需要我去，別讓我猜。”
贾斯珀：“電臺借到舊播放器。我們缺的是你確認的那份清單。”
旁白：前方休息站有穩定線路，實體交接可以推遲。

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜公共通訊站
⟦BG|bg_road_c12s03|%E5%85%AC%E5%85%B1%E9%80%9A%E8%A8%8A%E7%AB%99⟧
⟦TIME|%E7%AC%AC12%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

旁白：獲准播出的素材版號與授權書已經對應。
朱利安：“現在能證明交的是哪一份。要先交副本，還是你自己帶過去？”
# CHOICE｜運輸或遠程交接
#### A｜遠程交付授權副本，保留當面交還原件
旁白：電臺先收到可播副本，原件由你帶至次日返還。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~6L-c56iL5Lqk5LuY5o6I5p2D5Ymv5pys77yM5L-d55WZ5b2T6Z2i5Lqk6L-Y5Y6f5Lu2,remote_master⟧
#### B｜分站交接並由自己帶到最後一程
旁白：地方接駁車交回一個密封箱，站務員核驗簽收。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~5YiG56uZ5Lqk5o6l5bm255Sx6Ieq5bex5bim5Yiw5pyA5ZCO5LiA56iL,hand_master⟧
⟦SET|journey_group~remote_master~hand_master⟧
# ·
旁白：導播打來電話，請你報出自己主持的節目名稱。
⟦SET|road_c12_fact⟧
⟦CG|hl_road_12|帶時間的簽收和授權版本擺成兩排⟧


⟦MG|g_road_c12_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 13｜車窗外開始有海

⟦GOAL|選擇你自己的節目和職業落點|選擇你自己的節目和職業落點⟧
⟦DONE|say|玩家對自己的工作方向提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|road_c13_fact|完成事實核驗|⟧

# SCENE｜海邊停車帶
⟦BG|bg_road_c13s01|%E6%B5%B7%E9%82%8A%E5%81%9C%E8%BB%8A%E5%B8%B6⟧
⟦TIME|%E7%AC%AC13%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|ada_signed⟧
旁白：艾達簽下撤回回執，未獲授權的部分從節目單剔除。
⟦/IF⟧
⟦IF|ada_new⟧
旁白：舊聲帶保持封存，新訪談須另外簽署播出授權。
⟦/IF⟧

艾达：“你姨媽說要沿線留些聲音。誰說只有悲傷才是真的？”
旁白：艾達的授權結果已按你第二章的處理記錄生效。
诺亚：“我回鹽谷。你還準備走多遠，可以不跟我同步。”


⟦MG|g_road_c13_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜電臺製作間
⟦BG|bg_road_c13s02|%E9%9B%BB%E8%87%BA%E8%A3%BD%E4%BD%9C%E9%96%93⟧
⟦TIME|%E7%AC%AC13%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

旁白：臺長提供駐站主持席，也接受獨立巡迴節目提案。
贾斯珀：“沒我的歌，片尾也能成立。想要的話，我們談價格。”
马特奥：“下一部能不能合作，等你知道自己想拍什麼再問。”

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜海堤臺階
⟦BG|bg_road_c13s03|%E6%B5%B7%E5%A0%A4%E8%87%BA%E9%9A%8E⟧
⟦TIME|%E7%AC%AC13%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

西拉斯：“今晚我有自己的班。以後也希望你有你的行程。”
朱利安：“我有固定航班。你主持哪裡的節目，由你來排。咱們再對日曆。”
旁白：職業意向各有代價，電臺明天會等你親口作答。
# CHOICE｜自己的工作方向
#### A｜申請駐站主持並獨立製作，明確署名和預算
旁白：試用邀約入檔，保留作者署名和外部合作權。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~55Sz6K-36am756uZ5Li75oyB5bm254us56uL5Yi25L2c77yM5piO56Gu572y5ZCN5ZKM6aKE566X,career_station⟧
#### B｜提出巡迴項目或休整計劃，保留節目權利
旁白：巡迴提案或休整時段按玩家明確意願記錄，無額外合同義務。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~5o-Q5Ye65beh5Zue6aG555uu5oiW5LyR5pW06K6h5YiS77yM5L-d55WZ6IqC55uu5p2D5Yip,career_open⟧
⟦SET|journey_group~career_station~career_open⟧
# ·
⟦SET|road_c13_fact⟧


⟦MG|g_road_c13_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 14｜十七號直播

⟦GOAL|過最終授權複核並決定如何公開那段旅程|過最終授權複核並決定如何公開那段旅程⟧
⟦DONE|say|玩家對播出方式提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|road_c14_fact|完成事實核驗|⟧

# SCENE｜十七號候播室
⟦BG|bg_road_c14s01|%E5%8D%81%E4%B8%83%E8%99%9F%E5%80%99%E6%92%AD%E5%AE%A4⟧
⟦TIME|%E7%AC%AC14%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|remote_master⟧
旁白：電臺先收到可播副本，原件由你帶至次日返還。
⟦/IF⟧
⟦IF|hand_master⟧
旁白：地方接駁車交回一個密封箱，站務員核驗簽收。
⟦/IF⟧

旁白：未同意公開的聲音都已經離開播出清單。
艾达：“可以留下路聲。關車門那一下，我聽著像我女兒回家。”
旁白：導播備好兩條獲授權音軌。你可以先試麥，或請艾達確認讀名順序。


⟦MG|g_road_c14_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜舊電臺直播間
⟦BG|bg_road_c14s02|%E8%88%8A%E9%9B%BB%E8%87%BA%E7%9B%B4%E6%92%AD%E9%96%93⟧
⟦TIME|%E7%AC%AC14%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

贾斯珀：“還有十秒。沒人欠全國聽眾一個私生活預告。”
旁白：導播亮起手勢，請你報出片名和受訪者同意的署名。
# CHOICE｜播出方式
#### A｜用自述串聯節目，私事留在雙方約定範圍
旁白：播出含你的公開自述，未公開的關係繼續保持私人。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~55So6Ieq6L-w5Liy6IGU6IqC55uu77yM56eB5LqL55WZ5Zyo5Y-M5pa557qm5a6a6IyD5Zu0,public_voice⟧
#### B｜以沿線聲音收束，不用自述
旁白：播出使用受訪者授權與環境音，你仍以主持兼製作人的身份署名。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~5Lul5rK_57q_5aOw6Z-z5pS25p2f77yM5LiN55So6Ieq6L-w,quiet_voice⟧
⟦SET|journey_group~public_voice~quiet_voice⟧
# ·
旁白：你可用一段自述開場，也可簡短報題後把時間留給沿線居民。

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜電臺外的觀海人行道
⟦BG|bg_road_c14s03|%E9%9B%BB%E8%87%BA%E5%A4%96%E7%9A%84%E8%A7%80%E6%B5%B7%E4%BA%BA%E8%A1%8C%E9%81%93⟧
⟦TIME|%E7%AC%AC14%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

旁白：短時段播出完成，電臺保留下一輪公開製作招募。
马特奥：“我花了那麼多路費，結果最想記住的是沒拍的五分鐘。”
旁白：你可以先確定自己去哪兒，再決定要不要約誰同行。
⟦SET|road_c14_fact⟧
⟦CG|hl_road_14|五條去向不同的路分別亮起一段⟧


⟦MG|g_road_c14_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 15｜明天走哪條路

⟦GOAL|完成公開承諾並選擇下一程同行方式|完成公開承諾並選擇下一程同行方式⟧
⟦DONE|say|玩家對邀約對象或獨行安排提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|road_c15_fact|完成事實核驗|⟧

# SCENE｜電臺交接門廳
⟦BG|bg_road_c15s01|%E9%9B%BB%E8%87%BA%E4%BA%A4%E6%8E%A5%E9%96%80%E5%BB%B3⟧
⟦TIME|%E7%AC%AC15%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|career_station⟧
旁白：試用邀約入檔，保留作者署名和外部合作權。
⟦/IF⟧
⟦IF|career_open⟧
旁白：巡迴提案或休整時段按玩家明確意願記錄，無額外合同義務。
⟦/IF⟧

旁白：所有應返還的原件都已有簽收進度。
艾达：“我收的是我的聲音。你的聲音你自己留好。”
旁白：駐站邀約或獨立計劃按第十三章的明確選擇確認。


⟦MG|g_road_c15_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜海岸交叉口
⟦BG|bg_road_c15s02|%E6%B5%B7%E5%B2%B8%E4%BA%A4%E5%8F%89%E5%8F%A3⟧
⟦TIME|%E7%AC%AC15%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

旁白：你可以約一位說清下一次見面，也可以先走。
朱利安：“你只需要回答你願意回答的那部分。”
旁白：車都停著。沒有人會替你把行李搬到另一輛車。
# CHOICE｜邀約對象或獨行安排
#### A｜明確邀約一位男主並討論彼此行程
旁白：被點名者先回應意願。雙方確認後進入對應尾聲。
⟦OPT|A|set:authored~dont-pick-my-next-stop-v1,intent~5piO56Gu6YKA57qm5LiA5L2N55S35Li75bm26K6o6K665b285q2k6KGM56iL,road_romance_intent⟧
#### B｜先獨行或保持開放，說明各自聯繫邊界
旁白：各自離開或約定以後再見，職業結局按既有選擇生效。
⟦OPT|B|set:authored~dont-pick-my-next-stop-v1,intent~5YWI54us6KGM5oiW5L-d5oyB5byA5pS-77yM6K-05piO5ZCE6Ieq6IGU57O76L6555WM,road_own_way⟧
⟦SET|journey_group~road_romance_intent~road_own_way⟧
# ·

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜清晨海堤
⟦BG|bg_road_c15s03|%E6%B8%85%E6%99%A8%E6%B5%B7%E5%A0%A4⟧
⟦TIME|%E7%AC%AC15%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

旁白：路邊電臺開始重播節目，音量很輕。
艾达：“地圖不必先摺好。走到下一個路口再看也行。”
旁白：你在自己的車票背面留出下一站的空白。
⟦SET|road_c15_fact⟧
⟦CG|hl_road_15|一張捏皺的紙質地圖和初照亮的海岸⟧

⟦MG|g_road_c15_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦SET|journey_ending_offer⟧
⟦FREE|請點名希望繼續瞭解的人、暫緩關係，或選擇獨行；關係與學業職業分別結算。⟧