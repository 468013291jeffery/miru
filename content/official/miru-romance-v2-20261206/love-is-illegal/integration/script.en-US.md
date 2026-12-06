# CHAPTER 1｜A Husband You've Never Met
⟦ORIENT|bg⟧
⟦SET|native_v2⟧
⟦SET|authored~miru_romance_v33⟧
⟦CHAR|你|f||f2|Player⟧
⟦CHAR|Cassian|m|33|m2|Cassian⟧
⟦CHAR|Riven|m|29|m2|Riven⟧
⟦CHAR|Lucien|m|31|m2|Lucien⟧
⟦CHAR|Aiden|m|27|m2|Aiden⟧
⟦SET|cast_all⟧
⟦GOAL|Decide how to handle the unusual match and memory clues⟧
⟦DONE|flag|eden_01_fact|Learn the key information|Narrator: Nine carefully preserved letters lie in a row, each addressed to you.⟧
⟦DONE|say|Express one of these intentions: Ask Cassian to explain the past; Keep the records but postpone registration; Decline contact and request an independent review; or another equally viable approach.|Express your intention|Cassian: You don't owe me the memories you've lost. I just want you to decide for yourself this time.⟧

# SCENE｜EDEN Central Tower matching hall
⟦BG|bg_c01s01|EDEN%20Central%20Tower%20matching%20hall⟧
⟦TIME|09%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：A vast screen announces a successful match: 99.8 percent compatibility.
Registrar：Congratulations, Inspector Cassian. This is your first official meeting.
Cassian：First? Remove the lilies, please. She's allergic.
Registrar：Sir, that isn't in her medical record.
Cassian：Then add it. And don't rush her into signing.
⟦FREE⟧

# SCENE｜Central Tower private waiting room
⟦BG|bg_c01s02|Central%20Tower%20private%20waiting%20room⟧
⟦TIME|11%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：Cassian sets an appeal form on the table and closes the ring box.
Cassian：You can postpone registration. I've already prepared the paperwork.
旁白：A message from Riven appears on your personal terminal: Don't trust the records. They made you forget him before.
旁白：Cassian notices the screen light up, but doesn't ask to see it.
Cassian：If you'd rather handle that in private, I can step outside.
⟦FREE⟧

# SCENE｜Independent meeting room
⟦BG|bg_c01s03|Independent%20meeting%20room⟧
⟦TIME|14%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：Nine carefully preserved letters lie in a row, each addressed to you.
Cassian：If you forget me again, please let me get to know you all over again. That's how every letter begins.
旁白：The first eight are dated months apart. The ninth is dated tomorrow.
Cassian：You don't owe me the memories you've lost. I just want you to decide for yourself this time.
⟦CG|cg_c01s03⟧
⟦MG|rv3_love_letters|Nine%20Letters⟧
⟦IF|mg_rv3_love_letters_win⟧
旁白：You place the envelope dated tomorrow last. Whether to keep it is your call.
⟦ELSE⟧
旁白：You set the task aside. Nothing has been agreed or decided for you.
⟦/IF⟧
⟦SET|eden_01_fact⟧
# CHOICE｜Decide how to handle the unusual match and memory clues
#### A｜Ask Cassian to explain the past
旁白：Verifiable matching records and personal testimony become available.
⟦OPT|A|set:eden_01_a⟧
旁白：The ninth letter contains a notice of memory treatment scheduled for tomorrow.
#### B｜Keep the records but postpone registration
旁白：The appeal remains available; no marriage is established.
⟦OPT|B|set:eden_01_b⟧
旁白：The ninth letter contains a notice of memory treatment scheduled for tomorrow.
#### C｜Decline contact and request an independent review
旁白：A neutral representative is arranged; the city remains open to exploration.
⟦OPT|C|set:eden_01_c⟧
旁白：The ninth letter contains a notice of memory treatment scheduled for tomorrow.

# ·

# CHAPTER 2｜Nine Unsent Letters
⟦GOAL|Choose how to verify the letters and treatment records⟧
⟦DONE|flag|eden_02_fact|Learn the key information|Narrator: Cassian sets a key on the communal table, keeping your housing choice separate.⟧
⟦DONE|say|Express one of these intentions: Compare the letters with accessible records; Seek an independent opinion from the institute; Leave the letters unread for now; or another equally viable approach.|Express your intention|Cassian: I can help you appeal. I can't make a medical decision for you.⟧

# SCENE｜Neutral appeals office
⟦BG|bg_c02s01|Neutral%20appeals%20office⟧
⟦TIME|10%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
⟦IF|eden_01_a⟧
旁白：The previous arrangement still stands: Verifiable matching records and personal testimony become available.
⟦/IF⟧
⟦IF|eden_01_b⟧
旁白：The previous arrangement still stands: The appeal remains available; no marriage is established.
⟦/IF⟧
⟦IF|eden_01_c⟧
旁白：The previous arrangement still stands: A neutral representative is arranged; the city remains open to exploration.
⟦/IF⟧
旁白：A list of nine letter dates lies beside an official records request.
Representative：You can check your own records. You don't have to prove anything to your partner.
Cassian：I wrote down what I remember. That doesn't mean I know everything.
旁白：The ninth notice is marked not yet carried out.
⟦FREE⟧

# SCENE｜Central Tower records desk
⟦BG|bg_c02s02|Central%20Tower%20records%20desk⟧
⟦TIME|13%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：The archivist lists the treatment records available after identity verification.
Archivist：The first eight did take place, but different departments hold their details.
旁白：Every treatment date matches one of the letters.
Archivist：You can stop the inquiry whenever you wish.
⟦FREE⟧

