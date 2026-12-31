/* Midnight Set · b2b/b2b.js · B2B on two phones, wherever they are (30 Dec 2026)
   Each phone plays the whole set itself; only the moves travel, through a small relay (Cloudflare, relay/worker.js):
   - DJ 1 (the one who invites) owns deck A, DJ 2 deck B, turn by turn, as in the B2B on one device (06_party).
   - A drop is sent as a musical place (which record, which beat, which tempo), never as "now". The other phone puts the
     record on the same beat; if the message comes a little late, the new record enters inside the four-bar crossfade,
     where it is still almost silent, in phase and with the same tempo ride. So the internet delay is not heard.
   - Every phone scores only its own DJ, by its own clock and its own speaker delay; the scores are then exchanged.
   - Somebody gets a call, loses the net or reloads: the other phone plays on and the set mixes that deck itself. Coming
     back means asking for the place in the set and jumping in there.
   Strict ES5. Loaded only at the tap on "B2B on two phones" or from an invite link. */
window.MS_B2B = function (api) {
  'use strict';
  var S = api.S, L = api.L, T = api.T, $ = api.$, CFG = api.CFG, SEQ = api.SEQ, store = api.store, clamp = api.clamp, PCOL = api.p6.col;
  var VER = 1, ABC = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ', KEEP = 'ss-midnightset-b2b';
  var HOME = 'midnight-b2b.sethschwarz.workers.dev', RELAY = window.MS_B2B_RELAY || 'wss://' + HOME;

  api.addTexts({
    en: {
      bl_title: 'B2B on two phones', bl_lead: 'Two DJs, one set. You mix in turns, each on your own phone, in the same room or on two continents.',
      bl_s1: 'Invite a friend: send the link or show the code. They need no app and no account.',
      bl_s2: 'When both are in, both tap “I’m ready”. The set starts on both phones at the same moment.',
      bl_s3: 'The first record plays on deck A, so DJ 2 mixes first, then you take turns. On your turn: match the tempo. When DROP lights up, press it on the first beat of a bar.',
      bl_s4: 'Tap the sky on every beat, on your friend’s turn too. Your rockets fly on both phones.',
      bl_s5: 'Same room? Let one phone play the music and switch the other one to “Sound off”.',
      bl_ini: 'Your initials', bl_invite: 'Invite a DJ', bl_back: 'Back', bl_leave: 'Leave the B2B',
      bl_priv: 'The link between the phones runs through Cloudflare. It carries your initials and your moves, nothing else.',
      bl_scan: 'Next to you? Scan this with the phone camera.', bl_send: 'Send the link', bl_copy: 'Copy link', bl_copied: 'Copied', bl_wait: 'Waiting for DJ {x} …', bl_yours: 'YOUR TURN', bl_tapon: 'You keep tapping the beat.', bl_six: 'The code has six characters.', bl_retry: 'Try again', bl_nofile: 'The records did not load. Check the connection and tap “I’m ready” again.',
      bl_msg: 'B2B with me? Seth Schwarz’s New Year’s Eve set, you on deck B, me on deck A. Open the link on your phone, sound on:', bl_msg2: 'Link not working? Open {u}, tap “B2B on two phones” and type the code {c}.',
      bl_mail: 'Email', bl_have: 'Got a code?', bl_codeb: 'Join', bl_code: 'Code: {x}',
      bl_inv: '{x} invites you to a B2B', bl_inv0: 'You are invited to a B2B', bl_join: 'Join as DJ 2',
      bl_len: 'Length', bl_h2: 'Last hour · 2 min', bl_hn: 'Full night · 6 min', bl_hx: '{x} · 2 min', bl_pick: 'DJ 1 picks the length.',
      bl_ready: 'I’m ready', bl_load2: 'Loading the records …', bl_waitr: 'Waiting for {x} to tap “I’m ready” …', bl_isready: '{x} is ready.', bl_in: '{x} is in.', bl_jump: 'The set is running. Jump in',
      bl_you: 'you', bl_gone: '{x} is not connected right now.', bl_conn: 'Connecting …', bl_nonet: 'No connection. Still trying …',
      bl_noroom: 'No B2B found. The code is mistyped or the invitation has run out.', bl_full: 'This B2B already has two DJs.', bl_tab: 'This B2B was opened in another window.', bl_old: 'One of you has an older version of the game. Please both reload the page.', bl_left: '{x} has left the B2B.',
      bl_away: '{x} is away right now', bl_off: 'Reconnecting …', bl_mixes: '{x} MIXES', bl_again: '{x} wants another round.',
      bl_body: 'Hey, we just played Seth Schwarz’s New Year’s Eve set back to back in Midnight Set, each on our own phone: {a} {sa} and {b} {sb} points, {s} together. Grab a friend, choose B2B and beat us.\n\nBeat our set: {l}\n\nIt runs right in your browser, on your phone too. No download, no sign-up. Sound on.'
    },
    de: {
      bl_title: 'B2B mit zwei Handys', bl_lead: 'Zwei DJs, ein Set. Ihr mischt abwechselnd, jede Person am eigenen Handy, im selben Raum oder auf zwei Kontinenten.',
      bl_s1: 'Lad jemanden ein: Schick den Link oder zeig den Code. Ohne App, ohne Konto.',
      bl_s2: 'Seid ihr beide drin, tippt ihr beide auf „Bereit“. Das Set startet auf beiden Handys im selben Moment.',
      bl_s3: 'Die erste Platte läuft auf Deck A, also mischt DJ 2 zuerst, dann immer abwechselnd. Bist du dran: Tempo angleichen. Leuchtet DROP auf, drück es auf dem ersten Schlag eines Takts.',
      bl_s4: 'Tipp auf jedem Schlag in den Himmel, auch wenn die andere Person mischt. Deine Raketen fliegen auf beiden Handys.',
      bl_s5: 'Im selben Raum? Lasst ein Handy die Musik spielen und stellt das andere auf „Ton aus“.',
      bl_ini: 'Deine Initialen', bl_invite: 'DJ einladen', bl_back: 'Zurück', bl_leave: 'B2B verlassen',
      bl_priv: 'Die Verbindung der Handys läuft über Cloudflare. Übertragen werden nur eure Initialen und eure Spielzüge.',
      bl_scan: 'Sitzt ihr nebeneinander? Mit der Handy-Kamera scannen.', bl_send: 'Link schicken', bl_copy: 'Link kopieren', bl_copied: 'Kopiert', bl_wait: 'Warte auf DJ {x} …', bl_yours: 'DU BIST DRAN', bl_tapon: 'Du tippst weiter auf den Schlag.', bl_six: 'Der Code hat sechs Zeichen.', bl_retry: 'Noch einmal', bl_nofile: 'Die Platten konnten nicht geladen werden. Prüf die Verbindung und tipp noch einmal auf „Bereit“.',
      bl_msg: 'B2B mit mir? Das Silvester-Set von Seth Schwarz, du an Deck B, ich an Deck A. Öffne den Link am Handy, Ton an:', bl_msg2: 'Der Link geht nicht? Öffne {u}, tipp auf „B2B mit zwei Handys“ und gib den Code {c} ein.',
      bl_mail: 'Mail', bl_have: 'Du hast einen Code?', bl_codeb: 'Los', bl_code: 'Code: {x}',
      bl_inv: '{x} lädt dich zum B2B ein', bl_inv0: 'Du bist zum B2B eingeladen', bl_join: 'Als DJ 2 einsteigen',
      bl_len: 'Länge', bl_h2: 'Letzte Stunde · 2 Min', bl_hn: 'Ganze Nacht · 6 Min', bl_hx: '{x} · 2 Min', bl_pick: 'DJ 1 wählt die Länge.',
      bl_ready: 'Bereit', bl_load2: 'Die Platten laden …', bl_waitr: 'Warte, bis {x} auf „Bereit“ tippt …', bl_isready: '{x} ist bereit.', bl_in: '{x} ist da.', bl_jump: 'Das Set läuft. Einsteigen',
      bl_you: 'du', bl_gone: '{x} ist gerade nicht verbunden.', bl_conn: 'Verbinde …', bl_nonet: 'Keine Verbindung. Ich versuche es weiter …',
      bl_noroom: 'Kein B2B gefunden. Der Code ist vertippt oder die Einladung ist abgelaufen.', bl_full: 'Dieses B2B hat schon zwei DJs.', bl_tab: 'Dieses B2B wurde in einem anderen Fenster geöffnet.', bl_old: 'Bei einem von euch läuft eine ältere Version des Spiels. Bitte ladet beide die Seite neu.', bl_left: '{x} hat das B2B verlassen.',
      bl_away: '{x} ist gerade weg', bl_off: 'Verbinde neu …', bl_mixes: '{x} MISCHT', bl_again: '{x} will noch eine Runde.',
      bl_body: 'Hey, wir haben gerade Seth Schwarz’ Silvester-Set back to back in Midnight Set gespielt, beide am eigenen Handy: {a} {sa} und {b} {sb} Punkte, zusammen {s}. Schnapp dir jemanden, wählt B2B und schlagt uns.\n\nSchlagt unser Set: {l}\n\nLäuft direkt im Browser, auch am Handy. Kein Download, keine Anmeldung. Ton an.'
    }
  });

  /* ---------- small tools ---------- */
  function el(tag, cls, txt, par) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; if (par) par.appendChild(e); return e; }
  function nowS() { return performance.now() / 1000; }
  function num(v, d) { v = +v; return isFinite(v) ? v : d; }
  function rnd(n, abc) { var a = new Uint8Array(n), s = '', k; crypto.getRandomValues(a); for (k = 0; k < n; k++) s += abc.charAt(a[k] % abc.length); return s; }
  function clean(v) { return String(v == null ? '' : v).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 3); }
  function name(pl) { return N.names[pl] || T('p6dj', pl + 1); }
  function lead() { return S.idx + (S.dropped ? 1 : 0); }   // the record that leads the beat
  function sideOf(i) { return Math.abs(i - (S.startIdx || 0)) % 2; }

  /* ---------- the link ---------- */
  var N = null, view = '', NET = null, oldHour = -1, oldMode = 'solo';
  function fresh() { return { on: false, code: '', key: '', role: 'h', me: 0, ws: null, open: false, tries: 0, beat: 0, last: 0, peerOn: false, peerAway: false, peerLast: 0, peerPh: '', peerReady: false, met: false, names: ['', ''], hour: 2,
    off: null, pings: [], want: false, loaded: false, go: null, now: false, at: 0, joining: false, snap: false, snapAt: 0, bad: 0, q: null, rates: {}, rateSent: 0, rateAt: 0, bt: 0, clk: '', cu: null, r0: '', fitH: null, applying: false, err: '', lag: null, stats: { late: [], snaps: 0, dropsIn: 0, dropsOut: 0 } }; }
  N = fresh();
  function other() { return 1 - N.me; }
  function send(m) { if (N.ws && N.open && N.ws.readyState === 1) { try { N.ws.send(JSON.stringify(m)); return true; } catch (e) {} } return false; }
  function live() { return N.open && N.peerOn && !N.peerAway && nowS() - N.peerLast < 6; }   // the other DJ is at the deck
  function phase() { return S.phase === 'play' || S.phase === 'paused' ? 'play' : (S.phase === 'end' ? 'end' : 'lobby'); }
  function hello(re) { send({ k: 'hi', v: VER, ini: N.names[N.me], ph: phase(), aw: S.phase === 'paused' || document.hidden ? 1 : 0, rd: N.loaded ? 1 : 0, h: N.hour, re: re ? 1 : 0 }); }

  function connect() {
    if (!N.on) return;
    var ws, me = N; try { ws = new WebSocket(RELAY + '/room/' + N.code + '?r=' + N.role + '&k=' + N.key); } catch (e) { N.err = 'bl_nonet'; ui(); return; }
    N.ws = ws; N.open = false; N.last = nowS();
    ws.onmessage = function (e) { if (N !== me || N.ws !== ws) return; N.last = nowS(); if (e.data === 'q') return; var m; try { m = JSON.parse(e.data); } catch (er) { return; } if (m && typeof m === 'object') got(m); };
    ws.onclose = function (e) {
      if (N !== me || N.ws !== ws) return; N.open = false; N.ws = null; N.peerOn = false;
      if (e.code === 4404 || e.code === 4403 || e.code === 4001) { N.on = false; N.err = e.code === 4404 ? 'bl_noroom' : (e.code === 4403 ? 'bl_full' : 'bl_tab'); if (e.code !== 4001) forget(); if (S.phase !== 'play') view = 'room'; ui(); return; }
      N.tries++; if (N.tries > 3) N.err = 'bl_nonet';
      setTimeout(function () { if (N === me && !N.ws) connect(); }, Math.min(4000, 300 * Math.pow(2, N.tries))); ui();
    };
  }
  function redial() { var w = N.ws; if (!w) return; N.ws = null; N.open = false; N.peerOn = false; try { w.close(); } catch (e) {} connect(); }
  var PAGE = rnd(8, ABC);
  function ping() { send({ k: 'pi', t: nowS(), n: PAGE }); }
  function forget() { try { localStorage.removeItem(KEEP); } catch (e) {} }
  function setUrl(code) {   // the code stays in the address, so a reload finds its way back
    var q = location.search.replace(/^\?/, '').split('&').filter(function (x) { return x && !/^b2b=/.test(x); }); if (code) q.push('b2b=' + code);
    try { history.replaceState(history.state, '', location.pathname + (q.length ? '?' + q.join('&') : '') + location.hash); } catch (e) {}
  }
  function link() {   // made for mail programs: short, no "&" (some turn it into "&amp;" or cut the link there), ends with a letter or digit
    var early = /(^|\.)sethschwarz\.com$/.test(location.hostname) && Date.now() < Date.UTC(2026, 11, 31, 6, 0), q = early ? location.search.replace(/^\?/, '').split('&').filter(function (x) { return /^(day|p)=/.test(x); }) : [];
    q.push('b2b=' + N.code + (N.names[0] ? '-' + N.names[0] : '')); return location.origin + location.pathname + '?' + q.join('&');
  }
  function letter() { return T('bl_msg') + '\n\n' + link() + '\n\n' + T('bl_msg2').replace('{u}', (location.host + location.pathname).replace(/\/$/, '')).replace('{c}', N.code); }

  function got(m) { try { take1(m); } catch (e) { if (window.console) console.warn('[b2b]', e && e.message); } }
  function take1(m) {
    var k = m.k, t = nowS(), i;
    if (k === 'in' || k === 'peer') {
      if (k === 'in') { N.open = true; N.tries = 0; N.err = ''; }
      N.pings = []; N.off = null;
      N.peerOn = !!m.on; if (N.peerOn) { N.peerLast = t; hello(false); for (i = 0; i < 6; i++) setTimeout(ping, i * 180); } else { N.peerReady = false; }
      ui(); return;
    }
    N.peerLast = t;
    if (!N.peerOn && k !== 'ly') { N.peerOn = true; hello(false); ui(); }   // both lines dropped at once: a message is proof enough
    if (k === 'pi') { send({ k: 'po', t: m.t, h: t, n: m.n, c: PAGE }); return; }
    if (k === 'po') {   // the other phone's clock against mine: the best of the last ten round trips
      if (m.n !== PAGE) return;   // asked by this page before it was reloaded
      if (m.c !== N.clk) { N.clk = m.c; N.pings = []; }   // the other page was reloaded: another clock
      var rtt = t - num(m.t, t); N.pings.push({ r: rtt, o: num(m.h, 0) - (num(m.t, t) + rtt / 2) }); if (N.pings.length > 10) N.pings.shift();
      var b = N.pings[0]; for (i = 1; i < N.pings.length; i++) if (N.pings[i].r < b.r) b = N.pings[i]; N.off = b.o; N.rtt = b.r; check(); return;
    }
    if (k === 'hi') {
      if (m.v !== VER) { N.err = 'bl_old'; ui(); return; }
      N.met = true; N.left = false; N.err = ''; N.names[other()] = clean(m.ini); N.peerPh = m.ph; N.peerAway = !!m.aw && m.ph === 'play'; N.peerReady = !!m.rd; if (phase() !== 'play' && (m.ph === 'play' || N.role === 'g')) N.hour = hour(m.h);
      tell(); if (!m.re) hello(true); check(); ui(); return;
    }
    if (k === 'hr') { if (N.role === 'g' && phase() !== 'play') N.hour = hour(m.h); ui(); return; }
    if (k === 'rd') { N.peerReady = !!m.on; check(); ui(); return; }
    if (k === 'go') { var at = num(m.at, 0) - N.off; if (N.role === 'g' && N.want && N.go && N.off != null && at < t + 6) { N.hour = hour(m.h); N.r0 = m.r; schedule(at); } return; }
    if (k === 'ly') { N.left = true; N.peerOn = false; N.peerReady = false; N.err = 'bl_left'; ui(); return; }
    if (k === 'aw') { N.peerAway = true; return; }
    if (k === 'bk') { N.peerAway = false; return; }
    if (k === 'sq') { snapshot(); return; }
    if (k === 'sn') { landed(m); return; }
    if (k === 'en') { N.peerPh = 'end'; score(m.p); if (S.phase === 'end') { api.p6.card(); $('msEndS').textContent = String(S.score); } return; }
    if (S.phase !== 'play') return;
    if (k === 'bt') { score(m.p); align(m); return; }
    if (k === 'tp') { rocket(m); return; }
    if (k === 'cu') { N.cu = { i: m.i | 0, r: m.r }; if (N.cu.i > lead() && N.cu.i <= S.idx + 2) { put(N.cu.i, m.r); api.crate(S.idx); } return; }
    if (k === 'rt') { N.rates[m.i | 0] = num(m.r, 1); partnerRate(); return; }
    if (k === 'dr') { N.q = { m: m, at: t }; pending(); }
  }
  /* ---------- the crate: the game unpacks a record shortly before its turn, and on a slow line takes another one. The phone whose turn it is decides, DJ 1 when in doubt ---------- */
  function rec(key) { var k, R = api.TRACKS; for (k = 0; k < R.length; k++) if (R[k].k === key) return R[k]; return null; }
  function put(i, key) { var e = SEQ[i], tr = rec(key); if (!e || !tr || e.tr === tr) return; e.tr0 = e.tr0 || e.tr; e.tr = tr; }
  function dead(tr) { return tr.bad > 2; }   // three tries, did not come
  function anyRec(i) { var k, R = api.TRACKS; if (SEQ[i].tr.buf) return; for (k = 0; k < R.length; k++) if (R[k].buf) { put(i, R[k].k); return; } }
  function fit() {   // loaded, and for the length DJ 1 has picked now
    if (!N.want || !N.go || N.at || S.phase !== 'loading') return;
    if (N.fitH !== N.hour) { N.fitH = N.hour; window.__ms6.sel('b2b', N.hour); keepMode(); api.crate(S.startIdx || 0); }
    var i = S.startIdx || 0, a = SEQ[i].tr, b = SEQ[i + 1].tr, ok = N.peerPh === 'play' || !!((a.buf || dead(a)) && (b.buf || dead(b)));
    if (ok !== N.loaded) { N.loaded = ok; send({ k: 'rd', on: ok ? 1 : 0 }); ui(); }
    check();
  }
  function swap() {   // the other DJ has another record on the deck than this phone took
    var c = N.cu, B = S.Bk; if (!c || !B || S.dropped || B.side === N.me || c.i !== S.idx + 1 || B.tr.k === c.r) return;
    var tr = rec(c.r); if (!tr || !tr.buf) return; put(c.i, c.r); S.Bk = api.deck(tr, B.side); S.Bk.rate = api.bpmOf(S.A) / tr.bpm; partnerRate();
  }
  function hour(h) { h = num(h, 2) | 0; return h >= -1 && h <= 2 ? h : 2; }

  /* ---------- scores: each phone counts its own DJ ---------- */
  var FIELDS = ['sc', 'taps', 'hits', 'ptaps', 'drops', 'pdrops', 'locks', 'autos', 'bstreak'];
  function mine() { var P = api.p6.P(), p = P && P[N.me], o = {}, k; if (!p) return null; for (k = 0; k < FIELDS.length; k++) o[FIELDS[k]] = p[FIELDS[k]]; o.bd = p.bd; return o; }
  function take(p) { var o = {}, k; for (k = 0; k < FIELDS.length; k++) o[FIELDS[k]] = clamp(Math.round(num(p[FIELDS[k]], 0)), 0, 9999999); o.bd = p.bd && typeof p.bd === 'object' ? { rank: num(p.bd.rank, 0), pts: num(p.bd.pts, 0), label: String(p.bd.label || '').slice(0, 40), title: String(p.bd.title || '').slice(0, 60) } : null; return o; }
  function score(p) { if (p && typeof p === 'object') api.p6.sync(other(), take(p)); }
  function rocket(m) {   // the other DJ's tap: a rocket in that half of the sky; the crowd counts a beat once
    var pl = other(), n = m.n | 0, q = m.q === 2 ? 2 : 1, down = n % 4 === 0, r = api.mkRocket(down ? api.GOLD : PCOL[pl], down, q);
    r.x = api.W() * (pl ? 0.54 + Math.random() * 0.36 : 0.1 + Math.random() * 0.36); S.rockets.push(r);
    if ((m.i | 0) === lead() && S.M) { var key = S.M.id + ':' + n; if (!S.tapped[key]) { S.tapped[key] = 1; api.crowd(q === 2 ? 1.6 : 0.8); } }
  }

  /* ---------- the same place in the set on both phones ---------- */
  function align(m) {
    var c = api.ctx(); if (!c || !S.M || N.off == null || N.snap) return;
    if (N.me === 1 && typeof m.cr === 'number') S.crowd = clamp(m.cr, 0, 100);
    var li = lead(), i = m.i | 0, ask = false;
    if (i === li && m.r && m.r !== S.M.tr.k) { var o = rec(m.r); N.bad++; ask = N.me === 1 && !!o && !dead(o); }
    else if (i === li) { var tc = c.currentTime - (nowS() - (num(m.t, 0) - N.off)); N.lag = (num(m.b, 0) - api.beatOf(S.M, tc)) * api.curB(); if (Math.abs(N.lag) > 0.3) { N.bad++; ask = N.me === 1; } else N.bad = 0; }
    else { N.bad++; ask = i > li; }
    if (ask && N.bad >= 3) { N.bad = 0; N.snap = true; N.snapAt = 0; }
  }
  function snapshot() {   // where the set is on this phone: the leading record, its place and the tempo ride still to come
    var c = api.ctx(), M = S.M, k, g = []; if (S.phase !== 'play' || !c || !M) { send({ k: 'sn', no: 1 }); return; }
    var t = c.currentTime, i = lead(), cur = null; for (k = 0; k < M.segs.length; k++) if (M.segs[k].t <= t) cur = M.segs[k]; cur = cur || M.segs[0];
    g.push([0, api.posOf(M, t), cur.rate]); for (k = 0; k < M.segs.length; k++) if (M.segs[k].t > t) g.push([M.segs[k].t - t, 0, M.segs[k].rate]);
    var P = api.p6.P();
    send({ k: 'sn', t: nowS(), i: i, r: M.tr.k, g: g, h: N.hour, cr: S.crowd, mid: S.midnight ? 1 : 0, p: P ? [take(P[0]), take(P[1])] : null });
  }
  function landed(m) {
    if (m.no) { N.snap = false; if (N.joining) { N.joining = false; N.peerPh = 'lobby'; check(); ui(); } return; }
    if (N.off == null || !(m.g && m.g.length)) return;
    var i = m.i | 0; if (!SEQ[i] || (S.phase !== 'play' && !N.joining)) return;
    put(i, m.r); if (!SEQ[i].tr.buf) { if (!dead(SEQ[i].tr)) { api.crate(i); N.snapAt = nowS() - 0.6; if (N.snapEnd) N.snapEnd = nowS() + 8; return; } anyRec(i); }   // the record comes out of its sleeve first; the set goes on meanwhile
    if (N.joining) { N.hour = hour(m.h); run(i); N.joining = false; N.snap = true; N.whole = true; }
    if (S.phase !== 'play' || !N.snap) return;
    jump(m); N.snap = false; N.bad = 0; N.q = null;
  }
  function hush(dk) { if (!dk || !dk.gain) return; var g = dk.gain.gain, t = api.ctx().currentTime; try { g.cancelScheduledValues(0); g.setValueAtTime(0, t + 0.03); } catch (e) {} api.stop(dk, t + 0.05); }
  function jump(m) {   // put the needle down where the other phone is
    var c = api.ctx(), i = m.i | 0; if (!SEQ[i]) return;
    var tc = c.currentTime - (nowS() - (num(m.t, 0) - N.off)), at = c.currentTime + 0.06, g = m.g, k, pos = clamp(num(g[0][1], 0), 0, SEQ[i].tr.buf ? SEQ[i].tr.buf.duration : 30), rate = num(g[0][2], 1), last = tc, rest = [];
    for (k = 1; k < g.length; k++) { var tk = tc + num(g[k][0], 0); if (tk <= at) { pos += (tk - last) * rate; last = tk; rate = num(g[k][2], rate); } else rest.push([tk, num(g[k][2], rate)]); }
    pos += (at - last) * rate;
    hush(S.A); hush(S.Bk);
    var A = api.deck(SEQ[i].tr, sideOf(i)); A.rate = clamp(rate, 0.5, 2);
    S.A = A; S.M = A; S.Bk = null; S.xf = null; S.dropped = false; S.idx = i; S.countFrom = null; if (i > (S.startIdx || 0) && !S.drops) S.drops = 1;
    api.play(A, at, Math.max(0, pos), 1); for (k = 0; k < rest.length; k++) api.setRate(A, rest[k][1], rest[k][0]);
    S.lastBeat = Math.floor(api.beatOf(A, c.currentTime - S.lat)); S.crowd = clamp(num(m.cr, 50), 0, 100);
    if (m.mid) { S.midnight = true; S.won = true; S.endAt = CFG.FIN_BEAT + 16; }
    if (m.p) { if (N.whole) api.p6.sync(N.me, take(m.p[N.me] || {})); score(m.p[other()]); } N.whole = false;
    api.crate(i); N.stats.snaps++;
  }

  /* ---------- the other DJ's record: tempo and drop ---------- */
  function partnerRate() { var r = N.rates[S.idx + 1]; if (r && S.Bk && !S.dropped && S.Bk.side !== N.me) { var P = api.LV(S.idx + 1).pitch; S.Bk.rate = clamp(r, 1 - P, 1 + P); } }
  function pending() {
    if (!N.q) return; var m = N.q.m, i = m.i | 0;
    if (S.phase !== 'play' || S.idx > i || (S.idx === i && S.dropped)) { N.q = null; return; }   // mixed already: align() puts it right
    if (S.idx < i) { if (!S.xf || nowS() - N.q.at > 9) { N.q = null; N.snap = true; N.snapAt = 0; } return; }   // still in the crossfade before
    put(i + 1, m.tk); var e = SEQ[i + 1]; if (e && !e.tr.buf) { if (nowS() - N.q.at > 6) { N.q = null; N.snap = true; N.snapAt = 0; } else if (!e.tr.dec && !e.tr.busy) api.crate(i); return; }
    N.q = null; mixIn(m);
  }
  function mixIn(m) {
    var c = api.ctx(), A = S.A, i = S.idx, nx = SEQ[i + 1]; if (!c || !A || !nx) return;
    var pb = num(m.pb, 0), when = api.timeOfBeat(A, pb), t = c.currentTime, late = t - when, P0 = api.LV(i + 1).pitch;
    if (Math.abs(late) > 6) { N.snap = true; N.snapAt = 0; return; }
    var Bk = S.Bk && !S.dropped && S.Bk.tr === nx.tr ? S.Bk : api.deck(nx.tr, 1 - A.side); S.Bk = Bk;
    var dq = clamp(m.dq | 0, -1, 2), tq = clamp(m.tq | 0, -1, 2), sync = dq < 0 || tq > 0, r0 = clamp(num(m.r, 1), 0.8, 1.25), a0 = A.rate;   // r0 may lie a little outside the fader: a close mix takes over the exact tempo
    var dur = CFG.XF_BARS * 4 * Bk.tr.B / r0, steps = 24, rT = nx.target / Bk.tr.bpm, start = Math.max(when, t + 0.012), k, f, tk, pos = clamp(num(m.o, Bk.tr.d0), 0, Bk.tr.d0 + 8 * Bk.tr.B), rate = r0, last = when;
    for (k = 1; k <= steps; k++) { tk = when + dur * k / steps; if (tk > start) break; pos += (tk - last) * rate; last = tk; rate = r0 * Math.pow(rT / r0, k / steps); }
    pos += (start - last) * rate; Bk.rate = rate;
    api.play(Bk, start, pos, 0.0001);
    S.dropped = true; S.drops++; S.lastDrop = -1;
    var u0 = clamp((start - when) / dur, 0, 0.95), cA = new Float32Array(32), cB = new Float32Array(32), left = dur * (1 - u0), u;
    for (k = 0; k < 32; k++) { u = u0 + (1 - u0) * k / 31; if (!sync) u = Math.min(1, u * CFG.XF_BARS); cA[k] = Math.cos(u * Math.PI / 2); cB[k] = Math.max(0.0001, Math.sin(u * Math.PI / 2)); }
    try { A.gain.gain.setValueCurveAtTime(cA, start, left); Bk.gain.gain.setValueCurveAtTime(cB, start, left); } catch (e) { A.gain.gain.linearRampToValueAtTime(0, when + dur); Bk.gain.gain.linearRampToValueAtTime(1, when + dur); }
    for (k = 1; k <= steps; k++) { tk = when + dur * k / steps; if (tk <= start) continue; f = Math.pow(rT / r0, k / steps); api.setRate(Bk, r0 * f, tk); api.setRate(A, a0 * f, tk); }
    S.xf = { from: when, to: when + dur }; S.M = Bk; S.lastBeat = Math.floor(api.beatOf(Bk, c.currentTime - S.lat));
    var offAt = when + dur + 0.2; setTimeout(function () { api.stop(A, Math.max(offAt, c.currentTime)); }, (when + dur - c.currentTime) * 1000 + 200);
    if (dq === 2) S.perDrops++; if (tq === 2) S.locks++;
    if (dq < 0) { S.autos++; api.crowd(-15); } else api.crowd([-10, 4, 9][dq] + [-8, 2, 6][Math.max(0, tq)]);
    api.banner(api.dropWord(dq, tq), name(other()) + ' · ' + Bk.tr.t, dq < 0 ? api.RED : PCOL[other()], 2.4);
    var sc = S.score; N.applying = true; api.emit('drop', dq, tq, when, Bk); N.applying = false; S.score = sc;   // the other modules react to the drop, but its points belong to the other phone
    score(m.p); N.stats.dropsIn++; N.stats.late.push(Math.round(late * 1000));
  }

  /* ---------- what this phone's DJ may do ---------- */
  function makeNet() {
    return { me: N.me,
      cue: function (title, bpm) { return S.Bk.side === N.me ? [T('bl_yours'), T('cue', title) + ' · ' + T('cuehint', bpm)] : [T('bl_mixes', name(other())), T('bl_tapon')]; },
      hold: function (p) { return !!S.Bk && S.Bk.side !== N.me && (live() || !!N.q) && p < api.LV().dropTo * 4 + CFG.AUTO_LATE + 3; },   // the other DJ decides; three beats later the set helps itself
      key: function (e) {
        var c = e.keyCode, a = api.p6; if (e.ctrlKey || e.metaKey || e.altKey) return false;
        if (c === 32) { e.preventDefault(); if (!e.repeat) a.tap(N.me, api.heard(e)); return true; }
        if (c === 87 || c === 83 || c === 38 || c === 40) { e.preventDefault(); a.act(N.me, 'tempo', (c === 87 || c === 38 ? 1 : -1) * (e.shiftKey ? 1 : 0.1)); return true; }
        if (c === 13 || c === 68) { e.preventDefault(); if (!e.repeat) a.act(N.me, 'drop', api.heard(e)); return true; }
        return false;
      } };
  }

  /* ---------- start, together ---------- */
  var EASY = ['help', 'tp', 'tg', 'pitch', 'off', 'decay', 'dropTo'], kept = null;
  function ease(on) {   // the last hour with the help of the first, as in "Last hour · 2 min" (11_finale), the same on both phones
    var V = CFG.LEVELS[2], E = CFG.LEVELS[0], k;
    if (on && !kept) { kept = {}; for (k = 0; k < EASY.length; k++) { kept[EASY[k]] = V[EASY[k]]; V[EASY[k]] = E[EASY[k]]; } }
    if (!on && kept) { for (k = 0; k < EASY.length; k++) V[EASY[k]] = kept[EASY[k]]; kept = null; }
  }
  function keepMode() { if (store.party) { store.party.hour = oldHour; store.party.mode = oldMode; api.save(); } }   // the next visit without a friend starts as before
  function tell() { var k; api.p6.names(N.names[0], N.names[1]); if (store.party && store.party.names) { for (k = 0; k < 2; k++) if (!N.names[k]) store.party.names[k] = ''; api.save(); } }   // no initials: DJ 1, DJ 2, not the friend of last time
  function ready() {   // the tap that also unlocks the sound of this phone
    if (N.want || !N.on) return;
    N.want = true; N.loaded = false; N.go = null; N.fitH = N.hour; tell(); api.p6.mode('b2b'); window.__ms6.sel('b2b', N.hour); keepMode(); S.net = NET = makeNet(); N.err = ''; ui(); $('msStart').click();
  }
  function check() {
    if (!N.want || !N.loaded || N.at) return;
    if (N.peerPh === 'play' && N.peerOn) { if (!N.joining && N.off != null) { N.joining = true; N.snapAt = 0; } return; }   // the set is running already
    if (N.role === 'h' && N.peerReady && N.off != null && N.pings.length >= 3) { var at = nowS() + 3.4; if (send({ k: 'go', at: at, h: N.hour, r: SEQ[S.startIdx || 0].tr.k })) schedule(at); }
  }
  function schedule(at) {
    if (N.at) return; N.at = at; var me = N; ui();
    (function wait() { if (N !== me || !N.at) return; var d = N.at - nowS(); if (d <= 0.004) { run(); return; } count.textContent = String(Math.min(3, Math.ceil(d))); setTimeout(wait, d > 0.12 ? 50 : Math.max(1, d * 1000 - 3)); })();
  }
  function run(i) {
    window.__ms6.sel('b2b', N.hour); keepMode(); var a = S.startIdx || 0; if (i == null) { put(a, N.r0); api.crate(a); anyRec(a); } N.r0 = '';
    ease(N.hour === 2); N.at = 0; view = ''; ui(); N.now = true; var g = N.go; N.go = null; if (g) g(); N.now = false;
  }

  /* ---------- the panel ---------- */
  var css = el('style');
  css.textContent = '#msL{background:rgba(3,4,12,.82)}#msL ol{list-style:none;margin:12px 0 0;padding:0;counter-reset:s;font:14.5px/1.42 Inter,sans-serif;color:rgba(255,255,255,.88)}' +
    '#msL li{counter-increment:s;display:flex;gap:12px;padding:8px 0;border-top:1px solid rgba(255,255,255,.08)}#msL li:before{content:counter(s);flex:none;width:24px;height:24px;border-radius:50%;border:1px solid #FFD36B;color:#FFD36B;font:600 12px/22px "IBM Plex Mono",monospace;text-align:center}' +
    '#msL .r{display:flex;align-items:center;gap:12px;margin:14px 0 0}#msL input{font:600 20px/1 "IBM Plex Mono",monospace;width:4.6em;text-transform:uppercase;text-align:center;padding:12px 8px;border-radius:10px;border:1px solid rgba(255,255,255,.35);background:rgba(0,0,0,.35);color:#fff}' +
    '#msL .go{width:100%;min-height:54px;font-size:15px;margin:16px 0 0}#msL .two{display:flex;gap:8px;margin:10px 0 0}#msL .two .ms-btn{flex:1;margin:0;padding:0 8px;font-size:12px}#msL #msLHave{width:7.6em;font-size:16px;letter-spacing:.12em}#msL #msLJoin{margin:0;padding:0 16px}#msL #msLCode{font-size:15px;color:#fff;letter-spacing:.12em}#msL .two{flex-wrap:wrap}#msL .bk{margin:10px 0 0;width:100%}#msL .bk,#msL .two .ghost{letter-spacing:.06em}' +
    '#msL canvas{display:block;margin:14px auto 0;border-radius:12px;background:#fff}#msL .c{text-align:center}#msL .st{font:500 13px/1.4 "IBM Plex Mono",monospace;color:#FFD36B;margin:14px 0 0;text-align:center;min-height:1.4em}' +
    '#msL .vs{display:flex;gap:10px;margin:14px 0 0}#msL .vs div{flex:1;border:1px solid;border-radius:12px;padding:12px;text-align:center;font:500 11px/1.4 "IBM Plex Mono",monospace}#msL .vs b{display:block;font:600 24px/1.2 "IBM Plex Mono",monospace;color:#fff;letter-spacing:.08em}#msL .vs .no{opacity:.4;border-style:dashed}' +
    '#msL .seg{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 0}#msL .seg button{flex:1 1 45%;min-height:46px;padding:6px;font:600 11.5px/1.2 "IBM Plex Mono",monospace;letter-spacing:.04em;text-transform:uppercase;color:#fff;background:transparent;border:1px solid rgba(255,255,255,.3);border-radius:14px}#msL .seg .on{border-color:#E4007C;background:rgba(228,0,124,.24)}#msL .seg button:disabled{opacity:.55}#msL .seg .on:disabled{opacity:1}' +
    '#msL .num{font:400 140px/1.1 "Ballet Mécanique","Chivo",sans-serif;text-align:center;color:#fff}#msL .ms-btn:disabled{opacity:.4}#msL .ms-name{font-size:clamp(28px,7.4vw,44px)}';
  document.head.appendChild(css);
  var pan = el('div', 'ms-panel'), card = el('div', 'ms-card', null, pan), count = el('div', 'num', '3'), said = ''; pan.id = 'msL'; pan.hidden = true; if (api.lang() === 'ar') card.setAttribute('dir', 'rtl'); document.body.appendChild(pan);
  pan.addEventListener('keydown', function (e) { e.stopPropagation(); });
  window.addEventListener('keydown', function (e) { if (view && !pan.contains(e.target)) { e.stopImmediatePropagation(); if (e.keyCode === 32 || e.keyCode === 13) e.preventDefault(); } }, true);   // Space must not start a set behind the invitation
  function btn(txt, cls, fn, par) { var b = el('button', 'ms-btn ' + cls, txt, par); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function iniRow() {
    var r = el('div', 'r', null, card), i = el('input'); r.appendChild(i); el('div', 'ms-k', T('bl_ini'), r); i.id = 'msLIni'; i.maxLength = 3; i.placeholder = 'ABC'; i.value = N.names[N.me]; i.setAttribute('aria-label', T('bl_ini')); i.setAttribute('autocomplete', 'off');
    i.addEventListener('input', function () { var v = clean(i.value); i.value = v; N.names[N.me] = v; store.ini11 = v; api.save(); });
  }
  function rules() { var o = el('ol', '', null, card), k; for (k = N.role === 'g' ? 2 : 1; k <= 5; k++) { var li = el('li', '', null, o); el('span', '', T('bl_s' + k), li); } }
  function ui() {
    var k, d, b;
    if (stLine) stLine.textContent = N.on && N.peerReady && S.phase === 'end' ? T('bl_again', name(other())) : '';
    pan.hidden = !view; if (!view) { said = ''; return; }
    var sig = [view, N.on, N.open, N.peerOn, N.peerReady, N.peerPh, N.met, N.want, N.loaded, !!N.at, N.err, N.hour, N.names.join(), N.code].join('|'); if (sig === said) return; said = sig;   // the page is only rebuilt when something changed
    card.innerHTML = '';
    if (N.at) { el('div', 'ms-k c', name(0) + ' × ' + name(1), card); card.appendChild(count); return; }
    if (view === 'how') {
      el('p', 'ms-k', 'Midnight Set', card); el('div', 'ms-name', N.role === 'g' ? (N.names[0] ? T('bl_inv', N.names[0]) : T('bl_inv0')) : T('bl_title'), card); el('p', 'ms-line', T('bl_lead'), card);
      iniRow(); btn(T(N.role === 'g' ? 'bl_join' : 'bl_invite'), 'go', enter, card).id = 'msLGo';
      if (N.role === 'h') {   // the invitation came as a code: a link that cannot be tapped still gets a friend in
        d = el('div', 'r', null, card); el('div', 'ms-k', T('bl_have'), d); var ci = el('input', '', null, d); ci.id = 'msLHave'; ci.maxLength = 120; ci.placeholder = '······'; ci.setAttribute('aria-label', T('bl_have')); ci.setAttribute('autocomplete', 'off'); ci.setAttribute('autocapitalize', 'characters');
        var join = function () { if (!/^[2-9A-HJ-NP-Z]{6}$/.test(ci.value)) { bad.hidden = false; ci.focus(); return; } var ini = N.names[0]; N = fresh(); N.role = 'g'; N.me = 1; N.code = ci.value; N.names[1] = ini; enter(); }, bad = el('p', 'ms-keys', T('bl_six'), card); bad.id = 'msLSix'; bad.hidden = true;
        btn(T('bl_codeb'), 'ghost', join, d).id = 'msLJoin';
        ci.addEventListener('input', function () { var v = ci.value.toUpperCase(), u = /B2B=([2-9A-HJ-NP-Z]{6})/.exec(v); bad.hidden = true; ci.value = u ? u[1] : v.replace(/[^2-9A-HJ-NP-Z]/g, '').slice(0, 6); });   // a pasted link is fine too
        ci.addEventListener('keydown', function (e) { if (e.keyCode === 13) join(); });
      }
      rules();
      btn(T('bl_back'), 'ghost bk', leave, card).id = 'msLBack'; el('p', 'ms-credit', T('bl_priv'), card); return;
    }
    var ot = name(other()), dead = !N.on;
    el('p', 'ms-k', 'Midnight Set · B2B', card);
    d = el('div', 'vs', null, card);
    for (k = 0; k < 2; k++) { var isMe = k === N.me, inn = isMe ? N.open : N.peerOn; b = el('div', inn ? '' : 'no', null, d); b.style.color = b.style.borderColor = PCOL[k]; b.appendChild(document.createTextNode('DJ ' + (k + 1) + ' · DECK ' + (k ? 'B' : 'A'))); el('b', '', N.names[k] || (inn ? 'DJ' + (k + 1) : '···'), b); b.appendChild(document.createTextNode(isMe ? T('bl_you') : (N.peerOn && N.peerReady ? '✓' : '\u00a0'))); }
    var st = N.err ? T(N.err, ot) : (!N.open ? T('bl_conn') : (!N.peerOn ? (N.met ? T('bl_gone', ot) : T('bl_wait', other() + 1)) : (N.want ? (N.loaded ? T('bl_waitr', ot) : T('bl_load2')) : (N.peerPh === 'play' ? '' : T(N.peerReady ? 'bl_isready' : 'bl_in', ot)))));
    el('p', 'st', st, card).id = 'msLSt';
    if (!dead && N.role === 'h' && !N.peerOn && N.open && !N.want) {   // the invitation
      var url = link(), q = window.MS_QR && window.MS_QR.encode(url, 'M');
      if (q) { var cv = el('canvas'), dpr = Math.min(3, window.devicePixelRatio || 1), px = Math.max(2, Math.floor(196 * dpr / (q.n + 8))); window.MS_QR.draw(cv, q, px); cv.style.width = Math.round((q.n + 8) * px / dpr) + 'px'; card.appendChild(cv); el('p', 'ms-keys c', T('bl_scan'), card); }
      d = el('div', 'two', null, card);
      if (navigator.share) btn(T('bl_send'), '', function () { try { navigator.share({ title: 'Midnight Set · B2B', text: letter() }).then(null, function () {}); } catch (e) {} }, d);
      b = btn(T('bl_copy'), navigator.share ? 'ghost' : '', function () { var me = this, ok = function () { me.textContent = T('bl_copied'); setTimeout(function () { me.textContent = T('bl_copy'); }, 1600); }; try { navigator.clipboard.writeText(url).then(ok, function () { window.prompt(T('bl_copy'), url); }); } catch (e) { window.prompt(T('bl_copy'), url); } }, d);
      btn(T('bl_mail'), 'ghost', function () { location.href = 'mailto:?subject=' + encodeURIComponent('Midnight Set · B2B') + '&body=' + encodeURIComponent(letter().replace(/\n/g, '\r\n')); }, d);
      el('p', 'ms-keys c', T('bl_code', N.code), card).id = 'msLCode';
    }
    if (!dead && N.met) {
      el('div', 'ms-k', T('bl_len'), card).style.marginTop = '16px'; d = el('div', 'seg', null, card);
      [2, 0, 1, -1].forEach(function (h) { var x = el('button', N.hour === h ? 'on' : '', h === 2 ? T('bl_h2') : (h < 0 ? T('bl_hn') : T('bl_hx', CFG.LEVELS[h].name)), d); x.type = 'button'; x.disabled = N.role === 'g' || N.want || N.peerPh === 'play'; x.addEventListener('click', function () { N.hour = h; send({ k: 'hr', h: h }); ui(); }); });
      if (N.role === 'g') el('p', 'ms-keys', T('bl_pick'), card);
    }
    if (!dead && N.met && !N.want) { b = btn(N.peerPh === 'play' && N.peerOn ? T('bl_jump') : T('bl_ready'), 'go', ready, card); b.id = 'msLReady'; b.disabled = !N.peerOn || N.err === 'bl_old'; }
    if (dead) btn(T('bl_retry'), 'go', function () { var ini = N.names[N.me]; leave(); N.names[0] = ini; view = 'how'; ui(); }, card).id = 'msLRetry';
    btn(T(dead ? 'bl_back' : 'bl_leave'), 'ghost bk', leave, card).id = 'msLBack';
    if (!dead) el('p', 'ms-credit', T('bl_s5'), card);
  }
  function enter() {   // the first request to the relay: only now, after the tap
    N.names[N.me] = clean(N.names[N.me]); if (!N.code) N.code = rnd(6, ABC); if (!N.key) N.key = rnd(24, 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'.slice(0, 32));
    N.on = true; try { localStorage.setItem(KEEP, JSON.stringify({ code: N.code, key: N.key, role: N.role })); } catch (e) {}
    setUrl(N.code); view = 'room'; connect(); ui();
  }
  function leave() {
    send({ k: 'ly' }); var w = N.ws; N.ws = null; N.on = false; if (w) { try { w.close(1000); } catch (e) {} }
    var was = N.want || S.net, had = !!N.go; ease(false); forget(); setUrl(null); N = fresh(); view = ''; S.net = NET = null; pan.hidden = true; said = '';
    if (was) { gaveUp = S.phase === 'loading' && !had; window.__ms6.sel(oldMode, oldHour); if (S.phase === 'loading' || S.phase === 'end' || S.phase === 'paused') { api.stop(S.A); api.stop(S.Bk); S.phase = 'title'; } if (S.phase === 'title') api.show('msTitle'); }
  }
  var gaveUp = false, stLine = null, chg = $('ms6Change'), nxt = $('ms6Next');
  if (nxt) { stLine = el('p', 'ms-vs'); stLine.id = 'msLAgain'; nxt.parentNode.insertBefore(stLine, nxt); }
  if (chg) chg.addEventListener('click', function () { if (N.on || S.net) { api.stop(S.A); api.stop(S.Bk); N.want = N.loaded = false; N.go = null; view = 'room'; ui(); } });

  var lv = btn(T('bl_leave'), 'ghost', leave, document.querySelector('#msPause .ms-card')); lv.addEventListener('keydown', function (e) { if (e.keyCode === 13) { e.stopPropagation(); e.preventDefault(); leave(); } }); lv.id = 'msLPause'; lv.style.display = 'none';

  /* ---------- five times a second: heartbeat, away and back, asking for the place in the set ---------- */
  var wasPh = '', k5 = 0;
  setInterval(function () {
    if (S.net ? lv.style.display : !lv.style.display) lv.style.display = S.net ? '' : 'none';
    if (!N.on) return; var t = nowS(); k5++;
    if (N.ws && N.open && k5 % 15 === 0) { try { N.ws.send('p'); } catch (e) {} if (N.peerOn) ping(); }
    if (N.ws && t - N.last > 9) redial();
    fit();
    if (N.want && !N.loaded && S.phase === 'title') { N.want = false; S.net = NET = null; N.err = 'bl_nofile'; ui(); }
    if (S.phase !== wasPh) {
      if (S.phase === 'paused') send({ k: 'aw' });
      if (wasPh === 'paused' && S.phase === 'play') { send({ k: 'bk' }); N.snap = true; N.snapAt = 0; N.snapEnd = t + 8; }
      wasPh = S.phase;
    }
    if ((N.snap || N.joining) && live() && N.off != null && t - N.snapAt > 1) { N.snapAt = t; send({ k: 'sq' }); }
    if (N.snap && N.snapEnd && t > N.snapEnd) { N.snap = false; N.snapEnd = 0; }   // nobody there to ask: this phone's place counts
  }, 200);
  document.addEventListener('visibilitychange', function () {
    if (!N.on) return;
    if (document.hidden) { if (S.phase === 'paused' || S.phase === 'play') send({ k: 'aw' }); }
    else if (nowS() - N.last > 4 || !N.open) redial(); else { try { N.ws.send('p'); } catch (e) {} N.last = Math.min(N.last, nowS() - 6.5); }   // a phone that slept: is the line still there?
  });
  window.addEventListener('pagehide', function () { if (N.ws) try { N.ws.close(1000); } catch (e) {} });

  /* ---------- plugged into the game by mods/14_b2blink.js ---------- */
  var on = {
    ready: function (g) { if (gaveUp) { gaveUp = false; if (!S.net) { S.phase = 'title'; api.show('msTitle'); return true; } } if (!N.on && S.net) { leave(); S.phase = 'title'; api.show('msTitle'); return true; } if (!N.on || !S.net) return false; if (N.now) return false; N.go = g; if (!N.want) N.fitH = N.hour; N.want = true; view = 'room'; fit(); ui(); return true; },
    start: function () { if (!S.net) return; N.want = N.loaded = N.peerReady = false; N.rates = {}; N.cu = null; N.q = null; N.bad = 0; N.snap = false; N.bt = 0; N.rateSent = 0; N.peerPh = 'play'; N.peerAway = false; if (nxt) stLine.textContent = ''; hello(true); },
    cue: function (dk) { if (S.net) { N.rateSent = 0; if (dk.side !== N.me) partnerRate(); else send({ k: 'cu', i: S.idx + 1, r: dk.tr.k }); } },
    tap: function (q, down, err, n) { if (S.net) send({ k: 'tp', i: lead(), n: n, q: q }); },
    drop: function (dq, tq, when, dk) {
      if (!S.net || N.applying || dk.side !== N.me) return;   // a deck the set mixed for an absent DJ is not news for that DJ
      N.stats.dropsOut++; send({ k: 'dr', i: S.idx, tk: dk.tr.k, pb: api.beatOf(S.A, when), o: dk.segs[0].pos, r: dk.segs[0].rate, dq: dq, tq: tq, p: mine() });
    },
    tick: function () {
      if (!S.net) return; var t = nowS(), Bk; swap(); pending(); Bk = S.Bk;
      if (Bk && !S.dropped && Bk.side === N.me && Bk.rate !== N.rateSent && t - N.rateAt > 0.1) { N.rateSent = Bk.rate; N.rateAt = t; send({ k: 'rt', i: S.idx + 1, r: Bk.rate }); }
      if (t - N.bt > 1 && S.M) { N.bt = t; var c = api.ctx(); send({ k: 'bt', i: lead(), r: S.M.tr.k, b: api.beatOf(S.M, c.currentTime), t: t, p: mine(), cr: N.me === 0 ? S.crowd : undefined }); }
    },
    endCard: function () { if (!S.net) return; N.peerPh = N.peerPh === 'play' ? 'play' : N.peerPh; send({ k: 'en', p: mine() }); hello(true); ui(); },
    pointer: function (x, y) {   // the other DJ's record: hands off
      if (!S.net || S.phase !== 'play' || y < L.py || !S.Bk || S.dropped || S.Bk.side === N.me) return false;
      if (Math.abs(x - L.drop.x) <= L.drop.w / 2 + 6 && Math.abs(y - L.drop.y) <= L.drop.h / 2 + 6) api.p6.act(N.me, 'drop', 0);
      return true;
    },
    drawPanel: function (cx) {
      if (!S.net || (S.phase !== 'play' && S.phase !== 'paused')) return; var D = L.drop, o = other(), s = '';
      cx.save(); cx.textAlign = 'center';
      var turn = S.Bk && !S.dropped ? S.Bk.side : -1, can = turn === N.me && S.A && api.beatOf(S.A, api.ctx().currentTime - S.lat) >= (CFG.DROP_FROM - 0.25) * 4;
      if (turn >= 0 && !can) {   // in place of a grey DROP: whose turn it is
        var x = D.x - D.w / 2 - 1, y = D.y - D.h / 2 - 1, w = D.w + 2, h = D.h + 2, r = h / 2, t = turn === N.me ? T('bl_yours') : (live() ? T('bl_mixes', name(o)) : 'AUTO MIX');
        cx.beginPath(); cx.moveTo(x + r, y); cx.lineTo(x + w - r, y); cx.arc(x + w - r, y + r, r, -1.5708, 1.5708); cx.lineTo(x + r, y + h); cx.arc(x + r, y + r, r, 1.5708, 4.7124); cx.closePath();
        cx.fillStyle = turn === N.me ? PCOL[turn] : '#0b0d1c'; cx.fill(); cx.strokeStyle = PCOL[turn]; cx.lineWidth = 1.5; cx.stroke();
        cx.font = '600 12px "IBM Plex Mono", monospace'; cx.textBaseline = 'middle'; cx.fillStyle = turn === N.me ? '#0b0d1c' : PCOL[turn]; cx.fillText(t, D.x, D.y + 1);
      }
      if (N.left) s = T('bl_left', name(o)); else if (!N.open) s = T('bl_off'); else if (!live()) s = T('bl_away', name(o));
      if (s) { cx.font = '500 11px "IBM Plex Mono", monospace'; cx.textBaseline = 'alphabetic'; cx.fillStyle = api.GOLD; cx.fillText(s, D.x, Math.min(api.H() - 6, D.y + D.h / 2 + (L.narrow ? 16 : 27))); }
      cx.restore();
    }
  };

  window.__msb2b = {   // for the tests
    api: api, N: function () { return N; }, relay: function (u) { RELAY = u; }, redial: redial, snapshotNow: function () { N.snap = true; N.snapAt = 0; },
    state: function () { return { view: view, on: N.on, open: N.open, peerOn: N.peerOn, live: live(), off: N.off, rtt: N.rtt, lag: N.lag, me: N.me, hour: N.hour, names: N.names.slice(), stats: N.stats, link: N.code ? link() : null, err: N.err, eased: !!kept }; }
  };
  return {
    on: on,
    open: function (code) {
      if (N.on) { view = 'room'; ui(); return; }
      var sv = null; N = fresh(); oldHour = window.__ms6.state().sel.hour; oldMode = window.__ms6.state().sel.mode; try { sv = JSON.parse(localStorage.getItem(KEEP) || 'null'); } catch (e) {}
      if (code) { N.code = code; N.role = 'g'; N.me = 1; if (sv && sv.code === code) { N.role = sv.role === 'h' ? 'h' : 'g'; N.me = N.role === 'h' ? 0 : 1; N.key = String(sv.key || ''); } }
      var dj = /[?&]b2b=[2-9A-HJ-NP-Z]{6}-([A-Z0-9]{1,3})(?![A-Z0-9])/i.exec(location.search); if (dj && N.me === 1) N.names[0] = clean(dj[1]);
      N.names[N.me] = clean(store.ini11 || store.ini || '');
      view = 'how'; if (N.key) enter(); else ui();
    }
  };
};
