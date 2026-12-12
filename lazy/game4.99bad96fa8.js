/* © Zschornak Entertainment, Martin Zschornak · sethschwarz.com · All rights reserved · SSDR-A440 */

/* ==========================================================================
   Elves of Karoo — Game 04 · das Spiel (Fassung 8)
   Ein Skript für beide Hüllen: die eigenständige Seite (elves-of-karoo.html)
   und den Block in der Website (game4.html). Es fasst nur Elemente innerhalb
   seines Wurzelbereichs an (Attribut data-g4), nie die übrige Seite.

     ElvesOfKaroo(root, {lang, art, song, names, keysActive, visible,
                         lazyArt, onStart, debugName})  ->  api

   Fassung 8 (19. Nov 2026), nach Martins Rückmeldung „die Bedienung ist schlecht,
   keiner kann es benutzen", „der Basiston nervt", „wir wollten den Song benutzen":
   - Der echte Song läuft. Kein Dauerton, kein Klick mehr.
   - Ruf und Antwort, aber nichts merken: Was ein Tier singt, fällt als Noten zum
     Boot herunter. Tippen, wenn eine Note unten ankommt — genau einen Takt später.
   - Drei große Spuren (links, Mitte, rechts) statt fünf kleiner Felder.
   - Eine Runde dauert so lang wie der Song. Kein Verlieren mittendrin.
   - Das Spiel lernt das Timing des Geräts mit (Bluetooth-Kopfhörer, langsame Handys).

   Fassung 9 (20. Nov 2026), nach Martin: „wann kommen die echten Szenen rein? bisher läuft immer
   noch das gleiche Bild": Die Szenen des Musikvideos erzählen die Fahrt mit (Abschnitt „Regie").
   Der Zoom aufs Boot zum Start, für jedes Tier, das an Bord kommt, sein Moment aus dem Video,
   jede Etappe ihr eigenes Bild, Seth an der Geige im Fieber, am Ende der Flug weg vom Boot
   und die Nacht über dem Plattenspieler. Geladen wird immer nur, was als Nächstes dran ist.
   ========================================================================== */
window.ElvesOfKaroo = function(root, opt){
"use strict";
opt = opt || {};

/* ==========================================================================
   KONFIGURATION — alles, was sich einstellen lässt, steht hier.
   Zeiten in Sekunden, wenn nicht anders gesagt.
   ========================================================================== */
var CFG={

  /* Der Song. Tempo und erster Taktschlag kommen aus der Messung (source/game4/song.json),
     die build.py hier einsetzt; ohne Messung gelten diese Werte. */
  song:{ bpm:120, ersterSchlag:0.0, laenge:140 },

  zeit:{
    perfekt:0.075,       // so nah am Schlag zählt ein Ton als PERFECT
    gut:0.150,           // ... als GOOD (dahinter: daneben)
    mausFaktor:1.3,      // mit der Maus etwas großzügiger (Weg zwischen den Feldern)
    lernen:0.5,          // wie stark sich das Spiel nach jedem Tier an dein Timing anpasst (0 = gar nicht)
    lernenMax:0.30       // höchstens so viel Ausgleich (Bluetooth-Kopfhörer liegen bei ~0,2 s)
  },

  ablauf:{
    introTakte:2,        // Takte, bevor das erste Tier singt, und zwischen den Etappen
    versuche:2,          // so oft kommt ein Tier höchstens (dann schwimmt es weiter)
    finaleTakte:4        // so lang spielt der Song nach dem letzten Tier noch, dann blendet er aus
  },

  /* Rhythmen pro Etappe: Positionen in Achteln innerhalb eines Takts (0–7).
     Etappe 1 nur Viertel, Etappe 2 mit Achteln, Etappe 3 bis vier Töne. */
  muster:[
    [[0,4],[0,2],[2,6],[4,6],[0,6],[2,4]],
    [[0,2,4],[0,4,6],[0,3,4],[2,4,6],[0,2,6],[0,3,6]],
    [[0,2,4,6],[0,3,4,6],[0,2,3,4],[0,4,5,6],[2,3,4,6],[0,2,4],[0,3,6]]
  ],

  punkte:{ perfekt:100, gut:60, anBord:300, fieberMal:2 },
  fieber:{ serie:3, tiere:2 },     // drei Tiere ohne Fehler -> die nächsten zwei zählen doppelt

  /* Klang der Töne: drei Tonhöhen aus der Tonart des Songs (MIDI), weich gezupft.
     Werden durch die Messung ersetzt, wenn sie eine Tonart findet. */
  toene:[62,65,69],
  lautstaerke:{ song:0.9, ruf:0.20, antwort:0.16 },

  /* Der Song öffnet sich, je voller das Boot ist: Tiefpass von … bis … Hz */
  filter:{ leer:1400, voll:20000 },

  /* Die Szenen des Musikvideos: so lang (ms) blendet eine Szene in die nächste über, statt hart zu schneiden */
  szenen:{ blende:700 },

  /* Farben der drei Spuren (Brand Book, Kapitel 11): G-Saite Gold, Papier, A-Saite Blau */
  spuren:["#FFD36B","#FFFFFF","#6FB8FF"],

  tasten:{ belegung:{"arrowleft":0,"a":0,"s":0,"d":0,"f":0,"1":0,
                     " ":1,"arrowdown":1,"arrowup":1,"g":1,"h":1,"2":1,
                     "arrowright":2,"j":2,"k":2,"l":2,"3":2} }
};
if(opt.song && opt.song.bpm){ CFG.song.bpm=opt.song.bpm; CFG.song.ersterSchlag=opt.song.firstBeat||0;
  CFG.song.laenge=opt.song.length||CFG.song.laenge; if(opt.song.notes) CFG.toene=opt.song.notes; }

/* Die Hauptfiguren. Regel 4 der Website: in den Spielen nur erfundene Namen.
   Die Fee heißt „Forest Fairy" (Martin, 18. Nov, 22:02); Be ist nur gezeichnet. */
var NAMES = opt.names || {seth:"Seth Schwarz", be:"", fairy:"Forest Fairy"};

/* ==========================================================================
   TEXTE — alles, was ein Spieler liest, in beiden Sprachen.
   ========================================================================== */
var TXT={
 en:{
  animals:{
   puffin:{n:"Puffin",line:"Stands by the speaker and plays the offbeat."},
   penguin:{n:"Penguin",line:"Takes the turntables."},
   dog:{n:"Dog",line:"Drums the little hits between the bars."},
   duck:{n:"Duck",line:"Bobs along on the bass line."},
   elephant:{n:"Elephant",line:"Brings the low end you feel more than hear."},
   cat:{n:"Cat",line:"Puts the chords between the beats."},
   turtle:{n:"Tortoise",line:"Holds the long notes under everything."},
   ostrich:{n:"Ostrich",line:"Drives the hi-hats."},
   monkey:{n:"Monkey",line:"Climbs the melody up and down."},
   crane:{n:"Crane",line:"Carries the tune over everything."}
  },
  legs:[{n:"Departure",s:"Europe · calm sea"},{n:"Open Ocean",s:"Night and storm"},{n:"Arrival · Karoo",s:"Land and jungle"}],
  leg:function(i){ return "Leg "+i+" of 3"; },
  start:"Start the voyage", again:"Sail again", cont:"Continue", loading:"Loading the song …",
  lanes:["Left","Middle","Right"], keyLanes:["← / F","Space","→ / J"],
  keysLine:"Keys: <b>←</b> or <b>F</b> · <b>Space</b> · <b>→</b> or <b>J</b> · Enter starts",
  song:"Song", crewLab:function(n){ return "Crew "+n+"/10"; },
  title:function(){ return "<h1>Elves of Karoo</h1>"+
    "<p>The nutshell boat sails from Europe to South Africa. On the way the animals sing to you. "+
    "Sing back, and they come aboard.</p>"+
    "<p><b>How:</b> an animal sings a few notes. They drop down towards the boat. "+
    "Tap when a note lands on its ring, on the beat of the song. Nothing to remember.</p>"+
    "<p class='g4-sm'>Three lanes: tap left, middle or right, on the screen or on the big buttons. "+
    "Sound on. The fuller the boat, the fuller the song.</p>"; },
  sing:function(n){ return n+" sings"; },
  yourTurn:"Your turn",
  aboard:function(n){ return n+" is aboard"; },
  again1:function(n){ return n+" swims on · comes back once more"; },
  gone:function(n){ return n+" swims on"; },
  judge:{p:"PERFECT",g:"GOOD",m:"MISS",early:"EARLY",late:"LATE"},
  fever:"FEVER · double points",
  end:function(n,sc,best){ return "<h1>"+NAMES.fairy+"</h1>"+
    "<p>"+(n===10?"The whole crew is aboard. In the jungle the fairy is waiting: all leaves, a golden crown.":
      n+" of 10 animals are aboard. The fairy waits in the jungle for the rest.")+"</p>"+
    "<p class='g4-sm'>Score "+sc+" · Best "+best+"</p>"; },
  share:"Share my crew", shareSave:"Save my crew card", easy:"Easy · for kids", easyOn:"Easy on ✓",
  paused:"<h2>Paused</h2><p class='g4-sm'>The boat and the song wait for you.</p>",
  noSong:"<h2>The song did not load</h2><p class='g4-sm'>Check the connection and try again.</p>"
 },
 de:{
  animals:{
   puffin:{n:"Papageientaucher",line:"Er steht vorn an der Box und spielt das Offbeat."},
   penguin:{n:"Pinguin",line:"Er übernimmt die Plattenspieler."},
   dog:{n:"Hund",line:"Er trommelt die kleinen Schläge zwischen die Takte."},
   duck:{n:"Ente",line:"Sie wippt auf der Basslinie mit."},
   elephant:{n:"Elefant",line:"Er bringt den Bass, den man eher spürt als hört."},
   cat:{n:"Katze",line:"Sie setzt die Akkorde zwischen die Schläge."},
   turtle:{n:"Schildkröte",line:"Sie hält die langen Töne unter allem."},
   ostrich:{n:"Strauß",line:"Er treibt die Hi-Hats."},
   monkey:{n:"Affe",line:"Er klettert die Melodie rauf und runter."},
   crane:{n:"Kranich",line:"Er trägt die Melodie über allem."}
  },
  legs:[{n:"Abfahrt",s:"Europa · ruhige See"},{n:"Offener Ozean",s:"Nacht und Sturm"},{n:"Ankunft Karoo",s:"Land und Dschungel"}],
  leg:function(i){ return "Etappe "+i+" von 3"; },
  start:"Los geht's", again:"Noch einmal", cont:"Weiter", loading:"Der Song lädt …",
  lanes:["Links","Mitte","Rechts"], keyLanes:["← / F","Leer","→ / J"],
  keysLine:"Tastatur: <b>←</b> oder <b>F</b> · <b>Leertaste</b> · <b>→</b> oder <b>J</b> · Enter startet",
  song:"Song", crewLab:function(n){ return "Crew "+n+"/10"; },
  title:function(){ return "<h1>Elves of Karoo</h1>"+
    "<p>Das Nussschalen-Boot fährt von Europa nach Südafrika. Unterwegs singen dir die Tiere etwas vor. "+
    "Sing zurück, dann kommen sie an Bord.</p>"+
    "<p><b>So geht's:</b> Ein Tier singt ein paar Töne. Die fallen als Noten zum Boot herunter. "+
    "Tippen, wenn eine Note auf ihrem Ring landet, im Takt des Songs. Nichts merken.</p>"+
    "<p class='g4-sm'>Drei Spuren: links, Mitte, rechts tippen, auf dem Bild oder auf den großen Knöpfen. "+
    "Ton an. Je voller das Boot, desto voller der Song.</p>"; },
  sing:function(n){ return n+" singt"; },
  yourTurn:"Du bist dran",
  aboard:function(n){ return n+" ist an Bord"; },
  again1:function(n){ return n+" schwimmt weiter · kommt noch einmal"; },
  gone:function(n){ return n+" schwimmt weiter"; },
  judge:{p:"PERFEKT",g:"GUT",m:"DANEBEN",early:"FRÜH",late:"SPÄT"},
  fever:"FIEBER · doppelte Punkte",
  end:function(n,sc,best){ return "<h1>"+NAMES.fairy+"</h1>"+
    "<p>"+(n===10?"Die ganze Crew ist an Bord. Im Dschungel wartet die Fee: ganz aus Blättern, mit goldener Krone.":
      n+" von 10 Tieren sind an Bord. Die Fee wartet im Dschungel auf den Rest.")+"</p>"+
    "<p class='g4-sm'>Punkte "+sc+" · Bestes "+best+"</p>"; },
  share:"Meine Crew teilen", shareSave:"Crew-Karte speichern", easy:"Leicht · Kinder", easyOn:"Leicht an ✓",
  paused:"<h2>Pause</h2><p class='g4-sm'>Das Boot und der Song warten auf dich.</p>",
  noSong:"<h2>Der Song hat nicht geladen</h2><p class='g4-sm'>Verbindung prüfen und noch einmal versuchen.</p>"
 }
};
var T = TXT[opt.lang] || TXT.en;

var ANIMALS={};
Object.keys(T.animals).forEach(function(k){ ANIMALS[k]={n:T.animals[k].n, line:T.animals[k].line}; });
var ETAPPEN=[
  {list:["puffin","penguin","duck"]},
  {list:["cat","dog"]},
  {list:["elephant","ostrich","monkey","turtle","crane"]}
];
ETAPPEN.forEach(function(e,i){ e.n=T.legs[i].n; e.s=T.legs[i].s; });

/* ---------------- Elemente ---------------- */

function $(n){ return root.querySelector('[data-g4="'+n+'"]'); }

var cv=$("cv"), g=cv.getContext("2d",{alpha:false});
/* juice216b */var JJ=(function(){var n=function(){},z=function(){return 0},o={on:false,moment:n,hit:n,burst:n,bow:n,update:n,draw:n,post:n,size:n,unit:n,clear:n,sx:z,sy:z};o.wake=function(){var j,k;if(o.on||!window.SSJuice||!window.SSJuice.create)return;try{j=window.SSJuice.create(cv,{calm:!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches),shakeMax:0});for(k in j)o[k]=j[k]}catch(e){}};o.wake();return o})(),JJT=0;
var ov=$("ov"), ovBox=$("ovBox");
var deck=$("deck"), crewEl=$("crew");
var eBar=$("eBar"), scoreT=$("scoreT"), eLab=$("eLab");
var mqT=$("mqT"), mqS=$("mqS");
if(eLab) eLab.textContent=T.song;
if($("keys")) $("keys").innerHTML=T.keysLine;

