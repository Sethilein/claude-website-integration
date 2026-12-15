
(function(){
  var root=document.documentElement;
  var day=document.getElementById("day"), night=document.getElementById("night");
  var bD=document.getElementById("btnDay"), bN=document.getElementById("btnNight");
  var mark=document.getElementById("mark"), clock=document.getElementById("clock"), why=document.getElementById("why");
  var NIGHT_FROM=18, manual=null;
  try{ manual=localStorage.getItem("ss-side"); }catch(e){}
  function hour(){ return new Date().getHours(); }
  function autoSide(){ return hour()>=NIGHT_FROM||hour()<6 ? "night" : "day"; }
  var calm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function render(side,byHand){
    root.setAttribute("data-side",side); root.classList.remove("ss-pre-night","ss-pre-day");
    var isNight=side==="night";
    var tc=document.querySelector('meta[name="theme-color"]'); if(tc) tc.setAttribute("content",isNight?"#000000":"#0A0918");
    // soft fade-in trigger (Martin): dip to 0.9 at once, then ease back to 1
    if(!calm&&!window.__ssVT){ root.style.transition="none"; root.style.opacity="0.9";
      setTimeout(function(){ root.style.transition="opacity .35s ease"; root.style.opacity="1"; },50); }
    night.hidden=!isNight; day.hidden=isNight;
    bN.setAttribute("aria-pressed",String(isNight));
    bD.setAttribute("aria-pressed",String(!isNight));
    mark.innerHTML=isNight ? 'SETH SCHWARZ <span>· NIGHT</span>' : 'DR. MARTIN ZSCHORNAK <span>· DAY</span>';
    var t=new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"});
    clock.textContent=t+" your time";
    why.textContent = byHand
      ? "You chose the "+side+" side. It is "+t+" where you are; this page opens on the night side from 18:00 local time."
      : "It is "+t+" where you are, so this page opened on the "+side+" side. The switch at the top overrides it.";
    // the tab title follows the side (Martin)
    document.title = isNight ? "Seth Schwarz · Live Electronic Music & Violin" : "Dr. Martin Zschornak · Radiation Oncology & Sound Research";
    // share data in the page follows the side too (crawlers read the static pages /night/ and /day/, see the README)
    var og=function(p,v){ var m=document.querySelector('meta[property="'+p+'"]'); if(m) m.setAttribute("content",v); };
    og("og:title",document.title);
    og("og:description",isNight ? "Seth Schwarz plays electric violin live over his own DJ sets: 189 cities, 46 countries, six continents." : "A radiation oncologist who has played to crowds on six continents talks about what sound does to people, and plays the violin while he does it.");
  }
  // The other side opens like a curtain from the switch (16 Nov 2026). Only a real click or tap gets the curtain: code that
  // switches the side and reads the page in the same breath (swipe, console, #book) still gets the change at once.
  function set(side,byUser){
    try{ localStorage.setItem("ss-side",side); }catch(e){}
    var was=root.getAttribute("data-side"), go=function(){ render(side,true); if(was!==side) window.scrollTo(0,0); };
    if(byUser&&was!==side&&!calm&&document.startViewTransition){
      var b=side==="night"?bN:bD, r=b.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+r.height/2, rad=Math.hypot(Math.max(x,window.innerWidth-x),Math.max(y,window.innerHeight-y));
      window.__ssVT=1; var fin=function(){ window.__ssVT=0; };
      try{ var vt=document.startViewTransition(go);
        vt.ready.then(function(){ root.animate({clipPath:["circle(0px at "+x+"px "+y+"px)","circle("+rad+"px at "+x+"px "+y+"px)"]},{duration:680,easing:"cubic-bezier(.3,.7,.1,1)",pseudoElement:"::view-transition-new(root)"}); }).catch(function(){});
        vt.finished.then(fin,fin); }catch(e){ fin(); go(); } }
    else go();
    try{ history.replaceState(null,"","#"+side); }catch(e){}
  }
  bD.addEventListener("click",function(e){ set("day",!!(e&&e.isTrusted)); });
  bN.addEventListener("click",function(e){ set("night",!!(e&&e.isTrusted)); });
  Array.prototype.forEach.call(document.querySelectorAll(".goNight"),function(b){ b.addEventListener("click",function(e){ set("night",!!(e&&e.isTrusted)); }); });
  Array.prototype.forEach.call(document.querySelectorAll(".goDay"),function(b){ b.addEventListener("click",function(e){ set("day",!!(e&&e.isTrusted)); }); });
  function fromHash(){ var h=(location.hash||"").replace("#","").split("&")[0]; if(h==="book"||h==="karoo"||/^(n|ac)[A-Z]/.test(h)) return "night"; if(/^d[A-Z]/.test(h)) return "day"; return h==="day"||h==="night" ? h : null; /* item 300 */ }
  function goBook(){ var hh=location.hash, id=hh==="#book"?"book":hh==="#karoo"?"nKaroo":""; if(id){ var go=function(){ var t=document.getElementById(id); if(t) t.scrollIntoView({block:"start"}); }; setTimeout(go,60); if(id==="nKaroo"){ setTimeout(go,500); setTimeout(go,1300); } } }   /* item 217: #karoo goes to the live clip; pictures above it still load, so it looks twice more */
  var h0=fromHash();
  if(h0){ render(h0,true); } else if(manual==="day"||manual==="night"){ render(manual,true); } else { render(autoSide(),false); }
  window.addEventListener("hashchange",function(){ var h=fromHash(), was=root.getAttribute("data-side"); if(h&&h!==was) render(h,true); goBook();
    /* item 300: after a side change, go to the part the link names */
    var id=(location.hash||"").replace("#","").split("&")[0]; if(h&&h!==was&&id&&id!=="day"&&id!=="night"&&id!=="book"&&id!=="karoo"){ setTimeout(function(){ var t=document.getElementById(id); if(t&&t.getClientRects().length) t.scrollIntoView({block:"start"}); },60); } });
  goBook();

  Array.prototype.forEach.call(document.querySelectorAll("[data-go]"),function(b){
    b.addEventListener("click",function(){ var id=b.getAttribute("data-go"), t=document.getElementById(id), s=id==="nArcade"&&document.getElementById("acScreen");
      if(s&&s.getClientRects().length){ s.style.scrollMarginTop="120px"; s.scrollIntoView({behavior:"smooth",block:"start"}); return; }   // item 151: "Arcade" shows the whole game screen, not only the headline
      if(t) t.scrollIntoView({behavior:"smooth",block:"start"}); });
  });
  if(/[#&]g1=/.test(location.hash)) (function(){ var until=0;   // item 152: the test links for Game 01; item 153: hold the game screen in view while the page above it settles
    function pin(){ var s=document.getElementById("acScreen"); if(!s) return; var d=s.getBoundingClientRect().top-120; if(Math.abs(d)>24) window.scrollBy(0,d); }
    function hold(ms){ var go=!until||Date.now()>until; until=Date.now()+ms; if(!go) return; (function loop(){ pin(); if(Date.now()<until) setTimeout(loop,120); else until=0; })(); }
    setTimeout(function(){ var s=document.getElementById("acScreen"); if(s){ s.style.scrollMarginTop="120px"; s.scrollIntoView({block:"start"}); } hold(8000); },500);
    document.addEventListener("click",function(e){ var t=e.target; if(t&&t.closest&&t.closest("#nArcade .ac-start, #nArcade .ac-btn, #acScreen")) hold(4000); },true); })();
  // copy buttons: the address is always visible as text, the button is a convenience
  Array.prototype.forEach.call(document.querySelectorAll(".copy"),function(b){
    b.addEventListener("click",function(){
      var el=document.getElementById(b.getAttribute("data-copy")), txt=el.textContent.trim(), was=b.textContent;
      function sel(){ var r=document.createRange(); r.selectNodeContents(el); var s=getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent="Selected, now copy"; }
      try{ navigator.clipboard.writeText(txt).then(function(){ b.textContent="Copied"; setTimeout(function(){ b.textContent=was; },1800); },sel); }catch(e){ sel(); }
    });
  });

  // booking request: email, Google Calendar or Outlook invite to the agency
  var AG="hello@schwarzbooking.com";
  function v(id){ var el=document.getElementById(id); return el? el.value.trim():""; }
  function fmtDate(d){ if(!d) return ""; var p=d.split("-"); return new Date(+p[0],+p[1]-1,+p[2]).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"}); }
  function brief(){
    return "Date: "+fmtDate(v("rqDate"))+(v("rqAlt")?" (back-up: "+fmtDate(v("rqAlt"))+")":"")+
      "\nCity and venue: "+v("rqPlace")+"\nEvent type: "+v("rqType")+"\nSet: "+v("rqSet")+"\nSet length: "+v("rqLen")+
      "\nAudience size: "+v("rqSize")+"\nBudget: "+v("rqBudget")+"\n\nAbout the event:\n"+v("rqBrief")+
      "\n\nFrom: "+v("rqName")+" <"+v("rqMail")+">"+(v("rqTel")?"\nPhone: "+v("rqTel"):"")+"\n\nSent from the booking form on sethschwarz.com";
  }
  function subj(){ return "Date request: Seth Schwarz, "+(fmtDate(v("rqDate"))||"date tbc")+(v("rqPlace")?", "+v("rqPlace"):""); }
  function ymd(d,add){ var p=d.split("-"), x=new Date(+p[0],+p[1]-1,+p[2]+(add||0)); return x.getFullYear()+String(x.getMonth()+1).padStart(2,"0")+String(x.getDate()).padStart(2,"0"); }
  function iso(d,add){ var y=ymd(d,add); return y.slice(0,4)+"-"+y.slice(4,6)+"-"+y.slice(6); }
  var rqNote=document.getElementById("rqNote"), NOTE=rqNote.textContent;
  function ok(){
    var badD=!v("rqDate"), badM=!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("rqMail"));
    ["rqDate","rqMail"].forEach(function(id,i){ var el=document.getElementById(id); if(el) el.setAttribute("aria-invalid",(i?badM:badD)?"true":"false"); });
    if(badD||badM){ rqNote.className="rqnote err"; rqNote.textContent="Add the date and your email first, so the agency can answer."; var f=document.getElementById(badD?"rqDate":"rqMail"); if(f&&f.focus) f.focus(); return false; }
    rqNote.className="rqnote"; rqNote.textContent=NOTE; return true;
  }
  function refresh(){
    var b=brief(), s=subj(), d=v("rqDate");
    document.getElementById("rqEmail").href="mailto:"+AG+"?subject="+encodeURIComponent(s)+"&body="+encodeURIComponent(b);
    if(d){
      document.getElementById("rqGcal").href="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent("HOLD request: Seth Schwarz"+(v("rqPlace")?", "+v("rqPlace"):""))+"&dates="+ymd(d)+"/"+ymd(d,1)+"&details="+encodeURIComponent(b)+"&location="+encodeURIComponent(v("rqPlace"))+"&add="+encodeURIComponent(AG);
      document.getElementById("rqOcal").href="https://outlook.office.com/calendar/0/deeplink/compose?subject="+encodeURIComponent("HOLD request: Seth Schwarz"+(v("rqPlace")?", "+v("rqPlace"):""))+"&startdt="+iso(d)+"&enddt="+iso(d,1)+"&allday=true&body="+encodeURIComponent(b)+"&location="+encodeURIComponent(v("rqPlace"))+"&to="+encodeURIComponent(AG);
    }
  }
  document.getElementById("rqForm").addEventListener("input",refresh);
  document.getElementById("rqForm").addEventListener("change",refresh);
  ["rqEmail","rqGcal","rqOcal"].forEach(function(id){ document.getElementById(id).addEventListener("click",function(ev){ refresh(); if(!ok()){ ev.preventDefault(); } }); });
  document.getElementById("rqCopy").addEventListener("click",function(){
    if(!ok()) return; var t=subj()+"\n\n"+brief();
    var done=function(){ rqNote.textContent="Copied. Paste it into an email to "+AG+"."; };
    try{ navigator.clipboard.writeText(t).then(done,function(){ rqNote.textContent=t; }); }catch(e){ rqNote.textContent=t; }
  });
  refresh();



(function(){
  var hb=document.querySelector("header.bar");
  function hdr(){ if(hb) document.documentElement.style.setProperty("--hdr",hb.offsetHeight+"px"); }
  hdr(); window.addEventListener("resize",hdr);
})();
(function(){
  var cv=document.getElementById("globe"); if(!cv) return;
  var ctx=cv.getContext("2d"), wrap=cv.parentNode;
  var P=JSON.parse(document.getElementById("placesData").textContent);
  var DOTS=JSON.parse(document.getElementById("dotsData").textContent);
  var RAD=Math.PI/180, lam0=-8, phi0=28, Z=1, ZMIN=1, ZMAX=160 /* item 301: was 6 */, size=0, dpr=1, sel=-1, hover=-1, drag=null, lastAct=0, tween=null, fl={on:0,v:0,p:0,dir:-1,free:0,ease:1,s:[]} /* item 306: the push (v, p: degrees a millisecond; dir: the way it was pushed) */;
  ZMAX=1000;   /* item 310: deeper still, now that the map has something to show (item 301: 160) */
  window.__ssGlobeFly=function(lo,la,z){ flyTo(lo,la,z); };   /* item 310: for tests */
  // item 200: every dot is the mini violin, tinted once (land white, cities pink and rose, the chosen one white)
  var MINI={ok:false}; (function(){ var im=new Image(); im.onload=function(){ function t(c){ var k=document.createElement("canvas"); k.width=im.width; k.height=im.height; var g=k.getContext("2d"); g.drawImage(im,0,0); g.globalCompositeOperation="source-in"; g.fillStyle=c; g.fillRect(0,0,k.width,k.height); return k; }
    MINI.p=t("#E4007C"); MINI.l=t("#F7C6DD"); MINI.w=t("#ffffff"); var gc=document.createElement("canvas"); gc.width=gc.height=64; var gg=gc.getContext("2d"), gr=gg.createRadialGradient(32,32,0,32,32,32); gr.addColorStop(0,"rgba(228,0,124,.55)"); gr.addColorStop(1,"rgba(228,0,124,0)"); gg.fillStyle=gr; gg.fillRect(0,0,64,64); MINI.g=gc; MINI.ok=true; }; im.src="img/mini-logo.png"; })();
  // a city is its own violin: each one leans at its own angle (from its number), with a soft glow, so no two look alike
  /* item 312: milestones */ var MS312={"Halle (Saale)":"Charles Bronson","L\u00e4rz":"Fusion","Idanha-a-Nova":"Boom","Black Rock City":"Burning Man","Amsterdam":"ADE \u00b7 DGTL \u00b7 Pleinvrees","Buena Vista Lake":"Lightning in a Bottle","Karoo (Place of Dreams)":"Place of Dreams","Johannesburg":"Singularity","Boom":"Tomorrowland","New York":"Cityfox","Tokyo":"Circus","Mumbai":"Kitty Su","Berlin":"Rave The Planet"}, msL=[]; function msStar(x,y,r,a){ ctx.save(); ctx.translate(x,y); ctx.globalAlpha=a; var g=ctx.createRadialGradient(0,0,0,0,0,r*2.6); g.addColorStop(0,"rgba(255,211,107,.55)"); g.addColorStop(1,"rgba(255,211,107,0)"); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(0,0,r*2.6,0,7); ctx.fill(); ctx.beginPath(); ctx.moveTo(0,-r); ctx.quadraticCurveTo(0,0,r,0); ctx.quadraticCurveTo(0,0,0,r); ctx.quadraticCurveTo(0,0,-r,0); ctx.quadraticCurveTo(0,0,0,-r); ctx.fillStyle="#FFE3A0"; ctx.fill(); ctx.restore(); } function msDraw(dpr,now){ var i,m,x,y,t,w,lx,ly,dx,bx=[],k,ok,tw,h=13*dpr,pad=5*dpr; ctx.save(); ctx.font="500 "+(6.5*dpr)+"px 'IBM Plex Mono',ui-monospace,monospace"; ctx.textBaseline="middle"; try{ ctx.letterSpacing=(0.9*dpr)+"px"; }catch(e){} msL.sort(function(a,b){ return b[3]-a[3]; }); for(i=0;i<msL.length;i++){ m=msL[i]; x=m[1]; y=m[2]; if(m[3]<0.2) continue; tw=reduce?0.85:0.7+0.3*Math.sin(now/900+m[0]); msStar(x,y,(4.2+0.8*tw)*dpr,Math.min(1,(m[3]-0.2)*3)); if(m[0]===sel) continue; t=MS312[P[m[0]].c].toUpperCase(); w=ctx.measureText(t).width+2*pad; dx=1; lx=x+14*dpr; ly=y-12*dpr; if(lx+w>ctx.canvas.width*0.84){ dx=-1; lx=x-14*dpr-w; } ok=true; for(k=0;k<bx.length;k++){ if(lx<bx[k][2]+3*dpr&&lx+w>bx[k][0]-3*dpr&&Math.abs(ly-bx[k][1])<h+2*dpr){ ok=false; break; } } if(!ok) continue; bx.push([lx,ly,lx+w]); ctx.globalAlpha=Math.min(1,(m[3]-0.2)*3); ctx.strokeStyle="rgba(255,211,107,.55)"; ctx.lineWidth=0.8*dpr; ctx.beginPath(); ctx.moveTo(x+dx*4*dpr,y-4*dpr); ctx.lineTo(dx>0?lx:lx+w,ly); ctx.stroke(); ctx.fillStyle="rgba(8,6,14,.78)"; ctx.beginPath(); if(ctx.roundRect) ctx.roundRect(lx,ly-h/2,w,h,h/2); else ctx.rect(lx,ly-h/2,w,h); ctx.fill(); ctx.strokeStyle="rgba(255,211,107,.35)"; ctx.stroke(); ctx.fillStyle="#FFD36B"; ctx.fillText(t,lx+pad,ly+0.5*dpr); ctx.globalAlpha=1; } try{ ctx.letterSpacing="0px"; }catch(e){} ctx.restore(); ms347B=bx; msLast=msL.map(function(a){ return P[a[0]].c; }); msL=[]; } var msLast=[]; window.__ssMilestones=function(){ return {cities:msLast.slice(),list:MS312}; };
  function cityViolin(c,img,x,y,h,j){ var an=((j*137.508)%50-25)*0.01745; c.save(); c.translate(x,y); c.rotate(an); c.globalAlpha=0.6*(window.__ssMapGlow?window.__ssMapGlow():1); c.drawImage(MINI.g,-h,-h,2*h,2*h); c.globalAlpha=1; c.drawImage(img,-h/2,-h/2,h,h); c.restore(); }
  var HOME=[11.97,51.48], arcT0=0, pointers={}, pinch=null, hintT=0;
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var visible=!window.IntersectionObserver, card=document.getElementById("gCard"), hint=document.getElementById("gHint");
  // speed: land dots as unit vectors (no trigonometry per dot and frame), drawn in a few brightness groups
  var coarse=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches;
  var ND=DOTS.length>>1, DV=new Float32Array(ND*3), NBK=6, BK=[], BN=new Int32Array(NBK), BSTY=[], SSTY=[];
  (function(){ for(var i=0;i<ND;i++){ var a=DOTS[2*i]*RAD, b=DOTS[2*i+1]*RAD, cb=Math.cos(b); DV[3*i]=cb*Math.cos(a); DV[3*i+1]=cb*Math.sin(a); DV[3*i+2]=Math.sin(b); }
    for(var k=0;k<NBK;k++){ BK.push(new Float32Array(ND*2)); BSTY.push("rgba(255,255,255,"+(0.12+0.5*(k+0.5)/NBK).toFixed(3)+")"); }
    for(var q=0;q<=20;q++) SSTY.push("rgba(255,255,255,"+(q/20).toFixed(2)+")"); })();
  var STARS=[]; (function(){ var s=7; function rnd(){ s=(s*16807)%2147483647; return s/2147483647; } for(var i=0;i<170;i++) STARS.push([rnd(),rnd(),0.15+0.55*rnd()*rnd(),rnd()]); })();
  function clampZ(z){ return Math.max(ZMIN,Math.min(ZMAX,z)); }
  function resize(){ var w=wrap.clientWidth; size=w; dpr=Math.min(coarse?1.5:2,window.devicePixelRatio||1);
    cv.width=Math.round(w*dpr); cv.height=Math.round(w*dpr); cv.style.width=w+"px"; cv.style.height=w+"px"; draw(); }
  function proj(lo,la){ var l=(lo-lam0)*RAD, f=la*RAD, f0=phi0*RAD;
    var cosc=Math.sin(f0)*Math.sin(f)+Math.cos(f0)*Math.cos(f)*Math.cos(l);
    return [Math.cos(f)*Math.sin(l), Math.cos(f0)*Math.sin(f)-Math.sin(f0)*Math.cos(f)*Math.cos(l), cosc]; }
  function unproj(mx,my){ var W=cv.width, R=W/2*0.9*Z, x=(mx*dpr-W/2)/R, y=-(my*dpr-W/2)/R, rho=Math.sqrt(x*x+y*y);
    if(rho>1) return null; if(rho<1e-9) return [lam0,phi0];
    var c=Math.asin(rho), f0=phi0*RAD;
    var la=Math.asin(Math.cos(c)*Math.sin(f0)+y*Math.sin(c)*Math.cos(f0)/rho);
    var lo=lam0*RAD+Math.atan2(x*Math.sin(c), rho*Math.cos(c)*Math.cos(f0)-y*Math.sin(c)*Math.sin(f0));
    return [lo/RAD, la/RAD]; }
  function vec(lo,la){ var a=lo*RAD, b=la*RAD; return [Math.cos(b)*Math.cos(a), Math.cos(b)*Math.sin(a), Math.sin(b)]; }
  function ll(v){ return [Math.atan2(v[1],v[0])/RAD, Math.asin(Math.max(-1,Math.min(1,v[2])))/RAD]; }

  // ---- now and then a UFO beams a violin up from a city ----
  var ufo=null, ufoNext=Date.now()+9000+Math.random()*6000;
  function ease(k){ return k<0?0:k>1?1:k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2; }
  function easeOut(k){ k=Math.max(0,Math.min(1,k)); return 1-Math.pow(1-k,3); }
  function easeIn(k){ k=Math.max(0,Math.min(1,k)); return k*k*k; }
  // a violin drawn to scale: bouts and waist, varnished spruce/maple, ebony fingerboard, f-holes, bridge, tailpiece, strings, scroll
  function violin(c,x,y,h,rot,glow){ var s=h/100; c.save(); c.translate(x,y); c.rotate(rot); c.scale(s,s); c.translate(0,-28);
    if(glow>0){ c.shadowColor="rgba(255,190,110,"+(0.85*glow).toFixed(3)+")"; c.shadowBlur=26*glow; }
    c.beginPath(); c.moveTo(0,0);
    c.bezierCurveTo(9,0,15.5,3,15.5,10.5); c.bezierCurveTo(15.5,17,9.2,18.5,9.2,24.5); c.bezierCurveTo(9.2,30.5,17.5,32,17.5,44);
    c.bezierCurveTo(17.5,55.5,9,60,0,60); c.bezierCurveTo(-9,60,-17.5,55.5,-17.5,44); c.bezierCurveTo(-17.5,32,-9.2,30.5,-9.2,24.5);
    c.bezierCurveTo(-9.2,18.5,-15.5,17,-15.5,10.5); c.bezierCurveTo(-15.5,3,-9,0,0,0); c.closePath();
    var wg=c.createLinearGradient(-18,0,18,0); wg.addColorStop(0,"#5a1f0a"); wg.addColorStop(.22,"#a8521c"); wg.addColorStop(.48,"#e39a4a"); wg.addColorStop(.62,"#c4702c"); wg.addColorStop(1,"#4e1a08");
    c.fillStyle=wg; c.fill(); c.shadowBlur=0; c.lineWidth=1.1; c.strokeStyle="#2a0f04"; c.stroke();
    c.lineWidth=0.5; c.strokeStyle="rgba(255,225,180,.35)"; c.stroke();                                  // purfling glint
    var vg=c.createRadialGradient(-4,22,2,0,30,34); vg.addColorStop(0,"rgba(255,230,190,.28)"); vg.addColorStop(1,"rgba(0,0,0,0)"); c.fillStyle=vg; c.fill();
    c.strokeStyle="#140703"; c.lineWidth=1.2;                                                             // f-holes
    [[-1,1],[1,-1]].forEach(function(m){ var sx=m[0]*6.2; c.beginPath(); c.moveTo(sx+m[0]*1.2,26); c.bezierCurveTo(sx-m[0]*2,30,sx+m[0]*2,35,sx-m[0]*1,39.5); c.stroke();
      c.beginPath(); c.arc(sx+m[0]*1.2,26,0.9,0,7); c.arc(sx-m[0]*1,39.5,0.9,0,7); c.fillStyle="#140703"; c.fill(); });
    c.fillStyle="#120a08"; c.beginPath(); c.moveTo(-2.4,-30); c.lineTo(2.4,-30); c.lineTo(3.3,32); c.lineTo(-3.3,32); c.closePath(); c.fill();   // fingerboard
    c.fillStyle="#7a3510"; c.fillRect(-2.2,-37,4.4,7);                                                    // pegbox
    c.fillStyle="#1a0d06"; [-34,-31.5].forEach(function(py){ c.fillRect(-5,py,2.4,1.3); c.fillRect(2.6,py+1.2,2.4,1.3); });   // pegs
    c.strokeStyle="#7a3510"; c.lineWidth=2.4; c.beginPath(); c.arc(0,-40,3.4,0.5,Math.PI*2.2); c.stroke();  // scroll
    c.strokeStyle="#2a0f04"; c.lineWidth=0.8; c.beginPath(); c.arc(0,-40,1.6,0,6.6); c.stroke();
    c.fillStyle="#e9d7b4"; c.fillRect(-5.2,38.2,10.4,1.6);                                                // bridge
    c.fillStyle="#120a08"; c.beginPath(); c.moveTo(-3.6,44); c.lineTo(3.6,44); c.lineTo(2.4,56.5); c.lineTo(-2.4,56.5); c.closePath(); c.fill();   // tailpiece
    c.strokeStyle="rgba(235,235,235,.85)"; c.lineWidth=0.35;                                              // strings
    for(var i=0;i<4;i++){ var ox=-1.35+i*0.9, bx=-3.3+i*2.2; c.beginPath(); c.moveTo(ox,-30); c.lineTo(bx,39); c.lineTo(bx*0.75,44.5); c.stroke(); }
    c.restore(); }
  function saucer(c,x,y,s,now,tilt,light){ c.save(); c.translate(x,y); c.rotate(tilt); c.scale(s,s);
    var dg=c.createRadialGradient(-2,-9,1,0,-5,9); dg.addColorStop(0,"rgba(235,255,250,.9)"); dg.addColorStop(1,"rgba(120,220,200,.25)");
    c.fillStyle=dg; c.beginPath(); c.ellipse(0,-4.5,8.5,7.5,0,Math.PI,0); c.fill();
    var g=c.createLinearGradient(0,-4,0,7); g.addColorStop(0,"#eceef2"); g.addColorStop(.5,"#9a9ca6"); g.addColorStop(1,"#3e3f46");
    c.fillStyle=g; c.beginPath(); c.ellipse(0,0,20,5.8,0,0,7); c.fill();
    c.strokeStyle="rgba(255,255,255,.5)"; c.lineWidth=.6; c.beginPath(); c.ellipse(0,-.6,19,4.6,0,Math.PI*1.05,Math.PI*1.95); c.stroke();
    for(var i=0;i<7;i++){ var lx=-15+i*5, on=((now/160|0)+i)%3===0; c.fillStyle=on?"#ff2a95":"rgba(228,0,124,.35)";
      if(on){ c.shadowColor="#ff2a95"; c.shadowBlur=6; } c.beginPath(); c.arc(lx,1.8,1.3,0,7); c.fill(); c.shadowBlur=0; }
    if(light>0){ var lg=c.createRadialGradient(0,5,0,0,5,10); lg.addColorStop(0,"rgba(210,255,240,"+(0.9*light).toFixed(3)+")"); lg.addColorStop(1,"rgba(210,255,240,0)"); c.fillStyle=lg; c.beginPath(); c.ellipse(0,5,10,4,0,0,7); c.fill(); }
    c.restore(); }
  var parts=[];
  function beam(c,x,y0,y1,w0,w1,a,dpr,now){ if(a<=0||y1<=y0) return; c.save(); c.globalCompositeOperation="lighter";
    for(var L=0;L<3;L++){ var sp=1+L*0.45, al=a*[0.5,0.22,0.1][L];
      var gr=c.createLinearGradient(0,y0,0,y1); gr.addColorStop(0,"rgba(190,255,230,"+al.toFixed(3)+")"); gr.addColorStop(.7,"rgba(160,230,255,"+(al*0.7).toFixed(3)+")"); gr.addColorStop(1,"rgba(228,0,124,"+(al*0.8).toFixed(3)+")");
      c.fillStyle=gr; c.beginPath(); c.moveTo(x-w0*sp,y0); c.lineTo(x+w0*sp,y0); c.lineTo(x+w1*sp,y1); c.lineTo(x-w1*sp,y1); c.closePath(); c.fill(); }
    for(var r=0;r<5;r++){ var ph=((now/900)+r/5)%1, ry=y1-(y1-y0)*ph, rw=w0+(w1-w0)*(ry-y0)/(y1-y0);       // rising light rings
      c.strokeStyle="rgba(230,255,245,"+(a*0.45*Math.sin(ph*Math.PI)).toFixed(3)+")"; c.lineWidth=1*dpr; c.beginPath(); c.ellipse(x,ry,rw,rw*0.18,0,0,7); c.stroke(); }
    c.restore(); }

  // ---- once in a blue moon two ships chase the UFO away and the violin falls back home ----
  var forceChase=false;
  window.__ssBlueMoon=function(){ forceChase=true; ufoNext=0; return "Watch the globe."; };
  function label(c,txt,x0,y,dir){ var w=c.measureText(txt).width; if(dir<0){ c.save(); c.scale(-1,1); c.fillText(txt,-(x0+w),y); c.restore(); } else c.fillText(txt,x0,y); }
  function rrect(c,x,y,w,h,r){ c.beginPath(); c.moveTo(x+r,y); c.lineTo(x+w-r,y); c.quadraticCurveTo(x+w,y,x+w,y+r); c.lineTo(x+w,y+h-r); c.quadraticCurveTo(x+w,y+h,x+w-r,y+h); c.lineTo(x+r,y+h); c.quadraticCurveTo(x,y+h,x,y+h-r); c.lineTo(x,y+r); c.quadraticCurveTo(x,y,x+r,y); c.closePath(); }
  // SETH CORP: a long graphite cruiser in the house colours
  function starship(c,x,y,s,dir,now){ c.save(); c.translate(x,y); c.scale(dir*s,s);
    var tr=c.createLinearGradient(-78,0,-26,0); tr.addColorStop(0,"rgba(228,0,124,0)"); tr.addColorStop(1,"rgba(255,110,185,.85)");
    var fl=0.85+0.15*Math.sin(now/45); c.globalAlpha=fl; c.fillStyle=tr; c.fillRect(-78,-9.4,52,2.6); c.fillRect(-78,7,52,2.6); c.globalAlpha=1;   // engine trails
    c.fillStyle="#26262e"; rrect(c,-28,-11,30,5,2); c.fill(); rrect(c,-28,6,30,5,2); c.fill();                                                 // engine pods
    c.fillStyle="#ff6fb6"; c.fillRect(-29,-10,2,3); c.fillRect(-29,7,2,3);
    c.strokeStyle="#3a3a44"; c.lineWidth=1.6; c.beginPath(); c.moveTo(-10,-5.5); c.lineTo(-6,-7.5); c.moveTo(-10,5.5); c.lineTo(-6,7.5); c.stroke();
    var hg=c.createLinearGradient(0,-7,0,7); hg.addColorStop(0,"#5a5a66"); hg.addColorStop(.45,"#202027"); hg.addColorStop(1,"#09090c");
    c.fillStyle=hg; c.beginPath(); c.moveTo(38,0.5); c.quadraticCurveTo(24,-7.5,-16,-6.5); c.lineTo(-24,-3); c.lineTo(-24,3.4); c.lineTo(-16,7); c.quadraticCurveTo(24,7.5,38,0.5); c.fill();   // hull
    c.strokeStyle="rgba(255,255,255,.18)"; c.lineWidth=.5; c.beginPath(); c.moveTo(36,0); c.quadraticCurveTo(22,-6.6,-15,-5.8); c.stroke();
    c.fillStyle="#E4007C"; c.fillRect(-20,3.4,50,1.1);                                                                                      // pink stripe
    c.fillStyle="#ffb3d9"; c.beginPath(); c.ellipse(27,-2.2,4.2,1.6,-0.08,0,7); c.fill();                                                   // bridge window
    c.fillStyle="#fff"; c.font="bold 4.6px 'IBM Plex Mono',monospace"; label(c,"SETH CORP",-16,1.8,dir);
    var bl=((now/500)|0)%2; c.fillStyle=bl?"#ff2a95":"rgba(255,42,149,.25)"; c.beginPath(); c.arc(-22,-3.6,0.9,0,7); c.fill();
    c.fillStyle=bl?"rgba(120,255,200,.3)":"#7affc8"; c.beginPath(); c.arc(37,0.5,0.8,0,7); c.fill();
    c.restore(); }
  // WAXWING (our own name; called ICARUS until 13 Nov 2026, renamed because a real art car carries that name): a flying art car of our own design: a sound deck on wheels, feathered wings, LED strip, flame cannon
  function featherWing(c,now,ph,dark){ var a=-0.28+0.42*Math.sin(now/300+ph);
    c.save(); c.translate(-4,-6); c.rotate(a);
    for(var i=0;i<9;i++){ var ang=-2.45+i*0.13, len=20+i*2.6-(i>6?(i-6)*4:0);
      c.save(); c.rotate(ang); var g=c.createLinearGradient(0,0,len,0);
      if(dark){ g.addColorStop(0,"#6b5a3a"); g.addColorStop(1,"#a8916a"); } else { g.addColorStop(0,"#d9b46a"); g.addColorStop(.7,"#fff3d6"); g.addColorStop(1,"#ffffff"); }
      c.fillStyle=g; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(len*0.5,-3.2,len,0); c.quadraticCurveTo(len*0.5,2.2,0,0); c.fill();
      c.strokeStyle=dark?"rgba(0,0,0,.25)":"rgba(140,100,40,.45)"; c.lineWidth=.35; c.beginPath(); c.moveTo(1,0); c.lineTo(len*0.95,0); c.stroke(); c.restore(); }
    c.fillStyle=dark?"#5a4a30":"#e7c27a"; c.beginPath(); c.ellipse(0,0,4,2.6,-0.6,0,7); c.fill();       // wax and shoulder
    c.restore(); }
  function shuttle(c,x,y,s,dir,now){ c.save(); c.translate(x,y); c.scale(dir*s,s);
    featherWing(c,now,0.6,true);                                                                            // far wing
    var fire=(now%1700)<380;                                                                                 // flame cannon burst
    if(fire){ var fk=(now%1700)/380, fh=10+16*Math.sin(fk*Math.PI);
      var fg=c.createLinearGradient(0,-8,0,-8-fh); fg.addColorStop(0,"rgba(255,250,210,.95)"); fg.addColorStop(.35,"rgba(255,170,40,.9)"); fg.addColorStop(1,"rgba(228,0,124,0)");
      c.fillStyle=fg; c.beginPath(); c.moveTo(-21.5,-8); c.quadraticCurveTo(-26,-8-fh*0.5,-20,-8-fh); c.quadraticCurveTo(-16,-8-fh*0.5,-18.5,-8); c.fill(); }
    c.fillStyle="#3a3a40"; c.fillRect(-21.4,-8.5,2.8,6);                                                    // cannon pipe
    var bg=c.createLinearGradient(0,-3,0,7); bg.addColorStop(0,"#3a1430"); bg.addColorStop(1,"#0c050b");
    c.fillStyle=bg; rrect(c,-27,-3,56,10,3); c.fill();                                                      // deck body
    for(var i=0;i<14;i++){ var h=((now/12)+i*26)%360; c.fillStyle="hsl("+h.toFixed(0)+",100%,62%)"; c.fillRect(-25+i*3.9,4.6,3.1,1.3); }   // LED strip
    c.fillStyle="#fff"; c.font="bold 4.4px 'IBM Plex Mono',monospace"; label(c,"WAXWING",-10.3,2.6,dir);
    c.fillStyle="#141418"; rrect(c,15,-14,6.5,11,1); c.fill(); rrect(c,22,-11,6.5,8,1); c.fill();          // speaker stacks
    c.strokeStyle="#4a4a52"; c.lineWidth=.8; [[18.25,-11],[18.25,-6.2],[25.25,-7.6]].forEach(function(p){ var pu=1+0.15*Math.max(0,Math.sin(now/120)); c.beginPath(); c.arc(p[0],p[1],1.9*pu,0,7); c.stroke(); });
    c.fillStyle="#1d1d22"; c.fillRect(1,-6,11,3);                                                           // DJ booth
    c.fillStyle="#E4007C"; c.fillRect(1.5,-6.6,10,0.7);
    var arm=Math.sin(now/240)*1.4; c.strokeStyle="#f0d2c0"; c.lineWidth=.9; c.beginPath(); c.moveTo(6.5,-9); c.lineTo(6.5,-6); c.moveTo(6.5,-8.4); c.lineTo(4,-11.5+arm); c.moveTo(6.5,-8.4); c.lineTo(9,-11.5-arm); c.stroke();
    c.fillStyle="#f0d2c0"; c.beginPath(); c.arc(6.5,-10.2,1.2,0,7); c.fill();                               // a dancer with arms up
    [-17,18].forEach(function(wx){ c.fillStyle="#0a0a0c"; c.beginPath(); c.arc(wx,8,3.6,0,7); c.fill(); c.strokeStyle="#777"; c.lineWidth=.6; c.stroke();
      var sp=now/90; for(var k=0;k<3;k++){ var aa=sp+k*2.094; c.beginPath(); c.moveTo(wx,8); c.lineTo(wx+Math.cos(aa)*3,8+Math.sin(aa)*3); c.stroke(); } });   // wheels still turning
    featherWing(c,now,0,false);                                                                             // near wing
    c.restore(); }
  // ---- now and then a title rises out of the stars and recedes into deep space ----
  var title=null, titleAt=Date.now()+40000+Math.random()*30000;
  function showTitle(at){ titleAt=at||0; }
  window.__ssSchwarz=function(){ titleAt=0; return "Look at the globe."; };
  function drawTitle(now,W,dpr){
    if(reduce) return;
    if(!title){ if(now<titleAt||!visible||(ufo&&!ufo.cs)) return; title={t0:now}; }
    var D=11000, k=(now-title.t0)/D;
    if(k>=1){ title=null; titleAt=now+140000+Math.random()*120000; return; }
    // Star Wars perspective crawl — text scrolls upward and recedes into the distance
    // horizon point: upper centre of the globe face
    var R=W/2*0.9*Z, cx=W/2, cy=W/2;
    var hx=cx, hy=cy-R*0.55; // vanishing point (behind top of globe)
    var c=ctx;
    var LINES=["MAY THE","SCHWARZ","BE WITH","YOU"];
    var fade=k<0.06?k/0.06:k>0.78?Math.max(0,(1-k)/0.22):1;
    c.save(); c.globalAlpha=fade; c.globalCompositeOperation="lighter";
    // each line is placed at a different "depth" — further lines are smaller and closer to horizon
    // scroll offset: k drives lines upward (from bottom toward horizon)
    var lineH=W*0.18; // base line height at "near" position
    for(var li=0;li<LINES.length;li++){
      // position along crawl: near=1 (big, bottom), far=0 (small, horizon)
      // as k goes 0→1 each line travels from near to far
      var lineK=1-(k*1.6 + li*0.22); // stagger lines
      if(lineK<0.01||lineK>1.08) continue;
      lineK=Math.max(0.01,Math.min(1,lineK));
      // perspective: at lineK=1 → screen y = bottom of globe; lineK→0 → y = horizon
      var sy=hy+(cy+R*0.9-hy)*lineK*lineK; // quadratic: fast near, slow far
      var sc=lineK*lineK*0.9; // scale shrinks with distance
      if(sc<0.015) continue;
      var fs=Math.round(W*0.13*sc);
      if(fs<4) continue;
      c.font="600 "+fs+"px 'Ballet Mecanique','Bodoni Moda',Didot,Georgia,serif";
      try{ c.letterSpacing=Math.round(fs*0.12)+"px"; }catch(e){}
      c.textAlign="center"; c.textBaseline="middle";
      // depth alpha (further = slightly more transparent)
      var da=0.5+0.5*lineK;
      // glow layers
      c.strokeStyle="rgba(228,0,124,"+(0.14*da).toFixed(3)+")"; c.lineWidth=fs*0.28; c.lineJoin="round"; c.strokeText(LINES[li],hx,sy);
      c.strokeStyle="rgba(228,0,124,"+(0.3*da).toFixed(3)+")"; c.lineWidth=fs*0.14; c.strokeText(LINES[li],hx,sy);
      c.strokeStyle="rgba(255,80,160,"+(0.9*da).toFixed(3)+")"; c.lineWidth=fs*0.055; c.strokeText(LINES[li],hx,sy);
      c.strokeStyle="rgba(255,220,240,"+(0.75*da).toFixed(3)+")"; c.lineWidth=1.2*dpr; c.strokeText(LINES[li],hx,sy);
      c.fillStyle="rgba(228,0,124,"+(0.12*da).toFixed(3)+")"; c.fillText(LINES[li],hx,sy);
    }
    c.restore(); }
  function drawUfo(now,W,dpr){
    if(reduce) return;
    if(!ufo){ if(now<ufoNext||!visible) return;
      var cand=[]; for(var i=0;i<pinXY.length;i++){ var pp=pinXY[i]; if(pp&&(P[i].l.length||P[i].w.length)&&pp[1]*dpr>W*0.28&&pp[0]*dpr>W*0.12&&pp[0]*dpr<W*0.88) cand.push(i); }
      if(!cand.length){ ufoNext=now+4000; return; }
      var idx=cand[Math.floor(Math.random()*cand.length)], from=Math.random()<0.5?-1:1;
      ufo={i:idx,t0:now,from:from,sx:from<0?-50*dpr:W+50*dpr,sy:W*0.12,x:0,y:0,tx:0,ty:0,chase:forceChase||Math.random()<0.1}; forceChase=false; parts=[]; }
    var u=ufo, t=now-u.t0, tp=pinXY[u.i];
    if(tp){ u.tx=u.tx?u.tx+(tp[0]*dpr-u.tx)*0.25:tp[0]*dpr; u.ty=u.ty?u.ty+(tp[1]*dpr-u.ty)*0.25:tp[1]*dpr; }
    var FLY=2000, IN=500, LIFT=2600, ABS=450, OUT=500, LEAVE=1700, T1=FLY, T2=T1+IN, T3=T2+LIFT, T4=T3+ABS, T5=T4+OUT, T6=T5+LEAVE;
    if(!u.tx){ ufo=null; ufoNext=now+4000; return; }
    var hx=u.tx, hy=Math.max(34*dpr,u.ty-92*dpr), bob=Math.sin(now/300)*2.2*dpr, tilt=0, light=0, s=dpr*1.15;
    if(u.chase&&(u.cs||t>T2+LIFT*0.45)){
      if(!u.cs){ u.cs=now; u.ux0=u.x; u.uy0=u.y; var lk0=Math.min(1,(t-T2)/LIFT); u.vy0=u.ty-6*dpr-(u.ty-6*dpr-(u.y+5*dpr)-6*dpr)*ease(lk0); }
      var ct=now-u.cs, dir=-u.from;
      // beam snaps off, the violin floats back down to its city
      var ba=1-easeOut(ct/280); if(ba>0) beam(ctx,u.ux0,u.uy0+5*dpr,u.ty,7*dpr,24*dpr,ba,dpr,now);
      var fk=Math.min(1,ct/900), vy=u.vy0+(u.ty-6*dpr-u.vy0)*ease(fk);
      if(ct<1500){ ctx.save(); ctx.globalAlpha=ct<900?1:Math.max(0,1-(ct-900)/600); violin(ctx,u.tx,vy,dpr*(26+8*fk),Math.sin(ct/160)*0.3*(1-fk),0.8); ctx.restore(); }
      if(ct>850&&ct<1700){ var gk=(ct-850)/850, gr2=ctx.createRadialGradient(u.tx,u.ty,0,u.tx,u.ty,(10+30*gk)*dpr);
        gr2.addColorStop(0,"rgba(255,220,150,"+(0.7*(1-gk)).toFixed(3)+")"); gr2.addColorStop(1,"rgba(255,220,150,0)"); ctx.fillStyle=gr2; ctx.beginPath(); ctx.arc(u.tx,u.ty,(10+30*gk)*dpr,0,7); ctx.fill(); }
      // the UFO bolts, wobbling
      var fl=easeIn(Math.max(0,(ct-200)/2300)), ux=u.ux0+dir*(W*1.3)*fl, uy=u.uy0-(u.uy0+70*dpr)*fl*0.55+Math.sin(ct/45)*2.5*dpr*Math.min(1,ct/300);
      if(fl<1) saucer(ctx,ux,uy,s,now,dir*0.45*Math.min(1,ct/300),0);
      // the two ships come in from behind and chase it off the screen
      var k1=Math.max(0,(ct-150)/4800), k2=Math.max(0,(ct-650)/5200), x0=dir>0?-110*dpr:W+110*dpr, span=W+260*dpr;
      if(k1>0&&k1<1) starship(ctx,x0+dir*span*(0.35*k1+0.65*ease(k1)),Math.max(30*dpr,u.uy0-16*dpr)+Math.sin(ct/420)*3*dpr,dpr*1.35,dir,now);
      if(k2>0&&k2<1) shuttle(ctx,x0+dir*span*(0.35*k2+0.65*ease(k2)),Math.max(80*dpr,u.uy0+30*dpr)+Math.sin(ct/480+1)*4*dpr,dpr*1.45,dir,now);
      if(ct>6000){ ufo=null; parts=[]; ufoNext=now+30000+Math.random()*30000; showTitle(now+600); }
      return; }
    if(t<T1){ var k=ease(t/FLY); u.x=u.sx+(hx-u.sx)*k; u.y=u.sy+(hy-u.sy)*k-Math.sin(k*Math.PI)*24*dpr; tilt=-u.from*0.22*Math.sin(k*Math.PI); }
    else if(t<T5){ u.x+=(hx-u.x)*0.2; u.y+=(hy-u.y)*0.2;
      var bIn=easeOut((t-T1)/IN), bOut=1-easeIn((t-T4)/OUT), reach=t<T4?bIn:bOut, a=t<T4?bIn:bOut;
      var y0=u.y+5*dpr, y1=y0+(u.ty-y0)*reach; light=a;
      // ground glow at the city
      var gg=ctx.createRadialGradient(u.tx,u.ty,0,u.tx,u.ty,30*dpr); gg.addColorStop(0,"rgba(200,255,235,"+(0.45*a).toFixed(3)+")"); gg.addColorStop(1,"rgba(200,255,235,0)");
      ctx.fillStyle=gg; ctx.beginPath(); ctx.ellipse(u.tx,u.ty,30*dpr,10*dpr,0,0,7); ctx.fill();
      beam(ctx,u.x,y0,y1,7*dpr,24*dpr,a,dpr,now);
      // sparkles rising in the beam
      if(t<T4&&Math.random()<0.6) parts.push({x:(Math.random()-.5)*36*dpr,y:u.ty,v:(0.8+Math.random()*1.4)*dpr,l:1});
      ctx.save(); ctx.globalCompositeOperation="lighter";
      parts.forEach(function(q){ q.y-=q.v*2.2; q.x*=0.985; q.l-=0.012; var f=(q.y-y0)/Math.max(1,u.ty-y0);
        if(q.y>y0&&q.l>0){ ctx.fillStyle="rgba(235,255,245,"+(q.l*0.8*a).toFixed(3)+")"; ctx.beginPath(); ctx.arc(u.x+q.x*Math.max(0.25,f),q.y,1.3*dpr,0,7); ctx.fill(); } });
      parts=parts.filter(function(q){ return q.l>0&&q.y>y0; }); ctx.restore();
      // the violin floats up: slow lift-off, gentle sway, shrinking into the ship
      if(t>T2&&t<T3+ABS*0.6){ var lk=Math.min(1,(t-T2)/LIFT), e=ease(lk), vy=u.ty-6*dpr-(u.ty-6*dpr-y0-6*dpr)*e;
        var sway=Math.sin((t-T2)/420)*0.35*(1-e)+Math.sin((t-T2)/170)*0.05, hgt=dpr*(34-18*e), fade=t>T3?1-(t-T3)/(ABS*0.6):1;
        ctx.save(); ctx.globalAlpha=Math.max(0,fade); violin(ctx,u.x+Math.sin((t-T2)/600)*4*dpr*(1-e),vy,hgt,sway,0.6+0.4*Math.sin(now/200)); ctx.restore(); }
      // absorb flash
      if(t>T3&&t<T4+200){ var fk=(t-T3)/(ABS+200), fr=(6+40*fk)*dpr; var fl=ctx.createRadialGradient(u.x,u.y+4*dpr,0,u.x,u.y+4*dpr,fr);
        fl.addColorStop(0,"rgba(255,255,255,"+(0.9*(1-fk)).toFixed(3)+")"); fl.addColorStop(1,"rgba(228,0,124,0)"); ctx.save(); ctx.globalCompositeOperation="lighter"; ctx.fillStyle=fl; ctx.beginPath(); ctx.arc(u.x,u.y+4*dpr,fr,0,7); ctx.fill(); ctx.restore(); }
    } else if(t<T6){ var k2=easeIn((t-T5)/LEAVE); if(!u.lx){ u.lx=u.x; u.ly=u.y; }
      u.x=u.lx-u.from*(W*0.9)*k2; u.y=u.ly-(u.ly+40*dpr)*k2*0.9; tilt=u.from*0.35*Math.min(1,k2*3); }
    else { ufo=null; parts=[]; ufoNext=now+22000+Math.random()*26000; return; }
    // wobble on click
    var wobT=now-ufoWobble, wobA=(wobT<600&&ufoWobble>0)?Math.sin(wobT/40)*0.28*Math.max(0,1-wobT/600):0;
    saucer(ctx,u.x+Math.sin(wobT/22)*wobA*20*dpr,u.y+bob,s,now,tilt+wobA,light);
    // "3 clicks" hint message
    if(ufoHint>now){ var ha=Math.min(1,(ufoHint-now)/400,(now-(ufoHint-5000))/300);
      ctx.save(); ctx.globalAlpha=Math.max(0,ha);
      ctx.font="bold "+(10*dpr)+"px 'IBM Plex Mono',monospace"; ctx.textAlign="center";
      var htxt="Your violin was beamed aboard. Find it in the arcade.";
      var hw=ctx.measureText(htxt).width+20*dpr;
      ctx.fillStyle="rgba(0,0,0,.72)"; var hx2=Math.max(hw/2+6*dpr,Math.min(W-hw/2-6*dpr,u.x)), hy2=u.y-52*dpr;
      ctx.beginPath(); ctx.roundRect(hx2-hw/2,hy2-14*dpr,hw,20*dpr,6*dpr); ctx.fill();
      ctx.fillStyle="#ffb347"; ctx.fillText(htxt,hx2,hy2+1*dpr); ctx.restore(); }
  }
  // ---- disco easter egg, "after midnight" edition (14 Nov 2026): 7 globe clicks unlock, 10 clicks or "Lights on" leave ----
  // An 80s neon sunset (striped sun, skyline, palms, neon grid floor) under a mirror ball, a pulp-paperback title card,
  // and mirror-ball light spots that sweep the whole page. It ends with a sunrise after 90 s.
  var discoClicks=0, discoMode=false, discoStart=0, dz={el:null,btn:null,lights:null,ac:null,cache:null,scan:null,lt:0,go:0};
  var DZC=["#ff2a95","#00e5ff","#ff8c3a","#ffe66b","#b45cff","#ffffff","#ff5fb8"];
  var DISCO_TILES=[];
  (function(){ var NR=16; for(var ri=0;ri<NR;ri++){ var ph=((ri+0.5)/NR-0.5)*Math.PI, nt=Math.max(4,Math.round(Math.cos(ph)*28));
    for(var ti=0;ti<nt;ti++) DISCO_TILES.push({th:(ti+0.5)/nt*Math.PI*2,ph:ph,nt:nt,ci:(ri*5+ti*3)%DZC.length,phase:ri*0.4+ti*0.7}); } })();
  var DZSPK=[]; (function(){ var s=11; function r(){ s=(s*16807)%2147483647; return s/2147483647; } for(var i=0;i<46;i++) DZSPK.push([r()*6.283,0.18+0.62*r(),1+3*r(),Math.floor(r()*DZC.length),r()*6.283]); })();
  function dzSkyline(W){
    var oc=document.createElement("canvas"); oc.width=W; oc.height=Math.round(W*0.2); var c=oc.getContext("2d"), H=oc.height, s=23;
    function r(){ s=(s*16807)%2147483647; return s/2147483647; }
    var WIN=["rgba(255,210,122,.8)","rgba(0,229,255,.75)","rgba(255,42,149,.8)"];
    for(var layer=0;layer<2;layer++){ var x=-W*0.02;
      while(x<W*1.02){ var bw=W*(0.022+0.04*r()), d=Math.min(1,Math.abs(x+bw/2-W/2)/(W*0.3)), bh=W*(0.02+0.1*r()*r()+0.03*r())*(0.35+0.65*d)*(layer?0.8:1.2);
        c.fillStyle=layer?"#0d0420":"#2c0b4a"; c.fillRect(x,H-bh,bw-(layer?0:W*0.003),bh);
        if(r()<0.25) c.fillRect(x+bw*0.45,H-bh-W*0.02,Math.max(1,W*0.002),W*0.02);
        if(layer){
          for(var wy=H-bh+W*0.01;wy<H-W*0.006;wy+=W*0.011) for(var wx=x+W*0.005;wx<x+bw-W*0.008;wx+=W*0.009) if(r()<0.22){ c.fillStyle=WIN[Math.floor(r()*3)]; c.fillRect(wx,wy,W*0.0035,W*0.005); }
          if(r()<0.2){ c.fillStyle="rgba(255,42,149,.95)"; c.fillRect(x,H-bh,bw,Math.max(1,W*0.0018)); }
        }
        x+=bw; } }
    return oc; }
  function dzPalm(c,x,y,h,lean,sw){
    var tx=x+lean*h+sw*h*0.18, ty=y-h, w0=h*0.034, w1=h*0.014, mx=x+lean*h*0.25, my=y-h*0.55;
    c.fillStyle=c.strokeStyle="#06010d"; c.lineCap="round";
    c.beginPath(); c.moveTo(x-w0,y); c.quadraticCurveTo(mx-w0,my,tx-w1,ty); c.lineTo(tx+w1,ty); c.quadraticCurveTo(mx+w0,my,x+w0,y); c.closePath(); c.fill();
    for(var k=0;k<9;k++){
      var a=-Math.PI/2+(k-4)*0.42+sw*0.5+Math.sin(k*1.7)*0.08, L=h*(0.34+0.07*Math.sin(k*2.3)), ca=Math.abs(Math.cos(a));
      var ex=tx+Math.cos(a)*L, ey=ty+Math.sin(a)*L*0.5+L*(0.12+0.5*ca), qx=tx+Math.cos(a)*L*0.55, qy=ty+Math.sin(a)*L*0.6-L*0.1;
      c.lineWidth=Math.max(1,h*0.012); c.beginPath(); c.moveTo(tx,ty); c.quadraticCurveTo(qx,qy,ex,ey); c.stroke();
      c.lineWidth=Math.max(1,h*0.0065);
      for(var t=0.12;t<1;t+=0.065){ var it=1-t, px=it*it*tx+2*it*t*qx+t*t*ex, py=it*it*ty+2*it*t*qy+t*t*ey,
          dx=2*it*(qx-tx)+2*t*(ex-qx), dy=2*it*(qy-ty)+2*t*(ey-qy), dl=Math.sqrt(dx*dx+dy*dy)||1, ux=dx/dl, uy=dy/dl, ll=h*0.08*(1-t*0.6);
        c.beginPath(); c.moveTo(px,py); c.lineTo(px-uy*ll*0.8+ux*ll*0.35,py+ux*ll*0.8+uy*ll*0.35+ll*0.45);
        c.moveTo(px,py); c.lineTo(px+uy*ll*0.8+ux*ll*0.35,py-ux*ll*0.8+uy*ll*0.35+ll*0.45); c.stroke(); }
    }
    c.beginPath(); c.arc(tx-h*0.013,ty+h*0.016,h*0.016,0,7); c.arc(tx+h*0.014,ty+h*0.02,h*0.015,0,7); c.fill(); }
  function dzNeon(c,txt,x,y,fs,font,col,glow,on){
    c.save(); c.font=font; c.textAlign="center"; c.textBaseline="middle"; c.lineJoin="round";
    if(on<0.15){ c.strokeStyle="rgba(120,40,90,.4)"; c.lineWidth=Math.max(1,fs*0.025); c.strokeText(txt,x,y); c.restore(); return; }
    c.globalCompositeOperation="lighter";
    c.strokeStyle=glow+(0.09*on).toFixed(3)+")"; c.lineWidth=fs*0.3; c.strokeText(txt,x,y);
    c.strokeStyle=glow+(0.2*on).toFixed(3)+")"; c.lineWidth=fs*0.13; c.strokeText(txt,x,y);
    c.strokeStyle=glow+(0.75*on).toFixed(3)+")"; c.lineWidth=fs*0.05; c.strokeText(txt,x,y);
    c.globalAlpha=on; c.strokeStyle=col; c.lineWidth=Math.max(1,fs*0.018); c.strokeText(txt,x,y);
    c.restore(); }
  function drawDisco(now,W,dpr){
    if(!discoMode) return;
    var age=(now-discoStart)/1000; if(age>90){ discoOff(); return; }
    var T=reduce?2:age, c=ctx, cx=W/2, HZ=W*0.64;
    var rl=(radio&&radio.level)?radio.level():0, bp=((T*1000)/(60000/116))%1, bt=Math.max(rl,reduce?0:Math.exp(-bp*7)*0.55);
    var rise=Math.max(0,Math.min(1,(age-83)/5)), re=rise*rise*(3-2*rise), fo=Math.max(0,Math.min(1,(age-88.5)/1.5));
    var dt=dz.lt?Math.min(0.1,(now-dz.lt)/1000):0; dz.lt=now; if(!reduce) dz.go=(dz.go+dt*(0.45+1.1*bt))%1;
    if(!dz.cache||dz.cache.W!==W) dz.cache={W:W,sky:dzSkyline(W)};
    c.save();
    // sky and stars
    var sky=c.createLinearGradient(0,0,0,HZ); sky.addColorStop(0,"#0a0322"); sky.addColorStop(0.42,"#2e0a55"); sky.addColorStop(0.78,"#a3176f"); sky.addColorStop(1,"#ff7148");
    c.fillStyle=sky; c.fillRect(0,0,W,HZ+1);
    for(var s=0;s<90;s++){ var st=STARS[s]; if(st[1]>0.55) continue; var tw=reduce?1:0.55+0.45*Math.sin(now/700+st[3]*30); c.fillStyle="rgba(255,235,255,"+(st[2]*tw*(1-re)).toFixed(3)+")"; c.fillRect(st[0]*W,st[1]*HZ,1.3*dpr,1.3*dpr); }
    // the striped sun
    var SR=W*0.25*(1+0.02*bt), sy0=HZ-W*0.03-re*W*0.3;
    var sg=c.createRadialGradient(cx,sy0,SR*0.7,cx,sy0,SR*2.1); sg.addColorStop(0,"rgba(255,90,120,"+(0.4+0.3*bt).toFixed(3)+")"); sg.addColorStop(1,"rgba(255,60,140,0)"); c.fillStyle=sg; c.fillRect(0,0,W,HZ);
    c.save(); c.beginPath(); c.rect(0,0,W,HZ); c.clip();
    var sun=c.createLinearGradient(0,sy0-SR,0,sy0+SR*0.5); sun.addColorStop(0,"#fff27a"); sun.addColorStop(0.45,"#ffae42"); sun.addColorStop(1,"#ff2a7a");
    c.fillStyle=sun; c.beginPath(); c.arc(cx,sy0,SR,0,7); c.fill();
    c.fillStyle=sky; var sl=(T*0.35)%1;
    for(var k=0;k<8;k++){ var f=(k+sl)/8, yy=sy0-SR*0.6+f*SR*0.72, hh=SR*(0.008+0.055*f); c.fillRect(cx-SR-2,yy,SR*2+4,hh); }
    c.restore();
    // skyline, then the sea with its neon grid
    var sk=dz.cache.sky; c.drawImage(sk,0,HZ-sk.height+1);
    var fl=c.createLinearGradient(0,HZ,0,W); fl.addColorStop(0,"#2a0640"); fl.addColorStop(1,"#05000c"); c.fillStyle=fl; c.fillRect(0,HZ,W,W-HZ);
    c.globalCompositeOperation="lighter";
    for(var n=0;n<14;n++){ var gt=(n+dz.go)/14, gy=HZ+(W-HZ)*gt*gt, ga=Math.min(1,gt*2.2);
      c.strokeStyle="rgba(255,42,149,"+(0.16*ga).toFixed(3)+")"; c.lineWidth=4*dpr; c.beginPath(); c.moveTo(0,gy); c.lineTo(W,gy); c.stroke();
      c.strokeStyle="rgba(255,120,200,"+(0.7*ga).toFixed(3)+")"; c.lineWidth=1.1*dpr; c.beginPath(); c.moveTo(0,gy); c.lineTo(W,gy); c.stroke(); }
    for(var j=-14;j<=14;j++){ var x0=cx+j*W*0.006, xb=cx+j*W*0.085;
      c.strokeStyle="rgba(0,229,255,.1)"; c.lineWidth=4*dpr; c.beginPath(); c.moveTo(x0,HZ); c.lineTo(xb,W); c.stroke();
      c.strokeStyle="rgba(120,240,255,.5)"; c.lineWidth=1*dpr; c.beginPath(); c.moveTo(x0,HZ); c.lineTo(xb,W); c.stroke(); }
    c.globalCompositeOperation="source-over";
    var hf=c.createLinearGradient(0,HZ,0,HZ+W*0.09); hf.addColorStop(0,"rgba(42,6,64,.95)"); hf.addColorStop(1,"rgba(42,6,64,0)"); c.fillStyle=hf; c.fillRect(0,HZ,W,W*0.09);
    c.globalCompositeOperation="lighter";
    for(var i=0;i<11;i++){ var ry=HZ+W*0.005+Math.pow(i+1,1.35)*W*0.009, rw=SR*(1.05-i*0.08)*(0.85+0.15*Math.sin(now/260+i*1.9)); c.fillStyle="rgba(255,120,90,"+(0.34*(1-i/11)).toFixed(3)+")"; c.fillRect(cx-rw,ry,rw*2,Math.max(1,W*0.0035)); }
    c.fillStyle="rgba(255,190,210,.7)"; c.fillRect(0,HZ-0.5*dpr,W,1.2*dpr);
    c.globalCompositeOperation="source-over";
    // palms
    var sw=reduce?0:Math.sin(T*0.9)*0.05+bt*0.03;
    dzPalm(c,W*0.84,W*1.01,W*0.33,-0.12,-sw*0.8);
    dzPalm(c,W*0.1,W*1.03,W*0.6,0.17,sw);
    dzPalm(c,W*0.95,W*1.03,W*0.5,-0.22,-sw);
    // the mirror ball: chain, light rays, spots, tiles
    var by=W*0.26-re*W*0.4, RB=W*0.15, spin=T*0.6;
    c.strokeStyle="rgba(220,220,235,.55)"; c.lineWidth=1.2*dpr; c.setLineDash([3*dpr,2*dpr]); c.beginPath(); c.moveTo(cx,0); c.lineTo(cx,by-RB); c.stroke(); c.setLineDash([]);
    c.globalCompositeOperation="lighter";
    var RC=["255,42,149","0,229,255","255,140,58","180,92,255"];
    for(var b=0;b<12;b++){ var ba=spin*0.8+b*0.5236, L2=W*0.9, hw=0.022+0.01*Math.sin(now/500+b), pw=reduce?0.6:0.25+0.75*Math.pow(Math.max(0,Math.sin(now/650+b*1.3)),2);
      var rg=c.createLinearGradient(cx,by,cx+Math.cos(ba)*L2,by+Math.sin(ba)*L2); rg.addColorStop(0,"rgba("+RC[b%4]+","+((0.1+0.22*bt)*pw).toFixed(3)+")"); rg.addColorStop(1,"rgba("+RC[b%4]+",0)");
      c.fillStyle=rg; c.beginPath(); c.moveTo(cx,by); c.lineTo(cx+Math.cos(ba-hw)*L2,by+Math.sin(ba-hw)*L2); c.lineTo(cx+Math.cos(ba+hw)*L2,by+Math.sin(ba+hw)*L2); c.closePath(); c.fill(); }
    for(var q=0;q<DZSPK.length;q++){ var p=DZSPK[q], aa=p[0]+spin*0.9, rr=p[1]*W, px=cx+Math.cos(aa)*rr, py=by+Math.sin(aa)*rr*0.75+rr*0.15;
      if(px<0||px>W||py<0||py>W) continue; var fa=reduce?0.6:0.45+0.55*Math.max(0,Math.sin(now/300+p[4]));
      c.fillStyle=DZC[p[3]]; c.globalAlpha=0.55*fa; c.beginPath(); c.ellipse(px,py,p[2]*dpr*1.4,p[2]*dpr,aa,0,7); c.fill(); }
    c.globalAlpha=1; c.globalCompositeOperation="source-over";
    var bg=c.createRadialGradient(cx-RB*0.3,by-RB*0.3,RB*0.05,cx,by,RB); bg.addColorStop(0,"#5a5a70"); bg.addColorStop(0.55,"#1b1530"); bg.addColorStop(1,"#07040e");
    c.fillStyle=bg; c.beginPath(); c.arc(cx,by,RB,0,7); c.fill();
    var ls=reduce?1:now/900, lx=Math.cos(ls)*0.6, lv=-0.25+Math.sin(ls*1.3)*0.3, lz=0.75;
    c.save(); c.beginPath(); c.arc(cx,by,RB,0,7); c.clip();
    for(var i2=0;i2<DISCO_TILES.length;i2++){ var tl=DISCO_TILES[i2], th=tl.th+spin, ph=tl.ph, nx=Math.cos(ph)*Math.cos(th), ny=Math.cos(ph)*Math.sin(th), nz=Math.sin(ph);
      if(ny<0.02) continue;
      var tw2=RB*(6.283/tl.nt)*ny*0.86, th2=RB*(3.1416/16)*Math.cos(ph)*0.86; if(tw2<0.8*dpr||th2<0.8*dpr) continue;
      var sx=cx+nx*RB, sy=by-nz*RB, dot=nx*lx+ny*lz+nz*lv, fl2=Math.pow(Math.max(0,dot),5)*(reduce?1:0.75+0.25*Math.sin(now/110+tl.phase));
      c.fillStyle="rgba(160,160,190,"+(0.16+0.24*ny).toFixed(3)+")"; c.fillRect(sx-tw2/2,sy-th2/2,tw2,th2);
      c.globalAlpha=Math.min(1,0.1+fl2*(1+bt)); c.fillStyle=fl2>0.5?"#ffffff":DZC[tl.ci]; c.fillRect(sx-tw2/2,sy-th2/2,tw2,th2); c.globalAlpha=1; }
    var warm=c.createLinearGradient(0,by-RB,0,by+RB); warm.addColorStop(0,"rgba(80,40,170,.18)"); warm.addColorStop(1,"rgba(255,120,80,.3)");
    c.globalCompositeOperation="lighter"; c.fillStyle=warm; c.fillRect(cx-RB,by-RB,RB*2,RB*2); c.globalCompositeOperation="source-over";
    c.restore();
    var hg=c.createRadialGradient(cx-RB*0.32,by-RB*0.35,0,cx-RB*0.32,by-RB*0.35,RB*0.45); hg.addColorStop(0,"rgba(255,255,255,.65)"); hg.addColorStop(1,"rgba(255,255,255,0)");
    c.fillStyle=hg; c.beginPath(); c.arc(cx,by,RB,0,7); c.fill();
    c.strokeStyle="rgba(255,120,200,.5)"; c.lineWidth=1.2*dpr; c.beginPath(); c.arc(cx,by,RB,0,7); c.stroke();
    if(!reduce){ c.globalCompositeOperation="lighter"; c.strokeStyle="rgba(255,255,255,.85)"; c.lineWidth=1.3*dpr;
      for(var gq=0;gq<3;gq++){ var gA=now/1300+gq*2.1, gx=cx+Math.cos(gA*1.7)*RB*0.6, gy2=by+Math.sin(gA*1.3)*RB*0.5, gk=Math.max(0,Math.sin(now/240+gq*2));
        if(gk>0.6){ var gl=RB*0.5*(gk-0.6)/0.4; c.beginPath(); c.moveTo(gx-gl,gy2); c.lineTo(gx+gl,gy2); c.moveTo(gx,gy2-gl); c.lineTo(gx,gy2+gl); c.stroke(); } }
      c.globalCompositeOperation="source-over"; }
    // the neon sign: his name, and the count
    var on=1; if(!reduce){ if(age<1.4) on=Math.random()<0.45+age*0.35?1:0.05; else if(Math.random()<0.006) on=0.3; }
    var fs=W*0.105;
    dzNeon(c,"Seth Schwarz",cx,W*0.835,fs,fs.toFixed(1)+"px 'Ballet Mecanique','Bodoni Moda',serif","#ffe3f2","rgba(255,42,149,",on*(1-re));
    var fm=Math.round(W*0.03), on2=(age<1.9&&!reduce)?(Math.random()<0.6?1:0.05):1;
    c.save(); try{ c.letterSpacing=Math.round(W*0.006)+"px"; }catch(e){}
    dzNeon(c,P.length+" CITIES · AFTER MIDNIGHT",cx,W*0.915,fm,"500 "+fm+"px 'IBM Plex Mono',monospace","#e6fdff","rgba(0,229,255,",on2*(1-re));
    c.restore();
    // VHS scanlines, the sunrise, and a soft edge into the page
    if(!dz.scan||dz.scan.W!==W){ var pc=document.createElement("canvas"), lh=Math.max(1,Math.round(dpr)); pc.width=4; pc.height=lh*3; var pcx=pc.getContext("2d"); pcx.fillStyle="rgba(0,0,0,.2)"; pcx.fillRect(0,0,4,lh); dz.scan={W:W,p:c.createPattern(pc,"repeat")}; }
    c.fillStyle=dz.scan.p; c.fillRect(0,0,W,W);
    if(re>0){ var mg=c.createLinearGradient(0,0,0,W); mg.addColorStop(0,"rgba(255,236,190,"+(re*0.7).toFixed(3)+")"); mg.addColorStop(0.64,"rgba(255,170,120,"+(re*0.45).toFixed(3)+")"); mg.addColorStop(1,"rgba(120,60,90,"+(re*0.2).toFixed(3)+")"); c.fillStyle=mg; c.fillRect(0,0,W,W); }
    c.globalCompositeOperation="destination-in";
    var e1=c.createLinearGradient(0,0,W,0); e1.addColorStop(0,"rgba(0,0,0,0)"); e1.addColorStop(0.07,"rgba(0,0,0,1)"); e1.addColorStop(0.93,"rgba(0,0,0,1)"); e1.addColorStop(1,"rgba(0,0,0,0)");
    c.fillStyle=e1; c.fillRect(0,0,W,W);
    var e2=c.createLinearGradient(0,0,0,W), ea=(1-fo).toFixed(3); e2.addColorStop(0,"rgba(0,0,0,0)"); e2.addColorStop(0.06,"rgba(0,0,0,"+ea+")"); e2.addColorStop(0.9,"rgba(0,0,0,"+ea+")"); e2.addColorStop(1,"rgba(0,0,0,0)");
    c.fillStyle=e2; c.fillRect(0,0,W,W);
    c.restore();
  }
  function dzCSS(){ if(document.getElementById("dzStyle")) return; var st=document.createElement("style"); st.id="dzStyle"; st.textContent=[
    ".dz-card{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:3;filter:drop-shadow(.5em .6em 0 #1b0d05) drop-shadow(0 1.2em 2.4em rgba(0,0,0,.55));animation:dzOut .7s ease-in 3.6s forwards}",
    ".dz-paper{width:66%;padding:1.3em 1.5em 1.2em;transform:rotate(-4deg);color:#1b0d05;text-align:left;background:radial-gradient(circle at 25% 15%,rgba(255,255,255,.45),transparent 55%),radial-gradient(rgba(140,70,10,.25) 1px,transparent 1.5px) 0 0/.42em .42em,linear-gradient(155deg,#f7e8b8,#ecd290 55%,#d8ad62);clip-path:polygon(0 3%,6% 0,38% 1.2%,71% 0,96% .8%,100% 5%,99% 38%,100% 72%,98.5% 100%,62% 98.6%,27% 100%,3% 98.8%,0 93%,.9% 55%);animation:dzIn .6s cubic-bezier(.18,1.5,.4,1) both}",
    ".dz-kick{display:flex;justify-content:space-between;gap:1em;font:500 max(.62em,9px)/1.2 'IBM Plex Mono',monospace;letter-spacing:.2em;text-transform:uppercase;color:#a3101b;border-bottom:.14em solid #1b0d05;padding-bottom:.5em;margin-bottom:.45em}",
    ".dz-title{display:block;font:italic 900 4.4em/.84 'Bodoni Moda',serif;text-transform:uppercase;color:#d8121f;letter-spacing:-.01em;-webkit-text-stroke:.025em #1b0d05;text-shadow:.045em .045em 0 #ffcf33,.09em .09em 0 #1b0d05}",
    ".dz-sub{display:block;margin-top:.6em;font:italic 400 max(.95em,12px)/1.3 'Bodoni Moda',serif;color:#3b230f}",
    ".dz-off{position:absolute;left:6px;top:6px;z-index:4;font:500 12px/1 'IBM Plex Mono',monospace;letter-spacing:.14em;text-transform:uppercase;padding:10px 12px;color:#ffe3f2;background:rgba(10,0,20,.72);border:1px solid #ff2a95;border-radius:2px;cursor:pointer;box-shadow:0 0 10px rgba(255,42,149,.55),inset 0 0 8px rgba(255,42,149,.35);text-shadow:0 0 6px #ff2a95}",
    ".dz-off:hover,.dz-off:focus-visible{outline:none;border-color:#00e5ff;box-shadow:0 0 12px rgba(0,229,255,.7),inset 0 0 8px rgba(0,229,255,.35);text-shadow:0 0 6px #00e5ff}",
    "#dzLights{position:fixed;inset:0;pointer-events:none;z-index:70;mix-blend-mode:screen;opacity:0;transition:opacity 1s;overflow:hidden}",
    "html.dz-on #dzLights{opacity:.85}",
    "#dzLights i{position:absolute;left:50%;top:36%;width:0;height:0;animation:dzSpin 22s linear infinite;animation-delay:var(--dl)}",
    "#dzLights b{position:absolute;left:var(--r);top:0;width:var(--s);height:calc(var(--s)*.62);margin:calc(var(--s)*-.31) 0 0 calc(var(--s)*-.5);border-radius:50%;background:radial-gradient(closest-side,var(--c),transparent);animation:dzTw 1.6s ease-in-out infinite alternate;animation-delay:var(--dl)}",
    "html.dz-on #nWorld h2{text-shadow:0 0 .12em #ff2a95,0 0 .4em rgba(255,42,149,.8),0 0 .9em rgba(0,229,255,.45)}",
    "@keyframes dzSpin{to{transform:rotate(360deg)}}",
    "@keyframes dzTw{from{opacity:.35}to{opacity:1}}",
    "@keyframes dzIn{from{transform:rotate(-14deg) scale(1.5);opacity:0}to{transform:rotate(-4deg) scale(1);opacity:1}}",
    "@keyframes dzOut{to{opacity:0;transform:translateY(-12%) rotate(3deg)}}",
    "@media (prefers-reduced-motion:reduce){.dz-card,.dz-paper,#dzLights i,#dzLights b{animation:none}}"
  ].join(""); document.head.appendChild(st); }
  function dzLights(){ if(dz.lights) return; var d=document.createElement("div"), h=""; d.id="dzLights"; d.setAttribute("aria-hidden","true");
    for(var i=0;i<DZSPK.length;i++){ var p=DZSPK[i]; h+='<i style="--dl:-'+(p[0]/6.283*22).toFixed(2)+'s"><b style="--r:'+(8+p[1]*62).toFixed(1)+'vmax;--s:'+(10+p[2]*7).toFixed(0)+'px;--c:'+DZC[p[3]]+'"></b></i>'; }
    d.innerHTML=h; document.body.appendChild(d); dz.lights=d; }
  function dzSting(){ try{ var AC=window.AudioContext||window.webkitAudioContext; if(!AC) return; if(!dz.ac) dz.ac=new AC(); var a=dz.ac; if(a.state==="suspended") a.resume();
    var t=a.currentTime+0.03, out=a.createGain(), lp=a.createBiquadFilter();
    out.gain.setValueAtTime(0.0001,t); out.gain.exponentialRampToValueAtTime(0.2,t+0.03); out.gain.exponentialRampToValueAtTime(0.0001,t+2.4); out.connect(a.destination);
    lp.type="lowpass"; lp.Q.value=6; lp.frequency.setValueAtTime(400,t); lp.frequency.exponentialRampToValueAtTime(5200,t+0.35); lp.frequency.exponentialRampToValueAtTime(900,t+2.2); lp.connect(out);
    [110,164.81,196,246.94,261.63].forEach(function(f){ [-9,9].forEach(function(dt){ var o=a.createOscillator(), g=a.createGain(); o.type="sawtooth"; o.frequency.value=f; o.detune.value=dt; g.gain.value=0.07; o.connect(g); g.connect(lp); o.start(t); o.stop(t+2.5); }); });
    var len=Math.round(a.sampleRate*0.32), buf=a.createBuffer(1,len,a.sampleRate), d=buf.getChannelData(0); for(var i=0;i<len;i++) d[i]=(Math.random()*2-1)*(i<len*0.85?1:0)*Math.exp(-i/len*1.2);
    var ns=a.createBufferSource(), bp=a.createBiquadFilter(), ng=a.createGain(); ns.buffer=buf; bp.type="bandpass"; bp.frequency.value=1800; bp.Q.value=0.6; ng.gain.value=0.16; ns.connect(bp); bp.connect(ng); ng.connect(a.destination); ns.start(t);
  }catch(e){} }
  function discoOn(){
    discoMode=true; discoStart=Date.now(); dz.lt=0; dzCSS(); dzLights();
    requestAnimationFrame(function(){ document.documentElement.classList.add("dz-on"); });
    if(dz.el) dz.el.remove();
    var k=document.createElement("div"); k.className="dz-card"; k.setAttribute("role","status");
    k.innerHTML='<div class="dz-paper"><span class="dz-kick"><span>Chapter seven</span><span>'+P.length+' cities</span></span><b class="dz-title">Disco<br>Mode</b><span class="dz-sub">A night story in one room. Three more clicks to go home, or stay till sunrise.</span></div>';
    k.style.fontSize=Math.max(10,Math.min(16,wrap.clientWidth/38)).toFixed(1)+"px";
    wrap.appendChild(k); dz.el=k; setTimeout(function(){ if(dz.el===k){ k.remove(); dz.el=null; } },4600);
    if(!dz.btn){ var b=document.createElement("button"); b.type="button"; b.className="dz-off"; b.textContent="Lights on"; b.addEventListener("click",function(e){ e.stopPropagation(); discoOff(); }); dz.btn=b; }
    wrap.appendChild(dz.btn);
    dzSting(); try{ if(navigator.vibrate) navigator.vibrate([60,30,60,30,120]); }catch(e){}
  }
  function discoOff(){ discoMode=false; discoClicks=0; document.documentElement.classList.remove("dz-on"); if(dz.el){ dz.el.remove(); dz.el=null; } if(dz.btn&&dz.btn.parentNode) dz.btn.remove(); }
  // ---- UFO easter egg click counter ----
  var ufoClicks=0, ufoClickT=0, ufoWobble=0, ufoHint=0;
  function ufoHitTest(ev){ if(!ufo) return false; var r=cv.getBoundingClientRect(), scl=cv.width/r.width;
    var mx=(ev.clientX-r.left)*scl, my=(ev.clientY-r.top)*scl, dpr=window.devicePixelRatio||1;
    var dx=mx-ufo.x, dy=my-(ufo.y+(Math.sin(Date.now()/300)*2.2*dpr));
    return dx*dx+dy*dy < (38*dpr)*(38*dpr); }
  cv.addEventListener("click",function(ev){
    if(!(drag&&drag.moved>=6)){
    if(ufoHitTest(ev)){
      var now=Date.now(); ufoClicks++; ufoWobble=now; ufoClickT=now;
      // 1× click: UFO wackelt + kurzes Alien-Soundchen
      (function(){ try{ var ac=new(window.AudioContext||window.webkitAudioContext)();
        var o=ac.createOscillator(), g=ac.createGain(); o.connect(g); g.connect(ac.destination);
        o.type="sine"; g.gain.setValueAtTime(0.18,ac.currentTime); g.gain.exponentialRampToValueAtTime(0.001,ac.currentTime+0.55);
        var t=ac.currentTime; o.frequency.setValueAtTime(880,t); o.frequency.linearRampToValueAtTime(440,t+0.1);
        o.frequency.linearRampToValueAtTime(1760,t+0.22); o.frequency.linearRampToValueAtTime(660,t+0.55);
        o.start(t); o.stop(t+0.6); setTimeout(function(){ try{ac.close();}catch(e){} },800); }catch(e){} })();
      // 3× clicks: UFO "entführt" den Runner — text message blinkt
      if(ufoClicks===3){ ufoHint=Date.now()+5000;
        try{if(navigator.vibrate) navigator.vibrate([40,20,80]);}catch(e){}
        // trigger chase sequence if not already running
        if(!ufo.cs && ufo){ ufo.chase=true; }
      }
      // 5× clicks: the arcade opens by itself on zone 4 (Violin Chaser)
      if(ufoClicks>=5){ ufoClicks=0;
        try{if(navigator.vibrate) navigator.vibrate([60,30,60,30,180]);}catch(e){}
        // scroll to the arcade and start Violin Chaser directly
        var arcEl=document.getElementById("nArcade"); if(arcEl) arcEl.scrollIntoView({behavior:"smooth",block:"center"});
        setTimeout(function(){
          try{
            var btn=document.querySelector(".ac-game[data-game='2']"); if(btn) btn.click();
            setTimeout(function(){
              try{
                if(window.SS&&SS.arcade){ SS.arcade.cheat(); SS.arcade.cheat(); SS.arcade.cheat(); }
              }catch(e){}
            },800);
          }catch(e){}
        },900);
      }
      return;
    }
    }
    if(!drag||drag.moved<6){
      discoClicks++;
      if(!discoMode&&discoClicks>=7) discoOn();
      else if(discoMode&&discoClicks>=10) discoOff();
    }
  });
  setInterval(function(){ if(discoMode&&Date.now()-discoStart>90000) discoOff(); },3000);

  var pinXY=[];
  // goldrec: start
  // ---- now and then a golden record leaves the Earth, swings round the moon and is gone ----
  // After the Voyager Golden Record of 1977. Drawn in code: no logo, no photograph, none of its music.
  // It lifts off where Voyager did (Cape Canaveral, when that side faces us), turns at the real record's speed (once in 3.6 s)
  // and carries a label of facts. A tap on it leads to the arcade, to The Quest for the Golden Violin.
  // By the Brand Book: motion stays slow, the label is IBM Plex Mono, no pink (on the globe pink belongs to the cities).
  // Gold is the games' colour for what can be caught. Never with reduced motion, never during the disco, the UFO or the title.
  // Source: source/golden-record/record.js · put into the page by source/golden-record/apply.py (safe to run again).
  var GR={first:[75000,30000],again:[200000,120000],OUT:5200,SWING:3000,AWAY:5600,cape:[-80.6,28.5],turn:3600,hit:30,
    label:"1977 · 16⅔ RPM",caught:"THE QUEST FOR THE GOLDEN VIOLIN ↓",go:"nArcade",game:3};
  var rec=null, recNext=Date.now()+GR.first[0]+Math.random()*GR.first[1], recForce=false, recDn=null, recSeen=0;
  window.__ssGoldenRecord=function(){ recForce=true; recNext=0; return "Watch the moon."; };
  window.__ssGoldenRecordState=function(){ return rec?{t:Date.now()-rec.t0,x:rec.x/dpr,y:rec.y/dpr,got:rec.got?1:0,seen:recSeen}:{t:-1,seen:recSeen,wait:Math.max(0,recNext-Date.now())}; };
  function recMoon(W,now){ var R=W/2*0.9*Z, a=(2*Math.PI*now/MOON_PERIOD)%(2*Math.PI), Ro=R*1.5;
    return {x:W/2+Ro*Math.cos(a), y:W/2+Ro*0.22*Math.sin(a), d:Math.sin(a), r:Math.max(2.4*dpr,R*0.075)}; }
  function recFits(m,W){ return m.d>0.3&&m.x>W*0.07&&m.x<W*0.93; }
  function recDisc(c,x,y,r,rot,a){ if(r<0.4||a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y);
    if(r<2.2){ c.fillStyle="#ffd36b"; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.restore(); return; }
    var g=c.createRadialGradient(-r*0.3,-r*0.35,r*0.1,0,0,r); g.addColorStop(0,"#fff3b0"); g.addColorStop(0.55,"#ffd36b"); g.addColorStop(1,"#b0602a");
    c.shadowColor="rgba(255,211,107,.55)"; c.shadowBlur=r*1.1; c.beginPath(); c.arc(0,0,r,0,7); c.fillStyle=g; c.fill(); c.shadowBlur=0;
    c.strokeStyle="rgba(90,42,14,.42)"; c.lineWidth=Math.max(0.5,r*0.05);
    c.beginPath(); c.arc(0,0,r*0.8,0,7); c.stroke(); c.beginPath(); c.arc(0,0,r*0.6,0,7); c.stroke();
    c.rotate(rot); c.fillStyle="rgba(255,255,255,.3)";   // the light on the grooves turns with the record
    c.beginPath(); c.moveTo(0,0); c.arc(0,0,r*0.97,-0.2,0.2); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(0,0); c.arc(0,0,r*0.97,Math.PI-0.14,Math.PI+0.14); c.closePath(); c.fill(); c.rotate(-rot);
    c.beginPath(); c.arc(0,0,r*0.36,0,7); c.fillStyle="#f1ede4"; c.fill();
    c.beginPath(); c.arc(0,0,Math.max(0.6,r*0.075),0,7); c.fillStyle="#000"; c.fill(); c.restore(); }
  function recLabel(c,txt,x,y,a,W,mid,r){ if(a<=0.02) return; c.save(); c.globalAlpha=Math.min(1,a);
    c.font="500 "+(9.5*dpr)+"px 'IBM Plex Mono',ui-monospace,monospace"; var w=c.measureText(txt).width, pad=5*dpr, lx;
    if(mid) lx=Math.max(pad*2,Math.min(W-w-pad*2,x-w/2)); else lx=x+r+pad*3+w>W-pad?x-r-pad*3-w:x+r+pad*3;
    c.fillStyle="rgba(0,0,0,.66)"; c.fillRect(lx-pad,y-10.5*dpr,w+pad*2,15*dpr);
    c.fillStyle=mid?"#fff":"rgba(255,255,255,.72)"; c.fillText(txt,lx,y); c.restore(); }
  function recGo(){ try{ if(GR.game&&window.__ssArcade&&window.__ssArcade.game) window.__ssArcade.game(GR.game); }catch(e){}
    var el=GR.go&&document.getElementById(GR.go); if(el&&el.scrollIntoView){ try{ el.scrollIntoView({behavior:"smooth",block:"start"}); }catch(e){ el.scrollIntoView(); } } }
  function recEnd(now){ rec=null; recNext=now+GR.again[0]+Math.random()*GR.again[1]; }
  cv.addEventListener("pointerdown",function(ev){ recDn={x:ev.clientX,y:ev.clientY}; });
  cv.addEventListener("pointerup",function(ev){ var d0=recDn; recDn=null; if(!rec||rec.got||!d0) return;
    if(Math.abs(ev.clientX-d0.x)+Math.abs(ev.clientY-d0.y)>8) return;
    var b=cv.getBoundingClientRect(), dx=(ev.clientX-b.left)*dpr-rec.x, dy=(ev.clientY-b.top)*dpr-rec.y, h=GR.hit*dpr;
    if(dx*dx+dy*dy<h*h){ var me=rec; rec.got=Date.now(); setTimeout(function(){ sel=-1; if(card) card.hidden=true; },0);
      // the way to the arcade and the end do not wait for a drawn frame: the globe stops drawing once it is out of sight
      setTimeout(function(){ if(rec===me&&!me.went){ me.went=1; recGo(); } },1250); setTimeout(function(){ if(rec===me) recEnd(Date.now()); },1700); } });
  function drawRecord(now,W,dpr){
    if(reduce) return;
    if(window.ssOpen&&!window.ssOpen("goldrec")) return;   // rollout303: from door 9
    var R=W/2*0.9*Z, cx=W/2, cy=W/2, m=recMoon(W,now), i;
    if(!rec){
      if(now<recNext||!visible) return;
      // it needs a quiet globe, and the moon in front of it for the whole visit
      if(ufo||title||drag||pinch||tween||fl.on||Z>1.5||!recFits(recMoon(W,now+GR.OUT),W)||!recFits(recMoon(W,now+GR.OUT+GR.SWING),W)){ recNext=now+(recForce?300:3000); return; }
      var q=proj(GR.cape[0],GR.cape[1]), sx=cx-R*0.46, sy=cy-R*0.84;
      if(q[2]>0.15){ sx=cx+q[0]*R; sy=cy-q[1]*R; }
      var ma=recMoon(W,now+GR.OUT), a0=Math.atan2(sy-ma.y,sx-ma.x), sw=1.3*Math.PI;
      // round the moon the way that sends it off upwards
      var dir=Math.cos(a0+sw)<-Math.cos(a0-sw)?1:-1;
      rec={t0:now,sx:sx,sy:sy,x:sx,y:sy,a0:a0,dir:dir,sw:sw,got:0,tr:[]}; recForce=false; recSeen++;
      ufoNext=Math.max(ufoNext,now+17000); titleAt=Math.max(titleAt,now+17000);
    }
    var t=now-rec.t0, T1=GR.OUT, T2=T1+GR.SWING, T3=T2+GR.AWAY, base=Math.max(4.2*dpr,R*0.052), orb=m.r+base+5*dpr;
    var rot=2*Math.PI*(now%GR.turn)/GR.turn, r=base, al=1, la=0, k;
    if(rec.got){ var g=now-rec.got, pk=easeOut(g/500), fd=g>1150?Math.max(0,1-(g-1150)/450):1;
      var hg=ctx.createRadialGradient(rec.x,rec.y,0,rec.x,rec.y,base*5); hg.addColorStop(0,"rgba(255,211,107,"+(0.5*fd*pk).toFixed(3)+")"); hg.addColorStop(1,"rgba(255,211,107,0)");
      ctx.fillStyle=hg; ctx.beginPath(); ctx.arc(rec.x,rec.y,base*5,0,7); ctx.fill();
      recDisc(ctx,rec.x,rec.y,base*(1+0.7*pk),rot,fd); recLabel(ctx,GR.caught,rec.x,rec.y+base*2.4+16*dpr,fd*pk,W,true,0);
      return; }
    // the moon went behind the globe or off the picture, or someone zoomed in: let go and leave
    if(t<T2&&t>300&&(m.d<0.05||m.x<-W*0.05||m.x>W*1.05||Z>2.4)){ rec.t0=now-T2; t=T2; }
    if(t<T1){ k=easeOut(t/T1); var ex=m.x+orb*Math.cos(rec.a0), ey=m.y+orb*Math.sin(rec.a0), vx=ex-rec.sx, vy=ey-rec.sy, len=Math.sqrt(vx*vx+vy*vy)||1;
      var nx=-vy/len, ny=vx/len; if(ny>0){ nx=-nx; ny=-ny; } var bl=0.16*len*Math.sin(Math.PI*k);
      rec.x=rec.sx+vx*k+nx*bl; rec.y=rec.sy+vy*k+ny*bl; r=base*(0.4+0.6*k); al=Math.min(1,t/500); }
    else if(t<T2){ k=(t-T1)/GR.SWING; var th=rec.a0+rec.dir*rec.sw*(0.55*k+0.45*ease(k));
      rec.x=m.x+orb*Math.cos(th); rec.y=m.y+orb*Math.sin(th); rec.th=th; la=Math.min(1,k*4); }
    else if(t<T3){ k=(t-T2)/GR.AWAY; if(rec.ex==null){ rec.ex=rec.x; rec.ey=rec.y; var tg=(rec.th==null?-Math.PI/2:rec.th+rec.dir*Math.PI/2); rec.ux=Math.cos(tg); rec.uy=Math.sin(tg); if(rec.th==null||rec.uy>-0.15){ rec.ux=(rec.x<cx?-0.6:0.6); rec.uy=-0.8; } }
      var e=easeIn(k)*0.75+k*0.25, far=W*1.15; rec.x=rec.ex+rec.ux*far*e; rec.y=rec.ey+rec.uy*far*e; r=base/(1+5*k); al=k>0.6?Math.max(0,1-(k-0.6)/0.4):1; la=Math.max(0,1-k*2.6); }
    else { recEnd(now); return; }
    // a thin trail, then the record, then its label
    rec.tr.push(rec.x,rec.y); if(rec.tr.length>36) rec.tr.splice(0,2);
    ctx.save(); ctx.lineCap="round"; ctx.lineWidth=Math.max(1,r*0.3);
    for(i=2;i<rec.tr.length;i+=2){ ctx.strokeStyle="rgba(255,211,107,"+(0.34*al*i/rec.tr.length).toFixed(3)+")"; ctx.beginPath(); ctx.moveTo(rec.tr[i-2],rec.tr[i-1]); ctx.lineTo(rec.tr[i],rec.tr[i+1]); ctx.stroke(); }
    ctx.restore();
    recDisc(ctx,rec.x,rec.y,r,rot,al);
    recLabel(ctx,GR.label,rec.x,rec.y+3*dpr,la*al,W,false,r);
  }
  // goldrec: end
  // ---- a small moon circles the globe; it marks the streams without a place (see the list) ----
  var MOON_PERIOD=90000;
  /* item 347 (Martin, 10 Dec 2026): confirmed dates. Private ones on the moon (no host, no place), public ones a pink star at their city. Gone the day after they end. */
  var MOON347=[["Private Secret Excursion","31 Dec 2026 \u00b7 New Year\u2019s Eve","2027-01-01","NYE"],["Private Burn","21\u201324 Jan 2027","2027-01-24","21\u201324 JAN"],["Private Show \u00b7 Estonia","29\u201330 Jan 2027","2027-01-30","29\u201330 JAN"],["Experience \u00b7 India","17\u201321 Feb 2027","2027-02-21","17\u201321 FEB"]], UP347=[["Berlin","Hedone","KitKat","28 Mar 2027","2027-03-29","","28 MAR \u00b7 HEDONE"],["Amsterdam","Closer presents Seth Schwarz \u00b7 Hybrid Set","The Other Side","3 Apr 2027","2027-04-04","https://www.closerpresents.com","3 APR \u00b7 THE OTHER SIDE"]], ms347B=[];
  function d347(t){ var p=t.split("-"); return new Date(+p[0],+p[1]-1,+p[2]+1).getTime(); }
  function live347(a,k){ var n=Date.now(); return a.filter(function(e){ return n<d347(e[k]); }); }
  function star347(x,y,r,a,pink){ ctx.save(); ctx.translate(x,y); ctx.globalAlpha=a; var g=ctx.createRadialGradient(0,0,0,0,0,r*2.6); g.addColorStop(0,pink?"rgba(228,0,124,.6)":"rgba(255,211,107,.55)"); g.addColorStop(1,pink?"rgba(228,0,124,0)":"rgba(255,211,107,0)"); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(0,0,r*2.6,0,7); ctx.fill(); ctx.beginPath(); ctx.moveTo(0,-r); ctx.quadraticCurveTo(0,0,r,0); ctx.quadraticCurveTo(0,0,0,r); ctx.quadraticCurveTo(0,0,-r,0); ctx.quadraticCurveTo(0,0,0,-r); ctx.fillStyle=pink?"#FF8CC6":"#FFE3A0"; ctx.fill(); ctx.restore(); }
  function tag347(x,y,t,a,pink,below){ var h=13*dpr, pad=5*dpr, w, lx, ly, dx=1; ctx.save(); ctx.font="500 "+(6.5*dpr)+"px 'IBM Plex Mono',ui-monospace,monospace"; ctx.textBaseline="middle"; try{ ctx.letterSpacing=(0.9*dpr)+"px"; }catch(e){}
    w=ctx.measureText(t).width+2*pad; var W0=ctx.canvas.width, L0=W0/dpr<520?W0*0.24:0, tries=[[1,below?12:-10],[-1,below?12:-10],[1,below?-12:12],[-1,below?-12:12]], k, ok, q, c;
    for(k=0;k<tries.length;k++){ dx=tries[k][0]; lx=dx>0?x+12*dpr:x-12*dpr-w; ly=y+tries[k][1]*dpr; if(lx<L0&&ly>ctx.canvas.height*0.45) lx=Math.max(lx,L0); if(lx<4*dpr) lx=4*dpr; if(lx+w>W0-4*dpr) lx=W0-4*dpr-w;
      ok=true; for(q=0;q<ms347B.length;q++){ c=ms347B[q]; if(lx<c[2]+3*dpr&&lx+w>c[0]-3*dpr&&Math.abs(ly-c[1])<h+2*dpr){ ok=false; break; } } if(ok) break; }
    if(!ok&&pink){ ctx.restore(); return; }
    ms347B.push([lx,ly,lx+w]); dx=lx>=x?1:-1;
    ctx.globalAlpha=a; ctx.strokeStyle=pink?"rgba(228,0,124,.7)":"rgba(255,211,107,.55)"; ctx.lineWidth=0.8*dpr; ctx.beginPath(); ctx.moveTo(x+dx*3*dpr,y+(ly>y?3:-3)*dpr); ctx.lineTo(dx>0?lx:lx+w,ly); ctx.stroke();
    ctx.fillStyle="rgba(8,6,14,.8)"; ctx.beginPath(); if(ctx.roundRect) ctx.roundRect(lx,ly-h/2,w,h,h/2); else ctx.rect(lx,ly-h/2,w,h); ctx.fill(); ctx.strokeStyle=pink?"rgba(228,0,124,.55)":"rgba(255,211,107,.35)"; ctx.stroke();
    ctx.fillStyle=pink?"#FFFFFF":"#FFE3A0"; ctx.fillText(t,lx+pad,ly+0.5*dpr); try{ ctx.letterSpacing="0px"; }catch(e){} ctx.restore(); }
  function moon347(mx,my,mr,depth,now){ var L=live347(MOON347,2); if(!L.length) return; var a=depth>0?1:Math.max(0,0.35+depth), tw=reduce?0.85:0.7+0.3*Math.sin(now/700), sx=mx+mr*0.75, sy=my-mr*0.75; if(a<=0.02||sx<0||sy<0||sx>ctx.canvas.width||sy>ctx.canvas.height) return;
    star347(sx,sy,(3.8+0.8*tw)*dpr,a,false); if(depth<0.05) return; tag347(sx,sy,(L[0][3]+" \u00b7 "+L[0][0]).toUpperCase()+(L.length>1?"  +"+(L.length-1):""),Math.min(1,depth*4)*a,false,false); }
  function up347(now){ var L=live347(UP347,4), i, j, p, tw=reduce?0.85:0.7+0.3*Math.sin(now/600); for(i=0;i<L.length;i++){ for(j=0;j<P.length;j++){ if(P[j].c!==L[i][0]) continue; p=pinXY[j]; if(!p) break;
      star347(p[0]*dpr,p[1]*dpr,(3.6+0.8*tw)*dpr,1,true); if(j!==sel) tag347(p[0]*dpr,p[1]*dpr,L[i][6],1,true,true); break; } } }
  window.__ss347=function(){ return {moon:live347(MOON347,2),up:live347(UP347,4)}; };
  function drawMoon(cx,cy,R,now,front){
    if(R>cv.width*3) return;   /* item 310b */ // the moon and its orbit are off the screen this deep in
    var ang=reduce?0.8:(2*Math.PI*now/MOON_PERIOD)%(2*Math.PI);
    var Ro=R*1.5, mx=cx+Ro*Math.cos(ang), my=cy+Ro*0.22*Math.sin(ang), depth=Math.sin(ang);
    if(front){ ctx.beginPath(); ctx.ellipse(cx,cy,Ro,Ro*0.22,0,0,Math.PI*2); ctx.strokeStyle="rgba(255,255,255,.07)"; ctx.lineWidth=1*dpr; ctx.stroke(); }
    if((depth>0)!==front) return;
    var mr=Math.max(2.4*dpr,R*0.075);
    ctx.save();
    ctx.shadowColor="rgba(255,240,205,.55)"; ctx.shadowBlur=12*dpr;
    var g=ctx.createRadialGradient(mx-mr*0.35,my-mr*0.35,mr*0.1,mx,my,mr);
    g.addColorStop(0,"#fbf7ee"); g.addColorStop(0.6,"#b9b2a3"); g.addColorStop(1,"#4a463f");
    ctx.beginPath(); ctx.arc(mx,my,mr,0,Math.PI*2); ctx.fillStyle=g; ctx.fill();
    ctx.shadowBlur=0; ctx.fillStyle="rgba(0,0,0,.13)";
    ctx.beginPath(); ctx.arc(mx-mr*0.3,my-mr*0.2,mr*0.22,0,Math.PI*2); ctx.arc(mx+mr*0.25,my+mr*0.3,mr*0.16,0,Math.PI*2); ctx.arc(mx+mr*0.1,my-mr*0.45,mr*0.12,0,Math.PI*2); ctx.fill();
    ctx.restore();
    moon347(mx,my,mr,depth,now);   // item 347
  }
  /* item 156: the globe wears the LED bow; a ring that vibrates like a string in six lobes, one per continent */
  function ledRing(cx,cy,R,bt,now){
    var f=window.__ssLed, N=R>260*dpr?132:R>150*dpr?108:84, t=reduce?0:now/1000, rr=R*1.05, amp=reduce?0:R*(0.005+0.02*bt), w=t*2.0667*Math.PI, i, a, r, q, pts=[];
    var tg=ctx.createRadialGradient(cx,cy,R*0.985,cx,cy,R*1.03); tg.addColorStop(0,"rgba(228,0,124,"+(0.24+0.4*bt).toFixed(3)+")"); tg.addColorStop(1,"rgba(228,0,124,0)");
    ctx.beginPath(); ctx.arc(cx,cy,R*1.03,0,7); ctx.fillStyle=tg; ctx.fill();
    for(i=0;i<=N;i++){ a=i/N*6.2832-1.5708; r=rr+amp*Math.sin(6*a+0.7)*Math.cos(w); pts.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r]); }
    ctx.beginPath(); for(i=0;i<=N;i++){ if(i) ctx.lineTo(pts[i][0],pts[i][1]); else ctx.moveTo(pts[i][0],pts[i][1]); } ctx.strokeStyle="rgba(255,255,255,.14)"; ctx.lineWidth=Math.max(1,1.4*dpr); ctx.stroke();
    ctx.save(); ctx.globalCompositeOperation="lighter";
    for(i=0;i<N;i++){ q=f?f(i,N,reduce?1:undefined):{h:318,l:60,b:0.6};
      if(window.__ssLedDraw){ window.__ssLedDraw(ctx,pts[i][0],pts[i][1],q,(1.2+1.1*q.b)*dpr,{}); continue; }   /* item 164: the real LED look */
      ctx.fillStyle=(q.c||"hsl("+q.h+",100%,"+q.l+"%)"); ctx.globalAlpha=0.14+0.3*q.b; ctx.beginPath(); ctx.arc(pts[i][0],pts[i][1],(3+3.4*q.b)*dpr,0,6.2832); ctx.fill();
      ctx.globalAlpha=0.5+0.5*q.b; ctx.beginPath(); ctx.arc(pts[i][0],pts[i][1],(1.1+1.1*q.b)*dpr,0,6.2832); ctx.fill(); }
    ctx.restore(); }
  function draw(){
    if(!size) return;
    var W=cv.width, R=W/2*0.9*Z, cx=W/2, cy=W/2, now=Date.now();
    ctx.clearRect(0,0,W,W);
    if(discoMode){ drawDisco(now,W,dpr); return; }
    // stars drift with the globe
    for(var s=0;s<STARS.length;s++){ var st=STARS[s], sx=((st[0]*W - lam0*0.6*dpr)%W+W)%W, sy=st[1]*W;
      var dxs=sx-cx, dys=sy-cy; if(dxs*dxs+dys*dys<R*R*1.02) continue;
      var tw=reduce?1:0.75+0.25*Math.sin(now/900+st[3]*20);
      ctx.fillStyle=SSTY[Math.round(st[2]*tw*20)]; ctx.fillRect(sx,sy,1.1*dpr,1.1*dpr); }
    // atmosphere
    var bt=(radio&&radio.level)?radio.level():0, ar=R*(1.11+0.07*bt);
    if(R<W){ ledRing(cx,cy,R,bt,now); }   /* item 156: was a soft pink cloud */
    else if(bt>0.02){ ctx.strokeStyle="rgba(228,0,124,"+(0.5*bt).toFixed(3)+")"; ctx.lineWidth=(4+10*bt)*dpr; ctx.strokeRect(0,0,W,W); }
    // title behind the globe
    drawTitle(now,W,dpr);
    drawMoon(cx,cy,R,now,false);
    var g=ctx.createRadialGradient(cx-R*.25,cy-R*.3,R*.1,cx,cy,R);
    g.addColorStop(0,"#202020"); g.addColorStop(1,"#060606");
    if(R>W*0.75){ ctx.fillStyle=g; ctx.fillRect(0,0,W,W); } else {   /* item 310b */ // the screen lies inside the globe: no giant circle
    ctx.beginPath(); ctx.arc(cx,cy,R,0,7); ctx.fillStyle=g; ctx.fill();
    ctx.lineWidth=1*dpr; ctx.strokeStyle="rgba(255,255,255,.16)"; ctx.stroke(); }
    var ds=Math.max(1.2,Math.min(2.4*dpr,R/240));
    var l0=lam0*RAD, f0r=phi0*RAD, cl=Math.cos(l0), sl=Math.sin(l0), cf=Math.cos(f0r), sf=Math.sin(f0r), hds=ds/2, lim=W+4, bk;
    for(bk=0;bk<NBK;bk++) BN[bk]=0;
    for(var i=0,j=0;i<ND;i++,j+=3){ var va=DV[j], vb=DV[j+1], vc=DV[j+2], qq=va*cl+vb*sl, zz=sf*vc+cf*qq; if(zz<=0) continue;
      var px=cx+(vb*cl-va*sl)*R, py=cy-(cf*vc-sf*qq)*R; if(px<-4||py<-4||px>lim||py>lim) continue;
      var kb=(zz*NBK)|0; if(kb>=NBK) kb=NBK-1; var arr=BK[kb], nn=BN[kb]; arr[nn]=px-hds; arr[nn+1]=py-hds; BN[kb]=nn+2; }
    if(MINI.ok){ var ls=Math.max(ds*2.4,Math.min(22*dpr,R/95)), lo2=hds-ls/2; for(bk=0;bk<NBK;bk++){ var n2=BN[bk]; if(!n2) continue; ctx.globalAlpha=Math.min(1,(0.12+0.5*(bk+0.5)/NBK)*1.7)*(window.__ssMapDots?window.__ssMapDots(Z):1); var ar2=BK[bk]; for(var m2=0;m2<n2;m2+=2) ctx.drawImage(MINI.w,ar2[m2]+lo2,ar2[m2+1]+lo2,ls,ls); } ctx.globalAlpha=1; }   /* item 200 */
    else for(bk=0;bk<NBK;bk++){ var n2=BN[bk]; if(!n2) continue; ctx.fillStyle=BSTY[bk]; var ar2=BK[bk]; for(var m2=0;m2<n2;m2+=2) ctx.fillRect(ar2[m2],ar2[m2+1],ds,ds); }
    drawMoon(cx,cy,R,now,true);
    if(window.__ssMapLines) window.__ssMapLines(ctx,W,R,cx,cy,lam0,phi0,Z,dpr);   // item 310
    // arc from Halle to the chosen city
    if(sel>=0){ var a=vec(HOME[0],HOME[1]), b=vec(P[sel].lo,P[sel].la), dot=a[0]*b[0]+a[1]*b[1]+a[2]*b[2], om=Math.acos(Math.max(-1,Math.min(1,dot)));
      if(om>0.004){ var prog=reduce?1:Math.min(1,(now-arcT0)/1200), n=72, lift=0.04+0.16*Math.min(1,om/1.6), started=false;
        ctx.beginPath();
        for(var k=0;k<=n*prog;k++){ var t=k/n, s1=Math.sin((1-t)*om)/Math.sin(om), s2=Math.sin(t*om)/Math.sin(om);
          var v=[a[0]*s1+b[0]*s2, a[1]*s1+b[1]*s2, a[2]*s1+b[2]*s2], q=ll(v), pp=proj(q[0],q[1]), h=1+lift*Math.sin(Math.PI*t);
          if(pp[2]<-0.15){ started=false; continue; }
          var ax=cx+pp[0]*R*h, ay=cy-pp[1]*R*h; if(!started){ ctx.moveTo(ax,ay); started=true; } else ctx.lineTo(ax,ay); }
        ctx.strokeStyle="rgba(228,0,124,.85)"; ctx.lineWidth=1.6*dpr; ctx.setLineDash([5*dpr,4*dpr]); ctx.lineDashOffset=reduce?0:-(now/40)%18; ctx.stroke(); ctx.setLineDash([]);
        var hq=proj(HOME[0],HOME[1]); if(hq[2]>0){ ctx.beginPath(); ctx.arc(cx+hq[0]*R,cy-hq[1]*R,3*dpr,0,7); ctx.fillStyle="#fff"; ctx.fill(); } } }
    pinXY=[];
    for(var j=0;j<P.length;j++){ var q=proj(P[j].lo,P[j].la); if(q[2]<=0.02){ pinXY.push(null); continue; }
      var x=cx+q[0]*R, y=cy-q[1]*R; if(x<-8||y<-8||x>W+8||y>W+8){ pinXY.push(null); continue; }
      pinXY.push([x/dpr,y/dpr]); if(MS312[P[j].c]) msL.push([j,x,y,q[2]]);
      var has=P[j].l.length||P[j].w.length, r=(has?3.1:2.3)*dpr*(0.7+0.3*q[2])*(1+0.18*(Math.min(Z,6)-1));
      if(j!==sel){ if(MINI.ok){ cityViolin(ctx,has?MINI.p:MINI.l,x,y,r*6.6*(window.__ssMapPin?window.__ssMapPin():1),j); } else { ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fillStyle=has?"#E4007C":"rgba(247,198,221,.9)"; ctx.fill(); }
        if(has){ var pu=reduce?0:(Math.sin(now/520+j)*0.5+0.5); ctx.beginPath(); ctx.arc(x,y,r+(2.4+2*pu)*dpr,0,7); ctx.strokeStyle="rgba(228,0,124,"+((0.5-0.3*pu)*(MINI.ok?0.45:1)).toFixed(3)+")"; ctx.lineWidth=1*dpr; ctx.stroke(); } }
      if(j===hover&&j!==sel){ ctx.beginPath(); ctx.arc(x,y,r+5*dpr,0,7); ctx.strokeStyle="#fff"; ctx.lineWidth=1.2*dpr; ctx.stroke(); }
      if(Z>=2.6&&j!==sel&&q[2]>0.3&&window.__ssMapPinLabel){ window.__ssMapPinLabel(j,x,y,has); } else if(Z>=2.6&&j!==sel&&q[2]>0.3){ ctx.font=(10*dpr)+"px 'IBM Plex Mono',ui-monospace,monospace"; ctx.fillStyle="rgba(255,255,255,.62)"; ctx.fillText(P[j].c,x+6*dpr,y+3*dpr); }
    }
    msDraw(dpr,now);
    up347(now);   // item 347
    if(sel>=0&&pinXY[sel]){ var sp=pinXY[sel], sx2=sp[0]*dpr, sy2=sp[1]*dpr, tt=reduce?0.45:(now%1600)/1600;
      ctx.beginPath(); ctx.arc(sx2,sy2,(6+14*tt)*dpr,0,7); ctx.strokeStyle="rgba(228,0,124,"+(1-tt).toFixed(3)+")"; ctx.lineWidth=1.5*dpr; ctx.stroke();
      if(MINI.ok){ var mh2=24*dpr; ctx.drawImage(MINI.w,sx2-mh2/2,sy2-mh2/2,mh2,mh2); } else { ctx.beginPath(); ctx.arc(sx2,sy2,5*dpr,0,7); ctx.fillStyle="#fff"; ctx.fill();
      ctx.beginPath(); ctx.arc(sx2,sy2,3*dpr,0,7); ctx.fillStyle="#E4007C"; ctx.fill(); }
      ctx.font="500 "+(12*dpr)+"px 'IBM Plex Mono',ui-monospace,monospace"; var lbl=P[sel].c.toUpperCase(), tw2=ctx.measureText(lbl).width;
      var lx=Math.min(W-tw2-10*dpr,Math.max(6*dpr,sx2+10*dpr)), ly=sy2-10*dpr;
      ctx.fillStyle="rgba(0,0,0,.72)"; ctx.fillRect(lx-5*dpr,ly-13*dpr,tw2+10*dpr,18*dpr);
      ctx.fillStyle="#fff"; ctx.fillText(lbl,lx,ly); }
    if(window.__ssMapTowns) window.__ssMapTowns(ctx,W,R,cx,cy,lam0,phi0,Z,dpr,pinXY,P);   // item 310
    drawUfo(now,W,dpr);
    drawRecord(now,W,dpr);   // the golden record (goldrec block)
  }
  var lastLoop=0, cost=0, fno=0;
  function loop(){
    var now=Date.now(), dtl=lastLoop?Math.min(100,now-lastLoop):16.7; lastLoop=now;
    if(tween){ var k=Math.min(1,(now-tween.t0)/tween.d), ez=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
      lam0=tween.l0+(tween.l1-tween.l0)*ez; phi0=tween.p0+(tween.p1-tween.p0)*ez; Z=tween.z0+(tween.z1-tween.z0)*ez; fl.on=0; fl.free=0; if(k>=1) tween=null; }
    else if(!drag&&!pinch&&!reduce){   /* item 306: a push runs out, step by step, into the small spin of item 304 */
      var b6=fl.dir*0.0036/Z*(Z>6?Math.max(0.25,6/Z):1), k6;
      if(fl.on){ var t6=Z<=2?2600:Math.max(1500,5200/Z);   /* item 306b: at globe size a push falls to a third every 2.6 seconds (zoomed in: 1.5, as before), and it tilts the globe less than it turns it */
        k6=Math.exp(-dtl/t6); fl.v=b6+(fl.v-b6)*k6; fl.p*=Math.exp(-dtl/(Z<2?350:t6)); lam0+=fl.v*dtl; phi0=Math.max(-70,Math.min(70,phi0+fl.p*dtl));
        if(Math.abs(fl.v-b6)<Math.abs(b6)*0.2&&Math.abs(fl.p)<Math.abs(b6)*0.2){ fl.on=0; fl.free=1; fl.ease=1; } }
      else if(fl.free||now-lastAct>(sel>=0?4000:1500)){ fl.ease=Math.min(1,fl.ease+dtl/1200); lam0+=b6*fl.ease*dtl; }
      else fl.ease=0; }
    if(hint&&hintT&&now>hintT){ hint.classList.remove("on"); hintT=0; }
    if(visible&&!document.hidden){ fno++;
      if(!(cost>10&&(fno&1)&&!drag&&!pinch&&!tween&&!fl.on)){ var tc=performance.now(); draw(); cost+=(performance.now()-tc-cost)*0.12; } }
    requestAnimationFrame(loop);
  }
  function flyTo(lo,la,z){ var l1=lo; while(l1-lam0>180) l1-=360; while(l1-lam0<-180) l1+=360;
    tween={t0:Date.now(),d:reduce?1:1100,l0:lam0,l1:l1,p0:phi0,p1:Math.max(-70,Math.min(70,la)),z0:Z,z1:clampZ(z===undefined?Z:z)}; lastAct=Date.now()+4000; }
  function zoomTo(z){ tween={t0:Date.now(),d:reduce?1:420,l0:lam0,l1:lam0,p0:phi0,p1:phi0,z0:Z,z1:clampZ(z)}; lastAct=Date.now(); }
  function showHint(){ if(!hint) return; hint.classList.add("on"); hintT=Date.now()+1600; }
  function chips(arr,label){ if(!arr.length) return ""; return '<p class="gch"><span>'+label+'</span>'+arr.map(function(a){return '<a href="'+a[1]+'" target="_blank" rel="noopener">'+esc(a[0])+' ↗</a>';}).join("")+'</p>'; }
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];}); }
  window.__ssGlobeSelect=function(i){ try{ select(i,false); }catch(e){} };   /* item 200: the new views open the same card */
  function select(i,fly){ sel=i; var p=P[i]; arcT0=Date.now(); if(window.__ssGlobePick) try{ window.__ssGlobePick(p.c); }catch(e){}   /* item 150 */ if(fly!==false) flyTo(p.lo,p.la,Math.max(Z,2.2));
    card.hidden=false;
    card.innerHTML='<div class="k">'+esc(p.k)+' · '+esc(p.r)+'</div>'+(MS312[p.c]?'<div class="gms" style="color:#FFD36B;font:500 10px/1.5 \'IBM Plex Mono\',monospace;letter-spacing:.08em;text-transform:uppercase;margin:2px 0 0">★ '+esc(MS312[p.c])+'</div>':'')+'<h4>'+esc(p.c)+'</h4><p class="gv">'+esc(p.v)+'</p>'+chips(p.l,"Listen")+chips(p.w,"Watch")+chips(p.s,"Stories")+'<button type="button" class="gx" aria-label="Close">×</button>';
    card.querySelector(".gx").addEventListener("click",function(){ card.hidden=true; sel=-1; });
    Array.prototype.forEach.call(document.querySelectorAll(".gl-row.on"),function(r){ r.classList.remove("on"); });
    var row=document.getElementById("gr"+i); if(row) row.classList.add("on");
    if(radio){ if(!radio.isOn()&&!radio.wasOff()&&tapped()) radio.power(); else radio.tune(i); }
  }
  // true while a tap, click or key press is being handled: sound may only start from the visitor's own action
  function tapped(){ var ua=navigator.userActivation; return ua?ua.isActive:(Date.now()-(window.__ssTap||0)<1500); }
  ["pointerdown","pointerup","keydown","click"].forEach(function(n){ window.addEventListener(n,function(){ window.__ssTap=Date.now(); },true); });
  function nearest(x,y){ var best=-1,bd=16*16; for(var i=0;i<pinXY.length;i++){ var p=pinXY[i]; if(!p) continue; var dx=p[0]-x, dy=p[1]-y, d=dx*dx+dy*dy; if(d<bd){bd=d;best=i;} } return best; }
  function pdist(){ var ks=Object.keys(pointers); if(ks.length<2) return 0; var a=pointers[ks[0]], b=pointers[ks[1]]; return Math.hypot(a.x-b.x,a.y-b.y); }
  /* item 301: the middle between two fingers, and a turn of the globe that keeps the place g under the point m */
  function pmid(){ var ks=Object.keys(pointers); if(ks.length<2) return null; var a=pointers[ks[0]], b=pointers[ks[1]], r=cv.getBoundingClientRect(); return [(a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top]; }
  function keepAt(g,m){ if(!g||!m) return; var h=unproj(m[0],m[1]); if(!h) return; var dl=g[0]-h[0], dp=g[1]-h[1]; while(dl>180) dl-=360; while(dl<-180) dl+=360;
    if(Math.abs(dl)>60||Math.abs(dp)>60) return; lam0+=dl; phi0=Math.max(-70,Math.min(70,phi0+dp)); }
  cv.addEventListener("pointerdown",function(ev){ pointers[ev.pointerId]={x:ev.clientX,y:ev.clientY}; tween=null; lastAct=Date.now(); fl.on=0; fl.free=0; fl.s=[[ev.clientX,ev.clientY,tm6(ev)]];
    try{cv.setPointerCapture(ev.pointerId);}catch(e){}
    if(Object.keys(pointers).length===2){ var pm=pmid(); pinch={d:pdist()||1,z:Z,g:pm?unproj(pm[0],pm[1]):null}; drag=null; }
    else drag={x:ev.clientX,y:ev.clientY,l:lam0,p:phi0,moved:0}; });
  cv.addEventListener("pointermove",function(ev){ var r=cv.getBoundingClientRect();
    if(pointers[ev.pointerId]) pointers[ev.pointerId]={x:ev.clientX,y:ev.clientY};
    if(pinch){ var d=pdist(); if(d){ Z=clampZ(pinch.z*d/pinch.d); keepAt(pinch.g,pmid()); } lastAct=Date.now(); return; }
    if(drag){ var dx=ev.clientX-drag.x, dy=ev.clientY-drag.y; drag.moved=Math.max(drag.moved,Math.abs(dx)+Math.abs(dy));
      var k=180/(size*Z); lam0=drag.l-dx*k; phi0=Math.max(-70,Math.min(70,drag.p+dy*k)); lastAct=Date.now(); fl.s.push([ev.clientX,ev.clientY,tm6(ev)]); if(fl.s.length>8) fl.s.shift(); }
    else { var h=nearest(ev.clientX-r.left,ev.clientY-r.top); if(h!==hover){ hover=h; cv.style.cursor=h>=0?"pointer":"grab"; } } });
  function up(ev){ var r=cv.getBoundingClientRect(); delete pointers[ev.pointerId];
    if(pinch){ if(Object.keys(pointers).length<2) pinch=null; drag=null; return; }
    if(drag&&drag.moved<6&&ev.type==="pointerup"){ var h=nearest(ev.clientX-r.left,ev.clientY-r.top); if(h>=0) select(h,false); }
    if(drag&&drag.moved>=6&&ev.type==="pointerup"&&!reduce) push6(tm6(ev));
    drag=null; lastAct=Date.now(); }
  function tm6(ev){ var t=ev&&ev.timeStamp; return t>0?t:Date.now(); }   /* item 306b: the time of the touch itself */
  function push6(t){ var s=fl.s, n=s.length, a, b, i, dt, kk, cap, v, p; if(n<2) return; b=s[n-1]; a=s[0];
    for(i=n-2;i>=0;i--){ a=s[i]; if(b[2]-a[2]>=70) break; }             // the last moment of the finger
    dt=b[2]-a[2]; if(dt<=0||t-b[2]>120) return;                            // the finger rested before it let go: no push
    kk=180/(size*Z); cap=1.5*kk; v=-(b[0]-a[0])/dt*kk; p=(b[1]-a[1])/dt*kk;  // at most 1.5 px a millisecond on screen
    v=Math.max(-cap,Math.min(cap,v)); p=Math.max(-cap,Math.min(cap,p));
    if(Math.abs(v)<0.06*kk&&Math.abs(p)<0.06*kk) return;                 // slower than 60 px a second: no push
    if(Math.abs(v)>=0.06*kk) fl.dir=v<0?-1:1;
    fl.v=v; fl.p=p; fl.on=1; }
  // if the end of a touch never arrives (a phone can swallow it when the page takes the finger), nothing holds the globe
  function calm6(ev){ if(ev.touches&&ev.touches.length) return; var t=tm6(ev), end=ev.type==="touchend";
    setTimeout(function(){ if(drag||pinch){ if(end&&drag&&!pinch&&drag.moved>=6&&!reduce) push6(t); pointers={}; pinch=null; drag=null; lastAct=Date.now(); } },80); }
  cv.addEventListener("touchend",calm6,{passive:true}); cv.addEventListener("touchcancel",calm6,{passive:true});
  cv.addEventListener("pointerup",up); cv.addEventListener("pointercancel",up);
  cv.addEventListener("pointerleave",function(){ hover=-1; });
  cv.addEventListener("dblclick",function(ev){ var r=cv.getBoundingClientRect(), g=unproj(ev.clientX-r.left,ev.clientY-r.top); if(g) flyTo(g[0],g[1],Z*1.8); });
  cv.addEventListener("wheel",function(ev){
    if(ev.ctrlKey||ev.metaKey){ ev.preventDefault(); var d=Math.max(-40,Math.min(40,ev.deltaY)), wr=cv.getBoundingClientRect(), wm=[ev.clientX-wr.left,ev.clientY-wr.top], wg=unproj(wm[0],wm[1]); tween=null; Z=clampZ(Z*Math.exp(-d*0.01)); keepAt(wg,wm); lastAct=Date.now(); fl.on=0; fl.free=0; }
    else showHint(); },{passive:false});
  var zin=document.getElementById("gZin"), zout=document.getElementById("gZout"), zre=document.getElementById("gZre");
  if(zin) zin.addEventListener("click",function(){ zoomTo(Z*1.6); });
  if(zout) zout.addEventListener("click",function(){ zoomTo(Z/1.6); });
  if(zre) zre.addEventListener("click",function(){ fl.dir=-1; flyTo(-8,28,1); });
  if(window.ResizeObserver) new ResizeObserver(resize).observe(wrap); else window.addEventListener("resize",resize);
  if(window.IntersectionObserver) new IntersectionObserver(function(en){ visible=en[en.length-1].isIntersecting; }).observe(cv);

  // ---- the radio: FM plays single tracks, AM plays live sets where a recording exists ----
  var radio=(function(){
    var el=document.getElementById("gRadio"); if(!el) return null;
    var ST=JSON.parse(document.getElementById("radioData").textContent);
    var AMA=ST.am||{};
    var pow=document.getElementById("rPow"), needle=document.getElementById("rNeedle"), fq=document.getElementById("rFreq"), scale=document.getElementById("rScale"),
        cityEl=document.getElementById("rCity"), now=document.getElementById("rNow"), mute=document.getElementById("rMute"), vol=document.getElementById("rVol"),
        bands=el.querySelectorAll(".r-band"), note=document.getElementById("rNote");
    var AC=window.AudioContext||window.webkitAudioContext, ac=null, audio=null, master, music, hp, lp, noiseG, noiseBP, an=null, fbuf=null, on=false, cur="", muted=false, timer=0, band="FM";
    var B={FM:{min:87.5,max:108.5,ticks:[88,92,96,100,104,108],fmt:function(f){return "FM "+f.toFixed(1);}},
           AM:{min:520,max:1720,ticks:[530,700,900,1100,1300,1500,1700],fmt:function(f){return "AM "+Math.round(f);}}};
    var lvl=0, avg=0, pulse=0, lastBeat=0;
    function hash(s){ var h=2166136261; for(var i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } return h>>>0; }
    function stationFor(p){ if(ST.fixed[p.c]!=null){ for(var i=0;i<ST.st.length;i++) if(ST.st[i].k===ST.fixed[p.c]) return i; } return hash(p.c)%ST.st.length; }
    function freqFor(p,si){ var b=B.FM, base=b.min+1.2+si*((b.max-b.min-2.4)/(ST.st.length-1)); var off=((hash(p.c+"·")%9)-4)*0.1; return Math.max(b.min+0.3,Math.min(b.max-0.3,base+off)); }
    function amFor(p){ return 540+(hash(p.c+"am")%116)*10; }
    function setNeedle(f){ var b=B[band]; needle.style.left=((f-b.min)/(b.max-b.min)*100).toFixed(2)+"%"; }
    function drawScale(){ var b=B[band]; scale.innerHTML=b.ticks.map(function(v){ return '<span style="left:'+((v-b.min)/(b.max-b.min)*100).toFixed(2)+'%">'+v+'</span>'; }).join(""); }
    function build(){
      ac=new AC(); master=ac.createGain(); master.gain.value=muted?0:vol.value/100; master.connect(ac.destination);
      audio=new Audio(); audio.loop=true; audio.preload="auto";
      var src=ac.createMediaElementSource(audio);
      hp=ac.createBiquadFilter(); hp.type="highpass"; hp.frequency.value=30;
      lp=ac.createBiquadFilter(); lp.type="lowpass"; lp.frequency.value=18000;
      music=ac.createGain(); music.gain.value=0;
      src.connect(hp); hp.connect(lp); lp.connect(music); music.connect(master);
      an=ac.createAnalyser(); an.fftSize=2048; an.smoothingTimeConstant=0.35; fbuf=new Uint8Array(an.frequencyBinCount); music.connect(an);
      var len=ac.sampleRate*2, buf=ac.createBuffer(1,len,ac.sampleRate), d=buf.getChannelData(0), last=0;
      for(var i=0;i<len;i++){ var w=Math.random()*2-1; last=0.85*last+0.15*w; d[i]=(Math.random()<0.0008?(Math.random()*2-1):0)+w*0.55+last*0.45; }
      var ns=ac.createBufferSource(); ns.buffer=buf; ns.loop=true;
      noiseBP=ac.createBiquadFilter(); noiseBP.type="bandpass"; noiseBP.frequency.value=1800; noiseBP.Q.value=0.7;
      noiseG=ac.createGain(); noiseG.gain.value=0;
      ns.connect(noiseBP); noiseBP.connect(noiseG); noiseG.connect(master); ns.start();
    }
    // bass energy -> beat pulse for the globe's pink glow
    var lvlT=0, lvlV=0;
    function level(){ var tn=performance.now(); if(tn-lvlT<8) return lvlV; lvlT=tn; lvlV=level0(); return lvlV; }
    window.__ssRadioLevel=level;
    // expose AC + source node for cymatics analyser bridge
    window.__ssRadioAC=ac; window.__ssRadioNode=music;
    if(window.__ssCymaHook) window.__ssCymaHook(ac,music);
    function level0(){
      if(!on||!an||audio.paused){ pulse*=0.9; return pulse; }
      an.getByteFrequencyData(fbuf); var bw=ac.sampleRate/an.fftSize, a=Math.max(1,Math.floor(40/bw)), z=Math.ceil(150/bw), e=0;
      for(var k=a;k<=z;k++) e+=fbuf[k]; e/=(z-a+1);
      avg=avg*0.94+e*0.06; var t=performance.now();
      if(e>avg*1.18&&e>60&&t-lastBeat>230){ pulse=1; lastBeat=t; } else pulse*=0.88;
      lvl=lvl*0.8+(e/255)*0.2; return Math.max(pulse,lvl*0.35);
    }
    function link(u,txt){ return '<a href="'+esc(u)+'" target="_blank" rel="noopener">'+esc(txt)+' ↗</a>'; }
    function staticBurst(t,hold){ noiseG.gain.cancelScheduledValues(t); noiseG.gain.setValueAtTime(noiseG.gain.value,t); noiseG.gain.linearRampToValueAtTime(0.32,t+0.08);
      noiseBP.frequency.cancelScheduledValues(t); noiseBP.frequency.setValueAtTime(700,t); noiseBP.frequency.exponentialRampToValueAtTime(4200,t+0.45); noiseBP.frequency.exponentialRampToValueAtTime(1300,t+0.85);
      if(hold) noiseG.gain.linearRampToValueAtTime(0.0,t+1.4); }
    function playFile(f,key,amSound){
      var go=function(){ var t2=ac.currentTime;
        hp.frequency.cancelScheduledValues(t2); hp.frequency.setValueAtTime(950,t2); hp.frequency.exponentialRampToValueAtTime(amSound?180:30,t2+1.7);
        lp.frequency.cancelScheduledValues(t2); lp.frequency.setValueAtTime(1600,t2); lp.frequency.exponentialRampToValueAtTime(amSound?6500:18000,t2+1.7);
        music.gain.cancelScheduledValues(t2); music.gain.setValueAtTime(0,t2); music.gain.linearRampToValueAtTime(1,t2+0.6);
        noiseG.gain.cancelScheduledValues(t2); noiseG.gain.setValueAtTime(noiseG.gain.value,t2); noiseG.gain.linearRampToValueAtTime(amSound?0.018:0.0,t2+1.1);
        el.classList.remove("tuning"); };
      if(cur!==key){ cur=key; audio.src=f; audio.currentTime=0; } else if(audio.currentTime<2){ try{ audio.currentTime=0; }catch(e){} }   // primed in the tap: begin at the beginning
      var pr=audio.play(); if(pr&&pr.then) pr.then(go,function(){ el.classList.remove("tuning"); now.insertAdjacentHTML("beforeend",'<span class="r-err">This browser blocked the sound. Tap the city again.</span>'); }); else go();
    }
    function prime(f,key){ if(cur!==key){ cur=key; audio.src=f; audio.currentTime=0; } try{ var q=audio.play(); if(q&&q.catch) q.catch(function(){}); }catch(e){} }   // phones: an audio element may only be started from the tap itself (18 Nov 2026)
    function tune(i){
      if(!on) return; var p=P[i], t=ac.currentTime; cityEl.textContent=p.c.toUpperCase(); el.classList.add("tuning");
      music.gain.cancelScheduledValues(t); music.gain.setTargetAtTime(0,t,0.05);
      clearTimeout(timer);
      if(band==="FM"){
        var si=stationFor(p), f=freqFor(p,si), s=ST.st[si]; setNeedle(f); fq.textContent=B.FM.fmt(f);
        now.innerHTML='<span class="r-k">Now playing · FM</span><b>'+esc(s.t)+'</b><span class="r-a">'+esc(s.a)+' · '+esc(s.lb)+' · '+esc(s.y)+'</span><span class="r-links">'+link(s.u,s.ul)+(p.l.length?link(p.l[0][1],"Hear the set from this night"):"")+'</span>';
        staticBurst(t,false); prime(s.f,"fm:"+s.k); timer=setTimeout(function(){ playFile(s.f,"fm:"+s.k,false); }, reduce?250:800);
      } else {
        var fa=amFor(p); setNeedle(fa); fq.textContent=B.AM.fmt(fa); staticBurst(t,true);
        var rec=AMA[p.c];
        if(rec&&rec.length){ var r=rec[hash(String(Date.now()>>16))%rec.length];
          now.innerHTML='<span class="r-k">On air · AM · live set</span><b>'+esc(r.t)+'</b><span class="r-a">'+esc(r.a)+'</span><span class="r-links">'+(r.u?link(r.u,"The whole set"):"")+'</span>';
          prime(r.f,"am:"+r.f); timer=setTimeout(function(){ playFile(r.f,"am:"+r.f,true); }, reduce?250:800);
        } else if(p.l.length){
          now.innerHTML='<span class="r-k">AM · live sets</span><b>'+esc(p.c)+' has a set on record.</b><span class="r-a">Not on this frequency yet. Hear the whole set online:</span><span class="r-links">'+p.l.slice(0,4).map(function(l){ return link(l[1],l[0]); }).join("")+'</span>';
          timer=setTimeout(function(){ el.classList.remove("tuning"); audio.pause(); }, 900);
        } else {
          now.innerHTML='<span class="r-k">AM · live sets</span><b>Only static here.</b><span class="r-a">No recording from '+esc(p.c)+'. Try a pink ringed dot, or switch to FM.</span>';
          timer=setTimeout(function(){ el.classList.remove("tuning"); audio.pause(); }, 900);
        }
      }
    }
    function setBand(b){ band=b; Array.prototype.forEach.call(bands,function(x){ x.setAttribute("aria-pressed",String(x.getAttribute("data-b")===b)); });
      el.classList.toggle("am",b==="AM"); drawScale(); setNeedle(b==="FM"?97:1000);
      note.textContent=b==="FM"?"FM: 30-second excerpts from his own releases.":"AM: live sets, where a recording from that night exists.";
      if(on){ if(sel>=0) tune(sel); } else fq.textContent=b+" —"; }
    var userOff=false;   // the listener switched the radio off by hand: a tap on a city then leaves it off
    function power(){
      if(!AC){ now.innerHTML='<span class="r-err">This browser can\'t play the radio.</span>'; return; }
      on=!on; userOff=!on; pow.setAttribute("aria-pressed",String(on)); el.classList.toggle("on",on);
      pow.querySelector(".r-pl").textContent=on?"Radio on":"Turn on the radio";
      if(on){ if(!ac) build(); ac.resume(); try{ document.dispatchEvent(new CustomEvent("ss:audio",{detail:"radio"})); }catch(err){}
        if(sel<0){ var rec=[]; P.forEach(function(p,i){ if(p.l.length) rec.push(i); }); select(rec[Math.floor(Math.random()*rec.length)]); }
        else tune(sel); }
      else if(ac){ var t=ac.currentTime; music.gain.setTargetAtTime(0,t,0.08); noiseG.gain.setTargetAtTime(0,t,0.05);
        setTimeout(function(){ if(!on){ audio.pause(); ac.suspend(); } },400); fq.textContent=band+" —"; }
    }
    document.addEventListener("ss:audio",function(ev){ if(ev.detail!=="radio"&&on) power(); });
    new MutationObserver(function(){ if(on&&document.documentElement.getAttribute("data-side")!=="night") power(); }).observe(document.documentElement,{attributes:true,attributeFilter:["data-side"]});
    pow.addEventListener("click",power);
    Array.prototype.forEach.call(bands,function(x){ x.addEventListener("click",function(){ setBand(x.getAttribute("data-b")); }); });
    mute.addEventListener("click",function(){ muted=!muted; mute.setAttribute("aria-pressed",String(muted)); mute.textContent=muted?"Unmute":"Mute"; if(master) master.gain.value=muted?0:vol.value/100; });
    vol.addEventListener("input",function(){ if(master&&!muted) master.gain.value=vol.value/100; });
    document.addEventListener("visibilitychange",function(){ if(!ac) return; if(document.hidden) ac.suspend(); else if(on) ac.resume(); });
    drawScale(); setNeedle(97.0);
    return {tune:tune,level:level,power:power,isOn:function(){ return on; },wasOff:function(){ return userOff; }};
  })();
  resize(); requestAnimationFrame(loop);

  // the list
  var list=document.getElementById("gList"), q=document.getElementById("gQ"), cnt=document.getElementById("gCount"), region="All";
  var REG_ORDER=["Europe","Americas","Africa & Middle East","Asia & Oceania"];
  var REG_VIEW={"All":[-8,28],"Europe":[10,48],"Americas":[-85,15],"Africa & Middle East":[25,8],"Asia & Oceania":[120,10]};
  // streams without a fixed place: shown with the moon in the list
  var ON=[{"t":"Secret Moon","d":"Jan 2021","u":"https://www.youtube.com/watch?v=RGn1XxqKZfE"},{"t":"PartyMag Electronic Sessions × 3000 Grad","d":"Apr 2020","u":"https://www.youtube.com/watch?v=g1k_4xqwm_s"}];   // streams without a fixed place, from data/facts.json "online_ohne_ort" (source/secretmoon/apply.py)
  function render(){
    var term=(q.value||"").trim().toLowerCase(), html="", n=0;
    if(region==="All"){ var on=ON.filter(function(o){ return !term||(o.t+" "+o.d).toLowerCase().indexOf(term)>=0; });
      (function(){ var U=live347(UP347,4), M=live347(MOON347,2), row='<div class="gl-online" style="padding:.7em 0;border-bottom:1px solid rgba(255,255,255,.1)">';   // item 347
        U=U.filter(function(e){ return !term||(e.join(" ")).toLowerCase().indexOf(term)>=0; }); M=M.filter(function(e){ return !term||(e.join(" ")).toLowerCase().indexOf(term)>=0; });
        if(U.length){ html+='<h4 class="gl-reg">Coming up</h4>'; U.forEach(function(e){ html+=row+'<b style="color:#FF8CC6">\u2726</b> <b>'+esc(e[1])+'</b> <span class="gl-v">'+esc(e[3])+' \u00b7 '+esc(e[2])+', '+esc(e[0])+'</span>'+(e[5]?' <a class="gl-m" href="'+esc(e[5])+'" target="_blank" rel="noopener">Tickets \u2197</a>':'')+'</div>'; }); }
        if(M.length){ html+='<h4 class="gl-reg">On the moon</h4>'; M.forEach(function(e){ html+=row+'<b>\u2605 '+esc(e[0])+'</b> <span class="gl-v">'+esc(e[1])+'</span></div>'; }); } })();
      if(on.length){ html+='<h4 class="gl-reg">Online · no fixed place</h4>'; on.forEach(function(o){ html+='<div class="gl-online" style="padding:.7em 0;border-bottom:1px solid rgba(255,255,255,.1)"><b>🌙 '+esc(o.t)+'</b> <span class="gl-v">'+esc(o.d)+'</span>'+(o.u?' <a class="gl-m" href="'+esc(o.u)+'" target="_blank" rel="noopener">Watch ↗</a>':'')+'</div>'; }); } }
    REG_ORDER.forEach(function(rg){
      if(region!=="All"&&region!==rg) return;
      var by={}; P.forEach(function(p,i){ if(p.r!==rg) return;
        if(term&&(p.c+" "+p.k+" "+p.v).toLowerCase().indexOf(term)<0) return;
        (by[p.k]=by[p.k]||[]).push(i); });
      var ks=Object.keys(by).sort(function(a,b){ return by[b].length-by[a].length||a.localeCompare(b); });
      if(!ks.length) return;
      html+='<h4 class="gl-reg">'+esc(rg)+'</h4>';
      ks.forEach(function(k){ html+='<p class="gl-cty">'+esc(k)+' <span>'+by[k].length+'</span></p>';
        by[k].forEach(function(i){ var p=P[i]; n++;
          var m=(p.l.length?'<span class="gl-m">'+p.l.length+' listen</span>':'')+(p.w.length?'<span class="gl-m">'+p.w.length+' watch</span>':'');
          html+='<button type="button" class="gl-row'+(i===sel?' on':'')+'" id="gr'+i+'" data-i="'+i+'"><b>'+esc(p.c)+'</b><span class="gl-v">'+esc(p.v)+'</span>'+m+'</button>'; }); });
    });
    list.innerHTML=html||'<p class="gl-none">No city matches “'+esc(term)+'”.</p>';
    cnt.textContent=n+(n===1?" place":" places");
  }
  list.addEventListener("click",function(ev){ var b=ev.target.closest(".gl-row"); if(!b) return; select(+b.getAttribute("data-i")); if(window.innerWidth<900) cv.scrollIntoView({behavior:reduce?"auto":"smooth",block:"center"}); });
  list.addEventListener("mouseover",function(ev){ var b=ev.target.closest(".gl-row"); hover=b?+b.getAttribute("data-i"):-1; });
  q.addEventListener("input",render);
  Array.prototype.forEach.call(document.querySelectorAll(".gl-tab"),function(t){ t.addEventListener("click",function(){
    region=t.getAttribute("data-r");
    Array.prototype.forEach.call(document.querySelectorAll(".gl-tab"),function(x){ x.setAttribute("aria-pressed",String(x===t)); });
    var v=REG_VIEW[region]; flyTo(v[0],v[1]); render(); }); });
  render();
})();

