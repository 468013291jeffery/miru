# CHAPTER 1｜A Wedding Invitation and a Stranger
⟦ORIENT|bg⟧
⟦SET|native_v2⟧
⟦SET|authored~miru_urban_v09⟧
⟦CHAR|你|f|36|f2|Player|%E6%B7%B1%E6%A3%95%E5%8F%91%E4%BD%8E%E9%A9%AC%E5%B0%BE%EF%BC%8C%E6%B7%A1%E5%A6%86%EF%BC%8C%E7%96%B2%E6%83%AB%E4%BD%86%E7%B2%BE%E7%A5%9E%EF%BC%8C%E6%B5%85%E8%89%B2%E9%92%88%E7%BB%87%E8%A1%AB%E6%88%96%E4%BE%BF%E8%A3%85%EF%BC%9B%E5%8C%BB%E9%99%A2%E4%BB%85%E5%9C%A8%E9%80%82%E5%BD%93%E5%9C%BA%E5%90%88%E7%A9%BF%E5%B7%A5%E4%BD%9C%E6%9C%8D⟧
⟦CHAR|Daniel|m|39|m2|Daniel|%E6%A0%97%E8%89%B2%E7%9F%AD%E5%8F%91%E7%95%A5%E6%9C%89%E9%93%B6%E4%B8%9D%EF%BC%8C%E8%93%9D%E7%81%B0%E7%9C%BC%EF%BC%8C%E6%B5%85%E8%83%A1%E8%8C%AC%EF%BC%8C%E6%A9%84%E6%A6%84%E7%BB%BF%E5%A4%96%E5%A5%97%E3%80%81%E7%B1%B3%E8%89%B2%E9%92%88%E7%BB%87%E8%A1%AB|Daniel⟧
⟦CHAR|Elise|f|38|f2|Elise|%E6%B5%85%E9%87%91%E9%BD%90%E8%82%A9%E5%8F%91%E3%80%81%E7%81%B0%E8%93%9D%E7%9C%BC%E3%80%81%E9%BB%91%E8%89%B2%E7%AE%80%E7%BA%A6%E5%A4%A7%E8%A1%A3%E3%80%81%E7%BB%86%E9%93%B6%E6%88%92%E6%8C%87|Elise⟧
⟦CHAR|主任|f|35|f2|Department%20Head||Department%20Head⟧
⟦CHAR|前夫|f|35|f2|Ex-husband||Ex-husband⟧
⟦CHAR|工作人员|f|35|f2|Staff%20Member||Staff%20Member⟧
⟦CHAR|项目经理|f|35|f2|Project%20Manager||Project%20Manager⟧
⟦SET|cast_all⟧
⟦GOAL|Decide%20whether%20to%20accept%20another%20Friday|Decide%20whether%20to%20accept%20another%20Friday⟧
⟦DONE|flag|friday_c01_seen|Discover the key fact|旁白：The firm on his business card reminds you of the hospital construction notice.⟧
⟦DONE|say|Express an intention to accept one Friday invitation and exchange personal contact information or decline or postpone personal invitations|Answer his invitation|旁白：You can explain how you feel, or ask for more time.⟧

# SCENE｜Hospital Locker Room
⟦BG|friday_c01s01|Hospital%20Locker%20Room⟧
⟦BGM|us09_friday_urban_slowburn⟧
⟦TIME|19%3A10⟧
旁白：Your shift is over and you've handed off your patients, but you're still wearing the shoes you've been standing in all day.
旁白：A digital wedding invitation appears on your phone. On the cover are your ex-husband and his new partner.
旁白：His personal message reads: I hope you find your own happiness, too.
旁白：The sandwich you bought at noon remains unopened in your locker.
旁白：Restaurant signs light up outside. For once, you don't have another shift to cover.
旁白：Your ex is wearing the watch you helped him choose. The photograph was taken in a home you've never visited.
⟦MG|friday_extra01|%E5%8C%BB%E9%99%A2%E6%9B%B4%E8%A1%A3%E5%AE%A4%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜Neighborhood Restaurant
⟦BG|friday_c01s02|Neighborhood%20Restaurant⟧
⟦BGM|us09_friday_urban_slowburn⟧
⟦TIME|20%3A00⟧
旁白：You've just sat at the last free window table when the waiter looks anxiously toward the entrance.
Daniel：“That's my reservation. But please, stay seated. I can eat at the bar.”
旁白：The man wears a navy sweater, with a little gray at his temples and a book of architectural sketches under his arm.
旁白：The waiter finds a spare chair. The stranger asks if he may join you, making it easy to decline.
Daniel：“Tonight I just want a hot meal and a break from being useful. How about you?”
旁白：He doesn't ask why you're alone or pry into the invitation on your phone.
Daniel：“If you'd rather eat in peace, I'm excellent at keeping quiet. Probably the only service an architect won't bill you for.”
⟦MG|friday_g01|%E4%BB%8A%E6%99%9A%E5%B1%9E%E4%BA%8E%E8%B0%81⟧
⟦FREE⟧


# SCENE｜Restaurant Entrance
⟦BG|friday_c01s03|Restaurant%20Entrance⟧
⟦BGM|us09_friday_urban_slowburn⟧
⟦TIME|21%3A35⟧
旁白：The rain has stopped, leaving the restaurant sign reflected in the wet sidewalk.
Daniel：“I'm here every Friday. Eight weeks from now, I might not be in this city anymore.”
旁白：He takes a business card bearing his firm's name out of his sketchbook.
Daniel：“If tonight felt good, we could meet again next week. No obligation to show up.”
旁白：He sets the card on the narrow table by the door rather than pressing it into your hand.
旁白：On the back of the card, he's written the restaurant's Friday hours, without reserving anything in your name.
旁白：The firm printed at the bottom matches the name you've seen on the hospital's new building notice.
⟦SET|friday_c01_seen⟧


# CHOICE｜Would you like to see Daniel again?
#### A｜Accept one Friday invitation and exchange personal contact information
旁白：Personal contact is established. Any further invitation still requires mutual confirmation.
⟦OPT|A|set%3Afriday_c01_A%2Cauthored~friday_c01_A⟧
旁白：The firm on his business card reminds you of the hospital construction notice.
#### B｜Decline or postpone personal invitations
旁白：Only public exhibition information remains available, without an agreement to stay in personal contact.
⟦OPT|B|set%3Afriday_c01_B%2Cauthored~friday_c01_B⟧
旁白：The firm on his business card reminds you of the hospital construction notice.

# ·

# CHAPTER 2｜So You Know Who I Am
⟦GOAL|Find%20out%20what%20his%20former%20relationship%20means|Find%20out%20what%20his%20former%20relationship%20means⟧
⟦DONE|flag|friday_c02_seen|Discover the key fact|旁白：Elise is also named in the public partnership announcement for the Chicago project.⟧
⟦DONE|say|Express an intention to keep work communication formal and allow personal meetings or pause personal contact and communicate only through formal channels|Set contact boundaries|旁白：You can explain how you feel, or ask for more time.⟧

