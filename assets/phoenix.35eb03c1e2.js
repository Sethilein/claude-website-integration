
(function(){
"use strict";
  var coarse=!!(window.matchMedia&&window.matchMedia("(pointer:coarse)").matches);   /* item 352: phones read the buttons, not the keys */
if(window.__ssPhoenix) return;
var root=document.getElementById("phx"); if(!root) return;
var cv=document.getElementById("phxCv"), cx=cv.getContext("2d"), ov=document.getElementById("phxOv"), card=document.getElementById("phxCard"), veil=document.getElementById("phxVeil");
var calm=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);
/* juice216b */var JJ=(function(){var n=function(){},z=function(){return 0},o={on:false,moment:n,hit:n,burst:n,bow:n,update:n,draw:n,post:n,size:n,unit:n,clear:n,sx:z,sy:z};o.wake=function(){var j,k;if(o.on||!window.SSJuice||!window.SSJuice.create)return;try{j=window.SSJuice.create(cv,{calm:calm,w:360,h:640});for(k in j)o[k]=j[k]}catch(e){}};o.wake();return o})(),JJT=0;

// ---------- all settings in one place ----------
var CFG={
  W:360, H:640,                       // the game's own frame; it is scaled to the window
  zoneH:7000,                         // height of each zone (4 zones; sunrise at 4 x zoneH)
  zones:[{n:"Ash",s:"The burn · embers rise",tip:"Beat the wings on the beat. Catch the embers: they are your fire."},
         {n:"Dust",s:"White-out · seeds in the haze",tip:"Red dust devils hurt. A seed is a second life."},
         {n:"Night",s:"The moon · the cold bites",tip:"Red frost hurts. Lightning falls on the beat: leave the flicker."},
         {n:"Dawn",s:"Blue hour · red gold",tip:"Ride the wind. Dodge the shadow, then fly into the sun."}],
  g:420, lift:260, minFlap:0.30,      // gravity (px/s²), full lift (px/s), seconds before the wings can beat again
  hitMs:[40,160], liftLow:0.55,       // within 40 ms full lift, falling to 55 % at 160 ms
  beatPts:[15,120,100],               // "On the beat": 100 within 15 ms, 0 at 120 ms (as in Sweat Heartz)
  ember:10, emberE:2, hitE:25, rebornE:60, zoneBonus:1000, sunBonus:2500,
  seeds:[3500,9000,12000], crystals:[15000,18500], bows:[6000,13500],
  track:{layers:["mot1","mot2","mot3","mot4"], lead:0.5, on:0.01651, kick:0.0067, k:"leapoffaith", t:"Matter of Time · ARTEMIDES", bpm:119, /* item 351 (Martin, 13 Dec 2026: "Go 351"): Matter of Time from its stems, 16 bars from bar 33, the music grows zone by zone; Leap of Faith stays as fallback */ lbeats:64, ph:0.3422, at:4, beats:32, lm:[0.3745,0.4594,0.6966,0.8421,1.0354]},
  fMin:300, fMax:20000,               // the track opens from 300 Hz to 20 kHz on the way up
  autoDay:12                          // seconds on the sunrise card before the page turns to day
};
var GOLD="#FFD36B", DEEP="#FFB347", RED="#FF3B3B", PINK="#E4007C", GREEN="#7AFFC8";
var TOP=CFG.zoneH*4, SPB=60/CFG.track.bpm;
/* items 357 + 358 (Martin, 13 Dec 2026: "Grafik verbessern und komplexer machen", "Go357+358"): three ways to fly.
   Easy stays as gentle as before (and children can do it); Normal brings the new sky; Burn is for the ones who want more. */
var DIFF={easy:{n:"Easy",hit:0.5,bolt:0,every:0,orb:4,wind:0.5}, normal:{n:"Normal",hit:1,bolt:1,every:3,orb:2,wind:1}, burn:{n:"Burn",hit:1.4,bolt:1,every:2,orb:1,wind:1.4}};
var mode="normal"; try{ var mm=localStorage.getItem("ss-phoenix-mode"); if(DIFF[mm]) mode=mm; }catch(e){}
function D(){ return DIFF[mode]||DIFF.normal; }

// ---------- state ----------
var S={mode:"title", a:120, x:180, vy:0, camA:0, energy:100, seeds:0, crystal:0, score:0, mult:1, streak:0, flaps:0, onSum:0,
  zone:-1, banner:0, rebirths:0, lastFlap:-9, wing:1, inv:0, ash:0, started:0, objs:[], nextA:420, sun:0, end:0, auto:false, steer:0, tx:null};
var isOpen=false, raf=0, last=0, lastFocus=null, oldOverflow="", paused=false, muted=false, best=0, fakeT=0, endTimer=0;
try{ best=+localStorage.getItem("ss-phoenix-best")||0; }catch(e){}
/* item 361 (Martin, 13 Dec 2026: "Beste Liste yes"): the best score for each way to fly */
var BEST={easy:0,normal:0,burn:0}; try{ ["easy","normal","burn"].forEach(function(m){ BEST[m]=+localStorage.getItem("ss-phoenix-best-"+m)||0; }); if(!BEST.normal&&best) BEST.normal=best; }catch(e){}
function bestRow(){ return '<p class="phx-best">'+["easy","normal","burn"].map(function(m){ return '<span'+(m===mode?' class="on"':'')+'>'+DIFF[m].n+'<b>'+(BEST[m]?BEST[m].toLocaleString("en-US"):"—")+'</b></span>'; }).join("")+'</p>'; }

// ---------- sound: Seth's track as the clock (cut into a seamless eight-bar loop, as in the cabinet) ----------
var AC=null, MG=null, LP=null, FX=null, loopBuf=null, src=null, songT0=0, loading=null;
function ac(){ if(AC) return AC; var C=window.AudioContext||window.webkitAudioContext; if(!C) return null;
  AC=new C(); MG=AC.createGain(); MG.gain.value=muted?0:0.9; MG.connect(AC.destination);
  LP=AC.createBiquadFilter(); LP.type="lowpass"; LP.frequency.value=CFG.fMin; LP.Q.value=0.7; LP.connect(MG);
  FX=AC.createGain(); FX.gain.value=0.5; FX.connect(MG);
  /* item 354 (Martin, 13 Dec 2026): the wing beat grows with the game: room, then an echo in time, then chorus, then the dawn */
  try{ WB=AC.createGain(); WB.gain.value=0.5; WB.connect(MG);
    var sr=AC.sampleRate, L=Math.floor(sr*2.6), ir=AC.createBuffer(2,L,sr), c, i; for(c=0;c<2;c++){ var d=ir.getChannelData(c); for(i=0;i<L;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/L,3.2); }
    var rv=AC.createConvolver(); rv.buffer=ir; WS.rv=AC.createGain(); WS.rv.gain.value=0; WB.connect(WS.rv); WS.rv.connect(rv); rv.connect(MG);
    var dl=AC.createDelay(2), fb=AC.createGain(), dlf=AC.createBiquadFilter(); dl.delayTime.value=SPB/2; fb.gain.value=0.38; dlf.type="lowpass"; dlf.frequency.value=3200;
    WS.dl=AC.createGain(); WS.dl.gain.value=0; WB.connect(WS.dl); WS.dl.connect(dl); dl.connect(dlf); dlf.connect(fb); fb.connect(dl); dlf.connect(MG);
    WS.ch=AC.createGain(); WS.ch.gain.value=0; WB.connect(WS.ch);
    [0.012,0.019].forEach(function(t,j){ var cd=AC.createDelay(0.05), lfo=AC.createOscillator(), dep=AC.createGain(), pan=AC.createStereoPanner?AC.createStereoPanner():null; cd.delayTime.value=t; lfo.frequency.value=0.55+j*0.27; dep.gain.value=0.003; lfo.connect(dep); dep.connect(cd.delayTime); lfo.start();
      WS.ch.connect(cd); if(pan){ pan.pan.value=j?0.7:-0.7; cd.connect(pan); pan.connect(MG); } else cd.connect(MG); });
  }catch(e){ WB=null; }
  return AC; }
var WB=null, WS={}, LG=[], srcs=[], wz=-9;
function wingFx(z){ if(!AC||!WS.rv||z===wz) return; wz=z; var t=AC.currentTime, R=[0,0.28,0.32,0.36,0.75][z], D=[0,0,0.3,0.3,0.38][z], C=[0,0,0,0.42,0.45][z];   // zone 1 dry, 2 room, 3 + echo, 4 + chorus, sunrise: all of it, long
  try{ WS.rv.gain.setTargetAtTime(R,t,0.3); WS.dl.gain.setTargetAtTime(D,t,0.3); WS.ch.gain.setTargetAtTime(C,t,0.3); }catch(e){} }
function layerMix(){ if(!AC) return; var z=S.mode==="sunrise"?4:Math.max(0,S.zone), t=AC.currentTime;
  for(var i=0;i<LG.length;i++){ try{ LG[i].gain.setTargetAtTime(i===0||z>=i?1:0,t,0.45); }catch(e){} } wingFx(z); }
function shift(buf,lm){ try{ var a=buf.getChannelData(0), sr=buf.sampleRate, n=Math.min(a.length,Math.floor(1.6*sr)), ce=0, j=0, d=[], E=[0.0005,0.001,0.002,0.004,0.008], i;
  for(i=0;i<n&&j<5;i++){ ce+=a[i]*a[i]/sr; while(j<5&&ce>=E[j]){ d.push(i/sr-lm[j]); j++; } }
  if(d.length<3) return 0; d.sort(function(x,y){return x-y;}); var md=d[d.length>>1]; return Math.abs(md)<0.08?md:0; }catch(e){ return 0; } }
function load(){ if(loading) return loading; var a=ac(); var T=CFG.track;
  if(!a||!window.fetch||location.protocol==="file:") return (loading=Promise.resolve(null));
  if(T.layers&&window.Promise&&Promise.all){
    loading=Promise.all(T.layers.map(function(k){ return fetch("audio/"+k+".mp3").then(function(r){ if(!r.ok) throw 0; return r.arrayBuffer(); })
      .then(function(ab){ return new Promise(function(ok,no){ a.decodeAudioData(ab,ok,no); }); }); }))
    .then(function(bs){ var sr=bs[0].sampleRate, x0=bs[0].getChannelData(0), hop=32, lo=Math.round((T.lead-0.08)*sr), hi=Math.round((T.lead+0.08)*sr), pe=-1, best=-1, bi=lo, i, j;
      for(i=lo;i<hi;i+=hop){ var e=0; for(j=i;j<i+hop;j++) e+=x0[j]*x0[j]; if(pe>=0&&e-pe>best){ best=e-pe; bi=i; } pe=e; }
      var dlt=bi/sr-T.lead-T.on; if(Math.abs(dlt)>0.07) dlt=0;
      var s0=Math.round((T.lead+dlt)*sr), n=Math.round(T.lbeats*SPB*sr), xf=Math.round(0.016*sr), out=[];
      bs.forEach(function(b){ var o=a.createBuffer(b.numberOfChannels,n,sr), ch;
        for(ch=0;ch<b.numberOfChannels;ch++){ var x=b.getChannelData(ch), q=o.getChannelData(ch); q.set(x.subarray(s0,s0+n)); for(i=0;i<xf;i++){ var w=i/xf; q[n-xf+i]=q[n-xf+i]*(1-w)+x[s0-xf+i]*w; } }
        out.push(o); });
      loopBuf={L:out,lead:T.kick}; return loopBuf; })
    .catch(function(){ T.layers=null; T.bpm=123; SPB=60/123; loading=null; return load(); });
    return loading; }
  loading=fetch("audio/"+T.k+".mp3").then(function(r){ if(!r.ok) throw 0; return r.arrayBuffer(); })
    .then(function(ab){ return new Promise(function(ok,no){ a.decodeAudioData(ab,ok,no); }); })
    .then(function(buf){ var sr=buf.sampleRate, ph=T.ph+shift(buf,T.lm), lead=0.016, xf=Math.round(0.016*sr),
      s0=Math.round((ph+T.at*SPB-lead)*sr), n=Math.round(T.beats*SPB*sr); if(s0-xf<0||s0+n>buf.length) return null;
      var out=a.createBuffer(buf.numberOfChannels,n,sr), ch, i;
      for(ch=0;ch<buf.numberOfChannels;ch++){ var x=buf.getChannelData(ch), o=out.getChannelData(ch); o.set(x.subarray(s0,s0+n));
        for(i=0;i<xf;i++){ var w=i/xf; o[n-xf+i]=o[n-xf+i]*(1-w)+x[s0-xf+i]*w; } }
      loopBuf={b:out,lead:lead}; return loopBuf; })
    .catch(function(){ return null; });
  return loading; }
function play(){ var a=ac(); if(!a) return; stopSrc(); try{ a.resume(); }catch(e){}
  if(!loopBuf){ songT0=a.currentTime; return; }
  if(loopBuf.L){ var t0=a.currentTime+0.08; LG=[]; loopBuf.L.forEach(function(b,i){ var s1=a.createBufferSource(), g=a.createGain(); s1.buffer=b; s1.loop=true; g.gain.value=i===0?1:0; s1.connect(g); g.connect(LP); s1.start(t0); srcs.push(s1); LG.push(g); });
    songT0=t0+loopBuf.lead; wz=-9; layerMix(); return; }
  src=a.createBufferSource(); src.buffer=loopBuf.b; src.loop=true; src.connect(LP);
  var t=a.currentTime+0.06; src.start(t); songT0=t+loopBuf.lead; }
function stopSrc(){ while(srcs.length){ var q=srcs.pop(); try{ q.stop(); }catch(e){} try{ q.disconnect(); }catch(e){} } LG=[]; if(src){ try{ src.stop(); }catch(e){} try{ src.disconnect(); }catch(e){} src=null; } }
function clock(){ return AC?AC.currentTime:fakeT; }
function beatPos(){ var lat=AC?(AC.outputLatency||AC.baseLatency||0):0; return (clock()-songT0-lat)/SPB; }
function tone(f,d,v,type,t0){ if(!AC||muted) return; var t=(t0||AC.currentTime), o=AC.createOscillator(), g=AC.createGain();
  o.type=type||"triangle"; o.frequency.value=f; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+0.01); g.gain.exponentialRampToValueAtTime(0.0008,t+d);
  o.connect(g); g.connect(FX); o.start(t); o.stop(t+d+0.05); }
