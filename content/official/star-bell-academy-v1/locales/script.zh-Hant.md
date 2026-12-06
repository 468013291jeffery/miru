# 星鈴學院：三位靈獸選了我


⟦CHAR|布兰|m|32|m1|32歲，巖熊，前冠軍組防護員|灰棕巖熊與寬肩棕發男子，舊傷在左掌；容易把犧牲誤認成可靠|%E5%B8%83%E8%98%AD⟧
⟦CHAR|洛恩|m|27|m1|27歲，赤尾狐，交換生|頰部白紋的紅狐與紅棕發、琥珀眼的青年；用輕佻遮掩對再次失信的恐懼|%E6%B4%9B%E6%81%A9⟧
⟦CHAR|莱昂|m|30|m1|30歲，金鬃獅，原冠軍組隊長|有金色鬃緣的獅子與金髮成年男子，墨藍練習服；習慣承擔別人的決定|%E8%90%8A%E6%98%82⟧
⟦CHAR|瑟琳|f|25|f1|25歲，速度賽強敵|銀金短髮、琺琅式禮服制服；爭資助也對萊昂有好感，願承擔舉證成本|%E7%91%9F%E7%90%B3⟧
⟦CHAR|薇娅|f|24|f1|24歲，藥園與路線賽對手|黑捲髮、暖金護目鏡、剪裁工裝；強在路線推演，討厭貢獻被奪走|%E8%96%87%E5%A9%AD⟧
⟦CHAR|奥黛尔|f|49|f1|49歲，照護教師|銀灰捲髮、學院醫護制服；能主持照護流程，不能代替學生簽名|%E5%A5%A7%E9%BB%9B%E7%88%BE⟧
⟦CHAR|艾琳|f|43|f1|43歲，賽事贊助顧問|栗發低髻、精緻深藍披肩；保住資助的動機真實，為隱瞞與重啟承擔責任|%E8%89%BE%E7%90%B3⟧
⟦CHAR|奈芙|f|39|f1|39歲，靈界守鍾人|深藍捲髮、淡銀斗篷、雙岸鍾徽；負責靈界側撤離與授權，掌握自身轄域的停手權|%E5%A5%88%E8%8A%99⟧

# CHAPTER 1｜認養大廳最後一盞燈
⟦ORIENT|bg⟧
⟦SET|native_v2,authored~star-bell-academy-v1⟧

⟦GOAL|完成照護登記並安置受傷的巖熊|完成照護登記並安置受傷的巖熊⟧
⟦DONE|say|玩家對照護期限與拒絕權提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|bell_c01_fact|完成事實核驗|⟧

# SCENE｜精靈學院認養廳
⟦BG|bg_bell_c01s01|%E7%B2%BE%E9%9D%88%E5%AD%B8%E9%99%A2%E8%AA%8D%E9%A4%8A%E5%BB%B3⟧
⟦TIME|%E7%AC%AC1%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧

旁白：你是艾拉，24歲，精靈學院的成年轉學生。
旁白：要保住助學名額，你必須完成照護實修和年末雙冠賽。
瑟琳：“你是來挑稀有品種，還是來收拾大家挑剩的麻煩？”


⟦MG|g_bell_c01_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜巖熊休養舍
⟦BG|bg_bell_c01s02|%E5%B7%96%E7%86%8A%E4%BC%91%E9%A4%8A%E8%88%8D⟧
⟦TIME|%E7%AC%AC1%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

奥黛尔：“他是成年靈裔，受限制術影響才維持熊形。先按醫療規則照護。”
旁白：巖熊把標有拒絕的木牌推過圍欄。
旁白：隔離室有安靜通道，公開認養臺則能留下見證。
# CHOICE｜照護期限與拒絕權
#### A｜請醫師見證後走安靜通道
旁白：布蘭先獲得獨立休養位，問詢安排在複查後。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~6K-35Yy75biI6KeB6K-B5ZCO6LWw5a6J6Z2Z6YCa6YGT,quiet_den⟧
#### B｜在公開臺把期限和退出條款讀清
旁白：競爭組見證短期登記，公開簿保留條款和拒絕記錄。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5Zyo5YWs5byA5Y-w5oqK5pyf6ZmQ5ZKM6YCA5Ye65p2h5qy-6K-75riF,public_den⟧
⟦SET|journey_group~quiet_den~public_den⟧
# ·

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜認養複核臺
⟦BG|bg_bell_c01s03|%E8%AA%8D%E9%A4%8A%E8%A4%87%E6%A0%B8%E8%87%BA⟧
⟦TIME|%E7%AC%AC1%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

旁白：獸醫核查傷勢。布蘭看過臨時照護條件，按下同意印記。
奥黛尔：“滿七日複核，同一張表也能解除照護。”
旁白：名單旁有一條舊賽場記錄，布蘭的姓名被墨塗黑。
⟦SET|bell_c01_fact⟧


⟦MG|g_bell_c01_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 2｜巖熊把門從裡面打開

⟦GOAL|驗證巖熊為何失形並交還自主門鑰|驗證巖熊為何失形並交還自主門鑰⟧
⟦DONE|say|玩家對公開或匿名申訴提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|bell_c02_fact|完成事實核驗|⟧

# SCENE｜休養舍清晨
⟦BG|bg_bell_c02s01|%E4%BC%91%E9%A4%8A%E8%88%8D%E6%B8%85%E6%99%A8⟧
⟦TIME|%E7%AC%AC2%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|quiet_den⟧
旁白：布蘭先獲得獨立休養位，問詢安排在複查後。
⟦/IF⟧
⟦IF|public_den⟧
旁白：競爭組見證短期登記，公開簿保留條款和拒絕記錄。
⟦/IF⟧

旁白：布蘭在複查後自行解除第一道限制，化作高大的成年男人。
布兰：“你昨晚把燈調暗了。以前別人只問我為什麼不表演。”
旁白：他把遮住掌心的布解開，露出舊賽章印痕。


⟦MG|g_bell_c02_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜巖熊照護間
⟦BG|bg_bell_c02_training|%E5%B7%96%E7%86%8A%E7%85%A7%E8%AD%B7%E9%96%93⟧
⟦TIME|%E7%AC%AC2%E7%AB%A0%E5%B0%88%E9%A0%85%E5%AF%A6%E4%BF%AE⟧
布兰：“別替我掀開窗。我想聽雨，但受不了風鈴。”
旁白：資質冊第一格要記錄他的偏好、一處不適與停下信號。
# CHOICE｜巖熊照護間的實修安排
#### A｜先按布蘭意願調整暖墊與鈴聲，再請他說明停手信號

⟦OPT|A|set:authored~star-bell-academy-v1,intent~5YWI5oyJ5biD5YWw5oSP5oS_6LCD5pW05pqW5Z6r5LiO6ZOD5aOw77yM5YaN6K-35LuW6K-05piO5YGc5omL5L-h5Y-3,care_bear⟧
#### B｜先休息或請有資格的同伴代班，另約補練

⟦OPT|B⟧
⟦SET|journey_group~care_bear⟧
# ·
⟦IF|care_bear⟧
旁白：布蘭將復健時段寫進照護冊。布蘭把停手鈴交給你測試。
⟦ELSE⟧
旁白：巖熊照護間的這一項留到下次複測，值班組按現有授權接手。
⟦/IF⟧

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜醫務室
⟦BG|bg_bell_c02s02|%E9%86%AB%E5%8B%99%E5%AE%A4⟧
⟦TIME|%E7%AC%AC2%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

