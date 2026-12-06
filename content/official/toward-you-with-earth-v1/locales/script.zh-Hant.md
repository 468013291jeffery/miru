# 帶著地球，奔向你
⟦CHAR|埃里克|m|34|m1|男主角01；挪威籍；埃裡克·索爾貝格 Erik Solberg；地表救援隊長|深金棕短髮，灰藍眼，左眉淺疤，187cm寬肩，短胡茬；石墨黑與暗橙救援服，手背第4章後有敷料|%E5%9F%83%E8%A3%A1%E5%85%8B⟧
⟦CHAR|朱利安|m|32|m1|男主角02；英國籍；朱利安·默瑟 Julian Mercer；協同控制首席科學家|深棕微卷短髮，灰綠色眼，細框眼鏡，184cm清瘦；海軍藍制服，舊機械錶|%E6%9C%B1%E5%88%A9%E5%AE%89⟧
⟦CHAR|拉斐尔|m|28|m1|男主角03；巴西籍；拉斐爾·科斯塔 Rafael Costa；重載駕駛員與機電技師|棕色皮膚，深棕捲髮，琥珀棕眼，淺酒窩，186cm；褪色深棕工裝，虎口舊燙痕|%E6%8B%89%E6%96%90%E7%88%BE⟧
⟦CHAR|周岚|f|43|f1|控制區值班主任|短髮，深藍制服，沉穩利落|%E5%91%A8%E5%B5%90⟧
⟦CHAR|许禾|f|35|f1|醫療與轉運負責人；女性朋友|捲髮束起，白橙醫療識別服|%E8%A8%B1%E7%A6%BE⟧
⟦CHAR|韩启明|m|52|m1|老工程師|灰髮，厚實工裝，舊工具盒|%E9%9F%93%E5%95%9F%E6%98%8E⟧
⟦CHAR|米拉|f|38|f1|軌道觀測工程師；遠程協作|棕發，藍灰艙內服，只通過通信畫面出現在地面場景|%E7%B1%B3%E6%8B%89⟧



# CHAPTER 1｜地球聽見了自己的回聲
⟦ORIENT|bg⟧
⟦SET|native_v2,authored~toward-you-with-earth-v1⟧
⟦GOAL|找到異常的獨立證據，決定首輪同步是否應暫停|找到異常的獨立證據，決定首輪同步是否應暫停⟧
⟦DONE|say|提出一種可驗證的異常判斷，或一種保護現場人員的辦法|表達本章判斷|旁白：當前問題仍留在桌上，對方等待你的判斷。⟧
⟦DONE|flag|c01_fact|核實本章事實|旁白：已獲得的材料完整保留，尚未表達的決定仍由你作出。⟧

# SCENE｜控制大廳
⟦BG|bg_c01s01|%E6%8E%A7%E5%88%B6%E5%A4%A7%E5%BB%B3⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E6%B8%85%E6%99%A8⟧
旁白：太陽瀕臨毀滅，人類用行星發動機帶著地球尋找新的恆星。
旁白：你是克萊爾·貝內特，二十九歲，美國籍發動機系統工程師。
旁白：你生活在地下城，曾提交一份被延期複核的公共參考源風險報告。
旁白：清晨，北陸七座發動機的波形突然完全重合，真實受力卻在偏離。
周岚：“擴大同步還有四十分鐘。你的異常報告，還成立嗎？”
旁白：你必須找到獨立證據，判斷是否暫停同步，並把現場人員安全算進去。
朱利安：“不靠誰的頭銜。我們用能複測的數據說話。”
旁白：桌上有離線時鐘，也能向地表申請獨立觀測。
# CHOICE｜控制大廳的行動意圖
#### A｜先用離線時鐘複核
旁白：離線時鐘被接入對照端，聯網時間不再是唯一參照。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI55So56a757q_5pe26ZKf5aSN5qC4,c01s01_a⟧
#### B｜申請地表獨立觀測
旁白：地表觀測申請獲得回執，當前同步記錄被完整封存。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~55Sz6K-35Zyw6KGo54us56uL6KeC5rWL⟧
# ·

# SCENE｜地表值勤聯絡間
⟦BG|bg_c01s02|%E5%9C%B0%E8%A1%A8%E5%80%BC%E5%8B%A4%E8%81%AF%E7%B5%A1%E9%96%93⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E6%B8%85%E6%99%A8⟧
⟦IF|c01s01_a⟧
旁白：離線時鐘被接入對照端，聯網時間不再是唯一參照。
⟦ELSE⟧
旁白：地表觀測申請獲得回執，當前同步記錄被完整封存。
⟦/IF⟧
旁白：埃裡克把一張有摺痕的地表風險圖鋪平。
埃里克：“舊測站有獨立基準。最後一次回報在十九分鐘前。”
周岚：“你負責技術判斷，他負責現場安全。”
旁白：測站附近的冰殼應力告警，與異常波形的起點重疊。
埃里克：“先給我你要證實的東西，再給我不能碰的條件。”
旁白：他在任務欄留下你的名字，旁邊沒有寫隨行顧問。
# CHOICE｜地表值勤聯絡間的行動意圖
#### A｜優先確認人員和通道
旁白：救援隊先查值守人員名單，測站信號同步保全。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5LyY5YWI56Gu6K6k5Lq65ZGY5ZKM6YCa6YGT,c01s02_a⟧
#### B｜優先交叉核對告警時間
旁白：冰殼告警與測量日誌並列，搜尋範圍縮至舊測站一段。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5LyY5YWI5Lqk5Y-J5qC45a-55ZGK6K2m5pe26Ze0⟧
# ·

# SCENE｜地下運輸車庫
⟦BG|bg_c01s03|%E5%9C%B0%E4%B8%8B%E9%81%8B%E8%BC%B8%E8%BB%8A%E5%BA%AB⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E6%B8%85%E6%99%A8⟧
⟦IF|c01s02_a⟧
旁白：救援隊先查值守人員名單，測站信號同步保全。
⟦ELSE⟧
旁白：冰殼告警與測量日誌並列，搜尋範圍縮至舊測站一段。
⟦/IF⟧
旁白：車庫裡，拉斐爾蹲在輪組邊，沾油的手套壓住檢修單。
拉斐尔：“歡迎乘坐。暖風是真熱，路況是真差。”
朱利安：“你這句寫進運輸簡報，會降低信心。”
拉斐尔：“那就寫剎車檢查通過。比信心管用。”
旁白：車載獨立記錄顯示，地面振動已早於主屏告警出現。
旁白：一份來自控制網之外的證據，終於與舊報告相互印證。
⟦SET|c01_fact⟧
⟦MG|g_toward_you_with_earth_v1_c01_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜地下運輸車庫的行動意圖
#### A｜封存車載記錄並核實裝置校準
旁白：運輸隊簽署校準記錄，原始數據有了完整來源。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5bCB5a2Y6L2m6L296K6w5b2V5bm25qC45a6e6K6-5aSH5qCh5YeG,c01s03_a⟧
#### B｜先複測振動再封存兩次記錄
旁白：備用振動計重複測到同類偏差，兩次記錄共同封存。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5aSN5rWL5oyv5Yqo5YaN5bCB5a2Y5Lik5qyh6K6w5b2V⟧
# ·

# SCENE｜控制區出發閘門
⟦BG|bg_c01s04|%E6%8E%A7%E5%88%B6%E5%8D%80%E5%87%BA%E7%99%BC%E9%96%98%E9%96%80⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E6%B8%85%E6%99%A8⟧
⟦IF|c01s03_a⟧
旁白：運輸隊簽署校準記錄，原始數據有了完整來源。
⟦ELSE⟧
旁白：備用振動計重複測到同類偏差，兩次記錄共同封存。
⟦/IF⟧
旁白：周嵐批准暫緩北陸擴大同步，其他控制區繼續獨立複核。
周岚：“這不是證明你永遠正確，是給事實留出時間。”
旁白：埃裡克檢查安全繩，朱利安領取離線終端。
拉斐尔：“三位都上車吧。誰暈車，提前說。”
旁白：舊測站的自動求援燈，在閘門外的地圖上亮起。
埃里克：“你決定先帶哪套對照裝置。兩套都帶，會擠掉擔架位。”
⟦MG|g_toward_you_with_earth_v1_c01_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜控制區出發閘門的行動意圖
#### A｜帶便攜獨立測量組，保留擔架位
旁白：便攜組裝入車廂，大型裝置列入第二批運輸。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5bim5L6_5pC654us56uL5rWL6YeP57uE77yM5L-d55WZ5ouF5p625L2N,c01s04_a⟧
#### B｜帶封存和旁路工具，申請測量組另車隨行
旁白：旁路工具隨首車出發，測量組由後續合格車組運送。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5bim5bCB5a2Y5ZKM5peB6Lev5bel5YW377yM55Sz6K-35rWL6YeP57uE5Y-m6L2m6ZqP6KGM⟧
# ·

⟦IF|c01_fact⟧
⟦/IF⟧



# CHAPTER 2｜不要讓同意變成預設
⟦GOAL|建立能回退的試驗方案，明確職責與授權|建立能回退的試驗方案，明確職責與授權⟧
⟦DONE|say|說清一種試驗成功標準及對應的停試條件|表達本章判斷|旁白：當前問題仍留在桌上，對方等待你的判斷。⟧
⟦DONE|flag|c02_fact|核實本章事實|旁白：已獲得的材料完整保留，尚未表達的決定仍由你作出。⟧

# SCENE｜出發前裝備艙
⟦BG|bg_c02s01|%E5%87%BA%E7%99%BC%E5%89%8D%E8%A3%9D%E5%82%99%E8%89%99⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c01s04_a⟧
旁白：便攜組裝入車廂，大型裝置列入第二批運輸。
⟦ELSE⟧
旁白：旁路工具隨首車出發，測量組由後續合格車組運送。
⟦/IF⟧
旁白：出發前，許禾把你的氧量和任務工時分開登記。
许禾：“能工作，不等於不用休息。三位男士也一樣。”
埃里克：“安全中止詞統一，誰看見危險誰都能喊。”
旁白：表格上仍有一欄，把技術人員預設列為等待指令。
埃里克：“這條不合適。你來寫你的權限邊界。”
旁白：同一支筆，也會交到駕駛員和醫療負責人手中。
# CHOICE｜出發前裝備艙的行動意圖
#### A｜明確技術與安全雙確認
旁白：試驗須技術確認與現場安全確認同時有效，任何一方可中止。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5piO56Gu5oqA5pyv5LiO5a6J5YWo5Y-M56Gu6K6k,c02s01_a⟧
#### B｜要求按崗位逐項簽字，不做籠統授權
旁白：各崗位分別簽署職責，模糊的總授權欄被刪除。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6KaB5rGC5oyJ5bKX5L2N6YCQ6aG5562-5a2X77yM5LiN5YGa56y857uf5o6I5p2D⟧
# ·

# SCENE｜移動分析艙
⟦BG|bg_c02s02|%E7%A7%BB%E5%8B%95%E5%88%86%E6%9E%90%E8%89%99⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c02s01_a⟧
旁白：試驗須技術確認與現場安全確認同時有效，任何一方可中止。
⟦ELSE⟧
旁白：各崗位分別簽署職責，模糊的總授權欄被刪除。
⟦/IF⟧
旁白：朱利安把自己的模型放在你的舊報告旁。
朱利安：“我當時支持延期。因為模擬沒有重現。”
旁白：他沒有關掉顯示審核日期的那一頁。
朱利安：“現在先查模擬漏掉了什麼，再談我該負責什麼。”
旁白：共享參考源在圖上同時連著主測點和備用測點。
朱利安：“兩個答案一樣，也可能只是抄了同一份錯題。”
# CHOICE｜移動分析艙的行動意圖
#### A｜要求剝離共同參考源後重算
旁白：模型增加真正獨立的輸入，共源假設被單獨檢驗。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~6KaB5rGC5Yml56a75YWx5ZCM5Y-C6ICD5rqQ5ZCO6YeN566X,c02s02_a⟧
#### B｜先檢查備用測點是否實際獨立
旁白：維護記錄顯示備用測點近月改接共源，冗餘獨立性存疑。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5qOA5p-l5aSH55So5rWL54K55piv5ZCm5a6e6ZmF54us56uL⟧
# ·

# SCENE｜車庫側試驗位
⟦BG|bg_c02s03|%E8%BB%8A%E5%BA%AB%E5%81%B4%E8%A9%A6%E9%A9%97%E4%BD%8D⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c02s02_a⟧
旁白：模型增加真正獨立的輸入，共源假設被單獨檢驗。
⟦ELSE⟧
旁白：維護記錄顯示備用測點近月改接共源，冗餘獨立性存疑。
⟦/IF⟧
旁白：韓啟明從舊工具盒裡取出一隻機械時鐘。
韩启明：“不夠精確，但它不會跟網路一起撒謊。”
拉斐尔：“終於有一樣東西，比我的車還需要上發條。”
旁白：短時對照出現可重複時差，尚不足以證明全球傳播。
韩启明：“把它當尺，別當神。誤差也得寫進去。”
旁白：測試臺留有保護負載，能在接觸發動機前驗證回退。
⟦SET|c02_fact⟧
⟦MG|g_toward_you_with_earth_v1_c02_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜車庫側試驗位的行動意圖
#### A｜先做保護負載下的回退測試
旁白：試驗觸發閾值被實測，回退路徑在空載條件下有效。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5YGa5L-d5oqk6LSf6L295LiL55qE5Zue6YCA5rWL6K-V,c02s03_a⟧
#### B｜先標定時鐘誤差，再做回退測試
旁白：機械漂移被寫入誤差帶，回退路徑隨後完成空載驗證。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5qCH5a6a5pe26ZKf6K-v5beu77yM5YaN5YGa5Zue6YCA5rWL6K-V⟧
# ·

# SCENE｜聯合值勤室
⟦BG|bg_c02s04|%E8%81%AF%E5%90%88%E5%80%BC%E5%8B%A4%E5%AE%A4⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c02s03_a⟧
旁白：試驗觸發閾值被實測，回退路徑在空載條件下有效。
⟦ELSE⟧
旁白：機械漂移被寫入誤差帶，回退路徑隨後完成空載驗證。
⟦/IF⟧
旁白：周嵐只簽發一站範圍的調查權限，沒有交出全球開關。
周岚：“先證明一小段能活下來，再談讓更多地方跟。”
埃里克：“現場撤離完成前，不上有載試驗。”
朱利安：“試驗不通過，也要把失敗記錄帶回來。”
旁白：試驗清單同時列出恢復舊模式與保留獨立供能兩條退路。
旁白：你的簽字欄還空著，隊伍在等你說明是否需要補項。
⟦MG|g_toward_you_with_earth_v1_c02_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜聯合值勤室的行動意圖
#### A｜增加獨立觀察員和全程記錄
旁白：許禾指定安全觀察員，試驗留存雙份不聯網記錄。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5aKe5Yqg54us56uL6KeC5a-f5ZGY5ZKM5YWo56iL6K6w5b2V,c02s04_a⟧
#### B｜增加通信中斷時的自動回退
旁白：失聯回退條件寫入授權，現場另留手動中止裝置。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5aKe5Yqg6YCa5L-h5Lit5pat5pe255qE6Ieq5Yqo5Zue6YCA⟧
# ·

