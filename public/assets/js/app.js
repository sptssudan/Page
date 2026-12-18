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
    var lt = $("#langToggle"); if (lt) lt.textContent = t("langBtn");
    renderEvents(); renderNews(); renderDocs(); renderUniversities(); renderTeam();
    renderMembership(); renderElectionsAccess(); renderAccountBtn();
    if (currentEvent && !$("#eventModal").hidden) openEvent(currentEvent.id);
  }
  var langBtn = $("#langToggle");
  if (langBtn) langBtn.addEventListener("click", function () { applyLang(lang === "ar" ? "en" : "ar"); });

  /* ---------- menu ---------- */
  var menuBtn = $("#menuBtn");
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      var nav = $("#mainNav"), open = nav.classList.toggle("open");
      this.setAttribute("aria-expanded", String(open));
    });
    $$("#mainNav a").forEach(function (link) {
      link.addEventListener("click", function () {
        $("#mainNav").classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- header search -> universities page ---------- */
  var headerSearch = $("#headerSearch");
  if (headerSearch) headerSearch.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = $("#headerSearchInput").value.trim();
    location.href = "universities.html" + (q ? "?q=" + encodeURIComponent(q) : "");
  });

  /* ---------- events ---------- */
  var CAT_KEYS = { clinical: "catClinical", research: "catResearch", community: "catCommunity",
                   leadership: "catLeadership", development: "catDevelopment" };
  function eventCard(ev) {
    var reg = registrations[ev.id];
    return '<article class="event-card reveal in">' +
      '<div class="event-media"><img src="assets/img/' + ev.img + '.svg" alt="" loading="lazy" width="1200" height="900" decoding="async">' +
      '<span class="event-status ' + (reg ? "registered" : ev.status) + '">' +
        esc(reg ? t("statusRegistered") : (ev.status === "open" ? t("statusOpen") : t("statusSoon"))) + "</span></div>" +
      '<div class="event-body">' +
      '<span class="program-tag tag-teal">' + esc(t(CAT_KEYS[ev.cat])) + "</span>" +
      "<h3>" + esc(L(ev, "title")) + "</h3><p>" + esc(L(ev, "body")) + "</p>" +
      '<ul class="event-meta"><li>' + esc(L(ev, "when")) + "</li><li>" + esc(L(ev, "location")) +
      "</li><li>" + esc(L(ev, "format")) + "</li></ul>" +
      (ev.status === "open" && !reg ? '<p class="seats-note">' + (ev.seats - ev.taken) + " " + esc(t("seatsLeft")) + "</p>" : "") +
      '<button class="btn btn-primary btn-pill" type="button" data-event="' + ev.id + '">' +
        esc(t("eventDetails")) + "</button></div></article>";
  }
  function renderEvents() {
    var home = $("#homeEvents"), grid = $("#eventsGrid");
    if (home) home.innerHTML = DATA.events.filter(function (e) { return e.status === "open"; })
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
    var reg = registrations[currentEvent.id], idn = memberIdentity();
    if (reg) {
      box.innerHTML = '<p class="success-note">' + esc(t("registeredAs")) + " <strong>" + esc(reg.name) + "</strong>" +
        (reg.memberNo ? ' · <span dir="ltr">' + esc(reg.memberNo) + "</span>" : "") + "</p>" +
        '<button class="btn btn-ghost btn-pill" type="button" id="cancelRegBtn">' + esc(t("cancelReg")) + "</button>";
      $("#cancelRegBtn").addEventListener("click", function () {
        delete registrations[currentEvent.id];
        store("spts-registrations", registrations);
        renderRegisterBox(); renderEvents(); syncModalStatus();
      });
    } else if (idn) {
      box.innerHTML = '<p class="member-note">' + esc(t("memberOnlyNote")) + "</p>" +
        '<button class="btn btn-primary btn-pill btn-block btn-lg" type="button" id="oneTapBtn">' +
        esc(t("registerOneTap")) + " — " + esc(idn.name) + "</button>";
      $("#oneTapBtn").addEventListener("click", function () {
        registrations[currentEvent.id] = { name: idn.name, memberNo: idn.no, email: member.signedIn || "" };
        store("spts-registrations", registrations);
        renderRegisterBox(); renderEvents(); syncModalStatus();
      });
    } else {
      box.innerHTML = '<a class="btn btn-primary btn-pill btn-block btn-lg" href="membership.html?return=' +
        encodeURIComponent(currentEvent.id) + '">' + esc(t("signInToRegister")) + "</a>";
    }
  }
  function syncModalStatus() {
    var st = $("#modalStatus"); if (!st || !currentEvent) return;
    var reg = registrations[currentEvent.id];
    st.textContent = reg ? t("statusRegistered") : (currentEvent.status === "open" ? t("statusOpen") : t("statusSoon"));
    st.className = "event-status " + (reg ? "registered" : currentEvent.status);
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
    $("#modalSeats").textContent = currentEvent.status === "open"
      ? (currentEvent.seats - currentEvent.taken) + " / " + currentEvent.seats : t("statusSoon");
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

  function renderAccountBtn() {
    var btn = $("#accountBtn"); if (!btn) return;
    var idn = memberIdentity();
    if (idn) { btn.textContent = initials(idn.name); btn.classList.add("signed"); btn.title = idn.name; }
    else { btn.classList.remove("signed"); }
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
    if (params.get("return")) { location.href = "programs.html?event=" + encodeURIComponent(params.get("return")); return; }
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
      member.signedIn = null; saveMember(); renderMembership();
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
      saveMember(); renderMembership();
      $("#reviewBox").scrollIntoView({ behavior: "smooth", block: "center" });
    });
    $("#approveBtn").addEventListener("click", function () {
      var btn = this;
      btn.disabled = true;
      setTimeout(function () {
        member.status = "approved";
        member.memberNo = member.memberNo || "SPTS-000001";
        saveMember(); renderMembership(); renderElectionsAccess();
        btn.disabled = false;
        $("#cardBox").scrollIntoView({ behavior: "smooth", block: "center" });
      }, 900);
    });
    $("#restartBtn").addEventListener("click", function () {
      member.application = null; member.status = null; saveMember(); renderMembership();
      $("#appForm").reset();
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
      (approved ? "" : '<a class="btn btn-primary btn-pill" href="membership.html">' + esc(t("navMembership")) + "</a>");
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

  applyLang(lang);
  if (params.get("event")) openEvent(params.get("event"));
})();
