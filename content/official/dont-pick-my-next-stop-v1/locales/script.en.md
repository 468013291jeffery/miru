# Don't Pick My Next Stop


⟦CHAR|%E8%AF%BA%E4%BA%9A|m|36|m1|36%2C%20American%2C%20mechanic%20and%20father%20co-parenting%20his%20daughter|Broad%20shoulders%2C%20short%20dark-blond%20hair%2C%20indigo%20workwear%3B%20quiet%20and%20prone%20to%20doing%20extra%20for%20others%2C%20learning%20to%20ask%20first|Noah⟧
⟦CHAR|%E9%A9%AC%E7%89%B9%E5%A5%A5|m|30|m1|30%2C%20Mexican%2C%20documentary%20cinematographer|Black%20curls%2C%20warm%20brown%20skin%2C%20old%20canvas%20jacket%3B%20seeks%20truthful%20images%20and%20will%20pay%20the%20price%20of%20not%20filming|Mateo⟧
⟦CHAR|%E8%B4%BE%E6%96%AF%E7%8F%80|m|28|m1|28%2C%20Irish%2C%20touring%20bassist%20and%20audio%20repair%20technician|Tousled%20copper-brown%20hair%2C%20black%20velvet%20stage%20jacket%3B%20hides%20missed%20commitments%20with%20humor%2C%20beginning%20to%20give%20concrete%20schedules|Jasper⟧
⟦CHAR|%E8%A5%BF%E6%8B%89%E6%96%AF|m|34|m1|34%2C%20Canadian%2C%20volunteer%20mountain%20rescuer%20and%20forestry%20technician|Dark%20brown%20buzz%20cut%2C%20olive%20raincoat%3B%20good%20at%20making%20others%20stop%2C%20he%20must%20learn%20to%20hand%20over%20his%20own%20shift|Silas⟧
⟦CHAR|%E6%9C%B1%E5%88%A9%E5%AE%89|m|37|m1|37%2C%20French%2C%20coastal%20ferry%20captain|Black%20hair%20with%20a%20little%20gray%2C%20short%20navy%20windproof%20coat%3B%20controls%20life%20by%20timetables%2C%20learning%20to%20allow%20rescheduling%20and%20reunions|Julien⟧
⟦CHAR|%E8%89%BE%E8%BE%BE|f|58|f1|58%2C%20American%2C%20interviewee%20and%20community%20archive%20volunteer|Silver%20hair%2C%20red%20raincoat%3B%20retains%20her%20right%20to%20withdraw%20and%20authorize%20again|Ada⟧

# CHAPTER 1｜The Old Car Is One-Way Only
⟦ORIENT|bg⟧
⟦SET|native_v2%2Cauthored~dont-pick-my-next-stop-v1⟧

⟦GOAL|Confirm%20departure%20conditions%20and%20preserve%20the%20chance%20to%20deliver%20to%20community%20Radio%2017|Confirm%20departure%20conditions%20and%20preserve%20the%20chance%20to%20deliver%20to%20community%20Radio%2017⟧
⟦DONE|say|The%20player%20proposes%20a%20clear%2C%20workable%20approach%20to%20travel%20costs%20and%20passenger%20boundaries|State%20your%20judgment|⟧
⟦DONE|flag|road_c01_fact|Complete%20the%20factual%20check|⟧

# SCENE｜Rental Shed · California Outskirts
⟦BG|bg_road_c01s01|Rental%20Shed%20%C2%B7%20California%20Outskirts⟧
⟦TIME|Chapter%201%2C%20Scene%201⟧

诺亚：“You booked an ocean view. The contract didn't say which side the ocean was on.”
旁白：You're Ivy, 29, an independent radio host.
旁白：Your aunt left a carload of oral-history recordings. You promised to host Radio 17's final live show.
旁白：Only authorized recordings arriving before 8 p.m. Sunday can make the farewell broadcast.


⟦MG|g_road_c01_s1|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Service Pit
⟦BG|bg_road_c01s02|Service%20Pit⟧
⟦TIME|Chapter%201%2C%20Scene%202⟧

诺亚：“New tires mean leaving 2 hours later. I won't sign off on the old ones.”
旁白：Your budget covers tires and the first night's lodging, with no room for a second large expense.
诺亚：“I'm taking things to my daughter in Salt Valley. We could share fuel costs, if you like.”
# CHOICE｜Travel Costs and Passenger Boundaries
#### A｜Replace the tires and accept Noah sharing costs as far as Salt Valley
旁白：Sharing preserves a night's lodging money. You travel together only as far as Salt Valley.
⟦OPT|A|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~5o2i6IOO5bm25o6l5Y-X6K-65Lqa5YiG5pGK6Iez55uQ6LC3%2Cshare_noah⟧
#### B｜Replace the tires at your expense and follow separate routes to Salt Valley
旁白：Switch lodging to a legal campsite. Noah keeps his own car and itinerary.
⟦OPT|B|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~5o2i6IOO5bm26Ieq5LuY77yM5oyJ5ZCE6Ieq6Lev57q_5Yiw55uQ6LC3%2Csolo_first⟧
⟦SET|journey_group~share_noah~solo_first⟧
# ·

⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Old Convenience Stop
⟦BG|bg_road_c01s03|Old%20Convenience%20Stop⟧
⟦TIME|Chapter%201%2C%20Scene%203⟧

旁白：The new tires are fitted. An interviewee's withdrawal form lies on the counter.
诺亚：“So the real valuables in this car are that plastic in the trunk?”
旁白：The form's number fades away in one spot. Someone in Salt Valley has the counterfoil.
⟦SET|road_c01_fact⟧


⟦MG|g_road_c01_s3|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧

# CHAPTER 2｜The Mechanic Who Caught Up

⟦GOAL|Confirm%20recording%20ownership%20and%20the%20withdrawal%20request|Confirm%20recording%20ownership%20and%20the%20withdrawal%20request⟧
⟦DONE|say|The%20player%20proposes%20a%20clear%2C%20workable%20approach%20to%20the%20withdrawal%20form%20and%20original%20recording|State%20your%20judgment|⟧
⟦DONE|flag|road_c02_fact|Complete%20the%20factual%20check|⟧

