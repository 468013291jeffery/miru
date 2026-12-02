# CHAPTER 1｜A Wedding Invitation and a Stranger
⟦GOAL|Decide whether to accept another Friday|Decide whether to accept another Friday⟧
⟦DONE|flag|friday_c01_seen|Discover the key fact|Narrator：The firm on his business card reminds you of the hospital construction notice.⟧
⟦DONE|say|Express an intention to accept one Friday invitation and exchange personal contact information or decline or postpone personal invitations|Answer his invitation|Narrator：You can explain how you feel, or ask for more time.⟧

# SCENE｜Hospital Locker Room
⟦BG|friday_c01s01|Hospital Locker Room⟧
⟦TIME|19:10⟧
Narrator：Your shift is over and you've handed off your patients, but you're still wearing the shoes you've been standing in all day.
Narrator：A digital wedding invitation appears on your phone. On the cover are your ex-husband and his new partner.
Narrator：His personal message reads: I hope you find your own happiness, too.
Narrator：The sandwich you bought at noon remains unopened in your locker.
Narrator：Restaurant signs light up outside. For once, you don't have another shift to cover.
Narrator：Your ex is wearing the watch you helped him choose. The photograph was taken in a home you've never visited.
⟦FREE⟧


# SCENE｜Neighborhood Restaurant
⟦BG|friday_c01s02|Neighborhood Restaurant⟧
⟦TIME|20:00⟧
Narrator：You've just sat at the last free window table when the waiter looks anxiously toward the entrance.
Daniel：“That's my reservation. But please, stay seated. I can eat at the bar.”
Narrator：The man wears a navy sweater, with a little gray at his temples and a book of architectural sketches under his arm.
Narrator：The waiter finds a spare chair. The stranger asks if he may join you, making it easy to decline.
Daniel：“Tonight I just want a hot meal and a break from being useful. How about you?”
Narrator：He doesn't ask why you're alone or pry into the invitation on your phone.
Daniel：“If you'd rather eat in peace, I'm excellent at keeping quiet. Probably the only service an architect won't bill you for.”
⟦FREE⟧


# SCENE｜Restaurant Entrance
⟦BG|friday_c01s03|Restaurant Entrance⟧
⟦TIME|21:35⟧
Narrator：The rain has stopped, leaving the restaurant sign reflected in the wet sidewalk.
Daniel：“I'm here every Friday. Eight weeks from now, I might not be in this city anymore.”
Narrator：He takes a business card bearing his firm's name out of his sketchbook.
Daniel：“If tonight felt good, we could meet again next week. No obligation to show up.”
Narrator：He sets the card on the narrow table by the door rather than pressing it into your hand.
Narrator：On the back of the card, he's written the restaurant's Friday hours, without reserving anything in your name.
Narrator：The firm printed at the bottom matches the name you've seen on the hospital's new building notice.
⟦SET|friday_c01_seen⟧


# CHOICE｜Would you like to see Daniel again?
#### A｜Accept one Friday invitation and exchange personal contact information
Narrator：Personal contact is established. Any further invitation still requires mutual confirmation.
⟦OPT|A|set:friday_c01_A⟧
#### B｜Decline or postpone personal invitations
Narrator：Only public exhibition information remains available, without an agreement to stay in personal contact.
⟦OPT|B|set:friday_c01_B⟧
#·
Narrator：The firm on his business card reminds you of the hospital construction notice.

# CHAPTER 2｜So You Know Who I Am
⟦GOAL|Find out what his former relationship means|Find out what his former relationship means⟧
⟦DONE|flag|friday_c02_seen|Discover the key fact|Narrator：Elise is also named in the public partnership announcement for the Chicago project.⟧
⟦DONE|say|Express an intention to keep work communication formal and allow personal meetings or pause personal contact and communicate only through formal channels|Set contact boundaries|Narrator：You can explain how you feel, or ask for more time.⟧

# SCENE｜Hospital Public Display
⟦BG|friday_c02s01|Hospital Public Display⟧
⟦TIME|08:30⟧
⟦IF|friday_c01_A⟧
Narrator：You've exchanged contact details, but neither of you has promised another meeting.
⟦ELSE⟧
Narrator：You didn't accept a personal invitation. Today's public display requires no contact with Daniel.
⟦/IF⟧
Narrator：On Monday morning, renderings of the hospital's new building rotate on the entrance screen.
Narrator：The design is credited to Daniel Hayes Architects.
Narrator：You remember submitting feedback three weeks ago about a problem with the post-operative transport route.
Narrator：The screen switches to the revised floor plan. The corridor you criticized has been significantly changed.
Narrator：A public exhibition notice lists the time for a meet-the-architect session.
Narrator：The name on the display gives your stranger a very inconvenient identity.
⟦FREE⟧


# SCENE｜Architecture Exhibition
⟦BG|friday_c02s02|Architecture Exhibition⟧
⟦TIME|18:50⟧
Narrator：Daniel answers visitors' questions beside a six-foot-long scale model.
Daniel：“Your feedback on the post-operative transport route was genuinely helpful.”
Narrator：He places the publicly available before-and-after plans on the display table.
Daniel：“I'd read your signed comments. But before Friday, I'd never met you in person.”
Narrator：Volunteers at the far end begin taking down posters. The model remains illuminated.
Daniel：“Your feedback belongs in the formal process. Dinner is a different matter.”
Daniel：“On Friday I was thinking about what you ordered. On Monday I was reading your criticism of my design. Honestly, the second was harder to forget.”
⟦FREE⟧


# SCENE｜Bookshop Café
⟦BG|friday_c02s03|Bookshop Café⟧
⟦TIME|19:40⟧
Narrator：Two cups of coffee sit beside the shelves when a work email lights up Daniel's phone.
Narrator：He turns the screen toward himself, checks it, then slides a public portfolio onto the table.
Daniel：“I haven't decided about the Chicago partnership. Eight weeks is their deadline for my answer.”
Narrator：Two names are printed on the cover: Daniel Hayes and Elise Warren.
Daniel：“She's my business partner. And my former fiancée.”
Narrator：He pauses after saying former fiancée. Someone passes the window with a stroller, and the café music changes.
Narrator：He doesn't look away, giving you time to absorb his unexpected answer.
⟦SET|friday_c02_seen⟧


