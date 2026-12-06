# CHAPTER 1｜The Ex Who Wants Out
⟦ORIENT|bg⟧
⟦SET|native_v2⟧
⟦SET|authored~miru_romance_v33⟧
⟦CHAR|你|f||f2|Player⟧
⟦CHAR|Alexander|m|32|m2|Alexander⟧
⟦CHAR|Leo|m|26|m2|Leo⟧
⟦CHAR|Damien|m|30|m2|Damien⟧
⟦CHAR|Ethan|m|28|m2|Ethan⟧
⟦CHAR|Oliver|m|27|m2|Oliver⟧
⟦SET|cast_all⟧
⟦GOAL|Decide how to handle your ex and the show's first invitation⟧
⟦DONE|flag|dating_01_fact|Learn the key information|Narrator: The host opens the pre-recorded special ballot: if you could take one contestant away from the cameras, who would it be?⟧
⟦DONE|say|Express one of these intentions: Ask the producers to explain the casting; Accept an invitation from a contestant of your choice; Decline or postpone the public arrangement; or another equally viable approach.|Express your intention|Narrator: A crew member hands you an envelope. Don't forget: this show has a script.⟧

# SCENE｜Island villa living room
⟦BG|bg_c01s01|Island%20villa%20living%20room⟧
⟦TIME|15%3A00⟧
⟦BGM|EW_BGM_TIDE⟧
旁白：The introductions are being filmed live. Damien looks up, and his smile vanishes.
Damien：Cut the cameras. If I'd known she was coming, I'd never have signed.
Ethan：Well, that wasn't in my opening script.
Alexander：Maybe ask her whether she wants to be on the same show as you.
旁白：The host signals the camera crew to stop pursuing the moment.
⟦FREE⟧

# SCENE｜Villa terrace
⟦BG|bg_c01s02|Villa%20terrace⟧
⟦TIME|17%3A00⟧
⟦BGM|EW_BGM_TIDE⟧
旁白：Leo sets an iced drink on the table. Oliver pulls a spare chair into the shade.
Leo：Want to go out tomorrow with a guy who hasn't let you down yet?
Oliver：She doesn't owe anybody an answer.
Alexander：Let her unpack first. The competition can wait.
⟦FREE⟧

# SCENE｜Live studio
⟦BG|bg_c01s03|Live%20studio⟧
⟦TIME|23%3A00⟧
⟦BGM|EW_BGM_TIDE⟧
旁白：The host opens the pre-recorded special ballot: if you could take one contestant away from the cameras, who would it be?
Morgan：Five cards. Every single one has the same name.
旁白：Ethan's practiced smile fades. Damien's withdrawal form still lies unsigned.
旁白：A crew member hands you an envelope. Don't forget: this show has a script.
⟦MG|rv3_everyone_ew_g01|The%20Five%20Envelopes⟧
⟦IF|mg_rv3_everyone_ew_g01_win⟧
旁白：You put the ballots and the warning in order. Neither proves anyone’s feelings.
⟦ELSE⟧
旁白：You set the task aside. Nothing has been agreed or decided for you.
⟦/IF⟧
⟦SET|dating_01_fact⟧
# CHOICE｜Decide how to handle your ex and the show's first invitation
#### A｜Ask the producers to explain the casting
旁白：The producer must explain casting and withdrawal terms.
⟦OPT|A|set:dating_01_a⟧
旁白：The back of the anonymous envelope bears an internal production seal.
#### B｜Accept an invitation from a contestant of your choice
旁白：Only the invitation you actually accept is recorded.
⟦OPT|B|set:dating_01_b⟧
旁白：The back of the anonymous envelope bears an internal production seal.
#### C｜Decline or postpone the public arrangement
旁白：Your privacy and right to leave are preserved.
⟦OPT|C|set:dating_01_c⟧
旁白：The back of the anonymous envelope bears an internal production seal.

# ·

# CHAPTER 2｜Three Breakfasts
⟦GOAL|Decide what kind of attention and company you want⟧
⟦DONE|flag|dating_02_fact|Learn the key information|Narrator: Chloe picks up the card and takes it to the host.⟧
⟦DONE|say|Express one of these intentions: Accept a breakfast invitation of your choice; Invite the other women to breakfast; Spend time alone; or another equally viable approach.|Express your intention|Narrator: The card says to encourage rivalry at breakfast, without specifying who should carry it out.⟧

# SCENE｜Villa kitchen
⟦BG|bg_c02s01|Villa%20kitchen⟧
⟦TIME|09%3A00⟧
⟦BGM|EW_BGM_TIDE⟧
⟦IF|dating_01_a⟧
旁白：The previous arrangement still stands: The producer must explain casting and withdrawal terms.
⟦/IF⟧
⟦IF|dating_01_b⟧
旁白：The previous arrangement still stands: Only the invitation you actually accept is recorded.
⟦/IF⟧
⟦IF|dating_01_c⟧
旁白：The previous arrangement still stands: Your privacy and right to leave are preserved.
⟦/IF⟧
旁白：Three breakfasts line the counter. Leo hides a piece of burnt toast behind his back.
Leo：I've won plenty of races. First time I've lost to a toaster.
Oliver：At least you didn't burn the coffee.
Chloe：I'd love a picture of this. It's more real than yesterday's edit.
⟦FREE⟧

# SCENE｜Poolside dining table
⟦BG|bg_c02s02|Poolside%20dining%20table⟧
⟦TIME|10%3A30⟧
⟦BGM|EW_BGM_TIDE⟧
旁白：Alexander leaves the unopened breakfast on the communal table without anyone's name on it.
Natalie：Production wants us fighting over people. I'd rather eat first.
Alexander：Same. A real connection shouldn't depend on the host's stopwatch.
旁白：A staff cue card blows off the edge of the table.
⟦FREE⟧