# SCENE｜Salt Valley Gas Station
⟦BG|bg_road_c02s01|Salt%20Valley%20Gas%20Station⟧
⟦TIME|Chapter%202%2C%20Scene%201⟧
⟦IF|share_noah⟧
旁白：Sharing preserves a night's lodging money. You travel together only as far as Salt Valley.
⟦/IF|⟧
⟦IF|solo_first⟧
旁白：Switch lodging to a legal campsite. Noah keeps his own car and itinerary.
⟦/IF|⟧

诺亚：“I'm chasing the ledger. It's signed, and I have to give it to you.”
旁白：He comes from the workshop to the agreed public meeting point and hands you the ledger first.
旁白：The withdrawal number points to a mother-and-daughter recording.


⟦MG|g_road_c02_s1|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Outdoor Court
⟦BG|bg_road_c02s02|Outdoor%20Court⟧
⟦TIME|Chapter%202%2C%20Scene%202⟧

旁白：Noah hands his daughter her shoes and explains why he's late.
诺亚：“I used to say it was too far. Today I really did leave too late.”
旁白：He leaves for his family commitment and notes his return time in his own phone.

⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Old Post Office
⟦BG|bg_road_c02s03|Old%20Post%20Office⟧
⟦TIME|Chapter%202%2C%20Scene%203⟧

艾达：“If I withdraw my voice, my daughter must be told. We both signed.”
# CHOICE｜Withdrawal Form and Original Recording
#### A｜Seal the affected original and ask mother and daughter to confirm separately
旁白：Ada signs the withdrawal receipt. Unauthorized sections leave the program.
⟦OPT|A|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~5bCB5a2Y5raJ5LqL5Y6f5Lu25bm26K-35q-N5aWz5YiG5Yir56Gu6K6k%2Cada_signed⟧
#### B｜Remove the entire tape from the program for now and seek a new Ada interview
旁白：The old tape stays sealed. A new interview needs separate broadcast permission.
⟦OPT|B|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~5pW055uY5YWI6YCA5Ye66IqC55uu77yM5Y-m5b6B6Im-6L6-55qE5paw6K6_6LCI%2Cada_new⟧
⟦SET|journey_group~ada_signed~ada_new⟧
# ·
旁白：Ada agrees to provide the number and await her daughter's separate reply.
旁白：After sealing that recording, the archive form still lacks a page of guardianship records.
⟦SET|road_c02_fact⟧
⟦CG|hl_road_02|Half%20a%20stack%20of%20permission%20forms%20and%20a%20red%20sealed%20bag%20lie%20on%20an%20empty%20counter⟧


⟦MG|g_road_c02_s3|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧

# CHAPTER 3｜Chasing a Bus He Wasn't On

⟦GOAL|Verify%20route-transfer%20information%20before%20the%20storm|Verify%20route-transfer%20information%20before%20the%20storm⟧
⟦DONE|say|The%20player%20proposes%20a%20clear%2C%20workable%20method%20for%20verifying%20the%20road%20closure|State%20your%20judgment|⟧
⟦DONE|flag|road_c03_fact|Complete%20the%20factual%20check|⟧

# SCENE｜Desert Bus Stop
⟦BG|bg_road_c03s01|Desert%20Bus%20Stop⟧
⟦TIME|Chapter%203%2C%20Scene%201⟧

马特奥：“I missed a bus. It wasn't even the one I had a ticket for.”
旁白：He's a freelance documentary cinematographer, booked to film the county fair next.
旁白：Local buses have just stopped running. Your car has space, but his filming needs separate permission.
# CHOICE｜Grounds for Verifying the Closure
#### A｜Let Mateo join, authorizing landscapes only
旁白：He turns the lens outside. Private audio and license plates stay out of frame.
⟦OPT|A|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~5YWB6K646ams54m55aWl5ZCM6KGM77yM5Y-q5o6I5p2D5ouN6aOO5pmv%2Clandscape_only⟧
#### B｜Agree to arrive separately and share public road reports
旁白：Mateo takes an authorized fair vehicle. You verify your route first.
⟦OPT|B|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~5o6l5Y-X5YiG5byA5oq16L6-5bm25Lqk5o2i5YWs5byA6Lev5Ya1%2Cmateo_separate⟧
⟦SET|journey_group~landscape_only~mateo_separate⟧
# ·


⟦MG|g_road_c03_s1|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Storm Noticeboard
⟦BG|bg_road_c03s02|Storm%20Noticeboard⟧
⟦TIME|Chapter%203%2C%20Scene%202⟧

马特奥：“The riverbed shortcut would film better. But it's closed today.”
旁白：The detour adds 40 minutes. You can still catch the fair's end.
旁白：Only 1 of the 2 notices has an update time.

⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜County Fair Loading Entrance
⟦BG|bg_road_c03s03|County%20Fair%20Loading%20Entrance⟧
⟦TIME|Chapter%203%2C%20Scene%203⟧

马特奥：“This trip's footage can be just one balloon. It's expressive enough.”
旁白：Staff confirm the closure is still active and stamp the route verification.
旁白：A temporary broadcast asks all stallholders to look for a missing shuttle.
⟦SET|road_c03_fact⟧


⟦MG|g_road_c03_s3|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧

# CHAPTER 4｜Put the Camera Down First

⟦GOAL|Confirm%20the%20missing%20shuttle%27s%20passenger%20count%20and%20assist%20a%20safe%20handover|Confirm%20the%20missing%20shuttle%27s%20passenger%20count%20and%20assist%20a%20safe%20handover⟧
⟦DONE|say|The%20player%20proposes%20a%20clear%2C%20workable%20approach%20to%20rescue%20evidence%20and%20privacy|State%20your%20judgment|⟧
⟦DONE|flag|road_c04_fact|Complete%20the%20factual%20check|⟧

