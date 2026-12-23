/* =====================================================================
   StandIn: a procedural "video" for players without the clip files.
   One canvas + one WebAudio soundtrack. It acts like an HTMLVideoElement
   (currentTime, paused, ended, play, pause, readyState, videoWidth...),
   so the engine treats it as a third player. Everything it draws or plays
   is a pure function of (clip, t): pause freezes it, seeking is exact.
   The visual clues sit inside the same normalised hotspots and time windows
   as in the real clips; the sound clues sit at the same frequencies
   (drone D♯2 77.8 Hz, drop C♯2 69.3 Hz, voice band 230-330 Hz, axis D3 147 Hz,
   everything below 250 Hz in AUM).
   ===================================================================== */
'use strict';

function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _createForOfIteratorHelper(r, t) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!e) { if (Array.isArray(r) || (e = _unsupportedIterableToArray(r)) || t && r && "number" == typeof r.length) { e && (r = e); var _n3 = 0, F = function F() {}; return { s: F, n: function n() { return _n3 >= r.length ? { done: !0 } : { done: !1, value: r[_n3++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, i = !1; return { s: function s() { e = e.call(r); }, n: function n() { var r = e.next(); return a = r.done, r; }, e: function e(r) { i = !0, o = r; }, f: function f() { try { if (!a) { var r = e.return; if (null != r && (r = r.call(e), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (i) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
window.StandIn = function () {
  var W = 720,
    H = 1280,
    TAU = Math.PI * 2,
    GA = TAU * (1 - 1 / 1.6180339887); // golden angle, 137.5°
  var cv = document.getElementById('standC'),
    g = cv.getContext('2d');
  var COL = {
    pink: '#FF2A95',
    cyan: '#00E5FF',
    gold: '#FFD36B',
    ink: '#fff3fb',
    mute: '#a39aa0'
  };
  var FIFTHS = ['D', 'A', 'E', 'B', 'F♯', 'C♯', 'G♯', 'D♯', 'A♯', 'F', 'C', 'G', 'D'];
  var FLATS = ['B♭', 'E♭', 'A♭', 'D♭', 'G♭', 'C♭', 'F♭'];
  var CHROM = ['D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B', 'C', 'C♯'];
  var CIRCLE = ['D', 'A', 'E', 'B', 'F♯', 'C♯', 'G♯', 'D♯', 'B♭', 'F', 'C', 'G'];
  var DUR = Object.fromEntries(GAME_DATA.clips.map(function (c) {
    return [c.id, c.duration];
  }));
  var mf = function mf(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  };
  var sm = function sm(x) {
    return x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
  };
  var lerp = function lerp(a, b, k) {
    return a + (b - a) * k;
  };
  var hash = function hash(i) {
    var x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  var RMQ = matchMedia('(prefers-reduced-motion: reduce)');
  var clip = 'torus',
    t = 0,
    playing = false,
    A = null,
    lastLead = -1,
    lastToss = -1;
  /* visibility 0..1 of a segment [a, b] with soft edges */
  var seg = function seg(a, b) {
    var f = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : .5;
    return sm((t - a) / f) * sm((b - t) / f);
  };

  /* ---------- drawing helpers ---------- */
  function txt(s, x, y, size, col) {
    var font = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : 'mono';
    var align = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : 'center';
    var a = arguments.length > 7 && arguments[7] !== undefined ? arguments[7] : 1;
    var weight = arguments.length > 8 && arguments[8] !== undefined ? arguments[8] : '';
    if (a <= 0) return;
    g.globalAlpha = a;
    g.fillStyle = col;
    g.textAlign = align;
    g.textBaseline = 'middle';
    g.font = "".concat(weight || (font === 'mono' ? '500' : '400'), " ").concat(size, "px ").concat(font === 'wm' ? '"Cinq Noire",Chivo,sans-serif' : font === 'chivo' ? 'Chivo,sans-serif' : '"IBM Plex Mono",monospace');
    g.fillText(s, x, y);
    g.globalAlpha = 1;
  }
  function dot(x, y, r, col) {
    var a = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : 1;
    var glow = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : 0;
    g.globalAlpha = a;
    g.fillStyle = col;
    if (glow) {
      g.shadowColor = col;
      g.shadowBlur = glow;
    }
    g.beginPath();
    g.arc(x, y, r, 0, TAU);
    g.fill();
    g.shadowBlur = 0;
    g.globalAlpha = 1;
  }
  function line(x1, y1, x2, y2, col) {
    var w = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : 2;
    var a = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : 1;
    g.globalAlpha = a;
    g.strokeStyle = col;
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x2, y2);
    g.stroke();
    g.globalAlpha = 1;
  }
  function star(cx, cy, R, a) {
    var col = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : 'rgba(255,211,107,.5)';
    g.globalAlpha = a;
    g.strokeStyle = col;
    g.lineWidth = 2;
    for (var _i = 0, _arr = [-Math.PI / 2, Math.PI / 2]; _i < _arr.length; _i++) {
      var off = _arr[_i];
      g.beginPath();
      for (var k = 0; k < 3; k++) {
        var an = off + k * TAU / 3;
        g[k ? 'lineTo' : 'moveTo'](cx + R * Math.cos(an), cy + R * Math.sin(an));
      }
      g.closePath();
      g.stroke();
    }
    g.globalAlpha = a * .5;
    g.fillStyle = 'rgba(255,211,107,.4)';
    for (var i = -6; i <= 6; i++) for (var j = -6; j <= 6; j++) {
      var x = cx + (i + j * .5) * R / 6.5,
        y = cy + j * R / 6.5 * .866;
      if (Math.hypot(x - cx, y - cy) < R * .95) g.fillRect(x - 1.5, y - 1.5, 3, 3);
    }
    g.globalAlpha = 1;
  }
  function hex(x, y, r, fill, stroke, a) {
    g.globalAlpha = a;
    g.beginPath();
    for (var k = 0; k < 6; k++) {
      var an = Math.PI / 6 + k * TAU / 6;
      g[k ? 'lineTo' : 'moveTo'](x + r * Math.cos(an), y + r * Math.sin(an));
    }
    g.closePath();
    g.fillStyle = fill;
    g.fill();
    g.strokeStyle = stroke;
    g.lineWidth = 2;
    g.stroke();
    g.globalAlpha = 1;
  }
  function caption(list) {
    var _iterator = _createForOfIteratorHelper(list),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var _step$value = _slicedToArray(_step.value, 3),
          a = _step$value[0],
          b = _step$value[1],
          s = _step$value[2];
        var k = seg(a, b, .4);
        if (k > 0) {
          g.globalAlpha = .55 * k;
          g.fillStyle = '#000';
          g.fillRect(40, 1196, 640, 52);
          txt(s, 360, 1222, 22, COL.ink, 'chivo', 'center', k, '500');
        }
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
  }
  function header(title, sub) {
    txt(title, 360, 62, 32, COL.gold, 'wm');
    txt(sub, 360, 98, 14, COL.mute, 'mono');
  }

  /* ---------- TORUS (clip 'torus', nodes torus 0-108 and aum 108-131) ---------- */
  function torus3d(a, hiIdx) {
    var cx = 360,
      cy = 640,
      R = 205,
      r = 88,
      tilt = 1.05 + .18 * Math.sin(t * .23),
      spin = t * .32;
    var ct = Math.cos(tilt),
      st = Math.sin(tilt);
    var P = function P(u, v) {
      var x = (R + r * Math.cos(v)) * Math.cos(u + spin),
        y = (R + r * Math.cos(v)) * Math.sin(u + spin),
        z = r * Math.sin(v);
      var y2 = y * ct - z * st,
        z2 = y * st + z * ct,
        f = 900 / (900 + z2);
      return [cx + x * f, cy + y2 * f, z2];
    };
    g.lineWidth = 1.5;
    for (var i = 0; i < 12; i++) {
      var u = i / 12 * TAU,
        hue = i * 210 % 360;
      g.strokeStyle = "hsla(".concat(hue, ",90%,70%,").concat(.45 * a, ")");
      g.beginPath();
      for (var k = 0; k <= 20; k++) {
        var p = P(u, k / 20 * TAU);
        g[k ? 'lineTo' : 'moveTo'](p[0], p[1]);
      }
      g.stroke();
    }
    for (var j = 0; j < 8; j++) {
      var v = j / 8 * TAU;
      g.strokeStyle = "rgba(255,243,251,".concat(.16 * a, ")");
      g.beginPath();
      for (var _k = 0; _k <= 48; _k++) {
        var _p = P(_k / 48 * TAU, v);
        g[_k ? 'lineTo' : 'moveTo'](_p[0], _p[1]);
      }
      g.stroke();
    }
    for (var _i2 = 0; _i2 < 12; _i2++) {
      var _p2 = P(_i2 / 12 * TAU, 0),
        front = _p2[2] < 0,
        hi = _i2 === hiIdx;
      dot(_p2[0], _p2[1], hi ? 9 : 5, hi ? COL.gold : "hsl(".concat(_i2 * 210 % 360, ",90%,70%)"), a * (front ? 1 : .45), hi ? 18 : 0);
      txt(CIRCLE[_i2], _p2[0], _p2[1] - 22, hi ? 26 : 20, hi ? COL.gold : COL.ink, 'mono', 'center', a * (front ? .95 : .35), '600');
    }
  }
  function drawTorus() {
    var bgG = g.createRadialGradient(360, 640, 40, 360, 640, 760);
    bgG.addColorStop(0, '#1a1208');
    bgG.addColorStop(1, '#030203');
    g.fillStyle = bgG;
    g.fillRect(0, 0, W, H);
    if (t >= 107.5) return drawAum();
    header('MUSIC IS SHAPED LIKE A TORUS', 'stand-in · drawn in code');
    var tor = Math.max(seg(-1, 13.3, .8), seg(72.6, 109, 1));
    if (tor > 0) torus3d(tor, t > 72.5 ? Math.floor((t - 72.5) / 3) % 12 : -1);
    // line of fifths: centre (360,700) to the tip (360,330)
    var lf = seg(13, 28.3, .5);
    if (lf > 0) {
      star(360, 700, 380, lf * .7);
      var n = Math.min(13, Math.max(0, Math.floor((t - 13.5) / .6) + 1));
      for (var k = 0; k < n; k++) {
        var y = lerp(700, 330, k / 12);
        dot(360, y, 9, COL.gold, lf, 14);
        txt(FIFTHS[k], 330, y, 18, COL.gold, 'mono', 'right', lf, '600');
      }
      if (n > 1) line(360, 700, 360, lerp(700, 330, (n - 1) / 12), COL.gold, 3, lf * .6);
      var ff = seg(22.6, 28.3, .4); // the mirror line (fourths / flats)
      if (ff > 0) {
        var m = Math.min(7, Math.max(0, Math.floor((t - 23) / .6) + 1));
        for (var _k2 = 0; _k2 < m; _k2++) {
          var x = lerp(360, 640, (_k2 + 1) / 8),
            _y = lerp(330, 760, (_k2 + 1) / 8);
          dot(x, _y, 9, COL.cyan, ff, 14);
          txt(FLATS[_k2], x + 22, _y, 18, COL.cyan, 'mono', 'left', ff, '600');
        }
        g.globalAlpha = .82 * ff;
        g.fillStyle = '#0a0d12';
        g.fillRect(40, 186, 640, 136);
        g.strokeStyle = 'rgba(0,229,255,.5)';
        g.strokeRect(40, 186, 640, 136);
        g.globalAlpha = 1;
        txt('THE ORDER OF FLATS', 360, 226, 36, COL.cyan, 'wm', 'center', ff);
        txt(FLATS.join('  '), 360, 284, 26, COL.ink, 'mono', 'center', ff, '600');
      }
      var k1 = seg(13, 22.7, .4),
        k2 = seg(22.7, 28.3, .4);
      txt('THE LINE OF FIFTHS', 360, 1066, 44, COL.gold, 'wm', 'center', k1);
      txt('from the empty centre to the tip', 360, 1112, 18, COL.mute, 'mono', 'center', k1);
      txt(FIFTHS.join(' '), 360, 1160, 23, COL.ink, 'mono', 'center', k1, '600');
      txt('ITS MIRROR IMAGE', 360, 1080, 40, COL.cyan, 'wm', 'center', k2);
      txt('the same line, read in fourths', 360, 1128, 18, COL.mute, 'mono', 'center', k2);
    }
    // wind the chromatic scale: one hexagon per note
    var ch = seg(28, 44.3, .5);
    if (ch > 0) {
      var pos = [[0, 0], [1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1], [2, -1], [2, 0], [1, 1], [0, 2], [-1, 2]];
      var _n = Math.min(12, Math.max(0, Math.floor((t - 28.5) / 1.25) + 1));
      for (var _k3 = 0; _k3 < _n; _k3++) {
        var _pos$_k = _slicedToArray(pos[_k3], 2),
          q = _pos$_k[0],
          r = _pos$_k[1],
          _x = 360 + 104 * (q + r / 2),
          _y2 = 600 + 90 * r;
        hex(_x, _y2, 56, _k3 === _n - 1 ? 'rgba(255,211,107,.85)' : 'rgba(255,211,107,.35)', COL.gold, ch);
        txt(CHROM[_k3], _x, _y2, 24, _k3 === _n - 1 ? '#000' : COL.ink, 'mono', 'center', ch, '600');
      }
      txt('WIND THE CHROMATIC SCALE', 360, 1080, 40, COL.gold, 'wm', 'center', ch);
      txt('one note per hexagon, a semitone each', 360, 1126, 18, COL.mute, 'mono', 'center', ch);
    }
    // the axis note: circle of fifths with D on top, mirror axis D / G♯
    var ax = seg(44, 60.3, .5);
    if (ax > 0) {
      star(360, 640, 330, ax * .6);
      var bflat = Math.floor((t - 44) / 2) % 2 === 1;
      g.setLineDash([10, 10]);
      line(360, 270, 360, 1010, COL.gold, 2, ax * .7);
      g.setLineDash([]);
      for (var i = 0; i < 12; i++) {
        var an = -Math.PI / 2 + i * TAU / 12,
          _x2 = 360 + 300 * Math.cos(an),
          _y3 = 640 + 300 * Math.sin(an);
        var hi = i === 0 && !bflat || i === 8 && bflat || i === 0;
        dot(_x2, _y3, hi ? 30 : 24, hi ? i === 8 ? COL.pink : COL.gold : 'rgba(255,255,255,.08)', ax, hi ? 22 : 0);
        txt(CIRCLE[i], _x2, _y3, 22, hi ? '#000' : COL.ink, 'mono', 'center', ax, '600');
      }
      txt('THE AXIS NOTE', 360, 1070, 44, COL.gold, 'wm', 'center', ax);
      txt('D mirrors the circle: A↔G, E↔C, B↔F, F♯↔B♭', 360, 1116, 18, COL.mute, 'mono', 'center', ax);
      txt('on a piano, the keys are symmetric around D', 360, 1146, 18, COL.mute, 'mono', 'center', ax);
    }
    // same notes, opposite order
    var op = seg(60, 67.6, .5);
    if (op > 0) {
      for (var _k4 = 0; _k4 < 13; _k4++) {
        var x1 = lerp(360, 90, _k4 / 12),
          y1 = lerp(300, 960, _k4 / 12),
          x2 = lerp(360, 630, _k4 / 12);
        dot(x1, y1, 8, COL.gold, op, 10);
        dot(x2, y1, 8, COL.cyan, op, 10);
      }
      txt('SAME NOTES, OPPOSITE ORDER', 360, 1060, 38, COL.gold, 'wm', 'center', op);
      txt('fifths: D A E B F♯ C♯ G♯ D♯ A♯ F C G D', 360, 1108, 18, COL.gold, 'mono', 'center', op);
      txt('fourths: D G C F B♭ E♭ A♭ D♭ G♭ B E A D', 360, 1138, 18, COL.cyan, 'mono', 'center', op);
    }
    // minor thirds: from the centre to the right tip (hotspot x .48-1, y .45-.57)
    var mt = seg(67.2, 72.9, .4);
    if (mt > 0) {
      star(360, 653, 330, mt * .6);
      var notes = ['D', 'F', 'A♭', 'B', 'D'],
        _n2 = Math.min(5, Math.max(0, Math.floor(t - 67.5) + 1));
      line(380, 653, lerp(380, 680, Math.max(0, _n2 - 1) / 4), 653, COL.cyan, 4, mt * .8);
      for (var _k5 = 0; _k5 < _n2; _k5++) {
        var _x3 = lerp(380, 680, _k5 / 4);
        dot(_x3, 653, 11, COL.cyan, mt, 16);
        txt(notes[_k5], _x3, 618, 22, COL.cyan, 'mono', 'center', mt, '600');
      }
      txt('MINOR THIRDS', 360, 1070, 46, COL.cyan, 'wm', 'center', mt);
      txt('ascending +3 semitones: D F A♭ B D', 360, 1118, 18, COL.mute, 'mono', 'center', mt);
    }
    caption([[0, 6.5, 'A torus: a circle swept around a circle.'], [6.5, 13, 'The 12 notes, around the big circle, in fifths.'], [73, 88, 'One loop in fifths, one through the tube.'], [88, 107.5, 'Each chord here is a fifth above the last.']]);
  }
  function drawAum() {
    var k0 = sm((t - 107.5) / 1.5);
    for (var i = 0; i < 26; i++) {
      var ph = (t * .09 + i / 26) % 1,
        r = Math.pow(ph, 1.8) * 820;
      g.strokeStyle = "hsla(".concat(i * 30 % 360, ",85%,62%,").concat((.5 - ph * .45) * k0, ")");
      g.lineWidth = 2 + ph * 22;
      g.beginPath();
      g.arc(360, 560, r, 0, TAU);
      g.stroke();
    }
    dot(360, 560, 34 + 6 * Math.sin(t * 2), COL.gold, k0, 40);
    var k = sm((t - 109.2) / .6);
    g.globalAlpha = .7 * k;
    g.fillStyle = '#000';
    g.fillRect(150, 1000, 420, 150);
    g.globalAlpha = 1;
    txt('A U M', 360, 1060, 96, COL.gold, 'wm', 'center', k);
    txt('every scale, sounding from its centre', 360, 1124, 17, COL.ink, 'mono', 'center', k);
    header('MUSIC IS SHAPED LIKE A TORUS', 'stand-in · the hidden end');
  }

  /* ---------- FRACTAL: a golden-angle log spiral, self-similar under every zoom step ---------- */
  var MARKS = [[0.255, 'you: 1.80 m'], [-1, 'a hand: about 10 cm wide'], [-2, 'a fingernail: about 1 cm'], [-3, 'a grain of sand: about 1 mm'], [-4, 'a human hair: about 0.1 mm wide'], [-5, 'a red blood cell: about 8 µm'], [-6, 'E. coli: about 1 µm wide'], [-7, 'a flu virus: about 100 nm'], [-8, 'a cell membrane: 5 to 10 nm thick'], [-9, 'DNA: about 2 nm wide'], [-10, 'an atom: about 0.1 nm']];
  var SUP = {
    '-': '⁻',
    0: '⁰',
    1: '¹',
    2: '²',
    3: '³',
    4: '⁴',
    5: '⁵',
    6: '⁶',
    7: '⁷',
    8: '⁸',
    9: '⁹'
  };
  var logScale = function logScale() {
    return 0.255 - 10.255 * Math.min(1, Math.max(0, (t - 5) / 43));
  };
  function drawFractal() {
    var bgG = g.createLinearGradient(0, 0, 0, H);
    bgG.addColorStop(0, '#04110c');
    bgG.addColorStop(1, '#010403');
    g.fillStyle = bgG;
    g.fillRect(0, 0, W, H);
    var L = logScale(),
      q = 1.09,
      phase = (0.255 - L) / Math.log10(q);
    var mv = sm((t - 38) / 9),
      cx = lerp(223, 425, mv),
      cy = lerp(640, 602, mv);
    var zoomOn = sm((t - 3) / 3) * (1 - .6 * sm((t - 53) / 2));
    if (zoomOn > 0) {
      var nLo = Math.floor(phase - Math.log(1300) / Math.log(q)),
        nHi = Math.ceil(phase - Math.log(2) / Math.log(q));
      for (var n = nLo; n <= nHi; n++) {
        var rho = Math.pow(q, phase - n),
          an = n * GA + t * .05,
          x = cx + rho * Math.cos(an),
          y = cy + rho * Math.sin(an),
          s = rho * .16;
        if (x < -s || x > W + s || y < -s || y > H + s) continue;
        var hue = 150 + (n % 12 + 12) % 12 * 18;
        g.globalAlpha = zoomOn * Math.min(1, rho / 40);
        g.fillStyle = "hsl(".concat(hue, ",70%,").concat(42 + n % 3 * 9, "%)");
        g.beginPath();
        g.arc(x, y, s, 0, TAU);
        g.fill();
        if (s > 26) {
          g.strokeStyle = 'rgba(255,243,251,.6)';
          g.lineWidth = 2;
          g.beginPath();
          g.arc(x, y, s * .72, 0, TAU);
          g.stroke();
          for (var m = 1; m < 9; m++) {
            var rr = s * .6 * Math.pow(.8, m),
              a2 = m * GA + an;
            g.fillStyle = m % 2 ? COL.gold : '#e8f4ff';
            g.beginPath();
            g.arc(x + rr * Math.cos(a2), y + rr * Math.sin(a2), Math.max(1.5, s * .07), 0, TAU);
            g.fill();
          }
        }
      }
      g.globalAlpha = 1;
    }
    // human scale (hotspot x .60-.96, y .44-.82)
    var hk = 1 - sm((t - 5.6) / 1.2);
    if (hk > 0) {
      txt('How small is an atom?', 360, 230, 50, COL.ink, 'wm', 'center', hk);
      g.globalAlpha = hk;
      g.fillStyle = '#c9c3bd';
      g.beginPath();
      g.arc(560, 640, 38, 0, TAU);
      g.fill();
      g.beginPath();
      g.ellipse(560, 760, 55, 80, 0, Math.PI, TAU);
      g.fill();
      g.fillRect(505, 755, 110, 125);
      g.fillRect(515, 860, 36, 150);
      g.fillRect(569, 860, 36, 150);
      g.globalAlpha = 1;
      txt('1.80 m', 560, 585, 26, COL.ink, 'mono', 'center', hk, '600');
      line(650, 602, 650, 1010, COL.ink, 2, hk * .6);
      line(640, 602, 660, 602, COL.ink, 2, hk * .6);
      line(640, 1010, 660, 1010, COL.ink, 2, hk * .6);
    }
    var sp = seg(30.6, 38, .5);
    txt('the same spirals, deeper', 223, 160, 24, COL.gold, 'chivo', 'center', sp, '500');
    // the target (hotspot x .42-.76, y .34-.60)
    var tg = seg(47.2, 64.5, .3);
    if (tg > 0) {
      var pulse = t * 1.2 % 1;
      g.globalAlpha = tg * (1 - pulse);
      g.strokeStyle = '#ff3b3b';
      g.lineWidth = 3;
      g.beginPath();
      g.arc(425, 602, 22 + pulse * 70, 0, TAU);
      g.stroke();
      g.globalAlpha = 1;
      dot(425, 602, 20, '#ff3b3b', tg, 26);
      txt('0.1 nm', 425, 680, 26, COL.ink, 'mono', 'center', tg, '600');
    }
    // scale readout
    if (t > 4.5) {
      var e = Math.round(L),
        es = String(e).split('').map(function (c) {
          return SUP[c];
        }).join('');
      g.globalAlpha = .6;
      g.fillStyle = '#000';
      g.fillRect(40, 1080, 640, 110);
      g.globalAlpha = 1;
      txt("10".concat(es, " m"), 360, 1112, 40, COL.cyan, 'wm', 'center');
      var mk = MARKS.reduce(function (b, m) {
        return Math.abs(m[0] - L) < Math.abs(b[0] - L) ? m : b;
      });
      txt(Math.abs(mk[0] - L) < .45 ? mk[1] : 'zooming…', 360, 1158, 20, COL.ink, 'mono', 'center', 1);
    }
    txt('stand-in · drawn in code', 360, 40, 14, COL.mute, 'mono');
    caption([[53.5, 64.5, '1.80 m to 0.1 nm: about 10 orders of magnitude.']]);
  }

  /* ---------- MONAD and COINS: book pages, a head, a coin ---------- */
  function head(cx, cy, a, profile) {
    g.globalAlpha = a;
    g.fillStyle = '#e8b46a';
    if (profile) {
      g.beginPath();
      g.ellipse(cx, cy, 120, 150, 0, 0, TAU);
      g.fill();
      g.beginPath();
      g.moveTo(cx - 118, cy - 10);
      g.lineTo(cx - 150, cy + 30);
      g.lineTo(cx - 112, cy + 40);
      g.fill();
      g.fillRect(cx - 40, cy + 130, 100, 110);
    } else {
      g.beginPath();
      g.ellipse(cx, cy, 130, 160, 0, 0, TAU);
      g.fill();
      g.fillRect(cx - 50, cy + 140, 100, 90);
      g.beginPath();
      g.ellipse(cx, cy + 300, 260, 110, 0, Math.PI, TAU);
      g.fill();
    }
    for (var i = 0; i < 4; i++) {
      g.fillStyle = ['#c8402a', '#f08a2c', '#3d64b8', '#f4d27a'][i];
      g.beginPath();
      g.ellipse(profile ? cx + 10 : cx, cy - 55, 100 - i * 22, 70 - i * 15, 0, 0, TAU);
      g.fill();
    }
    g.globalAlpha = 1;
  }
  function eye(x, y, s, a) {
    g.globalAlpha = a;
    g.fillStyle = '#fff8ea';
    g.beginPath();
    g.moveTo(x - s, y);
    g.quadraticCurveTo(x, y - s * .75, x + s, y);
    g.quadraticCurveTo(x, y + s * .75, x - s, y);
    g.fill();
    g.fillStyle = '#2f7fb3';
    g.beginPath();
    g.arc(x, y, s * .36, 0, TAU);
    g.fill();
    g.fillStyle = '#000';
    g.beginPath();
    g.arc(x, y, s * .16, 0, TAU);
    g.fill();
    g.globalAlpha = 1;
  }
  function drawMonad() {
    g.fillStyle = '#100906';
    g.fillRect(0, 0, W, H);
    txt('stand-in · drawn in code', 360, 1270, 13, COL.mute, 'mono');
    var hd = 1 - .75 * seg(12.8, 28, .8);
    head(360, 560, hd, false);
    // eye in a radiant sun (hotspot x .30-.70, y .01-.18)
    var ek = 1 - .7 * seg(13, 49.5, .8);
    g.globalAlpha = ek;
    g.strokeStyle = COL.gold;
    g.lineWidth = 4;
    for (var i = 0; i < 24; i++) {
      var an = i / 24 * TAU + t * .05,
        r1 = 52,
        r2 = i % 2 ? 92 : 112;
      g.beginPath();
      g.moveTo(360 + r1 * Math.cos(an), 122 + r1 * Math.sin(an));
      g.lineTo(360 + r2 * Math.cos(an), 122 + r2 * Math.sin(an));
      g.stroke();
    }
    g.globalAlpha = 1;
    dot(360, 122, 50, '#f4b63a', ek, 30);
    eye(360, 122, 40, ek);
    line(360, 236, 360, 330, COL.gold, 3, ek * .5);
    // the book page (hotspot x .25-.77, y .37-.52)
    var pg = seg(12.8, 28, .8);
    if (pg > 0) {
      g.globalAlpha = pg;
      g.fillStyle = '#efe6d2';
      g.fillRect(110, 360, 500, 640);
      g.globalAlpha = 1;
      txt('Monad: from Greek monas, “unit”', 360, 410, 20, '#3a2a1c', 'chivo', 'center', pg, '600');
      for (var _i3 = 0; _i3 < 4; _i3++) {
        g.globalAlpha = pg * .25;
        g.fillStyle = '#3a2a1c';
        g.fillRect(150, 440 + _i3 * 14, 420, 5);
      }
      g.globalAlpha = 1;
      g.globalAlpha = pg;
      g.strokeStyle = '#3a2a1c';
      g.lineWidth = 4;
      g.beginPath();
      g.arc(367, 572, 34, 0, TAU);
      g.stroke();
      g.globalAlpha = 1;
      dot(367, 572, 8, '#3a2a1c', pg);
      for (var _i4 = 0, _arr2 = [['MONAD', 262, 518], ['UNITY', 474, 518], ['EGO', 262, 628], ['MIND', 474, 628]]; _i4 < _arr2.length; _i4++) {
        var _arr2$_i = _slicedToArray(_arr2[_i4], 3),
          s = _arr2$_i[0],
          x = _arr2$_i[1],
          y = _arr2$_i[2];
        txt(s, x, y, 28, '#1d140c', 'mono', 'center', pg, '600');
      }
      for (var _i5 = 0; _i5 < 12; _i5++) {
        g.globalAlpha = pg * .25;
        g.fillStyle = '#3a2a1c';
        g.fillRect(150, 700 + _i5 * 22, _i5 % 4 === 3 ? 260 : 420, 6);
      }
      g.globalAlpha = 1;
    }
    // Leibniz card
    var lb = seg(28.5, 50, .8);
    if (lb > 0) {
      g.globalAlpha = .8 * lb;
      g.fillStyle = '#05080c';
      g.fillRect(70, 760, 580, 300);
      g.strokeStyle = 'rgba(0,229,255,.5)';
      g.strokeRect(70, 760, 580, 300);
      g.globalAlpha = 1;
      txt('LEIBNIZ, 1714', 360, 810, 36, COL.cyan, 'wm', 'center', lb);
      txt('Monadology', 360, 852, 20, COL.mute, 'mono', 'center', lb);
      txt('a simple substance, without parts', 360, 912, 22, COL.ink, 'chivo', 'center', lb);
      txt('no windows: nothing goes in or out', 360, 956, 22, COL.ink, 'chivo', 'center', lb);
      txt('each one mirrors the universe', 360, 1000, 22, COL.ink, 'chivo', 'center', lb);
    }
    caption([[0, 6, 'An eye in a radiant sun.'], [6, 12.6, 'Above the head: a symbol, not an organ.'], [13, 20, 'Monad, unity, ego, mind.'], [20, 28, 'One word, four labels.'], [28.5, 38, 'A second meaning, from 1714.'], [38, 49.5, 'Listen: the same voice band as the next clip.']]);
  }
  function drawCoins() {
    g.fillStyle = '#07070a';
    g.fillRect(0, 0, W, H);
    txt('stand-in · drawn in code', 360, 1270, 13, COL.mute, 'mono');
    var sc = 1 - seg(35.8, 50, .6);
    if (sc > 0) {
      head(520, 520, sc * (1 - .6 * seg(30.2, 36, .4)), true);
      eye(445, 470, 26, sc);
      // the beam and the bag (hotspot x .08-.36, y .33-.51)
      var bk = sc * (1 - seg(30.2, 36, .3));
      g.globalAlpha = bk * (.35 + .15 * Math.sin(t * 3));
      g.fillStyle = COL.gold;
      g.beginPath();
      g.moveTo(420, 462);
      g.lineTo(230, 500);
      g.lineTo(230, 580);
      g.lineTo(420, 478);
      g.fill();
      g.globalAlpha = 1;
      g.globalAlpha = bk;
      g.fillStyle = '#d9a338';
      g.beginPath();
      g.moveTo(130, 470);
      g.quadraticCurveTo(70, 600, 160, 630);
      g.quadraticCurveTo(250, 600, 190, 470);
      g.fill();
      g.fillStyle = '#b07d20';
      g.fillRect(132, 456, 60, 16);
      g.globalAlpha = 1;
      txt('¤', 160, 565, 52, '#4a3000', 'chivo', 'center', bk, '600');
      for (var i = 0; i < 4; i++) dot(115 + i * 30, 640 - i % 2 * 6, 13, '#f4c54a', bk);
      // three faces (hotspot x .08-.56, y .30-.54)
      var fk = seg(30.2, 36, .3);
      if (fk > 0) for (var _i6 = 0; _i6 < 3; _i6++) {
        var x = 120 + _i6 * 116,
          y = 530;
        g.globalAlpha = fk;
        g.fillStyle = ['#e8b46a', '#d27b55', '#f4e2b0'][_i6];
        g.beginPath();
        g.ellipse(x, y, 46, 70, 0, 0, TAU);
        g.fill();
        g.globalAlpha = 1;
        eye(x, y - 10, 16, fk);
        txt(['body', 'ego', 'self'][_i6], x, 640, 22, COL.ink, 'mono', 'center', fk, '600');
      }
    }
    // coin tosses: deterministic by toss index, so seeking is exact
    var ck = seg(36, 50, .5);
    if (ck > 0) {
      var n = Math.max(0, Math.min(130, Math.floor((t - 36) / .1)));
      var h = 0;
      var pts = [];
      for (var _i7 = 0; _i7 < n; _i7++) {
        if (hash(_i7) < .5) h++;
        pts.push(h / (_i7 + 1));
      }
      var flip = (window.SSUX ? SSUX.reduced() : RMQ.matches) ? 0 : (t - 36) / .5 % 1,
        face = n > 0 && hash(n - 1) < .5; // the coin turns at 2 Hz; the tally counts every 0.1 s
      g.globalAlpha = ck;
      g.fillStyle = '#f4c54a';
      g.beginPath();
      g.ellipse(360, 330, 110, 110 * Math.abs(Math.cos(flip * Math.PI)), 0, 0, TAU);
      g.fill();
      g.globalAlpha = 1;
      txt(face ? 'H' : 'T', 360, 332, 80, '#4a3000', 'wm', 'center', ck * Math.abs(Math.cos(flip * Math.PI)));
      txt("".concat(n, " tosses \xB7 heads ").concat(h, " \xB7 tails ").concat(n - h), 360, 500, 24, COL.ink, 'mono', 'center', ck, '600');
      var gx = 80,
        gy = 560,
        gw = 560,
        gh = 320;
      g.globalAlpha = ck;
      g.strokeStyle = 'rgba(255,255,255,.2)';
      g.lineWidth = 2;
      g.strokeRect(gx, gy, gw, gh);
      g.setLineDash([8, 8]);
      g.strokeStyle = COL.gold;
      g.beginPath();
      g.moveTo(gx, gy + gh / 2);
      g.lineTo(gx + gw, gy + gh / 2);
      g.stroke();
      g.setLineDash([]);
      g.strokeStyle = COL.cyan;
      g.lineWidth = 3;
      g.beginPath();
      pts.forEach(function (p, i) {
        return g[i ? 'lineTo' : 'moveTo'](gx + gw * (i + 1) / 130, gy + gh * (1 - p));
      });
      g.stroke();
      g.globalAlpha = 1;
      txt('share of heads', gx, gy - 18, 18, COL.cyan, 'mono', 'left', ck);
      txt('½', gx + gw + 10, gy + gh / 2, 24, COL.gold, 'mono', 'left', ck, '600');
      txt('A COIN HAS NO MEMORY', 360, 980, 40, COL.gold, 'wm', 'center', ck);
      txt('each toss: ½, whatever came before', 360, 1030, 20, COL.mute, 'mono', 'center', ck);
    }
    caption([[0, 10, 'A beam from the eye to a bag of coins.'], [10, 20, 'The picture puts satisfaction outside.'], [20, 30.2, 'Notice the voice: same band as the Monad.'], [30.4, 35.8, 'Three layers: body, ego, self.'], [36, 43, 'Toss a fair coin, 130 times.'], [43, 49.5, 'Heads drifts towards ½. Streaks still happen.']]);
  }

  /* ---------- soundtrack: same frequencies as the real clips ---------- */
  function score() {
    // returns { pad: [[f, gain] x3], lead: {id, m} | null, voice: [f, gain] | null, shim, toss }
    var o = {
      pad: [[110, 0], [110, 0], [110, 0]],
      lead: null,
      voice: null,
      shim: 0,
      toss: -1
    };
    var P = function P(ms, gs) {
      o.pad = ms.map(function (m, i) {
        var _gs$i;
        return [mf(m), (_gs$i = gs[i]) !== null && _gs$i !== void 0 ? _gs$i : gs[0]];
      });
    };
    if (clip === 'torus') {
      if (t >= 108) {
        P([38, 45, 50], [.16, .08, .05]);
        return o;
      } // D2 73.4, A2 110, D3 146.8: all under 250 Hz
      if (t < 13.5) P([50, 57, 62], [.06]);else if (t < 28) P([50, 57, 50], [.05, .04, 0]);else if (t < 44) P([50, 45, 50], [.05, .04, 0]);else if (t < 60) P(Math.floor((t - 44) / 2) % 2 ? [46, 50, 53] : [50, 54, 57], [.1]); // B♭ major / D major: D3 sounds in both
      else if (t < 72.5) P([50, 57, 62], [.06]);else {
        var r = 50 + 7 * (Math.floor((t - 72.5) / 3) % 12) % 12;
        P([r, r + 4, r + 7], [.07]);
      }
      var fold = function fold(m) {
        while (m >= 67) m -= 12;
        return m;
      };
      if (t >= 13.5 && t < 21.5) {
        var k = Math.floor((t - 13.5) / .6);
        if (k < 13) o.lead = {
          id: 'f' + k,
          m: fold(62 + 7 * k)
        };
      } else if (t >= 23 && t < 27.5) {
        var _k6 = Math.floor((t - 23) / .6);
        if (_k6 < 7) o.lead = {
          id: 'b' + _k6,
          m: fold(58 + 5 * _k6)
        };
      } else if (t >= 28.5 && t < 44) {
        var _k7 = Math.floor((t - 28.5) / 1.25);
        if (_k7 < 12) o.lead = {
          id: 'c' + _k7,
          m: 62 + _k7
        };
      } else if (t >= 67.5 && t < 72.5) {
        var _k8 = Math.floor(t - 67.5);
        o.lead = {
          id: 'm' + _k8,
          m: 62 + 3 * _k8
        };
      }
    } else if (clip === 'fractal') {
      var d = t < 40 ? 77.78 : t < 44 ? lerp(77.78, 69.30, (t - 40) / 4) : 69.30; // D♯2 then C♯2
      var gn = t < 40 ? .2 : t < 44 ? .2 : t < 53 ? .4 : .13; // the drop: bass amplitude doubles (+6 dB)
      o.pad = [[d, gn], [d * 2, .04], [d * 3, .015]];
      o.shim = t > 5 && t < 44 ? .012 : 0;
    } else {
      var notes = [60, 59, 61, 60, 59, 66, 60, 61]; // C4 B3 C♯4 C4 B3 F♯4 C4 C♯4: centred near 260-270 Hz
      o.voice = [mf(notes[Math.floor(t / .7) % notes.length]), clip === 'coins' && t > 36 ? .05 : .09];
      P([45, 52, 45], [.03, .02, 0]);
      if (clip === 'coins' && t >= 36 && t < 49) o.toss = Math.floor((t - 36) / .1);
    }
    return o;
  }
  function connect(ac, dest) {
    if (A) return;
    try {
      A = {
        ac: ac
      };
      A.master = ac.createGain();
      A.master.gain.value = 0;
      A.master.connect(dest);
      var osc = function osc(type, f) {
        var gn = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
        var o = ac.createOscillator();
        o.type = type;
        o.frequency.value = f;
        var gg = ac.createGain();
        gg.gain.value = gn;
        o.connect(gg);
        o.start();
        return {
          o: o,
          g: gg
        };
      };
      A.pad = [0, 1, 2].map(function () {
        var v = osc('triangle', 110);
        v.g.connect(A.master);
        return v;
      });
      A.lead = osc('triangle', 294);
      A.lead.g.connect(A.master);
      A.voice = osc('sawtooth', 262);
      A.vlp = ac.createBiquadFilter();
      A.vlp.type = 'lowpass';
      A.vlp.frequency.value = 900;
      A.voice.g.connect(A.vlp);
      A.vlp.connect(A.master);
      A.shim = osc('sine', 2093);
      A.shim.g.connect(A.master);
      var nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate),
        d = nb.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      A.noise = ac.createBufferSource();
      A.noise.buffer = nb;
      A.noise.loop = true;
      A.nhp = ac.createBiquadFilter();
      A.nhp.type = 'highpass';
      A.nhp.frequency.value = 4000;
      A.ng = ac.createGain();
      A.ng.gain.value = 0;
      A.noise.connect(A.nhp);
      A.nhp.connect(A.ng);
      A.ng.connect(A.master);
      A.noise.start();
    } catch (e) {
      A = null;
    }
  }
  function sound() {
    if (!A) return;
    var now = A.ac.currentTime,
      tc = .04,
      o = score();
    A.master.gain.setTargetAtTime(playing && P.visible ? .9 : 0, now, .03);
    o.pad.forEach(function (_ref, i) {
      var _ref2 = _slicedToArray(_ref, 2),
        f = _ref2[0],
        gn = _ref2[1];
      A.pad[i].o.frequency.setTargetAtTime(f, now, tc);
      A.pad[i].g.gain.setTargetAtTime(gn, now, .08);
    });
    if (o.voice) {
      A.voice.o.frequency.setTargetAtTime(o.voice[0], now, .03);
      A.voice.g.gain.setTargetAtTime(o.voice[1] * (.35 + .65 * Math.abs(Math.sin(t * Math.PI / .28))), now, .02);
    } else A.voice.g.gain.setTargetAtTime(0, now, .05);
    A.shim.g.gain.setTargetAtTime(o.shim * (.5 + .5 * Math.sin(t * 5)), now, .05);
    if (playing && o.lead && o.lead.id !== lastLead) {
      lastLead = o.lead.id;
      var gg = A.lead.g.gain;
      A.lead.o.frequency.setValueAtTime(mf(o.lead.m), now);
      gg.cancelScheduledValues(now);
      gg.setValueAtTime(.0001, now);
      gg.linearRampToValueAtTime(.16, now + .012);
      gg.setTargetAtTime(0, now + .03, .22);
    }
    if (!o.lead) lastLead = -1;
    if (playing && o.toss >= 0 && o.toss !== lastToss) {
      lastToss = o.toss;
      var _gg = A.ng.gain;
      _gg.cancelScheduledValues(now);
      _gg.setValueAtTime(.0001, now);
      _gg.linearRampToValueAtTime(.05, now + .004);
      _gg.setTargetAtTime(0, now + .01, .025);
    }
  }

  /* ---------- the player interface ---------- */
  var cw = 0,
    ch = 0;
  function resize() {
    var r = cv.getBoundingClientRect(),
      dpr = Math.min(2, window.devicePixelRatio || 1);
    var w = Math.round(r.width * dpr),
      h = Math.round(r.height * dpr);
    if (w < 90 || h < 160) {
      w = 360;
      h = 640;
    }
    if (w !== cw || h !== ch) {
      cw = cv.width = w;
      ch = cv.height = h;
    }
  }
  function draw() {
    resize();
    g.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0);
    g.textBaseline = 'middle';
    if (clip === 'torus') drawTorus();else if (clip === 'fractal') drawFractal();else if (clip === 'monad') drawMonad();else drawCoins();
  }
  var P = {
    el: cv,
    isStandIn: true,
    readyState: 4,
    seeking: false,
    visible: false,
    frozen: false,
    classList: cv.classList,
    dataset: cv.dataset,
    get videoWidth() {
      return cv.width;
    },
    get videoHeight() {
      return cv.height;
    },
    get duration() {
      return DUR[clip] || 0;
    },
    get currentTime() {
      return t;
    },
    set currentTime(v) {
      t = Math.max(0, Math.min(DUR[clip] || 0, +v || 0));
      lastToss = -1;
    },
    get paused() {
      return !playing;
    },
    get ended() {
      return t >= (DUR[clip] || 0) - .01;
    },
    get clip() {
      return clip;
    },
    play: function play() {
      playing = true;
      return Promise.resolve();
    },
    pause: function pause() {
      playing = false;
      if (A) {
        try {
          A.master.gain.setTargetAtTime(0, A.ac.currentTime, .03);
        } catch (e) {}
      }
    },
    load: function load(id, start) {
      clip = id;
      t = start || 0;
      lastLead = -1;
      lastToss = -1;
    },
    connect: connect,
    draw: draw,
    tick: function tick(dt) {
      if (playing) {
        t = Math.min(DUR[clip], t + dt);
        if (t >= DUR[clip]) playing = false;
      }
      if (P.visible && !P.frozen) draw();
      sound();
    }
  };
  return P;
}();
