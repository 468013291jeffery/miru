import UIKit
import WebKit
import Capacitor
import StoreKit
import AuthenticationServices
import CryptoKit
import AVFoundation
#if MIRU_ADS
import UserMessagingPlatform
#endif

final class MIRUBridgeViewController: CAPBridgeViewController {
    // Capacitor creates its asset handler inside a final loadView(); upgrade that instance in place so
    // story media missing from the bundle is fetched on demand (see MIRUAssetHandler below).
    override func webView(with frame: CGRect, configuration: WKWebViewConfiguration) -> WKWebView {
        if let handler = configuration.urlSchemeHandler(forURLScheme: "capacitor") as AnyObject?,
           type(of: handler) == WebViewAssetHandler.self {
            object_setClass(handler, MIRUAssetHandler.self)
        }
        return super.webView(with: frame, configuration: configuration)
    }
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(MIRUNative())
        #if DEBUG
        if ProcessInfo.processInfo.arguments.contains("--miru-catalog-probe") {
            DispatchQueue.main.asyncAfter(deadline: .now() + 12) { [weak self] in
                let script = """
                const meta = {ready:document.readyState, cloud:typeof CL0==='undefined'?null:{on:CL0.on,checked:CL0.checked}, endpoint:typeof CLOUD_EP==='undefined'?null:CLOUD_EP, deleted:!!window.MIRU_ACCOUNT_DELETED, localWorlds:typeof allWorlds==='function'?allWorlds().length:null, offSearch:typeof off89Load, lang:typeof S==='undefined'?null:S.lang};
                const paths=['/works?limit=200&alllang=1','/works?feed=featured&limit=200','/works?feed=creator&limit=200','/health'];
                const catalog=await Promise.all(paths.map(async path=>{try{const r=await Promise.race([capi(path),new Promise((_,reject)=>setTimeout(()=>reject(Error('timeout')),15000))]);return {path,ok:r.ok,status:r.status,count:r.j.works?.length,titles:r.j.works?.map(w=>w.title),error:r.j.error}}catch(e){return {path,error:e.message}}}));
                const raw=await Promise.all(['/api/works?limit=200&alllang=1','https://miru.plus/api/works?limit=200&alllang=1'].map(async path=>{try{const r=await Promise.race([fetch(path),new Promise((_,reject)=>setTimeout(()=>reject(Error('raw timeout')),12000))]);const j=await r.json();return {path,status:r.status,count:j.works?.length}}catch(e){return {path,error:e.message}}}));
                return JSON.stringify({meta,catalog,raw});
                """
                Task { @MainActor in
                    do {
                        let result = try await self?.webView?.callAsyncJavaScript(script, arguments: [:], in: nil, contentWorld: .page)
                        if let text = result as? String, let dir = FileManager.default.urls(for: .cachesDirectory, in: .userDomainMask).first { try text.write(to: dir.appendingPathComponent("miru-catalog-probe.json"), atomically: true, encoding: .utf8) }
                    } catch { if let dir = FileManager.default.urls(for: .cachesDirectory, in: .userDomainMask).first { try? String(describing:error).write(to: dir.appendingPathComponent("miru-catalog-probe-error.txt"), atomically: true, encoding: .utf8) } }
                }
            }
        }
        if ProcessInfo.processInfo.arguments.contains("--miru-smoke") {
            DispatchQueue.main.asyncAfter(deadline: .now() + 6) { [weak self] in
                let script = """
                const config = await window.MIRU_NATIVE.configuration();
                const man = await (await fetch('/ios-remote.json')).json(), keys = Object.keys(man.files);
                const enc = p => '/' + p.split('/').map(encodeURIComponent).join('/');
                const pick = re => keys.find(k => re.test(k) && man.files[k][0] < 300000);
                const get = async (p, h) => { const r = await fetch(enc(p), {headers: h || {}}); return [r.status, (await r.arrayBuffer()).byteLength, man.files[p][0]]; };
                const img = pick(/[.](png|jpg|webp)$/), mp3 = pick(/[.]mp3$/), mp4 = keys.find(k => /[.]mp4$/.test(k)), uni = pick(/[^ -~].*[.](png|jpg)$/);
                const el = await new Promise(r => { const i = new Image(); i.onload = () => r(i.naturalWidth); i.onerror = () => r(-1); i.src = enc(uni); });
                const remote = {count: keys.length, img: await get(img), mp3: await get(mp3), range: await get(mp4, {Range: 'bytes=0-99'}), unicodeImgWidth: el, cachedAgain: await get(img), missing: (await fetch('/art/official/__nope__.png').catch(() => ({status: 'err'}))).status, game: (await fetch('/scripts/north-light-v1/games.html')).status};
                // Real <video> playback of uncached remote media: time to first frame and that playback advances.
                const play = p => new Promise(res => {
                    const v = document.createElement('video'), t0 = performance.now(); let first = 0;
                    v.muted = true; v.playsInline = true; v.preload = 'auto';
                    const done = r => { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); res(r); };
                    v.addEventListener('playing', () => { first = first || Math.round(performance.now() - t0); });
                    v.addEventListener('timeupdate', () => { if (v.currentTime > 1.5) done({path: p, mb: +(man.files[p][0] / 1e6).toFixed(1), firstFrameMs: first, ok: true}); });
                    v.addEventListener('error', () => done({path: p, ok: false, error: v.error && v.error.code}));
                    setTimeout(() => done({path: p, ok: false, firstFrameMs: first, timeout: true, t: v.currentTime}), 40000);
                    document.body.appendChild(v); v.src = enc(p); v.play().catch(() => {});
                });
                const vids = keys.filter(k => /[.]mp4$/.test(k) && k !== mp4).sort((a, b) => man.files[b][0] - man.files[a][0]);
                const video = [await play(vids[0]), await play(vids[Math.floor(vids.length / 2)])];
                return JSON.stringify({config, remote, video, app:!!window.__miruIOS, consent:!!window.MIRU_AI, body:document.body.innerText.includes('MIRU'), state:document.readyState});
                """
                Task { @MainActor in
                    do {
                        let result = try await self?.webView?.callAsyncJavaScript(script, arguments: [:], in: nil, contentWorld: .page)
                        let text = result as? String ?? "{}"
                        if let dir = FileManager.default.urls(for: .cachesDirectory, in: .userDomainMask).first { try? text.write(to: dir.appendingPathComponent("miru-smoke.json"), atomically: true, encoding: .utf8) }
                        NSLog("MIRU_SMOKE: %@", text)
                    }
                    catch { NSLog("MIRU_SMOKE_ERROR: %@", String(describing: error)) }
                }
            }
        }
        #endif
    }
}
struct MIRUMicrophoneState {
    enum Phase { case idle, starting, recording, completed }
    enum PermissionResult { case ready, denied, cancelled }
    private(set) var phase: Phase = .idle
    private var generation: UInt = 0
    var canStop: Bool { phase == .recording || phase == .completed }
    mutating func begin() -> UInt? {
        guard phase == .idle else { return nil }
        generation &+= 1
        phase = .starting
        return generation
    }
    mutating func permissionResult(_ token: UInt, granted: Bool, active: Bool) -> PermissionResult {
        guard phase == .starting, token == generation else { return .cancelled }
        guard granted else { reset(); return .denied }
        guard active else { reset(); return .cancelled }
        phase = .recording
        return .ready
    }
    mutating func complete() -> Bool {
        guard phase == .recording else { return false }
        phase = .completed
        return true
    }
    mutating func reset() { generation &+= 1; phase = .idle }
}

