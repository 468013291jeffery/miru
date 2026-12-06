# 先救世界，再和你約會
⟦CHAR|托尼|m|44|m1|唯一戀愛男主；發明家、鋼鐵俠|深棕短髮，棕眼，修整鬍鬚，眼下有熬夜細紋；工作穿黑T與深色長褲，正式場合深色定製西裝；戰甲紅金配色，傷痕隨劇情記錄，不跨場消失。|%E6%89%98%E5%B0%BC⟧
⟦CHAR|佩珀|f|40|f1|斯塔克工業負責人；女主的職業盟友|淺棕偏紅的整潔長髮，清醒銳利的神情；象牙白襯衫、深藍或黑色利落套裝，功能明確的腕錶。|%E4%BD%A9%E7%8F%80⟧
⟦CHAR|娜塔莎|f|33|f1|現場取證與撤離協調；可靠朋友|紅棕髮束起，觀察細緻，黑灰功能外套與輕便裝備；傷情、武器攜帶與任務一致。|%E5%A8%9C%E5%A1%94%E8%8E%8E⟧
⟦CHAR|史蒂夫|m|32|m1|地面救援與公共信任；非戀愛隊友|淺金棕短髮，藍眼，端正結實；藍色救援作戰服，盾牌與任務一致。|%E5%8F%B2%E8%92%82%E5%A4%AB⟧
⟦CHAR|索尔|m|1000|m1|異界協助與體力救援；非戀愛隊友|金髮、藍眼、短鬍鬚，魁梧；深色阿斯加德護甲，紅披風；日常穿簡單深色衣物。|%E7%B4%A2%E7%88%BE⟧
⟦CHAR|布鲁斯|m|45|m1|能量建模與交叉複核；非戀愛隊友|棕色略亂短髮，神情疲倦；低飽和襯衫、針織外套、深色長褲。|%E5%B8%83%E9%AD%AF%E6%96%AF⟧
⟦CHAR|罗德|m|45|m1|空中救援指揮；非戀愛隊友|深色皮膚，短髮，目光沉穩；軍用飛行服，戰爭機器裝甲按任務出現。|%E7%BE%85%E5%BE%B7⟧
⟦CHAR|斯特兰奇|m|41|m1|魔法邊界顧問；非戀愛隊友|深發，兩鬢微白，短鬚；深藍法師衣，紅色懸浮斗篷，手部舊傷保留。|%E6%96%AF%E7%89%B9%E8%98%AD%E5%A5%87⟧
⟦CHAR|洛基|m|1000|m1|受監督證人與有限協作者；非戀愛隊友|黑色向後梳的中長髮，淺色眼睛，瘦高；黑綠長外套，金色細節剋制。|%E6%B4%9B%E5%9F%BA⟧
⟦CHAR|弗瑞|m|55|m1|聯合取證與訊息保全；非戀愛隊友|深色皮膚，獨眼眼罩，深色長外套，動作節制。|%E5%BC%97%E7%91%9E⟧
⟦CHAR|维尔|f|42|f1|原創主要對手；燈塔基金會執行主任|黑色齊頜短髮，棕眼，右眉一條細舊疤；灰白利落套裝，平底鞋，佩戴普通救援紀念章。|%E7%B6%AD%E7%88%BE⟧
⟦CHAR|星期五|f|30|f1|裝置助手，非真人|僅以裝置光點出現，不生成真人臉|%E6%98%9F%E6%9C%9F%E4%BA%94⟧

# CHAPTER 1｜咖啡先違反了物理學
⟦ORIENT|bg⟧
⟦SET|native_v2,authored~save-world-then-dinner-v1⟧
⟦GOAL|確認異常來源，決定如何讓托尼安全落地|確認異常來源，決定如何讓托尼安全落地⟧
⟦DONE|say|指出一種可驗證的異常，或提出一種保護現場人員的辦法|表達判斷與邊界|旁白：對方把當前記錄留在你看得見的位置，等你說明準備如何處理。⟧
⟦DONE|flag|c01_fact|核實本章事實|旁白：兩份互不依賴的現場記錄被並列保留，結論仍需要逐項核對。⟧

# SCENE｜斯塔克大廈訪客廳
⟦BG|bg_c01s01|%E6%96%AF%E5%A1%94%E5%85%8B%E5%A4%A7%E5%BB%88%E8%A8%AA%E5%AE%A2%E5%BB%B3⟧
⟦TIME|08%3A10⟧
旁白：你的訪客證剛印好，咖啡便從杯口倒著飛了出去。
旁白：半副戰甲穿過天花板，托尼本人留在下面。
托尼：“初次見面。我通常不從這個角度招聘。”
旁白：接待臺邊緣浮出一道藍色裂縫。
旁白：地上的安全繩和牆邊的隔離開關都在伸手可及處。
托尼：“博士，先救我，還是先救你的咖啡？”
# CHOICE｜斯塔克大廈訪客廳的當前決定
#### A｜先穩定隔離區，再處理被困人員
旁白：隔離帶升起，維修機械臂開始承受託尼的重量。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI56iz5a6a6ZqU56a75Yy677yM5YaN5aSE55CG6KKr5Zuw5Lq65ZGY,c01s01_a⟧
#### B｜先用現場繩索協助托尼，再保留異常樣本
旁白：救援繩掛上固定環，一枚凝固的咖啡滴被收入樣品盒。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI55So546w5Zy657uz57Si5Y2P5Yqp5omY5bC877yM5YaN5L-d55WZ5byC5bi45qC35pys⟧
# ·
⟦CG|hl_01|托尼與半副戰甲懸在接待廳，咖啡凝在半空，獨立救援工具進入視野⟧

# SCENE｜訪客廳檢修臺
⟦BG|bg_c01s02|%E8%A8%AA%E5%AE%A2%E5%BB%B3%E6%AA%A2%E4%BF%AE%E8%87%BA⟧
⟦TIME|08%3A18⟧
⟦IF|c01s01_a⟧
旁白：隔離帶升起，維修機械臂開始承受託尼的重量。
⟦ELSE⟧
旁白：救援繩掛上固定環，一枚凝固的咖啡滴被收入樣品盒。
⟦/IF⟧
旁白：檢修臺的燈亮起，托尼終於把雙腳放回地面。
星期五：“訪客保險不覆蓋天花板。”
托尼：“把它歸類為歡迎儀式。”
旁白：護臂上有焦痕，接待臺卻向內結了一層霜。
旁白：托尼把掃描器推到你面前，掃描器的確認燈仍在閃爍。
托尼：“你覺得誰在對我們撒謊，熱量還是空間？”
# CHOICE｜訪客廳檢修臺的當前決定
#### A｜核對原始測量，區分溫度與空間效應
旁白：兩條掃描記錄並列保留，異常不再被算進戰甲故障。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5qC45a-55Y6f5aeL5rWL6YeP77yM5Yy65YiG5rip5bqm5LiO56m66Ze05pWI5bqU,c01s02_a⟧
#### B｜要求換獨立儀器複測，先排除斯塔克裝置偏差
旁白：一臺離線儀表被接入，舊裝置的結論被標為未核實。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~6KaB5rGC5o2i54us56uL5Luq5Zmo5aSN5rWL77yM5YWI5o6S6Zmk5pav5aGU5YWL6K6-5aSH5YGP5beu⟧
# ·

# SCENE｜大廈材料分析室
⟦BG|bg_c01s03|%E5%A4%A7%E5%BB%88%E6%9D%90%E6%96%99%E5%88%86%E6%9E%90%E5%AE%A4⟧
⟦TIME|08%3A40⟧
⟦IF|c01s02_a⟧
旁白：兩條掃描記錄並列保留，異常不再被算進戰甲故障。
⟦ELSE⟧
旁白：一臺離線儀表被接入，舊裝置的結論被標為未核實。
⟦/IF⟧
旁白：隔離箱裡的碎片在沒有電源時仍閃了一下。
旁白：兩臺互不聯網的儀表同時記錄到相位倒流。
托尼：“好吧，宇宙沒有針對我的品牌。”
旁白：樣本里混著一枚救援裝置的舊式定位齒。
旁白：他把自己的簽名授權撤下，留出並列簽署欄。
托尼：“你要先查裝置，還是先查把它送來的人？”
⟦SET|c01_fact⟧
⟦MG|g_save_world_then_dinner_v1_c01_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜大廈材料分析室的當前決定
#### A｜以樣本來源為調查入口
旁白：定位齒編號被送交裝置檔案室，來源鏈開始建立。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5Lul5qC35pys5p2l5rqQ5Li66LCD5p-l5YWl5Y-j,c01s03_a⟧
#### B｜以投遞流程為調查入口
旁白：訪客投遞錄像獲得保全，記錄中的空白時段被圈出。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5Lul5oqV6YCS5rWB56iL5Li66LCD5p-l5YWl5Y-j⟧
# ·

# SCENE｜分析室觀察窗
⟦BG|bg_c01s04|%E5%88%86%E6%9E%90%E5%AE%A4%E8%A7%80%E5%AF%9F%E7%AA%97⟧
⟦TIME|09%3A00⟧
⟦IF|c01s03_a⟧
旁白：定位齒編號被送交裝置檔案室，來源鏈開始建立。
⟦ELSE⟧
旁白：訪客投遞錄像獲得保全，記錄中的空白時段被圈出。
⟦/IF⟧
⟦IF|c01_fact⟧
⟦/IF⟧
旁白：佩珀帶來的文件沒有保密期限，先寫了你的退出權。
佩珀：“我負責公司。你不需要先討好他。”
托尼：“我剛把天花板賠給她。”
旁白：窗外，一輛停著的汽車緩緩離開地面。
旁白：佩珀把臨時調查權限放到你面前。
佩珀：“你願意以獨立顧問，還是聯合負責人加入？”
⟦MG|g_save_world_then_dinner_v1_c01_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜分析室觀察窗的當前決定
#### A｜保留獨立顧問身份，接受有限現場授權
旁白：合同只開放樣本與現場權限，研究歸屬仍在你名下。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5L-d55WZ54us56uL6aG-6Zeu6Lqr5Lu977yM5o6l5Y-X5pyJ6ZmQ546w5Zy65o6I5p2D,c01s04_a⟧
#### B｜接受聯合負責人職責，但要求決策權與審計權對等
旁白：調查令增加雙人審籤，托尼的帳戶不再能單方覆蓋你的意見。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5o6l5Y-X6IGU5ZCI6LSf6LSj5Lq66IGM6LSj77yM5L2G6KaB5rGC5Yaz562W5p2D5LiO5a6h6K6h5p2D5a-5562J⟧
# ·
旁白：窗外第二輛無人汽車的影子，停在了同一個高度。



# CHAPTER 2｜億萬富翁也要寫會議紀要
⟦GOAL|建立合作邊界，辨認異常與救援網路的聯繫|建立合作邊界，辨認異常與救援網路的聯繫⟧
⟦DONE|say|說明自己的專業邊界、訊息權限或救援優先原則|表達判斷與邊界|旁白：對方把當前記錄留在你看得見的位置，等你說明準備如何處理。⟧
⟦DONE|flag|c02_fact|核實本章事實|旁白：兩份互不依賴的現場記錄被並列保留，結論仍需要逐項核對。⟧

# SCENE｜大廈聯合實驗室
⟦BG|bg_c02s01|%E5%A4%A7%E5%BB%88%E8%81%AF%E5%90%88%E5%AF%A6%E9%A9%97%E5%AE%A4⟧
⟦TIME|10%3A00⟧
⟦IF|c01s04_a⟧
旁白：合同只開放樣本與現場權限，研究歸屬仍在你名下。
⟦ELSE⟧
旁白：調查令增加雙人審籤，托尼的帳戶不再能單方覆蓋你的意見。
⟦/IF⟧
旁白：一個小時後，聯合實驗室的兩張椅子並排擺好。
旁白：托尼把寫著“禁止摸”的工具箱轉向自己。
托尼：“這是針對我。法務要求字體再大一點。”
旁白：佩珀核對你的帳戶，沒有沿用他的私人權限。
旁白：牆上同時亮起五個異常求救座標。
佩珀：“現場判斷衝突時，你要怎樣留住異議？”
# CHOICE｜大廈聯合實驗室的當前決定
#### A｜要求雙向記錄異議，重大風險必須複核
旁白：一份雙籤審查記錄被建立，反對意見不能被後臺抹去。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~6KaB5rGC5Y-M5ZCR6K6w5b2V5byC6K6u77yM6YeN5aSn6aOO6Zmp5b-F6aG75aSN5qC4,c02s01_a⟧
#### B｜要求現場負責人先行救援，事後公開依據與責任
旁白：臨時指揮流程增加救援例外，授權範圍與追責人同步登記。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~6KaB5rGC546w5Zy66LSf6LSj5Lq65YWI6KGM5pWR5o-077yM5LqL5ZCO5YWs5byA5L6d5o2u5LiO6LSj5Lu7⟧
# ·

# SCENE｜戰甲測試間
⟦BG|bg_c02s02|%E6%88%B0%E7%94%B2%E6%B8%AC%E8%A9%A6%E9%96%93⟧
⟦TIME|10%3A35⟧
⟦IF|c02s01_a⟧
旁白：一份雙籤審查記錄被建立，反對意見不能被後臺抹去。
⟦ELSE⟧
旁白：臨時指揮流程增加救援例外，授權範圍與追責人同步登記。
⟦/IF⟧
旁白：羅德在防護線外，手裡拿著一份被折過的測試報告。
罗德：“他的可靠性很好。嘴除外。”
托尼：“我們簽了停火協議，詹姆斯。”
旁白：測試臂在移動到新座標時，忽然回到原位。
旁白：星期五沒有收到任何遠程命令。
罗德：“先查路徑，還是先查目的地？”
# CHOICE｜戰甲測試間的當前決定
#### A｜用固定目的地改變路徑，檢驗回跳規律
旁白：三條不同路線都回跳，目的地被確認是共同條件。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~55So5Zu65a6a55uu55qE5Zyw5pS55Y-Y6Lev5b6E77yM5qOA6aqM5Zue6Lez6KeE5b6L,c02s02_a⟧
#### B｜用固定路徑改變目的地，尋找失效範圍
旁白：只有標記過的終點回跳，測試範圍縮小到救援座標庫。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~55So5Zu65a6a6Lev5b6E5pS55Y-Y55uu55qE5Zyw77yM5a-75om-5aSx5pWI6IyD5Zu0⟧
# ·

# SCENE｜救援網路展廳
⟦BG|bg_c02s03|%E6%95%91%E6%8F%B4%E7%B6%B2%E8%B7%AF%E5%B1%95%E5%BB%B3⟧
⟦TIME|11%3A10⟧
⟦IF|c02s02_a⟧
旁白：三條不同路線都回跳，目的地被確認是共同條件。
⟦ELSE⟧
旁白：只有標記過的終點回跳，測試範圍縮小到救援座標庫。
⟦/IF⟧
旁白：展廳裡的便攜核心與樣本中的定位齒完全吻合。
旁白：燈塔原本用於把撤離通道接到臨時安全區。
佩珀：“項目執行主任是瑟莉婭·維爾。”
托尼：“她救過很多人。我簽過它的預算。”
旁白：一份未經兩人批准的全球擴容單浮上螢幕。
佩珀：“先叫停擴容，還是先保住現有撤離通道？”
⟦SET|c02_fact⟧
⟦MG|g_save_world_then_dinner_v1_c02_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜救援網路展廳的當前決定
#### A｜凍結新增部署，保留正在救人的舊節點
旁白：擴容端口被隔離，現有通道繼續接受獨立監測。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5Ya757uT5paw5aKe6YOo572y77yM5L-d55WZ5q2j5Zyo5pWR5Lq655qE5pen6IqC54K5,c02s03_a⟧
#### B｜讓現有節點進入人工接管，再逐一撤下新模塊
旁白：控制台轉入人類值守，現場支援名單隨之增加。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~6K6p546w5pyJ6IqC54K56L-b5YWl5Lq65bel5o6l566h77yM5YaN6YCQ5LiA5pKk5LiL5paw5qih5Z2X⟧
# ·

