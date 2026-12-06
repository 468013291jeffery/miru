# 王冠的最後誓言
⟦CHAR|凯兰|m|26|m1|王儲；修鍾與誓約調查|26歲的王儲，公開場合措辭嚴謹，私下更剋制。喜歡修鍾、苦茶和手抄筆記；重視責任，也必須學習接受獨立判斷與公共監督。|%E5%87%B1%E8%98%AD⟧
⟦CHAR|罗温|m|27|m1|禁衛統領；程序與安全|27歲的禁衛統領，表達簡潔，重程序與安全。休息時喜歡烘焙，工作中需要不斷分辨忠誠與職責的對象。|%E7%BE%85%E6%BA%AB⟧
⟦CHAR|埃莉拉|f|30|f1|平民議會代表；證詞與政策|30歲的平民議會代表，重具體證據與政策落地。願意支持可問責的改革，也會直接提出反對意見。|%E5%9F%83%E8%8E%89%E6%8B%89⟧
⟦CHAR|马雷克|m|51|m1|攝政顧問；宮廷議事|51歲的攝政顧問，措辭客套，擅長議事與政治迂迴。擔憂制度崩塌，也需要為自己的程序選擇與隱瞞承擔責任。|%E9%A6%AC%E9%9B%B7%E5%85%8B⟧
⟦CHAR|礼官|m||m1|典禮禮官；現場禮制|典禮禮官；現場禮制|%E7%A6%AE%E5%AE%98⟧
⟦CHAR|档案管理员|m||m1|檔案管理員；卷宗與交接|檔案管理員；卷宗與交接|%E6%AA%94%E6%A1%88%E7%AE%A1%E7%90%86%E5%93%A1⟧
⟦CHAR|西境长老|m||m1|西境長老；古誓見證|西境長老；古誓見證|%E8%A5%BF%E5%A2%83%E9%95%B7%E8%80%81⟧
⟦CHAR|莱昂王子|m||m1|百年前的王子；只通過歷史文書出現|百年前的王子；只通過歷史文書出現|%E8%90%8A%E6%98%82%E7%8E%8B%E5%AD%90⟧
# CHAPTER 1｜王冠之前
⟦ORIENT|bg⟧
⟦SET|cast_all⟧
⟦SET|native_v2,authored~c175_crown⟧
⟦GOAL|確認記錄員的發言依據，並決定如何提交典禮上的誓文疑點|確認記錄員的發言依據，並決定如何提交典禮上的誓文疑點⟧
⟦DONE|say|就已經發生的本章事件提出明確行動、邊界或暫緩安排|表達本章判斷|可以先澄清疑點，暫緩也是有效表達。⟧
⟦DONE|flag|c175_ch01_fact|完成本章事實交接|請先核對本章已經出現的訊息。⟧
# SCENE｜典禮失序
⟦BG|BG_001|%E5%85%B8%E7%A6%AE%E5%A4%B1%E5%BA%8F⟧
⟦SET|c175_scene~SCN_01_01⟧
旁白：艾林多王國的加冕大典正在進行。整座大殿浸在燭火與彩繪玻璃濾下的微光之中。
旁白：按照千年來的禮制，順位王儲凱蘭應當屈膝下跪，向王冠宣誓繼位，誓詞會經由王冠魔法刻印，綁定下一任君主的義務。 然而，凱蘭站定原地，脊背挺直，沒有屈膝。
旁白：細碎的竊竊私語如同漣漪迅速席捲整片貴族席位。他側過身，目光越過滿殿驚愕的貴族，直直落在側臺，你的位置。
凯兰：記錄員，你方才在卷宗上發現的異字。在這裡，說出你的看法。
旁白：身旁的宮廷首席禮官臉色驟然鐵青，兩名銀甲禁衛上前一步，靴底敲擊大理石地面發出沉悶聲響，意圖將你驅離側臺。你手邊攤開兩份誓約抄稿：一份是典禮當眾宣讀版本，一份是庫房調取的歸檔舊稿。
⟦CG|CG_001|典禮失序⟧
⟦MG|g_crown_01_1|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在典禮失序，你準備怎樣處理？
#### A｜以記錄員身份當眾指出兩份誓文的差異，並接受凱蘭的程序協助
⟦OPT|A|set:authored~c175_crown,intent~5Lul6K6w5b2V5ZGY6Lqr5Lu95b2T5LyX5oyH5Ye65Lik5Lu96KqT5paH55qE5beu5byC77yM5bm25o6l5Y-X5Yev5YWw55qE56iL5bqP5Y2P5Yqp,c175_pick~SCN_01_01~A⟧
#### B｜請凱蘭暫緩介入，依職業權限獨立申辯並提交比對依據
⟦OPT|B|set:authored~c175_crown,intent~6K-35Yev5YWw5pqC57yT5LuL5YWl77yM5L6d6IGM5Lia5p2D6ZmQ54us56uL55Sz6L6p5bm25o-Q5Lqk5q-U5a-55L6d5o2u,c175_pick~SCN_01_01~B⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_01_01⟧

# SCENE｜誰有權發言
⟦BG|BG_002|%E8%AA%B0%E6%9C%89%E6%AC%8A%E7%99%BC%E8%A8%80⟧
⟦SET|c175_scene~SCN_01_02⟧
礼官：記錄員，你的職責僅僅是謄寫、留存文書，大典之上，你沒有質詢誓約的權限！這是歷代流傳的典禮規制。
凯兰：權限來自誓約條文本身。讓她把憑證講完。
凯兰：剝奪記錄員陳述文書疑點的權利，本身就違背誓約。
旁白：周遭貴族議論聲更大，一部分貴族低聲附和禮官，少數人抱持觀望態度。現在，你可以出示你剛剛比對完成的誓文抄本，辨析法律文本上的用詞差異。
旁白：無論你選擇公開質詢或是暫時緘默，今天大殿之上發生的一切已經被在場見證者看在眼裡。宮廷侍從已經將今日變故記入大典臨時記事簿。
⟦MG|g_crown_01_2|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在誰有權發言，你準備怎樣處理？
#### A｜拿出抄本，逐條宣讀誓約原文的用詞差別，展示紙面刮擦留下的物理痕跡
⟦OPT|A|set:authored~c175_crown,intent~5ou_5Ye65oqE5pys77yM6YCQ5p2h5a6j6K-76KqT57qm5Y6f5paH55qE55So6K-N5beu5Yir77yM5bGV56S657q46Z2i5Yiu5pOm55WZ5LiL55qE54mp55CG55eV6L-5,c175_pick~SCN_01_02~A⟧
#### B｜質疑流程：要求調取上一版存檔誓約進行現場比對，請求安排文書侍從取卷宗
⟦OPT|B|set:authored~c175_crown,intent~6LSo55aR5rWB56iL77ya6KaB5rGC6LCD5Y-W5LiK5LiA54mI5a2Y5qGj6KqT57qm6L-b6KGM546w5Zy65q-U5a-577yM6K-35rGC5a6J5o6S5paH5Lmm5L6N5LuO5Y-W5Y235a6X,c175_pick~SCN_01_02~B⟧
#### C｜保持沉默，不繼續當眾爭辯，只將抄本收好，保留證據
⟦OPT|C|set:authored~c175_crown,intent~5L-d5oyB5rKJ6buY77yM5LiN57un57ut5b2T5LyX5LqJ6L6p77yM5Y-q5bCG5oqE5pys5pS25aW977yM5L-d55WZ6K-B5o2u,c175_pick~SCN_01_02~C⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_01_02⟧

# SCENE｜迴廊流言
⟦BG|BG_003|%E8%BF%B4%E5%BB%8A%E6%B5%81%E8%A8%80⟧
⟦SET|c175_scene~SCN_01_03⟧
旁白：加冕儀式被迫暫時中止。典禮內部需要貴族議事商議接下來流程。
旁白：你走到迴廊稍作喘息，凱蘭獨自追了出來。他褪去一部分儀式上的緊繃，但神情帶著濃重疲憊。
旁白：幾名路過的貴族侍從刻意放慢腳步，偷聽你們的對話。
凯兰：我察覺到誓約有問題，但我並不知道全部真相。舊王冠魔法牽扯甚廣，貿然掀動，有可能牽動四領地安定。
凯兰：我不能向你保證一切都會平安落幕。
# CHOICE｜在迴廊流言，你準備怎樣處理？
#### A｜私下追問凱蘭，詢問他懷疑的線索，追問他最早察覺到異常的時機
⟦OPT|A|set:authored~c175_crown,intent~56eB5LiL6L-96Zeu5Yev5YWw77yM6K-i6Zeu5LuW5oCA55aR55qE57q_57Si77yM6L-96Zeu5LuW5pyA5pep5a-f6KeJ5Yiw5byC5bi455qE5pe25py6,c175_pick~SCN_01_03~A⟧
#### B｜拒絕私下談話，轉身跟隨侍從離開，去找禁衛統領羅溫瞭解檔案交接
⟦OPT|B|set:authored~c175_crown,intent~5ouS57ud56eB5LiL6LCI6K-d77yM6L2s6Lqr6Lef6ZqP5L6N5LuO56a75byA77yM5Y675om-56aB5Y2r57uf6aKG572X5rip5LqG6Kej5qGj5qGI5Lqk5o6l,c175_pick~SCN_01_03~B⟧
#### C｜只做職業層面的簡短交流，交換文書編號訊息，結束對話離開回廊
⟦OPT|C|set:authored~c175_crown,intent~5Y-q5YGa6IGM5Lia5bGC6Z2i55qE566A55-t5Lqk5rWB77yM5Lqk5o2i5paH5Lmm57yW5Y-35L-h5oGv77yM57uT5p2f5a-56K-d56a75byA5Zue5buK,c175_pick~SCN_01_03~C⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_01_03⟧
⟦SET|c175_ch01_fact⟧

# CHAPTER 2｜王冠之前
⟦GOAL|核對誓文塗改，說明與王儲合作或保持獨立的條件|核對誓文塗改，說明與王儲合作或保持獨立的條件⟧
⟦DONE|say|就已經發生的本章事件提出明確行動、邊界或暫緩安排|表達本章判斷|可以先澄清疑點，暫緩也是有效表達。⟧
⟦DONE|flag|c175_ch02_fact|完成本章事實交接|請先核對本章已經出現的訊息。⟧
# SCENE｜第一道塗改
⟦BG|BG_004|%E7%AC%AC%E4%B8%80%E9%81%93%E5%A1%97%E6%94%B9⟧
⟦SET|c175_scene~SCN_02_01⟧
旁白：你回到抄錄室，關上屋門隔絕外界迴廊的流言。你重新攤開多份版本的誓約。
旁白：你逐行比對字跡，在一處條款末尾，發現一處刻意刮刀刮除塗改的痕跡。一個人名被人為抹掉，只餘下淺淺紙面上凹陷刮痕。
旁白：你確認，被抹去的是一名前代誓約記錄員的姓名。但是，這個人為什麼會出現在繼位王冠誓約之中，目前沒有任何線索。
旁白：你把勘查的物理痕跡記錄寫入個人筆記存入
⟦MG|g_crown_02_1|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在第一道塗改，你準備怎樣處理？
#### A｜仔細比對，標記塗改痕跡，記錄下殘留筆畫，嘗試復原被刪去的名字片段
⟦OPT|A|set:authored~c175_crown,intent~5LuU57uG5q-U5a-577yM5qCH6K6w5raC5pS555eV6L-577yM6K6w5b2V5LiL5q6L55WZ56yU55S777yM5bCd6K-V5aSN5Y6f6KKr5Yig5Y6755qE5ZCN5a2X54mH5q61,c175_pick~SCN_02_01~A⟧
#### B｜暫時放下疑點，優先整理大典事件的官方記錄，完成本職工作
⟦OPT|B|set:authored~c175_crown,intent~5pqC5pe25pS-5LiL55aR54K577yM5LyY5YWI5pW055CG5aSn5YW45LqL5Lu255qE5a6Y5pa56K6w5b2V77yM5a6M5oiQ5pys6IGM5bel5L2c,c175_pick~SCN_02_01~B⟧
#### C｜如果凱蘭在場，可以向他展示這份塗改過的副本，交換觀察結論
⟦OPT|C|set:authored~c175_crown,intent~5aaC5p6c5Yev5YWw5Zyo5Zy677yM5Y-v5Lul5ZCR5LuW5bGV56S66L-Z5Lu95raC5pS56L-H55qE5Ymv5pys77yM5Lqk5o2i6KeC5a-f57uT6K66,c175_pick~SCN_02_01~C⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_02_01⟧

# SCENE｜外來的壓力
⟦BG|BG_005|%E5%A4%96%E4%BE%86%E7%9A%84%E5%A3%93%E5%8A%9B⟧
⟦SET|c175_scene~SCN_02_02⟧
旁白：夜色降臨。宮廷各方已經注意到你的發現。
旁白：抄錄室外傳來敲門聲，先後兩撥訪客。先是攝政顧問馬雷克派遣的文書官前來，試圖取回全部誓約副本；之後凱蘭才抵達門口。
⟦MG|g_crown_02_2|可跳過的現場核對；不代替正式判斷和親密同意⟧
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_02_02⟧

# SCENE｜留在局內
⟦BG|BG_006|%E7%95%99%E5%9C%A8%E5%B1%80%E5%85%A7⟧
⟦SET|c175_scene~SCN_02_03⟧
旁白：宮廷已經注意到你的發現，繼續追查這件事，會承擔未知的風險。凱蘭來到記錄室門口，向你拋出合作的邀請。
旁白：他清楚，捲入這件事，對你一個沒有貴族庇護的記錄員而言代價沉重。
# CHOICE｜在留在局內，你準備怎樣處理？
#### A｜接受調查合作的邀請，保留誓約副本，明確申明你保有獨立判斷權利
⟦OPT|A|set:authored~c175_crown,intent~5o6l5Y-X6LCD5p-l5ZCI5L2c55qE6YKA6K-377yM5L-d55WZ6KqT57qm5Ymv5pys77yM5piO56Gu55Sz5piO5L2g5L-d5pyJ54us56uL5Yik5pat5p2D5Yip,c175_pick~SCN_02_03~A⟧
#### B｜不接受合作，但保留副本，選擇獨立開展調查，不依附王儲權限
⟦OPT|B|set:authored~c175_crown,intent~5LiN5o6l5Y-X5ZCI5L2c77yM5L2G5L-d55WZ5Ymv5pys77yM6YCJ5oup54us56uL5byA5bGV6LCD5p-l77yM5LiN5L6d6ZmE546L5YKo5p2D6ZmQ,c175_pick~SCN_02_03~B⟧
#### C｜拒絕捲入這件事，將副本上交歸檔，不再深究整件疑案
⟦OPT|C|set:authored~c175_crown,intent~5ouS57ud5Y235YWl6L-Z5Lu25LqL77yM5bCG5Ymv5pys5LiK5Lqk5b2S5qGj77yM5LiN5YaN5rex56m25pW05Lu255aR5qGI,c175_pick~SCN_02_03~C⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_02_03⟧
⟦SET|c175_ch02_fact⟧

# CHAPTER 3｜被刪掉的名字
⟦GOAL|確認缺失檔案與證人能公開的範圍|確認缺失檔案與證人能公開的範圍⟧
⟦DONE|say|就已經發生的本章事件提出明確行動、邊界或暫緩安排|表達本章判斷|可以先澄清疑點，暫緩也是有效表達。⟧
⟦DONE|flag|c175_ch03_fact|完成本章事實交接|請先核對本章已經出現的訊息。⟧
# SCENE｜舊檔案的空位
⟦BG|BG_007|%E8%88%8A%E6%AA%94%E6%A1%88%E7%9A%84%E7%A9%BA%E4%BD%8D⟧
⟦SET|c175_scene~SCN_03_01⟧
旁白：你來到王室檔案庫，想要調取那位被抹除名字的前代記錄員完整卷宗。按照索引編號尋找，對應的存放位置只剩下空位。
旁白：不是自然蟲蛀破損，卷宗是被人為抽走。年老的檔案管理員守在這裡數十年，熟悉全部檔案流轉規則。
档案管理员：那份卷宗，數月前就被人調走了。調閱記錄有登記，但是登記簽名，被人用特殊藥劑消去。
⟦MG|g_crown_03_1|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在舊檔案的空位，你準備怎樣處理？
#### A｜仔細查閱檔案出入登記冊，追查卷宗被何人取走，追問藥劑消去簽名是什麼宮廷手段
⟦OPT|A|set:authored~c175_crown,intent~5LuU57uG5p-l6ZiF5qGj5qGI5Ye65YWl55m76K6w5YaM77yM6L-95p-l5Y235a6X6KKr5L2V5Lq65Y-W6LWw77yM6L-96Zeu6I2v5YmC5raI5Y67562-5ZCN5piv5LuA5LmI5a6r5bu35omL5q61,c175_pick~SCN_03_01~A⟧
#### B｜尋找同一時期配套附屬抄本、備忘錄，尋找旁證材料
⟦OPT|B|set:authored~c175_crown,intent~5a-75om-5ZCM5LiA5pe25pyf6YWN5aWX6ZmE5bGe5oqE5pys44CB5aSH5b-Y5b2V77yM5a-75om-5peB6K-B5p2Q5paZ,c175_pick~SCN_03_01~B⟧
#### C｜如果凱蘭在場，可以請求他動用權限協助調取隱藏的調閱日誌副本
⟦OPT|C|set:authored~c175_crown,intent~5aaC5p6c5Yev5YWw5Zyo5Zy677yM5Y-v5Lul6K-35rGC5LuW5Yqo55So5p2D6ZmQ5Y2P5Yqp6LCD5Y-W6ZqQ6JeP55qE6LCD6ZiF5pel5b-X5Ymv5pys,c175_pick~SCN_03_01~C⟧
#### D｜向檔案管理員許諾保密，請他回憶當年這名記錄員相關的零碎往事
⟦OPT|D|set:authored~c175_crown,intent~5ZCR5qGj5qGI566h55CG5ZGY6K646K-65L-d5a-G77yM6K-35LuW5Zue5b-G5b2T5bm06L-Z5ZCN6K6w5b2V5ZGY55u45YWz55qE6Zu256KO5b6A5LqL,c175_pick~SCN_03_01~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_03_01⟧

# SCENE｜王城街巷的岔路
⟦BG|BG_008|%E7%8E%8B%E5%9F%8E%E8%A1%97%E5%B7%B7%E7%9A%84%E5%B2%94%E8%B7%AF⟧
⟦SET|c175_scene~SCN_03_02⟧
旁白：王宮檔案線索中斷。工坊街分成三條岔路，不同地點可以接觸到不一樣的民間記憶。
旁白：民間世代流傳的口述記憶，也許會保存官方檔案刻意抹去的訊息。但在市井打聽宮廷舊事，很容易引來密探注意。
⟦MG|g_crown_03_2|可跳過的現場核對；不代替正式判斷和親密同意⟧
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_03_02⟧

# SCENE｜見證人的顧慮
⟦BG|BG_009|%E8%A6%8B%E8%AD%89%E4%BA%BA%E7%9A%84%E9%A1%A7%E6%85%AE⟧
⟦SET|c175_scene~SCN_03_03⟧
旁白：你找到了一名聽過前代記錄員故事的平民證人。他年輕時，曾經和那名記錄員有過一面之交。
旁白：但公開站出來作證，密探會找上門，他的小店、家人都會遭受牽連。他並不願意直接站到王宮面前。
# CHOICE｜在見證人的顧慮，你準備怎樣處理？
#### A｜盡力說服對方公開出面作證，向他說明可以提供王宮層面安全保證
⟦OPT|A|set:authored~c175_crown,intent~5bC95Yqb6K-05pyN5a-55pa55YWs5byA5Ye66Z2i5L2c6K-B77yM5ZCR5LuW6K-05piO5Y-v5Lul5o-Q5L6b546L5a6r5bGC6Z2i5a6J5YWo5L-d6K-B,c175_pick~SCN_03_03~A⟧
#### B｜接受對方的顧慮，只做匿名筆錄，絕不洩露證人身份，只引用證詞內容
⟦OPT|B|set:authored~c175_crown,intent~5o6l5Y-X5a-55pa555qE6aG-6JmR77yM5Y-q5YGa5Yy_5ZCN56yU5b2V77yM57ud5LiN5rOE6Zyy6K-B5Lq66Lqr5Lu977yM5Y-q5byV55So6K-B6K-N5YaF5a65,c175_pick~SCN_03_03~B⟧
#### C｜尊重對方的選擇，不再追問，放棄這條證詞
⟦OPT|C|set:authored~c175_crown,intent~5bCK6YeN5a-55pa555qE6YCJ5oup77yM5LiN5YaN6L-96Zeu77yM5pS-5byD6L-Z5p2h6K-B6K-N,c175_pick~SCN_03_03~C⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_03_03⟧
⟦SET|c175_ch03_fact⟧