# SCENE｜Hospital Public Display
⟦BG|friday_c02s01|Hospital%20Public%20Display⟧
⟦BGM|us09_friday_urban_slowburn⟧
⟦TIME|08%3A30⟧
⟦IF|friday_c01_A⟧
旁白：You've exchanged contact details, but neither of you has promised another meeting.
⟦ELSE⟧
旁白：You didn't accept a personal invitation. Today's public display requires no contact with Daniel.
⟦/IF⟧
旁白：On Monday morning, renderings of the hospital's new building rotate on the entrance screen.
旁白：The design is credited to Daniel Hayes Architects.
旁白：You remember submitting feedback three weeks ago about a problem with the post-operative transport route.
旁白：The screen switches to the revised floor plan. The corridor you criticized has been significantly changed.
旁白：A public exhibition notice lists the time for a meet-the-architect session.
旁白：The name on the display gives your stranger a very inconvenient identity.
⟦MG|friday_extra02|%E5%8C%BB%E9%99%A2%E5%85%AC%E5%85%B1%E5%B1%95%E6%9D%BF%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜Architecture Exhibition
⟦BG|friday_c02s02|Architecture%20Exhibition⟧
⟦BGM|us09_friday_urban_slowburn⟧
⟦TIME|18%3A50⟧
旁白：Daniel answers visitors' questions beside a six-foot-long scale model.
Daniel：“Your feedback on the post-operative transport route was genuinely helpful.”
旁白：He places the publicly available before-and-after plans on the display table.
Daniel：“I'd read your signed comments. But before Friday, I'd never met you in person.”
旁白：Volunteers at the far end begin taking down posters. The model remains illuminated.
Daniel：“Your feedback belongs in the formal process. Dinner is a different matter.”
Daniel：“On Friday I was thinking about what you ordered. On Monday I was reading your criticism of my design. Honestly, the second was harder to forget.”
⟦MG|friday_extra03|%E5%BB%BA%E7%AD%91%E5%B1%95%E5%8E%85%20%C2%B7%20%E8%A7%82%E5%AF%9F%E4%B8%8E%E9%99%88%E8%BF%B0⟧
⟦FREE⟧


# SCENE｜Bookshop Café
⟦BG|friday_c02s03|Bookshop%20Caf%C3%A9⟧
⟦BGM|us09_friday_urban_slowburn⟧
⟦TIME|19%3A40⟧
旁白：Two cups of coffee sit beside the shelves when a work email lights up Daniel's phone.
旁白：He turns the screen toward himself, checks it, then slides a public portfolio onto the table.
Daniel：“I haven't decided about the Chicago partnership. Eight weeks is their deadline for my answer.”
旁白：Two names are printed on the cover: Daniel Hayes and Elise Warren.
Daniel：“She's my business partner. And my former fiancée.”
旁白：He pauses after saying former fiancée. Someone passes the window with a stroller, and the café music changes.
旁白：He doesn't look away, giving you time to absorb his unexpected answer.
⟦SET|friday_c02_seen⟧


# CHOICE｜How should you separate professional feedback and personal contact?
#### A｜Keep work communication formal and allow personal meetings
旁白：Professional feedback remains in the formal system; Friday meetings require separate mutual agreement.
⟦OPT|A|set%3Afriday_c02_A%2Cauthored~friday_c02_A⟧
旁白：Elise is also named in the public partnership announcement for the Chicago project.
#### B｜Pause personal contact and communicate only through formal channels
旁白：No new private invitations are made. Public events and formal communication remain available.
⟦OPT|B|set%3Afriday_c02_B%2Cauthored~friday_c02_B⟧
旁白：Elise is also named in the public partnership announcement for the Chicago project.

# ·

# CHAPTER 3｜Eight Fridays
⟦GOAL|Face%20the%20eight-Friday%20deadline|Face%20the%20eight-Friday%20deadline⟧
⟦DONE|flag|friday_c03_seen|Discover the key fact|旁白：The agreement includes a requirement to sell the local studio.⟧
⟦DONE|say|Express an intention to accept a time-limited dating arrangement that can be renegotiated or reject a countdown relationship and remain friends|Define the arrangement|旁白：The agreement includes a requirement to sell the local studio. You can explain how you want to proceed.⟧

# SCENE｜Friday Community Cooking Class
⟦BG|friday_c03s01|Friday%20Community%20Cooking%20Class⟧
⟦BGM|us09_friday_urban_slowburn⟧
⟦IF|friday_c02_A⟧
旁白：Project feedback remains in formal channels, and personal invitations still require agreement.
⟦ELSE⟧
旁白：Personal involvement is on hold. Attending a public class does not restart dating.
⟦/IF⟧
旁白：In the community kitchen, Daniel stares at a scorched pan, tomato sauce splattered across his apron.
Daniel：“I can design a twelve-story building, but apparently I can't manage two pans at once.”
旁白：He leaves the good dish on the communal table, laughing a little sheepishly.
旁白：The instructor rings the end-of-class bell and hands out two recipes to the participants.
Daniel：“Don't tell anyone, but the only thing I got right today was choosing the same class as you.”
Daniel：“I sneaked a taste of yours. If there's a next time, would you consider rescuing my dinner?”
⟦MG|friday_g02|%E6%95%91%E6%95%91%E4%BB%96%E7%9A%84%E6%99%9A%E9%A4%90⟧
⟦FREE⟧


# SCENE｜Riverside Walk
⟦BG|friday_c03s02|Riverside%20Walk⟧
⟦BGM|us09_friday_urban_slowburn⟧
⟦IF|friday_c01_A⟧
旁白：The class invitation was sent to the contact details you exchanged. Attendance remains your choice.
⟦ELSE⟧
旁白：The class is a public exhibition event, without a personal invitation or unauthorized message.
⟦/IF⟧
旁白：A gust flips over the recipe sheet. He reaches out to hold the corner down.
Daniel：“I almost got married five years ago. Elise was my fiancée, and she's still my business partner.”
旁白：He looks at the lights across the water, taking a while to continue.
Daniel：“Strangely enough, we've worked better together since we split up.”
旁白：His thumb rubs the seam of his paper cup as he mentions the wedding, though his voice is remarkably calm.
⟦MG|friday_extra04|%E6%B2%B3%E8%BE%B9%E6%AD%A5%E9%81%93%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜Studio Entrance
⟦BG|friday_c03s03|Studio%20Entrance⟧
⟦BGM|us09_friday_urban_slowburn⟧
旁白：The motion-sensor light comes on as Daniel receives an agreement from Elise.
Daniel：“Chicago wants an answer in eight weeks. That's where my eight Fridays come from.”
旁白：He shows you the shareable timeline, keeping confidential business details to himself.
旁白：Eight weeks stops being an offhand remark. There is a specific date on the document.
旁白：Selling the local studio is marked as a requirement.
⟦SET|friday_c03_seen⟧


# CHOICE｜What kind of relationship are you comfortable with?
#### A｜Accept a time-limited dating arrangement that can be renegotiated
旁白：Both agree invitations are possible within the limited period, while either may decline an individual meeting.
⟦OPT|A|set%3Afriday_c03_A%2Cauthored~friday_c03_A⟧
旁白：The agreement includes a requirement to sell the local studio.
#### B｜Reject a countdown relationship and remain friends
旁白：No romantic countdown is established. Public activities or an ordinary friendship remain possible.
⟦OPT|B|set%3Afriday_c03_B%2Cauthored~friday_c03_B⟧
旁白：The agreement includes a requirement to sell the local studio.

# ·

# CHAPTER 4｜She Knows a Side of Him You Don't
⟦GOAL|Decide%20whether%20his%20unresolved%20past%20is%20acceptable|Decide%20whether%20his%20unresolved%20past%20is%20acceptable⟧
⟦DONE|flag|friday_c04_seen|Discover the key fact|旁白：Elise says Chicago is relying on the letter of intent he already signed.⟧
⟦DONE|say|Express an intention to ask about his former relationship and current boundaries or step away temporarily and ask him to resolve his business partnership first|Clarify his past|旁白：Elise says Chicago is relying on the letter of intent he already signed. You can explain how you want to proceed.⟧

# SCENE｜Design Exhibition
⟦BG|friday_c04s01|Design%20Exhibition⟧
⟦BGM|us09_friday_urban_slowburn⟧
⟦IF|friday_c03_A⟧
旁白：Invitations are possible during the limited period, but either person may decline any meeting.
⟦ELSE⟧
旁白：No romantic countdown has been established. Public events and ordinary friendship remain possible.
⟦/IF⟧
旁白：A beautifully detailed two-story house model sits on display. Elise stands beside it.
Elise：“He drew the upstairs windows. I redesigned the kitchen. We were planning to live there, back then.”
旁白：She turns the model halfway around, revealing two sets of tiny initials.
旁白：Daniel's hand stops at the display label. He doesn't explain the engagement.
旁白：The double bed and terrace still reflect their shared plans. You can see a marriage they never moved into.
⟦MG|friday_extra05|%E8%AE%BE%E8%AE%A1%E5%B1%95%20%C2%B7%20%E5%8F%91%E8%A8%80%E4%B8%8E%E8%AE%B0%E5%BD%95⟧
⟦FREE⟧