# CHOICE｜How should you separate professional feedback and personal contact?
#### A｜Keep work communication formal and allow personal meetings
Narrator：Professional feedback remains in the formal system; Friday meetings require separate mutual agreement.
⟦OPT|A|set:friday_c02_A⟧
#### B｜Pause personal contact and communicate only through formal channels
Narrator：No new private invitations are made. Public events and formal communication remain available.
⟦OPT|B|set:friday_c02_B⟧
#·
Narrator：Elise is also named in the public partnership announcement for the Chicago project.

# CHAPTER 3｜Eight Fridays
⟦GOAL|Face the eight-Friday deadline|Face the eight-Friday deadline⟧
⟦DONE|flag|friday_c03_seen|Discover the key fact|Narrator：The agreement includes a requirement to sell the local studio.⟧
⟦DONE|say|Express an intention to accept a time-limited dating arrangement that can be renegotiated or reject a countdown relationship and remain friends|Define the arrangement|Narrator：The agreement includes a requirement to sell the local studio. You can explain how you want to proceed.⟧

# SCENE｜Friday Community Cooking Class
⟦BG|friday_c03s01|Friday Community Cooking Class⟧
⟦IF|friday_c02_A⟧
Narrator：Project feedback remains in formal channels, and personal invitations still require agreement.
⟦ELSE⟧
Narrator：Personal involvement is on hold. Attending a public class does not restart dating.
⟦/IF⟧
Narrator：In the community kitchen, Daniel stares at a scorched pan, tomato sauce splattered across his apron.
Daniel：“I can design a twelve-story building, but apparently I can't manage two pans at once.”
Narrator：He leaves the good dish on the communal table, laughing a little sheepishly.
Narrator：The instructor rings the end-of-class bell and hands out two recipes to the participants.
Daniel：“Don't tell anyone, but the only thing I got right today was choosing the same class as you.”
Daniel：“I sneaked a taste of yours. If there's a next time, would you consider rescuing my dinner?”
⟦FREE⟧


# SCENE｜Riverside Walk
⟦BG|friday_c03s02|Riverside Walk⟧
⟦IF|friday_c01_A⟧
Narrator：The class invitation was sent to the contact details you exchanged. Attendance remains your choice.
⟦ELSE⟧
Narrator：The class is a public exhibition event, without a personal invitation or unauthorized message.
⟦/IF⟧
Narrator：A gust flips over the recipe sheet. He reaches out to hold the corner down.
Daniel：“I almost got married five years ago. Elise was my fiancée, and she's still my business partner.”
Narrator：He looks at the lights across the water, taking a while to continue.
Daniel：“Strangely enough, we've worked better together since we split up.”
Narrator：His thumb rubs the seam of his paper cup as he mentions the wedding, though his voice is remarkably calm.
⟦FREE⟧


# SCENE｜Studio Entrance
⟦BG|friday_c03s03|Studio Entrance⟧
Narrator：The motion-sensor light comes on as Daniel receives an agreement from Elise.
Daniel：“Chicago wants an answer in eight weeks. That's where my eight Fridays come from.”
Narrator：He shows you the shareable timeline, keeping confidential business details to himself.
Narrator：Eight weeks stops being an offhand remark. There is a specific date on the document.
Narrator：Selling the local studio is marked as a requirement.
⟦SET|friday_c03_seen⟧


# CHOICE｜What kind of relationship are you comfortable with?
#### A｜Accept a time-limited dating arrangement that can be renegotiated
Narrator：Both agree invitations are possible within the limited period, while either may decline an individual meeting.
⟦OPT|A|set:friday_c03_A⟧
#### B｜Reject a countdown relationship and remain friends
Narrator：No romantic countdown is established. Public activities or an ordinary friendship remain possible.
⟦OPT|B|set:friday_c03_B⟧
#·
Narrator：The agreement includes a requirement to sell the local studio.


# CHAPTER 4｜She Knows a Side of Him You Don't
⟦GOAL|Decide whether his unresolved past is acceptable|Decide whether his unresolved past is acceptable⟧
⟦DONE|flag|friday_c04_seen|Discover the key fact|Narrator：Elise says Chicago is relying on the letter of intent he already signed.⟧
⟦DONE|say|Express an intention to ask about his former relationship and current boundaries or step away temporarily and ask him to resolve his business partnership first|Clarify his past|Narrator：Elise says Chicago is relying on the letter of intent he already signed. You can explain how you want to proceed.⟧

# SCENE｜Design Exhibition
⟦BG|friday_c04s01|Design Exhibition⟧
⟦IF|friday_c03_A⟧
Narrator：Invitations are possible during the limited period, but either person may decline any meeting.
⟦ELSE⟧
Narrator：No romantic countdown has been established. Public events and ordinary friendship remain possible.
⟦/IF⟧
Narrator：A beautifully detailed two-story house model sits on display. Elise stands beside it.
Elise：“He drew the upstairs windows. I redesigned the kitchen. We were planning to live there, back then.”
Narrator：She turns the model halfway around, revealing two sets of tiny initials.
Narrator：Daniel's hand stops at the display label. He doesn't explain the engagement.
Narrator：The double bed and terrace still reflect their shared plans. You can see a marriage they never moved into.
⟦FREE⟧


# SCENE｜Public Café Area
⟦BG|friday_c04s02|Public Café Area⟧
Narrator：Elise spreads out the proposal to sell the studio.
Elise：“You can't sign a letter of intent and expect everyone to wait around while you change your mind.”
Daniel：“I'm comparing options. I'm not denying what we agreed to.”
Narrator：Her coffee has gone cold, and the papers are still open at the signature line.
Elise：“You always save the hardest thing to say for last, Daniel. You did it then, and you're doing it now.”
⟦FREE⟧


# SCENE｜Street
⟦BG|friday_c04s03|Street⟧
Narrator：Daniel holds an unopened umbrella as you stand on the sidewalk.
Daniel：“I chose our future home without ever asking her where she wanted to live.”
Narrator：He looks down and gives a brief, humorless smile.
Narrator：Elise's message reminds him that the Chicago firm has reserved the position based on his signed letter of intent.
Daniel：“I don't want you guessing where you fit into a past I haven't sorted out.”
Daniel：“I like being with you because I don't have to act as though I have everything figured out.”
⟦SET|friday_c04_seen⟧


