// Keeps a copy of the app on the phone, so it opens without a connection.
const NAME = "country-globe-16bb6ed00fa3";
const FILES = ["./", "globe.js", "globe.txt", "online.js", "manifest.webmanifest", "icon-180.png", "icon-512.png"];
addEventListener("install", e => e.waitUntil(
  caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => skipWaiting())));
addEventListener("activate", e => e.waitUntil(
  caches.keys().then(names => Promise.all(names.filter(n => n.startsWith("country-globe-") && n !== NAME).map(n => caches.delete(n)))).then(() => clients.claim())));
addEventListener("fetch", e => {
  if (e.request.method === "GET") e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});