# SCENE｜Public Café Area
⟦BG|friday_c04s02|Public%20Caf%C3%A9%20Area⟧
⟦BGM|us09_friday_urban_slowburn⟧
旁白：Elise spreads out the proposal to sell the studio.
Elise：“You can't sign a letter of intent and expect everyone to wait around while you change your mind.”
Daniel：“I'm comparing options. I'm not denying what we agreed to.”
旁白：Her coffee has gone cold, and the papers are still open at the signature line.
Elise：“You always save the hardest thing to say for last, Daniel. You did it then, and you're doing it now.”
⟦MG|friday_extra06|%E5%85%AC%E5%85%B1%E5%92%96%E5%95%A1%E5%8C%BA%20%C2%B7%20%E8%A7%82%E5%AF%9F%E4%B8%8E%E9%99%88%E8%BF%B0⟧
⟦FREE⟧


# SCENE｜Street
⟦BG|friday_c04s03|Street⟧
⟦BGM|us09_friday_urban_slowburn⟧
旁白：Daniel holds an unopened umbrella as you stand on the sidewalk.
Daniel：“I chose our future home without ever asking her where she wanted to live.”
旁白：He looks down and gives a brief, humorless smile.
旁白：Elise's message reminds him that the Chicago firm has reserved the position based on his signed letter of intent.
Daniel：“I don't want you guessing where you fit into a past I haven't sorted out.”
Daniel：“I like being with you because I don't have to act as though I have everything figured out.”
⟦SET|friday_c04_seen⟧


# CHOICE｜What do you need before moving forward?
#### A｜Ask about his former relationship and current boundaries
旁白：Daniel agrees to clarify the distinction between his former engagement and their business partnership.
⟦OPT|A|set%3Afriday_c04_A%2Cauthored~friday_c04_A⟧
旁白：Elise says Chicago is relying on the letter of intent he already signed.
#### B｜Step away temporarily and ask him to resolve his business partnership first
旁白：Private contact is paused. The partners handle the remaining business matters themselves.
⟦OPT|B|set%3Afriday_c04_B%2Cauthored~friday_c04_B⟧
旁白：Elise says Chicago is relying on the letter of intent he already signed.

# ·

# CHAPTER 5｜He Has Not Promised You a Future
⟦GOAL|Decide%20whether%20you%20want%20to%20wait%20for%20his%20answer|Decide%20whether%20you%20want%20to%20wait%20for%20his%20answer⟧
⟦DONE|flag|friday_c05_seen|Discover the key fact|旁白：The proposed move-in date falls just after the eighth Friday.⟧
⟦DONE|say|Express an intention to continue dating but ask him to be open about future plans or decline greater intimacy until his plans become clear|Decide whether to wait|旁白：The proposed move-in date falls just after the eighth Friday. You can explain how you want to proceed.⟧

# SCENE｜Friday Market
⟦BG|friday_c05s01|Friday%20Market⟧
⟦BGM|us09_friday_urban_slowburn⟧
⟦IF|friday_c04_A⟧
旁白：Daniel has agreed to explain the boundaries between his former engagement and the business partnership.
⟦ELSE⟧
旁白：Private contact is on hold while the partners handle their remaining business matters.
⟦/IF⟧
旁白：Oranges are piled high at the Friday market. Daniel holds two recipe cards.
Daniel：“No following my plan today. You can choose the menu, or we can buy nothing at all.”
旁白：A florist moves the last bunch of lisianthus beneath the awning.
旁白：Daniel puts down his shopping basket and waits to see whether you want to keep browsing.
Daniel：“You're probably used to the smell of disinfectant. None of that here today. Just slightly burnt bread.”
⟦MG|friday_extra07|%E5%91%A8%E4%BA%94%E5%B8%82%E5%9C%BA%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜Shared Apartment Terrace
⟦BG|friday_c05s02|Shared%20Apartment%20Terrace⟧
⟦BGM|us09_friday_urban_slowburn⟧
旁白：A few rosemary pots have been knocked crooked by the wind.
旁白：Daniel takes a scarf from a paper bag. You left it on a public seat the last time you were here.
Daniel：“I live upstairs. If you'd ever like to see how I live, we can do that another day. It's fine if you don't.”
旁白：He clips his keys back to his belt and stays outside the shared entrance.
旁白：He's folded the scarf neatly, without undoing the little crooked knot you left in it.
旁白：His keys jingle softly. He doesn't hand them over, which almost makes you wonder whose they used to be.
⟦FREE⟧


# SCENE｜Building Lobby
⟦BG|friday_c05s03|Building%20Lobby⟧
⟦BGM|us09_friday_urban_slowburn⟧
旁白：A courier asks Daniel to sign for a stiff envelope.
旁白：He breaks the seal, revealing part of a proposed Chicago lease.
Daniel：“I haven't signed it. It's another possible route.”
旁白：The lease date lines up exactly with the eighth Friday you discussed at the restaurant.
旁白：The lease begins just after that eighth Friday.
⟦SET|friday_c05_seen⟧


⟦MG|friday_g03|%E5%80%92%E8%AE%A1%E6%97%B6%E6%97%A5%E5%8E%86⟧
# CHOICE｜How do you feel about getting closer now?
#### A｜Continue dating but ask him to be open about future plans
旁白：Invitations remain possible. Daniel promises to disclose changes that affect your plans together in advance.
⟦OPT|A|set%3Afriday_c05_A%2Cauthored~friday_c05_A⟧
旁白：The proposed move-in date falls just after the eighth Friday.
#### B｜Decline greater intimacy until his plans become clear
旁白：Further private invitations are paused. His lease decision remains his responsibility.
⟦OPT|B|set%3Afriday_c05_B%2Cauthored~friday_c05_B⟧
旁白：The proposed move-in date falls just after the eighth Friday.

# ·

# CHAPTER 6｜I'm Not Your Patient
⟦GOAL|Tell%20him%20what%20you%20actually%20need|Tell%20him%20what%20you%20actually%20need⟧
⟦DONE|flag|friday_c06_seen|Discover the key fact|旁白：The hospital project faces budget cuts, and the original proposal may be canceled.⟧
⟦DONE|say|Express an intention to explain how you want to be supported and allow him to adjust or pause regular dates and observe whether his behavior changes|Explain your needs|旁白：The hospital project faces budget cuts, and the original proposal may be canceled. You can explain how you want to proceed.⟧

# SCENE｜Hospital Cafeteria
⟦BG|friday_c06s01|Hospital%20Cafeteria⟧
⟦BGM|us09_friday_urban_slowburn⟧
⟦IF|friday_c05_A⟧
旁白：Invitations remain possible, and Daniel has promised to disclose schedule changes that affect your plans.
⟦ELSE⟧
旁白：Further private invitations are paused. You aren't responsible for the lease decision.
⟦/IF⟧
旁白：Lunch trays are still on the tables when your department head brings a notice about the new center.
主任：“We need clinical feedback on the post-operative transport route. You can submit written comments.”
旁白：Several colleagues begin discussing the architect by name.
旁白：An ambulance pulls away outside. The meeting is scheduled for three days from now.
旁白：The wall clock reaches seven. Someone nearby talks about the weekend, and your phone has lit up three times already.
⟦MG|friday_extra08|%E5%8C%BB%E9%99%A2%E9%A4%90%E5%8E%85%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜Architecture Studio
⟦BG|friday_c06s02|Architecture%20Studio⟧
⟦BGM|us09_friday_urban_slowburn⟧
旁白：After hearing about your schedule, Daniel opens his phone calendar.
Daniel：“You should get some rest on Friday. I was going to book somewhere outside the city.”
旁白：He stops with his finger hovering over the booking page.
Daniel：“Wait. Am I making someone else's decision again?”
Daniel：“I seem to be very good at turning concern into a timetable. You don't have to live by mine.”
⟦MG|friday_extra09|%E5%BB%BA%E7%AD%91%E5%B7%A5%E4%BD%9C%E5%AE%A4%20%C2%B7%20%E8%A7%82%E5%AF%9F%E4%B8%8E%E9%99%88%E8%BF%B0⟧
⟦FREE⟧