private func miruPurgeVoiceTemporaryFiles(in directory: URL) {
    for url in (try? FileManager.default.contentsOfDirectory(at: directory, includingPropertiesForKeys: nil)) ?? [] {
        if url.lastPathComponent.hasPrefix("miru-voice-"), url.pathExtension == "wav" { try? FileManager.default.removeItem(at: url) }
    }
}

// MARK: - Native microphone
@MainActor
private final class MIRUVoiceRecordingDelegate: NSObject, AVAudioRecorderDelegate {
    private weak var owner: MIRUNative?
    init(owner: MIRUNative) { self.owner = owner; super.init() }
    nonisolated func audioRecorderDidFinishRecording(_ recorder: AVAudioRecorder, successfully flag: Bool) {
        DispatchQueue.main.async { [weak self] in self?.owner?.finishVoiceCapture(recorder, successfully: flag, notify: true) }
    }
    nonisolated func audioRecorderEncodeErrorDidOccur(_ recorder: AVAudioRecorder, error: Error?) {
        DispatchQueue.main.async { [weak self] in self?.owner?.finishVoiceCapture(recorder, successfully: false, notify: true) }
    }
}

@objc(MIRUNative)
public final class MIRUNative: CAPPlugin, CAPBridgedPlugin, ASAuthorizationControllerDelegate, ASAuthorizationControllerPresentationContextProviding {
    public let identifier = "MIRUNative"
    public let jsName = "MIRUNative"
    public let pluginMethods: [CAPPluginMethod] = ["configuration", "getAPI", "products", "purchase", "pendingTransactions", "finish", "signInWithApple", "signInWithGoogle", "showRewardedAd", "privacyOptions", "requestMicrophonePermission", "startVoiceRecording", "stopVoiceRecording", "cancelVoiceRecording"].map { CAPPluginMethod(name: $0, returnType: CAPPluginReturnPromise) }
    private let catalogSession: URLSession = {
        let config = URLSessionConfiguration.ephemeral
        config.timeoutIntervalForRequest = 15
        config.timeoutIntervalForResource = 20
        config.httpMaximumConnectionsPerHost = 4
        config.httpShouldSetCookies = false
        config.urlCache = nil
        return URLSession(configuration: config)
    }()
    @objc func getAPI(_ call: CAPPluginCall) {
        guard let path = call.getString("path"),
              let url = URL(string: "https://miru.plus/api" + path),
              url.scheme == "https", url.host == "miru.plus",
              ["/api/works", "/api/health"].contains(url.path) else {
            call.reject("Unsupported catalog endpoint", "BAD_PATH")
            return
        }
        var request = URLRequest(url: url)
        request.httpMethod = "GET"
        request.setValue("ios", forHTTPHeaderField: "X-Miru-Client")
        if let authorization = call.getString("authorization"), !authorization.isEmpty {
            request.setValue(authorization, forHTTPHeaderField: "Authorization")
        }
        catalogSession.dataTask(with: request) { data, response, error in
            guard error == nil, let response = response as? HTTPURLResponse,
                  let data = data, let body = String(data: data, encoding: .utf8) else {
                call.reject("Catalog connection failed. Please retry.", "CATALOG_NETWORK", error)
                return
            }
            call.resolve(["status": response.statusCode, "body": body])
        }.resume()
    }
    var appleCall: CAPPluginCall?
    var appleController: ASAuthorizationController?
    var updatesTask: Task<Void, Never>?
    private var voiceState = MIRUMicrophoneState()
    private var voiceRecorder: AVAudioRecorder?
    private var voiceDelegate: MIRUVoiceRecordingDelegate?
    private var voiceFile: URL?
    private var voiceResult: [String: Any]?
    private var voiceStartCall: CAPPluginCall?
    private var voiceStartedAt: TimeInterval = 0
    private var voiceObservers: [NSObjectProtocol] = []
    private var previousAudioCategory: AVAudioSession.Category?
    private var previousAudioMode: AVAudioSession.Mode?
    private var previousAudioOptions: AVAudioSession.CategoryOptions = []
    #if MIRU_ADS
    var adCoordinator: MIRUAdCoordinator?
    #endif
    override public func load() {
        miruPurgeVoiceTemporaryFiles(in: FileManager.default.temporaryDirectory)
        let center = NotificationCenter.default
        voiceObservers.append(center.addObserver(forName: UIApplication.didEnterBackgroundNotification, object: nil, queue: .main) { [weak self] _ in self?.cancelVoiceCapture(reason: "background") })
        voiceObservers.append(center.addObserver(forName: AVAudioSession.interruptionNotification, object: nil, queue: .main) { [weak self] note in
            if (note.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt) == AVAudioSession.InterruptionType.began.rawValue { self?.cancelVoiceCapture(reason: "interruption") }
        })
        #if MIRU_ADS
        DispatchQueue.main.async { MIRUAdCoordinator.updateConsent() }
        #endif
        updatesTask = Task { [weak self] in
            for await result in Transaction.updates {
                guard case .verified = result else { continue }
                self?.notifyListeners("transactionUpdated", data: [:])
            }
        }
    }
    deinit {
        updatesTask?.cancel()
        voiceObservers.forEach { NotificationCenter.default.removeObserver($0) }
        voiceRecorder?.delegate = nil
        voiceRecorder?.stop()
        if let url = voiceFile { try? FileManager.default.removeItem(at: url) }
        restoreVoiceAudioSession()
    }
    private func microphoneOriginAllowed(_ call: CAPPluginCall) -> Bool {
        guard let url = bridge?.webView?.url, url.scheme == "capacitor", url.host == "localhost" else {
            call.reject("Microphone access is only available in the bundled MIRU app", "MIC_ORIGIN_DENIED"); return false
        }
        return true
    }
    private func microphonePermission(_ done: @escaping (Bool) -> Void) {
        if AVCaptureDevice.authorizationStatus(for: .audio) == .notDetermined {
            AVCaptureDevice.requestAccess(for: .audio) { granted in DispatchQueue.main.async { done(granted) } }
        } else { done(AVCaptureDevice.authorizationStatus(for: .audio) == .authorized) }
    }
    @objc func requestMicrophonePermission(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard self.microphoneOriginAllowed(call) else { return }
            self.microphonePermission { granted in
                let status: String
                switch AVCaptureDevice.authorizationStatus(for: .audio) {
                case .authorized: status = "granted"
                case .denied: status = "denied"
                case .restricted: status = "restricted"
                default: status = "notDetermined"
                }
                call.resolve(["granted": granted, "status": status])
            }
        }
    }
    @objc func startVoiceRecording(_ call: CAPPluginCall) {
        DispatchQueue.main.async { [self] in
            guard self.microphoneOriginAllowed(call) else { return }
            guard let token = self.voiceState.begin() else { call.reject("A voice recording is already active", "RECORDING_IN_PROGRESS"); return }
            self.voiceStartCall = call
            self.microphonePermission { [weak self] granted in
                guard let self = self else { call.reject("Recording was cancelled", "RECORDING_CANCELLED"); return }
                let result = self.voiceState.permissionResult(token, granted: granted, active: UIApplication.shared.applicationState != .background)
                switch result {
                case .denied:
                    self.voiceStartCall = nil
                    call.reject("Allow MIRU microphone access in Settings", "MIC_PERMISSION_DENIED"); return
                case .cancelled:
                    // A newer start may be waiting on the same OS permission prompt.
                    if self.voiceStartCall === call { self.voiceStartCall = nil; call.reject("Recording was cancelled", "RECORDING_CANCELLED") }
                    return
                case .ready: break
                }
                self.voiceStartCall = nil
                do {
                    let session = AVAudioSession.sharedInstance()
                    self.previousAudioCategory = session.category
                    self.previousAudioMode = session.mode
                    self.previousAudioOptions = session.categoryOptions
                    try session.setCategory(.playAndRecord, mode: .default, options: [.defaultToSpeaker])
                    try session.setActive(true)
                    guard session.isInputAvailable else { throw NSError(domain: "MIRUMicrophone", code: 1) }
                    let url = FileManager.default.temporaryDirectory.appendingPathComponent("miru-voice-\(UUID().uuidString).wav")
                    self.voiceFile = url
                    let recorder = try AVAudioRecorder(url: url, settings: [AVFormatIDKey: kAudioFormatLinearPCM, AVSampleRateKey: 16000.0, AVNumberOfChannelsKey: 1, AVLinearPCMBitDepthKey: 16, AVLinearPCMIsFloatKey: false, AVLinearPCMIsBigEndianKey: false])
                    self.voiceRecorder = recorder
                    let delegate = MIRUVoiceRecordingDelegate(owner: self)
                    self.voiceDelegate = delegate
                    recorder.delegate = delegate
                    self.voiceStartedAt = ProcessInfo.processInfo.systemUptime
                    guard recorder.prepareToRecord(), recorder.record(forDuration: 15) else { throw NSError(domain: "MIRUMicrophone", code: 2) }
                    call.resolve(["recording": true])
                } catch {
                    self.cancelVoiceCapture(reason: "start-failed", notify: false)
                    call.reject("Could not start the MIRU microphone", "MIC_UNAVAILABLE", error)
                }
            }
        }
    }
    @objc func stopVoiceRecording(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard self.microphoneOriginAllowed(call) else { return }
            guard self.voiceState.canStop else { call.reject("No voice recording is active", "RECORDING_NOT_ACTIVE"); return }
            if let recorder = self.voiceRecorder { self.finishVoiceCapture(recorder, successfully: true, notify: false) }
            guard let result = self.voiceResult else { call.reject("The voice recording could not be read", "MIC_UNAVAILABLE"); return }
            self.voiceResult = nil
            self.voiceState.reset()
            call.resolve(result)
        }
    }
    @objc func cancelVoiceRecording(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard self.microphoneOriginAllowed(call) else { return }
            self.cancelVoiceCapture(reason: "cancelled", notify: false)
            call.resolve(["cancelled": true])
        }
    }
    private func restoreVoiceAudioSession() {
        guard let category = previousAudioCategory, let mode = previousAudioMode else { return }
        let session = AVAudioSession.sharedInstance()
        try? session.setActive(false, options: [.notifyOthersOnDeactivation])
        try? session.setCategory(category, mode: mode, options: previousAudioOptions)
        previousAudioCategory = nil
        previousAudioMode = nil
    }
    private func removeVoiceFile() {
        if let url = voiceFile { try? FileManager.default.removeItem(at: url) }
        voiceFile = nil
    }
    private func cancelVoiceCapture(reason: String, notify: Bool = true) {
        let wasActive = voiceState.phase != .idle
        voiceState.reset()
        voiceStartCall?.reject("Recording was cancelled", "RECORDING_CANCELLED")
        voiceStartCall = nil
        voiceRecorder?.delegate = nil
        voiceRecorder?.stop()
        voiceRecorder = nil
        voiceDelegate = nil
        voiceResult = nil
        removeVoiceFile()
        restoreVoiceAudioSession()
        if wasActive && notify { notifyListeners("voiceRecordingState", data: ["state": "cancelled", "reason": reason]) }
    }
    fileprivate func finishVoiceCapture(_ recorder: AVAudioRecorder, successfully: Bool, notify: Bool) {
        guard recorder === voiceRecorder else { return }
        let duration = min(15, max(recorder.currentTime, ProcessInfo.processInfo.systemUptime - voiceStartedAt))
        recorder.delegate = nil
        recorder.stop()
        voiceRecorder = nil
        voiceDelegate = nil
        defer { removeVoiceFile(); restoreVoiceAudioSession() }
        guard successfully, duration > 0, let url = voiceFile, let data = try? Data(contentsOf: url), data.count > 44, data.count <= 520000, voiceState.complete() else {
            voiceState.reset()
            voiceResult = nil
            if notify { notifyListeners("voiceRecordingState", data: ["state": "error", "code": "MIC_UNAVAILABLE"]) }
            return
        }
        voiceResult = ["base64": data.base64EncodedString(), "mime": "audio/wav", "duration": duration]
        if notify { notifyListeners("voiceRecordingState", data: ["state": "stopped"]) }
    }
    @objc func configuration(_ call: CAPPluginCall) {
        let id = Bundle.main.object(forInfoDictionaryKey: "GIDClientID") as? String ?? ""
        #if MIRU_ADS
        let adsEnabled = true
        let privacyRequired = ConsentInformation.shared.privacyOptionsRequirementStatus == .required
        #else
        let adsEnabled = false
        let privacyRequired = false
        #endif
        call.resolve(["platform": "ios", "googleConfigured": !id.isEmpty && !id.contains("$("), "adsEnabled": adsEnabled, "privacyOptionsRequired": privacyRequired])
    }
    @objc func products(_ call: CAPPluginCall) {
        guard let ids = call.getArray("ids", String.self), !ids.isEmpty else { call.reject("Missing product IDs"); return }
        Task { do {
            let values = try await Product.products(for: ids)
            call.resolve(["products": values.map { ["productId": $0.id, "displayPrice": $0.displayPrice] }])
        } catch { call.reject("Could not load products", nil, error) } }
    }
    @objc func purchase(_ call: CAPPluginCall) {
        guard let id = call.getString("productId"), !id.isEmpty, let s = call.getString("appAccountToken"), let uuid = UUID(uuidString: s) else { call.reject("Missing product or account token"); return }
        Task { do {
            guard let product = try await Product.products(for: [id]).first else { call.reject("Product unavailable"); return }
            switch try await product.purchase(options: [.appAccountToken(uuid)]) {
            case .success(let result):
                guard case .verified(let tx) = result else { call.reject("Unverified transaction"); return }
                call.resolve(["status": "purchased", "transactionId": String(tx.id), "jws": result.jwsRepresentation])
            case .pending: call.resolve(["status": "pending"])
            case .userCancelled: call.resolve(["status": "cancelled"])
            @unknown default: call.reject("Unknown purchase result")
            }
        } catch { call.reject("Purchase failed", nil, error) } }
    }
    @objc func pendingTransactions(_ call: CAPPluginCall) {
        Task {
            var values: [[String: String]] = []
            for await result in Transaction.unfinished {
                if case .verified(let tx) = result { values.append(["transactionId": String(tx.id), "productId": tx.productID, "jws": result.jwsRepresentation]) }
            }
            call.resolve(["transactions": values])
        }
    }
    @objc func finish(_ call: CAPPluginCall) {
        guard let id = call.getString("transactionId"), !id.isEmpty else { call.reject("Missing transaction ID"); return }
        Task {
            for await result in Transaction.unfinished {
                if case .verified(let tx) = result, String(tx.id) == id { await tx.finish(); call.resolve(); return }
            }
            call.resolve()
        }
    }
    @objc func signInWithApple(_ call: CAPPluginCall) {
        guard let nonce = call.getString("nonce"), !nonce.isEmpty else { call.reject("Missing nonce"); return }
        DispatchQueue.main.async {
            guard self.appleCall == nil else { call.reject("Apple sign-in already in progress"); return }
            self.appleCall = call
            let request = ASAuthorizationAppleIDProvider().createRequest()
            request.requestedScopes = [.fullName, .email]
            request.nonce = nonce
            let controller = ASAuthorizationController(authorizationRequests: [request])
            controller.delegate = self
            controller.presentationContextProvider = self
            self.appleController = controller
            controller.performRequests()
        }
    }
    public func presentationAnchor(for controller: ASAuthorizationController) -> ASPresentationAnchor {
        bridge?.viewController?.view.window ?? ASPresentationAnchor()
    }
    public func authorizationController(controller: ASAuthorizationController, didCompleteWithAuthorization authorization: ASAuthorization) {
        defer { appleCall = nil; appleController = nil }
        guard let call = appleCall else { return }
        guard let credential = authorization.credential as? ASAuthorizationAppleIDCredential,
              let token = credential.identityToken.flatMap({ String(data: $0, encoding: .utf8) }),
              let code = credential.authorizationCode.flatMap({ String(data: $0, encoding: .utf8) }) else { call.reject("Missing Apple credentials"); return }
        let name = credential.fullName.map { PersonNameComponentsFormatter.localizedString(from: $0, style: .default) } ?? ""
        call.resolve(["idToken": token, "authorizationCode": code, "name": name])
    }
    public func authorizationController(controller: ASAuthorizationController, didCompleteWithError error: Error) {
        appleCall?.reject("Apple sign-in failed", nil, error)
        appleCall = nil
        appleController = nil
    }
}