# SCENE｜County Fair Information Desk
⟦BG|bg_road_c04s01|County%20Fair%20Information%20Desk⟧
⟦TIME|Chapter%204%2C%20Scene%201⟧
⟦IF|landscape_only⟧
旁白：He turns the lens outside. Private audio and license plates stay out of frame.
⟦/IF|⟧
⟦IF|mateo_separate⟧
旁白：Mateo takes an authorized fair vehicle. You verify your route first.
⟦/IF|⟧

旁白：Rain swallows the shuttle's last reported location.
马特奥：“I filmed it entering the east gate. But that was half an hour ago.”
旁白：The desk needs the last verifiable location and count, not guesses.


⟦MG|g_road_c04_s1|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Gym Transfer Point
⟦BG|bg_road_c04s02|Gym%20Transfer%20Point⟧
⟦TIME|Chapter%204%2C%20Scene%202⟧

旁白：The count sheet is missing a passenger with a walker.
# CHOICE｜Rescue Evidence and Privacy
#### A｜Ask Mateo for footage timestamps; share only rescue information publicly
旁白：Only timing evidence is used in the handover. Private footage stays local.
⟦OPT|A|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~6K-36ams54m55aWl5o-Q5L6b55S76Z2i5pe26Ze077yM5YWs5byA5Y-q55So5pWR5o-05L-h5oGv%2Cmateo_credit⟧
#### B｜Seal all footage; complete handover through lists and announcements
旁白：The transfer station rechecks the count. Footage stays sealed pending permission.
⟦OPT|B|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~6KaB5rGC5omA5pyJ55S76Z2i5bCB5a2Y77yM55So5ZCN5Y2V5LiO5bm_5pKt5a6M5oiQ5Lqk5o6l%2Cmateo_private⟧
⟦SET|journey_group~mateo_credit~mateo_private⟧
# ·
马特奥：“I'll hold the light. You check the list. The camera stays in the bag.”
旁白：The passenger arrives through another entrance. Staff confirm the name.

⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Heated Shelter
⟦BG|bg_road_c04s03|Heated%20Shelter⟧
⟦TIME|Chapter%204%2C%20Scene%203⟧

马特奥：“I like how seriously you listen. Don't get me wrong—I like your criticism too.”
旁白：He raises his palm in greeting, waiting for you to choose a toast or just a nod.
旁白：Staff point out an oral-history excerpt uploaded without permission.
⟦SET|road_c04_fact⟧
⟦CG|hl_road_04|2%20cups%20of%20hot%20soup%20leave%20wet%20rings%20on%20the%20table⟧


⟦MG|g_road_c04_s3|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧

# CHAPTER 5｜The Bassist at Lost and Found

⟦GOAL|Repair%20the%20backup%20player%20and%20trace%20the%20misquotation%27s%20source|Repair%20the%20backup%20player%20and%20trace%20the%20misquotation%27s%20source⟧
⟦DONE|say|The%20player%20proposes%20a%20clear%2C%20workable%20approach%20to%20equipment%20repair%20and%20evidence%20collection|State%20your%20judgment|⟧
⟦DONE|flag|road_c05_fact|Complete%20the%20factual%20check|⟧

# SCENE｜Desert Food Truck
⟦BG|bg_road_c05s01|Desert%20Food%20Truck⟧
⟦TIME|Chapter%205%2C%20Scene%201⟧

贾斯珀：“If you're here to claim my life, please show a 2-inch photo.”
旁白：He's a touring musician who repairs old audio gear. He can't sign recording releases for you.
旁白：Of the 2 players, only the backup can copy offline.


⟦MG|g_road_c05_s1|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Motel Laundry Room
⟦BG|bg_road_c05s02|Motel%20Laundry%20Room⟧
⟦TIME|Chapter%205%2C%20Scene%202⟧

旁白：Jasper lends an adapter from his own stage equipment.
贾斯珀：“It's an adapter loan. You don't owe me a love song next time.”
旁白：The repaired player reveals a second half completely different from the online clip.
# CHOICE｜Equipment Repair and Evidence
#### A｜Ask him to co-sign the repair record and preserve the original audio
旁白：Repairs are traceable. Jasper receives explicit technical credit.
⟦OPT|A|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~6K-35LuW5YWx5ZCM562-57u05L-u6K6w5b2V5bm25L-d55WZ5Y6f5aeL5b2V6Z-z%2Cjasper_worker⟧
#### B｜Verify with independent testing and invite him to keep his personal invitation separate
旁白：A technician checks the evidence. The invitation stays separate from the data handover.
⟦OPT|B|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~55So54us56uL5qOA5rWL5aSN5qC477yM6YKA6K-35LuW5L-d55WZ56eB5Lq66YKA57qm%2Cjasper_date⟧
⟦SET|journey_group~jasper_worker~jasper_date⟧
# ·

⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Outdoor Parking Space
⟦BG|bg_road_c05s03|Outdoor%20Parking%20Space⟧
⟦TIME|Chapter%205%2C%20Scene%203⟧

旁白：The misquotation came from a promotional preview sent to local events, not your original archive.
贾斯珀：“I'm playing the river valley tonight. If you want to listen, you can buy your own ticket.”
旁白：The organizer requires a verifiable source statement before tomorrow's opening.
⟦SET|road_c05_fact⟧


⟦MG|g_road_c05_s3|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧

# CHAPTER 6｜A Song Request Costs 1 Coin

⟦GOAL|Decide%20whether%20to%20clarify%20and%20solicit%20new%20material%20at%20the%20show|Decide%20whether%20to%20clarify%20and%20solicit%20new%20material%20at%20the%20show⟧
⟦DONE|say|The%20player%20proposes%20a%20clear%2C%20workable%20scope%20for%20public%20clarification|State%20your%20judgment|⟧
⟦DONE|flag|road_c06_fact|Complete%20the%20factual%20check|⟧

# SCENE｜River Valley Outdoor Stage
⟦BG|bg_road_c06s01|River%20Valley%20Outdoor%20Stage⟧
⟦TIME|Chapter%206%2C%20Scene%201⟧
⟦IF|mateo_credit⟧
旁白：Only timing evidence is used in the handover. Private footage stays local.
⟦/IF|⟧
⟦IF|mateo_private⟧
旁白：The transfer station rechecks the count. Footage stays sealed pending permission.
⟦/IF|⟧

