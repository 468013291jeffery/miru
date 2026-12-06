# CHAPTER 1｜Yesterday's Interviewer
⟦GOAL|Decide how to handle the unexpected inheritance⟧
⟦DONE|flag|heiress_01_fact|Learn the key information|Narrator: The city lights up beyond the floor-to-ceiling windows. An old tape recorder sits on the desk.⟧
⟦DONE|say|Express one of these intentions: Accept the assets and request a complete inventory; Request an independent legal review; Put off signing while gathering information; or another equally viable approach.|Express your intention|Adrian: I know part of the story. You can ask me, or you can find out for yourself.⟧

# SCENE｜Corporate recruitment lobby
⟦BG|bg_c01s01|Corporate recruitment lobby, 09:00; Present: Recruitment manager, Adrian; The manager who turned you down yesterday is still at the same desk. Your résumé is right there.⟧
⟦TIME|09:00⟧
Narrator: The manager who turned you down yesterday is still at the same desk. Your résumé is right there.
Manager: Sorry, the position's been filled.
Adrian: Take another look at her name. She's the lawful heir to this company.
Narrator: The manager bolts upright, spilling coffee across your résumé.
Adrian: You're in charge of your schedule today. You don't owe anyone an explanation.
⟦FREE⟧

# SCENE｜Boardroom
⟦BG|bg_c01s02|Boardroom, 11:00; Present: Victoria, Julian, Adrian; An empty chair waits at the head of the table. Your surname is engraved on its nameplate.⟧
⟦TIME|11:00⟧
Narrator: An empty chair waits at the head of the table. Your surname is engraved on its nameplate.
Victoria: Having money doesn't qualify you to run a company.
Julian: Yesterday she wasn't good enough to work here. Today you're terrified she might be your boss?
Adrian: She doesn't need your flattery to prove anything.
Julian: Then let her tell me what she wants.
⟦FREE⟧

# SCENE｜Manhattan penthouse
⟦BG|bg_c01s03|Manhattan penthouse, 19:00; Present: Dante, Adrian; The city lights up beyond the floor-to-ceiling windows. An old tape recorder sits on the desk.⟧
⟦TIME|19:00⟧
Narrator: The city lights up beyond the floor-to-ceiling windows. An old tape recorder sits on the desk.
Dante: Your father left this. I haven't listened to it.
Recording: One of these four men ruined our lives, sweetheart. Another gave up everything for you.
Narrator: Adrian's hand hovers over the recorder. Then he slides it back toward you.
Adrian: I know part of the story. You can ask me, or you can find out for yourself.
⟦SET|heiress_01_fact⟧
# CHOICE｜Decide how to handle the unexpected inheritance
#### A｜Accept the assets and request a complete inventory
Narrator: The attorney begins the transfer process; any employment decisions remain separate.
⟦OPT|A|set:heiress_01_a⟧
#### B｜Request an independent legal review
Narrator: The bank holds the transfer open and grants the independent reviewer access.
⟦OPT|B|set:heiress_01_b⟧
#### C｜Put off signing while gathering information
Narrator: The estate remains under administration and your right to review is preserved.
⟦OPT|C|set:heiress_01_c⟧
#·
Narrator: An old photograph slips out of the recorder. A younger Adrian stands beside your mother.

# CHAPTER 2｜A Fortune Overnight
⟦GOAL|Decide how to use your wealth and investigate the anonymous support⟧
⟦DONE|flag|heiress_02_fact|Learn the key information|Narrator: Robert arrives with the original ledger of anonymous payments, its pages worn at the edges.⟧
⟦DONE|say|Express one of these intentions: Trace the anonymous payments; Set a personal spending budget; Leave the assets untouched; or another equally viable approach.|Express your intention|Robert: If you want to identify the payer, I'll arrange an independent audit with your authorization.⟧

# SCENE｜Private bank lounge
⟦BG|bg_c02s01|Private bank lounge, 10:00; Present: Robert, Adrian; A bank officer lays out separate inventories for cash and company shares.⟧
⟦TIME|10:00⟧
⟦IF|heiress_01_a⟧
Narrator: The previous arrangement still stands: The attorney begins the transfer process; any employment decisions remain separate.
⟦/IF⟧
⟦IF|heiress_01_b⟧
Narrator: The previous arrangement still stands: The bank holds the transfer open and grants the independent reviewer access.
⟦/IF⟧
⟦IF|heiress_01_c⟧
Narrator: The previous arrangement still stands: The estate remains under administration and your right to review is preserved.
⟦/IF⟧
Narrator: A bank officer lays out separate inventories for cash and company shares.
Robert: After the estate settlement, you'll have one billion dollars in cash. The shares are on top of that.
Adrian: Decide how you want to live first. Nobody gets to insist you run the company.
Robert: There's also an older ledger. Someone paid a family's rent for more than ten years.
⟦FREE⟧

# SCENE｜Private fitting room
⟦BG|bg_c02s02|Private fitting room, 14:00; Present: Eleanor; An entire season's collection hangs on the racks; the sales associate leaves the order form blank.⟧
⟦TIME|14:00⟧
Narrator: An entire season's collection hangs on the racks; the sales associate leaves the order form blank.
Eleanor: Buy what you love. You don't have to buy the whole store to prove a point.
Narrator: An associate recognizes you from yesterday, when you asked about a discounted coat, and rushes to bring tea.
Eleanor: Or buy nothing. The price tag doesn't get to decide your taste.
⟦FREE⟧

# SCENE｜Estate study
⟦BG|bg_c02s03|Estate study, 20:00; Present: Robert, Eleanor; Robert arrives with the original ledger of anonymous payments, its pages worn at the edges.⟧
⟦TIME|20:00⟧
Narrator: Robert arrives with the original ledger of anonymous payments, its pages worn at the edges.
Robert: The earliest payments predate your adulthood. They went to family members or landlords.
Eleanor: I recognize the envelopes. Your father's assistant used them.
Robert: If you want to identify the payer, I'll arrange an independent audit with your authorization.
⟦SET|heiress_02_fact⟧
# CHOICE｜Decide how to use your wealth and investigate the anonymous support
#### A｜Trace the anonymous payments
Narrator: The accountant begins tracing the transfers.
⟦OPT|A|set:heiress_02_a⟧
#### B｜Set a personal spending budget
Narrator: The bank prepares a budget without making withdrawals.
⟦OPT|B|set:heiress_02_b⟧
#### C｜Leave the assets untouched
Narrator: The assets remain unchanged; the payment records remain accessible.
⟦OPT|C|set:heiress_02_c⟧
#·
Narrator: The transfer memo names your mother, but the payer's name is redacted.

