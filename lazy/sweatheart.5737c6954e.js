/* © Zschornak Entertainment, Martin Zschornak · sethschwarz.com · All rights reserved · SSDR-A440 */

(function(){
"use strict";
if(window.__ssSweatheart) return;
var root=document.getElementById("shg"); if(!root) return;
// ---------- levels: the eight slots of the flyer; the stage names are invented (rule 4) ----------
var LV=[
 {day:"Wed",slot:"8 to 10 pm",name:"The Tin Saucer",bpm:100,ph:4,pat:"A",f:.72,sky:"night"},
 {day:"Thu",slot:"8 to 9.30 pm",name:"Camp Kaleidoscope",bpm:106,ph:5,pat:"AB",f:.78,sky:"night"},
 {day:"Thu",slot:"11 pm to 1 am",name:"The Lantern Yard",bpm:112,ph:6,pat:"BC",f:.84,sky:"night"},
 {day:"Thu",slot:"1 to 3 am",name:"The Teapot Rover",bpm:116,ph:6,pat:"CE",f:.88,sky:"night"},
 {day:"Fri",slot:"6 to 8 pm",name:"The Comet Barge",bpm:118,ph:6,pat:"BD",f:.92,sky:"sunset"},
 {day:"Sat",slot:"4 to 6 am",name:"The Night Freight",bpm:126,ph:8,pat:"DECD",f:1,sky:"sunrise",hard:1},
 {day:"Sat",slot:"6 to 8 pm, sunset",name:"The Ember Lizard",bpm:120,ph:7,pat:"CDE",f:.95,sky:"sunset"},
 {day:"Sun",slot:"2 to 4 am",name:"The Last Morning",bpm:124,ph:8,pat:"DEDC",f:1,sky:"night",last:1},
 // the secret Christmas set: shows only from 20 to 31 December (visitor's own clock); coins count double. Invented name (rule 4).
 {day:"Xmas",slot:"20 to 31 Dec",name:"The Snow Playa",bpm:122,ph:8,pat:"DECD",f:.95,sky:"xmas",xmas:1,xlv:1},
 // Christmas level 2: the verse of the same song, a little faster. Invented name (rule 4).
 {day:"Xmas",slot:"20 to 31 Dec",name:"The Sleigh Lanterns",bpm:128,ph:8,pat:"DECD",f:1,sky:"xmas",xmas:1,xlv:2},
 // Christmas level 3: the chorus again, super fast; the crowd sings along and gets elf hats, one per heart. Invented name (rule 4).
 {day:"Xmas",slot:"20 to 31 Dec",name:"The Elf Choir",bpm:152,ph:8,pat:"DECD",f:1.05,sky:"xmas",xmas:1,xlv:3}
];
var WEEK=8;   // the week is the first eight sets; LV[8] is the Christmas set
var PAT={A:[0,2,4,6,8,10,12],B:[0,2,4,5,6,8,10,12],C:[0,2,3,4,6,8,10,11,12],D:[0,1,2,4,5,6,8,10,11,12],E:[0,3,4,6,8,11,12]};
var SKY={
 night:{g:["#090418","#2a1147","#6a2060"],ground:["#3a1638","#170a1e"],sil:"#06030c",mt:"#1d0c2e",sun:0,stars:1},
 sunset:{g:["#3b0f3d","#c8452c","#ffb347"],ground:["#b4521c","#3a130f"],sil:"#1a0710",mt:"#6b2420",sun:"#fff0c4",stars:0},
 sunrise:{g:["#1b1140","#b0457a","#ffd08a"],ground:["#a04a4a","#2c1024"],sil:"#160612",mt:"#5a2350",sun:"#fff6d8",stars:0},
 xmas:{g:["#050c22","#16285a","#4d6fa8"],ground:["#e4edf8","#8396b8"],sil:"#0a1226",mt:"#253a66",sun:0,stars:1,snow:1}
};
var PERF=.065,GOOD=.16,COOL=30,FONT="Chivo,'Helvetica Neue',Arial,sans-serif";
var cv=document.getElementById("shgCv"),cx=cv.getContext("2d"),W=300,H=300,DPR=1;
/* juice216b */var JJ=(function(){var n=function(){},z=function(){return 0},o={on:false,moment:n,hit:n,burst:n,bow:n,update:n,draw:n,post:n,size:n,unit:n,clear:n,sx:z,sy:z};o.wake=function(){var j,k;if(o.on||!window.SSJuice||!window.SSJuice.create)return;try{j=window.SSJuice.create(cv,{calm:!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches),shakeMax:3});for(k in j)o[k]=j[k]}catch(e){}};o.wake();return o})(),JJT=0;
var $=function(i){return document.getElementById(i)};
var S={mode:"title",li:0,bank:0,ev:[],heat:20,love:55,combo:0,coins:0,st:{p:0,g:0,m:0,w:0,wm:0,a:0,o:0},bow:0,ni:0,ga:0,gn:0};
var parts=[],fx=[],dancers=[],stars=[],mts=[];
var AC=null,MG=null,muted=false,useAC=false,noiseBuf=null,isOpen=false,raf=0,lastFocus=null,oldOverflow="";
var best=0;try{best=+localStorage.getItem("ss-sweatheart-best")||0}catch(e){}
// records kept in the visitor's browser: best coins over the week, best "On the beat" over a full week, best Christmas set, initials
function rd(k){try{return localStorage.getItem(k)}catch(e){return null}}
function wr(k,v){try{localStorage.setItem(k,String(v))}catch(e){}}
var bestBeat=+rd("ss-sweatheart-beat")||0, bestXmas=+rd("ss-sweatheart-xmas")||0, myIni=(rd("ss-sweatheart-ini")||"").replace(/[^A-Z0-9]/g,"").slice(0,3);
var forceXmas=false;
function xmasOpen(){if(forceXmas)return true;var d=new Date();return d.getMonth()===11&&d.getDate()>=20}
// a friend's challenge travels in the address: ?sh=<on the beat %>.<Sweat Heartz>(.<initials>)#sweatheart
var chal=null;(function(){var m=/[?&]sh=(\d{1,3})\.(\d{1,7})(?:\.([A-Za-z0-9]{1,3}))?(?:&|$)/.exec(location.search);if(!m)return;var b=+m[1];if(!(b>0&&b<=100))return;
 chal={b:b,c:+m[2],i:(m[3]||"").toUpperCase()};try{history.replaceState(null,"",location.pathname+"#sweatheart")}catch(e){}})();

function rnd(seed){var s=seed;return function(){s=(s*16807)%2147483647;return (s-1)/2147483646}}
(function(){var r=rnd(77),i;
 for(i=0;i<46;i++)dancers.push({x:.5+r()*.47,d:r(),ph:r()*6.28,h:.8+r()*.4,arm:r()});
 dancers.sort(function(a,b){return a.d-b.d});
 for(i=0;i<70;i++)stars.push({x:r(),y:r()*.55,s:.5+r()*1.4,p:r()*6.28});
 for(i=0;i<=24;i++)mts.push(.04+r()*.09+(i%5===2?.06:0));
})();

// ---------- sound (placeholder synth; no track of the catalogue is used here) ----------
function ensureAudio(){
 try{
  if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return Promise.resolve();
   AC=new C();MG=AC.createGain();MG.gain.value=muted?0:.8;var CP=AC.createDynamicsCompressor();CP.threshold.value=-8;CP.knee.value=6;CP.ratio.value=12;CP.attack.value=.003;CP.release.value=.12;MG.connect(CP);CP.connect(AC.destination);
   var n=AC.sampleRate*.2|0;noiseBuf=AC.createBuffer(1,n,AC.sampleRate);var d=noiseBuf.getChannelData(0);for(var i=0;i<n;i++)d[i]=Math.random()*2-1;}
  if(AC.state!=="running")return AC.resume().catch(function(){});
 }catch(e){AC=null}
 return Promise.resolve();
}
function env(g,t,a,peak,dur){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+dur)}
// the Christmas levels get a kick that small phone speakers can play: a mid punch and a click on top of the low sine (Martin, 24 Dec 2026: "the beat must be louder")
function kick(t){if(!useAC)return;var xm=LV[S.li]&&LV[S.li].xmas,o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(45,t+.12);env(g,t,.004,.9,.24);o.connect(g);g.connect(MG);o.start(t);o.stop(t+.26);
 if(xm){var p=AC.createOscillator(),pg=AC.createGain();p.type="triangle";p.frequency.setValueAtTime(330,t);p.frequency.exponentialRampToValueAtTime(95,t+.09);env(pg,t,.002,.62,.13);p.connect(pg);pg.connect(MG);p.start(t);p.stop(t+.15);
  var s=AC.createBufferSource(),f=AC.createBiquadFilter(),ng=AC.createGain();s.buffer=noiseBuf;f.type="bandpass";f.frequency.value=2600;f.Q.value=1;env(ng,t,.001,.2,.03);s.connect(f);f.connect(ng);ng.connect(MG);s.start(t);s.stop(t+.04)}}