布兰：“我曾給冠軍組守門。出事那天，我拒絕了加賽。”
旁白：印痕與競技裝置同源，傷記錄有鑑定章。
旁白：布蘭能申請成年領伴資格，也能先恢復原職業。
⟦CG|hl_bell_02|舊賽章與新傷記錄並排貼在窗邊⟧

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜空練習廊
⟦BG|bg_bell_c02s03|%E7%A9%BA%E7%B7%B4%E7%BF%92%E5%BB%8A⟧
⟦TIME|%E7%AC%AC2%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

布兰：“謝謝你來。下次你敲門，我自己決定開不開。”
旁白：照護登記仍由醫師管理，雙方已各存一份。
# CHOICE｜公開或匿名申訴
#### A｜提交異常扣分複核，同時保留布蘭匿名
旁白：扣分規則被暫存質疑，傷者隱私進入密封檔案。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5o-Q5Lqk5byC5bi45omj5YiG5aSN5qC477yM5ZCM5pe25L-d55WZ5biD5YWw5Yy_5ZCN,bear_anonymous⟧
#### B｜經布蘭明確同意共同具名申訴
旁白：布蘭在複核簿上親自簽字，並保留撤回授權。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~57uP5biD5YWw5piO56Gu5ZCM5oSP5YWx5ZCM5YW35ZCN55Sz6K-J,bear_named⟧
⟦SET|journey_group~bear_anonymous~bear_named⟧
# ·
旁白：第一份訓練表上，拒絕次數竟被記為扣分。
⟦SET|bell_c02_fact⟧


⟦MG|g_bell_c02_s4|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 3｜紅狐答對了你的名字

⟦GOAL|查獲誤導線索並讓紅狐選擇臨時搭檔|查獲誤導線索並讓紅狐選擇臨時搭檔⟧
⟦DONE|say|玩家對路線證據與見證提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|bell_c03_fact|完成事實核驗|⟧

# SCENE｜鏡面藥園
⟦BG|bg_bell_c03s01|%E9%8F%A1%E9%9D%A2%E8%97%A5%E5%9C%92⟧
⟦TIME|%E7%AC%AC3%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧

薇娅：“靠追尾巴拿分的話，我昨晚就贏了。”
旁白：紅狐叼來一張更正紙條，指向真正的藥園出口。
旁白：它拒領預設獎勵，用筆推回臨時接應協議。


⟦MG|g_bell_c03_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜藥園後臺
⟦BG|bg_bell_c03s02|%E8%97%A5%E5%9C%92%E5%BE%8C%E8%87%BA⟧
⟦TIME|%E7%AC%AC3%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

洛恩：“洛恩。我不希望以後你喊一聲‘寵物’，我就得回頭。”
旁白：他成年已久，以交換生身份來核查失物。
旁白：紙條證明兩組收到的路線圖不同。
⟦CG|hl_bell_03|同一面鏡子映出紅狐轉為紅棕發成年男人⟧

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜器材分發室
⟦BG|bg_bell_c03s03|%E5%99%A8%E6%9D%90%E5%88%86%E7%99%BC%E5%AE%A4⟧
⟦TIME|%E7%AC%AC3%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

洛恩：“試搭檔只限藥園。出了門，你還可以覺得我討厭。”
薇娅：“還有一份圖沒送到我隊。署名寫我的，我要一起查。”
# CHOICE｜路線證據與見證
#### A｜與洛恩同查並邀請薇婭獨立見證
旁白：洛恩提供原件，薇婭記錄發放偏差。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5LiO5rSb5oGp5ZCM5p-l5bm26YKA6K-36JaH5aiF54us56uL6KeB6K-B,fox_witness⟧
#### B｜將兩份圖交給校方，約洛恩另就失物單談
旁白：校方接收路線證據，私人會面可另外定時。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5bCG5Lik5Lu95Zu-5Lqk57uZ5qCh5pa577yM57qm5rSb5oGp5Y-m5bCx5aSx54mp5Y2V6LCI,fox_private⟧
⟦SET|journey_group~fox_witness~fox_private⟧
# ·
旁白：發放記錄確認路線差異，線索指向裁判校準臺。
⟦SET|bell_c03_fact⟧


⟦MG|g_bell_c03_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 4｜獅子沒有為誰跪下

⟦GOAL|穩定試煉出口並維持獅裔的自主資格|穩定試煉出口並維持獅裔的自主資格⟧
⟦DONE|say|玩家對暫停試煉與複核舊誓提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|bell_c04_fact|完成事實核驗|⟧

# SCENE｜金穹試煉場
⟦BG|bg_bell_c04s01|%E9%87%91%E7%A9%B9%E8%A9%A6%E7%85%89%E5%A0%B4⟧
⟦TIME|%E7%AC%AC4%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|fox_witness⟧
旁白：洛恩提供原件，薇婭記錄發放偏差。
⟦/IF⟧
⟦IF|fox_private⟧
旁白：校方接收路線證據，私人會面可另外定時。
⟦/IF⟧

瑟琳：“冠軍組需要你留下。按舊誓，不能退賽。”
旁白：獅子避開召令，護住仍開著的門。
旁白：安全席可立即暫停演練，賽表會記錄原因。


⟦MG|g_bell_c04_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜安全通廊
⟦BG|bg_bell_c04s02|%E5%AE%89%E5%85%A8%E9%80%9A%E5%BB%8A⟧
⟦TIME|%E7%AC%AC4%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

莱昂：“我是萊昂。退賽要求是我提的，替我撤回的人請出來。”
旁白：裁判復位通廊後，所有選手離開試煉場。
旁白：冠軍組的舊誓缺少個人退出簽名。
# CHOICE｜暫停試煉與複核舊誓
#### A｜支持暫停並以安全委員會複核舊誓
旁白：舊誓離開選手控制台，委員會公開受理。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5pSv5oyB5pqC5YGc5bm25Lul5a6J5YWo5aeU5ZGY5Lya5aSN5qC45pen6KqT,lion_safety⟧
#### B｜與瑟琳共同遞交缺籤原件並申請重籤
旁白：隊伍暫不加賽，所有成員收到獨自確認的機會。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5LiO55Gf55Cz5YWx5ZCM6YCS5Lqk57y6562-5Y6f5Lu25bm255Sz6K-36YeN562-,lion_joint⟧
⟦SET|journey_group~lion_safety~lion_joint⟧
# ·
⟦CG|hl_bell_04|金光收攏為披短外衣的成年男人⟧

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜金穹空看臺
⟦BG|bg_bell_c04s03|%E9%87%91%E7%A9%B9%E7%A9%BA%E7%9C%8B%E8%87%BA⟧
⟦TIME|%E7%AC%AC4%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

瑟琳：“我不能讓整個隊失去資格。但這張缺籤表我得交。”
莱昂：“如果你問我，誰能跟我搭檔，我今天會自己答。”
旁白：他接受一次單項聯合訓練，賽季名冊照程序另審。
⟦SET|bell_c04_fact⟧


⟦MG|g_bell_c04_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 5｜公開榜單上有兩種分

⟦GOAL|辨認排行榜混淆並提交有效成績|辨認排行榜混淆並提交有效成績⟧
⟦DONE|say|玩家對實修計分依據提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|bell_c05_fact|完成事實核驗|⟧

# SCENE｜晴庭訓練區
⟦BG|bg_bell_c05s01|%E6%99%B4%E5%BA%AD%E8%A8%93%E7%B7%B4%E5%8D%80⟧
⟦TIME|%E7%AC%AC5%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧

旁白：照護榜要求恢復與信任，觀賽榜卻只記戲劇效果。
薇娅：“再閃點光，全場會以為我們已經治好了他。”
布兰：“我願意擋模擬碎片。想看我摔倒的人請買別場票。”