# CHAPTER 4｜被刪掉的名字
⟦GOAL|區分原件、抄本與口述，確定證據保管和下一步調查|區分原件、抄本與口述，確定證據保管和下一步調查⟧
⟦DONE|say|就已經發生的本章事件提出明確行動、邊界或暫緩安排|表達本章判斷|可以先澄清疑點，暫緩也是有效表達。⟧
⟦DONE|flag|c175_ch04_fact|完成本章事實交接|請先核對本章已經出現的訊息。⟧
# SCENE｜證據由誰保管
⟦BG|BG_010|%E8%AD%89%E6%93%9A%E7%94%B1%E8%AA%B0%E4%BF%9D%E7%AE%A1⟧
⟦SET|c175_scene~SCN_04_01⟧
旁白：此刻來到證據由誰保管。王宮記錄室長桌；黃昏天光透過窄窗；燭火已經點燃；你手上握有拼湊得到的殘缺證據抄本、民間口述筆錄；凱蘭可以到場，也可以不在場，取決於你上一章選擇；桌面散落從民間帶回的文書殘片
⟦MG|g_crown_04_1|可跳過的現場核對；不代替正式判斷和親密同意⟧
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_04_01⟧

# SCENE｜檔案碎片的拼圖
⟦BG|BG_011|%E6%AA%94%E6%A1%88%E7%A2%8E%E7%89%87%E7%9A%84%E6%8B%BC%E5%9C%96⟧
⟦SET|c175_scene~SCN_04_02⟧
旁白：回到你的私人居所。這是不受宮廷各方監視的安全空間。
旁白：你鋪開全部蒐集來的線索碎片，嘗試拼合真相。你已經可以復原出被刪除的記錄員姓名，但是關於王冠代價秘密轉嫁的真相依舊被掩蓋在白紙之後。
⟦MG|g_crown_04_2|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在檔案碎片的拼圖，你準備怎樣處理？
#### A｜獨自完整復盤全部線索，寫完下一步調查方向清單
⟦OPT|A|set:authored~c175_crown,intent~54us6Ieq5a6M5pW05aSN55uY5YWo6YOo57q_57Si77yM5YaZ5a6M5LiL5LiA5q2l6LCD5p-l5pa55ZCR5riF5Y2V,c175_pick~SCN_04_02~A⟧
#### B｜發送消息邀約凱蘭過來共同復盤線索，交換彼此掌握情報
⟦OPT|B|set:authored~c175_crown,intent~5Y-R6YCB5raI5oGv6YKA57qm5Yev5YWw6L-H5p2l5YWx5ZCM5aSN55uY57q_57Si77yM5Lqk5o2i5b285q2k5o6M5o-h5oOF5oql,c175_pick~SCN_04_02~B⟧
#### C｜身心疲憊，先休息，暫緩調查行動，擱置線索到翌日
⟦OPT|C|set:authored~c175_crown,intent~6Lqr5b-D55ay5oOr77yM5YWI5LyR5oGv77yM5pqC57yT6LCD5p-l6KGM5Yqo77yM5pCB572u57q_57Si5Yiw57-M5pel,c175_pick~SCN_04_02~C⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_04_02⟧

# SCENE｜深夜的警告
⟦BG|BG_012|%E6%B7%B1%E5%A4%9C%E7%9A%84%E8%AD%A6%E5%91%8A⟧
⟦SET|c175_scene~SCN_04_03⟧
旁白：夜深，就在你整理完線索之後。窗沿被輕輕叩響。
旁白：一名匿名的平民信使，受你白天接觸過的工坊居民委託，送來一張匿名紙條。紙條上面簡短警示：不要過度追查舊記錄員的往事，會招來災禍。
旁白：信使放下紙條就迅速消失在夜色，不留身份。
旁白：這是第一次直接來自暗處的無聲警告，預示你的調查已經觸動某些人的利益。
# CHOICE｜在深夜的警告，你準備怎樣處理？
#### A｜仔細研讀紙條，保存紙條物證，加入你的線索材料；
⟦OPT|A|set:authored~c175_crown,intent~5LuU57uG56CU6K-757q45p2h77yM5L-d5a2Y57q45p2h54mp6K-B77yM5Yqg5YWl5L2g55qE57q_57Si5p2Q5paZ77yb,c175_pick~SCN_04_03~A⟧
#### B｜認為只是普通恐嚇，不予重視，丟棄紙條；
⟦OPT|B|set:authored~c175_crown,intent~6K6k5Li65Y-q5piv5pmu6YCa5oGQ5ZCT77yM5LiN5LqI6YeN6KeG77yM5Lii5byD57q45p2h77yb,c175_pick~SCN_04_03~B⟧
#### C｜立刻檢查住處門窗，確認是否被人監視；
⟦OPT|C|set:authored~c175_crown,intent~56uL5Yi75qOA5p-l5L2P5aSE6Zeo56qX77yM56Gu6K6k5piv5ZCm6KKr5Lq655uR6KeG77yb,c175_pick~SCN_04_03~C⟧
#### D｜如果凱蘭在此處，將匿名警告紙條展示給他，交換看法。
⟦OPT|D|set:authored~c175_crown,intent~5aaC5p6c5Yev5YWw5Zyo5q2k5aSE77yM5bCG5Yy_5ZCN6K2m5ZGK57q45p2h5bGV56S657uZ5LuW77yM5Lqk5o2i55yL5rOV44CC,c175_pick~SCN_04_03~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_04_03⟧
⟦SET|c175_ch04_fact⟧

# CHAPTER 5｜鐘樓的秘密
⟦GOAL|核對鐘樓舊圖與機械誤差的記錄方式|核對鐘樓舊圖與機械誤差的記錄方式⟧
⟦DONE|say|就已經發生的本章事件提出明確行動、邊界或暫緩安排|表達本章判斷|可以先澄清疑點，暫緩也是有效表達。⟧
⟦DONE|flag|c175_ch05_fact|完成本章事實交接|請先核對本章已經出現的訊息。⟧
# SCENE｜壞掉的時鐘
⟦BG|BG_013|%E5%A3%9E%E6%8E%89%E7%9A%84%E6%99%82%E9%90%98⟧
⟦SET|c175_scene~SCN_05_01⟧
旁白：此刻來到壞掉的時鐘。王宮高聳鐘樓內部；巨大黃銅齒輪、連桿、鐘錶機械佈滿高大空間；陽光從鐘樓狹長豎窗斜切而入，光柱中漂浮灰塵；木製工作臺散落齒輪、銅螺絲、銼刀、潤滑油罐；巨大沉重鐘擺靜止懸垂半空；角落坐著年邁守鍾老人，整理維修工具；金屬和木頭混合氣味
凯兰：這座鐘記錄王城每一日的時辰。可很多時候，時間本身，並不公平。
凯兰：它記錄發生過的事，卻無法抹除那些被刻意抹去的人和傷痛。
⟦MG|g_crown_05_1|可跳過的現場核對；不代替正式判斷和親密同意⟧
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_05_01⟧

# SCENE｜牆裡舊圖
⟦BG|BG_014|%E7%89%86%E8%A3%A1%E8%88%8A%E5%9C%96⟧
⟦SET|c175_scene~SCN_05_02⟧
旁白：清理齒輪、檢修機械的過程之中，你們注意到牆面鬆動石磚。撬開之後，一卷被遺忘封存數十年的王宮舊地圖靜靜躺在夾層空洞。
旁白：圖紙詳細標記出早年王室密檔在王宮內完整轉運路徑，其中明確寫有：檔案會經由鐘樓夾層中轉。
⟦MG|g_crown_05_2|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在牆裡舊圖，你準備怎樣處理？
#### A｜仔細研讀地圖，標記檔案流轉節點，完整抄寫關鍵路線
⟦OPT|A|set:authored~c175_crown,intent~5LuU57uG56CU6K-75Zyw5Zu-77yM5qCH6K6w5qGj5qGI5rWB6L2s6IqC54K577yM5a6M5pW05oqE5YaZ5YWz6ZSu6Lev57q_,c175_pick~SCN_05_02~A⟧
#### B｜和凱蘭一起比對地圖與你手上卷宗線索，互相提出疑問
⟦OPT|B|set:authored~c175_crown,intent~5ZKM5Yev5YWw5LiA6LW35q-U5a-55Zyw5Zu-5LiO5L2g5omL5LiK5Y235a6X57q_57Si77yM5LqS55u45o-Q5Ye655aR6Zeu,c175_pick~SCN_05_02~B⟧
#### C｜記錄圖紙訊息，收好原件，留待之後回到住處深度研究
⟦OPT|C|set:authored~c175_crown,intent~6K6w5b2V5Zu-57q45L-h5oGv77yM5pS25aW95Y6f5Lu277yM55WZ5b6F5LmL5ZCO5Zue5Yiw5L2P5aSE5rex5bqm56CU56m2,c175_pick~SCN_05_02~C⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_05_02⟧

# SCENE｜鐘擺與責任
⟦BG|BG_015|%E9%90%98%E6%93%BA%E8%88%87%E8%B2%AC%E4%BB%BB⟧
⟦SET|c175_scene~SCN_05_03⟧
旁白：鐘樓內部維修工作暫時告一段落。夕陽落下轉為暮色，你們來到露天陽臺。
旁白：站在王城最高處之一，凱蘭難得卸下王室的層層偽裝。他內心埋藏對決策失誤的深重恐懼，作為未來君主，他每一個選擇，都牽動成千上萬人命運。
⟦CG|CG_002|鐘擺與責任⟧
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_05_03⟧
⟦SET|c175_ch05_fact⟧

# CHAPTER 6｜鐘樓的秘密
⟦GOAL|處置檢修失誤，交接責任並明確後續聯絡邊界|處置檢修失誤，交接責任並明確後續聯絡邊界⟧
⟦DONE|say|就已經發生的本章事件提出明確行動、邊界或暫緩安排|表達本章判斷|可以先澄清疑點，暫緩也是有效表達。⟧
⟦DONE|flag|c175_ch06_fact|完成本章事實交接|請先核對本章已經出現的訊息。⟧
# SCENE｜一次小小失誤
⟦BG|BG_016|%E4%B8%80%E6%AC%A1%E5%B0%8F%E5%B0%8F%E5%A4%B1%E8%AA%A4⟧
⟦SET|c175_scene~SCN_06_01⟧
旁白：組裝修復零件時出現一處小小的人為失誤。鐘錶連桿部件卡滯。
旁白：凱蘭下意識想直接把故障全部處理妥當，跳過你的判斷，一口氣解決問題。
⟦MG|g_crown_06_1|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在一次小小失誤，你準備怎樣處理？
#### A｜默許，允許凱蘭全權處理本次故障，自己在一旁觀察學習
⟦OPT|A|set:authored~c175_crown,intent~6buY6K6477yM5YWB6K645Yev5YWw5YWo5p2D5aSE55CG5pys5qyh5pWF6Zqc77yM6Ieq5bex5Zyo5LiA5peB6KeC5a-f5a2m5Lmg,c175_pick~SCN_06_01~A⟧
#### B｜堅持由自己參與調整步驟，明確要求對方聽取你的判斷，共同解決故障
⟦OPT|B|set:authored~c175_crown,intent~5Z2a5oyB55Sx6Ieq5bex5Y-C5LiO6LCD5pW05q2l6aqk77yM5piO56Gu6KaB5rGC5a-55pa55ZCs5Y-W5L2g55qE5Yik5pat77yM5YWx5ZCM6Kej5Yaz5pWF6Zqc,c175_pick~SCN_06_01~B⟧
#### C｜直接暫停全部維修工作，就剛剛這件小事，討論處事方式與邊界問題
⟦OPT|C|set:authored~c175_crown,intent~55u05o6l5pqC5YGc5YWo6YOo57u05L-u5bel5L2c77yM5bCx5Yia5Yia6L-Z5Lu25bCP5LqL77yM6K6o6K665aSE5LqL5pa55byP5LiO6L6555WM6Zeu6aKY,c175_pick~SCN_06_01~C⟧
#### D｜呼叫守鍾老人前來，交由專業老者處理機械故障
⟦OPT|D|set:authored~c175_crown,intent~5ZG85Y-r5a6I6ZKf6ICB5Lq65YmN5p2l77yM5Lqk55Sx5LiT5Lia6ICB6ICF5aSE55CG5py65qKw5pWF6Zqc,c175_pick~SCN_06_01~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_06_01⟧

# SCENE｜夜色之下的思考
⟦BG|BG_017|%E5%A4%9C%E8%89%B2%E4%B9%8B%E4%B8%8B%E7%9A%84%E6%80%9D%E8%80%83⟧
⟦SET|c175_scene~SCN_06_02⟧
旁白：鐘樓的窗邊放著未合上的筆記。窗外王城燈火稀疏，剛才的機械檢修和誓約爭論還沒有得出統一結論。
⟦MG|g_crown_06_2|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在夜色之下的思考，你準備怎樣處理？
#### A｜停留較長片刻，和凱蘭一同眺望王城夜景，交換對當下調查局勢的看法
⟦OPT|A|set:authored~c175_crown,intent~5YGc55WZ6L6D6ZW_54mH5Yi777yM5ZKM5Yev5YWw5LiA5ZCM55y65pyb546L5Z-O5aSc5pmv77yM5Lqk5o2i5a-55b2T5LiL6LCD5p-l5bGA5Yq_55qE55yL5rOV,c175_pick~SCN_06_02~A⟧
#### B｜簡短道別，立刻離開鐘樓返回王宮記錄室繼續推進調查
⟦OPT|B|set:authored~c175_crown,intent~566A55-t6YGT5Yir77yM56uL5Yi756a75byA6ZKf5qW86L-U5Zue546L5a6r6K6w5b2V5a6k57un57ut5o6o6L-b6LCD5p-l,c175_pick~SCN_06_02~B⟧
#### C｜說完你的想法，獨自離開鐘樓，把凱蘭留在陽臺，自己先行返回
⟦OPT|C|set:authored~c175_crown,intent~6K-05a6M5L2g55qE5oOz5rOV77yM54us6Ieq56a75byA6ZKf5qW877yM5oqK5Yev5YWw55WZ5Zyo6Ziz5Y-w77yM6Ieq5bex5YWI6KGM6L-U5Zue,c175_pick~SCN_06_02~C⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_06_02⟧

# SCENE｜離開鐘樓之後
⟦BG|BG_018|%E9%9B%A2%E9%96%8B%E9%90%98%E6%A8%93%E4%B9%8B%E5%BE%8C⟧
⟦SET|c175_scene~SCN_06_03⟧
旁白：你們沿著盤旋石階一步步離開高聳鐘樓。今夜共同勞動、地圖線索、陽臺的交談已經成為真實共同記憶。
旁白：這份記憶不以戀愛作為前提，即便你們僅僅保持工作夥伴，記憶依舊生效。走到鐘樓底層出口，你們即將分開，各自回到住處。
# CHOICE｜在離開鐘樓之後，你準備怎樣處理？
#### A｜和凱蘭約定下一次會面的時間地點（工作性質邀約，非約會
⟦OPT|A|set:authored~c175_crown,intent~5ZKM5Yev5YWw57qm5a6a5LiL5LiA5qyh5Lya6Z2i55qE5pe26Ze05Zyw54K577yI5bel5L2c5oCn6LSo6YKA57qm77yM6Z2e57qm5Lya,c175_pick~SCN_06_03~A⟧
#### B｜不做任何約定，禮貌道別，之後依靠王宮公務流程再接觸
⟦OPT|B|set:authored~c175_crown,intent~5LiN5YGa5Lu75L2V57qm5a6a77yM56S86LKM6YGT5Yir77yM5LmL5ZCO5L6d6Z2g546L5a6r5YWs5Yqh5rWB56iL5YaN5o6l6Kem,c175_pick~SCN_06_03~B⟧
#### C｜臨別時，把你記錄的部分調查筆記，選擇性交付給他一部分
⟦OPT|C|set:authored~c175_crown,intent~5Li05Yir5pe277yM5oqK5L2g6K6w5b2V55qE6YOo5YiG6LCD5p-l56yU6K6w77yM6YCJ5oup5oCn5Lqk5LuY57uZ5LuW5LiA6YOo5YiG,c175_pick~SCN_06_03~C⟧
#### D｜提醒凱蘭，你會堅持保留獨立調查判斷，不會盲從他的想法
⟦OPT|D|set:authored~c175_crown,intent~5o-Q6YaS5Yev5YWw77yM5L2g5Lya5Z2a5oyB5L-d55WZ54us56uL6LCD5p-l5Yik5pat77yM5LiN5Lya55uy5LuO5LuW55qE5oOz5rOV,c175_pick~SCN_06_03~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_06_03⟧
⟦SET|c175_ch06_fact⟧

# CHAPTER 7｜第一份誓言
⟦GOAL|核對聽證資格，提出可向各方說明的調查立場|核對聽證資格，提出可向各方說明的調查立場⟧
⟦DONE|say|就已經發生的本章事件提出明確行動、邊界或暫緩安排|表達本章判斷|可以先澄清疑點，暫緩也是有效表達。⟧
⟦DONE|flag|c175_ch07_fact|完成本章事實交接|請先核對本章已經出現的訊息。⟧
# SCENE｜需要簽字的人
⟦BG|BG_019|%E9%9C%80%E8%A6%81%E7%B0%BD%E5%AD%97%E7%9A%84%E4%BA%BA⟧
⟦SET|c175_scene~SCN_07_01⟧
旁白：一份王室調查委任文書擺在你的面前。這份法律文件，會直接定義你接下來調查整件疑案的身份、權限、義務，以及你將要承擔的風險代價。
旁白：所有關鍵風險、限制、權力，全部寫在文書條文，選擇之前你有權逐條閱讀。不看條文直接簽字，你將揹負你未曾預見的責任。
⟦MG|g_crown_07_1|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在需要簽字的人，你準備怎樣處理？
#### A｜逐字完整閱讀全部委任條款，標記可疑條目，整理修改訴求
⟦OPT|A|set:authored~c175_crown,intent~6YCQ5a2X5a6M5pW06ZiF6K-75YWo6YOo5aeU5Lu75p2h5qy-77yM5qCH6K6w5Y-v55aR5p2h55uu77yM5pW055CG5L-u5pS56K-J5rGC,c175_pick~SCN_07_01~A⟧
#### B｜快速瀏覽，優先關注你能夠獲得的調查權限，忽略義務部分
⟦OPT|B|set:authored~c175_crown,intent~5b-r6YCf5rWP6KeI77yM5LyY5YWI5YWz5rOo5L2g6IO95aSf6I635b6X55qE6LCD5p-l5p2D6ZmQ77yM5b-955Wl5LmJ5Yqh6YOo5YiG,c175_pick~SCN_07_01~B⟧
#### C｜直接提出修改部分條款，不看完全文就和在場官員討論修訂訴求
⟦OPT|C|set:authored~c175_crown,intent~55u05o6l5o-Q5Ye65L-u5pS56YOo5YiG5p2h5qy-77yM5LiN55yL5a6M5YWo5paH5bCx5ZKM5Zyo5Zy65a6Y5ZGY6K6o6K665L-u6K6i6K-J5rGC,c175_pick~SCN_07_01~C⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_07_01⟧