贾斯珀：“Someone requested a breakup song. The jukebox says insert a coin first.”
马特奥：“I'm here. I checked filming permission separately at the entrance. I didn't bring your clips.”
旁白：Both have separate work at this event. You may refuse to appear on camera together.


⟦MG|g_road_c06_s1|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Organizer's Side Stage
⟦BG|bg_road_c06s02|Organizer%27s%20Side%20Stage⟧
⟦TIME|Chapter%206%2C%20Scene%202⟧

旁白：The organizer agrees to remove the misinformation and air an authorized clarification.
贾斯珀：“I can stop the music for 1 minute. I won't write your lines.”
旁白：Someone submits a new oral account, requesting anonymous broadcast only.
# CHOICE｜Public Scope of the Clarification
#### A｜Publicly explain only the error's source and correction; play no private recordings
旁白：The correction enters the live announcement. Anonymous new content awaits permission checks.
⟦OPT|A|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~5YWs5byA5Y-q6K6y6K-v5Lyg5p2l5rqQ5LiO5pu05q2j77yM5LiN5pKt5pS-56eB5Lq65b2V6Z-z%2Clive_correction⟧
#### B｜Request a written retraction and preserve the original show program
旁白：The organizer posts a written correction at the entrance. Audio work continues offline.
⟦OPT|B|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~6KaB5rGC5Lmm6Z2i5pKk56i_77yM5L-d55WZ5ryU5Ye655qE5Y6f5pyJ6IqC55uu%2Cquiet_correction⟧
⟦SET|journey_group~live_correction~quiet_correction⟧
# ·

⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Empty Song-Request Booth
⟦BG|bg_road_c06s03|Empty%20Song-Request%20Booth⟧
⟦TIME|Chapter%206%2C%20Scene%203⟧

贾斯珀：“I'm off to the next city tomorrow. Think about it—would you want me to come back?”
旁白：The organizer acknowledges the correction. Credit and anonymity requests are entered separately.
旁白：A receipt shows the station's old iron-bridge section is closed to traffic.
⟦SET|road_c06_fact⟧


⟦MG|g_road_c06_s3|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧

# CHAPTER 7｜No Shortcuts at Night

⟦GOAL|Arrange%20mountain%20travel%20and%20rest%20along%20the%20public%20alternative%20route|Arrange%20mountain%20travel%20and%20rest%20along%20the%20public%20alternative%20route⟧
⟦DONE|say|The%20player%20proposes%20a%20clear%2C%20workable%20approach%20to%20stops%20and%20rest|State%20your%20judgment|⟧
⟦DONE|flag|road_c07_fact|Complete%20the%20factual%20check|⟧

# SCENE｜Treeline Service Station
⟦BG|bg_road_c07s01|Treeline%20Service%20Station⟧
⟦TIME|Chapter%207%2C%20Scene%201⟧

西拉斯：“I'm a volunteer rescuer. That dotted line isn't a shortcut.”
旁白：He is delivering rescue supplies to the pass. Your routes overlap for 40 kilometers.
旁白：Strong winds are coming. A public temporary shelter is more reliable than the campsite.


⟦MG|g_road_c07_s1|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Mountain Road Lay-by
⟦BG|bg_road_c07s02|Mountain%20Road%20Lay-by⟧
⟦TIME|Chapter%207%2C%20Scene%202⟧

西拉斯：“You're allowed to be tired. Saying so doesn't cost you points.”
旁白：You can change drivers, or stop and wait for public transport.
旁白：You keep saying it's just on your way, yet you know every fresh scratch on the archive box.
# CHOICE｜Stops and Rest
#### A｜Accept traveling together in segments, with 2 rest stops
旁白：The journey is split, with time for each to leave or rest.
⟦OPT|A|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~5o6l5Y-X5YiG5q615ZCM6KGM5bm26K6-5Lik5qyh5LyR5oGv%2Csilas_drive⟧
#### B｜Wait together for public transport, preserving personal space
旁白：The shelter offers separate resting spaces; take the verified official shuttle the next day.
⟦OPT|B|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~5YWx5ZCM562J5YWs5YWx5o6l6amz5bm25L-d55WZ56eB5Lq656m66Ze0%2Csilas_wait⟧
⟦SET|journey_group~silas_drive~silas_wait⟧
# ·

⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Communal Heated Room
⟦BG|bg_road_c07s03|Communal%20Heated%20Room⟧
⟦TIME|Chapter%207%2C%20Scene%203⟧

旁白：The duty officer has verified the alternative route.
西拉斯：“I deliver supplies tonight. If you're free, I'd like tea with you, without a task attached.”
旁白：The duty board shows the bridge ahead closed. Noah's car is on the detour list.
⟦SET|road_c07_fact⟧


⟦MG|g_road_c07_s3|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧

# CHAPTER 8｜The Red Pickup, Again

⟦GOAL|Reassign%20seats%20and%20supplies%20on%20the%20blocked%20mountain%20road|Reassign%20seats%20and%20supplies%20on%20the%20blocked%20mountain%20road⟧
⟦DONE|say|The%20player%20proposes%20a%20clear%2C%20workable%20division%20of%20seats%20and%20evacuation%20tasks|State%20your%20judgment|⟧
⟦DONE|flag|road_c08_fact|Complete%20the%20factual%20check|⟧

# SCENE｜Foggy Mountain Roadblock
⟦BG|bg_road_c08s01|Foggy%20Mountain%20Roadblock⟧
⟦TIME|Chapter%208%2C%20Scene%201⟧
⟦IF|silas_drive⟧
旁白：The journey is split, with time for each to leave or rest.
⟦/IF|⟧
⟦IF|silas_wait⟧
旁白：The shelter offers separate resting spaces; take the verified official shuttle the next day.
⟦/IF|⟧

诺亚：“I'm delivering parts. I forgot to ask last time: what do you need now?”
西拉斯：“We have 4 seats. There are 5 people in the queue behind.”
旁白：One passenger with limited mobility must take the first vehicle with handrails.


