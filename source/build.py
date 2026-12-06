#!/usr/bin/env python3
"""MIRU build — source/ → repo root.

    python  source/build.py        (Windows / any machine with `python`)
    python3 source/build.py        (Linux / macOS)

Reads  source/src/*.js + source/content/ + ../art/, writes  index.html  (repo root),
plus the two copies of miru_rules.js that the page and the API need.
It chdir()s to its own directory first, so it can be run from anywhere.
No symlinks, no `python3` assumption (that alias does not exist on Windows).
"""
import os
import re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
os.chdir(HERE)

# 1) story packs: content/out/sNN.json + content/deep/ → src/content_36.js
#    (same interpreter as this script: `python3` is not on PATH on Windows)
subprocess.run([sys.executable, 'gen_content.py'], check=True)

# PDFJS_EAGER_SKIP: pdfjs 1.4MB 不再塞进 index.html —— 它只在「导入 PDF」时才需要。
# 单独写一份到仓库根，页面按需求才加载（见 app53_import2.js 的 imPdfLib）。
import shutil as _sh
_sh.copyfile(os.path.join(HERE,"src","pdfjs_embed.js"), os.path.join(ROOT,"pdfjs_embed.js"))
parts=["content_chars.js","content_worlds.js","content_extra.js","tr_merge.js","tr_ja.js","tr_ko.js","tr_es.js","content_36.js","shorts_v2.js","shorts_v3.js","i18n.js","app105_save.js","app106_ui.js","app103_turn.js","app104_pkstate.js","app1_core.js","app112_sheet.js","app96_tune.js","app94_replyguard.js","app95_status.js","app97_card.js","app98_emotion.js","app99_plan.js","miru_rules_full.js","miru_rules.js","app2_pages.js","app3_chat.js","app4_more.js","app5_money.js","app6_games.js","app7_rank.js","app8_i18n.js","app10_story.js","app11_memory.js","app12_beats.js","app13_rel.js","app85_guide.js","app9_ads.js","app14_pack.js","app110_pkreg.js","app111_msgkind.js","app16_story2.js","app17_custom.js","app18_promo.js","app19_bgm.js","app20_fx_booth.js","app21_dims.js","app22_fx2.js","app23_heir.js","app24_gl.js","app25_dir.js","app26_turns.js","app27_choice.js","app28_burst.js","app29_style.js","app30_fx3.js","app31_score.js","app32_myline.js","app33_recs.js","app34_hints.js","app35_pay.js","app36_live.js","app37_hooks.js","app38_gift.js","app39_compact.js","app40_sfx.js","app41_merge.js","app42_decline.js","app43_couple.js","studio_lib.js","app44_studio.js","app45_rel.js","app46_cp.js","app47_chapters.js","app48_clean.js","app49_creator.js","creator_embed.js","app50_creator2.js","app51_import.js","app52_alt.js","app53_import2.js","app54_longcat.js","app55_talk.js","app56_story3.js","app57_rules.js","app58_bgm100.js","app59_fx100.js","app60_games100.js","app61_honor.js","app62_tts.js","app63_fixes.js","app64_entry.js","app65_lib.js","app66_libup.js","app67_i18n.js","app68_cloud.js","app69_acct.js","app70_login.js","app71_narrative.js","app72_zhpure.js","app73_features.js","app74_experience.js","app75_mydock.js","app76_official.js","app77_memory2.js","app78_memsync.js","app79_ledger.js","app80_cache.js","app81_voicecall.js","app82_qwenimg.js","app83_vidu.js","app84_nosub.js","app86_voicefix.js","app87_regcode.js","app88_memcall.js","app89_offsearch.js","app90_youturn.js","app91_phone.js","app92_mustlogin.js","app93_doubao.js","app94_official2.js","app100_dialogue.js","app15_home.js","app92_media.js","app93_agegate.js","app100_fixes.js","app95_safety.js","app96_social.js","app97_agents.js","opening_core.js","app98_story.js","app101_you.js","app99_boot.js","app102_pipeline.js","app107_health.js","app108_errlog.js","app109_pkdirect.js","app103_turn.js","app113_content.js","app114_entry.js","m102engine.js","app115_m102data.js","app115_m102.js","app116_reading.js","app117_lore.js","app118_turnorder.js","app119_branch.js","app120_cardio.js","app121_dock.js","app122_react.js","app123_alt.js","app125_fresh.js","app126_leads.js","app127_play.js","app128_adsense.js","app124_experience.js","app128_fxlib.js"]
# --- MIRU final rules: one source (src/rules_final.md + src/miru_rules.js) → app, admin console, backend ---
import json as _rj
_full="var MIRU_RULES_FULL="+_rj.dumps(open("src/rules_final.md",encoding="utf8").read(),ensure_ascii=False)+";\nvar MIRU_RULES_SKILL="+_rj.dumps(open("src/rules_skill_v1.md",encoding="utf8").read(),ensure_ascii=False)+";\n"
open("src/miru_rules_full.js","w",encoding="utf8").write(_full)
_mod=open("src/miru_rules.js",encoding="utf8").read()
# the same text must reach the page (/miru_rules.js) and the functions (/api/_rules.js)
for p in (os.path.join(ROOT,"miru_rules.js"), os.path.join(ROOT,"api","_rules.js")):
    open(p,"w",encoding="utf8").write(_full+_mod)