// MARK: - On-demand story media
// The bundle ships the app shell, data and covers. Chapter art, voice and video are listed in
// public/ios-remote.json (path -> [size, sha256]) and live on https://miru.plus/ios-assets/<version>/.
// Only listed media paths are fetched; no script or HTML is ever loaded remotely. Downloads are
// verified (size + SHA-256) and kept in Caches so they work offline afterwards.
final class MIRURemoteAssets {
    static let shared = MIRURemoteAssets()
    let version: String
    let base: URL?
    let files: [String: (size: Int, sha: String)]
    let cacheDir: URL
    let session: URLSession
    private var waiting: [String: [(Result<URL, Error>) -> Void]] = [:] // main thread only

    private init() {
        var version = "none", base: URL?, files: [String: (Int, String)] = [:]
        if let url = Bundle.main.url(forResource: "ios-remote", withExtension: "json", subdirectory: "public"),
           let data = try? Data(contentsOf: url),
           let json = try? JSONSerialization.jsonObject(with: data) as? [String: Any] {
            version = json["version"] as? String ?? version
            if let s = json["base"] as? String, let u = URL(string: s), u.scheme == "https" { base = u }
            for (k, v) in json["files"] as? [String: [Any]] ?? [:] {
                if v.count == 2, let size = v[0] as? Int, let sha = v[1] as? String { files[k] = (size, sha) }
            }
        }
        self.version = version
        self.base = base
        self.files = files
        let caches = FileManager.default.urls(for: .cachesDirectory, in: .userDomainMask)[0]
        cacheDir = caches.appendingPathComponent("miru-remote", isDirectory: true).appendingPathComponent(version, isDirectory: true)
        let config = URLSessionConfiguration.default
        config.timeoutIntervalForRequest = 30
        config.timeoutIntervalForResource = 300
        config.httpMaximumConnectionsPerHost = 6
        config.urlCache = nil
        session = URLSession(configuration: config)
    }