# CHAPTER 3｜The Deal He Postponed
⟦GOAL|Distinguish Julian's invitation from his business motives⟧
⟦DONE|flag|heiress_03_fact|Learn the key information|Narrator: The sunset catches Julian's watch as he sets a dinner invitation apart from the acquisition papers.⟧
⟦DONE|say|Express one of these intentions: Accept a personal invitation separate from the deal; Discuss business only; Decline both invitations; or another equally viable approach.|Express your intention|Julian: If you want to look into my past, I won't stop you.⟧

# SCENE｜Corner breakfast diner
⟦BG|bg_c03s01|Corner breakfast diner, 08:30; Present: Julian; Julian sits in an expensive suit on a plastic chair, studying a handwritten menu.⟧
⟦TIME|08:30⟧
⟦IF|heiress_02_a⟧
Narrator: The previous arrangement still stands: The accountant begins tracing the transfers.
⟦/IF⟧
⟦IF|heiress_02_b⟧
Narrator: The previous arrangement still stands: The bank prepares a budget without making withdrawals.
⟦/IF⟧
⟦IF|heiress_02_c⟧
Narrator: The previous arrangement still stands: The assets remain unchanged; the payment records remain accessible.
⟦/IF⟧
Narrator: Julian sits in an expensive suit on a plastic chair, studying a handwritten menu.
Julian: I owe you a normal morning. Assuming you want one.
Narrator: His assistant gestures frantically from the doorway. An international meeting is about to start.
Julian: Reschedule it. And that has nothing to do with whether you take my offer.
⟦FREE⟧

# SCENE｜Corporate negotiation room
⟦BG|bg_c03s02|Corporate negotiation room, 13:00; Present: Julian, Robert; A dollar coin rests beside an acquisition proposal.⟧
⟦TIME|13:00⟧
Narrator: A dollar coin rests beside an acquisition proposal.
Julian: The dollar buys a failing subsidiary, and I take on its debts. It doesn't buy you.
Robert: An independent valuation takes time. There's no need to sign today.
Julian: Don't give me better terms because I bought breakfast. I want you to win fair and square.
⟦FREE⟧

# SCENE｜Private club terrace
⟦BG|bg_c03s03|Private club terrace, 18:00; Present: Julian; The sunset catches Julian's watch as he sets a dinner invitation apart from the acquisition papers.⟧
⟦TIME|18:00⟧
Narrator: The sunset catches Julian's watch as he sets a dinner invitation apart from the acquisition papers.
Julian: I'm ambitious about the deal. I'm curious about you. Those are two different things.
Narrator: An old newspaper clipping about a factory peeks out from beneath the envelope.
Julian: If you want to look into my past, I won't stop you.
⟦SET|heiress_03_fact⟧
# CHOICE｜Distinguish Julian's invitation from his business motives
#### A｜Accept a personal invitation separate from the deal
Narrator: The date is arranged according to your wishes; business terms stay separate.
⟦OPT|A|set:heiress_03_a⟧
#### B｜Discuss business only
Narrator: The private invitation is set aside and the offer goes to advisers.
⟦OPT|B|set:heiress_03_b⟧
#### C｜Decline both invitations
Narrator: Julian withdraws today's plans without affecting your existing rights.
⟦OPT|C|set:heiress_03_c⟧
#·
Narrator: A newspaper clipping Julian leaves behind reveals that his company bought the factory where your mother worked.

# CHAPTER 4｜The One-Dollar Painting
⟦GOAL|Explore Noah's history with the company⟧
⟦DONE|flag|heiress_04_fact|Learn the key information|Narrator: Maya sets the exhibition register on the table. An old emblem is visible behind the frame.⟧
⟦DONE|say|Express one of these intentions: Buy the painting on Noah's terms; Decline to buy, but ask about its history; Leave the gallery for now; or another equally viable approach.|Express your intention|Noah: Would you rather talk about the painting or the past? Either is fine.⟧

# SCENE｜Independent gallery
⟦BG|bg_c04s01|Independent gallery, 11:00; Present: Noah, Maya; Collectors crowd around a painting, but Noah pushes away a multimillion-dollar offer.⟧
⟦TIME|11:00⟧
⟦IF|heiress_03_a⟧
Narrator: The previous arrangement still stands: The date is arranged according to your wishes; business terms stay separate.
⟦/IF⟧
⟦IF|heiress_03_b⟧
Narrator: The previous arrangement still stands: The private invitation is set aside and the offer goes to advisers.
⟦/IF⟧
⟦IF|heiress_03_c⟧
Narrator: The previous arrangement still stands: Julian withdraws today's plans without affecting your existing rights.
⟦/IF⟧
Narrator: Collectors crowd around a painting, but Noah pushes away a multimillion-dollar offer.
Noah: It doesn't go to the highest bidder.
Maya: You just turned down the biggest buyer in town.
Noah: If you genuinely like it, it's yours for a dollar. But you're free to say no.
⟦FREE⟧

# SCENE｜Gallery studio
⟦BG|bg_c04s02|Gallery studio, 14:00; Present: Noah; Beside a half-dry canvas lies a newspaper from the year the factory closed.⟧
⟦TIME|14:00⟧
Narrator: Beside a half-dry canvas lies a newspaper from the year the factory closed.
Noah: My mother worked there. She never found steady work again after it shut down.
Narrator: He turns the page to the corporate announcement, leaving the directors' names visible.
Noah: I won't blame you for your father's mistakes. But I won't pretend they never happened, either.
⟦FREE⟧