⟦MG|g_road_c08_s1|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Road Evacuation Desk
⟦BG|bg_road_c08s02|Road%20Evacuation%20Desk⟧
⟦TIME|Chapter%208%2C%20Scene%202⟧

旁白：1 vehicle can leave first; 1 must await confirmation.
西拉斯：“Ordinary supplies can stay. Nobody should have to squeeze in to prove they're light.”
旁白：Official transport confirms a second run in 10 minutes.
# CHOICE｜Seats and Evacuation Roles
#### A｜Take the second run and stay at the station for the handover
旁白：Noah delivers parts first. At the waiting point, you receive the late passenger's signed receipt.
⟦OPT|A|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~6Ieq5bex6Lef56ys5LqM6Laf5bm255WZ5Zyo56uZ54K55Yqe55CG5Lqk5o6l%2Ccross_noah_wait⟧
#### B｜Check the destination with the lead vehicle; authorize staff to handle the second run
旁白：Noah and Silas change shifts at opposite ends. You record accessibility at the receiving station first.
⟦OPT|B|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~6ZqP5aS06L2m5qC45a-56JC954K577yM5o6I5p2D56uZ5ZGY5Yqe56ys5LqM6Laf%2Ccross_noah_first⟧
⟦SET|journey_group~cross_noah_wait~cross_noah_first⟧
# ·

⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜High-Ground Safety Point
⟦BG|bg_road_c08s03|High-Ground%20Safety%20Point⟧
⟦TIME|Chapter%208%2C%20Scene%203⟧

诺亚：“If I contact you again, I'll ask first. Not because you always need car repairs.”
旁白：Passengers and supplies are counted against the approved seating plan.
旁白：Noah's paper map shows an old seawall route near the final stop is now a footpath.
⟦SET|road_c08_fact⟧
⟦CG|hl_road_08|Flooded%20road%20in%20the%20distance%2C%20camping%20light%20on%20a%20half-open%20car%20window⟧


⟦MG|g_road_c08_s3|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧

# CHAPTER 9｜Even a Grounded Captain Must Walk

⟦GOAL|Verify%20the%20seawall%20route%20and%20arrange%20company%20after%20the%20sailing%20cancellation|Verify%20the%20seawall%20route%20and%20arrange%20company%20after%20the%20sailing%20cancellation⟧
⟦DONE|say|The%20player%20proposes%20a%20clear%2C%20workable%20approach%20to%20the%20high%20seawall%20route%20and%20handover|State%20your%20judgment|⟧
⟦DONE|flag|road_c09_fact|Complete%20the%20factual%20check|⟧

# SCENE｜Seawall Town Small Pier
⟦BG|bg_road_c09s01|Seawall%20Town%20Small%20Pier⟧
⟦TIME|Chapter%209%2C%20Scene%201⟧

朱利安：“The engagement charter was canceled. The flowers didn't get a refund.”
旁白：Julien is a coastal ferry captain. With the port closed, he must return shipped items along the route on foot.
旁白：A dockworker's supplementary oral-history tape is still in a locker. Collection closes in 1 hour.


⟦MG|g_road_c09_s1|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Empty Pier Restaurant
⟦BG|bg_road_c09s02|Empty%20Pier%20Restaurant⟧
⟦TIME|Chapter%209%2C%20Scene%202⟧

旁白：The old low-seawall footbridge is closed. The duty officer marks the high path on the map.
朱利安：“If we walk together, I'll go at cargo pace. Tell me if that's slow.”
# CHOICE｜High Seawall Route and Handover
#### A｜Walk with Julien to collect the tape at the high seawall locker point
旁白：Julien walks beside you pushing the freight cart. You may ask why he returned to the ferry.
⟦OPT|A|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~5o6l5Y-X5pyx5Yip5a6J5ZCM6KGM77yM5Yiw6auY5aCk5a-E5a2Y54K55Y-W5bim%2Cjules_walk⟧
#### B｜Walk the high path alone and arrange to meet him at the cinema for the handover
旁白：You verify interview willingness first. Julien brings the unopened tape to the cinema on time.
⟦OPT|B|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~54us56uL6LWw6auY5aCk77yM5LiO5LuW57qm5a6a5b2x6Zmi5Lqk5o6l%2Cjules_meet⟧
⟦SET|journey_group~jules_walk~jules_meet⟧
# ·
旁白：One space in your program still awaits a dockworker willing to speak.

⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Seawall Walking Entrance
⟦BG|bg_road_c09s03|Seawall%20Walking%20Entrance⟧
⟦TIME|Chapter%209%2C%20Scene%203⟧

旁白：The public path and collection window have been verified.
朱利安：“I used to care only about punctuality. Until someone said being on time can still leave people behind.”
旁白：Tonight the drive-in tests old dock recordings. Julien comes to deliver the shipped tape.
⟦SET|road_c09_fact⟧


⟦MG|g_road_c09_s3|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧

# CHAPTER 10｜5-Minute Screening

⟦GOAL|Resolve%20the%20covert-filming%20suspicion%20and%20choose%20the%20preview%20audience|Resolve%20the%20covert-filming%20suspicion%20and%20choose%20the%20preview%20audience⟧
⟦DONE|say|The%20player%20proposes%20a%20clear%2C%20workable%20approach%20to%20screening%20authorization|State%20your%20judgment|⟧
⟦DONE|flag|road_c10_fact|Complete%20the%20factual%20check|⟧

# SCENE｜Drive-in Entrance
⟦BG|bg_road_c10s01|Drive-in%20Entrance⟧
⟦TIME|Chapter%2010%2C%20Scene%201⟧
⟦IF|jules_walk⟧
旁白：Julien walks beside you pushing the freight cart. You may ask why he returned to the ferry.
⟦/IF|⟧
⟦IF|jules_meet⟧
旁白：You verify interview willingness first. Julien brings the unopened tape to the cinema on time.
⟦/IF|⟧

