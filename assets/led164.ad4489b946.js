
/* Item 164 (Martin, 29 Nov 2026, 12:49: "Lass uns die LEDs nochmal besser upgraden"; his choice, all four):
   1 · They listen: every sound of the page (radio, frequency lab, listening lab, games) is measured as it plays,
       and the LEDs follow it; the new effect "Spectrum" shows it like a level meter, bass at one end, highs at the other.
   2 · A real LED look: a white-hot core, a coloured body and a glow that spills onto what is around it.
   3 · Four new effects beside the five of item 111: Spectrum, Fire, Aurora, Heartbeat.
   4 · The visitor chooses: a small LED switch on the night side; "Auto" moves on every twelve seconds as before.
   Every LED of the page reads window.__ssLed, so the cursor bow, the games, the globe ring and the plates change together.
   Nothing is recorded or sent: the sound is only measured inside this browser, while it plays.
   Source: source/led164/ · written by source/led164/apply.py */
(function(){
  var NAMES=["Rainbow","Beat","Comets","Sparkle","Colour wipe","Spectrum","Fire","Aurora","Heartbeat"], M=NAMES.length;
  var reduce=false; try{ reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){}
  var fixed=-1; try{ var sv=localStorage.getItem("ss-led"); if(sv!==null&&sv!=="auto"&&+sv>=0&&+sv<M) fixed=+sv; }catch(e){}
  var mode=fixed>=0?fixed:0, tm=performance.now();
  function frac(v){ return v-Math.floor(v); }
  function emit(){ try{ document.dispatchEvent(new CustomEvent("ss:led",{detail:{mode:mode,auto:fixed<0}})); }catch(e){} }

  // ---------- 1 · listening: a quiet tap on every sound the page sends to the speakers ----------
  var taps=[], NB=12;
  function tap(node){ var c=node.context, i, t;
    for(i=0;i<taps.length;i++) if(taps[i].c===c){ t=taps[i]; break; }
    if(!t){ try{ var an=c.createAnalyser(); an.fftSize=512; an.smoothingTimeConstant=0.6; t={c:c,an:an,buf:new Uint8Array(an.frequencyBinCount)}; taps.push(t); }catch(e){ return; } }
    try{ ORIG.call(node,t.an); }catch(e){}
  }
  var AN=window.AudioNode, ORIG=AN&&AN.prototype.connect;
  if(ORIG&&!ORIG.__ss164){
    var P=function(dst){ var r=ORIG.apply(this,arguments); try{ if(dst&&this.context&&dst===this.context.destination) tap(this); }catch(e){} return r; };
    P.__ss164=1; try{ AN.prototype.connect=P; }catch(e){}
  }
  var A={lv:0,bass:0,on:false,kick:false,b:[]}, aT=0, pBass=0, kT=0, EDGES=[];
  for(var e0=0;e0<=NB;e0++) EDGES.push(40*Math.pow(12000/40,e0/NB));
  for(var e1=0;e1<NB;e1++) A.b.push(0);
  function aud(now){
    if(now-aT<24) return A; aT=now;
    var acc=[], i, j, k, t, sr, bw, lo, hi, v, any=false;
    for(i=0;i<NB;i++) acc.push(0);
    for(k=0;k<taps.length;k++){ t=taps[k]; if(t.c.state!=="running") continue;
      try{ t.an.getByteFrequencyData(t.buf); }catch(e){ continue; } any=true; sr=t.c.sampleRate; bw=sr/t.an.fftSize;
      for(i=0;i<NB;i++){ lo=Math.max(1,Math.floor(EDGES[i]/bw)); hi=Math.max(lo,Math.min(t.buf.length-1,Math.ceil(EDGES[i+1]/bw))); v=0;
        for(j=lo;j<=hi;j++) v=Math.max(v,t.buf[j]); v=Math.max(0,(v/255-0.18)/0.82); if(v>acc[i]) acc[i]=v; } }
    var sum=0; for(i=0;i<NB;i++){ var o=A.b[i], nv=acc[i]; A.b[i]=nv>o?o+(nv-o)*0.6:o+(nv-o)*0.12; sum+=A.b[i]*(i<4?1.4:1); }
    A.lv=Math.min(1,sum/(NB*0.9)); var bass=(A.b[0]+A.b[1]+A.b[2])/3;
    A.kick=bass-pBass>0.16&&now-kT>160; if(A.kick) kT=now; pBass=bass; A.bass=bass; A.on=any&&A.lv>0.05;
    return A;
  }
  window.__ssLedAudio=function(){ return aud(performance.now()); };

  // ---------- the effects ----------
  function idleBeat(now){ return Math.exp(-frac(now/1000*2.0667)*5); }            // 124 BPM, the night's own pace
  window.__ssLed=function(i,n,now){
    now=now||performance.now();
    if(fixed<0&&now-tm>12000&&now>2000){ tm=now; mode=(mode+1)%M; emit(); }
    var t=now/1000, u=n>1?i/(n-1):0, b=0, h=0, ph, pos, d, k, au=aud(now), live=au.on;
    if(mode===0){ ph=(t*0.9)%2; pos=(ph<1?ph:2-ph); d=Math.abs(u-pos)*(n-1); b=Math.max(0.1,1-d/3.2); h=(u*300+t*90)%360; }
    else if(mode===1){ k=live?Math.min(1,au.bass*1.3):idleBeat(now); b=0.18+0.82*k*(0.55+0.45*Math.sin(u*9.42-t*6)); h=318+22*Math.sin(u*6.283+t*2); }
    else if(mode===2){ pos=frac(t*0.55); d=Math.min(Math.abs(u-pos),1-Math.abs(u-pos))*(n-1); b=Math.max(0,1-d/3);
      pos=frac(t*0.55+0.5); k=Math.min(Math.abs(u-pos),1-Math.abs(u-pos))*(n-1); k=Math.max(0,1-k/3); h=b>=k?190:45; b=Math.max(0.1,b,k); }
    else if(mode===3){ k=Math.floor(t*7); ph=frac(Math.sin(i*12.9898+k*78.233)*43758.5453); b=ph>(live?0.7-0.35*au.lv:0.7)?1-frac(t*7)*0.6:0.14; h=frac(Math.sin(i*3.17+k*1.3)*917.3)*360; }
    else if(mode===4){ k=Math.floor(t*0.8); ph=frac(t*0.8); b=u<=ph?1:0.16; h=((u<=ph?k:k-1)*67+u*30+3600)%360; }
    else if(mode===5){ var bi=Math.min(NB-1,Math.floor(u*NB)), bv=au.b[bi];
      if(live) b=Math.max(0.08,Math.min(1,bv*1.15)); else b=0.1+0.22*(0.5+0.5*Math.sin(u*7-t*1.6))*(0.4+0.6*idleBeat(now));
      h=330-u*140; }
    else if(mode===6){ var fl=0.5+0.5*Math.sin(t*7.3+i*1.7)*Math.sin(t*3.1+i*0.93), sp=frac(Math.sin(i*12.9898+Math.floor(t*13)*78.233)*43758.5453);
      b=Math.min(1,0.22+0.5*fl+0.22*sp+(live?0.35*au.lv:0)); h=6+38*fl*fl; }
    else if(mode===7){ var w1=0.5+0.5*Math.sin(u*3.2+t*0.35), w2=0.5+0.5*Math.sin(u*7-t*1.1+Math.sin(t*0.5)*2);
      b=0.2+0.8*w2*w2; h=150+130*w1+30*Math.sin(t*0.2); }
    else { var bpm=64, ph2=frac(t*bpm/60), beat=Math.exp(-Math.pow(ph2/0.045,2))+0.65*Math.exp(-Math.pow((ph2-0.2)/0.045,2))+Math.exp(-Math.pow((ph2-1)/0.045,2));
      d=Math.abs(u-0.5)*2; b=0.08+0.92*beat*(1-0.55*d); h=352; }
    if(live&&mode!==1&&mode!==5){ b=Math.min(1,b*(0.62+0.55*au.lv)+(au.kick?0.25:0)); }    // every effect listens while a sound plays
    b=Math.max(0,Math.min(1,b));
    var hot=Math.max(0,(b-0.72)/0.28), s=Math.round(100-38*hot), l=Math.round(Math.min(90,50+26*b+22*hot));
    h=Math.round((h%360+360)%360);
    return {h:h,l:l,b:b,s:s,w:hot,c:"hsl("+h+","+s+"%,"+l+"%)"};
  };
  window.__ssLedNext=function(){ tm=performance.now(); mode=(mode+1)%M; if(fixed>=0){ fixed=mode; save(); } emit(); return mode; };
  function save(){ try{ localStorage.setItem("ss-led",fixed<0?"auto":String(fixed)); }catch(e){} }
  window.__ssLedSet=function(m){ if(m<0){ fixed=-1; } else { fixed=mode=Math.max(0,Math.min(M-1,m|0)); } tm=performance.now(); save(); emit(); };
  window.__ssLedInfo=function(){ return {mode:mode,auto:fixed<0,name:NAMES[mode],names:NAMES.slice()}; };

  // ---------- 2 · the look: one way to draw an LED, for every canvas of the page ----------
  // g: a 2D context, q: what __ssLed gave, r: the LED's radius in pixels, o: {a: alpha, light: true on a light background}
  window.__ssLedDraw=function(g,x,y,q,r,o){
    var a=(o&&o.a!=null)?o.a:1, light=!!(o&&o.light), b=q.b, w=q.w||0, h=q.h, gr, R=r*(2.4+1.8*b), op=g.globalCompositeOperation;
    if(a<=0.01) return;
    g.globalCompositeOperation=light?"source-over":"lighter";
    gr=g.createRadialGradient(x,y,0,x,y,R);                                                         // the glow it throws around
    gr.addColorStop(0,"hsla("+h+",100%,"+(light?45:60)+"%,"+((light?0.28:0.42)*b*a).toFixed(3)+")"); gr.addColorStop(0.45,"hsla("+h+",100%,"+(light?45:55)+"%,"+((light?0.1:0.14)*b*a).toFixed(3)+")"); gr.addColorStop(1,"hsla("+h+",100%,50%,0)");
    g.fillStyle=gr; g.beginPath(); g.arc(x,y,R,0,6.2832); g.fill();
    g.fillStyle="hsla("+h+",100%,"+(light?38:52)+"%,"+((0.35+0.65*b)*a).toFixed(3)+")"; g.beginPath(); g.arc(x,y,r,0,6.2832); g.fill();   // the body
    if(!light||b>0.3){ g.fillStyle="hsla("+h+","+(q.s||100)+"%,"+Math.round(70+25*w)+"%,"+((0.3+0.7*b)*a).toFixed(3)+")"; g.beginPath(); g.arc(x,y,r*(0.42+0.18*w),0,6.2832); g.fill(); }  // the hot core
    if(w>0.05){ g.fillStyle="rgba(255,255,255,"+(0.75*w*a).toFixed(3)+")"; g.beginPath(); g.arc(x-r*0.22,y-r*0.22,r*0.2,0,6.2832); g.fill(); }  // the lens catches the light
    g.globalCompositeOperation=op;
  };

  // ---------- 2 · the look of the cursor bow (SVG): each LED gets its own little lens ----------
  var grads=null;
  window.__ssLedPaint=function(c,i,q,k){
    if(!grads){ grads=[]; var svg=c.ownerSVGElement, defs=svg&&svg.querySelector("defs"), NSV="http://www.w3.org/2000/svg";
      if(!defs) return false;
      var all=svg.querySelectorAll(".led");
      for(var j=0;j<all.length;j++){ var rg=document.createElementNS(NSV,"radialGradient"); rg.setAttribute("id","lg164_"+j);
        var s0=document.createElementNS(NSV,"stop"), s1=document.createElementNS(NSV,"stop"), s2=document.createElementNS(NSV,"stop");
        s0.setAttribute("offset","0"); s1.setAttribute("offset","0.5"); s2.setAttribute("offset","1"); rg.appendChild(s0); rg.appendChild(s1); rg.appendChild(s2); defs.appendChild(rg);
        all[j].setAttribute("fill","url(#lg164_"+j+")"); all[j].style.fill=""; grads.push([s0,s1,s2]); } }
    var gg=grads[i]; if(!gg) return false;
    gg[0].setAttribute("stop-color","hsl("+q.h+","+(q.s||100)+"%,"+Math.round(72+24*(q.w||0))+"%)");
    gg[1].setAttribute("stop-color","hsl("+q.h+",100%,"+q.l+"%)");
    gg[2].setAttribute("stop-color","hsl("+q.h+",100%,"+Math.max(40,q.l-12)+"%)"); gg[2].setAttribute("stop-opacity","0.15");
    c.style.opacity=((0.24+0.76*q.b)*(k||1)).toFixed(3); c.setAttribute("r",(0.72+0.95*q.b).toFixed(2));
    return true;
  };

  // ---------- 4 · the switch (night side) ----------
  function T(s){ var L=window.ssLang,t=s; try{ if(L&&L.t) t=L.t(s); }catch(e){} return t||s; }
  function ui(){
    if(document.getElementById("led164")) return;
    var box=document.createElement("div"); box.id="led164";
    var btn=document.createElement("button"); btn.type="button"; btn.className="lp-b"; btn.setAttribute("aria-expanded","false"); btn.setAttribute("aria-controls","led164p");
    var dots=document.createElement("span"); dots.className="lp-dots"; dots.setAttribute("aria-hidden","true");
    for(var i=0;i<7;i++) dots.appendChild(document.createElement("i"));
    var lab=document.createElement("span"); lab.className="lp-l";
    btn.appendChild(dots); btn.appendChild(lab);
    var pan=document.createElement("div"); pan.className="lp-p"; pan.id="led164p"; pan.hidden=true; pan.setAttribute("role","group");
    var hd=document.createElement("p"); hd.className="lp-h"; hd.id="led164h"; pan.setAttribute("aria-labelledby","led164h"); pan.appendChild(hd);
    var row=document.createElement("div"); row.className="lp-row"; pan.appendChild(row);
    var opts=[-1].concat(NAMES.map(function(_,j){ return j; })), chips=[];
    opts.forEach(function(m){ var ch=document.createElement("button"); ch.type="button"; ch.className="lp-c"; ch.setAttribute("data-m",m);
      ch.addEventListener("click",function(){ window.__ssLedSet(m); }); row.appendChild(ch); chips.push(ch); });
    var hint=document.createElement("p"); hint.className="lp-n"; pan.appendChild(hint);
    box.appendChild(pan); box.appendChild(btn); document.body.appendChild(box);
    function open(v){ pan.hidden=!v; btn.setAttribute("aria-expanded",String(v)); if(v){ words(); tick(); } }
    btn.addEventListener("click",function(){ open(pan.hidden); });
    document.addEventListener("pointerdown",function(ev){ if(!pan.hidden&&!box.contains(ev.target)) open(false); });
    document.addEventListener("keydown",function(ev){ if(ev.key==="Escape"&&!pan.hidden){ open(false); btn.focus(); } });
    function words(){ var inf=window.__ssLedInfo();
      lab.textContent="LED · "+(inf.auto?T("Auto")+" · ":"")+T(inf.name);
      btn.setAttribute("aria-label",T("LED effect")+": "+(inf.auto?T("Auto")+", ":"")+T(inf.name));
      hd.textContent=T("LED effect"); hint.textContent=T("The light follows the music.");
      chips.forEach(function(ch){ var m=+ch.getAttribute("data-m"); ch.textContent=m<0?T("Auto"):T(NAMES[m]); ch.setAttribute("aria-pressed",String(m<0?inf.auto:(!inf.auto&&inf.mode===m))); }); }
    var dl=dots.children, rq=0;
    function tick(){ rq=0; if(document.hidden) return; var vis=box.offsetParent!==null; if(!vis) return;
      var now=performance.now(); for(var j=0;j<dl.length;j++){ var q=window.__ssLed(j,dl.length,reduce?1000:now); dl[j].style.background=q.c; dl[j].style.boxShadow="0 0 "+(2+5*q.b).toFixed(1)+"px hsla("+q.h+",100%,60%,"+(0.35+0.6*q.b).toFixed(2)+")"; dl[j].style.opacity=(0.35+0.65*q.b).toFixed(2); }
      if(!reduce) rq=requestAnimationFrame(tick); }
    document.addEventListener("ss:led",words);
    if(window.MutationObserver) new MutationObserver(function(){ words(); if(!rq) tick(); }).observe(document.documentElement,{attributes:true,attributeFilter:["lang","data-side"]});
    document.addEventListener("visibilitychange",function(){ if(!document.hidden&&!rq) tick(); });
    words(); tick();
    setTimeout(words,1500); setTimeout(words,5000);   // the language file arrives after the page; read the words again then
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",ui); else ui();
})();

/* © Zschornak Entertainment · sethschwarz.com · SSDR-A440 */;window.SSDR="A440 · Zschornak Entertainment · sethschwarz.com";