/* ---------------- Zustand ---------------- */

var S={
  phase:"title",          // title · loading · intro · call · answer · rest · finale · end
  running:false, paused:false,
  et:0, queue:[], tries:{}, cur:null,
  notes:[],               // {lane, tc (gesungen), ta (landet), res:null|"p"|"g"|"m", dt}
  bar:0, phaseBar:0,      // Takt, in dem die aktuelle Phase begann
  crew:[], score:0, best:0, runs:0,
  streak:0, feverLeft:0,
  offset:0,               // gelerntes Timing des Geräts (Sekunden)
  lastRes:null, resT:0, legT:0, flashes:[],
  lastInput:"touch", endAt:0
};

/* ---------------- Felder (drei große Spuren) ---------------- */

var pads=[], pressT=[0,0,0];
for(var i=0;i<3;i++){
  (function(k){
    var b=document.createElement("button");
    b.type="button"; b.className="g4-pad";
    b.style.setProperty("--g4lane",CFG.spuren[k]);
    b.setAttribute("aria-label",T.lanes[k]);
    b.innerHTML="<i><span class='g4-kh'>"+T.keyLanes[k]+"</span></i>";
    b.addEventListener("pointerdown",function(e){
      e.preventDefault();
      S.lastInput=(e.pointerType==="mouse")?"mouse":"touch";
      tap(k);
    });
    deck.appendChild(b); pads.push(b);
  })(i);
}
/* Auch das Bild selbst ist eine Taste: wer auf eine Spur im Bild tippt, trifft diese Spur. */
cv.addEventListener("pointerdown",function(e){
  if(!S.running||S.paused) return;
  var r=cv.getBoundingClientRect(), x=(e.clientX-r.left)/r.width*cv.width, best=0, d=1e9;
  for(var k=0;k<3;k++){ var dd=Math.abs(x-laneX[k]); if(dd<d){ d=dd; best=k; } }
  e.preventDefault();
  S.lastInput=(e.pointerType==="mouse")?"mouse":"touch";
  tap(best);
});

/* ---------------- Tastatur ----------------
   Auf der Website nimmt das Spiel nur dann Tasten, wenn es im Blick ist und gemeint ist
   (opt.keysActive) — sonst scrollt die Leertaste die Seite wie immer. */
function keysOn(){ return opt.keysActive ? !!opt.keysActive() : true; }
document.addEventListener("keydown",function(e){
  if(e.metaKey||e.ctrlKey||e.altKey) return;
  var tg=e.target, tn=tg&&tg.tagName;
  if(tn==="INPUT"||tn==="TEXTAREA"||tn==="SELECT"||(tg&&tg.isContentEditable)) return;
  if(!keysOn()) return;
  var key=(e.key||"").toLowerCase();
  if(!ov.classList.contains("hide")){
    if(key==="enter"||key===" "){ var go=$("go"); if(go){ e.preventDefault(); go.click(); } }
    return;
  }
  if(!S.running||S.paused) return;
  var k=CFG.tasten.belegung[key];
  if(k===undefined) return;
  e.preventDefault();
  if(e.repeat) return;
  S.lastInput="key";
  tap(k);
});

/* ---------------- Audio ---------------- */

var AC=window.AudioContext||window.webkitAudioContext, ac=null, master=null, songG=null, lp=null;
var songBuf=null, songSrc=null, songLoading=null, beat0=0, songT0=0;

function audioInit(){
  if(ac) return;
  try{ ac=new AC({latencyHint:"interactive"}); }catch(e){ try{ ac=new AC(); }catch(e2){ return; } }
  master=ac.createGain(); master.gain.value=1; master.connect(ac.destination);
  lp=ac.createBiquadFilter(); lp.type="lowpass"; lp.frequency.value=CFG.filter.leer; lp.Q.value=0.5;
  songG=ac.createGain(); songG.gain.value=CFG.lautstaerke.song;
  lp.connect(songG); songG.connect(master);
}
function now(){ return ac?ac.currentTime:performance.now()/1000; }
/* Was man gerade hört, liegt um die Ausgabeverzögerung hinter der Uhr. */
function outLat(){ return ac ? ((ac.outputLatency||0)+(ac.baseLatency||0)) : 0; }
function heard(){ return now()-outLat(); }
function spb(){ return 60/CFG.song.bpm; }
function bar(){ return 4*spb(); }
function barStart(b){ return beat0+b*bar(); }
function f(m){ return 440*Math.pow(2,(m-69)/12); }

function loadSong(){
  if(songBuf) return Promise.resolve(songBuf);
  if(songLoading) return songLoading;
  var src=opt.song&&opt.song.src;
  if(!src||!ac) return Promise.reject("no song");
  songLoading=fetch(src).then(function(r){ if(!r.ok) throw r.status; return r.arrayBuffer(); })
    .then(function(ab){ return new Promise(function(res,rej){ ac.decodeAudioData(ab,res,rej); }); })
    .then(function(buf){ songBuf=buf; CFG.toene.forEach(function(m){ pizzBuffer(ac,m); pizzBuffer(ac,m+12); pizzBuffer(ac,m+24); }); return buf; });
  songLoading.catch(function(){ songLoading=null; });
  return songLoading;
}
function startSong(when){
  stopSong();
  songSrc=ac.createBufferSource(); songSrc.buffer=songBuf; songSrc.connect(lp);
  songSrc.start(when);
  songT0=when; beat0=when+CFG.song.ersterSchlag;
  songG.gain.cancelScheduledValues(when); songG.gain.setValueAtTime(CFG.lautstaerke.song,when);
}
function stopSong(){ if(songSrc){ try{ songSrc.stop(); }catch(e){} songSrc=null; } }
function fadeSong(sec){
  if(!ac||!songG) return; var t=ac.currentTime;
  songG.gain.cancelScheduledValues(t); songG.gain.setValueAtTime(songG.gain.value,t);
  songG.gain.linearRampToValueAtTime(0.0001,t+sec);
}
function openFilter(){
  if(!lp) return;
  var x=S.crew.length/10, hz=CFG.filter.leer*Math.pow(CFG.filter.voll/CFG.filter.leer,x);
  if(S.feverLeft>0) hz=CFG.filter.voll;
  lp.frequency.setTargetAtTime(hz,ac.currentTime,0.6);
}
/* Pizzicato der Geige (Martin, 19. Nov, 22:57 und 23:01: „mehr komplexer").
   Jede Tonhöhe wird einmal berechnet und dann nur noch abgespielt:
   - Saite: Karplus-Strong mit Bruchteil-Verzögerung (genau gestimmt), angeschlagen an einer Zupfstelle
     (ein Siebtel der Saite: hohl-warmer Klang), mit frequenzabhängiger Dämpfung;
   - zwei Schwingungsebenen, leicht gegeneinander verstimmt und verschieden schnell abklingend:
     das Schweben und der zweistufige Ausklang einer echten Saite;
   - ein kurzer Anschlag der Fingerkuppe;
   - der Geigenkörper als Faltung mit zwölf Holzresonanzen (A0 um 275 Hz bis zum Steg-Bereich um 2–3 kHz);
   - ein kurzer, leichter Raum.
   Nichts darunter brummt: kein Dauerton, kein Klick — der Takt kommt aus dem Song. */
