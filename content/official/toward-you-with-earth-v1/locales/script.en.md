# Toward You, with Earth
⟦CHAR|%E5%9F%83%E9%87%8C%E5%85%8B|m|34|m1|Male%20lead%2001%3B%20Norwegian%3B%20Erik%20Solberg%3B%20surface%20rescue%20captain|Short%20dark%20golden-brown%20hair%2C%20gray-blue%20eyes%2C%20faint%20scar%20on%20left%20eyebrow%2C%20broad-shouldered%20at%20187cm%2C%20short%20stubble%3B%20graphite-black%20and%20dark%20orange%20rescue%20suit%2C%20dressing%20on%20the%20back%20of%20his%20hand%20after%20chapter%204|Erik⟧
⟦CHAR|%E6%9C%B1%E5%88%A9%E5%AE%89|m|32|m1|Male%20lead%2002%3B%20British%3B%20Julian%20Mercer%3B%20chief%20scientist%20for%20coordinated%20control|Short%20slightly%20curly%20dark%20brown%20hair%2C%20gray-green%20eyes%2C%20thin-rimmed%20glasses%2C%20slender%20at%20184cm%3B%20navy%20uniform%2C%20old%20mechanical%20watch|Julian⟧
⟦CHAR|%E6%8B%89%E6%96%90%E5%B0%94|m|28|m1|Male%20lead%2003%3B%20Brazilian%3B%20Rafael%20Costa%3B%20heavy-haul%20driver%20and%20electromechanical%20technician|Brown%20skin%2C%20dark%20brown%20curls%2C%20amber-brown%20eyes%2C%20faint%20dimples%2C%20186cm%3B%20faded%20dark%20brown%20workwear%2C%20old%20burn%20scar%20on%20the%20web%20of%20his%20hand|Rafael⟧
⟦CHAR|%E5%91%A8%E5%B2%9A|f|43|f1|Control%20zone%20duty%20director|Short%20hair%2C%20dark%20blue%20uniform%2C%20calm%20and%20efficient|Zhou%20Lan⟧
⟦CHAR|%E8%AE%B8%E7%A6%BE|f|35|f1|Head%20of%20medical%20care%20and%20transfers%3B%20female%20friend|Curly%20hair%20tied%20back%2C%20white-and-orange%20medical%20identification%20clothing|Xu%20He⟧
⟦CHAR|%E9%9F%A9%E5%90%AF%E6%98%8E|m|52|m1|Veteran%20engineer|Gray%20hair%2C%20thick%20workwear%2C%20old%20toolbox|Han%20Qiming⟧
⟦CHAR|%E7%B1%B3%E6%8B%89|f|38|f1|Orbital%20observation%20engineer%3B%20remote%20collaborator|Brown%20hair%2C%20blue-gray%20cabin%20suit%3B%20appears%20in%20surface%20scenes%20only%20through%20communications%20video|Mira⟧



# CHAPTER 1｜Earth Heard Its Own Echo
⟦ORIENT|bg⟧
⟦SET|native_v2%2Cauthored~toward-you-with-earth-v1⟧
⟦GOAL|Find%20independent%20evidence%20of%20the%20anomaly%20and%20decide%20whether%20to%20suspend%20the%201st%20synchronization%20round|Find%20independent%20evidence%20of%20the%20anomaly%20and%20decide%20whether%20to%20suspend%20the%201st%20synchronization%20round⟧
⟦DONE|say|Propose%201%20verifiable%20assessment%20of%20an%20anomaly%2C%20or%201%20way%20to%20protect%20on-site%20personnel|State%20your%20judgment%20for%20this%20chapter|Narration%3A%20The%20current%20issue%20remains%20on%20the%20table%3B%20the%20other%20person%20waits%20for%20your%20judgment.⟧
⟦DONE|flag|c01_fact|Verify%20the%20facts%20of%20this%20chapter|Narration%3A%20All%20materials%20obtained%20are%20preserved%20intact%3B%20decisions%20you%20have%20not%20expressed%20remain%20yours%20to%20make.⟧

# SCENE｜Control Hall
⟦BG|bg_c01s01|Control%20Hall⟧
⟦TIME|Early%20morning%2C%20day%201⟧
旁白：With the sun nearing destruction, humanity uses planetary engines to take Earth in search of a new star.
旁白：You are Claire Bennett, a 29-year-old American engine systems engineer.
旁白：You live in an underground city and once submitted a risk report on a shared reference source whose review was postponed.
旁白：At dawn, waveforms from 7 Northland engines suddenly align perfectly, while their actual forces drift apart.
周岚：“Expanded synchronization is in 40 minutes. Does your anomaly report still hold?”
旁白：You must find independent evidence, judge whether to suspend synchronization, and account for on-site personnel safety.
朱利安：“No relying on titles. We'll speak with data we can measure again.”
旁白：There is an offline clock on the desk, and you can request independent observations from the surface.
# CHOICE｜Intended action in the Control Hall
#### A｜Recheck with the offline clock first
旁白：The offline clock is connected to the comparison port; network time is no longer the sole reference.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI55So56a757q_5pe26ZKf5aSN5qC4%2Cc01s01_a⟧
#### B｜Request independent surface observations
旁白：The surface observation request is acknowledged; current synchronization records are sealed intact.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~55Sz6K-35Zyw6KGo54us56uL6KeC5rWL⟧
# ·

# SCENE｜Surface Duty Liaison Room
⟦BG|bg_c01s02|Surface%20Duty%20Liaison%20Room⟧
⟦TIME|Early%20morning%2C%20day%201⟧
⟦IF|c01s01_a⟧
旁白：The offline clock is connected to the comparison port; network time is no longer the sole reference.
⟦ELSE|⟧
旁白：The surface observation request is acknowledged; current synchronization records are sealed intact.
⟦/IF|⟧
旁白：Erik smooths out a creased surface risk map.
埃里克：“The old measurement station has an independent baseline. Its last report was 19 minutes ago.”
周岚：“You handle technical judgment; he handles on-site safety.”
旁白：Ice-crust stress alerts near the station overlap the starting point of the anomalous waveforms.
埃里克：“Tell me what you need proved first, then the conditions we mustn't touch.”
旁白：He leaves your name in the task column, without writing accompanying consultant beside it.
# CHOICE｜Intended action in the Surface Duty Liaison Room
#### A｜Prioritize confirmation of personnel and passages
旁白：The rescue team checks the duty roster first while preserving station signals.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5LyY5YWI56Gu6K6k5Lq65ZGY5ZKM6YCa6YGT%2Cc01s02_a⟧
#### B｜Prioritize cross-checking alert times
旁白：Ice-crust alerts and measurement logs are placed side by side, narrowing the search to 1 section of the old station.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5LyY5YWI5Lqk5Y-J5qC45a-55ZGK6K2m5pe26Ze0⟧
# ·

# SCENE｜Underground Transport Garage
⟦BG|bg_c01s03|Underground%20Transport%20Garage⟧
⟦TIME|Early%20morning%2C%20day%201⟧
⟦IF|c01s02_a⟧
旁白：The rescue team checks the duty roster first while preserving station signals.
⟦ELSE|⟧
旁白：Ice-crust alerts and measurement logs are placed side by side, narrowing the search to 1 section of the old station.
⟦/IF|⟧
旁白：In the garage, Rafael crouches beside a wheel assembly, his oily glove holding down a maintenance sheet.
拉斐尔：“Welcome aboard. The heater's genuinely warm, and the roads are genuinely awful.”
朱利安：“Putting that in the transport briefing would undermine confidence.”
拉斐尔：“Then write that the brakes passed inspection. More useful than confidence.”
旁白：Independent vehicle records show ground vibrations began before the main-screen alert.
旁白：Evidence from outside the control network finally corroborates the old report.
⟦SET|c01_fact⟧
⟦MG|g_toward_you_with_earth_v1_c01_1|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action in the Underground Transport Garage
#### A｜Seal the vehicle records and verify equipment calibration
旁白：The transport team signs the calibration record, giving the raw data complete provenance.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5bCB5a2Y6L2m6L296K6w5b2V5bm25qC45a6e6K6-5aSH5qCh5YeG%2Cc01s03_a⟧
#### B｜Measure vibrations again first, then seal both records
旁白：The backup vibration meter repeats the same type of deviation; both records are sealed together.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5aSN5rWL5oyv5Yqo5YaN5bCB5a2Y5Lik5qyh6K6w5b2V⟧
# ·

# SCENE｜Control Zone Departure Gate
⟦BG|bg_c01s04|Control%20Zone%20Departure%20Gate⟧
⟦TIME|Early%20morning%2C%20day%201⟧
⟦IF|c01s03_a⟧
旁白：The transport team signs the calibration record, giving the raw data complete provenance.
⟦ELSE|⟧
旁白：The backup vibration meter repeats the same type of deviation; both records are sealed together.
⟦/IF|⟧
旁白：Zhou Lan authorizes deferral of expanded Northland synchronization; other control zones continue independent reviews.
周岚：“This doesn't prove you're always right. It gives facts time.”
旁白：Erik checks safety ropes, and Julian collects an offline terminal.
拉斐尔：“All 3 of you, aboard. Anyone who gets carsick, say so now.”
旁白：The old station's automatic distress light comes on in the map beyond the gate.
埃里克：“You decide which comparison equipment to take first. Taking both sets would cost a stretcher space.”
⟦MG|g_toward_you_with_earth_v1_c01_2|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action at the Control Zone Departure Gate
#### A｜Take the portable independent measurement set, retaining the stretcher space
旁白：The portable set is loaded; large equipment is assigned to the 2nd transport batch.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5bim5L6_5pC654us56uL5rWL6YeP57uE77yM5L-d55WZ5ouF5p625L2N%2Cc01s04_a⟧
#### B｜Take sealing and bypass tools and request the measurement set follow in another vehicle
旁白：Bypass tools depart in the lead vehicle; a subsequent qualified crew transports the measurement set.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5bim5bCB5a2Y5ZKM5peB6Lev5bel5YW377yM55Sz6K-35rWL6YeP57uE5Y-m6L2m6ZqP6KGM⟧
# ·

⟦IF|c01_fact⟧
⟦/IF|⟧



# CHAPTER 2｜Don't Let Consent Become a Default
⟦GOAL|Establish%20a%20reversible%20test%20plan%20and%20clarify%20duties%20and%20authorizations|Establish%20a%20reversible%20test%20plan%20and%20clarify%20duties%20and%20authorizations⟧
⟦DONE|say|State%201%20test%20success%20criterion%20and%20its%20corresponding%20stop%20condition|State%20your%20judgment%20for%20this%20chapter|Narration%3A%20The%20current%20issue%20remains%20on%20the%20table%3B%20the%20other%20person%20waits%20for%20your%20judgment.⟧
⟦DONE|flag|c02_fact|Verify%20the%20facts%20of%20this%20chapter|Narration%3A%20All%20materials%20obtained%20are%20preserved%20intact%3B%20decisions%20you%20have%20not%20expressed%20remain%20yours%20to%20make.⟧

# SCENE｜Pre-Departure Equipment Cabin
⟦BG|bg_c02s01|Pre-Departure%20Equipment%20Cabin⟧
⟦TIME|Morning%2C%20day%201⟧
⟦IF|c01s04_a⟧
旁白：The portable set is loaded; large equipment is assigned to the 2nd transport batch.
⟦ELSE|⟧
旁白：Bypass tools depart in the lead vehicle; a subsequent qualified crew transports the measurement set.
⟦/IF|⟧
旁白：Before departure, Xu He registers your oxygen supply and task hours separately.
许禾：“Being able to work doesn't mean you don't need rest. The same goes for the 3 gentlemen.”
埃里克：“We'll use a common safety abort word. Anyone who sees danger can call it.”
旁白：1 form field still lists technical staff as awaiting instructions by default.
埃里克：“That clause is unsuitable. Write your own authority boundaries.”
旁白：The same pen will also go to the driver and medical lead.
# CHOICE｜Intended action in the Pre-Departure Equipment Cabin
#### A｜Require both technical and safety confirmation
旁白：Testing requires valid technical and on-site safety confirmations simultaneously; either side may abort.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5piO56Gu5oqA5pyv5LiO5a6J5YWo5Y-M56Gu6K6k%2Cc02s01_a⟧
#### B｜Require signatures for each role and item, without blanket authorization
旁白：Each role signs its own duties; the ambiguous blanket authorization field is deleted.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6KaB5rGC5oyJ5bKX5L2N6YCQ6aG5562-5a2X77yM5LiN5YGa56y857uf5o6I5p2D⟧
# ·

# SCENE｜Mobile Analysis Cabin
⟦BG|bg_c02s02|Mobile%20Analysis%20Cabin⟧
⟦TIME|Morning%2C%20day%201⟧
⟦IF|c02s01_a⟧
旁白：Testing requires valid technical and on-site safety confirmations simultaneously; either side may abort.
⟦ELSE|⟧
旁白：Each role signs its own duties; the ambiguous blanket authorization field is deleted.
⟦/IF|⟧
旁白：Julian places his model beside your old report.
朱利安：“I supported postponement then. Because the simulation didn't reproduce it.”
旁白：He does not close the page showing the review date.
朱利安：“First we find what the simulation missed. Then discuss what I'm responsible for.”
旁白：On the diagram, the shared reference source connects to both primary and backup measurement points.
朱利安：“2 identical answers may just mean copying the same wrong problem.”
# CHOICE｜Intended action in the Mobile Analysis Cabin
#### A｜Require recalculation after removing the shared reference source
旁白：The model gains genuinely independent inputs; the common-source assumption is tested separately.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6KaB5rGC5Yml56a75YWx5ZCM5Y-C6ICD5rqQ5ZCO6YeN566X%2Cc02s02_a⟧
#### B｜Check whether the backup measurement points are truly independent first
旁白：Maintenance records show the backup points were switched to the shared source in recent months, casting doubt on redundancy independence.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5qOA5p-l5aSH55So5rWL54K55piv5ZCm5a6e6ZmF54us56uL⟧
# ·

# SCENE｜Garage-Side Test Station
⟦BG|bg_c02s03|Garage-Side%20Test%20Station⟧
⟦TIME|Morning%2C%20day%201⟧
⟦IF|c02s02_a⟧
旁白：The model gains genuinely independent inputs; the common-source assumption is tested separately.
⟦ELSE|⟧
旁白：Maintenance records show the backup points were switched to the shared source in recent months, casting doubt on redundancy independence.
⟦/IF|⟧
旁白：Han Qiming takes a mechanical clock from his old toolbox.
韩启明：“Not precise enough, but it won't lie along with the network.”
拉斐尔：“Finally, something that needs winding more than my vehicle.”
旁白：A short comparison shows a repeatable time difference, still insufficient to prove global propagation.
韩启明：“Treat it as a ruler, not a god. Record its error too.”
旁白：The test bench retains a protective load, allowing fallback verification before touching an engine.
⟦SET|c02_fact⟧
⟦MG|g_toward_you_with_earth_v1_c02_1|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action at the Garage-Side Test Station
#### A｜Test fallback under a protective load first
旁白：Test trigger thresholds are measured; the fallback path works under no-load conditions.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5YGa5L-d5oqk6LSf6L295LiL55qE5Zue6YCA5rWL6K-V%2Cc02s03_a⟧
#### B｜Calibrate clock error first, then test fallback
旁白：Mechanical drift is added to the error band; the fallback path then completes no-load verification.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5qCH5a6a5pe26ZKf6K-v5beu77yM5YaN5YGa5Zue6YCA5rWL6K-V⟧
# ·