# SCENE｜大廈補給間
⟦BG|bg_c02s04|%E5%A4%A7%E5%BB%88%E8%A3%9C%E7%B5%A6%E9%96%93⟧
⟦TIME|11%3A40⟧
⟦IF|c02s03_a⟧
旁白：擴容端口被隔離，現有通道繼續接受獨立監測。
⟦ELSE⟧
旁白：控制台轉入人類值守，現場支援名單隨之增加。
⟦/IF⟧
⟦IF|c02_fact⟧
⟦/IF⟧
旁白：補給間只剩兩份沒有署名的三明治。
旁白：托尼把其中一份推到桌子另一端。
托尼：“你可以批評方案，別順便餓死。”
旁白：他自己的餐盒仍沒打開。
旁白：地鐵調度中心傳來第一份人員失蹤報告。
托尼：“我們先帶什麼去，檢測裝置還是備用座標器？”
⟦MG|g_save_world_then_dinner_v1_c02_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜大廈補給間的當前決定
#### A｜帶檢測裝置與離線地圖，避免繼續依賴可疑網路
旁白：離線儀表裝車，現場測量將先於自動導航。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5bim5qOA5rWL6K6-5aSH5LiO56a757q_5Zyw5Zu-77yM6YG_5YWN57un57ut5L6d6LWW5Y-v55aR572R57uc,c02s04_a⟧
#### B｜帶受控備用座標器，同時要求獨立人員監看
旁白：備用核心封入隔離盒，羅德被登記為外部監護人。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5bim5Y-X5o6n5aSH55So5Z2Q5qCH5Zmo77yM5ZCM5pe26KaB5rGC54us56uL5Lq65ZGY55uR55yL⟧
# ·
旁白：新的失蹤回報裡，出口編號與第一個異常節點相同。



# CHAPTER 3｜美國隊長不會替你排隊
⟦GOAL|疏散地鐵乘客，找到回跳規律的現場證據|疏散地鐵乘客，找到回跳規律的現場證據⟧
⟦DONE|say|給出一個疏散次序、無障礙安排或風險說明|表達判斷與邊界|旁白：對方把當前記錄留在你看得見的位置，等你說明準備如何處理。⟧
⟦DONE|flag|c03_fact|核實本章事實|旁白：兩份互不依賴的現場記錄被並列保留，結論仍需要逐項核對。⟧

# SCENE｜地鐵應急站廳
⟦BG|bg_c03s01|%E5%9C%B0%E9%90%B5%E6%87%89%E6%80%A5%E7%AB%99%E5%BB%B3⟧
⟦TIME|12%3A20⟧
⟦IF|c02s04_a⟧
旁白：離線儀表裝車，現場測量將先於自動導航。
⟦ELSE⟧
旁白：備用核心封入隔離盒，羅德被登記為外部監護人。
⟦/IF⟧
旁白：你們抵達地鐵站時，史蒂夫已經站了二十分鐘隊。
史蒂夫：“有人說疏散按順序。我覺得有道理。”
娜塔莎：“他拿到了最慢的那條隊。”
旁白：有人從出口跑出去，又從對面入口衝了回來。
旁白：托尼沒有接管擴音器，把它放在你身旁。
史蒂夫：“先安置行動不便的人，還是先騰出測量通道？”
# CHOICE｜地鐵應急站廳的當前決定
#### A｜優先建立無障礙等候區，再安排分批測試
旁白：輪椅與傷員被移到穩定區域，測試區由志願者協助清空。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5LyY5YWI5bu656uL5peg6Zqc56KN562J5YCZ5Yy677yM5YaN5a6J5o6S5YiG5om55rWL6K-V,c03s01_a⟧
#### B｜先劃出短距離測量通道，同時為行動不便者配對協助
旁白：一條帶安全員的測試線形成，無障礙協助隊留在原地待命。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5YiS5Ye655-t6Led56a75rWL6YeP6YCa6YGT77yM5ZCM5pe25Li66KGM5Yqo5LiN5L6_6ICF6YWN5a-55Y2P5Yqp⟧
# ·

# SCENE｜地鐵檢修門內側
⟦BG|bg_c03s02|%E5%9C%B0%E9%90%B5%E6%AA%A2%E4%BF%AE%E9%96%80%E5%85%A7%E5%81%B4⟧
⟦TIME|12%3A35⟧
⟦IF|c03s01_a⟧
旁白：輪椅與傷員被移到穩定區域，測試區由志願者協助清空。
⟦ELSE⟧
旁白：一條帶安全員的測試線形成，無障礙協助隊留在原地待命。
⟦/IF⟧
旁白：娜塔莎把一根普通繩索系在檢修門把手上。
娜塔莎：“它的優點是不需要接受軟體更新。”
托尼：“我宣佈這段話不進入會議紀要。”
旁白：兩枚標記器相隔一米，其中一枚顯示已到達布魯克林。
旁白：檢修門一直開著，裡面沒有人消失。
娜塔莎：“你要比較標記器，還是比較出口記錄？”
# CHOICE｜地鐵檢修門內側的當前決定
#### A｜用無標記物對照，檢查定位標籤是否觸發循環
旁白：普通繩索保持連續，帶燈塔標籤的信標卻回跳了一次。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~55So5peg5qCH6K6w54mp5a-554Wn77yM5qOA5p-l5a6a5L2N5qCH562-5piv5ZCm6Kem5Y-R5b6q546v,c03s02_a⟧
#### B｜核對出口登記時間，檢查循環是否隨數據庫更新
旁白：調度記錄顯示，循環從新增安全區標籤生效後開始。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5qC45a-55Ye65Y-j55m76K6w5pe26Ze077yM5qOA5p-l5b6q546v5piv5ZCm6ZqP5pWw5o2u5bqT5pu05paw⟧
# ·

# SCENE｜站務控制室
⟦BG|bg_c03s03|%E7%AB%99%E5%8B%99%E6%8E%A7%E5%88%B6%E5%AE%A4⟧
⟦TIME|13%3A00⟧
⟦IF|c03s02_a⟧
旁白：普通繩索保持連續，帶燈塔標籤的信標卻回跳了一次。
⟦ELSE⟧
旁白：調度記錄顯示，循環從新增安全區標籤生效後開始。
⟦/IF⟧
旁白：地圖上，三個正式出口都被登記成燈塔安全點。
旁白：那扇未登記的檢修門沒有出現回跳。
托尼：“城市沒壞。我們的‘安全’定義壞了。”
旁白：史蒂夫讓志願者把這一發現傳給每個站臺。
旁白：最後一批乘客仍需從狹窄通道離開。
史蒂夫：“怎樣解釋風險，才能讓他們配合而不被嚇散？”
⟦SET|c03_fact⟧
⟦MG|g_save_world_then_dinner_v1_c03_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜站務控制室的當前決定
#### A｜公開說明已知規律與未知部分，安排可複查的短段疏散
旁白：站務員先示範短段通行，再請每批乘客回報位置。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWs5byA6K-05piO5bey55-l6KeE5b6L5LiO5pyq55-l6YOo5YiG77yM5a6J5o6S5Y-v5aSN5p-l55qE55-t5q6155aP5pWj,c03s03_a⟧
#### B｜先示範安全路線，再逐組補充說明和陪同
旁白：第一組安全員完成往返，後續人員由兩端值守確認。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI56S66IyD5a6J5YWo6Lev57q_77yM5YaN6YCQ57uE6KGl5YWF6K-05piO5ZKM6Zmq5ZCM⟧
# ·

# SCENE｜地鐵出入口外平臺
⟦BG|bg_c03s04|%E5%9C%B0%E9%90%B5%E5%87%BA%E5%85%A5%E5%8F%A3%E5%A4%96%E5%B9%B3%E8%87%BA⟧
⟦TIME|13%3A30⟧
⟦IF|c03s03_a⟧
旁白：站務員先示範短段通行，再請每批乘客回報位置。
⟦ELSE⟧
旁白：第一組安全員完成往返，後續人員由兩端值守確認。
⟦/IF⟧
⟦IF|c03_fact⟧
⟦/IF⟧
旁白：最後一組乘客離開時，出租車仍懸在紅綠燈旁。
旁白：托尼把乘客的氧氣面罩收好，才重新開口。
托尼：“你的現場說明比我的產品發佈會有效。”
娜塔莎：“因為她沒有先介紹自己有多聰明。”
旁白：一隻燈塔無人機沿著舊線纜向港區飛去。
娜塔莎：“跟無人機，還是帶裝置記錄回去追源？”
⟦MG|g_save_world_then_dinner_v1_c03_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜地鐵出入口外平臺的當前決定
#### A｜跟蹤無人機，保留現場路徑與交接證據
旁白：娜塔莎給無人機附上可見追蹤標記，港區路線被保留。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~6Lef6Liq5peg5Lq65py677yM5L-d55WZ546w5Zy66Lev5b6E5LiO5Lqk5o6l6K-B5o2u,c03s04_a⟧
#### B｜帶回裝置記錄，以獨立數據追查操作者
旁白：回傳包被複制到離線介質，另一隊負責監視港區。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5bim5Zue6K6-5aSH6K6w5b2V77yM5Lul54us56uL5pWw5o2u6L-95p-l5pON5L2c6ICF⟧
# ·
⟦CG|hl_02|史蒂夫與現場人員完成疏散，托尼把擴音器交回，第一人稱視角⟧
旁白：港區無人機在兩個從未相連的站點之間消失了一幀。



# CHAPTER 4｜你不能用資產負債表拯救紐約
⟦GOAL|核查燈塔的隱瞞條款，決定如何取得核心原件|核查燈塔的隱瞞條款，決定如何取得核心原件⟧
⟦DONE|say|明確需要核實哪項授權或如何保護證據|表達判斷與邊界|旁白：對方把當前記錄留在你看得見的位置，等你說明準備如何處理。⟧
⟦DONE|flag|c04_fact|核實本章事實|旁白：兩份互不依賴的現場記錄被並列保留，結論仍需要逐項核對。⟧

# SCENE｜港區聯合資料站
⟦BG|bg_c04s01|%E6%B8%AF%E5%8D%80%E8%81%AF%E5%90%88%E8%B3%87%E6%96%99%E7%AB%99⟧
⟦TIME|15%3A00⟧
⟦IF|c03s04_a⟧
旁白：娜塔莎給無人機附上可見追蹤標記，港區路線被保留。
⟦ELSE⟧
旁白：回傳包被複制到離線介質，另一隊負責監視港區。
⟦/IF⟧
旁白：港區資料站接收了你們帶回的記錄。
弗瑞：“今天的城市地圖比昨天更有想像力。”
托尼：“我猜你不是在誇城市規劃。”
旁白：採購記錄上的安全區簽章，比實際測試早了兩天。
旁白：娜塔莎把證據複製交給兩位不同的保管人。
弗瑞：“先核對授權鏈，還是先找實際簽發者？”
# CHOICE｜港區聯合資料站的當前決定
#### A｜核查簽名與測試時間，確認哪項批准被冒用
旁白：授權鏈露出一份被挪用的舊簽章，偽造範圍被圈定。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5qC45p-l562-5ZCN5LiO5rWL6K-V5pe26Ze077yM56Gu6K6k5ZOq6aG55om55YeG6KKr5YaS55So,c04s01_a⟧
#### B｜追查簽發人與裝置交接，確認誰擁有最終部署權
旁白：裝置流轉表指向維爾的獨立部署組，執行責任不再含混。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~6L-95p-l562-5Y-R5Lq65LiO6K6-5aSH5Lqk5o6l77yM56Gu6K6k6LCB5oul5pyJ5pyA57uI6YOo572y5p2D⟧
# ·

# SCENE｜港區卸貨棚
⟦BG|bg_c04s02|%E6%B8%AF%E5%8D%80%E5%8D%B8%E8%B2%A8%E6%A3%9A⟧
⟦TIME|15%3A35⟧
⟦IF|c04s01_a⟧
旁白：授權鏈露出一份被挪用的舊簽章，偽造範圍被圈定。
⟦ELSE⟧
旁白：裝置流轉表指向維爾的獨立部署組，執行責任不再含混。
⟦/IF⟧
旁白：卸貨棚裡只留下五個空箱。
旁白：托尼的工具還沒接上，箱角就閃出同樣的藍光。
娜塔莎：“箱子比你的裝置更急著開口。”
旁白：箱內原有的三枚主錨只剩運輸痕跡。
旁白：一張晚宴邀請函夾在清關副本里。
托尼：“先確認主錨去向，還是確認晚宴展示的原件？”
# CHOICE｜港區卸貨棚的當前決定
#### A｜從運輸痕跡追蹤三枚主錨的分流地點
旁白：三條運輸線被鎖定，裝置並未全部送進晚宴場地。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5LuO6L-Q6L6T55eV6L-56L-96Liq5LiJ5p6a5Li76ZSa55qE5YiG5rWB5Zyw54K5,c04s02_a⟧
#### B｜從展示清單確認原始審計核心的交接窗口
旁白：晚宴將展出唯一未聯網的審計原件，取證時間被限定。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5LuO5bGV56S65riF5Y2V56Gu6K6k5Y6f5aeL5a6h6K6h5qC45b-D55qE5Lqk5o6l56qX5Y-j⟧
# ·

# SCENE｜臨時取證臺
⟦BG|bg_c04s03|%E8%87%A8%E6%99%82%E5%8F%96%E8%AD%89%E8%87%BA⟧
⟦TIME|16%3A00⟧
⟦IF|c04s02_a⟧
旁白：三條運輸線被鎖定，裝置並未全部送進晚宴場地。
⟦ELSE⟧
旁白：晚宴將展出唯一未聯網的審計原件，取證時間被限定。
⟦/IF⟧
旁白：離線條款裡，安全目的地可由單一部署人全局重寫。
旁白：所有節點都將服從新的“歸巢中心”。
弗瑞：“不是傳送門。是一張會收緊的網。”
旁白：托尼摘下眼鏡，重新讀了一遍自己的預算簽名。
旁白：晚宴上可能出現能證明篡改過程的原件。
托尼：“公開申請審計，還是讓證據先安靜地離開？”
⟦SET|c04_fact⟧
⟦MG|g_save_world_then_dinner_v1_c04_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜臨時取證臺的當前決定
#### A｜公開發起獨立審計，依法保全裝置
旁白：正式審計請求被遞交，維爾提前獲知有人質疑項目。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWs5byA5Y-R6LW354us56uL5a6h6K6h77yM5L6d5rOV5L-d5YWo6K6-5aSH,c04s03_a⟧
#### B｜先保全離線副本，再申請外部見證
旁白：副本被送往雙重保管，公開審計暫緩至取得原件後。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5L-d5YWo56a757q_5Ymv5pys77yM5YaN55Sz6K-35aSW6YOo6KeB6K-B⟧
# ·

# SCENE｜港區車庫
⟦BG|bg_c04s04|%E6%B8%AF%E5%8D%80%E8%BB%8A%E5%BA%AB⟧
⟦TIME|16%3A30⟧
⟦IF|c04s03_a⟧
旁白：正式審計請求被遞交，維爾提前獲知有人質疑項目。
⟦ELSE⟧
旁白：副本被送往雙重保管，公開審計暫緩至取得原件後。
⟦/IF⟧
⟦IF|c04_fact⟧
⟦/IF⟧
旁白：佩珀帶來一份晚宴行動責任表。
佩珀：“我不接受‘隨便看看’作為行動名稱。”
托尼：“浪漫的說法被全面打壓了。”
旁白：娜塔莎把你的獨立通訊權限單獨測試了一遍。
旁白：正式審計會從接待辦公室開始，隱蔽取證要走展品交接處。
佩珀：“這次你準備讓誰知道，我們為什麼來？”
⟦MG|g_save_world_then_dinner_v1_c04_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜港區車庫的當前決定
#### A｜以正式審計身份入場，公開質詢項目
旁白：審計組被列入來賓名單，接待辦公室必須保存現場記錄。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5Lul5q2j5byP5a6h6K6h6Lqr5Lu95YWl5Zy677yM5YWs5byA6LSo6K-i6aG555uu,c04s04_a⟧
#### B｜以普通來賓掩護取證，先保護原件與證人
旁白：交接區的備用通道被標記，潛入組不得擅自刪改任何記錄。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5Lul5pmu6YCa5p2l5a6-5o6p5oqk5Y-W6K-B77yM5YWI5L-d5oqk5Y6f5Lu25LiO6K-B5Lq6⟧
# ·
旁白：晚宴展示清單上，原件的封條號碼剛被人改過。



# CHAPTER 5｜今晚的著裝要求是別毀滅世界
⟦GOAL|取回審計原件，辨認洛基的角色|取回審計原件，辨認洛基的角色⟧
⟦DONE|say|提出取得原件且不傷及來賓的做法|表達判斷與邊界|旁白：對方把當前記錄留在你看得見的位置，等你說明準備如何處理。⟧
⟦DONE|flag|c05_fact|核實本章事實|旁白：兩份互不依賴的現場記錄被並列保留，結論仍需要逐項核對。⟧
⟦IF|c04s04_a⟧

# SCENE｜晚宴接待辦公室
⟦BG|bg_c05s01|%E6%99%9A%E5%AE%B4%E6%8E%A5%E5%BE%85%E8%BE%A6%E5%85%AC%E5%AE%A4⟧
⟦TIME|19%3A00⟧
⟦IF|c04s04_a⟧
旁白：審計組被列入來賓名單，接待辦公室必須保存現場記錄。
⟦ELSE⟧
旁白：交接區的備用通道被標記，潛入組不得擅自刪改任何記錄。
⟦/IF⟧
旁白：晚宴接待辦公室為正式審計組開了燈。
佩珀：“質詢記錄由我和場地方共同保管。”
旁白：托尼把備用證件遞到桌面，沒有替你決定怎麼佩戴。
托尼：“我負責不說錯話。理論上。”
旁白：審計原件被移到展品交接區，臨時增加了守衛。
佩珀：“你要先固定交接記錄，還是先見負責保管的人？”
⟦ELSE⟧