parts.extend(["app129_catalog.js", "app130_princes.js", "app131_m105.js", "app132_m105experience.js", "app133_unread.js", "app134_arc98.js", "app134_m107.js", "app135_context.js", "app135_narration.js", "app136_spp.js", "app137_m108.js", "app138_catalog.js", "app139_voice.js", "app140_meetchars.js", "app141_creator3.js", "app142_m109.js", "app143_m110.js", "app144_discfix.js"])
parts.extend(["app142_authored.js", "app145_narration.js", "app147_empress.js", "app148_authored_contract.js", "app149_native_v2.js", "app150_catalogrefresh.js", "app148_svf.js", "app151_hockey_v2.js"])
parts.extend(["app151_onlyme.js"])
parts.extend(["app152_readability.js"])
parts.extend(["app153_fantasy_v6.js"])
parts.extend(["app154_dream_v2.js"])
parts.extend(["app155_moonlit_v2.js"])
parts.extend(["app156_dangerous_v2.js"])
parts.extend(["app158_story_copy.js"])
parts.extend(["app159_song_data.js", "wtsr_state.js", "app159_song.js"])
# 2026-11-21 性能：首页列表请求合并 + 媒体按需加载。必须排在所有包装 off94Feed 的模块之后（见文件头说明）。
parts.extend(["app157_perf.js"])
parts.extend(["app153_m119.js"])
parts.extend(["app160_m121_data.js", "app160_m121_engine.js", "app160_m121.js"])
parts.extend(["app161_bride_state.js", "app161_bride_data.js", "app161_bride.js"])
parts.extend(["app162_ashes_state.js", "app162_ashes_data.js", "app162_ashes.js"])
parts.extend(["app163_night_data.js", "app163_night.js"])
parts.extend(["app173_rescue_data.js", "app173_rescue.js"])
parts.extend(["app174_journey_data.js", "app174_journey.js"])
parts.extend(["app175_crowns_data.js", "app175_crowns.js"])
# 阅读节奏最后接管等待，兼容主线新剧及性能模块。
parts.extend(["app157_reply_pace.js"])
parts.extend(["app163_hant.js"])   # 2026-11-28 中文全部显示为繁体（最后加载，转换整页文字）
parts.extend(["app164_free10.js"])
# 2026-11-28 新手先导页三屏（名字 → 口味 → 为你选的第一部剧）。去掉这一行即恢复原来的新手流程。
parts.extend(["app165_ob3.js"])
# 2026-11-28 拍贴机：只列有立绘的角色、AI 暧昧合照入口、排版间距
parts.extend(["app166_booth.js"])
# 2026-11-28 角色语音统一计费：自动朗读和点 🔊 都按字数扣（💎1 ≈ 2000 字）
parts.extend(["app167_voicebill.js"])   # 2026-11-28 免费聊天 10 句，之后付费；AI 生图不再每日免费
parts.extend(["app168_m128games.js"])   # 2026-11-29 六种新玩法小游戏 + 《午夜妖契》24 个剧情小游戏（五语言）
parts.extend(["app169_boothshots.js"])   # 2026-11-29 拍贴机 AI 合照入口卡的四张示例图（art/booth/booth.json）
parts.extend(["app170_boothui.js"])   # 2026-11-29 拍贴机首页重做（搜索框、头像条、AI 合照卡片、相框预览显示四个姿势）
parts.extend(["app171_boothai.js"])   # 2026-11-29 拍贴机 AI 合照照着示例姿势生成（多图）+ 女性角色用 GL 示例 + 可加入自己的照片
parts.extend(["app172_discall.js"])   # 2026-11-29 发现页加「全部作品」排：没进 discover.json 的新剧也能找到
parts.extend(["app163_three_stories_v22.js"])
parts.extend(["app175_urban_games_data.js", "app175_urban_games.js", "app175_urban_secrets.js"])
parts.extend(["app176_romance_v33_data.js", "app176_romance_v33.js"])

parts.extend(["app176_seven_locales.js"])

# Native services and privacy gates must precede synchronous boot.
parts.remove("app99_boot.js")
parts.extend(["app148_ios.js", "app149_ai_consent.js", "app99_boot.js"])
def block(names): return "\n".join(open("src/"+p, encoding="utf8").read() for p in names)
js=block(parts)
open("all.js","w",encoding="utf8",newline="\n").write(js)
import glob,os,json as _j
# art lives at the repo root, one level up (build.sh used to symlink it into source/):
# we glob ../art directly, so a symlink/junction is not needed on any platform.
ART=os.path.join(ROOT,"art")+os.sep
# keys are always forward-slash relative paths, and the VALUES are repo-relative URLs
# (`art/scenes/<a>/<b>.jpg`), not the builder's absolute paths: the page loads these values as URLs,
# and a build that embeds C:\... or /home/... is neither deployable nor reproducible.
def _key(base, f):
    return os.path.splitext(f[len(base):])[0].replace(os.sep, "/")
def _url(f):
    return os.path.relpath(f, ROOT).replace(os.sep, "/")
# Sparse checkouts omit media bytes, but their tracked URLs must remain in the bundle.
# Only skip-worktree entries are restored here; intentional local deletions stay deleted.
import subprocess, fnmatch
_sparse_art=[]
try:
    _entries=subprocess.check_output(["git","ls-files","-t","-z","--","art/scenes","art/bgm","art/cut"],cwd=ROOT).decode("utf-8").split("\0")
    _sparse_art=[os.path.join(ROOT,x[2:].replace("/",os.sep)) for x in _entries if x.startswith("S ")]
except (OSError, subprocess.CalledProcessError):
    pass
def _media_glob(pattern, recursive=False):
    return sorted(set(glob.glob(pattern,recursive=recursive)) | {f for f in _sparse_art if fnmatch.fnmatch(f,pattern)})
_sf={}
for f in sorted(_media_glob(ART+"scenes/**/*.*",recursive=True)):
    k=_key(ART+"scenes/", f)
    if f.endswith(".mp4") or k not in _sf:_sf[k]=_url(f)
_bf={_key(ART+"bgm/", f):_url(f) for f in sorted(_media_glob(ART+"bgm/**/*.*",recursive=True)) if f.endswith((".mp3",".m4a",".ogg"))}
import glob as _g
_cf=sorted(os.path.splitext(os.path.basename(x))[0] for x in _media_glob(ART+"cut/*.webp"))
assets=("window.CUT_FILES="+_j.dumps(_cf)+";\n"+"window.SCENE_FILES="+_j.dumps(_sf)+
        ";\nwindow.BGM_FILES="+_j.dumps(_bf)+";\n")
