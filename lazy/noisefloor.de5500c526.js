/* © Zschornak Entertainment, Martin Zschornak · sethschwarz.com · All rights reserved · SSDR-A440 */

(function(){
/* NOISE FLOOR (item 150, built 28 Nov 2026 after Martin, 00:06: "surprise me in the morning with a completely new game").
   One bow against all the noise. The bow plays by itself, on the beat; the player moves, catches the gold and
   chooses pedals. The floor is a Chladni plate; every zone rings another figure. Own code, own sounds (synth),
   every name invented, nothing loaded from elsewhere. ES5. Source: source/noisefloor/ (build.py writes the block). */
var root=document.getElementById("nf"); if(!root) return;
var $=function(i){return document.getElementById(i)};
var cv=$("nfCv"),cx=cv.getContext("2d"),W=320,H=320,DPR=1,SC=1,VR=400;
var RM=false; try{RM=window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
/* juice216b */var JJ=(function(){var n=function(){},z=function(){return 0},o={on:false,moment:n,hit:n,burst:n,bow:n,update:n,draw:n,post:n,size:n,unit:n,clear:n,sx:z,sy:z};o.wake=function(){var j,k;if(o.on||!window.SSJuice||!window.SSJuice.create)return;try{j=window.SSJuice.create(cv,{calm:RM,shakeMax:0,flash:0,halo:0,max:140});for(k in j)o[k]=j[k]}catch(e){}};o.wake();return o})(),JJT=0;
var TAU=Math.PI*2,PINK="#E4007C",GOLD="#FFD36B",COLD="#dfe8f5";
var ZLEN=90,TW=768,FL=384;
function rd(k){try{var v=localStorage.getItem(k);return v?JSON.parse(v):null}catch(e){return null}}
function wr(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function clamp(v,a,b){return v<a?a:v>b?b:v}
function rnd(a,b){return a+Math.random()*(b-a)}

// ---------- the night: eight zones of 90 seconds (chapter I, the flat plate), then chapter II behind the golden record ----------
var ZN=[
 {n:"Soundcheck",bpm:104,f:[2,3],bg:[9,5,18]},
 {n:"Doors",bpm:108,f:[3,4],bg:[5,8,22]},
 {n:"Warm-up",bpm:112,f:[2,5],bg:[14,5,20]},
 {n:"Lift-off",bpm:116,f:[4,5],bg:[4,12,20]},
 {n:"Peak Time",bpm:120,f:[3,5],bg:[20,4,18]},
 {n:"Deep Hour",bpm:122,f:[5,6],bg:[4,6,20]},
 {n:"Sunrise",bpm:124,f:[4,7],bg:[22,11,6]},
 {n:"Encore",bpm:126,f:[6,7],bg:[18,3,16]},
 {n:"Standing Wave",bpm:128,f:[5,8],bg:[6,3,15]},
 {n:"Overtones",bpm:130,f:[3,8],bg:[3,7,17]},
 {n:"Sympathetic Strings",bpm:132,f:[7,8],bg:[13,3,15]},
 {n:"Harmonic Series",bpm:134,f:[5,9],bg:[3,5,13]}];
// ---------- the noise ----------
var EN=[
 {k:"static",hp:7,sp:58,dm:8,r:11,xp:1},
 {k:"hiss",hp:6,sp:118,dm:6,r:8,xp:1},
 {k:"hum",hp:85,sp:34,dm:14,r:24,xp:6},
 {k:"crackle",hp:28,sp:50,dm:10,r:14,xp:2},
 {k:"clip",hp:34,sp:62,dm:14,r:15,xp:4},
 {k:"feedback",hp:24,sp:46,dm:12,r:12,xp:3},
 {k:"wolf",hp:2400,sp:52,dm:22,r:44,xp:60,boss:1,n:"The Wolf Tone"},
 {k:"white",hp:12000,sp:40,dm:26,r:66,xp:150,boss:1,n:"White Noise"},
 {k:"loop",hp:22000,sp:46,dm:24,r:62,xp:200,boss:1,n:"Ground Loop"}];   // chapter II, after its four figures
var MIX=[[1,0,0,0,0,0],[.85,.15,0,0,0,0],[.62,.14,.08,.16,0,0],[.53,.14,.1,.16,.07,0],[.42,.12,.12,.14,.1,.1],
 [.34,.12,.14,.14,.13,.13],[.28,.1,.16,.16,.15,.15],[.22,.1,.18,.16,.17,.17],[.2,.1,.18,.16,.18,.18]];
var RATE=[1.5,2.6,3.8,4.8,6,7.8,10,12,13,13];

// ---------- pedals (a:1) and gear. d = one sentence per level ----------
var IT={
 bow:{a:1,n:"Bow",mx:6,ic:'<path d="M4 20L20 4"/><path d="M4 20l4 0M20 4l0 4"/><circle cx="8" cy="16" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="16" cy="8" r="1" fill="currentColor"/>',
  d:["Plays one note at the nearest noise, on every beat.","Two notes at once. In the music: double stops.","Stronger notes that pass through one piece of noise.","Plays on every half beat.","Three notes at once.","Double stops: the strongest notes, through two pieces of noise."]},
 echo:{a:1,n:"Delay",mx:5,ic:'<circle cx="12" cy="12" r="2.4"/><circle cx="12" cy="12" r="6" opacity=".7"/><circle cx="12" cy="12" r="9.6" opacity=".4"/>',
  d:["Leaves an echo where you stand. It pulses three times, on the beat. In the music: your notes echo.","Wider echoes, a little stronger.","Four pulses.","An echo on every beat.","Five pulses, wider and stronger."]},
 rev:{a:1,n:"Reverb",mx:5,ic:'<circle cx="12" cy="12" r="1.6" fill="currentColor"/><path d="M7.5 7.5a6.4 6.4 0 0 0 0 9M16.5 7.5a6.4 6.4 0 0 1 0 9M4.6 4.6a10.5 10.5 0 0 0 0 14.8M19.4 4.6a10.5 10.5 0 0 1 0 14.8"/>',
  d:["Once a bar a wave rolls out from you and pushes the noise back. In the music: a room opens.","A wider, stronger wave.","Wider and stronger again.","A wave every two beats.","The big room: the widest, hardest wave."]},
 loop:{a:1,n:"Looper",mx:5,ic:'<path d="M12 4a8 8 0 1 0 8 8"/><path d="M12 1.5l3 2.5-3 2.5"/><circle cx="20" cy="12" r="1.6" fill="currentColor"/>',
  d:["Two notes circle you, once a bar. In the music: a riff that comes round every bar.","Three notes.","A wider circle that hits harder.","Four notes.","Five notes, wider and harder."]},
 oct:{a:1,n:"Octaver",mx:5,ic:'<path d="M5 5l7 6 7-6M5 12.500l7 6 7-6"/>',
  d:["A bass wave on the one. It hits hard and slows what it hits. In the music: your notes an octave lower, and a sub bass.","A wider, heavier wave.","Wider and heavier again.","A wave on the one and on the three.","The sub: a full circle of bass."]},
 arp:{a:1,n:"Arpeggiator",mx:5,ic:'<circle cx="5" cy="18" r="1.7" fill="currentColor"/><circle cx="10" cy="13.5" r="1.7" fill="currentColor"/><circle cx="15" cy="9" r="1.7" fill="currentColor"/><circle cx="20" cy="4.5" r="1.7" fill="currentColor"/><path d="M5 18L20 4.5" opacity=".4"/>',
  d:["Sprays notes in a turning spiral, on every eighth. In the music: an arpeggio runs up and down.","Two arms.","Sixteenth notes.","Three arms, stronger notes.","Four arms."]},
 led:{a:1,n:"LED Bow",mx:5,ic:'<path d="M3 21L21 3" opacity=".4"/><circle cx="5" cy="19" r="1.3" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.3" fill="currentColor"/><circle cx="19" cy="5" r="1.3" fill="currentColor"/>',
  d:["A long bow of light sweeps around you like a clock hand. In the music: the chords sweep open and shut.","A longer bow.","Longer and brighter.","Two bows, one opposite the other.","The longest, brightest bows."]},
 res:{a:1,n:"Resonance",mx:5,ic:'<rect x="3.5" y="3.5" width="17" height="17"/><path d="M3.5 12c4-4 13 4 17 0M12 3.5c-4 4 4 13 0 17"/>',
  d:["Every two bars the plate rings. Noise standing on a line of sand takes the hit. In the music: bells and one long singing tone.","A stronger ring, wider lines.","The plate rings every bar.","Stronger, wider lines.","The plate rings every two beats."]},
 trem:{a:1,n:"Tremolo",mx:5,ic:'<path d="M2 12c1.7-7 3.3-7 5 0s3.3 7 5 0 3.3-7 5 0 3.3 7 5 0"/>',
  d:["A fast shiver around you wears down anything close. In the music: the chords shiver in time.","A wider shiver.","Wider and stronger.","Twice as fast.","The widest, strongest shiver."]},
 rosin:{n:"Rosin",mx:5,ic:'<rect x="5" y="7" width="14" height="10" rx="2"/><path d="M8 12h8"/>',d:"+12% damage."},
 metro:{n:"Metronome",mx:5,ic:'<path d="M8 21L10.5 3h3L16 21z"/><path d="M12 17L16.5 6"/>',d:"+3% tempo. Everything you own plays faster."},
 pick:{n:"Pickup",mx:5,ic:'<path d="M6 4v8a6 6 0 0 0 12 0V4"/><path d="M4 4h4M16 4h4"/>',d:"Gold flies to you from 35% further away."},
 strings:{n:"Fresh Strings",mx:5,ic:'<path d="M6 3v18M10 3v18M14 3v18M18 3v18"/>',d:"+20 headroom, and 20 back right now."},
 heart:{n:"Sweat Heartz",mx:5,ic:'<path d="M12 20s-7-4.6-7-9.6A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.4c0 5-7 9.6-7 9.6z"/>',d:"Headroom comes back by itself, slowly, all the time."},
 lim:{n:"Limiter",mx:5,ic:'<path d="M2 16c2 0 3-8 5-8h3c2 0 3 8 5 8h0c1.500 0 2.500-8 4.500-8H22"/><path d="M2 5h20" opacity=".5"/>',d:"Noise takes 8% less headroom."},
 shoes:{n:"Dancing Shoes",mx:5,ic:'<path d="M3 17h18v-2c0-2-3-2-5-3l-3-4-4 1v4H3z"/>',d:"+7% speed."},
 tuner:{n:"Tuner",mx:5,ic:'<path d="M3 17a9 9 0 0 1 18 0"/><path d="M12 17l4-8"/><circle cx="12" cy="17" r="1.2" fill="currentColor"/>',d:"+7% chance of a perfect note, worth more than double."},
 amp:{n:"Amp",mx:5,ic:'<rect x="4" y="3.5" width="16" height="17" rx="1.500"/><circle cx="12" cy="13" r="4.200"/><circle cx="12" cy="6.800" r=".9" fill="currentColor"/>',d:"Everything you play reaches 9% wider."}
};
var STARTS=[{id:"bow",z:0},{id:"loop",z:3},{id:"arp",z:5},{id:"res",z:7}];

// ---------- state ----------
var S=null,best=rd("ss-noisefloor-best"),unl=rd("ss-noisefloor-unlock")||{z:0},startId="bow";
// texts in the visitor's language: the site's language switcher (window.ssLang.t, since item 150) looks each English
// text up; names (the game, zones, bosses, pedals and gear) stay English on purpose, like the site's other game names
function T(s){var L=window.ssLang,t=s;try{if(L&&L.t)t=L.t(s)}catch(e){}return t||s}
function TX(s,x){return T(s).split("{x}").join(x)}
var G_QC=1;   // enemy cap factor (phones get fewer)
function need(L){return Math.floor(5+4*L+.35*L*L)}
function recalc(){
 var o=S.own,s=S.st,m;
 s.dmg=1+.12*(o.rosin||0); s.tempo=1+.03*(o.metro||0); s.pick=62*(1+.35*(o.pick||0)); s.regen=.35*(o.heart||0);
 s.arm=1-.08*(o.lim||0); s.spd=152*(1+.07*(o.shoes||0)); s.crit=.03+.07*(o.tuner||0); s.area=1+.09*(o.amp||0);
 m=100+20*(o.strings||0); if(m>S.p.mhp)S.p.hp+=m-S.p.mhp; S.p.mhp=m;
}
function give(id){
 if(id==="heal"){S.p.hp=Math.min(S.p.mhp,S.p.hp+30);return}
 var it=IT[id]; if(!S.own[id]){S.own[id]=1;(it.a?S.act:S.pas).push(id)}else S.own[id]++; recalc();
}
function options(){
 var pool=[],id,it,l,i,j,t;
 for(id in IT){it=IT[id];l=S.own[id]||0;if(l>=it.mx)continue;if(!l&&(it.a?S.act.length>=5:S.pas.length>=5))continue;pool.push(id)}
 for(i=pool.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=pool[i];pool[i]=pool[j];pool[j]=t}
 if(!pool.length)return ["heal"];
 if(S.lvl<=4){t=[];for(i=0;i<pool.length;i++)if(IT[pool[i]].a)t.push(pool[i]);if(t.length>=3)pool=t}
 return pool.slice(0,3);
}
function reset(sid){
 S={mode:"play",t:0,bt:0,step:-1,zone:-1,ix:0,iy:0,
  p:{x:0,y:0,r:10,hp:100,mhp:100,inv:0,aim:-.6,mx:1,my:0,kick:0},
  lvl:1,xp:0,need:need(1),kills:0,own:{},act:[],pas:[],st:{},
  en:[],bl:[],pk:[],fx:[],pt:[],eb:[],ec:[],wv:[],
  shake:0,hurt:0,resF:0,tremF:0,lvF:0,ringId:0,eid:0,arpA:0,
  spawnAcc:0,nextElite:40,nextWave:55,amb:-1,boss:null,bossDone:{},won:false,after:false,
  rer:2,pend:0,stomp:0,opts:null,pkS:0,pkC:0,pkT:0,klS:0,ban:"",banT:0,moved:false,brk:false,zf:0,dps:0,
  hw:[0,0,0,0,0,0,0,0,0,0,0,0],hd:[0,0,0,0,0,0,0,0,0,0,0,0],riff:[0,2,1,3,2].sort(function(){return Math.random()-.5}),arpN:0,padNow:0,
  ch:1,morph:0,pass:0,passT:0,passS:0,tune:false,tuneT:-9,nextDrop:0,dropSeen:0,landS:0,flash:0,c2n:0,prepN:-1};
 if(typeof auDry==="function")auDry();
 give(sid||"bow"); enterZone(0);
}

// ---------- sound: everything is synthesised here and lands on the beat ----------
// Since 28 Nov (Martin: "add musically as well when the effects come"): every pedal changes the music itself.
// Delay = a real echo on the notes, Reverb = a room, Octaver = the notes an octave lower and a sub bass,
// Arpeggiator = an arpeggio line, Looper = a riff that repeats, LED Bow = a filter sweep on the chords and glass notes,
// Tremolo = a gate on the chords, Resonance = bells and a singing tone, Bow levels = double stops.
// Chapter II plays a minor third higher (AU.tr).
var AU={ac:null,on:false,mute:false,m:null,mus:null,lp:null,sfx:null,nz:null,t0:null,tr:0,trOn:0,ledOn:0,padCur:null};
try{AU.mute=localStorage.getItem("ss-noisefloor-mute")==="1"}catch(e){}
function auGraph(ac){
 var comp=ac.createDynamicsCompressor(),n=ac.sampleRate,b,d,i,len;AU.ac=ac;
 AU.m=ac.createGain();AU.m.gain.value=AU.mute?0:.7;comp.threshold.value=-17;comp.ratio.value=10;comp.knee.value=8;comp.attack.value=.002;comp.release.value=.12;AU.m.connect(comp);comp.connect(ac.destination);
 AU.lp=ac.createBiquadFilter();AU.lp.type="lowpass";AU.lp.frequency.value=18000;AU.lp.Q.value=.7;AU.lp.connect(AU.m);
 AU.mus=ac.createGain();AU.mus.gain.value=.9;AU.mus.connect(AU.lp);
 AU.sfx=ac.createGain();AU.sfx.gain.value=.9;AU.sfx.connect(AU.m);
 AU.padF=ac.createBiquadFilter();AU.padF.type="lowpass";AU.padF.frequency.value=650;AU.padF.Q.value=1;AU.padG=ac.createGain();AU.padF.connect(AU.padG);AU.padG.connect(AU.mus);
 AU.lead=ac.createGain();AU.lead.connect(AU.mus);
 AU.dlS=ac.createGain();AU.dlS.gain.value=0;AU.dl=ac.createDelay(1.5);AU.dl.delayTime.value=.42;AU.dlF=ac.createBiquadFilter();AU.dlF.type="lowpass";AU.dlF.frequency.value=2600;
 AU.dlFb=ac.createGain();AU.dlFb.gain.value=0;AU.lead.connect(AU.dlS);AU.dlS.connect(AU.dl);AU.dl.connect(AU.dlF);AU.dlF.connect(AU.mus);AU.dlF.connect(AU.dlFb);AU.dlFb.connect(AU.dl);
 AU.rvS=ac.createGain();AU.rvS.gain.value=.03;AU.rv=ac.createConvolver();len=Math.floor(n*2);b=ac.createBuffer(1,len,n);d=b.getChannelData(0);
 for(i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.8);AU.rv.buffer=b;AU.lead.connect(AU.rvS);AU.rvS.connect(AU.rv);AU.rv.connect(AU.mus);
 b=ac.createBuffer(1,n,n);d=b.getChannelData(0);for(i=0;i<n;i++)d[i]=Math.random()*2-1;AU.nz=b;AU.trOn=AU.ledOn=0;AU.padCur=null;
}
function auInit(){
 if(AU.ac){try{if(AU.ac.state==="suspended")AU.ac.resume()}catch(e){}AU.on=!AU.mute;return}
 var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 try{auGraph(new AC());AU.on=!AU.mute;try{if(AU.ac.state==="suspended")AU.ac.resume()}catch(e){}}catch(e){AU.ac=null;AU.on=false}
}
function auMute(m){AU.mute=m;try{localStorage.setItem("ss-noisefloor-mute",m?"1":"0")}catch(e){}
 if(AU.ac){AU.m.gain.setTargetAtTime(m?0:.7,AU.ac.currentTime,.03);AU.on=!m}}
function auHold(h){if(!AU.ac)return;try{if(h)AU.ac.suspend();else AU.ac.resume()}catch(e){}}
// a new set starts dry: no echo, no gate, no sweep left over from the last board
function auDry(){
 if(!AU.ac||!AU.padG)return;var t=AU.ac.currentTime;
 try{AU.padG.gain.cancelScheduledValues(t);AU.padG.gain.setTargetAtTime(1,t,.05);AU.padF.Q.setTargetAtTime(1,t,.05);AU.dlS.gain.setTargetAtTime(0,t,.05);AU.dlFb.gain.setTargetAtTime(0,t,.05);AU.rvS.gain.setTargetAtTime(.03,t,.05);
  if(AU.padCur){AU.padCur.gain.cancelScheduledValues(t);AU.padCur.gain.setTargetAtTime(0,t,.08);AU.padCur=null}}catch(e){}
 AU.trOn=AU.ledOn=0;
}
function auTone(){
 if(!AU.on||!S)return;var f=18000,r=S.p.hp/S.p.mhp,t=AU.ac.currentTime,o=S.own,L,sd=60/(ZN[S.zone].bpm*S.st.tempo)/4;
 if(S.mode==="choose"||S.mode==="over")f=620;else if(r<.35)f=600+9000*r;
 try{AU.lp.frequency.setTargetAtTime(f,t,.12);
  L=o.echo||0;AU.dlS.gain.setTargetAtTime(L?.2+.06*L:0,t,.1);AU.dlFb.gain.setTargetAtTime(L?.26+.055*L:0,t,.1);AU.dl.delayTime.setTargetAtTime(sd*3,t,.25);
  L=o.rev||0;AU.rvS.gain.setTargetAtTime(L?.16+.07*L:.03,t,.1);}catch(e){}
}
function at(){return AU.t0!=null?AU.t0:AU.ac.currentTime+.05}
function mf(m){return 440*Math.pow(2,(m-69+AU.tr)/12)}
function env(g,t,a,pk,d){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(pk,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
function osc(type,f,t,a,pk,d,dest,f2){var ac=AU.ac,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);
 if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+a+d);env(g,t,a,pk,d);o.connect(g);g.connect(dest||AU.mus);o.start(t);o.stop(t+a+d+.05)}
function nzz(t,a,pk,d,type,f,q,dest,f2){var ac=AU.ac,s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=AU.nz;s.loop=true;
 fl.type=type;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+a+d);fl.Q.value=q||.8;env(g,t,a,pk,d);
 s.connect(fl);fl.connect(g);g.connect(dest||AU.mus);s.start(t,Math.random()*.9);s.stop(t+a+d+.05)}
function kick(t){osc("sine",150,t,.002,.95,.26,null,42)}
function hat(t,v,open){nzz(t,.001,v,open?.16:.035,"highpass",8000,.7)}
function clap(t){nzz(t,.001,.26,.1,"bandpass",1700,.9);nzz(t+.014,.001,.18,.08,"bandpass",1500,.9)}
function bass(t,f,d,v){var ac=AU.ac,o=ac.createOscillator(),fl=ac.createBiquadFilter(),g=ac.createGain();o.type="sawtooth";o.frequency.value=f;
 fl.type="lowpass";fl.frequency.setValueAtTime(1100,t);fl.frequency.exponentialRampToValueAtTime(190,t+d);fl.Q.value=4;env(g,t,.004,v||.3,d);
 o.connect(fl);fl.connect(g);g.connect(AU.mus);o.start(t);o.stop(t+d+.06);osc("sine",f/2,t,.004,v||.3,d)}
function pad(t,ns,d){var ac=AU.ac,g=ac.createGain(),i,o;
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.045,t+d*.25);g.gain.setValueAtTime(.045,t+d*.8);g.gain.linearRampToValueAtTime(.0001,t+d+.3);g.connect(AU.padF);AU.padCur=g;
 for(i=0;i<ns.length*2;i++){o=ac.createOscillator();o.type="sawtooth";o.frequency.value=mf(ns[i>>1])*(i&1?1.006:.994);o.connect(g);o.start(t);o.stop(t+d+.35)}}
function pluck(t,f,v,type,dc){var ac=AU.ac,o=ac.createOscillator(),fl=ac.createBiquadFilter(),g=ac.createGain();o.type=type||"sawtooth";o.frequency.value=f;
 fl.type="lowpass";fl.frequency.setValueAtTime(Math.min(9000,f*7),t);fl.frequency.exponentialRampToValueAtTime(Math.max(120,f*2.5),t+.18);env(g,t,.004,v,dc||.22);
 o.connect(fl);fl.connect(g);g.connect(AU.lead);o.start(t);o.stop(t+(dc||.22)+.08)}
function bell(t,f,v,d,dest){osc("sine",f,t,.003,v,d,dest);osc("sine",f*2.76,t,.003,v*.35,d*.6,dest);osc("sine",f*5.4,t,.003,v*.15,d*.3,dest)}
// harmony: A minor, F, C, G, two bars each. b = bass, p = pad, l = notes the pedals may play
var CH=[{b:33,p:[57,60,64],l:[69,72,76,79]},{b:29,p:[53,57,60],l:[69,72,77,81]},{b:36,p:[55,60,64],l:[67,72,76,79]},{b:31,p:[55,59,62],l:[67,71,74,79]}];
var MOT=[0,2,1,3,2,0,3,1],PENT=[72,74,76,79,81,84,86,88,91,93,96,98],ARU=[0,1,2,3,4,5,6,7,6,5,4,3,2,1];
function chord(s){return CH[Math.floor(s/32)%4]}
function music(s){
 if(!AU.on||!S)return;
 var z=S.zone,pos=s%16,sd=60/(ZN[z].bpm*S.st.tempo)/4,t=at(),c=chord(s),o=S.own,left,L,n,i,base=620+110*Math.min(z,9);
 AU.tr=S.ch===2?3:0;
 try{
 if(s%32===0||S.padNow){S.padNow=0;pad(t,c.p,sd*(32-s%32))}
 // Tremolo: the chords are cut into eighths, later sixteenths
 if((L=o.trem)){AU.trOn=1;if(L>=4||s%2===0){AU.padG.gain.cancelScheduledValues(t);AU.padG.gain.setValueAtTime(1.25,t);AU.padG.gain.setTargetAtTime(Math.max(.05,.6-.11*L),t+sd*(L>=4?.45:1),.012)}}
 else if(AU.trOn){AU.trOn=0;AU.padG.gain.cancelScheduledValues(t);AU.padG.gain.setTargetAtTime(1,t,.05)}
 // LED Bow: the chords' filter sweeps round with the bow, once in two bars, and glass notes fall where it passes
 if((L=o.led)){AU.ledOn=1;AU.padF.Q.setTargetAtTime(5,t,.1);AU.padF.frequency.setTargetAtTime(base*(1.7+1.35*Math.sin(s/32*TAU)),t,.04);
  if(s%(L>=4?4:8)===0)bell(t,mf(c.l[(s>>2)%4]+24),.022+.004*L,.5,AU.lead)}
 else{if(AU.ledOn){AU.ledOn=0;AU.padF.Q.setTargetAtTime(1,t,.1)}if(pos===0)AU.padF.frequency.setTargetAtTime(base,t,.1)}
 // Looper: a riff of as many notes as circle the player, the same every bar
 if((L=o.loop)){n=LOP.n[L-1];for(i=0;i<n;i++)if(Math.floor(i*16/n)===pos)osc("triangle",mf(c.l[S.riff[i]]-(i%2?0:12)),t,.004,.075,.3,AU.lead)}
 // the passage through the golden record: no drums, a long rise
 if(S.pass){if(!S.passS){S.passS=1;nzz(t,3.4,.11,.5,"bandpass",300,2.5,null,9000)}hat(t,.03+.14*Math.min(1,S.passT/3.4));return}
 if(S.brk){
  left=(z+1)*ZLEN-S.t;
  if(!S.brkS){S.brkS=1;nzz(t,5.2,.1,.5,"bandpass",350,2.5,null,7000)}
  hat(t,.03+.16*(1-left/6));if(left<1.6)clap(t);
  return;
 }
 S.brkS=0;
 if(pos%4===0)kick(t);
 if(pos%4===2)hat(t,z>=1?.2:.09,z>=3&&pos===14);
 if(z>=4&&pos%2===1)hat(t,.07);
 if(z>=3&&(pos===4||pos===12))clap(t);
 if(z>=2&&pos%4===2)bass(t,mf(c.b+12),sd*1.7);
 if(z>=5&&pos===11)bass(t,mf(c.b+24),sd*.9);
 if(z>=6&&pos%4===0)osc("sine",mf(c.l[(s>>2)%4]+12),t,.004,.02,.3);
 }catch(e){}
}
function snd(k,a,b){
 if(!AU.on)return;
 var t=at(),c=chord(S?S.step:0),o=S?S.own:{},i,f,L;
 try{
 if(k==="bow"){i=MOT[(a>>1)%8]%4;f=mf(c.l[i]);L=o.bow||1;pluck(t,f,.17);
  if(L>=2)pluck(t,mf(c.l[(i+2)%4]),.08);if(L>=5)pluck(t,mf(c.l[(i+1)%4]+12),.05);
  if((L=o.oct)){pluck(t,f/2,.12);if(L>=3)pluck(t,f/4,.09)}}
 else if(k==="arp"){L=o.arp||1;S.arpN=(S.arpN||0)+1;i=ARU[S.arpN%14];pluck(t,mf(c.l[i%4]+(i>3?12:0)+12),.05+.008*L,"square",.12)}
 else if(k==="echo")osc("sine",mf(c.l[2]+12),t,.002,.06*a,.16,AU.lead);
 else if(k==="rev"){bell(t,mf(c.l[1]-12),.08,1.1,AU.lead);nzz(t,.05,.045,.5,"bandpass",1200,.6)}
 else if(k==="oct"){osc("sine",mf(c.b+24),t,.004,.5,.34,null,mf(c.b));nzz(t,.002,.1,.12,"lowpass",300,.7);bass(t+.02,mf(c.b+12),.5,.2)}
 else if(k==="res"){bell(t,mf(c.l[0]),.11,1.8,AU.lead);bell(t,mf(c.l[2]+12),.05,1.3,AU.lead);osc("sine",mf(c.b+36),t,.5,.03,2.6,AU.lead)}
 else if(k==="pk")osc("sine",mf(PENT[Math.min(11,a)]),t,.002,.045,.09,AU.sfx);
 else if(k==="kl")nzz(t,.001,Math.min(.085,.022*a),.03,"highpass",5000,.7);
 else if(k==="hurt"){nzz(t,.002,.38,.18,"lowpass",500,.7,AU.sfx);osc("sawtooth",110,t,.002,.2,.2,AU.sfx,50)}
 else if(k==="lvl")for(i=0;i<4;i++)bell(t+i*.07,mf(c.l[i]+12),.07,.5,AU.sfx);
 else if(k==="pick")for(i=0;i<3;i++)pluck(t,mf(c.p[i]+12),.09);
 else if(k==="stomp")for(i=0;i<5;i++)bell(t+i*.06,mf(PENT[i*2]),.07,.5,AU.sfx);
 else if(k==="heart")bell(t,mf(88),.07,.5,AU.sfx);
 else if(k==="zone"){nzz(t,.002,.26,1.3,"highpass",5000,.6);osc("sine",120,t,.004,.6,.7,null,35)}
 else if(k==="elite")osc("sawtooth",73,t,.05,.14,.7,null,52);
 else if(k==="over"){osc("sawtooth",220,t,.01,.22,1.3,AU.sfx,36);nzz(t,.01,.16,1.2,"lowpass",2500,.7,AU.sfx,120)}
 else if(k==="win")for(i=0;i<6;i++)bell(t+i*.11,mf([72,76,79,84,88,91][i]),.09,1.4,AU.sfx);
 else if(k==="gold")for(i=0;i<8;i++)bell(t+i*.4,mf([57,64,69,72,76,81,84,88][i]),.085,2.4,AU.lead);
 else if(k==="tune")bell(t,mf(c.l[0]+24),.028,.45,AU.lead);
 else if(k==="fall")nzz(t,.3,.05,.7,"bandpass",2600,3,AU.sfx,500);
 else if(k==="land"){osc("sine",95,t,.003,.36,.22,AU.sfx,42);nzz(t,.002,.12,.1,"lowpass",900,.7,AU.sfx)}
 else if(k==="ui")osc("sine",660,t,.002,.05,.06,AU.sfx);
 }catch(e){}
}

// ---------- the world ----------
// chapter II starts its own curve: C2H = how tough the noise is (start, seconds per step), C2R = how much comes (per second, plus per minute)
var C2H=[14,20],C2R=[3.5,1.5],C2D=[1.3,420],C2M=[[.52,.14,.12,.16,.02,.04],[.42,.12,.14,.17,.06,.09],[.28,.1,.18,.16,.13,.15]];
var GC=80,GN=36,GH=18,grid=[],PCAP=260;(function(){for(var i=0;i<GN*GN;i++)grid.push([])})();
function gridBuild(){
 var i,e,a,b,px=S.p.x,py=S.p.y;for(i=0;i<grid.length;i++)grid[i].length=0;
 for(i=0;i<S.en.length;i++){e=S.en[i];if(e.dead||e.st===7)continue;a=Math.floor((e.x-px)/GC)+GH;b=Math.floor((e.y-py)/GC)+GH;if(a>=0&&a<GN&&b>=0&&b<GN)grid[a+b*GN].push(e)}
}
function near(x,y,r,fn){
 var px=S.p.x,py=S.p.y,x0=Math.max(0,Math.floor((x-r-px)/GC)+GH),x1=Math.min(GN-1,Math.floor((x+r-px)/GC)+GH),
  y0=Math.max(0,Math.floor((y-r-py)/GC)+GH),y1=Math.min(GN-1,Math.floor((y+r-py)/GC)+GH),a,b,c,j;
 for(b=y0;b<=y1;b++)for(a=x0;a<=x1;a++){c=grid[a+b*GN];for(j=0;j<c.length;j++)if(!c[j].dead)fn(c[j])}
}
// the Chladni figure of the zone: sand lies where this is near zero
function fig(x,y){var u=x*Math.PI/FL,v=y*Math.PI/FL;return FIG.k>=1?F2(FIG.b,u,v):FIG.k*F2(FIG.b,u,v)+(1-FIG.k)*F2(FIG.a,u,v)}
function banner(a,b){S.ban=a;S.banS=b||"";S.banT=3.2;S.banN=(S.banN||0)+1}
function spawnPos(x){var a=rnd(0,TAU),R=VR+60+(x||0);return [S.p.x+Math.cos(a)*R,S.p.y+Math.sin(a)*R]}
function spawn(k,x,y,el){
 var d=EN[k],hs=d.boss?1:S.ch===2?C2H[0]+(S.t-S.afterT)/C2H[1]+(S.t-S.afterT>420?3*Math.pow((S.t-S.afterT-420)/60,2):0):1+S.t/130+Math.pow(S.t/285,3),
  e={k:k,x:x,y:y,kx:0,ky:0,r:d.r*(el?1.5:1),hp:d.hp*hs*(el?7:1),sp:d.sp,dm:d.dm*(S.ch===2?C2D[0]+(S.t-S.afterT)/C2D[1]:1+S.t/700)*(el?1.3:1),xp:d.xp*(el?6:1),el:el?1:0,
   fl:0,t:0,st:0,tt:0,ax:0,ay:0,oh:-9,lh:-9,rg:0,slow:0,id:++S.eid,dead:false,boss:d.boss||0};
 e.mhp=e.hp;S.en.push(e);return e;
}
function pickType(z){var t2=S.t-S.afterT,m=S.ch===2?C2M[t2<60?0:t2<180?1:2]:MIX[z>8?8:z],r=Math.random(),i;for(i=0;i<m.length;i++){r-=m[i];if(r<=0)return i}return 0}
function burst(n){var i,c;for(i=0;i<n;i++){c=spawnPos(rnd(0,80));spawn(pickType(S.zone),c[0],c[1])}}
function hissWave(n){
 var a=rnd(0,TAU),dx=Math.cos(a),dy=Math.sin(a),R=VR+80,i,e,o;
 for(i=0;i<n;i++){o=(i-(n-1)/2)*30;e=spawn(1,S.p.x-dx*R-dy*o,S.p.y-dy*R+dx*o);e.st=9;e.ax=dx*165;e.ay=dy*165;e.tt=(2*R+240)/165}
}
function ambush(n){var i,a,R=Math.min(VR*.72,340);for(i=0;i<n;i++){a=i/n*TAU;spawn(0,S.p.x+Math.cos(a)*R,S.p.y+Math.sin(a)*R)}}
function spawnBoss(k){var c=spawnPos(40),e=spawn(k,c[0],c[1]);S.boss=e;banner(EN[k].n,T("Boss"));snd("elite");return e}
function enterZone(z){
 var first=S.zone<0;S.zone=z;S.zf=first?0:1;recalc();
 if(!first){snd("zone");if(!RM)S.shake=10;JJ.moment("drop",W/2,H*.4);burst(z>=8?(S.c2n?18:6):10+4*z)}
 if(z<8)banner(TX("Zone {x}/8",z+1)+" · "+ZN[z].n,ZN[z].bpm+" BPM");
 else banner(T("Chapter II")+" · "+ZN[z].n,S.c2n++?ZN[z].bpm+" BPM":T("On the sand you are in tune: +30%, and headroom returns"));
 if(typeof tileFor==="function")tileFor(z);
 if(z===4&&!S.bossDone.wolf)spawnBoss(6);
}
function director(dt){
 var z=S.zone,zt=S.after?(S.t-S.afterT)%ZLEN:S.t-z*ZLEN,brk=!S.after&&z<7&&zt>ZLEN-6,rate,cap=(170+16*Math.min(z,8))*G_QC,k,c,e,i,n,a,R,p=S.p;
 if(S.after&&zt>ZLEN-6&&S.prepN!==(n=Math.floor((S.t-S.afterT)/ZLEN))&&typeof prepTile==="function"){S.prepN=n;prepTile(8+(n+1)%4)}
 if(brk&&!S.brk&&typeof prepTile==="function")prepTile(z+1);
 S.brk=brk;if(brk)return;
 rate=S.after?Math.min(14,C2R[0]+(S.t-S.afterT)/60*C2R[1]):RATE[z]+(RATE[z+1]-RATE[z])*Math.min(1,zt/ZLEN);if(S.boss)rate*=.45;
 S.spawnAcc+=rate*dt;
 while(S.spawnAcc>=1){S.spawnAcc--;if(S.en.length<cap){c=spawnPos();spawn(pickType(z),c[0],c[1])}}
 if(S.t>=S.nextElite&&!S.boss){S.nextElite=S.t+50;k=[0,0,2,3,4,5][Math.min(5,Math.floor(Math.random()*(z+1)))];c=spawnPos();spawn(k,c[0],c[1],1);banner(T("Loud noise"),T("It carries a stomp box"));snd("elite")}
 if(z>=1&&S.t>=S.nextWave){S.nextWave=S.t+24;hissWave(S.ch===2?Math.min(26,12+Math.floor((S.t-S.afterT)/25)):10+2*z)}
 // chapter II: overtones fall from above. A ring on the plate shows where; the first lands where you stand
 if(S.ch===2&&S.t>=S.nextDrop){S.nextDrop=S.t+9;n=Math.min(8,3+Math.floor((S.t-S.afterT)/50));
  for(i=0;i<n;i++){if(i===0)c=[p.x,p.y];else if(i===1)c=[p.x+p.mx*170,p.y+p.my*170];else{a=rnd(0,TAU);R=rnd(80,260);c=[p.x+Math.cos(a)*R,p.y+Math.sin(a)*R]}
   e=spawn(pickType(8),c[0],c[1]);e.st=7;e.tt=1.2;e.z=700}
  snd("fall");if(!S.dropSeen){S.dropSeen=1;banner("Overtones",T("They fall from above. Leave the rings."))}}
 if(z>=2&&zt>42&&S.amb!==z&&!S.after){S.amb=z;ambush(12+3*z);banner(T("Closing in"),"")}
}
function hurt(d,w){var p=S.p;if(p.inv>0||S.mode!=="play"||S.won&&!S.after||S.winT>0)return;S.hw[w||0]++;S.hd[w||0]+=d*S.st.arm;p.hp-=d*S.st.arm;p.inv=.5;S.hurt=1;if(!RM)S.shake=9;snd("hurt");JJ.moment("hit",W/2,H/2);if(p.hp<=0){p.hp=0;S.dead=true}}
function puff(x,y,n,c){var i,a,v;for(i=0;i<n;i++){if(S.pt.length>=PCAP)return;a=rnd(0,TAU);v=rnd(30,170);S.pt.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:0,m:rnd(.25,.6),c:c,s:rnd(1.5,3.4)})}}
function drop(x,y,v,k){
 if(k<2&&S.pk.length>380){S.pk[Math.floor(Math.random()*S.pk.length)].v+=v;return}
 var a=rnd(0,TAU),s=rnd(10,70);S.pk.push({x:x,y:y,v:v,k:k,vx:Math.cos(a)*s,vy:Math.sin(a)*s,t:0,mag:0,ms:240});
}
function kill(e){
 if(e.dead)return;var i,r;e.dead=true;S.kills++;S.klS++;if(S.kills===250||S.kills===1000||S.kills===2500||S.kills===5000||S.kills===10000)banner(TX("{x} cleared",S.kills),T("Noise off the floor"));puff(e.x,e.y,e.boss?40:e.el?16:e.r>20?9:4,0);
 if(e.k===3)for(i=0;i<3;i++)spawn(0,e.x+rnd(-16,16),e.y+rnd(-16,16));
 if(e.st!==9||Math.random()<.5)drop(e.x,e.y,e.xp,e.xp>=6?1:0);
 r=Math.random();if(r<.007)drop(e.x,e.y,0,2);else if(r<.0095)drop(e.x,e.y,0,3);
 if(e.el)drop(e.x,e.y,0,4);
 if(e.boss){S.boss=null;S.bossDone[EN[e.k].k]=1;if(!RM)S.shake=16;JJ.moment(e.k>=7?"finale":"drop",W/2,H*.45);for(i=0;i<24;i++)drop(e.x+rnd(-60,60),e.y+rnd(-60,60),4,1);drop(e.x,e.y,0,4);drop(e.x+20,e.y,0,4);drop(e.x,e.y+20,0,3);
  if(e.k>=7){if(e.k===7)S.won=true;else S.won2=true;S.winT=2.2;for(i=0;i<S.en.length;i++)if(!S.en[i].dead){S.en[i].dead=true;puff(S.en[i].x,S.en[i].y,3,0)}S.eb.length=0}}
}
function dmg(e,d,kx,ky){
 if(e.dead)return;var c=Math.random()<S.st.crit,m;d*=S.st.dmg*(c?2.2:1)*(S.tune?1.3:1);e.hp-=d;e.fl=.09;S.dps+=d;
 if(kx||ky){m=e.boss?.12:e.el?.4:1;e.kx+=kx*m;e.ky+=ky*m}
 if(c&&S.pt.length<PCAP)S.pt.push({x:e.x,y:e.y,vx:0,vy:-40,l:0,m:.3,c:2,s:5});
 if(e.hp<=0)kill(e);
}
function addXp(v){S.xp+=v;while(S.xp>=S.need){S.xp-=S.need;S.lvl++;S.need=need(S.lvl);S.pend++}}