# SCENE｜Street Corner
⟦BG|friday_c06s03|Street%20Corner⟧
⟦BGM|us09_friday_urban_slowburn⟧
旁白：A newsstand is closing for the evening as he closes the unsubmitted booking.
Daniel：“When I get nervous, I try to arrange everything.”
旁白：He doesn't bring up the trip again. He puts his phone in his pocket.
旁白：A deletion mark on the public notice covers the space he'd spent an entire afternoon explaining to you.
旁白：The hospital's public announcement is updated: the new building budget has been cut, and the original design may be canceled.
⟦SET|friday_c06_seen⟧


# CHOICE｜What kind of care do you want from him?
#### A｜Explain how you want to be supported and allow him to adjust
旁白：Daniel cancels the unconfirmed trip and will ask you before making another plan.
⟦OPT|A|set%3Afriday_c06_A%2Cauthored~friday_c06_A⟧
旁白：The hospital project faces budget cuts, and the original proposal may be canceled.
#### B｜Pause regular dates and observe whether his behavior changes
旁白：Regular Friday dates are paused. Only necessary or agreed contact remains.
⟦OPT|B|set%3Afriday_c06_B%2Cauthored~friday_c06_B⟧
旁白：The hospital project faces budget cuts, and the original proposal may be canceled.

# ·

# CHAPTER 7｜We Can't Pretend It Doesn't Matter
⟦GOAL|Keep%20romance%20from%20compromising%20your%20judgment|Keep%20romance%20from%20compromising%20your%20judgment⟧
⟦DONE|flag|friday_c07_seen|Discover the key fact|旁白：The firm's partners ask Daniel to withdraw from the local project.⟧
⟦DONE|say|Express an intention to disclose the necessary relationship information and recuse yourself from direct evaluation or pause personal contact while continuing independent clinical feedback|Separate work and love|旁白：The firm's partners ask Daniel to withdraw from the local project. You can explain how you want to proceed.⟧

# SCENE｜Public Hospital Project Briefing
⟦BG|friday_c07s01|Public%20Hospital%20Project%20Briefing⟧
⟦BGM|us09_friday_tension_low⟧
⟦IF|friday_c06_A⟧
旁白：Daniel has canceled the unconfirmed trip and will consult you before making plans.
⟦ELSE⟧
旁白：Regular Friday dates are paused, with contact limited to necessary or agreed communication.
⟦/IF⟧
旁白：The post-operative transport corridor is highlighted red on the model.
项目经理：“The revised proposal will be reviewed in light of the budget cuts. All feedback will go on record.”
旁白：Daniel sits with the design team and doesn't initiate a personal conversation with you.
旁白：Someone proposes removing a waiting area. Several clinical staff raise their hands.
旁白：The hospital corridor you know so well has become a few lines on a plan. Daniel knows you may completely disagree.
⟦MG|friday_extra10|%E5%8C%BB%E9%99%A2%E9%A1%B9%E7%9B%AE%E5%85%AC%E5%BC%80%E8%AF%B4%E6%98%8E%E4%BC%9A%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜Independent Consultation Room
⟦BG|friday_c07s02|Independent%20Consultation%20Room⟧
⟦BGM|us09_friday_tension_low⟧
⟦IF|friday_c02_A⟧
旁白：Staff first check whether any personal relationship requires recusal. Clinical feedback remains welcome.
⟦ELSE⟧
旁白：Records show that personal contact was paused. Clinical feedback is handled independently.
⟦/IF⟧
旁白：A staff member provides separate forms for conflicts of interest and clinical feedback.
工作人员：“You can submit your professional opinion without disclosing irrelevant details of your private life.”
旁白：She explains options for recusing yourself from direct evaluation.
旁白：The electronic record documents the procedure without awarding any design additional points.
旁白：Only the rustling of pages breaks the silence. Last night's private conversation carries no special privilege through this door.
⟦MG|friday_extra11|%E7%8B%AC%E7%AB%8B%E5%92%A8%E8%AF%A2%E5%AE%A4%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜Riverside
⟦BG|friday_c07s03|Riverside⟧
⟦BGM|us09_friday_tension_low⟧
旁白：The bench is wet. Daniel stands beside the walkway reading a message from his firm.
Daniel：“You don't have to change what you think is right for the sake of my work.”
旁白：He switches off his screen, but his shoulders are visibly tense.
Daniel：“I like you. Wanting you to take my side at a meeting is a separate thing, and it needs to stay that way.”
旁白：His partners ask him to step down as lead on the local project.
⟦SET|friday_c07_seen⟧


# CHOICE｜How will you handle the professional conflict?
#### A｜Disclose the necessary relationship information and recuse yourself from direct evaluation
旁白：The necessary disclosure is filed, and independent staff take over direct evaluation.
⟦OPT|A|set%3Afriday_c07_A%2Cauthored~friday_c07_A⟧
旁白：The firm's partners ask Daniel to withdraw from the local project.
#### B｜Pause personal contact while continuing independent clinical feedback
旁白：Personal contact is paused. Clinical feedback continues through formal channels.
⟦OPT|B|set%3Afriday_c07_B%2Cauthored~friday_c07_B⟧
旁白：The firm's partners ask Daniel to withdraw from the local project.

# ·

# CHAPTER 8｜The Friday He Didn't Show
⟦GOAL|Decide%20how%20to%20respond%20to%20his%20absence|Decide%20how%20to%20respond%20to%20his%20absence⟧
⟦DONE|flag|friday_c08_seen|Discover the key fact|旁白：His personal assets secure the debt.⟧
⟦DONE|say|Express an intention to ask for honest disclosure and a new commitment, allowing trust to be rebuilt or stop regular dates but allow one explanation|Respond to his absence|旁白：His personal assets secure the debt. You can explain how you want to proceed.⟧

# SCENE｜Restaurant
⟦BG|friday_c08s01|Restaurant⟧
⟦BGM|us09_friday_tension_low⟧
⟦IF|friday_c07_A⟧
旁白：The necessary conflict disclosure is filed, and independent staff are handling direct evaluation.
⟦ELSE⟧
旁白：Personal contact is on hold, but clinical feedback continues through formal channels.
⟦/IF⟧
旁白：A waiter removes the second place setting from the reserved table.
旁白：Daniel doesn't arrive at the agreed time or at the public event. There is only a cancellation notice.
旁白：The notice offers no explanation, not even an alternative date.
旁白：The lights near the entrance go out one by one. The cashier begins counting the day's receipts.
旁白：The waiter passes the window table a third time and finally removes the untouched water glass.
⟦MG|friday_g04|%E5%A4%B1%E7%BA%A6%E7%9A%84%E7%9F%AD%E4%BF%A1⟧
⟦FREE⟧


# SCENE｜Public Exhibition Hall
⟦BG|friday_c08s02|Public%20Exhibition%20Hall⟧
⟦BGM|us09_friday_tension_low⟧
旁白：Elise is taking down one of the firm's exhibition boards.
Elise：“He's dealing with a credit renewal, not going on a date with me. You don't need to wonder about that.”
旁白：She puts her own documents into her bag, without divulging private bank information.
Elise：“If he's ready to tell you what's really happening, let him do it himself.”
Elise：“He's exceptionally good at making everyone think things are fine. I've spent too many evenings waiting because of that.”
⟦MG|friday_extra12|%E5%85%AC%E5%85%B1%E5%B1%95%E9%A6%86%20%C2%B7%20%E8%A7%82%E5%AF%9F%E4%B8%8E%E9%99%88%E8%BF%B0⟧
⟦FREE⟧