# CHOICE｜What do you need before moving forward?
#### A｜Ask about his former relationship and current boundaries
Narrator：Daniel agrees to clarify the distinction between his former engagement and their business partnership.
⟦OPT|A|set:friday_c04_A⟧
#### B｜Step away temporarily and ask him to resolve his business partnership first
Narrator：Private contact is paused. The partners handle the remaining business matters themselves.
⟦OPT|B|set:friday_c04_B⟧
#·
Narrator：Elise says Chicago is relying on the letter of intent he already signed.


# CHAPTER 5｜He Has Not Promised You a Future
⟦GOAL|Decide whether you want to wait for his answer|Decide whether you want to wait for his answer⟧
⟦DONE|flag|friday_c05_seen|Discover the key fact|Narrator：The proposed move-in date falls just after the eighth Friday.⟧
⟦DONE|say|Express an intention to continue dating but ask him to be open about future plans or decline greater intimacy until his plans become clear|Decide whether to wait|Narrator：The proposed move-in date falls just after the eighth Friday. You can explain how you want to proceed.⟧

# SCENE｜Friday Market
⟦BG|friday_c05s01|Friday Market⟧
⟦IF|friday_c04_A⟧
Narrator：Daniel has agreed to explain the boundaries between his former engagement and the business partnership.
⟦ELSE⟧
Narrator：Private contact is on hold while the partners handle their remaining business matters.
⟦/IF⟧
Narrator：Oranges are piled high at the Friday market. Daniel holds two recipe cards.
Daniel：“No following my plan today. You can choose the menu, or we can buy nothing at all.”
Narrator：A florist moves the last bunch of lisianthus beneath the awning.
Narrator：Daniel puts down his shopping basket and waits to see whether you want to keep browsing.
Daniel：“You're probably used to the smell of disinfectant. None of that here today. Just slightly burnt bread.”
⟦FREE⟧


# SCENE｜Shared Apartment Terrace
⟦BG|friday_c05s02|Shared Apartment Terrace⟧
Narrator：A few rosemary pots have been knocked crooked by the wind.
Narrator：Daniel takes a scarf from a paper bag. You left it on a public seat the last time you were here.
Daniel：“I live upstairs. If you'd ever like to see how I live, we can do that another day. It's fine if you don't.”
Narrator：He clips his keys back to his belt and stays outside the shared entrance.
Narrator：He's folded the scarf neatly, without undoing the little crooked knot you left in it.
Narrator：His keys jingle softly. He doesn't hand them over, which almost makes you wonder whose they used to be.
⟦FREE⟧


# SCENE｜Building Lobby
⟦BG|friday_c05s03|Building Lobby⟧
Narrator：A courier asks Daniel to sign for a stiff envelope.
Narrator：He breaks the seal, revealing part of a proposed Chicago lease.
Daniel：“I haven't signed it. It's another possible route.”
Narrator：The lease date lines up exactly with the eighth Friday you discussed at the restaurant.
Narrator：The lease begins just after that eighth Friday.
⟦SET|friday_c05_seen⟧


# CHOICE｜How do you feel about getting closer now?
#### A｜Continue dating but ask him to be open about future plans
Narrator：Invitations remain possible. Daniel promises to disclose changes that affect your plans together in advance.
⟦OPT|A|set:friday_c05_A⟧
#### B｜Decline greater intimacy until his plans become clear
Narrator：Further private invitations are paused. His lease decision remains his responsibility.
⟦OPT|B|set:friday_c05_B⟧
#·
Narrator：The proposed move-in date falls just after the eighth Friday.


# CHAPTER 6｜I'm Not Your Patient
⟦GOAL|Tell him what you actually need|Tell him what you actually need⟧
⟦DONE|flag|friday_c06_seen|Discover the key fact|Narrator：The hospital project faces budget cuts, and the original proposal may be canceled.⟧
⟦DONE|say|Express an intention to explain how you want to be supported and allow him to adjust or pause regular dates and observe whether his behavior changes|Explain your needs|Narrator：The hospital project faces budget cuts, and the original proposal may be canceled. You can explain how you want to proceed.⟧

# SCENE｜Hospital Cafeteria
⟦BG|friday_c06s01|Hospital Cafeteria⟧
⟦IF|friday_c05_A⟧
Narrator：Invitations remain possible, and Daniel has promised to disclose schedule changes that affect your plans.
⟦ELSE⟧
Narrator：Further private invitations are paused. You aren't responsible for the lease decision.
⟦/IF⟧
Narrator：Lunch trays are still on the tables when your department head brings a notice about the new center.
Department Head：“We need clinical feedback on the post-operative transport route. You can submit written comments.”
Narrator：Several colleagues begin discussing the architect by name.
Narrator：An ambulance pulls away outside. The meeting is scheduled for three days from now.
Narrator：The wall clock reaches seven. Someone nearby talks about the weekend, and your phone has lit up three times already.
⟦FREE⟧


# SCENE｜Architecture Studio
⟦BG|friday_c06s02|Architecture Studio⟧
Narrator：After hearing about your schedule, Daniel opens his phone calendar.
Daniel：“You should get some rest on Friday. I was going to book somewhere outside the city.”
Narrator：He stops with his finger hovering over the booking page.
Daniel：“Wait. Am I making someone else's decision again?”
Daniel：“I seem to be very good at turning concern into a timetable. You don't have to live by mine.”
⟦FREE⟧


# SCENE｜Street Corner
⟦BG|friday_c06s03|Street Corner⟧
Narrator：A newsstand is closing for the evening as he closes the unsubmitted booking.
Daniel：“When I get nervous, I try to arrange everything.”
Narrator：He doesn't bring up the trip again. He puts his phone in his pocket.
Narrator：A deletion mark on the public notice covers the space he'd spent an entire afternoon explaining to you.
Narrator：The hospital's public announcement is updated: the new building budget has been cut, and the original design may be canceled.
⟦SET|friday_c06_seen⟧


