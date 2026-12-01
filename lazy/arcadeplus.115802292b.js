/* © Zschornak Entertainment, Martin Zschornak · sethschwarz.com · All rights reserved · SSDR-A440 */

/* ===== arcadeplus.js (16 Nov 2026) =====
   The cabinet keeps a record, so a second run has a reason: a rank that grows with play time, a set list of the eight
   tracks the games play, sixteen badges, the nearest goal on the game-over panel, and a challenge link for a friend.
   Everything stays in this browser (localStorage "ss-meta"); nothing is sent anywhere. Invented names only (rule 1).
   It listens to the arcade's own events ("ss:arcade": start, over, gv, menu) and never reaches into the games.
   Source: source/polish/arcadeplus.js · put into the page by source/polish/apply.py */
(function(){
  var sec=document.getElementById("nArcade"), API=window.__ssArcade; if(!sec||!API) return;
  var KEY="ss-meta", each=Array.prototype.forEach;
  var GAMES={1:"The Frequency Arcade",2:"The Playa Runner",3:"The Quest for the Golden Violin"};
  var HS={1:"ss-arcade-hs",2:"ss-runner-hs",3:"ss-violin-hs"};
  // ranks are the slots of a night; the points are seconds played plus a little for zones, goals and bests
  var RANKS=[[0,"Soundcheck"],[60,"Warm-up"],[200,"Opening slot"],[500,"Peak time"],[1000,"Closing set"],[2000,"Sunrise set"],[4000,"Resident"],[7000,"Headliner"],[11000,"Sunrise encore"],[16000,"Run-out groove"]];   // the last three: item 130
  var TRACKS={}, NT=0; try{ var td=JSON.parse(document.getElementById("arcadeTracks").textContent).tracks||{}; Object.keys(td).forEach(function(k){ if(td[k]&&td[k].t){ TRACKS[k]=td[k].t; NT++; } }); }catch(e){}   // titles as the page itself lists them
  var BADGES=[
    ["first","Doors open","Finish your first run"],
    ["main","Mainstage","Reach The Mainstage in The Frequency Arcade"],
    ["x8","Locked in","Forty in a row: the ×8 multiplier"],
    ["sak","Sakhalin mode","A whole zone of the playa without a hit"],
    ["one","On the one","Ten jumps on the beat in one run"],
    ["rosin","Camp Rosin","Find your violin in Violin Chaser"],
    ["stage","On stage","Reach the stage before your set starts"],
    ["gv","The Golden Violin","Catch it at the end of Golden Hour"],
    ["hor","Event horizon","Cross the horizon in Singularity"],
    ["three","Three for three","Play all three games on one day"],
    ["days","Three days running","Come back three days in a row"],
    ["set","Full set list","Play to every track in the set list"],
    ["drop","First drop","Last through a drop on The Mainstage"],
    ["grec","Gold pressing","Reach the Golden Record on The Mainstage"],
    ["r78","78 rpm","Last through 78 rpm: your initials go into the run-out groove"],
    ["set7","Seven sets","Play today’s set on seven days"]
  ];
  var TWISTS=["Double Score","Chill Night","Glass Heart","Combo Rush","Free Flow"];   // same order as the games' own list

  function load(){ var o=null; try{ o=JSON.parse(localStorage.getItem(KEY)||"null"); }catch(e){} if(!o||typeof o!=="object") o={}; o.xp=+o.xp||0; o.runs=+o.runs||0; o.tr=o.tr||{}; o.bd=o.bd||{}; o.best=o.best||{}; o.day=o.day||{k:0,g:{}}; o.ini=o.ini||""; return o; }
  function save(o){ try{ var c=JSON.parse(localStorage.getItem(KEY)||"null"); if(c&&c.bd&&c.bd.fire&&o.bd&&!o.bd.fire) o.bd.fire=c.bd.fire; localStorage.setItem(KEY,JSON.stringify(o)); }catch(e){} }   // keeps the secret badge Sweat Heartz writes (77 K)
  function dayKey(d){ d=d||new Date(); return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate(); }
  function fmt(n){ return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,","); }
  function rankOf(xp){ var i=0; for(var k=0;k<RANKS.length;k++) if(xp>=RANKS[k][0]) i=k; return i; }
  function count(o){ var n=0; for(var k in o) if(o.hasOwnProperty(k)&&o[k]) n++; return n; }
  function el(tag,cls,txt){ var e=document.createElement(tag); if(cls) e.className=cls; if(txt!==undefined) e.textContent=txt; return e; }
  function line(cls,parts){ var p=el("p",cls); parts.forEach(function(x){ if(typeof x==="string") p.appendChild(document.createTextNode(x)); else { var b=el("b","",x[0]); p.appendChild(b); } }); return p; }

  var M=load(), chal=null, lastOver=null;
  var attract=sec.querySelector('.ac-panel[data-s="attract"]'), meta=document.getElementById("acMeta"), share=document.getElementById("acShare");
  var startBtn=attract?attract.querySelector('.ac-btn[data-act="start"]'):null;

  // ---------- the line on the start panel, and a friend's challenge ----------
  var rankP=el("p","ac-rank"), chalP=el("p","ac-chal"); rankP.hidden=true; chalP.hidden=true;
  if(attract&&startBtn){ attract.insertBefore(chalP,startBtn); attract.insertBefore(rankP,startBtn); }
  function drawRank(){ if(!M.runs){ rankP.hidden=true; return; } var r=rankOf(M.xp); rankP.textContent=""; rankP.appendChild(el("b","",RANKS[r][1])); rankP.appendChild(document.createTextNode(" · "+fmt(M.xp)+" XP · set list "+count(M.tr)+"/"+NT)); rankP.hidden=false; }
  function drawChal(){ if(!chal){ chalP.hidden=true; return; } chalP.textContent=""; chalP.appendChild(el("b","",chal.i||"A friend")); chalP.appendChild(document.createTextNode(" scored ")); chalP.appendChild(el("b","",fmt(chal.s))); chalP.appendChild(document.createTextNode(" in "+GAMES[chal.g]+". Beat it.")); chalP.hidden=false; }

  // ---------- the cabinet's record, under the deck ----------
  var cab=el("details","ac-cabinet"), sum=el("summary"), box=el("div","ac-cab-in"); cab.appendChild(sum); cab.appendChild(box);
  var deck=sec.querySelector(".ac-deck"); if(deck&&deck.parentNode) deck.parentNode.insertBefore(cab,deck.nextSibling);
  function drawCab(){
    var r=rankOf(M.xp), nx=RANKS[r+1], nb=count(M.bd), nt=count(M.tr);
    sum.textContent="";
    if(!M.runs){ sum.appendChild(el("span","","Your cabinet: a rank, a set list of "+NT+" tracks, "+BADGES.length+" badges. Play a run to open it.")); }
    else { sum.appendChild(el("span","rk",RANKS[r][1])); sum.appendChild(el("span","",nx?fmt(M.xp)+" / "+fmt(nx[0])+" XP":fmt(M.xp)+" XP"));
      sum.appendChild(el("span","","Set list "+nt+"/"+NT)); sum.appendChild(el("span","","Badges "+nb+"/"+BADGES.length)); }
    sum.appendChild(el("span","pm","+"));
    box.textContent="";
    var d1=el("div"); d1.appendChild(el("h4","","Rank")); var rk=el("div","ac-ranks");
    RANKS.forEach(function(x,i){ rk.appendChild(el("span",i===r?"now":i<r?"on":"",x[1]+(i>r?" · "+fmt(x[0]):""))); }); d1.appendChild(rk);
    d1.appendChild(el("p","","One point for every second you play, more for new zones, daily goals and personal bests.")); box.appendChild(d1);
    var d2=el("div"); d2.appendChild(el("h4","","Set list · "+nt+" of "+NT)); var ul=el("ul","ac-chips");
    Object.keys(TRACKS).forEach(function(k){ ul.appendChild(el("li",M.tr[k]?"on":"",M.tr[k]?TRACKS[k]:"? ? ?")); }); d2.appendChild(ul);
    d2.appendChild(el("p","","Every level plays one of his tracks. The tracks rotate from run to run and from game to game.")); box.appendChild(d2);
    var d3=el("div"); d3.appendChild(el("h4","","Badges · "+nb+" of "+BADGES.length)); var ub=el("ul","ac-chips");
    BADGES.forEach(function(b){ var li=el("li",M.bd[b[0]]?"on gold":"",b[1]); li.appendChild(el("small","",b[2])); ub.appendChild(li); });
    try{ var st=JSON.parse(localStorage.getItem(KEY)||"null"); if(st&&st.bd&&st.bd.fire) M.bd.fire=st.bd.fire; }catch(e){}
    if(M.bd.fire){ var lf=el("li","on gold","Fire Keeper"); lf.appendChild(el("small","","Three finales of fire in one set")); ub.appendChild(lf); }   // secret badge, shown only once earned (77 K)
    d3.appendChild(ub); box.appendChild(d3);
    box.appendChild(el("p","","Kept in this browser only. Nothing is sent anywhere."));
  }

  // ---------- a quiet dot on the Arcade tab while today's run is still open ----------
  function drawDot(){ var tab=document.querySelector('.subnav button[data-go="nArcade"]'); if(!tab) return; tab.classList.toggle("has-dot",M.runs>0&&M.day.k!==dayKey()); }

  // ---------- the board as the player sees it (seeded or their own) ----------
  function boardNow(g){ var b=null; try{ b=JSON.parse(localStorage.getItem(HS[g])||"null"); }catch(e){} if(b&&b.length) return b;
    var out=[]; each.call(sec.querySelectorAll(".ac-board-over .ac-board li"),function(li){ var i=li.querySelector("b"), s=li.querySelector("span"); if(i&&s) out.push({i:i.textContent,s:parseInt(s.textContent,10)||0}); }); return out; }

  // ---------- after a run ----------
  function onOver(d){
    lastOver=d; var g=d.game, today=dayKey(), fresh=[], got=[], xp0=M.xp, r0=rankOf(M.xp);
    // points: a second played is a point; zones, the daily goal and a personal best add a little
    var en=d.enc||null, gain=Math.min(300,Math.max(0,d.secs|0))+10*(d.zone|0)+(en?5*Math.min(20,en.g|0):0);
    if(M.day.k!==today){ var y=new Date(); y.setDate(y.getDate()-1); M.day={k:today,g:{},goal:0,streak:(M.day.k===dayKey(y)?(M.day.streak||1)+1:1)}; gain+=5; }
    M.day.g[g]=1;
    if(d.c>=d.goal&&!M.day.goal){ M.day.goal=1; gain+=15; }
    var best=+M.best[g]||0, pb=d.score>best; if(pb){ if(best>0) gain+=25; M.best[g]=d.score; }
    M.runs++; M.xp+=gain;
    (d.keys||[]).forEach(function(k){ if(k&&TRACKS[k]&&!M.tr[k]){ M.tr[k]=1; fresh.push(TRACKS[k]); } });
    function badge(id,ok){ if(ok&&!M.bd[id]){ M.bd[id]=today; for(var i=0;i<BADGES.length;i++) if(BADGES[i][0]===id) got.push(BADGES[i][1]); } }
    badge("first",true); badge("main",g===1&&d.zone>=2); badge("x8",d.streak>=40); badge("sak",g===2&&d.sakhalin>0); badge("one",g===2&&d.onbeat>=10);
    badge("rosin",g===2&&d.found); badge("stage",g===2&&d.stage); badge("gv",g===3&&d.gv); badge("hor",g===3&&d.horizon>0);
    badge("three",M.day.g[1]&&M.day.g[2]&&M.day.g[3]); badge("days",(M.day.streak||1)>=3); badge("set",NT>0&&count(M.tr)>=NT);
    if(en){ badge("drop",en.g>=1); badge("grec",en.g>=4); badge("r78",!!en.wall); badge("set7",en.sets>=7); }
    save(M);

    // the nearest goal: a challenge first, then whatever is closest
    var near=[];
    if(d.target>0){ var who=(chal&&chal.i)||"your friend";
      if(d.score>d.target) near.push([0,line("near",["You beat ",[who],"’s ",[fmt(d.target)],". Send it back."])]);
      else near.push([0,line("near",[[fmt(d.target-d.score)]," short of ",[who],"’s ",[fmt(d.target)],"."])]); }
    var b=boardNow(g).slice().sort(function(x,y){ return x.s-y.s; }), above=null; for(var i=0;i<b.length;i++){ if(b[i].s>d.score){ above=b[i]; break; } }
    if(above&&d.score>0) near.push([(above.s-d.score)/Math.max(1,above.s),line("near",[[fmt(above.s-d.score)]," points to pass ",[String(above.i).replace(/[^A-Z0-9 ]/g,"")||"the next name"]," on the board."])]);
    if(!pb&&best>0) near.push([(best-d.score)/Math.max(1,best),line("near",[[fmt(best-d.score)]," short of your best, ",[fmt(best)],"."])]);
    if(d.toNext>0&&d.nextName) near.push([d.toNextRatio||0.5,line("near",[[fmt(d.toNext)+" "+d.unit]," to ",[d.nextName],"."])]);
    near.sort(function(x,y){ return x[0]-y[0]; });

    if(meta){ meta.textContent="";
      if(pb&&best>0) meta.appendChild(line("got",["New personal best: ",[fmt(d.score)],"."]));
      if(en&&en.daily) meta.appendChild(line("got",["Today’s set: ",[fmt(d.score)]," · a new set tomorrow"]));
      near.slice(0,pb&&best>0?1:2).forEach(function(n){ meta.appendChild(n[1]); });
      if(en&&(d.streak>=10||en.perf>0)) meta.appendChild(line("",["Streak ",[String(d.streak)]," · ",[String(en.perf)]," perfect"+(en.chord?" · "+en.chord+(en.chord===1?" chord":" chords"):"")]));
      var r1=rankOf(M.xp), nx=RANKS[r1+1], lo=RANKS[r1][0];
      meta.appendChild(line(r1>r0?"got":"",r1>r0?["New rank: ",[RANKS[r1][1]]," · +"+gain+" XP"]:["+"+gain+" XP · ",[RANKS[r1][1]],nx?" · "+fmt(nx[0]-M.xp)+" to "+nx[1]:""]));
      var barx=el("div","ac-xp"), fill=el("i"); barx.appendChild(fill); meta.appendChild(barx);
      var p0=nx?Math.max(0,Math.min(1,(Math.max(xp0,lo)-lo)/(nx[0]-lo))):1, p1=nx?Math.max(0,Math.min(1,(M.xp-lo)/(nx[0]-lo))):1;
      fill.style.setProperty("--p",r1>r0?"0":p0.toFixed(3)); setTimeout(function(){ fill.style.setProperty("--p",p1.toFixed(3)); },60);
      if(fresh.length) meta.appendChild(line("got",["New in your set list: ",[fresh.join(" · ")]," ("+count(M.tr)+"/"+NT+")"]));
      if(got.length) meta.appendChild(line("got",[got.length>1?"New badges: ":"New badge: ",[got.join(" · ")]]));
      var nextTw=TWISTS[(d.run+1+today)%TWISTS.length]; meta.appendChild(line("",["Next run: ",[nextTw],(M.day.streak||1)>1?" · day "+M.day.streak+" in a row":""]));
      meta.hidden=false; }
    if(share){ share.hidden=!(d.score>0); share.textContent=d.target>0&&d.score>d.target?"Send it back":"Challenge a friend"; }
    drawRank(); drawCab(); drawDot();
  }

  // ---------- a challenge link: the score travels in the address, nothing else ----------
  function shareUrl(d){ var ini=(M.ini||"").replace(/[^A-Z0-9]/g,"").slice(0,3); return location.origin+location.pathname+"?c="+d.game+"."+d.score+(ini?"."+ini:"")+"#night"; }
  if(share) share.addEventListener("click",function(){ if(!lastOver) return; var d=lastOver, url=shareUrl(d), txt="I scored "+fmt(d.score)+" in "+(d.enc&&d.enc.daily?"today’s set of ":"")+GAMES[d.game]+"."+(d.enc&&d.enc.daily?" Same notes for everyone today.":"")+" Beat it:";
    function copied(){ share.textContent="Link copied"; setTimeout(function(){ share.textContent="Challenge a friend"; },2200); }
    function copy(){ try{ navigator.clipboard.writeText(txt+" "+url).then(copied,function(){ window.prompt("Copy this link:",url); }); }catch(e){ window.prompt("Copy this link:",url); } }
    if(navigator.share){ try{ navigator.share({title:"Seth Schwarz · Arcade",text:txt,url:url}).catch(function(){}); }catch(e){ copy(); } } else copy(); });
  // remember the initials a player enters, for the link
  var ini=document.getElementById("acIni"), form=document.getElementById("acEntry");
  if(ini&&form) form.addEventListener("submit",function(){ var v=(ini.value||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,3); if(v){ M.ini=v; save(M); } },true);

  function readChallenge(){ var m=/[?&]c=([123])\.(\d{1,7})(?:\.([A-Za-z0-9]{1,3}))?(?:&|$)/.exec(location.search); if(!m) return null; var s=parseInt(m[2],10); if(!(s>0)) return null; return {g:+m[1],s:s,i:(m[3]||"").toUpperCase()}; }
  chal=readChallenge();
  if(chal){
    try{ if(root().getAttribute("data-side")!=="night") location.hash="#night"; }catch(e){}   // the page's own hash rule turns to the night side, without the switch sound
    try{ API.game(chal.g); API.target(chal.s); }catch(e){}
    try{ history.replaceState(null,"",location.pathname+"#night"); }catch(e){}
    setTimeout(function(){ try{ sec.scrollIntoView({block:"start"}); }catch(e){} },700);
  }
  function root(){ return document.documentElement; }

  document.addEventListener("ss:arcade",function(ev){ var d=ev.detail||{};
    if(d.type==="over") onOver(d);
    else if(d.type==="start"){ if(meta) meta.hidden=true; if(share) share.hidden=true; if(chal&&d.game!==chal.g){ try{ API.target(0); }catch(e){} } else if(chal){ try{ API.target(chal.s); }catch(e){} } }
  });
  drawRank(); drawChal(); drawCab(); drawDot();
  window.__ssMeta={state:function(){ return JSON.parse(JSON.stringify(M)); },reset:function(){ M={xp:0,runs:0,tr:{},bd:{},best:{},day:{k:0,g:{}},ini:""}; save(M); drawRank(); drawCab(); drawDot(); }};
})();

/* © Zschornak Entertainment · sethschwarz.com · SSDR-A440 */;window.SSDR="A440 · Zschornak Entertainment · sethschwarz.com";