(function(){
  /* items 110 and 111: the stethoscope hangs from the pointer, the LED bow is always lit */
  // Day:   the page draws the stethoscope (item 113, design B "Listening"): the chest piece is the pointer, as if you
  //        listen to the page with it. The tube is a soft rope that trails and whips behind the hand and hangs down
  //        when the hand rests; the ear pieces swing at its end. A click sends rings out of the chest piece.
  // Night: the bow's LEDs are always on. Five effects (rainbow scanner, beat pulse, twin comets, sparkle, colour wipe);
  //        a click moves on to the next one, and so does every twelfth second. window.__ssLed(i,n) gives the colour
  //        of LED i of n right now, so the bows in the games show the same light.
  // Mouse only. With "reduce motion", on touch, or with ss-cursorfx switched off, the plain cursors stay as they were.
  var root=document.documentElement, MODES=5, mode=0, tm=performance.now();
  function frac(v){ return v-Math.floor(v); }
  function beatLv(now){ var v=0; try{ if(typeof window.__ssRadioLevel==="function") v=+window.__ssRadioLevel()||0; }catch(e){}
    if(v>0.05) return Math.min(1,v); return Math.exp(-frac(now/1000*2.0667)*5); }
  window.__ssLed=function(i,n,now){
    now=now||performance.now(); if(now-tm>12000){ tm=now; mode=(mode+1)%MODES; }
    var t=now/1000, u=n>1?i/(n-1):0, b=0, h=0, ph, pos, d, k;
    if(mode===0){ ph=(t*0.9)%2; pos=(ph<1?ph:2-ph); d=Math.abs(u-pos)*(n-1); b=Math.max(0.1,1-d/3.2); h=(u*300+t*90)%360; }
    else if(mode===1){ k=beatLv(now); b=0.18+0.82*k*(0.55+0.45*Math.sin(u*9.42-t*6)); h=318+22*Math.sin(u*6.283+t*2); }
    else if(mode===2){ pos=frac(t*0.55); d=Math.min(Math.abs(u-pos),1-Math.abs(u-pos))*(n-1); b=Math.max(0,1-d/3);
      pos=frac(t*0.55+0.5); k=Math.min(Math.abs(u-pos),1-Math.abs(u-pos))*(n-1); k=Math.max(0,1-k/3); h=b>=k?190:45; b=Math.max(0.1,b,k); }
    else if(mode===3){ k=Math.floor(t*7); ph=frac(Math.sin(i*12.9898+k*78.233)*43758.5453); b=ph>0.7?1-frac(t*7)*0.6:0.14; h=frac(Math.sin(i*3.17+k*1.3)*917.3)*360; }
    else { k=Math.floor(t*0.8); ph=frac(t*0.8); b=u<=ph?1:0.16; h=((u<=ph?k:k-1)*67+u*30+3600)%360; }
    return {h:Math.round((h+360)%360), l:Math.round(52+26*b), b:b};
  };
  window.__ssLedNext=function(){ tm=performance.now(); mode=(mode+1)%MODES; return mode; };

  var calm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine=window.matchMedia&&window.matchMedia("(pointer: fine)").matches;
  var off=false; try{ off=localStorage.getItem("ss-cursorfx")==="off"; }catch(e){}
  if(calm||!fine||off||!window.requestAnimationFrame) return;

  var bow=document.getElementById("bowfx"), leds=bow?bow.querySelectorAll(".led"):[], N=leds.length;
  /* item 113: the tube is a rope */
  var st=document.createElement("div"); st.id="stethfx"; st.setAttribute("aria-hidden","true");
  var sc2=document.createElement("canvas"), SZ=176, HF=SZ/2, DPR=Math.min(2,window.devicePixelRatio||1); sc2.width=SZ*DPR; sc2.height=SZ*DPR; st.appendChild(sc2);
  document.body.appendChild(st);
  var g2=sc2.getContext("2d"); g2.setTransform(DPR,0,0,DPR,0,0);
  var RN=15, SEG=3.1, RG=0.16, RD=0.955, RP=[], rings2=[], GOLD2="#8E6F1A", PALE2="#DFC166";
  function rope0(){ RP.length=0; for(var i=0;i<RN;i++) RP.push({x:x,y:y+i*SEG,ox:x,oy:y+i*SEG}); }
  function ropeStep(){ var i,j,p,q,vx,vy,dx,dy,d,f,w,e=0;
    for(i=1;i<RN;i++){ p=RP[i]; vx=(p.x-p.ox)*RD; vy=(p.y-p.oy)*RD; p.ox=p.x; p.oy=p.y; p.x+=vx; p.y+=vy+RG*(i===RN-1?1.5:1); }
    for(j=0;j<8;j++){ RP[0].x=x; RP[0].y=y;
      for(i=1;i<RN;i++){ p=RP[i-1]; q=RP[i]; dx=q.x-p.x; dy=q.y-p.y; d=Math.sqrt(dx*dx+dy*dy)||0.001; f=(d-SEG)/d;
        if(i===1){ q.x-=dx*f; q.y-=dy*f; } else { w=(i===RN-1)?0.25:0.5; p.x+=dx*f*(1-w); p.y+=dy*f*(1-w); q.x-=dx*f*w; q.y-=dy*f*w; } } }
    for(i=1;i<RN;i++){ p=RP[i]; e+=Math.abs(p.x-p.ox)+Math.abs(p.y-p.oy); } return e; }
  function ropePath(wd){ var i,ox=x-HF,oy=y-HF; g2.beginPath(); g2.moveTo(RP[0].x-ox,RP[0].y-oy);
    for(i=1;i<RN-1;i++) g2.quadraticCurveTo(RP[i].x-ox,RP[i].y-oy,(RP[i].x+RP[i+1].x)/2-ox,(RP[i].y+RP[i+1].y)/2-oy);
    g2.lineTo(RP[RN-1].x-ox,RP[RN-1].y-oy); g2.lineWidth=wd; g2.stroke(); }
  function earPath(wd){ g2.beginPath(); g2.moveTo(0,0); g2.bezierCurveTo(-1.5,6,1,12,6,13); g2.bezierCurveTo(11,12,13.5,6,12,0); g2.lineWidth=wd; g2.stroke(); }
  function stethDraw(now){ var e=RP[RN-1], q=RP[RN-3], ox=x-HF, oy=y-HF, i, r, k, a, pr=5.2*(1+0.16*pop);
    g2.clearRect(0,0,SZ,SZ); g2.lineCap="round"; g2.lineJoin="round";
    g2.strokeStyle="#fff"; ropePath(4.2); g2.strokeStyle=GOLD2; ropePath(2);
    a=Math.atan2(e.y-q.y,e.x-q.x)+Math.PI/2; g2.save(); g2.translate(e.x-ox,e.y-oy); g2.rotate(a); g2.translate(-6,-13);      // the ear pieces at the end of the tube
    g2.strokeStyle="#fff"; earPath(4.4); g2.strokeStyle=GOLD2; earPath(2.2);
    g2.fillStyle="#fff"; g2.beginPath(); g2.arc(0,0,2.6,0,7); g2.arc(12,0,2.6,0,7); g2.fill(); g2.fillStyle=GOLD2; g2.beginPath(); g2.arc(0,0,1.7,0,7); g2.fill(); g2.beginPath(); g2.arc(12,0,1.7,0,7); g2.fill(); g2.restore();
    g2.fillStyle="#fff"; g2.beginPath(); g2.arc(HF,HF,pr+1.6,0,7); g2.fill(); g2.fillStyle=GOLD2; g2.beginPath(); g2.arc(HF,HF,pr,0,7); g2.fill();   // the chest piece is the pointer
    g2.fillStyle=PALE2; g2.beginPath(); g2.arc(HF,HF,pr*0.55,0,7); g2.fill(); g2.fillStyle=GOLD2; g2.beginPath(); g2.arc(HF,HF,pr*0.2,0,7); g2.fill();
    for(i=rings2.length-1;i>=0;i--){ k=Math.max(0,(now-rings2[i])/620); if(k>=1){ rings2.splice(i,1); continue; } r=1-Math.pow(1-k,3);
      g2.strokeStyle=PALE2; g2.lineWidth=1.4; g2.globalAlpha=0.85*(1-k); g2.beginPath(); g2.arc(HF,HF,5+26*r,0,7); g2.stroke(); g2.globalAlpha=0.5*(1-k); g2.beginPath(); g2.arc(HF,HF,5+14*r,0,7); g2.stroke(); g2.globalAlpha=1; } }

  var x=-99, y=-99, has=false, tgt=null, free=false, raf=0, lastMove=0, idleT=0;
  var pop=0, stOn=false, bowOn=false, moving=0;
  function night(){ return root.getAttribute("data-side")==="night"; }
  function look(el){ if(el===tgt) return; tgt=el; free=false; try{ free=!!el&&getComputedStyle(el).cursor==="none"; }catch(e){} }
  function vis(){
    var n=night(), s=has&&free&&!n, b=has&&free&&n&&!!bow;
    if(s!==stOn){ stOn=s; st.style.opacity=s?"1":"0"; }
    if(b!==bowOn){ bowOn=b; bow.style.opacity=b?"1":"0"; if(!b) bow.style.transform=""; }
  }
  function place(){ st.style.transform="translate3d("+(x-HF)+"px,"+(y-HF)+"px,0)"; if(bow){ bow.style.left=(x-27)+"px"; bow.style.top=(y-3)+"px"; } }
  function frame(now){
    raf=0; if(document.hidden) return;
    var i, q, c, k, keep=false;
    if(stOn&&RP.length){
      moving=ropeStep(); stethDraw(now);
      if(moving>0.25||rings2.length||pop>0.01||now-lastMove<300) keep=true;
    }
    if(bowOn){
      k=now-lastMove>4000?0.6:1;
      for(i=0;i<N;i++){ q=window.__ssLed(i,N,now); c=leds[i]; if(!(window.__ssLedPaint&&window.__ssLedPaint(c,i,q,k))){ c.style.fill=(q.c||"hsl("+q.h+",100%,"+q.l+"%)"); c.style.opacity=((0.16+0.84*q.b)*k).toFixed(3); c.setAttribute("r",(0.6+0.75*q.b).toFixed(2)); }   /* item 164 */ }
      bow.style.transform="scale("+(1+0.7*pop).toFixed(3)+")";
      keep=true;
    }
    pop*=0.86; if(pop<0.01) pop=0;
    if(!keep) return;
    if(bowOn&&now-lastMove>4000&&!stOn){ clearTimeout(idleT); idleT=setTimeout(wake,70); }     // a resting bow glows at an easy pace
    else raf=requestAnimationFrame(frame);
  }
  function wake(){ if(!raf) raf=requestAnimationFrame(frame); }
  function live(){ if(!root.classList.contains("ptr-live")) root.classList.add("ptr-live"); }

  window.addEventListener("pointermove",function(ev){
    if(ev.pointerType!=="mouse") return;
    var jump=!has||!RP.length||Math.abs(ev.clientX-x)+Math.abs(ev.clientY-y)>400;
    x=ev.clientX; y=ev.clientY; has=true; lastMove=performance.now(); if(jump) rope0();
    live(); look(ev.target); place(); vis(); wake();
  },{passive:true,capture:true});
  window.addEventListener("pointerdown",function(ev){
    if(ev.pointerType!=="mouse") return;
    pop=1; if(night()) window.__ssLedNext(); else rings2.push(performance.now());
    lastMove=performance.now(); wake();
  },{passive:true,capture:true});
  function again(){ if(!has) return; tgt=null; look(document.elementFromPoint(x,y)); vis(); wake(); }
  var sc=0; window.addEventListener("scroll",function(){ if(sc) return; sc=requestAnimationFrame(function(){ sc=0; again(); }); },{passive:true});
  document.addEventListener("mouseleave",function(){ has=false; vis(); });
  document.addEventListener("mouseenter",function(){ tgt=null; });
  document.addEventListener("visibilitychange",function(){ if(!document.hidden) wake(); });
  new MutationObserver(function(){ if(has) rope0(); again(); }).observe(root,{attributes:true,attributeFilter:["data-side"]});
})();