# SCENE｜Joint Duty Room
⟦BG|bg_c02s04|Joint%20Duty%20Room⟧
⟦TIME|Morning%2C%20day%201⟧
⟦IF|c02s03_a⟧
旁白：Test trigger thresholds are measured; the fallback path works under no-load conditions.
⟦ELSE|⟧
旁白：Mechanical drift is added to the error band; the fallback path then completes no-load verification.
⟦/IF|⟧
旁白：Zhou Lan authorizes an investigation covering only 1 station, without handing over a global switch.
周岚：“Prove a small section can survive before asking more places to follow.”
埃里克：“No loaded tests before on-site evacuation is complete.”
朱利安：“Even if the test fails, bring back the failure records.”
旁白：The test checklist lists both restoring the old mode and retaining independent power as fallback paths.
旁白：Your signature field is still blank; the team waits for you to say whether anything needs adding.
⟦MG|g_toward_you_with_earth_v1_c02_2|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action in the Joint Duty Room
#### A｜Add an independent observer and full recording
旁白：Xu He appoints a safety observer; testing retains 2 copies of records not connected to the network.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5aKe5Yqg54us56uL6KeC5a-f5ZGY5ZKM5YWo56iL6K6w5b2V%2Cc02s04_a⟧
#### B｜Add automatic fallback on communications failure
旁白：Loss-of-contact fallback conditions are written into the authorization; a manual abort device also remains on site.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5aKe5Yqg6YCa5L-h5Lit5pat5pe255qE6Ieq5Yqo5Zue6YCA⟧
# ·

⟦IF|c02_fact⟧
⟦/IF|⟧



# CHAPTER 3｜There Is More Than 1 Road to the Icefield
⟦GOAL|Choose%20a%20viable%20transport%20route%20and%20control%20exposure%20and%20load%20risks|Choose%20a%20viable%20transport%20route%20and%20control%20exposure%20and%20load%20risks⟧
⟦DONE|say|Give%20grounds%20for%20your%20route%20choice%20and%20explain%20how%20to%20handle%20lost%20contact%20or%20worsening%20roads|State%20your%20judgment%20for%20this%20chapter|Narration%3A%20The%20current%20issue%20remains%20on%20the%20table%3B%20the%20other%20person%20waits%20for%20your%20judgment.⟧
⟦DONE|flag|c03_fact|Verify%20the%20facts%20of%20this%20chapter|Narration%3A%20All%20materials%20obtained%20are%20preserved%20intact%3B%20decisions%20you%20have%20not%20expressed%20remain%20yours%20to%20make.⟧

# SCENE｜Surface Lift Platform
⟦BG|bg_c03s01|Surface%20Lift%20Platform⟧
⟦TIME|Daytime%2C%20day%201⟧
⟦IF|c02s04_a⟧
旁白：Xu He appoints a safety observer; testing retains 2 copies of records not connected to the network.
⟦ELSE|⟧
旁白：Loss-of-contact fallback conditions are written into the authorization; a manual abort device also remains on site.
⟦/IF|⟧
旁白：The lift platform has been rising for 20 minutes; the underground city's warm lights disappear beneath your feet.
旁白：Blue engine exhaust lights frozen buildings, and the horizon looks like a split wound.
拉斐尔：“1st time on this stretch?”
埃里克：“Her fieldwork record is thicker than you think.”
拉斐尔：“I meant this stretch. Wanted to know which side has a view of the old observatory.”
旁白：He puts scenery and road risks on 2 separate maps rather than mixing them.
# CHOICE｜Intended action on the Surface Lift Platform
#### A｜Take the verified longer road to reduce ice risks
旁白：The convoy advances along the old highway; arrival is delayed and oxygen is rechecked for the new duration.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6LWw5bey5qC46aqM55qE6ZW_6Lev77yM6ZmN5L2O5Yaw6Z2i6aOO6Zmp%2Cc03s01_a⟧
#### B｜Take the engineering branch road after an unmanned probe vehicle checks it
旁白：The probe goes first; the main vehicle waits at a safe point until load-bearing results return.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6LWw5bel56iL5pSv6Lev77yM5YWI55Sx5peg5Lq65o6i5rWL6L2m6aqM6K-B⟧
# ·

# SCENE｜Icefield Checkpoint
⟦BG|bg_c03s02|Icefield%20Checkpoint⟧
⟦TIME|Daytime%2C%20day%201⟧
⟦IF|c03s01_a⟧
旁白：The convoy advances along the old highway; arrival is delayed and oxygen is rechecked for the new duration.
⟦ELSE|⟧
旁白：The probe goes first; the main vehicle waits at a safe point until load-bearing results return.
⟦/IF|⟧
旁白：A new ice fissure crosses the road shoulder ahead; the unmanned probe reports insufficient load capacity.
拉斐尔：“The shortcut took today off. Didn't tell navigation.”
埃里克：“Back to solid ground. Nobody gets out to test it with their feet.”
旁白：The detour will take 1 extra hour; supply points along the route still have heated cabins.
拉斐尔：“My being able to drive across and the road being able to bear us are different things.”
旁白：On the map, the 2 detours pass near a supply station and a stable rock ridge respectively.
# CHOICE｜Intended action at the Icefield Checkpoint
#### A｜Detour through the supply station to replenish heat and oxygen first
旁白：The convoy obtains supplies; the additional stop cuts later nonessential work.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~57uV57uP6KGl57uZ56uZ77yM5YWI6KGl6Laz54Ot6YeP5LiO5rCn6YeP%2Cc03s02_a⟧
#### B｜Detour along the ridge and coordinate supplies at the next stop in advance
旁白：The convoy follows the stable rock ridge; the next station confirms reserved supplies.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~57uV57uP5bKp6ISK77yM5o-Q5YmN5Y2P6LCD5LiL5LiA56uZ6KGl57uZ⟧
# ·

# SCENE｜Transport Vehicle Cab
⟦BG|bg_c03s03|Transport%20Vehicle%20Cab⟧
⟦TIME|Daytime%2C%20day%201⟧
⟦IF|c03s02_a⟧
旁白：The convoy obtains supplies; the additional stop cuts later nonessential work.
⟦ELSE|⟧
旁白：The convoy follows the stable rock ridge; the next station confirms reserved supplies.
⟦/IF|⟧
旁白：During the long journey, autopilot handles only stable road sections.
拉斐尔：“Ever seen an artificial sunrise? The underground city's 6 o'clock kind.”
旁白：He places a spare insulated cup in its holder without touching your hand.
拉斐尔：“I used to call it fake. Later I thought, something people make themselves counts too.”
旁白：The radio urges the convoy to speed up; the bend ahead is still in a speed-restricted zone.
拉斐尔：“Even if you want to hurry, I still have to drive this section by the rules.”
⟦SET|c03_fact⟧
⟦MG|g_toward_you_with_earth_v1_c03_1|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action in the Transport Vehicle Cab
#### A｜Support the safe speed limit and explain it to those behind
旁白：The transport delay is publicly recorded; the reception team adjusts to the actual timing.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5pSv5oyB5oyJ5a6J5YWo6ZmQ6YCf5bm25ZCR5ZCO5pa56K-05piO%2Cc03s03_a⟧
#### B｜Propose a driving handover and rotating rest while maintaining the speed limit
旁白：A qualified co-driver takes over at a safe point; speed stays unchanged and fatigue risk falls.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5o-Q5Ye65Lqk5o6l6am-6am25LiO6L2u5LyR77yM5L-d5oyB6ZmQ6YCf⟧
# ·
⟦CG|hl_03|Hot%20Water%20in%20the%20Cab⟧

# SCENE｜Outer Edge of the Old Measurement Station
⟦BG|bg_c03s04|Outer%20Edge%20of%20the%20Old%20Measurement%20Station⟧
⟦TIME|Daytime%2C%20day%201⟧
⟦IF|c03s03_a⟧
旁白：The transport delay is publicly recorded; the reception team adjusts to the actual timing.
⟦ELSE|⟧
旁白：A qualified co-driver takes over at a safe point; speed stays unchanged and fatigue risk falls.
⟦/IF|⟧
旁白：On arrival, only 1 emergency light is still flashing at the old station.
旁白：The convoy confirms oxygen after the detour still covers 1 controlled search and rescue.
埃里克：“2 people out of contact. Structure unstable. Listen before entering.”
拉斐尔：“The vehicle winch can pull a door, not the whole building.”
旁白：2 regular knocks come from inside the cabin door.
埃里克：“You judge whether equipment can be disconnected. I'll judge how people get inside.”
⟦MG|g_toward_you_with_earth_v1_c03_2|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action at the Outer Edge of the Old Measurement Station
#### A｜Confirm personnel positions acoustically first
旁白：The trapped people respond with their locations; the rescue rope route avoids areas that could cause crush injuries.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5Lul5aOw5a2m56Gu6K6k5Lq65ZGY5L2N572u%2Cc03s04_a⟧
#### B｜Check residual power first, then establish voice contact
旁白：Voice contact returns after residual circuits are isolated; the trapped people report their compartment.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5qC45p-l5q6L5L2Z5L6b55S177yM5YaN5bu656uL6K-t6Z-z6IGU57O7⟧
# ·

⟦IF|c03_fact⟧
⟦/IF|⟧



# CHAPTER 4｜Bring the People Back First
⟦GOAL|Rescue%20duty%20staff%20and%20preserve%20raw%20records%20sufficient%20to%20prove%20the%20accident%20chain|Rescue%20duty%20staff%20and%20preserve%20raw%20records%20sufficient%20to%20prove%20the%20accident%20chain⟧
⟦DONE|say|Propose%20rescue%20and%20evidence%20arrangements%20that%20do%20not%20trade%20lives%20for%20data|State%20your%20judgment%20for%20this%20chapter|Narration%3A%20The%20current%20issue%20remains%20on%20the%20table%3B%20the%20other%20person%20waits%20for%20your%20judgment.⟧
⟦DONE|flag|c04_fact|Verify%20the%20facts%20of%20this%20chapter|Narration%3A%20All%20materials%20obtained%20are%20preserved%20intact%3B%20decisions%20you%20have%20not%20expressed%20remain%20yours%20to%20make.⟧

# SCENE｜Old Station Airlock
⟦BG|bg_c04s01|Old%20Station%20Airlock⟧
⟦TIME|Afternoon%2C%20day%201⟧
⟦IF|c03s04_a⟧
旁白：The trapped people respond with their locations; the rescue rope route avoids areas that could cause crush injuries.
⟦ELSE|⟧
旁白：Voice contact returns after residual circuits are isolated; the trapped people report their compartment.
⟦/IF|⟧
旁白：The duty worker inside can still speak; the other person's leg is pinned.
许禾：“Stabilize the structure before moving them. We can't gamble with thermal shock or crush injuries.”
埃里克：“I'll enter the inner cabin. Stay where you can see the evacuation markers.”
旁白：An external maintenance port can isolate the circuit without requiring you to crawl into the load-bearing interspace.
埃里克：“That's a division of duties. Not saying you can't go in.”
旁白：He shares the inner cabin camera feed with you.
# CHOICE｜Intended action in the Old Station Airlock
#### A｜Isolate the circuit outside and guide unlocking
旁白：Dangerous branches are isolated, giving inner-cabin rescuers a safe approach window.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5Zyo5aSW5L6n6ZqU56a755S16Lev5bm25oyH5a-86Kej6ZSB%2Cc04s01_a⟧
#### B｜Confirm the link between structural loading and residual power before authorizing unlocking
旁白：Power is cut after additional supports are installed; the doorframe suffers no secondary displacement.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI56Gu6K6k5om_6YeN5LiO5q6L55S16IGU5Yqo77yM5YaN6K645Y-v6Kej6ZSB⟧
# ·

# SCENE｜Station Records Room
⟦BG|bg_c04s02|Station%20Records%20Room⟧
⟦TIME|Afternoon%2C%20day%201⟧
⟦IF|c04s01_a⟧
旁白：Dangerous branches are isolated, giving inner-cabin rescuers a safe approach window.
⟦ELSE|⟧
旁白：Power is cut after additional supports are installed; the doorframe suffers no secondary displacement.
⟦/IF|⟧
旁白：The rescue team stabilizes both trapped people; brief entry into the records room is approved.
韩启明：“The main drive's broken. Raw pulses are in the old box inside the wall.”
朱利安：“Take only what can be verified. Don't fill in anything lacking complete provenance.”
旁白：The maintenance box is frozen shut; prolonged heating would eat into the evacuation margin.
朱利安：“The world doesn't stop being worth saving if we can't get it.”
旁白：The external port can copy part of the data; removing the whole box first requires mechanical thawing.
# CHOICE｜Intended action in the Station Records Room
#### A｜Copy readable fragments and leave a sealing marker
旁白：Raw fragments and checksums leave the site; unretrieved parts are marked missing.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5aSN5Yi25Y-v6K-754mH5q6177yM55WZ5LiL5bCB5a2Y5qCH6K6w%2Cc04s02_a⟧
#### B｜Request limited mechanical thawing, abandoning it if time runs out
旁白：Thawing finishes within the safe window and the whole box is removed; the timeout limit remains valid.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6K-35rGC5bCP6IyD5Zu05py65qKw6Kej5Ya777yM6LaF5pe25Y2z5pS-5byD⟧
# ·

# SCENE｜Station Evacuation Ramp
⟦BG|bg_c04s03|Station%20Evacuation%20Ramp⟧
⟦TIME|Afternoon%2C%20day%201⟧
⟦IF|c04s02_a⟧
旁白：Raw fragments and checksums leave the site; unretrieved parts are marked missing.
⟦ELSE|⟧
旁白：Thawing finishes within the safe window and the whole box is removed; the timeout limit remains valid.
⟦/IF|⟧
旁白：As the 1st stretcher leaves the doorway, a thin sheet of ice falls from above the ramp.
埃里克：“Everyone stop. Faster doesn't mean safer.”
拉斐尔：“The winch is locked. Backup braking is in place too.”
许禾：“The patient's condition allows a 3-minute wait, not being jolted downhill.”
旁白：The backup route is gentler but requires relaying part of the rope system.
旁白：Medical, road, and load records reach your terminal simultaneously.
⟦SET|c04_fact⟧
⟦MG|g_toward_you_with_earth_v1_c04_1|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action on the Station Evacuation Ramp
#### A｜Use the gentler backup route
旁白：Ropes are relaid; patient transfer is delayed but vibration loads decrease.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5pS555So5bmz57yT5aSH55So6Lev57q_%2Cc04s03_a⟧
#### B｜Reinforce the current ramp first, then reassess
旁白：Fall protection is added to the ramp; transfers proceed in batches after structural stability is confirmed.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5Yqg5Zu65b2T5YmN5Z2h6YGT77yM5YaN6YeN5paw6K-E5Lyw⟧
# ·
⟦CG|hl_01|Icefield%20Rescue%20Rope⟧

# SCENE｜Mobile Medical Cabin
⟦BG|bg_c04s04|Mobile%20Medical%20Cabin⟧
⟦TIME|Afternoon%2C%20day%201⟧
⟦IF|c04s03_a⟧
旁白：Ropes are relaid; patient transfer is delayed but vibration loads decrease.
⟦ELSE|⟧
旁白：Fall protection is added to the ramp; transfers proceed in batches after structural stability is confirmed.
⟦/IF|⟧
旁白：Both duty workers return to the heated cabin; on-site records show no one left behind.
许禾：“We can look at data slowly. Right now, let's look at your fingers.”
旁白：The abrasion on the back of Erik's hand has been cleaned and dressed; it has not suddenly disappeared.
朱利安：“The raw pulse was 1 beat later than the system log. Not instrument noise.”
埃里克：“Your method saved people and left usable evidence too.”
旁白：He sits beside you with an empty space wide enough for you to stand freely.
⟦MG|g_toward_you_with_earth_v1_c04_2|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action in the Mobile Medical Cabin
#### A｜Accept a medical check first, then arrange a joint review
旁白：Team members are examined in turn; personnel who have not exceeded their work time take custody of the data.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5o6l5Y-X5Yy755aX5qOA5p-l77yM5YaN5a6J5o6S5YWx5ZCM5aSN5qC4%2Cc04s04_a⟧
#### B｜Appoint rotating reviewers first, then undergo your examination
旁白：Review shifts are clarified; no one must refuse examination to maintain progress.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5oyH5a6a6L2u5YC85aSN5qC46ICF77yM6Ieq5bex6ZqP5ZCO5qOA5p-l⟧
# ·

⟦IF|c04_fact⟧
⟦/IF|⟧



