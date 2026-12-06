#!/usr/bin/env python3
"""MIRU · 功能入口页（SEO 第二阶段，2026-12-06）

老板的新定位：MIRU 不再只是「AI 男友 / AI 陪伴」，而是 AI 原生互动娱乐平台 ——
品牌语「Create Any World. Live Any Life.」，官网 SEO 标题「MIRU – AI Roleplay, Games & Simulators」。
在 gen_seo.py（作品页）、gen_pseo.py（角色页、男友类型、恋爱套路）之后跑，补上按「功能」分的入口页：

  ai-roleplay.html             AI Roleplay（S）
  ai-character-chat.html       AI Character Chat（S）
  ai-simulator.html            AI Simulator（S）
  ai-game-maker.html           AI Game Maker（S）
  ai-interactive-stories.html  AI Interactive Stories（S）
  ai-world-builder.html        AI World Builder（A）
  ai-dating-simulator.html     AI Dating Simulator（女性向长尾）
  ai-otome-game.html           AI Otome Game（女性向长尾）
  ai-visual-novel-maker.html   AI Visual Novel Maker（A）

每页：独立 Title / Description / H1、能做什么、怎么玩、作品推荐（线上真实作品）、在线体验和创作入口、相关入口、FAQ、结构化数据。
原则：只写 MIRU 现在真的有的功能；作品推荐只用线上作品，成人向不出现；某页一部可推荐的都没有时照样生成（功能页本身是说明），但不放空列表。
最后：所有静态页的导航加上功能入口；sitemap.xml、llms.txt 补上这些页面。拉取失败不影响已有页面。
"""
import os, re, sys, json, datetime
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gen_seo as G

SITE, E, page, ROOT = G.SITE, G.E, G.page, G.ROOT
SLOGAN = "Create Any World. Live Any Life."

def tt(w):
    return (w.get("en") or {}).get("title") or w.get("title") or ""

def hook(w):
    return (w.get("en") or {}).get("hook") or w.get("hook") or ""

def story_card(w):
    img = ('<img src="' + E(w["cover"]) + '" alt="' + E(tt(w)) + '" loading="lazy">') if w.get("cover") else ""
    return '<a class="card" href="/stories/' + E(w["slug"]) + '.html">' + img + '<span class="t"><b>' + E(tt(w)) + "</b><small>" + E(hook(w)) + "</small></span></a>"

def app_card(w, kind):
    cov = G.absu(w.get("cover") or "")
    img = ('<img src="' + E(cov) + '" alt="' + E(w.get("title") or "") + '" loading="lazy">') if cov else ""
    return '<a class="card" href="/">' + img + '<span class="t"><b>' + E(w.get("title") or "") + "</b><small>" + E(kind + (" · by " + w["author"] if w.get("author") else "")) + "</small></span></a>"

def crumbs(items):
    return {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + u} for i, (n, u) in enumerate(items)]}

def faq_ld(faq):
    return {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in faq]}