# CHOICE｜What kind of care do you want from him?
#### A｜Explain how you want to be supported and allow him to adjust
Narrator：Daniel cancels the unconfirmed trip and will ask you before making another plan.
⟦OPT|A|set:friday_c06_A⟧
#### B｜Pause regular dates and observe whether his behavior changes
Narrator：Regular Friday dates are paused. Only necessary or agreed contact remains.
⟦OPT|B|set:friday_c06_B⟧
#·
Narrator：The hospital project faces budget cuts, and the original proposal may be canceled.


# CHAPTER 7｜We Can't Pretend It Doesn't Matter
⟦GOAL|Keep romance from compromising your judgment|Keep romance from compromising your judgment⟧
⟦DONE|flag|friday_c07_seen|Discover the key fact|Narrator：The firm's partners ask Daniel to withdraw from the local project.⟧
⟦DONE|say|Express an intention to disclose the necessary relationship information and recuse yourself from direct evaluation or pause personal contact while continuing independent clinical feedback|Separate work and love|Narrator：The firm's partners ask Daniel to withdraw from the local project. You can explain how you want to proceed.⟧

# SCENE｜Public Hospital Project Briefing
⟦BG|friday_c07s01|Public Hospital Project Briefing⟧
⟦IF|friday_c06_A⟧
Narrator：Daniel has canceled the unconfirmed trip and will consult you before making plans.
⟦ELSE⟧
Narrator：Regular Friday dates are paused, with contact limited to necessary or agreed communication.
⟦/IF⟧
Narrator：The post-operative transport corridor is highlighted red on the model.
Project Manager：“The revised proposal will be reviewed in light of the budget cuts. All feedback will go on record.”
Narrator：Daniel sits with the design team and doesn't initiate a personal conversation with you.
Narrator：Someone proposes removing a waiting area. Several clinical staff raise their hands.
Narrator：The hospital corridor you know so well has become a few lines on a plan. Daniel knows you may completely disagree.
⟦FREE⟧


# SCENE｜Independent Consultation Room
⟦BG|friday_c07s02|Independent Consultation Room⟧
⟦IF|friday_c02_A⟧
Narrator：Staff first check whether any personal relationship requires recusal. Clinical feedback remains welcome.
⟦ELSE⟧
Narrator：Records show that personal contact was paused. Clinical feedback is handled independently.
⟦/IF⟧
Narrator：A staff member provides separate forms for conflicts of interest and clinical feedback.
Staff Member：“You can submit your professional opinion without disclosing irrelevant details of your private life.”
Narrator：She explains options for recusing yourself from direct evaluation.
Narrator：The electronic record documents the procedure without awarding any design additional points.
Narrator：Only the rustling of pages breaks the silence. Last night's private conversation carries no special privilege through this door.
⟦FREE⟧


# SCENE｜Riverside
⟦BG|friday_c07s03|Riverside⟧
Narrator：The bench is wet. Daniel stands beside the walkway reading a message from his firm.
Daniel：“You don't have to change what you think is right for the sake of my work.”
Narrator：He switches off his screen, but his shoulders are visibly tense.
Daniel：“I like you. Wanting you to take my side at a meeting is a separate thing, and it needs to stay that way.”
Narrator：His partners ask him to step down as lead on the local project.
⟦SET|friday_c07_seen⟧


# CHOICE｜How will you handle the professional conflict?
#### A｜Disclose the necessary relationship information and recuse yourself from direct evaluation
Narrator：The necessary disclosure is filed, and independent staff take over direct evaluation.
⟦OPT|A|set:friday_c07_A⟧
#### B｜Pause personal contact while continuing independent clinical feedback
Narrator：Personal contact is paused. Clinical feedback continues through formal channels.
⟦OPT|B|set:friday_c07_B⟧
#·
Narrator：The firm's partners ask Daniel to withdraw from the local project.


# CHAPTER 8｜The Friday He Didn't Show
⟦GOAL|Decide how to respond to his absence|Decide how to respond to his absence⟧
⟦DONE|flag|friday_c08_seen|Discover the key fact|Narrator：His personal assets secure the debt.⟧
⟦DONE|say|Express an intention to ask for honest disclosure and a new commitment, allowing trust to be rebuilt or stop regular dates but allow one explanation|Respond to his absence|Narrator：His personal assets secure the debt. You can explain how you want to proceed.⟧

# SCENE｜Restaurant
⟦BG|friday_c08s01|Restaurant⟧
⟦IF|friday_c07_A⟧
Narrator：The necessary conflict disclosure is filed, and independent staff are handling direct evaluation.
⟦ELSE⟧
Narrator：Personal contact is on hold, but clinical feedback continues through formal channels.
⟦/IF⟧
Narrator：A waiter removes the second place setting from the reserved table.
Narrator：Daniel doesn't arrive at the agreed time or at the public event. There is only a cancellation notice.
Narrator：The notice offers no explanation, not even an alternative date.
Narrator：The lights near the entrance go out one by one. The cashier begins counting the day's receipts.
Narrator：The waiter passes the window table a third time and finally removes the untouched water glass.
⟦FREE⟧


# SCENE｜Public Exhibition Hall
⟦BG|friday_c08s02|Public Exhibition Hall⟧
Narrator：Elise is taking down one of the firm's exhibition boards.
Elise：“He's dealing with a credit renewal, not going on a date with me. You don't need to wonder about that.”
Narrator：She puts her own documents into her bag, without divulging private bank information.
Elise：“If he's ready to tell you what's really happening, let him do it himself.”
Elise：“He's exceptionally good at making everyone think things are fine. I've spent too many evenings waiting because of that.”
⟦FREE⟧


# SCENE｜Street Corner, the Next Day
⟦BG|friday_c08s03|Street Corner, the Next Day⟧
Narrator：A crease in Daniel's shirt cuff has gone unironed.
Daniel：“I canceled our plans without telling you why I was hiding.”
Narrator：He admits the firm is under financial pressure. He doesn't ask you for forgiveness or money.
Daniel：“My own property is part of the collateral for the bank loan.”
Daniel：“I'd rather let you see me falling apart than leave you staring at an empty chair until closing time again.”
Daniel：“I walked past the restaurant twice yesterday and never went in. I wish I hadn't been such a coward.”
⟦SET|friday_c08_seen⟧


