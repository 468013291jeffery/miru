# CHAPTER 1｜Monday, and He's My Direct Report
⟦GOAL|Decide whether the company should know about the kiss|Decide whether the company should know about the kiss⟧
⟦DONE|flag|office_c01_seen|Discover the key fact|Narrator：At the edge of the photograph, half a figure wearing an event staff badge is visible.⟧
⟦DONE|say|Express an intention to report Saturday's encounter and the threat proactively or preserve the email and verify its source first, or postpone reporting|Handle the email|Narrator：You can explain how you feel, or ask for more time.⟧

# SCENE｜Conference Room
⟦BG|office_c01s01|Conference Room⟧
⟦TIME|09:00⟧
Narrator：It's nine on Monday morning. You haven't taken a sip of coffee when Rachel sets a new hire's résumé in front of you.
Rachel：“Adrian Cole, thirty-four. He'll be handling our most demanding client.”
Narrator：The door opens. Charcoal suit, dark brown hair, and the same eyes you saw in the early hours of Saturday morning.
Adrian：“A pleasure to meet you, Creative Director.”
Narrator：He offers his hand. His face gives nothing away.
Narrator：Saturday's kiss, exchanged without last names, suddenly has a very inconvenient surname.
Narrator：As he releases your hand, his gaze flickers toward your ear. A second later he's asking Rachel about deadlines.
⟦FREE⟧


# SCENE｜Break Room
⟦BG|office_c01s02|Break Room⟧
⟦TIME|11:40⟧
Narrator：The coffee machine hums as colleagues drift away down the hall.
Adrian：“I meant to give this back on Saturday, but you left too quickly.”
Narrator：He takes a silver earring from his inside jacket pocket and sets it on the counter.
Adrian：“I signed my contract two weeks ago. I only found out this morning that you'd be reviewing my performance.”
Narrator：Footsteps approach. He moves to the other side of the machine and picks up a paper cup.
Adrian：“I won't mix work with my private life. As for Saturday, I haven't forgotten.”
Adrian：“I was going to call you on Monday. Apparently even asking how your weekend was requires the right setting now.”
⟦FREE⟧


# SCENE｜Underground Garage
⟦BG|office_c01s03|Underground Garage⟧
⟦TIME|18:35⟧
Narrator：A row of cold white lights illuminates the elevator bank. Adrian steps out of another elevator.
Narrator：An email from an unknown sender lands on your phone: “Care to explain, Madam Director?”
Narrator：Attached is a photograph from Saturday's terrace. The man's profile is unmistakable.
Narrator：The entire message reads: Explain by Wednesday, or the board gets a copy.
Adrian：“That's from the reception. Save the original email. Don't reply yet.”
Adrian：“If someone wants you to regret that kiss, I don't want you to face them alone because of me.”
Narrator：His expression changes as he studies the edge of the photograph.
⟦SET|office_c01_seen⟧


# CHOICE｜What will you do about the anonymous email?
#### A｜Report Saturday's encounter and the threat proactively
Narrator：The email and the timing of the encounter are logged independently. Rachel receives the formal report.
⟦OPT|A|set:office_c01_A⟧
#### B｜Preserve the email and verify its source first, or postpone reporting
Narrator：The original email is saved separately. No formal report is filed yet.
⟦OPT|B|set:office_c01_B⟧
#·
Narrator：At the edge of the photograph, half a figure wearing an event staff badge is visible.

# CHAPTER 2｜Everyone at the Office Is Watching
⟦GOAL|Protect the credit for your work|Protect the credit for your work⟧
⟦DONE|flag|office_c02_seen|Discover the key fact|Narrator：The scan in the second email is from an investigation that was archived three years ago.⟧
⟦DONE|say|Express an intention to disclose the division of work and version history or reserve your objections and request an independent review|Resolve credit|Narrator：You can explain how you feel, or ask for more time.⟧

# SCENE｜Project Area
⟦BG|office_c02s01|Project Area⟧
⟦TIME|10:20⟧
⟦IF|office_c01_A⟧
Narrator：Last night's report is on file. Rachel has acknowledged receipt without drawing a conclusion.
⟦ELSE⟧
Narrator：Last night's email remains in your private archive and has not entered a formal investigation.
⟦/IF⟧
Narrator：The following day, the client video call opens with Adrian's revised advertising pitch on screen.
Client：“That copy is brilliant. The creative director wrote it herself, right?”
Adrian：“I revised it. The original strategy was hers. It's all in the version history.”
Narrator：Silence settles over the meeting. Martin puts down his pen and looks at the two of you.
Martin：“In a hurry to prove yourself, new guy?”
Narrator：Adrian projects the complete revision history. He would rather make the room uncomfortable than take someone else's credit.
⟦FREE⟧


# SCENE｜Glass Meeting Room
⟦BG|office_c02s02|Glass Meeting Room⟧
⟦TIME|13:15⟧
Narrator：Afternoon sunlight cuts across the glass partition as Adrian opens past client pitches on the screen.
Adrian：“This slogan appeared three years ago, too. Do you remember who wrote the original?”
Narrator：Two archived attachments are missing. Only the final signature page remains.
Narrator：He stares at the empty revision history, his finger still on the trackpad.
Adrian：“I'm looking for the original, not a scapegoat.”
Narrator：He doesn't explain why he knows so much about an old advertisement.
Adrian：“Some lines stay with the person who wrote them for the rest of their life.”
⟦FREE⟧


# SCENE｜Company Lobby
⟦BG|office_c02s03|Company Lobby⟧
⟦TIME|18:15⟧
Narrator：Martin stands by a marble column holding a notice for the partners' meeting.
Martin：“The vote's been moved up to Friday. I hear you and the new guy have been working very closely lately.”
Narrator：He spots Adrian approaching from the other side and smiles knowingly.
Narrator：Your phone lights up again. An anonymous account has sent a scan from three years ago.
Narrator：At the bottom is a signature you know all too well.
Narrator：Martin's gaze lingers between you, as though waiting for an expression that confirms his suspicions.
Adrian：“Where have you seen this before?”
⟦SET|office_c02_seen⟧