# SCENE｜Common lounge
⟦BG|bg_c02s03|Common%20lounge⟧
⟦TIME|12%3A00⟧
⟦BGM|EW_BGM_TIDE⟧
旁白：Chloe picks up the card and takes it to the host.
Morgan：This is a crew cue, not something contestants are required to do.
Chloe：Then why are our names on it?
旁白：The card says to encourage rivalry at breakfast, without specifying who should carry it out.
⟦SET|dating_02_fact⟧
# CHOICE｜Decide what kind of attention and company you want
#### A｜Accept a breakfast invitation of your choice
旁白：That contestant has a chance to spend time with you based on your actual interaction.
⟦OPT|A|set:dating_02_a⟧
旁白：A crossed-out secret task card is hidden beneath a breakfast tray.
#### B｜Invite the other women to breakfast
旁白：A group gathering takes place without compulsory romance.
⟦OPT|B|set:dating_02_b⟧
旁白：A crossed-out secret task card is hidden beneath a breakfast tray.
#### C｜Spend time alone
旁白：Everyone respects your space; breakfast continues.
⟦OPT|C|set:dating_02_c⟧
旁白：A crossed-out secret task card is hidden beneath a breakfast tray.

# ·

# CHAPTER 3｜The Man Who Lost the Race
⟦GOAL|Choose how to participate in the team challenge⟧
⟦DONE|flag|dating_03_fact|Learn the key information|Narrator: The host announces the results and holds up a special prize card.⟧
⟦DONE|say|Express one of these intentions: Invite Leo to team up; Team up with another contestant; Decline the challenge; or another equally viable approach.|Express your intention|Narrator: The reverse of the card specifies that the date is not publicly filmed.⟧

# SCENE｜Beach challenge area
⟦BG|bg_c03s01|Beach%20challenge%20area⟧
⟦TIME|14%3A00⟧
⟦BGM|EW_BGM_TIDE⟧
⟦IF|dating_02_a⟧
旁白：The previous arrangement still stands: That contestant has a chance to spend time with you based on your actual interaction.
⟦/IF⟧
⟦IF|dating_02_b⟧
旁白：The previous arrangement still stands: A group gathering takes place without compulsory romance.
⟦/IF⟧
⟦IF|dating_02_c⟧
旁白：The previous arrangement still stands: Everyone respects your space; breakfast continues.
⟦/IF⟧
旁白：A two-person relay course stretches across the beach as the host explains the fair-play rules.
Leo：I'd love to win. But I'd rather know who you want on your team.
Sienna：Finally, someone remembers we're not being forced into pairs.
Morgan：Sitting this one out won't affect your place on the show.
⟦FREE⟧

# SCENE｜Beach supply station
⟦BG|bg_c03s02|Beach%20supply%20station⟧
⟦TIME|15%3A30⟧
⟦BGM|EW_BGM_TIDE⟧
旁白：Leo's team has lost an essential relay flag. Chloe points toward the dunes.
Leo：If I go looking now, somebody else might take the win.
旁白：He brings the recovered flag to the crew and asks them to restart the timing fairly.
Leo：I'd rather lose to a real opponent.
⟦CG|cg_c03s02⟧
⟦MG|rv3_everyone_ew_g02|The%20Missing%20Flag⟧
⟦IF|mg_rv3_everyone_ew_g02_win⟧
旁白：You follow Chloe’s clue without leaving the marked course.
⟦ELSE⟧
旁白：You set the task aside. Nothing has been agreed or decided for you.
⟦/IF⟧
⟦FREE⟧

# SCENE｜Island awards platform
⟦BG|bg_c03s03|Island%20awards%20platform⟧
⟦TIME|17%3A00⟧
⟦BGM|EW_BGM_TIDE⟧
旁白：The host announces the results and holds up a special prize card.
Morgan：The winner can nominate someone for a private date. The invitee can say no.
Natalie：So the prize isn't a person. It's the chance to invite one.
旁白：The reverse of the card specifies that the date is not publicly filmed.
⟦SET|dating_03_fact⟧
# CHOICE｜Choose how to participate in the team challenge
#### A｜Invite Leo to team up
旁白：You complete the challenge according to your actual performance.
⟦OPT|A|set:dating_03_a⟧
旁白：The prize turns out to be a private, off-camera time slot.
#### B｜Team up with another contestant
旁白：Leo continues with his own team.
⟦OPT|B|set:dating_03_b⟧
旁白：The prize turns out to be a private, off-camera time slot.
#### C｜Decline the challenge
旁白：The crew offers a spectator or rest option.
⟦OPT|C|set:dating_03_c⟧
旁白：The prize turns out to be a private, off-camera time slot.

# ·

# CHAPTER 4｜A Date Without Cameras
⟦GOAL|Decide whether to spend private time with someone⟧
⟦DONE|flag|dating_04_fact|Learn the key information|Narrator: Chloe approaches with a filming memo she is authorized to review.⟧
⟦DONE|say|Express one of these intentions: Accept a private date with a contestant of your choice; Keep the meeting public and casual; Decline all invitations; or another equally viable approach.|Express your intention|Narrator: One instruction is marked with an undisclosed code: E-07.⟧

# SCENE｜Villa schedule board
⟦BG|bg_c04s01|Villa%20schedule%20board⟧
⟦TIME|10%3A00⟧
⟦BGM|EW_BGM_TIDE⟧
⟦IF|dating_03_a⟧
旁白：The previous arrangement still stands: You complete the challenge according to your actual performance.
⟦/IF⟧
⟦IF|dating_03_b⟧
旁白：The previous arrangement still stands: Leo continues with his own team.
⟦/IF⟧
⟦IF|dating_03_c⟧
旁白：The previous arrangement still stands: The crew offers a spectator or rest option.
⟦/IF⟧
旁白：The host displays the optional filming and off-camera slots.
Alexander：There's an interview that would give me a lot of exposure. I'm happy to give it up.
Morgan：Are you sure? That's prime time.
Alexander：Absolutely. But the invitation is hers to accept.
⟦FREE⟧