旁白：Julien delivers the shipped recording. At the cinema entrance, you run into Mateo again.
马特奥：“Not the footage of you in the shelter. I'm delivering the balloon film today.”
朱利安：“You have every right to see the original shot list.”


⟦MG|g_road_c10_s1|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Projection Room
⟦BG|bg_road_c10s02|Projection%20Room⟧
⟦TIME|Chapter%2010%2C%20Scene%202⟧

旁白：The original log proves the on-site clip didn't come from his equipment.
马特奥：“You don't have to believe me. Believe the record.”
旁白：5 minutes are reserved on the projector. Invite authorized creators or review behind closed doors.
# CHOICE｜Preview Authorization
#### A｜Invite interviewees to an anonymous listening session and collect feedback
旁白：The new track is heard by a small group. Permissions and feedback are recorded item by item.
⟦OPT|A|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~6YKA6K-35Y-X6K6_6ICF5Y-C5Yqg5Yy_5ZCN6K-V5ZCs5bm25o6l5pS25Y-N6aaI%2Csmall_screening⟧
#### B｜Conduct a closed technical review and send interviewees a summary
旁白：Public exposure narrows further. Recording holders receive a retractable summary.
⟦OPT|B|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~6Zet6Zeo5oqA5pyv5aSN5qC477yM5ZCR5Y-X6K6_6ICF5Y-R6YCB5pGY6KaB%2Cclosed_screening⟧
⟦SET|journey_group~small_screening~closed_screening⟧
# ·

⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Beneath the Empty Screen
⟦BG|bg_road_c10s03|Beneath%20the%20Empty%20Screen⟧
⟦TIME|Chapter%2010%2C%20Scene%203⟧

朱利安：“I'll collect the empty boxes tomorrow morning. Wanting to see you again is separate.”
旁白：The dockworker confirms the audio and broadcast scope. The promoter removes the unauthorized excerpt.
旁白：A call warns Radio 17 has just 1 brief broadcast slot that night.
⟦SET|road_c10_fact⟧
⟦CG|hl_road_10|After%20rain%2C%20parking%20lines%20leave%20a%20comfortable%20distance%20between%20the%202%20of%20you⟧


⟦MG|g_road_c10_s3|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧

# CHAPTER 11｜5 People in the Same Diner

⟦GOAL|Handle%20a%20real%20intersecting%20reunion%20and%20relationship%20boundaries|Handle%20a%20real%20intersecting%20reunion%20and%20relationship%20boundaries⟧
⟦DONE|say|The%20player%20proposes%20a%20clear%2C%20workable%20approach%20to%20farewells%20and%20contact%20boundaries|State%20your%20judgment|⟧
⟦DONE|flag|road_c11_fact|Complete%20the%20factual%20check|⟧

# SCENE｜Roadside Diner Entrance
⟦BG|bg_road_c11s01|Roadside%20Diner%20Entrance⟧
⟦TIME|Chapter%2011%2C%20Scene%201⟧
⟦IF|live_correction⟧
旁白：The correction enters the live announcement. Anonymous new content awaits permission checks.
⟦/IF|⟧
⟦IF|quiet_correction⟧
旁白：The organizer posts a written correction at the entrance. Audio work continues offline.
⟦/IF|⟧

旁白：Noah returns equipment, Mateo comes for the preview, Jasper for a radio performance.
贾斯珀：“I thought sharing a table meant splitting bills. Turns out coincidences need separate explanations too.”
旁白：5 itineraries overlap at one meeting point, each with its own purpose.


⟦MG|g_road_c11_s1|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Long Corner Table
⟦BG|bg_road_c11s02|Long%20Corner%20Table⟧
⟦TIME|Chapter%2011%2C%20Scene%202⟧

西拉斯：“Road information first. I'm on the next shift. No need to be a hero tonight.”
朱利安：“Handover signed. Now I can order something that won't slide off a deck.”
旁白：Stay to talk, choose one person for a walk, or arrange the last leg first.
# CHOICE｜Farewell and Contact Boundaries
#### A｜Set shared dinner boundaries and rules for later individual contact
旁白：Everyone receives the same contact rules. Private invitations may still be accepted or refused individually.
⟦OPT|A|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~5a6a5LiL5YWx5ZCM6IGa6aSQ6L6555WM5ZKM5Lul5ZCO5Y2V54us6IGU57O76KeE5YiZ%2Ctable_boundary⟧
#### B｜Clarify interest or refusal with one person; leave the others open
旁白：The engine records the named person's genuine wishes. No extra commitments apply to the other diners.
⟦OPT|B|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~6YCJ5LiA5L2N6LCI5riF5YW06Laj5oiW5ouS57ud77yM5YW25L2Z5L-d5oyB5byA5pS-%2Cone_talk⟧
⟦SET|journey_group~table_boundary~one_talk⟧
# ·

⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Diner Public Terrace
⟦BG|bg_road_c11s03|Diner%20Public%20Terrace⟧
⟦TIME|Chapter%2011%2C%20Scene%203⟧

诺亚：“Everyone may have questions. Ivy can answer none of them today.”
旁白：The travel roster and personal wishes are explicitly separated.
旁白：An urgent weather warning cuts the passage window by 30 minutes.
⟦SET|road_c11_fact⟧


⟦MG|g_road_c11_s3|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧

# CHAPTER 12｜Chasing the Signal at Night

⟦GOAL|Get%20the%20authorized%20master%20and%20independent%20copy%20there%20safely|Get%20the%20authorized%20master%20and%20independent%20copy%20there%20safely⟧
⟦DONE|say|The%20player%20proposes%20a%20clear%2C%20workable%20approach%20to%20transport%20or%20remote%20handover|State%20your%20judgment|⟧
⟦DONE|flag|road_c12_fact|Complete%20the%20factual%20check|⟧

# SCENE｜Damp Maintenance Pull-off
⟦BG|bg_road_c12s01|Damp%20Maintenance%20Pull-off⟧
⟦TIME|Chapter%2012%2C%20Scene%201⟧
⟦IF|cross_noah_wait⟧
旁白：Noah delivers parts first. At the waiting point, you receive the late passenger's signed receipt.
⟦/IF|⟧
⟦IF|cross_noah_first⟧
旁白：Noah and Silas change shifts at opposite ends. You record accessibility at the receiving station first.
⟦/IF|⟧