# SCENE｜Independent residence reception
⟦BG|bg_c02s03|Independent%20residence%20reception⟧
⟦TIME|19%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：Cassian sets a key on the communal table, keeping your housing choice separate.
Cassian：Whatever happens with the registration, you can decide where you live.
旁白：The ninth notice is dated tomorrow. There is no patient confirmation field.
Cassian：I can help you appeal. I can't make a medical decision for you.
⟦SET|eden_02_fact⟧
# CHOICE｜Choose how to verify the letters and treatment records
#### A｜Compare the letters with accessible records
旁白：The registrar provides dates and lawful access routes.
⟦OPT|A|set:eden_02_a⟧
旁白：Eight completed treatment dates match the letters, while the ninth notice remains under review.
#### B｜Seek an independent opinion from the institute
旁白：A request for your medical records is opened.
⟦OPT|B|set:eden_02_b⟧
旁白：Eight completed treatment dates match the letters, while the ninth notice remains under review.
#### C｜Leave the letters unread for now
旁白：The letters are returned or stored; no treatment is assumed.
⟦OPT|C|set:eden_02_c⟧
旁白：Eight completed treatment dates match the letters, while the ninth notice remains under review.

# ·

# CHAPTER 3｜The Forbidden Flowers
⟦GOAL|Decide what to do with an old symbol of free love⟧
⟦DONE|flag|eden_03_fact|Learn the key information|Narrator: Old wedding and festival photographs line the walls; some descriptions have been revised.⟧
⟦DONE|say|Express one of these intentions: Keep the flowers and ask about their history; Leave them with the florist; Skip the exploration; or another equally viable approach.|Express your intention|Archivist: Would you like to see the history, or just keep the card?⟧

# SCENE｜Central City flower shop
⟦BG|bg_c03s01|Central%20City%20flower%20shop⟧
⟦TIME|10%3A00⟧
⟦BGM|bgm_midnight_bar_variation⟧
⟦IF|eden_02_a⟧
旁白：The previous arrangement still stands: The registrar provides dates and lawful access routes.
⟦/IF⟧
⟦IF|eden_02_b⟧
旁白：The previous arrangement still stands: A request for your medical records is opened.
⟦/IF⟧
⟦IF|eden_02_c⟧
旁白：The previous arrangement still stands: The letters are returned or stored; no treatment is assumed.
⟦/IF⟧
旁白：A bouquet of red flowers, not lilies, stands behind glass without a matching number.
Florist：People in the old days gave these to the lovers they chose for themselves.
Aiden：There's nothing magical about them. Somebody just loved them once.
旁白：The checkout terminal requests additional review of the cultural item.
⟦CG|cg_c03s01⟧
⟦FREE⟧

# SCENE｜Street corner by the flower shop
⟦BG|bg_c03s02|Street%20corner%20by%20the%20flower%20shop⟧
⟦TIME|12%3A00⟧
⟦BGM|bgm_midnight_bar_variation⟧
旁白：Aiden leaves a card with public historical information beside the bouquet.
Aiden：Don't get yourself in trouble over some flowers. If you want the story, come by the bar.
旁白：He points out that the bouquet lacks EDEN's matching certification, not that it contains anything dangerous.
Aiden：You don't have to love somebody to love a flower.
⟦FREE⟧

# SCENE｜Public cultural exhibition
⟦BG|bg_c03s03|Public%20cultural%20exhibition⟧
⟦TIME|16%3A00⟧
⟦BGM|bgm_midnight_bar_variation⟧
旁白：Old wedding and festival photographs line the walls; some descriptions have been revised.
Archivist：You can browse cultural records here. Personal records require separate authorization.
旁白：An old florist's label preserves the Midnight Bar's former address.
Archivist：Would you like to see the history, or just keep the card?
⟦SET|eden_03_fact⟧
# CHOICE｜Decide what to do with an old symbol of free love
#### A｜Keep the flowers and ask about their history
旁白：Public cultural records and provenance become available.
⟦OPT|A|set:eden_03_a⟧
旁白：An old label on the bouquet bears the address of the Midnight Bar.
#### B｜Leave them with the florist
旁白：The bouquet does not enter your residence.
⟦OPT|B|set:eden_03_b⟧
旁白：An old label on the bouquet bears the address of the Midnight Bar.
#### C｜Skip the exploration
旁白：Access to other locations and people remains open.
⟦OPT|C|set:eden_03_c⟧
旁白：An old label on the bouquet bears the address of the Midnight Bar.

# ·

# CHAPTER 4｜The Empty Seat at the Midnight Bar
⟦GOAL|Discover the clues Aiden has kept⟧
⟦DONE|flag|eden_04_fact|Learn the key information|Narrator: Aiden writes the original event information on a note.⟧
⟦DONE|say|Express one of these intentions: Examine public mementos connected to you; Stay an ordinary customer; Leave with the address; or another equally viable approach.|Express your intention|Aiden: Save the world tomorrow if you like. Take tonight off.⟧

# SCENE｜Midnight Bar
⟦BG|bg_c04s01|Midnight%20Bar⟧
⟦TIME|18%3A00⟧
⟦BGM|bgm_midnight_bar_variation⟧
⟦IF|eden_03_a⟧
旁白：The previous arrangement still stands: Public cultural records and provenance become available.
⟦/IF⟧
⟦IF|eden_03_b⟧
旁白：The previous arrangement still stands: The bouquet does not enter your residence.
⟦/IF⟧
⟦IF|eden_03_c⟧
旁白：The previous arrangement still stands: Access to other locations and people remains open.
⟦/IF⟧
旁白：The window seat has no matching label. A red flower is printed on its coaster.
Aiden：Seven years ago, someone asked me to keep that seat. Said they'd come back someday.
旁白：He places an old membership card, kept with permission, on the counter.
Aiden：You don't have to remember this place. The chair doesn't mind.
⟦FREE⟧

# SCENE｜Bar photo wall
⟦BG|bg_c04s02|Bar%20photo%20wall⟧
⟦TIME|19%3A00⟧
⟦BGM|bgm_midnight_bar_variation⟧
旁白：The wall holds group photographs from public cultural events years ago.
Aiden：I remember you asking whether a person could just be themselves in this city.
Aiden：That's what I saw. I don't know where you went afterward.
旁白：Riven's profile appears at the edge of one photograph.
⟦MG|rv3_love_mementos|Before%20the%20Labels⟧
⟦IF|mg_rv3_love_mementos_win⟧
旁白：You match the photos to public records. They say nothing about what you should feel.
⟦ELSE⟧
旁白：You set the task aside. Nothing has been agreed or decided for you.
⟦/IF⟧
⟦FREE⟧