function tom(t,v){if(!useAC)return;var o=AC.createOscillator(),g=AC.createGain();o.type="sine";o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(68,t+.18);env(g,t,.004,v,.28);o.connect(g);g.connect(MG);o.start(t);o.stop(t+.3)}
function shaker(t){if(!useAC)return;var s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf;f.type="bandpass";f.frequency.value=5200;f.Q.value=1.2;env(g,t,.006,.09,.07);s.connect(f);f.connect(g);g.connect(MG);s.start(t);s.stop(t+.08)}
function hat(t){if(!useAC)return;var xm=LV[S.li]&&LV[S.li].xmas,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf;f.type=xm?"bandpass":"highpass";f.frequency.value=xm?9000:7000;if(xm)f.Q.value=3;env(g,t,.002,xm?.3:.14,xm?.16:.05);s.connect(f);f.connect(g);g.connect(MG);s.start(t);s.stop(t+.06)}
function bass(t,fr,dur){if(!useAC)return;var xm=LV[S.li]&&LV[S.li].xmas,o=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();o.type="sawtooth";o.frequency.value=fr;f.type="lowpass";f.frequency.value=xm?640:420;env(g,t,.01,xm?.34:.26,dur);o.connect(f);f.connect(g);g.connect(MG);o.start(t);o.stop(t+dur+.02)}
function tick(t,fr){if(!useAC)return;var o=AC.createOscillator(),g=AC.createGain();o.type="triangle";o.frequency.value=fr;env(g,t,.003,.3,.09);o.connect(g);g.connect(MG);o.start(t);o.stop(t+.1)}
var SC=[440,523.25,587.33,659.25,783.99,880],SEQ=[0,2,3,2,4,3,2,0,3,4,5,4,3,2,3,0];
// The player chooses the song (Martin, 20 Nov 2026; Dust Reel added 27 Nov, "go 77 E live"; "go 77 B D C - let user choose song"; sound sample source/sweatheart_melodie/).
// Three melodies, all written new for this game, no quote of an existing piece. Each follows the chords of the bass
// (Am F C G, one bar each, eight bars): the n-th heart of a bar plays the n-th note of that bar. A perfect hit gets a short
// grace note from above, the way a violinist decorates a strong note. The Christmas set keeps Jingle Bells. SEQ/SC above are the
// old loop, kept only as a fallback.
var NT={G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99,A5:880,B5:987.77,C6:1046.5,D6:1174.66,E6:1318.51};
var UPN={392:440,440:493.88,493.88:523.25,523.25:587.33,587.33:659.25,659.25:698.46,698.46:783.99,783.99:880,880:987.77,987.77:1046.5,1046.5:1174.66,1174.66:1318.51,1318.51:1396.91};
var SONGS=[
 {k:"ember",name:"Ember",d:"Call and answer: four bars ask, four bars answer an octave higher. Easy to hum.",
  bars:["E5 A5 G5 E5","F5 E5 C5 A4","G4 C5 E5 G5","B4 D5 B4 G4","A5 C6 B5 A5","A5 F5 E5 C5","E5 G5 E5 C5","D5 B4 D5 E5"]},
 {k:"bloom",name:"Night Bloom",d:"Wide leaps and falling sighs, a lot of air. The calmest one, for the late sets.",
  bars:["A5 E5 A4 C5","C6 A5 F5 C5","G5 E5 C5 E5","D6 B5 G5 D5","C6 B5 A5 E5","A5 G5 F5 C5","E5 F5 G5 C6","B5 A5 G5 B5"]},
 {k:"mirage",name:"Mirage",d:"Rises in small steps, with a dark F over the A minor. Desert and distance.",
  bars:["A4 B4 C5 E5","F5 E5 C5 F5","E5 D5 C5 G4","B4 C5 D5 B4","E5 F5 E5 A5","C6 A5 F5 A5","G5 E5 C5 E5","D5 F5 E5 D5"]},
 // go 77 E (Martin, 27 Nov 2026): an Irish jig meets the Karoo, for the burns. D dorian over its own chords
 // (Dm C Dm Am Dm F C Dm), a shaker and a low drum instead of the hat. Written new, no quote of an existing tune.
 {k:"reel",name:"Dust Reel",reel:1,bassF:[73.42,65.41,73.42,110,73.42,87.31,65.41,73.42],d:"An Irish jig meets the Karoo: a St. Patrick's night at a burn camp. The fiddle dances in D, and every perfect note sends fire into the sky.",
  bars:["A5 F5 A5 D6","G5 E5 G5 C6","A5 G5 F5 D5","E5 C5 A4 C5","D6 A5 F5 A5","C6 A5 F5 A5","E5 G5 C6 G5","F5 E5 D5 E5"]}
];
(function(){var i,j,r;for(i=0;i<SONGS.length;i++){SONGS[i].b=[];for(j=0;j<8;j++){r=SONGS[i].bars[j].split(" ");SONGS[i].b.push([NT[r[0]],NT[r[1]],NT[r[2]],NT[r[3]]])}}})();
var song=0;(function(){var v=rd("ss-sweatheart-song"),i;for(i=0;i<SONGS.length;i++)if(SONGS[i].k===v)song=i})();
function setSong(i){if(!(i>=0&&i<SONGS.length))return;song=i;wr("ss-sweatheart-song",SONGS[i].k)}
// the Christmas set: every heart is one note of Jingle Bells (James Lord Pierpont, 1857, public domain), at its own time and pitch.
// [position in half-beats, note]; 8 half-beats are one bar, 16 bars. C=523.25 D=587.33 E=659.25 F=698.46 G=783.99
var JBN=(function(){var C=523.25,D=587.33,E=659.25,F=698.46,G=783.99;return [
 [0,E],[2,E],[4,E], [8,E],[10,E],[12,E], [16,E],[18,G],[20,C],[23,D], [24,E],
 [32,F],[34,F],[36,F],[39,F], [40,F],[42,E],[44,E],[45,E],[46,E], [48,E],[50,D],[52,D],[54,E], [56,D],[60,G],
 [64,E],[66,E],[68,E], [72,E],[74,E],[76,E], [80,E],[82,G],[84,C],[87,D], [88,E],
 [96,F],[98,F],[100,F],[103,F], [104,F],[106,E],[108,E],[109,E],[110,E], [112,G],[114,G],[116,F],[118,D], [120,C]]})();
// ice flakes sit inside the long notes, one in every two bars
var JBW=[14,28,37.5,58,78,92,101.5,124];
// the song's chords, one bass note per bar: C C C C | F C D G | C C C C | F C G C
var JBB=[130.81,130.81,130.81,130.81,87.31,130.81,146.83,98,130.81,130.81,130.81,130.81,87.31,130.81,98,130.81];
// level 2, the verse ("Dashing through the snow"): G3..A4 = 392 440 493.88, then C D E F G A of the fifth octave
var JVN=(function(){var g=392,a=440,b=493.88,C=523.25,D=587.33,E=659.25,F=698.46,G=783.99,A=880;return [
 [0,g],[2,E],[4,D],[6,C], [8,g],[14,g],[15,g], [16,g],[18,E],[20,D],[22,C], [24,a],
 [32,a],[34,F],[36,E],[38,D], [40,b], [48,G],[50,G],[52,F],[54,D], [56,E],
 [64,g],[66,E],[68,D],[70,C], [72,g], [80,g],[82,E],[84,D],[86,C], [88,a],[94,a],
 [96,a],[98,F],[100,E],[102,D], [104,G],[106,G],[108,G],[110,G], [112,A],[114,G],[116,F],[118,D], [120,C],[124,G]]})();
var JVW=[11,28,44,60,76,91,122,126.5];
// the verse's chords: C C C F | F G G C | C C C F | F G G C
var JVB=[130.81,130.81,130.81,87.31,87.31,98,98,130.81,130.81,130.81,130.81,87.31,87.31,98,98,130.81];
var TUNE={1:{n:JBN,w:JBW,b:JBB},2:{n:JVN,w:JVW,b:JVB},3:{n:JBN,w:JBW,b:JBB}};
var XM1=WEEK, XM2=WEEK+1, XM3=WEEK+2;   // LV index of Christmas levels 1, 2 and 3
// level 3: the crowd sings the tune (an octave below the bells), louder with every elf hat
var CHOIR=(function(){var m={},i,n=JBN;for(i=0;i<n.length;i++){var nx=i+1<n.length?n[i+1][0]:n[i][0]+8;m[n[i][0]]=[n[i][1]/2,Math.min(4,nx-n[i][0])]}return m})();
function choir(t,fr,dur,vol){if(!useAC)return;var g=AC.createGain(),sum=AC.createGain(),k,o,f,fg;
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.05);g.gain.setValueAtTime(vol*.85,t+Math.max(.06,dur));g.gain.linearRampToValueAtTime(.0001,t+dur+.14);
 var dt=[1,1.007,.993,1.013];for(k=0;k<dt.length;k++){o=AC.createOscillator();o.type="sawtooth";o.frequency.value=fr*dt[k];o.connect(sum);o.start(t);o.stop(t+dur+.2)}
 var FM=[[730,1,7],[1090,.5,8],[2440,.25,9]];for(k=0;k<FM.length;k++){f=AC.createBiquadFilter();f.type="bandpass";f.frequency.value=FM[k][0];f.Q.value=FM[k][2];fg=AC.createGain();fg.gain.value=FM[k][1];sum.connect(f);f.connect(fg);fg.connect(g)}
 g.connect(MG);try{g.connect(vRoom())}catch(e){}}
var HO=(function(){var a=[],i,j,t,r=rnd(91);for(i=0;i<46;i++)a.push(i);for(i=a.length-1;i>0;i--){j=Math.floor(r()*(i+1));t=a[i];a[i]=a[j];a[j]=t}return a})();
function bell(fr,perfect){var t=AC.currentTime,parts=[[1,.32],[2.76,.12],[5.4,.06]];if(perfect)parts.push([2,.1]);
 for(var i=0;i<parts.length;i++){var o=AC.createOscillator(),g=AC.createGain();o.type="sine";o.frequency.value=fr*parts[i][0];env(g,t,.004,parts[i][1],.9/(1+i*.6));o.connect(g);g.connect(MG);o.start(t);o.stop(t+1)}}
// a bowed violin: two slightly detuned saws (the string), a slow bow attack with a little bow noise, vibrato that comes in late,
// the body's resonances (about 290 Hz, 1 kHz, 2.9 kHz) and a small room. The note lasts until about the next note.
var VREV=null;
function vRoom(){if(VREV)return VREV;var n=Math.floor(AC.sampleRate*1.5),ir=AC.createBuffer(2,n,AC.sampleRate),c,i,d;
 for(c=0;c<2;c++){d=ir.getChannelData(c);for(i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2)}
 var cv2=AC.createConvolver(),wet=AC.createGain();cv2.buffer=ir;wet.gain.value=.22;cv2.connect(wet);wet.connect(MG);VREV=cv2;return VREV}
function violin(perfect,ev){if(!useAC)return;if(LV[S.li].xmas){bell(ev&&ev.fr||659.25,perfect);return}
 var t=AC.currentTime,sg=SONGS[song],fr=(ev&&ev.bar!=null&&sg)?sg.b[ev.bar%8][ev.bi%4]:SC[SEQ[S.ni++%SEQ.length]],dur=Math.min(.6,Math.max(.22,(S.spb||.5)*.9)),pk=perfect?.2:.16;
 if(isReel()&&VS.b){if(perfect&&UPN[fr]){vsNote(t,UPN[fr],.08,pk*2.2);vsNote(t+.06,fr,dur,pk*3)}else vsNote(t,fr,dur,pk*3);return}
 if(perfect&&UPN[fr]){bowNote(t,UPN[fr],.07,pk*.7);bowNote(t+.06,fr,dur,pk)}else bowNote(t,fr,dur,pk)}