# CHAPTER 5｜Who Should Sign for a Neatly Aligned Error?
⟦GOAL|Prove%20common-source%20distortion%20and%20decide%20how%20to%20disclose%20evidence%20and%20protect%20witnesses|Prove%20common-source%20distortion%20and%20decide%20how%20to%20disclose%20evidence%20and%20protect%20witnesses⟧
⟦DONE|say|State%20what%20the%20evidence%20supports%2C%20what%20it%20does%20not%2C%20and%20to%20whom%20it%20should%20be%20submitted|State%20your%20judgment%20for%20this%20chapter|Narration%3A%20The%20current%20issue%20remains%20on%20the%20table%3B%20the%20other%20person%20waits%20for%20your%20judgment.⟧
⟦DONE|flag|c05_fact|Verify%20the%20facts%20of%20this%20chapter|Narration%3A%20All%20materials%20obtained%20are%20preserved%20intact%3B%20decisions%20you%20have%20not%20expressed%20remain%20yours%20to%20make.⟧

# SCENE｜Temporary Analysis Room
⟦BG|bg_c05s01|Temporary%20Analysis%20Room⟧
⟦TIME|Evening%2C%20day%201⟧
⟦IF|c04s04_a⟧
旁白：Team members are examined in turn; personnel who have not exceeded their work time take custody of the data.
⟦ELSE|⟧
旁白：Review shifts are clarified; no one must refuse examination to maintain progress.
⟦/IF|⟧
旁白：The mechanical clock, vehicle vibrations, and station pulses are placed on the same table for the 1st time.
朱利安：“They aren't pretty, but they all point to real delay.”
韩启明：“The backup line changed 3 months ago. I only checked connectivity then.”
旁白：Maintenance sheets prove both sets of measurement points share a reference, not deliberate sabotage.
朱利安：“Write what we can prove first. Keep speculation separate.”
旁白：The postponement annotation on your old report is also in the materials, not quietly deleted.
# CHOICE｜Intended action in the Temporary Analysis Room
#### A｜Perform causal isolation first to distinguish correlation from triggering
旁白：Local replay shows switching to the shared source amplifies delay, giving experimental support to the accident chain.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5YGa5Zug5p6c6ZqU56a777yM5Yy65YiG55u45YWz5LiO6Kem5Y-R%2Cc05s01_a⟧
#### B｜Compare samples before and after maintenance first, then verify causality
旁白：Differences before and after maintenance are clear; the isolation experiment then repeats the same amplification.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5qC45a-557u05oqk5YmN5ZCO5qC35pys77yM5YaN6aqM6K-B5Zug5p6c⟧
# ·

# SCENE｜Underground City Transfer Station
⟦BG|bg_c05s02|Underground%20City%20Transfer%20Station⟧
⟦TIME|Evening%2C%20day%201⟧
⟦IF|c05s01_a⟧
旁白：Local replay shows switching to the shared source amplifies delay, giving experimental support to the accident chain.
⟦ELSE|⟧
旁白：Differences before and after maintenance are clear; the isolation experiment then repeats the same amplification.
⟦/IF|⟧
旁白：The injured are sent to the underground city hospital; interview requests have already arrived.
许禾：“He just got out of danger. Not everyone gets to demand testimony.”
拉斐尔：“I can block cameras. I can't decide whether he wants to speak.”
旁白：Publishing raw data helps regional reviews, but may reveal duty staff identities.
许禾：“Technical issues and people's addresses don't need to go out together.”
旁白：The supervisory department offers 2 procedures: anonymized public disclosure and a protected hearing.
# CHOICE｜Intended action at the Underground City Transfer Station
#### A｜Prioritize anonymized public disclosure of technical evidence
旁白：The technical package is prepared for release, with injured people's identities and medical information removed.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5LyY5YWI6ISx5pWP5YWs5byA5oqA5pyv6K-B5o2u%2Cc05s02_a⟧
#### B｜Prioritize a protected hearing, then disclose in stages
旁白：Evidence goes first to independent supervisors; public release is arranged after witnesses receive protection.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5LyY5YWI5Y-X5L-d5oqk5ZCs6K-B77yM5YaN5YiG6Zi25q615YWs5byA⟧
# ·

# SCENE｜Control Zone Evidence Room
⟦BG|bg_c05s03|Control%20Zone%20Evidence%20Room⟧
⟦TIME|Evening%2C%20day%201⟧
⟦IF|c05s02_a⟧
旁白：The technical package is prepared for release, with injured people's identities and medical information removed.
⟦ELSE|⟧
旁白：Evidence goes first to independent supervisors; public release is arranged after witnesses receive protection.
⟦/IF|⟧
旁白：Zhou Lan requires data, inferences, and missing items to be bound separately.
周岚：“You may criticize institutional failures. Don't let emotion replace evidence.”
朱利安：“The record of my support for postponement should be attached too.”
旁白：The chain of responsibility has several signatures; neither blaming the veteran engineer for everything nor pretending nobody is responsible is acceptable.
周岚：“The originals go into supervision. You propose grounds for the scope of disclosure.”
旁白：The 2 covers on the desk read named technical statement and protected audit respectively.
⟦SET|c05_fact⟧
⟦MG|g_toward_you_with_earth_v1_c05_1|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action in the Control Zone Evidence Room
#### A｜Publish technical conclusions under your name while protecting personal information
旁白：Technical conclusions are published with attribution; original evidence simultaneously goes to independent supervisors.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YW35ZCN5YWs5byA5oqA5pyv57uT6K6677yM5L-d5oqk5Liq5Lq65L-h5oGv%2Cc05s03_a⟧
⟦SET|evidence_public⟧
#### B｜Complete the protected audit first, then publish regular progress reports
旁白：Independent auditing comes first; progress disclosure gets a deadline, and originals are not hidden from supervisors.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5a6M5oiQ5Y-X5L-d5oqk5a6h6K6h77yM5YaN5a6a5pyf5YWs5biD6L-b5bqm⟧
# ·

# SCENE｜Control Zone Glass Corridor
⟦BG|bg_c05s04|Control%20Zone%20Glass%20Corridor⟧
⟦TIME|Evening%2C%20day%201⟧
⟦IF|c05s03_a⟧
旁白：Technical conclusions are published with attribution; original evidence simultaneously goes to independent supervisors.
⟦ELSE|⟧
旁白：Independent auditing comes first; progress disclosure gets a deadline, and originals are not hidden from supervisors.
⟦/IF|⟧
旁白：Submission is complete; the control hall still debates whom to believe.
朱利安：“You needn't forgive me early just because I'm willing to admit I was wrong.”
埃里克：“The next shift has someone to take over. You can sleep for 2 hours first.”
旁白：In the artificial night beyond the glass, the underground city's end-of-shift bell rings as usual.
朱利安：“I'll finish the review. Your rest isn't my reward.”
旁白：Both remain where they are, waiting for you to arrange handover and your own time.
⟦MG|g_toward_you_with_earth_v1_c05_2|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action in the Control Zone Glass Corridor
#### A｜Clarify rest rotation and preserve time alone
旁白：The handover sheet assigns everyone; nonurgent contact waits until rest is over.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5piO56Gu6L2u5LyR6aG65bqP77yM5L-d55WZ54us5aSE5pe26Ze0%2Cc05s04_a⟧
#### B｜Choose a short team debrief before rotating rest
旁白：The debrief has a time limit; unresolved issues are listed, then rest follows the schedule.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6YCJ5oup5LiO6Zif5Y-L55-t5pqC5aSN55uY5ZCO6L2u5LyR⟧
# ·

⟦IF|c05_fact⟧
⟦/IF|⟧



# CHAPTER 6｜Permissions Are Not Love Letters of Trust
⟦GOAL|Secure%20limited%20testing%20authorization%20and%20first%20arrange%20safety%20measures%20for%20affected%20areas|Secure%20limited%20testing%20authorization%20and%20first%20arrange%20safety%20measures%20for%20affected%20areas⟧
⟦DONE|say|Explain%20test%20scope%2C%20risks%2C%20fallback%20conditions%2C%20and%20evacuation%20arrangements|State%20your%20judgment%20for%20this%20chapter|Narration%3A%20The%20current%20issue%20remains%20on%20the%20table%3B%20the%20other%20person%20waits%20for%20your%20judgment.⟧
⟦DONE|flag|c06_fact|Verify%20the%20facts%20of%20this%20chapter|Narration%3A%20All%20materials%20obtained%20are%20preserved%20intact%3B%20decisions%20you%20have%20not%20expressed%20remain%20yours%20to%20make.⟧

# SCENE｜Regional Hearing Room
⟦BG|bg_c06s01|Regional%20Hearing%20Room⟧
⟦TIME|Late%20night%2C%20day%201⟧
⟦IF|c05s04_a⟧
旁白：The handover sheet assigns everyone; nonurgent contact waits until rest is over.
⟦ELSE|⟧
旁白：The debrief has a time limit; unresolved issues are listed, then rest follows the schedule.
⟦/IF|⟧
⟦IF|evidence_public⟧
旁白：The attributed conclusions bring public questioning; the hearing first checks anonymization and evidence provenance.
⟦ELSE|⟧
旁白：The protected audit verifies originals first; the hearing must fill in the undisclosed process for each region.
⟦/IF|⟧
旁白：Hours later, independent supervisors confirm all evidence received; regional representatives join the hearing.
周岚：“Today we decide whether testing can proceed, not who the savior is.”
朱利安：“The model's 2 reference sets actually shared a source. My review bears responsibility.”
旁白：A local island-mode test can verify the plan, but will briefly affect neighboring power supply.
周岚：“Can you let affected people know the cost in advance?”
旁白：The power-supply diagram and underground city medical-transfer map are projected together.
# CHOICE｜Intended action in the Regional Hearing Room
#### A｜Explain affected groups and safeguards before the model
旁白：Medical and passage safeguards enter approval first; the model is recalculated under actual constraints.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI6K-05piO5Y-X5b2x5ZON5Lq6576k5LiO5L-d6Zqc77yM5YaN6K6y5qih5Z6L%2Cc06s01_a⟧
#### B｜Define test boundaries first, then match safeguards item by item
旁白：The test boundary narrows; affected roles individually confirm backup power and transfers.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI55WM5a6a6K-V6aqM6L6555WM77yM5YaN6YCQ6aG55Yy56YWN5L-d6Zqc⟧
# ·

# SCENE｜Diversion Junction Duty Room
⟦BG|bg_c06s02|Diversion%20Junction%20Duty%20Room⟧
⟦TIME|Late%20night%2C%20day%201⟧
⟦IF|c06s01_a⟧
旁白：Medical and passage safeguards enter approval first; the model is recalculated under actual constraints.
⟦ELSE|⟧
旁白：The test boundary narrows; affected roles individually confirm backup power and transfers.
⟦/IF|⟧
旁白：The hospital confirms sufficient backup power, but maintenance personnel remain at the old diversion junction.
许禾：“A few people missing from the list doesn't mean they don't exist.”
埃里克：“I can evacuate them first. Or isolate the outer ring first and leave them a stable passage.”
旁白：Both sequences allow loaded testing only after personnel leave the danger zone.
埃里克：“Choose the order, not whose life is worth saving.”
旁白：The cordon team and reception vehicles await dispatch.
# CHOICE｜Intended action in the Diversion Junction Duty Room
#### A｜Evacuate maintenance personnel before isolating the outer ring
旁白：Maintenance personnel leave by the backup passage first; the cordon team then closes the outer ring.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5pKk56a75qOA5L-u5Lq65ZGY77yM5YaN6ZqU56a75aSW5ZyI%2Cc06s02_a⟧
⟦SET|evac_first⟧
#### B｜Isolate dangerous outer-ring branches first, then evacuate people in batches
旁白：Dangerous branches are isolated under no load first; reception vehicles transfer people in batches through the retained passage.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI6ZqU56a75aSW5ZyI5Y2x6Zmp5pSv6Lev77yM5YaN5YiG5om55pKk5Lq6⟧
# ·

# SCENE｜Test Authorization Verification Desk
⟦BG|bg_c06s03|Test%20Authorization%20Verification%20Desk⟧
⟦TIME|Late%20night%2C%20day%201⟧
⟦IF|c06s02_a⟧
旁白：Maintenance personnel leave by the backup passage first; the cordon team then closes the outer ring.
⟦ELSE|⟧
旁白：Dangerous branches are isolated under no load first; reception vehicles transfer people in batches through the retained passage.
⟦/IF|⟧
旁白：Han Qiming finds wiring instructions not updated with the electronic diagram.
韩启明：“I should've brought this out sooner. Fear of being investigated isn't an excuse.”
周岚：“We'll take the documents. Responsibility still gets investigated.”
旁白：The old diagram shows a manual isolation switch still bridging the backup line.
周岚：“Until that's verified, approval doesn't mean work can start.”
旁白：Both the on-site camera port and low-voltage detection port can confirm the switch position.
⟦SET|c06_fact⟧
⟦MG|g_toward_you_with_earth_v1_c06_1|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action at the Test Authorization Verification Desk
#### A｜Require dual checks of on-site images and equipment numbers
旁白：The switch nameplate and line position match the old diagram; 2 people sign the verification record.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6KaB5rGC546w5Zy65b2x5YOP5LiO6K6-5aSH57yW5Y-35Y-M5qC45a-5%2Cc06s03_a⟧
#### B｜Require low-voltage detection and cross-checking against the old diagram
旁白：The low-voltage circuit proves the bridge exists; equipment numbers are then checked on site.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6KaB5rGC5L2O5Y6L5o6i5rWL5bm25Lqk5Y-J5qC45a-55pen5Zu-⟧
# ·

# SCENE｜Control Shaft Entrance
⟦BG|bg_c06s04|Control%20Shaft%20Entrance⟧
⟦TIME|Late%20night%2C%20day%201⟧
⟦IF|c06s03_a⟧
旁白：The switch nameplate and line position match the old diagram; 2 people sign the verification record.
⟦ELSE|⟧
旁白：The low-voltage circuit proves the bridge exists; equipment numbers are then checked on site.
⟦/IF|⟧
旁白：Test authorization takes effect only after evacuation confirmation, switch verification, and 2-person staffing.
拉斐尔：“I deliver equipment, not people to gamble with luck.”
朱利安：“The expected benefits are written down. The worst case isn't hidden in an appendix either.”
旁白：Erik looks at the entrance, then at your fieldwork key.
埃里克：“I'm worried communication will drop after you enter.”
旁白：Bypass communications and an external operating station are both available, but your role must be decided.
⟦MG|g_toward_you_with_earth_v1_c06_2|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action at the Control Shaft Entrance
#### A｜Choose the external technical station and require a view of the site
旁白：The external technical station receives 2 video feeds; qualified staff perform on-site operations.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6YCJ5oup5aSW6YOo5oqA5pyv5L2N77yM6KaB5rGC5L-d5oyB546w5Zy66KeG6YeO%2Cc06s04_a⟧
#### B｜Choose the controlled on-site technical station and enter under the 2-person rule
旁白：The on-site technical role joins a 2-person team; communications and fallback responsibilities are confirmed together.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6YCJ5oup5Y-X5o6n546w5Zy65oqA5pyv5L2N77yM5oyJ5Y-M5Lq65Yi25bqm6L-b5YWl⟧
# ·

⟦IF|c06_fact⟧
⟦/IF|⟧



# CHAPTER 7｜Give Me Back My Key
⟦GOAL|Complete%20the%20local%20test%20and%20separate%20care%20from%20control|Complete%20the%20local%20test%20and%20separate%20care%20from%20control⟧
⟦DONE|say|Distinguish%20safety%20concerns%20from%20overstepping%20authority%20and%20propose%20rules%20everyone%20can%20follow|State%20your%20judgment%20for%20this%20chapter|Narration%3A%20The%20current%20issue%20remains%20on%20the%20table%3B%20the%20other%20person%20waits%20for%20your%20judgment.⟧
⟦DONE|flag|c07_fact|Verify%20the%20facts%20of%20this%20chapter|Narration%3A%20All%20materials%20obtained%20are%20preserved%20intact%3B%20decisions%20you%20have%20not%20expressed%20remain%20yours%20to%20make.⟧