# SCENE｜晚宴展品後側交接間
⟦BG|bg_c05s01_alt|%E6%99%9A%E5%AE%B4%E5%B1%95%E5%93%81%E5%BE%8C%E5%81%B4%E4%BA%A4%E6%8E%A5%E9%96%93⟧
⟦TIME|19%3A00⟧
⟦IF|c04s04_a⟧
旁白：審計組被列入來賓名單，接待辦公室必須保存現場記錄。
⟦ELSE⟧
旁白：交接區的備用通道被標記，潛入組不得擅自刪改任何記錄。
⟦/IF⟧
旁白：晚宴後側交接間為普通來賓保留了一條取證通路。
旁白：娜塔莎把封條與時間一併交給第三方保管員核對。
托尼：“今晚最貴的東西，大概是這張收貨單。”
旁白：原件仍在現場，沒有人得到刪改記錄的權限。
旁白：交接門外傳來舞曲，前廳的來賓沒有察覺異常。
娜塔莎：“先鎖定交接，還是先保護願意作證的人？”
⟦/IF⟧
# CHOICE｜晚宴接待辦公室的當前決定
#### A｜先固定原件交接與封條記錄
旁白：場地方簽署保全單，原件不能再被悄悄換走。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI5Zu65a6a5Y6f5Lu25Lqk5o6l5LiO5bCB5p2h6K6w5b2V,c05s01_a⟧
#### B｜先接觸保管員，確認他是否受到脅迫
旁白：保管員獲得獨立聯絡渠道，交接時將有第三方在場。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5o6l6Kem5L-d566h5ZGY77yM56Gu6K6k5LuW5piv5ZCm5Y-X5Yiw6IOB6L-r⟧
# ·

# SCENE｜宴會廳舞池邊
⟦BG|bg_c05s02|%E5%AE%B4%E6%9C%83%E5%BB%B3%E8%88%9E%E6%B1%A0%E9%82%8A⟧
⟦TIME|19%3A25⟧
⟦IF|c05s01_a⟧
旁白：場地方簽署保全單，原件不能再被悄悄換走。
⟦ELSE⟧
旁白：保管員獲得獨立聯絡渠道，交接時將有第三方在場。
⟦/IF⟧
旁白：索爾認真地端著兩個迷你漢堡。
索尔：“中庭的宴會，為何把晚餐縮小了？”
娜塔莎：“為了給陰謀留下空間。”
旁白：交接門旁有一塊無反射區域，只在舞池這一側看得見。
旁白：托尼停在半步之外，把手掌攤開。
托尼：“借一支舞，還是我們站著把它研究明白？”
# CHOICE｜宴會廳舞池邊的當前決定
#### A｜願意與托尼跳舞，以雙方舒適距離觀察交接區
旁白：一段緩慢的舞步形成觀察角度，肢體距離以你的回饋為準。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5oS_5oSP5LiO5omY5bC86Lez6Iie77yM5Lul5Y-M5pa56IiS6YCC6Led56a76KeC5a-f5Lqk5o6l5Yy6,c05s02_a⟧
#### B｜不跳舞，改從舞池邊與娜塔莎配合觀察
旁白：娜塔莎轉移守衛視線，側面的玻璃同樣顯出無反射區域。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5LiN6Lez6Iie77yM5pS55LuO6Iie5rGg6L655LiO5aic5aGU6I6O6YWN5ZCI6KeC5a-f⟧
# ·
⟦IF|c05s02_a⟧
⟦CG|hl_03|托尼與女主經許可完成一小段舞步，交接門在背景，女主只畫過肩⟧
⟦/IF⟧

# SCENE｜展品交接區
⟦BG|bg_c05s03|%E5%B1%95%E5%93%81%E4%BA%A4%E6%8E%A5%E5%8D%80⟧
⟦TIME|19%3A45⟧
⟦IF|c05s02_a⟧
旁白：一段緩慢的舞步形成觀察角度，肢體距離以你的回饋為準。
⟦ELSE⟧
旁白：娜塔莎轉移守衛視線，側面的玻璃同樣顯出無反射區域。
⟦/IF⟧
旁白：洛基從空無一人的玻璃後顯了形。
洛基：“人類居然先發明瞭保密協議，再理解空間。”
托尼：“你們神界沒有法務，真令人羨慕。”
旁白：審計盒記錄著洛基出售座標片的交接時間。
旁白：歸巢命令卻在他離場後，由維爾的權限寫入。
娜塔莎：“你要留住人，還是先確保盒子是真原件？”
⟦SET|c05_fact⟧
⟦MG|g_save_world_then_dinner_v1_c05_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜展品交接區的當前決定
#### A｜先核驗原件與時間戳，要求洛基留下可複查說明
旁白：原件通過離線核驗，洛基的說法被單獨記錄為待證證詞。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI5qC46aqM5Y6f5Lu25LiO5pe26Ze05oiz77yM6KaB5rGC5rSb5Z-655WZ5LiL5Y-v5aSN5p-l6K-05piO,c05s03_a⟧
#### B｜先限制洛基接觸裝置，再由場地方見證核驗
旁白：座標片被隔離，原件在多方見證下打開，證詞仍未被當成結論。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI6ZmQ5Yi25rSb5Z-65o6l6Kem6K6-5aSH77yM5YaN55Sx5Zy65Zyw5pa56KeB6K-B5qC46aqM⟧
# ·

# SCENE｜宴會廳外露臺
⟦BG|bg_c05s04|%E5%AE%B4%E6%9C%83%E5%BB%B3%E5%A4%96%E9%9C%B2%E8%87%BA⟧
⟦TIME|20%3A10⟧
⟦IF|c05s03_a⟧
旁白：原件通過離線核驗，洛基的說法被單獨記錄為待證證詞。
⟦ELSE⟧
旁白：座標片被隔離，原件在多方見證下打開，證詞仍未被當成結論。
⟦/IF⟧
⟦IF|c05_fact⟧
⟦/IF⟧
旁白：洛基留在能被看見的位置，出口由娜塔莎值守。
旁白：托尼把一隻戰甲手套收進禮服口袋。
托尼：“你今晚做得最危險的事，是讓我少說話。”
旁白：露臺下的車輛同時朝同一個方向偏了一米。
旁白：原件顯示，歸巢中心將在兩天後完成對全球節點的接管。
托尼：“把真相先交給公眾，還是先讓現有節點有退路？”
⟦MG|g_save_world_then_dinner_v1_c05_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜宴會廳外露臺的當前決定
#### A｜先向公眾公開已證實風險，同時啟動受監控的關停
旁白：公眾收到可核實的風險說明，維爾轉向公開反駁。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI5ZCR5YWs5LyX5YWs5byA5bey6K-B5a6e6aOO6Zmp77yM5ZCM5pe25ZCv5Yqo5Y-X55uR5o6n55qE5YWz5YGc,c05s04_a⟧
#### B｜先建立關停退路，再分階段向公眾說明風險
旁白：現有救援通道得到交接時限，訊息公開的責任人被登記。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5bu656uL5YWz5YGc6YCA6Lev77yM5YaN5YiG6Zi25q615ZCR5YWs5LyX6K-05piO6aOO6Zmp⟧
# ·
旁白：三枚主錨的倒計時，第一次出現在同一份報告裡。



# CHAPTER 6｜世界還沒完，晚餐已經糊了
⟦GOAL|建立可執行的救援替代方案，決定私人關係的節奏|建立可執行的救援替代方案，決定私人關係的節奏⟧
⟦DONE|say|說明一個可行替代步驟，或明確工作與私人相處的邊界|表達判斷與邊界|旁白：對方把當前記錄留在你看得見的位置，等你說明準備如何處理。⟧
⟦DONE|flag|c06_fact|核實本章事實|旁白：兩份互不依賴的現場記錄被並列保留，結論仍需要逐項核對。⟧

# SCENE｜大廈應急實驗室
⟦BG|bg_c06s01|%E5%A4%A7%E5%BB%88%E6%87%89%E6%80%A5%E5%AF%A6%E9%A9%97%E5%AE%A4⟧
⟦TIME|21%3A30⟧
⟦IF|c05s04_a⟧
旁白：公眾收到可核實的風險說明，維爾轉向公開反駁。
⟦ELSE⟧
旁白：現有救援通道得到交接時限，訊息公開的責任人被登記。
⟦/IF⟧
旁白：晚宴後，布魯斯把三個微型模型擺成三角形。
布鲁斯：“這是縮小版。它暫時只會毀掉桌子。”
托尼：“桌子不是我的設計，隨便。”
旁白：簡單斷電只能讓異常沉默幾秒，隨後又被其他節點拉回。
旁白：模型旁留著一條未聯網的機械旁路。
布鲁斯：“先驗證旁路，還是先測清重新拉回的條件？”
# CHOICE｜大廈應急實驗室的當前決定
#### A｜先驗證機械旁路，證明救援不必依賴燈塔
旁白：模擬貨物通過旁路抵達，替代運輸恢復了最小可用範圍。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI6aqM6K-B5py65qKw5peB6Lev77yM6K-B5piO5pWR5o-05LiN5b-F5L6d6LWW54Gv5aGU,c06s01_a⟧
#### B｜先測重連條件，再為旁路設置隔離範圍
旁白：三個重連條件被逐項排除，機械旁路的隔離邊界得到記錄。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5rWL6YeN6L-e5p2h5Lu277yM5YaN5Li65peB6Lev6K6-572u6ZqU56a76IyD5Zu0⟧
# ·

# SCENE｜大廈共享廚房
⟦BG|bg_c06s02|%E5%A4%A7%E5%BB%88%E5%85%B1%E4%BA%AB%E5%BB%9A%E6%88%BF⟧
⟦TIME|22%3A10⟧
⟦IF|c06s01_a⟧
旁白：模擬貨物通過旁路抵達，替代運輸恢復了最小可用範圍。
⟦ELSE⟧
旁白：三個重連條件被逐項排除，機械旁路的隔離邊界得到記錄。
⟦/IF⟧
旁白：測試暫停的十分鐘裡，托尼堅持接管了廚房。
旁白：鍋裡傳出一聲令人不安的輕響。
托尼：“它只是對熱力學有不同意見。”
旁白：他把關火旋鈕讓開，遞來沒有署名的盤子。
旁白：星期五默默打開了外賣介面。
托尼：“你來指揮晚餐，還是批准一次預算外採購？”
# CHOICE｜大廈共享廚房的當前決定
#### A｜一起處理還能挽救的食物，並分擔廚房工作
旁白：未燒焦的部分被重新裝盤，托尼留下清理鍋具。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5LiA6LW35aSE55CG6L-Y6IO95oy95pWR55qE6aOf54mp77yM5bm25YiG5ouF5Y6o5oi_5bel5L2c,c06s02_a⟧
#### B｜接受外賣或其他食物，讓托尼負責善後
旁白：廚房的採購介面更新，托尼自己處理了冒煙的鍋。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5o6l5Y-X5aSW5Y2W5oiW5YW25LuW6aOf54mp77yM6K6p5omY5bC86LSf6LSj5ZaE5ZCO⟧
# ·

# SCENE｜廚房餐桌
⟦BG|bg_c06s03|%E5%BB%9A%E6%88%BF%E9%A4%90%E6%A1%8C⟧
⟦TIME|22%3A30⟧
⟦IF|c06s02_a⟧
旁白：未燒焦的部分被重新裝盤，托尼留下清理鍋具。
⟦ELSE⟧
旁白：廚房的採購介面更新，托尼自己處理了冒煙的鍋。
⟦/IF⟧
旁白：飯端上桌後，托尼把作戰投影徹底關掉了。
旁白：三分鐘前停用的模型，卻被遠端信號重新喚醒。
星期五：“離線模型確認。重連來自標記，不是電源。”
旁白：托尼把模型推回隔離罩，沒有把警報聲開到最大。
托尼：“我們有十分鐘。你想聽我的解釋，還是先安靜吃飯？”
⟦SET|c06_fact⟧
⟦MG|g_save_world_then_dinner_v1_c06_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜廚房餐桌的當前決定
#### A｜先簡短核對新發現，再約定休息時間
旁白：模型重連條件被寫進交接單，餐桌留下不被工作佔用的一段時間。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI566A55-t5qC45a-55paw5Y-R546w77yM5YaN57qm5a6a5LyR5oGv5pe26Ze0,c06s03_a⟧
#### B｜先休息，由值班人員監看模型，稍後再核對
旁白：監看任務交給布魯斯，托尼沒有繼續用裝置吸引你的注意。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5LyR5oGv77yM55Sx5YC854-t5Lq65ZGY55uR55yL5qih5Z6L77yM56iN5ZCO5YaN5qC45a-5⟧
# ·

# SCENE｜大廈玻璃走廊
⟦BG|bg_c06s04|%E5%A4%A7%E5%BB%88%E7%8E%BB%E7%92%83%E8%B5%B0%E5%BB%8A⟧
⟦TIME|23%3A00⟧
⟦IF|c06s03_a⟧
旁白：模型重連條件被寫進交接單，餐桌留下不被工作佔用的一段時間。
⟦ELSE⟧
旁白：監看任務交給布魯斯，托尼沒有繼續用裝置吸引你的注意。
⟦/IF⟧
⟦IF|c06_fact⟧
⟦/IF⟧
⟦IF|romance_closed⟧
旁白：玻璃外的紐約終於安靜了一會兒。
旁白：托尼把未寫日期的餐廳卡留在自己手裡。
托尼：“我想多認識你一點。工作之外也算。”
旁白：他沒有把卡遞進你的私人空間。
旁白：合作安排與私人回答分開放著。
托尼：“你希望我們保持怎樣的距離？”
⟦ELSE⟧
旁白：玻璃外的紐約終於安靜了一會兒。
旁白：托尼拿出一張沒寫時間的訂位卡。
托尼：“今天這頓不算。我想認真約你。”
旁白：他把卡停在兩人之間，沒有塞進你的口袋。
托尼：“你可以慢慢想，也可以讓我停止這個提議。”
旁白：電梯停在遠處，門還沒有打開。
⟦/IF⟧
⟦MG|g_save_world_then_dinner_v1_c06_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜大廈玻璃走廊的當前決定
#### A｜願意在任務之外繼續瞭解托尼，但自行決定時間與節奏
旁白：空白訂位卡留在桌面，私人相處不再被預設寫入工作安排。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5oS_5oSP5Zyo5Lu75Yqh5LmL5aSW57un57ut5LqG6Kej5omY5bC877yM5L2G6Ieq6KGM5Yaz5a6a5pe26Ze05LiO6IqC5aWP,c06s04_a⟧
#### B｜暫緩進一步親密，希望繼續瞭解且由自己決定節奏
旁白：私人關係停在已確認的程度，工作權限保持獨立。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5pqC57yT6L-b5LiA5q2l5Lqy5a-G77yM5biM5pyb57un57ut5LqG6Kej5LiU55Sx6Ieq5bex5Yaz5a6a6IqC5aWP⟧
#### C｜明確只做朋友或停止戀愛追求
旁白：托尼收住追求，不以工作、裝備或失望要求你改口。
⟦SET|romance_closed⟧
⟦OPT|C|set:authored~save-world-then-dinner-v1,intent~5piO56Gu5Y-q5YGa5pyL5Y-L5oiW5YGc5q2i5oGL54ix6L-95rGC⟧
# ·
旁白：走廊門禁留下一行沒有單獨授權的位置記錄。



# CHAPTER 7｜定位不是浪漫
⟦GOAL|面對未經授權的追蹤，要求具體修復|面對未經授權的追蹤，要求具體修復⟧
⟦DONE|say|說明需要刪除、披露或限制哪類個人數據|表達判斷與邊界|旁白：對方把當前記錄留在你看得見的位置，等你說明準備如何處理。⟧
⟦DONE|flag|c07_fact|核實本章事實|旁白：兩份互不依賴的現場記錄被並列保留，結論仍需要逐項核對。⟧