(function(){
  var AC=window.AudioContext||window.webkitAudioContext; if(!AC) return;
  var root=document.documentElement, ac=null, last=root.getAttribute("data-side");
  function beat(c,out,t,f,g){ var o=c.createOscillator(), e=c.createGain();
    o.type="sine"; o.frequency.setValueAtTime(f*1.6,t); o.frequency.exponentialRampToValueAtTime(f,t+0.09);
    e.gain.setValueAtTime(0.0001,t); e.gain.exponentialRampToValueAtTime(g,t+0.012); e.gain.exponentialRampToValueAtTime(0.0001,t+0.2);
    o.connect(e); e.connect(out); o.start(t); o.stop(t+0.25); }
  function heart(c,out,t){ beat(c,out,t,58,0.9); beat(c,out,t+0.2,50,0.6); }
  function chord(c,out,t){ var lp=c.createBiquadFilter(); lp.type="lowpass"; lp.Q.value=0.7;
    lp.frequency.setValueAtTime(380,t); lp.frequency.exponentialRampToValueAtTime(2400,t+0.5); lp.frequency.exponentialRampToValueAtTime(900,t+1.4);
    var bus=c.createGain(); bus.gain.setValueAtTime(0.0001,t); bus.gain.exponentialRampToValueAtTime(0.32,t+0.35); bus.gain.exponentialRampToValueAtTime(0.0001,t+1.5);
    lp.connect(bus); bus.connect(out);
    [146.83,220,293.66,349.23,440].forEach(function(f,i){ [-6,6].forEach(function(dt){ var o=c.createOscillator(); o.type="sawtooth"; o.frequency.value=f; o.detune.value=dt+(i%2?3:-3);
      var g=c.createGain(); g.gain.value=0.07; o.connect(g); g.connect(lp); o.start(t); o.stop(t+1.55); }); }); }
  function bow(c,out,t){ var o=c.createOscillator(), vib=c.createOscillator(), vg=c.createGain(), bp=c.createBiquadFilter(), e=c.createGain();
    o.type="sawtooth"; o.frequency.value=587.33; vib.frequency.value=5.6; vg.gain.setValueAtTime(0,t); vg.gain.linearRampToValueAtTime(6,t+0.5);
    vib.connect(vg); vg.connect(o.frequency); bp.type="bandpass"; bp.frequency.value=1900; bp.Q.value=0.9;
    e.gain.setValueAtTime(0.0001,t); e.gain.exponentialRampToValueAtTime(0.16,t+0.28); e.gain.exponentialRampToValueAtTime(0.0001,t+1.25);
    o.connect(bp); bp.connect(e); e.connect(out); o.start(t); vib.start(t); o.stop(t+1.3); vib.stop(t+1.3); }
  function monitor(c,out,t){ var o=c.createOscillator(), e=c.createGain(); o.type="sine"; o.frequency.value=987.77;
    e.gain.setValueAtTime(0.0001,t); e.gain.exponentialRampToValueAtTime(0.12,t+0.01); e.gain.setValueAtTime(0.12,t+0.11); e.gain.exponentialRampToValueAtTime(0.0001,t+0.16);
    o.connect(e); e.connect(out); o.start(t); o.stop(t+0.2); }
  function fade(c,out,t){ var lp=c.createBiquadFilter(); lp.type="lowpass"; lp.frequency.setValueAtTime(1600,t); lp.frequency.exponentialRampToValueAtTime(200,t+0.45);
    var bus=c.createGain(); bus.gain.setValueAtTime(0.22,t); bus.gain.exponentialRampToValueAtTime(0.0001,t+0.5); lp.connect(bus); bus.connect(out);
    [220,277.18,329.63].forEach(function(f){ var o=c.createOscillator(); o.type="triangle"; o.frequency.value=f; o.connect(lp); o.start(t); o.stop(t+0.55); }); }
  function play(c,out,toNight,t){ if(toNight){ heart(c,out,t); chord(c,out,t+0.32); bow(c,out,t+0.42); } else { fade(c,out,t); heart(c,out,t+0.3); monitor(c,out,t+0.78); } }
  window.__ssSwitchSound=play;   // also used to render the preview files
  function go(want){ var side=want||root.getAttribute("data-side"); if(side===last) return; last=side;
    var off=false; try{ off=localStorage.getItem("ss-sound")==="off"; }catch(e){}
    if(off) return;
    try{ if(!ac) ac=new AC(); if(ac.state==="suspended") ac.resume();
      var comp=ac.createDynamicsCompressor(), master=ac.createGain(); master.gain.value=0.55; comp.connect(master); master.connect(ac.destination);
      play(ac,comp,side==="night",ac.currentTime+0.02); }catch(e){}
    try{ if(navigator.vibrate) navigator.vibrate(side==="night"?[14,70,10]:[10,60,14,120,6]); }catch(e){} }
  ["btnDay","btnNight"].forEach(function(id){ var b=document.getElementById(id); if(b) b.addEventListener("click",function(){ go(id==="btnNight"?"night":"day"); }); });
})();