# SCENE｜Bar window table
⟦BG|bg_c04s03|Bar%20window%20table⟧
⟦TIME|20%3A00⟧
⟦BGM|bgm_midnight_bar_variation⟧
旁白：Aiden writes the original event information on a note.
Aiden：Check it yourself, or just make this a place to get something warm to drink.
旁白：Rain begins outside. Nobody in the bar asks about your compatibility score.
Aiden：Save the world tomorrow if you like. Take tonight off.
⟦SET|eden_04_fact⟧
# CHOICE｜Discover the clues Aiden has kept
#### A｜Examine public mementos connected to you
旁白：Aiden provides verifiable provenance.
⟦OPT|A|set:eden_04_a⟧
旁白：In the background of a faded public-event photograph, you and Riven appear together.
#### B｜Stay an ordinary customer
旁白：The bar becomes a regular place to socialize.
⟦OPT|B|set:eden_04_b⟧
旁白：In the background of a faded public-event photograph, you and Riven appear together.
#### C｜Leave with the address
旁白：Future exploration remains available.
⟦OPT|C|set:eden_04_c⟧
旁白：In the background of a faded public-event photograph, you and Riven appear together.

# ·

# CHAPTER 5｜A Photograph of the Resistance
⟦GOAL|Decide whether to contact Riven and verify your past⟧
⟦DONE|flag|eden_05_fact|Learn the key information|Narrator: The archivist verifies the source and registration date of the photograph.⟧
⟦DONE|say|Express one of these intentions: Hear Riven's account and check the photo; Remain neutral and take only the evidence; Decline membership or further contact; or another equally viable approach.|Express your intention|Riven: That's the only part of your identity I can confirm. The institute knows the rest.⟧

# SCENE｜Free District community center
⟦BG|bg_c05s01|Free%20District%20community%20center⟧
⟦TIME|10%3A00⟧
⟦BGM|bgm_the_city_outside⟧
⟦IF|eden_04_a⟧
旁白：The previous arrangement still stands: Aiden provides verifiable provenance.
⟦/IF⟧
⟦IF|eden_04_b⟧
旁白：The previous arrangement still stands: The bar becomes a regular place to socialize.
⟦/IF⟧
⟦IF|eden_04_c⟧
旁白：The previous arrangement still stands: Future exploration remains available.
⟦/IF⟧
旁白：Riven unfolds a photograph of a public gathering without asking you to recognize anyone.
Riven：I remember you helping us understand what was wrong with the system.
Volunteer：Some members have a different view of your past.
Riven：You don't need to choose a side. Start with your own evidence.
⟦FREE⟧

# SCENE｜Community exhibition room
⟦BG|bg_c05s02|Community%20exhibition%20room⟧
⟦TIME|13%3A00⟧
⟦BGM|bgm_the_city_outside⟧
旁白：The wall displays residents' different proposals for reforming the relationship laws.
Riven：We don't all agree on how to do this.
旁白：He takes out a public event register he has kept.
Riven：Even if you promised me something back then, it doesn't mean you have to do it today.
⟦FREE⟧

# SCENE｜Public reading room
⟦BG|bg_c05s03|Public%20reading%20room⟧
⟦TIME|17%3A00⟧
⟦BGM|bgm_the_city_outside⟧
旁白：The archivist verifies the source and registration date of the photograph.
Archivist：The photo matches the event list, but it doesn't prove a romantic relationship.
旁白：Your name is followed by White Tower technical liaison.
Riven：That's the only part of your identity I can confirm. The institute knows the rest.
⟦SET|eden_05_fact⟧
# CHOICE｜Decide whether to contact Riven and verify your past
#### A｜Hear Riven's account and check the photo
旁白：Public clues about the gathering and its participants become available.
⟦OPT|A|set:eden_05_a⟧
旁白：The list beside the photo identifies you as the White Tower technical liaison.
#### B｜Remain neutral and take only the evidence
旁白：The organization receives no commitment from you.
⟦OPT|B|set:eden_05_b⟧
旁白：The list beside the photo identifies you as the White Tower technical liaison.
#### C｜Decline membership or further contact
旁白：Independent inquiry remains available.
⟦OPT|C|set:eden_05_c⟧
旁白：The list beside the photo identifies you as the White Tower technical liaison.

# ·

# CHAPTER 6｜The Scientist's Apology
⟦GOAL|Decide how to handle Lucien's responsibility and medical information⟧
⟦DONE|flag|eden_06_fact|Learn the key information|Narrator: The representative displays the consent records verified under authorization.⟧
⟦DONE|say|Express one of these intentions: Request independent medical review; Hear Lucien's explanation; End private contact; or another equally viable approach.|Express your intention|Narrator: The document is listed as disputed evidence, and the next unauthorized treatment is suspended.⟧

# SCENE｜White Tower Institute reception
⟦BG|bg_c06s01|White%20Tower%20Institute%20reception⟧
⟦TIME|09%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
⟦IF|eden_05_a⟧
旁白：The previous arrangement still stands: Public clues about the gathering and its participants become available.
⟦/IF⟧
⟦IF|eden_05_b⟧
旁白：The previous arrangement still stands: The organization receives no commitment from you.
⟦/IF⟧
⟦IF|eden_05_c⟧
旁白：The previous arrangement still stands: Independent inquiry remains available.
⟦/IF⟧
旁白：Lucien holds a patient records authorization form, his fingers pausing at the signature line.
Lucien：You don't have to consent to treatment to access your own records.
Medical representative：Research and clinical data must be reviewed under separate permissions.
旁白：Lucien's name appears in two historical treatment records.
⟦FREE⟧