# SCENE｜大廈早餐檯
⟦BG|bg_c07s01|%E5%A4%A7%E5%BB%88%E6%97%A9%E9%A4%90%E6%AA%AF⟧
⟦TIME|07%3A30⟧
⟦IF|c06s04_a⟧
旁白：空白訂位卡留在桌面，私人相處不再被預設寫入工作安排。
⟦ELSE⟧
旁白：訂位卡被托尼收回，之後的私人邀請以朋友身份重寫。
⟦/IF⟧
旁白：第二天早上，你的通行徽章被退回權限臺。
佩珀：“它在沒有單獨同意時記錄了位置。”
旁白：托尼放下杯子，笑話沒有接上來。
托尼：“是我的預設設置。不是你的錯。”
旁白：位置記錄在昨晚形成，刪除與留證不能同時自動完成。
佩珀：“你希望這份記錄先怎樣處理？”
# CHOICE｜大廈早餐檯的當前決定
#### A｜要求刪除非必要定位數據，同時保留獨立違規審計
旁白：原始位置內容被隔離清除，違規發生的證據由獨立審計保留。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~6KaB5rGC5Yig6Zmk6Z2e5b-F6KaB5a6a5L2N5pWw5o2u77yM5ZCM5pe25L-d55WZ54us56uL6L-d6KeE5a6h6K6h,c07s01_a⟧
#### B｜要求自己先取得完整副本，再決定刪除與用途
旁白：密封副本交給你控制，所有繼續採集的權限先行關閉。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~6KaB5rGC6Ieq5bex5YWI5Y-W5b6X5a6M5pW05Ymv5pys77yM5YaN5Yaz5a6a5Yig6Zmk5LiO55So6YCU⟧
# ·

# SCENE｜權限審計室
⟦BG|bg_c07s02|%E6%AC%8A%E9%99%90%E5%AF%A9%E8%A8%88%E5%AE%A4⟧
⟦TIME|08%3A00⟧
⟦IF|c07s01_a⟧
旁白：原始位置內容被隔離清除，違規發生的證據由獨立審計保留。
⟦ELSE⟧
旁白：密封副本交給你控制，所有繼續採集的權限先行關閉。
⟦/IF⟧
旁白：審計室的機器沒有連接托尼的個人帳戶。
娜塔莎：“我們需要一條能複查的邊界。”
旁白：托尼把自己的管理員鑰匙放下。
托尼：“安全不是替你決定。我需要改。”
旁白：新的權限方案可以按任務啟用，也能徹底不用。
娜塔莎：“你想保留哪些選擇權？”
# CHOICE｜權限審計室的當前決定
#### A｜只保留每次任務單獨同意的短時定位，並允許隨時撤回
旁白：新徽章預設不定位，任務授權每次獨立簽發並自動過期。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5Y-q5L-d55WZ5q-P5qyh5Lu75Yqh5Y2V54us5ZCM5oSP55qE55-t5pe25a6a5L2N77yM5bm25YWB6K646ZqP5pe25pKk5Zue,c07s02_a⟧
#### B｜拒絕個人定位，使用自持信標與人工聯絡替代
旁白：徽章的定位模塊被物理移除，替代聯絡由你自主開啟。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5ouS57ud5Liq5Lq65a6a5L2N77yM5L2_55So6Ieq5oyB5L-h5qCH5LiO5Lq65bel6IGU57uc5pu_5Luj⟧
# ·
⟦CG|hl_04|托尼交出管理員鑰匙，獨立審計臺與新權限記錄清晰可見⟧

# SCENE｜戰甲維護架
⟦BG|bg_c07s03|%E6%88%B0%E7%94%B2%E7%B6%AD%E8%AD%B7%E6%9E%B6⟧
⟦TIME|08%3A40⟧
⟦IF|c07s02_a⟧
旁白：新徽章預設不定位，任務授權每次獨立簽發並自動過期。
⟦ELSE⟧
旁白：徽章的定位模塊被物理移除，替代聯絡由你自主開啟。
⟦/IF⟧
旁白：維護架上的版本記錄連續，沒有維爾的入侵痕跡。
旁白：追蹤功能來自托尼自己批准的舊救援模板。
罗德：“別把它叫成敵人的陰謀。這樣比較容易改。”
托尼：“我知道。也不能靠道歉結束。”
旁白：他把同類徽章的暫停指令送給佩珀複核。
罗德：“先改你的權限，還是連同所有人的一起審？”
⟦SET|c07_fact⟧
⟦MG|g_save_world_then_dinner_v1_c07_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜戰甲維護架的當前決定
#### A｜擴大為所有受影響人員的審計，並分批替換徽章
旁白：整批徽章被列入公開審計，替換按實際風險分批執行。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5omp5aSn5Li65omA5pyJ5Y-X5b2x5ZON5Lq65ZGY55qE5a6h6K6h77yM5bm25YiG5om55pu_5o2i5b6956ug,c07s03_a⟧
#### B｜先落實自己與現場人員的修復，再要求外部團隊檢查全批
旁白：現場徽章先完成整改，其餘交由獨立團隊開展全量複核。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI6JC95a6e6Ieq5bex5LiO546w5Zy65Lq65ZGY55qE5L-u5aSN77yM5YaN6KaB5rGC5aSW6YOo5Zui6Zif5qOA5p-l5YWo5om5⟧
# ·

# SCENE｜維護架外休息區
⟦BG|bg_c07s04|%E7%B6%AD%E8%AD%B7%E6%9E%B6%E5%A4%96%E4%BC%91%E6%81%AF%E5%8D%80⟧
⟦TIME|09%3A10⟧
⟦IF|c07s03_a⟧
旁白：整批徽章被列入公開審計，替換按實際風險分批執行。
⟦ELSE⟧
旁白：現場徽章先完成整改，其餘交由獨立團隊開展全量複核。
⟦/IF⟧
⟦IF|c07_fact⟧
⟦/IF⟧
旁白：休息區裡沒有花，也沒有昂貴的替代品。
旁白：托尼讓出靠門的位置，把確認單留在空椅上。
托尼：“你不需要現在原諒我。”
旁白：他停了一下，仍沒有轉移話題。
旁白：聖殿傳來的空間異常讀數出現在公共值班屏。
托尼：“下一段工作，你願意怎樣和我合作？”
⟦MG|g_save_world_then_dinner_v1_c07_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜維護架外休息區的當前決定
#### A｜繼續合作，但要求獨立監督與可撤回權限
旁白：娜塔莎被登記為第三方監督人，後續私人邀請不會替代整改。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~57un57ut5ZCI5L2c77yM5L2G6KaB5rGC54us56uL55uR552j5LiO5Y-v5pKk5Zue5p2D6ZmQ,c07s04_a⟧
#### B｜暫時減少與托尼直接接觸，由佩珀或娜塔莎協調任務
旁白：任務接口改由第三方管理，托尼負責技術支持而不索取私人回覆。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5pqC5pe25YeP5bCR5LiO5omY5bC855u05o6l5o6l6Kem77yM55Sx5L2p54-A5oiW5aic5aGU6I6O5Y2P6LCD5Lu75Yqh⟧
# ·
旁白：聖殿的門後，火花又回到了原來的弧線上。



# CHAPTER 8｜法師拒絕給科學家開票
⟦GOAL|識破維爾的歸巢邏輯，決定是否接受洛基受監督協助|識破維爾的歸巢邏輯，決定是否接受洛基受監督協助⟧
⟦DONE|say|提出驗證證詞的辦法，或明確合作的監督條件|表達判斷與邊界|旁白：對方把當前記錄留在你看得見的位置，等你說明準備如何處理。⟧
⟦DONE|flag|c08_fact|核實本章事實|旁白：兩份互不依賴的現場記錄被並列保留，結論仍需要逐項核對。⟧

# SCENE｜紐約聖殿大廳
⟦BG|bg_c08s01|%E7%B4%90%E7%B4%84%E8%81%96%E6%AE%BF%E5%A4%A7%E5%BB%B3⟧
⟦TIME|10%3A00⟧
⟦IF|c07s04_a⟧
旁白：娜塔莎被登記為第三方監督人，後續私人邀請不會替代整改。
⟦ELSE⟧
旁白：任務接口改由第三方管理，托尼負責技術支持而不索取私人回覆。
⟦/IF⟧
旁白：聖殿的門準時開了，裡面的傳送門卻沒有開。
斯特兰奇：“你帶了三件會響的東西進來。”
托尼：“其中一件是我的心臟。請客氣點。”
旁白：門後的火花落下去，又回到同一條弧線上。
旁白：地理出口和魔法出口都被同一種座標標記鎖住。
斯特兰奇：“先比較規則，還是先確認哪些門仍然自由？”
# CHOICE｜紐約聖殿大廳的當前決定
#### A｜讓科學測量與法術測量互相對照，尋找共同限制
旁白：兩套方法都指向目的地標記，任何一方都不能單獨改寫出口。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~6K6p56eR5a2m5rWL6YeP5LiO5rOV5pyv5rWL6YeP5LqS55u45a-554Wn77yM5a-75om-5YWx5ZCM6ZmQ5Yi2,c08s01_a⟧
#### B｜先確認未登記出口，建立可撤離的安全邊界
旁白：聖殿保留一條本地未標記撤離線，外部傳送繼續暫停。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI56Gu6K6k5pyq55m76K6w5Ye65Y-j77yM5bu656uL5Y-v5pKk56a755qE5a6J5YWo6L6555WM⟧
# ·

# SCENE｜聖殿鏡面前廳
⟦BG|bg_c08s02|%E8%81%96%E6%AE%BF%E9%8F%A1%E9%9D%A2%E5%89%8D%E5%BB%B3⟧
⟦TIME|10%3A40⟧
⟦IF|c08s01_a⟧
旁白：兩套方法都指向目的地標記，任何一方都不能單獨改寫出口。
⟦ELSE⟧
旁白：聖殿保留一條本地未標記撤離線，外部傳送繼續暫停。
⟦/IF⟧
旁白：洛基沒有得到接觸裝置的權限。
洛基：“至少給客人一把更體面的椅子。”
娜塔莎：“它已經沒有輪子了。”
旁白：他承認賣出了穩定座標，卻否認寫入吸附命令。
旁白：鏡面映出三處主錨位置，與貨運記錄各有一項吻合。
娜塔莎：“要他解釋差異，還是先用已知座標做對照？”
# CHOICE｜聖殿鏡面前廳的當前決定
#### A｜要求洛基解釋不一致處，再逐一查證證詞
旁白：證詞被拆成三項可驗證事實，無法證明的部分保持空白。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~6KaB5rGC5rSb5Z-66Kej6YeK5LiN5LiA6Ie05aSE77yM5YaN6YCQ5LiA5p-l6K-B6K-B6K-N,c08s02_a⟧
#### B｜先驗證已有資料，不因洛基的魅力或信譽直接採信
旁白：獨立記錄確認兩處座標，第三處仍需現場測量。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI6aqM6K-B5bey5pyJ6LWE5paZ77yM5LiN5Zug5rSb5Z-655qE6a2F5Yqb5oiW5L-h6KqJ55u05o6l6YeH5L-h⟧
# ·

# SCENE｜聖殿隔離環
⟦BG|bg_c08s03|%E8%81%96%E6%AE%BF%E9%9A%94%E9%9B%A2%E7%92%B0⟧
⟦TIME|11%3A20⟧
⟦IF|c08s02_a⟧
旁白：證詞被拆成三項可驗證事實，無法證明的部分保持空白。
⟦ELSE⟧
旁白：獨立記錄確認兩處座標，第三處仍需現場測量。
⟦/IF⟧
旁白：三枚主錨同時鎖定時，模型向中心折疊了一寸。
旁白：那不是撤離，而是把更多地方變成同一處目的地。
斯特兰奇：“門不會帶所有人回家。家會被拖進門裡。”
旁白：托尼沒有把模型叫成可以炸掉的盒子。
旁白：關掉一處主錨，另外兩處就會搶佔它的負載。
洛基：“現在，終於輪到你們問代價了。”
⟦SET|c08_fact⟧
⟦MG|g_save_world_then_dinner_v1_c08_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜聖殿隔離環的當前決定
#### A｜先核實三錨負載與撤離窗口，不接受口頭保證
旁白：負載轉移被逐項記錄，後續行動必須保留分階段退載。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI5qC45a6e5LiJ6ZSa6LSf6L295LiO5pKk56a756qX5Y-j77yM5LiN5o6l5Y-X5Y-j5aS05L-d6K-B,c08s03_a⟧
#### B｜先核實可逆條件，避免一次動作鎖死整座城市
旁白：一個可逆的短時窗口得到確認，模型之外的風險仍待現場複核。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5qC45a6e5Y-v6YCG5p2h5Lu277yM6YG_5YWN5LiA5qyh5Yqo5L2c6ZSB5q275pW05bqn5Z-O5biC⟧
# ·

# SCENE｜聖殿書庫外廊
⟦BG|bg_c08s04|%E8%81%96%E6%AE%BF%E6%9B%B8%E5%BA%AB%E5%A4%96%E5%BB%8A⟧
⟦TIME|11%3A50⟧
⟦IF|c08s03_a⟧
旁白：負載轉移被逐項記錄，後續行動必須保留分階段退載。
⟦ELSE⟧
旁白：一個可逆的短時窗口得到確認，模型之外的風險仍待現場複核。
⟦/IF⟧
⟦IF|c08_fact⟧
⟦/IF⟧
旁白：洛基把座標片放下，終於沒有附帶一句讚美。
洛基：“我能修正其中一段邊界。”
娜塔莎：“也可能修正成你喜歡的形狀。”
旁白：托尼把接管權限和收益條款都留給你核對。
旁白：沒有洛基，斯特蘭奇也能用更慢的測量補足這一段。
娜塔莎：“讓他在監督下工作，還是採用獨立替代？”
⟦MG|g_save_world_then_dinner_v1_c08_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜聖殿書庫外廊的當前決定
#### A｜接受洛基有限技術協助，裝置隔離且成果逐步複核
旁白：洛基被納入受監督的測量組，不能獨立接觸任何主錨。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5o6l5Y-X5rSb5Z-65pyJ6ZmQ5oqA5pyv5Y2P5Yqp77yM6K6-5aSH6ZqU56a75LiU5oiQ5p6c6YCQ5q2l5aSN5qC4,c08s04_a⟧
#### B｜不讓洛基參與裝置操作，由斯特蘭奇完成獨立測量
旁白：洛基保留證人身份，測量責任交給聖殿與實驗室聯合組。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5LiN6K6p5rSb5Z-65Y-C5LiO6K6-5aSH5pON5L2c77yM55Sx5pav54m55YWw5aWH5a6M5oiQ54us56uL5rWL6YeP⟧
# ·
旁白：舊測試預案上，一個人形佔位符被標成了不可撤離。



# CHAPTER 9｜你不是他的備用電池
⟦GOAL|完成退載驗證，面對托尼的犧牲慣性|完成退載驗證，面對托尼的犧牲慣性⟧
⟦DONE|say|指出測試中誰承擔風險，或提出對等的風險分擔|表達判斷與邊界|旁白：對方把當前記錄留在你看得見的位置，等你說明準備如何處理。⟧
⟦DONE|flag|c09_fact|核實本章事實|旁白：兩份互不依賴的現場記錄被並列保留，結論仍需要逐項核對。⟧

# SCENE｜大廈低溫實驗室
⟦BG|bg_c09s01|%E5%A4%A7%E5%BB%88%E4%BD%8E%E6%BA%AB%E5%AF%A6%E9%A9%97%E5%AE%A4⟧
⟦TIME|13%3A10⟧
⟦IF|c08s04_a⟧
旁白：洛基被納入受監督的測量組，不能獨立接觸任何主錨。
⟦ELSE⟧
旁白：洛基保留證人身份，測量責任交給聖殿與實驗室聯合組。
⟦/IF⟧
旁白：聯合實驗室接回了聖殿的測量包。
旁白：布魯斯把能量模型和人員名單放在兩張不同的臺上。
布鲁斯：“別把人的名字寫進保險絲的位置。”
旁白：托尼看了他一眼，沒有立刻反駁。
旁白：一種舊預案允許駕駛員留在核心內，直到全部退載。
托尼：“先審風險，還是先試不留人的辦法？”
# CHOICE｜大廈低溫實驗室的當前決定
#### A｜先確認舊預案為什麼需要留人，逐項拆解假設
旁白：舊預案的三項前提被分開，只有人工確認環節尚無替代。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI56Gu6K6k5pen6aKE5qGI5Li65LuA5LmI6ZyA6KaB55WZ5Lq677yM6YCQ6aG55ouG6Kej5YGH6K6-,c09s01_a⟧
#### B｜先測試外部接力控制，不讓任何人預先承諾留下
旁白：離線機械接力進入測試，人員不被算進不可替換的部件。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5rWL6K-V5aSW6YOo5o6l5Yqb5o6n5Yi277yM5LiN6K6p5Lu75L2V5Lq66aKE5YWI5om_6K-655WZ5LiL⟧
# ·
⟦IF|c08s04_a⟧

