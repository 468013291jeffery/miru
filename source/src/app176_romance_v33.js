/* Fixed first-party optional-game assets for the official Romance V3.3 release only. */
(() => {
  'use strict';
  const entries = window.MIRU_ROMANCE_V33_GAMES;
  if (!Array.isArray(entries) || typeof MG_T === 'undefined' || !window.MG168) return;
  const accepted = new Map();
  const prefix = '/art/official/miru-romance-v2-20261206/';
  for (const d of entries) {
    const file = new URL(d.url);
    if (file.origin !== 'https://miru.plus' || !file.pathname.startsWith(prefix + d.slug + '/games/') ||
        !file.pathname.endsWith('.html') || !/^[a-z0-9_]+$/.test(d.id) || !d.id.startsWith('rv3_') ||
        !/^bg_c\d{2}s\d{2}$/.test(d.scene_id) || !d.event_id) continue;
    accepted.set(d.id, d);
    accepted.set('g_'+d.id, d);
  }
  MG_T.romance176 = (area, game, sub, done) => {
    const entry = accepted.get(game.id);
    if (!entry) { done('skip'); return; }
    const page = new URL(entry.url);
    const f = document.createElement('iframe');
    // Scripts are authored files but the frame receives no same-origin page, login, or storage privileges.
    f.setAttribute('sandbox', 'allow-scripts');
    f.setAttribute('referrerpolicy','no-referrer');
    f.setAttribute('title',entry.title);
    f.style.cssText = 'display:block;width:100%;height:min(510px,58vh);border:0;border-radius:12px;background:#161622';
    let settled = false, observer;
    const cleanup = () => {
      window.removeEventListener('message', onMessage);
      observer?.disconnect();
    };
    const onMessage = (event) => {
      if (settled || event.origin !== 'null' || event.source !== f.contentWindow) return;
      const msg = event.data;
      if (!msg || msg.type !== entry.type || msg.gameId !== entry.source_game_id ||
          msg.sceneId !== entry.scene_id || msg.eventId !== entry.event_id) return;
      const result = msg[entry.success_key];
      if (result !== entry.success_value && result !== entry.skip_value) return;
      settled = true; cleanup(); done(result === entry.success_value ? 'win' : 'skip');
    };
    window.addEventListener('message', onMessage);
    if (typeof MutationObserver !== 'undefined') {
      observer = new MutationObserver(() => { if (!f.isConnected) cleanup(); });
      observer.observe(document.body, { childList:true, subtree:true });
    }
    sub.textContent = entry.title; area.replaceChildren(f);
    // Relative only on supported app origins; other app mirrors use the first-party host.
    f.src = /^(https:\/\/(www\.)?miru\.plus|http:\/\/(127\.0\.0\.1|localhost)(:\d+)?)$/.test(location.origin) ?
      page.pathname + page.search : page.href;
  };
  window.MG168.reg(entries.filter(d => accepted.get(d.id)===d).map(d => ({
    id:d.id, zh:d.title, en:d.title, tpl:'romance176', a:'', b:'', kw:[], optional:true
  })));
  if (typeof mgResult === 'function') {
    const original = mgResult;
    mgResult = function (thread, game, result) {
      const d = game && accepted.get(game.id);
      if (!d) return original.apply(this, arguments);
      const r = result === 'win' ? 'win' : 'skip';
      thread.pk = thread.pk || {};
      thread.pk.optional_game_results = thread.pk.optional_game_results || {};
      thread.pk.optional_game_results[d.id] = r;
      pkSet(thread, 'mg_' + d.id + '_' + r);
      thread.pk.mgN = (thread.pk.mgN || 0) + 1;
      save();
      // All narrative outcomes are authored in each translated script, not fabricated by the engine.
      return [];
    };
  }
})();