# SCENE｜White Tower Institute meeting room
⟦BG|bg_c06s02|White%20Tower%20Institute%20meeting%20room⟧
⟦TIME|13%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：Lucien puts a technical explanation on the table, avoiding jargon.
Lucien：It can alter parts of emotional memory. It can't precisely rewrite an entire life.
Lucien：I was part of the research. I can't blame the algorithm for my responsibility.
旁白：He separates the records of his own involvement from decisions made by others.
⟦FREE⟧

# SCENE｜Medical representative's office
⟦BG|bg_c06s03|Medical%20representative%27s%20office⟧
⟦TIME|17%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：The representative displays the consent records verified under authorization.
Medical representative：This document says the patient objected, but the treatment was approved anyway.
Lucien：I should have done more.
旁白：The document is listed as disputed evidence, and the next unauthorized treatment is suspended.
⟦SET|eden_06_fact⟧
# CHOICE｜Decide how to handle Lucien's responsibility and medical information
#### A｜Request independent medical review
旁白：A qualified neutral representative verifies the records.
⟦OPT|A|set:eden_06_a⟧
旁白：One treatment record says the patient previously objected.
#### B｜Hear Lucien's explanation
旁白：He may describe his own involvement; forgiveness is not presumed.
⟦OPT|B|set:eden_06_b⟧
旁白：One treatment record says the patient previously objected.
#### C｜End private contact
旁白：Your right to obtain your own records remains intact.
⟦OPT|C|set:eden_06_c⟧
旁白：One treatment record says the patient previously objected.

# ·

# CHAPTER 7｜You Were Once Their Enemy
⟦GOAL|Assess evidence of your role in EDEN's design⟧
⟦DONE|flag|eden_07_fact|Learn the key information|Narrator: An original design draft is displayed beneath a transparent cover.⟧
⟦DONE|say|Express one of these intentions: Verify your research and policy history; Question each side without taking a position; Pause the investigation; or another equally viable approach.|Express your intention|Archivist: We can trace the edits. We can't reconstruct your entire state of mind from a signature.⟧

# SCENE｜White Tower history exhibition
⟦BG|bg_c07s01|White%20Tower%20history%20exhibition⟧
⟦TIME|10%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
⟦IF|eden_06_a⟧
旁白：The previous arrangement still stands: A qualified neutral representative verifies the records.
⟦/IF⟧
⟦IF|eden_06_b⟧
旁白：The previous arrangement still stands: He may describe his own involvement; forgiveness is not presumed.
⟦/IF⟧
⟦IF|eden_06_c⟧
旁白：The previous arrangement still stands: Your right to obtain your own records remains intact.
⟦/IF⟧
旁白：The exhibition describes EDEN's original project. Some names in the team photograph are concealed.
Lucien：The original aim was to reduce conflict in relationships, not prohibit choice.
Archivist：These employment records establish that you worked on the project.
旁白：Your signature appears in the corner of an early design draft.
⟦FREE⟧

# SCENE｜Free District community center
⟦BG|bg_c07s02|Free%20District%20community%20center⟧
⟦TIME|14%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：The volunteer lays out early public criticism of EDEN.
Volunteer：Some people think every developer should be held responsible.
Riven：Responsibility depends on what somebody actually did, not just their former job title.
旁白：A statement records your past objection, though its full provenance needs verifying.
⟦FREE⟧

# SCENE｜Public archive
⟦BG|bg_c07s03|Public%20archive⟧
⟦TIME|18%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：An original design draft is displayed beneath a transparent cover.
Archivist：It says memory treatment must never take place without voluntary consent.
旁白：That principle disappears in the official policy version.
Archivist：We can trace the edits. We can't reconstruct your entire state of mind from a signature.
⟦CG|cg_c07s03⟧
⟦SET|eden_07_fact⟧
# CHOICE｜Assess evidence of your role in EDEN's design
#### A｜Verify your research and policy history
旁白：Reviewable design records become available.
⟦OPT|A|set:eden_07_a⟧
旁白：An early design draft bears your handwriting beside a rule against forced treatment.
#### B｜Question each side without taking a position
旁白：Accounts remain separate.
⟦OPT|B|set:eden_07_b⟧
旁白：An early design draft bears your handwriting beside a rule against forced treatment.
#### C｜Pause the investigation
旁白：Daily life and other events remain open.
⟦OPT|C|set:eden_07_c⟧
旁白：An early design draft bears your handwriting beside a rule against forced treatment.

# ·

# CHAPTER 8｜The Inspector's Disciplinary Record
⟦GOAL|Decide how to interpret Cassian's past choices⟧
⟦DONE|flag|eden_08_fact|Learn the key information|Narrator: Cassian hangs his uniform jacket on a chair. Plain tea sits on the table.⟧
⟦DONE|say|Express one of these intentions: Request review of his official record; Let him describe his own experiences; Keep your distance from personal history; or another equally viable approach.|Express your intention|Narrator: He leaves the next meeting time blank.⟧

# SCENE｜Emotional Oversight Bureau meeting room
⟦BG|bg_c08s01|Emotional%20Oversight%20Bureau%20meeting%20room⟧
⟦TIME|09%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
⟦IF|eden_07_a⟧
旁白：The previous arrangement still stands: Reviewable design records become available.
⟦/IF⟧
⟦IF|eden_07_b⟧
旁白：The previous arrangement still stands: Accounts remain separate.
⟦/IF⟧
⟦IF|eden_07_c⟧
旁白：The previous arrangement still stands: Daily life and other events remain open.
⟦/IF⟧
旁白：A suspension order appears in the authorized case files.
Inspector：He refused a treatment transfer his superiors had deemed lawful.
Cassian：The patient hadn't agreed. I couldn't guarantee that I could stop it.
旁白：The suspension date overlaps with one of the letters.
⟦FREE⟧

# SCENE｜Bureau appeals area
⟦BG|bg_c08s02|Bureau%20appeals%20area⟧
⟦TIME|13%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：The representative separates the disciplinary record from the later appeal result.
Cassian：I've also carried out lawful orders that hurt people. I can't just show you the one time I resisted.
Representative：You may review records directly relevant to your own case.
旁白：A redacted case number links to the eighth treatment.
⟦FREE⟧

