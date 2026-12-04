/* 生成首发音频权利台账：docs/ios-remediation/audio-assets.json
   在 sparse 检出里也能跑——内容从 git 索引读，不要求媒体已经在磁盘上。
   用法：node tools/build-audio-ledger.cjs
   只做盘点与校验，不判断授权是否成立；逐条凭证仍须产品负责人补。 */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const ledgerPath = path.join(root, 'docs/ios-remediation/audio-assets.json');
const AUDIO = /\.(mp3|wav|ogg|m4a)$/i;
const VOICE = /\/voice\/|\/voice-zh\//;
const ROOTS = ['art', 'audio', 'scripts'];
const BGM = /music_|\bBGM-|(^|\/)m_[a-z]|chapter_|_original|ending_|warm_|playful_|anniversary|corporate_|rain_light|sea_wind|jealous|homecoming|reconciliation|private_leak|triumph|tension|danger|tender|cafe|chase|betrayal|confession|mystery|romance|finale|tavern|stars|dragon|score|theme/i;

const tracked = execFileSync('git', ['ls-files', '-z', '--', ...ROOTS], { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
  .split('\0').filter(rel => rel && AUDIO.test(rel) && !VOICE.test('/' + rel));
const existing = fs.existsSync(ledgerPath) ? JSON.parse(fs.readFileSync(ledgerPath, 'utf8')) : { assets: [] };
const prior = new Map(existing.assets.map(a => [a.path, a]));

const assets = tracked.sort().map(rel => {
  const data = execFileSync('git', ['cat-file', 'blob', ':' + rel], { cwd: root, maxBuffer: 64 * 1024 * 1024 });
  const old = prior.get(rel) || {};
  return {
    path: rel,
    kind: BGM.test(rel) ? 'bgm' : 'fx',
    durationSec: old.durationSec ?? null,
    bytes: data.length,
    sha256: crypto.createHash('sha256').update(data).digest('hex'),
    inIOSBundle: true,
    usedBy: old.usedBy || [],
    source: old.source ?? null,
    acquired: old.acquired ?? null,
    license: old.license ?? null,
    evidence: old.evidence ?? null,
    rightsClaim: old.rightsClaim || 'owner-declared',
  };
});

const doc = {
  version: 1,
  baseline: 'origin/main 954ac9e1 + 审核整改分支 6e1e5f10',
  baselineArchive: 'MIRU-Build8.xcarchive（Build 8 送审包，120 条）；本表按最新代码盘点',
  generated: '2026-12-04',
  scope: '候选包实际打包、与语音旁白（voice/、voice-zh/）无关的全部 BGM 与音效。语音旁白按产品说明由付费服务生成，另行记录，不在此表。',
  rightsStatement: existing.rightsStatement || {
    holder: 'tiger',
    declaredBy: '产品负责人',
    declaredOn: '2026-12-04',
    statement: '产品负责人声明对下列首发音轨持有发行授权，因此本轮不替换音频文件。',
    verified: false,
    evidence: null,
  },
  counts: { total: assets.length, bgm: assets.filter(a => a.kind === 'bgm').length, fx: assets.filter(a => a.kind === 'fx').length },
  assets,
};
fs.writeFileSync(ledgerPath, JSON.stringify(doc, null, 1) + '\n');
console.log('audio ledger: ' + doc.counts.total + ' assets (' + doc.counts.bgm + ' bgm / ' + doc.counts.fx + ' fx) -> docs/ios-remediation/audio-assets.json');