var PIZZ={};
function ksString(sr,hz,len,damp,bright,pickPos,seed){
  var D=sr/hz-(1-bright), y=new Float32Array(len), N=Math.floor(D), fr=D-N;   // Dämpfungsfilter verzögert um (1-bright) Proben
  // Anregung: weiches Rauschen, gefaltet mit der Zupfstelle (Kammfilter)
  var exc=new Float32Array(N+2), lp=0, P=Math.max(1,Math.round(N*pickPos)), rnd=seed;
  for(var i=0;i<N+2;i++){ rnd=(rnd*16807)%2147483647; var r=(rnd/2147483647)*2-1; lp+=0.5*(r-lp); exc[i]=lp; }
  for(var k=0;k<N+2;k++){ y[k]=exc[k]-(k>=P?exc[k-P]:0); }
  for(var n=N+2;n<len;n++){
    var a=y[n-N]*(1-fr)+y[n-N-1]*fr, b=y[n-N-1]*(1-fr)+y[n-N-2]*fr;
    y[n]=damp*(bright*a+(1-bright)*b);
  }
  return y;
}
function pizzBuffer(ctx,m){
  var key=m+"@"+ctx.sampleRate; if(PIZZ[key]) return PIZZ[key];
  var sr=ctx.sampleRate, hz=f(m), len=Math.floor(sr*1.1);
  var hi=Math.min(1,(hz-200)/1200);                         // hohe Töne klingen schneller ab
  var s1=ksString(sr,hz*Math.pow(2,-0.8/1200),len,0.9905-0.004*hi,0.62,1/7,m*7919+1);
  var s2=ksString(sr,hz*Math.pow(2,1.6/1200),len,0.9950-0.003*hi,0.55,1/7.6,m*104729+3);
  var buf=ctx.createBuffer(1,len,sr), d=buf.getChannelData(0), peak=0;
  // Fingerkuppe: 6 ms gedämpftes Rauschen um 1,4 kHz
  var nlen=Math.floor(sr*0.006), bp1=0, bp2=0, rnd=m*48271+11;
  for(var n=0;n<len;n++){
    var v=0.62*s1[n]+0.38*s2[n];
    if(n<nlen){ rnd=(rnd*48271)%2147483647; var r=(rnd/2147483647)*2-1; bp1+=0.35*(r-bp1); bp2+=0.35*(bp1-bp2);
      v+=(bp1-bp2)*0.9*(1-n/nlen); }
    d[n]=v; if(Math.abs(v)>peak) peak=Math.abs(v);
  }
  var fadeOut=Math.floor(sr*0.15);
  for(var q=0;q<len;q++){ var e=q>len-fadeOut?(len-q)/fadeOut:1; d[q]=d[q]/(peak||1)*e; }
  PIZZ[key]={buf:buf}; return PIZZ[key];
}
/* Geigenkörper: Antwort aus zwölf abklingenden Resonanzen (Frequenz Hz, Stärke, Güte) */
var BODY_MODES=[[275,1.0,18],[405,0.55,22],[460,0.9,25],[540,0.8,25],[700,0.35,28],[860,0.4,30],
                [1050,0.3,30],[1350,0.3,32],[1800,0.28,34],[2400,0.42,30],[2900,0.38,28],[3600,0.18,30]];
function bodyIR(ctx){
  var sr=ctx.sampleRate, len=Math.floor(sr*0.18), b=ctx.createBuffer(1,len,sr), d=b.getChannelData(0), pk=0;
  for(var n=0;n<len;n++){ var t=n/sr, v=0;
    for(var k=0;k<BODY_MODES.length;k++){ var M=BODY_MODES[k], tau=M[2]/(Math.PI*M[0]);
      v+=M[1]*Math.exp(-t/tau)*Math.sin(2*Math.PI*M[0]*t+k); }
    d[n]=v; if(Math.abs(v)>pk) pk=Math.abs(v); }
  d[0]+=pk*2.5;                      // direkter Anteil der Saite, damit der Anschlag klar bleibt
  return b;
}
function roomIR(ctx){
  var sr=ctx.sampleRate, len=Math.floor(sr*1.2), b=ctx.createBuffer(2,len,sr);
  for(var c=0;c<2;c++){ var d=b.getChannelData(c), lp=0, rnd=c*7+5;
    for(var n=0;n<len;n++){ rnd=(rnd*16807)%2147483647; var r=(rnd/2147483647)*2-1; lp+=0.3*(r-lp);
      d[n]=lp*Math.exp(-n/(sr*0.28))*(n<sr*0.012?0:1); } }
  return b;
}
var pizzIn=null;
function pizzChain(ctx,dest){
  var inp=ctx.createGain(), body=ctx.createConvolver(), room=ctx.createConvolver(), wet=ctx.createGain(), dry=ctx.createGain();
  var hp=ctx.createBiquadFilter(); hp.type="highpass"; hp.frequency.value=170;
  body.normalize=true; body.buffer=bodyIR(ctx); room.normalize=true; room.buffer=roomIR(ctx);
  wet.gain.value=0.22; dry.gain.value=1;
  inp.connect(hp); hp.connect(body); body.connect(dry); dry.connect(dest);
  body.connect(room); room.connect(wet); wet.connect(dest);
  return inp;
}
function pizz(ctx,dest,m,when,vol){
  var P=pizzBuffer(ctx,m), src=ctx.createBufferSource(), gn=ctx.createGain();
  src.buffer=P.buf; gn.gain.value=vol*20;
  src.connect(gn); gn.connect(dest);
  src.start(when); src.stop(when+1.1);
}
function pluck(m,when,vol){
  if(!ac) return;
  if(!pizzIn) pizzIn=pizzChain(ac,master);
  pizz(ac,pizzIn,m,when,vol);
}

/* ---------------- Ablauf ----------------
   Alles hängt am Taktraster des Songs. Pro Tier drei Takte:
     Ruf      — das Tier singt, jede Note erscheint oben in ihrer Spur und beginnt zu fallen
     Antwort  — genau einen Takt später landet jede Note auf ihrem Ring: jetzt tippen
     Pause    — Ergebnis, dann das nächste Tier
   Zwischen den Etappen und am Anfang: zwei Takte Song, Etappenname im Bild. */

function load(){ try{ var o=JSON.parse(localStorage.getItem("ss-elves")||"{}"); S.best=o.best||0; S.runs=o.runs||0;
  if(typeof o.offset==="number") S.offset=Math.max(-CFG.zeit.lernenMax,Math.min(CFG.zeit.lernenMax,o.offset)); }catch(e){} }
function save(){ try{ localStorage.setItem("ss-elves",JSON.stringify({best:S.best,runs:S.runs,offset:S.offset})); }catch(e){} }

function startGame(){
  JJ.wake(); audioInit();
  if(!ac){ panel(T.noSong+btn(T.again)); $("go").onclick=function(){ hidePanel(); startGame(); }; return; }
  if(ac.state==="suspended"){ try{ ac.resume(); }catch(e){} }
  if(opt.onStart){ try{ opt.onStart(); }catch(e){} }
  artDone=true; need(BRAUCHT[0].concat(BRAUCHT[1]));   // die Szenen der ersten zwei Etappen laden, solange der Song lädt
  // ein stiller Ton im Tippen weckt den Ton auf Handys (iOS spielt sonst nichts)
  pluck(60,ac.currentTime,0.0002);
  if(!songBuf){
    S.phase="loading"; panel("<h2>"+T.loading+"</h2>");
    loadSong().then(function(){ hidePanel(); begin(); })
      .catch(function(){ S.phase="title"; panel(T.noSong+btn(T.again)); $("go").onclick=function(){ hidePanel(); startGame(); }; });
    return;
  }
  begin();
}
function begin(){
  S.paused=false; S.running=true; S.et=0; S.crew=[]; S.score=0; S.streak=0; S.feverLeft=0;
  S.tries={}; S.notes=[]; S.lastRes=null; S.flashes=[]; S.cur=null;
  S.runs++; save();
  var t=ac.currentTime+0.15;
  startSong(t);
  // erste ganze Taktgrenze nach dem Start (der Song kann mit einem Auftakt beginnen)
  S.bar=Math.max(0,Math.ceil((t+VORLAUF-beat0)/bar()-1e-6));
  S.endAt=songT0+Math.min(CFG.song.laenge,songBuf.duration)-0.05;
  lp.frequency.cancelScheduledValues(ac.currentTime); lp.frequency.value=CFG.filter.leer;
  playVideos();
  endMoment(); DIR.next=null;   // die Nacht vom letzten Mal freigeben
  startLeg(0);
  cue("ev_intro");         // das Boot kommt von weit her ins Bild
  renderCrew();
}
function startLeg(i){
  S.et=i; S.queue=ETAPPEN[i].list.slice();
  S.phase="intro"; S.phaseBar=S.bar; S.legT=barStart(S.bar);
  mqT.textContent=ETAPPEN[i].n; mqS.textContent=T.leg(i+1);
  if(i===1){ need(BRAUCHT[2]); cueSoon("ev_ocean"); }   // offener Ozean: die Kamera taucht zu den Delfinen
  if(i===2) cueSoon("ev_coast");                        // die afrikanische Küste kommt ins Bild
}
function pickPattern(){
  var P=CFG.muster[S.et], pos=P[Math.floor(Math.random()*P.length)];
  var lane=Math.floor(Math.random()*3), out=[];
  for(var i=0;i<pos.length;i++){
    if(i>0){ var r=Math.random(); lane = r<0.4 ? lane : (r<0.7 ? (lane+1)%3 : (lane+2)%3); }
    out.push({pos:pos[i],lane:lane});
  }
  // Etappe 1: zwei Töne nie auf derselben Spur, damit man sofort sieht, dass es drei Spuren gibt
  if(S.et===0 && out.length===2 && out[0].lane===out[1].lane) out[1].lane=(out[0].lane+1+Math.floor(Math.random()*2))%3;
  return out;
}
function nextAnimal(){
  // Ende des Songs erreicht oder alle an Bord?
  if(S.crew.length===10){ finale(); return; }
  if(barStart(S.bar+3) > S.endAt){ finale(); return; }
  if(!S.queue.length){
    if(S.et<2){ startLeg(S.et+1); return; }
    finale(); return;
  }
  S.cur=S.queue.shift();
  S.tries[S.cur]=(S.tries[S.cur]||0)+1;
  var tc0=barStart(S.bar), tb=bar(), e8=tb/8, pat=pickPattern();
  S.notes=pat.map(function(p){ var tc=tc0+p.pos*e8; return {lane:p.lane, tc:tc, ta:tc+tb, res:null, dt:0, sung:false}; });
  S.phase="call"; S.phaseBar=S.bar;
}
/* Der Spieler tippt auf Spur k */
function tap(k){
  pressT[k]=performance.now();
  if(!S.running||S.paused) return;
  var t=now(), tj=t-outLat()-S.offset;
  var win=CFG.zeit.gut*(S.lastInput==="mouse"?CFG.zeit.mausFaktor:1), pw=CFG.zeit.perfekt*(S.lastInput==="mouse"?CFG.zeit.mausFaktor:1);
  // nächste offene Note in der Nähe, egal welche Spur
  var best=null, bd=1e9;
  for(var i=0;i<S.notes.length;i++){ var n=S.notes[i]; if(n.res) continue;
    var d=Math.abs(tj-n.ta); if(d<bd){ bd=d; best=n; } }
  if(!best || bd>win){ pluck(CFG.toene[k],t,CFG.lautstaerke.antwort*0.5); return; }   // nichts in Reichweite: nur ein leiser Ton, keine Strafe
  if(best.lane!==k){
    // falsche Spur: nur zählen, wenn auf der richtigen Spur nichts Näheres wartet
    best.res="m"; best.dt=tj-best.ta; flash(best.lane,"m",0);
    pluck(CFG.toene[k],t,CFG.lautstaerke.antwort*0.5); return;
  }
  best.dt=tj-best.ta;
  best.res = bd<=pw ? "p" : "g";
  S.score+=Math.round((best.res==="p"?CFG.punkte.perfekt:CFG.punkte.gut)*(S.feverLeft>0?CFG.punkte.fieberMal:1));
  pluck(CFG.toene[k],t,CFG.lautstaerke.antwort);
  flash(k,best.res,best.dt); JJ.moment(best.res==="p"?"pays":"catch",laneX[k],hitY);
  try{ if(navigator.vibrate && !RM) navigator.vibrate(best.res==="p"?18:8); }catch(e){}   /* item 351: a small buzz on a hit (phones that allow it) */
}
function flash(k,res,dt){ S.flashes.push({k:k,res:res,dt:dt,t:performance.now()}); if(S.flashes.length>8) S.flashes.shift(); }