# SCENE｜Residential communal courtyard
⟦BG|bg_c08s03|Residential%20communal%20courtyard⟧
⟦TIME|19%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：Cassian hangs his uniform jacket on a chair. Plain tea sits on the table.
Cassian：I used to put order ahead of people's feelings.
Cassian：I won't ask you to believe I've completely changed. You can see for yourself, in time.
旁白：He leaves the next meeting time blank.
⟦SET|eden_08_fact⟧
# CHOICE｜Decide how to interpret Cassian's past choices
#### A｜Request review of his official record
旁白：Lawfully accessible suspension and appeal records become available.
⟦OPT|A|set:eden_08_a⟧
旁白：He was suspended for trying to stop an unauthorized treatment.
#### B｜Let him describe his own experiences
旁白：Testimony and verified facts are recorded separately.
⟦OPT|B|set:eden_08_b⟧
旁白：He was suspended for trying to stop an unauthorized treatment.
#### C｜Keep your distance from personal history
旁白：Cassian respects the decision and does not obstruct the inquiry.
⟦OPT|C|set:eden_08_c⟧
旁白：He was suspended for trying to stop an unauthorized treatment.

# ·

# CHAPTER 9｜A Date Without an Algorithm
⟦GOAL|Choose free social contact or time alone⟧
⟦DONE|flag|eden_09_fact|Learn the key information|Narrator: The archivist shows copies of old marriage applications submitted voluntarily.⟧
⟦DONE|say|Express one of these intentions: Invite a willing person of your choice on a date; Attend a cultural event with friends; Explore or rest alone; or another equally viable approach.|Express your intention|Archivist: If you'd like to explore further, you're welcome back tomorrow.⟧

# SCENE｜Midnight Bar terrace
⟦BG|bg_c09s01|Midnight%20Bar%20terrace⟧
⟦TIME|17%3A00⟧
⟦BGM|bgm_midnight_bar_variation⟧
⟦IF|eden_08_a⟧
旁白：The previous arrangement still stands: Lawfully accessible suspension and appeal records become available.
⟦/IF⟧
⟦IF|eden_08_b⟧
旁白：The previous arrangement still stands: Testimony and verified facts are recorded separately.
⟦/IF⟧
⟦IF|eden_08_c⟧
旁白：The previous arrangement still stands: Cassian respects the decision and does not obstruct the inquiry.
⟦/IF⟧
旁白：A musician plays an old-era song. No compatibility check is required to enter.
Aiden：You can choose not to date anybody today. That's freedom, too.
Musician：There'll be dancing later. Join in if you want.
旁白：An old festival poster hangs on the wall.
⟦MG|rv3_love_melody|The%20Old-Era%20Song⟧
⟦IF|mg_rv3_love_melody_win⟧
旁白：Oliver plays the phrase back to you. You decide whether to stay for the song.
⟦ELSE⟧
旁白：You set the task aside. Nothing has been agreed or decided for you.
⟦/IF⟧
⟦FREE⟧

# SCENE｜Outskirts public garden
⟦BG|bg_c09s02|Outskirts%20public%20garden⟧
⟦TIME|18%3A30⟧
⟦BGM|bgm_midnight_bar_variation⟧
旁白：Riven pockets an organization meeting notice as people stroll through the garden.
Riven：Sometimes freedom doesn't need a speech. Just the right to choose who you walk with.
Aiden：Or walk alone. Both are good.
旁白：A path beside the bench leads toward the public exhibition.
⟦FREE⟧

# SCENE｜Free Culture exhibition
⟦BG|bg_c09s03|Free%20Culture%20exhibition⟧
⟦TIME|20%3A00⟧
⟦BGM|bgm_midnight_bar_variation⟧
旁白：The archivist shows copies of old marriage applications submitted voluntarily.
Archivist：They weren't necessarily all happy. But the system didn't choose for them.
旁白：One page describes an appeals process from the old era.
Archivist：If you'd like to explore further, you're welcome back tomorrow.
⟦SET|eden_09_fact⟧
# CHOICE｜Choose free social contact or time alone
#### A｜Invite a willing person of your choice on a date
旁白：A private activity becomes available without automatically confirming a marriage.
⟦OPT|A|set:eden_09_a⟧
旁白：An old event register records applications for voluntary marriage.
#### B｜Attend a cultural event with friends
旁白：Ordinary socializing takes place without assumed romance.
⟦OPT|B|set:eden_09_b⟧
旁白：An old event register records applications for voluntary marriage.
#### C｜Explore or rest alone
旁白：Other city life events continue.
⟦OPT|C|set:eden_09_c⟧
旁白：An old event register records applications for voluntary marriage.

# ·

# CHAPTER 10｜Another Version of the Past
⟦GOAL|Choose how to verify contradictory accounts⟧
⟦DONE|flag|eden_10_fact|Learn the key information|Narrator: A statement released with your authorization appears on the terminal.⟧
⟦DONE|say|Express one of these intentions: Prioritize original records; Question each party separately; Reserve judgment; or another equally viable approach.|Express your intention|Archivist: You can keep this evidence. It doesn't require you to make the same decision today.⟧

# SCENE｜Public archive
⟦BG|bg_c10s01|Public%20archive⟧
⟦TIME|10%3A00⟧
⟦BGM|bgm_pending_memory⟧
⟦IF|eden_09_a⟧
旁白：The previous arrangement still stands: A private activity becomes available without automatically confirming a marriage.
⟦/IF⟧
⟦IF|eden_09_b⟧
旁白：The previous arrangement still stands: Ordinary socializing takes place without assumed romance.
⟦/IF⟧
⟦IF|eden_09_c⟧
旁白：The previous arrangement still stands: Other city life events continue.
⟦/IF⟧
旁白：Two records of the same event lie on the desk, with contradictory conclusions.
Archivist：The official summary and original recording have different dates.
Lucien：I can only confirm the part I witnessed.
旁白：The recording index includes a patient statement not yet cleared for release.
⟦MG|rv3_love_archive|Two%20Histories⟧
⟦IF|mg_rv3_love_archive_win⟧
旁白：You mark the contradictions without deciding which account to trust.
⟦ELSE⟧
旁白：You set the task aside. Nothing has been agreed or decided for you.
⟦/IF⟧
⟦FREE⟧