var noiseBuf=null;
function swish(f,d,v,w){ if(!AC||muted) return; if(!noiseBuf){ var n=AC.sampleRate*0.4|0, b=AC.createBuffer(1,n,AC.sampleRate), x=b.getChannelData(0); for(var i=0;i<n;i++) x[i]=Math.random()*2-1; noiseBuf=b; }
  var s=AC.createBufferSource(), bp=AC.createBiquadFilter(), g=AC.createGain(), t=AC.currentTime; s.buffer=noiseBuf; bp.type="bandpass"; bp.frequency.value=f; bp.Q.value=1.2;
  g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(0.0008,t+d); s.connect(bp); bp.connect(g); g.connect(w&&WB?WB:FX); s.start(t); s.stop(t+d+0.05); }
var SCALE=[0,2,4,7,9]; function note(i){ var o=Math.floor(i/5), k=((i%5)+5)%5; return 369.99*Math.pow(2,(SCALE[k]+12*o)/12); }   /* item 351: F sharp major pentatonic, the key of Matter of Time */   // C major from C5: nothing under 300 Hz
function setFilter(){ if(!LP||!AC) return; var k=Math.max(0,Math.min(1,S.a/TOP)); var f=S.mode==="title"?CFG.fMin:CFG.fMin*Math.pow(CFG.fMax/CFG.fMin,k);
  try{ LP.frequency.setTargetAtTime(f,AC.currentTime,0.25); }catch(e){} layerMix(); }

// ---------- the world ----------
function zoneOf(a){ return Math.max(0,Math.min(3,Math.floor(a/CFG.zoneH))); }
function rnd(a,b){ return a+Math.random()*(b-a); }
function spawn(){ // fill the sky ahead of the camera
  while(S.nextA<S.camA+CFG.H+260&&S.nextA<TOP-200){
    var a=S.nextA, z=zoneOf(a), x0=rnd(70,290), amp=rnd(20,70), ph=rnd(0,6.28), i, n=z===3?10:8;
    for(i=0;i<n;i++) S.objs.push({t:"e", a:a+i*20, x:Math.max(24,Math.min(336,x0+amp*Math.sin(ph+i*0.55))), r:5});
    var h=n*20+rnd(110,190);
    if(z===1&&Math.random()<0.75) S.objs.push({t:"devil", a:a+rnd(40,h-40), x:rnd(40,320), vx:rnd(28,55)*(Math.random()<0.5?-1:1), r:20});
    if(z===2&&Math.random()<0.7) S.objs.push({t:"cold", a:a+rnd(30,h-30), x:Math.random()<0.5?-40:400, vx:0, r:18, w:rnd(60,90)});
    if(Math.random()<0.35) S.objs.push({t:"ring", a:a+h-50, x:rnd(70,290), r:22});   // item 358: golden rings
    S.nextA+=h; }
  CFG.seeds.forEach(function(sa,i){ if(!S["sd"+i]&&sa<S.camA+CFG.H+200){ S["sd"+i]=1; S.objs.push({t:"seed", a:sa, x:rnd(60,300), r:12}); } });
  CFG.crystals.forEach(function(sa,i){ if(!S["cr"+i]&&sa<S.camA+CFG.H+200){ S["cr"+i]=1; S.objs.push({t:"crystal", a:sa, x:rnd(60,300), r:12}); } });
  CFG.bows.forEach(function(sa,i){ if(!S["bw"+i]&&sa<S.camA+CFG.H+200){ S["bw"+i]=1; S.objs.push({t:"bow", a:sa, x:rnd(60,300), r:13}); } });   /* item 112 */
  for(var j=S.objs.length-1;j>=0;j--) if(S.objs[j].a<S.camA-80||S.objs[j].dead) S.objs.splice(j,1); }
function reset(){ S.mode="play"; S.a=120; S.x=180; S.vy=0; S.camA=0; S.energy=100; S.seeds=0; S.crystal=0; S.score=0; S.mult=1; S.streak=0; S.flaps=0; S.onSum=0;
  S.zone=-1; S.banner=0; S.rebirths=0; S.lastFlap=-9; S.wing=1; S.inv=0; S.ash=0; S.objs=[]; S.nextA=420; S.sun=0; S.end=0; S.started=0; S.tx=null; S.turbo=0; S.tu=0; S.bt=0; S.bolts=[]; S.lb=-1; S.wind=0; S.windT=0; S.wb=-1; S.bossA=0; S.bossOff=0; S.ob=-1; S.rings=0; S.shk=0;
  for(var k in S) if(/^(sd|cr|bw)\d$/.test(k)) delete S[k]; S.bow=0; parts=[]; }

/* item 355 (Martin, 13 Dec 2026: "nach einem Perfect Streak bitte Turbo Flame einschalten", "1 x pro streak", "Go355"):
   eight wing beats in a row on the beat light the Turbo Flame, once per streak: two bars of fire, a faster climb,
   nothing can hurt the phoenix, and every ember counts twice. A beat off the beat ends the streak; the next streak may light it again. */
function turbo(){ S.tu=1; S.turbo=8*SPB; S.inv=Math.max(S.inv,S.turbo); JJ.moment("chain",S.x,sy(S.a)); puff(S.x,S.a,26,DEEP,150,0.9);
  if(AC&&!muted){ try{ var t=AC.currentTime, o=AC.createOscillator(), g=AC.createGain(); o.type="sawtooth"; o.frequency.setValueAtTime(note(0)/2,t); o.frequency.exponentialRampToValueAtTime(note(10),t+4*SPB);
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(0.05,t+2*SPB); g.gain.exponentialRampToValueAtTime(0.0008,t+4*SPB); o.connect(g); g.connect(WB||FX); o.start(t); o.stop(t+4*SPB+0.05);
    if(WS.rv){ WS.rv.gain.setTargetAtTime(0.85,t,0.05); wz=-9; } }catch(e){} } }
/* repair 2 (13 Dec 2026, 18:17, Martin: "kein Ton, immer noch schwierig"): an iPhone wakes sound only when the finger
   lifts (touchend, click), not when it lands. On every lift the sound is woken and a silent sample is played through it. */
function wakeAudio(){ var a=ac(); if(!a) return; try{ if(navigator.audioSession) navigator.audioSession.type="playback"; }catch(e){}
  if(a.state!=="running"){ try{ a.resume(); }catch(e){} try{ var bf=a.createBuffer(1,1,22050), so=a.createBufferSource(); so.buffer=bf; so.connect(a.destination); so.start(0); }catch(e){}
    try{ if(isOpen&&S.mode!=="title"&&!src&&!srcs.length) load().then(function(){ if(isOpen&&S.mode!=="title"&&!src&&!srcs.length) play(); }); }catch(e){} } }
["touchend","click","keydown"].forEach(function(t){ document.addEventListener(t,function(){ if(isOpen) wakeAudio(); },true); });
// ---------- input ----------
function flap(){ if(S.mode!=="play"||S.ash) return;
  /* repair (13 Dec 2026, Martin on the iPhone: "nur ein Flügelschlag, Sound aus"): if the phone kept the sound asleep, its
     clock stands still and every beat after the first was refused. Each wing beat is a touch, so it wakes the sound here,
     and the pause between two beats is measured on the page's own clock. */
  if(AC&&AC.state!=="running"){ try{ if(navigator.audioSession) navigator.audioSession.type="playback"; }catch(e){} try{ AC.resume(); }catch(e){} }
  var now=clock(), pn=(window.performance&&performance.now?performance.now():Date.now())/1000; if(pn-(S.lfP||-9)<CFG.minFlap) return; S.lfP=pn;
  var b=beatPos(), d=Math.abs(b-Math.round(b))*SPB*1000, k, live=!AC||AC.state==="running", dk=live?d:0;   // without running sound there is no beat to miss: full lift
  k=dk<=CFG.hitMs[0]?1:dk>=CFG.hitMs[1]?CFG.liftLow:1-(1-CFG.liftLow)*(dk-CFG.hitMs[0])/(CFG.hitMs[1]-CFG.hitMs[0]);
  S.vy=-CFG.lift*k; S.lastFlap=now; S.wing=0; S.started=1; S.flaps++;
  var bp=CFG.beatPts, pts=d<=bp[0]?bp[2]:d>=bp[1]?0:Math.round(bp[2]*(bp[1]-d)/(bp[1]-bp[0])); S.onSum+=pts; S.score+=pts;
  if(d<=60){ var jm=S.mult; S.streak++; S.mult=Math.min(8,1+Math.floor(S.streak/4)); JJ.moment(S.mult>jm?"chain":"pays",S.x,sy(S.a)+8); if(S.streak>=8&&!S.tu) turbo(); } else { S.streak=0; S.mult=1; S.tu=0; }
  swish(d<=60?1400:900,0.16,d<=60?0.35:0.22,1); }
