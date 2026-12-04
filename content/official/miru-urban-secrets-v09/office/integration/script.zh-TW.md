# CHAPTER 1｜星期一，他成了我的下屬
⟦ORIENT|bg⟧
⟦SET|native_v2⟧
⟦SET|authored~miru_urban_v09⟧
⟦CHAR|你|f|32|f2|Player|%E8%82%A9%E9%95%BF%E6%B7%B1%E6%A3%95%E5%8F%91%EF%BC%8C%E5%88%A9%E8%90%BD%E5%89%AA%E8%A3%81%E6%B7%B1%E8%89%B2%E8%A5%BF%E8%A3%85%EF%BC%8C%E6%A3%95%E8%89%B2%E7%9C%BC%E7%9D%9B%EF%BC%8C%E5%8F%AF%E7%94%B1%E7%8E%A9%E5%AE%B6%E4%BF%AE%E6%94%B9%E5%A4%96%E8%B2%8C%EF%BC%9B%E9%BB%98%E8%AE%A4%E6%88%90%E5%B9%B4%E5%A5%B3%E6%80%A7⟧
⟦CHAR|Adrian|m|34|m2|Adrian|%E6%B7%B1%E6%A3%95%E7%9F%AD%E5%8F%91%EF%BC%8C%E7%81%B0%E7%BB%BF%E8%89%B2%E7%9C%BC%E7%9D%9B%EF%BC%8C%E4%BF%AE%E9%95%BF%E8%BA%AB%E5%BD%A2%EF%BC%8C%E7%81%B0%E8%93%9D%E8%A1%AC%E8%A1%AB%E3%80%81%E6%B7%B1%E8%89%B2%E5%A4%A7%E8%A1%A3%EF%BC%8C%E5%B7%A6%E7%9C%89%E7%BB%86%E7%96%A4|Adrian⟧
⟦CHAR|Martin|m|43|m2|Martin|%E6%B5%85%E6%A3%95%E5%A4%B4%E5%8F%91%E3%80%81%E6%B5%B7%E5%86%9B%E8%93%9D%E8%A5%BF%E8%A3%85%E3%80%81%E9%93%B6%E8%89%B2%E8%A2%96%E6%89%A3|Martin⟧
⟦CHAR|Rachel|f|41|f2|Rachel|%E9%BB%91%E8%89%B2%E9%BD%90%E8%82%A9%E7%9B%B4%E5%8F%91%EF%BC%8C%E6%B7%B1%E6%A3%95%E7%9C%BC%EF%BC%8C%E7%BB%86%E9%87%91%E5%B1%9E%E6%A1%86%E7%9C%BC%E9%95%9C%EF%BC%8C%E7%82%AD%E7%81%B0%E8%A5%BF%E8%A3%85|Rachel⟧
⟦CHAR|人事经理|f|35|f2|HR%20Manager||%E4%BA%BA%E4%BA%8B%E7%B6%93%E7%90%86⟧
⟦CHAR|供应商|f|35|f2|Vendor||%E4%BE%9B%E6%87%89%E5%95%86⟧
⟦CHAR|客户|f|35|f2|Client||%E5%AE%A2%E6%88%B6⟧
⟦CHAR|客户代表|f|35|f2|Client%20Representative||%E5%AE%A2%E6%88%B6%E4%BB%A3%E8%A1%A8⟧
⟦CHAR|律师|f|35|f2|Lawyer||%E5%BE%8B%E5%B8%AB⟧
⟦CHAR|摄影师|f|35|f2|Photographer||%E6%94%9D%E5%BD%B1%E5%B8%AB⟧
⟦CHAR|管理员|f|35|f2|Archivist||%E7%AE%A1%E7%90%86%E5%93%A1⟧
⟦CHAR|老客户|f|35|f2|Former%20Client||%E8%80%81%E5%AE%A2%E6%88%B6⟧
⟦CHAR|证人|f|35|f2|Witness||%E8%AD%89%E4%BA%BA⟧
⟦CHAR|调查助理|f|35|f2|Investigation%20Assistant||%E8%AA%BF%E6%9F%A5%E5%8A%A9%E7%90%86⟧
⟦CHAR|调查员|f|35|f2|Investigator||%E8%AA%BF%E6%9F%A5%E5%93%A1⟧
⟦SET|cast_all⟧
⟦GOAL|%E6%B1%BA%E5%AE%9A%E6%98%AF%E5%90%A6%E8%AE%93%E5%85%AC%E5%8F%B8%E7%9F%A5%E9%81%93%E9%82%A3%E5%80%8B%E5%90%BB|Decide%20whether%20the%20company%20should%20know%20about%20the%20kiss⟧
⟦DONE|flag|office_c01_seen|看到關鍵事實|旁白：照片邊緣還有半個佩戴酒會工作證的人影。⟧
⟦DONE|say|表達要先備案或先保存查證的意圖|決定郵件處理|旁白：此刻，你可以說清自己的態度，也可以選擇暫緩。⟧

# SCENE｜會議室
⟦BG|office_c01s01|%E6%9C%83%E8%AD%B0%E5%AE%A4⟧
⟦BGM|us09_office_urban_slowburn⟧
⟦TIME|09%3A00⟧
旁白：星期一上午九點，你的咖啡還沒喝一口，Rachel便把一份新人簡歷放在你面前。
Rachel：“Adrian Cole，三十四歲。以後他負責我們最難搞的那個客戶。”
旁白：門開了。深灰西裝、深棕色頭髮，還有那雙你在週六凌晨見過的眼睛。
Adrian：“很高興認識你，創意總監。”
旁白：他把手伸到你面前，臉上看不出半點私人情緒。
旁白：週六那個沒有交換姓氏的吻，突然有了一個極其不合適的姓氏。
旁白：他松開握手的那一刻，目光掃過你的耳側，下一秒卻轉向Rachel詢問專案期限。
⟦MG|office_extra01|%E4%BC%9A%E8%AE%AE%E5%AE%A4%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜茶水間
⟦BG|office_c01s02|%E8%8C%B6%E6%B0%B4%E9%96%93⟧
⟦BGM|us09_office_urban_slowburn⟧
⟦TIME|11%3A40⟧
旁白：咖啡機嗡嗡作響，走廊的同事陸續離開。
Adrian：“我上週六就想把這個還給你，但你走得太快。”
旁白：他從西裝內袋取出一枚銀色耳環，放在台面上。
Adrian：“入職合同是兩周前簽的。我也是今天早上才知道你會直接負責我的考核。”
旁白：外面的腳步聲靠近，他退回咖啡機另一側，拿起紙杯。
Adrian：“工作和私人關係，我不會混在一起。至於週六，我沒有忘。”
Adrian：“我原本打算週一給你打電話。現在看來，連問你週末過得怎樣，都得先看場合。”
⟦FREE⟧


# SCENE｜地下車庫
⟦BG|office_c01s03|%E5%9C%B0%E4%B8%8B%E8%BB%8A%E5%BA%AB⟧
⟦BGM|us09_office_urban_slowburn⟧
⟦TIME|18%3A35⟧
旁白：電梯旁只剩一排冷白色的燈，Adrian正從另一部電梯出來。
旁白：你的手機收到一封陌生郵件，標題是《需要解釋嗎，總監女士？》。
旁白：附件里是週六露台上的照片，男人側臉清晰得足以辨認。
旁白：正文只有一句：週三之前，給我一個解釋，不然董事會也會收到它。
Adrian：“那是那場酒會的照片。先保存原郵件，別急著回。”
Adrian：“如果有人想讓你後悔那個吻，我希望你至少別因為我而獨自面對。”
旁白：他望向照片邊緣，一改白天若無其事的神情。
⟦SET|office_c01_seen⟧


⟦MG|office_g01|%E7%85%A7%E7%89%87%E6%97%B6%E9%97%B4%E7%BA%BF⟧
# CHOICE｜決定匿名郵件的處理方式
#### A｜主動報告週六偶遇及匿名威脅
旁白：原郵件與偶遇時間被寫入獨立備案記錄，Rachel收到正式報告。
⟦OPT|A|set%3Aoffice_c01_A%2Cauthored~office_c01_A⟧
旁白：照片邊緣還有半個佩戴酒會工作證的人影。
#### B｜保留原郵件，先核實來源或暫緩報告
旁白：原始郵件被單獨保存，正式備案暫未建立。
⟦OPT|B|set%3Aoffice_c01_B%2Cauthored~office_c01_B⟧
旁白：照片邊緣還有半個佩戴酒會工作證的人影。

# ·

# CHAPTER 2｜全公司都在看你
⟦GOAL|%E5%AE%88%E4%BD%8F%E5%B1%AC%E6%96%BC%E4%BD%A0%E7%9A%84%E5%89%B5%E6%84%8F%E8%88%87%E7%BD%B2%E5%90%8D|Protect%20the%20credit%20for%20your%20work⟧
⟦DONE|flag|office_c02_seen|看到關鍵事實|旁白：第二封郵件的掃描件，正是三年前一份早已歸檔的調查材料。⟧
⟦DONE|say|說明是公開分工還是交獨立評審|明確署名方案|旁白：此刻，你可以說清自己的態度，也可以選擇暫緩。⟧