⟦IF|c02_fact⟧
⟦/IF⟧



# CHAPTER 3｜去冰原的路不只有一條
⟦GOAL|選擇可執行的運輸路線，控制暴露與載荷風險|選擇可執行的運輸路線，控制暴露與載荷風險⟧
⟦DONE|say|提出路線選擇依據，並說明如何處理失聯或道路惡化|表達本章判斷|旁白：當前問題仍留在桌上，對方等待你的判斷。⟧
⟦DONE|flag|c03_fact|核實本章事實|旁白：已獲得的材料完整保留，尚未表達的決定仍由你作出。⟧

# SCENE｜地表升降平臺
⟦BG|bg_c03s01|%E5%9C%B0%E8%A1%A8%E5%8D%87%E9%99%8D%E5%B9%B3%E8%87%BA⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E7%99%BD%E5%A4%A9⟧
⟦IF|c02s04_a⟧
旁白：許禾指定安全觀察員，試驗留存雙份不聯網記錄。
⟦ELSE⟧
旁白：失聯回退條件寫入授權，現場另留手動中止裝置。
⟦/IF⟧
旁白：升降平臺上升了二十分鐘，地下城的暖光消失在腳下。
旁白：藍色發動機尾焰照亮冰封樓群，地平線像一道裂口。
拉斐尔：“第一次跑這段？”
埃里克：“她的外勤記錄比你想的厚。”
拉斐尔：“我問的是這段。想知道哪邊能看見舊天文臺。”
旁白：他把風景和道路風險分成兩張圖，沒有混在一起。
# CHOICE｜地表升降平臺的行動意圖
#### A｜走已核驗的長路，降低冰面風險
旁白：車隊沿舊公路推進，抵達時間後延，氧量按新時長複核。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~6LWw5bey5qC46aqM55qE6ZW_6Lev77yM6ZmN5L2O5Yaw6Z2i6aOO6Zmp,c03s01_a⟧
#### B｜走工程支路，先由無人探測車驗證
旁白：探測車先行，主車在承重結論返回前停留安全點。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6LWw5bel56iL5pSv6Lev77yM5YWI55Sx5peg5Lq65o6i5rWL6L2m6aqM6K-B⟧
# ·

# SCENE｜冰原檢查點
⟦BG|bg_c03s02|%E5%86%B0%E5%8E%9F%E6%AA%A2%E6%9F%A5%E9%BB%9E⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E7%99%BD%E5%A4%A9⟧
⟦IF|c03s01_a⟧
旁白：車隊沿舊公路推進，抵達時間後延，氧量按新時長複核。
⟦ELSE⟧
旁白：探測車先行，主車在承重結論返回前停留安全點。
⟦/IF⟧
旁白：前方新冰裂橫穿路肩，無人探測車傳回承重不足。
拉斐尔：“近路今天請假了。它沒有通知導航。”
埃里克：“退到硬地，沒人下車踩給我看。”
旁白：繞行會多用一小時，沿線補給點仍有暖艙。
拉斐尔：“我能開過去，和這條路能承受，不是一回事。”
旁白：地圖上，兩個繞行點分別靠近補給站與穩定巖脊。
# CHOICE｜冰原檢查點的行動意圖
#### A｜繞經補給站，先補足熱量與氧量
旁白：車隊取得補給，新增停留壓縮後續非必要作業。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~57uV57uP6KGl57uZ56uZ77yM5YWI6KGl6Laz54Ot6YeP5LiO5rCn6YeP,c03s02_a⟧
#### B｜繞經巖脊，提前協調下一站補給
旁白：車隊沿穩定巖脊行駛，下一站確認預留物資。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~57uV57uP5bKp6ISK77yM5o-Q5YmN5Y2P6LCD5LiL5LiA56uZ6KGl57uZ⟧
# ·

# SCENE｜運輸車駕駛艙
⟦BG|bg_c03s03|%E9%81%8B%E8%BC%B8%E8%BB%8A%E9%A7%95%E9%A7%9B%E8%89%99⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E7%99%BD%E5%A4%A9⟧
⟦IF|c03s02_a⟧
旁白：車隊取得補給，新增停留壓縮後續非必要作業。
⟦ELSE⟧
旁白：車隊沿穩定巖脊行駛，下一站確認預留物資。
⟦/IF⟧
旁白：長途行駛中，自動駕駛只接管穩定路段。
拉斐尔：“你看過人造日出嗎？地下城六點那種。”
旁白：他把備用保溫杯放進固定槽，沒有碰你的手。
拉斐尔：“我以前嫌假。後來覺得，人自己造出來的也算數。”
旁白：廣播催促車隊提速，前方彎道仍在限速區。
拉斐尔：“你想催，我也得把這段按規矩開完。”
⟦SET|c03_fact⟧
⟦MG|g_toward_you_with_earth_v1_c03_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜運輸車駕駛艙的行動意圖
#### A｜支持按安全限速並向後方說明
旁白：運輸延時被公開記錄，接應隊按真實時間調整。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5pSv5oyB5oyJ5a6J5YWo6ZmQ6YCf5bm25ZCR5ZCO5pa56K-05piO,c03s03_a⟧
#### B｜提出交接駕駛與輪休，保持限速
旁白：合格副駕駛在安全點交接，車速保持，疲勞風險下降。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5o-Q5Ye65Lqk5o6l6am-6am25LiO6L2u5LyR77yM5L-d5oyB6ZmQ6YCf⟧
# ·
⟦CG|hl_03|駕駛艙裡的熱水⟧

# SCENE｜舊測站外緣
⟦BG|bg_c03s04|%E8%88%8A%E6%B8%AC%E7%AB%99%E5%A4%96%E7%B7%A3⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E7%99%BD%E5%A4%A9⟧
⟦IF|c03s03_a⟧
旁白：運輸延時被公開記錄，接應隊按真實時間調整。
⟦ELSE⟧
旁白：合格副駕駛在安全點交接，車速保持，疲勞風險下降。
⟦/IF⟧
旁白：抵達時，舊測站只剩一盞應急燈在閃。
旁白：車隊確認繞行後的氧量尚能覆蓋一次受控搜救。
埃里克：“兩人失聯，結構未穩。先聽，再進。”
拉斐尔：“車載絞盤能拉門，拉不了整座樓。”
旁白：艙門內傳來兩次有規律的敲擊。
埃里克：“你判斷裝置能否斷開，我來判斷人怎麼進去。”
⟦MG|g_toward_you_with_earth_v1_c03_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜舊測站外緣的行動意圖
#### A｜先以聲學確認人員位置
旁白：受困者位置得到回應，救援繩路避開了壓傷區域。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5Lul5aOw5a2m56Gu6K6k5Lq65ZGY5L2N572u,c03s04_a⟧
#### B｜先核查殘餘供電，再建立語音聯繫
旁白：殘餘電路隔離後語音恢復，受困者報出所在隔間。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5qC45p-l5q6L5L2Z5L6b55S177yM5YaN5bu656uL6K-t6Z-z6IGU57O7⟧
# ·

⟦IF|c03_fact⟧
⟦/IF⟧



# CHAPTER 4｜先把人帶回來
⟦GOAL|救出值守者，保全足以證明事故鏈的原始記錄|救出值守者，保全足以證明事故鏈的原始記錄⟧
⟦DONE|say|提出不以人員生命交換數據的救援與取證安排|表達本章判斷|旁白：當前問題仍留在桌上，對方等待你的判斷。⟧
⟦DONE|flag|c04_fact|核實本章事實|旁白：已獲得的材料完整保留，尚未表達的決定仍由你作出。⟧

# SCENE｜舊測站氣閘
⟦BG|bg_c04s01|%E8%88%8A%E6%B8%AC%E7%AB%99%E6%B0%A3%E9%96%98⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c03s04_a⟧
旁白：受困者位置得到回應，救援繩路避開了壓傷區域。
⟦ELSE⟧
旁白：殘餘電路隔離後語音恢復，受困者報出所在隔間。
⟦/IF⟧
旁白：門內的值守者還能說話，另一人被壓住腿部。
许禾：“先穩結構，再搬。熱休克和擠壓傷都不能賭。”
埃里克：“我進內艙。你留在能看見撤離標記的位置。”
旁白：外部檢修端口可隔離電路，不要求你鑽入承重夾層。
埃里克：“這是崗位分工。不是說你不能進去。”
旁白：他把內艙攝像畫面同步到你面前。
# CHOICE｜舊測站氣閘的行動意圖
#### A｜在外側隔離電路並指導解鎖
旁白：危險支路被隔離，內艙救援人員獲得安全接近窗口。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5Zyo5aSW5L6n6ZqU56a755S16Lev5bm25oyH5a-86Kej6ZSB,c04s01_a⟧
#### B｜先確認承重與殘電聯動，再許可解鎖
旁白：承重支架增設完成後斷電，門框沒有發生二次位移。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI56Gu6K6k5om_6YeN5LiO5q6L55S16IGU5Yqo77yM5YaN6K645Y-v6Kej6ZSB⟧
# ·

# SCENE｜測站記錄間
⟦BG|bg_c04s02|%E6%B8%AC%E7%AB%99%E8%A8%98%E9%8C%84%E9%96%93⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c04s01_a⟧
旁白：危險支路被隔離，內艙救援人員獲得安全接近窗口。
⟦ELSE⟧
旁白：承重支架增設完成後斷電，門框沒有發生二次位移。
⟦/IF⟧
旁白：救援組穩定了兩名受困者，記錄間獲准短時進入。
韩启明：“主盤壞了，原始脈衝在牆裡的舊盒子。”
朱利安：“只拿能複核的部分。沒有完整來源的不要補寫。”
旁白：檢修盒被凍住，長時間加熱會侵佔撤離餘量。
朱利安：“不是拿不到它，世界就不值得救。”
旁白：外接端口能複製部分數據，拆下整盒則需先做機械解凍。
# CHOICE｜測站記錄間的行動意圖
#### A｜複製可讀片段，留下封存標記
旁白：原始片段和校驗值帶離現場，未取部分標為缺失。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5aSN5Yi25Y-v6K-754mH5q6177yM55WZ5LiL5bCB5a2Y5qCH6K6w,c04s02_a⟧
#### B｜請求小範圍機械解凍，超時即放棄
旁白：解凍在安全窗內完成，整盒帶離，超時線保留有效。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6K-35rGC5bCP6IyD5Zu05py65qKw6Kej5Ya777yM6LaF5pe25Y2z5pS-5byD⟧
# ·

# SCENE｜測站撤離坡道
⟦BG|bg_c04s03|%E6%B8%AC%E7%AB%99%E6%92%A4%E9%9B%A2%E5%9D%A1%E9%81%93⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c04s02_a⟧
旁白：原始片段和校驗值帶離現場，未取部分標為缺失。
⟦ELSE⟧
旁白：解凍在安全窗內完成，整盒帶離，超時線保留有效。
⟦/IF⟧
旁白：第一副擔架離開門口時，坡道上方落下一片薄冰。
埃里克：“全體停。不是快一點就更安全。”
拉斐尔：“絞盤鎖住了，備份制動也在。”
许禾：“傷員狀態允許等三分鐘，不允許顛下去。”
旁白：備用路線較平，但需要重鋪一段繩路。
旁白：醫療、路況和載荷記錄同時送到你的終端。
⟦SET|c04_fact⟧
⟦MG|g_toward_you_with_earth_v1_c04_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜測站撤離坡道的行動意圖
#### A｜改用平緩備用路線
旁白：繩路重鋪，傷員轉運延後但震動負荷降低。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5pS555So5bmz57yT5aSH55So6Lev57q_,c04s03_a⟧
#### B｜先加固當前坡道，再重新評估
旁白：坡道增設防墜保護，確認結構穩定後分批轉運。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5Yqg5Zu65b2T5YmN5Z2h6YGT77yM5YaN6YeN5paw6K-E5Lyw⟧
# ·
⟦CG|hl_01|冰原救援繩⟧

# SCENE｜移動醫療艙
⟦BG|bg_c04s04|%E7%A7%BB%E5%8B%95%E9%86%AB%E7%99%82%E8%89%99⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c04s03_a⟧
旁白：繩路重鋪，傷員轉運延後但震動負荷降低。
⟦ELSE⟧
旁白：坡道增設防墜保護，確認結構穩定後分批轉運。
⟦/IF⟧
旁白：兩名值守者都回到暖艙，現場記錄顯示無人滯留。
许禾：“數據可以慢慢看。現在先看你們的手指。”
旁白：埃裡克的手背有擦傷，已清創固定，沒有突然消失。
朱利安：“原始脈衝比系統日誌晚了一拍。不是儀表噪聲。”
埃里克：“你的方法救到了人，也留下了能用的證據。”
旁白：他在你旁邊坐下，隔著一個足夠你自由起身的空位。
⟦MG|g_toward_you_with_earth_v1_c04_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜移動醫療艙的行動意圖
#### A｜先接受醫療檢查，再安排共同複核
旁白：隊員依次接受檢查，數據由未超時人員接手保管。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5o6l5Y-X5Yy755aX5qOA5p-l77yM5YaN5a6J5o6S5YWx5ZCM5aSN5qC4,c04s04_a⟧
#### B｜先指定輪值複核者，自己隨後檢查
旁白：複核輪值明確，任何一人都不必靠拒絕檢查維持進度。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5oyH5a6a6L2u5YC85aSN5qC46ICF77yM6Ieq5bex6ZqP5ZCO5qOA5p-l⟧
# ·

⟦IF|c04_fact⟧
⟦/IF⟧



# CHAPTER 5｜誰該為整齊的錯誤簽字
⟦GOAL|證明共源失真，確定證據披露與證人保護方式|證明共源失真，確定證據披露與證人保護方式⟧
⟦DONE|say|說清證據支持什麼、不支持什麼，以及應向誰提交|表達本章判斷|旁白：當前問題仍留在桌上，對方等待你的判斷。⟧
⟦DONE|flag|c05_fact|核實本章事實|旁白：已獲得的材料完整保留，尚未表達的決定仍由你作出。⟧