# SCENE｜Gallery back room
⟦BG|bg_c04s03|Gallery back room, 17:00; Present: Noah, Maya; Maya sets the exhibition register on the table. An old emblem is visible behind the frame.⟧
⟦TIME|17:00⟧
Narrator: Maya sets the exhibition register on the table. An old emblem is visible behind the frame.
Noah: That's the workers' mutual aid society. My mother belonged to it.
Maya: If you want the original records, I can point you to the public archives.
Noah: Would you rather talk about the painting or the past? Either is fine.
⟦SET|heiress_04_fact⟧
# CHOICE｜Explore Noah's history with the company
#### A｜Buy the painting on Noah's terms
Narrator: The agreed price and provenance are recorded.
⟦OPT|A|set:heiress_04_a⟧
#### B｜Decline to buy, but ask about its history
Narrator: The painting stays in the gallery; Noah may share the public history.
⟦OPT|B|set:heiress_04_b⟧
#### C｜Leave the gallery for now
Narrator: Future contact remains possible without presuming romance.
⟦OPT|C|set:heiress_04_c⟧
#·
Narrator: The back of the frame bears the same emblem as your mother's old pendant.

# CHAPTER 5｜The Entire City Awaits Your Dance
⟦GOAL|Decide your social and public boundaries at the gala⟧
⟦DONE|flag|heiress_05_fact|Learn the key information|Narrator: Dante recognizes a name on the donor wall.⟧
⟦DONE|say|Express one of these intentions: Accept a dance invitation of your choice; Attend independently; Skip the ball or leave early; or another equally viable approach.|Express your intention|Narrator: He moves his hand so you can read the entire inscription.⟧

# SCENE｜Estate dressing room
⟦BG|bg_c05s01|Estate dressing room, 17:00; Present: Eleanor; Three invitation cards sit before the mirror, each with a different time and reason.⟧
⟦TIME|17:00⟧
⟦IF|heiress_04_a⟧
Narrator: The previous arrangement still stands: The agreed price and provenance are recorded.
⟦/IF⟧
⟦IF|heiress_04_b⟧
Narrator: The previous arrangement still stands: The painting stays in the gallery; Noah may share the public history.
⟦/IF⟧
⟦IF|heiress_04_c⟧
Narrator: The previous arrangement still stands: Future contact remains possible without presuming romance.
⟦/IF⟧
Narrator: Three invitation cards sit before the mirror, each with a different time and reason.
Eleanor: One wants a dance, one wants to talk business, and one just wants to make sure you get home safely.
Narrator: She places the three cards separately, without ranking them.
Eleanor: Tonight isn't about who stands beside you. It's about where you want to stand.
⟦FREE⟧

# SCENE｜Charity ballroom
⟦BG|bg_c05s02|Charity ballroom, 20:00; Present: Julian, Adrian, Noah; Beneath the chandelier, Julian offers his hand. Adrian waits quietly nearby.⟧
⟦TIME|20:00⟧
Narrator: Beneath the chandelier, Julian offers his hand. Adrian waits quietly nearby.
Julian: One dance. I promise not to mention stocks.
Adrian: If you'd prefer to avoid the press, I can show you a quiet exit.
Noah: There's an outdoor exhibition in the courtyard. No dancing required.
Narrator: None of them decides for you.
⟦FREE⟧

# SCENE｜Gala donor exhibition
⟦BG|bg_c05s03|Gala donor exhibition, 21:30; Present: Maya, Dante; Dante recognizes a name on the donor wall.⟧
⟦TIME|21:30⟧
Narrator: Dante recognizes a name on the donor wall.
Maya: Most of the original beneficiaries worked at the factory.
Dante: My mother received help from this fund, too.
Narrator: He moves his hand so you can read the entire inscription.
⟦SET|heiress_05_fact⟧
# CHOICE｜Decide your social and public boundaries at the gala
#### A｜Accept a dance invitation of your choice
Narrator: Only the invitation you accept takes effect; the others respect your choice.
⟦OPT|A|set:heiress_05_a⟧
#### B｜Attend independently
Narrator: The organizers provide a seat of your own.
⟦OPT|B|set:heiress_05_b⟧
#### C｜Skip the ball or leave early
Narrator: Other ways to meet remain available; no relationship penalty follows.
⟦OPT|C|set:heiress_05_c⟧
#·
Narrator: The donor list includes a fund established in your mother's name.

# CHAPTER 6｜The Bodyguard Knows Your Past
⟦GOAL|Discover why Dante recognizes the heirloom⟧
⟦DONE|flag|heiress_06_fact|Learn the key information|Narrator: Dante puts the keys away and produces a photograph he's kept for years.⟧
⟦DONE|say|Express one of these intentions: Discuss the heirloom and family with Dante; Request corroborating records; Pause the personal discussion; or another equally viable approach.|Express your intention|Dante: If you'd rather someone else handle this part of the investigation, I'll understand.⟧

# SCENE｜Estate courtyard
⟦BG|bg_c06s01|Estate courtyard, 09:00; Present: Dante; Dante straightens an umbrella by the car and spots a pendant from the box of heirlooms.⟧
⟦TIME|09:00⟧
⟦IF|heiress_05_a⟧
Narrator: The previous arrangement still stands: Only the invitation you accept takes effect; the others respect your choice.
⟦/IF⟧
⟦IF|heiress_05_b⟧
Narrator: The previous arrangement still stands: The organizers provide a seat of your own.
⟦/IF⟧
⟦IF|heiress_05_c⟧
Narrator: The previous arrangement still stands: Other ways to meet remain available; no relationship penalty follows.
⟦/IF⟧
Narrator: Dante straightens an umbrella by the car and spots a pendant from the box of heirlooms.
Dante: I recognize that. Your mother helped pay my mother's hospital bills.
Narrator: The man who rarely jokes falls silent for a long moment.
Dante: I took this job for personal reasons. You don't owe me anything.
⟦FREE⟧