# CHOICE｜How should the disputed credit be handled?
#### A｜Disclose the division of work and version history
Narrator：The client and team receive the complete record of contributions, giving the credit dispute a documented basis.
⟦OPT|A|set:office_c02_A⟧
#### B｜Reserve your objections and request an independent review
Narrator：A review is scheduled, and the final pitch is put on hold.
⟦OPT|B|set:office_c02_B⟧
#·
Narrator：The scan in the second email is from an investigation that was archived three years ago.

# CHAPTER 3｜He Remembers What You Don't
⟦GOAL|Discover his connection to your past|Discover his connection to your past⟧
⟦DONE|flag|office_c03_seen|Discover the key fact|Narrator：He produces an attachment from the dismissal investigation bearing your signature.⟧
⟦DONE|say|Express an intention to ask about his connection to the case and learn the name of his former employer or pause personal contact and request formal access to the archive first|Clarify his past|Narrator：He produces an attachment from the dismissal investigation bearing your signature. You can explain how you want to proceed.⟧

# SCENE｜Records Room
⟦BG|office_c03s01|Records Room⟧
⟦IF|office_c02_A⟧
Narrator：The client has received the public credit record, giving the archive request a clear basis.
⟦ELSE⟧
Narrator：The independent review has logged the dispute. The records still need verification.
⟦/IF⟧
Narrator：Fluorescent lights bleach the scans. A three-year-old creative reference number stands out in the upper right corner.
Adrian：“They classified this as a client data leak, not a dispute over creative credit.”
Narrator：He draws a pencil line between two nonconsecutive page numbers.
Narrator：An entire page is missing.
Narrator：The rustle of paper sounds unusually sharp. The missing page may matter more than the signature that survived.
⟦FREE⟧


# SCENE｜Client Reception
⟦BG|office_c03s02|Client Reception⟧
Narrator：A waiter brings champagne. The client cheerfully recites the award-winning slogan.
Adrian：“The first draft said, “Don't wait for the city to fall asleep.” They changed “fall asleep” to “wake up.””
Narrator：The client's raised glass stops midair. He asks how Adrian knows the discarded draft.
Narrator：Adrian looks at you and, for once, doesn't smooth things over.
Narrator：The client's hesitant laugh changes the mood of a reception that was supposed to celebrate you.
⟦FREE⟧


# SCENE｜Hotel Terrace
⟦BG|office_c03s03|Hotel Terrace⟧
Narrator：The terrace railing is cold. The same string lights from Saturday are still glowing.
Adrian：“I wrote that ad. I lost my job over it, too.”
Narrator：He doesn't touch you. He places a folded sheet on the railing.
Narrator：Your signature sits at the bottom, under the heading of a dismissal investigation attachment.
Adrian：“Sometimes I wish I'd met someone else that night. At least then I could have fallen for her without feeling guilty.”
Adrian：“I wanted to kiss you again that night. Now I don't even dare assume you want to see me.”
⟦SET|office_c03_seen⟧


# CHOICE｜How will you respond to his revelation?
#### A｜Ask about his connection to the case and learn the name of his former employer
Narrator：Adrian authorizes adding his former employer to the independent record. The investigation expands to his old studio.
⟦OPT|A|set:office_c03_A⟧
#### B｜Pause personal contact and request formal access to the archive first
Narrator：Private invitations stop. Requests for records go through formal channels.
⟦OPT|B|set:office_c03_B⟧
#·
Narrator：He produces an attachment from the dismissal investigation bearing your signature.


# CHAPTER 4｜An Apology Three Years Late
⟦GOAL|Face a truth three years overdue|Face a truth three years overdue⟧
⟦DONE|flag|office_c04_seen|Discover the key fact|Narrator：The former vendor says someone instructed them to retain only the final page.⟧
⟦DONE|say|Express an intention to request an independent investigation and provide your original signed records or ask Adrian to disclose his evidence before deciding whether to testify|Address the old case|Narrator：The former vendor says someone instructed them to retain only the final page. You can explain how you want to proceed.⟧

# SCENE｜Independent Coffee Shop
⟦BG|office_c04s01|Independent Coffee Shop⟧
⟦IF|office_c03_A⟧
Narrator：Adrian has authorized naming his former employer. The investigation now includes his old studio.
⟦ELSE⟧
Narrator：Private invitations have stopped, and records requests now go through formal channels.
⟦/IF⟧
Narrator：At the coffee shop, he orders a black coffee but never takes a sip.
Adrian：“That year I could barely make rent. All it took was one reference call for recruiters to stop contacting me.”
Narrator：He lays a rejection letter on the table, dated the day after you won your award.
Adrian：“I need to know what you actually saw back then.”
Adrian：“During the worst month of my life, I saw your award interview. I turned off the television, but I remembered your name.”
⟦FREE⟧


# SCENE｜Records Room
⟦BG|office_c04s02|Records Room⟧
Narrator：The copier produces the final page. The signature and handwriting are genuinely yours.
Adrian：“I'm not asking you to pretend you don't recognize that signature.”
Narrator：He presses the original index against the glass counter. The attachment numbers jump from two to four.
Narrator：An elevator chimes outside. The archivist arrives to collect the borrowed folder.
Narrator：The same signature once sat beside a trophy. Now it appears in the papers of a man who lost his job.
⟦FREE⟧


# SCENE｜Legal Consultation Room
⟦BG|office_c04s03|Legal Consultation Room⟧
Narrator：A former vendor's reply appears on the legal consultation room screen.
Vendor：“I have the original, but I don't want to be treated as the leaker again.”
Narrator：Legal staff slide over a formal evidence appointment form. Independent counsel can designate the recipient.
Narrator：One sentence on the screen suddenly connects two very different lives from three years ago.
Narrator：The email ends: Someone told me to keep only the last page.
⟦SET|office_c04_seen⟧


# CHOICE｜How will you deal with the three-year-old injustice?
#### A｜Request an independent investigation and provide your original signed records
Narrator：The independent investigation is scheduled. Your original signed document is listed for verification.
⟦OPT|A|set:office_c04_A⟧
#### B｜Ask Adrian to disclose his evidence before deciding whether to testify
Narrator：The evidence request goes to Adrian's lawyer. No testimony appointment has been set yet.
⟦OPT|B|set:office_c04_B⟧
#·
Narrator：The former vendor says someone instructed them to retain only the final page.