# SCENE｜Street Corner, the Next Day
⟦BG|friday_c08s03|Street%20Corner%2C%20the%20Next%20Day⟧
⟦BGM|us09_friday_tension_low⟧
旁白：A crease in Daniel's shirt cuff has gone unironed.
Daniel：“I canceled our plans without telling you why I was hiding.”
旁白：He admits the firm is under financial pressure. He doesn't ask you for forgiveness or money.
Daniel：“My own property is part of the collateral for the bank loan.”
Daniel：“I'd rather let you see me falling apart than leave you staring at an empty chair until closing time again.”
Daniel：“I walked past the restaurant twice yesterday and never went in. I wish I hadn't been such a coward.”
⟦SET|friday_c08_seen⟧


# CHOICE｜What would it take to trust him again?
#### A｜Ask for honest disclosure and a new commitment, allowing trust to be rebuilt
旁白：You agree that future cancellations require a timely explanation, with trust rebuilt through follow-through.
⟦OPT|A|set%3Afriday_c08_A%2Cauthored~friday_c08_A⟧
旁白：His personal assets secure the debt.
#### B｜Stop regular dates but allow one explanation
旁白：Regular dates are canceled. Only one mutually agreed opportunity to explain remains.
⟦OPT|B|set%3Afriday_c08_B%2Cauthored~friday_c08_B⟧
旁白：His personal assets secure the debt.

# ·

# CHAPTER 9｜You Finally See Him Without His Composure
⟦GOAL|See%20his%20vulnerability%20and%20choose%20what%20comes%20next|See%20his%20vulnerability%20and%20choose%20what%20comes%20next⟧
⟦DONE|flag|friday_c09_seen|Discover the key fact|旁白：Elise brings the formal documents to sell the studio.⟧
⟦DONE|say|Express an intention to discuss practical options together while preserving personal independence or make clear that his career is his responsibility and reduce contact|Choose your involvement|旁白：Elise brings the formal documents to sell the studio. You can explain how you want to proceed.⟧

# SCENE｜Studio
⟦BG|friday_c09s01|Studio⟧
⟦BGM|us09_friday_tension_low⟧
⟦IF|friday_c08_A⟧
旁白：You have agreed to timely explanations for cancellations and to rebuild trust through action.
⟦ELSE⟧
旁白：Regular dates are canceled. Only one agreed opportunity to explain remains.
⟦/IF⟧
旁白：Clearance labels cover the workshop that used to be full of models.
Daniel：“We may have to sell that cutting machine. I need to arrange departures for several employees, too.”
旁白：He shares staff plans he has permission to discuss, keeping employees' personal affairs private.
旁白：A model that hasn't been dismantled sits by the window, dated five years ago.
旁白：One corner of the little model is crooked. Beside it is a Christmas card drawn by an employee's child.
⟦MG|friday_extra13|%E5%B7%A5%E4%BD%9C%E5%AE%A4%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜Café
⟦BG|friday_c09s02|Caf%C3%A9⟧
⟦BGM|us09_friday_tension_low⟧
旁白：Two career options cover the table. He puts the Chicago position on top.
Daniel：“If I take this, at least I won't worry about next month's payroll.”
旁白：He rubs his forehead and admits he's made the decision sound easier than it was.
Daniel：“I was afraid you'd stop seeing the man who has everything under control.”
Daniel：“I miss you. I don't want to be brave enough to see you only when I have good news.”
Daniel：“I tried to write you an elegant explanation and deleted it seven times. In the end, maybe all you needed was the truth.”
⟦MG|friday_extra14|%E5%92%96%E5%95%A1%E9%A6%86%20%C2%B7%20%E5%8F%91%E8%A8%80%E4%B8%8E%E8%AE%B0%E5%BD%95⟧
⟦FREE⟧


# SCENE｜Park
⟦BG|friday_c09s03|Park⟧
⟦BGM|us09_friday_tension_low⟧
旁白：Children chase pigeons near the park bench.
Daniel：“You can just listen. You don't need to solve this, and you certainly don't need to spend money on me.”
旁白：He returns a sheet outlining his personal expenses to its envelope.
旁白：Someone is flying a kite. He watches the taut string and finally stops trying to hide how tired he is.
旁白：Elise tells him the formal sale documents have arrived at the office.
⟦SET|friday_c09_seen⟧


# CHOICE｜How involved do you want to be in his decision?
#### A｜Discuss practical options together while preserving personal independence
旁白：Daniel records independent career alternatives. You take on no financial obligations.
⟦OPT|A|set%3Afriday_c09_A%2Cauthored~friday_c09_A⟧
旁白：Elise brings the formal documents to sell the studio.
#### B｜Make clear that his career is his responsibility and reduce contact
旁白：Personal contact decreases. He handles his career and debt independently.
⟦OPT|B|set%3Afriday_c09_B%2Cauthored~friday_c09_B⟧
旁白：Elise brings the formal documents to sell the studio.

# ·

# CHAPTER 10｜Don't Make Me Your Reason to Stay
⟦GOAL|Let%20him%20own%20the%20decision%20to%20stay%20or%20leave|Let%20him%20own%20the%20decision%20to%20stay%20or%20leave⟧
⟦DONE|flag|friday_c10_seen|Discover the key fact|旁白：The Chicago employer rejects a remote trial arrangement.⟧
⟦DONE|say|Express an intention to encourage him to compare the three options independently or make clear that you won't endorse either choice and leave the decision to him|Respect his decision|旁白：The Chicago employer rejects a remote trial arrangement. You can explain how you want to proceed.⟧

# SCENE｜Studio Meeting Room
⟦BG|friday_c10s01|Studio%20Meeting%20Room⟧
⟦BGM|us09_friday_tension_low⟧
⟦IF|friday_c09_A⟧
旁白：Daniel has recorded independent career alternatives. You have no financial obligation.
⟦ELSE⟧
旁白：Personal contact has decreased, and he is managing his career and debt independently.
⟦/IF⟧
旁白：Two different plans for retaining or relocating staff are spread across the long table.
Elise：“The buyer is willing to keep most of our staff. Your small-team plan doesn't have any contracts yet.”
旁白：Daniel sets the projected costs on the table without invoking his private life.
旁白：The meeting secretary notes both proposals for comparison.
旁白：Both plans list who stays and who goes. For the first time, Daniel doesn't offer an immediate answer.
⟦MG|friday_g05|%E4%B8%89%E7%A7%8D%E5%B7%A5%E4%BD%9C%E6%96%B9%E6%A1%88⟧
⟦FREE⟧


# SCENE｜Street
⟦BG|friday_c10s02|Street⟧
⟦BGM|us09_friday_tension_low⟧
旁白：The red light takes forever to change. Daniel grips the handle of his folded umbrella.
Daniel：“For a moment, I wanted to tell you I'd stay for you.”
旁白：He looks at the pavement and thinks through his words again.
Daniel：“But if I stay, I need to know why I'm making that choice.”
Daniel：“I don't ever want to throw “I stayed for you” in your face during an argument.”
⟦MG|friday_extra15|%E8%A1%97%E9%81%93%20%C2%B7%20%E8%A7%82%E5%AF%9F%E4%B8%8E%E9%99%88%E8%BF%B0⟧
⟦FREE⟧


# SCENE｜Shared Apartment Terrace
⟦BG|friday_c10s03|Shared%20Apartment%20Terrace⟧
⟦BGM|us09_friday_tension_low⟧
旁白：He sketches a third option on a sticky note.
Daniel：“Downsize the team, take independent commissions, then ask about remote terms for the other job.”
旁白：He doesn't assign you a single responsibility.
旁白：He moves the terrace's lone chair aside. The city beyond it offers no answers.
旁白：A rejection appears on his phone: the employer in Chicago won't accept a remote trial period.
⟦SET|friday_c10_seen⟧