# SCENE｜臨時分析間
⟦BG|bg_c05s01|%E8%87%A8%E6%99%82%E5%88%86%E6%9E%90%E9%96%93⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c04s04_a⟧
旁白：隊員依次接受檢查，數據由未超時人員接手保管。
⟦ELSE⟧
旁白：複核輪值明確，任何一人都不必靠拒絕檢查維持進度。
⟦/IF⟧
旁白：機械時鐘、車載振動與測站脈衝第一次放到同一張桌上。
朱利安：“它們不夠漂亮，但都指向真實時延。”
韩启明：“備用線三個月前改過。我當時只核了接通。”
旁白：維護表證明兩套測點共享參考，不能證明有人故意破壞。
朱利安：“先寫清能證明的。猜測單獨放。”
旁白：你舊報告的延期批註也在材料中，沒有被悄悄刪掉。
# CHOICE｜臨時分析間的行動意圖
#### A｜先做因果隔離，區分相關與觸發
旁白：局部回放顯示共源改接會放大時延，事故鏈得到實驗支持。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5YGa5Zug5p6c6ZqU56a777yM5Yy65YiG55u45YWz5LiO6Kem5Y-R,c05s01_a⟧
#### B｜先核對維護前後樣本，再驗證因果
旁白：維護前後差異明確，隔離試驗隨後重複同類放大結果。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5qC45a-557u05oqk5YmN5ZCO5qC35pys77yM5YaN6aqM6K-B5Zug5p6c⟧
# ·

# SCENE｜地下城轉運站
⟦BG|bg_c05s02|%E5%9C%B0%E4%B8%8B%E5%9F%8E%E8%BD%89%E9%81%8B%E7%AB%99⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c05s01_a⟧
旁白：局部回放顯示共源改接會放大時延，事故鏈得到實驗支持。
⟦ELSE⟧
旁白：維護前後差異明確，隔離試驗隨後重複同類放大結果。
⟦/IF⟧
旁白：傷員被送往地下城醫院，採訪請求已經抵達。
许禾：“他剛脫險。證詞不是誰都能來要的。”
拉斐尔：“我能擋鏡頭，不能替他說願不願意。”
旁白：公開原始數據有助於各地複核，也可能暴露值守者身份。
许禾：“技術問題和人的住址，沒必要一起發出去。”
旁白：監督部門提供脫敏公開與受保護聽證兩種程序。
# CHOICE｜地下城轉運站的行動意圖
#### A｜優先脫敏公開技術證據
旁白：技術包準備公開，傷員身份和醫療訊息被剔除。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5LyY5YWI6ISx5pWP5YWs5byA5oqA5pyv6K-B5o2u,c05s02_a⟧
#### B｜優先受保護聽證，再分階段公開
旁白：證據先送獨立監督，證人獲得保護後再安排公開。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5LyY5YWI5Y-X5L-d5oqk5ZCs6K-B77yM5YaN5YiG6Zi25q615YWs5byA⟧
# ·

# SCENE｜控制區證據室
⟦BG|bg_c05s03|%E6%8E%A7%E5%88%B6%E5%8D%80%E8%AD%89%E6%93%9A%E5%AE%A4⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c05s02_a⟧
旁白：技術包準備公開，傷員身份和醫療訊息被剔除。
⟦ELSE⟧
旁白：證據先送獨立監督，證人獲得保護後再安排公開。
⟦/IF⟧
旁白：周嵐要求把數據、推斷、缺失項分開裝訂。
周岚：“你可以指責制度失誤，但別讓情緒替代證據。”
朱利安：“我支持延期的記錄，也應隨附。”
旁白：責任鏈有多個簽字，既不能全推給老工程師，也不能假裝無人負責。
周岚：“原件進監督程序。公開尺度由你提出理由。”
旁白：桌面兩份封面分別寫著具名技術說明與受保護審計。
⟦SET|c05_fact⟧
⟦MG|g_toward_you_with_earth_v1_c05_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜控制區證據室的行動意圖
#### A｜具名公開技術結論，保護個人訊息
旁白：技術結論具名發佈，原始證據同步送獨立監督。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YW35ZCN5YWs5byA5oqA5pyv57uT6K6677yM5L-d5oqk5Liq5Lq65L-h5oGv,c05s03_a⟧
⟦SET|evidence_public⟧
#### B｜先完成受保護審計，再定期公佈進度
旁白：獨立審計先行，公開進度設定期限，原件不對監督隱藏。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5a6M5oiQ5Y-X5L-d5oqk5a6h6K6h77yM5YaN5a6a5pyf5YWs5biD6L-b5bqm⟧
# ·

# SCENE｜控制區玻璃走廊
⟦BG|bg_c05s04|%E6%8E%A7%E5%88%B6%E5%8D%80%E7%8E%BB%E7%92%83%E8%B5%B0%E5%BB%8A⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c05s03_a⟧
旁白：技術結論具名發佈，原始證據同步送獨立監督。
⟦ELSE⟧
旁白：獨立審計先行，公開進度設定期限，原件不對監督隱藏。
⟦/IF⟧
旁白：提交完成，控制大廳還在爭論該信誰。
朱利安：“你不必因為我願意認錯，就提前原諒我。”
埃里克：“下一班有人接。你可以先睡兩個小時。”
旁白：玻璃外的人造夜色裡，地下城照常響起下班鈴。
朱利安：“我會把複核做完。你的休息不是我的獎勵。”
旁白：兩人都留在原地，等待你安排交接與自己的時間。
⟦MG|g_toward_you_with_earth_v1_c05_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜控制區玻璃走廊的行動意圖
#### A｜明確輪休順序，保留獨處時間
旁白：交接表分配到各人，非緊急聯絡暫緩到休息結束。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5piO56Gu6L2u5LyR6aG65bqP77yM5L-d55WZ54us5aSE5pe26Ze0,c05s04_a⟧
#### B｜選擇與隊友短暫復盤後輪休
旁白：復盤設定時限，未結問題列單，隨後按表輪休。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6YCJ5oup5LiO6Zif5Y-L55-t5pqC5aSN55uY5ZCO6L2u5LyR⟧
# ·

⟦IF|c05_fact⟧
⟦/IF⟧



# CHAPTER 6｜權限不是信任的情書
⟦GOAL|爭取有限試驗權限，並先安排受影響區域的安全措施|爭取有限試驗權限，並先安排受影響區域的安全措施⟧
⟦DONE|say|說明試驗範圍、風險、回退條件與撤離安排|表達本章判斷|旁白：當前問題仍留在桌上，對方等待你的判斷。⟧
⟦DONE|flag|c06_fact|核實本章事實|旁白：已獲得的材料完整保留，尚未表達的決定仍由你作出。⟧

# SCENE｜區域聽證室
⟦BG|bg_c06s01|%E5%8D%80%E5%9F%9F%E8%81%BD%E8%AD%89%E5%AE%A4⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E6%B7%B1%E5%A4%9C⟧
⟦IF|c05s04_a⟧
旁白：交接表分配到各人，非緊急聯絡暫緩到休息結束。
⟦ELSE⟧
旁白：復盤設定時限，未結問題列單，隨後按表輪休。
⟦/IF⟧
⟦IF|evidence_public⟧
旁白：具名結論引來公開質詢，聽證先核驗脫敏與證據來源。
⟦ELSE⟧
旁白：受保護審計先核實原件，聽證需向各區補足尚未公開的過程。
⟦/IF⟧
旁白：數小時後，獨立監督確認收齊證據，各地代表接入聽證。
周岚：“今天決定能不能試，不決定誰是救世主。”
朱利安：“模型中的兩套參考實際共源，我的審核有責任。”
旁白：局部孤島試驗可驗證方案，卻會影響鄰區短時供能。
周岚：“你能讓受影響的人提前知道代價嗎？”
旁白：供能圖和地下城醫療轉運圖被同時投上螢幕。
# CHOICE｜區域聽證室的行動意圖
#### A｜先說明受影響人群與保障，再講模型
旁白：醫療與通行保障先納入審批，模型按實際約束重新計算。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI6K-05piO5Y-X5b2x5ZON5Lq6576k5LiO5L-d6Zqc77yM5YaN6K6y5qih5Z6L,c06s01_a⟧
#### B｜先界定試驗邊界，再逐項匹配保障
旁白：試驗邊界收窄，受影響崗位逐一確認備用供能與轉運。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI55WM5a6a6K-V6aqM6L6555WM77yM5YaN6YCQ6aG55Yy56YWN5L-d6Zqc⟧
# ·

# SCENE｜分流口值班室
⟦BG|bg_c06s02|%E5%88%86%E6%B5%81%E5%8F%A3%E5%80%BC%E7%8F%AD%E5%AE%A4⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E6%B7%B1%E5%A4%9C⟧
⟦IF|c06s01_a⟧
旁白：醫療與通行保障先納入審批，模型按實際約束重新計算。
⟦ELSE⟧
旁白：試驗邊界收窄，受影響崗位逐一確認備用供能與轉運。
⟦/IF⟧
旁白：醫院確認備用供能足夠，舊分流口卻仍有檢修人員。
许禾：“不是名單上少了幾個人，就算他們不存在。”
埃里克：“我能先撤人。也能先隔離外圈，給他們留穩定通道。”
旁白：兩種順序都需在人員離開危險區後才允許有載試驗。
埃里克：“選順序，不選誰值得活。”
旁白：警戒組和接應車輛正等調度。
# CHOICE｜分流口值班室的行動意圖
#### A｜先撤離檢修人員，再隔離外圈
旁白：檢修人員先走備用通道，警戒組隨後封閉外圈。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5pKk56a75qOA5L-u5Lq65ZGY77yM5YaN6ZqU56a75aSW5ZyI,c06s02_a⟧
⟦SET|evac_first⟧
#### B｜先隔離外圈危險支路，再分批撤人
旁白：危險支路先在空載下隔離，接應車沿保留通道分批轉運。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI6ZqU56a75aSW5ZyI5Y2x6Zmp5pSv6Lev77yM5YaN5YiG5om55pKk5Lq6⟧
# ·

# SCENE｜試驗權限核驗臺
⟦BG|bg_c06s03|%E8%A9%A6%E9%A9%97%E6%AC%8A%E9%99%90%E6%A0%B8%E9%A9%97%E8%87%BA⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E6%B7%B1%E5%A4%9C⟧
⟦IF|c06s02_a⟧
旁白：檢修人員先走備用通道，警戒組隨後封閉外圈。
⟦ELSE⟧
旁白：危險支路先在空載下隔離，接應車沿保留通道分批轉運。
⟦/IF⟧
旁白：韓啟明找到一份未隨電子圖更新的接線說明。
韩启明：“我該早點拿出來。怕查到我，不是理由。”
周岚：“資料收下，責任照查。”
旁白：舊圖說明一隻手動隔離開關仍跨接備用線。
周岚：“它沒核實之前，批准也不能變成開工。”
旁白：現場攝像端口與低壓探測端口都可確認開關位置。
⟦SET|c06_fact⟧
⟦MG|g_toward_you_with_earth_v1_c06_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜試驗權限核驗臺的行動意圖
#### A｜要求現場影像與裝置編號雙核對
旁白：開關銘牌和線路位置對上舊圖，核驗記錄由兩人簽署。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~6KaB5rGC546w5Zy65b2x5YOP5LiO6K6-5aSH57yW5Y-35Y-M5qC45a-5,c06s03_a⟧
#### B｜要求低壓探測並交叉核對舊圖
旁白：低壓回路證明跨接存在，現場隨後核對裝置編號。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6KaB5rGC5L2O5Y6L5o6i5rWL5bm25Lqk5Y-J5qC45a-55pen5Zu-⟧
# ·

# SCENE｜控制井入口
⟦BG|bg_c06s04|%E6%8E%A7%E5%88%B6%E4%BA%95%E5%85%A5%E5%8F%A3⟧
⟦TIME|%E7%AC%AC%E4%B8%80%E6%97%A5%E6%B7%B1%E5%A4%9C⟧
⟦IF|c06s03_a⟧
旁白：開關銘牌和線路位置對上舊圖，核驗記錄由兩人簽署。
⟦ELSE⟧
旁白：低壓回路證明跨接存在，現場隨後核對裝置編號。
⟦/IF⟧
旁白：試驗權限只在撤離確認、開關核驗和雙人到崗後生效。
拉斐尔：“我送裝置，不送人去賭運氣。”
朱利安：“預計收益寫好了。最壞情況也沒藏在附件。”
旁白：埃裡克看向入口，又看了一眼你的外勤鑰匙。
埃里克：“我擔心你進去後通信掉線。”
旁白：旁路通信與外部操控位都可用，但需要確定你的崗位。
⟦MG|g_toward_you_with_earth_v1_c06_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜控制井入口的行動意圖
#### A｜選擇外部技術位，要求保持現場視野
旁白：外部技術位接入雙路畫面，現場由合格人員執行。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~6YCJ5oup5aSW6YOo5oqA5pyv5L2N77yM6KaB5rGC5L-d5oyB546w5Zy66KeG6YeO,c06s04_a⟧
#### B｜選擇受控現場技術位，按雙人制度進入
旁白：現場技術位列入雙人編組，通信與回退責任同步確認。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6YCJ5oup5Y-X5o6n546w5Zy65oqA5pyv5L2N77yM5oyJ5Y-M5Lq65Yi25bqm6L-b5YWl⟧
# ·

⟦IF|c06_fact⟧
⟦/IF⟧



# CHAPTER 7｜把鑰匙還給我
⟦GOAL|完成局部試驗，並把關心與控制分開|完成局部試驗，並把關心與控制分開⟧
⟦DONE|say|指出安全顧慮與越權行為的區別，提出可共同執行的規則|表達本章判斷|旁白：當前問題仍留在桌上，對方等待你的判斷。⟧
⟦DONE|flag|c07_fact|核實本章事實|旁白：已獲得的材料完整保留，尚未表達的決定仍由你作出。⟧

# SCENE｜控制井暖艙
⟦BG|bg_c07s01|%E6%8E%A7%E5%88%B6%E4%BA%95%E6%9A%96%E8%89%99⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E5%87%8C%E6%99%A8⟧
⟦IF|c06s04_a⟧
旁白：外部技術位接入雙路畫面，現場由合格人員執行。
⟦ELSE⟧
旁白：現場技術位列入雙人編組，通信與回退責任同步確認。
⟦/IF⟧
旁白：集合時，你發現外勤鑰匙不在自己的裝備袋。
埃里克：“我先收起來了。想等旁路通信穩定。”
旁白：他說完便停住，手裡的鑰匙沒有繼續藏。
埃里克：“這是你的權限。我沒有資格替你撤銷。”
旁白：安全中止機制本來就有，不需要扣留個人鑰匙。
埃里克：“我先還你，再聽你是否願意繼續跟我搭檔。”
# CHOICE｜控制井暖艙的行動意圖
#### A｜要求歸還鑰匙並記錄這次越權
旁白：鑰匙歸還，越權事件進入復盤，埃裡克停止替你安排崗位。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~6KaB5rGC5b2S6L-Y6ZKl5YyZ5bm26K6w5b2V6L-Z5qyh6LaK5p2D,c07s01_a⟧
#### B｜歸還後重新制定平等安全規則
旁白：鑰匙歸還，雙人制度擴展到所有崗位，包括埃裡克本人。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5b2S6L-Y5ZCO6YeN5paw5Yi25a6a5bmz562J5a6J5YWo6KeE5YiZ⟧
# ·
⟦CG|hl_04|歸還外勤鑰匙⟧