旁白：The direct route turns red. The broadcast window remains.
诺亚：“I can take a copy to the other end. Just give me a designated handover point.”
西拉斯：“Chasing into a road closure is pointless. Being on time takes 2 legal routes.”


⟦MG|g_road_c12_s1|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Ridge Service Area
⟦BG|bg_road_c12s02|Ridge%20Service%20Area⟧
⟦TIME|Chapter%2012%2C%20Scene%202⟧

马特奥：“Understood. Tell me where you need me. Don't make me guess.”
贾斯珀：“The station found an old player. What's missing is your confirmed list.”
旁白：The rest stop ahead has a stable connection. Physical delivery can wait.

⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Public Communications Station
⟦BG|bg_road_c12s03|Public%20Communications%20Station⟧
⟦TIME|Chapter%2012%2C%20Scene%203⟧

旁白：Approved material versions are now matched with their release forms.
朱利安：“Now we can prove which version is delivered. Copy first, or will you carry it yourself?”
# CHOICE｜Transport or Remote Handover
#### A｜Deliver the authorized copy remotely; return the original in person later
旁白：The station gets a broadcastable copy first. You bring the original to return the next day.
⟦OPT|A|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~6L-c56iL5Lqk5LuY5o6I5p2D5Ymv5pys77yM5L-d55WZ5b2T6Z2i5Lqk6L-Y5Y6f5Lu2%2Cremote_master⟧
#### B｜Handover between stations, then carry it yourself on the final leg
旁白：A local shuttle returns a sealed box. Staff verify the receipt.
⟦OPT|B|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~5YiG56uZ5Lqk5o6l5bm255Sx6Ieq5bex5bim5Yiw5pyA5ZCO5LiA56iL%2Chand_master⟧
⟦SET|journey_group~remote_master~hand_master⟧
# ·
旁白：The producer calls, asking you to state the title of the show you host.
⟦SET|road_c12_fact⟧
⟦CG|hl_road_12|Timestamped%20receipts%20and%20authorized%20versions%20lie%20in%202%20rows⟧


⟦MG|g_road_c12_s3|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧

# CHAPTER 13｜The Sea Appears Beyond the Window

⟦GOAL|Choose%20your%20own%20show%20and%20career%20destination|Choose%20your%20own%20show%20and%20career%20destination⟧
⟦DONE|say|The%20player%20proposes%20a%20clear%2C%20workable%20direction%20for%20her%20own%20work|State%20your%20judgment|⟧
⟦DONE|flag|road_c13_fact|Complete%20the%20factual%20check|⟧

# SCENE｜Seaside Lay-by
⟦BG|bg_road_c13s01|Seaside%20Lay-by⟧
⟦TIME|Chapter%2013%2C%20Scene%201⟧
⟦IF|ada_signed⟧
旁白：Ada signs the withdrawal receipt. Unauthorized sections leave the program.
⟦/IF|⟧
⟦IF|ada_new⟧
旁白：The old tape stays sealed. A new interview needs separate broadcast permission.
⟦/IF|⟧

艾达：“Your aunt wanted to leave voices along the route. Who says only sorrow is real?”
旁白：Ada's authorization outcome follows your recorded handling in chapter 2.
诺亚：“I'm returning to Salt Valley. How far you keep going needn't match me.”


⟦MG|g_road_c13_s1|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Radio Production Room
⟦BG|bg_road_c13s02|Radio%20Production%20Room⟧
⟦TIME|Chapter%2013%2C%20Scene%202⟧

旁白：The station manager offers a resident host position and also welcomes an independent traveling-show proposal.
贾斯珀：“The ending works without my song. If you want it, let's talk price.”
马特奥：“Ask about working together next time once you know what you want to film.”

⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Seawall Steps
⟦BG|bg_road_c13s03|Seawall%20Steps⟧
⟦TIME|Chapter%2013%2C%20Scene%203⟧

西拉斯：“I've my own shift tonight. I hope you'll have your own plans later too.”
朱利安：“My sailings are fixed. Where you host is yours to schedule. We'll compare calendars.”
旁白：Every career direction has costs. Tomorrow the station waits for your own answer.
# CHOICE｜Your Work Direction
#### A｜Apply as resident host and independent producer, specifying credit and budget
旁白：The trial offer is filed, preserving authorship credit and outside collaboration rights.
⟦OPT|A|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~55Sz6K-36am756uZ5Li75oyB5bm254us56uL5Yi25L2c77yM5piO56Gu572y5ZCN5ZKM6aKE566X%2Ccareer_station⟧
#### B｜Propose a traveling project or rest plan, retaining program rights
旁白：The proposal or rest period follows the player's explicit wishes, with no extra contractual obligations.
⟦OPT|B|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~5o-Q5Ye65beh5Zue6aG555uu5oiW5LyR5pW06K6h5YiS77yM5L-d55WZ6IqC55uu5p2D5Yip%2Ccareer_open⟧
⟦SET|journey_group~career_station~career_open⟧
# ·
⟦SET|road_c13_fact⟧


⟦MG|g_road_c13_s3|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧

# CHAPTER 14｜Radio 17 Live

⟦GOAL|Pass%20the%20final%20permissions%20check%20and%20decide%20how%20to%20share%20the%20journey|Pass%20the%20final%20permissions%20check%20and%20decide%20how%20to%20share%20the%20journey⟧
⟦DONE|say|The%20player%20proposes%20a%20clear%2C%20workable%20broadcast%20format|State%20your%20judgment|⟧
⟦DONE|flag|road_c14_fact|Complete%20the%20factual%20check|⟧

# SCENE｜Radio 17 Green Room
⟦BG|bg_road_c14s01|Radio%2017%20Green%20Room⟧
⟦TIME|Chapter%2014%2C%20Scene%201⟧
⟦IF|remote_master⟧
旁白：The station gets a broadcastable copy first. You bring the original to return the next day.
⟦/IF|⟧
⟦IF|hand_master⟧
旁白：A local shuttle returns a sealed box. Staff verify the receipt.
⟦/IF|⟧

