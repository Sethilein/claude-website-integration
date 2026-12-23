/* schwarz-sign.js v2 · every Schwarz Arcade export carries "by Seth Schwarz" (Martin's rule, 2026-12-17).
   Inline this as the FIRST script in <head>. API: window.SchwarzSign
     .text(s)        copied/shared text: appends a credit line (JSON objects get a "signature" field instead)
     .json(obj)      returns a copy of obj with  signature: "by Seth Schwarz · ..."
     .wav(u8)        RIFF/WAVE bytes -> audio signed (violin logo cut into 16-21.5 kHz, logo tail at -80 dBFS, key code) + LIST/INFO
     .wavAsync(u8)   the same as a Promise, in slices, so long recordings never freeze the page
     .audio(chs,sr)  Float32Array channels -> signed channels (5 s longer)
     live            every AudioContext output carries the key code (set SchwarzSign.live=false or ?nosign to switch off)
     .midi(u8)       SMF bytes -> same music + copyright + text meta events in track 1
     .png(u8)        PNG bytes -> tEXt Author/Copyright/Comment/Software
     .file(name,data) picks the right one by extension (string/Uint8Array/ArrayBuffer/Blob -> same kind back; Blob -> Promise)
     .canvas(ctx,w,h) draws the small visible "by SETH SCHWARZ" mark into an image/video frame
   Safety net: navigator.clipboard.writeText, navigator.share, document.execCommand('copy') and
   window.claude.use('downloads').save are wrapped, so nothing leaves a game unsigned. Idempotent. */