# CHAPTER 5｜Don't Look at Me Like That at Work
⟦GOAL|Decide how to separate work from desire|Decide how to separate work from desire⟧
⟦DONE|flag|office_c05_seen|Discover the key fact|Narrator：Rachel announces that the two of you must travel together for the pitch the next day.⟧
⟦DONE|say|Express an intention to initiate a formal recusal and change the project reporting structure or pause the romance and keep your current project responsibilities|Set work boundaries|Narrator：Rachel announces that the two of you must travel together for the pitch the next day. You can explain how you want to proceed.⟧

# SCENE｜Creative Review Room
⟦BG|office_c05s01|Creative Review Room⟧
⟦IF|office_c04_A⟧
Narrator：The independent investigation is scheduled, with your original signature record listed for verification.
⟦ELSE⟧
Narrator：Adrian's lawyer has received the evidence request. Your testimony appointment is still pending.
⟦/IF⟧
Narrator：Martin has added the disputed credit to the partnership assessment materials.
Martin：“Managing a team takes skill, especially when certain new hires are involved.”
Narrator：Rachel ignores the joke and announces that an independent party will score the project.
Narrator：Adrian hands his score sheet to the secretary without looking toward your seat.
Narrator：Someone at the table suppresses a laugh. Adrian's jaw tightens, but he gives Martin nothing else to use.
⟦FREE⟧


# SCENE｜Office After Dark
⟦BG|office_c05s02|Office After Dark⟧
Narrator：Only the emergency lights are on. Adrian sets two proposals on your desk.
Adrian：“One preserves the original contributions. The other is what the client asked us to revise. Both have version histories.”
Narrator：He picks up his coat. His gaze rests on the silver earring at the corner of your desk.
Adrian：“I don't want anyone saying even your feelings for me were part of a transaction.”
Adrian：“You know what was hardest today? Not holding back from Martin. Pretending I didn't know the woman I met on Saturday.”
Adrian：“I can stay away. But I don't want to pretend that night meant nothing to me.”
⟦FREE⟧


# SCENE｜Neighborhood Restaurant
⟦BG|office_c05s03|Neighborhood Restaurant⟧
Narrator：The table is small. He moves his chair back a little.
Adrian：“If you want to keep getting to know me, I need to stop reporting directly to you first.”
Narrator：He places an unsubmitted transfer request beside the menu.
Narrator：Outside, people hurry past under umbrellas. His dinner remains almost untouched.
Narrator：Rachel's travel notice appears on your phone: both of you are due in Boston tomorrow morning for the pitch.
⟦SET|office_c05_seen⟧


# CHOICE｜How will you separate the personal and professional relationship?
#### A｜Initiate a formal recusal and change the project reporting structure
Narrator：The recusal request is filed. Project assessment is temporarily assigned to an independent lead.
⟦OPT|A|set:office_c05_A⟧
#### B｜Pause the romance and keep your current project responsibilities
Narrator：Current responsibilities remain in place, while private involvement is paused.
⟦OPT|B|set:office_c05_B⟧
#·
Narrator：Rachel announces that the two of you must travel together for the pitch the next day.


# CHAPTER 6｜Only One Room? Actually, Two Choices
⟦GOAL|Stop an old photograph from rewriting the present|Stop an old photograph from rewriting the present⟧
⟦DONE|flag|office_c06_seen|Discover the key fact|Narrator：The screenshot has already reached the partners' group chat.⟧
⟦DONE|say|Express an intention to correct the photograph's context with the client and leave a written record or request its removal without disclosing private details for now|Respond to the photo|Narrator：The screenshot has already reached the partners' group chat. You can explain how you want to proceed.⟧

# SCENE｜Boston Client Reception Desk
⟦BG|office_c06s01|Boston Client Reception Desk⟧
⟦IF|office_c05_A⟧
Narrator：A recusal request has been filed. An independent lead is temporarily responsible for project assessment.
⟦ELSE⟧
Narrator：Your project duties remain in place, and private involvement is on hold.
⟦/IF⟧
Narrator：The Boston hotel's receptionist checks the system repeatedly. There's only one room on the reservation.
Adrian：“We need two separate rooms, please. Another hotel nearby would be fine.”
Narrator：The duty manager starts making calls. The client representative hands you two luggage tags.
Narrator：Rain lashes the revolving doors, and traffic across the city starts to slow.
Narrator：The receptionist lays out two separate stacks of key cards. The glass reflects two people finally away from the office.
⟦FREE⟧


# SCENE｜Hotel Lobby
⟦BG|office_c06s02|Hotel Lobby⟧
Narrator：Two cups of hot tea sit by the lobby sofa. Another hotel finally calls back.
Adrian：“I did think about seeing you again after Saturday.”
Narrator：He slides the new room confirmation toward you without moving closer.
Adrian：“But what I really want to know is whether you'd still want to see me when you don't need anyone to do anything for you.”
Narrator：His brief smile is exactly the one you remember from the terrace, and then it's gone.
Adrian：“I saw a silver jewelry shop at the airport and almost went inside. Then I remembered I'd already given your earring back.”
⟦FREE⟧


# SCENE｜Hotel Café in the Morning
⟦BG|office_c06s03|Hotel Café in the Morning⟧
Narrator：The following morning, the client representative enthusiastically shows you a shared album from the company's event.
Client Representative：“I already sent this one to Martin. You two look like a great team.”
Narrator：On the screen is an old group photograph from the New York reception, incorrectly labeled as having been taken last night.
Narrator：An ordinary moment can become an entirely different story in the wrong hands.
Narrator：The unread count in the partners' group chat jumps to nine.
⟦SET|office_c06_seen⟧


# CHOICE｜How will you respond to the misleading photograph?
#### A｜Correct the photograph's context with the client and leave a written record
Narrator：The client receives a correction to the date. The original email enters the investigation record.
⟦OPT|A|set:office_c06_A⟧
#### B｜Request its removal without disclosing private details for now
Narrator：The client receives a removal request. Investigators independently verify the screenshot.
⟦OPT|B|set:office_c06_B⟧
#·
Narrator：The screenshot has already reached the partners' group chat.