function key(ev){ if(!isOpen) return; var c=ev.code;
  if(c==="Escape"){ close(); ev.preventDefault(); return; }
  if((c==="Enter"||c==="NumpadEnter")&&S.mode!=="play"){ var b=card.querySelector(".phx-pri"); if(b) b.click(); ev.preventDefault(); return; }
  if(c==="Space"||c==="ArrowUp"||c==="KeyW"){ if(!ev.repeat) flap(); ev.preventDefault(); }
  else if(c==="ArrowLeft"||c==="KeyA"){ S.steer=-1; S.tx=null; ev.preventDefault(); }
  else if(c==="ArrowRight"||c==="KeyD"){ S.steer=1; S.tx=null; ev.preventDefault(); } }
function keyUp(ev){ var c=ev.code; if((c==="ArrowLeft"||c==="KeyA")&&S.steer<0) S.steer=0; if((c==="ArrowRight"||c==="KeyD")&&S.steer>0) S.steer=0; }
var down=false;
function toX(ev){ var r=cv.getBoundingClientRect(); return (ev.clientX-r.left)/r.width*CFG.W; }
var fx0=0, px0=0;   // dragging moves the phoenix by as much as the finger moves; a tap alone does not pull it sideways
cv.addEventListener("pointerdown",function(ev){ if(S.mode!=="play") return; ev.preventDefault(); down=true; try{ cv.setPointerCapture(ev.pointerId); }catch(e){} fx0=toX(ev); px0=S.x; flap(); });
cv.addEventListener("pointermove",function(ev){ if(!down) return; var d=toX(ev)-fx0; if(Math.abs(d)>4) S.tx=px0+d*1.3; });
function up(){ down=false; S.tx=null; } cv.addEventListener("pointerup",up); cv.addEventListener("pointercancel",up);
/* item 324: the phone pad */
(function(){ var pad=document.getElementById("phxPad"); if(!pad) return;
  function lit(el,on){ el.className=el.className.replace(/\s*\bon\b/g,"")+(on?" on":""); }
  function hold(el,dir){ if(!el) return;
    el.addEventListener("pointerdown",function(ev){ ev.preventDefault(); ev.stopPropagation(); if(S.mode!=="play") return; S.steer=dir; S.tx=null; lit(el,true); try{ el.setPointerCapture(ev.pointerId); }catch(e){} });
    function off(){ if(S.steer===dir) S.steer=0; lit(el,false); }
    el.addEventListener("pointerup",off); el.addEventListener("pointercancel",off); el.addEventListener("lostpointercapture",off); }
  hold(document.getElementById("phxL"),-1); hold(document.getElementById("phxR"),1);
  /* item 352b (Martin, 13 Dec 2026: "Left right is better to be a slider actually - so you don't have to let your finger go
     from steering"): one finger rests on the slider; where it is, the phoenix flies to. The knob shows where the phoenix is. */
  var sl=document.getElementById("phxS"), kn=sl&&sl.firstChild, sd=false;
  function sx(ev){ var r=sl.getBoundingClientRect(), f=(ev.clientX-r.left-33)/Math.max(1,r.width-66); f=f<0?0:f>1?1:f; S.tx=18+f*(CFG.W-36); }
  if(sl){
    sl.addEventListener("pointerdown",function(ev){ ev.preventDefault(); ev.stopPropagation(); if(S.mode!=="play") return; sd=true; S.steer=0; sx(ev); lit(sl,true); try{ sl.setPointerCapture(ev.pointerId); }catch(e){} });
    sl.addEventListener("pointermove",function(ev){ if(sd){ ev.preventDefault(); sx(ev); } });
    var sup=function(){ if(!sd) return; sd=false; S.tx=null; lit(sl,false); };
    sl.addEventListener("pointerup",sup); sl.addEventListener("pointercancel",sup); sl.addEventListener("lostpointercapture",sup);
    (function knob(){ if(kn){ var r=sl.clientWidth, f=(S.x-18)/(CFG.W-36); f=f<0?0:f>1?1:f; kn.style.transform="translateX("+Math.round(f*(r-66))+"px)"; } window.requestAnimationFrame(knob); })();
  }
  var w=document.getElementById("phxW");
  if(w) w.addEventListener("pointerdown",function(ev){ ev.preventDefault(); ev.stopPropagation(); flap(); lit(w,true); setTimeout(function(){ lit(w,false); },120); });
  pad.addEventListener("contextmenu",function(ev){ ev.preventDefault(); });
})();

// ---------- one frame ----------
var parts=[];
function puff(x,a,n,col,sp,life){ if(calm) n=Math.ceil(n/3); for(var i=0;i<n;i++){ var t=Math.random()*6.283; parts.push({x:x,a:a,vx:Math.cos(t)*sp*Math.random(),va:Math.sin(t)*sp*Math.random(),l:life,L:life,c:col}); } }
function step(dt){
  if(S.mode!=="play"&&S.mode!=="sunrise") return;
  var cfg=CFG, z;
  if(S.mode==="sunrise"){ S.sun+=dt; S.a+=120*dt; S.camA+=120*dt; S.x+=(180-S.x)*Math.min(1,dt*1.5); if(S.sun>3.2&&!S.end){ S.end=1; endCard(true); } return; }
  if(S.ash){ S.ash-=dt; if(S.ash<=0){ S.ash=0; if(S.seeds>0) reborn(); else { S.mode="over"; endCard(false); } } return; }
  // steering
  if(S.tx!=null){ S.x+=(S.tx-S.x)*Math.min(1,dt*12); }
  else if(S.steer){ S.sh=(S.sh||0)+dt; S.x+=S.steer*Math.min(250,100+600*S.sh)*dt; }   /* item 352 (Martin, 12 Dec 2026: "go 352"): a short tap is a small, exact step; holding speeds up to full speed in 1/4 s */
  if(!S.steer) S.sh=0;
  if(S.auto) autoplay(dt);
  S.x=Math.max(18,Math.min(cfg.W-18,S.x));
  // flight
  if(S.turbo>0){ S.turbo-=dt; S.started=1; S.vy=Math.min(S.vy,-200); if(Math.random()<0.7) puff(S.x+rnd(-4,4),S.a-14,1,Math.random()<0.5?DEEP:GOLD,40,0.55); if(S.turbo<=0){ S.turbo=0; wz=-9; } }   // item 355
  if(S.started){ S.vy+=cfg.g*dt; S.a-=S.vy*dt; }
  S.wing=Math.min(1,S.wing+dt*3.2); if(S.inv>0) S.inv-=dt; if(S.bow>0) S.bow-=dt;
  S.camA=Math.max(S.camA,S.a-cfg.H*0.36);
  z=zoneOf(S.a); if(z!==S.zone){ if(S.zone>=0){ JJ.moment("drop",180,250); S.score+=cfg.zoneBonus*S.mult; tone(note(5+z*2),0.6,0.12,"sine"); puff(S.x,S.a,34,GOLD,170,1.1); } S.zone=z; S.banner=3.2; }
  if(S.banner>0) S.banner-=dt;
  if(S.a>=TOP){ JJ.moment("finale",180,280); S.mode="sunrise"; S.sun=0; S.score+=cfg.sunBonus; [0,2,4,7].forEach(function(i,j){ tone(note(5+i),1.8,0.09,"sine",AC?AC.currentTime+j*0.12:0); }); return; }
  spawn(); hazards(dt);
  // objects
  for(var i=0;i<S.objs.length;i++){ var o=S.objs[i]; if(o.dead) continue;
    if(o.t==="devil"){ o.x+=o.vx*dt; if(o.x<30||o.x>330) o.vx=-o.vx; }
    if(o.t==="cold"){ if(!o.vx) o.vx=(o.x<0?1:-1)*rnd(70,110); o.x+=o.vx*dt; if(o.x<-120||o.x>480) o.dead=1; }
    if(o.t==="ring"){ if(Math.abs(o.x-S.x)<20&&Math.abs(o.a-S.a)<10){ o.dead=1; S.rings++; S.score+=50*S.mult; S.energy=Math.min(100,S.energy+6); JJ.moment("pays",o.x,sy(o.a)); puff(o.x,o.a,16,GOLD,120,0.6); tone(note(8),0.3,0.08,"sine"); tone(note(10),0.4,0.06,"sine",AC?AC.currentTime+0.08:0); } continue; }
    if(o.t==="orb") o.a-=o.vf*dt;
    var dx=o.x-S.x, da=o.a-S.a, rr=o.t==="cold"?(Math.abs(dx)<o.w/2+10&&Math.abs(da)<12):(dx*dx+da*da<(o.r+14)*(o.r+14));
    if(!rr) continue;
    if(o.t==="e"){ o.dead=1; JJ.burst(o.x,sy(o.a),{n:6,speed:110,color:GOLD,color2:"#ffffff",life:0.4}); S.score+=cfg.ember*S.mult*(S.turbo>0?2:1); S.energy=Math.min(100,S.energy+cfg.emberE); tone(note(5+((S.flaps+i)%5)),0.18,0.05); }
    else if(o.t==="seed"){ o.dead=1; S.seeds++; JJ.moment("catch",o.x,sy(o.a)); tone(note(7),0.4,0.1,"sine"); tone(note(9),0.5,0.08,"sine",AC?AC.currentTime+0.1:0); puff(o.x,o.a,10,GOLD,60,0.6); }
    else if(o.t==="bow"){ o.dead=1; S.bow=14; JJ.moment("chain",o.x,sy(o.a)); tone(note(9),0.5,0.09,"sine"); tone(note(10),0.6,0.07,"sine",AC?AC.currentTime+0.12:0); puff(o.x,o.a,12,PINK,70,0.6); }
    else if(o.t==="bow"){ o.dead=1; S.bow=14; tone(note(9),0.5,0.09,"sine"); tone(note(10),0.6,0.07,"sine",AC?AC.currentTime+0.12:0); puff(o.x,o.a,12,PINK,70,0.6); }
    else if(o.t==="crystal"){ o.dead=1; S.crystal=1; JJ.moment("catch",o.x,sy(o.a)); tone(note(10),0.6,0.09,"sine"); puff(o.x,o.a,12,GOLD,70,0.6); }
    else if(S.inv<=0){ // devil or cold
      if(o.t==="cold"&&S.crystal){ S.crystal=0; S.inv=1; o.dead=1; JJ.moment("pays",S.x,sy(S.a)); puff(S.x,S.a,14,GOLD,90,0.5); tone(note(4),0.3,0.08); }
      else { JJ.moment("hit",S.x,sy(S.a)); S.energy-=cfg.hitE*D().hit; S.inv=1.1; S.shk=0.35; if(o.t==="orb") o.dead=1; S.streak=0; S.mult=1; swish(700,0.3,0.4); puff(S.x,S.a,10,RED,80,0.45); } } }
  // falling out of the picture, or the fire goes out
  if(S.started&&(S.a<S.camA-24||S.energy<=0)) fall();
  setFilter(); }