# SCENE｜Control Shaft Heated Cabin
⟦BG|bg_c07s01|Control%20Shaft%20Heated%20Cabin⟧
⟦TIME|Before%20dawn%2C%20day%202⟧
⟦IF|c06s04_a⟧
旁白：The external technical station receives 2 video feeds; qualified staff perform on-site operations.
⟦ELSE|⟧
旁白：The on-site technical role joins a 2-person team; communications and fallback responsibilities are confirmed together.
⟦/IF|⟧
旁白：At assembly, you discover your fieldwork key is missing from your equipment bag.
埃里克：“I put it away first. Wanted to wait until bypass communications stabilized.”
旁白：He stops after speaking, no longer hiding the key in his hand.
埃里克：“It's your authority. I have no right to revoke it for you.”
旁白：A safety abort mechanism already exists; withholding a personal key is unnecessary.
埃里克：“I'll return it first. Then hear whether you still want to partner with me.”
# CHOICE｜Intended action in the Control Shaft Heated Cabin
#### A｜Demand the key back and record this overreach
旁白：The key is returned; the overreach enters the review, and Erik stops assigning your role for you.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6KaB5rGC5b2S6L-Y6ZKl5YyZ5bm26K6w5b2V6L-Z5qyh6LaK5p2D%2Cc07s01_a⟧
#### B｜After its return, remake equal safety rules
旁白：The key is returned; the 2-person rule extends to every role, including Erik's.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5b2S6L-Y5ZCO6YeN5paw5Yi25a6a5bmz562J5a6J5YWo6KeE5YiZ⟧
# ·
⟦CG|hl_04|Returning%20the%20Fieldwork%20Key⟧

# SCENE｜Control Shaft Protective Load Bench
⟦BG|bg_c07s02|Control%20Shaft%20Protective%20Load%20Bench⟧
⟦TIME|Before%20dawn%2C%20day%202⟧
⟦IF|c07s01_a⟧
旁白：The key is returned; the overreach enters the review, and Erik stops assigning your role for you.
⟦ELSE|⟧
旁白：The key is returned; the 2-person rule extends to every role, including Erik's.
⟦/IF|⟧
⟦IF|evac_first⟧
旁白：The maintenance team evacuated first has reached the warm zone; the empty passage still awaits a 2nd confirmation.
⟦ELSE|⟧
旁白：Outer-ring branches are isolated; after batch transfers finish, the passage receives its 2nd confirmation.
⟦/IF|⟧
旁白：All maintenance staff are evacuated; the protective load bench enters its no-load window.
埃里克：“I'm inside the safety line. Your technical station follows the arrangement you just confirmed.”
朱利安：“Disconnect the shared source first. No actual propulsive force. See whether the error reappears.”
旁白：The 1st results do not fully separate; a residual circuit still carries the same reference.
埃里克：“Abort as planned. Nobody needs courage to prove they got it right on the 1st try.”
旁白：The fallback device can preserve records before restoring the original load.
# CHOICE｜Intended action at the Control Shaft Protective Load Bench
#### A｜Fall back immediately and preserve residual-circuit records
旁白：The test falls back safely; the residual circuit is identified for the next investigation round.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~56uL5Y2z5Zue6YCA77yM5L-d5a2Y5q6L5L2Z5Zue6Lev6K6w5b2V%2Cc07s02_a⟧
#### B｜Locate residual branches within no-load authorization before falling back
旁白：Low-voltage tracing finds the bridging branch without applying propulsive force; fallback follows.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5Zyo56m66L295p2D6ZmQ5YaF5YWI5a6a5L2N5q6L5L2Z5pSv6Lev5YaN5Zue6YCA⟧
# ·

# SCENE｜Bypass Wiring Room
⟦BG|bg_c07s03|Bypass%20Wiring%20Room⟧
⟦TIME|Before%20dawn%2C%20day%202⟧
⟦IF|c07s02_a⟧
旁白：The test falls back safely; the residual circuit is identified for the next investigation round.
⟦ELSE|⟧
旁白：Low-voltage tracing finds the bridging branch without applying propulsive force; fallback follows.
⟦/IF|⟧
旁白：The residual bridge sits in an auxiliary circuit at the very edge of the old diagram.
韩启明：“The wire didn't disappear. We forgot it could carry signals too.”
朱利安：“Correct the record and verify again. Don't skip this to save time.”
旁白：After the bridge is disconnected, independent points show different but reasonable actual waveforms.
韩启明：“Less neat. More alive.”
旁白：The local island is stable within approved bounds, but still cannot be rolled out directly worldwide.
⟦SET|c07_fact⟧
⟦MG|g_toward_you_with_earth_v1_c07_1|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action in the Bypass Wiring Room
#### A｜Repeat the test to check reproducibility
旁白：The 2nd island-mode test remains stable; results and error bands are preserved together.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6YeN5aSN6K-V6aqM77yM5qOA6aqM5Y-v6YeN5aSN5oCn%2Cc07s03_a⟧
#### B｜Swap observers for a blind cross-check first, then repeat the test
旁白：The observers' blind check finds no transcription bias; the repeated test then passes.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5Lqk5o2i6KeC5a-f6ICF55uy5qC477yM5YaN6YeN5aSN6K-V6aqM⟧
# ·

# SCENE｜Control Shaft Exit
⟦BG|bg_c07s04|Control%20Shaft%20Exit⟧
⟦TIME|Before%20dawn%2C%20day%202⟧
⟦IF|c07s03_a⟧
旁白：The 2nd island-mode test remains stable; results and error bands are preserved together.
⟦ELSE|⟧
旁白：The observers' blind check finds no transcription bias; the repeated test then passes.
⟦/IF|⟧
旁白：Erik hangs his own work badge in the 2-person column and publicly revises team rules.
埃里克：“I'm afraid of losing people. But my fear can't make you surrender your decisions.”
旁白：Zhou Lan supervises the review form; future overreach can be appealed independently.
埃里克：“You don't have to forgive me. I'll keep working by the rules.”
旁白：He leaves a passage you can take alone, without reaching out to stop you.
埃里克：“Would you like me to walk back with you now?”
⟦MG|g_toward_you_with_earth_v1_c07_2|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action at the Control Shaft Exit
#### A｜Accept his company while retaining your position on the boundary violation
旁白：You return along the same public passage; accompaniment is not recorded as forgiveness or romance.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5o6l5Y-X6Zmq5ZCM77yM5LuN5L-d55WZ5a-56LaK55WM55qE5oCB5bqm%2Cc07s04_a⟧
#### B｜Choose to return alone and have him work according to the handover sheet
旁白：Erik returns to his handover post; team rules are not withdrawn because you refused his company.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6YCJ5oup54us6Ieq6L-U5Zue77yM6K6p5LuW5oyJ5Lqk5o6l6KGo5bel5L2c⟧
# ·

⟦IF|c07_fact⟧
⟦/IF|⟧



# CHAPTER 8｜Not Every Answer Deserves Love
⟦GOAL|Confirm%20the%20propagation%20chain%20through%20multiple%20independent%20records%20and%20address%20Julian%27s%20responsibility|Confirm%20the%20propagation%20chain%20through%20multiple%20independent%20records%20and%20address%20Julian%27s%20responsibility⟧
⟦DONE|say|Identify%20conditions%20omitted%20by%20the%20model%20and%20clarify%20responsibility%20and%20boundaries%20for%20continued%20cooperation|State%20your%20judgment%20for%20this%20chapter|Narration%3A%20The%20current%20issue%20remains%20on%20the%20table%3B%20the%20other%20person%20waits%20for%20your%20judgment.⟧
⟦DONE|flag|c08_fact|Verify%20the%20facts%20of%20this%20chapter|Narration%3A%20All%20materials%20obtained%20are%20preserved%20intact%3B%20decisions%20you%20have%20not%20expressed%20remain%20yours%20to%20make.⟧

# SCENE｜Regional Review Hall
⟦BG|bg_c08s01|Regional%20Review%20Hall⟧
⟦TIME|Morning%2C%20day%202⟧
⟦IF|c07s04_a⟧
旁白：You return along the same public passage; accompaniment is not recorded as forgiveness or romance.
⟦ELSE|⟧
旁白：Erik returns to his handover post; team rules are not withdrawn because you refused his company.
⟦/IF|⟧
旁白：The orbital observation window begins; Mira sends independent measurements of Earth's attitude.
米拉：“There are blind spots and delays. I won't paint blanks as certainty.”
朱利安：“Leave the blanks. We'll cross-check with ground baselines.”
旁白：Independent measurements agree with local tests; the shared reference source is masking real force deviations.
米拉：“The conclusion justifies cross-regional review, not promises of zero risk.”
旁白：For the 1st time, the main screen draws an error band instead of a perfect thin line.
# CHOICE｜Intended action in the Regional Review Hall
#### A｜Submit the full error band to cross-regional teams
旁白：Cross-regional teams receive raw observations and uncertainty ranges and begin their own verification.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5ZCR6Leo5Yy65Zui6Zif5o-Q5Lqk5a6M5pW06K-v5beu5bim%2Cc08s01_a⟧
#### B｜Arrange an independent opposing review before submission
旁白：The opposing review confirms key assumptions are testable; complete materials are then shared across regions.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI57uE57uH54us56uL5Y-N5pa55aSN5qC477yM5YaN5o-Q5Lqk⟧
# ·

# SCENE｜Quiet Debrief Room
⟦BG|bg_c08s02|Quiet%20Debrief%20Room⟧
⟦TIME|Morning%2C%20day%202⟧
⟦IF|c08s01_a⟧
旁白：Cross-regional teams receive raw observations and uncertainty ranges and begin their own verification.
⟦ELSE|⟧
旁白：The opposing review confirms key assumptions are testable; complete materials are then shared across regions.
⟦/IF|⟧
旁白：Julian turns the old review page toward you, leaving his signature uncovered.
朱利安：“I trusted the beautiful results then. And my own experience.”
旁白：Several people participated in postponement, but he explicitly signed his support.
朱利安：“Not seeing the risk was my failure. Not your failure to explain it well enough.”
旁白：He has submitted a supplementary statement, accepting independent investigation and necessary role restrictions.
朱利安：“Continuing cooperation or asking someone else to check me—both are reasonable.”
# CHOICE｜Intended action in the Quiet Debrief Room
#### A｜Keep cooperating, but add independent review
旁白：Julian's key calculations move to independent dual checking; personal relationships do not alter supervision.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5L-d55WZ5ZCI5L2c77yM5L2G5aKe5Yqg54us56uL5aSN5qC4%2Cc08s02_a⟧
#### B｜Defer private exchanges and keep only work communication
旁白：Communication moves to formal work channels; responsibility investigation and technical review continue.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5pqC57yT56eB5Lq65Lqk5rWB77yM5Y-q5L-d55WZ5bel5L2c5rKf6YCa⟧
# ·
⟦CG|hl_02|Independent%202-Person%20Review⟧

# SCENE｜Control Zone Rest Corridor
⟦BG|bg_c08s03|Control%20Zone%20Rest%20Corridor⟧
⟦TIME|Morning%2C%20day%202⟧
⟦IF|c08s02_a⟧
旁白：Julian's key calculations move to independent dual checking; personal relationships do not alter supervision.
⟦ELSE|⟧
旁白：Communication moves to formal work channels; responsibility investigation and technical review continue.
⟦/IF|⟧
旁白：Xu He replaces 3 cold meals with hot ones.
许禾：“You aren't engines. You can't calculate how long to go without sleep by failure rates.”
拉斐尔：“I request food first. Scientific conclusions can wait until I'm done chewing.”
旁白：An empty chair remains beside you; no one takes it without asking.
拉斐尔：“Talk if you want. If not, I'll keep the corridor quiet.”
旁白：Other duty engineering teams will take over monitoring for the next 2 hours.
⟦SET|c08_fact⟧
⟦MG|g_toward_you_with_earth_v1_c08_1|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action in the Control Zone Rest Corridor
#### A｜Eat and rest, handing nonurgent issues to the next shift
旁白：The duty team confirms takeover; personal terminals switch to emergency calls only.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5ZCD6aWt5bm25LyR5oGv77yM6Z2e57Sn5oCl6Zeu6aKY5Lqk5o6l54-t5aSE55CG%2Cc08s03_a⟧
#### B｜Check your fatigue with Xu He first, then arrange rest
旁白：Fatigue assessment is completed; rotating rest adjusts to individual condition, without gender distinctions.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5LiO6K6456a-5qC45a-555ay5Yqz54q25Ya177yM5YaN5a6J5o6S5LyR5oGv⟧
# ·

# SCENE｜Joint Technical Meeting
⟦BG|bg_c08s04|Joint%20Technical%20Meeting⟧
⟦TIME|Morning%2C%20day%202⟧
⟦IF|c08s03_a⟧
旁白：The duty team confirms takeover; personal terminals switch to emergency calls only.
⟦ELSE|⟧
旁白：Fatigue assessment is completed; rotating rest adjusts to individual condition, without gender distinctions.
⟦/IF|⟧
旁白：Several control zones reproduce the same propagation mechanism; others are unaffected.
周岚：“Finding 1 answer doesn't mean we can fit the whole world into it.”
朱利安：“Affected zones isolate propagation first; normal zones retain coordination.”
米拉：“Ground must retain an independent baseline before the next orbital window.”
旁白：The full accident chain passes cross-regional review; local success still requires regional verification.
旁白：The meeting waits for you to propose a rollout order and fallback limits.
⟦MG|g_toward_you_with_earth_v1_c08_2|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action at the Joint Technical Meeting
#### A｜Advance by region according to severity, confirming each region individually
旁白：The rollout list is graded; each region proceeds only after local verification.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5oyJ5Y-X5b2x5ZON56iL5bqm5YiG5Yy65o6o6L-b77yM6YCQ5Yy656Gu6K6k%2Cc08s04_a⟧
#### B｜Verify representative regions first, then expand to similar regions
旁白：Representative regions with different loads verify first; rollout is bounded by the same constraints.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI6YCJ5Luj6KGo5Yy66aqM6K-B77yM5YaN5omp5aSn5Yiw5ZCM57G75Yy65Z-f⟧
# ·

⟦IF|c08_fact⟧
⟦/IF|⟧



# CHAPTER 9｜Whose Home Lies beneath the Map?
⟦GOAL|Make%20underground%20city%20evacuation%20and%20power%20switching%20truly%20executable|Make%20underground%20city%20evacuation%20and%20power%20switching%20truly%20executable⟧
⟦DONE|say|Propose%20evacuation%20criteria%20for%20different%20groups%20and%20address%20at%20least%201%20resource%20conflict|State%20your%20judgment%20for%20this%20chapter|Narration%3A%20The%20current%20issue%20remains%20on%20the%20table%3B%20the%20other%20person%20waits%20for%20your%20judgment.⟧
⟦DONE|flag|c09_fact|Verify%20the%20facts%20of%20this%20chapter|Narration%3A%20All%20materials%20obtained%20are%20preserved%20intact%3B%20decisions%20you%20have%20not%20expressed%20remain%20yours%20to%20make.⟧

# SCENE｜Underground City Residential Ring
⟦BG|bg_c09s01|Underground%20City%20Residential%20Ring⟧
⟦TIME|Afternoon%2C%20day%202⟧
⟦IF|c08s04_a⟧
旁白：The rollout list is graded; each region proceeds only after local verification.
⟦ELSE|⟧
旁白：Representative regions with different loads verify first; rollout is bounded by the same constraints.
⟦/IF|⟧
旁白：After a brief rotating rest, the team returns to the affected underground city residential ring.
旁白：A single square on the notice actually houses over 1000 households.
许禾：“Crutches, wheelchairs, dialysis machines—none climb stairs by themselves.”
拉斐尔：“Vehicles can move equipment. People need somewhere warm to receive them.”
旁白：The backup accommodation zone has beds, but temporary storage blocks its direct ramp.
旁白：Management waits for you to prioritize clearance, transport, and power supply.
# CHOICE｜Intended action in the Underground City Residential Ring
#### A｜Clear obstacles to restore accessible passage first, then transfer equipment in batches
旁白：Storage moves elsewhere; accessible passage is restored first, and equipment transfers follow in batches.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5riF6Zqc5L-d5peg6Zqc56KN6YCa6YGT77yM5YaN5YiG5om56L2s56e76K6-5aSH%2Cc09s01_a⟧
#### B｜Establish temporary power points first, then concentrate on clearance
旁白：Medical equipment receives temporary power; the clearance team then restores accessible passage.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5bu656uL5Li05pe25L6b6IO954K577yM5YaN6ZuG5Lit5riF6Zqc⟧
# ·