(function(){
  var labs=document.querySelectorAll(".flab"); if(!labs.length) return;
  var AC=window.AudioContext||window.webkitAudioContext, ac=null, active=null;
  var calm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var coarse=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches;
  var FMIN=1, FMAX=45;
  function band(f){ return f<4?"delta":f<=8?"theta":f<12?"alpha":f<30?"beta":"gamma"; }
  function toF(v){ return FMIN*Math.pow(FMAX/FMIN,v/1000); }
  function toV(f){ return Math.round(1000*Math.log(f/FMIN)/Math.log(FMAX/FMIN)); }
  Array.prototype.forEach.call(labs,function(lab){
    var cv=lab.querySelector(".fl-cv"), cx=cv.getContext("2d"), inp=lab.querySelector(".fl-in"), read=lab.querySelector(".fl-read"), play=lab.querySelector(".fl-play"), pres=lab.querySelectorAll(".fl-pre");
    var f=6, mode="beat", visible=false, W=0, H=0, dpr=1, snd=null, colA="#E4007C", colF="#fff", colM="#999", colL="rgba(255,255,255,.15)";
    function colours(){ var cs=getComputedStyle(lab); colA=cs.getPropertyValue("--accent").trim()||colA; colF=cs.getPropertyValue("--fg").trim()||colF; colM=cs.getPropertyValue("--muted").trim()||colM; colL=cs.getPropertyValue("--line").trim()||colL; }
    function size(){ dpr=Math.min(coarse?1.5:2,window.devicePixelRatio||1); W=Math.round(cv.clientWidth*dpr); H=Math.round(cv.clientHeight*dpr); cv.width=W; cv.height=H; colours(); }
    // Schumann switch and pitch fader
    var schBtn=lab.querySelector(".fl-sch"), sst=lab.querySelector(".fl-sst"), pin=lab.querySelector(".fl-pin"), pr=lab.querySelector(".fl-pr"), labId="lab-"+lab.getAttribute("data-p");
    var sch=false, pitch=0, SCH=[[7.83,1],[14.3,0.5],[20.8,0.33],[27.3,0.22],[33.8,0.16]], SCHW=0, schN=-1; SCH.forEach(function(h){ SCHW+=h[1]; });   // schN: -1 = all five together, 0..4 = one overtone alone
    function kf(){ return Math.pow(2,pitch/1200); }
    function envAt(tt){ if(sch&&schN>=0) return 0.5+0.5*Math.cos(2*Math.PI*SCH[schN][0]*tt);
      if(sch){ var q=0; for(var i=0;i<SCH.length;i++) q+=SCH[i][1]*Math.cos(2*Math.PI*SCH[i][0]*tt); return 0.5+0.5*q/SCHW; }
      return mode==="club"?Math.exp(-((tt*f)%1)*7):0.5+0.5*Math.cos(2*Math.PI*f*tt); }
    function text(){ var bpm=f*60, b=band(f);
      read.innerHTML=sch&&schN>=0?"<em>Schumann</em> · <b>"+SCH[schN][0]+" Hz</b> · "+b+" band · "+(schN?"overtone "+schN+" of 4":"the fundamental")+" alone"
        :sch?"<em>Schumann</em> · <b>7.83 Hz</b> · theta band · + 14.3 · 20.8 · 27.3 · 33.8 Hz"
        :(mode==="club"?"<em>124 BPM</em> · ":"")+"<b>"+(f<10?f.toFixed(2):f.toFixed(1))+" Hz</b> · "+b+" band · = "+Math.round(bpm)+" BPM";
      var base=(sch?100:mode==="club"?110:200)*kf(), st=pitch/100;
      pr.textContent=(st>0?"+":st<0?"−":"±")+Math.abs(st).toFixed(1)+" st · "+(base<100?base.toFixed(1):Math.round(base))+" Hz"; }
    function setF(nf,nm,keep){ var old=f; f=nf; mode=nm||"beat"; if(sch&&!keep){ sch=false; schUI(); } if(gx&&Math.abs(Math.log(old/f))>0.25){ for(var i=0;i<PN;i++){ gx[i]+=(Math.random()-0.5)*0.25; gy[i]+=(Math.random()-0.5)*0.25; } } inp.value=toV(f); text();
      Array.prototype.forEach.call(pres,function(p){ var pf=+p.getAttribute("data-f"); p.setAttribute("aria-pressed",String(Math.abs(pf-f)<0.05&&p.getAttribute("data-m")===mode)); });
      if(snd) retune(); if(calm) wake(); }
    function draw(now){
      if(!W) size(); cx.clearRect(0,0,W,H);
      var t=calm?0:now/1000, mid=H*0.44, amp=H*0.3, span=2, x0=0;
      // grid
      cx.strokeStyle=colL; cx.lineWidth=1; for(var s=0;s<=4;s++){ var gx=W*s/4; cx.beginPath(); cx.moveTo(gx,mid-amp-8*dpr); cx.lineTo(gx,mid+amp+8*dpr); cx.stroke(); }
      cx.beginPath(); cx.moveTo(0,mid); cx.lineTo(W,mid); cx.stroke();
      // waveform: a visible carrier shaped by the chosen frequency
      cx.beginPath(); var N=Math.min(coarse?420:1400,W);
      var cf=(mode==="club"&&!sch?9:22)*Math.sqrt(kf());                       // the visible carrier follows the pitch fader
      for(var i=0;i<=N;i++){ var x=W*i/N, tt=span*i/N+t, env=envAt(tt);
        var car=Math.sin(2*Math.PI*cf*tt+(mode==="club"&&!sch?Math.exp(-((tt*f)%1)*5)*6:0));
        var y=mid-amp*env*car; i?cx.lineTo(x,y):cx.moveTo(x,y); }
      cx.strokeStyle=colA; cx.lineWidth=1.6*dpr; cx.stroke();
      // envelope
      cx.beginPath(); for(var j=0;j<=N;j++){ var x2=W*j/N, t2=span*j/N+t, e2=envAt(t2); var y2=mid-amp*e2; j?cx.lineTo(x2,y2):cx.moveTo(x2,y2); }
      cx.strokeStyle=colF; cx.globalAlpha=.45; cx.lineWidth=1*dpr; cx.stroke(); cx.globalAlpha=1;
      // band ruler 1-45 Hz
      var ry=H-22*dpr, bands=[[1,4,"delta"],[4,8,"theta"],[8,12,"alpha"],[12,30,"beta"],[30,45,"gamma"]];
      function rx(v){ return W*Math.log(v/FMIN)/Math.log(FMAX/FMIN); }
      cx.font=(10*dpr)+"px 'IBM Plex Mono',ui-monospace,monospace";
      bands.forEach(function(b,k){ var a=rx(b[0]), c=rx(b[1]); cx.fillStyle=b[2]===band(f)?colA:colL; cx.globalAlpha=b[2]===band(f)?0.35:1; cx.fillRect(a+1,ry,c-a-2,6*dpr); cx.globalAlpha=1;
        cx.fillStyle=b[2]===band(f)?colF:colM; cx.fillText(b[2],a+3*dpr,ry+18*dpr); });
      var mx=rx(f); cx.fillStyle=colA; cx.beginPath(); cx.moveTo(mx,ry-2*dpr); cx.lineTo(mx-5*dpr,ry-10*dpr); cx.lineTo(mx+5*dpr,ry-10*dpr); cx.closePath(); cx.fill();
      if(sch){ cx.globalAlpha=schN<0?0.6:0.28; for(var h=0;h<SCH.length;h++){ if(h===(schN<0?0:schN)) continue; var hx=rx(SCH[h][0]); cx.beginPath(); cx.moveTo(hx,ry-2*dpr); cx.lineTo(hx-3*dpr,ry-7*dpr); cx.lineTo(hx+3*dpr,ry-7*dpr); cx.closePath(); cx.fill(); } cx.globalAlpha=1; }
      cx.fillStyle=colM; cx.fillText("2 seconds",W-cx.measureText("2 seconds").width,12*dpr);
    }

    // ---- cymatics: grains settle on the nodal lines of a vibrating plate ----
    var cy=lab.querySelector(".fl-cy"), cc=cy.getContext("2d"), cap=lab.querySelector(".fl-cyc"), CW=0, isDay=lab.getAttribute("data-p")==="d";
    var PN=0, gx=null, gy=null, cyLast=0, cyK=null; /* item 154: the plate follows the tone you hear, by plate physics */ function cyStir(){ if(!gx) return; for(var i=0;i<PN;i++){ gx[i]+=(Math.random()-0.5)*0.12; gy[i]+=(Math.random()-0.5)*0.12; } } var SQM=[]; (function(){ for(var a=1;a<=11;a++) for(var b=a+1;b<=12;b++) SQM.push([a,b,a*a+b*b]); })(); var CIM=[]; (function(){ for(var a=3;a<=12;a++) for(var c=0;c<=4;c++) CIM.push([a,c,(a+2*c)*(a+2*c)*(1+0.012*a)]); })(); var F0SQ=200/29, F0CI=200/(64*1.048), QW=0.035; function toneNow(){ var kk=kf(); return sch?100*kk:mode==="club"?110*kk:200*kk+f/2; } function pick(list,s){ var best=list[0], bd=1e9; for(var i=0;i<list.length;i++){ var d=Math.abs(Math.log(s/list[i][2])); if(d<bd){ bd=d; best=list[i]; } } return {a:best[0],b:best[1],key:best[0]+"-"+best[1],res:1/(1+Math.pow(bd/QW,2))}; }
    var SQ=[[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5],[4,5],[1,6],[5,6],[3,7],[5,7]];
    function cySize(){ CW=Math.round(cy.clientWidth*dpr); if(!CW) return; cy.width=CW; cy.height=CW; PN=CW>500?3200:CW>300?2400:1500; if(coarse) PN=Math.min(PN,1800); scatter(); }
    function scatter(){ gx=new Float32Array(PN); gy=new Float32Array(PN); for(var i=0;i<PN;i++){ var a=Math.random()*6.283, r=Math.sqrt(Math.random()); if(isDay){ gx[i]=Math.random()*2-1; gy[i]=Math.random()*2-1; } else { gx[i]=Math.cos(a)*r; gy[i]=Math.sin(a)*r; } } }
    function beatNow(t){
      if(snd&&mode==="club") return Math.exp(-((t*f)%1)*6);
      if(snd) return 0.35+0.35*Math.cos(2*Math.PI*f*t);
      if(window.__ssRadioLevel){ var v=window.__ssRadioLevel(); if(v>0.05) return v; }
      return isDay?0:0.75*Math.exp(-((t*2.0667)%1)*6);            // idle: the night still breathes at 124 BPM
    }
    function cyDraw(now){
      if(!CW||!gx) return; var t=now/1000, pulse=beatNow(t), PI=Math.PI;
      var drv=toneNow(), md=isDay?pick(SQM,drv/F0SQ):pick(CIM,drv/F0CI), n, m, n2, kr, kr2, rot, res=md.res;
      if(md.key!==cyK){ if(cyK!==null) cyStir(); cyK=md.key; }
      if(isDay){ n=md.a; m=md.b; cap.textContent="Chladni plate · mode "+n+"–"+m+" · "+Math.round(drv)+" Hz"; }
      else { n=md.a; n2=n; kr=md.b+1; kr2=kr; rot=t*0.04+0.12*pulse;
        cap.textContent="Mandala · "+n+"-fold · pulsing at "+(mode==="club"||!snd?"124 BPM":(f<10?f.toFixed(1):Math.round(f))+" Hz"); }
      /* item 105: the clone's plate */ if(isDay){ cc.fillStyle="rgb(251,250,246)"; } else { cc.fillStyle="rgba(6,5,6,0.32)"; } cc.fillRect(0,0,CW,CW);
      var half=CW/2, sc=half*(isDay?0.96:0.94*(1+0.035*pulse)), base=isDay?0.0012:0.0014, J=(isDay?0.05*(snd?0.55+0.45*pulse/0.7:1):0.045+0.035*pulse)*(0.15+0.85*res);   /* item 154: hard near a resonance, slow between two; the drive swells with the pulse */
      cc.fillStyle=isDay?"rgba(142,111,26,0.85)":(pulse>0.5?"rgba(255,90,170,0.95)":"rgba(228,0,124,0.85)");
      var sz=isDay?Math.max(1,0.95*dpr):Math.max(1,1.15*dpr);
      if(isDay){ cc.strokeStyle="rgba(142,111,26,.25)"; cc.lineWidth=Math.max(1,dpr); cc.strokeRect(half-sc,half-sc,2*sc,2*sc); }
      for(var i=0;i<PN;i++){ var x=gx[i], y=gy[i], v;
        if(isDay){ var X=(x+1)/2, Y=(y+1)/2; v=Math.cos(n*PI*X)*Math.cos(m*PI*Y)-Math.cos(m*PI*X)*Math.cos(n*PI*Y); }
        else { var r=Math.sqrt(x*x+y*y), th=Math.atan2(y,x); v=Math.sin(kr*PI*r)*Math.cos(n*th+rot);   /* item 154: one mode of a round plate, n diameters, kr-1 circles */ }
        var st=J*Math.abs(v)+base; x+=(Math.random()-0.5)*st*2; y+=(Math.random()-0.5)*st*2;
        if(isDay){ if(x<-1)x=-1-(x+1); if(x>1)x=1-(x-1); if(y<-1)y=-1-(y+1); if(y>1)y=1-(y-1); }
        else { var rr=x*x+y*y; if(rr>1){ var q=1/Math.sqrt(rr); x*=q*0.99; y*=q*0.99; } }
        gx[i]=x; gy[i]=y; cc.fillRect(half+x*sc-sz/2,half+y*sc-sz/2,sz,sz); }
      if(!isDay&&pulse>0.6){ cc.strokeStyle="rgba(255,255,255,"+(0.25*(pulse-0.6)).toFixed(3)+")"; cc.lineWidth=1.5*dpr; cc.beginPath(); cc.arc(half,half,sc*1.02,0,7); cc.stroke(); } if(window.__ss162){ try{ window.__ss162(cc,CW,half,sc,isDay,pulse,res,now,dpr,isDay?0:n); }catch(e){} }   /* item 162: the LED bow on the plate */
    }
    if(calm) cap.textContent=isDay?"Chladni plate · mode 3–5 · a still picture":"Mandala · 6-fold · a still picture";
    var running=false;
    var lastT=0, ema=16, frn=0;
    function loop(now){ if(!visible||document.hidden){ running=false; return; } draw(now); if(calm){ running=false; return; }
      lastT=now; var c0=performance.now(); cyDraw(now);
      ema+=((performance.now()-c0)-ema)*0.05; if(++frn>60&&ema>9&&PN>800){ PN=Math.round(PN*0.78); frn=0; }   // slow device: carry fewer grains. Measured on the drawing itself, not on the gap between frames: a phone that caps its frame rate (battery saver) is not slow (18 Nov 2026)
      requestAnimationFrame(loop); }
    function wake(){ if(!running&&visible&&!document.hidden){ running=true; lastT=0; requestAnimationFrame(loop); } }
    document.addEventListener("visibilitychange",wake);
    // sound
    function ctx(){ var SSA=window.SSAudio, shared=SSA?SSA.ctx():null; if(shared){ ac=shared; return ac; } if(!ac){ ac=new AC(); } if(ac.state==="suspended") ac.resume(); return ac; }
    function startSnd(){ var c=ctx(), out=c.createGain(); out.gain.setValueAtTime(0,c.currentTime); out.gain.setTargetAtTime(coarse?0.18:0.09,c.currentTime,0.12); out.connect((window.SSAudio?window.SSAudio.out(c):c.destination));   // a phone speaker is small: twice the gain
      snd={out:out,nodes:[],car:[],timer:0,kind:"",amp:null}; build(); try{ document.dispatchEvent(new CustomEvent("ss:audio",{detail:labId})); }catch(e){} }
    function build(){ var c=ac, s=snd, k=kf(); /* item 123: a change of sound crossfades on two buses, no click */ if(s.nodes.length||s.timer){ var oN=s.nodes, oOut=s.out, oAmp=s.amp, t0=c.currentTime, nOut=c.createGain(); clearInterval(s.timer); s.timer=0; oOut.gain.setTargetAtTime(0,t0,0.03); setTimeout(function(){ oN.forEach(function(n){ try{ n.stop(); }catch(e){} }); try{ oOut.disconnect(); }catch(e){} if(oAmp){ try{ oAmp.disconnect(); }catch(e){} } },260); nOut.gain.setValueAtTime(0,t0); nOut.gain.setTargetAtTime(coarse?0.18:0.09,t0+0.02,0.05); nOut.connect((window.SSAudio?window.SSAudio.out(c):c.destination)); s.out=nOut; } s.nodes=[]; s.car=[]; s.amp=null;
      if(sch){ s.kind="sch";                                                  // a low drone whose loudness follows 7.83 Hz and its overtones
        var amp=c.createGain(); amp.gain.value=0.5; amp.connect(s.out); s.amp=amp;
        [[100,"sine",0.8],[150,"triangle",0.2],[200,"sine",0.28]].forEach(function(d){ var o=c.createOscillator(), g=c.createGain(); o.type=d[1]; o.frequency.value=d[0]*k; g.gain.value=d[2]; o.connect(g); g.connect(amp); o.start(); s.nodes.push(o); s.car.push([o,d[0],0]); });
        s.lfo=[]; lfos();
      } else if(mode==="club"){ s.kind="club"; var next=c.currentTime+0.05;
        s.timer=setInterval(function(){ while(next<c.currentTime+0.15){ var o=c.createOscillator(), g=c.createGain(), kk=kf(); o.frequency.setValueAtTime(140*kk,next); o.frequency.exponentialRampToValueAtTime(48*kk,next+0.13);
          g.gain.setValueAtTime(1.6,next); g.gain.exponentialRampToValueAtTime(0.001,next+0.4); o.connect(g); g.connect(s.out); o.start(next); o.stop(next+0.45); next+=1/f; } },30);
        var pad=c.createOscillator(), pg=c.createGain(); pad.frequency.value=110*k; pg.gain.value=0.25; pad.connect(pg); pg.connect(s.out); pad.start(); s.nodes.push(pad); s.car.push([pad,110,0]);
      } else { s.kind="beat"; var a=c.createOscillator(), b=c.createOscillator(); a.frequency.value=200*k; b.frequency.value=200*k+f; a.connect(s.out); b.connect(s.out); a.start(); b.start(); s.nodes.push(a,b); s.car.push([a,200,0],[b,200,1]); } }
    function lfos(){ var c=ac, s=snd, t=c.currentTime, old=s.lfo||[];                 // the slow oscillators that shape the drone: swapped without restarting it
      old.forEach(function(q){ q[1].gain.setTargetAtTime(0,t,0.03); try{ q[0].stop(t+0.3); }catch(e){} });
      s.nodes=s.nodes.filter(function(n){ for(var i=0;i<old.length;i++) if(old[i][0]===n) return false; return true; }); s.lfo=[];
      (schN>=0?[[SCH[schN][0],SCHW]]:SCH).forEach(function(h){ var l=c.createOscillator(), g=c.createGain(); l.frequency.value=h[0]; g.gain.setValueAtTime(0,t); g.gain.setTargetAtTime(0.45*h[1]/SCHW,t,0.03); l.connect(g); g.connect(s.amp.gain); l.start(); s.nodes.push(l); s.lfo.push([l,g]); }); }
    function glide(){ if(!snd) return; var t=ac.currentTime, k=kf(); snd.car.forEach(function(q){ q[0].frequency.setTargetAtTime(q[1]*k+(q[2]?f:0),t,0.04); }); }
    function retune(){ if(!snd) return; var want=sch?"sch":mode==="club"?"club":"beat"; if(want==="beat"&&snd.kind==="beat"){ glide(); return; } if(want==="sch"&&snd.kind==="sch"){ lfos(); return; } build(); }   // same kind of sound: bend it, no restart
    function stopSnd(){ if(!snd) return; var s=snd, c=ac; snd=null; clearInterval(s.timer); s.out.gain.setTargetAtTime(0,c.currentTime,0.05);
      setTimeout(function(){ s.nodes.forEach(function(n){ try{ n.stop(); }catch(e){} }); try{ s.out.disconnect(); }catch(e){} },500);
      play.setAttribute("aria-pressed","false"); lab.querySelector(".fl-lb").textContent="Play sound"; if(active===api) active=null; }
    function playOn(){ if(!AC||snd) return; if(active) active.stop(); active=api; startSnd(); play.setAttribute("aria-pressed","true"); lab.querySelector(".fl-lb").textContent="Mute"; }
    // overtone mode: hear and see each Schumann rate alone, or all five together
    var ovs=document.createElement("div"); ovs.className="fl-ovs"; ovs.hidden=true; ovs.setAttribute("role","group"); ovs.setAttribute("aria-label","Schumann overtones");
    ovs.innerHTML='<span class="fl-ovk">Overtones</span><button type="button" class="fl-ov" data-n="-1" data-f="7.83" aria-pressed="true">All</button>'+SCH.map(function(h,i){ return '<button type="button" class="fl-ov" data-n="'+i+'" data-f="'+h[0]+'" aria-pressed="false" aria-label="'+(i?"Overtone "+i:"Fundamental")+', '+h[0]+' hertz, alone">'+h[0]+'</button>'; }).join("");
    schBtn.parentNode.insertBefore(ovs,schBtn.nextSibling);
    var ovx=document.createElement("button"); ovx.type="button"; ovx.className="fl-ovx"; ovx.textContent="Stop"; ovx.setAttribute("aria-label","Stop the sound"); ovs.appendChild(ovx); ovx.addEventListener("click",function(){ stopSnd(); });   // Alanis, 18 Nov: a way to stop the drone right by the overtones
    function setOv(n){ schN=n; setF(n<0?7.83:SCH[n][0],"beat",true); schUI(); if(!snd) playOn(); if(calm) wake(); }   // setF retunes a running drone: only its slow oscillators change
    Array.prototype.forEach.call(ovs.querySelectorAll(".fl-ov"),function(b){ b.addEventListener("click",function(){ setOv(+b.getAttribute("data-n")); }); });
    function schUI(){ schBtn.setAttribute("aria-checked",String(sch)); sst.hidden=!sch; ovs.hidden=!sch; if(!sch) schN=-1;
      Array.prototype.forEach.call(ovs.querySelectorAll(".fl-ov"),function(b){ b.setAttribute("aria-pressed",String(+b.getAttribute("data-n")===schN)); });
      var sb=sst.querySelector("b"); if(sb) sb.textContent="Schumann resonance active · "+(schN<0?"7.83 Hz and four overtones":SCH[schN][0]+" Hz"+(schN?" · overtone "+schN:" · the fundamental")+" alone"); }
    function setSch(on){ sch=on; schUI(); if(on){ setF(7.83,"beat",true); playOn(); } else { text(); if(snd) build(); } if(calm) wake(); try{ if(navigator.vibrate) navigator.vibrate(on?[10,60,10]:8); }catch(e){} }
    function setPitch(p){ pitch=Math.max(-2400,Math.min(2400,Math.round(p))); pin.value=pitch; glide(); text(); if(calm) wake(); }
    schBtn.addEventListener("click",function(){ setSch(!sch); });
    pin.addEventListener("input",function(){ setPitch(+pin.value); });
    Array.prototype.forEach.call(lab.querySelectorAll(".fl-pb"),function(b){ b.addEventListener("click",function(){ setPitch(pitch+(+b.getAttribute("data-d"))); }); });
    lab.querySelector(".fl-p0").addEventListener("click",function(){ setPitch(0); });
    document.addEventListener("ss:audio",function(ev){ if(ev.detail!==labId) stopSnd(); });
    lab.__ssLab={get:function(){ return {f:f,mode:mode,sch:sch,schN:schN,pitch:pitch,on:!!snd,coarse:!!coarse}; },set:function(o){ o=o||{}; if(typeof o.pitch==="number"&&isFinite(o.pitch)) setPitch(o.pitch); if(o.sch){ sch=true; schN=(o.schN>=0&&o.schN<SCH.length)?o.schN:-1; setF(schN<0?7.83:SCH[schN][0],"beat",true); schUI(); } else if(typeof o.f==="number"&&isFinite(o.f)){ if(sch){ sch=false; schUI(); } setF(Math.max(FMIN,Math.min(FMAX,o.f)),o.mode==="club"?"club":"beat"); } if(calm) wake(); }};   // item 148: the link reads and sets the lab through this
    var api={stop:stopSnd};
    play.addEventListener("click",function(){ if(!AC) return; if(snd){ stopSnd(); return; } playOn(); });
    inp.addEventListener("input",function(){ setF(toF(+inp.value),"beat"); });
    Array.prototype.forEach.call(pres,function(p){ p.addEventListener("click",function(){ setF(+p.getAttribute("data-f"),p.getAttribute("data-m")); }); });
    if(window.ResizeObserver){ new ResizeObserver(function(){ size(); if(calm) wake(); }).observe(cv); new ResizeObserver(function(){ if(Math.round(cy.clientWidth*dpr)!==CW) cySize(); }).observe(cy); } else window.addEventListener("resize",function(){ size(); cySize(); });
    if(window.IntersectionObserver) new IntersectionObserver(function(en){ visible=en[en.length-1].isIntersecting; if(!visible) stopSnd(); else wake(); }).observe(lab); else visible=true;
    new MutationObserver(function(){ stopSnd(); setTimeout(function(){ size(); cySize(); },60); }).observe(document.documentElement,{attributes:true,attributeFilter:["data-side"]});
    document.addEventListener("visibilitychange",function(){ if(document.hidden) stopSnd(); });
    size(); cySize(); setF(6,"beat"); if(coarse) setPitch(1200); wake();   // a phone speaker hardly plays 100 to 200 Hz: start one octave up
  });
})();