function fall(){ JJ.hit(0.8,"#ff3b3b"); S.ash=1.4; S.energy=0; S.started=0; S.vy=0; puff(S.x,Math.max(S.a,S.camA+20),26,"#9a9a9a",90,1.2); swish(600,0.6,0.35); }
function reborn(){ S.seeds--; S.rebirths++; S.a=Math.max(S.a,S.camA+CFG.H*0.3); S.energy=CFG.rebornE; S.inv=2; S.vy=0; S.lastFlap=-9; S.started=0;
  puff(S.x,S.a,22,DEEP,110,0.9); JJ.moment("chain",S.x,sy(S.a)); [0,2,4].forEach(function(i,j){ tone(note(5+i),0.4,0.08,"triangle",AC?AC.currentTime+j*0.09:0); }); }
// a test player: beats the wings on every beat and flies to the nearest ember ahead (for check_phoenix.py)
function autoplay(dt){ var b=beatPos(), fr=b-Math.floor(b); if(fr<0.06&&Math.floor(b)!==S.autoB){ S.autoB=Math.floor(b); flap(); }
  var best=null, bd=1e9; S.objs.forEach(function(o){ if(o.dead||o.a<S.a+10||o.a>S.a+260) return; var w=(o.t==="devil"||o.t==="cold"||o.t==="orb")?-1:1, d=o.a-S.a; if(w>0&&d<bd){ bd=d; best=o; } });
  var tx=best?best.x:180; S.objs.forEach(function(o){ if(!o.dead&&(o.t==="devil"||o.t==="cold"||o.t==="orb")&&o.a>S.a-20&&o.a<S.a+120&&Math.abs(o.x-S.x)<60) tx=o.x<S.x?Math.min(340,S.x+80):Math.max(20,S.x-80); });
  (S.bolts||[]).forEach(function(b){ if(Math.abs(b.x-S.x)<40&&S.bt<b.t1) tx=b.x<S.x?Math.min(340,b.x+70):Math.max(20,b.x-70); });
  S.x+=(tx-S.x)*Math.min(1,dt*3); }

// item 358: lightning in the night, wind at dawn, and the shadow before the sun; all on the game's own beat clock,
// which keeps counting even if a phone keeps the sound asleep
function hazards(dt){ var d=D(), z=zoneOf(S.a), bt; S.bt+=dt; bt=S.bt/SPB;
  if(S.shk>0) S.shk-=dt;
  // lightning (zone 3): a flicker for two beats, then the strike for half a beat
  if(z===2&&d.bolt&&S.started){ var bar=Math.floor(bt/4); if(bar>=S.lb){ S.lb=bar+d.every; var bx=Math.max(30,Math.min(330,S.x+rnd(-50,50))), t0=(Math.floor(bt)+2)*SPB; S.bolts.push({x:bx,t0:t0,t1:t0+0.5*SPB,hit:0}); } }
  for(var i=S.bolts.length-1;i>=0;i--){ var b=S.bolts[i];
    if(S.bt>=b.t0&&!b.hit){ b.hit=1; JJ.hit(0.25,"#ffffff"); swish(3200,0.25,0.3); }
    if(S.bt>=b.t0&&S.bt<b.t1&&Math.abs(S.x-b.x)<16&&S.inv<=0&&S.turbo<=0){ JJ.moment("hit",S.x,sy(S.a)); S.energy-=CFG.hitE*d.hit; S.inv=1.1; S.shk=0.35; S.streak=0; S.mult=1; puff(S.x,S.a,12,"#ffffff",90,0.5); }
    if(S.bt>=b.t1+0.3) S.bolts.splice(i,1); }
  // wind (zone 4): a new gust every two bars
  if(z===3){ var wb=Math.floor(bt/8); if(wb!==S.wb){ S.wb=wb; S.windT=rnd(-90,90)*d.wind; } } else S.windT=0;
  S.wind+=(S.windT-S.wind)*Math.min(1,dt*1.5); if(S.started) S.x=Math.max(18,Math.min(CFG.W-18,S.x+S.wind*dt));
  // the shadow of the night: the last 2,400 of the climb, it sweeps above and lets dark orbs fall on the beat
  var on=S.a>TOP-2400&&S.a<TOP-350; S.bossA=Math.max(0,Math.min(1,S.bossA+(on?dt:-dt)*1.2));
  if(S.bossA>0){ S.bossX=180+Math.sin(S.bt*0.9)*120; var bb=Math.floor(bt/d.orb);
    if(on&&bb!==S.ob&&S.started){ S.ob=bb; S.objs.push({t:"orb", a:S.camA+CFG.H-120, x:S.bossX, r:9, vf:rnd(150,190)}); } } }
var SMOKE=[]; for(var mi=0;mi<10;mi++) SMOKE.push([Math.random()*360,Math.random()*900,rnd(60,130),rnd(0.2,0.5)]);
var CLOUD=[]; for(var ci=0;ci<9;ci++) CLOUD.push([Math.random()*420-30,Math.random()*700,rnd(50,110),rnd(14,26)]);
function backdrop(t,k){ var c=cx, W=CFG.W, H=CFG.H, i;
  // ash: tall smoke rising slowly behind everything
  var sm=k<0.3?Math.min(1,1-(k-0.2)/0.1):0; if(k<0.2) sm=1;
  if(sm>0){ SMOKE.forEach(function(m){ var y=H-((m[1]+S.camA*0.12+(calm?0:t*0.012*m[3]))%(H+260))+130; var g=c.createRadialGradient(m[0],y,4,m[0],y,m[2]); g.addColorStop(0,"rgba(60,24,18,"+(0.35*sm)+")"); g.addColorStop(1,"rgba(60,24,18,0)"); c.fillStyle=g; c.beginPath(); c.arc(m[0],y,m[2],0,7); c.fill(); }); }
  // night: the aurora, three slow ribbons
  var au=k<0.5?0:k<0.56?(k-0.5)/0.06:k<0.76?1:Math.max(0,1-(k-0.76)/0.06);
  if(au>0&&!calm){ for(i=0;i<3;i++){ c.beginPath(); var base=90+i*46+(S.camA*0.03%60);
      for(var x=0;x<=W;x+=12){ var y=base+Math.sin(x*0.018+t*0.0006*(i+1)+i)*18; if(x===0) c.moveTo(x,y); else c.lineTo(x,y); }
      c.strokeStyle=i===1?"rgba(122,255,200,"+(0.16*au)+")":"rgba(90,200,255,"+(0.11*au)+")"; c.lineWidth=18-i*4; c.stroke(); } }
  // dawn: clouds lit from below
  var cl=k<0.78?0:Math.min(1,(k-0.78)/0.08);
  if(cl>0){ CLOUD.forEach(function(q){ var y=(q[1]+S.camA*0.18)%(H+120)-60, x=((q[0]+S.wind*0.02*t*0.001)%(W+140)+W+140)%(W+140)-70; c.globalAlpha=0.5*cl; c.fillStyle="rgba(255,190,150,.55)"; c.beginPath(); c.ellipse(x,y,q[2],q[3],0,0,7); c.fill(); c.fillStyle="rgba(255,236,210,.35)"; c.beginPath(); c.ellipse(x-q[2]*0.2,y-q[3]*0.35,q[2]*0.6,q[3]*0.5,0,0,7); c.fill(); }); c.globalAlpha=1; }
  // the beat: the sky breathes with the kick
  if(!calm&&AC&&AC.state==="running"&&S.mode==="play"){ var b=beatPos(), fr=b-Math.floor(b), pk=Math.pow(1-fr,3); var g2=c.createRadialGradient(W/2,H,20,W/2,H,H*0.9); g2.addColorStop(0,"rgba(255,170,80,"+(0.10*pk)+")"); g2.addColorStop(1,"rgba(255,170,80,0)"); c.fillStyle=g2; c.fillRect(0,0,W,H); } }
function hazardsDraw(t){ var c=cx, H=CFG.H, i;
  S.bolts&&S.bolts.forEach(function(b){ if(S.bt<b.t0){ var fl=calm?0.5:(Math.floor(t/70)%2?0.75:0.25); c.fillStyle="rgba(255,59,59,"+(0.12*fl)+")"; c.fillRect(b.x-16,0,32,H); c.strokeStyle="rgba(255,59,59,"+fl+")"; c.setLineDash([8,6]); c.lineWidth=3; c.beginPath(); c.moveTo(b.x,0); c.lineTo(b.x,H); c.stroke(); c.setLineDash([]); }
    else if(S.bt<b.t1){ c.strokeStyle="#ffffff"; c.lineWidth=4; c.shadowColor="#ff6bd0"; c.shadowBlur=calm?0:18; c.beginPath(); var x=b.x; c.moveTo(x,0); for(var y=0;y<H;y+=40){ x=b.x+(Math.random()-0.5)*18; c.lineTo(x,y+40); } c.stroke(); c.shadowBlur=0;
      c.fillStyle="rgba(255,255,255,"+(0.18*(b.t1-S.bt)/(0.5*SPB))+")"; c.fillRect(0,0,CFG.W,H); } });
  if(Math.abs(S.wind)>8&&!calm){ c.strokeStyle="rgba(255,240,220,"+Math.min(0.35,Math.abs(S.wind)/250)+")"; c.lineWidth=1; for(i=0;i<14;i++){ var yy=(i*53+t*0.05)%H, xx=((i*97+t*S.wind*0.004)%(CFG.W+60)+CFG.W+60)%(CFG.W+60)-30; c.beginPath(); c.moveTo(xx,yy); c.lineTo(xx-S.wind*0.25,yy); c.stroke(); } }
  if(S.bossA>0){ var bx=S.bossX||180, by=120+Math.sin(t*0.002)*8; c.save(); c.globalAlpha=S.bossA; var g=c.createRadialGradient(bx,by,4,bx,by,70); g.addColorStop(0,"rgba(20,8,30,.75)"); g.addColorStop(1,"rgba(20,8,30,0)"); c.fillStyle=g; c.beginPath(); c.arc(bx,by,70,0,7); c.fill();
    c.translate(bx,by); c.scale(1.7,1.7); c.fillStyle="#120818"; var fa=calm?0:Math.sin(t*0.008)*0.5; [-1,1].forEach(function(sd){ c.save(); c.scale(sd,1); c.rotate(fa); c.beginPath(); c.moveTo(3,-2); c.quadraticCurveTo(18,-14,34,-10); c.quadraticCurveTo(26,-4,30,0); c.quadraticCurveTo(20,0,24,5); c.quadraticCurveTo(12,4,3,6); c.closePath(); c.fill(); c.restore(); });
    c.beginPath(); c.ellipse(0,2,6,11,0,0,7); c.fill(); c.beginPath(); c.arc(0,-11,4.6,0,7); c.fill(); c.fillStyle=RED; c.beginPath(); c.arc(-1.6,-11.5,1,0,7); c.arc(1.6,-11.5,1,0,7); c.fill(); c.restore(); } }