# SCENE｜專案區
⟦BG|office_c02s01|%E5%B0%88%E6%A1%88%E5%8D%80⟧
⟦BGM|us09_office_urban_slowburn⟧
⟦TIME|10%3A20⟧
⟦IF|office_c01_A⟧
旁白：昨晚的備案記錄已建立，Rachel只確認收到材料，尚未作出結論。
⟦ELSE⟧
旁白：昨晚的原郵件仍保存在你的私人歸檔里，暫未進入正式調查。
⟦/IF⟧
旁白：第二天，客戶的影片會議剛開始，螢幕上就出現了Adrian修改的廣告提案。
客户：“這句文案太好了，還是總監親自寫的吧？”
Adrian：“是我改的。最初的策略是她的，版本記錄里有。”
旁白：會議出現短暫的冷場。Martin放下筆，朝你們看過來。
Martin：“新來的這麼著急證明自己？”
旁白：Adrian把完整修改記錄投上螢幕；他寧可讓全場尷尬，也不肯讓別人的功勞變成自己的。
⟦MG|office_extra02|%E9%A1%B9%E7%9B%AE%E5%8C%BA%20%C2%B7%20%E5%8F%91%E8%A8%80%E4%B8%8E%E8%AE%B0%E5%BD%95⟧
⟦FREE⟧


# SCENE｜玻璃小會議室
⟦BG|office_c02s02|%E7%8E%BB%E7%92%83%E5%B0%8F%E6%9C%83%E8%AD%B0%E5%AE%A4⟧
⟦BGM|us09_office_urban_slowburn⟧
⟦TIME|13%3A15⟧
旁白：午後的陽光切過玻璃隔斷，Adrian在螢幕上調出歷年客戶提案。
Adrian：“這個口號三年前也出現過。你還記得最初是誰寫的嗎？”
旁白：資料夾里缺少兩版歷史附件，只剩最終簽字頁。
旁白：他盯著空白的版本記錄，手指在觸控板上停住。
Adrian：“我想找的是原稿，不是找誰背鍋。”
旁白：他沒有繼續解釋自己為何對一份舊廣告如此熟悉。
Adrian：“有些句子，寫出來的人可能一輩子都忘不了。”
⟦MG|office_g02|%E7%BD%B2%E5%90%8D%E6%A0%A1%E5%AF%B9⟧
⟦FREE⟧


# SCENE｜公司大廳
⟦BG|office_c02s03|%E5%85%AC%E5%8F%B8%E5%A4%A7%E5%BB%B3⟧
⟦BGM|us09_office_urban_slowburn⟧
⟦TIME|18%3A15⟧
旁白：Martin站在大理石柱旁，手裡拿著合伙人會議通知。
Martin：“投票提前了，週五。聽說最近你跟新來的配合得特別好？”
旁白：他看見Adrian從另一側走來，意味深長地笑了一下。
旁白：你的手機再次亮起，陌生帳號傳來一份三年前的掃描件。
旁白：最下方，是你熟悉得不能再熟悉的簽名。
旁白：Martin的目光在你們之間停了半秒，像是在等待一個足以印證猜測的表情。
Adrian：“這份東西，你在哪裡見過？”
⟦SET|office_c02_seen⟧


# CHOICE｜處理這份提案的署名爭議
#### A｜公開兩人的分工與版本記錄
旁白：客戶與專案組收到完整貢獻記錄，署名爭議有了公開依據。
⟦OPT|A|set%3Aoffice_c02_A%2Cauthored~office_c02_A⟧
旁白：第二封郵件的掃描件，正是三年前一份早已歸檔的調查材料。
#### B｜保留異議並交獨立評審
旁白：評審預約建立，最終提案暫緩提交。
⟦OPT|B|set%3Aoffice_c02_B%2Cauthored~office_c02_B⟧
旁白：第二封郵件的掃描件，正是三年前一份早已歸檔的調查材料。

# ·

# CHAPTER 3｜他知道你不記得的事
⟦GOAL|%E5%BC%84%E6%B8%85%E4%BB%96%E8%88%87%E4%BD%A0%E9%82%A3%E6%AE%B5%E9%81%8E%E5%8E%BB%E7%9A%84%E9%97%9C%E4%BF%82|Discover%20his%20connection%20to%20your%20past⟧
⟦DONE|flag|office_c03_seen|看到關鍵事實|旁白：他拿出一張印著你簽名的解聘調查附件。⟧
⟦DONE|say|詢問他與舊案的關聯，獲知他的舊雇主，或者暫停私人關係，要求先走正式檔案程序|明確處理意向|旁白：他拿出一張印著你簽名的解聘調查附件。 你可以說明自己願意怎樣處理。⟧

# SCENE｜檔案室
⟦BG|office_c03s01|%E6%AA%94%E6%A1%88%E5%AE%A4⟧
⟦BGM|us09_office_urban_slowburn⟧
⟦IF|office_c02_A⟧
旁白：客戶已經收到公開署名記錄，檔案調閱有了明確來源。
⟦ELSE⟧
旁白：獨立評審已經登記署名爭議，檔案仍待核驗。
⟦/IF⟧
旁白：檔案室的日光燈照得掃描件發白，三年前的創意編號赫然在右上角。
Adrian：“他們把這份東西歸為客戶資料洩露，不是創意爭議。”
旁白：他用鉛筆在兩個不連續的頁碼間畫了一道線。
旁白：文件中間少了整整一頁。
旁白：紙頁翻動的聲音格外刺耳；被刪去的那一頁可能比留下來的簽名更重要。
⟦MG|office_extra03|%E6%A1%A3%E6%A1%88%E5%AE%A4%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜客戶酒會
⟦BG|office_c03s02|%E5%AE%A2%E6%88%B6%E9%85%92%E6%9C%83⟧
⟦BGM|us09_office_urban_slowburn⟧
旁白：酒會的侍者端來香檳，客戶笑著背出那句獲獎廣告詞。
Adrian：“最早寫的是“別等城市睡著”，後來他們把睡著改成醒來。”
旁白：客戶舉杯的手頓住，問他怎麼知道廢稿。
旁白：他看向你，第一次沒有替場面圓過去。
旁白：客戶那聲遲疑的笑，讓一場原本為你準備的慶功酒會突然變了味。
⟦MG|office_extra04|%E5%AE%A2%E6%88%B7%E9%85%92%E4%BC%9A%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜酒店露台
⟦BG|office_c03s03|%E9%85%92%E5%BA%97%E9%9C%B2%E5%8F%B0⟧
⟦BGM|us09_office_urban_slowburn⟧
旁白：酒店露台的欄桿冰冷，週六那晚的燈串還亮著。
Adrian：“我寫過那份廣告，也曾經為它丟掉工作。”
旁白：他沒有碰你，只把折好的紙放在欄桿上。
旁白：紙頁下方是你的簽名，標題卻是解聘調查附件。
Adrian：“我有時候真希望那個晚上遇見的是另一個人。至少我還能心安理得地喜歡她。”
Adrian：“那晚我想再吻你一次。現在我連你願不願意見我，都不敢猜。”
⟦SET|office_c03_seen⟧


# CHOICE｜決定如何面對他知道你不記得的事
#### A｜詢問他與舊案的關聯，獲知他的舊雇主
旁白：Adrian允許舊雇主名稱進入獨立記錄，調查範圍擴展到他的原工作室。
⟦OPT|A|set%3Aoffice_c03_A%2Cauthored~office_c03_A⟧
旁白：他拿出一張印著你簽名的解聘調查附件。
#### B｜暫停私人關係，要求先走正式檔案程序
旁白：私人邀約停止，檔案請求改由正式渠道提交。
⟦OPT|B|set%3Aoffice_c03_B%2Cauthored~office_c03_B⟧
旁白：他拿出一張印著你簽名的解聘調查附件。

# ·

# CHAPTER 4｜一份遲到了三年的道歉
⟦GOAL|%E9%9D%A2%E5%B0%8D%E9%81%B2%E5%88%B0%E4%B8%89%E5%B9%B4%E7%9A%84%E7%9C%9F%E7%9B%B8|Face%20a%20truth%20three%20years%20overdue⟧
⟦DONE|flag|office_c04_seen|看到關鍵事實|旁白：舊供應商說，當年有人要求只保留最後一頁。⟧
⟦DONE|say|請求獨立調查並提供自己的簽字記錄，或者先要求Adrian公開他掌握的材料，再決定是否作證|明確處理意向|旁白：舊供應商說，當年有人要求只保留最後一頁。 你可以說明自己願意怎樣處理。⟧