function evaluate(){
  var miss=0, errs=[];
  S.notes.forEach(function(n){ if(n.res==="m"||!n.res) miss++; else errs.push(n.dt); });
  var n=S.notes.length, allowed = n<=2 ? 0 : 1, ok = miss<=allowed;
  // Timing des Geräts lernen: liegt jemand stets zu spät oder zu früh, rückt das Raster nach
  if(errs.length>=2 && CFG.zeit.lernen>0){
    var m=errs.reduce(function(a,b){return a+b;},0)/errs.length;
    if(Math.abs(m)>0.02){ S.offset=Math.max(-CFG.zeit.lernenMax,Math.min(CFG.zeit.lernenMax,S.offset+m*CFG.zeit.lernen)); save(); }
  }
  var A=ANIMALS[S.cur];
  if(ok){
    var fev0=S.feverLeft, was=sceneSlot();
    S.crew.push(S.cur);
    try{ if(navigator.vibrate && !RM) navigator.vibrate(S.crew.length===10?[40,60,40,60,120]:[25,40,25]); }catch(e){}
    S.score+=Math.round(CFG.punkte.anBord*(S.feverLeft>0?CFG.punkte.fieberMal:1));
    if(S.feverLeft>0) S.feverLeft--;
    if(miss===0){ S.streak++; if(S.streak>=CFG.fieber.serie){ S.streak=0; S.feverLeft=CFG.fieber.tiere; } } else S.streak=0;
    S.lastRes={ok:true,title:T.aboard(A.n),line:A.line};
    var mo=momentFor(S.cur, S.feverLeft>0 && fev0===0); if(mo) cue(mo,false,was); JJ.moment(S.feverLeft>0&&fev0===0?"drop":"chain",cv.width/2,cv.height*0.3);
    // Freudentöne aus der Tonart, leise über dem Song
    var t=now(); pluck(CFG.toene[0]+12,t,0.10); pluck(CFG.toene[1]+12,t+0.08,0.10); pluck(CFG.toene[2]+12,t+0.16,0.12);
  } else {
    S.streak=0; if(S.feverLeft>0) S.feverLeft--;
    var more = S.tries[S.cur] < CFG.ablauf.versuche;
    if(more) S.queue.push(S.cur);
    S.lastRes={ok:false,title:more?T.again1(A.n):T.gone(A.n),line:""};
  }
  S.resT=performance.now();
  openFilter(); renderCrew();
}

function finale(){
  if(S.phase==="finale"||S.phase==="end") return;
  S.bar=Math.floor((now()+VORLAUF-beat0)/bar()+1e-6); S.phase="finale"; S.phaseBar=S.bar; S.cur=null; S.notes=[];
  mqT.textContent=NAMES.fairy; mqS.textContent=ETAPPEN[2].n; JJ.moment(S.crew.length===10?"finale":"drop",cv.width/2,cv.height*0.45);
  if(S.crew.length===10 && lp) lp.frequency.setTargetAtTime(CFG.filter.voll,ac.currentTime,0.3);
  var t=now(), mel=CFG.toene.concat([CFG.toene[0]+12]);
  for(var i=0;i<mel.length;i++) pluck(mel[i]+12,t+0.2+i*spb()*0.5,0.12);
  cue("ev_zoomout",true);   // die Kamera fliegt weg vom Boot
}

/* item 350 (Martin, 12 Dec 2026: "1 yes!"): the crew card. At the end of a voyage the crew lines up on a story-sized card
   (1080 x 1920): your animals on the boat, a rank by how many came aboard, "your animal", score, and the address to play.
   One tap shares it (Web Share with a file where the phone allows it), otherwise it downloads. Brand: black, white, one pink line,
   the name in Cinq Noire (family alias "Ballet Mecanique"), sentences in Chivo, labels in IBM Plex Mono. */
function crewRank(n){
  var en=["Castaway","Stowaway","Stowaway","Stowaway","Deckhand","Deckhand","Deckhand","First Mate","First Mate","First Mate","Captain of the Karoo"],
      de=["Schiffbrüchig","Blinder Passagier","Blinder Passagier","Blinder Passagier","Matrose","Matrose","Matrose","Erster Maat","Erster Maat","Erster Maat","Kapitän der Karoo"];
  return (opt.lang==="de"?de:en)[Math.max(0,Math.min(10,n))];
}
function crewCanvas(){
  var W=1080,H=1920, c=document.createElement("canvas"); c.width=W; c.height=H;
  var x=c.getContext("2d"), n=S.crew.length, de=opt.lang==="de";
  x.fillStyle="#000"; x.fillRect(0,0,W,H);
  var M="500 30px 'IBM Plex Mono',ui-monospace,monospace";
  function sp(t,X,Y,col,f){ x.font=f||M; x.fillStyle=col; var cx=X; for(var i=0;i<t.length;i++){ x.fillText(t[i],cx,Y); cx+=x.measureText(t[i]).width+6; } }
  sp(de?"ELVES OF KAROO · MEINE CREW":"ELVES OF KAROO · MY CREW",96,170,"#fff");
  sp("SA-004 · SCHWARZ ARCADE",96,220,"rgba(255,255,255,.55)");
  // stars
  var seed=S.score+7; function rnd(){ seed=(seed*9301+49297)%233280; return seed/233280; }
  for(var i=0;i<120;i++){ x.fillStyle="rgba(255,255,255,"+(0.2+rnd()*0.5)+")"; x.beginPath(); x.arc(rnd()*W, 300+rnd()*520, rnd()<.8?1.4:2.2, 0, 7); x.fill(); }
  // sea lines
  x.strokeStyle="rgba(255,255,255,.45)"; x.lineWidth=2;
  for(var k=0;k<6;k++){ x.beginPath(); for(var X=80;X<=W-80;X+=8){ var Y=1262+k*16+4*Math.sin(X/40+k); if(X===80) x.moveTo(X,Y); else x.lineTo(X,Y); } x.stroke(); }
  // hull (white outline)
  x.strokeStyle="#fff"; x.lineWidth=6; x.beginPath(); x.moveTo(140,1090); x.lineTo(940,1090); x.lineTo(840,1240); x.lineTo(240,1240); x.closePath(); x.stroke();
  // the animals, drawn with the game's own figures
  var og=g; g=x; try{
    var back=S.crew.slice(5,10), front=S.crew.slice(0,5), j, x0;
    x0=W/2-(back.length-1)*150/2; for(j=0;j<back.length;j++) drawAnimal(back[j], x0+j*150+40, 975, 1.6);
    x0=W/2-(front.length-1)*160/2; for(j=0;j<front.length;j++) drawAnimal(front[j], x0+j*160, 1088, 1.9);
  }catch(e){} g=og;
  // the one pink line
  x.fillStyle="#E4007C"; x.fillRect(96,1400,90,8);
  x.fillStyle="#fff"; x.font="600 78px Chivo,'Helvetica Neue',Arial,sans-serif";
  x.fillText(crewRank(n)+".",96,1495);
  x.font="400 40px Chivo,'Helvetica Neue',Arial,sans-serif"; x.fillStyle="rgba(255,255,255,.85)";
  x.fillText((de?n+" von 10 Tieren an Bord.":n+" of 10 animals aboard."),96,1565);
  if(n){ var fav=S.crew[S.score%n], a=ANIMALS[fav];
    x.fillText((de?"Mein Tier: ":"My animal: ")+a.n+".",96,1622);
    x.font="400 32px Chivo,'Helvetica Neue',Arial,sans-serif"; x.fillStyle="rgba(255,255,255,.6)"; x.fillText(a.line,96,1670); }
  sp((de?"PUNKTE ":"SCORE ")+S.score,96,1735,"rgba(255,255,255,.6)","500 26px 'IBM Plex Mono',ui-monospace,monospace");
  sp((de?"SPIEL MIT · ":"PLAY · ")+"sethschwarz.com/#nElves",96,1775,"rgba(255,255,255,.6)","500 26px 'IBM Plex Mono',ui-monospace,monospace");
  x.fillStyle="#fff"; x.font="400 64px 'Ballet Mecanique',Chivo,sans-serif"; x.fillText("Seth Schwarz",96,1855);
  return c;
}
function shareCrew(b){
  var c; try{ c=crewCanvas(); }catch(e){ return; }
  var name="elves-of-karoo-my-crew.png", url="https://sethschwarz.com/#nElves";
  c.toBlob(function(blob){
    if(!blob) return;
    var f=null; try{ f=new File([blob],name,{type:"image/png"}); }catch(e){}
    if(f && navigator.canShare && navigator.canShare({files:[f]})){
      navigator.share({files:[f], title:"Elves of Karoo", text:(opt.lang==="de"?"Meine Crew · ":"My crew · ")+url}).catch(function(){});
    } else {
      var a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=name; document.body.appendChild(a); a.click();
      setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); },1500);
      if(b) b.textContent=T.shareSave+" ✓";
    }
  },"image/png");
}
function endRun(){
  S.phase="end"; S.running=false;
  fadeSong(2.5);
  cue("ev_night",true);     // die Nacht über dem Plattenspieler, das letzte Bild des Videos
  if(S.score>S.best) S.best=S.score; save();
  panel(T.end(S.crew.length,S.score,S.best)+"<div class='g4-btns'>"+btn(T.again)+(S.crew.length?"<button type='button' class='g4-btn g4-share' data-g4='share'>"+T.share+"</button>":"")+"</div>");
  $("go").onclick=function(){ hidePanel(); startGame(); };
  var sb=$("share"); if(sb) sb.onclick=function(){ shareCrew(sb); };
}

/* Fortschreiben im Takt. Zwei Uhren: Neues wird ein Stück im Voraus geplant (damit der Ruf
   genau auf dem Schlag erklingt), Antworten werden nach dem gemessen, was man hört. */
var VORLAUF=0.12;
function step(){
  if(!S.running||S.paused) return;
  var th=heard()-S.offset;
  if(S.phase==="call"){
    S.notes.forEach(function(n){ if(!n.sung && n.tc-0.2<now()){ n.sung=true; pluck(CFG.toene[n.lane]+12,Math.max(now(),n.tc),CFG.lautstaerke.ruf); } });
  }
  var win=CFG.zeit.gut*(S.lastInput==="mouse"?CFG.zeit.mausFaktor:1);
  S.notes.forEach(function(n){ if(!n.res && th > n.ta+win){ n.res="m"; flash(n.lane,"m",0); } });

  var bA=Math.floor((now()+VORLAUF-beat0)/bar()+1e-6);
  if(S.phase==="intro" && bA>=S.phaseBar+CFG.ablauf.introTakte){ S.bar=bA; nextAnimal(); return; }
  if(S.phase==="call" && th>=barStart(S.phaseBar+1)){ S.phase="answer"; return; }
  if(S.phase==="answer" && th>=barStart(S.phaseBar+2)){
    S.notes.forEach(function(n){ if(!n.res) n.res="m"; });
    evaluate(); S.phase="rest"; return;
  }
  if(S.phase==="rest" && bA>=S.phaseBar+3){ S.bar=bA; nextAnimal(); return; }
  if(S.phase==="finale" && (bA>=S.phaseBar+CFG.ablauf.finaleTakte || now()>S.endAt)){ endRun(); return; }
}

/* ---------------- Pause ----------------
   Die Spieluhr ist die Uhr des AudioContext. Wird er angehalten, steht alles —
   Song, fallende Noten, Videoloops — genau dort, wo es war. */
