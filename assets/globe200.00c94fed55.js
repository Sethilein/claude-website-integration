
/* ===== item 200 · The globe in four views (Martin, 29 Nov 2026) =====
   Globe (the original, untouched apart from its dots), World map (the basic map, unfolded), Sonic Universe, Sonic DNA.
   The three new views draw on their own canvas (#gArt) inside .gwrap; while one of them is shown the globe's canvas
   is hidden, so the globe stops drawing (it draws only while on screen). Every city is the mini violin
   (img/mini-logo.png). Tapping a city opens the same card as on the globe (window.__ssGlobeSelect, set by the globe).
   Sound only in Sonic DNA, only after a press on "Sound", through the page's master (SSAudio, item 148); the note is
   Seth's own D from Elysium (audio/violin-elysium-d5.mp3), tuned per city. The page's sound switch (item 172) stops it.
   Canvases run only while on screen; "reduce motion" gives a still picture. Source: source/globe200/. */
(function(){
"use strict";
var art=document.getElementById("gArt"), glob=document.getElementById("globe"), wrap=art&&art.parentNode, bar=document.getElementById("gViews");
if(!art||!glob||!bar) return;
var cx=art.getContext("2d"), desc=document.getElementById("gViewD"), sndB=document.getElementById("gSnd"), hint=document.getElementById("gHint");
var reduce=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
var DESC=["Drag the globe, zoom in, tap a city. Every dot is a tiny violin.",
 "The whole world at once. Zoom in and every dot turns out to be a tiny violin.",
 "Every city a point of energy, joined by golden sound waves.",
 "A playhead travels west to east and plays every city it meets. Tap a city to play it."];
var P=null, G3=[], DPOS=[], EDGE=[], DEPTH=[], ADJ=[], PITCH=[], SP=[], view=0, W=0, H=0, DPR=1, Z=1, ROT=0.6, TLT=0.3, raf=0, vis=false, T0=0, hover=-1, ready=false, i;
var RAD=Math.PI/180, DOTS=null, EV=null, EP=[], OX=0, OY=0, LW=null, LP=null, LR=null;
// Equal Earth projection for the map
var A1=1.340264,A2=-0.081106,A3=0.000893,A4=0.003796,MM=Math.sqrt(3)/2, EEX=2.7066, EEY=1.3175;
function ee(lo,la){ var l=lo*RAD,th=Math.asin(MM*Math.sin(la*RAD)),t2=th*th,t6=t2*t2*t2; return [l*Math.cos(th)/(MM*(A1+3*A2*t2+t6*(7*A3+9*A4*t2))), th*(A1+A2*t2+t6*(A3+A4*t2))]; }
function mapS(){ return Math.min(W/(2*EEX),H/(2*EEY))*0.96*Z; }
function mapXY(q){ var s=mapS(); return [W/2+OX+q[0]*s, H/2+OY-q[1]*s, 1, 1]; }
function clampPan(){ var s=mapS(), mx=Math.max(0,EEX*s-W/2), my=Math.max(0,EEY*s-H/2); OX=Math.max(-mx,Math.min(mx,OX)); OY=Math.max(-my,Math.min(my,OY)); }
function init(){
 if(ready) return true;
 try{ P=JSON.parse(document.getElementById("placesData").textContent); }catch(e){ return false; }
 var n=P.length, k, j;
 for(k=0;k<n;k++){ var la=P[k].la*RAD, lo=P[k].lo*RAD; G3.push([Math.cos(la)*Math.sin(lo),Math.sin(la),Math.cos(la)*Math.cos(lo)]);
  PITCH.push(0.8+1.6*(P[k].la+60)/130+((k*37)%11)/40); ADJ.push([]); }
 var ord=[]; for(k=0;k<n;k++) ord.push(k); ord.sort(function(a,b){ return P[a].lo-P[b].lo; }); for(k=0;k<n;k++) DPOS[ord[k]]=k;
 // the shortest lines that join every city, grown from Halle (Prim)
 var home=0; for(k=0;k<n;k++) if(P[k].c.indexOf("Halle")===0) home=k;
 var inT=[], best=[], from=[]; for(k=0;k<n;k++){ inT.push(false); best.push(1e9); from.push(-1); DEPTH.push(0); } best[home]=0;
 for(var it=0;it<n;it++){ var u=-1; for(k=0;k<n;k++) if(!inT[k]&&(u<0||best[k]<best[u])) u=k; inT[u]=true;
  if(from[u]>=0){ EDGE.push([from[u],u]); DEPTH[u]=DEPTH[from[u]]+1; ADJ[u].push(from[u]); ADJ[from[u]].push(u); }
  for(j=0;j<n;j++) if(!inT[j]){ var d=Math.acos(Math.max(-1,Math.min(1,G3[u][0]*G3[j][0]+G3[u][1]*G3[j][1]+G3[u][2]*G3[j][2]))); if(d<best[j]){ best[j]=d; from[j]=u; } } }
 for(k=0;k<n;k++){ SDN.hit.push(-99); EP.push(ee(P[k].lo,P[k].la)); }
 try{ DOTS=JSON.parse(document.getElementById("dotsData").textContent); EV=[]; for(k=0;k+1<DOTS.length;k+=2) EV.push(ee(DOTS[k],DOTS[k+1])); }catch(e){ EV=[]; }
 ready=true; return true;
}
// ---- pictures made once ----
function sprite(col){ var c=document.createElement("canvas"); c.width=c.height=64; var g=c.getContext("2d"), gr=g.createRadialGradient(32,32,0,32,32,32);
 gr.addColorStop(0,"rgba("+col+",1)"); gr.addColorStop(0.22,"rgba("+col+",.6)"); gr.addColorStop(0.55,"rgba("+col+",.12)"); gr.addColorStop(1,"rgba("+col+",0)"); g.fillStyle=gr; g.fillRect(0,0,64,64); return c; }
var SPG=sprite("255,206,110"), SPP=sprite("255,64,170"), SPW=sprite("255,246,225"), LG=null, LGW=null;
(function(){ var im=new Image(); im.onload=function(){ function t(col){ var c=document.createElement("canvas"); c.width=im.width; c.height=im.height; var g=c.getContext("2d"); g.drawImage(im,0,0); g.globalCompositeOperation="source-in"; g.fillStyle=col; g.fillRect(0,0,c.width,c.height); return c; } LG=t("#f3d27a"); LGW=t("#ffffff"); LW=t("rgba(255,255,255,1)"); LP=t("#E4007C"); LR=t("#F7C6DD"); }; im.src="img/mini-logo.png"; })();
function glow(s,x,y,r,a){ if(a<=0.01||r<0.4) return; cx.globalAlpha=a>1?1:a; cx.drawImage(s,x-r,y-r,2*r,2*r); }
// a city is its own violin: each one leans at its own angle, the same as on the globe, so no two look alike
function lean(k){ return ((k*137.508)%50-25)*0.01745; }
function violin(x,y,h,a,white,k,L2){ var L=L2||(white?LGW:LG); if(!L) return; cx.save(); cx.translate(x,y); cx.rotate(lean(k)); cx.globalAlpha=a>1?1:a; cx.drawImage(L,-h/2,-h/2,h,h); cx.restore(); }
var STARS=[], NEB=[], CLOUD=[];
(function(){ var s=11; function r(){ s=(s*16807)%2147483647; return s/2147483647; }
 for(var k=0;k<220;k++) STARS.push([r(),r(),0.4+1.1*r()*r(),r()*6.3]);
 for(k=0;k<6;k++) NEB.push([r(),r(),0.25+0.35*r(),r()<0.5?"228,0,124":"223,193,102",r()*6]);
 for(k=0;k<260;k++) CLOUD.push([r()*3.6-1.8,0.5+0.55*r(),r()*6.283,0.15+0.5*r(),r()<0.35]); })();
// ---- the camera: turn, tilt, a little perspective, zoom ----
function p3(x,y,z){ var ca=Math.cos(ROT),sa=Math.sin(ROT),X=x*ca+z*sa,Z1=-x*sa+z*ca,cb=Math.cos(TLT),sb=Math.sin(TLT),Y=y*cb-Z1*sb,Z2=y*sb+Z1*cb,f=3.6/(3.6-Z2),S=Math.min(W,H)*(view===3?0.27:0.37)*Z;
 return [W/2+X*f*S, H/2-Y*f*S, Math.max(0.06,Math.min(1,(Z2+1.5)/3)), f]; }
function space(t){ var k;
 cx.globalAlpha=1; cx.fillStyle="#07040b"; cx.fillRect(0,0,W,H);
 for(k=0;k<NEB.length;k++){ var n=NEB[k], x=n[0]*W, y=n[1]*H, r=n[2]*Math.max(W,H), a=0.07+0.03*Math.sin(t*0.2+n[4]);
  var g=cx.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,"rgba("+n[3]+","+a.toFixed(3)+")"); g.addColorStop(1,"rgba("+n[3]+",0)"); cx.fillStyle=g; cx.fillRect(0,0,W,H); }
 for(k=0;k<STARS.length;k++){ var s=STARS[k]; cx.fillStyle="rgba(255,244,214,"+((0.25+0.25*Math.sin(t*0.7+s[3]))*0.7).toFixed(3)+")"; cx.fillRect(s[0]*W,s[1]*H,s[2]*DPR,s[2]*DPR); } }

// ---- 1 · Sonic Universe ----
function posU(k){ var g=G3[k]; return p3(g[0]*1.08,g[1]*1.08,g[2]*1.08); }
function drawUniverse(t){ space(t); var k,s;
 cx.globalAlpha=1;
 for(k=0;k<EDGE.length;k++){ var A=SP[EDGE[k][0]], B=SP[EDGE[k][1]], dx=B[0]-A[0], dy=B[1]-A[1], L=Math.hypot(dx,dy)||1, nx=-dy/L, ny=dx/L;
  var dep=(A[2]+B[2])/2, cyc=Math.max(1.5,L/(26*DPR)), amp=Math.min(7*DPR,2*DPR+L*0.05)*(0.6+0.4*dep), ph=t*2.4-DEPTH[EDGE[k][1]]*0.7;
  cx.strokeStyle="rgba(255,210,120,"+(0.12+0.4*dep).toFixed(3)+")"; cx.lineWidth=(0.6+1.1*dep)*DPR; cx.beginPath();
  for(s=0;s<=28;s++){ var u=s/28, w=Math.sin(Math.PI*u)*amp*Math.sin(2*Math.PI*(u*cyc)-ph), x=A[0]+dx*u+nx*w, y=A[1]+dy*u+ny*w; if(s) cx.lineTo(x,y); else cx.moveTo(x,y); }
  cx.stroke(); }
 cx.globalCompositeOperation="lighter";
 for(k=0;k<EDGE.length;k++){ var A2=SP[EDGE[k][0]], B2=SP[EDGE[k][1]], f=((t*0.35+k*0.137)%1), dep2=(A2[2]+B2[2])/2; glow(SPW,A2[0]+(B2[0]-A2[0])*f,A2[1]+(B2[1]-A2[1])*f,(5+4*dep2)*DPR,0.6*dep2); }
 for(k=0;k<SP.length;k++){ var p=SP[k], e=0.5+0.5*Math.sin(t*PITCH[k]*2+k); glow(SPG,p[0],p[1],(6+10*e)*p[2]*p[3]*DPR*Math.sqrt(Z),0.45*p[2]); }
 cx.globalCompositeOperation="source-over"; }

// ---- 1 · World map: the basic map, unfolded; every dot is the violin, so small that it reads as a dot ----
function drawMap(t){ var k, s=mapS(), ds=Math.max(1.6*DPR,Math.min(12*DPR,s/38));
 cx.globalAlpha=1; cx.fillStyle="#060606"; cx.fillRect(0,0,W,H);
 cx.strokeStyle="rgba(255,255,255,.12)"; cx.lineWidth=DPR; cx.beginPath();
 for(k=-90;k<=90;k+=3){ var q=mapXY(ee(-180,k)); if(k===-90) cx.moveTo(q[0],q[1]); else cx.lineTo(q[0],q[1]); }
 for(k=90;k>=-90;k-=3){ var q2=mapXY(ee(180,k)); cx.lineTo(q2[0],q2[1]); } cx.closePath(); cx.stroke(); cx.fillStyle="rgba(255,255,255,.025)"; cx.fill();
 cx.setLineDash([2*DPR,5*DPR]); var e0=mapXY(ee(-180,0)), e1=mapXY(ee(180,0)); cx.beginPath(); cx.moveTo(e0[0],e0[1]); cx.lineTo(e1[0],e1[1]); cx.stroke(); cx.setLineDash([]);
 if(LW){ cx.globalAlpha=0.42; for(k=0;k<EV.length;k++){ var m=mapXY(EV[k]); if(m[0]<-ds||m[1]<-ds||m[0]>W+ds||m[1]>H+ds) continue; cx.drawImage(LW,m[0]-ds/2,m[1]-ds/2,ds,ds); } }
 cx.globalAlpha=1; }
// ---- (the Sound Sculpture of the draft is not on the page; Martin chose four views on 29 Nov) ----
// ---- 3 · Sonic DNA ----
var SDN={hit:[],rip:[],com:[],lab:[],last:null,snd:false,buf:null,busy:false};
function xPlay(t){ return -1.75+3.5*((t*0.05)%1); }
function hxp(x,st,t,xp){ var y0=0.13*Math.sin(x*1.25+t*0.3), z0=0.12*Math.cos(x*1.05-t*0.22), d=x-xp, sw=Math.exp(-d*d*16),
 r=(0.32+0.06*Math.sin(x*3.1-t*0.9))*(1+0.38*sw), a=x*4.0+st*Math.PI+t*0.3; return [x, y0+Math.sin(a)*r, z0+Math.cos(a)*r]; }
function cityX(k){ return -1.55+3.1*DPOS[k]/(P.length-1); }
function posD(k,t){ var q=hxp(cityX(k),DPOS[k]%2,t,xPlay(t)); return p3(q[0],q[1],q[2]); }
var NOTES=[440,493.88,587.33,659.25,739.99,880,987.77,1174.66];
function note(k){ var j=Math.floor((P[k].la+45)/110*NOTES.length); return NOTES[Math.max(0,Math.min(NOTES.length-1,j))]; }
function sound(k){ if(!SDN.snd||!SDN.buf||!window.SSAudio) return; var a=SSAudio.ctx(); if(!a) return; var s=a.createBufferSource(), g=a.createGain(), t0=a.currentTime;
 s.buffer=SDN.buf; s.playbackRate.value=note(k)/588.21; g.gain.setValueAtTime(0.42,t0); g.gain.setTargetAtTime(0,t0+0.55,0.18); s.connect(g); g.connect(SSAudio.out(a)); s.start(t0); s.stop(t0+1.6); }
function fire(k,t){ SDN.hit[k]=t; SDN.rip.push([k,t]); SDN.lab.push([k,t]); if(SDN.lab.length>4) SDN.lab.shift();
 for(var j=0;j<ADJ[k].length&&j<3;j++) if(SDN.com.length<36) SDN.com.push([k,ADJ[k][j],t]); sound(k); }
function drawDNA(t){ var k,j,s,n, xp=xPlay(t), sq=Math.sqrt(Z);
 if(!reduce){ if(SDN.last!==null){ var a0=SDN.last, a1=xp; for(k=0;k<P.length;k++){ var xk=cityX(k); if((a1>=a0&&xk>a0&&xk<=a1)||(a1<a0&&(xk>a0||xk<=a1))) fire(k,t); } } SDN.last=xp; }
 space(t);
 cx.globalCompositeOperation="lighter";
 for(k=0;k<CLOUD.length;k++){ var c=CLOUD[k], a=c[2]+t*(0.12+0.05*c[3])*(c[4]?-1:1), rr=c[1]+0.06*Math.sin(t*0.7+k), q=p3(c[0]+0.05*Math.sin(t*0.2+k),Math.sin(a)*rr+0.13*Math.sin(c[0]*1.25+t*0.3),Math.cos(a)*rr);
  glow(c[4]?SPP:SPG,q[0],q[1],(1.5+3*c[3])*q[3]*DPR*sq,0.10*q[2]+0.05); }
 for(j=0;j<2;j++){ cx.globalAlpha=1; cx.beginPath(); for(s=0;s<=140;s++){ var x=-1.6+3.2*s/140, q2=hxp(x,j,t,xp), pp=p3(q2[0],q2[1],q2[2]); if(s) cx.lineTo(pp[0],pp[1]); else cx.moveTo(pp[0],pp[1]); }
  cx.strokeStyle=j?"rgba(255,70,170,.22)":"rgba(255,206,110,.26)"; cx.lineWidth=1.2*DPR; cx.stroke();
  var N=reduce?140:280, dir=j?-1:1;
  for(n=0;n<N;n++){ var f=((n/N+dir*t*0.035)%1+1)%1, x2=-1.6+3.2*f, q3=hxp(x2,j,t,xp), jt=0.018*Math.sin(n*12.9+t*3), p=p3(q3[0],q3[1]+jt,q3[2]-jt),
   near=Math.exp(-(x2-xp)*(x2-xp)*30), sz=(1.2+1.6*((n*7)%5)/5+3*near)*p[3]*DPR*sq;
   glow(j?SPP:SPG,p[0],p[1],sz*2.2,(0.18+0.5*p[2])*(0.55+0.45*Math.sin(n*3.1+t*2))+0.6*near); } }
 cx.globalAlpha=1; cx.globalCompositeOperation="source-over";
 var DN=[]; for(k=0;k<P.length;k++) DN[DPOS[k]]=k;
 for(k=0;k+1<DN.length;k+=2){ var A=SP[DN[k]], B=SP[DN[k+1]], dx=B[0]-A[0], dy=B[1]-A[1], L=Math.hypot(dx,dy)||1, nx=-dy/L, ny=dx/L, dep=(A[2]+B[2])/2,
  age=t-Math.max(SDN.hit[DN[k]],SDN.hit[DN[k+1]]), pl=age>=0&&age<3?Math.exp(-age*1.6):0, amp=(reduce?0:1.2*DPR)+L*0.22*pl, hz=PITCH[DN[k]]*9;
  cx.strokeStyle="rgba(255,240,205,"+(0.07+0.3*dep+0.55*pl).toFixed(3)+")"; cx.lineWidth=(0.5+0.8*dep+1.2*pl)*DPR; cx.beginPath();
  for(s=0;s<=16;s++){ var u=s/16, w=Math.sin(Math.PI*u)*amp*Math.sin(t*hz)+Math.sin(2*Math.PI*u)*amp*0.4*pl*Math.sin(t*hz*2.1); if(s) cx.lineTo(A[0]+dx*u+nx*w,A[1]+dy*u+ny*w); else cx.moveTo(A[0]+nx*w,A[1]+ny*w); }
  cx.stroke(); }
 cx.globalCompositeOperation="lighter";
 if(!reduce){ for(s=0;s<48;s++){ var an=s/48*6.283, pr=p3(xp,0.13*Math.sin(xp*1.25+t*0.3)+Math.sin(an)*0.62,0.12*Math.cos(xp*1.05-t*0.22)+Math.cos(an)*0.62); glow(SPW,pr[0],pr[1],4*pr[3]*DPR,0.22*pr[2]+0.06); }
  var pc=p3(xp,0.13*Math.sin(xp*1.25+t*0.3),0.12*Math.cos(xp*1.05-t*0.22)); glow(SPG,pc[0],pc[1],60*pc[3]*DPR*sq,0.18); }
 for(k=SDN.com.length-1;k>=0;k--){ var cm=SDN.com[k], u2=(t-cm[2])/1.3; if(u2>1||u2<0){ SDN.com.splice(k,1); continue; }
  var a2=SP[cm[0]], b2=SP[cm[1]], mx=(a2[0]+b2[0])/2, my=(a2[1]+b2[1])/2-Math.max(40*DPR,Math.hypot(b2[0]-a2[0],b2[1]-a2[1])*0.6);
  for(s=0;s<10;s++){ var uu=Math.max(0,u2-s*0.025), x3=(1-uu)*(1-uu)*a2[0]+2*(1-uu)*uu*mx+uu*uu*b2[0], y3=(1-uu)*(1-uu)*a2[1]+2*(1-uu)*uu*my+uu*uu*b2[1];
   glow(s?SPG:SPW,x3,y3,(s?5-s*0.4:7)*DPR*sq,(1-s/10)*0.85*(1-u2*0.5)); }
  if(u2>0.92) SDN.hit[cm[1]]=Math.max(SDN.hit[cm[1]],t-0.6); }
 for(k=0;k<SP.length;k++){ var p4=SP[k], ag2=t-SDN.hit[k], hot=ag2>=0&&ag2<2.5?Math.exp(-ag2*1.8):0; glow(hot>0.2?SPW:SPG,p4[0],p4[1],(5+18*hot)*p4[3]*DPR*sq,0.25*p4[2]+0.7*hot); }
 cx.globalCompositeOperation="source-over"; cx.globalAlpha=1;
 for(k=SDN.rip.length-1;k>=0;k--){ var rp=SDN.rip[k], ag=t-rp[1]; if(ag>1.4||ag<0){ SDN.rip.splice(k,1); continue; } var sp=SP[rp[0]];
  cx.strokeStyle="rgba(255,226,160,"+(0.8*(1-ag/1.4)).toFixed(3)+")"; cx.lineWidth=1.2*DPR; cx.beginPath(); cx.arc(sp[0],sp[1],(6+46*ag*sp[3])*DPR,0,7); cx.stroke(); }
 cx.font="500 "+(11*DPR)+"px 'IBM Plex Mono',ui-monospace,monospace"; cx.textAlign="left"; cx.textBaseline="middle";
 for(k=0;k<SDN.lab.length;k++){ var lb=SDN.lab[k], ag3=t-lb[1]; if(ag3>2.2||ag3<0) continue; var sp2=SP[lb[0]], al=ag3<0.3?ag3/0.3:1-Math.max(0,ag3-1.4)/0.8;
  var rt=sp2[0]>W*0.62; cx.textAlign=rt?"right":"left"; cx.fillStyle="rgba(255,226,160,"+(0.9*al).toFixed(3)+")"; cx.fillText(P[lb[0]].c.toUpperCase(),sp2[0]+(rt?-10:10)*DPR,sp2[1]-(12+8*ag3+15*k)*DPR); }
 cx.textAlign="left";
}

// ---- drawing ----
function draw(tms){ if(!W||!ready) return; var t=reduce?2:(tms-T0)/1000, k;
 SP.length=0; for(k=0;k<P.length;k++) SP.push(view===1?mapXY(EP[k]):view===2?posU(k):posD(k,t));
 if(view===1) drawMap(t); else if(view===2) drawUniverse(t); else drawDNA(t);
 var base=Math.max(10,Math.min(W,H)/DPR*0.026)*DPR*Math.sqrt(Z), ord=[]; for(k=0;k<SP.length;k++) ord.push(k); ord.sort(function(a,b){ return SP[a][2]-SP[b][2]; });
 for(var o=0;o<ord.length;o++){ k=ord[o]; var p=SP[k], s=Math.min(1.5,p[3]), hg=t-SDN.hit[k], up=view===3&&hg>=0&&hg<2.5?1+1.1*Math.exp(-hg*2):1;
  if(view===1){ var mh=Math.max(9*DPR,Math.min(30*DPR,mapS()/14))*(k===hover?1.8:1), has=(P[k].l&&P[k].l.length)||(P[k].w&&P[k].w.length), L=k===hover?LGW:has?LP:LR; if(L){ cx.globalCompositeOperation="lighter"; glow(SPP,p[0],p[1],mh*0.9,0.5); cx.globalCompositeOperation="source-over"; violin(p[0],p[1],mh,1,false,k,L); } continue; }
  violin(p[0],p[1],base*s*up*(k===hover?1.8:1),0.25+0.75*p[2],k===hover||up>1.4,k); }
 cx.globalAlpha=1; }
function size(){ var w=wrap.clientWidth, h=view===1?Math.round(w*0.54):w; DPR=Math.min(2,window.devicePixelRatio||1); W=Math.round(w*DPR); H=Math.round(h*DPR); art.width=W; art.height=H; art.style.width=w+"px"; art.style.height=h+"px"; if(view===1) clampPan(); }
var last=0;
function frame(tms){ raf=0; if(!vis||view===0) return; var dt=Math.min(0.1,(tms-last)/1000); last=tms;
 if(!drag&&!reduce&&view===2) ROT+=0.12*dt; draw(tms); if(!reduce) raf=requestAnimationFrame(frame); }
function go(){ if(view===0) return; if(!raf&&vis){ last=performance.now(); raf=requestAnimationFrame(frame); } }

// ---- the four views ----
var btns=bar.querySelectorAll("button");
function setView(v){ if(v!==0&&!init()) return; view=v;
 for(var k=0;k<btns.length;k++) btns[k].setAttribute("aria-pressed",String(+btns[k].getAttribute("data-v")===v));
 if(desc) desc.textContent=DESC[v];
 glob.hidden=v!==0; art.hidden=v===0; if(hint) hint.hidden=v!==0; if(sndB) sndB.hidden=v!==3;
 if(v===0){ if(raf){ cancelAnimationFrame(raf); raf=0; } try{ window.dispatchEvent(new Event("resize")); }catch(e){} return; }
 Z=1; OX=0; OY=0; ROT=v===3?0.12:0.6; TLT=v===3?0.2:0.3; SDN.last=null; size(); draw(performance.now()); go(); }
for(i=0;i<btns.length;i++) btns[i].addEventListener("click",function(){ setView(+this.getAttribute("data-v")); });
if("IntersectionObserver" in window) new IntersectionObserver(function(e){ vis=e[0].isIntersecting; go(); },{rootMargin:"60px"}).observe(wrap); else vis=true;
document.addEventListener("visibilitychange",function(){ if(!document.hidden) go(); });
var rz=0; window.addEventListener("resize",function(){ if(view===0) return; clearTimeout(rz); rz=setTimeout(function(){ size(); draw(performance.now()); },150); });
T0=performance.now();

// ---- zoom: the globe's own buttons, taken over while a new view is shown ----
function zoom(z,px,py){ z=Math.max(1,Math.min(view===1?8:4,z)); if(view===1){ if(px==null){ px=W/2; py=H/2; } var k=z/Z; OX=(OX-(px-W/2))*k+(px-W/2); OY=(OY-(py-H/2))*k+(py-H/2); } Z=z; if(view===1) clampPan(); draw(performance.now()); }
[["gZin",function(){ zoom(Z*1.4); }],["gZout",function(){ zoom(Z/1.4); }],["gZre",function(){ Z=1; OX=0; OY=0; ROT=view===3?0.12:0.6; TLT=view===3?0.2:0.3; draw(performance.now()); }]].forEach(function(b){
 var el=document.getElementById(b[0]); if(el) el.addEventListener("click",function(e){ if(view===0) return; e.stopImmediatePropagation(); e.preventDefault(); b[1](); },true); });
art.addEventListener("wheel",function(e){ if(!e.ctrlKey&&!e.metaKey) return; e.preventDefault(); var q=local(e); zoom(Z*(e.deltaY<0?1.12:0.89),q[0],q[1]); },{passive:false});

// ---- drag to turn, two fingers to zoom, tap a city ----
var drag=null, PTS={}, pinch=null;
function npts(){ var n=0,k; for(k in PTS) n++; return n; }
function two(){ var a=[],k; for(k in PTS) a.push(PTS[k]); return a; }
function local(e){ var r=art.getBoundingClientRect(); return [(e.clientX-r.left)*DPR,(e.clientY-r.top)*DPR]; }
function nearest(x,y){ var b=-1,bd=1e9,k; for(k=0;k<SP.length;k++){ var d=Math.hypot(SP[k][0]-x,SP[k][1]-y); if(d<bd){ bd=d; b=k; } } return bd<24*DPR?b:-1; }
art.addEventListener("pointerdown",function(e){ var q=local(e); PTS[e.pointerId]=q; try{ art.setPointerCapture(e.pointerId); }catch(x){}
 if(npts()===2){ var p=two(); pinch={d:Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])||1,z:Z}; drag=null; return; }
 drag={x:e.clientX,y:e.clientY,r:ROT,t:TLT,ox:OX,oy:OY,m:false,q:q}; });