# CHOICE｜How will you respond to his career dilemma?
#### A｜Encourage him to compare the three options independently
旁白：He compares the three career options independently; you are not responsible for the decision.
⟦OPT|A|set%3Afriday_c10_A%2Cauthored~friday_c10_A⟧
旁白：The Chicago employer rejects a remote trial arrangement.
#### B｜Make clear that you won't endorse either choice and leave the decision to him
旁白：Daniel decides independently. Your feelings cannot be used as a promise or guarantee.
⟦OPT|B|set%3Afriday_c10_B%2Cauthored~friday_c10_B⟧
旁白：The Chicago employer rejects a remote trial arrangement.

# ·

# CHAPTER 11｜Your Ex-Husband's Wedding
⟦GOAL|Face%20the%20feelings%20stirred%20by%20your%20ex%27s%20wedding|Face%20the%20feelings%20stirred%20by%20your%20ex%27s%20wedding⟧
⟦DONE|flag|friday_c11_seen|Discover the key fact|旁白：Daniel receives the final Chicago contract deadline.⟧
⟦DONE|say|Express an intention to voluntarily share details of your former marriage and your needs or keep your past private and describe only your current needs|Share your feelings|旁白：Daniel receives the final Chicago contract deadline. You can explain how you want to proceed.⟧

# SCENE｜Hotel Public Café
⟦BG|friday_c11s01|Hotel%20Public%20Caf%C3%A9⟧
⟦BGM|us09_friday_tension_low⟧
⟦IF|friday_c10_A⟧
旁白：The three career options are being compared independently. You aren't responsible for the decision.
⟦ELSE⟧
旁白：Daniel will make his own decision, without treating your feelings as a promise or guarantee.
⟦/IF⟧
旁白：White flowers decorate the hotel's public café. The digital invitation lights up again.
旁白：Your ex-husband is getting married today. Whether you attend is up to you.
旁白：Guests in formal clothes pass through the lobby. The café remains open to everyone.
旁白：A congratulatory message appears on the invitation's public page.
旁白：The wedding countdown has reached zero. You once had a page just like it.
⟦MG|friday_extra16|%E9%85%92%E5%BA%97%E5%85%AC%E5%85%B1%E5%92%96%E5%95%A1%E5%8C%BA%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜Hotel Public Corridor
⟦BG|friday_c11s02|Hotel%20Public%20Corridor⟧
⟦BGM|us09_friday_tension_low⟧
旁白：The corridor leads to the exit. A text from your ex contains just one message.
前夫：“I hope you're doing well. You don't need to make a special trip for today.”
旁白：You can dismiss the reminder or put your phone away for a while.
旁白：Music drifts from the ballroom. The door at the far end of the corridor is open.
旁白：Applause and familiar wedding toasts spill through the doorway. At the other end of the corridor, everything is quiet.
⟦MG|friday_extra17|%E9%85%92%E5%BA%97%E5%85%AC%E5%85%B1%E8%B5%B0%E5%BB%8A%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜Street Corner
⟦BG|friday_c11s03|Street%20Corner⟧
⟦BGM|us09_friday_tension_low⟧
旁白：The florist is putting away buckets of flowers as Daniel stops at the agreed public meeting place.
Daniel：“If you want to talk about the past, I'll listen. If not, we can talk about today.”
旁白：He doesn't ask whether he's better than your ex-husband.
Daniel：“I don't want to compete with a man in your memories. Whatever you feel like saying today, I'll listen.”
旁白：At the same time, the final deadline for signing the Chicago contract arrives in his inbox.
⟦SET|friday_c11_seen⟧


# CHOICE｜How much of your past would you like to share?
#### A｜Voluntarily share details of your former marriage and your needs
旁白：Daniel learns only the personal history you choose to share with him.
⟦OPT|A|set%3Afriday_c11_A%2Cauthored~friday_c11_A⟧
旁白：Daniel receives the final Chicago contract deadline.
#### B｜Keep your past private and describe only your current needs
旁白：Details of the former marriage remain private. Only the needs you've expressed are retained.
⟦OPT|B|set%3Afriday_c11_B%2Cauthored~friday_c11_B⟧
旁白：Daniel receives the final Chicago contract deadline.

# ·

# CHAPTER 12｜She Was Never Your Rival
⟦GOAL|Hear%20his%20former%20fianc%C3%A9e%27s%20side%20of%20the%20story|Hear%20his%20former%20fianc%C3%A9e%27s%20side%20of%20the%20story⟧
⟦DONE|flag|friday_c12_seen|Discover the key fact|旁白：His out-of-town contract deadline and your promotion interview fall on the same day.⟧
⟦DONE|say|Express an intention to accept that he can rebuild trust through action or keep your distance and wait for him to follow through|Consider rebuilding trust|旁白：His out-of-town contract deadline and your promotion interview fall on the same day. You can explain how you want to proceed.⟧

# SCENE｜Architecture Exhibition
⟦BG|friday_c12s01|Architecture%20Exhibition⟧
⟦BGM|us09_friday_tension_low⟧
⟦IF|friday_c11_A⟧
旁白：Daniel knows the facts about your former marriage that you voluntarily shared.
⟦ELSE⟧
旁白：Your former marriage remains private, and Daniel knows only the current needs you've expressed.
⟦/IF⟧
旁白：The old house model has been tagged for removal.
Elise：“He arranged every detail back then. But I didn't want a life someone else had already filled in for me.”
旁白：Elise peels her name from the display card and slips it into a storage bag.
Elise：“We didn't get married. That doesn't mean I want him to be unhappy forever.”
Elise：“He'll remember every anniversary for you. Back then, all I wanted was for him to ask me if I was actually happy.”
⟦MG|friday_extra18|%E5%BB%BA%E7%AD%91%E5%B1%95%20%C2%B7%20%E8%A7%82%E5%AF%9F%E4%B8%8E%E9%99%88%E8%BF%B0⟧
⟦FREE⟧


# SCENE｜Public Meeting Room
⟦BG|friday_c12s02|Public%20Meeting%20Room⟧
⟦BGM|us09_friday_tension_low⟧
⟦IF|friday_c08_A⟧
旁白：He shows the record of timely explanations since the canceled event, acknowledging that rebuilding trust takes time.
⟦ELSE⟧
旁白：Regular dates remain canceled. Explanations must come through agreed channels.
⟦/IF⟧
旁白：Staff handover and debt arrangements are listed on the glass board.
Elise：“Let's deal with the rest formally. We can't run a business the way we used to handle our engagement.”
旁白：Daniel hands the revised list to the minute-taker.
旁白：The two confirm their respective responsibilities instead of exchanging personal promises.
旁白：The people who once planned a wedding together now sit at the same table planning how to move forward separately.
⟦MG|friday_extra19|%E5%85%AC%E5%85%B1%E4%BC%9A%E8%AE%AE%E5%AE%A4%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜Riverside
⟦BG|friday_c12s03|Riverside⟧
⟦BGM|us09_friday_tension_low⟧
旁白：The wind ruffles Daniel's hair.
Daniel：“I used to think loving someone meant shielding her from every risk.”
旁白：He pauses, looking at you earnestly.
Daniel：“I'm beginning to understand that loving someone also means accepting that her decisions might be different from mine.”
旁白：Two reminders appear side by side on his phone: his contract deadline and your promotion interview fall on the same day.
⟦SET|friday_c12_seen⟧