var pausePanel=false;
function pause(){
  if(S.paused) return;
  S.paused=true;
  if(ac && ac.state==="running"){ try{ ac.suspend(); }catch(e){} }
  pauseVideos();
  if(S.running && ov.classList.contains("hide")){
    pausePanel=true; panel(T.paused+btn(T.cont)); $("go").onclick=function(){ resume(); };
  }
}
function resume(){
  if(!S.paused) return;
  S.paused=false;
  if(ac && ac.state==="suspended"){ try{ ac.resume(); }catch(e){} }
  playVideos();
  if(opt.onStart && S.running){ try{ opt.onStart(); }catch(e){} }
  if(pausePanel){ pausePanel=false; hidePanel(); }
  wake();
}

/* ---------------- Schleife ----------------
   Läuft nur, solange das Spiel zu sehen ist (opt.visible). */
var raf=0;
function wake(){ if(!raf) raf=requestAnimationFrame(loop); }
function loop(){
  raf=0;
  if(opt.visible && !opt.visible()) return;
  raf=requestAnimationFrame(loop);
  if(!artDone) artInit();
  fitCanvas();
  step();
  artSync();
  var jn=performance.now(); JJ.size(cv.width,cv.height); JJ.unit(Math.max(1,Math.min(2.6,cv.width/(cv.clientWidth||cv.width)))); JJ.update(JJT?Math.min(0.05,(jn-JJT)/1000):0); JJT=jn;
  draw();
  hud();
}

/* Anzeige unter dem Bild — nur anfassen, was sich geändert hat */
var hudLast={};
function setIf(k,v,fn){ if(hudLast[k]!==v){ hudLast[k]=v; fn(v); } }
function hud(){
  var prog=0;
  if(S.running && songBuf){ prog=Math.max(0,Math.min(1,(heard()-songT0)/Math.max(1,(S.endAt-songT0)))); }
  setIf("bar",Math.round(prog*200)/2,function(v){ eBar.style.width=v+"%"; });
  setIf("score",S.score,function(v){ scoreT.textContent=v; });
  var pn=performance.now();
  for(var k=0;k<3;k++){
    var on=false;
    if(S.phase==="answer"||S.phase==="call"){
      var th=heard()-S.offset;
      for(var i=0;i<S.notes.length;i++){ var n=S.notes[i]; if(!n.res && n.lane===k && Math.abs(th-n.ta)<0.12){ on=true; break; } }
    }
    var cls="g4-pad"+(on?" lit":"")+(pn-pressT[k]<120?" press":"");
    setIf("p"+k,cls,(function(p){ return function(v){ p.className=v; }; })(pads[k]));
  }
}

/* ---------------- Zeichnen ---------------- */

var FONT='"Inter",ui-sans-serif,system-ui,sans-serif';
var FONT_H='"Chivo","Helvetica Neue",Arial,sans-serif';
var FONT_M='"IBM Plex Mono",ui-monospace,Menlo,monospace';
var FONT_B='"Ballet Mecanique","Chivo","Helvetica Neue",sans-serif';
var PINK="#E4007C", TINT="#F7C6DD", GOLD="#FFD36B", RED="#FF3B3B";
var RM=false; try{ RM=window.matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){}

/* Auf schmalen Bildschirmen wird die Bühne quadratisch, damit die Noten Platz zum Fallen haben.
   Die Spuren liegen genau über den drei Knöpfen darunter. */
var laneX=[0,0,0], hitY=0, topY=0, fitKey="";
function fitCanvas(){
  var w=root.clientWidth||720, sq=w<560, key=sq+"|"+w;
  if(key===fitKey) return; fitKey=key;
  root.classList.toggle("g4-sq",sq);
  var W=sq?720:960, H=sq?720:540;
  if(cv.width!==W||cv.height!==H){ cv.width=W; cv.height=H; }
  var sr=cv.getBoundingClientRect();
  for(var k=0;k<3;k++){
    var pr=pads[k].getBoundingClientRect();
    laneX[k] = sr.width ? ((pr.left+pr.width/2)-sr.left)/sr.width*W : W*(0.3+0.2*k);
    if(!(laneX[k]>0&&laneX[k]<W)) laneX[k]=W*(0.3+0.2*k);
  }
  hitY=H*0.84; topY=H*0.16;
}
window.addEventListener("resize",function(){ fitKey=""; });

function fever(){ return S.feverLeft>0; }
function sceneSlot(){ return (DIR.ev && DIR.shown) ? DIR.ev : shownBase(); }
/* solange ein Moment noch lädt, bleibt das bisherige Bild stehen (sonst säße das Tier schon im Boot,
   bevor es angeflogen kommt) */
function shownBase(){ return (DIR.ev && !DIR.shown && DIR.prev && artOk(DIR.prev)) ? DIR.prev : baseSlot(); }
function drawCover(k,W,H){
  var E=VID[k]; if(!E||!E.ok) return false;
  var w=E.w||E.el.videoWidth, h=E.h||E.el.videoHeight;
  if(!w||!h) return false;
  var sc=Math.max(W/w,H/h), dw=w*sc, dh=h*sc;
  try{ g.drawImage(E.el,(W-dw)/2,(H-dh)/2,dw,dh); }catch(e){ return false; }
  // Etappe 2 ist „Nacht und Sturm": ein Hauch Nacht über den Loops, nie über den Momenten aus dem Video
  if(S.running && S.et===1 && k.charAt(0)==="l"){ g.fillStyle="rgba(26,16,60,.30)"; g.fillRect(0,0,W,H); }
  return true;
}
function textScale(){ var w=cv.clientWidth||cv.width; return Math.max(1,Math.min(1.75,cv.width/w*0.62)); }

function draw(){
  var W=cv.width,H=cv.height,t=heard();
  var sk=sceneSlot(), pn=performance.now();
  // Überblenden: wechselt die Szene, liegt die alte noch kurz darüber und wird durchsichtig
  if(sk!==XF.last){ if(XF.last && artOk(XF.last)){ XF.k=XF.last; XF.t0=pn; } XF.last=sk; }
  var xf = XF.k && XF.k!==sk ? (pn-XF.t0)/CFG.szenen.blende : 1;
  if(xf>=1) XF.k=null;
  if(!drawCover(sk,W,H)){
    g.fillStyle=["#7fd8e8","#123049","#8fd94a"][S.et]; g.fillRect(0,0,W,H);
    drawBoat(W*0.5,H*0.62+(RM?0:Math.sin(t*1.5)*6));
  }
  if(XF.k && xf<1){ g.globalAlpha=1-xf*xf*(3-2*xf); drawCover(XF.k,W,H); g.globalAlpha=1; }
  var K=textScale();
  if(fever()){ g.fillStyle="rgba(228,0,124,.10)"; g.fillRect(0,0,W,H); }

  // Etappenname, während der Song die Takte davor spielt
  if(S.phase==="intro"){
    var e=ETAPPEN[S.et];
    g.fillStyle="rgba(0,0,0,.55)"; g.fillRect(0,H*0.34,W,H*0.30);
    g.textAlign="center"; g.fillStyle="#fff";
    g.font="500 "+Math.round(13*K)+"px "+FONT_M; g.fillText(T.leg(S.et+1).toUpperCase(),W/2,H*0.42);
    g.font="600 "+Math.round(34*K)+"px "+FONT_B; g.fillText(e.n,W/2,H*0.51);
    g.font="400 "+Math.round(15*K)+"px "+FONT; g.fillStyle="rgba(255,255,255,.8)"; g.fillText(e.s,W/2,H*0.58);
    g.textAlign="left";
  }

  // Spuren und Ringe, solange ein Tier singt oder du antwortest
  if(S.phase==="call"||S.phase==="answer"||S.phase==="rest"){
    var a=(S.phase==="rest")?0.35:1;
    for(var k=0;k<3;k++){
      var x=laneX[k];
      g.fillStyle="rgba(0,0,0,"+(0.22*a)+")"; rr(x-38*K,topY-20,76*K,hitY-topY+60,38*K); g.fill();
      g.lineWidth=4*K; g.strokeStyle=CFG.spuren[k]; g.globalAlpha=0.85*a;
      g.beginPath(); g.arc(x,hitY,30*K,0,7); g.stroke(); g.globalAlpha=1;
    }
    /* item 112: the LED bow lies across the three rings */
    if(window.__ssLed){ var bx0=laneX[0]-58*K, bx1=laneX[2]+58*K, bn=22, bi, bq; g.save(); g.globalAlpha=0.9*a; g.strokeStyle="rgba(20,12,8,.85)"; g.lineWidth=7*K; g.lineCap="round"; g.beginPath(); g.moveTo(bx0,hitY); g.lineTo(bx1,hitY); g.stroke();
      for(bi=0;bi<bn;bi++){ bq=window.__ssLed(bi,bn,RM?1000:0); g.globalAlpha=(0.3+0.7*bq.b)*a; g.fillStyle=(bq.c||"hsl("+bq.h+",100%,"+bq.l+"%)"); g.beginPath(); g.arc(bx0+(bx1-bx0)*(bi+0.5)/bn,hitY,(3+3.2*bq.b)*K,0,7); g.fill(); } g.restore(); }
    // der Takt: ein pinker Punkt auf jedem Schlag am Ring der Mitte
    var ph=((t-beat0)/spb())%1; if(ph<0) ph+=1;
    if(!RM && S.phase!=="rest"){ g.fillStyle=PINK; g.globalAlpha=Math.max(0,1-ph*2.2); g.beginPath(); g.arc(laneX[1],hitY,8*K,0,7); g.fill(); g.globalAlpha=1; }
    // fallende Noten
    var th=t-S.offset;
    for(var i=0;i<S.notes.length;i++){
      var n=S.notes[i]; if(n.res==="p"||n.res==="g") continue;
      if(th<n.tc-0.02) continue;
      var p=(th-n.tc)/(n.ta-n.tc); if(p>1.25) continue;
      var y=topY+(hitY-topY)*p, x2=laneX[n.lane];
      g.globalAlpha = n.res==="m" ? 0.3 : 1;
      g.fillStyle=CFG.spuren[n.lane]; g.beginPath(); g.arc(x2,y,22*K,0,7); g.fill();
      g.lineWidth=3*K; g.strokeStyle="#000"; g.stroke();
      g.globalAlpha=1;
    }
  }

  // Treffer und Fehler, kurz über dem Ring
  var pn=performance.now();
  S.flashes.forEach(function(fl){
    var age=(pn-fl.t)/600; if(age>1) return;
    var x=laneX[fl.k], y=hitY-60*K-age*30*K;
    g.globalAlpha=1-age; g.textAlign="center";
    g.font="500 "+Math.round(15*K)+"px "+FONT_M;
    var s = fl.res==="p" ? T.judge.p : fl.res==="g" ? (T.judge.g+(Math.abs(fl.dt)>0.06?" · "+(fl.dt<0?T.judge.early:T.judge.late):"")) : T.judge.m;
    g.lineJoin="round"; g.lineWidth=5*K; g.strokeStyle="rgba(0,0,0,.85)"; g.strokeText(s,x,y);   // dunkler Rand: lesbar auf hellem Bild
    g.fillStyle = fl.res==="p" ? "#E4007C" : fl.res==="g" ? "#fff" : RED;   /* item 351: PERFECT in the brand pink */
    g.fillText(s,x,y);
    if(fl.res!=="m" && !RM){ g.strokeStyle=fl.res==="p"?"#E4007C":"#fff"; g.lineWidth=4*K; g.beginPath(); g.arc(x,hitY,(30+age*30)*K,0,7); g.stroke(); }
    g.globalAlpha=1; g.textAlign="left";
  });

  // das singende Tier oben links, mit Namen
  if(S.cur && (S.phase==="call"||S.phase==="answer")){
    var ax=W*0.12, ay=topY+70*K, pulse=(S.phase==="call"&&!RM)?1+0.08*Math.sin(t*9):1;
    g.save(); g.translate(ax,ay); g.scale(pulse,pulse); drawAnimal(S.cur,0,0,1.1*K); g.restore();
    label(S.phase==="call"?T.sing(ANIMALS[S.cur].n):T.yourTurn, Math.min(W*0.5,ax+70*K), topY-24*K, K);
  }

  // Ergebnis nach jedem Tier
  if(S.phase==="rest" && S.lastRes){
    var L=S.lastRes, fs=Math.round(24*K), y0=H*0.30;
    g.font="600 "+fs+"px "+FONT_H; var w1=g.measureText(L.title).width;
    g.font="400 "+Math.round(15*K)+"px "+FONT; var w2=L.line?g.measureText(L.line).width:0;
    var pw=Math.min(W-30,Math.max(w1,w2)+50*K);
    g.fillStyle="rgba(0,0,0,.80)"; rr(W/2-pw/2,y0,pw,(L.line?84:56)*K,14*K); g.fill();
    g.textAlign="center"; g.fillStyle=L.ok?GOLD:"#fff"; g.font="600 "+fs+"px "+FONT_H;
    g.fillText(L.title,W/2,y0+36*K);
    if(L.line){ g.fillStyle="rgba(255,255,255,.85)"; g.font="400 "+Math.round(15*K)+"px "+FONT; g.fillText(L.line,W/2,y0+64*K); }
    g.textAlign="left";
  }

  if(fever() && S.running){
    g.textAlign="center"; g.fillStyle=PINK; g.font="500 "+Math.round(16*K)+"px "+FONT_M;
    g.fillText(T.fever,W/2,30*K); g.textAlign="left";
  }

  // Finale: läuft das Ende des Videos, spricht es für sich; sonst die gezeichnete Fee
  if((S.phase==="finale"||S.phase==="end") && !(DIR.ev && DIR.shown)){
    g.fillStyle="rgba(20,10,40,.45)"; g.fillRect(0,0,W,H);
    drawFairy(W*0.5,H*0.62,t);
  }
  JJ.draw(g,1); JJ.post(g);
}