// go 77 L A (Martin, 29 Nov 2026): with Dust Reel the violin is Seth's own, one held D cut from "Elysium (Instrumental)"
// (Acker045, 4:21, 588.21 Hz; rights: Martin) and tuned to each note. Loaded only when a Dust Reel set starts; until it
// has arrived, or if it cannot be loaded, the drawn violin plays as before.
var VS={b:null,busy:0,hz:588.21};
function vsLoad(){if(VS.b||VS.busy||!useAC||!AC||!window.fetch)return;VS.busy=1;fetch("audio/violin-elysium-d5.mp3").then(function(r){return r.arrayBuffer()}).then(function(a){AC.decodeAudioData(a,function(x){VS.b=x},function(){VS.busy=0})}).catch(function(){VS.busy=0})}
function vsNote(t,fr,dur,v){var s=AC.createBufferSource(),g=AC.createGain();s.buffer=VS.b;s.playbackRate.value=fr/VS.hz;g.gain.setValueAtTime(v,t);g.gain.setTargetAtTime(0,t+dur,.07);s.connect(g);g.connect(MG);s.start(t);s.stop(t+dur+.5)}
function bowNote(t,fr,dur,pk){
 var o1=AC.createOscillator(),o2=AC.createOscillator(),vib=AC.createOscillator(),vd=AC.createGain();
 o1.type="sawtooth";o2.type="sawtooth";o1.frequency.value=fr;o2.frequency.value=fr*1.0025;
 vib.frequency.value=5.4+Math.random()*.5;vd.gain.setValueAtTime(0,t);vd.gain.setValueAtTime(0,t+.11);vd.gain.linearRampToValueAtTime(fr*.0065,t+.32);
 vib.connect(vd);vd.connect(o1.frequency);vd.connect(o2.frequency);
 var mix=AC.createGain();mix.gain.value=.5;o1.connect(mix);o2.connect(mix);
 var hp=AC.createBiquadFilter();hp.type="highpass";hp.frequency.value=190;
 var b1=AC.createBiquadFilter();b1.type="peaking";b1.frequency.value=290;b1.Q.value=1.4;b1.gain.value=6;
 var b2=AC.createBiquadFilter();b2.type="peaking";b2.frequency.value=1050;b2.Q.value=1.8;b2.gain.value=4;
 var b3=AC.createBiquadFilter();b3.type="peaking";b3.frequency.value=2900;b3.Q.value=2.2;b3.gain.value=7;
 var lp=AC.createBiquadFilter();lp.type="lowpass";lp.frequency.value=6200;lp.Q.value=.5;
 mix.connect(hp);hp.connect(b1);b1.connect(b2);b2.connect(b3);b3.connect(lp);
 var g=AC.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(pk,t+.065);g.gain.linearRampToValueAtTime(pk*.82,t+.16);
 g.gain.setValueAtTime(pk*.82,t+dur);g.gain.linearRampToValueAtTime(.0001,t+dur+.2);lp.connect(g);g.connect(MG);try{g.connect(vRoom())}catch(e){}
 // the bow on the string: a short breath of noise at the start
 var ns=AC.createBufferSource(),nf=AC.createBiquadFilter(),ng=AC.createGain();ns.buffer=noiseBuf;nf.type="bandpass";nf.frequency.value=3400;nf.Q.value=.9;
 ng.gain.setValueAtTime(.0001,t);ng.gain.linearRampToValueAtTime(.045,t+.025);ng.gain.linearRampToValueAtTime(.008,t+.12);ng.gain.linearRampToValueAtTime(.0001,t+.2);
 ns.connect(nf);nf.connect(ng);ng.connect(hp);
 var end=t+dur+.25;o1.start(t);o2.start(t);vib.start(t);ns.start(t);o1.stop(end);o2.stop(end);vib.stop(end);ns.stop(t+.21);}
function crunch(){var t=AC.currentTime,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf;f.type="bandpass";f.frequency.value=3200;f.Q.value=1.2;env(g,t,.003,.35,.12);s.connect(f);f.connect(g);g.connect(MG);s.start(t);s.stop(t+.14);
 var o=AC.createOscillator(),g2=AC.createGain();o.type="sine";o.frequency.value=2093;env(g2,t+.02,.004,.12,.4);o.connect(g2);g2.connect(MG);o.start(t+.02);o.stop(t+.45)}
function glug(){if(!useAC)return;if(LV[S.li]&&LV[S.li].xmas){crunch();return}var t=AC.currentTime;for(var i=0;i<2;i++){var o=AC.createOscillator(),g=AC.createGain(),a=t+i*.09;o.frequency.setValueAtTime(280,a);o.frequency.exponentialRampToValueAtTime(560,a+.07);env(g,a,.005,.3,.09);o.connect(g);g.connect(MG);o.start(a);o.stop(a+.1)}}
function thud(){if(!useAC)return;var t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type="square";o.frequency.value=90;env(g,t,.004,.12,.1);o.connect(g);g.connect(MG);o.start(t);o.stop(t+.12)}

function now(){return useAC?AC.currentTime:performance.now()/1000}

// ---------- game flow ----------
function build(i){var l=LV[i],spb=60/l.bpm,ev=[],p,k,pt;
 if(l.xmas){var TN=TUNE[l.xlv].n,TW=TUNE[l.xlv].w,per=[],q;for(q=0;q<TN.length;q++){p=Math.floor(TN[q][0]/16);per[p]=(per[p]||0)+1}
  for(q=0;q<TN.length;q++)ev.push({t:TN[q][0]*spb/2,k:"n",fr:TN[q][1],heat:COOL*l.f/per[Math.floor(TN[q][0]/16)],j:0});
  for(q=0;q<TW.length;q++)ev.push({t:TW[q]*spb/2,k:"w",j:0});
  ev.sort(function(a,b){return a.t-b.t});return ev}
 for(p=0;p<l.ph;p++){pt=PAT[l.pat[p%l.pat.length]];
  for(k=0;k<pt.length;k++)ev.push({t:(p*16+pt[k])*spb/2,k:"n",heat:COOL*l.f/pt.length,j:0});
  ev.push({t:(p*16+14)*spb/2,k:"w",j:0});}
 var cnt={},bq;for(k=0;k<ev.length;k++){if(ev[k].k!=="n")continue;bq=Math.floor(Math.round(ev[k].t*2/spb)/8);ev[k].bar=bq;ev[k].bi=cnt[bq]||0;cnt[bq]=ev[k].bi+1}
 return ev}
function startSet(i){
 ensureAudio().then(function(){
  if(!isOpen)return;
  useAC=!!(AC&&AC.state==="running");if(!LAG&&useAC&&AC.outputLatency>0&&AC.outputLatency<.3)LAG=AC.outputLatency*.8;
  var l=LV[i],spb=60/l.bpm;
  if(l.xlv===1)S.bank=0;   // a Christmas run starts at level 1; level 2 adds to it
  S.li=i;S.ev=build(i);S.spb=spb;S.Tc=now()+.35;S.T0=S.Tc+4*spb;S.nextH=0;
  S.tEnd=S.ev[S.ev.length-1].t+2*spb;S.heat=20;S.love=55;S.combo=0;S.pst=0;S.fin=0;S.sun=0;S.sunDone=0;S.lastSh=-1;S.coins=0;S.ni=0;shakeUI();
  S.st={p:0,g:0,m:0,w:0,wm:0,a:0,o:0};S.lastOff=null;S.hats=0;MOON.taps=0;MOON.egg=0;MOON.got=0;parts=[];fx=[];S.mode="play";
  $("shgOv").className="shg-off";$("shgMute").style.display="";$("shgHud").className="shg-on";$("shgCtrl").className="shg-on"+(isReel()?" shg-3":"");
  var dk=$("shgDrink");dk.firstChild.nodeValue=l.xmas?"ICE":"DRINK";dk.classList.toggle("shg-ice",!!l.xmas);if(!(window.matchMedia&&matchMedia("(pointer:fine)").matches))$("shgKD").textContent=l.xmas?"on the ice flake":"on the blue drop";
  $("shgSetLbl").textContent=l.xmas?"Christmas level "+l.xlv+"/3 · "+l.slot:"Set "+(i+1)+"/8 · "+l.day+" "+l.slot;$("shgSetName").textContent=l.name;
  resize();
 });
}
// the second score: how close to the beat. 100 is within 15 ms, 0 is the edge of the window or a missed note.
function beatPct(){var n=S.st.p+S.st.g+S.st.m;return n?Math.round(S.st.a/n*100):0}
function beatLean(){var h=S.st.p+S.st.g;if(!h)return "";var ms=Math.round(S.st.o/h*1000);return Math.abs(ms)<8?"dead on the beat":"on average "+Math.abs(ms)+" ms "+(ms<0?"early":"late")}
function mult(){return S.combo>=32?4:S.combo>=16?3:S.combo>=8?2:1}
function say(txt,col){fx.push({txt:txt,col:col,t:performance.now()})}
// go 77 H, I, J (Martin, 29 Nov 2026), only with Dust Reel: H a SHAKE button on the off-beat (+hearts, a clap),
// I a dust storm in bars 6 and 7 of every 8 (hearts half hidden; a hit in the storm earns one more), J at the end of
// the set the sky turns gold and one long violin note stays. Reduced motion: storm and sunrise do not move.
function isReel(){return !LV[S.li].xmas&&SONGS[song]&&SONGS[song].reel}
function rmo(){return !!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)}
function storm(bp){if(!isReel()||bp<16)return false;var br=Math.floor(bp/4)%8;return br===5||br===6}
function shakeUI(){var r=!!isReel(),sb=$("shgShake");if(r)vsLoad();if(sb)sb.hidden=!r;$("shgCtrl").classList.toggle("shg-3",r)}
function clap(t){if(!useAC)return;var s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf;f.type="bandpass";f.frequency.value=1500;f.Q.value=.8;env(g,t,.003,.25,.12);s.connect(f);f.connect(g);g.connect(MG);s.start(t);s.stop(t+.13)}
function shake(){if(S.mode!=="play"||!isReel())return;var b=$("shgShake");b.classList.add("shg-hit");setTimeout(function(){b.classList.remove("shg-hit")},90);
 var hb=S.spb/2,ph=(now()-S.T0-LAG)/hb,r=Math.round(ph);if(r%2!==0&&r!==S.lastSh&&Math.abs(ph-r)*hb<GOOD){S.lastSh=r;S.coins+=mult();S.love=Math.min(100,S.love+1);if(useAC)clap(AC.currentTime);sweat(1)}}