# SCENE｜Neutral conference room
⟦BG|bg_c10s02|Neutral%20conference%20room⟧
⟦TIME|14%3A00⟧
⟦BGM|bgm_pending_memory⟧
旁白：The two men sit across the table. The representative defines the limits of their testimony.
Cassian：I remember somebody trying to send her to the institute that day.
Riven：I remember her asking for the material to go to public review.
Representative：Both accounts may be true. Both may be incomplete.
⟦FREE⟧

# SCENE｜Archive reading area
⟦BG|bg_c10s03|Archive%20reading%20area⟧
⟦TIME|17%3A00⟧
⟦BGM|bgm_pending_memory⟧
旁白：A statement released with your authorization appears on the terminal.
Statement：Nobody should invoke love, order or happiness to take another person's choices away.
旁白：The recording predates the eighth treatment.
Archivist：You can keep this evidence. It doesn't require you to make the same decision today.
⟦SET|eden_10_fact⟧
# CHOICE｜Choose how to verify contradictory accounts
#### A｜Prioritize original records
旁白：An independent timeline and source list are established.
⟦OPT|A|set:eden_10_a⟧
旁白：An original recording shows you objecting to forced interference before treatment.
#### B｜Question each party separately
旁白：Different versions remain separate without fabricated memories.
⟦OPT|B|set:eden_10_b⟧
旁白：An original recording shows you objecting to forced interference before treatment.
#### C｜Reserve judgment
旁白：No private relationship changes automatically.
⟦OPT|C|set:eden_10_c⟧
旁白：An original recording shows you objecting to forced interference before treatment.

# ·

# CHAPTER 11｜EDEN's Creator
⟦GOAL|Decide how to address your role in the early project⟧
⟦DONE|flag|eden_11_fact|Learn the key information|Narrator: Authorized policy records unfold page by page on the terminal.⟧
⟦DONE|say|Express one of these intentions: Request disclosure of the original policy revisions; Clarify responsibility with an independent adviser first; Leave the research and return to everyday life; or another equally viable approach.|Express your intention|Narrator: The department named on the ninth notice matches the policy revision list.⟧

# SCENE｜White Tower original data reception
⟦BG|bg_c11s01|White%20Tower%20original%20data%20reception⟧
⟦TIME|10%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
⟦IF|eden_10_a⟧
旁白：The previous arrangement still stands: An independent timeline and source list are established.
⟦/IF⟧
⟦IF|eden_10_b⟧
旁白：The previous arrangement still stands: Different versions remain separate without fabricated memories.
⟦/IF⟧
⟦IF|eden_10_c⟧
旁白：The previous arrangement still stands: No private relationship changes automatically.
⟦/IF⟧
旁白：The archivist shows the earliest EDEN team and version records.
Lucien：You were one of the early designers, not the sole creator of the entire system.
Archivist：The original version preserved voluntary appeals and individual choice.
旁白：Later policy revisions put stability metrics ahead of individual wishes.
⟦FREE⟧

# SCENE｜Independent review office
⟦BG|bg_c11s02|Independent%20review%20office⟧
⟦TIME|14%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：The representative lists technical design and policy responsibilities separately.
Representative：A former job title doesn't make you responsible for every later policy.
Lucien：I chose to stay. That responsibility is mine. You can't carry it for me.
旁白：A revision list points to the central policy committee.
⟦FREE⟧

# SCENE｜Central Tower public records hall
⟦BG|bg_c11s03|Central%20Tower%20public%20records%20hall⟧
⟦TIME|18%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：Authorized policy records unfold page by page on the terminal.
Archivist：The current treatment approval procedure is under formal review.
Cassian：I can testify. I won't decide whether your personal records go public.
旁白：The department named on the ninth notice matches the policy revision list.
⟦SET|eden_11_fact⟧
# CHOICE｜Decide how to address your role in the early project
#### A｜Request disclosure of the original policy revisions
旁白：Reviewers collect lawfully releasable versions.
⟦OPT|A|set:eden_11_a⟧
旁白：The policy revision list identifies the department that approved the ninth treatment.
#### B｜Clarify responsibility with an independent adviser first
旁白：Evidence is preserved without public disclosure.
⟦OPT|B|set:eden_11_b⟧
旁白：The policy revision list identifies the department that approved the ninth treatment.
#### C｜Leave the research and return to everyday life
旁白：The public inquiry may continue independently.
⟦OPT|C|set:eden_11_c⟧
旁白：The policy revision list identifies the department that approved the ninth treatment.

# ·

# CHAPTER 12｜The Ninth Goodbye
⟦GOAL|Decide what to do about the scheduled ninth intervention⟧
⟦DONE|flag|eden_12_fact|Learn the key information|Narrator: Cassian lays the ninth letter beside the previous eight.⟧
⟦DONE|say|Express one of these intentions: Formally request cancellation of unauthorized treatment; Request delay and independent review; Leave the setting and refuse treatment; or another equally viable approach.|Express your intention|Cassian: But you don't have to recover a single memory for my sake.⟧

# SCENE｜Medical appeals center
⟦BG|bg_c12s01|Medical%20appeals%20center⟧
⟦TIME|09%3A00⟧
⟦BGM|bgm_pending_memory⟧
⟦IF|eden_11_a⟧
旁白：The previous arrangement still stands: Reviewers collect lawfully releasable versions.
⟦/IF⟧
⟦IF|eden_11_b⟧
旁白：The previous arrangement still stands: Evidence is preserved without public disclosure.
⟦/IF⟧
⟦IF|eden_11_c⟧
旁白：The previous arrangement still stands: The public inquiry may continue independently.
⟦/IF⟧
旁白：The ninth notice is marked pending. The patient consent field remains blank.
Medical representative：There is no adequate evidence of consent. We will not carry it out.
Cassian：I couldn't stop them last time. This time, I'll support the decision you make.
旁白：The representative records the appeal separately from the treatment procedure.
⟦MG|rv3_love_appeal|No%20Signature⟧
⟦IF|mg_rv3_love_appeal_win⟧
旁白：The review packet is ready. Your signature is still yours to give or withhold.
⟦ELSE⟧
旁白：You set the task aside. Nothing has been agreed or decided for you.
⟦/IF⟧
⟦FREE⟧