# SCENE｜Mutual aid society office
⟦BG|bg_c06s02|Mutual aid society office, 13:00; Present: Dante, Maya; Lists of workers cover the walls; old aid receipts remain in the filing cabinet.⟧
⟦TIME|13:00⟧
Narrator: Lists of workers cover the walls; old aid receipts remain in the filing cabinet.
Maya: These donation records are public. Private information requires separate permission.
Dante: I can prove she helped my family. I don't know what happened between her and the company.
Narrator: He sets a receipt bearing your mother's signature on the table.
⟦FREE⟧

# SCENE｜Estate garage
⟦BG|bg_c06s03|Estate garage, 19:00; Present: Dante; Dante puts the keys away and produces a photograph he's kept for years.⟧
⟦TIME|19:00⟧
Narrator: Dante puts the keys away and produces a photograph he's kept for years.
Dante: A lawyer was investigating the factory back then. I remember his surname.
Narrator: A. Vale is written on the back, dated before your father was reported missing.
Dante: If you'd rather someone else handle this part of the investigation, I'll understand.
⟦SET|heiress_06_fact⟧
# CHOICE｜Discover why Dante recognizes the heirloom
#### A｜Discuss the heirloom and family with Dante
Narrator: He may share his firsthand experiences without claiming knowledge he lacks.
⟦OPT|A|set:heiress_06_a⟧
#### B｜Request corroborating records
Narrator: He contacts the mutual aid society for public records.
⟦OPT|B|set:heiress_06_b⟧
#### C｜Pause the personal discussion
Narrator: Dante keeps professional distance and continues his work.
⟦OPT|C|set:heiress_06_c⟧
#·
Narrator: The photographer's name and the date of Adrian's engagement letter match.

# CHAPTER 7｜The Birthday Records
⟦GOAL|Clarify Adrian's connection to the anonymous support⟧
⟦DONE|flag|heiress_07_fact|Learn the key information|Narrator: Adrian stands by the window, his cuff links reflecting the city lights.⟧
⟦DONE|say|Express one of these intentions: Let Adrian explain the past; Request independent verification; Decline the personal conversation; or another equally viable approach.|Express your intention|Adrian: You can learn the truth before deciding whether you want me here.⟧

# SCENE｜Penthouse breakfast area
⟦BG|bg_c07s01|Penthouse breakfast area, 08:00; Present: Adrian, Eleanor; A simple breakfast sits beside a handwritten birthday card.⟧
⟦TIME|08:00⟧
⟦IF|heiress_06_a⟧
Narrator: The previous arrangement still stands: He may share his firsthand experiences without claiming knowledge he lacks.
⟦/IF⟧
⟦IF|heiress_06_b⟧
Narrator: The previous arrangement still stands: He contacts the mutual aid society for public records.
⟦/IF⟧
⟦IF|heiress_06_c⟧
Narrator: The previous arrangement still stands: Dante keeps professional distance and continues his work.
⟦/IF⟧
Narrator: A simple breakfast sits beside a handwritten birthday card.
Eleanor: This wasn't written today. It's been in the old files for years.
Adrian: Back then, all I knew were the family's basic details.
Narrator: He hands you the entire envelope instead of taking the card away.
⟦FREE⟧

# SCENE｜Law firm archive
⟦BG|bg_c07s02|Law firm archive, 13:00; Present: Adrian; Document boxes are arranged by year, from before you were an adult to last year.⟧
⟦TIME|13:00⟧
Narrator: Document boxes are arranged by year, from before you were an adult to last year.
Adrian: The support came from a trust. I covered a few payments myself before reimbursement.
Adrian: I accepted a confidential assignment from your father. That doesn't give me a claim on your life now.
Narrator: He separates the verified payments from his own compensation records.
⟦FREE⟧

# SCENE｜Penthouse windows
⟦BG|bg_c07s03|Penthouse windows, 21:00; Present: Adrian; Adrian stands by the window, his cuff links reflecting the city lights.⟧
⟦TIME|21:00⟧
Narrator: Adrian stands by the window, his cuff links reflecting the city lights.
Adrian: If you only want me to be your lawyer, I'll respect that.
Narrator: A blank termination-of-engagement form rests on the table.
Adrian: You can learn the truth before deciding whether you want me here.
⟦SET|heiress_07_fact⟧
# CHOICE｜Clarify Adrian's connection to the anonymous support
#### A｜Let Adrian explain the past
Narrator: He may disclose his limited knowledge and his role in the aid.
⟦OPT|A|set:heiress_07_a⟧
#### B｜Request independent verification
Narrator: An independent attorney keeps the ledger and checks the payments.
⟦OPT|B|set:heiress_07_b⟧
#### C｜Decline the personal conversation
Narrator: Adrian stops asking and leaves a formal handover arrangement available.
⟦OPT|C|set:heiress_07_c⟧
#·
Narrator: An unsent birthday card bears the instruction: Do not give to the heir.

# CHAPTER 8｜The Masquerade
⟦GOAL|Address the conflict of interest exposed at the masquerade⟧
⟦DONE|flag|heiress_08_fact|Learn the key information|Narrator: Maya sets a lawfully obtained meeting agenda on the table.⟧
⟦DONE|say|Express one of these intentions: Demand an explanation of the private meeting; Preserve the evidence for review; Leave the event; or another equally viable approach.|Express your intention|Narrator: The title of a draft board resolution shows through the folder.⟧

# SCENE｜Private museum ballroom
⟦BG|bg_c08s01|Private museum ballroom, 20:00; Present: Julian, Noah, Victoria; Music fills the masked ball as Victoria speaks quietly with a familiar figure.⟧
⟦TIME|20:00⟧
⟦IF|heiress_07_a⟧
Narrator: The previous arrangement still stands: He may disclose his limited knowledge and his role in the aid.
⟦/IF⟧
⟦IF|heiress_07_b⟧
Narrator: The previous arrangement still stands: An independent attorney keeps the ledger and checks the payments.
⟦/IF⟧
⟦IF|heiress_07_c⟧
Narrator: The previous arrangement still stands: Adrian stops asking and leaves a formal handover arrangement available.
⟦/IF⟧
Narrator: Music fills the masked ball as Victoria speaks quietly with a familiar figure.
Julian: Everyone's wearing a mask tonight. Rather fitting for this crowd.
Noah: Some of them don't usually need one.
Narrator: Victoria spots you and folds a document.
⟦FREE⟧