# SCENE｜Medical Transfer Registration Desk
⟦BG|bg_c09s02|Medical%20Transfer%20Registration%20Desk⟧
⟦TIME|Afternoon%2C%20day%202⟧
⟦IF|c09s01_a⟧
旁白：Storage moves elsewhere; accessible passage is restored first, and equipment transfers follow in batches.
⟦ELSE|⟧
旁白：Medical equipment receives temporary power; the clearance team then restores accessible passage.
⟦/IF|⟧
旁白：A resident refuses to be separated from their equipment-dependent mother.
许禾：“They need an explanation, not a label of uncooperative.”
埃里克：“Rescue seats follow medical need, not whoever shouts loudest.”
旁白：The same vehicle run can carry 1 essential caregiver, but luggage loads must be adjusted.
许禾：“Ask the family's opinion. But they can't assume medical risk on the doctor's behalf.”
旁白：The desk retains 3 fields: medical signature, informed explanation, and load verification.
# CHOICE｜Intended action at the Medical Transfer Registration Desk
#### A｜Arrange an essential caregiver and reduce nonessential luggage
旁白：The caregiver is confirmed on the same or an adjacent run; loads prioritize essential equipment.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5a6J5o6S5b-F6KaB6Zmq5oqk77yM5YeP5bCR6Z2e5b-F6KaB6KGM5p2O%2Cc09s02_a⟧
#### B｜Have medical staff explain first, then let the family choose a viable arrangement
旁白：The family understands 2 safe transfer methods and independently decides and registers caregiver arrangements.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI55Sx5Yy755aX5Lq65ZGY6Kej6YeK77yM5YaN55Sx5a625bqt6YCJ5oup5Y-v6KGM5a6J5o6S⟧
# ·

# SCENE｜Artificial Dawn Walkway
⟦BG|bg_c09s03|Artificial%20Dawn%20Walkway⟧
⟦TIME|Afternoon%2C%20day%202⟧
⟦IF|c09s02_a⟧
旁白：The caregiver is confirmed on the same or an adjacent run; loads prioritize essential equipment.
⟦ELSE|⟧
旁白：The family understands 2 safe transfer methods and independently decides and registers caregiver arrangements.
⟦/IF|⟧
旁白：After handover confirmation, Rafael leads the way along the shift-change walkway.
旁白：Warm golden light strips across the dome come on section by section, while a cleaning vehicle passes slowly.
拉斐尔：“Here it is. The underground 6 o'clock sun.”
旁白：He does not describe public lighting as a miracle prepared just for you.
拉斐尔：“Sometime when there's no mission, I'd like to properly ask you to come here.”
旁白：He pauses, then withdraws his hand from where you might pass.
⟦SET|c09_fact⟧
⟦MG|g_toward_you_with_earth_v1_c09_1|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action on the Artificial Dawn Walkway
#### A｜Express willingness to get to know him without making an immediate commitment
旁白：This walk remains relaxed; future invitations still require separate confirmation.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6KGo6L6-5oS_5oSP5LqG6Kej77yM5L2G5LiN5YGa56uL5Y2z5om_6K-6%2Cc09s03_a⟧
#### B｜Define this walk as time with a teammate
旁白：Rafael accepts the teammate definition, without treating your staying as a default date.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5oqK6L-Z5qyh5ZCM6KGM5a6a5LmJ5Li66Zif5Y-L55u45aSE⟧
# ·
⟦CG|hl_05|The%20Underground%20City%27s%20Artificial%20Dawn⟧

# SCENE｜Underground City Dispatch Room
⟦BG|bg_c09s04|Underground%20City%20Dispatch%20Room⟧
⟦TIME|Afternoon%2C%20day%202⟧
⟦IF|c09s03_a⟧
旁白：This walk remains relaxed; future invitations still require separate confirmation.
⟦ELSE|⟧
旁白：Rafael accepts the teammate definition, without treating your staying as a default date.
⟦/IF|⟧
旁白：Clearance, beds, and medical reception all have signed acknowledgments.
周岚：“Don't tell me how many people the plan covers. Tell me who still hasn't been connected.”
许禾：“The last group needs heated transport. They can't be stuffed into an ordinary cargo cabin.”
旁白：Heated vehicles are insufficient; completed runs can be reassigned, or neighboring transport capacity brought in.
周岚：“Both work. The cost is time or other freight.”
旁白：The master schedule waits for you to explain dispatch grounds and disclose risks not yet removed.
⟦MG|g_toward_you_with_earth_v1_c09_2|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action in the Underground City Dispatch Room
#### A｜Recall completed runs and prioritize heated transfers
旁白：Heated vehicles return for the last group; nonessential freight is deferred.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5Zue5pS25bey5a6M5oiQ6L2m5qyh77yM5LyY5YWI5L-d5rip6L2s6L-Q%2Cc09s04_a⟧
#### B｜Request qualified neighboring vehicles while retaining local emergency vehicles
旁白：The neighboring zone confirms vehicles and timing; local emergency vehicles remain on standby.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~55Sz6K-36YK75Yy65ZCI5qC86L-Q5Yqb77yM5L-d55WZ5pys5Zyw5bqU5oCl6L2m⟧
# ·

⟦IF|c09_fact⟧
⟦/IF|⟧



# CHAPTER 10｜Don't Confess Your Love by Pushing Too Hard
⟦GOAL|Handle%20a%20vehicle%20failure%20and%20organize%20alternative%20transport%20that%20arrives%20safely%20and%20on%20time|Handle%20a%20vehicle%20failure%20and%20organize%20alternative%20transport%20that%20arrives%20safely%20and%20on%20time⟧
⟦DONE|say|Propose%20transport%20remedies%20that%20do%20not%20depend%20on%20concealment%20or%20exceeding%20driving%20limits|State%20your%20judgment%20for%20this%20chapter|Narration%3A%20The%20current%20issue%20remains%20on%20the%20table%3B%20the%20other%20person%20waits%20for%20your%20judgment.⟧
⟦DONE|flag|c10_fact|Verify%20the%20facts%20of%20this%20chapter|Narration%3A%20All%20materials%20obtained%20are%20preserved%20intact%3B%20decisions%20you%20have%20not%20expressed%20remain%20yours%20to%20make.⟧

# SCENE｜Heavy Vehicle Maintenance Pit
⟦BG|bg_c10s01|Heavy%20Vehicle%20Maintenance%20Pit⟧
⟦TIME|Evening%2C%20day%202⟧
⟦IF|c09s04_a⟧
旁白：Heated vehicles return for the last group; nonessential freight is deferred.
⟦ELSE|⟧
旁白：The neighboring zone confirms vehicles and timing; local emergency vehicles remain on standby.
⟦/IF|⟧
旁白：Before transporting bypass equipment, Rafael voluntarily reports abnormal brake feedback.
拉斐尔：“It still moves. But I can't carry you all while pretending it's fine.”
韩启明：“Replacing the assembly takes time. You might not be lead driver on this run.”
旁白：Rafael signs the out-of-service form instead of pressing it back into the toolbox.
拉斐尔：“I hid it once before. This time I won't use other people to teach me a lesson.”
旁白：Backup vehicles have lower load capacity; equipment must be split or a qualified replacement awaited.
# CHOICE｜Intended action in the Heavy Vehicle Maintenance Pit
#### A｜Split noncritical loads and use 2 qualified vehicles
旁白：Critical equipment is distributed between qualified vehicles; noncritical supplies follow later.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5ouG5YiG6Z2e5YWz6ZSu6L296I2377yM5L2_55So5Lik6L6G5ZCI5qC86L2m6L6G%2Cc10s01_a⟧
#### B｜Bring in an equivalent replacement first, leaving the repair team behind
旁白：The equivalent replacement vehicle confirms its arrival time; the repair and mission crews separate.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI6LCD5YWl5ZCM57qn5pu_5Luj6L2m77yM5L-u6L2m57uE55WZ5ZCO⟧
# ·

# SCENE｜Transport Dispatch Desk
⟦BG|bg_c10s02|Transport%20Dispatch%20Desk⟧
⟦TIME|Evening%2C%20day%202⟧
⟦IF|c10s01_a⟧
旁白：Critical equipment is distributed between qualified vehicles; noncritical supplies follow later.
⟦ELSE|⟧
旁白：The equivalent replacement vehicle confirms its arrival time; the repair and mission crews separate.
⟦/IF|⟧
旁白：Zhou Lan reassigns lead driving to a licensed, rested backup driver.
周岚：“Reporting failures voluntarily is expected. It doesn't cancel the vehicle investigation.”
拉斐尔：“Understood. I can join repairs or check loading.”
旁白：He still contributes professionally, but honesty does not automatically restore his old role.
拉斐尔：“Don't fight for my pride. See where people are actually needed.”
旁白：Both repair and loading roles can retain the necessary independent checks.
# CHOICE｜Intended action at the Transport Dispatch Desk
#### A｜Have him check loading, with the driver accepting it independently
旁白：Rafael verifies equipment restraints; the lead driver independently confirms vehicle safety.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6K6p5LuW5Y-C5LiO6KOF6L295aSN5qC477yM5Y-45py654us56uL6aqM5pS2%2Cc10s02_a⟧
#### B｜Have him remain with repairs while the original crew takes the mission vehicle
旁白：Rafael stays behind to investigate the failure; the mission vehicle receives a full loading and driving handover.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6K6p5LuW55WZ57u05L-u57uE77yM5Lu75Yqh6L2m55Sx5Y6f54-t57uE5o6l5omL⟧
# ·

# SCENE｜Transport Station Heated Shelter
⟦BG|bg_c10s03|Transport%20Station%20Heated%20Shelter⟧
⟦TIME|Evening%2C%20day%202⟧
⟦IF|c10s02_a⟧
旁白：Rafael verifies equipment restraints; the lead driver independently confirms vehicle safety.
⟦ELSE|⟧
旁白：Rafael stays behind to investigate the failure; the mission vehicle receives a full loading and driving handover.
⟦/IF|⟧
旁白：After assignments are settled, Rafael sits by the heated shelter for a few minutes.
拉斐尔：“I'm always afraid if I stop, all that's left is a guy who tells jokes.”
旁白：He looks toward the maintenance pit, not waiting for praise from you to continue.
拉斐尔：“I'm not asking you to comfort me. I just want you to see the truth too.”
旁白：The nearby hot-water dispenser steams white; a shift-change bell sounds in the distance.
拉斐尔：“If you need to reach the next stretch, go. I'll do this properly.”
⟦SET|c10_fact⟧
⟦MG|g_toward_you_with_earth_v1_c10_1|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action in the Transport Station Heated Shelter
#### A｜Be willing to hear him continue while clarifying your available time
旁白：The conversation receives a workable time limit; after speaking, Rafael returns to his assigned post.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5oS_5oSP5ZCs5LuW57un57ut6K-077yM5ZCM5pe25piO56Gu6Ieq5bex55qE5pe26Ze0%2Cc10s03_a⟧
#### B｜Acknowledge his professional choice while retaining private distance
旁白：Rafael accepts the boundary; later handovers remain professional, without using disappointment as pressure.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6K6k5Y-v5LuW55qE5LiT5Lia6YCJ5oup77yM5L-d55WZ56eB5Lq66Led56a7⟧
# ·

# SCENE｜Relay Station Supply Receiving Cabin
⟦BG|bg_c10s04|Relay%20Station%20Supply%20Receiving%20Cabin⟧
⟦TIME|Evening%2C%20day%202⟧
⟦IF|c10s03_a⟧
旁白：The conversation receives a workable time limit; after speaking, Rafael returns to his assigned post.
⟦ELSE|⟧
旁白：Rafael accepts the boundary; later handovers remain professional, without using disappointment as pressure.
⟦/IF|⟧
旁白：Hours later, a qualified vehicle crew delivers critical equipment to the relay station.
旁白：Rafael's inspection results arrive through formal channels, not as a surprise sudden appearance.
朱利安：“All equipment's here. The backup vehicle cost is recorded too.”
埃里克：“The last evacuees have entered the warm zone. We still can't load on site directly.”
旁白：The failed vehicle remains for repairs and backup transport has arrived; loads and deadlines are within acceptable limits.
旁白：Next, equipment status must be verified, or a full-team handover organized first.
⟦MG|g_toward_you_with_earth_v1_c10_2|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action in the Relay Station Supply Receiving Cabin
#### A｜Verify critical equipment first, then conduct the full-team handover
旁白：Seals and calibration status are checked; everyone then receives the new task-sheet version.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5qC46aqM5YWz6ZSu6K6-5aSH77yM5YaN5YGa5YWo5ZGY5Lqk5o6l%2Cc10s04_a⟧
#### B｜Clarify role handovers first, then verify equipment item by item
旁白：Roles and responsibility are confirmed first; an independent 2-person team accepts equipment individually.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5piO56Gu5bKX5L2N5Lqk5o6l77yM5YaN6YCQ6aG55qC46aqM6K6-5aSH⟧
# ·

⟦IF|c10_fact⟧
⟦/IF|⟧



# CHAPTER 11｜If Tomorrow Isn't the End of the World
⟦GOAL|Complete%20rotating%20rest%20and%20decide%20how%20to%20answer%20the%203%20male%20leads%27%20private%20invitations|Complete%20rotating%20rest%20and%20decide%20how%20to%20answer%20the%203%20male%20leads%27%20private%20invitations⟧
⟦DONE|say|Express%20your%20preferred%20degree%20of%20closeness%2C%20or%20clearly%20set%20refusal%20and%20rest%20boundaries|State%20your%20judgment%20for%20this%20chapter|Narration%3A%20The%20current%20issue%20remains%20on%20the%20table%3B%20the%20other%20person%20waits%20for%20your%20judgment.⟧
⟦DONE|flag|c11_fact|Verify%20the%20facts%20of%20this%20chapter|Narration%3A%20All%20materials%20obtained%20are%20preserved%20intact%3B%20decisions%20you%20have%20not%20expressed%20remain%20yours%20to%20make.⟧

# SCENE｜Outer Corridor of the Rescue Rest Area
⟦BG|bg_c11s01|Outer%20Corridor%20of%20the%20Rescue%20Rest%20Area⟧
⟦TIME|Late%20night%2C%20day%202⟧
⟦IF|c10s04_a⟧
旁白：Seals and calibration status are checked; everyone then receives the new task-sheet version.
⟦ELSE|⟧
旁白：Roles and responsibility are confirmed first; an independent 2-person team accepts equipment individually.
⟦/IF|⟧
⟦IF|stop_lu⟧
旁白：Erik keeps the teammate boundaries you set and makes no further romantic invitation.
埃里克：“This is the public rest area. If you'd like to be alone, I'll leave first.”
⟦ELSE|⟧
旁白：Cross-regional verification requires waiting; other duty teams take over and the team is cleared for rotating rest.
旁白：Erik has changed his dressing and set his terminal to emergency calls only.
埃里克：“I'd like to ask you for a walk. No equipment checks, no mission talk.”
旁白：The outer corridor is a public heated area; staying or leaving does not affect the next shift.
埃里克：“If you don't want to, I'll leave that sentence here today.”
旁白：He does not list past rescues as reasons you should agree.
⟦/IF|⟧
# CHOICE｜Intended action in the Outer Corridor of the Rescue Rest Area
#### A｜Agree to interact within currently accepted mutual boundaries, without automatically escalating the relationship
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5oS_5oSP5oyJ5b2T5YmN5Y-M5pa56K6k5Y-v55qE6L6555WM55u45aSE77yM5LiN6Ieq5Yqo5Y2H57qn5YWz57O7%2Cc11s01_a⟧
#### B｜Clearly say you do not want him to continue pursuing you
旁白：Erik accepts refusal, maintaining teammate boundaries and no longer initiating romantic invitations.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5piO56Gu5LiN5biM5pyb5LuW57un57ut6L-95rGC⟧
⟦SET|stop_lu⟧
# ·