# CHOICE｜What would it take to trust him again?
#### A｜Ask for honest disclosure and a new commitment, allowing trust to be rebuilt
Narrator：You agree that future cancellations require a timely explanation, with trust rebuilt through follow-through.
⟦OPT|A|set:friday_c08_A⟧
#### B｜Stop regular dates but allow one explanation
Narrator：Regular dates are canceled. Only one mutually agreed opportunity to explain remains.
⟦OPT|B|set:friday_c08_B⟧
#·
Narrator：His personal assets secure the debt.


# CHAPTER 9｜You Finally See Him Without His Composure
⟦GOAL|See his vulnerability and choose what comes next|See his vulnerability and choose what comes next⟧
⟦DONE|flag|friday_c09_seen|Discover the key fact|Narrator：Elise brings the formal documents to sell the studio.⟧
⟦DONE|say|Express an intention to discuss practical options together while preserving personal independence or make clear that his career is his responsibility and reduce contact|Choose your involvement|Narrator：Elise brings the formal documents to sell the studio. You can explain how you want to proceed.⟧

# SCENE｜Studio
⟦BG|friday_c09s01|Studio⟧
⟦IF|friday_c08_A⟧
Narrator：You have agreed to timely explanations for cancellations and to rebuild trust through action.
⟦ELSE⟧
Narrator：Regular dates are canceled. Only one agreed opportunity to explain remains.
⟦/IF⟧
Narrator：Clearance labels cover the workshop that used to be full of models.
Daniel：“We may have to sell that cutting machine. I need to arrange departures for several employees, too.”
Narrator：He shares staff plans he has permission to discuss, keeping employees' personal affairs private.
Narrator：A model that hasn't been dismantled sits by the window, dated five years ago.
Narrator：One corner of the little model is crooked. Beside it is a Christmas card drawn by an employee's child.
⟦FREE⟧


# SCENE｜Café
⟦BG|friday_c09s02|Café⟧
Narrator：Two career options cover the table. He puts the Chicago position on top.
Daniel：“If I take this, at least I won't worry about next month's payroll.”
Narrator：He rubs his forehead and admits he's made the decision sound easier than it was.
Daniel：“I was afraid you'd stop seeing the man who has everything under control.”
Daniel：“I miss you. I don't want to be brave enough to see you only when I have good news.”
Daniel：“I tried to write you an elegant explanation and deleted it seven times. In the end, maybe all you needed was the truth.”
⟦FREE⟧


# SCENE｜Park
⟦BG|friday_c09s03|Park⟧
Narrator：Children chase pigeons near the park bench.
Daniel：“You can just listen. You don't need to solve this, and you certainly don't need to spend money on me.”
Narrator：He returns a sheet outlining his personal expenses to its envelope.
Narrator：Someone is flying a kite. He watches the taut string and finally stops trying to hide how tired he is.
Narrator：Elise tells him the formal sale documents have arrived at the office.
⟦SET|friday_c09_seen⟧


# CHOICE｜How involved do you want to be in his decision?
#### A｜Discuss practical options together while preserving personal independence
Narrator：Daniel records independent career alternatives. You take on no financial obligations.
⟦OPT|A|set:friday_c09_A⟧
#### B｜Make clear that his career is his responsibility and reduce contact
Narrator：Personal contact decreases. He handles his career and debt independently.
⟦OPT|B|set:friday_c09_B⟧
#·
Narrator：Elise brings the formal documents to sell the studio.


# CHAPTER 10｜Don't Make Me Your Reason to Stay
⟦GOAL|Let him own the decision to stay or leave|Let him own the decision to stay or leave⟧
⟦DONE|flag|friday_c10_seen|Discover the key fact|Narrator：The Chicago employer rejects a remote trial arrangement.⟧
⟦DONE|say|Express an intention to encourage him to compare the three options independently or make clear that you won't endorse either choice and leave the decision to him|Respect his decision|Narrator：The Chicago employer rejects a remote trial arrangement. You can explain how you want to proceed.⟧

# SCENE｜Studio Meeting Room
⟦BG|friday_c10s01|Studio Meeting Room⟧
⟦IF|friday_c09_A⟧
Narrator：Daniel has recorded independent career alternatives. You have no financial obligation.
⟦ELSE⟧
Narrator：Personal contact has decreased, and he is managing his career and debt independently.
⟦/IF⟧
Narrator：Two different plans for retaining or relocating staff are spread across the long table.
Elise：“The buyer is willing to keep most of our staff. Your small-team plan doesn't have any contracts yet.”
Narrator：Daniel sets the projected costs on the table without invoking his private life.
Narrator：The meeting secretary notes both proposals for comparison.
Narrator：Both plans list who stays and who goes. For the first time, Daniel doesn't offer an immediate answer.
⟦FREE⟧


# SCENE｜Street
⟦BG|friday_c10s02|Street⟧
Narrator：The red light takes forever to change. Daniel grips the handle of his folded umbrella.
Daniel：“For a moment, I wanted to tell you I'd stay for you.”
Narrator：He looks at the pavement and thinks through his words again.
Daniel：“But if I stay, I need to know why I'm making that choice.”
Daniel：“I don't ever want to throw “I stayed for you” in your face during an argument.”
⟦FREE⟧


# SCENE｜Shared Apartment Terrace
⟦BG|friday_c10s03|Shared Apartment Terrace⟧
Narrator：He sketches a third option on a sticky note.
Daniel：“Downsize the team, take independent commissions, then ask about remote terms for the other job.”
Narrator：He doesn't assign you a single responsibility.
Narrator：He moves the terrace's lone chair aside. The city beyond it offers no answers.
Narrator：A rejection appears on his phone: the employer in Chicago won't accept a remote trial period.
⟦SET|friday_c10_seen⟧


# CHOICE｜How will you respond to his career dilemma?
#### A｜Encourage him to compare the three options independently
Narrator：He compares the three career options independently; you are not responsible for the decision.
⟦OPT|A|set:friday_c10_A⟧
#### B｜Make clear that you won't endorse either choice and leave the decision to him
Narrator：Daniel decides independently. Your feelings cannot be used as a promise or guarantee.
⟦OPT|B|set:friday_c10_B⟧
#·
Narrator：The Chicago employer rejects a remote trial arrangement.