# SCENE｜Museum side corridor
⟦BG|bg_c08s02|Museum side corridor, 20:40; Present: Adrian, Victoria; In the dim corridor, Adrian holds a sealed file.⟧
⟦TIME|20:40⟧
Narrator: In the dim corridor, Adrian holds a sealed file.
Victoria: Didn't you take the original assignment to stop the inheritance?
Adrian: I terminated that engagement. Stop trying to use it as leverage.
Narrator: They notice you and fall silent.
⟦FREE⟧

# SCENE｜Museum lounge
⟦BG|bg_c08s03|Museum lounge, 21:15; Present: Adrian, Maya; Maya sets a lawfully obtained meeting agenda on the table.⟧
⟦TIME|21:15⟧
Narrator: Maya sets a lawfully obtained meeting agenda on the table.
Maya: A private meeting doesn't prove wrongdoing. But these dates need checking.
Adrian: I should have explained the conflict first. You have the right to ask me to step aside.
Narrator: The title of a draft board resolution shows through the folder.
⟦SET|heiress_08_fact⟧
# CHOICE｜Address the conflict of interest exposed at the masquerade
#### A｜Demand an explanation of the private meeting
Narrator: Those involved must explain themselves to independent advisers.
⟦OPT|A|set:heiress_08_a⟧
#### B｜Preserve the evidence for review
Narrator: The photographs and meeting records go to compliance staff.
⟦OPT|B|set:heiress_08_b⟧
#### C｜Leave the event
Narrator: You retain the evidence and your personal space.
⟦OPT|C|set:heiress_08_c⟧
#·
Narrator: The meeting papers contain a draft board resolution to block your inheritance.

# CHAPTER 9｜The Most Expensive Apology
⟦GOAL|Judge the meaning of Julian's proposed restitution⟧
⟦DONE|flag|heiress_09_fact|Learn the key information|Narrator: Julian removes his watch, revealing a dark mark around his wrist.⟧
⟦DONE|say|Express one of these intentions: Request independent review of the restitution; Accept the apology without promising cooperation; Reject a private settlement; or another equally viable approach.|Express your intention|Julian: You don't have to forgive me. This document still belongs in the investigation.⟧

# SCENE｜Former factory site
⟦BG|bg_c09s01|Former factory site, 10:00; Present: Julian, Maya; Several former workers stand outside the shuttered factory.⟧
⟦TIME|10:00⟧
⟦IF|heiress_08_a⟧
Narrator: The previous arrangement still stands: Those involved must explain themselves to independent advisers.
⟦/IF⟧
⟦IF|heiress_08_b⟧
Narrator: The previous arrangement still stands: The photographs and meeting records go to compliance staff.
⟦/IF⟧
⟦IF|heiress_08_c⟧
Narrator: The previous arrangement still stands: You retain the evidence and your personal space.
⟦/IF⟧
Narrator: Several former workers stand outside the shuttered factory.
Julian: When I bought the company, I chose the fastest way to restructure it.
Maya: Do you know how many families lost their income?
Julian: Back then I only looked at spreadsheets. That's on me.
⟦FREE⟧

# SCENE｜Restructuring hearing room
⟦BG|bg_c09s02|Restructuring hearing room, 15:00; Present: Julian, Robert; Julian hands a restitution plan to an independent reviewer, not to you for signature.⟧
⟦TIME|15:00⟧
Narrator: Julian hands a restitution plan to an independent reviewer, not to you for signature.
Julian: I'm not calling this money a gift to you.
Robert: The affected people must decide whether to accept it.
Narrator: Reporters begin recording the unexpected admission.
⟦FREE⟧

# SCENE｜Café window seat
⟦BG|bg_c09s03|Café window seat, 18:00; Present: Julian; Julian removes his watch, revealing a dark mark around his wrist.⟧
⟦TIME|18:00⟧
Narrator: Julian removes his watch, revealing a dark mark around his wrist.
Julian: I'm good at winning. That doesn't mean I've never been wrong.
Narrator: He puts a copy of the acquisition approval on the table.
Julian: You don't have to forgive me. This document still belongs in the investigation.
⟦SET|heiress_09_fact⟧
# CHOICE｜Judge the meaning of Julian's proposed restitution
#### A｜Request independent review of the restitution
Narrator: The proposal is reviewed by an outside organization.
⟦OPT|A|set:heiress_09_a⟧
#### B｜Accept the apology without promising cooperation
Narrator: The apology is recorded; business and romantic relationships stay unchanged.
⟦OPT|B|set:heiress_09_b⟧
#### C｜Reject a private settlement
Narrator: Formal claims channels remain available to affected families.
⟦OPT|C|set:heiress_09_c⟧
#·
Narrator: Julian's acquisition records reveal someone else approved the layoffs.

# CHAPTER 10｜A Day Without the Money
⟦GOAL|Choose your own pace of life⟧
⟦DONE|flag|heiress_10_fact|Learn the key information|Narrator: Eleanor leaves the former neighbor's contact card on the table.⟧
⟦DONE|say|Express one of these intentions: Plan an ordinary day of your choosing; Arrange a luxury break; Rest alone; or another equally viable approach.|Express your intention|Eleanor: Rest tomorrow or keep investigating. It's up to you.⟧

# SCENE｜Old apartment neighborhood
⟦BG|bg_c10s01|Old apartment neighborhood, 10:00; Present: Noah, former neighbor; The familiar bakery is still there. Even the sign hasn't changed.⟧
⟦TIME|10:00⟧
⟦IF|heiress_09_a⟧
Narrator: The previous arrangement still stands: The proposal is reviewed by an outside organization.
⟦/IF⟧
⟦IF|heiress_09_b⟧
Narrator: The previous arrangement still stands: The apology is recorded; business and romantic relationships stay unchanged.
⟦/IF⟧
⟦IF|heiress_09_c⟧
Narrator: The previous arrangement still stands: Formal claims channels remain available to affected families.
⟦/IF⟧
Narrator: The familiar bakery is still there. Even the sign hasn't changed.
Noah: Doesn't matter what watch you're wearing. Coffee's still three dollars here.
Neighbor: Your father? I saw a man come looking for your mother once.
Narrator: Noah leaves the conversation to you instead of asking on your behalf.
⟦FREE⟧