# SCENE｜Small Dining Table in the Rest Area
⟦BG|bg_c11s02|Small%20Dining%20Table%20in%20the%20Rest%20Area⟧
⟦TIME|Late%20night%2C%20day%202⟧
⟦IF|c11s01_a⟧
⟦ELSE|⟧
旁白：Erik accepts refusal, maintaining teammate boundaries and no longer initiating romantic invitations.
⟦/IF|⟧
⟦IF|stop_pei⟧
旁白：Julian keeps the teammate boundaries you set and makes no further romantic invitation.
朱利安：“This is the public rest area. If you'd like to be alone, I'll leave first.”
⟦ELSE|⟧
旁白：Julian puts his terminal in his bag; no documents await approval on the table.
朱利安：“I prepared 3 opening lines.”
旁白：He glances at the rest-area sign and laughs first.
朱利安：“The 1st sounds like a thesis defense. The 2nd even more so. The 3rd is: shall we eat together?”
旁白：An independent team continues the work review; it does not depend on your answer here.
朱利安：“I like you. You don't have to give me a beautiful answer now.”
⟦/IF|⟧
# CHOICE｜Intended action at the Small Dining Table in the Rest Area
#### A｜Agree to interact within currently accepted mutual boundaries, without automatically escalating the relationship
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5oS_5oSP5oyJ5b2T5YmN5Y-M5pa56K6k5Y-v55qE6L6555WM55u45aSE77yM5LiN6Ieq5Yqo5Y2H57qn5YWz57O7%2Cc11s02_a⟧
#### B｜Clearly decline his romantic pursuit
旁白：Julian accepts refusal; future exchanges remain within work or the friendship you permit.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5piO56Gu5LiN5o6l5Y-X5LuW55qE6L-95rGC⟧
⟦SET|stop_pei⟧
# ·

# SCENE｜Public Viewing Window in the Heated Cabin
⟦BG|bg_c11s03|Public%20Viewing%20Window%20in%20the%20Heated%20Cabin⟧
⟦TIME|Late%20night%2C%20day%202⟧
⟦IF|c11s02_a⟧
⟦ELSE|⟧
旁白：Julian accepts refusal; future exchanges remain within work or the friendship you permit.
⟦/IF|⟧
⟦IF|stop_jiang⟧
旁白：Rafael keeps the teammate boundaries you set and makes no further romantic invitation.
拉斐尔：“This is the public rest area. If you'd like to be alone, I'll leave first.”
⟦ELSE|⟧
旁白：Rafael comes to the warm zone under handover arrangements, carrying a photocopied star chart.
拉斐尔：“It's not a gift in exchange for an answer. You can give it back after looking too.”
旁白：The old observatory's location is written in a corner of the chart; the paper edges are worn white.
拉斐尔：“I like talking to you. I'd also like to know what you're like after work.”
旁白：No stars are visible outside, only snow lit by distant engines.
拉斐尔：“If you want to look together, we can. If not, I can look alone too.”
⟦/IF|⟧
⟦SET|c11_fact⟧
⟦MG|g_toward_you_with_earth_v1_c11_1|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action at the Public Viewing Window in the Heated Cabin
#### A｜Agree to interact within currently accepted mutual boundaries, without automatically escalating the relationship
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5oS_5oSP5oyJ5b2T5YmN5Y-M5pa56K6k5Y-v55qE6L6555WM55u45aSE77yM5LiN6Ieq5Yqo5Y2H57qn5YWz57O7%2Cc11s03_a⟧
#### B｜Clearly decline his romantic pursuit
旁白：Rafael accepts refusal and limits future invitations to the teammate boundaries you permit.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5piO56Gu5LiN5o6l5Y-X5LuW55qE6L-95rGC⟧
⟦SET|stop_jiang⟧
# ·

# SCENE｜Outside Your Personal Rest Cabin
⟦BG|bg_c11s04|Outside%20Your%20Personal%20Rest%20Cabin⟧
⟦TIME|Late%20night%2C%20day%202⟧
⟦IF|c11s03_a⟧
⟦ELSE|⟧
旁白：Rafael accepts refusal and limits future invitations to the teammate boundaries you permit.
⟦/IF|⟧
旁白：Xu He blocks a nonurgent work message for you.
许禾：“You don't have to choose who's most worthy of love today.”
旁白：She posts the rest period on your cabin door, without asking whom you ate with.
许禾：“You can say what feels comfortable and what doesn't. Even before the world is saved.”
旁白：The door locks from inside; everyone must knock and wait for an answer.
许禾：“Now, sleep, or shall I sit with you for 10 minutes?”
⟦MG|g_toward_you_with_earth_v1_c11_2|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action outside Your Personal Rest Cabin
#### A｜Rest alone and accept no more private visitors
旁白：The rest cabin remains private; all nonurgent visits are postponed.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~54us6Ieq5LyR5oGv77yM5LiN5YaN5o6l5b6F56eB5Lq65p2l6K6_%2Cc11s04_a⟧
#### B｜Ask Xu He to keep you company briefly, then rest alone
旁白：Xu He stays for the agreed time and then leaves; the full rest period is preserved.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6K-36K6456a-55-t5pqC6Zmq5Ly077yM5YaN54us6Ieq5LyR5oGv⟧
# ·

⟦IF|c11_fact⟧
⟦/IF|⟧



# CHAPTER 12｜4 People Are Not the Whole World Either
⟦GOAL|Complete%20dual-channel%20verification%20and%20clarify%20execution%20duties%20locally%20and%20across%20regions|Complete%20dual-channel%20verification%20and%20clarify%20execution%20duties%20locally%20and%20across%20regions⟧
⟦DONE|say|Propose%20an%20execution%20sequence%20and%20failure%20fallback%20conditions%20that%20can%20be%20checked|State%20your%20judgment%20for%20this%20chapter|Narration%3A%20The%20current%20issue%20remains%20on%20the%20table%3B%20the%20other%20person%20waits%20for%20your%20judgment.⟧
⟦DONE|flag|c12_fact|Verify%20the%20facts%20of%20this%20chapter|Narration%3A%20All%20materials%20obtained%20are%20preserved%20intact%3B%20decisions%20you%20have%20not%20expressed%20remain%20yours%20to%20make.⟧

# SCENE｜Cross-Regional Joint Commissioning Hall
⟦BG|bg_c12s01|Cross-Regional%20Joint%20Commissioning%20Hall⟧
⟦TIME|Morning%2C%20day%203⟧
⟦IF|c11s04_a⟧
旁白：The rest cabin remains private; all nonurgent visits are postponed.
⟦ELSE|⟧
旁白：Xu He stays for the agreed time and then leaves; the full rest period is preserved.
⟦/IF|⟧
旁白：After rest, control zones return independent verification results; not all pass simultaneously.
周岚：“Those that don't pass keep the old plan. We can't make them sign just to fit in.”
米拉：“The next observation window can cross-check. It can't sign ground safety forms.”
朱利安：“Both channels must be independent to count as dual channels.”
旁白：Northland still needs 2 on-site confirmations: control shaft isolation and the relay baseline.
旁白：1 unconfirmed status will block the region's next loading step.
# CHOICE｜Intended action in the Cross-Regional Joint Commissioning Hall
#### A｜Verify independence first, then arrange loading in batches
旁白：Each region checks independent measurement points first; loading proceeds in batches under local constraints.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI6aqM6K-B54us56uL5oCn77yM5YaN5a6J5o6S5YiG5om55Yqg6L29%2Cc12s01_a⟧
#### B｜List fallback safeguards for regions that did not pass first, then order loading
旁白：Regions that did not pass receive power and dispatch safeguards; passing regions are then scheduled in batches.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5YiX5Ye65LiN6YCa6L-H5Yy65Zue6YCA5L-d6Zqc77yM5YaN5o6S5Yqg6L296aG65bqP⟧
# ·

# SCENE｜On-Site Role Assignment Room
⟦BG|bg_c12s02|On-Site%20Role%20Assignment%20Room⟧
⟦TIME|Morning%2C%20day%203⟧
⟦IF|c12s01_a⟧
旁白：Each region checks independent measurement points first; loading proceeds in batches under local constraints.
⟦ELSE|⟧
旁白：Regions that did not pass receive power and dispatch safeguards; passing regions are then scheduled in batches.
⟦/IF|⟧
旁白：The control shaft needs isolation-feedback verification; the relay station needs independent-baseline verification.
埃里克：“Both sites have qualified teams. You don't have to prove you can go everywhere.”
朱利安：“I handle cross-check calculations. I won't choose your role for you.”
拉斐尔：“Transport and maintenance follow the handover sheet, not dating arrangements.”
旁白：The heroine may lead technical judgment at either site; an authorized engineering team handles the other.
旁白：Once both sites finish, they will exchange signed results through independent links.
# CHOICE｜Intended action in the On-Site Role Assignment Room
#### A｜Choose the control shaft technical station
旁白：The control shaft reserves your technical station; an authorized engineering team handles the relay baseline on site.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6YCJ5oup5o6n5Yi25LqV5oqA5pyv5L2N%2Cc12s02_a⟧
⟦SET|post_control⟧
#### B｜Choose the relay station technical station
旁白：The relay station reserves your technical station; an authorized engineering team handles control shaft isolation on site.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6YCJ5oup5Lit57un56uZ5oqA5pyv5L2N⟧
# ·

# SCENE｜Final Evacuation Verification Point
⟦BG|bg_c12s03|Final%20Evacuation%20Verification%20Point⟧
⟦TIME|Morning%2C%20day%203⟧
⟦IF|c12s02_a⟧
旁白：The control shaft reserves your technical station; an authorized engineering team handles the relay baseline on site.
⟦ELSE|⟧
旁白：The relay station reserves your technical station; an authorized engineering team handles control shaft isolation on site.
⟦/IF|⟧
旁白：A night-shift worker appears on the old roster but not the new count.
许禾：“I found them, covering someone's shift in the heated shelter. Don't write loss of contact straight into casualties.”
埃里克：“Contact the person and duty lead first to verify departure.”
旁白：Personnel clearance, no-load equipment status, and usable evacuation passages must each be confirmed separately.
许禾：“I sign personnel clearance. I can't sign equipment for you.”
旁白：The test area qualifies for loading only after 2 independent signatures arrive.
⟦SET|c12_fact⟧
⟦MG|g_toward_you_with_earth_v1_c12_1|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action at the Final Evacuation Verification Point
#### A｜Correct the personnel roster first, then recheck equipment status
旁白：Roster revisions leave a record; the engineering team independently confirms equipment status.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5L-u5q2j5Lq65ZGY5ZCN5Y2V77yM5YaN5aSN5qC46K6-5aSH54q25oCB%2Cc12s03_a⟧
#### B｜Suspend this region's schedule until all 3 checks are complete
旁白：The local suspension does not affect other regions; scheduling is requested again once all 3 checks are complete.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5pqC5YGc5pys5Yy65o6S56iL77yM5b6F5LiJ6aG55qC46aqM6b2Q5YWo⟧
# ·
⟦CG|hl_07|4-Role%20Cooperation⟧

# SCENE｜Rehearsal Control Room
⟦BG|bg_c12s04|Rehearsal%20Control%20Room⟧
⟦TIME|Morning%2C%20day%203⟧
⟦IF|c12s03_a⟧
旁白：Roster revisions leave a record; the engineering team independently confirms equipment status.
⟦ELSE|⟧
旁白：The local suspension does not affect other regions; scheduling is requested again once all 3 checks are complete.
⟦/IF|⟧
旁白：In the final rehearsal, the communications channel is deliberately disconnected; the system falls back as agreed.
朱利安：“That's today's best result. It knows when to stop.”
周岚：“Dual-channel evidence complete. Evacuation complete. Fallback tested too.”
旁白：The phased unloading plan receives conditional approval; each region retains local abort authority.
周岚：“You can't guarantee success for them. You can guarantee known risks won't be hidden.”
旁白：Preparation time remains before the official window; role recitations or tool checks can be done again.
⟦MG|g_toward_you_with_earth_v1_c12_2|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action in the Rehearsal Control Room
#### A｜Have each role repeat abort conditions
旁白：Each role restates abort limits in their own words; misunderstandings are corrected on the spot.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~57uE57uH5ZCE5bKX5L2N5aSN6L-w5Lit5q2i5p2h5Lu2%2Cc12s04_a⟧
#### B｜Arrange blind checks of tools and backup passages
旁白：Backup passages and tools pass independent blind checks; key abort limits are reconfirmed during handover.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~57uE57uH5bel5YW35LiO5aSH55So6YCa6YGT55uy5qC4⟧
# ·

⟦IF|c12_fact⟧
⟦/IF|⟧



# CHAPTER 13｜Entrust Each Person to Their Role
⟦GOAL|Complete%20on-site%20dual-channel%20confirmation%20and%20final%20evacuation%20while%20maintaining%20cooperation%20across%20roles|Complete%20on-site%20dual-channel%20confirmation%20and%20final%20evacuation%20while%20maintaining%20cooperation%20across%20roles⟧
⟦DONE|say|Judge%20clearance%20from%20current%20on-site%20evidence%20and%20state%20unmet%20conditions|State%20your%20judgment%20for%20this%20chapter|Narration%3A%20The%20current%20issue%20remains%20on%20the%20table%3B%20the%20other%20person%20waits%20for%20your%20judgment.⟧
⟦DONE|flag|c13_fact|Verify%20the%20facts%20of%20this%20chapter|Narration%3A%20All%20materials%20obtained%20are%20preserved%20intact%3B%20decisions%20you%20have%20not%20expressed%20remain%20yours%20to%20make.⟧

⟦IF|post_control⟧
# SCENE｜Control Shaft Isolation Bench
⟦BG|bg_c13s01|Control%20Shaft%20Isolation%20Bench⟧
⟦TIME|Afternoon%2C%20day%203⟧
⟦IF|c12s04_a⟧
旁白：Each role restates abort limits in their own words; misunderstandings are corrected on the spot.
⟦ELSE|⟧
旁白：Backup passages and tools pass independent blind checks; key abort limits are reconfirmed during handover.
⟦/IF|⟧
旁白：You reach the control shaft as assigned; Julian connects through an independent link.
埃里克：“Site cleared, safety line maintained. You still need to recheck the switch position.”
旁白：The isolation switch's completion light is on, but the mechanical position indicator remains halfway.
朱利安：“The light only proves the signal arrived, not that the mechanism finished moving.”
旁白：You can remeasure the position at low voltage first, or replace it with an equivalent spare mechanism and recheck.
埃里克：“Until you confirm, nobody will use the countdown to hurry your signature.”
# CHOICE｜Intended action at the Control Shaft Isolation Bench
#### A｜Remeasure at low voltage first, clearing it only after confirming the mechanism is in position
旁白：Low-voltage remeasurement locates a jam; after repairs, mechanism and feedback agree and local dual signatures are completed.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5L2O5Y6L5aSN5rWL77yM56Gu6K6k5py65qKw5Yiw5L2N5YaN5pS-6KGM%2Cc13s01_a⟧
#### B｜Replace with the spare mechanism and verify its full travel
旁白：The qualified spare completes full travel under no load; mechanism and feedback agree and local dual signatures are completed.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5pu05o2i5aSH55So5py65p6E5bm25YGa5YWo6KGM56iL5qC46aqM⟧
# ·

⟦ELSE|⟧
# SCENE｜Relay Station Independent Baseline Bench
⟦BG|bg_c13s01_relay|Relay%20Station%20Independent%20Baseline%20Bench⟧
⟦TIME|Afternoon%2C%20day%203⟧
旁白：You reach the relay station as assigned; another qualified engineering team handles the control shaft.
拉斐尔：“The mount hasn't moved. But the 2 clocks differ a little.”
旁白：The network clock still cites the shared reference; the independent clock has its own mechanical drift.
朱利安：“Don't believe whichever looks nicer. Separate drift from communications delay first.”
旁白：You can calibrate mechanical drift separately, or add short independent observations for cross-checking.
拉斐尔：“The equipment's here. Without your confirmation, I won't sign for power-on.”
# CHOICE｜Intended action at the Relay Station Independent Baseline Bench
#### A｜Calibrate mechanical drift first, then verify link delay
旁白：Mechanical drift and link delay are calibrated separately; the independent baseline is within the approved error band.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5qCH5a6a5py65qKw5ryC56e777yM5YaN5qC46aqM6ZO-6Lev5pe25bu2%2Cc13s01_a⟧
#### B｜Add brief independent observations, then cross-check and separate errors
旁白：Added observations separate drift and delay; the independent baseline is within the approved error band.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5aKe5Yqg55-t5pe254us56uL6KeC5rWL77yM5YaN5Lqk5Y-J5ouG5YiG6K-v5beu⟧
# ·

