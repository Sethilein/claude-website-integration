/* © Zschornak Entertainment, Martin Zschornak · sethschwarz.com · All rights reserved · SSDR-A440 */

(function(){
  var sec=document.getElementById("nArcade"); if(!sec) return;
  var scr=document.getElementById("acScreen"), cv=document.getElementById("acCv"), c=cv.getContext("2d"), ov=document.getElementById("acOv");
  var live=document.getElementById("acLive"), sndBtn=document.getElementById("acSnd");
  var calm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var coarse=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches;
  var GW=360, GH=480, dpr=1, S=1, vis=false, raf=0, last=0;
  try{ if(document.fonts&&document.fonts.load) document.fonts.load("600 30px 'Ballet Mecanique'"); }catch(e){}   // games chapter: zone names in Ballet
  // ---------- levels ----------
  var LV=[
    {n:"The Clinic", s:"Theta waves · 4–8 Hz", tip:"Slow and steady. Catch the theta waves, let the static pass.", goal:16, sp:[58,84], bad:0.18, pts:50, good:["theta"], badk:["static"], bpm:0},
    {n:"The Studio", s:"Polyphonic loops", tip:"Strings and pedal signals in patterns. Mind the feedback.", goal:26, sp:[125,165], bad:0.24, pts:80, good:["string","pedal"], badk:["feedback"], bpm:100},
    {n:"The Mainstage", s:"124 BPM club drop", tip:"Vinyl and sub bass, fast. Dodge the clipping. Every 16 bars it drops, and it gets faster.", goal:0, sp:[205,265], bad:0.3, pts:120, good:["vinyl","sub"], badk:["clip"], bpm:124}
  ];
  var HALF={theta:12,static:10,string:6,pedal:12,feedback:13,vinyl:14,sub:22,clip:12};
  var NOTES=["G","D","A","E"], NCOL=["#ffd36b","#7affc8","#6fb8ff","#F7C6DD"];
  // ---------- music clock: the track leads, the game follows ----------
  var CK={origin:0,spb:0.5,on:false}, lastSpawnB=-1, lastBeat=-1, lastHalf=-1, beatFlash=0;
  function clkSet(bpm){ var now=performance.now()/1000, spb=60/(bpm||120); if(CK.on){ var ph=(now-CK.origin)/CK.spb; CK.origin=now-ph*spb; } else CK.origin=now; CK.spb=spb; CK.on=true; }
  function beatPos(){ if(MUS.on){ if(MUS.src) return (ac.currentTime-MUS.lat-MUS.t0)/MUS.spb; if(MUS.el) return (MUS.el.currentTime-MUS.ph)/(MUS.spb*MUS.rate); } return (performance.now()/1000-CK.origin)/CK.spb; }
  function gbpm(){ var z=game===2?R.zone:lvl; if(game===1&&lvl===2) return enS(EN.g).b; return z===2?124:z===3?132:(T().bpm||120); }
  // every beat: a tick on the pad level, a bell on the beat while the combo is high; on the off-beat a hat once the combo is 5+; an arpeggio on the beat from 10+
  function beatTick(dt){ musLevel(); beatFlash=Math.max(0,beatFlash-dt*3); if(streak>TL.bs) TL.bs=streak; var b=beatPos(), bi=Math.floor(b), hb=Math.floor(b*2);
    if(bi!==lastBeat){ lastBeat=bi; beatFlash=1; if(MUS.on) musTone();
      if(sndOn&&bedKind()==="pad") tone(hz(72+((T().tonic||0)%12)),0.05,"sine",0.05);
      if(sndOn&&streak>=10&&!calm){ var tr=T(); tone(note(tr,(bi+streak)%(tr.scale.length*2)),0.12,"triangle",0.07); } }
    if(hb!==lastHalf){ lastHalf=hb; if(hb%2===1&&streak>=5&&sndOn&&!calm) noise(0.03,0.07,7000); } }
  function beatDot(x,y){ var r=3+beatFlash*3; glow(x,y,r*3,"rgba(228,0,124,"+(0.45*beatFlash).toFixed(3)+")"); c.fillStyle=beatFlash>0.5?"#E4007C":"rgba(255,255,255,.55)"; c.beginPath(); c.arc(x,y,r,0,6.283); c.fill(); }
  // ---------- state ----------
  var st="attract", lvl=0, score=0, energy=100, streak=0, best=0, caught=0, items=[], fx=[], bx=GW/2, bv=0, keys={l:0,r:0}, ptr=null;
  var tLevel=0, spawnT=0, beatN=0, banner=0, shake=0, flash=0, chordIdx=0, demo=0;
  function mult(){ return streak>=40?8:streak>=20?4:streak>=10?3:streak>=5?2:1; }
  // ---------- board ----------
  var KEYS={1:"ss-arcade-hs",2:"ss-runner-hs",3:"ss-violin-hs"}, SEEDS={1:[["MSX",12400],["BES",9800],["SOS",7200],["HAL",5200],["BRC",3600],["TUL",2400],["DRS",1500],["AFB",800]],
    2:[["SOS",4200],["MSX",3600],["BES",3000],["BRC",2400],["AFB",1800],["HAL",1200],["TUL",800],["DRS",400]],
    3:[["SOS",6000],["MSX",4800],["BES",3900],["BRC",2700],["AFB",1800],["HAL",1100],["TUL",700],["DRS",300]]};
  function board(){ var b=null; try{ b=JSON.parse(localStorage.getItem(KEYS[game])||"null"); }catch(e){} if(!b||!b.length) b=SEEDS[game].map(function(r){ return {i:r[0],s:r[1]}; }); return b; }
  function saveBoard(b){ try{ localStorage.setItem(KEYS[game],JSON.stringify(b)); }catch(e){} }
  function qualifies(sc){ var b=board(); return sc>0&&(b.length<8||sc>b[b.length-1].s); }
  function isH(r){ var s=SEEDS[game]||[]; for(var j=0;j<s.length;j++) if(s[j][0]===r.i&&s[j][1]===r.s) return true; return false; }   // item 161: the starting scores
  function drawBoards(hi){ var b=board(); Array.prototype.forEach.call(sec.querySelectorAll(".ac-bh"),function(h){ h.textContent="High scores · "+(game===3?"The Quest for the Golden Violin":game===2?"The Playa Runner":"The Frequency Arcade"); });
    Array.prototype.forEach.call(sec.querySelectorAll(".ac-board"),function(ol){
      ol.innerHTML=b.slice(0,8).map(function(r,k){ return '<li'+((k===hi||isH(r))?' class="'+(k===hi?'me':'')+(isH(r)?' house':'')+'"':'')+'><b>'+r.i.replace(/[^A-Z0-9 ]/g,"")+'</b><span>'+String(r.s).padStart(6,"0")+'</span></li>'; }).join(""); }); }
  // ---------- sound: every level takes tempo, key, bass movement and brightness from one of his tracks ----------
  // The profiles in #arcadeTracks are measured from the 28-second excerpts in audio/: tempo, tonal centre, scale notes,
  // the bass note of each bar, the notes that sound over it, and brightness. No melody is copied: the game plays its
  // own patterns inside each track's key, over its bass movement, at its tempo.
  var AC=window.AudioContext||window.webkitAudioContext, ac=null, master=null, sndOn=true, NB=null, pad=null;
  var TD={pools:[[],[],[]],tracks:{}}; try{ TD=JSON.parse(document.getElementById("arcadeTracks").textContent); }catch(e){}
  Object.keys(TD.tracks).forEach(function(k){ TD.tracks[k].k=k; });
  var MUS={on:false,key:"",want:"",lib:{},src:null,el:null,g:null,f:null,lg:null,lfo:null,an:null,fb:null,t0:0,spb:0.5,rate:1,lat:0,lv:0,av:0,ph:0,ect:-1,etm:0,hold:0};
  var cur=[null,null,null,null], plays=0, seq={on:false,timer:0,next:0,origin:0,spb:0.125,step:0,bar:0};
  var FALL={t:"",a:"",bpm:124,key:"",tonic:9,scale:[0,3,5,7,10],prog:[[9,[0,4,9]],[5,[9,0,5]],[0,[4,7,0]],[7,[11,2,7]]],bright:2500};
  function pickTracks(){ for(var i=0;i<3;i++){ var p=TD.pools[i]||[]; cur[i]=TD.tracks[p[((game===1&&EN.daily)?EN.daily:plays)%Math.max(1,p.length)]]||FALL; } cur[3]=cur[2]; plays++; }
  function T(){ return (game===2?curR[R?R.zone:0]:cur[lvl])||FALL; }
  function bedKind(){ return game===2?(R&&R.zone===2?"club":"chip"):(lvl===0?"pad":lvl===1?"chip":"club"); }
  function hz(m){ return 440*Math.pow(2,(m-69)/12)*(MUS.on?MUS.rate:1); }
  function note(tr,i){ var n=tr.scale.length, o=Math.floor(i/n), d=tr.scale[((i%n)+n)%n]; return hz((tr.tonic>5?48:60)+tr.tonic+d+12*o); }
  try{ sndOn=localStorage.getItem("ss-arcade-sound")!=="off"; }catch(e){}
  function setSnd(on){ sndOn=on; sndBtn.setAttribute("aria-pressed",String(on)); sndBtn.textContent=on?"Sound on":"Sound off"; try{ localStorage.setItem("ss-arcade-sound",on?"on":"off"); }catch(e){}
    if(!on) bedStop(); else if(st==="play") bedStart(); }
  setSnd(sndOn);
  function A(){ if(!AC||!sndOn) return null; if(!ac){ try{ if(navigator.audioSession) navigator.audioSession.type="playback"; }catch(e){} ac=new AC(); master=ac.createGain(); master.gain.value=0.15; var comp=ac.createDynamicsCompressor(); master.connect(comp); comp.connect(ac.destination); } if(ac.state==="suspended"||ac.state==="interrupted") ac.resume(); return ac; }   // item 151: an iPhone plays it like music, also with the silent switch on
  function env(v,t,a,d,pk){ v.gain.setValueAtTime(0.0001,t); v.gain.exponentialRampToValueAtTime(pk,t+a); v.gain.exponentialRampToValueAtTime(0.0001,t+a+d); }
  function tone(f,d,type,g,at,f2){ var a=A(); if(!a) return; var t=(at||a.currentTime), o=a.createOscillator(), v=a.createGain(); o.type=type||"square"; o.frequency.setValueAtTime(f,t); if(f2) o.frequency.exponentialRampToValueAtTime(f2,t+d);
    v.gain.setValueAtTime(0.0001,t); v.gain.exponentialRampToValueAtTime(g||0.4,t+0.006); v.gain.exponentialRampToValueAtTime(0.0001,t+d); o.connect(v); v.connect(master); o.start(t); o.stop(t+d+0.03); }
  function noise(d,g,cut){ var a=A(); if(!a) return; if(!NB){ NB=a.createBuffer(1,a.sampleRate*0.5,a.sampleRate); var ch=NB.getChannelData(0); for(var i=0;i<ch.length;i++) ch[i]=Math.random()*2-1; }
    var s=a.createBufferSource(), f=a.createBiquadFilter(), v=a.createGain(), t=a.currentTime; s.buffer=NB; f.type="lowpass"; f.frequency.value=cut||1800;
    v.gain.setValueAtTime(g||0.4,t); v.gain.exponentialRampToValueAtTime(0.0001,t+d); s.connect(f); f.connect(v); v.connect(master); s.start(t); s.stop(t+d+0.02); }
  function grid(){ var now=ac.currentTime; if(MUS.on&&MUS.src){ var q4=MUS.spb/4, gk=(now-MUS.t0)/q4, gf=Math.floor(gk); return (gk-gf)*q4<0.03+Math.max(0,MUS.lat)?now:MUS.t0+(gf+1)*q4; } if(!seq.on) return now; return seq.origin+Math.ceil((now+0.004-seq.origin)/seq.spb)*seq.spb; }
  // level 1, the clinic: a held drone on the track's tonal centre that breathes at 6 Hz (theta), and soft bells in its scale
  function padStart(tr){ var a=A(); if(!a||pad) return; var t=a.currentTime, g=a.createGain(), f=a.createBiquadFilter(), lfo=a.createOscillator(), lg=a.createGain();
    g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(0.07,t+2.2); f.type="lowpass"; f.frequency.value=420+tr.bright*0.35;
    lfo.frequency.value=6; lg.gain.value=0.028; lfo.connect(lg); lg.connect(g.gain);
    var os=[36+tr.tonic,43+tr.tonic,48+tr.tonic+tr.scale[1]].map(function(m,i){ var o=a.createOscillator(); o.type=i?"sine":"triangle"; o.frequency.value=hz(m); o.connect(f); o.start(t); return o; });
    f.connect(g); g.connect(master); lfo.start(t); pad={g:g,os:os.concat([lfo])}; }
  function padStop(){ if(!pad) return; var p=pad; pad=null; if(!ac) return; var t=ac.currentTime; try{ p.g.gain.cancelScheduledValues(t); p.g.gain.setTargetAtTime(0.0001,t,0.2); }catch(e){}
    setTimeout(function(){ p.os.forEach(function(o){ try{ o.stop(); }catch(e){} }); try{ p.g.disconnect(); }catch(e){} },1100); }
  function bell(tr){ var a=A(); if(!a) return; var t=MUS.on&&MUS.src?grid():a.currentTime, f=note(tr,streak%(tr.scale.length*2));
    tone(f,0.55,"sine",0.2,t); tone(f*2,0.3,"sine",0.05,t); tone(f/2,0.4,"triangle",0.06,t); }
  // level 2, the studio: chiptune voices in the track's scale, locked to its tempo, while a quiet bass walks its bass notes
  function chip(tr,kind){ var a=A(); if(!a) return; var t=grid(), f=note(tr,streak%(tr.scale.length*2));
    if(kind==="string"){ var o=a.createOscillator(), v=a.createGain(), fl=a.createBiquadFilter(), lf=a.createOscillator(), lg=a.createGain();
      o.type="sawtooth"; o.frequency.setValueAtTime(f,t); fl.type="lowpass"; fl.frequency.value=800+tr.bright*0.6; lf.frequency.value=6.2; lg.gain.value=f*0.011; lf.connect(lg); lg.connect(o.frequency);
      env(v,t,0.03,0.26,0.15); o.connect(fl); fl.connect(v); v.connect(master); o.start(t); lf.start(t); o.stop(t+0.36); lf.stop(t+0.36); }
    else { tone(f,0.09,"square",0.15,t); tone(f*2,0.07,"square",0.08,t+seq.spb); } }
  // level 3, the mainstage: the track's own harmony as a club stab over a kick and an off-beat bass, pitched to 124 BPM
  function stab(tr,sub){ var a=A(); if(!a) return; var t=grid(), ch=MUS.on?[tr.tonic,[tr.tonic,(tr.tonic+7)%12,(tr.tonic+2)%12]]:tr.prog[seq.bar%tr.prog.length], f=a.createBiquadFilter(), v=a.createGain(), pk=1500+tr.bright*0.85;
    f.type="lowpass"; f.Q.value=5; f.frequency.setValueAtTime(420,t); f.frequency.exponentialRampToValueAtTime(pk,t+0.03); f.frequency.exponentialRampToValueAtTime(650,t+0.42);
    env(v,t,0.01,0.5,0.15); f.connect(v); v.connect(master);
    [48+ch[0]].concat(ch[1].map(function(pc){ return 60+pc; })).forEach(function(m){ [-9,0,9].forEach(function(dc){ var o=a.createOscillator(); o.type="sawtooth"; o.frequency.value=hz(m); o.detune.value=dc; o.connect(f); o.start(t); o.stop(t+0.6); }); });
    if(sub&&!MUS.on) tone(hz(36+ch[0]),0.38,"sine",0.3,t); }
  function kick(at){ var a=ac, o=a.createOscillator(), v=a.createGain(); o.frequency.setValueAtTime(130,at); o.frequency.exponentialRampToValueAtTime(45,at+0.12);
    v.gain.setValueAtTime(0.55,at); v.gain.exponentialRampToValueAtTime(0.0001,at+0.32); o.connect(v); v.connect(master); o.start(at); o.stop(at+0.35); }
  function bassNote(pc,at,len,g,type){ var a=ac, o=a.createOscillator(), v=a.createGain(), fl=a.createBiquadFilter(); o.type=type; o.frequency.setValueAtTime(hz(36+pc),at);
    fl.type="lowpass"; fl.frequency.value=type==="sawtooth"?320:900; env(v,at,0.008,len,g); o.connect(fl); fl.connect(v); v.connect(master); o.start(at); o.stop(at+len+0.05); }
  function stepAt(n,t){ var tr=T(), s=n%16, bar=Math.floor(n/16), ch=tr.prog[bar%tr.prog.length]; if(s===0) seq.bar=bar;
    var kind=bedKind();
    if(kind==="chip"){ if(s%2===0) bassNote(ch[0],t,seq.spb*1.6,s%4===0?0.2:0.11,"triangle"); }
    else if(kind==="club"){ if(s%4===0) kick(t); if(s%4===2) bassNote(ch[0],t,seq.spb*1.7,0.2,"sawtooth"); } }
  function seqStop(){ if(seq.timer){ clearInterval(seq.timer); seq.timer=0; } seq.on=false; }
  function seqStart(bpm){ var a=A(); if(!a) return; seqStop(); seq.spb=60/bpm/4; seq.origin=a.currentTime+0.08; seq.next=seq.origin; seq.step=0; seq.bar=0; seq.on=true;
    seq.timer=setInterval(function(){ if(!ac||!seq.on) return; while(seq.next<ac.currentTime+0.16){ stepAt(seq.step,seq.next); seq.step++; seq.next+=seq.spb; } },35); }
  function bedStart(){ if(!sndOn) return; if(musStart()){ seqStop(); padStop(); return; } var tr=T(), kind=bedKind(); if(kind==="pad"){ seqStop(); padStart(tr); } else { padStop(); seqStart(gbpm()); } }
  function bedStop(){ seqStop(); padStop(); musStop(0.25); MUS.want=""; }
  function sCatch(kind){ var tr=T(); if(lvl===0) bell(tr); else if(lvl===1) chip(tr,kind); else stab(tr,kind==="sub"); }
  function sBad(){ var m=36+T().tonic; noise(0.22,0.5,900); tone(hz(m+1),0.25,"square",0.26,0,hz(m-12)); }
  function sMiss(){ var f=hz(60+T().tonic); tone(f,0.14,"triangle",0.2,0,f*2/3); }
  function sLevel(n){ var a=A(); if(!a) return; var tr=T(), t=a.currentTime, k=tr.scale.length; [0,2,4,k].forEach(function(i,j){ tone(note(tr,i),0.13,n===0?"triangle":"square",0.22,t+j*0.09); }); if(n===2) noise(0.9,0.1,4000); }
  function sOver(){ var a=A(); if(!a) return; var tr=T(), t=a.currentTime, k=tr.scale.length; [k,4,2,0,-2].forEach(function(i,j){ tone(note(tr,i),0.17,"square",0.2,t+j*0.11); }); }
  // ---------- the tracks themselves (14 Nov 2026) ----------
  // Every level plays the excerpt of its own track as a seamless eight-bar loop, and the game clock is locked to that audio:
  // spawns, landings and flashes sit on the real kick. The synth bed above is the fallback while a track loads or if it cannot load.
  // MB per track: the first beat in the excerpt (seconds: the kick's click plus 10 ms, measured), the beat the loop starts on,
  // and five landmarks of the file. Set USE_TRACKS to false to go back to the synth bed.
  var USE_TRACKS=true, LOOPB=32, MLE=[0.0005,0.001,0.002,0.004,0.008];
  var MB={elysium:[0.0297,6,[0.3797,0.4562,0.5582,0.634,0.9028]],bartender:[0.2491,3,[0.3158,0.5038,0.7592,0.7944,1.0653]],flybar:[0.0303,5,[0.5295,0.5662,0.6277,0.8605,1.0644]],nothinghappens:[0.3118,4,[0.3526,0.4489,0.5768,0.7415,0.8473]],unreve:[0.2714,2,[0.3361,0.4357,0.6135,0.7759,0.8888]],createuniverse:[0.4708,2,[0.4845,0.5189,0.6891,0.8989,1.0207]],leapoffaith:[0.3422,4,[0.3745,0.4594,0.6966,0.8421,1.0354]],whoweare:[0.1103,4,[0.4237,0.5327,0.6311,0.7838,1.0229]]};
  function musShift(buf,lm){   // browsers decode an MP3 some milliseconds apart: the landmarks (when the running energy reaches fixed amounts) tell by how much
    try{ var a=buf.getChannelData(0), sr=buf.sampleRate, n=Math.min(a.length,Math.floor(1.6*sr)), ce=0, j=0, d=[], i;
      for(i=0;i<n&&j<5;i++){ ce+=a[i]*a[i]/sr; while(j<5&&ce>=MLE[j]){ d.push(i/sr-lm[j]); j++; } }
      if(d.length<3) return 0; d.sort(function(x,y){ return x-y; }); var md=d[d.length>>1]; return Math.abs(md)<0.08?md:0; }catch(e){ return 0; } }
  function musLoop(k,buf){ var m=MB[k], sr=buf.sampleRate, spb=60/TD.tracks[k].bpm, sh=musShift(buf,m[2]), ph=m[0]+sh, lead=0.016, xf=Math.round(0.016*sr),
      s0=Math.round((ph+m[1]*spb-lead)*sr), n=Math.round(LOOPB*spb*sr); if(s0-xf<0||s0+n>buf.length) return null;
    var out=ac.createBuffer(buf.numberOfChannels,n,sr);
    for(var ch=0;ch<buf.numberOfChannels;ch++){ var a=buf.getChannelData(ch), o=out.getChannelData(ch), i; o.set(a.subarray(s0,s0+n));
      for(i=0;i<xf;i++){ var w=i/xf; o[n-xf+i]=o[n-xf+i]*(1-w)+a[s0-xf+i]*w; } }   // the end of the loop fades into what came before its start: no click at the seam
    return {b:out,lead:lead,ph:ph,sh:sh}; }
  function musLoad(k,cb){ if(!USE_TRACKS||!MB[k]) return; var L=MUS.lib[k]; if(L){ if(L.b||L.ready){ if(cb) cb(); } else if(cb&&!L.fail) L.q.push(cb); return; }
    var a=A(); if(!a) return; L=MUS.lib[k]={q:cb?[cb]:[],b:null,el:null,ready:false,fail:false};
    function done(){ var q=L.q; L.q=[]; q.forEach(function(f){ try{ f(); }catch(e){} }); }
    function viaEl(){ try{ var el=new Audio(); el.preload="auto"; el.loop=true; el.addEventListener("canplaythrough",function h(){ el.removeEventListener("canplaythrough",h); L.ready=true; done(); }); el.addEventListener("error",function(){ L.fail=true; L.el=null; }); el.src="audio/"+k+".mp3"; L.el=el; el.load(); }catch(e){ L.fail=true; } }
    if(!window.fetch||location.protocol==="file:"){ viaEl(); return; }
    fetch("audio/"+k+".mp3").then(function(r){ if(!r.ok) throw 0; return r.arrayBuffer(); })
      .then(function(ab){ return new Promise(function(ok,no){ a.decodeAudioData(ab,ok,no); }); })
      .then(function(buf){ var lp=musLoop(k,buf); if(!lp) throw 0; L.b=lp; done(); })
      .catch(function(){ if(!L.b) viaEl(); }); }
  function musPre(list){ var keep={}; (list||[]).forEach(function(tr){ if(tr&&tr.k) keep[tr.k]=1; });
    Object.keys(MUS.lib).forEach(function(k){ if(!keep[k]&&k!==MUS.key) delete MUS.lib[k]; });
    if(!sndOn||!USE_TRACKS) return; var ks=Object.keys(keep), i=0; (function next(){ if(i<ks.length) musLoad(ks[i++],function(){ setTimeout(next,500); }); })(); }
  // how open the track sounds: muffled at the start of a level, wide open at its goal; the dust storm muffles it too
  function musCut(){ var p; if(game===1){ p=lvl<2?Math.min(1,caught/LV[lvl].goal):1; return lvl===0?460+2400*p*p:lvl===1?2600+9000*p*p:(EN.bp>0?20000*Math.pow(0.03,EN.bp):20000); }
    if(game===2) return R&&R.zone===1?1250:20000;
    if(V&&V.fs) return fsCut();   // zone 5 (zone5 block)
    p=(V&&lvl<2)?Math.min(1,V.zc/VZ[lvl].goal):1; return lvl===0?800+3000*p*p:lvl===1?3200+9000*p*p:20000; }
  function musTone(){ if(!MUS.on||!MUS.f||!ac) return; var t=ac.currentTime; MUS.f.frequency.setTargetAtTime(musCut(),t,0.25); MUS.lg.gain.setTargetAtTime(game===1&&lvl===0?0.09:0,t,0.3); }   // the clinic breathes at 6 Hz, theta
  function musLevel(){
    if(MUS.on){ var ct=MUS.src?ac.currentTime:MUS.el?MUS.el.currentTime:0, nw=performance.now();   // watchdog: if the audio stops advancing, the game must not stop with it
      if(ct!==MUS.ect){ MUS.ect=ct; MUS.etm=nw; } else if(nw-MUS.etm>900){ var L0=MUS.lib[MUS.key]; if(MUS.el&&L0){ L0.fail=true; L0.ready=false; } MUS.hold=nw+6000; musStop(0.01); if(st==="play") bedStart(); return; } }
    if(MUS.on&&MUS.an){ MUS.an.getByteFrequencyData(MUS.fb); var v=(MUS.fb[0]+MUS.fb[1])/510; MUS.av+=(v-MUS.av)*0.04; var p=Math.max(0,Math.min(1,(v-MUS.av)*7)); MUS.lv+=(p-MUS.lv)*(p>MUS.lv?0.7:0.16); } else MUS.lv*=0.9; }   // rises with each kick, not with the steady bass
  function musStart(){ if(!USE_TRACKS||!sndOn||(MUS.hold&&performance.now()<MUS.hold)) return false; var a=A(); if(!a) return false; var tr=T(), k=tr.k; if(!k||!MB[k]) return false;
    var bpm=gbpm(), rate=bpm/tr.bpm, L=MUS.lib[k]; MUS.want=k;
    if(MUS.on&&MUS.key===k&&Math.abs(MUS.rate-rate)<1e-6){ musTone(); return true; }
    if(!L||(!L.b&&!L.ready)){ if(MUS.on&&MUS.key!==k) musStop(0.15);   // the next track is not loaded yet: the synth bed fills in at the right tempo until it is
      if(!L||!L.fail) musLoad(k,function(){ if(st==="play"&&sndOn&&MUS.want===k&&MUS.key!==k) bedStart(); }); return false; }
    musStop(0.15); var t=a.currentTime+0.05;
    if(L.b){ var src=a.createBufferSource(), f=a.createBiquadFilter(), g=a.createGain(), lfo=a.createOscillator(), lg=a.createGain(), an=a.createAnalyser();
      src.buffer=L.b.b; src.loop=true; src.playbackRate.value=rate; f.type="lowpass"; f.Q.value=0.7; f.frequency.value=musCut();
      g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(0.34,t+0.25); lfo.frequency.value=6; lg.gain.value=0; lfo.connect(lg); lg.connect(g.gain);
      an.fftSize=256; an.smoothingTimeConstant=0.15; src.connect(f); f.connect(g); g.connect(a.destination); g.connect(an); src.start(t); lfo.start(t);
      MUS.src=src; MUS.f=f; MUS.g=g; MUS.lfo=lfo; MUS.lg=lg; MUS.an=an; MUS.fb=new Uint8Array(an.frequencyBinCount); MUS.t0=t+L.b.lead/rate; MUS.el=null; }
    else { var el=L.el; try{ el.currentTime=0; el.volume=0.34; el.playbackRate=rate; if("preservesPitch" in el) el.preservesPitch=false; else if("webkitPreservesPitch" in el) el.webkitPreservesPitch=false; var pr=el.play(); if(pr&&pr.catch) pr.catch(function(){ L.fail=true; L.ready=false; if(MUS.el===el){ MUS.hold=performance.now()+6000; musStop(0.01); if(st==="play") bedStart(); } }); }catch(e){ return false; }
      MUS.el=el; MUS.src=null; MUS.f=null; MUS.an=null; MUS.ph=MB[k][0]; }
    MUS.on=true; MUS.ect=-1; MUS.etm=performance.now(); MUS.key=k; MUS.rate=rate; MUS.spb=60/bpm; MUS.lat=(a.outputLatency||a.baseLatency||0.015)-0.02; CK.spb=MUS.spb; seq.spb=MUS.spb/4; lastSpawnB=-1; MS.S=1; MS.ap=1; MS.spb0=MUS.spb;   // sound reaches the ear late, the picture reaches the eye about a frame late (19 Nov: this clock line had slipped into the comment)
    master.gain.setTargetAtTime(0.24,a.currentTime,0.05); musTone(); return true; }
  function musStop(fade){ if(!MUS.on) return; MUS.on=false; var a=ac, t=a?a.currentTime:0, f=fade||0.2;
    if(MUS.src){ var s=MUS.src, g=MUS.g, l=MUS.lfo; try{ g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0.0001,t,f/4); }catch(e){} setTimeout(function(){ try{ s.stop(); l.stop(); g.disconnect(); }catch(e){} },f*1000+150); MUS.src=null; }
    if(MUS.el){ try{ MUS.el.pause(); }catch(e){} MUS.el=null; }
    if(master&&a) master.gain.setTargetAtTime(0.15,t,0.05);
    CK.origin=performance.now()/1000; lastBeat=-1; MUS.lv=0; MUS.key=""; }
  // the whole picture breathes with the kick: a slight zoom and a pink edge glow, driven by the track's own bass
  function view(ns){ var z=(st==="play"&&!calm)?1+0.012*Math.max(beatFlash*0.7,MUS.lv):1; c.setTransform(S*z,0,0,S*z,cv.width*(1-z)/2+(ns?0:JJ.sx()*S),cv.height*(1-z)/2+(ns?0:JJ.sy()*S)); }
  function pulseFx(){ if(st!=="play"||calm) return; var k=Math.max(beatFlash*0.5,MUS.lv); if(k<0.03) return; c.setTransform(S,0,0,S,0,0);
    var g=c.createRadialGradient(GW/2,GH/2,GH*0.34,GW/2,GH/2,GH*0.74); g.addColorStop(0,"rgba(228,0,124,0)"); g.addColorStop(1,"rgba(228,0,124,"+(0.3*k).toFixed(3)+")"); c.fillStyle=g; c.fillRect(0,0,GW,GH); }
  document.addEventListener("ss:audio",function(ev){ if(ev.detail!=="arcade"&&st==="play") pause(); });   // another sound source took over
  // ---------- art pack: the bridge for pictures, sprite sheets and video loops made elsewhere ----------
  // #arcadeArt lists files by slot. A slot that has a file is drawn from it; every other slot keeps its drawn shape, so the games
  // work with an empty list. Slots: g1.bg0-2, g1.bow, g1.<item kind>; g2.bg0-3, g2.runner, g2.bike, g2.devil, g2.barrel, g2.car0-4, g2.vinyl;
  // g3.bg0-2, g3.violin, g3.ring, g3.ringGold, g3.dust. Entry: {"src":"img/arcade/x.webp","frames":8,"fps":12} or {"src":"….mp4","video":true}.
  var ART={s:{},go:null}; ART.go=(function(){ var done=0; return function(){ if(done) return; done=1; var d={}; try{ d=JSON.parse(document.getElementById("arcadeArt").textContent).files||{}; }catch(e){}
    Object.keys(d).forEach(function(k){ var f=d[k], o={ok:false,n:Math.max(1,f.frames||1),fps:f.fps||12,f:f,w:1,h:1};
      if(f.video){ var v=document.createElement("video"); v.muted=true; v.loop=true; v.playsInline=true; v.setAttribute("playsinline",""); v.preload="auto"; v.addEventListener("canplay",function(){ o.ok=true; o.w=v.videoWidth; o.h=v.videoHeight; }); v.src=f.src; o.el=v; }
      else { var im=new Image(); im.onload=function(){ o.ok=true; o.w=im.naturalWidth/o.n; o.h=im.naturalHeight; }; im.src=f.src; o.el=im; }
      ART.s[k]=o; }); }; })();   // called when the cabinet comes near the screen, or when a game starts: a megabyte the opening page no longer carries
  function art(k){ var o=ART.s[k]; return o&&o.ok?o:null; }
  // a sprite centred on x and standing on y (centred on y when mid is set), hh game pixels high; fr picks a frame, otherwise the sheet runs at its fps
  function spr(k,x,y,hh,t,mid,fr){ var o=art(k); if(!o) return false; var i=fr!==undefined?Math.max(0,Math.min(o.n-1,fr|0)):(o.n>1?Math.floor(t*o.fps)%o.n:0), w=hh*o.w/o.h;
    c.drawImage(o.el,i*o.w,0,o.w,o.h,x-w/2,mid?y-hh/2:y-hh,w,hh); return true; }
  // an art car takes its width from its picture, so the picture is never stretched
  function carFit(cr){ var ao=art("g2.car"+cr.k); if(ao) cr.w=Math.max(64,Math.min(176,Math.round((cr.h+2)*ao.w/ao.h))); return cr; }
  // game 3 over a backdrop: only the moving ground lines, so the flight still has speed
  function vGrid(z,k){ var hz=GH*0.6; c.strokeStyle=z===2?"rgba(228,0,124,"+(0.45*k).toFixed(3)+")":"rgba(255,211,107,"+(0.22*k).toFixed(3)+")"; c.lineWidth=1;
    var off=(((beatPos()*0.25)%1)+1)%1; for(var j=0;j<10;j++){ var q=(j+off)/10, y=hz+(GH-hz)*q*q; c.globalAlpha=0.2+0.8*q; c.beginPath(); c.moveTo(0,y); c.lineTo(GW,y); c.stroke(); } c.globalAlpha=1; }
  // a backdrop for the whole screen: a picture or a video fills it; a strip wider than the screen scrolls with sc (in screen widths)
  function backdrop(k,sc){ var o=art(k); if(!o) return false; if(o.f.video&&o.el.paused&&st==="play"){ try{ var pr=o.el.play(); if(pr&&pr.catch) pr.catch(function(){}); }catch(e){} }
    var w=o.w*GH/o.h; if(w<=GW*1.25){ var s2=Math.max(GW/o.w,GH/o.h), ww=o.w*s2, hh=o.h*s2; c.drawImage(o.el,(GW-ww)/2,(GH-hh)/2,ww,hh); }
    else { var off=(((sc||0)*GW)%w+w)%w; c.drawImage(o.el,-off,0,w,GH); if(w-off<GW) c.drawImage(o.el,w-off,0,w,GH); } return true; }
  // ---------- layout ----------
  function size(){ dpr=Math.min(coarse?1.5:2,window.devicePixelRatio||1); var w=cv.clientWidth, h=cv.clientHeight; if(!w||!h) return; var nw=Math.round(w*dpr), nh=Math.round(h*dpr); if(nw===cv.width&&nh===cv.height) return; cv.width=nw; cv.height=nh; S=cv.width/GW; if(st!=="play"&&st!=="attract") render(performance.now()/1000,0); }
  // ---------- items ----------
  function spawn(kind,x,sp,y0){ items.push({k:kind,x:x,y:y0===undefined?-20:y0,v:sp,ph:enR()*6.28,n:(enR()*4)|0,done:0}); }
  function pick(a){ return a[(Math.random()*a.length)|0]; }
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function fallV(){ return 456/(4*CK.spb); }
  function spawnStep(dt){ var L=LV[lvl], ramp=lvl===2?(1+Math.min(0.55,tLevel/80))*enRamp():1+Math.min(0.2,tLevel/120);
    if(EN.rest>0){ EN.rest-=dt; return; }
    if(lvl===0){ var b0=Math.floor(beatPos()/2); if(b0===lastSpawnB) return; lastSpawnB=b0; var bad0=enR()<L.bad; spawn(bad0?"static":"theta",enRnd(26,GW-26),456/(10*CK.spb)); return; }
    var sub=lvl===2?2:1, bi=Math.floor(beatPos()*sub); if(bi===lastSpawnB) return; lastSpawnB=bi; beatN++;
    var fv=fallV()*ramp, y0=436-456*ramp, q16=fv*CK.spb/4;   // faster items start higher up, so each one still reaches the bow on a beat
    if(lvl===1){ var pat=[1,0,2,0,1,0,0,3], p=pat[beatN%8], lane=function(i){ return 30+((i+((beatN/8)|0)*2)%6)*60; };
      if(p===1){ spawn(enR()<L.bad?"feedback":enPick(L.good),lane(beatN%6),fv,y0); }
      else if(p===2){ var a=(enR()*5)|0; spawn("string",lane(a),fv,y0); spawn(enR()<L.bad?"feedback":"string",lane(a+2),fv,y0); }
      else if(p===3){ for(var k=0;k<3;k++) spawn(k===1&&enR()<L.bad?"feedback":"pedal",lane(k*2+1),fv,y0-k*q16); } }   // a run of three sixteenth notes
    else enStep(L,bi,fv,y0,q16); }
  // ---------- drawing ----------
  function bg(t){ var g; if(st!=="attract"&&backdrop("g1.bg"+lvl)){ var vl=ART.s["g1.bg"+lvl].f.veil; vl=(vl===undefined?0.28:vl)-(calm?0:0.13*Math.max(beatFlash*0.6,MUS.lv)); if(vl>0){ c.fillStyle="rgba(0,0,0,"+vl.toFixed(3)+")"; c.fillRect(0,0,GW,GH); } return; }
    if(lvl===0||st==="attract"){ g=c.createLinearGradient(0,0,0,GH); g.addColorStop(0,"#0d0a24"); g.addColorStop(1,"#030208"); c.fillStyle=g; c.fillRect(0,0,GW,GH);
      c.strokeStyle="rgba(223,193,102,.12)"; c.lineWidth=1; for(var w=0;w<4;w++){ c.beginPath(); for(var x=0;x<=GW;x+=8){ var y=90+w*95+Math.sin(x/40+t*0.6+w)*10; x?c.lineTo(x,y):c.moveTo(x,y); } c.stroke(); } }
    else if(lvl===1){ c.fillStyle="#050407"; c.fillRect(0,0,GW,GH); c.strokeStyle="rgba(255,255,255,.06)"; for(var s=0;s<4;s++){ var sx=60+s*80; c.beginPath(); c.moveTo(sx+Math.sin(t*9+s)*0.6,0); c.lineTo(sx,GH); c.stroke(); }
      c.strokeStyle="rgba(122,255,200,.08)"; for(var r=0;r<3;r++){ var rr=((((beatPos()+r)%3)+3)%3)*60; c.beginPath(); c.arc(GW/2,GH*0.45,rr,0,7); c.stroke(); } }
    else { c.fillStyle="#000"; c.fillRect(0,0,GW,GH); var hz=GH*0.42;
      c.strokeStyle="rgba(228,0,124,.35)"; c.lineWidth=1; var off=((beatPos()%1)+1)%1;
      for(var i=0;i<12;i++){ var k=(i+off)/12, y=hz+(GH-hz)*k*k; c.globalAlpha=0.25+0.75*k; c.beginPath(); c.moveTo(0,y); c.lineTo(GW,y); c.stroke(); }
      c.globalAlpha=0.5; for(var j=-8;j<=8;j++){ c.beginPath(); c.moveTo(GW/2+j*14,hz); c.lineTo(GW/2+j*80,GH); c.stroke(); } c.globalAlpha=1;
      var sun=c.createRadialGradient(GW/2,hz,4,GW/2,hz,120); sun.addColorStop(0,"rgba(228,0,124,.35)"); sun.addColorStop(1,"rgba(228,0,124,0)"); c.fillStyle=sun; c.fillRect(0,hz-120,GW,240);
      if(!calm){ var bp=((beatPos()%1)+1)%1; if(bp<0.12){ c.fillStyle="rgba(228,0,124,"+(0.16*(1-bp/0.12)).toFixed(3)+")"; c.fillRect(0,0,GW,GH); } } } }
  function glow(x,y,r,col){ var g=c.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,col); g.addColorStop(1,"rgba(0,0,0,0)"); c.fillStyle=g; c.fillRect(x-r,y-r,2*r,2*r); }
  function item(it,t){ var x=it.x, y=it.y; if(it.gd&&enItem(it,t)) return; if(spr("g1."+it.k,x,y,(HALF[it.k]||10)*2.8,t,1)) return;
    switch(it.k){
      case "theta": glow(x,y,22,"rgba(223,193,102,.35)"); c.strokeStyle="#ffd36b"; c.lineWidth=1.6; c.beginPath(); c.arc(x,y,10,0,7); c.stroke();
        c.beginPath(); for(var i=-7;i<=7;i++){ var yy=y+Math.sin(i/2.2+t*5)*3.5; i===-7?c.moveTo(x+i,yy):c.lineTo(x+i,yy); } c.stroke(); break;
      case "static": c.fillStyle="rgba(160,160,170,.85)"; for(var q=0;q<14;q++) c.fillRect(x-9+((q*7+((t*30)|0)*3)%18),y-9+((q*11+((t*24)|0)*5)%18),2.5,2.5);
        c.strokeStyle="rgba(200,200,210,.4)"; c.strokeRect(x-10,y-10,20,20); break;
      case "string": var col=NCOL[it.n]; glow(x,y,18,"rgba(255,255,255,.12)"); c.strokeStyle=col; c.lineWidth=2; c.beginPath(); c.moveTo(x+Math.sin(t*40)*1.2,y-14); c.lineTo(x,y+14); c.stroke();
        c.fillStyle=col; c.font="600 10px 'IBM Plex Mono',monospace"; c.textAlign="center"; c.fillText(NOTES[it.n],x+9,y+3); break;
      case "pedal": c.fillStyle="#1d1d24"; c.fillRect(x-12,y-8,24,16); c.strokeStyle="#7affc8"; c.lineWidth=1; c.strokeRect(x-12,y-8,24,16);
        var on=((t*6)|0)%2; c.fillStyle=on?"#7affc8":"#1f5a46"; c.beginPath(); c.arc(x-6,y-3,2,0,7); c.fill(); c.fillStyle="#999"; c.beginPath(); c.arc(x+5,y+2,3.2,0,7); c.fill(); break;
      case "feedback": glow(x,y,20,"rgba(255,40,40,.35)"); c.strokeStyle="#ff3b3b"; c.lineWidth=2; c.beginPath(); for(var z=0;z<7;z++){ var zx=x-13+z*4.3, zy=y+(z%2?-6:6)*(0.7+0.3*Math.sin(t*30)); z?c.lineTo(zx,zy):c.moveTo(zx,zy); } c.stroke(); break;
      case "vinyl": glow(x,y,22,"rgba(228,0,124,.3)"); c.fillStyle="#0a0a0a"; c.beginPath(); c.arc(x,y,14,0,7); c.fill(); c.strokeStyle="rgba(255,255,255,.14)"; c.lineWidth=.6;
        for(var g2=6;g2<14;g2+=2.5){ c.beginPath(); c.arc(x,y,g2,0,7); c.stroke(); } c.fillStyle="#E4007C"; c.beginPath(); c.arc(x,y,4.5,0,7); c.fill();
        var a2=t*8+it.ph; c.strokeStyle="rgba(255,255,255,.5)"; c.lineWidth=1; c.beginPath(); c.arc(x,y,11,a2,a2+0.6); c.stroke(); c.fillStyle="#000"; c.beginPath(); c.arc(x,y,1,0,7); c.fill(); break;
      case "sub": glow(x,y,30,"rgba(228,0,124,.3)"); c.strokeStyle="#E4007C"; c.lineWidth=3; c.beginPath(); for(var s2=-22;s2<=22;s2+=2){ var sy=y+Math.sin(s2/7+t*10)*4; s2===-22?c.moveTo(x+s2,sy):c.lineTo(x+s2,sy); } c.stroke();
        c.fillStyle="#fff"; c.font="600 8px 'IBM Plex Mono',monospace"; c.textAlign="center"; c.fillText("SUB",x,y-8); break;
      case "clip": glow(x,y,22,"rgba(255,30,30,.4)"); c.fillStyle="#d61f1f"; c.fillRect(x-12,y-9,24,18); c.fillStyle="#fff"; c.font="700 8px 'IBM Plex Mono',monospace"; c.textAlign="center"; c.fillText("CLIP",x,y+3); break; } }
  /* item 112: a bow stick with LEDs between two points */
  function ledLine(x0,y0,x1,y1,n,r){ var f=window.__ssLed, i, q, u; c.save(); c.strokeStyle="#2a1608"; c.lineWidth=Math.max(1,r*0.9); c.lineCap="round"; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke();
    if(f){ c.globalCompositeOperation="lighter"; for(i=0;i<n;i++){ q=f(i,n,calm?1000:0); u=0.06+0.88*i/(n-1); c.globalAlpha=0.2+0.8*q.b; c.fillStyle=(q.c||"hsl("+q.h+",100%,"+q.l+"%)"); c.beginPath(); c.arc(x0+(x1-x0)*u,y0+(y1-y0)*u,r*(0.7+0.8*q.b),0,6.2832); c.fill(); } } c.restore(); }
  function ledBow(x,y,half){ var f=window.__ssLed, n=14, i, q; if(!f||calm) return; c.save(); c.globalCompositeOperation="lighter";
    for(i=0;i<n;i++){ q=f(i,n); c.globalAlpha=0.14+0.86*q.b; c.fillStyle=(q.c||"hsl("+q.h+",100%,"+q.l+"%)"); c.beginPath(); c.arc(x-half+i*(2*half/(n-1)),y-3,1.1+1.4*q.b,0,6.2832); c.fill(); } c.restore(); }
  function bow(t){ var y=GH-44, x=bx, L=46, hot=Math.max(0,Math.min(1,demo));
    if(hot>0) glow(x,y,60,"rgba(228,0,124,"+(0.35*hot).toFixed(3)+")"); var bo=art("g1.bow"); if(bo){ var bw=106, bh=Math.max(9,bw*bo.h/bo.w); c.drawImage(bo.el,0,0,bo.w,bo.h,x-bw/2,y-bh/2,bw,bh); ledBow(x,y+3,bw*0.4); return; }
    c.strokeStyle="rgba(240,235,220,.9)"; c.lineWidth=1.4; c.beginPath(); c.moveTo(x-L+8,y+5); c.lineTo(x+L-2,y+4); c.stroke();     // hair
    var g=c.createLinearGradient(0,y-4,0,y+2); g.addColorStop(0,"#b0602a"); g.addColorStop(1,"#5a2a0e"); c.strokeStyle=g; c.lineWidth=3;
    c.beginPath(); c.moveTo(x-L,y+1); c.quadraticCurveTo(x,y-4,x+L,y+2); c.stroke();                                                  // stick
    c.fillStyle="#111"; c.fillRect(x-L-2,y-2,12,9); c.fillStyle="#e8e2d0"; c.beginPath(); c.arc(x-L+4,y+2.5,1.6,0,7); c.fill();       // frog with eye
    c.fillStyle="#f2efe6"; c.beginPath(); c.moveTo(x+L,y-1); c.lineTo(x+L+4,y+5); c.lineTo(x+L-2,y+5); c.closePath(); c.fill();        // tip
    if(lvl===2&&!calm){ c.fillStyle="rgba(228,0,124,.8)"; for(var i=0;i<6;i++){ var lx=x-L+10+i*14; c.fillRect(lx,y+7,6,1.5); } }
    ledBow(x,y+2,L-10); }
  function hud(t){ c.fillStyle="rgba(0,0,0,.55)"; c.fillRect(0,0,GW,30); c.textAlign="left"; c.font="500 11px 'IBM Plex Mono',monospace"; c.fillStyle="#fff";
    c.fillText(String(score).padStart(6,"0"),10,19); c.fillStyle="#E4007C"; c.fillText("x"+mult(),70,19);
    c.textAlign="center"; c.fillStyle="rgba(255,255,255,.7)"; c.font="500 9px 'IBM Plex Mono',monospace"; c.fillText((lvl===2&&EN.g>0?enHud():"L"+(lvl+1)+" · "+LV[lvl].n).toUpperCase(),GW/2,19);
    var ew=74, ex=GW-ew-10; c.strokeStyle="rgba(255,255,255,.35)"; c.lineWidth=1; c.strokeRect(ex,11,ew,9);
    var ec=energy>50?"#7affc8":energy>25?"#ffd36b":"#ff3b3b"; c.fillStyle=ec; c.fillRect(ex+1.5,12.5,(ew-3)*energy/100,6);
    if(energy<=25&&!calm&&((t*4)|0)%2){ c.fillStyle="rgba(255,59,59,.12)"; c.fillRect(0,30,GW,GH-30); }
    if(lvl<2){ var g=LV[lvl].goal, p=Math.min(1,caught/g); c.fillStyle="rgba(255,255,255,.12)"; c.fillRect(0,30,GW,2); c.fillStyle="#E4007C"; c.fillRect(0,30,GW*p,2); } else enBar();
    enGhostDraw(); }
  function wrapTip(s,n){ var w=String(s||"").split(" "), out=[], l=""; for(var i=0;i<w.length;i++){ if(l&&(l+" "+w[i]).length>n){ out.push(l); l=w[i]; } else l=l?l+" "+w[i]:w[i]; } if(l) out.push(l); return out.slice(0,4); }
  function bannerDraw(){ if(banner<=0) return; var a=Math.min(1,banner/0.4, (2.6-banner)/0.3+0.0001); a=Math.max(0,Math.min(1,a)); var L=game===2?ZN[R.zone]:game===3?VZ[lvl]:LV[lvl], num=game===2?R.zone:lvl;
    var tl=wrapTip(L.tip,56), ex=(tl.length-1)*13;
    c.save(); c.globalAlpha=a; c.fillStyle="rgba(0,0,0,.62)"; c.fillRect(0,GH*0.3,GW,GH*0.345+ex); c.textAlign="center";
    c.fillStyle="#E4007C"; c.font="600 12px 'IBM Plex Mono',monospace"; c.fillText((game>=2?"ZONE ":"LEVEL ")+(num+1),GW/2,GH*0.36);
    c.fillStyle="#fff"; c.font="600 30px 'Ballet Mecanique','Chivo',sans-serif"; c.fillText(L.n,GW/2,GH*0.43,GW-24);
    c.fillStyle="rgba(255,255,255,.62)"; c.font="500 10px 'IBM Plex Mono',monospace"; c.fillText(L.s.toUpperCase(),GW/2,GH*0.48);
    c.fillStyle="rgba(255,255,255,.75)"; c.font="400 11px 'Inter',sans-serif"; for(var ti=0;ti<tl.length;ti++) c.fillText(tl[ti],GW/2,GH*0.54+ti*13,GW-20);
    var tr=T(); if(tr.t){ c.fillStyle="#ff9ccc"; c.font="500 9px 'IBM Plex Mono',monospace"; c.fillText(((MUS.on||MUS.want===tr.k?"♪ now playing “":"♪ sound after “")+tr.t+"”").toUpperCase(),GW/2,GH*0.59+ex,GW-20);
      c.fillStyle="rgba(255,255,255,.6)"; c.fillText((tr.bpm+" BPM"+(tr.key?" · "+tr.key:"")+(gbpm()!==tr.bpm?" · pitched to "+gbpm():"")).toUpperCase(),GW/2,GH*0.62+ex,GW-20); }
    c.restore(); }
  function fxDraw(dt){ for(var i=fx.length-1;i>=0;i--){ var f=fx[i]; f.l-=dt; if(f.l<=0){ fx.splice(i,1); continue; }
      if(f.t){ f.y-=dt*30; c.globalAlpha=Math.min(1,f.l*2); c.fillStyle=f.col; c.font=(f.big?"700 24px":"600 10px")+" 'IBM Plex Mono',monospace"; c.textAlign="center"; if(f.big){ c.strokeStyle="rgba(0,0,0,.75)"; c.lineWidth=4; c.lineJoin="round"; c.strokeText(f.t,f.x,f.y); } c.fillText(f.t,f.x,f.y); c.globalAlpha=1; }
      else { f.x+=f.vx*dt; f.y+=f.vy*dt; f.vy+=200*dt; c.globalAlpha=Math.min(1,f.l*2.5); c.fillStyle=f.col; c.fillRect(f.x-1.5,f.y-1.5,3,3); c.globalAlpha=1; } } }
  // juice216: start
  /* Item 216 (1 Dec 2026): the Schwarz Arcade signature (window.SSJuice, one shared block in the page). If the block is
     missing, the stand-in below does nothing and the old sparks, jitter and flash stay as they were. */
  var JJ=(window.SSJuice&&window.SSJuice.create)?window.SSJuice.create(cv,{calm:calm,max:coarse?180:260,w:GW,h:GH}):
    {step:function(d){ return d; },update:function(){},hit:function(){},burst:function(){},moment:function(){},draw:function(){},post:function(){},light:function(){},clear:function(){},sx:function(){ return 0; },sy:function(){ return 0; },frameMs:function(){ return 0; },stub:1};
  function jjWake(){ if(JJ.stub&&window.SSJuice&&window.SSJuice.create) JJ=window.SSJuice.create(cv,{calm:calm,max:coarse?180:260,w:GW,h:GH}); }   /* item 334 (6 Dec 2026): opened with #nArcade, the arcade can run before the signature block is read; it picks it up at the start of a game */
  var JS0=0, JF0=0, JK0=0, JQ=0, JSC=0, JRUN=0, JBD=0, JBN=0;
  function jjWatch(){   // one watcher for the three games: a hit, a jolt and a chain are answered the same way everywhere
    if(flash>JF0+0.04) JJ.hit(Math.min(1,flash*3.2),"#ff3b3b"); else if(shake>JS0+0.04) JJ.hit(Math.min(1,shake*1.6));
    JS0=shake; JF0=flash;
    if(streak>JK0&&(streak===8||streak===16||streak===32||streak===64)){ JJ.moment("chain",GW/2,GH*0.42); fx.push({x:GW/2,y:GH*0.36,t:"CHAIN "+streak,l:1.1,col:"#E4007C"}); }
    JK0=streak; }
  function jjNear(){ var a=A(), tr=T(); R.bonus+=25; R.nm=(R.nm||0)+1; JJ.moment("pays",PX+10,R.y-18); fx.push({x:PX+34,y:R.y-42,t:"CLOSE +25",l:0.9,col:"#E4007C"});   // a jump that only just clears pays
    if(a){ tone(note(tr,tr.scale.length+2),0.07,"square",0.07,a.currentTime); tone(note(tr,tr.scale.length+4),0.1,"square",0.07,a.currentTime+0.07); } }
  function jjFlag(){ if(JBD<3000) return; var x=PX+(JBD-R.dist); if(x<-24||x>GW+24) return;   // your best distance stands in the world
    JJ.light(c,x,GY-48,26,"#E4007C",0.5); c.strokeStyle="#ffffff"; c.lineWidth=1.5; c.beginPath(); c.moveTo(x,GY); c.lineTo(x,GY-54); c.stroke();
    c.fillStyle="#E4007C"; c.beginPath(); c.moveTo(x,GY-54); c.lineTo(x+20,GY-48); c.lineTo(x,GY-42); c.closePath(); c.fill();
    c.fillStyle="#ffffff"; c.font="600 8px 'IBM Plex Mono',monospace"; c.textAlign="center"; c.fillText("BEST",x,GY-60); }
  function jjRun(dt){ if(JQ){ JQ*=Math.max(0,1-dt*9); if(Math.abs(JQ)<0.02) JQ=0; }
    JSC+=(score-JSC)*Math.min(1,dt*12); if(score-JSC<1) JSC=score;
    if(JBD>=3000&&!JBN&&R.dist>JBD){ JBN=1; JJ.moment("chain",PX,R.y-30); fx.push({x:GW/2,y:GH*0.3,t:"NEW BEST",l:1.6,col:"#ffffff",big:1}); } }
  // juice216: end
  function burst(x,y,col,txt){ if(JJ.on) JJ.burst(x,y,{n:12,speed:150,color:col,color2:"#ffffff",life:0.55}); else for(var i=0;i<(calm?4:10);i++){ var a=Math.random()*6.28, v=40+Math.random()*90; fx.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,l:0.6,col:col}); } if(txt) fx.push({x:x,y:y-12,t:txt,l:0.9,col:col}); }
  // g1encore: start
  /* ===== Game 01, The Mainstage as an encore (item 130, 25 Nov 2026) =====
     Martin: level 3 got boring after a while; a Golden Record theme after a while; faster and faster until nobody beats it;
     and more reasons to come back. What this block adds, all for Game 01:
       - a drop every 16 bars: +4 BPM (the track is pitched like on a deck), a new pattern, less energy back per catch
       - after drop 4 the Golden Record turns behind the bow: 16 2/3, 33 1/3, 45, 78 rpm, and its grooves bend what falls
       - after 78 rpm the run-out groove: faster every four bars, nothing comes back, so every run ends
       - perfect catches, chords, a pop when the multiplier steps up, one encore per run, a ghost of your best run
       - today's set: the first run of a day has the same notes for everyone, no twist
     Kept in this browser only (localStorage "ss-encore"). Invented names only (rule 1).
     Source: source/g1encore/encore.js, put into the page by source/g1encore/apply.py. Story: source/g1encore/README.md */
  var ENKEY="ss-encore";
  var ENS=[{b:124,n:16,r:2,a:0},{b:128,n:16,r:1.75,a:0},{b:132,n:16,r:1.5,a:0},{b:136,n:16,r:1.25,a:0},
    {b:140,n:16,r:1,a:14,rpm:16.667,t:"16⅔ rpm"},{b:146,n:16,r:0.75,a:24,rpm:33.333,t:"33⅓ rpm"},{b:152,n:16,r:0.5,a:34,rpm:45,t:"45 rpm"},{b:160,n:16,r:0.25,a:44,rpm:78,t:"78 rpm"}];
  var ENM=[[1,0,1,1,0,1,0,1],[1,0,1,1,0,1,1,1],[1,1,1,0,1,1,0,1],[1,1,1,1,0,1,1,1],[1,0,1,1,0,1,1,1],[1,1,1,0,1,1,1,1],[1,1,1,1,1,1,0,1],[1,1,1,1,1,1,1,1]];
  var ENJ=[0,92,104,116,104,114,124,136];
  var EN={g:0,st:0,rest:0,bp:0,skip:0,gold:0,rot:0,lx:GW/2,dir:1,mx:0,cid:0,cx:0,perf:0,chord:0,saved:false,wall:false,daily:0,rs:null,m0:1,gh:[],ghT:0,ghost:null,ini:"",card:null,cardT:0,fl:0,top:0,rc:null,sh:null,rk:""};
  // a stage of the encore: tempo, length in bars, energy back per catch, how far the grooves bend
  function enS(g){ if(g<8) return ENS[g]; var k=g-7; return {b:160+4*k,n:4,r:0,a:44+5*k,rpm:78+10*k,t:"Run-out groove",out:k}; }
  function enLoad(){ var o=null; try{ o=JSON.parse(localStorage.getItem(ENKEY)||"null"); }catch(e){} return (o&&typeof o==="object")?o:{}; }
  function enSave(o){ try{ localStorage.setItem(ENKEY,JSON.stringify(o)); }catch(e){} }
  // today's set: one row of numbers per day and level, the same in every browser
  function enSeed(n){ var s=(Math.abs(n)%2147483646)+1, f=function(){ s=s*16807%2147483647; return (s-1)/2147483646; }; f(); f(); f(); return f; }
  function enR(){ return EN.rs?EN.rs():Math.random(); }
  function enRnd(a,b){ return a+enR()*(b-a); }
  function enPick(a){ return a[(enR()*a.length)|0]; }
  function enReseed(tag){ if(EN.daily) EN.rs=enSeed(EN.daily*131+tag*7919+17); }
  function enDue(o){ o=o||enLoad(); return !(o.d&&o.d.k===skDay()); }
  function enBegin(){ var o=enLoad();
    EN.g=0; EN.st=0; EN.rest=0; EN.bp=0; EN.skip=0; EN.gold=0; EN.rot=0; EN.lx=GW/2; EN.dir=1; EN.mx=0; EN.cid=0; EN.cx=0; EN.perf=0; EN.chord=0; EN.saved=false; EN.wall=false; EN.m0=1; EN.gh=[]; EN.ghT=0; EN.card=null; EN.cardT=0; EN.fl=0; EN.top=0;
    EN.test=0; EN.daily=(enDue(o)&&!EN.jt)?skDay():0; EN.rs=null; enReseed(0);
    EN.ghost=(!EN.daily&&o.gh&&o.gh.s&&o.gh.s.length>3)?o.gh:null; EN.ini=o.wall?String(o.ini||""):"";
    if(EN.daily){ SK.tag=(SK.tag?SK.tag+" · ":"")+"Today’s set"; if(!SK.msg) SK.msg="Same notes for everyone today."; } }
  function enLevel(){ EN.g=0; EN.st=0; EN.rest=0; EN.bp=0; EN.skip=0; EN.lx=GW/2; enReseed(lvl); }
  function enRamp(){ var k=enS(EN.g).out||0; return k?Math.pow(1.06,k):1; }
  function enBuzz(p){ if(calm) return; try{ if(navigator.vibrate) navigator.vibrate(p); }catch(e){} }
  // the tempo steps without a cut: the loop keeps playing and is pitched up, the clock keeps its beat
  function enRate(bpm){ var spb=60/bpm, a=ac, b, rate;
    if(MUS.on&&a){ b=beatPos(); rate=bpm/T().bpm;
      if(MUS.src){ try{ MUS.src.playbackRate.setValueAtTime(rate,a.currentTime); }catch(e){} MUS.t0=a.currentTime-MUS.lat-b*spb; }
      else if(MUS.el){ try{ MUS.el.playbackRate=rate; }catch(e){} }
      MUS.rate=rate; MUS.spb=spb; CK.spb=spb; seq.spb=spb/4; }
    else { clkSet(bpm); if(seq.on){ seq.spb=spb/4; seq.origin=seq.next; } } }
  function enPut(kind,x,fv,y0,cid){ x=Math.max(16,Math.min(GW-16,x)); spawn(kind,x,fv,y0); var it=items[items.length-1], S0=enS(EN.g); it.x0=x; it.sw=calm?0:(S0.a||0); it.cid=cid||0; it.gd=S0.rpm?1:0; }
  function enSway(it,by){ var d=by-it.y; it.x=Math.max(10,Math.min(GW-10,d>0?it.x0+it.sw*Math.sin(d/40)*Math.min(1,d/130):it.x0)); }
  // the line the notes follow: a step to one side, sometimes a turn, never off the stage
  function enWalk(g,k){ var st=enRnd(38,ENJ[g]+22*k), x; if(enR()<0.35) EN.dir=-EN.dir; x=EN.lx+EN.dir*st;
    if(x<30){ x=60-x; EN.dir=1; } if(x>GW-30){ x=2*(GW-30)-x; EN.dir=-1; } EN.lx=Math.max(30,Math.min(GW-30,x)); }
  // one eighth note on the Mainstage
  function enStep(L,bi,fv,y0,q16){ var s=((bi%8)+8)%8, S0=enS(EN.g), len=S0.n*8, g=Math.min(EN.g,7), k=S0.out||0, bar, i, x, w, m;
    EN.st++;
    if(EN.st>=len&&s===0){ enDrop(); return; }
    if(EN.skip){ EN.skip=0; return; }
    if(EN.g<8&&EN.st>len-16){ i=Math.min(15,EN.st-(len-16)); EN.bp=i/15; EN.lx=GW/2;      // the roll before a drop: easy notes at the centre while the filter closes
      enPut(s%4===0?"sub":"vinyl",GW/2+(s%2?-1:1)*(46-i*2),fv,y0); if(sndOn&&!calm) noise(0.06,0.03+0.004*i,1400+500*i); return; }
    EN.bp=0;
    if(EN.g===0){ if(ENM[0][s]) enPut(enR()<L.bad?"clip":enPick(L.good),enRnd(28,GW-28),fv,y0); return; }   // before the first drop: as it always was
    bar=Math.floor((EN.st-1)/8);
    if(g>=3&&s===0&&bar%4===2){ enWalk(g,k); m=104-6*(g-3); for(i=-1;i<=1;i+=2){ for(w=EN.lx+i*m;w>8&&w<GW-8;w+=i*42) enPut("clip",w,fv,y0); } enPut(enPick(L.good),EN.lx,fv,y0); return; }   // a wall of clipping with one gate
    if(g>=2&&s===0&&bar%2===1){ enWalk(g,k); x=Math.max(64,Math.min(GW-64,EN.lx)); EN.lx=x; EN.cid++; enPut("vinyl",x-33,fv,y0,EN.cid); enPut("sub",x+33,fv,y0,EN.cid); return; }   // a chord: one bow for both
    if(g>=3&&bar%4===3&&(s===2||s===6)){ enWalk(g,k); x=EN.lx; m=(x>GW/2?-1:1)*26; for(i=0;i<3;i++) enPut(enPick(L.good),x+m*i,fv,y0-i*q16); EN.lx=x+m*2; EN.skip=1; return; }   // a run of three sixteenths
    if(g>=6&&bar%4===1&&s>0){ if(s===1||!EN.mx) EN.mx=enRnd(30,64); if(!ENM[g][s]) return; x=GW/2+(s%2?1:-1)*EN.mx; EN.lx=x; enPut(enPick(L.good),x,fv,y0); return; }   // mirrored lanes: the line jumps from side to side
    if(!ENM[g][s]) return;
    enWalk(g,k); x=EN.lx; enPut(enPick(L.good),x,fv,y0);
    if(enR()<Math.min(0.6,0.16+0.03*g+0.03*k)){ w=x+(enR()<0.5?-1:1)*enRnd(86,124); if(w<22||w>GW-22) w=2*x-w; enPut("clip",w,fv,y0); }   // clipping beside the line: do not overshoot
    if(k>=2&&s%2===1){ enWalk(g,k); enPut(enPick(L.good),EN.lx,fv,y0-q16); } }
  function enCard(){ var g=EN.g, S0=enS(g);
    if(g<4) return {a:"Drop "+g,b:S0.b+" BPM",c:["Faster. The notes follow a line now.","Chords: vinyl and sub together, one bow for both.","Walls of clipping. Find the gate."][g-1],say:"Drop "+g+". "+S0.b+" BPM."};
    if(g===4) return {a:"The Golden Record",b:"16⅔ rpm",c:"The grooves bend what falls. "+S0.b+" BPM.",gold:1,say:"The Golden Record. Sixteen and two thirds rpm. "+S0.b+" BPM."};
    if(g<8) return {a:"The Golden Record",b:S0.t,c:S0.b+" BPM"+(g===7?" · the wall":""),gold:1,say:"The Golden Record. "+(g===5?"Thirty-three and a third":g===6?"Forty-five":"Seventy-eight")+" rpm. "+S0.b+" BPM."};
    return {a:"78 rpm survived",b:"Run-out groove",c:"Your initials go into the groove. Nothing comes back now.",gold:1,say:"You lasted through 78 rpm. The run-out groove. It only gets faster."}; }
  function enDrop(){ var a=A(), S0, out;
    EN.g++; EN.st=0; EN.bp=0; EN.skip=0; EN.top=Math.max(EN.top,EN.g); S0=enS(EN.g); out=S0.out||0;
    enRate(S0.b); EN.lx=GW/2; enReseed(10+EN.g);
    if(out>1){ fx.push({x:GW/2,y:GH*0.3,t:S0.b+" BPM",l:1.2,col:"#ffd36b"}); if(!calm) EN.fl=0.5; if(sndOn) noise(0.25,0.08,5000); emit("enc",{g:EN.g,bpm:S0.b}); return; }   // the run-out groove: it only gets faster
    EN.rest=(EN.g===4?8:4)*CK.spb; score+=250*Math.min(EN.g,8); if(EN.g===8){ EN.wall=true; score+=5000; }
    EN.card=enCard(); EN.cardT=(EN.g===4||EN.g===8)?3.6:2.6;
    if(!calm){ shake=0.3; EN.fl=1; } enBuzz([18,40,18]);
    if(MUS.on&&MUS.f&&a){ try{ MUS.f.frequency.cancelScheduledValues(a.currentTime); MUS.f.frequency.setTargetAtTime(20000,a.currentTime,0.03); }catch(e){} }
    if(sndOn&&a){ noise(0.9,0.12,5200); tone(hz(48+T().tonic),0.6,"sine",0.5,0,hz(24+T().tonic)); if(EN.g===4||EN.g===8) fsChime(); }
    if(EN.g===3){ try{ enRec(); }catch(e){} }   // the record is painted one stage early, so its entry does not stutter
    say(EN.card.say); emit("enc",{g:EN.g,bpm:S0.b}); }
  function enTick(dt){ EN.ghT+=dt; if(EN.ghT>=2){ EN.ghT-=2; if(EN.gh.length<450) EN.gh.push(score); }
    if(EN.fl>0) EN.fl-=dt*2.2;
    if(lvl===2){ var S0=enS(EN.g); if(S0.rpm){ EN.gold=Math.min(1,EN.gold+dt/1.8); if(!calm) EN.rot+=dt*S0.rpm/60*6.2832; } } }
  // what a catch adds: a tick for a perfect one, a pop when the multiplier steps up, a bonus when both notes of a chord are caught
  function enCatch(it,pf){ var m=mult(), tr=T(), a=A(), n=tr.scale.length;
    if(pf&&a) tone(note(tr,n*2),0.07,"sine",0.06);
    if(m>EN.m0){ fx.push({x:GW/2,y:GH*0.58,t:"×"+m,l:1.1,col:"#ffd36b",big:1}); if(a){ [0,2,4].forEach(function(i,j){ tone(note(tr,i+n),0.1,"triangle",0.12,a.currentTime+j*0.06); }); } }
    EN.m0=m;
    if(it.cid){ if(EN.cx===it.cid){ var cb=LV[lvl].pts*m; score+=cb; EN.chord++; EN.cx=0; fx.push({x:bx,y:GH-86,t:"CHORD +"+cb,l:1.1,col:"#ffd36b"}); if(a) tone(note(tr,n+2),0.35,"triangle",0.14); } else EN.cx=it.cid; } }
  function enLost(){ if(streak>=10) fx.push({x:GW/2,y:GH*0.66,t:"STREAK "+streak+" LOST",l:1.3,col:"#F7C6DD"}); EN.m0=1; EN.cx=0; }
  // one encore per run: the crowd wants more
  function enEncore(){ if(EN.saved) return false; EN.saved=true; energy=20; items=[]; EN.rest=Math.max(EN.rest,4*CK.spb); EN.skip=0;
    fx.push({x:GW/2,y:GH*0.42,t:"ENCORE",l:2,col:"#ffd36b",big:1}); fx.push({x:GW/2,y:GH*0.42+18,t:"ONE MORE CHANCE",l:2,col:"#fff"});
    if(!calm) EN.fl=1; if(sndOn){ noise(1.1,0.16,2600); sLevel(1); } enBuzz([30,50,30]); say("Encore. One more chance."); return true; }
  // ---------- drawing ----------
  function enBg(t){ var g=EN.g, k=calm?0:Math.max(beatFlash*0.6,MUS.lv), i, n, col, x0, x1, gr;
    if(EN.gold>0){ c.fillStyle="rgba(5,4,1,"+(0.86*EN.gold).toFixed(3)+")"; c.fillRect(-10,-10,GW+20,GH+20);
      var rc=enRec(), R=162; c.save(); c.translate(GW/2,GH*0.5); c.globalAlpha=EN.gold; c.save(); c.rotate(EN.rot); c.drawImage(rc,-R,-R,2*R,2*R); c.restore();
      c.globalAlpha=EN.gold*(0.22+0.5*k); c.drawImage(EN.sh,-R,-R,2*R,2*R); c.restore(); }   // the light on the record stands still and answers the kick
    else if(g>0&&!calm){ n=g+1; col=g===1?"228,0,124":g===2?"122,255,200":"170,120,255"; c.save(); c.globalCompositeOperation="lighter";   // stage lights: one more pair with every drop
      for(i=0;i<n;i++){ x0=GW*(i+0.5)/n; x1=x0+Math.tan(Math.sin(beatPos()*0.3927+i*1.9)*0.5)*(GH-30);
        gr=c.createLinearGradient(x0,30,x1,GH); gr.addColorStop(0,"rgba("+col+","+(0.2+0.2*k).toFixed(3)+")"); gr.addColorStop(1,"rgba("+col+",0)"); c.fillStyle=gr;
        c.beginPath(); c.moveTo(x0-2,30); c.lineTo(x0+2,30); c.lineTo(x1+26,GH); c.lineTo(x1-26,GH); c.closePath(); c.fill(); }
      c.restore(); }
    if(EN.fl>0&&!calm){ c.fillStyle=(enS(g).rpm?"rgba(255,226,150,":"rgba(255,255,255,")+(0.5*Math.min(1,EN.fl)).toFixed(3)+")"; c.fillRect(-10,-10,GW+20,GH+20); } }
  // the record of Game 03, painted once at the size it is shown and a shade darker, so a slow phone only has to turn a picture
  function enRec(){ var D=Math.max(240,Math.round(324*S)), key=D+"|"+EN.ini, g; if(EN.rc&&EN.rk===key) return EN.rc;
    var cvs=EN.rc||document.createElement("canvas"), sh=EN.sh||document.createElement("canvas"); cvs.width=D; cvs.height=D; g=cvs.getContext("2d"); try{ g.imageSmoothingQuality="high"; }catch(e){}
    g.drawImage(fsTex({ini:EN.ini}),0,0,D,D); g.globalCompositeOperation="source-atop"; g.fillStyle="rgba(0,0,0,.46)"; g.fillRect(0,0,D,D);
    sh.width=D; sh.height=D; g=sh.getContext("2d"); try{ g.imageSmoothingQuality="high"; }catch(e){} g.drawImage(fsSheen(),0,0,D,D);
    EN.rc=cvs; EN.sh=sh; EN.rk=key; return cvs; }
  function enItem(it,t){ var x=it.x, y=it.y, i, a2, sy; glow(x,y,34,"rgba(0,0,0,.62)");   // a dark halo, so gold reads on gold
    if(it.k==="vinyl"){ glow(x,y,24,"rgba(255,211,107,.42)"); c.fillStyle="#d6ad4e"; c.beginPath(); c.arc(x,y,14,0,7); c.fill(); c.strokeStyle="rgba(70,42,4,.55)"; c.lineWidth=.7;
      for(i=6;i<14;i+=2.5){ c.beginPath(); c.arc(x,y,i,0,7); c.stroke(); } c.fillStyle="#f1ede4"; c.beginPath(); c.arc(x,y,4.5,0,7); c.fill();
      a2=(calm?0:t*8)+it.ph; c.strokeStyle="rgba(255,250,225,.85)"; c.lineWidth=1.2; c.beginPath(); c.arc(x,y,11,a2,a2+0.7); c.stroke(); c.fillStyle="#000"; c.beginPath(); c.arc(x,y,1,0,7); c.fill(); return true; }
    if(it.k==="sub"){ glow(x,y,30,"rgba(255,211,107,.36)"); c.strokeStyle="#ffd36b"; c.lineWidth=3; c.beginPath(); for(i=-22;i<=22;i+=2){ sy=y+Math.sin(i/7+t*10)*4; if(i===-22) c.moveTo(x+i,sy); else c.lineTo(x+i,sy); } c.stroke();
      c.fillStyle="#fff"; c.font="600 8px 'IBM Plex Mono',monospace"; c.textAlign="center"; c.fillText("SUB",x,y-8); return true; }
    return false; }
  function enHud(){ var g=EN.g, S0=enS(g); return g<4?"Drop "+g+" · "+S0.b+" BPM":g<8?"Gold · "+S0.t:"Run-out · "+S0.b+" BPM"; }
  function enBar(){ var S0=enS(EN.g), p=Math.min(1,EN.st/(S0.n*8)); c.fillStyle="rgba(255,255,255,.12)"; c.fillRect(0,30,GW,2); c.fillStyle=S0.rpm?"#ffd36b":"#E4007C"; c.fillRect(0,30,GW*p,2); }   // how far the next drop is
  function enGhostDraw(){ var G=EN.ghost; if(!G||st!=="play") return; var s=G.s, u=TL.pt/2-1, i=Math.floor(u), gs, d;
    if(i>=s.length-1) return; gs=u<0?s[0]*(u+1):s[i]+(s[i+1]-s[i])*(u-i); d=Math.round(score-gs);
    c.textAlign="left"; c.font="500 9px 'IBM Plex Mono',monospace"; c.fillStyle=d>=0?"#ffd36b":"rgba(247,198,221,.85)"; c.fillText("BEST RUN "+(d>=0?"+":"−")+Math.abs(d),10,43); }
  function enCardDraw(dt){ if(!EN.card||EN.cardT<=0) return; EN.cardT-=dt; var K=EN.card, a=Math.max(0,Math.min(1,EN.cardT/0.4)), y=120, gr;
    c.save(); c.globalAlpha=a; c.textAlign="center";
    gr=c.createLinearGradient(0,y-42,0,y+62); gr.addColorStop(0,"rgba(0,0,0,0)"); gr.addColorStop(0.3,"rgba(0,0,0,.6)"); gr.addColorStop(0.75,"rgba(0,0,0,.6)"); gr.addColorStop(1,"rgba(0,0,0,0)"); c.fillStyle=gr; c.fillRect(0,y-42,GW,104);
    c.fillStyle=K.gold?"#ffd36b":"#E4007C"; c.font="600 12px 'IBM Plex Mono',monospace"; c.fillText(K.a.toUpperCase(),GW/2,y-10);
    c.fillStyle="#fff"; c.font="600 30px 'Ballet Mecanique','Chivo',sans-serif"; c.fillText(K.b,GW/2,y+22,GW-24);
    c.fillStyle="rgba(255,255,255,.8)"; c.font="400 11px 'Inter',sans-serif"; c.fillText(K.c,GW/2,y+42,GW-20); c.restore(); }
  // ---------- after a run ----------
  function enReach(){ var g=EN.g, S0=enS(g); return g<4?"The Mainstage · drop "+g+" · "+S0.b+" BPM":g<8?"The Golden Record · "+S0.t:"Run-out groove · "+S0.b+" BPM · 78 rpm survived ✓"; }
  function enNext(){ var g=EN.g, S0=enS(g), n=Math.max(1,Math.ceil((S0.n*8-EN.st)/8)), nm=g<3?"drop "+(g+1):g===3?"The Golden Record":g<7?ENS[g+1].t:g===7?"the run-out groove":(S0.b+4)+" BPM";
    return {n:n,u:n===1?"bar":"bars",nm:nm,r:n/S0.n}; }
  function enOver(){ var o=enLoad(), today=skDay(); if(EN.test) return {g:0,daily:0,sets:+o.n||0,perf:EN.perf,chord:EN.chord,wall:false,saved:EN.saved};
    if(EN.daily){ o.d={k:today,s:score,g:EN.g}; o.n=(+o.n||0)+1; }
    else if(!o.gh||score>(+o.gh.b||0)) o.gh={b:score,s:EN.gh.slice(0,450)};
    if(EN.top>(+o.top||0)) o.top=EN.top;
    if(EN.wall){ o.wall=today; if(!o.ini) o.ini=fsName(); }
    enSave(o); enToday();
    return {g:EN.g,daily:EN.daily,sets:+o.n||0,perf:EN.perf,chord:EN.chord,wall:EN.wall,saved:EN.saved}; }
  function enIni(v){ v=String(v||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,3); if(!v) return; var o=enLoad(); o.ini=v; enSave(o); EN.ini=v;
    setTimeout(function(){ var m=document.getElementById("acMsg"); if(m&&m.textContent==="You're on the board.") m.textContent="You're on the board, and in the run-out groove."; },0); }
  function enToday(){ var tv=sec.querySelector('.ac-title-v[data-g="1"]'), p=document.getElementById("acToday"), o=enLoad(); if(!tv) return;
    if(!p){ p=document.createElement("p"); p.id="acToday"; p.style.cssText="margin:8px 0 0;font:500 10px 'IBM Plex Mono',monospace;letter-spacing:.04em;text-transform:uppercase;color:#F7C6DD;text-align:center;line-height:1.5"; tv.appendChild(p); }
    p.textContent=(o.d&&o.d.k===skDay())?"Today’s set: "+String(o.d.s).replace(/\B(?=(\d{3})+(?!\d))/g,",")+" · a new set tomorrow":"Today’s set · your first run today · same notes for everyone"; }
  function enState(){ return {g:EN.g,st:EN.st,bpm:Math.round(600/CK.spb)/10,gold:EN.gold>0,rest:EN.rest>0,daily:EN.daily,saved:EN.saved,wall:EN.wall,perf:EN.perf,chord:EN.chord,ghost:!!EN.ghost,ini:EN.ini}; }
  // g1encore: end
  // g1jump152: start
  // item 152: test links for Game 01. #night&g1=mainstage|golden|78 -> START goes straight to that stage (source/g1jump152/apply.py)
  var ENJMP={mainstage:0,golden:4,"78":7}, ENJN={mainstage:"The Mainstage",golden:"The Golden Record · 16⅔ rpm","78":"78 rpm"};
  function enArm(){ var m=/[#&]g1=(mainstage|golden|78)(?:&|$)/.exec(location.hash||""); EN.jt=m?ENJMP[m[1]]+1:0; if(!m) return;
    setGame(1); var p=document.getElementById("acToday"); if(p) p.textContent="Test link · START goes straight to "+ENJN[m[1]]; }
  function enJump(){ if(game!==1||!EN.jt) return; var t=EN.jt-1; EN.test=1; EN.daily=0; EN.rs=null; EN.ghost=null;
    nextLevel(); nextLevel(); if(t>0){ EN.g=t-1; EN.st=enS(EN.g).n*8; EN.rest=0; } }
  // g1jump152: end
  // ---------- GAME 02 · The Playa Runner: a jump and run across the playa ----------
  // The art cars are invented for this game (a whale, a snail, a lantern boat); none copies a real one.
  // The world moves on the beat of the zone's track: one beat is a fixed distance, so obstacles arrive in time.
  var game=1, GY=392, PX=64, R=null, curR=[null,null,null,null];
  // Quest state for the fourth zone, Violin Chaser. Every name in it is invented (rule 1): the lantern boat is one of the game's own cars, Camp Rosin does not exist.
  var QST={active:false,phase:0,violin:null,car:null,msgTimer:0,msg:"",found:false,stage:false};
  // phase 0 = chasing the lantern boat  1 = the camp is near  2 = violin found  3 = race to the stage
  var QUEST_MSGS=[
    "Your violin left on the lantern boat. Run.",
    "The lantern boat is heading for deep playa. Keep up.",
    "Camp Rosin is close. Your violin might be there.",
    "The violin! Someone left it at Camp Rosin.",
    "Now race. Your set starts in three minutes.",
    "You can hear the stage. Push through.",
    "You made it! The bow hits the strings."
  ];
  var ZN=[
    {n:"Sunrise", s:"First light on the playa", tip:"Jump the bikes, barrels and dust devils. Hold for a higher jump. A zone without a hit: wax wings and Icarus mode.", at:0, beat:96},
    {n:"White-out", s:"Dust storm", tip:"You see less. Trust the beat and keep jumping.", at:1200, beat:112},
    {n:"Deep playa", s:"Night · 124 BPM", tip:"Everything glows. Ride the art cars for the long rows of vinyl.", at:2800, beat:128},
    {n:"Violin Chaser", s:"Deep playa · 132 BPM", tip:"Your violin left on the lantern boat. Find it at Camp Rosin before your set starts. It gets faster. Twenty seconds without a hit: Icarus mode II, and you fly.", at:4800, beat:123}
  ];
  function pk(i){ var p=TD.pools[i%TD.pools.length]||[]; return TD.tracks[p[plays%Math.max(1,p.length)]]||FALL; }
  function rRamp(){ return R&&R.zone===3?1+Math.min(2,R.zt/100)*0.8:1; }   // Violin Chaser gets faster: 1.8 times after 100 seconds, up to 2.6 times after 200 (item 335, 6 Dec 2026: every run ends; proposed as 332, which another item took first). The beat stays; a beat covers more ground
  function rSpeed(){ return ZN[R.zone].beat*gbpm()/60*rRamp(); }
  function sJump(n){ var tr=T(); tone(note(tr,n?4:2),0.12,"square",0.15,0,note(tr,n?7:5)); }
  function sLand(){ tone(120,0.08,"triangle",0.16,0,62); }
  function sBoard(){ var a=A(); if(!a) return; var tr=T(), t=a.currentTime; [0,2,4].forEach(function(i,j){ tone(note(tr,i+tr.scale.length),0.1,"square",0.13,t+j*0.06); }); }
  function sVinyl(){ var a=A(); if(!a) return; var tr=T(); if(R.zone===2&&R.got%2===0){ stab(tr,false); return; } var t=grid(), f=note(tr,R.got%(tr.scale.length*2)); tone(f,0.09,"square",0.14,t); tone(f*2,0.08,"triangle",0.07,t+seq.spb); }
  // runner204: start
  /* ===== Item 204 (30 Nov 2026): the Playa Runner learns from Noise Floor. Martin: "I want the other games to reach the same level".
     Finds (1 of 3) after every zone and from a crate mid-zone, a voice per find, a rare art-car ride, unlocks across runs, a daily task
     fitted to the player, and the Encore engine. Everything stays in this browser (ss-encore, ss-runner204). The names are invented. ===== */
  var CNT={url:"",domain:"sethschwarz.com"};   // item 207, off: with no address nothing leaves the browser. No cookie, no id, no name
  var ENC=(function(){ var KEY="ss-encore", o={}, vr=0;
    function ld(){ try{ o=JSON.parse(localStorage.getItem(KEY)||"{}")||{}; }catch(e){ o={}; } }
    function sv(){ try{ localStorage.setItem(KEY,JSON.stringify(o)); }catch(e){} }
    function g(id){ var x=o[id]; if(!x||typeof x!=="object"){ x=o[id]={n:0,flow:1,arms:{},again:[0,0]}; } return x; }
    function tgt(x){ return 70+10*Math.min(8,x.n); }   // a run should last 70 s at first and 10 s longer with each of the first eight
    function settle(x,again){ var p=x.pend; if(!p) return; var r=(again?1:0)+0.5*Math.min(1,p.dur/p.tg), k;   // reward: played again within 90 s, and how long the run held
      for(k in p.a){ var ar=x.arms[k]; if(ar&&ar[p.a[k]]){ ar[p.a[k]][0]++; ar[p.a[k]][1]+=r; } }
      x.again[1]++; if(again) x.again[0]++; x.pend=null; }
    ld(); for(var id in o){ if(o[id]&&o[id].pend&&Date.now()-o[id].pend.t>90000) settle(o[id],false); } sv();
    return {
      begin:function(id,knobs){ ld(); var x=g(id), a={}, k, j; if(x.pend) settle(x,Date.now()-x.pend.t<90000); vr++;
        for(k in knobs){ var nA=knobs[k], ar=x.arms[k], lo=0, b=0; if(!ar||ar.length!==nA){ ar=x.arms[k]=[]; for(j=0;j<nA;j++) ar.push([0,0]); }
          for(j=1;j<nA;j++) if(ar[j][0]<ar[lo][0]) lo=j;
          if(ar[lo][0]<2) a[k]=lo;                                   // every version is tried twice first
          else if(Math.random()<0.15) a[k]=Math.floor(Math.random()*nA);   // then mostly the one this player plays on after, sometimes another
          else { for(j=1;j<nA;j++) if(ar[j][1]/ar[j][0]>ar[b][1]/ar[b][0]) b=j; a[k]=b; } }
        x.cur=a; sv(); return {a:a,flow:x.flow,n:x.n,tg:tgt(x)}; },
      end:function(id,dur,zone){ ld(); var x=g(id), tg=tgt(x), r=dur/tg;
        x.flow+=r<0.6?-0.07:r<0.85?-0.03:r>1.5?0.06:r>1.15?0.03:0; x.flow=Math.max(0.75,Math.min(1.3,x.flow)); x.n++;   // short runs: more room; long runs: more pressure
        x.pend={a:x.cur||{},dur:dur,tg:tg,t:Date.now()}; sv();
        if(CNT.url){ try{ navigator.sendBeacon(CNT.url,JSON.stringify({name:"run",url:"https://"+CNT.domain+"/arcade",domain:CNT.domain,props:{game:id,secs:Math.round(dur/10)*10,zone:zone+1,visitRun:vr,device:coarse?"phone":"laptop"}})); }catch(e){} } },
      line:function(id){ var x=g(id), a=x.cur||{}, s="Encore: Lauf "+x.n+" · Fluss "+x.flow.toFixed(2)+" · Ziel "+tgt(x)+" s", k;
        for(k in a){ var ar=x.arms[k]; s+=" · "+k+" "+a[k]+(ar?" ("+ar.map(function(q){ return q[0]?(q[1]/q[0]).toFixed(2)+"/"+q[0]:"–"; }).join(" ")+")":""); }
        return s+" · nochmal "+x.again[0]+"/"+x.again[1]; },
      flow:function(id){ return (o[id]&&o[id].flow)||1; }
    }; })();
  var FDK=["spring","mask","magnet","bike","lantern","bow"],
      FDN={spring:["Spring Boots","One more jump in the air."],mask:["Dust Mask","One hit free in every zone."],magnet:["Vinyl Magnet","Vinyl flies to you."],
           bike:["Playa Bike","Hits cost less. Distance scores more."],lantern:["Lantern","See through the dust. Hazards glow early."],bow:["Golden Bow","Every vinyl counts more."]},
      FDC={spring:"#ffd36b",mask:"#7affc8",magnet:"#ff5fb4",bike:"#9fd3ff",lantern:"#ffb347",bow:"#fff3b0"};
  var FD={v:{spring:0,mask:0,magnet:0,bike:0,lantern:0,bow:0},open:0,q:0,got:[],mask:0,ride:0}, EK={a:{}}, RK="ss-runner204", pickEl=null, taskEl=null, taskT=0;
  var TK=[["t1",0,"Today’s task: reach White-out."],["t2",1,"Today’s task: pick three finds in one run."],["t3",1,"Today’s task: ride an art car."],["t4",1,"Today’s task: clear a zone without a hit."],
          ["t5",2,"Today’s task: reach Deep playa."],["t6",3,"Today’s task: find your violin."],["t7",3,"Today’s task: reach the stage."]];
  function rkLd(){ var o; try{ o=JSON.parse(localStorage.getItem(RK)||"{}")||{}; }catch(e){ o={}; } o.u=o.u||0; o.bz=o.bz||0; return o; }
  function rkSv(o){ try{ localStorage.setItem(RK,JSON.stringify(o)); }catch(e){} }
  function fdDay(){ var d=new Date(); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); }
  function fdTask(){ var o=rkLd(), d=fdDay(); if(!o.tk||o.tk.d!==d){ var lv=Math.min(3,o.bz), c=TK.filter(function(t){ return t[1]===lv||t[1]===Math.min(3,lv+1); }), h=0, i;   // one task a day, at or just above the player's best zone
      for(i=0;i<d.length;i++) h=(h*31+d.charCodeAt(i))%9973; o.tk={d:d,k:c[h%c.length][0],ok:0}; rkSv(o); } return o.tk; }
  function fdTaskOk(k){ return k==="t1"?R.zone>=1:k==="t2"?FD.picks>=3:k==="t3"?FD.lands>=1:k==="t4"?TL.sup>=1:k==="t5"?R.zone>=2:k==="t6"?!!QST.found:k==="t7"?!!QST.stage:false; }
  function fdTaskText(k){ for(var i=0;i<TK.length;i++) if(TK[i][0]===k) return TK[i][2]; return ""; }
  function fdTaskShow(done,secs){ taskEl=taskEl||document.getElementById("acTask"); if(!taskEl||!FD.tk) return; taskEl.querySelector("span").textContent=fdTaskText(FD.tk.k); taskEl.classList.toggle("on",!!done); taskEl.hidden=false; taskT=secs||4; }
  function fdStart(){ var o=rkLd(); JBD=o.bd||0; JBN=0;
    FD={v:{spring:0,mask:0,magnet:0,bike:0,lantern:0,bow:0},open:0,q:0,start:0,picks:0,got:[],mask:0,crates:[],rides:0,lands:0,ride:0,rcar:null,tt:0,tk:fdTask(),offer:[],ot:0};
    EK=ENC.begin("02",{crate:2,vinyl:2,offer:2}); fdCrates(0);
    if(o.u>0){ FD.q=o.u-1; FD.start=1; fdOpen(); } else fdTaskShow(FD.tk.ok,FD.tk.ok?3:5); }   // the task shows once the start finds are chosen
  function fdCrates(z){ if(z<3){ var a=ZN[z].at*10, b=ZN[z+1].at*10; FD.crates=EK.a.crate&&z<1?[a+(b-a)/3,a+(b-a)*2/3]:[a+(b-a)/2]; } else FD.crates=[R.dist+9000]; }   /* item 366 (13 Dec 2026): two crates only in Sunrise, the first Violin Chaser crate after 9000 px: at most 9 finds before the Violin Chaser */   // trial: one crate a zone or two
  function fdCrate(){ if(!FD.crates||!FD.crates.length||R.fly>0||R.dist<FD.crates[0]) return; FD.crates.shift(); R.vin.push({x:GW+30,y:GY-58,crate:1}); if(R.zone===3) FD.crates.push(R.dist+(EK.a.crate?9000:13000)); /* item 333 (6 Dec 2026): a crate every 20 s or so, as often as a choice in Noise Floor */ }
  function sOpen(){ var a=A(); if(!a) return; var tr=T(), t=a.currentTime; [0,2,4,7].forEach(function(n,j){ tone(note(tr,n+tr.scale.length),0.14,"triangle",0.12,t+j*0.05); }); }
  function fdOpen(){ if(FD.open){ FD.q++; return; } var c0=FDK.filter(function(k){ return FD.v[k]<2; }), i, j;
    if(!c0.length){ R.bonus+=500; burst(PX,R.y-40,"#ffd36b","+500"); return; }
    for(i=c0.length-1;i>0;i--){ j=Math.floor(Math.random()*(i+1)); var tq=c0[i]; c0[i]=c0[j]; c0[j]=tq; }
    if(EK.a.offer){ for(i=0;i<c0.length;i++) if(FD.v[c0[i]]>0){ c0.unshift(c0.splice(i,1)[0]); break; } }   // trial: always offer one upgrade of a find already held
    pickEl=pickEl||document.getElementById("acPick"); if(!pickEl) return;
    FD.offer=c0.slice(0,3); FD.open=1; FD.ot=performance.now();
    document.getElementById("acPickH").textContent=FD.start?"A find to start with":"Pick a find"; document.getElementById("acPickS").textContent=coarse?"Tap one.":"Press 1, 2 or 3.";
    var bs=pickEl.querySelectorAll(".ac-find");
    for(i=0;i<bs.length;i++){ var k=FD.offer[i], b=bs[i]; b.hidden=!k; if(!k) continue; b.querySelector("b").textContent=FDN[k][0]; b.querySelector("span").textContent=FDN[k][1]; b.querySelector("em").textContent=FD.v[k]?"◆◆":"◆◇"; b.style.setProperty("--fc",FDC[k]); }
    pickEl.hidden=false; sOpen(); say(FD.start?"A find to start with.":"Pick a find."); if(!coarse) setTimeout(function(){ try{ bs[0].focus({preventScroll:true}); }catch(e){} },30); }
  function fdChoose(i){ if(!FD.open||performance.now()-FD.ot<400) return; var k=FD.offer[i]; if(!k) return;   // 0.4 s grace: a jump tap never picks by accident
    FD.v[k]++; FD.picks++; FD.got.push(k+FD.v[k]); if(k==="mask") FD.mask++;
    FD.open=0; pickEl.hidden=true; R.inv=Math.max(R.inv,0.9); sBoard(); burst(PX,R.y-40,FDC[k],FDN[k][0].toUpperCase()); say(FDN[k][0]+". "+FDN[k][1]);
    if(FD.q>0){ FD.q--; setTimeout(function(){ if(st==="play"&&game===2&&R) fdOpen(); },200); } else if(FD.start){ FD.start=0; fdTaskShow(FD.tk.ok,FD.tk.ok?3:5); } }
  (function(){ var p=document.getElementById("acPick"); if(!p) return; Array.prototype.forEach.call(p.querySelectorAll(".ac-find"),function(b,i){ b.addEventListener("click",function(e){ e.preventDefault(); fdChoose(i); }); }); })();
  function fdCost(){ return [1,0.75,0.6][FD.v.bike]||1; }
  function fdPull(vn,dt){ var r=FD.v.magnet>1?130:80, dx=PX-vn.x, dy=(R.y-16)-vn.y, d=Math.sqrt(dx*dx+dy*dy); if(d<r&&d>1){ var k=Math.min(1,dt*(6+4*FD.v.magnet)); vn.x+=dx*k; vn.y+=dy*k; } }
  function fdRide(cr){ FD.lands++; if(cr.quest||R.fly>0||FD.ride>0) return;
    if(Math.random()<(FD.rides?0.08:0.22)){ FD.ride=6; FD.rcar=cr; cr.fol=1; FD.rides++; burst(PX,R.y-56,"#7affc8","THE ART CAR TAKES YOU ALONG"); say("The art car takes you along."); } }   // rare: the car keeps your pace for six seconds and hands out vinyl
  function fdTick(dt){ if(taskT>0){ taskT-=dt; if(taskT<=0&&taskEl) taskEl.hidden=true; }
    if(FD.ride>0){ FD.ride-=dt; if(FD.ride<=0||(R.on&&R.car!==FD.rcar)){ FD.ride=0; if(FD.rcar) FD.rcar.fol=0; FD.rcar=null; } }
    FD.tt-=dt; if(FD.tt<=0){ FD.tt=0.5; if(FD.tk&&!FD.tk.ok&&fdTaskOk(FD.tk.k)){ FD.tk.ok=1; var o=rkLd(); o.tk=FD.tk; rkSv(o); R.bonus+=1000; burst(GW/2,GY-120,"#ffd36b","TASK DONE +1000"); sBoard(); fdTaskShow(1,3.5); say(fdTaskText(FD.tk.k)+" Done. Plus 1000."); } } }
  function fdBeat(){ var b=R.beatN, v=FD.v, a, tr, t, sp, f;   // every find plays its own voice over the track, as the pedals do in Noise Floor
    if(FD.ride>0&&FD.rcar) R.vin.push({x:GW+20,y:GY-FD.rcar.h-30-Math.sin(b*0.8)*16});
    a=A(); if(!a||banner>1.9) return; tr=T(); t=grid(); sp=(MUS.on&&MUS.spb)||seq.spb||0.5;
    if(v.magnet) tone(note(tr,0)/2,sp*0.8,"sine",0.1+0.04*v.magnet,t);
    if(v.bike){ tone(5200,0.025,"square",0.018,t+sp/2); if(v.bike>1) tone(6400,0.02,"square",0.014,t+sp*0.75); }
    if(v.spring&&b%2) tone(note(tr,7+((b>>1)%3)*2),0.07,"square",0.045*v.spring,t+sp/2);
    if(v.mask&&b%4===0){ tone(note(tr,0),sp*3.6,"triangle",0.05,t); tone(note(tr,4),sp*3.6,"triangle",0.04,t); }
    if(v.lantern&&b%2===0) tone(note(tr,9+(b>>1)%4),sp*1.4,"sine",0.06*v.lantern,t);
    if(v.bow&&b%2===0){ f=note(tr,4+((b>>1)%5)); tone(f,sp*1.9,"triangle",0.05+0.02*v.bow,t,f*1.004); } }
  function fdDraw(t){ var v=FD.v, x=PX, y=R.y, i; if(R.fly>0) return; c.save();   // what you carry shows on the runner
    if(v.lantern){ var lg=c.createRadialGradient(x,y-20,4,x,y-20,60+20*v.lantern); lg.addColorStop(0,"rgba(255,200,120,.28)"); lg.addColorStop(1,"rgba(255,200,120,0)"); c.fillStyle=lg; c.fillRect(x-90,y-110,180,180);
      c.strokeStyle="rgba(255,179,71,.9)"; c.lineWidth=1.5; for(i=0;i<R.obs.length;i++){ var o=R.obs[i]; if(o.x<GW&&o.x>x){ c.beginPath(); c.moveTo(o.x-2,GY-o.h-5); c.lineTo(o.x+o.w+2,GY-o.h-5); c.stroke(); } } }
    if(v.magnet){ c.strokeStyle="rgba(255,95,180,"+(0.12+(calm?0:0.06*Math.sin(t*6))).toFixed(3)+")"; c.lineWidth=1; c.beginPath(); c.arc(x,y-16,v.magnet>1?130:80,0,7); c.stroke(); }
    if(v.bike){ c.strokeStyle=FDC.bike; c.lineWidth=1.6; c.beginPath(); c.arc(x-8,y-3,4,0,7); c.moveTo(x+12,y-3); c.arc(x+8,y-3,4,0,7); c.stroke(); }
    if(v.spring){ c.fillStyle=FDC.spring; c.fillRect(x-8,y-2,6,2.5); c.fillRect(x+2,y-2,6,2.5); }
    if(v.bow){ c.strokeStyle=FDC.bow; c.lineWidth=1.4; c.beginPath(); c.moveTo(x-12,y-38); c.lineTo(x+10,y-6); c.stroke(); }
    if(FD.mask>0){ c.strokeStyle=FDC.mask; c.lineWidth=1.5; c.globalAlpha=calm?0.8:0.6+0.3*Math.sin(t*5); c.beginPath(); c.arc(x,y-31,8,0,7); c.stroke(); if(FD.mask>1){ c.beginPath(); c.arc(x,y-31,11,0,7); c.stroke(); } c.globalAlpha=1; }
    if(FD.ride>0){ c.fillStyle="#7affc8"; c.font="600 9px 'IBM Plex Mono',monospace"; c.textAlign="center"; c.fillText("RIDE · "+Math.ceil(FD.ride)+" s",x+10,y-50); }
    c.restore(); }
  function fdBox(x,y,t){ var p=calm?0:Math.sin(t*6)*2, g=c.createRadialGradient(x,y,2,x,y,26); g.addColorStop(0,"rgba(255,211,107,.55)"); g.addColorStop(1,"rgba(228,0,124,0)"); c.fillStyle=g; c.fillRect(x-28,y-28,56,56);   // the crate: catch it for a find
    c.save(); c.translate(x,y+p); c.rotate(calm?0:Math.sin(t*2)*0.12); c.fillStyle="#2a1a0a"; c.fillRect(-10,-10,20,20); c.strokeStyle="#ffd36b"; c.lineWidth=2; c.strokeRect(-10,-10,20,20);
    c.fillStyle="#E4007C"; c.fillRect(-10,-2,20,4); c.fillStyle="#ffd36b"; c.font="700 11px 'IBM Plex Mono',monospace"; c.textAlign="center"; c.fillText("?",0,4.5); c.restore(); }
  function fdZone(){ FD.mask=FD.v.mask; fdCrates(R.zone); var o=rkLd(); if(R.zone>o.bz) o.bz=R.zone;
    if(R.zone>=2&&o.u<1){ o.u=1; burst(GW/2,GY-150,"#7affc8","UNLOCKED · A FIND AT THE START"); } rkSv(o); fdOpen(); }
  function fdWin(){ var o=rkLd(); o.bz=3; if(o.u<2){ o.u=2; burst(GW/2,GY-150,"#7affc8","UNLOCKED · TWO FINDS AT THE START"); } rkSv(o); }
  function fdOver(){ var jb=rkLd(); if(R.dist>(jb.bd||0)){ jb.bd=Math.round(R.dist); rkSv(jb); } if(pickEl) pickEl.hidden=true; FD.open=0; FD.q=0; taskT=0; if(taskEl) taskEl.hidden=true; if(FD.rcar) FD.rcar.fol=0; ENC.end("02",TL.pt||0,R.zone); }
  function fdLog(){ return " | Knapp "+(R.nm||0)+" | Bild "+JJ.frameMs().toFixed(1)+" ms | Funde "+(FD.got.length?FD.got.join(","):"keine")+" | Kisten "+(EK.a.crate?2:1)+" pro Zone | Mitfahrten "+FD.rides+" | Aufgabe "+(FD.tk?FD.tk.k+(FD.tk.ok?" ✓":" offen"):"–")+" | Freigeschaltet "+rkLd().u+" | "+ENC.line("02"); }
  function encGap(){ var F=ENC.flow("02"); if(F<1&&Math.random()<(1-F)*2) return 1; if(F>1&&R.gap>1&&Math.random()<(F-1)*4) return -1; /* item 365 (13 Dec 2026): twice as often, so the flow is felt */ /* item 331 (6 Dec 2026): also where the gap is two beats, so Deep playa and Violin Chaser feel the flow too */ return 0; }   // the flow: more room after short runs, less after long ones
  // runner204: end
  function startRunner(){ A(); bedStop(); curR=[pk(1),pk(0),pk(2),pk(2)]; plays++; musPre(curR); score=0; energy=100; streak=0; fx=[]; banner=JRUN++?1.3:2.6; JSC=0; JQ=0; shake=0; flash=0;
    R={y:GY,vy:0,on:1,jumps:0,held:0,dist:0,zone:0,zt:0,obs:[],vin:[],cars:[],inv:0,acc:0,beatN:0,gap:4,car:null,got:0,bonus:0,foot:0,carN:0,hit:0,superT:0,fly:0,clean:0};
    QST={active:false,phase:0,violin:null,car:null,msgTimer:0,msg:"",found:false,stage:false,campDist:0,stageDist:0};
    try{ document.dispatchEvent(new CustomEvent("ss:audio",{detail:"arcade"})); }catch(e){}
    clkSet(gbpm()); st="play"; show("play"); say("The Playa Runner. Zone 1, Sunrise. Jump with space, the up arrow or a tap; jump again in the air."); sLevel(0); bedStart(); wake(); fdStart(); }
  function rJump(){ if(st!=="play"||game!==2||!R||FD.open) return;
    if(R.fly>0){ R.held=1; R.relAt=0; if(R.vy>-120) R.vy=-120; return; }   // Icarus mode II: hold to rise, let go to sink
    if(R.on){ JQ=-1; R.vy=-520; R.on=0; R.jumps=1; R.car=null; R.held=1; R.jt=performance.now(); R.relAt=0; sJump(0); var jb=beatPos(); if(Math.abs(jb-Math.round(jb))<0.16&&banner<1.9){ R.bonus+=5*(R.zone+1); R.ob=(R.ob||0)+1; fx.push({x:PX+20,y:R.y-46,t:"ON BEAT",l:0.7,col:"#E4007C"}); JJ.moment("pays",PX,R.y-8); } }
    else if(R.jumps<2+FD.v.spring){ R.vy=R.jumps>=2?-420:-450; R.jumps++; R.held=1; R.jt=performance.now(); R.relAt=0; sJump(1); burst(PX,R.y-8,"#ffd36b"); } }
  function rRelease(){ if(R){ if(!R.on&&performance.now()-(R.jt||0)<110){ R.relAt=R.jt+110; return; } R.held=0; R.relAt=0; if(R.vy<-220) R.vy=-220; } }   // a jump is never cut in its first 110 ms: the shortest tap clears a dust devil
  function rSpawn(){ var z=R.zone, near=R.cars.some(function(cr){ return cr.x+cr.w>GW-30; }); R.gap--;
    if(R.fly>0){ var sb=ZN[z].beat*rRamp(); for(var sj=0;sj<2;sj++) R.vin.push({x:GW+30+sj*sb/2,y:190+92*Math.sin((R.beatN+sj/2)*0.62),sky:1}); }   // in flight the vinyl hangs in the sky, in one long wave
    else if(z===3&&R.beatN%8===0){ for(var sk=0;sk<4;sk++) R.vin.push({x:GW+40+sk*26,y:GY-112-Math.sin(sk/3*Math.PI)*46,sky:1}); }   // Violin Chaser: an arc of vinyl up high, for the second jump
    if(!near&&R.beatN>6&&R.beatN%(z===2?13:17)===0){ var h=44+(R.carN%2)*8, cr=carFit({x:GW+30,w:118,h:h,k:R.carN%5,v:ZN[z].beat*0.5}); R.carN++; R.cars.push(cr);
      for(var i=0;i<5;i++) R.vin.push({car:cr,ox:12+i*(cr.w-24)/4,x:0,y:GY-h-24-Math.sin(i/4*Math.PI)*12}); R.gap=3; return; }
    if(near) return;
    if(R.gap<=0){ var r=Math.random(), k=r<0.4?"bike":r<0.75?"devil":"barrel", ow=k==="bike"?30:k==="devil"?20:18, oh=k==="bike"?18:k==="devil"?36:26;
      var bz=ZN[z].beat*rRamp(), ox=PX+(Math.ceil((GW+34-PX)/bz-0.6)+0.6)*bz-ow/2;   // it reaches the runner 0.6 of a beat after a beat: jump on the kick and you clear it
      R.obs.push({k:k,x:ox,w:ow,h:oh,ph:Math.random()*6});
      for(var j=0;j<3+(EK.a.vinyl||0);j++) R.vin.push({x:ox+ow/2+(j-1)*24,y:GY-oh-36-(j===1?16:0)});
      R.gap=z===0?(R.dist<3000?(Math.random()<0.5?4:3):(Math.random()<0.5?3:2)):z===1?(Math.random()<0.35?3:2):2; R.gap+=encGap(); }   // the first 300 m leave more room
    else if(Math.random()<(EK.a.vinyl?0.45:0.3)) R.vin.push({x:GW+40,y:GY-16}); }
  function updateR(dt,t){ if(FD.open) return; fdTick(dt); jjRun(dt); if(banner>0) banner-=dt; if(shake>0) shake-=dt; if(flash>0) flash-=dt; if(R.inv>0) R.inv-=dt; if(R.superT>0) R.superT-=dt; R.zt+=dt;
    if(R.zone===3&&banner<=0&&R.fly<=0&&R.superT<=0){ R.clean+=dt; if(R.clean>=20){ R.clean=0; R.fly=QST.stage?8:14; R.superT=R.fly; /* item 367 (13 Dec 2026): after the stage the flight lasts 8 s */ TL.sup++; sBoard(); if(!calm) shake=0.3; burst(PX,R.y-40,"#fff3b0","ICARUS MODE II"); say("Icarus mode two. You fly. Hold to rise, let go to sink. The vinyl is in the sky."); } }   // twenty seconds without a hit in Violin Chaser
    var v=rSpeed()*(banner>1.9?0.6:1), dx=v*dt, i; R.dist+=dx; R.foot+=dx; if(FD.v.bike){ FD.bk=(FD.bk||0)+dx*0.025*FD.v.bike; if(FD.bk>=1){ var bkI=Math.floor(FD.bk); FD.bk-=bkI; R.bonus+=bkI; } } score=Math.floor(R.dist/10)+R.bonus;
    if(R.zone<3&&R.dist/10>=ZN[R.zone+1].at){ if(!R.hit){ TL.sup++; R.superT=12; sBoard(); burst(PX,R.y-40,"#ffe27a","ICARUS MODE"); } R.hit=0; R.zone++; R.zt=0; banner=2.6; sLevel(R.zone); clkSet(gbpm()); bedStart();
      if(R.zone===3){ QST.active=true; QST.phase=0; QST.msg=QUEST_MSGS[0]; QST.msgTimer=4.0;
        QST.campDist=R.dist+1200+Math.random()*400;
        QST.stageDist=QST.campDist+900+Math.random()*200;
        // the lantern boat, one of the game's own invented cars, drives ahead with the violin on board
        var ec=carFit({x:GW+200,w:130,h:52,k:2,v:ZN[3].beat*0.38,quest:true});
        R.cars.push(ec); QST.car=ec; }
      say("Zone "+(R.zone+1)+", "+ZN[R.zone].n+"."+(T().t?" Track: "+T().t+".":"")); JJ.moment("drop",GW/2,GY-150); fdZone(); }
    var rb=Math.floor(beatPos()); if(rb!==R.lastB){ R.lastB=rb; R.beatN++; fdBeat(); fdCrate(); if(banner<1.9) rSpawn(); }   // obstacles enter on the beat of the track
    // ---- violin quest (zone 3 only) ----
    if(QST.active){
      if(QST.msgTimer>0){ QST.msgTimer-=dt; }
      // phase 0: chasing the lantern boat, which slows down near the camp
      if(QST.phase===0 && QST.car){
        var acX=QST.car.x;
        if(acX<GW*0.55 && QST.phase===0){ QST.phase=1; QST.msg=QUEST_MSGS[2]; QST.msgTimer=3.5; say("Camp Rosin is close. Your violin might be there."); }
        else if(acX<GW*0.85 && QST.msgTimer<=0){ QST.msg=QUEST_MSGS[1]; QST.msgTimer=5; }
      }
      // phase 1: at the camp the boat stops and the violin appears
      if(QST.phase===1 && !QST.found && R.dist>=QST.campDist){
        QST.phase=2; QST.found=true;
        QST.msg=QUEST_MSGS[3]; QST.msgTimer=4;
        R.vin.push({x:GW*0.55,y:GY-52,quest:true}); // big golden violin pickup
        burst(GW*0.55,GY-52,"#ffd36b"); burst(GW*0.55,GY-60,"#E4007C");
        say("Violin found at Camp Rosin! Now race to the stage."); }
      // phase 2: violin collected → phase 3 race
      if(QST.phase===2 && R.dist>=QST.stageDist*0.6){ QST.phase=3; QST.msg=QUEST_MSGS[4]; QST.msgTimer=3.5; }
      if(QST.phase===3 && QST.msgTimer<=0){ QST.msg=QUEST_MSGS[5]; QST.msgTimer=99; }
      // phase 3: reach stage distance → win sequence
      if(!QST.stage && R.dist>=QST.stageDist){
        QST.stage=true; QST.msg=QUEST_MSGS[6]; QST.msgTimer=6;
        R.bonus+=5000; score=Math.floor(R.dist/10)+R.bonus; fdWin();
        burst(GW/2,GY-80,"#E4007C"); burst(GW/3,GY-60,"#ffd36b"); burst(2*GW/3,GY-60,"#7affc8");
        shake=0.9; flash=0.25;
        say("You made it to the stage. The bow hits the strings. Plus 5000 bonus."); }
    }
    // ---- end quest ----
    // the runner
    if(R.relAt&&performance.now()>=R.relAt){ R.relAt=0; R.held=0; if(R.vy<-220) R.vy=-220; }
    if(R.fly>0){ R.fly-=dt; R.on=0; R.car=null; R.jumps=2; R.vy+=(R.held?-1500:720)*dt; R.vy=Math.max(-250,Math.min(220,R.vy)); R.y+=R.vy*dt;   // Icarus mode II: free flight above everything on the ground
      if(R.y<70){ R.y=70; if(R.vy<0) R.vy=0; } if(R.y>GY-70){ R.y=GY-70; if(R.vy>0) R.vy=0; }
      if(!calm&&Math.random()<dt*26) fx.push({x:PX-8-Math.random()*10,y:R.y-10-Math.random()*26,vx:-70-Math.random()*50,vy:-10+Math.random()*20,l:0.5,col:Math.random()<0.5?"#fff3b0":"#ffd36b"});
      if(R.fly<=0){ R.fly=0; R.superT=0; R.clean=0; R.inv=Math.max(R.inv,1.8); R.vy=0; R.held=0; say("Back on the playa. Keep running."); } }
    else if(!R.on){ R.vy+=(R.held&&R.vy<0?1250:1900)*dt*(R.superT>0?0.45:1); var py=R.y; R.y+=R.vy*dt;
      if(R.vy>=0){ for(i=0;i<R.cars.length;i++){ var cr=R.cars[i], top=GY-cr.h; if(PX>cr.x-4&&PX<cr.x+cr.w+4&&py<=top+2&&R.y>=top){ R.y=top; R.vy=0; R.on=1; R.jumps=0; R.car=cr; sBoard(); burst(PX,top,"#F7C6DD","RIDE"); JQ=1; fdRide(cr); break; } } }
      if(!R.on&&R.y>=GY){ R.y=GY; R.vy=0; R.on=1; R.jumps=0; R.car=null; sLand(); JQ=1; JJ.burst(PX,GY,{n:6,speed:80,color:GRD[R.zone],angle:-Math.PI/2,spread:2.6,life:0.35,gravity:0.3,kind:0,size:2}); } }
    else if(R.car){ if(PX<R.car.x-4||PX>R.car.x+R.car.w+4){ R.on=0; R.car=null; R.jumps=1; R.vy=0; } else R.y=GY-R.car.h; }
    // the world
    for(i=R.cars.length-1;i>=0;i--){ var c2=R.cars[i]; c2.x-=(v-(c2.fol?v:c2.v))*dt; if(c2.x+c2.w<-40){ if(R.car===c2) R.car=null; R.cars.splice(i,1); } }
    for(i=R.obs.length-1;i>=0;i--){ var o=R.obs[i]; o.x-=dx; if(o.x+o.w<-30){ R.obs.splice(i,1); continue; }
      if(PX+6>o.x+3&&PX-6<o.x+o.w-3){ var jc=(GY-o.h+5)-R.y; if(o.cl===undefined||jc<o.cl) o.cl=jc; } else if(o.x+o.w-3<=PX-6&&!o.nm){ o.nm=1; if(!o.hit&&o.cl!==undefined&&o.cl>=0&&o.cl<12&&R.fly<=0&&R.superT<=0&&!R.car) jjNear(); }
      if(R.inv<=0&&PX+6>o.x+3&&PX-6<o.x+o.w-3&&R.y>GY-o.h+5){ o.hit=1; if(R.superT<=0&&FD.mask>0){ FD.mask--; R.inv=1.2; burst(PX,R.y-30,FDC.mask,"MASK"); sLand(); continue; } if(R.superT<=0){ TL.h++; energy-=30*AD*fdCost(); streak=0; R.hit=1; R.clean=0; } R.inv=1.2; if(!calm) shake=0.25; flash=0.2; sBad(); burst(PX,R.y-14,"#ff3b3b",o.k==="devil"?"DUST":o.k==="bike"?"BIKE":"HOT"); } }
    for(i=R.vin.length-1;i>=0;i--){ var vn=R.vin[i]; if(vn.car){ vn.x=vn.car.x+vn.ox; if(R.cars.indexOf(vn.car)<0){ R.vin.splice(i,1); continue; } } else { vn.x-=dx; if(FD.v.magnet&&!vn.quest) fdPull(vn,dt); }
      if(vn.x<-20){ if(!vn.quest&&!vn.crate) TL.m++; R.vin.splice(i,1); continue; }
      var hitR=vn.quest||vn.crate?28:15;
      if(Math.abs(vn.x-PX)<hitR&&Math.abs(vn.y-(R.y-16))<(vn.quest||vn.crate?36:24)){
        R.vin.splice(i,1); streak++; R.got++;
        if(vn.crate){ burst(vn.x,vn.y,"#ffd36b"); fdOpen(); } else if(vn.quest){ R.bonus+=2000; score=Math.floor(R.dist/10)+R.bonus; QST.phase=3; QST.msg=QUEST_MSGS[4]; QST.msgTimer=5; burst(PX,R.y-30,"#E4007C","+2000"); burst(PX,R.y-50,"#ffd36b"); say("Violin in hand! Race to the stage."); }
        else { TL.c++; var p=10*mult()*(R.superT>0?2:1)*(1+FD.v.bow); R.bonus+=p; energy=Math.min(100,energy+(QST.stage?0:1)); sVinyl();   /* item 359 (13 Dec 2026, proposed as 353): after the stage a vinyl scores but no longer refills energy, so strong runs end */ burst(vn.x,vn.y,"#ffd36b","+"+p); }
      } }
    if(energy<=0){ energy=0; gameOver(); } }
  // ----- drawing -----
  var SKY=[["#241640","#b03a6a","#ffb56b"],["#a8987e","#dccfb8","#efe6d6"],["#030208","#0b0616","#1c0d2a"],["#04020a","#140822","#2c0f33"]], GRD=["#e2d0b0","#eadfcb","#15101c","#15101c"], INK=["#15111a","#3a3128","#f3eef5","#f3eef5"], MNT=["#3b2547","#b5a58c","#0b0612","#0b0612"];   // fourth entry: Violin Chaser, deep playa at night, a shade warmer
  function skyOf(z,a){ var g=c.createLinearGradient(0,0,0,GY); g.addColorStop(0,SKY[z][0]); g.addColorStop(.62,SKY[z][1]); g.addColorStop(1,SKY[z][2]); c.globalAlpha=a; c.fillStyle=g; c.fillRect(0,0,GW,GY); c.globalAlpha=1; }
  function scene(z,zp,t,d){ var a=Math.min(1,zp/2.5); if(art("g2.bg"+z)){ if(a<1&&z>0&&backdrop("g2.bg"+(z-1),d/GW*0.25)) c.globalAlpha=a; backdrop("g2.bg"+z,d/GW*0.25); c.globalAlpha=1; return; }
    if(a<1&&z>0) skyOf(z-1,1); skyOf(z,z>0?a:1);
    if(z===0){ var sg=c.createRadialGradient(GW*0.78,GY-6,4,GW*0.78,GY-6,120); sg.addColorStop(0,"rgba(255,236,170,.95)"); sg.addColorStop(.2,"rgba(255,200,110,.55)"); sg.addColorStop(1,"rgba(255,180,90,0)"); c.fillStyle=sg; c.fillRect(0,GY-130,GW,130); }
    if(z===2){ c.fillStyle="#fff"; for(var s=0;s<46;s++){ var sx=(s*73.3+((s*s)%17)*9)%GW, sy=(s*41.7)%(GY-90); c.globalAlpha=(0.25+0.6*((s*7)%10)/10)*a*(calm?1:0.75+0.25*Math.sin(t*2+s)); c.fillRect(sx,sy,1.4,1.4); } c.globalAlpha=1; }
    // far mountains
    c.fillStyle=MNT[z]; c.beginPath(); c.moveTo(0,GY); for(var x=0;x<=GW+12;x+=12){ var wx=x+d*0.06; c.lineTo(x,GY-34-(Math.sin(wx*0.013)+Math.sin(wx*0.031+1.7)*0.6+Math.sin(wx*0.007+0.3)*1.2)*14); } c.lineTo(GW,GY); c.fill();
    // far-off art, invented: a ring, a spiral tower, a cube on a pole
    var col=z===2?"rgba(228,0,124,.75)":z===1?"rgba(120,104,84,.45)":"rgba(60,32,70,.7)"; c.strokeStyle=col; c.fillStyle=col; c.lineWidth=2;
    for(var k=-1;k<3;k++){ var bx0=k*260-((d*0.25)%260), kind=((Math.floor(d*0.25/260)+k)%3+3)%3, ax=bx0+130;
      if(kind===0){ c.beginPath(); c.arc(ax,GY-40,22,0,7); c.stroke(); c.fillRect(ax-1,GY-18,2,18); }
      else if(kind===1){ for(var q=0;q<6;q++){ c.beginPath(); c.ellipse(ax,GY-8-q*10,13-q*1.8,3.2,0.25,0,7); c.stroke(); } }
      else { c.fillRect(ax-1,GY-34,2,34); c.strokeRect(ax-11,GY-56,22,22); if(z===2){ c.globalAlpha=0.25; c.fillRect(ax-11,GY-56,22,22); c.globalAlpha=1; } } }
    // the ground
    c.fillStyle=GRD[z]; c.fillRect(0,GY,GW,GH-GY); c.strokeStyle=z===2?"rgba(228,0,124,.7)":"rgba(0,0,0,.25)"; c.lineWidth=z===2?1.5:1; c.beginPath(); c.moveTo(0,GY+0.5); c.lineTo(GW,GY+0.5); c.stroke();
    c.strokeStyle=z===2?"rgba(255,255,255,.08)":"rgba(90,70,40,.22)"; c.lineWidth=1; c.beginPath();
    for(var m=0;m<10;m++){ var cxk=((m*53-d)%(GW+60)+GW+60)%(GW+60)-30, cyk=GY+10+((m*37)%60); c.moveTo(cxk,cyk); c.lineTo(cxk+9,cyk+4); c.lineTo(cxk+15,cyk-2); c.moveTo(cxk+9,cyk+4); c.lineTo(cxk+6,cyk+12); } c.stroke(); }
  function wheel(x,y,r,t,col){ c.fillStyle="#0c0c0e"; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle=col; c.lineWidth=1; c.stroke(); var a=t*7; c.beginPath(); c.moveTo(x-Math.cos(a)*r,y-Math.sin(a)*r); c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r); c.stroke(); }
  // Placeholder art cars (generic shapes, no real camp or vehicle). Swap in approved designs later.
  function dummyCar(cr,z,t){ var x=cr.x, top=GY-cr.h, w=cr.w, night=z===2;
    if(cr.k===3){ c.fillStyle=night?"#1c2a3a":"#6a7f92"; c.fillRect(x+4,top+10,w-8,cr.h-16); c.fillStyle=night?"#0c1620":"#3d4d5c"; c.fillRect(x+w-30,top+14,18,14);
      for(var l=0;l<5;l++){ c.fillStyle="hsl("+((t*90+l*60)%360).toFixed(0)+",100%,65%)"; c.fillRect(x+8+l*18,top+26,10,3); } }
    else { c.fillStyle=night?"#2a1f3a":"#9a8c7a"; c.beginPath(); c.moveTo(x+6,GY-cr.h*0.4); c.lineTo(x+w*0.5,top-6); c.lineTo(x+w-6,GY-cr.h*0.4); c.closePath(); c.fill();
      c.strokeStyle=night?"#ffd36b":"#5a4a3a"; c.lineWidth=1.5; for(var q=0;q<4;q++){ c.beginPath(); c.moveTo(x+w*0.5,top-6); c.lineTo(x+w*0.25+q*w*0.17,GY-cr.h*0.4); c.stroke(); } } }
  function artcar(cr,z,t){ var x=cr.x, top=GY-cr.h, w=cr.w, night=z===2, glowc=["#6fd0ff","#7affc8","#ffd36b","#F7C6DD","#b48cff"][cr.k];
    var ao=art("g2.car"+cr.k); if(ao){ if(night) glow(x+w/2,top+cr.h/2,w*0.7,"rgba(228,0,124,.18)"); c.drawImage(ao.el,(ao.n>1?Math.floor(t*ao.fps)%ao.n:0)*ao.w,0,ao.w,ao.h,x,top-1,w,cr.h+2); c.fillStyle=night?"#2a1030":"#3a2a20"; c.fillRect(x,top,w,3); for(var e2=0;e2<12;e2++){ c.fillStyle="hsl("+(((t*60)+e2*30)%360).toFixed(0)+",100%,"+(night?62:55)+"%)"; c.fillRect(x+3+e2*(w-6)/12,top+3,(w-6)/12-2,1.4); } if(cr.quest&&!QST.found) glow(x+w/2,top-12,16,"rgba(228,0,124,"+(0.4+0.2*Math.sin(t*4)).toFixed(2)+")"); return; }
    if(night) glow(x+w/2,top+cr.h/2,w*0.7,"rgba(228,0,124,.18)");
    if(cr.k>=3){ dummyCar(cr,z,t); } else if(cr.k===0){ c.fillStyle=night?"#16324a":"#5b88a8"; c.beginPath(); c.ellipse(x+w*0.52,GY-cr.h*0.42,w*0.44,cr.h*0.36,0,0,7); c.fill();                    // the whale
      c.beginPath(); c.moveTo(x+10,GY-cr.h*0.45); c.lineTo(x-6,GY-cr.h*0.75); c.lineTo(x+2,GY-cr.h*0.42); c.lineTo(x-6,GY-cr.h*0.15); c.closePath(); c.fill();
      c.fillStyle="#fff"; c.beginPath(); c.arc(x+w*0.84,GY-cr.h*0.5,2.2,0,7); c.fill(); c.fillStyle="#111"; c.beginPath(); c.arc(x+w*0.845,GY-cr.h*0.5,1,0,7); c.fill(); }
    else if(cr.k===1){ c.strokeStyle=night?"#7affc8":"#7a5a3a"; c.lineWidth=3; for(var q=0;q<4;q++){ c.beginPath(); c.arc(x+w*0.42,GY-cr.h*0.42,5+q*5.2,0.4*q,0.4*q+5.2); c.stroke(); }   // the snail
      c.fillStyle=night?"#1d3a30":"#b89a6a"; c.fillRect(x+6,GY-12,w-12,7); c.strokeStyle=night?"#7affc8":"#7a5a3a"; c.lineWidth=2; c.beginPath(); c.moveTo(x+w-14,GY-12); c.lineTo(x+w-6,GY-30); c.moveTo(x+w-22,GY-12); c.lineTo(x+w-18,GY-32); c.stroke();
      c.fillStyle=glowc; c.beginPath(); c.arc(x+w-6,GY-30,2.4,0,7); c.arc(x+w-18,GY-32,2.4,0,7); c.fill(); }
    else { c.fillStyle=night?"#3a2412":"#8a5a2e"; c.beginPath(); c.moveTo(x+2,GY-cr.h*0.55); c.lineTo(x+w-2,GY-cr.h*0.55); c.lineTo(x+w-16,GY-5); c.lineTo(x+14,GY-5); c.closePath(); c.fill();   // the lantern boat
      c.strokeStyle=night?"#ffd36b":"#5a3a1a"; c.lineWidth=1.5; c.beginPath(); c.moveTo(x+w*0.5,GY-cr.h*0.55); c.lineTo(x+w*0.5,top+3); c.stroke();
      for(var l=0;l<6;l++){ var on=((t*3|0)+l)%2; c.fillStyle=on?"#ffd36b":"rgba(255,211,107,.35)"; c.beginPath(); c.arc(x+12+l*(w-24)/5,GY-cr.h*0.55+6+Math.sin(l*1.3)*2,2,0,7); c.fill(); } }
    if(cr.quest&&!QST.found) glow(x+w/2,top-12,16,"rgba(228,0,124,"+(0.4+0.2*Math.sin(t*4)).toFixed(2)+")");   // the violin is still on board
    wheel(x+22,GY-5,5,t,glowc); wheel(x+w-22,GY-5,5,t,glowc);
    c.strokeStyle=night?"rgba(255,255,255,.5)":"rgba(40,30,20,.7)"; c.lineWidth=1.5; c.beginPath(); c.moveTo(x+14,top+3); c.lineTo(x+14,GY-cr.h*0.5); c.moveTo(x+w-14,top+3); c.lineTo(x+w-14,GY-cr.h*0.5); c.stroke();
    c.fillStyle=night?"#2a1030":"#3a2a20"; c.fillRect(x,top,w,4);                                                                  // the deck you can land on
    for(var e=0;e<12;e++){ c.fillStyle="hsl("+(((t*60)+e*30)%360).toFixed(0)+",100%,"+(night?62:55)+"%)"; c.fillRect(x+3+e*(w-6)/12,top+4,(w-6)/12-2,1.6); } }
  function obstacle(o,z,t){ var x=o.x, y=GY, ink=z===2?"#6fd0ff":INK[z]; if(spr("g2."+o.k,x+o.w/2,y,o.h+6,t)) return;
    if(o.k==="bike"){ c.strokeStyle=ink; c.lineWidth=1.6; c.beginPath(); c.arc(x+7,y-7,6.5,0,7); c.stroke(); c.beginPath(); c.arc(x+23,y-7,6.5,0,7); c.stroke();
      c.beginPath(); c.moveTo(x+7,y-7); c.lineTo(x+14,y-16); c.lineTo(x+23,y-7); c.lineTo(x+13,y-7); c.lineTo(x+14,y-16); c.moveTo(x+12,y-18); c.lineTo(x+17,y-18); c.moveTo(x+23,y-7); c.lineTo(x+21,y-17); c.lineTo(x+25,y-18); c.stroke(); }
    else if(o.k==="devil"){ c.strokeStyle=z===2?"rgba(255,220,200,.75)":z===1?"rgba(120,100,80,.9)":"rgba(150,120,90,.9)"; c.lineWidth=1.6;
      for(var i=0;i<7;i++){ var yy=y-3-i*5, ww=3+i*1.5, ox=Math.sin(t*9+o.ph+i*0.8)*(1.5+i*0.5); c.beginPath(); c.ellipse(x+o.w/2+ox,yy,ww,2,0,0,7); c.stroke(); } }
    else { c.fillStyle=z===2?"#2a2a32":"#3b3530"; c.fillRect(x+1,y-18,o.w-2,18); c.strokeStyle=z===2?"#6fd0ff":"#1d1a18"; c.lineWidth=1; c.strokeRect(x+1,y-18,o.w-2,18); c.beginPath(); c.moveTo(x+1,y-12); c.lineTo(x+o.w-1,y-12); c.moveTo(x+1,y-6); c.lineTo(x+o.w-1,y-6); c.stroke();
      for(var f=0;f<3;f++){ var fh=6+3*Math.sin(t*11+o.ph+f*2); c.fillStyle=f===1?"#ffd36b":"#ff6a2a"; c.beginPath(); c.moveTo(x+3+f*5,y-18); c.lineTo(x+5.5+f*5,y-18-fh); c.lineTo(x+8+f*5,y-18); c.fill(); } } }
  function questVinyl(x,y,t){ // the violin waiting at the camp: brown scroll, pulsing pink glow
    var pulse=0.7+0.3*Math.sin(t*4);
    glow(x,y,28*pulse,"rgba(228,0,124,"+(0.5*pulse).toFixed(2)+")");
    glow(x,y,16,"rgba(255,211,107,.4)");
    // violin body (simplified hourglass)
    c.fillStyle="#b0602a"; c.beginPath(); c.ellipse(x,y+2,8,10,0,0,7); c.fill();
    c.fillStyle="#8a4020"; c.beginPath(); c.ellipse(x,y-6,5,6,0,0,7); c.fill();
    c.fillStyle="#c07030"; c.beginPath(); c.arc(x,y+6,5,0,7); c.fill();
    c.fillStyle="#ffd36b"; c.beginPath(); c.arc(x,y+6,2,0,7); c.fill(); // tailpiece
    c.strokeStyle="#5a2a0e"; c.lineWidth=1; c.beginPath(); c.moveTo(x-1,y-16); c.lineTo(x+1,y-16); c.lineTo(x+1,y+14); c.lineTo(x-1,y+14); c.closePath(); c.stroke(); // neck
    // pulsing text
    var ta=Math.min(1,pulse); c.globalAlpha=ta*0.9; c.fillStyle="#ffd36b"; c.font="bold 7px 'IBM Plex Mono',monospace"; c.textAlign="center"; c.fillText("GRAB",x,y-24);
    c.globalAlpha=1; }
  function goldVinyl(x,y,t){ glow(x,y,13,"rgba(255,211,107,.35)"); if(spr("g2.vinyl",x,y,17,t,1)) return; c.fillStyle="#ffd36b"; c.beginPath(); c.arc(x,y,7,0,7); c.fill(); c.strokeStyle="#b8862a"; c.lineWidth=.8; c.beginPath(); c.arc(x,y,4.6,0,7); c.stroke();
    c.fillStyle="#1a1206"; c.beginPath(); c.arc(x,y,1.6,0,7); c.fill(); c.strokeStyle="rgba(255,255,255,.85)"; c.lineWidth=1; var a=t*5+x*0.05; c.beginPath(); c.arc(x,y,5.8,a,a+0.7); c.stroke(); }
  // Wax wings: our own feathered wings with an LED strip (not a copy of any real art car)
  function waxWings(x,y,t){ var f=Math.sin(t*10)*0.45; c.save(); c.translate(x,y-22);
    [-1,1].forEach(function(sd){ c.save(); c.scale(sd,1); c.rotate(-0.5+f*0.6);
      var g=c.createLinearGradient(0,0,0,-26); g.addColorStop(0,"rgba(255,255,255,.95)"); g.addColorStop(1,"rgba(228,0,124,.55)");
      c.fillStyle=g; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(14,-14,30,-22); c.quadraticCurveTo(22,-8,18,4); c.quadraticCurveTo(10,4,0,0); c.fill();
      c.strokeStyle="rgba(255,211,107,.9)"; c.lineWidth=1.2; c.beginPath(); c.moveTo(2,-1); c.quadraticCurveTo(14,-12,28,-20); c.stroke();
      c.fillStyle="#ffd36b"; for(var i=0;i<4;i++){ c.beginPath(); c.arc(6+i*5,-4-i*2.5,1,0,6.283); c.fill(); }
      c.restore(); }); c.restore(); }
  // Icarus mode II: our own figure in a golden glow, hair streaming, leaning into the flight. Glow and light only; no character from anywhere else.
  function aura2(x,y,t){ var cy=y-18, fl=calm?1:0.82+0.18*Math.sin(t*23), i;
    glow(x,cy,74*fl,"rgba(255,226,122,.26)"); glow(x,cy,42*fl,"rgba(255,236,160,.24)");
    c.save(); c.globalCompositeOperation="lighter";
    for(i=0;i<7;i++){ var ph=t*(calm?0:7)+i*0.9, fx0=x-20+i*6.5, hh=26+14*Math.sin(ph)+ (i%2)*8, g=c.createLinearGradient(0,cy+18,0,cy+18-hh-30);
      g.addColorStop(0,"rgba(255,211,107,0)"); g.addColorStop(.35,"rgba(255,226,122,.22)"); g.addColorStop(1,"rgba(255,255,255,0)"); c.fillStyle=g;
      c.beginPath(); c.moveTo(fx0-6,cy+18); c.quadraticCurveTo(fx0-9+3*Math.sin(ph*1.3),cy-hh*0.5,fx0+2*Math.sin(ph),cy-hh-24); c.quadraticCurveTo(fx0+9+3*Math.sin(ph*1.7),cy-hh*0.5,fx0+6,cy+18); c.fill(); }
    c.restore();
    if(!calm){ c.strokeStyle="rgba(255,255,255,.85)"; c.lineWidth=1; for(i=0;i<2;i++){ var sa=((t*3+i*1.7)%1), sx=x-26+((i*37+Math.floor(t*3+i*1.7)*53)%52), sy=cy-30+((i*29+Math.floor(t*3+i*1.7)*31)%50); c.globalAlpha=1-sa; c.beginPath(); c.moveTo(sx,sy); c.lineTo(sx+4,sy+5); c.lineTo(sx+1,sy+6); c.lineTo(sx+5,sy+12); c.stroke(); } c.globalAlpha=1; } }
  function hair2(x,y,t){ var hy=y-33, i, w=calm?0:Math.sin(t*12);   // hair of light, streaming back from the head
    c.save(); c.globalCompositeOperation="lighter"; glow(x,hy,13,"rgba(255,240,170,.6)");
    for(i=0;i<5;i++){ var g=c.createLinearGradient(x,hy,x-30,hy-8+i*4); g.addColorStop(0,"rgba(255,246,200,.95)"); g.addColorStop(1,"rgba(255,211,107,0)"); c.strokeStyle=g; c.lineWidth=2.4-i*0.25; c.lineCap="round";
      c.beginPath(); c.moveTo(x-1,hy-3+i*1.4); c.quadraticCurveTo(x-13,hy-9+i*3+w*2,x-27-i*2,hy-6+i*4.5+w*(i-2)); c.stroke(); }
    c.lineCap="butt"; c.fillStyle="#fffbe6"; c.beginPath(); c.arc(x,hy,5.2,Math.PI,0); c.fill(); c.restore(); }
  // ---------- the violinist (25 Dec 2026, second drawing): Seth Schwarz, drawn over his public photo from the Karoo (img/xo-moon-g20 on sethschwarz.com), so face,
  // hairline, build and the way he holds the violin are his. Desert: batik shirt, aviators, red trousers. Winter: his black glasses, navy coat, pink scarf.
  // Inside, the coordinates are the pixels of that photo; outside, feet are at 0 and the hair ends at about -218. The head is drawn 1.68 times larger, so the face reads on a phone ----------
  var SETH=(function(){
   function rnd(q){return function(){q=(q*16807)%2147483647;return (q-1)/2147483646}}
   var TAU=6.2832,K=.183,X0=1172,Y0=1400,stoff={};
   function P(g,s){g.beginPath();var a=s.split(" "),i=0,z,n;while(i<a.length){z=a[i++];if(z==="Z"){g.closePath();continue}n=[];while(i<a.length&&!/[MLQCZ]/.test(a[i]))n.push(+a[i++]);var j;if(z==="M")g.moveTo(n[0],n[1]);else if(z==="L")for(j=0;j<n.length;j+=2)g.lineTo(n[j],n[j+1]);else if(z==="Q")for(j=0;j<n.length;j+=4)g.quadraticCurveTo(n[j],n[j+1],n[j+2],n[j+3]);else for(j=0;j<n.length;j+=6)g.bezierCurveTo(n[j],n[j+1],n[j+2],n[j+3],n[j+4],n[j+5])}}
   function F(g,s,f){P(g,s);g.fillStyle=f;g.fill()}
   function S(g,s,f,w){P(g,s);g.strokeStyle=f;g.lineWidth=w;g.stroke()}
   function V(g,x0,y0,x1,y1,a){var v=g.createLinearGradient(x0,y0,x1,y1);a.forEach(function(c,i){v.addColorStop(i/(a.length-1),c)});return v}
   function muster(g,art){if(stoff[art])return stoff[art];var c=document.createElement("canvas"),x,i,r=rnd(art==="winter"?12:7);c.width=c.height=192;x=c.getContext("2d");
    function bl(a,b,s,f,n){x.fillStyle=f;for(var k=0;k<n;k++){var w=k*TAU/n+a;x.beginPath();x.ellipse(a+Math.cos(w)*s,b+Math.sin(w)*s,s*.8,s*.42,w,0,TAU);x.fill()}}
    if(art==="winter"){x.fillStyle="#a8283f";x.fillRect(0,0,192,192);for(i=0;i<34;i++)bl(r()*176+8,r()*176+8,6+r()*5,["#e9cfcb","#6d9aa5","#d8778c","#41657a"][i%4],5)}
    else{x.fillStyle="#f4ead6";x.fillRect(0,0,192,192);x.strokeStyle="#9a6a3a";x.lineWidth=2;for(i=0;i<9;i++){var a=r()*192,b=r()*192;x.beginPath();x.moveTo(a,b);x.bezierCurveTo(a+30,b-26,a+44,b+26,a+74,b+4);x.stroke()}
     [[44,52],[140,148]].forEach(function(p){x.fillStyle="#5a2f18";x.beginPath();for(var k=0;k<14;k++){var w=k*TAU/14,q=k%2?44:32;x.lineTo(p[0]+Math.cos(w)*q*.85,p[1]+Math.sin(w)*q)}x.fill();bl(p[0],p[1],15,"#c98a3a",7);bl(p[0],p[1],10,"#7a1420",6);bl(p[0],p[1],4,"#e8b45a",5)});
     [[140,40],[46,146]].forEach(function(p){bl(p[0],p[1],11,"#9c2a2c",5);bl(p[0]+26,p[1]+22,7,"#cf8f35",5);bl(p[0]-26,p[1]-16,6,"#8a4a22",5)})}
    x=g.createPattern(c,"repeat");try{x.setTransform(new DOMMatrix([.8,0,0,.8,1040,540]))}catch(z){}return stoff[art]=x}
   function kopf(g,win){var haut=V(g,1140,380,1240,470,win?["#e2a986","#f0c09c","#eab491"]:["#d5946a","#e9ac80","#d79568"]),tief=win?"rgba(150,80,60,.42)":"rgba(130,58,34,.45)";
    F(g,"M 1138 430 L 1140 520 Q 1170 540 1206 520 L 1206 470 Z",win?"#d79f7f":"#c4835c");
    /* back and side of the hair, cut short round the ear */
    F(g,"M 1152 352 Q 1116 356 1112 392 Q 1112 416 1122 436 Q 1130 456 1141 462 L 1152 420 L 1166 372 Z",V(g,1130,350,1138,460,["#8a5e36","#6b4526","#4d311d"]));S(g,"M 1122 380 L 1118 400 M 1130 376 L 1125 404 M 1138 376 L 1133 408 M 1146 378 L 1142 408 M 1120 412 L 1122 428","rgba(196,146,92,.55)",1.6);
    /* the face: high forehead, straight cheek, strong round jaw */
    F(g,"M 1154 372 Q 1160 352 1190 353 Q 1218 354 1231 374 Q 1241 388 1242 402 Q 1239 412 1242 424 L 1241 440 Q 1242 456 1238 472 Q 1232 490 1214 499 Q 1194 505 1176 497 Q 1154 484 1147 458 L 1144 420 Z",haut);
    F(g,"M 1118 424 Q 1116 412 1128 412 Q 1144 414 1148 430 Q 1149 448 1142 455 Q 1130 454 1124 440 Z",win?"#e6a684":"#d88e64");S(g,"M 1125 424 Q 1136 418 1141 432 Q 1141 442 1136 447",tief,2.4);
    /* temple and cheek in shade */
    F(g,"M 1154 368 Q 1148 400 1146 440 L 1160 480 Q 1190 440 1184 356 Z",V(g,1148,0,1182,0,[tief,"rgba(150,80,60,0)"]));F(g,"M 1206 440 Q 1190 434 1186 424 Q 1172 440 1184 456 Z",V(g,1180,430,1200,446,["rgba(214,110,84,.0)","rgba(190,96,70,.22)"]));
    /* short beard: thick on the jaw, thinner to the cheek, moustache apart from it */
    var bart=win?"rgba(112,74,46,.82)":"rgba(104,62,34,.84)";
    var form="M 1146 432 Q 1160 440 1172 452 Q 1184 464 1188 477 Q 1198 485 1210 483 Q 1226 481 1233 467 L 1240 454 Q 1242 474 1232 488 Q 1218 503 1196 504 Q 1172 502 1156 483 Q 1145 464 1146 432 Z";
    F(g,form,V(g,1186,440,1172,500,[win?"rgba(120,80,52,.34)":"rgba(112,66,36,.4)",win?"rgba(96,62,38,.8)":"rgba(88,50,27,.84)"]));g.save();P(g,form);g.clip();g.beginPath();var q=rnd(5),n;for(n=0;n<230;n++){var bx=1142+q()*100,by=430+q()*76,k=(bx-1192)/50;g.moveTo(bx,by);g.lineTo(bx+k*2.4,by+4.6)}g.strokeStyle="rgba(58,34,20,.4)";g.lineWidth=.8;g.stroke();g.beginPath();for(n=0;n<90;n++){bx=1142+q()*100;by=430+q()*76;g.moveTo(bx,by);g.lineTo(bx+(bx-1192)/25,by+4)}g.strokeStyle="rgba(206,150,98,.4)";g.stroke();g.restore();
    g.beginPath();for(n=0;n<60;n++){bx=1147+q()*q()*40;by=430+(bx-1147)*.75+q()*16-8;g.moveTo(bx,by);g.lineTo(bx+.6,by+4)}g.strokeStyle="rgba(84,50,30,.34)";g.lineWidth=.7;g.stroke();
    var mo=win?"rgba(108,70,44,.62)":"rgba(98,56,30,.66)";F(g,"M 1192 464 Q 1194 450 1208 444.5 Q 1217 441.5 1222 444 Q 1231 442 1236 450 Q 1239 456 1238 464 Q 1234 451 1222 449.5 Q 1206 449 1197 456 Q 1194 460 1192 464 Z",mo);F(g,"M 1212 465.5 Q 1219 463.5 1226 465.5 Q 1224 471 1219 471 Q 1214 471 1212 465.5 Z",win?"rgba(108,70,44,.42)":"rgba(98,56,30,.45)");
    /* mouth, a small smile */
    F(g,"M 1200 454 Q 1212 450 1219 451.5 Q 1226 449 1235 452 Q 1228 462 1217 462.5 Q 1207 462 1200 454 Z","#b65a52");S(g,"M 1198 453 Q 1217 458 1236 451","#7a2f30",1.8);
    /* nose: straight, broad tip */
    F(g,"M 1213 402 Q 1208 420 1206 432 Q 1207 440 1215 438 Q 1222 441 1230 436 Q 1236 432 1231 424 Q 1224 412 1221 402 Z",win?"#e9ad89":"#e2a074");S(g,"M 1207 429 Q 1204 438 1212 438 Q 1222 440 1231 435",tief,2.6);F(g,"M 1222 412 L 1230 427 Q 1226 431 1221 427 Z","rgba(255,226,196,.5)");
    /* no glasses (Martin, 25 Dec 2026: he does not normally wear any): his own calm, light grey-blue eyes under straight, strong brows, after the portrait photos */
    F(g,"M 1173 396 Q 1192 392 1210 398 L 1208 412 Q 1192 418 1177 413 Z M 1221 398 Q 1231 393 1240 397 L 1238 411 Q 1230 416 1223 411 Z",win?"rgba(150,80,60,.2)":"rgba(130,58,34,.24)");
    var au="M 1178 407 Q 1185 401.6 1194 401.6 Q 1203 402.4 1208 408.4 Q 1201 412.6 1192.5 412.6 Q 1184 412.2 1178 407 Z M 1222 408.2 Q 1226 402.2 1232 402 Q 1237 402.6 1239.4 406.6 Q 1236 412 1230.5 412.2 Q 1225.5 411.8 1222 408.2 Z";
    F(g,au,"#eee4da");g.save();P(g,au);g.clip();
    [[1195,1],[1232,.86]].forEach(function(e){g.fillStyle="#47606b";g.beginPath();g.arc(e[0],406.6,5.6*e[1],0,TAU);g.fill();g.fillStyle="#86a3ad";g.beginPath();g.arc(e[0],407.4,4*e[1],0,TAU);g.fill();g.fillStyle="#10181e";g.beginPath();g.arc(e[0],406.4,2.3*e[1],0,TAU);g.fill()});
    S(g,"M 1176 404 Q 1192 398.6 1210 405 M 1220 404.6 Q 1231 399 1241 403.4","rgba(60,30,22,.4)",4.6);g.restore();
    g.fillStyle="rgba(255,255,255,.95)";g.beginPath();g.arc(1197,404.6,1.2,0,TAU);g.arc(1233.6,404.6,1,0,TAU);g.fill();
    S(g,"M 1177 407.4 Q 1185 401 1194 401 Q 1204 401.8 1209 408.8 M 1221.4 408.6 Q 1226 401.6 1232 401.4 Q 1237.6 402 1240 406.4","#54321f",2.2);S(g,"M 1181 410.8 Q 1193 415 1205 411 M 1225 410.6 Q 1231 414 1237.4 410",tief,1.2);
    S(g,"M 1179 401.6 Q 1192 396 1208 401.4 M 1223 401.8 Q 1231 397 1239 400.6",tief,1.7);S(g,"M 1182 417.5 Q 1192 421 1202 418",tief,1);
    F(g,"M 1171 394.5 Q 1180 387 1192 386.4 Q 1204 387 1212 391.6 L 1211.4 396 Q 1203 393 1192 392.6 Q 1181 393 1171 394.5 Z M 1220.6 392 Q 1227 387.4 1233 387.4 Q 1239 388.4 1241.6 393.6 Q 1236 392.4 1231 392.8 Q 1225 393.4 1221 396 Z",win?"#5b3b24":"#583619");
    /* hair on top: combed back from the forehead, a little ruffled */
    F(g,"M 1151 414 Q 1152 392 1161 378 Q 1160 366 1170 361 Q 1190 354 1206 357 Q 1220 361 1229 378 L 1233 396 Q 1238 374 1224 354 Q 1219 343 1206 336 L 1207 332 L 1198 332 Q 1192 327 1183 326 L 1185 330 Q 1168 327 1154 335 L 1146 334 L 1146 339 Q 1134 343 1127 353 L 1120 355 L 1123 360 Q 1115 372 1114 392 Q 1122 384 1130 382 L 1131 396 L 1138 384 L 1140 402 L 1146 388 Q 1146 402 1151 414 Z",V(g,1124,346,1222,366,["#7d532e","#ae7d46","#946439"]));
    var hr=rnd(9),t0;[["#46301c",2.2,9,.6],["#b98d58",1.5,13,.75],["#6a4728",1.6,9,.8],["#96693d",1.1,12,.8]].forEach(function(f){g.beginPath();for(var n=0;n<f[2];n++){t0=hr();var sx=1168+t0*56,sy=359-Math.sin(t0*3)*3+t0*t0*12,ex=1119+t0*46+hr()*10,ey=372-t0*34-hr()*5;g.moveTo(sx,sy);g.bezierCurveTo(sx-2,sy-13-t0*5,(sx+ex)/2+10,ey-6+(1-t0)*4,ex,ey)}g.strokeStyle=f[0];g.lineWidth=f[1];g.globalAlpha=f[3];g.stroke();g.globalAlpha=1});
    S(g,"M 1162 376 Q 1162 367 1171 362 Q 1190 355 1206 358 Q 1220 362 1229 378","rgba(84,52,28,.6)",1.8)}
   // the head never changes, so it is drawn once per outfit and then used as a picture
   function bild(art){var k="k"+art,c=stoff[k],x;if(c)return c;c=document.createElement("canvas");c.width=238;c.height=329;x=c.getContext("2d");x.scale(1.4,1.4);x.translate(-1100,-315);x.lineCap=x.lineJoin="round";kopf(x,art==="winter");return stoff[k]=c}
   // o: w sway -1..1, bogen 0..1 bow position, bp beat, art "wueste" or "winter", licht(g,x,y,dx,dy) draws the lights on the bow
   function male(g,o){var w=o.w,art=o.art,win=art==="winter",ST=muster(g,art),haut=win?"#eab491":"#dc9a6e",sch=win?"#c98a6c":"#b87048",i;
    var dx=.742,dy=-.67,L=330,cx0=1262,cy0=478,t=.2+.5*o.bogen,hx=cx0-dx*L*t,hy=cy0-dy*L*t;
    function u(x,y){return [(x-X0)*K,(y-Y0)*K]}
    g.save();g.scale(K,K);g.translate(-X0,-Y0);g.lineCap=g.lineJoin="round";
    /* legs and shoes stay on the ground */g.save();g.translate(0,890);g.scale(1,.836);g.translate(0,-890);
    F(g,"M 1026 890 Q 1040 1080 1034 1200 L 1046 1470 L 1126 1470 L 1146 1200 L 1164 1010 L 1186 1200 L 1206 1470 L 1288 1470 L 1300 1200 Q 1310 1050 1298 890 Z",V(g,1020,0,1310,0,["#a5141f","#dc2a34","#c01c28","#e23a40"]));S(g,"M 1164 1010 L 1170 920 M 1060 1010 Q 1090 1030 1130 1020 M 1200 1040 Q 1240 1050 1280 1030","rgba(110,6,20,.5)",5);
    F(g,"M 1020 1500 Q 1016 1462 1050 1462 L 1126 1462 Q 1156 1476 1156 1500 Z M 1196 1500 L 1200 1462 L 1290 1462 Q 1334 1476 1336 1500 Z",win?"#17132c":"#3d2417");g.restore();
    g.translate(X0,900);g.rotate(w*.03);g.translate(-X0,-900);
    /* violin arm: sleeve to the elbow, forearm up to the neck of the violin */
    var hand="M 1392 474 Q 1392 446 1412 440 L 1450 438 Q 1462 446 1458 470 Q 1450 500 1432 508 L 1404 506 Z";
    if(win){F(g,"M 1402 490 L 1444 490 L 1444 540 L 1402 540 Z",sch);F(g,"M 1290 540 Q 1330 548 1356 600 L 1398 604 L 1404 520 L 1448 520 L 1446 640 Q 1430 694 1390 692 Q 1330 690 1296 640 Z",V(g,1290,560,1440,690,["#2a2856","#1b1938"]));F(g,"M 1398 526 L 1450 526 L 1449 552 L 1396 552 Z","#403c78")}
    else{F(g,"M 1396 620 L 1398 500 L 1440 500 L 1436 620 Z",haut);F(g,"M 1398 500 L 1412 500 L 1408 620 L 1396 620 Z",sch);S(g,"M 1394 548 L 1440 545","#4a2a1c",4);F(g,"M 1290 540 Q 1330 552 1352 596 L 1400 598 L 1436 578 L 1442 640 Q 1420 696 1384 692 Q 1330 688 1300 640 Z",ST);F(g,"M 1346 602 L 1400 598 L 1436 578 L 1442 640 Q 1420 696 1384 692 Q 1360 690 1342 676 Z","#2c1a12");F(g,"M 1400 598 L 1436 574 L 1446 632 L 1424 640 Z","#8d7a63");g.fillStyle="#d9a04a";[[1370,640],[1396,656],[1378,668],[1410,632]].forEach(function(q){g.beginPath();g.arc(q[0],q[1],3.6,0,TAU);g.fill()})}
    /* torso: broad shoulders, shirt worn loose over the trousers */
    var R=(win?"M 1142 512 Q 1090 524 1062 548 L 1062 908":"M 1142 512 Q 1090 524 1062 548 Q 1046 600 1050 700 Q 1050 800 1040 870 L 1022 914")+" Q 1090 922 1150 908 Q 1220 912 1292 926 L 1302 880 Q 1302 760 1306 690 Q 1322 610 1322 566 Q 1300 540 1262 532 Q 1210 516 1142 512 Z";
    g.save();P(g,R);g.clip();g.fillStyle=ST;g.fillRect(1010,500,330,440);
    if(!win){F(g,"M 1000 770 L 1050 742 Q 1070 772 1092 766 Q 1130 720 1170 724 Q 1200 760 1216 762 Q 1240 730 1262 744 Q 1286 780 1310 776 L 1330 940 L 1000 940 Z","#2a1a12");S(g,"M 1040 752 Q 1070 776 1092 768 Q 1130 722 1170 726 Q 1200 762 1216 764 Q 1240 732 1262 746 Q 1286 782 1312 778","#c58a3c",5);g.fillStyle="#d9a04a";for(i=0;i<24;i++){g.beginPath();g.arc(1046+(i*53)%250,800+(i*31)%104,3.8,0,TAU);g.fill()}}
    g.fillStyle=V(g,1040,0,1320,0,["rgba(40,14,20,.42)","rgba(40,14,20,0)","rgba(40,14,20,0)","rgba(30,10,24,.34)"]);g.fillRect(1010,500,330,440);S(g,"M 1168 560 L 1160 910","rgba(40,20,14,.45)",4);g.restore();
    F(g,"M 1140 508 L 1208 512 L 1172 578 Z",haut);if(!win)F(g,"M 1140 504 L 1118 520 L 1166 580 L 1172 562 Z M 1206 512 L 1226 524 L 1178 580 L 1172 562 Z","#c98a3a");
    if(win){var m=V(g,1010,0,1330,0,["#17153a","#2c2a60","#25224f","#454286"]);
     F(g,"M 1128 514 Q 1076 524 1052 548 Q 1034 640 1036 780 Q 1012 960 "+(1006+w*22)+" 1180 Q 1060 1204 "+(1110+w*14)+" 1176 Q 1118 860 1112 700 Q 1114 590 1140 524 Z",m);F(g,"M 1226 522 Q 1302 536 1328 566 Q 1326 660 1312 780 Q 1320 960 "+(1340+w*22)+" 1172 Q 1290 1196 "+(1246+w*14)+" 1176 Q 1242 860 1244 700 Q 1238 590 1210 530 Z",m);S(g,"M 1326 572 Q 1324 660 1311 780 Q 1319 960 "+(1338+w*22)+" 1168","rgba(200,212,255,.5)",7);S(g,"M 1112 700 Q 1114 590 1140 526 M 1244 700 Q 1238 590 1212 532","rgba(150,150,220,.45)",6)}
    /* head, chin on the violin */
    g.save();g.translate(1186,512);g.scale(1.68,1.68);g.rotate(w*.03);g.translate(-1186,-506);g.imageSmoothingQuality="high";g.drawImage(bild(art),1100,315,170,235);g.restore();
    if(win){S(g,"M 1112 532 Q 1170 560 1236 534","#E4007C",40);S(g,"M 1112 528 Q 1060 500 "+(1012-w*20)+" "+(512+w*16)+" Q 960 524 "+(906-w*40)+" "+(478-w*30),"#E4007C",34);S(g,"M 1100 516 Q 1056 494 "+(1012-w*20)+" "+(504+w*16),"rgba(255,150,205,.5)",5);S(g,"M 1118 526 Q 1170 550 1230 528","rgba(255,150,205,.6)",6)}
    /* the violin: dark red brown, seen from slightly below as in the photo */
    g.save();g.translate(1300,494);g.rotate(-.13+w*.02);var v=V(g,0,-30,0,38,["#7a3318","#b05a26","#5d2210","#2e0f08"]);g.fillStyle=v;P(g,"M -92 6 Q -92 -26 -58 -28 Q -34 -28 -22 -16 Q -8 -10 6 -17 Q 22 -26 50 -24 Q 82 -20 84 0 Q 82 22 50 26 Q 22 28 6 20 Q -8 14 -22 22 Q -36 36 -60 36 Q -92 36 -92 6 Z");g.fill();g.strokeStyle="#2a0d07";g.lineWidth=3;g.stroke();S(g,"M -84 14 Q -66 32 -36 26 M 14 20 Q 46 24 76 10","rgba(226,140,70,.6)",4);F(g,"M -30 -12 L 186 -9 L 186 3 L -30 1 Z","#140c0c");F(g,"M -94 -12 L -46 -10 L -46 0 L -94 0 Z","#1b0f0d");F(g,"M -44 -22 L -36 -22 L -36 6 L -44 6 Z","#e9c68c");S(g,"M -80 -8 L 186 -6","rgba(255,244,220,.75)",2);S(g,"M 186 -3 Q 214 -4 216 -14 Q 212 -26 200 -20 Q 194 -10 206 -10","#3a1509",9);S(g,"M 192 -14 L 188 -24 M 200 4 L 200 15","#140c0c",5);g.restore();
    F(g,hand,haut);S(g,"M 1404 446 L 1402 468 M 1418 441 L 1417 464 M 1433 439 L 1433 462 M 1447 440 L 1448 460",sch,3.4);
    /* bow, then the bow arm in front */
    S(g,"M "+hx+" "+hy+" L "+(hx+dx*L)+" "+(hy+dy*L),"#1d1110",8);S(g,"M "+(hx+7)+" "+(hy+8)+" L "+(hx+dx*L+3)+" "+(hy+dy*L+7),"#fff3da",4.5);
    var e=[962+(hx-1170)*.55,582+(hy-530)*.42];
    if(win){var wa=Math.atan2(hy-e[1],hx-e[0]),wl=Math.sqrt((hx-e[0])*(hx-e[0])+(hy-e[1])*(hy-e[1]));S(g,"M 1084 604 L "+(e[0]+10)+" "+(e[1]+12),"#17153a",104);
     g.save();g.translate(e[0],e[1]);g.rotate(wa);F(g,"M -34 -34 Q -6 -52 40 -46 L "+(wl-34)+" -30 L "+(wl-34)+" 30 L 40 48 Q -10 56 -38 34 Q -50 0 -34 -34 Z",V(g,0,-48,0,52,["#4a4790","#322f6b","#1d1b40"]));S(g,"M -30 -34 Q -4 -49 40 -43 L "+(wl-40)+" -28","rgba(190,200,255,.4)",4);S(g,"M 30 40 Q 52 20 48 -6 M 78 36 Q 90 18 86 2","rgba(12,10,34,.4)",4);F(g,"M "+(wl-46)+" -32 L "+(wl-26)+" -30 L "+(wl-26)+" 30 L "+(wl-46)+" 33 Z","#5a56a6");g.restore()}
    else{var ey=e[1]-16,ca=Math.atan2(hy-ey,hx-e[0]),wx=e[0]+46*Math.cos(ca),wy=ey+46*Math.sin(ca);
     S(g,"M 1076 612 L "+(e[0]+8)+" "+(e[1]+16),"rgba(36,20,13,.55)",92);S(g,"M 1092 598 L "+(e[0]+50)+" "+(e[1]+8),ST,84);S(g,"M "+(e[0]+34)+" "+(e[1]+14)+" L "+(e[0]+8)+" "+(e[1]+12),"#2c1a12",98);g.fillStyle="#d9a04a";[[-22,30],[6,44],[30,34],[-8,8],[22,56]].forEach(function(q){g.beginPath();g.arc(e[0]+q[0],e[1]+q[1],3.6,0,TAU);g.fill()});
     g.save();g.translate(e[0],ey);g.rotate(ca);var fl=Math.sqrt((hx-e[0])*(hx-e[0])+(hy-ey)*(hy-ey));F(g,"M 20 -36 Q 80 -40 "+(fl-26)+" -19 L "+fl+" -18 L "+fl+" 18 L "+(fl-26)+" 18 Q 80 36 20 36 Z",V(g,0,-34,0,34,["#e9ac80",haut,sch]));F(g,"M 6 -44 Q 28 -50 46 -42 Q 54 0 44 42 Q 24 48 4 42 Z","#8d7a63");F(g,"M -26 -38 Q 4 -54 26 -45 Q 34 0 24 45 Q 0 50 -26 38 Q -36 0 -26 -38 Z","#2c1a12");S(g,"M "+(fl-52)+" -23 Q "+(fl-45)+" 0 "+(fl-53)+" 22","#4a2a1c",4);S(g,"M "+(fl-60)+" -24 Q "+(fl-53)+" 0 "+(fl-61)+" 23","#c8c2b4",2.4);g.restore()}
    g.fillStyle=haut;g.beginPath();g.ellipse(hx,hy,29,24,-.5,0,TAU);g.fill();S(g,"M "+(hx+4)+" "+(hy-20)+" L "+(hx+14)+" "+(hy+4)+" M "+(hx-8)+" "+(hy-18)+" L "+(hx+2)+" "+(hy+10),sch,3.4);S(g,"M "+(hx-2)+" "+(hy-19)+" L "+(hx+6)+" "+(hy-22),"#15121a",6);
    if(o.licht){g.translate(X0,Y0);g.scale(1/K,1/K);var a=u(hx,hy);o.licht(g,a[0],a[1],dx*L*K,dy*L*K)}
    g.restore();var z=u(cx0,cy0);return {cx:z[0],cy:z[1]}}
   /* the head alone, for very small figures: x middle, y chin, h height */
   function kopfbild(g,x,y,h,art){var f=h/180;g.drawImage(bild(art),x-(1178-1100)*f,y-(505-315)*f,170*f,235*f)}
   return {male:male,kopf:kopfbild}})();
  function runner(x,y,z,t,air){ if(R&&R.fly>0){ aura2(x,y,t); c.save(); c.translate(x,y-16); c.rotate(0.5); c.translate(-x,-(y-16)); runner0(x,y,z,t,true); hair2(x,y,t); c.restore(); return; } runner0(x,y,z,t,air); }
  function runner0(x,y,z,t,air){ var a=Math.sin((R?R.foot:t*90)/9), ink=INK[z];
    if(R&&R.superT>0) waxWings(x,y,t);
    if(R&&R.inv>0&&((t*12)|0)%2) c.globalAlpha=0.3;
    var ro=art("g2.runner"); if(ro){ var rn=ro.n, rf=air?(rn>2?(R&&R.vy>0?rn-1:rn-2):0):Math.floor((R?R.foot:t*90)/11)%Math.max(1,rn>2?rn-2:rn); spr("g2.runner",x,y+2,46,t,0,rf); ledLine(x+2,y-14,x+18,y-31,7,1.3); c.globalAlpha=1; return; }
    c.strokeStyle="#cf2733"; c.lineWidth=3.6; c.lineCap="round"; c.beginPath();   // his red trousers
    if(air){ c.moveTo(x-1,y-12); c.lineTo(x-6,y-5); c.moveTo(x+1,y-12); c.lineTo(x+7,y-7); } else { c.moveTo(x,y-12); c.lineTo(x-6*a,y-1); c.moveTo(x,y-12); c.lineTo(x+6*a,y-1); } c.stroke(); c.lineCap="butt";
    c.fillStyle="#f4ead6"; c.fillRect(x-5,y-27,10,9); c.fillStyle="#2a1a12"; c.fillRect(x-5,y-18,10,7); c.fillStyle="#7a1420"; c.fillRect(x-3,y-23,2,2); c.fillRect(x+1,y-21,2,2); c.fillStyle="#E4007C"; c.fillRect(x-5,y-27,10,3); c.fillRect(x-10-2*a,y-26,5,2);                 // coat and pink scarf
    if(R&&R.superT>0) glow(x+1,y-34,15,"rgba(242,210,122,.75)"); SETH.kopf(c,x+1,y-25.5,17,"wueste"); // his own head: no hat, no glasses (Martin, 25 Dec 2026)
    c.fillStyle="#b0602a"; c.beginPath(); c.ellipse(x+6,y-23,3,4.6,0.6,0,7); c.fill(); c.strokeStyle="#5a2a0e"; c.lineWidth=1.3; c.beginPath(); c.moveTo(x+8,y-26); c.lineTo(x+13,y-32); c.stroke();   // the violin
    c.strokeStyle=z===2?"#ffd9ec":"#f7f2e6"; c.lineWidth=1; c.beginPath(); c.moveTo(x+1,y-17-2*a); c.lineTo(x+14,y-27-2*a); c.stroke(); ledLine(x+1,y-17-2*a,x+15,y-28-2*a,6,1.1); c.globalAlpha=1; }
  function hudR(){ c.fillStyle="rgba(0,0,0,.55)"; c.fillRect(0,0,GW,30); c.textAlign="left"; c.font="500 11px 'IBM Plex Mono',monospace"; c.fillStyle="#fff";
    c.fillText(String(Math.round(JSC)).padStart(6,"0"),10,19); c.fillStyle="#E4007C"; c.fillText("x"+mult(),70,19);
    c.textAlign="center"; c.fillStyle="rgba(255,255,255,.7)"; c.font="500 9px 'IBM Plex Mono',monospace"; c.fillText((R.fly>0?"ICARUS MODE II · "+Math.ceil(R.fly)+" s":R.superT>0?"ICARUS MODE · "+Math.ceil(R.superT)+" s":"Z"+(R.zone+1)+" · "+ZN[R.zone].n+" · "+Math.floor(R.dist/10)+" m"+(R.zone===3&&rRamp()>1.04?" · ×"+rRamp().toFixed(1):"")).toUpperCase(),GW/2,19);
    var ew=74, ex=GW-ew-10; c.strokeStyle="rgba(255,255,255,.35)"; c.lineWidth=1; c.strokeRect(ex,11,ew,9); c.fillStyle=energy>50?"#7affc8":energy>34?"#ffd36b":"#ff3b3b"; c.fillRect(ex+1.5,12.5,(ew-3)*energy/100,6);
    if(R.zone<3){ var a0=ZN[R.zone].at, a1=ZN[R.zone+1].at, p=Math.min(1,(R.dist/10-a0)/(a1-a0)); c.fillStyle="rgba(255,255,255,.12)"; c.fillRect(0,30,GW,2); c.fillStyle="#ffd36b"; c.fillRect(0,30,GW*p,2); }
    // quest progress bar in zone 3
    if(R.zone===3 && QST.active && !QST.stage){
      var qp=Math.min(1,(R.dist-QST.campDist+400)/(QST.stageDist-QST.campDist+400));
      c.fillStyle="rgba(255,179,71,.18)"; c.fillRect(0,30,GW,2);
      c.fillStyle=QST.found?"#E4007C":"#ffb347"; c.fillRect(0,30,GW*Math.max(0,qp),2); }
    // quest message strip
    if(QST.active && QST.msg && QST.msgTimer>0.3){
      var qa=Math.min(1,QST.msgTimer/0.5,(QST.msgTimer>0.6?1:(QST.msgTimer/0.3)));
      c.globalAlpha=qa*0.92; c.fillStyle=QST.found||QST.stage?"rgba(228,0,124,.85)":"rgba(10,10,20,.82)";
      var qw=Math.min(GW-24,QST.msg.length*6.5+32); c.fillRect(GW/2-qw/2,GH-52,qw,22);
      c.globalAlpha=qa; c.fillStyle=QST.found||QST.stage?"#fff":"#ffb347";
      c.font="500 9.5px 'IBM Plex Mono',monospace"; c.textAlign="center"; c.fillText(QST.msg,GW/2,GH-37);
      c.globalAlpha=1; }
    // the sign of Camp Rosin, an invented camp
    if(QST.active && QST.phase>=1 && R.dist<QST.campDist+200){
      var aPos=GW*0.5+(QST.campDist-R.dist)*0.3; if(aPos>0&&aPos<GW){
        c.fillStyle="#2a1a0a"; c.fillRect(aPos-30,GY-60,60,22); c.strokeStyle="#ffb347"; c.lineWidth=1; c.strokeRect(aPos-30,GY-60,60,22);
        c.fillStyle="#ffb347"; c.font="bold 8px 'IBM Plex Mono',monospace"; c.textAlign="center"; c.fillText("CAMP ROSIN",aPos,GY-45);
        c.fillStyle="#2a1a0a"; c.fillRect(aPos-1,GY-38,2,38); }}}
  function renderR(t,dt){ view(); if(shake>0&&!calm&&!JJ.on) c.translate((Math.random()-0.5)*5,(Math.random()-0.5)*5);
    if(!R){ scene(0,9,t,t*36); goldVinyl(GW*0.5,GY-70+Math.sin(t*2)*4,t); goldVinyl(GW*0.5-26,GY-60+Math.sin(t*2+1)*4,t); goldVinyl(GW*0.5+26,GY-60+Math.sin(t*2+2)*4,t); return; }
    var z=R.zone, i; scene(z,z>0?R.zt:9,t,R.dist);
    for(i=0;i<R.cars.length;i++) artcar(R.cars[i],z,t);
    for(i=0;i<R.obs.length;i++){ var jo=R.obs[i]; if(jo.x>PX+40) JJ.light(c,jo.x+jo.w/2,GY-jo.h/2,jo.h*0.9+8,"#ff3b3b",0.32+(calm?0:0.18*Math.sin(t*9))); obstacle(jo,z,t); } jjFlag();
    for(i=0;i<R.vin.length;i++){
      var vni=R.vin[i]; if(vni.crate){ fdBox(vni.x,vni.y,t); } else if(vni.quest){ questVinyl(vni.x,vni.y,t); } else { JJ.light(c,vni.x,vni.y,15,"#FFD36B",0.5); goldVinyl(vni.x,vni.y,t); } }
    if(JQ&&!calm&&R.fly<=0){ c.save(); c.translate(PX,R.y); c.scale(1+JQ*0.2,1-JQ*0.2); c.translate(-PX,-R.y); runner(PX,R.y,z,t,!R.on); c.restore(); } else runner(PX,R.y,z,t,!R.on); fdDraw(t);
    if(z===1){ var fa=Math.min(1,R.zt/2.5)*(FD.v.lantern?(FD.v.lantern>1?0.12:0.4):1), fg=c.createLinearGradient(140,0,GW,0); fg.addColorStop(0,"rgba(239,230,214,0)"); fg.addColorStop(1,"rgba(239,230,214,"+(0.93*fa).toFixed(3)+")"); c.fillStyle=fg; c.fillRect(140,30,GW-140,GH-30);
      c.fillStyle="rgba(239,230,214,"+(0.22*fa).toFixed(3)+")"; c.fillRect(0,30,GW,GH-30);
      if(!calm){ c.fillStyle="rgba(255,255,255,.5)"; for(i=0;i<14;i++){ var dxp=((i*61-t*220-R.dist*0.3)%(GW+40)+GW+40)%(GW+40)-20; c.fillRect(dxp,60+((i*83)%300),10+(i%4)*6,1.2); } } }
    JJ.draw(c,S); JJ.post(c); view(1); fxDraw(dt); hudR(); beatDot(GW-14,42); bannerDraw();
    if(flash>0&&(calm||!JJ.on)){ c.fillStyle="rgba(255,40,40,"+(flash*0.8).toFixed(3)+")"; c.fillRect(-10,-10,GW+20,GH+20); } }
  // ---------- GAME 03 · The Quest for the Golden Violin: fly the violin through the golden rings ----------
  // Pseudo-3D: rings and dust clouds come out of the horizon towards the player. Projection: x*K/z, y*K/z from the horizon at 60% height.
  var VZ=[
    {n:"The Tuning Room", s:"Tune the sky", tip:"Fly through the golden rings. A miss costs a little energy, dust costs more.", goal:14, vz:0.36, gap:2, bad:0.16},
    {n:"Open Air", s:"Strings in the wind", tip:"The rings come in arcs. A gold ring counts thirty.", goal:24, vz:0.48, gap:2, bad:0.24},
    {n:"Golden Hour", s:"Night · 124 BPM", tip:"Faster now. Thirty rings, then the golden violin.", goal:30, vz:0.6, gap:1, bad:0.3},
    {n:"Singularity", s:"Horizon · 132 BPM", tip:"Light bends here. The rings come round the hole. Three passes, and the far side opens.", goal:0, vz:0.72, gap:1, bad:0.34}
  ];
  var V=null, vptr=null, vk={u:0,d:0}, VZC=0.12, VK=18;
  function vProj(x,y,z){ var k=VK/z, px=GW/2+x*k, py=GH*0.6+y*k;
    if(lvl===3&&V&&V.bh&&!V.fs){ var cx=GW/2, cy=GH*0.6, dx=px-cx, dy=py-cy, b=Math.hypot(dx,dy), Rs=Math.min(V.bh.R,GH*0.30);   // the picture may fill the screen; what the hand steers stays readable
      if(b<0.001) return [px,py,k];
      var nb=b*(1+2.2*Rs*Rs/(b*b+Rs*Rs*0.6)*V.bh.amt*(0.6+0.8*MS.k));   // the image is pushed away from the mass, falling off like the real deflection
      return [cx+dx/b*nb, cy+dy/b*nb, k]; }
    return [px,py,k]; }
  function toV(ev){ var r=cv.getBoundingClientRect(); return {x:(ev.clientX-r.left)/r.width*GW, y:(ev.clientY-r.top)/r.height*GH}; }
  function vTB(){ return lvl>=2?3:4; }   // beats a ring takes from the horizon to the violin: one fewer from Golden Hour on, so "faster now" is true
  function vSpawn(dt){ var bi=Math.floor(beatPos()); if(bi===V.lastB) return; V.lastB=bi; var Z=VZ[lvl]; if(bi%Z.gap!==0) return; V.n++;
    var zf=1+Math.min(0.12,V.got/300), z0=VZC+1.18*zf;   // faster flight starts further out, so every ring is still reached on a beat
    if(V.gv===1){ V.gv=2; V.ring.push({x:rnd(-0.35,0.35),y:rnd(-0.25,0.15),z:z0,gold:1,gv:1,done:0,ph:0}); return; }   // the golden violin itself, once Golden Hour's rings are in
    if(Math.random()<Z.bad){ V.dust.push({x:rnd(-0.8,0.8),y:rnd(-0.6,0.45),z:z0,ph:Math.random()*6,done:0}); return; }
    if(V.n%5===0){ var cx=rnd(-0.5,0.5), cy=rnd(-0.35,0.2), tl=rnd(-0.12,0.12); for(var i=0;i<5;i++) V.ring.push({x:cx+(i-2)*0.16,y:cy+(i-2)*tl,z:z0+i*(1.18/(4*vTB()))*zf,gold:0,done:0,arc:1}); return; }   // an arc of five rings, one per sixteenth note
    V.ring.push({x:rnd(-0.8,0.8),y:rnd(-0.6,0.45),z:z0,gold:V.n%6===0?1:0,done:0,ph:Math.random()*6}); }
  function vNextZone(){ if(lvl>=VZ.length-1) return;   // the golden violin can turn up in the last zone too: never step past it
    lvl++; clkSet(gbpm()); V.zc=0; banner=2.6; sLevel(lvl); bedStart(); say("Zone "+(lvl+1)+", "+VZ[lvl].n+". "+VZ[lvl].s+"."+(T().t?" Track: "+T().t+".":"")); }
  function startViolin(){ A(); bedStop(); pickTracks(); musPre(cur); lvl=0; score=0; energy=100; streak=0; caught=0; fx=[]; items=[]; banner=2.6; shake=0; flash=0; tLevel=0; beatN=0; vptr=null;
    V={px:0,py:0.2,ring:[],dust:[],got:0,zc:0,inv:0,spawn:0.6,n:0,lastB:-1};
    try{ document.dispatchEvent(new CustomEvent("ss:audio",{detail:"arcade"})); }catch(e){}
    clkSet(gbpm()); st="play"; show("play"); say("The Quest for the Golden Violin. The Tuning Room. Fly with the arrow keys, or drag."+(T().t?" Track: "+T().t+".":"")); sLevel(0); bedStart(); wake(); }
  function updateV(dt,t){ if(banner>0) banner-=dt; if(shake>0) shake-=dt; if(flash>0) flash-=dt; if(V.inv>0) V.inv-=dt;
    if(MS.ap!==1&&(lvl!==3||V.fs)){ MS.S=Math.min(1,MS.S+dt*2.5); msRate(MS.S); }   // past the horizon the platter picks up speed again (mass block)
    if(V.fs){ fsStep(dt,t); return; }   // zone 5, the far side: its own flight (zone5 block)
    if(lvl===3){ bhStep(dt); energy-=dt*1.4*AD; }   // the hole takes a little energy all the time
    var Z=VZ[lvl], dx=(keys.r?1:0)-(keys.l?1:0)+hold, dy=vk.d-vk.u;
    if(vptr!==null){ V.px+=((vptr.x-GW/2)/150-V.px)*Math.min(1,dt*12); V.py+=((vptr.y-GH*0.6)/150-V.py)*Math.min(1,dt*12); }
    else { if(dx||dy) V.kh=Math.min(0.4,(V.kh||0)+dt); else V.kh=0;
      var ks=1+0.8*((V.kh||0)/0.4);                      // a held key picks up speed, a tap stays precise
      V.px+=dx*1.7*ks*dt; V.py+=dy*1.6*ks*dt; }          // keys used to crawl next to the pointer, up and down worst of all
    V.px=Math.max(-0.9,Math.min(0.9,V.px)); V.py=Math.max(-0.75,Math.min(0.5,V.py));
    if(banner<2.0) vSpawn(dt);
    var sp=1.18/(vTB()*CK.spb)*(1+Math.min(0.12,V.got/300)), i, r, d;
    for(i=0;i<V.ring.length;i++){ r=V.ring[i]; r.z-=sp*dt;
      if(!r.done&&r.z<=VZC){ r.done=1;
        if(Math.hypot(r.x-V.px,r.y-V.py)<(r.gv?0.4:AD<1?0.34:0.3)){ var p=vProj(r.x,r.y,VZC), pts=r.gv?1500:Math.round((r.gold?30:10)*mult()*(lvl===3?msPay():1)); score+=pts; streak++; best=Math.max(best,streak); TL.c++; caught++; V.got++; V.zc++; energy=Math.min(100,energy+3); sCatch(r.gold?"sub":"vinyl"); burst(p[0],p[1],r.gold?"#ffe27a":"#ffd36b","+"+pts);
          if(r.gv){ V.gv=3; if(!calm) shake=0.5; burst(p[0],p[1],"#ffe27a","THE GOLDEN VIOLIN"); burst(GW/2,GH*0.5,"#fff8e0"); sBoard(); emit("gv",{}); vNextZone(); }
          else if(VZ[lvl].goal&&V.zc>=VZ[lvl].goal&&lvl<3){ if(lvl===2){ if(!V.gv) V.gv=1; } else vNextZone(); } }
        else if(r.gv){ V.gv=1; }                                                    // missed it: it comes round again, at no cost
        else { streak=0; TL.m++; energy-=(r.arc?2:r.gold?6:4)*AD; } } }             // a missed ring costs a little energy, so the game can be lost
    for(i=0;i<V.dust.length;i++){ d=V.dust[i]; d.z-=sp*dt;
      if(!d.done&&d.z<=VZC){ d.done=1; if(V.inv<=0&&Math.hypot(d.x-V.px,d.y-V.py)<0.2){ TL.h++; energy-=20*AD; streak=0; V.inv=1.0; if(!calm) shake=0.25; flash=0.2; sBad(); var q=vProj(d.x,d.y,VZC); burst(q[0],q[1],"#ff3b3b","DUST"); } } }
    V.ring=V.ring.filter(function(x){ return x.z>0.04; }); V.dust=V.dust.filter(function(x){ return x.z>0.04; });
    if(energy<=0){ energy=0; gameOver(); } }
  // ---------- GAME 03 · zone 4 "Singularity": the black hole ----------
  // Own code. The light bending is integrated from the Schwarzschild null geodesic
  //   d2u/dphi2 + u = 3*M*u^2   (u = 1/r),  in vector form  a = -1.5*h^2*r/|r|^5,
  // with r_s = 1 and h = |r x v| the photon's angular momentum. Checked against the
  // weak-field deflection 4M/b + 15*pi*M^2/(4b^2): within 0.1% at b = 50 r_s.
  // WebGL draws it off-screen; without WebGL a 2D approximation takes over, so the game always runs.
  var BH={tried:0,gl:null,cv:null,pr:null,u:{},tier:0,w:160,h:100,steps:90,iv:30,last:0,ema:0,n:0,
    cym:0.6,cn:5,ck:2,cw:0.16,crot:0,bt:0};   // cym: how much of the cymatics figure shows in the disk, 0 off .. 1 full
  // the shader costs what the device can give: it steps down, and on a slow one the 2D picture takes over for good
  var BH_T=[{f:0.70,min:288,steps:100,iv:33},{f:0.50,min:200,steps:70,iv:55},{f:0.34,min:140,steps:48,iv:85}];
  var BH_UP=[0,2.1,1.5]; BH.tier=2; BH.up=1; BH.f=0;   // start at the cheapest step and earn the sharper ones: a slow device never draws a dear frame
  // ---------- zone 4: the hole's mass (19 Nov 2026, Martin: "One slider: mass") ----------
  // k 0..1 from the slider on Game 03's start screen; 0.5 is the hole as it was. Heavier: bigger on the same flight, the rings' paths
  // bend harder, time slows near the horizon (rings, dust, disk and the track itself, pitched down like a braking turntable, at most
  // one octave), and zone 4 pays x1 .. x3. The cymatics in the disk rise from pass to pass and towards each horizon.
  var MS={k:0.5,S:1,ap:1,spb0:0.5,cs:1,ui:null,KEY:"ss-bhmass"}; BH.wt=0;
  function msPay(){ return 1+2*MS.k; }
  function msFmt(x){ return Math.abs(x-Math.round(x))<0.05?String(Math.round(x)):x.toFixed(1); }
  function msSet(v){ MS.k=Math.max(0,Math.min(1,+v||0)); if(MS.ui) MS.ui(); }
  function msRate(s){ if(!MUS.on||!MUS.src||!ac){ if(MS.ap!==1){ CK.spb=MS.spb0; MS.ap=1; } MS.S=1; return; }   // no slow motion without a loaded track
    if(Math.abs(s-MS.ap)<0.0005) return;
    var now=ac.currentTime, bp=(now-MUS.lat-MUS.t0)/MUS.spb; if(bp<0.5) return;                 // not before the track's first beat
    try{ MUS.src.playbackRate.setValueAtTime(MUS.rate*s,now); }catch(e){ return; }
    MUS.spb=MS.spb0/s; MUS.t0=now-MUS.lat-bp*MUS.spb; CK.spb=MUS.spb; seq.spb=MUS.spb/4; MS.ap=s; }   // the beat runs on without a jump
  function msStep(dt,B){ var tg=1;
    if(MUS.on&&MUS.src&&st==="play") tg=Math.max(0.5,Math.min(1,1/(1+1.6*MS.k*Math.max(0,B.tau-1.05))));   // the real dilation, weighed by the mass; out where it is under 5 % the track keeps its tempo
    MS.S+=(tg-MS.S)*Math.min(1,dt*3); if(Math.abs(tg-MS.S)<0.002) MS.S=tg;
    msRate(MS.S); BH.wt+=dt*MS.S;
    var lo=[0.08,0.25,0.55], hi=[0.25,0.55,1], j=Math.max(0,Math.min(2,B.tier-1)), p=Math.max(0,Math.min(1,(22-B.d)/21));
    BH.cym=(lo[j]+(hi[j]-lo[j])*p*p*(3-2*p))*MS.cs; }                                              // the cymatics rise pass by pass
  function bhSize(){ var T4=BH_T[Math.min(BH.tier,BH_T.length-1)];
    var bw=(cv&&cv.width)||GW, bh2=(cv&&cv.height)||GH;                       // the canvas's real pixels, so a retina screen gets a sharper hole
    BH.w=Math.max(T4.min,Math.min(512,Math.round(bw*T4.f)));
    BH.h=Math.max(60,Math.round(BH.w*bh2/bw));                                // same shape as the cabinet screen
    BH.steps=T4.steps; BH.iv=T4.iv;
    if(BH.cv&&(BH.cv.width!==BH.w||BH.cv.height!==BH.h)){ BH.cv.width=BH.w; BH.cv.height=BH.h; } }
  var BH_FS=[
    "precision highp float;",
    "uniform vec2 uRes; uniform float uD,uEl,uTime,uBeat,uSteps,uCn,uCk,uCw,uCrot,uCym;",
    "float hs(vec3 p){p=fract(p*0.3183099+vec3(0.11,0.17,0.23));p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}",
    "float nz(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.0-2.0*f);",
    " return mix(mix(mix(hs(i),hs(i+vec3(1.0,0.0,0.0)),f.x),mix(hs(i+vec3(0.0,1.0,0.0)),hs(i+vec3(1.0,1.0,0.0)),f.x),f.y),",
    "            mix(mix(hs(i+vec3(0.0,0.0,1.0)),hs(i+vec3(1.0,0.0,1.0)),f.x),mix(hs(i+vec3(0.0,1.0,1.0)),hs(i+vec3(1.0,1.0,1.0)),f.x),f.y),f.z);}",
    "vec3 sky(vec3 d){float n=nz(d*2.6)*0.6+nz(d*6.0)*0.4;",
    " vec3 col=mix(vec3(0.010,0.013,0.026),vec3(0.050,0.020,0.070),n)*0.70;",
    " vec3 p=d*150.0; vec3 cl=floor(p); float h=hs(cl);",
    " if(h>0.982){vec3 cc=cl+0.5+(vec3(hs(cl+1.7),hs(cl+3.1),hs(cl+5.3))-0.5)*0.7;",
    "  float dd=length(p-cc); col+=mix(vec3(1.0,0.94,0.84),vec3(0.74,0.85,1.0),hs(cl+9.1))*exp(-dd*dd*3.0)*((h-0.982)/0.018)*2.2;}",
    " return col;}",
    "void main(){",
    " vec2 uv=(gl_FragCoord.xy-0.5*uRes)/uRes.y;",
    " float ce=cos(uEl),se=sin(uEl);",
    " vec3 cam=vec3(0.0,uD*se,-uD*ce);",
    " vec3 f=normalize(-cam), rv=vec3(1.0,0.0,0.0), uvec=cross(f,rv);",
    " vec3 dir=normalize(rv*uv.x*1.60+uvec*uv.y*1.60+f);",   // FOV: kept in step with bhStep's shadow radius
    " vec3 p=cam, v=dir; vec3 hvec=cross(p,v); float h2=dot(hvec,hvec);",
    " vec3 acc=vec3(0.0); float minr=1e9; bool cap=false; bool esc=false;",
    " for(int i=0;i<110;i++){",
    "  if(float(i)>=uSteps) break;",
    "  float rr=length(p); minr=min(minr,rr);",
    "  if(rr<=1.004){cap=true;break;}",
    "  if(rr>55.0&&dot(p,v)>0.0){esc=true;acc+=sky(normalize(v));break;}",
    "  float dt=clamp(0.07*rr,0.02,0.90)/max(length(v),0.25);",
    "  vec3 pp=p; float r2=rr*rr;",
    "  v+=(-1.5*h2/(r2*r2*rr))*p*dt; p+=v*dt;",
    "  if(pp.y*p.y<0.0){",
    "   vec3 hit=mix(pp,p,clamp(pp.y/(pp.y-p.y),0.0,1.0));",
    "   float dr=length(hit.xz);",
    "   if(dr>3.0&&dr<8.0){",
    "    float tp=pow(3.0/dr,0.75);",
    "    float om=1.45*pow(max(dr,0.6),-1.5);",
    "    float ca=cos(om*uTime),sa=sin(om*uTime);",
    "    vec2 q=vec2(hit.x*ca+hit.z*sa,-hit.x*sa+hit.z*ca);",
    "    float n=nz(vec3(q*1.0,uTime*0.05))*0.65+nz(vec3(q*3.0,uTime*0.10))*0.35;",
    "    float th=atan(hit.z,hit.x), xr=(dr-3.0)/5.0;",                                   // the night mandala's figure, laid into the disk
    "    float cv=sin(uCk*3.14159265*xr)*cos(uCn*th+uCrot)+0.3*sin((uCk+1.5)*3.14159265*xr)*cos(2.0*uCn*th-1.4*uCrot);",
    "    float cl=1.0-smoothstep(0.0,uCw,abs(cv));",                                      // light gathers on the nodal lines, like sand on a plate
    "    float cym=mix(1.0,0.55+1.5*cl,uCym);",
    "    vec3 vd=normalize(cross(vec3(0.0,1.0,0.0),hit));",
    "    float bt=min(sqrt(0.5/max(dr,0.6)),0.85);",
    "    float g=clamp(1.0/max(1.0-dot(vd*bt,-normalize(v)),0.22),0.35,3.2);",
    "    float gr=sqrt(max(1.0-1.0/dr,0.04));",
    "    vec3 base=mix(vec3(1.0,0.42,0.10),vec3(1.0,0.96,0.88),pow(tp,2.4));",   // only the innermost edge goes white-hot
    "    base=mix(base,base*vec3(0.72,0.86,1.25),clamp((g-1.0)*0.55,0.0,0.70));",
    "    float ed=smoothstep(3.0,3.5,dr)*(1.0-smoothstep(6.4,8.0,dr));",
    "    acc+=base*tp*tp*0.55*(0.40+1.15*n)*cym*ed*min(pow(g,2.6),5.0)*gr*(1.0+0.40*uBeat);",
    "   }}}",
    " if(!esc&&!cap) acc+=sky(normalize(v))*0.5;",
    " float ring=exp(-pow((minr-1.52)*7.5,2.0));",
    " acc+=vec3(1.0,0.78,0.38)*ring*(0.30+0.30*uBeat);",
    " if(cap) acc*=0.02;",
    " acc=max(acc,0.0); acc=(acc*(2.51*acc+0.03))/(acc*(2.43*acc+0.59)+0.14);",
    " gl_FragColor=vec4(pow(clamp(acc,0.0,1.0),vec3(1.0/2.2)),1.0);",
    "}"].join("\n");
  function bhInit(){ if(BH.tried) return !!BH.gl; BH.tried=1;
    try{
      var cvl=document.createElement("canvas"); BH.cv=cvl; bhSize(); cvl.width=BH.w; cvl.height=BH.h;
      var g=cvl.getContext("webgl",{antialias:false,alpha:false,depth:false,preserveDrawingBuffer:true})||cvl.getContext("experimental-webgl",{antialias:false,alpha:false,depth:false,preserveDrawingBuffer:true});
      if(!g) return false;
      function sh(ty,s){ var o=g.createShader(ty); g.shaderSource(o,s); g.compileShader(o);
        if(!g.getShaderParameter(o,g.COMPILE_STATUS)){ if(window.console) console.warn("[bh] "+g.getShaderInfoLog(o)); return null; } return o; }
      var vs=sh(g.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}"), fs=sh(g.FRAGMENT_SHADER,BH_FS);
      if(!vs||!fs) return false;
      var pr=g.createProgram(); g.attachShader(pr,vs); g.attachShader(pr,fs); g.linkProgram(pr);
      if(!g.getProgramParameter(pr,g.LINK_STATUS)){ if(window.console) console.warn("[bh] "+g.getProgramInfoLog(pr)); return false; }
      g.useProgram(pr);
      var bf=g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER,bf);
      g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
      var la=g.getAttribLocation(pr,"a"); g.enableVertexAttribArray(la); g.vertexAttribPointer(la,2,g.FLOAT,false,0,0);
      ["uRes","uD","uEl","uTime","uBeat","uSteps","uCn","uCk","uCw","uCrot","uCym"].forEach(function(k){ BH.u[k]=g.getUniformLocation(pr,k); });
      cvl.addEventListener("webglcontextlost",function(e){ e.preventDefault(); BH.gl=null; });
      BH.cv=cvl; BH.pr=pr; BH.gl=g; return true;
    }catch(e){ return false; }
  }
  function bhDown(){ BH.tier++;
    if(BH.tier>=BH_T.length){ BH.gl=null; return; }                       // out of steps to give: the 2D picture takes over
    bhSize(); }
  function bhStep(dt){ var B=V.bh;
    if(BH.cv&&cv&&cv.width&&Math.abs(BH.cv.width-Math.max(BH_T[Math.min(BH.tier,BH_T.length-1)].min,Math.min(512,Math.round(cv.width*BH_T[Math.min(BH.tier,BH_T.length-1)].f))))>8) bhSize();
    if(!B){ B=V.bh={d:22,v:22,tier:1,amt:0,R:GH*0.1,cross:0,tau:1}; }
    B.d-=dt*MS.S*(0.60+0.14*B.tier);                              // the journey inward, in the hole's slowed time
    if(B.d<=1.06){ B.tier++; score+=Math.round(250*mult()*msPay()); energy=Math.min(100,energy+12); B.d=22; B.cross=1.1;
      if(!calm) shake=0.3; burst(GW/2,GH*0.6,"#fff8e0","HORIZON"); sLevel(3); if(B.tier>FS.pass) fsStart(); }   // after the third pass: zone 5 (zone5 block)
    if(B.cross>0) B.cross-=dt;
    B.v=1+(B.d-1)/(0.8+0.4*MS.k);                                    // a heavier hole is bigger: the same flight comes closer, counted in r_s
    B.tau=1/Math.sqrt(Math.max(0.0125,1-1/Math.max(B.v,1.0126)));      // clocks near the hole run slow
    B.R=Math.max(8,Math.min(GH*0.75,GH*Math.tan(Math.asin(Math.min(0.999,2.598/Math.max(B.v,2.6))))/1.6));   // 3*sqrt(3)/2 r_s, through the same lens the shader uses
    B.amt=Math.max(0,Math.min(1,(22-B.v)/14)); msStep(dt,B); }
  function bhScene(t){ var B=V&&V.bh?V.bh:{d:15,R:GH*0.1,tier:1,cross:0,amt:0}; if(V&&V.bh) t=BH.wt;   // the disk turns in the hole's slowed time
    var bt=Math.pow(1-(((beatPos()%1)+1)%1),3);
    var bp=beatPos(), f4=Math.floor(bp/16), p4=(((bp/16)%1)+1)%1;                   // four bars carry one figure
    BH.cn=3+(((f4%5)+5)%5); BH.ck=2+((((f4>>1)%2)+2)%2);                             // 3- to 7-fold, two or three rings
    BH.cw=0.16+0.55*Math.exp(-p4*9); BH.crot=t*0.12+0.18*bt; BH.bt=bt;               // at the change the lines blur, then settle within a bar
    if(bhInit()&&!calm){ var now=performance.now(), g=BH.gl, t0=now;
      if(g&&now-BH.last>BH.iv){ BH.last=now;
        g.viewport(0,0,BH.w,BH.h); g.uniform2f(BH.u.uRes,BH.w,BH.h);
        g.uniform1f(BH.u.uD,Math.max(1.02,B.v||B.d)); g.uniform1f(BH.u.uEl,0.20+0.05*Math.sin(t*0.1));
        g.uniform1f(BH.u.uTime,t); g.uniform1f(BH.u.uBeat,bt); g.uniform1f(BH.u.uSteps,BH.steps);
        g.uniform1f(BH.u.uCn,BH.cn); g.uniform1f(BH.u.uCk,BH.ck); g.uniform1f(BH.u.uCw,BH.cw);
        g.uniform1f(BH.u.uCrot,BH.crot); g.uniform1f(BH.u.uCym,BH.cym);
        g.drawArrays(g.TRIANGLES,0,3);
        var sm=c.imageSmoothingEnabled; c.imageSmoothingEnabled=true;
        try{ c.imageSmoothingQuality="high"; }catch(e2){}
        try{ c.drawImage(BH.cv,0,0,GW,GH); }catch(e){ BH.gl=null; }
        c.imageSmoothingEnabled=sm;
        var ms=performance.now()-t0;                                                    // drawImage waits for the GPU, so this is the real cost
        if(BH.f++>0){ BH.ema=BH.ema?BH.ema+(ms-BH.ema)*0.25:ms; BH.n++;                // the very first frame also pays for warming up: not counted
          if(ms>220){ BH.gl=null; }                                                     // one frame this slow: the 2D picture, at once
          else if(ms>60||(BH.n>3&&BH.ema>7)){ BH.n=0; BH.ema=0; BH.up=0; bhDown(); }    // too dear: a step down, and never up again
          else if(BH.up&&BH.tier>0&&BH.n>3&&BH.ema<BH_UP[BH.tier]){ BH.n=0; BH.ema=0; BH.tier--; bhSize(); } }   // cheap enough: the next sharper step
      } else if(g){ var sm2=c.imageSmoothingEnabled; c.imageSmoothingEnabled=true;
        try{ c.drawImage(BH.cv,0,0,GW,GH); }catch(e){ BH.gl=null; }
        c.imageSmoothingEnabled=sm2; }
      if(BH.gl){ var cx2=GW/2, cy2=GH*0.6, R2=B.R;             // the picture is drawn small and blown up: this keeps the ring sharp
        c.globalCompositeOperation="lighter"; c.strokeStyle="rgba(255,214,140,"+(0.40+0.35*bt).toFixed(3)+")";
        c.lineWidth=Math.max(1.2,R2*0.035); c.beginPath(); c.arc(cx2,cy2,R2*1.02,0,6.283); c.stroke();
        if(BH.cym>0){ c.strokeStyle="rgba(255,236,190,"+((0.16+0.30*bt)*BH.cym).toFixed(3)+")"; c.lineWidth=Math.max(1.6,R2*0.05);
          for(var jl=0;jl<BH.cn;jl++){ var al=-BH.crot/BH.cn+jl*6.2832/BH.cn, hw=1.38/BH.cn;      // one lobe per fold, turning with the figure
            c.beginPath(); c.arc(cx2,cy2,R2*1.02,al-hw,al+hw); c.stroke(); } }
        c.globalCompositeOperation="source-over"; }
    }
    if(!BH.gl||calm) bh2d(t,B,bt);
    if(B.cross>0){ c.fillStyle="rgba(255,248,224,"+(Math.min(1,B.cross)*0.85).toFixed(3)+")"; c.fillRect(0,0,GW,GH); } }
  function bh2d(t,B,bt){ var cx=GW/2, cy=GH*0.6, R=B.R, i, a, rr, dx, dy, b, nb;
    c.fillStyle="#04050a"; c.fillRect(0,0,GW,GH);
    c.fillStyle="#fff";                                            // the stars are lensed too: pushed out from the shadow
    for(i=0;i<110;i++){ a=i*2.39996; rr=18+(((i*37)%101)/101)*Math.max(GW,GH)*0.62;
      dx=Math.cos(a)*rr; dy=Math.sin(a*1.3)*rr*0.72; b=Math.hypot(dx,dy)||1;
      nb=b*(1+2.2*R*R/(b*b+R*R*0.6)); c.globalAlpha=0.25+0.7*(((i*13)%10)/10);
      c.fillRect(cx+dx/b*nb,cy+dy/b*nb,1.3,1.3); }
    c.globalAlpha=1;
    var inner=R*1.16, outer=R*3.1;
    bhDisk(t,cx,cy,inner,outer,0);                                 // the far side, lensed up over the hole
    c.beginPath(); c.arc(cx,cy,R,0,6.283); c.fillStyle="#000"; c.fill();   // the shadow swallows what is behind it
    c.globalCompositeOperation="lighter";                          // the photon ring, where the light goes round
    var pr=c.createRadialGradient(cx,cy,R*0.97,cx,cy,R*1.24);
    pr.addColorStop(0,"rgba(0,0,0,0)"); pr.addColorStop(0.35,"rgba(255,205,120,"+(0.60+0.4*bt).toFixed(3)+")"); pr.addColorStop(1,"rgba(0,0,0,0)");
    c.fillStyle=pr; c.beginPath(); c.arc(cx,cy,R*1.26,0,6.283); c.fill();
    c.globalCompositeOperation="source-over";
    c.save(); c.beginPath(); c.rect(0,cy,GW,GH-cy); c.clip();      // the near side really does pass in front
    bhDisk(t,cx,cy,inner,outer,1); c.restore(); }
  function bhDisk(t,cx,cy,inner,outer,near){ var i;
    c.save(); c.translate(cx,cy); c.scale(1,0.22); c.globalCompositeOperation="lighter";
    var g2=c.createRadialGradient(0,0,inner,0,0,outer);
    g2.addColorStop(0,"rgba(255,246,226,"+(near?0.85:0.95)+")"); g2.addColorStop(0.25,"rgba(255,176,72,.72)");
    g2.addColorStop(0.65,"rgba(200,96,26,.32)"); g2.addColorStop(1,"rgba(0,0,0,0)");
    c.beginPath(); c.arc(0,0,outer,0,6.283); c.arc(0,0,inner,0,6.283,true); c.fillStyle=g2; c.fill();
    var lg=c.createLinearGradient(-outer,0,outer,0);               // one limb comes at us: brighter and bluer
    lg.addColorStop(0,"rgba(190,215,255,.30)"); lg.addColorStop(0.5,"rgba(0,0,0,0)"); lg.addColorStop(1,"rgba(255,170,90,.10)");
    c.fillStyle=lg; c.fill();
    for(i=0;i<9;i++){ var an=t*0.5*(1+i*0.06)+i*0.7, br=inner+(outer-inner)*(0.15+0.75*(((i*37)%101)/101));
      var bx=Math.cos(an)*br, by=Math.sin(an)*br, bg=c.createRadialGradient(bx,by,0,bx,by,outer*0.16);
      bg.addColorStop(0,"rgba(255,220,160,.22)"); bg.addColorStop(1,"rgba(0,0,0,0)"); c.fillStyle=bg; c.fill(); }
    if(BH.cym>0){ var jc, ac, rc, soft=Math.min(1,0.16/BH.cw);                                  // the same figure without WebGL: its nodal rings and spokes
      c.strokeStyle="rgba(255,238,200,"+((0.10+0.14*BH.bt)*BH.cym*soft).toFixed(3)+")"; c.lineWidth=Math.max(1,outer*0.012);
      for(jc=0;jc<=BH.ck;jc++){ rc=inner+(outer-inner)*jc/BH.ck; c.beginPath(); c.arc(0,0,rc,0,6.283); c.stroke(); }
      for(jc=0;jc<BH.cn*2;jc++){ ac=((jc+0.5)*3.14159-BH.crot)/BH.cn; c.beginPath();
        c.moveTo(Math.cos(ac)*inner,Math.sin(ac)*inner); c.lineTo(Math.cos(ac)*outer,Math.sin(ac)*outer); c.stroke(); } }
    c.restore(); c.globalCompositeOperation="source-over"; }
  function vScene(t,z){ if(backdrop("g3.bg"+z)){ vGrid(z,0.5); return; }
    if(z===3){ bhScene(t); vGrid(3,0.22); return; }
    var sk=[["#0d0a24","#2a1650"],["#2a1030","#b03a6a"],["#030208","#14081f"],["#000000","#0b0418"]][z], hz=GH*0.6;
    var g=c.createLinearGradient(0,0,0,hz); g.addColorStop(0,sk[0]); g.addColorStop(1,sk[1]); c.fillStyle=g; c.fillRect(0,0,GW,hz+1);
    c.fillStyle="#fff"; for(var s=0;s<40;s++){ c.globalAlpha=(0.2+0.6*(((s*7)%10)/10))*(calm?1:0.7+0.3*Math.sin(t*2+s)); c.fillRect((s*73.3)%GW,(s*41.7)%(hz-20),1.3,1.3); } c.globalAlpha=1;
    var sun=c.createRadialGradient(GW/2,hz,4,GW/2,hz,150); sun.addColorStop(0,z===2?"rgba(228,0,124,.4)":"rgba(255,211,107,.4)"); sun.addColorStop(1,"rgba(0,0,0,0)"); c.fillStyle=sun; c.fillRect(0,hz-150,GW,300);
    c.fillStyle="#050308"; c.fillRect(0,hz,GW,GH-hz);
    c.strokeStyle=z===2?"rgba(228,0,124,.45)":"rgba(255,211,107,.22)"; c.lineWidth=1;
    for(var i=-8;i<=8;i++){ c.beginPath(); c.moveTo(GW/2,hz); c.lineTo(GW/2+i*60,GH); c.stroke(); }
    var off=(((beatPos()*0.25)%1)+1)%1; for(var j=0;j<10;j++){ var k=(j+off)/10, y=hz+(GH-hz)*k*k; c.globalAlpha=0.2+0.8*k; c.beginPath(); c.moveTo(0,y); c.lineTo(GW,y); c.stroke(); } c.globalAlpha=1; }
  // the golden violin: the game's own violin picture in a gold glow, or a plain gold shape without the art pack
  function vGold(x,y,rad,t,z){ var a=Math.max(0,Math.min(1,(1.3-z)*4)); if(a<=0) return; var h=Math.max(10,rad*3.4);
    c.save(); c.globalAlpha=a; glow(x,y,h*1.1,"rgba(255,226,122,.55)"); c.translate(x,y); c.rotate(Math.sin(t*2.2)*0.18);
    if(!spr("g3.violin",0,0,h,t,1)){ c.fillStyle="#ffd36b"; c.beginPath(); c.arc(0,h*0.17,h*0.2,0,6.283); c.fill(); c.beginPath(); c.arc(0,-h*0.1,h*0.15,0,6.283); c.fill(); c.fillRect(-h*0.03,-h*0.5,h*0.06,h*0.42); }
    c.restore(); c.save(); c.globalAlpha=a*(0.45+0.45*Math.sin(t*6)); c.strokeStyle="#fff3c4"; c.lineWidth=Math.max(1,rad*0.09); c.beginPath(); c.arc(x,y,h*0.62,0,6.283); c.stroke(); c.restore(); }
  function vRing(r,t){ var p=vProj(r.x,r.y,r.z), k=p[2], rad=Math.max(2,0.2*k), x=p[0], y=p[1]; if(r.gv){ vGold(x,y,rad,t,r.z); return; } if(spr(r.gold?"g3.ringGold":"g3.ring",x,y,rad*2.3,t,1)) return;
    c.globalAlpha=Math.max(0,Math.min(1,(1.3-r.z)*4)); if(c.globalAlpha<=0){ c.globalAlpha=1; return; }
    if(r.gold){ glow(x,y,rad*2.0,"rgba(255,226,122,.4)"); c.strokeStyle="rgba(255,190,70,.55)"; c.lineWidth=Math.max(2.5,rad*0.34); c.beginPath(); c.arc(x,y,rad,0,6.283); c.stroke();
      c.strokeStyle="#fff3c4"; c.lineWidth=Math.max(1,rad*0.1); c.beginPath(); c.arc(x,y,rad,0,6.283); c.stroke(); }
    else { glow(x,y,rad*1.4,"rgba(255,211,107,.18)"); c.strokeStyle="#ffd36b"; c.lineWidth=Math.max(1,rad*0.14); c.beginPath(); c.arc(x,y,rad,0,6.283); c.stroke(); }
    c.strokeStyle=r.gold?"rgba(255,243,196,.6)":"rgba(255,211,107,.45)"; c.lineWidth=Math.max(0.6,rad*0.05); c.setLineDash([rad*0.12,rad*0.18]); c.beginPath(); c.arc(x,y,rad*0.8,0,6.283); c.stroke(); c.setLineDash([]);
    var sp=Math.max(2,rad*0.22), an=t*1.6+r.x*5; c.fillStyle="#fffaf0";
    for(var q=0;q<4;q++){ var ax=Math.cos(an+q*1.5708)*rad, ay=Math.sin(an+q*1.5708)*rad; c.beginPath(); c.moveTo(x+ax-sp,y+ay); c.lineTo(x+ax+sp,y+ay); c.moveTo(x+ax,y+ay-sp); c.lineTo(x+ax,y+ay+sp); c.lineWidth=Math.max(0.6,rad*0.04); c.strokeStyle="#fffaf0"; c.stroke(); }
    c.globalAlpha=1; }
  function vDust(d,t){ var p=vProj(d.x,d.y,d.z), k=p[2], rad=Math.max(3,0.24*k), x=p[0], y=p[1]; if(spr("g3.dust",x,y,rad*2.4,t,1)) return;
    c.globalAlpha=Math.max(0,Math.min(1,(1.3-d.z)*4)); glow(x,y,rad*1.3,"rgba(255,59,59,.2)");
    c.fillStyle="#1a1520"; c.beginPath(); c.arc(x,y,rad,0,6.283); c.fill(); c.strokeStyle="rgba(255,120,150,.8)"; c.lineWidth=Math.max(1,rad*0.08); c.stroke();
    c.fillStyle="rgba(200,190,200,.7)"; for(var i=0;i<10;i++){ var aa=i*0.63+t*3+d.ph, rr=rad*(0.2+0.6*(((i*37)%10)/10)); c.beginPath(); c.arc(x+Math.cos(aa)*rr,y+Math.sin(aa)*rr*0.8,Math.max(0.8,rad*0.07),0,6.283); c.fill(); }
    c.globalAlpha=1; }
  function vViolin(px,py,inv,t){ var p=vProj(px,py,VZC), tilt=Math.max(-1,Math.min(1,(keys.r?1:0)-(keys.l?1:0)+hold))*0.22;
    var blink=inv>0&&((t*12)|0)%2, sc=1+0.04*Math.sin(t*5);
    c.save(); c.translate(p[0],p[1]); c.rotate(tilt); c.scale(sc,sc); if(blink) c.globalAlpha=0.35; ledLine(-34,26,34,-8,11,1.7); c.globalAlpha=1; if(art("g3.violin")){ if(blink) c.globalAlpha=0.35; spr("g3.violin",0,0,78,t,1); c.restore(); return; }
    glow(0,0,52,"rgba(255,211,107,.22)");
    // speed lines and notes trailing behind the violin
    for(var i=0;i<5;i++){ c.globalAlpha=(blink?0.15:0.5)*(1-i/5); c.strokeStyle="#ffd36b"; c.lineWidth=Math.max(0.8,2-i*0.3); var sx=(i-2)*5+Math.sin(t*7+i)*1.5; c.beginPath(); c.moveTo(sx,22); c.lineTo(sx*1.3,30+i*4); c.stroke(); }
    c.fillStyle="#ffd36b"; for(var n=0;n<3;n++){ c.globalAlpha=(blink?0.15:0.6)*(1-n/3); var ny=26+((t*40+n*18)%34); c.beginPath(); c.arc(Math.sin(t*4+n*2)*6,ny,1.6,0,6.283); c.fill(); }
    c.globalAlpha=blink?0.35:1;
    // body: a real violin outline, seen from behind (C-bouts, waist, lower bout)
    var gb=c.createLinearGradient(-14,-20,14,22); gb.addColorStop(0,"#d08a44"); gb.addColorStop(0.5,"#8a4a1e"); gb.addColorStop(1,"#4a2008");
    c.beginPath(); c.moveTo(0,-20); c.bezierCurveTo(7,-20,9,-14,8,-9); c.bezierCurveTo(7,-6,10,-3,11,1); c.bezierCurveTo(12,5,14,8,14,12); c.bezierCurveTo(14,18,9,22,0,22);
    c.bezierCurveTo(-9,22,-14,18,-14,12); c.bezierCurveTo(-14,8,-12,5,-11,1); c.bezierCurveTo(-10,-3,-7,-6,-8,-9); c.bezierCurveTo(-9,-14,-7,-20,0,-20); c.closePath();
    c.fillStyle=gb; c.fill(); c.strokeStyle="#1a0c04"; c.lineWidth=1.1; c.stroke();
    // highlight on the wood
    c.strokeStyle="rgba(255,230,190,.35)"; c.lineWidth=1; c.beginPath(); c.moveTo(-7,-12); c.bezierCurveTo(-9,-4,-9,6,-8,14); c.stroke();
    // f-holes
    c.strokeStyle="#1a0c04"; c.lineWidth=1.2; c.beginPath(); c.moveTo(-5.2,-1); c.lineTo(-5.2,8); c.moveTo(5.2,-1); c.lineTo(5.2,8); c.stroke();
    c.beginPath(); c.moveTo(-6.4,-1); c.lineTo(-4,-1); c.moveTo(6.4,-1); c.lineTo(4,-1); c.moveTo(-6.4,8); c.lineTo(-4,8); c.moveTo(6.4,8); c.lineTo(4,8); c.stroke();
    // bridge and tailpiece
    c.fillStyle="#f0d2a0"; c.fillRect(-4.5,4.5,9,1.6); c.fillStyle="#2a1408"; c.fillRect(-4,20,8,1.6);
    // neck, fingerboard and scroll
    c.strokeStyle="#1a0c04"; c.lineWidth=3.2; c.beginPath(); c.moveTo(0,-20); c.lineTo(1,-36); c.stroke();
    c.strokeStyle="#5a2a0e"; c.lineWidth=1.4; c.beginPath(); c.moveTo(0.4,-20); c.lineTo(1.2,-35); c.stroke();
    c.strokeStyle="#4a2008"; c.lineWidth=1.6; c.beginPath(); c.arc(1.6,-38.5,2.4,0,6.283); c.stroke(); c.fillStyle="#f0d2a0"; c.beginPath(); c.arc(1.6,-38.5,0.9,0,6.283); c.fill();
    // strings, from the tailpiece over the bridge up the neck
    c.strokeStyle="#ffe9b8"; c.lineWidth=0.7; c.beginPath();
    [-3,-1,1,3].forEach(function(o){ c.moveTo(o*0.7,20); c.lineTo(o,5); c.lineTo(o*0.25+0.8,-35); });
    c.stroke();
    // bow crossing the strings
    c.strokeStyle="rgba(240,235,220,.92)"; c.lineWidth=1; c.beginPath(); c.moveTo(-22,-6+Math.sin(t*6)*2); c.lineTo(22,4+Math.sin(t*6)*2); c.stroke();
    c.strokeStyle="#7a4a20"; c.lineWidth=2; c.beginPath(); c.moveTo(-24,-8+Math.sin(t*6)*2); c.lineTo(20,2+Math.sin(t*6)*2); c.stroke();
    c.restore(); c.globalAlpha=1; }
  function hudV(){ var Z=VZ[lvl]; c.fillStyle="rgba(0,0,0,.55)"; c.fillRect(0,0,GW,30); c.textAlign="left"; c.font="500 11px 'IBM Plex Mono',monospace"; c.fillStyle="#fff";
    c.fillText(String(score).padStart(6,"0"),10,19); c.fillStyle="#E4007C"; c.fillText("x"+(lvl===3&&!V.fs?msFmt(mult()*msPay()):mult()),70,19);
    c.textAlign="center"; c.fillStyle="rgba(255,255,255,.7)"; c.font="500 9px 'IBM Plex Mono',monospace"; c.fillText(("Z"+(lvl+1)+" · "+Z.n+" · "+V.got+" rings").toUpperCase(),GW/2,19);
    var ew=74, ex=GW-ew-10; c.strokeStyle="rgba(255,255,255,.35)"; c.lineWidth=1; c.strokeRect(ex,11,ew,9); c.fillStyle=energy>50?"#7affc8":energy>25?"#ffd36b":"#ff3b3b"; c.fillRect(ex+1.5,12.5,(ew-3)*energy/100,6);
    if(Z.goal){ var p=Math.min(1,V.zc/Z.goal); c.fillStyle="rgba(255,255,255,.12)"; c.fillRect(0,30,GW,2); c.fillStyle="#ffd36b"; c.fillRect(0,30,GW*p,2); }
    if(lvl===3&&V.bh){ c.textAlign="right"; c.font="500 9px 'IBM Plex Mono',monospace"; c.fillStyle="rgba(255,211,107,.85)";
      c.fillText("R "+(V.bh.v||V.bh.d).toFixed(1)+" rs · TIME x"+V.bh.tau.toFixed(1)+" · PASS "+Math.min(V.bh.tier,FS.pass)+"/"+FS.pass+" · MASS x"+msPay().toFixed(1),GW-10,54); } }
  function renderV(t,dt){ view(); if(shake>0&&!calm&&!JJ.on) c.translate((Math.random()-0.5)*5,(Math.random()-0.5)*5);
    if(!V||st==="attract"){ vScene(t,0); for(var i=0;i<3;i++) vRing({x:-0.3+i*0.3,y:0.05*i-0.05,z:0.45+i*0.25,gold:i===1?1:0,done:0},t); vViolin(Math.sin(t*0.8)*0.4,0.1,0,t); return; }
    if(V.fs){ fsDraw(t,dt); return; }   // zone 5 draws itself (zone5 block)
    vScene(t,lvl);
    var all=[], k; for(k=0;k<V.ring.length;k++) all.push({o:V.ring[k],g:0}); for(k=0;k<V.dust.length;k++) all.push({o:V.dust[k],g:1});
    all.sort(function(a,b){ return b.o.z-a.o.z; }); all.forEach(function(e){ if(e.g) vDust(e.o,t); else vRing(e.o,t); });
    vViolin(V.px,V.py,V.inv,t); JJ.draw(c,S); JJ.post(c); view(1); fxDraw(dt); hudV(); beatDot(GW-14,42); bannerDraw();
    if(flash>0&&(calm||!JJ.on)){ c.fillStyle="rgba(255,40,40,"+(flash*0.8).toFixed(3)+")"; c.fillRect(-10,-10,GW+20,GH+20); } }
  // zone5: start
  // ---------- GAME 03 · zone 5 "One Light-Day": the far side of the horizon (18 Nov 2026) ----------
  // After the third pass through the horizon the flash does not open on another approach but on silence: a golden record,
  // drawn in code. The violin is the needle: set it on the golden bead, ride the groove to the label, and the track opens up.
  // One turn of the record takes two bars. The real one turns in 3.6 s (16 2/3 rpm); two bars at 132 BPM last 3.64 s.
  // Own drawing and own label: no NASA logo, none of the record's music, no real name. The words in the run-out groove and on
  // the end card are the Brand Book's stage line (Martin, 18 Nov 2026: no quotation from the Voyager record).
  // Source: source/zone5/zone5.js · put into the page by source/zone5/apply.py (safe to run again).
  // Type follows the Brand Book, section 07: the zone's name is a short title, so Ballet Mecanique; the dedication reads as a
  // sentence, so Chivo (a quote: italic, 500, tracked in); dates and data in IBM Plex Mono. No Bodoni: it left the brand on 16 Nov 2026.
  // Colours by the games chapter (Brand Book, chapter 11, draft): pink #E4007C = the beat and what it pays (zone number, multiplier);
  // gold = what you catch (the bead, the groove); labels in white at 62 %.
  var FS={pass:3,inB:8,waitB:16,rideB:32,cardB:16,stop:2.3562,tol:30,pts:10,gold:30,drop:500,done:2500,R:128,cx:GW/2,cy:262,zoom:2.1,cardY:204,
    zone:"ZONE 5",name:"One Light-Day",sub:"The far side · 16⅔ rpm",tip:"No dust out here. Set the violin on the golden bead, then ride the groove to the label.",
    etch:"TRAINED FOR THE CONCERT HALL · PLAYED INTO THE NIGHT",q1:"Trained for the concert hall.",q2:"Played into the night.",
    credit:"Seth Schwarz",stamp:"One light-day · 18 Nov 2026",   // the Brand Book's stage line (Martin, 18 Nov, 21:42: no real name from the Voyager record)
    fT:"600 30px 'Ballet Mecanique','Chivo',sans-serif",fQ:"italic 500 20px 'Chivo','Inter',sans-serif",trk:"-0.26px",lab1:"ONE LIGHT-DAY",lab2:"SIDE 1 · 16⅔ RPM",lab3:"SETH SCHWARZ · PLANET EARTH",INIKEY:"ss-lightday-ini",tex:null,texKey:"",sheen:null};
  function fsName(){ var nm=""; try{ nm=localStorage.getItem(FS.INIKEY)||""; if(!nm){ var o=JSON.parse(localStorage.getItem("ss-meta")||"null"); nm=(o&&o.ini)||""; } }catch(e){}
    return String(nm).toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,3); }
  function fsStart(){ if(V.fs) return; if(window.ssOpen&&!window.ssOpen("zone5")) return;   /* rollout303: the far side opens on door 19 */ try{ if(document.fonts&&document.fonts.load){ document.fonts.load(FS.fT); document.fonts.load(FS.fQ); } }catch(e){}
    V.ring=[]; V.dust=[]; banner=0; flash=0; energy=Math.max(energy,60);
    var b=beatPos();
    V.fs={ph:"in",bt:((b%1)+1)%1,lb:b,bi:-1,x:GW/2+V.px*150,y:GH*0.6+V.py*150,kh:0,w0:0,r0:0,c0:0,j:-1,hit:0,miss:0,pct:0,white:1.2,ini:fsName(),auto:0,phi:0,sc:0,rot0:0,dl:0,stopB:6,cardB:FS.cardB};   // the beat's phase is kept, so the bead lands on the kick
    fsGain(fsVol()); musTone(); say("Zone 5, "+FS.name+". The far side of the horizon."); emit("ld",{step:"in"}); }
  // the track on the far side: nearly silent at first, opening as the record plays
  function fsQ(F,bt){ return Math.max(0,Math.min(1,(bt-F.r0)/FS.rideB)); }
  function fsCut(){ var F=V.fs; if(F.ph==="in") return 260; if(F.ph==="wait") return 430; if(F.ph==="ride"){ var q=fsQ(F,F.bt); return 700+19300*q*q; } return 20000; }
  function fsVol(){ var F=V.fs; if(!F||F.ph==="in") return 0.10; if(F.ph==="wait") return 0.16; if(F.ph==="ride") return 0.22+0.12*fsQ(F,F.bt); return 0.34; }
  function fsGain(v){ if(!MUS.on||!ac) return; try{ if(MUS.g){ MUS.g.gain.cancelScheduledValues(ac.currentTime); MUS.g.gain.setTargetAtTime(v,ac.currentTime,0.35); } else if(MUS.el){ MUS.el.volume=Math.max(0,Math.min(1,v)); } }catch(e){} }
  function fsChime(){ var a=A(); if(!a) return; var tr=T(), t0=a.currentTime, k=tr.scale.length; [0,2,4,k,k+2,k+4,2*k].forEach(function(i,j){ tone(note(tr,i),0.5,"triangle",0.16,t0+j*0.11); }); }
  // the bead is a point of the groove: it turns with the record and moves inward while the record plays
  // The picture's angle. While it plays it turns once in two bars. At the end the platter runs down like one whose motor is switched
  // off (speed falling evenly) and comes to rest with the words on top; for that the needle drop sets the label with a short scratch.
  function fsRot(F){ var u, a=F.bt/8*6.2832+F.phi;
    if(F.ph==="card"){ u=Math.max(0,Math.min(1,(F.bt-F.c0)/F.stopB)); return F.rot0+F.dl*(1-(1-u)*(1-u)); }
    if(F.ph==="ride"&&F.sc){ u=Math.max(0,Math.min(1,(F.bt-F.r0)/1.5)); a+=F.sc*(1-u*u*(3-2*u))+(calm?0:0.30*Math.sin(u*9.4248)*(1-u)); }
    return a; }
  function fsBead(F,bt){ var q=F.ph==="ride"?fsQ(F,bt):0, r=FS.R*(0.92-0.50*q), a=-1.5708+bt/8*6.2832; return [FS.cx+Math.cos(a)*r,FS.cy+Math.sin(a)*r]; }
  function fsStep(dt,t){ var F=V.fs, b=beatPos(), db=b-F.lb; F.lb=b;
    if(energy<=0){ energy=0; gameOver(); return; }                   // the test handle's end() still ends the run
    if(db<0||db>0.5) F.bt=Math.floor(F.bt)+(((b%1)+1)%1); else F.bt+=db;   // the track's clock leads; after a pause it starts again, and only its phase is taken over
    if(F.white>0) F.white-=dt;
    var dx=(keys.r?1:0)-(keys.l?1:0)+hold, dy=vk.d-vk.u;
    if(vptr!==null){ F.x+=(vptr.x-F.x)*Math.min(1,dt*12); F.y+=(vptr.y-F.y)*Math.min(1,dt*12); }
    else { if(dx||dy) F.kh=Math.min(0.4,F.kh+dt); else F.kh=0; var ks=1+0.8*(F.kh/0.4); F.x+=dx*255*ks*dt; F.y+=dy*240*ks*dt; }   // the same hand as in the tunnel: a held key picks up speed
    F.x=Math.max(22,Math.min(GW-22,F.x)); F.y=Math.max(50,Math.min(GH-22,F.y));
    var bi=Math.floor(F.bt); if(bi!==F.bi){ F.bi=bi; fsGain(fsVol()); }
    if(F.ph==="in"){ if(F.bt>=FS.inB){ F.ph="wait"; F.w0=F.bt; say("Set the violin on the golden bead."); } return; }
    var p=fsBead(F,F.bt), d=Math.hypot(F.x-p[0],F.y-p[1]);
    if(F.ph==="wait"){ if(d<FS.tol||F.bt-F.w0>=FS.waitB){ var hand=d<FS.tol; var a0=fsRot(F); F.ph="ride"; F.r0=Math.ceil(F.bt*4)/4; F.j=Math.round(F.r0*4)-1; F.auto=hand?0:1;
        var want=-((F.r0+FS.rideB)/8*6.2832+FS.stop), df=want-F.phi; df=Math.atan2(Math.sin(df),Math.cos(df)); F.sc=-df; F.phi+=df; F.sc+=a0-(F.bt/8*6.2832+F.phi+F.sc);   // the shortest turn of the label, taken as a scratch
        if(hand){ var dp=FS.drop*mult(); score+=dp; streak++; best=Math.max(best,streak); burst(p[0],p[1],"#ffe27a","NEEDLE DOWN +"+dp); }
        else burst(FS.cx,FS.cy-FS.R-10,"#fff8e0","THE RECORD PLAYS");                // nobody is left waiting: after four bars the needle goes down by itself, without the bonus
        noise(0.45,0.22,5200); if(!calm) shake=0.25; fsGain(fsVol()); musTone(); say("Needle down. Ride the groove to the label."); }
      return; }
    if(F.ph==="ride"){ var si=Math.floor(F.bt*4+1e-6), end=Math.round((F.r0+FS.rideB)*4);
      while(F.j<si&&F.j<end){ F.j++; var pj=fsBead(F,F.j/4), on=Math.hypot(F.x-pj[0],F.y-pj[1])<FS.tol, beat=(F.j%4===0);
        if(on){ F.hit++; var pt=(beat?FS.gold:FS.pts)*mult(); score+=pt; streak++; best=Math.max(best,streak); TL.c++; caught++; V.got++;
          if(beat){ sCatch(F.j%16===0?"sub":"vinyl"); burst(pj[0],pj[1],"#ffe27a","+"+pt); } else fx.push({x:pj[0],y:pj[1],vx:0,vy:-34,l:0.32,col:"#ffe27a"}); }
        else { F.miss++; streak=0; TL.m++; } }
      if(F.bt>=F.r0+FS.rideB){ F.rot0=fsRot(F); F.ph="card"; F.c0=F.bt; F.dl=6.2832-(((F.rot0%6.2832)+6.2832)%6.2832); if(F.dl<1.2) F.dl+=6.2832;   // the platter comes to rest with the words on top
        F.stopB=8*F.dl/3.1416; F.cardB=Math.max(FS.cardB,F.stopB+9);
        F.pct=Math.round(100*F.hit/Math.max(1,F.hit+F.miss)); score+=FS.done; V.fsDone=1; V.fsPct=F.pct;
        fsGain(fsVol()); musTone(); fsChime(); if(!calm) shake=0.3;
        say("Quest complete. To the makers of music, all worlds, all times. In the groove "+F.pct+" percent."); emit("ld",{step:"done",pct:F.pct}); }
      return; }
    if(F.ph==="card"&&F.bt-F.c0>=F.cardB) gameOver(); }
  // the record is painted once (grooves, label, the words in the run-out groove) and turned as a picture; the light on it stands still
  function fsText(g,str,r,size,weight,top,col,spread){ var n=str.length, step=size*0.6*(spread||1.16)/r, i; g.save(); g.font=weight+" "+size+"px 'IBM Plex Mono',monospace"; g.textAlign="center"; g.textBaseline="middle"; g.fillStyle=col;
    for(i=0;i<n;i++){ var a=(i-(n-1)/2)*step; g.save(); if(top){ g.rotate(a); g.fillText(str.charAt(i),0,-r); } else { g.rotate(-a); g.fillText(str.charAt(i),0,r); } g.restore(); }
    g.restore(); }
  function fsTex(F){ var N=Math.max(384,Math.min(1024,Math.round(2*FS.R*FS.zoom*S))), key=N+"|"+(F.ini||""); if(FS.tex&&FS.texKey===key) return FS.tex;
    var cvs=FS.tex||document.createElement("canvas"); cvs.width=N; cvs.height=N; var g=cvs.getContext("2d"), R=N/2-2, i, r; g.translate(N/2,N/2);
    var base=g.createRadialGradient(0,0,R*0.3,0,0,R); base.addColorStop(0,"#d6ad4e"); base.addColorStop(0.55,"#b98a2c"); base.addColorStop(1,"#8a6218");
    g.fillStyle=base; g.beginPath(); g.arc(0,0,R,0,6.2832); g.fill();
    var gs=Math.max(1.6,R/190);                                         // the grooves: fine rings, light beside dark
    for(r=R*0.445,i=0;r<R*0.948;r+=gs,i++){ g.strokeStyle=i%2?"rgba(64,38,4,.30)":"rgba(255,238,176,.22)"; g.lineWidth=gs*0.55; g.beginPath(); g.arc(0,0,r,0,6.2832); g.stroke(); }
    [0.515,0.585,0.66,0.725,0.80,0.862,0.905].forEach(function(f){ g.strokeStyle="rgba(255,240,188,.42)"; g.lineWidth=R*0.0085; g.beginPath(); g.arc(0,0,R*f,0,6.2832); g.stroke();
      g.strokeStyle="rgba(58,34,4,.40)"; g.lineWidth=R*0.003; g.beginPath(); g.arc(0,0,R*f+R*0.006,0,6.2832); g.stroke(); });   // the gaps between the pieces
    g.strokeStyle="rgba(255,244,204,.55)"; g.lineWidth=R*0.012; g.beginPath(); g.arc(0,0,R*0.972,0,6.2832); g.stroke();
    g.strokeStyle="rgba(46,26,2,.75)"; g.lineWidth=R*0.008; g.beginPath(); g.arc(0,0,R*0.996,0,6.2832); g.stroke();
    var dw=g.createRadialGradient(0,0,R*0.30,0,0,R*0.44); dw.addColorStop(0,"#1b1204"); dw.addColorStop(0.7,"#120b02"); dw.addColorStop(1,"#241705");
    g.fillStyle=dw; g.beginPath(); g.arc(0,0,R*0.44,0,6.2832); g.fill();   // the run-out groove, dark, with the words scratched in
    g.strokeStyle="rgba(214,173,78,.50)"; g.lineWidth=R*0.004; g.beginPath(); g.arc(0,0,R*0.425,0,6.2832); g.stroke();
    var words=FS.etch+(F.ini?"  ·  "+F.ini:"");
    fsText(g,words,R*0.37,R*0.050,500,true,"rgba(244,220,158,.90)",1.20);
    g.fillStyle="#f1ede4"; g.beginPath(); g.arc(0,0,R*0.30,0,6.2832); g.fill();   // the label, in the cream of the site's own records
    var lb=g.createRadialGradient(0,0,R*0.05,0,0,R*0.30); lb.addColorStop(0,"rgba(255,255,255,.35)"); lb.addColorStop(1,"rgba(120,100,60,.16)"); g.fillStyle=lb; g.beginPath(); g.arc(0,0,R*0.30,0,6.2832); g.fill();
    g.strokeStyle="rgba(11,11,11,.35)"; g.lineWidth=R*0.004; g.beginPath(); g.arc(0,0,R*0.272,0,6.2832); g.stroke();
    fsText(g,FS.lab1,R*0.205,R*0.050,500,true,"#0b0b0b",1.30);
    fsText(g,FS.lab3,R*0.222,R*0.027,500,false,"rgba(11,11,11,.82)",1.22);
    g.font="500 "+(R*0.027)+"px 'IBM Plex Mono',monospace"; g.textAlign="center"; g.textBaseline="middle"; g.fillStyle="rgba(11,11,11,.82)"; g.fillText(FS.lab2,0,R*0.105);
    g.fillStyle="#000"; g.beginPath(); g.arc(0,0,R*0.024,0,6.2832); g.fill(); g.strokeStyle="rgba(11,11,11,.5)"; g.lineWidth=R*0.004; g.beginPath(); g.arc(0,0,R*0.036,0,6.2832); g.stroke();
    FS.tex=cvs; FS.texKey=key; return cvs; }
  function fsSheen(){ if(FS.sheen) return FS.sheen; var N=512, cvs=document.createElement("canvas"); cvs.width=N; cvs.height=N; var g=cvs.getContext("2d"), R=N/2-1, n=240, i; g.translate(N/2,N/2);
    function lobe(a,c0,w){ var d=Math.atan2(Math.sin(a-c0),Math.cos(a-c0)); return Math.exp(-d*d/(2*w*w)); }
    for(i=0;i<n;i++){ var a=i/n*6.2832, a2=(i+1.05)/n*6.2832, li=0.80*lobe(a,-2.25,0.19)+0.66*lobe(a,0.89,0.23)+0.30*lobe(a,-0.55,0.09)+0.24*lobe(a,2.6,0.10)+0.10*lobe(a,-2.25,0.6)+0.08*lobe(a,0.89,0.6), dk=0.30*lobe(a,-0.68,0.40)+0.30*lobe(a,2.46,0.40);
      g.beginPath(); g.arc(0,0,R,a,a2); g.arc(0,0,R*0.445,a2,a,true); g.closePath();
      if(dk>0.01){ g.fillStyle="rgba(20,10,0,"+(dk*(1-li)).toFixed(3)+")"; g.fill(); }
      if(li>0.01){ g.fillStyle="rgba(255,247,220,"+li.toFixed(3)+")"; g.fill(); } }
    FS.sheen=cvs; return cvs; }
  function fsRecord(x,y,R,rot,F){ var tx=fsTex(F), sm=c.imageSmoothingEnabled; c.imageSmoothingEnabled=true; try{ c.imageSmoothingQuality="high"; }catch(e){}
    glow(x,y,R*1.5,"rgba(255,200,90,.16)");
    c.save(); c.translate(x,y); c.rotate(rot); c.drawImage(tx,-R,-R,2*R,2*R); c.restore();
    c.drawImage(fsSheen(),x-R,y-R,2*R,2*R);
    c.imageSmoothingEnabled=sm; }
  function fsDraw(t,dt){ var F=V.fs, i, u, s=1, x=FS.cx, y=FS.cy, z=0;
    c.fillStyle="#020308"; c.fillRect(-10,-10,GW+20,GH+20);
    c.fillStyle="#fff"; for(i=0;i<96;i++){ var sa=i*2.39996, sr=14+(((i*37)%101)/101)*300; c.globalAlpha=(0.18+0.6*(((i*13)%10)/10))*(calm?1:0.72+0.28*Math.sin(t*1.7+i)); c.fillRect(GW/2+Math.cos(sa)*sr,GH*0.5+Math.sin(sa*1.3)*sr*0.86,1.3,1.3); } c.globalAlpha=1;
    if(F.ph==="in"){ u=Math.max(0,Math.min(1,F.bt/FS.inB)); u=u*u*(3-2*u); s=0.04+0.96*u; y=FS.cy-(1-u)*46; }
    else if(F.ph==="card"){ z=calm?1:Math.max(0,Math.min(1,(F.bt-F.c0)/4)); z=z*z*(3-2*z); s=1+(FS.zoom-1)*z; y=FS.cy+(FS.cardY-FS.cy)*z; }
    fsRecord(x,y,FS.R*s,fsRot(F),F);
    if(F.ph==="wait"||F.ph==="ride"){ var p=fsBead(F,F.bt), k, bp=Math.pow(1-(((F.bt%1)+1)%1),3);
      c.fillStyle="#fff3c4"; for(k=1;k<=10;k++){ var pk=fsBead(F,F.bt+k*0.25); c.globalAlpha=0.55*(1-k/11); c.beginPath(); c.arc(pk[0],pk[1],1.7,0,6.2832); c.fill(); } c.globalAlpha=1;   // where the groove leads next
      glow(p[0],p[1],18+8*bp,"rgba(255,226,122,.60)"); c.strokeStyle="#fff8e0"; c.lineWidth=1.6; c.beginPath(); c.arc(p[0],p[1],6.5+2*bp,0,6.2832); c.stroke();
      c.fillStyle="#ffe27a"; c.beginPath(); c.arc(p[0],p[1],3.2,0,6.2832); c.fill();
      if(F.ph==="wait"){ c.strokeStyle="rgba(255,226,122,.55)"; c.lineWidth=1; c.setLineDash([3,4]); c.beginPath(); c.arc(p[0],p[1],FS.tol,0,6.2832); c.stroke(); c.setLineDash([]); } }
    if(z<1){ c.save(); c.globalAlpha=1-z; c.translate(F.x,F.y); c.scale(0.6,0.6); c.translate(-F.x,-F.y); vViolin((F.x-GW/2)/150,(F.y-GH*0.6)/150,0,t); c.restore(); c.globalAlpha=1; }
    var ta=F.ph==="in"?Math.min(1,F.bt/1.5):F.ph==="wait"?1:F.ph==="ride"?Math.max(0,1-(F.bt-F.r0)/2):0;   // the zone's name: laid out like the banner, set as the Brand Book says
    if(ta>0){ c.save(); c.globalAlpha=ta; c.textAlign="center";
      c.fillStyle="#E4007C"; c.font="600 12px 'IBM Plex Mono',monospace"; c.fillText(FS.zone,GW/2,58);
      c.fillStyle="#fff"; c.font=FS.fT; c.fillText(FS.name,GW/2,90,GW-24);
      c.fillStyle="rgba(255,255,255,.62)"; c.font="500 10px 'IBM Plex Mono',monospace"; c.fillText(FS.sub.toUpperCase(),GW/2,108);
      var tl=wrapTip(FS.tip,54); c.fillStyle="rgba(255,255,255,.78)"; c.font="400 11px 'Inter',sans-serif"; for(i=0;i<tl.length;i++) c.fillText(tl[i],GW/2,430+i*13,GW-20);
      c.restore(); }
    if(F.ph==="card"&&z>0){ c.save(); c.globalAlpha=z; var gr=c.createLinearGradient(0,318,0,GH); gr.addColorStop(0,"rgba(2,3,8,0)"); gr.addColorStop(0.3,"rgba(2,3,8,.86)"); gr.addColorStop(1,"rgba(2,3,8,.96)"); c.fillStyle=gr; c.fillRect(0,318,GW,GH-318);
      c.textAlign="center"; c.fillStyle="#E4007C"; c.font="600 10px 'IBM Plex Mono',monospace"; c.fillText(("Quest complete +"+FS.done+" · in the groove "+F.pct+"%").toUpperCase(),GW/2,374);
      c.fillStyle="#fff"; c.font=FS.fQ; try{ c.letterSpacing=FS.trk; }catch(e){} c.fillText(FS.q1,GW/2,405); c.fillText(FS.q2,GW/2,429); try{ c.letterSpacing="0px"; }catch(e){}
      c.fillStyle="rgba(255,255,255,.62)"; c.font="500 8px 'IBM Plex Mono',monospace"; c.fillText(FS.credit.toUpperCase(),GW/2,451);
      c.fillStyle="rgba(255,255,255,.52)"; c.fillText(FS.stamp.toUpperCase(),GW/2,465); c.restore(); }
    if(F.white>0&&!calm){ c.fillStyle="rgba(255,248,224,"+(Math.min(1,F.white)*0.85).toFixed(3)+")"; c.fillRect(-10,-10,GW+20,GH+20); }
    fxDraw(dt);
    c.fillStyle="rgba(0,0,0,.55)"; c.fillRect(0,0,GW,30); c.textAlign="left"; c.font="500 11px 'IBM Plex Mono',monospace"; c.fillStyle="#fff";
    c.fillText(String(score).padStart(6,"0"),10,19); c.fillStyle="#E4007C"; c.fillText("x"+mult(),70,19);
    c.textAlign="center"; c.fillStyle="rgba(255,255,255,.7)"; c.font="500 9px 'IBM Plex Mono',monospace"; c.fillText(("Z5 · "+FS.name).toUpperCase(),GW/2,19);
    var n=F.hit+F.miss; c.textAlign="right"; c.fillStyle="#ffd36b"; c.fillText(n?("GROOVE "+Math.round(100*F.hit/n)+"%"):"16⅔ RPM",GW-10,19);
    if(F.ph==="ride"){ c.fillStyle="rgba(255,255,255,.12)"; c.fillRect(0,30,GW,2); c.fillStyle="#ffd36b"; c.fillRect(0,30,GW*fsQ(F,F.bt),2); }
    beatDot(GW-14,42); }
  function fsIni(v){ v=String(v||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,3); if(!v) return; try{ localStorage.setItem(FS.INIKEY,v); }catch(e){}
    if(V&&V.fs){ V.fs.ini=v; try{ view(); fsDraw(performance.now()/1000,0); }catch(e){} }   // the initials go into the run-out groove, beside the words
    setTimeout(function(){ var m=document.getElementById("acMsg"); if(m&&m.textContent==="You're on the board.") m.textContent="You're on the board, and in the run-out groove."; },0); }
  function fsState(){ var F=V.fs, p=fsBead(F,F.bt); return {ph:F.ph,bt:Math.round(F.bt*100)/100,hit:F.hit,miss:F.miss,pct:F.pct,x:Math.round(F.x),y:Math.round(F.y),bead:[Math.round(p[0]),Math.round(p[1])],ini:F.ini||"",auto:F.auto}; }
  function fsCheat(){ var F=V.fs; if(F.ph==="in") F.bt=Math.max(F.bt,FS.inB); else if(F.ph==="wait") F.w0=F.bt-FS.waitB; else if(F.ph==="ride") F.r0=F.bt-FS.rideB; else F.c0=F.bt-F.cardB; }
  // zone5: end
  // scratch322: start
  // ---------- GAME 03 · zone 5: the winner scratches the Golden Record (item 322, 3 Dec 2026) ----------
  // Martin, 19 Nov 2026, 22:37: "when the game ended successfully, the winner can scratch the sound on the golden record. thats a
  // super fun gimmick"; 3 Dec 2026, 23:37: "built it". On the end card the record is a turntable: a finger or the mouse on it holds
  // the sound, a drag plays it forwards and backwards at the speed of the hand, and let go it runs back up to speed.
  // Nothing new is loaded: the hand plays the eight-bar loop that is already in memory. No points: it is a toy for the winner.
  // No line of zone 5 is changed: its functions are wrapped at the end of this block. Nothing is stored, nothing leaves the browser.
  // Source: source/scratch322/scratch.js · put into the page by source/scratch322/apply322.py (safe to run again).
  var SC={ang:0,w:0,h:[],down:0,used:0,id:null,pa:null,lb:0,skip:0,ext:0,sp:null,src:null,pos:0,vel:0,tv:1,base:1,seen:0,
    tip:"Scratch the record",grab:4,rest:8,tau:0.35,knee:0.55,max:5,hub:20,floor:340};   // grab: beats into the card; rest: beats the card waits for a hand; tau: seconds to run up
  function scW0(){ return 6.2832/(8*(MUS.on?MUS.spb:CK.spb)); }   // one turn in two bars, as the record plays
  function scRate(x){ var a=Math.abs(x); if(a>1) a=1+(a-1)*SC.knee; return (x<0?-1:1)*Math.min(SC.max,a); }   // up to the record's own speed the sound is exactly under the hand; a fast hand is taken down, so it stays a scratch and not a squeak
  function scGeo(F){ var z=Math.max(0,Math.min(1,(F.bt-F.c0)/4)); z=calm?1:z*z*(3-2*z); return {x:FS.cx,y:FS.cy+(FS.cardY-FS.cy)*z,R:FS.R*(1+(FS.zoom-1)*z)}; }
  function scReady(F){ return !!F&&F.ph==="card"&&!SC.skip&&F.bt-F.c0>=SC.grab; }
  function scReset(){ scAudioOff(); SC.ang=0; SC.w=0; SC.h=[]; SC.down=0; SC.used=0; SC.id=null; SC.pa=null; SC.lb=0; SC.skip=0; SC.ext=0; SC.tv=1; }
  // the sound under the hand: the loop is read at the speed of the record, forwards and backwards, sample by sample
  function scAudioOff(){ var sp=SC.sp; SC.sp=null; if(sp){ try{ sp.onaudioprocess=null; sp.disconnect(); }catch(e){} }
    if(SC.src&&SC.src===MUS.src&&MUS.f){ try{ SC.src.connect(MUS.f); }catch(e){} } SC.src=null; }   // the track itself is back, on its own clock
  function scAudioOn(){ var L=MUS.lib[MUS.key]; if(SC.sp||!sndOn||!MUS.on||!MUS.src||!MUS.f||!L||!L.b||!ac||!ac.createScriptProcessor) return;
    var b=L.b.b, n=b.length, c0=b.getChannelData(0), c1=b.numberOfChannels>1?b.getChannelData(1):c0, sp;
    try{ sp=ac.createScriptProcessor(1024,1,2); }catch(e){ return; }
    SC.base=MUS.rate*b.sampleRate/ac.sampleRate; SC.vel=SC.base; SC.seen=ac.currentTime;
    SC.pos=((((ac.currentTime-(MUS.t0-L.b.lead/MUS.rate))*MUS.rate*b.sampleRate)%n)+n)%n;   // it takes over where the track is
    sp.onaudioprocess=function(e){ var o0=e.outputBuffer.getChannelData(0), o1=e.outputBuffer.getChannelData(1), N=o0.length, i, p=SC.pos, v=SC.vel, tv=SC.tv*SC.base, i0, i1, f;
      if(SC.sp!==sp||ac.currentTime-SC.seen>0.6){ for(i=0;i<N;i++){ o0[i]=0; o1[i]=0; } if(SC.sp===sp) scAudioOff(); return; }   // the card is gone (game over, a pause): silence, and the node lets go
      for(i=0;i<N;i++){ v+=(tv-v)*0.004; p+=v; if(p>=n) p-=n; else if(p<0) p+=n; i0=p|0; f=p-i0; i1=i0+1; if(i1>=n) i1=0;
        o0[i]=c0[i0]+(c0[i1]-c0[i0])*f; o1[i]=c1[i0]+(c1[i1]-c1[i0])*f; }
      SC.pos=p; SC.vel=v; };
    try{ MUS.src.disconnect(); sp.connect(MUS.f); }catch(e){ try{ MUS.src.connect(MUS.f); }catch(e2){} try{ sp.onaudioprocess=null; }catch(e3){} return; }
    SC.sp=sp; SC.src=MUS.src; }
  // the platter: under a hand it goes where the hand goes; let go, its motor brings it back to speed
  function scHand(){ var h=SC.h, now=performance.now(), i, o=h[0];   // the speed of the hand, measured back to where it was 60 ms ago: even, and zero as soon as the hand has stood for 60 ms
    if(!h.length) return 0; for(i=h.length-1;i>=0;i--){ if(now-h[i].t>=60){ o=h[i]; break; } }
    return (SC.ang-o.a)/Math.max(0.03,(now-o.t)/1000); }
  function scStep(F,dt){ var w0=scW0();
    if(SC.skip) return;
    if(ac) SC.seen=ac.currentTime;
    if(!SC.ext){ SC.ext=1; F.cardB+=SC.rest; }                         // the card waits a little longer, so the invitation can be read
    if(SC.src&&SC.src!==MUS.src) scAudioOff();                         // a pause brought a new source: the track plays as usual until the next touch
    if(!SC.used) return;
    if(SC.down){ SC.w+=(scHand()-SC.w)*Math.min(1,dt*40); }
    else if(calm){ SC.w=0; }
    else { SC.w+=(w0-SC.w)*(1-Math.exp(-dt/SC.tau)); SC.ang+=SC.w*dt; }
    SC.tv=scRate(SC.w/w0);
    if(SC.down||F.bt-SC.lb<SC.rest) F.cardB=Math.max(F.cardB,F.bt-F.c0+1); }   // the card stays while a hand is on the record, and two bars after
  function scDown(ev){ var F=V&&V.fs, p, g, dx, dy, r; if(st!=="play"||game!==3||!scReady(F)||SC.down) return; if(ev.pointerType==="mouse"&&ev.button!==0) return;
    p=toV(ev); g=scGeo(F); dx=p.x-g.x; dy=p.y-g.y; r=Math.hypot(dx,dy); if(r>g.R||p.y>SC.floor) return;
    SC.down=1; SC.id=ev.pointerId; SC.pa=r>SC.hub?Math.atan2(dy,dx):null; SC.h=[{t:performance.now(),a:SC.ang}];
    if(!SC.used){ SC.used=1; SC.w=0; emit("scratch",{}); say("You hold the record. Drag round it to scratch."); }
    scAudioOn(); try{ cv.setPointerCapture(ev.pointerId); }catch(e){} }
  function scMove(ev){ var F=V&&V.fs, p, g, dx, dy, a, d; if(!SC.down||ev.pointerId!==SC.id||!F) return; p=toV(ev); g=scGeo(F); dx=p.x-g.x; dy=p.y-g.y;
    if(Math.hypot(dx,dy)<=SC.hub){ SC.pa=null; return; }               // at the spindle a finger has no direction
    a=Math.atan2(dy,dx); if(SC.pa!==null){ d=a-SC.pa; d=Math.atan2(Math.sin(d),Math.cos(d)); SC.ang+=d; } SC.pa=a;
    SC.h.push({t:performance.now(),a:SC.ang}); if(SC.h.length>24) SC.h.shift(); }
  function scUp(ev){ if(!SC.down||(ev&&ev.pointerId!==SC.id)) return; SC.down=0; SC.id=null; SC.pa=null; if(V&&V.fs) SC.lb=V.fs.bt; if(calm) scAudioOff(); }
  cv.addEventListener("pointerdown",scDown); cv.addEventListener("pointermove",scMove); cv.addEventListener("pointerup",scUp); cv.addEventListener("pointercancel",scUp);
  function scDraw(){ var F=V&&V.fs, a, k; if(!F||F.ph!=="card"||SC.used||!scReady(F)) return;
    k=Math.pow(1-(((F.bt%1)+1)%1),2); a=Math.max(0,Math.min(1,(F.bt-F.c0-SC.grab)/1.5));
    c.save(); c.textAlign="center"; c.globalAlpha=a*(calm?0.9:0.6+0.4*k); c.fillStyle="#ffd36b"; c.font="600 10px 'IBM Plex Mono',monospace";
    try{ c.letterSpacing="1.6px"; }catch(e){} c.fillText(SC.tip.toUpperCase(),GW/2,352); try{ c.letterSpacing="0px"; }catch(e){} c.restore(); }
  function scState(){ return {ready:scReady(V&&V.fs)?1:0,used:SC.used,down:SC.down,audio:SC.sp?1:0,ang:Math.round(SC.ang*1000)/1000,w:Math.round(SC.w*1000)/1000,
    rate:SC.sp?Math.round(SC.vel/SC.base*1000)/1000:null,pos:SC.sp?Math.round(SC.pos):null}; }
  // zone 5 keeps every line; these six take its calls and hand them on
  var fsStart322=fsStart, fsRot322=fsRot, fsStep322=fsStep, fsDraw322=fsDraw, fsState322=fsState, fsCheat322=fsCheat;
  fsStart=function(){ var had=!!(V&&V.fs); fsStart322(); if(!had&&V&&V.fs) scReset(); };
  fsRot=function(F){ var a=fsRot322(F); return F.ph==="card"?a+SC.ang:a; };
  fsStep=function(dt,t){ var F=V.fs; if(F&&F.ph==="card") scStep(F,dt); fsStep322(dt,t); };
  fsDraw=function(t,dt){ fsDraw322(t,dt); scDraw(); };
  fsState=function(){ var o=fsState322(); o.sc=scState(); return o; };
  fsCheat=function(){ var F=V.fs; if(F&&F.ph==="card"){ SC.skip=1; SC.down=0; scAudioOff(); } fsCheat322(); };
  // scratch322: end
  // ---------- test log: a short summary after every run, to copy and send back ----------
  var TL={g:0,t0:0,c:0,m:0,h:0,sup:0,bs:0,inp:{}}, TLKEY="ss-testlog";
  // AD scales how much a mistake costs (0.6 gentle … 1.25 strict). It is learned from the last runs on this device only; the tempo always stays with the track.
  var AD=1, ADKEY="ss-adapt";
  function adRuns(){ var o={}; try{ o=JSON.parse(localStorage.getItem(ADKEY)||"{}")||{}; }catch(e){} return o; }
  function adCalc(){ var r=(adRuns()[game]||[]).slice(-5); if(r.length<2){ AD=0.8; return; }   // the first two runs on a device cost less: nobody should be out after twenty seconds
    var d=r.map(function(x){ return x.d; }).sort(function(a,b){ return a-b; }), med=d[Math.floor((d.length-1)/2)];   /* item 360 (13 Dec 2026, proposed as 354): with two runs the shorter counts, so one long run does not jump AD from 0.8 to 1.25 */
    AD=med<25?0.6:med<45?0.75:med<75?0.8:med<150?1:med<240?1.12:1.25; }   /* item 370 (27 Dec 2026): short runs (45-75 s) keep AD at 0.8, never stricter than the first two runs */
  function adSave(){ var o=adRuns(), a=o[game]||[]; a.push({d:Math.round(TL.pt||0),c:TL.c,m:TL.m,h:TL.h}); o[game]=a.slice(-10); try{ localStorage.setItem(ADKEY,JSON.stringify(o)); }catch(e){} }
  function tlStart(){ TL={g:game,t0:performance.now(),pt:0,c:0,m:0,h:0,sup:0,bs:0,inp:{}}; adCalc(); SK.beat=false; SK.tgb=false; skStart(); emit("start",{run:SK.n}); }
  // ---------- stickiness: the scene changes with every return ----------
  var SKKEY="ss-sticky", SK={n:1,th:null,tw:null,mul:1,dmg:1,ps:0,t:0,last:0,best:0,goal:20,day:0,fresh:0,tag:"",beat:false};
  var SKTH=[["Original",null],["Aurora","rgba(0,255,190,0.30)"],["Sunset","rgba(255,120,40,0.34)"],["Ice","rgba(90,170,255,0.32)"],["Gold Night","rgba(255,200,60,0.30)"],["Neon Violet","rgba(150,60,255,0.34)"]];
  var SKTW=[["Double Score",2,1.15],["Chill Night",1,0.6],["Glass Heart",2.5,1.6],["Combo Rush",1,1],["Free Flow",1.25,0.85]];
  function skLoad(){ var o={}; try{ o=JSON.parse(localStorage.getItem(SKKEY)||"{}")||{}; }catch(e){} return o; }
  function skSave(o){ try{ localStorage.setItem(SKKEY,JSON.stringify(o)); }catch(e){} }
  function skDay(){ var d=new Date(); return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate(); }
  function skStart(){ var o=skLoad(), g=o[game]||{n:0,last:0,best:0,done:0,days:0,ld:0}, today=skDay();
    g.n++; SK.n=g.n; SK.last=g.last||0; SK.best=g.best||0; SK.day=today;
    if(g.ld!==today){ var y=new Date(); y.setDate(y.getDate()-1); var yk=y.getFullYear()*10000+(y.getMonth()+1)*100+y.getDate(); g.days=(g.ld===yk)?(g.days||0)+1:1; g.ld=today; g.done=0; }
    SK.days=g.days||1; SK.doneToday=!!g.done; SK.goal=20+(today%3)*10; SK.t=0; SK.ps=0; SK.fresh=0;
    var th=SKTH[(SK.n-1)%SKTH.length]; SK.th=th; SK.thC=th[1];
    SK.tw=null; SK.mul=1; SK.dmg=1;
    if(SK.n>=2&&!(game===1&&enDue())){ var tw=SKTW[(SK.n+today)%SKTW.length]; SK.tw=tw; SK.mul=tw[1]; SK.dmg=game===3?tw[2]:1; /* item 369 (20 Dec 2026): in Game 01 too a twist changes scene and score, not the damage */ AD=Math.max(0.5,Math.min(1.8,AD*SK.dmg)); /* item 330 (6 Dec 2026): in Game 02 a twist changes scene and score, not the damage; the Encore engine sets the pressure */ }
    var ms=({3:"Third visit: the scene shifts.",5:"Five runs: Regulars get new colors.",10:"Ten runs: you are part of the scene.",25:"25 runs: you know every beat.",50:"50 runs: resident."})[SK.n];
    SK.msg=ms||(SK.days>1?("Day "+SK.days+" in a row."):"");
    SK.tag=(th[0]!=="Original"?th[0]:"")+(SK.tw?(th[0]!=="Original"?" · ":"")+SK.tw[0]+(SK.mul!==1?" ×"+SK.mul:""):"");
    o[game]=g; skSave(o);
    say("Run "+SK.n+". "+(SK.tw?"Twist: "+SK.tw[0]+". ":"")+(SK.th[0]!=="Original"?"Scene: "+SK.th[0]+". ":"")+"Daily goal: "+SK.goal+" catches."+(SK.msg?" "+SK.msg:""));
  }
  function skTick(dt){ SK.t+=dt; var m=SK.mul; if(SK.tw&&SK.tw[0]==="Combo Rush") m=streak>=5?1.5:1;
    var d=score-SK.ps; if(d>0&&m!==1) score+=Math.round(d*(m-1)); SK.ps=score;
    if(SK.last>0&&!SK.beat&&score>SK.last){ SK.beat=true; fx.push({x:GW/2,y:GH*0.3,t:"PAST YOUR LAST RUN",l:1.6,col:"#F7C6DD"}); say("You passed your last run."); }   // words, not the red flash that means a hit
    if(TG>0&&!SK.tgb&&score>TG){ SK.tgb=true; fx.push({x:GW/2,y:GH*0.34,t:"CHALLENGE BEATEN",l:1.8,col:"#ffd36b"}); say("Challenge beaten."); } }
  function skDraw(){ if(st!=="play") return; c.save(); c.setTransform(S,0,0,S,0,0);
    if(SK.thC){ c.globalCompositeOperation="soft-light"; c.fillStyle=SK.thC; c.fillRect(0,0,GW,GH); c.globalCompositeOperation="source-over"; }
    c.textAlign="center"; c.font="600 10px 'IBM Plex Mono',monospace";
    if(SK.t<3.6&&(SK.tag||SK.msg)){ var a=Math.max(0,Math.min(1,SK.t/0.4,(3.6-SK.t)/0.5)); c.globalAlpha=a; c.fillStyle="#F7C6DD";
      var y=82; if(SK.tag){ c.fillText(("RUN "+SK.n+" · "+SK.tag).toUpperCase(),GW/2,y); y+=14; } if(SK.msg){ c.fillText(SK.msg.toUpperCase(),GW/2,y); } c.globalAlpha=1; }
    var ref=TG>0?TG:(SK.last>0?SK.last:0), gp=Math.min(1,TL.c/SK.goal);
    c.fillStyle="rgba(255,255,255,0.14)"; c.fillRect(0,GH-3,GW,3); c.fillStyle="#E4007C"; c.fillRect(0,GH-3,GW*gp,3);
    if(ref>0){ var rp=Math.min(1,score/ref); c.fillStyle="rgba(247,198,221,0.7)"; c.fillRect(0,GH-6,GW*rp,2); }
    c.restore(); }
  function skEnd(){ var o=skLoad(), g=o[game]||{n:SK.n,last:0,best:0,done:0,days:1,ld:SK.day}, line=[];
    var pb=score>(g.best||0); g.last=score; if(pb) g.best=score; var ok=TL.c>=SK.goal; if(ok&&!g.done){ g.done=1; line.push("Daily goal reached ✓"); } else if(!ok&&!g.done) line.push("Daily goal: "+TL.c+"/"+SK.goal+" catches");
    if(pb&&SK.best>0) line.unshift("New personal best"); else if(SK.last>0) line.unshift(score>=SK.last?"Beat your last run":"Last run: "+SK.last);
    line.push("Run "+SK.n+(SK.tag?" · "+SK.tag:"")); line.push("Next time: new scene");
    o[game]=g; skSave(o); var e=document.getElementById("acSticky"); if(!e){ var t=document.querySelector(".ac-test"); if(!t) return; e=document.createElement("p"); e.id="acSticky"; e.style.cssText="margin:6px 0;font:600 11px 'IBM Plex Mono',monospace;color:#F7C6DD;text-align:center;line-height:1.5"; t.parentNode.insertBefore(e,t); }
    e.textContent=line.join(" · "); SK.beat=false; }

  function tlInp(k){ TL.inp[k]=(TL.inp[k]||0)+1; }
  function tlAll(){ var a=[]; try{ a=JSON.parse(localStorage.getItem(TLKEY)||"[]"); }catch(e){} return a&&a.length?a:[]; }
  function tlShow(){ var box=document.getElementById("acTest"); if(!box) return;
    var nm={touch:"Finger",mouse:"Maus",pen:"Stift",key:"Tasten",deck:"Pfeilknöpfe"}, inp=Object.keys(TL.inp).map(function(k){ return nm[k]||k; }).join("+")||"keine", d=new Date();
    var line="SS-TEST | Game 0"+game+" | "+d.toLocaleDateString("de-DE")+" "+d.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})+" | Dauer "+Math.round(TL.pt||0)+" s | "+document.getElementById("acReached").textContent+" | Punkte "+score+" | gefangen "+TL.c+" | verpasst "+TL.m+" | Treffer "+TL.h+" | längste Serie "+TL.bs+(game===2?" | Icarus "+TL.sup:"")+(game===3?" | Masse "+Math.round(MS.k*100)+" %":"")+(game===2&&FD.got?fdLog():"")+" | Eingabe "+inp+" | Bild "+window.innerWidth+"x"+window.innerHeight+" | Ton "+(sndOn?"an":"aus")+" | Stufe "+AD.toFixed(2); adSave();
    var a=tlAll(); a.push(line); a=a.slice(-20); try{ localStorage.setItem(TLKEY,JSON.stringify(a)); }catch(e){}
    box.textContent=line; document.getElementById("acTestOk").textContent=a.length>1?" · "+a.length+" Läufe gespeichert":""; }
  (function(){ var b=document.getElementById("acTestCopy"); if(!b) return; b.addEventListener("click",function(){ var a=tlAll(), txt=(a.length?a:[document.getElementById("acTest").textContent]).join("\n"), ok=document.getElementById("acTestOk");
      function done(){ ok.textContent=" · kopiert ("+Math.max(1,a.length)+" Läufe)"; }
      function fb(){ var ta=document.createElement("textarea"); ta.value=txt; ta.setAttribute("readonly",""); ta.style.position="fixed"; ta.style.opacity="0"; document.body.appendChild(ta); ta.select(); try{ document.execCommand("copy"); done(); }catch(e){ ok.textContent=" · bitte den Text markieren und kopieren"; } document.body.removeChild(ta); }
      if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done,fb); else fb(); }); })();
  // ---------- game flow ----------
  function say(t){ live.textContent=t; }
  function emit(t,d){ try{ d=d||{}; d.type=t; d.game=game; document.dispatchEvent(new CustomEvent("ss:arcade",{detail:d})); }catch(e){} }   // the cabinet's record listens (arcadeplus.js)
  function show(s){ ov.hidden=(s==="play"); var pe0=document.getElementById("acPick"); if(pe0) pe0.hidden=!(s==="play"&&FD.open); if(s==="over"||s==="attract") FD.open=0; Array.prototype.forEach.call(ov.querySelectorAll(".ac-panel"),function(p){ p.hidden=p.getAttribute("data-s")!==s; }); scr.classList.toggle("playing",s==="play"); if(s==="play") fit308(); }
  /* item 308: when a game starts, the screen and the keys move into the picture (while it runs the screen holds the finger) */
  function fit308(){ try{ var dk=document.querySelector("#nArcade .ac-deck"), a=scr.getBoundingClientRect(), b=dk&&dk.offsetHeight?dk.getBoundingClientRect():a, hb=document.querySelector("header.bar"),
      top=(hb?Math.max(0,hb.getBoundingClientRect().bottom):0)+8, vh=window.innerHeight, bot=Math.max(a.bottom,b.bottom)+10, dy=0;
    if(window.innerWidth<=700||a.top<top) dy=a.top-top; else if(bot>vh) dy=Math.min(a.top-top,bot-vh);
    if(Math.abs(dy)<6) return;
    try{ window.scrollBy({top:dy,left:0,behavior:(coarse||(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches))?"auto":"smooth"}); }catch(e){ window.scrollBy(0,dy); } }catch(e){} }   /* item 314: at once on a phone */
  function startGame(){ jjWake(); JJ.clear(); JS0=JF0=JK0=0; ART.go(); tlStart(); if(game===2){ startRunner(); return; } if(game===3){ startViolin(); return; } A(); enBegin(); lvl=0; score=0; energy=100; streak=0; caught=0; items=[]; fx=[]; bx=GW/2; bv=0; tLevel=0; spawnT=0.6; beatN=0; lastSpawnB=-1; banner=2.6; bedStop(); pickTracks(); musPre(cur);
    try{ document.dispatchEvent(new CustomEvent("ss:audio",{detail:"arcade"})); }catch(e){}
    clkSet(gbpm()); st="play"; show("play"); say("Level 1, The Clinic. Theta waves."+(T().t?" Track: "+T().t+".":"")); sLevel(0); bedStart(); wake(); enJump(); }
  function nextLevel(){ lvl++; enLevel(); caught=0; tLevel=0; spawnT=0.9; beatN=0; lastSpawnB=-1; clkSet(gbpm()); banner=2.6; items=items.filter(function(it){ return it.y<GH*0.5; }); sLevel(lvl); say("Level "+(lvl+1)+", "+LV[lvl].n+". "+LV[lvl].s+"."+(T().t?" Track: "+T().t+".":""));
    bedStart(); }
  function gameOver(){ st="over"; if(game===2&&R) fdOver(); bedStop(); if(game===3&&V&&V.fsDone) fsChime(); else sOver(); show("over"); skEnd();
    var ost=[], src=game===2?curR:cur, upto=game===2?R.zone:lvl; for(var q0=0;q0<=upto;q0++){ if(src[q0]&&src[q0].t&&ost.indexOf(src[q0].t)<0) ost.push(src[q0].t); } document.getElementById("acOstT").textContent=ost.join(" · "); document.getElementById("acOst").hidden=!ost.length; document.getElementById("acFinal").textContent=String(score).padStart(6,"0");
    var reachStr=game===3?("Zone "+(lvl+1)+", "+VZ[lvl].n+" · "+V.got+" rings"):game===2?("Zone "+(R.zone+1)+", "+ZN[R.zone].n+" · "+Math.floor(R.dist/10)+" m"):(lvl===2&&EN.g>0?enReach():"Level "+(lvl+1)+", "+LV[lvl].n);
    if(game===2&&R.zone===3&&QST.stage) reachStr="Violin Chaser · violin recovered · on stage ✓";
    if(game===3&&V&&V.fsDone) reachStr="One Light-Day · quest complete ✓";   // zone 5 (zone5 block)
    document.getElementById("acReached").textContent=reachStr;
    var q=qualifies(score), form=document.getElementById("acEntry"), msg=document.getElementById("acMsg");
    msg.textContent=""; form.hidden=!q; sec.querySelector(".ac-board-over").hidden=q; sec.querySelector(".ac-again").hidden=false; drawBoards(-1);
    if(q){ var ini=document.getElementById("acIni"); ini.value=""; if(!coarse) setTimeout(function(){ try{ ini.focus({preventScroll:true}); }catch(e){} },50); }
    tlShow(); overAt=performance.now(); say("Game over. Score "+score+"."+(q?" New high score. Enter your initials.":""));
    var nx={n:0,u:"",nm:"",r:1}; if(game===2&&R.zone<3){ nx={n:ZN[R.zone+1].at-Math.floor(R.dist/10),u:"m",nm:ZN[R.zone+1].n,r:(ZN[R.zone+1].at-R.dist/10)/(ZN[R.zone+1].at-ZN[R.zone].at)}; }
    else if(game===2&&QST.active&&!QST.stage&&QST.stageDist>R.dist){ nx={n:Math.ceil((QST.stageDist-R.dist)/10),u:"m",nm:"the stage",r:(QST.stageDist-R.dist)/Math.max(1,QST.stageDist-ZN[3].at*10)}; }
    else if(game===1&&lvl<2){ nx={n:LV[lvl].goal-caught,u:"catches",nm:LV[lvl+1].n,r:1-caught/LV[lvl].goal}; }
    else if(game===1){ nx=enNext(); }
    else if(game===3&&lvl<3&&VZ[lvl].goal&&V.zc<VZ[lvl].goal){ nx={n:VZ[lvl].goal-V.zc,u:"rings",nm:lvl===2?"the golden violin":VZ[lvl+1].n,r:1-V.zc/VZ[lvl].goal}; }
    emit("over",{score:score,secs:Math.round(TL.pt||0),c:TL.c,m:TL.m,h:TL.h,streak:TL.bs,zone:upto,keys:src.slice(0,upto+1).map(function(x){ return (x&&x.k)||""; }),
      sakhalin:TL.sup,onbeat:game===2?(R.ob||0):0,found:game===2&&!!QST.found,stage:game===2&&!!QST.stage,gv:game===3&&V.gv===3,horizon:game===3&&V.bh?V.bh.tier-1:0,
      q:q,enc:(game===1?enOver():null),goal:SK.goal,run:SK.n,toNext:nx.n,unit:nx.u,nextName:nx.nm,toNextRatio:nx.r,target:TG}); }
  function pause(){ if(st!=="play") return; st="paused"; bedStop(); show("paused"); }
  function resume(){ if(st!=="paused") return; st="play"; show("play"); bedStart(); last=0; wake(); }
  function menu(){ if(st==="play"||st==="paused") return; st="attract"; show("attract"); titleView(false); drawBoards(-1); last=0; wake(); emit("menu",{}); }   // back to the three games after a run
  // ---------- update ----------
  function update(dt,t){ tLevel+=dt; if(banner>0) banner-=dt; if(shake>0) shake-=dt; if(flash>0) flash-=dt; if(demo>0) demo-=dt*3;
    var EG=lvl===2?Math.min(EN.g,8):0, EK=lvl===2?enS(EN.g).b/124:1, MAXV=(lvl===2?420+26*EG:lvl===1?360:300)*EK, dir=(keys.r?1:0)-(keys.l?1:0)+hold;   // the keys keep up with the tempo
    if(ptr!==null){ bx+=(ptr-bx)*Math.min(1,dt*16); bv=0; }
    else if(dir){ bv+=dir*2600*EK*(1+0.08*EG)*dt; bv=Math.max(-MAXV,Math.min(MAXV,bv)); } else { bv*=Math.pow(0.0009,dt); }
    bx+=bv*dt; if(bx<40){ bx=40; bv=0; } if(bx>GW-40){ bx=GW-40; bv=0; }
    if(banner<2.0) spawnStep(dt);
    var by=GH-44, half=48;
    for(var i=items.length-1;i>=0;i--){ var it=items[i], yp=it.y; it.y+=it.v*dt; if(it.sw) enSway(it,by); if(lvl===0&&it.k==="theta") it.x+=Math.sin(t*1.2+it.ph)*14*dt;
      var good=LV[lvl].good.indexOf(it.k)>=0||["theta","string","pedal","vinyl","sub"].indexOf(it.k)>=0;
      if(!it.done&&it.y>=by-10&&yp<=by+12&&Math.abs(it.x-bx)<half+(HALF[it.k]||10)*0.6){
        it.done=1; items.splice(i,1);
        if(good){ TL.c++; streak++; best=Math.max(best,streak); var pf=Math.abs(it.x-bx)<13, p=LV[lvl].pts*mult(); if(pf){ p=Math.round(p*1.25); EN.perf++; } score+=p; caught++; energy=Math.min(100,energy+(lvl===2?enS(EN.g).r:2)); demo=1; sCatch(it.k); burst(it.x,by-6,lvl===2?(it.gd?"#ffd36b":"#E4007C"):lvl===1?"#7affc8":"#ffd36b",(pf?"PERFECT +":"+")+p); enCatch(it,pf);
          if(lvl<2&&caught>=LV[lvl].goal) nextLevel(); }
        else { TL.h++; enLost(); streak=0; energy-=18*AD; if(!calm) shake=0.25; flash=0.2; sBad(); burst(it.x,by-6,"#ff3b3b","NOISE"); enBuzz(28); }
        continue; }
      if(it.y>GH+24){ items.splice(i,1); if(good){ TL.m++; enLost(); streak=0; energy-=(lvl===1?8:6)*AD; sMiss();   /* item 361 (13 Dec 2026, proposed as 355): a missed record costs 6 on the Mainstage too; The Studio stays at 8 */ } } }
    if(energy<=0&&!enEncore()){ energy=0; gameOver(); }
    enTick(dt); }
  function render(t,dt){ view(); var sx=0, sy=0; if(shake>0){ sx=(Math.random()-0.5)*6; sy=(Math.random()-0.5)*6; c.translate(sx,sy); }
    bg(t); if(st!=="attract"&&lvl===2) enBg(t);
    if(st==="attract"){ demoItems(dt,t); for(var j=0;j<items.length;j++) item(items[j],t); return; }
    for(var i=0;i<items.length;i++) item(items[i],t);
    bow(t); JJ.draw(c,S); JJ.post(c); view(1); fxDraw(dt); hud(t); beatDot(GW-14,42); bannerDraw(); enCardDraw(dt);
    if(flash>0&&(calm||!JJ.on)){ c.fillStyle="rgba(255,40,40,"+(flash*0.8).toFixed(3)+")"; c.fillRect(-10,-10,GW+20,GH+20); } }
  function demoItems(dt,t){ spawnT-=dt; if(spawnT<=0){ spawnT=rnd(0.5,0.9); spawn(Math.random()<0.2?"static":"theta",rnd(20,GW-20),rnd(30,50)); }
    for(var i=items.length-1;i>=0;i--){ var it=items[i]; it.y+=it.v*dt; it.x+=Math.sin(t+it.ph)*8*dt; if(it.y>GH+20) items.splice(i,1); } }
  function frame(now){ if(!vis||document.hidden||(st!=="play"&&st!=="attract")){ raf=0; return; } raf=requestAnimationFrame(frame);
    var dt=last?Math.min(0.05,(now-last)/1000):0.016; last=now; var t=now/1000; var jr=dt; if(st==="play") dt=JJ.step(dt); JJ.update(jr);
    if(st==="play"&&dt>0){ TL.pt+=dt; beatTick(dt); if(game===2) updateR(dt,t); else if(game===3) updateV(dt,t); else update(dt,t); skTick(dt); } if(st==="play") jjWatch();
    if(calm&&st==="attract"){ if(game===2) renderR(t,0); else if(game===3) renderV(t,0); else render(t,0); raf=0; return; }
    if(game===2) renderR(t,dt); else if(game===3) renderV(t,dt); else render(t,dt); skDraw(); pulseFx(); }
  function wake(){ if(!raf&&vis&&!document.hidden){ last=0; raf=requestAnimationFrame(frame); } }
  // ---------- input ----------
  var hold=0, visMost=false, overAt=0, TG=0;
  document.addEventListener("keydown",function(e){ if(!vis) return; var tg=e.target&&e.target.tagName; if(tg==="INPUT"||tg==="TEXTAREA") return;
    var k=e.key;
    if(st==="play") tlInp("key");
    if(st==="play"&&game===3){ if(k==="ArrowLeft"||k==="a"||k==="A"){ keys.l=1; vptr=null; e.preventDefault(); } else if(k==="ArrowRight"||k==="d"||k==="D"){ keys.r=1; vptr=null; e.preventDefault(); } else if(k==="ArrowUp"||k==="w"||k==="W"){ vk.u=1; vptr=null; e.preventDefault(); } else if(k==="ArrowDown"||k==="s"||k==="S"){ vk.d=1; vptr=null; e.preventDefault(); } else if(k==="p"||k==="P"||k==="Escape"){ pause(); } return; }
    if(st==="play"&&game===2&&FD.open){ if(k==="1"||k==="2"||k==="3"){ e.preventDefault(); fdChoose(+k-1); } else if(k===" "||k==="ArrowUp"){ e.preventDefault(); } return; }
    if(st==="play"&&game===2){ if(k===" "||k==="ArrowUp"||k==="w"||k==="W"){ e.preventDefault(); if(!e.repeat) rJump(); } else if(k==="p"||k==="P"||k==="Escape"){ pause(); } return; }
    if(st==="play"){ if(k==="ArrowLeft"||k==="a"||k==="A"){ keys.l=1; ptr=null; e.preventDefault(); } else if(k==="ArrowRight"||k==="d"||k==="D"){ keys.r=1; ptr=null; e.preventDefault(); } else if(k==="p"||k==="P"||k==="Escape"){ pause(); } }
    else if(st==="paused"&&(k==="p"||k==="P"||k===" "||k==="Enter")){ e.preventDefault(); resume(); }
    else if((st==="attract"||st==="over")&&(k==="Enter"||(k===" "&&st==="over"))&&visMost&&!e.repeat&&tg!=="BUTTON"&&tg!=="A"&&tg!=="SELECT"&&tg!=="SUMMARY"&&performance.now()-overAt>900){ e.preventDefault(); startGame(); } });   // Enter starts a game; after a run Enter or Space plays again, but not in the first second, so a last jump does not skip the score. Space never starts from the menu: it scrolls the page.
  document.addEventListener("keyup",function(e){ var k=e.key; if(k==="ArrowUp"||k==="w"||k==="W") vk.u=0; if(k==="ArrowDown"||k==="s"||k==="S") vk.d=0; if(game===2&&(k===" "||k==="ArrowUp"||k==="w"||k==="W")) rRelease(); if(k==="ArrowLeft"||k==="a"||k==="A") keys.l=0; if(k==="ArrowRight"||k==="d"||k==="D") keys.r=0; });
  function toGame(ev){ var r=cv.getBoundingClientRect(); return (ev.clientX-r.left)/r.width*GW; }
  cv.addEventListener("pointerdown",function(ev){ if(st!=="play") return; tlInp(ev.pointerType||"touch"); if(game===3){ vptr=toV(ev); try{ cv.setPointerCapture(ev.pointerId); }catch(e){} return; } if(game===2){ rJump(); try{ cv.setPointerCapture(ev.pointerId); }catch(e){} return; } ptr=toGame(ev); try{ cv.setPointerCapture(ev.pointerId); }catch(e){} });
  cv.addEventListener("pointermove",function(ev){ if(st==="play"&&game===3){ if(ev.pointerType==="mouse"||vptr!==null) vptr=toV(ev); return; } if(st!=="play"||game===2) return; if(ev.pointerType==="mouse"||ev.buttons||ptr!==null) ptr=toGame(ev); });
  cv.addEventListener("pointerup",function(ev){ if(game===3){ if(ev.pointerType!=="mouse") vptr=null; return; } if(game===2){ rRelease(); return; } if(ev.pointerType!=="mouse") ptr=null; });
  cv.addEventListener("pointerleave",function(ev){ if(ev.pointerType==="mouse"){ ptr=null; vptr=null; } });
  Array.prototype.forEach.call(sec.querySelectorAll("[data-hold]"),function(b){ var d=+b.getAttribute("data-hold");
    b.addEventListener("pointerdown",function(e){ e.preventDefault(); setTimeout(function(){ tlInp("deck"); },0); if(game===2){ if(st==="play") rJump(); else if(st!=="paused") startGame(); try{ b.setPointerCapture(e.pointerId); }catch(err){} try{ if(navigator.vibrate) navigator.vibrate(8); }catch(err){} return; }
      hold=d; ptr=null; if(st!=="play"&&st!=="paused") startGame(); try{ b.setPointerCapture(e.pointerId); }catch(err){} try{ if(navigator.vibrate) navigator.vibrate(8); }catch(err){} });
    ["pointerup","pointercancel","lostpointercapture"].forEach(function(ev){ b.addEventListener(ev,function(){ if(game===2) rRelease(); if(hold===d) hold=0; }); }); });
  Array.prototype.forEach.call(sec.querySelectorAll("[data-act]"),function(b){ b.addEventListener("click",function(){ var a=b.getAttribute("data-act");
      if(a==="menu"){ menu(); return; } if(a==="resume") resume(); else if(st==="paused") resume(); else if(st!=="play") startGame(); }); });
  sndBtn.addEventListener("click",function(){ setSnd(!sndOn); });
  (function(){ var mi=document.getElementById("acMass"), mo=document.getElementById("acMassV"); if(!mi) return;   // the hole's mass, set before the flight
    try{ var v=localStorage.getItem(MS.KEY); if(v!==null&&v!==""&&isFinite(+v)) mi.value=String(Math.max(0,Math.min(100,Math.round(+v)))); }catch(e){}
    MS.ui=function(){ var x="×"+msPay().toFixed(1); if(String(Math.round(MS.k*100))!==mi.value) mi.value=String(Math.round(MS.k*100)); if(mo) mo.textContent=x; mi.setAttribute("aria-valuetext",x); };
    msSet(+mi.value/100);
    mi.addEventListener("input",function(){ msSet(+mi.value/100); try{ localStorage.setItem(MS.KEY,String(Math.round(MS.k*100))); }catch(e){} }); })();
  // ---------- high-score entry ----------
  var ini=document.getElementById("acIni"); ini.addEventListener("input",function(){ var v=ini.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,3); if(v!==ini.value) ini.value=v; });
  document.getElementById("acEntry").addEventListener("submit",function(ev){ ev.preventDefault();
    var msg=document.getElementById("acMsg"), v=ini.value.trim(), mail=document.getElementById("acMail").value.trim();
    if(v.length<1){ msg.textContent="Three letters, like an arcade: your initials."; ini.focus(); return; }
    if(mail&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)){ msg.textContent="That email doesn't look right. Fix it, or leave it empty."; return; }
    var b=board(); b.push({i:(v+"   ").slice(0,3).trim()||"???",s:score}); b.sort(function(a,c2){ return c2.s-a.s; }); b=b.slice(0,8); saveBoard(b); if(game===3&&V&&V.fsDone) fsIni(v); if(game===1&&EN.wall) enIni(v);
    var me=-1; for(var k=0;k<b.length;k++){ if(b[k].s===score&&b[k].i===(v+"   ").slice(0,3).trim()){ me=k; break; } }
    drawBoards(me); this.hidden=true; sec.querySelector(".ac-board-over").hidden=false; sec.querySelector(".ac-again").hidden=false;
    if(mail){ var ep=window.SS_LIST_ENDPOINT;
      if(ep){ msg.textContent="Sending…"; try{ fetch(ep,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:mail,source:game===3?"golden-violin":game===2?"playa-runner":"arcade",score:score})})
          .then(function(r){ msg.textContent=r.ok?"Almost there: check your inbox to confirm the night list.":"The list could not be reached just now. Your score is on the board."; })
          .catch(function(){ msg.textContent="The list could not be reached just now. Your score is on the board."; }); }catch(e){} }
      else msg.textContent="You're on the board."; }
    else msg.textContent="You're on the board.";
    document.getElementById("acMail").value=""; say("Saved. Rank "+(me+1)+"."); });
  // attract view alternates between title and board
  var tvs=sec.querySelectorAll(".ac-title-v"), bvw=sec.querySelector(".ac-board-v"), gbtns=sec.querySelectorAll(".ac-game"), holdKeys=sec.querySelectorAll("[data-hold]");
  function titleView(showBoard){ Array.prototype.forEach.call(tvs,function(v){ v.hidden=showBoard||+v.getAttribute("data-g")!==game; }); bvw.hidden=!showBoard; if(massBox) massBox.hidden=game!==3; }
  var massBox=document.getElementById("acMassBox"); if(massBox) massBox.hidden=game!==3;   // Game 03: the mass box stays while the high scores show (Martin, 1 Dec 2026, 20:28)
  setInterval(function(){ if(st!=="attract"||!vis) return; titleView(bvw.hidden); },6000);
  function setGame(g){ if(st==="play"||st==="paused"||g===game) return; game=g; items=[]; R=null; fx=[];
    Array.prototype.forEach.call(gbtns,function(b){ b.setAttribute("aria-pressed",String(+b.getAttribute("data-game")===g)); });
    document.getElementById("acMq").textContent=g===3?"Seth Schwarz · The Quest for the Golden Violin":g===2?"Seth Schwarz · The Playa Runner":"Seth Schwarz · The Frequency Arcade";
    document.getElementById("acMqs").textContent=g===3?"Fly the violin through the golden rings. Mind the dust.":g===2?"Sunrise, white-out, deep playa. Don’t drop the vinyl.":"From clinical theta waves to the 6th continent mainstage.";
    document.getElementById("acKeys").textContent=g===3?(coarse?"Drag to fly · the golden rings count":"← → ↑ ↓ or WASD to fly · drag · P pauses"):g===2?(coarse?"Tap to jump · hold for higher · again in the air":"Space, ↑ or W to jump · hold for higher · again in the air · P pauses"):(coarse?"Drag the bow, or hold ◀ ▶ below":"← → or A D to move · drag on a phone · P pauses");
    Array.prototype.forEach.call(holdKeys,function(b){ b.textContent=g===2?"▲":(+b.getAttribute("data-hold")<0?"◀":"▶"); b.setAttribute("aria-label",g===2?"Jump":(+b.getAttribute("data-hold")<0?"Move left":"Move right")); });
    cv.setAttribute("aria-label",g===2?"Game screen: a runner with a violin, obstacles and golden vinyl on the playa":"Game screen: falling frequencies and a violin bow");
    titleView(false); drawBoards(-1); if(st!=="attract"){ st="attract"; show("attract"); } last=0; wake(); if(calm){ if(g===2) renderR(performance.now()/1000,0); else if(g===3) renderV(performance.now()/1000,0); else render(performance.now()/1000,0); } }
  Array.prototype.forEach.call(gbtns,function(b){ b.addEventListener("click",function(){ setGame(+b.getAttribute("data-game")); try{ if(navigator.vibrate) navigator.vibrate(10); }catch(e){} }); });
  // ---------- visibility ----------
  document.addEventListener("visibilitychange",function(){ if(document.hidden) pause(); else wake(); });
  if(window.IntersectionObserver) new IntersectionObserver(function(en){ vis=en[en.length-1].isIntersecting; if(!vis) pause(); else { size(); wake(); } },{threshold:0.2}).observe(scr); else vis=true;
  if(window.ResizeObserver) new ResizeObserver(function(){ size(); if(st!=="play") wake(); }).observe(cv); else window.addEventListener("resize",size);
  if(window.IntersectionObserver){ new IntersectionObserver(function(en,ob){ if(en[en.length-1].isIntersecting){ ART.go(); ob.disconnect(); } },{rootMargin:"1400px 0px"}).observe(sec);
    new IntersectionObserver(function(en){ visMost=en[en.length-1].intersectionRatio>=0.6; },{threshold:[0,0.6,1]}).observe(scr); } else { ART.go(); visMost=true; }
  if(coarse) document.getElementById("acKeys").textContent="Drag the bow, or hold ◀ ▶ below";
  drawBoards(-1); size(); show("attract"); wake(); enToday(); enArm();
  window.__ssArcade={start:startGame,menu:menu,target:function(n){ TG=Math.max(0,+n||0); return TG; },game:function(g){ if(g) setGame(g); return game; },
    state:function(){ return {st:st,game:game,lvl:lvl,enc:enState(),fs:(game===3&&V&&V.fs)?fsState():null,zone:R?R.zone:0,m:R?Math.floor(R.dist/10):0,score:score,energy:energy,streak:streak,items:items.length,
      ms:{k:MS.k,pay:msPay(),slow:Math.round(MS.S*1000)/1000,cym:Math.round(BH.cym*100)/100},bh:(game===3&&V&&V.bh)?{d:Math.round(V.bh.d*10)/10,v:Math.round((V.bh.v||V.bh.d)*10)/10,tier:V.bh.tier,tau:Math.round(V.bh.tau*100)/100,gl:!!BH.gl,q:BH.tier,w:BH.w}:null}; },
    tracks:function(){ return (game===2?curR:cur).map(function(t){ return t&&t.t; }); },
    peek:function(){ return game===3&&V?{px:V.px,py:V.py,gv:V.gv||0,zc:V.zc,rings:V.ring.map(function(r){ return [Math.round(r.x*100)/100,Math.round(r.y*100)/100,Math.round(r.z*100)/100,r.gv?2:r.gold?1:0]; })}:game===2&&R?{y:R.y,on:R.on,obs:R.obs.map(function(o){ return [o.k,Math.round(o.x),o.w,o.h]; }),vin:R.vin.map(function(v){ return [Math.round(v.x),Math.round(v.y)]; }),cars:R.cars.map(function(q){ return [Math.round(q.x),q.w,q.h]; })}
      :{bx:bx,items:items.map(function(i){ return [i.k,Math.round(i.x),Math.round(i.y)]; })}; },
    jump:rJump, release:rRelease, music:function(){ return {on:MUS.on,key:MUS.key,want:MUS.want,mode:MUS.src?"loop":MUS.el?"element":"synth",rate:MUS.rate,bpm:60/CK.spb,beat:beatPos(),lv:MUS.lv,lib:Object.keys(MUS.lib),art:Object.keys(ART.s)}; }, _mus:MUS, _load:musLoad, _run:function(){ return R; },
    cheat:function(){ if(st!=="play") return;
      if(game===2){ if(R.zone<3) R.dist=ZN[R.zone+1].at*10; }
      else if(game===3&&V.fs){ fsCheat(); } else if(game===3&&lvl===3&&V.bh){ V.bh.d=Math.min(V.bh.d,1.3); }   // zone 5 steps on; zone 4 goes to the horizon (zone5 block)
      else if(game===3){ if(lvl===2&&!V.gv){ V.zc=VZ[2].goal; V.gv=1; } else if(lvl<3){ V.zc=VZ[lvl].goal||0; vNextZone(); } }   // game 03 has its own zone counter; LV is game 01's
      else if(lvl===2){ EN.st=enS(EN.g).n*8; EN.rest=0; }
      else { caught=LV[lvl].goal||0; nextLevel(); } }, end:function(){ EN.saved=true; energy=0; },
    cym:function(v){ if(v!==undefined) MS.cs=Math.max(0,Math.min(1,+v)||0); return MS.cs; },   // the cymatics in the hole's disk: a scale on their rise, 0 off .. 1 as designed
    mass:function(v){ if(v!==undefined) msSet(v); return {k:MS.k,pay:msPay(),slow:MS.S}; }};   // the hole's mass, 0 light .. 1 heavy
})();

/* © Zschornak Entertainment · sethschwarz.com · SSDR-A440 */;window.SSDR="A440 · Zschornak Entertainment · sethschwarz.com";