# CHAPTER 11｜Your Ex-Husband's Wedding
⟦GOAL|Face the feelings stirred by your ex's wedding|Face the feelings stirred by your ex's wedding⟧
⟦DONE|flag|friday_c11_seen|Discover the key fact|Narrator：Daniel receives the final Chicago contract deadline.⟧
⟦DONE|say|Express an intention to voluntarily share details of your former marriage and your needs or keep your past private and describe only your current needs|Share your feelings|Narrator：Daniel receives the final Chicago contract deadline. You can explain how you want to proceed.⟧

# SCENE｜Hotel Public Café
⟦BG|friday_c11s01|Hotel Public Café⟧
⟦IF|friday_c10_A⟧
Narrator：The three career options are being compared independently. You aren't responsible for the decision.
⟦ELSE⟧
Narrator：Daniel will make his own decision, without treating your feelings as a promise or guarantee.
⟦/IF⟧
Narrator：White flowers decorate the hotel's public café. The digital invitation lights up again.
Narrator：Your ex-husband is getting married today. Whether you attend is up to you.
Narrator：Guests in formal clothes pass through the lobby. The café remains open to everyone.
Narrator：A congratulatory message appears on the invitation's public page.
Narrator：The wedding countdown has reached zero. You once had a page just like it.
⟦FREE⟧


# SCENE｜Hotel Public Corridor
⟦BG|friday_c11s02|Hotel Public Corridor⟧
Narrator：The corridor leads to the exit. A text from your ex contains just one message.
Ex-husband (text)：“I hope you're doing well. You don't need to make a special trip for today.”
Narrator：You can dismiss the reminder or put your phone away for a while.
Narrator：Music drifts from the ballroom. The door at the far end of the corridor is open.
Narrator：Applause and familiar wedding toasts spill through the doorway. At the other end of the corridor, everything is quiet.
⟦FREE⟧


# SCENE｜Street Corner
⟦BG|friday_c11s03|Street Corner⟧
Narrator：The florist is putting away buckets of flowers as Daniel stops at the agreed public meeting place.
Daniel：“If you want to talk about the past, I'll listen. If not, we can talk about today.”
Narrator：He doesn't ask whether he's better than your ex-husband.
Daniel：“I don't want to compete with a man in your memories. Whatever you feel like saying today, I'll listen.”
Narrator：At the same time, the final deadline for signing the Chicago contract arrives in his inbox.
⟦SET|friday_c11_seen⟧


# CHOICE｜How much of your past would you like to share?
#### A｜Voluntarily share details of your former marriage and your needs
Narrator：Daniel learns only the personal history you choose to share with him.
⟦OPT|A|set:friday_c11_A⟧
#### B｜Keep your past private and describe only your current needs
Narrator：Details of the former marriage remain private. Only the needs you've expressed are retained.
⟦OPT|B|set:friday_c11_B⟧
#·
Narrator：Daniel receives the final Chicago contract deadline.


# CHAPTER 12｜She Was Never Your Rival
⟦GOAL|Hear his former fiancée's side of the story|Hear his former fiancée's side of the story⟧
⟦DONE|flag|friday_c12_seen|Discover the key fact|Narrator：His out-of-town contract deadline and your promotion interview fall on the same day.⟧
⟦DONE|say|Express an intention to accept that he can rebuild trust through action or keep your distance and wait for him to follow through|Consider rebuilding trust|Narrator：His out-of-town contract deadline and your promotion interview fall on the same day. You can explain how you want to proceed.⟧

# SCENE｜Architecture Exhibition
⟦BG|friday_c12s01|Architecture Exhibition⟧
⟦IF|friday_c11_A⟧
Narrator：Daniel knows the facts about your former marriage that you voluntarily shared.
⟦ELSE⟧
Narrator：Your former marriage remains private, and Daniel knows only the current needs you've expressed.
⟦/IF⟧
Narrator：The old house model has been tagged for removal.
Elise：“He arranged every detail back then. But I didn't want a life someone else had already filled in for me.”
Narrator：Elise peels her name from the display card and slips it into a storage bag.
Elise：“We didn't get married. That doesn't mean I want him to be unhappy forever.”
Elise：“He'll remember every anniversary for you. Back then, all I wanted was for him to ask me if I was actually happy.”
⟦FREE⟧


# SCENE｜Public Meeting Room
⟦BG|friday_c12s02|Public Meeting Room⟧
⟦IF|friday_c08_A⟧
Narrator：He shows the record of timely explanations since the canceled event, acknowledging that rebuilding trust takes time.
⟦ELSE⟧
Narrator：Regular dates remain canceled. Explanations must come through agreed channels.
⟦/IF⟧
Narrator：Staff handover and debt arrangements are listed on the glass board.
Elise：“Let's deal with the rest formally. We can't run a business the way we used to handle our engagement.”
Narrator：Daniel hands the revised list to the minute-taker.
Narrator：The two confirm their respective responsibilities instead of exchanging personal promises.
Narrator：The people who once planned a wedding together now sit at the same table planning how to move forward separately.
⟦FREE⟧


# SCENE｜Riverside
⟦BG|friday_c12s03|Riverside⟧
Narrator：The wind ruffles Daniel's hair.
Daniel：“I used to think loving someone meant shielding her from every risk.”
Narrator：He pauses, looking at you earnestly.
Daniel：“I'm beginning to understand that loving someone also means accepting that her decisions might be different from mine.”
Narrator：Two reminders appear side by side on his phone: his contract deadline and your promotion interview fall on the same day.
⟦SET|friday_c12_seen⟧


# CHOICE｜How do you want him to earn your trust?
#### A｜Accept that he can rebuild trust through action
Narrator：Rebuilding trust depends on follow-through, not verbal assurances.
⟦OPT|A|set:friday_c12_A⟧
#### B｜Keep your distance and wait for him to follow through
Narrator：Personal distance remains in place. Future meetings require your confirmation.
⟦OPT|B|set:friday_c12_B⟧
#·
Narrator：His out-of-town contract deadline and your promotion interview fall on the same day.


# CHAPTER 13｜Neither of You Can Afford to Lose
⟦GOAL|Choose a path that respects your career and feelings|Choose a path that respects your career and feelings⟧
⟦DONE|flag|friday_c13_seen|Discover the key fact|Narrator：The eighth Friday has arrived.⟧
⟦DONE|say|Express an intention to discuss a specific plan for long-distance dating or alternating visits or pause the relationship so each of you can make an independent decision|Decide on future plans|Narrator：The eighth Friday has arrived. You can explain how you want to proceed.⟧