# CHAPTER 7｜Someone Wants You to Fall in Love
⟦GOAL|Decide how much of your private life to disclose|Decide how much of your private life to disclose⟧
⟦DONE|flag|office_c07_seen|Discover the key fact|Narrator：The device number points to the printer used by Martin's assistant.⟧
⟦DONE|say|Express an intention to authorize an independent review of only the necessary private records or decline to disclose intimate content and use travel and HR records instead|Protect your privacy|Narrator：The device number points to the printer used by Martin's assistant. You can explain how you want to proceed.⟧

# SCENE｜Company Hearing Room
⟦BG|office_c07s01|Company Hearing Room⟧
⟦IF|office_c06_A⟧
Narrator：The client received the corrected photograph date, and the original email is on file.
⟦ELSE⟧
Narrator：The client received the removal request. Investigators continue verifying the screenshot independently.
⟦/IF⟧
Narrator：The glass door closes, and an independent investigator reads out the anonymous complaint.
Investigator：“The allegation is that project opportunities were exchanged for personal involvement. No conclusion has been reached.”
Narrator：Martin isn't named as the complainant, but the attachments are unusually well organized.
Narrator：Adrian's performance review and Saturday's photograph appear on the same slide.
Narrator：Your kiss is magnified until strangers can examine it. The night you thought belonged only to the two of you has become evidence.
⟦FREE⟧


# SCENE｜Workstation
⟦BG|office_c07s02|Workstation⟧
⟦IF|office_c01_A⟧
Narrator：The investigator retrieves the original timeline filed on Monday, ruling out the claim that you met after Adrian joined the company.
⟦ELSE⟧
Narrator：The investigator requests independent timestamps from email services and HR. The gap in the original record still needs verification.
⟦/IF⟧
Narrator：The monitor displays the email timestamps alongside the date Adrian signed his employment contract.
Investigation Assistant：“The encounter before his start date and later project assignments are separate matters to verify.”
Narrator：She highlights only the relevant time periods and removes private content from the preview.
Narrator：A print log is clipped to the back. A device number appears in its bottom corner.
Narrator：A staple binds his start date to your pitch records, as if time itself had been edited.
⟦FREE⟧


# SCENE｜Empty Conference Room
⟦BG|office_c07s03|Empty Conference Room⟧
Narrator：Adrian pulls a chair to the far end of the table.
Adrian：“I'll submit my records. Your privacy is yours to decide.”
Narrator：The assistant compares device logs and circles the printer ID on the complaint attachments.
Adrian：“I've been falsely accused before. I won't ask you to trust me just because you like me.”
Narrator：The printer is registered on the floor where Martin's assistant works.
⟦SET|office_c07_seen⟧


# CHOICE｜How much of your private life are you willing to disclose?
#### A｜Authorize an independent review of only the necessary private records
Narrator：Only essential extracts are authorized for confidential review. All other private material stays private.
⟦OPT|A|set:office_c07_A⟧
#### B｜Decline to disclose intimate content and use travel and HR records instead
Narrator：The investigator uses travel records and independent HR documents in place of private correspondence.
⟦OPT|B|set:office_c07_B⟧
#·
Narrator：The device number points to the printer used by Martin's assistant.


# CHAPTER 8｜You Thought He Was Protecting You
⟦GOAL|Understand why he wants to leave your team|Understand why he wants to leave your team⟧
⟦DONE|flag|office_c08_seen|Discover the key fact|Narrator：His lawyer says he'd already written your name in his original application.⟧
⟦DONE|say|Express an intention to ask directly about his motive for joining the company and request evidence or take time apart and have lawyers deliver all relevant materials|Ask why he joined|Narrator：His lawyer says he'd already written your name in his original application. You can explain how you want to proceed.⟧

# SCENE｜Rooftop
⟦BG|office_c08s01|Rooftop⟧
⟦IF|office_c07_A⟧
Narrator：Only essential extracts have been authorized for confidential review; other private material remains undisclosed.
⟦ELSE⟧
Narrator：The investigator is relying on travel records and independent HR documents instead of private correspondence.
⟦/IF⟧
Narrator：The wind is strong. A transparent folder holds Adrian's transfer request down.
Adrian：“I'd rather lose this project than let anyone use our relationship as leverage.”
Narrator：He presses down the edge of the folder as he waits for HR to confirm the appointment.
Narrator：An incoming call from his lawyer is silenced, but the screen stays lit for a few seconds.
Adrian：“The last thing I want is for you to think of me one day and remember only what you lost because of me.”
⟦FREE⟧


# SCENE｜HR Office
⟦BG|office_c08s02|HR Office⟧
⟦IF|office_c05_A⟧
Narrator：HR confirms that project assessment has already been reassigned. The transfer concerns Adrian alone.
⟦ELSE⟧
Narrator：HR confirms you still lead the project. Private arrangements remain on hold.
⟦/IF⟧
Narrator：A new project organization chart hangs on the wall.
HR Manager：“The independent team can take him, or he can pursue external opportunities. Neither involves your assessment authority.”
Narrator：She places the two process documents apart.
Narrator：A lawyer's appointment card addressed to Adrian is tucked into the folder.
Narrator：He puts his own future on paper without making a single demand beside your name.
⟦FREE⟧


# SCENE｜Neighborhood Bookshop
⟦BG|office_c08s03|Neighborhood Bookshop⟧
Narrator：Beside a poster for a bookshop event, Adrian and his lawyer review a file from the old case.
Lawyer：“You mentioned her in your initial application. You need to explain that today.”
Narrator：Adrian closes the folder, stopping the conversation from continuing in public.
Narrator：The appointment card stands out between the shelves. He seems ready to discuss something even harder to confess than the affair.
Narrator：He places the meeting room reservation on the table and waits for your decision.
⟦SET|office_c08_seen⟧


# CHOICE｜How will you respond to what you've overheard?
#### A｜Ask directly about his motive for joining the company and request evidence
Narrator：Adrian agrees to explain his original application and attend the meeting with counsel in person.
⟦OPT|A|set:office_c08_A⟧
#### B｜Take time apart and have lawyers deliver all relevant materials
Narrator：The private meeting is canceled. Counsel arranges the transfer of documents and keeps written communication available.
⟦OPT|B|set:office_c08_B⟧
#·
Narrator：His lawyer says he'd already written your name in his original application.