# SCENE｜聽證會前的多方接觸
⟦BG|BG_020|%E8%81%BD%E8%AD%89%E6%9C%83%E5%89%8D%E7%9A%84%E5%A4%9A%E6%96%B9%E6%8E%A5%E8%A7%B8⟧
⟦SET|c175_scene~SCN_07_02⟧
旁白：正式臨時聽證開啟之前，你擁有一段緩衝時間。你可以分頭會見各方關鍵人物，交換情報，提前瞭解他們各自立場，為聽證做準備。
旁白：會見順序會改變後續聽證場上的輿論走向。
旁白：完成會見之後，進入聽證廳堂
⟦MG|g_crown_07_2|可跳過的現場核對；不代替正式判斷和親密同意⟧
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_07_02⟧

# SCENE｜議會的疑問
⟦BG|BG_021|%E8%AD%B0%E6%9C%83%E7%9A%84%E7%96%91%E5%95%8F⟧
⟦SET|c175_scene~SCN_07_03⟧
旁白：臨時聽證正式開啟。平民議會代表埃莉拉向你拋出尖銳質詢。
旁白：她不會因為王儲的看重就無條件信任你。她需要實實在在證據，她關心的是：你的立場究竟代表王室，還是代表普通人遭受的苦難。
埃莉拉：你手握調查權限，這份權力來自王室。那你要如何證明，你不會只為王室的利益說話？
埃莉拉：當王室利益和平民苦難衝突的時候，誰為普通人的苦難負責？
# CHOICE｜在議會的疑問，你準備怎樣處理？
#### A｜向埃莉拉完整展示你搜集全部證據與民間證詞筆記，主動承諾接受平民議會外部監督
⟦OPT|A|set:authored~c175_crown,intent~5ZCR5Z-D6I6J5ouJ5a6M5pW05bGV56S65L2g5pCc6ZuG5YWo6YOo6K-B5o2u5LiO5rCR6Ze06K-B6K-N56yU6K6w77yM5Li75Yqo5om_6K-65o6l5Y-X5bmz5rCR6K6u5Lya5aSW6YOo55uR552j,c175_pick~SCN_07_03~A⟧
#### B｜迴避尖銳立場問題，把討論焦點收縮到誓約文本疑點本身，不談立場
⟦OPT|B|set:authored~c175_crown,intent~5Zue6YG_5bCW6ZSQ56uL5Zy66Zeu6aKY77yM5oqK6K6o6K6654Sm54K55pS257yp5Yiw6KqT57qm5paH5pys55aR54K55pys6Lqr77yM5LiN6LCI56uL5Zy6,c175_pick~SCN_07_03~B⟧
#### C｜坦誠證據尚有缺口，提出需要更多時間蒐集補充證據，暫緩回答這份質詢
⟦OPT|C|set:authored~c175_crown,intent~5Z2m6K-a6K-B5o2u5bCa5pyJ57y65Y-j77yM5o-Q5Ye66ZyA6KaB5pu05aSa5pe26Ze05pCc6ZuG6KGl5YWF6K-B5o2u77yM5pqC57yT5Zue562U6L-Z5Lu96LSo6K-i,c175_pick~SCN_07_03~C⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_07_03⟧
⟦SET|c175_ch07_fact⟧

# CHAPTER 8｜第一份誓言
⟦GOAL|確認合作身份、查閱權限與不能讓渡的邊界|確認合作身份、查閱權限與不能讓渡的邊界⟧
⟦DONE|say|就已經發生的本章事件提出明確行動、邊界或暫緩安排|表達本章判斷|可以先澄清疑點，暫緩也是有效表達。⟧
⟦DONE|flag|c175_ch08_fact|完成本章事實交接|請先核對本章已經出現的訊息。⟧
# SCENE｜凱蘭伸出的手
⟦BG|BG_022|%E5%87%B1%E8%98%AD%E4%BC%B8%E5%87%BA%E7%9A%84%E6%89%8B⟧
⟦SET|c175_scene~SCN_08_01⟧
旁白：聽證中場短暫休會。凱蘭單獨和你談話。

⟦CG|CG_003|凱蘭伸出的手⟧
⟦MG|g_crown_08_1|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在凱蘭伸出的手，你準備怎樣處理？
#### A｜清晰提出你的明確邊界條件，完整講出底線，之後再考慮接受合作
⟦OPT|A|set:authored~c175_crown,intent~5riF5pmw5o-Q5Ye65L2g55qE5piO56Gu6L6555WM5p2h5Lu277yM5a6M5pW06K6y5Ye65bqV57q_77yM5LmL5ZCO5YaN6ICD6JmR5o6l5Y-X5ZCI5L2c,c175_pick~SCN_08_01~A⟧
#### B｜直接拒絕依附王儲體系，堅持保持完全獨立，不接受王室委任
⟦OPT|B|set:authored~c175_crown,intent~55u05o6l5ouS57ud5L6d6ZmE546L5YKo5L2T57O777yM5Z2a5oyB5L-d5oyB5a6M5YWo54us56uL77yM5LiN5o6l5Y-X546L5a6k5aeU5Lu7,c175_pick~SCN_08_01~B⟧
#### C｜暫時不給出答覆，表示你需要權衡，繼續觀望各方局勢
⟦OPT|C|set:authored~c175_crown,intent~5pqC5pe25LiN57uZ5Ye6562U5aSN77yM6KGo56S65L2g6ZyA6KaB5p2D6KGh77yM57un57ut6KeC5pyb5ZCE5pa55bGA5Yq_,c175_pick~SCN_08_01~C⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_08_01⟧

# SCENE｜第一份誓約
⟦BG|BG_023|%E7%AC%AC%E4%B8%80%E4%BB%BD%E8%AA%93%E7%B4%84⟧
⟦SET|c175_scene~SCN_08_02⟧
旁白：回到聽證大廳，來到三條重大分支選擇
⟦MG|g_crown_08_2|可跳過的現場核對；不代替正式判斷和親密同意⟧
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_08_02⟧

# SCENE｜簽字以後
⟦BG|BG_024|%E7%B0%BD%E5%AD%97%E4%BB%A5%E5%BE%8C⟧
⟦SET|c175_scene~SCN_08_03⟧
旁白：聽證落下帷幕。你已經確定自己在這場風波之中所處位置。
旁白：舊契約的冰山才剛剛露出一角，四領地之間積壓已久經濟、權力矛盾，正在等待爆發。
# CHOICE｜在簽字以後，你準備怎樣處理？
#### A｜去找禁衛統領羅溫同步你的最新決定，爭取安保層面的協助
⟦OPT|A|set:authored~c175_crown,intent~5Y675om-56aB5Y2r57uf6aKG572X5rip5ZCM5q2l5L2g55qE5pyA5paw5Yaz5a6a77yM5LqJ5Y-W5a6J5L-d5bGC6Z2i55qE5Y2P5Yqp,c175_pick~SCN_08_03~A⟧
#### B｜和埃莉拉交換訊息，對齊民間立場，建立民間證據傳遞渠道
⟦OPT|B|set:authored~c175_crown,intent~5ZKM5Z-D6I6J5ouJ5Lqk5o2i5L-h5oGv77yM5a-56b2Q5rCR6Ze056uL5Zy677yM5bu656uL5rCR6Ze06K-B5o2u5Lyg6YCS5rig6YGT,c175_pick~SCN_08_03~B⟧
#### C｜和凱蘭簡短復盤整場聽證，定下下一階段短期調查目標
⟦OPT|C|set:authored~c175_crown,intent~5ZKM5Yev5YWw566A55-t5aSN55uY5pW05Zy65ZCs6K-B77yM5a6a5LiL5LiL5LiA6Zi25q6155-t5pyf6LCD5p-l55uu5qCH,c175_pick~SCN_08_03~C⟧
#### D｜誰都不見，獨自離開王宮，回到住處梳理全部線索與未來計劃
⟦OPT|D|set:authored~c175_crown,intent~6LCB6YO95LiN6KeB77yM54us6Ieq56a75byA546L5a6r77yM5Zue5Yiw5L2P5aSE5qKz55CG5YWo6YOo57q_57Si5LiO5pyq5p2l6K6h5YiS,c175_pick~SCN_08_03~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_08_03⟧
⟦SET|c175_ch08_fact⟧

# CHAPTER 9｜領地來信
⟦GOAL|比較領地來信，核實可由商隊證詞支持的事實|比較領地來信，核實可由商隊證詞支持的事實⟧
⟦DONE|say|就已經發生的本章事件提出明確行動、邊界或暫緩安排|表達本章判斷|可以先澄清疑點，暫緩也是有效表達。⟧
⟦DONE|flag|c175_ch09_fact|完成本章事實交接|請先核對本章已經出現的訊息。⟧
# SCENE｜來自邊境的封函
⟦BG|BG_025|%E4%BE%86%E8%87%AA%E9%82%8A%E5%A2%83%E7%9A%84%E5%B0%81%E5%87%BD⟧
⟦SET|c175_scene~SCN_09_01⟧
旁白：你抵達收發室時，兩名領地信使正在低聲爭執。一人堅持所有內容必須經由攝政府審核；另一人認為地方疾苦不能被摘要刪減、隱瞞。
⟦MG|g_crown_09_1|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在來自邊境的封函，你準備怎樣處理？
#### A｜主動提出幫忙核驗信函，承諾妥善保管，不直接轉交攝政府
⟦OPT|A|set:authored~c175_crown,intent~5Li75Yqo5o-Q5Ye65biu5b-Z5qC46aqM5L-h5Ye977yM5om_6K-65aal5ZaE5L-d566h77yM5LiN55u05o6l6L2s5Lqk5pGE5pS_5bqc,c175_pick~SCN_09_01~A⟧
#### B｜提醒信使遵守王宮遞送制度，勸他們將全部信函交由攝政幕僚處理
⟦OPT|B|set:authored~c175_crown,intent~5o-Q6YaS5L-h5L2_6YG15a6I546L5a6r6YCS6YCB5Yi25bqm77yM5Yqd5LuW5Lus5bCG5YWo6YOo5L-h5Ye95Lqk55Sx5pGE5pS_5bmV5YOa5aSE55CG,c175_pick~SCN_09_01~B⟧
#### C｜單獨拉住願意冒險的北境信使，私下詢問私函裡面記錄了什麼
⟦OPT|C|set:authored~c175_crown,intent~5Y2V54us5ouJ5L2P5oS_5oSP5YaS6Zmp55qE5YyX5aKD5L-h5L2_77yM56eB5LiL6K-i6Zeu56eB5Ye96YeM6Z2i6K6w5b2V5LqG5LuA5LmI,c175_pick~SCN_09_01~C⟧
#### D｜先尋找凱蘭，把領地信函異動這件事同步給他，再做決定
⟦OPT|D|set:authored~c175_crown,intent~5YWI5a-75om-5Yev5YWw77yM5oqK6aKG5Zyw5L-h5Ye95byC5Yqo6L-Z5Lu25LqL5ZCM5q2l57uZ5LuW77yM5YaN5YGa5Yaz5a6a,c175_pick~SCN_09_01~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_09_01⟧

# SCENE｜兩套文本
⟦BG|BG_026|%E5%85%A9%E5%A5%97%E6%96%87%E6%9C%AC⟧
⟦SET|c175_scene~SCN_09_02⟧
旁白：如果你成功取得信使信任，他將北境的兩份文稿一併交給你。一眼就能看出巨大差別。
旁白：官方版本只寫礦場產出穩定、賦稅按期上繳；原始底稿密密麻麻記錄著礦場頻繁的傷病、停工，還有一條反覆出現的短句：每一次王冠誓約啟動，礦場裡就有人莫名染病、失去力氣。
旁白：這份底稿是第一個直接把王冠魔法的異常代價和領地普通人綁定在一起的證據。不同處理方式，會改變埃莉拉、馬雷克後續對你的態度
⟦MG|g_crown_09_2|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在兩套文本，你準備怎樣處理？
#### A｜完整整理差異清單，保留底稿作為物證，做好封存標記
⟦OPT|A|set:authored~c175_crown,intent~5a6M5pW05pW055CG5beu5byC5riF5Y2V77yM5L-d55WZ5bqV56i_5L2c5Li654mp6K-B77yM5YGa5aW95bCB5a2Y5qCH6K6w,c175_pick~SCN_09_02~A⟧
#### B｜只抄寫摘要，原件交還信使，避免自己持有敏感材料引火燒身
⟦OPT|B|set:authored~c175_crown,intent~5Y-q5oqE5YaZ5pGY6KaB77yM5Y6f5Lu25Lqk6L-Y5L-h5L2_77yM6YG_5YWN6Ieq5bex5oyB5pyJ5pWP5oSf5p2Q5paZ5byV54Gr54On6Lqr,c175_pick~SCN_09_02~B⟧
#### C｜聯繫埃莉拉，請平民議會安排專人抄錄底稿、保護地方證人
⟦OPT|C|set:authored~c175_crown,intent~6IGU57O75Z-D6I6J5ouJ77yM6K-35bmz5rCR6K6u5Lya5a6J5o6S5LiT5Lq65oqE5b2V5bqV56i_44CB5L-d5oqk5Zyw5pa56K-B5Lq6,c175_pick~SCN_09_02~C⟧
#### D｜直接把兩份文稿交給凱蘭，交由他判斷如何處理
⟦OPT|D|set:authored~c175_crown,intent~55u05o6l5oqK5Lik5Lu95paH56i_5Lqk57uZ5Yev5YWw77yM5Lqk55Sx5LuW5Yik5pat5aaC5L2V5aSE55CG,c175_pick~SCN_09_02~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_09_02⟧

# SCENE｜河灣的商隊證詞
⟦BG|BG_027|%E6%B2%B3%E7%81%A3%E7%9A%84%E5%95%86%E9%9A%8A%E8%AD%89%E8%A9%9E⟧
⟦SET|c175_scene~SCN_09_03⟧
旁白：河灣領地沒有提交書面底稿，但這支常年往返王城與河灣渡口的商隊管事，親眼見過多年前一次誓約生效之後的怪事：渡口負責登記誓約副本的地方文書，一夜之間衰弱臥床，之後檔案上他的名字慢慢消失。他不敢寫進公函，只願意口頭講述。
旁白：眼線就在不遠處，長時間私下交談風險很高，你需要斟酌提問順序，同時留意周遭。
# CHOICE｜在河灣的商隊證詞，你準備怎樣處理？
#### A｜快速、有條理地記錄口述證詞，做完筆錄之後請管事按指印確認
⟦OPT|A|set:authored~c175_crown,intent~5b-r6YCf44CB5pyJ5p2h55CG5Zyw6K6w5b2V5Y-j6L-w6K-B6K-N77yM5YGa5a6M56yU5b2V5LmL5ZCO6K-3566h5LqL5oyJ5oyH5Y2w56Gu6K6k,c175_pick~SCN_09_03~A⟧
#### B｜提醒管事風險，不做書面記錄，只把訊息記在自己私人筆記中
⟦OPT|B|set:authored~c175_crown,intent~5o-Q6YaS566h5LqL6aOO6Zmp77yM5LiN5YGa5Lmm6Z2i6K6w5b2V77yM5Y-q5oqK5L-h5oGv6K6w5Zyo6Ieq5bex56eB5Lq656yU6K6w5Lit,c175_pick~SCN_09_03~B⟧
#### C｜詢問管事是否願意後續在聽證會上匿名作證，和埃莉拉的證人保護渠道對接
⟦OPT|C|set:authored~c175_crown,intent~6K-i6Zeu566h5LqL5piv5ZCm5oS_5oSP5ZCO57ut5Zyo5ZCs6K-B5Lya5LiK5Yy_5ZCN5L2c6K-B77yM5ZKM5Z-D6I6J5ouJ55qE6K-B5Lq65L-d5oqk5rig6YGT5a-55o6l,c175_pick~SCN_09_03~C⟧
#### D｜話題淺嘗輒止，避免引起攝政眼線注意，結束談話
⟦OPT|D|set:authored~c175_crown,intent~6K-d6aKY5rWF5bCd6L6E5q2i77yM6YG_5YWN5byV6LW35pGE5pS_55y857q_5rOo5oSP77yM57uT5p2f6LCI6K-d,c175_pick~SCN_09_03~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_09_03⟧
⟦SET|c175_ch09_fact⟧

# CHAPTER 10｜領地來信
⟦GOAL|梳理四方訴求，決定是否接受西境的會面邀請|梳理四方訴求，決定是否接受西境的會面邀請⟧
⟦DONE|say|就已經發生的本章事件提出明確行動、邊界或暫緩安排|表達本章判斷|可以先澄清疑點，暫緩也是有效表達。⟧
⟦DONE|flag|c175_ch10_fact|完成本章事實交接|請先核對本章已經出現的訊息。⟧
# SCENE｜攝政的解釋
⟦BG|BG_028|%E6%94%9D%E6%94%BF%E7%9A%84%E8%A7%A3%E9%87%8B⟧
⟦SET|c175_scene~SCN_10_01⟧
旁白：馬雷克很快得知你接觸領地信使、拿到原始底稿這件事。他主動邀約你過來談話，提前準備好了一套邏輯自洽的說辭：領地動盪、糧荒、礦難、疫病都是地方治理本身的問題，和王冠誓約無關；信使是受到地方野心人士挑唆，刻意誇大災情，想要向王室索要更多免稅優待。
马雷克：記錄員，你正在把地方治理的弊病，強行安到王冠誓約頭上。一旦四領地相信魔法是災禍源頭，盟約鬆動，邊境紛爭立刻會死灰復燃。
马雷克：我們承擔不起秩序崩塌的代價。
旁白：無論你選擇對峙或是迂迴打探，馬雷克都會提高對你的警惕；他不會直接動用強制手段，但會收緊你調取王宮舊檔案的權限（
⟦MG|g_crown_10_1|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在攝政的解釋，你準備怎樣處理？
#### A｜出示兩份文稿的差異清單，質問他為什麼允許幕僚篡改領地上報原文
⟦OPT|A|set:authored~c175_crown,intent~5Ye656S65Lik5Lu95paH56i_55qE5beu5byC5riF5Y2V77yM6LSo6Zeu5LuW5Li65LuA5LmI5YWB6K645bmV5YOa56-h5pS56aKG5Zyw5LiK5oql5Y6f5paH,c175_pick~SCN_10_01~A⟧
#### B｜不直接對峙，向他詢問舊時代承誓制度、早年誓約代價的檔案存放位置
⟦OPT|B|set:authored~c175_crown,intent~5LiN55u05o6l5a-55bOZ77yM5ZCR5LuW6K-i6Zeu5pen5pe25Luj5om_6KqT5Yi25bqm44CB5pep5bm06KqT57qm5Luj5Lu355qE5qGj5qGI5a2Y5pS-5L2N572u,c175_pick~SCN_10_01~B⟧
#### C｜承認地方確實有治理難題，但提出應當分開調查，不預設結論
⟦OPT|C|set:authored~c175_crown,intent~5om_6K6k5Zyw5pa556Gu5a6e5pyJ5rK755CG6Zq-6aKY77yM5L2G5o-Q5Ye65bqU5b2T5YiG5byA6LCD5p-l77yM5LiN6aKE6K6-57uT6K66,c175_pick~SCN_10_01~C⟧
#### D｜不再繼續爭辯，起身告辭，保留證據不交給對方
⟦OPT|D|set:authored~c175_crown,intent~5LiN5YaN57un57ut5LqJ6L6p77yM6LW36Lqr5ZGK6L6e77yM5L-d55WZ6K-B5o2u5LiN5Lqk57uZ5a-55pa5,c175_pick~SCN_10_01~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_10_01⟧