# SCENE｜Private seaside terrace
⟦BG|bg_c04s02|Private%20seaside%20terrace⟧
⟦TIME|16%3A00⟧
⟦BGM|EW_BGM_TIDE⟧
旁白：There is only tea, the ocean breeze and two empty chairs; no public cameras.
Alexander：I'm not asking you to turn a private conversation into content.
旁白：He moves the scheduled interview off the table.
Alexander：If you don't want to talk romance, tell me what you actually want to do.
⟦CG|cg_c04s02⟧
⟦FREE⟧

# SCENE｜Production backstage
⟦BG|bg_c04s03|Production%20backstage⟧
⟦TIME|19%3A00⟧
⟦BGM|EW_BGM_TIDE⟧
旁白：Chloe approaches with a filming memo she is authorized to review.
Chloe：It tells contestants to look jealous in certain shots.
Morgan：Those are production notes, not proof of anybody's feelings.
旁白：One instruction is marked with an undisclosed code: E-07.
⟦SET|dating_04_fact⟧
# CHOICE｜Decide whether to spend private time with someone
#### A｜Accept a private date with a contestant of your choice
旁白：The date is arranged with your consent; no relationship is established automatically.
⟦OPT|A|set:dating_04_a⟧
旁白：A recording memo reveals that producers instructed some contestants to act out specific reactions.
#### B｜Keep the meeting public and casual
旁白：The filming rules and boundaries remain in place.
⟦OPT|B|set:dating_04_b⟧
旁白：A recording memo reveals that producers instructed some contestants to act out specific reactions.
#### C｜Decline all invitations
旁白：You retain the option to rest or date later.
⟦OPT|C|set:dating_04_c⟧
旁白：A recording memo reveals that producers instructed some contestants to act out specific reactions.

# ·

# CHAPTER 5｜Your Past Goes Public
⟦GOAL|Decide whether to disclose your history with Damien⟧
⟦DONE|flag|dating_05_fact|Learn the key information|Narrator: Natalie opens the contract to its private-information release clause.⟧
⟦DONE|say|Express one of these intentions: Agree to a limited explanation; Request removal of private material; Decline to discuss the personal topic; or another equally viable approach.|Express your intention|Narrator: Morgan puts the unsent envelope in a confidential file, awaiting both parties' consent.⟧

# SCENE｜Breakfast interview area
⟦BG|bg_c05s01|Breakfast%20interview%20area⟧
⟦TIME|09%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
⟦IF|dating_04_a⟧
旁白：The previous arrangement still stands: The date is arranged with your consent; no relationship is established automatically.
⟦/IF⟧
⟦IF|dating_04_b⟧
旁白：The previous arrangement still stands: The filming rules and boundaries remain in place.
⟦/IF⟧
⟦IF|dating_04_c⟧
旁白：The previous arrangement still stands: You retain the option to rest or date later.
⟦/IF⟧
旁白：A photograph of the two of you from three years ago appears on the big screen before the host can speak.
Damien：That photo wasn't part of what I agreed to share.
Vivian：Viewers want to know about your history.
Morgan：Curiosity isn't permission. Stop the playback.
⟦CG|cg_c05s01⟧
⟦FREE⟧

# SCENE｜Villa side corridor
⟦BG|bg_c05s02|Villa%20side%20corridor⟧
⟦TIME|11%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
旁白：Damien returns his microphone to the crew and stops a few steps away from you.
Damien：That relationship isn't my story to tell for you.
旁白：He pulls a heavily creased letter from his pocket.
Damien：There's something about back then I'd like to explain. It doesn't have to be on camera.
⟦FREE⟧

# SCENE｜Production meeting room
⟦BG|bg_c05s03|Production%20meeting%20room⟧
⟦TIME|16%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
旁白：Natalie opens the contract to its private-information release clause.
Natalie：If the show can expose someone's past whenever it wants, all of us have a problem.
Vivian：We'll review the original permissions.
旁白：Morgan puts the unsent envelope in a confidential file, awaiting both parties' consent.
⟦SET|dating_05_fact⟧
# CHOICE｜Decide whether to disclose your history with Damien
#### A｜Agree to a limited explanation
旁白：Only the details you authorize are made public.
⟦OPT|A|set:dating_05_a⟧
旁白：Damien brings an unsent letter from three years ago to the set.
#### B｜Request removal of private material
旁白：Production starts a content review and preserves the records.
⟦OPT|B|set:dating_05_b⟧
旁白：Damien brings an unsent letter from three years ago to the set.
#### C｜Decline to discuss the personal topic
旁白：The show uses other activities without assuming your feelings.
⟦OPT|C|set:dating_05_c⟧
旁白：Damien brings an unsent letter from three years ago to the set.

# ·

# CHAPTER 6｜The Letter Your Ex Never Sent
⟦GOAL|Decide whether to learn why the relationship ended⟧
⟦DONE|flag|dating_06_fact|Learn the key information|Narrator: Damien slips the letter back into its envelope, leaving a copy available to verify.⟧
⟦DONE|say|Express one of these intentions: Hear Damien out; Ask for written evidence; Decline to revisit the past; or another equally viable approach.|Express your intention|Damien: You never have to forgive me. I'll respect whatever you decide.⟧

# SCENE｜Seaside bench
⟦BG|bg_c06s01|Seaside%20bench⟧
⟦TIME|08%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
⟦IF|dating_05_a⟧
旁白：The previous arrangement still stands: Only the details you authorize are made public.
⟦/IF⟧
⟦IF|dating_05_b⟧
旁白：The previous arrangement still stands: Production starts a content review and preserves the records.
⟦/IF⟧
⟦IF|dating_05_c⟧
旁白：The previous arrangement still stands: The show uses other activities without assuming your feelings.
⟦/IF⟧
旁白：Waves break against the rocks. Damien holds yesterday's envelope.
Damien：I thought you'd already decided to move away, so I ended things first.
Damien：I didn't even ask you. That was my mistake.
旁白：He sets the envelope between you rather than putting it in your hand.
⟦FREE⟧