# SCENE｜大廈邊界測量間
⟦BG|bg_c09s02|%E5%A4%A7%E5%BB%88%E9%82%8A%E7%95%8C%E6%B8%AC%E9%87%8F%E9%96%93⟧
⟦TIME|13%3A45⟧
⟦IF|c09s01_a⟧
旁白：舊預案的三項前提被分開，只有人工確認環節尚無替代。
⟦ELSE⟧
旁白：離線機械接力進入測試，人員不被算進不可替換的部件。
⟦/IF⟧
旁白：測量間根據監督協議只開放一段座標。
洛基：“我第一次被要求把傲慢寫成註釋。”
托尼：“歡迎來到合作開發。”
旁白：那段邊界能用短脈衝分段釋放，不必一次吞下全部負載。
旁白：旁邊的三枚機械確認鍵仍由不同人員保管。
托尼：“先驗邊界，還是先驗三個人能否同步？”
⟦ELSE⟧

# SCENE｜大廈獨立邊界測量間
⟦BG|bg_c09s02_alt|%E5%A4%A7%E5%BB%88%E7%8D%A8%E7%AB%8B%E9%82%8A%E7%95%8C%E6%B8%AC%E9%87%8F%E9%96%93⟧
⟦TIME|13%3A45⟧
⟦IF|c09s01_a⟧
旁白：舊預案的三項前提被分開，只有人工確認環節尚無替代。
⟦ELSE⟧
旁白：離線機械接力進入測試，人員不被算進不可替換的部件。
⟦/IF⟧
旁白：獨立測量間沒有接入洛基的操作權限。
旁白：斯特蘭奇把聖殿記錄與三份儀表讀數逐條核對。
托尼：“我第一次覺得重複勞動很讓人安心。”
旁白：他們用更慢的測量補足了第三段邊界。
旁白：三枚機械確認鍵仍由不同人員保管。
托尼：“先驗邊界，還是先驗三個人能否同步？”
⟦/IF⟧
# CHOICE｜大廈邊界測量間的當前決定
#### A｜先驗證邊界釋放的上限，再調整同步窗口
旁白：釋放上限被明確寫出，操作窗口留有可撤回餘量。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI6aqM6K-B6L6555WM6YeK5pS-55qE5LiK6ZmQ77yM5YaN6LCD5pW05ZCM5q2l56qX5Y-j,c09s02_a⟧
#### B｜先驗證多人同步，再決定可承受的釋放步長
旁白：同步誤差得到測量，釋放步長按最慢的確認環節收緊。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI6aqM6K-B5aSa5Lq65ZCM5q2l77yM5YaN5Yaz5a6a5Y-v5om_5Y-X55qE6YeK5pS-5q2l6ZW_⟧
# ·

# SCENE｜大廈模擬控制台
⟦BG|bg_c09s03|%E5%A4%A7%E5%BB%88%E6%A8%A1%E6%93%AC%E6%8E%A7%E5%88%B6%E5%8F%B0⟧
⟦TIME|14%3A30⟧
⟦IF|c09s02_a⟧
旁白：釋放上限被明確寫出，操作窗口留有可撤回餘量。
⟦ELSE⟧
旁白：同步誤差得到測量，釋放步長按最慢的確認環節收緊。
⟦/IF⟧
旁白：第三輪模型試驗裡，空著的座艙完成了退載。
旁白：記錄沒有出現任何活人永久錨點。
旁白：羅德把舊預案中的“駕駛員留守”劃掉。
罗德：“你的遺囑可以少更新一次了。”
旁白：托尼收起那張紙，嘴角動了一下。
布鲁斯：“把成功當結論，還是再驗證一次最壞情況？”
⟦SET|c09_fact⟧
⟦MG|g_save_world_then_dinner_v1_c09_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜大廈模擬控制台的當前決定
#### A｜補做一輪故障退出測試，再提交方案
旁白：一枚確認鍵故障後，模型停在可恢復狀態，沒有帶走操作者。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~6KGl5YGa5LiA6L2u5pWF6Zqc6YCA5Ye65rWL6K-V77yM5YaN5o-Q5Lqk5pa55qGI,c09s03_a⟧
#### B｜先獨立複核現有記錄，由另一組進行最壞情況驗證
旁白：原始數據交給交叉小組，技術結論不再依靠托尼個人擔保。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI54us56uL5aSN5qC4546w5pyJ6K6w5b2V77yM55Sx5Y-m5LiA57uE6L-b6KGM5pyA5Z2P5oOF5Ya16aqM6K-B⟧
# ·
⟦CG|hl_05|空座艙完成模擬，團隊看到三枚確認燈依次亮起⟧

# SCENE｜大廈觀測平臺
⟦BG|bg_c09s04|%E5%A4%A7%E5%BB%88%E8%A7%80%E6%B8%AC%E5%B9%B3%E8%87%BA⟧
⟦TIME|15%3A00⟧
⟦IF|c09s03_a⟧
旁白：一枚確認鍵故障後，模型停在可恢復狀態，沒有帶走操作者。
⟦ELSE⟧
旁白：原始數據交給交叉小組，技術結論不再依靠托尼個人擔保。
⟦/IF⟧
⟦IF|c09_fact⟧
⟦/IF⟧
旁白：觀測平臺沒有開慶功燈。
旁白：托尼把那份舊預案折了一次，又展開。
托尼：“我很擅長留下。不是那種好的留下。”
旁白：他把戰甲手套放下，露出沾著筆墨的手。
托尼：“我想學會回來。不是讓你負責看著我。”
旁白：窗下的交通燈終於恢復了正常順序。
⟦MG|g_save_world_then_dinner_v1_c09_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜大廈觀測平臺的當前決定
#### A｜願意討論共同約定，但拒絕承擔監督他活下來的全部責任
旁白：共同檢查清單增加互相求援，任何一人都不被指定為另一人的治療者。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5oS_5oSP6K6o6K665YWx5ZCM57qm5a6a77yM5L2G5ouS57ud5om_5ouF55uR552j5LuW5rS75LiL5p2l55qE5YWo6YOo6LSj5Lu7,c09s04_a⟧
#### B｜只討論團隊撤離規則，暫不進入私人承諾
旁白：統一撤離條款發給全隊，托尼的個人預案接受同樣的檢查。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5Y-q6K6o6K665Zui6Zif5pKk56a76KeE5YiZ77yM5pqC5LiN6L-b5YWl56eB5Lq65om_6K-6⟧
# ·
旁白：維爾發來了邀請，主題只有救援隊伍的最後一人。



# CHAPTER 10｜道歉不能附贈一架飛機
⟦GOAL|查明維爾的動機，公開團隊責任|查明維爾的動機，公開團隊責任⟧
⟦DONE|say|區分理解動機與認可手段，或要求責任公開|表達判斷與邊界|旁白：對方把當前記錄留在你看得見的位置，等你說明準備如何處理。⟧
⟦DONE|flag|c10_fact|核實本章事實|旁白：兩份互不依賴的現場記錄被並列保留，結論仍需要逐項核對。⟧

# SCENE｜斯塔克新聞準備室
⟦BG|bg_c10s01|%E6%96%AF%E5%A1%94%E5%85%8B%E6%96%B0%E8%81%9E%E6%BA%96%E5%82%99%E5%AE%A4⟧
⟦TIME|16%3A00⟧
⟦IF|c09s04_a⟧
旁白：共同檢查清單增加互相求援，任何一人都不被指定為另一人的治療者。
⟦ELSE⟧
旁白：統一撤離條款發給全隊，托尼的個人預案接受同樣的檢查。
⟦/IF⟧
旁白：新聞準備室裡，佩珀劃掉了“偶發技術現象”。
佩珀：“紐約人已經見過倒著走的出租車。”
托尼：“公關部失去了詩意表達的自由。”
旁白：羅德把獨立測試證據放進公開文件。
旁白：是否公開你的名字，仍留著未勾選的單獨授權欄。
佩珀：“你想實名說明，還是由團隊統一發布？”
# CHOICE｜斯塔克新聞準備室的當前決定
#### A｜同意實名闡述自己的發現，同時保留研究歸屬
旁白：公告列出你的獨立貢獻與授權範圍，不把發現歸為斯塔克個人成果。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5ZCM5oSP5a6e5ZCN6ZiQ6L-w6Ieq5bex55qE5Y-R546w77yM5ZCM5pe25L-d55WZ56CU56m25b2S5bGe,c10s01_a⟧
#### B｜暫不公開身份，由團隊發佈結論與可核驗數據
旁白：你的名字留在授權檔案內，對外說明不洩露個人位置與履歷。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5pqC5LiN5YWs5byA6Lqr5Lu977yM55Sx5Zui6Zif5Y-R5biD57uT6K665LiO5Y-v5qC46aqM5pWw5o2u⟧
# ·

# SCENE｜燈塔基金會會議室
⟦BG|bg_c10s02|%E7%87%88%E5%A1%94%E5%9F%BA%E9%87%91%E6%9C%83%E6%9C%83%E8%AD%B0%E5%AE%A4⟧
⟦TIME|16%3A35⟧
⟦IF|c10s01_a⟧
旁白：公告列出你的獨立貢獻與授權範圍，不把發現歸為斯塔克個人成果。
⟦ELSE⟧
旁白：你的名字留在授權檔案內，對外說明不洩露個人位置與履歷。
⟦/IF⟧
旁白：維爾沒有否認擴容單。
维尔：“英雄總在。只是從不同時到達所有地方。”
旁白：她展示五座城市爭搶同一條救援通道的記錄。
托尼：“所以你決定讓所有城市變成一個地方？”
旁白：維爾把手放在歸巢中心的模型上。
维尔：“你會怎樣回答那些排在後面的人？”
# CHOICE｜燈塔基金會會議室的當前決定
#### A｜承認資源不公，要求以透明分配與可撤回試點修復
旁白：救援短缺記錄被納入整改，但強制合併仍被明確反對。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5om_6K6k6LWE5rqQ5LiN5YWs77yM6KaB5rGC5Lul6YCP5piO5YiG6YWN5LiO5Y-v5pKk5Zue6K-V54K55L-u5aSN,c10s02_a⟧
#### B｜聚焦未經同意的風險，要求先停用危險部署再議改革
旁白：團隊正式提交停用與替代運輸方案，改革討論保留獨立日程。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~6IGa54Sm5pyq57uP5ZCM5oSP55qE6aOO6Zmp77yM6KaB5rGC5YWI5YGc55So5Y2x6Zmp6YOo572y5YaN6K6u5pS56Z2p⟧
# ·

# SCENE｜基金會裝置審計室
⟦BG|bg_c10s03|%E5%9F%BA%E9%87%91%E6%9C%83%E8%A3%9D%E7%BD%AE%E5%AF%A9%E8%A8%88%E5%AE%A4⟧
⟦TIME|17%3A10⟧
⟦IF|c10s02_a⟧
旁白：救援短缺記錄被納入整改，但強制合併仍被明確反對。
⟦ELSE⟧
旁白：團隊正式提交停用與替代運輸方案，改革討論保留獨立日程。
⟦/IF⟧
旁白：維爾親自簽發的人工確認令從審計機列印出來。
旁白：沒有隱身的AI，也沒有替她作決定的外星程序。
维尔：“是我批准的。我不打算讓你們替我開脫。”
旁白：佩珀把簽名與裝置時間線一同封存。
旁白：第三枚主錨已運往跨河調度站，部署時限提前了。
托尼：“你想把什麼先交給獨立調查組？”
⟦SET|c10_fact⟧
⟦MG|g_save_world_then_dinner_v1_c10_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜基金會裝置審計室的當前決定
#### A｜先提交完整責任鏈與原始數據，阻止選擇性披露
旁白：完整時間線進入第三方封存，托尼自己的失察也在其中。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI5o-Q5Lqk5a6M5pW06LSj5Lu76ZO-5LiO5Y6f5aeL5pWw5o2u77yM6Zi75q2i6YCJ5oup5oCn5oqr6Zyy,c10s03_a⟧
#### B｜先提交足以暫停部署的關鍵證據，再分批補齊人員保護材料
旁白：停用申請立即啟動，涉及一線人員隱私的部分分開處理。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5o-Q5Lqk6Laz5Lul5pqC5YGc6YOo572y55qE5YWz6ZSu6K-B5o2u77yM5YaN5YiG5om56KGl6b2Q5Lq65ZGY5L-d5oqk5p2Q5paZ⟧
# ·

# SCENE｜大廈電梯前廳
⟦BG|bg_c10s04|%E5%A4%A7%E5%BB%88%E9%9B%BB%E6%A2%AF%E5%89%8D%E5%BB%B3⟧
⟦TIME|18%3A00⟧
⟦IF|c10s03_a⟧
旁白：完整時間線進入第三方封存，托尼自己的失察也在其中。
⟦ELSE⟧
旁白：停用申請立即啟動，涉及一線人員隱私的部分分開處理。
⟦/IF⟧
⟦IF|c10_fact⟧
⟦/IF⟧
旁白：佩珀把下一輪行動的指揮席留給你。
佩珀：“別以為我們對他客氣，是因為他籤支票。”
托尼：“我也正在適應。”
旁白：電梯沒有被托尼設成只能停在頂層。
旁白：他拿出一張普通餐廳的地址，沒有預約確認。
托尼：“休息窗口，你想出門，還是留在這裡？”
⟦MG|g_save_world_then_dinner_v1_c10_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜大廈電梯前廳的當前決定
#### A｜願意安排一次明確不執行任務的共同休息
旁白：行程只寫地點與返回時間，私人意味仍以你已表達的邊界為準。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5oS_5oSP5a6J5o6S5LiA5qyh5piO56Gu5LiN5omn6KGM5Lu75Yqh55qE5YWx5ZCM5LyR5oGv,c10s04_a⟧
#### B｜選擇獨處或與其他朋友休息，不接受此刻的邀約
旁白：休息安排交還給你，托尼沒有製造必須同行的技術理由。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~6YCJ5oup54us5aSE5oiW5LiO5YW25LuW5pyL5Y-L5LyR5oGv77yM5LiN5o6l5Y-X5q2k5Yi755qE6YKA57qm⟧
# ·
旁白：未來一天的行動表裡，終於出現一段沒有任務的空白。



# CHAPTER 11｜第一次約會沒有戰術簡報
⟦GOAL|在危機間隙明確親密意願與合作邊界|在危機間隙明確親密意願與合作邊界⟧
⟦DONE|say|表達願意、暫緩或不願意的相處節奏|表達判斷與邊界|旁白：對方把當前記錄留在你看得見的位置，等你說明準備如何處理。⟧
⟦DONE|flag|c11_fact|核實本章事實|旁白：兩份互不依賴的現場記錄被並列保留，結論仍需要逐項核對。⟧

# SCENE｜紐約河邊餐館
⟦BG|bg_c11s01|%E7%B4%90%E7%B4%84%E6%B2%B3%E9%82%8A%E9%A4%90%E9%A4%A8⟧
⟦TIME|19%3A00⟧
⟦IF|c10s04_a⟧
旁白：行程只寫地點與返回時間，私人意味仍以你已表達的邊界為準。
⟦ELSE⟧
旁白：休息安排交還給你，托尼沒有製造必須同行的技術理由。
⟦/IF⟧
⟦IF|romance_closed⟧
旁白：餐館按兩人確認的朋友式休息安排留了位置。
旁白：托尼看了眼菜單，沒有啟動任何評分軟體。
托尼：“不做演示，不談融資，只吃晚飯。”
旁白：戰甲箱留在不擋出口的位置。
旁白：河面交通正常，值班組仍在工作。
托尼：“聊食物，還是聊今天誰的笑話最差？”
⟦ELSE⟧
旁白：餐館的椅子比斯塔克大廈的便宜很多。
旁白：托尼看著菜單，第一次沒有先調出評分。
托尼：“今晚我只承諾一件事，不評價烤箱。”
旁白：戰甲箱安靜地放在椅邊，沒有擋住出口。
旁白：服務員留給兩人一段不被打斷的時間。
托尼：“想聽我說，還是先告訴我今天最糟的一刻？”
⟦/IF⟧
# CHOICE｜紐約河邊餐館的當前決定
#### A｜願意談私人感受，同時保留不回答某些問題的權利
旁白：菜單被推到一旁，話題按你願意分享的範圍展開。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5oS_5oSP6LCI56eB5Lq65oSf5Y-X77yM5ZCM5pe25L-d55WZ5LiN5Zue562U5p-Q5Lqb6Zeu6aKY55qE5p2D5Yip,c11s01_a⟧
#### B｜希望保持輕鬆話題或朋友式相處
旁白：兩人把討論留在食物與見聞，私人問題沒有被追問。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5biM5pyb5L-d5oyB6L275p2-6K-d6aKY5oiW5pyL5Y-L5byP55u45aSE⟧
# ·

