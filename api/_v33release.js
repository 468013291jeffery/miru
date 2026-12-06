'use strict';

const crypto = require('node:crypto');
const LOCALES = ['en', 'ja', 'ko', 'es'];
const numbered = prefix => Array.from({ length: 6 }, (_, i) => prefix + String(i + 1).padStart(2, '0'));
const GAME_IDS = new Map([
  ['the-billion-dollar-heiress', numbered('rv3_the_heiress_mg_')],
  ['everyone-wants-you', numbered('rv3_everyone_ew_g')],
  ['love-is-illegal', ['letters', 'mementos', 'melody', 'archive', 'appeal', 'relief'].map(x => 'rv3_love_' + x)],
]);
const GAME_SCENES = new Map([
  ['the-billion-dollar-heiress', ['c01s02', 'c02s03', 'c03s02', 'c04s03', 'c08s03', 'c09s02']],
  ['everyone-wants-you', ['c01s03', 'c03s02', 'c06s02', 'c09s03', 'c11s03', 'c12s01']],
  ['love-is-illegal', ['c01s03', 'c04s02', 'c09s01', 'c10s01', 'c12s01', 'c14s02']],
]);
const POLICY = 'v3.3/romance-20261206';
const hasSlug = slug => GAME_IDS.has(slug);
const roleCanAssign = role => role === 'owner' || role === 'admin';
const sorted = ch => Array.isArray(ch) ? [...ch].sort((a, b) => a.n - b.n) : [];
const markdown = s => '# ' + s.title + '\n\n' + sorted(s.chapters).map(c => c.md).join('\n\n');

function inspectSchedule(chapters, expected, scenes, locale, err) {
  const seen = new Set(), schedule = [];
  if (chapters.length !== 15 || !chapters.every((c, i) => c.n === i + 1)) {
    err.push(locale + '：v3.3 发布稿必须有按序编号的 15 章');
  }
  for (const chapter of chapters) {
    const md = String(chapter.md || '');
    if (Number(md.match(/^#+\s*CHAPTER\s+(\d+)/im)?.[1]) !== chapter.n) err.push(locale + '：正文与记录章号不符（' + chapter.n + '）');
    const games = [...md.matchAll(/⟦MG(?:\|([^|⟧]*)(?:\|[^⟧]*)?)?⟧/gi)];
    if (games.length > 1) err.push(locale + '：第 ' + chapter.n + ' 章最多一个小游戏');
    for (const match of games) {
      const id = match[1] || '';
      if (!expected.includes(id)) err.push(locale + '：第 ' + chapter.n + ' 章引用未注册小游戏 ' + id.slice(0, 80));
      if (seen.has(id)) err.push(locale + '：重复小游戏 ' + id.slice(0, 80));
      seen.add(id);
      const previous = md.substring(0, match.index);
      const bg = [...previous.matchAll(/⟦BG\|([^|⟧]+)(?:\|[^⟧]*)?⟧/g)].at(-1)?.[1];
      const assignedScene = scenes[expected.indexOf(id)];
      if (!assignedScene || bg !== 'bg_' + assignedScene || chapter.n !== Number(assignedScene.slice(1, 3))) {
        err.push(locale + '：小游戏 ' + id.slice(0, 80) + ' 未绑定已分配的章节场景');
      }
      schedule.push([chapter.n, bg || '', id]);
      if (expected.includes(id)) {
        const continuation = md.substring(match.index + match[0].length);
        const branches = continuation.match(/^\s*⟦IF\|([^⟧]+)⟧\s*([^⟦]+?)\s*⟦ELSE⟧\s*([^⟦]+?)\s*⟦\/IF⟧/);
        if (!branches || branches[1] !== 'mg_' + id + '_win' || !branches[2].trim() || !branches[3].trim()) {
          err.push(locale + '：小游戏 ' + id + ' 必须紧接有实际内容的赢输两条后果');
        }
      }
    }
  }
  if (schedule.length !== expected.length || expected.some(id => !seen.has(id))) {
    err.push(locale + '：v3.3 发布稿必须使用已注册的六个不同小游戏，各一次');
  }
  return schedule;
}

function audit(script, translations) {
  const cfg = script.config || {}, expected = GAME_IDS.get(cfg.official_release_slug);
  if (!expected) return { errors: ['未知的 v3.3 官方发布标识'], fingerprint: null };
  const errors = [], scenes = GAME_SCENES.get(cfg.official_release_slug);
  if (script.lang !== 'zh') errors.push('v3.3 官方发布必须从中文主稿审核');
  const base = sorted(script.chapters), recorded = new Set([script.id]);
  const primary = JSON.stringify(inspectSchedule(base, expected, scenes, 'zh', errors));
  const snapshots = [[script.id, 'zh', script.title, base.map(c => [c.n, c.md])]];
  for (const locale of LOCALES) {
    const linked = translations[locale], id = cfg[locale + '_sid'];
    if (typeof id !== 'string' || !id || recorded.has(id) || !linked || linked.id !== id || linked.lang !== locale) {
      errors.push(locale + '：必须关联有效且独立的对应语言稿');
      continue;
    }
    recorded.add(id);
    const chapters = sorted(linked.chapters);
    const schedule = JSON.stringify(inspectSchedule(chapters, expected, scenes, locale, errors));
    if (schedule !== primary) errors.push(locale + '：小游戏的章、场景背景和 ID 必须与中文主稿一致');
    snapshots.push([id, locale, linked.title, chapters.map(c => [c.n, c.md])]);
  }
  const fingerprint = errors.length ? null : crypto.createHash('sha256')
    .update(JSON.stringify([POLICY, cfg.official_release_slug, snapshots])).digest('hex');
  return { errors, fingerprint };
}

module.exports = { LOCALES, POLICY, audit, hasSlug, markdown, roleCanAssign };