⟦MG|g_bell_c05_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜晴庭試盾牆
⟦BG|bg_bell_c05_training|%E6%99%B4%E5%BA%AD%E8%A9%A6%E7%9B%BE%E7%89%86⟧
⟦TIME|%E7%AC%AC5%E7%AB%A0%E5%B0%88%E9%A0%85%E5%AF%A6%E4%BF%AE⟧
布兰：“我擋得住重一點的，前提是你幫我留出收盾時刻。”
旁白：一輪短盾、一輪間歇。看見砂線斷開就要停試。
# CHOICE｜晴庭試盾牆的實修安排
#### A｜按砂線變化發出停手信號，確認布蘭本人同意再完成短盾

⟦OPT|A|set:authored~star-bell-academy-v1,intent~5oyJ56CC57q_5Y-Y5YyW5Y-R5Ye65YGc5omL5L-h5Y-377yM56Gu6K6k5biD5YWw5pys5Lq65ZCM5oSP5YaN5a6M5oiQ55-t55u-,skill_bear⟧
#### B｜先休息或請有資格的同伴代班，另約補練

⟦OPT|B⟧
⟦SET|journey_group~skill_bear⟧
# ·
⟦IF|skill_bear⟧
旁白：布蘭按約收盾，獲得巖盾認證。下次可在撤離線接半程。
⟦ELSE⟧
旁白：晴庭試盾牆的這一項留到下次複測，值班組按現有授權接手。
⟦/IF⟧

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜訓練記錄臺
⟦BG|bg_bell_c05s02|%E8%A8%93%E7%B7%B4%E8%A8%98%E9%8C%84%E8%87%BA⟧
⟦TIME|%E7%AC%AC5%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

洛恩：“看見沒？他們用觀眾掌聲填了恢復時長。”
旁白：真實訓練完成，中途撤出的隊員也簽了記錄。
旁白：裁判認可兩套數據必須分列。
# CHOICE｜實修計分依據
#### A｜保留兩榜並公佈評價依據
旁白：觀眾仍可投人氣，資格賽只採用可查的實修指標。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5L-d55WZ5Lik5qac5bm25YWs5biD6K-E5Lu35L6d5o2u,two_boards⟧
#### B｜要求舊成績重新算分並給所有組申訴
旁白：重算公開進行，同一規則作用於所有組。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~6KaB5rGC5pen5oiQ57up6YeN5paw566X5YiG5bm257uZ5omA5pyJ57uE55Sz6K-J,recount_rank⟧
⟦SET|journey_group~two_boards~recount_rank⟧
# ·

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜階梯廣場
⟦BG|bg_bell_c05s03|%E9%9A%8E%E6%A2%AF%E5%BB%A3%E5%A0%B4⟧
⟦TIME|%E7%AC%AC5%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

瑟琳：“憑人氣我第一，憑安全流程你們更穩。下一輪再比。”
旁白：兩榜正式拆開，你的組取得資格分。
旁白：有人向你的櫃子塞了一張匿名違規舉證通知。
⟦SET|bell_c05_fact⟧


⟦MG|g_bell_c05_s4|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 6｜模型走錯了樓層

⟦GOAL|在圖書塔訓練裡識別錯誤出口|在圖書塔訓練裡識別錯誤出口⟧
⟦DONE|say|玩家對真門驗證方法提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|bell_c06_fact|完成事實核驗|⟧

# SCENE｜浮橋圖書塔
⟦BG|bg_bell_c06s01|%E6%B5%AE%E6%A9%8B%E5%9C%96%E6%9B%B8%E5%A1%94⟧
⟦TIME|%E7%AC%AC6%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|two_boards⟧
旁白：觀眾仍可投人氣，資格賽只採用可查的實修指標。
⟦/IF⟧
⟦IF|recount_rank⟧
旁白：重算公開進行，同一規則作用於所有組。
⟦/IF⟧

洛恩：“幻象會給你最想看見的那扇門。我的門後有一張免罰單。”
薇娅：“我的門後站著我爸。我就知道是假的，他從不排隊。”
旁白：出口識別須以隊友複核和真實標記為依據。


⟦MG|g_bell_c06_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜圖書塔聽潮臺
⟦BG|bg_bell_c06_training|%E5%9C%96%E6%9B%B8%E5%A1%94%E8%81%BD%E6%BD%AE%E8%87%BA⟧
⟦TIME|%E7%AC%AC6%E7%AB%A0%E5%B0%88%E9%A0%85%E5%AF%A6%E4%BF%AE⟧
洛恩：“我會把假門敲得更好聽。你選門之前先聽它第二聲。”
旁白：調低投影音量後，只有真門收到來自另一側的回應。
# CHOICE｜圖書塔聽潮臺的實修安排
#### A｜用第二聲與另一名觀察者的確認找出真門

⟦OPT|A|set:authored~star-bell-academy-v1,intent~55So56ys5LqM5aOw5LiO5Y-m5LiA5ZCN6KeC5a-f6ICF55qE56Gu6K6k5om-5Ye655yf6Zeo,skill_fox⟧
#### B｜先休息或請有資格的同伴代班，另約補練

⟦OPT|B⟧
⟦SET|journey_group~skill_fox⟧
# ·
⟦IF|skill_fox⟧
旁白：洛恩完成辨門認證，艾拉記下真正可跨界的回聲。
⟦ELSE⟧
旁白：圖書塔聽潮臺的這一項留到下次複測，值班組按現有授權接手。
⟦/IF⟧

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜緩衝平臺
⟦BG|bg_bell_c06s02|%E7%B7%A9%E8%A1%9D%E5%B9%B3%E8%87%BA⟧
⟦TIME|%E7%AC%AC6%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

旁白：錯誤方向的模擬計時停止，真實出口保持開放。
洛恩：“別問我能不能騙過它。你可以問，我願不願意跟你一起試。”
旁白：他停在你身側，讓你先開口選擇分工。
# CHOICE｜真門驗證方法
#### A｜先讓全隊口述標記再過真門
旁白：用時較長，記錄表新增全員核驗。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5YWI6K6p5YWo6Zif5Y-j6L-w5qCH6K6w5YaN6L-H55yf6Zeo,fox_team⟧
#### B｜分成兩組驗證門框並採用短路線
旁白：路線更短，每組都有能互相複核的人。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5YiG5oiQ5Lik57uE6aqM6K-B6Zeo5qGG5bm26YeH55So55-t6Lev57q_,fox_pairs⟧
⟦SET|journey_group~fox_team~fox_pairs⟧
# ·

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜登記櫃檯
⟦BG|bg_bell_c06s03|%E7%99%BB%E8%A8%98%E6%AB%83%E6%AA%AF⟧
⟦TIME|%E7%AC%AC6%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

旁白：兩個組獨立找到真門，複核路線通過。
薇娅：“我的路線少一步。你的解釋讓我隊員少慌一次。”
旁白：評審的私人附註透露，初賽之後有人將繼續鎖形訓練。
⟦SET|bell_c06_fact⟧


⟦MG|g_bell_c06_s4|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 7｜晚宴上不認主人

⟦GOAL|參加學院禮儀考核並自行決定舞伴|參加學院禮儀考核並自行決定舞伴⟧
⟦DONE|say|玩家對私人邀約與禮儀分開提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|bell_c07_fact|完成事實核驗|⟧

# SCENE｜暖燈露臺
⟦BG|bg_bell_c07s01|%E6%9A%96%E7%87%88%E9%9C%B2%E8%87%BA⟧
⟦TIME|%E7%AC%AC7%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧

布兰：“我只學了兩種舞步。一種踩誰都算我輸。”
洛恩：“我願意讓你選曲。輸給慢歌不算丟臉。”
莱昂：“我來跳舞，不參加配對競拍。”


⟦MG|g_bell_c07_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜舞廳邊門
⟦BG|bg_bell_c07s02|%E8%88%9E%E5%BB%B3%E9%82%8A%E9%96%80⟧
⟦TIME|%E7%AC%AC7%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

瑟琳：“我想邀萊昂。你有興趣，我們都可以問他。”
薇娅：“我不跳。我想在樂隊旁聽完那首曲子。”
旁白：受邀的人可以拒絕，你也可以一個人去聽音樂。
# CHOICE｜私人邀約與禮儀分開
#### A｜邀請玩家點名的一位成年同伴短舞
旁白：被邀者自主答覆，拒絕則轉聽樂。共同起舞也只代表當下同意。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~6YKA6K-3546p5a6254K55ZCN55qE5LiA5L2N5oiQ5bm05ZCM5Ly055-t6Iie,dance_invite⟧
#### B｜獨自聽樂或與女性同學交談
旁白：禮儀分按團隊接待照記，你留有私人空間。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~54us6Ieq5ZCs5LmQ5oiW5LiO5aWz5oCn5ZCM5a2m5Lqk6LCI,dance_own⟧
⟦SET|journey_group~dance_invite~dance_own⟧
# ·
⟦IF|dance_invite⟧

⟦/IF⟧

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜獨立露臺
⟦BG|bg_bell_c07s03|%E7%8D%A8%E7%AB%8B%E9%9C%B2%E8%87%BA⟧
⟦TIME|%E7%AC%AC7%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

旁白：禮儀考核只評團隊互相介紹與接待，舞伴空欄也可通過。
奥黛尔：“這一屆難得有人記得，舞會也是休息。”
旁白：匿名違規通知的署名暗紋與舊韁飾完全一致。
⟦SET|bell_c07_fact⟧


⟦MG|g_bell_c07_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 8｜被調包的契冊

⟦GOAL|核驗證據並贏得公開復議|核驗證據並贏得公開復議⟧
⟦DONE|say|玩家對舉證與隱私保護提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|bell_c08_fact|完成事實核驗|⟧

# SCENE｜公開聽證室
⟦BG|bg_bell_c08s01|%E5%85%AC%E9%96%8B%E8%81%BD%E8%AD%89%E5%AE%A4⟧
⟦TIME|%E7%AC%AC8%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|bear_anonymous⟧
旁白：扣分規則被暫存質疑，傷者隱私進入密封檔案。
⟦/IF⟧
⟦IF|bear_named⟧
旁白：布蘭在複核簿上親自簽字，並保留撤回授權。
⟦/IF⟧

艾琳：“資助方投訴，你在訓練中強制三名靈裔留隊。”
旁白：偽造件蓋的是早已停用的舊賽章。
瑟琳：“我舉報的是鎖形訓練，不是你的照護。我會出示回執。”


⟦MG|g_bell_c08_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜見證廊
⟦BG|bg_bell_c08s02|%E8%A6%8B%E8%AD%89%E5%BB%8A⟧
⟦TIME|%E7%AC%AC8%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

布兰：“我來作證，是為我自己。”
洛恩：“簽名是真的。內頁被換，還有發放時間對不上。”
莱昂：“我有資格離開。請把這句話也記上。”
# CHOICE｜舉證與隱私保護
#### A｜申請公開更正並遮蓋醫療訊息
旁白：賽場公告撤銷指控，公開更正與密封原件分開。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~55Sz6K-35YWs5byA5pu05q2j5bm26YGu55uW5Yy755aX5L-h5oGv,audit_public⟧
#### B｜先封存個人證詞，公開調查流程
旁白：參賽資格恢復，舊賽庫存進入獨立複核。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5YWI5bCB5a2Y5Liq5Lq66K-B6K-N77yM5YWs5byA6LCD5p-l5rWB56iL,audit_sealed⟧
⟦SET|journey_group~audit_public~audit_sealed⟧
# ·

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜旁聽席出口
⟦BG|bg_bell_c08s03|%E6%97%81%E8%81%BD%E5%B8%AD%E5%87%BA%E5%8F%A3⟧
⟦TIME|%E7%AC%AC8%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

旁白：見證與原件經校方獨立核實，指控撤銷。
瑟琳：“我仍想贏你。今天的證據不必歸我贏。”
旁白：偽造冊的裝訂編號屬於艾琳代管的舊賽庫存。
⟦SET|bell_c08_fact⟧


⟦MG|g_bell_c08_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 9｜同行契約不是終身券

⟦GOAL|實習分工完成後解除臨時照護對關係的影響|實習分工完成後解除臨時照護對關係的影響⟧
⟦DONE|say|玩家對解除照護後的個人邊界提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|bell_c09_fact|完成事實核驗|⟧

# SCENE｜野外實習橋
⟦BG|bg_bell_c09s01|%E9%87%8E%E5%A4%96%E5%AF%A6%E7%BF%92%E6%A9%8B⟧
⟦TIME|%E7%AC%AC9%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|lion_safety⟧
旁白：舊誓離開選手控制台，委員會公開受理。
⟦/IF⟧
⟦IF|lion_joint⟧
旁白：隊伍暫不加賽，所有成員收到獨自確認的機會。
⟦/IF⟧

旁白：橋邊的幼年靈獸由專業監護員單獨轉運。
布兰：“我想親手搭穩這段。做完它，我也算恢復工作了。”
莱昂：“我可以穩住光路。布蘭的判斷我不會代簽。”


⟦MG|g_bell_c09_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜醫務複核室
⟦BG|bg_bell_c09s02|%E9%86%AB%E5%8B%99%E8%A4%87%E6%A0%B8%E5%AE%A4⟧
⟦TIME|%E7%AC%AC9%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

旁白：醫療處置交還專業人員，臨時照護正式結束。
奥黛尔：“籤照護和談感情用的是兩扇門，走出去再問。”
布兰：“那麼下次，我想約你。以我自己的名字。”

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜金獅調息場
⟦BG|bg_bell_c09_training|%E9%87%91%E7%8D%85%E8%AA%BF%E6%81%AF%E5%A0%B4⟧
⟦TIME|%E7%AC%AC9%E7%AB%A0%E5%B0%88%E9%A0%85%E5%AF%A6%E4%BF%AE⟧
莱昂：“全亮很容易。只亮需要的那一段，我練了兩個月。”
旁白：連續照亮所有車道會累壞他。分段照明能給他回息。
# CHOICE｜金獅調息場的實修安排
#### A｜畫出一段導向與一段回息區並請萊昂自選練習節奏

⟦OPT|A|set:authored~star-bell-academy-v1,intent~55S75Ye65LiA5q615a-85ZCR5LiO5LiA5q615Zue5oGv5Yy65bm26K-36I6x5piC6Ieq6YCJ57uD5Lmg6IqC5aWP,skill_lion⟧
#### B｜先休息或請有資格的同伴代班，另約補練

⟦OPT|B⟧
⟦SET|journey_group~skill_lion⟧
# ·
⟦IF|skill_lion⟧
旁白：萊昂完成導向認證，獲得金徑資格。
⟦ELSE⟧
旁白：金獅調息場的這一項留到下次複測，值班組按現有授權接手。
⟦/IF⟧

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜星池柳岸
⟦BG|bg_bell_c09s03|%E6%98%9F%E6%B1%A0%E6%9F%B3%E5%B2%B8⟧
⟦TIME|%E7%AC%AC9%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