# CHAPTER 9｜You Were His Original Target
⟦GOAL|Decide whether to trust him after learning his motive|Decide whether to trust him after learning his motive⟧
⟦DONE|flag|office_c09_seen|Discover the key fact|Narrator：The account that created the old attachment belongs to Rachel.⟧
⟦DONE|say|Express an intention to continue verifying the evidence while keeping communication open or stop personal contact and let third parties handle the investigation|Decide on contact|Narrator：The account that created the old attachment belongs to Rachel. You can explain how you want to proceed.⟧

# SCENE｜Lawyer's Meeting Room
⟦BG|office_c09s01|Lawyer's Meeting Room⟧
⟦IF|office_c08_A⟧
Narrator：Adrian has agreed to explain his application and attend the meeting with counsel in person.
⟦ELSE⟧
Narrator：The private meeting has been canceled. Counsel is arranging document delivery and written responses.
⟦/IF⟧
Narrator：His job application and the old case file are spread across the table.
Adrian：“I applied here to find out who was responsible for that signed document.”
Narrator：He looks at you, his voice much lower than when you first met.
Adrian：“I didn't arrange that reception. But I know how hard that is to believe now.”
Adrian：“The worst part is, by the time I realized I truly cared about you, I already owed you an explanation.”
Adrian：“I did come here looking for a name. I never expected the person behind it to matter enough to hurt this much.”
⟦FREE⟧


# SCENE｜Archive Repository
⟦BG|office_c09s02|Archive Repository⟧
Narrator：The archivist opens two separate timestamp records.
Archivist：“The résumé was submitted three months ago. The reception invitation came from a different event company.”
Narrator：The records establish the sequence of events, but they cannot prove what was going through his mind.
Narrator：Adrian asks for the original copies to be given to the independent investigator.
Narrator：Three months separate the dates. One explains why he came; the other cannot explain why you fell for each other.
⟦FREE⟧


# SCENE｜Riverside
⟦BG|office_c09s03|Riverside⟧
Narrator：Wind catches the folder as he sets it at the other end of the bench.
Adrian：“You can have your lawyer contact me. Or you can ask me yourself whenever you're ready.”
Narrator：He stays where he is, without moving closer.
Narrator：The wind lifts his coat. He doesn't follow you or ask you to forgive him.
Narrator：A message arrives from the investigator: the account that created the old attachment is registered to Rachel.
⟦SET|office_c09_seen⟧


# CHOICE｜Can you trust him now that you know why he came?
#### A｜Continue verifying the evidence while keeping communication open
Narrator：Personal communication remains open, but all evidence goes through independent channels.
⟦OPT|A|set:office_c09_A⟧
#### B｜Stop personal contact and let third parties handle the investigation
Narrator：Personal contact is paused. Counsel will mediate further communication about the case.
⟦OPT|B|set:office_c09_B⟧
#·
Narrator：The account that created the old attachment belongs to Rachel.


# CHAPTER 10｜She Once Saved You
⟦GOAL|Face what your mentor concealed|Face what your mentor concealed⟧
⟦DONE|flag|office_c10_seen|Discover the key fact|Narrator：The backup also contains the email approving your promotion three years ago.⟧
⟦DONE|say|Express an intention to submit the evidence formally and preserve all original records or have outside counsel review the material before making accusations against Rachel|Handle the evidence|Narrator：The backup also contains the email approving your promotion three years ago. You can explain how you want to proceed.⟧

# SCENE｜Rachel's Office
⟦BG|office_c10s01|Rachel's Office⟧
⟦IF|office_c09_A⟧
Narrator：Personal communication remains open. All evidence continues to go through independent channels.
⟦ELSE⟧
Narrator：Personal contact is on hold, with lawyers handling investigation-related communication.
⟦/IF⟧
Narrator：Rachel's trophies are put away. An old client contract is the only thing left on her desk.
Rachel：“The client was about to cut the whole team. I did suppress a data leak investigation back then.”
Narrator：She admits she didn't verify every attachment page but denies replacing it herself.
Narrator：She gives the investigator a list of people authorized to use the company account.
Rachel：“I thought shielding a young woman from a scandal was helping her succeed. Now I see I put her right in the middle of it.”
⟦FREE⟧


# SCENE｜Former Client's Meeting Room
⟦BG|office_c10s02|Former Client's Meeting Room⟧
⟦IF|office_c02_A⟧
Narrator：The client’s shared credit record corroborates the original version.
⟦ELSE⟧
Narrator：Independent reviewers submit the version history they preserved. The investigation requires an additional verification step.
⟦/IF⟧
Narrator：The advertising poster from three years ago still hangs in the client's meeting room.
Former Client：“I remember this young man. His original draft was better than the final version.”
Narrator：He retrieves the timestamp of the unauthorized original draft from his email archive.
Narrator：Adrian waits for the client to authorize formal submission rather than reaching for the documents.
Narrator：When the client recognizes the draft, Adrian doesn't smile in triumph. For a moment, he seems unsure what to do with his hands.
⟦FREE⟧


# SCENE｜Public Library
⟦BG|office_c10s03|Public Library⟧
Narrator：At a public research table, the independent backup histories finally line up.
Narrator：The original draft predates the document you signed by three weeks.
Adrian：“This proves your signature doesn't mean you saw the original draft.”
Narrator：Your promotion email was cause for celebration three years ago. Now it looks like a bill that has finally come due.
Narrator：Another email is titled with the approval of your promotion.
⟦SET|office_c10_seen⟧


# CHOICE｜How will you handle the evidence involving your mentor?
#### A｜Submit the evidence formally and preserve all original records
Narrator：The original material enters the formal case file. Rachel is given an opportunity to make a statement.
⟦OPT|A|set:office_c10_A⟧
#### B｜Have outside counsel review the material before making accusations against Rachel
Narrator：Outside counsel receives the material for verification. No one is publicly accused yet.
⟦OPT|B|set:office_c10_B⟧
#·
Narrator：The backup also contains the email approving your promotion three years ago.