function crewBob(k){
  if(RM||!S.running) return 0;
  var ph=((heard()-beat0)/spb())%1; if(ph<0) ph+=1;
  return ph<0.25 ? -7*(1-ph/0.25) : 0;
}
function rr(x,y,w,h,r){
  g.beginPath();
  g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r);
  g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath();
}
function label(s,x,y,K){
  K=K||1;
  s=s.toUpperCase();
  g.textAlign="center"; g.font="500 "+Math.round(15*K)+"px "+FONT_M;
  var w=g.measureText(s).width+22*K;
  x=Math.max(w/2+8,x);
  g.fillStyle="rgba(0,0,0,.72)"; rr(x-w/2,y-20*K,w,28*K,14*K); g.fill();
  g.fillStyle="#fff"; g.fillText(s,x,y);
  g.textAlign="left";
}
function out(){ g.strokeStyle="#1b1b1f"; g.lineWidth=3; g.stroke(); }

function drawBoat(x,y){
  // Liegt die Originalanimation vor, wird sie gezeichnet statt der Formen
  if(drawArt(baseSlot(),x,y+56,620)) return;

  // Nussschale
  g.save(); g.translate(x,y);
  g.fillStyle="#d99a5b";
  g.beginPath(); g.ellipse(0,0,228,90,0,0,Math.PI); g.closePath(); g.fill(); out();
  g.strokeStyle="rgba(120,70,30,.5)"; g.lineWidth=2;
  for(var i=1;i<5;i++){
    g.beginPath(); g.ellipse(0,0,228-i*33,90-i*14,0,0.25,Math.PI-0.25); g.stroke();
  }
  // Mast und Segel
  g.fillStyle="#f0d78a"; g.fillRect(120,-186,10,188);
  g.beginPath(); g.moveTo(130,-182); g.lineTo(238,-98); g.lineTo(130,-58); g.closePath();
  g.fillStyle="#fff"; g.fill(); out();
  g.fillStyle="#f2766b";
  g.beginPath(); g.moveTo(124,-204); g.lineTo(178,-195); g.lineTo(124,-178); g.closePath(); g.fill(); out();

  // Crew: hintere Reihe zuerst, dann die vordere
  for(var c=0;c<Math.min(5,S.crew.length);c++){
    drawAnimal(S.crew[c], -30+c*46, -56+crewBob(S.crew[c]), 0.56);
  }
  drawAnimal("seth",-176,-16,0.92);
  drawAnimal("be",-128,-16,0.92);
  for(var d2=5;d2<S.crew.length;d2++){
    drawAnimal(S.crew[d2], -62+(d2-5)*47, -12+crewBob(S.crew[d2]), 0.66);
  }
  g.restore();
}

/* ---------- Regie: die Szenen des Musikvideos ----------
   Zwei Sorten Szenen (Liste: build.py, SCENES):
   lp_*  Loops, zwei Takte lang, laufen auf dem Taktraster des Songs. Welcher Loop läuft, sagt baseSlot():
         wo die Fahrt gerade ist und wer an Bord ist.
   ev_*  Momente, laufen einmal in ihrer eigenen Geschwindigkeit über dem Spiel und geben dann an den
         Loop zurück: der Zoom aufs Boot zum Start, das Tier, das an Bord kommt, eine neue Etappe, das Fieber,
         das Finale. Ein neuer Moment ersetzt den laufenden. Ist ein Moment noch nicht geladen, fällt er aus;
         das Spiel wartet nie auf ein Bild.
   Geladen wird immer nur, was als Nächstes dran ist (BRAUCHT), ein Moment wird nach dem Abspielen wieder
   freigegeben. Es läuft immer nur ein Video, solange ein Moment startet höchstens zwei.
   Wer „Bewegung reduzieren" eingestellt hat, sieht nur die ruhigen Loops, keine Kamerafahrten. */
var ART=(opt.art&&opt.art.files)||{}, VID={}, artDone=false, PLAYING={};
var XF={last:null, k:null, t0:0};   // die Überblendung zwischen zwei Szenen
var DIR={ev:null, shown:false, hold:false, t0:0, shownAt:0, prev:null, old:null, next:null};
var MOMENT={puffin:"ev_puffin", penguin:"ev_penguin", duck:"ev_forest", cat:"ev_elves", dog:"ev_dog"};
var BRAUCHT=[
  ["lp_alone","ev_intro","ev_puffin","lp_puffin","ev_penguin","ev_forest","ev_violin","lp_violin"],
  ["ev_ocean","lp_ocean","ev_elves","lp_elves","ev_dog"],
  ["ev_coast","ev_herd","lp_africa","ev_mice","lp_all","ev_zoomout","ev_night"]
];
function need(list){
  for(var i=0;i<list.length;i++){
    var k=list[i], f=ART[k]; if(!f||!f.src||VID[k]) continue;
    if(f.video){
      (function(k,f){
        var v=document.createElement("video");
        v.muted=true; v.loop=(f.loop!==false && k.charAt(0)!=="e"); v.playsInline=true; v.setAttribute("playsinline","");
        v.setAttribute("muted",""); v.preload="auto";
        VID[k]={el:v,ok:false};
        v.addEventListener("loadeddata",function(){ if(VID[k]&&VID[k].el===v){ VID[k].ok=true; VID[k].w=v.videoWidth; VID[k].h=v.videoHeight; } });
        v.addEventListener("error",function(){ if(VID[k]&&VID[k].el===v) VID[k].ok=false; });
        v.src=f.src;
        try{ v.load(); }catch(e){}
      })(k,f);
    } else {
      (function(k,f){
        var im=new Image(); VID[k]={el:im,ok:false};
        im.onload=function(){ VID[k]={el:im,ok:true,w:im.naturalWidth,h:im.naturalHeight,img:true}; };
        im.src=f.src;
      })(k,f);
    }
  }
}
function release(k){
  var E=VID[k]; if(!E||E.img) return;
  try{ E.el.pause(); E.el.removeAttribute("src"); E.el.load(); }catch(e){}
  delete VID[k]; delete PLAYING[k];
}
function artInit(){ artDone=true; need(["lp_alone"]); }
function vidEl(k){ var E=VID[k]; return (E&&E.el&&!E.img&&E.el.tagName==="VIDEO")?E.el:null; }
function pauseVideos(){ Object.keys(VID).forEach(function(k){ var v=vidEl(k); if(v) try{ v.pause(); }catch(e){} }); PLAYING={}; }
function playVideos(){ PLAYING={}; DIR.t0=performance.now(); if(DIR.shown) DIR.shownAt=performance.now()-2000; }   // artSync startet beim nächsten Bild, was laufen soll
function artOk(k){ return !!(VID[k]&&VID[k].ok); }
function first(list){ for(var i=0;i<list.length;i++) if(artOk(list[i])) return list[i]; return list[list.length-1]; }
function aboardIn(i){ var n=0, L=ETAPPEN[i].list; for(var j=0;j<S.crew.length;j++) if(L.indexOf(S.crew[j])>=0) n++; return n; }
/* der Loop, der gerade dran ist */
function baseSlot(){
  if(!S.running && S.phase!=="end") return first(["lp_alone"]);
  // alle zehn an Bord: Seth spielt für die ganze Crew (der Song ist jetzt ganz offen)
  if(S.crew.length===10) return first(["lp_violin","lp_all","lp_africa","lp_elves","lp_puffin","lp_alone"]);
  if(S.et===0) return S.crew.length ? first(["lp_puffin","lp_alone"]) : "lp_alone";
  if(S.et===1) return aboardIn(1) ? first(["lp_elves","lp_ocean","lp_puffin","lp_alone"]) : first(["lp_ocean","lp_puffin","lp_alone"]);
  var n=aboardIn(2);
  if(n>=3) return first(["lp_all","lp_africa","lp_elves","lp_puffin","lp_alone"]);   // fast alle an Bord
  return n ? first(["lp_africa","lp_elves","lp_puffin","lp_alone"]) : first(["lp_elves","lp_puffin","lp_alone"]);
}
/* einen Moment aus dem Video zeigen; hold: am Ende stehen bleiben (Finale, Schluss) */
function cue(k,hold,was){
  if(RM) return false;
  var v=vidEl(k); if(!v) return false;          // nicht vorgeladen: fällt aus
  was=was||sceneSlot();
  // der laufende Moment bleibt zu sehen, bis das erste Bild des neuen da ist; erst dann wird er freigegeben
  if(DIR.old && DIR.old!==was) freeOld();
  if(DIR.ev && DIR.ev!==k) DIR.old=DIR.ev;
  DIR.prev=was; DIR.next=null;
  DIR.ev=k; DIR.shown=false; DIR.hold=!!hold; DIR.t0=performance.now();
  try{ v.loop=false; v.currentTime=0; }catch(e){}
  delete PLAYING[k];
  return true;
}
/* ein Moment, der den laufenden nicht abschneiden soll: er wartet, bis der laufende 4 s zu sehen war */
function cueSoon(k){
  if(RM) return;
  if(DIR.ev && !DIR.hold && (!DIR.shown || performance.now()-DIR.shownAt<4000)){ DIR.next=k; return; }
  cue(k);
}
// jeder Moment kommt einmal je Fahrt, nur die Geige öfter. Freigegeben wird erst nach der Überblendung.
function freeMoment(k){
  if(!k || k==="ev_violin") return;
  var E=VID[k];
  setTimeout(function(){ if(VID[k]===E && DIR.ev!==k && DIR.prev!==k && XF.k!==k && XF.last!==k) release(k); }, CFG.szenen.blende+200);
}
function freeOld(){ var o=DIR.old; DIR.old=null; if(o && o!==DIR.ev) freeMoment(o); }
function endMoment(){
  var k=DIR.ev; DIR.ev=null; DIR.shown=false; DIR.hold=false; DIR.prev=null;
  freeOld(); freeMoment(k);
}
/* ein Tier ist an Bord: sein eigener Moment; hat es keinen und beginnt das Fieber, hebt Seth die Geige */
function momentFor(a,feverNew){
  var own=null;
  if(S.crew.length<10){
    if(S.et===2){ var n=aboardIn(2); own = n===1 ? "ev_herd" : (n===2 ? "ev_mice" : null); }
    else own=MOMENT[a]||null;
  }
  return own || (feverNew ? "ev_violin" : null);
}
function artSync(){
  if(S.paused) return;
  var pn=performance.now();
  // läuft ein Moment? erst zeigen, wenn sein erstes Bild da ist; zu Ende: zurück zum Loop
  if(DIR.ev){
    var ev=vidEl(DIR.ev);
    if(!ev){ DIR.ev=null; }
    else if(!DIR.shown){
      if(artOk(DIR.ev) && ev.readyState>=2 && !ev.seeking && ev.currentTime>0.02){ DIR.shown=true; DIR.shownAt=pn; DIR.prev=null; freeOld(); }
      else if(pn-DIR.t0>2000){ endMoment(); }   // kommt das erste Bild nicht bald, fällt der Moment aus
    } else if(!DIR.hold && (ev.ended || (ev.duration && ev.currentTime>=ev.duration-0.05))){
      endMoment();
    }
  }
  if(DIR.next && (!DIR.ev || (DIR.shown && pn-DIR.shownAt>=4000))){ var nx=DIR.next; DIR.next=null; cue(nx); }
  // was soll laufen: der Moment (bis er am Ende steht) und, solange er noch nicht zu sehen ist, der Loop
  var want={}, base=shownBase();
  if(DIR.ev){ var e2=vidEl(DIR.ev); if(e2 && !(DIR.hold && DIR.shown && e2.ended)) want[DIR.ev]=1; }
  if(!DIR.ev || !DIR.shown) want[base]=1;
  // die Szene, die gerade ausgeblendet wird, läuft bis zum Schluss der Blende weiter (steht sie am Ende, bleibt ihr letztes Bild)
  // (nie mehr als zwei Videos zugleich: sonst bleibt ihr Bild beim Ausblenden einfach stehen)
  if(XF.k && pn-XF.t0<CFG.szenen.blende && Object.keys(want).length<2){ var xo=vidEl(XF.k); if(xo && !xo.ended) want[XF.k]=1; }
  Object.keys(PLAYING).forEach(function(k){ if(!want[k]){ var o=vidEl(k); if(o) try{ o.pause(); }catch(e){} delete PLAYING[k]; } });
  Object.keys(want).forEach(function(k){
    if(PLAYING[k]) return; var v=vidEl(k); if(!v||!artOk(k)) return;
    PLAYING[k]=1; try{ var pr=v.play(); if(pr&&pr.catch) pr.catch(function(){ delete PLAYING[k]; }); }catch(e){}
  });
  // den sichtbaren Loop aufs Taktraster ziehen
  if((DIR.ev && DIR.shown) || base.charAt(0)!=="l") return;
  var E=VID[base], el=vidEl(base);
  if(!E||!E.ok||!el||!ac||!S.running) return;
  var d=el.duration; if(!d||!isFinite(d)) return;
  var loopLen=bar()*2, pos=((heard()-beat0)%loopLen+loopLen)%loopLen;
  var want2=(pos/loopLen)*d, have=el.currentTime%d, diff=want2-have;
  if(diff>d/2) diff-=d; if(diff<-d/2) diff+=d;
  var rate=d/loopLen;      // Loop auf die Länge von zwei Takten des Songs strecken
  if(Math.abs(diff)>0.3){ try{ el.currentTime=want2; }catch(e){} }
  else { try{ el.playbackRate=Math.max(0.5,Math.min(2,rate*(1+Math.max(-0.04,Math.min(0.04,diff*0.5))))); }catch(e){} }
}
function drawArt(k,cx,cy,targetW){
  var E=VID[k]; if(!E||!E.ok) return false;
  var w=E.w||E.el.videoWidth||E.el.naturalWidth, h=E.h||E.el.videoHeight||E.el.naturalHeight;
  if(!w||!h) return false;
  var sc=targetW/w;
  try{ g.drawImage(E.el, cx-targetW/2, cy-h*sc*0.82, targetW, h*sc); }catch(e){ return false; }
  return true;
}