# SCENE｜Library
⟦BG|bg_c06s02|Library⟧
⟦TIME|14%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
旁白：Oliver sets up the show's email verification equipment and leaves the records in front of Damien.
Damien：What I got was a forwarded notice. It didn't come from you.
Oliver：We can check the source and date. Feelings aren't something we can prove by deduction.
旁白：The letter's date conflicts with the notification's timeline.
⟦MG|rv3_everyone_ew_g03|The%20Forwarded%20Notice⟧
⟦IF|mg_rv3_everyone_ew_g03_win⟧
旁白：You separate the forwarding trail and timestamps from everyone’s guesses.
⟦ELSE⟧
旁白：You set the task aside. Nothing has been agreed or decided for you.
⟦/IF⟧
⟦FREE⟧

# SCENE｜Villa garden
⟦BG|bg_c06s03|Villa%20garden⟧
⟦TIME|18%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
旁白：Damien slips the letter back into its envelope, leaving a copy available to verify.
Damien：I thought leaving first would hurt less. All I did was hurt someone else.
旁白：The other contestants can be heard preparing dinner in the distance.
Damien：You never have to forgive me. I'll respect whatever you decide.
⟦SET|dating_06_fact⟧
# CHOICE｜Decide whether to learn why the relationship ended
#### A｜Hear Damien out
旁白：Damien can explain what he knows without assuming reconciliation.
⟦OPT|A|set:dating_06_a⟧
旁白：The letter was dated before Damien received the erroneous relocation notice.
#### B｜Ask for written evidence
旁白：The original letter is available for authorized review.
⟦OPT|B|set:dating_06_b⟧
旁白：The letter was dated before Damien received the erroneous relocation notice.
#### C｜Decline to revisit the past
旁白：Damien stops pressing the issue and continues ordinary show interactions.
⟦OPT|C|set:dating_06_c⟧
旁白：The letter was dated before Damien received the erroneous relocation notice.

# ·

# CHAPTER 7｜The Most Expensive Anonymous Gift
⟦GOAL|Clarify Alexander's identity and boundaries around gifts⟧
⟦DONE|flag|dating_07_fact|Learn the key information|Narrator: Alexander leaves the gift box in the display area and brings only a restaurant menu.⟧
⟦DONE|say|Express one of these intentions: Ask about his wealth and investment in the show; Decline gifts but keep social contact; End private contact; or another equally viable approach.|Express your intention|Narrator: Updated ownership documents sit behind the menu.⟧

# SCENE｜Villa reception area
⟦BG|bg_c07s01|Villa%20reception%20area⟧
⟦TIME|10%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
⟦IF|dating_06_a⟧
旁白：The previous arrangement still stands: Damien can explain what he knows without assuming reconciliation.
⟦/IF⟧
⟦IF|dating_06_b⟧
旁白：The previous arrangement still stands: The original letter is available for authorized review.
⟦/IF⟧
⟦IF|dating_06_c⟧
旁白：The previous arrangement still stands: Damien stops pressing the issue and continues ordinary show interactions.
⟦/IF⟧
旁白：An anonymous gift box arrives at reception with no recipient named.
Sienna：That brand has a six-month waiting list just for custom orders.
Alexander：It's a sponsor display item. It shouldn't be treated as anybody's personal gift.
旁白：He asks the crew to preserve the sender and ownership records.
⟦FREE⟧

# SCENE｜Island business room
⟦BG|bg_c07s02|Island%20business%20room⟧
⟦TIME|14%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
旁白：Natalie reviews public investor information for the show's company.
Natalie：Your fund owns shares in the network?
Alexander：Indirectly, through the fund. I wasn't involved in casting before I came here.
旁白：He puts his conflict-of-interest disclosure on the table.
⟦FREE⟧

# SCENE｜Terrace
⟦BG|bg_c07s03|Terrace⟧
⟦TIME|19%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
旁白：Alexander leaves the gift box in the display area and brings only a restaurant menu.
Alexander：I know money can make it hard for people to say no.
Alexander：I want turning me down to be as easy as turning down anyone else.
旁白：Updated ownership documents sit behind the menu.
⟦SET|dating_07_fact⟧
# CHOICE｜Clarify Alexander's identity and boundaries around gifts
#### A｜Ask about his wealth and investment in the show
旁白：Alexander discloses public and verifiable information.
⟦OPT|A|set:dating_07_a⟧
旁白：Alexander's surname appears on the production company's ownership chart.
#### B｜Decline gifts but keep social contact
旁白：The gift is returned without changing the relationship.
⟦OPT|B|set:dating_07_b⟧
旁白：Alexander's surname appears on the production company's ownership chart.
#### C｜End private contact
旁白：Alexander respects the distance and retains his disclosure obligations.
⟦OPT|C|set:dating_07_c⟧
旁白：Alexander's surname appears on the production company's ownership chart.

# ·

# CHAPTER 8｜The Woman in His Novel
⟦GOAL|Decide whether to explore Oliver's inspiration⟧
⟦DONE|flag|dating_08_fact|Learn the key information|Narrator: Natalie compares the casting announcement with the date on the event poster.⟧
⟦DONE|say|Express one of these intentions: Ask about the meeting and writing process; Ask him to stop using you as inspiration; Decline the personal topic; or another equally viable approach.|Express your intention|Narrator: He waits for your response to the explanation.⟧

# SCENE｜Villa reading area
⟦BG|bg_c08s01|Villa%20reading%20area⟧
⟦TIME|10%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
⟦IF|dating_07_a⟧
旁白：The previous arrangement still stands: Alexander discloses public and verifiable information.
⟦/IF⟧
⟦IF|dating_07_b⟧
旁白：The previous arrangement still stands: The gift is returned without changing the relationship.
⟦/IF⟧
⟦IF|dating_07_c⟧
旁白：The previous arrangement still stands: Alexander respects the distance and retains his disclosure obligations.
⟦/IF⟧
旁白：Chloe picks up an advance copy of Oliver's new novel and notices an oddly familiar habit.
Chloe：That's such a specific thing for the heroine to do. Where did you get it?
Oliver：I went to a public reading once. Someone there made a detail stick in my mind.
旁白：He closes the book without describing the person further.
⟦FREE⟧