# SCENE｜燈下梳理四方訴求
⟦BG|BG_029|%E7%87%88%E4%B8%8B%E6%A2%B3%E7%90%86%E5%9B%9B%E6%96%B9%E8%A8%B4%E6%B1%82⟧
⟦SET|c175_scene~SCN_10_02⟧
旁白：此刻來到燈下梳理四方訴求。你的私人住處；木桌鋪滿北境底稿、河灣商隊筆錄、西境山地、東海岸的公函摘抄；燭燈放在桌子中央；你可以在牆上的線索圖新增領地分支；壁爐小火靜靜燃燒；窗外王城夜色下沉；你可以獨自復盤，也可以等候其他人前來
⟦MG|g_crown_10_2|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在燈下梳理四方訴求，你準備怎樣處理？
#### A｜獨自完成全部梳理，寫完清單之後，決定優先調查哪一塊線索
⟦OPT|A|set:authored~c175_crown,intent~54us6Ieq5a6M5oiQ5YWo6YOo5qKz55CG77yM5YaZ5a6M5riF5Y2V5LmL5ZCO77yM5Yaz5a6a5LyY5YWI6LCD5p-l5ZOq5LiA5Z2X57q_57Si,c175_pick~SCN_10_02~A⟧
#### B｜邀約埃莉拉過來，一起對齊民間視角，規劃證人保護方案
⟦OPT|B|set:authored~c175_crown,intent~6YKA57qm5Z-D6I6J5ouJ6L-H5p2l77yM5LiA6LW35a-56b2Q5rCR6Ze06KeG6KeS77yM6KeE5YiS6K-B5Lq65L-d5oqk5pa55qGI,c175_pick~SCN_10_02~B⟧
#### C｜邀約凱蘭過來，共同評估哪些訴求可以先拿到議事廳討論
⟦OPT|C|set:authored~c175_crown,intent~6YKA57qm5Yev5YWw6L-H5p2l77yM5YWx5ZCM6K-E5Lyw5ZOq5Lqb6K-J5rGC5Y-v5Lul5YWI5ou_5Yiw6K6u5LqL5Y6F6K6o6K66,c175_pick~SCN_10_02~C⟧
#### D｜疲憊，擱置整理，先休息，明天再繼續
⟦OPT|D|set:authored~c175_crown,intent~55ay5oOr77yM5pCB572u5pW055CG77yM5YWI5LyR5oGv77yM5piO5aSp5YaN57un57ut,c175_pick~SCN_10_02~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_10_02⟧

# SCENE｜一封秘密邀約
⟦BG|BG_030|%E4%B8%80%E5%B0%81%E7%A7%98%E5%AF%86%E9%82%80%E7%B4%84⟧
⟦SET|c175_scene~SCN_10_03⟧
旁白：復盤接近尾聲時，你發現窗臺的匿名紙條。來自西境山地部族的聯絡人，他們不會主動進入王宮，邀請你秘密前往王城外圍的山地臨時營地見面。
旁白：他們手上保存著代代口傳的、關於王冠誓約最初訂立時的原始約定——那是和現在王宮執行版本完全不一樣的規則。
旁白：風險清晰：私自出城和部族會面，會被馬雷克派系定性為私下串聯領地，成為指控你煽動分裂的把柄。但這是目前唯一能拿到原始誓約條文的機會。
# CHOICE｜在一封秘密邀約，你準備怎樣處理？
#### A｜接受邀約，約定見面時間，同時想好如何規避王宮眼線
⟦OPT|A|set:authored~c175_crown,intent~5o6l5Y-X6YKA57qm77yM57qm5a6a6KeB6Z2i5pe26Ze077yM5ZCM5pe25oOz5aW95aaC5L2V6KeE6YG_546L5a6r55y857q_,c175_pick~SCN_10_03~A⟧
#### B｜拒絕邀約，回信請對方把文字材料匿名送到埃莉拉的平民議會據點
⟦OPT|B|set:authored~c175_crown,intent~5ouS57ud6YKA57qm77yM5Zue5L-h6K-35a-55pa55oqK5paH5a2X5p2Q5paZ5Yy_5ZCN6YCB5Yiw5Z-D6I6J5ouJ55qE5bmz5rCR6K6u5Lya5o2u54K5,c175_pick~SCN_10_03~B⟧
#### C｜把紙條交給凱蘭，和他商量要不要赴約、能否安排安保掩護
⟦OPT|C|set:authored~c175_crown,intent~5oqK57q45p2h5Lqk57uZ5Yev5YWw77yM5ZKM5LuW5ZWG6YeP6KaB5LiN6KaB6LW057qm44CB6IO95ZCm5a6J5o6S5a6J5L-d5o6p5oqk,c175_pick~SCN_10_03~C⟧
#### D｜保存紙條，但暫時不做答覆，繼續在王宮內部尋找別的線索
⟦OPT|D|set:authored~c175_crown,intent~5L-d5a2Y57q45p2h77yM5L2G5pqC5pe25LiN5YGa562U5aSN77yM57un57ut5Zyo546L5a6r5YaF6YOo5a-75om-5Yir55qE57q_57Si,c175_pick~SCN_10_03~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_10_03⟧
⟦SET|c175_ch10_fact⟧

# CHAPTER 11｜西境的古誓
⟦GOAL|核對西境古誓資料，區分當面見證與來件訊息|核對西境古誓資料，區分當面見證與來件訊息⟧
⟦DONE|say|就已經發生的本章事件提出明確行動、邊界或暫緩安排|表達本章判斷|可以先澄清疑點，暫緩也是有效表達。⟧
⟦DONE|flag|c175_ch11_fact|完成本章事實交接|請先核對本章已經出現的訊息。⟧
# SCENE｜出城的小路
⟦BG|BG_031|%E5%87%BA%E5%9F%8E%E7%9A%84%E5%B0%8F%E8%B7%AF⟧
⟦SET|c175_scene~SCN_11_01⟧
⟦IF|cr_camp_visit⟧
旁白：林間視線開闊，很容易被跟蹤。你必須決定行進方式、是否帶上同行人。
⟦ELSE⟧
旁白：據點收到西境來件：邀請函、石刻拓片和見證人名單分別裝袋。會面安排與材料核對可以分開決定。
⟦/IF⟧
⟦MG|g_crown_11_1|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在出城的小路，你準備怎樣處理？
#### A｜獨自前行，保持低調，儘量不引起注意
⟦OPT|A|set:authored~c175_crown,intent~54us6Ieq5YmN6KGM77yM5L-d5oyB5L2O6LCD77yM5bC96YeP5LiN5byV6LW35rOo5oSP,c175_pick~SCN_11_01~A⟧
#### B｜聯繫凱蘭，告知去向，邀請他一同前往西境營地
⟦OPT|B|set:authored~c175_crown,intent~6IGU57O75Yev5YWw77yM5ZGK55-l5Y675ZCR77yM6YKA6K-35LuW5LiA5ZCM5YmN5b6A6KW_5aKD6JCl5Zyw,c175_pick~SCN_11_01~B⟧
#### C｜找羅溫，請求他派遣可信、不會上報攝政府的禁衛暗中掩護
⟦OPT|C|set:authored~c175_crown,intent~5om-572X5rip77yM6K-35rGC5LuW5rS-6YGj5Y-v5L-h44CB5LiN5Lya5LiK5oql5pGE5pS_5bqc55qE56aB5Y2r5pqX5Lit5o6p5oqk,c175_pick~SCN_11_01~C⟧
#### D｜臨時放棄這次會面，折返王城，改用文書傳遞訊息
⟦OPT|D|set:authored~c175_crown,intent~5Li05pe25pS-5byD6L-Z5qyh5Lya6Z2i77yM5oqY6L-U546L5Z-O77yM5pS555So5paH5Lmm5Lyg6YCS5L-h5oGv,c175_pick~SCN_11_01~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_11_01⟧

# SCENE｜圖騰石板
⟦BG|BG_032|%E5%9C%96%E9%A8%B0%E7%9F%B3%E6%9D%BF⟧
⟦SET|c175_scene~SCN_11_02⟧
⟦IF|cr_camp_visit⟧
旁白：西境部族世代守護初代誓約的口述版本和這塊圖騰石刻。石刻不是文字，是一套符號敘事，對應王冠魔法最初的約定。
旁白：長老不會輕易向王城來的人開口，他會先觀察你的態度，判斷你是來奪取、審問，還是來求證真相。
旁白：你拿到古誓的核心內容：代價本屬於王族。這條訊息會永久改變你看待王冠魔法的框架
⟦ELSE⟧
旁白：石刻拓片標有拓印地點和時間。字跡清楚處可以逐字對照，磨損處仍留空，部族筆錄作為另一來源保存。
⟦/IF⟧
⟦MG|g_crown_11_2|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在圖騰石板，你準備怎樣處理？
#### A｜認真記錄符號對應的古誓內容，請求允許製作石板拓片帶走
⟦OPT|A|set:authored~c175_crown,intent~6K6k55yf6K6w5b2V56ym5Y-35a-55bqU55qE5Y-k6KqT5YaF5a6577yM6K-35rGC5YWB6K645Yi25L2c55-z5p2_5ouT54mH5bim6LWw,c175_pick~SCN_11_02~A⟧
#### B｜向長老出示先前關於誓約塗改的筆記，證明你正在追查條文篡改
⟦OPT|B|set:authored~c175_crown,intent~5ZCR6ZW_6ICB5Ye656S6Q0gwMea2guaUueiqk-e6pueahOeslOiusO-8jOivgeaYjuS9oOato-WcqOi_veafpeadoeaWh-evoeaUuQ,c175_pick~SCN_11_02~B⟧
#### C｜向長老詢問，部族是否保留初代承誓者的名字記錄
⟦OPT|C|set:authored~c175_crown,intent~5ZCR6ZW_6ICB6K-i6Zeu77yM6YOo5peP5piv5ZCm5L-d55WZ5Yid5Luj5om_6KqT6ICF55qE5ZCN5a2X6K6w5b2V,c175_pick~SCN_11_02~C⟧
#### D｜不急於追問秘密，先和部族的人簡單交談，表達尊重
⟦OPT|D|set:authored~c175_crown,intent~5LiN5oCl5LqO6L-96Zeu56eY5a-G77yM5YWI5ZKM6YOo5peP55qE5Lq6566A5Y2V5Lqk6LCI77yM6KGo6L6-5bCK6YeN,c175_pick~SCN_11_02~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_11_02⟧

# SCENE｜兩種承諾
⟦BG|BG_033|%E5%85%A9%E7%A8%AE%E6%89%BF%E8%AB%BE⟧
⟦SET|c175_scene~SCN_11_03⟧
⟦IF|cr_camp_visit⟧
旁白：長老完整講完初代誓約之後，矛盾清晰浮出水面：王宮現行版本，悄悄把代價轉嫁到誓約記錄員這類底層執行者身上；部族認為這是背棄最初的盟約；但長老同時提醒你一件殘酷事實——如果強行恢復古誓，代價重新落回王族身上，凱蘭作為順位繼承人，會直接承擔魔法傷害。
⟦ELSE⟧
旁白：來信分列古誓原句與部族的承諾。正式條文和傳述意見需要區分，也可回函詢問見證範圍。
⟦/IF⟧
# CHOICE｜在兩種承諾，你準備怎樣處理？
#### A｜向長老確認：恢復古誓，是否還有折中、分攤代價的第三條道路
⟦OPT|A|set:authored~c175_crown,intent~5ZCR6ZW_6ICB56Gu6K6k77ya5oGi5aSN5Y-k6KqT77yM5piv5ZCm6L-Y5pyJ5oqY5Lit44CB5YiG5pGK5Luj5Lu355qE56ys5LiJ5p2h6YGT6Lev,c175_pick~SCN_11_03~A⟧
#### B｜如果凱蘭在場，和他單獨討論：他是否願意承擔這份屬於王族的代價
⟦OPT|B|set:authored~c175_crown,intent~5aaC5p6c5Yev5YWw5Zyo5Zy677yM5ZKM5LuW5Y2V54us6K6o6K6677ya5LuW5piv5ZCm5oS_5oSP5om_5ouF6L-Z5Lu95bGe5LqO546L5peP55qE5Luj5Lu3,c175_pick~SCN_11_03~B⟧
#### C｜先不討論方案，把古誓內容完整抄寫，帶回王城和其他證據彙總
⟦OPT|C|set:authored~c175_crown,intent~5YWI5LiN6K6o6K665pa55qGI77yM5oqK5Y-k6KqT5YaF5a655a6M5pW05oqE5YaZ77yM5bim5Zue546L5Z-O5ZKM5YW25LuW6K-B5o2u5rGH5oC7,c175_pick~SCN_11_03~C⟧
#### D｜詢問長老，部族是否願意在公開聽證會上出面作證
⟦OPT|D|set:authored~c175_crown,intent~6K-i6Zeu6ZW_6ICB77yM6YOo5peP5piv5ZCm5oS_5oSP5Zyo5YWs5byA5ZCs6K-B5Lya5LiK5Ye66Z2i5L2c6K-B,c175_pick~SCN_11_03~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_11_03⟧
⟦SET|c175_ch11_fact⟧

# CHAPTER 12｜西境的古誓
⟦GOAL|處理營地或來件的風險，保存可追溯的筆錄|處理營地或來件的風險，保存可追溯的筆錄⟧
⟦DONE|say|就已經發生的本章事件提出明確行動、邊界或暫緩安排|表達本章判斷|可以先澄清疑點，暫緩也是有效表達。⟧
⟦DONE|flag|c175_ch12_fact|完成本章事實交接|請先核對本章已經出現的訊息。⟧
# SCENE｜密探突襲的預警
⟦BG|BG_034|%E5%AF%86%E6%8E%A2%E7%AA%81%E8%A5%B2%E7%9A%84%E9%A0%90%E8%AD%A6⟧
⟦SET|c175_scene~SCN_12_01⟧
⟦IF|cr_camp_visit⟧
旁白：有人跟蹤你到了營地。密探沒有立刻衝進來，但已經鎖定大致方位。
旁白：留給你們的選擇不多：原地隱蔽、從後方林間密道撤離，或是正面和密探對峙。一旦被抓，你私自串聯部族的記錄會直接送到議事廳，馬雷克將拿到強力籌碼指控你。
旁白：無論如何脫身，這次會面的痕跡已經留下；馬雷克會收到密探的回報，對你的指控材料持續累積
⟦ELSE⟧
旁白：來件夾著營地巡邏預警和信使路線圖。現場人員保留判斷與撤離權，回函可以先詢問安全和通信條件。
⟦/IF⟧
⟦MG|g_crown_12_1|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在密探突襲的預警，你準備怎樣處理？
#### A｜跟隨部族指引，走後山隱秘小徑快速撤離，放棄繼續談話
⟦OPT|A|set:authored~c175_crown,intent~6Lef6ZqP6YOo5peP5oyH5byV77yM6LWw5ZCO5bGx6ZqQ56eY5bCP5b6E5b-r6YCf5pKk56a777yM5pS-5byD57un57ut6LCI6K-d,c175_pick~SCN_12_01~A⟧
#### B｜留下部分拓片、筆記作為誘餌，誤導密探，掩護部族證人安全離開
⟦OPT|B|set:authored~c175_crown,intent~55WZ5LiL6YOo5YiG5ouT54mH44CB56yU6K6w5L2c5Li66K-x6aW177yM6K-v5a-85a-G5o6i77yM5o6p5oqk6YOo5peP6K-B5Lq65a6J5YWo56a75byA,c175_pick~SCN_12_01~B⟧
#### C｜若有羅溫的禁衛掩護，安排對峙，拿出合法調查身份自證
⟦OPT|C|set:authored~c175_crown,intent~6Iul5pyJ572X5rip55qE56aB5Y2r5o6p5oqk77yM5a6J5o6S5a-55bOZ77yM5ou_5Ye65ZCI5rOV6LCD5p-l6Lqr5Lu96Ieq6K-B,c175_pick~SCN_12_01~C⟧
#### D｜凱蘭同行分支：由凱蘭出面亮明王儲身份，壓制密探行動
⟦OPT|D|set:authored~c175_crown,intent~5Yev5YWw5ZCM6KGM5YiG5pSv77ya55Sx5Yev5YWw5Ye66Z2i5Lqu5piO546L5YKo6Lqr5Lu977yM5Y6L5Yi25a-G5o6i6KGM5Yqo,c175_pick~SCN_12_01~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_12_01⟧

# SCENE｜連夜整理古誓筆錄
⟦BG|BG_035|%E9%80%A3%E5%A4%9C%E6%95%B4%E7%90%86%E5%8F%A4%E8%AA%93%E7%AD%86%E9%8C%84⟧
⟦SET|c175_scene~SCN_12_02⟧
⟦IF|cr_camp_visit⟧
旁白：回到王宮勢力範圍之內，你需要立刻整理剛剛拿到的古誓材料。這套材料是你目前最重要的核心證據，但它有短板：它是部族口述傳承，沒有王宮官方檔案佐證，議事廳很多貴族會直接否定它的效力，稱它是部族編造的傳說。
⟦ELSE⟧
旁白：筆錄、拓片與往來回執放在同一張桌上。你可以標註相互印證的部分，再把衝突處列入下一輪核問。
⟦/IF⟧
⟦MG|g_crown_12_2|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在連夜整理古誓筆錄，你準備怎樣處理？
#### A｜連夜整理完整證據包，次日一早交給埃莉拉，納入民間議會的證據庫
⟦OPT|A|set:authored~c175_crown,intent~6L-e5aSc5pW055CG5a6M5pW06K-B5o2u5YyF77yM5qyh5pel5LiA5pep5Lqk57uZ5Z-D6I6J5ouJ77yM57qz5YWl5rCR6Ze06K6u5Lya55qE6K-B5o2u5bqT,c175_pick~SCN_12_02~A⟧
#### B｜只把對比文稿交給凱蘭，和他商議如何穩妥在議事廳拋出，避免直接引爆貴族恐慌
⟦OPT|B|set:authored~c175_crown,intent~5Y-q5oqK5a-55q-U5paH56i_5Lqk57uZ5Yev5YWw77yM5ZKM5LuW5ZWG6K6u5aaC5L2V56iz5aal5Zyo6K6u5LqL5Y6F5oqb5Ye677yM6YG_5YWN55u05o6l5byV54iG6LS15peP5oGQ5oWM,c175_pick~SCN_12_02~B⟧
#### C｜暫時封存這套古誓證據，繼續去王宮檔案庫尋找能夠印證古誓的舊官方卷宗
⟦OPT|C|set:authored~c175_crown,intent~5pqC5pe25bCB5a2Y6L-Z5aWX5Y-k6KqT6K-B5o2u77yM57un57ut5Y67546L5a6r5qGj5qGI5bqT5a-75om-6IO95aSf5Y2w6K-B5Y-k6KqT55qE5pen5a6Y5pa55Y235a6X,c175_pick~SCN_12_02~C⟧
#### D｜先休息，證據整理延後到第二天
⟦OPT|D|set:authored~c175_crown,intent~5YWI5LyR5oGv77yM6K-B5o2u5pW055CG5bu25ZCO5Yiw56ys5LqM5aSp,c175_pick~SCN_12_02~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_12_02⟧

# SCENE｜議事廳的風聲
⟦BG|BG_036|%E8%AD%B0%E4%BA%8B%E5%BB%B3%E7%9A%84%E9%A2%A8%E8%81%B2⟧
⟦SET|c175_scene~SCN_12_03⟧
⟦IF|cr_camp_visit⟧
旁白：你去西境營地的消息已經在小範圍傳開。輿論開始分裂：保守貴族採信攝政府的說辭；一部分親歷領地苦難的低階官員、文書開始觀望，等待你拿出更多證據。
旁白：羅溫主動來找你，帶來一條情報：馬雷克正在準備在下一輪議事會上提議，暫停你的調查權限。
⟦ELSE⟧
旁白：議事廳的來函催問資料來源。現有材料的取得方式、可公開範圍與證人許可，需要分別記錄。
⟦/IF⟧
# CHOICE｜在議事廳的風聲，你準備怎樣處理？
#### A｜和羅溫交換情報，請他幫忙留意議事廳投票貴族的傾向
⟦OPT|A|set:authored~c175_crown,intent~5ZKM572X5rip5Lqk5o2i5oOF5oql77yM6K-35LuW5biu5b-Z55WZ5oSP6K6u5LqL5Y6F5oqV56Wo6LS15peP55qE5YC-5ZCR,c175_pick~SCN_12_03~A⟧
#### B｜加快節奏，提前提交古誓證據包，搶在權限被暫停之前公開
⟦OPT|B|set:authored~c175_crown,intent~5Yqg5b-r6IqC5aWP77yM5o-Q5YmN5o-Q5Lqk5Y-k6KqT6K-B5o2u5YyF77yM5oqi5Zyo5p2D6ZmQ6KKr5pqC5YGc5LmL5YmN5YWs5byA,c175_pick~SCN_12_03~B⟧
#### C｜去找埃莉拉，讓平民議會提前發聲，制衡攝政府的提案
⟦OPT|C|set:authored~c175_crown,intent~5Y675om-5Z-D6I6J5ouJ77yM6K6p5bmz5rCR6K6u5Lya5o-Q5YmN5Y-R5aOw77yM5Yi26KGh5pGE5pS_5bqc55qE5o-Q5qGI,c175_pick~SCN_12_03~C⟧
#### D｜去找凱蘭，商量議事會上的應對策略
⟦OPT|D|set:authored~c175_crown,intent~5Y675om-5Yev5YWw77yM5ZWG6YeP6K6u5LqL5Lya5LiK55qE5bqU5a-5562W55Wl,c175_pick~SCN_12_03~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_12_03⟧
⟦SET|c175_ch12_fact⟧