⟦/IF|⟧
⟦IF|post_control⟧

⟦ELSE|⟧

⟦/IF|⟧
# SCENE｜Dual-Site Remote Exchange Station
⟦BG|bg_c13s02|Dual-Site%20Remote%20Exchange%20Station⟧
⟦TIME|Afternoon%2C%20day%203⟧
旁白：The relay team returns independent-baseline results, including unembellished error bands.
拉斐尔：“The mount passed acceptance. Correct position doesn't mean correct readings.”
朱利安：“The 2-station comparison still needs communications-delay compensation.”
旁白：Compensation can be measured with independent clocks or cross-checked through round-trip measurements.
拉斐尔：“Either works. Don't use my guess to fill the last digit.”
旁白：The remote control shaft also awaits this region's exchange confirmation; no one signs first for the other site.
# CHOICE｜Intended action at the Dual-Site Remote Exchange Station
#### A｜Exchange results after independent-clock calibration
旁白：Independent calibration enters the error band; both sites exchange dual signatures after passing mutual checks.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~55So54us56uL5pe26ZKf5qCH5a6a5ZCO5Lqk5o2i57uT5p6c%2Cc13s02_a⟧
#### B｜Exchange after cross-checking with round-trip measurements
旁白：Round-trip measurement gives a delay range; both sites exchange dual signatures after passing mutual checks.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~55So5b6A6L-U5rWL6YeP5Lqk5Y-J5qC46aqM5ZCO5Lqk5o2i⟧
# ·

# SCENE｜Evacuation Convoy Reception Point
⟦BG|bg_c13s03|Evacuation%20Convoy%20Reception%20Point⟧
⟦TIME|Afternoon%2C%20day%203⟧
⟦IF|c13s02_a⟧
旁白：Independent calibration enters the error band; both sites exchange dual signatures after passing mutual checks.
⟦ELSE|⟧
旁白：Round-trip measurement gives a delay range; both sites exchange dual signatures after passing mutual checks.
⟦/IF|⟧
旁白：Both sites complete technical handovers separately; the heroine moves to the safety control station.
旁白：Erik remains at evacuation verification; Rafael handles the final equipment handoff.
许禾：“Everyone's in the warm zone. The last vehicle isn't just the last row of numbers.”
埃里克：“No one left on site. An emergency team remains outside the safety line.”
拉斐尔：“Vehicles and drivers are registered. No one will leave their post to see you.”
旁白：Dual-channel signatures and evacuation acknowledgments are all complete; formal execution conditions are met.
⟦SET|c13_fact⟧
⟦MG|g_toward_you_with_earth_v1_c13_1|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action at the Evacuation Convoy Reception Point
#### A｜Announce conditions met publicly first, then request an execution window
旁白：Every role receives the same explanation of conditions; regional dispatch confirms the execution window.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5YWs5byA5a6j5biD5p2h5Lu25ruh6Laz77yM5YaN55Sz6K-35omn6KGM56qX%2Cc13s03_a⟧
#### B｜Have an independent observer check completeness before requesting
旁白：The observer confirms no missing items; regional dispatch then confirms the execution window.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI55Sx54us56uL6KeC5a-f5ZGY5aSN5qC46b2Q5aSH5oCn77yM5YaN55Sz6K-3⟧
# ·

# SCENE｜Safety Control Cabin
⟦BG|bg_c13s04|Safety%20Control%20Cabin⟧
⟦TIME|Afternoon%2C%20day%203⟧
⟦IF|c13s03_a⟧
旁白：Every role receives the same explanation of conditions; regional dispatch confirms the execution window.
⟦ELSE|⟧
旁白：The observer confirms no missing items; regional dispatch then confirms the execution window.
⟦/IF|⟧
旁白：The 3 male leads appear in different split-screen panels, each with different work lights behind him.
朱利安：“I'll guard the error band.”
埃里克：“I'll guard the evacuation line.”
拉斐尔：“I'll guard the bypass equipment. Doesn't rhyme very well, but it's useful.”
旁白：Zhou Lan does not urge you to give a morale-boosting speech, leaving only time for a final question.
周岚：“What is still uncertain? We'll carry it with us into execution.”
⟦MG|g_toward_you_with_earth_v1_c13_2|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action in the Safety Control Cabin
#### A｜List remaining uncertainties and abort limits
旁白：Remaining risks are broadcast to every role; abort authority stays valid.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YiX5piO5Ymp5L2Z5LiN56Gu5a6a5oCn5LiO5Lit5q2i57q_%2Cc13s04_a⟧
#### B｜Ask every role to report its weakest link, then confirm each individually
旁白：Weak links receive backup measures; unresolved portions are written into execution conditions.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6K-35ZCE5bKX5L2N5oql5ZGK5pyA6JaE5byx546v6IqC77yM5YaN6YCQ6aG556Gu6K6k⟧
# ·

⟦IF|c13_fact⟧
⟦/IF|⟧



# CHAPTER 14｜Let Earth Hear Its True Self Again
⟦GOAL|Unload%20in%20stages%2C%20isolate%20the%20propagation%20chain%2C%20and%20resynchronize%20under%20independent%20observation|Unload%20in%20stages%2C%20isolate%20the%20propagation%20chain%2C%20and%20resynchronize%20under%20independent%20observation⟧
⟦DONE|say|Use%20independent%20data%20to%20judge%20whether%20to%20advance%2C%20pause%2C%20or%20fall%20back|State%20your%20judgment%20for%20this%20chapter|Narration%3A%20The%20current%20issue%20remains%20on%20the%20table%3B%20the%20other%20person%20waits%20for%20your%20judgment.⟧
⟦DONE|flag|c14_fact|Verify%20the%20facts%20of%20this%20chapter|Narration%3A%20All%20materials%20obtained%20are%20preserved%20intact%3B%20decisions%20you%20have%20not%20expressed%20remain%20yours%20to%20make.⟧

# SCENE｜Regional Main Control Cabin
⟦BG|bg_c14s01|Regional%20Main%20Control%20Cabin⟧
⟦TIME|Evening%2C%20day%203⟧
⟦IF|c13s04_a⟧
旁白：Remaining risks are broadcast to every role; abort authority stays valid.
⟦ELSE|⟧
旁白：Weak links receive backup measures; unresolved portions are written into execution conditions.
⟦/IF|⟧
旁白：Staggered execution begins globally; control zones confirm their own windows.
周岚：“Northland ready. Other regions won't lose abort authority because we pause.”
朱利安：“Unload first, then cut propagation. Reversing the order shifts the burden to neighboring regions.”
米拉：“Observations are within valid range. I'll keep raw data, not sign conclusions for you.”
旁白：After the 1st unloading section, neighboring units' actual feedback remains within tolerance.
旁白：The next section can proceed, or 1 observation cycle can be added first.
# CHOICE｜Intended action in the Regional Main Control Cabin
#### A｜Advance the next section under approved conditions
旁白：The next unloading section proceeds under the conditions; neighbors confirm loads still within thresholds.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5oyJ5bey5om55YeG5p2h5Lu25o6o6L-b5LiL5LiA5q61%2Cc14s01_a⟧
#### B｜Add 1 observation cycle, then proceed after confirmation
旁白：Added observations show no load-limit violations; dispatch adjusts the window and advances the next section.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5aKe5Yqg5LiA5Liq6KeC5rWL5ZGo5pyf77yM56Gu6K6k5ZCO5o6o6L-b⟧
# ·

# SCENE｜Bypass Joint Control Console
⟦BG|bg_c14s02|Bypass%20Joint%20Control%20Console⟧
⟦TIME|Evening%2C%20day%203⟧
⟦IF|c14s01_a⟧
旁白：The next unloading section proceeds under the conditions; neighbors confirm loads still within thresholds.
⟦ELSE|⟧
旁白：Added observations show no load-limit violations; dispatch adjusts the window and advances the next section.
⟦/IF|⟧
旁白：Bypass power shows 1 brief fluctuation before the main screen alarms.
拉斐尔：“The independent meter saw it first. Don't wait for the network to admit it.”
埃里克：“Restricted zone empty. Site held. Backup channel staffed.”
旁白：The fluctuation has not crossed the emergency limit, but contact temperature rise needs checking before further loading.
拉斐尔：“We can switch to backup, or hold the current load and inspect first.”
旁白：Both responses require actual on-site measurements; a simple trust me cannot bypass them.
# CHOICE｜Intended action at the Bypass Joint Control Console
#### A｜Switch to the verified backup channel first and independently review temperature rise
旁白：The backup channel takes over steadily; abnormal temperature rise in the original channel is isolated for repair.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5YiH5bey6aqM6K-B5aSH55So6YCa6YGT77yM54us56uL5aSN5qC45rip5Y2H%2Cc14s02_a⟧
#### B｜Hold the current load and pause progress to check temperature rise
旁白：Loading pauses; after the abnormal contact is located, the backup channel takes over.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5L-d5oyB546w6LSf6L295pqC5YGc5o6o6L-b77yM5a6M5oiQ5rip5Y2H5qC45p-l⟧
# ·

# SCENE｜Independent Observation Station
⟦BG|bg_c14s03|Independent%20Observation%20Station⟧
⟦TIME|Evening%2C%20day%203⟧
⟦IF|c14s02_a⟧
旁白：The backup channel takes over steadily; abnormal temperature rise in the original channel is isolated for repair.
⟦ELSE|⟧
旁白：Loading pauses; after the abnormal contact is located, the backup channel takes over.
⟦/IF|⟧
旁白：Once the backup channel stabilizes, echo propagation is cut and actual curves separate again.
朱利安：“Don't flatten them. The differences are information now.”
米拉：“Orbital and ground trends agree. The next blind window still needs a ground baseline.”
旁白：Regions return local confirmations; some delay execution without being labeled failures or traitors.
朱利安：“We're saving an Earth with errors, not a pretty graph.”
旁白：This region can resynchronize to the new reference, but still needs continuous stable observation.
⟦SET|c14_fact⟧
⟦MG|g_toward_you_with_earth_v1_c14_1|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action at the Independent Observation Station
#### A｜Complete continuous local observation before resynchronizing
旁白：Continuous observation meets approved standards; the region resynchronizes to the new reference.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5a6M5oiQ5pys5Yy66L-e57ut6KeC5rWL77yM5YaN6YeN5ZCM5q2l%2Cc14s03_a⟧
#### B｜Wait for neighboring cross-confirmations, then resynchronize within the window
旁白：Neighbors return independent confirmations; this region resynchronizes in the adjusted window.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~562J5b6F55u46YK75Yy65Lqk5Y-J56Gu6K6k77yM5YaN5oyJ56qX5Y-j6YeN5ZCM5q2l⟧
# ·

# SCENE｜Main Control Cabin Observation Window
⟦BG|bg_c14s04|Main%20Control%20Cabin%20Observation%20Window⟧
⟦TIME|Evening%2C%20day%203⟧
⟦IF|c14s03_a⟧
旁白：Continuous observation meets approved standards; the region resynchronizes to the new reference.
⟦ELSE|⟧
旁白：Neighbors return independent confirmations; this region resynchronizes in the adjusted window.
⟦/IF|⟧
旁白：After several observation cycles, actual attitude deviation stops growing and enters controlled correction.
周岚：“The global propagation emergency is cleared. Local recovery follows the original shifts.”
埃里克：“The evacuation team's safe. You don't need to stand up and celebrate now.”
拉斐尔：“The vehicle's safe too. It requests not to be treated as a monument.”
朱利安：“The world's still here. Dinner should still be salvageable too.”
旁白：Earth has not immediately reached a new sun, but people have time to keep going again.
⟦MG|g_toward_you_with_earth_v1_c14_2|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action at the Main Control Cabin Observation Window
#### A｜Complete formal handover before allowing yourself to stop
旁白：The new shift takes over monitoring; execution records are sealed intact and rotating rest resumes.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5a6M5oiQ5q2j5byP5Lqk5o6l77yM5YaN5YWB6K646Ieq5bex5YGc5LiL%2Cc14s04_a⟧
#### B｜Check safety acknowledgments from every role before handover
旁白：Every role's safety acknowledgment is complete; subsequent repairs and the main handover are arranged separately.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5qC45a-55omA5pyJ5bKX5L2N5a6J5YWo5Zue5omn77yM5YaN5Lqk5o6l⟧
# ·

⟦IF|c14_fact⟧
⟦/IF|⟧



# CHAPTER 15｜Even after the World's Saved, We Still Ask What You Want
⟦GOAL|Retain%20accident%20accountability%20and%20decide%20your%20career%20and%20relationship%20boundaries|Retain%20accident%20accountability%20and%20decide%20your%20career%20and%20relationship%20boundaries⟧
⟦DONE|say|Clearly%20express%20future%20relationship%20wishes%2C%20or%20state%20boundaries%20for%20postponing%20a%20decision%20and%20living%20independently|State%20your%20judgment%20for%20this%20chapter|Narration%3A%20The%20current%20issue%20remains%20on%20the%20table%3B%20the%20other%20person%20waits%20for%20your%20judgment.⟧
⟦DONE|flag|c15_fact|Verify%20the%20facts%20of%20this%20chapter|Narration%3A%20All%20materials%20obtained%20are%20preserved%20intact%3B%20decisions%20you%20have%20not%20expressed%20remain%20yours%20to%20make.⟧

# SCENE｜Accident Review Hearing Room
⟦BG|bg_c15s01|Accident%20Review%20Hearing%20Room⟧
⟦TIME|Several%20weeks%20later⟧
⟦IF|c14s04_a⟧
旁白：The new shift takes over monitoring; execution records are sealed intact and rotating rest resumes.
⟦ELSE|⟧
旁白：Every role's safety acknowledgment is complete; subsequent repairs and the main handover are arranged separately.
⟦/IF|⟧
旁白：Several weeks later, the engine fleet enters recovery, while the independent investigation continues.
周岚：“A successful rescue is no reason to cancel an investigation.”
朱利安：“My review responsibility follows procedure; research permissions remain restricted.”
韩启明：“I've submitted additional maintenance records and accept role retraining too.”
旁白：Your early report formally enters the accident timeline, without becoming a collective slogan.
周岚：“You have the right to join new standards, and to rest first. Not receive an award and keep exhausting yourself.”
# CHOICE｜Intended action in the Accident Review Hearing Room
#### A｜Join the new standards work, requiring an independent team and rest safeguards
旁白：The new project starts with an independent team; hours and review rules enter the appointment.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5Y-C5LiO5paw5qCH5YeG77yM5L2G6KaB5rGC54us56uL5Zui6Zif5LiO6L2u5LyR5L-d6Zqc%2Cc15s01_a⟧
#### B｜Arrange rest first, then decide subsequent roles
旁白：Rest is approved; career choices wait until recovery, with contributions and attribution preserved in full.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5a6J5o6S5LyR5pW077yM5YaN5Yaz5a6a5ZCO57ut5bKX5L2N⟧
# ·

# SCENE｜Underground City Public Garden
⟦BG|bg_c15s02|Underground%20City%20Public%20Garden⟧
⟦TIME|Several%20weeks%20later⟧
⟦IF|c15s01_a⟧
旁白：The new project starts with an independent team; hours and review rules enter the appointment.
⟦ELSE|⟧
旁白：Rest is approved; career choices wait until recovery, with contributions and attribution preserved in full.
⟦/IF|⟧
旁白：The public garden reopens; soil and water both have precise quotas.
许禾：“All 3 are good people. That doesn't mean you owe anyone an ending.”
旁白：Your career-intention form and private contact form sit separately in your bag.
许禾：“Choose 1, take your time, or choose no one. It has to be what you want first.”
旁白：You may withdraw an invitation or take the initiative to revisit earlier boundaries.
许禾：“Before deciding, shall we talk about how you want to live?”
# CHOICE｜Intended action in the Underground City Public Garden
#### A｜Clarify your relationship needs before deciding whom to tell
旁白：Relationship needs are clarified; unspoken wishes will not automatically be sent to anyone.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI5qKz55CG5YWz57O76ZyA5rGC77yM5YaN5Yaz5a6a5ZCR6LCB6KGo6L6-%2Cc15s02_a⟧
#### B｜Confirm career and residence arrangements before discussing romance
旁白：Career and residence preferences are clarified first; romantic choices do not replace those decisions.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5YWI56Gu6K6k6IGM5Lia5LiO5bGF5L2P5a6J5o6S77yM5YaN6K6o6K665oSf5oOF⟧
# ·