# CHOICE｜How do you want him to earn your trust?
#### A｜Accept that he can rebuild trust through action
旁白：Rebuilding trust depends on follow-through, not verbal assurances.
⟦OPT|A|set%3Afriday_c12_A%2Cauthored~friday_c12_A⟧
旁白：His out-of-town contract deadline and your promotion interview fall on the same day.
#### B｜Keep your distance and wait for him to follow through
旁白：Personal distance remains in place. Future meetings require your confirmation.
⟦OPT|B|set%3Afriday_c12_B%2Cauthored~friday_c12_B⟧
旁白：His out-of-town contract deadline and your promotion interview fall on the same day.

# ·

# CHAPTER 13｜Neither of You Can Afford to Lose
⟦GOAL|Choose%20a%20path%20that%20respects%20your%20career%20and%20feelings|Choose%20a%20path%20that%20respects%20your%20career%20and%20feelings⟧
⟦DONE|flag|friday_c13_seen|Discover the key fact|旁白：The eighth Friday has arrived.⟧
⟦DONE|say|Express an intention to discuss a specific plan for long-distance dating or alternating visits or pause the relationship so each of you can make an independent decision|Decide on future plans|旁白：The eighth Friday has arrived. You can explain how you want to proceed.⟧

# SCENE｜Hospital Lecture Hall
⟦BG|friday_c13s01|Hospital%20Lecture%20Hall⟧
⟦BGM|us09_friday_tension_low⟧
⟦IF|friday_c12_A⟧
旁白：Trust depends on demonstrated follow-through rather than promises alone.
⟦ELSE⟧
旁白：Personal distance remains in place. Further meetings require your confirmation.
⟦/IF⟧
旁白：The screen displays the requirements for leading the new center.
主任：“This role demands more of your time, but it offers greater control over your schedule.”
旁白：A colleague places the interview materials on an empty chair.
旁白：You have a career opportunity of your own. You don't need to wait for another person's news.
旁白：The new title appears on the large screen. Your interview date lands in the final square of that countdown.
⟦MG|friday_extra20|%E5%8C%BB%E9%99%A2%E8%AE%B2%E5%BA%A7%E5%8E%85%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜Station Café
⟦BG|friday_c13s02|Station%20Caf%C3%A9⟧
⟦BGM|us09_friday_tension_low⟧
⟦IF|friday_c07_A⟧
旁白：The recusal is on record, and the promotion discussion is independent of the design team.
⟦ELSE⟧
旁白：Clinical records remain on independent channels. Personal contact is not resumed by default.
⟦/IF⟧
旁白：Daniel places the out-of-town contract and the local project estimate separately on the table.
Daniel：“These options have very different income and risk profiles. I'm still working through the numbers.”
旁白：He writes the deadline for his personal decision on a sticky note.
Daniel：“You don't need to move your interview because of my contract.”
Daniel：“If you get that job, I'd love to be the first to hear about it. But don't wait for my news first.”
⟦FREE⟧


# SCENE｜Bookshop
⟦BG|friday_c13s03|Bookshop⟧
⟦BGM|us09_friday_tension_low⟧
旁白：The bookshop is about to close, and an employee returns several travel guides to the shelf.
Daniel：“If we keep seeing each other, how would you want it to work? If we don't, you don't owe me an explanation.”
旁白：He opens the schedules for both cities without booking a ticket for you.
旁白：On the bookshop calendar, that long-discussed Friday is no longer far away. It's today.
旁白：The date on the wall confirms that the eighth Friday has arrived.
⟦SET|friday_c13_seen⟧


⟦MG|friday_g06|%E4%B8%A4%E4%BB%BD%E6%97%A5%E5%8E%86⟧
# CHOICE｜What kind of future would you consider together?
#### A｜Discuss a specific plan for long-distance dating or alternating visits
旁白：A proposed visit schedule is created without purchasing tickets in advance.
⟦OPT|A|set%3Afriday_c13_A%2Cauthored~friday_c13_A⟧
旁白：The eighth Friday has arrived.
#### B｜Pause the relationship so each of you can make an independent decision
旁白：The relationship decision is postponed while you each finalize your career choices independently.
⟦OPT|B|set%3Afriday_c13_B%2Cauthored~friday_c13_B⟧
旁白：The eighth Friday has arrived.

# ·

# CHAPTER 14｜The Last Friday
⟦GOAL|Decide%20how%20to%20spend%20the%20last%20Friday|Decide%20how%20to%20spend%20the%20last%20Friday⟧
⟦DONE|flag|friday_c14_seen|Discover the key fact|旁白：A new local project invitation arrives after you have both made your decisions.⟧
⟦DONE|say|Express an intention to confirm a mutual wish to keep trying and agree on a communication schedule or make this evening a goodbye or a pause|Respond to goodbye|旁白：A new local project invitation arrives after you have both made your decisions. You can explain how you want to proceed.⟧

# SCENE｜Restaurant
⟦BG|friday_c14s01|Restaurant⟧
⟦BGM|us09_friday_warm_piano⟧
⟦IF|friday_c13_A⟧
旁白：A proposed visit schedule is awaiting confirmation, without advance bookings.
⟦ELSE⟧
旁白：The relationship is on hold while you each finalize your own career decisions.
⟦/IF⟧
旁白：It's the same window table where you met. The seasonal menu has changed once since then.
旁白：Daniel sets down a sheet with his final career choice written on it.
Daniel：“This time I'll tell you the facts first, then listen to what you want to do.”
旁白：The waiter clears the extra place settings without asking if you'll reserve a table next week.
Daniel：“Over these eight weeks, what scared me most wasn't leaving the city. It was the thought that the word Friday might make you feel nothing but regret.”
Daniel：“When we met, eight weeks seemed like ages. Now I don't even want this cup of coffee to go cold.”
⟦MG|friday_extra21|%E9%A4%90%E5%8E%85%20%C2%B7%20%E8%A7%82%E5%AF%9F%E4%B8%8E%E9%99%88%E8%BF%B0⟧
⟦FREE⟧


# SCENE｜Riverside
⟦BG|friday_c14s02|Riverside⟧
⟦BGM|us09_friday_warm_piano⟧
旁白：Riverside lights come on one by one as he takes out his confirmed work arrangements.
Daniel：“Whether I stay or go, the consequences are mine.”
旁白：He folds the paper again and waits to hear how you feel.
旁白：A boat passes in the distance. Neither of you has to catch it.
旁白：The scattered lights on the water hold no boat back. The city seems long accustomed to goodbyes.
⟦MG|friday_extra22|%E6%B2%B3%E8%BE%B9%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜Train Platform
⟦BG|friday_c14s03|Train%20Platform⟧
⟦BGM|us09_friday_warm_piano⟧
旁白：The departure board begins listing the evening trains. Daniel stands behind the safety line.
Daniel：“I'm afraid I might never see you again. But I won't ask you to stop me from leaving.”
旁白：His phone vibrates once. For the moment, he doesn't look.
旁白：The platform board updates the next train, but he doesn't use the remaining minutes to demand a promise.
旁白：A new local project invitation appears in his inbox, sent after your conversation.
⟦SET|friday_c14_seen⟧


# CHOICE｜Is this a new beginning or a goodbye?
#### A｜Confirm a mutual wish to keep trying and agree on a communication schedule
旁白：Only mutually agreed trial contact arrangements take effect.
⟦OPT|A|set%3Afriday_c14_A%2Cauthored~friday_c14_A⟧
旁白：A new local project invitation arrives after you have both made your decisions.
#### B｜Make this evening a goodbye or a pause
旁白：Tonight becomes a point of separation. Future private contact requires renewed agreement.
⟦OPT|B|set%3Afriday_c14_B%2Cauthored~friday_c14_B⟧
旁白：A new local project invitation arrives after you have both made your decisions.

# ·

# CHAPTER 15｜Days Without a Countdown
⟦GOAL|See%20whether%20he%20can%20keep%20a%20promise%20without%20a%20deadline|See%20whether%20he%20can%20keep%20a%20promise%20without%20a%20deadline⟧
⟦DONE|flag|friday_c15_seen|Discover the key fact|旁白：On a Tuesday instead of a Friday, he suggests an ordinary date.⟧
⟦DONE|say|Express an intention to express a wish for a relationship that makes room for both your lives or keep the friendship or continue living independently|Define everyday contact|旁白：On a Tuesday instead of a Friday, he suggests an ordinary date. You can explain how you want to proceed.⟧

