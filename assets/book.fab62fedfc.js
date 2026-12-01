
/* ===== book.js ===== */
/* Seth Schwarz · Dr. Martin Zschornak: booking modal.
   One dialog that follows the side of the page. Night = a show, to Schwarzbooking. Day = a talk, to Dr. Martin Zschornak.
   Without a form service it prepares the email, the calendar invite or the text to copy. Set
     window.SS_BOOK_ENDPOINT = { night: "https://…", day: "https://…" }
   to a form service that accepts a JSON POST and the dialog sends the request itself and confirms on the page. */
(function () {
  "use strict";
  if (window.SSBook) return;
  var root = document.documentElement, each = Array.prototype.forEach;
  var TO = { night: "hello@schwarzbooking.com", day: "doctor.martin@icloud.com" };
  var COPY = {
    night: { eyebrow: "Booking · Seth Schwarz", title: "Request a date.", sub: "Two minutes, and the agency has everything it needs to answer: the date, the place, the kind of night and your budget.",
      note: "<b>We reply within 48 hours.</b> Everything goes to hello@schwarzbooking.com, Schwarzbooking Agency. The calendar buttons open an all-day invite in your own calendar with the agency as guest.",
      need: "Add the date and your email first, so the agency can answer.", mail: "Email the request", send: "Send the request", done: "Sent. The agency replies within 48 hours.", open: "Request a date" },
    day: { eyebrow: "Speaking · Dr. Martin Zschornak", title: "Invite him to speak.", sub: "Write with the event, the date, the audience and the format. Talks are planned around the clinic, so the calendar fills from the front.",
      note: "<b>He replies within 48 hours.</b> The enquiry goes to doctor.martin@icloud.com. Shows are booked separately, as Seth Schwarz, through Schwarzbooking.",
      need: "Add the event, the date and your email first, so he can answer.", mail: "Email the enquiry", send: "Send the enquiry", done: "Sent. He replies within 48 hours.", open: "Invite him to speak" }
  };
  var FIELDS = {
    night: [
      { id: "date", label: "Date", type: "date", req: 1 }, { id: "alt", label: "Back-up date", type: "date" },
      { id: "place", label: "City and venue", type: "text", ph: "e.g. Lisbon, LX Factory" },
      { id: "type", label: "Event type", opts: ["Festival", "Club night", "Private event", "Brand or corporate", "Concert hall", "Other"] },
      { id: "set", label: "Set", opts: ["DJ set with live violin", "ARTEMIDES with Lydgen (voice and violin)", "Concert or ambient set"] },
      { id: "len", label: "Set length", opts: ["2 hours", "1 hour", "3 hours or more", "Sunrise or sunset slot", "To discuss"] },
      { id: "size", label: "Audience size", type: "text", ph: "e.g. 800", im: "numeric" }, { id: "budget", label: "Budget", type: "text", ph: "Your budget, or 'to discuss'" },
      { id: "brief", label: "About the event", type: "area", ph: "The crowd, the vibe, the line-up, the slot, travel", wide: 1 },
      { id: "name", label: "Your name", type: "text", ac: "name" }, { id: "mail", label: "Your email", type: "email", ac: "email", req: 1 },
      { id: "tel", label: "Phone (optional)", type: "tel", ac: "tel" }
    ],
    day: [
      { id: "event", label: "Event", type: "text", ph: "e.g. annual congress, company day", req: 1 }, { id: "date", label: "Date", type: "date", req: 1 },
      { id: "place", label: "City and venue", type: "text", ph: "City, and the hall if you know it" }, { id: "org", label: "Organiser", type: "text", ph: "Institution or company", ac: "organization" },
      { id: "format", label: "Format", opts: ["Keynote, 45 min · What sound does to fear", "Talk, 30 to 45 min · Improvisation as a discipline", "Talk, 30 min · The instrument and the machine", "Talk and closing set", "Panel", "Masterclass", "To discuss"] },
      { id: "lang", label: "Language", opts: ["English", "German"] },
      { id: "aud", label: "Audience", type: "text", ph: "Who is in the room, and how many" }, { id: "budget", label: "Budget or honorarium", type: "text", ph: "Your budget, or 'to discuss'" },
      { id: "brief", label: "About the event", type: "area", ph: "The theme, the programme around the talk, what the audience should take home", wide: 1 },
      { id: "name", label: "Your name", type: "text", ac: "name" }, { id: "mail", label: "Your email", type: "email", ac: "email", req: 1 }
    ]
  };
  var mode = "night", vals = {}, dlg, q = {}, sent = false;
  /* item 142: the dialog asks in four short steps; every field stays, only the starred ones are needed */
  var STEP = { night: { date: 1, alt: 1, place: 1, type: 2, set: 2, len: 2, size: 2, budget: 3, brief: 3, name: 4, mail: 4, tel: 4 },
    day: { event: 1, date: 1, place: 1, org: 1, format: 2, lang: 2, aud: 2, budget: 3, brief: 3, name: 4, mail: 4 } };
  var STEPS = { night: ["Date and place", "The night", "Budget", "Contact"], day: ["Event and date", "Format", "Budget", "Contact"] }, step = 1;
  function stepOf(id) { return (STEP[mode] && STEP[mode][id]) || 4; }
  function go(n, focus) {
    step = Math.max(1, Math.min(4, n)); dlg.setAttribute("data-step", String(step));
    each.call(q.fields.children, function (l) { l.hidden = +l.getAttribute("data-step") !== step; });
    each.call(q.steps.querySelectorAll("button"), function (b, i) { b.setAttribute("aria-current", i + 1 === step ? "step" : "false"); b.classList.toggle("done", i + 1 < step); });
    q.back.hidden = step === 1; q.next.hidden = step === 4; q.ft.hidden = step !== 4 || !q.done.hidden;
    if (focus) { var l = q.fields.querySelector(':scope > [data-step="' + step + '"]'), f = l && l.querySelector("input,select,textarea"); if (f) f.focus(); }
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function side() { return root.getAttribute("data-side") === "night" ? "night" : "day"; }
  function v(id) { return (vals[id] || "").trim(); }
  function fmtDate(d) { if (!d) return ""; var p = d.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" }); }
  function ymd(d, add) { var p = d.split("-"), x = new Date(+p[0], +p[1] - 1, +p[2] + (add || 0)); return x.getFullYear() + String(x.getMonth() + 1).padStart(2, "0") + String(x.getDate()).padStart(2, "0"); }
  function iso(d, add) { var y = ymd(d, add); return y.slice(0, 4) + "-" + y.slice(4, 6) + "-" + y.slice(6); }
  function endpoint() { var c = window.SS_BOOK_ENDPOINT; return !c ? "" : typeof c === "string" ? c : c[mode] || ""; }

  function brief() {
    if (mode === "night") return "Date: " + fmtDate(v("date")) + (v("alt") ? " (back-up: " + fmtDate(v("alt")) + ")" : "") + "\nCity and venue: " + v("place") + "\nEvent type: " + v("type") + "\nSet: " + v("set") + "\nSet length: " + v("len")
      + "\nAudience size: " + v("size") + "\nBudget: " + v("budget") + "\n\nAbout the event:\n" + v("brief") + "\n\nFrom: " + v("name") + " <" + v("mail") + ">" + (v("tel") ? "\nPhone: " + v("tel") : "") + "\n\nSent from the booking form on sethschwarz.com";
    return "Event: " + v("event") + "\nDate: " + fmtDate(v("date")) + "\nCity and venue: " + v("place") + "\nOrganiser: " + v("org") + "\nFormat: " + v("format") + "\nLanguage: " + v("lang") + "\nAudience: " + v("aud")
      + "\nBudget or honorarium: " + v("budget") + "\n\nAbout the event:\n" + v("brief") + "\n\nFrom: " + v("name") + " <" + v("mail") + ">\n\nSent from the speaking form on sethschwarz.com";
  }
  function subject() {
    return mode === "night" ? "Date request: Seth Schwarz, " + (fmtDate(v("date")) || "date tbc") + (v("place") ? ", " + v("place") : "")
      : "Speaking enquiry: Dr. Martin Zschornak, " + (fmtDate(v("date")) || "date tbc") + (v("event") ? ", " + v("event") : "");
  }
  function field(f) {
    var a = 'id="bk_' + f.id + '" name="' + f.id + '"' + (f.req ? ' required aria-required="true"' : "") + ' autocomplete="' + (f.ac || "off") + '"' + (f.ph ? ' placeholder="' + esc(f.ph) + '"' : "") + (f.im ? ' inputmode="' + f.im + '"' : "");
    var c = f.opts ? "<select " + a + ">" + f.opts.map(function (o) { return '<option value="' + esc(o) + '">' + esc(o) + "</option>"; }).join("") + "</select>" : f.type === "area" ? "<textarea " + a + ' rows="3"></textarea>' : '<input type="' + f.type + '" ' + a + ">";
    return "<label" + (f.wide ? ' class="bk-wide"' : "") + ' data-step="' + stepOf(f.id) + '"><span>' + esc(f.label) + (f.req ? ' <i aria-hidden="true">*</i>' : "") + "</span>" + c + "</label>";
  }
  function read() { each.call(q.fields.querySelectorAll("input,select,textarea"), function (n) { vals[n.name] = n.value; if (n.type === "date") n.classList.toggle("bk-empty", !n.value); }); }
  function note(html, err) { q.note.className = "bk-note" + (err ? " err" : ""); q.note.innerHTML = html; }
  function refresh() {
    read();
    var b = brief(), s = subject(), d = v("date"), to = TO[mode];
    q.mail.href = "mailto:" + to + "?subject=" + encodeURIComponent(s) + "&body=" + encodeURIComponent(b);
    if (mode === "night" && d) {
      var t = "HOLD request: Seth Schwarz" + (v("place") ? ", " + v("place") : "");
      q.gcal.href = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(t) + "&dates=" + ymd(d) + "/" + ymd(d, 1) + "&details=" + encodeURIComponent(b) + "&location=" + encodeURIComponent(v("place")) + "&add=" + encodeURIComponent(to);
      q.ocal.href = "https://outlook.office.com/calendar/0/deeplink/compose?subject=" + encodeURIComponent(t) + "&startdt=" + iso(d) + "&enddt=" + iso(d, 1) + "&allday=true&body=" + encodeURIComponent(b) + "&location=" + encodeURIComponent(v("place")) + "&to=" + encodeURIComponent(to);
    }
  }
  function valid() {
    read(); var bad = null;
    FIELDS[mode].forEach(function (f) {
      var n = q.fields.querySelector('[name="' + f.id + '"]'), okv = !f.req || (f.type === "email" ? /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v(f.id)) : !!v(f.id));
      if (okv) n.removeAttribute("aria-invalid"); else { n.setAttribute("aria-invalid", "true"); bad = bad || n; }
    });
    if (bad) { go(stepOf(bad.name)); note(esc(COPY[mode].need), true); bad.focus(); return false; }
    note(COPY[mode].note); return true;
  }
  function setMode(m) {
    if (q.fields.children.length) read();
    mode = m === "day" ? "day" : "night"; sent = false; dlg.setAttribute("data-mode", mode);
    var c = COPY[mode];
    q.eyebrow.textContent = c.eyebrow; q.title.textContent = c.title; q.sub.textContent = c.sub;
    q.fields.innerHTML = FIELDS[mode].map(field).join(""); q.fields.hidden = false; q.ft.hidden = false; q.modes.hidden = false; q.steps.hidden = false; q.snav.hidden = false;
    each.call(q.steps.querySelectorAll("span"), function (s, i) { s.textContent = STEPS[mode][i]; }); q.done.hidden = true; q.out.hidden = true;
    each.call(q.fields.querySelectorAll("input,select,textarea"), function (n) { if (vals[n.name] != null && (n.tagName !== "SELECT" || [].some.call(n.options, function (o) { return o.value === vals[n.name]; }))) n.value = vals[n.name]; });
    each.call(q.modes.querySelectorAll("button"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-mode") === mode)); });
    q.mail.textContent = c.mail; q.send.textContent = c.send;
    var ep = endpoint(); q.send.hidden = !ep; q.mail.className = ep ? "bk-sec" : "bk-pri";
    q.gcal.hidden = q.ocal.hidden = mode !== "night";
    note(c.note); refresh(); go(1);
  }
  function open(m) {
    setMode(m || side());
    if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); }
    var f = q.fields.querySelector("input,select,textarea"); if (f) setTimeout(function () { f.focus(); }, 30);
  }
  function close() { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
  function copy() {
    if (!valid()) return;
    var t = "To: " + TO[mode] + "\nSubject: " + subject() + "\n\n" + brief(), ok = function () { note("Copied. Paste it into an email to " + esc(TO[mode]) + "."); }, fb = function () { q.out.hidden = false; q.out.value = t; q.out.focus(); q.out.select(); note("Select the text below, copy it and send it to " + esc(TO[mode]) + "."); };
    try { navigator.clipboard.writeText(t).then(ok, fb); } catch (e) { fb(); }
  }
  function send() {
    if (!valid() || sent) return;
    var ep = endpoint(); if (!ep) return;
    note("Sending…"); sent = true;
    fetch(ep, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify({ kind: mode === "night" ? "show" : "talk", to: TO[mode], subject: subject(), message: brief(), replyTo: v("mail"), fields: vals }) })
      .then(function (r) { if (!r.ok) throw new Error(String(r.status)); q.fields.hidden = true; q.ft.hidden = true; q.modes.hidden = true; q.steps.hidden = true; q.snav.hidden = true; q.done.hidden = false; q.done.querySelector("p").textContent = COPY[mode].done; q.note.innerHTML = ""; })
      .catch(function () { sent = false; note("That did not go through. Use the email button, or copy the text and send it to " + esc(TO[mode]) + ".", true); });
  }
  function build() {
    dlg = document.createElement("dialog"); dlg.className = "bk"; dlg.id = "ssBook"; dlg.setAttribute("aria-labelledby", "bkTitle");
    dlg.innerHTML = '<form class="bk-form" novalidate><header class="bk-hd"><div><p class="bk-eyebrow"></p><h2 class="bk-title" id="bkTitle"></h2><p class="bk-sub"></p></div><button type="button" class="bk-x" data-bk="x" aria-label="Close">×</button></header>'
      + '<div class="bk-body"><div class="bk-modes" role="group" aria-label="What would you like to book?"><button type="button" data-mode="night">A show · Seth Schwarz</button><button type="button" data-mode="day">A talk · Dr. Martin Zschornak</button></div>'
      + '<ol class="bk-steps" aria-label="Steps"><li><button type="button" data-bk="step" data-n="1"><b>1</b><span></span></button></li><li><button type="button" data-bk="step" data-n="2"><b>2</b><span></span></button></li><li><button type="button" data-bk="step" data-n="3"><b>3</b><span></span></button></li><li><button type="button" data-bk="step" data-n="4"><b>4</b><span></span></button></li></ol>'
      + '<div class="bk-fields"></div><div class="bk-stepnav"><button type="button" class="bk-sec" data-bk="back">Back</button><button type="button" class="bk-pri" data-bk="next">Next</button></div><div class="bk-done" hidden><p></p><span>You can close this window.</span></div><p class="bk-note" role="status" aria-live="polite"></p><textarea class="bk-out" readonly hidden aria-label="The request as text"></textarea></div>'
      + '<footer class="bk-ft"><button type="button" class="bk-pri" data-bk="send" hidden></button><a class="bk-pri" data-bk="mail" href="#"></a><a class="bk-sec" data-bk="gcal" href="#" target="_blank" rel="noopener">Google Calendar invite</a><a class="bk-sec" data-bk="ocal" href="#" target="_blank" rel="noopener">Outlook invite</a><button type="button" class="bk-sec" data-bk="copy">Copy text</button></footer></form>';
    document.body.appendChild(dlg);
    ["eyebrow", "title", "sub", "modes", "fields", "done", "note", "out", "ft", "steps"].forEach(function (k) { q[k] = dlg.querySelector(".bk-" + k); });
    q.snav = dlg.querySelector(".bk-stepnav"); q.back = dlg.querySelector('[data-bk="back"]'); q.next = dlg.querySelector('[data-bk="next"]');
    ["send", "mail", "gcal", "ocal"].forEach(function (k) { q[k] = dlg.querySelector('[data-bk="' + k + '"]'); });
    dlg.querySelector("form").addEventListener("submit", function (e) { e.preventDefault(); if (step < 4) return go(step + 1, true); if (valid() && endpoint()) send(); });
    q.fields.addEventListener("input", refresh); q.fields.addEventListener("change", refresh);
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg) return close();                                   // a click on the backdrop
      var t = e.target.closest ? e.target.closest("[data-bk],[data-mode]") : null; if (!t || t === dlg) return;   // the dialog itself carries data-mode: a tap in a field must not rebuild the fields
      if (t.hasAttribute("data-mode")) return setMode(t.getAttribute("data-mode"));
      var a = t.getAttribute("data-bk");
      if (a === "x") return close();
      if (a === "next") return go(step + 1, true);
      if (a === "back") return go(step - 1, true);
      if (a === "step") return go(+t.getAttribute("data-n"), true);
      if (a === "copy") return copy();
      if (a === "send") return send();
      if (!valid()) { e.preventDefault(); return; }
      refresh();
      if (a === "mail") note("Your email app should open with the request ready to send. If nothing opens, use Copy text and send it to " + esc(TO[mode]) + ".");
      else note("The invite opens in a new tab. Press send there, and the date lands in the agency's calendar as a hold request.");
    });
    // every "Request a date" and "Invite him to speak" on the page opens the dialog
    document.addEventListener("click", function (e) {
      var t = e.target && e.target.closest ? e.target.closest('[data-book],[data-go="book"],[data-go="dAsk"]') : null; if (!t || dlg.contains(t)) return;
      e.preventDefault(); e.stopPropagation();
      open(t.getAttribute("data-book") || (t.hasAttribute("data-go") ? (t.getAttribute("data-go") === "book" ? "night" : "day") : side()));
    }, true);
    var sw = document.querySelector(".bar .switch");
    if (sw) { var hb = document.createElement("button"); hb.type = "button"; hb.className = "bk-open"; hb.setAttribute("data-book", ""); sw.appendChild(hb); var lab = function () { hb.textContent = COPY[side()].open; }; lab(); new MutationObserver(lab).observe(root, { attributes: true, attributeFilter: ["data-side"] }); }
    var ask = document.querySelector("#dAsk .mail");
    if (ask) { var ab = document.createElement("button"); ab.type = "button"; ab.className = "btn pri bk-askbtn"; ab.setAttribute("data-book", "day"); ab.textContent = "Open the enquiry form"; ask.parentNode.insertBefore(ab, ask.nextSibling); }
  }
  window.SSBook = { open: function (m) { open(m); }, close: function () { close(); } };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();

/* © Zschornak Entertainment · sethschwarz.com · SSDR-A440 */;window.SSDR="A440 · Zschornak Entertainment · sethschwarz.com";