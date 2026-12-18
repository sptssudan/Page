/* SPTS site behaviour — multi-page, bilingual, persisted member state. */
(function () {
  "use strict";
  var STRINGS = window.SPTS_STRINGS, DATA = window.SPTS_DATA;
  var params = new URLSearchParams(location.search);
  var lang = params.get("lang") || localStorage.getItem("spts-lang") || "ar";
  if (lang !== "ar" && lang !== "en") lang = "ar";
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  function t(k) { return (STRINGS[lang] && STRINGS[lang][k]) || k; }
  function L(obj, base) { return lang === "ar" ? obj[base + "Ar"] : obj[base + "En"]; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function store(key, val) {
    if (val === undefined) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
    localStorage.setItem(key, JSON.stringify(val));
  }

  var member = store("spts-member") || { signedIn: null, application: null, status: null, memberNo: null };
  var registrations = store("spts-registrations") || {};
  function userState() {
    if (member.status === "approved" && member.application) return "member";
    if (member.application) return "applicant";
    if (member.signedIn) return "account";
    return "guest";
  }
  function primaryCTA() {
    var st = userState();
    if (st === "member") return { label: t("ctaProfile"), href: "profile.html" };
    if (st === "applicant") return { label: t("ctaStatus"), href: "profile.html" };
    if (st === "account") return { label: t("ctaComplete"), href: "membership.html" };
    return { label: t("ctaJoin"), href: "membership.html" };
  }
  function renderStateCTAs() {
    var cta = primaryCTA(), st = userState();
    $$("[data-cta]").forEach(function (el) {
      var kind = el.getAttribute("data-cta");
      if (kind === "primary") { el.textContent = cta.label; el.href = cta.href; }
      else {
        el.href = st === "guest" || st === "account" ? "membership.html" : "profile.html";
        var label = st === "member" ? t("ctaProfile") : st === "applicant" ? t("menuStatus") : t("menuMembership");
        var inner = el.querySelector("[data-cta-label]");
        if (inner) inner.textContent = label; else el.textContent = label;
      }
    });
    var jt = $("[data-join-title]"), jb = $("[data-join-body]");
    if (jt && jb) {
      if (st === "member") { jt.textContent = t("joinTitleMember"); jb.textContent = t("joinBodyMember"); }
      else if (st === "applicant") { jt.textContent = t("joinTitleApplicant"); jb.textContent = t("joinBodyApplicant"); }
      else { jt.textContent = t("joinTitle"); jb.textContent = t("joinBody"); }
    }
  }

  /* ---------- language ---------- */
  function applyLang(next) {
    lang = next;
    localStorage.setItem("spts-lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    var pageTitle = document.body.getAttribute("data-title-" + lang);
    document.title = pageTitle || (lang === "ar"
      ? "تجمع طلاب العلاج الطبيعي بالسودان — SPTS"
      : "Sudanese Physical Therapy Students — SPTS");
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-ph]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-i18n-ph")); });
    $$("[data-set-lang]").forEach(function (b) {
      var active = b.getAttribute("data-set-lang") === lang;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderEvents(); renderNews(); renderDocs(); renderUniversities(); renderTeam(); renderNextEvent();
    if (typeof openArticle !== "undefined" && openArticle) {
      var pool = openArticle.kind === "resource" ? DATA.resources : DATA.news;
      var item = pool.filter(function (x) { return x.id === openArticle.id; })[0];
      if (item) renderArticle(openArticle.kind, item);
    }
    renderMembership(); renderElectionsAccess(); renderAccountBtn(); renderProfile(); renderStateCTAs(); renderResources();
    if (currentEvent && !$("#eventModal").hidden) openEvent(currentEvent.id);
  }
  $$("[data-set-lang]").forEach(function (b) {
    b.addEventListener("click", function () { applyLang(b.getAttribute("data-set-lang")); });
  });

  /* ---------- menu ---------- */
  var menuBtn = $("#menuBtn");
  function setMenu(open) {
    var nav = $("#mainNav"); if (!nav) return;
    nav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    if (menuBtn) menuBtn.setAttribute("aria-expanded", String(open));
  }
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      setMenu(!$("#mainNav").classList.contains("open"));
    });
    $$("#mainNav a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
  }

  /* ---------- header search -> universities page ---------- */
  function goSearch(input) {
    var q = input.value.trim(); if (!q) return;
    saveRecent(q);
    var rows = (typeof runSearch === "function") ? runSearch(q) : [];
    location.href = rows.length ? rows[0].href : "resources.html#faq";
  }
  var headerSearch = $("#headerSearch");
  if (headerSearch) headerSearch.addEventListener("submit", function (e) {
    e.preventDefault(); goSearch($("#headerSearchInput"));
  });
  var sheetForm = $("#searchSheetForm");
  if (sheetForm) sheetForm.addEventListener("submit", function (e) {
    e.preventDefault(); goSearch($("#searchSheetInput"));
  });

  /* ---------- events ---------- */
  var CAT_KEYS = { clinical: "catClinical", research: "catResearch", community: "catCommunity",
                   leadership: "catLeadership", development: "catDevelopment" };
  function seatsLeft(ev) { return Math.max(0, ev.seats - ev.taken - (registrations[ev.id] ? 1 : 0)); }
  function evStatus(ev) {
    if (registrations[ev.id]) return "registered";
    if (ev.status === "open" && seatsLeft(ev) <= 0) return "full";
    return ev.status;
  }
  function statusLabel(st) {
    return t({ registered: "statusRegistered", open: "statusOpen", soon: "statusSoon",
               full: "statusFull", closed: "statusClosed", past: "statusPast" }[st] || "statusSoon");
  }
  var CAT_COLORS = { clinical: "cover-teal", research: "cover-blue", community: "cover-clay", leadership: "cover-gold", development: "cover-plum" };
  function fmtDay(iso) { var d = new Date(iso); return d.toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", { day: "numeric", month: "long" }); }
  function seatsText(ev) { return t("seatsOf") + " " + seatsLeft(ev) + " " + t("seatsFrom") + " " + ev.seats; }
  function nextOpenEvent() { var now = new Date(); return DATA.events.filter(function (e) { return new Date(e.start) > now && evStatus(e) !== "past"; }).sort(function (a, b) { return new Date(a.start) - new Date(b.start); })[0]; }
  function renderNextEvent() {
    var strip = $("#nextEventStrip"); if (!strip) return;
    var ev = nextOpenEvent(); if (!ev) { strip.innerHTML = ""; return; }
    var diff = new Date(ev.start) - new Date();
    var days = Math.floor(diff / 864e5), hours = Math.floor(diff % 864e5 / 36e5), mins = Math.floor(diff % 36e5 / 6e4);
    strip.innerHTML = '<button type="button" class="next-event-btn" data-event="' + ev.id + '">' +
      '<span class="next-event-tag">' + esc(t("nextEvent")) + "</span><strong>" + esc(L(ev, "title")) + "</strong>" +
      '<span class="next-event-when">' + esc(L(ev, "when")) + " · " + esc(L(ev, "location")) + "</span>" +
      '<span class="countdown">' + esc(t("startsIn")) + " " + days + " " + esc(t("daysWord")) + " · " + hours + " " + esc(t("hoursWord")) + " · " + mins + " " + esc(t("minsWord")) + "</span></button>";
    bindEventButtons();
  }
  function eventCard(ev) {
    var st = evStatus(ev);
    return '<article class="event-card"><div class="event-cover ' + CAT_COLORS[ev.cat] + '"><span class="event-cover-cat">' + esc(t(CAT_KEYS[ev.cat])) + '</span><span class="event-cover-date">' + esc(fmtDay(ev.start)) + '</span><span class="event-status ' + st + '">' + esc(statusLabel(st)) + '</span></div>' +
      '<div class="event-body"><h3>' + esc(L(ev, "title")) + '</h3><ul class="event-meta"><li>' + esc(L(ev, "when")) + '</li><li>' + esc(L(ev, "location")) + " · " + esc(L(ev, "format")) + '</li></ul>' +
      (st === "open" || st === "registered" ? '<p class="seats-note">' + esc(seatsText(ev)) + " · " + esc(L(ev, "price")) + "</p>" : "") +
      '<button class="btn btn-primary btn-pill" type="button" data-event="' + ev.id + '">' + esc(t("eventDetails")) + "</button></div></article>";
  }
  function renderEvents() {
    var home = $("#homeEvents"), grid = $("#eventsGrid"), past = $("#pastEventsGrid");
    var upcoming = DATA.events.filter(function (e) { return evStatus(e) !== "past"; }).sort(function (a, b) { return new Date(a.start) - new Date(b.start); });
    if (home) home.innerHTML = upcoming.slice(0, 6).map(eventCard).join("");
    $$("[data-count]").forEach(function (el) { var c = el.getAttribute("data-count"); el.textContent = c === "all" ? upcoming.length : upcoming.filter(function (e) { return e.cat === c; }).length; });
    if (grid) {
      var q = norm(($("#eventSearch") && $("#eventSearch").value) || "");
      var cat = grid.getAttribute("data-cat") || "all";
      var match = function (ev) { var hay = norm(ev.titleAr + " " + ev.titleEn + " " + ev.bodyAr + " " + ev.bodyEn + " " + ev.locationAr + " " + ev.locationEn); return (cat === "all" || ev.cat === cat) && (!q || q.split(" ").every(function (w) { return hay.indexOf(w) !== -1; })); };
      var rows = upcoming.filter(match);
      grid.innerHTML = rows.map(eventCard).join("");
      var empty = $("#eventsEmpty"); if (empty) empty.hidden = rows.length > 0;
      if (past) past.innerHTML = DATA.events.filter(function (e) { return evStatus(e) === "past"; }).filter(match).map(eventCard).join("");
    }
    bindEventButtons(); renderNextEvent();
  }
  function bindEventButtons() {
    $$("[data-event]").forEach(function (btn) {
      btn.addEventListener("click", function () { openEvent(btn.getAttribute("data-event")); });
    });
  }
  var eventSearch = $("#eventSearch");
  if (eventSearch) eventSearch.addEventListener("input", renderEvents);
  $$(".filter-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      $$(".filter-chip").forEach(function (c) { c.classList.remove("active"); });
      chip.classList.add("active");
      var grid = $("#eventsGrid");
      if (grid) grid.setAttribute("data-cat", chip.getAttribute("data-cat"));
      renderEvents();
    });
  });

  var currentEvent = null;
  function memberIdentity() {
    if (member.application) return { name: member.application.name, no: member.memberNo || member.application.ref };
    if (member.signedIn) return { name: member.signedIn, no: null };
    return null;
  }
  function renderRegisterBox() {
    var box = $("#registerBox"); if (!box || !currentEvent) return;
    var reg = registrations[currentEvent.id], st = userState(), evSt = evStatus(currentEvent);
    if (reg) {
      box.innerHTML = '<p class="success-note">' + esc(t("registeredAs")) + " <strong>" + esc(reg.name) + "</strong>" +
        (reg.memberNo ? ' · <span dir="ltr">' + esc(reg.memberNo) + "</span>" : "") + "</p>" +
        '<button class="btn btn-ghost btn-pill" type="button" id="cancelRegBtn">' + esc(t("cancelReg")) + "</button>";
      $("#cancelRegBtn").addEventListener("click", function () {
        delete registrations[currentEvent.id]; store("spts-registrations", registrations);
        renderRegisterBox(); renderEvents(); syncModalStatus(); renderProfile();
      });
    } else if (evSt !== "open") {
      var note = evSt === "full" ? "eventFullNote" : evSt === "past" ? "eventPastNote" : "eventSoonNote";
      box.innerHTML = '<p class="member-note">' + esc(t(note)) + '</p><a class="btn btn-secondary btn-pill" href="programs.html#events">' + esc(t("viewAllEvents")) + "</a>";
    } else if (st === "member") {
      var idn = memberIdentity();
      box.innerHTML = '<p class="member-note">' + esc(t("memberOnlyNote")) + "</p>" +
        '<button class="btn btn-primary btn-pill btn-block btn-lg" type="button" id="oneTapBtn">' +
        esc(t("registerOneTap")) + " — " + esc(idn.name) + "</button>";
      $("#oneTapBtn").addEventListener("click", function () {
        registrations[currentEvent.id] = { name: idn.name, memberNo: idn.no, email: member.signedIn || "" };
        store("spts-registrations", registrations);
        renderRegisterBox(); renderEvents(); syncModalStatus(); renderProfile();
      });
    } else if (st === "applicant") {
      box.innerHTML = '<p class="member-note">' + esc(t("applicantEventNote")) + '</p>' +
        '<a class="btn btn-secondary btn-pill" href="profile.html">' + esc(t("ctaStatus")) + "</a>";
    } else if (st === "account") {
      box.innerHTML = '<a class="btn btn-primary btn-pill btn-block btn-lg" href="membership.html?return=' +
        encodeURIComponent(currentEvent.id) + '">' + esc(t("completeAppToRegister")) + "</a>";
    } else {
      box.innerHTML = '<a class="btn btn-primary btn-pill btn-block btn-lg" href="membership.html?return=' +
        encodeURIComponent(currentEvent.id) + '">' + esc(t("signInToRegister")) + "</a>";
    }
  }
  function syncModalStatus() {
    var st = $("#modalStatus"); if (!st || !currentEvent) return;
    var reg = registrations[currentEvent.id];
    st.textContent = statusLabel(evStatus(currentEvent));
    st.className = "event-status " + evStatus(currentEvent);
    var seatsEl = $("#modalSeats"); if (seatsEl) seatsEl.textContent = seatsText(currentEvent);
  }
  function openEvent(id) {
    currentEvent = DATA.events.filter(function (e) { return e.id === id; })[0];
    if (!currentEvent) return;
    var modal = $("#eventModal"); if (!modal) { location.href = "programs.html?event=" + id; return; }
    var cover = $("#modalCover"); if (cover) cover.className = "modal-cover " + CAT_COLORS[currentEvent.cat];
    if ($("#modalCoverCat")) $("#modalCoverCat").textContent = t(CAT_KEYS[currentEvent.cat]);
    if ($("#modalCoverDate")) $("#modalCoverDate").textContent = fmtDay(currentEvent.start);
    $("#modalTitle").textContent = L(currentEvent, "title");
    $("#modalBody").textContent = L(currentEvent, "body");
    $("#modalWhen").textContent = L(currentEvent, "when");
    $("#modalLocation").textContent = L(currentEvent, "location");
    $("#modalFormat").textContent = L(currentEvent, "format");
    $("#modalAudience").textContent = L(currentEvent, "audience");
    $("#modalHost").textContent = L(currentEvent, "host");
    $("#modalSeats").textContent = seatsText(currentEvent);
    if ($("#modalPrice")) $("#modalPrice").textContent = L(currentEvent, "price");
    if ($("#modalDeadline")) $("#modalDeadline").textContent = fmtDay(currentEvent.deadline) + " " + new Date(currentEvent.deadline).getFullYear();
    if ($("#modalAgenda")) $("#modalAgenda").innerHTML = (currentEvent.agenda || []).map(function (a) { return '<li><time dir="ltr">' + esc(a.time) + "</time><span>" + esc(lang === "ar" ? a.ar : a.en) + "</span></li>"; }).join("");
    $("#modalLearn").innerHTML = (lang === "ar" ? currentEvent.learnAr : currentEvent.learnEn)
      .map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
    syncModalStatus();
    renderRegisterBox();
    modal.hidden = false;
    document.body.classList.add("modal-open");
    try { history.replaceState(null, "", location.pathname + "?event=" + currentEvent.id); } catch (e) {}
    $("#modalClose").focus();
  }
  function closeEvent() {
    var modal = $("#eventModal"); if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    try { history.replaceState(null, "", location.pathname); } catch (e) {}
  }
  var modalClose = $("#modalClose");
  if (modalClose) {
    modalClose.addEventListener("click", closeEvent);
    $("#eventModal").addEventListener("click", function (e) { if (e.target === this) closeEvent(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeEvent(); });
  }

  var copyBtn = $("#copyEventLink");
  if (copyBtn) copyBtn.addEventListener("click", function () {
    if (!currentEvent) return;
    var url = location.origin + location.pathname + "?event=" + currentEvent.id;
    var done = function () { var n = $("#copyNote"); if (n) { n.textContent = t("linkCopied"); setTimeout(function () { n.textContent = ""; }, 2400); } };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, done); else done();
  });
  var icsBtn = $("#addToCalendar");
  if (icsBtn) icsBtn.addEventListener("click", function () {
    if (!currentEvent) return;
    var fmt = function (iso) { return iso.replace(/[-:]/g, "") + "00"; };
    var ics = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//SPTS//Events//AR","BEGIN:VEVENT","UID:" + currentEvent.id + "@spts","DTSTART:" + fmt(currentEvent.start),"DTEND:" + fmt(currentEvent.end),"SUMMARY:" + L(currentEvent, "title"),"LOCATION:" + L(currentEvent, "location"),"DESCRIPTION:" + L(currentEvent, "body"),"END:VEVENT","END:VCALENDAR"].join("\r\n");
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = currentEvent.id + ".ics"; a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  });
  var openArticle = null;
  function renderArticle(kind, item) {
    var view = $("#articleView"); if (!view) return;
    openArticle = { kind: kind, id: item.id };
    var browse = kind === "resource" ? $("#resourcesBrowse") : $("#newsBrowse");
    if (browse) browse.hidden = true;
    var body = kind === "resource"
      ? item.sections.map(function (sec) { return "<h3>" + esc(L(sec, "h")) + "</h3><p>" + esc(L(sec, "p")) + "</p>"; }).join("")
      : (lang === "ar" ? item.contentAr : item.contentEn).map(function (par) { return "<p>" + esc(par) + "</p>"; }).join("");
    var pool = kind === "resource" ? DATA.resources : DATA.news.slice().sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
    var related = pool.filter(function (x) { return x.id !== item.id; }).slice(0, 2);
    var refs = item.refsAr ? '<div class="article-refs"><h3>' + esc(t("refsTitle")) + "</h3><p>" + esc(L(item, "refs")) + "</p></div>" : "";
    var relHtml = '<div class="article-related"><h3>' + esc(t("relatedTitle")) + "</h3>" + related.map(function (r) {
      return '<button type="button" class="related-row" data-related="' + r.id + '"><strong>' + esc(L(r, "title")) + '</strong><span class="chev" aria-hidden="true">←</span></button>';
    }).join("") + "</div>";
    view.innerHTML = '<button type="button" class="text-link back-link" id="articleBack"><span>' + esc(t("backToList")) + '</span></button>' +
      '<p class="article-meta">' + esc(L(item, "date")) + " · " + esc(t("byOffice")) + " " + esc(L(item, "author")) + (item.mins ? " · " + item.mins + " " + esc(t("minsRead")) : "") + "</p>" +
      "<h2>" + esc(L(item, "title")) + "</h2>" + '<p class="article-lead">' + esc(L(item, "body")) + "</p>" + body + refs +
      '<div class="event-tools"><button class="btn btn-ghost btn-pill btn-small" type="button" id="copyArticleLink">' + esc(t("shareCopy")) + '</button><span class="copy-note" id="articleCopyNote" role="status"></span></div>' + relHtml;
    $$("[data-related]").forEach(function (btn) { btn.addEventListener("click", function () {
      var it = pool.filter(function (x) { return x.id === btn.getAttribute("data-related"); })[0];
      if (it) renderArticle(kind, it);
    }); });
    var cal = $("#copyArticleLink");
    if (cal) cal.addEventListener("click", function () {
      var url = location.origin + location.pathname + "?" + (kind === "resource" ? "guide" : "article") + "=" + item.id;
      var done = function () { var n = $("#articleCopyNote"); if (n) n.textContent = t("linkCopied"); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, done); else done();
    });
    view.hidden = false;
    $("#articleBack").addEventListener("click", function () {
      view.hidden = true; openArticle = null; if (browse) browse.hidden = false;
      try { history.replaceState(null, "", location.pathname); } catch (e) {}
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    try { history.replaceState(null, "", location.pathname + "?" + (kind === "resource" ? "guide" : "article") + "=" + item.id); } catch (e) {}
    window.scrollTo({ top: 0 });
  }
  function renderResources() {
    var grid = $("#resourcesGrid");
    if (grid && DATA.resources) {
      var q = norm(($("#resourceSearch") && $("#resourceSearch").value) || "");
      var cat = grid.getAttribute("data-rcat") || "all";
      var rows = DATA.resources.filter(function (r) {
        var hay = norm(r.titleAr + " " + r.titleEn + " " + r.bodyAr + " " + r.bodyEn);
        return (cat === "all" || r.cat === cat) && (!q || q.split(" ").every(function (w) { return hay.indexOf(w) !== -1; }));
      });
      grid.innerHTML = rows.map(function (r, i) {
        return '<article class="ledger-row"><span class="spine-mark small" aria-hidden="true"><i></i><i></i><i></i></span><div class="ledger-main">' +
          '<p class="ledger-meta">' + esc(L(r, "tag")) + " · " + esc(L(r, "date")) + " · " + r.mins + " " + esc(t("minsRead")) + "</p>" +
          "<h3>" + esc(L(r, "title")) + "</h3><p>" + esc(L(r, "body")) + "</p>" +
          '<button type="button" class="text-link" data-guide="' + r.id + '"><span>' + esc(t("readArticle")) + '</span><span class="arrow" aria-hidden="true">←</span></button></div></article>';
      }).join("");
      var empty = $("#resourcesEmpty"); if (empty) empty.hidden = rows.length > 0;
      $$("[data-guide]").forEach(function (btn) { btn.addEventListener("click", function () {
        var item = DATA.resources.filter(function (r) { return r.id === btn.getAttribute("data-guide"); })[0];
        if (item) renderArticle("resource", item);
      }); });
    }
    var faq = $("#faqList");
    if (faq && DATA.faq) faq.innerHTML = DATA.faq.map(function (f) {
      return '<details class="faq-item"><summary><span>' + esc(L(f, "q")) + '</span><span class="faq-plus" aria-hidden="true">+</span></summary><p>' + esc(L(f, "a")) + "</p></details>";
    }).join("");
  }
  var resourceSearch = $("#resourceSearch");
  if (resourceSearch) resourceSearch.addEventListener("input", renderResources);
  $$(".res-chip").forEach(function (chip) { chip.addEventListener("click", function () {
    $$(".res-chip").forEach(function (c) { c.classList.remove("active"); }); chip.classList.add("active");
    var grid = $("#resourcesGrid"); if (grid) grid.setAttribute("data-rcat", chip.getAttribute("data-rcat"));
    renderResources();
  }); });

  /* ---------- news & documents ---------- */
  function renderNews() {
    var home = $("#homeNews"), grid = $("#newsGrid");
    var row = function (n) {
      return '<article class="ledger-row news-row"><time class="ledger-date">' + esc(L(n, "date")) + '</time><div class="ledger-main">' +
        "<h3>" + esc(L(n, "title")) + "</h3><p>" + esc(L(n, "body")) + "</p>" +
        '<button type="button" class="text-link" data-article="' + n.id + '"><span>' + esc(t("readArticle")) + '</span><span class="arrow" aria-hidden="true">←</span></button></div></article>';
    };
    var sorted = DATA.news.slice().sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
    if (home) home.innerHTML = sorted.slice(0, 3).map(row).join("");
    if (grid) grid.innerHTML = sorted.map(row).join("");
    $$("[data-article]").forEach(function (btn) { btn.addEventListener("click", function () {
      var item = DATA.news.filter(function (n) { return n.id === btn.getAttribute("data-article"); })[0];
      if (!item) return;
      if ($("#articleView")) renderArticle("news", item); else location.href = "news.html?article=" + item.id;
    }); });
    var empty = $("#newsEmpty"); if (empty) empty.hidden = DATA.news.length > 0;
  }
  function renderDocs() {
    var box = $("#docsRows"); if (!box) return;
    box.innerHTML = DATA.documents.map(function (d) {
      return '<details class="doc-item" id="doc-' + d.id + '"><summary><span><strong>' + esc(L(d, "title")) + '</strong><small>' + esc(L(d, "date")) + '</small></span><span class="faq-plus" aria-hidden="true">+</span></summary>' +
        (lang === "ar" ? d.contentAr : d.contentEn).map(function (par) { return "<p>" + esc(par) + "</p>"; }).join("") + "</details>";
    }).join("");
    var empty = $("#docsEmpty"); if (empty) empty.hidden = DATA.documents.length > 0;
  }

  /* ---------- universities ---------- */
  function renderUniversities() {
    var grid = $("#uniGrid"); if (!grid) return;
    var q = norm(($("#dirSearch") && $("#dirSearch").value) || "");
    var rows = DATA.universities.filter(function (u) {
      var hay = norm(u.nameAr + " " + u.nameEn + " " + u.regionAr + " " + u.regionEn + " " + u.ambassadorAr + " " + u.ambassadorEn);
      return !q || q.split(" ").every(function (w) { return hay.indexOf(w) !== -1; });
    });
    grid.innerHTML = rows.map(function (u) {
      var subject = encodeURIComponent((lang === "ar" ? "تواصل مع " : "Contact: ") + L(u, "ambassador"));
      return '<article class="ledger-row uni-row"><span class="ledger-region">' + esc(L(u, "region")) +
        '</span><div class="ledger-main"><h3>' + esc(L(u, "name")) + '</h3><p class="uni-amb">' + esc(L(u, "ambassador")) +
        "</p><p>" + esc(L(u, "note")) + '</p><a class="text-link" href="mailto:spts.sudan@gmail.com?subject=' + subject +
        '"><span>' + esc(t("contactAmbassador")) + '</span><span class="arrow" aria-hidden="true">←</span></a></div></article>';
    }).join("");
    var empty = $("#dirEmpty"); if (empty) empty.hidden = rows.length > 0;
  }
  var dirSearch = $("#dirSearch");
  if (dirSearch) {
    if (params.get("q")) dirSearch.value = params.get("q");
    dirSearch.addEventListener("input", renderUniversities);
  }

  /* ---------- team ---------- */
  function initials(name) {
    var parts = String(name || "").trim().split(/\s+/);
    return parts[0] ? parts[0][0] : "S";
  }
  function renderTeam() {
    var grid = $("#teamGrid"); if (!grid) return;
    grid.innerHTML = DATA.team.map(function (m) {
      return '<article class="team-card reveal in"><span class="team-avatar" aria-hidden="true">' +
        esc(initials(L(m, "name"))) + "</span><h3>" + esc(L(m, "name")) + '</h3>' +
        '<p class="team-role">' + esc(L(m, "role")) + '</p><p class="team-uni">' + esc(L(m, "uni")) + (m.termAr ? " · " + esc(L(m, "term")) : "") + '</p><p class="team-bio">' + esc(L(m, "bio")) + "</p></article>";
    }).join("");
  }

  var accountIcon = null;
  function renderAccountBtn() {
    var btn = $("#accountBtn"); if (!btn) return;
    if (accountIcon === null) accountIcon = btn.innerHTML;
    var idn = memberIdentity();
    if (idn && member.application) {
      btn.textContent = initials(idn.name); btn.classList.add("signed");
      btn.title = idn.name; btn.href = "profile.html";
    } else if (idn) {
      btn.innerHTML = accountIcon; btn.classList.add("signed");
      btn.title = idn.name; btn.href = "profile.html";
    } else {
      btn.innerHTML = accountIcon; btn.classList.remove("signed");
      btn.removeAttribute("title"); btn.href = "profile.html";
    }
  }

  /* ---------- membership (persisted) ---------- */
  function saveMember() { store("spts-member", member); }
  function fillCard() {
    if (!member.application) return;
    $("#cardName").textContent = member.application.name;
    $("#cardUni").textContent = member.application.university;
    $("#cardYear").textContent = t("year" + member.application.year);
    $("#cardNumberValue").textContent = member.memberNo || "—";
  }
  function renderMembership() {
    if (!$("#memberPanel")) return;
    var signed = !!member.signedIn;
    $("#signinBox").hidden = signed;
    $("#signedInBox").hidden = !signed;
    if (signed) $("#signedInName").textContent = member.signedIn;
    $("#appForm").hidden = !signed || !!member.application;
    var uniSel = $("#fUni");
    if (uniSel && uniSel.tagName === "SELECT") {
      var cur = uniSel.value;
      uniSel.innerHTML = '<option value="">' + esc(t("uniSelectPh")) + "</option>" + DATA.universityNames.map(function (u) {
        var v = lang === "ar" ? u.ar : u.en;
        return '<option value="' + esc(v) + '">' + esc(v) + "</option>";
      }).join("");
      if (cur) uniSel.value = cur;
    }
    if (!member.application && member.signedIn && $("#fName") && !$("#fName").value && member.pendingName) $("#fName").value = member.pendingName;
    $("#reviewBox").hidden = member.status !== "review";
    $("#cardBox").hidden = member.status !== "approved";
    if (member.application) {
      $("#appRefValue").textContent = member.application.ref;
      fillCard();
    }
    $$(".timeline li").forEach(function (li, i) {
      var stage = member.status === "approved" ? 3 : member.status === "review" ? 2 : member.application ? 1 : 0;
      li.classList.toggle("done", i < stage);
      li.classList.toggle("current", i === stage - 1);
    });
  }
  function setSignedIn(identity) {
    member.signedIn = identity; saveMember(); renderMembership(); renderAccountBtn();
    renderStateCTAs();
    if (params.get("return") && userState() === "member") { location.href = "programs.html?event=" + encodeURIComponent(params.get("return")); return; }
    if (params.get("return") && userState() === "applicant") { location.href = "profile.html"; return; }
    if (member.application || params.get("next") === "profile") { location.href = "profile.html"; return; }
    var live = $("#liveStatus"); if (live) live.textContent = t("signedInAs") + " " + identity;
  }
  if ($("#memberPanel")) {
    $("#googleBtn").addEventListener("click", function () {
      setSignedIn(member.signedIn || "student@gmail.com");
    });
    $("#emailToggle").addEventListener("click", function () {
      var form = $("#emailForm");
      form.hidden = !form.hidden;
      this.setAttribute("aria-expanded", String(!form.hidden));
      if (!form.hidden) $("#emailInput").focus();
    });
    $("#emailForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var email = $("#emailInput").value.trim(); if (!email) return;
      member.pendingEmail = email;
      $("#emailForm").hidden = true;
      $("#codeForm").hidden = false;
      $("#codeHint").textContent = t("codeSent");
      $("#codeInput").focus();
    });
    $("#codeForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var err = $("#signinError"), code = $("#codeInput").value.trim();
      if (/^\d{6}$/.test(code)) {
        err.hidden = true;
        setSignedIn(member.pendingEmail || "student@example.com");
      } else { err.textContent = t("wrongCode"); err.hidden = false; }
    });
    $("#signOutBtn").addEventListener("click", function () {
      member.signedIn = null; saveMember(); renderMembership(); renderAccountBtn(); renderStateCTAs();
    });
    $("#appForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var err = $("#appError");
      if (!member.signedIn) { err.textContent = t("needSignin"); err.hidden = false; return; }
      var name = $("#fName").value.trim(), uni = $("#fUni").value, phone = $("#fPhone").value.trim();
      if (!name || !uni || !phone || !$("#fConsent").checked) {
        err.textContent = t("formIncomplete"); err.hidden = false; return;
      }
      err.hidden = true;
      member.application = { name: name, university: uni, year: $("#fYear").value, phone: phone,
        ref: "SPTS-APP-" + Math.random().toString(36).slice(2, 8).toUpperCase() };
      member.status = "review";
      saveMember(); renderMembership(); renderAccountBtn(); renderStateCTAs();
      location.href = "profile.html";
    });
    $("#approveBtn").addEventListener("click", function () {
      var btn = this;
      btn.disabled = true;
      setTimeout(function () {
        member.status = "approved";
        member.memberNo = member.memberNo || "SPTS-000001";
        saveMember(); renderMembership(); renderElectionsAccess();
        btn.disabled = false;
        location.href = "profile.html";
      }, 900);
    });
  }

  /* ---------- partnership form ---------- */
  var contactForm = $("#contactForm");
  if (contactForm) contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!this.checkValidity()) { this.reportValidity(); return; }
    store("spts-partnership-message", {
      org: $("#contactOrg").value.trim(), email: $("#contactEmail").value.trim(),
      message: $("#contactMsg").value.trim()
    });
    $("#contactDone").hidden = false;
    this.querySelectorAll("input,textarea,button").forEach(function (el) { el.disabled = true; });
  });

  /* ---------- elections access state ---------- */
  function renderElectionsAccess() {
    var box = $("#electionsAccess"); if (!box) return;
    var approved = member.status === "approved";
    box.innerHTML = '<span class="status-label ' + (approved ? "approved" : "neutral") + '">' +
      esc(t("electionsAccessTitle")) + "</span><p>" +
      esc(approved ? t("electionsAccessMember") : t("electionsAccessGuest")) + "</p>" +
      (approved ? "" : '<a class="btn btn-primary btn-pill" href="' + primaryCTA().href + '">' + esc(primaryCTA().label) + "</a>");
  }

  /* ---------- reveal on scroll ---------- */
  if ("IntersectionObserver" in window &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("js-reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.1 });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- menu close / header shrink ---------- */
  document.addEventListener("click", function (e) {
    var nav = $("#mainNav");
    if (nav && nav.classList.contains("open") && !e.target.closest(".site-header")) setMenu(false);
    var sug = $("#searchSuggest");
    if (sug && !e.target.closest("#headerSearch")) { sug.hidden = true; }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    setMenu(false); setSearchSheet(false);
    var sug = $("#searchSuggest"); if (sug) sug.hidden = true;
  });
  var headerEl = $("#siteHeader");
  if (headerEl) {
    var onScroll = function () { headerEl.classList.toggle("scrolled", window.scrollY > 24); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  /* ---------- smart search ---------- */
  function norm(x) {
    return String(x || "").toLowerCase()
      .replace(/[\u064B-\u0652\u0670]/g, "")
      .replace(/[إأآا]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
      .replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/ـ/g, "")
      .replace(/[^a-z0-9\u0600-\u06FF]+/g, " ").trim();
  }
  var SYNONYMS = [
    ["فعاليه فعاليات ورشه ورش ملتقى مؤتمر event events workshop forum conference", "events"],
    ["عضويه انضمام انضم تسجيل join membership apply register signup", "join"],
    ["جامعه جامعات سفير سفراء university universities ambassador ambassadors", "unis"],
    ["انتخابات تصويت اقتراع مرشح vote voting election elections candidate", "elections"],
    ["اخبار وثائق لائحه لوائح news documents bylaws", "news"],
    ["موارد مكتبه دليل بحث فرص تدريب resources library guide research opportunities training", "resources"],
    ["شراكه شراكات تواصل partnership partnerships contact", "partners"],
    ["ملفي حساب رقم عضويه profile account member number", "profile"],
    ["قياده فريق مكتب هيكل leadership team structure office", "about"],
    ["برامج مسارات programs pathways", "programs"],
    ["اسئله شائعه مساعده faq help questions", "faq"]
  ];
  function expandQuery(q) {
    var nq = norm(q), terms = nq.split(" ").filter(Boolean), extra = [];
    SYNONYMS.forEach(function (pair) {
      var words = pair[0].split(" ").map(norm);
      if (terms.some(function (term) { return words.indexOf(term) !== -1; })) extra.push(pair[1]);
    });
    return { text: nq, terms: terms, tags: extra };
  }
  function searchIndex() {
    var st = userState(), cta = primaryCTA();
    var items = [];
    items.push({ group: "actions", label: cta.label, href: cta.href, kw: "join membership عضويه انضمام profile ملفي status حاله apply" });
    if (st === "guest") items.push({ group: "actions", label: t("utilitySignIn"), href: "membership.html?next=profile", kw: "sign in login دخول تسجيل" });
    if (st === "member") items.push({ group: "actions", label: t("ctaMyEvents"), href: "profile.html", kw: "my events فعالياتي registered مسجله" });
    var pages = [
      ["navAbout", "about.html", "about leadership team قياده فريق من نحن"], ["navPrograms", "programs.html", "programs pathways برامج مسارات"],
      ["navEvents", "programs.html#events", "events workshop فعاليات ورشه"], ["navDirectory", "universities.html", "university ambassador جامعه سفير"],
      ["navArchive", "news.html", "news documents bylaws اخبار وثائق لائحه"], ["navResources", "resources.html", "resources library research فرص موارد بحث"],
      ["navFaq", "resources.html#faq", "faq help اسئله مساعده"], ["navPartners", "partnerships.html", "partnership contact شراكات تواصل"],
      ["navElections", "elections.html", "election vote انتخابات تصويت"], ["navProfile", "profile.html", "profile account member number ملفي رقم عضويه"]
    ];
    pages.forEach(function (x) { items.push({ group: "pages", label: t(x[0]), href: x[1], kw: x[2] }); });
    DATA.events.forEach(function (ev) {
      items.push({ group: "events", label: L(ev, "title"), sub: L(ev, "when") + " · " + statusLabel(evStatus(ev)),
        href: "programs.html?event=" + ev.id,
        kw: ev.titleAr + " " + ev.titleEn + " " + ev.bodyAr + " " + ev.bodyEn + " " + ev.locationAr + " " + ev.locationEn + " " + t(CAT_KEYS[ev.cat]), past: evStatus(ev) === "past" });
    });
    DATA.universities.forEach(function (u) {
      items.push({ group: "unis", label: L(u, "name"), sub: L(u, "ambassador"),
        href: "universities.html?q=" + encodeURIComponent(L(u, "region")),
        kw: u.nameAr + " " + u.nameEn + " " + u.regionAr + " " + u.regionEn + " " + u.ambassadorAr + " " + u.ambassadorEn });
    });
    DATA.news.forEach(function (n) {
      items.push({ group: "news", label: L(n, "title"), sub: L(n, "date"), href: "news.html?article=" + n.id, kw: n.titleAr + " " + n.titleEn + " اخبار news" });
    });
    (DATA.resources || []).forEach(function (r) {
      items.push({ group: "news", label: L(r, "title"), sub: L(r, "tag"), href: "resources.html?guide=" + r.id,
        kw: r.titleAr + " " + r.titleEn + " " + r.bodyAr + " " + r.bodyEn + " موارد فرص resources" });
    });
    return items;
  }
  function scoreItem(item, q) {
    var label = norm(item.label), hay = norm(item.label + " " + (item.sub || "") + " " + item.kw), score = 0, matched = 0;
    q.terms.forEach(function (term) {
      if (label.split(" ").indexOf(term) !== -1) { score += 60; matched++; }
      else if (label.indexOf(term) !== -1) { score += 45; matched++; }
      else if (hay.split(" ").indexOf(term) !== -1) { score += 25; matched++; }
      else if (hay.indexOf(term) !== -1) { score += 12; matched++; }
    });
    if (!matched) {
      // synonym-only intent: surface the intended destination, not everything
      var intent = { events: item.href.indexOf("programs") !== -1 && item.group === "pages",
        unis: item.href.indexOf("universities") !== -1 && item.group === "pages",
        join: item.group === "actions",
        elections: item.href.indexOf("elections") !== -1,
        faq: item.href.indexOf("#faq") !== -1,
        profile: item.href.indexOf("profile") !== -1,
        partners: item.href.indexOf("partnerships") !== -1,
        resources: item.href === "resources.html",
        news: item.href === "news.html",
        about: item.href.indexOf("about") !== -1,
        programs: item.href === "programs.html" };
      q.tags.forEach(function (tag) { if (intent[tag]) score += 40; });
      return score;
    }
    if (matched === q.terms.length) score += 20;
    if (item.past) score -= 35;
    return score;
  }
  function runSearch(qText) {
    var q = expandQuery(qText);
    var seen = {};
    return searchIndex().map(function (item) { item._s = scoreItem(item, q); return item; })
      .filter(function (i) { var k = i.href + "|" + i.label; if (seen[k]) return false; seen[k] = 1; return i._s >= 25; })
      .sort(function (a, b) {
        var order = { actions: 0, pages: 1, events: 2, unis: 3, news: 4 };
        return (order[a.group] - order[b.group]) || (b._s - a._s);
      }).slice(0, 10);
  }
  function highlight(label, qText) {
    var terms = expandQuery(qText).terms.filter(function (x) { return x.length > 1; });
    var out = esc(label);
    terms.forEach(function (term) {
      var re = new RegExp("(" + term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
      out = out.replace(re, "<mark>$1</mark>");
    });
    return out;
  }
  function countText(n) {
    if (lang === "en") return n + (n === 1 ? " result" : " results");
    if (n === 1) return "نتيجة واحدة";
    if (n === 2) return "نتيجتان";
    if (n >= 3 && n <= 10) return n + " نتائج";
    return n + " نتيجة";
  }
  function recentSearches() { return store("spts-recent-search") || []; }
  function saveRecent(q) {
    q = q.trim(); if (!q) return;
    var list = recentSearches().filter(function (x) { return x !== q; });
    list.unshift(q); store("spts-recent-search", list.slice(0, 5));
  }
  var GROUP_KEYS = { actions: "searchGroupActions", pages: "searchGroupPages", events: "searchGroupEvents",
                     unis: "searchGroupUnis", news: "searchGroupNews" };
  function renderSearchResults(box, input) {
    var q = input.value.trim();
    if (!q) {
      var recent = recentSearches();
      var popular = [t("navEvents"), t("navDirectory"), primaryCTA().label, t("navResources")];
      box.innerHTML =
        (recent.length ? '<p class="search-group">' + esc(t("searchRecent")) + "</p>" + recent.map(function (r) {
          return '<button type="button" class="suggest-item" data-recent="' + esc(r) + '"><strong>' + esc(r) + "</strong></button>";
        }).join("") : "") +
        '<p class="search-group">' + esc(t("searchPopular")) + "</p>" + popular.map(function (r) {
          return '<button type="button" class="suggest-item" data-recent="' + esc(r) + '"><strong>' + esc(r) + "</strong></button>";
        }).join("");
    } else {
      var rows = runSearch(q);
      if (!rows.length) {
        box.innerHTML = '<p class="suggest-empty">' + esc(t("searchNoResults")) + " — " + esc(t("searchTry")) + ":</p>" +
          [t("navEvents"), t("navDirectory"), t("navResources"), primaryCTA().label].map(function (r) {
            return '<button type="button" class="suggest-item" data-recent="' + esc(r) + '"><strong>' + esc(r) + "</strong></button>";
          }).join("");
      } else {
        var html = '<p class="search-count">' + esc(countText(rows.length)) + "</p>", lastGroup = null;
        rows.forEach(function (r, i) {
          if (r.group !== lastGroup) { html += '<p class="search-group">' + esc(t(GROUP_KEYS[r.group])) + "</p>"; lastGroup = r.group; }
          html += '<a class="suggest-item" data-idx="' + i + '" href="' + esc(r.href) + '"><span class="suggest-main"><strong>' + esc(r.label) + "</strong>" +
            (r.sub ? "<small>" + esc(r.sub) + "</small>" : "") + '</span><span class="chev" aria-hidden="true">←</span></a>';
        });
        box.innerHTML = html;
      }
    }
    box.hidden = false;
    input.setAttribute("aria-expanded", "true");
    box.querySelectorAll("[data-recent]").forEach(function (btn) {
      btn.addEventListener("click", function () { input.value = btn.getAttribute("data-recent"); renderSearchResults(box, input); input.focus(); });
    });
    box.querySelectorAll("a.suggest-item").forEach(function (a) {
      a.addEventListener("click", function () { saveRecent(input.value); });
    });
  }
  function bindSuggest(input, box) {
    if (!input || !box) return;
    input.addEventListener("input", function () { renderSearchResults(box, input); });
    input.addEventListener("focus", function () { renderSearchResults(box, input); });
    input.addEventListener("keydown", function (e) {
      var items = Array.prototype.slice.call(box.querySelectorAll("a.suggest-item, button.suggest-item"));
      if (!items.length) return;
      var idx = items.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); (items[idx + 1] || items[0]).focus(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); (items[idx - 1] || items[items.length - 1]).focus(); }
      else if (e.key === "Enter" && document.activeElement === input) {
        var first = box.querySelector("a.suggest-item");
        if (first) { e.preventDefault(); saveRecent(input.value); location.href = first.getAttribute("href"); }
      }
    });
    box.addEventListener("keydown", function (e) {
      var items = Array.prototype.slice.call(box.querySelectorAll("a.suggest-item, button.suggest-item"));
      var idx = items.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); (items[idx + 1] || items[0]).focus(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (idx <= 0) input.focus(); else items[idx - 1].focus(); }
    });
  }
  var searchInput = $("#headerSearchInput"), suggestBox = $("#searchSuggest");
  bindSuggest(searchInput, suggestBox);
  bindSuggest($("#searchSheetInput"), $("#searchSheetSuggest"));

  /* ---------- mobile search sheet ---------- */
  function setSearchSheet(open) {
    var sheet = $("#searchSheet"); if (!sheet) return;
    sheet.classList.toggle("open", open);
    sheet.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("search-open", open);
    var btn = $("#searchOpenBtn");
    if (btn) btn.setAttribute("aria-expanded", String(open));
    if (open) {
      setMenu(false);
      var input = $("#searchSheetInput");
      setTimeout(function () { if (input) input.focus(); }, 60);
    } else if (btn) btn.focus();
  }
  var searchOpenBtn = $("#searchOpenBtn");
  if (searchOpenBtn) searchOpenBtn.addEventListener("click", function () { setSearchSheet(true); });
  $$("[data-search-close]").forEach(function (el) {
    el.addEventListener("click", function () { setSearchSheet(false); });
  });

  /* ---------- profile page ---------- */
  function renderProfile() {
    var head = $("#profileHead"); if (!head) return;
    var idn = memberIdentity();
    if (!member.signedIn && !member.application) {
      document.body.classList.add("profile-guest-mode");
      head.innerHTML = '<div class="profile-guest" style="flex:1"><h1>' + esc(t("profileGuestTitle")) +
        "</h1><p>" + esc(t("profileGuestBody")) + '</p><a class="btn btn-primary btn-pill btn-lg" href="membership.html?next=profile">' +
        esc(t("utilitySignIn")) + "</a></div>";
      ["#profileEvents", "#profileStatusBody", "#profileCard"].forEach(function (sel) {
        var el = $(sel); if (el) el.innerHTML = "";
      });
      var edit = $("#profileEditPanel"); if (edit) edit.hidden = true;
      return;
    }
    document.body.classList.remove("profile-guest-mode");
    var app = member.application || {};
    var name = app.name || (member.signedIn || "").split("@")[0] || "";
    var statusKey = member.status === "approved" ? "profileStatusApproved"
      : member.status === "review" ? "profileStatusReview" : "profileStatusApplicant";
    head.innerHTML = '<span class="profile-avatar" aria-hidden="true">' + esc(initials(name)) + "</span>" +
      '<div class="profile-id"><p class="eyebrow">' + esc(t("profileEyebrow")) + "</p><h1>" + esc(name) + "</h1>" +
      '<p class="profile-meta">' + esc(app.university || member.signedIn || "") +
      (app.year ? " · " + esc(t("year" + app.year)) : "") + "</p>" +
      '<div class="profile-badges"><span class="profile-badge' + (member.status === "review" ? " gold" : member.status ? "" : " neutral") + '">' +
      esc(t(statusKey)) + "</span>" +
      (member.memberNo ? '<span class="profile-badge neutral" dir="ltr">' + esc(member.memberNo) + "</span>" : "") +
      "</div></div>";
    // my events
    var evBox = $("#profileEvents");
    var mine = DATA.events.filter(function (ev) { return registrations[ev.id]; });
    evBox.innerHTML = mine.length ? mine.map(function (ev) {
      return '<article class="profile-event"><img src="assets/img/' + ev.img + '.svg" alt="" width="1200" height="900" loading="lazy" decoding="async">' +
        "<div><h3>" + esc(L(ev, "title")) + "</h3><p>" + esc(L(ev, "when")) + " · " + esc(L(ev, "location")) + "</p></div>" +
        '<button class="btn btn-ghost btn-pill btn-small" type="button" data-cancel-reg="' + ev.id + '">' + esc(t("profileCancelReg")) + "</button></article>";
    }).join("") : '<p class="profile-empty">' + esc(t("profileNoEvents")) + "</p>";
    $$("[data-cancel-reg]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        delete registrations[btn.getAttribute("data-cancel-reg")];
        store("spts-registrations", registrations);
        renderProfile();
      });
    });
    // status timeline
    $$(".profile-timeline li").forEach(function (li, i) {
      var stage = member.status === "approved" ? 3 : member.status === "review" ? 2 : member.application ? 1 : 0;
      li.classList.toggle("done", i < stage);
      li.classList.toggle("current", i === stage - 1);
    });
    $("#profileStatusBody").innerHTML = member.status === "approved"
      ? '<p class="success-note">' + esc(t("approvedBody")) + "</p>"
      : member.status === "review"
        ? '<p class="hint">' + esc(t("statusReviewBody")) + " " + esc(t("appRef")) + ': <strong dir="ltr">' + esc(app.ref || "") + "</strong></p>"
        : '<a class="btn btn-primary btn-pill" href="membership.html">' + esc(t("profileCompleteApp")) + "</a>";
    // member number only
    $("#profileCard").innerHTML = '<div class="member-number-block"><span>' + esc(t("profileMemberNo")) +
      '</span><strong dir="ltr">' + esc(member.memberNo || app.ref || "—") + "</strong><p>" + esc(name) +
      (app.university ? " · " + esc(app.university) : "") + "</p></div>";
    // edit form
    var editPanel = $("#profileEditPanel");
    if (editPanel) {
      editPanel.hidden = !member.application;
      if (member.application) {
        $("#pName").value = app.name || ""; $("#pUni").value = app.university || "";
        $("#pYear").value = app.year || "1"; $("#pPhone").value = app.phone || "";
      }
    }
  }
  var editForm = $("#profileEditForm");
  if (editForm) editForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!member.application) return;
    member.application.name = $("#pName").value.trim();
    member.application.university = $("#pUni").value.trim();
    member.application.year = $("#pYear").value;
    member.application.phone = $("#pPhone").value.trim();
    saveMember(); renderProfile(); renderAccountBtn();
    var saved = $("#profileSaved"); if (saved) { saved.hidden = false; setTimeout(function () { saved.hidden = true; }, 2600); }
  });
  var profileSignOut = $("#profileSignOut");
  if (profileSignOut) profileSignOut.addEventListener("click", function () {
    member.signedIn = null; saveMember(); renderAccountBtn(); renderProfile();
    location.href = "index.html";
  });


  $$(".menu-link").forEach(function (a) {
    var href = a.getAttribute("href") || "";
    if (href.split("#")[0] === location.pathname.split("/").pop()) a.classList.add("active");
  });
  applyLang(lang);
  if (params.get("event")) openEvent(params.get("event"));
  if (params.get("guide")) { var g = DATA.resources.filter(function (r) { return r.id === params.get("guide"); })[0]; if (g) renderArticle("resource", g); }
  if (params.get("article")) { var n = DATA.news.filter(function (x) { return x.id === params.get("article"); })[0]; if (n) renderArticle("news", n); }
  if (params.get("doc")) { var docEl = $("#doc-" + params.get("doc")); if (docEl) { docEl.open = true; docEl.scrollIntoView(); } }
  setInterval(renderNextEvent, 60000);
})();