    /// Removes caches that belong to earlier builds.
    static func purgeOldVersions() {
        DispatchQueue.global(qos: .utility).async {
            let me = MIRURemoteAssets.shared
            let root = me.cacheDir.deletingLastPathComponent()
            for item in (try? FileManager.default.contentsOfDirectory(at: root, includingPropertiesForKeys: nil)) ?? [] where item.lastPathComponent != me.version {
                try? FileManager.default.removeItem(at: item)
            }
        }
    }

    func remoteURL(_ path: String) -> URL? { base.map { $0.appendingPathComponent(path) } }
    func localURL(_ path: String) -> URL { cacheDir.appendingPathComponent(path) }

    func cached(_ path: String) -> URL? {
        guard let entry = files[path] else { return nil }
        let url = localURL(path)
        let size = (try? url.resourceValues(forKeys: [.fileSizeKey]))?.fileSize
        return size == entry.size ? url : nil
    }

    /// Downloads the whole file once (concurrent requests share one download). Completion runs on main.
    func fetch(_ path: String, _ done: @escaping (Result<URL, Error>) -> Void) {
        dispatchPrecondition(condition: .onQueue(.main))
        if let url = cached(path) { done(.success(url)); return }
        guard let entry = files[path], let remote = remoteURL(path) else { done(.failure(URLError(.fileDoesNotExist))); return }
        if waiting[path] != nil { waiting[path]!.append(done); return }
        waiting[path] = [done]
        let target = localURL(path)
        session.downloadTask(with: remote) { [weak self] tmp, response, error in
            var result: Result<URL, Error>
            do {
                guard let tmp = tmp, error == nil, (response as? HTTPURLResponse)?.statusCode == 200 else { throw error ?? URLError(.badServerResponse) }
                let data = try Data(contentsOf: tmp, options: .mappedIfSafe)
                let digest = SHA256.hash(data: data).map { String(format: "%02x", $0) }.joined()
                guard data.count == entry.size, digest == entry.sha else { throw URLError(.cannotDecodeContentData) }
                try FileManager.default.createDirectory(at: target.deletingLastPathComponent(), withIntermediateDirectories: true)
                try? FileManager.default.removeItem(at: target)
                try FileManager.default.moveItem(at: tmp, to: target)
                result = .success(target)
            } catch { result = .failure(error) }
            DispatchQueue.main.async {
                let list = self?.waiting.removeValue(forKey: path) ?? []
                list.forEach { $0(result) }
            }
        }.resume()
    }
}