# SCENE｜控制井保護負載臺
⟦BG|bg_c07s02|%E6%8E%A7%E5%88%B6%E4%BA%95%E4%BF%9D%E8%AD%B7%E8%B2%A0%E8%BC%89%E8%87%BA⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E5%87%8C%E6%99%A8⟧
⟦IF|c07s01_a⟧
旁白：鑰匙歸還，越權事件進入復盤，埃裡克停止替你安排崗位。
⟦ELSE⟧
旁白：鑰匙歸還，雙人制度擴展到所有崗位，包括埃裡克本人。
⟦/IF⟧
⟦IF|evac_first⟧
旁白：先撤出的檢修組已到暖區，空置通道仍待二次確認。
⟦ELSE⟧
旁白：外圈支路已隔離，分批轉運結束後通道完成二次確認。
⟦/IF⟧
旁白：所有檢修人員完成撤離，保護負載臺進入空載窗口。
埃里克：“我在安全線內。你的技術位按你剛確認的安排。”
朱利安：“先斷共源，不加實際推力。看誤差是否重新出現。”
旁白：首輪結果沒有完全分離，殘餘迴路仍在傳遞同一參考。
埃里克：“按預案中止。沒有人需要用勇氣證明第一次就對。”
旁白：回退裝置可先保留記錄，再恢復原負載。
# CHOICE｜控制井保護負載臺的行動意圖
#### A｜立即回退，保存殘餘迴路記錄
旁白：試驗安全回退，殘餘迴路被鎖定為下一輪排查對象。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~56uL5Y2z5Zue6YCA77yM5L-d5a2Y5q6L5L2Z5Zue6Lev6K6w5b2V,c07s02_a⟧
#### B｜在空載權限內先定位殘餘支路再回退
旁白：低壓定位找到跨接支路，未載入推力，隨後執行回退。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5Zyo56m66L295p2D6ZmQ5YaF5YWI5a6a5L2N5q6L5L2Z5pSv6Lev5YaN5Zue6YCA⟧
# ·

# SCENE｜旁路接線間
⟦BG|bg_c07s03|%E6%97%81%E8%B7%AF%E6%8E%A5%E7%B7%9A%E9%96%93⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E5%87%8C%E6%99%A8⟧
⟦IF|c07s02_a⟧
旁白：試驗安全回退，殘餘迴路被鎖定為下一輪排查對象。
⟦ELSE⟧
旁白：低壓定位找到跨接支路，未載入推力，隨後執行回退。
⟦/IF⟧
旁白：殘餘跨接位於舊圖最邊緣的一條輔助迴路。
韩启明：“線沒消失，是我們忘了它也會傳信號。”
朱利安：“補正記錄，重新走一次核驗。別為了趕進度偷這步。”
旁白：斷開跨接後，獨立測點出現有差別但合理的真實波形。
韩启明：“不那麼整齊，反倒活了。”
旁白：局部孤島在批准範圍內穩定，仍不能直接推廣全球。
⟦SET|c07_fact⟧
⟦MG|g_toward_you_with_earth_v1_c07_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜旁路接線間的行動意圖
#### A｜重複試驗，檢驗可重複性
旁白：第二次孤島試驗保持穩定，結果與誤差帶共同留存。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~6YeN5aSN6K-V6aqM77yM5qOA6aqM5Y-v6YeN5aSN5oCn,c07s03_a⟧
#### B｜先交換觀察者盲核，再重複試驗
旁白：觀察者盲核未發現抄錄偏差，重複試驗隨後通過。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5Lqk5o2i6KeC5a-f6ICF55uy5qC477yM5YaN6YeN5aSN6K-V6aqM⟧
# ·

# SCENE｜控制井出口
⟦BG|bg_c07s04|%E6%8E%A7%E5%88%B6%E4%BA%95%E5%87%BA%E5%8F%A3⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E5%87%8C%E6%99%A8⟧
⟦IF|c07s03_a⟧
旁白：第二次孤島試驗保持穩定，結果與誤差帶共同留存。
⟦ELSE⟧
旁白：觀察者盲核未發現抄錄偏差，重複試驗隨後通過。
⟦/IF⟧
旁白：埃裡克把自己的作業牌掛到雙人欄，公開修訂了隊內規程。
埃里克：“我害怕失去人。但不能讓你為我的害怕交出決定。”
旁白：復盤表由周嵐監督，今後的越權可以獨立申訴。
埃里克：“你可以不原諒。我會照規矩繼續做事。”
旁白：他留著你能獨自離開的通道，沒有伸手攔住。
埃里克：“現在，需要我陪你走回去嗎？”
⟦MG|g_toward_you_with_earth_v1_c07_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜控制井出口的行動意圖
#### A｜接受陪同，仍保留對越界的態度
旁白：兩人按同一條公共通道返回，陪同行為不被記成原諒或戀愛。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5o6l5Y-X6Zmq5ZCM77yM5LuN5L-d55WZ5a-56LaK55WM55qE5oCB5bqm,c07s04_a⟧
#### B｜選擇獨自返回，讓他按交接表工作
旁白：埃裡克回到交接崗位，隊內規則不因你拒絕陪同而撤回。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6YCJ5oup54us6Ieq6L-U5Zue77yM6K6p5LuW5oyJ5Lqk5o6l6KGo5bel5L2c⟧
# ·

⟦IF|c07_fact⟧
⟦/IF⟧



# CHAPTER 8｜不是每一個答案都值得愛
⟦GOAL|用多種獨立記錄確認傳播鏈，並處理朱利安的責任|用多種獨立記錄確認傳播鏈，並處理朱利安的責任⟧
⟦DONE|say|指出模型遺漏的條件，明確責任與繼續合作的邊界|表達本章判斷|旁白：當前問題仍留在桌上，對方等待你的判斷。⟧
⟦DONE|flag|c08_fact|核實本章事實|旁白：已獲得的材料完整保留，尚未表達的決定仍由你作出。⟧

# SCENE｜區域複核大廳
⟦BG|bg_c08s01|%E5%8D%80%E5%9F%9F%E8%A4%87%E6%A0%B8%E5%A4%A7%E5%BB%B3⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c07s04_a⟧
旁白：兩人按同一條公共通道返回，陪同行為不被記成原諒或戀愛。
⟦ELSE⟧
旁白：埃裡克回到交接崗位，隊內規則不因你拒絕陪同而撤回。
⟦/IF⟧
旁白：軌道觀測窗口開始，米拉傳來地球姿態的獨立測量。
米拉：“有盲區，有時延。我不會把空白塗成確定。”
朱利安：“把空白留下。我們用地面基準交叉核對。”
旁白：獨立測量與局部試驗一致，公共參考源正在掩蓋真實受力偏差。
米拉：“結論夠啟動跨區複核，還不夠許諾零風險。”
旁白：主屏第一次畫出誤差帶，而不是一根完美細線。
# CHOICE｜區域複核大廳的行動意圖
#### A｜向跨區團隊提交完整誤差帶
旁白：跨區團隊獲得原始觀測與不確定範圍，開始各自驗證。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5ZCR6Leo5Yy65Zui6Zif5o-Q5Lqk5a6M5pW06K-v5beu5bim,c08s01_a⟧
#### B｜先組織獨立反方複核，再提交
旁白：反方複核確認關鍵假設可檢驗，完整資料隨後跨區共享。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI57uE57uH54us56uL5Y-N5pa55aSN5qC477yM5YaN5o-Q5Lqk⟧
# ·

# SCENE｜安靜復盤室
⟦BG|bg_c08s02|%E5%AE%89%E9%9D%9C%E5%BE%A9%E7%9B%A4%E5%AE%A4⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c08s01_a⟧
旁白：跨區團隊獲得原始觀測與不確定範圍，開始各自驗證。
⟦ELSE⟧
旁白：反方複核確認關鍵假設可檢驗，完整資料隨後跨區共享。
⟦/IF⟧
旁白：朱利安把舊審核頁轉向你，簽名沒有遮住。
朱利安：“我當時相信漂亮的結果，也相信自己的經驗。”
旁白：延期流程由多人參與，但他明確簽過支持意見。
朱利安：“我沒看見風險，是我的問題。不是你沒說得夠好。”
旁白：他已提交補充陳述，接受獨立調查和必要的崗位限制。
朱利安：“繼續合作也好，要求別人複核我也好，都合理。”
# CHOICE｜安靜復盤室的行動意圖
#### A｜保留合作，但增加獨立複核
旁白：朱利安的關鍵計算改為獨立雙核，個人關係不改變監督。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5L-d55WZ5ZCI5L2c77yM5L2G5aKe5Yqg54us56uL5aSN5qC4,c08s02_a⟧
#### B｜暫緩私人交流，只保留工作溝通
旁白：溝通轉入正式工作渠道，責任調查與技術複核繼續。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5pqC57yT56eB5Lq65Lqk5rWB77yM5Y-q5L-d55WZ5bel5L2c5rKf6YCa⟧
# ·
⟦CG|hl_02|獨立的雙人複核⟧

# SCENE｜控制區休息走廊
⟦BG|bg_c08s03|%E6%8E%A7%E5%88%B6%E5%8D%80%E4%BC%91%E6%81%AF%E8%B5%B0%E5%BB%8A⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c08s02_a⟧
旁白：朱利安的關鍵計算改為獨立雙核，個人關係不改變監督。
⟦ELSE⟧
旁白：溝通轉入正式工作渠道，責任調查與技術複核繼續。
⟦/IF⟧
旁白：許禾把三份冷掉的餐食換成熱的。
许禾：“你們不是發動機，不能拿故障率計算多久不睡。”
拉斐尔：“我申請先吃。科研結論可以等我嚼完。”
旁白：一張空椅子留在你旁邊，沒有人擅自佔下。
拉斐尔：“想聊就聊。不想聊，我負責把走廊留安靜。”
旁白：接下來兩小時由其他值班工程組接手監測。
⟦SET|c08_fact⟧
⟦MG|g_toward_you_with_earth_v1_c08_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜控制區休息走廊的行動意圖
#### A｜吃飯並休息，非緊急問題交接班處理
旁白：值班組確認接手，私人終端進入僅緊急呼叫模式。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5ZCD6aWt5bm25LyR5oGv77yM6Z2e57Sn5oCl6Zeu6aKY5Lqk5o6l54-t5aSE55CG,c08s03_a⟧
#### B｜先與許禾核對疲勞狀況，再安排休息
旁白：疲勞評估完成，輪休按個人狀況調整，不以性別區分。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5LiO6K6456a-5qC45a-555ay5Yqz54q25Ya177yM5YaN5a6J5o6S5LyR5oGv⟧
# ·

# SCENE｜聯席技術會
⟦BG|bg_c08s04|%E8%81%AF%E5%B8%AD%E6%8A%80%E8%A1%93%E6%9C%83⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c08s03_a⟧
旁白：值班組確認接手，私人終端進入僅緊急呼叫模式。
⟦ELSE⟧
旁白：疲勞評估完成，輪休按個人狀況調整，不以性別區分。
⟦/IF⟧
旁白：多個控制區復現了相同傳播機制，也有人未受影響。
周岚：“不能因為找到一個答案，就把世界都裝進它。”
朱利安：“受影響區先隔離傳播，正常區保留協同。”
米拉：“下一次軌道窗口前，地面必須留獨立基準。”
旁白：完整事故鏈得到跨區複核，局部成功仍需要分區驗證。
旁白：會議等待你提出推廣順序與回退底線。
⟦MG|g_toward_you_with_earth_v1_c08_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜聯席技術會的行動意圖
#### A｜按受影響程度分區推進，逐區確認
旁白：推廣列表分級，每區通過本地驗證才進入下一階段。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5oyJ5Y-X5b2x5ZON56iL5bqm5YiG5Yy65o6o6L-b77yM6YCQ5Yy656Gu6K6k,c08s04_a⟧
#### B｜先選代表區驗證，再擴大到同類區域
旁白：不同負載代表區先行驗證，推廣以相同約束條件為邊界。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI6YCJ5Luj6KGo5Yy66aqM6K-B77yM5YaN5omp5aSn5Yiw5ZCM57G75Yy65Z-f⟧
# ·

⟦IF|c08_fact⟧
⟦/IF⟧



# CHAPTER 9｜誰的家在地圖下面
⟦GOAL|使地下城撤離和供能切換真正可執行|使地下城撤離和供能切換真正可執行⟧
⟦DONE|say|提出兼顧不同人群的撤離標準，並處理至少一個資源衝突|表達本章判斷|旁白：當前問題仍留在桌上，對方等待你的判斷。⟧
⟦DONE|flag|c09_fact|核實本章事實|旁白：已獲得的材料完整保留，尚未表達的決定仍由你作出。⟧

# SCENE｜地下城居住環
⟦BG|bg_c09s01|%E5%9C%B0%E4%B8%8B%E5%9F%8E%E5%B1%85%E4%BD%8F%E7%92%B0⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c08s04_a⟧
旁白：推廣列表分級，每區通過本地驗證才進入下一階段。
⟦ELSE⟧
旁白：不同負載代表區先行驗證，推廣以相同約束條件為邊界。
⟦/IF⟧
旁白：短暫輪休後，隊伍回到受影響的地下城居住環。
旁白：公告上的一個方格，實際住著上千戶人。
许禾：“柺杖、輪椅、透析裝置，都不會自己走樓梯。”
拉斐尔：“車能運裝置。人得有暖和的地方接著。”
旁白：備用安置區有床位，直達坡道卻被臨時倉儲佔用。
旁白：管理方等你說明清障、運輸與供能的優先次序。
# CHOICE｜地下城居住環的行動意圖
#### A｜先清障保無障礙通道，再分批轉移裝置
旁白：倉儲調出替代位置，無障礙通道先恢復，裝置分批轉移。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5riF6Zqc5L-d5peg6Zqc56KN6YCa6YGT77yM5YaN5YiG5om56L2s56e76K6-5aSH,c09s01_a⟧
#### B｜先建立臨時供能點，再集中清障
旁白：醫療裝置獲得臨時供能，清障隊隨後恢復無障礙通道。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5bu656uL5Li05pe25L6b6IO954K577yM5YaN6ZuG5Lit5riF6Zqc⟧
# ·

# SCENE｜醫療轉運登記臺
⟦BG|bg_c09s02|%E9%86%AB%E7%99%82%E8%BD%89%E9%81%8B%E7%99%BB%E8%A8%98%E8%87%BA⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c09s01_a⟧
旁白：倉儲調出替代位置，無障礙通道先恢復，裝置分批轉移。
⟦ELSE⟧
旁白：醫療裝置獲得臨時供能，清障隊隨後恢復無障礙通道。
⟦/IF⟧
旁白：一位居民拒絕和依賴裝置的母親分開。
许禾：“需要解釋，不需要把人寫成不配合。”
埃里克：“救援席位按醫療需要排，不按誰聲音大。”
旁白：同一車次能安排一名必要陪護，但要調整行李載荷。
许禾：“家屬意見要問，醫學風險也不能由他們替醫生承擔。”
旁白：登記臺留下醫療簽字、知情說明與載荷核驗三個欄位。
# CHOICE｜醫療轉運登記臺的行動意圖
#### A｜安排必要陪護，減少非必要行李
旁白：陪護獲得相鄰車次或同車確認，載荷以必要裝置為優先。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5a6J5o6S5b-F6KaB6Zmq5oqk77yM5YeP5bCR6Z2e5b-F6KaB6KGM5p2O,c09s02_a⟧
#### B｜先由醫療人員解釋，再由家庭選擇可行安排
旁白：家庭理解兩種安全轉運方式，自主決定陪護安排並登記。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI55Sx5Yy755aX5Lq65ZGY6Kej6YeK77yM5YaN55Sx5a625bqt6YCJ5oup5Y-v6KGM5a6J5o6S⟧
# ·