# SCENE｜獨立咖啡館
⟦BG|office_c04s01|%E7%8D%A8%E7%AB%8B%E5%92%96%E5%95%A1%E9%A4%A8⟧
⟦BGM|us09_office_urban_slowburn⟧
⟦IF|office_c03_A⟧
旁白：此前，Adrian允許舊雇主名稱進入獨立記錄，調查範圍擴展到他的原工作室。
⟦ELSE⟧
旁白：此前，私人邀約停止，檔案請求改由正式渠道提交。
⟦/IF⟧
旁白：咖啡館裡，他點了一杯黑咖啡，卻一直沒有喝。
Adrian：“那年我連房租都快付不起，招聘方只要打一個電話就不再聯繫我。”
旁白：他把一封退信放在桌上，日期正是你獲獎的第二天。
Adrian：“我想知道，你當時看見的究竟是甚麼。”
Adrian：“我最難熬的那個月，還看見了你領獎的採訪。我關掉了電視，卻記住了你的名字。”
⟦MG|office_extra05|%E7%8B%AC%E7%AB%8B%E5%92%96%E5%95%A1%E9%A6%86%20%C2%B7%20%E5%8F%91%E8%A8%80%E4%B8%8E%E8%AE%B0%E5%BD%95⟧
⟦FREE⟧


# SCENE｜檔案室
⟦BG|office_c04s02|%E6%AA%94%E6%A1%88%E5%AE%A4⟧
⟦BGM|us09_office_urban_slowburn⟧
旁白：檔案室的復印機吐出最後一頁，你的簽名和筆跡都是真的。
Adrian：“我不要求你說不認識這個簽名。”
旁白：他把原始目錄壓在玻璃台面上，附件編號從二跳到了四。
旁白：窗外電梯叮的一聲，檔案保管員來取回借閱夾。
旁白：同樣的簽名，曾經出現在一座獎杯旁，如今出現在一個男人失去工作的材料里。
⟦MG|office_g03|%E7%BC%BA%E5%A4%B1%E7%9A%84%E9%99%84%E4%BB%B6⟧
⟦FREE⟧


# SCENE｜法務預約室
⟦BG|office_c04s03|%E6%B3%95%E5%8B%99%E9%A0%90%E7%B4%84%E5%AE%A4⟧
⟦BGM|us09_office_urban_slowburn⟧
旁白：法務預約室的螢幕上出現舊供應商的回函。
供应商：“我有原件，但不想再被當成洩密者。”
旁白：法務將正式取證預約表推過來，收件人可由獨立律師指定。
旁白：螢幕上的一句話突然把三年前兩個截然不同的人生接在了一起。
旁白：郵件最後一句寫著：當年有人讓我只留下最後一頁。
⟦SET|office_c04_seen⟧


# CHOICE｜決定如何面對一份遲到了三年的道歉
#### A｜請求獨立調查並提供自己的簽字記錄
旁白：獨立調查預約確認，玩家的簽字原件列入待核證據。
⟦OPT|A|set%3Aoffice_c04_A%2Cauthored~office_c04_A⟧
旁白：舊供應商說，當年有人要求只保留最後一頁。
#### B｜先要求Adrian公開他掌握的材料，再決定是否作證
旁白：材料清單送交Adrian的律師，作證預約暫不成立。
⟦OPT|B|set%3Aoffice_c04_B%2Cauthored~office_c04_B⟧
旁白：舊供應商說，當年有人要求只保留最後一頁。

# ·

# CHAPTER 5｜別在公司里這樣看我
⟦GOAL|%E6%B1%BA%E5%AE%9A%E7%99%BD%E5%A4%A9%E7%9A%84%E8%BA%AB%E4%BB%BD%E8%83%BD%E5%90%A6%E8%88%87%E5%A4%9C%E6%99%9A%E5%88%86%E9%96%8B|Decide%20how%20to%20separate%20work%20from%20desire⟧
⟦DONE|flag|office_c05_seen|看到關鍵事實|旁白：次日Rachel宣佈兩人必須同赴外地提案。⟧
⟦DONE|say|啓動正式回避，改變專案負責人，或者暫停戀愛並保留專案職責，維持職業路線|明確處理意向|旁白：次日Rachel宣佈兩人必須同赴外地提案。 你可以說明自己願意怎樣處理。⟧

# SCENE｜創意評審室
⟦BG|office_c05s01|%E5%89%B5%E6%84%8F%E8%A9%95%E5%AF%A9%E5%AE%A4⟧
⟦BGM|us09_office_urban_slowburn⟧
⟦IF|office_c04_A⟧
旁白：此前，獨立調查預約確認，玩家的簽字原件列入待核證據。
⟦ELSE⟧
旁白：此前，材料清單送交Adrian的律師，作證預約暫不成立。
⟦/IF⟧
旁白：創意評審室里，Martin把署名爭議放進了合伙人考核材料。
Martin：“團隊管理也是能力，特別是對某些新員工。”
旁白：Rachel沒有接他的玩笑，只宣佈專案將由第三方獨立打分。
旁白：Adrian將自己的評分表交給秘書，未看向你的座位。
旁白：Martin說完，桌邊有人低頭偷笑；Adrian的下頜繃緊，卻沒有給對方更多談資。
⟦MG|office_extra06|%E5%88%9B%E6%84%8F%E8%AF%84%E5%AE%A1%E5%AE%A4%20%C2%B7%20%E8%A7%82%E5%AF%9F%E4%B8%8E%E9%99%88%E8%BF%B0⟧
⟦FREE⟧


# SCENE｜深夜辦公室
⟦BG|office_c05s02|%E6%B7%B1%E5%A4%9C%E8%BE%A6%E5%85%AC%E5%AE%A4⟧
⟦BGM|us09_office_urban_slowburn⟧
旁白：辦公室只剩應急燈，Adrian在你的桌上放下兩個方案。
Adrian：“一個保住原始貢獻，一個是客戶要的修改，版本記錄都在。”
旁白：他拎起外套，目光停在你桌角那枚銀色耳環上。
Adrian：“我不想以後有人說，連你喜歡我都是一次交易。”
Adrian：“你知道我今天最難忍住的是甚麼嗎？不是反駁Martin，是假裝不認識週六的你。”
Adrian：“我可以忍住不找你。可我不想假裝那個晚上對我一點都不重要。”
⟦MG|office_extra07|%E6%B7%B1%E5%A4%9C%E5%8A%9E%E5%85%AC%E5%AE%A4%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜街角餐館
⟦BG|office_c05s03|%E8%A1%97%E8%A7%92%E9%A4%90%E9%A4%A8⟧
⟦BGM|us09_office_urban_slowburn⟧
旁白：街角餐館的桌子很小，他把自己的座位向後挪了一點。
Adrian：“如果你願意繼續認識我，我先不再做你的直屬下屬。”
旁白：他把還未提交的調崗申請放在菜單旁。
旁白：餐館窗外有人撐傘匆匆經過，他的餐盤卻幾乎沒有動過。
旁白：手機彈出Rachel的差旅通知：明早，兩人赴波士頓提案。
⟦SET|office_c05_seen⟧


# CHOICE｜決定如何面對別在公司里這樣看我
#### A｜啓動正式回避，改變專案負責人
旁白：回避申請提交，專案考核臨時轉給獨立負責人。
⟦OPT|A|set%3Aoffice_c05_A%2Cauthored~office_c05_A⟧
旁白：次日Rachel宣佈兩人必須同赴外地提案。
#### B｜暫停戀愛並保留專案職責，維持職業路線
旁白：現有專案職責保留，私人交往暫停。
⟦OPT|B|set%3Aoffice_c05_B%2Cauthored~office_c05_B⟧
旁白：次日Rachel宣佈兩人必須同赴外地提案。

# ·

# CHAPTER 6｜只剩一間房？不，是兩個選擇
⟦GOAL|%E9%98%BB%E6%AD%A2%E4%B8%80%E5%BC%B5%E8%88%8A%E7%85%A7%E7%89%87%E6%94%B9%E5%AF%AB%E7%8F%BE%E5%9C%A8|Stop%20an%20old%20photograph%20from%20rewriting%20the%20present⟧
⟦DONE|flag|office_c06_seen|看到關鍵事實|旁白：截圖已經進入合伙人群聊。⟧
⟦DONE|say|向客戶糾正照片背景並留下書面記錄，或者要求對方撤回，暫不對私人細節作說明|明確處理意向|旁白：截圖已經進入合伙人群聊。 你可以說明自己願意怎樣處理。⟧

# SCENE｜波士頓客戶前台
⟦BG|office_c06s01|%E6%B3%A2%E5%A3%AB%E9%A0%93%E5%AE%A2%E6%88%B6%E5%89%8D%E5%8F%B0⟧
⟦BGM|us09_office_urban_slowburn⟧
⟦IF|office_c05_A⟧
旁白：此前，回避申請提交，專案考核臨時轉給獨立負責人。
⟦ELSE⟧
旁白：此前，現有專案職責保留，私人交往暫停。
⟦/IF⟧
旁白：波士頓酒店的前台反復核對系統，只查到一間房的預訂。
Adrian：“請給我們兩間獨立客房，附近酒店也可以。”
旁白：值班經理開始打電話，客戶代表把兩份行李寄存牌遞過來。
旁白：窗外暴雨打濕了旋轉門，城市交通開始延誤。
旁白：前台把房卡放成兩摞，玻璃門倒映出兩個終於有機會遠離辦公室的人。
⟦MG|office_extra08|%E6%B3%A2%E5%A3%AB%E9%A1%BF%E5%AE%A2%E6%88%B7%E5%89%8D%E5%8F%B0%20%C2%B7%20%E5%8F%91%E8%A8%80%E4%B8%8E%E8%AE%B0%E5%BD%95⟧
⟦FREE⟧