art.addEventListener("pointermove",function(e){ var q=local(e); if(PTS[e.pointerId]) PTS[e.pointerId]=q;
 if(pinch&&npts()>=2){ var p=two(); zoom(pinch.z*Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])/pinch.d,(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2); return; }
 if(drag){ var dx=e.clientX-drag.x, dy=e.clientY-drag.y; if(Math.abs(dx)+Math.abs(dy)>5) drag.m=true; if(drag.m){ if(view===1){ if(Z>1){ OX=drag.ox+dx*DPR; OY=drag.oy+dy*DPR; clampPan(); draw(performance.now()); } } else { ROT=drag.r+dx*0.008; TLT=Math.max(-1.2,Math.min(1.2,drag.t+dy*0.006)); if(reduce) draw(performance.now()); } } return; }
 if(e.pointerType==="mouse"){ var h=nearest(q[0],q[1]); if(h!==hover){ hover=h; art.style.cursor=h>=0?"pointer":"grab"; if(reduce) draw(performance.now()); } } });
function lift(e){ delete PTS[e.pointerId]; if(npts()<2) pinch=null; }
art.addEventListener("pointercancel",function(e){ lift(e); drag=null; });
art.addEventListener("pointerup",function(e){ var wasPinch=!!pinch; lift(e); if(wasPinch||npts()>0){ drag=null; return; }
 if(drag&&!drag.m){ var n=nearest(drag.q[0],drag.q[1]); if(n>=0){ if(window.__ssGlobeSelect) try{ window.__ssGlobeSelect(n); }catch(x){} if(view===3) fire(n,reduce?2:(performance.now()-T0)/1000); draw(performance.now()); } }
 drag=null; });
art.addEventListener("pointerleave",function(){ hover=-1; });

// ---- sound (Sonic DNA only) ----
if(sndB) sndB.addEventListener("click",function(){ SDN.snd=!SDN.snd; sndB.setAttribute("aria-pressed",String(SDN.snd));
 if(SDN.snd&&window.SSAudio){ var a=SSAudio.ctx(); if(a&&!SDN.buf&&!SDN.busy&&window.fetch){ SDN.busy=true;
  fetch("audio/violin-elysium-d5.mp3").then(function(r){ return r.arrayBuffer(); }).then(function(b){ a.decodeAudioData(b,function(x){ SDN.buf=x; },function(){ SDN.busy=false; }); }).catch(function(){ SDN.busy=false; }); } } });
document.addEventListener("ss:audio",function(){ if(SDN.snd){ SDN.snd=false; if(sndB) sndB.setAttribute("aria-pressed","false"); } });
})();

/* © Zschornak Entertainment · sethschwarz.com · SSDR-A440 */;window.SSDR="A440 · Zschornak Entertainment · sethschwarz.com";