// ---------- drawing ----------
var DPR=1, sc=1;
function resize(){ var w=window.innerWidth, h=window.innerHeight; sc=Math.min(w/CFG.W,h/CFG.H);
  DPR=Math.min(2,window.devicePixelRatio||1); cv.style.width=Math.round(CFG.W*sc)+"px"; cv.style.height=Math.round(CFG.H*sc)+"px";
  cv.width=Math.round(CFG.W*sc*DPR); cv.height=Math.round(CFG.H*sc*DPR); }
function sy(a){ return CFG.H-(a-S.camA)-40; }
function lerp(a,b,t){ return a+(b-a)*t; }
function hex(c){ return [parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]; }
function mix(c1,c2,t){ var a=hex(c1), b=hex(c2); return "rgb("+Math.round(lerp(a[0],b[0],t))+","+Math.round(lerp(a[1],b[1],t))+","+Math.round(lerp(a[2],b[2],t))+")"; }
var SKY=[[0,"#0c0406","#2a0d06"],[0.25,"#1a120c","#3a2616"],[0.5,"#03050c","#070b18"],[0.75,"#050a1c","#0b1638"],[0.82,"#1b2c5e","#3a3f72"],[0.9,"#4a3a6a","#c0583a"],[0.96,"#c0704a","#f0a060"],[1,"#f0a060","#f4c070"],[1.2,"#f4c070","#fbe0a0"]];   // night, then blue hour, red gold, the sun
function sky(k){ for(var i=1;i<SKY.length;i++) if(k<=SKY[i][0]){ var p=SKY[i-1], q=SKY[i], t=(k-p[0])/(q[0]-p[0]); return [mix(p[1],q[1],t),mix(p[2],q[2],t)]; } return [SKY[SKY.length-1][1],SKY[SKY.length-1][2]]; }
var STARS=[]; for(var si=0;si<70;si++) STARS.push([Math.random()*360,Math.random()*640,Math.random()*1.3+0.3,Math.random()*6]);
var HAZE=[]; for(var hi=0;hi<26;hi++) HAZE.push([Math.random()*360,Math.random()*640,rnd(30,90),rnd(8,22)]);
function draw(t){
  var c=cx, W=CFG.W, H=CFG.H, k=Math.max(0,S.camA/TOP + (S.mode==="sunrise"?S.sun/12:0)), g;
  c.setTransform(DPR*sc,0,0,DPR*sc,JJ.sx()*DPR*sc,JJ.sy()*DPR*sc);
  var col=sky(Math.min(1.2,k)); g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,col[0]); g.addColorStop(1,col[1]); c.fillStyle=g; c.fillRect(0,0,W,H);
  if(S.shk>0&&!calm) c.translate((Math.random()-0.5)*8*S.shk/0.35,(Math.random()-0.5)*8*S.shk/0.35);
  backdrop(t,k);
  // stars and the moon (night and blue hour)
  var st=k<0.42?0:k<0.5?(k-0.42)/0.08:k<0.78?1:Math.max(0,1-(k-0.78)/0.08);
  if(st>0){ c.fillStyle="#fff"; STARS.forEach(function(s){ var y=(s[1]+S.camA*0.04)%H; c.globalAlpha=st*(calm?0.7:0.45+0.35*Math.sin(t*0.002+s[3])); c.fillRect(s[0],y,s[2],s[2]); }); c.globalAlpha=1;
    if(k>0.5&&k<0.84){ var my=110+(S.camA-CFG.zoneH*2)*0.02; c.globalAlpha=st; c.fillStyle="#f3efe4"; c.beginPath(); c.arc(286,my,22,0,7); c.fill(); c.fillStyle=col[0]; c.beginPath(); c.arc(296,my-6,19,0,7); c.fill(); c.globalAlpha=1; } }
  // the dust: haze drifting sideways
  var hz=k<0.2?0:k<0.25?(k-0.2)/0.05:k<0.49?1:Math.max(0,1-(k-0.49)/0.015);
  if(hz>0){ HAZE.forEach(function(h){ var x=((h[0]+(calm?0:t*0.02*h[3]/12))%(W+120))-60, y=(h[1]+S.camA*0.3)%H; c.globalAlpha=hz*0.10; c.fillStyle="#d8b48a"; c.beginPath(); c.ellipse(x,y,h[2],h[3],0,0,7); c.fill(); }); c.globalAlpha=1; }
  // the sun at dawn
  if(k>0.84){ var sk=Math.min(1,(k-0.84)/0.16), syy=H+70-sk*H*0.52; g=c.createRadialGradient(W/2,syy,10,W/2,syy,260); g.addColorStop(0,"rgba(255,236,170,"+(0.9*sk)+")"); g.addColorStop(1,"rgba(255,180,90,0)");
    c.fillStyle=g; c.fillRect(0,0,W,H); c.fillStyle="rgba(255,244,214,"+Math.min(1,sk*1.4)+")"; c.beginPath(); c.arc(W/2,syy,44,0,7); c.fill(); }
  // the temple, burning
  if(S.camA<700) temple(t);
  // embers rising from the burn (scenery)
  if(k<0.27&&!calm&&Math.random()<0.5) parts.push({x:rnd(40,320),a:S.camA+rnd(-20,40),vx:rnd(-8,8),va:rnd(40,90),l:2.4,L:2.4,c:DEEP,s:1});
  // objects
  S.objs.forEach(function(o){ if(o.dead) return; var y=sy(o.a); if(y<-40||y>H+40) return;
    if(o.t==="e"){ var tw=calm?0.6:0.5+0.5*Math.sin(t*0.006+o.a*0.05); var eg=c.createRadialGradient(o.x,y,0,o.x,y,10); eg.addColorStop(0,"rgba(255,211,107,.55)"); eg.addColorStop(1,"rgba(255,140,50,0)"); c.fillStyle=eg; c.beginPath(); c.arc(o.x,y,10,0,7); c.fill();
      c.fillStyle=GOLD; c.beginPath(); c.moveTo(o.x,y-5); c.lineTo(o.x+3.6,y); c.lineTo(o.x,y+5); c.lineTo(o.x-3.6,y); c.closePath(); c.fill(); c.fillStyle="#fff7d6"; c.beginPath(); c.arc(o.x-0.6,y-1,1.2,0,7); c.fill();
      if(tw>0.85){ c.strokeStyle="rgba(255,247,214,"+((tw-0.85)*5)+")"; c.lineWidth=0.8; c.beginPath(); c.moveTo(o.x-7,y); c.lineTo(o.x+7,y); c.moveTo(o.x,y-8); c.lineTo(o.x,y+8); c.stroke(); } }
    else if(o.t==="seed"){ c.save(); c.translate(o.x,y); c.rotate(calm?0:Math.sin(t*0.003)*0.25); c.fillStyle=GOLD; c.beginPath(); c.moveTo(0,-12); c.bezierCurveTo(9,-4,8,8,0,11); c.bezierCurveTo(-8,8,-9,-4,0,-12); c.fill();
      c.strokeStyle="#7a4708"; c.lineWidth=1.2; c.beginPath(); c.moveTo(0,-8); c.lineTo(0,8); c.stroke(); c.restore(); }
    else if(o.t==="crystal"){ crystal(o.x,y,11,t,1); }
    else if(o.t==="ring"){ c.strokeStyle="rgba(255,211,107,.9)"; c.lineWidth=3; c.beginPath(); c.ellipse(o.x,y,22,8+(calm?0:Math.sin(t*0.004+o.x)*1.5),0,0,7); c.stroke(); c.strokeStyle="rgba(255,211,107,.25)"; c.lineWidth=8; c.stroke();
      for(var rq=0;rq<6;rq++){ var ra=(calm?0:t*0.002)+rq*1.047; c.fillStyle="#fff7d6"; c.fillRect(o.x+Math.cos(ra)*22-1,y+Math.sin(ra)*8-1,2,2); } }
    else if(o.t==="orb"){ c.fillStyle="rgba(30,10,40,.9)"; c.beginPath(); c.arc(o.x,y,9,0,7); c.fill(); c.strokeStyle=RED; c.lineWidth=1.6; c.stroke(); }
    else if(o.t==="bow"){ c.save(); c.translate(o.x,y); c.rotate(-0.7+(calm?0:Math.sin(t*0.003)*0.15)); c.fillStyle="rgba(228,0,124,.22)"; c.beginPath(); c.arc(0,0,20,0,7); c.fill(); c.strokeStyle="#f7f2e6"; c.lineWidth=1.6; c.lineCap="round"; c.beginPath(); c.moveTo(-15,0); c.lineTo(15,0); c.stroke();
      if(window.__ssLed) for(var lb=0;lb<8;lb++){ var lq=window.__ssLed(lb,8,calm?1000:0); c.globalAlpha=0.3+0.7*lq.b; c.fillStyle=(lq.c||"hsl("+lq.h+",100%,"+lq.l+"%)"); c.beginPath(); c.arc(-12+lb*3.43,0,1.2+1.3*lq.b,0,7); c.fill(); } c.restore(); }
    else if(o.t==="devil"){ var dg=c.createRadialGradient(o.x,y,2,o.x,y,30); dg.addColorStop(0,"rgba(255,59,59,.22)"); dg.addColorStop(1,"rgba(216,180,138,0)"); c.fillStyle=dg; c.beginPath(); c.arc(o.x,y,30,0,7); c.fill();
      for(var j=0;j<6;j++){ var rw=5+j*4, yy=y+16-j*6.5, wob=calm?0:Math.sin(t*0.012+j*0.9)*3; c.strokeStyle=j%2?"rgba(255,59,59,.95)":"rgba(255,120,90,.8)"; c.lineWidth=1.8-j*0.15; c.beginPath(); c.ellipse(o.x+wob,yy,rw,3+j*0.3,0,0.3,6.0); c.stroke(); }
      if(!calm) for(var dj=0;dj<6;dj++){ var an=t*0.006+dj*1.05, rr2=14+dj%3*5; c.fillStyle="rgba(216,180,138,.8)"; c.fillRect(o.x+Math.cos(an)*rr2,y-6+Math.sin(an)*4-dj*2,1.6,1.6); } }
    else if(o.t==="cold"){ c.fillStyle="rgba(255,59,59,.12)"; c.fillRect(o.x-o.w/2-6,y-10,o.w+12,20); c.strokeStyle=RED; c.lineWidth=1.8; c.beginPath(); var x0=o.x-o.w/2; c.moveTo(x0,y); for(var q=1;q<=8;q++) c.lineTo(x0+q*o.w/8,y+(q%2?-6:6)); c.stroke();
      c.strokeStyle="rgba(200,240,255,.7)"; c.lineWidth=0.8; c.beginPath(); for(var q2=1;q2<8;q2+=2){ var qx=x0+q2*o.w/8; c.moveTo(qx,y-6); c.lineTo(qx-2,y-11); c.moveTo(qx,y-6); c.lineTo(qx+2,y-11); } c.stroke();
      c.fillStyle=RED; c.beginPath(); c.moveTo(o.x+(o.vx>0?o.w/2+8:-o.w/2-8),y); c.lineTo(o.x+(o.vx>0?o.w/2:-o.w/2),y-5); c.lineTo(o.x+(o.vx>0?o.w/2:-o.w/2),y+5); c.fill(); } });
  hazardsDraw(t);
  if(!calm){ var vg=c.createRadialGradient(W/2,H/2,H*0.32,W/2,H/2,H*0.75); vg.addColorStop(0,"rgba(0,0,0,0)"); vg.addColorStop(1,"rgba(0,0,0,.38)"); c.fillStyle=vg; c.fillRect(0,0,W,H); }   // item 359: depth at the edges
  // particles
  for(var i=parts.length-1;i>=0;i--){ var p=parts[i]; p.l-=1/60; if(p.l<=0){ parts.splice(i,1); continue; } p.x+=p.vx/60; p.a+=p.va/60; var py=sy(p.a);
    c.globalAlpha=Math.max(0,p.l/p.L)*(p.s?0.8:1); c.fillStyle=p.c; c.fillRect(p.x-1.5,py-1.5,p.s?2:3,p.s?2:3); } c.globalAlpha=1;
  // the phoenix
  if(!S.ash&&S.mode!=="title"&&S.mode!=="over") bird(S.x,sy(S.a),t);
  if(S.mode==="title") bird(180,sy(120),t);
  JJ.draw(c,DPR*sc); JJ.post(c); c.setTransform(DPR*sc,0,0,DPR*sc,0,0);
  hud(t);
  if(S.mode==="sunrise"&&S.sun>1.6){ c.fillStyle="rgba(255,246,222,"+Math.min(0.85,(S.sun-1.6)/1.6)+")"; c.fillRect(0,0,W,H); } }