(function(){
  if(!("ontouchstart" in window)) return;
  var root=document.documentElement, calm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var bD=document.getElementById("btnDay"), bN=document.getElementById("btnNight"); if(!bD||!bN) return;
  var sx=0, sy=0, st=0, track=false, horiz=null, panel=null;
  function blocked(el){ for(var n=el;n&&n!==document.body;n=n.parentNode){ if(!n.tagName) continue;
      var tg=n.tagName; if(tg==="CANVAS"||tg==="INPUT"||tg==="TEXTAREA"||tg==="SELECT"||tg==="BUTTON"&&n.closest(".fq-ctl")) return true;
      if(n.classList&&(n.classList.contains("subnav")||n.classList.contains("glist")||n.classList.contains("r-dial")||n.classList.contains("ac-cab")||n.classList.contains("cyma"))) return true;
      var cs=getComputedStyle(n); if((cs.overflowX==="auto"||cs.overflowX==="scroll")&&n.scrollWidth>n.clientWidth+2) return true; }
    return false; }
  function side(){ return root.getAttribute("data-side"); }
  function vis(){ return document.getElementById(side()==="night"?"night":"day"); }
  document.addEventListener("touchstart",function(e){ if(e.touches.length!==1||blocked(e.target)){ track=false; return; }
    var t=e.touches[0]; sx=t.clientX; sy=t.clientY; st=Date.now(); track=true; horiz=null; panel=vis(); },{passive:true});
  document.addEventListener("touchmove",function(e){ if(!track) return; var t=e.touches[0], dx=t.clientX-sx, dy=t.clientY-sy;
    if(horiz===null&&(Math.abs(dx)>10||Math.abs(dy)>10)) horiz=Math.abs(dx)>Math.abs(dy)*1.6;
    if(!horiz) return;
    var goNight=dx<0, can=(goNight&&side()==="day")||(!goNight&&side()==="night");
    var pull=can?dx*0.35:dx*0.08;
    if(!calm&&panel){ panel.style.willChange="transform,opacity"; panel.style.transition="none"; panel.style.transform="translateX("+pull.toFixed(1)+"px)"; panel.style.opacity=String(1-Math.min(0.35,Math.abs(pull)/400)); } },{passive:true});
  function reset(){ if(!panel) return; panel.style.transition="transform .3s cubic-bezier(.16,1,.3,1),opacity .3s"; panel.style.transform=""; panel.style.opacity="";
    var p=panel; setTimeout(function(){ p.style.transition=""; p.style.willChange=""; },320); }
  document.addEventListener("touchend",function(e){ if(!track){ return; } track=false; if(!horiz){ reset(); return; }
    var t=e.changedTouches[0], dx=t.clientX-sx, dt=Date.now()-st, fast=Math.abs(dx)/Math.max(1,dt)>0.45;
    var goNight=dx<0, can=(goNight&&side()==="day")||(!goNight&&side()==="night");
    if(can&&(Math.abs(dx)>90||(fast&&Math.abs(dx)>40))){
      var old=panel; if(old){ old.style.transition="transform .18s ease-in,opacity .18s ease-in"; old.style.transform="translateX("+(goNight?-60:60)+"px)"; old.style.opacity="0"; }
      try{ if(navigator.vibrate) navigator.vibrate(goNight?[12,40,8]:[8,40,12]); }catch(err){}
      setTimeout(function(){ if(old){ old.style.transition=""; old.style.transform=""; old.style.opacity=""; old.style.willChange=""; }
        (goNight?bN:bD).click(); window.scrollTo(0,0);
        var nw=vis(); if(nw&&!calm){ nw.classList.remove("sw-inL","sw-inR"); void nw.offsetWidth; nw.classList.add(goNight?"sw-inL":"sw-inR"); setTimeout(function(){ nw.classList.remove("sw-inL","sw-inR"); },460); }
      }, calm?0:170);
    } else reset(); },{passive:true});
  // one-time hint
  var seen=false; try{ seen=localStorage.getItem("ss-swipe-hint")==="1"; }catch(e){}
  if(!seen){ var h=document.createElement("div"); h.className="swhint"; h.setAttribute("aria-hidden","true");
    h.innerHTML="<i>←</i> Swipe to switch day and night <i>→</i>"; document.body.appendChild(h);
    setTimeout(function(){ h.classList.add("on"); },1600); setTimeout(function(){ h.classList.remove("on"); },5600);
    try{ localStorage.setItem("ss-swipe-hint","1"); }catch(e){} }
})();