# CHAPTER 13｜法陣秘研
⟦GOAL|在議事廳說明證據與尚未核實的部分|在議事廳說明證據與尚未核實的部分⟧
⟦DONE|say|就已經發生的本章事件提出明確行動、邊界或暫緩安排|表達本章判斷|可以先澄清疑點，暫緩也是有效表達。⟧
⟦DONE|flag|c175_ch13_fact|完成本章事實交接|請先核對本章已經出現的訊息。⟧
# SCENE｜議事廳前廳
⟦BG|BG_037|%E8%AD%B0%E4%BA%8B%E5%BB%B3%E5%89%8D%E5%BB%B3⟧
⟦SET|c175_scene~SCN_13_01⟧
旁白：距離議事會正式開場還有半個時辰。馬雷克的提案文本已經提前分發到所有參會貴族手中：以私通西境部族、散播動搖王冠誓約的流言為由，申請凍結你的全部調查權限，收回所有物證，交由攝政府單獨複核。
旁白：前廳就是最後的遊說窗口。中立貴族手裡的搖擺票，決定這次投票的走向。
旁白：凱蘭作為王儲，席位在主位一側；他不會直接替你決斷，但可以選擇在辯論階段站在你這邊、保持中立，或是遵從攝政一派的秩序主張
⟦MG|g_crown_13_1|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在議事廳前廳，你準備怎樣處理？
#### A｜優先接觸幾位關鍵中立貴族，拿出部分證據，爭取他們的搖擺票
⟦OPT|A|set:authored~c175_crown,intent~5LyY5YWI5o6l6Kem5Yeg5L2N5YWz6ZSu5Lit56uL6LS15peP77yM5ou_5Ye66YOo5YiG6K-B5o2u77yM5LqJ5Y-W5LuW5Lus55qE5pGH5pGG56Wo,c175_pick~SCN_13_01~A⟧
#### B｜和埃莉拉同步方案，讓民間旁聽代表準備好，抓住當庭發言機會
⟦OPT|B|set:authored~c175_crown,intent~5ZKM5Z-D6I6J5ouJ5ZCM5q2l5pa55qGI77yM6K6p5rCR6Ze05peB5ZCs5Luj6KGo5YeG5aSH5aW977yM5oqT5L2P5b2T5bqt5Y-R6KiA5py65Lya,c175_pick~SCN_13_01~B⟧
#### C｜找到凱蘭，商定庭審上你們二人如何分工陳述、互相補話
⟦OPT|C|set:authored~c175_crown,intent~5om-5Yiw5Yev5YWw77yM5ZWG5a6a5bqt5a6h5LiK5L2g5Lus5LqM5Lq65aaC5L2V5YiG5bel6ZmI6L-w44CB5LqS55u46KGl6K-d,c175_pick~SCN_13_01~C⟧
#### D｜不主動遊說，保存實力，等待進入議事廳再當眾拋出證據
⟦OPT|D|set:authored~c175_crown,intent~5LiN5Li75Yqo5ri46K-077yM5L-d5a2Y5a6e5Yqb77yM562J5b6F6L-b5YWl6K6u5LqL5Y6F5YaN5b2T5LyX5oqb5Ye66K-B5o2u,c175_pick~SCN_13_01~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_13_01⟧

# SCENE｜當庭開辯
⟦BG|BG_038|%E7%95%B6%E5%BA%AD%E9%96%8B%E8%BE%AF⟧
⟦SET|c175_scene~SCN_13_02⟧
旁白：議事書記官宣讀提案原文。馬雷克率先起身發言，條理清晰地陳述指控：你越過規制私下聯絡邊境領地、會見西境部族，採信沒有官方佐證的口述傳說，刻意放大地方災異，正在撕裂王室與領地之間的信任。
旁白：他請求貴族們立刻終止調查。
马雷克：王冠誓約是維繫四領地邊界安寧的枷鎖。一旦任由這些無根傳言擴散，邊境戰火會再次燃起。
马雷克：秩序的代價，不能被同情心裹挾。
旁白：你的答辯結束後，貴族席會響起細碎議論；凱蘭的表態節點開啟
⟦CG|CG_004|當庭開辯⟧
⟦MG|g_crown_13_2|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在當庭開辯，你準備怎樣處理？
#### A｜循序漸進：先出示北境、河灣的民生證據，再引出西境古誓
⟦OPT|A|set:authored~c175_crown,intent~5b6q5bqP5riQ6L-b77ya5YWI5Ye656S65YyX5aKD44CB5rKz5rm-55qE5rCR55Sf6K-B5o2u77yM5YaN5byV5Ye66KW_5aKD5Y-k6KqT,c175_pick~SCN_13_02~A⟧
#### B｜冒險破局：開篇直接呈上圖騰拓片，直指初代誓約被篡改
⟦OPT|B|set:authored~c175_crown,intent~5YaS6Zmp56C05bGA77ya5byA56-H55u05o6l5ZGI5LiK5Zu-6IW-5ouT54mH77yM55u05oyH5Yid5Luj6KqT57qm6KKr56-h5pS5,c175_pick~SCN_13_02~B⟧
#### C｜策略保留：只陳述領地疾苦，暫時隱瞞古誓中原該由王族承擔代價這一點
⟦OPT|C|set:authored~c175_crown,intent~562W55Wl5L-d55WZ77ya5Y-q6ZmI6L-w6aKG5Zyw55a-6Ium77yM5pqC5pe26ZqQ556S5Y-k6KqT5Lit5Y6f6K-l55Sx546L5peP5om_5ouF5Luj5Lu36L-Z5LiA54K5,c175_pick~SCN_13_02~C⟧
#### D｜不主動出示證據，向議事廳提出申請：請求設立獨立核查委員會，而不是直接終止調查
⟦OPT|D|set:authored~c175_crown,intent~5LiN5Li75Yqo5Ye656S66K-B5o2u77yM5ZCR6K6u5LqL5Y6F5o-Q5Ye655Sz6K-377ya6K-35rGC6K6-56uL54us56uL5qC45p-l5aeU5ZGY5Lya77yM6ICM5LiN5piv55u05o6l57uI5q2i6LCD5p-l,c175_pick~SCN_13_02~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_13_02⟧

# SCENE｜王儲的立場
⟦BG|BG_039|%E7%8E%8B%E5%84%B2%E7%9A%84%E7%AB%8B%E5%A0%B4⟧
⟦SET|c175_scene~SCN_13_03⟧
旁白：凱蘭的發言是整場辯論裡最重的一枚砝碼。他清楚古誓意味著什麼：如果核查通過，代價會重新落回王族，落在他身上。
旁白：他的立場不是簡單站隊，而是在民眾安危、王族責任、王城秩序三者之間抉擇。
# CHOICE｜在王儲的立場，你準備怎樣處理？
#### A｜在凱蘭表態之後，簡短補充發言，承接他的觀點，鞏固說服力
⟦OPT|A|set:authored~c175_crown,intent~5Zyo5Yev5YWw6KGo5oCB5LmL5ZCO77yM566A55-t6KGl5YWF5Y-R6KiA77yM5om_5o6l5LuW55qE6KeC54K577yM5bep5Zu66K-05pyN5Yqb,c175_pick~SCN_13_03~A⟧
#### B｜保持沉默，讓凱蘭的發言獨立生效，不額外添話，避免畫蛇添足
⟦OPT|B|set:authored~c175_crown,intent~5L-d5oyB5rKJ6buY77yM6K6p5Yev5YWw55qE5Y-R6KiA54us56uL55Sf5pWI77yM5LiN6aKd5aSW5re76K-d77yM6YG_5YWN55S76JuH5re76Laz,c175_pick~SCN_13_03~B⟧
#### C｜若凱蘭選擇中立延後，你提出折中方案，和馬雷克協商核查邊界
⟦OPT|C|set:authored~c175_crown,intent~6Iul5Yev5YWw6YCJ5oup5Lit56uL5bu25ZCO77yM5L2g5o-Q5Ye65oqY5Lit5pa55qGI77yM5ZKM6ams6Zu35YWL5Y2P5ZWG5qC45p-l6L6555WM,c175_pick~SCN_13_03~C⟧
#### D｜若凱蘭選擇支持暫停調查，你立刻調轉方向，爭取延後表決，保留翻盤機會
⟦OPT|D|set:authored~c175_crown,intent~6Iul5Yev5YWw6YCJ5oup5pSv5oyB5pqC5YGc6LCD5p-l77yM5L2g56uL5Yi76LCD6L2s5pa55ZCR77yM5LqJ5Y-W5bu25ZCO6KGo5Yaz77yM5L-d55WZ57-755uY5py65Lya,c175_pick~SCN_13_03~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_13_03⟧
⟦SET|c175_ch13_fact⟧

# CHAPTER 14｜法陣秘研
⟦GOAL|爭取或記錄查閱表決，確認實際獲准的調查範圍|爭取或記錄查閱表決，確認實際獲准的調查範圍⟧
⟦DONE|say|就已經發生的本章事件提出明確行動、邊界或暫緩安排|表達本章判斷|可以先澄清疑點，暫緩也是有效表達。⟧
⟦DONE|flag|c175_ch14_fact|完成本章事實交接|請先核對本章已經出現的訊息。⟧
# SCENE｜搖擺票的私下交易
⟦BG|BG_040|%E6%90%96%E6%93%BA%E7%A5%A8%E7%9A%84%E7%A7%81%E4%B8%8B%E4%BA%A4%E6%98%93⟧
⟦SET|c175_scene~SCN_14_01⟧
旁白：休庭時間很短。中立貴族有自己的顧慮：一部分害怕邊境動亂，一部分擔心賦稅上漲，還有一部分只是不想得罪攝政。
旁白：他們有人願意投給你，但會提出交換條件：比如承諾調查不會全盤廢除誓約、優先保障領地賑濟、不追究之前文書篡改的官員罪責等。
旁白：你可以選擇做出承諾換取選票，或是拒絕妥協，堅持完整訴求。妥協能提高投票通過率，但會在後續核查階段給自己戴上枷鎖。
旁白：休庭結束，所有人返回議事廳，投票環節開啟
⟦MG|g_crown_14_1|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在搖擺票的私下交易，你準備怎樣處理？
#### A｜適度妥協：承諾本次核查只核驗誓約條文變遷，不立刻推翻整套盟約，換取搖擺票
⟦OPT|A|set:authored~c175_crown,intent~6YCC5bqm5aal5Y2P77ya5om_6K-65pys5qyh5qC45p-l5Y-q5qC46aqM6KqT57qm5p2h5paH5Y-Y6L-B77yM5LiN56uL5Yi75o6o57-75pW05aWX55uf57qm77yM5o2i5Y-W5pGH5pGG56Wo,c175_pick~SCN_14_01~A⟧
#### B｜拒絕交易：不做任何讓步，告訴貴族真相不能用來討價還價，接受投票失敗的風險
⟦OPT|B|set:authored~c175_crown,intent~5ouS57ud5Lqk5piT77ya5LiN5YGa5Lu75L2V6K6p5q2l77yM5ZGK6K-J6LS15peP55yf55u45LiN6IO955So5p2l6K6o5Lu36L-Y5Lu377yM5o6l5Y-X5oqV56Wo5aSx6LSl55qE6aOO6Zmp,c175_pick~SCN_14_01~B⟧
#### C｜找到埃莉拉，和民間代表商量：哪些讓步是民間一方可以接受的底線
⟦OPT|C|set:authored~c175_crown,intent~5om-5Yiw5Z-D6I6J5ouJ77yM5ZKM5rCR6Ze05Luj6KGo5ZWG6YeP77ya5ZOq5Lqb6K6p5q2l5piv5rCR6Ze05LiA5pa55Y-v5Lul5o6l5Y-X55qE5bqV57q_,c175_pick~SCN_14_01~C⟧
#### D｜放棄遊說，休庭期間復盤辯論漏洞，準備好投票失敗後的後手方案
⟦OPT|D|set:authored~c175_crown,intent~5pS-5byD5ri46K-077yM5LyR5bqt5pyf6Ze05aSN55uY6L6p6K665ryP5rSe77yM5YeG5aSH5aW95oqV56Wo5aSx6LSl5ZCO55qE5ZCO5omL5pa55qGI,c175_pick~SCN_14_01~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_14_01⟧

# SCENE｜舉牌投票
⟦BG|BG_041|%E8%88%89%E7%89%8C%E6%8A%95%E7%A5%A8⟧
⟦SET|c175_scene~SCN_14_02⟧
旁白：此刻來到舉牌投票。議事廳主廳；貴族回到席位；書記官取出木質表決牌：黑牌=同意凍結你的調查權限，白牌=駁回提案、允許調查繼續；馬雷克端坐不動，目光掃過每一個舉牌的人；旁聽的領地代表不能投票，只能安靜站在廳側；燭火靜靜燃燒
⟦MG|g_crown_14_2|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在舉牌投票，你準備怎樣處理？
#### A｜以公開證據與程序支持，提議成立有獨立見證的正式核查小組
⟦OPT|A|set:authored~c175_crown,intent~5Lul5YWs5byA6K-B5o2u5LiO56iL5bqP5pSv5oyB77yM5o-Q6K6u5oiQ56uL5pyJ54us56uL6KeB6K-B55qE5q2j5byP5qC45p-l5bCP57uE,c175_pick~SCN_14_02~A⟧
#### B｜爭取限時查閱窗口，只摘抄，不帶走原件
⟦OPT|B|set:authored~c175_crown,intent~5LqJ5Y-W6ZmQ5pe25p-l6ZiF56qX5Y-j77yM5Y-q5pGY5oqE77yM5LiN5bim6LWw5Y6f5Lu2,c175_pick~SCN_14_02~B⟧
#### C｜請求暫緩表決，先補足能公開核對的材料
⟦OPT|C|set:authored~c175_crown,intent~6K-35rGC5pqC57yT6KGo5Yaz77yM5YWI6KGl6Laz6IO95YWs5byA5qC45a-555qE5p2Q5paZ,c175_pick~SCN_14_02~C⟧
#### D｜記錄未通過的表決，轉向民間證詞與守庫人的非原件線索
⟦OPT|D|set:authored~c175_crown,intent~6K6w5b2V5pyq6YCa6L-H55qE6KGo5Yaz77yM6L2s5ZCR5rCR6Ze06K-B6K-N5LiO5a6I5bqT5Lq655qE6Z2e5Y6f5Lu257q_57Si,c175_pick~SCN_14_02~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_14_02⟧

# SCENE｜封存的地窖
⟦BG|BG_042|%E5%B0%81%E5%AD%98%E7%9A%84%E5%9C%B0%E7%AA%96⟧
⟦SET|c175_scene~SCN_14_03⟧
旁白：投票結果決定你進入地窖的方式： ✅投票成功（核查小組成立）：你可以憑藉核查文書，申請合規入內查閱；馬雷克只能派觀察員跟著，無法直接攔阻 ⚖️票數持平（7天窗口期）：你需要拿到凱蘭的許可手信，才能短暫入內摘抄，不能帶走原件 ❌投票失敗（權限凍結）：鐵柵門對你徹底關閉，強行闖入屬於重罪，只能放棄這條線索
旁白：地窖卷宗是補全證據鏈的最後一塊拼圖：裡面會記錄第一次修改誓約條文的年份、當時主事的王族姓名、修改理由。但卷宗同時藏著另一個隱藏秘密——當年修改誓約，並不只是王族單方面自私決定，背後還有一樁被掩埋的危機。
# CHOICE｜在封存的地窖，你準備怎樣處理？
#### A｜立刻提交申請/找凱蘭拿手信，進入地窖查閱初代卷宗
⟦OPT|A|set:authored~c175_crown,intent~56uL5Yi75o-Q5Lqk55Sz6K-3L-aJvuWHr-WFsOaLv-aJi-S_oe-8jOi_m-WFpeWcsOeqluafpemYheWIneS7o-WNt-Wulw,c175_pick~SCN_14_03~A⟧
#### B｜暫緩進入地窖，先回到住處整理本次議事廳全部記錄，梳理派系名單
⟦OPT|B|set:authored~c175_crown,intent~5pqC57yT6L-b5YWl5Zyw56qW77yM5YWI5Zue5Yiw5L2P5aSE5pW055CG5pys5qyh6K6u5LqL5Y6F5YWo6YOo6K6w5b2V77yM5qKz55CG5rS-57O75ZCN5Y2V,c175_pick~SCN_14_03~B⟧
#### C｜通知埃莉拉，告知地窖卷宗的存在，商議證人保護的後續安排
⟦OPT|C|set:authored~c175_crown,intent~6YCa55-l5Z-D6I6J5ouJ77yM5ZGK55-l5Zyw56qW5Y235a6X55qE5a2Y5Zyo77yM5ZWG6K6u6K-B5Lq65L-d5oqk55qE5ZCO57ut5a6J5o6S,c175_pick~SCN_14_03~C⟧
#### D｜先去和馬雷克做一次單獨會面，試探他對地窖卷宗的態度
⟦OPT|D|set:authored~c175_crown,intent~5YWI5Y675ZKM6ams6Zu35YWL5YGa5LiA5qyh5Y2V54us5Lya6Z2i77yM6K-V5o6i5LuW5a-55Zyw56qW5Y235a6X55qE5oCB5bqm,c175_pick~SCN_14_03~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_14_03⟧
⟦SET|c175_ch14_fact⟧

# CHAPTER 15｜地窖裡的修訂記錄
⟦GOAL|按已獲權限核對修訂記錄，不把片段與推測當成原件事實|按已獲權限核對修訂記錄，不把片段與推測當成原件事實⟧
⟦DONE|say|就已經發生的本章事件提出明確行動、邊界或暫緩安排|表達本章判斷|可以先澄清疑點，暫緩也是有效表達。⟧
⟦DONE|flag|c175_ch15_fact|完成本章事實交接|請先核對本章已經出現的訊息。⟧
# SCENE｜鐵柵之後
⟦BG|BG_043|%E9%90%B5%E6%9F%B5%E4%B9%8B%E5%BE%8C⟧
⟦SET|c175_scene~SCN_15_01⟧
⟦IF|cr_access_granted⟧
旁白：守庫人世代看管地窖卷宗，見過無數前來翻閱盟約記錄的王族與官員，他話不多，卻看得通透。
档案管理员：很多人只想找到‘誰改了誓約’，很少有人願意讀完整本手記。當年寫下修訂文書的那位王子，落筆時同樣在發抖。
⟦ELSE⟧
旁白：鐵柵尚未開放。守庫人願意提供的是可公開目錄和轉述線索，原件位置與傳聞分別記在不同欄裡。
⟦/IF⟧
⟦MG|g_crown_15_1|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在鐵柵之後，你準備怎樣處理？
#### A｜1. 優先取出王族私人手記，先讀懂修訂者本人的想法，再對照官方修訂文書
⟦OPT|A|set:authored~c175_crown,intent~MS4g5LyY5YWI5Y-W5Ye6546L5peP56eB5Lq65omL6K6w77yM5YWI6K-75oeC5L-u6K6i6ICF5pys5Lq655qE5oOz5rOV77yM5YaN5a-554Wn5a6Y5pa55L-u6K6i5paH5Lmm,c175_pick~SCN_15_01~A⟧
#### B｜2. 先比對初代正本和修訂後的正式文稿，逐條標記改動點，再翻看手記
⟦OPT|B|set:authored~c175_crown,intent~Mi4g5YWI5q-U5a-55Yid5Luj5q2j5pys5ZKM5L-u6K6i5ZCO55qE5q2j5byP5paH56i_77yM6YCQ5p2h5qCH6K6w5pS55Yqo54K577yM5YaN57-755yL5omL6K6w,c175_pick~SCN_15_01~B⟧
#### C｜3. 若觀察員在場，刻意放緩節奏，先翻閱無關的領地賦稅舊檔，降低對方警惕
⟦OPT|C|set:authored~c175_crown,intent~My4g6Iul6KeC5a-f5ZGY5Zyo5Zy677yM5Yi75oSP5pS-57yT6IqC5aWP77yM5YWI57-76ZiF5peg5YWz55qE6aKG5Zyw6LWL56iO5pen5qGj77yM6ZmN5L2O5a-55pa56K2m5oOV,c175_pick~SCN_15_01~C⟧
#### D｜4. 先詢問守庫人，有沒有卷宗在多年前遺失、損毀的記錄
⟦OPT|D|set:authored~c175_crown,intent~NC4g5YWI6K-i6Zeu5a6I5bqT5Lq677yM5pyJ5rKh5pyJ5Y235a6X5Zyo5aSa5bm05YmN6YGX5aSx44CB5o2f5q-B55qE6K6w5b2V,c175_pick~SCN_15_01~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_15_01⟧

