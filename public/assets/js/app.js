(function () {
"use strict";
var STRINGS = window.SPTS_STRINGS, DATA = window.SPTS_DATA || {};
/* Light pages (privacy/404) skip content-data.js: DATA starts empty
   (every collection normalised to []) and ensureData() lazy-loads it
   on first search open. Search degrades to pages/actions until then. */
var dataLoaded = !!window.SPTS_DATA, dataLoading = false,
dataLoadFailed = false, dataWaiters = [];
function normalizeData() {
["team", "universities", "universityNames", "events", "news",
"resources", "faq", "documents", "opportunities", "voices",
"impact", "committees", "partnershipTypes", "partnershipProcess",
"social"].forEach(function (k) {
if (!Array.isArray(DATA[k])) DATA[k] = [];
});
}
normalizeData();
function ensureData(done) {
if (dataLoaded) { if (done) done(true); return; }
if (done) dataWaiters.push(done);
if (dataLoading || dataLoadFailed) return;
dataLoading = true;
var tag = document.querySelector('script[src*="assets/js/content.js"]');
var src = tag ? tag.getAttribute("src").replace("content.js", "content-data.js")
: "/assets/js/content-data.js?v=20261218v";
var el = document.createElement("script");
el.src = src; el.async = true;
el.onload = function () {
dataLoading = false;
if (window.SPTS_DATA) { DATA = window.SPTS_DATA; normalizeData(); dataLoaded = true; }
else dataLoadFailed = true;
if (typeof searchIndexCache !== "undefined") searchIndexCache = null;
try { renderSocial(); } catch (e) {}
var waiters = dataWaiters; dataWaiters = [];
waiters.forEach(function (fn) { try { fn(dataLoaded); } catch (e) {} });
};
el.onerror = function () {
dataLoading = false; dataLoadFailed = true;
var waiters = dataWaiters; dataWaiters = [];
waiters.forEach(function (fn) { try { fn(false); } catch (e) {} });
};
document.head.appendChild(el);
}
var params = new URLSearchParams(location.search);
if (!STRINGS || document.body.classList.contains("page-not-found")) {
var nfLang = params.get("lang") === "en" ? "en" : "ar";
document.documentElement.lang = nfLang;
document.documentElement.dir = nfLang === "ar" ? "rtl" : "ltr";
if (nfLang === "en") {
document.title = "Page not found — SPTS";
var nfH = document.querySelector(".not-found h1");
if (nfH) nfH.textContent = "This page could not be found";
var nfP = document.querySelector(".not-found p:not(.code):not(.footer-contact-row)");
if (nfP) nfP.textContent = "The page may have moved or no longer exists. Head back home to keep browsing.";
var nfLinks = document.querySelectorAll(".not-found a.btn");
var nfLabels = ["Back to home", "Events", "Resources", "Opportunities"];
nfLinks.forEach(function (a, i) {
if (nfLabels[i]) a.textContent = nfLabels[i];
try { var u = new URL(a.getAttribute("href"), location.href);
u.searchParams.set("lang", "en"); a.setAttribute("href", u.pathname + u.search); } catch (e) {}
});
}
if (!STRINGS) return;
}
var lang = params.get("lang") || localStorage.getItem("spts-lang") || "ar";
if (lang !== "ar" && lang !== "en") lang = "ar";
var $ = function (s) { return document.querySelector(s); };
var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
function t(k) {
return (STRINGS[lang] && STRINGS[lang][k]) ||
(STRINGS.ar && STRINGS.ar[k]) || k;
}
function hasString(k) {
return !!((STRINGS[lang] && STRINGS[lang][k]) || (STRINGS.ar && STRINGS.ar[k]));
}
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
var explicitLang = params.get("lang") === "ar" || params.get("lang") === "en";
function pageName() { return location.pathname.split("/").pop() || "index.html"; }
function stringOr(key, ar, en) {
var v = STRINGS[lang] && STRINGS[lang][key];
return v || (lang === "ar" ? ar : en);
}
function withLang(url, absolute) {
if (!url || /^(mailto:|tel:|#)/.test(url)) return url;
try {
var u = new URL(url, location.href);
if (u.origin !== location.origin) return url;
if (explicitLang || lang === "en" || absolute) u.searchParams.set("lang", lang);
return absolute ? u.href
: (u.pathname.split("/").pop() || "index.html") + u.search + u.hash;
} catch (e) { return url; }
}
function replaceUrlParams(updates) {
try {
var u = new URL(location.href);
Object.keys(updates || {}).forEach(function (k) {
if (updates[k] == null) u.searchParams.delete(k);
else u.searchParams.set(k, updates[k]);
});
if (explicitLang) u.searchParams.set("lang", lang);
history.replaceState(null, "", u.pathname + u.search + u.hash);
} catch (e) {}
}
function shareOrCopy(payload, noteEl) {
var note = function (msg) {
if (!noteEl) return;
noteEl.textContent = msg;
setTimeout(function () { if (noteEl.textContent === msg) noteEl.textContent = ""; }, 3000);
};
var copied = function () { note(t("linkCopied")); };
var copyFallback = function () {
if (navigator.clipboard && navigator.clipboard.writeText) {
navigator.clipboard.writeText(payload.url).then(copied, function () { note(payload.url); });
} else {
var ta = document.createElement("textarea");
ta.value = payload.url; ta.setAttribute("readonly", "");
ta.style.position = "fixed"; ta.style.opacity = "0";
document.body.appendChild(ta); ta.select();
var ok = false;
try { ok = document.execCommand("copy"); } catch (e) {}
ta.remove();
if (ok) copied(); else note(payload.url);
}
};
if (navigator.share) {
var data = { title: payload.title, text: payload.text || payload.title, url: payload.url };
if (!navigator.canShare || navigator.canShare(data)) {
navigator.share(data).catch(function (err) {
if (!err || err.name !== "AbortError") copyFallback();
});
return;
}
}
copyFallback();
}
function shareLabel(kind) {
return kind === "event" ? stringOr("shareEvent", "شارك الفعالية", "Share event")
: kind === "guide" ? stringOr("shareGuide", "شارك الدليل", "Share guide")
: kind === "opportunity" ? stringOr("shareOpportunity", "شارك الفرصة", "Share opportunity")
: stringOr("shareArticle", "شارك المقال", "Share article");
}
function rewriteAnchorLangs() {
if (!explicitLang) return;
$$("a[href]").forEach(function (a) {
var href = a.getAttribute("href") || "";
if (/^(mailto:|tel:|#|https?:)/.test(href) || href.indexOf(".html") === -1) return;
a.setAttribute("href", withLang(href));
});
}
function loc(obj, base) {
if (!obj) return "";
var v = obj[base + (lang === "ar" ? "Ar" : "En")];
if (v == null || v === "") v = obj[base];
if (v == null || v === "") v = obj[base + "Ar"] || obj[base + "En"];
return v == null ? "" : String(v);
}
function firstLoc(obj, bases) {
for (var i = 0; i < bases.length; i++) {
var v = loc(obj, bases[i]);
if (v) return v;
}
return "";
}
var toastTimer = null;
function showToast(msg) {
var el = $("#sptsToast");
if (!el) {
el = document.createElement("div");
el.id = "sptsToast"; el.setAttribute("role", "status");
el.setAttribute("aria-live", "polite");
el.style.cssText = "position:fixed;inset-inline:16px;bottom:18px;z-index:200;" +
"max-width:520px;margin-inline:auto;background:#ffffff;color:#14312e;" +
"border:1px solid #b9d8d2;border-radius:14px;padding:12px 16px;" +
"box-shadow:0 12px 32px rgba(16,60,54,.18);font-size:15px;line-height:1.55;" +
"text-align:center";
document.body.appendChild(el);
}
el.textContent = msg;
el.hidden = false;
el.setAttribute("data-toast-shown", "1");
clearTimeout(toastTimer);
toastTimer = setTimeout(function () { el.hidden = true; }, 4500);
}
var ALT_EN = {
"logo-emblem.svg": "Sudanese Physical Therapy Students (SPTS) logo",
"lab-abaya-2026.svg": "Female physical therapy students in abayas in an anatomy lab around a skeleton model",
"clinic-abaya-2026.svg": "Female physical therapy students in abayas practising patient rehabilitation in a clinic",
"campus-abaya-2026.svg": "Physical therapy students on a Sudanese university campus",
"community-2026b.svg": "Physical therapy students in a community rehabilitation session with older adults",
"workshop-2026b.svg": "Female physical therapy students practising manual therapy techniques",
"study-2026b.svg": "Physical therapy students studying together around a spine model"
};
function applyAltText() {
$$("img").forEach(function (img) {
if (!img.getAttribute("loading") && !img.closest(".hero-photo") &&
!img.classList.contains("brand-logo")) {
img.loading = "lazy"; img.decoding = "async";
}
if (img.closest(".profile-event") && !img.getAttribute("data-alt-en")) return;
var base = (img.getAttribute("src") || "").split(/[?#]/)[0].split("/").pop();
if (!img.dataset.altAr && img.alt) img.dataset.altAr = img.alt;
var en = img.getAttribute("data-alt-en") || ALT_EN[base];
var ar = img.getAttribute("data-alt-ar") || img.dataset.altAr;
if (lang === "en" && en) img.alt = en;
else if (lang === "ar" && ar) img.alt = ar;
});
}
var AUTOCOMPLETE_BY_ID = {
emailInput: "email", contactEmail: "email", applyEmail: "email",
newsletterEmail: "email", fName: "name", applyName: "name", pName: "name",
fPhone: "tel", pPhone: "tel", codeInput: "one-time-code",
contactOrg: "organization", applyUni: "organization", pUni: "organization",
fUni: "organization", fYear: "off", applyYear: "off", pYear: "off",
applyRole: "off", applyCommittee: "off", applyMsg: "off",
applyHours: "off", contactMsg: "off", fConsent: "off", applyConsent: "off"
};
var SHORT_PLACEHOLDERS = {
fNamePh: ["اسمك الكامل", "Your full name"],
applyWhyPh: ["مهارتك وما تريد تعلّمه…", "Your skills and what you want to learn…"],
contactMsgPh: ["موضوع التواصل باختصار…", "Briefly, why are you contacting us?"],
resourceSearchPh: ["ابحث في الأدلة…", "Search guides…"],
uniSearchPh: ["ابحث بالجامعة أو المنطقة…", "Search by university or region…"],
dirSearchPh: ["ابحث باسم الجامعة…", "Search by university…"],
faqSearchPh: ["ابحث في الأسئلة…", "Search FAQs…"]
};
function validityMessage(el) {
var v = el.validity || {};
if (v.valueMissing) {
if (el.type === "checkbox")
return lang === "ar" ? "وافق للمتابعة." : "Please tick this box to continue.";
if (el.tagName === "SELECT")
return lang === "ar" ? "اختر قيمة من القائمة." : "Please choose an option.";
return lang === "ar" ? "هذا الحقل مطلوب." : "This field is required.";
}
if (v.typeMismatch && el.type === "email")
return lang === "ar" ? "أدخل بريداً إلكترونياً صحيحاً." : "Enter a valid email address.";
if (v.patternMismatch)
return lang === "ar" ? "أدخل القيمة بالصيغة المطلوبة." : "Enter the value in the requested format.";
if (v.rangeUnderflow || v.rangeOverflow)
return lang === "ar" ? "أدخل قيمة ضمن النطاق المسموح." : "Enter a value within the allowed range.";
if (v.tooShort)
return lang === "ar" ? "القيمة قصيرة جداً." : "This value is too short.";
if (v.tooLong)
return lang === "ar" ? "القيمة طويلة جداً." : "This value is too long.";
return lang === "ar" ? "تحقق من هذا الحقل." : "Check this field.";
}
function polishForms() {
$$("input, select, textarea").forEach(function (el) {
if (el.id && AUTOCOMPLETE_BY_ID[el.id] && !el.getAttribute("autocomplete"))
el.setAttribute("autocomplete", AUTOCOMPLETE_BY_ID[el.id]);
if (el.id && !el.getAttribute("name")) el.setAttribute("name", el.id);
if (el.type === "email" && !el.getAttribute("inputmode"))
el.setAttribute("inputmode", "email");
if (el.type === "tel" && !el.getAttribute("inputmode"))
el.setAttribute("inputmode", "tel");
var phKey = el.getAttribute("data-i18n-ph");
if (phKey && SHORT_PLACEHOLDERS[phKey]) {
var full = hasString(phKey) ? t(phKey) : el.placeholder;
if (full && full !== SHORT_PLACEHOLDERS[phKey][lang === "ar" ? 0 : 1])
el.title = full;
el.placeholder = SHORT_PLACEHOLDERS[phKey][lang === "ar" ? 0 : 1];
}
if (el.dataset.customValiditySet) {
el.setCustomValidity("");
delete el.dataset.customValiditySet;
}
if (!el.dataset.validityBound) {
el.dataset.validityBound = "1";
el.addEventListener("invalid", function () {
el.setCustomValidity(validityMessage(el));
el.dataset.customValiditySet = "1";
});
["input", "change"].forEach(function (ev) {
el.addEventListener(ev, function () {
if (el.dataset.customValiditySet) {
el.setCustomValidity("");
delete el.dataset.customValiditySet;
}
});
});
}
});
$$('select#fYear, select#applyYear, select#pYear, select[data-year-select]')
.forEach(function (sel) {
var ph = sel.querySelector('option[value=""]');
if (!ph) {
ph = document.createElement("option");
ph.value = "";
sel.insertBefore(ph, sel.firstChild);
}
ph.setAttribute("data-year-placeholder", "");
ph.removeAttribute("data-i18n");
ph.textContent = lang === "ar" ? "اختر السنة…" : "Choose year…";
if (!sel.dataset.yearPlaceholderInit) {
sel.dataset.yearPlaceholderInit = "1";
var fromApplication = typeof member !== "undefined" && member.application &&
String(member.application.year) === String(sel.value);
if (!fromApplication && sel.id !== "applyYear") sel.value = "";
if (sel.id === "applyYear" && !fromApplication &&
!sel.dataset.yearTouched) sel.value = sel.value || "";
}
if (!sel.dataset.yearTouchBound) {
sel.dataset.yearTouchBound = "1";
sel.addEventListener("change", function () { sel.dataset.yearTouched = "1"; });
}
});
}
function normalizePhone(raw) {
return String(raw || "").trim()
.replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 0x660); })
.replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 0x6F0); });
}
function isValidPhone(raw) {
var v = normalizePhone(raw);
if (!/^\+?[0-9 ]+$/.test(v)) return false;
var digits = v.replace(/[^0-9]/g, "").length;
return digits >= 7 && digits <= 15;
}
function phoneErrorText() {
return stringOr("phoneInvalid",
"أدخل رقم هاتف صحيحاً: أرقام فقط مع إمكانية البدء بـ +، مثل 09xxxxxxxx أو ‎+249xxxxxxxxx‎.",
"Enter a valid phone number: digits only, optionally starting with +, e.g. 09xxxxxxxx or +249xxxxxxxxx.");
}
function checkPhoneField(input, errEl) {
if (!input) return true;
if (!input.dataset.phoneClearBound) {
input.dataset.phoneClearBound = "1";
input.addEventListener("input", function () {
input.setCustomValidity("");
input.removeAttribute("aria-invalid");
});
}
if (isValidPhone(input.value)) {
input.removeAttribute("aria-invalid");
input.setCustomValidity("");
return true;
}
input.setAttribute("aria-invalid", "true");
input.setCustomValidity(phoneErrorText());
if (errEl) { errEl.textContent = phoneErrorText(); errEl.hidden = false; }
input.focus();
return false;
}
var member = store("spts-member");
if (!member || typeof member !== "object" || Array.isArray(member)) member = {};
if (typeof member.signedIn !== "string" || !member.signedIn) member.signedIn = null;
if (!member.application || typeof member.application !== "object" ||
typeof member.application.name !== "string" || !member.application.name) member.application = null;
if (member.status !== "approved" && member.status !== "review") member.status = null;
if (typeof member.memberNo !== "string" || !member.memberNo) member.memberNo = null;
var registrations = store("spts-registrations");
if (!registrations || typeof registrations !== "object" || Array.isArray(registrations)) registrations = {};
var savedGuides = store("spts-saved-guides");
if (Array.isArray(savedGuides)) {
var sg = {};
savedGuides.forEach(function (id, i) { sg[id] = i + 1; });
savedGuides = sg;
}
if (!savedGuides || typeof savedGuides !== "object") savedGuides = {};
var savedOpps = store("spts-saved-opportunities");
if (!savedOpps || typeof savedOpps !== "object" || Array.isArray(savedOpps)) savedOpps = {};
var waitlist = store("spts-waitlist");
if (!waitlist || typeof waitlist !== "object" || Array.isArray(waitlist)) waitlist = {};
var oppDocsDone = store("spts-opp-docs");
if (!oppDocsDone || typeof oppDocsDone !== "object" || Array.isArray(oppDocsDone)) oppDocsDone = {};
function userState() {
if (!member.signedIn) return "guest";
if (member.status === "approved" && member.application) return "member";
if (member.application) return "applicant";
return "account";
}
var lazyState = {};
function lazyPending(id) { return !!lazyState[id]; }
function primaryCTA() {
var st = userState();
if (st === "member") return { label: t("ctaProfile"), href: "profile.html" };
if (st === "applicant") return { label: t("ctaStatus"), href: "profile.html" };
if (st === "account") return { label: t("ctaComplete"), href: "membership.html" };
return { label: t("ctaJoin"), href: "membership.html" };
}
function syncStepperLabels() {
var st = userState();
$$(".timeline li, .profile-timeline li").forEach(function (li, i) {
var span = li.querySelector("span") || li;
var idx = Array.prototype.indexOf.call(li.parentNode.children, li);
if (idx === 0 && (st === "account" || st === "guest"))
span.textContent = stringOr("stepperAccountFirst",
"أكمل طلب العضوية", "Complete your application");
else if (idx === 1 && (st === "account" || st === "guest"))
span.textContent = stringOr("stepperReviewNeutral",
"مراجعة الطلب", "Application review");
else if (idx >= 0 && idx < 3)
span.textContent = t("statusTimeline" + (idx + 1));
});
}
function syncHeroCopy(st) {
var lead = $(".hero .hero-lead"); if (!lead) return;
var note = $("[data-hero-note]");
var copy = {
guest: [t("heroLead"), t("heroNote")],
member: [stringOr("heroLeadMember",
"أهلاً بعودتك — فعالياتك ورقم عضويتك وفرص جامعتك في مكان واحد.",
"Welcome back — your events, member number and university opportunities in one place."),
stringOr("heroNoteMember",
"رقم عضويتك ثابت ويعمل من أي هاتف؛ تابع كل جديد من ملفك الشخصي.",
"Your member number is permanent and works on any phone; follow everything from your profile.")],
applicant: [stringOr("heroLeadApplicant",
"طلبك قيد المراجعة لدى فريق سفراء جامعتك؛ تابع حالته وفعالياتك من ملفك الشخصي.",
"Your application is under review with your university ambassador team; track its status and your events from your profile."),
stringOr("heroNoteApplicant",
"بياناتك محفوظة، فلا حاجة لإعادة إدخالها عند التسجيل في الفعاليات.",
"Your details are saved, so you will not need to re-enter them to register for events.")],
account: [stringOr("heroLeadAccount",
"أكمل طلب عضويتك لتحصل على رقم ثابت وتسجّل في الفعاليات بضغطة واحدة.",
"Complete your membership application to get a permanent number and one-tap event registration."),
stringOr("heroNoteAccount",
"حسابك جاهز؛ تبقّت خطوة واحدة فقط: إكمال الطلب.",
"Your account is ready; one step remains: completing the application.")]
}[st] || null;
if (!copy) return;
lead.textContent = copy[0];
if (note) {
note.textContent = copy[1];
if (!note.dataset.styled) {
note.dataset.styled = "1";
note.style.cssText = "order:5;margin-top:12px;font-size:.9rem;" +
"line-height:1.7;color:var(--muted);max-width:52ch";
}
}
}
function renderStateCTAs() {
var cta = primaryCTA(), st = userState();
$$("[data-cta]").forEach(function (el) {
var kind = el.getAttribute("data-cta"), dest;
if (kind === "primary") { el.textContent = cta.label; dest = cta.href; el.href = withLang(dest); }
else {
dest = st === "guest" || st === "account" ? "membership.html" : "profile.html";
el.href = withLang(dest);
var label = st === "member" ? t("ctaProfile") : st === "applicant" ? t("menuStatus")
: st === "account" ? t("ctaComplete") : t("menuMembership");
var inner = el.querySelector("[data-cta-label]");
if (inner) inner.textContent = label; else el.textContent = label;
var desc = el.querySelector("[data-i18n='megaJoinDesc'], [data-i18n='megaProfileDesc']");
if (desc) {
var descKey = st === "member" || st === "applicant" ? "megaProfileDesc" : "megaJoinDesc";
desc.setAttribute("data-i18n", descKey);
desc.textContent = t(descKey);
}
}
el.hidden = dest.split(/[?#]/)[0] === pageName();
if (el.hidden) el.setAttribute("aria-hidden", "true");
else el.removeAttribute("aria-hidden");
});
$$("[data-profile-link]").forEach(function (a) {
var span = a.querySelector("span:not(.chev)") || a.querySelector("span");
if (st === "guest") { a.href = withLang("membership.html?next=profile"); if (span) span.textContent = t("utilitySignIn"); }
else { a.href = withLang("profile.html"); if (span) span.textContent = t("navProfile"); }
a.hidden = st === "member" || (st !== "guest" && pageName() === "profile.html");
});
var jt = $("[data-join-title]"), jb = $("[data-join-body]");
if (jt && jb) {
if (st === "member") { jt.textContent = t("joinTitleMember"); jb.textContent = t("joinBodyMember"); }
else if (st === "applicant") { jt.textContent = t("joinTitleApplicant"); jb.textContent = t("joinBodyApplicant"); }
else { jt.textContent = t("joinTitle"); jb.textContent = t("joinBody"); }
}
$$('a[data-i18n="oppApplyCta"]').forEach(function (a) {
if (st === "member") {
a.href = withLang("partnerships.html#applySection");
a.textContent = stringOr("oppApplyCommitteeCta", "قدّم على لجنة",
"Apply to a committee");
} else if (st === "applicant") {
a.href = withLang("profile.html"); a.textContent = t("ctaStatus");
} else if (st === "account") {
a.href = withLang("membership.html"); a.textContent = t("ctaComplete");
} else {
a.href = withLang("membership.html"); a.textContent = t("ctaJoin");
}
});
syncStepperLabels();
syncHeroCopy(st);
ensureMenuSignOut();
dedupeHeroCTAs();
dedupeHomeGuestCTAs(st);
$$("#applySection [data-cta='primary']").forEach(function (el) {
if (st === "member") { el.hidden = true; el.setAttribute("aria-hidden", "true"); }
});
syncSalesPitch();
syncMenuHeads();
dedupeFooterLinks();
}
function syncMenuHeads() {
$$("#mainNav .menu-head").forEach(function (head) {
var visible = false, el = head.nextElementSibling;
while (el && !el.classList.contains("menu-head")) {
if ((el.tagName === "A" || el.tagName === "BUTTON") && !el.hidden)
visible = true;
el = el.nextElementSibling;
}
head.hidden = !visible;
});
}
function dedupeFooterLinks() {
var footer = $(".site-footer"); if (!footer) return;
var st = userState();
var keyOf = function (a) {
try {
var u = new URL(a.getAttribute("href") || "", location.href);
u.searchParams.delete("lang");
return u.pathname.split("/").pop() + u.search + u.hash;
} catch (e) { return a.getAttribute("href") || ""; }
};
$$(".site-footer a[data-footer-dup]").forEach(function (a) {
delete a.dataset.footerDup;
if (a.hasAttribute("data-profile-link") &&
(st === "member" || (st !== "guest" && pageName() === "profile.html")))
return;
if (a.hasAttribute("data-cta") &&
keyOf(a).split(/[?#]/)[0] === pageName()) return;
a.hidden = false;
});
var seen = {};
var links = $$(".site-footer a[href]").sort(function (a, b) {
var rank = function (x) {
return x.closest(".footer-contact, .footer-grid") ? 0 : 1;
};
return rank(a) - rank(b);
});
links.forEach(function (a) {
if (a.hidden) return;
var href = a.getAttribute("href") || "";
if (/^(mailto:|tel:|https?:)/.test(href)) return;
var k = keyOf(a);
if (!k || k === "#") return;
if (!/^(privacy|profile|membership)\.html/.test(k)) return;
if (seen[k]) {
a.hidden = true;
a.dataset.footerDup = "1";
a.setAttribute("aria-hidden", "true");
} else {
seen[k] = 1;
a.removeAttribute("aria-hidden");
}
});
}
function dedupeHomeGuestCTAs(st) {
$$("[data-home-dup]").forEach(function (a) {
delete a.dataset.homeDup;
if (!a.hasAttribute("data-cta") ||
(a.getAttribute("href") || "").split(/[?#]/)[0] !== pageName())
a.hidden = false;
a.removeAttribute("aria-hidden");
});
if (!document.body.classList.contains("page-home")) return;
var join = primaryCTA().label;
var ctas = $$("main [data-cta='primary'], main a[data-i18n='oppApplyCta']")
.filter(function (a) {
return !a.hidden && a.textContent.trim() === join;
});
ctas.slice(1, -1).forEach(function (a) {
a.hidden = true;
a.dataset.homeDup = "1";
a.setAttribute("aria-hidden", "true");
});
}
function dedupeHeroCTAs() {
$$(".hero-actions").forEach(function (row) {
var seen = {};
Array.prototype.slice.call(row.querySelectorAll("a[href]")).forEach(function (a) {
if (a.dataset.heroDeduped) {
delete a.dataset.heroDeduped;
if (!a.hasAttribute("data-cta")) a.hidden = false;
}
if (a.hidden) return;
var dest = (a.getAttribute("href") || "").replace(/([?&])lang=(ar|en)(&|$)/, "$1").replace(/[?&]$/, "");
var label = a.textContent.trim().replace(/\s+/g, " ");
if ((dest && seen["d:" + dest]) || (label && seen["l:" + label])) {
a.hidden = true;
a.dataset.heroDeduped = "1";
a.setAttribute("aria-hidden", "true");
return;
}
if (dest) seen["d:" + dest] = 1;
if (label) seen["l:" + label] = 1;
a.removeAttribute("aria-hidden");
});
});
}
function ensureMenuSignOut() {
var nav = $("#mainNav"); if (!nav) return;
var btn = $("#menuSignOutBtn");
if (!btn) {
btn = document.createElement("button");
btn.id = "menuSignOutBtn"; btn.type = "button";
btn.className = "menu-link menu-sign-out";
btn.setAttribute("data-menu-sign-out", "");
btn.innerHTML = '<span data-sign-out-label></span><span class="chev" aria-hidden="true">←</span>';
btn.addEventListener("click", function () { signOutAndRefresh(); });
var host = nav.querySelector(".menu-actions") ||
nav.querySelector(".menu-col:last-of-type") || nav;
host.appendChild(btn);
}
btn.hidden = !member.signedIn;
var label = btn.querySelector("[data-sign-out-label]");
if (label) label.textContent = stringOr("profileSignOut", "تسجيل الخروج", "Sign out");
}
function signOutAndRefresh() {
member.signedIn = null; saveMember();
setMenu(false);
[renderMembership, renderAccountBtn, renderElectionsAccess, renderProfile,
renderSavedGuides, renderSavedOpps, renderApplyForm].forEach(function (fn) { try { fn(); } catch (e) {} });
if (typeof currentEvent !== "undefined" && currentEvent && $("#registerBox")) renderRegisterBox();
renderStateCTAs();
}
function syncSalesPitch() {
var st = userState(), collapse = st === "applicant" || st === "member";
if (!collapse) {
$$(".sales-pitch-collapse").forEach(function (d) {
var child = d.querySelector("[data-sales-pitch], .benefit-ledger, .fact-row, .join-steps");
if (child && d.parentNode) { d.parentNode.insertBefore(child, d); d.remove(); }
});
return;
}
var pitchLabel = function (el) {
return el.classList.contains("join-steps")
? stringOr("joinStepsTitle", "خطوات الانضمام", "How joining works")
: el.classList.contains("fact-row")
? stringOr("eligibilityTitle", "الأهلية والرسوم والمراجعة", "Eligibility, fees and review")
: stringOr("benefitsTitle", "مزايا العضوية", "Membership benefits");
};
$$("[data-sales-pitch], .benefit-ledger, .fact-row, .join-steps").forEach(function (el) {
var existing = el.closest(".sales-pitch-collapse");
if (existing) {
existing.open = false;
var sum = existing.querySelector("summary");
if (sum) sum.textContent = pitchLabel(el);
return;
}
if (!el.parentNode) return;
var d = document.createElement("details");
d.className = "sales-pitch-collapse"; d.open = false;
var s = document.createElement("summary");
s.textContent = pitchLabel(el);
el.parentNode.insertBefore(d, el);
d.appendChild(s); d.appendChild(el);
});
}
var META_DESC_EN = {
"index.html": "Sudanese Physical Therapy Students: students organising themselves and learning together — membership, events, resources, opportunities, universities and ambassadors.",
"about.html": "About SPTS: the story, values, structure and student team of Sudanese Physical Therapy Students.",
"membership.html": "SPTS membership: apply and, once approved, receive a permanent member number.",
"programs.html": "SPTS programmes and events: workshops, forums, campaigns and leadership programmes for students.",
"resources.html": "Practical resources and guides for physical therapy students in Sudan: study, research, career and leadership, plus FAQs.",
"universities.html": "SPTS universities and ambassadors: student teams connecting each university to the gathering.",
"opportunities.html": "Opportunities for physical therapy students in Sudan: committees, volunteering, university ambassadors, programmes and student competitions.",
"news.html": "SPTS news and stories, with its bylaws and documents in one place.",
"partnerships.html": "SPTS partnerships and contact, plus applications for committees, volunteering and university ambassadors.",
"elections.html": "SPTS elections: a clear, secret ballot process for approved members.",
"faq.html": "Clear answers about membership, events, opportunities and elections at SPTS.",
"privacy.html": "Privacy policy and terms of use for the SPTS website.",
"profile.html": "Your SPTS profile: member number, events and membership status.",
"404.html": "This page could not be found on the SPTS website."
};
function syncMetaTags(title) {
var descEn = META_DESC_EN[pageName()] ||
"Sudanese Physical Therapy Students — students organising themselves and learning together.";
var setMeta = function (selector, value) {
var el = document.querySelector(selector);
if (!el) return;
if (el.dataset.metaAr === undefined)
el.dataset.metaAr = el.getAttribute("content") || "";
el.setAttribute("content", lang === "en" ? value : el.dataset.metaAr);
};
setMeta('meta[name="description"]', descEn);
setMeta('meta[property="og:title"]', title);
setMeta('meta[property="og:description"]', descEn);
setMeta('meta[name="twitter:title"]', title);
setMeta('meta[name="twitter:description"]', descEn);
setMeta('meta[property="og:locale"]', "en_US");
setMeta('meta[property="og:locale:alternate"]', "ar_SD");
}
function applyLang(next, fromUser) {
lang = next;
if (fromUser) { explicitLang = true; replaceUrlParams({}); }
localStorage.setItem("spts-lang", lang);
document.documentElement.lang = lang;
document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
var pageTitle = document.body.getAttribute("data-title-" + lang);
if (lang === "en" && pageTitle)
pageTitle = pageTitle.replace(/\bPrograms\b/g, "Programmes")
.replace(/\bprograms\b/g, "programmes");
if (document.body.classList.contains("page-not-found"))
pageTitle = lang === "ar" ? "الصفحة غير موجودة — SPTS" : "Page not found — SPTS";
document.title = pageTitle || (lang === "ar"
? "تجمع طلاب العلاج الطبيعي بالسودان — SPTS"
: "Sudanese Physical Therapy Students — SPTS");
syncMetaTags(document.title);
$$("[data-i18n]").forEach(function (el) {
var k = el.getAttribute("data-i18n");
if (hasString(k)) el.textContent = t(k);
});
$$("[data-i18n-ph]").forEach(function (el) {
var k = el.getAttribute("data-i18n-ph");
if (hasString(k)) el.placeholder = t(k);
});
$$("[data-set-lang]").forEach(function (b) {
var active = b.getAttribute("data-set-lang") === lang;
b.classList.toggle("active", active);
b.setAttribute("aria-pressed", String(active));
});
renderStateCTAs();
[renderEvents, renderNews, renderDocs, renderUniversities, renderTeam,
renderMembership, renderElectionsAccess, renderElectionsLists, renderAccountBtn, renderProfile, renderResources,
renderOpportunities, renderVoices, renderImpact, renderSavedGuides, renderSavedOpps,
renderApplyForm, renderSocial, renderFaq]
.forEach(function (fn) { try { fn(); } catch (e) { if (window.console) console.error(fn.name, e); } });
if (typeof openArticle !== "undefined" && openArticle) {
var pool = openArticle.kind === "resource" ? DATA.resources : DATA.news;
var item = (pool || []).filter(function (x) { return x.id === openArticle.id; })[0];
if (item) renderArticle(openArticle.kind, item);
}
renderStateCTAs();
rewriteAnchorLangs();
[["#headerSearchInput", "#searchSuggest"], ["#searchSheetInput", "#searchSheetSuggest"]]
.forEach(function (pair) {
var input = $(pair[0]), box = $(pair[1]);
if (input && box && !box.hidden && typeof renderSearchResults === "function")
renderSearchResults(box, input);
});
var modalEl = $("#eventModal");
if (currentEvent && modalEl && !modalEl.hidden) openEvent(currentEvent.id);
var backTopEl = $(".back-top");
if (backTopEl) backTopEl.setAttribute("aria-label",
lang === "ar" ? "العودة إلى الأعلى" : "Back to top");
if (typeof syncSaveBtn === "function") syncSaveBtn();
applyAltText();
polishForms();
rewriteAnchorLangs();
}
$$("[data-set-lang]").forEach(function (b) {
b.addEventListener("click", function () { applyLang(b.getAttribute("data-set-lang"), true); });
});
var menuBtn = $("#menuBtn");
function setMenu(open, opts) {
var nav = $("#mainNav"); if (!nav) return;
var wasOpen = nav.classList.contains("open");
nav.classList.toggle("open", open);
document.body.classList.toggle("menu-open", open);
if (menuBtn) menuBtn.setAttribute("aria-expanded", String(open));
if (open && !wasOpen) {
if (typeof setSearchSheet === "function") setSearchSheet(false);
closeSuggest($("#headerSearchInput"), $("#searchSuggest"));
if (!opts || opts.focus !== false) {
var first = nav.querySelector(".menu-link:not([hidden]), .menu-actions a:not([hidden])");
if (first) first.focus();
}
} else if (!open && wasOpen && (!opts || opts.focus !== false)) {
if (nav.contains(document.activeElement) && menuBtn) menuBtn.focus();
}
}
if (menuBtn) {
menuBtn.addEventListener("click", function () {
setMenu(!$("#mainNav").classList.contains("open"));
});
$$("#mainNav a").forEach(function (link) {
link.addEventListener("click", function () { setMenu(false, { focus: false }); });
});
}
function goSearch(input) {
var q = input.value.trim(); if (!q) return;
saveRecent(q);
var box = input.id === "searchSheetInput" ? $("#searchSheetSuggest") : $("#searchSuggest");
if (!box || typeof renderSearchResults !== "function") return;
var active = box.querySelector('[role="option"][aria-selected="true"]');
if (active && !box.hidden) { activateOption(input, box, active); return; }
renderSearchResults(box, input); input.focus();
}
var headerSearch = $("#headerSearch");
if (headerSearch) headerSearch.addEventListener("submit", function (e) {
e.preventDefault(); goSearch($("#headerSearchInput"));
});
var sheetForm = $("#searchSheetForm");
if (sheetForm) sheetForm.addEventListener("submit", function (e) {
e.preventDefault(); goSearch($("#searchSheetInput"));
});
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
function fmtDay(iso) { var d = new Date(iso); return d.toLocaleDateString(lang === "ar" ? "ar-u-nu-latn" : "en-GB", { day: "numeric", month: "long" }); }
function seatsText(ev) { return t("seatsOf") + " " + seatsLeft(ev) + " " + t("seatsFrom") + " " + ev.seats; }
function nextOpenEvent() { var now = new Date(); return DATA.events.filter(function (e) { return new Date(e.start) > now && evStatus(e) !== "past"; }).sort(function (a, b) { return new Date(a.start) - new Date(b.start); })[0]; }
function renderNextEvent() {
var strip = $("#nextEventStrip"); if (!strip) return;
var ev = nextOpenEvent(); if (!ev) { strip.innerHTML = ""; return; }
var diff = new Date(ev.start) - new Date();
var days = Math.floor(diff / 864e5), hours = Math.floor(diff % 864e5 / 36e5), mins = Math.floor(diff % 36e5 / 6e4);
var parts = [];
if (days > 0) parts.push(days + " " + t("daysWord"));
if (hours > 0) parts.push(hours + " " + t("hoursWord"));
if (mins > 0) parts.push(mins + " " + t("minsWord"));
var countdown = diff <= 0
? stringOr("startsNow", "يبدأ الآن", "Starting now")
: parts.length ? t("startsIn") + " " + parts.join(" · ")
: stringOr("startsSoon", "يبدأ قريباً", "Starting soon");
strip.innerHTML = '<button type="button" class="next-event-btn" data-event="' + ev.id + '">' +
'<span class="next-event-tag">' + esc(t("nextEvent")) + "</span><strong>" + esc(L(ev, "title")) + "</strong>" +
'<span class="next-event-when">' + esc(L(ev, "when")) + " · " + esc(L(ev, "location")) + "</span>" +
'<span class="countdown">' + esc(countdown) + "</span></button>";
bindEventButtons();
}
function eventCard(ev) {
var st = evStatus(ev);
return '<article class="event-card"><div class="event-cover ' + CAT_COLORS[ev.cat] + '"><span class="event-cover-cat">' + esc(t(CAT_KEYS[ev.cat])) + '</span><span class="event-cover-date">' + esc(fmtDay(ev.start)) + '</span><span class="event-status ' + st + '">' + esc(statusLabel(st)) + '</span></div>' +
'<div class="event-body"><h3>' + esc(L(ev, "title")) + '</h3><ul class="event-meta"><li>' + esc(L(ev, "when")) + '</li><li>' + esc(L(ev, "location")) + " · " + esc(L(ev, "format")) + '</li></ul>' +
(st === "open" || st === "registered" ? '<p class="seats-note">' + esc(seatsText(ev)) + " · " + esc(L(ev, "price")) + "</p>" : "") +
(st === "open" && userState() !== "member"
? '<p class="seats-note guest-reg-note">' + esc(stringOr("guestRegNote",
"التسجيل للأعضاء المعتمدين — التفاصيل متاحة للجميع.",
"Registration is for approved members — details are open to everyone.")) + "</p>"
: "") +
'<button class="btn btn-primary btn-pill" type="button" data-event="' + ev.id + '">' +
esc((st === "open" || st === "registered") && userState() === "member"
? t("eventDetails")
: stringOr("eventDetailsOnly", "التفاصيل", "Details")) + "</button></div></article>";
}
function renderEvents() {
var home = $("#homeEvents"), grid = $("#eventsGrid"), past = $("#pastEventsGrid");
if (!home && !grid && !past && !$("#nextEventStrip") &&
!$$("[data-count]").length && !$$("[data-event]").length) return;
var upcoming = DATA.events.filter(function (e) { return evStatus(e) !== "past"; }).sort(function (a, b) { return new Date(a.start) - new Date(b.start); });
if (home && !lazyPending("homeEvents")) {
home.innerHTML = upcoming.slice(0, 4).map(eventCard).join("");
ensureRailDots(home);
}
var pastAll = DATA.events.filter(function (e) { return evStatus(e) === "past"; });
$$("[data-count]").forEach(function (el) { var c = el.getAttribute("data-count");
var n = c === "all" ? upcoming.length
: upcoming.filter(function (e) { return e.cat === c; }).length;
var pastN = c === "all" ? pastAll.length
: pastAll.filter(function (e) { return e.cat === c; }).length;
el.textContent = String(n);
el.setAttribute("data-upcoming-count", String(n));
el.setAttribute("data-past-count", String(pastN));
var chip = el.closest(".filter-chip");
if (chip) {
chip.hidden = c !== "all" && n === 0;
var labelEl = chip.querySelector("[data-i18n]");
chip.setAttribute("aria-label",
(labelEl ? labelEl.textContent.trim() : chip.textContent.trim()) +
(lang === "ar" ? " — " + n + " قادمة" : " — " + n + " upcoming"));
if (chip.hidden && chip.classList.contains("active")) {
chip.classList.remove("active");
chip.setAttribute("aria-pressed", "false");
var allChip = $('.filter-chip[data-cat="all"]');
if (allChip) {
allChip.classList.add("active");
allChip.setAttribute("aria-pressed", "true");
}
var gridEl = $("#eventsGrid");
if (gridEl) gridEl.setAttribute("data-cat", "all");
}
}
});
if (grid) {
var q = norm(($("#eventSearch") && $("#eventSearch").value) || "");
var cat = grid.getAttribute("data-cat") || "all";
var match = function (ev) { var hay = norm(ev.titleAr + " " + ev.titleEn + " " + ev.bodyAr + " " + ev.bodyEn + " " + ev.locationAr + " " + ev.locationEn); return (cat === "all" || ev.cat === cat) && (!q || q.split(" ").every(function (w) { return hay.indexOf(w) !== -1; })); };
var rows = upcoming.filter(match);
grid.innerHTML = rows.map(eventCard).join("");
var pastRows = DATA.events.filter(function (e) { return evStatus(e) === "past"; }).filter(match);
var empty = $("#eventsEmpty"); if (empty) empty.hidden = rows.length > 0 || pastRows.length > 0;
if (past) { past.innerHTML = pastRows.map(eventCard).join(""); past.hidden = pastRows.length === 0; }
var pastTitle = $(".past-title");
if (pastTitle) {
pastTitle.hidden = pastRows.length === 0;
pastTitle.textContent = t("pastTitle") + " (" + pastRows.length + ")";
pastTitle.setAttribute("data-past-count", String(pastRows.length));
}
var upcomingTitle = $(".list-title:not(.past-title)");
if (upcomingTitle && grid) upcomingTitle.hidden = rows.length === 0 && pastRows.length > 0;
}
bindEventButtons(); renderNextEvent(); ensureCalendarFeedBtn();
}
function bindEventButtons() {
$$("[data-event]").forEach(function (btn) {
if (btn.dataset.bound) return;
btn.dataset.bound = "1";
btn.addEventListener("click", function () { openEvent(btn.getAttribute("data-event")); });
});
}
function ensureRailDots(container) {
if (!container || !container.parentNode) return;
var key = container.id || "rail";
var dots = container.parentNode.querySelector('[data-rail-dots-for="' + key + '"]');
var count = container.children.length;
if (count < 2) { if (dots) dots.remove(); return; }
if (!dots) {
dots = document.createElement("div");
dots.className = "rail-dots";
dots.setAttribute("data-rail-dots-for", key);
dots.setAttribute("aria-hidden", "true");
dots.style.cssText = "display:flex;gap:6px;justify-content:center;align-items:center;" +
"margin-top:12px;color:var(--accent,#0f766e)";
var anchor = container.nextSibling && container.nextSibling.id === "voicesNote"
? container.nextSibling : container;
anchor.parentNode.insertBefore(dots, anchor.nextSibling);
}
if (dots.children.length !== count) {
dots.innerHTML = "";
for (var i = 0; i < count; i++) {
var d = document.createElement("span");
d.style.cssText = "display:block;height:7px;width:7px;border-radius:999px;" +
"background:currentColor;opacity:.25;transition:width .25s ease,opacity .25s ease";
dots.appendChild(d);
}
}
var update = function () {
var overflow = container.scrollWidth > container.clientWidth + 4;
dots.style.display = overflow ? "flex" : "none";
if (!overflow) return;
var railRect = container.getBoundingClientRect();
var centre = railRect.left + railRect.width / 2, best = 0, bestDist = Infinity;
Array.prototype.forEach.call(container.children, function (child, idx) {
var r = child.getBoundingClientRect();
var dist = Math.abs(r.left + r.width / 2 - centre);
if (dist < bestDist) { bestDist = dist; best = idx; }
});
Array.prototype.forEach.call(dots.children, function (dot, idx) {
dot.style.width = idx === best ? "20px" : "7px";
dot.style.opacity = idx === best ? ".95" : ".25";
});
dots.setAttribute("data-active-index", String(best));
};
if (!container.dataset.railDotsBound) {
container.dataset.railDotsBound = "1";
var ticking = false;
container.addEventListener("scroll", function () {
if (ticking) return;
ticking = true;
requestAnimationFrame(function () { ticking = false; update(); });
}, { passive: true });
if ("ResizeObserver" in window) new ResizeObserver(update).observe(container);
else window.addEventListener("resize", update);
}
requestAnimationFrame(update);
}
function icsEscape(s) {
return String(s == null ? "" : s).replace(/\\/g, "\\\\")
.replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}
function icsStamp(iso) { return String(iso).replace(/[-:]/g, "") + "00"; }
function upcomingEvents() {
return (DATA.events || []).filter(function (e) {
return evStatus(e) !== "past" && new Date(e.end || e.start) > new Date();
}).sort(function (a, b) { return new Date(a.start) - new Date(b.start); });
}
function ensureCalendarFeedBtn() {
var toolbar = $(".events-toolbar");
if (!toolbar || pageName() !== "programs.html") return;
var wrap = $("#calendarFeedWrap");
if (!wrap) {
wrap = document.createElement("div");
wrap.id = "calendarFeedWrap";
wrap.style.cssText = "display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:14px 0 4px";
wrap.innerHTML = '<button class="btn btn-secondary btn-pill btn-small" type="button" id="calendarFeedBtn"></button>' +
'<span class="copy-note" id="calendarFeedNote" role="status"></span>';
toolbar.parentNode.insertBefore(wrap, toolbar.nextSibling);
wrap.querySelector("#calendarFeedBtn").addEventListener("click", function () {
var events = upcomingEvents();
var lines = ["BEGIN:VCALENDAR", "VERSION:2.0",
"PRODID:-//SPTS//Events//" + lang.toUpperCase(),
"X-WR-CALNAME:" + icsEscape(lang === "ar"
? "فعاليات تجمع طلاب العلاج الطبيعي بالسودان"
: "SPTS events")];
var stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
events.forEach(function (ev) {
lines.push("BEGIN:VEVENT",
"UID:" + ev.id + "@spts",
"DTSTAMP:" + stamp,
"DTSTART:" + icsStamp(ev.start),
"DTEND:" + icsStamp(ev.end || ev.start),
"SUMMARY:" + icsEscape(L(ev, "title")),
"LOCATION:" + icsEscape(L(ev, "location")),
"DESCRIPTION:" + icsEscape(L(ev, "body") + "\n" +
withLang("programs.html?event=" + encodeURIComponent(ev.id), true)),
"URL:" + withLang("programs.html?event=" + encodeURIComponent(ev.id), true),
"END:VEVENT");
});
lines.push("END:VCALENDAR");
var a = document.createElement("a");
a.href = URL.createObjectURL(new Blob([lines.join("\r\n")],
{ type: "text/calendar;charset=utf-8" }));
a.download = "spts-events.ics";
document.body.appendChild(a); a.click(); a.remove();
setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
var note = $("#calendarFeedNote");
if (note) note.textContent = stringOr("calendarFeedDone",
"تم تنزيل التقويم — استورده في تطبيق التقويم لديك.",
"Calendar downloaded — import it into your calendar app.");
});
}
var btn = wrap.querySelector("#calendarFeedBtn");
var n = upcomingEvents().length;
btn.textContent = stringOr("calendarFeedBtn",
"نزّل تقويم الفعاليات", "Download events calendar") +
" (.ics · " + n + ")";
btn.disabled = n === 0;
btn.setAttribute("aria-label", btn.textContent);
}
var eventSearch = $("#eventSearch");
if (eventSearch) eventSearch.addEventListener("input", renderEvents);
$$(".filter-chip[data-cat]").forEach(function (chip) {
chip.addEventListener("click", function () {
$$(".filter-chip[data-cat]").forEach(function (c) {
c.classList.remove("active"); c.setAttribute("aria-pressed", "false");
});
chip.classList.add("active"); chip.setAttribute("aria-pressed", "true");
var grid = $("#eventsGrid");
if (grid) grid.setAttribute("data-cat", chip.getAttribute("data-cat"));
renderEvents();
});
});
var currentEvent = null;
var modalReturnFocus = null, titleBeforeModal = null;
function memberIdentity() {
if (!member.signedIn) return null;
if (member.application) return { name: member.application.name, no: member.memberNo || member.application.ref };
return { name: stringOr("accountTitle", "حسابك", "Your account"), no: null };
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
var wlHtml = "";
if (evSt === "full") {
if (!member.signedIn)
wlHtml = '<a class="btn btn-primary btn-pill btn-block" href="' +
esc(withLang("membership.html?return=" + encodeURIComponent(currentEvent.id))) + '">' +
esc(stringOr("waitlistSignIn", "سجّل دخولك للانضمام إلى قائمة الانتظار", "Sign in to join the waitlist")) + "</a>";
else if (waitlist[currentEvent.id])
wlHtml = '<p class="success-note">' + esc(stringOr("waitlistJoined",
"أنت في قائمة الانتظار — سنعلمك إن تحرّر مقعد.", "You are on the waitlist — we will let you know if a seat opens.")) +
'</p><button class="btn btn-ghost btn-pill" type="button" id="leaveWaitlistBtn">' +
esc(stringOr("waitlistLeave", "مغادرة قائمة الانتظار", "Leave waitlist")) + "</button>";
else
wlHtml = '<button class="btn btn-primary btn-pill btn-block" type="button" id="joinWaitlistBtn">' +
esc(stringOr("waitlistJoin", "انضم إلى قائمة الانتظار", "Join the waitlist")) + "</button>";
}
box.innerHTML = '<p class="member-note">' + esc(t(note)) + "</p>" + wlHtml +
'<a class="btn btn-secondary btn-pill" href="' + esc(withLang("programs.html#events")) + '">' + esc(t("viewAllEvents")) + "</a>";
var joinWl = $("#joinWaitlistBtn"), leaveWl = $("#leaveWaitlistBtn");
if (joinWl) joinWl.addEventListener("click", function () {
waitlist[currentEvent.id] = Date.now(); store("spts-waitlist", waitlist);
renderRegisterBox(); renderSavedOpps();
});
if (leaveWl) leaveWl.addEventListener("click", function () {
delete waitlist[currentEvent.id]; store("spts-waitlist", waitlist);
renderRegisterBox(); renderSavedOpps();
});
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
'<a class="btn btn-secondary btn-pill" href="' + esc(withLang("profile.html")) + '">' + esc(t("ctaStatus")) + "</a>";
} else if (st === "account") {
box.innerHTML = '<a class="btn btn-primary btn-pill btn-block btn-lg" href="' +
esc(withLang("membership.html?return=" + encodeURIComponent(currentEvent.id))) + '">' +
esc(t("completeAppToRegister")) + "</a>";
} else {
box.innerHTML = '<a class="btn btn-primary btn-pill btn-block btn-lg" href="' +
esc(withLang("membership.html?return=" + encodeURIComponent(currentEvent.id))) + '">' +
esc(t("signInToRegister")) + "</a>";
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
currentEvent = (DATA.events || []).filter(function (e) { return e.id === id; })[0];
if (!currentEvent) {
currentEvent = null;
var badModal = $("#eventModal");
if (badModal) badModal.hidden = true;
document.body.classList.remove("modal-open");
if (new URLSearchParams(location.search).has("event"))
replaceUrlParams({ event: null });
showToast(stringOr("eventNotFound",
"لم نجد هذه الفعالية — ربما تغيّر رابطها. تصفح الفعاليات القادمة أدناه.",
"We could not find that event — its link may have changed. Browse upcoming events below."));
return;
}
var modal = $("#eventModal"); if (!modal) { location.href = withLang("programs.html?event=" + encodeURIComponent(id)); return; }
var cover = $("#modalCover"); if (cover) cover.className = "modal-cover " + CAT_COLORS[currentEvent.cat];
if ($("#modalCoverCat")) $("#modalCoverCat").textContent = t(CAT_KEYS[currentEvent.cat]);
if ($("#modalCoverDate")) $("#modalCoverDate").textContent = fmtDay(currentEvent.start) + " " + new Date(currentEvent.start).getFullYear();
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
ensureEventShareBtn();
if (modal.hidden) {
modalReturnFocus = document.activeElement &&
document.activeElement !== document.body ? document.activeElement : null;
titleBeforeModal = document.title;
}
modal.hidden = false;
document.body.classList.add("modal-open");
document.title = L(currentEvent, "title") + " — SPTS";
replaceUrlParams({ event: currentEvent.id });
$("#modalClose").focus();
}
function closeEvent() {
var modal = $("#eventModal"); if (!modal || modal.hidden) return;
modal.hidden = true;
document.body.classList.remove("modal-open");
replaceUrlParams({ event: null });
if (titleBeforeModal) document.title = titleBeforeModal;
titleBeforeModal = null;
if (modalReturnFocus && document.contains(modalReturnFocus)) modalReturnFocus.focus();
modalReturnFocus = null;
}
var modalClose = $("#modalClose");
if (modalClose) {
modalClose.addEventListener("click", closeEvent);
$("#eventModal").addEventListener("click", function (e) { if (e.target === this) closeEvent(); });
document.addEventListener("keydown", function (e) {
var modal = $("#eventModal");
if (!modal || modal.hidden) return;
if (e.key === "Escape") { e.stopPropagation(); closeEvent(); return; }
if (e.key !== "Tab") return;
var focusables = Array.prototype.slice.call(modal.querySelectorAll(
'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'))
.filter(function (el) { return !el.hidden && el.getClientRects().length > 0; });
if (!focusables.length) return;
var first = focusables[0], last = focusables[focusables.length - 1];
if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
else if (!modal.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
}, true);
}
function ensureEventShareBtn() {
var copy = $("#copyEventLink"); if (!copy || !copy.parentNode) return;
var btn = $("#shareEventBtn");
if (!btn) {
btn = document.createElement("button");
btn.id = "shareEventBtn"; btn.type = "button";
btn.className = "btn btn-ghost btn-pill btn-small share-btn";
copy.parentNode.insertBefore(btn, copy);
btn.addEventListener("click", function () {
if (!currentEvent) return;
shareOrCopy({
title: L(currentEvent, "title"),
text: L(currentEvent, "title") + " · " + L(currentEvent, "when") +
" · " + L(currentEvent, "location"),
url: withLang("programs.html?event=" + encodeURIComponent(currentEvent.id), true)
}, $("#copyNote"));
});
}
btn.textContent = shareLabel("event");
btn.setAttribute("aria-label", shareLabel("event") +
(currentEvent ? ": " + L(currentEvent, "title") : ""));
}
var copyBtn = $("#copyEventLink");
if (copyBtn) copyBtn.addEventListener("click", function () {
if (!currentEvent) return;
var url = withLang(location.pathname + "?event=" + encodeURIComponent(currentEvent.id), true);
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
function isSavedGuide(id) { return !!savedGuides[id]; }
function savedGuideLabel(on) {
return on ? stringOr("savedGuide", "محفوظ في أدلّتي ✓", "Saved to my guides ✓")
: stringOr("saveGuide", "احفظ الدليل", "Save guide");
}
function toggleSavedGuide(id) {
if (savedGuides[id]) delete savedGuides[id];
else savedGuides[id] = Date.now();
store("spts-saved-guides", savedGuides);
syncBookmarkBtn(id);
renderSavedGuides();
}
function syncBookmarkBtn(id) {
var btn = $("#bookmarkGuideBtn");
if (!btn || (id && btn.getAttribute("data-bookmark-guide") !== id)) return;
var on = isSavedGuide(btn.getAttribute("data-bookmark-guide"));
btn.textContent = savedGuideLabel(on);
btn.setAttribute("aria-pressed", String(on));
btn.classList.toggle("saved", on);
}
function renderSavedGuides() {
var box = $("#savedGuides") || $("#profileSavedGuides") || $("[data-saved-guides]");
var panel = $("#savedGuidesPanel") || (box && box.closest(".profile-panel, section, article"));
if (!box && pageName() === "profile.html" && member.signedIn) {
var host = $(".profile-main") || $(".profile-grid") || $("#main .container");
if (host) {
panel = document.createElement("article");
panel.className = "profile-panel saved-guides-panel reveal in";
panel.id = "savedGuidesPanel";
panel.innerHTML = "<h2 data-saved-guides-title></h2>" +
'<div id="savedGuides" data-saved-guides></div>';
host.appendChild(panel);
box = $("#savedGuides");
}
}
if (!box) return;
if (panel) panel.hidden = !member.signedIn;
var title = panel && panel.querySelector("[data-saved-guides-title], h2");
if (title && (title.hasAttribute("data-saved-guides-title") || panel.id === "savedGuidesPanel"))
title.textContent = stringOr("savedTitle", "أدلتي المحفوظة", "My saved guides");
if (!member.signedIn) { box.innerHTML = ""; return; }
var rows = (DATA.resources || []).filter(function (r) { return savedGuides[r.id]; })
.sort(function (a, b) { return savedGuides[b.id] - savedGuides[a.id]; });
box.innerHTML = rows.length ? rows.map(function (r) {
return '<article class="saved-guide-row profile-event"><div><h3>' + esc(L(r, "title")) + "</h3><p>" +
esc(L(r, "tag")) + (r.mins ? " · " + r.mins + " " + esc(t("minsRead")) : "") + "</p></div>" +
'<a class="btn btn-secondary btn-pill btn-small" href="' +
esc(withLang("resources.html?guide=" + encodeURIComponent(r.id))) + '">' +
esc(stringOr("readGuide", "اقرأ الدليل", "Read guide")) + "</a>" +
'<button class="btn btn-ghost btn-pill btn-small" type="button" data-remove-guide="' + esc(r.id) +
'" aria-label="' + esc(stringOr("removeSaved", "إزالة من المحفوظة", "Remove from saved") +
": " + L(r, "title")) + '">' +
esc(stringOr("removeSaved", "إزالة", "Remove")) + "</button></article>";
}).join("")
: '<p class="profile-empty">' +
esc(stringOr("savedEmpty", "لم تحفظ أي دليل بعد.", "You have not saved any guide yet.")) +
"</p>" + (userState() === "applicant" || userState() === "member" ? "" :
'<a class="btn btn-secondary btn-pill btn-small" href="' +
esc(withLang("resources.html")) + '">' + esc(stringOr("savedEmptyCta", "تصفح الأدلة", "Browse guides")) + "</a>");
box.querySelectorAll("[data-remove-guide]").forEach(function (btn) {
btn.addEventListener("click", function () { toggleSavedGuide(btn.getAttribute("data-remove-guide")); });
});
}
function closeArticleView() {
var view = $("#articleView");
if (view) view.hidden = true;
var browse = $("#resourcesBrowse") || $("#newsBrowse");
if (browse) browse.hidden = false;
openArticle = null;
document.body.classList.remove("is-reading");
}
function renderArticle(kind, item) {
var view = $("#articleView"); if (!view) return;
openArticle = { kind: kind, id: item.id };
document.body.classList.add("is-reading");
view.setAttribute("data-reading-kind", kind);
var browse = kind === "resource" ? $("#resourcesBrowse") : $("#newsBrowse");
if (browse) browse.hidden = true;
var body = kind === "resource"
? (item.sections || []).map(function (sec) { return "<h3>" + esc(L(sec, "h")) + "</h3><p>" + esc(L(sec, "p")) + "</p>"; }).join("")
: ((lang === "ar" ? item.contentAr : item.contentEn) || []).map(function (par) { return "<p>" + esc(par) + "</p>"; }).join("");
var pool = kind === "resource" ? (DATA.resources || []) : (DATA.news || []).slice().sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
var related = pool.filter(function (x) { return x.id !== item.id; }).slice(0, 2);
var refs = item.refsAr ? '<div class="article-refs"><h3>' + esc(t("refsTitle")) + "</h3><p>" +
esc(L(item, "refs")).replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank" rel="noopener" dir="ltr">$1</a>') + "</p></div>" : "";
var relHtml = '<div class="article-related"><h3>' + esc(t("relatedTitle")) + "</h3>" + related.map(function (r) {
return '<button type="button" class="related-row" data-related="' + r.id + '"><strong>' + esc(L(r, "title")) + '</strong><span class="chev" aria-hidden="true">←</span></button>';
}).join("") + "</div>";
view.innerHTML = '<button type="button" class="text-link back-link" id="articleBack"><span>' + esc(t("backToList")) + '</span></button>' +
'<p class="article-meta">' + esc(L(item, "date")) + " · " + esc(t("byOffice")) + " " + esc(L(item, "author")) + (item.mins ? " · " + item.mins + " " + esc(t("minsRead")) : "") + "</p>" +
"<h2>" + esc(L(item, "title")) + "</h2>" + '<p class="article-lead">' + esc(L(item, "body")) + "</p>" + body + refs +
'<div class="event-tools">' +
(kind === "resource"
? '<button class="btn btn-ghost btn-pill btn-small bookmark-guide-btn" type="button" id="bookmarkGuideBtn" data-bookmark-guide="' + esc(item.id) + '" aria-pressed="false"></button>'
: "") +
'<button class="btn btn-ghost btn-pill btn-small share-btn" type="button" id="shareArticleBtn">' +
esc(shareLabel(kind === "resource" ? "guide" : "news")) + '</button>' +
'<button class="btn btn-ghost btn-pill btn-small" type="button" id="copyArticleLink">' + esc(t("shareCopy")) + '</button><span class="copy-note" id="articleCopyNote" role="status"></span></div>' + relHtml;
$$("[data-related]").forEach(function (btn) { btn.addEventListener("click", function () {
var it = pool.filter(function (x) { return x.id === btn.getAttribute("data-related"); })[0];
if (it) renderArticle(kind, it);
}); });
var bookmarkBtn = $("#bookmarkGuideBtn");
if (bookmarkBtn) {
syncBookmarkBtn(item.id);
bookmarkBtn.addEventListener("click", function () { toggleSavedGuide(item.id); });
}
var shareBtn = $("#shareArticleBtn");
if (shareBtn) shareBtn.addEventListener("click", function () {
shareOrCopy({
title: L(item, "title"),
text: L(item, "title") + " — SPTS",
url: withLang((kind === "resource" ? "resources.html?guide=" : "news.html?article=") +
encodeURIComponent(item.id), true)
}, $("#articleCopyNote"));
});
var cal = $("#copyArticleLink");
if (cal) cal.addEventListener("click", function () {
var url = withLang(location.pathname + "?" + (kind === "resource" ? "guide" : "article") + "=" + encodeURIComponent(item.id), true);
var done = function () { var n = $("#articleCopyNote"); if (n) n.textContent = t("linkCopied"); };
if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, done); else done();
});
view.hidden = false;
$("#articleBack").addEventListener("click", function () {
closeArticleView();
replaceUrlParams({ guide: null, article: null });
window.scrollTo({ top: 0, behavior: "smooth" });
});
replaceUrlParams(kind === "resource" ? { guide: item.id, article: null }
: { article: item.id, guide: null });
window.scrollTo({ top: 0 });
}
window.addEventListener("popstate", function () {
var now = new URLSearchParams(location.search);
var gid = now.get("guide"), aid = now.get("article");
if (gid) {
var g = (DATA.resources || []).filter(function (r) { return r.id === gid; })[0];
if (g && (!openArticle || openArticle.id !== gid)) renderArticle("resource", g);
return;
}
if (aid) {
var n = (DATA.news || []).filter(function (x) { return x.id === aid; })[0];
if (n && (!openArticle || openArticle.id !== aid)) renderArticle("news", n);
return;
}
if (openArticle) closeArticleView();
});
function guideRow(r) {
return '<article class="ledger-row"><span class="spine-mark small" aria-hidden="true"><i></i><i></i><i></i></span><div class="ledger-main">' +
'<p class="ledger-meta">' + esc(L(r, "tag")) + " · " + esc(L(r, "date")) + " · " + r.mins + " " + esc(t("minsRead")) + "</p>" +
"<h3>" + esc(L(r, "title")) + "</h3><p>" + esc(L(r, "body")) + "</p>" +
'<button type="button" class="text-link" data-guide="' + r.id + '"><span>' +
esc(stringOr("readGuide", "اقرأ الدليل", "Read guide")) +
'</span><span class="arrow" aria-hidden="true">←</span></button></div></article>';
}
function bindGuideButtons() {
$$("[data-guide]").forEach(function (btn) {
if (btn.dataset.bound) return;
btn.dataset.bound = "1";
btn.addEventListener("click", function () {
var id = btn.getAttribute("data-guide");
var item = (DATA.resources || []).filter(function (r) { return r.id === id; })[0];
if (item && $("#articleView")) renderArticle("resource", item);
else location.href = withLang("resources.html?guide=" + encodeURIComponent(id));
});
});
}
function syncChipCounts(selector, attr, rows, catOf) {
$$(selector).forEach(function (chip) {
var c = chip.getAttribute(attr);
var n = c === "all" ? rows.length
: rows.filter(function (r) { return catOf(r) === c; }).length;
var label = chip.getAttribute("data-i18n") && hasString(chip.getAttribute("data-i18n"))
? t(chip.getAttribute("data-i18n")) : chip.textContent.trim();
chip.innerHTML = esc(label) + ' <b data-chip-count="' + n + '">' + n + "</b>";
chip.hidden = c !== "all" && n === 0;
chip.setAttribute("aria-label", label + " — " + n);
if (chip.hidden && chip.classList.contains("active")) {
chip.classList.remove("active");
chip.setAttribute("aria-pressed", "false");
var allChip = $(selector + "[" + attr + '="all"]');
if (allChip) {
allChip.classList.add("active");
allChip.setAttribute("aria-pressed", "true");
}
var grid = attr === "data-rcat" ? $("#resourcesGrid") : $("#oppGrid");
if (grid) grid.setAttribute(attr, "all");
}
});
}
function renderResources() {
syncChipCounts(".res-chip", "data-rcat", DATA.resources || [],
function (r) { return r.cat; });
var grid = $("#resourcesGrid");
if (grid && DATA.resources) {
var q = norm(($("#resourceSearch") && $("#resourceSearch").value) || "");
var cat = grid.getAttribute("data-rcat") || "all";
var rows = DATA.resources.filter(function (r) {
var hay = norm(r.titleAr + " " + r.titleEn + " " + r.bodyAr + " " + r.bodyEn);
return (cat === "all" || r.cat === cat) && (!q || q.split(" ").every(function (w) { return hay.indexOf(w) !== -1; }));
});
grid.innerHTML = rows.map(guideRow).join("");
var empty = $("#resourcesEmpty"); if (empty) empty.hidden = rows.length > 0;
}
var homeRes = $("#homeResources");
if (homeRes && DATA.resources && !lazyPending("homeResources")) {
homeRes.innerHTML = DATA.resources.slice(0, 3).map(guideRow).join("");
var homeSec = $("#homeResourcesSection");
if (homeSec) homeSec.hidden = DATA.resources.length === 0;
}
bindGuideButtons();
var homeFaq = $("#homeFaq");
if (homeFaq && !lazyPending("homeResources")) {
homeFaq.innerHTML = (DATA.faq || []).slice(0, 4).map(function (f) {
return '<details class="faq-item"><summary><span>' + esc(L(f, "q")) + '</span><span class="faq-plus" aria-hidden="true">+</span></summary><p>' + esc(L(f, "a")) + "</p></details>";
}).join("");
var faqSec = $("#homeFaqSection");
if (faqSec) faqSec.hidden = !(DATA.faq || []).length;
}
}
function faqItemHtml(f) {
return '<details class="faq-item"' + (f.id ? ' id="faq-' + esc(f.id) + '"' : "") +
'><summary><span>' + esc(L(f, "q")) +
'</span><span class="faq-plus" aria-hidden="true">+</span></summary><p>' +
esc(L(f, "a")) + "</p></details>";
}
function renderFaq() {
var grid = $("#faqGrid") || $("[data-faq-grid]");
var list = $("#faqList");
var search = $("#faqSearch") || $("[data-faq-search]");
var target = grid || list;
if (!target) return;
if (search && !search.dataset.bound) {
search.dataset.bound = "1";
if (params.get("q") && !search.value) search.value = params.get("q");
search.addEventListener("input", renderFaq);
var form = $("#faqSearchForm");
if (form) form.addEventListener("submit", function (e) {
e.preventDefault(); renderFaq();
});
var clear = $("#faqSearchClear");
if (clear) clear.addEventListener("click", function () {
search.value = ""; renderFaq(); search.focus();
});
}
var q = norm(search ? search.value : "");
var all = DATA.faq || [];
var rows = !q ? all : all.filter(function (f) {
var hay = [f.qAr, f.qEn, f.aAr, f.aEn, f.keywords, f.keywordsAr,
f.keywordsEn].filter(Boolean).join(" ");
return matchesAllWords(hay, q);
});
target.innerHTML = rows.map(faqItemHtml).join("");
var empty = $("#faqEmpty") || $("[data-faq-empty]");
if (!empty && grid && grid.parentNode) {
empty = document.createElement("p");
empty.id = "faqEmpty"; empty.className = "empty-state";
grid.parentNode.insertBefore(empty, grid.nextSibling);
}
if (empty) {
empty.hidden = rows.length > 0;
if (!rows.length)
empty.textContent = stringOr("faqEmpty",
"لا توجد أسئلة تطابق بحثك. جرّب كلمة أخرى، أو راسلنا وسنجيبك.",
"No questions match your search. Try another word, or email us.");
}
var clearBtn = $("#faqSearchClear");
if (clearBtn) clearBtn.hidden = !(search && search.value);
var count = $("#faqCount") || $("[data-faq-count]");
if (count)
count.textContent = q ? countText(rows.length)
: (lang === "ar" ? rows.length + " سؤالاً" : rows.length + " questions");
}
var resourceSearch = $("#resourceSearch");
if (resourceSearch) resourceSearch.addEventListener("input", renderResources);
$$(".res-chip").forEach(function (chip) { chip.addEventListener("click", function () {
$$(".res-chip").forEach(function (c) { c.classList.remove("active"); c.setAttribute("aria-pressed", "false"); });
chip.classList.add("active"); chip.setAttribute("aria-pressed", "true");
var grid = $("#resourcesGrid"); if (grid) grid.setAttribute("data-rcat", chip.getAttribute("data-rcat"));
renderResources();
}); });
function dynamicBoxes(selectors, sectionSelectors) {
var boxes = $$(selectors).filter(function (el) {
return el.tagName !== "SECTION";
});
var sections = sectionSelectors ? $$(sectionSelectors) : [];
var section = sections[0] || null;
if (!boxes.length && section) {
var host = section.querySelector(".container") || section;
var grid = document.createElement("div");
grid.className = "dynamic-grid";
grid.setAttribute("data-dynamic-grid", "");
host.appendChild(grid);
boxes = [grid];
}
return { boxes: boxes, section: section, sections: sections };
}
function hideDynamic(found, hasData) {
found.boxes.forEach(function (box) {
box.hidden = !hasData;
if (!hasData) box.innerHTML = "";
var sec = box.closest("section");
if (sec && sec !== found.section && !hasData &&
!sec.querySelector("h1,h2,h3,p,a,button,article,li")) sec.hidden = true;
if (sec && hasData) sec.hidden = false;
});
(found.sections || []).forEach(function (sec) { sec.hidden = !hasData; });
}
function deadlineText(obj) {
var raw = firstLoc(obj, ["deadline", "closes", "date", "when"]);
if (!raw) return "";
var d = new Date(raw);
if (/^\d{4}-\d{2}-\d{2}/.test(raw) && !isNaN(d))
return fmtDay(raw) + " " + d.getFullYear();
return raw;
}
function opportunityHref(obj) {
var href = obj.href || obj.url || obj.link || obj.applyUrl || obj.apply || "";
if (href) return /^https?:/.test(href) ? href : withLang(href);
return withLang("opportunities.html" + (obj.id ? "#opp-" + obj.id : ""));
}
var OPP_TYPE_KEYS = { scholarship: "oppScholarship", internship: "oppInternship",
training: "oppTraining", research: "oppResearchGrant" };
function opportunityCard(o) {
var href = opportunityHref(o), external = /^https?:/.test(href);
var typeLabel = o.type && OPP_TYPE_KEYS[o.type] ? t(OPP_TYPE_KEYS[o.type]) : firstLoc(o, ["type", "tag", "kind"]);
var orgName = firstLoc(o, ["org", "organisation", "organization", "host", "provider"]);
var meta = [typeLabel,
orgName ? stringOr("oppOrganiser", "الجهة المنظمة", "Organiser") + ": " + orgName : "",
firstLoc(o, ["location", "place"])].filter(Boolean).join(" · ");
var deadline = deadlineText(o);
var daysLeft = null;
if (o.deadline && /^\d{4}-\d{2}-\d{2}/.test(o.deadline)) {
var today = new Date(); today.setHours(0, 0, 0, 0);
daysLeft = Math.round((new Date(o.deadline + "T00:00:00") - today) / 864e5);
}
var closed = daysLeft !== null && daysLeft < 0;
var funding = firstLoc(o, ["funding"]);
var eligibility = firstLoc(o, ["eligibility"]);
var applyHow = firstLoc(o, ["applyHow", "howToApply"]);
var docsRaw = lang === "ar" ? (o.docsAr || o.docs) : (o.docsEn || o.docs);
var docs = Array.isArray(docsRaw) ? docsRaw
: docsRaw ? String(docsRaw).split(/\n|؛|;/).map(function (x) { return x.trim(); }).filter(Boolean) : [];
var docsDone = oppDocsDone[o.id] || {};
var saved = !!savedOpps[o.id];
return '<article class="opportunity-card" id="opp-' + esc(o.id || "") +
'" data-opportunity="' + esc(o.id || "") + '" data-otype="' + esc(o.type || "") + '">' +
'<div class="ledger-main">' +
(meta ? '<p class="ledger-meta">' + esc(meta) + "</p>" : "") +
"<h3>" + esc(firstLoc(o, ["title", "name"])) + "</h3>" +
(firstLoc(o, ["body", "desc", "description", "summary"])
? "<p>" + esc(firstLoc(o, ["body", "desc", "description", "summary"])) + "</p>" : "") +
(funding ? "<p>" + esc(funding) + "</p>" : "") +
(deadline ? '<p class="opportunity-deadline">' +
esc(stringOr("oppDeadline", "آخر موعد للتقديم", "Application deadline")) + ": " + esc(deadline) +
(closed ? " · " + esc(stringOr("oppClosed", "أُغلق التقديم", "Applications closed"))
: daysLeft !== null ? " · " + daysLeft + " " +
esc(stringOr("oppDaysLeft", "يوماً متبقياً", "days left")) : "") +
"</p>" : "") +
(eligibility || applyHow || docs.length
? '<details class="opp-details"><summary>' +
esc(docs.length
? stringOr("oppDetailsTitle", "الأهلية والمستندات وكيف تقدّم",
"Eligibility, documents and how to apply")
: stringOr("oppEligibility", "من يمكنه التقديم؟", "Who can apply?")) + "</summary>" +
(eligibility ? "<p><strong>" +
esc(stringOr("oppEligibility", "من يمكنه التقديم؟", "Who can apply?")) +
"</strong> " + esc(eligibility) + "</p>" : "") +
(docs.length ? '<div class="opp-docs"><p><strong>' +
esc(stringOr("oppDocs", "المستندات التي تجهّزها", "Documents to prepare")) +
'</strong></p><ul class="opp-docs-list">' + docs.map(function (d, i) {
return '<li><label><input type="checkbox" data-opp-doc="' + esc(o.id) + ":" + i + '"' +
(docsDone[i] ? " checked" : "") + "> <span>" + esc(d) + "</span></label></li>";
}).join("") + "</ul></div>" : "") +
(applyHow ? "<p><strong>" + esc(stringOr("oppApplyHow", "كيف تقدّم؟", "How to apply")) +
":</strong> " + esc(applyHow) + "</p>" : "") + "</details>"
: "") +
'<button class="btn btn-ghost btn-pill btn-small opp-save-btn' + (saved ? " saved" : "") +
'" type="button" data-save-opp="' + esc(o.id || "") + '" aria-pressed="' + saved +
'" aria-label="' + esc((saved
? stringOr("oppSaved", "محفوظة في فرصي", "Saved to my opportunities")
: stringOr("oppSave", "احفظ الفرصة", "Save opportunity")) + ": " + firstLoc(o, ["title", "name"])) + '">' +
esc(saved ? stringOr("oppSavedShort", "محفوظة ✓", "Saved ✓")
: stringOr("oppSave", "احفظ الفرصة", "Save opportunity")) + "</button>" +
'<button class="btn btn-ghost btn-pill btn-small opp-share-btn share-btn" type="button" data-share-opp="' +
esc(o.id || "") + '" aria-label="' + esc(shareLabel("opportunity") + ": " +
firstLoc(o, ["title", "name"])) + '">' + esc(shareLabel("opportunity")) + "</button>" +
'<span class="copy-note opp-share-note" role="status"></span>' +
'<a class="text-link" href="' + esc(external ? href
: pageName() === "opportunities.html" ? "mailto:spts.sudan@gmail.com?subject=" + encodeURIComponent((lang === "ar" ? "مساعدة في التقديم: " : "Help applying: ") + firstLoc(o, ["title", "name"]))
: withLang("opportunities.html#opp-" + (o.id || ""))) + '"' +
(external ? ' target="_blank" rel="noopener"' : "") + "><span>" +
esc(external || pageName() === "opportunities.html"
? stringOr("oppHelpApply", "اطلب مساعدة التجمع في التقديم", "Ask SPTS for help applying")
: stringOr("opportunityCta", "عرض الفرصة", "View opportunity")) +
'</span><span class="arrow" aria-hidden="true">←</span></a></div></article>';
}
function renderOpportunities() {
var found = dynamicBoxes(
"#oppGrid, #opportunitiesGrid, #opportunitiesList, #homeOpportunities, #opportunities, [data-opportunities]",
"#oppSection, #opportunitiesSection, #homeOpportunitiesSection, [data-opportunities-section], section#opportunities");
if (!found.boxes.length && !found.section) return;
var data = Array.isArray(DATA.opportunities) ? DATA.opportunities.slice() : [];
data.sort(function (a, b) {
return String(a.deadline || "9999").localeCompare(String(b.deadline || "9999"));
});
hideDynamic(found, data.length > 0);
syncChipCounts(".opp-chip", "data-ocat", data,
function (o) { return o.type; });
var empty = $("#oppEmpty");
if (!data.length) { if (empty) empty.hidden = false; return; }
found.boxes.forEach(function (box) {
if (box.id === "homeOpportunities" && lazyPending("homeOpportunities")) return;
var rows = data;
if (box.id === "homeOpportunities") rows = data.slice(0, 3);
else if (box.id === "oppGrid") {
var cat = box.getAttribute("data-ocat") || "all";
var q = norm(($("#oppSearch") && $("#oppSearch").value) || "");
rows = data.filter(function (o) {
var hay = norm([o.titleAr, o.titleEn, o.bodyAr, o.bodyEn, o.orgAr, o.orgEn,
o.locationAr, o.locationEn, o.type].join(" "));
return (cat === "all" || o.type === cat) && matchesAllWords(hay, q);
});
if (empty) empty.hidden = rows.length > 0;
}
box.innerHTML = rows.map(opportunityCard).join("");
if (box.id === "homeOpportunities") ensureRailDots(box);
});
if (!renderOpportunities.hashHandled && pageName() === "opportunities.html") {
var hashId = (location.hash || "").replace(/^#opp-/, "");
var targetId = params.get("opp") || (location.hash.indexOf("#opp-") === 0 ? hashId : "");
if (targetId) {
renderOpportunities.hashHandled = true;
var card = document.getElementById("opp-" + targetId);
if (!card) {
if (params.get("opp")) replaceUrlParams({ opp: null });
showToast(stringOr("opportunityNotFound",
"لم نجد هذه الفرصة — ربما أُغلقت أو تغيّر رابطها. تصفح الفرص الحالية أدناه.",
"We could not find that opportunity — it may have closed or its link changed. Browse current opportunities below."));
}
if (card) requestAnimationFrame(function () {
card.scrollIntoView({ block: "center" });
card.setAttribute("tabindex", "-1");
card.focus({ preventScroll: true });
});
}
}
$$(".opp-chip").forEach(function (chip) {
if (chip.dataset.bound) return;
chip.dataset.bound = "1";
chip.addEventListener("click", function () {
$$(".opp-chip").forEach(function (c) {
c.classList.remove("active"); c.setAttribute("aria-pressed", "false");
});
chip.classList.add("active"); chip.setAttribute("aria-pressed", "true");
var grid = $("#oppGrid");
if (grid) grid.setAttribute("data-ocat", chip.getAttribute("data-ocat"));
renderOpportunities();
});
});
var oppSearch = $("#oppSearch");
if (oppSearch && !oppSearch.dataset.bound) {
oppSearch.dataset.bound = "1";
oppSearch.addEventListener("input", renderOpportunities);
}
}
document.addEventListener("click", function (e) {
var btn = e.target.closest && e.target.closest("[data-save-opp]");
if (!btn) return;
var id = btn.getAttribute("data-save-opp"); if (!id) return;
if (savedOpps[id]) delete savedOpps[id]; else savedOpps[id] = Date.now();
store("spts-saved-opportunities", savedOpps);
renderOpportunities(); renderSavedOpps();
var again = document.querySelector('[data-save-opp="' + id + '"]');
if (again) again.focus();
});
document.addEventListener("click", function (e) {
var btn = e.target.closest && e.target.closest("[data-share-opp]");
if (!btn) return;
var id = btn.getAttribute("data-share-opp"); if (!id) return;
var opp = (DATA.opportunities || []).filter(function (o) { return o.id === id; })[0];
if (!opp) return;
var card = btn.closest(".opportunity-card");
shareOrCopy({
title: firstLoc(opp, ["title", "name"]),
text: firstLoc(opp, ["title", "name"]) +
(deadlineText(opp) ? " · " +
stringOr("oppDeadline", "آخر موعد للتقديم", "Application deadline") +
": " + deadlineText(opp) : ""),
url: withLang("opportunities.html#opp-" + encodeURIComponent(id), true)
}, card ? card.querySelector(".opp-share-note") : null);
});
document.addEventListener("change", function (e) {
var cb = e.target.closest && e.target.closest("[data-opp-doc]");
if (!cb) return;
var parts = cb.getAttribute("data-opp-doc").split(":");
oppDocsDone[parts[0]] = oppDocsDone[parts[0]] || {};
if (cb.checked) oppDocsDone[parts[0]][parts[1]] = 1;
else delete oppDocsDone[parts[0]][parts[1]];
store("spts-opp-docs", oppDocsDone);
});
function profilePanel(id, titleAr, titleEn) {
var panel = document.getElementById(id);
if (panel) return panel;
if (pageName() !== "profile.html") return null;
var host = $(".profile-main") || $(".profile-grid") || $("#main .container");
if (!host) return null;
panel = document.createElement("article");
panel.className = "profile-panel reveal in"; panel.id = id;
panel.innerHTML = "<h2></h2><div data-panel-body></div>";
host.appendChild(panel);
return panel;
}
function renderSavedOpps() {
if (pageName() !== "profile.html") return;
var oppPanel = profilePanel("savedOppsPanel");
var wlPanel = profilePanel("waitlistPanel");
[oppPanel, wlPanel].forEach(function (panel) { if (panel) panel.hidden = !member.signedIn; });
if (!member.signedIn) return;
if (oppPanel) {
oppPanel.querySelector("h2").textContent =
stringOr("savedOppsTitle", "فرصي المحفوظة", "My saved opportunities");
var rows = (DATA.opportunities || []).filter(function (o) { return savedOpps[o.id]; })
.sort(function (a, b) { return savedOpps[b.id] - savedOpps[a.id]; });
oppPanel.querySelector("[data-panel-body]").innerHTML = rows.length ? rows.map(function (o) {
return '<article class="saved-opp-row profile-event"><div><h3>' + esc(firstLoc(o, ["title", "name"])) +
"</h3><p>" + esc([firstLoc(o, ["org", "host", "provider"]), deadlineText(o)].filter(Boolean).join(" · ")) +
'</p></div><a class="btn btn-secondary btn-pill btn-small" href="' +
esc(withLang("opportunities.html#opp-" + o.id)) + '">' +
esc(stringOr("opportunityCta", "عرض الفرصة", "View opportunity")) + "</a>" +
'<button class="btn btn-ghost btn-pill btn-small" type="button" data-save-opp="' + esc(o.id) +
'" aria-pressed="true">' + esc(stringOr("removeSaved", "إزالة", "Remove")) + "</button></article>";
}).join("")
: '<p class="profile-empty">' + esc(stringOr("savedOppsEmpty",
"لم تحفظ أي فرصة بعد.", "You have not saved any opportunity yet.")) +
"</p>" + (userState() === "applicant" || userState() === "member" ? "" :
'<a class="btn btn-secondary btn-pill btn-small" href="' + esc(withLang("opportunities.html")) +
'">' + esc(stringOr("savedOppsCta", "تصفح الفرص", "Browse opportunities")) + "</a>");
}
if (wlPanel) {
wlPanel.querySelector("h2").textContent =
stringOr("waitlistTitle", "قائمة الانتظار", "Event waitlist");
var wlRows = (DATA.events || []).filter(function (ev) { return waitlist[ev.id]; });
wlPanel.querySelector("[data-panel-body]").innerHTML = wlRows.length ? wlRows.map(function (ev) {
return '<article class="waitlist-row profile-event"><div><h3>' + esc(L(ev, "title")) +
"</h3><p>" + esc(L(ev, "when")) + " · " + esc(L(ev, "location")) + " · " +
esc(statusLabel(evStatus(ev))) + '</p></div>' +
'<button class="btn btn-ghost btn-pill btn-small" type="button" data-leave-waitlist="' + esc(ev.id) +
'">' + esc(stringOr("waitlistLeave", "مغادرة قائمة الانتظار", "Leave waitlist")) + "</button></article>";
}).join("")
: '<p class="profile-empty">' + esc(stringOr("waitlistEmpty",
"لست في قائمة انتظار أي فعالية.", "You are not waitlisted for any event.")) + "</p>";
wlPanel.querySelectorAll("[data-leave-waitlist]").forEach(function (btn) {
btn.addEventListener("click", function () {
delete waitlist[btn.getAttribute("data-leave-waitlist")];
store("spts-waitlist", waitlist); renderSavedOpps();
});
});
}
}
function renderSocial() {
var footer = $(".site-footer"); if (!footer || !Array.isArray(DATA.social)) return;
var nav = footer.querySelector("#socialLinks, [data-social-links]");
if (!nav) {
var host = footer.querySelector(".footer-contact") || footer.querySelector(".footer-brand");
if (!host) return;
nav = document.createElement("nav");
nav.className = "social-links"; nav.id = "socialLinks";
host.appendChild(nav);
}
$$(".site-footer [data-social-links]").forEach(function (extra) {
if (extra !== nav) extra.remove();
});
nav.setAttribute("data-social-links", "");
nav.setAttribute("aria-label", stringOr("socialTitle", "تابع التجمع", "Follow SPTS"));
var footerTop = footer.querySelector(".footer-top");
if (footerTop && footerTop.contains(nav)) {
nav.classList.add("container");
nav.style.marginBottom = "30px";
footer.insertBefore(nav, footerTop.nextSibling);
}
nav.innerHTML = '<span class="social-title">' +
esc(stringOr("socialTitle", "تابع التجمع", "Follow SPTS")) + "</span>" +
DATA.social.map(function (item) {
var label = firstLoc(item, ["label", "name"]) || item.id || "";
var desc = firstLoc(item, ["desc", "description"]);
var url = item.url || item.href || "#";
var external = /^https?:/.test(url);
var handle = item.handle && /[@A-Za-z]/.test(item.handle) ? item.handle : "";
if (item.status === "soon" || !item.url) {
return '<span class="social-link is-disabled" aria-disabled="true"' +
' style="flex:1 1 170px;flex-direction:column;align-items:flex-start;gap:2px;border-radius:16px;text-align:start;padding:10px 16px;opacity:.75">' +
"<span>" + esc(label) + "</span>" +
(desc ? '<small class="social-desc" style="opacity:.82;font-weight:600;line-height:1.55">' + esc(desc) + "</small>" : "") + "</span>";
}
return '<a class="social-link" href="' + esc(url) + '"' +
(external ? ' target="_blank" rel="noopener"' : "") +
' style="flex:1 1 170px;flex-direction:column;align-items:flex-start;gap:2px;' +
'border-radius:16px;text-align:start;padding:10px 16px"' +
' aria-label="' + esc(label + (handle ? " — " + handle : "") +
(desc ? ". " + desc : "")) + '">' +
"<span>" + esc(label) +
(handle ? ' <small dir="ltr">' + esc(handle) + "</small>" : "") + "</span>" +
(desc ? '<small class="social-desc" style="direction:inherit;opacity:.82;' +
'font-weight:600;line-height:1.55">' + esc(desc) + "</small>" : "") + "</a>";
}).join("") +
'<p class="social-note" style="flex-basis:100%;margin:6px 0 0;opacity:.85;' +
'font-size:.88rem;line-height:1.7;max-width:62ch">' +
esc(stringOr("socialNote",
"هذه قنوات التجمع الرسمية. لا نطلب مالاً ولا بيانات عضوية عبر الرسائل الخاصة أبداً.",
"These are the official SPTS channels. We never ask for money or membership data by private message.")) +
"</p>";
}
function renderVoices() {
if (lazyPending("voicesGrid")) return;
var data = Array.isArray(DATA.voices) ? DATA.voices
: Array.isArray(DATA.studentVoices) ? DATA.studentVoices : [];
var found = dynamicBoxes(
"#voicesGrid, #voicesList, #studentVoices, #voices, [data-voices]",
"#voicesSection, [data-voices-section], section#voices");
if (!found.boxes.length && !found.section) return;
hideDynamic(found, data.length > 0);
if (!data.length) return;
found.boxes.forEach(function (box) {
box.innerHTML = data.map(function (v) {
var name = firstLoc(v, ["name", "author"]);
var context = [firstLoc(v, ["uni", "university"]), firstLoc(v, ["year", "role"])]
.filter(Boolean).join(" · ");
return '<figure class="voice-card"><blockquote>' +
esc(firstLoc(v, ["quote", "body", "text"])) + "</blockquote>" +
(name || context ? "<figcaption>" +
(name ? "<strong>" + esc(name) + "</strong>" : "") +
(context ? "<span>" + esc(context) + "</span>" : "") +
"</figcaption>" : "") + "</figure>";
}).join("");
});
var firstBox = found.boxes[0];
if (firstBox && firstBox.parentNode) {
var note = $("#voicesNote");
if (!note) {
note = document.createElement("p");
note.id = "voicesNote"; note.className = "section-lead voices-note";
firstBox.parentNode.insertBefore(note, firstBox.nextSibling);
}
note.hidden = false;
note.textContent = stringOr("voicesNote",
"تُنشر أصوات الطلاب بإذن أصحابها، وهي تجارب شخصية لا وعود بنتائج.",
"Student voices are published with their owners' permission and are personal experiences, not promises of results.");
}
if (firstBox) ensureRailDots(firstBox);
}
function renderImpact() {
if (lazyPending("impactStrip")) return;
var data = Array.isArray(DATA.impact) ? DATA.impact
: Array.isArray(DATA.impactStats) ? DATA.impactStats : [];
var found = dynamicBoxes(
"#impactGrid, #impactStats, #impactList, #impact, [data-impact]",
"#impactStrip, #impactSection, [data-impact-section], section#impact");
if (!found.boxes.length && !found.section) return;
hideDynamic(found, data.length > 0);
if (!data.length) return;
found.boxes.forEach(function (box) {
box.innerHTML = data.map(function (item) {
var value = firstLoc(item, ["value", "number", "stat", "count"]);
var label = firstLoc(item, ["label", "title", "name"]);
var body = firstLoc(item, ["body", "desc", "description", "note"]);
return '<article class="impact-item impact-card">' +
(value ? "<strong>" + esc(value) + "</strong>" : "") +
(label ? "<span>" + esc(label) + "</span>" : "") +
(body ? "<p>" + esc(body) + "</p>" : "") + "</article>";
}).join("");
});
}
function renderNews() {
var home = $("#homeNews"), grid = $("#newsGrid");
if (!home && !grid) return;
var row = function (n) {
return '<article class="ledger-row news-row"><time class="ledger-date">' + esc(L(n, "date")) + '</time><div class="ledger-main">' +
"<h3>" + esc(L(n, "title")) + "</h3><p>" + esc(L(n, "body")) + "</p>" +
'<button type="button" class="text-link" data-article="' + n.id + '"><span>' + esc(t("readArticle")) + '</span><span class="arrow" aria-hidden="true">←</span></button></div></article>';
};
var sorted = DATA.news.slice().sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
if (home && !lazyPending("homeNews")) home.innerHTML = sorted.slice(0, 3).map(row).join("");
if (grid) grid.innerHTML = sorted.map(row).join("");
$$("[data-article]").forEach(function (btn) { btn.addEventListener("click", function () {
var item = DATA.news.filter(function (n) { return n.id === btn.getAttribute("data-article"); })[0];
if (!item) return;
if ($("#articleView")) renderArticle("news", item); else location.href = withLang("news.html?article=" + encodeURIComponent(item.id));
}); });
var empty = $("#newsEmpty"); if (empty) empty.hidden = DATA.news.length > 0;
}
function renderDocs() {
var boxes = $$("#docsRows, #documentsGrid, #documentsList, [data-documents]");
if (!boxes.length) return;
var docs = DATA.documents || [];
boxes.forEach(function (box, boxIdx) {
box.innerHTML = docs.map(function (d) {
var version = loc(d, "version"), date = loc(d, "date");
var stamp = version && date && version !== date ? version + " · " + date
: version || date;
var idAttr = boxIdx === 0 ? "doc-" + (d.id || "") : "doc-" + (d.id || "") + "-" + boxIdx;
return '<details class="doc-item" id="' + esc(idAttr) + '"><summary><span><strong>' +
esc(L(d, "title")) + '</strong>' +
(stamp ? '<small class="doc-version">' + esc(stamp) + "</small>" : "") +
'</span><span class="faq-plus" aria-hidden="true">+</span></summary>' +
((lang === "ar" ? d.contentAr : d.contentEn) || []).map(function (par) { return "<p>" + esc(par) + "</p>"; }).join("") +
'<p class="doc-actions"><button class="btn btn-ghost btn-pill btn-small doc-print-btn" type="button" data-print-doc="' +
esc(d.id || "") + '" data-doc-print>' +
esc(stringOr("docsPrintOne", "اطبع هذه الوثيقة / حفظ PDF",
"Print this document / save PDF")) + "</button>" +
'<button class="btn btn-ghost btn-pill btn-small doc-print-btn" type="button" data-download-doc="' +
esc(d.id || "") + '" data-doc-download>' +
esc(stringOr("docsDownloadPdf", "تنزيل PDF", "Download PDF")) +
"</button></p></details>";
}).join("");
});
var empty = $("#docsEmpty"); if (empty) empty.hidden = docs.length > 0;
}
function printOneDoc(btn) {
var item = btn.closest(".doc-item") ||
document.querySelector(".doc-item[open]") ||
document.querySelector(".doc-item");
if (!item) return;
if (!$("#sptsPrintDocStyle")) {
var style = document.createElement("style");
style.id = "sptsPrintDocStyle";
style.textContent = "@media print{" +
"body.printing-one-doc .site-header,body.printing-one-doc .site-footer," +
"body.printing-one-doc .back-top,body.printing-one-doc .page-hero," +
"body.printing-one-doc .doc-print-btn,body.printing-one-doc #docsPrintBtn" +
"{display:none!important}" +
"body.printing-one-doc .doc-item:not([data-print-target]){display:none!important}" +
"body.printing-one-doc #newsBrowse>*:not(#docsRows):not(#documentsGrid)" +
":not(#documentsList){display:none!important}}";
document.head.appendChild(style);
}
item.open = true;
item.setAttribute("data-print-target", "1");
document.body.classList.add("printing-one-doc");
var cleanup = function () {
document.body.classList.remove("printing-one-doc");
item.removeAttribute("data-print-target");
window.removeEventListener("afterprint", cleanup);
};
window.addEventListener("afterprint", cleanup);
window.print();
setTimeout(cleanup, 1500);
}
document.addEventListener("click", function (e) {
var btn = e.target.closest &&
e.target.closest("[data-print-doc], [data-download-doc], [data-doc-print], [data-doc-download]");
if (btn) printOneDoc(btn);
});
function renderUniversities() {
var grid = $("#uniGrid"); if (!grid) return;
var q = norm(($("#dirSearch") && $("#dirSearch").value) || "");
var rows = (DATA.universities || []).filter(function (u) {
var hay = u.nameAr + " " + u.nameEn + " " + u.regionAr + " " + u.regionEn + " " + u.ambassadorAr + " " + u.ambassadorEn;
return matchesAllWords(hay, q);
});
if (q && q.split(" ").length > 1) {
var exact = rows.filter(function (u) {
return norm(u.nameAr).indexOf(q) === 0 || norm(u.nameEn).indexOf(q) === 0;
});
if (exact.length) rows = exact;
}
grid.innerHTML = rows.map(function (u) {
var subject = encodeURIComponent(lang === "ar"
? "سفير " + L(u, "name") + " — " + L(u, "ambassador")
: L(u, "name") + " ambassador — " + L(u, "ambassador"));
var body = encodeURIComponent(lang === "ar"
? "مرحباً " + L(u, "ambassador") + "،\nأنا طالب/ة علاج طبيعي في " + L(u, "name") + "، وأتواصل بخصوص:\n"
: "Hello " + L(u, "ambassador") + ",\nI am a physical therapy student at " + L(u, "name") + ", writing about:\n");
var label = stringOr("contactAmbassadorUni", "راسل سفير الجامعة", "Email the university ambassador");
return '<article class="ledger-row uni-row"><span class="ledger-region">' + esc(L(u, "region")) +
'</span><div class="ledger-main"><h3>' + esc(L(u, "name")) + '</h3><p class="uni-amb">' + esc(L(u, "ambassador")) +
"</p><p>" + esc(L(u, "note")) + '</p><a class="text-link" href="mailto:spts.sudan@gmail.com?subject=' + subject +
"&body=" + body + '" aria-label="' + esc(label + ": " + L(u, "name") + " — " + L(u, "ambassador")) +
'"><span>' + esc(label) + '</span><span class="arrow" aria-hidden="true">←</span></a></div></article>';
}).join("");
var empty = $("#dirEmpty"); if (empty) empty.hidden = rows.length > 0;
}
var dirSearch = $("#dirSearch");
if (dirSearch) {
if (params.get("q")) dirSearch.value = params.get("q");
dirSearch.addEventListener("input", renderUniversities);
}
function initials(name) {
var parts = String(name || "").trim().split(/\s+/);
return parts[0] ? parts[0][0] : "S";
}
function renderTeam() {
var grid = $("#teamGrid"); if (!grid) return;
grid.innerHTML = DATA.team.map(function (m) {
return '<article class="team-card reveal in"><span class="team-avatar" aria-hidden="true">' +
esc(initials(L(m, "name"))) + "</span><h3>" + esc(L(m, "name")) + '</h3>' +
'<p class="team-role">' + esc(L(m, "role")) + '</p><p class="team-uni">' + esc(L(m, "uni")) + (m.termAr ? ' · <bdi>' + esc(L(m, "term")) + "</bdi>" : "") + '</p><p class="team-bio">' + esc(L(m, "bio")) + "</p></article>";
}).join("");
}
var accountIcon = null;
function renderAccountBtn() {
var btn = $("#accountBtn"); if (!btn) return;
if (accountIcon === null) accountIcon = btn.innerHTML;
var idn = memberIdentity();
if (idn && member.application) {
btn.textContent = initials(idn.name); btn.classList.add("signed");
btn.title = idn.name; btn.href = withLang("profile.html");
} else if (idn) {
btn.innerHTML = accountIcon; btn.classList.add("signed");
btn.title = idn.name; btn.href = withLang("profile.html");
} else {
btn.innerHTML = accountIcon; btn.classList.remove("signed");
btn.removeAttribute("title"); btn.href = withLang("profile.html");
}
if (pageName() === "profile.html") btn.setAttribute("aria-current", "page");
else btn.removeAttribute("aria-current");
btn.setAttribute("aria-label", idn
? t("navProfile") + " — " + idn.name
: stringOr("accountLabel", "حسابي", "My account"));
}
function saveMember() { store("spts-member", member); }
function yearLabel(y) {
var base = t("year" + y);
if (String(y) === "6") return base;
if (lang === "ar") return base.indexOf("السنة") === 0 ? base : "السنة " + base;
return /year$/i.test(base) ? base : base + " year";
}
function fillCard() {
if (!member.application) return;
$("#cardName").textContent = member.application.name;
$("#cardUni").textContent = member.application.university;
$("#cardYear").textContent = yearLabel(member.application.year);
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
$("#reviewBox").hidden = !signed || member.status !== "review";
$("#cardBox").hidden = !signed || member.status !== "approved";
if (signed && member.application) {
$("#appRefValue").textContent = member.application.ref;
fillCard();
}
$$(".timeline li").forEach(function (li, i) {
var stage = member.status === "approved" ? 3 : member.status === "review" ? 2 : member.application ? 1 : 0;
li.classList.toggle("done", i < stage);
li.classList.toggle("current", i === stage - 1);
});
$$(".timeline:not(.profile-timeline)").forEach(function (el) {
el.hidden = !signed || !member.application;
});
var heroTitle = $(".page-hero h1"), heroLead = $(".page-hero-lead");
if (heroTitle) {
var st2 = userState();
if (st2 === "applicant") {
heroTitle.textContent = t("joinTitleApplicant");
if (heroLead) heroLead.textContent = t("joinBodyApplicant");
} else if (st2 === "member") {
heroTitle.textContent = t("joinTitleMember");
if (heroLead) heroLead.textContent = member.memberNo
? t("joinBodyMember") + " " +
stringOr("cardNumber", "رقم العضوية", "Member number") + ": " + member.memberNo
: t("joinBodyMember");
} else if (st2 === "account") {
heroTitle.textContent = t("ctaComplete");
if (heroLead) heroLead.textContent = stringOr("completeAppLead",
"حسابك جاهز. أكمل بياناتك في النموذج التالي ليراجعها فريق سفراء جامعتك.",
"Your account is ready. Complete your details in the form below for your university ambassador team to review.");
} else {
heroTitle.textContent = t("whyJoinTitle");
if (heroLead) heroLead.textContent = t("memberLead");
}
}
syncSalesPitch();
}
function setSignedIn(identity) {
member.signedIn = identity; saveMember(); renderMembership(); renderAccountBtn();
renderStateCTAs();
if (params.get("return") && userState() === "member") { location.href = withLang("programs.html?event=" + encodeURIComponent(params.get("return"))); return; }
if (params.get("return") && userState() === "applicant") { location.href = withLang("profile.html"); return; }
if (member.application || params.get("next") === "profile") { location.href = withLang("profile.html"); return; }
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
$("#signOutBtn").addEventListener("click", function () { signOutAndRefresh(); });
$("#appForm").noValidate = true;
$("#appForm").addEventListener("submit", function (e) {
e.preventDefault();
var err = $("#appError");
if (!member.signedIn) { err.textContent = t("needSignin"); err.hidden = false; return; }
var name = $("#fName").value.trim(), uni = $("#fUni").value, phone = normalizePhone($("#fPhone").value);
if (phone && !checkPhoneField($("#fPhone"), err)) return;
if (!name || !uni || !$("#fYear").value || !phone || !$("#fConsent").checked) {
err.textContent = t("formIncomplete"); err.hidden = false;
var firstBad = ["#fName", "#fUni", "#fYear", "#fPhone", "#fConsent"]
.map(function (sel) { return $(sel); })
.filter(function (el) {
return el && (el.type === "checkbox" ? !el.checked : !el.value);
})[0];
if (firstBad) { firstBad.focus(); if (firstBad.reportValidity) firstBad.reportValidity(); }
return;
}
err.hidden = true;
member.application = { name: name, university: uni, year: $("#fYear").value, phone: phone,
ref: "SPTS-APP-" + Math.random().toString(36).slice(2, 8).toUpperCase() };
member.status = "review";
saveMember(); renderMembership(); renderAccountBtn(); renderStateCTAs();
location.href = withLang(params.get("return")
? "programs.html?event=" + encodeURIComponent(params.get("return"))
: "profile.html");
});
$("#approveBtn").addEventListener("click", function () {
var btn = this;
btn.disabled = true;
setTimeout(function () {
member.status = "approved";
member.memberNo = member.memberNo || "SPTS-000001";
saveMember(); renderMembership(); renderElectionsAccess();
btn.disabled = false;
location.href = withLang("profile.html");
}, 900);
});
}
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
function renderApplyForm() {
var form = $("#applyForm"); if (!form) return;
var st = userState(), gate = $("#applyGate");
var committeeSel = $("#applyCommittee");
if (committeeSel && Array.isArray(DATA.committees) && DATA.committees.length) {
var curCommittee = committeeSel.value;
committeeSel.innerHTML = '<option value="general">' +
esc(stringOr("applyCommitteeGeneral", "أي مجال يحتاجه التجمع", "Wherever SPTS needs me")) + "</option>" +
DATA.committees.map(function (c) {
return '<option value="' + esc(c.id) + '">' + esc(firstLoc(c, ["name"])) +
(c.seatsOpen ? " (" + c.seatsOpen + " " +
esc(stringOr("applySeatsOpen", "مقعداً مفتوحاً", "open seats")) + ")" : "") + "</option>";
}).join("");
if (curCommittee) committeeSel.value = curCommittee;
if (!committeeSel.value) committeeSel.value = "general";
}
var list = $("#applyUniList");
if (list && DATA.universityNames)
list.innerHTML = DATA.universityNames.map(function (u) {
return '<option value="' + esc(lang === "ar" ? u.ar : u.en) + '"></option>';
}).join("");
if (member.application) {
if ($("#applyName") && !$("#applyName").value) $("#applyName").value = member.application.name || "";
if ($("#applyUni") && !$("#applyUni").value) $("#applyUni").value = member.application.university || "";
if ($("#applyYear") && member.application.year) $("#applyYear").value = member.application.year;
}
if ($("#applyEmail") && member.signedIn && !$("#applyEmail").value)
$("#applyEmail").value = member.signedIn;
var allowed = st === "member";
$$('[data-i18n="applyMemberOnly"]').forEach(function (el) {
el.textContent = st === "member"
? stringOr("applyMemberReady",
"أنت عضو معتمد — بياناتك جاهزة في النموذج، اختر الدور وأرسل طلبك وسيتواصل معك الفريق بالبريد.",
"You are an approved member — your details are ready in the form. Choose a role, send your application, and the team will email you.")
: st === "applicant"
? stringOr("applyApplicantWait",
"طلب عضويتك قيد المراجعة. تُفتح طلبات اللجان والتطوع بعد اعتماد العضوية، وسنعلمك بالبريد.",
"Your membership application is under review. Committee and volunteer applications open once it is approved; we will email you.")
: st === "account"
? stringOr("applyAccountFirst",
"أكمل طلب عضويتك أولاً، وبعد اعتماده يظهر نموذج اللجان والتطوع ببياناتك جاهزة.",
"Complete your membership application first; once approved, the committee and volunteer form appears with your details ready.")
: t("applyMemberOnly");
});
if (gate) {
gate.removeAttribute("data-i18n");
gate.hidden = allowed;
if (!allowed) gate.textContent = st === "applicant"
? t("joinBodyApplicant")
: st === "account" ? t("completeAppToRegister") + "."
: stringOr("applySignInFirst",
"سجّل دخولك أولاً، ثم يظهر نموذج الطلب ببيانات عضويتك جاهزة.",
"Sign in first, then the application form appears with your membership details ready.");
}
var gateCta = $("#applyGateCta");
if (!gateCta && gate) {
gateCta = document.createElement("a");
gateCta.id = "applyGateCta";
gateCta.className = "btn btn-primary btn-pill btn-block";
gate.parentNode.insertBefore(gateCta, gate.nextSibling);
}
if (gateCta) {
gateCta.hidden = allowed;
gateCta.href = withLang(st === "applicant" ? "profile.html" : "membership.html");
gateCta.textContent = st === "applicant" ? t("ctaStatus")
: st === "account" ? t("ctaComplete") : t("utilitySignIn");
}
var submitted = !!($("#applyDone") && !$("#applyDone").hidden);
Array.prototype.slice.call(form.children).forEach(function (child) {
if (child === gate || child === gateCta || child.tagName === "H3" ||
child.id === "applyDone" || child.id === "applyError") return;
child.hidden = !allowed;
});
var wrap = $("#applyFormWrap"); if (wrap) wrap.hidden = !allowed;
form.querySelectorAll("label").forEach(function (label) { label.hidden = !allowed; });
form.querySelectorAll("input,select,textarea,button").forEach(function (el) {
el.disabled = !allowed || submitted;
});
form.classList.toggle("gated", !allowed);
}
var applyForm = $("#applyForm");
if (applyForm) applyForm.addEventListener("submit", function (e) {
e.preventDefault();
var err = $("#applyError"), done = $("#applyDone");
var valid = userState() === "member" &&
$("#applyName").value.trim() && $("#applyEmail").value.trim() &&
$("#applyUni").value.trim() && $("#applyYear").value &&
$("#applyRole").value && $("#applyMsg").value.trim() &&
$("#applyConsent").checked;
if (!valid) {
if (err) err.hidden = false; if (done) done.hidden = true;
if (userState() === "member") {
var firstBadApply = ["#applyName", "#applyEmail", "#applyUni", "#applyYear",
"#applyRole", "#applyMsg", "#applyConsent"]
.map(function (sel) { return $(sel); })
.filter(function (el) {
return el && (el.type === "checkbox" ? !el.checked : !String(el.value || "").trim());
})[0];
if (firstBadApply) {
firstBadApply.focus();
if (firstBadApply.reportValidity) firstBadApply.reportValidity();
}
}
return;
}
if (err) err.hidden = true;
store("spts-role-application", {
name: $("#applyName").value.trim(), email: $("#applyEmail").value.trim(),
university: $("#applyUni").value.trim(), year: $("#applyYear").value,
role: $("#applyRole").value,
committee: $("#applyCommittee") ? $("#applyCommittee").value : "",
message: $("#applyMsg").value.trim(),
hours: $("#applyHours") ? $("#applyHours").value : "",
memberNo: member.memberNo || ""
});
if (done) {
done.hidden = false;
if (!hasString("applyDone"))
done.textContent = stringOr("applySuccessBody",
"تم استلام طلبك. سيتواصل معك الفريق بالبريد بعد مراجعته.",
"Your application was received. The team will email you after review.");
}
this.querySelectorAll("input,select,textarea,button").forEach(function (el) { el.disabled = true; });
});
var newsletterForm = $("#newsletterForm");
if (newsletterForm) newsletterForm.addEventListener("submit", function (e) {
e.preventDefault();
var email = $("#newsletterEmail") ? $("#newsletterEmail").value.trim() : "";
var done = $("#newsletterDone"), err = $("#newsletterError");
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
if (err) { err.hidden = false;
if (!hasString("newsletterError"))
err.textContent = lang === "ar" ? "أدخل بريداً إلكترونياً صحيحاً." : "Enter a valid email address."; }
if (done) done.hidden = true;
return;
}
if (err) err.hidden = true;
store("spts-newsletter", { email: email });
if (done) { done.hidden = false; done.textContent = stringOr("nlSuccess",
"تم الاشتراك. أهلاً بك في نشرة التجمع.", "Subscribed. Welcome to the SPTS newsletter."); }
this.querySelectorAll("input,button").forEach(function (el) { el.disabled = true; });
});
function renderElectionsPreview() {
var host = $(".elections-section .container") || $(".elections-section");
if (!host) return;
var live = (DATA.electionCandidates || DATA.candidates || []).length ||
(DATA.openNominations || DATA.nominations || []).length;
var box = $("#electionsPreview");
if ($("#electionMechanismPreview")) return;
if (live) { if (box) box.remove(); return; }
if (!box) {
box = document.createElement("div");
box.id = "electionsPreview";
box.className = "election-panel elections-preview reveal in";
var anchor = $("#resultsArchiveSection") || $("#electionsDataSections");
if (anchor && anchor.parentNode === host) host.insertBefore(box, anchor);
else host.appendChild(box);
}
var step = function (n, titleKey, arT, enT, bodyKey, arB, enB) {
return "<li><span>" + n + "</span><div><h3>" +
esc(stringOr(titleKey, arT, enT)) + "</h3><p>" +
esc(stringOr(bodyKey, arB, enB)) + "</p></div></li>";
};
var opt = function (ar, en) {
return '<label style="display:flex;gap:10px;align-items:center;padding:10px 0">' +
'<input type="radio" name="sampleBallot" disabled> ' +
esc(lang === "ar" ? ar : en) + "</label>";
};
box.innerHTML =
'<span class="status-label neutral">' + esc(stringOr("electionsPreviewTag",
"معاينة توضيحية", "Illustrative preview")) + "</span>" +
"<h2>" + esc(stringOr("electionsPreviewTitle",
"كيف ستجري الانتخابات؟", "How an election will run")) + "</h2>" +
"<p>" + esc(stringOr("electionsPreviewNote",
"لا انتخابات مفتوحة الآن. هذه معاينة للآلية فقط: لا يُحتسب أي اختيار هنا، وتظهر المناصب والمواعيد الحقيقية في هذه الصفحة عند إعلان دورة جديدة.",
"No election is open now. This previews the mechanism only: nothing chosen here is counted, and real positions and dates will appear on this page when a cycle is announced.")) + "</p>" +
'<ol class="steps elections-preview-steps">' +
step(1, "electionsNominationTitle", "الترشح", "Candidacy",
"electionsNominationBody",
"يقدّم العضو المعتمد ترشحه لمنصب واحد مع تعريف قصير وخطته.",
"An approved member stands for one position with a short introduction and plan.") +
step(2, "electionsEligibilityTitle", "أهلية المرشح", "Candidate eligibility",
"electionsEligibilityBody",
"تراجع لجنة الانتخابات أهلية المرشحين وتُنشر القائمة النهائية قبل التصويت بوقت كافٍ.",
"The elections committee checks eligibility and the final list is published well before voting.") +
step(3, "electionsBallotTitle", "الاقتراع السري", "Secret ballot",
"electionsBallotBody",
"لكل عضو معتمد صوت واحد باقتراع سري، دون ربط هويته باختياره ودون تكرار.",
"Each approved member has one secret vote, never linked to their identity and never repeatable.") +
step(4, "electionsAppealTitle", "الاعتراض والأرشيف", "Appeals and archive",
"electionsAppealBody",
"يحق الاعتراض كتابة خلال 7 أيام من إعلان النتيجة، ثم تُحفظ النتيجة في الأرشيف.",
"Appeals may be sent in writing within 7 days of the result, which is then kept in the archive.") +
"</ol>" +
'<fieldset disabled aria-disabled="true" style="border:1px solid var(--border,#d8dee6);border-radius:16px;padding:16px 20px;margin-top:18px">' +
"<legend>" + esc(stringOr("electionsSampleBallot",
"نموذج ورقة اقتراع — تجريبي ومغلق", "Sample ballot — preview, closed")) + "</legend>" +
"<p>" + esc(stringOr("electionsSampleBallotQ",
"اختر مرشحاً واحداً للمنصب (مثال فقط):",
"Choose one candidate for the position (example only):")) + "</p>" +
opt("مرشح/ة أ — مثال", "Candidate A — example") +
opt("مرشح/ة ب — مثال", "Candidate B — example") +
opt("امتناع", "Abstain") +
'<button class="btn btn-primary btn-pill" type="button" disabled aria-disabled="true">' +
esc(stringOr("electionsVoteClosed", "التصويت مغلق", "Voting is closed")) +
"</button></fieldset>";
}
function renderElectionsAccess() {
renderElectionsPreview();
var box = $("#electionsAccess") || $("[data-elections-access]");
if (!box) return;
var st = userState(), approved = st === "member";
var body = approved ? t("electionsAccessMember")
: st === "applicant" ? t("statusReviewBody")
: st === "account" ? t("completeAppToRegister") + "."
: t("electionsAccessGuest");
box.innerHTML = '<span class="status-label ' + (approved ? "approved" : "neutral") + '">' +
esc(t("electionsAccessTitle")) + "</span><p>" + esc(body) + "</p>" +
(approved ? "" : '<a class="btn btn-primary btn-pill" href="' + primaryCTA().href + '">' + esc(primaryCTA().label) + "</a>");
}
function renderElectionsLists() {
var sections = [
{ grid: "#candidatesGrid, [data-elections-candidates]", empty: "#candidatesEmpty, [data-elections-candidates-empty]",
emptyKey: "electionsCandidatesEmpty",
emptyAr: "لا مرشحين معلنين حالياً.", emptyEn: "No candidates announced yet.",
data: DATA.electionCandidates || DATA.candidates,
row: function (c) {
return '<article class="candidate-card"><h3>' + esc(firstLoc(c, ["name"])) + "</h3>" +
'<p class="ledger-meta">' + esc([firstLoc(c, ["position", "role"]),
firstLoc(c, ["uni", "university"])].filter(Boolean).join(" · ")) + "</p>" +
(firstLoc(c, ["plan", "body", "bio"]) ? "<p>" + esc(firstLoc(c, ["plan", "body", "bio"])) + "</p>" : "") +
"</article>";
} },
{ grid: "#resultsArchive, [data-elections-results]", empty: "#resultsArchiveEmpty, [data-elections-results-empty]",
emptyKey: "electionsResultsArchiveEmpty",
emptyAr: "لا نتائج سابقة في الأرشيف.", emptyEn: "No past results in the archive.",
data: DATA.electionsArchive || DATA.resultsArchive || DATA.electionResults,
row: function (r) {
return '<article class="archive-row"><h3>' + esc(firstLoc(r, ["title", "name", "date"])) + "</h3>" +
(firstLoc(r, ["body", "summary"]) ? "<p>" + esc(firstLoc(r, ["body", "summary"])) + "</p>" : "") +
"</article>";
} },
{ grid: "#nominationGrid, [data-elections-nominations]", empty: "#nominationEmpty, [data-elections-nominations-empty]",
emptyKey: "electionsNominationEmpty",
emptyAr: "باب الترشح مغلق حالياً.", emptyEn: "Nominations are currently closed.",
data: DATA.openNominations || DATA.nominations,
row: function (n) {
return '<article class="nomination-row"><h3>' + esc(firstLoc(n, ["position", "title", "name"])) + "</h3>" +
(firstLoc(n, ["body", "desc"]) ? "<p>" + esc(firstLoc(n, ["body", "desc"])) + "</p>" : "") +
"</article>";
} }
];
sections.forEach(function (s) {
var grid = $(s.grid), empty = $(s.empty);
if (!grid && !empty) return;
var rows = Array.isArray(s.data) ? s.data : [];
if (!grid && rows.length && empty && empty.parentNode) {
grid = document.createElement("div");
empty.parentNode.insertBefore(grid, empty);
}
if (!empty && !rows.length && grid && grid.parentNode) {
empty = document.createElement("p");
empty.className = "empty-state";
grid.parentNode.insertBefore(empty, grid.nextSibling);
}
if (grid) { grid.innerHTML = rows.map(s.row).join(""); grid.hidden = !rows.length; }
if (empty) {
empty.hidden = rows.length > 0;
if (!rows.length && !empty.textContent.trim())
empty.textContent = stringOr(s.emptyKey, s.emptyAr, s.emptyEn);
}
var host = grid || empty;
var details = host && host.closest("details");
if (details) {
var summary = details.querySelector("summary");
if (summary) {
var badge = summary.querySelector("[data-elections-count]");
if (!badge) {
badge = document.createElement("span");
badge.setAttribute("data-elections-count", "");
summary.appendChild(badge);
}
badge.textContent = rows.length ? " (" + rows.length + ")" : "";
}
}
});
}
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
document.addEventListener("click", function (e) {
var nav = $("#mainNav");
if (nav && nav.classList.contains("open") && !e.target.closest(".site-header")) setMenu(false);
var sug = $("#searchSuggest");
if (sug && !e.target.closest("#headerSearch"))
closeSuggest($("#headerSearchInput"), sug);
});
document.addEventListener("keydown", function (e) {
if (e.key !== "Escape") return;
setMenu(false); setSearchSheet(false);
closeSuggest($("#headerSearchInput"), $("#searchSuggest"));
});
var headerEl = $("#siteHeader");
if (headerEl) {
var onScroll = function () { headerEl.classList.toggle("scrolled", window.scrollY > 24); };
window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
}
function norm(x) {
return String(x || "").toLowerCase()
.replace(/[\u064B-\u0652\u0670]/g, "")
.replace(/[إأآا]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
.replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/ـ/g, "")
.replace(/[^a-z0-9\u0600-\u06FF]+/g, " ").trim()
.split(" ").map(function (w) {
return w.length > 4 && w.indexOf("ال") === 0 ? w.slice(2) : w;
}).join(" ");
}
function matchesAllWords(hayText, qNorm) {
if (!qNorm) return true;
var words = norm(hayText).split(" ");
return qNorm.split(" ").every(function (term) {
return words.some(function (w) {
return w === term || w.indexOf(term) === 0 ||
(term.length >= 5 && w.indexOf(term) !== -1);
});
});
}
var SYNONYMS = [
["فعاليه فعاليات ورشه ورش ورشات ملتقى ملتقيات مؤتمر محاضره لقاء جلسه event events workshop workshops forum conference lecture session", "events"],
["عضويه انضمام انضم تسجيل join membership apply register signup", "join"],
["جامعه جامعات university universities", "unis"],
["سفير سفراء ambassador ambassadors", "ambassadors"],
["انتخابات تصويت اقتراع مرشح vote voting election elections candidate", "elections"],
["اخبار news", "news"],
["وثائق لائحه لوائح ميثاق نظام داخلي documents bylaws charter", "documents"],
["موارد مكتبه دليل ادله بحث resources library guide guides research", "resources"],
["فرص فرصه امتياز منح منحه وظائف مهنه مهني opportunity opportunities internship internships grant grants career careers job jobs", "opportunities"],
["تدريب training placement placements", "training"],
["شراكه شراكات تواصل partnership partnerships contact", "partners"],
["ملفي حساب رقم عضويه profile account member number", "profile"],
["قياده فريق مكتب هيكل leadership team structure office", "about"],
["برامج مسارات programs programmes pathways", "programs"],
["اسئله شائعه مساعده faq help questions", "faq"],
["اصوات قصص تجارب voices stories testimonials", "voices"],
["اثر تأثير impact", "impact"]
];
var SEARCH_STOP = { "في": 1, "من": 1, "الي": 1, "علي": 1, "عن": 1, "ان": 1, "ما": 1,
"هو": 1, "هي": 1, "the": 1, "a": 1, "an": 1, "of": 1, "to": 1,
"in": 1, "for": 1, "and": 1, "or": 1 };
function expandQuery(q) {
var nq = norm(q);
var terms = nq.split(" ").filter(Boolean).filter(function (w) { return !SEARCH_STOP[w]; });
if (!terms.length) terms = nq.split(" ").filter(Boolean);
var extra = [];
SYNONYMS.forEach(function (pair) {
var words = pair[0].split(" ").map(norm);
if (terms.some(function (term) { return words.indexOf(term) !== -1; })) extra.push(pair[1]);
});
return { text: terms.join(" "), phrase: nq, terms: terms, tags: extra };
}
function termVariants(term) {
var set = [term];
SYNONYMS.forEach(function (pair) {
var words = pair[0].split(" ").map(norm);
if (words.indexOf(term) !== -1)
words.forEach(function (w) { if (set.indexOf(w) === -1) set.push(w); });
});
return set;
}
function stripMembershipBoilerplate(text) {
return String(text || "")
.replace(/مجاناً للأعضاء|مجانا للأعضاء|للأعضاء المعتمدين|الأعضاء المعتمدون|الأعضاء النشطون|طلبات العضوية/g, " ")
.replace(/free for members|approved members|active members|membership applications/gi, " ");
}
var searchIndexCache = null, searchIndexKey = "";
function searchIndex() {
var cacheKey = lang + "|" + userState() + "|" + (dataLoaded ? "data" : "nodata") +
"|" + (member.signedIn || "") + "|" +
Object.keys(registrations).sort().join(",");
if (searchIndexCache && searchIndexKey === cacheKey) return searchIndexCache;
searchIndexKey = cacheKey;
var built = buildSearchIndex();
searchIndexCache = built;
return built;
}
function buildSearchIndex() {
var st = userState(), cta = primaryCTA();
var items = [];
items.push({ group: "actions", label: cta.label, href: cta.href, canonical: true,
tags: ["join", "profile"], kw: "join membership عضويه انضمام profile ملفي status حاله apply طلب" });
if (st === "guest") items.push({ group: "actions", label: t("utilitySignIn"),
href: "membership.html?next=profile", canonical: true, tags: ["join", "profile"],
kw: "sign in login دخول تسجيل حساب" });
if (st === "member") items.push({ group: "actions", label: t("ctaMyEvents"),
href: "profile.html", canonical: true, tags: ["events", "profile"],
kw: "my events فعالياتي registered مسجله" });
if (member.signedIn) items.push({ group: "actions",
label: stringOr("profileSignOut", "تسجيل الخروج", "Sign out"), href: "profile.html",
canonical: true, tags: ["profile"], action: "signout", kw: "sign out logout خروج تسجيل الخروج" });
var pages = [
["navMembership", "membership.html", "membership join apply عضويه انضمام طلب تسجيل", ["membership","join"]],
["navAbout", "about.html", "about leadership team قياده فريق من نحن", ["about"]],
["navPrograms", "programs.html", "programs pathways برامج مسارات", ["programs"]],
["navEvents", "programs.html#events", "events workshop فعاليات ورشه ملتقى", ["events", "programs"]],
["navDirectory", "universities.html", "university ambassador جامعه سفير سفراء", ["unis", "ambassadors"]],
["navArchive", "news.html", "news documents bylaws اخبار وثائق لائحه", ["news", "documents"]],
["navResources", "resources.html", "resources library research guides موارد بحث ادله دليل", ["resources"]],
["navFaq", "faq.html", "faq help اسئله مساعده", ["faq"]],
["navPartners", "partnerships.html", "partnership contact شراكات تواصل", ["partners"]],
["navElections", "elections.html", "election vote انتخابات تصويت", ["elections"]],
["navContact", "contact.html", "contact report message whatsapp email تواصل بلاغ رساله واتساب بريد", ["contact"]]
];
if (st !== "guest")
pages.push(["navProfile", "profile.html",
"profile account member number ملفي رقم عضويه حساب", ["profile"]]);
pages.forEach(function (x) {
items.push({ group: "pages", label: t(x[0]), href: x[1], kw: x[2],
tags: x[3], canonical: true });
});
items.push({ group: "opportunities",
label: stringOr("navOpportunities", "الفرص", "Opportunities"),
sub: stringOr("opportunitiesSub", "تدريب وامتياز ومنح ومسارات مهنية",
"Training, internship, grants and career paths"),
href: "opportunities.html", canonical: true, tags: ["opportunities", "training"],
kw: "فرص فرصه تدريب امتياز منح وظائف مهني opportunities internship grants career training" });
(DATA.events || []).forEach(function (ev) {
items.push({ group: "events", label: L(ev, "title"),
sub: L(ev, "when") + " · " + L(ev, "location") + " · " + statusLabel(evStatus(ev)),
body: stripMembershipBoilerplate(L(ev, "body")), href: "programs.html?event=" + ev.id,
tags: ["events"].concat(ev.cat === "development" ? ["opportunities", "training"] : []),
kw: stripMembershipBoilerplate(ev.titleAr + " " + ev.titleEn + " " + ev.bodyAr + " " + ev.bodyEn + " " +
ev.locationAr + " " + ev.locationEn + " " + ev.formatAr + " " + ev.formatEn + " " +
ev.audienceAr + " " + ev.audienceEn + " " + ev.hostAr + " " + ev.hostEn + " " +
t(CAT_KEYS[ev.cat])),
past: evStatus(ev) === "past", open: evStatus(ev) === "open" });
});
(DATA.universities || []).forEach(function (u) {
items.push({ group: "unis", label: L(u, "name"),
sub: L(u, "ambassador") + " · " + L(u, "region"),
body: L(u, "note"), href: "universities.html?q=" + encodeURIComponent(L(u, "name")),
tags: ["unis", "ambassadors"],
kw: u.nameAr + " " + u.nameEn + " " + u.regionAr + " " + u.regionEn + " " +
u.ambassadorAr + " " + u.ambassadorEn + " " +
stripMembershipBoilerplate(u.noteAr + " " + u.noteEn) +
" سفير سفراء جامعه جامعات ambassador ambassadors university universities" });
});
(DATA.news || []).forEach(function (n) {
items.push({ group: "news", label: L(n, "title"), sub: L(n, "date"), body: L(n, "body"),
href: "news.html?article=" + n.id, tags: ["news"],
kw: n.titleAr + " " + n.titleEn + " " + n.bodyAr + " " + n.bodyEn + " اخبار news" });
});
(DATA.documents || []).forEach(function (d) {
items.push({ group: "news", label: L(d, "title"), sub: L(d, "date"),
body: ((lang === "ar" ? d.contentAr : d.contentEn) || [])[0] || "",
href: "news.html?doc=" + d.id, tags: ["documents", "news"],
kw: d.titleAr + " " + d.titleEn + " وثائق لوائح لائحه نظام داخلي ميثاق documents bylaws charter" });
});
(DATA.resources || []).forEach(function (r) {
items.push({ group: "news", label: L(r, "title"), sub: L(r, "tag"), body: L(r, "body"),
href: "resources.html?guide=" + r.id, tags: ["resources"],
kw: r.titleAr + " " + r.titleEn + " " + r.bodyAr + " " + r.bodyEn + " موارد دليل ادله resources guide" });
});
(Array.isArray(DATA.opportunities) ? DATA.opportunities : []).forEach(function (o) {
items.push({ group: "opportunities", label: firstLoc(o, ["title", "name"]),
sub: [firstLoc(o, ["org", "host", "provider"]), deadlineText(o)].filter(Boolean).join(" · "),
body: firstLoc(o, ["body", "desc", "description", "summary"]),
href: opportunityHref(o), tags: ["opportunities", "training"],
kw: [o.titleAr, o.titleEn, o.bodyAr, o.bodyEn, o.orgAr, o.orgEn,
"فرص فرصه تدريب امتياز منح opportunities internship grants career"].join(" ") });
});
(Array.isArray(DATA.voices) ? DATA.voices : []).forEach(function (v) {
items.push({ group: "news", label: firstLoc(v, ["name", "author"]) ||
stringOr("voicesTitle", "أصوات الطلاب", "Student voices"),
sub: firstLoc(v, ["uni", "university"]), body: firstLoc(v, ["quote", "body", "text"]),
href: "index.html#voicesSection", tags: ["voices"],
kw: [v.nameAr, v.nameEn, v.quoteAr, v.quoteEn, "اصوات قصص voices stories"].join(" ") });
});
(DATA.committees || []).forEach(function (c) {
items.push({ group: "opportunities", label: firstLoc(c, ["name"]),
sub: c.seatsOpen ? c.seatsOpen + " " + stringOr("applySeatsOpen", "مقعداً مفتوحاً", "open seats") : "",
body: firstLoc(c, ["desc"]), href: "partnerships.html#applySection",
tags: ["opportunities"],
kind: "committee",
kw: [c.nameAr, c.nameEn, c.descAr, c.descEn, c.skillsAr, c.skillsEn,
"لجان لجنة تطوع committees committee volunteer"].join(" ") });
});
(DATA.faq || []).forEach(function (f) {
items.push({ group: "news", label: L(f, "q"), body: L(f, "a"), weight: -18, kind: "faq",
href: "faq.html", tags: ["faq"],
kw: f.qAr + " " + f.qEn + " " + f.aAr + " " + f.aEn + " اسئله مساعده faq help" });
});
return items;
}
function scoreItem(item, q) {
var label = norm(item.label), labelWords = label.split(" ");
var sub = norm(item.sub || ""), subWords = sub.split(" ");
var hay = norm(item.label + " " + (item.sub || "") + " " + (item.body || "") + " " + item.kw);
var hayWords = hay.split(" ");
var score = 0, matched = 0;
q.terms.forEach(function (term) {
var variants = termVariants(term).filter(function (v) { return v !== term; });
var inWords = function (words, v) { return words.indexOf(v) !== -1; };
if (inWords(labelWords, term)) { score += 70; matched++; }
else if (label.indexOf(term) !== -1) { score += 58; matched++; }
else if (inWords(subWords, term)) { score += 46; matched++; }
else if (inWords(hayWords, term)) { score += 44; matched++; }
else if (variants.some(function (v) { return inWords(labelWords, v); })) { score += 34; matched++; }
else if (variants.some(function (v) { return inWords(subWords, v); })) { score += 26; matched++; }
else if (variants.some(function (v) { return inWords(hayWords, v); })) { score += 16; matched++; }
else if (hay.indexOf(term) !== -1) { score += 12; matched++; }
else if (q.terms.length === 1 && item.canonical &&
(item.tags || []).some(function (tag) { return q.tags.indexOf(tag) !== -1; })) {
score += 30; matched++;
}
});
if (matched < q.terms.length) return -1;
if (score < 24) return -1;
if (q.tags.indexOf("join") !== -1 && !item.canonical && item.kind !== "faq" &&
item.group !== "actions") {
var labelHit = q.terms.some(function (term) {
return labelWords.indexOf(term) !== -1 || subWords.indexOf(term) !== -1;
});
if (!labelHit) return -1;
if (item.kind === "committee") score -= 30;
}
if (q.terms.length > 1 && label.indexOf(q.text) !== -1) score += 90;
else if (q.terms.length > 1 && hay.indexOf(q.text) !== -1) score += 35;
if (item.canonical && (item.tags || []).some(function (tag) { return q.tags.indexOf(tag) !== -1; }))
score += 12;
if (item.group === "actions") score += 8;
if (item.group === "events" && !item.past) score += 8;
if (item.open) score += 4;
if (item.past) score -= 30;
if (item.weight) score += item.weight;
item._matched = matched;
return score;
}
function snippetFor(item, q) {
var sources = [item.body, item.sub].filter(Boolean);
for (var s = 0; s < sources.length; s++) {
var clauses = String(sources[s]).split(/[.،؛;]\s+/);
for (var c = 0; c < clauses.length; c++) {
var clause = clauses[c].trim();
if (!clause) continue;
var merged = clause, mIdx = c, pIdx = c;
while (merged.length < 42 && pIdx > 0) {
pIdx--; merged = clauses[pIdx].trim() + "، " + merged;
}
while (merged.length < 42 && mIdx + 1 < clauses.length) {
mIdx++; merged += "، " + clauses[mIdx].trim();
}
clause = merged;
var words = norm(clause).split(" ");
var related = q.tags.indexOf("events") !== -1
? ["تدريب", "تدريبي", "عملي", "training", "practical"] : [];
var hit = q.terms.some(function (term) {
return termVariants(term).concat(related).some(function (v) {
return words.indexOf(v) !== -1;
});
});
if (hit && clause !== item.sub)
return clause.length > 150 ? clause.slice(0, 147).trim() + "…" : clause;
}
}
if (item.body) {
var parts = String(item.body).split(/[.،؛;]\s+/);
var first = (parts[0] || "").trim(), fi = 0;
while (first.length < 42 && fi + 1 < parts.length) { fi++; first += "، " + parts[fi].trim(); }
if (first) return first.length > 150 ? first.slice(0, 147).trim() + "…" : first;
}
return "";
}
function runSearch(qText) {
var q = expandQuery(qText);
if (!q.terms.length) { var none = []; none.total = 0; return none; }
var order = { actions: 0, opportunities: 1, events: 2, unis: 3, pages: 4, news: 5 };
var caps = { actions: 3, pages: 3, events: 5, unis: 3, news: 3, opportunities: 7 };
var ranked = searchIndex().map(function (item) { item._s = scoreItem(item, q); return item; })
.filter(function (i) { return i._s >= 24; });
if (q.phrase.split(" ").length > 1) {
var phrase = ranked.filter(function (i) {
var label = norm(i.label);
return label.indexOf(q.phrase) === 0 &&
label.split(" ").length <= q.phrase.split(" ").length + 1;
});
if (phrase.length) ranked = phrase;
}
ranked.sort(function (a, b) {
return (order[a.group] - order[b.group]) || (b._s - a._s);
});
var seen = {}, perGroup = {}, rows = [];
ranked.forEach(function (i) {
var k = norm(i.label) + "|" + i.href.split("#")[0];
if (seen[k]) return;
seen[k] = 1;
perGroup[i.group] = (perGroup[i.group] || 0) + 1;
if (perGroup[i.group] > caps[i.group] || rows.length >= 12) return;
i._snippet = snippetFor(i, q);
rows.push(i);
});
rows.total = rows.length;
return rows;
}
function highlight(label, qText) {
var q = expandQuery(qText), cands = q.terms.slice();
var textWords = norm(label).split(" ");
SYNONYMS.forEach(function (pair) {
if (q.tags.indexOf(pair[1]) !== -1)
pair[0].split(" ").forEach(function (w) {
var nw = norm(w);
if (textWords.indexOf(nw) !== -1) cands.push(nw);
});
});
cands = cands.filter(function (x, i, a) { return x.length > 1 && a.indexOf(x) === i; })
.sort(function (a, b) { return b.length - a.length; });
if (!cands.length) return esc(label);
var variant = { "ا": "[اأإآ]", "ه": "[هة]", "ي": "[يىئ]", "و": "[وؤ]" };
var pattern = cands.map(function (term) {
return "(?:ال)?" + term.split("").map(function (c) {
return variant[c] || c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}).join("");
}).join("|");
var re = new RegExp("(" + pattern + ")", "gi"), out = "", last = 0, m;
var text = String(label);
while ((m = re.exec(text)) !== null) {
if (!m[0]) { re.lastIndex++; continue; }
out += esc(text.slice(last, m.index)) + "<mark>" + esc(m[0]) + "</mark>";
last = m.index + m[0].length;
}
return out + esc(text.slice(last));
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
var GROUP_KEYS = { actions: "searchGroupActions", pages: "searchGroupPages",
events: "searchGroupEvents", unis: "searchGroupUnis",
news: "searchGroupNews", opportunities: "searchGroupOpportunities" };
function groupLabel(group) {
if (group === "opportunities")
return stringOr("searchGroupOpportunities", "الفرص", "Opportunities");
return t(GROUP_KEYS[group] || "searchGroupPages");
}
function setupCombobox(input, box) {
if (!input || !box) return;
input.setAttribute("role", "combobox");
input.setAttribute("aria-autocomplete", "list");
input.setAttribute("aria-haspopup", "listbox");
input.setAttribute("aria-controls", box.id);
if (!box.hidden) input.setAttribute("aria-expanded", "true");
else if (!input.hasAttribute("aria-expanded")) input.setAttribute("aria-expanded", "false");
box.setAttribute("role", "listbox");
box.setAttribute("aria-label", t("searchTitle"));
if (!box.dataset.liveId) {
var live = document.createElement("span");
live.className = "visually-hidden search-live";
live.setAttribute("aria-live", "polite");
live.id = box.id + "Live";
box.parentNode.insertBefore(live, box.nextSibling);
box.dataset.liveId = live.id;
}
}
function searchOptions(box) {
return Array.prototype.slice.call(box.querySelectorAll('[role="option"]'));
}
function setActiveOption(input, box, idx) {
var options = searchOptions(box);
if (!options.length) { input.removeAttribute("aria-activedescendant"); return -1; }
var next = ((idx % options.length) + options.length) % options.length;
options.forEach(function (opt, i) {
var on = i === next;
opt.classList.toggle("active", on);
opt.classList.toggle("is-active", on);
opt.setAttribute("aria-selected", String(on));
});
box.dataset.activeIndex = String(next);
input.setAttribute("aria-activedescendant", options[next].id);
if (options[next].scrollIntoView)
options[next].scrollIntoView({ block: "nearest" });
return next;
}
function clearActiveOption(input, box) {
box.dataset.activeIndex = "-1";
input.removeAttribute("aria-activedescendant");
searchOptions(box).forEach(function (opt) {
opt.classList.remove("active"); opt.classList.remove("is-active");
opt.setAttribute("aria-selected", "false");
});
}
function closeSuggest(input, box) {
if (!input || !box) return;
box.hidden = true;
box.innerHTML = "";
input.setAttribute("aria-expanded", "false");
clearActiveOption(input, box);
}
function announceSearch(box, text) {
var live = box.dataset.liveId && document.getElementById(box.dataset.liveId);
if (live) live.textContent = text;
}
function renderSearchResults(box, input) {
if (!dataLoaded && !dataLoadFailed) ensureData(function (ok) {
if (ok && box && !box.hidden) renderSearchResults(box, input);
});
setupCombobox(input, box);
["#searchSuggest", "#searchSheetSuggest"].forEach(function (sel) {
var other = $(sel);
if (other && other !== box && other.hidden) other.innerHTML = "";
});
var q = input.value.trim(), optionIndex = 0;
var seenHeadings = {};
function groupHtml(label, inner) {
var heading = seenHeadings[label] ? "" :
'<p class="search-group" aria-hidden="true">' + esc(label) + "</p>";
seenHeadings[label] = 1;
return '<div class="search-group-wrap" role="group" aria-label="' + esc(label) + '">' +
heading + inner + "</div>";
}
function recentHtml(values) {
return values.map(function (r) {
return '<button type="button" class="suggest-item" role="option" tabindex="-1" ' +
'aria-selected="false" id="' + box.id + "-option-" + (optionIndex++) +
'" data-recent="' + esc(r) + '"><span class="suggest-main"><strong>' + esc(r) +
"</strong></span></button>";
}).join("");
}
if (!q) {
var guestProfileLabels = userState() === "guest"
? [t("navProfile"), t("ctaProfile"), "ملفي الشخصي", "My profile"] : [];
var seenSuggest = {};
var cleanSuggest = function (values) {
return values.filter(function (v) {
var key = String(v || "").trim();
if (!key || seenSuggest[key] || guestProfileLabels.indexOf(key) !== -1)
return false;
seenSuggest[key] = 1;
return true;
});
};
var recent = cleanSuggest(recentSearches());
var popular = cleanSuggest([t("navEvents"), t("navDirectory"), primaryCTA().label,
stringOr("navOpportunities", "الفرص", "Opportunities"), t("navResources")]);
box.innerHTML =
(recent.length ? groupHtml(t("searchRecent"), recentHtml(recent)) : "") +
(popular.length ? groupHtml(t("searchPopular"), recentHtml(popular)) : "");
announceSearch(box, t("searchPopular"));
} else {
var rows = runSearch(q);
if (!rows.length) {
seenHeadings[t("searchNoResults")] = 1;
box.innerHTML = '<p class="suggest-empty" role="presentation">' +
esc(t("searchNoResults")) + "</p>" +
'<div class="search-group-wrap" role="group" aria-label="' +
esc(t("searchTry")) + '">' +
recentHtml([t("navEvents"), t("navDirectory"),
stringOr("navOpportunities", "الفرص", "Opportunities"),
t("navResources"), primaryCTA().label]
.filter(function (v, i, a) { return a.indexOf(v) === i; })) +
"</div>";
announceSearch(box, t("searchNoResults"));
} else {
var html = '<p class="search-count" role="presentation" aria-hidden="true" data-total="' +
rows.total + '">' + esc(countText(rows.total)) + "</p>";
var lastGroup = null, lastLabel = null, groupInner = "";
var flush = function () {
if (lastGroup !== null) html += groupHtml(lastLabel, groupInner);
groupInner = "";
};
rows.forEach(function (r) {
var label = groupLabel(r.group);
if (r.group !== lastGroup && label !== lastLabel) {
flush(); lastGroup = r.group; lastLabel = label;
} else if (lastGroup === null) { lastGroup = r.group; lastLabel = label; }
groupInner += '<a class="suggest-item" role="option" tabindex="-1" aria-selected="false" id="' +
box.id + "-option-" + (optionIndex++) + '" data-group="' + esc(r.group) +
'" data-score="' + r._s + '"' +
(r.action ? ' data-search-action="' + esc(r.action) + '"' : "") +
' href="' + esc(withLang(r.href)) + '"><span class="suggest-main"><strong>' +
highlight(r.label, q) + "</strong>" +
(r.sub ? '<small class="suggest-sub">' + highlight(r.sub, q) + "</small>" : "") +
(r._snippet ? '<small class="suggest-snippet">' + highlight(r._snippet, q) + "</small>" : "") +
'</span><span class="chev" aria-hidden="true">←</span></a>';
});
flush();
box.innerHTML = html;
announceSearch(box, countText(rows.total));
}
}
box.hidden = false;
input.setAttribute("aria-expanded", "true");
clearActiveOption(input, box);
box.querySelectorAll("[data-recent]").forEach(function (btn) {
btn.addEventListener("click", function () {
input.value = btn.getAttribute("data-recent");
renderSearchResults(box, input); input.focus();
});
});
box.querySelectorAll("a.suggest-item").forEach(function (a) {
a.addEventListener("click", function (e) {
saveRecent(input.value);
if (a.getAttribute("data-search-action") === "signout") {
e.preventDefault();
closeSuggest(input, box);
signOutAndRefresh();
}
});
a.addEventListener("mousemove", function () {
var idx = searchOptions(box).indexOf(a);
if (idx !== -1 && box.dataset.activeIndex !== String(idx))
setActiveOption(input, box, idx);
});
});
box.querySelectorAll("button.suggest-item").forEach(function (btn) {
btn.addEventListener("mousemove", function () {
var idx = searchOptions(box).indexOf(btn);
if (idx !== -1 && box.dataset.activeIndex !== String(idx))
setActiveOption(input, box, idx);
});
});
}
function activateOption(input, box, opt) {
if (!opt) return false;
opt.click();
if (opt.hasAttribute("data-recent")) input.focus();
return true;
}
function bindSuggest(input, box) {
if (!input || !box) return;
setupCombobox(input, box);
var rafPending = false;
input.addEventListener("input", function () {
if (rafPending) return;
rafPending = true;
requestAnimationFrame(function () { rafPending = false; renderSearchResults(box, input); });
});
input.addEventListener("focus", function () {
setMenu(false, { focus: false });
renderSearchResults(box, input);
});
input.addEventListener("keydown", function (e) {
var options = searchOptions(box);
var current = parseInt(box.dataset.activeIndex || "-1", 10);
if (e.key === "ArrowDown") {
e.preventDefault();
if (box.hidden) renderSearchResults(box, input);
setActiveOption(input, box, current + 1);
} else if (e.key === "ArrowUp") {
e.preventDefault();
if (box.hidden) renderSearchResults(box, input);
setActiveOption(input, box, current < 0 ? searchOptions(box).length - 1 : current - 1);
} else if (e.key === "Home" && !box.hidden && options.length) {
e.preventDefault(); setActiveOption(input, box, 0);
} else if (e.key === "End" && !box.hidden && options.length) {
e.preventDefault(); setActiveOption(input, box, options.length - 1);
} else if (e.key === "PageDown" && !box.hidden && options.length) {
e.preventDefault(); setActiveOption(input, box, Math.min(options.length - 1, current + 5));
} else if (e.key === "PageUp" && !box.hidden && options.length) {
e.preventDefault(); setActiveOption(input, box, Math.max(0, current - 5));
} else if (e.key === "Enter") {
e.preventDefault();
if (box.hidden) renderSearchResults(box, input);
var opts = searchOptions(box);
var target = current >= 0 ? opts[current] : opts[0];
if (!activateOption(input, box, target)) renderSearchResults(box, input);
} else if (e.key === "Escape") {
e.preventDefault(); e.stopPropagation();
if (input.id === "searchSheetInput") setSearchSheet(false);
else if (!box.hidden) closeSuggest(input, box);
} else if (e.key === "Tab") {
closeSuggest(input, box);
}
});
}
var searchInput = $("#headerSearchInput"), suggestBox = $("#searchSuggest");
bindSuggest(searchInput, suggestBox);
bindSuggest($("#searchSheetInput"), $("#searchSheetSuggest"));
function setSearchSheet(open) {
var sheet = $("#searchSheet"); if (!sheet) return;
var wasOpen = sheet.classList.contains("open");
sheet.classList.toggle("open", open);
sheet.setAttribute("aria-hidden", String(!open));
document.body.classList.toggle("search-open", open);
var btn = $("#searchOpenBtn");
if (btn) btn.setAttribute("aria-expanded", String(open));
if (open) {
setMenu(false);
var input = $("#searchSheetInput");
setTimeout(function () { if (input) input.focus(); }, 60);
} else {
closeSuggest($("#searchSheetInput"), $("#searchSheetSuggest"));
if (wasOpen && btn) btn.focus();
}
}
var searchOpenBtn = $("#searchOpenBtn");
if (searchOpenBtn) searchOpenBtn.addEventListener("click", function () { setSearchSheet(true); });
$$("[data-search-close]").forEach(function (el) {
el.addEventListener("click", function () { setSearchSheet(false); });
});
function renderGuestProfileSection() {
var section = $("#guestProfileSection");
if (!section) return;
var guest = !member.signedIn;
section.hidden = !guest;
if (!guest) return;
section.querySelectorAll('[data-i18n="utilitySignIn"]').forEach(function (a) {
a.hidden = true;
});
var preview = $("#guestEventsPreview");
if (preview) {
var rows = upcomingEvents().slice(0, 3);
preview.innerHTML = rows.length
? '<div class="event-grid guest-events-grid">' +
rows.map(eventCard).join("") + "</div>"
: '<p class="profile-empty">' +
esc(stringOr("profileNoEvents", "لا فعاليات قادمة حالياً.",
"No upcoming events right now.")) + "</p>";
bindEventButtons();
}
}
function renderProfile() {
var head = $("#profileHead"); if (!head) return;
var idn = memberIdentity();
renderGuestProfileSection();
var hero = $("#memberNumberHero");
if (hero) {
if (member.signedIn && member.status === "approved" && member.memberNo) {
hero.innerHTML = '<span class="member-number-label">' +
esc(stringOr("cardNumber", "رقم العضوية", "Member number")) + "</span>" +
'<strong class="member-number-value" dir="ltr">' +
esc(member.memberNo) + "</strong>";
hero.hidden = false;
} else {
hero.innerHTML = "";
hero.hidden = true;
}
}
if (!member.signedIn) {
document.body.classList.add("profile-guest-mode");
head.innerHTML = '<div class="profile-guest" style="flex:1"><h1>' + esc(t("profileGuestTitle")) +
"</h1><p>" + esc(t("profileGuestBody")) + '</p><a class="btn btn-primary btn-pill btn-lg" href="' + esc(withLang("membership.html?next=profile")) + '">' +
esc(t("utilitySignIn")) + "</a></div>";
["#profileEvents", "#profileStatusBody", "#profileCard"].forEach(function (sel) {
var el = $(sel); if (el) el.innerHTML = "";
});
var edit = $("#profileEditPanel"); if (edit) edit.hidden = true;
renderSavedGuides(); renderSavedOpps();
return;
}
document.body.classList.remove("profile-guest-mode");
var app = member.application || {};
var name = app.name || stringOr("accountTitle", "حسابك", "Your account");
var statusKey = member.status === "approved" ? "profileStatusApproved"
: member.status === "review" ? "profileStatusReview" : "profileStatusApplicant";
head.innerHTML = '<span class="profile-avatar" aria-hidden="true">' + esc(initials(name)) + "</span>" +
'<div class="profile-id"><p class="eyebrow">' + esc(t("profileEyebrow")) + "</p><h1>" + esc(name) + "</h1>" +
'<p class="profile-meta">' +
(app.university
? esc(app.university) + (app.year ? " · " + esc(yearLabel(app.year)) : "") +
(member.signedIn ? ' · <bdi dir="ltr">' + esc(member.signedIn) + "</bdi>" : "")
: '<bdi dir="ltr">' + esc(member.signedIn || "") + "</bdi>") + "</p>" +
'<div class="profile-badges"><span class="profile-badge' + (member.status === "review" ? " gold" : member.status ? "" : " neutral") + '">' +
esc(t(statusKey)) + "</span></div>" +
"</div>";
var evBox = $("#profileEvents");
var mine = (DATA.events || []).filter(function (ev) { return registrations[ev.id]; });
evBox.innerHTML = mine.length ? mine.map(function (ev) {
return '<article class="profile-event"><img src="assets/img/' + ev.img + '.svg" alt="" width="1200" height="900" loading="lazy" decoding="async">' +
"<div><h3>" + esc(L(ev, "title")) + "</h3><p>" + esc(L(ev, "when")) + " · " + esc(L(ev, "location")) + "</p></div>" +
'<button class="btn btn-ghost btn-pill btn-small" type="button" data-cancel-reg="' + ev.id + '">' + esc(t("profileCancelReg")) + "</button></article>";
}).join("") : '<p class="profile-empty">' + esc(t("profileNoEvents")) + "</p>";
var browseEvBtn = $('[data-i18n="profileBrowseEvents"]');
if (browseEvBtn)
browseEvBtn.hidden = !mine.length &&
(userState() === "applicant" || userState() === "member");
$$("[data-cancel-reg]").forEach(function (btn) {
btn.addEventListener("click", function () {
delete registrations[btn.getAttribute("data-cancel-reg")];
store("spts-registrations", registrations);
renderProfile();
});
});
$$(".profile-timeline li").forEach(function (li, i) {
var stage = member.status === "approved" ? 3 : member.status === "review" ? 2 : member.application ? 1 : 0;
li.classList.toggle("done", i < stage);
li.classList.toggle("current", i === stage - 1);
});
$("#profileStatusBody").innerHTML = member.status === "approved"
? '<p class="success-note">' + esc(t("approvedBody")) + "</p>"
: member.status === "review"
? '<p class="hint">' + esc(t("statusReviewBody")) + " " + esc(t("appRef")) + ': <strong dir="ltr">' + esc(app.ref || "") + "</strong></p>"
: '<a class="btn btn-primary btn-pill" href="' + esc(withLang("membership.html")) + '">' + esc(t("profileCompleteApp")) + "</a>";
var cardBox = $("#profileCard");
var cardPanel = cardBox && cardBox.closest(".profile-panel, article, section");
if (cardPanel) cardPanel.hidden = true;
if (cardBox) cardBox.innerHTML = "";
var editPanel = $("#profileEditPanel");
if (editPanel) {
editPanel.hidden = !member.application;
if (member.application) {
$("#pName").value = app.name || ""; $("#pUni").value = app.university || "";
$("#pYear").value = app.year || "1"; $("#pPhone").value = app.phone || "";
}
}
renderSavedGuides(); renderSavedOpps();
renderStateCTAs();
}
var editForm = $("#profileEditForm");
if (editForm) editForm.noValidate = true;
if (editForm) editForm.addEventListener("submit", function (e) {
e.preventDefault();
if (!member.application) return;
var phoneErr = $("#profilePhoneError");
if (!phoneErr) {
phoneErr = document.createElement("p");
phoneErr.id = "profilePhoneError";
phoneErr.className = "error-note";
phoneErr.setAttribute("role", "alert");
phoneErr.hidden = true;
var submitBtn = editForm.querySelector('[type="submit"]');
editForm.insertBefore(phoneErr, submitBtn || null);
}
if (!checkPhoneField($("#pPhone"), phoneErr)) return;
phoneErr.hidden = true;
member.application.name = $("#pName").value.trim();
member.application.university = $("#pUni").value.trim();
member.application.year = $("#pYear").value;
member.application.phone = normalizePhone($("#pPhone").value);
saveMember(); renderProfile(); renderAccountBtn();
var saved = $("#profileSaved"); if (saved) { saved.hidden = false; setTimeout(function () { saved.hidden = true; }, 2600); }
});
var profileSignOut = $("#profileSignOut");
if (profileSignOut) profileSignOut.addEventListener("click", function () {
member.signedIn = null; saveMember(); renderAccountBtn(); renderProfile();
location.href = withLang("index.html");
});
$$("a.menu-link").forEach(function (a) {
var href = a.getAttribute("href") || "";
if (href.split(/[?#]/)[0] === pageName()) {
a.classList.add("active"); a.setAttribute("aria-current", "page");
}
});
document.addEventListener("keydown", function (e) {
var tag = (document.activeElement || {}).tagName;
if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
e.preventDefault();
if (window.innerWidth <= 900) setSearchSheet(true);
else { var hi = $("#headerSearchInput"); if (hi) hi.focus(); }
}
});
var backTop = document.createElement("button");
backTop.className = "back-top"; backTop.type = "button";
backTop.setAttribute("aria-label", lang === "ar" ? "العودة إلى الأعلى" : "Back to top");
backTop.textContent = "↑"; document.body.appendChild(backTop);
window.addEventListener("scroll", function () {
backTop.classList.toggle("show", window.scrollY > 700);
}, { passive: true });
backTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
var savedEvents = store("spts-saved-events") || {};
var saveBtn = $("#saveEventBtn");
function syncSaveBtn() {
if (!saveBtn || !currentEvent) return;
var on = !!savedEvents[currentEvent.id];
saveBtn.textContent = on ? (lang === "ar" ? "محفوظة ✓" : "Saved ✓") : (lang === "ar" ? "احفظ الفعالية" : "Save event");
saveBtn.setAttribute("aria-pressed", String(on));
}
if (saveBtn) saveBtn.addEventListener("click", function () {
if (!currentEvent) return;
if (savedEvents[currentEvent.id]) delete savedEvents[currentEvent.id];
else savedEvents[currentEvent.id] = 1;
store("spts-saved-events", savedEvents); syncSaveBtn();
});
var _openEvent = openEvent;
openEvent = function (id) { _openEvent(id); syncSaveBtn(); };
(function setupLazyHome() {
return; /* render homepage sections immediately */
var page = pageName();
if ((page !== "index.html" && page !== "") || !("IntersectionObserver" in window)) return;
var entries = [
{ id: "homeEvents", render: renderEvents, minH: 420 },
{ id: "impactStrip", render: renderImpact, minH: 0 },
{ id: "voicesGrid", render: renderVoices, minH: 260 },
{ id: "homeOpportunities", render: renderOpportunities, minH: 380 },
{ id: "homeNews", render: renderNews, minH: 300 },
{ id: "homeResources", render: renderResources, minH: 300 }
].filter(function (e) { return document.getElementById(e.id); });
var flush = function (entry) {
if (!lazyState[entry.id]) return;
delete lazyState[entry.id];
var el0 = document.getElementById(entry.id);
if (el0) el0.style.minHeight = "";
try { entry.render(); } catch (err) { if (window.console) console.error(entry.id, err); }
if (entry.id === "homeEvents") bindEventButtons();
};
var flushAll = function () { entries.forEach(flush); };
var io = new IntersectionObserver(function (records) {
records.forEach(function (rec) {
if (!rec.isIntersecting) return;
io.unobserve(rec.target);
entries.forEach(function (e) {
var el = document.getElementById(e.id);
if (el && (el === rec.target || rec.target.contains(el))) flush(e);
});
});
}, { rootMargin: "300px 0px", threshold: 0 });
var near = window.innerHeight * 1.25;
entries.forEach(function (e) {
var el = document.getElementById(e.id);
var top = el.getBoundingClientRect().top;
if (top < near) return;
lazyState[e.id] = true;
if (e.minH) el.style.minHeight = e.minH + "px";
io.observe(el.closest("section") || el);
});
if (location.hash) {
var hashEl = document.getElementById(location.hash.slice(1));
if (hashEl) entries.forEach(function (e) {
var el = document.getElementById(e.id);
if (el && (hashEl === el || hashEl.contains(el) || el.contains(hashEl))) flush(e);
});
}
if (Object.keys(lazyState).length) {
setTimeout(function () {
if ("requestIdleCallback" in window)
requestIdleCallback(flushAll, { timeout: 2000 });
else flushAll();
}, 2500);
window.addEventListener("beforeprint", flushAll);
}
})();
applyLang(lang);
if (params.has("uni") && $("#uniGrid")) {
var uniParam = params.get("uni") || "";
var uniNorm = norm(uniParam.replace(/[-_]+/g, " "));
var uniMatch = (DATA.universities || []).filter(function (u) {
return norm(u.nameAr) === uniNorm || norm(u.nameEn) === uniNorm ||
norm(u.nameEn.replace(/\s+/g, "-")) === norm(uniParam);
})[0];
if (uniMatch) {
var dirInput = $("#dirSearch");
if (dirInput) { dirInput.value = L(uniMatch, "name"); renderUniversities(); }
} else {
replaceUrlParams({ uni: null });
showToast(stringOr("universityNotFound",
"لم نجد هذه الجامعة — ربما تغيّر رابطها. تصفح الجامعات والسفراء أدناه.",
"We could not find that university — its link may have changed. Browse universities and ambassadors below."));
}
}
if (params.has("event")) openEvent(params.get("event"));
if (params.has("guide")) {
var g = (DATA.resources || []).filter(function (r) { return r.id === params.get("guide"); })[0];
if (g && $("#articleView")) renderArticle("resource", g);
else if (g) location.href = withLang("resources.html?guide=" + encodeURIComponent(g.id));
else {
replaceUrlParams({ guide: null });
document.body.classList.remove("is-reading");
showToast(stringOr("guideNotFound",
"لم نجد هذا الدليل — ربما تغيّر رابطه. تصفح الأدلة أدناه.",
"We could not find that guide — its link may have changed. Browse the guides below."));
}
}
if (params.has("article")) {
var n = (DATA.news || []).filter(function (x) { return x.id === params.get("article"); })[0];
if (n && $("#articleView")) renderArticle("news", n);
else if (n) location.href = withLang("news.html?article=" + encodeURIComponent(n.id));
else {
replaceUrlParams({ article: null });
document.body.classList.remove("is-reading");
showToast(stringOr("articleNotFound",
"لم نجد هذا المقال — ربما تغيّر رابطه. تصفح الأخبار أدناه.",
"We could not find that article — its link may have changed. Browse the news below."));
}
}
if (params.has("doc")) {
var docEl = $("#doc-" + params.get("doc"));
if (docEl) { docEl.open = true; docEl.scrollIntoView(); }
else if ($("#docsRows, #documentsGrid, #documentsList, [data-documents]")) {
replaceUrlParams({ doc: null });
showToast(stringOr("documentNotFound",
"لم نجد هذه الوثيقة — ربما تغيّر رابطها. تصفح الوثائق أدناه.",
"We could not find that document — its link may have changed. Browse the documents below."));
}
}
setInterval(renderNextEvent, 60000);
})();
(function(){var l=document.querySelector('.footer-lang'),f=document.querySelector('.site-footer');if(l&&f){var w=document.createElement('div');w.className='container';w.style.cssText='display:flex;justify-content:flex-start;padding-top:18px';w.appendChild(l);f.insertBefore(w,f.firstChild);}})();
(function(){var l=document.querySelector('.footer-lang'),b=document.querySelector('.footer-bottom');if(l&&b)b.appendChild(l);})();

/* event images: varied rotation, 112px handled in CSS */
(function(){
  var imgs=['clinic-abaya-2026','lab-abaya-2026','campus-abaya-2026','workshop-2026b','study-2026b','community-2026b'];
  function fix(){document.querySelectorAll('.event-card .event-cover').forEach(function(c,i){
    var src='assets/img/'+imgs[i%imgs.length]+'.svg';
    var im=c.querySelector('img');
    if(!im){im=document.createElement('img');im.alt='';im.loading='lazy';c.insertBefore(im,c.firstChild);}
    if(!im.src.endsWith(src)) im.src=src;});}
  fix(); new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});
})();
/* scholarship cards: one open, keyboard native via <button>, AR/EN swap */
(function(){
  var heads=document.querySelectorAll('.scholar-head'); if(!heads.length) return;
  heads.forEach(function(h){h.addEventListener('click',function(){
    var card=h.closest('.scholar-card'), body=document.getElementById(h.getAttribute('aria-controls'));
    var willOpen=body.hidden;
    heads.forEach(function(o){var b=document.getElementById(o.getAttribute('aria-controls'));
      b.hidden=true;o.setAttribute('aria-expanded','false');o.closest('.scholar-card').classList.remove('open');});
    if(willOpen){body.hidden=false;h.setAttribute('aria-expanded','true');card.classList.add('open');}
  });});
  function lang(){var en=document.documentElement.lang==='en';
    document.querySelectorAll('[data-ar][data-en]').forEach(function(el){
      el.textContent=en?el.getAttribute('data-en'):el.getAttribute('data-ar');});}
  lang(); new MutationObserver(lang).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
/* apply-through-us: prefill scholarship name, student reviews before submit */
(function(){
  var name=new URLSearchParams(location.search).get('scholarship'); if(!name) return;
  var form=document.getElementById('applyForm'); if(!form) return;
  var en=document.documentElement.lang==='en';
  var note=document.createElement('p'); note.className='scholar-alert';
  note.textContent=en?('Help request for: '+name+'. You will review and approve the final version yourself before anything is submitted.')
                      :('طلب مساعدة في التقديم على: '+name+'. ستراجع النسخة النهائية وتوافق عليها بنفسك قبل أي إرسال.');
  form.insertBefore(note,form.firstChild);
  var msg=document.getElementById('applyMsg');
  if(msg&&!msg.value) msg.value=(en?'I want help applying for: ':'أريد مساعدة في التقديم على: ')+name;
})();

/* contact page: prefilled WhatsApp / email, no database yet */
(function(){
  var form=document.getElementById('cSendWa'); if(!form) return;
  function lang(){var en=document.documentElement.lang==='en';
    document.querySelectorAll('[data-ar][data-en]').forEach(function(el){
      if(el.tagName==='OPTION'){el.textContent=en?el.getAttribute('data-en'):el.getAttribute('data-ar');}
      else el.textContent=en?el.getAttribute('data-en'):el.getAttribute('data-ar');});
    document.querySelectorAll('[data-ph-ar]').forEach(function(el){
      el.placeholder=en?el.getAttribute('data-ph-en'):el.getAttribute('data-ph-ar');});}
  lang(); new MutationObserver(lang).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  function collect(){
    var en=document.documentElement.lang==='en';
    var v=function(id){return document.getElementById(id).value.trim();};
    var type=document.getElementById('cType');
    var typeText=en?type.options[type.selectedIndex].getAttribute('data-en'):type.value;
    if(!v('cName')||!v('cReply')||!v('cSubject')||!v('cBody')){
      document.getElementById('cError').hidden=false; return null;}
    document.getElementById('cError').hidden=true;
    var L=en?['Type','Name','Reply to','Subject','Details']:['النوع','الاسم','وسيلة الرد','الموضوع','التفاصيل'];
    return {subject:'['+typeText+'] '+v('cSubject'),
      body:L[0]+': '+typeText+'\n'+L[1]+': '+v('cName')+'\n'+L[2]+': '+v('cReply')+'\n'+L[3]+': '+v('cSubject')+'\n'+L[4]+':\n'+v('cBody')};
  }
  document.getElementById('cSendWa').addEventListener('click',function(){
    var m=collect(); if(!m) return;
    window.open('https://wa.me/249996390283?text='+encodeURIComponent(m.subject+'\n'+m.body),'_blank','noopener');});
  document.getElementById('cSendMail').addEventListener('click',function(){
    var m=collect(); if(!m) return;
    location.href='mailto:spts.sudan@gmail.com?subject='+encodeURIComponent(m.subject)+'&body='+encodeURIComponent(m.body);});
})();

/* generic bilingual swap for static data-ar/data-en text */
(function(){
  if(!document.querySelector('[data-ar][data-en]')) return;
  function lang(){var en=document.documentElement.lang==='en';
    document.querySelectorAll('span[data-ar][data-en]').forEach(function(el){
      el.textContent=en?el.getAttribute('data-en'):el.getAttribute('data-ar');});}
  lang(); new MutationObserver(lang).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();

/* menu: mark current page */
(function(){
  var here=(location.pathname.split('/').pop()||'index.html');
  document.querySelectorAll('#mainNav .menu-link').forEach(function(a){
    var href=(a.getAttribute('href')||'').split('#')[0];
    if(href===here) a.setAttribute('aria-current','page');
  });
})();