# SCENE｜Outdoor reading nook
⟦BG|bg_c08s02|Outdoor%20reading%20nook⟧
⟦TIME|15%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
旁白：Oliver places a public event poster separately from his personal notes.
Oliver：I remember a question you asked that day. That doesn't mean I know your life.
Oliver：The character is fictional. If something makes you uncomfortable, I'll address it.
旁白：He slides the unpublished manuscript back into its folder.
⟦FREE⟧

# SCENE｜Communal dining table
⟦BG|bg_c08s03|Communal%20dining%20table⟧
⟦TIME|19%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
旁白：Natalie compares the casting announcement with the date on the event poster.
Natalie：So you applied to the show not long after that reading.
Oliver：I did. I wanted to meet real people, not finish a novel.
旁白：He waits for your response to the explanation.
⟦SET|dating_08_fact⟧
# CHOICE｜Decide whether to explore Oliver's inspiration
#### A｜Ask about the meeting and writing process
旁白：Oliver explains the public encounter and his limits as a writer.
⟦OPT|A|set:dating_08_a⟧
旁白：The event date in the manuscript falls less than a week before the casting announcement.
#### B｜Ask him to stop using you as inspiration
旁白：Oliver acknowledges the boundary and revises his future work.
⟦OPT|B|set:dating_08_b⟧
旁白：The event date in the manuscript falls less than a week before the casting announcement.
#### C｜Decline the personal topic
旁白：Ordinary social interactions continue.
⟦OPT|C|set:dating_08_c⟧
旁白：The event date in the manuscript falls less than a week before the casting announcement.

# ·

# CHAPTER 9｜The Secret Actor
⟦GOAL|Address Ethan's contract and your trust in him⟧
⟦DONE|flag|dating_09_fact|Learn the key information|Narrator: Morgan compares the original contract with the screenshot.⟧
⟦DONE|say|Express one of these intentions: Request disclosure of the full task; Let Ethan explain privately; End private contact with Ethan; or another equally viable approach.|Express your intention|Narrator: The last page shows only a task code and a blacked-out section.⟧

# SCENE｜Live dining room
⟦BG|bg_c09s01|Live%20dining%20room⟧
⟦TIME|19%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
⟦IF|dating_08_a⟧
旁白：The previous arrangement still stands: Oliver explains the public encounter and his limits as a writer.
⟦/IF⟧
⟦IF|dating_08_b⟧
旁白：The previous arrangement still stands: Oliver acknowledges the boundary and revises his future work.
⟦/IF⟧
⟦IF|dating_08_c⟧
旁白：The previous arrangement still stands: Ordinary social interactions continue.
⟦/IF⟧
旁白：An internal contract suddenly appears on the dinner screen, Ethan's signature plainly visible.
Sienna：So everything you said before was an act?
Ethan：Some things were prompts. Some weren't. But my word alone won't prove which.
Morgan：Cut the live feed. We need to verify this document.
⟦FREE⟧

# SCENE｜Dressing room corridor
⟦BG|bg_c09s02|Dressing%20room%20corridor⟧
⟦TIME|20%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
旁白：Ethan removes his carefully styled accessories and lays a copy of the contract on the bench.
Ethan：I used to think a good performance meant making the audience believe it.
Ethan：You have every right to doubt me. And to stop seeing me.
旁白：He leaves the corridor exit clear.
⟦FREE⟧

# SCENE｜Contract review room
⟦BG|bg_c09s03|Contract%20review%20room⟧
⟦TIME|21%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
旁白：Morgan compares the original contract with the screenshot.
Vivian：Some commercial terms can't be broadcast, but an independent representative can review them.
Ethan：Then let them review it. I'm not using confidentiality to make anyone trust me.
旁白：The last page shows only a task code and a blacked-out section.
⟦CG|cg_c09s03⟧
⟦MG|rv3_everyone_ew_g04|Read%20the%20Redaction⟧
⟦IF|mg_rv3_everyone_ew_g04_win⟧
旁白：The independent reviewer can compare the copies without releasing private terms.
⟦ELSE⟧
旁白：You set the task aside. Nothing has been agreed or decided for you.
⟦/IF⟧
⟦SET|dating_09_fact⟧
# CHOICE｜Address Ethan's contract and your trust in him
#### A｜Request disclosure of the full task
旁白：A neutral reviewer examines the contract while protecting personal information.
⟦OPT|A|set:dating_09_a⟧
旁白：The contract's last page is entirely redacted.
#### B｜Let Ethan explain privately
旁白：You retain full control of your relationship decisions.
⟦OPT|B|set:dating_09_b⟧
旁白：The contract's last page is entirely redacted.
#### C｜End private contact with Ethan
旁白：He stops private invitations while the show's legal process continues.
⟦OPT|C|set:dating_09_c⟧
旁白：The contract's last page is entirely redacted.

# ·

# CHAPTER 10｜The Women's Secret Alliance
⟦GOAL|Choose how to work with the other contestants⟧
⟦DONE|flag|dating_10_fact|Learn the key information|Narrator: Morgan receives the contestants' signed requests to review footage.⟧
⟦DONE|say|Express one of these intentions: Join a joint review of the show's arrangements; Address your own concerns separately; Stay out of the dispute for now; or another equally viable approach.|Express your intention|Narrator: The image freezes on a complete answer that was omitted.⟧