# CHAPTER 11｜The Name You Most Want to Protect
⟦GOAL|Decide how to tell the truth at the hearing|Decide how to tell the truth at the hearing⟧
⟦DONE|flag|office_c11_seen|Discover the key fact|Narrator：A former employee is willing to testify on condition of confidentiality.⟧
⟦DONE|say|Express an intention to voluntarily disclose your oversight and submit the complete evidence or challenge the evidence before deciding whether to disclose voluntarily, preserving all materials|Choose your testimony|Narrator：A former employee is willing to testify on condition of confidentiality. You can explain how you want to proceed.⟧

# SCENE｜Hearing Room
⟦BG|office_c11s01|Hearing Room⟧
⟦IF|office_c10_A⟧
Narrator：The original materials are in the formal case file, and Rachel will have a chance to make a statement.
⟦ELSE⟧
Narrator：Outside counsel is reviewing the evidence before anyone is publicly accused.
⟦/IF⟧
Narrator：The secretary takes away the notice for the original partnership vote.
Investigator：“The promotion approval and project filing occurred close together. We need to establish responsibility separately.”
Narrator：Martin sits at the far end of the table without saying a word.
Narrator：Your name and Adrian's old case number appear together on the whiteboard.
Narrator：The investigator pauses after writing the two names. This hearing is no longer just about your private lives.
⟦FREE⟧


# SCENE｜Empty Office
⟦BG|office_c11s02|Empty Office⟧
⟦IF|office_c09_A⟧
Narrator：Independent counsel confirms personal contact is permitted, but evidence must not be submitted through private conversations.
⟦ELSE⟧
Narrator：Counsel takes over communications. Private invitations are canceled, and further statements can be made in writing.
⟦/IF⟧
Narrator：Adrian takes his books off the shelf.
Adrian：“There won't be a single page missing from the evidence just because I care about you.”
Narrator：He seals his statement in an envelope and leaves the contact details for independent counsel.
Adrian：“And I won't sign off on any decision for you.”
Adrian：“I'll be hurt if you never want to see me again. But that won't change my testimony.”
Adrian：“Some things I want to tell only you. Others I need to say in front of everyone. This time I won't get them mixed up.”
⟦FREE⟧


# SCENE｜Law Office
⟦BG|office_c11s03|Law Office⟧
Narrator：Two different colored tabs mark the documents in the lawyer's office.
Lawyer：“One is the original you signed. The other is the substituted attachment. We must preserve both.”
Narrator：She explains the different procedures for voluntarily disclosing an oversight and challenging the evidence first.
Narrator：The lawyer lays the versions side by side. They look identical, but their consequences could be completely different.
Narrator：An encrypted email arrives. A former employee will testify if their identity is kept confidential.
⟦SET|office_c11_seen⟧


# CHOICE｜How will you protect your name without concealing the facts?
#### A｜Voluntarily disclose your oversight and submit the complete evidence
Narrator：Your voluntary statement enters the case file. The signing oversight and document alteration are recorded separately.
⟦OPT|A|set:office_c11_A⟧
#### B｜Challenge the evidence before deciding whether to disclose voluntarily, preserving all materials
Narrator：Counsel registers the challenge and secures the complete original evidence.
⟦OPT|B|set:office_c11_B⟧
#·
Narrator：A former employee is willing to testify on condition of confidentiality.


# CHAPTER 12｜Isn't She Your Enemy?
⟦GOAL|Untangle responsibility and betrayal|Untangle responsibility and betrayal⟧
⟦DONE|flag|office_c12_seen|Discover the key fact|Narrator：Martin has an uncropped version of the hotel photograph.⟧
⟦DONE|say|Express an intention to support witness confidentiality and request a formal investigation or submit the email anonymously through counsel and postpone direct confrontation|Protect the witness|Narrator：Martin has an uncropped version of the hotel photograph. You can explain how you want to proceed.⟧

# SCENE｜Café
⟦BG|office_c12s01|Café⟧
⟦IF|office_c11_A⟧
Narrator：Your voluntary statement is in the case file, distinguishing the signing oversight from the document alteration.
⟦ELSE⟧
Narrator：Counsel has registered your challenge and secured the complete original evidence.
⟦/IF⟧
Narrator：In a quiet corner of the café, the witness hands over a printed email copy in the presence of counsel.
Witness：“Martin forwarded the version with the replacement page. Rachel later told me to stop looking into it.”
Narrator：The witness looks outside and confirms that the meeting record does not identify them publicly.
Narrator：The lawyer collects the material and arranges to verify the original server logs.
Narrator：After saying Martin's name, the witness's coffee cup taps softly against its saucer.
⟦FREE⟧


# SCENE｜Boardroom
⟦BG|office_c12s02|Boardroom⟧
Narrator：Martin slides the old project bonus sheet across the table for everyone to see.
Martin：“She got a promotion. Are we supposed to believe she knew nothing?”
Narrator：The independent investigator asks him to identify specific records proving that she knew.
Narrator：He abruptly changes the subject from bonuses to the private photograph.
Narrator：Martin places the photograph on the table with practiced ease, as if he's been waiting for this moment.
⟦FREE⟧


# SCENE｜HR Office
⟦BG|office_c12s03|HR Office⟧
Narrator：Rachel exports the complete correspondence from her archived email folder.
Rachel：“Back then, I thought keeping the client mattered more than establishing who was responsible.”
Narrator：She signs a statement accepting management responsibility without asking you to explain her actions.
Rachel：“I thought if I closed my eyes, it would all go away. I didn't realize someone else had spent three years waiting with his eyes wide open.”
Narrator：The investigator receives additional materials from Martin, including an uncropped hotel photograph.
⟦SET|office_c12_seen⟧


# CHOICE｜How will you handle the witness's new evidence?
#### A｜Support witness confidentiality and request a formal investigation
Narrator：The request for witness protection is submitted alongside the formal verification request.
⟦OPT|A|set:office_c12_A⟧
#### B｜Submit the email anonymously through counsel and postpone direct confrontation
Narrator：Counsel submits the email anonymously. The witness's name stays out of the public record.
⟦OPT|B|set:office_c12_B⟧
#·
Narrator：Martin has an uncropped version of the hotel photograph.