HUBS = [
    # path, nav name, title, desc, h1, hook, paragraphs, can-do bullets, steps, faq, feature tag
    dict(path="ai-roleplay.html", name="AI Roleplay",
         title="AI Roleplay — Play Any Character, Live Any Story | MIRU",
         desc="Free AI roleplay in your browser: step into fantasy, romance, mystery and anime-style worlds, talk to AI characters in your own words and change how the story ends.",
         h1="AI Roleplay", hook="Step into a world and play yourself — the characters answer in their own voice.",
         paras=["On MIRU, roleplay happens inside a world with real stakes: every character has a personality, secrets and a past, and the story remembers what you said and chose.",
                "Type anything — a line of dialogue, an *action*, a (thought) — and the scene continues around you. Play an official story, a character card made by the community, or a world you build yourself."],
         can=["Roleplay in written stories with chapters, choices and multiple endings", "Chat one-on-one with characters from any story or community character card", "Switch between visual-novel and chat-bubble layouts", "Pick narrative point of view and reply length", "Your choices and key moments carry across chapters"],
         steps=["Open miru.plus and pick a story or a character", "Say or do anything — dialogue, *actions* or (thoughts)", "Watch relationships, stats and the plot react to you"],
         faq=[("What is AI roleplay on MIRU?", "Interactive roleplay where you play yourself inside a story or with a character card, and fictional characters reply with AI inside their written personality, while the story keeps track of your choices."),
              ("What genres can I roleplay?", "Romance, fantasy, mystery, supernatural, workplace, school-life and more, plus BL and GL stories and community-made worlds."),
              ("Is MIRU AI roleplay free?", "Yes, you can start for free in your browser; optional extras use in-app diamonds, which you can also earn by playing.")],
         feat="stories"),
    dict(path="ai-character-chat.html", name="AI Character Chat",
         title="AI Character Chat — Talk to Characters Who Remember You | MIRU",
         desc="Chat with AI characters from interactive stories and community character cards. They remember your choices, keep their personality and react to what you do. Free at miru.plus.",
         h1="AI Character Chat", hook="Characters with a story behind them — and a memory of yours.",
         paras=["Every MIRU character belongs to a world: a role, a voice, secrets and relationships. Talk to them in your own words; their replies stay inside the personality written for them.",
                "Make your own character card, import a SillyTavern-style card with its status panel and world entries, publish it, and let others chat with your character."],
         can=["Chat with characters from official stories", "Create a character card in minutes, or import an existing character card", "Status panels with stats that change as you talk", "Export and import long-term memory", "Publish characters to Discover for others to chat with"],
         steps=["Choose a character from a story or the community", "Talk in your own words — or press a suggested reply", "Come back later: the character remembers"],
         faq=[("Can I create my own AI character?", "Yes. Use the character-card editor, generate one with AI, or import an existing card; you can keep it private or publish it to Discover."),
              ("Are the characters real people?", "No. All characters are fictional adults. Their live replies are generated by AI within each character's written personality and boundaries."),
              ("Do characters remember past chats?", "Yes. Key moments and your choices are saved with the conversation, and you can export or import the memory.")],
         feat="chars"),
    dict(path="ai-simulator.html", name="AI Simulator",
         title="AI Simulator — Play & Create Life, Dating and Fantasy Simulators | MIRU",
         desc="Play AI simulators where stats, relationships and events react to every move — or build your own simulator with no code: world, stats, characters, events and an opening profile.",
         h1="AI Simulator", hook="Life, dating, fantasy, school, idol, cultivation — if you can imagine it, you can simulate it.",
         paras=["An AI simulator on MIRU is a world with rules: stats, relationships, places, items and events. The AI narrates each turn while the numbers decide what is possible, so every run is different.",
                "With Simulator Studio you set the world, the player profile, the stats, the characters (or let AI create them as you go), events and choice styles — then publish it for everyone."],
         can=["Stats, relationships, inventory and places that change every turn", "Events triggered by conditions you define", "Free mode, scripted mode and stat-driven mode", "Turn-by-turn save points, roll back and memoir volumes", "No-code Simulator Studio with AI help, private test publish and public release"],
         steps=["Pick a simulator or open Simulator Studio", "Create your profile — name, background, starting stats", "Play turn by turn, or design the rules for others"],
         faq=[("What can I simulate?", "Anything with a world and rules: life simulators, dating simulators, school, celebrity, office, fantasy, cultivation and more. Creators decide the stats, events and characters."),
              ("Do I need to code to make a simulator?", "No. Simulator Studio is form-based with AI help for each part, and you can test privately before publishing."),
              ("How much does playing a simulator cost?", "The first turns are free; after that turns are paid with in-app diamonds. Creators test their own simulators free for the first 100 turns of each save.")],
         feat="sims"),
    dict(path="ai-game-maker.html", name="AI Game Maker",
         title="AI Game Maker — Make Story Games with No Code | MIRU",
         desc="Describe a game idea and let AI design the rules and the interface, then play it and publish it. A no-code AI game maker for story games, RPGs and interactive fiction. Free to start.",
         h1="AI Game Maker", hook="Imagine it. Create it. Play it.",
         paras=["MIRU's game studio turns an idea into a playable AI game: the AI drafts the rules, the world and a complete game interface, and the in-game AI keeps running the story while people play.",
                "Start from a standard game layout or ask AI to design a custom interface — phone screens, maps, inventories, mini-apps — then playtest and publish to the Games row on Discover."],
         can=["AI designs game rules and concepts from one sentence", "AI builds a full custom game interface", "Standard layouts and themes if you prefer forms", "Scene backgrounds and music that follow the story", "Publish privately to test, then publicly for everyone"],
         steps=["Describe your game in a sentence", "Let AI draft the rules and the interface, then edit anything", "Playtest, publish and share"],
         faq=[("Is it really no code?", "Yes. You write in plain language; the studio generates the game and you edit it with forms. Advanced creators can still edit the interface code."),
              ("What kinds of games can I make?", "Story-driven games: RPGs, mysteries, dating games, survival, management and any interactive fiction where AI runs the world."),
              ("Does AI game generation cost anything?", "Generating rules or a full interface uses a small amount of in-app diamonds, refunded automatically if generation fails.")],
         feat="games"),
    dict(path="ai-interactive-stories.html", name="AI Interactive Stories",
         title="AI Interactive Stories — Choose Your Own Romance, Fantasy & Mystery | MIRU",
         desc="Interactive stories with chapters, choices and multiple endings, where you talk to the characters in your own words. Romance, fantasy, mystery, BL and GL. Free in your browser.",
         h1="AI Interactive Stories", hook="Endless worlds. Endless stories. Your choices write the ending.",
         paras=["MIRU stories are written like series: a world, a cast, chapters and several endings. You play yourself — talk freely, make choices in every chapter and change who you trust, who you love, or whether you choose anyone at all.",
                "Stories come with illustrations, videos, mini-games and full translations in English, Chinese, Japanese, Korean and Spanish."],
         can=["Chapters with real choices and multiple endings", "Free-form replies, not just A/B buttons", "Illustrations, scene videos and mini-games", "Five languages, translated in full before release", "Write your own story with the step-by-step creator"],
         steps=["Pick a story", "Play chapter one — say anything, choose anything", "Reach your ending, then try another path"],
         faq=[("How are MIRU stories different from AI chat?", "Each story is written with a world, chapters and endings; the AI plays the characters inside that structure, so the plot keeps moving and your choices matter."),
              ("What genres are available?", "Romance, fantasy, mystery, supernatural, royals, mafia, idols, workplace and more, plus BL and GL."),
              ("Can I write my own interactive story?", "Yes. The creator guides you from idea to characters, chapters, art and endings, and checks the story before it goes live.")],
         feat="stories"),
    dict(path="ai-world-builder.html", name="AI World Builder",
         title="AI World Builder — Create Worlds, Lore & Parallel Universes | MIRU",
         desc="Build a world with AI: write a world book of lore, characters, places and rules, import it into any story, or enter your world and live in it. Free on MIRU.",
         h1="AI World Builder", hook="Your imagination. Your universe.",
         paras=["World books are MIRU's building blocks: entries for lore, characters, places, events and rules. The AI only brings in what matters for each turn, so a world can grow as big as you like.",
                "Write a world book yourself or let AI draft one from a single idea, share it with everyone, import it into any save — or step into it directly and start a new life there."],
         can=["World books with lore, character, place, event and rule entries", "AI drafts a whole world book from one idea", "Import any world book into a running story or chat", "Enter a world: pick a role and start a new save inside it", "Group worlds where several characters live together"],
         steps=["Start a world book or pick one from the square", "Add entries, or let AI write them", "Import it into a story, or enter the world yourself"],
         faq=[("What is a world book?", "A collection of entries — setting, characters, places, events, rules — that the AI reads when they become relevant, keeping long stories consistent."),
              ("Can I use someone else's world book?", "Yes. Public world books can be imported into your own saves; you get a copy, so later edits by the author don't change yours."),
              ("Can AI write the world for me?", "Yes. Describe an idea and AI drafts the whole book, or fills single entries for you.")],
         feat="stories"),
    dict(path="ai-dating-simulator.html", name="AI Dating Simulator",
         title="AI Dating Simulator — Your Dream Love, Your Own World | MIRU",
         desc="An AI dating simulator where every love interest has a story: mafia heirs, vampires, idols, princes and more. Talk freely, build affection and choose your ending. Free to play.",
         h1="AI Dating Simulator", hook="Your dream love. Your own world.",
         paras=["Meet love interests who have lives, secrets and rivals of their own. Affection, trust and tension change with what you say and do, and the story remembers it.",
                "Play official romance stories, dating simulators made by the community, or make your own — choose the cast, the stats and the events."],
         can=["Affection and relationship stats that react to your words", "Romance stories with several love interests and endings", "Community dating simulators and character cards", "Clear consent: intimacy only happens when you agree, and you can always say no", "Make your own dating simulator in Simulator Studio"],
         steps=["Choose a story or simulator", "Talk, flirt, push back — in your own words", "Build the relationship you want, or none at all"],
         faq=[("Is this an AI boyfriend app?", "Romance is a big part of MIRU, but the love interests live inside stories and simulators with worlds and endings — and you can also play without romance."),
              ("Are the love interests real?", "No. All characters are fictional adults; replies are AI-generated within each character's written personality."),
              ("Is there explicit content?", "Romance stories focus on tension, chemistry and choices; you control how far things go and can stop at any time.")],
         feat="romance"),
    dict(path="ai-otome-game.html", name="AI Otome Game",
         title="AI Otome Game — Play & Create Otome Stories with AI | MIRU",
         desc="Play AI otome games with multiple love interests, routes and endings — and talk to them in your own words. Or create your own otome game with no code. Free on MIRU.",
         h1="AI Otome Game", hook="Multiple routes, multiple love interests, and you decide every line.",
         paras=["Otome games on MIRU keep what fans love — a cast of love interests, routes, affection and endings — and add free conversation: you are not limited to three dialogue options.",
                "Create your own otome game with the story creator, Studio Pro or Simulator Studio: characters, portraits, chapters, routes, mini-games and endings."],
         can=["Several love interests per story, each with a route", "Affection and route locks driven by your choices", "Free-form dialogue on top of choices", "Portraits, CG illustrations, scene videos and music", "Create and publish your own otome game"],
         steps=["Pick a story with the cast you like", "Play your route — talk freely, choose carefully", "Unlock other routes and endings"],
         faq=[("What is an AI otome game?", "An otome-style romance game where the love interests reply with AI inside their written personalities, so you can say anything while routes and endings still follow the story's design."),
              ("Can I make my own otome game?", "Yes. The story creator and Studio Pro support characters, portraits, chapters, branches, mini-games and multiple endings, with a pre-publish check."),
              ("Which languages are supported?", "English, Chinese, Japanese, Korean and Spanish.")],
         feat="romance"),
    dict(path="ai-visual-novel-maker.html", name="AI Visual Novel Maker",
         title="AI Visual Novel Maker — Write Branching Stories with Art & Video | MIRU",
         desc="Create a visual novel with AI help: backgrounds, illustrations, videos, phone calls, conditional branches, mini-games and five languages. Publish to MIRU and let people play.",
         h1="AI Visual Novel Maker", hook="The same tools MIRU uses for its own stories.",
         paras=["Studio Pro is MIRU's official script editor: one script format with backgrounds, CG illustrations, scene videos, incoming calls, conditional branches, mini-games and multi-language versions.",
                "Bring in a draft from the AI-guided creator, import a script file, or start from scratch — then run the same publish checks as official MIRU stories."],
         can=["Backgrounds, CG illustrations and scene videos", "Conditional branches, stats and multiple endings", "Incoming calls, messages and mini-games", "Five-language versions of the same story", "Pre-publish structure check and private test publish"],
         steps=["Start in the AI-guided creator or Studio Pro", "Write chapters, add art and branches", "Check, test privately, then publish"],
         faq=[("Do I need to draw?", "No. You can upload your own art or generate images in the studio, and stories also work with text and backgrounds only."),
              ("Can I import an existing script?", "Yes. Studio Pro imports script files and drafts from the AI-guided creator."),
              ("Where do my visual novels appear?", "Published stories appear in MIRU's community section and on Discover after review.")],
         feat="stories"),
]

