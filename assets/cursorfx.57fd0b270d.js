
/* ===== cursorfx.js ===== */
// Cursor dust (Martin, 16 Nov 2026). Mouse only: nothing on touch, nothing with "reduce motion".
//   Day:   five fine strings follow the stethoscope and swing like the strings at the top of the day side;
//          where the hand rests, fine sand opens into one Chladni figure, by the same rule as the plate in the lab.
//   Night: a pink trail behind the bow that kicks with the beat: the radio's bass while the radio plays,
//          the tempo shown in the release player while an excerpt plays, otherwise 124 BPM in step with the mandala.
// One canvas above the page and below the player. It sleeps when the pointer rests or the tab is hidden, and keeps
// off the games, the plates, the globe, the brain, the enquiry dialog and form fields.
// Visitors: localStorage.setItem("ss-cursorfx","off"). Console: __ssCursorFx() for the state, __ssCursorFx(false) / (true).
(function(){
  var root=document.documentElement;
  var calm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(calm||!window.requestAnimationFrame){ window.__ssCursorFx=function(){ return {on:false,why:"reduce motion"}; }; return; }
  var off=false; try{ off=localStorage.getItem("ss-cursorfx")==="off"; }catch(e){}
  var cv=null, c=null, W=0, H=0, dpr=1, raf=0;
  var px=0, py=0, lx=null, ly=null, lt=0, spd=0, moved=0, path=0, sy=0, src="";
  var KEEP_OFF="canvas,input,textarea,select,[contenteditable],dialog,.ac-cab";
  function side(){ return root.getAttribute("data-side")==="night"?"night":"day"; }
  var cur=side();

  function make(){
    cv=document.createElement("canvas"); cv.id="ssCursorFx"; cv.setAttribute("aria-hidden","true");
    document.body.appendChild(cv); c=cv.getContext("2d");
    if(!c){ cv.parentNode.removeChild(cv); cv=null; return false; }
    spA=puff("rgba(255,120,190,1)","rgba(228,0,124,.45)"); spB=puff("rgba(255,255,255,1)","rgba(247,198,221,.5)");
    size(); return true;
  }
  function size(){
    if(!cv) return; dpr=Math.min(2,window.devicePixelRatio||1); W=window.innerWidth; H=window.innerHeight;
    cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr); c.setTransform(dpr,0,0,dpr,0,0);
  }

  // ---- day: silk strings behind the cursor, and one sand figure where the hand rests ----
  /* item 108: silk strings */
  // A chain of points follows the pointer, each one easing after the one before, so the path is always a soft curve.
  // Five fine strings run along it. They meet at the cursor and at the tail and swing in between, like the strings
  // at the top of the day side; a quicker hand plucks them harder, and they ring down when the hand slows.
  // Where the hand comes to rest, fine sand opens into one Chladni figure (same rule as the plate in the lab).
  var SQ=[[1,2],[1,3],[2,3],[1,4],[3,4]], plates=[], GN=260, LIFE=3000;
  var CN=36, LN=5, CH=[], XS=new Float32Array(CN), YS=new Float32Array(CN), hx=0, hy=0, en=0, tl=0, wt=0, pk=0;
  function chain(){ CH.length=0; for(var i=0;i<CN;i++) CH.push({x:hx,y:hy}); }
  function plate(x,y){
    var now=performance.now(), i, a, r, g, k;
    for(i=0;i<plates.length;i++) plates[i].t0=Math.min(plates[i].t0,now-(LIFE-700));   // the figure before leaves as the new one opens
    if(plates.length>=3) plates.shift();
    k=Math.max(0,Math.min(SQ.length-1,Math.floor(pk/9)));                               // a quicker hand leaves a finer figure
    g=new Float32Array(GN*2);
    for(i=0;i<GN;i++){ a=Math.random()*6.283; r=Math.sqrt(Math.random())*0.96; g[2*i]=Math.cos(a)*r; g[2*i+1]=Math.sin(a)*r; }
    plates.push({x:x,y:y,R:52+Math.min(16,pk*0.5),n:SQ[k][0],m:SQ[k][1],g:g,t0:now}); pk=0;
    return true;
  }
  var spG=null, spH=null;
  function fld(n,m,x,y){ var X=(x+1)*1.5708, Y=(y+1)*1.5708, v=Math.cos(n*X)*Math.cos(m*Y)-Math.cos(m*X)*Math.cos(n*Y); return v*v; }
  function drawDay(now){
    var i, j, l, p, age, env, fly, g, x, y, gx, gy, sp, rr, q, a, R, E=0.012, k, sz;
    var dx, dy, d, nx=0, ny=1, s, tp, o, w, amp, a0, fade, gold, ax, ay, bx, by;
    if(!spG){ spG=puff("rgba(142,111,26,1)","rgba(142,111,26,.42)"); spH=puff("rgba(245,226,160,1)","rgba(235,212,137,.35)"); }
    if(!CH.length) chain();
    if(now-moved>170&&path>60){ path=0; plate(hx,hy); }          // the hand has stopped: the figure opens where it rests

    // the chain eases after the pointer
    CH[0].x+=(hx-CH[0].x)*0.5; CH[0].y+=(hy-CH[0].y)*0.5;
    for(i=1;i<CN;i++){ CH[i].x+=(CH[i-1].x-CH[i].x)*0.29; CH[i].y+=(CH[i-1].y-CH[i].y)*0.29; }
    tl=0; for(i=1;i<CN;i++){ dx=CH[i].x-CH[i-1].x; dy=CH[i].y-CH[i-1].y; tl+=Math.sqrt(dx*dx+dy*dy); }
    en*=0.955; wt+=0.10+en*0.16;

    if(tl>10){
      a0=Math.min(1,(tl-10)/80); amp=1.1+7.5*en;
      c.lineCap="butt"; c.lineJoin="round";
      for(l=0;l<LN;l++){
        o=(l-(LN-1)/2)*2.5*(0.6+1.5*en); gold=l%2===0;
        for(i=0;i<CN;i++){
          p=CH[i>0?i-1:0]; q=CH[i<CN-1?i+1:CN-1]; dx=q.x-p.x; dy=q.y-p.y; d=Math.sqrt(dx*dx+dy*dy);
          if(d>0.05){ nx=-dy/d; ny=dx/d; }
          s=i/(CN-1); tp=Math.sin(3.1416*s);
          w=Math.sin(s*3.1416*(2+l*0.7)-wt*(1+l*0.13)+l*1.7)*amp;
          XS[i]=CH[i].x+nx*tp*(o+w); YS[i]=CH[i].y+ny*tp*(o+w);
        }
        c.strokeStyle=gold?"rgb(150,116,24)":"rgb(232,206,128)"; c.lineWidth=gold?1.25:0.9;
        for(i=1;i<CN-1;i++){
          s=i/(CN-1); fade=Math.min(1,s*7)*Math.pow(1-s,1.25); a=a0*fade*(gold?0.78:0.7); if(a<0.012) continue;
          ax=(XS[i-1]+XS[i])*0.5; ay=(YS[i-1]+YS[i])*0.5; bx=(XS[i]+XS[i+1])*0.5; by=(YS[i]+YS[i+1])*0.5;
          c.globalAlpha=a; c.beginPath(); c.moveTo(ax,ay); c.quadraticCurveTo(XS[i],YS[i],bx,by); c.stroke();
        }
      }
    }

    // the sand figure: fine grains glide out of the cursor and settle on the still lines
    for(i=plates.length-1;i>=0;i--){
      p=plates[i]; age=now-p.t0;
      if(age>=LIFE){ plates.splice(i,1); continue; }
      env=age<420?age/420:(age>LIFE-1300?(LIFE-age)/1300:1); env=env*env*(3-2*env);   // eased in and out
      fly=age<700?1-Math.pow(1-age/700,4):1; R=Math.max(0,p.R*fly); g=p.g;   /* never below 0: a frame can start a hair before the plate */
      k=age<1100?0.014:0.004;
      c.globalAlpha=env*0.16; c.strokeStyle="rgb(170,134,40)"; c.lineWidth=0.8;       // the rim of the plate, a hairline
      c.beginPath(); c.arc(p.x,p.y,R*1.04+1,0,6.2832); c.stroke();
      for(j=0;j<GN;j++){
        x=g[2*j]; y=g[2*j+1];
        gx=(fld(p.n,p.m,x+E,y)-fld(p.n,p.m,x-E,y))/(2*E); gy=(fld(p.n,p.m,x,y+E)-fld(p.n,p.m,x,y-E))/(2*E);
        sp=Math.sqrt(gx*gx+gy*gy); if(sp>1.6){ gx*=1.6/sp; gy*=1.6/sp; }
        if(fld(p.n,p.m,x,y)>0.003+0.04*((j*13)%17)/16){ x-=gx*k; y-=gy*k; }
        rr=x*x+y*y; if(rr>1){ q=0.99/Math.sqrt(rr); x*=q; y*=q; rr=0.98; }
        g[2*j]=x; g[2*j+1]=y;
        a=env*(1-rr*rr*rr); if(a<0.03) continue;
        sz=1.7+0.9*((j*7)%5)/4;
        c.globalAlpha=a*0.8; c.drawImage(spG,p.x+x*R-sz,p.y+y*R-sz,sz*2,sz*2);
        c.globalAlpha=a*0.6; c.drawImage(spH,p.x+x*R-sz*0.45,p.y+y*R-sz*0.45,sz*0.9,sz*0.9);
      }
    }
    c.globalAlpha=1;
  }

  // ---- night: a trail that kicks ----
  var P=[], rings=[], NMAX=220, spA=null, spB=null, lastV=0, lastHit=0, lastN=-1, mpT=0, mpHz=0;
  function puff(a,b){
    var s=document.createElement("canvas"); s.width=s.height=64;
    var k=s.getContext("2d"), g=k.createRadialGradient(32,32,0,32,32,32);
    g.addColorStop(0,a); g.addColorStop(0.4,b); g.addColorStop(1,"rgba(0,0,0,0)"); k.fillStyle=g; k.fillRect(0,0,64,64); return s;
  }
  function tempoHz(now){                                        // the release player shows its tempo; read it twice a second
    if(now-mpT>500){
      mpT=now; mpHz=0; src="124 BPM";
      var mp=document.querySelector(".mp"), pp, b, v;
      if(mp&&!mp.hidden){ pp=mp.querySelector(".mp-pp"); b=mp.querySelector(".mp-bpm");
        if(pp&&!pp.classList.contains("paused")&&b){ v=parseFloat(b.textContent); if(v>60&&v<200){ mpHz=v/60; src="release player, "+v+" BPM"; } } }
    }
    return mpHz||2.0667;
  }
  function beat(now){
    var v=0, hz, n, ph, hit;
    if(typeof window.__ssRadioLevel==="function"){ try{ v=+window.__ssRadioLevel()||0; }catch(e){ v=0; } }
    if(v>0.05){                                                 // the globe and the plates read this level too, so the peak itself may
      hit=v-lastV>0.22&&now-lastHit>170; if(hit) lastHit=now;   // be missed: take the jump as the kick, and no second one within 170 ms
      lastV=v; lastN=-1; src="radio bass"; return {p:v,hit:hit,down:false};
    }
    lastV=v; hz=tempoHz(now); n=Math.floor(now/1000*hz); ph=(now/1000*hz)%1;      // same clock as the mandala's idle pulse
    hit=lastN>=0&&n!==lastN; lastN=n;
    return {p:Math.exp(-ph*6),hit:hit,down:hit&&n%4===0};
  }
  function drawNight(now){
    var b=beat(now), p=b.p, i, q, d, dx, dy, k, r, live=now-moved<1400;
    if(b.hit){
      if(live) rings.push({x:px,y:py,t0:now,big:b.down});
      for(i=0;i<P.length;i++){ q=P[i]; dx=q.x-px; dy=q.y-py; d=Math.sqrt(dx*dx+dy*dy)||1;
        if(d<260){ k=(1-d/260)*(b.down?2.4:1.7); q.vx+=dx/d*k; q.vy+=dy/d*k; } }
    }
    c.globalCompositeOperation="lighter";
    for(i=P.length-1;i>=0;i--){
      q=P[i]; q.life-=q.dec; if(q.life<=0){ P.splice(i,1); continue; }
      q.x+=q.vx; q.y+=q.vy; q.vx*=0.94; q.vy*=0.94; q.r+=0.22;
      r=q.r*(1+0.5*p); c.globalAlpha=Math.min(1,q.life*q.life*q.g*(0.6+0.6*p));
      c.drawImage(q.hot?spB:spA,q.x-r,q.y-r,r*2,r*2);
    }
    for(i=rings.length-1;i>=0;i--){
      q=rings[i]; k=Math.max(0,(now-q.t0)/(q.big?560:430)); if(k>=1){ rings.splice(i,1); continue; }
      r=8+(q.big?96:64)*(1-Math.pow(1-k,3)); c.globalAlpha=(q.big?0.75:0.8)*(1-k);
      c.strokeStyle=q.big?"#F7C6DD":"#E4007C"; c.lineWidth=q.big?2.5:2; c.beginPath(); c.arc(q.x,q.y,r,0,6.2832); c.stroke();
    }
    c.globalAlpha=1; c.globalCompositeOperation="source-over";
  }

  function clear(){ plates.length=0; P.length=0; rings.length=0; CH.length=0; en=0; tl=0; }
  function frame(now){
    raf=0; if(!cv) return;
    var s=side(), y0=window.pageYOffset||0, dy=y0-sy, i; sy=y0;
    if(s!==cur){ cur=s; clear(); }
    if(dy){ for(i=0;i<plates.length;i++) plates[i].y-=dy; for(i=0;i<P.length;i++) P[i].y-=dy; for(i=0;i<rings.length;i++) rings[i].y-=dy; }   // the dust lies on the page, not on the glass
    c.clearRect(0,0,W,H);
    if(off||document.hidden){ clear(); return; }
    if(s==="night") drawNight(now); else drawDay(now);
    if(plates.length||P.length||rings.length||now-moved<1400||(s==="day"&&(tl>6||en>0.02))) raf=requestAnimationFrame(frame);
  }
  function wake(){ if(!raf){ sy=window.pageYOffset||0; raf=requestAnimationFrame(frame); } }

  window.addEventListener("pointermove",function(ev){
    if(off||ev.pointerType!=="mouse") return;
    var now=performance.now(), t=ev.target, dx, dy, d, n, i, f;
    px=ev.clientX; py=ev.clientY;
    if(lx===null){ lx=px; ly=py; lt=now; return; }
    dx=px-lx; dy=py-ly; d=Math.sqrt(dx*dx+dy*dy);
    if(d<2) return;                                                       // a slow hand still adds up
    spd=spd*0.7+(d/Math.max(4,now-lt))*16*0.3; lx=px; ly=py; lt=now;      // hand speed, in pixels per frame
    if(t&&t.closest&&t.closest(KEEP_OFF)){ path=0; return; }
    if(!cv&&!make()) return;
    moved=now;
    if(side()==="night"){
      n=Math.min(4,1+Math.floor(d/14));
      for(i=0;i<n;i++){ if(P.length>=NMAX) P.shift(); f=i/n;
        P.push({x:px-dx*f+(Math.random()-0.5)*7,y:py-dy*f+(Math.random()-0.5)*7,vx:dx*0.04+(Math.random()-0.5)*0.4,vy:dy*0.04+(Math.random()-0.5)*0.4,
                r:4.5+Math.random()*8,g:0.26+Math.random()*0.48,life:1,dec:0.007+Math.random()*0.006,hot:Math.random()<0.22}); }
    } else {
      hx=px; hy=py; path+=d; pk=Math.max(pk,spd); en=Math.min(1,en+d*0.011);
    }
    wake();
  },{passive:true});
  window.addEventListener("resize",size);

  window.__ssCursorFx=function(v){
    if(v===false){ off=true; try{ localStorage.setItem("ss-cursorfx","off"); }catch(e){} }
    if(v===true){ off=false; try{ localStorage.removeItem("ss-cursorfx"); }catch(e){} }
    return {on:!off,side:side(),beat:side()==="night"?(src||"124 BPM"):"",plates:plates.length,grains:plates.length*GN,sparks:P.length,rings:rings.length};
  };
})();

/* © Zschornak Entertainment · sethschwarz.com · SSDR-A440 */;window.SSDR="A440 · Zschornak Entertainment · sethschwarz.com";