const offline = new URL("offline.html", self.registration.scope).href;
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open("cavintrip-" + self.registration.scope)
      .then((c) => c.add(offline)),
  ),
);
self.addEventListener("fetch", (e) => {
  if (e.request.mode === "navigate")
    e.respondWith(fetch(e.request).catch(() => caches.match(offline)));
});