function body(x,y,s,w,h,col){
  g.fillStyle=col; g.beginPath(); g.ellipse(x,y-h*s*0.5,w*s,h*s,0,0,7); g.fill(); out();
}
function dot(x,y,r,col){ g.fillStyle=col; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); }

function drawAnimal(k,x,y,s){
  s=s||1;
  switch(k){
    case "seth":
      body(x,y,s,20,26,"#9fe06a");
      dot(x,y-52*s,15*s,"#f7e7c8"); g.beginPath(); g.arc(x,y-52*s,15*s,0,7); out();
      g.fillStyle="#4a7df0"; g.beginPath(); g.arc(x,y-60*s,14*s,Math.PI,0); g.fill(); out();
      g.strokeStyle="#1b1b1f"; g.lineWidth=3*s;
      g.beginPath(); g.moveTo(x+14*s,y-34*s); g.lineTo(x+40*s,y-52*s); g.stroke();
      break;
    case "be":
      body(x,y,s,20,26,"#f3f0e6");
      dot(x,y-52*s,15*s,"#f7e7c8"); g.beginPath(); g.arc(x,y-52*s,15*s,0,7); out();
      g.fillStyle="#e2574f"; g.beginPath(); g.ellipse(x,y-44*s,12*s,9*s,0,0,Math.PI); g.fill();
      g.fillStyle="#5aa64a"; rr(x-20*s,y-72*s,40*s,9*s,4*s); g.fill(); out();
      rr(x-13*s,y-84*s,26*s,14*s,5*s); g.fillStyle="#5aa64a"; g.fill(); out();
      break;
    case "puffin":
      body(x,y,s,17,22,"#262232");
      dot(x+3*s,y-30*s,11*s,"#ffffff"); g.beginPath(); g.arc(x+3*s,y-30*s,11*s,0,7); out();
      g.fillStyle="#f09028"; g.beginPath();
      g.moveTo(x+12*s,y-34*s); g.lineTo(x+30*s,y-28*s); g.lineTo(x+12*s,y-22*s); g.closePath(); g.fill(); out();
      dot(x+4*s,y-33*s,2.4*s,"#1b1b1f");
      break;
    case "penguin":
      body(x,y,s,17,23,"#262232");
      g.fillStyle="#fff"; g.beginPath(); g.ellipse(x+2*s,y-18*s,9*s,14*s,0,0,7); g.fill();
      dot(x+3*s,y-32*s,11*s,"#262232");
      g.fillStyle="#5aa64a"; rr(x-11*s,y-44*s,28*s,7*s,3*s); g.fill(); out();
      rr(x-7*s,y-54*s,20*s,12*s,4*s); g.fillStyle="#5aa64a"; g.fill(); out();
      g.fillStyle="#8fd94a"; rr(x-6*s,y-36*s,20*s,7*s,3*s); g.fill(); out();
      g.fillStyle="#f09028"; g.beginPath();
      g.moveTo(x+12*s,y-32*s); g.lineTo(x+24*s,y-29*s); g.lineTo(x+12*s,y-26*s); g.closePath(); g.fill();
      break;
    case "duck":
      body(x,y,s,18,19,"#f2c93f");
      dot(x+5*s,y-28*s,10*s,"#f2c93f"); g.beginPath(); g.arc(x+5*s,y-28*s,10*s,0,7); out();
      g.fillStyle="#ef8a26"; g.beginPath(); g.ellipse(x+17*s,y-26*s,9*s,4.5*s,0,0,7); g.fill(); out();
      dot(x+5*s,y-31*s,2.2*s,"#1b1b1f");
      break;
    case "cat":
      body(x,y,s,16,19,"#fdfdfb");
      dot(x+2*s,y-30*s,11*s,"#fdfdfb"); g.beginPath(); g.arc(x+2*s,y-30*s,11*s,0,7); out();
      g.fillStyle="#fdfdfb";
      g.beginPath(); g.moveTo(x-7*s,y-38*s); g.lineTo(x-2*s,y-50*s); g.lineTo(x+3*s,y-38*s); g.closePath(); g.fill(); out();
      g.beginPath(); g.moveTo(x+4*s,y-38*s); g.lineTo(x+9*s,y-50*s); g.lineTo(x+14*s,y-38*s); g.closePath(); g.fill(); out();
      g.strokeStyle="#1b1b1f"; g.lineWidth=3*s;
      g.beginPath(); g.moveTo(x-15*s,y-8*s); g.quadraticCurveTo(x-30*s,y-20*s,x-24*s,y-34*s); g.stroke();
      dot(x-2*s,y-31*s,2.2*s,"#1b1b1f"); dot(x+7*s,y-31*s,2.2*s,"#1b1b1f");
      break;
    case "dog":
      body(x,y,s,19,18,"#c98a4e");
      dot(x+7*s,y-28*s,11*s,"#c98a4e"); g.beginPath(); g.arc(x+7*s,y-28*s,11*s,0,7); out();
      g.fillStyle="#7a4a22"; g.beginPath(); g.ellipse(x-4*s,y-30*s,7*s,11*s,0.3,0,7); g.fill(); out();
      dot(x-9*s,y-18*s,4*s,"#7a4a22"); dot(x+2*s,y-9*s,3.4*s,"#7a4a22");
      dot(x+17*s,y-26*s,3.2*s,"#1b1b1f");
      g.strokeStyle="#1b1b1f"; g.lineWidth=3*s;
      g.beginPath(); g.moveTo(x-18*s,y-14*s); g.quadraticCurveTo(x-30*s,y-26*s,x-22*s,y-32*s); g.stroke();
      break;
    case "elephant":
      body(x,y,s,26,24,"#8fa9c9");
      dot(x+12*s,y-34*s,14*s,"#8fa9c9"); g.beginPath(); g.arc(x+12*s,y-34*s,14*s,0,7); out();
      g.fillStyle="#7c97b8"; g.beginPath(); g.ellipse(x+2*s,y-36*s,10*s,13*s,0,0,7); g.fill(); out();
      g.strokeStyle="#1b1b1f"; g.lineWidth=6*s; g.lineCap="round";
      g.beginPath(); g.moveTo(x+24*s,y-30*s); g.quadraticCurveTo(x+38*s,y-18*s,x+30*s,y-4*s); g.stroke();
      g.strokeStyle="#8fa9c9"; g.lineWidth=4*s;
      g.beginPath(); g.moveTo(x+24*s,y-30*s); g.quadraticCurveTo(x+38*s,y-18*s,x+30*s,y-4*s); g.stroke();
      g.lineCap="butt"; dot(x+15*s,y-37*s,2.6*s,"#1b1b1f");
      break;
    case "ostrich":
      body(x,y,s,20,20,"#262232");
      g.strokeStyle="#f0e2c8"; g.lineWidth=8*s;
      g.beginPath(); g.moveTo(x+6*s,y-30*s); g.quadraticCurveTo(x+22*s,y-56*s,x+14*s,y-72*s); g.stroke();
      dot(x+13*s,y-76*s,9*s,"#f0e2c8"); g.beginPath(); g.arc(x+13*s,y-76*s,9*s,0,7); out();
      g.fillStyle="#ef8a26"; g.beginPath();
      g.moveTo(x+20*s,y-78*s); g.lineTo(x+33*s,y-74*s); g.lineTo(x+20*s,y-71*s); g.closePath(); g.fill();
      dot(x+13*s,y-79*s,2.2*s,"#1b1b1f");
      break;
    case "monkey":
      body(x,y,s,17,19,"#e8933c");
      dot(x+3*s,y-30*s,11*s,"#e8933c"); g.beginPath(); g.arc(x+3*s,y-30*s,11*s,0,7); out();
      dot(x-9*s,y-33*s,5*s,"#e8933c"); dot(x+15*s,y-33*s,5*s,"#e8933c");
      dot(x+3*s,y-27*s,7*s,"#f6d3a6");
      dot(x,y-31*s,2*s,"#1b1b1f"); dot(x+7*s,y-31*s,2*s,"#1b1b1f");
      g.strokeStyle="#1b1b1f"; g.lineWidth=3*s;
      g.beginPath(); g.moveTo(x-15*s,y-10*s); g.quadraticCurveTo(x-36*s,y-16*s,x-28*s,y-38*s); g.stroke();
      break;
    case "turtle":
      g.fillStyle="#6fbf3f";
      g.beginPath(); g.ellipse(x,y-18*s,27*s,19*s,0,Math.PI,0); g.closePath(); g.fill(); out();
      g.strokeStyle="#e8d14a"; g.lineWidth=3.5*s;
      for(var q=1;q<4;q++){ g.beginPath(); g.ellipse(x,y-18*s,27*s-q*7*s,19*s-q*5*s,0,Math.PI,0); g.stroke(); }
      dot(x+30*s,y-22*s,9*s,"#8ed05a"); g.beginPath(); g.arc(x+30*s,y-22*s,9*s,0,7); out();
      dot(x+33*s,y-24*s,2.2*s,"#1b1b1f");
      g.fillStyle="#8ed05a"; rr(x-22*s,y-6*s,12*s,8*s,3*s); g.fill(); rr(x+8*s,y-6*s,12*s,8*s,3*s); g.fill();
      break;
    case "crane":
      body(x,y,s,16,18,"#a9c2d8");
      g.strokeStyle="#a9c2d8"; g.lineWidth=7*s;
      g.beginPath(); g.moveTo(x+4*s,y-28*s); g.quadraticCurveTo(x+20*s,y-54*s,x+12*s,y-70*s); g.stroke();
      dot(x+11*s,y-74*s,8*s,"#cfe0ec"); g.beginPath(); g.arc(x+11*s,y-74*s,8*s,0,7); out();
      g.fillStyle="#ef8a26"; g.beginPath();
      g.moveTo(x+17*s,y-76*s); g.lineTo(x+34*s,y-72*s); g.lineTo(x+17*s,y-69*s); g.closePath(); g.fill();
      dot(x+11*s,y-77*s,2*s,"#1b1b1f");
      g.strokeStyle="#1b1b1f"; g.lineWidth=2.5*s;
      g.beginPath(); g.moveTo(x-4*s,y); g.lineTo(x-4*s,y+10*s); g.moveTo(x+6*s,y); g.lineTo(x+6*s,y+10*s); g.stroke();
      break;
  }
}