# SCENE｜餐館後側露臺
⟦BG|bg_c11s02|%E9%A4%90%E9%A4%A8%E5%BE%8C%E5%81%B4%E9%9C%B2%E8%87%BA⟧
⟦TIME|19%3A35⟧
⟦IF|c11s01_a⟧
旁白：菜單被推到一旁，話題按你願意分享的範圍展開。
⟦ELSE⟧
旁白：兩人把討論留在食物與見聞，私人問題沒有被追問。
⟦/IF⟧
⟦IF|romance_closed⟧
旁白：露臺的風吹起一角菜單。
旁白：托尼在普通社交距離停下，沒有伸手。
托尼：“我們可以回去，也可以在這裡待一會兒。”
旁白：他看了眼路燈，把話題留給你。
旁白：河面仍是一條普通燈帶。
托尼：“你想怎樣度過這段休息？”
⟦ELSE⟧
旁白：露臺上沒有佈置花，也沒有藏著攝像機。
旁白：托尼停在足夠你轉身的位置。
托尼：“我想靠近你。先問，不猜。”
旁白：他沒有伸手，等著你決定這一刻的距離。
旁白：河面倒映著一條並不壯觀的普通燈帶。
托尼：“現在這樣，還是再近一點？”
⟦/IF⟧
# CHOICE｜餐館後側露臺的當前決定
#### A｜明確願意靠近或接吻，並說明自己的舒適方式
旁白：托尼按已經表達的許可靠近，任何停頓或撤回都會使動作停止。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5piO56Gu5oS_5oSP6Z2g6L-R5oiW5o6l5ZC777yM5bm26K-05piO6Ieq5bex55qE6IiS6YCC5pa55byP,c11s02_a⟧
#### B｜暫緩或拒絕身體親近，保持原來的距離
旁白：托尼留在原處，沒有失落懲罰，也沒有把拒絕包裝成玩笑。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5pqC57yT5oiW5ouS57ud6Lqr5L2T5Lqy6L-R77yM5L-d5oyB5Y6f5p2l55qE6Led56a7⟧
# ·
⟦IF|c11s02_a⟧
⟦IF|romance_closed⟧
旁白：兩人保留此前確認的朋友邊界。
⟦ELSE⟧
⟦CG|hl_06|托尼在河岸露臺等待明確許可後靠近，第一人稱浪漫近景⟧
⟦/IF⟧
⟦/IF⟧

# SCENE｜餐館入口內側
⟦BG|bg_c11s03|%E9%A4%90%E9%A4%A8%E5%85%A5%E5%8F%A3%E5%85%A7%E5%81%B4⟧
⟦TIME|19%3A50⟧
⟦IF|c11s02_a⟧
旁白：托尼按已經表達的許可靠近，任何停頓或撤回都會使動作停止。
⟦ELSE⟧
旁白：托尼留在原處，沒有失落懲罰，也沒有把拒絕包裝成玩笑。
⟦/IF⟧
旁白：入口處的一隻空杯浮起半寸，又落回原位。
星期五：“短暫漣漪。遠端值班組已完成安全退載。”
旁白：沒有傷員，也沒有需要兩人立刻接管的現場。
旁白：托尼把伸向戰甲箱的手收了回來。
托尼：“有人會處理，不等於我不在乎。”
旁白：值班記錄仍在，返回大廈或結束休息都來得及。
⟦SET|c11_fact⟧
⟦MG|g_save_world_then_dinner_v1_c11_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜餐館入口內側的當前決定
#### A｜認可值班組處理，按原約定完成休息
旁白：兩人留出最後一段休息時間，技術複核由輪班組完成。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~6K6k5Y-v5YC854-t57uE5aSE55CG77yM5oyJ5Y6f57qm5a6a5a6M5oiQ5LyR5oGv,c11s03_a⟧
#### B｜願意返回協助複核，但不把休息視為錯誤
旁白：複核請求進入公開值班隊列，約會不會被登記成事故原因。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5oS_5oSP6L-U5Zue5Y2P5Yqp5aSN5qC477yM5L2G5LiN5oqK5LyR5oGv6KeG5Li66ZSZ6K-v⟧
# ·

# SCENE｜餐館外河岸步道
⟦BG|bg_c11s04|%E9%A4%90%E9%A4%A8%E5%A4%96%E6%B2%B3%E5%B2%B8%E6%AD%A5%E9%81%93⟧
⟦TIME|20%3A15⟧
⟦IF|c11s03_a⟧
旁白：兩人留出最後一段休息時間，技術複核由輪班組完成。
⟦ELSE⟧
旁白：複核請求進入公開值班隊列，約會不會被登記成事故原因。
⟦/IF⟧
⟦IF|c11_fact⟧
⟦/IF⟧
⟦IF|romance_closed⟧
旁白：路燈沒有追著兩人移動。
旁白：托尼把餐費單收起來，沒有重新拿出訂位卡。
托尼：“下次活動也會先問，不預留你的答案。”
旁白：他停在通往不同方向的路口。
旁白：遠處警戒燈開始為明天的演練亮起。
托尼：“回去，還是你還有自己的安排？”
⟦ELSE⟧
旁白：步道的路燈沒有追著兩人移動。
旁白：托尼抬頭看了一眼，笑了。
托尼：“我居然認真考慮過在空中訂餐廳。”
旁白：他把那張空白訂位卡重新拿出來。
托尼：“這次的下一頓，我希望也有你。”
旁白：遠處警戒燈開始為明天的疏散演練亮起。
⟦/IF⟧
⟦MG|g_save_world_then_dinner_v1_c11_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜餐館外河岸步道的當前決定
#### A｜願意繼續發展戀愛關係，但承諾仍需逐步兌現
旁白：下一次相處被記錄為雙方同意的約會，未定義任何排他承諾。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5oS_5oSP57un57ut5Y-R5bGV5oGL54ix5YWz57O777yM5L2G5om_6K-65LuN6ZyA6YCQ5q2l5YWR546w,c11s04_a⟧
#### B｜暫緩進一步親密，希望繼續瞭解且由自己決定節奏
旁白：私人關係停在已確認的程度，工作權限保持獨立。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5pqC57yT6L-b5LiA5q2l5Lqy5a-G77yM5biM5pyb57un57ut5LqG6Kej5LiU55Sx6Ieq5bex5Yaz5a6a6IqC5aWP⟧
#### C｜明確只做朋友或停止戀愛追求
旁白：托尼收住追求，不以工作、裝備或失望要求你改口。
⟦SET|romance_closed⟧
⟦OPT|C|set:authored~save-world-then-dinner-v1,intent~5piO56Gu5Y-q5YGa5pyL5Y-L5oiW5YGc5q2i5oGL54ix6L-95rGC⟧
# ·
旁白：第一枚主錨在遠處完成了提前喚醒。



# CHAPTER 12｜全世界都想搭這班末班車
⟦GOAL|確定疏散原則，建立三錨聯動計劃|確定疏散原則，建立三錨聯動計劃⟧
⟦DONE|say|提出人員撤離優先級、訊息說明或備用路線|表達判斷與邊界|旁白：對方把當前記錄留在你看得見的位置，等你說明準備如何處理。⟧
⟦DONE|flag|c12_fact|核實本章事實|旁白：兩份互不依賴的現場記錄被並列保留，結論仍需要逐項核對。⟧

# SCENE｜城市聯合指揮廳
⟦BG|bg_c12s01|%E5%9F%8E%E5%B8%82%E8%81%AF%E5%90%88%E6%8C%87%E6%8F%AE%E5%BB%B3⟧
⟦TIME|06%3A30⟧
⟦IF|c11s04_a⟧
旁白：下一次相處被記錄為雙方同意的約會，未定義任何排他承諾。
⟦ELSE⟧
旁白：私人關係按新的界限記錄，工作上的信任與權限不受影響。
⟦/IF⟧
旁白：第三天清晨，三座主錨都開始響應歸巢中心。
旁白：史蒂夫把疏散地圖分成了能步行完成的小區塊。
旁白：羅德標出空中運輸的容量，沒有把它畫成無限。
托尼：“好消息，我們終於有一份不靠我臨場發揮的計劃。”
旁白：佩珀把行動不便者與醫療點單獨列出。
史蒂夫：“你要先補哪一處缺口？”
# CHOICE｜城市聯合指揮廳的當前決定
#### A｜先補無障礙與醫療撤離，其他人員按區塊錯峰
旁白：醫療撤離隊獲得明確通道，普通區塊同步收到錯峰說明。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI6KGl5peg6Zqc56KN5LiO5Yy755aX5pKk56a777yM5YW25LuW5Lq65ZGY5oyJ5Yy65Z2X6ZSZ5bOw,c12s01_a⟧
#### B｜先補公眾訊息與集合點，避免人群衝向同一出口
旁白：每個區塊形成可核對的集合點，醫療與無障礙支援隨組進入。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI6KGl5YWs5LyX5L-h5oGv5LiO6ZuG5ZCI54K577yM6YG_5YWN5Lq6576k5Yay5ZCR5ZCM5LiA5Ye65Y-j⟧
# ·

# SCENE｜指揮廳模型桌
⟦BG|bg_c12s02|%E6%8C%87%E6%8F%AE%E5%BB%B3%E6%A8%A1%E5%9E%8B%E6%A1%8C⟧
⟦TIME|07%3A10⟧
⟦IF|c12s01_a⟧
旁白：醫療撤離隊獲得明確通道，普通區塊同步收到錯峰說明。
⟦ELSE⟧
旁白：每個區塊形成可核對的集合點，醫療與無障礙支援隨組進入。
⟦/IF⟧
旁白：三錨模型在單點斷電後裂出一道更大的缺口。
旁白：布魯斯把炸燬方案移出了可執行欄。
斯特兰奇：“我也不能把它圈起來假裝不存在。”
托尼：“你毀掉了我最常見的兩個備選方案。”
旁白：三枚確認鍵與獨立中止鍵都已完成測試。
布鲁斯：“你希望怎樣分配操作者與停止權？”
# CHOICE｜指揮廳模型桌的當前決定
#### A｜三名操作者分別控制一錨，任何一人可中止危險步驟
旁白：控制權被分散，所有人員能看見當前步驟與停止信號。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5LiJ5ZCN5pON5L2c6ICF5YiG5Yir5o6n5Yi25LiA6ZSa77yM5Lu75L2V5LiA5Lq65Y-v5Lit5q2i5Y2x6Zmp5q2l6aqk,c12s02_a⟧
#### B｜保留雙重現場確認，設獨立中止員監看全局
旁白：中止員不兼任主錨操作者，行動不依賴一個人同時處理所有訊息。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5L-d55WZ5Y-M6YeN546w5Zy656Gu6K6k77yM6K6-54us56uL5Lit5q2i5ZGY55uR55yL5YWo5bGA⟧
# ·

# SCENE｜跨河調度站觀察臺
⟦BG|bg_c12s03|%E8%B7%A8%E6%B2%B3%E8%AA%BF%E5%BA%A6%E7%AB%99%E8%A7%80%E5%AF%9F%E8%87%BA⟧
⟦TIME|08%3A00⟧
⟦IF|c12s02_a⟧
旁白：控制權被分散，所有人員能看見當前步驟與停止信號。
⟦ELSE⟧
旁白：中止員不兼任主錨操作者，行動不依賴一個人同時處理所有訊息。
⟦/IF⟧
旁白：遠端三錨首次完成同步回報。
旁白：預演表明，必須先疏散人員，再分段退載與釋放邊界。
娜塔莎：“最難的步驟不是按鍵。是等別人說準備好了。”
旁白：托尼把本人的確認鍵鎖在公開面板上。
旁白：地面通道較慢，容量穩定；空中通道更快，受天氣限制。
娜塔莎：“你要讓哪條成為主線，另一條怎樣兜底？”
⟦SET|c12_fact⟧
⟦MG|g_save_world_then_dinner_v1_c12_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜跨河調度站觀察臺的當前決定
#### A｜以地面分區疏散為主，空中運輸重點支援醫療與斷路區
旁白：地面指揮與鄰里協作成為首要網路，羅德預留醫療機位。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5Lul5Zyw6Z2i5YiG5Yy655aP5pWj5Li65Li777yM56m65Lit6L-Q6L6T6YeN54K55pSv5o-05Yy755aX5LiO5pat6Lev5Yy6,c12s03_a⟧
#### B｜以空中接力疏散為主，地面路線保留無障礙與天氣備份
旁白：空中隊先接斷路區，地面安全隊守住所有備用集合點。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5Lul56m65Lit5o6l5Yqb55aP5pWj5Li65Li777yM5Zyw6Z2i6Lev57q_5L-d55WZ5peg6Zqc56KN5LiO5aSp5rCU5aSH5Lu9⟧
# ·

# SCENE｜指揮廳出發區
⟦BG|bg_c12s04|%E6%8C%87%E6%8F%AE%E5%BB%B3%E5%87%BA%E7%99%BC%E5%8D%80⟧
⟦TIME|08%3A30⟧
⟦IF|c12s03_a⟧
旁白：地面指揮與鄰里協作成為首要網路，羅德預留醫療機位。
⟦ELSE⟧
旁白：空中隊先接斷路區，地面安全隊守住所有備用集合點。
⟦/IF⟧
⟦IF|c12_fact⟧
⟦/IF⟧
旁白：出發區的螢幕上，沒有任何人的名字被寫成可消耗資源。
旁白：史蒂夫和羅德都已準備好接受主次安排。
旁白：托尼扣好手套，轉過頭看你。
托尼：“決定路線。我負責把裝備帶到該去的地方。”
旁白：維爾的中心站向全部主錨發出了提前啟動請求。
罗德：“現在定，還是先安排一次短段演練？”
⟦MG|g_save_world_then_dinner_v1_c12_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜指揮廳出發區的當前決定
#### A｜正式確定地面主線並分區推進，先處理醫療缺口
旁白：地面路線正式生效，空中機位保持定向支援與備用。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5q2j5byP56Gu5a6a5Zyw6Z2i5Li757q_5bm25YiG5Yy65o6o6L-b77yM5YWI5aSE55CG5Yy755aX57y65Y-j,c12s04_a⟧
#### B｜正式確定空中主線並演練失效回落，保住地面備份
旁白：空中接力正式生效，天氣中止條件與地面接回點同時啟用。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5q2j5byP56Gu5a6a56m65Lit5Li757q_5bm25ryU57uD5aSx5pWI5Zue6JC977yM5L-d5L2P5Zyw6Z2i5aSH5Lu9⟧
# ·
旁白：中心站門口，有一條未被歸巢中心接管的檢修線。



# CHAPTER 13｜你的城市，不是他的戰損報表
⟦GOAL|兌現疏散方案，取得中央站的安全進入窗口|兌現疏散方案，取得中央站的安全進入窗口⟧
⟦DONE|say|協調一個具體分工、撤離調整或訊息補救|表達判斷與邊界|旁白：對方把當前記錄留在你看得見的位置，等你說明準備如何處理。⟧
⟦DONE|flag|c13_fact|核實本章事實|旁白：兩份互不依賴的現場記錄被並列保留，結論仍需要逐項核對。⟧
⟦IF|c12s04_a⟧

# SCENE｜地面疏散集結站
⟦BG|bg_c13s01|%E5%9C%B0%E9%9D%A2%E7%96%8F%E6%95%A3%E9%9B%86%E7%B5%90%E7%AB%99⟧
⟦TIME|09%3A00⟧
⟦IF|c12s04_a⟧
旁白：地面路線正式生效，空中機位保持定向支援與備用。
⟦ELSE⟧
旁白：空中接力正式生效，天氣中止條件與地面接回點同時啟用。
⟦/IF⟧
旁白：地面集結站按已確認的主線開放。
旁白：史蒂夫沒有讓隊伍追著他的盾牌跑。
史蒂夫：“每組留下一個能複述路線的人。”
旁白：托尼半跪在支撐架邊，檢查最不起眼的一顆固定栓。
旁白：一段臺階因相位震動出現錯位，輪椅隊需要繞行。
史蒂夫：“改這組路線，還是先加固這一段？”
⟦ELSE⟧

# SCENE｜空中疏散接力平臺
⟦BG|bg_c13s01_alt|%E7%A9%BA%E4%B8%AD%E7%96%8F%E6%95%A3%E6%8E%A5%E5%8A%9B%E5%B9%B3%E8%87%BA⟧
⟦TIME|09%3A00⟧
⟦IF|c12s04_a⟧
旁白：地面路線正式生效，空中機位保持定向支援與備用。
⟦ELSE⟧
旁白：空中接力正式生效，天氣中止條件與地面接回點同時啟用。
⟦/IF⟧
旁白：空中接力平臺按已確認的主線開放。
旁白：羅德逐一核對風速和每一組的重量餘量。
罗德：“飛得快，不等於可以漏掉確認。”
旁白：托尼檢查擔架鎖釦，沒有擅自增載入客。
旁白：一組人員需要更長時間轉移，天氣窗口正在縮短。
罗德：“轉到地面備份，還是先啟用較近的平臺？”
⟦/IF⟧
# CHOICE｜地面疏散集結站的當前決定
#### A｜將受影響組轉入已驗證的備用路線，優先保持醫療資源
旁白：受影響人員轉向備用路線，醫療支援不被擠佔，原路線註明限制。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5bCG5Y-X5b2x5ZON57uE6L2s5YWl5bey6aqM6K-B55qE5aSH55So6Lev57q_77yM5LyY5YWI5L-d5oyB5Yy755aX6LWE5rqQ,c13s01_a⟧
#### B｜先修復或縮短當前轉移段，通過風險核對再放行
旁白：現場隊調整當前通道或接力段，確認等候區容量和中止條件後放行。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5L-u5aSN5oiW57yp55-t5b2T5YmN6L2s56e75q6177yM6YCa6L-H6aOO6Zmp5qC45a-55YaN5pS-6KGM⟧
# ·