# SCENE｜Neighborhood park
⟦BG|bg_c10s02|Neighborhood park, 14:00; Present: Dante; Dante sets a bag of bakery bread on a bench. He's not wearing his usual uniform.⟧
⟦TIME|14:00⟧
Narrator: Dante sets a bag of bakery bread on a bench. He's not wearing his usual uniform.
Dante: No formal schedule today. If you'd prefer me to leave, I'll wait elsewhere.
Narrator: He watches the people walking by, looking less tense than usual.
Dante: Sometimes a perfectly ordinary day is the hardest thing to come by.
⟦FREE⟧

# SCENE｜Penthouse living room
⟦BG|bg_c10s03|Penthouse living room, 19:00; Present: Eleanor; Eleanor leaves the former neighbor's contact card on the table.⟧
⟦TIME|19:00⟧
Narrator: Eleanor leaves the former neighbor's contact card on the table.
Eleanor: He's willing to describe what he saw, though he may not remember everything.
Narrator: The skyline looks as it always does, and your estate account hasn't changed because of today's choices.
Eleanor: Rest tomorrow or keep investigating. It's up to you.
⟦SET|heiress_10_fact⟧
# CHOICE｜Choose your own pace of life
#### A｜Plan an ordinary day of your choosing
Narrator: Companions join only by invitation; your assets are unchanged.
⟦OPT|A|set:heiress_10_a⟧
#### B｜Arrange a luxury break
Narrator: The housekeeper offers options and budgets; spending requires confirmation.
⟦OPT|B|set:heiress_10_b⟧
#### C｜Rest alone
Narrator: Others respect your space and everyday events remain available.
⟦OPT|C|set:heiress_10_c⟧
#·
Narrator: An old neighbor has information about a visit your father once made.

# CHAPTER 11｜The Lawyer's Old Contract
⟦GOAL|Decide how to handle your trust and professional relationship with Adrian⟧
⟦DONE|flag|heiress_11_fact|Learn the key information|Narrator: Eleanor brings the meeting summary. Adrian waits outside the door instead of walking in.⟧
⟦DONE|say|Express one of these intentions: Terminate or replace his engagement; Keep him with independent supervision; Defer the decision; or another equally viable approach.|Express your intention|Eleanor: You don't have to decide tonight who you'll trust for the rest of your life.⟧

# SCENE｜Corporate records room
⟦BG|bg_c11s01|Corporate records room, 09:00; Present: Maya, Robert; Robert opens an audited file. Its cover describes an old engagement to prevent the inheritance transfer.⟧
⟦TIME|09:00⟧
⟦IF|heiress_10_a⟧
Narrator: The previous arrangement still stands: Companions join only by invitation; your assets are unchanged.
⟦/IF⟧
⟦IF|heiress_10_b⟧
Narrator: The previous arrangement still stands: The housekeeper offers options and budgets; spending requires confirmation.
⟦/IF⟧
⟦IF|heiress_10_c⟧
Narrator: The previous arrangement still stands: Others respect your space and everyday events remain available.
⟦/IF⟧
Narrator: Robert opens an audited file. Its cover describes an old engagement to prevent the inheritance transfer.
Maya: The payer is connected to the board chair. The date is before your father's death.
Robert: Adrian's firm received the payment.
Narrator: His signature appears below, along with a later termination date.
⟦FREE⟧

# SCENE｜Law firm meeting room
⟦BG|bg_c11s02|Law firm meeting room, 14:00; Present: Adrian, independent attorney; Adrian lays out his conflict-of-interest disclosure.⟧
⟦TIME|14:00⟧
Narrator: Adrian lays out his conflict-of-interest disclosure.
Adrian: I took that assignment. Then I found the evidence didn't support what they wanted.
Adrian: Ending it was the right thing to do. It doesn't mean you have to forgive me.
Independent attorney: Whether he continues to represent you is entirely your decision.
⟦FREE⟧

# SCENE｜Penthouse study
⟦BG|bg_c11s03|Penthouse study, 20:00; Present: Adrian, Eleanor; Eleanor brings the meeting summary. Adrian waits outside the door instead of walking in.⟧
⟦TIME|20:00⟧
Narrator: Eleanor brings the meeting summary. Adrian waits outside the door instead of walking in.
Adrian: If you want me gone, I'll hand everything over properly.
Narrator: An attachment identifies another possible beneficiary, whose claim has not been verified.
Eleanor: You don't have to decide tonight who you'll trust for the rest of your life.
⟦SET|heiress_11_fact⟧
# CHOICE｜Decide how to handle your trust and professional relationship with Adrian
#### A｜Terminate or replace his engagement
Narrator: An independent attorney takes over; Adrian remains available as a witness.
⟦OPT|A|set:heiress_11_a⟧
#### B｜Keep him with independent supervision
Narrator: Third-party oversight and disclosure requirements are added.
⟦OPT|B|set:heiress_11_b⟧
#### C｜Defer the decision
Narrator: The documents are preserved for later review.
⟦OPT|C|set:heiress_11_c⟧
#·
Narrator: The contract's appendix names another potential claimant to the inheritance.

# CHAPTER 12｜The Second Heir
⟦GOAL|Respond to the newly asserted inheritance claim⟧
⟦DONE|flag|heiress_12_fact|Learn the key information|Narrator: Two envelopes lie on the table, sealed years apart.⟧
⟦DONE|say|Express one of these intentions: Request a neutral legal determination; Arrange a nonbinding conversation; Decline private contact; or another equally viable approach.|Express your intention|Narrator: One envelope is titled, About the mistakes I made.⟧

