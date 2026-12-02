/* In-game voice and video bubble. Peer to peer WebRTC, signaling over the same free relay the game uses. */
(function () {
  var NTFY = "https://ntfy.sh/";
  var me = Math.random().toString(36).slice(2, 10);
  var code = null, active = false, stream = null, camOn = false, micOn = true;
  var peers = {}, ctl = null, seenHello = {}, ui = {};
  var ICE = [
    { urls: ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302"] },
    { urls: ["turn:openrelay.metered.ca:80", "turn:openrelay.metered.ca:443", "turns:openrelay.metered.ca:443?transport=tcp"], username: "openrelayproject", credential: "openrelayproject" }
  ];
  var topic = function () { return "rmkv9" + code; };

  /* learn the room code from the game's own relay stream, and notice when the player leaves */
  var realFetch = window.fetch.bind(window);
  var fetchSeq = 0;
  window.fetch = function (input, init) {
    try {
      var u = typeof input === "string" ? input : input && input.url;
      var m = /ntfy\.sh\/rmkq9([a-z0-9]{6})\/json/i.exec(u || "");
      if (m) {
        var c = m[1].toLowerCase(), id = ++fetchSeq;
        setCode(c);
        var sig = init && init.signal;
        if (sig) sig.addEventListener("abort", function () {
          setTimeout(function () { if (id === fetchSeq && code === c) setCode(null); }, 1500);
        });
      }
    } catch (e) {}
    return realFetch(input, init);
  };

  function setCode(c) {
    if (c === code) return;
    if (active) hangup(true);
    code = c; render();
  }

  /* ---------- UI ---------- */
  var css = document.createElement("style");
  css.textContent =
    "#vb{position:fixed;z-index:99999;left:6px;top:52%;display:none;direction:rtl;font-family:inherit;touch-action:none;user-select:none;-webkit-user-select:none}" +
    "#vb .row{display:flex;gap:6px;align-items:center;background:rgba(10,24,64,.82);border:1px solid rgba(255,200,90,.55);border-radius:30px;padding:5px;box-shadow:0 4px 14px rgba(0,0,0,.4)}" +
    "#vb button{border:0;border-radius:50%;width:44px;height:44px;font-size:20px;line-height:1;cursor:pointer;background:#f5b335;color:#3a2200;display:flex;align-items:center;justify-content:center}" +
    "#vb button.off{background:#55607f;color:#dfe5f5}#vb button.live{background:#2fbf71;color:#04210f}#vb button.end{background:#d64545;color:#fff}" +
    "#vb .st{color:#ffe7a8;font-size:12px;padding:0 6px;max-width:150px;line-height:1.2}" +
    "#vb .grip{width:14px;height:34px;border-radius:7px;background:repeating-linear-gradient(#ffcf6a 0 3px,transparent 3px 6px);opacity:.7;cursor:grab}" +
    "#vv{position:fixed;z-index:99998;left:6px;top:calc(52% - 136px);display:none;gap:6px;direction:ltr}" +
    "#vv video{width:96px;height:128px;object-fit:cover;border-radius:14px;border:2px solid rgba(255,200,90,.7);background:#0a1840;box-shadow:0 4px 14px rgba(0,0,0,.4)}" +
    "#vt{position:fixed;z-index:100000;left:50%;top:14px;transform:translateX(-50%);background:rgba(20,20,30,.94);color:#fff;border-radius:14px;padding:10px 14px;font-size:14px;max-width:88vw;display:none;direction:rtl;text-align:center}";
  document.head.appendChild(css);

  function el(t, p, a) { var e = document.createElement(t); if (a) for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function build() {
    if (ui.root) return;
    ui.root = el("div", document.body, { id: "vb" });
    var row = el("div", ui.root); row.className = "row";
    ui.grip = el("div", row); ui.grip.className = "grip";
    ui.mic = el("button", row, { "aria-label": "קול" }); ui.mic.textContent = "🎙️";
    ui.cam = el("button", row, { "aria-label": "מצלמה" }); ui.cam.textContent = "📹";
    ui.end = el("button", row, { "aria-label": "ניתוק" }); ui.end.textContent = "✕"; ui.end.className = "end"; ui.end.style.display = "none";
    ui.st = el("div", row); ui.st.className = "st";
    ui.vids = el("div", document.body, { id: "vv" });
    ui.toast = el("div", document.body, { id: "vt" });
    ui.mic.onclick = function () { active ? toggleMic() : start(false); };
    ui.cam.onclick = function () { active ? toggleCam() : start(true); };
    ui.end.onclick = function () { hangup(false); };
    drag(ui.root, ui.grip);
    try { var p = JSON.parse(localStorage.getItem("vbpos") || "null"); if (p) { ui.root.style.left = p.x + "px"; ui.root.style.top = p.y + "px"; ui.root.style.bottom = "auto"; } } catch (e) {}
  }
  function drag(box, handle) {
    var sx, sy, ox, oy, on = false;
    handle.addEventListener("pointerdown", function (e) { on = true; var r = box.getBoundingClientRect(); sx = e.clientX; sy = e.clientY; ox = r.left; oy = r.top; handle.setPointerCapture(e.pointerId); });
    handle.addEventListener("pointermove", function (e) {
      if (!on) return;
      var x = Math.max(0, Math.min(innerWidth - 60, ox + e.clientX - sx)), y = Math.max(0, Math.min(innerHeight - 60, oy + e.clientY - sy));
      box.style.left = x + "px"; box.style.top = y + "px"; box.style.bottom = "auto";
      ui.vids.style.left = x + "px"; ui.vids.style.top = Math.max(0, y - 136) + "px"; ui.vids.style.bottom = "auto";
    });
    handle.addEventListener("pointerup", function () { on = false; try { var r = box.getBoundingClientRect(); localStorage.setItem("vbpos", JSON.stringify({ x: r.left, y: r.top })); } catch (e) {} });
  }
  function render() {
    if (!document.body) return document.addEventListener("DOMContentLoaded", render);
    build();
    ui.root.style.display = code ? "block" : "none";
    if (!code && ui.vids) ui.vids.style.display = "none";
    ui.mic.className = active ? (micOn ? "live" : "off") : "";
    ui.cam.className = active ? (camOn ? "live" : "off") : "";
    ui.end.style.display = active ? "flex" : "none";
  }
  var tt;
  function toast(msg, ms) { build(); ui.toast.textContent = msg; ui.toast.style.display = "block"; clearTimeout(tt); tt = setTimeout(function () { ui.toast.style.display = "none"; }, ms || 6000); }
  function status(s) { build(); ui.st.textContent = s || ""; }

  /* ---------- relay ---------- */
  function send(o) {
    o.from = me; o.ts = Date.now();
    return realFetch(NTFY + topic(), { method: "POST", body: JSON.stringify(o) }).catch(function () {});
  }
  function listen() {
    var myCode = code, stop = false;
    ctl = new AbortController();
    (async function () {
      var last = "30s";
      while (!stop && active && code === myCode) {
        try {
          var r = await realFetch(NTFY + topic() + "/json?since=" + last, { signal: ctl.signal });
          var rd = r.body.getReader(), dec = new TextDecoder(), buf = "";
          for (;;) {
            var x = await rd.read(); if (x.done) break;
            buf += dec.decode(x.value, { stream: true });
            var i;
            while ((i = buf.indexOf("\n")) >= 0) {
              var line = buf.slice(0, i); buf = buf.slice(i + 1);
              if (!line.trim()) continue;
              try { var m = JSON.parse(line); if (m.event === "message") { last = m.id; onMsg(JSON.parse(m.message)); } } catch (e) {}
            }
          }
        } catch (e) { if (!active) return; }
        await new Promise(function (r) { setTimeout(r, 1200); });
      }
    })();
  }

  /* SDP is bigger than the relay's 4 KB message limit once video is in it, so compress it */
  async function pack(d) {
    var str = JSON.stringify(d);
    if (!window.CompressionStream) return { d: d };
    var cs = new CompressionStream("gzip"), w = cs.writable.getWriter();
    w.write(new TextEncoder().encode(str)); w.close();
    var buf = await new Response(cs.readable).arrayBuffer(), bin = "";
    new Uint8Array(buf).forEach(function (b) { bin += String.fromCharCode(b); });
    return { z: 1, d: btoa(bin) };
  }
  async function unpack(m) {
    if (!m.z) return m.d;
    var bin = atob(m.d), u = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    var ds = new DecompressionStream("gzip"), w = ds.writable.getWriter();
    w.write(u); w.close();
    return JSON.parse(await new Response(ds.readable).text());
  }

  /* ---------- WebRTC ---------- */
  function peer(id) {
    if (peers[id]) return peers[id];
    var pc = new RTCPeerConnection({ iceServers: ICE });
    var p = peers[id] = { id: id, pc: pc, pend: [], ready: false };
    if (stream) stream.getTracks().forEach(function (t) { pc.addTrack(t, stream); });
    pc.onicecandidate = function (e) { if (e.candidate) send({ t: "ice", to: id, d: e.candidate }); };
    pc.ontrack = function (e) {
      var s = e.streams[0]; if (!s) return;
      if (!p.audio) { p.audio = new Audio(); p.audio.autoplay = true; p.audio.playsInline = true; }
      p.audio.srcObject = s; var pr = p.audio.play(); if (pr && pr.catch) pr.catch(function () { toast("לחצי על המסך כדי לשמוע"); });
      showVideo(p, s);
      status("מחוברת");
    };
    pc.onconnectionstatechange = function () {
      if (pc.connectionState === "connected") status("מחוברת");
      if (pc.connectionState === "failed") { status("החיבור נכשל"); toast("החיבור נכשל. אפשר לנסות שוב או להשתמש בשיחת וואטסאפ."); }
      if (pc.connectionState === "disconnected") status("מתחברת מחדש...");
    };
    return p;
  }
  function showVideo(p, s) {
    var has = s.getVideoTracks().length > 0;
    if (!p.vid) { p.vid = el("video", ui.vids); p.vid.autoplay = true; p.vid.playsInline = true; p.vid.muted = true; }
    p.vid.srcObject = s;
    p.vid.style.display = has ? "block" : "none";
    ui.vids.style.display = "flex";
    s.onaddtrack = s.onremovetrack = function () { showVideo(p, s); };
  }
  async function offerTo(id) {
    var p = peer(id); var pc = p.pc;
    if (!pc.getTransceivers().some(function (t) { return t.receiver.track && t.receiver.track.kind === "video"; })) pc.addTransceiver("video", { direction: "recvonly" });
    var o = await pc.createOffer(); await pc.setLocalDescription(o);
    send(Object.assign({ t: "offer", to: id }, await pack(pc.localDescription)));
    p.offerAt = Date.now();
  }
  async function onMsg(m) {
    if (!active || !m || m.from === me || (m.to && m.to !== me)) return;
    if (m.ts && Date.now() - m.ts > 45000) return;
    try {
      if (m.t === "hello") {
        var p = peer(m.from);
        if (me < m.from) { if (!p.offered || (p.pc.connectionState !== "connected" && Date.now() - (p.offerAt || 0) > 10000 && p.pc.signalingState === "have-local-offer")) { p.offered = true; await offerTo(m.from); } }
        else if (!seenHello[m.from]) { seenHello[m.from] = 1; send({ t: "hello", to: m.from }); }
      } else if (m.t === "offer") {
        var p2 = peer(m.from);
        await p2.pc.setRemoteDescription(await unpack(m)); p2.ready = true;
        p2.pend.splice(0).forEach(function (c) { p2.pc.addIceCandidate(c).catch(function () {}); });
        var a = await p2.pc.createAnswer(); await p2.pc.setLocalDescription(a);
        send(Object.assign({ t: "answer", to: m.from }, await pack(p2.pc.localDescription)));
      } else if (m.t === "answer") {
        var p3 = peers[m.from]; if (!p3 || p3.pc.signalingState !== "have-local-offer") return;
        await p3.pc.setRemoteDescription(await unpack(m)); p3.ready = true;
        p3.pend.splice(0).forEach(function (c) { p3.pc.addIceCandidate(c).catch(function () {}); });
      } else if (m.t === "ice") {
        var p4 = peer(m.from);
        if (p4.ready) p4.pc.addIceCandidate(m.d).catch(function () {}); else p4.pend.push(m.d);
      } else if (m.t === "bye") {
        drop(m.from);
      }
    } catch (e) {}
  }
  function drop(id) {
    var p = peers[id]; if (!p) return;
    try { p.pc.close(); } catch (e) {}
    if (p.audio) { p.audio.srcObject = null; }
    if (p.vid) p.vid.remove();
    delete peers[id]; delete seenHello[id];
    if (!Object.keys(peers).length) { ui.vids.style.display = "none"; if (active) status("מחכה לחברה..."); }
  }

  async function start(withVideo) {
    if (!code) return;
    if (!window.isSecureContext || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      return toast("הדפדפן הזה לא תומך בשיחה. פתחי את המשחק ב-Safari או ב-Chrome.");
    }
    status("אפשרי מיקרופון כשהדפדפן שואל");
    try {
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true }, video: withVideo ? { facingMode: "user", width: 320, height: 240 } : false }); camOn = withVideo; }
      catch (e) {
        if (withVideo) { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); camOn = false; toast("המצלמה לא עובדת. הקול כן."); }
        else throw e;
      }
    } catch (e) {
      status("");
      var n = e && e.name;
      if (n === "NotAllowedError" || n === "SecurityError") toast("המיקרופון חסום. באייפון: הגדרות, Safari, מיקרופון, אפשרי. אחר כך נסי שוב.", 9000);
      else if (n === "NotFoundError") toast("לא נמצא מיקרופון במכשיר.");
      else if (n === "NotReadableError") toast("המיקרופון תפוס באפליקציה אחרת.");
      else toast("לא הצלחנו להפעיל את הקול.");
      return;
    }
    active = true; micOn = true; seenHello = {};
    status("מחכה לחברה..."); render(); listen();
    setTimeout(function () { send({ t: "hello" }); }, 600);
    helloTimer = setInterval(function () { if (active && !Object.keys(peers).some(function (k) { return peers[k].pc.connectionState === "connected"; })) send({ t: "hello" }); }, 5000);
  }
  var helloTimer;
  function toggleMic() {
    micOn = !micOn; stream.getAudioTracks().forEach(function (t) { t.enabled = micOn; }); render();
    status(micOn ? "" : "מושתקת");
  }
  async function toggleCam() {
    if (camOn) { stream.getVideoTracks().forEach(function (t) { t.stop(); stream.removeTrack(t); }); camOn = false; Object.keys(peers).forEach(function (id) { var s = peers[id].pc.getSenders().find(function (x) { return x.track && x.track.kind === "video"; }); if (s) { try { peers[id].pc.removeTrack(s); } catch (e) {} renegotiate(id); } }); return render(); }
    try {
      var v = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: 320, height: 240 } });
      var t = v.getVideoTracks()[0]; stream.addTrack(t); camOn = true;
      Object.keys(peers).forEach(function (id) { peers[id].pc.addTrack(t, stream); renegotiate(id); });
    } catch (e) { toast("המצלמה חסומה או לא זמינה. הקול ממשיך."); }
    render();
  }
  async function renegotiate(id) {
    try { var pc = peers[id].pc; var o = await pc.createOffer(); await pc.setLocalDescription(o); send(Object.assign({ t: "offer", to: id }, await pack(pc.localDescription))); } catch (e) {}
  }
  function hangup(silent) {
    if (active && !silent) send({ t: "bye" });
    active = false; clearInterval(helloTimer);
    try { ctl && ctl.abort(); } catch (e) {}
    Object.keys(peers).forEach(drop);
    if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; }
    camOn = false; micOn = true; status(""); render();
  }
  window.addEventListener("pagehide", function () { if (active) { try { navigator.sendBeacon(NTFY + topic(), JSON.stringify({ t: "bye", from: me, ts: Date.now() })); } catch (e) {} } });
})();