// ---------- pedals ----------
var BOW={n:[1,2,2,2,3,3],d:[10,10,14,14,16,23],p:[0,0,1,1,1,2]},ARP={n:[1,2,2,3,4],d:[6,6,7,9,10]},
 ECH={pl:[3,3,4,4,5],r:[70,84,84,98,114],d:[8,10,13,16,20]},REV={R:[150,172,194,216,250],d:[14,18,22,27,34]},
 OCT={h:[.6,.72,.85,.85,3.2],R:[200,222,246,246,262],d:[30,40,52,56,68]},LOP={n:[2,3,3,4,5],R:[62,62,74,74,86],d:[7,8,11,12,15]},
 LED={len:[150,176,200,200,240],d:[9,11,14,15,20],n:[1,1,1,2,2]},RES={th:[.17,.21,.21,.26,.26],d:[28,36,40,52,62],iv:[32,32,16,16,8]},
 TRM={R:[52,60,68,70,88],d:[3,4,5,5,8]};
function note(x,y,a,sp,d,pc,r,k){if(S.bl.length>260)return;S.bl.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:.95,d:d,pc:pc,r:r,k:k,last:0})}
function nearestN(n,R){
 var out=[],p=S.p;
 near(p.x,p.y,R,function(e){var dx=e.x-p.x,dy=e.y-p.y,d=dx*dx+dy*dy,i;if(d>R*R)return;
  for(i=out.length;i>0&&out[i-1].d>d;i--);if(i<n){out.splice(i,0,{e:e,d:d});if(out.length>n)out.pop()}});
 return out;
}
function fireBow(L,s){
 var p=S.p,n=BOW.n[L-1],tg=nearestN(n,520),i,a,e,b=S.boss;
 if(b&&!b.dead&&(b.x-p.x)*(b.x-p.x)+(b.y-p.y)*(b.y-p.y)<600*600&&!(tg[0]&&tg[0].e===b)){tg.unshift({e:b,d:0});if(tg.length>n)tg.pop()}
 for(i=0;i<n;i++){e=(tg[i]||tg[0]);if(e)a=Math.atan2(e.e.y-p.y,e.e.x-p.x)+(tg[i]?0:(i%2?1:-1)*.16*Math.ceil(i/2));else a=p.aim+(i-(n-1)/2)*.2;
  note(p.x+Math.cos(a)*14,p.y+Math.sin(a)*14,a,560,BOW.d[L-1],BOW.p[L-1],7,0)}
 p.kick=1;snd("bow",s);
}
function fireArp(L,s){var p=S.p,n=ARP.n[L-1],i;S.arpA+=.42;for(i=0;i<n;i++)note(p.x,p.y,S.arpA+i*TAU/n,390,ARP.d[L-1],0,5,1);snd("arp",s)}
function pulseEchoes(){
 var i,c,any=0;
 for(i=S.ec.length-1;i>=0;i--){c=S.ec[i];
  near(c.x,c.y,c.r+40,function(e){var dx=e.x-c.x,dy=e.y-c.y,rr=c.r+e.r;if(dx*dx+dy*dy<rr*rr)dmg(e,c.d,0,0)});
  S.fx.push({k:"ring",x:c.x,y:c.y,R:c.r,t:0,T:.4});any=Math.max(any,c.left/c.n);c.left--;if(c.left<=0){S.ec[i]=S.ec[S.ec.length-1];S.ec.pop()}}
 if(any)snd("echo",any);
}
function fireRev(L){var p=S.p;S.wv.push({x:p.x,y:p.y,t:0,T:.45,R:REV.R[L-1]*S.st.area,d:REV.d[L-1],id:++S.ringId});snd("rev")}
function fireOct(L){
 var p=S.p,h=OCT.h[L-1],R=OCT.R[L-1]*S.st.area,a0=p.aim,d0=OCT.d[L-1];
 near(p.x,p.y,R+40,function(e){var dx=e.x-p.x,dy=e.y-p.y,d=Math.sqrt(dx*dx+dy*dy)||1,da;if(d>R+e.r)return;
  da=Math.atan2(dy,dx)-a0;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)<=h){dmg(e,d0,dx/d*220,dy/d*220);e.slow=S.t+1.3}});
 S.fx.push({k:"cone",x:p.x,y:p.y,a:a0,h:h,R:R,t:0,T:.38});if(!RM)S.shake=Math.max(S.shake,4);snd("oct");
}
function fireRes(L){var p=S.p,th=RES.th[L-1]*S.st.area,d0=RES.d[L-1];near(p.x,p.y,560,function(e){if(Math.abs(fig(e.x,e.y))<th)dmg(e,d0,0,0)});S.resF=1;snd("res")}
function fireTrem(L){var p=S.p,R=TRM.R[L-1]*S.st.area,d0=TRM.d[L-1];near(p.x,p.y,R+30,function(e){var dx=e.x-p.x,dy=e.y-p.y,rr=R+e.r;if(dx*dx+dy*dy<rr*rr)dmg(e,d0,0,0)});S.tremF=1}
function bossStep(s){
 var b=S.boss,p=S.p,i,a,n,o,e;if(!b||b.dead)return;
 if(b.k===6){if(s%64===32&&b.st===0){b.st=1;b.tt=.9}if(s%32===0)for(i=0;i<5;i++){a=rnd(0,TAU);spawn(1,b.x+Math.cos(a)*50,b.y+Math.sin(a)*50)}}
 else if(b.k===8){   // Ground Loop: everything it does comes in rings
  if(s%32===0){n=8;o=rnd(0,TAU);for(i=0;i<n+(s%64?1:0);i++){a=o+i*TAU/n;e=spawn(0,p.x+(i<n?Math.cos(a)*130:0),p.y+(i<n?Math.sin(a)*130:0));e.st=7;e.tt=1.3;e.z=700}snd("fall")}
  if(s%64===48){n=18;for(i=0;i<n;i++){a=i*TAU/n;S.eb.push({x:b.x+Math.cos(a)*b.r,y:b.y+Math.sin(a)*b.r,vx:Math.cos(a)*112,vy:Math.sin(a)*112,r:7,dm:15,life:9})}}
  if(s%32===16){o=Math.atan2(p.y-b.y,p.x-b.x);for(i=-2;i<=2;i++){a=o+i*.2;S.eb.push({x:b.x,y:b.y,vx:Math.cos(a)*150,vy:Math.sin(a)*150,r:7,dm:15,life:8})}}
 }else{
  if(s%32===0){n=16;o=(s%64)?TAU/32:0;for(i=0;i<n;i++){a=o+i*TAU/n;S.eb.push({x:b.x+Math.cos(a)*b.r,y:b.y+Math.sin(a)*b.r,vx:Math.cos(a)*105,vy:Math.sin(a)*105,r:7,dm:14,life:9})}}
  if(s%32===16){o=Math.atan2(p.y-b.y,p.x-b.x);for(i=-1;i<=1;i++){a=o+i*.22;S.eb.push({x:b.x,y:b.y,vx:Math.cos(a)*150,vy:Math.sin(a)*150,r:7,dm:14,life:8})}}
  if(s%128===64)ambush(14);
 }
}
function onStep(s,playing){
 var L,o;if(s%32===0&&!RM&&S.zone>=0)setFig(figFor(S.zone,s/32));music(s);if(!playing)return;o=S.own;
 if((L=o.bow)&&s%(L>=4?2:4)===0)fireBow(L,s);
 if((L=o.arp)&&s%(L>=3?1:2)===0)fireArp(L,s);
 if(s%4===0&&S.ec.length)pulseEchoes();
 if((L=o.echo)&&s%(L>=4?4:8)===0)S.ec.push({x:S.p.x,y:S.p.y,left:ECH.pl[L-1],n:ECH.pl[L-1],r:ECH.r[L-1]*S.st.area,d:ECH.d[L-1]});
 if((L=o.rev)&&s%(L>=4?8:16)===8)fireRev(L);
 if((L=o.oct)&&s%(L>=4?8:16)===0)fireOct(L);
 if((L=o.res)&&s%RES.iv[L-1]===0)fireRes(L);
 if((L=o.trem)&&s%(L>=4?1:2)===0)fireTrem(L);
 if(S.pkS){snd("pk",S.pkC);S.pkS=0}
 if(S.klS){snd("kl",S.klS);S.klS=0}
 if(S.landS){snd("land");S.landS=0}
 bossStep(s);
}
function enemies(dt){
 var p=S.p,i,e,dx,dy,d,sp,ux,uy,kd=Math.pow(.02,dt),c;
 for(i=0;i<S.en.length;i++){e=S.en[i];if(e.dead)continue;e.t+=dt;if(e.fl>0)e.fl-=dt;
  if(e.st===7){e.tt-=dt;e.z=700*Math.pow(clamp(e.tt/1.2,0,1),1.6);
   if(e.tt<=0){e.st=0;e.z=0;e.t=.6;S.fx.push({k:"ring",x:e.x,y:e.y,R:62,t:0,T:.35});puff(e.x,e.y,5,0);S.landS=1;dx=p.x-e.x;dy=p.y-e.y;if(dx*dx+dy*dy<(46+p.r)*(46+p.r))hurt(e.dm*1.2,2)}
   continue}
  dx=p.x-e.x;dy=p.y-e.y;d=Math.sqrt(dx*dx+dy*dy)||1;ux=dx/d;uy=dy/d;sp=e.sp*(S.t<e.slow?.45:1);if(e.boss&&d>380)sp+=Math.min(170,(d-380)*.7);
  if(e.st===9){e.x+=e.ax*dt;e.y+=e.ay*dt;if(e.t>e.tt){e.dead=true;continue}}
  else if(e.k===4||e.k===6){
   if(e.st===0){if(e.k===4&&d<240&&d>60){e.st=1;e.tt=.75}e.x+=ux*sp*dt;e.y+=uy*sp*dt}
   else if(e.st===1){e.tt-=dt;e.ax=ux;e.ay=uy;if(e.tt<=0){e.st=2;e.tt=e.k===6?.7:.5}}
   else if(e.st===2){c=e.k===6?520:440;e.x+=e.ax*c*dt;e.y+=e.ay*c*dt;e.tt-=dt;if(e.tt<=0){e.st=3;e.tt=.9}}
   else{e.tt-=dt;if(e.tt<=0)e.st=0}
  }else{
   if(e.k===5)sp*=Math.min(3.2,1+.22*e.t);
   if(e.k===1){c=Math.sin(e.t*7+e.id)*.6;e.x+=(ux-uy*c)*sp*dt;e.y+=(uy+ux*c)*sp*dt}else{e.x+=ux*sp*dt;e.y+=uy*sp*dt}
  }
  if(e.kx||e.ky){e.x+=e.kx*dt;e.y+=e.ky*dt;e.kx*=kd;e.ky*=kd;if(Math.abs(e.kx)+Math.abs(e.ky)<4)e.kx=e.ky=0}
  if(d>VR+700&&!e.boss&&e.st!==9){c=spawnPos();e.x=c[0];e.y=c[1];e.t=0}
  if(d<e.r*.85+p.r&&p.inv<=0)hurt(e.dm,3+e.k);
 }
}
function separate(){
 var c,g,n,i,j,a,b,dx,dy,d,m,o;
 for(c=0;c<grid.length;c++){g=grid[c];n=Math.min(g.length,7);
  for(i=0;i<n;i++){a=g[i];if(a.st===9||a.boss)continue;
   for(j=i+1;j<n;j++){b=g[j];if(b.st===9||b.boss)continue;dx=b.x-a.x;dy=b.y-a.y;d=dx*dx+dy*dy;m=(a.r+b.r)*.8;
    if(d<m*m&&d>.01){d=Math.sqrt(d);o=(m-d)/d*.5;a.x-=dx*o;a.y-=dy*o;b.x+=dx*o;b.y+=dy*o}}}}
}
function aimAt(dt){
 var p=S.p,bd=460*460,be=null,t,da;
 near(p.x,p.y,460,function(e){var dx=e.x-p.x,dy=e.y-p.y,d=dx*dx+dy*dy;if(d<bd){bd=d;be=e}});
 t=be?Math.atan2(be.y-p.y,be.x-p.x):Math.atan2(p.my,p.mx);da=t-p.aim;da=Math.atan2(Math.sin(da),Math.cos(da));p.aim+=da*Math.min(1,dt*10);
}
function orbit(){
 var p=S.p,o=S.own,L,i,n,R,a,x,y,d0,len,ca,sa;
 if((L=o.loop)){n=LOP.n[L-1];R=LOP.R[L-1]*S.st.area;d0=LOP.d[L-1];
  for(i=0;i<n;i++){a=S.bt*TAU/4+i*TAU/n;x=p.x+Math.cos(a)*R;y=p.y+Math.sin(a)*R;
   near(x,y,40,function(e){var dx=e.x-x,dy=e.y-y,rr=e.r+9;if(dx*dx+dy*dy<rr*rr&&S.t-e.oh>.4){e.oh=S.t;dmg(e,d0,dx*3,dy*3)}})}}
 if((L=o.led)){n=LED.n[L-1];len=LED.len[L-1]*S.st.area;d0=LED.d[L-1];
  for(i=0;i<n;i++){a=-S.bt*TAU/8+i*Math.PI;ca=Math.cos(a);sa=Math.sin(a);
   near(p.x+ca*len*.5,p.y+sa*len*.5,len*.5+30,function(e){var dx=e.x-p.x,dy=e.y-p.y,t=clamp(dx*ca+dy*sa,12,len),qx=dx-ca*t,qy=dy-sa*t,rr=e.r+7;
    if(qx*qx+qy*qy<rr*rr&&S.t-e.lh>.35){e.lh=S.t;dmg(e,d0,0,0)}})}}
}
function waves(dt){
 var i,w,r;
 for(i=S.wv.length-1;i>=0;i--){w=S.wv[i];w.t+=dt;r=w.R*(1-Math.pow(1-Math.min(1,w.t/w.T),2));w.r=r;
  near(w.x,w.y,r+40,function(e){var dx=e.x-w.x,dy=e.y-w.y,d=Math.sqrt(dx*dx+dy*dy)||1;if(d<r+e.r&&e.rg!==w.id){e.rg=w.id;dmg(e,w.d,dx/d*170,dy/d*170)}});
  if(w.t>=w.T+.12){S.wv[i]=S.wv[S.wv.length-1];S.wv.pop()}}
}
function notes(dt){
 var i,b,a,c,j,g,e,dx,dy,rr,px=S.p.x,py=S.p.y,hit,x0,x1,y0,y1;
 for(i=S.bl.length-1;i>=0;i--){b=S.bl[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;hit=false;
  if(b.life>0){
   x0=Math.max(0,Math.floor((b.x-74-px)/GC)+GH);x1=Math.min(GN-1,Math.floor((b.x+74-px)/GC)+GH);y0=Math.max(0,Math.floor((b.y-74-py)/GC)+GH);y1=Math.min(GN-1,Math.floor((b.y+74-py)/GC)+GH);
   for(c=y0;c<=y1&&!hit;c++)for(a=x0;a<=x1&&!hit;a++){g=grid[a+c*GN];
    for(j=0;j<g.length;j++){e=g[j];if(e.dead||e.id===b.last)continue;dx=e.x-b.x;dy=e.y-b.y;rr=e.r+b.r;
     if(dx*dx+dy*dy<rr*rr){dmg(e,b.d,b.vx*.07,b.vy*.07);b.last=e.id;if(b.pc>0)b.pc--;else hit=true;break}}}
  }
  if(hit||b.life<=0){S.bl[i]=S.bl[S.bl.length-1];S.bl.pop()}
 }
}
function ebul(dt){
 var i,b,dx,dy,rr,p=S.p;
 for(i=S.eb.length-1;i>=0;i--){b=S.eb[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;dx=b.x-p.x;dy=b.y-p.y;rr=b.r+p.r-2;
  if(dx*dx+dy*dy<rr*rr){hurt(b.dm,1);b.life=0}
  if(b.life<=0){S.eb[i]=S.eb[S.eb.length-1];S.eb.pop()}}
}
function picks(dt){
 var p=S.p,i,q,dx,dy,d,pr=S.st.pick,fr=Math.pow(.01,dt);
 S.pkT-=dt;if(S.pkT<=0)S.pkC=0;
 for(i=S.pk.length-1;i>=0;i--){q=S.pk[i];q.t+=dt;
  if(q.vx||q.vy){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=fr;q.vy*=fr;if(Math.abs(q.vx)+Math.abs(q.vy)<3)q.vx=q.vy=0}
  dx=p.x-q.x;dy=p.y-q.y;d=Math.sqrt(dx*dx+dy*dy)||1;
  if(q.mag||d<pr){q.mag=1;q.ms+=1100*dt;if(d<16||q.ms*dt>=d){
    if(q.k<2){addXp(q.v);S.pkS=1;S.pkC=Math.min(11,S.pkC+1);S.pkT=.7}
    else if(q.k===2){p.hp=Math.min(p.mhp,p.hp+20);snd("heart");S.lvF=.5;JJ.moment("catch",W/2,H/2)}
    else if(q.k===3){for(d=0;d<S.pk.length;d++)S.pk[d].mag=1;snd("stomp");JJ.moment("pays",W/2,H/2)}
    else{S.stomp++;JJ.moment("catch",W/2,H/2)}
    S.pk[i]=S.pk[S.pk.length-1];S.pk.pop();continue}
   q.x+=dx/d*q.ms*dt;q.y+=dy/d*q.ms*dt}
 }
}
function fxs(dt){
 var i,f,q,fr=Math.pow(.03,dt);
 for(i=S.fx.length-1;i>=0;i--){f=S.fx[i];f.t+=dt;if(f.t>=f.T){S.fx[i]=S.fx[S.fx.length-1];S.fx.pop()}}
 for(i=S.pt.length-1;i>=0;i--){q=S.pt[i];q.l+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=fr;q.vy*=fr;if(q.l>=q.m){S.pt[i]=S.pt[S.pt.length-1];S.pt.pop()}}
 if(S.shake>0)S.shake=Math.max(0,S.shake-dt*40);if(S.hurt>0)S.hurt=Math.max(0,S.hurt-dt*2.5);
 if(S.resF>0)S.resF=Math.max(0,S.resF-dt*1.6);if(S.tremF>0)S.tremF=Math.max(0,S.tremF-dt*7);
 figStep(dt,ZN[S.zone].bpm*S.st.tempo);if(S.zf>0)S.zf=Math.max(0,S.zf-dt*.6);if(S.lvF>0)S.lvF=Math.max(0,S.lvF-dt*1.4);if(S.banT>0)S.banT-=dt;
}
function step(dt){
 var p=S.p,i,z,l,k;
 S.t+=dt;
 z=S.after?8+Math.floor((S.t-S.afterT)/ZLEN)%4:Math.min(7,Math.floor(S.t/ZLEN));if(z!==S.zone)enterZone(z);
 if(S.ch===2){if(S.morph<1)S.morph=RM?1:Math.min(1,S.morph+dt/3.4);k=Math.abs(fig(p.x,p.y))<.16;if(k&&!S.tune&&S.t-S.tuneT>1.2){S.tuneT=S.t;snd("tune")}S.tune=k}
 if(S.flash>0)S.flash=Math.max(0,S.flash-dt*.9);
 if(!S.after&&S.t>=675&&!S.boss&&!S.bossDone.white&&!S.won)spawnBoss(7);
 if(S.ch===2&&S.t-S.afterT>=345&&!S.boss&&!S.bossDone.loop&&!S.won2)spawnBoss(8);
 S.bt+=dt*ZN[S.zone].bpm*S.st.tempo/60;while(Math.floor(S.bt*4)>S.step){S.step++;onStep(S.step,true)}
 l=Math.sqrt(S.ix*S.ix+S.iy*S.iy);
 if(l>.05){k=l>1?1/l:1;p.x+=S.ix*k*S.st.spd*dt;p.y+=S.iy*k*S.st.spd*dt;p.mx=S.ix/l;p.my=S.iy/l;S.moved=true}
 if(p.inv>0)p.inv-=dt;k=S.st.regen+(S.tune?2.2:0);if(k&&p.hp<p.mhp)p.hp=Math.min(p.mhp,p.hp+k*dt);if(p.kick>0)p.kick=Math.max(0,p.kick-dt*6);
 if(!(S.won&&!S.after))director(dt);
 enemies(dt);gridBuild();separate();aimAt(dt);orbit();waves(dt);notes(dt);ebul(dt);picks(dt);fxs(dt);
 for(i=S.en.length-1;i>=0;i--)if(S.en[i].dead){S.en[i]=S.en[S.en.length-1];S.en.pop()}
 if(S.winT>0){S.winT-=dt;if(S.winT<=0){S.winT=0;endRun(true);return}}
 if(S.dead){endRun(false);return}
 if(S.pend>0||S.stomp>0)openChoose();
}

// ---------- the golden record and chapter II (28 Nov, Martin: "we level up through the golden vinyl and are morphed
// into a 3D version of the game") ----------
// Chapter I is the flat plate. When White Noise is gone, a golden record opens; behind it the same plate stands in space
// as a standing wave: the sand stays where the plate is still, everything between rises and falls on the beat.
// New in chapter II: standing on the sand you are in tune (+30%), and overtones fall from above.
var PASS_T=3.6,PRE2={bow:6,rev:5,oct:4,loop:4,led:4,rosin:4,amp:3,strings:3,lim:3,tuner:3};
function startPass(){
 unl.c2=1;wr("ss-noisefloor-unlock",unl);wr("ss-noisefloor-c2",{own:S.own,lvl:S.lvl});   // the board travels with you
 S.mode="pass";S.pass=1;S.passT=0;S.passS=0;JOY.on=false;S.ix=S.iy=0;hide();banner(T("The golden record"),T("Chapter II"));snd("gold");last=performance.now();
}
function passStep(dt){
 S.passT+=dt;S.bt+=dt*ZN[S.zone].bpm*S.st.tempo/60;while(Math.floor(S.bt*4)>S.step){S.step++;onStep(S.step,false)}fxs(dt);
 if(S.passT>=PASS_T)chapter2();
}
function chapter2(){
 S.ch=2;S.pass=0;S.after=true;S.afterT=S.t;S.morph=RM?1:0;S.mode="play";S.flash=1;S.padNow=1;S.c2n=0;S.prepN=-1;
 S.nextElite=S.t+45;S.nextWave=S.t+22;S.nextDrop=S.t+13;S.p.inv=3;S.p.hp=S.p.mhp;S.en.length=0;S.eb.length=0;S.boss=null;S.spawnAcc=0;
 if(AU.on&&AU.padCur)try{AU.padCur.gain.cancelScheduledValues(AU.ac.currentTime);AU.padCur.gain.setTargetAtTime(0,AU.ac.currentTime,.15)}catch(e){}
 keyVec();
}
// straight to the record: with the board that went through it last time, or (test page) with a board a full set would give
function begin2(){
 var sv=rd("ss-noisefloor-c2"),src=sv&&sv.own?sv.own:PRE2,id;
 begin();S.own={};S.act=[];S.pas=[];
 for(id in src)if(IT[id]&&(IT[id].a?S.act:S.pas).length<5){S.own[id]=clamp(Math.floor(src[id])||1,1,IT[id].mx);(IT[id].a?S.act:S.pas).push(id)}
 if(!S.own.bow&&!S.act.length){S.own.bow=1;S.act.push("bow")}
 S.lvl=sv&&sv.lvl?sv.lvl:38;S.need=need(S.lvl);recalc();S.p.hp=S.p.mhp;S.t=8*ZLEN;S.bossDone={wolf:1,white:1};S.won=true;S.wonOnce=true;
 S.zone=7;tileFor(7);S.moved=true;startPass();
}

// ---------- drawing ----------
var SPR={},tileA=null,tileB=null,tileG=null,VIG=null,QD=2,JOY={on:false,x:0,y:0,cx:0,cy:0,id:-1};
function mk(w,h){var c=document.createElement("canvas");c.width=w;c.height=h;return c}
function glowSpr(r,g,b,sz){var c=mk(sz,sz),x=c.getContext("2d"),gr=x.createRadialGradient(sz/2,sz/2,0,sz/2,sz/2,sz/2),k="rgba("+r+","+g+","+b+",";
 gr.addColorStop(0,k+".95)");gr.addColorStop(.22,k+".38)");gr.addColorStop(.6,k+".09)");gr.addColorStop(1,k+"0)");x.fillStyle=gr;x.fillRect(0,0,sz,sz);return c}
// the sand: see p4c_sand.js (it lives since 28 Nov)
function sprites(){
 var k,f,d,c,x,sz,r,i,a,q,s,xx,yy;
 SPR.pink=glowSpr(255,70,160,128);SPR.gold=glowSpr(255,211,107,48);SPR.white=glowSpr(255,255,255,64);SPR.en=[];
 c=mk(128,128);x=c.getContext("2d");q=x.createRadialGradient(64,64,22,64,64,92);q.addColorStop(0,"rgba(0,0,0,0)");q.addColorStop(1,"rgba(0,0,0,.72)");x.fillStyle=q;x.fillRect(0,0,128,128);VIG=c;
 for(k=0;k<EN.length;k++){d=EN[k];r=d.r;sz=Math.ceil((r+8)*4);SPR.en[k]=[];
  for(f=0;f<3;f++){c=mk(sz,sz);x=c.getContext("2d");x.translate(sz/2,sz/2);x.scale(2,2);
   x.fillStyle="rgba(4,6,14,.84)";x.beginPath();x.arc(0,0,r+2,0,TAU);x.fill();
   x.strokeStyle=COLD;x.fillStyle=COLD;x.lineWidth=1.4;x.lineJoin="round";
   if(k===0){for(i=0;i<16;i++){a=Math.random()*TAU;q=Math.sqrt(Math.random())*(r-1);x.globalAlpha=.35+Math.random()*.65;s=1.5+Math.random()*2.6;x.fillRect(Math.cos(a)*q-s/2,Math.sin(a)*q-s/2,s,s)}
    x.globalAlpha=.5;x.beginPath();x.arc(0,0,r,0,TAU);x.stroke()}
   else if(k===1){for(i=0;i<7;i++){x.globalAlpha=.4+Math.random()*.6;x.fillRect(rnd(-r,r)*.7,rnd(-r,r)*.7,2,2)}x.globalAlpha=.95;x.beginPath();x.arc(0,0,r*.45,0,TAU);x.fill()}
   else if(k===2){x.lineWidth=2.4;x.globalAlpha=.92;x.beginPath();for(i=0;i<=60;i++){a=i/60*TAU;q=r-2+Math.sin(a*8+f*2.1)*2.2;x[i?"lineTo":"moveTo"](Math.cos(a)*q,Math.sin(a)*q)}x.closePath();x.stroke();
    x.globalAlpha=.36;x.lineWidth=1.2;x.beginPath();x.arc(0,0,r*.55+f,0,TAU);x.stroke();x.beginPath();x.arc(0,0,r*.25+f,0,TAU);x.stroke()}
   else if(k===3){x.globalAlpha=.95;x.beginPath();for(i=0;i<14;i++){a=i/14*TAU;q=(i%2?r*.45:r)*(.75+Math.random()*.35);x[i?"lineTo":"moveTo"](Math.cos(a)*q,Math.sin(a)*q)}x.closePath();x.stroke();x.globalAlpha=.22;x.fill()}
   else if(k===4){x.globalAlpha=.95;x.lineWidth=1.8;x.strokeRect(-r+2,-r+2,2*r-4,2*r-4);x.beginPath();
    for(i=0;i<=24;i++){xx=-r+4+i/24*(2*r-8);yy=clamp(Math.sin(i/24*TAU*1.5+f*2)*r*.9,-r*.42,r*.42);x[i?"lineTo":"moveTo"](xx,yy)}x.stroke()}
   else if(k===5){x.lineWidth=1.6;for(i=0;i<3;i++){x.globalAlpha=.95-i*.28;x.beginPath();x.arc(0,0,Math.max(1.5,(r-1)*((i+1)/3)-f*1.2+1),0,TAU);x.stroke()}x.globalAlpha=1;x.beginPath();x.arc(0,0,1.8,0,TAU);x.fill()}
   else if(k===6){x.lineWidth=2.6;x.beginPath();for(i=0;i<=44;i++){a=i/44*TAU+f*.05;q=i%2?r-1:r-9;x[i?"lineTo":"moveTo"](Math.cos(a)*q,Math.sin(a)*q)}x.closePath();x.stroke();
    x.globalAlpha=.5;x.lineWidth=1.4;for(i=1;i<4;i++){x.beginPath();x.arc(0,0,r*.2*i+f*2,0,TAU);x.stroke()}x.globalAlpha=1;x.beginPath();x.arc(-12,-6,3.5,0,TAU);x.fill();x.beginPath();x.arc(12,-6,3.5,0,TAU);x.fill()}
   else if(k===8){x.lineWidth=5;x.globalAlpha=.95;x.beginPath();x.arc(0,0,r-4,0,TAU);x.stroke();x.lineWidth=1.6;x.globalAlpha=.5;x.beginPath();x.arc(0,0,r-13,0,TAU);x.stroke();
    x.globalAlpha=.95;x.lineWidth=2.6;x.beginPath();for(i=0;i<=48;i++){xx=-(r-16)+i/48*(2*r-32);yy=Math.sin(i/48*TAU*2+f*2.1)*r*.3;x[i?"lineTo":"moveTo"](xx,yy)}x.stroke()}
   else{for(i=0;i<420;i++){a=Math.random()*TAU;q=Math.sqrt(Math.random())*(r-1);x.globalAlpha=.25+Math.random()*.75;s=1.5+Math.random()*3.5;x.fillRect(Math.cos(a)*q-s/2,Math.sin(a)*q-s/2,s,s)}
    x.globalAlpha=.8;x.lineWidth=2.5;x.beginPath();x.arc(0,0,r,0,TAU);x.stroke()}
   SPR.en[k].push(c)}}
}
function ledc(i,n,now){
 if(window.__ssLed){var q=window.__ssLed(i,n,now);return (q.c||"hsl("+q.h+",100%,"+q.l+"%)")}
 var u=n>1?i/(n-1):0,t=now/1000;return "hsl("+Math.round((u*300+t*90)%360)+",100%,"+Math.round(58+14*Math.sin(u*9-t*6))+"%)";
}
function resize(){
 var r=root.getBoundingClientRect();W=Math.max(200,r.width||window.innerWidth);H=Math.max(200,r.height||window.innerHeight);
 DPR=Math.min(window.devicePixelRatio||1,QD);cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);
 SC=clamp(Math.min(W,H)/620,.55,1.35);VR=Math.sqrt(W*W+H*H)/2/SC;G_QC=Math.min(W,H)<500?.8:1;JJ.size(W,H);JJ.unit(clamp(Math.min(W,H)/420,1,2));
}
function tiles(t,camx,camy,al){
 if(!t||al<=.004)return;var hw=W/2/SC,hh=H/2/SC,a,b,x0=Math.floor((camx-hw)/TW),x1=Math.floor((camx+hw)/TW),y0=Math.floor((camy-hh)/TW),y1=Math.floor((camy+hh)/TW);
 cx.globalAlpha=Math.min(1,al);for(b=y0;b<=y1;b++)for(a=x0;a<=x1;a++)cx.drawImage(t,a*TW,b*TW);cx.globalAlpha=1;
}
function drawIdle(now){
 var t=now/1000,camx=t*14,camy=Math.sin(t*.13)*120;cx.setTransform(DPR,0,0,DPR,0,0);cx.fillStyle="#09050f";cx.fillRect(0,0,W,H);
 cx.setTransform(DPR*SC,0,0,DPR*SC,DPR*(W/2-camx*SC),DPR*(H/2-camy*SC));tiles(tileA,camx,camy,.5);
 cx.globalCompositeOperation="lighter";cx.globalAlpha=.5+.2*Math.sin(t*2);cx.drawImage(SPR.pink,camx-170,camy-170,340,340);cx.globalCompositeOperation="source-over";cx.globalAlpha=1;
 cx.setTransform(DPR,0,0,DPR,0,0);cx.drawImage(VIG,0,0,W,H);
}
function draw(now){
 sandFrame(now);
 if(!S||S.mode==="title"){drawIdle(now);return}
 if(S.ch===2){draw3(now);return}
 var p=S.p,z=ZN[S.zone],bg=z.bg,o=S.own,beat=S.bt-Math.floor(S.bt),pulse=RM?0:Math.pow(1-beat,3),i,e,q,a,s,d,L,n,R,k,camx=p.x,camy=p.y,fr=Math.floor(now/90),x,y;
 if(S.shake>0&&S.mode==="play"){camx+=rnd(-1,1)*S.shake*.5;camy+=rnd(-1,1)*S.shake*.5}
 cx.setTransform(DPR,0,0,DPR,0,0);cx.globalAlpha=1;cx.globalCompositeOperation="source-over";
 cx.fillStyle="rgb("+bg[0]+","+bg[1]+","+bg[2]+")";cx.fillRect(0,0,W,H);
 cx.setTransform(DPR*SC,0,0,DPR*SC,DPR*(W/2-camx*SC),DPR*(H/2-camy*SC));
 k=clamp(1.15/SC,1,1.6);tiles(tileB,camx,camy,.6*k*S.zf);tiles(tileA,camx,camy,(.58+.14*pulse)*k*(1-S.zf));
 cx.globalCompositeOperation="lighter";
 if(S.resF>0){tiles(tileG,camx,camy,S.resF);tiles(tileG,camx,camy,S.resF*.7)}
 // echoes, shiver, waves, bass
 cx.strokeStyle="rgba(255,90,170,.9)";
 for(i=0;i<S.ec.length;i++){q=S.ec[i];cx.globalAlpha=.1+.16*pulse;cx.lineWidth=1.5;cx.beginPath();cx.arc(q.x,q.y,q.r,0,TAU);cx.stroke();cx.globalAlpha=.5;cx.drawImage(SPR.pink,q.x-14,q.y-14,28,28)}
 for(i=0;i<S.fx.length;i++){q=S.fx[i];k=q.t/q.T;
  if(q.k==="ring"){cx.globalAlpha=(1-k)*.7;cx.lineWidth=5*(1-k)+1;cx.beginPath();cx.arc(q.x,q.y,q.R*(.35+.65*k),0,TAU);cx.stroke()}
  else{R=q.R*(1-Math.pow(1-k,3));cx.globalAlpha=(1-k)*.34;cx.fillStyle="rgb(255,70,160)";cx.beginPath();cx.moveTo(q.x,q.y);cx.arc(q.x,q.y,R,q.a-q.h,q.a+q.h);cx.closePath();cx.fill();
   cx.globalAlpha=(1-k)*.9;cx.lineWidth=7*(1-k)+1.5;cx.beginPath();cx.arc(q.x,q.y,R,q.a-q.h,q.a+q.h);cx.stroke()}}
 if((L=o.trem)){R=TRM.R[L-1]*S.st.area;cx.globalAlpha=.05+.13*S.tremF;cx.fillStyle="rgb(255,70,160)";cx.beginPath();cx.arc(p.x,p.y,R,0,TAU);cx.fill();cx.globalAlpha=.25+.3*S.tremF;cx.lineWidth=1;cx.beginPath();cx.arc(p.x,p.y,R,0,TAU);cx.stroke()}
 for(i=0;i<S.wv.length;i++){q=S.wv[i];k=Math.min(1,q.t/q.T);cx.globalAlpha=(1-k*.8)*.75;cx.strokeStyle="rgba(255,190,225,.95)";cx.lineWidth=8*(1-k)+2;cx.beginPath();cx.arc(q.x,q.y,q.r||1,0,TAU);cx.stroke();cx.strokeStyle="rgba(255,90,170,.9)"}
 cx.globalCompositeOperation="source-over";cx.globalAlpha=1;
 // gold
 cx.fillStyle=GOLD;cx.beginPath();
 for(i=0;i<S.pk.length;i++){q=S.pk[i];if(q.k>1)continue;s=q.k?5.2:3.1;cx.moveTo(q.x,q.y-s);cx.lineTo(q.x+s,q.y);cx.lineTo(q.x,q.y+s);cx.lineTo(q.x-s,q.y)}
 cx.fill();
 for(i=0;i<S.pk.length;i++){q=S.pk[i];if(q.k<2){if(q.k){cx.globalCompositeOperation="lighter";cx.drawImage(SPR.gold,q.x-12,q.y-12,24,24);cx.globalCompositeOperation="source-over"}continue}
  s=1+.12*Math.sin(now/160+i);cx.globalCompositeOperation="lighter";cx.drawImage(q.k===2?SPR.pink:SPR.gold,q.x-26,q.y-26,52,52);cx.globalCompositeOperation="source-over";
  if(q.k===2){cx.fillStyle=PINK;cx.beginPath();cx.moveTo(q.x,q.y+7*s);cx.bezierCurveTo(q.x-11*s,q.y-1*s,q.x-5*s,q.y-9*s,q.x,q.y-3*s);cx.bezierCurveTo(q.x+5*s,q.y-9*s,q.x+11*s,q.y-1*s,q.x,q.y+7*s);cx.fill()}
  else if(q.k===3){cx.strokeStyle="#fff";cx.lineWidth=2.4;cx.beginPath();cx.arc(q.x,q.y,7*s,0,TAU);cx.stroke();cx.beginPath();cx.arc(q.x,q.y,2.2,0,TAU);cx.fillStyle="#fff";cx.fill()}
  else{cx.fillStyle="#1a1206";cx.strokeStyle=GOLD;cx.lineWidth=2;cx.beginPath();cx.rect(q.x-8*s,q.y-10*s,16*s,20*s);cx.fill();cx.stroke();cx.fillStyle=GOLD;cx.beginPath();cx.arc(q.x,q.y+3*s,3.2*s,0,TAU);cx.fill();cx.fillRect(q.x-4*s,q.y-7*s,8*s,2.2*s)}
  cx.fillStyle=GOLD}
 // the noise
 for(i=0;i<S.en.length;i++){e=S.en[i];if(e.dead)continue;d=EN[e.k];s=(d.r+8)*2*(e.r/d.r);
  if(e.st===1&&(e.k===4||e.k===6)){cx.globalAlpha=.25+.5*Math.abs(Math.sin(now/60));cx.strokeStyle=COLD;cx.lineWidth=e.k===6?5:2.5;cx.beginPath();cx.moveTo(e.x,e.y);cx.lineTo(e.x+e.ax*(e.k===6?380:240),e.y+e.ay*(e.k===6?380:240));cx.stroke();cx.globalAlpha=1}
  cx.drawImage(SPR.en[e.k][(fr+e.id)%3],e.x-s/2,e.y-s/2,s,s);
  if(e.el){cx.strokeStyle=COLD;cx.lineWidth=1.6;cx.globalAlpha=.6+.3*Math.sin(now/120);cx.beginPath();cx.arc(e.x,e.y,e.r+6,0,TAU);cx.stroke();cx.globalAlpha=1;
   cx.fillStyle="rgba(255,255,255,.2)";cx.fillRect(e.x-e.r,e.y-e.r-13,e.r*2,3);cx.fillStyle=COLD;cx.fillRect(e.x-e.r,e.y-e.r-13,e.r*2*Math.max(0,e.hp/e.mhp),3)}
  if(e.fl>0){cx.globalAlpha=.7;cx.fillStyle="#fff";cx.beginPath();cx.arc(e.x,e.y,e.r,0,TAU);cx.fill();cx.globalAlpha=1}}
 if(S.eb.length){cx.fillStyle="#0a0f1c";cx.strokeStyle="#fff";cx.lineWidth=2.4;cx.beginPath();for(i=0;i<S.eb.length;i++){q=S.eb[i];cx.moveTo(q.x+q.r,q.y);cx.arc(q.x,q.y,q.r,0,TAU)}cx.fill();cx.stroke()}
 // what the player plays
 cx.globalCompositeOperation="lighter";cx.lineCap="round";
 for(k=0;k<2;k++){cx.strokeStyle=k?"rgba(255,120,190,.95)":"rgba(255,70,160,1)";cx.lineWidth=k?3:5;cx.beginPath();
  for(i=0;i<S.bl.length;i++){q=S.bl[i];if(q.k!==k)continue;cx.moveTo(q.x-q.vx*.04,q.y-q.vy*.04);cx.lineTo(q.x,q.y)}cx.stroke()}
 cx.fillStyle="#fff";cx.beginPath();for(i=0;i<S.bl.length;i++){q=S.bl[i];s=q.k?1.6:2.6;cx.moveTo(q.x+s,q.y);cx.arc(q.x,q.y,s,0,TAU)}cx.fill();
 if((L=o.loop)){n=LOP.n[L-1];R=LOP.R[L-1]*S.st.area;cx.globalAlpha=.16;cx.strokeStyle="rgba(255,90,170,1)";cx.lineWidth=1;cx.beginPath();cx.arc(p.x,p.y,R,0,TAU);cx.stroke();cx.globalAlpha=1;
  for(i=0;i<n;i++){a=S.bt*TAU/4+i*TAU/n;x=p.x+Math.cos(a)*R;y=p.y+Math.sin(a)*R;cx.drawImage(SPR.pink,x-20,y-20,40,40);cx.beginPath();cx.arc(x,y,4.2,0,TAU);cx.fill()}}
 if((L=o.led)){n=LED.n[L-1];R=LED.len[L-1]*S.st.area;
  for(i=0;i<n;i++){a=-S.bt*TAU/8+i*Math.PI;x=Math.cos(a);y=Math.sin(a);cx.globalAlpha=.3;cx.strokeStyle="#fff";cx.lineWidth=1.5;cx.beginPath();cx.moveTo(p.x+x*14,p.y+y*14);cx.lineTo(p.x+x*R,p.y+y*R);cx.stroke();cx.globalAlpha=1;
   for(k=0;k<18;k++){s=14+(R-14)*k/17;cx.fillStyle=ledc(k,18,now);cx.beginPath();cx.arc(p.x+x*s,p.y+y*s,3.1,0,TAU);cx.fill()}}cx.fillStyle="#fff"}
 // the player: a tone and its bow
 s=150+40*pulse;cx.globalAlpha=p.inv>0?.55+.4*Math.sin(now/40):1;cx.drawImage(SPR.pink,p.x-s/2,p.y-s/2,s,s);cx.drawImage(SPR.pink,p.x-32,p.y-32,64,64);
 cx.globalCompositeOperation="source-over";
 cx.strokeStyle="rgba(255,255,255,.16)";cx.lineWidth=2.6;cx.beginPath();cx.arc(p.x,p.y,18,0,TAU);cx.stroke();
 cx.strokeStyle=PINK;cx.beginPath();cx.arc(p.x,p.y,18,-Math.PI/2,-Math.PI/2+TAU*Math.max(0,p.hp/p.mhp));cx.stroke();
 cx.fillStyle="#fff";cx.beginPath();cx.arc(p.x,p.y,6.5+1.5*pulse,0,TAU);cx.fill();
 a=p.aim;x=p.x+Math.cos(a)*(27+6*p.kick);y=p.y+Math.sin(a)*(27+6*p.kick);k=Math.cos(a+Math.PI/2);q=Math.sin(a+Math.PI/2);
 cx.strokeStyle="rgba(255,243,226,.9)";cx.lineWidth=1.6;cx.beginPath();cx.moveTo(x-k*24,y-q*24);cx.lineTo(x+k*24,y+q*24);cx.stroke();
 cx.globalCompositeOperation="lighter";for(i=0;i<11;i++){s=-21+i*4.2;cx.fillStyle=ledc(i,11,now);cx.beginPath();cx.arc(x+k*s,y+q*s,1.9+.9*p.kick,0,TAU);cx.fill()}
 cx.globalAlpha=1;
 for(i=0;i<S.pt.length;i++){q=S.pt[i];k=1-q.l/q.m;cx.globalAlpha=k;cx.fillStyle=q.c===1?GOLD:q.c===2?"#fff":COLD;
  if(q.c===2){cx.fillRect(q.x-q.s*k*1.6,q.y-.8,q.s*k*3.2,1.6);cx.fillRect(q.x-.8,q.y-q.s*k*1.6,1.6,q.s*k*3.2)}else cx.fillRect(q.x-q.s/2,q.y-q.s/2,q.s,q.s)}
 cx.globalCompositeOperation="source-over";cx.globalAlpha=1;
 e=S.boss;overlay(now,e?(e.x-camx)*SC:0,e?(e.y-camy)*SC:0);
}
// what lies over the picture: vignette, flashes, the arrow to a boss off screen, the golden record, the joystick
function overlay(now,x,y){
 var p=S.p,e,a,k;
 cx.setTransform(DPR,0,0,DPR,0,0);cx.globalCompositeOperation="source-over";cx.globalAlpha=1;cx.drawImage(VIG,0,0,W,H);JJ.draw(cx,DPR);
 if(S.hurt>0&&S.mode==="play"){cx.fillStyle="rgba(228,0,124,"+(S.hurt*.26).toFixed(3)+")";cx.fillRect(0,0,W,H)}
 if(S.zf>0&&!RM){cx.fillStyle="rgba(255,255,255,"+(Math.pow(S.zf,5)*.5).toFixed(3)+")";cx.fillRect(0,0,W,H)}
 if(S.lvF>0){cx.fillStyle="rgba(255,211,107,"+(S.lvF*.16).toFixed(3)+")";cx.fillRect(0,0,W,H)}
 if(p.hp/p.mhp<.3&&S.mode==="play"){cx.fillStyle="rgba(228,0,124,"+(.07+.06*Math.sin(now/170)).toFixed(3)+")";cx.fillRect(0,0,W,H)}
 if((e=S.boss)&&!e.dead){if(Math.abs(x)>W/2+10||Math.abs(y)>H/2+10){a=Math.atan2(y,x);k=Math.min((W/2-34)/Math.abs(Math.cos(a)||.001),(H/2-34)/Math.abs(Math.sin(a)||.001));
  cx.save();cx.translate(W/2+Math.cos(a)*k,H/2+Math.sin(a)*k);cx.rotate(a);cx.globalAlpha=.6+.4*Math.sin(now/140);cx.fillStyle=COLD;cx.beginPath();cx.moveTo(12,0);cx.lineTo(-8,-9);cx.lineTo(-3,0);cx.lineTo(-8,9);cx.closePath();cx.fill();cx.restore();cx.globalAlpha=1}}
 if(S.mode==="pass")drawPass(now);
 if(S.flash>0){cx.fillStyle="rgba(255,240,205,"+Math.pow(S.flash,1.6).toFixed(3)+")";cx.fillRect(0,0,W,H)}
 if(JOY.on&&S.mode==="play"){cx.strokeStyle="rgba(255,243,226,.28)";cx.lineWidth=2;cx.beginPath();cx.arc(JOY.x,JOY.y,46,0,TAU);cx.stroke();
  cx.fillStyle="rgba(255,243,226,.34)";cx.beginPath();cx.arc(JOY.x+clamp(JOY.cx-JOY.x,-46,46),JOY.y+clamp(JOY.cy-JOY.y,-46,46),18,0,TAU);cx.fill()}
}

// ---------- the golden record (drawn here, own drawing: grooves, a sheen, a pink label; no logo, no writing) ----------
function recSprites(){
 var c=mk(512,512),x=c.getContext("2d"),g,i,r,a;
 x.translate(256,256);
 g=x.createRadialGradient(0,0,20,0,0,254);g.addColorStop(0,"#7a5412");g.addColorStop(.34,"#c8962e");g.addColorStop(.62,"#f3cf72");g.addColorStop(.86,"#c18c26");g.addColorStop(1,"#7d5510");
 x.fillStyle=g;x.beginPath();x.arc(0,0,254,0,TAU);x.fill();
 x.lineWidth=1;for(r=92;r<250;r+=2){x.strokeStyle=(r%4?"rgba(70,42,4,":"rgba(255,244,205,")+(.1+.16*Math.abs(Math.sin(r*1.7))).toFixed(3)+")";x.beginPath();x.arc(0,0,r,0,TAU);x.stroke()}
 x.strokeStyle="rgba(255,236,180,.5)";x.lineWidth=2.2;for(i=0;i<3;i++){x.beginPath();x.arc(0,0,128+43*i,0,TAU);x.stroke()}
 x.globalCompositeOperation="lighter";
 for(i=0;i<720;i++){a=i/720*TAU;r=Math.pow(Math.max(0,Math.cos(2*(a-.5))),10);if(r<.004)continue;x.fillStyle="rgba(255,250,225,"+(r*.42).toFixed(3)+")";x.beginPath();x.moveTo(0,0);x.arc(0,0,252,a-.002,a+TAU/720+.004);x.closePath();x.fill()}
 x.globalCompositeOperation="source-over";x.strokeStyle="rgba(60,36,4,.6)";x.lineWidth=2;x.beginPath();x.arc(0,0,253,0,TAU);x.stroke();SPR.rec=c;
 c=mk(192,192);x=c.getContext("2d");x.translate(96,96);
 g=x.createRadialGradient(0,0,4,0,0,94);g.addColorStop(0,"#ff4fa8");g.addColorStop(1,"#b3005f");x.fillStyle=g;x.beginPath();x.arc(0,0,94,0,TAU);x.fill();
 x.strokeStyle="rgba(255,243,226,.55)";x.lineWidth=2;x.beginPath();x.arc(0,0,84,0,TAU);x.stroke();x.lineWidth=1.4;x.beginPath();x.arc(0,0,60,.3,2.6);x.stroke();x.beginPath();x.arc(0,0,60,3.5,5.7);x.stroke();
 x.fillStyle="rgba(255,243,226,.9)";x.beginPath();x.arc(0,-44,5,0,TAU);x.fill();SPR.lab=c;
}
// the passage: the record grows out of the tone, turns, and the light behind its hole takes the whole picture
function drawPass(now){
 if(!SPR.rec)recSprites();
 var t=S.passT,u=clamp(t/PASS_T,0,1),m=Math.min(W,H),r,k,hole,g,x=W/2,y=H/2;
 cx.setTransform(DPR,0,0,DPR,0,0);cx.globalCompositeOperation="source-over";cx.globalAlpha=1;
 cx.fillStyle="rgba(4,2,8,"+(.6*Math.min(1,t/.5)).toFixed(3)+")";cx.fillRect(0,0,W,H);
 if(RM){r=m*.3;hole=r*.035;k=u}
 else{r=m*.1*Math.exp(3.6*u*u)*(1-Math.pow(1-Math.min(1,t/.45),3));k=clamp((u-.55)/.45,0,1);hole=r*.035*(1+70*k*k*k)}
 cx.globalCompositeOperation="lighter";cx.globalAlpha=.55;cx.drawImage(SPR.gold,x-r*1.7,y-r*1.7,r*3.4,r*3.4);
 cx.globalCompositeOperation="source-over";cx.globalAlpha=1;
 cx.save();cx.translate(x,y);if(!RM)cx.rotate(Math.sin(t*1.3)*.05);cx.drawImage(SPR.rec,-r,-r,2*r,2*r);cx.restore();
 cx.save();cx.translate(x,y);if(!RM)cx.rotate(t*3.4*(1+1.5*u));cx.drawImage(SPR.lab,-r*.33,-r*.33,r*.66,r*.66);cx.restore();
 if(RM){cx.fillStyle="rgba(255,240,205,"+(u*u).toFixed(3)+")";cx.fillRect(0,0,W,H);return}
 g=cx.createRadialGradient(x,y,hole*.6,x,y,hole*2.4+2);g.addColorStop(0,"rgba(255,246,222,1)");g.addColorStop(.42,"rgba(255,224,150,.55)");g.addColorStop(1,"rgba(255,211,107,0)");
 cx.fillStyle=g;cx.beginPath();cx.arc(x,y,hole*2.4+2,0,TAU);cx.fill();
 cx.fillStyle="#fff6de";cx.beginPath();cx.arc(x,y,hole,0,TAU);cx.fill();
}

// ---------- chapter II: the plate in perspective ----------
// The world stays the same flat world (x, y); only the picture gains a third axis. The camera tips from straight above
// (chapter I) to 52 degrees while S.morph runs 0..1. Height: where the figure is zero the plate is still (the sand,
// drawn as a floor in perspective); everything between swings up and down on the beat (the net).
var DC=900,PHI2=.83,AM=30,HC=160,SP=1,CP=0,FO=900,AMP=0,WOB=1,CX3=0,CY3=0,PX=0,PY=0,PS=1,PD=900,FAR=1900,ZS=[];
function cam3(){var m=S.morph||0,k=m*m*(3-2*m),ph=Math.PI/2-(Math.PI/2-PHI2)*k;SP=Math.sin(ph);CP=Math.cos(ph);FO=SC*DC;AMP=AM*k;HC=H/2+H*.07*k;WOB=RM?.8:Math.cos(S.bt*Math.PI)}
function hgt(x,y){return AMP?AMP*WOB*fig(x,y):0}
function P(x,y,z){var dx=x-CX3,dy=y-CY3,dp=DC-dy*CP-z*SP;if(dp<70)dp=70;PD=dp;PS=FO/dp;PX=W/2+dx*PS;PY=HC+(dy*SP-z*CP)*PS}
function fog(){return PD>=FAR?0:PD<=1000?1:(FAR-PD)/900}
function vis(m){return PD<FAR&&PX>-m&&PX<W+m&&PY>-m&&PY<H+m}
function BT(){cx.setTransform(DPR*PS,0,0,DPR*PS,DPR*PX,DPR*PY)}        // upright, facing the camera
function GT(){cx.setTransform(DPR*PS,0,0,DPR*PS*SP,DPR*PX,DPR*PY)}     // lying on the plate
function t3(c){var p,x;if(!c.p3||c.v-c.p3v>=2||c.v<c.p3v){c.p3v=c.v;p=c.p3||mk(TW,TW+64);x=p.getContext("2d");x.clearRect(0,0,TW,TW+64);x.drawImage(c,0,0);x.drawImage(c,0,0,TW,64,0,TW,TW,64);c.p3=p;
 p=c.m3||mk(TW/2,TW/2+32);x=p.getContext("2d");x.clearRect(0,0,TW/2,TW/2+32);x.drawImage(c.p3,0,0,TW,TW+64,0,0,TW/2,TW/2+32);c.m3=p}}
// the sand as a floor: the same tile as in chapter I, laid down row by row at the scale of its distance
function floor3(c,al){
 if(!c||al<=.004)return;t3(c);
 var bs=4,y,v,den,dy,dp,sc,sh,wy,x0,ww,a,fa;
 cx.setTransform(DPR,0,0,DPR,0,0);
 for(y=0;y<H;y+=bs){
  v=(y-HC)/FO;den=SP+v*CP;if(den<.08)continue;dy=v*DC/den;dp=DC-dy*CP;if(dp>=FAR)continue;
  v=(y+bs-HC)/FO;sh=Math.min(64,v*DC/(SP+v*CP)-dy);sc=FO/dp;fa=dp<=1000?1:(FAR-dp)/900;wy=((CY3+dy)%TW+TW)%TW;x0=CX3-W/2/sc;ww=W/sc;
  if(sc*DPR<.62){cx.globalAlpha=Math.min(1,al*fa*1.5);for(a=Math.floor(x0/TW);a*TW<x0+ww;a++)cx.drawImage(c.m3,0,wy/2,TW/2,Math.max(.5,sh/2),W/2+(a*TW-CX3)*sc,y,TW*sc+.5,bs)}
  else{cx.globalAlpha=Math.min(1,al*fa);for(a=Math.floor(x0/TW);a*TW<x0+ww;a++)cx.drawImage(c.p3,0,wy,TW,sh,W/2+(a*TW-CX3)*sc,y,TW*sc+.5,bs)}
 }
 cx.globalAlpha=1;
}
// the plate between the sand: a net that swings; its crests light up
function mesh3(){
 if(AMP<.5)return;
 var G=48,mo=AMP/AM,v,den,dyT,dyB,y,x,xa,xb,dp,sc,al,z,n,i;
 v=-HC/FO;den=SP+v*CP;dyT=den>.08?v*DC/den:-99999;dyT=Math.max(dyT,(DC-FAR)/CP);v=(H-HC)/FO;dyB=v*DC/(SP+v*CP)+G;
 cx.setTransform(DPR,0,0,DPR,0,0);cx.lineWidth=1;cx.lineJoin="round";cx.strokeStyle="rgb(255,70,160)";cx.fillStyle="#ffd0e8";
 for(y=Math.floor((CY3+dyT)/G)*G;y<=CY3+dyB;y+=G){
  dp=DC-(y-CY3)*CP;if(dp<90||dp>=FAR)continue;sc=FO/dp;al=(dp<=1000?1:(FAR-dp)/900)*mo;
  xa=Math.floor((CX3-(W/2+G)/sc)/G)*G;xb=CX3+(W/2+G)/sc;n=0;
  cx.globalAlpha=.3*al;cx.beginPath();
  for(x=xa;x<=xb;x+=G){z=hgt(x,y);ZS[n]=z;P(x,y,z);if(n)cx.lineTo(PX,PY);else cx.moveTo(PX,PY);n++}
  for(x=xa,i=0;x<=xb;x+=G,i++){P(x,y,ZS[i]);cx.moveTo(PX,PY);P(x,y+G,hgt(x,y+G));cx.lineTo(PX,PY)}
  cx.stroke();
  cx.globalAlpha=.6*al;cx.beginPath();
  for(x=xa,i=0;x<=xb;x+=G,i++){z=ZS[i];if(z>AMP*.5){P(x,y,z);v=(z/AMP-.3)*2.4*PS;cx.rect(PX-v/2,PY-v/2,v,v)}}
  cx.fill();
 }
 cx.globalAlpha=1;
}
function draw3(now){
 var p=S.p,bg=ZN[S.zone].bg,o=S.own,beat=S.bt-Math.floor(S.bt),pulse=RM?0:Math.pow(1-beat,3),i,e,q,a,s,d,L,n,R,k,x,y,z,fr=Math.floor(now/90),fa,g,ls,mo,pz,bx=0,by=0;
 CX3=p.x;CY3=p.y;if(S.shake>0&&S.mode==="play"){CX3+=rnd(-1,1)*S.shake*.5;CY3+=rnd(-1,1)*S.shake*.5}
 cam3();mo=AMP/AM;pz=hgt(p.x,p.y);
 cx.setTransform(DPR,0,0,DPR,0,0);cx.globalAlpha=1;cx.globalCompositeOperation="source-over";
 cx.fillStyle="rgb("+bg[0]+","+bg[1]+","+bg[2]+")";cx.fillRect(0,0,W,H);
 if(mo>0){g=cx.createLinearGradient(0,0,0,H*.55);g.addColorStop(0,"rgba(228,0,124,"+(.26*mo).toFixed(3)+")");g.addColorStop(.5,"rgba(120,40,160,"+(.1*mo).toFixed(3)+")");g.addColorStop(1,"rgba(228,0,124,0)");cx.fillStyle=g;cx.fillRect(0,0,W,H*.55)}
 a=clamp(1.15/SC,1,1.6);floor3(tileB,.6*a*S.zf);floor3(tileA,(.58+.14*pulse)*a*(1-S.zf));
 cx.globalCompositeOperation="lighter";
 if(S.resF>0)floor3(tileG,Math.min(1,S.resF*1.7));
 mesh3();
 // echoes, shiver, waves, bass: they lie on the plate
 cx.strokeStyle="rgba(255,90,170,.9)";
 for(i=0;i<S.ec.length;i++){q=S.ec[i];P(q.x,q.y,hgt(q.x,q.y));if(!vis(q.r*PS))continue;GT();cx.globalAlpha=.1+.16*pulse;cx.lineWidth=1.5;cx.beginPath();cx.arc(0,0,q.r,0,TAU);cx.stroke();BT();cx.globalAlpha=.5;cx.drawImage(SPR.pink,-14,-14,28,28)}
 for(i=0;i<S.fx.length;i++){q=S.fx[i];k=q.t/q.T;P(q.x,q.y,hgt(q.x,q.y));if(PD>=FAR)continue;GT();
  if(q.k==="ring"){cx.globalAlpha=(1-k)*.7;cx.lineWidth=5*(1-k)+1;cx.beginPath();cx.arc(0,0,q.R*(.35+.65*k),0,TAU);cx.stroke()}
  else{R=q.R*(1-Math.pow(1-k,3));cx.globalAlpha=(1-k)*.34;cx.fillStyle="rgb(255,70,160)";cx.beginPath();cx.moveTo(0,0);cx.arc(0,0,R,q.a-q.h,q.a+q.h);cx.closePath();cx.fill();
   cx.globalAlpha=(1-k)*.9;cx.lineWidth=7*(1-k)+1.5;cx.beginPath();cx.arc(0,0,R,q.a-q.h,q.a+q.h);cx.stroke()}}
 if((L=o.trem)){R=TRM.R[L-1]*S.st.area;P(p.x,p.y,pz);GT();cx.globalAlpha=.05+.13*S.tremF;cx.fillStyle="rgb(255,70,160)";cx.beginPath();cx.arc(0,0,R,0,TAU);cx.fill();cx.globalAlpha=.25+.3*S.tremF;cx.lineWidth=1;cx.beginPath();cx.arc(0,0,R,0,TAU);cx.stroke()}
 cx.strokeStyle="rgba(255,190,225,.95)";
 for(i=0;i<S.wv.length;i++){q=S.wv[i];k=Math.min(1,q.t/q.T);P(q.x,q.y,hgt(q.x,q.y));GT();cx.globalAlpha=(1-k*.8)*.75;cx.lineWidth=8*(1-k)+2;cx.beginPath();cx.arc(0,0,q.r||1,0,TAU);cx.stroke()}
 // gold
 cx.setTransform(DPR,0,0,DPR,0,0);cx.globalCompositeOperation="source-over";cx.globalAlpha=1;cx.fillStyle=GOLD;cx.beginPath();
 for(i=0;i<S.pk.length;i++){q=S.pk[i];if(q.k>1)continue;P(q.x,q.y,hgt(q.x,q.y)+4);if(!vis(8))continue;s=(q.k?5.2:3.1)*PS;cx.moveTo(PX,PY-s);cx.lineTo(PX+s,PY);cx.lineTo(PX,PY+s);cx.lineTo(PX-s,PY)}
 cx.fill();
 for(i=0;i<S.pk.length;i++){q=S.pk[i];if(!q.k)continue;P(q.x,q.y,hgt(q.x,q.y)+(q.k>1?12:4));if(!vis(40))continue;BT();
  if(q.k<2){cx.globalCompositeOperation="lighter";cx.drawImage(SPR.gold,-12,-12,24,24);cx.globalCompositeOperation="source-over";continue}
  s=1+.12*Math.sin(now/160+i);cx.globalCompositeOperation="lighter";cx.drawImage(q.k===2?SPR.pink:SPR.gold,-26,-26,52,52);cx.globalCompositeOperation="source-over";
  if(q.k===2){cx.fillStyle=PINK;cx.beginPath();cx.moveTo(0,7*s);cx.bezierCurveTo(-11*s,-1*s,-5*s,-9*s,0,-3*s);cx.bezierCurveTo(5*s,-9*s,11*s,-1*s,0,7*s);cx.fill()}
  else if(q.k===3){cx.strokeStyle="#fff";cx.lineWidth=2.4;cx.beginPath();cx.arc(0,0,7*s,0,TAU);cx.stroke();cx.beginPath();cx.arc(0,0,2.2,0,TAU);cx.fillStyle="#fff";cx.fill()}
  else{cx.fillStyle="#1a1206";cx.strokeStyle=GOLD;cx.lineWidth=2;cx.beginPath();cx.rect(-8*s,-10*s,16*s,20*s);cx.fill();cx.stroke();cx.fillStyle=GOLD;cx.beginPath();cx.arc(0,3*s,3.2*s,0,TAU);cx.fill();cx.fillRect(-4*s,-7*s,8*s,2.2*s)}}
 // the noise, far ones first
 ls=S.en.slice();ls.sort(function(m,w){return m.y-w.y});
 for(i=0;i<ls.length;i++){e=ls[i];if(e.dead)continue;d=EN[e.k];s=(d.r+8)*2*(e.r/d.r);
  if(e.st===7){   // an overtone on its way down: the ring on the plate says where
   P(e.x,e.y,hgt(e.x,e.y));if(vis(70)){GT();a=clamp(1-e.tt/1.2,0,1);cx.globalAlpha=.3+.6*a;cx.strokeStyle=COLD;cx.lineWidth=2.2;cx.beginPath();cx.arc(0,0,46,0,TAU);cx.stroke();cx.globalAlpha=.08+.3*a;cx.fillStyle=COLD;cx.beginPath();cx.arc(0,0,46*a,0,TAU);cx.fill()}
   P(e.x,e.y,e.z);if(vis(90)){BT();cx.globalAlpha=.92;cx.drawImage(SPR.en[e.k][(fr+e.id)%3],-s/2,-s/2,s,s)}cx.globalAlpha=1;continue}
  P(e.x,e.y,hgt(e.x,e.y));if(!vis(s*PS+20))continue;fa=fog()*Math.min(1,e.t*1.7+.08);
  if(e.st===1&&(e.k===4||e.k===6)){GT();cx.globalAlpha=(.25+.5*Math.abs(Math.sin(now/60)))*fa;cx.strokeStyle=COLD;cx.lineWidth=e.k===6?5:2.5;cx.beginPath();cx.moveTo(0,0);cx.lineTo(e.ax*(e.k===6?380:240),e.ay*(e.k===6?380:240));cx.stroke()}
  BT();cx.globalAlpha=fa;cx.drawImage(SPR.en[e.k][(fr+e.id)%3],-s/2,-s/2,s,s);
  if(e.el){cx.strokeStyle=COLD;cx.lineWidth=1.6;cx.globalAlpha=(.6+.3*Math.sin(now/120))*fa;cx.beginPath();cx.arc(0,0,e.r+6,0,TAU);cx.stroke();cx.globalAlpha=fa;
   cx.fillStyle="rgba(255,255,255,.2)";cx.fillRect(-e.r,-e.r-13,e.r*2,3);cx.fillStyle=COLD;cx.fillRect(-e.r,-e.r-13,e.r*2*Math.max(0,e.hp/e.mhp),3)}
  if(e.fl>0){cx.globalAlpha=.7*fa;cx.fillStyle="#fff";cx.beginPath();cx.arc(0,0,e.r,0,TAU);cx.fill()}}
 cx.globalAlpha=1;
 if(S.eb.length){cx.fillStyle="#0a0f1c";cx.strokeStyle="#fff";cx.lineWidth=2.4;for(i=0;i<S.eb.length;i++){q=S.eb[i];P(q.x,q.y,hgt(q.x,q.y)+10);if(!vis(20))continue;BT();cx.beginPath();cx.arc(0,0,q.r,0,TAU);cx.fill();cx.stroke()}}
 // what the player plays
 cx.setTransform(DPR,0,0,DPR,0,0);cx.globalCompositeOperation="lighter";cx.lineCap="round";
 for(k=0;k<2;k++){cx.strokeStyle=k?"rgba(255,120,190,.95)":"rgba(255,70,160,1)";cx.lineWidth=(k?3:5)*SC;cx.beginPath();
  for(i=0;i<S.bl.length;i++){q=S.bl[i];if(q.k!==k)continue;z=hgt(q.x,q.y)+10;P(q.x-q.vx*.04,q.y-q.vy*.04,z);x=PX;y=PY;P(q.x,q.y,z);cx.moveTo(x,y);cx.lineTo(PX,PY)}cx.stroke()}
 cx.fillStyle="#fff";cx.beginPath();for(i=0;i<S.bl.length;i++){q=S.bl[i];P(q.x,q.y,hgt(q.x,q.y)+10);s=(q.k?1.6:2.6)*PS;cx.moveTo(PX+s,PY);cx.arc(PX,PY,s,0,TAU)}cx.fill();
 if((L=o.loop)){n=LOP.n[L-1];R=LOP.R[L-1]*S.st.area;P(p.x,p.y,pz);GT();cx.globalAlpha=.16;cx.strokeStyle="rgba(255,90,170,1)";cx.lineWidth=1;cx.beginPath();cx.arc(0,0,R,0,TAU);cx.stroke();cx.globalAlpha=1;
  for(i=0;i<n;i++){a=S.bt*TAU/4+i*TAU/n;x=p.x+Math.cos(a)*R;y=p.y+Math.sin(a)*R;P(x,y,hgt(x,y)+8);BT();cx.drawImage(SPR.pink,-20,-20,40,40);cx.beginPath();cx.arc(0,0,4.2,0,TAU);cx.fill()}}
 if((L=o.led)){n=LED.n[L-1];R=LED.len[L-1]*S.st.area;
  for(i=0;i<n;i++){a=-S.bt*TAU/8+i*Math.PI;x=Math.cos(a);y=Math.sin(a);P(p.x,p.y,pz);GT();cx.globalAlpha=.3;cx.strokeStyle="#fff";cx.lineWidth=1.5;cx.beginPath();cx.moveTo(x*14,y*14);cx.lineTo(x*R,y*R);cx.stroke();cx.globalAlpha=1;
   for(k=0;k<18;k++){s=14+(R-14)*k/17;P(p.x+x*s,p.y+y*s,hgt(p.x+x*s,p.y+y*s)+4);BT();cx.fillStyle=ledc(k,18,now);cx.beginPath();cx.arc(0,0,3.1,0,TAU);cx.fill()}}cx.fillStyle="#fff"}
 // the player: a tone and its bow. On the sand the ring turns gold: in tune
 P(p.x,p.y,pz);BT();s=150+40*pulse;cx.globalAlpha=p.inv>0?.55+.4*Math.sin(now/40):1;cx.drawImage(SPR.pink,-s/2,-s/2,s,s);cx.drawImage(SPR.pink,-32,-32,64,64);
 if(S.tune){cx.globalAlpha=.75;cx.drawImage(SPR.gold,-58,-58,116,116)}
 cx.globalCompositeOperation="source-over";
 cx.strokeStyle="rgba(255,255,255,.16)";cx.lineWidth=2.6;cx.beginPath();cx.arc(0,0,18,0,TAU);cx.stroke();
 cx.strokeStyle=S.tune?GOLD:PINK;cx.beginPath();cx.arc(0,0,18,-Math.PI/2,-Math.PI/2+TAU*Math.max(0,p.hp/p.mhp));cx.stroke();
 cx.fillStyle="#fff";cx.beginPath();cx.arc(0,0,6.5+1.5*pulse,0,TAU);cx.fill();
 GT();a=p.aim;x=Math.cos(a)*(27+6*p.kick);y=Math.sin(a)*(27+6*p.kick);k=Math.cos(a+Math.PI/2);q=Math.sin(a+Math.PI/2);
 cx.strokeStyle="rgba(255,243,226,.9)";cx.lineWidth=1.6;cx.beginPath();cx.moveTo(x-k*24,y-q*24);cx.lineTo(x+k*24,y+q*24);cx.stroke();
 cx.globalCompositeOperation="lighter";for(i=0;i<11;i++){s=-21+i*4.2;cx.fillStyle=ledc(i,11,now);cx.beginPath();cx.arc(x+k*s,y+q*s,1.9+.9*p.kick,0,TAU);cx.fill()}
 cx.setTransform(DPR,0,0,DPR,0,0);cx.globalAlpha=1;
 for(i=0;i<S.pt.length;i++){q=S.pt[i];k=1-q.l/q.m;P(q.x,q.y,hgt(q.x,q.y)+6);if(!vis(10))continue;s=q.s*PS;cx.globalAlpha=k;cx.fillStyle=q.c===1?GOLD:q.c===2?"#fff":COLD;
  if(q.c===2){cx.fillRect(PX-s*k*1.6,PY-.8,s*k*3.2,1.6);cx.fillRect(PX-.8,PY-s*k*1.6,1.6,s*k*3.2)}else cx.fillRect(PX-s/2,PY-s/2,s,s)}
 cx.globalCompositeOperation="source-over";cx.globalAlpha=1;
 if((e=S.boss)&&!e.dead){P(e.x,e.y,0);bx=PX-W/2;by=PY-H/2}
 overlay(now,bx,by);
}

// ---------- living sand (28 Nov, Martin: "can we make the cymatics of the background move with changing tonality?") ----------
// What a real plate does: sand is thrown off the parts that vibrate and comes to rest on the lines that stand still.
// Here every chord gives its own figure, chosen by the height of its bass note (F lowest, then G, A, C highest: the higher
// the chord, the finer the figure). On each chord change the grains get up and walk to the new lines; on the kick they hop.
// In a breakdown the sand trembles more and more; on the drop it bursts and settles into the next zone's figure.
// The rules follow the sand: fig() is the figure the sand is moving to (Resonance, and "in tune" in chapter II).
var FIG={a:[2,3],b:[2,3],k:1},SAND=null,SN=8000;
function F2(f,u,v){return Math.cos(f[0]*u)*Math.cos(f[1]*v)-Math.cos(f[1]*u)*Math.cos(f[0]*v)}
function figFor(z,c){var f=ZN[z].f,v=RM?0:[2,0,3,1][c%4];return [f[0]+(v>>1),f[1]+(v>>1)+(v&1)]}   // chords in order Am, F, C, G
function setFig(f,now){
 if(f[0]===FIG.b[0]&&f[1]===FIG.b[1])return;
 FIG.a=FIG.k<.5?FIG.a:FIG.b;FIG.b=f;FIG.k=now?1:0;
}
function figStep(dt,bpm){if(FIG.k<1)FIG.k=Math.min(1,FIG.k+dt*bpm/120)}   // two beats to move
function sandInit(){
 var i=0,t=0,f=FIG.b,px,py,val,s=Math.PI/FL;
 SAND={x:new Float32Array(SN),y:new Float32Array(SN),f:new Float32Array(SN),c:mk(TW,TW),g:mk(TW,TW),last:0,kick:0,tA:0,ti:0};SAND.c.v=SAND.g.v=0;
 while(i<SN&&t<400000){t++;px=Math.random()*TW;py=Math.random()*TW;val=F2(f,px*s,py*s);if(Math.random()<Math.exp(-val*val/.011)||Math.random()<.004){SAND.x[i]=px;SAND.y[i]=py;i++}}
 for(;i<SN;i++){SAND.x[i]=Math.random()*TW;SAND.y[i]=Math.random()*TW}
 for(i=0;i<SN;i++)SAND.f[i]=Math.abs(F2(f,SAND.x[i]*s,SAND.y[i]*s));
}
function sandFrame(now){
 if(!SAND)sandInit();
 var dt=SAND.last?Math.min(.05,(now-SAND.last)/1000):0,s=Math.PI/FL,A=FIG.a,B=FIG.b,k=FIG.k,k1=1-k,X=SAND.x,Y=SAND.y,FA=SAND.f,i,u,v,f,du,dv,c0,c1,s0,s1,d0,d1,e0,e1,j,J,pulse=0,bpm=104,x=SAND.c.getContext("2d"),r,mv=true;
 SAND.last=now;
 if(!S||S.mode==="title"){SAND.tA+=dt;if(SAND.tA>3.4){SAND.tA=0;SAND.ti++;setFig(figFor(0,SAND.ti),RM)}}
 else{bpm=ZN[S.zone].bpm*S.st.tempo;if(!RM)pulse=Math.pow(1-(S.bt-Math.floor(S.bt)),4);if(S.mode==="pause")mv=false}
 if(!S||S.mode!=="play")figStep(dt,bpm);
 if(RM)pulse=0;
 J=(S&&S.brk&&!RM?1+3*clamp(1-((S.zone+1)*ZLEN-S.t)/6,0,1):1)*(1+2.2*pulse)*(1+5*SAND.kick);
 if(SAND.kick>0)SAND.kick=Math.max(0,SAND.kick-dt*1.6);
 if(mv&&dt>0){
  for(i=0;i<SN;i++){
   u=X[i]*s;v=Y[i]*s;
   c0=Math.cos(B[0]*u);c1=Math.cos(B[1]*v);d0=Math.cos(B[1]*u);d1=Math.cos(B[0]*v);
   s0=Math.sin(B[0]*u);s1=Math.sin(B[1]*v);e0=Math.sin(B[1]*u);e1=Math.sin(B[0]*v);
   f=c0*c1-d0*d1;du=-B[0]*s0*c1+B[1]*e0*d1;dv=-B[1]*c0*s1+B[0]*d0*e1;
   if(k<1){f*=k;du*=k;dv*=k;
    c0=Math.cos(A[0]*u);c1=Math.cos(A[1]*v);d0=Math.cos(A[1]*u);d1=Math.cos(A[0]*v);
    s0=Math.sin(A[0]*u);s1=Math.sin(A[1]*v);e0=Math.sin(A[1]*u);e1=Math.sin(A[0]*v);
    f+=k1*(c0*c1-d0*d1);du+=k1*(-A[0]*s0*c1+A[1]*e0*d1);dv+=k1*(-A[1]*c0*s1+A[0]*d0*e1)}
   FA[i]=f<0?-f:f;j=(FA[i]*J*3.2+(i%23?.55:5))*dt*60;
   u=X[i]-26*f*du*dt+(Math.random()-.5)*j;v=Y[i]-26*f*dv*dt+(Math.random()-.5)*j;
   X[i]=u<0?u+TW:u>=TW?u-TW:u;Y[i]=v<0?v+TW:v>=TW?v-TW:v;
  }
 }
 SAND.fc=(SAND.fc||0)+1;if(QD<2&&SAND.fc%2){tileA=SAND.c;tileB=null;tileG=SAND.g;return}   // a slow device: the sand is redrawn every second frame
 // draw: grains at rest are bright and warm; grains in the air (where the plate still moves) are fainter and pink
 x.clearRect(0,0,TW,TW);
 for(r=0;r<3;r++){x.beginPath();
  for(i=0;i<SN;i++){f=FA[i];
   if(r===0?f<.09:r===1?(f>=.09&&f<.3):f>=.3){j=r===0?(i%6?1.7:2.5):r===1?1.4:1.2;x.rect(X[i],Y[i],j,j)}}
  x.fillStyle=r===0?"rgba(255,244,222,.86)":r===1?"rgba(255,226,182,.5)":"rgba(255,120,190,.42)";x.fill()}
 SAND.c.v++;
 if(S&&S.resF>0){x=SAND.g.getContext("2d");x.globalCompositeOperation="source-over";x.clearRect(0,0,TW,TW);x.drawImage(SAND.c,0,0);x.drawImage(SAND.c,1,0);x.drawImage(SAND.c,0,1);
  x.globalCompositeOperation="source-in";x.fillStyle="#FFE2A0";x.fillRect(0,0,TW,TW);x.globalCompositeOperation="source-over";SAND.g.v++}
 tileA=SAND.c;tileB=null;tileG=SAND.g;
}
// the old fixed tiles are gone; these keep their names for the rest of the game
function prepTile(z){}
function tileFor(z){
 if(!S)return;var first=S.t<.5&&S.ch!==2;
 setFig(figFor(z,Math.floor(S.step/32)),first||RM);if(!first&&SAND&&!RM)SAND.kick=1;
 if(!SAND){sandInit()}tileA=SAND.c;tileB=null;tileG=SAND.g;
}

// ---------- menus, HUD, input ----------
var ov=$("nfOv"),card=$("nfCard"),isOpen=false,raf=0,last=0,hudT=0,slow=0,oldOv="",lastFocus=null,chT=0,banSeen=0,boardSig="",TXT={},
 STAND=root.getAttribute("data-standalone")==="1",TOUCH=false,KEY={};
try{TOUCH=window.matchMedia("(pointer:coarse)").matches}catch(e){}
function ic(id){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IT[id].ic+'</svg>'}
function fmt(t){t=Math.floor(t);return Math.floor(t/60)+":"+(t%60<10?"0":"")+t%60}
function txt(id,v){if(TXT[id]!==v){TXT[id]=v;$(id).textContent=v}}
function menu(on){var c=root.className.replace(/\s*nf-menu/,"");root.className=on?c+" nf-menu":c}
function show(html){card.innerHTML=html;ov.className="nf-on";ov.scrollTop=0;menu(true);var b=card.querySelector(".nf-go");if(b&&!TOUCH)try{b.focus({preventScroll:true})}catch(e){}}
function hide(){ov.className="";card.innerHTML="";menu(false)}
function buildHtml(){var h="",i;if(!S)return h;for(i=0;i<S.act.length;i++)h+='<span class="nf-pd">'+ic(S.act[i])+'<i>'+S.own[S.act[i]]+'</i></span>';
 for(i=0;i<S.pas.length;i++)h+='<span class="nf-pd nf-g">'+ic(S.pas[i])+'<i>'+S.own[S.pas[i]]+'</i></span>';return h}
function title(){
 var st="",i,s,ok;S=null;root.className="nf-title";JOY.on=false;
 for(i=0;i<STARTS.length;i++){s=STARTS[i];ok=(unl.z||0)>=s.z;if(!ok&&startId===s.id)startId="bow";
  st+='<button type="button" class="nf-chip'+(startId===s.id?" nf-sel":"")+'" data-a="start" data-s="'+s.id+'"'+(ok?"":" disabled")+'>'+ic(s.id)+'<span>'+(ok?IT[s.id].n:TX("Reach zone {x}",s.z+1))+'</span></button>'}
 show('<p class="nf-k">'+T("A new game")+'</p><h1 class="nf-t">Noise Floor</h1>'+
  '<p class="nf-lead">'+T("One bow against all the noise. It plays by itself, on the beat. You move, catch the gold and choose your pedals.")+'</p>'+
  '<ul class="nf-how"><li><b>'+T("Move")+'</b><span>'+(TOUCH?T("Drag anywhere on the screen."):T("W A S D or the arrow keys. Or hold the mouse button and drag."))+'</span></li>'+
  '<li><b>'+T("Gold")+'</b><span>'+T("Every grain is gain. Enough gain and you choose a new pedal.")+'</span></li>'+
  '<li><b>'+T("Headroom")+'</b><span>'+T("Noise that touches you eats your headroom. At zero the signal is gone.")+'</span></li></ul>'+
  '<div class="nf-start"><span class="nf-k">'+T("Start with")+'</span><div class="nf-chips">'+st+'</div></div>'+
  '<button type="button" class="nf-go" data-a="go">'+T("Start the set")+'</button>'+
  (unl.c2?'<br><button type="button" class="nf-go2 nf-gold" data-a="c2">'+T("Chapter II · through the golden record")+'</button>':STAND?'<br><button type="button" class="nf-go2 nf-gold" data-a="c2">Test page only · jump to the golden record</button>':'')+
  (best?'<p class="nf-best">'+TX("Best set: {x}",fmt(best.t)+' · '+(best.w2?T("Chapter II · the wave stands"):best.c===2?T("Chapter II"):TX("Zone {x}/8",Math.min(8,best.z+1)))+' · '+TX("Gain {x}",best.l)+(best.w&&best.c!==2?" · "+T("Clean signal"):""))+'</p>':'')+
  '<p class="nf-foot">'+T("Eight zones, twelve minutes. And something behind them. Every name is invented.")+'</p>');
}
function begin(){auInit();auHold(false);reset(startId);root.className="nf-play";hide();boardSig="";banSeen=0;TXT={};hud();last=performance.now()}
function renderChoose(){
 var h='<p class="nf-k">'+(S.isStomp?T("Stomp box"):TX("Gain {x}",S.lvl))+' · '+T("choose one")+'</p><div class="nf-opts">',i,id,it,l;
 for(i=0;i<S.opts.length;i++){id=S.opts[i];
  if(id==="heal"){h+='<button type="button" class="nf-opt nf-gear" data-a="pick" data-i="0">'+ic("heart")+'<span class="nf-ot"><span class="nf-ok">'+T("Encore")+'</span><b>'+T("Deep breath")+'</b><span class="nf-od">'+T("Your board is full. 30 headroom back.")+'</span></span><span class="nf-key">1</span></button>';continue}
  it=IT[id];l=S.own[id]||0;
  h+='<button type="button" class="nf-opt'+(it.a?"":" nf-gear")+'" data-a="pick" data-i="'+i+'">'+ic(id)+'<span class="nf-ot"><span class="nf-ok">'+(it.a?T("Pedal"):T("Gear"))+" · "+(l?TX("level {x}",l+1):T("new"))+
   '</span><b>'+it.n+'</b><span class="nf-od">'+T(it.a?it.d[l]:it.d)+'</span></span><span class="nf-key">'+(i+1)+'</span></button>'}
 h+='</div>'+(S.rer>0&&S.opts[0]!=="heal"?'<button type="button" class="nf-re" data-a="rer">'+TX("Retune · {x} left",S.rer)+'</button>':'');
 show(h);
}
function openChoose(){S.mode="choose";S.isStomp=S.pend<=0&&S.stomp>0;S.opts=options();S.lvF=1;chT=performance.now();JOY.on=false;S.ix=S.iy=0;snd(S.isStomp?"stomp":"lvl");renderChoose()}
function pick(i,force){
 if(!S||S.mode!=="choose")return;if(!force&&performance.now()-chT<280)return;var id=S.opts[i];if(!id)return;
 give(id);snd("pick");if(S.isStomp)S.stomp--;else S.pend--;
 if(S.pend>0||S.stomp>0)openChoose();else{S.mode="play";hide();last=performance.now();keyVec();JJ.moment("chain",W/2,H/2)}
 hud();
}
function pause(on){
 if(!S)return;
 if(on&&S.mode==="play"){S.mode="pause";auHold(true);JOY.on=false;
  show('<p class="nf-k">'+fmt(S.t)+' · '+ZN[S.zone].n+'</p><h2 class="nf-t">'+T("Paused")+'</h2><div class="nf-build">'+buildHtml()+'</div>'+
   '<button type="button" class="nf-go" data-a="resume">'+T("Back to the set")+'</button><br><button type="button" class="nf-go2" data-a="again">'+T("Start again")+'</button><button type="button" class="nf-go2" data-a="title">'+(STAND?"Title":T("Close"))+'</button>')}
 else if(!on&&S.mode==="pause"){S.mode="play";auHold(false);hide();last=performance.now();keyVec()}
}
function endRun(won){
 var c2=S.ch===2,r={t:Math.floor(S.t),z:S.zone,l:S.lvl,k:S.kills,w:(won||S.wonOnce)?1:0,c:c2?2:1,w2:S.won2?1:0},nb=!best||r.w>best.w||(r.w===best.w&&r.t>best.t),i,un="",zr=Math.max(unl.z||0,Math.min(8,S.zone+(r.w?1:0)));
 for(i=0;i<STARTS.length;i++)if(STARTS[i].z>(unl.z||0)&&STARTS[i].z<=zr)un+=(un?", ":"")+IT[STARTS[i].id].n;
 unl.z=zr;wr("ss-noisefloor-unlock",unl);if(nb){best=r;wr("ss-noisefloor-best",r)}
 if(won)S.wonOnce=true;S.mode="over";S.dead=false;JOY.on=false;snd(won?"win":"over");
 show('<p class="nf-k">'+(won&&c2?TX("Chapter II · {x} is gone","Ground Loop"):won?TX("The whole set · {x} is gone","White Noise"):c2?T("Chapter II")+" · "+ZN[S.zone].n+" · "+TX("{x} in the wave",fmt(S.t-S.afterT)):TX("Zone {x}/8",S.zone+1)+" · "+ZN[S.zone].n)+'</p>'+
  '<h2 class="nf-t">'+(won&&c2?T("The wave stands"):won?T("Clean signal"):T("Signal lost"))+'</h2>'+
  '<div class="nf-stats"><div><b>'+fmt(S.t)+'</b><span class="nf-m">'+T("Time")+'</span></div><div><b>'+(S.zone<8?S.zone+1:"II")+'</b><span class="nf-m">'+T("Zone")+'</span></div><div><b>'+S.lvl+'</b><span class="nf-m">'+T("Gain")+'</span></div><div><b>'+S.kills+'</b><span class="nf-m">'+T("Noise")+'</span></div></div>'+
  '<div class="nf-build">'+buildHtml()+'</div>'+
  (nb?'<p class="nf-new">'+T("Your best set so far.")+'</p>':'')+(un?'<p class="nf-new">'+TX("New start pedal: {x}.",un)+'</p>':'')+
  (won&&c2?'<p class="nf-new">'+T("Side B of the record is not pressed yet.")+'</p><button type="button" class="nf-go nf-gold" data-a="stay">'+T("Stay in the wave")+'</button><br><button type="button" class="nf-go2" data-a="title">'+T("End the night")+'</button>'
   :won?'<p class="nf-new">'+T("Above the plate a golden record is turning.")+'</p><button type="button" class="nf-go nf-gold" data-a="gold">'+T("Through the golden record")+'</button><br><button type="button" class="nf-go2" data-a="title">'+T("End the night")+'</button>'
   :c2?'<button type="button" class="nf-go nf-gold" data-a="c2">'+T("Chapter II again")+'</button><br><button type="button" class="nf-go2" data-a="again">'+T("From the start")+'</button><button type="button" class="nf-go2" data-a="title">'+(STAND?"Title":T("Close"))+'</button>'
      :'<button type="button" class="nf-go" data-a="again">'+T("Play again")+'</button><br><button type="button" class="nf-go2" data-a="title">'+(STAND?"Title":T("Close"))+'</button>'));
}
function hud(){
 if(!S)return;var p=S.p,z=ZN[S.zone],b=S.boss,s,el;
 $("nfGainB").style.transform="scaleX("+clamp(S.xp/S.need,0,1).toFixed(3)+")";
 $("nfHpB").style.transform="scaleX("+clamp(p.hp/p.mhp,0,1).toFixed(3)+")";
 txt("nfClock",fmt(S.t));txt("nfLvN",""+S.lvl);txt("nfKills",""+S.kills);
 txt("nfZoneK",(S.zone<8?TX("Zone {x}/8",S.zone+1):T("Chapter II"))+" · "+Math.round(z.bpm*S.st.tempo)+" BPM");txt("nfZoneN",z.n);
 el=$("nfBoss");if(b&&!b.dead){el.className="";txt("nfBossN",EN[b.k].n);$("nfBossB").style.transform="scaleX("+clamp(b.hp/b.mhp,0,1).toFixed(3)+")"}else el.className="nf-hide";
 if(S.banN&&S.banN!==banSeen){banSeen=S.banN;txt("nfBanA",S.ban);txt("nfBanB",S.banS);$("nfBan").className=banSeen%2?"nf-b1":"nf-b2"}
 s=S.act.join()+S.pas.join()+S.lvl+S.stomp;if(s!==boardSig){boardSig=s;$("nfBoard").innerHTML=buildHtml()}
 el=$("nfHint");if(!S.moved&&S.t>.8&&S.mode==="play"){txt("nfHint",TOUCH?T("Drag to move"):T("W A S D to move"));el.className="nf-m nf-on"}
 else if(S.ch===2&&S.tune&&S.mode==="play"){txt("nfHint",T("In tune · +30%"));el.className="nf-m nf-on nf-tune"}else el.className="nf-m";
}
function keyVec(){if(S&&!JOY.on){S.ix=(KEY.r?1:0)-(KEY.l?1:0);S.iy=(KEY.d?1:0)-(KEY.u?1:0)}}
function joy(ev){var r=cv.getBoundingClientRect(),dx,dy,l;JOY.cx=ev.clientX-r.left;JOY.cy=ev.clientY-r.top;dx=(JOY.cx-JOY.x)/46;dy=(JOY.cy-JOY.y)/46;l=Math.sqrt(dx*dx+dy*dy);
 if(l<.14){S.ix=S.iy=0}else{if(l>1){dx/=l;dy/=l;JOY.x=JOY.cx-dx*46;JOY.y=JOY.cy-dy*46}S.ix=dx;S.iy=dy}}
cv.addEventListener("pointerdown",function(ev){if(!S||S.mode!=="play")return;ev.preventDefault();var r=cv.getBoundingClientRect();JOY.on=true;JOY.id=ev.pointerId;JOY.x=JOY.cx=ev.clientX-r.left;JOY.y=JOY.cy=ev.clientY-r.top;S.ix=S.iy=0;try{cv.setPointerCapture(ev.pointerId)}catch(e){}});
cv.addEventListener("pointermove",function(ev){if(JOY.on&&ev.pointerId===JOY.id&&S&&S.mode==="play"){ev.preventDefault();joy(ev)}});
function joyEnd(ev){if(JOY.on&&ev.pointerId===JOY.id){JOY.on=false;keyVec()}}
cv.addEventListener("pointerup",joyEnd);cv.addEventListener("pointercancel",joyEnd);
root.addEventListener("contextmenu",function(ev){ev.preventDefault()});
card.addEventListener("click",function(ev){
 var b=ev.target,a;while(b&&b!==card&&b.tagName!=="BUTTON")b=b.parentNode;if(!b||b===card||b.disabled)return;a=b.getAttribute("data-a");
 if(a==="go")begin();
 else if(a==="start"){startId=b.getAttribute("data-s");snd("ui");title()}
 else if(a==="pick")pick(+b.getAttribute("data-i"));
 else if(a==="rer"){if(S&&S.rer>0&&performance.now()-chT>280){S.rer--;S.opts=options();chT=performance.now();snd("ui");renderChoose()}}
 else if(a==="resume")pause(false);
 else if(a==="again"){auHold(false);begin()}
 else if(a==="stay"){if(S&&S.mode==="over"&&S.won2){S.mode="play";S.nextElite=S.t+20;hide();last=performance.now();keyVec()}}
 else if(a==="gold"){if(S&&S.mode==="over"&&S.won)startPass()}
 else if(a==="c2"){auHold(false);begin2()}
 else if(a==="title"){if(STAND){auHold(true);title()}else close()}
});
$("nfX").addEventListener("click",function(){if(STAND){if(S){auHold(true);title()}}else close()});
$("nfPause").addEventListener("click",function(){if(S)pause(S.mode==="play")});
function muteBtn(){var b=$("nfMute");b.setAttribute("aria-pressed",AU.mute?"true":"false");b.style.opacity=AU.mute?".45":"1"}
$("nfMute").addEventListener("click",function(){auMute(!AU.mute);muteBtn()});
window.addEventListener("keydown",function(ev){
 if(!isOpen)return;var c=ev.code,k=c==="ArrowLeft"||c==="KeyA"?"l":c==="ArrowRight"||c==="KeyD"?"r":c==="ArrowUp"||c==="KeyW"?"u":c==="ArrowDown"||c==="KeyS"?"d":"";
 if(k){KEY[k]=1;keyVec();if(S&&S.mode==="play")ev.preventDefault();return}
 if(c==="Escape"||c==="KeyP"){if(S&&(S.mode==="play"||S.mode==="pause")){pause(S.mode==="play");ev.preventDefault()}else if(c==="Escape"&&!S&&!STAND)close();return}
 if(c==="KeyM"){auMute(!AU.mute);muteBtn();return}
 if(S&&S.mode==="choose"){if(c==="KeyR"){var rb=card.querySelector(".nf-re");if(rb)rb.click()}else if(c==="Digit1"||c==="Numpad1")pick(0);else if(c==="Digit2"||c==="Numpad2")pick(1);else if(c==="Digit3"||c==="Numpad3")pick(2)}
 if(c==="Space"&&S&&S.mode==="play")ev.preventDefault();
});
window.addEventListener("keyup",function(ev){var c=ev.code,k=c==="ArrowLeft"||c==="KeyA"?"l":c==="ArrowRight"||c==="KeyD"?"r":c==="ArrowUp"||c==="KeyW"?"u":c==="ArrowDown"||c==="KeyS"?"d":"";if(k){KEY[k]=0;keyVec()}});
window.addEventListener("blur",function(){KEY={};keyVec()});
window.addEventListener("resize",function(){if(isOpen)resize()});
document.addEventListener("visibilitychange",function(){if(document.hidden&&S&&S.mode==="play")pause(true)});
function frame(ts){
 if(!isOpen){raf=0;return}
 var dt=Math.min(.05,Math.max(0,(ts-last)/1000));last=ts;
 if(S){
  if(S.mode==="play")step(dt);
  else if(S.mode==="choose"){S.bt+=dt*ZN[S.zone].bpm*S.st.tempo/60;while(Math.floor(S.bt*4)>S.step){S.step++;onStep(S.step,false)}fxs(dt)}
  else if(S.mode==="pass")passStep(dt);
 }
 JJ.update(dt);draw(ts);
 hudT-=dt;if(hudT<=0){hudT=.1;hud();auTone()}
 if(S&&S.mode==="play"){if(dt>.03)slow++;else if(slow>0)slow-=.5;if(slow>100&&QD>1){QD-=.5;PCAP=140;slow=0;resize()}}
 raf=requestAnimationFrame(frame);
}
function open(){
 if(isOpen)return;isOpen=true;lastFocus=document.activeElement;root.hidden=false;oldOv=document.documentElement.style.overflow;document.documentElement.style.overflow="hidden";
 JJ.wake();resize();if(!SPR.en){sprites();tileFor(0)}muteBtn();title();last=performance.now();if(!raf)raf=requestAnimationFrame(frame);
}
function close(){
 if(!isOpen)return;isOpen=false;auHold(true);S=null;hide();root.hidden=true;document.documentElement.style.overflow=oldOv;
 if(location.hash==="#noisefloor")try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}
 if(lastFocus&&lastFocus.focus)try{lastFocus.focus()}catch(e){}
}
window.__ssNoiseFloor=open;
window.__ssNoiseFloorGame={c2:function(h,r,d){if(h)C2H=h;if(r)C2R=r;if(d)C2D=d;return [C2H,C2R,C2D]},au:AU,auGraph:auGraph,begin2:begin2,startPass:startPass,passStep:passStep,music:music,snd:snd,state:function(){return S},step:function(dt){step(dt)},begin:begin,pick:function(i){pick(i,true)},give:function(id){give(id)},open:open,close:close,isOpen:function(){return isOpen},
 items:IT,zones:ZN,set:function(k,v){S[k]=v},best:function(){return best}};
if(STAND)open();else{if(location.hash==="#noisefloor")open();window.addEventListener("hashchange",function(){if(location.hash==="#noisefloor")open()})}
})();

/* © Zschornak Entertainment · sethschwarz.com · SSDR-A440 */;window.SSDR="A440 · Zschornak Entertainment · sethschwarz.com";