# SCENE｜Central Tower neutral hearing room
⟦BG|bg_c12s02|Central%20Tower%20neutral%20hearing%20room⟧
⟦TIME|13%3A00⟧
⟦BGM|bgm_pending_memory⟧
旁白：Lucien submits research material and the eighth intervention's records.
Lucien：Without credible medical necessity, this cannot be dressed up as treatment.
Representative：You can refuse, appeal or seek another professional opinion.
旁白：The ninth notice is formally marked suspended pending review.
⟦FREE⟧

# SCENE｜Residential communal meeting room
⟦BG|bg_c12s03|Residential%20communal%20meeting%20room⟧
⟦TIME|19%3A00⟧
⟦BGM|bgm_pending_memory⟧
旁白：Cassian lays the ninth letter beside the previous eight.
Cassian：I wrote this because I knew tomorrow somebody might ask you to forget again.
旁白：Attached is a policy request concerning old system design permissions.
Cassian：But you don't have to recover a single memory for my sake.
⟦CG|cg_c12s03⟧
⟦SET|eden_12_fact⟧
# CHOICE｜Decide what to do about the scheduled ninth intervention
#### A｜Formally request cancellation of unauthorized treatment
旁白：Neutral medical and legal representatives handle the cancellation.
⟦OPT|A|set:eden_12_a⟧
旁白：The approving department's records show an effort to acquire your old design permissions.
#### B｜Request delay and independent review
旁白：Treatment does not proceed pending valid consent or a formal result.
⟦OPT|B|set:eden_12_b⟧
旁白：The approving department's records show an effort to acquire your old design permissions.
#### C｜Leave the setting and refuse treatment
旁白：Your autonomy and appeal options remain available.
⟦OPT|C|set:eden_12_c⟧
旁白：The approving department's records show an effort to acquire your old design permissions.

# ·

# CHAPTER 13｜The Resistance Lies, Too
⟦GOAL|Decide whether to enter the dispute over Free Hearts' access rights⟧
⟦DONE|flag|eden_13_fact|Learn the key information|Narrator: The matching notices on the station screen switch to a service disruption warning.⟧
⟦DONE|say|Express one of these intentions: Request open discussion and independent oversight; Share only non-sensitive public evidence; Decline involvement in the organization's action; or another equally viable approach.|Express your intention|Narrator: For the first time, the city faces a gap in the system's authority.⟧

# SCENE｜Free Hearts public meeting room
⟦BG|bg_c13s01|Free%20Hearts%20public%20meeting%20room⟧
⟦TIME|10%3A00⟧
⟦BGM|bgm_the_city_outside⟧
⟦IF|eden_12_a⟧
旁白：The previous arrangement still stands: Neutral medical and legal representatives handle the cancellation.
⟦/IF⟧
⟦IF|eden_12_b⟧
旁白：The previous arrangement still stands: Treatment does not proceed pending valid consent or a formal result.
⟦/IF⟧
⟦IF|eden_12_c⟧
旁白：The previous arrangement still stands: Your autonomy and appeal options remain available.
⟦/IF⟧
旁白：A proposal to obtain the original EDEN design permissions appears on the meeting table.
Hardliner：She has a chance to change the entire system. Why not use it?
Riven：Because using one person's power to replace everybody's choices is exactly what we oppose.
旁白：Positions are recorded. No permissions have been transferred.
⟦FREE⟧

# SCENE｜Outskirts café
⟦BG|bg_c13s02|Outskirts%20caf%C3%A9⟧
⟦TIME|14%3A00⟧
⟦BGM|bgm_the_city_outside⟧
旁白：Riven lays the public version of the proposal on the table.
Riven：Some people want control in the name of freedom. I won't ask you to trust them.
Riven：Even if you never join us, your freedom still matters.
旁白：He keeps the confidential membership list within the organization.
⟦FREE⟧

# SCENE｜Public transit station
⟦BG|bg_c13s03|Public%20transit%20station⟧
⟦TIME|18%3A00⟧
⟦BGM|bgm_the_city_outside⟧
旁白：The matching notices on the station screen switch to a service disruption warning.
Citizen：I got two completely contradictory matches today.
Aiden：Don't rush to trust either one. They say they're opening manual appeals.
旁白：For the first time, the city faces a gap in the system's authority.
⟦SET|eden_13_fact⟧
# CHOICE｜Decide whether to enter the dispute over Free Hearts' access rights
#### A｜Request open discussion and independent oversight
旁白：Members may participate in a voluntary review.
⟦OPT|A|set:eden_13_a⟧
旁白：The Central Tower announces a citywide disruption to matching services.
#### B｜Share only non-sensitive public evidence
旁白：The organization receives no private data or permissions.
⟦OPT|B|set:eden_13_b⟧
旁白：The Central Tower announces a citywide disruption to matching services.
#### C｜Decline involvement in the organization's action
旁白：Independent life and inquiry remain available.
⟦OPT|C|set:eden_13_c⟧
旁白：The Central Tower announces a citywide disruption to matching services.

# ·

# CHAPTER 14｜When the Entire Matching System Fails
⟦GOAL|Decide how to respond to the temporary disruption⟧
⟦DONE|flag|eden_14_fact|Learn the key information|Narrator: The institute submits a risk assessment and the historical records.⟧
⟦DONE|say|Express one of these intentions: Participate in public reform and oversight; Help the community maintain daily life; Focus on private life or leave the dispute; or another equally viable approach.|Express your intention|Narrator: Temporary voluntary registration begins; permanent reforms still need review.⟧

