// Rang et matrices — service worker « réseau d'abord » (même principe que
// Soroban et Pas à Pas) : toujours la version en ligne quand c'est possible
// (la mise à jour automatique reste maître), la dernière copie connue hors
// ligne sinon. Aucune police réseau : la page n'en charge pas.
var CACHE = "rang-v3";

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(["./", "./index.html", "./manifest.webmanifest", "../favicon.svg", "../apple-touch-icon.png"]);
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  // Ses propres anciennes versions seulement (rang-v0…), jamais les caches
  // des autres projets du même domaine
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf("rang-") === 0 && k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (res) {
    // Jamais la requête de vérification de mise à jour (?_cb=…)
    if (res.ok && e.request.url.indexOf("_cb=") < 0) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
    }
    return res;
  }).catch(function () {
    return caches.match(e.request, { ignoreSearch: true });
  }));
});
