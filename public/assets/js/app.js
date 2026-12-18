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
    renderEvents(); renderNews(); renderDocs(); renderUniversities(); renderTeam();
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
  function eventCard(ev) {
    var reg = registrations[ev.id];
    return '<article class="event-card reveal in">' +
      '<div class="event-media"><img src="assets/img/' + ev.img + '.svg" alt="" loading="lazy" width="1200" height="900" decoding="async">' +
      '<span class="event-status ' + evStatus(ev) + '">' + esc(statusLabel(evStatus(ev))) + "</span></div>" +
      '<div class="event-body">' +
      '<span class="program-tag tag-teal">' + esc(t(CAT_KEYS[ev.cat])) + "</span>" +
      "<h3>" + esc(L(ev, "title")) + "</h3><p>" + esc(L(ev, "body")) + "</p>" +
      '<ul class="event-meta"><li>' + esc(L(ev, "when")) + "</li><li>" + esc(L(ev, "location")) +
      "</li><li>" + esc(L(ev, "format")) + "</li></ul>" +
      (evStatus(ev) === "open" ? '<p class="seats-note">' + seatsLeft(ev) + " " + esc(t("seatsLeft")) + "</p>" : "") +
      '<button class="btn btn-primary btn-pill" type="button" data-event="' + ev.id + '">' +
        esc(t("eventDetails")) + "</button></div></article>";
  }
  function renderEvents() {
    var home = $("#homeEvents"), grid = $("#eventsGrid");
    if (home) home.innerHTML = DATA.events.filter(function (e) { return evStatus(e) === "open" || e.status === "soon"; })
      .sort(function (a, b) { return (evStatus(a) === "open" ? 0 : 1) - (evStatus(b) === "open" ? 0 : 1); })
      .slice(0, 3).map(eventCard).join("");
    if (!grid) { bindEventButtons(); return; }
    var q = ($("#eventSearch") && $("#eventSearch").value || "").trim().toLowerCase();
    var cat = grid.getAttribute("data-cat") || "all";
    var rows = DATA.events.filter(function (ev) {
      var hay = (ev.titleAr + " " + ev.titleEn + " " + ev.bodyAr + " " + ev.bodyEn).toLowerCase();
      return (cat === "all" || ev.cat === cat) && (!q || hay.indexOf(q) !== -1);
    });
    grid.innerHTML = rows.map(eventCard).join("");
    var empty = $("#eventsEmpty"); if (empty) empty.hidden = rows.length > 0;
    bindEventButtons();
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
    var seatsEl = $("#modalSeats");
    if (seatsEl) seatsEl.textContent = evStatus(currentEvent) === "open" || registrations[currentEvent.id]
      ? seatsLeft(currentEvent) + " / " + currentEvent.seats : statusLabel(evStatus(currentEvent));
  }
  function openEvent(id) {
    currentEvent = DATA.events.filter(function (e) { return e.id === id; })[0];
    if (!currentEvent) return;
    var modal = $("#eventModal"); if (!modal) { location.href = "programs.html?event=" + id; return; }
    $("#modalImg").src = "assets/img/" + currentEvent.img + ".svg";
    $("#modalTag").textContent = t(CAT_KEYS[currentEvent.cat]);
    $("#modalTitle").textContent = L(currentEvent, "title");
    $("#modalBody").textContent = L(currentEvent, "body");
    $("#modalWhen").textContent = L(currentEvent, "when");
    $("#modalLocation").textContent = L(currentEvent, "location");
    $("#modalFormat").textContent = L(currentEvent, "format");
    $("#modalAudience").textContent = L(currentEvent, "audience");
    $("#modalHost").textContent = L(currentEvent, "host");
    $("#modalSeats").textContent = evStatus(currentEvent) === "open" || registrations[currentEvent.id]
      ? seatsLeft(currentEvent) + " / " + currentEvent.seats : statusLabel(evStatus(currentEvent));
    $("#modalLearn").innerHTML = (lang === "ar" ? currentEvent.learnAr : currentEvent.learnEn)
      .map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
    syncModalStatus();
    renderRegisterBox();
    modal.hidden = false;
    document.body.classList.add("modal-open");
    $("#modalClose").focus();
  }
  function closeEvent() {
    var modal = $("#eventModal"); if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  }
  var modalClose = $("#modalClose");
  if (modalClose) {
    modalClose.addEventListener("click", closeEvent);
    $("#eventModal").addEventListener("click", function (e) { if (e.target === this) closeEvent(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeEvent(); });
  }

  function renderResources() {
    var grid = $("#resourcesGrid");
    if (grid && DATA.resources) grid.innerHTML = DATA.resources.map(function (r) {
      return '<article class="resource-item reveal in"><span class="program-tag tag-teal">' + esc(L(r, "tag")) +
        "</span><h3>" + esc(L(r, "title")) + "</h3><p>" + esc(L(r, "body")) + '</p><a class="card-cta" href="' +
        esc(r.href) + '">' + esc(t("readMore")) + ' <span class="arrow" aria-hidden="true">→</span></a></article>';
    }).join("");
    var faq = $("#faqList");
    if (faq && DATA.faq) faq.innerHTML = DATA.faq.map(function (f) {
      return '<details class="faq-item"><summary>' + esc(L(f, "q")) + "</summary><p>" + esc(L(f, "a")) + "</p></details>";
    }).join("");
  }

  /* ---------- news & documents ---------- */
  function renderNews() {
    var home = $("#homeNews"), grid = $("#newsGrid");
    var card = function (n) {
      return '<article class="news-card reveal in"><div class="event-media">' +
        '<img src="assets/img/' + n.img + '.svg" alt="" loading="lazy" width="1200" height="900" decoding="async"></div>' +
        '<div class="event-body"><span class="news-date">' + esc(L(n, "date")) + "</span>" +
        "<h3>" + esc(L(n, "title")) + "</h3><p>" + esc(L(n, "body")) + "</p></div></article>";
    };
    if (home) home.innerHTML = DATA.news.slice(0, 3).map(card).join("");
    if (grid) grid.innerHTML = DATA.news.map(card).join("");
    var empty = $("#newsEmpty"); if (empty) empty.hidden = DATA.news.length > 0;
  }
  function renderDocs() {
    var box = $("#docsRows"); if (!box) return;
    box.innerHTML = DATA.documents.map(function (d) {
      return '<article class="archive-item"><time>' + esc(L(d, "date")) + '</time><div><h4>' +
        esc(L(d, "title")) + '</h4><a class="card-cta" href="' + esc(d.href) + '">' +
        esc(t("docOpen")) + ' <span class="arrow" aria-hidden="true">→</span></a></div></article>';
    }).join("");
    var empty = $("#docsEmpty"); if (empty) empty.hidden = DATA.documents.length > 0;
  }

  /* ---------- universities ---------- */
  function renderUniversities() {
    var grid = $("#uniGrid"); if (!grid) return;
    var q = ($("#dirSearch") && $("#dirSearch").value || "").trim().toLowerCase();
    var rows = DATA.universities.filter(function (u) {
      var hay = (u.nameAr + " " + u.nameEn + " " + u.regionAr + " " + u.regionEn).toLowerCase();
      return !q || hay.indexOf(q) !== -1;
    });
    grid.innerHTML = rows.map(function (u) {
      return '<article class="uni-card reveal in"><span class="program-tag tag-blue">' + esc(L(u, "region")) +
        "</span><h3>" + esc(L(u, "name")) + "</h3><p class=\"uni-amb\">" + esc(L(u, "ambassador")) +
        "</p><p>" + esc(L(u, "note")) + "</p></article>";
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
    var parts = name.trim().split(/\s+/);
    return (parts[0][0] || "") + (parts[1] ? parts[1][0] : "");
  }
  function renderTeam() {
    var grid = $("#teamGrid"); if (!grid) return;
    grid.innerHTML = DATA.team.map(function (m) {
      return '<article class="team-card reveal in"><span class="team-avatar avatar-' + m.color + '" aria-hidden="true">' +
        esc(initials(L(m, "name"))) + "</span><h3>" + esc(L(m, "name")) + '</h3>' +
        '<p class="team-role">' + esc(L(m, "role")) + '</p><p class="team-uni">' + esc(L(m, "uni")) +
        "</p><p>" + esc(L(m, "bio")) + "</p></article>";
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
    $("#cardNumberValue").textContent = member.memberNo || "SPTS-000001";
  }
  function renderMembership() {
    if (!$("#memberPanel")) return;
    var signed = !!member.signedIn;
    $("#signinBox").hidden = signed;
    $("#signedInBox").hidden = !signed;
    if (signed) $("#signedInName").textContent = member.signedIn;
    $("#needSignin").hidden = signed || !!member.application;
    $("#appForm").hidden = !!member.application;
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
      var name = $("#fName").value.trim(), uni = $("#fUni").value.trim(), phone = $("#fPhone").value.trim();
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
        kw: ev.titleAr + " " + ev.titleEn + " " + ev.bodyAr + " " + ev.bodyEn + " " + ev.locationAr + " " + ev.locationEn + " فعاليه ورشه event workshop" });
    });
    DATA.universities.forEach(function (u) {
      items.push({ group: "unis", label: L(u, "name"), sub: L(u, "ambassador"),
        href: "universities.html?q=" + encodeURIComponent(L(u, "region")),
        kw: u.nameAr + " " + u.nameEn + " " + u.regionAr + " " + u.regionEn + " جامعه سفير university ambassador" });
    });
    DATA.news.forEach(function (n) {
      items.push({ group: "news", label: L(n, "title"), href: "news.html", kw: n.titleAr + " " + n.titleEn + " اخبار news" });
    });
    (DATA.resources || []).forEach(function (r) {
      items.push({ group: "news", label: L(r, "title"), sub: L(r, "tag"), href: r.href,
        kw: r.titleAr + " " + r.titleEn + " " + r.bodyAr + " " + r.bodyEn + " موارد فرص resources" });
    });
    return items;
  }
  function scoreItem(item, q) {
    var hay = norm(item.label + " " + (item.sub || "") + " " + item.kw), score = 0;
    if (hay.indexOf(q.text) !== -1) score += 50;
    q.terms.forEach(function (term) {
      if (norm(item.label).indexOf(term) === 0) score += 30;
      else if (hay.indexOf(term) !== -1) score += 18;
      else if (term.length > 3 && hay.split(" ").some(function (w) { return w.indexOf(term.slice(0, -1)) !== -1; })) score += 6;
    });
    var groupTag = { events: "events", unis: "unis", news: "resources" }[item.group];
    if (groupTag && q.tags.indexOf(groupTag) !== -1) score += 22;
    if (q.tags.indexOf("join") !== -1 && item.group === "actions") score += 30;
    if (q.tags.indexOf("elections") !== -1 && item.href.indexOf("elections") !== -1) score += 30;
    if (q.tags.indexOf("faq") !== -1 && item.href.indexOf("#faq") !== -1) score += 30;
    if (q.tags.indexOf("profile") !== -1 && item.href.indexOf("profile") !== -1) score += 25;
    if (q.tags.indexOf("partners") !== -1 && item.href.indexOf("partnerships") !== -1) score += 25;
    if (q.tags.indexOf("about") !== -1 && item.href.indexOf("about") !== -1) score += 20;
    if (q.tags.indexOf("programs") !== -1 && item.href.indexOf("programs") !== -1) score += 20;
    return score;
  }
  function runSearch(qText) {
    var q = expandQuery(qText);
    return searchIndex().map(function (item) { item._s = scoreItem(item, q); return item; })
      .filter(function (i) { return i._s > 0; })
      .sort(function (a, b) {
        var order = { actions: 0, events: 1, unis: 2, pages: 3, news: 4 };
        var ea=a._s>=80?0:1, eb=b._s>=80?0:1; return (ea-eb)||(order[a.group]-order[b.group])||(b._s-a._s);
      }).slice(0, 10);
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
        var html = "", lastGroup = null;
        rows.forEach(function (r, i) {
          if (r.group !== lastGroup) { html += '<p class="search-group">' + esc(t(GROUP_KEYS[r.group])) + "</p>"; lastGroup = r.group; }
          html += '<a class="suggest-item" data-idx="' + i + '" href="' + esc(r.href) + '"><strong>' + esc(r.label) + "</strong>" +
            (r.sub ? '<span class="suggest-tag">' + esc(r.sub) + "</span>" : "") + "</a>";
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


  applyLang(lang);
  if (params.get("event")) openEvent(params.get("event"));
})();