final class MIRUAssetHandler: WebViewAssetHandler {
    // Tasks WebKit has not cancelled yet. Never respond to a stopped task (WebKit raises an exception).
    private static var live = Set<ObjectIdentifier>()

    override func webView(_ webView: WKWebView, start urlSchemeTask: WKURLSchemeTask) {
        let assets = MIRURemoteAssets.shared
        guard let url = urlSchemeTask.request.url, url.path.count > 1 else { super.webView(webView, start: urlSchemeTask); return }
        let path = String(url.path.dropFirst())
        let bundled = Bundle.main.resourceURL?.appendingPathComponent("public").appendingPathComponent(path)
        guard let entry = assets.files[path], !(bundled.map { FileManager.default.fileExists(atPath: $0.path) } ?? false) else {
            super.webView(webView, start: urlSchemeTask); return
        }
        let id = ObjectIdentifier(urlSchemeTask)
        Self.live.insert(id)
        if let file = assets.cached(path) { serve(file, urlSchemeTask, url); return }
        let range = urlSchemeTask.request.value(forHTTPHeaderField: "Range")
        if range != nil, isMediaExtension(pathExtension: url.pathExtension), let remote = assets.remoteURL(path) {
            // Stream: forward the byte range now and cache the full file in the background.
            assets.fetch(path) { _ in }
            var request = URLRequest(url: remote)
            request.setValue(Self.chunked(range, total: entry.size), forHTTPHeaderField: "Range")
            assets.session.dataTask(with: request) { data, response, error in
                DispatchQueue.main.async {
                    guard Self.live.contains(id) else { return }
                    guard let data = data, error == nil, let http = response as? HTTPURLResponse, http.statusCode == 206 || http.statusCode == 200 else {
                        self.fail(urlSchemeTask, error ?? URLError(.badServerResponse)); return
                    }
                    var headers = ["Content-Type": self.mimeTypeForExtension(pathExtension: url.pathExtension), "Accept-Ranges": "bytes", "Content-Length": String(data.count)]
                    if http.statusCode == 206 {
                        guard let cr = http.value(forHTTPHeaderField: "Content-Range"), cr.hasSuffix("/\(entry.size)") else { self.fail(urlSchemeTask, URLError(.cannotDecodeContentData)); return }
                        headers["Content-Range"] = cr
                    } else if data.count != entry.size { self.fail(urlSchemeTask, URLError(.cannotDecodeContentData)); return }
                    self.respond(urlSchemeTask, url, http.statusCode, headers, data)
                }
            }.resume()
            return
        }
        assets.fetch(path) { result in
            guard Self.live.contains(id) else { return }
            switch result {
            case .success(let file): self.serve(file, urlSchemeTask, url)
            case .failure(let error): self.fail(urlSchemeTask, error)
            }
        }
    }