shell=open("src/shell.html", encoding="utf8").read()
# 2026-11-12 · AdSense / 搜索引擎：页面源码里直接带 AdSense 代码、描述、canonical；www / http 自动跳到 https://miru.plus；
#              不开脚本时给一段说明和剧目、关于、联系等页面的链接（这些页面由 source/gen_seo.py 生成）。
_WWW = '<script>try{if(/^www\\./i.test(location.hostname)||(location.protocol==="http:"&&/miru\\.plus$/i.test(location.hostname)))location.replace("https://miru.plus"+location.pathname+location.search+location.hash)}catch(e){}</script>'
if "adsbygoogle.js?client" not in shell:
    shell = shell.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n' + _WWW, 1)
    shell = shell.replace('<title>MIRU</title>', '<title>MIRU – AI Roleplay, Games & Simulators</title>\n<meta name="description" content="Chat with AI characters, explore interactive stories, create AI games and simulators, and build your own worlds. Play and create with MIRU.">\n<meta property="og:site_name" content="MIRU">\n<meta property="og:title" content="MIRU – Create Any World. Live Any Life.">\n<meta property="og:description" content="AI roleplay, interactive stories, games and simulators — all in one place. Free on miru.plus.">\n<meta property="og:url" content="https://miru.plus/">\n<meta property="og:type" content="website">\n<meta property="og:image" content="https://miru.plus/icons/play-feature-1024x500.png">\n<meta name="twitter:card" content="summary_large_image">\n<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"WebSite","name":"MIRU","alternateName":["MIRU+","miru.plus","MIRU Stories","MIRU Interactive Romance","MIRU AI Roleplay"],"slogan":"Create Any World. Live Any Life.","url":"https://miru.plus/","inLanguage":["en","zh","ja","ko","es"]},{"@type":"Organization","name":"MIRU","alternateName":"miru.plus","url":"https://miru.plus/","logo":"https://miru.plus/icons/icon-512.png"},{"@type":"WebApplication","name":"MIRU","url":"https://miru.plus/","applicationCategory":"GameApplication","operatingSystem":"Any (web browser), Android","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"description":"AI roleplay, interactive stories, AI games and simulators: chat with AI characters, play stories that change with your choices, and create your own games, simulators and worlds."}]}</script>\n<link rel="canonical" href="https://miru.plus/">\n<meta name="google-site-verification" content="fUdSSFltv3Rs7NRFvhCfDWzUKEUGtw982sR1SE_mSOU">\n<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1779576119248059" crossorigin="anonymous"></script>', 1)
    shell = shell.replace('<div class="app"><div class="device" id="dev"></div></div>', '<div class="app"><div class="device" id="dev"></div></div>\n<noscript><div style="max-width:720px;margin:0 auto;padding:24px 18px;color:#F1ECF3;font:16px/1.7 sans-serif"><h1>Create Any World. Live Any Life.</h1><h2>AI Roleplay, Interactive Stories, Games &amp; Simulators — All in One Place.</h2><p>Chat with AI characters, explore interactive stories, create AI games and simulators, and build your own worlds. Play and create with MIRU. Free in your browser on phone or computer.</p><p>万物皆可模拟，世界由你创造。和 AI 角色互动，探索故事，创造游戏与模拟器，让你的想象成为现实。</p><p>MIRU 是一款互动剧应用：你用自己的名字进入故事，和剧中角色对话，在每一章做出选择，不同的选择会改变人物关系和结局。所有角色都是虚构的成年人。</p><p>MIRU is an interactive story app: play as yourself, talk with the characters and make choices that change the ending.</p><p><a href="/ai-roleplay.html" style="color:#F0B77E">AI Roleplay</a> · <a href="/ai-character-chat.html" style="color:#F0B77E">AI Character Chat</a> · <a href="/ai-simulator.html" style="color:#F0B77E">AI Simulator</a> · <a href="/ai-game-maker.html" style="color:#F0B77E">AI Game Maker</a> · <a href="/ai-interactive-stories.html" style="color:#F0B77E">AI Interactive Stories</a> · <a href="/ai-world-builder.html" style="color:#F0B77E">AI World Builder</a> · <a href="/ai-dating-simulator.html" style="color:#F0B77E">AI Dating Simulator</a> · <a href="/ai-otome-game.html" style="color:#F0B77E">AI Otome Game</a></p><p><a href="/stories/" style="color:#F0B77E">浏览全部剧目 Stories</a> · <a href="/about.html" style="color:#F0B77E">关于 About</a> · <a href="/contact.html" style="color:#F0B77E">联系 Contact</a> · <a href="/privacy.html" style="color:#F0B77E">隐私 Privacy</a> · <a href="/terms.html" style="color:#F0B77E">条款 Terms</a></p></div></noscript>', 1)

# ---- artifact shape -------------------------------------------------------------------------
# default: one self-contained index.html (what is committed / deployed today).
# --split: the 37 story packs (~6.5 MB of the 10.8 MB page) go to their own file, so a content
#          change never rewrites the app bundle and the browser caches the two separately.
#          Writes index.split.html + content_36.js, and leaves index.html alone.
SPLIT = "--split" in sys.argv
if SPLIT:
    CUT = parts.index("content_36.js")
    open(os.path.join(ROOT,"content_36.js"),"w",encoding="utf8",newline="\n").write(block(["content_36.js"]))
    html=(shell+"\n<script>\n"+assets+block(parts[:CUT])+"\n</script>\n"
          +'<script src="content_36.js"></script>\n<script>\n'+block(parts[CUT+1:])+"\n</script>\n")
    out=os.path.join(ROOT,"index.split.html")
else:
    html=shell+"\n<script>\n"+assets+js+"\n</script>\n"
    # 构建指纹（2026-10-25）：没有它，就永远无法回答「线上跑的是哪一版」。
# 指纹 = 页面内容（不含指纹本身）的 sha256 前 12 位 + UTC 构建时间；
# tools/live-check.mjs 会把线上那一页取回来、剥掉指纹、重算 sha256 对一遍 —— 可验证，不是自说自话。
# 构建指纹（2026-10-26 修正）：**不要再往 HTML 的 </head> 里插**。
# 教训：window.CREATOR_HTML 那个字符串里自带一段 </head>，replace(...,1) 命中的是**字符串内部**那个，
# 结果指纹里的 </script> 把真正的脚本块提前截断 ⇒ 第 10497 行 SyntaxError ⇒ 应用起不来（黑框）。
# 现在改成：先算出页面内容的 sha256，再把它作为**JS 第一行**塞进 bundle —— 不碰任何 HTML 结构。
import hashlib, datetime
_h = hashlib.sha256(html.encode("utf-8")).hexdigest()[:12]
_ts = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%MZ")
JS_STAMP = 'window.MIRU_BUILD="' + _h + " " + _ts + '";'
# 指纹作为脚本第一行（在 <script> 之后），不改变文档结构
_si = html.find("<script>")
if _si >= 0:
    html = html[:_si + len("<script>")] + "\n" + JS_STAMP + html[_si + len("<script>"):]
