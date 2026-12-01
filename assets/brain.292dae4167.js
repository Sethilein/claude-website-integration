
/* ===== brain.js ===== */
/* Seth Schwarz · Day & Night site
   brain.js · the brain model beside the Chladni plate in the doctor's frequency lab (#dLab, day side only). Version 2, 14 Nov 2026.

   A model, not a recording. Three layers, each named on the page:

   1. The engine. Six neural masses, three per side, of the kind research simulators are built from (Jansen & Rit 1995).
      The hearing cortex has fast synapses and a damped resonance near 40 Hz (after David & Friston 2003); the two masses
      of the wider cortex have the standard column's rhythm near 10 Hz. They run in real time at 2 kHz and are driven by
      the sound's envelope as it reaches the thalamus. Their summed output is the simulated EEG; its spectrum and its
      beat-locked average are drawn in the scope under the brain.
   2. The cells. About 270 dots: brainstem, thalamus, hearing cortex, wider cortex. Each is a spiking cell that reads its
      mass. How strongly a mass follows the beat (measured from its output, as a lock-in amplifier would) sets how tightly
      its cells gather at one point of the cycle; the phase it follows with sets where. Cells in the wider cortex join over
      seconds, not at once: that slow recruitment is an assumption of the picture, and the note says so.
   3. The picture. A glass brain in three dimensions, turned by dragging. The hearing pathway is drawn with the delays known
      from evoked potentials (brainstem inside 10 ms, cortex 10 to 50 ms). A binaural beat reaches less of the cortex than a
      beat that is physically in the sound, and none of it above about 30 Hz, where the two tones no longer fuse.

   The number on screen is the vector strength of the simulated spikes: 0 = every cell on its own clock,
   100 = every cell on the same beat. The cells are drawn slowed down by a whole factor, so the dots never pulse more than
   three times a second; the scope runs in real time, and a line that wiggles is not a light that flashes.

   Sources named on the page:
     Ingendoh, Posny & Heine, PLOS ONE 2023, doi:10.1371/journal.pone.0286023
     Orozco Perez, Dumas & Lehmann, eNeuro 2020, doi:10.1523/ENEURO.0232-19.2020
     Jansen & Rit, Biological Cybernetics 1995, doi:10.1007/BF00199471
     Galambos, Makeig & Talmachoff, PNAS 1981, doi:10.1073/pnas.78.4.2643

   It follows the lab's own controls (frequency slider, presets, Schumann switch, pitch fader, Play) and adds
   three sounds of its own. No dependencies. Nothing is recorded, stored or sent. */