# SCENE｜Central Tower public plaza
⟦BG|bg_c14s01|Central%20Tower%20public%20plaza⟧
⟦TIME|10%3A00⟧
⟦BGM|bgm_the_city_outside⟧
⟦IF|eden_13_a⟧
旁白：The previous arrangement still stands: Members may participate in a voluntary review.
⟦/IF⟧
⟦IF|eden_13_b⟧
旁白：The previous arrangement still stands: The organization receives no private data or permissions.
⟦/IF⟧
⟦IF|eden_13_c⟧
旁白：The previous arrangement still stands: Independent life and inquiry remain available.
⟦/IF⟧
旁白：Compatibility scores are suspended. Long lines form at the manual appeals counters.
Government representative：New matches will not be enforced during the disruption.
Cassian：Protect citizens' autonomy first. Deal with the system afterward.
旁白：Some people cheer. Others fear losing the order they know.
⟦FREE⟧

# SCENE｜Community aid station
⟦BG|bg_c14s02|Community%20aid%20station⟧
⟦TIME|14%3A00⟧
⟦BGM|bgm_the_city_outside⟧
旁白：The station provides food, advice and temporary housing information.
Aiden：Freedom isn't just who you can choose. It's also someone helping you through the mess.
Riven：I want a public reform process, not a new group deciding everything for everyone.
旁白：Residents submit their individual needs without having to declare a political allegiance.
⟦MG|rv3_love_relief|The%20City%20Stays%20Open⟧
⟦IF|mg_rv3_love_relief_win⟧
旁白：The station has enough for this shift. Helping does not bind you to either side.
⟦ELSE⟧
旁白：You set the task aside. Nothing has been agreed or decided for you.
⟦/IF⟧
⟦FREE⟧

# SCENE｜Public hearing hall
⟦BG|bg_c14s03|Public%20hearing%20hall⟧
⟦TIME|18%3A00⟧
⟦BGM|bgm_the_city_outside⟧
旁白：The institute submits a risk assessment and the historical records.
Lucien：The system can make recommendations. It shouldn't treat them as orders.
Representative：Accepting, appealing or refusing should be up to adult citizens.
旁白：Temporary voluntary registration begins; permanent reforms still need review.
⟦SET|eden_14_fact⟧
# CHOICE｜Decide how to respond to the temporary disruption
#### A｜Participate in public reform and oversight
旁白：Voluntary appeals and reform events become available.
⟦OPT|A|set:eden_14_a⟧
旁白：Citizens are told they may decide whether to request a new matching record.
#### B｜Help the community maintain daily life
旁白：Mutual aid and everyday events become available.
⟦OPT|B|set:eden_14_b⟧
旁白：Citizens are told they may decide whether to request a new matching record.
#### C｜Focus on private life or leave the dispute
旁白：Political participation is not required.
⟦OPT|C|set:eden_14_c⟧
旁白：Citizens are told they may decide whether to request a new matching record.

# ·

# CHAPTER 15｜This Time, Remember Yourself
⟦GOAL|Choose the direction of your life and future exploration⟧
⟦DONE|flag|eden_15_fact|Learn the key information|Narrator: Cassian places a blank envelope on a bench without writing a name on it.⟧
⟦DONE|say|Express one of these intentions: Remain in the city for work or reform; Focus on private life or leave the city; Keep exploring without a final decision; or another equally viable approach.|Express your intention|Narrator: The city still shines in the distance. Every choice you actually made remains part of your history.⟧

# SCENE｜Central Tower public plaza
⟦BG|bg_c15s01|Central%20Tower%20public%20plaza⟧
⟦TIME|10%3A00⟧
⟦BGM|bgm_blank_envelope⟧
⟦IF|eden_14_a⟧
旁白：The previous arrangement still stands: Voluntary appeals and reform events become available.
⟦/IF⟧
⟦IF|eden_14_b⟧
旁白：The previous arrangement still stands: Mutual aid and everyday events become available.
⟦/IF⟧
⟦IF|eden_14_c⟧
旁白：The previous arrangement still stands: Political participation is not required.
⟦/IF⟧
旁白：The new noticeboard lists voluntary services without assigning a future to anyone.
Representative：The earlier evidence and appeal results still stand.
旁白：Citizens choose their own paths. Reform continues.
Representative：You're free to just live your life, too.
⟦FREE⟧

# SCENE｜Midnight Bar
⟦BG|bg_c15s02|Midnight%20Bar⟧
⟦TIME|17%3A00⟧
⟦BGM|bgm_blank_envelope⟧
旁白：Aiden wipes down the bar. Riven leaves a public discussion notice, and Lucien brings a research summary.
Aiden：We don't have to talk about any of that today.
Riven：If you want to get involved, I'll tell you where things stand.
Lucien：If you're done investigating the past, I'll respect that.
旁白：The bar remains open for ordinary conversation.
⟦FREE⟧

# SCENE｜Residential communal garden
⟦BG|bg_c15s03|Residential%20communal%20garden⟧
⟦TIME|21%3A00⟧
⟦BGM|bgm_blank_envelope⟧
旁白：Cassian places a blank envelope on a bench without writing a name on it.
Cassian：I used to write letters because I hoped you'd remember me.
Cassian：This time, it can stay blank. Write whatever you want. Or nothing at all.
旁白：The city still shines in the distance. Every choice you actually made remains part of your history.
⟦CG|cg_c15s03⟧
⟦SET|eden_15_fact⟧
# CHOICE｜Choose the direction of your life and future exploration
#### A｜Remain in the city for work or reform
旁白：Career, community and public events become available.
⟦OPT|A|set:eden_15_a⟧
旁白：The tenth envelope is blank. This time, nobody writes your future for you.
#### B｜Focus on private life or leave the city
旁白：Free socializing, travel and everyday companionship become available.
⟦OPT|B|set:eden_15_b⟧
旁白：The tenth envelope is blank. This time, nobody writes your future for you.
#### C｜Keep exploring without a final decision
旁白：Evidence, relationships and unresolved events are preserved.
⟦OPT|C|set:eden_15_c⟧
旁白：The tenth envelope is blank. This time, nobody writes your future for you.

# ·