# SCENE｜Women's lounge
⟦BG|bg_c10s01|Women%27s%20lounge⟧
⟦TIME|10%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
⟦IF|dating_09_a⟧
旁白：The previous arrangement still stands: A neutral reviewer examines the contract while protecting personal information.
⟦/IF⟧
⟦IF|dating_09_b⟧
旁白：The previous arrangement still stands: You retain full control of your relationship decisions.
⟦/IF⟧
⟦IF|dating_09_c⟧
旁白：The previous arrangement still stands: He stops private invitations while the show's legal process continues.
⟦/IF⟧
旁白：Chloe projects several edited clips onto the wall.
Sienna：They cut me saying I wanted the prize into me hating the other women.
Natalie：I do want to win. That doesn't mean I agreed to be made the villain.
Chloe：We can ask for the raw footage together.
⟦FREE⟧

# SCENE｜Communal kitchen
⟦BG|bg_c10s02|Communal%20kitchen⟧
⟦TIME|14%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
旁白：Sienna pushes a plate of sliced fruit toward the center of the table.
Leo：You don't look like you're in the mood for interviews today.
Sienna：I'd rather know my words won't be cut into a different story.
旁白：Leo nods without turning the conversation into a demand to pick sides.
⟦FREE⟧

# SCENE｜Outside the editing archive
⟦BG|bg_c10s03|Outside%20the%20editing%20archive⟧
⟦TIME|17%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
旁白：Morgan receives the contestants' signed requests to review footage.
Chloe：The timecode on this raw clip doesn't match what aired last night.
Morgan：We'll preserve the original and confirm what everyone agreed to release.
旁白：The image freezes on a complete answer that was omitted.
⟦SET|dating_10_fact⟧
# CHOICE｜Choose how to work with the other contestants
#### A｜Join a joint review of the show's arrangements
旁白：Contestants submit material voluntarily and retain privacy.
⟦OPT|A|set:dating_10_a⟧
旁白：Chloe finds a piece of raw footage that has never aired.
#### B｜Address your own concerns separately
旁白：The group respects your decision and continues sharing public information.
⟦OPT|B|set:dating_10_b⟧
旁白：Chloe finds a piece of raw footage that has never aired.
#### C｜Stay out of the dispute for now
旁白：You retain the option to observe and participate later.
⟦OPT|C|set:dating_10_c⟧
旁白：Chloe finds a piece of raw footage that has never aired.

# ·

# CHAPTER 11｜When the Whole Country Gets It Wrong
⟦GOAL|Decide how to handle misleading edits and public reaction⟧
⟦DONE|flag|dating_11_fact|Learn the key information|Narrator: A rough teaser labeled Final Betrayal appears in the preview list.⟧
⟦DONE|say|Express one of these intentions: Request a complete correction; Issue a limited statement of your own; Decline to engage with the online dispute; or another equally viable approach.|Express your intention|Narrator: The file creation date precedes every contestant's arrival.⟧

# SCENE｜Villa screening room
⟦BG|bg_c11s01|Villa%20screening%20room⟧
⟦TIME|09%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
⟦IF|dating_10_a⟧
旁白：The previous arrangement still stands: Contestants submit material voluntarily and retain privacy.
⟦/IF⟧
⟦IF|dating_10_b⟧
旁白：The previous arrangement still stands: The group respects your decision and continues sharing public information.
⟦/IF⟧
⟦IF|dating_10_c⟧
旁白：The previous arrangement still stands: You retain the option to observe and participate later.
⟦/IF⟧
旁白：A misleading clip plays on the screen while contradictory accusations flood the comments.
Chloe：Forty seconds are missing. That's not even the whole conversation.
Morgan：Nobody should have to defend themselves on camera this instant.
旁白：The independent reviewer has preserved the original footage.
⟦FREE⟧

# SCENE｜Terrace lounge
⟦BG|bg_c11s02|Terrace%20lounge⟧
⟦TIME|13%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
旁白：Leo folds a statement handed to him by the crew.
Leo：I'm not putting words in your mouth.
Alexander：If you want a correction, we can request a formal process.
旁白：Neither man responds to accusations on your behalf.
⟦FREE⟧

# SCENE｜Production control room
⟦BG|bg_c11s03|Production%20control%20room⟧
⟦TIME|19%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
旁白：A rough teaser labeled Final Betrayal appears in the preview list.
Vivian：That wasn't supposed to go out today.
Morgan：The problem is that it was made before anything even happened.
旁白：The file creation date precedes every contestant's arrival.
⟦MG|rv3_everyone_ew_g05|Cut%20Before%20Arrival⟧
⟦IF|mg_rv3_everyone_ew_g05_win⟧
旁白：The teaser’s creation date puts the “spontaneous” betrayal in doubt.
⟦ELSE⟧
旁白：You set the task aside. Nothing has been agreed or decided for you.
⟦/IF⟧
⟦SET|dating_11_fact⟧
# CHOICE｜Decide how to handle misleading edits and public reaction
#### A｜Request a complete correction
旁白：Public material is corrected within the participants' authorizations.
⟦OPT|A|set:dating_11_a⟧
旁白：A pre-produced betrayal teaser is accidentally released too early.
#### B｜Issue a limited statement of your own
旁白：The statement includes only what you choose to share.
⟦OPT|B|set:dating_11_b⟧
旁白：A pre-produced betrayal teaser is accidentally released too early.
#### C｜Decline to engage with the online dispute
旁白：You retain the right to appeal and take a break.
⟦OPT|C|set:dating_11_c⟧
旁白：A pre-produced betrayal teaser is accidentally released too early.

# ·

# CHAPTER 12｜They Refuse to Keep Performing
⟦GOAL|Decide whether to join the contestants' negotiations⟧
⟦DONE|flag|dating_12_fact|Learn the key information|Narrator: An envelope stamped with the show's logo is handed to Ethan.⟧
⟦DONE|say|Express one of these intentions: Join the collective negotiation; Negotiate through a personal representative; Continue the show or take a break; or another equally viable approach.|Express your intention|Narrator: The envelope bears the code E-07, matching the earlier cue card.⟧

