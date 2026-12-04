const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const jsPath = path.join(root, 'native/ios-microphone.js');
const source = () => fs.existsSync(jsPath) ? fs.readFileSync(jsPath, 'utf8') : '';
const wav = Buffer.alloc(16044); wav.write('RIFF'); wav.write('WAVE', 8);
const clip = { base64: wav.toString('base64'), mime: 'audio/wav', duration: 0.5 };
const deferred = () => { let resolve, reject; const promise = new Promise((a, b) => { resolve = a; reject = b; }); return { promise, resolve, reject }; };
const flush = async () => { for (let n = 0; n < 8; n++) await Promise.resolve(); };

function setup(overrides = {}, options = {}) {
  const events = {}, nativeEvents = {}, calls = [], tracks = [{ readyState: 'live', stop() { this.readyState = 'ended'; } }];
  const stream = { getTracks: () => tracks, getAudioTracks: () => tracks };
  const mediaDevices = options.noWebCapture ? undefined : { async getUserMedia(constraints) { calls.push(['web', constraints]); return stream; } };
  const originalWebCapture = mediaDevices?.getUserMedia;
  const bridge = Object.assign({
    platform: 'ios',
    async requestMicrophonePermission() { calls.push(['permission']); return { granted: true, status: 'granted' }; },
    async startVoiceRecording() { calls.push(['start']); return { recording: true }; },
    async stopVoiceRecording() { calls.push(['stop']); return clip; },
    async cancelVoiceRecording() { calls.push(['cancel']); return { cancelled: true }; },
    addListener(name, fn) { nativeEvents[name] = fn; return Promise.resolve({ remove() { delete nativeEvents[name]; } }); }
  }, overrides);
  const document = { hidden: false, querySelector() { return null; }, getElementById() { return null; }, addEventListener(name, fn) { (events[name] ||= []).push(fn); } };
  const c = { Blob, Uint8Array, atob: s => Buffer.from(s, 'base64').toString('binary'), Error, Promise, Set,
    navigator: { mediaDevices }, document, MIRU_NATIVE: options.web ? undefined : bridge,
    addEventListener(name, fn) { (events[name] ||= []).push(fn); }, console,
    setTimeout, clearTimeout, location: { protocol: 'capacitor:', hostname: 'localhost' }
  };
  c.window = c;
  vm.runInNewContext(source(), c, { filename: jsPath });
  return { c, bridge, calls, tracks, stream, originalWebCapture, nativeEvents,
    emit(name) { for (const fn of events[name] || []) fn(); },
    mic() { assert(c.MIRU_MICROPHONE, 'native microphone controller is required'); return c.MIRU_MICROPHONE; }
  };
}