function crystal(x,y,r,t,glow){ var c=cx; c.save(); c.translate(x,y); if(glow){ c.fillStyle="rgba(255,211,107,.25)"; c.beginPath(); c.arc(0,0,r*1.9,0,7); c.fill(); }
  c.fillStyle=GOLD; c.beginPath(); c.moveTo(0,-r*1.3); c.lineTo(r,-r*0.2); c.lineTo(r*0.55,r*1.1); c.lineTo(-r*0.55,r*1.1); c.lineTo(-r,-r*0.2); c.closePath(); c.fill();
  c.strokeStyle="rgba(122,71,8,.7)"; c.lineWidth=1; c.beginPath(); c.moveTo(-r,-r*0.2); c.lineTo(r,-r*0.2); c.moveTo(0,-r*1.3); c.lineTo(-r*0.3,-r*0.2); c.lineTo(0,r*1.1); c.lineTo(r*0.3,-r*0.2); c.closePath(); c.stroke(); c.restore(); }
// The Temple of Harmony, after Martin's plan: a ring of lattice spires of stepped chevrons, heights in harmonic ratios
// (1 : 4/5 : 3/4 : 2/3), the arched gateway of glyphs, the crystal heart, and the dotted orbits round two spires.
var SP=[[44,0.667],[92,0.8],[136,0.75],[224,0.75],[268,0.8],[316,0.667]];
function temple(t){ var c=cx, gy=sy(0), Hs=250, i;
  c.fillStyle="#0a0405"; c.fillRect(0,gy,CFG.W,CFG.H-gy+10);
  var fire=c.createRadialGradient(180,gy,10,180,gy,300); fire.addColorStop(0,"rgba(255,150,60,.55)"); fire.addColorStop(1,"rgba(255,80,20,0)"); c.fillStyle=fire; c.fillRect(0,gy-300,CFG.W,300);
  SP.forEach(function(s){ spire(s[0],gy,Hs*s[1],t); });
  c.strokeStyle="rgba(255,211,107,.55)"; c.setLineDash([2,5]); c.lineWidth=1.2;
  [[92,gy-Hs*0.55],[268,gy-Hs*0.55]].forEach(function(o){ c.beginPath(); c.ellipse(o[0],o[1],34,9,-0.25,0,7); c.stroke(); }); c.setLineDash([]);
  // gateway
  c.strokeStyle="#2b1712"; c.lineWidth=7; c.beginPath(); c.moveTo(150,gy); c.lineTo(150,gy-70); c.arc(180,gy-70,30,Math.PI,0); c.lineTo(210,gy); c.stroke();
  c.strokeStyle="rgba(255,211,107,.7)"; c.lineWidth=1.2; for(i=0;i<9;i++){ var an=Math.PI+i*Math.PI/8; c.beginPath(); c.moveTo(180+Math.cos(an)*34,gy-70+Math.sin(an)*34); c.lineTo(180+Math.cos(an)*42,gy-70+Math.sin(an)*42); c.stroke(); }
  crystal(180,gy-150+(calm?0:Math.sin(t*0.002)*3),13,t,1);
  // flames along the spires (scenery)
  { for(i=0;i<SP.length;i++){ var s=SP[i], fh=40+(calm?14:Math.sin(t*0.006+i)*14); var fg=c.createLinearGradient(0,gy,0,gy-Hs*s[1]*0.9);
    fg.addColorStop(0,"rgba(255,120,30,.75)"); fg.addColorStop(0.6,"rgba(255,179,71,.35)"); fg.addColorStop(1,"rgba(255,211,107,0)"); c.fillStyle=fg;
    c.beginPath(); c.moveTo(s[0]-16,gy); c.quadraticCurveTo(s[0]-8,gy-Hs*s[1]*0.6-fh,s[0],gy-Hs*s[1]*0.9-fh); c.quadraticCurveTo(s[0]+8,gy-Hs*s[1]*0.6-fh,s[0]+16,gy); c.fill(); } } }
function spire(x,gy,h,t){ var c=cx, n=Math.round(h/22), w0=18, i;
  c.fillStyle="#1d0f0b"; c.beginPath(); c.moveTo(x-w0,gy); c.lineTo(x,gy-h); c.lineTo(x+w0,gy); c.closePath(); c.fill();
  c.strokeStyle="rgba(255,179,71,.6)"; c.lineWidth=1.1;
  for(i=1;i<n;i++){ var y=gy-i*h/n, w=w0*(1-i/n); c.beginPath(); c.moveTo(x-w,y+4); c.lineTo(x,y-3); c.lineTo(x+w,y+4); c.stroke(); } }
function bird(x,y,t){ var c=cx, wg=S.wing, flapA=calm?0.2:(wg<0.25?lerp(-0.9,0.7,wg/0.25):lerp(0.7,-0.5,(wg-0.25)/0.75)), blink=S.inv>0&&!(S.turbo>0)&&!calm&&Math.floor(t/90)%2;
  var tb=S.turbo>0, gr=tb?78:46, glow=c.createRadialGradient(x,y,2,x,y,gr); glow.addColorStop(0,tb?"rgba(255,236,160,.85)":"rgba(255,211,107,"+(0.15+0.4*S.energy/100)+")"); glow.addColorStop(1,"rgba(255,140,50,0)"); c.fillStyle=glow; c.beginPath(); c.arc(x,y,gr,0,7); c.fill();
  c.save(); c.translate(x,y); c.globalAlpha=blink?0.45:1;
  // tail of flame (scenery)
  var tl=42+6*Math.min(7,(S.mult||1)-1)+(tb?16:0); c.fillStyle=tb?"rgba(255,226,120,.9)":"rgba(255,179,71,.8)"; c.beginPath(); c.moveTo(-5,8); c.quadraticCurveTo(-10+(calm?0:Math.sin(t*0.01)*4),tl*0.7,0,tl); c.quadraticCurveTo(10,tl*0.7,5,8); c.fill();   // item 357: the tail grows with the multiplier
  c.fillStyle="rgba(255,120,40,.7)"; c.beginPath(); c.moveTo(-3,10); c.quadraticCurveTo(-4,24,0,32); c.quadraticCurveTo(4,24,3,10); c.fill();
  // wings
  /* item 359 (Martin, 13 Dec 2026: "Optik - coolere Designs, mehr Details", "Bau ein"): wings of three layers, white at the body,
     gold, then fire at the tips; flame feathers along the trailing edge */
  [-1,1].forEach(function(sd){ c.save(); c.scale(sd,1); c.rotate(-flapA);
    var wgr=c.createLinearGradient(2,0,36,-8); wgr.addColorStop(0,"#ffffff"); wgr.addColorStop(0.45,"#FFE7A8"); wgr.addColorStop(0.8,tb?"#FFD36B":"#FFB347"); wgr.addColorStop(1,tb?"#fff3c4":"#FF6A2B");
    for(var fq=0;fq<4;fq++){ var fx=12+fq*6, fy=3-fq*1.2, fl=7+fq*2+(calm?0:Math.sin(t*0.012+fq)*1.5); c.fillStyle=fq%2?"rgba(255,106,43,.85)":"rgba(255,179,71,.9)"; c.beginPath(); c.moveTo(fx-3,fy); c.quadraticCurveTo(fx+1,fy+fl*0.6,fx+2,fy+fl); c.quadraticCurveTo(fx+3,fy+fl*0.4,fx+4,fy); c.closePath(); c.fill(); }
    c.fillStyle=wgr; c.beginPath(); c.moveTo(3,-2); c.quadraticCurveTo(18,-15,36,-11); c.quadraticCurveTo(27,-4,31,0); c.quadraticCurveTo(21,0,25,5); c.quadraticCurveTo(12,4,3,6); c.closePath(); c.fill();
    c.strokeStyle="rgba(122,52,8,.35)"; c.lineWidth=0.7; c.beginPath(); c.moveTo(6,-1); c.quadraticCurveTo(18,-9,30,-8); c.moveTo(8,2); c.quadraticCurveTo(17,-2,26,-2); c.stroke();
    c.restore(); });
  c.fillStyle="#fff";
  if(S.bow>0&&window.__ssLed){ var bwA=Math.min(1,S.bow/2); [-1,1].forEach(function(sd){ c.save(); c.scale(sd,1); c.rotate(-flapA); for(var wi=0;wi<7;wi++){ var wu=(wi+0.5)/7, wq=window.__ssLed(wi,7,calm?1000:0), wx=(1-wu)*(1-wu)*3+2*(1-wu)*wu*18+wu*wu*34, wy=(1-wu)*(1-wu)*-2+2*(1-wu)*wu*-14+wu*wu*-10;
      c.globalAlpha=(0.3+0.7*wq.b)*bwA; c.fillStyle=(wq.c||"hsl("+wq.h+",100%,"+wq.l+"%)"); c.beginPath(); c.arc(wx,wy+1,1.3+1.3*wq.b,0,7); c.fill(); } c.restore(); }); c.globalAlpha=blink?0.45:1; c.fillStyle="#fff"; }   /* item 112: the bow lights the feathers */
  if(!calm&&S.mode==="play"){ var bp=beatPos(), bf=Math.pow(1-(bp-Math.floor(bp)),2); c.strokeStyle="rgba(255,179,71,"+(0.25+0.6*bf)+")"; c.lineWidth=1.4; [-1,1].forEach(function(sd){ c.save(); c.scale(sd,1); c.rotate(-flapA); c.beginPath(); c.moveTo(3,-2); c.quadraticCurveTo(18,-14,34,-10); c.quadraticCurveTo(26,-4,30,0); c.quadraticCurveTo(20,0,24,5); c.stroke(); c.restore(); }); }   // item 357: the feathers glow on the beat
  // body and head
  var bgr=c.createLinearGradient(0,-16,0,14); bgr.addColorStop(0,"#ffffff"); bgr.addColorStop(0.55,"#FFE7A8"); bgr.addColorStop(1,"#FF9A3C"); c.fillStyle=bgr;
  c.beginPath(); c.ellipse(0,2,6,11,0,0,7); c.fill(); c.beginPath(); c.arc(0,-11,4.6,0,7); c.fill();
  // a crest of three flames, flickering
  for(var cq=-1;cq<=1;cq++){ var ch=6+(cq?0:3)+(calm?0:Math.sin(t*0.015+cq*2)*1.6); c.fillStyle=cq?"rgba(255,106,43,.9)":"rgba(255,179,71,.95)"; c.beginPath(); c.moveTo(cq*2.4-1.6,-14); c.quadraticCurveTo(cq*3.2,-14-ch*0.7,cq*3.6,-14-ch); c.quadraticCurveTo(cq*2.4+1.2,-14-ch*0.5,cq*2.4+1.6,-14); c.closePath(); c.fill(); }
  c.fillStyle=DEEP; c.beginPath(); c.moveTo(0,-7.5); c.lineTo(2,-11); c.lineTo(-2,-11); c.closePath(); c.fill();
  c.fillStyle="#2a1206"; c.beginPath(); c.arc(-1.7,-11.8,0.9,0,7); c.arc(1.7,-11.8,0.9,0,7); c.fill();
  c.restore(); c.globalAlpha=1; }