# SCENE｜Production conference hall
⟦BG|bg_c12s01|Production%20conference%20hall⟧
⟦TIME|10%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
⟦IF|dating_11_a⟧
旁白：The previous arrangement still stands: Public material is corrected within the participants' authorizations.
⟦/IF⟧
⟦IF|dating_11_b⟧
旁白：The previous arrangement still stands: The statement includes only what you choose to share.
⟦/IF⟧
⟦IF|dating_11_c⟧
旁白：The previous arrangement still stands: You retain the right to appeal and take a break.
⟦/IF⟧
旁白：Natalie places an amended filming agreement in the center of the table.
Natalie：We can keep filming, but we need to know what we're agreeing to.
Damien：I'll sign the new agreement. I won't demand that everybody else does.
Sienna：I want to stay. I don't want to get famous by humiliating somebody.
⟦MG|rv3_everyone_ew_g06|Rewrite%20the%20Release⟧
⟦IF|mg_rv3_everyone_ew_g06_win⟧
旁白：You keep the right to decline a scene separate from permission to publish.
⟦ELSE⟧
旁白：You set the task aside. Nothing has been agreed or decided for you.
⟦/IF⟧
⟦FREE⟧

# SCENE｜Seaside gathering area
⟦BG|bg_c12s02|Seaside%20gathering%20area⟧
⟦TIME|15%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
旁白：Cameras wait for a new schedule while contestants decide whether to join in.
Leo：If we don't film today, I'm going swimming.
Oliver：Maybe that's what an actual vacation looks like.
Alexander：Nobody should be forced to join a collective action.
⟦FREE⟧

# SCENE｜Production reception area
⟦BG|bg_c12s03|Production%20reception%20area⟧
⟦TIME|18%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
旁白：An envelope stamped with the show's logo is handed to Ethan.
Morgan：You can have an independent representative review it first.
Ethan：If it conflicts with what I've promised people, I'm not doing it blindly.
旁白：The envelope bears the code E-07, matching the earlier cue card.
⟦SET|dating_12_fact⟧
# CHOICE｜Decide whether to join the contestants' negotiations
#### A｜Join the collective negotiation
旁白：Contestants propose voluntary filming and privacy terms together.
⟦OPT|A|set:dating_12_a⟧
旁白：Ethan receives a task to be completed before the final declaration.
#### B｜Negotiate through a personal representative
旁白：Your individual interests are handled separately.
⟦OPT|B|set:dating_12_b⟧
旁白：Ethan receives a task to be completed before the final declaration.
#### C｜Continue the show or take a break
旁白：Lawful activities and withdrawal options remain available.
⟦OPT|C|set:dating_12_c⟧
旁白：Ethan receives a task to be completed before the final declaration.

# ·

# CHAPTER 13｜The Last Secret Task
⟦GOAL|Decide how to respond to Ethan's task and the breach of trust⟧
⟦DONE|flag|dating_13_fact|Learn the key information|Narrator: Natalie checks the budget line for the task while Morgan logs the evidence source.⟧
⟦DONE|say|Express one of these intentions: Request independent disclosure of the task; Hear Ethan's voluntary explanation; Refuse further involvement with the task; or another equally viable approach.|Express your intention|Narrator: The beneficiaries of that deal haven't been fully disclosed.⟧

# SCENE｜Contract review room
⟦BG|bg_c13s01|Contract%20review%20room⟧
⟦TIME|11%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
⟦IF|dating_12_a⟧
旁白：The previous arrangement still stands: Contestants propose voluntary filming and privacy terms together.
⟦/IF⟧
⟦IF|dating_12_b⟧
旁白：The previous arrangement still stands: Your individual interests are handled separately.
⟦/IF⟧
⟦IF|dating_12_c⟧
旁白：The previous arrangement still stands: Lawful activities and withdrawal options remain available.
⟦/IF⟧
旁白：Ethan opens the E-07 envelope and gives the document to the reviewer.
Ethan：They want me to declare my feelings to a contestant at the finale, then take it all back in public.
Morgan：That's not an ordinary acting cue. The person involved has the right to refuse.
旁白：Nothing in the instructions proves that anybody agreed to be used this way.
⟦CG|cg_c13s01⟧
⟦FREE⟧

# SCENE｜Villa lawn
⟦BG|bg_c13s02|Villa%20lawn⟧
⟦TIME|16%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
旁白：Ethan hangs up his performance outfit and wears a plain white shirt instead.
Ethan：I can turn down the money and formally cancel the task.
Ethan：But I'm not going to make that a reason you're supposed to love me.
旁白：He submits his termination notice through the representative.
⟦FREE⟧

# SCENE｜Common reception room
⟦BG|bg_c13s03|Common%20reception%20room⟧
⟦TIME|19%3A00⟧
⟦BGM|EW_BGM_OFF_AIR⟧
旁白：Natalie checks the budget line for the task while Morgan logs the evidence source.
Natalie：This wasn't charged to the ordinary production budget.
Morgan：It came from a separate investment agreement.
旁白：The beneficiaries of that deal haven't been fully disclosed.
⟦SET|dating_13_fact⟧
# CHOICE｜Decide how to respond to Ethan's task and the breach of trust
#### A｜Request independent disclosure of the task
旁白：A neutral representative verifies the instructions and preserves evidence.
⟦OPT|A|set:dating_13_a⟧
旁白：The task's payment comes from a special investment arrangement for the show.
#### B｜Hear Ethan's voluntary explanation
旁白：His actual choice is recorded separately; your forgiveness is not assumed.
⟦OPT|B|set:dating_13_b⟧
旁白：The task's payment comes from a special investment arrangement for the show.
#### C｜Refuse further involvement with the task
旁白：Your private interactions may not be used as task material.
⟦OPT|C|set:dating_13_c⟧
旁白：The task's payment comes from a special investment arrangement for the show.

# ·

# CHAPTER 14｜The Prize or the Real Thing
⟦GOAL|Choose how to handle the final recording and the prize⟧
⟦DONE|flag|dating_14_fact|Learn the key information|Narrator: Morgan sets a blank invitation on the table.⟧
⟦DONE|say|Express one of these intentions: Join the voluntary, revised finale; Request that the prize be separated from romance; Withdraw from the finale; or another equally viable approach.|Express your intention|Narrator: The stage lights remain on, but the cameras no longer follow every contestant.⟧