# CHAPTER 13｜The Third Person Cropped Out
⟦GOAL|Choose your next step after the truth comes out|Choose your next step after the truth comes out⟧
⟦DONE|flag|office_c13_seen|Discover the key fact|Narrator：The board asks you to decide between reinstatement and an outside position.⟧
⟦DONE|say|Express an intention to request correction of internal rumors and investigation of the leak or request the findings without circulating the private photograph further|Respond to findings|Narrator：The board asks you to decide between reinstatement and an outside position. You can explain how you want to proceed.⟧

# SCENE｜Investigation Room
⟦BG|office_c13s01|Investigation Room⟧
⟦IF|office_c12_A⟧
Narrator：The witness protection application and formal verification request have been submitted together.
⟦ELSE⟧
Narrator：Counsel has submitted the email anonymously, keeping the witness's name out of public materials.
⟦/IF⟧
Narrator：The photograph fills the screen. At its edge are the event photographer and two guests.
Investigator：“The original didn't show only two people, and it wasn't taken during the business trip.”
Narrator：Adrian closes his eyes briefly, then asks that access to the private photograph be restricted.
Narrator：The original event album links back to the New York reception.
Narrator：The uncropped photograph restores half the terrace and the surroundings that were cut out of the complaint attachment.
⟦FREE⟧


# SCENE｜Hotel Events Office
⟦BG|office_c13s02|Hotel Events Office⟧
Narrator：The photographer provides authorized originals and distribution records.
Photographer：“These photographs went only to the event organizer. I didn't send any anonymous emails.”
Narrator：Investigators compare internal forwarding timestamps with the cropped anonymous attachments.
Narrator：The original archive date differs from the date claimed in the complaint by several weeks.
Narrator：As the photographer scrolls through thumbnails, that endlessly dissected reception becomes an ordinary night full of real people again.
⟦FREE⟧


# SCENE｜Project Area
⟦BG|office_c13s03|Project Area⟧
Narrator：The noticeboard displays the investigation's interim findings and corrects the false timeline.
Rachel：“The board will offer a reinstatement plan. You can pursue an outside opportunity instead.”
Narrator：Adrian sorts his business cards at the independent team's desk.
Narrator：The offer on your screen isn't tied to anyone else's name. For once, the leverage belongs entirely to you.
Narrator：A job offer from another company has arrived in your inbox.
⟦SET|office_c13_seen⟧


# CHOICE｜How will you respond now that the truth is coming out?
#### A｜Request correction of internal rumors and investigation of the leak
Narrator：The investigator logs your request to correct the rumors and investigate the leak.
⟦OPT|A|set:office_c13_A⟧
#### B｜Request the findings without circulating the private photograph further
Narrator：The findings are limited to necessary recipients. The private photograph will not be circulated more widely.
⟦OPT|B|set:office_c13_B⟧
#·
Narrator：The board asks you to decide between reinstatement and an outside position.


# CHAPTER 14｜You Don't Owe Him a Love Story
⟦GOAL|Decide whether to get to know him again|Decide whether to get to know him again⟧
⟦DONE|flag|office_c14_seen|Discover the key fact|Narrator：His new job starts in two weeks.⟧
⟦DONE|say|Express an intention to explore a relationship once direct reporting and conflicts of interest are resolved or keep your distance and prioritize your career or rebuilding trust|Consider a fresh start|Narrator：His new job starts in two weeks. You can explain how you want to proceed.⟧

# SCENE｜New Project Area
⟦BG|office_c14s01|New Project Area⟧
⟦IF|office_c13_A⟧
Narrator：The investigator has logged your request to correct the rumors and investigate the leak.
⟦ELSE⟧
Narrator：The findings are limited to necessary recipients. The photograph will not be circulated more widely.
⟦/IF⟧
Narrator：The first proposal in the new project area restores every original author's credit.
Investigator：“The credit on the old project has been corrected. Management accountability will be handled separately.”
Narrator：Adrian signs for the public correction notice. His fingertip lingers beside his own name.
Narrator：He folds a printed job offer and slips it into his pocket.
Narrator：His credit has finally been restored after three years. He stares at his name for a long time without turning the page.
⟦FREE⟧


# SCENE｜Restaurant
⟦BG|office_c14s02|Restaurant⟧
⟦IF|office_c11_A⟧
Narrator：Your voluntary statement is part of the findings, with your management oversight addressed separately.
⟦ELSE⟧
Narrator：The scope of the signed document is established after the evidentiary review. Challenging the evidence is not treated as concealment.
⟦/IF⟧
Narrator：The restaurant's warm lighting feels almost unreal. He sits across from you with a formal apology letter from the industry.
Adrian：“I thought getting this letter would make me incredibly happy.”
Narrator：He puts an out-of-town job offer on the table and explains he's still considering it.
Adrian：“You don't owe me anything. Not even a relationship.”
Adrian：“I took your number out of my work contacts. I hope one day it can stay under personal.”
Adrian：“I've imagined starting over so many times. If I'd told you my surname that night, would you still have talked to me until morning?”
⟦FREE⟧


# SCENE｜Outside the Apartment Building
⟦BG|office_c14s03|Outside the Apartment Building⟧
Narrator：The entrance light is on. He stops at the bottom of the steps.
Adrian：“If we go on, it won't be as boss and employee.”
Narrator：He puts his hands back in his pockets without turning goodbye into a demand for an answer.
Narrator：The lobby light flickers on and off. He doesn't use the farewell to ask for a hug. The last word is yours.
Narrator：The offer lists a start date two weeks from now.
⟦SET|office_c14_seen⟧


# CHOICE｜Would you like to get to know him again?
#### A｜Explore a relationship once direct reporting and conflicts of interest are resolved
Narrator：Private invitations become available only after the direct reporting relationship ends.
⟦OPT|A|set:office_c14_A⟧
#### B｜Keep your distance and prioritize your career or rebuilding trust
Narrator：Private invitations remain on hold. Career arrangements proceed independently.
⟦OPT|B|set:office_c14_B⟧
#·
Narrator：His new job starts in two weeks.