# SCENE｜中央站外圍檢修口
⟦BG|bg_c13s02|%E4%B8%AD%E5%A4%AE%E7%AB%99%E5%A4%96%E5%9C%8D%E6%AA%A2%E4%BF%AE%E5%8F%A3⟧
⟦TIME|10%3A10⟧
⟦IF|c13s01_a⟧
旁白：受影響人員轉向備用路線，醫療支援不被擠佔，原路線註明限制。
⟦ELSE⟧
旁白：現場隊調整當前通道或接力段，確認等候區容量和中止條件後放行。
⟦/IF⟧
旁白：檢修口沒有被徹底封死，維爾站在門後。
维尔：“我保留了人能撤出去的路。”
娜塔莎：“你卻準備替整座城決定進不進去。”
旁白：維爾沒有把手從人工鎖上拿開。
旁白：她願意交出一段窗口，條件是公開說明救援分配的舊問題。
托尼：“你希望先確認哪一項能被兌現？”
# CHOICE｜中央站外圍檢修口的當前決定
#### A｜先確認窗口真實與人員撤離，再公開討論改革訴求
旁白：檢修門完成短時往返驗證，改革訴求被交給獨立公開程序。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI56Gu6K6k56qX5Y-j55yf5a6e5LiO5Lq65ZGY5pKk56a777yM5YaN5YWs5byA6K6o6K665pS56Z2p6K-J5rGC,c13s02_a⟧
#### B｜先留下公開見證，承諾調查舊問題但不交換免責
旁白：見證記錄建立，維爾交出窗口不等於獲得豁免或替你制定立場。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI55WZ5LiL5YWs5byA6KeB6K-B77yM5om_6K-66LCD5p-l5pen6Zeu6aKY5L2G5LiN5Lqk5o2i5YWN6LSj⟧
# ·

# SCENE｜中央站配電廊
⟦BG|bg_c13s03|%E4%B8%AD%E5%A4%AE%E7%AB%99%E9%85%8D%E9%9B%BB%E5%BB%8A⟧
⟦TIME|11%3A00⟧
⟦IF|c13s02_a⟧
旁白：檢修門完成短時往返驗證，改革訴求被交給獨立公開程序。
⟦ELSE⟧
旁白：見證記錄建立，維爾交出窗口不等於獲得豁免或替你制定立場。
⟦/IF⟧
旁白：配電廊仍使用舊式機械聯鎖。
旁白：娜塔莎用現場圖驗證了維爾留下的窗口。
布鲁斯：“它真的能停。只是沒有自動程序願意等這麼久。”
旁白：托尼沒有接入遠程管理員權限。
旁白：第一批撤離人員已在外側完成報數。
布鲁斯：“先完成裝置隔離，還是先複核最後一組報數？”
⟦SET|c13_fact⟧
⟦MG|g_save_world_then_dinner_v1_c13_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜中央站配電廊的當前決定
#### A｜先完成隔離但不啟動退載，等待最後一組確認
旁白：裝置準備完畢，啟動鍵仍保持鎖定，不以進度替代人員確認。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI5a6M5oiQ6ZqU56a75L2G5LiN5ZCv5Yqo6YCA6L2977yM562J5b6F5pyA5ZCO5LiA57uE56Gu6K6k,c13s03_a⟧
#### B｜先複核人員報數，再讓裝置按確認節奏隔離
旁白：最後一組人數得到交叉核對，隔離步驟隨之依次完成。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5aSN5qC45Lq65ZGY5oql5pWw77yM5YaN6K6p6K6-5aSH5oyJ56Gu6K6k6IqC5aWP6ZqU56a7⟧
# ·

# SCENE｜中央站內部門廊
⟦BG|bg_c13s04|%E4%B8%AD%E5%A4%AE%E7%AB%99%E5%85%A7%E9%83%A8%E9%96%80%E5%BB%8A⟧
⟦TIME|11%3A40⟧
⟦IF|c13s03_a⟧
旁白：裝置準備完畢，啟動鍵仍保持鎖定，不以進度替代人員確認。
⟦ELSE⟧
旁白：最後一組人數得到交叉核對，隔離步驟隨之依次完成。
⟦/IF⟧
⟦IF|c13_fact⟧
⟦/IF⟧
旁白：三枚主錨等待最終進入指令。
旁白：托尼打開戰甲的前甲，先把主控座椅讓了出來。
托尼：“不用證明你敢進去。告訴我你打算怎樣出來。”
旁白：娜塔莎把最後一條外部通訊線留在門邊。
旁白：中央站深處傳來第一聲不在計劃內的裝置重啟。
托尼：“你要把誰放在最容易被忽略的位置？”
⟦MG|g_save_world_then_dinner_v1_c13_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜中央站內部門廊的當前決定
#### A｜自己協調主控，要求托尼與獨立中止員分別守住退出鏈
旁白：主控、能源和中止權分別落位，任何一人失聯都有替補。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~6Ieq5bex5Y2P6LCD5Li75o6n77yM6KaB5rGC5omY5bC85LiO54us56uL5Lit5q2i5ZGY5YiG5Yir5a6I5L2P6YCA5Ye66ZO-,c13s04_a⟧
#### B｜自己負責最薄弱錨點的判斷，通過現場隊回報，主控交給合資格人員
旁白：薄弱錨點由現場隊向你直接回報，主控流程由合資格人員主持。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~6Ieq5bex6LSf6LSj5pyA6JaE5byx6ZSa54K555qE5Yik5pat77yM6YCa6L-H546w5Zy66Zif5Zue5oql77yM5Li75o6n5Lqk57uZ5ZCI6LWE5qC85Lq65ZGY⟧
# ·
旁白：中央站深處，一盞舊保護燈重新亮了起來。



# CHAPTER 14｜鋼鐵俠申請一次服從指揮
⟦GOAL|實施分段退載，阻止任何人被當成永久錨點|實施分段退載，阻止任何人被當成永久錨點⟧
⟦DONE|say|說明一個繼續、中止或交接的可驗證條件|表達判斷與邊界|旁白：對方把當前記錄留在你看得見的位置，等你說明準備如何處理。⟧
⟦DONE|flag|c14_fact|核實本章事實|旁白：兩份互不依賴的現場記錄被並列保留，結論仍需要逐項核對。⟧

# SCENE｜中央站人工主控室
⟦BG|bg_c14s01|%E4%B8%AD%E5%A4%AE%E7%AB%99%E4%BA%BA%E5%B7%A5%E4%B8%BB%E6%8E%A7%E5%AE%A4⟧
⟦TIME|12%3A10⟧
⟦IF|c13s04_a⟧
旁白：主控、能源和中止權分別落位，任何一人失聯都有替補。
⟦ELSE⟧
旁白：薄弱錨點由現場隊向你直接回報，主控流程由合資格人員主持。
⟦/IF⟧
旁白：主控室接住了上一輪交接，權限狀態與外部一致。
布鲁斯：“現在每一次成功，都要讓另一個人也看得見。”
旁白：托尼把戰甲的自主介入模式關到受控級。
托尼：“我努力把‘聽你的’說得不那麼像奇蹟。”
旁白：第三錨尚未給出穩定確認，第一錨已接近釋放窗口。
布鲁斯：“等待、縮小步長，還是先執行退出檢查？”
# CHOICE｜中央站人工主控室的當前決定
#### A｜縮小釋放步長，等待第三錨穩定後繼續
旁白：第一錨保持低負載，第三錨得到補充確認時間。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~57yp5bCP6YeK5pS-5q2l6ZW_77yM562J5b6F56ys5LiJ6ZSa56iz5a6a5ZCO57un57ut,c14s01_a⟧
#### B｜執行退出檢查，確認可恢復再重新同步
旁白：退出檢查通過，已完成部分保持安全，下一輪同步重新開始。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5omn6KGM6YCA5Ye65qOA5p-l77yM56Gu6K6k5Y-v5oGi5aSN5YaN6YeN5paw5ZCM5q2l⟧
# ·

# SCENE｜中央站邊界走廊
⟦BG|bg_c14s02|%E4%B8%AD%E5%A4%AE%E7%AB%99%E9%82%8A%E7%95%8C%E8%B5%B0%E5%BB%8A⟧
⟦TIME|12%3A35⟧
⟦IF|c14s01_a⟧
旁白：第一錨保持低負載，第三錨得到補充確認時間。
⟦ELSE⟧
旁白：退出檢查通過，已完成部分保持安全，下一輪同步重新開始。
⟦/IF⟧
旁白：邊界走廊的燈一盞盞熄滅，又按舊順序亮起。
斯特兰奇：“不是新敵人。是系統在回滾。”
托尼：“它跟我一樣，不喜歡承認計劃需要修改。”
旁白：舊保護程序正在把低負載誤認成故障。
旁白：機械旁路就在計劃標出的側門內，不需要有人留下。
托尼：“按既定旁路走，還是先撤回一段保留餘量？”
# CHOICE｜中央站邊界走廊的當前決定
#### A｜按已驗證旁路解除回滾，嚴格保留退出餘量
旁白：保護回滾被逐段解除，通道沒有把任何人鎖進核心。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5oyJ5bey6aqM6K-B5peB6Lev6Kej6Zmk5Zue5rua77yM5Lil5qC85L-d55WZ6YCA5Ye65L2Z6YeP,c14s02_a⟧
#### B｜先撤回一段負載，再由兩組交叉確認旁路
旁白：邊界釋放放慢，現場人員保持完整退出條件後繼續。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5pKk5Zue5LiA5q616LSf6L2977yM5YaN55Sx5Lik57uE5Lqk5Y-J56Gu6K6k5peB6Lev⟧
# ·

# SCENE｜中央站確認平臺
⟦BG|bg_c14s03|%E4%B8%AD%E5%A4%AE%E7%AB%99%E7%A2%BA%E8%AA%8D%E5%B9%B3%E8%87%BA⟧
⟦TIME|13%3A00⟧
⟦IF|c14s02_a⟧
旁白：保護回滾被逐段解除，通道沒有把任何人鎖進核心。
⟦ELSE⟧
旁白：邊界釋放放慢，現場人員保持完整退出條件後繼續。
⟦/IF⟧
旁白：空著的核心座艙連續完成兩次釋放。
旁白：布魯斯把“需要活人留守”的舊標記徹底刪除。
娜塔莎：“最後一組，先等回報。”
旁白：托尼看著你，沒有搶先替你落下確認鍵。
旁白：外部安全員報來最後一個可撤離窗口。
托尼：“繼續這一段，還是先讓所有人重新核對出口？”
⟦SET|c14_fact⟧
⟦MG|g_save_world_then_dinner_v1_c14_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜中央站確認平臺的當前決定
#### A｜確認外部與三錨全部回報後繼續
旁白：最後一段退載進入同步，所有人的退出鏈保持開啟。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~56Gu6K6k5aSW6YOo5LiO5LiJ6ZSa5YWo6YOo5Zue5oql5ZCO57un57ut,c14s03_a⟧
#### B｜先再次複核出口與人員，再授權最後一段
旁白：出口複核清楚，短暫延遲被吸收在已經保留的餘量中。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5YaN5qyh5aSN5qC45Ye65Y-j5LiO5Lq65ZGY77yM5YaN5o6I5p2D5pyA5ZCO5LiA5q61⟧
# ·
⟦CG|hl_07|女主在主控位協調，托尼於獨立能源位回報，空座艙保持安全⟧

# SCENE｜中央站撤離艙口
⟦BG|bg_c14s04|%E4%B8%AD%E5%A4%AE%E7%AB%99%E6%92%A4%E9%9B%A2%E8%89%99%E5%8F%A3⟧
⟦TIME|13%3A20⟧
⟦IF|c14s03_a⟧
旁白：最後一段退載進入同步，所有人的退出鏈保持開啟。
⟦ELSE⟧
旁白：出口複核清楚，短暫延遲被吸收在已經保留的餘量中。
⟦/IF⟧
⟦IF|c14_fact⟧
⟦/IF⟧
旁白：撤離艙口打開，羅德先數了人，再數裝備。
罗德：“少一塊裝甲我不會寫遺書。少個人不行。”
托尼：“你的關懷方式很適合做橫幅。”
旁白：最後一枚主錨被轉為可公開檢查的離線狀態。
旁白：維爾仍在中心站內，控制權已經不在她手裡。
罗德：“你要先接走她，還是先把證據交出去？”
⟦MG|g_save_world_then_dinner_v1_c14_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜中央站撤離艙口的當前決定
#### A｜安排受控救援維爾，同時由另一組轉交證據
旁白：救援與取證分開執行，維爾被帶離危險區且無法接觸裝置。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5a6J5o6S5Y-X5o6n5pWR5o-057u05bCU77yM5ZCM5pe255Sx5Y-m5LiA57uE6L2s5Lqk6K-B5o2u,c14s04_a⟧
#### B｜先固定核心證據，由具備權限的救援組接走維爾
旁白：證據交接完成，維爾被獨立救援組帶出，不以救援交換免責。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5Zu65a6a5qC45b-D6K-B5o2u77yM55Sx5YW35aSH5p2D6ZmQ55qE5pWR5o-057uE5o6l6LWw57u05bCU⟧
# ·
旁白：城市讀數恢復後，調查組要求收到完整而非漂亮的版本。



# CHAPTER 15｜世界得救了，誰來收拾客廳
⟦GOAL|完成世界危機收束，決定技術與責任如何公開|完成世界危機收束，決定技術與責任如何公開⟧
⟦DONE|say|說明一種長期監督、公開或受控保留方案|表達判斷與邊界|旁白：對方把當前記錄留在你看得見的位置，等你說明準備如何處理。⟧
⟦DONE|flag|c15_fact|核實本章事實|旁白：兩份互不依賴的現場記錄被並列保留，結論仍需要逐項核對。⟧

# SCENE｜城市恢復指揮廳
⟦BG|bg_c15s01|%E5%9F%8E%E5%B8%82%E6%81%A2%E5%BE%A9%E6%8C%87%E6%8F%AE%E5%BB%B3⟧
⟦TIME|15%3A00⟧
⟦IF|c14s04_a⟧
旁白：救援與取證分開執行，維爾被帶離危險區且無法接觸裝置。
⟦ELSE⟧
旁白：證據交接完成，維爾被獨立救援組帶出，不以救援交換免責。
⟦/IF⟧
旁白：恢復指揮廳沒有立刻播放慶功影片。
旁白：佩珀先讀完了傷員、失聯與安置的實際回報。
旁白：史蒂夫把還沒確認的人保留在螢幕上。
托尼：“這部分不剪掉。連同我的失察一起留著。”
旁白：五座城市的異常讀數都回到穩定範圍。
佩珀：“恢復方案裡，誰最容易再次被忘掉？”
# CHOICE｜城市恢復指揮廳的當前決定
#### A｜先補安置、無障礙與心理支持，再安排設施修復
旁白：恢復預算增加公開的人員支援條目，設施項目不得佔用這部分。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWI6KGl5a6J572u44CB5peg6Zqc56KN5LiO5b-D55CG5pSv5oyB77yM5YaN5a6J5o6S6K6-5pa95L-u5aSN,c15s01_a⟧
#### B｜先公開修復次序與回饋渠道，再按實際缺口調配
旁白：修復隊接受居民回饋，弱勢群體得到獨立的申訴和協助入口。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YWI5YWs5byA5L-u5aSN5qyh5bqP5LiO5Y-N6aaI5rig6YGT77yM5YaN5oyJ5a6e6ZmF57y65Y-j6LCD6YWN⟧
# ·