# SCENE｜酒店大堂
⟦BG|office_c06s02|%E9%85%92%E5%BA%97%E5%A4%A7%E5%A0%82⟧
⟦BGM|us09_office_urban_slowburn⟧
旁白：酒店大堂的沙發旁擺著兩杯熱茶，另一家酒店終於回電。
Adrian：“週六之後，我確實想過再見你。”
旁白：他將新房間確認單推到你面前，沒有坐近。
Adrian：“但我更想知道，在你不需要任何人配合的時候，你還會不會想見我。”
旁白：他笑了一下，那笑意和週六露台上的男人一模一樣，轉瞬又消失。
Adrian：“我在機場看見一家賣銀飾的店，差點走進去。後來才想起，我已經把那只耳環還給你了。”
⟦MG|office_extra09|%E9%85%92%E5%BA%97%E5%A4%A7%E5%A0%82%20%C2%B7%20%E8%A7%82%E5%AF%9F%E4%B8%8E%E9%99%88%E8%BF%B0⟧
⟦FREE⟧


# SCENE｜清晨酒店咖啡廳
⟦BG|office_c06s03|%E6%B8%85%E6%99%A8%E9%85%92%E5%BA%97%E5%92%96%E5%95%A1%E5%BB%B3⟧
⟦BGM|us09_office_urban_slowburn⟧
旁白：次晨咖啡廳，客戶代表興奮地展示公司活動的共享相冊。
客户代表：“我已經把這張發給Martin了，你們團隊看起來真有默契。”
旁白：螢幕上卻是那場紐約酒會的舊合照，文件名被誤標成昨夜。
旁白：照片里再普通不過的一個瞬間，落進不懷好意的人手裡，也能變成另一種故事。
旁白：合伙人群的未讀數字迅速跳到了九。
⟦SET|office_c06_seen⟧


# CHOICE｜決定如何面對只剩一間房？不，是兩個選擇
#### A｜向客戶糾正照片背景並留下書面記錄
旁白：客戶收到照片時間更正，原始郵件進入調查記錄。
⟦OPT|A|set%3Aoffice_c06_A%2Cauthored~office_c06_A⟧
旁白：截圖已經進入合伙人群聊。
#### B｜要求對方撤回，暫不對私人細節作說明
旁白：客戶收到撤回請求，截圖繼續由調查員獨立核查。
⟦OPT|B|set%3Aoffice_c06_B%2Cauthored~office_c06_B⟧
旁白：截圖已經進入合伙人群聊。

# ·

# CHAPTER 7｜有人希望你們相愛
⟦GOAL|%E6%B1%BA%E5%AE%9A%E9%A1%98%E6%84%8F%E5%85%AC%E9%96%8B%E5%A4%9A%E5%B0%91%E7%A7%81%E4%BA%BA%E8%A8%98%E9%8C%84|Decide%20how%20much%20of%20your%20private%20life%20to%20disclose⟧
⟦DONE|flag|office_c07_seen|看到關鍵事實|旁白：編號指向Martin助理使用的印表機。⟧
⟦DONE|say|授權獨立審查私人記錄的必要片段，或者拒絕交私密內容，改用差旅與人事證據|明確處理意向|旁白：編號指向Martin助理使用的印表機。 你可以說明自己願意怎樣處理。⟧

# SCENE｜公司聽證室
⟦BG|office_c07s01|%E5%85%AC%E5%8F%B8%E8%81%BD%E8%AD%89%E5%AE%A4⟧
⟦BGM|us09_office_tension_low⟧
⟦IF|office_c06_A⟧
旁白：此前，客戶收到照片時間更正，原始郵件進入調查記錄。
⟦ELSE⟧
旁白：此前，客戶收到撤回請求，截圖繼續由調查員獨立核查。
⟦/IF⟧
旁白：聽證室的玻璃門關閉，獨立調查員宣讀匿名舉報。
调查员：“指控是以專案機會換取私人關係，目前還沒有結論。”
旁白：Martin的名字沒有出現在舉報人一欄，附件卻排得異常整齊。
旁白：Adrian的考核記錄與週六照片被投到同一頁。
旁白：投影上那個吻被放大到足以讓陌生人研究，你們曾經以為只屬於兩個人的夜晚就這樣變成了證物。
⟦MG|office_extra10|%E5%85%AC%E5%8F%B8%E5%90%AC%E8%AF%81%E5%AE%A4%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜座位
⟦BG|office_c07s02|%E5%BA%A7%E4%BD%8D⟧
⟦BGM|us09_office_tension_low⟧
⟦IF|office_c01_A⟧
旁白：調查員調出週一已經備案的原始時間線，直接排除入職後才相識的說法。
⟦ELSE⟧
旁白：調查員先向郵件服務與人事索取獨立時間戳，原始備案缺失的部分仍待核驗。
⟦/IF⟧
旁白：座位上的顯示器列著郵件原始時間和入職合同簽署時間。
调查助理：“早於入職的偶遇與後來的專案分配，是兩件需要分別核實的事。”
旁白：她標出只需要驗證的時間段，把私人內容移出預覽窗口。
旁白：一張列印清單被夾在最後，右下角有一串設備編號。
旁白：一枚訂書釘將他的入職日期和你的提案記錄釘在一起，彷彿時間本身也被人剪輯過。
⟦MG|office_g04|%E4%B8%A4%E4%BB%BD%E8%B0%83%E6%9F%A5%E8%AE%B0%E5%BD%95⟧
⟦FREE⟧


# SCENE｜空會議室
⟦BG|office_c07s03|%E7%A9%BA%E6%9C%83%E8%AD%B0%E5%AE%A4⟧
⟦BGM|us09_office_tension_low⟧
旁白：空會議室里，Adrian將椅子拉到桌子另一端。
Adrian：“我會交我的記錄，你的隱私由你決定。”
旁白：調查助理比對設備日誌，圈出舉報附件的列印編號。
Adrian：“我以前被人冤枉過一次，所以我不會要求你僅憑喜歡就相信我。”
旁白：編號登記在Martin助理所在的樓層。
⟦SET|office_c07_seen⟧


# CHOICE｜決定如何面對有人希望你們相愛
#### A｜授權獨立審查私人記錄的必要片段
旁白：僅授權必要片段進入封閉審查，其他私密內容不交付。
⟦OPT|A|set%3Aoffice_c07_A%2Cauthored~office_c07_A⟧
旁白：編號指向Martin助理使用的印表機。
#### B｜拒絕交私密內容，改用差旅與人事證據
旁白：調查員以差旅記錄和獨立人事文件替代私密記錄。
⟦OPT|B|set%3Aoffice_c07_B%2Cauthored~office_c07_B⟧
旁白：編號指向Martin助理使用的印表機。

# ·

# CHAPTER 8｜你以為他在保護你
⟦GOAL|%E7%9C%8B%E6%B8%85%E4%BB%96%E7%82%BA%E4%BD%95%E9%81%B8%E6%93%87%E9%9B%A2%E9%96%8B%E4%BD%A0%E7%9A%84%E5%9C%98%E9%9A%8A|Understand%20why%20he%20wants%20to%20leave%20your%20team⟧
⟦DONE|flag|office_c08_seen|看到關鍵事實|旁白：律師說，他投遞簡歷時就寫下了你的名字。⟧
⟦DONE|say|直接追問入職動機並索取證據，或者暫時分開，由律師轉交所有相關資料|明確處理意向|旁白：律師說，他投遞簡歷時就寫下了你的名字。 你可以說明自己願意怎樣處理。⟧

# SCENE｜天台
⟦BG|office_c08s01|%E5%A4%A9%E5%8F%B0⟧
⟦BGM|us09_office_tension_low⟧
⟦IF|office_c07_A⟧
旁白：此前，僅授權必要片段進入封閉審查，其他私密內容不交付。
⟦ELSE⟧
旁白：此前，調查員以差旅記錄和獨立人事文件替代私密記錄。
⟦/IF⟧
旁白：天颱風很大，Adrian的調崗申請被透明文件袋壓著。
Adrian：“我寧願失去這個專案，也不想讓任何人拿我們的關係做籌碼。”
旁白：他低頭按住文件邊緣，等待人事的預約確認。
旁白：他手機上的律師來電被靜音，螢幕仍亮了幾秒。
Adrian：“我最不願意的，是有一天你想起我，只記得自己為我丟掉了甚麼。”
⟦MG|office_extra11|%E5%A4%A9%E5%8F%B0%20%C2%B7%20%E5%8F%91%E8%A8%80%E4%B8%8E%E8%AE%B0%E5%BD%95⟧
⟦FREE⟧