# SCENE｜Hospital Lecture Hall
⟦BG|friday_c13s01|Hospital Lecture Hall⟧
⟦IF|friday_c12_A⟧
Narrator：Trust depends on demonstrated follow-through rather than promises alone.
⟦ELSE⟧
Narrator：Personal distance remains in place. Further meetings require your confirmation.
⟦/IF⟧
Narrator：The screen displays the requirements for leading the new center.
Department Head：“This role demands more of your time, but it offers greater control over your schedule.”
Narrator：A colleague places the interview materials on an empty chair.
Narrator：You have a career opportunity of your own. You don't need to wait for another person's news.
Narrator：The new title appears on the large screen. Your interview date lands in the final square of that countdown.
⟦FREE⟧


# SCENE｜Station Café
⟦BG|friday_c13s02|Station Café⟧
⟦IF|friday_c07_A⟧
Narrator：The recusal is on record, and the promotion discussion is independent of the design team.
⟦ELSE⟧
Narrator：Clinical records remain on independent channels. Personal contact is not resumed by default.
⟦/IF⟧
Narrator：Daniel places the out-of-town contract and the local project estimate separately on the table.
Daniel：“These options have very different income and risk profiles. I'm still working through the numbers.”
Narrator：He writes the deadline for his personal decision on a sticky note.
Daniel：“You don't need to move your interview because of my contract.”
Daniel：“If you get that job, I'd love to be the first to hear about it. But don't wait for my news first.”
⟦FREE⟧


# SCENE｜Bookshop
⟦BG|friday_c13s03|Bookshop⟧
Narrator：The bookshop is about to close, and an employee returns several travel guides to the shelf.
Daniel：“If we keep seeing each other, how would you want it to work? If we don't, you don't owe me an explanation.”
Narrator：He opens the schedules for both cities without booking a ticket for you.
Narrator：On the bookshop calendar, that long-discussed Friday is no longer far away. It's today.
Narrator：The date on the wall confirms that the eighth Friday has arrived.
⟦SET|friday_c13_seen⟧


# CHOICE｜What kind of future would you consider together?
#### A｜Discuss a specific plan for long-distance dating or alternating visits
Narrator：A proposed visit schedule is created without purchasing tickets in advance.
⟦OPT|A|set:friday_c13_A⟧
#### B｜Pause the relationship so each of you can make an independent decision
Narrator：The relationship decision is postponed while you each finalize your career choices independently.
⟦OPT|B|set:friday_c13_B⟧
#·
Narrator：The eighth Friday has arrived.


# CHAPTER 14｜The Last Friday
⟦GOAL|Decide how to spend the last Friday|Decide how to spend the last Friday⟧
⟦DONE|flag|friday_c14_seen|Discover the key fact|Narrator：A new local project invitation arrives after you have both made your decisions.⟧
⟦DONE|say|Express an intention to confirm a mutual wish to keep trying and agree on a communication schedule or make this evening a goodbye or a pause|Respond to goodbye|Narrator：A new local project invitation arrives after you have both made your decisions. You can explain how you want to proceed.⟧

# SCENE｜Restaurant
⟦BG|friday_c14s01|Restaurant⟧
⟦IF|friday_c13_A⟧
Narrator：A proposed visit schedule is awaiting confirmation, without advance bookings.
⟦ELSE⟧
Narrator：The relationship is on hold while you each finalize your own career decisions.
⟦/IF⟧
Narrator：It's the same window table where you met. The seasonal menu has changed once since then.
Narrator：Daniel sets down a sheet with his final career choice written on it.
Daniel：“This time I'll tell you the facts first, then listen to what you want to do.”
Narrator：The waiter clears the extra place settings without asking if you'll reserve a table next week.
Daniel：“Over these eight weeks, what scared me most wasn't leaving the city. It was the thought that the word Friday might make you feel nothing but regret.”
Daniel：“When we met, eight weeks seemed like ages. Now I don't even want this cup of coffee to go cold.”
⟦FREE⟧


# SCENE｜Riverside
⟦BG|friday_c14s02|Riverside⟧
Narrator：Riverside lights come on one by one as he takes out his confirmed work arrangements.
Daniel：“Whether I stay or go, the consequences are mine.”
Narrator：He folds the paper again and waits to hear how you feel.
Narrator：A boat passes in the distance. Neither of you has to catch it.
Narrator：The scattered lights on the water hold no boat back. The city seems long accustomed to goodbyes.
⟦FREE⟧


# SCENE｜Train Platform
⟦BG|friday_c14s03|Train Platform⟧
Narrator：The departure board begins listing the evening trains. Daniel stands behind the safety line.
Daniel：“I'm afraid I might never see you again. But I won't ask you to stop me from leaving.”
Narrator：His phone vibrates once. For the moment, he doesn't look.
Narrator：The platform board updates the next train, but he doesn't use the remaining minutes to demand a promise.
Narrator：A new local project invitation appears in his inbox, sent after your conversation.
⟦SET|friday_c14_seen⟧


# CHOICE｜Is this a new beginning or a goodbye?
#### A｜Confirm a mutual wish to keep trying and agree on a communication schedule
Narrator：Only mutually agreed trial contact arrangements take effect.
⟦OPT|A|set:friday_c14_A⟧
#### B｜Make this evening a goodbye or a pause
Narrator：Tonight becomes a point of separation. Future private contact requires renewed agreement.
⟦OPT|B|set:friday_c14_B⟧
#·
Narrator：A new local project invitation arrives after you have both made your decisions.


# CHAPTER 15｜Days Without a Countdown
⟦GOAL|See whether he can keep a promise without a deadline|See whether he can keep a promise without a deadline⟧
⟦DONE|flag|friday_c15_seen|Discover the key fact|Narrator：On a Tuesday instead of a Friday, he suggests an ordinary date.⟧
⟦DONE|say|Express an intention to express a wish for a relationship that makes room for both your lives or keep the friendship or continue living independently|Define everyday contact|Narrator：On a Tuesday instead of a Friday, he suggests an ordinary date. You can explain how you want to proceed.⟧