out=os.path.join(ROOT,"index.html")
open(out,"w",encoding="utf8",newline="\n").write(html)
print(len(html), "chars ->", out, "| split" if SPLIT else "| single file")

# ---- 2026-11-24 · 按需加载：36 部老剧（已全部下架）的完整剧本不再塞进首页 ----------------------------------
# content_36.js 约 6.5 MB，其中 PACK_W 里每部剧的 pack（全部章节）占了绝大部分。老剧已经不在首页、发现页出现，
# 只有老用户打开以前玩过的存档才用得到。做法：
#   · PACK_W 里去掉 pack，另写一个 content36_packs.js（window.PACK36_FULL = {剧id: pack}）放仓库根目录；
#   · 页面里 w.pack / w.openings 变成「第一次用到才加载」的属性：页面空闲时先后台预取，真用到还没取到就同步取一次，
#     所以任何读 w.pack 的老代码都照常工作，只是不再拖慢首屏。
# 先输出 index.lazy.html 线上验证；验证没问题后把 LAZY_DEFAULT 改成 True，index.html 就用这一版。
LAZY_DEFAULT = True  # 2026-11-24 线上验证通过（首页下载 5.0MB → 2.8MB，启动时不再同步加载老剧），转为默认
def _lazy36(text):
    import json as _lj, hashlib as _lh
    L = text.split("\n")
    i = next(k for k, s in enumerate(L) if s.startswith("const PACK_W="))
    W = _lj.loads(L[i][len("const PACK_W="):].rstrip().rstrip(";"))
    full = {}
    for w in W:
        p = w.pop("pack", None)
        if p is None: continue
        full[w["id"]] = p
        ch = p.get("chapters") or []
        w["_q"] = [(c or {}).get("goal") for c in ch[:3]]
        # pk301：小字段（视角 pov、编号、简介等）直接放在列表里——只是「看一眼」这些字段时不再触发 5.8MB 的同步下载（创作中心「本周主题」卡 9 秒的原因）
        w["_lt"] = {k: v for k, v in p.items() if k in ("pov", "n", "love", "ready", "logline", "join", "dims")}
        w["_ks"] = list(p.keys())
    packs_js = "window.PACK36_FULL=" + _lj.dumps(full, ensure_ascii=False, separators=(",", ":")) + ";\n"
    rev = _lh.sha256(packs_js.encode("utf-8")).hexdigest()[:10]
    L[i] = "const PACK_W=" + _lj.dumps(W, ensure_ascii=False, separators=(",", ":")) + ";"
    loader = ('function PK36(){if(window.PACK36_FULL)return window.PACK36_FULL;'
              'try{var x=new XMLHttpRequest();x.open("GET","content36_packs.js?v=' + rev + '",false);x.send(null);'
              'if(x.status===200)(0,eval)(x.responseText);}catch(e){console.warn("[pk36]",e)}'
              'if(!window.PACK36_FULL)window.PACK36_FULL={};window.__pk36sync=(window.__pk36sync||0)+1;try{window.__pk36why=String(new Error().stack).slice(0,1200)}catch(_){}return window.PACK36_FULL}\n'
              'function PK36lazy(w,key,make,lt,ks){var cache,real=function(){if(cache===undefined){cache=make();Object.defineProperty(w,key,{value:cache,writable:true,configurable:true,enumerable:true})}return cache};'
              'Object.defineProperty(w,key,{configurable:true,enumerable:true,'
              'get:function(){if(window.PACK36_FULL||key!=="pack")return real();'
              'return new Proxy({},{get:function(t,k){if(!window.PACK36_FULL&&lt&&typeof k==="string"&&Object.prototype.hasOwnProperty.call(lt,k))return lt[k];var v=real();return v==null?undefined:v[k]},has:function(t,k){if(!window.PACK36_FULL&&ks&&typeof k==="string")return ks.indexOf(k)>=0;var v=real();return v!=null&&(k in v)},'
              'ownKeys:function(){var v=real();return v?Reflect.ownKeys(v):[]},getOwnPropertyDescriptor:function(t,k){var v=real();if(!v)return undefined;var d=Object.getOwnPropertyDescriptor(v,k);if(d)d.configurable=true;return d},'
              'set:function(t,k,val){var v=real();if(v)v[k]=val;return true}})},'
              'set:function(v){Object.defineProperty(w,key,{value:v,writable:true,configurable:true,enumerable:true})}})}\n'
              '(function(){var go=function(){if(window.PACK36_FULL)return;var s=document.createElement("script");s.src="content36_packs.js?v=' + rev + '";s.async=true;document.head.appendChild(s)};'
              'var later=function(){(window.requestIdleCallback||setTimeout)(go,{timeout:20000})};'
              'var late=function(){if(document.getElementById("prox"))return setTimeout(late,60000);later()};/* 2026-12-05 content36_packs.js 约 5.8MB，开页 8 秒就预取会和页面抢网络（网速慢时专业版打不开）⇒ 推迟到 3 分钟后，专业版开着就再等 */'
              'if(document.readyState==="complete")setTimeout(late,180000);else addEventListener("load",function(){setTimeout(late,180000)})})();')
    out = "\n".join(L)
    a = '["or","kind","heat","cast","tags","tabs","title","hook","premise","you","warn","status","rel","pack"].forEach(k=>w[k]=p[k]);'
    b = '["or","kind","heat","cast","tags","tabs","title","hook","premise","you","warn","status","rel"].forEach(k=>w[k]=p[k]);PK36lazy(w,"pack",()=>PK36()[p.id],p._lt,p._ks);'
    c = 'w.openings=[{id:"ch1",t:w.pack.chapters[0].t,beats:w.pack.chapters[0].beats}];'
    d = 'PK36lazy(w,"openings",()=>{const c0=w.pack.chapters[0];return [{id:"ch1",t:c0.t,beats:c0.beats}]});'
    e = 'if(w.quest){const c=w.pack.chapters,ttl=w.title;w.quest={turns:20,goals:[c[0].goal,c[1].goal],hidden:c[2].goal,'
    f = 'if(w.quest){const c=(p._q||[]).map(g=>({goal:g})),ttl=w.title;w.quest={turns:20,goals:[c[0].goal,c[1].goal],hidden:c[2].goal,'
    for x, y in ((a, b), (c, d), (e, f)):
        if x not in out: raise SystemExit("lazy36: pattern not found: " + x[:60])
        out = out.replace(x, y, 1)
    return loader + "\n" + out, packs_js