# SCENE｜人事辦公室
⟦BG|office_c08s02|%E4%BA%BA%E4%BA%8B%E8%BE%A6%E5%85%AC%E5%AE%A4⟧
⟦BGM|us09_office_tension_low⟧
⟦IF|office_c05_A⟧
旁白：人事確認原專案考核已經移交，調崗只涉及Adrian本人。
⟦ELSE⟧
旁白：人事確認玩家仍負責專案，任何私人安排繼續暫停。
⟦/IF⟧
旁白：人事辦公室的牆上掛著新的專案組織圖。
人事经理：“獨立小組可以接收他，也可以讓他參加外部招聘，不涉及你的考核權限。”
旁白：她將兩份流程文件分開擺放。
旁白：資料夾里夾著一張律師會面預約，收件人是Adrian。
旁白：他把自己的去留寫進表格，卻沒有在你的名字旁留下任何要求。
⟦MG|office_extra12|%E4%BA%BA%E4%BA%8B%E5%8A%9E%E5%85%AC%E5%AE%A4%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜街角書店
⟦BG|office_c08s03|%E8%A1%97%E8%A7%92%E6%9B%B8%E5%BA%97⟧
⟦BGM|us09_office_tension_low⟧
旁白：街角書店的活動海報旁，Adrian與律師正在核對一個舊案資料夾。
律师：“你最初投遞簡歷時就提到了她，今天必須把這一點解釋清楚。”
旁白：Adrian合上資料夾，沒有讓律師繼續當眾談論。
旁白：書架之間那張預約卡顯得格外刺眼，他似乎已經準備好談論一件比戀情更難開口的事。
旁白：他把會客室預約卡放在桌邊，等待你的決定。
⟦SET|office_c08_seen⟧


# CHOICE｜決定如何面對你以為他在保護你
#### A｜直接追問入職動機並索取證據
旁白：Adrian同意說明簡歷動機，預約本人參加律師會面。
⟦OPT|A|set%3Aoffice_c08_A%2Cauthored~office_c08_A⟧
旁白：律師說，他投遞簡歷時就寫下了你的名字。
#### B｜暫時分開，由律師轉交所有相關資料
旁白：私人會面取消，律師安排資料交接並保留書面答復渠道。
⟦OPT|B|set%3Aoffice_c08_B%2Cauthored~office_c08_B⟧
旁白：律師說，他投遞簡歷時就寫下了你的名字。

# ·

# CHAPTER 9｜你是他最初的目標
⟦GOAL|%E6%B1%BA%E5%AE%9A%E7%9F%A5%E9%81%93%E4%BB%96%E7%9A%84%E5%8B%95%E6%A9%9F%E4%B9%8B%E5%BE%8C%E6%98%AF%E5%90%A6%E7%B9%BC%E7%BA%8C%E7%9B%B8%E4%BF%A1|Decide%20whether%20to%20trust%20him%20after%20learning%20his%20motive⟧
⟦DONE|flag|office_c09_seen|看到關鍵事實|旁白：舊附件的創建者帳號屬於Rachel。⟧
⟦DONE|say|允許繼續查證同時保持聯絡，或者停止私人聯絡，調查完全經第三方推進|明確處理意向|旁白：舊附件的創建者帳號屬於Rachel。 你可以說明自己願意怎樣處理。⟧

# SCENE｜律師會客室
⟦BG|office_c09s01|%E5%BE%8B%E5%B8%AB%E6%9C%83%E5%AE%A2%E5%AE%A4⟧
⟦BGM|us09_office_tension_low⟧
⟦IF|office_c08_A⟧
旁白：此前，Adrian同意說明簡歷動機，預約本人參加律師會面。
⟦ELSE⟧
旁白：此前，私人會面取消，律師安排資料交接並保留書面答復渠道。
⟦/IF⟧
旁白：律師會客室的桌面鋪開入職申請及舊案卷宗。
Adrian：“我申請這家公司，是為了找到那份簽字的責任人。”
旁白：他看向你，聲音比第一次見面低得多。
Adrian：“至於那場酒會，我沒有安排，但我知道這句話現在很難讓人相信。”
Adrian：“最糟糕的是，等我發現自己真的在乎你時，我已經欠你一個解釋。”
Adrian：“我確實是衝著一個名字來的。後來我才知道，名字背後的人會讓我這麼難過。”
⟦MG|office_extra13|%E5%BE%8B%E5%B8%88%E4%BC%9A%E5%AE%A2%E5%AE%A4%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜檔案庫
⟦BG|office_c09s02|%E6%AA%94%E6%A1%88%E5%BA%AB⟧
⟦BGM|us09_office_tension_low⟧
旁白：檔案庫的管理員分別打開兩份時間戳記錄。
管理员：“簡歷在三個月前提交，酒會邀請來自另一家活動公司。”
旁白：兩份記錄能證明先後，卻無法證明他當時所有的想法。
旁白：Adrian要求將原始副本交給獨立調查員。
旁白：兩份日期相差三個月，一份解釋了他的來意，另一份卻無法解釋你們那天的心動。
⟦MG|office_extra14|%E6%A1%A3%E6%A1%88%E5%BA%93%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜河邊
⟦BG|office_c09s03|%E6%B2%B3%E9%82%8A⟧
⟦BGM|us09_office_tension_low⟧
旁白：河邊風吹動文件袋，他把資料放在長椅另一端。
Adrian：“你可以只讓律師聯繫我，也可以以後再問我。”
旁白：他站在原地，沒有靠近。
旁白：河風吹起他的大衣，他站在原地，沒有追上來，也沒有替自己討要一句原諒。
旁白：調查員發來新消息：舊附件的創建帳號登記在Rachel名下。
⟦SET|office_c09_seen⟧


# CHOICE｜決定如何面對你是他最初的目標
#### A｜允許繼續查證同時保持聯絡
旁白：私人聯絡權限保持開放，所有證據仍走獨立渠道。
⟦OPT|A|set%3Aoffice_c09_A%2Cauthored~office_c09_A⟧
旁白：舊附件的創建者帳號屬於Rachel。
#### B｜停止私人聯絡，調查完全經第三方推進
旁白：私人聯絡暫停，接下來的調查溝通由律師中介。
⟦OPT|B|set%3Aoffice_c09_B%2Cauthored~office_c09_B⟧
旁白：舊附件的創建者帳號屬於Rachel。

# ·

# CHAPTER 10｜她曾經救過你
⟦GOAL|%E9%9D%A2%E5%B0%8D%E6%9B%BE%E7%B6%93%E6%8F%90%E6%94%9C%E4%BD%A0%E7%9A%84%E4%BA%BA%E9%9A%B1%E7%9E%9E%E7%9A%84%E4%BA%8B%E5%AF%A6|Face%20what%20your%20mentor%20concealed⟧
⟦DONE|flag|office_c10_seen|看到關鍵事實|旁白：備份中還有玩家當年獲晉升的審批郵件。⟧
⟦DONE|say|正式提交證據，保護所有原始記錄，或者先由外部律師核查，避免誤指Rachel|明確處理意向|旁白：備份中還有玩家當年獲晉升的審批郵件。 你可以說明自己願意怎樣處理。⟧

# SCENE｜Rachel辦公室
⟦BG|office_c10s01|Rachel%E8%BE%A6%E5%85%AC%E5%AE%A4⟧
⟦BGM|us09_office_tension_low⟧
⟦IF|office_c09_A⟧
旁白：此前，私人聯絡權限保持開放，所有證據仍走獨立渠道。
⟦ELSE⟧
旁白：此前，私人聯絡暫停，接下來的調查溝通由律師中介。
⟦/IF⟧
旁白：Rachel辦公室的獎杯被收進了櫃子，桌上只留一份舊客戶合同。
Rachel：“當時客戶要取消整個團隊，我確實壓下過一樁洩密調查。”
旁白：她承認沒有復核每頁附件，卻否認親手替換過它。
旁白：她將公司帳號授權人員名單交給獨立調查員。
Rachel：“我曾經以為替一個年輕人擋住風波就是成全她。現在看來，我也把她推到了風波中央。”
⟦MG|office_extra15|Rachel%E5%8A%9E%E5%85%AC%E5%AE%A4%20%C2%B7%20%E8%A7%82%E5%AF%9F%E4%B8%8E%E9%99%88%E8%BF%B0⟧
⟦FREE⟧