(function(){
  // a very light haptic tap on the main buttons (Android; iPhones ignore it)
  if(!navigator.vibrate) return;
  var SEL=".btn.pri,.copy,.r-pow,.fl-play,.st-open,.st-dl,#rqEmail,#rqGcal,#rqOcal,#rqCopy,.subnav .cta,.ac-start,.ac-btn";
  document.addEventListener("click",function(e){ var t=e.target.closest&&e.target.closest(SEL); if(!t) return; try{ navigator.vibrate(15); }catch(err){} },true);
})();

(function(){
  var el=document.getElementById("stCard"); if(!el) return;
  var data=JSON.parse(document.getElementById("stemsData").textContent);
  var now=new Date(), ym=now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0");
  var cur=null, nxt=null; data.forEach(function(d){ if(d.month<=ym) cur=d; });
  if(!cur) cur=data[0]; var ci=data.indexOf(cur); nxt=data[ci+1]||null;
  var M=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
  function stamp(m){ var p=m.split("-"); return M[+p[1]-1]+" "+p[0]; }
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];}); }
  document.getElementById("stStamp").textContent=stamp(cur.month);
  document.getElementById("stStamp2").textContent=stamp(cur.month);
  document.getElementById("stTitle").textContent=cur.title;
  document.getElementById("stBy").textContent=cur.by+" · "+cur.label+" · "+cur.year;
  document.getElementById("stParts").innerHTML=cur.parts.map(function(p,i){ return '<li style="transition-delay:'+(0.5+i*0.05).toFixed(2)+'s">'+esc(p)+'</li>'; }).join("");
  document.getElementById("stFmt").textContent=cur.fmt;
  document.getElementById("stGet").innerHTML=cur.url
    ? '<a class="btn pri st-dl" href="'+esc(cur.url)+'" target="_blank" rel="noopener">Get the stems ↗</a>'
    : '<a class="btn st-dl" href="mailto:info@sethschwarz.com?subject='+encodeURIComponent("Stems: "+cur.title)+'">Ask for the stems by email</a>';
  var first=new Date(now.getFullYear(),now.getMonth()+1,1), days=Math.ceil((first-now)/86400000);
  document.getElementById("stLeft").textContent=days+(days===1?" day":" days");
  document.getElementById("stNext").textContent="The next stems open on 1 "+["January","February","March","April","May","June","July","August","September","October","November","December"][first.getMonth()]+".";
  document.getElementById("stHint").textContent=nxt&&nxt.hint?("A hint: "+nxt.hint):"Even we are not sure yet.";
  var key="ss-stems-"+cur.month;
  function open(){ el.classList.add("open"); try{ localStorage.setItem(key,"1"); }catch(e){}
    try{ if(navigator.vibrate) navigator.vibrate(12); }catch(e){} }
  document.getElementById("stOpen").addEventListener("click",open);
  try{ if(localStorage.getItem(key)==="1") el.classList.add("open"); }catch(e){}
})();