# SCENE｜Investment review room
⟦BG|bg_c14s01|Investment%20review%20room⟧
⟦TIME|10%3A00⟧
⟦BGM|EW_BGM_FAREWELL⟧
⟦IF|dating_13_a⟧
旁白：The previous arrangement still stands: A neutral representative verifies the instructions and preserves evidence.
⟦/IF⟧
⟦IF|dating_13_b⟧
旁白：The previous arrangement still stands: His actual choice is recorded separately; your forgiveness is not assumed.
⟦/IF⟧
⟦IF|dating_13_c⟧
旁白：The previous arrangement still stands: Your private interactions may not be used as task material.
⟦/IF⟧
旁白：Alexander's disclosure lies beside the special investment documents.
Alexander：Owning shares doesn't mean I know every production decision. I'm willing to be investigated.
Natalie：The problem is that somebody planned betrayal as a ratings target.
Morgan：Private footage without consent stays out of the finale.
⟦FREE⟧

# SCENE｜Island dining hall
⟦BG|bg_c14s02|Island%20dining%20hall⟧
⟦TIME|17%3A00⟧
⟦BGM|EW_BGM_FAREWELL⟧
旁白：The awards podium has been replaced by tables where everyone can choose their own seats.
Vivian：The final event will no longer require anyone to pair up.
Sienna：Finally, I can wear what I like instead of playing somebody else's villain.
Chloe：We get to choose what we want to remember.
⟦FREE⟧

# SCENE｜Beach sunset area
⟦BG|bg_c14s03|Beach%20sunset%20area⟧
⟦TIME|19%3A00⟧
⟦BGM|EW_BGM_FAREWELL⟧
旁白：Morgan sets a blank invitation on the table.
Morgan：Tomorrow you can make a declaration. Or you can just say goodbye.
Oliver：Some relationships don't need an answer during a live broadcast.
旁白：The stage lights remain on, but the cameras no longer follow every contestant.
⟦SET|dating_14_fact⟧
# CHOICE｜Choose how to handle the final recording and the prize
#### A｜Join the voluntary, revised finale
旁白：Only material you expressly authorize is used.
⟦OPT|A|set:dating_14_a⟧
旁白：The final declaration event is converted into an optional dinner.
#### B｜Request that the prize be separated from romance
旁白：Independent representatives review alternate prize terms.
⟦OPT|B|set:dating_14_b⟧
旁白：The final declaration event is converted into an optional dinner.
#### C｜Withdraw from the finale
旁白：You retain your contractual claims to payment and freedom to leave.
⟦OPT|C|set:dating_14_c⟧
旁白：The final declaration event is converted into an optional dinner.

# ·

# CHAPTER 15｜After the Cameras Stop
⟦GOAL|Choose what comes next after the show⟧
⟦DONE|flag|dating_15_fact|Learn the key information|Narrator: A boat waits to take people back to the city. Morgan gathers everyone's travel confirmations.⟧
⟦DONE|say|Express one of these intentions: Keep getting to know a consenting person of your choice; Stay single and build friendships or a career; Keep your options open or start another season; or another equally viable approach.|Express your intention|Morgan: The next stop is up to you.⟧

# SCENE｜Farewell dinner
⟦BG|bg_c15s01|Farewell%20dinner⟧
⟦TIME|19%3A00⟧
⟦BGM|EW_BGM_FAREWELL⟧
⟦IF|dating_14_a⟧
旁白：The previous arrangement still stands: Only material you expressly authorize is used.
⟦/IF⟧
⟦IF|dating_14_b⟧
旁白：The previous arrangement still stands: Independent representatives review alternate prize terms.
⟦/IF⟧
⟦IF|dating_14_c⟧
旁白：The previous arrangement still stands: You retain your contractual claims to payment and freedom to leave.
⟦/IF⟧
旁白：Every contestant can decide whether to share their contact information.
Leo：I want another date, and not because it's the last episode.
Alexander：A promise tonight only counts if both people agree to it.
Damien：Even if it's just goodbye, I want to say it properly this time.
旁白：Oliver and Ethan each hold onto an invitation they haven't sent.
⟦FREE⟧

# SCENE｜Villa porch
⟦BG|bg_c15s02|Villa%20porch⟧
⟦TIME|21%3A00⟧
⟦BGM|EW_BGM_FAREWELL⟧
旁白：Contestants pack their bags without a countdown from the host.
Chloe：We can plan our next trip ourselves.
Natalie：Or go home and get on with our own lives. Fourteen days isn't everything.
Sienna：This time, everyone decides which photos they want to keep.
⟦FREE⟧

# SCENE｜Island dock
⟦BG|bg_c15s03|Island%20dock⟧
⟦TIME|22%3A00⟧
⟦BGM|EW_BGM_FAREWELL⟧
旁白：A boat waits to take people back to the city. Morgan gathers everyone's travel confirmations.
Morgan：The show is over. There's no final relationship question you have to answer.
旁白：Genuine relationships, disclosure choices and unresolved disputes remain in your history.
Morgan：The next stop is up to you.
⟦SET|dating_15_fact⟧
# CHOICE｜Choose what comes next after the show
#### A｜Keep getting to know a consenting person of your choice
旁白：Voluntary dates and everyday companionship become available.
⟦OPT|A|set:dating_15_a⟧
旁白：The island's last light goes out. Real life is only beginning.
#### B｜Stay single and build friendships or a career
旁白：Independent life events become available.
⟦OPT|B|set:dating_15_b⟧
旁白：The island's last light goes out. Real life is only beginning.
#### C｜Keep your options open or start another season
旁白：Existing history is preserved; a replay requires a separate save.
⟦OPT|C|set:dating_15_c⟧
旁白：The island's last light goes out. Real life is only beginning.

# ·