# SCENE｜老客戶會議室
⟦BG|office_c10s02|%E8%80%81%E5%AE%A2%E6%88%B6%E6%9C%83%E8%AD%B0%E5%AE%A4⟧
⟦BGM|us09_office_tension_low⟧
⟦IF|office_c02_A⟧
旁白：客戶已經收到的共同署名記錄與原始版本互相印證。
⟦ELSE⟧
旁白：獨立評審交出先前保存的版本記錄，調查多出一次核驗流程。
⟦/IF⟧
旁白：老客戶的會議室仍掛著三年前的廣告海報。
老客户：“我記得這個年輕人，他拿來的原稿比後來版本更好。”
旁白：他從郵件歸檔里調出未獲授權的初稿發送時間。
旁白：Adrian沒有伸手取資料，等待客戶確認可以正式提交。
旁白：客戶認出原稿時，Adrian沒有露出勝利者的笑，反而一時不知道該把手放在哪裡。
⟦FREE⟧


# SCENE｜公共圖書館
⟦BG|office_c10s03|%E5%85%AC%E5%85%B1%E5%9C%96%E6%9B%B8%E9%A4%A8⟧
⟦BGM|us09_office_tension_low⟧
旁白：圖書館的公共研究桌上，獨立備份的版本記錄終於對齊。
旁白：原稿比你簽字的文件早了三周。
Adrian：“這能證明你的簽字不等於你看見過原稿。”
旁白：三年前那封晉升郵件曾是值得慶祝的消息，現在卻像一封遲來的帳單。
旁白：另一封郵件的標題卻是你的晉升審批。
⟦SET|office_c10_seen⟧


⟦MG|office_g05|%E5%A4%87%E4%BB%BD%E6%97%B6%E9%97%B4%E6%88%B3⟧
# CHOICE｜決定如何面對她曾經救過你
#### A｜正式提交證據，保護所有原始記錄
旁白：原始材料進入正式調查卷宗，Rachel獲得陳述機會。
⟦OPT|A|set%3Aoffice_c10_A%2Cauthored~office_c10_A⟧
旁白：備份中還有玩家當年獲晉升的審批郵件。
#### B｜先由外部律師核查，避免誤指Rachel
旁白：材料先進入外部律師核查清單，暫不公開指責任何人。
⟦OPT|B|set%3Aoffice_c10_B%2Cauthored~office_c10_B⟧
旁白：備份中還有玩家當年獲晉升的審批郵件。

# ·

# CHAPTER 11｜你最想保住的名字
⟦GOAL|%E6%B1%BA%E5%AE%9A%E5%A6%82%E4%BD%95%E5%9C%A8%E8%81%BD%E8%AD%89%E4%B8%AD%E8%AA%AA%E5%87%BA%E7%9C%9F%E7%9B%B8|Decide%20how%20to%20tell%20the%20truth%20at%20the%20hearing⟧
⟦DONE|flag|office_c11_seen|看到關鍵事實|旁白：一名舊員工願作證，條件是身份保密。⟧
⟦DONE|say|自願披露自己的疏忽並提交完整證據，或者先質證再決定是否主動公開，但不得銷毀材料|明確處理意向|旁白：一名舊員工願作證，條件是身份保密。 你可以說明自己願意怎樣處理。⟧

# SCENE｜聽證室
⟦BG|office_c11s01|%E8%81%BD%E8%AD%89%E5%AE%A4⟧
⟦BGM|us09_office_tension_low⟧
⟦IF|office_c10_A⟧
旁白：此前，原始材料進入正式調查卷宗，Rachel獲得陳述機會。
⟦ELSE⟧
旁白：此前，材料先進入外部律師核查清單，暫不公開指責任何人。
⟦/IF⟧
旁白：聽證室里，秘書收走了原定的合伙人投票通知。
调查员：“晉升審批與專案歸檔時間接近，我們需要分別確認責任。”
旁白：Martin坐在會議桌盡頭，一言不發。
旁白：你的名字與Adrian的舊案編號同時出現在白板上。
旁白：調查員寫下兩個名字，筆尖頓了一下；這場聽證已經不再只是兩個人的私事。
⟦MG|office_extra16|%E5%90%AC%E8%AF%81%E5%AE%A4%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜空辦公室
⟦BG|office_c11s02|%E7%A9%BA%E8%BE%A6%E5%85%AC%E5%AE%A4⟧
⟦BGM|us09_office_tension_low⟧
⟦IF|office_c09_A⟧
旁白：獨立律師確認私人聯絡獲准，但證據提交仍不經過私人聊天。
⟦ELSE⟧
旁白：律所接管聯絡；私人邀約取消，後續陳述可用書面渠道。
⟦/IF⟧
旁白：空辦公室里，Adrian把自己的書從書架拿下來。
Adrian：“證據不會因為我喜歡你就少一頁。”
旁白：他將自己的陳述稿封進信封，留下獨立律師的聯繫方式。
Adrian：“我也不會替你簽任何決定。”
Adrian：“如果你再也不想見我，我會難過。但我不會因此改變證詞。”
Adrian：“有些話我想只說給你聽，有些話我必須在所有人面前說清楚。這一次我不會弄反。”
⟦MG|office_extra17|%E7%A9%BA%E5%8A%9E%E5%85%AC%E5%AE%A4%20%C2%B7%20%E5%8F%91%E8%A8%80%E4%B8%8E%E8%AE%B0%E5%BD%95⟧
⟦FREE⟧


# SCENE｜律所
⟦BG|office_c11s03|%E5%BE%8B%E6%89%80⟧
⟦BGM|us09_office_tension_low⟧
旁白：律所的文件上夾著兩個顏色不同的標籤。
律师：“一份是你簽過的原件，一份是替換的附件，必須保全兩份。”
旁白：她說明主動披露疏忽與先行質證的不同流程。
旁白：律師把兩個版本並排放好，紙張看起來一模一樣，代價卻可能截然不同。
旁白：一封加密郵件到達：舊員工願意作證，但要求身份保密。
⟦SET|office_c11_seen⟧


# CHOICE｜決定如何面對你最想保住的名字
#### A｜自願披露自己的疏忽並提交完整證據
旁白：主動陳述進入卷宗，簽字疏忽和附件篡改分別記錄。
⟦OPT|A|set%3Aoffice_c11_A%2Cauthored~office_c11_A⟧
旁白：一名舊員工願作證，條件是身份保密。
#### B｜先質證再決定是否主動公開，但不得銷毀材料
旁白：律師登記質證請求，原始證據完整封存。
⟦OPT|B|set%3Aoffice_c11_B%2Cauthored~office_c11_B⟧
旁白：一名舊員工願作證，條件是身份保密。

# ·

# CHAPTER 12｜她不是你的敵人嗎
⟦GOAL|%E9%87%90%E6%B8%85%E7%9C%9F%E6%AD%A3%E7%9A%84%E8%B2%AC%E4%BB%BB%E8%88%87%E8%83%8C%E5%8F%9B|Untangle%20responsibility%20and%20betrayal⟧
⟦DONE|flag|office_c12_seen|看到關鍵事實|旁白：Martin手裡還有未裁剪的酒店照片。⟧
⟦DONE|say|支持證人保密並要求正式調查，或者由律師匿名提交郵件，暫不直接對質|明確處理意向|旁白：Martin手裡還有未裁剪的酒店照片。 你可以說明自己願意怎樣處理。⟧

# SCENE｜咖啡館
⟦BG|office_c12s01|%E5%92%96%E5%95%A1%E9%A4%A8⟧
⟦BGM|us09_office_tension_low⟧
⟦IF|office_c11_A⟧
旁白：此前，主動陳述進入卷宗，簽字疏忽和附件篡改分別記錄。
⟦ELSE⟧
旁白：此前，律師登記質證請求，原始證據完整封存。
⟦/IF⟧
旁白：咖啡館的角落，證人在律師陪同下交出列印郵件的副本。
证人：“Martin轉發過換頁後的版本，Rachel後來讓我別再追。”
旁白：他看向窗外，確認約見記錄沒有公開姓名。
旁白：律師收起材料，安排核查原始服務器日誌。
旁白：證人說出Martin的名字後，手中的咖啡杯在碟子上輕輕磕了一聲。
⟦MG|office_extra18|%E5%92%96%E5%95%A1%E9%A6%86%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜董事會議室
⟦BG|office_c12s02|%E8%91%A3%E4%BA%8B%E6%9C%83%E8%AD%B0%E5%AE%A4⟧
⟦BGM|us09_office_tension_low⟧
旁白：董事會議室里，Martin將當年的專案獎金表推到所有人面前。
Martin：“她拿了晉升，難道甚麼都不知道？”
旁白：獨立調查員要求他指出能證明知情的具體記錄。
旁白：他突然不再提獎金，而是轉向私人照片的問題。
旁白：Martin把私人照片擺上桌的動作太熟練，彷彿他早就等著這一刻。
⟦MG|office_extra19|%E8%91%A3%E4%BA%8B%E4%BC%9A%E8%AE%AE%E5%AE%A4%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜人事辦公室
⟦BG|office_c12s03|%E4%BA%BA%E4%BA%8B%E8%BE%A6%E5%85%AC%E5%AE%A4⟧
⟦BGM|us09_office_tension_low⟧
旁白：人事辦公室內，Rachel從自己的保留郵件夾里導出完整往來。
Rachel：“我當時覺得保住客戶比查清責任重要。”
旁白：她簽下管理責任陳述，不要求你替她解釋。
Rachel：“那時候我以為閉上眼睛，事情就過去了。沒想到有人替我睜著眼睛，等了三年。”
旁白：調查員收到Martin補交的材料，包含一張未裁剪的酒店照片。
⟦SET|office_c12_seen⟧