# SCENE｜Corporate reception room
⟦BG|bg_c12s01|Corporate reception room, 10:00; Present: Victoria, Morgan Vale, Robert; An unfamiliar adult woman enters the meeting room and places a birth record on the table.⟧
⟦TIME|10:00⟧
⟦IF|heiress_11_a⟧
Narrator: The previous arrangement still stands: An independent attorney takes over; Adrian remains available as a witness.
⟦/IF⟧
⟦IF|heiress_11_b⟧
Narrator: The previous arrangement still stands: Third-party oversight and disclosure requirements are added.
⟦/IF⟧
⟦IF|heiress_11_c⟧
Narrator: The previous arrangement still stands: The documents are preserved for later review.
⟦/IF⟧
Narrator: An unfamiliar adult woman enters the meeting room and places a birth record on the table.
Morgan: I don't know if my claim is valid. But I deserve to know where I came from.
Victoria: This is the inheritance risk I warned you about.
Robert: The documents require independent verification. Nobody decides this from a single sheet of paper.
⟦FREE⟧

# SCENE｜Private mediation room
⟦BG|bg_c12s02|Private mediation room, 14:00; Present: Morgan, independent attorney; Morgan unfolds a letter her mother left behind.⟧
⟦TIME|14:00⟧
Narrator: Morgan unfolds a letter her mother left behind.
Morgan: I'm not here to steal your life. I'm tired of being treated as if I don't exist.
Independent attorney: Biological relationships, beneficiary status and the validity of the will are separate questions.
Narrator: Your father's contact details appear at the bottom of the letter.
⟦FREE⟧

# SCENE｜Estate library
⟦BG|bg_c12s03|Estate library, 19:00; Present: Eleanor, Robert; Two envelopes lie on the table, sealed years apart.⟧
⟦TIME|19:00⟧
Narrator: Two envelopes lie on the table, sealed years apart.
Eleanor: Your father knew someone might come looking for you.
Robert: We need to verify each document separately. A family heirloom isn't proof of everything.
Narrator: One envelope is titled, About the mistakes I made.
⟦SET|heiress_12_fact⟧
# CHOICE｜Respond to the newly asserted inheritance claim
#### A｜Request a neutral legal determination
Narrator: The claim goes through neutral proceedings without freezing lawfully transferred, undisputed assets.
⟦OPT|A|set:heiress_12_a⟧
#### B｜Arrange a nonbinding conversation
Narrator: The claimant has an opportunity to speak; no settlement is imposed.
⟦OPT|B|set:heiress_12_b⟧
#### C｜Decline private contact
Narrator: Formal notices and representation remain available.
⟦OPT|C|set:heiress_12_c⟧
#·
Narrator: The claimant's letter shows that your father anticipated the dispute.

# CHAPTER 13｜Your Father's Other Letter
⟦GOAL|Decide how to address the company's historical responsibility⟧
⟦DONE|flag|heiress_13_fact|Learn the key information|Narrator: Robert sets years of board voting records on the table.⟧
⟦DONE|say|Express one of these intentions: Support a public inquiry and restitution plan; Verify the evidence privately first; Leave the inquiry but preserve the records; or another equally viable approach.|Express your intention|Robert: Your decision concerns the assets and governance rights you actually control.⟧

# SCENE｜Estate library
⟦BG|bg_c13s01|Estate library, 09:00; Present: Eleanor, Robert; Eleanor opens the envelope found last night and lays the letter face up.⟧
⟦TIME|09:00⟧
⟦IF|heiress_12_a⟧
Narrator: The previous arrangement still stands: The claim goes through neutral proceedings without freezing lawfully transferred, undisputed assets.
⟦/IF⟧
⟦IF|heiress_12_b⟧
Narrator: The previous arrangement still stands: The claimant has an opportunity to speak; no settlement is imposed.
⟦/IF⟧
⟦IF|heiress_12_c⟧
Narrator: The previous arrangement still stands: Formal notices and representation remain available.
⟦/IF⟧
Narrator: Eleanor opens the envelope found last night and lays the letter face up.
Letter: I thought saving the company meant saving everyone. I was wrong.
Robert: He admits approving the restructuring and left records of remedial efforts.
Narrator: The dates match the factory's closure.
⟦FREE⟧

# SCENE｜Factory mutual aid society
⟦BG|bg_c13s02|Factory mutual aid society, 14:00; Present: Noah, Maya; Noah places a copy of your father's letter beside a photograph of his mother's workplace.⟧
⟦TIME|14:00⟧
Narrator: Noah places a copy of your father's letter beside a photograph of his mother's workplace.
Noah: Some people spent their entire lives waiting for that apology.
Maya: Making it mean something takes participation from the people affected, not just a press conference.
Noah: You can have your own position. I'm entitled to my feelings, too.
⟦FREE⟧

# SCENE｜Corporate compliance office
⟦BG|bg_c13s03|Corporate compliance office, 18:00; Present: Robert, Victoria; Robert sets years of board voting records on the table.⟧
⟦TIME|18:00⟧
Narrator: Robert sets years of board voting records on the table.
Victoria: If you make this public, I expect every director's decision to be reviewed.
Narrator: The list includes your father, current directors and executives who have since left.
Robert: Your decision concerns the assets and governance rights you actually control.
⟦SET|heiress_13_fact⟧
# CHOICE｜Decide how to address the company's historical responsibility
#### A｜Support a public inquiry and restitution plan
Narrator: An independent body preserves evidence; restitution is reviewed separately.
⟦OPT|A|set:heiress_13_a⟧
#### B｜Verify the evidence privately first
Narrator: The records are preserved and public disclosure is delayed.
⟦OPT|B|set:heiress_13_b⟧
#### C｜Leave the inquiry but preserve the records
Narrator: Affected people may continue their own investigation.
⟦OPT|C|set:heiress_13_c⟧
#·
Narrator: The final line points to an unpublished list of board votes.

# CHAPTER 14｜What a Billion Can't Buy
⟦GOAL|Define the boundary between financial responsibility and private life⟧
⟦DONE|flag|heiress_14_fact|Learn the key information|Narrator: Four private invitations from different people sit on the desk. None carries business conditions.⟧
⟦DONE|say|Express one of these intentions: Keep management control and establish oversight; Appoint professional managers; Explore a sale or philanthropic plan; or another equally viable approach.|Express your intention|Eleanor: You can finally decide what's worth your time.⟧