洛恩：“我想被你看出來，也想允許你不選我。”
莱昂：“我會問你願不願意。比叫你宣誓難多了。”
旁白：三人均已能獨立退出搭檔協議，比賽名額互不綁定。
# CHOICE｜解除照護後的個人邊界
#### A｜只確認實習職責，把私人答覆留到賽後
旁白：實習簽收生效，三份邀約保持各自的未決定狀態。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5Y-q56Gu6K6k5a6e5Lmg6IGM6LSj77yM5oqK56eB5Lq6562U5aSN55WZ5Yiw6LWb5ZCO,independent_first⟧
#### B｜分別回應想了解的對象並可明確拒絕
旁白：僅記錄玩家明確點名的對象與界限，其他人繼續獨立安排。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5YiG5Yir5Zue5bqU5oOz5LqG6Kej55qE5a-56LGh5bm25Y-v5piO56Gu5ouS57ud,personal_reply⟧
⟦SET|journey_group~independent_first~personal_reply⟧
# ·
⟦SET|bell_c09_fact⟧


⟦MG|g_bell_c09_s4|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 10｜女對手的一封信

⟦GOAL|與兩位競爭者查清贊助方案和鎖形事故|與兩位競爭者查清贊助方案和鎖形事故⟧
⟦DONE|say|玩家對獨立審計方案提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|bell_c10_fact|完成事實核驗|⟧

# SCENE｜瑟琳的籌備間
⟦BG|bg_bell_c10s01|%E7%91%9F%E7%90%B3%E7%9A%84%E7%B1%8C%E5%82%99%E9%96%93⟧
⟦TIME|%E7%AC%AC10%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|audit_public⟧
旁白：賽場公告撤銷指控，公開更正與密封原件分開。
⟦/IF⟧
⟦IF|audit_sealed⟧
旁白：參賽資格恢復，舊賽庫存進入獨立複核。
⟦/IF⟧

瑟琳：“我需要冠軍才能續資助。我也不想把我的隊員押進去。”
旁白：舊贊助協議要求所有入圍者接受統一力量計量。
旁白：第一個試測失敗的名字正是布蘭。


⟦MG|g_bell_c10_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜夜間檔案室
⟦BG|bg_bell_c10s02|%E5%A4%9C%E9%96%93%E6%AA%94%E6%A1%88%E5%AE%A4⟧
⟦TIME|%E7%AC%AC10%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

薇娅：“艾琳沒發明裝備，她只是知道停機數據被藏在哪兒。”
旁白：原始安全告警與偽造庫存單由不同人員雙重簽收。
旁白：艾琳正申請讓舊裝置重啟作為決賽燈光系統。

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜往屆紀念廊
⟦BG|bg_bell_c10s03|%E5%BE%80%E5%B1%86%E7%B4%80%E5%BF%B5%E5%BB%8A⟧
⟦TIME|%E7%AC%AC10%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

艾琳：“撤掉裝置，會有十幾個普通學生交不起學費。”
瑟琳：“那就改錢從哪來。別拿我們的人身自由貼賬。”
# CHOICE｜獨立審計方案
#### A｜和瑟琳共同交正式保護申請
旁白：雙方賽後繼續競爭，臨時調措由學生會共同監督。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5ZKM55Gf55Cz5YWx5ZCM5Lqk5q2j5byP5L-d5oqk55Sz6K-3,rival_alliance⟧
#### B｜由薇婭獨立提交審計，受影響隊伍側面見證
旁白：迴避競賽利益衝突，審計文本留雙方證據。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~55Sx6JaH5aiF54us56uL5o-Q5Lqk5a6h6K6h77yM5Y-X5b2x5ZON6Zif5LyN5L6n6Z2i6KeB6K-B,rival_audit⟧
⟦SET|journey_group~rival_alliance~rival_audit⟧
# ·
旁白：校董批准分離資助與統一計量，舊裝置使用仍待最終核驗。
⟦SET|bell_c10_fact⟧


⟦MG|g_bell_c10_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 11｜她贏了一場

⟦GOAL|在雙冠賽決賽第一輪取得資格並接受對手優勢|在雙冠賽決賽第一輪取得資格並接受對手優勢⟧
⟦DONE|say|玩家對耗損與輪換提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|bell_c11_fact|完成事實核驗|⟧

# SCENE｜銀沙競技場
⟦BG|bg_bell_c11s01|%E9%8A%80%E6%B2%99%E7%AB%B6%E6%8A%80%E5%A0%B4⟧
⟦TIME|%E7%AC%AC11%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|two_boards⟧
旁白：觀眾仍可投人氣，資格賽只採用可查的實修指標。
⟦/IF⟧
⟦IF|recount_rank⟧
旁白：重算公開進行，同一規則作用於所有組。
⟦/IF⟧

旁白：萊昂自主選擇發光時機，你負責隊形和退場通告。
瑟琳：“你們配合很好。名字第一個，還得我先來寫。”
旁白：她的隊以更短時間完成路線，速度分確定領先。


⟦MG|g_bell_c11_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜考核後的藥草溫房
⟦BG|bg_bell_c11_training|%E8%80%83%E6%A0%B8%E5%BE%8C%E7%9A%84%E8%97%A5%E8%8D%89%E6%BA%AB%E6%88%BF⟧
⟦TIME|%E7%AC%AC11%E7%AB%A0%E5%B0%88%E9%A0%85%E5%AF%A6%E4%BF%AE⟧
洛恩：“我想睡覺。為了贏說假話，聽起來就很像以前的我。”
旁白：可以安排休息並複訓一門，也可先退回備用保護崗。
# CHOICE｜考核後的藥草溫房的實修安排
#### A｜按三人的狀態安排輪休和一次無負擔補練

⟦OPT|A|set:authored~star-bell-academy-v1,intent~5oyJ5LiJ5Lq655qE54q25oCB5a6J5o6S6L2u5LyR5ZKM5LiA5qyh5peg6LSf5ouF6KGl57uD,rest_plan⟧
#### B｜先休息或請有資格的同伴代班，另約補練

⟦OPT|B⟧
⟦SET|journey_group~rest_plan⟧
# ·
⟦IF|rest_plan⟧
旁白：疲勞記錄結清。缺認證者可在第十五章與外援並行複測。
⟦ELSE⟧
旁白：考核後的藥草溫房的這一項留到下次複測，值班組按現有授權接手。
⟦/IF⟧

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜計分雨廊
⟦BG|bg_bell_c11s02|%E8%A8%88%E5%88%86%E9%9B%A8%E5%BB%8A⟧
⟦TIME|%E7%AC%AC11%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

薇娅：“你想追分可以。先別把力氣借給壞掉的裝置。”
布兰：“我還能繼續。但你要問我願不願意，不是隻問能不能。”
旁白：防護項允許重新分工，不允許隱瞞耗損。
# CHOICE｜耗損與輪換
#### A｜保住防護強項並公佈完整耗損
旁白：資格分與耗損表一起提交，隊友保留決賽恢復時間。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5L-d5L2P6Ziy5oqk5by66aG55bm25YWs5biD5a6M5pW06ICX5o2f,keep_guard⟧
#### B｜輪換隊員，用備用方案追回部分精度分
旁白：精度成績穩住，布蘭由本人選擇休息。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~6L2u5o2i6Zif5ZGY77yM55So5aSH55So5pa55qGI6L-95Zue6YOo5YiG57K-5bqm5YiG,rotate_guard⟧
⟦SET|journey_group~keep_guard~rotate_guard⟧
# ·

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜候場間
⟦BG|bg_bell_c11s03|%E5%80%99%E5%A0%B4%E9%96%93⟧
⟦TIME|%E7%AC%AC11%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