let pass = 0, fail = 0;
async function check(name, fn) { try { await fn(); pass++; console.log('PASS ' + name); } catch (e) { fail++; console.error('FAIL ' + name + ': ' + e.message); } }
(async () => {
  await check('native recording works when WebKit has no getUserMedia', async () => {
    const x = setup({}, { noWebCapture: true }); const rec = await x.mic().startRecording();
    assert.equal(rec.state, 'recording'); assert.equal(rec.mimeType, 'audio/wav');
    await rec.cancel(); assert.equal(rec.state, 'inactive');
  });
  await check('denied OS microphone permission prevents WebKit capture and points to MIRU Settings', async () => {
    const x = setup({ async requestMicrophonePermission() { return { granted: false, status: 'denied' }; } });
    await assert.rejects(x.c.navigator.mediaDevices.getUserMedia({ audio: true }), { code: 'MIC_PERMISSION_DENIED', name: 'NotAllowedError' });
    assert.equal(x.calls.length, 0);
    const message = x.mic().errorMessage({ code: 'MIC_PERMISSION_DENIED' }, false);
    assert.match(message, /MIRU/); assert.match(message, /Settings/); assert.doesNotMatch(message, /Safari/);
  });
  await check('native audio getUserMedia asks OS permission before WebKit capture', async () => {
    const x = setup(); const stream = await x.c.navigator.mediaDevices.getUserMedia({ audio: true });
    assert.equal(stream, x.stream); assert.deepEqual(x.calls.map(a => a[0]), ['permission', 'web']);
  });
  await check('web audio capture keeps the browser permission path', async () => {
    const x = setup({}, { web: true });
    assert.equal(x.c.navigator.mediaDevices.getUserMedia, x.originalWebCapture);
    await x.c.navigator.mediaDevices.getUserMedia({ audio: true }); assert.deepEqual(x.calls.map(a => a[0]), ['web']);
  });
  await check('video-only capture does not request native microphone access', async () => {
    const x = setup(); await x.c.navigator.mediaDevices.getUserMedia({ video: true });
    assert.deepEqual(x.calls.map(a => a[0]), ['web']);
  });
  await check('duplicate starts are blocked while native permission/start is pending', async () => {
    const pending = deferred(); const x = setup({ startVoiceRecording() { x.calls.push(['start']); return pending.promise; } });
    const first = x.mic().startRecording();
    await assert.rejects(x.mic().startRecording(), { code: 'RECORDING_IN_PROGRESS' });
    pending.resolve({ recording: true }); const rec = await first;
    assert.equal(x.calls.filter(a => a[0] === 'start').length, 1); await rec.cancel();
  });
  await check('stopping returns one local WAV blob and releases the recording slot', async () => {
    const x = setup(), rec = await x.mic().startRecording(); let blob, ended = 0;
    rec.ondataavailable = e => { blob = e.data; }; rec.onstop = () => ended++;
    await Promise.all([rec.stop(), rec.stop()]);
    assert.equal(blob.type, 'audio/wav'); assert.equal(blob.size, 16044); assert.equal(ended, 1);
    assert.equal(rec.state, 'inactive'); assert.equal(x.calls.filter(a => a[0] === 'stop').length, 1);
    const again = await x.mic().startRecording(); await again.cancel();
  });
  await check('background cancels native recording without publishing its audio', async () => {
    const x = setup(), rec = await x.mic().startRecording(); let published = false, cancelled = false;
    rec.ondataavailable = () => { published = true; }; rec.oncancel = () => { cancelled = true; };
    x.c.document.hidden = true; x.emit('visibilitychange'); await flush();
    assert.equal(rec.state, 'inactive'); assert.equal(published, false); assert.equal(cancelled, true);
    assert.equal(x.calls.filter(a => a[0] === 'cancel').length, 1);
  });
  await check('background during permission/start prevents a late recording result', async () => {
    const pending = deferred(); const x = setup({ startVoiceRecording() { return pending.promise; } });
    const start = x.mic().startRecording(); x.c.document.hidden = true; x.emit('visibilitychange'); await flush();
    pending.resolve({ recording: true }); await assert.rejects(start, { code: 'RECORDING_CANCELLED' });
    assert(x.calls.some(a => a[0] === 'cancel'));
  });
  await check('WebKit microphone tracks are released when the app goes into background', async () => {
    const x = setup(); await x.c.navigator.mediaDevices.getUserMedia({ audio: true });
    x.c.document.hidden = true; x.emit('visibilitychange');
    assert.equal(x.tracks[0].readyState, 'ended');
  });
  await check('a late WebKit stream is stopped after a background transition', async () => {
    const pending = deferred();
    const z = setup({ async requestMicrophonePermission() { await pending.promise; return { granted: true, status: 'granted' }; } });
    const stream = z.c.navigator.mediaDevices.getUserMedia({ audio: true });
    z.c.document.hidden = true; z.emit('visibilitychange'); z.c.document.hidden = false; pending.resolve();
    await assert.rejects(stream, { name: 'AbortError' }); assert.equal(z.tracks[0].readyState, 'ended');
  });
  await check('native completion delivers audio through the same stop path', async () => {
    const x = setup(), rec = await x.mic().startRecording(); let ended = false;
    rec.onstop = () => { ended = true; };
    x.nativeEvents.voiceRecordingState({ state: 'stopped' }); await flush();
    assert.equal(ended, true); assert.equal(rec.state, 'inactive');
  });
  await check('native encoding errors release capture and remain visible to the user', async () => {
    const x = setup(), rec = await x.mic().startRecording(); let reported, published = false;
    rec.onerror = e => { reported = e.error; }; rec.ondataavailable = () => { published = true; };
    x.nativeEvents.voiceRecordingState({ state: 'error', code: 'MIC_UNAVAILABLE' }); await flush();
    assert.equal(reported?.code, 'MIC_UNAVAILABLE'); assert.equal(published, false); assert.equal(rec.state, 'inactive');
  });
  await check('failed native stop reports an error and permits a retry', async () => {
    const x = setup({ async stopVoiceRecording() { throw Object.assign(Error('interrupted'), { code: 'MIC_UNAVAILABLE' }); } });
    const rec = await x.mic().startRecording(); let error;
    rec.onerror = e => { error = e.error; }; await assert.rejects(rec.stop(), { code: 'MIC_UNAVAILABLE' });
    assert.equal(error.code, 'MIC_UNAVAILABLE'); assert.equal(rec.state, 'inactive');
    const next = await x.mic().startRecording(); await next.cancel();
  });
  await check('invalid or oversized native audio is rejected before local storage', async () => {
    for (const result of [{ base64: 'bad!', mime: 'audio/wav', duration: 1 }, { ...clip, mime: 'text/html' }, { ...clip, duration: 30 }]) {
      const x = setup({ async stopVoiceRecording() { return result; } }), rec = await x.mic().startRecording(); let saved = false;
      rec.ondataavailable = () => { saved = true; }; await assert.rejects(rec.stop(), { code: 'RECORDING_INVALID_AUDIO' }); assert.equal(saved, false);
    }
  });
  await check('My Voice uses native capture without WebKit or AI sharing and preserves local playback', async () => {
    const x = setup({}, { noWebCapture: true }), notices = [];
    Object.assign(x.c, { S: { myVoice: null }, T: (_zh, en) => en, cloneOn: () => false,
      toast: text => notices.push(text), save() {}, Date,
      setInterval: () => 1, clearInterval() {},
      MIRU_AI: { allowed() { throw Error('local recording must not request AI sharing'); } },
      FileReader: class { readAsDataURL(blob) { blob.arrayBuffer().then(b => { this.result = 'data:' + blob.type + ';base64,' + Buffer.from(b).toString('base64'); this.onload(); }); } }
    });
    x.c.navigator.userAgent = 'iPad';
    const app = fs.readFileSync(path.join(root, 'source/src/app144_discfix.js'), 'utf8');
    const begin = app.indexOf('  const REC ='), end = app.indexOf('  /* ---------- 装到', begin);
    vm.runInNewContext(app.slice(begin, end) + '\nwindow.micTest = { toggle: recToggle, html: myvHTML };', x.c);
    await x.c.micTest.toggle(); assert(x.calls.some(a => a[0] === 'start'), 'My Voice must reach the native recorder');
    assert.match(x.c.micTest.html(), /Stop/);
    await x.c.micTest.toggle(); await new Promise(resolve => setImmediate(resolve));
    assert.match(x.c.S.myVoice, /^data:audio\/wav;base64,/); assert.match(x.c.micTest.html(), /<audio controls/);
    const old = x.c.S.myVoice; await x.c.micTest.toggle();
    assert.match(x.c.micTest.html(), /Stop/, 'Redo must show a usable Stop button');
    x.c.document.hidden = true; x.emit('visibilitychange'); await flush();
    assert.equal(x.c.S.myVoice, old, 'background cancellation must retain the previous local recording');
  });
  await check('native state rejects unsafe transitions and startup removes only abandoned MIRU voice files', async () => {
    const native = fs.readFileSync(path.join(root, 'native/ios/App/App/MIRUBridge.swift'), 'utf8');
    const begin = native.indexOf('struct MIRUMicrophoneState {'), end = native.indexOf('// MARK: - Native microphone', begin);
    assert(begin >= 0 && end > begin, 'native microphone state machine is required');
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'miru-mic-state-'));
    try {
      const file = path.join(dir, 'main.swift');
      fs.writeFileSync(file, 'import Foundation\n' + native.slice(begin, end) + `
var state = MIRUMicrophoneState()
assert(!state.canStop)
let denied = state.begin()!
assert(state.begin() == nil)
assert(state.permissionResult(denied, granted: false, active: true) == .denied)
assert(!state.canStop)
let stale = state.begin()!
state.reset()
let current = state.begin()!
assert(state.permissionResult(stale, granted: true, active: true) == .cancelled)
assert(state.permissionResult(current, granted: true, active: true) == .ready)
assert(state.canStop)
assert(state.complete())
assert(state.canStop)
assert(!state.complete())
assert(state.begin() == nil)
state.reset()
assert(!state.canStop)
let background = state.begin()!
assert(state.permissionResult(background, granted: true, active: false) == .cancelled)
assert(!state.canStop)
assert(state.begin() != nil)
let directory = URL(fileURLWithPath: ${JSON.stringify(dir)})
let abandoned = directory.appendingPathComponent("miru-voice-abandoned.wav")
let unrelated = directory.appendingPathComponent("other-recording.wav")
try Data([0x52]).write(to: abandoned)
try Data([0x52]).write(to: unrelated)
miruPurgeVoiceTemporaryFiles(in: directory)
assert(!FileManager.default.fileExists(atPath: abandoned.path))
assert(FileManager.default.fileExists(atPath: unrelated.path))
print("Native state passed")
`);
      const result = spawnSync('xcrun', ['swift', file], { encoding: 'utf8' });
      assert.equal(result.status, 0, result.stderr || result.stdout); assert.match(result.stdout, /Native state passed/);
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  });
  console.log(pass + ' passed, ' + fail + ' failed'); process.exitCode = fail ? 1 : 0;
})().catch(e => { console.error(e); process.exitCode = 1; });