# SCENE｜人造黎明步道
⟦BG|bg_c09s03|%E4%BA%BA%E9%80%A0%E9%BB%8E%E6%98%8E%E6%AD%A5%E9%81%93⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c09s02_a⟧
旁白：陪護獲得相鄰車次或同車確認，載荷以必要裝置為優先。
⟦ELSE⟧
旁白：家庭理解兩種安全轉運方式，自主決定陪護安排並登記。
⟦/IF⟧
旁白：交接確認後，拉斐爾帶路經過換班步道。
旁白：穹頂的暖金燈帶逐段亮起，清潔車慢慢駛過。
拉斐尔：“到了。地下六點的太陽。”
旁白：他沒有把公共照明說成只為你準備的奇蹟。
拉斐尔：“以後沒任務的時候，我想正式約你來一次。”
旁白：他頓了頓，又把手從你可以經過的位置收回。
⟦SET|c09_fact⟧
⟦MG|g_toward_you_with_earth_v1_c09_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜人造黎明步道的行動意圖
#### A｜表達願意瞭解，但不做立即承諾
旁白：這次同行保持輕鬆，未來邀約仍需另行確認。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~6KGo6L6-5oS_5oSP5LqG6Kej77yM5L2G5LiN5YGa56uL5Y2z5om_6K-6,c09s03_a⟧
#### B｜把這次同行定義為隊友相處
旁白：拉斐爾接受隊友定義，沒有把你留下來當成預設約會。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5oqK6L-Z5qyh5ZCM6KGM5a6a5LmJ5Li66Zif5Y-L55u45aSE⟧
# ·
⟦CG|hl_05|地下城的人造黎明⟧

# SCENE｜地下城調度室
⟦BG|bg_c09s04|%E5%9C%B0%E4%B8%8B%E5%9F%8E%E8%AA%BF%E5%BA%A6%E5%AE%A4⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c09s03_a⟧
旁白：這次同行保持輕鬆，未來邀約仍需另行確認。
⟦ELSE⟧
旁白：拉斐爾接受隊友定義，沒有把你留下來當成預設約會。
⟦/IF⟧
旁白：清障、床位和醫療接應都有了簽字回執。
周岚：“別告訴我計劃覆蓋了多少人。告訴我還有誰沒接上。”
许禾：“最後一組需保溫轉運，不能塞進普通貨艙。”
旁白：保溫車不足，可調整已完成轉運的車次，或調入鄰區運力。
周岚：“兩條都可行，代價是時間或其他貨運。”
旁白：總表等待你說明調度依據，並公開尚未消除的風險。
⟦MG|g_toward_you_with_earth_v1_c09_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜地下城調度室的行動意圖
#### A｜回收已完成車次，優先保溫轉運
旁白：保溫車返回接最後一組，非必要貨運順延。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5Zue5pS25bey5a6M5oiQ6L2m5qyh77yM5LyY5YWI5L-d5rip6L2s6L-Q,c09s04_a⟧
#### B｜申請鄰區合格運力，保留本地應急車
旁白：鄰區確認車輛與時間，本地應急車繼續待命。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~55Sz6K-36YK75Yy65ZCI5qC86L-Q5Yqb77yM5L-d55WZ5pys5Zyw5bqU5oCl6L2m⟧
# ·

⟦IF|c09_fact⟧
⟦/IF⟧



# CHAPTER 10｜別用逞強向我告白
⟦GOAL|處理車輛故障，組織能準時且安全抵達的替代運輸|處理車輛故障，組織能準時且安全抵達的替代運輸⟧
⟦DONE|say|提出不依靠隱瞞或超限駕駛的運輸補救方案|表達本章判斷|旁白：當前問題仍留在桌上，對方等待你的判斷。⟧
⟦DONE|flag|c10_fact|核實本章事實|旁白：已獲得的材料完整保留，尚未表達的決定仍由你作出。⟧

# SCENE｜重載車檢修溝
⟦BG|bg_c10s01|%E9%87%8D%E8%BC%89%E8%BB%8A%E6%AA%A2%E4%BF%AE%E6%BA%9D⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c09s04_a⟧
旁白：保溫車返回接最後一組，非必要貨運順延。
⟦ELSE⟧
旁白：鄰區確認車輛與時間，本地應急車繼續待命。
⟦/IF⟧
旁白：運送旁路裝置前，拉斐爾主動報告剎車回饋異常。
拉斐尔：“還能動。但不能載著你們假裝它沒事。”
韩启明：“換總成要時間。這趟主駕駛可能輪不到你。”
旁白：拉斐爾簽下停運單，沒把紙壓回工具箱。
拉斐尔：“我以前瞞過一次。這次不拿別人給我長記性。”
旁白：備用車輛載荷較低，必須拆分裝置或等待合格換車。
# CHOICE｜重載車檢修溝的行動意圖
#### A｜拆分非關鍵載荷，使用兩輛合格車輛
旁白：關鍵裝置分裝至合格車輛，非關鍵物資後送。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5ouG5YiG6Z2e5YWz6ZSu6L296I2377yM5L2_55So5Lik6L6G5ZCI5qC86L2m6L6G,c10s01_a⟧
#### B｜先調入同級替代車，修車組留後
旁白：同級替代車確認到位時間，修車組與任務車組分開。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI6LCD5YWl5ZCM57qn5pu_5Luj6L2m77yM5L-u6L2m57uE55WZ5ZCO⟧
# ·

# SCENE｜運輸調度臺
⟦BG|bg_c10s02|%E9%81%8B%E8%BC%B8%E8%AA%BF%E5%BA%A6%E8%87%BA⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c10s01_a⟧
旁白：關鍵裝置分裝至合格車輛，非關鍵物資後送。
⟦ELSE⟧
旁白：同級替代車確認到位時間，修車組與任務車組分開。
⟦/IF⟧
旁白：周嵐調整主駕駛席位，由持證且已休息的備用駕駛員接手。
周岚：“主動報故障是應當的，不會因此取消車輛調查。”
拉斐尔：“明白。我能跟維修組，也能做裝載複核。”
旁白：他仍有專業貢獻，但沒有靠坦白自動拿回原崗位。
拉斐尔：“別替我爭面子。你看哪邊真缺人。”
旁白：維修與裝載崗位都能保留必要的獨立檢查。
# CHOICE｜運輸調度臺的行動意圖
#### A｜讓他參與裝載複核，司機獨立驗收
旁白：拉斐爾核驗裝置固定，主駕駛獨立確認車輛安全。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~6K6p5LuW5Y-C5LiO6KOF6L295aSN5qC477yM5Y-45py654us56uL6aqM5pS2,c10s02_a⟧
#### B｜讓他留維修組，任務車由原班組接手
旁白：拉斐爾留後排查故障，任務車獲得完整裝載與駕駛交接。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6K6p5LuW55WZ57u05L-u57uE77yM5Lu75Yqh6L2m55Sx5Y6f54-t57uE5o6l5omL⟧
# ·

# SCENE｜運輸站暖棚
⟦BG|bg_c10s03|%E9%81%8B%E8%BC%B8%E7%AB%99%E6%9A%96%E6%A3%9A⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c10s02_a⟧
旁白：拉斐爾核驗裝置固定，主駕駛獨立確認車輛安全。
⟦ELSE⟧
旁白：拉斐爾留後排查故障，任務車獲得完整裝載與駕駛交接。
⟦/IF⟧
旁白：完成分工後，拉斐爾在暖棚邊坐了幾分鐘。
拉斐尔：“我總怕一停下來，就只剩個會講笑話的人。”
旁白：他看向檢修溝，沒有等你誇他才能繼續。
拉斐尔：“不是讓你安慰我。我只是想把真話也給你看。”
旁白：旁邊的熱水機冒著白汽，遠處傳來換班鈴。
拉斐尔：“你要趕下一段，就去。我會把這邊做好。”
⟦SET|c10_fact⟧
⟦MG|g_toward_you_with_earth_v1_c10_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜運輸站暖棚的行動意圖
#### A｜願意聽他繼續說，同時明確自己的時間
旁白：談話設下可行時限，拉斐爾講完後按分工回崗。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5oS_5oSP5ZCs5LuW57un57ut6K-077yM5ZCM5pe25piO56Gu6Ieq5bex55qE5pe26Ze0,c10s03_a⟧
#### B｜認可他的專業選擇，保留私人距離
旁白：拉斐爾接受界限，後續交接保持專業，不以失落要挾。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6K6k5Y-v5LuW55qE5LiT5Lia6YCJ5oup77yM5L-d55WZ56eB5Lq66Led56a7⟧
# ·

# SCENE｜中繼站物資接收艙
⟦BG|bg_c10s04|%E4%B8%AD%E7%B9%BC%E7%AB%99%E7%89%A9%E8%B3%87%E6%8E%A5%E6%94%B6%E8%89%99⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c10s03_a⟧
旁白：談話設下可行時限，拉斐爾講完後按分工回崗。
⟦ELSE⟧
旁白：拉斐爾接受界限，後續交接保持專業，不以失落要挾。
⟦/IF⟧
旁白：數小時後，合格車組把關鍵裝置送到中繼站。
旁白：拉斐爾的檢修結果通過正式渠道送達，不是突然趕來的驚喜。
朱利安：“裝置齊了。備用車的成本也寫在記錄裡。”
埃里克：“最後一批撤離人員已進入暖區，現場還不能直接載入。”
旁白：故障車留修、備用運輸抵達，載荷與時限均在可接受範圍。
旁白：下一步需要驗證裝置狀態，或先組織全員交接。
⟦MG|g_toward_you_with_earth_v1_c10_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜中繼站物資接收艙的行動意圖
#### A｜先核驗關鍵裝置，再做全員交接
旁白：封條和校準狀態核對完成，全員隨後接收新版本任務表。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5qC46aqM5YWz6ZSu6K6-5aSH77yM5YaN5YGa5YWo5ZGY5Lqk5o6l,c10s04_a⟧
#### B｜先明確崗位交接，再逐項核驗裝置
旁白：崗位與責任先確認，裝置由獨立雙人組逐項驗收。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5piO56Gu5bKX5L2N5Lqk5o6l77yM5YaN6YCQ6aG55qC46aqM6K6-5aSH⟧
# ·

⟦IF|c10_fact⟧
⟦/IF⟧



# CHAPTER 11｜如果明天不是末日
⟦GOAL|完成輪休，決定如何回應三位男主的私人邀請|完成輪休，決定如何回應三位男主的私人邀請⟧
⟦DONE|say|表達自己願意的親近程度，或清楚設下拒絕與休息邊界|表達本章判斷|旁白：當前問題仍留在桌上，對方等待你的判斷。⟧
⟦DONE|flag|c11_fact|核實本章事實|旁白：已獲得的材料完整保留，尚未表達的決定仍由你作出。⟧

# SCENE｜救援休息區外廊
⟦BG|bg_c11s01|%E6%95%91%E6%8F%B4%E4%BC%91%E6%81%AF%E5%8D%80%E5%A4%96%E5%BB%8A⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E6%B7%B1%E5%A4%9C⟧
⟦IF|c10s04_a⟧
旁白：封條和校準狀態核對完成，全員隨後接收新版本任務表。
⟦ELSE⟧
旁白：崗位與責任先確認，裝置由獨立雙人組逐項驗收。
⟦/IF⟧
⟦IF|stop_lu⟧
旁白：埃裡克保持你已提出的隊友邊界，沒有再次發出戀愛邀請。
埃里克：“這邊是公共休息區。你想一個人待著，我就先走。”
⟦ELSE⟧
旁白：跨區驗證需要等待，其他值班組接手，隊伍獲准輪休。
旁白：埃裡克已換好敷料，把終端設成僅緊急呼叫。
埃里克：“我想約你散步。不檢查裝備，不談任務。”
旁白：外廊是公共暖區，去留不影響下一班工作。
埃里克：“你不願意，我就把這句話留在今天。”
旁白：他沒有把過去的救援列成你應當答應的理由。
⟦/IF⟧
# CHOICE｜救援休息區外廊的行動意圖
#### A｜願意按當前雙方認可的邊界相處，不自動升級關係
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5oS_5oSP5oyJ5b2T5YmN5Y-M5pa56K6k5Y-v55qE6L6555WM55u45aSE77yM5LiN6Ieq5Yqo5Y2H57qn5YWz57O7,c11s01_a⟧
#### B｜明確不希望他繼續追求
旁白：埃裡克接受拒絕，今後保持隊友邊界，不再主動提出戀愛邀約。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5piO56Gu5LiN5biM5pyb5LuW57un57ut6L-95rGC⟧
⟦SET|stop_lu⟧
# ·

# SCENE｜休息區小餐桌
⟦BG|bg_c11s02|%E4%BC%91%E6%81%AF%E5%8D%80%E5%B0%8F%E9%A4%90%E6%A1%8C⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E6%B7%B1%E5%A4%9C⟧
⟦IF|c11s01_a⟧
⟦ELSE⟧
旁白：埃裡克接受拒絕，今後保持隊友邊界，不再主動提出戀愛邀約。
⟦/IF⟧
⟦IF|stop_pei⟧
旁白：朱利安保持你已提出的隊友邊界，沒有再次發出戀愛邀請。
朱利安：“這邊是公共休息區。你想一個人待著，我就先走。”
⟦ELSE⟧
旁白：朱利安把終端裝進包裡，桌上沒有待批的文件。
朱利安：“我準備了三種開場白。”
旁白：他看了一眼寫著休息區的牌子，自己先笑了。
朱利安：“第一種像答辯。第二種更像。第三種是一起吃飯嗎？”
旁白：工作評審由獨立小組繼續，不取決於你在這裡的回答。
朱利安：“我喜歡你。你不用現在給我一個漂亮答案。”
⟦/IF⟧
# CHOICE｜休息區小餐桌的行動意圖
#### A｜願意按當前雙方認可的邊界相處，不自動升級關係
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5oS_5oSP5oyJ5b2T5YmN5Y-M5pa56K6k5Y-v55qE6L6555WM55u45aSE77yM5LiN6Ieq5Yqo5Y2H57qn5YWz57O7,c11s02_a⟧
#### B｜明確不接受他的追求
旁白：朱利安接受拒絕，今後的交流保留工作或你允許的友誼範圍。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5piO56Gu5LiN5o6l5Y-X5LuW55qE6L-95rGC⟧
⟦SET|stop_pei⟧
# ·