// Every tap counts (25 Dec 2026, "problems noticing every tap"): a tap is judged at the moment the finger touched the
// glass, not when the phone got round to it; LAG learns how late the sound reaches this player (speaker, Bluetooth) and
// follows it; a tap that meets nothing still answers; a tap on the stage plays whatever is in the ring.
var LAG=0;
function age(ev){var a=ev&&ev.timeStamp>0?(performance.now()-ev.timeStamp)/1000:0;return a>0&&a<.3?a:0}
function learn(off,k){LAG=Math.max(-.06,Math.min(.25,LAG+off*k))}
function late(){return GOOD+Math.max(0,LAG)+.05}
function near(kind,t,win){var b=null,bd=win,i,e,d;for(i=0;i<S.ev.length;i++){e=S.ev[i];if(e.j===1||kind&&e.k!==kind)continue;d=Math.abs(e.t-t);if(d<bd){bd=d;b=e}if(e.t-t>win)break}return b}
function stageTap(ev){var t=now()-S.T0-age(ev)-LAG,e=S.mode==="play"&&!(typeof WX!=="undefined"&&WX.an())?near("",t,GOOD):null;if(!e&&moonTap(ev))return;press(e?e.k:"n",ev)}
function press(kind,ev){
 if(S.mode!=="play")return;
 var b=$(kind==="n"?"shgPlay":"shgDrink");b.classList.add("shg-hit");setTimeout(function(){b.classList.remove("shg-hit")},90);
 var t=now()-S.T0-age(ev)-LAG,bestE=null,bd=GOOD,i,e,d;
 for(i=0;i<S.ev.length;i++){e=S.ev[i];if(e.j||e.k!==kind)continue;d=Math.abs(e.t-t);if(d<bd){bd=d;bestE=e}if(e.t-t>GOOD)break}
 if(!bestE){e=near(kind,t,.34);if(e&&e.j===0||e&&e.t<t)learn(t-e.t,.3);say(kind==="w"?"not yet":e?(e.t>t?"too early":"too late"):"wait for the heart",kind==="w"?"#9fdcff":"#ffd2de");return}
 bestE.j=1;learn(t-bestE.t,.1);
 if(kind==="w"){S.heat=Math.max(0,S.heat-COOL);S.st.w++;glug();say(LV[S.li].xmas?"brrr":"aaah","#9fdcff");splash();return}
 var perfect=bd<PERF;S.combo++;S.bow=1;if(LV[S.li].xlv===3)S.hats++;S.lastOff=t-bestE.t;S.st.a+=1-Math.max(0,bd-.015)/(GOOD-.015);S.st.o+=t-bestE.t;
 var n=(perfect?3:1)*mult()*(LV[S.li].xmas?2:1)+(storm(t/S.spb)?1:0);S.coins+=n;S.heat+=bestE.heat;S.love=Math.min(100,S.love+(perfect?4:2.5));
 if(perfect)S.st.p++;else S.st.g++;JJ.moment(perfect?"pays":"catch",Math.max(54,W*.18),H-laneH()/2);if(S.combo===8||S.combo===16||S.combo===32||S.combo===64)JJ.moment("chain",W/2,H*.4);
 violin(perfect,bestE);sweat(Math.min(n,6));if(!LV[S.li].xmas&&SONGS[song]&&SONGS[song].reel){if(perfect){S.pst=(S.pst||0)+1;fire(S.pst%10===0);if(S.pst%10===0&&++S.fin===3)fireKeeper()}else S.pst=0}
 say(perfect?"perfect  +"+n:"good  +"+n,perfect?"#ffe08a":"#ffd2de");
 if(S.heat>=100)fail("heat");
}
function fail(why){S.mode="fail";S.why=why;thud();JJ.hit(.8,"#ff3b3b");
 show('<div class="shg-kick">'+(LV[S.li].xmas?'Christmas level '+LV[S.li].xlv+' of 3':'Set '+(S.li+1)+' of 8')+'</div><h2>'+(why==="heat"?"You overheated":"The dance floor emptied")+'</h2><p>'+
 (why==="heat"?(LV[S.li].xmas?"Too much love, not enough ice. Hit ICE when the flake reaches the ring.":"Too much love, not enough water. Hit DRINK when the blue drop reaches the ring."):"Too many missed notes. Hit PLAY when a heart reaches the ring.")+
 '</p><button class="shg-go" id="shgGo" type="button">Play the set again</button>',function(){startSet(S.li)})}
function done(){if(S.mode==="play")JJ.moment("finale",W/2,H*.45);S.mode="done";if(isReel()&&!S.sunDone){S.sunDone=1;S.sun=performance.now();if(useAC&&AC)try{bowNote(AC.currentTime+.05,587.33,2.6,.15)}catch(e){}setTimeout(function(){if(S.mode==="done"&&S.sunDone===1){S.sunDone=2;done()}},3200);return}S.bank+=S.coins;var tot=S.st.p+S.st.g+S.st.m,acc=tot?Math.round((S.st.p+S.st.g)/tot*100):0,last=S.li===WEEK-1;
 if(LV[S.li].xmas){xmasDone(acc);return}
 S.ga+=S.st.a;S.gn+=tot;var gb=S.gn?Math.round(S.ga/S.gn*100):0;
 if(last){var nb=S.bank>best;if(nb){best=S.bank;try{localStorage.setItem("ss-sweatheart-best",String(best))}catch(e){}}
  var nbb=gb>bestBeat;if(nbb){bestBeat=gb;wr("ss-sweatheart-beat",gb)}S.lastWeek={b:gb,c:S.bank};
  var beaten=chal?(gb>chal.b?'<div class="shg-chal">You beat '+(chal.i||"your friend")+'\u2019s '+chal.b+'% on the beat. Send it back.</div>':'<div class="shg-chal">'+(chal.i||"Your friend")+' is still ahead: '+chal.b+'% on the beat against your '+gb+'%.</div>'):'';
  show('<div class="shg-kick">Sunday, 4 am · eight sets played</div><h2>You sweated</h2><div class="shg-big"><span class="shg-coin">&#9829;</span>'+S.bank+'</div><div class="shg-sub">Sweat Heartz</div>'+
  '<p><b>On the beat: '+gb+'%</b> over the whole week'+(nbb?" · a new record":" · your record: "+bestBeat+"%")+'<br>last set '+beatPct()+'%, '+beatLean()+'</p>'+beaten+
  '<p>'+(nb?"A new best in Sweat Heartz. ":"Your best in Sweat Heartz: "+best+". ")+'Based on a true story: he loves the music so much that he sweats hearts.</p>'+
  '<div class="shg-ini"><label for="shgIni">Your initials</label><input id="shgIni" maxlength="3" autocomplete="off" spellcheck="false" value="'+myIni+'"></div>'+
  '<button class="shg-go" id="shgGo" type="button">Challenge a friend</button>'+(xmasOpen()?'<button class="shg-go2 shg-xm" id="shgGo3" type="button">One more: the Christmas set</button>':'')+'<button class="shg-go2" id="shgGo2" type="button">Play again</button><div id="shgShareBox"></div>'+
  '<p class="shg-foot">* Sweatheart: on other planets also known as Seth Schwarz.</p>',shareWeek,function(){S.bank=0;S.ga=0;S.gn=0;card(0)},function(){card(WEEK)});
 }else{
  show('<div class="shg-kick">Set '+(S.li+1)+' of 8 played</div><div class="shg-big"><span class="shg-coin">&#9829;</span>+'+S.coins+'</div><div class="shg-sub">Sweat Heartz · '+S.bank+' in total</div>'+
  '<p><b>On the beat: '+beatPct()+'%</b> · '+beatLean()+'</p><p>'+acc+'% of the notes hit · '+S.st.p+' perfect · '+S.st.w+' of '+(S.st.w+S.st.wm)+' drinks taken</p><button class="shg-go" id="shgGo" type="button">Next set</button>',function(){card(S.li+1)})}
}
function xmasDone(acc){var b=beatPct(),l=LV[S.li];
 if(l.xlv===1){
  show('<div class="shg-kick shg-xm">Christmas level 1 of 3 · '+l.name+'</div><div class="shg-big"><span class="shg-coin">&#9829;</span>+'+S.coins+'</div><div class="shg-sub">Sweat Heartz, counted double</div>'+
  '<p><b>On the beat: '+b+'%</b> · '+beatLean()+'</p><p>'+acc+'% of the notes hit. You played the chorus. Now the verse: Dashing through the snow.</p>'+
  '<button class="shg-go" id="shgGo" type="button">Level 2</button><button class="shg-go2" id="shgGo2" type="button">Back to the week</button>',function(){card(XM2)},function(){title()});return}
 if(l.xlv===2){
  show('<div class="shg-kick shg-xm">Christmas level 2 of 3 · '+l.name+'</div><div class="shg-big"><span class="shg-coin">&#9829;</span>+'+S.coins+'</div><div class="shg-sub">Sweat Heartz, counted double · '+S.bank+' so far</div>'+
  '<p><b>On the beat: '+b+'%</b> · '+beatLean()+'</p><p>'+acc+'% of the notes hit. Last level: the chorus again, super fast. Every heart gives someone an elf hat, and the crowd starts to sing.</p>'+
  '<button class="shg-go" id="shgGo" type="button">Level 3</button><button class="shg-go2" id="shgGo2" type="button">Back to the week</button>',function(){card(XM3)},function(){title()});return}
 var tot=S.bank,nb=tot>bestXmas;if(nb){bestXmas=tot;wr("ss-sweatheart-xmas",tot)}
 show('<div class="shg-kick shg-xm">Christmas level 3 of 3 · '+l.name+'</div><div class="shg-big"><span class="shg-coin">&#9829;</span>'+tot+'</div><div class="shg-sub">Sweat Heartz for all three Christmas levels</div>'+
 '<p><b>On the beat: '+b+'%</b> · '+beatLean()+'</p><p>'+acc+'% of the notes hit'+(nb?" · a new Christmas record":" · your Christmas record: "+bestXmas)+'</p>'+
 '<p>'+Math.min(S.hats,visible())+' elves in the crowd, singing. Merry Christmas from Sweatheart, on other planets also known as Seth Schwarz.</p>'+
 '<button class="shg-go" id="shgGo" type="button">Play Christmas again</button><button class="shg-go2" id="shgGo2" type="button">Back to the week</button>',function(){card(XM1)},function(){title()})}
function iniNow(){var f=$("shgIni");if(f){var v=(f.value||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,3);if(v!==myIni){myIni=v;wr("ss-sweatheart-ini",v)}}return myIni}
function shareWeek(){var d=S.lastWeek;if(!d)return;var ini=iniNow(),url=location.origin+location.pathname+"?sh="+d.b+"."+d.c+(ini?"."+ini:"")+"#sweatheart";
 var txt="Sweat Heartz on sethschwarz.com: I played the whole week "+d.b+"% on the beat ("+d.c+" coins). Beat it:";
 var box=$("shgShareBox"),btn=$("shgGo");
 function shown(msg){if(btn)btn.textContent=msg;if(box&&!box.firstChild){var i=document.createElement("input");i.className="shg-link";i.readOnly=true;i.value=txt+" "+url;box.appendChild(i);try{i.select()}catch(e){}}}
 function copy(){try{navigator.clipboard.writeText(txt+" "+url).then(function(){shown("Link copied")},function(){shown("Copy the link below")})}catch(e){shown("Copy the link below")}}
 if(navigator.share){try{navigator.share({title:"Sweat Heartz",text:txt,url:url}).catch(function(){})}catch(e){copy()}}else copy();
 goFn=shareWeek;}