# SCENE｜Corporate meeting room
⟦BG|bg_c14s01|Corporate meeting room, 10:00; Present: Robert, Victoria; The voting records and governance proposals lie side by side.⟧
⟦TIME|10:00⟧
⟦IF|heiress_13_a⟧
Narrator: The previous arrangement still stands: An independent body preserves evidence; restitution is reviewed separately.
⟦/IF⟧
⟦IF|heiress_13_b⟧
Narrator: The previous arrangement still stands: The records are preserved and public disclosure is delayed.
⟦/IF⟧
⟦IF|heiress_13_c⟧
Narrator: The previous arrangement still stands: Affected people may continue their own investigation.
⟦/IF⟧
Narrator: The voting records and governance proposals lie side by side.
Victoria: You can stay or leave. This company can't keep treating people's lives as collateral.
Robert: Retaining control, delegating or selling all require formal processes.
Narrator: Your qualifications are no longer being judged by your family background.
⟦FREE⟧

# SCENE｜Estate greenhouse
⟦BG|bg_c14s02|Estate greenhouse, 15:00; Present: Noah, Dante; Noah leans an unfinished painting against the window. Dante replaces a broken light.⟧
⟦TIME|15:00⟧
Narrator: Noah leans an unfinished painting against the window. Dante replaces a broken light.
Noah: Even if you do nothing tomorrow, today is still worth living.
Dante: You can delegate the schedule. Or keep a whole day for yourself.
Narrator: The greenhouse falls quiet. Neither man presses for an answer.
⟦FREE⟧

# SCENE｜Penthouse study
⟦BG|bg_c14s03|Penthouse study, 20:00; Present: Eleanor; Four private invitations from different people sit on the desk. None carries business conditions.⟧
⟦TIME|20:00⟧
Narrator: Four private invitations from different people sit on the desk. None carries business conditions.
Eleanor: These are invitations, not assignments you have to complete.
Narrator: A board meeting notice lies quietly beside them.
Eleanor: You can finally decide what's worth your time.
⟦SET|heiress_14_fact⟧
# CHOICE｜Define the boundary between financial responsibility and private life
#### A｜Keep management control and establish oversight
Narrator: New governance arrangements begin; personal relationships remain independent.
⟦OPT|A|set:heiress_14_a⟧
#### B｜Appoint professional managers
Narrator: A search begins while you retain your lawful shareholder rights.
⟦OPT|B|set:heiress_14_b⟧
#### C｜Explore a sale or philanthropic plan
Narrator: Independent valuation and review begin; no automatic sale occurs.
⟦OPT|C|set:heiress_14_c⟧
#·
Narrator: Four distinctly personal invitations arrive at your home on the same day.

# CHAPTER 15｜The Heiress's Choice
⟦GOAL|Choose a direction for your life while keeping your freedom⟧
⟦DONE|flag|heiress_15_fact|Learn the key information|Narrator: The city lights come on, one by one. Your old pendant is still on the table.⟧
⟦DONE|say|Express one of these intentions: Continue running the company and building a life; Focus on personal freedom; Keep your options open; or another equally viable approach.|Express your intention|Eleanor: Where would you like to go tomorrow? Or would you rather sleep in?⟧

# SCENE｜Corporate executive floor
⟦BG|bg_c15s01|Corporate executive floor, 10:00; Present: Robert, Victoria; The proposal questioning your qualifications has been replaced by an annual plan your side can review.⟧
⟦TIME|10:00⟧
⟦IF|heiress_14_a⟧
Narrator: The previous arrangement still stands: New governance arrangements begin; personal relationships remain independent.
⟦/IF⟧
⟦IF|heiress_14_b⟧
Narrator: The previous arrangement still stands: A search begins while you retain your lawful shareholder rights.
⟦/IF⟧
⟦IF|heiress_14_c⟧
Narrator: The previous arrangement still stands: Independent valuation and review begin; no automatic sale occurs.
⟦/IF⟧
Narrator: The proposal questioning your qualifications has been replaced by an annual plan your side can review.
Robert: Your previous decisions remain in the governance record.
Victoria: We can keep working together or formally make other arrangements.
Narrator: The city outside hasn't changed since day one. Your choices have.
⟦FREE⟧

# SCENE｜Estate terrace
⟦BG|bg_c15s02|Estate terrace, 16:00; Present: Eleanor, Dante; Drinks wait on the terrace, and the driveway leads toward the city.⟧
⟦TIME|16:00⟧
Narrator: Drinks wait on the terrace, and the driveway leads toward the city.
Dante: If you'd like to travel, I can help plan security. You're also free to go alone.
Eleanor: People you like are welcome here. Nobody has to stay because of the story.
Narrator: She lays out the invitations that haven't received an answer.
⟦FREE⟧

# SCENE｜Penthouse windows
⟦BG|bg_c15s03|Penthouse windows, 21:00; Present: Eleanor; The city lights come on, one by one. Your old pendant is still on the table.⟧
⟦TIME|21:00⟧
Narrator: The city lights come on, one by one. Your old pendant is still on the table.
Eleanor: This is your life, not a second will your father left behind.
Narrator: Your assets, relationships, findings and previous decisions remain part of your history.
Eleanor: Where would you like to go tomorrow? Or would you rather sleep in?
⟦SET|heiress_15_fact⟧
# CHOICE｜Choose a direction for your life while keeping your freedom
#### A｜Continue running the company and building a life
Narrator: Ongoing business and daily-life events become available.
⟦OPT|A|set:heiress_15_a⟧
#### B｜Focus on personal freedom
Narrator: Travel, art and independent social events become available.
⟦OPT|B|set:heiress_15_b⟧
#### C｜Keep your options open
Narrator: Daily interactions continue without a fixed long-term direction.
⟦OPT|C|set:heiress_15_c⟧
#·
Narrator: Tomorrow's calendar is blank, waiting for you to write the next entry.