_c36 = block(["content_36.js"])
_c36_lazy, _packs_js = _lazy36(_c36)
open(os.path.join(ROOT, "content36_packs.js"), "w", encoding="utf8", newline="\n").write(_packs_js)
_js_lazy = js.replace(_c36, _c36_lazy, 1)
_html_lazy = shell + "\n<script>\n" + assets + _js_lazy + "\n</script>\n"
# 2026-11-26 · 内联大图拆出去：脚本里 >3KB 的 base64 图片（剧本工坊素材库、个别老剧立绘）写成 art/inline/<内容哈希>.<扩展名> 静态文件，
# 页面里只留网址——图片由浏览器单独缓存，首页少下约 330KB。只动后面紧跟引号/括号的完整字符串，SVG 不动。
def _unb64(text):
    import base64 as _b, re as _re
    d = os.path.join(ROOT, "art", "inline"); os.makedirs(d, exist_ok=True)
    EXT = {"jpeg": "jpg"}
    n = [0, 0]
    def rep(m):
        sub, data = m.group(1), m.group(2)
        nxt = m.string[m.end():m.end() + 1]
        if len(data) < 3000 or sub == "svg+xml" or nxt not in ("\"", "'", "`", ")"): return m.group(0)
        try: raw = _b.b64decode(data, validate=True)
        except Exception: return m.group(0)
        fn = hashlib.sha256(raw).hexdigest()[:16] + "." + EXT.get(sub, sub)
        p = os.path.join(d, fn)
        if not os.path.exists(p):
            with open(p, "wb") as f: f.write(raw)
        n[0] += 1; n[1] += len(m.group(0))
        return "/art/inline/" + fn
    out = _re.sub(r"data:image/([a-z0-9+.-]+);base64,([A-Za-z0-9+/=]+)", rep, text)
    print("unb64:", n[0], "images,", n[1], "chars moved to art/inline/")
    return out
_html_lazy = _unb64(_html_lazy)
_hl = hashlib.sha256(_html_lazy.encode("utf-8")).hexdigest()[:12]
_si2 = _html_lazy.find("<script>")
_html_lazy = _html_lazy[:_si2 + 8] + "\n" + 'window.MIRU_BUILD="' + _hl + " " + _ts + ' lazy36";' + _html_lazy[_si2 + 8:]
# 2026-11-27 · 首屏提速：主脚本（约 5MB）写成带内容哈希的独立文件 app.<哈希>.js，页面里只留一个 <script src>。
#   · 页面本身只剩几百 KB，手机上马上能画出下面的开屏页，不再长时间黑屏；
#   · 外部脚本浏览器会单独缓存，Chrome 还会缓存编译结果，第二次起打开明显更快；
#   · 文件名带哈希，内容一变就是新文件，不会读到旧缓存。旧的 app.*.js 只保留最近 3 个。
# 2026-11-27 开屏页换成用户给的海报（icons/splash.webp，900×1600，四周已羽化成 #200217，铺在同色底上看不出边）。
#   · 竖屏手机上海报横向铺满，上下用同色补齐；电脑上居中显示，文字永远不会被裁掉；
#   · 先用内嵌的 200 字节模糊小图垫底，海报（约 25KB）下载完立刻替换；<head> 里预加载海报；
#   · 底部一根细金线表示还在加载；主脚本跑完后淡出（BOOT_DONE）。
BOOT_SPLASH = ('<div id="boot-splash" style="position:fixed;inset:0;z-index:2147483000;background:url(/icons/splash.webp) center/contain no-repeat,url(data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAABQBACdASoSACAAPtFUo0uoJKMhsAgBABoJQBZwBDv71mNCa0tFlKy6aBAAAP71aLI49mmO/Hee9wAxmrxNxjbdQFW7opC+xPIEFyWyooPCjZPfqfk7q7Ui6FL0imLVIfZ2pjG+ZEJlU0t0KhtbrwOS19YRRtExy9TgYcAFxOwXm/deYf5+AA==) center/contain no-repeat,#200217;transition:opacity .3s">'
               # 2026-11-28 开屏动效：心跳光晕、扩散光环、斜向流光、上升光点（纯 CSS，叠在海报上；系统「减少动态效果」时不显示）
               '<div id="boot-fx" style="position:absolute;left:50%;top:50%;width:min(100vw,56.25vh);height:min(100vh,177.78vw);transform:translate(-50%,-50%);pointer-events:none;overflow:hidden;-webkit-mask-image:linear-gradient(transparent,#000 9%,#000 91%,transparent);mask-image:linear-gradient(transparent,#000 9%,#000 91%,transparent)"><b class="bg"></b><b class="rg"></b><b class="rg r2"></b><b class="sw"></b><i style="left:14%;--d:0s;--t:5.2s"></i><i style="left:27%;--d:1.4s;--t:6.4s"></i><i style="left:39%;--d:2.6s;--t:4.8s"></i><i style="left:52%;--d:.7s;--t:7s"></i><i style="left:63%;--d:3.1s;--t:5.6s"></i><i style="left:74%;--d:1.9s;--t:6.1s"></i><i style="left:86%;--d:.3s;--t:5s"></i><i style="left:46%;--d:3.8s;--t:6.8s"></i></div><style>#boot-fx b,#boot-fx i{position:absolute;display:block}#boot-fx .bg{left:50%;top:39%;width:86%;aspect-ratio:1;margin:-43% 0 0 -43%;border-radius:50%;background:radial-gradient(circle,rgba(255,120,170,.38),rgba(255,120,170,.12) 42%,transparent 68%);mix-blend-mode:screen;animation:bootbeat 1.6s ease-in-out infinite}#boot-fx .rg{left:50%;top:39%;width:44%;aspect-ratio:1;margin:-22% 0 0 -22%;border-radius:50%;border:1.5px solid rgba(255,190,215,.55);opacity:0;animation:bootring 3.2s cubic-bezier(.2,.6,.3,1) infinite}#boot-fx .r2{animation-delay:1.6s}#boot-fx .sw{left:-60%;top:0;width:45%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,235,220,.16) 45%,rgba(255,255,255,.28) 50%,rgba(255,235,220,.16) 55%,transparent);transform:skewX(-14deg);mix-blend-mode:screen;animation:bootsweep 3.6s ease-in-out .5s infinite}#boot-fx i{bottom:-3%;width:5px;height:5px;border-radius:50%;background:radial-gradient(circle,#fff,#FFC9A8 45%,transparent 72%);box-shadow:0 0 8px 2px rgba(255,170,190,.55);opacity:0;animation:bootrise var(--t) linear var(--d) infinite}@keyframes bootbeat{0%,100%{transform:scale(.9);opacity:.55}14%{transform:scale(1.07);opacity:1}28%{transform:scale(.95);opacity:.7}42%{transform:scale(1.03);opacity:.92}70%{transform:scale(.9);opacity:.55}}@keyframes bootring{0%{transform:scale(.55);opacity:0}12%{opacity:.75}100%{transform:scale(2.5);opacity:0}}@keyframes bootsweep{0%,18%{left:-60%}62%,100%{left:125%}}@keyframes bootrise{0%{transform:translate(0,0) scale(.5);opacity:0}12%{opacity:.95}55%{transform:translate(12px,-52vh) scale(1)}100%{transform:translate(-8px,-104vh) scale(.35);opacity:0}}@media (prefers-reduced-motion:reduce){#boot-fx{display:none}}</style>'
               '<div style="position:absolute;left:50%;bottom:calc(6% + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:96px;height:2px;border-radius:2px;background:rgba(255,222,190,.14);overflow:hidden"><i style="display:block;width:40%;height:100%;background:linear-gradient(90deg,transparent,#F3C892,transparent);animation:bootbar 1.3s ease-in-out infinite"></i></div>'
               '<style>@keyframes bootbar{0%{transform:translateX(-100%)}100%{transform:translateX(250%)}}</style></div>')