# CHOICE｜決定如何面對她不是你的敵人嗎
#### A｜支持證人保密並要求正式調查
旁白：證人保護申請與正式核查請求一並提交。
⟦OPT|A|set%3Aoffice_c12_A%2Cauthored~office_c12_A⟧
旁白：Martin手裡還有未裁剪的酒店照片。
#### B｜由律師匿名提交郵件，暫不直接對質
旁白：律師匿名交付郵件，證人的姓名不進入公開材料。
⟦OPT|B|set%3Aoffice_c12_B%2Cauthored~office_c12_B⟧
旁白：Martin手裡還有未裁剪的酒店照片。

# ·

# CHAPTER 13｜被刪掉的第三個人
⟦GOAL|%E6%B1%BA%E5%AE%9A%E5%A6%82%E4%BD%95%E9%9D%A2%E5%B0%8D%E7%9C%9F%E7%9B%B8%E6%9B%9D%E5%85%89%E5%BE%8C%E7%9A%84%E6%A9%9F%E6%9C%83|Choose%20your%20next%20step%20after%20the%20truth%20comes%20out⟧
⟦DONE|flag|office_c13_seen|看到關鍵事實|旁白：董事會要求你在復職和接受外部職位之間表態。⟧
⟦DONE|say|要求更正內部傳言並追究洩露，或者僅要求調查結果，不擴大私人照片流通|明確處理意向|旁白：董事會要求你在復職和接受外部職位之間表態。 你可以說明自己願意怎樣處理。⟧

# SCENE｜調查室
⟦BG|office_c13s01|%E8%AA%BF%E6%9F%A5%E5%AE%A4⟧
⟦BGM|us09_office_tension_low⟧
⟦IF|office_c12_A⟧
旁白：此前，證人保護申請與正式核查請求一並提交。
⟦ELSE⟧
旁白：此前，律師匿名交付郵件，證人的姓名不進入公開材料。
⟦/IF⟧
旁白：調查室的螢幕放大了照片，邊緣還有活動攝影師和兩名賓客。
调查员：“原圖並不是只有兩個人，也不是這次差旅期間拍攝的。”
旁白：Adrian閉了閉眼，隨後要求限制私人照片的訪問範圍。
旁白：活動相冊的原始鏈接指向紐約那場酒會。
旁白：未裁剪的照片比舉報附件多出半截露台，原本被剪掉的環境終於回到畫面里。
⟦MG|office_g06|%E5%8E%9F%E5%9B%BE%E6%AF%94%E5%AF%B9⟧
⟦FREE⟧


# SCENE｜酒店活動辦公室
⟦BG|office_c13s02|%E9%85%92%E5%BA%97%E6%B4%BB%E5%8B%95%E8%BE%A6%E5%85%AC%E5%AE%A4⟧
⟦BGM|us09_office_tension_low⟧
旁白：酒店活動辦公室內，攝影師出示經授權的原圖與分發記錄。
摄影师：“這些照片只交付給活動主辦方，我沒有寄匿名郵件。”
旁白：調查員核對內部轉發時間與匿名附件的裁剪版本。
旁白：原圖歸檔日期與舉報材料的描述相差數周。
旁白：攝影師翻動縮略圖，那場被反復引用的私人酒會重新變回一群人真實的夜晚。
⟦MG|office_extra20|%E9%85%92%E5%BA%97%E6%B4%BB%E5%8A%A8%E5%8A%9E%E5%85%AC%E5%AE%A4%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜專案區
⟦BG|office_c13s03|%E5%B0%88%E6%A1%88%E5%8D%80⟧
⟦BGM|us09_office_tension_low⟧
旁白：專案區的公告板換上了調查階段結論，錯誤時間線被糾正。
Rachel：“董事會將提供復職方案，你也可以選擇外部機會。”
旁白：Adrian在獨立小組的桌旁整理自己的名片。
旁白：螢幕上的錄用機會沒有附帶任何人的名字，你第一次擁有完全屬於自己的籌碼。
旁白：一封外部公司的職位邀請已經到達你的郵箱。
⟦SET|office_c13_seen⟧


# CHOICE｜決定如何面對被刪掉的第三個人
#### A｜要求更正內部傳言並追究洩露
旁白：調查員登記糾正傳言和追查洩露的請求。
⟦OPT|A|set%3Aoffice_c13_A%2Cauthored~office_c13_A⟧
旁白：董事會要求你在復職和接受外部職位之間表態。
#### B｜僅要求調查結果，不擴大私人照片流通
旁白：調查結果限定在必要範圍，私人照片不再擴大流通。
⟦OPT|B|set%3Aoffice_c13_B%2Cauthored~office_c13_B⟧
旁白：董事會要求你在復職和接受外部職位之間表態。

# ·

# CHAPTER 14｜你不欠他一場愛情
⟦GOAL|%E6%B1%BA%E5%AE%9A%E6%98%AF%E5%90%A6%E9%87%8D%E6%96%B0%E8%AA%8D%E8%AD%98%E9%80%99%E5%80%8B%E7%94%B7%E4%BA%BA|Decide%20whether%20to%20get%20to%20know%20him%20again⟧
⟦DONE|flag|office_c14_seen|看到關鍵事實|旁白：他的新工作將在兩周後開始。⟧
⟦DONE|say|在無直接上下級關係下嘗試戀愛，或者保留距離，優先重建事業或信任|明確處理意向|旁白：他的新工作將在兩周後開始。 你可以說明自己願意怎樣處理。⟧

# SCENE｜新專案區
⟦BG|office_c14s01|%E6%96%B0%E5%B0%88%E6%A1%88%E5%8D%80⟧
⟦BGM|us09_office_warm_piano⟧
⟦IF|office_c13_A⟧
旁白：此前，調查員登記糾正傳言和追查洩露的請求。
⟦ELSE⟧
旁白：此前，調查結果限定在必要範圍，私人照片不再擴大流通。
⟦/IF⟧
旁白：新專案區的第一份提案重新列出了所有原作者。
调查员：“舊案的署名已經糾正，管理責任另行處理。”
旁白：Adrian在公開更正通知上簽收，指尖久久停在自己的名字旁。
旁白：他將一份錄用郵件折起，放進口袋。
旁白：遲到三年的署名終於被改正，他盯著自己的名字，久久沒有翻頁。
⟦MG|office_extra21|%E6%96%B0%E9%A1%B9%E7%9B%AE%E5%8C%BA%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜餐廳
⟦BG|office_c14s02|%E9%A4%90%E5%BB%B3⟧
⟦BGM|us09_office_warm_piano⟧
⟦IF|office_c11_A⟧
旁白：主動陳述已經進入結論，玩家的管理疏忽得到單獨處理。
⟦ELSE⟧
旁白：質證報告完成後才確認簽字文件的真實範圍，不能將質證視為隱瞞。
⟦/IF⟧
旁白：餐廳的燈光暖得有些不真實，他把行業道歉信與你隔桌相對。
Adrian：“我以為收到這封信會讓我特別高興。”
旁白：他將外地工作機會擺在桌面，說明自己仍在考慮。
Adrian：“你不欠我任何東西，包括一段愛情。”
Adrian：“我把你的號碼從工作聯繫人里移出去了。只是希望有一天，它能留在私人那一欄。”
Adrian：“我想過很多次重來。如果那晚我就告訴你我的姓氏，你還會願意和我聊到凌晨嗎？”
⟦MG|office_extra22|%E9%A4%90%E5%8E%85%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜公寓樓下
⟦BG|office_c14s03|%E5%85%AC%E5%AF%93%E6%A8%93%E4%B8%8B⟧
⟦BGM|us09_office_warm_piano⟧
旁白：公寓樓下的門燈亮著，他在台階外停住。
Adrian：“如果我們繼續，就不再是老闆和下屬。”
旁白：他把手插回口袋，沒有把告別當成必須得到回答的請求。
旁白：門廳的燈亮了又暗，他沒有借告別要求一個擁抱，只把最後的話留給你。
旁白：錄用郵件寫著兩周後的入職日期。
⟦SET|office_c14_seen⟧


# CHOICE｜決定如何面對你不欠他一場愛情
#### A｜在無直接上下級關係下嘗試戀愛
旁白：僅在直屬關係已經解除後開放私人交往邀約。
⟦OPT|A|set%3Aoffice_c14_A%2Cauthored~office_c14_A⟧
旁白：他的新工作將在兩周後開始。
#### B｜保留距離，優先重建事業或信任
旁白：私人邀約暫停，職業安排繼續獨立執行。
⟦OPT|B|set%3Aoffice_c14_B%2Cauthored~office_c14_B⟧
旁白：他的新工作將在兩周後開始。

