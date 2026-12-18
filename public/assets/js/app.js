/* SPTS site behaviour. Demo flows only — no data leaves the browser.
   When Supabase is connected, replace the demo handlers below with
   supabase.auth.signInWithOAuth({provider:'google'}),
   supabase.auth.signInWithOtp({email}), and inserts into
   membership_applications. See README. */
(function () {
  "use strict";
  var STRINGS = window.SPTS_STRINGS;
  var DATA = window.SPTS_DATA;
  var params = new URLSearchParams(location.search);
  var lang = params.get("lang") || localStorage.getItem("spts-lang") || "ar";
  if (lang !== "ar" && lang !== "en") lang = "ar";

  var state = { signedIn: null, applied: null, voted: false };
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  function t(key) { return (STRINGS[lang] && STRINGS[lang][key]) || key; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function applyLang(next) {
    lang = next;
    localStorage.setItem("spts-lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = lang === "ar"
      ? "تجمع طلاب العلاج الطبيعي بالسودان — SPTS"
      : "Sudanese Physical Therapy Students — SPTS";
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-ph]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-i18n-ph")); });
    $("#langToggle").textContent = t("langBtn");
    renderDirectory($("#dirSearch").value || "");
    renderArchive();
    if (state.applied) fillCard();
  }

  $("#menuBtn").addEventListener("click", function () {
    var nav = $("#mainNav");
    var open = nav.classList.toggle("open");
    this.setAttribute("aria-expanded", String(open));
  });
  $$("#mainNav a").forEach(function (link) {
    link.addEventListener("click", function () {
      $("#mainNav").classList.remove("open");
      $("#menuBtn").setAttribute("aria-expanded", "false");
    });
  });

  $("#langToggle").addEventListener("click", function () {
    applyLang(lang === "ar" ? "en" : "ar");
  });

  /* ---- directory + archive (data-driven, empty until confirmed) ---- */
  function renderDirectory(query) {
    var q = query.trim().toLowerCase();
    var rows = DATA.universities.filter(function (u) {
      return !q || (u.nameAr + " " + u.nameEn).toLowerCase().indexOf(q) !== -1;
    });
    $("#dirRows").innerHTML = rows.map(function (u) {
      return '<div class="directory-row" role="row">' +
        '<span class="office">' + esc(lang === "ar" ? u.nameAr : u.nameEn) + "</span>" +
        "<span>" + esc(lang === "ar" ? u.ambassadorAr : u.ambassadorEn) + "</span>" +
        "<span>" + esc(lang === "ar" ? (u.noteAr || "") : (u.noteEn || "")) + "</span></div>";
    }).join("");
    var empty = $("#dirEmpty");
    empty.hidden = rows.length > 0;
    empty.textContent = DATA.universities.length === 0 ? t("dirEmpty") : t("dirNoMatch");
  }
  $("#dirSearch").addEventListener("input", function (e) { renderDirectory(e.target.value); });

  function renderArchive() {
    $("#newsRows").innerHTML = DATA.news.map(function (n) {
      return '<article class="archive-item"><time>' + esc(n.date) + "</time><div><h4>" +
        esc(lang === "ar" ? n.titleAr : n.titleEn) + "</h4><p>" +
        esc(lang === "ar" ? n.bodyAr : n.bodyEn) + "</p></div></article>";
    }).join("");
    $("#newsEmpty").hidden = DATA.news.length > 0;
    $("#docsRows").innerHTML = DATA.documents.map(function (d) {
      return '<article class="archive-item"><time>' + esc(d.date) + '</time><div><h4><a href="' +
        esc(d.href) + '">' + esc(lang === "ar" ? d.titleAr : d.titleEn) + "</a></h4></div></article>";
    }).join("");
    $("#docsEmpty").hidden = DATA.documents.length > 0;
  }

  /* ---- demo sign-in ---- */
  function setSignedIn(identity) {
    state.signedIn = identity;
    $("#signinBox").hidden = true;
    $("#signedInBox").hidden = false;
    $("#signedInName").textContent = identity;
    $("#needSignin").hidden = true;
    $("#liveStatus").textContent = t("signedInAs") + " " + identity;
  }
  $("#googleBtn").addEventListener("click", function () {
    setSignedIn("demo.student@gmail.com");
  });
  $("#emailToggle").addEventListener("click", function () {
    var form = $("#emailForm");
    form.hidden = !form.hidden;
    this.setAttribute("aria-expanded", String(!form.hidden));
    if (!form.hidden) $("#emailInput").focus();
  });
  $("#emailForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var email = $("#emailInput").value.trim();
    if (!email) return;
    state.pendingEmail = email;
    $("#emailForm").hidden = true;
    $("#codeForm").hidden = false;
    $("#codeInput").focus();
  });
  $("#codeForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var err = $("#signinError");
    if ($("#codeInput").value.trim() === "123456") {
      err.hidden = true;
      setSignedIn(state.pendingEmail || "demo.student@example.com");
    } else {
      err.textContent = lang === "ar"
        ? "الرمز غير صحيح. للتجربة استخدم 123456."
        : "Incorrect code. For the demo, use 123456.";
      err.hidden = false;
    }
  });
  $("#signOutBtn").addEventListener("click", function () {
    state.signedIn = null;
    $("#signedInBox").hidden = true;
    $("#signinBox").hidden = false;
    $("#codeForm").hidden = true;
    $("#needSignin").hidden = !!state.applied;
  });

  /* ---- demo application -> review -> card ---- */
  function fillCard() {
    if (!state.applied) return;
    $("#cardName").textContent = state.applied.name;
    $("#cardUni").textContent = state.applied.university;
    $("#cardYear").textContent = t("year" + state.applied.year);
  }
  $("#appForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var err = $("#appError");
    if (!state.signedIn) {
      err.textContent = t("needSignin");
      err.hidden = false;
      $("#membership").scrollIntoView({ behavior: "smooth" });
      return;
    }
    var name = $("#fName").value.trim();
    var uni = $("#fUni").value.trim();
    var phone = $("#fPhone").value.trim();
    if (!name || !uni || !phone || !$("#fConsent").checked) {
      err.textContent = lang === "ar"
        ? "أكمل الحقول كلها ووافق على اللائحة قبل الإرسال."
        : "Complete every field and agree to the bylaws before submitting.";
      err.hidden = false;
      return;
    }
    err.hidden = true;
    state.applied = { name: name, university: uni, year: $("#fYear").value, phone: phone };
    $("#appForm").hidden = true;
    $("#reviewBox").hidden = false;
    $("#liveStatus").textContent = t("statusReview");
    $("#reviewBox").scrollIntoView({ behavior: "smooth", block: "center" });
  });
  $("#approveBtn").addEventListener("click", function () {
    $("#reviewBox").hidden = true;
    $("#cardBox").hidden = false;
    fillCard();
    $("#liveStatus").textContent = t("statusApproved") + " SPTS-000001";
    $("#cardBox").scrollIntoView({ behavior: "smooth", block: "center" });
  });
  $("#restartBtn").addEventListener("click", function () {
    state.applied = null;
    $("#cardBox").hidden = true;
    $("#appForm").hidden = false;
    $("#appForm").reset();
  });

  /* ---- partnership contact form (demo) ---- */
  $("#contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!this.checkValidity()) { this.reportValidity(); return; }
    $("#contactDone").hidden = false;
    this.querySelectorAll("input,textarea,button").forEach(function (el) { el.disabled = true; });
  });

  /* ---- elections demo: closed until activated ---- */
  $("#activateBtn").addEventListener("click", function () {
    $("#electionClosedBox").hidden = true;
    $("#ballotForm").hidden = false;
    $("#ballotForm").scrollIntoView({ behavior: "smooth", block: "center" });
  });
  $("#ballotForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (state.voted) return;
    var chosen = this.querySelector("input[name=candidate]:checked");
    if (!chosen) { this.reportValidity(); return; }
    state.voted = true;
    $("#receiptCode").textContent =
      "SPTS-VOTE-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    $("#ballotForm").hidden = true;
    $("#voteDone").hidden = false;
    $("#liveStatus").textContent = t("voteDone");
  });
  $("#closeBallotBtn").addEventListener("click", function () {
    $("#voteDone").hidden = true;
    $("#resultsBox").hidden = false;
  });

  applyLang(lang);
})();