function card(i){var l=LV[i];S.mode="card";S.li=i;$("shgHud").className="";$("shgCtrl").className="";
 if(l.xmas){show('<div class="shg-kick shg-xm">The secret Christmas set · level '+l.xlv+' of 3 · '+l.slot+'</div><h2>'+l.name+'</h2><p>'+l.bpm+' bpm · '+(l.xlv===1?'the chorus of Jingle Bells: snow on the playa, a Santa hat, every heart rings one note.':l.xlv===2?'the verse, Dashing through the snow, a little faster. Every heart rings one note.':'the chorus again, super fast. Every heart you hit puts an elf hat on someone in the crowd, and the crowd sings along.')+' Catch an ice flake to cool down. Every Sweat Heartz counts double.</p><button class="shg-go" id="shgGo" type="button">Start the set</button>',function(){startSet(i)});return}
 show('<div class="shg-kick">Set '+(i+1)+' of 8 · '+l.day+' '+l.slot+'</div><h2>'+l.name+'</h2><p>'+l.bpm+' bpm · song: '+SONGS[song].name+(l.hard?" · the sunrise set, the hard one":l.last?" · the last set of the week":"")+'</p><button class="shg-go" id="shgGo" type="button">Start the set</button>',function(){startSet(i)})}
function title(){S.mode="title";S.bank=0;S.ga=0;S.gn=0;$("shgHud").className="";$("shgCtrl").className="";
 var fine=window.matchMedia&&matchMedia("(pointer:fine)").matches;
 show('<div class="shg-kick">Another Game</div><h1>SWEAT HEARTZ*</h1><div class="shg-sub">based on a true Sweatheart story</div>'+
 '<p>At a burn in the desert you do not play under your own name. So Seth Schwarz became Sweatheart: he loves the music so much that he sweats hearts.</p>'+
 '<div class="shg-how"><div><span class="shg-dot" style="background:#E4007C"></span><span><b>PLAY</b> when a heart reaches the ring. Every note makes you sweat, and every drop becomes a heart for the crowd: one Sweat Heartz coin each. The third bar, on the beat, shows how close to the beat you play; the little arrow tells you if your last note came early \u25C2 or late \u25B8.</span></div>'+
 '<div><span class="shg-dot" style="background:#6fd3ff"></span><span><b>DRINK</b> when the blue drop reaches the ring, or you overheat.</span></div>'+
 (fine?'<div><span class="shg-dot" style="background:#ffb347"></span><span>Keyboard: Space plays, D drinks, Esc closes.</span></div>':'')+'</div>'+
 (chal?'<div class="shg-chal">'+(chal.i||"A friend")+' played the whole week '+chal.b+'% on the beat ('+chal.c+' Sweat Heartz). Beat it.</div>':'')+
 songPick()+'<button class="shg-go" id="shgGo" type="button">Start</button>'+(xmasOpen()?'<button class="shg-go2 shg-xm" id="shgGo3" type="button">The secret Christmas set</button>':'')+'<p class="shg-foot">* on other planets also known as Seth Schwarz</p>'+
 '<div class="shg-tiny">Eight sets in five days · the stage names are invented'+(best?" · best: "+best+" Sweat Heartz":"")+(bestBeat?" · on the beat: "+bestBeat+"%":"")+'</div>',function(){card(0)},null,function(){card(WEEK)});songWire()}
function songPick(){var h='<div class="shg-song" role="group" aria-label="Choose the song"><span class="shg-song-l">Song</span>',i;
 for(i=0;i<SONGS.length;i++)h+='<button type="button" class="shg-sg" data-s="'+i+'" aria-pressed="'+(i===song)+'">'+SONGS[i].name+'</button>';
 return h+'</div><p class="shg-song-d" id="shgSongD">'+SONGS[song].d+'</p>'}
// a tap on a song chooses it and plays its first bar once, so the player hears what was chosen (sound only after a tap)
function songWire(){var bs=$("shgOv").querySelectorAll(".shg-sg"),i;for(i=0;i<bs.length;i++)bs[i].addEventListener("click",function(){var k=+this.getAttribute("data-s"),j;setSong(k);
  for(j=0;j<bs.length;j++)bs[j].setAttribute("aria-pressed",String(j===k));var d=$("shgSongD");if(d)d.textContent=SONGS[k].d;
  ensureAudio().then(function(){if(!AC||AC.state!=="running"||song!==k)return;var t=AC.currentTime+.05,r=SONGS[k].b[0],n;for(n=0;n<4;n++)bowNote(t+n*.3,r[n],.26,.13)})})}
var goFn=null;
function show(html,fn,fn2,fn3){var o=$("shgOv");o.innerHTML='<div class="shg-card">'+html+'</div>';o.className="";goFn=fn;$("shgMute").style.display="none";
 if(S.mode!=="play"){$("shgCtrl").className="";$("shgHud").className=""}
 var b=$("shgGo");if(b){b.addEventListener("click",function(){var f=goFn;goFn=null;if(f){ensureAudio();f()}});try{b.focus({preventScroll:true})}catch(e){}}
 var b2=$("shgGo2");if(b2&&fn2)b2.addEventListener("click",function(){ensureAudio();fn2()});
 var b3=$("shgGo3");if(b3&&fn3)b3.addEventListener("click",function(){ensureAudio();fn3()});}

// ---------- particles ----------
function laneH(){return Math.max(70,Math.min(104,H*.2))}
function geo(){var sh=H-laneH();return {sh:sh,hy:sh*.6,vx:W*.27,vy:sh*.86,s:Math.max(.55,Math.min(1.25,sh/430))}}
function visible(){return Math.max(5,Math.min(dancers.length,5+Math.floor(S.love/100*(dancers.length-5))))}
function dy(d,g){return g.hy+(g.sh-g.hy)*(.3+d.d*.62)}
function sweat(n){var g=geo(),i,d,k=visible();for(i=0;i<n;i++){d=dancers[(Math.random()*k)|0];
 parts.push({x0:g.vx-(4+Math.random()*16)*g.s,y0:g.vy-(172+Math.random()*10)*g.s,x1:d.x*W,y1:dy(d,g)-34*g.s*d.h,t:performance.now()+i*45,dur:700+Math.random()*300,kx:Math.random()*30-15})}}
// go 77 F (Martin, 29 Nov 2026): with Dust Reel a perfect note sends two columns of fire up beside the stage, as at the
// St. Patrick's night of the burn camp where Seth played. Reduced motion: a short glow instead of the rising flames.
// go 77 K (29 Nov): three finales in one set earn the secret badge "Fire Keeper" in the arcade's record (ss-meta, this browser only).
function fireKeeper(){try{var o=JSON.parse(localStorage.getItem("ss-meta")||"null");if(!o||typeof o!=="object")o={};o.bd=o.bd||{};if(!o.bd.fire){var d=new Date();o.bd.fire=d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();localStorage.setItem("ss-meta",JSON.stringify(o))}}catch(e){}}
// go 77 G (29 Nov): every tenth perfect note in a row, the big double flame of a rock show's finale.
function fire(big){var g=geo(),k,rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;for(k=-1;k<=1;k+=2)parts.push({fire:1,rm:rm?1:0,x0:g.vx+k*95*g.s,y0:g.vy-10*g.s,h:(big?360:150+Math.random()*50)*g.s,big:big?1:0,t:performance.now(),dur:rm?380:(big?1300:760)})}
function splash(){var g=geo(),i;for(i=0;i<8;i++)parts.push({drop:1,ice:LV[S.li].xmas?1:0,x0:g.vx,y0:g.vy-150*g.s,vx:(Math.random()-.5)*160,vy:-60-Math.random()*120,t:performance.now(),dur:520})}

// ---------- drawing ----------
function heart(x,y,r,col,a){cx.save();cx.globalAlpha=a==null?1:a;cx.fillStyle=col;cx.beginPath();cx.moveTo(x,y+r*.9);
 cx.bezierCurveTo(x-r*1.5,y-r*.2,x-r*.75,y-r*1.25,x,y-r*.35);cx.bezierCurveTo(x+r*.75,y-r*1.25,x+r*1.5,y-r*.2,x,y+r*.9);cx.fill();cx.restore()}
function flake(x,y,r,col,a){cx.save();cx.globalAlpha=a==null?1:a;cx.strokeStyle=col;cx.lineWidth=Math.max(1.2,r*.17);cx.lineCap="round";cx.translate(x,y);
 for(var i=0;i<6;i++){cx.rotate(Math.PI/3);cx.beginPath();cx.moveTo(0,0);cx.lineTo(0,-r);cx.moveTo(0,-r*.55);cx.lineTo(r*.28,-r*.8);cx.moveTo(0,-r*.55);cx.lineTo(-r*.28,-r*.8);cx.stroke()}cx.restore()}
function drop(x,y,r,col,a){cx.save();cx.globalAlpha=a==null?1:a;cx.fillStyle=col;cx.beginPath();cx.moveTo(x,y-r*1.4);
 cx.bezierCurveTo(x+r*1.2,y,x+r,y+r,x,y+r);cx.bezierCurveTo(x-r,y+r,x-r*1.2,y,x,y-r*1.4);cx.fill();cx.restore()}