# ·

# CHAPTER 15｜最後一次叫我老闆
⟦GOAL|%E6%B1%BA%E5%AE%9A%E5%91%8A%E5%88%A5%E9%82%84%E6%98%AF%E7%82%BA%E5%BD%BC%E6%AD%A4%E7%95%99%E4%B8%80%E6%89%87%E9%96%80|Say%20goodbye%20or%20leave%20a%20door%20open⟧
⟦DONE|flag|office_c15_seen|看到關鍵事實|旁白：清晨，他將啓程去新工作地點。⟧
⟦DONE|say|明確願建立公開或私人但合規的關係，或者拒絕戀愛或約定暫時分開|明確處理意向|旁白：清晨，他將啓程去新工作地點。 你可以說明自己願意怎樣處理。⟧

# SCENE｜辦公室
⟦BG|office_c15s01|%E8%BE%A6%E5%85%AC%E5%AE%A4⟧
⟦BGM|us09_office_warm_piano⟧
⟦IF|office_c14_A⟧
旁白：此前，僅在直屬關係已經解除後開放私人交往邀約。
⟦ELSE⟧
旁白：此前，私人邀約暫停，職業安排繼續獨立執行。
⟦/IF⟧
旁白：辦公室的新門牌仍未拆封，交接與復職文件分置在兩只資料夾里。
Rachel：“這次的職業決定由你自己簽字，不和任何人的去留綁定。”
旁白：專案秘書送來獨立貢獻記錄的最終版。
旁白：Adrian的舊座位已經換成了另一個小組的資料架。
旁白：曾經隔著玻璃相望的兩張辦公桌已經不再屬於你們，空氣里卻還殘留那段無法複製的日常。
⟦MG|office_extra23|%E5%8A%9E%E5%85%AC%E5%AE%A4%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜車站咖啡店
⟦BG|office_c15s02|%E8%BB%8A%E7%AB%99%E5%92%96%E5%95%A1%E5%BA%97⟧
⟦BGM|us09_office_warm_piano⟧
旁白：車站咖啡店的電子屏滾動著外地列車時刻。
Adrian：“我能接受兩座城市，也能接受你現在不想開始。”
旁白：他攤開自己的工作日曆，留出沒有標記的空白。
旁白：他沒有替你填上任何日期。
Adrian：“我可以買下一次的車票，但我不能替你決定我們還會不會有下一次。”
⟦MG|office_extra24|%E8%BD%A6%E7%AB%99%E5%92%96%E5%95%A1%E5%BA%97%20%C2%B7%20%E8%A7%82%E5%AF%9F%E4%B8%8E%E9%99%88%E8%BF%B0⟧
⟦FREE⟧


# SCENE｜夜間河岸
⟦BG|office_c15s03|%E5%A4%9C%E9%96%93%E6%B2%B3%E5%B2%B8⟧
⟦BGM|us09_office_warm_piano⟧
旁白：夜間河岸的燈倒映在水面，城市像那晚一樣喧鬧。
Adrian：“我最後一次問你，不是以任何職務的身份。”
旁白：他將一張沒有公司抬頭的私人名片放在長椅上。
旁白：遠處傳來車流聲，前面是他自己的選擇，另一半還留給你。
旁白：清晨第一班列車的提醒從他的手機亮起。
⟦SET|office_c15_seen⟧


# CHOICE｜決定如何面對最後一次叫我老闆
#### A｜明確願建立公開或私人但合規的關係
旁白：私人關係的意向被明確記錄，具體地點與節奏仍待雙方確定。
⟦OPT|A|set%3Aoffice_c15_A%2Cauthored~office_c15_A⟧
旁白：清晨，他將啓程去新工作地點。
#### B｜拒絕戀愛或約定暫時分開
旁白：離別或暫緩得到記錄，下一次聯繫需要重新確認。
⟦OPT|B|set%3Aoffice_c15_B%2Cauthored~office_c15_B⟧
旁白：清晨，他將啓程去新工作地點。

# ·

# CHAPTER 16｜這一次，沒有秘密
⟦GOAL|%E9%81%B8%E6%93%87%E4%B8%8D%E5%86%8D%E8%A2%AB%E7%A7%98%E5%AF%86%E5%AE%9A%E7%BE%A9%E7%9A%84%E6%9C%AA%E4%BE%86|Choose%20a%20future%20no%20longer%20defined%20by%20secrets⟧
⟦DONE|flag|office_c16_seen|看到關鍵事實|旁白：新的生活不會再由那張照片決定。⟧
⟦DONE|say|確認雙方願意且獨立的戀愛承諾，或者選擇暫緩、告別或只保留友誼|明確處理意向|旁白：新的生活不會再由那張照片決定。 你可以說明自己願意怎樣處理。⟧

# SCENE｜新辦公場所
⟦BG|office_c16s01|%E6%96%B0%E8%BE%A6%E5%85%AC%E5%A0%B4%E6%89%80⟧
⟦BGM|us09_office_warm_piano⟧
⟦IF|office_c15_A⟧
旁白：此前，私人關係的意向被明確記錄，具體地點與節奏仍待雙方確定。
⟦ELSE⟧
旁白：此前，離別或暫緩得到記錄，下一次聯繫需要重新確認。
⟦/IF⟧
旁白：新的辦公桌上，一份署名更正通知與職業安排分別歸檔。
旁白：調查結論不再依賴你與Adrian是否相愛。
旁白：同事將新的專案文件遞過來，首頁清楚列著貢獻者。
旁白：窗外的城市繼續運轉，和三年前一樣忙碌。
旁白：在新的工作日，屬於你的不再只有那張總監名片，還有你親手爭回來的名聲。
⟦MG|office_extra25|%E6%96%B0%E5%8A%9E%E5%85%AC%E5%9C%BA%E6%89%80%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜酒會露台
⟦BG|office_c16s02|%E9%85%92%E6%9C%83%E9%9C%B2%E5%8F%B0⟧
⟦BGM|us09_office_warm_piano⟧
旁白：那座酒店露台重新掛起燈串，活動結束後的賓客漸漸離開。
Adrian：“我第一次見你的時候，還不知道後來會發生這麼多事。”
旁白：他站在留有距離的位置，手中是兩杯未開封的蘇打水。
Adrian：“這次，我們都知道對方是誰了。”
Adrian：“上次見面時我們只交換了名字。這一次，如果你願意，我可以從頭介紹我自己。”
⟦MG|office_extra26|%E9%85%92%E4%BC%9A%E9%9C%B2%E5%8F%B0%20%C2%B7%20%E5%8F%91%E8%A8%80%E4%B8%8E%E8%AE%B0%E5%BD%95⟧
⟦FREE⟧


# SCENE｜城市清晨
⟦BG|office_c16s03|%E5%9F%8E%E5%B8%82%E6%B8%85%E6%99%A8⟧
⟦BGM|us09_office_warm_piano⟧
旁白：清晨街道的出租車一輛輛駛過，車站廣播傳來下一班列車消息。
Adrian：“如果還有下一次見面，我希望它是你真正想要的。”
旁白：他收好自己的行李，把等待留給你。
旁白：晨光照進街角，沒有人再能把兩個人的關係寫進一份考核表。
旁白：你面前沒有簽字頁，沒有人事表，也沒有必須回答的工作郵件。
⟦SET|office_c16_seen⟧


# CHOICE｜你希望接下來怎樣生活？
#### A｜雙方同意同城戀愛，直屬利益關係解除，工作地兼容。
旁白：幾個月後，餐桌上放著兩張週末展覽票。Adrian終於不用透過你的助理約你吃飯；這次，他等的是你的回答，而不是工作郵件。
⟦OPT|A|set%3Aoffice_c16_A%2Cauthored~office_c16_A⟧
旁白：新的生活不會再由那張照片決定。
#### B｜雙方同意異地試行且工作地不同，直屬關係解除。
旁白：車站玻璃門外，他帶著雙方確認日期的車票。這不是出差，兩份獨立的行事曆終於有了共同的週末。
⟦OPT|B|set%3Aoffice_c16_B%2Cauthored~office_c16_B⟧
旁白：新的生活不會再由那張照片決定。
#### C｜玩家願意慢慢重建信任，當前無戀愛承諾。
旁白：書店活動結束後，他把推薦書單放在桌邊。你可以留下聯絡方式，也可以帶走書單，信任不必今天就恢復。
⟦OPT|C|set%3Aoffice_c16_C%2Cauthored~office_c16_C⟧
旁白：新的生活不會再由那張照片決定。
#### D｜玩家結束或拒絕私人關係。
旁白：新專案的獲獎通知列著團隊正確的署名。Adrian僅透過獲准的正式管道祝賀，不再提出私人邀約。自己的名字不需要愛情證明。
⟦OPT|D|set%3Aoffice_c16_D%2Cauthored~office_c16_D⟧
旁白：新的生活不會再由那張照片決定。

# ·
