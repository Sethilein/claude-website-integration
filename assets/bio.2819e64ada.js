
/* ===== bio.js ===== */
/* Seth Schwarz · Dr. Martin Zschornak: biofeedback devices (pulse, breath, stillness).
   Self-contained: adds its own section after each frequency lab (#dLab by day, #nLab by night).
   Nothing is stored or sent. Camera, motion sensor and Bluetooth are optional and start only on a click. */
(function () {
  "use strict";
  if (window.SSBio) return;
  var root = document.documentElement, AC = window.AudioContext || window.webkitAudioContext;
  var calm = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var TAU = Math.PI * 2, KICK = 60000 / 124, each = Array.prototype.forEach;

  function now() { return performance.now(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function mean(a) { var s = 0; for (var i = 0; i < a.length; i++) s += a[i]; return a.length ? s / a.length : 0; }
  function median(a) { var s = a.slice().sort(function (x, y) { return x - y; }), n = s.length; return !n ? 0 : n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }

  /* ---------- signal helpers (pure functions, covered by the tests) ---------- */
  // Beat-to-beat intervals in ms -> rate and spread. Needs four intervals between 30 and 220 beats a minute.
  function rate(iv) {
    var v = iv.filter(function (x) { return x >= 273 && x <= 2000; }).slice(-10);
    if (v.length < 4) return null;
    var m = median(v), dev = mean(v.map(function (x) { return Math.abs(x - m); }));
    return { bpm: 60000 / m, spread: dev, steady: dev / m < 0.16, n: v.length };
  }
  // Online peak finder: a band-pass made of two moving averages, then local maxima above a floating floor.
  function BeatFinder(fast, slow, refractory, floor) { this.tf = fast; this.ts = slow; this.ref = refractory; this.floor = floor || 0; this.reset(); }
  BeatFinder.prototype.reset = function () { this.f = null; this.s = 0; this.env = 0; this.x = 0; this.x1 = 0; this.x2 = 0; this.t1 = 0; this.pt = 0; this.t0 = 0; this.last = -1e9; };
  BeatFinder.prototype.push = function (t, v) {            // t in seconds; returns the time of a new peak, or 0
    if (this.f === null) { this.f = v; this.s = v; this.pt = t; this.t0 = t; return 0; }
    var dt = clamp(t - this.pt, 0.001, 0.25), hit = 0; this.pt = t;
    this.f += (v - this.f) * (1 - Math.exp(-dt / this.tf)); this.s += (v - this.s) * (1 - Math.exp(-dt / this.ts));
    var x = this.f - this.s;
    this.env += (Math.abs(x) - this.env) * (1 - Math.exp(-dt / (this.ts * 4)));
    if (t - this.t0 > this.ts * 2 && this.x1 > this.x2 && this.x1 >= x && this.x1 > 0.8 * this.env && this.x1 > this.floor && this.t1 - this.last > this.ref) {
      var den = this.x2 - 2 * this.x1 + x;                 // a parabola through the three samples places the peak between frames
      this.last = this.t1; hit = this.t1 + (den ? clamp(0.5 * (this.x2 - x) / den, -0.5, 0.5) * (t - this.t1) : 0);
    }
    this.x2 = this.x1; this.x1 = x; this.t1 = t; this.x = x; return hit;
  };
  // Bluetooth Heart Rate Measurement (GATT 0x2A37): the rate, and beat-to-beat intervals in ms when the sensor sends them.
  function parseHRM(dv) {
    var f = dv.getUint8(0), i = 1, hr, rr = [];
    if (f & 1) { hr = dv.getUint16(i, true); i += 2; } else { hr = dv.getUint8(i); i += 1; }
    if (f & 8) i += 2;
    if (f & 16) for (; i + 1 < dv.byteLength; i += 2) rr.push(dv.getUint16(i, true) * 1000 / 1024);
    return { hr: hr, rr: rr };
  }
  function rmssd(rr) { if (rr.length < 3) return null; var s = 0; for (var i = 1; i < rr.length; i++) { var d = rr[i] - rr[i - 1]; s += d * d; } return Math.sqrt(s / (rr.length - 1)); }

  /* ---------- sound ---------- */
  var ac = null, master = null, noiseBuf = null;
  function audio() {
    if (!AC) return null;
    var SSA = window.SSAudio, shared = SSA ? SSA.ctx() : null;
    if (!ac) { if (shared) ac = shared; else { try { ac = new AC(); } catch (e) { return null; } } master = ac.createGain(); master.gain.value = 0.7; master.connect(SSA ? SSA.out(ac) : ac.destination); }
    if (ac.state === "suspended") { try { ac.resume(); } catch (e) {} }
    return ac;
  }
  function thump(f, g, delay, type) {
    var c = audio(); if (!c) return;
    var t = c.currentTime + (delay || 0), o = c.createOscillator(), e = c.createGain();
    o.type = type || "triangle"; o.frequency.setValueAtTime(f * 1.7, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.08);
    e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(g, t + 0.012); e.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
    o.connect(e); e.connect(master); o.start(t); o.stop(t + 0.24);
  }
  function heartSound() { thump(82, 0.55); thump(66, 0.34, 0.17); }
  function kickSound() { thump(48, 0.42, 0, "sine"); }
  function buzz(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }
  function voice() {                                       // one sustained tone the loop keeps shaping
    var c = audio(); if (!c) return null;
    var out = c.createGain(), a = c.createOscillator(), b = c.createOscillator(), gb = c.createGain(), ng = c.createGain(), bp = c.createBiquadFilter(), ns = c.createBufferSource();
    if (!noiseBuf) { noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate); var d = noiseBuf.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    out.gain.value = 0; ng.gain.value = 0; gb.gain.value = 0.25; a.type = "sine"; b.type = "triangle"; bp.type = "bandpass"; bp.frequency.value = 900; bp.Q.value = 0.8;
    a.connect(out); b.connect(gb); gb.connect(out); out.connect(master); ns.buffer = noiseBuf; ns.loop = true; ns.connect(bp); bp.connect(ng); ng.connect(master);
    a.start(); b.start(); ns.start();
    return {
      set: function (freq, gain, rough) { var t = c.currentTime; a.frequency.setTargetAtTime(freq, t, 0.08); b.frequency.setTargetAtTime(freq * 1.5 * (1 + 0.03 * rough), t, 0.08); out.gain.setTargetAtTime(gain, t, 0.08); ng.gain.setTargetAtTime(0.22 * rough, t, 0.06); },
      stop: function () { var t = c.currentTime; out.gain.setTargetAtTime(0, t, 0.05); ng.gain.setTargetAtTime(0, t, 0.05); setTimeout(function () { try { a.stop(); b.stop(); ns.stop(); } catch (e) {} }, 400); }
    };
  }
  function askMotion(cb) {
    var D = window.DeviceMotionEvent; if (!D) return cb(false, "none");
    if (typeof D.requestPermission === "function") D.requestPermission().then(function (s) { cb(s === "granted", s === "granted" ? "" : "denied"); }, function () { cb(false, "denied"); }); else cb(true, "");
  }

  /* ---------- shared panel plumbing ---------- */
  function setup(panel) {
    var cv = panel.querySelector(".bio-cv"), d = { panel: panel, cv: cv, ctx: cv.getContext("2d"), q: {}, w: 0, h: 0, dpr: 1, txt: {} };
    each.call(panel.querySelectorAll("[data-r]"), function (n) { d.q[n.getAttribute("data-r")] = n; });
    d.size = function () { d.dpr = Math.min(2, window.devicePixelRatio || 1); var w = Math.round(cv.clientWidth * d.dpr), h = Math.round(cv.clientHeight * d.dpr); if (w && h && (w !== d.w || h !== d.h)) { cv.width = d.w = w; cv.height = d.h = h; } return d.w && d.h; };
    d.put = function (k, html) { if (d.txt[k] !== html && d.q[k]) { d.txt[k] = html; d.q[k].innerHTML = html; } };   // only fixed text and numbers go in here
    d.say = function (s) { var n = panel.querySelector(".bio-status"); if (n && n.textContent !== s) n.textContent = s; };
    d.act = function (a) { return panel.querySelector('[data-act="' + a + '"]'); };
    d.label = function (a, s) { var b = d.act(a); if (b) b.querySelector(".bio-lb").textContent = s; };
    d.press = function (a, on) { var b = d.act(a); if (b) b.setAttribute("aria-pressed", String(!!on)); };
    return d;
  }
  function colors(sec) {
    var cs = getComputedStyle(sec); function g(n, fb) { return cs.getPropertyValue(n).trim() || fb; }
    return { fg: g("--fg", "#12102B"), accent: g("--accent", "#8E6F1A"), muted: g("--muted", "#5E5A72"), line: g("--line", "rgba(18,16,43,.16)"), display: g("--display", "serif"), mono: g("--mono", "monospace") };
  }
  function tog(act, label) { return '<button type="button" class="bio-btn" data-act="' + act + '" aria-pressed="false"><span class="bio-ic" aria-hidden="true"></span><span class="bio-lb">' + label + '</span></button>'; }
  function btn(act, label, cls) { return '<button type="button" class="bio-btn' + (cls ? " " + cls : "") + '" data-act="' + act + '"><span class="bio-lb">' + label + '</span></button>'; }

  /* ---------- the heart ----------
     The pulse panel used to be a plain circle. It is a heart now: the same silhouette on both sides,
     so it reads as one heart in two modes. Day draws it clean, night builds it out of plates with a
     core that lights on every beat. 17 Nov 2026. */
  function heartPath(x, cx, cy, R) {
    x.beginPath(); x.moveTo(cx, cy + R * 0.95);
    x.bezierCurveTo(cx - R * 1.35, cy + R * 0.05, cx - R * 0.78, cy - R * 1.08, cx, cy - R * 0.38);
    x.bezierCurveTo(cx + R * 0.78, cy - R * 1.08, cx + R * 1.35, cy + R * 0.05, cx, cy + R * 0.95);
    x.closePath();
  }
  function heartMachine(x, cx, cy, R, c, k, u) {
    var i, seams = [-0.52, -0.08, 0.36], bolts = [[-0.62, -0.28], [0.62, -0.28], [-0.4, 0.28], [0.4, 0.28], [0, 0.66]];
    x.save(); heartPath(x, cx, cy, R); x.clip();
    x.strokeStyle = c.fg; x.lineWidth = u; x.globalAlpha = 0.2;
    for (i = 0; i < seams.length; i++) { x.beginPath(); x.moveTo(cx - R * 1.4, cy + R * seams[i]); x.lineTo(cx + R * 1.4, cy + R * seams[i]); x.stroke(); }
    x.beginPath(); x.moveTo(cx, cy - R * 0.34); x.lineTo(cx, cy + R * 0.95); x.stroke();
    x.globalAlpha = 0.45; x.fillStyle = c.fg;
    for (i = 0; i < bolts.length; i++) { x.beginPath(); x.arc(cx + R * bolts[i][0], cy + R * bolts[i][1], 1.6 * u, 0, TAU); x.fill(); }
    var cy2 = cy + R * 0.02, cr = R * (0.52 + 0.18 * k), g = x.createRadialGradient(cx, cy2, 0, cx, cy2, cr);
    g.addColorStop(0, c.accent); g.addColorStop(0.45, c.accent); g.addColorStop(1, "rgba(0,0,0,0)");
    x.globalAlpha = 0.3 + 0.45 * k; x.fillStyle = g; x.beginPath(); x.arc(cx, cy2, cr, 0, TAU); x.fill();
    x.globalAlpha = 1; x.restore();
    x.save(); x.globalAlpha = 0.3; x.strokeStyle = c.fg; x.lineWidth = u; heartPath(x, cx, cy, R * 0.88); x.stroke(); x.restore();
  }

  /* ---------- 01 pulse ---------- */
  function Pulse(panel, night) {
    var d = setup(panel), pad = d.act("tap"), taps = [], iv = [], beats = [], rrs = [], bpm = null, lastBeat = 0, lastLive = 0, playing = false, src = "tap", cam = null, strap = null, nextKick = 0, lastKick = 0;
    function show() {
      d.put("big", bpm ? String(Math.round(bpm)) : "–");
      if (!bpm) { d.put("l1", ""); d.put("l2", ""); return; }
      var r = rate(iv);
      if (src === "strap") d.put("l1", rrs.length >= 10 ? "Beat-to-beat variation (RMSSD) <em>" + Math.round(rmssd(rrs.slice(-30))) + " ms</em>" : "Read from your heart-rate sensor");
      else d.put("l1", r ? "Beat-to-beat spread <em>±" + Math.round(r.spread) + " ms</em>" + (src === "tap" ? " · mostly your thumb" : "") : "");
      d.put("l2", bpm < 124 ? "A 124 BPM kick runs <em>" + (124 / bpm).toFixed(2) + "×</em> as fast as you" : "You are running faster than a 124 BPM kick");
    }
    function beat(t, live) { lastBeat = t; beats.push(t); if (beats.length > 60) beats.shift(); if (live) lastLive = t; if (playing) { heartSound(); buzz(18); } }
    function tap() {
      var t = now(); if (taps.length && t - taps[taps.length - 1] > 2500) { taps = []; iv = []; }
      if (taps.length) { iv.push(t - taps[taps.length - 1]); if (iv.length > 11) iv.shift(); }
      taps.push(t); if (taps.length > 12) taps.shift();
      var r = rate(iv); if (r) bpm = r.bpm;
      beat(t, true); pad.classList.add("on"); setTimeout(function () { pad.classList.remove("on"); }, 90);
      d.say(r ? "" : "Keep going: " + Math.max(1, 5 - taps.length) + " more."); show();
    }
    function camFail(e) { var n = e && e.name; cam = null; setSrc("tap"); d.say(n === "NotAllowedError" || n === "SecurityError" ? "The camera is blocked for this page. Allow it in the browser\u2019s site settings, or tap instead." : n === "NotFoundError" || n === "OverconstrainedError" ? "No camera was found. Tap instead." : n === "NotReadableError" ? "Another app is using the camera. Close it, or tap instead." : "The camera is not available here. Tap instead."); }
    function camStart() {
      var md = navigator.mediaDevices; if (!md || !md.getUserMedia) return camFail();
      d.say("Asking for the camera…");
      md.getUserMedia({ audio: false, video: { facingMode: { ideal: "environment" }, width: { ideal: 160 }, height: { ideal: 120 }, frameRate: { ideal: 30 } } }).then(function (stream) {
        if (src !== "cam") { stream.getTracks().forEach(function (k) { k.stop(); }); return; }
        var v = panel.querySelector(".bio-video"), cvs = document.createElement("canvas"), track = stream.getVideoTracks()[0];
        cvs.width = 32; cvs.height = 24;
        try { var caps = track.getCapabilities ? track.getCapabilities() : {}; if (caps.torch) track.applyConstraints({ advanced: [{ torch: true }] }).catch(function () {}); } catch (e) {}
        v.srcObject = stream; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
        cam = { stream: stream, v: v, cx: cvs.getContext("2d", { willReadFrequently: true }), bf: new BeatFinder(0.07, 0.6, 0.3, 0.06), t0: now(), finger: false, lastT: 0 };
        iv = []; taps = []; bpm = null; show();
      }, camFail);
    }
    function camStop() { if (!cam) return; try { cam.stream.getTracks().forEach(function (k) { k.stop(); }); cam.v.srcObject = null; } catch (e) {} cam = null; }
    function camFrame(t) {
      if (cam.v.readyState < 2) return;
      cam.cx.drawImage(cam.v, 0, 0, 32, 24);
      var px = cam.cx.getImageData(0, 0, 32, 24).data, r = 0, g = 0, b = 0, n = px.length / 4;
      for (var i = 0; i < px.length; i += 4) { r += px[i]; g += px[i + 1]; b += px[i + 2]; }
      r /= n; g /= n; b /= n;
      var finger = r > 50 && r > g * 1.5 && r > b * 1.5;
      if (finger !== cam.finger) { cam.finger = finger; cam.bf.reset(); cam.lastT = 0; iv = []; if (!finger) { bpm = null; show(); } }
      if (!finger) { d.say(r + g + b < 60 ? "Too dark. Find some light, then cover the back camera with a fingertip." : "Cover the back camera with a fingertip, lightly."); }
      else {
        var hit = cam.bf.push(t / 1000, 0.67 * r + 0.33 * g) * 1000;
        if (hit) { if (cam.lastT && hit - cam.lastT < 2000) { iv.push(hit - cam.lastT); if (iv.length > 10) iv.shift(); } cam.lastT = hit; var q = rate(iv); if (q && q.steady) bpm = q.bpm; beat(t, true); show(); }
        d.say(bpm ? "Reading from the camera. Keep still." : "Reading… hold still for a few seconds.");
      }
      if (t - cam.t0 > 90000) { setSrc("tap"); d.say("Camera off after ninety seconds. Tap, or start it again."); }
    }
    function strapStop() { var s = strap; strap = null; rrs = []; if (s && s.dev && s.dev.gatt && s.dev.gatt.connected) { try { s.dev.gatt.disconnect(); } catch (e) {} } }
    function strapFail(e) { var n = e && e.name; strapStop(); setSrc("tap"); d.say(!navigator.bluetooth ? "This browser cannot connect a heart-rate strap; Safari and Firefox cannot. It works in Chrome or Edge on a laptop or an Android phone. Tapping works everywhere." : n === "NotFoundError" ? "No sensor chosen. Put the strap on so it wakes, then try again, or tap." : n === "SecurityError" || n === "NotAllowedError" ? "Bluetooth is blocked for this page. Allow it in the browser\u2019s site settings, or tap." : "The sensor did not connect. Put the strap on so it wakes, then try again, or tap."); }
    function strapStart() {
      if (!navigator.bluetooth) return strapFail();
      d.say("Choose your chest strap or watch in the list.");
      navigator.bluetooth.requestDevice({ filters: [{ services: ["heart_rate"] }] }).then(function (dev) {
        strap = { dev: dev };
        dev.addEventListener("gattserverdisconnected", function () { if (strap && strap.dev === dev) { strap = null; setSrc("tap"); d.say("The sensor disconnected."); } });
        return dev.gatt.connect();
      }).then(function (g) { return g.getPrimaryService("heart_rate"); }).then(function (s) { return s.getCharacteristic("heart_rate_measurement"); }).then(function (ch) {
        ch.addEventListener("characteristicvaluechanged", function (e) {
          var m = parseHRM(e.target.value); if (m.hr > 20 && m.hr < 240) bpm = m.hr;
          rrs = rrs.concat(m.rr.filter(function (x) { return x > 250 && x < 2200; })).slice(-60); show();
          d.say("Connected: " + (strap && strap.dev.name ? strap.dev.name : "heart-rate sensor") + ".");
        });
        return ch.startNotifications();
      }).catch(strapFail);
    }
    function setSrc(s) {
      if (s !== "cam") camStop(); if (s !== "strap") strapStop();
      src = s; iv = []; taps = [];
      each.call(panel.querySelectorAll(".bio-src button"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-src") === s)); });
      pad.hidden = s !== "tap"; d.say("");
      if (s === "cam") camStart(); if (s === "strap") strapStart();
    }
    function toLab() {
      var lab = document.getElementById(night ? "nLab" : "dLab"), sl = lab && lab.querySelector(".fl-in"); if (!sl || !bpm) return;
      var hz = clamp(bpm / 60, 1, 45); sl.value = String(Math.round(1000 * Math.log(hz) / Math.log(45)));
      sl.dispatchEvent(new Event("input", { bubbles: true }));
      lab.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
    }
    var srcs = panel.querySelector(".bio-src"), camB = srcs.querySelector('[data-src="cam"]'), strapB = srcs.querySelector('[data-src="strap"]');
    var touch = "ontouchstart" in window || !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);       // a fingertip on the lens needs a phone
    camB.hidden = !(touch && navigator.mediaDevices && navigator.mediaDevices.getUserMedia); strapB.hidden = false; if (!navigator.bluetooth) strapB.setAttribute("data-off", "1");
    srcs.hidden = camB.hidden && strapB.hidden;
    if (!document.querySelector((night ? "#nLab" : "#dLab") + " .fl-in")) d.act("lab").hidden = true;
    pad.addEventListener("pointerdown", function (e) { if (e.button) return; e.preventDefault(); pad.focus(); tap(); });
    pad.addEventListener("keydown", function (e) { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); tap(); } });
    return {
      size: d.size,
      act: function (a) {
        if (a === "play") { playing = !playing; d.press("play", playing); if (playing) { audio(); nextKick = 0; if (!bpm) d.say("Tap your pulse first, then it plays back."); } }
        if (a === "lab") { if (bpm) toLab(); else d.say("Tap your pulse first."); }
        if (a === "reset") { taps = []; iv = []; beats = []; rrs = []; bpm = null; lastBeat = 0; show(); d.say(""); }
      },
      src: setSrc,
      pause: function () { playing = false; d.press("play", false); if (src !== "tap") setSrc("tap"); },
      tick: function (t) {
        if (cam) camFrame(t);
        var per = bpm ? 60000 / bpm : 0;
        if (per && t - lastLive > 2 * per && t - lastBeat >= per) beat(t - lastBeat < 2 * per ? lastBeat + per : t, false);   // keeps beating between live beats
        if (night && playing) { if (!nextKick || t - nextKick > 2000) nextKick = t; while (t >= nextKick) { lastKick = nextKick; kickSound(); nextKick += KICK; } }
      },
      draw: function (t, c) {
        var x = d.ctx, w = d.w, h = d.h, R = Math.min(w, h * 0.74) * 0.3, cx = w / 2, cy = h * 0.4, age = lastBeat ? (t - lastBeat) / 1000 : 9, k = calm ? 0 : Math.exp(-age / 0.16), i;
        x.clearRect(0, 0, w, h);
        if (night && playing) { var kk = Math.exp(-(t - lastKick) / 120); x.beginPath(); x.arc(cx, cy, R * 1.4 * (1 + 0.04 * kk), 0, TAU); x.strokeStyle = c.fg; x.globalAlpha = 0.25 + 0.5 * kk; x.lineWidth = d.dpr; x.stroke(); x.globalAlpha = 1; }
        var HR = R * (1 + 0.09 * k);
        heartPath(x, cx, cy, HR); x.fillStyle = c.accent; x.globalAlpha = 0.08 + 0.2 * Math.exp(-age / 0.16); x.fill(); x.globalAlpha = 1; x.strokeStyle = c.accent; x.lineWidth = 2 * d.dpr; x.stroke();
        if (night) { heartMachine(x, cx, cy, HR, c, k, d.dpr); x.strokeStyle = c.accent; }
        else { x.save(); x.globalAlpha = 0.16; x.lineWidth = d.dpr; heartPath(x, cx, cy, HR * 0.78); x.stroke(); x.restore(); }
        if (!calm && age < 0.8) { heartPath(x, cx, cy, R * (1.1 + age * 0.9)); x.globalAlpha = Math.max(0, 0.45 - age * 0.6); x.lineWidth = d.dpr; x.stroke(); x.globalAlpha = 1; }
        x.fillStyle = bpm ? c.fg : c.muted; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "500 " + Math.round(R * (bpm ? 0.72 : 0.3)) + "px " + c.display; x.fillText(bpm ? String(Math.round(bpm)) : "–", cx, cy - R * 0.1);
        x.font = "500 " + Math.round(10 * d.dpr) + "px " + c.mono; x.fillStyle = c.muted; x.fillText("B P M", cx, cy + R * 0.46);
        var y0 = h * 0.9, amp = h * 0.1, u = d.dpr;                          // the last eight seconds, one mark for every beat
        x.beginPath(); x.moveTo(0, y0);
        for (i = 0; i < beats.length; i++) { var xb = w - (t - beats[i]) / 8000 * w; if (xb < -10) continue; x.lineTo(xb - 7 * u, y0); x.lineTo(xb - 2 * u, y0 - amp); x.lineTo(xb + 2 * u, y0 + amp * 0.35); x.lineTo(xb + 7 * u, y0); }
        x.lineTo(w, y0); x.strokeStyle = c.accent; x.lineWidth = 1.5 * u; x.lineJoin = "round"; x.stroke();
      }
    };
  }

  /* ---------- 02 breath ---------- */
  function Breath(panel) {
    var d = setup(panel), pad = d.act("hold"), pace = d.q.pace, run = false, t0 = 0, hold = false, lu = 0, lp = 0, onsets = [], samples = [], lastS = 0, lastT = 0, first = 0, playing = false, v = null, src = "hold", mo = null;
    function per() { return 60000 / (+pace.value || 6); }
    function label() { var T = per() / 1000; d.put("l0", "<em>" + String(+pace.value) + "</em> breaths a minute · " + (T * 0.4).toFixed(1) + " s in, " + (T * 0.6).toFixed(1) + " s out"); }
    function ph(t) { return ((t - t0) % per()) / per(); }
    function start() { run = true; t0 = now(); samples = []; d.press("run", true); d.label("run", "Stop the ring"); }
    function stop() { run = false; d.press("run", false); d.label("run", "Start the ring"); }
    function onset(t) { onsets.push(t); if (onsets.length > 6) onsets.shift(); if (!run) start(); if (!first) first = t; }
    function setHold(on) { if (on === hold || src !== "hold") return; hold = on; pad.classList.toggle("on", on); if (on) onset(now()); }
    function motionStop() { if (mo) { window.removeEventListener("devicemotion", mo.fn); mo = null; } }
    function motionStart() {
      askMotion(function (ok) {
        if (src !== "motion") return;
        if (!ok) { var why = arguments[1]; setSrc("hold"); d.say(why === "denied" ? "Motion access was declined, so the phone cannot feel your breathing. The pad works without it. To be asked again, reload the page." : "No motion sensor here. Use the pad."); return; }
        mo = { bx: new BeatFinder(0.5, 4, 1.5), by: new BeatFinder(0.5, 4, 1.5), ax: "", vx: 0, vy: 0, t0: now(), got: false };
        mo.fn = function (e) {
          var a = e.accelerationIncludingGravity; if (!a || a.x == null) return; mo.got = true;
          var t = now() / 1000, hx = mo.bx.push(t, a.x), hy = mo.by.push(t, a.y);
          mo.vx += (mo.bx.x * mo.bx.x - mo.vx) * 0.01; mo.vy += (mo.by.x * mo.by.x - mo.vy) * 0.01;
          if (!mo.ax && now() - mo.t0 > 6000) mo.ax = mo.vx > mo.vy ? "x" : "y";
          var hit = mo.ax === "x" ? hx : mo.ax === "y" ? hy : 0; if (hit) onset(hit * 1000);
        };
        window.addEventListener("devicemotion", mo.fn);
        d.say("Lie back, rest the phone on your chest and breathe. Finding your rhythm takes a few breaths.");
        setTimeout(function () { if (mo && !mo.got) { setSrc("hold"); d.say("No motion sensor here. Use the pad."); } }, 1500);
      });
    }
    function setSrc(s) {
      motionStop(); src = s; hold = false; pad.classList.remove("on"); onsets = []; samples = []; first = 0; pad.hidden = s !== "hold"; d.say("");
      each.call(panel.querySelectorAll(".bio-src button"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-src") === s)); });
      if (s === "motion") motionStart();
    }
    function stats() {
      var pv = [], i, m = 0; for (i = 1; i < onsets.length; i++) { var p = onsets[i] - onsets[i - 1]; if (p > 2000 && p < 20000) pv.push(p); }
      d.put("big", pv.length >= 2 ? (60000 / mean(pv.slice(-4))).toFixed(1) : "–");
      if (src === "hold" && samples.length >= 60) { for (i = 0; i < samples.length; i++) m += samples[i]; d.put("l1", "In step with the ring <em>" + Math.round(100 * m / samples.length) + "%</em>"); }
      else d.put("l1", "");
    }
    var srcs = panel.querySelector(".bio-src"); srcs.hidden = !(window.DeviceMotionEvent && "ontouchstart" in window);
    pad.addEventListener("pointerdown", function (e) { if (e.button) return; e.preventDefault(); pad.focus(); try { pad.setPointerCapture(e.pointerId); } catch (x) {} setHold(true); });
    ["pointerup", "pointercancel", "lostpointercapture", "blur"].forEach(function (n) { pad.addEventListener(n, function () { setHold(false); }); });
    pad.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!e.repeat) setHold(true); } });
    pad.addEventListener("keyup", function (e) { if (e.key === " " || e.key === "Enter") { e.preventDefault(); setHold(false); } });
    pad.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    pad.addEventListener("touchmove", function (e) { e.stopPropagation(); }, { passive: true });
    pace.addEventListener("input", function () { label(); samples = []; });
    label();
    return {
      size: d.size,
      act: function (a) {
        if (a === "run") { if (run) stop(); else start(); }
        if (a === "play") { playing = !playing; d.press("play", playing); if (playing) v = voice(); else if (v) { v.stop(); v = null; } }
        if (a === "reset") { onsets = []; samples = []; first = 0; lu = 0; stop(); stats(); d.say(""); }
      },
      src: setSrc,
      pause: function () { playing = false; d.press("play", false); if (v) { v.stop(); v = null; } setHold(false); if (src !== "hold") setSrc("hold"); stop(); },
      tick: function (t) {
        var dt = clamp((t - lastT) / 1000 || 0, 0, 0.1); lastT = t;
        if (mo) { var b = mo.ax === "x" ? mo.bx : mo.ax === "y" ? mo.by : null; if (b && b.env) lu = clamp(0.5 + 0.5 * b.x / (2.2 * b.env), 0, 1); }
        else lu += ((hold ? 1 : 0) - lu) * (1 - Math.exp(-dt / 0.7));
        if (run) { var f = ph(t); lp = f < 0.4 ? 0.5 - 0.5 * Math.cos(Math.PI * f / 0.4) : 0.5 + 0.5 * Math.cos(Math.PI * (f - 0.4) / 0.6); } else lp *= 0.9;
        if (run && first && src === "hold" && t - lastS > 150) { lastS = t; samples.push(hold === (ph(t) < 0.4) ? 1 : 0); if (samples.length > 200) samples.shift(); }
        if (v) v.set(174.6 + 87 * lu, 0.03 + 0.1 * lu, 0);
        stats();
      },
      draw: function (t, c) {
        var x = d.ctx, w = d.w, h = d.h, cx = w / 2, cy = h / 2, R1 = Math.min(w, h) * 0.42, R0 = R1 * 0.42;
        x.clearRect(0, 0, w, h);
        x.beginPath(); x.arc(cx, cy, R0 + (R1 - R0) * lu, 0, TAU); x.fillStyle = c.accent; x.globalAlpha = 0.22; x.fill(); x.globalAlpha = 1;
        x.lineWidth = d.dpr; x.strokeStyle = c.line; x.beginPath(); x.arc(cx, cy, R1, 0, TAU); x.stroke(); x.beginPath(); x.arc(cx, cy, R0, 0, TAU); x.stroke();
        x.beginPath(); x.arc(cx, cy, R0 + (R1 - R0) * lp, 0, TAU); x.strokeStyle = c.accent; x.lineWidth = 2 * d.dpr; x.stroke();
        x.fillStyle = c.fg; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "500 " + Math.round(R0 * 0.3) + "px " + c.display;
        x.fillText(run ? (ph(t) < 0.4 ? "Breathe in" : "Breathe out") : "Ready", cx, cy);
      }
    };
  }

  /* ---------- 03 stillness ---------- */
  function Still(panel) {
    var d = setup(panel), DUR = (window.SSBioTest && window.SSBioTest.still) || 30000, on = false, done = false, mode = "pointer", has = false, px = 0, py = 0, m = 0, t0 = 0, streak0 = 0, best = 0, good = 0, total = 0, lastT = 0, trail = [], playing = false, v = null, mo = null;
    function ring() { return Math.min(d.w, d.h) * 0.1; }
    function hint() { d.say(mode === "motion" ? "Hold the phone in your open hand, or rest it on your chest. Keep it still." : "No motion sensor here, so the pointer stands in for your hand: keep it inside the small ring."); }
    function usePointer() { motionOff(); mode = "pointer"; hint(); }
    function motionOff() { if (mo) { window.removeEventListener("devicemotion", mo.fn); mo = null; } }
    function motionOn() {
      mo = { got: false, gx: 0, gy: 0, gz: 0, g0: null, mag: 0, dx: 0, dy: 0 };
      mo.fn = function (e) {
        var g = e.accelerationIncludingGravity, a = e.acceleration; if (!g || g.x == null) return;
        if (!mo.got) { mo.got = true; mo.gx = g.x; mo.gy = g.y; mo.gz = g.z; mo.g0 = [g.x, g.y]; mode = "motion"; hint(); }
        mo.gx += (g.x - mo.gx) * 0.08; mo.gy += (g.y - mo.gy) * 0.08; mo.gz += (g.z - mo.gz) * 0.08;           // the slow part is gravity
        var ax = a && a.x != null ? a.x : g.x - mo.gx, ay = a && a.y != null ? a.y : g.y - mo.gy, az = a && a.z != null ? a.z : g.z - mo.gz;
        mo.mag += (Math.sqrt(ax * ax + ay * ay + az * az) - mo.mag) * 0.2; mo.dx = mo.gx - mo.g0[0]; mo.dy = mo.gy - mo.g0[1];
      };
      window.addEventListener("devicemotion", mo.fn);
    }
    function end(full) {
      on = false; motionOff(); d.cv.classList.remove("live"); d.label("go", "Start thirty seconds");
      if (full && total) { var pc = Math.round(100 * good / total); done = true; d.put("l2", "Still for <em>" + pc + "%</em> of the time"); d.say(pc >= 95 ? "Done. Barely a movement." : "Done. Try once more and watch the dot."); }
      else d.say("");
    }
    function go() {
      if (on) return end(false);
      on = true; done = false; mode = "pointer"; t0 = 0; streak0 = 0; best = 0; good = 0; total = 0; trail = []; has = false; d.cv.classList.add("live"); d.label("go", "Stop"); d.put("l2", ""); d.put("big", "0.0"); d.put("l1", "");
      d.say("Looking for a motion sensor…");
      askMotion(function (ok) {
        if (!on) return;
        if (!ok) return usePointer();
        mode = "wait"; motionOn(); setTimeout(function () { if (on && mo && !mo.got) usePointer(); }, 1200);
      });
    }
    function pos(e) { var r = d.cv.getBoundingClientRect(), r0 = ring() / d.dpr; px = (e.clientX - r.left - r.width / 2) / r0; py = (e.clientY - r.top - r.height * 0.47) / r0; has = true; }
    d.cv.addEventListener("pointermove", pos); d.cv.addEventListener("pointerdown", pos);
    ["pointerleave", "pointercancel"].forEach(function (n) { d.cv.addEventListener(n, function () { has = false; }); });
    d.cv.addEventListener("pointerup", function (e) { if (e.pointerType !== "mouse") has = false; });
    d.cv.addEventListener("touchmove", function (e) { if (on) e.stopPropagation(); }, { passive: true });
    return {
      size: d.size,
      act: function (a) {
        if (a === "go") go();
        if (a === "play") { playing = !playing; d.press("play", playing); if (playing) v = voice(); else if (v) { v.stop(); v = null; } }
      },
      src: function () {},
      pause: function () { playing = false; d.press("play", false); if (v) { v.stop(); v = null; } if (on) end(false); },
      tick: function (t) {
        var dt = t - lastT, ins, mt; lastT = t;
        if (!on) { m *= 0.9; if (v) v.set(196, 0.04, 0); return; }
        if (mode === "motion" && mo && mo.got) { var dd = Math.sqrt(mo.dx * mo.dx + mo.dy * mo.dy); ins = mo.mag < 0.14 && dd < 0.6; mt = clamp(mo.mag / 0.7 + dd / 3, 0, 1); px = clamp(mo.dx / 0.6, -3, 3); py = clamp(-mo.dy / 0.6, -3, 3); if (!t0) t0 = t; }
        else if (mode !== "pointer") return;
        else { var dist = has ? Math.sqrt(px * px + py * py) : 9; ins = dist <= 1; mt = has ? clamp(dist / 3, 0, 1) : 1; if (!t0 && ins) t0 = t; }
        m += (mt - m) * 0.2;
        if (v) v.set(196, 0.05, t0 ? m : 0);
        if (!t0) return;
        if (dt > 0 && dt < 500) { total += dt; if (ins) good += dt; }
        if (ins) { if (!streak0) streak0 = t; best = Math.max(best, t - streak0); } else streak0 = 0;
        trail.push([px, py]); if (trail.length > 50) trail.shift();
        d.put("big", (streak0 ? (t - streak0) / 1000 : 0).toFixed(1)); d.put("l1", "Longest <em>" + (best / 1000).toFixed(1) + " s</em>");
        if (t - t0 >= DUR) end(true);
      },
      draw: function (t, c) {
        var x = d.ctx, w = d.w, h = d.h, cx = w / 2, cy = h * 0.47, r0 = ring(), u = d.dpr, i, p;
        x.clearRect(0, 0, w, h); x.lineWidth = u;
        for (i = 3; i >= 1; i--) { x.beginPath(); x.arc(cx, cy, r0 * i, 0, TAU); x.strokeStyle = i === 1 ? c.accent : c.line; x.stroke(); }
        if (on && t0) { x.beginPath(); x.arc(cx, cy, r0 * 3.5, -Math.PI / 2, -Math.PI / 2 + TAU * clamp((t - t0) / DUR, 0, 1)); x.strokeStyle = c.accent; x.lineWidth = 2 * u; x.stroke(); }
        for (i = 0; i < trail.length; i++) { p = trail[i]; x.beginPath(); x.arc(cx + clamp(p[0], -3.3, 3.3) * r0, cy + clamp(p[1], -3.3, 3.3) * r0, 2 * u, 0, TAU); x.fillStyle = c.accent; x.globalAlpha = 0.5 * i / trail.length; x.fill(); }
        x.globalAlpha = 1;
        if (on && mode !== "wait" && (has || mode === "motion")) { x.beginPath(); x.arc(cx + clamp(px, -3.3, 3.3) * r0, cy + clamp(py, -3.3, 3.3) * r0, 5 * u, 0, TAU); x.fillStyle = c.accent; x.fill(); }
        x.fillStyle = c.muted; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "500 " + Math.round(10 * u) + "px " + c.mono;
        x.fillText(on ? (t0 ? Math.max(0, Math.ceil((DUR - (t - t0)) / 1000)) + " S LEFT" : "MOVE INTO THE RING") : done ? "DONE" : "PRESS START", cx, h - 12 * u);
      }
    };
  }

  /* ---------- the section ---------- */
  function html(p) {
    var night = p === "n", o = [];
    o.push('<div class="col"><div class="eyebrow">Biofeedback</div>');
    o.push(night ? '<h2 id="nBioH">Your pulse against the kick.</h2><p class="sub">The kick runs at 124 beats a minute. Tap your own pulse and hear the two side by side.</p>'
                 : '<h2 id="dBioH">Your body, played back.</h2><p class="sub">Three signals you carry everywhere: your pulse, your breath, and how still you can stay. Each device picks one up and turns it into sound and shape while you watch.</p>');
    o.push('<div class="bio-box">');
    if (!night) o.push('<div class="bio-tabs" role="tablist" aria-label="Devices">'
      + '<button type="button" class="bio-tab" role="tab" aria-selected="true" data-k="pulse"><span class="bio-k">01 · Pulse</span><b>Heartbeat</b><span class="bio-s">Tap it, or let a phone camera read your fingertip</span></button>'
      + '<button type="button" class="bio-tab" role="tab" aria-selected="false" data-k="breath"><span class="bio-k">02 · Breath</span><b>Breathing</b><span class="bio-s">Follow the ring and see your own rhythm</span></button>'
      + '<button type="button" class="bio-tab" role="tab" aria-selected="false" data-k="still"><span class="bio-k">03 · Stillness</span><b>Holding still</b><span class="bio-s">Thirty seconds without moving</span></button></div>');
    o.push('<div class="bio-panel" data-k="pulse"' + (night ? "" : ' role="tabpanel"') + '><div class="bio-vis"><canvas class="bio-cv" role="img" aria-label="A heart that beats with your pulse, and a mark for each of the last beats"></canvas><video class="bio-video" playsinline muted></video></div><div class="bio-ctl">'
      + '<p class="bio-how">' + (night ? 'Find your pulse at the wrist or the side of your neck and tap the pad on every beat. Then press play: the inner ring is you, the outer ring is the kick.' : 'Find your pulse at the wrist or the side of your neck and tap the pad on every beat. On a phone, the camera can read it from a fingertip.') + '</p>'
      + '<div class="bio-src" role="group" aria-label="How to read your pulse"><button type="button" data-src="tap" aria-pressed="true">Tap</button><button type="button" data-src="cam" aria-pressed="false">Camera</button><button type="button" data-src="strap" aria-pressed="false">Chest strap</button></div>'
      + '<p class="bio-hint">Tap works everywhere. Camera: on a phone, cover the lens with a fingertip. Chest strap: a Bluetooth heart-rate strap, in Chrome or Edge; an Apple Watch can’t connect.</p>'
      + '<button type="button" class="bio-pad" data-act="tap">Tap on every beat</button>'
      + '<p class="bio-big"><b data-r="big">–</b><span>beats per minute</span></p><p class="bio-line" data-r="l1"></p><p class="bio-line" data-r="l2"></p>'
      + '<div class="bio-acts">' + tog("play", night ? "Hear both" : "Play it back") + btn("lab", "Show it in the frequency lab") + btn("reset", "Reset", "quiet") + '</div>'
      + '<p class="bio-status" role="status" aria-live="polite"></p></div></div>');
    if (!night) {
      o.push('<div class="bio-panel" data-k="breath" role="tabpanel" hidden><div class="bio-vis"><canvas class="bio-cv" role="img" aria-label="A ring that sets the pace, and a disc that follows your own breath"></canvas></div><div class="bio-ctl">'
        + '<p class="bio-how">Start the ring and breathe with it. Hold the pad while you breathe in and let go as you breathe out: the disc shows your own rhythm against the ring.</p>'
        + '<div class="bio-src" role="group" aria-label="How to read your breath"><button type="button" data-src="hold" aria-pressed="true">Hold the pad</button><button type="button" data-src="motion" aria-pressed="false">Phone on your chest</button></div>'
        + '<label class="bio-range"><span>Pace</span><input type="range" min="4" max="12" step="0.5" value="6" data-r="pace" aria-label="Pace of the ring, in breaths a minute"></label><p class="bio-line" data-r="l0"></p>'
        + '<button type="button" class="bio-pad" data-act="hold">Hold while you breathe in</button>'
        + '<p class="bio-big"><b data-r="big">–</b><span>your breaths a minute</span></p><p class="bio-line" data-r="l1"></p>'
        + '<div class="bio-acts">' + tog("run", "Start the ring") + tog("play", "Hear it") + btn("reset", "Reset", "quiet") + '</div>'
        + '<p class="bio-status" role="status" aria-live="polite"></p></div></div>');
      o.push('<div class="bio-panel" data-k="still" role="tabpanel" hidden><div class="bio-vis"><canvas class="bio-cv" role="img" aria-label="A target with a dot that shows how much you move"></canvas></div><div class="bio-ctl">'
        + '<p class="bio-how">His two clinical trials ask whether sound can lower the fear of lying still in a radiotherapy machine. This device does something simpler: for thirty seconds it lets you see, and hear, how still you are.</p>'
        + '<p class="bio-big"><b data-r="big">0.0</b><span>seconds without moving</span></p><p class="bio-line" data-r="l1"></p><p class="bio-line" data-r="l2"></p>'
        + '<div class="bio-acts">' + btn("go", "Start thirty seconds") + tog("play", "Hear it") + '</div>'
        + '<p class="bio-status" role="status" aria-live="polite"></p></div></div>');
    }
    o.push('<p class="bio-note">A demonstration, not a medical device: it does not diagnose, monitor or treat anything. Everything is worked out in your browser. Nothing is recorded, stored or sent. Sound starts only when you switch it on.</p></div></div>');
    return o.join("");
  }
  function build(p) {
    var night = p === "n", host = document.getElementById(night ? "night" : "day"), lab = document.getElementById(night ? "nLab" : "dLab");
    if (!host || document.getElementById(p + "Bio")) return;
    var sec = document.createElement("section"); sec.className = "bio"; sec.id = p + "Bio"; sec.setAttribute("data-p", p); sec.setAttribute("aria-labelledby", p + "BioH"); sec.innerHTML = html(p);
    if (lab && lab.parentNode) lab.parentNode.insertBefore(sec, lab.nextSibling); else host.appendChild(sec);
    function panel(k) { return sec.querySelector('.bio-panel[data-k="' + k + '"]'); }
    var devs = { pulse: Pulse(panel("pulse"), night) }, cur = "pulse", vis = false, raf = 0, col = null, colT = 0;
    if (!night) { devs.breath = Breath(panel("breath")); devs.still = Still(panel("still")); }
    function frame(t) {
      raf = 0; if (!vis || document.hidden) return;
      var dv = devs[cur]; if (!col || t - colT > 1500) { col = colors(sec); colT = t; }
      dv.tick(t); if (dv.size()) dv.draw(t, col);
      raf = requestAnimationFrame(frame);
    }
    function wake() { if (!raf && vis && !document.hidden) raf = requestAnimationFrame(frame); }
    function pause() { for (var k in devs) devs[k].pause(); }
    sec.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("[data-act],[data-src],.bio-tab") : null; if (!t || !sec.contains(t)) return;
      if (t.classList.contains("bio-tab")) {
        var k = t.getAttribute("data-k"); if (k === cur) return; devs[cur].pause(); cur = k;
        each.call(sec.querySelectorAll(".bio-tab"), function (b) { b.setAttribute("aria-selected", String(b === t)); });
        each.call(sec.querySelectorAll(".bio-panel"), function (pn) { pn.hidden = pn.getAttribute("data-k") !== k; });
        wake(); return;
      }
      if (t.hasAttribute("data-src")) { devs[cur].src(t.getAttribute("data-src")); return; }
      var a = t.getAttribute("data-act"); if (a !== "tap" && a !== "hold") devs[cur].act(a);
    });
    if (window.IntersectionObserver) new IntersectionObserver(function (en) { vis = en[en.length - 1].isIntersecting; if (vis) wake(); else pause(); }, { threshold: 0.05 }).observe(sec); else { vis = true; wake(); }
    document.addEventListener("visibilitychange", function () { if (document.hidden) pause(); else wake(); });
    new MutationObserver(function () { pause(); col = null; }).observe(root, { attributes: true, attributeFilter: ["data-side"] });
    if (night) { var nav = document.querySelector('.subnav [data-go="nLab"]'); if (nav) { var nb = nav.cloneNode(false); nb.setAttribute("data-go", "nBio"); nb.textContent = "Biofeedback"; nav.parentNode.insertBefore(nb, nav.nextSibling); nb.addEventListener("click", function () { sec.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" }); }); } }
  }
  function init() { build("d"); build("n"); }
  window.SSBio = { rate: rate, BeatFinder: BeatFinder, parseHRM: parseHRM, rmssd: rmssd };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

/* © Zschornak Entertainment · sethschwarz.com · SSDR-A440 */;window.SSDR="A440 · Zschornak Entertainment · sethschwarz.com";