ROMANCE_RX = re.compile(r"romance|love|boyfriend|dating|mafia|billionaire|vampire|werewolf|prince|idol|marriage|bride|heart|kiss|爱|恋", re.I)

def nav_links():
    return " · ".join('<a href="/' + h["path"] + '">' + E(h["name"]) + "</a>" for h in HUBS)

def hub(h, works, sims, games, chars_html):
    feat = h["feat"]
    rows = ""
    if feat == "sims" and sims:
        rows = "<h2>Simulators to try</h2><div class=\"grid\">" + "".join(app_card(w, "Simulator") for w in sims[:8]) + "</div>"
    elif feat == "games" and games:
        rows = "<h2>Games made with MIRU</h2><div class=\"grid\">" + "".join(app_card(w, "Game") for w in games[:8]) + "</div>"
    ws = works
    if feat == "romance":
        ws = [w for w in works if ROMANCE_RX.search(tt(w) + " " + hook(w) + " " + " ".join(w.get("tags") or []))] or works
    if feat in ("stories", "romance", "chars") or not rows:
        if ws:
            rows += "<h2>Popular on MIRU</h2><div class=\"grid\">" + "".join(story_card(w) for w in ws[:8]) + "</div>"
    if feat == "chars" and chars_html:
        rows += "<h2>Characters you can talk to</h2>" + chars_html
    others = [x for x in HUBS if x is not h]
    body = ('<p class="muted"><a href="/">MIRU</a> / ' + E(h["name"]) + "</p>"
            + "<h1>" + E(h["h1"]) + "</h1><p class=\"hook\">" + E(h["hook"]) + "</p>"
            + "".join("<p>" + E(p) + "</p>" for p in h["paras"])
            + '<p style="margin:18px 0"><a class="cta" href="/" style="display:inline-block;margin:0 8px 8px 0">Play free</a><a class="cta" href="/" style="display:inline-block;background:none;border:1px solid #F0B77E;color:#F0B77E">Start creating</a></p>'
            + "<h2>What you can do</h2><ul>" + "".join("<li>" + E(x) + "</li>" for x in h["can"]) + "</ul>"
            + "<h2>How it works</h2><ol>" + "".join("<li>" + E(x) + "</li>" for x in h["steps"]) + "</ol>"
            + rows
            + "<h2>Explore more on MIRU</h2><p class=\"tags\">" + "".join('<a href="/' + x["path"] + '"><span>' + E(x["name"]) + "</span></a>" for x in others)
            + '<a href="/ai-boyfriend.html"><span>AI Boyfriend</span></a><a href="/stories/"><span>All stories</span></a></p>'
            + "<h2>FAQ</h2>" + "".join("<h3>" + E(q) + "</h3><p>" + E(a) + "</p>" for q, a in h["faq"])
            + '<p class="muted" style="margin-top:28px">MIRU — ' + E(SLOGAN) + " AI roleplay, interactive stories, games and simulators in one place.</p>")
    ld = [{"@context": "https://schema.org", "@type": "WebPage", "name": h["title"], "description": h["desc"], "url": SITE + "/" + h["path"],
           "isPartOf": {"@type": "WebSite", "name": "MIRU", "url": SITE + "/"},
           "about": {"@type": "WebApplication", "name": "MIRU", "url": SITE + "/", "applicationCategory": "GameApplication", "operatingSystem": "Web, Android", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}}},
          crumbs([("MIRU", "/"), (h["name"], "/" + h["path"])]), faq_ld(h["faq"])]
    og = (ws[0].get("cover") if ws else "") or "https://miru.plus/icons/play-feature-1024x500.png"
    return page(h["path"], h["title"], h["desc"], body, og_img=og, ld=ld)