// item 126 (Martin, 26 Nov 2026: "the moon should rise and go down again into twilight ... hide an easter egg in the moon").
// On a night set the moon rises from behind the hills when the set starts, crosses the sky and sets again at its end;
// the sky turns to twilight at both ends and the stars fade. Easter egg: tap the moon three times. It turns full and
// shows a heart, a little chime plays, the set gets 25 Sweat Heartz (50 at Christmas), once per set.
var MOON={x:-99,y:-99,r:0,p:.5,tw:0,taps:0,lt:0,egg:0,got:0};
function moonP(tms){
 if(S.mode==="play"&&S.tEnd){var lead=4*S.spb,p=(now()-S.T0+lead)/(S.tEnd+lead);MOON.p=Math.max(0,Math.min(1,p));return MOON.p}
 if(S.mode==="title")return .5+.05*Math.sin(tms/9000);
 return MOON.p;
}
function moonSky(tms,g,xm){
 var p=moonP(tms),tw=S.mode==="title"?0:Math.max(0,Math.min(1,Math.max(1-p/.16,(p-.8)/.2))),gr;MOON.tw=tw;
 if(tw<=.01)return;
 gr=cx.createLinearGradient(0,g.hy*.2,0,g.hy);
 gr.addColorStop(0,"rgba(0,0,0,0)");
 gr.addColorStop(.55,xm?"rgba(110,150,230,"+(.35*tw).toFixed(3)+")":"rgba(130,80,170,"+(.4*tw).toFixed(3)+")");
 gr.addColorStop(1,xm?"rgba(190,215,255,"+(.55*tw).toFixed(3)+")":"rgba(255,150,120,"+(.6*tw).toFixed(3)+")");
 cx.fillStyle=gr;cx.fillRect(0,0,W,g.hy+2);
}
function moonDraw(tms,g){
 var p=MOON.p,r=13*g.s,x=W*(.1+.8*p),y=g.hy+r*1.3-Math.sin(Math.PI*p)*g.hy*.56,gr,e=MOON.egg?Math.min(1,(tms-MOON.egg)/600):0;
 if(S.mode==="title"){x=W*.8;y=g.hy*.5}
 MOON.x=x;MOON.y=y;MOON.r=r;
 gr=cx.createRadialGradient(x,y,r*.6,x,y,r*(3.2+2*e));gr.addColorStop(0,"rgba(246,233,200,"+(.22+.3*e).toFixed(3)+")");gr.addColorStop(1,"rgba(246,233,200,0)");
 cx.fillStyle=gr;cx.beginPath();cx.arc(x,y,r*(3.2+2*e),0,6.3);cx.fill();
 var R=Math.ceil(r+2),mc=MOON.cv||(MOON.cv=document.createElement("canvas")),mg,sz=Math.ceil(2*R*DPR);
 if(mc.width!==sz){mc.width=sz;mc.height=sz}mg=mc.getContext("2d");mg.setTransform(DPR,0,0,DPR,0,0);mg.clearRect(0,0,2*R,2*R);
 mg.globalCompositeOperation="source-over";mg.fillStyle="#f6e9c8";mg.beginPath();mg.arc(R,R,r,0,6.3);mg.fill();
 if(e<1){var cut=r*.5*(1-e);mg.globalCompositeOperation="destination-out";mg.beginPath();mg.arc(R+cut*1.3,R-cut*.65,r*.92,0,6.3);mg.fill();mg.globalCompositeOperation="source-over"}
 cx.drawImage(mc,x-R,y-R,2*R,2*R);
 if(e>0){heart(x,y+r*.1,r*.42,"#ff5d8f",e);
  var u=(tms-MOON.egg)/5200;if(u<1){cx.save();cx.globalAlpha=u<.1?u/.1:u>.75?(1-u)/.25:1;cx.fillStyle="#f6e9c8";cx.font="500 "+Math.round(10*g.s+3)+"px "+FONT;
   var tx="* on other planets also known as Seth Schwarz",tw2=cx.measureText(tx).width;cx.textAlign="left";cx.textBaseline="top";
   cx.fillText(tx,Math.max(10,Math.min(W-10-tw2,x-tw2/2)),y+r*1.6);cx.restore()}}
}
function moonTap(ev){
 var lv=LV[S.li];if(S.mode!=="play"||!lv||!SKY[lv.sky].stars||MOON.got)return false;
 var b=cv.getBoundingClientRect(),dx=ev.clientX-b.left-MOON.x,dy=ev.clientY-b.top-MOON.y;
 if(dx*dx+dy*dy>Math.pow(Math.max(36,MOON.r*3.2),2))return false;
 var t=performance.now();MOON.taps=t-MOON.lt<2000?MOON.taps+1:1;MOON.lt=t;
 if(MOON.taps<3){say(MOON.taps===1?"the moon?":"the moon...","#f6e9c8");return true}
 MOON.got=1;MOON.egg=t;var n=lv.xmas?50:25;S.coins+=n;say("moon heartz  +"+n,"#f6e9c8");
 if(useAC){var a=AC.currentTime;tick(a,1318.5);tick(a+.12,1760);tick(a+.24,2093);tick(a+.36,2637)}
 wr("ss-sweatheart-moon","1");
 return true;
}
function scene(tms,bp){
 var l=LV[S.mode==="title"?4:S.li],k=SKY[l.sky],g=geo(),i,gr;
 gr=cx.createLinearGradient(0,0,0,g.hy);gr.addColorStop(0,k.g[0]);gr.addColorStop(.6,k.g[1]);gr.addColorStop(1,k.g[2]);cx.fillStyle=gr;cx.fillRect(0,0,W,g.hy+2);
 if(S.sun&&S.mode!=="play"){var su=Math.min(1,(tms-S.sun)/(rmo()?1:3200)),sg=cx.createLinearGradient(0,0,0,g.hy);sg.addColorStop(0,"rgba(255,170,90,"+.35*su+")");sg.addColorStop(1,"rgba(255,215,120,"+.85*su+")");cx.fillStyle=sg;cx.fillRect(0,0,W,g.hy+2)}
 if(k.stars){moonSky(tms,g,!!k.snow);cx.fillStyle="#fff";for(i=0;i<stars.length;i++){var s=stars[i];cx.globalAlpha=(.35+.45*Math.abs(Math.sin(tms/900+s.p)))*(1-.7*MOON.tw);cx.fillRect(s.x*W,s.y*g.hy,s.s,s.s)}cx.globalAlpha=1;
  moonDraw(tms,g)}
 if(k.sun){var sr=Math.min(W,g.sh)*.24,sy=g.hy-(l.sky==="sunrise"?sr*.15:sr*.3);gr=cx.createRadialGradient(W*.5,sy,sr*.2,W*.5,sy,sr*2.3);gr.addColorStop(0,"rgba(255,240,196,.75)");gr.addColorStop(1,"rgba(255,240,196,0)");cx.fillStyle=gr;cx.fillRect(0,0,W,g.hy);
  cx.fillStyle=k.sun;cx.beginPath();cx.arc(W*.5,sy,sr,0,6.3);cx.fill()}
 cx.fillStyle=k.mt;cx.beginPath();cx.moveTo(0,g.hy+1);for(i=0;i<mts.length;i++)cx.lineTo(i/(mts.length-1)*W,g.hy-mts[i]*g.sh);cx.lineTo(W,g.hy+1);cx.fill();
 gr=cx.createLinearGradient(0,g.hy,0,g.sh);gr.addColorStop(0,k.ground[0]);gr.addColorStop(1,k.ground[1]);cx.fillStyle=gr;cx.fillRect(0,g.hy,W,g.sh-g.hy);
 if(k.snow){var tb=W*.9,ty=g.hy+10*g.s,th2=70*g.s;cx.fillStyle=k.sil;cx.beginPath();cx.moveTo(tb-th2*.38,ty);cx.lineTo(tb,ty-th2);cx.lineTo(tb+th2*.38,ty);cx.fill();
  var LC=["#ff3d77","#ffe08a","#6fd3ff","#9dff9d"];for(i=0;i<14;i++){var q=(i*7%13)/13,lx=tb+(q-.5)*th2*.6*((i%7+1)/7),ly=ty-th2*((i%7)/7.6)-4*g.s;cx.globalAlpha=.55+.45*Math.abs(Math.sin(tms/400+i));cx.fillStyle=LC[i%4];cx.beginPath();cx.arc(lx,ly,2.2*g.s,0,6.3);cx.fill()}
  cx.globalAlpha=1;cx.fillStyle="#ffe08a";cx.beginPath();cx.arc(tb,ty-th2-3*g.s,4*g.s,0,6.3);cx.fill()}
 cx.fillStyle=k.sil;cx.globalAlpha=.7;var tx=[.08,.46,.63,.9],th=[34,22,28,24];for(i=0;i<4;i++){var bx=tx[i]*W,by=g.hy+8*g.s,hh=th[i]*g.s;cx.beginPath();cx.moveTo(bx-hh*.8,by);cx.lineTo(bx,by-hh);cx.lineTo(bx+hh*.8,by);cx.fill();cx.fillRect(bx-.7,by-hh-9*g.s,1.4,9*g.s)}cx.globalAlpha=1;
 var vis=visible(),bob=Math.abs(Math.sin(bp*Math.PI));
 var elf={},lv3=LV[S.li]&&LV[S.li].xlv===3&&S.mode!=="title";if(lv3&&S.hats){var got=0;for(var hi=0;hi<HO.length&&got<S.hats;hi++)if(HO[hi]<vis){elf[HO[hi]]=1;got++}}
 for(i=0;i<vis;i++){var d=dancers[i],x=d.x*W,y=dy(d,g),sc=g.s*d.h*(.6+d.d*.55),up=bob*7*sc*(.5+((i*7)%5)/5);
  cx.fillStyle=k.sil;cx.beginPath();cx.arc(x,y-34*sc-up,5.2*sc,0,6.3);cx.fill();
  cx.beginPath();cx.moveTo(x-6*sc,y-28*sc-up);cx.lineTo(x+6*sc,y-28*sc-up);cx.lineTo(x+4*sc,y);cx.lineTo(x-4*sc,y);cx.fill();
  cx.strokeStyle=k.sil;cx.lineWidth=2.4*sc;cx.lineCap="round";var ar=(d.arm>.45?-1:.3)*(8+bob*9)*sc;
  cx.beginPath();cx.moveTo(x-5*sc,y-26*sc-up);cx.lineTo(x-11*sc,y-26*sc-up+ar);cx.moveTo(x+5*sc,y-26*sc-up);cx.lineTo(x+11*sc,y-26*sc-up+ar*(d.arm>.7?1:.4));cx.stroke();
  if(elf[i]){var hy=y-34*sc-up,tip=(d.arm>.5?1:-1)*(5+2*Math.sin(tms/300+d.ph))*sc;
   cx.fillStyle="#1f9e4a";cx.beginPath();cx.moveTo(x-5.6*sc,hy-3*sc);cx.quadraticCurveTo(x,hy-13*sc,x+tip,hy-15*sc);cx.quadraticCurveTo(x+2*sc,hy-8*sc,x+5.6*sc,hy-3*sc);cx.closePath();cx.fill();
   cx.fillStyle="#ffe08a";cx.fillRect(x-5.8*sc,hy-4*sc,11.6*sc,2.2*sc);cx.beginPath();cx.arc(x+tip,hy-15*sc,1.7*sc,0,6.3);cx.fill();
   if(i%3===0){var ph2=(tms/900+d.ph)%1;cx.globalAlpha=(1-ph2)*.85;cx.fillStyle="#fff3e2";cx.font=Math.round(10*sc+4)+"px "+FONT;cx.textAlign="center";cx.fillText("\u266A",x+7*sc,hy-18*sc-ph2*16*sc);cx.globalAlpha=1}
   cx.fillStyle=k.sil}}
 cx.fillStyle=k.sil;cx.beginPath();cx.ellipse(g.vx,g.vy+16*g.s,120*g.s,30*g.s,0,0,6.3);cx.fill();
 player(g,k,bp);
 if(k.snow){cx.fillStyle="#fff";for(i=0;i<stars.length;i++){var sf=stars[i],fy=((sf.y*1.8+tms/9000*(1+sf.s))%1)*g.sh,fx2=(sf.x+Math.sin(tms/1400+sf.p)*.012)*W;cx.globalAlpha=.5+.4*sf.s/2;cx.beginPath();cx.arc(fx2,fy,1+sf.s*1.1,0,6.3);cx.fill()}cx.globalAlpha=1}
 if(S.mode==="play"&&S.heat>70){cx.fillStyle="rgba(255,40,30,"+((S.heat-70)/30*.22*(.6+.4*Math.sin(tms/90)))+")";cx.fillRect(0,0,W,g.sh)}
}
// ---------- the violinist (25 Dec 2026, second drawing): Seth Schwarz, drawn over his public photo from the Karoo (img/xo-moon-g20 on sethschwarz.com), so face,
// hairline, build and the way he holds the violin are his. Desert: batik shirt, red trousers. Winter: flower shirt, navy coat, pink scarf. No glasses.
// Inside, the coordinates are the pixels of that photo; outside, feet are at 0 and the hair ends at about -218. The head is drawn 1.68 times larger, so the face reads on a phone ----------
var SETH=(function(){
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
  F(g,"M 1154 372 Q 1160 352 1190 353 Q 1216 354 1226 374 Q 1233 390 1234 410 L 1239 440 Q 1242 456 1238 472 Q 1232 490 1214 499 Q 1194 505 1176 497 Q 1154 484 1147 458 L 1144 420 Z",haut);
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
  /* no glasses: eyes and brows after his press portraits. Brows straight and low, fuller near the nose; eyes grey blue, calm lids */
  F(g,"M 1178 398 Q 1192 392 1210 398 Q 1212 410 1205 415 Q 1190 418 1180 411 Z",win?"rgba(150,84,62,.2)":"rgba(140,66,38,.24)");F(g,"M 1220 398 Q 1228 393 1234 397 L 1235 411 Q 1226 416 1220 411 Z",win?"rgba(150,84,62,.2)":"rgba(140,66,38,.24)");
  var aug="M 1182 408.4 Q 1188 403.2 1195 402.9 Q 1203 403.2 1207.5 408.8 Q 1202 411.4 1194.5 411.5 Q 1187 411.4 1182 408.4 Z M 1219.8 408.6 Q 1222.5 403.6 1227.5 403.2 Q 1232 403.6 1234 407.4 Q 1231.6 411 1227 411.2 Q 1222.6 411 1219.8 408.6 Z";
  F(g,aug,"#eadfd5");g.save();P(g,aug);g.clip();g.fillStyle="#4b5b60";g.beginPath();g.arc(1196.8,406.8,5,0,TAU);g.ellipse(1228.6,406.8,3.9,4.9,0,0,TAU);g.fill();g.fillStyle="#7f969b";g.beginPath();g.arc(1196.8,407.4,3.7,0,TAU);g.ellipse(1228.6,407.4,2.8,3.6,0,0,TAU);g.fill();g.fillStyle="#141a1e";g.beginPath();g.arc(1196.9,406.8,2,0,TAU);g.ellipse(1228.8,406.8,1.6,2,0,0,TAU);g.fill();S(g,"M 1181 408.6 Q 1187 403.4 1195 403 Q 1203 403.4 1208 409 M 1219 408.8 Q 1222 404 1227.5 403.4 Q 1233 403.8 1235 408","rgba(60,34,26,.4)",2.6);g.restore();
  g.fillStyle="rgba(255,255,255,.9)";g.beginPath();g.arc(1198.3,405.4,.95,0,TAU);g.arc(1229.9,405.4,.8,0,TAU);g.fill();
  /* heavy upper lids, soft lower lids with a small smile line */
  F(g,"M 1180 408 Q 1186 399.6 1196 399.4 Q 1205 400 1208.6 408.8 Q 1203 403.4 1195 402.9 Q 1187.6 403.2 1180 408 Z M 1219 408.4 Q 1221.4 400.4 1228 400 Q 1233 400.8 1234.8 407 Q 1231.8 403.6 1227.5 403.2 Q 1222.6 403.6 1219 408.4 Z",win?"#d9a07e":"#c98558");
  S(g,"M 1180.4 408.8 Q 1187.6 403 1195 402.7 Q 1203.4 403 1208.2 409 M 1219.2 408.8 Q 1222.4 403.4 1227.5 403 Q 1232.6 403.4 1234.6 407.4","#4b2b1f",1.6);S(g,"M 1183 410 Q 1190 413 1195 412.8 Q 1202 412.8 1206 410.6 M 1221 410.6 Q 1226 413 1232.6 410.6",tief,1);S(g,"M 1184 415.6 Q 1194 419.4 1205 414.8 M 1221.6 415 Q 1227 417.8 1233 414.4",tief,1.2);
  var br=win?"rgba(118,80,50,.88)":"rgba(100,62,35,.88)";F(g,"M 1175 398.6 Q 1183 392.4 1194 392 Q 1203 392 1210.4 395.2 Q 1211.6 398.4 1209 399.4 Q 1202 395.8 1194 395.5 Q 1184 395.6 1175 398.6 Z M 1218.4 399.4 Q 1217.6 396 1220 394.8 Q 1226 391.4 1231 392.4 Q 1234 393.6 1235.4 397.4 Q 1230 395 1226 395.6 Q 1222 396.8 1218.4 399.4 Z",br);
  g.beginPath();for(n=0;n<9;n++){g.moveTo(1180+n*3.2,397-Math.sin(n/8*2.7)*1.7);g.lineTo(1183.6+n*3.2,394.6-Math.sin(n/8*2.7)*2)}g.strokeStyle="rgba(70,42,24,.35)";g.lineWidth=.8;g.stroke();
  /* bridge of the nose, where the glasses sat before */
  S(g,"M 1212 398 Q 1210 410 1208.4 420",win?"rgba(150,80,60,.3)":"rgba(130,58,34,.32)",2.2);
  /* hair on top: combed back from the forehead, a little ruffled */
  F(g,"M 1151 414 Q 1152 392 1161 378 Q 1160 366 1170 361 Q 1190 354 1206 357 Q 1220 361 1229 378 L 1233 396 Q 1238 374 1224 354 Q 1219 343 1206 336 L 1207 332 L 1198 332 Q 1192 327 1183 326 L 1185 330 Q 1168 327 1154 335 L 1146 334 L 1146 339 Q 1134 343 1127 353 L 1120 355 L 1123 360 Q 1115 372 1114 392 Q 1122 384 1130 382 L 1131 396 L 1138 384 L 1140 402 L 1146 388 Q 1146 402 1151 414 Z",V(g,1124,346,1222,366,["#7d532e","#ae7d46","#946439"]));
  var hr=rnd(9),t0;[["#64401f",2.2,9,.6],["#dcb277",1.5,13,.75],["#8a5c32",1.6,9,.8],["#c4935a",1.1,12,.8]].forEach(function(f){g.beginPath();for(var n=0;n<f[2];n++){t0=hr();var sx=1168+t0*56,sy=359-Math.sin(t0*3)*3+t0*t0*12,ex=1119+t0*46+hr()*10,ey=372-t0*34-hr()*5;g.moveTo(sx,sy);g.bezierCurveTo(sx-2,sy-13-t0*5,(sx+ex)/2+10,ey-6+(1-t0)*4,ex,ey)}g.strokeStyle=f[0];g.lineWidth=f[1];g.globalAlpha=f[3];g.stroke();g.globalAlpha=1});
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
 return {male:male}})();
