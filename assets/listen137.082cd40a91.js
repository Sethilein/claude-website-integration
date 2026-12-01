
/* ===== listen137.js =====
   Item 137 (27 Nov 2026): "Three passes through 28 seconds" on the day side, after the listening lab.
   One excerpt (audio/elysium.mp3), three ways of looking at it: pitch, overtones, shape.
   Everything drawn comes from the sound as it plays — the analyser reads the real signal,
   nothing is canned. The canvas carries numbers only; the words sit in the page, so the
   language switcher can reach them (rule C13). Texts written here are plain English for the
   same reason. ES5, no libraries. Draws only while the section is on screen. Respects
   "reduce motion". Stops when another sound on the page starts (ss:audio), when the tab is
   hidden and when the page switches to night. */
(function () {
  "use strict";
  var sec = document.getElementById("dListen");
  if (!sec || sec.__ls) return;
  sec.__ls = 1;

  var root = document.documentElement;
  var cv = sec.querySelector(".ls-cv"),
      au = sec.querySelector(".ls-au"),
      go = sec.querySelector(".ls-go"),
      golb = sec.querySelector(".ls-golb"),
      next = sec.querySelector(".ls-next"),
      again = sec.querySelector(".ls-again"),
      tEl = sec.querySelector(".ls-time"),
      steps = sec.querySelectorAll(".ls-step"),
      legs = sec.querySelectorAll(".ls-leg span");
  if (!cv || !au || !go || !steps.length) return;

  var ctx = cv.getContext("2d");
  var RM = false; try { RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  var AC = window.AudioContext || window.webkitAudioContext;
  var GOLD = "223,193,102", INK = "142,111,26", FG = "18,16,43";
  var PI2 = Math.PI * 2;

  var ac = null, srcN = null, ana = null, freq = null, wave = null;
  var pass = 1, raf = 0, seen = false, playing = false, lastDraw = 0;
  var trace = [], NT = 190;                 /* pass 1: the pitch line */
  var env = [], NE = 600, envTried = false; /* pass 3: the loudness curve */
  for (var i = 0; i < NE; i++) env.push(0);

  function rgba(c, a) { return "rgba(" + c + "," + (a < 0 ? 0 : a > 1 ? 1 : a).toFixed(3) + ")"; }

  /* ---------- the sound ---------- */
  /* The sound engine. One for the whole page since item 148 (window.SSAudio); its own only where that is
     missing. Repaired 29 Nov 2026: this section used to open a second engine of its own, which on an iPhone
     never woke up — the excerpt then ran on silently and the analyser gave back nothing but zeros, so the
     drawing stayed empty too. */
  function audio() {
    if (ac) return ac;
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
    try {
      ac = (window.SSAudio && window.SSAudio.ctx) ? window.SSAudio.ctx() : (AC ? new AC() : null);
    } catch (e) { ac = null; }
    if (!ac) return null;
    if (ac.state === "suspended") { try { ac.resume(); } catch (e) {} }
    return ac;
  }

  /* The excerpt is only led through the engine once the engine really runs. Capturing an <audio> element is
     for good: were the engine asleep, the sound would be gone for the rest of the visit. Asleep, we leave the
     element alone — it plays by itself, and the drawing stays empty rather than the sound. */
  function graph() {
    if (ana || srcN === false || !ac || ac.state !== "running") return;
    try {
      srcN = ac.createMediaElementSource(au);
      ana = ac.createAnalyser();
      ana.fftSize = 8192; ana.smoothingTimeConstant = .76;
      /* the default window (-100 to -30 dB) pins loud music at the top; this one keeps the shape */
      ana.minDecibels = -92; ana.maxDecibels = -12;
      srcN.connect(ana);
      ana.connect((window.SSAudio && window.SSAudio.out) ? window.SSAudio.out(ac) : ac.destination);
      freq = new Uint8Array(ana.frequencyBinCount);
      wave = new Uint8Array(ana.fftSize);
    } catch (e) { ana = null; srcN = false; }
  }
  function say(id) { try { document.dispatchEvent(new CustomEvent("ss:audio", { detail: id })); } catch (e) {} }
  function rate() { return ac ? ac.sampleRate : 44100; }
  function hzOf(b) { return b * rate() / 2 / ana.frequencyBinCount; }
  function binOf(f) { return Math.round(f / (rate() / 2) * ana.frequencyBinCount); }

  /* The note the ear takes as "the" pitch: not simply the loudest bin — a kick drum would win
     every time — but the LOWEST clear peak in a musical range. That is usually the fundamental,
     and it keeps the reading from jumping an octave whenever an overtone grows louder. */
  function findF0() {
    if (!ana) return { f: 0, v: 0 };
    var a = Math.max(2, binOf(62)), z = Math.min(binOf(1300), ana.frequencyBinCount - 2), k, mx = 0;
    for (k = a; k <= z; k++) if (freq[k] > mx) mx = freq[k];
    if (!mx) return { f: 0, v: 0 };
    var gate = mx * .72, bi = -1;
    for (k = a; k <= z; k++) {
      if (freq[k] >= gate && freq[k] >= freq[k - 1] && freq[k] >= freq[k + 1]) { bi = k; break; }
    }
    if (bi < 0) return { f: 0, v: 0 };
    /* centre of gravity of the three bins around the peak, for a steadier number */
    var lo = freq[bi - 1], hi = freq[bi + 1], s = lo + freq[bi] + hi;
    return { f: hzOf(bi + (s ? (hi - lo) / s : 0)), v: mx / 255 };
  }
  function level() {
    var s = 0, n = wave.length;
    for (var k = 0; k < n; k++) { var x = (wave[k] - 128) / 128; s += x * x; }
    return Math.sqrt(s / n);
  }
  function dur() { return (au.duration && isFinite(au.duration)) ? au.duration : 0; }

  /* ---------- canvas ---------- */
  function box() {
    var w = cv.clientWidth || 1000, h = Math.round(w * 420 / 1000),
        r = Math.min(window.devicePixelRatio || 1, 2);
    if (cv.width !== Math.round(w * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); }
    ctx.setTransform(r, 0, 0, r, 0, 0);
    return { w: w, h: h, narrow: w < 480 };
  }
  function mono(L, s) { return "500 " + (L.narrow ? 12 : 10.5) + "px 'IBM Plex Mono', ui-monospace, monospace"; }
  function num(L, s, x, y, al, big) {
    ctx.font = big
      ? "500 " + (L.narrow ? 17 : 22) + "px 'IBM Plex Mono', ui-monospace, monospace"
      : mono(L);
    ctx.fillStyle = rgba(FG, big ? .82 : .45);
    ctx.textAlign = al || "left"; ctx.textBaseline = "alphabetic";
    ctx.fillText(s, x, y); ctx.textAlign = "left";
  }
  function wipe(L) {
    ctx.fillStyle = "#FFFDF6"; ctx.fillRect(0, 0, L.w, L.h);
  }
  function fmtHz(f) { return f >= 1000 ? (f / 1000).toFixed(1) + "k" : String(Math.round(f)); }

  /* pass 1: the pitch line, on a log scale between F_LO and F_HI */
  var F_LO = 55, F_HI = 2500;
  function yHz(f, L) {
    var t = (Math.log(Math.max(F_LO, Math.min(F_HI, f))) - Math.log(F_LO)) / (Math.log(F_HI) - Math.log(F_LO));
    return L.h - 30 - t * (L.h - 58);
  }
  function drawPitch(L) {
    wipe(L);
    var x0 = L.narrow ? 36 : 46, x1 = L.w - (L.narrow ? 62 : 96), k, g;
    /* octave lines */
    ctx.lineWidth = 1; ctx.strokeStyle = rgba(FG, .11);
    var MK = L.narrow ? [110, 440, 1760] : [110, 220, 440, 880, 1760];
    for (k = 0; k < MK.length; k++) {
      g = Math.round(yHz(MK[k], L)) + .5;
      ctx.beginPath(); ctx.moveTo(x0, g); ctx.lineTo(x1 + 2, g); ctx.stroke();
      num(L, fmtHz(MK[k]), x0 - 6, g + 3.5, "right");
    }
    /* the live spectrum, as a soft comb on the right */
    if (ana) {
      ctx.fillStyle = rgba(GOLD, .55);
      var b0 = binOf(F_LO), b1 = binOf(F_HI);
      for (k = b0; k < b1; k += 2) {
        var m = freq[k] / 255;
        if (m > .05) ctx.fillRect(x1 + 8, yHz(hzOf(k), L) - .8, m * (L.narrow ? 44 : 72), 1.6);
      }
    }
    /* the line */
    if (trace.length > 1) {
      ctx.lineWidth = 2.2; ctx.lineJoin = "round"; ctx.lineCap = "round";
      ctx.strokeStyle = rgba(INK, .95); ctx.beginPath();
      var open = false;
      for (k = 0; k < trace.length; k++) {
        var p = trace[k], x = x0 + (x1 - x0) * (k / (NT - 1));
        if (!p) { open = false; continue; }
        if (!open) { ctx.moveTo(x, yHz(p, L)); open = true; } else ctx.lineTo(x, yHz(p, L));
      }
      ctx.stroke();
      var lp = trace[trace.length - 1];
      if (lp) {
        var ly = yHz(lp, L);
        ctx.fillStyle = rgba(GOLD, 1); ctx.beginPath(); ctx.arc(x1, ly, 4.5, 0, PI2); ctx.fill();
        ctx.strokeStyle = rgba(INK, .8); ctx.lineWidth = 1.2; ctx.stroke();
        num(L, fmtHz(lp) + " Hz", x0, 26, "left", true);
      }
    }
  }

  /* pass 2: the overtones above the lowest note */
  function drawTimbre(L) {
    wipe(L);
    var x0 = L.narrow ? 24 : 46, x1 = L.w - x0, base = L.h - 34, top = 46, N = 10, k;
    ctx.lineWidth = 1; ctx.strokeStyle = rgba(FG, .14);
    ctx.beginPath(); ctx.moveTo(x0, base + .5); ctx.lineTo(x1, base + .5); ctx.stroke();
    var p = findF0(), f0 = p.v > .08 ? p.f : 0, m = [], mx = 0;
    for (k = 1; k <= N; k++) {
      var v = 0;
      if (f0) {
        var b = binOf(f0 * k);
        for (var j = Math.max(0, b - 2); j <= Math.min(ana.frequencyBinCount - 1, b + 2); j++) v = Math.max(v, freq[j]);
      }
      m.push(v); if (v > mx) mx = v;
    }
    /* each bar against the tallest of the ten, so the shape shows and not the volume */
    if (mx < 20) mx = 20;
    for (k = 1; k <= N; k++) {
      var cx = x0 + (x1 - x0) * ((k - .5) / N), bw = (x1 - x0) / N * .5,
          bh = Math.max(1.5, (m[k - 1] / mx) * (base - top));
      ctx.fillStyle = k === 1 ? rgba(INK, .95) : rgba(GOLD, .92);
      ctx.fillRect(cx - bw / 2, base - bh, bw, bh);
      if (k === 1 || k === 2 || k === 4 || k === 8) num(L, "×" + k, cx, base + 15, "center");
    }
    if (f0) num(L, fmtHz(f0) + " Hz", x0, top - 14, "left", true);
  }

  /* pass 3: the loudness of the whole excerpt */
  function drawShape(L) {
    wipe(L);
    var x0 = L.narrow ? 24 : 46, x1 = L.w - x0, base = L.h - 34, top = 44, k;
    ctx.lineWidth = 1; ctx.strokeStyle = rgba(FG, .14);
    ctx.beginPath(); ctx.moveTo(x0, base + .5); ctx.lineTo(x1, base + .5); ctx.stroke();
    var mx = 0; for (k = 0; k < NE; k++) if (env[k] > mx) mx = env[k];
    if (mx < .0005) mx = .0005;
    ctx.beginPath(); ctx.moveTo(x0, base);
    for (k = 0; k < NE; k++) ctx.lineTo(x0 + (x1 - x0) * (k / (NE - 1)), base - (env[k] / mx) * (base - top));
    ctx.lineTo(x1, base); ctx.closePath();
    ctx.fillStyle = rgba(INK, .18); ctx.fill();
    ctx.strokeStyle = rgba(INK, .9); ctx.lineWidth = 1.6; ctx.stroke();
    var D = dur();
    num(L, "0:00", x0, base + 15, "left");
    if (D) num(L, mmss(D), x1, base + 15, "right");
    if (D) {
      var t = Math.max(0, Math.min(1, au.currentTime / D)), px = x0 + (x1 - x0) * t;
      ctx.strokeStyle = rgba(GOLD, 1); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(px, top - 10); ctx.lineTo(px, base); ctx.stroke();
      ctx.fillStyle = rgba(GOLD, 1); ctx.beginPath(); ctx.arc(px, top - 12, 4, 0, PI2); ctx.fill();
    }
  }

  function draw() {
    var L = box();
    if (pass === 1) drawPitch(L); else if (pass === 2) drawTimbre(L); else drawShape(L);
  }

  /* ---------- the loop ---------- */
  function readSound() {
    if (!ana) return;
    ana.getByteFrequencyData(freq);
    ana.getByteTimeDomainData(wave);
    var p = findF0(), f = p.v > .12 ? p.f : 0;
    if (f) {
      /* ease the line towards the new reading, unless the note really jumped */
      var prev = trace.length ? trace[trace.length - 1] : 0;
      if (prev && f / prev < 1.5 && prev / f < 1.5) f = Math.exp(.55 * Math.log(f) + .45 * Math.log(prev));
    }
    trace.push(f || null);
    while (trace.length > NT) trace.shift();
    var D = dur();
    if (D) {
      var k = Math.max(0, Math.min(NE - 1, Math.floor(au.currentTime / D * NE))), v = level();
      if (v > env[k]) env[k] = v;
    }
  }
  function tick(now) {
    raf = 0;
    if (!seen) return;
    if (playing) readSound();
    var gap = RM ? 240 : 0;
    if (!gap || now - lastDraw > gap) { draw(); lastDraw = now; }
    if (playing) raf = requestAnimationFrame(tick);
  }
  function loop() { if (!raf && seen) raf = requestAnimationFrame(tick); }
  function halt() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }

  /* ---------- the whole curve for pass 3, read from the file ---------- */
  function fullEnvelope() {
    if (envTried || !ac || !window.fetch) return;
    envTried = true;
    try {
      fetch("audio/elysium.mp3").then(function (r) { return r.arrayBuffer(); }).then(function (b) {
        return new Promise(function (ok, no) {
          var pr = ac.decodeAudioData(b, ok, no);
          if (pr && pr.then) pr.then(ok, no);
        });
      }).then(function (buf) {
        var ch = buf.getChannelData(0), n = ch.length, out = [], per = Math.floor(n / NE) || 1, k, j;
        for (k = 0; k < NE; k++) {
          var s = 0, a = k * per, z = Math.min(n, a + per);
          for (j = a; j < z; j++) s += ch[j] * ch[j];
          out.push(Math.sqrt(s / Math.max(1, z - a)));
        }
        env = out;
        if (pass === 3) { draw(); loop(); }
      })["catch"](function () {});
    } catch (e) {}
  }

  /* ---------- passes, buttons, state ---------- */
  function mmss(t) {
    if (!isFinite(t) || t < 0) t = 0;
    var m = Math.floor(t / 60), s = Math.floor(t % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }
  function paint() {
    go.setAttribute("aria-pressed", playing ? "true" : "false");
    golb.textContent = playing ? "Pause" : "Play";
  }
  function setPass(n, restart) {
    pass = n;
    for (var k = 0; k < steps.length; k++) {
      var p = +steps[k].getAttribute("data-pass");
      steps[k].className = "ls-step" + (p === n ? " is-on" : (p < n ? " is-done" : ""));
      steps[k].setAttribute("aria-current", p === n ? "true" : "false");
    }
    for (k = 0; k < legs.length; k++) legs[k].className = (k === n - 1 ? "is-on" : "");
    next.disabled = (n >= 3);
    if (n === 3) fullEnvelope();
    if (restart) { trace = []; try { au.currentTime = 0; } catch (e) {} }
    draw(); loop();
  }
  function start() {
    say("listen137");
    audio();
    var pr = au.play();
    if (pr && pr["catch"]) pr["catch"](function () {});
    /* the engine may need the beat of the tap to wake; try again right after */
    graph(); setTimeout(graph, 120); setTimeout(graph, 500);
  }

  go.addEventListener("click", function () { if (playing) au.pause(); else start(); });
  next.addEventListener("click", function () { if (pass < 3) setPass(pass + 1, true); });
  again.addEventListener("click", function () { trace = []; try { au.currentTime = 0; } catch (e) {} if (!playing) start(); else draw(); });
  for (var s = 0; s < steps.length; s++) (function (el) {
    el.addEventListener("click", function () {
      var n = +el.getAttribute("data-pass");
      setPass(n, n !== pass);
    });
  })(steps[s]);

  au.addEventListener("play", function () { playing = true; paint(); again.hidden = false; loop(); });
  au.addEventListener("pause", function () { playing = false; paint(); halt(); draw(); });
  au.addEventListener("ended", function () {
    playing = false; paint(); halt();
    if (pass < 3) setPass(pass + 1, true); else draw();
  });
  au.addEventListener("timeupdate", function () { tEl.textContent = mmss(au.currentTime); if (pass === 3 && !playing) draw(); });
  au.addEventListener("loadedmetadata", function () { draw(); });

  document.addEventListener("ss:audio", function (e) { if (e.detail !== "listen137" && playing) au.pause(); });
  document.addEventListener("visibilitychange", function () { if (document.hidden && playing) au.pause(); });
  try {
    new MutationObserver(function () {
      if (root.getAttribute("data-side") === "night" && playing) au.pause();
    }).observe(root, { attributes: true, attributeFilter: ["data-side"] });
  } catch (e) {}

  if (window.IntersectionObserver) {
    new IntersectionObserver(function (es) {
      seen = es[0].isIntersecting;
      /* off screen the drawing stops; the sound keeps going, so you can scroll and listen */
      if (seen) { draw(); loop(); } else halt();
    }, { rootMargin: "140px" }).observe(sec);
  } else { seen = true; }

  window.addEventListener("resize", function () { if (seen) draw(); }, { passive: true });

  paint(); setPass(1, false);
})();

/* © Zschornak Entertainment · sethschwarz.com · SSDR-A440 */;window.SSDR="A440 · Zschornak Entertainment · sethschwarz.com";