# CHAPTER 15｜The Last Time He Calls You Boss
⟦GOAL|Say goodbye or leave a door open|Say goodbye or leave a door open⟧
⟦DONE|flag|office_c15_seen|Discover the key fact|Narrator：At dawn, he will depart for his new workplace.⟧
⟦DONE|say|Express an intention to express a wish for an independent relationship, public or private or decline a relationship or agree to spend time apart|Decide on goodbye|Narrator：At dawn, he will depart for his new workplace. You can explain how you want to proceed.⟧

# SCENE｜Office
⟦BG|office_c15s01|Office⟧
⟦IF|office_c14_A⟧
Narrator：Private invitations are possible only after the direct reporting relationship ends.
⟦ELSE⟧
Narrator：Private invitations remain paused, and career arrangements continue independently.
⟦/IF⟧
Narrator：The new door plaque is still wrapped. Handover and reinstatement papers sit in separate folders.
Rachel：“This time, you sign your own career decision. It isn't tied to whether anyone else stays or leaves.”
Narrator：The project secretary delivers the final independent contribution record.
Narrator：Adrian's former desk now holds another team's filing shelves.
Narrator：The desks where you used to catch each other's eyes through glass no longer belong to you. The little routine you shared still seems to linger in the air.
⟦FREE⟧


# SCENE｜Station Coffee Shop
⟦BG|office_c15s02|Station Coffee Shop⟧
Narrator：The electronic board scrolls through departures for other cities.
Adrian：“I can handle two cities. I can also accept that you don't want to start anything right now.”
Narrator：He opens his work calendar, leaving unmarked space between appointments.
Narrator：He doesn't fill in any dates for you.
Adrian：“I can buy a ticket for next time. I can't decide for you whether there'll be a next time.”
⟦FREE⟧


# SCENE｜Riverside at Night
⟦BG|office_c15s03|Riverside at Night⟧
Narrator：City lights ripple across the river. The streets are as busy as they were that night.
Adrian：“I'm asking you one last time, without any job title attached.”
Narrator：He places a personal card with no company letterhead on the bench.
Narrator：Traffic hums in the distance. He has made his own choice; the rest is yours.
Narrator：A reminder for the first morning train lights up his phone.
⟦SET|office_c15_seen⟧


# CHOICE｜Is this goodbye, or do you want to leave a door open?
#### A｜Express a wish for an independent relationship, public or private
Narrator：Your intention to pursue a personal relationship is established. The location and pace remain mutual decisions.
⟦OPT|A|set:office_c15_A⟧
#### B｜Decline a relationship or agree to spend time apart
Narrator：The farewell or pause is acknowledged. Any future contact requires renewed agreement.
⟦OPT|B|set:office_c15_B⟧
#·
Narrator：At dawn, he will depart for his new workplace.


# CHAPTER 16｜This Time, No Secrets
⟦GOAL|Choose a future no longer defined by secrets|Choose a future no longer defined by secrets⟧
⟦DONE|flag|office_c16_seen|Discover the key fact|Narrator：Your new life will no longer be defined by that photograph.⟧
⟦DONE|say|Confirm a mutually desired, independent romantic commitment, or choose to pause, say goodbye, or remain friends|Choose your future|Narrator：Your new life will no longer be defined by that photograph. You can explain how you want to proceed.⟧

# SCENE｜New Workplace
⟦BG|office_c16s01|New Workplace⟧
⟦IF|office_c15_A⟧
Narrator：Your intention to pursue a personal relationship is established. The location and pace remain mutual decisions.
⟦ELSE⟧
Narrator：The farewell or pause is acknowledged. Any further contact requires renewed agreement.
⟦/IF⟧
Narrator：A credit correction notice and your career arrangements are filed separately on the new desk.
Narrator：The investigation's outcome no longer depends on whether you and Adrian are in love.
Narrator：A colleague hands you a new project file, with every contributor clearly credited on the first page.
Narrator：The city carries on outside the window, as busy as it was three years ago.
Narrator：On this new workday, you have more than a creative director's business card. You have the reputation you fought to restore.
⟦FREE⟧


# SCENE｜Reception Terrace
⟦BG|office_c16s02|Reception Terrace⟧
Narrator：String lights glow again on the hotel terrace. Guests gradually leave as the event ends.
Adrian：“When I met you, I had no idea how much would happen afterward.”
Narrator：He stands at a comfortable distance, holding two unopened cans of sparkling water.
Adrian：“This time, we both know who the other person is.”
Adrian：“Last time we only exchanged first names. If you'd like, I can introduce myself properly this time.”
⟦FREE⟧


# SCENE｜City at Dawn
⟦BG|office_c16s03|City at Dawn⟧
Narrator：Taxis pass through the morning streets, and the station announces the next train.
Adrian：“If we see each other again, I hope it's because you truly want to.”
Narrator：He gathers his luggage, leaving the decision with you.
Narrator：Morning light reaches the street corner. No one can put your relationship on a performance review anymore.
Narrator：There is no signature page, no HR form, and no work email you have to answer.
⟦SET|office_c16_seen⟧


# CHOICE｜What kind of life do you want now?
#### A｜Mutually agree to date in the same city after conflicts of interest are resolved and work locations align
Narrator：Months later, two tickets to a weekend exhibition lie on the dining table. Adrian can finally ask you to dinner without going through your assistant. This time he is waiting for your answer, not a work email.
⟦OPT|A|set:office_c16_A⟧
#### B｜Mutually agree to try long-distance dating after direct reporting ends, with different work locations
Narrator：Outside the station’s glass doors, he waits with a ticket for the date you agreed on. This is not a business trip. Two independent calendars finally share a weekend.
⟦OPT|B|set:office_c16_B⟧
#### C｜Prefer to rebuild trust slowly, without a romantic commitment for now
Narrator：After a bookstore event, he leaves a reading list on the table. You can exchange contact details or simply take the list home. Trust does not have to return today.
⟦OPT|C|set:office_c16_C⟧
#### D｜End or decline the personal relationship
Narrator：The award notice for your new project credits the entire team accurately. Adrian sends a brief congratulations through an authorized professional channel, without a private invitation. Your name needs no romance to validate it.
⟦OPT|D|set:office_c16_D⟧
#·
Narrator：Your new life will no longer be defined by that photograph.