// Seth instead of the silhouette (25 Dec 2026): winter coat in the Christmas sets, batik shirt in the week
function player(g,k,bp){var u=.86*g.s,h=S.mode==="play"&&S.heat>55?(S.heat-55)/45:0;cx.save();cx.translate(g.vx,g.vy);cx.scale(u,u);
 if(h){var q=cx.createRadialGradient(8,-120,20,8,-120,150);q.addColorStop(0,"rgba(255,90,50,"+(LV[S.li]&&LV[S.li].xmas?.34:.6)*h+")");q.addColorStop(1,"rgba(255,90,50,0)");cx.fillStyle=q;cx.fillRect(-150,-270,320,300)}
 SETH.male(cx,{w:Math.sin(bp*Math.PI*2)*.7,bogen:.25+.6*S.bow,bp:bp,art:LV[S.li]&&LV[S.li].xmas&&S.mode!=="title"?"winter":"wueste",licht:function(c,x,y,dx,dy){if(!window.__ssLed)return;c.save();c.globalCompositeOperation="lighter";for(var i=0;i<10;i++){var l=window.__ssLed(i,10),p=.1+.86*i/9;c.globalAlpha=.14+.86*l.b;c.fillStyle=l.c||"hsl("+l.h+",100%,"+l.l+"%)";c.beginPath();c.arc(x+dx*p,y+dy*p,1.6+1.9*l.b,0,6.3);c.fill()}c.restore()}});
 cx.restore()}
function lane(t,bp){var lh=laneH(),y0=H-lh,cy=y0+lh/2,hx=Math.max(54,W*.18),lead=S.spb*4,i,e,x;
 cx.fillStyle="rgba(10,4,16,.86)";cx.fillRect(0,y0,W,lh);cx.fillStyle="rgba(255,243,226,.18)";cx.fillRect(0,y0,W,1);cx.fillRect(hx,cy-.5,W-hx,1);
 var pulse=1-Math.min(1,(((bp%1)+1)%1)*2.5);cx.strokeStyle="#fff3e2";cx.lineWidth=2.5+pulse*2;cx.beginPath();cx.arc(hx,cy,21+pulse*3,0,6.3);cx.stroke();
 for(i=0;i<S.ev.length;i++){e=S.ev[i];var dt=e.t-t;if(dt>lead)break;if(dt<-.4||e.j===1)continue;x=hx+dt/lead*(W-hx);var a=e.j===2?.25:1;
  if(e.k==="n")heart(x,cy,13,"#ff5d8f",a);else{var ice=LV[S.li].xmas;cx.save();cx.globalAlpha=a*.35;cx.fillStyle=ice?"#dff3ff":"#6fd3ff";cx.beginPath();cx.arc(x,cy,20,0,6.3);cx.fill();cx.restore();if(ice)flake(x,cy,13,"#ffffff",a);else drop(x,cy+2,11,"#bfeaff",a)}}
 if(t<0){var c=Math.ceil(-t/S.spb);cx.fillStyle="#fff3e2";cx.font="600 "+Math.round(Math.min(W,H)*.2)+"px "+FONT;cx.textAlign="center";cx.textBaseline="middle";cx.globalAlpha=.9;cx.fillText(c>4?"":String(c),W*.62,(H-lh)*.42);cx.globalAlpha=1}
}
function drawParts(tms){var i,p,u;for(i=parts.length-1;i>=0;i--){p=parts[i];u=(tms-p.t)/p.dur;if(u<0)continue;if(u>=1){parts.splice(i,1);continue}
 if(p.fire){var fh=p.h*(p.rm?.5:Math.sin(Math.min(1,u*1.6)*1.5708)),fa=1-u*u,fw=16*(p.big?2.2:1)*(fh/p.h+.3),gr=cx.createLinearGradient(p.x0,p.y0,p.x0,p.y0-fh);gr.addColorStop(0,"rgba(255,240,170,"+fa+")");gr.addColorStop(.35,"rgba(255,150,40,"+fa*.9+")");gr.addColorStop(1,"rgba(200,30,10,0)");cx.fillStyle=gr;cx.beginPath();cx.moveTo(p.x0-fw,p.y0);cx.quadraticCurveTo(p.x0-fw*.6,p.y0-fh*.55,p.x0+Math.sin(tms/90)*fw*.3,p.y0-fh);cx.quadraticCurveTo(p.x0+fw*.6,p.y0-fh*.55,p.x0+fw,p.y0);cx.closePath();cx.fill();continue}
 if(p.drop){var px=p.x0+p.vx*u*.5,py=p.y0+p.vy*u*.5+220*u*u*.5;if(p.ice)flake(px,py,5,"#ffffff",1-u);else drop(px,py,4,"#9fdcff",1-u);continue}
 if(u<.22){var q=u/.22;drop(p.x0+p.kx*q,p.y0-14*q,4.5,"#9fdcff",1)}
 else{var v=(u-.22)/.78,sx=p.x0+p.kx,sy=p.y0-14,mx=(sx+p.x1)/2,my=Math.min(sy,p.y1)-90,w=1-v;
  heart(w*w*sx+2*w*v*mx+v*v*p.x1,w*w*sy+2*w*v*my+v*v*p.y1,6+3*Math.sin(v*3.14),v<.15?"#c79bd0":"#ff5d8f",v>.85?(1-v)/.15:1)}}}