# SCENE｜暖艙公共觀景窗
⟦BG|bg_c11s03|%E6%9A%96%E8%89%99%E5%85%AC%E5%85%B1%E8%A7%80%E6%99%AF%E7%AA%97⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E6%B7%B1%E5%A4%9C⟧
⟦IF|c11s02_a⟧
⟦ELSE⟧
旁白：朱利安接受拒絕，今後的交流保留工作或你允許的友誼範圍。
⟦/IF⟧
⟦IF|stop_jiang⟧
旁白：拉斐爾保持你已提出的隊友邊界，沒有再次發出戀愛邀請。
拉斐尔：“這邊是公共休息區。你想一個人待著，我就先走。”
⟦ELSE⟧
旁白：拉斐爾按交接安排來到暖區，帶著一張複印星圖。
拉斐尔：“不是禮物換答案。看完你想還我也行。”
旁白：星圖角落寫著舊天文臺的位置，紙邊磨得發白。
拉斐尔：“我喜歡跟你說話，也想知道你下班是什麼樣。”
旁白：窗外看不見星星，只有遠處發動機照亮的雪。
拉斐尔：“想一起看就一起。不想，我也能自己看。”
⟦/IF⟧
⟦SET|c11_fact⟧
⟦MG|g_toward_you_with_earth_v1_c11_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜暖艙公共觀景窗的行動意圖
#### A｜願意按當前雙方認可的邊界相處，不自動升級關係
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5oS_5oSP5oyJ5b2T5YmN5Y-M5pa56K6k5Y-v55qE6L6555WM55u45aSE77yM5LiN6Ieq5Yqo5Y2H57qn5YWz57O7,c11s03_a⟧
#### B｜明確不接受他的追求
旁白：拉斐爾接受拒絕，把今後的邀請限定在你允許的隊友範圍。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5piO56Gu5LiN5o6l5Y-X5LuW55qE6L-95rGC⟧
⟦SET|stop_jiang⟧
# ·

# SCENE｜個人休息艙門前
⟦BG|bg_c11s04|%E5%80%8B%E4%BA%BA%E4%BC%91%E6%81%AF%E8%89%99%E9%96%80%E5%89%8D⟧
⟦TIME|%E7%AC%AC%E4%BA%8C%E6%97%A5%E6%B7%B1%E5%A4%9C⟧
⟦IF|c11s03_a⟧
⟦ELSE⟧
旁白：拉斐爾接受拒絕，把今後的邀請限定在你允許的隊友範圍。
⟦/IF⟧
旁白：許禾替你擋住一條非緊急工作消息。
许禾：“你今天不用選出誰最值得被愛。”
旁白：她把休息時段貼到艙門上，沒問你和誰吃過飯。
许禾：“覺得舒服、覺得不行，都能說。世界還沒得救也一樣。”
旁白：門可從內側上鎖，所有人都需敲門等待回應。
许禾：“現在，是睡覺，還是我陪你坐十分鐘？”
⟦MG|g_toward_you_with_earth_v1_c11_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜個人休息艙門前的行動意圖
#### A｜獨自休息，不再接待私人來訪
旁白：休息艙保持獨處，非緊急來訪均被延期。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~54us6Ieq5LyR5oGv77yM5LiN5YaN5o6l5b6F56eB5Lq65p2l6K6_,c11s04_a⟧
#### B｜請許禾短暫陪伴，再獨自休息
旁白：許禾按約定時限陪伴，隨後離開，輪休時段完整保留。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6K-36K6456a-55-t5pqC6Zmq5Ly077yM5YaN54us6Ieq5LyR5oGv⟧
# ·

⟦IF|c11_fact⟧
⟦/IF⟧



# CHAPTER 12｜四個人，也不是全世界
⟦GOAL|完成雙通道驗證，明確本區與各地的執行分工|完成雙通道驗證，明確本區與各地的執行分工⟧
⟦DONE|say|提出可以複核的執行順序與失效回退條件|表達本章判斷|旁白：當前問題仍留在桌上，對方等待你的判斷。⟧
⟦DONE|flag|c12_fact|核實本章事實|旁白：已獲得的材料完整保留，尚未表達的決定仍由你作出。⟧

# SCENE｜跨區聯調廳
⟦BG|bg_c12s01|%E8%B7%A8%E5%8D%80%E8%81%AF%E8%AA%BF%E5%BB%B3⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c11s04_a⟧
旁白：休息艙保持獨處，非緊急來訪均被延期。
⟦ELSE⟧
旁白：許禾按約定時限陪伴，隨後離開，輪休時段完整保留。
⟦/IF⟧
旁白：休息結束，各控制區回傳獨立驗證結果，沒有全體同時通過。
周岚：“未通過的保留舊方案。不能讓他們為了合群簽字。”
米拉：“下一觀測窗口能做交叉確認，不能替地面籤安全單。”
朱利安：“雙通道都獨立，才叫雙通道。”
旁白：北陸還需完成控制井隔離與中繼基準兩份現場確認。
旁白：一份未經確認的狀態，會擋住本區下一步載入。
# CHOICE｜跨區聯調廳的行動意圖
#### A｜先驗證獨立性，再安排分批載入
旁白：每區先核實獨立測點，載入按本地約束分批進行。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI6aqM6K-B54us56uL5oCn77yM5YaN5a6J5o6S5YiG5om55Yqg6L29,c12s01_a⟧
#### B｜先列出不通過區回退保障，再排載入順序
旁白：不通過區獲得供能與調度保障，通過區隨後分批排程。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5YiX5Ye65LiN6YCa6L-H5Yy65Zue6YCA5L-d6Zqc77yM5YaN5o6S5Yqg6L296aG65bqP⟧
# ·

# SCENE｜現場崗位分配室
⟦BG|bg_c12s02|%E7%8F%BE%E5%A0%B4%E5%B4%97%E4%BD%8D%E5%88%86%E9%85%8D%E5%AE%A4⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c12s01_a⟧
旁白：每區先核實獨立測點，載入按本地約束分批進行。
⟦ELSE⟧
旁白：不通過區獲得供能與調度保障，通過區隨後分批排程。
⟦/IF⟧
旁白：控制井需要核驗隔離回饋，中繼站需要驗證獨立基準。
埃里克：“兩個現場都有合格班組。你不用證明自己哪裡都能去。”
朱利安：“我負責交叉驗算，不替你選崗位。”
拉斐尔：“運輸與維修都按交接表，不隨約會安排走。”
旁白：女主可在任一現場主持技術判斷，另一現場由授權工程組負責。
旁白：兩處完成後會通過獨立鏈路交換籤字結果。
# CHOICE｜現場崗位分配室的行動意圖
#### A｜選擇控制井技術位
旁白：控制井為你預留技術位，中繼基準由授權工程組現場負責。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~6YCJ5oup5o6n5Yi25LqV5oqA5pyv5L2N,c12s02_a⟧
⟦SET|post_control⟧
#### B｜選擇中繼站技術位
旁白：中繼站為你預留技術位，控制井隔離由授權工程組現場負責。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6YCJ5oup5Lit57un56uZ5oqA5pyv5L2N⟧
# ·

# SCENE｜最後撤離核驗點
⟦BG|bg_c12s03|%E6%9C%80%E5%BE%8C%E6%92%A4%E9%9B%A2%E6%A0%B8%E9%A9%97%E9%BB%9E⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c12s02_a⟧
旁白：控制井為你預留技術位，中繼基準由授權工程組現場負責。
⟦ELSE⟧
旁白：中繼站為你預留技術位，控制井隔離由授權工程組現場負責。
⟦/IF⟧
旁白：一名夜班工人在舊版名單上，未進入新版清點。
许禾：“我找到人了，在暖棚替人值班。別把失聯直接寫成傷亡。”
埃里克：“先聯繫本人和當班負責人，核實離場。”
旁白：現場人清、裝置空載和撤離通道可用，必須分別確認。
许禾：“我籤人清，不能替你們籤裝置。”
旁白：兩份獨立簽字抵達後，試驗區才具備載入資格。
⟦SET|c12_fact⟧
⟦MG|g_toward_you_with_earth_v1_c12_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜最後撤離核驗點的行動意圖
#### A｜先修正人員名單，再複核裝置狀態
旁白：人員名單修訂留痕，裝置狀態由工程組獨立確認。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5L-u5q2j5Lq65ZGY5ZCN5Y2V77yM5YaN5aSN5qC46K6-5aSH54q25oCB,c12s03_a⟧
#### B｜先暫停本區排程，待三項核驗齊全
旁白：本區暫停不牽動其他區，三項核驗齊全後重新申請排程。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5pqC5YGc5pys5Yy65o6S56iL77yM5b6F5LiJ6aG55qC46aqM6b2Q5YWo⟧
# ·
⟦CG|hl_07|四崗位協作⟧

# SCENE｜預演控制間
⟦BG|bg_c12s04|%E9%A0%90%E6%BC%94%E6%8E%A7%E5%88%B6%E9%96%93⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E4%B8%8A%E5%8D%88⟧
⟦IF|c12s03_a⟧
旁白：人員名單修訂留痕，裝置狀態由工程組獨立確認。
⟦ELSE⟧
旁白：本區暫停不牽動其他區，三項核驗齊全後重新申請排程。
⟦/IF⟧
旁白：最後一次預演故意拔掉通信通道，系統按約回退。
朱利安：“這才是今天最好的結果。它知道什麼時候停。”
周岚：“雙通道證據齊，撤離齊，回退也實測了。”
旁白：分段卸載方案獲得條件批准，各地仍保留本地中止權。
周岚：“你不能替他們保證成功。可以保證不藏已知風險。”
旁白：正式窗口尚有準備時間，可再做崗位口述或工具核驗。
⟦MG|g_toward_you_with_earth_v1_c12_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜預演控制間的行動意圖
#### A｜組織各崗位複述中止條件
旁白：各崗位用自己的話複述中止線，誤解當場更正。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~57uE57uH5ZCE5bKX5L2N5aSN6L-w5Lit5q2i5p2h5Lu2,c12s04_a⟧
#### B｜組織工具與備用通道盲核
旁白：備用通道和工具經獨立盲核，關鍵中止線在交接中再確認。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~57uE57uH5bel5YW35LiO5aSH55So6YCa6YGT55uy5qC4⟧
# ·

⟦IF|c12_fact⟧
⟦/IF⟧



# CHAPTER 13｜把另一個人交給他的崗位
⟦GOAL|完成現場雙通道確認與最後撤離，保持不同崗位協作|完成現場雙通道確認與最後撤離，保持不同崗位協作⟧
⟦DONE|say|根據當前現場證據判斷能否放行，並說明未滿足的條件|表達本章判斷|旁白：當前問題仍留在桌上，對方等待你的判斷。⟧
⟦DONE|flag|c13_fact|核實本章事實|旁白：已獲得的材料完整保留，尚未表達的決定仍由你作出。⟧

⟦IF|post_control⟧
# SCENE｜控制井隔離臺
⟦BG|bg_c13s01|%E6%8E%A7%E5%88%B6%E4%BA%95%E9%9A%94%E9%9B%A2%E8%87%BA⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c12s04_a⟧
旁白：各崗位用自己的話複述中止線，誤解當場更正。
⟦ELSE⟧
旁白：備用通道和工具經獨立盲核，關鍵中止線在交接中再確認。
⟦/IF⟧
旁白：你按分工來到控制井，朱利安通過獨立鏈路接入。
埃里克：“現場清空，安全線保持。開關位置還要你們複核。”
旁白：隔離開關亮著完成燈，機械位置指示卻停在中間。
朱利安：“燈只能證明信號到了，不能證明機構走完。”
旁白：可先低壓複測位置，也可更換同規格備用機構再複核。
埃里克：“你沒確認前，不會有人因為倒計時催你籤。”
# CHOICE｜控制井隔離臺的行動意圖
#### A｜先低壓複測，確認機械到位再放行
旁白：低壓複測定位卡滯，維修清除後機械與回饋一致，本地雙簽完成。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5L2O5Y6L5aSN5rWL77yM56Gu6K6k5py65qKw5Yiw5L2N5YaN5pS-6KGM,c13s01_a⟧
#### B｜更換備用機構並做全行程核驗
旁白：合格備用機構完成空載全行程，機械與回饋一致，本地雙簽完成。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5pu05o2i5aSH55So5py65p6E5bm25YGa5YWo6KGM56iL5qC46aqM⟧
# ·

⟦ELSE⟧
# SCENE｜中繼站獨立基準臺
⟦BG|bg_c13s01_relay|%E4%B8%AD%E7%B9%BC%E7%AB%99%E7%8D%A8%E7%AB%8B%E5%9F%BA%E6%BA%96%E8%87%BA⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E4%B8%8B%E5%8D%88⟧
旁白：你按分工來到中繼站，控制井由另一組合格工程師負責。
拉斐尔：“固定架沒動。但兩臺鍾讀數差了一點。”
旁白：網路時鐘仍引用公共參考，獨立鍾卻有自身機械漂移。
朱利安：“不能挑好看的信。先分清漂移和通信時延。”
旁白：可分別標定機械漂移，也可增加短時獨立觀測作交叉核驗。
拉斐尔：“裝置在這兒。你沒確認，我就不籤送電。”
# CHOICE｜中繼站獨立基準臺的行動意圖
#### A｜先標定機械漂移，再核驗鏈路時延
旁白：機械漂移與鏈路時延分別標定，獨立基準處於批准誤差帶內。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5qCH5a6a5py65qKw5ryC56e777yM5YaN5qC46aqM6ZO-6Lev5pe25bu2,c13s01_a⟧
#### B｜增加短時獨立觀測，再交叉拆分誤差
旁白：新增觀測拆分出漂移與時延，獨立基準處於批准誤差帶內。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5aKe5Yqg55-t5pe254us56uL6KeC5rWL77yM5YaN5Lqk5Y-J5ouG5YiG6K-v5beu⟧
# ·

⟦/IF⟧
⟦IF|post_control⟧

⟦ELSE⟧

⟦/IF⟧
# SCENE｜雙現場遠程交換席
⟦BG|bg_c13s02|%E9%9B%99%E7%8F%BE%E5%A0%B4%E9%81%A0%E7%A8%8B%E4%BA%A4%E6%8F%9B%E5%B8%AD⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E4%B8%8B%E5%8D%88⟧
旁白：中繼組回傳獨立基準結果，記錄包含未修飾的誤差帶。
拉斐尔：“固定架驗收過了。位置沒問題，不等於讀數就對。”
朱利安：“兩站對照還差一個通信時延補償。”
旁白：補償值可由獨立時鐘測出，也能通過往返測量交叉核驗。
拉斐尔：“哪種都做得成。別用我的猜測湊最後一位數。”
旁白：遠端控制井同樣在等本區交換確認，沒人替另一處先簽。
# CHOICE｜雙現場遠程交換席的行動意圖
#### A｜用獨立時鐘標定後交換結果
旁白：獨立標定進入誤差帶，兩個現場互驗通過後交換雙籤。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~55So54us56uL5pe26ZKf5qCH5a6a5ZCO5Lqk5o2i57uT5p6c,c13s02_a⟧
#### B｜用往返測量交叉核驗後交換
旁白：往返測量給出時延範圍，兩個現場互驗通過後交換雙籤。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~55So5b6A6L-U5rWL6YeP5Lqk5Y-J5qC46aqM5ZCO5Lqk5o2i⟧
# ·