function hud(t){ var c=cx, W=CFG.W; if(S.mode==="title") return;
  c.fillStyle="rgba(0,0,0,.32)"; c.fillRect(0,0,W,40);
  c.font="500 13px 'IBM Plex Mono',monospace"; c.textBaseline="middle"; c.textAlign="left"; c.fillStyle="#fff"; c.fillText(("000000"+S.score).slice(-6),12,15);
  c.fillStyle=PINK; c.fillText("x"+S.mult,74,15);
  c.textAlign="right"; c.fillStyle="#fff"; c.fillText(Math.round(Math.min(S.a,TOP)/10).toLocaleString("en-US")+" M",W-12,15);
  // seeds and the crystal
  var ix=W-14; c.fillStyle=GOLD; for(var i=0;i<S.seeds;i++){ c.beginPath(); c.ellipse(ix-i*12-80,15,3.2,5,0,0,7); c.fill(); }
  if(S.crystal) crystal(W-118-S.seeds*12,15,5,t,0);
  // energy: green above half, white between, red under a quarter
  var e=Math.max(0,S.energy)/100; c.fillStyle="rgba(255,255,255,.18)"; c.fillRect(12,30,W-24,3); c.fillStyle=e>0.5?GREEN:e<0.25?RED:"#fff"; c.fillRect(12,30,(W-24)*e,3);
  // the beat dot
  var b=beatPos(), fr=b-Math.floor(b), on=fr<0.18; c.fillStyle=PINK; c.globalAlpha=calm?(on?1:0.45):(on?1:0.35+0.3*(1-fr)); c.beginPath(); c.arc(W/2,15,on&&!calm?5.5:4.5,0,7); c.fill(); c.globalAlpha=1;
  // item 355b (Martin, 13 Dec 2026: "I don't get the boost mode"): eight dots under the bar; every wing beat on the beat lights one, all eight light the Turbo Flame
  var tn=S.tu?8:Math.min(8,S.streak||0); c.textAlign="left"; c.font="500 9px 'IBM Plex Mono',monospace"; c.fillStyle=S.tu?GOLD:"rgba(255,255,255,.55)"; c.fillText("TURBO",12,46);
  for(var ti=0;ti<8;ti++){ var lit=ti<tn; c.fillStyle=lit?(S.turbo>0?GOLD:DEEP):"rgba(255,255,255,.18)"; c.beginPath(); c.arc(56+ti*11,46,lit?3.4:2.6,0,7); c.fill(); }
  if(S.turbo>0){ c.textAlign="center"; c.globalAlpha=Math.min(1,S.turbo*2); c.font="600 22px 'Ballet Mecanique','Chivo',sans-serif"; c.fillStyle=GOLD; c.fillText("TURBO FLAME",W/2,118); c.globalAlpha=1; }   // item 355
  // zone banner
  if(S.banner>0&&S.zone>=0){ var Z=CFG.zones[S.zone], al=Math.min(1,S.banner/0.6,(3.2-S.banner)/0.4+0.001); c.globalAlpha=Math.max(0,Math.min(1,al)); c.textAlign="center";
    c.font="600 12px 'IBM Plex Mono',monospace"; c.fillStyle=PINK; c.fillText("ZONE "+(S.zone+1),W/2,150);
    c.font="600 34px 'Ballet Mecanique','Chivo',sans-serif"; c.fillStyle="#fff"; c.fillText(Z.n,W/2,186,W-24);
    c.font="500 10px 'IBM Plex Mono',monospace"; c.fillStyle="rgba(255,255,255,.62)"; c.fillText(Z.s.toUpperCase(),W/2,214);
    c.font="400 11px 'Inter',sans-serif"; c.fillStyle="rgba(255,255,255,.86)"; c.fillText(Z.tip,W/2,236,W-30); c.globalAlpha=1; }
  if(!S.started&&S.mode==="play"&&!S.ash){ c.textAlign="center"; c.font="500 11px 'IBM Plex Mono',monospace"; c.fillStyle="rgba(255,255,255,.8)"; c.fillText(matchMedia("(pointer:coarse)").matches?"WINGS ON THE BEAT":"SPACE ON THE BEAT",W/2,CFG.H-24); } }
function frame(ts){ raf=0; if(!isOpen) return; var dt=Math.min(0.05,(ts-(last||ts))/1000); last=ts;
  if(!paused){ if(!AC) fakeT+=dt; step(dt); } JJ.update(dt); draw(ts); raf=requestAnimationFrame(frame); }

