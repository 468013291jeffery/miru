# iOS microphone and local recording remediation

The reported failure was Build 1.0 (8), fresh install, iPad Air 11-inch (M3), iPadOS 27.3: recording could not be used and no microphone prompt appeared. Build 8 already contained `NSMicrophoneUsageDescription`. This change does not treat re-adding that key as a fix. The exact failure inside the review device's WebKit capture path remains unobserved.

`My voice` previously required `navigator.mediaDevices.getUserMedia`, then WebAudio or MediaRecorder. Native iOS now prefers AVAudioRecorder, so local recording does not depend on WebKit exposing those APIs. Permission is requested through AVFoundation when the user invokes recording. Apple's [capture authorization documentation](https://developer.apple.com/documentation/avfoundation/avcapturedevice/requestaccess(for:completionhandler:)) documents the explicit audio permission request and its equivalence to AVAudioSession recording permission.

## Behavior and boundaries

- Native capture produces mono, 16 kHz, 16-bit PCM WAV, with a native 15-second recording limit. The existing 8–15-second guidance, local playback, `S.myVoice` storage, and clone enable/delete flow are preserved. Redo now displays Stop while capturing.
- Recording locally does not ask for AI sharing consent or upload audio. The existing fetch consent boundary still applies when the user enables voice cloning; replacing an already enabled clone continues to use that boundary.
- A denied permission gives MIRU-specific recovery: Settings → Privacy & Security → Microphone → MIRU. Permission is queried again on retry, so returning from Settings can recover without a cached denial.
- Starting twice, stopping without a recording, denied permission, stale permission callbacks, unavailable input, failed capture and malformed bridge audio are handled. Backgrounding, page exit and audio interruptions cancel capture. The native audio session is deactivated and its prior category restored after capture.
- Temporary WAV files are removed on completion, cancellation and setup failure. Files left by a terminated process are removed on the next plugin load, restricted to `miru-voice-*.wav` in the temporary directory. A completed bridge result exists in memory until consumed or cancelled; the user-selected local recording remains in the existing app storage.
- Web/Android retain browser capture. In native iOS, audio `getUserMedia` requests first ask OS permission, and tracked WebKit audio streams are stopped on background/page exit. Video-only requests are unchanged.
- The native methods require the bundled `capacitor://localhost` top-level page. No WKUIDelegate replacement or automatic permission grant was added. Existing Capacitor delegates, custom asset handling and video Range behavior were not changed. `Info.plist` was not changed.

## Bridge contract

The existing Capacitor `MIRUNative` plugin, exposed by bootstrap as `MIRU_NATIVE`, adds four Promise methods without arguments:

| Method | Success result |
| --- | --- |
| `requestMicrophonePermission` | `{granted, status}`; status is `granted`, `denied`, `restricted` or `notDetermined` |
| `startVoiceRecording` | `{recording: true}`; also checks/requests permission |
| `stopVoiceRecording` | `{base64, mime: "audio/wav", duration}`; consumes the native result |
| `cancelVoiceRecording` | `{cancelled: true}`; removes any in-flight or completed result |

Native rejection codes are `MIC_ORIGIN_DENIED`, `MIC_PERMISSION_DENIED`, `MIC_UNAVAILABLE`, `RECORDING_IN_PROGRESS`, `RECORDING_NOT_ACTIVE` and `RECORDING_CANCELLED`. `voiceRecordingState` events report `stopped`, `cancelled` or `error` with optional reason/code.

The standalone `native/ios-microphone.js` must load after bootstrap and before application scripts. It exposes `MIRU_MICROPHONE.isAvailable()`, `requestPermission()`, `startRecording()` and `errorMessage(error, zh)`. `startRecording()` returns an adapter with `state`, `mimeType`, async `stop()`/`cancel()`, and `ondataavailable`/`onstop`/`onerror`/`oncancel` handlers. Invalid bridge audio is rejected with `RECORDING_INVALID_AUDIO` before saving.

## Verification performed

`node tools/native-microphone-selftest.cjs`: 17 cases passed. The initial RED run had 14 failures and two existing browser-path passes; an additional encoding-error case failed before its handler was implemented. The suite runs the real JS adapter and My Voice integration with controlled external bridge/media operations. It also executes the production Swift state machine and abandoned-file cleanup against real temporary files using `xcrun swift`.

`node --check native/ios-microphone.js` and `node --check source/src/app144_discfix.js` check syntax. `xcrun swiftc -frontend -parse native/ios/App/App/MIRUBridge.swift` checks Swift parsing.

The owned `MIRUBridge.swift` was typechecked with Xcode's iPhoneSimulator 27.2 SDK (`arm64-apple-ios15.0-simulator`) and iPhoneOS 27.2 SDK (`arm64-apple-ios15.0`), using cached Capacitor frameworks read-only. Both passed without warnings. An earlier two-file typecheck including `MIRUGoogleAds.swift` failed because the standalone command lacked its GoogleSignIn module search path; it was not a full project build. Final project build/archive and generated bundle verification belong to the integrating workflow.

## Physical iPad verification still required

These tests do not exercise OS permission UI, real microphone hardware, AVAudioSession routing, or audible playback. Before resubmission, install the final integrated build fresh on a physical iPad, ideally the review configuration, and record the results:

1. Open Me → My voice → Record. Verify the system MIRU microphone prompt appears only when invoking capture. Allow it, record 8–10 seconds, stop, and listen to a non-silent local clip.
2. Record again and let the 15-second native limit stop it; check playback duration, the Stop/Redo UI, and that the microphone indicator ends.
3. Deny permission on a fresh permission state. Verify useful MIRU Settings guidance and no recording, enable MIRU microphone access in Settings, return, and retry successfully.
4. Turn AI sharing off. Verify local capture/playback still works and clone upload remains behind AI consent and account checks.
5. Background/lock the device and interrupt capture with another audio session, including while permission is pending. Verify the microphone releases, no late capture starts, the previous saved clip survives, and retry works.
6. Test the existing voice-call and voice-input paths separately. They still depend on their platform capture/recognition support; this change provides native local My Voice recording, not native speech recognition.

No physical iPad result or App Review acceptance is claimed here.