    /// Media players ask for "bytes=0-" (the whole file). Forwarding that would hold the first frame until the
    /// entire video arrived, so cap each forwarded request; the player asks again for the rest (normal 206 flow).
    /// The opening request is kept small so the player quickly learns the file layout (some MP4s keep the
    /// moov index at the end and need a second request for it before the first frame).
    static let firstChunk = 512 * 1024
    static let streamChunk = 2 * 1024 * 1024
    static func chunked(_ range: String?, total: Int) -> String? {
        guard let range = range, let (from, to) = parseRange(range, total: total) else { return range }
        return "bytes=\(from)-\(min(to, from + (from == 0 ? firstChunk : streamChunk) - 1))"
    }

    /// Parses a single "bytes=a-b", "bytes=a-" or "bytes=-n" range into inclusive offsets within the file.
    static func parseRange(_ header: String, total: Int) -> (Int, Int)? {
        guard total > 0, header.hasPrefix("bytes="), !header.contains(",") else { return nil }
        let spec = header.dropFirst(6).split(separator: "-", omittingEmptySubsequences: false).map { $0.trimmingCharacters(in: .whitespaces) }
        guard spec.count == 2 else { return nil }
        if spec[0].isEmpty {
            guard let n = Int(spec[1]), n > 0 else { return nil }
            return (max(0, total - n), total - 1)
        }
        guard let from = Int(spec[0]), from < total else { return nil }
        if spec[1].isEmpty { return (from, total - 1) }
        guard let to = Int(spec[1]), to >= from else { return nil }
        return (from, min(to, total - 1))
    }