# SCENE｜Public Exhibition of the Hospital's New Building
⟦BG|friday_c15s01|Public Exhibition of the Hospital's New Building⟧
⟦IF|friday_c14_A⟧
Narrator：Only mutually agreed trial contact arrangements are in effect.
⟦ELSE⟧
Narrator：Tonight marked a pause; further personal contact requires renewed agreement.
⟦/IF⟧
Narrator：The public display has been updated with the final circulation plan and review process.
Project Manager：“Clinical feedback was evaluated independently. The new version is now publicly displayed.”
Narrator：Someone removes a photograph of the old model from the board.
Narrator：Your professional judgment has not been invalidated by anyone's romantic relationship.
Narrator：A little light is back on in the model's previously removed waiting area. Your clinical judgment has made a difference of its own.
⟦FREE⟧


# SCENE｜Public Coffee Shop
⟦BG|friday_c15s02|Public Coffee Shop⟧
⟦IF|friday_c13_A⟧
Narrator：The two-city plan lists possible dates only. No unconfirmed tickets have been purchased.
⟦ELSE⟧
Narrator：Each career decision has been finalized, with neither person expected to relocate by default.
⟦/IF⟧
Narrator：Daniel brings his new work schedule and confirmation of the completed handover.
Daniel：“I promised not to disappear when things got difficult. These are the times I can actually commit to this week.”
Narrator：He doesn't describe unfulfilled promises as accomplishments.
Narrator：Two blank sticky notes remain on the table. The next meeting still needs agreement from both of you.
Daniel：“I got here ten minutes early today. Not to buy forgiveness. I finally learned not to keep people waiting.”
⟦FREE⟧


# SCENE｜Community Kitchen
⟦BG|friday_c15s03|Community Kitchen⟧
Narrator：A gentle bubbling comes from the pot. He turns off the heat as instructed.
Daniel：“At least I didn't burn the tomato sauce this time.”
Narrator：He puts a dish on the communal table for anyone who would like some.
Narrator：Steam rises from the pot. This time no one is treating dinner as a task that must be completed.
Daniel：“If you'd like, we could have dinner next Tuesday. We don't have to wait until Friday.”
⟦SET|friday_c15_seen⟧


# CHOICE｜What kind of everyday relationship do you want?
#### A｜Express a wish for a relationship that makes room for both your lives
Narrator：The relationship can become part of ordinary weekdays, with each invitation still requiring confirmation.
⟦OPT|A|set:friday_c15_A⟧
#### B｜Keep the friendship or continue living independently
Narrator：Romantic arrangements do not resume by default. Only the relationship you explicitly permit remains.
⟦OPT|B|set:friday_c15_B⟧
#·
Narrator：On a Tuesday instead of a Friday, he suggests an ordinary date.


# CHAPTER 16｜Every Day Belongs to Her
⟦GOAL|Choose the life you actually want|Choose the life you actually want⟧
⟦DONE|flag|friday_c16_seen|Discover the key fact|Narrator：Friday is no longer your only escape from life.⟧
⟦DONE|say|Confirm a relationship arrangement for the next stage, or decline romance or remain friends|Choose your own life|Narrator：Friday is no longer your only escape from life. You can explain how you want to proceed.⟧

# SCENE｜City at Dawn
⟦BG|friday_c16s01|City at Dawn⟧
⟦IF|friday_c15_A⟧
Narrator：The relationship can be part of ordinary life, with each invitation still requiring confirmation.
⟦ELSE⟧
Narrator：Romantic arrangements have not automatically resumed. Only the relationship you have agreed to remains.
⟦/IF⟧
Narrator：Morning commuters carry breakfast from a coffee cart toward the subway.
Narrator：New time off appears in your personal calendar.
Narrator：Your hospital shifts and personal plans appear on separate screens.
Narrator：Today, you need no one's permission to decide how to use your free time.
Narrator：A blank square on your calendar is no longer a period of waiting. It's a whole day you can use however you want.
⟦FREE⟧


# SCENE｜Familiar Restaurant
⟦BG|friday_c16s02|Familiar Restaurant⟧
Narrator：The server turns the window table's reservation sign to available.
Daniel：“I used to think this place was my escape from work. Then I realized life shouldn't have just one escape route.”
Narrator：He places the menu on the table without ordering for you in advance.
Narrator：The clock passes seven, just as it does on any ordinary weekday.
Daniel：“If one evening you don't want to see anybody, you can keep it for yourself.”
⟦FREE⟧


# SCENE｜Entrance Porch
⟦BG|friday_c16s03|Entrance Porch⟧
Narrator：A gentle evening breeze crosses the porch. Daniel stands at the bottom of the steps.
Daniel：“Next time, if you feel like seeing me, tell me when it suits you.”
Narrator：He doesn't automatically extend the eight-week arrangement.
Narrator：The restaurant doorbell chimes. Beyond it lie countless evenings that haven't been planned yet.
Narrator：The street outside leads to many places. Friday is only one starting point.
⟦SET|friday_c16_seen⟧


# CHOICE｜What kind of life do you want now?
#### A｜Both agree to continue dating and their work locations are compatible
Narrator：On Tuesday evening, two new recipes lie on the table at the shared kitchen. Daniel arrives at the time you both agreed on. The hours after dinner are left open. Every day is yours to arrange.
⟦OPT|A|set:friday_c16_A⟧
#### B｜Both voluntarily agree to a long-distance relationship and confirm a communication schedule
Narrator：The train from Chicago arrives and he steps out with a weekend bag. You can adjust next month’s schedule together. Your meetings are no longer governed by a countdown.
⟦OPT|B|set:friday_c16_B⟧
#### C｜Both are willing to maintain limited contact while trust is still being rebuilt
Narrator：The reservation at the familiar restaurant is for an ordinary coffee. Daniel arrives on time, starting with an action rather than a promise. Any next meeting remains a mutual decision.
⟦OPT|C|set:friday_c16_C⟧
#### D｜Decline a romantic relationship or end contact
Narrator：Another Friday comes. The hospital lights recede behind you, and the window table is open to everyone. No standing date occupies your calendar. You can eat alone or begin a different life.
⟦OPT|D|set:friday_c16_D⟧
#·
Narrator：Friday is no longer your only escape from life.