# SCENE｜Public Exhibition of the Hospital's New Building
⟦BG|friday_c15s01|Public%20Exhibition%20of%20the%20Hospital%27s%20New%20Building⟧
⟦BGM|us09_friday_warm_piano⟧
⟦IF|friday_c14_A⟧
旁白：Only mutually agreed trial contact arrangements are in effect.
⟦ELSE⟧
旁白：Tonight marked a pause; further personal contact requires renewed agreement.
⟦/IF⟧
旁白：The public display has been updated with the final circulation plan and review process.
项目经理：“Clinical feedback was evaluated independently. The new version is now publicly displayed.”
旁白：Someone removes a photograph of the old model from the board.
旁白：Your professional judgment has not been invalidated by anyone's romantic relationship.
旁白：A little light is back on in the model's previously removed waiting area. Your clinical judgment has made a difference of its own.
⟦MG|friday_extra23|%E5%8C%BB%E9%99%A2%E6%96%B0%E6%A5%BC%E5%85%AC%E5%BC%80%E5%B1%95%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜Public Coffee Shop
⟦BG|friday_c15s02|Public%20Coffee%20Shop⟧
⟦BGM|us09_friday_warm_piano⟧
⟦IF|friday_c13_A⟧
旁白：The two-city plan lists possible dates only. No unconfirmed tickets have been purchased.
⟦ELSE⟧
旁白：Each career decision has been finalized, with neither person expected to relocate by default.
⟦/IF⟧
旁白：Daniel brings his new work schedule and confirmation of the completed handover.
Daniel：“I promised not to disappear when things got difficult. These are the times I can actually commit to this week.”
旁白：He doesn't describe unfulfilled promises as accomplishments.
旁白：Two blank sticky notes remain on the table. The next meeting still needs agreement from both of you.
Daniel：“I got here ten minutes early today. Not to buy forgiveness. I finally learned not to keep people waiting.”
⟦MG|friday_extra24|%E5%85%AC%E5%85%B1%E5%92%96%E5%95%A1%E5%BA%97%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜Community Kitchen
⟦BG|friday_c15s03|Community%20Kitchen⟧
⟦BGM|us09_friday_warm_piano⟧
旁白：A gentle bubbling comes from the pot. He turns off the heat as instructed.
Daniel：“At least I didn't burn the tomato sauce this time.”
旁白：He puts a dish on the communal table for anyone who would like some.
旁白：Steam rises from the pot. This time no one is treating dinner as a task that must be completed.
Daniel：“If you'd like, we could have dinner next Tuesday. We don't have to wait until Friday.”
⟦SET|friday_c15_seen⟧


# CHOICE｜What kind of everyday relationship do you want?
#### A｜Express a wish for a relationship that makes room for both your lives
旁白：The relationship can become part of ordinary weekdays, with each invitation still requiring confirmation.
⟦OPT|A|set%3Afriday_c15_A%2Cauthored~friday_c15_A⟧
旁白：On a Tuesday instead of a Friday, he suggests an ordinary date.
#### B｜Keep the friendship or continue living independently
旁白：Romantic arrangements do not resume by default. Only the relationship you explicitly permit remains.
⟦OPT|B|set%3Afriday_c15_B%2Cauthored~friday_c15_B⟧
旁白：On a Tuesday instead of a Friday, he suggests an ordinary date.

# ·

# CHAPTER 16｜Every Day Belongs to Her
⟦GOAL|Choose%20the%20life%20you%20actually%20want|Choose%20the%20life%20you%20actually%20want⟧
⟦DONE|flag|friday_c16_seen|Discover the key fact|旁白：Friday is no longer your only escape from life.⟧
⟦DONE|say|Confirm a relationship arrangement for the next stage, or decline romance or remain friends|Choose your own life|旁白：Friday is no longer your only escape from life. You can explain how you want to proceed.⟧

# SCENE｜City at Dawn
⟦BG|friday_c16s01|City%20at%20Dawn⟧
⟦BGM|us09_friday_warm_piano⟧
⟦IF|friday_c15_A⟧
旁白：The relationship can be part of ordinary life, with each invitation still requiring confirmation.
⟦ELSE⟧
旁白：Romantic arrangements have not automatically resumed. Only the relationship you have agreed to remains.
⟦/IF⟧
旁白：Morning commuters carry breakfast from a coffee cart toward the subway.
旁白：New time off appears in your personal calendar.
旁白：Your hospital shifts and personal plans appear on separate screens.
旁白：Today, you need no one's permission to decide how to use your free time.
旁白：A blank square on your calendar is no longer a period of waiting. It's a whole day you can use however you want.
⟦MG|friday_extra25|%E5%9F%8E%E5%B8%82%E6%B8%85%E6%99%A8%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜Familiar Restaurant
⟦BG|friday_c16s02|Familiar%20Restaurant⟧
⟦BGM|us09_friday_warm_piano⟧
旁白：The server turns the window table's reservation sign to available.
Daniel：“I used to think this place was my escape from work. Then I realized life shouldn't have just one escape route.”
旁白：He places the menu on the table without ordering for you in advance.
旁白：The clock passes seven, just as it does on any ordinary weekday.
Daniel：“If one evening you don't want to see anybody, you can keep it for yourself.”
⟦MG|friday_extra26|%E7%86%9F%E6%82%89%E9%A4%90%E5%8E%85%20%C2%B7%20%E5%9C%BA%E6%99%AF%E9%87%8D%E5%BB%BA⟧
⟦FREE⟧


# SCENE｜Entrance Porch
⟦BG|friday_c16s03|Entrance%20Porch⟧
⟦BGM|us09_friday_warm_piano⟧
旁白：A gentle evening breeze crosses the porch. Daniel stands at the bottom of the steps.
Daniel：“Next time, if you feel like seeing me, tell me when it suits you.”
旁白：He doesn't automatically extend the eight-week arrangement.
旁白：The restaurant doorbell chimes. Beyond it lie countless evenings that haven't been planned yet.
旁白：The street outside leads to many places. Friday is only one starting point.
⟦SET|friday_c16_seen⟧


# CHOICE｜What kind of life do you want now?
#### A｜Both agree to continue dating and their work locations are compatible
旁白：On Tuesday evening, two new recipes lie on the table at the shared kitchen. Daniel arrives at the time you both agreed on. The hours after dinner are left open. Every day is yours to arrange.
⟦OPT|A|set%3Afriday_c16_A%2Cauthored~friday_c16_A⟧
旁白：Friday is no longer your only escape from life.
#### B｜Both voluntarily agree to a long-distance relationship and confirm a communication schedule
旁白：The train from Chicago arrives and he steps out with a weekend bag. You can adjust next month’s schedule together. Your meetings are no longer governed by a countdown.
⟦OPT|B|set%3Afriday_c16_B%2Cauthored~friday_c16_B⟧
旁白：Friday is no longer your only escape from life.
#### C｜Both are willing to maintain limited contact while trust is still being rebuilt
旁白：The reservation at the familiar restaurant is for an ordinary coffee. Daniel arrives on time, starting with an action rather than a promise. Any next meeting remains a mutual decision.
⟦OPT|C|set%3Afriday_c16_C%2Cauthored~friday_c16_C⟧
旁白：Friday is no longer your only escape from life.
#### D｜Decline a romantic relationship or end contact
旁白：Another Friday comes. The hospital lights recede behind you, and the window table is open to everyone. No standing date occupies your calendar. You can eat alone or begin a different life.
⟦OPT|D|set%3Afriday_c16_D%2Cauthored~friday_c16_D⟧
旁白：Friday is no longer your only escape from life.

# ·