# SCENE｜殘卷拼合
⟦BG|BG_044|%E6%AE%98%E5%8D%B7%E6%8B%BC%E5%90%88⟧
⟦SET|c175_scene~SCN_15_02⟧
⟦IF|cr_access_granted⟧
旁白：第一次修訂的原始草案沒有妥善保存，只剩下一堆散落殘卷。完整的官方公告只寫“為穩固盟約，調整誓約承責人選”，一筆帶過，抹去了背後全部背景。
旁白：只有殘卷縫隙裡零散句子，指向那場席捲全境的大災疫。
旁白：子交互需要你拼接殘片、辨認褪色墨字，還原當年的背景訊息：災疫之中，初代王族多名承誓者已經被王冠魔法侵蝕衰弱，再繼續獨自承載代價，不出一代人，王族血脈就會消亡，王冠力量失去持有者，四領地盟約立刻瓦解，戰火重燃。
⟦ELSE⟧
旁白：現有抄件缺少若干頁。你可以比對可見字句，卻不能把缺頁內容和推測寫成已經核實的原文。
⟦/IF⟧
⟦MG|g_crown_15_2|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在殘卷拼合，你準備怎樣處理？
#### A｜在獲准範圍內逐條比對正本與修訂稿，記錄差異及出處
⟦OPT|A|set:authored~c175_crown,intent~5Zyo6I635YeG6IyD5Zu05YaF6YCQ5p2h5q-U5a-55q2j5pys5LiO5L-u6K6i56i_77yM6K6w5b2V5beu5byC5Y-K5Ye65aSE,c175_pick~SCN_15_02~A,cr_evidence_documented⟧
#### B｜請檔案管理員見證拼合殘卷，並區分原文、缺頁與推測
⟦OPT|B|set:authored~c175_crown,intent~6K-35qGj5qGI566h55CG5ZGY6KeB6K-B5ou85ZCI5q6L5Y2377yM5bm25Yy65YiG5Y6f5paH44CB57y66aG15LiO5o6o5rWL,c175_pick~SCN_15_02~B,cr_evidence_documented⟧
#### C｜僅記錄目前看到的片段，不把尚未核實的部分寫成定論
⟦OPT|C|set:authored~c175_crown,intent~5LuF6K6w5b2V55uu5YmN55yL5Yiw55qE54mH5q6177yM5LiN5oqK5bCa5pyq5qC45a6e55qE6YOo5YiG5YaZ5oiQ5a6a6K66,c175_pick~SCN_15_02~C⟧
#### D｜暫緩查閱，先向獨立見證人確認權限與材料保管範圍
⟦OPT|D|set:authored~c175_crown,intent~5pqC57yT5p-l6ZiF77yM5YWI5ZCR54us56uL6KeB6K-B5Lq656Gu6K6k5p2D6ZmQ5LiO5p2Q5paZ5L-d566h6IyD5Zu0,c175_pick~SCN_15_02~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_15_02⟧

# SCENE｜王子的手記
⟦BG|BG_045|%E7%8E%8B%E5%AD%90%E7%9A%84%E6%89%8B%E8%A8%98⟧
⟦SET|c175_scene~SCN_15_03⟧
⟦IF|cr_access_granted⟧
旁白：手記屬於當年主持修訂誓約的萊昂王子。他親手設計了轉移代價的儀式，也清楚儀式的隱患：代價不會完美剝離，會隨機溢出，讓領地之人染病衰弱。
旁白：他在手記裡寫下自我譴責，同時留下一句預言：“此策只能暫緩毀滅，代價向外漂流，終有一日，災禍會反噬王冠本身。”
⟦ELSE⟧
旁白：一份轉述提到萊昂王子的私人手記。原件未見，記錄裡先保留講述者、時間與原話，動機判斷仍待獨立驗證。
⟦/IF⟧
# CHOICE｜在王子的手記，你準備怎樣處理？
#### A｜1. 完整抄錄手記全部內容，包括他的自責、預言、儀式隱患記錄，全部納入證據包
⟦OPT|A|set:authored~c175_crown,intent~MS4g5a6M5pW05oqE5b2V5omL6K6w5YWo6YOo5YaF5a6577yM5YyF5ous5LuW55qE6Ieq6LSj44CB6aKE6KiA44CB5Luq5byP6ZqQ5oKj6K6w5b2V77yM5YWo6YOo57qz5YWl6K-B5o2u5YyF,c175_pick~SCN_15_03~A⟧
#### B｜2. 只記錄儀式隱患和代價溢出的部分，隱去萊昂王子的掙扎與兩難
⟦OPT|B|set:authored~c175_crown,intent~Mi4g5Y-q6K6w5b2V5Luq5byP6ZqQ5oKj5ZKM5Luj5Lu35rqi5Ye655qE6YOo5YiG77yM6ZqQ5Y676I6x5piC546L5a2Q55qE5oyj5omO5LiO5Lik6Zq-,c175_pick~SCN_15_03~B⟧
#### C｜3. 和凱蘭討論：現在是否還有第三種方案，既不讓王族覆滅，也不再犧牲領地百姓
⟦OPT|C|set:authored~c175_crown,intent~My4g5ZKM5Yev5YWw6K6o6K6677ya546w5Zyo5piv5ZCm6L-Y5pyJ56ys5LiJ56eN5pa55qGI77yM5pei5LiN6K6p546L5peP6KaG54Gt77yM5Lmf5LiN5YaN54m654my6aKG5Zyw55m-5aeT,c175_pick~SCN_15_03~C⟧
#### D｜4. 把手記暫時合上，先冷靜片刻，消化這個沉重的真相
⟦OPT|D|set:authored~c175_crown,intent~NC4g5oqK5omL6K6w5pqC5pe25ZCI5LiK77yM5YWI5Ya36Z2Z54mH5Yi777yM5raI5YyW6L-Z5Liq5rKJ6YeN55qE55yf55u4,c175_pick~SCN_15_03~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_15_03⟧

# SCENE｜溢出的代價
⟦BG|BG_046|%E6%BA%A2%E5%87%BA%E7%9A%84%E4%BB%A3%E5%83%B9⟧
⟦SET|c175_scene~SCN_15_04⟧
⟦IF|cr_access_granted⟧
旁白：側室卷宗印證了你在北境、河灣收集到的證詞：百年來，代價溢出從未停止。礦場不明病痛、渡口文書莫名衰弱，全都是儀式天生的副作用。
旁白：當年萊昂王子的預言正在應驗：被轉嫁出去的魔法代價，不會憑空消失，只會緩慢累積。一旦累積到臨界點，會反過來衝擊王冠持有者，也就是當代王族。
旁白：馬雷克清楚“代價溢出”的現象，但他一直對外宣稱這只是地方疫病、勞作傷病，刻意隔絕了和誓約魔法的關聯。他的立場根源，來自百年前的抉擇：他相信保住王族、穩住盟約，是最低損失的選擇。
旁白：你終於串聯起所有線索：篡改不是起始的惡，卻是持續百年、不斷累積的隱患
⟦ELSE⟧
旁白：傷病筆錄按地點與時間分列。它們可以支持繼續調查，但尚不足以單獨證明代價轉移的全部機制。
⟦/IF⟧
# CHOICE｜在溢出的代價，你準備怎樣處理？
#### A｜1. 摘抄溢出代價的備案記錄，和領地證詞一一對應，形成完整證據鏈
⟦OPT|A|set:authored~c175_crown,intent~MS4g5pGY5oqE5rqi5Ye65Luj5Lu355qE5aSH5qGI6K6w5b2V77yM5ZKM6aKG5Zyw6K-B6K-N5LiA5LiA5a-55bqU77yM5b2i5oiQ5a6M5pW06K-B5o2u6ZO-,c175_pick~SCN_15_04~A⟧
#### B｜2. 思考：馬雷克是否知道萊昂手記裡那句反噬預言，嘗試在記錄裡尋找線索
⟦OPT|B|set:authored~c175_crown,intent~Mi4g5oCd6ICD77ya6ams6Zu35YWL5piv5ZCm55-l6YGT6I6x5piC5omL6K6w6YeM6YKj5Y-l5Y-N5Zms6aKE6KiA77yM5bCd6K-V5Zyo6K6w5b2V6YeM5a-75om-57q_57Si,c175_pick~SCN_15_04~B⟧
#### C｜3. 若觀察員在場，判斷要不要隱瞞側室這批備案的存在，不向他展示
⟦OPT|C|set:authored~c175_crown,intent~My4g6Iul6KeC5a-f5ZGY5Zyo5Zy677yM5Yik5pat6KaB5LiN6KaB6ZqQ556S5L6n5a6k6L-Z5om55aSH5qGI55qE5a2Y5Zyo77yM5LiN5ZCR5LuW5bGV56S6,c175_pick~SCN_15_04~C⟧
#### D｜4. 停止查閱，向守庫人詢問：歷史上有沒有人嘗試逆轉這次誓約修訂
⟦OPT|D|set:authored~c175_crown,intent~NC4g5YGc5q2i5p-l6ZiF77yM5ZCR5a6I5bqT5Lq66K-i6Zeu77ya5Y6G5Y-y5LiK5pyJ5rKh5pyJ5Lq65bCd6K-V6YCG6L2s6L-Z5qyh6KqT57qm5L-u6K6i,c175_pick~SCN_15_04~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_15_04⟧

# SCENE｜時限與證據整理
⟦BG|BG_047|%E6%99%82%E9%99%90%E8%88%87%E8%AD%89%E6%93%9A%E6%95%B4%E7%90%86⟧
⟦SET|c175_scene~SCN_15_05⟧
⟦IF|cr_access_granted⟧
旁白：此刻來到時限與證據整理。地窖主室；銅燈燭芯微微變短；守庫人前來提醒剩餘時間；桌面堆滿抄稿、殘卷拓印、手記摘錄、側室備案筆記；你可以在你的線索板上補全新的一環【百年前兩難抉擇+代價累積反噬預言】；
⟦ELSE⟧
旁白：下一輪議事已有時限。手邊材料可以整理成公開問題清單，原件調閱與證人回訪另外提出申請。
⟦/IF⟧
# CHOICE｜在時限與證據整理，你準備怎樣處理？
#### A｜1. 定稿偏向危機敘事，以“反噬災難”作為辯論核心，優先爭取中立貴族
⟦OPT|A|set:authored~c175_crown,intent~MS4g5a6a56i_5YGP5ZCR5Y2x5py65Y-Z5LqL77yM5Lul4oCc5Y-N5Zms54G-6Zq-4oCd5L2c5Li66L6p6K665qC45b-D77yM5LyY5YWI5LqJ5Y-W5Lit56uL6LS15peP,c175_pick~SCN_15_05~A⟧
#### B｜2. 定稿偏向公平敘事，以“代價歸屬不公”作為辯論核心，守住民間訴求
⟦OPT|B|set:authored~c175_crown,intent~Mi4g5a6a56i_5YGP5ZCR5YWs5bmz5Y-Z5LqL77yM5Lul4oCc5Luj5Lu35b2S5bGe5LiN5YWs4oCd5L2c5Li66L6p6K665qC45b-D77yM5a6I5L2P5rCR6Ze06K-J5rGC,c175_pick~SCN_15_05~B⟧
#### C｜3. 兩套說辭都保留，辯論現場隨機應變，根據馬雷克的發言切換重點
⟦OPT|C|set:authored~c175_crown,intent~My4g5Lik5aWX6K-06L6e6YO95L-d55WZ77yM6L6p6K66546w5Zy66ZqP5py65bqU5Y-Y77yM5qC55o2u6ams6Zu35YWL55qE5Y-R6KiA5YiH5o2i6YeN54K5,c175_pick~SCN_15_05~C⟧
#### D｜4. 優先記下“尋找第三條路”這個目標，辯論不急於給出最終方案，只請求開啟全域研討
⟦OPT|D|set:authored~c175_crown,intent~NC4g5LyY5YWI6K6w5LiL4oCc5a-75om-56ys5LiJ5p2h6Lev4oCd6L-Z5Liq55uu5qCH77yM6L6p6K665LiN5oCl5LqO57uZ5Ye65pyA57uI5pa55qGI77yM5Y-q6K-35rGC5byA5ZCv5YWo5Z-f56CU6K6o,c175_pick~SCN_15_05~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_15_05⟧

# SCENE｜地窖之外的暗流
⟦BG|BG_048|%E5%9C%B0%E7%AA%96%E4%B9%8B%E5%A4%96%E7%9A%84%E6%9A%97%E6%B5%81⟧
⟦SET|c175_scene~SCN_15_06⟧
⟦IF|cr_access_granted⟧
旁白：這將是整場故事到目前為止最艱難的一次辯論——不再是簡單的“誰篡改了文書”，而是道德、秩序、生存之間的終極對撞。
⟦ELSE⟧
旁白：各方對調查範圍仍有分歧。缺少一手卷宗會影響論證的力度，已核實與待核實的部分需要在聽證前說明。
⟦/IF⟧
# CHOICE｜在地窖之外的暗流，你準備怎樣處理？
#### A｜1. 立刻和埃莉拉會面，向平民議會同步手記內容，提前統一民間這邊的回應口徑
⟦OPT|A|set:authored~c175_crown,intent~MS4g56uL5Yi75ZKM5Z-D6I6J5ouJ5Lya6Z2i77yM5ZCR5bmz5rCR6K6u5Lya5ZCM5q2l5omL6K6w5YaF5a6577yM5o-Q5YmN57uf5LiA5rCR6Ze06L-Z6L6555qE5Zue5bqU5Y-j5b6E,c175_pick~SCN_15_06~A⟧
#### B｜2. 和凱蘭單獨商議，準備應對馬雷克那道“王族滅絕”的詰問
⟦OPT|B|set:authored~c175_crown,intent~Mi4g5ZKM5Yev5YWw5Y2V54us5ZWG6K6u77yM5YeG5aSH5bqU5a-56ams6Zu35YWL6YKj6YGT4oCc546L5peP54Gt57ud4oCd55qE6K-Y6Zeu,c175_pick~SCN_15_06~B⟧
#### C｜3. 去找羅溫，摸清議事廳下一輪聽證到場貴族的最新立場變化
⟦OPT|C|set:authored~c175_crown,intent~My4g5Y675om-572X5rip77yM5pG45riF6K6u5LqL5Y6F5LiL5LiA6L2u5ZCs6K-B5Yiw5Zy66LS15peP55qE5pyA5paw56uL5Zy65Y-Y5YyW,c175_pick~SCN_15_06~C⟧
#### D｜4. 暫時不聯繫任何人，回到住處獨自復盤，打磨答辯的核心底線
⟦OPT|D|set:authored~c175_crown,intent~NC4g5pqC5pe25LiN6IGU57O75Lu75L2V5Lq677yM5Zue5Yiw5L2P5aSE54us6Ieq5aSN55uY77yM5omT56Oo562U6L6p55qE5qC45b-D5bqV57q_,c175_pick~SCN_15_06~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_15_06⟧
⟦SET|c175_ch15_fact⟧

# CHAPTER 16｜王冠天平
⟦GOAL|提出代價分擔與監督方案，記錄公開表決的實際結果|提出代價分擔與監督方案，記錄公開表決的實際結果⟧
⟦DONE|say|就已經發生的本章事件提出明確行動、邊界或暫緩安排|表達本章判斷|可以先澄清疑點，暫緩也是有效表達。⟧
⟦DONE|flag|c175_ch16_fact|完成本章事實交接|請先核對本章已經出現的訊息。⟧
# SCENE｜聽證的高臺
⟦BG|BG_049|%E8%81%BD%E8%AD%89%E7%9A%84%E9%AB%98%E8%87%BA⟧
⟦SET|c175_scene~SCN_16_01⟧
旁白：這不再是封閉議事廳裡的內部投票。聽證對全城公開。
旁白：馬雷克放棄了“你煽動領地”的淺層指控，準備直接拋出百年前的絕境，把沉重的選擇題丟給所有人。
旁白：證人團已經就位：北境礦工代表、河灣商隊管事、西境部族長老，一同等候傳喚。廣場上的民眾，有人盼著誓約變革，有人恐懼秩序崩塌。
旁白：凱蘭作為王儲，是這場聽證裡最重要的錨點。
⟦MG|g_crown_16_1|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在聽證的高臺，你準備怎樣處理？
#### A｜調整證人出場順序：先民生證詞，再西境古誓，最後拋出萊昂手記
⟦OPT|A|set:authored~c175_crown,intent~6LCD5pW06K-B5Lq65Ye65Zy66aG65bqP77ya5YWI5rCR55Sf6K-B6K-N77yM5YaN6KW_5aKD5Y-k6KqT77yM5pyA5ZCO5oqb5Ye66I6x5piC5omL6K6w,c175_pick~SCN_16_01~A⟧
#### B｜先和凱蘭簡短溝通，約定在你陷入詰問僵局時，他可以適時補充發言
⟦OPT|B|set:authored~c175_crown,intent~5YWI5ZKM5Yev5YWw566A55-t5rKf6YCa77yM57qm5a6a5Zyo5L2g6Zm35YWl6K-Y6Zeu5YO15bGA5pe277yM5LuW5Y-v5Lul6YCC5pe26KGl5YWF5Y-R6KiA,c175_pick~SCN_16_01~B⟧
#### C｜私下叮囑埃莉拉：如果局面失控，由平民議會出面穩住廣場民眾情緒
⟦OPT|C|set:authored~c175_crown,intent~56eB5LiL5Y-u5Zix5Z-D6I6J5ouJ77ya5aaC5p6c5bGA6Z2i5aSx5o6n77yM55Sx5bmz5rCR6K6u5Lya5Ye66Z2i56iz5L2P5bm_5Zy65rCR5LyX5oOF57uq,c175_pick~SCN_16_01~C⟧
#### D｜不做額外安排，靜待書記官鳴鐘，正式開啟聽證
⟦OPT|D|set:authored~c175_crown,intent~5LiN5YGa6aKd5aSW5a6J5o6S77yM6Z2Z5b6F5Lmm6K6w5a6Y6bij6ZKf77yM5q2j5byP5byA5ZCv5ZCs6K-B,c175_pick~SCN_16_01~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_16_01⟧

