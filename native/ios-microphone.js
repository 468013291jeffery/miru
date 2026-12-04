/* Native microphone permission and local My Voice capture. Loaded before the app. */
(function () {
  'use strict';
  const native = window.MIRU_NATIVE;
  if (!native || native.platform !== 'ios') return;
  let active = null, backgroundGeneration = 0;
  const streams = new Set();
  const error = (code, message, name) => Object.assign(new Error(message), { code, name: name || 'NotReadableError' });
  const cancelled = () => error('RECORDING_CANCELLED', 'Recording was cancelled', 'AbortError');
  const isAvailable = () => ['requestMicrophonePermission', 'startVoiceRecording', 'stopVoiceRecording', 'cancelVoiceRecording'].every(name => typeof native[name] === 'function');

  async function requestPermission() {
    if (typeof native.requestMicrophonePermission !== 'function') throw error('MIC_UNAVAILABLE', 'Native microphone access is unavailable', 'NotSupportedError');
    const result = await native.requestMicrophonePermission();
    if (!result || result.granted !== true) throw error('MIC_PERMISSION_DENIED', 'MIRU microphone permission is off', 'NotAllowedError');
    return result;
  }
  function audioBlob(result) {
    const value = result && result.base64;
    if (result?.mime !== 'audio/wav' || !(result.duration > 0 && result.duration <= 15.5) ||
        typeof value !== 'string' || value.length > 900000 || !/^[A-Za-z0-9+/]+={0,2}$/.test(value)) {
      throw error('RECORDING_INVALID_AUDIO', 'The recording was not a valid short WAV clip');
    }
    const raw = atob(value);
    if (raw.length < 44 || raw.slice(0, 4) !== 'RIFF' || raw.slice(8, 12) !== 'WAVE') throw error('RECORDING_INVALID_AUDIO', 'The recording was not a WAV clip');
    const bytes = new Uint8Array(raw.length);
    for (let n = 0; n < raw.length; n++) bytes[n] = raw.charCodeAt(n);
    return new Blob([bytes], { type: 'audio/wav' });
  }
  async function startRecording() {
    if (!isAvailable()) throw error('MIC_UNAVAILABLE', 'Native recording is unavailable', 'NotSupportedError');
    if (active) throw error('RECORDING_IN_PROGRESS', 'A recording is already starting or active', 'InvalidStateError');
    const rec = { state: 'starting', mimeType: 'audio/wav', ondataavailable: null, onstop: null, onerror: null, oncancel: null };
    active = rec;
    let stopped = null, wasCancelled = false;
    const release = () => { rec.state = 'inactive'; if (active === rec) active = null; };
    rec.cancel = function () {
      if (wasCancelled || rec.state === 'inactive') return Promise.resolve();
      wasCancelled = true; release();
      if (rec.oncancel) rec.oncancel();
      return Promise.resolve(native.cancelVoiceRecording());
    };
    rec.stop = function () {
      if (stopped) return stopped;
      if (rec.state !== 'recording') return Promise.resolve();
      rec.state = 'stopping';
      stopped = Promise.resolve(native.stopVoiceRecording()).then(result => {
        if (wasCancelled) return;
        const blob = audioBlob(result); release();
        if (rec.ondataavailable) rec.ondataavailable({ data: blob });
        if (rec.onstop) rec.onstop();
      }).catch(e => {
        release();
        Promise.resolve(native.cancelVoiceRecording()).catch(() => {});
        if (!wasCancelled && rec.onerror) rec.onerror({ error: e });
        throw e;
      });
      return stopped;
    };
    try {
      const result = await native.startVoiceRecording();
      if (wasCancelled) throw cancelled();
      if (!result || result.recording !== true) throw error('MIC_UNAVAILABLE', 'The microphone did not start');
      rec.state = 'recording';
      return rec;
    } catch (e) { release(); throw wasCancelled ? cancelled() : e; }
  }
  function errorMessage(e, zh) {
    const code = e && e.code, name = e && e.name;
    if (code === 'MIC_PERMISSION_DENIED' || name === 'NotAllowedError' || name === 'SecurityError') return zh
      ? '麦克风未获允许。请打开系统「设置 → 隐私与安全性 → 麦克风」，允许 MIRU，然后回到 App 重试。'
      : 'Microphone access is off. Open Settings → Privacy & Security → Microphone, enable MIRU, then return to the app and retry.';
    if (code === 'RECORDING_CANCELLED' || name === 'AbortError') return zh ? '录音已中断，请回到 MIRU 后重新录制。' : 'Recording was interrupted. Return to MIRU and record again.';
    if (name === 'NotFoundError' || name === 'OverconstrainedError') return zh ? '这台设备上没找到可用的麦克风。' : 'No available microphone was found on this device.';
    return zh ? '录音暂时无法开始。请结束其他录音或通话，回到 MIRU 再试。' : 'Recording is unavailable right now. End other recordings or calls, return to MIRU and retry.';
  }
  window.MIRU_MICROPHONE = Object.freeze({ isAvailable, requestPermission, startRecording, errorMessage });

  function background() {
    backgroundGeneration++;
    if (active) active.cancel().catch(() => {});
    streams.forEach(stream => stream.getTracks().forEach(track => track.stop()));
    streams.clear();
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) background(); });
  window.addEventListener('pagehide', background);
  if (typeof native.addListener === 'function') {
    Promise.resolve(native.addListener('voiceRecordingState', event => {
      if (!active) return;
      if (event.state === 'stopped') active.stop().catch(() => {});
      else if (event.state === 'error') {
        const rec = active;
        rec.cancel().catch(() => {});
        if (rec.onerror) rec.onerror({ error: error(event.code || 'MIC_UNAVAILABLE', 'The microphone recording failed') });
      } else if (event.state === 'cancelled') active.cancel().catch(() => {});
    })).catch(() => {});
  }
  const media = navigator.mediaDevices;
  if (media && typeof media.getUserMedia === 'function') {
    const capture = media.getUserMedia.bind(media);
    try {
      media.getUserMedia = async function (constraints) {
        if (!constraints || !constraints.audio) return capture(constraints);
        const generation = backgroundGeneration;
        await requestPermission();
        const stream = await capture(constraints);
        if (generation !== backgroundGeneration || document.hidden) {
          stream.getTracks().forEach(track => track.stop());
          throw cancelled();
        }
        streams.forEach(old => { if (old.getTracks().every(track => track.readyState === 'ended')) streams.delete(old); });
        streams.add(stream);
        stream.getTracks().forEach(track => track.addEventListener?.('ended', () => {
          if (stream.getTracks().every(t => t.readyState === 'ended')) streams.delete(stream);
        }, { once: true }));
        return stream;
      };
    } catch (_) { /* My Voice still uses native capture if a WebKit API is read-only. */ }
  }
})();