旁白：瑟琳領到速度項第一，你的隊憑防護得分進入總評。
奥黛尔：“優秀從來不只記一列，你們都晉級了。”
旁白：退役裝置的狀態燈在後臺亮了，啟動來源不在賽程內。
⟦SET|bell_c11_fact⟧


⟦MG|g_bell_c11_s4|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 12｜星門倒過來了

⟦GOAL|停賽疏散並找出替代路徑|停賽疏散並找出替代路徑⟧
⟦DONE|say|玩家對疏散分工提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|bell_c12_fact|完成事實核驗|⟧

# SCENE｜賽場外環
⟦BG|bg_bell_c12s01|%E8%B3%BD%E5%A0%B4%E5%A4%96%E7%92%B0⟧
⟦TIME|%E7%AC%AC12%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|keep_guard⟧
旁白：資格分與耗損表一起提交，隊友保留決賽恢復時間。
⟦/IF⟧
⟦IF|rotate_guard⟧
旁白：精度成績穩住，布蘭由本人選擇休息。
⟦/IF⟧

艾琳：“我只重新接了燈光鏈路。它開始對所有靈裔讀數。”
旁白：關閉總閘會同時熄掉疏散導引，備用燈已獲准啟用。
莱昂：“給我一句明確需要做的事。想救你的衝動可以排第二。”


⟦MG|g_bell_c12_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜舊塔分流層
⟦BG|bg_bell_c12s02|%E8%88%8A%E5%A1%94%E5%88%86%E6%B5%81%E5%B1%A4⟧
⟦TIME|%E7%AC%AC12%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

布兰：“我撐住這一邊。不能動的時候，我會告訴你。”
洛恩：“我找到真門了。先讓另一組再摸一次門框。”
旁白：複核顯示備用出口在向外開，舊參賽者已撤離器材區。
⟦CG|hl_bell_12|灰熊在防護區承托光幕，紅狐沿壁尋找真門⟧

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜星門值守臺
⟦BG|bg_bell_c12s03|%E6%98%9F%E9%96%80%E5%80%BC%E5%AE%88%E8%87%BA⟧
⟦TIME|%E7%AC%AC12%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

瑟琳：“我先交人，再交分。誰缺席？”
旁白：兩隊報告一致，疏散點完成全部編號核驗。
旁白：星門仍誤讀學院的照護網，最終隔離須取兩份獨立授權。
# CHOICE｜疏散分工
#### A｜先安排瑟琳帶隊去外院，你留守授權臺
旁白：現場名單及時交給外院，你接收隔離審籤。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5YWI5a6J5o6S55Gf55Cz5bim6Zif5Y675aSW6Zmi77yM5L2g55WZ5a6I5o6I5p2D5Y-w,gate_station⟧
#### B｜自己護送外院接診，由瑟琳留守授權臺
旁白：外院確認人員全齊，瑟琳依法接收審籤。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~6Ieq5bex5oqk6YCB5aSW6Zmi5o6l6K-K77yM55Sx55Gf55Cz55WZ5a6I5o6I5p2D5Y-w,gate_yard⟧
⟦SET|journey_group~gate_station~gate_yard⟧
# ·
⟦SET|bell_c12_fact⟧


⟦MG|g_bell_c12_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 13｜三個人的停手權

⟦GOAL|使用各自獨立的能力關閉星門誤讀|使用各自獨立的能力關閉星門誤讀⟧
⟦DONE|say|玩家對停止條件與復盤提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|bell_c13_fact|完成事實核驗|⟧

# SCENE｜備用通廊
⟦BG|bg_bell_c13s01|%E5%82%99%E7%94%A8%E9%80%9A%E5%BB%8A⟧
⟦TIME|%E7%AC%AC13%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|gate_station⟧
旁白：現場名單及時交給外院，你接收隔離審籤。
⟦/IF⟧
⟦IF|gate_yard⟧
旁白：外院確認人員全齊，瑟琳依法接收審籤。
⟦/IF⟧

布兰：“再撐一次可以，超過約定就換第三梯隊。”
洛恩：“那我把假門的迴響剪掉。真門留下。”
莱昂：“我會等兩邊都明確，無人留在危險區。”


⟦MG|g_bell_c13_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜隔離授權臺
⟦BG|bg_bell_c13s02|%E9%9A%94%E9%9B%A2%E6%8E%88%E6%AC%8A%E8%87%BA⟧
⟦TIME|%E7%AC%AC13%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

旁白：受影響者代表同意隔離，值守方確認備用指引有效。
奥黛尔：“你可以下達隔離，同伴各自確認安全才動作。”
旁白：學院搶險組同時回報舊照護記錄已脫離誤讀。

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜星池觀測樓
⟦BG|bg_bell_c13s03|%E6%98%9F%E6%B1%A0%E8%A7%80%E6%B8%AC%E6%A8%93⟧
⟦TIME|%E7%AC%AC13%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

旁白：星門停止讀取臨時照護印形，備用引導正常。
薇娅：“看，停賽以後我們反而交了一張最好看的成績單。”
# CHOICE｜停止條件與復盤
#### A｜隔離後完成現場復盤再恢復訓練
旁白：布蘭等人的停手權寫入新制度，參與者取得實際工時記錄。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~6ZqU56a75ZCO5a6M5oiQ546w5Zy65aSN55uY5YaN5oGi5aSN6K6t57uD,gate_review⟧
#### B｜委託獨立組復盤，優先接回受驚靈獸
旁白：學院恢復照護秩序，完整證據交由獨立小組核對。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5aeU5omY54us56uL57uE5aSN55uY77yM5LyY5YWI5o6l5Zue5Y-X5oOK54G15YW9,gate_rehab⟧
⟦SET|journey_group~gate_review~gate_rehab⟧
# ·
旁白：學院端恢復。下一聲鍾來自靈界，敲過一次就斷了。
⟦SET|bell_c13_fact⟧


⟦MG|g_bell_c13_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 14｜敲鐘的人在另一邊

⟦GOAL|與靈界守鍾人互報損傷並建立雙界回聲定位|與靈界守鍾人互報損傷並建立雙界回聲定位⟧
⟦DONE|say|玩家對兩岸分流與渡村意願提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|bell_c14_fact|完成事實核驗|⟧

# SCENE｜星池背面
⟦BG|bg_bell_c16s01|%E6%98%9F%E6%B1%A0%E8%83%8C%E9%9D%A2⟧
⟦TIME|%E7%AC%AC14%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|gate_review⟧
旁白：布蘭等人的停手權寫入新制度，參與者取得實際工時記錄。
⟦/IF⟧
⟦IF|gate_rehab⟧
旁白：學院恢復照護秩序，完整證據交由獨立小組核對。
⟦/IF⟧

旁白：學院止住了誤讀。原有裂縫仍把靈界河水吸進星門。
奈芙：“我們有一座渡村被水隔開了。請先聽完，再替我們選路。”
洛恩：“幻象能學聲音，學不出你上一聲敲鐘時的迴音。”


⟦MG|g_bell_c14_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜折光石碼頭
⟦BG|bg_bell_c16s02|%E6%8A%98%E5%85%89%E7%9F%B3%E7%A2%BC%E9%A0%AD⟧
⟦TIME|%E7%AC%AC14%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

旁白：兩岸各報一個既定地標。你接過兩份互不相同的記錄。
洛恩：“我可用回聲找活路。若你沒練過，帶薇婭來做第二核。”
旁白：奈芙確認真實路線，靈界護送隊準備接應。
⟦CG|hl_bell_16|一真一假的渡口燈隔著暗河交替閃動⟧

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜靈界第一渡村
⟦BG|bg_bell_c16s03|%E9%9D%88%E7%95%8C%E7%AC%AC%E4%B8%80%E6%B8%A1%E6%9D%91⟧
⟦TIME|%E7%AC%AC14%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

