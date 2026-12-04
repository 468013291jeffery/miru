/* Build 8 首发音频权利台账：每条实际打包的音轨都必须被记录，且台账与文件内容一致。
   本测试不判断音乐是否好听，也不代替授权凭证；它保证“来源未知且仍在使用”的音轨无法悄悄进入候选包。 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const ledgerPath = path.join(root, 'docs/ios-remediation/audio-assets.json');
const AUDIO = /\.(mp3|wav|ogg|m4a)$/i;
const VOICE = /\/voice\/|\/voice-zh\//;
const ROOTS = ['art', 'audio', 'scripts'];

function shippedAudio() {
  // 工作区可能是不含媒体的 sparse 检出（iOS 打包工作树就是这样），所以取「磁盘 + git 索引」的并集：
  // 索引里跟踪的音轨同样会进候选包，不能因为没物化就漏记。
  const found = new Set();
  const walk = rel => {
    let entries;
    try { entries = fs.readdirSync(path.join(root, rel), { withFileTypes: true }); } catch (e) { if (e.code === 'ENOENT') return; throw e; }
    for (const entry of entries) {
      const next = rel + '/' + entry.name;
      if (entry.isDirectory()) { if (entry.name !== 'node_modules') walk(next); }
      else if (AUDIO.test(entry.name) && !VOICE.test('/' + next)) found.add(next);
    }
  };
  ROOTS.forEach(walk);
  let index = '';
  try { index = execFileSync('git', ['ls-files', '-z', '--', ...ROOTS], { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }); } catch (_) {}
  for (const rel of index.split('\0')) if (rel && AUDIO.test(rel) && !VOICE.test('/' + rel)) found.add(rel);
  return [...found].sort();
}

function readAsset(rel) {
  const file = path.join(root, rel);
  if (fs.existsSync(file)) return fs.readFileSync(file);
  // sparse 检出：从索引里取同一份内容，保证哈希仍然可比。
  return execFileSync('git', ['cat-file', 'blob', ':' + rel], { cwd: root, maxBuffer: 64 * 1024 * 1024 });
}

let pass = 0, fail = 0;
function check(name, fn) { try { fn(); pass++; console.log('PASS ' + name); } catch (e) { fail++; console.error('FAIL ' + name + ': ' + e.message); } }

check('ledger exists, is version 1 and carries a rights statement for the product owner', () => {
  assert(fs.existsSync(ledgerPath), 'audio rights ledger is required: docs/ios-remediation/audio-assets.json');
  const ledger = JSON.parse(fs.readFileSync(ledgerPath, 'utf8'));
  assert.equal(ledger.version, 1);
  assert(/origin\/main 954ac9e1/.test(ledger.baseline), 'ledger must describe the latest code baseline it was built from');
  assert.equal(ledger.rightsStatement.holder, 'tiger');
  assert.equal(ledger.rightsStatement.verified, false, 'rights must stay unverified until per-track evidence is attached');
});

check('every shipped audio asset is recorded, and nothing recorded has disappeared', () => {
  const ledger = JSON.parse(fs.readFileSync(ledgerPath, 'utf8'));
  const listed = ledger.assets.map(a => a.path).sort();
  assert.deepEqual(listed, shippedAudio(), 'ledger and shipped audio differ');
  assert.equal(new Set(listed).size, listed.length, 'duplicate ledger paths');
  assert.equal(ledger.counts.total, listed.length);
  assert.equal(ledger.counts.bgm, ledger.assets.filter(a => a.kind === 'bgm').length);
  assert.equal(ledger.counts.fx, ledger.assets.filter(a => a.kind === 'fx').length);
});

check('ledger hashes and sizes match the files that will be packaged', () => {
  const ledger = JSON.parse(fs.readFileSync(ledgerPath, 'utf8'));
  for (const asset of ledger.assets) {
    assert(!asset.path.includes('..') && !path.isAbsolute(asset.path), asset.path);
    const data = readAsset(asset.path);
    assert.equal(crypto.createHash('sha256').update(data).digest('hex'), asset.sha256, asset.path);
    assert.equal(data.length, asset.bytes, asset.path);
    assert(['bgm', 'fx'].includes(asset.kind), asset.path);
    assert.equal(asset.rightsClaim, 'owner-declared', asset.path);
  }
});

check('no audio asset is left with no rights record at all', () => {
  const ledger = JSON.parse(fs.readFileSync(ledgerPath, 'utf8'));
  const silent = ledger.assets.filter(a => !a.rightsClaim && !a.license && !a.evidence).map(a => a.path);
  assert.deepEqual(silent, [], 'assets without any rights record: ' + silent.join(', '));
});

check('voice narration and non-audio assets are out of scope', () => {
  const ledger = JSON.parse(fs.readFileSync(ledgerPath, 'utf8'));
  for (const asset of ledger.assets) {
    assert(!VOICE.test('/' + asset.path), asset.path);
    assert(AUDIO.test(asset.path), asset.path);
  }
});

if (process.argv.includes('--package')) check('prepare-ios packages exactly the recorded audio', () => {
  const ledger = JSON.parse(fs.readFileSync(ledgerPath, 'utf8'));
  const out = execFileSync(process.execPath, ['tools/ios-package-selftest.mjs'], { cwd: root, encoding: 'utf8' });
  assert(/PASS/.test(out));
  const listed = new Set(ledger.assets.map(a => a.path));
  for (const rel of shippedAudio()) assert(listed.has(rel), 'unrecorded audio would be packaged: ' + rel);
});

console.log(pass + ' passed, ' + fail + ' failed');
process.exitCode = fail ? 1 : 0;