(function (W) {
  'use strict';
  if (W.SchwarzSign) return;
  var BY = 'by Seth Schwarz', URL_ = 'sethschwarz.com';
  var LINE = '— ' + BY + ' · Schwarz Arcade · ' + URL_;
  var SIG = BY + ' · Schwarz Arcade · ' + URL_;
  var SIGA = BY + ' - Schwarz Arcade - ' + URL_; // ASCII for binary metadata (PNG tEXt is Latin-1)
  var YEAR = new Date().getFullYear();
  var has = function (s) { return /by seth schwarz/i.test(s); };
  var enc = function (s) { return new TextEncoder().encode(s); };
  var toU8 = function (d) { return d instanceof Uint8Array ? d : (d instanceof ArrayBuffer ? new Uint8Array(d) : (d && d.buffer instanceof ArrayBuffer ? new Uint8Array(d.buffer, d.byteOffset, d.byteLength) : null)); };
  var ascii = function (u, o, n) { var s = ''; for (var i = 0; i < n; i++) s += String.fromCharCode(u[o + i]); return s; };

  function json(o) {
    if (!o || typeof o !== 'object' || Array.isArray(o)) return o;
    if (typeof o.signature === 'string' && has(o.signature)) return o;
    var r = {}; for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) r[k] = o[k];
    r.signature = SIG; return r;
  }
  function text(s) {
    if (typeof s !== 'string' || !s || has(s)) return s;
    var t = s.trim();
    if (t.charAt(0) === '{' && t.charAt(t.length - 1) === '}') {
      try { var o = JSON.parse(t); var ind = /^\{\n( +|\t)/.exec(t); return JSON.stringify(json(o), null, ind ? ind[1] : undefined); } catch (e) { }
    }
    if (t.charAt(0) === '[' && t.charAt(t.length - 1) === ']') { try { JSON.parse(t); return s; } catch (e) { } } // bare JSON arrays stay importable
    return s.replace(/\s+$/, '') + '\n' + LINE;
  }

  function wav(d) {
    var u0 = toU8(d); if (!u0 || u0.length < 12 || ascii(u0, 0, 4) !== 'RIFF' || ascii(u0, 8, 4) !== 'WAVE') return d;
    if (wavDone(u0)) return d;
    return wavInfo(wavAudio(u0));
  }
  // 'ssgn' chunk = this file's audio already carries stencil + tail + code (decoders skip unknown chunks)
  function wavDone(u) {
    var p = 12;
    while (p + 8 <= u.length) {
      var id = ascii(u, p, 4), n = u[p + 4] | u[p + 5] << 8 | u[p + 6] << 16 | (u[p + 7] << 24 >>> 0);
      if (id === 'ssgn') return true;
      if (id === 'data') return false;
      p += 8 + n + (n & 1);
    }
    return false;
  }
  function wavInfo(u) { // LIST/INFO credits + 'ssgn' marker
    var p = 12, dataAt = -1, hasInfo = false;
    while (p + 8 <= u.length) {
      var id = ascii(u, p, 4), n = u[p + 4] | u[p + 5] << 8 | u[p + 6] << 16 | (u[p + 7] << 24 >>> 0);
      if (id === 'LIST' && ascii(u, p + 8, 4) === 'INFO' && has(new TextDecoder('latin1').decode(u.subarray(p, p + 8 + n)))) hasInfo = true;
      if (id === 'ssgn') return u;
      if (id === 'data') { dataAt = p; break; }
      p += 8 + n + (n & 1);
    }
    if (dataAt < 0) return u;
    var fields = [['INAM', 'Schwarz Arcade'], ['IART', 'Seth Schwarz'], ['ICOP', '(c) ' + YEAR + ' Seth Schwarz'], ['ICMT', SIGA], ['ISFT', 'Schwarz Arcade']];
    var parts = [], size = 4;
    fields.forEach(function (f) { var b = enc(f[1] + '\0'); var pad = b.length & 1; size += 8 + b.length + pad; parts.push([f[0], b, pad]); });
    var mk = enc('SchwarzSign D v2: stencil 3-9 s, tail 5 s, key code - ' + SIGA + '\0'), mp = mk.length & 1, ML = 8 + mk.length + mp;
    var IL = hasInfo ? 0 : 8 + size, L = new Uint8Array(IL + ML), dv = new DataView(L.buffer), o = 0;
    var put = function (s) { for (var i = 0; i < 4; i++) L[o++] = s.charCodeAt(i); };
    if (!hasInfo) {
      put('LIST'); dv.setUint32(4, size, true); o = 8; put('INFO');
      parts.forEach(function (q) { put(q[0]); dv.setUint32(o, q[1].length, true); o += 4; L.set(q[1], o); o += q[1].length + q[2]; });
    }
    put('ssgn'); dv.setUint32(o, mk.length, true); o += 4; L.set(mk, o);
    var out = new Uint8Array(u.length + L.length);
    out.set(u.subarray(0, dataAt), 0); out.set(L, dataAt); out.set(u.subarray(dataAt), dataAt + L.length);
    new DataView(out.buffer).setUint32(4, out.length - 8, true);
    return out;
  }

  function midi(d) {
    var u = toU8(d); if (!u || u.length < 22 || ascii(u, 0, 4) !== 'MThd' || ascii(u, 14, 4) !== 'MTrk') return d;
    if (has(new TextDecoder('latin1').decode(u.subarray(0, Math.min(u.length, 400))))) return d;
    var vlq = function (n) { var b = [n & 0x7f]; while ((n >>= 7)) b.unshift((n & 0x7f) | 0x80); return b; };
    var meta = function (type, s) { var b = Array.from(enc(s)); return [0, 0xff, type].concat(vlq(b.length), b); };
    var ins = meta(0x02, '(c) ' + YEAR + ' Seth Schwarz').concat(meta(0x01, SIGA));
    var len = (u[18] << 24 >>> 0) + (u[19] << 16) + (u[20] << 8) + u[21];
    var out = new Uint8Array(u.length + ins.length);
    out.set(u.subarray(0, 22), 0); out.set(ins, 22); out.set(u.subarray(22), 22 + ins.length);
    new DataView(out.buffer).setUint32(18, len + ins.length);
    return out;
  }

  var CRC = null;
  function crc32(u) {
    if (!CRC) { CRC = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; CRC[n] = c >>> 0; } }
    var x = 0xffffffff; for (var i = 0; i < u.length; i++) x = CRC[(x ^ u[i]) & 255] ^ (x >>> 8); return (x ^ 0xffffffff) >>> 0;
  }
  function png(d) {
    var u = toU8(d); if (!u || u.length < 16 || u[0] !== 0x89 || ascii(u, 1, 3) !== 'PNG') return d;
    var p = 8, iend = -1;
    while (p + 12 <= u.length) {
      var n = new DataView(u.buffer, u.byteOffset).getUint32(p), id = ascii(u, p + 4, 4);
      if (id === 'tEXt' && has(new TextDecoder('latin1').decode(u.subarray(p + 8, p + 8 + n)))) return d;
      if (id === 'IEND') { iend = p; break; }
      p += 12 + n;
    }
    if (iend < 0) return d;
    var chunks = [['Author', 'Seth Schwarz'], ['Copyright', '(c) ' + YEAR + ' Seth Schwarz'], ['Comment', SIGA], ['Software', 'Schwarz Arcade']].map(function (kv) {
      var body = new TextEncoder().encode(kv[0] + '\0' + kv[1]);
      var c = new Uint8Array(12 + body.length), dv = new DataView(c.buffer);
      dv.setUint32(0, body.length); c.set([0x74, 0x45, 0x58, 0x74], 4); c.set(body, 8);
      dv.setUint32(8 + body.length, crc32(c.subarray(4, 8 + body.length)));
      return c;
    });
    var add = chunks.reduce(function (a, c) { return a + c.length; }, 0), out = new Uint8Array(u.length + add), o = iend;
    out.set(u.subarray(0, iend), 0); chunks.forEach(function (c) { out.set(c, o); o += c.length; }); out.set(u.subarray(iend), o);
    return out;
  }

  function signBytes(name, u) {
    var ext = (/\.([a-z0-9]+)$/i.exec(name || '') || [])[1]; ext = ext ? ext.toLowerCase() : '';
    if (ext === 'wav' || ext === 'wave') return wav(u);
    if (ext === 'mid' || ext === 'midi') return midi(u);
    if (ext === 'png') return png(u);
    if (ext === 'json' || ext === 'txt' || ext === 'md' || ext === 'csv') {
      var s = new TextDecoder().decode(u), t = ext === 'csv' ? (has(s) ? s : s.replace(/\s+$/, '') + '\n# ' + SIGA + '\n') : text(s);
      return t === s ? u : enc(t);
    }
    return u;
  }
  function file(name, data) {
    if (typeof data === 'string') { var b = signBytes(name, enc(data)); return new TextDecoder().decode(b); }
    if (typeof Blob !== 'undefined' && data instanceof Blob) {
      return data.arrayBuffer().then(function (ab) { var u = new Uint8Array(ab), s = signBytes(name, u); return s === u ? data : new Blob([s], { type: data.type }); });
    }
    var u = toU8(data); if (!u) return data;
    var r = signBytes(name, u); return data instanceof ArrayBuffer && r !== u ? r.buffer : (r === u ? data : r);
  }
  function canvas(ctx, w, h, opt) {
    opt = opt || {}; var s = Math.max(9, Math.round(Math.min(w, h) * (opt.scale || 0.022)));
    ctx.save(); ctx.globalAlpha = opt.alpha || 0.55; ctx.fillStyle = opt.color || '#fff3fb';
    ctx.font = s + 'px "Cinq Noire", Chivo, Helvetica, sans-serif'; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
    ctx.fillText('BY SETH SCHWARZ', w - s * 0.8, h - s * 0.6); ctx.restore();
  }

  /* ===== v2 audio signature (Martin chose D, 2026-12-20): violin logo cut out of 16-21.5 kHz (3-9 s),
     the logo whispered at -80 dBFS in a 5 s tail, and an inaudible key code (+/-0.5 dB EQ pattern, 1.5-8 kHz,
     flipped per 92.9 ms block) that survives MP3/AAC. Live: every AudioContext's output carries the code. ===== */
  var LOGO_W = 200, LOGO_H = 390, LOGO_B64 = 'AAAAAAAAAAAAAAAA+IAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/kAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAD9///4AAAAAAAAAAAAAAAAAAAAAAAAAAAA///++AAAAAAAAAAAAAAAAAAAAAAAAAAAAP///vgAAAAAAAAAAAAAAAAAAAAAAAAAAAD7//74AAAAAAAAAAAAAAAAAAAAAAAAAAAA+/+8+AAAAAAAAAAAAAAAAAAAAAAAAAAAAPv//vgAAAAAAAAAAAAAAAAAAAAAAAAAAAD7//74AAAAAAAAAAAAAAAAAAAAAAAAAAAA+//++AAAAAAAAAAAAAAAAAAAAAAAAAAAAPv//vgAAAAAAAAAAAAAAAAAAAAAAAAAAAB7//7wAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAB///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH//8AAAAAAAAAAAAAAAAAAAAAAAAAAB4AB///AAAAAAAAAAAAAAAAAAAAAAAAAAf/gAf//wAAAAAAAAAAAAAAAAAAAAAAAAAf/roH+b8AAAAAAAAAAAAAAAAAAAAAAAAAP/7///3/AAAAAAAAAAAAAAAAAAAAAAAAAD/+///9/wAAAAAAAAAAAAAAAAAAAAAAAAA3/v///f8AAAAAAAAAAAAAAAAAAAAAAAAAN/3///3/AAAAAAAAAAAAAAAAAAAAAAAAADnz///9/wAAAAAAAAAAAAAAAAAAAAAAAAA8B7///f8AAAAAAAAAAAAAAAAAAAAAAAAAHz+gB/3/AAOAAAAAAAAAAAAAAAAAAAAAAA//AA/9/4APngAAAAAAAAAAAAAAAAAAAAAB/wAP/f+A7/+AAAAAAAAAAAAAAAAAAAAAAAAAD/3/z/v/4AAAAAAAAAAAAAAAAAAAAAAAAA/94//7/+AAAAAAAAAAAAAAAAAAAAAAAAAP/Yf/+/9gAAAAAAAAAAAAAAAAAAAAAAAAD/2f//3/YAAAAAAAAAAAAAAAAAAAAAAAAAv9n7/8/uAAAAAAAAAAAAAAAAAAAAAAAAAP/Z///wHgAAAAAAAAAAAAAAAAAAAAAAAAD/2fgC/HwAAAAAAAAAAAAAAAAAAAAAAAAA/9n4AP/4AAAAAAAAAAAAAAAAAAAAAH/AAP/Z+AB/4AAAAAAAAAAAAAAAAAAAAAH/7AD/2fgAAAAAAAAAAAAAAAAAAAAAAAAH/+///9n4AAAAAAAAAAAAAAAAAAAAAAAAD/+////Z/AAAAAAAAAAAAAAAAAAAAAAAAA//v///2fwAAAAAAAAAAAAAAAAAAAAAAAAN/7///Nn8AAAAAAAAAAAAAAAAAAAAAAAADv9///zZ/AAAAAAAAAAAAAAAAAAAAAAAAA84///82fwAAAAAAAAAAAAAAAAAAAAAAAAHge4B/Nn8AAAAAAAAAAAAAAAAAAAAAAAAA//gAfzZ/AAf4AAAAAAAAAAAAAAAAAAAAAH/4AH82fwAP/wAAAAAAAAAAAAAAAAAAAAABwAB/Nn//7/+AAAAAAAAAAAAAAAAAAAAAAAAAfzZ/////4AAAAAAAAAAAAAAAAAAAAAAAAH82f//7/+AAAAAAAAAAAAAAAAAAAAAAAAB/Nl//+//gAAAAAAAAAAAAAAAAAAAAAAAAfzZv//3+4AAAAAAAAAAAAAAAAAAAAAAAAH83Z//8feAAAAAAAAAAAAAAAAAAAAAAAAB/N2eB7wPAAAAAAAAAAAAAAAAAAAAAAAAA/zdngA//gAAAAAAAAAAAAAAAAAAAAAAAAP83Z4AP/wAAAAAAAAAAAAAAAAAAAAABwAD/N2eAA/AAAAAAAAAAAAAAAAAAAAAAf/AA/zdHgAAAAAAAAAAAAAAAAAAAAAAAAf/3AP93B4AAAAAAAAAAAAAAAAAAAAAAAAP/////dyeAAAAAAAAAAAAAAAAAAAAAAAAH/9///3cmAAAAAAAAAAAAAAAAAAAAAAAABv/f//9nIAAAAAAAAAAAAAAAAAAAAAAAAAd/n//zdwEAAAAAAAAAAAAAAAAAAAAAAAAHPz//83dlAAAAAAAAAAAAAAAAAAAAAAAAA4B///N3dwAAAAAAAAAAAAAAAAAAAAAAAAPg8ABzd3MAAAAAAAAAAAAAAAAAAAAAAAAA/vAAM3dzAAAAAAAAAAAAAAAAAAAAAAAAAD+gADd3dgAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3d3YAAAAAAAAAAAAAAAAAAAAAAAAAAAAAE3d0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3d3YAAAAAAAAAAAAAAAAAAAAAAAAAAAAAN3d2AAAAAAAAAAAAAAAAAAAAAAAAAAAAADd3dgAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3d3YAAAAAAAAAAAAAAAAAAAAAAAAAAAAAN3d2AAAAAAAAAAAAAAAAAAAAAAAAAAAAADd3dgAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3d3YAAAAAAAAAAAAAAAAAAAAAAAAAAAAAN3d2AAAAAAAAAAAAAAAAAAAAAAAAAAAAADd3cgAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3dzIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAN3cyAAAAAAAAAAAAAAAAAAAAAAAAAAAAACd3MgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAndzIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJ3cyAAAAAAAAAAAAAAAAAAAAAAAAAAAAACd3MgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmdzIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJncyAAAAAAAAAAAAAAAAAAAAAAAAAAAAACZ3MgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmdzIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJnczAAAAAAAAAAAAAAAAAAAAAAAAAAAAACZ3MwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmdzMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJnc7AAAAAAAAAAAAAAAAAAAAAAAAAAAAAGZ3OwAAAAAAAAAAAAAAAAAAAAAAAAAAAABmdzsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAbnc7AAAAAAAAAAAAAAAAAAAAAAAAAAAAAG53OwAAAAAAAAAAAAAAAAAAAAAAAAAAAABudzsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAbnc7AAAAAAAAAAAAAAAAAAAAAAAAAAAAAG53OwAAAAAAAAAAAAAAAAAAAAAAAAAAAABudzsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAbnc7AAAAAAAAAAAAAAAAAAAAAAAAAAAAAG53OwAAAAAAAAAAAAAAAAAAAAAAAAAAAABudzsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAbnc7AAAAAAAAAAAAAAAAAAAAAAAAAAAAAG53OwAAAAAAAAAAAAAAAAAAAAAAAAAAAABudzsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAbnc5AAAAAAAAAAAAAAAAAAAAAAAAAAAAAG53OQAAAAAAAAAAAAAAAAAAAAAAAAAAAABudzkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAbne5AAAAAAAAAAAAAAAAAAAAAAAAAAAAAA53uQAAAAAAAAAAAAAAAAAAAAAAAAAAAABOd7kAAAAAAAAAAAAAAAAAAAAAAAAAAAAATne5AAAAAAAAAAAAAAAAAAAAAAAAAAAAAE53uQAAAAAAAAAAAAAAAAAAAAAAAAAAAABOdzkAAAAAAAAAAAAAAAAAAAAAAAAAAAAATme5gAAAAAAAAAAAAAAAAAAAAAAAAAAAAE43uYAAAAAAAAAAAAAAAAAAAAAAAAAAAABGd7mAAAAAAAAAAAAAAAAAAAAAAAAAAAAATve5gAAAAAAAAAAAAAAAAAAAAAAAAAAAAM73uYAAAAAAAAAAAAAAAAAAAAAAAAAAAADO97mAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzve9gAAAAAAAAAAAAAAAAAAAAAAAAAAAAM73vYAAAAAAAAAAAAAAAAAAAAAAAAAAAADO972AAAAAAAAAAAAAAAAAAAAAAAAAAAAA3ve9gAAAAAAAAAAAAAAAAAAAAAAAAAAAAN73vYAAAAAAAAAAAAAAAAAAAAAAAAAAAADe972AAAAAAAAAAAAAAAAAAAAAAAAAAAAA3ve9gAAAAAAAAAAAAAAAAAAAAAAAAAAAAN73vYAAAAAAAAAAAAAAAAAAAAAAAAAAAADe972AAAAAAAAAAAAAAAAAAAAAAAAAAAAA3ve9gAAAAAAAAAAAAAAAAAAAAAAAAAAAAN73vYAAAAAAAAAAAAAAAAAAAAAAAAAAAADe972AAAAAAAAAAAAAAAAAAAAAAAAAAAAA3ve9gAAAAAAAAAAAAAAAAAAAAAAAAAAAAN73vYAAAAAAAAAAAAAAAAAAAAAAAAAAAADe97yAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3ve8gAAAAAAAAAAAAAAAAAAAAAAAAAAAAN73vIAAAAAAAAAAAAAAAAAAAAAAAAAAAACe95yAAAAAAAAAAAAAAAAAAAAAAAAAAAAAnvecgAAAAAAAAAAAAAAAAAAAAAAAAAAAAJ73nIAAAAAAAAAAAAAAAAAAAAAAAAAAAACe95yAAAAAAAAAAAAAAAAAAAAAAAAAAAAAnuecwAAAAAAAAAAAAAAAAAAAAAAAAAAAAJ7HnMAAAAAAAAAAAAAAAAAAAAAAAAAAAACc95zAAAAAAAAAAAAAAAAAAAAAAAAAAAABnPecwAAAAAAAAAAAAAAAAAAAAAAAAAAAAZz3HMAAAAAAAAAAAAAAAAAAAAAAAAAAAAGc94zAAAAAAAAAAAAAAAAAAAAAAAAAAAABnPeEwAAAAAAAAAAAAAAAAAAAAAAAAAAAAZzzlMAAAAAAAAAAAAAAAAAAAAAAAAAAAAGc957AAAAAAAAAAAAAAAAAAAAAAAAAAAABnPeeQAAAAAAAAAAAAAAAAAAAAAAAAAAAAZz3nAAAAAAAAAAAAAAAAAAAAAAAAAAAAAG895zAAAAAAAAAAAAAAAAAAAAAAAAAAAABvPeewAAAAAAAAAAAAAAAAAAAAAAAAAAAAbz3nsAAAAAAAAAAAAAAAAAAAAAAAAAAAAG8957AAAAAAAAAAAAAAAAAAAAAAAAAAAABvPeewAAAAAAAAAAAAAAAAAAAAAAAAAAAAbz3nsAAAAAAAAAAAAAAAAAAAAAAAAAAAAG8957AAAAAAAAAAAAAAAAAAAAAAAAAAAABvPeewAAAAAAAAAAAAAAAAAAAAAAAAAAAAbz3nsAAAAAAAAAAAAAAAAAAAAAAAAAAAAG8957AAAAAAAAAAAAAAAAAAAAAAAAAAAABvPeewAAAAAAAAAAAAAAAAAAAAAAAAAAAAbz3nkAAAAAAAAAAAAAAAAAAAAAAAAAAAAG8955AAAAAAAAAAAAAAAAAAAAAAAAAAAABvPeeQAAAAAAAAAAAAAAAAAAAAAAAAAAAATz3nkAAAAAAAAAAAAAAAAAAAAAAAAAAAAE8995AAAAAAAAAAAAAAAAAAAAAAAAAAAABPPfeYAAAAAAAAAAAAAAAAAAAAAAAAAAAATz33mAAAAAAAAAAAAAAAAAAAAAAAAAAAAE8995gAAAAAAAAAAAAAAAAAAAAAAAAAAADPPfeYAAAAAAAAAAAAAAAAAAAAAAAAAAAAzz33mAAAAAAAAAAAAAAAAAAAAAAAAAAAAM9995gAAAAAAAAAAAAAAAAAAAAAAAAAAADPffeYAAAAAAAAAAAAAAAAAAAAAAAAAAAAz333mAAAAAAAAAAAAAAAAAAAAAAAAAAAAM9995gAAAAAAAAAAAAAAAAAAAAAAAAAAADPffeYAAAAAAAAAAAAAAAAAAAAAAAAAAAAz333mAAAAAAAAAAAAAAAAAAAAAAAAAAAAM9999gAAAAAAAAAAAAAAAAAAAAAAAAAAADPffeYAAAAAAAAAAAAAAAAAAAAAAAAAAAA3333mAAAAAAAAAAAAAAAAAAAAAAAAAAAAN9999gAAAAAAAAAAAAAAAAAAAAAAAAAAADffffYAAAAAAAAAAAAAAAAAAAAAAAAAAAA33332AAAAAAAAAAAAAAAAAAAAAAAAAAAAN9999gAAAAAAAAAAAAAAAAAAAAAAAAAAADffffYAAAAAAAAAAAAAAAAAAAAAAAAAAAA33332AAAAAAAAAAAAAAAAAAAAAAAAAAAAN9999gAAAAAAAAAAAAAAAAAAAAAAAAAAADffffYAAAAAAAAAAAAAAAAAAAAAAAAAAAA33332AAAAAAAAAAAAAAAAAAAAAAAAAAAAN9999gAAAAAAAAAAAAAAAAAAAAAAAAAAADffffIAAAAAAAAAAAAAAAAAAAAAAAAAAAA3333yAAAAAAAAAAAAAAAAAAAAAAAAAAAAN9998gAAAAAAAAAAAAAAAAAAAAAAAAAAACffffMAAAAAAAAAAAAAAAAAAAAAAAAAAAAn33zzAAAAAAAAAAAAAAAAAAAAAAAAAAAAJ9988wAAAAAAAAAAAAAAAAAAAAAAAAAAAGfffPMAAAAAAAAAAAAAAAAAAAAAAAAAAABn33zzAAAAAAAAAAAAAAAAAAAAAAAAAAAAZ9988wAAAAAAAAAAAAAAAAAAAAAAAAAAAGfffPMAAAAAAAAAAAAAAAAAAAAAAAAAAABnn3zzAAAAAAAAAAAAAAAAAAAAAAAAAAAAZ5988wAAAAAAAAAAAAAAAAAAAAAAAAAAAGeffPMAAAAAAAAAAAAAAAAAAAAAAAAAAABnn3zzAAAAAAAAAAAAAAAAAAAAAAAAAAAAZ5988wAAAAAAAAAAAAAAAAAAAAAAAAAAAGeffPMAAAAAAAAAAAAAAAAAAAAAAAAAAABnn3z5AAAAAAAAAAAAAAAAAAAAAAAAAAAAZ5988wAAAAAAAAAAAAAAAAAAAAAAAAAAAGeffPsAAAAAAAAAAAAAAAAAAAAAAAAAAABvn3z7AAAAAAAAAAAAAAAAAAAAAAAAAAAAb588+wAAAAAAAAAAAAAAAAAAAAAAAAAAAG+ffPsAAAAAAAAAAAAAAAAAAAAAAAGAAABvn3z7AAABwAAAAAAAAAAAAAAAAAA/+AAAb598+wAAH/wAAAAAAAAAAAAAAAAA//4AAG+ffPsAAH//AAAAAAAAAAAAAAAAA/D/AABvn3z7AAD/D8AAAAAAAAAAAAAAAAfgf4AAb598+wAB/gfgAAAAAAAAAAAAAAAPwD/AAG+ffPsAA/wD8AAAAAAAAAAAAAAAH4A/4ABvn3z7AAf8AfgAAAAAAAAAAAAAAD8AP+AAb598+wAH/AD8AAAAAAAAAAAAAAB/AB/wAG+ffPmAD/gA/gAAAAAAAAAAAAAA/gB/8ABPn3z5gA7+AH8AAAAAAAAAAAAAAP4A//AAT598+YAO/wB/AAAAAAAAAAAAAAH8Af/4AM+ffPmAH/+AP4AAAAAAAAAAAAAB/AP/+ADPn3z5gB/7wD+AAAAAAAAAAAAAA/wD//gAz59++YAf/8A/wAAAAAAAAAAAAAP4B//4AM+ffvmAH//gH8AAAAAAAAAAAAAH+Af/+ADPn375gB/v4B/gAAAAAAAAAAAAB/AH//AAz59++YAfj+Af4AAAAAAAAAAAAA/wB//wAM+ffvmADt/gD/AAAAAAAAAAAAAP8Af/8ADPv375gA7v4A/wAAAAAAAAAAAAH/AD//AAz71++YAP/8AP+AAAAAAAAAAAAB/wA//gAM+/fvmAB//AD/gAAAAAAAAAAAAf4AH/4ADPv375gAd/gAf4AAAAAAAAAAAAH+AA/8AAz79+/YAD/wAH/AAAAAAAAAAAAD/gAD8AAM+/fv2AAPwAB/wAAAAAAAAAAAA74AAAAADPv379gAAAAAf8AAAAAAAAAAAAH+AAAAAA379+/YAAAAAH/AAAAAAAAAAAAH/AAAAAAN+/fv2AAAAAB/4AAAAAAAAAAAB/wAAAAADfv379gAAAAAP+AAAAAAAAAAAAf8AAAAAA379+/YAAAAAD/gAAAAAAAAAAAH/AAAAAAN+/fv2AAAAAA/4AAAAAAAAAAAB/wAAAAADfPz79gAAAAAP+AAAAAAAAAAAAf8AAAAAA378+/YAAAAAB+gAAAAAAAAAAAD/AAAAAAN+/Pv2AAAAAAfsAAAAAAAAAAAD/wAAAAADfv379gAAAAAP5AAAAAAAAAAAA/8AAAAAA379+/YAAAAAD/QAAAAAAAAAAAP+AAAAAAN+/Zv3AAAAAAf4AAAAAAAAAAAD/gAAAAADfv2b9wAAAAAH+AAAAAAAAAAAB/4AAAAAA379m/MAAAAAB3gAAAAAAAAAAAf+AAAAAAd+/bvzAAAAAAfwAAAAAAAAAAAH/gAAAAAHfv378wAAAAAH8AAAAAAAAAAAB/4AAAAABn79+/MAAAAAB4AAAAAAAAAAAAf+AAAAAAZ+/fvzAAAAAAeAAAAAAAAAAAAH/gAAAAAGfv358wAAAAAHxgAAAAAAAAAAB/4AAAAABn79+fMAAAAAB44AAAAAAAAAAAf+AAAAAAZ+/fnzAAAAAAb+AAAAAAAAAAAH/gAAAAAGfv358wAAAAAH/gAAAAAAAAAAB/4AAAAABn796fMAAAAAB/4AAAAAAAAAAAf+AAAAAAZ8/enzAAAAAAf+AAAAAAAAAAAH/gAAAAAGfP358wAAAAAH/gAAAAAAAAAAB/4AAAAABnz9+fMAAAAAB/4AAAAAAAAAAA/+AAAAAAZ8/fnzAAAAAAX/AAAAAAAAAAAP/gAAAAAGfP358wAAAAAHfwAAAAAAAAAAD/4AAAAABnz9+fsAAAAAB38AAAAAAAAAAA/+AAAAAAZ8/fn7AAAAAAf/AAAAAAAAAAAf/gAAAAAGfP35+wAAAAAH/4AAAAAAAAAAP/4AAAAABnz9+fsAAAAAB//AAAAAAAAAAH/+AAAAAAb8/fn7AAAAAAf/4AAAAAAAAAH//gAAAAAG/P35+wAAAAAH//gAAAAAAAAB//4AAAAABvz9+fsAAAAAB//wAAAAAAAAAH//AAAAAAAAAAAAAAAAAA//4AAAAAAAAAA//4AAAAAAAAAAAAAAAAAf/8AAAAAAAAAAH//AAAAAAAAAAAAAAAAAP/+AAAAAAAAAAB//4AAAAAAAAAAAAAAAAH//gAAAAAAAAAAP/+AAAAAAAAAAAAAAAAB//wAAAAAAAAAAD//AAAAAAAAAAAAAAAAAP/8AAAAAAAAAAA//gAAAAAAAAAAAAAAAAB//AAAAAAAAAAAP/wAAAAAAAAAAAAAAAAAP/wAAAAAAAAAAD/4AAAAAAAAAAAAAAAAAB/8AAAAAAAAAAA/8AAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAP/AAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAD/wAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAA/8AAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAP/AAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAD/wAAAAAAAAAAAAAAAAAA/8AAAAAAAAAAA/8AAAAAAAAAAAAAAAB+AP/AAAAAAAAAAAP/AAAAAAAAAAAAAAAAfgD/wAAAAAAAAAAD/wAAAAAAAAAAAAAAAH4A/8AAAAAAAAAAA/8AAAAAAAAAAAAAAAAYAP/AAAAAAAAAAAP/AAAAAAAAAAAAAAAAGAD/wAAAAAAAAAAH/wAAAAAAAAAAAAAAABgA/+AAAAAAAAAAB/4AAAAAAAAAAAAAAAAYAH/gAAAAAAAAAAf+AAAAAAAAAAAAAAAAGAB/4AAAAAAAAAAH9gAAAAAAAAAAAAAAABgAf+AAAAAAAAAAA/4AABgAAAAAAAAAAAAYAH/gAAAAAAAAAAf+AAH/Af//4///+P4AGAB/4AAAAAAAAAAH/gAD/4P//+P///j+ABgAf+AAAAAAAAAAB/4AB4HA4ABjAOAYOAAYAH/gAAAAAAAAAAf8AA4A4OAAYwDgGDgAGAA/4AAAAAAAAAAH/AAOAEDgAGMA4Bg4ABgAP+AAAAAAAAAAD/wADAAA4ABjAOAYOAAYAD/wAAAAAAAAAA/8AAgAAOAAAwDgCDgAGAA/8AAAAAAAAAAP/AAMAADgAAAA4AA4ABgAP/AAAAAAAAAAD/gADgAA4AAAAOAAOAAYAB/wAAAAAAAAAA/4AA4AAOAAAADgADgAGAAf8AAAAAB+AAAf+AAHAADgAAAA4AA4ABgAH/AAAHwB/wAAH/AAA8AA4AAAAOAAOAA4AB/4AAD/g/+AAB/wAAH4AOAAAADgADgAeAAP+AAD/8f/wAAf8AAAfgDv3////9////gAD/gAA//n/+AAH+AAAB+A/9/////f///YAA/4AAf/5//gAD/gAAADwPgAAADgADgAGAAH/AAH////4AA/4AAAAODwAAAA4AAYABgAB/wAB/////AAP8AAAABw4AAAAGAAOAAYAAP8AAf////gAH/AAP4AMOAAAADgADgAGAAD/gAH////4AB/gAD+ADDgAAAA4AA4ABgAAf4AB////+AAf4AA/gAw4AAAAMAAOAAYAAH+AAf/v//AAP8AADgAMOAAAABAADgAGAAA/wAH////wAD/AAA4ADDgAAMAYAA4ABgAAP8AAf///4AB/gAAGABw4AADAOAAOAAYAAB/gAH/9/4AAfwAABwAYOAAAwDgADgAGAAAP4AAf+P8AAP8AAAPAODgAAMAwAAYABgAAD/AAD/j/AAH+AAAB8PB//h/AMAAfgB+AAAf4AA/w/4AD/AAAAP/g//9/wAAAP4AfwAAD+AAf8H2AA/gAAAA/gP+//8AQAB+AH4AAAfwAH+A9wAfwAAAAAAAAAAAAOAAAAAAAAAD+AD/AH+Af4AAAAAAAAAAAADgAAAAAAAAAf4B/gA/wf8AAAAAAAAAAAAA4AAAAAAAAAB/g+wAD//8AAAAAAAB3///5+/9/gAAAAAAP//wAAP/8AAAAAAAA/////////8AAAAAAA//wAAAf4AAAAAAAAP////3v//+AAAAAAAB/gAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAP4/AD3/wAAAPgA/gAP/4AP/x/wAAAf8AAf/P4A+/+AAAL4B/+AH//wD///8AAAPHwAf/j8AHv/AAAAeA+H4A//+A/8/+AAAGAcAfAAMAA4DgA4AGAeAPADADwMAAHAAABADgPAADAAOA4AOABgOABwAwAMDAADgAAAQAAHgAAwADgGADgAACAAOAMADgwABwAAAEAABgAAMAA4BgA4AIBgABgDAAYMAAcAAAAAAAwAADAAOAYAOACAYAAcAwAGAAAOAAAAgAAMAAAwADgHADgBgGAADAMABgAAHAAAAMAAHAAAMAA4BwA4AcBgAAwDAAYAADgAAADgABgAADAAOAMAOAGAYAAMAwAGAABwAAAAcAAYAAAwADgDADgBgGAAHAMADgAA8AAAADgAMAAAMAB4AwA4AYBgABwDABwAAOAAAAADgDAAADgB+AOAfAOAYAB8AwA8AAHAAAAAA/AAA/////gDgHwH/////APv///+8AAAAAD4IAP///+4AYB8D////+wD7///XfAAAAAAHAAAADAAOAGAbAMA4AAMAwcAAA8AAAAAAA4IAAAwADgBgGwDAGAADAMHAAAOAAAAAAAGCAAAMAA4AcBsBwBgAAwDA4AAHAAAAA/gAggAADAAOAHAbAcAYAAMAwOAADgAAAAP4AMcAAAwADgAwO4GAGAADAMBwABwAAAAD8ADDAAAMAA4AMDuBgBgAAwDAMAA4AAAAAOAAw4AADAAOADA7gYAYAAMAwDAAOAAYAADgAcHAAAwADgA4M4OAGAADAMA4AHAAGAAAcAGA4AAMAA4AODGDgAgAAwDAGADgABgAAHgDgHgADAAOABhxgwAYAAMAwBwBwAA4AAA8BwA+AAwADgAccccAOAADAMAOA8AAcAAAH34AH///AA4AD+D+ANoAAwDAD8P///AAAAf8AAP//4AOAAfAfAD6AAMAwAfn///AAAAA8AAAAAAADgAAAAAAAAADAMAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAwDAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAMAwAAAAAAAAAAAAAAAAAAADgAAAAAAAAAHAMAAAAAAAAAAAAAAAAAAAD+f/////9/zz/nwAAAAAAAAAAAAAAAAAAA/n+/////f88/78AAAAAAAA';
  var logoBits = null;
  function logoAt(u, v) { // u: 0..1 left->right, v: 0..1 bottom->top ; bilinear on the 1-bit image
    if (!logoBits) { var s = atob(LOGO_B64); logoBits = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) logoBits[i] = s.charCodeAt(i); }
    var x = u * (LOGO_W - 1), y = (1 - v) * (LOGO_H - 1), x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
    var px = function (a, b) { if (a < 0 || b < 0 || a >= LOGO_W || b >= LOGO_H) return 0; var k = b * LOGO_W + a; return (logoBits[k >> 3] >> (7 - (k & 7))) & 1; };
    return (px(x0, y0) * (1 - fx) + px(x0 + 1, y0) * fx) * (1 - fy) + (px(x0, y0 + 1) * (1 - fx) + px(x0 + 1, y0 + 1) * fx) * fy;
  }
  function fft(re, im, inv) { // in place, radix 2
    var n = re.length, i, j = 0, k, m, t;
    for (i = 1; i < n; i++) { k = n >> 1; while (j & k) { j ^= k; k >>= 1; } j ^= k; if (i < j) { t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (m = 2; m <= n; m <<= 1) {
      var h = m >> 1, a = (inv ? 2 : -2) * Math.PI / m, wr = Math.cos(a), wi = Math.sin(a);
      for (i = 0; i < n; i += m) { var cr = 1, ci = 0; for (j = 0; j < h; j++) { var p = i + j, q = p + h, xr = re[q] * cr - im[q] * ci, xi = re[q] * ci + im[q] * cr; re[q] = re[p] - xr; im[q] = im[p] - xi; re[p] += xr; im[p] += xi; t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t; } }
    }
    if (inv) for (i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
  }
  function fnv(s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
  function pm(seed, n) { var x = seed || 1, out = new Float32Array(n); for (var i = 0; i < n; i++) { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; out[i] = (x & 1) ? 1 : -1; } return out; }
  var KN = 2048, KSR = 44100, KF0 = 1500, KF1 = 8000, ALPHA = 0.5, BLOCK_S = 4096 / 44100, NBLK = 64;
  var KB0 = Math.ceil(KF0 * KN / KSR), KB1 = Math.floor(KF1 * KN / KSR);
  var KEY = null, TPN = null;
  function keys() { if (!KEY) { KEY = pm(fnv('by Seth Schwarz'), KB1 - KB0 + 1); TPN = pm(fnv('Seth Schwarz time'), NBLK); } }
  var firCache = {};
  function fir(sr, sign) { // minimum-phase FIR with +/-ALPHA dB on the key bins (no added latency)
    var id = sr + ':' + sign; if (firCache[id]) return firCache[id];
    keys(); var N = 2048, re = new Float64Array(N), im = new Float64Array(N), k;
    for (k = 0; k <= N / 2; k++) { var f = k * sr / N, kb = Math.round(f * KN / KSR), g = 0; if (kb >= KB0 && kb <= KB1) g = KEY[kb - KB0] * sign * ALPHA / 20 * Math.LN10; re[k] = g; if (k > 0 && k < N / 2) re[N - k] = g; }
    fft(re, im, true); // real cepstrum
    for (k = 1; k < N / 2; k++) { re[k] *= 2; im[k] *= 2; } for (k = N / 2 + 1; k < N; k++) { re[k] = 0; im[k] = 0; }
    fft(re, im, false);
    for (k = 0; k < N; k++) { var e = Math.exp(re[k]), c = Math.cos(im[k]), s = Math.sin(im[k]); re[k] = e * c; im[k] = e * s; }
    fft(re, im, true);
    var h = new Float32Array(N); for (k = 0; k < N; k++) h[k] = re[k];
    return (firCache[id] = h);
  }
  function convolve(x, h) { // overlap-add FFT convolution, output length = x.length
    var N = 4096, L = N - h.length + 1, H = { re: new Float64Array(N), im: new Float64Array(N) }, y = new Float32Array(x.length), i, k;
    for (i = 0; i < h.length; i++) H.re[i] = h[i]; fft(H.re, H.im, false);
    var re = new Float64Array(N), im = new Float64Array(N);
    for (var p = 0; p < x.length; p += L) {
      re.fill(0); im.fill(0); for (i = 0; i < L && p + i < x.length; i++) re[i] = x[p + i];
      fft(re, im, false);
      for (k = 0; k < N; k++) { var a = re[k] * H.re[k] - im[k] * H.im[k]; im[k] = re[k] * H.im[k] + im[k] * H.re[k]; re[k] = a; }
      fft(re, im, true);
      for (i = 0; i < N && p + i < x.length; i++) y[p + i] += re[i];
    }
    return y;
  }
  function codeOffline(chs, sr, async) { // the key code on all channels: x*h+ and x*h- (two channels packed per complex FFT), crossfaded by the time pattern
    keys(); var hp = fir(sr, 1), hm = fir(sr, -1), N = 8192, L = N - hp.length + 1, k, i, c;
    var Pr = new Float64Array(N), Pi = new Float64Array(N), Mr = new Float64Array(N), Mi = new Float64Array(N);
    for (i = 0; i < hp.length; i++) { Pr[i] = hp[i]; Mr[i] = hm[i]; } fft(Pr, Pi, false); fft(Mr, Mi, false);
    var len = chs[0].length, blk = BLOCK_S * sr, rmp = 0.01 * sr, G = new Float32Array(len);
    for (i = 0; i < len; i++) {
      var t = i / blk, bi = Math.floor(t), s = TPN[bi % NBLK], d = (t - bi) * blk, w = s;
      if (d < rmp / 2) { var sp = TPN[(bi + NBLK - 1) % NBLK]; w = sp + (s - sp) * (0.5 + d / rmp); }
      else if (blk - d < rmp / 2) { var sn = TPN[(bi + 1) % NBLK]; w = s + (sn - s) * (0.5 - (blk - d) / rmp); }
      G[i] = (w + 1) / 2;
    }
    var outs = chs.map(function () { return { a: new Float32Array(len), b: new Float32Array(len) }; });
    var re = new Float64Array(N), im = new Float64Array(N), r2 = new Float64Array(N), i2 = new Float64Array(N);
    var jobs = []; for (c = 0; c < chs.length; c += 2) for (var p0 = 0; p0 < len; p0 += L) jobs.push([c, p0]);
    var step = function (j) {
      var c = jobs[j][0], p = jobs[j][1], x0 = chs[c], x1 = chs[c + 1], o0 = outs[c], o1 = outs[c + 1];
      {
        re.fill(0); im.fill(0); for (i = 0; i < L && p + i < len; i++) { re[i] = x0[p + i]; if (x1) im[i] = x1[p + i]; }
        fft(re, im, false);
        for (k = 0; k < N; k++) { r2[k] = re[k] * Mr[k] - im[k] * Mi[k]; i2[k] = re[k] * Mi[k] + im[k] * Mr[k]; var a = re[k] * Pr[k] - im[k] * Pi[k]; im[k] = re[k] * Pi[k] + im[k] * Pr[k]; re[k] = a; }
        fft(re, im, true); fft(r2, i2, true);
        for (i = 0; i < N && p + i < len; i++) { o0.a[p + i] += re[i]; o0.b[p + i] += r2[i]; if (x1) { o1.a[p + i] += im[i]; o1.b[p + i] += i2[i]; } }
      }
    };
    var finish = function () { return outs.map(function (o) { var y = new Float32Array(len); for (var q = 0; q < len; q++) y[q] = G[q] * o.a[q] + (1 - G[q]) * o.b[q]; return y; }); };
    if (!async) { for (var j = 0; j < jobs.length; j++) step(j); return finish(); }
    return new Promise(function (res) { var j = 0; (function run() { var t0 = Date.now(); while (j < jobs.length && Date.now() - t0 < 40) step(j++); if (j < jobs.length) setTimeout(run, 0); else res(finish()); })(); });
  }
  function hann(n) { var w = new Float32Array(n); for (var i = 0; i < n; i++) w[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / n); return w; }
  function stencilOffline(x, sr, t0, dur, f0, f1, depthDb) { // cut the logo out of [t0,t0+dur] x [f0,f1]
    var n = 2048, hop = 512, w = hann(n), a = Math.max(0, Math.floor((t0 - 0.1) * sr)), b = Math.min(x.length, Math.ceil((t0 + dur + 0.1) * sr) + n);
    var seg = x.subarray(a, b), out = new Float32Array(seg.length), norm = new Float32Array(seg.length), g = Math.pow(10, -depthDb / 20);
    var re = new Float64Array(n), im = new Float64Array(n), k0 = Math.ceil(f0 * n / sr), k1 = Math.min(n / 2, Math.floor(f1 * n / sr));
    for (var p = -n + hop; p < seg.length; p += hop) {
      for (var i = 0; i < n; i++) { var j = p + i; re[i] = (j >= 0 && j < seg.length) ? seg[j] * w[i] : 0; im[i] = 0; }
      fft(re, im, false);
      var tc = (a + p + n / 2) / sr, u = (tc - t0) / dur;
      if (u >= 0 && u <= 1) for (var k = k0; k <= k1; k++) { var m = 1 - logoAt(u, (k * sr / n - f0) / (f1 - f0)) * (1 - g); re[k] *= m; im[k] *= m; if (k > 0 && k < n / 2) { re[n - k] *= m; im[n - k] *= m; } }
      fft(re, im, true);
      for (i = 0; i < n; i++) { j = p + i; if (j >= 0 && j < seg.length) { out[j] += re[i] * w[i]; norm[j] += w[i] * w[i]; } }
    }
    var y = new Float32Array(x); for (i = 0; i < seg.length; i++) if (norm[i] > 1e-6) y[a + i] = out[i] / norm[i];
    // keep the untouched edges exact (crossfade 20 ms into the processed part)
    var xf = Math.floor(0.02 * sr); for (i = 0; i < xf && i < seg.length; i++) { var q = i / xf; y[a + i] = x[a + i] * (1 - q) + y[a + i] * q; y[b - 1 - i] = x[b - 1 - i] * (1 - q) + y[b - 1 - i] * q; }
    return y;
  }
  var tailCache = {};
  function tail(sr) { // 5 s: the logo painted with noise at -80 dBFS (Griffin-Lim phases so the outline stays crisp)
    if (tailCache[sr]) return tailCache[sr];
    var n = 2048, hop = 512, w = hann(n), len = Math.round(5 * sr), nf = Math.ceil(len / hop) + 4, t0 = 0.4, dur = 4.2, f0 = 1000, f1 = 16000, nb = n / 2 + 1, k, i, p, fr;
    var M = new Float32Array(nf * nb);
    for (fr = 0; fr < nf; fr++) { var u = ((fr * hop - n / 2 + n / 2) / sr - t0) / dur; if (u < 0 || u > 1) continue; for (k = 0; k < nb; k++) { var f = k * sr / n; if (f >= f0 && f <= f1) M[fr * nb + k] = logoAt(u, (f - f0) / (f1 - f0)); } }
    var seed = 12345, rnd = function () { seed ^= seed << 13; seed >>>= 0; seed ^= seed >>> 17; seed ^= seed << 5; seed >>>= 0; return seed / 4294967296; };
    var PR = new Float32Array(nf * nb), PI = new Float32Array(nf * nb); for (i = 0; i < PR.length; i++) { var ph = rnd() * 2 * Math.PI; PR[i] = Math.cos(ph); PI[i] = Math.sin(ph); }
    var re = new Float64Array(n), im = new Float64Array(n), y = new Float32Array(len + n), norm = new Float32Array(len + n);
    var istft = function () {
      y.fill(0); norm.fill(0);
      for (fr = 0; fr < nf; fr++) { p = fr * hop - n / 2; re.fill(0); im.fill(0); for (k = 0; k < nb; k++) { var mm = M[fr * nb + k]; re[k] = mm * PR[fr * nb + k]; im[k] = mm * PI[fr * nb + k]; if (k > 0 && k < n / 2) { re[n - k] = re[k]; im[n - k] = -im[k]; } }
        if (!M.subarray(fr * nb, fr * nb + nb).some(function (v) { return v > 0; })) continue;
        fft(re, im, true); for (i = 0; i < n; i++) { var j = p + i; if (j >= 0 && j < y.length) { y[j] += re[i] * w[i]; norm[j] += w[i] * w[i]; } } }
      for (i = 0; i < y.length; i++) if (norm[i] > 1e-6) y[i] /= Math.max(norm[i], 0.1);
    };
    for (var it = 0; it < 12; it++) {
      istft();
      for (fr = 0; fr < nf; fr++) { p = fr * hop - n / 2; for (i = 0; i < n; i++) { var j2 = p + i; re[i] = (j2 >= 0 && j2 < y.length) ? y[j2] * w[i] : 0; im[i] = 0; } fft(re, im, false);
        for (k = 0; k < nb; k++) { var mg = Math.hypot(re[k], im[k]) || 1; PR[fr * nb + k] = re[k] / mg; PI[fr * nb + k] = im[k] / mg; } }
    }
    istft();
    var out = y.slice(0, len), s2 = 0, c = 0; for (i = 0; i < len; i++) if (out[i] !== 0) { s2 += out[i] * out[i]; c++; }
    var gain = Math.pow(10, -80 / 20) / Math.sqrt(s2 / Math.max(c, 1) || 1); for (i = 0; i < len; i++) out[i] *= gain;
    return (tailCache[sr] = out);
  }
  // full D signature for float channels: returns new channels (5 s longer)
  function signChannels(chs, sr, async) {
    var T = tail(sr), dur = chs[0].length / sr, f1 = Math.min(21500, sr / 2 - 300);
    var st = chs.map(function (x) { return dur >= 10 ? stencilOffline(x, sr, 3, 6, 16000, f1, 40) : dur >= 4 ? stencilOffline(x, sr, (dur - 3) / 2, 3, 16000, f1, 40) : x; });
    var add = function (cs) { return cs.map(function (x) { var y = new Float32Array(x.length + T.length); y.set(x, 0); y.set(T, x.length); return y; }); };
    return async ? codeOffline(st, sr, true).then(add) : add(codeOffline(st, sr));
  }
  /* ---- WAV PCM/float in and out, for the audio signature ---- */
  function wavDecode(u) {
    var dv = new DataView(u.buffer, u.byteOffset, u.byteLength), p = 12, fmt = null, data = null;
    while (p + 8 <= u.length) { var id = ascii(u, p, 4), n = dv.getUint32(p + 4, true); if (id === 'fmt ') { fmt = { tag: dv.getUint16(p + 8, true), ch: dv.getUint16(p + 10, true), sr: dv.getUint32(p + 12, true), bits: dv.getUint16(p + 22, true) }; if (fmt.tag === 0xFFFE && n >= 26) fmt.sub = dv.getUint16(p + 32, true); } if (id === 'data') { data = { at: p + 8, n: Math.min(n, u.length - p - 8) }; break; } p += 8 + n + (n & 1); }
    if (!fmt || !data || !(fmt.tag === 1 && (fmt.bits === 16 || fmt.bits === 24) || fmt.tag === 3 && fmt.bits === 32 || fmt.tag === 0xFFFE && (fmt.sub === 1 && (fmt.bits === 16 || fmt.bits === 24 || fmt.bits === 32) || fmt.sub === 3 && fmt.bits === 32))) return null;
    var bps = fmt.bits / 8, fl = fmt.tag === 3 || (fmt.tag === 0xFFFE && fmt.sub === 3), frames = Math.floor(data.n / (bps * fmt.ch)), chs = [], c, i;
    for (c = 0; c < fmt.ch; c++) chs.push(new Float32Array(frames));
    for (i = 0; i < frames; i++) for (c = 0; c < fmt.ch; c++) {
      var o = data.at + (i * fmt.ch + c) * bps, v;
      if (fl) v = dv.getFloat32(o, true); else if (bps === 2) v = dv.getInt16(o, true) / 32768; else if (bps === 3) { v = (u[o] | u[o + 1] << 8 | u[o + 2] << 16); if (v & 0x800000) v -= 0x1000000; v /= 8388608; } else v = dv.getInt32(o, true) / 2147483648;
      chs[c][i] = v;
    }
    return { chs: chs, sr: fmt.sr, bits: fmt.bits, float: fl, head: u.subarray(0, data.at - 8), after: u.subarray(data.at + data.n + (data.n & 1)) };
  }
  function wavEncode(w, chs) {
    var ch = chs.length, frames = chs[0].length, bps = w.bits / 8, n = frames * ch * bps, out = new Uint8Array(w.head.length + 8 + n + (n & 1) + w.after.length), dv = new DataView(out.buffer);
    out.set(w.head, 0); var o = w.head.length; out.set([100, 97, 116, 97], o); dv.setUint32(o + 4, n, true); o += 8;
    for (var i = 0; i < frames; i++) for (var c = 0; c < ch; c++) {
      var v = Math.max(-1, Math.min(1, chs[c][i]));
      if (w.float) dv.setFloat32(o, v, true); else if (bps === 2) dv.setInt16(o, Math.round(v * 32767), true); else if (bps === 3) { var q = Math.round(v * 8388607); out[o] = q & 255; out[o + 1] = (q >> 8) & 255; out[o + 2] = (q >> 16) & 255; } else dv.setInt32(o, Math.round(v * 2147483647), true);
      o += bps;
    }
    o += (n & 1); out.set(w.after, o); dv.setUint32(4, out.length - 8, true);
    return out;
  }
  function wavAudioAsync(u) { var w; try { w = wavDecode(u); } catch (e) { w = null; } if (!w || w.chs[0].length < 1) return Promise.resolve(u); return signChannels(w.chs, w.sr, true).then(function (cs) { return wavEncode(w, cs); }, function () { return u; }); }
  function wavAsync(d) { // same as wav(), without freezing the page on long recordings
    var u0 = toU8(d); if (!u0 || u0.length < 12 || ascii(u0, 0, 4) !== 'RIFF' || ascii(u0, 8, 4) !== 'WAVE') return Promise.resolve(d);
    if (wavDone(u0)) return Promise.resolve(d);
    return wavAudioAsync(u0).then(function (u) { return wavInfo(u); });
  }
  function wavAudio(u) { try { var w = wavDecode(u); if (!w || w.chs[0].length < 1) return u; return wavEncode(w, signChannels(w.chs, w.sr)); } catch (e) { return u; } }

  /* ---- live: every AudioContext's output carries the key code ---- */
  function liveOn() { try { return W.SchwarzSign && W.SchwarzSign.live !== false && !/[?&]nosign\b/.test(W.location.search); } catch (e) { return true; } }
  var oc = null, od = null;
  function sigIn(ctx) {
    if (ctx._ssIn !== undefined) return ctx._ssIn;
    ctx._ssIn = null;
    try {
      var sr = ctx.sampleRate, inp = ctx.createGain(), dest = ctx.destination, mk = function (sign) {
        var cv = ctx.createConvolver(); cv.normalize = false; var h = fir(sr, sign), b = ctx.createBuffer(1, h.length, sr); b.getChannelData(0).set(h); cv.buffer = b;
        var g = ctx.createGain(); oc.call(inp, cv); oc.call(cv, g); oc.call(g, dest); return g;
      };
      keys(); var ga = mk(1), gb = mk(-1), last = -1;
      var sched = function (until) {
        var now = ctx.currentTime, b0 = Math.max(last + 1, Math.floor(now / BLOCK_S) + 1), b1 = Math.floor(until / BLOCK_S);
        for (var b = b0; b <= b1; b++) { var t = b * BLOCK_S, s = (TPN[b % NBLK] + 1) / 2; ga.gain.setTargetAtTime(s, t, 0.003); gb.gain.setTargetAtTime(1 - s, t, 0.003); last = b; }
      };
      var s0 = (TPN[Math.floor(ctx.currentTime / BLOCK_S) % NBLK] + 1) / 2; ga.gain.value = s0; gb.gain.value = 1 - s0;
      last = Math.floor(ctx.currentTime / BLOCK_S);
      if (typeof OfflineAudioContext !== 'undefined' && ctx instanceof OfflineAudioContext) sched(ctx.length / sr + 1);
      else { sched(ctx.currentTime + 4); var iv = setInterval(function () { if (ctx.state === 'closed') { clearInterval(iv); return; } sched(ctx.currentTime + 4); }, 1000); }
      ctx._ssIn = inp;
    } catch (e) { ctx._ssIn = null; }
    return ctx._ssIn;
  }
  function liveInstall() {
    var AN = W.AudioNode, AD = W.AudioDestinationNode; if (!AN || !AD || AN.prototype.connect._ss) return;
    oc = AN.prototype.connect; od = AN.prototype.disconnect;
    var nc = function (dest) {
      if (dest instanceof AD && liveOn() && this.context === dest.context) {
        var s = sigIn(this.context);
        if (s) { oc.call(this, s, arguments.length > 1 ? arguments[1] : 0, 0); return dest; }
      }
      return oc.apply(this, arguments);
    };
    var nd = function (dest) {
      if (dest instanceof AD && this.context && this.context._ssIn) { var a = Array.prototype.slice.call(arguments); a[0] = this.context._ssIn; if (a.length > 2) a[2] = 0; return od.apply(this, a); }
      return od.apply(this, arguments);
    };
    nc._ss = nd._ss = 1; AN.prototype.connect = nc; AN.prototype.disconnect = nd;
  }
  try { liveInstall(); } catch (e) { }

  var API = { BY: BY, LINE: LINE, SIG: SIG, text: text, json: json, wav: wav, midi: midi, png: png, file: file, canvas: canvas, audio: signChannels, wavAsync: wavAsync, live: true, version: 2 };
  W.SchwarzSign = API;

  /* ---- safety net ---- */
  try {
    var CB = W.Clipboard && W.Clipboard.prototype;
    if (CB && CB.writeText && !CB.writeText._ss) {
      var wt = CB.writeText; CB.writeText = function (s) { return wt.call(this, text(s)); }; CB.writeText._ss = 1;
    }
  } catch (e) { }
  try {
    var N = W.navigator;
    if (N && N.share && !N.share._ss) {
      var sh = N.share; var ns = function (data) { var d = data; if (d && typeof d === 'object') { d = {}; for (var k in data) d[k] = data[k]; if (typeof d.text === 'string') d.text = text(d.text); else if (!d.files) d.text = LINE.slice(2); } return sh.call(N, d); }; ns._ss = 1;
      try { N.share = ns; } catch (e) { }
      if (N.share !== ns) try { Object.defineProperty(N, 'share', { value: ns, configurable: true, writable: true }); } catch (e) { }
    }
  } catch (e) { }
  try {
    var D = W.document, ex = D && D.execCommand;
    if (ex && !ex._ss) {
      var nx = function (cmd) {
        if (String(cmd).toLowerCase() === 'copy') {
          var a = D.activeElement;
          if (a && (a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && /^(text|search|url)?$/i.test(a.type || ''))) && a.value && !has(a.value)) {
            try { a.value = text(a.value); a.select(); } catch (e) { }
          }
        }
        return ex.apply(D, arguments);
      };
      nx._ss = 1; D.execCommand = nx;
    }
  } catch (e) { }
  // window.claude.use('downloads').save({filename, data}) -> signed data
  try {
    var wrapDl = function (dl) {
      if (!dl || dl._ss || typeof dl.save !== 'function') return dl;
      var sv = dl.save;
      dl.save = function (o) {
        if (!o || !o.filename || o.data == null) return sv.apply(dl, arguments);
        var isWav = /\.wave?$/i.test(o.filename), r = isWav && !(typeof Blob !== 'undefined' && o.data instanceof Blob) ? wavAsync(o.data) : file(o.filename, o.data), args = Array.prototype.slice.call(arguments);
        var go = function (d) { var c = {}; for (var k in o) c[k] = o[k]; c.data = d; args[0] = c; return sv.apply(dl, args); };
        return r && typeof r.then === 'function' ? r.then(go) : go(r);
      };
      dl._ss = 1; return dl;
    };
    var hook = function (c) {
      if (!c || c._ssHooked || typeof c.use !== 'function') return;
      var use = c.use; c.use = function (name) { var p = use.apply(c, arguments); return name === 'downloads' && p && p.then ? p.then(wrapDl) : p; }; c._ssHooked = 1;
    };
    var tryHook = function () { try { hook(W.claude); } catch (e) { } };
    tryHook();
    if (W.addEventListener) { W.addEventListener('DOMContentLoaded', tryHook); W.addEventListener('load', tryHook); }
  } catch (e) { }
})(typeof window !== 'undefined' ? window : globalThis);