奈芙：“有人願意來學院避險。有人要留在熟悉的高地。”
布兰：“我可以護送第一組。你問人，我問腳下的橋。”
# CHOICE｜兩岸分流與渡村意願
#### A｜與奈芙同編兩岸分流名單，接收願意跨界的人
旁白：學院開放臨時客房，奈芙負責本界同意與登記。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5LiO5aWI6IqZ5ZCM57yW5Lik5bK45YiG5rWB5ZCN5Y2V77yM5o6l5pS25oS_5oSP6Leo55WM55qE5Lq6,realm_receive⟧
#### B｜先替靈界開往高地的路線，學院保留跨界通道
旁白：靈界隊護送大部分人去高地，自願跨界者另登記。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5YWI5pu_54G155WM5byA5b6A6auY5Zyw55qE6Lev57q_77yM5a2m6Zmi5L-d55WZ6Leo55WM6YCa6YGT,realm_highground⟧
⟦SET|journey_group~realm_receive~realm_highground⟧
# ·
旁白：河面退開一瞬，露出兩界共用的舊鐘根。
⟦SET|bell_c14_fact⟧


⟦MG|g_bell_c14_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 15｜月下三門合練

⟦GOAL|複測三門接替和艾拉的界線修煉|複測三門接替和艾拉的界線修煉⟧
⟦DONE|say|玩家對三門接替與界線提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|bell_c15_fact|完成事實核驗|⟧

# SCENE｜學院返照庭
⟦BG|bg_bell_c17s01|%E5%AD%B8%E9%99%A2%E8%BF%94%E7%85%A7%E5%BA%AD⟧
⟦TIME|%E7%AC%AC15%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|realm_receive⟧
旁白：學院開放臨時客房，奈芙負責本界同意與登記。
⟦/IF⟧
⟦IF|realm_highground⟧
旁白：靈界隊護送大部分人去高地，自願跨界者另登記。
⟦/IF⟧

布兰：“石盾可以分兩次交給別人。手抖一下，就退一步。”
旁白：共陣需要護行、辨門和導向同時交接。
瑟琳：“我接巖盾後的空檔。誰受不住就說，秒錶我關了。”


⟦MG|g_bell_c15_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜靈界回聲臺
⟦BG|bg_bell_c17s02|%E9%9D%88%E7%95%8C%E5%9B%9E%E8%81%B2%E8%87%BA⟧
⟦TIME|%E7%AC%AC15%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

洛恩：“你先聽第二聲。只有它從靈界真正傳回來。”
旁白：你面前有歷次辨聲記錄，也可以請薇婭獨立對照。
薇娅：“沒練過這一步，我能複核。你來判斷哪扇退場門一直保留。”
⟦IF|skill_bear⟧
旁白：巖盾認證已在冊，可由本人複測後擔任主站。
⟦ELSE⟧
旁白：巖盾站缺個人認證，先排熟練組，也可以在這裡補練。
⟦/IF⟧
⟦IF|skill_fox⟧
旁白：回聲辨門認證已在冊，可由本人複測後擔任主站。
⟦ELSE⟧
旁白：回聲辨門站缺個人認證，先排熟練組，也可以在這裡補練。
⟦/IF⟧
⟦IF|skill_lion⟧
旁白：金徑認證已在冊，可由本人複測後擔任主站。
⟦ELSE⟧
旁白：金徑站缺個人認證，先排熟練組，也可以在這裡補練。
⟦/IF⟧

⟦CG|hl_bell_17|手指觸過石面，回聲一快一慢從兩端抵達⟧

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜雙界鍾架
⟦BG|bg_bell_c17s03|%E9%9B%99%E7%95%8C%E9%8D%BE%E6%9E%B6⟧
⟦TIME|%E7%AC%AC15%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

莱昂：“你畫界線，我沿界線照過去。兩邊都要有人接光。”
奈芙：“護送名冊和光路都已標好。最後確認撤退與接替。”
# CHOICE｜三門接替與界線
#### A｜由已通過複測的夥伴主站，雙界班組輪換
旁白：實際解鎖的技能進入主站，瑟琳與奈芙接替過載者。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~55Sx5bey6YCa6L-H5aSN5rWL55qE5LyZ5Ly05Li756uZ77yM5Y-M55WM54-t57uE6L2u5o2i,guard_direct⟧
#### B｜由兩岸熟練守望組擔任主站，你負責界線和編排
旁白：團隊採用協作站位，訓練不足的夥伴負責傳訊和停手複核。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~55Sx5Lik5bK454af57uD5a6I5pyb57uE5ouF5Lu75Li756uZ77yM5L2g6LSf6LSj55WM57q_5ZKM57yW5o6S,guard_rotate⟧
⟦SET|journey_group~guard_direct~guard_rotate⟧
# ·
旁白：鍾架複核通過，裂縫下一次反湧將在黎明。
⟦SET|bell_c15_fact⟧


⟦MG|g_bell_c15_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 16｜學院與靈界的同一聲鍾

⟦GOAL|完成雙界隔潮並證明雙方擁有停手權|完成雙界隔潮並證明雙方擁有停手權⟧
⟦DONE|say|玩家對雙界停手與隔潮提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|bell_c16_fact|完成事實核驗|⟧

# SCENE｜靈界潮岸
⟦BG|bg_bell_c18s01|%E9%9D%88%E7%95%8C%E6%BD%AE%E5%B2%B8⟧
⟦TIME|%E7%AC%AC16%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|guard_direct⟧
旁白：實際解鎖的技能進入主站，瑟琳與奈芙接替過載者。
⟦/IF⟧
⟦IF|guard_rotate⟧
旁白：團隊採用協作站位，訓練不足的夥伴負責傳訊和停手複核。
⟦/IF⟧

奈芙：“靈界十二人已撤到高地，最後一隊走學院通道。”
布兰：“半程一個交接位。聽見鈴再換人。”
旁白：兩岸都保有自己的退出點，學院通道暫不關閉。
⟦IF|guard_direct⟧
旁白：通過複測的夥伴進入各自主站，其餘站位由兩岸守望組補齊。
⟦ELSE⟧
旁白：兩岸熟練組守住主站，三位夥伴負責複核、支援和交接。
⟦/IF⟧


⟦MG|g_bell_c16_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜星鈴學院中庭
⟦BG|bg_bell_c18s02|%E6%98%9F%E9%88%B4%E5%AD%B8%E9%99%A2%E4%B8%AD%E5%BA%AD⟧
⟦TIME|%E7%AC%AC16%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

洛恩：“那扇喊你名字的門是假的。真門沒有聲音。”
莱昂：“兩岸都確認以後，主站才會把金光落到界線上。”
旁白：你核對兩端清點和停手暗號，再發布最後一輪合陣。
⟦CG|hl_bell_18|學員沿地面金線撤離，遠端真門單獨亮起⟧

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜星鈴交界塔
⟦BG|bg_bell_c18s03|%E6%98%9F%E9%88%B4%E4%BA%A4%E7%95%8C%E5%A1%94⟧
⟦TIME|%E7%AC%AC16%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