function drawFx(tms){var g=geo(),i,f,u;cx.textAlign="center";cx.textBaseline="middle";
 for(i=fx.length-1;i>=0;i--){f=fx[i];u=(tms-f.t)/700;if(u>=1)fx.splice(i,1)}
 if(fx.length){f=fx[fx.length-1];u=(tms-f.t)/700;cx.globalAlpha=1-u*u;cx.fillStyle=f.col;cx.font="600 "+Math.round(20*g.s+4)+"px "+FONT;cx.fillText(f.txt.toUpperCase(),g.vx,g.vy-205*g.s-u*18);cx.globalAlpha=1}
 if(S.mode==="play"&&S.combo>=8){cx.fillStyle="#ffe08a";cx.font="600 "+Math.round(15*g.s+3)+"px "+FONT;cx.fillText("x"+mult()+"  ·  "+S.combo+" in a row",W*.66,Math.max(g.hy*.36,132))}}

// ---------- frame ----------
function frame(){
 if(!isOpen){raf=0;return}
 var tms=performance.now(),bp=tms/600,t=0,i,e;
 if(S.mode==="play"){
  t=now()-S.T0;bp=t/S.spb;
  var hb=S.spb/2,lim=now()+.25,endH=8+Math.ceil(S.tEnd/hb);
  while(S.nextH<endH&&S.Tc+S.nextH*hb<lim){var at=S.Tc+S.nextH*hb,h=S.nextH;
   if(h<8){if(h%2===0)tick(at,h===6?1320:880)}
   else{if(LV[S.li].xlv===3){var cn=CHOIR[h-8];if(cn)choir(at,cn[0],cn[1]*hb*.92,.035+.11*Math.min(1,S.hats/24))}
    var b=(h-8)>>1,rl=!LV[S.li].xmas&&SONGS[song]&&SONGS[song].reel;if(h%2===0){kick(at);if(rl&&b%2===1)tom(at,.4);if(LV[S.li].xmas&&b%2===1)clap(at)}else{if(rl)shaker(at);else hat(at);bass(at,LV[S.li].xmas?TUNE[LV[S.li].xlv].b[Math.floor(b/4)%16]:rl?SONGS[song].bassF[Math.floor(b/4)%8]:[110,87.31,130.81,98][Math.floor(b/4)%4],hb*.9)}}
   S.nextH++}
  for(i=0;i<S.ev.length;i++){e=S.ev[i];if(e.t>t-late())break;if(e.j)continue;e.j=2;
   if(e.k==="n"){S.combo=0;S.pst=0;S.st.m++;S.love-=9;say("missed","#ff8a8a");JJ.hit(.5);if(S.love<=0){S.love=0;fail("love");break}}
   else{S.st.wm++;say(LV[S.li].xmas?"ice!":"drink!","#9fdcff")}}
  if(S.mode==="play"&&t>S.tEnd)done();
  S.bow*=.86;
  if(S.mode==="play")$("shgHeat").style.width=Math.min(100,S.heat)+"%";if(S.mode==="play"){$("shgLove").style.width=Math.max(0,S.love)+"%";$("shgCoinN").textContent=S.bank+S.coins;var nb3=S.st.p+S.st.g+S.st.m;var lo=S.lastOff==null?null:Math.round(S.lastOff*1000);$("shgBeatN").textContent=nb3?beatPct()+"%"+(lo==null?"":Math.abs(lo)<8?" \u2022":lo<0?" \u25C2"+(-lo):" "+lo+"\u25B8"):"\u2013";$("shgBeatB").style.width=(nb3?beatPct():0)+"%";}
 }
 JJ.update(JJT?Math.min(.05,(tms-JJT)/1000):0);JJT=tms;
 cx.setTransform(DPR,0,0,DPR,0,0);cx.clearRect(0,0,W,H);cx.setTransform(DPR,0,0,DPR,JJ.sx()*DPR,JJ.sy()*DPR);
 scene(tms,bp);drawParts(tms);
 if(S.mode==="play"){lane(t,bp);if(storm(bp)){var rm=rmo(),sa=rm?.42:.4+.12*Math.sin(tms/170),dx;cx.fillStyle="rgba(190,140,90,"+sa+")";cx.fillRect(0,0,W,H-6);if(!rm){cx.fillStyle="rgba(235,200,150,.35)";for(dx=0;dx<14;dx++)cx.fillRect(((dx*97+tms*.6)%(W+120))-60,(dx*53%H),90,2)}}}else{cx.fillStyle="#12071a";cx.fillRect(0,H-laneH(),W,laneH())}
 cx.setTransform(DPR,0,0,DPR,0,0);JJ.draw(cx,DPR);JJ.post(cx);drawFx(tms);
 raf=requestAnimationFrame(frame);
}
function resize(){if(!isOpen)return;var r=cv.getBoundingClientRect();W=Math.max(200,r.width);H=Math.max(200,r.height);DPR=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);JJ.size(W,H);JJ.unit(Math.max(1,Math.min(2,W/420)))}

// ---------- open and close ----------
function open(){
 if(isOpen)return "Sweatheart is already on stage.";
 isOpen=true;lastFocus=document.activeElement;
 LAG=0;try{var rp=document.getElementById("rPow");if(rp&&rp.getAttribute("aria-pressed")==="true")rp.click()}catch(e){}   // the site's radio makes way for the game
 oldOverflow=document.documentElement.style.overflow;document.documentElement.style.overflow="hidden";
 root.hidden=false;JJ.wake();resize();title();if(!raf)raf=requestAnimationFrame(frame);
 return "On other planets also known as Seth Schwarz.";
}
function close(){
 if(!isOpen)return;isOpen=false;S.mode="title";root.hidden=true;
 document.documentElement.style.overflow=oldOverflow;
 try{if(AC&&AC.state==="running")AC.suspend()}catch(e){}
 try{if(/^#sweatheart/.test(location.hash))history.replaceState(null,"",location.pathname+location.search)}catch(e){}
 try{if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true})}catch(e){}
}

// ---------- input ----------
function bind(el,kind){el.addEventListener("pointerdown",function(ev){ev.preventDefault();ev.stopPropagation();press(kind,ev)})}
bind($("shgPlay"),"n");bind($("shgDrink"),"w");$("shgShake").addEventListener("pointerdown",function(ev){ev.preventDefault();shake()});cv.addEventListener("pointerdown",function(ev){ev.preventDefault();stageTap(ev)});
$("shgCtrl").addEventListener("pointerdown",function(ev){if(ev.target!==this)return;ev.preventDefault();stageTap(ev)});   // the gaps between the buttons count too
window.addEventListener("keydown",function(ev){
 if(!isOpen)return;var c=ev.code,used=true;
 var tg=ev.target;if(tg&&tg.tagName==="INPUT"&&c!=="Escape"&&c!=="Enter"&&c!=="NumpadEnter"){ev.stopPropagation();return}
 if(c==="Escape")close();
 else if(ev.repeat){used=(c==="Space")}
 else if(c==="Enter"||c==="NumpadEnter"){var b=$("shgGo");if(b&&$("shgOv").className!=="shg-off")b.click();else used=false}
 else if(c==="Space"||c==="KeyJ"||c==="KeyF"||c==="ArrowRight"){if(S.mode==="play")press("n");else{var g=$("shgGo");if(g&&$("shgOv").className!=="shg-off")g.click()}}
 else if(c==="KeyD"||c==="KeyW"||c==="ArrowLeft"||c==="ShiftLeft")press("w");
 else if(c==="KeyS"||c==="ArrowDown")shake();
 else used=false;
 if(used){ev.preventDefault()}
 ev.stopPropagation();   // while the game is open, the page behind it gets no keys
},true);
$("shgMute").addEventListener("click",function(){muted=!muted;this.textContent=muted?"Sound off":"Sound on";if(MG)MG.gain.value=muted?0:.8});
$("shgX").addEventListener("click",close);
document.addEventListener("visibilitychange",function(){if(!AC||!isOpen)return;try{if(document.hidden)AC.suspend();else AC.resume()}catch(e){}});
window.addEventListener("resize",resize);
if(window.matchMedia&&matchMedia("(pointer:fine)").matches){$("shgKD").textContent="key D";$("shgKP").textContent="Space";$("shgKS").textContent="key S"}

// ---------- the way in: the asterisk behind the night wordmark, #sweatheart, the console ----------
function plant(){
 var wm=document.querySelector("#night .hero .wordmark");if(!wm||document.getElementById("shgAst"))return;
 var a=document.createElement("button");a.type="button";a.id="shgAst";a.className="shg-ast";a.textContent="*";
 a.setAttribute("aria-label","Footnote: on other planets also known as Sweatheart. Opens the hidden game Sweat Heartz.");
 a.title="on other planets also known as Sweatheart";
 a.addEventListener("click",function(ev){ev.preventDefault();ev.stopPropagation();open()});
 wm.appendChild(a);
}
function byHash(){if(location.hash==="#sweatheart-xmas-test"){forceXmas=true;open()}else if(location.hash==="#sweatheart")open();else if(location.hash==="#sweatheart-level3"){open();if(xmasOpen()){if(!S.bank)S.bank=0;card(XM3)}}}
plant();
window.addEventListener("hashchange",byHash);
if(document.readyState==="complete")setTimeout(byHash,300);else window.addEventListener("load",function(){setTimeout(byHash,300)});
window.__ssSweatheart=open;
window.__ssSweatheartGame={S:S,press:press,now:now,start:startSet,open:open,close:close,LV:LV,isOpen:function(){return isOpen},xmas:function(on){forceXmas=!!on;return xmasOpen()},records:function(){return {coins:best,beat:bestBeat,xmas:bestXmas,ini:myIni}},song:function(i){if(i!=null)setSong(i);return SONGS[song].k},songs:SONGS,chal:function(){return chal}};
})();

/* © Zschornak Entertainment · sethschwarz.com · SSDR-A440 */;window.SSDR="A440 · Zschornak Entertainment · sethschwarz.com";