旁白：All voices lacking consent for public broadcast have left the playlist.
艾达：“Keep the road sounds. That car door sounds like my daughter coming home.”
旁白：The producer prepares 2 authorized tracks. You may test the mic or ask Ada to confirm name order.


⟦MG|g_road_c14_s1|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Old Radio Live Studio
⟦BG|bg_road_c14s02|Old%20Radio%20Live%20Studio⟧
⟦TIME|Chapter%2014%2C%20Scene%202⟧

贾斯珀：“10 seconds. Nobody owes the nation a preview of their private life.”
旁白：The producer signals you to announce the title and the credits agreed by interviewees.
# CHOICE｜Broadcast Format
#### A｜Link the show with your narration, keeping private matters within agreed limits
旁白：The broadcast includes your public account. Undisclosed relationships remain private.
⟦OPT|A|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~55So6Ieq6L-w5Liy6IGU6IqC55uu77yM56eB5LqL55WZ5Zyo5Y-M5pa557qm5a6a6IyD5Zu0%2Cpublic_voice⟧
#### B｜Close with voices along the route, without personal narration
旁白：The broadcast uses authorized interviews and ambient sound. You're still credited as host and producer.
⟦OPT|B|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~5Lul5rK_57q_5aOw6Z-z5pS25p2f77yM5LiN55So6Ieq6L-w%2Cquiet_voice⟧
⟦SET|journey_group~public_voice~quiet_voice⟧
# ·
旁白：Open with your account, or briefly announce the subject and leave time to local residents.

⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Sea-View Walk Outside the Station
⟦BG|bg_road_c14s03|Sea-View%20Walk%20Outside%20the%20Station⟧
⟦TIME|Chapter%2014%2C%20Scene%203⟧

旁白：The short broadcast is complete. The station retains an open call for the next production round.
马特奥：“All that travel money, and what I want to remember most is the 5 minutes I didn't film.”
旁白：Decide where you're going first, then whether to invite someone along.
⟦SET|road_c14_fact⟧
⟦CG|hl_road_14|5%20roads%20to%20different%20destinations%20each%20light%20up%20for%20a%20stretch⟧


⟦MG|g_road_c14_s3|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧

# CHAPTER 15｜Which Road Tomorrow?

⟦GOAL|Fulfill%20public%20commitments%20and%20choose%20company%20for%20the%20next%20journey|Fulfill%20public%20commitments%20and%20choose%20company%20for%20the%20next%20journey⟧
⟦DONE|say|The%20player%20proposes%20a%20clear%2C%20workable%20invitation%20or%20solo-travel%20plan|State%20your%20judgment|⟧
⟦DONE|flag|road_c15_fact|Complete%20the%20factual%20check|⟧

# SCENE｜Station Handover Foyer
⟦BG|bg_road_c15s01|Station%20Handover%20Foyer⟧
⟦TIME|Chapter%2015%2C%20Scene%201⟧
⟦IF|career_station⟧
旁白：The trial offer is filed, preserving authorship credit and outside collaboration rights.
⟦/IF|⟧
⟦IF|career_open⟧
旁白：The proposal or rest period follows the player's explicit wishes, with no extra contractual obligations.
⟦/IF|⟧

旁白：Every original due for return has a recorded receipt status.
艾达：“I'm taking back my voice. Keep your own voice safe yourself.”
旁白：The resident offer or independent plan is confirmed by your explicit chapter 13 choice.


⟦MG|g_road_c15_s1|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Coastal Crossroads
⟦BG|bg_road_c15s02|Coastal%20Crossroads⟧
⟦TIME|Chapter%2015%2C%20Scene%202⟧

旁白：You may invite one person to clarify your next meeting, or leave first.
朱利安：“You only need answer what you want to.”
旁白：All cars are parked. Nobody will move your luggage into another car for you.
# CHOICE｜Invitation or Solo Travel
#### A｜Explicitly invite one romantic lead and discuss both schedules
旁白：The named person states his wishes first. Enter his epilogue only after mutual confirmation.
⟦OPT|A|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~5piO56Gu6YKA57qm5LiA5L2N55S35Li75bm26K6o6K665b285q2k6KGM56iL%2Croad_romance_intent⟧
#### B｜Travel alone first or stay open, clarifying each person's contact boundaries
旁白：Leave separately or agree to meet later. Career outcomes follow existing choices.
⟦OPT|B|set%3Aauthored~dont-pick-my-next-stop-v1%2Cintent~5YWI54us6KGM5oiW5L-d5oyB5byA5pS-77yM6K-05piO5ZCE6Ieq6IGU57O76L6555WM%2Croad_own_way⟧
⟦SET|journey_group~road_romance_intent~road_own_way⟧
# ·

⟦FREE|You%20may%20ask%20questions%2C%20explain%20your%20actions%2C%20or%20refuse.%20Continue%20when%20you%20are%20ready.⟧
# SCENE｜Seawall at Dawn
⟦BG|bg_road_c15s03|Seawall%20at%20Dawn⟧
⟦TIME|Chapter%2015%2C%20Scene%203⟧

旁白：A roadside radio begins replaying the show, softly.
艾达：“No need to fold the map yet. You can check it at the next crossroads.”
旁白：You leave the next stop blank on the back of your ticket.
⟦SET|road_c15_fact⟧
⟦CG|hl_road_15|A%20crumpled%20paper%20map%20and%20a%20coast%20in%20the%20first%20light⟧

⟦MG|g_road_c15_s3|An%20optional%20check%20of%20the%20situation%3B%20it%20does%20not%20affect%20relationship%20or%20career%20progress⟧
⟦SET|journey_ending_offer⟧
⟦FREE|Name%20whom%20you%27d%20like%20to%20get%20to%20know%2C%20defer%20a%20relationship%2C%20or%20choose%20to%20travel%20alone.%20Relationships%20and%20education%20or%20career%20are%20resolved%20separately.⟧