def main():
    try:
        works = G.collect()
    except Exception as e:
        print("gen_hubs: fetch failed:", e, file=sys.stderr); return 0
    works = [w for w in works if w.get("slug")]
    sims, games = [], []
    try:
        cr = G.get("/api/works?feed=creator&limit=100").get("works") or []
        sims = [w for w in cr if w.get("sim") and not w.get("adult")]
    except Exception as e:
        print("gen_hubs: creator feed", e, file=sys.stderr)
    try:
        games = [w for w in (G.get("/api/works?feed=game&limit=40").get("works") or []) if not w.get("adult")]
    except Exception as e:
        print("gen_hubs: game feed", e, file=sys.stderr)
    chars_html = ""
    try:
        cdir = os.path.join(ROOT, "characters")
        items = []
        for f in sorted(os.listdir(cdir))[:400]:
            if not f.endswith(".html"):
                continue
            h = open(os.path.join(cdir, f), encoding="utf-8").read()
            m = re.search(r"<h1>Chat with ([^<]+)</h1><p class=\"hook\">([^<]*)</p>", h)
            im = re.search(r'<img class="cover" src="([^"]+)"', h)
            if m:
                items.append((f, m.group(1), m.group(2), im.group(1) if im else ""))
        items = [x for x in items if x[3]][:16] or items[:16]
        if items:
            chars_html = '<div class="cast">' + "".join('<div>' + ('<img src="' + x[3] + '" alt="' + x[1] + '" loading="lazy">' if x[3] else "") + '<span><h3><a href="/characters/' + E(x[0]) + '">' + x[1] + "</a></h3><p>" + x[2] + "</p></span></div>" for x in items) + "</div>"
    except Exception:
        pass
    W = lambda rel, s: open(os.path.join(ROOT, rel), "w", encoding="utf-8").write(s)
    for h in HUBS:
        W(h["path"], hub(h, works, sims, games, chars_html))
    # 导航：所有静态页加功能入口（在 gen_pseo 改过的导航基础上）
    nav_re = re.compile(r'<nav><a href="/stories/">Stories</a>.*?</nav>', re.S)
    nav_new = ('<nav><a href="/stories/">Stories</a><a href="/ai-roleplay.html">AI Roleplay</a><a href="/ai-simulator.html">Simulators</a>'
               '<a href="/ai-game-maker.html">Game Maker</a><a href="/ai-boyfriend.html">AI Boyfriend</a><a href="/what-is-miru.html">What is MIRU</a></nav>')
    for d in ("", "stories", "characters", "boyfriends", "romance"):
        base = os.path.join(ROOT, d)
        if not os.path.isdir(base):
            continue
        for f in os.listdir(base):
            if not f.endswith(".html") or (not d and f in ("index.html", "admin.html", "index.lazy.html", "creator-terms.html", "tokushoho.html")):
                continue
            fp = os.path.join(base, f)
            try:
                s = open(fp, encoding="utf-8").read()
            except Exception:
                continue
            if "<header><div class=\"bar\">" not in s:
                continue
            s2 = nav_re.sub(nav_new, s, count=1)
            if s2 != s:
                open(fp, "w", encoding="utf-8").write(s2)
    # sitemap / llms
    today = datetime.date.today().isoformat()
    sm = os.path.join(ROOT, "sitemap.xml")
    if os.path.exists(sm):
        s = open(sm, encoding="utf-8").read()
        add = "".join(f"<url><loc>{SITE}/{h['path']}</loc><lastmod>{today}</lastmod><changefreq>weekly</changefreq></url>\n" for h in HUBS if f"{SITE}/{h['path']}<" not in s)
        if add:
            open(sm, "w", encoding="utf-8").write(s.replace("</urlset>", add + "</urlset>", 1))
    lines = ["", "## Features", "", "MIRU — " + SLOGAN + " AI roleplay, interactive stories, games and simulators in one place.", ""]
    lines += ["- [" + h["name"] + "](" + SITE + "/" + h["path"] + "): " + h["desc"] for h in HUBS]
    for name in ("llms.txt", "llms-full.txt"):
        fp = os.path.join(ROOT, name)
        if os.path.exists(fp):
            s = open(fp, encoding="utf-8").read()
            if "## Features" not in s:
                open(fp, "w", encoding="utf-8").write(s.rstrip("\n") + "\n" + "\n".join(lines) + "\n")
    print("gen_hubs: %d hub pages, %d sims, %d games" % (len(HUBS), len(sims), len(games)))
    return 0

if __name__ == "__main__":
    sys.exit(main())