# SCENE｜撤離車隊接應端
⟦BG|bg_c13s03|%E6%92%A4%E9%9B%A2%E8%BB%8A%E9%9A%8A%E6%8E%A5%E6%87%89%E7%AB%AF⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c13s02_a⟧
旁白：獨立標定進入誤差帶，兩個現場互驗通過後交換雙籤。
⟦ELSE⟧
旁白：往返測量給出時延範圍，兩個現場互驗通過後交換雙籤。
⟦/IF⟧
旁白：兩個現場分別完成技術交接，女主轉入安全控制位。
旁白：埃裡克留在撤離核驗崗位，拉斐爾負責最後一批裝置交接。
许禾：“人員都到暖區。最後一車不是最後一行數字。”
埃里克：“現場無滯留，安全線外保留應急隊。”
拉斐尔：“車和司機都登記了。不會有人為來見你脫崗。”
旁白：雙通道簽字與撤離回執同時齊備，正式執行條件滿足。
⟦SET|c13_fact⟧
⟦MG|g_toward_you_with_earth_v1_c13_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜撤離車隊接應端的行動意圖
#### A｜先公開宣佈條件滿足，再申請執行窗
旁白：各崗位收到相同條件說明，執行窗由區域調度確認。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5YWs5byA5a6j5biD5p2h5Lu25ruh6Laz77yM5YaN55Sz6K-35omn6KGM56qX,c13s03_a⟧
#### B｜先由獨立觀察員複核齊備性，再申請
旁白：觀察員確認無缺項，執行窗隨後獲區域調度確認。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI55Sx54us56uL6KeC5a-f5ZGY5aSN5qC46b2Q5aSH5oCn77yM5YaN55Sz6K-3⟧
# ·

# SCENE｜安全控制艙
⟦BG|bg_c13s04|%E5%AE%89%E5%85%A8%E6%8E%A7%E5%88%B6%E8%89%99⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E4%B8%8B%E5%8D%88⟧
⟦IF|c13s03_a⟧
旁白：各崗位收到相同條件說明，執行窗由區域調度確認。
⟦ELSE⟧
旁白：觀察員確認無缺項，執行窗隨後獲區域調度確認。
⟦/IF⟧
旁白：三位男主出現在不同分屏裡，身後的工作燈各不相同。
朱利安：“我守誤差帶。”
埃里克：“我守撤離線。”
拉斐尔：“我守旁路裝置。不是特別押韻，但挺實用。”
旁白：周嵐沒有催你說鼓舞士氣的話，只留下最後一次提問時間。
周岚：“現在有什麼仍然不能確定？我們把它帶著一起執行。”
⟦MG|g_toward_you_with_earth_v1_c13_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜安全控制艙的行動意圖
#### A｜列明剩餘不確定性與中止線
旁白：剩餘風險被廣播至各崗位，中止權保持有效。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YiX5piO5Ymp5L2Z5LiN56Gu5a6a5oCn5LiO5Lit5q2i57q_,c13s04_a⟧
#### B｜請各崗位報告最薄弱環節，再逐項確認
旁白：薄弱環節獲得備用措施，未消除部分寫入執行條件。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6K-35ZCE5bKX5L2N5oql5ZGK5pyA6JaE5byx546v6IqC77yM5YaN6YCQ6aG556Gu6K6k⟧
# ·

⟦IF|c13_fact⟧
⟦/IF⟧



# CHAPTER 14｜讓地球重新聽見真實的自己
⟦GOAL|分段卸載、隔離傳播鏈並在獨立觀測下重同步|分段卸載、隔離傳播鏈並在獨立觀測下重同步⟧
⟦DONE|say|依據獨立數據作出推進、暫停或回退判斷|表達本章判斷|旁白：當前問題仍留在桌上，對方等待你的判斷。⟧
⟦DONE|flag|c14_fact|核實本章事實|旁白：已獲得的材料完整保留，尚未表達的決定仍由你作出。⟧

# SCENE｜區域主控艙
⟦BG|bg_c14s01|%E5%8D%80%E5%9F%9F%E4%B8%BB%E6%8E%A7%E8%89%99⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c13s04_a⟧
旁白：剩餘風險被廣播至各崗位，中止權保持有效。
⟦ELSE⟧
旁白：薄弱環節獲得備用措施，未消除部分寫入執行條件。
⟦/IF⟧
旁白：全球進入錯峰執行，不同控制區各自確認窗口。
周岚：“北陸準備。其他區不會因我們暫停就失去中止權。”
朱利安：“先卸載，再斷傳播。順序反了會把負擔推給鄰區。”
米拉：“觀測進入有效範圍。我保留原始數據，不替你簽結論。”
旁白：第一段卸載後，鄰機組的真實回饋仍在容許範圍。
旁白：下一段可繼續推進，也可先增加一個觀測週期。
# CHOICE｜區域主控艙的行動意圖
#### A｜按已批准條件推進下一段
旁白：下一段卸載按條件推進，鄰區確認負載仍在閾值內。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5oyJ5bey5om55YeG5p2h5Lu25o6o6L-b5LiL5LiA5q61,c14s01_a⟧
#### B｜增加一個觀測週期，確認後推進
旁白：新增觀測未見負載越界，調度調整窗口後推進下一段。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5aKe5Yqg5LiA5Liq6KeC5rWL5ZGo5pyf77yM56Gu6K6k5ZCO5o6o6L-b⟧
# ·

# SCENE｜旁路聯控臺
⟦BG|bg_c14s02|%E6%97%81%E8%B7%AF%E8%81%AF%E6%8E%A7%E8%87%BA⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c14s01_a⟧
旁白：下一段卸載按條件推進，鄰區確認負載仍在閾值內。
⟦ELSE⟧
旁白：新增觀測未見負載越界，調度調整窗口後推進下一段。
⟦/IF⟧
旁白：旁路電源出現一次短促波動，主屏尚未報警。
拉斐尔：“獨立表先看見了。別等網路替它承認。”
埃里克：“禁區無人，現場保持。備用通道已到崗。”
旁白：波動未超緊急線，但繼續載入前需核查接點溫升。
拉斐尔：“可以切備用，也可以先穩住現負載檢查。”
旁白：兩種處理都要等待現場實測，不能靠一句相信我越過。
# CHOICE｜旁路聯控臺的行動意圖
#### A｜先切已驗證備用通道，獨立複核溫升
旁白：備用通道穩定接管，原通道溫升異常被隔離檢修。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5YiH5bey6aqM6K-B5aSH55So6YCa6YGT77yM54us56uL5aSN5qC45rip5Y2H,c14s02_a⟧
#### B｜保持現負載暫停推進，完成溫升核查
旁白：載入暫停，溫升異常接點定位後切換備用通道。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5L-d5oyB546w6LSf6L295pqC5YGc5o6o6L-b77yM5a6M5oiQ5rip5Y2H5qC45p-l⟧
# ·

# SCENE｜獨立觀測席
⟦BG|bg_c14s03|%E7%8D%A8%E7%AB%8B%E8%A7%80%E6%B8%AC%E5%B8%AD⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c14s02_a⟧
旁白：備用通道穩定接管，原通道溫升異常被隔離檢修。
⟦ELSE⟧
旁白：載入暫停，溫升異常接點定位後切換備用通道。
⟦/IF⟧
旁白：備用通道穩定後，回聲傳播被切斷，真實曲線重新分離。
朱利安：“別把它們拉平。現在的差異才是訊息。”
米拉：“軌道與地面趨勢一致，下一盲窗仍需地面基準。”
旁白：各區返回本地確認，部分延後執行，未被記成失敗或背叛。
朱利安：“我們救的是一顆有誤差的地球，不是一張漂亮圖。”
旁白：本區可按新參考重同步，但仍需連續穩定觀測。
⟦SET|c14_fact⟧
⟦MG|g_toward_you_with_earth_v1_c14_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜獨立觀測席的行動意圖
#### A｜先完成本區連續觀測，再重同步
旁白：連續觀測達到批准標準，本區按新參考重同步。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5a6M5oiQ5pys5Yy66L-e57ut6KeC5rWL77yM5YaN6YeN5ZCM5q2l,c14s03_a⟧
#### B｜等待相鄰區交叉確認，再按窗口重同步
旁白：相鄰區回傳獨立確認，本區在調整後的窗口重同步。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~562J5b6F55u46YK75Yy65Lqk5Y-J56Gu6K6k77yM5YaN5oyJ56qX5Y-j6YeN5ZCM5q2l⟧
# ·

# SCENE｜主控艙觀察窗
⟦BG|bg_c14s04|%E4%B8%BB%E6%8E%A7%E8%89%99%E8%A7%80%E5%AF%9F%E7%AA%97⟧
⟦TIME|%E7%AC%AC%E4%B8%89%E6%97%A5%E5%82%8D%E6%99%9A⟧
⟦IF|c14s03_a⟧
旁白：連續觀測達到批准標準，本區按新參考重同步。
⟦ELSE⟧
旁白：相鄰區回傳獨立確認，本區在調整後的窗口重同步。
⟦/IF⟧
旁白：數個觀測週期後，真實姿態偏差停止擴大，轉入受控修正。
周岚：“全球緊急傳播解除。局部恢復照原定輪班做。”
埃里克：“撤離隊平安。你不用現在站起來慶祝。”
拉斐尔：“車也平安。它要求別拿它當紀念碑。”
朱利安：“世界還在。晚飯應該也還能搶救。”
旁白：地球沒有立刻抵達新太陽，但人們又有了繼續前行的時間。
⟦MG|g_toward_you_with_earth_v1_c14_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜主控艙觀察窗的行動意圖
#### A｜完成正式交接，再允許自己停下
旁白：新班組接管監測，執行記錄完整封存，輪休恢復。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5a6M5oiQ5q2j5byP5Lqk5o6l77yM5YaN5YWB6K646Ieq5bex5YGc5LiL,c14s04_a⟧
#### B｜先核對所有崗位安全回執，再交接
旁白：各崗位安全回執齊全，後續修復與主線交接分開安排。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5qC45a-55omA5pyJ5bKX5L2N5a6J5YWo5Zue5omn77yM5YaN5Lqk5o6l⟧
# ·

⟦IF|c14_fact⟧
⟦/IF⟧



# CHAPTER 15｜世界得救之後，也要問你願不願意
⟦GOAL|保留事故責任，決定自己的職業與關係邊界|保留事故責任，決定自己的職業與關係邊界⟧
⟦DONE|say|明確表達未來關係意願，或說明暫不決定與獨立生活的邊界|表達本章判斷|旁白：當前問題仍留在桌上，對方等待你的判斷。⟧
⟦DONE|flag|c15_fact|核實本章事實|旁白：已獲得的材料完整保留，尚未表達的決定仍由你作出。⟧

# SCENE｜事故復盤聽證室
⟦BG|bg_c15s01|%E4%BA%8B%E6%95%85%E5%BE%A9%E7%9B%A4%E8%81%BD%E8%AD%89%E5%AE%A4⟧
⟦TIME|%E6%95%B8%E9%80%B1%E5%BE%8C⟧
⟦IF|c14s04_a⟧
旁白：新班組接管監測，執行記錄完整封存，輪休恢復。
⟦ELSE⟧
旁白：各崗位安全回執齊全，後續修復與主線交接分開安排。
⟦/IF⟧
旁白：數週後，發動機群進入恢復期，獨立調查繼續。
周岚：“救援成功不是撤銷調查的理由。”
朱利安：“我的審核責任照程序處理，研究權限接受限制。”
韩启明：“我補交維修記錄，也接受崗位複訓。”
旁白：你的早期報告被正式納入事故時間線，沒有被改成集體口號。
周岚：“你有權參與新標準，也有權先休整。不是領完獎繼續透支。”
# CHOICE｜事故復盤聽證室的行動意圖
#### A｜參與新標準，但要求獨立團隊與輪休保障
旁白：新項目以獨立團隊配置啟動，工時和複核制度寫入任命。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5Y-C5LiO5paw5qCH5YeG77yM5L2G6KaB5rGC54us56uL5Zui6Zif5LiO6L2u5LyR5L-d6Zqc,c15s01_a⟧
#### B｜先安排休整，再決定後續崗位
旁白：休整獲批，職業選擇留待恢復後，貢獻與署名完整保留。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI5a6J5o6S5LyR5pW077yM5YaN5Yaz5a6a5ZCO57ut5bKX5L2N⟧
# ·

# SCENE｜地下城公共花園
⟦BG|bg_c15s02|%E5%9C%B0%E4%B8%8B%E5%9F%8E%E5%85%AC%E5%85%B1%E8%8A%B1%E5%9C%92⟧
⟦TIME|%E6%95%B8%E9%80%B1%E5%BE%8C⟧
⟦IF|c15s01_a⟧
旁白：新項目以獨立團隊配置啟動，工時和複核制度寫入任命。
⟦ELSE⟧
旁白：休整獲批，職業選擇留待恢復後，貢獻與署名完整保留。
⟦/IF⟧
旁白：公共花園重新開放，土壤和水都有精細的配額。
许禾：“他們三個都很好。也不等於你欠誰一個結局。”
旁白：你的職業意向表，和私人聯絡表分開放在包裡。
许禾：“選一個，慢慢來，或者誰也不選，都得先是你的意思。”
旁白：你可以撤回一次邀約，也可以主動重新討論曾設下的邊界。
许禾：“確定之前，要不要先說說你希望日子怎麼過？”
# CHOICE｜地下城公共花園的行動意圖
#### A｜先梳理關係需求，再決定向誰表達
旁白：關係需求被清楚梳理，未說出口的意願不會自動通知任何人。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5YWI5qKz55CG5YWz57O76ZyA5rGC77yM5YaN5Yaz5a6a5ZCR6LCB6KGo6L6-,c15s02_a⟧
#### B｜先確認職業與居住安排，再討論感情
旁白：職業與居住偏好先明確，戀愛選擇不替代這些決定。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5YWI56Gu6K6k6IGM5Lia5LiO5bGF5L2P5a6J5o6S77yM5YaN6K6o6K665oSf5oOF⟧
# ·