/* Apply chapter/locale and scene metadata to this release without touching other catalog works. */
(() => {
  'use strict';
  const slugs = new Set(['the-billion-dollar-heiress','everyone-wants-you','love-is-illegal']);
  const locales = ['zh','en','ja','ko','es'];
  const A = w => w && (OFF94.assets[w.community] || (!w.community && OFF94.cur && OFF94.assets[OFF94.cur.id])) || {};
  const enabled = w => !!(w?.pack && A(w).rv33?.schema === 1 && slugs.has(A(w).rv33.slug));
  const actorId = (w, name) => (w.cast || []).find(id => (ch(id)?.n94?.zh || ch(id)?.n) === name);
  function installMedia(w) {
    if (!enabled(w)) return;
    const assets = A(w);
    w.leads = (assets.leads || []).map(n => actorId(w,n)).filter(Boolean);
    const walk = beats => {
      for (const b of beats || []) {
        if (!Array.isArray(b) || !b[2] || typeof b[2] !== 'object') continue;
        const d = b[2];
        if (b[0] === 'sys' && b[1] === 'scene' && assets.scene_present?.[d.bg94])
          d.nativePresent = assets.scene_present[d.bg94].map(n => actorId(w,n)).filter(Boolean);
        walk(d.then); walk(d.else);
        for (const o of d.opts || []) walk(o.then);
      }
    };
    for (const c of w.pack.chapters || []) {
      for (const beats of Object.values(c.beats || {})) walk(beats);
      for (const o of c.choices || []) {
        if (Array.isArray(o.then)) walk(o.then);
        else for (const beats of Object.values(o.then || {})) walk(beats);
      }
    }
    for (const [id, url] of Object.entries(assets)) {
      if (typeof url !== 'string' || !url.startsWith('https://miru.plus/art/official/miru-romance-v2-20261206/')) continue;
      if (/(?:^bgm_|_bgm_|^ew_bgm_)/i.test(id)) {
        (window.BGM_FILES = window.BGM_FILES || {})[id] = url;
        if (typeof BGM_MOODS !== 'undefined' && !BGM_MOODS[id]) BGM_MOODS[id] = {bpm:72,ch:[[60,64,67]],arp:[]};
      }
      if (/(?:^sfx_|_sfx_|^ew_sfx_)/i.test(id) && typeof SFX100 !== 'undefined' && typeof SFX_FILES !== 'undefined') {
        if (!SFX100.some(s => s.id === id)) SFX100.push({id,zh:id,en:id,L:[],kw:[]});
        SFX_FILES[id] = url;
      }
    }
  }
  if (typeof off94MergeEn === 'function') {
    const original = off94MergeEn;
    off94MergeEn = function (id, pack) {
      const out = original.apply(this, arguments);
      const w = wd(id);
      if (!enabled(w)) return out;
      installMedia(w);
      for (const locale of locales) {
        const src = pack?.['script' + (locale === 'zh' ? '' : '_' + locale)];
        if (!src) continue;
        const doc = imParse(src);
        (w.pack.chapters || []).forEach((c,i) => {
          c.done163Locales = c.done163Locales || {};
          c.done163Locales[locale] = doc.done163?.[i] || [];
        });
      }
      return out;
    };
  }
  if (typeof packPrompt === 'function') {
    const original = packPrompt;
    packPrompt = function (th) {
      const prompt = original.apply(this, arguments);
      if (!enabled(wd(th.wid))) return prompt;
      const language = ({zh:'Traditional Chinese',en:'English',ja:'Japanese',ko:'Korean',es:'Latin American Spanish'})[CL()] || 'English';
      return prompt + '\nOUTPUT LANGUAGE OVERRIDE: Use only natural '+language+' for both narration and dialogue. Do not output backend instructions. Only present actors can act in the current scene. Do not presume or invent the player’s speech, consent or decisions.';
    };
  }
})();
/* Capture consumed scene transitions for only the three v3.3 titles. */
(() => {
  'use strict';
  if (typeof pkDirective !== 'function') return;
  const slugs = new Set(['the-billion-dollar-heiress','everyone-wants-you','love-is-illegal']);
  const handler=pkDirective;
  pkDirective=function(th,beat) {
    const result=handler.apply(this,arguments);
    const w=th&&wd(th.wid), d=beat&&beat[2];
    const assets=w&&OFF94.assets[w.community];
    if (w?.pack && assets?.rv33?.schema===1 && slugs.has(assets.rv33.slug) && th.pk &&
        beat[0]==='sys' && beat[1]==='scene' && !(th.pk.q||[]).includes(beat) &&
        d && Object.hasOwn(assets.scene_present||{},d.bg94)) {
      const names=assets.scene_present[d.bg94];
      const ids=names.map(name=>(w.cast||[]).find(id=>(ch(id)?.n94?.zh||ch(id)?.n)===name)).filter(Boolean);
      th.present=ids.slice();
      if(th.addr&&!th.present.includes(th.addr)) th.addr=null;
      th.pk.nativeScene={place:d.place,time:d.time,present:ids.slice()};
    }
    return result;
  };
})();