(function(){
  if(!window.console||window.__ssConsole) return; window.__ssConsole=true;
  var P="color:#E4007C;font-family:'IBM Plex Mono',monospace", G="color:#DFC166;font-family:'IBM Plex Mono',monospace",
      W="color:#bbb;font-family:'IBM Plex Mono',monospace", B="color:#fff;font-weight:600;font-family:'IBM Plex Mono',monospace";
  var art=[
"                                             __",
"      .-.     .-.     .-.     .-.          /  \\",
"     /   \\   /   \\   /   \\   /   \\        | () |",
"  --'     '-'     '-'     '-'     '------|    |~~~~~~~~~~~~~~~~~~~~~~~~~~~>",
"                                         | () |",
"   4-8 Hz . . . . . . . . . . . 124 BPM    \\__/"
  ].join("\n");
  try{
    console.log("%c"+art,P);
    console.log("%c> DR. MARTIN ZSCHORNAK & SETH SCHWARZ",B);
    console.log("%c> Frequencies loaded: Theta waves (4-8 Hz) -> Club resonance (124 BPM)",G);
    console.log("%c> Looking under the hood? Write martin.inspect() or seth.play()",W);
  }catch(e){}
  function box(title,lines,style){ var w=Math.max(title.length,lines.reduce(function(m,l){return Math.max(m,l.length);},0))+4;
    var top="+"+new Array(w-1).join("-")+"+"; var out=[top,"| "+title+new Array(w-title.length-2).join(" ")+"|",top];
    lines.forEach(function(l){ out.push("| "+l+new Array(w-l.length-2).join(" ")+"|"); }); out.push(top);
    console.log("%c"+out.join("\n"),style); }
  window.martin={
    inspect:function(){
      box("DR. MARTIN ZSCHORNAK :: STATUS",[
        "role ........ specialist physician, radiation oncology",
        "where ....... Universitaetsklinikum Halle (Saale), Germany",
        "doctorate ... on glioblastoma",
        "study ....... designing two clinical trials on sound and anxiety",
        "              during radiotherapy",
        "data ........ [ embargoed until the study is published ]",
        "trained in .. Germany . Austria (AKH Vienna) . Turkey . Nicaragua",
        "talks ....... switch the page to DAY, or write to",
        "              doctor.martin@icloud.com"
      ],G);
      return "No results before publication. That is how science works.";
    }
  };
  window.seth={
    play:function(){
      box("SETH SCHWARZ :: LIVE",[
        "set ......... DJ set + electric violin, played live over it",
        "violin ...... NS Design CR-5",
        "chain ....... violin -> effect pedals -> the mixer",
        "              (first time: Charles Bronson, Halle, May 2012)",
        "tempo ....... around 124 BPM, depending on the room",
        "on the map .. "+(document.querySelectorAll("#gList .gl-row").length||"189")+" places on six continents",
        "next ........ 8 Jan 2027 Constant Unfolding (with Jenner, Lydgen)",
        "              2027      The Bar Tender, ten years on",
        "book it ..... hello@schwarzbooking.com"
      ],P);
      try{ var b=document.getElementById("btnNight"); if(document.documentElement.getAttribute("data-side")!=="night"&&b) b.click();
        var r=document.getElementById("rPow"); if(r&&r.getAttribute("aria-pressed")!=="true"){ document.getElementById("nWorld").scrollIntoView({behavior:"smooth"}); setTimeout(function(){ r.click(); },700); } }catch(e){}
      return "Tuning the globe radio. If your browser blocks sound, press 'Turn on the radio'.";
    }
  };
})();