# SCENE｜Private Meeting Arrangement Desk
⟦BG|bg_c15s03|Private%20Meeting%20Arrangement%20Desk⟧
⟦TIME|Several%20weeks%20later⟧
⟦IF|c15s02_a⟧
旁白：Relationship needs are clarified; unspoken wishes will not automatically be sent to anyone.
⟦ELSE|⟧
旁白：Career and residence preferences are clarified first; romantic choices do not replace those decisions.
⟦/IF|⟧
旁白：Zhou Lan approves your leave; the roster has not assigned anyone's name to your time.
周岚：“Work hands over here. Private time is yours.”
旁白：The 3 contacts sit quietly in your terminal; no system ranks them for you.
旁白：Pursuits you have explicitly rejected remain closed unless you initiate reopening discussion.
旁白：You can invite 1 person to express your feelings, or clearly choose to keep getting to know them or end pursuit.
旁白：No one will record your silence as consent.
⟦SET|c15_fact⟧
⟦MG|g_toward_you_with_earth_v1_c15_1|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜The player must explicitly express relationship wishes; do not choose automatically by affection values
⟦IF|stop_lu⟧

⟦ELSE|⟧
#### A｜Clearly wish to establish an exclusive romantic relationship with Erik, awaiting mutual confirmation
旁白：The meeting is arranged as a serious relationship discussion; romantic status is recorded only after explicit mutual agreement.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5piO56Gu5biM5pyb5LiO5Z-D6YeM5YWL5bu656uL5o6S5LuW55qE5oGL54ix5YWz57O777yM5bm2562J5b6F5Y-M5pa556Gu6K6k%2Cwant_lu⟧
⟦/IF|⟧
⟦IF|stop_pei⟧

⟦ELSE|⟧
#### B｜Clearly wish to establish an exclusive romantic relationship with Julian, awaiting mutual confirmation
旁白：The meeting is arranged as a serious relationship discussion; romantic status is recorded only after explicit mutual agreement.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5piO56Gu5biM5pyb5LiO5pyx5Yip5a6J5bu656uL5o6S5LuW55qE5oGL54ix5YWz57O777yM5bm2562J5b6F5Y-M5pa556Gu6K6k%2Cwant_pei⟧
⟦/IF|⟧
⟦IF|stop_jiang⟧

⟦ELSE|⟧
#### C｜Clearly wish to establish an exclusive romantic relationship with Rafael, awaiting mutual confirmation
旁白：The meeting is arranged as a serious relationship discussion; romantic status is recorded only after explicit mutual agreement.
⟦OPT|C|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5piO56Gu5biM5pyb5LiO5ouJ5paQ5bCU5bu656uL5o6S5LuW55qE5oGL54ix5YWz57O777yM5bm2562J5b6F5Y-M5pa556Gu6K6k%2Cwant_jiang⟧
⟦/IF|⟧
#### D｜Keep getting to know them without establishing exclusivity for now
旁白：The boundaries of continuing acquaintance are clearly conveyed; everyone is free not to keep waiting.
⟦OPT|D|set%3Aauthored~toward-you-with-earth-v1%2Cintent~57un57ut5LqG6Kej77yM5pqC5LiN5bu656uL5o6S5LuW5YWz57O7%2Cwant_slow⟧
#### E｜Clearly end romantic pursuit and choose an independent life
旁白：Pursuit ends explicitly; later contact retains only friendship and cooperation you permit.
⟦OPT|E|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5piO56Gu57uT5p2f6L-95rGC77yM6YCJ5oup54us56uL55Sf5rS7%2Cwant_solo⟧
# ·

# SCENE｜Public Transit Platform
⟦BG|bg_c15s04|Public%20Transit%20Platform⟧
⟦TIME|Several%20weeks%20later⟧
旁白：Commuter vehicles run on time again; a ticket no longer feels like the last chance.
许禾：“Things will slow down. Once they do, affection should have its own shape too.”
旁白：Career arrangements continue according to your choice; roles are not assigned by romantic partner.
旁白：The vehicle door is still open; you can clarify the capacity in which the next meeting should happen.
⟦IF|want_lu⟧
埃里克：“I'd like that. We'll discuss living together item by item, without deciding for you.”
旁白：The other person has answered explicitly; you may still confirm, slow down, or change your decision.
⟦/IF|⟧
⟦IF|want_pei⟧
朱利安：“I'd like that. Work stays work; liking you comes with no review conditions.”
旁白：The other person has answered explicitly; you may still confirm, slow down, or change your decision.
⟦/IF|⟧
⟦IF|want_jiang⟧
拉斐尔：“I'd like that. Not asking you to follow my road. Both of us making time.”
旁白：The other person has answered explicitly; you may still confirm, slow down, or change your decision.
⟦/IF|⟧
⟦IF|want_slow⟧
旁白：Your wish to keep getting acquainted has been conveyed; you can confirm again or end pursuit.
⟦/IF|⟧
⟦IF|want_solo⟧
旁白：Your wish to end pursuit is accepted; no one rewrites it as playing hard to get.
⟦/IF|⟧
⟦MG|g_toward_you_with_earth_v1_c15_2|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Confirm your final wishes after the other person's response
#### A｜Explicitly confirm the relationship arrangement just proposed and accepted by the other person
⟦IF|want_lu⟧
⟦SET|relationship_lu⟧
⟦/IF|⟧
⟦IF|want_pei⟧
⟦SET|relationship_pei⟧
⟦/IF|⟧
⟦IF|want_jiang⟧
⟦SET|relationship_jiang⟧
⟦/IF|⟧
⟦IF|want_slow⟧
⟦SET|relationship_slow⟧
⟦/IF|⟧
⟦IF|want_solo⟧
⟦SET|relationship_solo⟧
⟦/IF|⟧
旁白：Only the relationship arrangement just explicitly expressed and accepted by both parties is confirmed.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5piO56Gu56Gu6K6k5Yia5omN5o-Q5Ye65LiU5a-55pa55ZCM5oSP55qE5YWz57O75a6J5o6S⟧
#### B｜Slow down and do not confirm exclusivity yet
旁白：You explicitly choose continued acquaintance; the other person also retains their own choice.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5pS-5oWi77yM5pqC5LiN56Gu6K6k5o6S5LuW5YWz57O7%2Crelationship_slow⟧
#### C｜End pursuit and choose an independent life
旁白：Pursuit ends explicitly; cooperation and the friendship you permit may continue.
⟦OPT|C|set%3Aauthored~toward-you-with-earth-v1%2Cintent~57uT5p2f6L-95rGC77yM6YCJ5oup54us56uL55Sf5rS7%2Crelationship_solo⟧
# ·

⟦IF|c15_fact⟧
⟦/IF|⟧



# CHAPTER 16｜Toward You, with Earth
⟦GOAL|Implement%20your%20career%20and%20romantic%20choices%20in%20real%20everyday%20life|Implement%20your%20career%20and%20romantic%20choices%20in%20real%20everyday%20life⟧
⟦DONE|say|Explain%201%20arrangement%20you%20wish%20to%20build%20together%2C%20or%201%20plan%20you%20want%20to%20begin%20yourself|State%20your%20judgment%20for%20this%20chapter|Narration%3A%20The%20current%20issue%20remains%20on%20the%20table%3B%20the%20other%20person%20waits%20for%20your%20judgment.⟧
⟦DONE|flag|c16_fact|Verify%20the%20facts%20of%20this%20chapter|Narration%3A%20All%20materials%20obtained%20are%20preserved%20intact%3B%20decisions%20you%20have%20not%20expressed%20remain%20yours%20to%20make.⟧

# SCENE｜Restored Duty Hall
⟦BG|bg_c16s01|Restored%20Duty%20Hall⟧
⟦TIME|Another%20month%20later⟧
旁白：Another month later, the revised review rules enter trial use; people still propose amendments.
周岚：“A good system doesn't mean no more errors. It means stopping when someone sees one.”
旁白：You join the project under your own name; research choices do not follow any male lead's reassignment.
周岚：“Handover on time today. Those who need to will wait after work.”
旁白：Your terminal holds work acknowledgments and private messages you may refuse.
旁白：Before leaving, you may propose follow-up research or confirm your leave.
# CHOICE｜Intended action in the Restored Duty Hall
#### A｜Propose an independent research topic and cooperation boundaries
旁白：The topic enters normal review; your attribution, permissions, and workload are clearly recorded.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5o-Q5Ye654us56uL6K--6aKY5LiO5ZCI5L2c6L6555WM%2Cc16s01_a⟧
#### B｜Confirm leave or new living arrangements
旁白：Leave and living arrangements take effect; a temporary rest does not close your career path.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~56Gu6K6k5LyR5YGH5oiW5paw55qE55Sf5rS75a6J5o6S⟧
# ·

# SCENE｜Underground City Evening Street
⟦BG|bg_c16s02|Underground%20City%20Evening%20Street⟧
⟦TIME|Another%20month%20later⟧
⟦IF|c16s01_a⟧
旁白：The topic enters normal review; your attribution, permissions, and workload are clearly recorded.
⟦ELSE|⟧
旁白：Leave and living arrangements take effect; a temporary rest does not close your career path.
⟦/IF|⟧
旁白：The evening street smells of hot soup again; repair vehicles still stand by the roadside.
许禾：“The world isn't perfect. Luckily, we needn't wait for perfection to begin living.”
旁白：You receive an ordinary dinner invitation, or a ticket you booked for yourself.
旁白：No crisis hurries your answer for anyone.
许禾：“Remember, say when something feels wrong. Don't swallow words to make the ending look nice.”
旁白：The road ahead may lead to a meeting or to your own new plans.
# CHOICE｜Intended action in the Underground City Evening Street
#### A｜Attend the meeting or continue getting acquainted according to your expressed wishes
旁白：The next meeting retains the status you have agreed to, without automatically adding commitments.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5oyJ5bey5piO56Gu55qE5oSP5oS_6LW057qm5oiW57un57ut5LqG6Kej%2Cc16s02_a⟧
#### B｜Keep time alone and begin your own arrangements
旁白：Solitude is treated as a complete choice; companions accept your decision not to attend.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5L-d55WZ54us5aSE77yM5byA5aeL6Ieq5bex55qE5a6J5o6S⟧
# ·

# SCENE｜Warm Lights before the Destination
⟦BG|bg_c16s03|Warm%20Lights%20before%20the%20Destination⟧
⟦TIME|Another%20month%20later⟧
⟦IF|c16s02_a⟧
旁白：The next meeting retains the status you have agreed to, without automatically adding commitments.
⟦ELSE|⟧
旁白：Solitude is treated as a complete choice; companions accept your decision not to attend.
⟦/IF|⟧
旁白：You reach a public window overlooking a surface projection.
旁白：Blue engine exhaust crosses the dark, illuminating this planet still on its voyage.
许禾：“What is there today that you want to keep?”
旁白：It might be a relationship, a job, or a little courage to stop forcing yourself.
旁白：Your contribution does not shrink because you did not choose love.
旁白：The content of the final meeting awaits your own spoken decision.
⟦SET|c16_fact⟧
⟦MG|g_toward_you_with_earth_v1_c16_1|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action at Warm Lights before the Destination
#### A｜Tell the other person what specific daily life you wish to build together
旁白：Conversation centers on workable arrangements; both parties may still disagree.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5ZCR5a-55pa56KGo6L6-6Ieq5bex5oS_5oSP57uP6JCl55qE5YW35L2T5pel5bi4%2Cc16s03_a⟧
#### B｜Express your independent plans and boundaries
旁白：Independent plans receive clear room; friendship and cooperation continue as both parties wish.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~6KGo6L6-6Ieq5bex55qE54us56uL6K6h5YiS5LiO6L6555WM⟧
# ·

# SCENE｜Earth Keeps Moving Forward
⟦BG|bg_c16s04|Earth%20Keeps%20Moving%20Forward⟧
⟦TIME|Another%20month%20later⟧
⟦IF|c16s03_a⟧
旁白：Conversation centers on workable arrangements; both parties may still disagree.
⟦ELSE|⟧
旁白：Independent plans receive clear room; friendship and cooperation continue as both parties wish.
⟦/IF|⟧
旁白：The shift bell has rung; the world has issued no ultimatum to love.
旁白：You need not make yourself anyone's reward, nor shoulder every future alone.
旁白：Someone walks with you because you both want to, not because Earth needs it.
旁白：There is still time to discuss the next journey, next dinner, and next research project.
旁白：Outside the window, Earth moves slowly along its corrected course.
旁白：And you have time to decide where you will go.
⟦MG|g_toward_you_with_earth_v1_c16_2|Optional%20on-site%20evidence%20check%3B%20does%20not%20affect%20relationship%20choices⟧
# CHOICE｜Intended action at Earth Keeps Moving Forward
#### A｜Retain the direction of life agreed today
旁白：The agreement preserves only what both parties actually accepted; future discussion and revision remain possible.
⟦OPT|A|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5L-d55WZ5LuK5aSp57qm5a6a55qE55Sf5rS75pa55ZCR%2Cc16s04_a⟧
#### B｜Leave the future open and live today well first
旁白：The story ends in a complete present, without treating an open future as failure.
⟦OPT|B|set%3Aauthored~toward-you-with-earth-v1%2Cintent~5Li65pyq5p2l55WZ55m977yM5YWI6L-H5aW95LuK5aSp⟧
# ·

⟦IF|c16_fact⟧
⟦/IF|⟧


⟦IF|relationship_lu⟧
旁白：Erik finishes work as promised, without an endlessly ringing mission terminal on him.
埃里克：“I want to share everyday life with you. Shifts, arguments, wanting time alone—all of it.”
旁白：You have each explicitly agreed to a relationship and discussed your respective jobs and homes.
埃里克：“When I'm worried about you, I'll say so first. I won't decide for you first.”
旁白：He stops at the distance you welcome, waiting for you to decide whether to approach.
⟦/IF|⟧

⟦IF|relationship_pei⟧
旁白：Julian picks through the carrots at dinner very carefully, finally admitting he dislikes them.
朱利安：“Not every preference needs theoretical support.”
旁白：You have each confirmed romantic intentions; an independent team continues to conduct work reviews.
朱利安：“No conclusions to verify tonight. Only me wanting a little more time with you.”
旁白：He puts his terminal away; at last you can finish a meal slowly.
⟦/IF|⟧

⟦IF|relationship_jiang⟧
旁白：Rafael parks in a legal space and walks over to meet you after work.
拉斐尔：“You're not my passenger today. Tell me where to go, and we'll walk together.”
旁白：You have each confirmed romantic intentions and agreed that waiting cannot always fall to 1 person.
拉斐尔：“You talk research; I talk roads. When we don't understand, we ask another question.”
旁白：He extends his hand, stops halfway, and waits to see whether you want to respond.
⟦/IF|⟧

⟦IF|relationship_slow⟧
旁白：You clearly explain wanting to keep getting acquainted slowly, without promising exclusivity or asking anyone to wait in place.
旁白：Those willing to keep in touch leave their own boundaries; those unwilling to wait are respected too.
旁白：The next meeting can simply be a meal. You need not decide your whole life before eating.
⟦/IF|⟧

⟦IF|relationship_solo⟧
旁白：You have explicitly ended romantic pursuit and decided your new living arrangements yourself.
旁白：The 3 companions accept the boundaries; friendship and cooperation no longer carry a condition of waiting for you to change your mind.
旁白：A new research topic, leave, a journey, or cooking yourself a meal first—each is a complete future.
⟦/IF|⟧

旁白：Lights shine in the distance; a new life continues from tonight.