# SCENE｜馬雷克的詰問
⟦BG|BG_050|%E9%A6%AC%E9%9B%B7%E5%85%8B%E7%9A%84%E8%A9%B0%E5%95%8F⟧
⟦SET|c175_scene~SCN_16_02⟧
马雷克：諸位都已經聽見他找到的秘密。百年之前，萊昂王子麵臨一個選擇：要麼王族獨自承擔王冠代價，血脈斷絕，盟約破碎，四領地重回無休止戰亂；要麼轉移代價，換取百年和平。
马雷克： 他今天告訴你們，這份轉移是不公。那我要問在場所有人一個問題：如果恢復古誓，王族獨擔代價，凱蘭殿下將首當其衝，承受魔法侵蝕，王族凋零。
马雷克：你們願意用王儲與王族的性命，換取這份‘公平’嗎？
旁白：廣場瞬間炸開細碎騷動。這就是馬雷克準備許久的殺招。
旁白：他不否認誓約被修改，不否認百姓承受痛苦，他直接撕開選擇的殘酷本質——公平的代價，可能是王權崩塌、戰火再起。
旁白：輪到你回應。你不能迴避這個問題，迴避就等於輸掉整場聽證。
旁白：你的回答落下，廣場上的情緒會隨之分化
⟦MG|g_crown_16_2|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在馬雷克的詰問，你準備怎樣處理？
#### A｜以反噬危機為核心答辯：舊方案註定毀滅所有人，我們必須尋找新路，而不是在兩個毀滅裡二選一
⟦OPT|A|set:authored~c175_crown,intent~5Lul5Y-N5Zms5Y2x5py65Li65qC45b-D562U6L6p77ya5pen5pa55qGI5rOo5a6a5q-B54Gt5omA5pyJ5Lq677yM5oiR5Lus5b-F6aG75a-75om-5paw6Lev77yM6ICM5LiN5piv5Zyo5Lik5Liq5q-B54Gt6YeM5LqM6YCJ5LiA,c175_pick~SCN_16_02~A⟧
#### B｜以公平為核心答辯：和平不能建立在持續犧牲底層之人的基礎上，王族本就是誓約的立約人
⟦OPT|B|set:authored~c175_crown,intent~5Lul5YWs5bmz5Li65qC45b-D562U6L6p77ya5ZKM5bmz5LiN6IO95bu656uL5Zyo5oyB57ut54m654my5bqV5bGC5LmL5Lq655qE5Z-656GA5LiK77yM546L5peP5pys5bCx5piv6KqT57qm55qE56uL57qm5Lq6,c175_pick~SCN_16_02~B⟧
#### C｜轉向證人團，傳喚西境長老、北境礦工當庭講述痛苦，用證詞回應詰問
⟦OPT|C|set:authored~c175_crown,intent~6L2s5ZCR6K-B5Lq65Zui77yM5Lyg5ZSk6KW_5aKD6ZW_6ICB44CB5YyX5aKD55-_5bel5b2T5bqt6K6y6L-w55eb6Ium77yM55So6K-B6K-N5Zue5bqU6K-Y6Zeu,c175_pick~SCN_16_02~C⟧
#### D｜請求暫緩答覆，邀請凱蘭先行說出他作為承誓者本人的意願
⟦OPT|D|set:authored~c175_crown,intent~6K-35rGC5pqC57yT562U5aSN77yM6YKA6K-35Yev5YWw5YWI6KGM6K-05Ye65LuW5L2c5Li65om_6KqT6ICF5pys5Lq655qE5oSP5oS_,c175_pick~SCN_16_02~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_16_02⟧

# SCENE｜天平兩端的心聲
⟦BG|BG_051|%E5%A4%A9%E5%B9%B3%E5%85%A9%E7%AB%AF%E7%9A%84%E5%BF%83%E8%81%B2⟧
⟦SET|c175_scene~SCN_16_03⟧
旁白：每一份證詞，都在為你的論述增添重量。但王族老臣會抓住漏洞發難：部族口述不算律法、礦工病痛無法百分百證明來自王冠魔法、貿然改動誓約會直接動搖領地邊界約束。
# CHOICE｜在天平兩端的心聲，你準備怎樣處理？
#### A｜在凱蘭發言結束後，順勢拋出你構思的全新誓約分攤框架
⟦OPT|A|set:authored~c175_crown,intent~5Zyo5Yev5YWw5Y-R6KiA57uT5p2f5ZCO77yM6aG65Yq_5oqb5Ye65L2g5p6E5oCd55qE5YWo5paw6KqT57qm5YiG5pGK5qGG5p62,c175_pick~SCN_16_03~A⟧
#### B｜先回應王族老臣的質疑，用地窖抄錄的卷宗記錄佐證證詞效力
⟦OPT|B|set:authored~c175_crown,intent~5YWI5Zue5bqU546L5peP6ICB6Iej55qE6LSo55aR77yM55So5Zyw56qW5oqE5b2V55qE5Y235a6X6K6w5b2V5L2Q6K-B6K-B6K-N5pWI5Yqb,c175_pick~SCN_16_03~B⟧
#### C｜安撫證人，告訴他們他們的聲音已經被所有人聽見，不必繼續承受盤問
⟦OPT|C|set:authored~c175_crown,intent~5a6J5oqa6K-B5Lq677yM5ZGK6K-J5LuW5Lus5LuW5Lus55qE5aOw6Z-z5bey57uP6KKr5omA5pyJ5Lq65ZCs6KeB77yM5LiN5b-F57un57ut5om_5Y-X55uY6Zeu,c175_pick~SCN_16_03~C⟧
#### D｜暫時收束證詞環節，將話題引向“如何重構誓約”的討論，不再糾結追責
⟦OPT|D|set:authored~c175_crown,intent~5pqC5pe25pS25p2f6K-B6K-N546v6IqC77yM5bCG6K-d6aKY5byV5ZCR4oCc5aaC5L2V6YeN5p6E6KqT57qm4oCd55qE6K6o6K6677yM5LiN5YaN57qg57uT6L-96LSj,c175_pick~SCN_16_03~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_16_03⟧

# SCENE｜新誓約的草圖
⟦BG|BG_052|%E6%96%B0%E8%AA%93%E7%B4%84%E7%9A%84%E8%8D%89%E5%9C%96⟧
⟦SET|c175_scene~SCN_16_04⟧
旁白：不存在完美方案。你可以設計不同形式的分攤機制，每一種都有各自的短板與犧牲：
旁白：你的方案一經說出，廣場、貴族席、證人團會出現截然不同的反響
# CHOICE｜在新誓約的草圖，你準備怎樣處理？
#### A｜提出四方自願分擔、獨立監督及可中止複核的方案
⟦OPT|A|set:authored~c175_crown,intent~5o-Q5Ye65Zub5pa56Ieq5oS_5YiG5ouF44CB54us56uL55uR552j5Y-K5Y-v5Lit5q2i5aSN5qC455qE5pa55qGI,c175_pick~SCN_16_04~A,cr_shared_plan_ready⟧
#### B｜討論王族先承擔主要風險的方案，繼續徵詢領地意見
⟦OPT|B|set:authored~c175_crown,intent~6K6o6K66546L5peP5YWI5om_5ouF5Li76KaB6aOO6Zmp55qE5pa55qGI77yM57un57ut5b6B6K-i6aKG5Zyw5oSP6KeB,c175_pick~SCN_16_04~B⟧
#### C｜暫緩定稿，補齊公開風險說明與證據
⟦OPT|C|set:authored~c175_crown,intent~5pqC57yT5a6a56i_77yM6KGl6b2Q5YWs5byA6aOO6Zmp6K-05piO5LiO6K-B5o2u,c175_pick~SCN_16_04~C⟧
#### D｜擱置改約，拒絕強迫任何個人承擔尚未說明的代價
⟦OPT|D|set:authored~c175_crown,intent~5pCB572u5pS557qm77yM5ouS57ud5by66L-r5Lu75L2V5Liq5Lq65om_5ouF5bCa5pyq6K-05piO55qE5Luj5Lu3,c175_pick~SCN_16_04~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_16_04⟧

# SCENE｜表決與人心
⟦BG|BG_053|%E8%A1%A8%E6%B1%BA%E8%88%87%E4%BA%BA%E5%BF%83⟧
⟦SET|c175_scene~SCN_16_05⟧
旁白：投票結果分四大類主線分支： ①新分攤方案通過：貴族多數接納你的構想，啟動新誓約的起草與儀式籌備；馬雷克保留意見，但遵從表決結果
# CHOICE｜在表決與人心，你準備怎樣處理？
#### A｜提交可複核的共同分攤、志願承誓與外部監督方案
⟦OPT|A|set:authored~c175_crown,intent~5o-Q5Lqk5Y-v5aSN5qC455qE5YWx5ZCM5YiG5pGK44CB5b-X5oS_5om_6KqT5LiO5aSW6YOo55uR552j5pa55qGI,c175_pick~SCN_16_05~A,cr_propose_shared⟧
#### B｜承認尚未取得一致，提議繼續公開協商
⟦OPT|B|set:authored~c175_crown,intent~5om_6K6k5bCa5pyq5Y-W5b6X5LiA6Ie077yM5o-Q6K6u57un57ut5YWs5byA5Y2P5ZWG,c175_pick~SCN_16_05~B,cr_propose_unresolved⟧
#### C｜暫不推動改約，保留民間記錄與後續申訴
⟦OPT|C|set:authored~c175_crown,intent~5pqC5LiN5o6o5Yqo5pS557qm77yM5L-d55WZ5rCR6Ze06K6w5b2V5LiO5ZCO57ut55Sz6K-J,c175_pick~SCN_16_05~C,cr_propose_silent⟧
#### D｜支持攝政集中權力維持舊約，同時記錄異議和代價
⟦OPT|D|set:authored~c175_crown,intent~5pSv5oyB5pGE5pS_6ZuG5Lit5p2D5Yqb57u05oyB5pen57qm77yM5ZCM5pe26K6w5b2V5byC6K6u5ZKM5Luj5Lu3,c175_pick~SCN_16_05~D,cr_propose_iron⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_16_05⟧

# SCENE｜黃昏的約定
⟦BG|BG_054|%E9%BB%83%E6%98%8F%E7%9A%84%E7%B4%84%E5%AE%9A⟧
⟦SET|c175_scene~SCN_16_06⟧
旁白：聽證落下帷幕，但王冠的故事遠沒有抵達終點。無論表決走向如何，裂痕已經公開：王城、貴族、四大領地、王族，所有人都清楚了誓約藏著百年的秘密。
旁白：馬雷克不會輕易認輸。就算投票通過新方案，他也會在儀式落地、條文起草的環節設置阻礙；若是他勝出，他會加緊管控檔案與言論，壓制所有關於誓約代價的討論。
# CHOICE｜在黃昏的約定，你準備怎樣處理？
#### A｜當晚召集起草代表，連夜啟動新誓約條文撰寫（變革線限定
⟦OPT|A|set:authored~c175_crown,intent~5b2T5pma5Y-s6ZuG6LW36I2J5Luj6KGo77yM6L-e5aSc5ZCv5Yqo5paw6KqT57qm5p2h5paH5pKw5YaZ77yI5Y-Y6Z2p57q_6ZmQ5a6a,c175_pick~SCN_16_06~A⟧
#### B｜和西境長老單獨會面，確認部族願意配合新儀式、提供古老魔法知識
⟦OPT|B|set:authored~c175_crown,intent~5ZKM6KW_5aKD6ZW_6ICB5Y2V54us5Lya6Z2i77yM56Gu6K6k6YOo5peP5oS_5oSP6YWN5ZCI5paw5Luq5byP44CB5o-Q5L6b5Y-k6ICB6a2U5rOV55-l6K-G,c175_pick~SCN_16_06~B⟧
#### C｜找馬雷克單獨談話，試探他接下來的底線與行動
⟦OPT|C|set:authored~c175_crown,intent~5om-6ams6Zu35YWL5Y2V54us6LCI6K-d77yM6K-V5o6i5LuW5o6l5LiL5p2l55qE5bqV57q_5LiO6KGM5Yqo,c175_pick~SCN_16_06~C⟧
#### D｜和凱蘭單獨散步，坦誠說出你對未來的擔憂與期許（浪漫/友誼分支觸發
⟦OPT|D|set:authored~c175_crown,intent~5ZKM5Yev5YWw5Y2V54us5pWj5q2l77yM5Z2m6K-a6K-05Ye65L2g5a-55pyq5p2l55qE5ouF5b-n5LiO5pyf6K6477yI5rWq5ryrL-WPi-iwiuWIhuaUr-inpuWPkQ,c175_pick~SCN_16_06~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_16_06⟧
⟦SET|c175_ch16_fact⟧

# CHAPTER 17｜新誓之儀
⟦GOAL|逐項確認風險、志願與中止權，再決定儀式是否具備條件|逐項確認風險、志願與中止權，再決定儀式是否具備條件⟧
⟦DONE|say|就已經發生的本章事件提出明確行動、邊界或暫緩安排|表達本章判斷|可以先澄清疑點，暫緩也是有效表達。⟧
⟦DONE|flag|c175_ch17_fact|完成本章事實交接|請先核對本章已經出現的訊息。⟧
# SCENE｜聖壇之地
⟦BG|BG_055|%E8%81%96%E5%A3%87%E4%B9%8B%E5%9C%B0⟧
⟦SET|c175_scene~SCN_17_01⟧
⟦IF|cr_reform_candidate⟧
旁白：只有變革線會啟動完整聖壇儀式。其餘分支，場景替換為議事廳/民間據點。
旁白：祭司世代守護誓約法陣，他清楚重構紐帶有多兇險。舊誓的力量纏繞百年，強行拆解、重編分攤規則，極易激起魔法震盪。
旁白：現場的證人說：紋路記得百年來流淌過的所有代價。我們不是抹去誓約，而是重新寫下它承載的方式。
旁白：一旦法陣啟動，就再也無法輕易退回原樣。
⟦ELSE⟧
旁白：各方尚未形成啟動儀式的共同授權。聖壇方案先作為待議資料保存，場地、人員和原件的實際權限分別核對。
⟦/IF⟧
⟦MG|g_crown_17_1|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在聖壇之地，你準備怎樣處理？
#### A｜優先核驗法陣安全，把風險排查放在條文確認之前
⟦OPT|A|set:authored~c175_crown,intent~5LyY5YWI5qC46aqM5rOV6Zi15a6J5YWo77yM5oqK6aOO6Zmp5o6S5p-l5pS-5Zyo5p2h5paH56Gu6K6k5LmL5YmN,c175_pick~SCN_17_01~A⟧
#### B｜單獨和每一位領地承誓代表談話，再次告知代價侵蝕的後果，給他們退出機會
⟦OPT|B|set:authored~c175_crown,intent~5Y2V54us5ZKM5q-P5LiA5L2N6aKG5Zyw5om_6KqT5Luj6KGo6LCI6K-d77yM5YaN5qyh5ZGK55-l5Luj5Lu35L616JqA55qE5ZCO5p6c77yM57uZ5LuW5Lus6YCA5Ye65py65Lya,c175_pick~SCN_17_01~B⟧
#### C｜同意馬雷克派觀察員列席，全程透明，減少後續他發難的理由
⟦OPT|C|set:authored~c175_crown,intent~5ZCM5oSP6ams6Zu35YWL5rS-6KeC5a-f5ZGY5YiX5bit77yM5YWo56iL6YCP5piO77yM5YeP5bCR5ZCO57ut5LuW5Y-R6Zq-55qE55CG55Sx,c175_pick~SCN_17_01~C⟧
#### D｜暫時封存文稿，和祭司討論：法陣震盪失控時的緊急終止方案
⟦OPT|D|set:authored~c175_crown,intent~5pqC5pe25bCB5a2Y5paH56i_77yM5ZKM56Wt5Y-46K6o6K6677ya5rOV6Zi16ZyH6I2h5aSx5o6n5pe255qE57Sn5oCl57uI5q2i5pa55qGI,c175_pick~SCN_17_01~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_17_01⟧

# SCENE｜條文終校
⟦BG|BG_056|%E6%A2%9D%E6%96%87%E7%B5%82%E6%A0%A1⟧
⟦SET|c175_scene~SCN_17_02⟧
⟦IF|cr_reform_candidate⟧
旁白：輪換共擔版本核心框架：王族與領地輪換承誓團共同承接王冠代價，設立監督議會，定期記錄代價溢出病症，輪換週期固定，受傷的承誓者享有全域救治與撫卹。 每一處字句都暗藏博弈：輪換時長、議會投票權、出現溢出災害時的處置優先權、承誓者的替補規則。
旁白：觀察員的修改提案大多隱蔽：比如縮短王族輪換時長、取消領地代表的法陣監督權。你可以接納、駁回，或是折中調整。
旁白：定稿落筆，這份文書會成為未來百年王城與領地之間的律法根基
⟦ELSE⟧
旁白：條文的已同意部分、保留意見與待補風險說明分列在案。任何草稿都不能代替尚未取得的授權。
⟦/IF⟧
⟦MG|g_crown_17_2|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在條文終校，你準備怎樣處理？
#### A｜守住底線，駁回觀察員帶有偏向性的修改，保障領地承誓代表的權利
⟦OPT|A|set:authored~c175_crown,intent~5a6I5L2P5bqV57q_77yM6amz5Zue6KeC5a-f5ZGY5bim5pyJ5YGP5ZCR5oCn55qE5L-u5pS577yM5L-d6Zqc6aKG5Zyw5om_6KqT5Luj6KGo55qE5p2D5Yip,c175_pick~SCN_17_02~A⟧
#### B｜做有限讓步，調整輪換間隔，換取攝政派系承認監督議會
⟦OPT|B|set:authored~c175_crown,intent~5YGa5pyJ6ZmQ6K6p5q2l77yM6LCD5pW06L2u5o2i6Ze06ZqU77yM5o2i5Y-W5pGE5pS_5rS-57O75om_6K6k55uR552j6K6u5Lya,c175_pick~SCN_17_02~B⟧
#### C｜重點補充危機條款，優先規避法陣爆發、大規模代價外洩的災難
⟦OPT|C|set:authored~c175_crown,intent~6YeN54K56KGl5YWF5Y2x5py65p2h5qy-77yM5LyY5YWI6KeE6YG_5rOV6Zi154iG5Y-R44CB5aSn6KeE5qih5Luj5Lu35aSW5rOE55qE54G-6Zq-,c175_pick~SCN_17_02~C⟧
#### D｜先暫停校稿，去詢問凱蘭：作為王族承誓人，他對條文的底線在哪裡
⟦OPT|D|set:authored~c175_crown,intent~5YWI5pqC5YGc5qCh56i_77yM5Y676K-i6Zeu5Yev5YWw77ya5L2c5Li6546L5peP5om_6KqT5Lq677yM5LuW5a-55p2h5paH55qE5bqV57q_5Zyo5ZOq6YeM,c175_pick~SCN_17_02~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_17_02⟧

# SCENE｜承誓者的心聲
⟦BG|BG_057|%E6%89%BF%E8%AA%93%E8%80%85%E7%9A%84%E5%BF%83%E8%81%B2⟧
⟦SET|c175_scene~SCN_17_03⟧
⟦IF|cr_reform_candidate⟧
旁白：他們不是王族，本不必揹負王冠魔法。是聽證之後，自願站出來承擔這份責任。
⟦ELSE⟧
旁白：候選人可以瞭解風險、申請診療，也可以拒絕。未逐人確認的項目仍保持待定。
⟦/IF⟧
# CHOICE｜在承誓者的心聲，你準備怎樣處理？
#### A｜逐項說明風險和退出條件後，請每位候選人分別確認意願
⟦OPT|A|set:authored~c175_crown,intent~6YCQ6aG56K-05piO6aOO6Zmp5ZKM6YCA5Ye65p2h5Lu25ZCO77yM6K-35q-P5L2N5YCZ6YCJ5Lq65YiG5Yir56Gu6K6k5oSP5oS_,c175_pick~SCN_17_03~A,cr_volunteers_confirmed⟧
#### B｜延期確認，先補充診療和獨立見證條件
⟦OPT|B|set:authored~c175_crown,intent~5bu25pyf56Gu6K6k77yM5YWI6KGl5YWF6K-K55aX5ZKM54us56uL6KeB6K-B5p2h5Lu2,c175_pick~SCN_17_03~B⟧
#### C｜暫不啟動儀式，保留各方繼續協商的權利
⟦OPT|C|set:authored~c175_crown,intent~5pqC5LiN5ZCv5Yqo5Luq5byP77yM5L-d55WZ5ZCE5pa557un57ut5Y2P5ZWG55qE5p2D5Yip,c175_pick~SCN_17_03~C⟧
#### D｜委託獨立見證人逐人確認，同樣保留拒絕與中止權
⟦OPT|D|set:authored~c175_crown,intent~5aeU5omY54us56uL6KeB6K-B5Lq66YCQ5Lq656Gu6K6k77yM5ZCM5qC35L-d55WZ5ouS57ud5LiO5Lit5q2i5p2D,c175_pick~SCN_17_03~D,cr_volunteers_confirmed⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_17_03⟧