// ---------- cards ----------
function esc(s){ return String(s).replace(/[&<>"]/g,function(ch){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]; }); }
function title(){ S.mode="title"; ov.className=""; card.innerHTML=
  '<p class="phx-eye">A hidden game</p><h2>Phoenix Rising</h2>'+
  '<p>The Temple of Harmony burns. Out of its fire rises a phoenix. Beat its wings on the beat and carry it through ash, dust and night until the sun comes up.</p>'+
  '<div class="phx-leg"><span><b style="background:'+GOLD+'"></b>Embers, seeds, the crystal</span><span><b style="background:'+RED+'"></b>Hurts</span><span><b style="background:'+PINK+'"></b>The beat</span></div>'+
  '<p class="phx-keys">'+(coarse?'Wings: beat the wings on the beat<br>Slide or drag: steer':'Space · ↑ · tap: beat the wings<br>← → · drag: steer · Esc: leave')+'<br>8 beats in a row on the beat: Turbo Flame'+'</p>'+
  '<div class="phx-btns"><button type="button" class="phx-btn phx-pri" id="phxGo">Rise</button></div>'+
  '<div class="phx-modes" role="group" aria-label="How hard">'+['easy','normal','burn'].map(function(m){ return '<button type="button" data-m="'+m+'" aria-pressed="'+(m===mode)+'">'+DIFF[m].n+'</button>'; }).join('')+'</div>'+
  '<p class="phx-sm">♪ '+esc(CFG.track.t)+'</p>'+bestRow();
  document.getElementById("phxGo").addEventListener("click",start);
  [].forEach.call(card.querySelectorAll(".phx-modes button"),function(b){ b.addEventListener("click",function(){ mode=b.getAttribute("data-m"); try{ localStorage.setItem("ss-phoenix-mode",mode); }catch(e){} [].forEach.call(card.querySelectorAll(".phx-modes button"),function(x){ x.setAttribute("aria-pressed",String(x===b)); }); var br=card.querySelector(".phx-best"); if(br) br.outerHTML=bestRow(); }); }); }
function start(){ endCard.fin=0; JJ.wake(); JJ.clear(); ov.className="phx-off"; reset(); S.mode="play";
  if(/[?&]end=1(&|$)/.test(location.search)){ S.a=TOP-3000; S.camA=S.a-230; S.nextA=S.a+300; }
  if(/[?&]end=2(&|$)/.test(location.search)){ S.a=TOP-120; S.camA=S.a-230; S.nextA=S.a+400; S.inv=6; S.auto=1; }   // test link: ?end=2 shows the sunrise and the end card at once   // test link (Martin, 13 Dec 2026: "lass mich dort kurz anfangen"): ?end=1 starts 300 m before the sunrise
  var a=ac();
  try{ document.dispatchEvent(new CustomEvent("ss:audio",{detail:"phoenix"})); }catch(e){}
  if(a){ try{ if(navigator.audioSession) navigator.audioSession.type="playback"; }catch(e){} try{ a.resume(); }catch(e){} load().then(function(){ if(isOpen&&S.mode!=="title") play(); }); play(); }
  setFilter(); cv.focus&&cv.focus({preventScroll:true}); }
/* item 368 (Martin, 14 Dec 2026: "Übergang sollte mit Blend-Effekten zum Video", "so wie Sonne"): the live finale is born
   out of the sun. The sun swells into gold-white light, the video opens out of it as a growing circle, overexposed and
   soft at first, then clear; at its end it burns back into gold, and the end card appears out of the light. */
var finEl=null;
function finale(done){ var host=document.getElementById("phx"); if(!host||finEl){ done(); return; }
  var f=document.createElement("div"); f.className="phx-fin"; finEl=f;
  f.innerHTML='<video class="bg" playsinline muted preload="none" aria-hidden="true"></video><video class="fg" playsinline preload="auto" src="video/mot_finale.mp4"></video><i class="gl"></i><p class="cap">Matter of Time · live, the finale</p><button type="button" class="snd" hidden>Tap for sound</button><button type="button" class="skp">Skip</button>';
  host.appendChild(f); var v=f.querySelector("video.fg"), vb=f.querySelector("video.bg"), gl=f.querySelector(".gl"), snd=f.querySelector(".snd"), finished=false, t0=0, raf2=0;
  function duck(on){ if(MG&&AC){ try{ MG.gain.setTargetAtTime(on?0.03:(muted?0:0.25),AC.currentTime,on?0.6:1.0); }catch(e){} } }
  function reveal(ts){ if(!t0) t0=ts; var k=Math.min(1,(ts-t0)/1900), e=1-Math.pow(1-k,3), r=Math.round(e*150);
    var m="radial-gradient(circle at 50% 58%, #000 "+r+"%, rgba(0,0,0,0) "+(r+18)+"%)"; [v,vb].forEach(function(x){ x.style.webkitMaskImage=m; x.style.maskImage=m; });
    v.style.filter="blur("+(12*(1-e)).toFixed(1)+"px) brightness("+(1+1.4*(1-e)).toFixed(2)+") saturate("+(1+0.4*(1-e)).toFixed(2)+")"; v.style.transform="scale("+(1.12-0.12*e).toFixed(3)+")";
    gl.style.opacity=(1-e*0.95).toFixed(2); if(k<1) raf2=requestAnimationFrame(reveal); else { [v,vb].forEach(function(x){ x.style.webkitMaskImage="none"; x.style.maskImage="none"; }); v.style.filter="none"; gl.style.opacity="0"; } }
  function end(){ if(finished) return; finished=true; if(f!==finEl) return;   /* audit 15 Dec: a closed finale never comes back */ cancelAnimationFrame(raf2); duck(false);
    f.className="phx-fin out"; setTimeout(done,900); setTimeout(function(){ f.className="phx-fin gone"; },1100); setTimeout(function(){ [v,vb].forEach(function(x){ try{ x.pause(); x.removeAttribute("src"); x.load(); }catch(e){} }); if(f.parentNode) f.parentNode.removeChild(f); finEl=null; },2600); }
  v.addEventListener("ended",end); v.addEventListener("error",end); f.querySelector(".skp").addEventListener("click",end);
  snd.addEventListener("click",function(){ v.muted=false; snd.hidden=true; duck(true); try{ v.play(); }catch(e){} });
  requestAnimationFrame(function(){ f.className="phx-fin lit"; });   // the sun swells into light
  // the blurred copy behind starts only once the video plays, so the two never fight over loading
  v.addEventListener("playing",function(){ if(vb.src) return; vb.src="video/mot_finale.mp4"; try{ vb.currentTime=v.currentTime; }catch(e){} var pb=vb.play(); if(pb&&pb.catch) pb.catch(function(){}); },{once:true});
  setTimeout(function(){ if(finished||f!==finEl) return; v.muted=muted; raf2=requestAnimationFrame(reveal); var pr=v.play();
    var ok=function(){ if(!v.muted) duck(true); };
    if(pr&&pr.then) pr.then(ok,function(){ v.muted=true; snd.hidden=false; var p2=v.play(); if(p2&&p2.then) p2.then(ok,end); else ok(); }); else ok(); },900);
  setTimeout(function(){ if(!finished&&f===finEl&&!v.currentTime) end(); },9000); }
function endCard(dawn){ if(!isOpen) return; if(dawn&&!endCard.fin){ endCard.fin=1; finale(function(){ endCard(true); }); return; } endCard.fin=0; var on=S.flaps?Math.round(S.onSum/S.flaps):0, h=Math.round(Math.min(S.a,TOP)/10);
  if(S.score>best&&!/[?&]end=[12](&|$)/.test(location.search)){ best=S.score; try{ localStorage.setItem("ss-phoenix-best",String(best)); }catch(e){} }
  var nb=S.score>0&&S.score>BEST[mode]&&!/[?&]end=[12](&|$)/.test(location.search);   // a test start never counts as a best
  if(nb){ BEST[mode]=S.score; try{ localStorage.setItem("ss-phoenix-best-"+mode,String(S.score)); }catch(e){} }
  ov.className="";
  card.innerHTML=(dawn?'<p class="phx-eye">'+D().n+' · Zone 4 · Dawn</p><h2>Sunrise</h2><p class="phx-line">From the burn into the day.</p>':'<p class="phx-eye">'+esc(CFG.zones[Math.max(0,S.zone)].n)+' · '+h.toLocaleString("en-US")+' m</p><h2>The fire went out</h2><p class="phx-line">Catch a seed, and the ash rises again.</p>')+
    (nb?'<p class="phx-new">New best · '+D().n+'</p>':'')+
    '<div class="phx-stats"><div>Score<b>'+S.score.toLocaleString("en-US")+'</b></div><div>Height<b>'+h.toLocaleString("en-US")+' m</b></div><div>On the beat<b>'+on+' %</b></div><div>Rebirths<b>'+S.rebirths+'</b></div></div>'+
    '<div class="phx-btns">'+(dawn?'<button type="button" class="phx-btn phx-pri" id="phxDay">Into the day</button><button type="button" class="phx-btn" id="phxAgain">Rise again</button>':'<button type="button" class="phx-btn phx-pri" id="phxAgain">Rise again</button><button type="button" class="phx-btn" id="phxBack">Back to the night</button>')+'</div>'+
    (dawn?'<p class="phx-sm" id="phxCount"></p>':'');
  document.getElementById("phxAgain").addEventListener("click",function(){ clearInterval(endTimer); start(); });
  var bk=document.getElementById("phxBack"); if(bk) bk.addEventListener("click",close);
  var dy=document.getElementById("phxDay"); if(dy){ dy.addEventListener("click",toDay); var n=CFG.autoDay, el=document.getElementById("phxCount");
    var tick=function(){ if(el) el.textContent="The day begins in "+n+" s"; if(n--<=0){ clearInterval(endTimer); toDay(); } }; clearInterval(endTimer);
    tick(); endTimer=setInterval(tick,1000);
    card.addEventListener("pointerdown",function(){ clearInterval(endTimer); if(el) el.textContent=""; },{once:true}); }
  if(MG&&AC&&!dawn){ try{ MG.gain.setTargetAtTime(0.3,AC.currentTime,0.6); }catch(e){} } }
// at dawn the page turns to the day side, through a twilight veil
function toDay(){ clearInterval(endTimer); if(!isOpen) return;
  veil.style.transition="none"; veil.style.opacity="1"; veil.style.background=calm?"#FBFAF6":"linear-gradient(180deg,#1b2c5e 0%,#c0583a 55%,#f4b860 100%)";
  close(true);
  var b=document.querySelector("#night .goDay")||document.querySelector(".goDay"); if(b) b.click();
  setTimeout(function(){ veil.style.transition="background 1.2s ease, opacity 1.6s ease 1s"; veil.style.background="#FBFAF6"; veil.style.opacity="0"; },60); }

// ---------- open and close ----------
function open(){ if(isOpen) return "The phoenix is already up.";
  isOpen=true; lastFocus=document.activeElement; oldOverflow=document.documentElement.style.overflow; document.documentElement.style.overflow="hidden";
  root.hidden=false; resize(); reset(); title(); paused=false; last=0; if(!raf) raf=requestAnimationFrame(frame);
  try{ document.fonts&&document.fonts.load&&(document.fonts.load("600 34px 'Ballet Mecanique'"),document.fonts.load("italic 500 19px 'Chivo'"),document.fonts.load("500 13px 'IBM Plex Mono'")); }catch(e){}
  setTimeout(function(){ var g=document.getElementById("phxGo"); if(g) g.focus({preventScroll:true}); },30);
  return "Out of the fire."; }
function close(keepVeil){ if(!isOpen) return; isOpen=false; try{ if(finEl){ [].forEach.call(finEl.querySelectorAll("video"),function(fv){ fv.pause(); fv.removeAttribute("src"); fv.load(); }); if(finEl.parentNode) finEl.parentNode.removeChild(finEl); finEl=null; } endCard.fin=0; }catch(e){} clearInterval(endTimer); S.mode="title"; root.hidden=true; stopSrc();
  document.documentElement.style.overflow=oldOverflow;
  try{ if(AC&&AC.state==="running") AC.suspend(); if(MG) MG.gain.value=muted?0:0.9; }catch(e){}
  try{ if(/^#phoenix/.test(location.hash)) history.replaceState(null,"",location.pathname+location.search); }catch(e){}
  if(keepVeil!==true){ try{ if(lastFocus&&lastFocus.focus) lastFocus.focus({preventScroll:true}); }catch(e){} } }
document.getElementById("phxX").addEventListener("click",function(){ close(); });
document.getElementById("phxMute").addEventListener("click",function(){ muted=!muted; this.textContent=muted?"Tap for sound":"Sound on";   /* the label says what is, and when off, what to do */ if(MG) MG.gain.value=muted?0:0.9; });
window.addEventListener("keydown",key,true); window.addEventListener("keyup",keyUp,true);
window.addEventListener("keydown",function(ev){ if(isOpen&&(ev.code==="Space"||ev.code.indexOf("Arrow")===0)) ev.stopPropagation(); },true);
window.addEventListener("resize",function(){ if(isOpen) resize(); });
document.addEventListener("visibilitychange",function(){ if(!isOpen) return; paused=document.hidden; try{ if(AC){ if(document.hidden) AC.suspend(); else AC.resume(); } }catch(e){} });
document.addEventListener("ss:audio",function(ev){ if(ev.detail!=="phoenix"&&isOpen) close(); });

// ---------- the way in: one ember at the foot of the night side ----------
function plant(){ var xs=document.querySelectorAll("#night .xo-day"), band=xs[xs.length-1]; if(!band||document.querySelector("#night .phx-ember")) return;
  var host=document.createElement("div"); host.className="phx-foot"; band.parentNode.insertBefore(host,band);   // just above the last light band, in the black
  var b=document.createElement("button"); b.type="button"; b.className="phx-ember"; b.setAttribute("aria-label","A spark. Something is still burning."); b.title="A spark";
  b.innerHTML="<i></i>"; b.addEventListener("click",function(ev){ ev.preventDefault(); ev.stopPropagation(); open(); }); host.appendChild(b);
  if(calm){ b.className+=" phx-still"; return; }
  var go=function(){ if(b.className.indexOf("phx-go")<0){ b.className+=" phx-go"; b.addEventListener("animationend",function(e){ if(e.animationName==="phxRise") b.style.display="none"; }); } };
  if("IntersectionObserver" in window){ var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting&&e.intersectionRatio>0.5){ go(); io.disconnect(); } }); },{threshold:[0.5,0.6]}); io.observe(band); } else go(); }
function byHash(){ if(location.hash==="#phoenix") open(); }
plant(); window.addEventListener("hashchange",byHash);
if(document.readyState==="complete") setTimeout(byHash,300); else window.addEventListener("load",function(){ setTimeout(byHash,300); });
window.__ssPhoenix=open;
window.__ssPhoenixGame={S:S, CFG:CFG, open:open, close:close, start:start, flap:flap, toDay:toDay, isOpen:function(){ return isOpen; },
  state:function(){ return {mode:S.mode, a:Math.round(S.a), zone:S.zone, energy:Math.round(S.energy), seeds:S.seeds, crystal:S.crystal, score:S.score, mult:S.mult,
    rebirths:S.rebirths, started:S.started, ash:S.ash>0, open:isOpen, audio:!!src, beat:Math.round(beatPos()*100)/100, paused:paused}; },
  cheat:function(z){ if(S.mode!=="play") return; S.a=Math.min(TOP-10,Math.max(S.a,z*CFG.zoneH+20)); S.camA=S.a-CFG.H*0.36; S.nextA=S.a+300; S.objs=[]; S.started=1; S.vy=-CFG.lift; },
  kill:function(){ if(S.mode==="play"&&!S.ash) fall(); }, give:function(){ S.seeds++; },
  auto:function(on){ S.auto=on!==false; }};
})();

/* © Zschornak Entertainment · sethschwarz.com · SSDR-A440 */;window.SSDR="A440 · Zschornak Entertainment · sethschwarz.com";