奈芙：“我這邊能撤，也能停。靈界同意合陣。”
奥黛尔：“學院同意。你的界線準備好了，等你給兩岸信號。”
# CHOICE｜雙界停手與隔潮
#### A｜與靈界共同保留白天開放的渡口
旁白：雙界各保留一把管理鑰匙，開放與暫停都要兩岸複核。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5LiO54G155WM5YWx5ZCM5L-d55WZ55m95aSp5byA5pS-55qE5rih5Y-j,covenant_crossing⟧
#### B｜先休養一季，只保留醫護和通信通道
旁白：兩岸共同安排修繕，普通通行隨複查逐步恢復。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5YWI5LyR5YW75LiA5a2j77yM5Y-q5L-d55WZ5Yy75oqk5ZKM6YCa5L-h6YCa6YGT,covenant_recovery⟧
⟦SET|journey_group~covenant_crossing~covenant_recovery⟧
# ·
旁白：星門合攏到可雙向管理的寬度，學院燈和靈界渡燈依次點亮。

⟦SET|bell_c16_fact⟧


⟦MG|g_bell_c16_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 17｜兩座獎盃

⟦GOAL|在不同評分規則下領取榮譽並完成實修交接|在不同評分規則下領取榮譽並完成實修交接⟧
⟦DONE|say|玩家對獲獎後的去向提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|bell_c17_fact|完成事實核驗|⟧

# SCENE｜拱頂授勳臺
⟦BG|bg_bell_c14s01|%E6%8B%B1%E9%A0%82%E6%8E%88%E5%8B%B3%E8%87%BA⟧
⟦TIME|%E7%AC%AC17%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|covenant_crossing⟧
旁白：雙界各保留一把管理鑰匙，開放與暫停都要兩岸複核。
⟦/IF⟧
⟦IF|covenant_recovery⟧
旁白：兩岸共同安排修繕，普通通行隨複查逐步恢復。
⟦/IF⟧

奥黛尔：“速度杯給瑟琳隊。守護獎章給艾拉隊。”
旁白：你的助學名額通過獨立複核，成績取自照護和團隊實修。
瑟琳：“下一屆我會把安全分也練上去。你要不要來當陪練？”


⟦MG|g_bell_c17_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜資助複核臺
⟦BG|bg_bell_c14s02|%E8%B3%87%E5%8A%A9%E8%A4%87%E6%A0%B8%E8%87%BA⟧
⟦TIME|%E7%AC%AC17%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

旁白：艾琳停任賽事顧問，繼續接受調查並移交預算。
薇娅：“我把新預算抄了十份。有人當它是限量發行嗎？”
旁白：靈裔夥伴與同學分別得到貢獻署名。
⟦CG|hl_bell_14|公開資助新規和正式責任報告放在領獎區外⟧

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜獎後庭院
⟦BG|bg_bell_c14s03|%E7%8D%8E%E5%BE%8C%E5%BA%AD%E9%99%A2⟧
⟦TIME|%E7%AC%AC17%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

布兰：“我想和你一起守下一季的雪。”
洛恩：“我訂了一張能改簽的車票。你可以告訴我哪天想走。”
莱昂：“我會很高興聽到你說願意。你也可以說還早。”
# CHOICE｜獲獎後的去向
#### A｜接受獎章並組建面向全院的開放照護班
旁白：學院公佈輪值，三位同伴可自願參與。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5o6l5Y-X5aWW56ug5bm257uE5bu66Z2i5ZCR5YWo6Zmi55qE5byA5pS-54Wn5oqk54-t,award_open_clinic⟧
#### B｜接受獎章並留出畢業實習或休整時間
旁白：獎學金與嘉獎保留，你按個人計劃安排下一季。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5o6l5Y-X5aWW56ug5bm255WZ5Ye65q-V5Lia5a6e5Lmg5oiW5LyR5pW05pe26Ze0,award_own_clinic⟧
⟦SET|journey_group~award_open_clinic~award_own_clinic⟧
# ·
⟦SET|bell_c17_fact⟧


⟦MG|g_bell_c17_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧

# CHAPTER 18｜星鈴為誰響

⟦GOAL|親口決定戀愛進度與自己的學院未來|親口決定戀愛進度與自己的學院未來⟧
⟦DONE|say|玩家對邀約對象或獨立計劃提出明確且可執行的做法|表達判斷|⟧
⟦DONE|flag|bell_c18_fact|完成事實核驗|⟧

# SCENE｜清晨訓練場
⟦BG|bg_bell_c15s01|%E6%B8%85%E6%99%A8%E8%A8%93%E7%B7%B4%E5%A0%B4⟧
⟦TIME|%E7%AC%AC18%E7%AB%A0%E7%AC%AC1%E5%A0%B4⟧
⟦IF|award_open_clinic⟧
旁白：學院公佈輪值，三位同伴可自願參與。
⟦/IF⟧
⟦IF|award_own_clinic⟧
旁白：獎學金與嘉獎保留，你按個人計劃安排下一季。
⟦/IF⟧

瑟琳：“這局你拿獎。下局我照樣爭第一。”
薇娅：“我給你們留了兩條賽道，不會再抄錯地圖。”
旁白：你可留校訓練，申請實習，也可暫不作長期承諾。
⟦IF|covenant_crossing⟧
旁白：白天的渡口排起短隊，學院與靈界各有一人值守。
⟦ELSE⟧
旁白：渡口暫留醫護與通信。兩岸守望組在修繕圖上標下下一次複查日。
⟦/IF⟧


⟦MG|g_bell_c18_s1|可跳過的現場核對，不影響關係與職業進度⟧
⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜星池迴廊
⟦BG|bg_bell_c15s02|%E6%98%9F%E6%B1%A0%E8%BF%B4%E5%BB%8A⟧
⟦TIME|%E7%AC%AC18%E7%AB%A0%E7%AC%AC2%E5%A0%B4⟧

旁白：你可以點名一位接受邀約、慢慢了解，或讓關係停在同伴。
莱昂：“我想聽的是你準備好說的答案。”
旁白：由你選擇是否約對方到私人會面場，獎章隨你帶走。
# CHOICE｜邀約對象或獨立計劃
#### A｜明確約一位成年化形同伴確認戀愛意願
旁白：得到對方確認後才進入對應戀愛尾聲，身體接觸另行確認。
⟦OPT|A|set:authored~star-bell-academy-v1,intent~5piO56Gu57qm5LiA5L2N5oiQ5bm05YyW5b2i5ZCM5Ly056Gu6K6k5oGL54ix5oSP5oS_,bond_romance_intent⟧
#### B｜暫緩關係或選擇獨立畢業計劃
旁白：同伴尊重你說明的界限，學業與守護獎照常兌現。
⟦OPT|B|set:authored~star-bell-academy-v1,intent~5pqC57yT5YWz57O75oiW6YCJ5oup54us56uL5q-V5Lia6K6h5YiS,bond_own_way⟧
⟦SET|journey_group~bond_romance_intent~bond_own_way⟧
# ·
⟦CG|hl_bell_15|三扇通向不同庭院的門並排敞開⟧

⟦FREE|你可以追問、說明行動、拒絕，準備好再繼續。⟧
# SCENE｜學院門前
⟦BG|bg_bell_c15s03|%E5%AD%B8%E9%99%A2%E9%96%80%E5%89%8D⟧
⟦TIME|%E7%AC%AC18%E7%AB%A0%E7%AC%AC3%E5%A0%B4⟧

奥黛尔：“兩界守望站都向你發來邀請。學院留了見習導師位。”
旁白：你拿到通知書、課程鑰和留有休息日的日曆。
旁白：渡口亮起來自兩界的燈。你可以守一岸，也可以教下一屆。
⟦SET|bell_c18_fact⟧

⟦MG|g_bell_c18_s3|可跳過的現場核對，不影響關係與職業進度⟧
⟦SET|journey_ending_offer⟧
⟦FREE|請點名希望繼續瞭解的人、暫緩關係，或選擇獨行；關係與學業職業分別結算。⟧