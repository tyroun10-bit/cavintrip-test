self.CAVINTRIP_BUILD={"version":"c8391b111c1620bf","files":["index.html","offline.html","cavintrip.webp","pin.png","_next/static/EjEc67tWCQlnoTcbRpGBE/_buildManifest.js","_next/static/EjEc67tWCQlnoTcbRpGBE/_ssgManifest.js","_next/static/chunks/75504863-dc26b82bac0243fd.js","_next/static/chunks/87c73c54-7de17313bb228ca3.js","_next/static/chunks/948-f1eb8f1cb75327b8.js","_next/static/chunks/968-2ceaf0a392203264.js","_next/static/chunks/framework-86d3b250d278cea9.js","_next/static/chunks/main-34cf983a32ba4515.js","_next/static/chunks/main-app-fa36e2eea9e980cf.js","_next/static/chunks/polyfills-42372ed130431b0a.js","_next/static/chunks/webpack-03051f6027ee2ea5.js","_next/static/css/b4b27a6938e383aa.css","_next/static/media/caliraya.e241880f.webp","_next/static/media/inter-latin-400-normal.ef6d3f52.woff2","_next/static/media/inter-latin-600-normal.8fb1a964.woff2","_next/static/media/poppins-latin-600-normal.d8692086.woff2","_next/static/chunks/app/layout-2bd7e4e1f2ade434.js","_next/static/chunks/app/page-fbb635bf4f7a1b7e.js","_next/static/chunks/app/_global-error/page-92bc491bf732f3f8.js","_next/static/chunks/app/_not-found/page-3459770ecaebd95d.js","_next/static/chunks/app/manifest.webmanifest/route-92bc491bf732f3f8.js","_next/static/chunks/next/dist/client/components/builtin/app-error-92bc491bf732f3f8.js","_next/static/chunks/next/dist/client/components/builtin/forbidden-92bc491bf732f3f8.js","_next/static/chunks/next/dist/client/components/builtin/global-error-1bf6e29d21423af8.js","_next/static/chunks/next/dist/client/components/builtin/not-found-92bc491bf732f3f8.js","_next/static/chunks/next/dist/client/components/builtin/unauthorized-92bc491bf732f3f8.js"]};
// Only the static Pages export supplies a versioned list of public shell files.
const build = self.CAVINTRIP_BUILD;
const scope = self.registration.scope;
const prefix = "cavintrip-" + scope;
const cacheName = build ? prefix + build.version : prefix;
const offline = new URL("offline.html", scope).href;
const files = new Set(
  (build?.files ?? ["offline.html"]).map((path) => new URL(path, scope).href),
);

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(cacheName);
      await cache.addAll(
        [...files].map((url) => new Request(url, { cache: "reload" })),
      );
      await self.skipWaiting();
    })(),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) {
        if (name.startsWith(prefix) && name !== cacheName)
          await caches.delete(name);
      }
      await self.clients.claim();
    })(),
  );
});
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || !request.url.startsWith(scope)) return;
  const navigation = request.mode === "navigate";
  // Never cache Supabase data, credentials, or runtime responses.
  const key =
    navigation && request.url === scope
      ? new URL("index.html", scope).href
      : request.url;
  if (!files.has(key) && !navigation) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(cacheName);
      if (files.has(key)) {
        const cached = await cache.match(key);
        if (cached) return cached;
      }
      try {
        return await fetch(request);
      } catch (error) {
        if (navigation) return (await cache.match(offline)) || Response.error();
        throw error;
      }
    })(),
  );
});