# SCENE｜獨立調查室
⟦BG|bg_c15s02|%E7%8D%A8%E7%AB%8B%E8%AA%BF%E6%9F%A5%E5%AE%A4⟧
⟦TIME|16%3A00⟧
⟦IF|c15s01_a⟧
旁白：恢復預算增加公開的人員支援條目，設施項目不得佔用這部分。
⟦ELSE⟧
旁白：修復隊接受居民回饋，弱勢群體得到獨立的申訴和協助入口。
⟦/IF⟧
旁白：調查室裡的維爾不再握有任何主錨權限。
维尔：“你們證明了另一種辦法。別讓它只活三天。”
旁白：娜塔莎沒有把這句話當成道歉。
旁白：佩珀把救援分配改革與刑事調查分開列出。
旁白：完整記錄裡，也包括她早期真正救過的人。
佩珀：“先公開哪些事實，怎樣保護被牽連的人？”
# CHOICE｜獨立調查室的當前決定
#### A｜公開完整責任與技術風險，隱去不必要的個人訊息
旁白：公眾得到可核實的責任鏈，普通工作人員與受助者的隱私被保護。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5YWs5byA5a6M5pW06LSj5Lu75LiO5oqA5pyv6aOO6Zmp77yM6ZqQ5Y675LiN5b-F6KaB55qE5Liq5Lq65L-h5oGv,c15s02_a⟧
#### B｜分階段發佈經核實的事實，先完成證人與受助者保護
旁白：第一份公告說明已證實的核心事實，後續發佈有明確時間與獨立監督。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5YiG6Zi25q615Y-R5biD57uP5qC45a6e55qE5LqL5a6e77yM5YWI5a6M5oiQ6K-B5Lq65LiO5Y-X5Yqp6ICF5L-d5oqk⟧
# ·

# SCENE｜三錨拆解觀察臺
⟦BG|bg_c15s03|%E4%B8%89%E9%8C%A8%E6%8B%86%E8%A7%A3%E8%A7%80%E5%AF%9F%E8%87%BA⟧
⟦TIME|17%3A20⟧
⟦IF|c15s02_a⟧
旁白：公眾得到可核實的責任鏈，普通工作人員與受助者的隱私被保護。
⟦ELSE⟧
旁白：第一份公告說明已證實的核心事實，後續發佈有明確時間與獨立監督。
⟦/IF⟧
旁白：三枚主錨逐一離線，歸巢中心不再收到城市座標。
旁白：斯特蘭奇關掉最後一條臨時邊界，普通門又能通向原來的街。
布鲁斯：“這一次，我希望桌子能保留。”
托尼：“記我賬上。但別把監督記我賬上。”
旁白：技術還可以用於小範圍救援，也可能再次被濫用。
布鲁斯：“封存它，還是在公眾監督下保留有限用途？”
⟦SET|c15_fact⟧
⟦MG|g_save_world_then_dinner_v1_c15_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜三錨拆解觀察臺的當前決定
#### A｜封存高風險主錨，只保留不可聯網的教學與審計資料
旁白：高風險裝置被拆解封存，研究證據保留以供追責與學習。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5bCB5a2Y6auY6aOO6Zmp5Li76ZSa77yM5Y-q5L-d55WZ5LiN5Y-v6IGU572R55qE5pWZ5a2m5LiO5a6h6K6h6LWE5paZ,c15s03_a⟧
#### B｜建立可撤回、小規模、獨立監督的救援試點
旁白：試點不恢復全局歸巢功能，公眾與現場人員都擁有獨立停止權。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5bu656uL5Y-v5pKk5Zue44CB5bCP6KeE5qih44CB54us56uL55uR552j55qE5pWR5o-06K-V54K5⟧
# ·

# SCENE｜大廈共享客廳
⟦BG|bg_c15s04|%E5%A4%A7%E5%BB%88%E5%85%B1%E4%BA%AB%E5%AE%A2%E5%BB%B3⟧
⟦TIME|19%3A00⟧
⟦IF|c15s03_a⟧
旁白：高風險裝置被拆解封存，研究證據保留以供追責與學習。
⟦ELSE⟧
旁白：試點不恢復全局歸巢功能，公眾與現場人員都擁有獨立停止權。
⟦/IF⟧
⟦IF|c15_fact⟧
⟦/IF⟧
旁白：客廳的咖啡桌被索爾修得只剩三條腿。
索尔：“更少的腿，更明確的信念。”
旁白：史蒂夫默默塞進一塊墊木。
旁白：佩珀終於收起預算表，把一份獨立合同留給你。
旁白：托尼拿著兩張普通電影票，沒有作戰附頁。
托尼：“這次，先問你想怎樣過明天。”
⟦MG|g_save_world_then_dinner_v1_c15_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜大廈共享客廳的當前決定
#### A｜願意繼續留在紐約，與團隊共同建立新的生活和工作安排
旁白：長期合作進入對等談判，私人關係仍留給兩人明確表達。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5oS_5oSP57un57ut55WZ5Zyo57q957qm77yM5LiO5Zui6Zif5YWx5ZCM5bu656uL5paw55qE55Sf5rS75ZKM5bel5L2c5a6J5o6S,c15s04_a⟧
#### B｜決定先離開、恢復原本生活，合作保持可撤回和遠程可選
旁白：獨立合同不綁定居住地，團隊安排歸還裝置與研究成果。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5Yaz5a6a5YWI56a75byA44CB5oGi5aSN5Y6f5pys55Sf5rS777yM5ZCI5L2c5L-d5oyB5Y-v5pKk5Zue5ZKM6L-c56iL5Y-v6YCJ⟧
# ·
旁白：那兩張電影票上，沒有寫任何人的固定答案。



# CHAPTER 16｜請別把約會寫進作戰計劃
⟦GOAL|為事件、職業與私人關係作出各自獨立的決定|為事件、職業與私人關係作出各自獨立的決定⟧
⟦DONE|say|明確自己的職業去向與對托尼的關係意願|表達判斷與邊界|旁白：對方把當前記錄留在你看得見的位置，等你說明準備如何處理。⟧
⟦DONE|flag|c16_fact|核實本章事實|旁白：兩份互不依賴的現場記錄被並列保留，結論仍需要逐項核對。⟧

# SCENE｜紐約公益修復站
⟦BG|bg_c16s01|%E7%B4%90%E7%B4%84%E5%85%AC%E7%9B%8A%E4%BF%AE%E5%BE%A9%E7%AB%99⟧
⟦TIME|%E4%B8%80%E9%80%B1%E5%BE%8C18%3A30⟧
⟦IF|c15s04_a⟧
旁白：長期合作進入對等談判，私人關係仍留給兩人明確表達。
⟦ELSE⟧
旁白：獨立合同不綁定居住地，團隊安排歸還裝置與研究成果。
⟦/IF⟧
旁白：一週後，異常沒有回來，恢復工作仍在繼續。
旁白：佩珀把你的研究署名單獨交給你確認。
娜塔莎：“有人想用‘鋼鐵俠的誰’替代你的名字。”
旁白：托尼抬頭，擰緊了手裡的最後一顆螺絲。
托尼：“那個人會學會你的名字。”
佩珀：“接下來的合作，你想保留什麼，拒絕什麼？”
# CHOICE｜紐約公益修復站的當前決定
#### A｜願意繼續科研或救援合作，但堅持獨立歸屬與退出權
旁白：新合同保留你的研究與決策權，不以戀愛狀態為生效條件。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5oS_5oSP57un57ut56eR56CU5oiW5pWR5o-05ZCI5L2c77yM5L2G5Z2a5oyB54us56uL5b2S5bGe5LiO6YCA5Ye65p2D,c16s01_a⟧
#### B｜選擇回到原本領域，只保留個人認可的有限合作
旁白：裝置與研究資料完成歸還，團隊認可這是一項完整的職業決定。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~6YCJ5oup5Zue5Yiw5Y6f5pys6aKG5Z-f77yM5Y-q5L-d55WZ5Liq5Lq66K6k5Y-v55qE5pyJ6ZmQ5ZCI5L2c⟧
# ·

# SCENE｜修復站後側長廊
⟦BG|bg_c16s02|%E4%BF%AE%E5%BE%A9%E7%AB%99%E5%BE%8C%E5%81%B4%E9%95%B7%E5%BB%8A⟧
⟦TIME|19%3A10⟧
⟦IF|c16s01_a⟧
旁白：新合同保留你的研究與決策權，不以戀愛狀態為生效條件。
⟦ELSE⟧
旁白：裝置與研究資料完成歸還，團隊認可這是一項完整的職業決定。
⟦/IF⟧
⟦IF|romance_closed⟧
旁白：托尼在修復站後側收好工作手套。
旁白：他沒有把你帶進需要通行證的地方。
托尼：“你之前說的邊界，我記得。”
旁白：他把兩杯咖啡放在門邊，自己退開半步。
托尼：“合作和朋友，都不附贈別的義務。”
旁白：街道仍在，你可以繼續談任何自己願意的話題。
⟦ELSE⟧
旁白：托尼離開作業區前，把手套放回公共工具櫃。
旁白：他沒有把你帶進需要通行證的地方。
托尼：“我想和你談戀愛。不是聘用你管理我的人生。”
旁白：他在你能決定距離的位置停下。
托尼：“如果答案不是現在，或者不是我，我也會認真聽。”
旁白：兩杯咖啡留在門邊，任何一杯都可以被帶走。
⟦/IF⟧
# CHOICE｜修復站後側長廊的當前決定
#### A｜由自己主動表達想確定或重新發展戀愛，並討論雙方條件
旁白：兩人開始核對時間、公開邊界與獨立生活，而非自動把親密寫成合同。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~55Sx6Ieq5bex5Li75Yqo6KGo6L6-5oOz56Gu5a6a5oiW6YeN5paw5Y-R5bGV5oGL54ix77yM5bm26K6o6K665Y-M5pa55p2h5Lu2,c16s02_a⟧
#### B｜暫緩進一步親密，希望繼續瞭解且由自己決定節奏
旁白：私人關係停在已確認的程度，工作權限保持獨立。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5pqC57yT6L-b5LiA5q2l5Lqy5a-G77yM5biM5pyb57un57ut5LqG6Kej5LiU55Sx6Ieq5bex5Yaz5a6a6IqC5aWP⟧
#### C｜明確只做朋友或停止戀愛追求
旁白：托尼收住追求，不以工作、裝備或失望要求你改口。
⟦SET|romance_closed⟧
⟦OPT|C|set:authored~save-world-then-dinner-v1,intent~5piO56Gu5Y-q5YGa5pyL5Y-L5oiW5YGc5q2i5oGL54ix6L-95rGC⟧
# ·

# SCENE｜大廈公開復盤廳
⟦BG|bg_c16s03|%E5%A4%A7%E5%BB%88%E5%85%AC%E9%96%8B%E5%BE%A9%E7%9B%A4%E5%BB%B3⟧
⟦TIME|%E5%85%A9%E5%A4%A9%E5%BE%8C17%3A00⟧
⟦IF|c16s02_a⟧
旁白：兩人開始核對時間、公開邊界與獨立生活，而非自動把親密寫成合同。
⟦ELSE⟧
旁白：托尼收住追求，友誼與專業合作不會被撤回作為懲罰。
⟦/IF⟧
旁白：公開復盤沒有公佈任何未經同意的私人關係。
旁白：三枚主錨的處置與調查進度都有第三方簽收。
罗德：“世界得救了。會議仍然不能逃。”
旁白：托尼把手機靜音，沒有用戰甲替自己簽到。
旁白：你的職業安排仍按你自己的決定執行。
佩珀：“還有哪一項，需要在最終記錄裡改正？”
⟦SET|c16_fact⟧
⟦MG|g_save_world_then_dinner_v1_c16_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜大廈公開復盤廳的當前決定
#### A｜確認記錄基本準確，補充自己的貢獻、異議與下一步
旁白：完整記錄增加你的原話與授權範圍，任何遺漏都保留更正入口。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~56Gu6K6k6K6w5b2V5Z-65pys5YeG56Gu77yM6KGl5YWF6Ieq5bex55qE6LSh54yu44CB5byC6K6u5LiO5LiL5LiA5q2l,c16s03_a⟧
#### B｜指出仍有遺漏，要求暫緩相關發佈並進行復核
旁白：有爭議的部分暫停發佈，其餘已核實訊息繼續公開，修復不以沉默換速度。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5oyH5Ye65LuN5pyJ6YGX5ryP77yM6KaB5rGC5pqC57yT55u45YWz5Y-R5biD5bm26L-b6KGM5aSN5qC4⟧
# ·

# SCENE｜紐約河岸普通路燈下
⟦BG|bg_c16s04|%E7%B4%90%E7%B4%84%E6%B2%B3%E5%B2%B8%E6%99%AE%E9%80%9A%E8%B7%AF%E7%87%88%E4%B8%8B⟧
⟦TIME|%E7%95%B6%E6%99%9A20%3A00⟧
⟦IF|c16s03_a⟧
旁白：完整記錄增加你的原話與授權範圍，任何遺漏都保留更正入口。
⟦ELSE⟧
旁白：有爭議的部分暫停發佈，其餘已核實訊息繼續公開，修復不以沉默換速度。
⟦/IF⟧
⟦IF|c16_fact⟧
⟦/IF⟧
⟦IF|romance_closed⟧
旁白：河岸沒有慶功煙花，只有按時駛過的渡輪。
旁白：托尼把電影票留在自己的口袋裡。
托尼：“這週沒有新的定位權限申請。”
旁白：他笑了一下，隨即認真起來。
托尼：“你讓我學會先問。我會繼續做。”
旁白：他留出能離開的距離，等你決定今天如何告別。
⟦ELSE⟧
旁白：河岸沒有慶功煙花，只有按時駛過的渡輪。
旁白：托尼把兩張票的背面朝向你，沒寫任何任務代號。
托尼：“我準備了一句不聰明的話。”
旁白：他吸了一口氣，沒有讓玩笑搶在前面。
托尼：“我喜歡你。想成為你生活裡被允許留下的人。”
旁白：兩張票之間留著一小段空隙，他等你自己說。
⟦/IF⟧
⟦MG|g_save_world_then_dinner_v1_c16_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜你準備怎樣回答托尼，以及怎樣安排自己的未來
#### A｜明確願意確立戀愛關係，並同意按雙方確認的範圍公開
旁白：兩人先核對公開範圍，再約定一次沒有任務的見面。
⟦OPT|A|set:authored~save-world-then-dinner-v1,intent~5piO56Gu5oS_5oSP56Gu56uL5oGL54ix5YWz57O777yM5bm25ZCM5oSP5oyJ5Y-M5pa556Gu6K6k55qE6IyD5Zu05YWs5byA,ending_public_partners⟧
#### B｜明確願意確立戀愛關係，但希望暫時保持私人
旁白：電影票被留在兩人之間，私人關係不寫進公開復盤。
⟦OPT|B|set:authored~save-world-then-dinner-v1,intent~5piO56Gu5oS_5oSP56Gu56uL5oGL54ix5YWz57O777yM5L2G5biM5pyb5pqC5pe25L-d5oyB56eB5Lq6,ending_private_love⟧
#### C｜願意繼續瞭解，但此刻不確立戀愛或排他承諾
旁白：下一次見面仍需要重新詢問，未確認的親密沒有被預支。
⟦OPT|C|set:authored~save-world-then-dinner-v1,intent~5oS_5oSP57un57ut5LqG6Kej77yM5L2G5q2k5Yi75LiN56Gu56uL5oGL54ix5oiW5o6S5LuW5om_6K-6,ending_take_time⟧
#### D｜明確只做朋友，或決定離開這段追求、保留獨立生活
旁白：托尼收好電影票，把你的職業與私人決定分別記清。
⟦OPT|D|set:authored~save-world-then-dinner-v1,intent~5piO56Gu5Y-q5YGa5pyL5Y-L77yM5oiW5Yaz5a6a56a75byA6L-Z5q616L-95rGC44CB5L-d55WZ54us56uL55Sf5rS7,ending_own_life⟧
# ·
⟦IF|ending_public_partners⟧
旁白：托尼把準備發出的消息停在草稿，沒有替你公佈。
托尼：“這一次，先讓你看。”
旁白：河面仍然安穩，下一次約會的地點留給兩人商量。
⟦CG|hl_08|兩張普通電影票與彼此等待的手，河岸燈光平穩，不替玩家決定牽手⟧
⟦/IF⟧
⟦IF|ending_private_love⟧
旁白：托尼關掉公開行程同步，把手機收進口袋。
托尼：“好。這件事，不需要全世界一起開會。”
旁白：電影開場前仍有一段路，可以聊任何不關乎世界末日的事。
⟦CG|hl_08|兩張普通電影票與彼此等待的手，河岸燈光平穩，不替玩家決定牽手⟧
⟦/IF⟧
⟦IF|ending_take_time⟧
旁白：托尼把兩張票分開收好，沒有把沉默解釋成同意。
托尼：“慢一點。不是倒計時。”
旁白：下次休息前，他仍會先問你的安排。
⟦/IF⟧
⟦IF|ending_own_life⟧
旁白：托尼為你讓開通向街道的位置，合作合同沒有被收回。
托尼：“謝謝你說清楚。我會做到。”
旁白：路燈照著不同方向的路。你的明天不需要借他的名字開始。
⟦/IF⟧
旁白：遠處的燈亮著，新的生活從今晚繼續。