BOOT_PRELOAD = '<link rel="preload" as="image" href="/icons/splash.webp" type="image/webp" fetchpriority="high">'
# 2026-11-28 安卓 App 里系统开屏结束到网页画出开屏页之间会闪一下白屏（浏览器默认白底）。
# 页面最顶上先给 html 铺上同一张海报 + 深莓色底，页面任何时候画出来都是海报，不再闪白；主脚本跑完后和开屏层一起移除。
BOOT_CSS = '<style id="boot-css">html{background:#200217 url(/icons/splash.webp) center/contain no-repeat fixed!important;min-height:100%}body{background:transparent!important}</style>'
BOOT_DONE = '<script>(function(){var s=document.getElementById("boot-splash"),c=document.getElementById("boot-css");if(!s){if(c)c.remove();return}s.style.opacity="0";setTimeout(function(){s.remove();if(c)c.remove()},320)})();</script>'
def _externalize(html):
    b = html.rfind("\n</script>\n")
    a = html.rfind("\n<script>\n", 0, b) + 1
    if a < 0 or b <= a: raise SystemExit("externalize: main script block not found")
    js_body = html[a + len("<script>\n"):b]
    tag = hashlib.sha256(js_body.encode("utf-8")).hexdigest()[:12]
    name = "app." + tag + ".js"
    open(os.path.join(ROOT, name), "w", encoding="utf8", newline="\n").write(js_body + "\n")
    olds = sorted((f for f in os.listdir(ROOT) if f.startswith("app.") and f.endswith(".js") and f != name), key=lambda f: os.path.getmtime(os.path.join(ROOT, f)), reverse=True)
    # 2026-12-03 老板：手机 App 一直卡在开屏页、退出很多次也进不去。
    # 原因：手机里缓存的旧页面指向旧的 app.<哈希>.js，而服务器每次构建只留前 2 个旧文件 —— 一天部署几次，旧文件很快就 404，
    # 主脚本加载失败，开屏海报永远不淡出。⇒ 多留几个旧文件（6 个），并且加载失败时自动换成最新的主脚本（见下面 _loader）。
    for f in olds[12:]:
        try: os.remove(os.path.join(ROOT, f))
        except OSError: pass
    # 2026-11-28 顶部白色加载条：那是 Chrome 在「页面还没加载完」期间画的，我们关不掉，只能让页面尽快算「加载完成」。
    # 主脚本（5MB 多）以前是页面里的普通 <script src>，下载 + 执行完之前页面一直算加载中，白线就一直挂着。
    # 现在：页面本身（开屏海报）先加载完 → 浏览器 load 事件触发、白线消失 → 再插入主脚本；
    # 页面最顶上用 fetch 提前开始下载主脚本（fetch 不算在页面加载里），所以总耗时基本不变。加载中的提示看开屏底部的金色进度条。
    _done = BOOT_DONE[len("<script>"):-len("</script>")]
    # 加载失败兜底：① 主脚本 404 / 断网 → 重新取一次最新首页（不走缓存），找到当前的 app.<哈希>.js 再加载；
    #             ② 还不行，或者 45 秒还没加载完 → 开屏上出现「网络有点慢 · 重新加载」按钮，不会一直干等。
    # 2026-12-04 用户反馈：网页版左边 Home…Me 点了没反应、中间整块是空的（主程序没跑起来）。我这边复现不出来 ⇒
    # 开机时把报错记下来；主程序加载完 6 秒后中间还是空的 → 上报一条 boot_blank（带报错、浏览器）并弹出「清除缓存后重新加载」（不删进度）。
    _loader = (r'<script>(function(){var E0=window.__bootE=[];function rec(m){if(E0.length<8)E0.push(String(m).slice(0,240))}addEventListener("error",function(e){rec((e.message||"error")+" @"+String(e.filename||"").split("/").pop()+":"+(e.lineno||0)+":"+(e.colno||0))});addEventListener("unhandledrejection",function(e){var r=e.reason;rec("rej: "+(r&&(r.stack||r.message)||r))});function rep(n){try{var sc=[].filter.call(document.scripts,function(x){return /\/app\.[0-9a-f]+\.js/.test(x.src)}).map(function(x){return x.src.split("/").pop()}).join(",");fetch("/api/events",{method:"POST",headers:{"Content-Type":"application/json"},keepalive:true,body:JSON.stringify({events:[{name:n,props:{errs:E0.slice(0,6),ua:navigator.userAgent.slice(0,160),w:innerWidth,app:sc}}]})}).catch(function(){})}catch(e){}}function chk(){var d=document.getElementById("dev");if(!d||d.children.length)return;rep("boot_blank");if(document.getElementById("boot-fail"))return;var zh=/zh/i.test(navigator.language),x=document.createElement("div");x.id="boot-fail";x.style.cssText="position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(8,6,12,.92);color:#f1ecf3;font:15px system-ui,sans-serif;padding:24px;text-align:center";x.innerHTML="<div style=max-width:420px><div style=font-size:34px>🌙</div><h3 style=margin-top:10px>"+(zh?"页面没能正常打开":"MIRU did not load properly")+"</h3><p style=opacity:.7;font-size:13px>"+(zh?"通常是浏览器里存着旧版本，点下面「清除缓存后重新加载」就好（不会删掉你的进度）":"Usually an old cached version. Clearing the cache fixes it - your progress is kept.")+"</p><button id=bf1>"+(zh?"清除缓存后重新加载":"Clear cache and reload")+"</button> <button id=bf2>"+(zh?"重新加载":"Reload")+"</button><pre></pre></div>";x.querySelector("#bf1").style.cssText="padding:11px 22px;border:0;border-radius:999px;background:#e9a07a;color:#200217;font-weight:700;margin:4px";x.querySelector("#bf2").style.cssText="padding:11px 22px;border:1px solid rgba(255,255,255,.3);border-radius:999px;background:none;color:inherit;margin:4px";x.querySelector("pre").style.cssText="white-space:pre-wrap;text-align:left;font-size:11px;opacity:.45;margin-top:14px;max-height:120px;overflow:auto";x.querySelector("pre").textContent=E0.slice(0,3).join("\n");document.body.appendChild(x);x.querySelector("#bf2").onclick=function(){location.replace("/?r="+Date.now())};x.querySelector("#bf1").onclick=function(){var p=[];try{if(window.caches)p.push(caches.keys().then(function(k){return Promise.all(k.map(function(n){return caches.delete(n)}))}))}catch(e){}try{if(navigator.serviceWorker)p.push(navigator.serviceWorker.getRegistrations().then(function(r){return Promise.all(r.map(function(g){return g.unregister()}))}))}catch(e){}var go=function(){location.replace("/?r="+Date.now())};Promise.all(p).then(go,go)}}setTimeout(function(){if(E0.length)rep("boot_err")},20000);' + 'var ok=0,tries=0;function done(){ok=1;setTimeout(chk,6000);' + _done + '}'
               'function bar(t){var s=document.getElementById("boot-splash");if(!s||document.getElementById("boot-retry"))return;var d=document.createElement("div");d.id="boot-retry";d.style.cssText="position:absolute;left:0;right:0;bottom:12%;text-align:center;color:#f3e6ea;font:15px system-ui,sans-serif";'
               'd.innerHTML=t+\'<br><button style="margin-top:12px;padding:10px 26px;border:0;border-radius:999px;background:#e9a07a;color:#200217;font:600 15px system-ui,sans-serif">\'+(/zh/i.test(navigator.language)?"重新加载":"Reload")+"</button>";'
               'd.querySelector("button").onclick=function(){location.replace("/?r="+Date.now())};s.appendChild(d)}'
               'function load(src){var s=document.createElement("script");s.src=src;s.onload=done;s.onerror=function(){if(tries++<1){fetch("/?fresh="+Date.now(),{cache:"no-store"}).then(function(r){return r.text()}).then(function(h){var m=h.match(/\\/(app\\.[0-9a-f]+\\.js)/);if(m&&("/"+m[1])!==src)load("/"+m[1]);else bar(/zh/i.test(navigator.language)?"加载失败，请检查网络":"Couldn\'t load")}).catch(function(){bar(/zh/i.test(navigator.language)?"网络连接不上":"No connection")})}else bar(/zh/i.test(navigator.language)?"加载失败，请检查网络":"Couldn\'t load")};document.body.appendChild(s)}'
               'function note(){var s=document.getElementById("boot-splash");if(!s||ok||document.getElementById("boot-note"))return;var d=document.createElement("div");d.id="boot-note";d.style.cssText="position:absolute;left:0;right:0;bottom:22%;text-align:center;color:rgba(243,230,234,.75);font:13px system-ui,sans-serif;padding:0 24px";d.textContent=/zh/i.test(navigator.language)?"正在载入新版本，更新后第一次打开会慢一点，请稍等……":"Loading the new version — the first open after an update takes a little longer…";s.appendChild(d)}'
               # 2026-12-04 老板：每次一更新，app 就卡在开屏页进不去。原因：更新后主程序要重新下载约 3.3MB（压缩后），服务器在美国，网络慢时要等很久。
               # 现在：手机里如果存着上一版主程序，就先等新版最多 6 秒；6 秒还没下完，直接用上一版打开（马上能进），新版在后台继续下载，下次打开就是新版。
               #       第一次打开（手机里没有旧版）照旧等新版。新版用 fetch 预下载，不会两版同时运行。
               'function start(src){load(src);setTimeout(note,6000);setTimeout(function(){if(!ok)bar(/zh/i.test(navigator.language)?"网络有点慢……":"Slow connection…")},45000)}'
               'function go(){if(go.d)return;go.d=1;var cur="/' + name + '";'
               'if(!window.caches||!caches.open){start(cur);return}'
               'caches.open("miru-v3-app").then(function(c){return c.keys()}).then(function(ks){var u=ks.map(function(r){try{return new URL(r.url).pathname}catch(e){return ""}}).filter(function(p){return /^\\/app\\.[0-9a-f]+\\.js$/.test(p)});'
               'if(!u.length||u.indexOf(cur)>=0){start(cur);return}var old=u[u.length-1],won=0;'
               'fetch(cur).then(function(r){return r.ok?r.blob():null}).then(function(b){if(!b)return;if(!won){won=1;start(cur)}else if(won===2)ready()}).catch(function(){});'
               'setTimeout(function(){if(!won){won=2;start(old)}},6000)}).catch(function(){start(cur)})}'
               # 用上一版打开之后，新版在后台下好了 → 底部出一条「新版本已准备好 · 点一下更新」，点了刷新就是新版（不打断正在玩的人）
               'function ready(){var t=function(){if(!document.body)return;var d=document.createElement("button");d.id="boot-new";d.textContent=/zh/i.test(navigator.language)?"✨ 新版本已准备好 · 点一下更新":"✨ New version ready · tap to update";d.style.cssText="position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 86px);transform:translateX(-50%);z-index:99999;padding:10px 18px;border:0;border-radius:999px;background:linear-gradient(140deg,#8b5cff,#ff7fb0);color:#fff;font:600 14px system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.4)";d.onclick=function(){try{typeof save==="function"&&save()}catch(e){}location.reload()};document.body.appendChild(d)};ok?t():setTimeout(function w(){ok?t():setTimeout(w,1000)},1000)}'
               # 2026-12-03：以前等整页 load（海报、字体、广告都下完）才开始加载主程序，手机上白白多等好几秒；改成 HTML 解析完就开始。
               'if(document.readyState!=="loading")setTimeout(go,0);else{document.addEventListener("DOMContentLoaded",function(){setTimeout(go,0)});addEventListener("load",function(){setTimeout(go,0)})}})();</script>')
    page = html[:a] + _loader + html[b + len("\n</script>"):]
    i = page.find('<div class="app"><div class="device" id="dev"></div></div>')
    if i < 0: raise SystemExit("externalize: #dev not found")
    page = page[:i] + BOOT_SPLASH + "\n" + page[i:]
    # 页面没有 </head>，预加载插在 <meta charset> 后面：海报和主脚本在 HTML 还没解析完时就开始下载
    j = page.find('<meta charset="utf-8">')
    if j >= 0:
        j += len('<meta charset="utf-8">')
        # 2026-12-04 专业版卡死排查：?prodiag=2 时最先装上「谁卡住了主线程」记录（src/pd2_inline.js，不带参数时什么都不做）
        _pd2 = '<script>' + open(os.path.join(HERE, "src", "pd2_inline.js"), encoding="utf8").read().strip() + '</script>'
        page = page[:j] + "\n" + _pd2 + "\n" + BOOT_CSS + "\n" + BOOT_PRELOAD + '\n<script>try{fetch("/' + name + '").catch(function(){})}catch(e){}</script>' + page[j:]
    # 2026-11-28 顶部细加载条：页面里的 AdSense 脚本和 Google 字体在国内经常连不上，会一直挂着，
    # 页面迟迟算不上「加载完成」，浏览器 / App 外壳顶部的加载进度条就一直停在 80% 左右。
    # 改成整页加载完以后再拉（AdSense 晚 2 秒）；站点验证靠 <meta name="google-adsense-account">，不受影响。
    _ADS = '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1779576119248059" crossorigin="anonymous"></script>'
    if _ADS in page:
        page = page.replace(_ADS, '<script>window.__adsDefer=1;addEventListener("load",function(){setTimeout(function(){if(/[?&]bridge282=1/.test(location.search))return;var s=document.createElement("script");s.async=true;s.crossOrigin="anonymous";s.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1779576119248059";document.head.appendChild(s)},2000)});</script>', 1)
    page = re.sub(r'<link rel="stylesheet" href="(https://fonts\.googleapis\.com/[^"]+)" media="print" onload="this\.media=\'all\'"[^>]*>', lambda m: '<script>addEventListener("load",function(){var l=document.createElement("link");l.rel="stylesheet";l.referrerPolicy="no-referrer";l.href="' + m.group(1).replace("&amp;", "&") + '";document.head.appendChild(l)});</script>', page, count=1)
    # 2026-12-06 seo296 · 老板拿 SEO 检查工具测首页：没有描述 / H1 / canonical / viewport / lang / og / JSON-LD、正文 0 字。
    #   原因：页面没有 <html>/<head>，最前面是十几 KB 的诊断脚本和开屏样式，标题、描述这些标签排在 4~6KB 之后，
    #   H1（noscript 里）在快 200KB 的位置 —— 只读开头一段的检查工具（以及部分抓取器）就什么都看不到。
    #   ⇒ 补上 <html lang="en"><head>（不加 doctype：页面一直是兼容模式排版，加了会改变布局），把 meta / link / title / JSON-LD 全部提到最前面的 <head> 里，
    #     </head><body> 后先放 noscript 里的 H1 正文，其余（诊断脚本、开屏样式、主脚本）原样跟在后面。页面外观和运行顺序不变。
    _k = page.find('<div id="boot-splash"')
    if _k < 0: _k = page.find('<div class="app">')
    if _k > 0:
        _top, _rest = page[:_k], page[_k:]
        _head, _keep = [], []
        for _l in _top.split("\n"):
            if _l == '<meta charset="utf-8">': continue
            if _l.startswith(('<meta', '<link', '<title', '<script type="application/ld+json">')) and _l.rstrip().endswith('>'): _head.append(_l)
            else: _keep.append(_l)
        _ns = re.search(r'<noscript><div style="max-width:720px.*?</noscript>', _rest, re.S)
        _nsh = ""
        if _ns:
            _nsh = _ns.group(0); _rest = _rest[:_ns.start()] + _rest[_ns.end():]
        page = ('<html lang="en">\n<head>\n<meta charset="utf-8">\n' + "\n".join(_head) + "\n</head>\n<body>\n"
                + (_nsh + "\n" if _nsh else "") + "\n".join(_keep) + _rest)
        if "</body>" not in page: page = page.rstrip("\n") + "\n</body>\n</html>\n"
    print("externalize:", name, len(js_body), "chars; page", len(page), "chars")
    return page
open(os.path.join(ROOT, "index.lazy.html"), "w", encoding="utf8", newline="\n").write(_html_lazy)
if LAZY_DEFAULT and not SPLIT:
    open(out, "w", encoding="utf8", newline="\n").write(_externalize(_html_lazy))
print(len(_html_lazy), "chars -> index.lazy.html", "(default)" if LAZY_DEFAULT else "", "| packs", len(_packs_js))
