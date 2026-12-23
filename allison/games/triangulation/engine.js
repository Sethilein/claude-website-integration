/* =====================================================================
   Triangulation engine (v3, Schwarz Arcade overhaul, Dec 2026). Reads GAME_DATA (gameData.js) and never writes to it.
   Modules: Store, Effects, Sources, VideoEngine (double buffer + StandIn), AudioFocus (filter, analyser, master),
   Harmony (chords), FX (sparkle), Hotspots, Deck (spectrum you drag to tune, timeline), Bank (triangle board with
   bearings over the case map), CaseMap (circle of fifths), Clerk (guide), Bridge (mini-games), Shell (title, pause,
   end; the arcade's SSUX engine: app bridge, sound setting, haptics, coach), Debug (?debug), UI loop.
   ===================================================================== */
'use strict';

function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _createForOfIteratorHelper(r, t) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!e) { if (Array.isArray(r) || (e = _unsupportedIterableToArray(r)) || t && r && "number" == typeof r.length) { e && (r = e); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, i = !1; return { s: function s() { e = e.call(r); }, n: function n() { var r = e.next(); return a = r.done, r; }, e: function e(r) { i = !0, o = r; }, f: function f() { try { if (!a) { var r = e.return; if (null != r && (r = r.call(e), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (i) throw o; } } }; }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
{
  var D = GAME_DATA;
  var UX = window.SSUX || {
    ready: function ready() {},
    started: function started() {},
    score: function score() {},
    end: function end(o) {
      return o.score;
    },
    best: function best() {
      return 0;
    },
    haptic: function haptic() {},
    coach: function coach() {
      return false;
    },
    share: function share() {},
    toast: function toast() {},
    sound: function sound() {
      return true;
    },
    setSound: function setSound() {},
    onPause: function onPause() {},
    onResume: function onResume() {},
    onMute: function onMute() {},
    pause: function pause() {},
    resume: function resume() {},
    reduced: function reduced() {
      return matchMedia('(prefers-reduced-motion: reduce)').matches;
    },
    show: function show() {},
    embedded: false
  };
  var $ = function $(s) {
    return document.querySelector(s);
  };
  var $$ = function $$(s) {
    return _toConsumableArray(document.querySelectorAll(s));
  };
  var byId = function byId(a) {
    return Object.fromEntries(a.map(function (o) {
      return [o.id, o];
    }));
  };
  var CLIP = byId(D.clips),
    NODE = byId(D.nodes),
    CLUE = byId(D.clues),
    RULE = byId(D.rules),
    GAMES = byId(D.games),
    MODES = byId(D.modes);
  var clamp = function clamp(v, a, b) {
    return v < a ? a : v > b ? b : v;
  };
  var fmt = function fmt(t) {
    t = Math.max(0, t);
    return Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  };
  var esc = function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[c];
    });
  };
  var MOD = {
    visual: 'Visual',
    audio: 'Audio',
    context: 'Context'
  };
  var COL = {
    pink: '#FF2A95',
    cyan: '#00E5FF',
    gold: '#FFD36B',
    dgold: '#FFB347',
    ink: '#fff3fb',
    red: '#FF5A36',
    mute: '#a39aa0',
    violet: '#A98BFF'
  };
  // arcade colour code: pink = you, cyan = heard/measured, gold = known/reward, violet = seen (visual clues), red = warning
  var MODCOL = {
    visual: COL.violet,
    audio: COL.cyan,
    context: COL.gold
  };
  var LINK = 'https://claude.ai/artifact/QyMmzXoTtBVseoJy1mEfjE';
  var DEV = /[?&#](debug|local)\b/.test(location.search + location.hash);
  var reduced = function reduced() {
    return UX.reduced();
  };
  var pick = function pick(a) {
    return a[Math.floor(Math.random() * a.length)];
  };

  /* ---------------- Store (save game) ---------------- */
  var SAVE_KEY = 'sethArcade.triangulation.v1';
  var Store = {
    fresh: function fresh() {
      var mode = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'guided';
      return {
        clues: [],
        rules: [],
        unlocked: [],
        done: [],
        state: Object.fromEntries(D.state.map(function (s) {
          return [s.id, s.start];
        })),
        score: 0,
        node: D.startNode,
        mode: mode,
        played: 0,
        filed: false,
        hints: 0,
        wrong: 0
      };
    },
    load: function load() {
      try {
        var d = JSON.parse(localStorage.getItem(SAVE_KEY));
        if (d && Array.isArray(d.clues) && d.state) return Object.assign(this.fresh(), d);
      } catch (e) {}
      return this.fresh();
    },
    save: function save() {
      try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(_S));
      } catch (e) {}
    }
  };
  var _S = Store.load();
  function sanitize() {
    _S.clues = _S.clues.filter(function (id) {
      return CLUE[id];
    });
    _S.rules = _S.rules.filter(function (id) {
      return RULE[id];
    });
    var _iterator = _createForOfIteratorHelper(D.state),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var s = _step.value;
        if (typeof _S.state[s.id] !== 'number') _S.state[s.id] = s.start;
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    if (!MODES[_S.mode]) _S.mode = 'guided';
    for (var _i = 0, _arr = ['unlocked', 'done']; _i < _arr.length; _i++) {
      var k = _arr[_i];
      if (!Array.isArray(_S[k])) _S[k] = [];
    }
    // a save from an older version may hold a rule or a finished node whose effects now grant more (c_tonnetz, c_dimension...): grant them silently, or those rules could never be reached
    var grants = [].concat(_toConsumableArray(_S.rules.flatMap(function (id) {
      return RULE[id].effects;
    })), _toConsumableArray(D.triggers.filter(function (t) {
      return t.on === 'nodeComplete' && _S.done.includes(t.node);
    }).flatMap(function (t) {
      return t.effects;
    })));
    var _iterator2 = _createForOfIteratorHelper(grants),
      _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
        var e = _step2.value;
        if (e.type === 'grantClue' && CLUE[e.clue] && !_S.clues.includes(e.clue)) _S.clues.push(e.clue);
        if (e.type === 'unlockNode' && NODE[e.node] && !_S.unlocked.includes(e.node)) _S.unlocked.push(e.node);
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
    if (!NODE[_S.node] || NODE[_S.node].hidden && !_S.unlocked.includes(_S.node)) _S.node = D.startNode;
  }
  sanitize();
  var mult = function mult() {
    return MODES[_S.mode].mult;
  };
  var rankOf = function rankOf(n) {
    return D.ranks.reduce(function (r, x) {
      return n >= x.min ? x : r;
    }, D.ranks[0]);
  };
  var night = function night() {
    return _S.mode === 'night';
  };

  /* ---------------- tiny UI helpers ---------------- */
  var toastT = 0,
    runOn = false;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(function () {
      return t.classList.remove('on');
    }, 2600);
  }
  var scoreLast = 0,
    scoreT = 0;
  function reportScore() {
    if (!runOn) return;
    var now = performance.now();
    clearTimeout(scoreT);
    if (now - scoreLast >= 260) {
      scoreLast = now;
      UX.score(_S.score);
    } else scoreT = setTimeout(reportScore, 260 - (now - scoreLast));
  }
  function addScore(n) {
    if (n > 0) n *= mult();
    var before = _S.score;
    _S.score = Math.max(0, _S.score + n);
    $('#score').textContent = _S.score.toLocaleString('en');
    if (_S.score !== before) reportScore();
  }
  function show(id, on) {
    var el = $('#' + id);
    if (!el) return;
    if (on && el.hidden) {
      el.hidden = false;
      if (id !== 'debug') try {
        UX.show(el, true);
      } catch (e) {}
    } else if (!on) el.hidden = true;
  }
  var isOpen = function isOpen(id) {
    return !$('#' + id).hidden;
  };
  var anyOpen = function anyOpen() {
    return ['bank', 'synth', 'debug', 'game', 'intro', 'end', 'pause'].some(isOpen);
  };
  var blocking = function blocking() {
    return ['bank', 'synth', 'game', 'intro', 'end', 'pause'].some(isOpen) || isOpen('inspect') || isOpen('choice');
  };
  function tip(key, text) {
    if (document.querySelector('.ssux-coach')) return false;
    return UX.coach(key, text);
  }

  /* ---------------- Clerk: the guide's dry voice ---------------- */
  var G = D.guide;
  function clerk(line) {
    var el = $('#guideLine');
    if (!el || !line) return;
    el.textContent = line;
    el.parentElement.classList.remove('say');
    void el.offsetWidth;
    el.parentElement.classList.add('say');
  }

  /* ---------------- Harmony: chords on a bus of their own (not filtered, not analysed) ---------------- */
  var mf = function mf(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  };
  var NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
  function noteOf(f) {
    var x = 69 + 12 * Math.log2(f / 440),
      m = Math.round(x),
      c = Math.round((x - m) * 100);
    return {
      m: m,
      name: NAMES[(m % 12 + 12) % 12] + (Math.floor(m / 12) - 1),
      cents: c
    };
  }
  var Harmony = {
    out: null,
    init: function init(ac, dest) {
      if (this.out) return;
      try {
        var c = ac.createDynamicsCompressor();
        this.out = ac.createGain();
        this.out.gain.value = .5;
        this.out.connect(c);
        c.connect(dest);
      } catch (e) {
        this.out = null;
      }
    },
    note: function note(m) {
      var when = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
      var dur = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 1.4;
      var vol = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : .12;
      var type = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : 'triangle';
      var ac = AudioFocus.ac;
      if (!ac || !this.out || ac.state !== 'running') return;
      var t0 = ac.currentTime + when,
        o = ac.createOscillator(),
        o2 = ac.createOscillator(),
        g = ac.createGain();
      o.type = type;
      o2.type = 'sine';
      o.frequency.value = mf(m);
      o2.frequency.value = mf(m) * 2.001;
      g.gain.setValueAtTime(.0001, t0);
      g.gain.linearRampToValueAtTime(vol, t0 + .015);
      g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
      var g2 = ac.createGain();
      g2.gain.value = .25;
      o2.connect(g2);
      g2.connect(g);
      o.connect(g);
      g.connect(this.out);
      o.start(t0);
      o2.start(t0);
      o.stop(t0 + dur + .05);
      o2.stop(t0 + dur + .05);
    },
    chord: function chord(ms) {
      var _this = this;
      var arp = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
      var dur = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 2.2;
      var vol = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : .1;
      ms.forEach(function (m, i) {
        return _this.note(m, i * arp, dur, vol);
      });
    },
    // the key a synthesis will land on: the n-th step round the circle of fifths from C
    keyFor: function keyFor(n) {
      return D.harmony.keys[n % 12];
    },
    triad: function triad(n) {
      var r = 48 + D.harmony.keys[n % 12].pc;
      return [r, r + 4, r + 7];
    },
    clue: function clue(mod) {
      var base = {
        visual: 79,
        audio: 76,
        context: 72
      }[mod] || 72;
      this.note(base, 0, .7, .08);
      this.note(base + 7, .08, .9, .06);
    },
    sour: function sour() {
      this.chord([48, 54, 49], 0, .5, .07);
    },
    // a soft open fifth when two picked clues share a bearing
    bearing: function bearing(n) {
      var t = this.triad(n);
      this.note(t[0] + 12, 0, 1.2, .05, 'sine');
      this.note(t[2] + 12, .05, 1.2, .045, 'sine');
    }
  };

  /* ---------------- FX: sparkle particles on a fixed canvas, capped and pooled ---------------- */
  var FX = {
    cv: null,
    g: null,
    P: [],
    max: 180,
    w: 0,
    h: 0,
    live: 0,
    init: function init() {
      this.cv = $('#fx');
      this.g = this.cv.getContext('2d');
      for (var i = 0; i < this.max; i++) this.P.push({
        on: false
      });
    },
    burst: function burst(x, y) {
      var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 60;
      var cols = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : [COL.gold, COL.violet, COL.cyan, COL.ink];
      if (reduced()) n = Math.round(n * .25);
      var _iterator3 = _createForOfIteratorHelper(this.P),
        _step3;
      try {
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
          var p = _step3.value;
          if (n <= 0) break;
          if (p.on) continue;
          var a = Math.random() * Math.PI * 2,
            s = 80 + Math.random() * 320;
          Object.assign(p, {
            on: true,
            x: x,
            y: y,
            vx: Math.cos(a) * s,
            vy: Math.sin(a) * s - 80,
            life: .7 + Math.random() * .8,
            age: 0,
            c: cols[n % cols.length],
            r: 1.5 + Math.random() * 2.5
          });
          n--;
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
    },
    at: function at(el, n, cols) {
      var r = el.getBoundingClientRect();
      this.burst(r.left + r.width / 2, r.top + r.height / 2, n, cols);
    },
    tick: function tick(dt) {
      var any = this.P.some(function (p) {
        return p.on;
      });
      if (!any) {
        if (this.live) {
          this.g.clearRect(0, 0, this.cv.width, this.cv.height);
          this.cv.hidden = true;
          this.live = 0;
        }
        return;
      }
      var dpr = Math.min(2, devicePixelRatio || 1),
        W = innerWidth,
        H = innerHeight;
      if (this.w !== W * dpr || this.h !== H * dpr) {
        this.w = this.cv.width = W * dpr;
        this.h = this.cv.height = H * dpr;
      }
      var g = this.g;
      var live = 0;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W, H);
      var _iterator4 = _createForOfIteratorHelper(this.P),
        _step4;
      try {
        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
          var p = _step4.value;
          if (!p.on) continue;
          p.age += dt;
          if (p.age > p.life) {
            p.on = false;
            continue;
          }
          live++;
          p.vy += 300 * dt;
          p.vx *= .985;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          var k = 1 - p.age / p.life;
          g.globalAlpha = k;
          g.fillStyle = p.c;
          g.beginPath();
          g.moveTo(p.x, p.y - p.r * 2.2);
          g.lineTo(p.x + p.r, p.y);
          g.lineTo(p.x, p.y + p.r * 2.2);
          g.lineTo(p.x - p.r, p.y);
          g.fill();
        }
      } catch (err) {
        _iterator4.e(err);
      } finally {
        _iterator4.f();
      }
      g.globalAlpha = 1;
      this.cv.hidden = !live;
      this.live = live;
    }
  };

  /* ---------------- Effects + triggers ---------------- */
  var offerGame = null,
    endPending = false;
  function collect(id, silent) {
    if (_S.clues.includes(id) || !CLUE[id]) return false;
    _S.clues.push(id);
    addScore(D.scoring[CLUE[id].modality] || 0);
    Store.save();
    Harmony.clue(CLUE[id].modality);
    if (_S.clues.length === 1) clerk(G.firstClue);
    if (!silent) toast("[".concat(MOD[CLUE[id].modality].toUpperCase(), "] ").concat(CLUE[id].title));
    $('#bBank').classList.remove('ping');
    void $('#bBank').offsetWidth;
    $('#bBank').classList.add('ping');
    renderAll();
    return true;
  }
  function applyEffects(list, log) {
    var _iterator5 = _createForOfIteratorHelper(list || []),
      _step5;
    try {
      for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
        var e = _step5.value;
        if (e.type === 'addState') {
          _S.state[e.key] = (_S.state[e.key] || 0) + e.value;
          log && log.push("".concat(e.key, " +").concat(e.value));
        } else if (e.type === 'grantClue') {
          if (collect(e.clue, true)) log && log.push("new context clue: ".concat(CLUE[e.clue].title));
        } else if (e.type === 'unlockNode') {
          if (!_S.unlocked.includes(e.node)) {
            _S.unlocked.push(e.node);
            log && log.push("hidden clip unlocked: ".concat(NODE[e.node].title));
            if (isOpen('choice')) renderChoice();
          }
        } else if (e.type === 'launchGame') {
          offerGame = e;
          log && log.push("game unlocked: ".concat(GAMES[e.game].title));
        }
      }
    } catch (err) {
      _iterator5.e(err);
    } finally {
      _iterator5.f();
    }
    Store.save();
    renderAll();
  }
  function fire(on, key) {
    var log = [];
    var _iterator6 = _createForOfIteratorHelper(D.triggers),
      _step6;
    try {
      for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
        var t = _step6.value;
        if (t.on === on && (t.node === key || t.game === key)) applyEffects(t.effects, log);
      }
    } catch (err) {
      _iterator6.e(err);
    } finally {
      _iterator6.f();
    }
    if (log.length) toast(log.join(' · '));
  }

  /* ---------------- Sources: find or load the clips (missing ones play as stand-ins). Only with ?local ---------------- */
  var srcMap = {};
  function probe(url) {
    var ms = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 5000;
    return new Promise(function (res) {
      var v = document.createElement('video');
      var done = false;
      var end = function end(d) {
        if (done) return;
        done = true;
        v.removeAttribute('src');
        v.load();
        res(d);
      };
      v.preload = 'metadata';
      v.muted = true;
      v.onloadedmetadata = function () {
        return end(v.duration);
      };
      v.onerror = function () {
        return end(0);
      };
      setTimeout(function () {
        return end(0);
      }, ms);
      v.src = url;
    });
  }
  function findDefaults() {
    return _findDefaults.apply(this, arguments);
  }
  function _findDefaults() {
    _findDefaults = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var r;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (/[?&#]local\b/.test(location.search + location.hash)) {
              _context.n = 1;
              break;
            }
            renderClipStatus();
            return _context.a(2);
          case 1:
            _context.n = 2;
            return Promise.all(D.clips.map(function (c) {
              return probe(c.src, 6000);
            }));
          case 2:
            r = _context.v;
            D.clips.forEach(function (c, i) {
              if (r[i] > 0) srcMap[c.id] = c.src;
            });
            renderClipStatus();
            renderAll();
          case 3:
            return _context.a(2);
        }
      }, _callee);
    }));
    return _findDefaults.apply(this, arguments);
  }
  function loadFiles(_x) {
    return _loadFiles.apply(this, arguments);
  }
  function _loadFiles() {
    _loadFiles = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(files) {
      var items, _iterator12, _step12, f, url, d, pairs, _i7, _items, it, _iterator13, _step13, c, usedI, usedC, _i8, _pairs, p, extra, _t;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.p = _context2.n) {
          case 0:
            $('#loadNote').textContent = 'Reading durations…';
            items = [];
            _iterator12 = _createForOfIteratorHelper(files);
            _context2.p = 1;
            _iterator12.s();
          case 2:
            if ((_step12 = _iterator12.n()).done) {
              _context2.n = 5;
              break;
            }
            f = _step12.value;
            url = URL.createObjectURL(f);
            _context2.n = 3;
            return probe(url, 8000);
          case 3:
            d = _context2.v;
            if (d > 0) items.push({
              url: url,
              d: d,
              name: f.name
            });
          case 4:
            _context2.n = 2;
            break;
          case 5:
            _context2.n = 7;
            break;
          case 6:
            _context2.p = 6;
            _t = _context2.v;
            _iterator12.e(_t);
          case 7:
            _context2.p = 7;
            _iterator12.f();
            return _context2.f(7);
          case 8:
            pairs = [];
            for (_i7 = 0, _items = items; _i7 < _items.length; _i7++) {
              it = _items[_i7];
              _iterator13 = _createForOfIteratorHelper(D.clips);
              try {
                for (_iterator13.s(); !(_step13 = _iterator13.n()).done;) {
                  c = _step13.value;
                  pairs.push({
                    it: it,
                    c: c,
                    diff: Math.abs(it.d - c.duration)
                  });
                }
              } catch (err) {
                _iterator13.e(err);
              } finally {
                _iterator13.f();
              }
            }
            pairs.sort(function (a, b) {
              return a.diff - b.diff;
            });
            usedI = new Set(), usedC = new Set();
            _i8 = 0, _pairs = pairs;
          case 9:
            if (!(_i8 < _pairs.length)) {
              _context2.n = 12;
              break;
            }
            p = _pairs[_i8];
            if (!(p.diff > 1.5 || usedI.has(p.it) || usedC.has(p.c.id))) {
              _context2.n = 10;
              break;
            }
            return _context2.a(3, 11);
          case 10:
            usedI.add(p.it);
            usedC.add(p.c.id);
            srcMap[p.c.id] = p.it.url;
          case 11:
            _i8++;
            _context2.n = 9;
            break;
          case 12:
            extra = items.filter(function (i) {
              return !usedI.has(i);
            }).length;
            renderClipStatus(extra ? "".concat(extra, " file(s) did not match a clip length.") : '');
            renderAll();
          case 13:
            return _context2.a(2);
        }
      }, _callee2, null, [[1, 6, 7, 8]]);
    }));
    return _loadFiles.apply(this, arguments);
  }
  function renderClipStatus() {
    var extra = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    $('#clipStatus').innerHTML = D.clips.map(function (c) {
      return "<div class=\"".concat(srcMap[c.id] ? 'ok' : '', "\">").concat(srcMap[c.id] ? '✓ clip' : '◇ stand-in', " \xB7 ").concat(esc(c.id), " \xB7 ").concat(fmt(c.duration), "</div>");
    }).join('');
    var n = Object.keys(srcMap).length;
    $('#loadNote').textContent = n === D.clips.length ? 'All four original clips are ready.' : n === 0 ? 'No clip files here, so each clip plays as a stand-in drawn in code: same moments, same frequencies. Have the four mp4s? Load them (matched by length).' : "".concat(n, " of ").concat(D.clips.length, " original clips found; the rest play as stand-ins. ").concat(extra);
  }
  $('#files').addEventListener('change', function (e) {
    if (e.target.files.length) loadFiles(_toConsumableArray(e.target.files));
  });

  /* ---------------- VideoEngine: double buffer for clips, StandIn for the rest ---------------- */
  var vids = [$('#playerA'), $('#playerB')],
    Stand = window.StandIn;
  var act = vids[0],
    curNode = null,
    nodeDone = false,
    switching = false,
    heldPlaying = false;
  var idleVid = function idleVid() {
    return act === vids[0] ? vids[1] : vids[0];
  };
  var isStand = function isStand(v) {
    return v === Stand;
  };
  function prime(v, nodeId) {
    var n = NODE[nodeId],
      url = srcMap[n.clip];
    if (!url) return false;
    if (v.dataset.src !== url) {
      v.src = url;
      v.dataset.src = url;
      v.load();
    }
    v.dataset.node = nodeId;
    var seek = function seek() {
      try {
        if (Math.abs(v.currentTime - n.start) > .05) v.currentTime = n.start;
      } catch (e) {}
    };
    if (v.readyState >= 1) seek();else v.addEventListener('loadedmetadata', seek, {
      once: true
    });
    return true;
  }
  function whenReady(v, t) {
    var ms = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 9000;
    return new Promise(function (res) {
      var t0 = performance.now();
      (function poll() {
        if (v.readyState >= 3 && !v.seeking && Math.abs(v.currentTime - t) < .5) return res(true);
        if (performance.now() - t0 > ms) return res(v.readyState >= 2);
        setTimeout(poll, 40);
      })();
    });
  }
  var nextFrame = function nextFrame(v) {
    return new Promise(function (r) {
      return v.requestVideoFrameCallback ? v.requestVideoFrameCallback(function () {
        return r();
      }) : setTimeout(r, 60);
    });
  };
  function reachable(id) {
    var n = NODE[id];
    return !!n && (!n.hidden || _S.unlocked.includes(id));
  }
  // the clip pauses while a sheet covers it and plays on when the last one closes
  function holdClip() {
    if (curNode && !act.paused) {
      heldPlaying = true;
      act.pause();
    }
  }
  function releaseClip() {
    if (heldPlaying && !blocking() && curNode && !nodeDone && !gamePaused) {
      heldPlaying = false;
      AudioFocus.ensure();
      act.play().catch(function () {});
    }
  }
  function goNode(_x2) {
    return _goNode.apply(this, arguments);
  }
  function _goNode() {
    _goNode = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(id) {
      var autoplay,
        n,
        nv,
        _args3 = arguments,
        _t2;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.p = _context3.n) {
          case 0:
            autoplay = _args3.length > 1 && _args3[1] !== undefined ? _args3[1] : true;
            if (!(!reachable(id) || switching)) {
              _context3.n = 1;
              break;
            }
            return _context3.a(2);
          case 1:
            switching = true;
            show('choice', false);
            closeInspect(false);
            heldPlaying = false;
            n = NODE[id];
            if (!srcMap[n.clip]) {
              _context3.n = 3;
              break;
            }
            nv = idleVid();
            prime(nv, id);
            _context3.n = 2;
            return whenReady(nv, n.start);
          case 2:
            _context3.n = 4;
            break;
          case 3:
            nv = Stand;
            if (act === Stand) Stand.pause();
            Stand.load(n.clip, n.start);
          case 4:
            AudioFocus.ensure();
            if (!(autoplay && !gamePaused)) {
              _context3.n = 9;
              break;
            }
            _context3.p = 5;
            _context3.n = 6;
            return nv.play();
          case 6:
            _context3.n = 8;
            break;
          case 7:
            _context3.p = 7;
            _t2 = _context3.v;
            toast('Press play to start');
          case 8:
            if (isStand(nv)) {
              _context3.n = 9;
              break;
            }
            _context3.n = 9;
            return nextFrame(nv);
          case 9:
            if (nv !== act) {
              nv.classList.add('on');
              act.classList.remove('on');
              act.pause();
            } else nv.classList.add('on');
            Stand.visible = isStand(nv);
            act = nv;
            curNode = id;
            nodeDone = false;
            _S.node = id;
            Store.save();
            switching = false;
            missed.clear();
            buildHints();
            renderAll();
            clerk(G.nodes[id] || '');
            setTimeout(preloadNext, 1200);
          case 10:
            return _context3.a(2);
        }
      }, _callee3, null, [[5, 7]]);
    }));
    return _goNode.apply(this, arguments);
  }
  function preloadNext() {
    if (!curNode) return;
    var nx = NODE[curNode].next.find(function (id) {
      return reachable(id) && srcMap[NODE[id].clip];
    });
    if (nx && !isStand(act)) prime(idleVid(), nx);else if (nx && isStand(act)) prime(vids[0], nx);
  }
  function completeNode() {
    if (nodeDone) return;
    nodeDone = true;
    act.pause();
    if (!_S.done.includes(curNode)) {
      _S.done.push(curNode);
      Store.save();
    }
    fire('nodeComplete', curNode);
    renderChoice();
    show('choice', true);
  }
  function renderChoice() {
    if (!curNode) return;
    var opts = NODE[curNode].next.filter(reachable);
    var _iterator7 = _createForOfIteratorHelper(D.nodes),
      _step7;
    try {
      for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
        var n = _step7.value;
        if (n.hidden && reachable(n.id) && !opts.includes(n.id) && n.id !== curNode) opts.unshift(n.id);
      }
    } catch (err) {
      _iterator7.e(err);
    } finally {
      _iterator7.f();
    }
    $('#cTitle').textContent = NODE[curNode].title;
    $('#cOpts').innerHTML = opts.map(function (id) {
      return "<button data-go=\"".concat(id, "\" class=\"").concat(NODE[id].hidden ? 'new' : '', "\"><span>").concat(esc(NODE[id].room)).concat(NODE[id].hidden ? ' · hidden clip' : '', "</span><b>").concat(esc(NODE[id].title), "</b></button>");
    }).join('') + "<button data-go=\"".concat(curNode, "\"><span>Again</span><b>Replay this clip</b></button>");
  }
  $('#cOpts').addEventListener('click', function (e) {
    var b = e.target.closest('[data-go]');
    if (!b) return;
    var id = b.dataset.go;
    if (id === curNode) {
      seekTo(NODE[id].start);
      nodeDone = false;
      show('choice', false);
      AudioFocus.ensure();
      act.play().catch(function () {});
    } else goNode(id);
  });
  function seekTo(t) {
    var n = NODE[curNode];
    if (!n) return;
    act.currentTime = clamp(t, n.start, n.end - .05);
    missed.clear();
    if (nodeDone && t < n.end - .3) {
      nodeDone = false;
      show('choice', false);
    }
  }
  function togglePlay() {
    var v = act;
    if (!curNode || nodeDone || gamePaused) return;
    AudioFocus.ensure();
    UX.haptic('tap');
    v.paused ? v.play().catch(function () {}) : v.pause();
  }

  /* ---------------- AudioFocus: (clips | StandIn synth) -> Biquad -> Analyser -> master (mute) ---------------- */
  var AudioFocus = {
    ac: null,
    filter: null,
    makeup: null,
    an: null,
    out: null,
    buf: null,
    fbuf: null,
    mode: 'off',
    freq: 1000,
    sv: 500,
    hold: 0,
    step: 0,
    ensure: function ensure() {
      if (this.ac) {
        if (this.ac.state === 'suspended' && !gamePaused) this.ac.resume();
        return;
      }
      try {
        var ac = this.ac = new (window.AudioContext || window.webkitAudioContext)();
        this.filter = ac.createBiquadFilter();
        this.makeup = ac.createGain();
        this.an = ac.createAnalyser();
        this.out = ac.createGain();
        this.an.fftSize = 2048;
        this.an.smoothingTimeConstant = .75;
        this.buf = new Uint8Array(this.an.frequencyBinCount);
        this.fbuf = new Float32Array(this.an.fftSize);
        for (var _i2 = 0, _vids = vids; _i2 < _vids.length; _i2++) {
          var v = _vids[_i2];
          try {
            ac.createMediaElementSource(v).connect(this.filter);
          } catch (e) {}
        }
        Stand.connect(ac, this.filter);
        // the analyser sits before the master: with the sound off the spectrum still shows what plays, so every sound clue stays solvable
        this.filter.connect(this.makeup);
        this.makeup.connect(this.an);
        this.an.connect(this.out);
        this.out.connect(ac.destination);
        this.out.gain.value = UX.sound() ? 1 : 0;
        Harmony.init(ac, this.out);
        this.apply();
        if (ac.state === 'suspended') ac.resume();
      } catch (e) {
        this.ac = null;
      }
    },
    mute: function mute(m) {
      if (this.out) this.out.gain.setTargetAtTime(m ? 0 : 1, this.ac.currentTime, .03);
    },
    apply: function apply() {
      if (!this.filter) return;
      var t = this.ac.currentTime,
        f = this.filter;
      if (this.mode === 'off') {
        f.type = 'lowpass';
        f.frequency.setTargetAtTime(20000, t, .02);
        f.Q.value = .0001;
        this.makeup.gain.setTargetAtTime(1, t, .05);
      } else {
        f.type = this.mode;
        f.frequency.setTargetAtTime(this.freq, t, .02);
        f.Q.value = this.mode === 'bandpass' ? 2.5 : .9;
        this.makeup.gain.setTargetAtTime(this.mode === 'bandpass' ? 3 : this.mode === 'highpass' ? 1.4 : 1.3, t, .05);
      }
    },
    level: function level() {
      if (!this.an) return 0;
      this.an.getFloatTimeDomainData(this.fbuf);
      var s = 0;
      var _iterator8 = _createForOfIteratorHelper(this.fbuf),
        _step8;
      try {
        for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
          var x = _step8.value;
          s += x * x;
        }
      } catch (err) {
        _iterator8.e(err);
      } finally {
        _iterator8.f();
      }
      return Math.sqrt(s / this.fbuf.length);
    },
    peak: function peak() {
      if (!this.an) return 0;
      this.an.getByteFrequencyData(this.buf);
      var m = 0,
        k = 0;
      for (var i = 2; i < this.buf.length; i++) if (this.buf[i] > m) {
        m = this.buf[i];
        k = i;
      }
      return k * this.ac.sampleRate / this.an.fftSize;
    }
  };
  var sl2f = function sl2f(v) {
      return 40 * Math.pow(8000 / 40, v / 1000);
    },
    f2sl = function f2sl(f) {
      return 1000 * Math.log(f / 40) / Math.log(8000 / 40);
    };
  function showFreq() {
    var n = noteOf(AudioFocus.freq);
    $('#freqV').textContent = AudioFocus.mode === 'off' ? 'filter off' : "".concat(AudioFocus.freq, " Hz \xB7 ").concat(n.name);
    $('#spec').setAttribute('aria-valuenow', AudioFocus.freq);
    $('#spec').setAttribute('aria-valuetext', "".concat(AudioFocus.freq, " hertz, ").concat(AudioFocus.mode === 'off' ? 'filter off' : AudioFocus.mode));
  }
  function setMode(m) {
    AudioFocus.ensure();
    AudioFocus.mode = m;
    var _iterator9 = _createForOfIteratorHelper($$('.modes button')),
      _step9;
    try {
      for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
        var x = _step9.value;
        var on = x.dataset.m === m;
        x.classList.toggle('on', on);
        x.setAttribute('aria-pressed', on);
      }
    } catch (err) {
      _iterator9.e(err);
    } finally {
      _iterator9.f();
    }
    AudioFocus.apply();
    showFreq();
  }
  function setSlider(v) {
    AudioFocus.sv = clamp(Math.round(v), 0, 1000);
    AudioFocus.freq = Math.round(sl2f(AudioFocus.sv));
    showFreq();
    AudioFocus.apply();
  }
  $('.modes').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    setMode(b.dataset.m);
    UX.haptic('tap');
  });
  setSlider(500);

  /* the spectrum is the tuner: drag on it (or arrow keys) to move the filter; a drag with the filter off picks Band */
  (function () {
    var cv = $('#spec');
    var down = false;
    var at = function at(e) {
      var r = cv.getBoundingClientRect();
      setSlider(clamp((e.clientX - r.left) / r.width, 0, 1) * 1000);
    };
    cv.addEventListener('pointerdown', function (e) {
      down = true;
      try {
        cv.setPointerCapture(e.pointerId);
      } catch (er) {}
      if (AudioFocus.mode === 'off') setMode('bandpass');
      at(e);
      e.preventDefault();
    });
    cv.addEventListener('pointermove', function (e) {
      if (down) at(e);
    });
    var up = function up() {
      down = false;
    };
    cv.addEventListener('pointerup', up);
    cv.addEventListener('pointercancel', up);
    cv.addEventListener('keydown', function (e) {
      var step = e.shiftKey ? 50 : 12;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        e.preventDefault();
        e.stopPropagation();
        if (AudioFocus.mode === 'off') setMode('bandpass');
        setSlider(AudioFocus.sv - step);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        e.preventDefault();
        e.stopPropagation();
        if (AudioFocus.mode === 'off') setMode('bandpass');
        setSlider(AudioFocus.sv + step);
      } else if (e.key === 'Home') {
        e.preventDefault();
        setSlider(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        setSlider(1000);
      }
    });
  })();
  var liveAudio = null;
  function sizeCanvas(cv) {
    var r = cv.getBoundingClientRect(),
      dpr = Math.min(2, devicePixelRatio || 1),
      w = Math.max(1, Math.round(r.width * dpr)),
      h = Math.max(1, Math.round(r.height * dpr));
    if (cv.width !== w || cv.height !== h) {
      cv.width = w;
      cv.height = h;
    }
    var g = cv.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    return {
      g: g,
      W: r.width,
      H: r.height
    };
  }
  function drawSpectrum(cv, withFilter) {
    var _sizeCanvas = sizeCanvas(cv),
      g = _sizeCanvas.g,
      W = _sizeCanvas.W,
      H = _sizeCanvas.H;
    if (W < 2) return;
    g.clearRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,255,255,.07)';
    g.font = '500 12px "IBM Plex Mono",monospace';
    g.textBaseline = 'top';
    for (var _i3 = 0, _arr2 = [[100, '100 Hz'], [1000, '1 kHz']]; _i3 < _arr2.length; _i3++) {
      var _arr2$_i = _slicedToArray(_arr2[_i3], 2),
        f = _arr2$_i[0],
        s = _arr2$_i[1];
      var x = f2sl(f) / 1000 * W;
      g.fillRect(x, 0, 1, H);
    }
    g.fillStyle = 'rgba(255,255,255,.34)';
    if (H > 80) {
      g.fillText('100 Hz', f2sl(100) / 1000 * W + 5, 6);
      g.fillText('1 kHz', f2sl(1000) / 1000 * W + 5, 6);
    }
    if (withFilter && _S.mode === 'guided' && liveAudio) {
      var _f = liveAudio.filter.freq,
        x0 = f2sl(_f / Math.SQRT2) / 1000 * W,
        x1 = f2sl(_f * Math.SQRT2) / 1000 * W,
        pulse = reduced() ? .5 : .5 + .5 * Math.sin(performance.now() / 260);
      g.fillStyle = "rgba(255,211,107,".concat(.1 + .1 * pulse, ")");
      g.fillRect(x0, 0, x1 - x0, H);
      g.strokeStyle = 'rgba(255,211,107,.8)';
      g.setLineDash([4, 4]);
      g.strokeRect(x0 + .5, .5, x1 - x0 - 1, H - 1);
      g.setLineDash([]);
      g.fillStyle = COL.gold;
      g.fillText(liveAudio.filter.type.replace('pass', ''), clamp(x0 + 4, 4, W - 50), H > 80 ? 24 : 5);
    }
    if (AudioFocus.an) {
      AudioFocus.an.getByteFrequencyData(AudioFocus.buf);
      var sr = AudioFocus.ac.sampleRate,
        n = AudioFocus.buf.length,
        bars = clamp(Math.round(W / 4), 40, 96),
        base = H - 6;
      for (var i = 0; i < bars; i++) {
        var f0 = sl2f(i / bars * 1000),
          f1 = sl2f((i + 1) / bars * 1000);
        var k0 = Math.max(1, Math.floor(f0 / (sr / 2) * n)),
          k1 = Math.max(k0 + 1, Math.ceil(f1 / (sr / 2) * n));
        var m = 0;
        for (var k = k0; k < k1 && k < n; k++) m = Math.max(m, AudioFocus.buf[k]);
        var h = m / 255 * (base - 8),
          _x3 = i / bars * W;
        g.fillStyle = "rgba(0,229,255,".concat(.3 + .7 * m / 255, ")");
        g.fillRect(_x3 + .5, base - h, W / bars - 1, h);
      }
    }
    if (withFilter && AudioFocus.mode !== 'off') {
      var _x4 = f2sl(AudioFocus.freq) / 1000 * W;
      g.fillStyle = 'rgba(255,42,149,.16)';
      if (AudioFocus.mode === 'lowpass') g.fillRect(0, 0, _x4, H);else if (AudioFocus.mode === 'highpass') g.fillRect(_x4, 0, W - _x4, H);else g.fillRect(_x4 - W * .06, 0, W * .12, H);
      g.fillStyle = COL.pink;
      g.fillRect(_x4 - 1, 0, 2, H);
      g.beginPath();
      g.moveTo(_x4 - 6, 0);
      g.lineTo(_x4 + 6, 0);
      g.lineTo(_x4, 8);
      g.fill();
    }
  }

  /* ---------------- Hotspots: visual clues + freeze-frame inspection ---------------- */
  var tNow = function tNow() {
    return act.currentTime || 0;
  };
  var inWin = function inWin(c, t) {
    var grace = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
    return t >= c.window[0] - grace && t <= c.window[1] + grace;
  };
  var nodeClues = function nodeClues(id) {
    return D.clues.filter(function (c) {
      return c.node === id;
    });
  };
  function frameXY(e) {
    var r = $('#hot').getBoundingClientRect();
    return {
      x: clamp((e.clientX - r.left) / r.width, 0, 1),
      y: clamp((e.clientY - r.top) / r.height, 0, 1),
      r: r
    };
  }
  function buildHints() {
    $('#hot').querySelectorAll('.hs').forEach(function (h) {
      return h.remove();
    });
    if (!curNode) return;
    var _iterator0 = _createForOfIteratorHelper(nodeClues(curNode)),
      _step0;
    try {
      for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
        var c = _step0.value;
        if (c.modality === 'visual') {
          var d = document.createElement('div');
          d.className = 'hs';
          d.dataset.c = c.id;
          Object.assign(d.style, {
            left: c.hotspot.x * 100 + '%',
            top: c.hotspot.y * 100 + '%',
            width: c.hotspot.w * 100 + '%',
            height: c.hotspot.h * 100 + '%'
          });
          $('#hot').append(d);
        }
      }
    } catch (err) {
      _iterator0.e(err);
    } finally {
      _iterator0.f();
    }
  }
  $('#hot').addEventListener('click', function (e) {
    if (!curNode || gamePaused) return;
    var p = frameXY(e),
      t = tNow();
    if (isOpen('debug')) {
      debugClick(p, t);
      return;
    }
    var rp = $('#ripple');
    rp.style.left = p.x * 100 + '%';
    rp.style.top = p.y * 100 + '%';
    rp.classList.remove('go');
    void rp.offsetWidth;
    rp.classList.add('go');
    AudioFocus.ensure();
    var hit = nodeClues(curNode).find(function (c) {
      return c.modality === 'visual' && inWin(c, t, .4) && p.x >= c.hotspot.x - .03 && p.x <= c.hotspot.x + c.hotspot.w + .03 && p.y >= c.hotspot.y - .02 && p.y <= c.hotspot.y + c.hotspot.h + .02;
    });
    if (!hit) {
      var live = nodeClues(curNode).some(function (c) {
        return c.modality === 'visual' && inWin(c, t) && !_S.clues.includes(c.id);
      });
      toast(night() ? 'Nothing there.' : live ? 'Look closer. Something here matters.' : 'Nothing to see here right now.');
      return;
    }
    if (_S.clues.includes(hit.id)) {
      toast('Already in your clues: ' + hit.title);
      return;
    }
    FX.burst(e.clientX, e.clientY, 26, [COL.pink, COL.ink]);
    UX.haptic('hit');
    openInspect(hit);
  });
  function openInspect(c) {
    var v = act;
    holdClip();
    v.pause();
    var cv = $('#zoomC'),
      g = cv.getContext('2d'),
      src = v.el || v,
      vw = v.videoWidth || 720,
      vh = v.videoHeight || 1280;
    var cxn = c.hotspot.x + c.hotspot.w / 2,
      cyn = c.hotspot.y + c.hotspot.h / 2,
      side = Math.min(vw, vh) / c.zoom;
    var sx = clamp(cxn * vw - side / 2, 0, vw - side),
      sy = clamp(cyn * vh - side / 2, 0, vh - side);
    g.fillStyle = '#000';
    g.fillRect(0, 0, cv.width, cv.height);
    try {
      g.drawImage(src, sx, sy, side, side, 0, 0, cv.width, cv.height);
    } catch (e) {
      g.fillStyle = '#111';
      g.fillRect(0, 0, cv.width, cv.height);
    }
    g.strokeStyle = COL.violet;
    g.lineWidth = 3;
    g.strokeRect((c.hotspot.x * vw - sx) / side * cv.width, (c.hotspot.y * vh - sy) / side * cv.height, c.hotspot.w * vw / side * cv.width, c.hotspot.h * vh / side * cv.height);
    $('#iTag').className = 'tag';
    $('#iTag').textContent = 'Seen';
    $('#iTitle').textContent = c.title;
    $('#iText').textContent = c.text;
    $('#zoomC').hidden = false;
    show('inspect', true);
    collect(c.id, true);
    $('#bCont').focus({
      preventScroll: true
    });
  }
  function closeInspect() {
    var resume = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : true;
    if ($('#inspect').hidden) return;
    show('inspect', false);
    if (resume) releaseClip();else heldPlaying = false;
  }
  $('#bCont').addEventListener('click', function () {
    return closeInspect(true);
  });
  function audioCaught(c) {
    var n = noteOf(c.filter.freq);
    $('#iTag').className = 'tag audio';
    $('#iTag').textContent = 'Heard';
    $('#iTitle').textContent = c.title;
    $('#iText').textContent = c.text + " Filter: ".concat(c.filter.type, ", about ").concat(c.filter.freq, " Hz (near ").concat(n.name, ").");
    $('#zoomC').hidden = true;
    holdClip();
    act.pause();
    show('inspect', true);
    collect(c.id, true);
    $('#bCont').focus({
      preventScroll: true
    });
    // the lock resolves on a major triad built on the note the filter was tuned to
    var r = clamp(n.m, 40, 64);
    Harmony.chord([r, r + 4, r + 7, r + 12], .09, 2.2, .09);
    FX.at($('#frame'), 50, [COL.cyan, COL.ink, COL.gold]);
    UX.haptic('perfect');
  }

  /* ---------------- Bearings: which picked clues agree (signature) ----------------
     Two clues share a bearing when one synthesis not yet found holds both. The line between them turns gold.
     Guided also marks the cards that share a bearing with a single pick. Night shows no bearings. */
  var openRules = function openRules() {
    return D.rules.filter(function (r) {
      return !_S.rules.includes(r.id);
    });
  };
  var bearing = function bearing(a, b) {
    return openRules().some(function (r) {
      return r.clues.includes(a) && r.clues.includes(b);
    });
  };
  var readyRule = function readyRule() {
    return openRules().find(function (r) {
      return r.clues.every(function (c) {
        return _S.clues.includes(c);
      });
    });
  };
  var kinOf = function kinOf(id) {
    return new Set(openRules().filter(function (r) {
      return r.clues.includes(id);
    }).flatMap(function (r) {
      return r.clues;
    }).filter(function (c) {
      return c !== id && _S.clues.includes(c);
    }));
  };

  /* ---------------- CaseMap: the circle of fifths; every synthesis draws its major triad as a triangle ----------------
     Keys clockwise from C at the top: C G D A E B F♯ D♭ A♭ E♭ B♭ F. A major triad sits on positions k (root), k+1 (fifth)
     and k+4 (third), so twelve syntheses draw twelve rotated triangles and the thirteenth comes home to C. */
  function mapPts(cx, cy, R) {
    return D.harmony.keys.map(function (k, i) {
      var a = -Math.PI / 2 + i * Math.PI / 6;
      return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
    });
  }
  function drawMap(g, cx, cy, R, n) {
    var o = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : {};
    var P = mapPts(cx, cy, R),
      T = performance.now() / 1000,
      fade = o.alpha == null ? 1 : o.alpha;
    g.save();
    g.globalAlpha = fade;
    g.strokeStyle = n >= D.rules.length ? COL.gold : 'rgba(255,255,255,.16)';
    g.lineWidth = n >= D.rules.length ? 2 : 1;
    if (n >= D.rules.length && !reduced()) {
      g.shadowColor = COL.gold;
      g.shadowBlur = 14;
    }
    g.beginPath();
    g.arc(cx, cy, R, 0, Math.PI * 2);
    g.stroke();
    g.shadowBlur = 0;
    var drawn = Math.min(n, 12);
    for (var j = 0; j < drawn; j++) {
      var k = j % 12,
        a = P[k],
        b = P[(k + 1) % 12],
        c = P[(k + 4) % 12],
        isNew = o.newest && j === n - 1;
      var p = isNew ? clamp(o.k == null ? 1 : o.k, 0, 1) : 1;
      g.globalAlpha = fade * (isNew ? .18 + .12 * p : .1);
      g.fillStyle = COL.gold;
      g.beginPath();
      g.moveTo.apply(g, _toConsumableArray(a));
      g.lineTo.apply(g, _toConsumableArray(b));
      g.lineTo.apply(g, _toConsumableArray(c));
      g.closePath();
      if (p >= 1 || !isNew) g.fill();
      g.globalAlpha = fade * (isNew ? 1 : .55);
      g.strokeStyle = isNew ? COL.gold : 'rgba(255,211,107,.75)';
      g.lineWidth = isNew ? 2.4 : 1.2;
      if (isNew && !reduced()) {
        g.shadowColor = COL.gold;
        g.shadowBlur = 12;
      }
      // a stroked path that grows: root -> fifth -> third -> root
      var pts = [a, b, c, a],
        seg = p * 3;
      g.beginPath();
      g.moveTo.apply(g, _toConsumableArray(a));
      for (var s = 0; s < 3; s++) {
        var f = clamp(seg - s, 0, 1);
        if (f <= 0) break;
        var q = pts[s],
          r2 = pts[s + 1];
        g.lineTo(q[0] + (r2[0] - q[0]) * f, q[1] + (r2[1] - q[1]) * f);
      }
      g.stroke();
      g.shadowBlur = 0;
    }
    g.globalAlpha = fade;
    var nextK = n < D.rules.length ? n % 12 : -1,
      small = R < 60;
    for (var i = 0; i < 12; i++) {
      var _P$i = _slicedToArray(P[i], 2),
        x = _P$i[0],
        y = _P$i[1],
        lit = i < Math.min(n, 12) || n >= D.rules.length,
        nx = i === nextK;
      var pr = nx && !reduced() ? 1 + .35 * Math.sin(T * 4) : 1;
      g.fillStyle = nx ? COL.ink : lit ? COL.gold : 'rgba(255,255,255,.28)';
      g.beginPath();
      g.arc(x, y, (small ? 2.2 : 3.2) * pr * (nx ? 1.3 : 1), 0, Math.PI * 2);
      g.fill();
      if (!small && o.labels !== false) {
        var _a = -Math.PI / 2 + i * Math.PI / 6,
          lx = cx + (R + 13) * Math.cos(_a),
          ly = cy + (R + 13) * Math.sin(_a);
        g.font = '500 12px "IBM Plex Mono",monospace';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillStyle = nx ? COL.ink : lit ? COL.gold : 'rgba(255,255,255,.4)';
        g.fillText(D.harmony.keys[i].name, lx, ly);
      }
    }
    g.restore();
  }
  var mapAnim = null; // { cv, t0, n }
  function paintMap(cv, n, newest, k) {
    var _sizeCanvas2 = sizeCanvas(cv),
      g = _sizeCanvas2.g,
      W = _sizeCanvas2.W,
      H = _sizeCanvas2.H;
    g.clearRect(0, 0, W, H);
    var R = Math.min(W, H) / 2 - (Math.min(W, H) > 140 ? 22 : 6);
    drawMap(g, W / 2, H / 2, R, n, {
      newest: newest,
      k: k
    });
  }

  /* ---------------- Bank + Triangulation board ---------------- */
  var sel = [],
    triFlash = 0,
    triFail = 0,
    fileArm = false,
    lastBear = '';
  function renderBank() {
    var groups = ['visual', 'audio', 'context'];
    var used = new Set(_S.rules.flatMap(function (id) {
      return RULE[id].clues;
    }));
    // fresh clues first (not yet in a synthesis), then by sense
    var list = _S.clues.map(function (id) {
      return CLUE[id];
    }).sort(function (a, b) {
      return used.has(a.id) - used.has(b.id) || groups.indexOf(a.modality) - groups.indexOf(b.modality);
    });
    var kin = _S.mode === 'guided' && sel.length === 1 ? kinOf(sel[0]) : new Set();
    $('#cards').innerHTML = list.length ? list.map(function (c) {
      return "<button class=\"card ".concat(c.modality, " ").concat(sel.includes(c.id) ? 'sel' : '', " ").concat(used.has(c.id) ? 'used' : '', " ").concat(kin.has(c.id) ? 'kin' : '', "\" data-c=\"").concat(c.id, "\" aria-pressed=\"").concat(sel.includes(c.id), "\"><span class=\"tag ").concat(c.modality, "\">").concat({
        visual: 'Seen',
        audio: 'Heard',
        context: 'Known'
      }[c.modality], "</span><b>").concat(esc(c.title), "</b><p>").concat(esc(c.text), "</p></button>");
    }).join('') : '<p class="note">No clues yet. Tap things in the clip, drag on the spectrum to catch what you hear.</p>';
    document.querySelectorAll('.slot').forEach(function (s, i) {
      var c = CLUE[sel[i]];
      s.className = 'slot' + (c ? ' full ' + c.modality : '');
      s.setAttribute('aria-label', c ? "Remove ".concat(c.title) : "Empty slot ".concat(i + 1));
      s.innerHTML = c ? "<small>".concat(['root', 'third', 'fifth'][i], "</small>").concat(esc(c.title)) : "<small>".concat(['root', 'third', 'fifth'][i], "</small>").concat(i + 1);
    });
    $('#synN').textContent = "".concat(_S.rules.length, " of ").concat(D.rules.length);
    var k = Harmony.keyFor(_S.rules.length);
    $('#nextKey').textContent = _S.rules.length < D.rules.length ? "Next chord: ".concat(k.name, " major (").concat(k.triad, ")") : 'The circle is home.';
    $('#synList').innerHTML = D.cases.map(function (cs) {
      return "<li class=\"case\"><b>".concat(esc(cs.title), "</b> <em>").concat(cs.rules.filter(function (r) {
        return _S.rules.includes(r);
      }).length, "/").concat(cs.rules.length, "</em><ul>").concat(cs.rules.filter(function (r) {
        return _S.rules.includes(r);
      }).map(function (id) {
        return "<li><b>".concat(esc(RULE[id].title), "</b>. ").concat(esc(RULE[id].insight), "</li>");
      }).join(''), "</ul></li>");
    }).join('');
    $('#bTri').disabled = sel.length < 2;
    // the bearing line under the board
    var bl = '';
    if (sel.length >= 2) {
      if (night()) bl = 'Night: no bearings. Trust your ear.';else {
        var pairs = [];
        for (var i = 0; i < sel.length; i++) for (var j = i + 1; j < sel.length; j++) pairs.push(bearing(sel[i], sel[j]));
        var w = pairs.filter(Boolean).length;
        bl = w === pairs.length ? '<span class="w">Every bearing agrees.</span> Triangulate.' : w ? "<span class=\"w\">".concat(w, " of ").concat(pairs.length, " bearings agree.</span> One pick is off.") : '<span class="k">No bearing between these.</span> Try another clue.';
      }
    } else bl = sel.length === 1 ? night() ? 'Pick a second clue.' : _S.mode === 'guided' ? 'Gold dots: clues that share a bearing with it.' : 'Pick a second clue: gold means they agree.' : 'Pick a clue to start.';
    $('#bearLine').innerHTML = bl;
  }
  function selectClue(id) {
    var before = sel.length;
    sel = sel.includes(id) ? sel.filter(function (x) {
      return x !== id;
    }) : sel.length < 3 ? [].concat(_toConsumableArray(sel), [id]) : sel;
    if (sel.length > before) {
      var tri = Harmony.triad(_S.rules.length);
      Harmony.note(tri[sel.length - 1] + 12, 0, 1.1, .09);
      if (!night() && sel.length >= 2 && sel.slice(0, -1).some(function (a) {
        return bearing(a, id);
      })) {
        Harmony.bearing(_S.rules.length);
        UX.haptic('tap');
      }
    }
    $('#triMsg').textContent = '';
    fileArm = false;
    renderBank();
  }
  $('#cards').addEventListener('click', function (e) {
    var b = e.target.closest('[data-c]');
    if (!b) return;
    var id = b.dataset.c,
      kb = document.activeElement === b;
    selectClue(id);
    if (kb) {
      var n = $("#cards [data-c=\"".concat(id, "\"]"));
      n && n.focus();
    }
  });
  document.querySelector('.board').addEventListener('click', function (e) {
    var s = e.target.closest('.slot');
    if (!s || !sel[+s.dataset.i]) return;
    sel.splice(+s.dataset.i, 1);
    renderBank();
  });
  $('#bTri').addEventListener('click', function () {
    var key = _toConsumableArray(sel).sort().join('|');
    var r = D.rules.find(function (r) {
      return _toConsumableArray(r.clues).sort().join('|') === key;
    });
    if (r && _S.rules.includes(r.id)) {
      $('#triMsg').textContent = 'You already found this one.';
      return;
    }
    if (r) {
      triFlash = 1;
      FX.at($('.board'), 90);
      synthesize(r);
      return;
    }
    var near = D.rules.some(function (r) {
      return !_S.rules.includes(r.id) && sel.every(function (id) {
        return r.clues.includes(id);
      }) && r.clues.length > sel.length;
    });
    addScore(D.scoring.wrongCombo);
    Harmony.sour();
    triFail = 1;
    _S.wrong = (_S.wrong || 0) + 1;
    Store.save();
    UX.haptic('miss');
    $('#triMsg').textContent = near ? G.near : pick(G.wrong);
    var b = document.querySelector('.board');
    b.classList.remove('shake');
    void b.offsetWidth;
    if (!reduced()) b.classList.add('shake');
  });
  function synthesize(r) {
    var n = _S.rules.length,
      key = Harmony.keyFor(n),
      prev = n ? Harmony.keyFor(n - 1) : null;
    _S.rules.push(r.id);
    addScore(D.scoring.synthesis);
    sel = [];
    offerGame = null;
    var log = [];
    applyEffects(r.effects, log);
    var tri = Harmony.triad(n);
    Harmony.chord([tri[0] - 12].concat(_toConsumableArray(tri), [tri[0] + 12]), .07, 3, .09);
    $('#synTitle').textContent = r.title;
    $('#synText').textContent = r.insight;
    $('#synChord').innerHTML = "<b>Chord ".concat(_S.rules.length, " of ").concat(D.rules.length, ": ").concat(esc(key.name), " major</b> (").concat(esc(key.triad), ")").concat(prev ? ", a fifth above ".concat(esc(prev.name)) : ', home key', ". ").concat(n === 12 ? 'Twelve fifths later, back on C: equal temperament narrows each fifth by about 2 cents (700 instead of 701.96) so the circle closes exactly.' : esc(D.harmony.note));
    $('#synEff').innerHTML = log.map(function (l) {
      return "<li>".concat(esc(l), "</li>");
    }).join('');
    var gb = $('#synGame');
    gb.hidden = !offerGame;
    if (offerGame) gb.textContent = offerGame.label;
    show('bank', false);
    show('synth', true);
    $('#synOk').focus({
      preventScroll: true
    });
    mapAnim = {
      cv: $('#synMap'),
      t0: performance.now(),
      n: _S.rules.length
    };
    UX.haptic('perfect');
    setTimeout(function () {
      return FX.at($('#synMap'), 70, [COL.gold, COL.dgold, COL.ink]);
    }, 650);
    var cs = D.cases.find(function (c) {
      return c.rules.includes(r.id);
    });
    if (cs && cs.rules.every(function (x) {
      return _S.rules.includes(x);
    })) {
      clerk(G.caseDone.replace('{c}', cs.title));
      $('#synEff').innerHTML += "<li>case closed: ".concat(esc(cs.title), "</li>");
    } else clerk(pick(G.synth));
    if (_S.rules.length === D.rules.length) {
      endPending = true;
      clerk(G.allDone);
    }
  }
  function closeSynth() {
    show('synth', false);
    mapAnim = null;
    if (endPending) {
      endPending = false;
      openEnd(true);
      return;
    }
    releaseClip();
  }
  $('#synOk').addEventListener('click', closeSynth);
  $('#synGame').addEventListener('click', function () {
    show('synth', false);
    mapAnim = null;
    if (offerGame) Bridge.launch(offerGame.game);
  });
  function openBank() {
    if (!curNode || gamePaused) return;
    holdClip();
    renderBank();
    show('bank', true);
    setTimeout(function () {
      var c = $('#cards .card');
      (c || $('#bank [data-close]')).focus({
        preventScroll: true
      });
    }, 0);
  }
  function closeBank() {
    show('bank', false);
    fileArm = false;
    releaseClip();
  }

  // hint: costs points, names one thing to do next
  $('#bHint').addEventListener('click', function () {
    var open = openRules();
    if (!open.length) {
      $('#triMsg').textContent = 'Nothing left to find.';
      return;
    }
    addScore(-50);
    _S.hints++;
    Store.save();
    var ready = readyRule();
    if (ready) {
      $('#triMsg').textContent = "You hold all ".concat(ready.clues.length, " clues for one synthesis. One of them: \u201C").concat(CLUE[ready.clues[0]].title, "\u201D.");
      return;
    }
    var one = open.map(function (r) {
      return {
        r: r,
        miss: r.clues.filter(function (c) {
          return !_S.clues.includes(c);
        })
      };
    }).sort(function (a, b) {
      return a.miss.length - b.miss.length;
    })[0];
    var c = CLUE[one.miss[0]];
    if (c.modality !== 'context') {
      var nd = NODE[c.node];
      $('#triMsg').textContent = "Missing: something to ".concat(c.modality === 'visual' ? 'see' : 'hear', " in \u201C").concat(nd.title, "\u201D, around ").concat(fmt(c.window[0] - nd.start)).concat(nd.hidden && !_S.unlocked.includes(nd.id) ? ' (a hidden clip: unlock it first)' : '', ".");
    } else {
      var tr = D.triggers.find(function (t) {
          return t.effects.some(function (e) {
            return e.clue === c.id;
          });
        }),
        ru = D.rules.find(function (r) {
          return r.effects.some(function (e) {
            return e.clue === c.id;
          });
        });
      $('#triMsg').textContent = tr ? tr.on === 'nodeComplete' ? "Missing context. Watch \u201C".concat(NODE[tr.node].title, "\u201D to the end.") : 'Missing context. Play the mini-game.' : ru ? "Missing context. Another synthesis grants it: try ".concat(ru.clues.map(function (x) {
        return '“' + CLUE[x].title + '”';
      }).slice(0, 1).join(''), " first.") : 'Missing context.';
    }
  });

  // the board: case map behind, bearings between the picked clues, glow on success, red flicker on failure
  function drawBoard(dt) {
    var b = $('.board'),
      cv = $('#triC');
    if (!cv) return;
    var _sizeCanvas3 = sizeCanvas(cv),
      g = _sizeCanvas3.g,
      W = _sizeCanvas3.W,
      H = _sizeCanvas3.H;
    g.clearRect(0, 0, W, H);
    var r = b.getBoundingClientRect();
    drawMap(g, W / 2, H / 2 + 4, Math.min(W, H) / 2 - 18, _S.rules.length, {
      alpha: .32,
      labels: false
    });
    var pts = $$('.slot').map(function (s) {
      var q = s.getBoundingClientRect();
      return [q.left - r.left + q.width / 2, q.top - r.top + q.height / 2];
    });
    var T = performance.now() / 1000;
    for (var i = 0; i < 3; i++) {
      var j = (i + 1) % 3,
        a = sel[i],
        c = sel[j];
      var both = a && c,
        warm = both && !night() && bearing(a, c);
      g.setLineDash(warm ? [] : [6, 8]);
      g.lineDashOffset = reduced() ? 0 : -T * 30;
      g.strokeStyle = !both ? 'rgba(255,255,255,.14)' : night() ? 'rgba(169,139,255,.7)' : warm ? COL.gold : 'rgba(163,154,160,.55)';
      g.lineWidth = warm ? 3.5 : both ? 2 : 1.5;
      if (warm && !reduced()) {
        g.shadowColor = COL.gold;
        g.shadowBlur = 10 + 6 * Math.sin(T * 5);
      }
      // a warm bearing hums: the line vibrates gently
      g.beginPath();
      _callSpread(g.moveTo, g, _toConsumableArray(pts[i]));
      if (warm && !reduced()) {
        var _pts$i = _slicedToArray(pts[i], 2),
          x1 = _pts$i[0],
          y1 = _pts$i[1],
          _pts$j = _slicedToArray(pts[j], 2),
          x2 = _pts$j[0],
          y2 = _pts$j[1],
          L = Math.hypot(x2 - x1, y2 - y1),
          nx = -(y2 - y1) / L,
          ny = (x2 - x1) / L,
          amp = 2.2 * Math.sin(T * 18);
        for (var s = 1; s <= 24; s++) {
          var f = s / 24,
            w = Math.sin(Math.PI * f) * amp;
          g.lineTo(x1 + (x2 - x1) * f + nx * w, y1 + (y2 - y1) * f + ny * w);
        }
      } else _callSpread(g.lineTo, g, _toConsumableArray(pts[j]));
      g.stroke();
      g.shadowBlur = 0;
    }
    g.setLineDash([]);
    if (triFlash > 0) {
      g.globalAlpha = triFlash * .5;
      g.fillStyle = COL.gold;
      g.beginPath();
      _callSpread(g.moveTo, g, _toConsumableArray(pts[0]));
      _callSpread(g.lineTo, g, _toConsumableArray(pts[1]));
      _callSpread(g.lineTo, g, _toConsumableArray(pts[2]));
      g.fill();
      g.globalAlpha = 1;
      triFlash = Math.max(0, triFlash - dt);
    }
    if (triFail > 0) {
      g.globalAlpha = triFail * .45;
      g.strokeStyle = COL.red;
      g.lineWidth = 4;
      g.beginPath();
      _callSpread(g.moveTo, g, _toConsumableArray(pts[0]));
      _callSpread(g.lineTo, g, _toConsumableArray(pts[1]));
      _callSpread(g.lineTo, g, _toConsumableArray(pts[2]));
      g.closePath();
      g.stroke();
      g.globalAlpha = 1;
      triFail = Math.max(0, triFail - dt * 2);
    }
  }

  /* ---------------- Bridge: base games as mini-games (iframe adapter; built in as srcdoc so nothing is fetched) ---------------- */
  var Bridge = {
    gameId: null,
    launch: function launch(id) {
      var g = GAMES[id];
      if (!g) return;
      this.gameId = id;
      holdClip();
      var f = $('#gFrame');
      f.name = 'triEmbed';
      f.onload = function () {
        try {
          var w = f.contentWindow;
          if (w && w.setMute) w.setMute(!UX.sound());
        } catch (e) {}
      };
      if (window.BLOOM_HTML && id === 'bloom') {
        f.removeAttribute('src');
        f.srcdoc = window.BLOOM_HTML;
      } else f.src = g.src;
      show('game', true);
    },
    close: function close(result) {
      show('game', false);
      var f = $('#gFrame');
      f.onload = null;
      f.removeAttribute('srcdoc');
      f.src = 'about:blank';
      if (result && typeof result.score === 'number') {
        var pts = Math.round(result.score / 100);
        addScore(pts);
        fire('gameEnd', this.gameId);
        toast("".concat(GAMES[this.gameId].title, ": +").concat(pts * mult(), " points"));
      }
      this.gameId = null;
      releaseClip();
    }
  };
  addEventListener('message', function (e) {
    var d = e.data;
    if (!d || _typeof(d) !== 'object' || !Bridge.gameId || e.source !== $('#gFrame').contentWindow) return;
    var g = GAMES[Bridge.gameId];
    if (d.type === g.endMessage) Bridge.close({
      score: +d.score || 0,
      seeds: d.seeds,
      avgAngle: d.avgAngle,
      offsetMs: d.offsetMs
    });else if (d.type === 'bloom:exit') Bridge.close(null);
  });
  $('#gClose').addEventListener('click', function () {
    return Bridge.close(null);
  });
  $('#bPlayBloom').addEventListener('click', function () {
    AudioFocus.ensure();
    Bridge.launch('bloom');
  });

  /* ---------------- Pause: one path for the HUD, keys, a hidden tab and the app ---------------- */
  var gamePaused = false,
    pauseWasPlaying = false;
  function doPause(why) {
    if (gamePaused) return;
    if (why === 'blur' && isOpen('game')) {
      UX.resume();
      return;
    } // focus moved into the mini-game, not away from the page
    gamePaused = true;
    pauseWasPlaying = !!curNode && (!act.paused || heldPlaying) && !nodeDone;
    heldPlaying = false;
    if (curNode) act.pause();
    try {
      var w = $('#gFrame').contentWindow;
      if (isOpen('game') && w && w.pause) w.pause();
    } catch (e) {}
    try {
      if (AudioFocus.ac) AudioFocus.ac.suspend();
    } catch (e) {}
    if (runOn && isOpen('intro') === false && !isOpen('end')) {
      $('#pauseWhy').textContent = why === 'hidden' ? 'Paused · you stepped away' : why === 'host' ? 'Paused by the app' : why === 'blur' ? 'Paused · window in the background' : 'Paused';
      renderAll();
      show('pause', true);
      setTimeout(function () {
        return $('#bResume').focus({
          preventScroll: true
        });
      }, 0);
    }
  }
  function resumeGame() {
    if (!gamePaused && !isOpen('pause')) return;
    gamePaused = false;
    show('pause', false);
    UX.resume();
    try {
      if (AudioFocus.ac) AudioFocus.ac.resume();
    } catch (e) {}
    if (pauseWasPlaying) {
      pauseWasPlaying = false;
      heldPlaying = true;
      releaseClip();
    }
  }
  UX.onPause(function (why) {
    return doPause(why);
  });
  UX.onResume(function (why) {
    // the app says go on: on the title or end card just wake the sound; in a case the player taps Resume (a ready eye and ear)
    if (why === 'host' && !isOpen('pause')) {
      gamePaused = false;
      try {
        if (AudioFocus.ac) AudioFocus.ac.resume();
      } catch (e) {}
    }
  });
  UX.onMute(function (m) {
    AudioFocus.mute(m);
    renderSound();
    try {
      var w = $('#gFrame').contentWindow;
      if (isOpen('game') && w && w.setMute) w.setMute(m);
    } catch (e) {}
  });
  function renderSound() {
    var on = UX.sound();
    $('#muteWave').toggleAttribute('hidden', !on);
    $('#muteX').toggleAttribute('hidden', on);
    $('#bMute').setAttribute('aria-pressed', String(!on));
    $('#bSound').textContent = on ? 'Sound: on' : 'Sound: off';
  }
  function toggleSound() {
    UX.setSound(!UX.sound());
    UX.haptic('tap');
    toast(UX.sound() ? 'Sound on' : 'Sound off · the spectrum still shows every sound');
  }
  $('#bMute').addEventListener('click', function (e) {
    toggleSound();
    e.currentTarget.blur();
  });
  $('#bSound').addEventListener('click', toggleSound);
  $('#bPause').addEventListener('click', function (e) {
    e.currentTarget.blur();
    if (isOpen('pause')) resumeGame();else if (runOn && !isOpen('intro') && !isOpen('end')) UX.pause();
  });
  $('#bResume').addEventListener('click', resumeGame);
  $('#bFileP').addEventListener('click', function () {
    var b = $('#bFileP');
    if (b.dataset.arm !== '1') {
      b.dataset.arm = '1';
      b.textContent = 'Sure? This ends the case';
      return;
    }
    b.dataset.arm = '';
    b.textContent = 'File report';
    gamePaused = false;
    show('pause', false);
    UX.resume();
    openEnd(false);
  });
  $('#bTitle').addEventListener('click', function () {
    gamePaused = false;
    show('pause', false);
    UX.resume();
    toTitle();
  });

  /* ---------------- End: rank, score, best, the case map, share ---------------- */
  function resultLine() {
    var rk = rankOf(_S.rules.length).title;
    return "Triangulation \xB7 ".concat(MODES[_S.mode].label, " \xB7 ").concat(rk, " \xB7 ").concat(_S.rules.length, "/").concat(D.rules.length, " syntheses \xB7 ").concat(_S.score.toLocaleString('en'), " pts. See, hear, deduce. ").concat(LINK);
  }
  function openEnd(won) {
    if (curNode) act.pause();
    heldPlaying = false;
    for (var _i4 = 0, _arr3 = ['bank', 'synth', 'pause']; _i4 < _arr3.length; _i4++) {
      var id = _arr3[_i4];
      show(id, false);
    }
    var rk = rankOf(_S.rules.length);
    var best = UX.end({
      score: _S.score,
      won: !!won,
      level: rk.title,
      stats: {
        syntheses: _S.rules.length,
        of: D.rules.length,
        clues: _S.clues.length,
        seconds: Math.round(_S.played),
        mode: _S.mode,
        hints: _S.hints
      }
    });
    runOn = false;
    $('#endEb').textContent = won ? 'Case closed' : 'Report filed';
    $('#endRank').textContent = rk.title;
    $('#endScore').textContent = _S.score.toLocaleString('en');
    $('#endBest').textContent = _S.score >= best && _S.score > 0 ? 'New best' : "Best ".concat(Number(best).toLocaleString('en'));
    $('#endStats').innerHTML = [['Syntheses', "".concat(_S.rules.length, "/").concat(D.rules.length)], ['Clues', "".concat(_S.clues.length, "/").concat(D.clues.length)], ['Time', fmt(_S.played)], ['Mode', MODES[_S.mode].label]].map(function (_ref) {
      var _ref2 = _slicedToArray(_ref, 2),
        a = _ref2[0],
        b = _ref2[1];
      return "<div><span>".concat(a, "</span><b>").concat(esc(b), "</b></div>");
    }).join('');
    $('#endLine').textContent = won ? G.allDone : 'Filed early. The clips keep. So does the save.';
    $('#bKeep').hidden = !!won;
    show('end', true);
    paintMap($('#endMap'), _S.rules.length);
    if (won) {
      UX.haptic('win');
      setTimeout(function () {
        return FX.at($('#endRank'), 120);
      }, 150);
    }
    setTimeout(function () {
      return $('#bAgain').focus({
        preventScroll: true
      });
    }, 0);
  }
  $('#bShare').addEventListener('click', function () {
    UX.share(resultLine(), 'Triangulation');
  });
  $('#bAgain').addEventListener('click', function () {
    var m = _S.mode;
    freshCase(m);
    startCase();
  });
  $('#bNew').addEventListener('click', function () {
    freshCase(_S.mode);
    toTitle();
  });
  $('#bKeep').addEventListener('click', function () {
    show('end', false);
    runOn = true;
    UX.started({
      mode: _S.mode,
      resumed: true
    });
    releaseClip();
  });
  function freshCase(mode) {
    if (curNode) act.pause();
    _S = Store.fresh(mode);
    Store.save();
    sel = [];
    heldPlaying = false;
    addScore(0);
    renderAll();
  }
  function toTitle() {
    if (curNode) act.pause();
    curNode = null;
    act.classList.remove('on');
    Stand.visible = false;
    runOn = false;
    heldPlaying = false;
    for (var _i5 = 0, _arr4 = ['end', 'choice', 'inspect', 'bank', 'synth', 'pause']; _i5 < _arr4.length; _i5++) {
      var id = _arr4[_i5];
      show(id, false);
    }
    show('intro', true);
    renderIntro();
    renderAll();
  }
  function startCase() {
    gamePaused = false;
    UX.resume();
    for (var _i6 = 0, _arr5 = ['intro', 'end', 'pause']; _i6 < _arr5.length; _i6++) {
      var id = _arr5[_i6];
      show(id, false);
    }
    AudioFocus.ensure();
    runOn = true;
    UX.started({
      mode: _S.mode
    });
    goNode(reachable(_S.node) ? _S.node : D.startNode);
    setTimeout(function () {
      return tip('see', 'Watch for SEE in the corner: tap what lights up in the clip. HEAR means drag on the spectrum below.');
    }, 900);
  }

  /* ---------------- Intro: modes ---------------- */
  function renderIntro() {
    var fresh = !_S.clues.length && !_S.rules.length;
    $('#modes').innerHTML = D.modes.map(function (m) {
      return "<button role=\"radio\" aria-checked=\"".concat(_S.mode === m.id, "\" data-mode=\"").concat(m.id, "\" ").concat(fresh ? '' : 'disabled', "><b>").concat(esc(m.label)).concat(m.mult > 1 ? " \xD7".concat(m.mult) : '', "</b></button>");
    }).join('');
    $('#modeNote').textContent = (fresh ? '' : "Saved case: ".concat(_S.rules.length, "/").concat(D.rules.length, " syntheses, rank ").concat(rankOf(_S.rules.length).title, ". ")) + "".concat(MODES[_S.mode].label, ": ").concat(MODES[_S.mode].note);
    $('#bStart').textContent = fresh ? 'Enter the lounge' : 'Continue the case';
    $('#bReset').hidden = fresh;
  }
  $('#modes').addEventListener('click', function (e) {
    var b = e.target.closest('[data-mode]');
    if (!b || b.disabled) return;
    _S.mode = b.dataset.mode;
    Store.save();
    renderIntro();
    renderAll();
    UX.haptic('tap');
  });
  $('#bReset').addEventListener('click', function () {
    var b = $('#bReset');
    if (b.dataset.arm !== '1') {
      b.dataset.arm = '1';
      b.textContent = 'Sure? Erase the save';
      return;
    }
    b.dataset.arm = '';
    b.textContent = 'New case';
    freshCase(_S.mode);
    renderIntro();
  });
  $('#bStart').addEventListener('click', startCase);

  /* ---------------- Debug & timestamp mapper (only with ?debug or ?local) ---------------- */
  function debugClick(p, t) {
    var s = "{ x: ".concat(p.x.toFixed(3), ", y: ").concat(p.y.toFixed(3), ", t: ").concat(t.toFixed(2), ", node: '").concat(curNode, "' }");
    $('#dClick').textContent = s;
    var done = function done(ok) {
      return toast(ok ? 'Copied ' + s : 'Copy blocked: select the text in the panel');
    };
    try {
      navigator.clipboard.writeText(s + ' // by Seth Schwarz').then(function () {
        return done(true);
      }, function () {
        return done(false);
      });
    } catch (e) {
      done(false);
    }
  }
  function renderDebugNodes() {
    $('#dNodes').innerHTML = D.nodes.map(function (n) {
      return "<button class=\"btn2\" data-dn=\"".concat(n.id, "\">").concat(esc(n.id)).concat(n.hidden ? ' (hidden)' : '', "</button>");
    }).join('');
  }
  $('#dNodes').addEventListener('click', function (e) {
    var b = e.target.closest('[data-dn]');
    if (!b) return;
    var id = b.dataset.dn;
    if (NODE[id].hidden && !_S.unlocked.includes(id)) _S.unlocked.push(id);
    goNode(id);
  });
  $('#dScrub').addEventListener('input', function (e) {
    var n = NODE[curNode];
    if (n) seekTo(n.start + (n.end - n.start) * e.target.value / 1000);
  });
  $('#dCopy').addEventListener('click', function () {
    var s = JSON.stringify(window.SchwarzSign ? SchwarzSign.json(GAME_DATA) : GAME_DATA, null, 2);
    try {
      navigator.clipboard.writeText(s).then(function () {
        return toast('GAME_DATA copied');
      }, function () {
        return toast('Copy blocked');
      });
    } catch (e) {
      toast('Copy blocked');
    }
  });
  $('#dUnlock').addEventListener('click', function () {
    var _iterator1 = _createForOfIteratorHelper(D.nodes),
      _step1;
    try {
      for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
        var n = _step1.value;
        if (n.hidden && !_S.unlocked.includes(n.id)) _S.unlocked.push(n.id);
      }
    } catch (err) {
      _iterator1.e(err);
    } finally {
      _iterator1.f();
    }
    Store.save();
    renderAll();
    toast('Hidden clips unlocked');
  });
  $('#dReset').addEventListener('click', function () {
    freshCase(_S.mode);
    toast('Save reset');
  });
  function tickDebug(t) {
    var n = NODE[curNode];
    if (!n) return;
    $('#dTime').textContent = "".concat(t.toFixed(2), " s  (").concat(curNode, ": ").concat(n.start, "\u2013").concat(n.end, ")").concat(isStand(act) ? ' · stand-in' : '');
    if (document.activeElement !== $('#dScrub')) $('#dScrub').value = Math.round((t - n.start) / (n.end - n.start) * 1000);
    $('#dWin').innerHTML = nodeClues(curNode).filter(function (c) {
      return inWin(c, t);
    }).map(function (c) {
      return "<li>".concat(esc(c.id), " [").concat(c.modality, "] ").concat(c.window[0], "\u2013").concat(c.window[1], " s").concat(c.hotspot ? " @ ".concat(c.hotspot.x, ",").concat(c.hotspot.y) : " ".concat(c.filter.type, " ").concat(c.filter.freq, " Hz"), "</li>");
    }).join('') || '<li>none</li>';
    drawSpectrum($('#dLev'), false);
    $('#dPeak').textContent = AudioFocus.an ? "peak ".concat(Math.round(AudioFocus.peak()), " Hz \xB7 level ").concat(AudioFocus.level().toFixed(3)) : 'audio starts with playback';
  }
  if (DEV) {
    $('#bDebug').hidden = false;
    $('#localBox').hidden = false;
  }

  /* ---------------- Render ---------------- */
  function caseFileHTML(n) {
    var rk = rankOf(_S.rules.length),
      nx = D.ranks.find(function (r) {
        return r.min > _S.rules.length;
      });
    var rooms = D.nodes.map(function (x) {
      var ok = reachable(x.id),
        c = nodeClues(x.id),
        got = c.filter(function (q) {
          return _S.clues.includes(q.id);
        }).length;
      return "<li><button data-room=\"".concat(x.id, "\" class=\"rm-").concat(esc(x.room.toLowerCase()), "\" ").concat(ok ? '' : 'disabled', " aria-current=\"").concat(x.id === curNode, "\"><span>").concat(x.hidden && !_S.unlocked.includes(x.id) ? 'Locked clip' : esc(x.title), "</span><em>").concat(got, "/").concat(c.length, "</em></button></li>");
    }).join('');
    return "<div class=\"eb\">Rank</div><div class=\"rank\"><b>".concat(esc(rk.title), "</b><span>").concat(_S.rules.length, "/").concat(D.rules.length, " syntheses \xB7 ").concat(nx ? "".concat(nx.min - _S.rules.length, " more to ").concat(esc(nx.title)) : 'top rank', " \xB7 ").concat(esc(MODES[_S.mode].label), "</span></div>") + "<div class=\"eb\">Cases</div><div class=\"cases\">".concat(D.cases.map(function (c) {
      var k = c.rules.filter(function (r) {
        return _S.rules.includes(r);
      }).length;
      return "<div class=\"case ".concat(k === c.rules.length ? 'done' : '', "\"><span>").concat(esc(c.title), "</span><div class=\"mb\"><i style=\"width:").concat(k / c.rules.length * 100, "%\"></i></div><b>").concat(k, "/").concat(c.rules.length, "</b></div>");
    }).join(''), "</div>") + "<div class=\"eb\">Rooms</div><ol class=\"rooms\">".concat(rooms, "</ol>");
  }
  function renderAll() {
    $('#score').textContent = _S.score.toLocaleString('en');
    $('#bankN').textContent = _S.clues.length;
    document.body.dataset.mode = _S.mode;
    var n = NODE[curNode || _S.node];
    $('#room').textContent = n.room + (n.hidden ? ' · hidden clip' : '');
    $('#nodeTitle').textContent = n.title;
    $('#credit').textContent = (srcMap[n.clip] ? '' : 'Stand-in drawn in code, after: ') + CLIP[n.clip].credit;
    var cl = nodeClues(n.id),
      cnt = function cnt(m) {
        return "".concat(cl.filter(function (c) {
          return c.modality === m && _S.clues.includes(c.id);
        }).length, "/").concat(cl.filter(function (c) {
          return c.modality === m;
        }).length);
      };
    $('#finds').innerHTML = "<div class=\"v\"><b>".concat(cnt('visual'), "</b>Seen</div><div class=\"a\"><b>").concat(cnt('audio'), "</b>Heard</div><div class=\"c\"><b>").concat(_S.rules.length, "/").concat(D.rules.length, "</b>Synth</div>");
    var cf = caseFileHTML(n);
    $$('.caseFile').forEach(function (el) {
      el.innerHTML = cf;
    });
    $('#meters').innerHTML = D.state.map(function (s) {
      return "<div class=\"meter\"><span>".concat(esc(s.label), "</span><div class=\"mb\"><i style=\"width:").concat(Math.min(100, _S.state[s.id] * 12.5), "%\"></i></div><b>").concat(_S.state[s.id], "</b></div>");
    }).join('');
    var span = n.end - n.start;
    $('#tl').querySelectorAll('.mk').forEach(function (m) {
      return m.remove();
    });
    if (!night()) {
      var _iterator10 = _createForOfIteratorHelper(cl),
        _step10;
      try {
        for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
          var c = _step10.value;
          if (c.window) {
            var m = document.createElement('div');
            m.className = 'mk ' + (c.modality === 'visual' ? 'v' : 'a') + (_S.clues.includes(c.id) ? ' got' : '');
            m.style.left = clamp((c.window[0] - n.start) / span, 0, 1) * 100 + '%';
            m.style.width = clamp((c.window[1] - c.window[0]) / span, 0, 1) * 100 + '%';
            if (c.modality === 'visual') {
              m.style.top = '3px';
              m.style.height = '40%';
            } else {
              m.style.bottom = '3px';
              m.style.height = '40%';
            }
            $('#tl').append(m);
          }
        }
      } catch (err) {
        _iterator10.e(err);
      } finally {
        _iterator10.f();
      }
    }
    if (isOpen('bank')) renderBank();
    var rr = !night() && readyRule();
    $('#bBank').classList.toggle('ready', !!rr);
    $('#bBank').setAttribute('aria-label', "Triangulate: ".concat(_S.clues.length, " clues").concat(rr ? ', a synthesis is ready' : '', " (B)"));
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-room]');
    if (!b || b.disabled || isOpen('intro')) return;
    var id = b.dataset.room;
    if (isOpen('pause')) {
      pauseWasPlaying = false;
      resumeGame();
    }
    if (id !== curNode) goNode(id);else if (nodeDone) {
      seekTo(NODE[id].start);
      act.play().catch(function () {});
    }
  });
  // the timeline: tap or drag to seek
  (function () {
    var tl = $('#tl');
    var down = false;
    var at = function at(e) {
      var n = NODE[curNode];
      if (!n) return;
      var r = tl.getBoundingClientRect();
      seekTo(n.start + clamp((e.clientX - r.left) / r.width, 0, 1) * (n.end - n.start));
    };
    tl.addEventListener('pointerdown', function (e) {
      down = true;
      try {
        tl.setPointerCapture(e.pointerId);
      } catch (er) {}
      at(e);
    });
    tl.addEventListener('pointermove', function (e) {
      if (down) at(e);
    });
    tl.addEventListener('pointerup', function () {
      down = false;
    });
    tl.addEventListener('pointercancel', function () {
      down = false;
    });
  })();

  /* ---------------- Loop ---------------- */
  var missed = new Set();
  var last = performance.now(),
    saveT = 0,
    hearTold = false,
    bankTold = false;
  function loop(ts) {
    var dt = Math.min(.1, Math.max(0, (ts - last) / 1000));
    last = ts;
    var gameOpen = isOpen('game');
    Stand.frozen = gameOpen;
    if (isStand(act) && curNode) Stand.tick(switching || gamePaused ? 0 : dt);
    liveAudio = null;
    if (curNode) {
      var v = act,
        n = NODE[curNode],
        t = v.currentTime || 0;
      if (!v.paused) {
        _S.played += dt;
        saveT += dt;
        if (saveT > 5) {
          saveT = 0;
          Store.save();
        }
      }
      if (!nodeDone && !switching && (t >= n.end || v.ended)) completeNode();
      $('#time').textContent = "".concat(fmt(t - n.start), " / ").concat(fmt(n.end - n.start));
      $('#tlFill').style.width = clamp((t - n.start) / (n.end - n.start), 0, 1) * 100 + '%';
      $('#playIcon').setAttribute('d', v.paused ? 'M7 4l13 8-13 8z' : 'M6 4h4v16H6zM14 4h4v16h-4z');
      var all = nodeClues(curNode),
        cl = all.filter(function (c) {
          return inWin(c, t) && !_S.clues.includes(c.id);
        });
      $('#sEye').classList.toggle('on', !night() && cl.some(function (c) {
        return c.modality === 'visual';
      }));
      var ac = cl.find(function (c) {
        return c.modality === 'audio';
      });
      liveAudio = ac || null;
      $('#sEar').classList.toggle('on', !night() && !!ac);
      if (_S.mode === 'guided') $('#hot').querySelectorAll('.hs').forEach(function (h) {
        return h.classList.toggle('live', cl.some(function (c) {
          return c.id === h.dataset.c;
        }));
      });
      if (ac && !night() && !v.paused && !hearTold && !blocking() && !document.querySelector('.ssux-coach')) {
        hearTold = true;
        UX.coach('hear', 'Something to hear. Pick Low, Band or High, then drag on the spectrum until the lock line fills.');
      }
      if (runOn && !night() && !bankTold && $('#bBank').classList.contains('ready') && !blocking() && !document.querySelector('.ssux-coach')) {
        bankTold = true;
        UX.coach('bank', 'Your clues agree: the triangle button glows gold. Open it and join them.');
      }
      // a window passed while playing and nothing was caught: the clerk says so (not at Night)
      if (!night() && !v.paused) {
        var _iterator11 = _createForOfIteratorHelper(all),
          _step11;
        try {
          for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
            var c = _step11.value;
            if (!_S.clues.includes(c.id) && t > c.window[1] && t < c.window[1] + .5 && !missed.has(c.id)) {
              missed.add(c.id);
              clerk(G.missed.replace('{t}', fmt(c.window[0] - n.start)));
            }
          }
        } catch (err) {
          _iterator11.e(err);
        } finally {
          _iterator11.f();
        }
      }
      // audio lock: the bar fills while the filter sits on the right band; a triad climbs with it
      var hint = night() ? 'Listening.' : 'Tune in when you hear something',
        locking = false;
      if (ac && !v.paused) {
        var typeOk = AudioFocus.mode === ac.filter.type,
          dist = Math.abs(Math.log2(AudioFocus.freq / ac.filter.freq)),
          lvl = AudioFocus.level();
        if (typeOk && dist <= .5 && lvl > .004) {
          AudioFocus.hold += dt;
          hint = 'Locked on. Hold it…';
          locking = true;
        } else {
          AudioFocus.hold = Math.max(0, AudioFocus.hold - dt * 2);
          if (!night()) hint = !typeOk ? 'Something to hear. Pick a filter: Low, Band or High.' : dist > 2 ? 'Far off. Drag across the spectrum.' : dist > 1 ? 'Getting warmer.' : 'Very close.';
        }
        var step = Math.min(3, Math.floor(AudioFocus.hold / .5));
        if (step > AudioFocus.step) {
          var r = clamp(noteOf(ac.filter.freq).m, 40, 64);
          Harmony.note(r + [0, 4, 7][step - 1] + 12, 0, .8, .07);
        }
        AudioFocus.step = step;
        if (AudioFocus.hold >= 1.5) {
          AudioFocus.hold = 0;
          AudioFocus.step = 0;
          audioCaught(ac);
        }
      } else {
        AudioFocus.hold = Math.max(0, AudioFocus.hold - dt * 2);
        AudioFocus.step = Math.min(AudioFocus.step, Math.floor(AudioFocus.hold / .5));
      }
      $('#lockFill').style.width = clamp(AudioFocus.hold / 1.5, 0, 1) * 100 + '%';
      if ($('#lockHint').textContent !== hint) $('#lockHint').textContent = hint;
      $('.specWrap').classList.toggle('locking', locking);
      if (isOpen('debug')) tickDebug(t);
    }
    if (!gameOpen && !isOpen('intro')) drawSpectrum($('#spec'), true);
    if (isOpen('bank')) drawBoard(dt);
    if (mapAnim && isOpen('synth')) {
      var k = reduced() ? 1 : clamp((performance.now() - mapAnim.t0 - 250) / 900, 0, 1);
      paintMap(mapAnim.cv, mapAnim.n, true, k);
    }
    if (isOpen('end')) paintMap($('#endMap'), _S.rules.length);
    FX.tick(dt);
    requestAnimationFrame(loop);
  }

  /* ---------------- Input ---------------- */
  addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.tagName === 'INPUT' && e.target.type !== 'range') return;
    if (e.target.tagName === 'TEXTAREA') return;
    var k = e.key;
    if (k === 'm' || k === 'M') {
      e.preventDefault();
      toggleSound();
      return;
    }
    if (k === 'Escape') {
      if (isOpen('synth')) {
        closeSynth();
        return;
      }
      if (isOpen('bank')) {
        closeBank();
        return;
      }
      if (isOpen('debug')) {
        show('debug', false);
        return;
      }
      if (isOpen('game')) {
        Bridge.close(null);
        return;
      }
      if (isOpen('pause')) {
        resumeGame();
        return;
      }
      if (!$('#inspect').hidden) {
        closeInspect(true);
        return;
      }
      if (runOn && !anyOpen()) {
        e.preventDefault();
        UX.pause();
      }
      return;
    }
    if (k === 'p' || k === 'P') {
      if (isOpen('pause')) resumeGame();else if (runOn && !isOpen('intro') && !isOpen('end') && !isOpen('game')) UX.pause();
      return;
    }
    if (isOpen('pause')) return;
    // Tab (or B) opens the clues; inside the sheet Tab moves focus between cards as usual, B or Esc closes it
    if (k === 'Tab' && !anyOpen() && $('#inspect').hidden && curNode) {
      e.preventDefault();
      openBank();
      return;
    }
    if (k === 'b' || k === 'B') {
      if (isOpen('bank')) {
        closeBank();
        return;
      }
      if (!anyOpen() && curNode && $('#inspect').hidden) openBank();
      return;
    }
    if ((k === 'd' || k === 'D') && DEV) {
      if (isOpen('game') || isOpen('intro') || isOpen('end')) return;
      var o = $('#debug').hidden;
      if (o) renderDebugNodes();
      show('debug', o);
      return;
    }
    if (isOpen('intro') && (k === 'Enter' || k === ' ') && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      startCase();
      return;
    }
    if (anyOpen()) return;
    if (k === ' ' && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      if (!$('#inspect').hidden) closeInspect(true);else togglePlay();
    }
    if (k === 'ArrowLeft' && e.target.type !== 'range' && e.target.id !== 'spec') seekTo(tNow() - 5);
    if (k === 'ArrowRight' && e.target.type !== 'range' && e.target.id !== 'spec') seekTo(tNow() + 5);
  });
  document.querySelectorAll('[data-close]').forEach(function (b) {
    return b.addEventListener('click', function () {
      var id = b.closest('.sheet').id;
      if (id === 'bank') closeBank();else show(id, false);
    });
  });
  $('#bBank').addEventListener('click', function (e) {
    e.currentTarget.blur();
    if (isOpen('bank')) closeBank();else openBank();
  });
  $('#bDebug').addEventListener('click', function () {
    renderDebugNodes();
    show('debug', true);
  });
  $('#bPlay').addEventListener('click', function (e) {
    togglePlay();
    e.currentTarget.blur();
  });
  $('#bBack').addEventListener('click', function () {
    return seekTo(tNow() - 5);
  });
  $('#bFwd').addEventListener('click', function () {
    return seekTo(tNow() + 5);
  });

  /* ---------------- Boot ---------------- */
  FX.init();
  renderIntro();
  renderAll();
  renderSound();
  renderClipStatus();
  findDefaults();
  clerk(G.intro);
  requestAnimationFrame(loop);
  UX.ready();
  window.__tri = {
    S: function S() {
      return _S;
    },
    goNode: goNode,
    collect: collect,
    NODE: NODE,
    CLUE: CLUE,
    RULE: RULE,
    active: function active() {
      return act;
    },
    AudioFocus: AudioFocus,
    srcMap: srcMap,
    Stand: Stand,
    seekTo: seekTo,
    openEnd: openEnd,
    rankOf: rankOf,
    setMode: setMode,
    setSlider: setSlider,
    f2sl: f2sl,
    bearing: bearing,
    readyRule: readyRule,
    openBank: openBank,
    closeBank: closeBank,
    selectClue: selectClue,
    startCase: startCase,
    get curNode() {
      return curNode;
    },
    get paused() {
      return gamePaused;
    },
    get runOn() {
      return runOn;
    },
    get nodeDone() {
      return nodeDone;
    }
  };
}
