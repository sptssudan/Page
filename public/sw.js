/* SPTS service worker.
   Bump CACHE together with the ?v= asset version on every deploy,
   otherwise precached pages/assets from the previous release linger. */
var CACHE = "spts-v20261218w";
var PRECACHE = [
  "/",
  "/index.html",
  "/about.html",
  "/programs.html",
  "/opportunities.html",
  "/universities.html",
  "/resources.html",
  "/news.html",
  "/membership.html",
  "/partnerships.html",
  "/elections.html",
  "/privacy.html",
  "/profile.html",
  "/404.html",
  "/manifest.webmanifest",
  "/assets/css/styles.css?v=20261218y",
  "/assets/js/content.js?v=20261218y",
  "/assets/js/app.js?v=20261218y",
  "/assets/img/logo-emblem.svg",
  "/assets/img/favicon.svg"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE)
      .then(function (cache) { return cache.addAll(PRECACHE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (key) {
          return key === CACHE ? null : caches.delete(key);
        }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  /* Pages: network first so a fresh deploy is never masked by cache;
     offline, fall back to the cached page, then the homepage, then 404. */
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(function (response) {
          var copy = response.clone();
          caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
          return response;
        })
        .catch(function () {
          return caches.match(request, { ignoreSearch: true })
            .then(function (hit) { return hit || caches.match("/index.html"); })
            .then(function (hit) { return hit || caches.match("/404.html"); });
        })
    );
    return;
  }

  /* Versioned assets (?v=…) and images: cache first, refresh in background. */
  event.respondWith(
    caches.match(request).then(function (hit) {
      var network = fetch(request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
        }
        return response;
      }).catch(function () { return hit; });
      return hit || network;
    })
  );
});