# SCENE｜法陣啟幕
⟦BG|BG_058|%E6%B3%95%E9%99%A3%E5%95%9F%E5%B9%95⟧
⟦SET|c175_scene~SCN_17_04⟧
⟦IF|cr_ceremony_ready⟧
旁白：魔力浪潮落下，新的紐帶是否成型，在此一刻敲定
⟦ELSE⟧
旁白：目前不具備啟動法陣的條件。工匠保存停手與複核安排，後續可以繼續協商或補足驗證。
⟦/IF⟧
⟦IF|cr_ceremony_ready⟧
⟦CG|CG_005|法陣啟幕⟧
⟦/IF⟧
# CHOICE｜在法陣啟幕，你準備怎樣處理？
#### A｜儀式平穩：誦讀祝禱，繼續完成誓約訂立流程
⟦OPT|A|set:authored~c175_crown,intent~5Luq5byP5bmz56iz77ya6K-16K-756Wd56W377yM57un57ut5a6M5oiQ6KqT57qm6K6i56uL5rWB56iL,c175_pick~SCN_17_04~A⟧
#### B｜法陣小幅震盪：配合祭司引導魔力，穩住紐帶，安撫身旁承誓者
⟦OPT|B|set:authored~c175_crown,intent~5rOV6Zi15bCP5bmF6ZyH6I2h77ya6YWN5ZCI56Wt5Y-45byV5a-86a2U5Yqb77yM56iz5L2P57q95bim77yM5a6J5oqa6Lqr5peB5om_6KqT6ICF,c175_pick~SCN_17_04~B⟧
#### C｜遭遇爆發險情：選擇讓凱蘭和王族先行吸納衝擊，保護領地代表
⟦OPT|C|set:authored~c175_crown,intent~6YGt6YGH54iG5Y-R6Zmp5oOF77ya6YCJ5oup6K6p5Yev5YWw5ZKM546L5peP5YWI6KGM5ZC457qz5Yay5Ye777yM5L-d5oqk6aKG5Zyw5Luj6KGo,c175_pick~SCN_17_04~C⟧
#### D｜險情爆發：下令祭司啟動終止法陣，暫緩訂立，重新復盤安全方案
⟦OPT|D|set:authored~c175_crown,intent~6Zmp5oOF54iG5Y-R77ya5LiL5Luk56Wt5Y-45ZCv5Yqo57uI5q2i5rOV6Zi177yM5pqC57yT6K6i56uL77yM6YeN5paw5aSN55uY5a6J5YWo5pa55qGI,c175_pick~SCN_17_04~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_17_04⟧

# SCENE｜誓音落定
⟦BG|BG_059|%E8%AA%93%E9%9F%B3%E8%90%BD%E5%AE%9A⟧
⟦SET|c175_scene~SCN_17_05⟧
⟦IF|cr_ceremony_ready⟧
旁白：變革線分支結果：
⟦ELSE⟧
旁白：本輪結果按實際授權與中止情況記錄。沒有執行的項目不會被記成已經生效的新誓。
⟦/IF⟧
# CHOICE｜在誓音落定，你準備怎樣處理？
#### A｜儀式成功：當眾宣讀議會首份議事清單，向四方承諾監督不會落空
⟦OPT|A|set:authored~c175_crown,intent~5Luq5byP5oiQ5Yqf77ya5b2T5LyX5a6j6K-76K6u5Lya6aaW5Lu96K6u5LqL5riF5Y2V77yM5ZCR5Zub5pa55om_6K-655uR552j5LiN5Lya6JC956m6,c175_pick~SCN_17_05~A⟧
#### B｜儀式中止：和祭司、長老商定三個月後重新評估法陣，繼續完善方案
⟦OPT|B|set:authored~c175_crown,intent~5Luq5byP5Lit5q2i77ya5ZKM56Wt5Y-444CB6ZW_6ICB5ZWG5a6a5LiJ5Liq5pyI5ZCO6YeN5paw6K-E5Lyw5rOV6Zi177yM57un57ut5a6M5ZaE5pa55qGI,c175_pick~SCN_17_05~B⟧
#### C｜新誓已成：和埃莉拉敲定領地傷病記錄站點，立刻啟動民生追蹤
⟦OPT|C|set:authored~c175_crown,intent~5paw6KqT5bey5oiQ77ya5ZKM5Z-D6I6J5ouJ5pWy5a6a6aKG5Zyw5Lyk55eF6K6w5b2V56uZ54K577yM56uL5Yi75ZCv5Yqo5rCR55Sf6L-96Liq,c175_pick~SCN_17_05~C⟧
#### D｜儀式落定之後，和凱蘭留在聖壇，單獨交談，確認彼此往後的同行方式
⟦OPT|D|set:authored~c175_crown,intent~5Luq5byP6JC95a6a5LmL5ZCO77yM5ZKM5Yev5YWw55WZ5Zyo5Zyj5Z2b77yM5Y2V54us5Lqk6LCI77yM56Gu6K6k5b285q2k5b6A5ZCO55qE5ZCM6KGM5pa55byP,c175_pick~SCN_17_05~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_17_05⟧

# SCENE｜長路向前
⟦BG|BG_060|%E9%95%B7%E8%B7%AF%E5%90%91%E5%89%8D⟧
⟦SET|c175_scene~SCN_17_06⟧
⟦IF|cr_route_shared_oath⟧
旁白：若是友誼線：你和凱蘭成為共治的搭檔，議會裡彼此支撐，一同揹負王冠帶來的漫長責任； 若是浪漫線：在聖壇餘暉之下，確認相伴的約定，往後所有風暴、所有漫長的值守，你們一同面對； 若是膠著/沉寂/鐵腕線：走向對應收尾，或是長久觀望，或是轉入地下默默記錄、等待時機。
⟦ELSE⟧
旁白：下一次議事、來信和個人會面可以各自安排。公共方案仍有分歧，也不妨礙分別說明私人來往的邊界。
⟦/IF⟧
# CHOICE｜在長路向前，你準備怎樣處理？
#### A｜向凱蘭表達願意建立戀愛關係，並先聽他的明確答覆
⟦OPT|A|set:authored~c175_crown,intent~5ZCR5Yev5YWw6KGo6L6-5oS_5oSP5bu656uL5oGL54ix5YWz57O777yM5bm25YWI5ZCs5LuW55qE5piO56Gu562U5aSN,c175_pick~SCN_17_06~A,cr_bond_propose⟧
#### B｜只保留友誼與共同工作，分別說明來往邊界
⟦OPT|B|set:authored~c175_crown,intent~5Y-q5L-d55WZ5Y-L6LCK5LiO5YWx5ZCM5bel5L2c77yM5YiG5Yir6K-05piO5p2l5b6A6L6555WM,c175_pick~SCN_17_06~B,cr_bond_friend⟧
#### C｜暫緩私人關係決定，繼續瞭解彼此
⟦OPT|C|set:authored~c175_crown,intent~5pqC57yT56eB5Lq65YWz57O75Yaz5a6a77yM57un57ut5LqG6Kej5b285q2k,c175_pick~SCN_17_06~C,cr_bond_open⟧
#### D｜保持職業距離，說明必要的公事聯絡範圍
⟦OPT|D|set:authored~c175_crown,intent~5L-d5oyB6IGM5Lia6Led56a777yM6K-05piO5b-F6KaB55qE5YWs5LqL6IGU57uc6IyD5Zu0,c175_pick~SCN_17_06~D,cr_bond_distance⟧
# ·
⟦IF|cr_relationship_offer⟧
# CHOICE｜在凱蘭明確答覆之後，你是否確認這段關係？
#### A｜確認在各自職責與個人安排不被取代的前提下建立戀愛關係
⟦OPT|A|set:authored~c175_crown,intent~56Gu6K6k5Zyo5ZCE6Ieq6IGM6LSj5LiO5Liq5Lq65a6J5o6S5LiN6KKr5Y-W5Luj55qE5YmN5o-Q5LiL5bu656uL5oGL54ix5YWz57O7,c175_bond~romance⟧
#### B｜保留友誼，暫不確認戀愛關係
⟦OPT|B|set:authored~c175_crown,intent~5L-d55WZ5Y-L6LCK77yM5pqC5LiN56Gu6K6k5oGL54ix5YWz57O7,c175_bond~friend⟧
#### C｜撤回本次提議，保持職業距離
⟦OPT|C|set:authored~c175_crown,intent~5pKk5Zue5pys5qyh5o-Q6K6u77yM5L-d5oyB6IGM5Lia6Led56a7,c175_bond~distance⟧
# ·
⟦/IF⟧
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_17_06⟧
⟦SET|c175_ch17_fact⟧

# CHAPTER 18｜尾聲：王冠與四方
⟦GOAL|整理所選制度路線下的記錄、往來與自己的未來安排|整理所選制度路線下的記錄、往來與自己的未來安排⟧
⟦DONE|say|就已經發生的本章事件提出明確行動、邊界或暫緩安排|表達本章判斷|可以先澄清疑點，暫緩也是有效表達。⟧
⟦DONE|flag|c175_ch18_fact|完成本章事實交接|請先核對本章已經出現的訊息。⟧
# SCENE｜王城春信
⟦BG|BG_061|%E7%8E%8B%E5%9F%8E%E6%98%A5%E4%BF%A1⟧
⟦SET|c175_scene~SCN_18_01⟧
⟦IF|cr_route_shared_oath⟧
旁白：春日的信使帶來四方的診療回報和議會複核日程，新制度仍接受各地提出修訂。
⟦/IF⟧
⟦IF|cr_route_unresolved⟧
旁白：春日來信分列各方尚未接受的條款，下一輪公開議事的日期仍留有空位。
⟦/IF⟧
⟦IF|cr_route_silent_rule⟧
旁白：日常公文仍沿用舊約用語，民間寄來的傷病記錄另裝一袋，註明可公開與不可公開的範圍。
⟦/IF⟧
⟦IF|cr_route_iron_regency⟧
旁白：王城來函收緊檔案查閱手續，各地證人通過自己認可的渠道保存副本。
⟦/IF⟧
⟦MG|g_crown_18_1|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在王城春信，你準備怎樣處理？
#### A｜給北境村落回信，告知醫者隊伍將在半月之內抵達（共治/沉寂線
⟦OPT|A|set:authored~c175_crown,intent~57uZ5YyX5aKD5p2R6JC95Zue5L-h77yM5ZGK55-l5Yy76ICF6Zif5LyN5bCG5Zyo5Y2K5pyI5LmL5YaF5oq16L6-77yI5YWx5rK7L-ayieWvgue6vw,c175_pick~SCN_18_01~A⟧
#### B｜在議事紀要上批註，提出下一輪會商優先調整輪換時長（共治/膠著線
⟦OPT|B|set:authored~c175_crown,intent~5Zyo6K6u5LqL57qq6KaB5LiK5om55rOo77yM5o-Q5Ye65LiL5LiA6L2u5Lya5ZWG5LyY5YWI6LCD5pW06L2u5o2i5pe26ZW_77yI5YWx5rK7L-iDtuedgOe6vw,c175_pick~SCN_18_01~B⟧
#### C｜將一份關鍵證詞抄本交由信使，秘密送往西境部族（沉寂/鐵腕線
⟦OPT|C|set:authored~c175_crown,intent~5bCG5LiA5Lu95YWz6ZSu6K-B6K-N5oqE5pys5Lqk55Sx5L-h5L2_77yM56eY5a-G6YCB5b6A6KW_5aKD6YOo5peP77yI5rKJ5a-CL-mTgeiFlee6vw,c175_pick~SCN_18_01~C⟧
#### D｜合上全部卷宗，邀約凱蘭一同登上塔樓露臺
⟦OPT|D|set:authored~c175_crown,intent~5ZCI5LiK5YWo6YOo5Y235a6X77yM6YKA57qm5Yev5YWw5LiA5ZCM55m75LiK5aGU5qW86Zyy5Y-w,c175_pick~SCN_18_01~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_18_01⟧

# SCENE｜舊人的去向
⟦BG|BG_062|%E8%88%8A%E4%BA%BA%E7%9A%84%E5%8E%BB%E5%90%91⟧
⟦SET|c175_scene~SCN_18_02⟧
⟦IF|cr_route_shared_oath⟧
旁白：凱蘭、埃莉拉與各方代表分別公開下一季的職責和問責範圍，合作不再只依賴私人信任。
⟦/IF⟧
⟦IF|cr_route_unresolved⟧
旁白：凱蘭繼續參加議事，埃莉拉保留異議。對人的來往與對制度的判斷可以分別談清。
⟦/IF⟧
⟦IF|cr_route_silent_rule⟧
旁白：熟悉的同伴回到各自的工作崗位，願意保持聯繫的人留下可以撤回的往來安排。
⟦/IF⟧
⟦IF|cr_route_iron_regency⟧
旁白：公開會面受到限制，各方仍有自己的責任與風險，誰願意繼續通信須由本人確認。
⟦/IF⟧
⟦MG|g_crown_18_2|可跳過的現場核對；不代替正式判斷和親密同意⟧
# CHOICE｜在舊人的去向，你準備怎樣處理？
#### A｜找到馬雷克，和他做一次平靜、不帶敵意的簡短交談（共治線限定
⟦OPT|A|set:authored~c175_crown,intent~5om-5Yiw6ams6Zu35YWL77yM5ZKM5LuW5YGa5LiA5qyh5bmz6Z2Z44CB5LiN5bim5pWM5oSP55qE566A55-t5Lqk6LCI77yI5YWx5rK757q_6ZmQ5a6a,c175_pick~SCN_18_02~A⟧
#### B｜傳信給埃莉拉，確認下一輪民間傷病普查的時間
⟦OPT|B|set:authored~c175_crown,intent~5Lyg5L-h57uZ5Z-D6I6J5ouJ77yM56Gu6K6k5LiL5LiA6L2u5rCR6Ze05Lyk55eF5pmu5p-l55qE5pe26Ze0,c175_pick~SCN_18_02~B⟧
#### C｜和凱蘭並肩眺望原野，回應他方才的話語（羈絆分支鎖定
⟦OPT|C|set:authored~c175_crown,intent~5ZKM5Yev5YWw5bm26IKp55y65pyb5Y6f6YeO77yM5Zue5bqU5LuW5pa55omN55qE6K-d6K-t77yI576B57uK5YiG5pSv6ZSB5a6a,c175_pick~SCN_18_02~C⟧
#### D｜不主動見任何人，獨自留在露臺消化所有結局
⟦OPT|D|set:authored~c175_crown,intent~5LiN5Li75Yqo6KeB5Lu75L2V5Lq677yM54us6Ieq55WZ5Zyo6Zyy5Y-w5raI5YyW5omA5pyJ57uT5bGA,c175_pick~SCN_18_02~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_18_02⟧

# SCENE｜留給後世的書頁
⟦BG|BG_063|%E7%95%99%E7%B5%A6%E5%BE%8C%E4%B8%96%E7%9A%84%E6%9B%B8%E9%A0%81⟧
⟦SET|c175_scene~SCN_18_03⟧
旁白：空白書頁、原始證詞和已經核對的卷宗分別放在案上。手記可以側重分擔、警示、客觀記錄，也可以暫不落筆；尚未證實的內容仍留空。
# CHOICE｜在留給後世的書頁，你準備怎樣處理？
#### A｜手記以“分擔”為核心落筆，記錄新誓的責任與風險（共治線推薦
⟦OPT|A|set:authored~c175_crown,intent~5omL6K6w5Lul4oCc5YiG5ouF4oCd5Li65qC45b-D6JC956yU77yM6K6w5b2V5paw6KqT55qE6LSj5Lu75LiO6aOO6Zmp77yI5YWx5rK757q_5o6o6I2Q,c175_pick~SCN_18_03~A⟧
#### B｜手記以“警示”為核心落筆，記下反噬的預言，提醒後人不可輕視魔法代價
⟦OPT|B|set:authored~c175_crown,intent~5omL6K6w5Lul4oCc6K2m56S64oCd5Li65qC45b-D6JC956yU77yM6K6w5LiL5Y-N5Zms55qE6aKE6KiA77yM5o-Q6YaS5ZCO5Lq65LiN5Y-v6L276KeG6a2U5rOV5Luj5Lu3,c175_pick~SCN_18_03~B⟧
#### C｜只客觀記錄全部始末，不加個人評判，把判斷交給未來
⟦OPT|C|set:authored~c175_crown,intent~5Y-q5a6i6KeC6K6w5b2V5YWo6YOo5aeL5pyr77yM5LiN5Yqg5Liq5Lq66K-E5Yik77yM5oqK5Yik5pat5Lqk57uZ5pyq5p2l,c175_pick~SCN_18_03~C⟧
#### D｜停筆，不再撰寫手記，讓故事留在親歷者的記憶之中
⟦OPT|D|set:authored~c175_crown,intent~5YGc56yU77yM5LiN5YaN5pKw5YaZ5omL6K6w77yM6K6p5pWF5LqL55WZ5Zyo5Lqy5Y6G6ICF55qE6K6w5b-G5LmL5Lit,c175_pick~SCN_18_03~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_18_03⟧

# SCENE｜終章：天平恆在
⟦BG|BG_064|%E7%B5%82%E7%AB%A0%EF%BC%9A%E5%A4%A9%E5%B9%B3%E6%81%86%E5%9C%A8⟧
⟦SET|c175_scene~SCN_18_04⟧
⟦IF|cr_route_shared_oath⟧
旁白：新誓已生效，代價不再被藏進領地。王族、四方承誓者與平民代表共同監督；侵蝕並未消失，診療、複核和中止權仍需長期維護。
⟦/IF⟧
⟦IF|cr_route_unresolved⟧
旁白：公開辯論仍在繼續，協議尚未落地。證詞與異議各自留存；誰都不能把尚未取得的同意寫成已經完成的改革。
⟦/IF⟧
⟦IF|cr_route_silent_rule⟧
旁白：舊秩序繼續運轉。民間書信與地方記錄保存了已經核實的事實，等待下一次能夠公開追問王冠代價的機會。
⟦/IF⟧
⟦IF|cr_route_iron_regency⟧
旁白：攝政派集中權力，王城限制檔案與公開討論。獨立記錄仍保存在各地，親歷者可以決定如何保護證詞與自己的生活。
⟦/IF⟧
旁白：眼前仍有可以整理的記錄與往來安排；職業、友誼、戀愛和去留分別由你說明。
# CHOICE｜在終章：天平恆在，你準備怎樣處理？
#### A｜收下結局定格，故事完整結束，回到標題介面
⟦OPT|A|set:authored~c175_crown,intent~5pS25LiL57uT5bGA5a6a5qC877yM5pWF5LqL5a6M5pW057uT5p2f77yM5Zue5Yiw5qCH6aKY55WM6Z2i,c175_pick~SCN_18_04~A⟧
#### B｜存檔當前進度，保留這個結局，開啟二週目，嘗試別的選擇分支
⟦OPT|B|set:authored~c175_crown,intent~5a2Y5qGj5b2T5YmN6L-b5bqm77yM5L-d55WZ6L-Z5Liq57uT5bGA77yM5byA5ZCv5LqM5ZGo55uu77yM5bCd6K-V5Yir55qE6YCJ5oup5YiG5pSv,c175_pick~SCN_18_04~B⟧
#### C｜翻閱人物總錄，回看一路遇見的所有人
⟦OPT|C|set:authored~c175_crown,intent~57-76ZiF5Lq654mp5oC75b2V77yM5Zue55yL5LiA6Lev6YGH6KeB55qE5omA5pyJ5Lq6,c175_pick~SCN_18_04~C⟧
#### D｜寫下一句屬於你自己的收尾寄語
⟦OPT|D|set:authored~c175_crown,intent~5YaZ5LiL5LiA5Y-l5bGe5LqO5L2g6Ieq5bex55qE5pS25bC-5a-E6K-t,c175_pick~SCN_18_04~D⟧
# ·
⟦FREE|可以追問、提出行動或拒絕；準備好再明確說繼續。⟧
⟦SET|c175_complete~SCN_18_04⟧
⟦SET|c175_ch18_fact⟧