function drawFairy(x,y,t){
  var sw=1+0.03*Math.sin(t*1.4);
  g.save(); g.translate(x,y); g.scale(sw,sw);
  g.fillStyle="#4aa552";
  g.beginPath(); g.moveTo(-54,40); g.lineTo(-30,-170); g.lineTo(30,-170); g.lineTo(54,40);
  g.closePath(); g.fill(); out();
  g.fillStyle="#3f9b46";
  for(var i=0;i<4;i++){
    var w=148-i*22, yb=36-i*46;
    g.beginPath();
    g.moveTo(-w,yb); g.quadraticCurveTo(0,yb-54,w,yb);
    g.quadraticCurveTo(0,yb-14,-w,yb); g.closePath(); g.fill(); out();
  }
  dot(0,-196,42,"#cfe8a8"); g.beginPath(); g.arc(0,-196,42,0,7); out();
  g.strokeStyle="#1b1b1f"; g.lineWidth=3;
  g.beginPath(); g.moveTo(-20,-200); g.quadraticCurveTo(-11,-193,-2,-200); g.stroke();
  g.beginPath(); g.moveTo(4,-200); g.quadraticCurveTo(13,-193,22,-200); g.stroke();
  g.fillStyle="#f0c23c";
  g.beginPath();
  g.moveTo(-36,-232); g.lineTo(-24,-258); g.lineTo(-12,-236); g.lineTo(0,-262);
  g.lineTo(12,-236); g.lineTo(24,-258); g.lineTo(36,-232); g.closePath(); g.fill(); out();
  dot(-46,-192,8,"#f0c23c"); dot(46,-192,8,"#f0c23c");
  g.restore();
  for(var k=0;k<26;k++){
    var a=t*0.7+k, rr2=150+60*Math.sin(t*0.9+k*1.7);
    g.globalAlpha=0.5+0.5*Math.sin(t*2+k);
    dot(x+Math.cos(a)*rr2, y-120+Math.sin(a*1.3)*70, 3, "#f7e59a");
  }
  g.globalAlpha=1;
}

function renderCrew(){
  crewEl.innerHTML="";
  var head=document.createElement("div");
  head.className="g4-arr";
  head.innerHTML="<b>"+T.crewLab(S.crew.length)+"</b>";
  crewEl.appendChild(head);
  for(var i=0;i<S.crew.length;i++){
    var d=document.createElement("span");
    d.className="g4-chip"; d.textContent=ANIMALS[S.crew[i]].n;
    crewEl.appendChild(d);
  }
}

function btn(label){ return "<button type='button' class='g4-btn' data-g4='go'>"+label+"</button>"; }
function panel(html){ ovBox.innerHTML=html; ov.classList.remove("hide"); }
/* Steht das Spiel in der Pause und ein Fenster ist offen, setzt jeder Knopf darin
   das Spiel zuerst fort — vor seiner eigenen Aufgabe. */
ov.addEventListener("click",function(e){
  var b=e.target&&e.target.closest&&e.target.closest('[data-g4="go"]');
  if(b && S.paused) resume();
},true);
function hidePanel(){ ov.classList.add("hide"); }

/* ---------------- Start ---------------- */

var api={crewCanvas:function(){ return crewCanvas(); },endNow:function(){ endRun(); },S:S,CFG:CFG,ANIMALS:ANIMALS,ETAPPEN:ETAPPEN,
  spb:spb,bar:bar,now:now,heard:heard,tap:tap,VID:VID,DIR:DIR,cue:cue,scene:sceneSlot,
  pause:pause,resume:resume,wake:wake,start:startGame,
  song:function(){ return {loaded:!!songBuf, t0:songT0, beat0:beat0, lat:outLat()}; },
  pizzDemo:function(ctx,dest,m,when,vol){ if(!ctx.__pz) ctx.__pz=pizzChain(ctx,dest); pizz(ctx,ctx.__pz,m,when,vol); }};
try{ if(opt.debugName) window[opt.debugName]=api; }catch(e){}

load();
if(!opt.lazyArt) artInit();
renderCrew();
/* item 351: easy mode for kids and first-timers: wider timing windows (perfect 0.075 -> 0.12 s, good 0.15 -> 0.26 s) */
var ZEIT0={perfekt:CFG.zeit.perfekt, gut:CFG.zeit.gut};
function setEasy(on){ S.easy=!!on; CFG.zeit.perfekt=on?0.12:ZEIT0.perfekt; CFG.zeit.gut=on?0.26:ZEIT0.gut; try{ localStorage.setItem("ss-elves-easy",on?"1":"0"); }catch(e){} }
try{ if(localStorage.getItem("ss-elves-easy")==="1") setEasy(true); }catch(e){}
panel(T.title()+"<div class='g4-btns'>"+btn(T.start)+"<button type='button' class='g4-btn g4-share' data-g4='easy'>"+(S.easy?T.easyOn:T.easy)+"</button></div>");
$("go").onclick=function(){ hidePanel(); startGame(); };
var eb=$("easy"); if(eb) eb.onclick=function(){ setEasy(!S.easy); eb.textContent=S.easy?T.easyOn:T.easy; };
wake();
return api;
};
(function(){
  // The three main characters. Rule 4: in the games only invented names.
  // Martin, 18 Nov 2026, 22:02: the fairy is called "Forest Fairy" (not the real name from the video);
  // Be is only drawn and never named.
  var NAMES={seth:"Seth Schwarz",be:"the singer",fairy:"Forest Fairy"};
  var tpl=document.getElementById("g4Tpl"), arc=document.getElementById("nArcade");
  if(!tpl||!arc||!window.ElvesOfKaroo||document.getElementById("nElves")) return;
  arc.parentNode.insertBefore(tpl.content.cloneNode(true), arc.nextSibling);
  var sec=document.getElementById("nElves"), root=sec.querySelector('[data-g4="root"]');
  function json(id,d){ try{ return JSON.parse(document.getElementById(id).textContent); }catch(e){ return d; } }
  var inView=false, engaged=false, api=null;
  function running(){ return !!(api && api.S.running && !api.S.paused); }
  api=window.ElvesOfKaroo(root,{
    lang:"en", names:NAMES, art:json("g4Art",{files:{}}), song:json("g4Song",{}), lazyArt:true,
    visible:function(){ return inView && !document.hidden; },
    // keys only while the game is in view and in use, so Space still scrolls the page everywhere else
    keysActive:function(){ return inView && !document.hidden && (engaged || running()); },
    onStart:function(){ engaged=true; try{ document.dispatchEvent(new CustomEvent("ss:audio",{detail:"game4"})); }catch(e){} },
    debugName:"__ssElves"
  });
  root.addEventListener("pointerdown",function(){ engaged=true; },true);
  root.addEventListener("focusin",function(){ engaged=true; });
  function away(){ if(api.S.running && !api.S.paused) api.pause(); }
  if("IntersectionObserver" in window){
    new IntersectionObserver(function(es){
      var e=es[es.length-1];
      inView = e.isIntersecting && e.intersectionRatio>=0.3;
      if(inView) api.wake(); else { engaged=false; away(); }
    },{threshold:[0,0.3,0.6]}).observe(root);
  } else { inView=true; api.wake(); }
  document.addEventListener("visibilitychange",function(){ if(document.hidden) away(); else if(inView) api.wake(); });
  document.addEventListener("ss:audio",function(ev){ if(ev.detail!=="game4") away(); });   // another sound source took over
})();

/* © Zschornak Entertainment · sethschwarz.com · SSDR-A440 */;window.SSDR="A440 · Zschornak Entertainment · sethschwarz.com";