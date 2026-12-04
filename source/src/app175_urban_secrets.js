/* Urban v0.9 opts in through its asset data and keeps the shared native engine. */
(function () {
  'use strict';
  const assets = w => (w && OFF94.assets[w.community]) || {};
  const data = w => assets(w).urban_v09;
  const on = w => !!(w?.pack && data(w)?.schema === 1 && Array.isArray(data(w).characters));
  const role = (w, id) => {
    const c = ch(id);
    return data(w)?.characters.find(r => r.canonical === (c?.urbanRole175 || c?.n94?.zh || c?.n));
  };
  const localized = value => typeof value === 'object' && value ? value[CL()] || value.en || value.zh || '' : value || '';
  const language = () => ({zh:'Simplified Chinese',en:'English',ja:'Japanese',ko:'Korean',es:'Spanish'})[CL()] || 'English';
  function configure(w) {
    if (!on(w)) return;
    const A = assets(w), D = data(w);
    w.pack.nativeV2 = 1;
    w.pack.minRoundsPerChapter = 0;
    const ids = names => (names || []).map(name => (w.cast || []).find(id => role(w, id)?.canonical === name)).filter(Boolean);
    for (const id of w.cast || []) {
      const c = ch(id), r = role(w, id);
      if (!c || !r) continue;
      c.urbanRole175 = r.canonical;
      c.romanceable = r.romanceable === true;
      c.voiceId = r.voice;
      c.age = r.age;
      c.g = r.gender;
      // Keep the authored speaker key stable for the native locale merge.
      c.n94 = {...r.names, zh:r.canonical, en:r.names?.en || r.canonical};
      c.n = localized(r.names) || r.canonical;
    }
    w.leads = ids(A.leads || D.characters.filter(r => r.romanceable).map(r => r.canonical));
    function walk(rows) {
      for (const b of rows || []) {
        if (!Array.isArray(b)) continue;
        const d = b[2];
        if (!d || typeof d !== 'object') continue;
        if (b[0] === 'sys' && b[1] === 'scene' && Object.prototype.hasOwnProperty.call(A.scene_present || {}, d.bg94)) d.nativePresent = ids(A.scene_present[d.bg94]);
        walk(d.then); walk(d.else);
        for (const o of d.opts || []) walk(o.then);
      }
    }
    for (const c of w.pack.chapters || []) {
      for (const beats of Object.values(c.beats || {})) walk(beats);
      for (const choice of c.choices || []) {
        if (Array.isArray(choice.then)) walk(choice.then);
        else for (const rows of Object.values(choice.then || {})) walk(rows);
      }
      const first = (c.beats?.[CL()] || c.beats?.zh || []).find(b => b?.[0] === 'sys' && b[1] === 'scene');
      if (first?.[2]?.nativePresent) c.present = first[2].nativePresent;
    }
    for (const [key, url] of Object.entries(A)) {
      if (typeof url !== 'string') continue;
      if (key.startsWith('bgm_')) {
        const id = key.slice(4);
        (window.BGM_FILES = window.BGM_FILES || {})[id] = url;
        if (typeof BGM_MOODS !== 'undefined') BGM_MOODS[id] = {bpm:72,ch:[[60,64,67]],arp:[]};
      }
      if (key.startsWith('sfx_') && typeof SFX100 !== 'undefined' && typeof SFX_FILES !== 'undefined') {
        const id = key.slice(4);
        if (!SFX100.some(x => x.id === id)) SFX100.push({id,zh:id,en:id,L:[],kw:[]});
        SFX_FILES[id] = url;
      }
    }
  }
  PARSE.use('urban-secrets-v09:bindings', {build(next, doc, as) {
    const result = next(doc, as);
    configure(wd(result && (result.wid || result)));
    return result;
  }});
  // Loaded after mod196 so these bindings see the final merged locale beats.
  const merge = off94MergeEn;
  off94MergeEn = function (wid, P) {
    const result = merge.apply(this, arguments), w = wd(wid);
    if (!on(w)) return result;
    configure(w);
    for (const lang of ['zh','en','ja','ko','es']) {
      const src = P?.['script' + (lang === 'zh' ? '' : '_' + lang)];
      if (!src || typeof imParse !== 'function') continue;
      const doc = imParse(src);
      (w.pack.chapters || []).forEach((c, i) => {
        c.done163Locales = c.done163Locales || {};
        c.done163Locales[lang] = doc.done163?.[i] || [];
      });
    }
    return result;
  };
  const names = off94Names;
  off94Names = function () {
    const result = names.apply(this, arguments);
    for (const w of Object.values(S.mine.worlds || {})) configure(w);
    return result;
  };
  const card = castCardFace;
  castCardFace = function (th, id) {
    const w = wd(th.wid);
    if (!on(w)) return card.apply(this, arguments);
    const r = role(w, id);
    if (!r) return '- id=' + id + ' · ' + (ch(id)?.n || '') + '. Use only publicly established identity and events actually witnessed in this save.';
    return '- id=' + id + ' · ' + (localized(r.names) || r.canonical) + '. Public role: ' + localized(r.public_role) +
      '\nVoice, habits and boundaries: ' + localized(r.voice_and_boundaries) +
      (r.romanceable ? '\nA potential romance route, only with explicit player consent.' : '\nThis is not a romance route; no courtship or intimacy progression.') +
      '\nKnow only your own experience and evidence actually disclosed in this save. Do not infer future events or undisclosed facts from authoring cards. Other people cannot read your thoughts.';
  };
  const prompt = packPrompt;
  packPrompt = function (th) {
    const result = prompt.apply(this, arguments), w = wd(th.wid);
    if (!on(w)) return result;
    const D = data(w), p = D.player || {};
    const identity = {age:p.age,occupation:localized(p.occupation),appearance:localized(p.appearance),boundaries:localized(p.boundaries)};
    const endings = Object.entries(D.final_flags || {}).filter(([flag]) => th.pk?.flags?.[flag]).map(([flag, rule]) => ({flag,intent:rule.intent,effect:rule.effect}));
    return result + '\nWORK-SPECIFIC PUBLIC PLAYER IDENTITY: ' + JSON.stringify(identity) +
      '\nOnly present characters may speak. Stay in the current scene until the player advances. A game result establishes only that interaction, never evidence, agreement, forgiveness or romantic commitment. Respect refusal, pauses and independence. Do not invent player words, feelings, actions or consent.' +
      '\nCONFIRMED ENDING STATE: ' + JSON.stringify(endings) + '. Only actual saved choices establish post-story intent; an empty list establishes none. Post-story contact requires fresh permission. No unsolicited contact after a declined invitation.' +
      '\nOUTPUT LANGUAGE OVERRIDE: Use natural ' + language() + ' only, including narration and suggestions. Use each character’s localized name. Prior generic English-only instructions do not apply to this multilingual work.';
  };
  // PKREG was installed earlier in the bundle. Preserve its existing direct
  // wrappers and observe only this batch after a scene is actually consumed.
  if (typeof pkDirective === 'function') {
    const directive = pkDirective;
    pkDirective = function (th, beat) {
      const result = directive.apply(this, arguments);
      const d = beat?.[2];
      if (on(wd(th?.wid)) && beat?.[0] === 'sys' && beat[1] === 'scene' && Array.isArray(d?.nativePresent) && !(th.pk.q || []).includes(beat)) {
        th.present = d.nativePresent.slice();
        if (th.addr && !th.present.includes(th.addr)) th.addr = null;
        th.pk.nativeScene = {place:d.place,time:d.time,present:th.present.slice()};
      }
      return result;
    };
  }
  if (typeof renderChat === 'function') {
    const render = renderChat;
    renderChat = function () {
      const th = S.threads[curT];
      if (th) configure(wd(th.wid));
      return render.apply(this, arguments);
    };
  }
})();