    override func webView(_ webView: WKWebView, stop urlSchemeTask: WKURLSchemeTask) {
        Self.live.remove(ObjectIdentifier(urlSchemeTask))
        super.webView(webView, stop: urlSchemeTask)
    }

    private func serve(_ file: URL, _ task: WKURLSchemeTask, _ url: URL) {
        do {
            let mime = mimeTypeForExtension(pathExtension: url.pathExtension)
            let total = try file.resourceValues(forKeys: [.fileSizeKey]).fileSize ?? 0
            if let range = task.request.value(forHTTPHeaderField: "Range"), let (from, to) = Self.parseRange(range, total: total) {
                let handle = try FileHandle(forReadingFrom: file)
                defer { try? handle.close() }
                try handle.seek(toOffset: UInt64(from))
                let data = handle.readData(ofLength: max(0, to - from + 1))
                respond(task, url, 206, ["Content-Type": mime, "Accept-Ranges": "bytes", "Content-Length": String(data.count), "Content-Range": "bytes \(from)-\(to)/\(total)"], data)
            } else {
                let data = try Data(contentsOf: file, options: .mappedIfSafe)
                respond(task, url, 200, ["Content-Type": mime, "Accept-Ranges": "bytes", "Content-Length": String(data.count), "Cache-Control": "no-cache"], data)
            }
        } catch { fail(task, error) }
    }

    private func respond(_ task: WKURLSchemeTask, _ url: URL, _ status: Int, _ headers: [String: String], _ data: Data) {
        let id = ObjectIdentifier(task)
        guard Self.live.remove(id) != nil, let response = HTTPURLResponse(url: url, statusCode: status, httpVersion: "HTTP/1.1", headerFields: headers) else { return }
        task.didReceive(response)
        task.didReceive(data)
        task.didFinish()
    }

    private func fail(_ task: WKURLSchemeTask, _ error: Error) {
        guard Self.live.remove(ObjectIdentifier(task)) != nil else { return }
        NSLog("MIRU_REMOTE_FAIL %@ %@", task.request.url?.path ?? "", String(describing: error))
        task.didFailWithError(error)
    }
}