# SCENE｜私人會面安排臺
⟦BG|bg_c15s03|%E7%A7%81%E4%BA%BA%E6%9C%83%E9%9D%A2%E5%AE%89%E6%8E%92%E8%87%BA⟧
⟦TIME|%E6%95%B8%E9%80%B1%E5%BE%8C⟧
⟦IF|c15s02_a⟧
旁白：關係需求被清楚梳理，未說出口的意願不會自動通知任何人。
⟦ELSE⟧
旁白：職業與居住偏好先明確，戀愛選擇不替代這些決定。
⟦/IF⟧
旁白：周嵐批准你的休假，排班表沒有替你安排任何人的名字。
周岚：“工作到這裡交接。私人時間歸你。”
旁白：三人的聯繫方式安靜地留在終端裡，沒有系統替你排序。
旁白：已經明確拒絕的追求保持關閉，除非你主動提出重新討論。
旁白：你可以約一人說明心意，也可以明確繼續瞭解或結束追求。
旁白：沒有人會把你的沉默寫成同意。
⟦SET|c15_fact⟧
⟦MG|g_toward_you_with_earth_v1_c15_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜由玩家明確表達關係意願，不按好感值自動選擇
⟦IF|stop_lu⟧

⟦ELSE⟧
#### A｜明確希望與埃裡克建立排他的戀愛關係，並等待雙方確認
旁白：會面被安排為認真討論關係；只有雙方明確同意後才記錄戀愛狀態。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5piO56Gu5biM5pyb5LiO5Z-D6YeM5YWL5bu656uL5o6S5LuW55qE5oGL54ix5YWz57O777yM5bm2562J5b6F5Y-M5pa556Gu6K6k,want_lu⟧
⟦/IF⟧
⟦IF|stop_pei⟧

⟦ELSE⟧
#### B｜明確希望與朱利安建立排他的戀愛關係，並等待雙方確認
旁白：會面被安排為認真討論關係；只有雙方明確同意後才記錄戀愛狀態。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5piO56Gu5biM5pyb5LiO5pyx5Yip5a6J5bu656uL5o6S5LuW55qE5oGL54ix5YWz57O777yM5bm2562J5b6F5Y-M5pa556Gu6K6k,want_pei⟧
⟦/IF⟧
⟦IF|stop_jiang⟧

⟦ELSE⟧
#### C｜明確希望與拉斐爾建立排他的戀愛關係，並等待雙方確認
旁白：會面被安排為認真討論關係；只有雙方明確同意後才記錄戀愛狀態。
⟦OPT|C|set:authored~toward-you-with-earth-v1,intent~5piO56Gu5biM5pyb5LiO5ouJ5paQ5bCU5bu656uL5o6S5LuW55qE5oGL54ix5YWz57O777yM5bm2562J5b6F5Y-M5pa556Gu6K6k,want_jiang⟧
⟦/IF⟧
#### D｜繼續瞭解，暫不建立排他關係
旁白：繼續瞭解的邊界清楚傳達，任何人都有不繼續等待的自由。
⟦OPT|D|set:authored~toward-you-with-earth-v1,intent~57un57ut5LqG6Kej77yM5pqC5LiN5bu656uL5o6S5LuW5YWz57O7,want_slow⟧
#### E｜明確結束追求，選擇獨立生活
旁白：追求被明確結束，後續聯繫僅保留你允許的友誼與合作。
⟦OPT|E|set:authored~toward-you-with-earth-v1,intent~5piO56Gu57uT5p2f6L-95rGC77yM6YCJ5oup54us56uL55Sf5rS7,want_solo⟧
# ·

# SCENE｜公共交通平臺
⟦BG|bg_c15s04|%E5%85%AC%E5%85%B1%E4%BA%A4%E9%80%9A%E5%B9%B3%E8%87%BA⟧
⟦TIME|%E6%95%B8%E9%80%B1%E5%BE%8C⟧
旁白：通勤車重新準點，一張車票不再像最後一次機會。
许禾：“事情會慢下來。慢下來之後，喜歡也該有自己的樣子。”
旁白：職業安排繼續按你的選擇推進，不以戀愛對象分配崗位。
旁白：車門還開著，你可以說清下一次會面該以什麼身份發生。
⟦IF|want_lu⟧
埃里克：“我願意。一起生活的事，一項項商量，不替你決定。”
旁白：對方已明確回應，你仍可確認、放慢或改變自己的決定。
⟦/IF⟧
⟦IF|want_pei⟧
朱利安：“我願意。工作歸工作，喜歡你不附帶任何評審條件。”
旁白：對方已明確回應，你仍可確認、放慢或改變自己的決定。
⟦/IF⟧
⟦IF|want_jiang⟧
拉斐尔：“我願意。不是讓你跟著我的路走，是我們都留出時間。”
旁白：對方已明確回應，你仍可確認、放慢或改變自己的決定。
⟦/IF⟧
⟦IF|want_slow⟧
旁白：繼續瞭解的意願已傳達，你可再次確認，也可結束追求。
⟦/IF⟧
⟦IF|want_solo⟧
旁白：結束追求的意願被接受，不會有人把它改寫成欲擒故縱。
⟦/IF⟧
⟦MG|g_toward_you_with_earth_v1_c15_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜在對方回應後確認自己的最終意願
#### A｜明確確認剛才提出且對方同意的關係安排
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
旁白：只有剛才明確表達並被雙方接受的關係安排被確認。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5piO56Gu56Gu6K6k5Yia5omN5o-Q5Ye65LiU5a-55pa55ZCM5oSP55qE5YWz57O75a6J5o6S⟧
#### B｜放慢，暫不確認排他關係
旁白：你明確選擇繼續瞭解，對方也保有自己的選擇權。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5pS-5oWi77yM5pqC5LiN56Gu6K6k5o6S5LuW5YWz57O7,relationship_slow⟧
#### C｜結束追求，選擇獨立生活
旁白：追求被明確結束，合作和你允許的友誼可以繼續。
⟦OPT|C|set:authored~toward-you-with-earth-v1,intent~57uT5p2f6L-95rGC77yM6YCJ5oup54us56uL55Sf5rS7,relationship_solo⟧
# ·

⟦IF|c15_fact⟧
⟦/IF⟧



# CHAPTER 16｜帶著地球，奔向你
⟦GOAL|在真實日常中落實自己的職業與感情選擇|在真實日常中落實自己的職業與感情選擇⟧
⟦DONE|say|說明一項願意共同經營的安排，或一項自己要開始的計劃|表達本章判斷|旁白：當前問題仍留在桌上，對方等待你的判斷。⟧
⟦DONE|flag|c16_fact|核實本章事實|旁白：已獲得的材料完整保留，尚未表達的決定仍由你作出。⟧

# SCENE｜恢復後的值勤大廳
⟦BG|bg_c16s01|%E6%81%A2%E5%BE%A9%E5%BE%8C%E7%9A%84%E5%80%BC%E5%8B%A4%E5%A4%A7%E5%BB%B3⟧
⟦TIME|%E5%8F%88%E4%B8%80%E5%80%8B%E6%9C%88%E5%BE%8C⟧
旁白：又一個月後，新版複核制度開始試行，仍有人提出修改。
周岚：“好的制度不是不再出錯，是有人看見時能停下來。”
旁白：你以自己的名字參加項目，研究選擇不跟隨任何男主的調動。
周岚：“今天按時交班。需要的人，會在你下班後等。”
旁白：你的終端裡有工作回執，也有可以拒絕的私人消息。
旁白：離開前，你可以提出一項後續研究，或確認自己的休假。
# CHOICE｜恢復後的值勤大廳的行動意圖
#### A｜提出獨立課題與合作邊界
旁白：課題進入正常評審，你的署名、權限和工作量明確記錄。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5o-Q5Ye654us56uL6K--6aKY5LiO5ZCI5L2c6L6555WM,c16s01_a⟧
#### B｜確認休假或新的生活安排
旁白：休假與生活安排生效，職業路徑不因暫時休整被關閉。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~56Gu6K6k5LyR5YGH5oiW5paw55qE55Sf5rS75a6J5o6S⟧
# ·

# SCENE｜地下城晚間街道
⟦BG|bg_c16s02|%E5%9C%B0%E4%B8%8B%E5%9F%8E%E6%99%9A%E9%96%93%E8%A1%97%E9%81%93⟧
⟦TIME|%E5%8F%88%E4%B8%80%E5%80%8B%E6%9C%88%E5%BE%8C⟧
⟦IF|c16s01_a⟧
旁白：課題進入正常評審，你的署名、權限和工作量明確記錄。
⟦ELSE⟧
旁白：休假與生活安排生效，職業路徑不因暫時休整被關閉。
⟦/IF⟧
旁白：晚間街道重新有了熱湯的氣味，維修車仍停在路邊。
许禾：“世界沒變完美。好在不用等完美才開始生活。”
旁白：你收到一份普通的晚餐邀請，或給自己訂的一張車票。
旁白：沒有危機替任何人催促你的回答。
许禾：“記得，不舒服就說。不用為了結局好看把話咽回去。”
旁白：前方的路可以通向會面，也可以通向你自己的新計劃。
# CHOICE｜地下城晚間街道的行動意圖
#### A｜按已明確的意願赴約或繼續瞭解
旁白：下一次見面保持你已同意的身份，不自動增加承諾。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5oyJ5bey5piO56Gu55qE5oSP5oS_6LW057qm5oiW57un57ut5LqG6Kej,c16s02_a⟧
#### B｜保留獨處，開始自己的安排
旁白：獨處被當成完整選擇，同行者接受你不來赴約的決定。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5L-d55WZ54us5aSE77yM5byA5aeL6Ieq5bex55qE5a6J5o6S⟧
# ·

# SCENE｜終點之前的暖燈
⟦BG|bg_c16s03|%E7%B5%82%E9%BB%9E%E4%B9%8B%E5%89%8D%E7%9A%84%E6%9A%96%E7%87%88⟧
⟦TIME|%E5%8F%88%E4%B8%80%E5%80%8B%E6%9C%88%E5%BE%8C⟧
⟦IF|c16s02_a⟧
旁白：下一次見面保持你已同意的身份，不自動增加承諾。
⟦ELSE⟧
旁白：獨處被當成完整選擇，同行者接受你不來赴約的決定。
⟦/IF⟧
旁白：你走到能看見地表投影的公共窗邊。
旁白：藍色發動機尾焰越過黑暗，照著這顆仍在航行的星球。
许禾：“今天有什麼，是你想留下來的？”
旁白：可以是一段關係、一項工作，也可以是一點不再勉強自己的勇氣。
旁白：你的貢獻不會因為沒有選擇愛情就縮小。
旁白：最後一次會面的內容，等待你親口決定。
⟦SET|c16_fact⟧
⟦MG|g_toward_you_with_earth_v1_c16_1|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜終點之前的暖燈的行動意圖
#### A｜向對方表達自己願意經營的具體日常
旁白：對話圍繞可實行的安排展開，雙方仍能提出不同意見。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5ZCR5a-55pa56KGo6L6-6Ieq5bex5oS_5oSP57uP6JCl55qE5YW35L2T5pel5bi4,c16s03_a⟧
#### B｜表達自己的獨立計劃與邊界
旁白：獨立計劃獲得明確空間，友誼與合作按雙方意願繼續。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~6KGo6L6-6Ieq5bex55qE54us56uL6K6h5YiS5LiO6L6555WM⟧
# ·

# SCENE｜地球繼續向前
⟦BG|bg_c16s04|%E5%9C%B0%E7%90%83%E7%B9%BC%E7%BA%8C%E5%90%91%E5%89%8D⟧
⟦TIME|%E5%8F%88%E4%B8%80%E5%80%8B%E6%9C%88%E5%BE%8C⟧
⟦IF|c16s03_a⟧
旁白：對話圍繞可實行的安排展開，雙方仍能提出不同意見。
⟦ELSE⟧
旁白：獨立計劃獲得明確空間，友誼與合作按雙方意願繼續。
⟦/IF⟧
旁白：輪值鈴響過，世界沒有給愛情發佈最後通牒。
旁白：你不必把自己變成誰的獎勵，也不必獨自扛住所有未來。
旁白：有人與你同行，是因為你們願意，不是因為地球需要。
旁白：下一次遠行，下一頓晚飯，下一項研究，都還來得及討論。
旁白：窗外，地球沿著修正後的航向緩緩前進。
旁白：而你，擁有決定自己走向何處的時間。
⟦MG|g_toward_you_with_earth_v1_c16_2|可跳過的現場證據核對；不影響關係選擇⟧
# CHOICE｜地球繼續向前的行動意圖
#### A｜保留今天約定的生活方向
旁白：約定以雙方實際同意的內容保留，未來仍可溝通修改。
⟦OPT|A|set:authored~toward-you-with-earth-v1,intent~5L-d55WZ5LuK5aSp57qm5a6a55qE55Sf5rS75pa55ZCR,c16s04_a⟧
#### B｜為未來留白，先過好今天
旁白：故事在完整的當下結束，沒有把留白當成失敗。
⟦OPT|B|set:authored~toward-you-with-earth-v1,intent~5Li65pyq5p2l55WZ55m977yM5YWI6L-H5aW95LuK5aSp⟧
# ·

⟦IF|c16_fact⟧
⟦/IF⟧


⟦IF|relationship_lu⟧
旁白：埃裡克如約下班，身上沒有響個不停的任務終端。
埃里克：“我想跟你過日子。輪班、爭執、想一個人待著，都算。”
旁白：你們已分別明確願意建立關係，並商量好各自的工作與住處。
埃里克：“以後擔心你的時候，我會先說，不會先替你決定。”
旁白：他停在你願意的距離裡，等你決定是否靠近。
⟦/IF⟧

⟦IF|relationship_pei⟧
旁白：朱利安把晚餐裡的胡蘿蔔挑得很認真，最後承認自己並不喜歡。
朱利安：“不是所有偏好都要有理論支持。”
旁白：你們已分別確認戀愛意願，工作評審繼續由獨立團隊主持。
朱利安：“今晚沒有待驗證的結論。只有我想和你多待一會兒。”
旁白：他把終端放遠，你們終於可以慢慢吃完一頓飯。
⟦/IF⟧

⟦IF|relationship_jiang⟧
旁白：拉斐爾把車停在合規車位，步行來接你下班。
拉斐尔：“今天不坐我的副駕駛。你說去哪兒，我們一起走。”
旁白：你們已分別確認戀愛意願，也談好不能總由一個人等候。
拉斐尔：“你講研究，我講路。聽不懂的時候，就多問一句。”
旁白：他伸出手，停在半途，等待你願不願意回應。
⟦/IF⟧

⟦IF|relationship_slow⟧
旁白：你清楚說明還想慢慢了解，不承諾排他，也不要求誰原地等候。
旁白：願意繼續來往的人留下各自的邊界，不願等待的人也得到尊重。
旁白：下一次見面可以只是吃飯。你不需要在飯前決定一生。
⟦/IF⟧

⟦IF|relationship_solo⟧
旁白：你明確結束了追求，新的生活安排已由自己決定。
旁白：三位同行者接受邊界，友誼和合作不再附帶等待你回心轉意的條件。
旁白：新課題、休假、遠行，或者先給自己做頓飯，都是完整的未來。
⟦/IF⟧

旁白：遠處的燈亮著，新的生活從今晚繼續。