(function () {
  "use strict";
  var lab = document.getElementById("dLab"); if (!lab) return;
  var vis = lab.querySelector(".fl-vis"), inp = lab.querySelector(".fl-in"), gen = lab.querySelector(".fl-note");
  if (!vis || !inp || !gen || !window.Path2D) return;
  var schBtn = lab.querySelector(".fl-sch"), playBtn = lab.querySelector(".fl-play"), pin = lab.querySelector(".fl-pin");
  var AC = window.AudioContext || window.webkitAudioContext;
  function mq(q) { return !!(window.matchMedia && window.matchMedia(q).matches); }
  var calm = mq("(prefers-reduced-motion: reduce)"), coarse = mq("(pointer: coarse)");
  var TEST = window.SSBrainTest || {}, SPEED = TEST.fast || 1;
  var TAU = 2 * Math.PI, FMIN = 1, FMAX = 45, KAPPA = 3.2, I0K = 5.7472, MYID = "brain-d", WIN = 2.4;
  var KINDS = [["bin", "Binaural beat", "Headphones. One tone per ear."], ["mon", "Ordinary beat", "Two tones, mixed in the air."], ["pul", "Pulsed tone", "One tone, on and off."]];
  var NAME = { bin: "Binaural beat", mon: "Ordinary beat", pul: "Pulsed tone" };
  // seconds after the sound reaches the ear: the waves of the auditory brainstem response, then thalamus and cortex
  var T_AT = { ear: 0, cn: .0027, ol: .0038, ic: .0057, th: .0085, ac: .014 };

  function band(f) { return f < 4 ? "delta" : f <= 8 ? "theta" : f < 12 ? "alpha" : f < 30 ? "beta" : "gamma"; }
  function toF(v) { return FMIN * Math.pow(FMAX / FMIN, v / 1000); }
  function fmt(f) { return f < 10 ? f.toFixed(2) : f.toFixed(1); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function frac(v) { return v - Math.floor(v); }
  function hz(v) { return (Math.abs(v - Math.round(v)) < .05 ? Math.round(v) : v.toFixed(1)) + " Hz"; }
  function slowFor(f) { return Math.max(1, Math.ceil(f / 3 - 1e-9)); }          // whole factor: every n-th beat of the sound meets a pulse on screen
  function vm(x) { return Math.exp(KAPPA * Math.cos(x)) / I0K; }                // von Mises, mean 1 over a cycle
  function bessI0(x) { var s = 1, t = 1, q = x * x / 4; for (var k = 1; k < 12; k++) { t *= q / (k * k); s += t; } return s; }
  function bessRatio(x) { var q = x * x / 4, t0 = 1, s0 = 1, t1 = 1, s1 = 1; for (var k = 1; k < 12; k++) { t0 *= q / (k * k); s0 += t0; t1 *= q / (k * (k + 1)); s1 += t1; } return x / 2 * s1 / s0; }   // I1 / I0: the vector strength of a cell with that kappa
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  // ---------- the engine: six neural masses behind the dots ----------
  // Each mass is a Jansen-Rit cortical column (Biol Cybern 1995): pyramidal cells, excitatory and inhibitory
  // interneurons, three synaptic kernels. Two kinds are used:
  //   hearing cortex  fast synapses (after David & Friston, NeuroImage 2003): a damped resonance near 40 Hz
  //   wider cortex    the standard column: its own rhythm near 10 Hz
  // Per side: thalamus -> hearing cortex -> nearer cortex -> farther cortex, with conduction delays.
  // Everything below runs in real time at 2 kHz; the picture is drawn slowed down, the numbers are not.
  function Engine(rand) {
    var DT = 0.0005, E0 = 2.5, V0 = 6, RS = 0.56, TAU2 = 2 * Math.PI;
    var D_IN = 170, K_AN = 70, K_NF = 25, DB = 0.2, L_CTX = 0.014, NB = 48;
    function S(v) { return 2 * E0 / (1 + Math.exp(RS * (V0 - v))); }
    function gauss() { var u = 0, v; while (!u) u = rand(); v = rand(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU2 * v); }
    function Mass(a, b, C, p0, delay) {
      this.a = a; this.b = b; this.A = 3.25 * a / 100; this.B = 22 * b / 50; this.C = C; this.p0 = p0;
      this.ea = Math.exp(-a * DT); this.eb = Math.exp(-b * DT);
      this.y0 = 0; this.y1 = 0; this.y2 = 0; this.v0 = 0; this.v1 = 0; this.v2 = 0; this.out = 0; this.ou = 0;
      this.ring = new Float32Array(64); this.ri = 0; this.delay = delay || 1; this.sbar = 0;
      this.bar = 0; this.zc = 0; this.zs = 0; this.amp = 0; this.lag = 0;
    }
    Mass.prototype.step = function (drive, ouK, ouS) {
      var C = this.C, a = this.a, b = this.b, d, w, yss;
      this.ou = this.ou * ouK + ouS * gauss();
      var u0 = S(this.y1 - this.y2), u1 = this.p0 + this.ou + drive + 0.8 * C * S(C * this.y0), u2 = 0.25 * C * S(0.25 * C * this.y0);
      yss = this.A * u0 / a; d = this.y0 - yss; w = this.v0 + a * d; this.y0 = yss + (d + w * DT) * this.ea; this.v0 = (this.v0 - a * w * DT) * this.ea;
      yss = this.A * u1 / a; d = this.y1 - yss; w = this.v1 + a * d; this.y1 = yss + (d + w * DT) * this.ea; this.v1 = (this.v1 - a * w * DT) * this.ea;
      yss = this.B * u2 / b; d = this.y2 - yss; w = this.v2 + b * d; this.y2 = yss + (d + w * DT) * this.eb; this.v2 = (this.v2 - b * w * DT) * this.eb;
      this.out = this.y1 - this.y2;
      var sv = S(this.out); this.sbar += (sv - this.sbar) * (DT / 1.0); this.ri = (this.ri + 1) & 63; this.ring[this.ri] = sv - this.sbar;
      return this.out;
    };
    Mass.prototype.past = function () { return this.ring[(this.ri - this.delay) & 63]; };
    function side(k) {                                       // k detunes the two sides a little, as two real hemispheres differ
      return { A: new Mass(520, 260, 110, 150, 24), N: new Mass(100 * k, 50 * k, 120, 220, 32), F: new Mass(96 * k, 48 * k, 120, 220, 1) };
    }
    var hem = [side(1.03), side(0.98)], all = [hem[0].A, hem[0].N, hem[0].F, hem[1].A, hem[1].N, hem[1].F];
    var phi = 0, f = 6, kind = null, t = 0, n = 0, ouK = Math.exp(-DT / 0.008), ouS = 25 * Math.sqrt(1 - ouK * ouK);
    var eegBar = 0, eeg = 0, box = 0, EN = 1024, ering = new Float32Array(EN), ei = 0, avg = new Float32Array(NB), avgN = 0;
    function env(k, ph, ff) {                                 // what reaches the thalamus, 0..1, for a beat phase
      if (k === "mon") return Math.abs(Math.cos(ph / 2));
      if (k === "pul") { var q = 0.5 + 2.2 * Math.cos(ph); return q < 0 ? 0 : q > 1 ? 1 : q; }
      if (k === "bin") { var g = (32 - ff) / 6; g = g < 0 ? 0 : g > 1 ? 1 : g; return (1 + DB * g * Math.cos(ph)) / (1 + DB); }
      return 0;
    }
    function step(dt, drive) {                                // dt seconds of real time; drive 0..1 fades the sound in and out
      var steps = Math.round(dt / DT), kL = DT / Math.min(2.5, Math.max(0.8, 5 / f)), kW = DT / 4, kB = DT / 0.6, kA = Math.min(0.5, DT * NB / 2.5), i, h, m, j, x, c, s, e;
      if (steps > 400) steps = 400;
      for (i = 0; i < steps; i++) {
        phi += TAU2 * f * DT; if (phi > TAU2) phi -= TAU2;
        var inp = kind ? D_IN * drive * env(kind, phi - TAU2 * f * L_CTX, f) : 0;
        c = Math.cos(phi); s = Math.sin(phi); e = 0;
        for (h = 0; h < 2; h++) {
          var H = hem[h];
          H.A.step(inp, ouK, ouS); H.N.step(K_AN * H.A.past(), ouK, ouS); H.F.step(K_NF * H.N.past(), ouK, ouS);
          e += 0.2 * (H.A.out + H.N.out + H.F.out);
        }
        for (j = 0; j < 6; j++) { m = all[j]; m.bar += (m.out - m.bar) * kB; x = m.out - m.bar; h = j % 3 ? kW : kL; m.zc += (x * c - m.zc) * h; m.zs += (x * s - m.zs) * h; }
        eegBar += (e - eegBar) * (DT / 0.4); eeg = e - eegBar;
        j = Math.floor(phi / TAU2 * NB); if (j >= NB) j = NB - 1; avg[j] += (eeg - avg[j]) * kA;
        box += eeg; if (++n % 8 === 0) { ei = (ei + 1) % EN; ering[ei] = box / 8; box = 0; }
      }
      t += steps * DT;
      for (j = 0; j < 6; j++) { m = all[j]; m.amp = 2 * Math.sqrt(m.zc * m.zc + m.zs * m.zs); m.lag = Math.atan2(m.zs, m.zc) / TAU2; if (m.lag < 0) m.lag += 1; }
      return steps;
    }
    var HANN = new Float32Array(513); (function () { for (var i = 0; i <= 512; i++) HANN[i] = 0.25 - 0.25 * Math.cos(TAU2 * i / 512); })();   // half a Hann window: two samples are added below
    function spectrum(freqs) {                                // amplitude at each frequency, read at 125 Hz. The window shrinks as the frequency rises (constant Q),
      var out = [], k, i;                                     // so that a line between two points of a logarithmic axis is still caught: 4 s at the bottom, about half a second at 40 Hz
      for (k = 0; k < freqs.length; k++) {
        var fr = freqs[k], N = Math.min(EN >> 1, Math.max(24, Math.round(125 * Math.min(4, 21.8 / fr)))), start = ei - 2 * N + 1 + 2 * EN, w = TAU2 * fr / 125, cw = Math.cos(w), sw = Math.sin(w), cr = 1, ci = 0, re = 0, im = 0, tmp, sc = 512 / (N - 1);
        for (i = 0; i < N; i++) { var v = (ering[(start + 2 * i) % EN] + ering[(start + 2 * i + 1) % EN]) * HANN[(i * sc) | 0]; re += v * cr; im += v * ci; tmp = cr * cw - ci * sw; ci = cr * sw + ci * cw; cr = tmp; }
        out.push(4 * Math.sqrt(re * re + im * im) / N);
      }
      return out;
    }
    function trace(N, out) { N = Math.min(N, EN); for (var i = 0; i < N; i++) out[i] = ering[(ei - N + 1 + i + EN) % EN]; return N; }
    return { DT: DT, NB: NB, L_CTX: L_CTX, hem: hem, env: env, step: step, spectrum: spectrum, trace: trace, avg: avg,
      set: function (nf, nk) { if (nk !== kind) { kind = nk; } f = nf; },
      phase: function () { return phi; }, time: function () { return t; }, eeg: function () { return eeg; }, count: function () { return n >> 3; }, S: S };
  }
  // ---------- end of the engine ----------

  // ---------- geometry: a glass brain, in millimetres (x to the listener's right, y forward, z up) ----------
  var CER = [[34, -18, 27, 33, 84, 47], [30, 36, 21, 28, 34, 35], [26, -74, 10, 25, 30, 32], [46, -12, -27, 20, 44, 16]];   // one hemisphere: centre x y z, radii
  var CBL = [[24, -60, -44, 28, 27, 19], [-24, -60, -44, 28, 27, 19], [0, -64, -42, 14, 22, 17]];
  var STEM = [[0, -26, -8, 11], [0, -22, -30, 14.5], [0, -36, -52, 9.5], [0, -40, -66, 8]];                                    // a chain of spheres: midbrain, pons, medulla
  var MID = 2.5;                                                                                                              // half the gap between the hemispheres
  var POS = { ear: [86, -14, -30], cn: [12, -38, -40], ol: [7, -31, -36], ic: [7, -35, -12], th: [17, -26, -6], ac: [46, -20, 8] };
  function blob(L, x, y, z) { var s = 0; for (var i = 0; i < L.length; i++) { var q = L[i], a = (x - q[0]) / q[3], b = (y - q[1]) / q[4], c = (z - q[2]) / q[5], e = a * a + b * b + c * c; s += 1 / (e * e * e + 1e-9); } return s > 1; }   // inside a smooth union of ellipsoids
  function inHem(x, y, z) { return x > MID && blob(CER, x, y, z); }
  function inCbl(x, y, z) { return blob(CBL, x, y, z); }
  function inStem(x, y, z) {
    for (var i = 0; i < STEM.length - 1; i++) { var a = STEM[i], b = STEM[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
      var t = clamp(((x - a[0]) * dx + (y - a[1]) * dy + (z - a[2]) * dz) / (dx * dx + dy * dy + dz * dz), 0, 1), r = a[3] + (b[3] - a[3]) * t;
      if (Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t, z - a[2] - dz * t) < r) return true; }
    return false;
  }
  function normalOf(inside, x, y, z) {                       // points out of the shape: the direction in which "inside" ends soonest
    var e = 1.5, n = [0, 0, 0], k, d = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1], [.58, .58, .58], [-.58, .58, .58], [.58, -.58, .58], [.58, .58, -.58], [-.58, -.58, .58], [-.58, .58, -.58], [.58, -.58, -.58], [-.58, -.58, -.58]];
    for (k = 0; k < d.length; k++) if (!inside(x + d[k][0] * e * 2, y + d[k][1] * e * 2, z + d[k][2] * e * 2)) { n[0] += d[k][0]; n[1] += d[k][1]; n[2] += d[k][2]; }
    var l = Math.hypot(n[0], n[1], n[2]) || 1; return [n[0] / l, n[1] / l, n[2] / l];
  }
  // Points on the surface of a shape, evenly spread: rays from seed points, the outermost crossing, then a minimum distance.
  function surface(inside, seeds, R, want, dmin, keep, tries) {
    var out = [], grid = {}, cell = dmin, n = 0;
    while (out.length < want && n++ < tries) {
      var sd = seeds[Math.floor(R() * seeds.length)], u = 2 * R() - 1, a = TAU * R(), q = Math.sqrt(1 - u * u), dx = q * Math.cos(a), dy = q * Math.sin(a), dz = u, t = 108;
      while (t > 0 && !inside(sd[0] + dx * t, sd[1] + dy * t, sd[2] + dz * t)) t -= 6;
      if (t <= 0) continue;
      var lo = t, hi = t + 6; for (var k = 0; k < 8; k++) { var m = (lo + hi) / 2; if (inside(sd[0] + dx * m, sd[1] + dy * m, sd[2] + dz * m)) lo = m; else hi = m; }
      var x = sd[0] + dx * lo, y = sd[1] + dy * lo, z = sd[2] + dz * lo;
      if (keep && !keep(x, y, z)) continue;
      var gx = Math.floor(x / cell), gy = Math.floor(y / cell), gz = Math.floor(z / cell), ok = true, i, j, l;
      for (i = -1; i <= 1 && ok; i++) for (j = -1; j <= 1 && ok; j++) for (l = -1; l <= 1 && ok; l++) { var b = grid[(gx + i) + "," + (gy + j) + "," + (gz + l)]; if (b) for (var w = 0; w < b.length; w++) { var p = b[w]; if ((p[0] - x) * (p[0] - x) + (p[1] - y) * (p[1] - y) + (p[2] - z) * (p[2] - z) < dmin * dmin) { ok = false; break; } } }
      if (!ok) continue;
      var pt = [x, y, z]; (grid[gx + "," + gy + "," + gz] = grid[gx + "," + gy + "," + gz] || []).push(pt); out.push(pt);
    }
    return out;
  }
  function buildBrain(R, dense) {                            // returns the steps; run them in order, one per idle slice
    // folds: where a slow random wave crosses zero, the dots sit closer together and read as a sulcus
    var W = [], i; for (i = 0; i < 6; i++) { var u = 2 * R() - 1, a = TAU * R(), q = Math.sqrt(1 - u * u), k = TAU / (17 + 9 * R()); W.push([q * Math.cos(a) * k, q * Math.sin(a) * k, u * k, TAU * R()]); }
    function fold(x, y, z) { var s = 0; for (var j = 0; j < 6; j++) s += Math.sin(W[j][0] * x + W[j][1] * y + W[j][2] * z + W[j][3]); return s / 6; }
    var seedsH = CER.map(function (q) { return [q[0], q[1], q[2]]; }), B = { shell: [], cells: [], anchor: null };
    B.steps = [function () {
      surface(inHem, seedsH, R, dense ? 1700 : 1150, dense ? 2.7 : 3.3, function (x, y, z) { var f = fold(x, y, z); return R() < .07 + .93 * Math.exp(-f * f / .011); }, 90000).forEach(function (p) {
        var nr = p[0] < MID + .4 ? [-1, 0, 0] : normalOf(inHem, p[0], p[1], p[2]), f = fold(p[0], p[1], p[2]), w = Math.exp(-f * f / .011);
        B.shell.push({ x: p[0], y: p[1], z: p[2], nx: nr[0], ny: nr[1], nz: nr[2], w: w, k: 0 }); B.shell.push({ x: -p[0], y: p[1], z: p[2], nx: -nr[0], ny: nr[1], nz: nr[2], w: w, k: 0 }); });
    }, function () {
      surface(inCbl, [[18, -60, -44], [-18, -60, -44], [0, -62, -42]], R, dense ? 420 : 260, dense ? 3.2 : 4.1, function (x, y, z) { return R() < .25 + .75 * Math.pow(.5 + .5 * Math.sin(z * TAU / 5.2 + y * .05), 2); }, 30000)
        .forEach(function (p) { var nr = normalOf(inCbl, p[0], p[1], p[2]); B.shell.push({ x: p[0], y: p[1], z: p[2], nx: nr[0], ny: nr[1], nz: nr[2], w: .5, k: 1 }); });
      surface(inStem, STEM.map(function (q) { return [q[0], q[1], q[2]]; }), R, dense ? 170 : 110, dense ? 3.4 : 4.2, null, 20000)
        .forEach(function (p) { var nr = normalOf(inStem, p[0], p[1], p[2]); B.shell.push({ x: p[0], y: p[1], z: p[2], nx: nr[0], ny: nr[1], nz: nr[2], w: .5, k: 2 }); });
    }, function () {
      // where the hearing cortex meets the surface, per side
      var t = 0; while (inHem(POS.ac[0] + t, POS.ac[1], POS.ac[2] + .15 * t)) t += .5; var anchor = B.anchor = [POS.ac[0] + t - 3, POS.ac[1], POS.ac[2] + .15 * t];
      // the cells: on the outer surface, a little under it, never on the inner wall between the hemispheres
      surface(inHem, seedsH, R, dense ? 118 : 86, dense ? 13.2 : 15.4, function (x) { return x > 9; }, 40000).forEach(function (p) {
        var nr = normalOf(inHem, p[0], p[1], p[2]), x = p[0] - 2.5 * nr[0], y = p[1] - 2.5 * nr[1], z = p[2] - 2.5 * nr[2], d = Math.hypot(x - anchor[0], y - anchor[1], z - anchor[2]) / 190;
        B.cells.push({ x: x, y: y, z: z, s: 1, d: d }); B.cells.push({ x: -x, y: y, z: z, s: -1, d: d }); });
    }];
    return B;
  }

  // ---------- markup ----------
  var fig = document.createElement("figure"); fig.className = "brn"; fig.id = "dBrain";
  fig.innerHTML = '<canvas class="brn-cv" tabindex="0" role="img" aria-label="Model of a brain in three dimensions, drawn as a cloud of dots. Larger dots stand for nerve cells. With no sound they fire out of step. With a pulsing sound they fall into step, first along the hearing pathway. Drag, or use the arrow keys, to turn it."></canvas>' +
    '<div class="brn-views" role="group" aria-label="View of the brain model"><button type="button" class="brn-v" data-v="front" aria-pressed="true">Front</button><button type="button" class="brn-v" data-v="side" aria-pressed="false">Side</button><button type="button" class="brn-v" data-v="top" aria-pressed="false">Top</button></div>' +
    '<figcaption class="fl-cyc brn-cap"></figcaption>';
  var scope = document.createElement("figure"); scope.className = "brn-scope"; scope.id = "dBrainScope";
  scope.innerHTML = '<canvas class="brn-sc" role="img" aria-label="Three read-outs of the model: its simulated EEG in real time, the same signal averaged over one beat, and its spectrum from 1 to 45 hertz with a marker at the beat."></canvas><figcaption class="fl-cyc brn-scap">Simulated EEG · the model\'s output, not a measurement</figcaption>';
  vis.appendChild(fig); vis.appendChild(scope); vis.classList.add("has-brain");
  var row = document.createElement("div"); row.className = "fl-row brn-row";
  row.innerHTML = '<span class="brn-k">Brain model</span><div class="brn-seg" role="group" aria-label="Sound for the brain model">' +
    KINDS.map(function (k) { return '<button type="button" class="brn-b" data-k="' + k[0] + '" aria-pressed="false"><b>' + k[1] + '</b><i>' + k[2] + '</i></button>'; }).join("") +
    '</div><p class="brn-read"></p><span class="brn-live" aria-live="polite"></span>';
  var note = document.createElement("p"); note.className = "fl-note brn-note";
  note.innerHTML = '<b>The brain is a model, not a recording.</b> Behind the dots run six neural masses, the kind of model that research simulators are built from: each stands for a patch of cortex with its excitatory and inhibitory cells. ' +
    'The dots are cells that read those masses, the trace is the model\'s EEG and the spectrum shows which rhythms it holds. ' +
    'A pulsing sound makes cells along the hearing pathway fire in time with it; that much is measured in people, by EEG, as the auditory steady-state response. The brainstem answers within the first 10 ms, the hearing cortex after 10 to 50 ms. ' +
    'In people that response is largest near 40 Hz, and the model\'s hearing cortex is tuned to match. ' +
    'Its wider cortex has a rhythm of its own near 10 Hz and joins in most easily there. That part is an assumption of the model, not a finding about sound. ' +
    'How far the rhythm spreads, and whether it carries a brain into a theta state, is not settled: a 2023 review of fourteen EEG studies of binaural beats found five in favour, eight against and one mixed. ' +
    'A binaural beat is in neither ear. Each ear hears one steady tone, and the pulse is thought to arise in the brainstem, at the first station that listens to both. ' +
    'In a 2020 comparison it drove the cortex more weakly than an ordinary beat, and neither changed mood, so the model follows it less. ' +
    'Real recordings are fainter and less tidy than this picture. The cells are drawn slowed down, so that nothing flickers; the trace and the spectrum run in real time. ' +
    'Sources: <a href="https://doi.org/10.1371/journal.pone.0286023" target="_blank" rel="noopener">Ingendoh et al., PLOS ONE 2023</a> · ' +
    '<a href="https://doi.org/10.1523/ENEURO.0232-19.2020" target="_blank" rel="noopener">Orozco Perez et al., eNeuro 2020</a> · ' +
    '<a href="https://doi.org/10.1007/BF00199471" target="_blank" rel="noopener">Jansen &amp; Rit, Biol Cybern 1995</a> · ' +
    '<a href="https://doi.org/10.1073/pnas.78.4.2643" target="_blank" rel="noopener">Galambos et al., PNAS 1981</a>.';
  gen.parentNode.insertBefore(row, gen); gen.parentNode.insertBefore(note, gen.nextSibling);
  // on a phone the three sounds sit right under the brain; on a wide screen they follow the lab's own controls
  var small = window.matchMedia ? window.matchMedia("(max-width:760px)") : null;
  function place() { if (small && small.matches) vis.parentNode.insertBefore(row, vis.nextSibling); else gen.parentNode.insertBefore(row, gen); }
  place(); if (small) { if (small.addEventListener) small.addEventListener("change", place); else if (small.addListener) small.addListener(place); }
  var cv = fig.querySelector("canvas"), g = cv.getContext("2d"), cap = fig.querySelector(".brn-cap"), read = row.querySelector(".brn-read"), live = row.querySelector(".brn-live");
  var sc = scope.querySelector("canvas"), gs = sc.getContext("2d");
  var btns = Array.prototype.slice.call(row.querySelectorAll(".brn-b")), vbtns = Array.prototype.slice.call(fig.querySelectorAll(".brn-v"));

  // ---------- the cells ----------
  var units = [], rast = [], NC = 0, shell = [], fibres = [], ready = false;
  var plan = null, R0 = rng(20261114);
  function build() {                                                              // the last slice: turn the points into cells, stations and pathway
    var R = R0, B = plan;
    shell = B.shell;
    B.cells.forEach(function (q) { var aud = q.d < .14;
      units.push({ x: q.x, y: q.y, z: q.z, s: q.s, role: aud ? "aud" : "ctx", d: q.d, lag: 0, tc: aud ? 2 : 3 + 22 * q.d, m: 0, M: 0, g: 0, px: 0, py: 0, nr: 1, mz: 0, iz: 1 }); });
    NC = units.length;
    function add(role, n, jit, tc) { [-1, 1].forEach(function (s) { for (var i = 0; i < n; i++) { var u = 2 * R() - 1, a = R() * TAU, q = Math.sqrt(1 - u * u), r = Math.pow(R(), 1 / 3) * jit, p = POS[role];
      units.push({ x: s * p[0] + q * Math.cos(a) * r, y: p[1] + q * Math.sin(a) * r, z: p[2] + u * r, s: s, role: role, d: 0, lag: 0, tc: tc, m: 0, M: 0, g: 0, px: 0, py: 0, nr: 1, mz: 0, iz: 1 }); } }); }
    add("th", 6, 4.4, 1.2); add("ic", 3, 2.8, .9); add("ol", 4, 2.8, .6); add("cn", 3, 2.6, .6);
    var by = units.slice(0, NC).sort(function (a, b) { return a.d - b.d; });      // twelve cortex cells for the spike strip, near to far
    for (var k = 0; k < 12; k++) { var u2 = by[Math.round((k + .5) / 12 * (NC - 1))]; u2.row = k; u2.sp = []; rast.push(u2); }
    // the hearing pathway, ear to cortex, as lines in space; a segment before the first station that hears both ears carries a steady tone under a binaural beat
    function fibre(s, a, b, steady, sb, ctl) {
      var A = POS[a], Bq = POS[b], n = 8, pts = [], i; sb = sb || s;
      for (i = 0; i <= n; i++) { var u = i / n, v = 1 - u;
        if (ctl) pts.push([v * v * s * A[0] + 2 * v * u * s * ctl[0] + u * u * sb * Bq[0], v * v * A[1] + 2 * v * u * ctl[1] + u * u * Bq[1], v * v * A[2] + 2 * v * u * ctl[2] + u * u * Bq[2]]);
        else pts.push([s * A[0] + (sb * Bq[0] - s * A[0]) * u, A[1] + (Bq[1] - A[1]) * u, A[2] + (Bq[2] - A[2]) * u]); }
      fibres.push({ s: s, ta: T_AT[a], tb: T_AT[b], steady: steady, pts: pts, scr: new Float32Array(2 * (n + 1)) });
    }
    [-1, 1].forEach(function (s) {
      fibre(s, "ear", "cn", true); fibre(s, "cn", "ol", true); fibre(s, "cn", "ol", true, -s);
      fibre(s, "ol", "ic", false, s, [11, -37, -24]); fibre(s, "ic", "th", false); fibre(s, "th", "ac", false, s, [34, -25, -4]);
    });
    ready = true;
  }

  // ---------- state ----------
  var f = 6, labMode = "beat", kind = null, snd = null, ac = null;
  var tau = 0, drive = 0, vsC = 0, vsS = 0, vsN = 0, vs = 0, rate = 1, trT = [], trV = [];
  var W = 0, dpr = 1, col = {}, tDisp = 0, lastRead = "", stepSince = 0, said = "";
  var eng = Engine(Math.random), reg = [{ a: [0, 0, 0], c: [0, 0, 0], s: [0, 0, 0], lagA: 0 }, { a: [0, 0, 0], c: [0, 0, 0], s: [0, 0, 0], lagA: 0 }];
  var VIEWS = { front: [0, 0], side: [Math.PI / 2, 0], top: [Math.PI, -Math.PI / 2] };
  var yaw = 0, pitch = 0, goal = null, vdirty = true, shellCv = document.createElement("canvas"), sg = shellCv.getContext("2d");
  var cyw = 1, syw = 0, cpt = 1, spt = 0, OX = 0, OY = 0, SCL = 1, CEN = [0, -17, 4], pp = [0, 0, 0], earP = [[0, 0, 1], [0, 0, 1]], glowP = [[0, 0, 0], [0, 0, 0]], olP = [0, 0];
  var SW = 0, SH = 0, sdpr = 1, FQ = [], spec = [], specT = 0, eegMax = 1.2, tbuf = new Float32Array(512), hoverX = -1;
  (function () { for (var i = 0; i < 72; i++) { FQ.push(FMIN * Math.pow(FMAX / FMIN, i / 71)); spec.push(0); } })();

  function kf() { return Math.pow(2, (pin ? +pin.value || 0 : 0) / 1200); }
  // What the masses say, turned into what each cell does: how tightly it follows the beat (0..1) and at which point of the cycle.
  function targets() {
    var bin = kind === "bin", g30 = bin ? clamp((32 - f) / 6, 0, 1) : 1, a = !kind ? 0 : bin ? .8 * g30 : 1, first = frac(f * T_AT.ac), h, i, j;
    for (h = 0; h < 2; h++) {
      var H = eng.hem[h], r = reg[h], ms = [H.A, H.N, H.F];
      for (j = 0; j < 3; j++) { var v = kind ? clamp((ms[j].amp - (j ? .3 : .12)) / 1.3, 0, 1) : 0; r.a[j] = v; r.c[j] = v * Math.cos(TAU * ms[j].lag); r.s[j] = v * Math.sin(TAU * ms[j].lag); }
      r.lagA = H.A.lag;
    }
    for (i = 0; i < units.length; i++) {
      var u = units[i];
      if (i >= NC) {
        u.M = !kind ? 0 : u.role === "cn" ? (bin ? 0 : .92) : u.role === "ol" ? .92 * (bin ? g30 : 1) : u.role === "ic" ? .9 * a : .85 * a;
        u.lag = frac(f * T_AT[u.role]); continue;
      }
      var q = reg[u.s < 0 ? 0 : 1], wA = Math.exp(-u.d * u.d / .0256), wF = clamp((u.d - .25) / .2, 0, 1) * (1 - wA), wN = 1 - wA - wF;
      var zx = wA * q.c[0] + wN * q.c[1] + wF * q.c[2], zy = wA * q.s[0] + wN * q.s[1] + wF * q.s[2], lg = frac(Math.atan2(zy, zx) / TAU + 1);
      if (frac(first - lg + 1) < .25) lg = first;                                 // the picture keeps the order of the pathway: no cortical cell is drawn ahead of its own input
      u.M = Math.min(1, Math.hypot(zx, zy)); u.lag = lg;
    }
  }
  function sync() {                                                               // read the lab's own controls
    var nf, nm, p;
    if (schBtn && schBtn.getAttribute("aria-checked") === "true") { p = lab.querySelector('.fl-ov[aria-pressed="true"]'); nf = p ? +p.getAttribute("data-f") : 7.83; nm = "sch"; }
    else if ((p = lab.querySelector('.fl-pre[aria-pressed="true"]'))) { nf = +p.getAttribute("data-f"); nm = p.getAttribute("data-m") || "beat"; }
    else { nf = toF(+inp.value); nm = "beat"; }
    var labOn = !!playBtn && playBtn.getAttribute("aria-pressed") === "true";
    var nk = snd ? snd.kind : labOn ? (nm === "beat" ? "mon" : "pul") : null;
    var changed = nf !== f || nk !== kind || nm !== labMode;
    if (nf !== f) { f = nf; if (snd) retune(); }
    labMode = nm; kind = nk; eng.set(f, kind);
    if (changed) { targets(); ui(); }
  }

  // ---------- one step of the model ----------
  function step(dt) {
    var slow = slowFor(f), dtm = dt / slow, ph = TAU * f * tau, r0 = .85 * f, c = 0, s = 0, k = 0, dec = Math.exp(-dt / .11), i, n = Math.min(8, Math.max(1, Math.round(SPEED)));
    drive += ((kind ? 1 : 0) - drive) * (1 - Math.exp(-dt * SPEED / .5));
    for (i = 0; i < n; i++) eng.step(dt, drive);                                  // the masses, in real time
    for (i = 0; i < units.length; i++) {
      var u = units[i], tc = u.M > u.m ? u.tc : 1.5 + u.d * 6;
      u.m += (u.M - u.m) * (1 - Math.exp(-dt * SPEED / tc));
      u.g *= dec;
      var kp = KAPPA * u.m;                                                       // a cell that reads a sinusoidal potential through an exponential threshold fires von Mises: kappa = swing / steepness
      if (Math.abs(u.m - u.mz) > .004) { u.mz = u.m; u.iz = 1 / bessI0(kp); }
      if (Math.random() < r0 * Math.exp(kp * Math.cos(ph - TAU * u.lag)) * u.iz * dtm) {
        u.g = 1;
        if (u.sp) { u.sp.push(tDisp); if (u.sp.length > 90) u.sp.shift(); }
        if (i < NC) { k++; c += Math.cos(ph); s += Math.sin(ph); }
      }
    }
    var fd = Math.exp(-dt / 1.2); vsC = vsC * fd + c; vsS = vsS * fd + s; vsN = vsN * fd + k;
    vs = vsN > 8 ? Math.hypot(vsC, vsS) / vsN : 0;
    rate += ((NC && dtm ? k / (NC * r0 * dtm) : 1) - rate) * (1 - Math.exp(-dt / .07));
    trT.push(tDisp); trV.push(rate); while (trT.length && tDisp - trT[0] > WIN + .2) { trT.shift(); trV.shift(); }
    tau += dtm;
  }

  // ---------- the view ----------
  function proj(x, y, z) {                                                        // millimetres to canvas pixels; pp[2] is the depth, larger is nearer
    x -= CEN[0]; y -= CEN[1]; z -= CEN[2];
    var x1 = x * cyw - y * syw, y1 = x * syw + y * cyw, y2 = y1 * cpt - z * spt, z2 = y1 * spt + z * cpt, k = 1 / (1 - y2 / 900);
    pp[0] = OX - SCL * x1 * k; pp[1] = OY - SCL * z2 * k; pp[2] = y2;
  }
  function colours() { var cs = getComputedStyle(lab); function v(n, d) { return cs.getPropertyValue(n).trim() || d; }
    col = { fg: v("--fg", "#12102B"), mu: v("--muted", "#5E5A72"), line: v("--line", "rgba(18,16,43,.16)"), acc: v("--accent", "#8E6F1A"), hot: v("--hot", "#DFC166"), bg: v("--bg", "#FBFAF6"), well: v("--well", "#F1EEE4") }; }
  function size() {
    dpr = Math.min(coarse ? 1.5 : 2, window.devicePixelRatio || 1); var w = Math.round(cv.clientWidth * dpr);
    if (w) { colours(); if (w !== W) { W = w; cv.width = w; cv.height = w; shellCv.width = w; shellCv.height = w; vdirty = true; } }
    var cw = sc.clientWidth; if (cw) { var tall = cw < 560, ch = tall ? 292 : 176; if (sc.style.height !== ch + "px") sc.style.height = ch + "px"; sdpr = Math.min(coarse ? 1.5 : 2, window.devicePixelRatio || 1); var sw = Math.round(cw * sdpr), sh = Math.round(ch * sdpr); if (sw !== SW || sh !== SH) { SW = sw; SH = sh; sc.width = sw; sc.height = sh; } }
  }
  function layout() {                                                             // everything that only changes when the brain is turned or resized
    var S = W, i, j, u, p, c = sg, B = [[], [], [], [], [], []];
    cyw = Math.cos(yaw); syw = Math.sin(yaw); cpt = Math.cos(pitch); spt = Math.sin(pitch);
    OX = .5 * S; OY = .375 * S; SCL = S / 214 * (1 - .14 * Math.abs(spt));
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, S, S);
    for (i = 0; i < shell.length; i++) {                                          // the glass: dots are dark where the surface turns away, and along the folds
      p = shell[i]; proj(p.x, p.y, p.z);
      var ny = (p.nx * syw + p.ny * cyw) * cpt - p.nz * spt, rim = 1 - Math.abs(ny), fog = clamp(.62 + pp[2] / 260, .3, 1);
      var al = clamp((p.k ? .95 : .9) * (.12 + .5 * p.w + 1.05 * Math.pow(rim, 2.2)) * fog, 0, .95), r = ((p.k ? .75 : .8) + .45 * rim) * dpr;
      B[(p.k ? 3 : 0) + (al > .6 ? 2 : al > .28 ? 1 : 0)].push(pp[0] - r / 2, pp[1] - r / 2, r);
    }
    for (j = 0; j < 6; j++) { c.fillStyle = j < 3 ? col.fg : col.mu; c.globalAlpha = [.17, .42, .8][j % 3]; var L = B[j]; for (i = 0; i < L.length; i += 3) c.fillRect(L[i], L[i + 1], L[i + 2], L[i + 2]); }
    c.globalAlpha = 1;
    var rs = clamp(S / dpr / 300, .85, 1.25);
    for (i = 0; i < fibres.length; i++) { var fb = fibres[i]; for (j = 0; j < fb.pts.length; j++) { p = fb.pts[j]; proj(p[0], p[1], p[2]); fb.scr[2 * j] = pp[0]; fb.scr[2 * j + 1] = pp[1]; }
      c.globalAlpha = .4; c.strokeStyle = col.mu; c.lineWidth = dpr; c.lineJoin = "round"; c.beginPath(); c.moveTo(fb.scr[0], fb.scr[1]); for (j = 1; j < fb.pts.length; j++) c.lineTo(fb.scr[2 * j], fb.scr[2 * j + 1]); c.stroke(); }
    c.fillStyle = col.mu;
    for (i = 0; i < units.length; i++) { u = units[i]; proj(u.x, u.y, u.z); u.px = pp[0]; u.py = pp[1]; u.nr = clamp(.5 + pp[2] / 150, 0, 1);
      if (!calm) { c.globalAlpha = .3 * (.5 + .5 * u.nr); c.beginPath(); c.arc(u.px, u.py, (i < NC ? 1.5 : 1.7) * dpr * rs * (.72 + .5 * u.nr), 0, TAU); c.fill(); } }
    c.globalAlpha = 1;
    for (j = 0; j < 2; j++) { var sd = j ? 1 : -1; proj(sd * POS.ear[0], POS.ear[1], POS.ear[2]); earP[j][0] = pp[0]; earP[j][1] = pp[1]; earP[j][2] = clamp(.5 + pp[2] / 150, 0, 1); proj(sd * 56, -20, 9); glowP[j][0] = pp[0]; glowP[j][1] = pp[1]; glowP[j][2] = clamp(.5 + pp[2] / 150, 0, 1); }
    proj(0, POS.ol[1], POS.ol[2]); olP[0] = pp[0]; olP[1] = pp[1];
    vdirty = false;
  }
  function setView(name) { if (!ready) return; goal = { y0: yaw, p0: pitch, y1: VIEWS[name][0], p1: VIEWS[name][1], t: 0 }; var d = goal.y1 - goal.y0; d -= TAU * Math.round(d / TAU); goal.y1 = goal.y0 + d; if (calm) { yaw = goal.y1; pitch = goal.p1; goal = null; vdirty = true; draw(); } vbtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-v") === name)); }); wake(); }
  function turned() { if (!ready) return; vdirty = true; goal = null; vbtns.forEach(function (b) { b.setAttribute("aria-pressed", "false"); }); if (calm) draw(); else wake(); }

  // ---------- drawing: the brain ----------
  function draw() {
    if (!ready) return; if (!W) size(); if (!W) return;
    if (vdirty) layout();
    var c = g, S = W, css = S / dpr, labels = css >= 236, rs = clamp(css / 300, .85, 1.25), ph = TAU * f * tau, slow = slowFor(f), on = drive > .03, bin = kind === "bin", i, j, k;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, S, S); c.lineJoin = "round"; c.lineCap = "round"; c.setLineDash([]);
    c.drawImage(shellCv, 0, 0);
    // the hearing cortex glows with what its mass is doing: how far it follows the beat, and when in the cycle
    if (on) for (j = 0; j < 2; j++) {
      var aA = reg[j].a[0], pulse = calm ? .6 : Math.exp(KAPPA * (Math.cos(ph - TAU * reg[j].lagA) - 1)), ga = drive * aA * (.18 + .42 * pulse) * (.6 + .4 * glowP[j][2]);
      if (ga > .01) { var gr = .1 * S, grd = c.createRadialGradient(glowP[j][0], glowP[j][1], 0, glowP[j][0], glowP[j][1], gr); grd.addColorStop(0, col.hot); grd.addColorStop(1, "rgba(223,193,102,0)"); c.globalAlpha = ga; c.fillStyle = grd; c.beginPath(); c.arc(glowP[j][0], glowP[j][1], gr, 0, TAU); c.fill(); }
    }
    c.globalAlpha = 1;
    // the hearing pathway. Each beat sets off a front that passes every point at its real delay and leaves a short wake.
    var since = frac(ph / TAU) / f, wake_ = .055 / slow;
    for (i = 0; i < fibres.length; i++) {
      var fb = fibres[i], q = fb.scr, n = fb.pts.length - 1;
      if (!on || calm) continue;
      if (bin && fb.steady) {                                                     // a steady tone travelling in: no pulse yet
        c.globalAlpha = .75 * drive; c.strokeStyle = col.acc; c.setLineDash([2 * dpr, (fb.s < 0 ? 5 : 4) * dpr]); c.lineDashOffset = -tDisp * (fb.s < 0 ? 34 : 40) * dpr;
        c.beginPath(); c.moveTo(q[0], q[1]); for (j = 1; j <= n; j++) c.lineTo(q[2 * j], q[2 * j + 1]); c.stroke(); c.setLineDash([]); continue;
      }
      c.strokeStyle = col.acc; c.lineWidth = 2 * dpr;
      for (j = 0; j < n; j++) {
        var at = fb.ta + (fb.tb - fb.ta) * (j + .5) / n, b = 0;
        for (k = 0; k < 3; k++) { var dtp = since + k / f - at; if (dtp >= 0) b += Math.exp(-dtp / wake_); }
        if (b > .05) { c.globalAlpha = drive * Math.min(1, b); c.beginPath(); c.moveTo(q[2 * j], q[2 * j + 1]); c.lineTo(q[2 * j + 2], q[2 * j + 3]); c.stroke(); }
      }
    }
    c.globalAlpha = 1; c.setLineDash([]);
    if (bin && on && !calm) {                                                      // where the two ears first meet
      var pk = vm(ph - TAU * frac(f * T_AT.ol)) / vm(0); c.globalAlpha = drive * (.35 + .65 * pk); c.strokeStyle = col.acc; c.lineWidth = 1.4 * dpr;
      c.beginPath(); c.arc(olP[0], olP[1], .03 * S, 0, TAU); c.stroke(); c.globalAlpha = 1;
    }
    // what each ear is given
    for (j = 0; j < 2; j++) {
      var sd = j ? 1 : -1, nn = 26, cyc = bin ? (sd < 0 ? 5 : 6) : 5.5, env = !kind ? 0 : bin ? 1 : kind === "mon" ? .5 + .5 * Math.cos(ph) : clamp(.5 + 2.2 * Math.cos(ph), 0, 1), ex = earP[j][0], ey = earP[j][1], ew = .11 * S;
      if (calm && kind && !bin) env = .8;
      c.globalAlpha = (.3 + .6 * drive) * (.4 + .6 * earP[j][2]); c.strokeStyle = kind ? col.acc : col.mu; c.lineWidth = 1.2 * dpr; c.beginPath();
      for (k = 0; k <= nn; k++) { var uu = k / nn, xx = ex - ew / 2 + ew * uu, yy = ey - .028 * S * env * drive * Math.sin(TAU * (cyc * uu - (calm ? 0 : tDisp * 2.2))); k ? c.lineTo(xx, yy) : c.moveTo(xx, yy); }
      c.stroke();
    }
    c.globalAlpha = 1;
    // the cells
    for (i = 0; i < units.length; i++) {
      var un = units[i], px = un.px, py = un.py, r = (i < NC ? 1.5 : 1.7) * dpr * rs * (.72 + .5 * un.nr), lock = un.m > .5, dim = .5 + .5 * un.nr;
      if (calm) { c.globalAlpha = (lock ? .9 : .3) * dim; c.fillStyle = lock ? col.fg : col.mu; c.beginPath(); c.arc(px, py, r * (lock ? 1.25 : 1), 0, TAU); c.fill(); continue; }
      if (un.g > .03) { c.globalAlpha = Math.min(1, .15 + un.g) * (.55 + .45 * un.nr); c.fillStyle = lock ? col.fg : col.acc; c.beginPath(); c.arc(px, py, r * (1 + 1.1 * un.g), 0, TAU); c.fill(); }
    }
    c.globalAlpha = 1;
    // labels
    var fpx = Math.round(clamp(css / 31, 9, 10.5) * dpr);
    c.font = fpx + "px 'IBM Plex Mono',ui-monospace,monospace"; c.textBaseline = "alphabetic"; c.fillStyle = col.mu;
    if (labels) {
      var base = 200 * kf();
      var ly = Math.min(.775 * S, Math.max(earP[0][1], earP[1][1]) + .062 * S);
      if (Math.abs(earP[0][0] - earP[1][0]) < .3 * S) {                           // seen from the side the two ears sit behind each other: one label for both
        c.textAlign = "center"; c.fillText(bin ? "L " + hz(base) + " · R " + hz(base + f) : "L + R", clamp((earP[0][0] + earP[1][0]) / 2, .2 * S, .8 * S), Math.min(.775 * S, ly + .02 * S));
      } else for (j = 0; j < 2; j++) {                                            // j = 0 is the listener's left ear, wherever the turning has put it
        var txt = bin ? (j ? "R " + hz(base + f) : "L " + hz(base)) : j ? "R" : "L", lx = earP[j][0], left = lx < S / 2;
        c.textAlign = left ? "left" : "right"; c.fillText(txt, clamp(lx + (left ? -.055 : .055) * S, 3 * dpr, S - 3 * dpr), ly);
      }
      if (on) { c.textAlign = "center"; c.globalAlpha = drive; c.fillText(bin ? "the beat starts in the brainstem" : kind === "pul" ? "one tone, on and off" : "two tones: the beat is in the sound", .5 * S, .779 * S); c.globalAlpha = 1; }
    }
    if (calm) return;
    // spike strip: twelve cells, and the sum of all of them
    var x0 = .03 * S, x1 = .97 * S, y0 = .818 * S, y1 = .975 * S, rh = (y1 - y0) * .66 / 12, shown = WIN / slow;
    c.textAlign = "left"; c.fillText("12 cells", x0, y0 - 4 * dpr); c.textAlign = "right"; c.fillText(shown >= 1 ? shown.toFixed(1) + " s" : Math.round(shown * 1000) + " ms", x1, y0 - 4 * dpr);
    c.strokeStyle = col.line; c.lineWidth = dpr; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y0); c.stroke();
    c.lineWidth = Math.max(1, 1.3 * dpr);
    rast.forEach(function (u) {
      var yy = y0 + 3 * dpr + u.row * rh; c.strokeStyle = u.m > .5 ? col.fg : col.acc; c.globalAlpha = .9; c.beginPath();
      for (var j = 0; j < u.sp.length; j++) { var age = tDisp - u.sp[j]; if (age > WIN) continue; var xx = x1 - age / WIN * (x1 - x0); c.moveTo(xx, yy); c.lineTo(xx, yy + rh * .72); }
      c.stroke();
    });
    var yb = y1 - dpr, hh = (y1 - y0) * .27; c.globalAlpha = 1; c.strokeStyle = col.acc; c.lineWidth = 1.2 * dpr; c.beginPath();
    var begun = false;
    for (i = 0; i < trT.length; i++) { var ax = x1 - (tDisp - trT[i]) / WIN * (x1 - x0); if (ax < x0) continue; var ay = yb - clamp(trV[i], 0, 3.4) / 3.4 * hh; if (begun) c.lineTo(ax, ay); else { c.moveTo(ax, ay); begun = true; } }
    c.stroke();
  }

  // ---------- drawing: the scope (simulated EEG, one beat averaged, spectrum) ----------
  function specNow() { var s = eng.spectrum(FQ), k = specT ? .55 : 1; for (var i = 0; i < FQ.length; i++) spec[i] += (s[i] - spec[i]) * k; specT = 1; }
  function fx(fr, x, w) { return x + w * Math.log(fr / FMIN) / Math.log(FMAX / FMIN); }
  function drawScope() {
    if (!SW) return;
    var c = gs, d = sdpr, Wd = SW, Hd = SH, tall = Wd / d < 560, pad = 10 * d, gap = 14 * d, i, x, y;
    var fpx = Math.round(9.5 * d), lh = fpx + 5 * d;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, Wd, Hd); c.lineJoin = "round"; c.lineCap = "round"; c.setLineDash([]);
    c.font = fpx + "px 'IBM Plex Mono',ui-monospace,monospace"; c.textBaseline = "alphabetic";
    var P1, P2, P3;                                                               // x, y, w, h of the three panels
    if (tall) { var hA = (Hd - 2 * gap) * .3, hB = (Hd - 2 * gap) * .3, hC = (Hd - 2 * gap) * .4; P1 = [0, 0, Wd, hA]; P2 = [0, hA + gap, Wd, hB]; P3 = [0, hA + hB + 2 * gap, Wd, hC]; }
    else { var wA = (Wd - 2 * gap) * .42, wB = (Wd - 2 * gap) * .22, wC = (Wd - 2 * gap) * .36; P1 = [0, 0, wA, Hd]; P2 = [wA + gap, 0, wB, Hd]; P3 = [wA + wB + 2 * gap, 0, wC, Hd]; }
    function panel(P, title, right) {
      c.globalAlpha = 1; c.fillStyle = col.mu; c.textAlign = "left"; c.fillText(title, P[0], P[1] + fpx);
      if (right) { c.textAlign = "right"; c.fillText(right, P[0] + P[2], P[1] + fpx); }
      c.strokeStyle = col.line; c.lineWidth = d; c.beginPath(); c.moveTo(P[0], P[1] + P[3] - .5 * d); c.lineTo(P[0] + P[2], P[1] + P[3] - .5 * d); c.stroke();
    }
    // 1 · the simulated EEG, written left to right like a bedside monitor, two seconds a sweep
    var N = 500, got = eng.trace(N, tbuf), cnt = eng.count(), mx = 0, top = P1[1] + lh, hh = P1[3] - lh - 3 * d, mid = top + hh / 2;
    for (i = 0; i < got; i++) { var av = Math.abs(tbuf[i]); if (av > mx) mx = av; }
    eegMax += (Math.max(1.1, mx * 1.15) - eegMax) * (mx * 1.15 > eegMax ? .25 : .02);
    panel(P1, "SIMULATED EEG", calm ? "LAST 2 S" : "REAL TIME · 2 S");
    c.strokeStyle = col.line; c.beginPath(); c.moveTo(P1[0], mid); c.lineTo(P1[0] + P1[2], mid); c.stroke();
    c.strokeStyle = col.fg; c.lineWidth = 1.2 * d; c.globalAlpha = .92; c.beginPath();
    var pen = false, skip = calm ? 0 : 14;
    for (i = skip; i < got; i++) {
      var ab = cnt - got + 1 + i, u = calm ? i / (N - 1) : (((ab % N) + N) % N) / (N - 1);
      x = P1[0] + u * P1[2]; y = mid - clamp(tbuf[i] / eegMax, -1, 1) * hh * .48;
      if (pen && !calm && ((ab % N) + N) % N === 0) pen = false;
      if (pen) c.lineTo(x, y); else { c.moveTo(x, y); pen = true; }
    }
    c.stroke(); c.globalAlpha = 1;
    // 2 · one beat, averaged: the sound's envelope above, the model's answer below, the way evoked responses are measured
    var NB = eng.NB, ph0 = eng.phase(), amx = 0, sTop = P2[1] + lh, sH = (P2[3] - lh) * .26, aTop = sTop + sH + 6 * d, aH = P2[1] + P2[3] - aTop - 3 * d, aMid = aTop + aH / 2;
    for (i = 0; i < NB; i++) { var aa = Math.abs(eng.avg[i]); if (aa > amx) amx = aa; }
    var aS = Math.max(.6, amx * 1.15);
    panel(P2, "ONE BEAT, AVERAGED", (1000 / f >= 100 ? Math.round(1000 / f) : (1000 / f).toFixed(1)) + " MS");
    c.strokeStyle = col.acc; c.lineWidth = 1.4 * d; c.beginPath();
    for (i = 0; i <= 96; i++) { var pe = TAU * (i / 96 * 2 - .5), e = !kind ? 0 : kind === "bin" ? .42 : eng.env(kind, pe, f); x = P2[0] + i / 96 * P2[2]; y = sTop + sH - clamp(e, 0, 1) * sH * drive; i ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.stroke();
    c.strokeStyle = col.line; c.lineWidth = d; c.beginPath(); c.moveTo(P2[0], aMid); c.lineTo(P2[0] + P2[2], aMid); c.stroke();
    c.strokeStyle = col.fg; c.lineWidth = 2 * d; c.beginPath();
    for (i = 0; i <= 96; i++) { var bi = frac(i / 96 * 2 - .5 + 1) * NB, b0 = Math.floor(bi) % NB, b1 = (b0 + 1) % NB, t2 = bi - Math.floor(bi), val = eng.avg[b0] * (1 - t2) + eng.avg[b1] * t2; x = P2[0] + i / 96 * P2[2]; y = aMid - clamp(val / aS, -1, 1) * aH * .46; i ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.stroke();
    c.fillStyle = col.mu; c.textAlign = "left"; c.fillText(!kind ? "NO SOUND" : kind === "bin" ? "SOUND, EACH EAR" : "SOUND", P2[0] + 2 * d, sTop + fpx); c.fillText("MODEL", P2[0] + 2 * d, aTop + fpx);
    // 3 · the spectrum, 1 to 45 Hz, with the beat marked
    var sx = P3[0], sw = P3[2], sTop3 = P3[1] + lh, axis = fpx + 6 * d, sBot = P3[1] + P3[3] - axis, sHh = sBot - sTop3, smx = 0;
    for (i = 0; i < FQ.length; i++) if (spec[i] > smx) smx = spec[i];
    var sS = Math.max(.5, smx * 1.12);
    c.globalAlpha = 1; c.fillStyle = col.mu; c.textAlign = "left"; c.fillText("SPECTRUM", sx, P3[1] + fpx); c.textAlign = "right"; c.fillText("1 TO 45 HZ", sx + sw, P3[1] + fpx);
    c.strokeStyle = col.line; c.lineWidth = d; c.beginPath(); c.moveTo(sx, sBot); c.lineTo(sx + sw, sBot);
    [4, 8, 12, 30].forEach(function (e2) { var ex2 = fx(e2, sx, sw); c.moveTo(ex2, sBot); c.lineTo(ex2, sBot + 4 * d); }); c.stroke();
    c.textAlign = "center"; var bands = [["DELTA", 1, 4], ["THETA", 4, 8], ["ALPHA", 8, 12], ["BETA", 12, 30], ["GAMMA", 30, 45]], bfp = Math.round((sw / d < 330 ? 8 : 9) * d);
    c.font = bfp + "px 'IBM Plex Mono',ui-monospace,monospace";
    bands.forEach(function (bd) { var inb = kind && band(f) === bd[0].toLowerCase(); c.fillStyle = inb ? col.fg : col.mu; c.fillText(bd[0], (fx(bd[1], sx, sw) + fx(bd[2], sx, sw)) / 2, sBot + axis - 1 * d); });
    c.font = fpx + "px 'IBM Plex Mono',ui-monospace,monospace";
    c.beginPath(); c.moveTo(sx, sBot);
    for (i = 0; i < FQ.length; i++) c.lineTo(fx(FQ[i], sx, sw), sBot - clamp(spec[i] / sS, 0, 1) * sHh * .94);
    c.lineTo(sx + sw, sBot); c.closePath(); c.globalAlpha = .1; c.fillStyle = col.fg; c.fill();
    c.globalAlpha = 1; c.strokeStyle = col.fg; c.lineWidth = 2 * d; c.beginPath();
    for (i = 0; i < FQ.length; i++) { x = fx(FQ[i], sx, sw); y = sBot - clamp(spec[i] / sS, 0, 1) * sHh * .94; i ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.stroke();
    if (kind) {                                                                   // the beat: a hairline and its frequency
      var bx = fx(f, sx, sw), lab2 = "BEAT " + fmt(f) + " HZ", tw = c.measureText(lab2).width;
      c.strokeStyle = col.acc; c.lineWidth = 1.4 * d; c.globalAlpha = .9 * drive; c.setLineDash([3 * d, 3 * d]); c.beginPath(); c.moveTo(bx, sTop3 + lh * .2); c.lineTo(bx, sBot); c.stroke(); c.setLineDash([]);
      c.fillStyle = col.acc; c.textAlign = bx + tw + 6 * d > sx + sw ? "right" : "left"; c.fillText(lab2, bx + (c.textAlign === "left" ? 5 : -5) * d, sTop3 + fpx + 2 * d); c.globalAlpha = 1;
    }
    if (hoverX >= sx && hoverX <= sx + sw) {                                      // read a frequency off the spectrum
      var hf = FMIN * Math.pow(FMAX / FMIN, (hoverX - sx) / sw), ht = fmt(hf) + " HZ · " + band(hf).toUpperCase(), hw = c.measureText(ht).width;
      c.strokeStyle = col.mu; c.lineWidth = d; c.beginPath(); c.moveTo(hoverX, sTop3); c.lineTo(hoverX, sBot); c.stroke();
      var tx = clamp(hoverX - hw / 2, sx, sx + sw - hw); c.fillStyle = col.bg; c.globalAlpha = .9; c.fillRect(tx - 3 * d, sBot - lh - 2 * d, hw + 6 * d, lh); c.globalAlpha = 1; c.fillStyle = col.fg; c.textAlign = "left"; c.fillText(ht, tx, sBot - 6 * d);
    }
  }

  // ---------- words ----------
  function ui() {
    btns.forEach(function (b) { b.setAttribute("aria-pressed", String(!!snd && snd.kind === b.getAttribute("data-k"))); });
    var slow = slowFor(f);
    cap.textContent = calm ? "Brain model · a still picture" : "Brain model · cells " + (slow > 1 ? "drawn " + slow + "× slower" : "in real time") + " · drag to turn";
    readout();
  }
  function hearing() { var n = 0, v = 0; for (var i = 0; i < NC; i++) if (units[i].role === "aud") { n++; v += bessRatio(KAPPA * units[i].m); } return n ? v / n : 0; }   // the hearing cortex alone: what its cells' locking amounts to
  function readout() {
    var h;
    if (!kind) h = "<b>No sound</b> · every cell on its own clock";
    else if (kind === "bin" && f >= 32) h = "<em>Binaural beat</em> · <b>" + fmt(f) + " Hz</b> apart · too far to fuse: two tones, no beat";
    else h = "<em>" + (snd ? NAME[kind] : "Lab sound") + "</em> · <b>" + fmt(f) + " Hz</b> · " + band(f) + " band · hearing cortex <b>" + Math.round(hearing() * 100) + " %</b> in step, whole cortex <b>" + Math.round(vs * 100) + " %</b>" + (labMode === "sch" && !snd ? " · it follows the sound, not the Earth" : "");
    if (h !== lastRead) { read.innerHTML = h; lastRead = h; }
  }
  function announce(dt) {                                                          // screen readers hear the turning points, not every number
    var msg = said;
    if (!kind) { stepSince = 0; if (said && said !== "off") msg = "off"; }
    else if (kind === "bin" && f >= 32) { stepSince = 0; msg = "far"; }
    else if (hearing() > .4) { stepSince += dt; if (stepSince > 1.5 / SPEED) msg = "in:" + fmt(f); } else stepSince = 0;
    if (msg === said) return; said = msg;
    live.textContent = msg === "off" ? "Sound off. The cells drift apart." : msg === "far" ? "Above about thirty hertz the two tones do not fuse into a beat." : msg ? "The model's hearing cortex is in step at " + fmt(f) + " hertz, in the " + band(f) + " band." : "";
  }

  // ---------- sound ----------
  function retune() {
    if (!snd) return; snd.info = info(snd.kind); if (!snd.out) return;
    var t = ac.currentTime, base = 200 * kf();
    snd.car.forEach(function (q) { q[0].frequency.setTargetAtTime(base + (q[1] ? f : 0), t, .04); });
    if (snd.lfo) { snd.lfo.frequency.setTargetAtTime(f, t, .04); snd.lp.frequency.setTargetAtTime(Math.max(30, f * 5), t, .04); }
    snd.info = info(snd.kind);
  }
  function info(k) { var base = 200 * kf(); return k === "bin" ? { left: base, right: base + f, channels: 2 } : k === "mon" ? { tones: [base, base + f], channels: 1 } : { tone: base, pulse: f, channels: 1 }; }
  function stopSnd(quiet) {
    if (!snd) return; var s = snd; snd = null;
    if (s.out) { var t = ac.currentTime; s.out.gain.setTargetAtTime(0, t, .05);
      setTimeout(function () { s.nodes.forEach(function (n) { try { n.stop(); } catch (e) {} }); try { s.out.disconnect(); } catch (e) {} }, 500); }
    if (!quiet) { sync(); ui(); }
  }
  function startSnd(k) {
    stopSnd(true);
    var s = { kind: k, nodes: [], car: [], out: null, lfo: null, lp: null, info: info(k) };
    if (AC) {
      var SSA = window.SSAudio, shared = SSA ? SSA.ctx() : null; if (shared) ac = shared; else { if (!ac) ac = new AC(); if (ac.state === "suspended") ac.resume(); }
      var c = ac, t = c.currentTime, base = 200 * kf(), out = c.createGain(), a = c.createOscillator(), b;
      out.gain.setValueAtTime(0, t); out.gain.setTargetAtTime(k === "bin" ? .13 : .09, t, .12); out.connect(SSA ? SSA.out(c) : c.destination); s.out = out;
      a.frequency.value = base; s.car.push([a, 0]); s.nodes.push(a);
      if (k === "bin") {                                                           // one tone per ear: the beat is nowhere in the air
        var mg = c.createChannelMerger(2); b = c.createOscillator(); b.frequency.value = base + f; a.connect(mg, 0, 0); b.connect(mg, 0, 1); mg.connect(out); s.car.push([b, 1]); s.nodes.push(b);
      } else if (k === "mon") {                                                    // both tones to both ears: the beat is in the sound
        b = c.createOscillator(); b.frequency.value = base + f; a.connect(out); b.connect(out); s.car.push([b, 1]); s.nodes.push(b);
      } else {                                                                     // one tone, switched on and off with soft edges
        var amp = c.createGain(), l = c.createOscillator(), lp = c.createBiquadFilter(), d = c.createGain();
        amp.gain.value = 1; l.type = "square"; l.frequency.value = f; lp.type = "lowpass"; lp.frequency.value = Math.max(30, f * 5); d.gain.value = .88;
        l.connect(lp); lp.connect(d); d.connect(amp.gain); a.connect(amp); amp.connect(out); s.lfo = l; s.lp = lp; s.nodes.push(l);
      }
      s.nodes.forEach(function (n) { n.start(t); });
    }
    snd = s; tau = 0;
    try { document.dispatchEvent(new CustomEvent("ss:audio", { detail: MYID })); } catch (e) {}
    setTimeout(function () { sync(); ui(); }, 0);
  }
  btns.forEach(function (b) { b.addEventListener("click", function () { var k = b.getAttribute("data-k"); if (snd && snd.kind === k) stopSnd(); else startSnd(k); }); });
  document.addEventListener("ss:audio", function (ev) { if (ev.detail !== MYID) stopSnd(); });
  function labTouched() { setTimeout(function () { if (snd) retune(); sync(); }, 0); }
  lab.addEventListener("input", labTouched); lab.addEventListener("click", labTouched);

  // ---------- turning the brain ----------
  var drag = null;
  cv.addEventListener("pointerdown", function (e) { if (e.button) return; drag = { x: e.clientX, y: e.clientY, yaw: yaw, pitch: pitch, touch: e.pointerType === "touch", moved: false }; try { cv.setPointerCapture(e.pointerId); } catch (er) {} });
  cv.addEventListener("pointermove", function (e) {
    if (!drag) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 4) return; drag.moved = true;
    yaw = drag.yaw + dx * .012; if (!drag.touch) pitch = clamp(drag.pitch - dy * .012, -Math.PI / 2, Math.PI / 2);   // a finger turns it sideways only, so the page still scrolls up and down
    turned();
  });
  function drop() { drag = null; }
  cv.addEventListener("pointerup", drop); cv.addEventListener("pointercancel", drop); cv.addEventListener("lostpointercapture", drop);
  cv.addEventListener("keydown", function (e) {
    var k = e.key, hit = true;
    if (k === "ArrowLeft") yaw -= .2; else if (k === "ArrowRight") yaw += .2; else if (k === "ArrowUp") pitch = clamp(pitch - .2, -Math.PI / 2, Math.PI / 2); else if (k === "ArrowDown") pitch = clamp(pitch + .2, -Math.PI / 2, Math.PI / 2);
    else if (k === "Home") { setView("front"); e.preventDefault(); return; } else hit = false;
    if (hit) { e.preventDefault(); turned(); }
  });
  vbtns.forEach(function (b) { b.addEventListener("click", function () { setView(b.getAttribute("data-v")); }); });
  sc.addEventListener("pointermove", function (e) { var r = sc.getBoundingClientRect(); hoverX = (e.clientX - r.left) * sdpr; if (calm) drawScope(); });
  sc.addEventListener("pointerleave", function () { hoverX = -1; if (calm) drawScope(); });

  // ---------- loop ----------
  var raf = 0, last = 0, acc = 0, acc2 = 0, tick = 0, odd = false, visF = false, visS = false, visible = false, timer = 0;
  function frame(t) {
    raf = 0; if (!visible || document.hidden) return;
    var dt = last ? Math.min(.05, (t - last) / 1000) : .016; last = t; tDisp = t / 1000;
    if (goal) { goal.t = Math.min(1, goal.t + dt / .45); var e = goal.t * goal.t * (3 - 2 * goal.t); yaw = goal.y0 + (goal.y1 - goal.y0) * e; pitch = goal.p0 + (goal.p1 - goal.p0) * e; vdirty = true; if (goal.t >= 1) goal = null; }
    if ((acc += dt) > .2) { sync(); readout(); announce(acc); acc = 0; }
    step(dt);
    if ((acc2 += dt) > .1) { targets(); acc2 = 0; if (visS && ++tick % 3 === 0) specNow(); }
    if (visF) draw(); if (visS && (odd = !odd)) drawScope(); raf = requestAnimationFrame(frame);
  }
  function still() { if (!ready || !visible || document.hidden) return; tDisp = performance.now() / 1000; sync(); for (var i = 0; i < 10; i++) { step(.05); if (i % 2) targets(); } specNow(); draw(); drawScope(); readout(); announce(.5); }
  function wake() {
    if (!ready || !visible || document.hidden) return;
    if (calm) { if (!timer) { timer = setInterval(still, 500); still(); } }
    else if (!raf) { last = 0; raf = requestAnimationFrame(frame); }
  }
  function seen() { var was = visible; visible = visF || visS; if (!visible) stopSnd(); else if (!was) wake(); }
  if (window.ResizeObserver) { var ro = new ResizeObserver(function () { size(); if (calm) { draw(); drawScope(); } }); ro.observe(cv); ro.observe(sc); } else window.addEventListener("resize", size);
  if (window.IntersectionObserver) {
    new IntersectionObserver(function (en) { visF = en[en.length - 1].isIntersecting; seen(); }).observe(fig);
    new IntersectionObserver(function (en) { visS = en[en.length - 1].isIntersecting; seen(); }).observe(scope);
  } else { visF = true; visible = true; }
  new MutationObserver(function () { stopSnd(); setTimeout(function () { size(); vdirty = true; }, 60); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-side"] });
  document.addEventListener("visibilitychange", function () { if (document.hidden) stopSnd(); else wake(); });
  size(); sync(); ui();
  function later(fn) { if (TEST.now) fn(); else if (window.requestIdleCallback) window.requestIdleCallback(fn, { timeout: 1200 }); else setTimeout(fn, 60); }
  function boot() {                                                               // build the brain in slices while the browser is idle, then start
    if (ready) return; if (!plan) plan = buildBrain(R0, !coarse || (window.devicePixelRatio || 1) >= 2);
    if (plan.steps.length) { plan.steps.shift()(); later(boot); return; }
    build(); vdirty = true; size(); sync(); targets(); ui(); wake();
  }
  // Tempo 2 (Martin, 29 Nov 2026, 17:15: "Go Tempo2"): build the brain only when its figure comes within about two
  // screens, not at every page load (on the night side it is never needed). Tests (TEST.now) build at once, as before.
  if (TEST.now || !window.IntersectionObserver) later(boot);
  else { var near = new IntersectionObserver(function (en) { for (var i = 0; i < en.length; i++) if (en[i].isIntersecting) { near.disconnect(); later(boot); return; } }, { rootMargin: "1600px 0px" }); near.observe(fig); }

  window.SSBrain = {
    version: 2, slowFor: slowFor, vm: vm, locking: 0.82375,                       // I1(3.2) / I0(3.2): the vector strength of one fully locked cell
    view: function (name) { if (VIEWS[name]) setView(name); return { yaw: yaw, pitch: pitch }; },
    state: function () {
      var lk = 0, sum = 0, i; for (i = 0; i < units.length; i++) if (units[i].m > .5) lk++; for (i = 0; i < NC; i++) sum += units[i].m;
      var roles = {}; units.forEach(function (u) { (roles[u.role] = roles[u.role] || []).push(+u.m.toFixed(3)); });
      var peak = 0, pf = 0; for (i = 0; i < FQ.length; i++) if (spec[i] > peak) { peak = spec[i]; pf = FQ[i]; }
      return { f: f, kind: kind, mine: snd ? snd.kind : null, audio: snd ? snd.info : null, running: !!(snd && snd.out), slow: slowFor(f), shown: f / slowFor(f), vs: vs, drive: drive,
        units: units.length, cortex: NC, locked: lk, mean: NC ? sum / NC : 0, band: band(f), cn: roles.cn, ol: roles.ol, calm: calm,
        yaw: yaw, pitch: pitch, shell: shell.length, peakHz: +pf.toFixed(2), hearing: +hearing().toFixed(3), heard: units.filter(function (u) { return u.role === "aud"; }).length,
        masses: eng.hem.map(function (H) { return { hearing: +H.A.amp.toFixed(3), near: +H.N.amp.toFixed(3), far: +H.F.amp.toFixed(3), lag: +H.A.lag.toFixed(3) }; }),
        follow: reg.map(function (r) { return r.a.map(function (v) { return +v.toFixed(3); }); }) };
    }
  };
})();

/* © Zschornak Entertainment · sethschwarz.com · SSDR-A440 */;window.SSDR="A440 · Zschornak Entertainment · sethschwarz.com";