(function(){
  var secs=document.querySelectorAll(".cyma"); if(!secs.length) return;
  var calm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(calm) return;
  var coarse=window.matchMedia&&window.matchMedia("(pointer: coarse)").matches;
  var root=document.documentElement, night=root.getAttribute("data-side")==="night";
  new MutationObserver(function(){ night=root.getAttribute("data-side")==="night"; }).observe(root,{attributes:true,attributeFilter:["data-side"]});
  var PI=Math.PI, sin=Math.sin, cos=Math.cos, sqrt=Math.sqrt, atan2=Math.atan2, abs=Math.abs, rnd=Math.random;
  var SQ=[[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5],[4,5],[1,6],[5,6],[3,7]];

  // ---- shared audio analyser: radio + mic ----
  // Exposes window.__cyAudio = { bass, mid, hi, beat, raw }  (all 0-1)
  var cyAC=null, cyAn=null, cyBuf=null, cyMic=null, cyMicStream=null;
  var cyBass=0, cyMid=0, cyHi=0, cyBeat=0, cyAvg=0, cyLastBeat=0;
  function cyAnalyse(){
    if(!cyAn||!cyBuf) return;
    cyAn.getByteFrequencyData(cyBuf);
    var sr=cyAC.sampleRate, bw=sr/cyAn.fftSize;
    function band(lo,hi){ var a=Math.max(1,Math.round(lo/bw)), b=Math.round(hi/bw), s=0; for(var i=a;i<=b&&i<cyBuf.length;i++) s+=cyBuf[i]; return s/Math.max(1,(b-a+1))/255; }
    var b=band(20,250), m=band(250,2500), h=band(2500,10000);
    cyBass=cyBass*0.75+b*0.25; cyMid=cyMid*0.75+m*0.25; cyHi=cyHi*0.75+h*0.25;
    // beat detect on bass
    cyAvg=cyAvg*0.95+b*0.05;
    var now2=performance.now();
    if(b>cyAvg*1.3&&b>0.08&&now2-cyLastBeat>200){ cyBeat=1; cyLastBeat=now2; } else cyBeat*=0.85;
    window.__cyAudio={bass:cyBass,mid:cyMid,hi:cyHi,beat:cyBeat,raw:b};
  }
  // hook into radio's audio context when it's ready
  function hookRadio(){
    if(cyAC||!window.__ssRadioAC) return;
    try{
      cyAC=window.__ssRadioAC; cyAn=cyAC.createAnalyser(); cyAn.fftSize=1024; cyAn.smoothingTimeConstant=0.6;
      cyBuf=new Uint8Array(cyAn.frequencyBinCount);
      if(window.__ssRadioNode) window.__ssRadioNode.connect(cyAn);
    }catch(e){ cyAC=null; }
  }
  // mic support
  var micBtn=null, micActive=false, micAsking=false, micBtns=[], micNoteT=0;
  // one state for every mic button on the page: "off" | "ask" (pushed, the browser is asking) | "on" (listening)
  function micShow(state,msg){
    micBtns.forEach(function(b){
      var lit=state!=="off", l=b.querySelector(".cy-mic-lbl"), n=b.querySelector(".cy-mic-note");
      b.classList.toggle("on",lit); b.classList.toggle("ask",state==="ask"); b.setAttribute("aria-pressed",String(lit));
      b.setAttribute("aria-label",state==="on"?"Stop microphone":state==="ask"?"Waiting for permission to use the microphone. Press to cancel":"Use microphone as sound input");
      if(l) l.textContent=state==="on"?"mic on":state==="ask"?"allow the mic":"mic input";
      if(n){ n.textContent=msg||""; n.hidden=!msg; }
    });
    clearTimeout(micNoteT);
    if(msg) micNoteT=setTimeout(function(){ micBtns.forEach(function(b){ var n=b.querySelector(".cy-mic-note"); if(n){ n.textContent=""; n.hidden=true; } }); },8000);
  }
  function buildMicButton(sec){
    var btn=document.createElement("button"); btn.type="button"; btn.className="cy-mic";
    btn.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="7" y="1" width="6" height="10" rx="3" fill="currentColor"/><path d="M4 10a6 6 0 0012 0" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><line x1="10" y1="16" x2="10" y2="19" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg><span class="cy-mic-lbl">mic input</span>';
    btn.setAttribute("aria-label","Use microphone as sound input");
    btn.setAttribute("title","React to mic input"); btn.setAttribute("aria-pressed","false");
    var note=document.createElement("span"); note.className="cy-mic-note"; note.setAttribute("role","status"); note.hidden=true; btn.appendChild(note); micBtns.push(btn);
    sec.querySelector(".cy-txt").appendChild(btn);
    btn.addEventListener("click",function(){
      if(micActive||micAsking){ stopMic(); micShow("off"); }
      else startMic(btn);
    });
    return btn;
  }
  function startMic(btn){
    micAsking=true; micShow("ask");      // lit the moment it is pushed; the label says what is really happening
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){ micAsking=false; micShow("off","No microphone is available in this browser."); return; }
    navigator.mediaDevices.getUserMedia({audio:true,video:false}).then(function(stream){
      if(!micAsking){ stream.getTracks().forEach(function(t){ t.stop(); }); return; }   // switched off again while the browser was asking
      cyMicStream=stream;
      if(!cyAC){ try{ cyAC=new(window.AudioContext||window.webkitAudioContext)(); }catch(e){ stopMic(); micShow("off","The microphone could not be started."); return; } }
      if(cyAC.state==="suspended"&&cyAC.resume) cyAC.resume();
      cyAn=cyAC.createAnalyser(); cyAn.fftSize=1024; cyAn.smoothingTimeConstant=0.55;
      cyBuf=new Uint8Array(cyAn.frequencyBinCount);
      cyMic=cyAC.createMediaStreamSource(stream); cyMic.connect(cyAn);
      micActive=true; micAsking=false; micShow("on");
    }).catch(function(err){
      var n=err&&err.name; micAsking=false;
      micShow("off", n==="NotAllowedError"||n==="SecurityError" ? "The microphone is blocked here. Allow it for this page, or open the site in its own browser tab." : n==="NotFoundError"||n==="OverconstrainedError" ? "No microphone was found." : "The microphone could not be started.");
    });
  }
  function stopMic(){
    if(cyMicStream){ cyMicStream.getTracks().forEach(function(t){ t.stop(); }); cyMicStream=null; }
    if(cyMic){ try{ cyMic.disconnect(); }catch(e){} cyMic=null; }
    micActive=false; micAsking=false; cyAn=null; cyBuf=null;
    // re-hook radio if available
    cyAC=null; hookRadio();
  }
  // expose radio hook setter so radio can register itself
  window.__ssCymaHook=function(ac,node){ window.__ssRadioAC=ac; window.__ssRadioNode=node; hookRadio(); };
  // poll for radio AC every second until found
  var hookTimer=setInterval(function(){ hookRadio(); if(cyAC) clearInterval(hookTimer); },800);

  Array.prototype.forEach.call(secs,function(sec){
    var cv=sec.querySelector(".cy-cv"), txt=sec.querySelector(".cy-txt"), c=cv.getContext("2d",{alpha:true});
    var W=0, H=0, dpr=1, N=0, NMAX=0, gx=null, gy=null, CX=0, CY=0, R0=0, RL=0, PL=0;
    var px=0.55, strike=0, morph=0, prog=0, vis=false, running=false, last=0, ema=16, fr=0;
    // build mic button once per section
    buildMicButton(sec);
    function layout(){
      var sr=sec.getBoundingClientRect(), cw=sr.width, ch=sr.height, right=0, bottom=0;
      Array.prototype.forEach.call(txt.children,function(el){ var b=el.getBoundingClientRect(); right=Math.max(right,b.right-sr.left); bottom=Math.max(bottom,b.bottom-sr.top); });
      var tr=txt.getBoundingClientRect(), colR=tr.right-sr.left-(parseFloat(getComputedStyle(txt).paddingRight)||20), r, x, y;
      if(cw<760){ var top=bottom+24, bot=ch-24; r=Math.max(60,Math.min(cw*0.43,(bot-top)/2)); x=cw/2; y=(top+bot)/2; }
      else { r=Math.max(90,Math.min(ch*0.42,300,(colR-right-24)/2)); x=colR-r; y=ch/2; }
      CX=x*dpr; CY=y*dpr; R0=r*dpr; RL=(x-r)*dpr; PL=r;
      return r; }
    function size(){
      dpr=Math.min(coarse?1.5:2,window.devicePixelRatio||1);
      W=Math.round(cv.clientWidth*dpr); H=Math.round(cv.clientHeight*dpr); if(!W||!H) return;
      cv.width=W; cv.height=H; var r=layout();
      NMAX=Math.round(Math.max(1400,Math.min(coarse?2800:6000,PI*r*r*0.024))); N=NMAX;
      gx=new Float32Array(NMAX); gy=new Float32Array(NMAX);
      for(var i=0;i<NMAX;i++){ var a2=rnd()*6.283, rr=sqrt(rnd()); gx[i]=cos(a2)*rr; gy[i]=sin(a2)*rr; }
      ema=16; fr=0; scroll(); }
    function scroll(){ var r=sec.getBoundingClientRect(), vh=window.innerHeight||800; prog=Math.max(0,Math.min(1,(vh-r.top)/(vh+r.height))); }

    function getAudio(){
      // try real analyser first, fall back to radio level signal
      cyAnalyse();
      if(window.__cyAudio&&(cyBass>0.01||cyMid>0.01)) return window.__cyAudio;
      var rv=window.__ssRadioLevel?window.__ssRadioLevel():0;
      return {bass:rv*0.9,mid:rv*0.5,hi:rv*0.2,beat:rv,raw:rv};
    }

    function frame(now){
      if(!vis||document.hidden||!gx){ running=false; return; }
      requestAnimationFrame(frame);
      last=now; var f0=performance.now();   // the cost of this frame is taken at its end (18 Nov 2026)
      var t=now/1000, target=Math.max(0,Math.min(1,(prog-0.15)/0.7));
      morph+=(target-morph)*0.06;
      var m=morph*morph*(3-2*morph);

      // audio-reactive parameters
      var au=getAudio();
      var pulse=au.beat;                        // kick/beat: sharp burst
      var bassLift=au.bass*1.4;                 // bass: expands the plate radius
      var midShift=au.mid*0.6;                  // mid: nudges figure selection
      var hiScatter=au.hi*1.8;                  // highs: scatter the grains more

      var k=Math.max(0,Math.min(SQ.length-1,Math.floor((px+midShift*0.3)*SQ.length)));
      var n=SQ[k][0], mm2=SQ[k][1];
      var bar=Math.floor(t*2.0667/4), cn=3+((k+bar)%5), cn2=cn*2+((bar>>1)%3), kr=2+(k%4), kr2=kr+1.5;
      var rot=t*0.12+0.22*pulse+bassLift*0.4;   // audio spins rotation
      c.clearRect(0,0,W,H);
      var R=R0*(1+0.055*bassLift+0.04*pulse*m), ix=1-m;
      // color shifts slightly with bass (gold→hot pink in night, warmer in day)
      var cr=Math.round(223+5*m), cg=Math.round(193-193*m-20*bassLift), cb2=Math.round(102+22*m+30*bassLift);
      c.fillStyle="rgb("+cr+","+Math.max(0,cg)+","+Math.min(255,cb2)+")";
      c.globalAlpha=0.88+0.12*bassLift;
      var J=(0.05+(0.045+0.08*(pulse+bassLift)-0.05)*m)+strike*0.3+hiScatter*0.04;
      var base=0.0012+0.0003*m+hiScatter*0.0006;
      var sz=Math.max(1,(1.25+0.5*bassLift)*dpr), hs=sz/2, lim=2-m;
      var useS=m<0.999, useC=m>0.001;
      for(var i=0;i<N;i++){
        var x=gx[i], y=gy[i], v=0;
        if(useS){ var X=(x+1)*0.5, Y=(y+1)*0.5; v=ix*(cos(n*PI*X)*cos(mm2*PI*Y)-cos(mm2*PI*X)*cos(n*PI*Y)); }
        if(useC){ var r2=sqrt(x*x+y*y), th=atan2(y,x); v+=m*(sin(kr*PI*r2)*cos(cn*th+rot)+0.3*sin(kr2*PI*r2)*cos(cn2*th-rot*1.4)); }
        var st=(J*abs(v)+base)*2; x+=(rnd()-0.5)*st; y+=(rnd()-0.5)*st;
        if(x<-1)x=-2-x; else if(x>1)x=2-x; if(y<-1)y=-2-y; else if(y>1)y=2-y;
        var q2=x*x+y*y; if(q2>lim){ var q=sqrt(lim/q2)*0.995; x*=q; y*=q; }
        gx[i]=x; gy[i]=y;
        var sx=x, sy=y; if(useC){ var ss=abs(x)>abs(y)?abs(x):abs(y), rd=sqrt(x*x+y*y)||1, f=ix+m*ss/rd; sx=x*f; sy=y*f; }
        c.fillRect(CX+sx*R-hs,CY+sy*R-hs,sz,sz); }
      c.globalAlpha=1;
      // ring glows with bass
      c.strokeStyle="rgba(255,255,255,"+(0.08+0.25*(pulse+bassLift)*m).toFixed(3)+")";
      c.lineWidth=(1+2*bassLift)*dpr;
      c.beginPath(); if(m<0.5){ var h=R*(1-0.3*m); c.rect(CX-h,CY-h,2*h,2*h); } else c.arc(CX,CY,R*1.01,0,7); c.stroke();
      // beat flash ring
      if(pulse>0.3){ c.beginPath(); c.arc(CX,CY,R*(1.05+0.1*pulse),0,7); c.strokeStyle="rgba(228,0,124,"+(0.4*pulse).toFixed(3)+")"; c.lineWidth=2*dpr; c.stroke(); }
      strike*=0.92;
      ema+=((performance.now()-f0)-ema)*0.05; if(++fr>90&&ema>10&&N>1200){ N=Math.round(N*0.8); fr=0; } }   // fewer grains only when the drawing itself is dear
    function wake(){ if(!running&&vis&&!document.hidden&&gx){ running=true; last=0; requestAnimationFrame(frame); } }
    function move(ev){ var r=cv.getBoundingClientRect(); px=Math.max(0,Math.min(0.999,(ev.clientX-r.left-RL/dpr)/(2*PL))); }
    cv.addEventListener("pointermove",move,{passive:true});
    cv.addEventListener("pointerdown",function(ev){ move(ev); strike=1; try{ if(navigator.vibrate) navigator.vibrate(10); }catch(e){} });
    window.addEventListener("scroll",function(){ if(vis) scroll(); },{passive:true});
    document.addEventListener("visibilitychange",wake);
    if(window.ResizeObserver) new ResizeObserver(function(){ size(); wake(); }).observe(sec); else window.addEventListener("resize",function(){ size(); wake(); });
    if(window.IntersectionObserver) new IntersectionObserver(function(en){ vis=en[en.length-1].isIntersecting; if(vis){ if(!gx||!W) size(); scroll(); wake(); } },{rootMargin:"80px 0px"}).observe(sec); else { vis=true; }
    size(); wake();
  });
})();

(function(){
  var rows=document.querySelectorAll(".ry li.rp"); if(!rows.length) return;
  var root=document.documentElement, audio=null, cur=null, raf=0, mp=null, el={}, pitch=0;
  function fmt(v){ return (v>0?"+":v<0?"−":"±")+Math.abs(v).toFixed(1)+"%"; }
  function ui(){ if(!cur) return; var bpm=+cur.getAttribute("data-bpm"), now=bpm*(1+pitch/100);
    el.bpm.innerHTML=(pitch===0?bpm+" BPM":bpm+" → <em>"+now.toFixed(1)+" BPM</em>")+" · "+fmt(pitch);
    el.b124.hidden=Math.abs(now-124)<0.05; }
  function setPitch(p){ pitch=Math.max(-8,Math.min(8,Math.round(p*10)/10)); el.in.value=pitch; if(audio) audio.playbackRate=1+pitch/100; ui(); }
  function make(){
    mp=document.createElement("div"); mp.className="mp"; mp.id="relPlayer"; mp.hidden=true; mp.setAttribute("role","region"); mp.setAttribute("aria-label","Excerpt player");
    mp.innerHTML='<button type="button" class="mp-pp" aria-label="Pause"><i></i></button>'+
      '<div class="mp-meta"><b></b><span></span></div>'+
      '<label class="mp-pitch"><span>Pitch</span><input type="range" min="-8" max="8" step="0.1" value="0" aria-label="Pitch fader, minus 8 to plus 8 percent. Tempo and pitch move together, as on a turntable."></label>'+
      '<span class="mp-bpm" aria-live="polite"></span>'+
      '<button type="button" class="mp-124" title="Pitch this track to 124 BPM">→ 124 BPM</button>'+
      '<button type="button" class="mp-x" aria-label="Close the player">✕</button>'+
      '<div class="mp-bar" aria-hidden="true"><i></i></div>';
    document.body.appendChild(mp);
    el.pp=mp.querySelector(".mp-pp"); el.t=mp.querySelector(".mp-meta b"); el.a=mp.querySelector(".mp-meta span"); el.in=mp.querySelector("input");
    el.bpm=mp.querySelector(".mp-bpm"); el.b124=mp.querySelector(".mp-124"); el.bar=mp.querySelector(".mp-bar");
    el.pp.addEventListener("click",function(){ if(!audio) return; if(audio.paused){ announce(); audio.play(); } else audio.pause(); });
    el.in.addEventListener("input",function(){ setPitch(+el.in.value); });
    el.in.addEventListener("dblclick",function(){ setPitch(0); });
    el.b124.addEventListener("click",function(){ if(cur) setPitch((124/(+cur.getAttribute("data-bpm"))-1)*100); try{ if(navigator.vibrate) navigator.vibrate(10); }catch(e){} });
    mp.querySelector(".mp-x").addEventListener("click",stop);
    audio=new Audio(); audio.preload="none";
    try{ audio.preservesPitch=false; audio.mozPreservesPitch=false; audio.webkitPreservesPitch=false; }catch(e){}
    audio.addEventListener("ended",stop);
    audio.addEventListener("play",function(){ el.pp.classList.remove("paused"); el.pp.setAttribute("aria-label","Pause"); if(cur){ cur.classList.add("on"); cur.querySelector(".rel-play").setAttribute("aria-pressed","true"); } tick(); });
    audio.addEventListener("pause",function(){ el.pp.classList.add("paused"); el.pp.setAttribute("aria-label","Play"); if(cur){ cur.querySelector(".rel-play").setAttribute("aria-pressed","false"); } });
    audio.addEventListener("error",function(){ if(cur){ el.a.textContent="This excerpt could not be loaded."; } });
  }
  function announce(){ try{ document.dispatchEvent(new CustomEvent("ss:audio",{detail:"releases"})); }catch(e){} }
  function tick(){ cancelAnimationFrame(raf); if(!cur||!audio||audio.paused) return; var d=audio.duration||28, p=Math.min(1,audio.currentTime/d).toFixed(4);
    cur.style.setProperty("--p",p); el.bar.style.setProperty("--p",p); raf=requestAnimationFrame(tick); }
  function stop(){ cancelAnimationFrame(raf); if(audio&&!audio.paused) audio.pause();
    if(cur){ cur.classList.remove("on"); cur.style.removeProperty("--p"); cur.querySelector(".rel-play").setAttribute("aria-pressed","false"); cur=null; }
    if(mp) mp.hidden=true; }
  function start(row){
    if(!mp) make();
    if(cur===row){ if(audio.paused){ announce(); audio.play(); } else audio.pause(); return; }
    if(cur){ cur.classList.remove("on"); cur.style.removeProperty("--p"); cur.querySelector(".rel-play").setAttribute("aria-pressed","false"); }
    cur=row; announce();
    el.t.textContent=row.getAttribute("data-t"); el.a.textContent=row.getAttribute("data-a")+" · 28-second excerpt";
    audio.src="audio/"+row.getAttribute("data-k")+".mp3"; setPitch(0); mp.hidden=false;
    var pr=audio.play(); if(pr&&pr.catch) pr.catch(function(){ el.pp.classList.add("paused"); });
  }
  Array.prototype.forEach.call(rows,function(row){ row.querySelector(".rel-play").addEventListener("click",function(){ start(row); try{ if(navigator.vibrate) navigator.vibrate(12); }catch(e){} }); });
  document.addEventListener("ss:audio",function(e){ if(e.detail!=="releases"&&mp&&!mp.hidden) stop(); });   // another sound source took over: close the player
  new MutationObserver(function(){ if(root.getAttribute("data-side")!=="night") stop(); }).observe(root,{attributes:true,attributeFilter:["data-side"]});
  document.addEventListener("keydown",function(e){ if(e.key==="Escape"&&mp&&!mp.hidden) stop(); });
})();

  var form=document.getElementById("nightForm");
  var note=document.getElementById("formNote");
  form.addEventListener("submit",function(ev){
    ev.preventDefault();
    var v=document.getElementById("nightEmail").value.trim();
    note.hidden=false;
    if(!v||v.indexOf("@")<0){ note.textContent="Enter an email address first."; return; }
    var ep=window.SS_LIST_ENDPOINT, sorry="The list could not be reached just now. Please try again later.";
    if(!ep){ note.textContent="The night list opens soon. Until then: Instagram, @seth_schwarz."; return; }
    note.textContent="Sending…";
    try{ fetch(ep,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:v,source:"night-list"})})
      .then(function(r){ note.textContent=r.ok?"Almost there: check your inbox to confirm.":sorry; if(r.ok) form.reset(); })
      .catch(function(){ note.textContent=sorry; }); }catch(e){ note.textContent=sorry; }
  });
})();

/* © Zschornak Entertainment · sethschwarz.com · SSDR-A440 */;window.SSDR="A440 · Zschornak Entertainment · sethschwarz.com";