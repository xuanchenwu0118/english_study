const cacheName = "lulu-word-review-v2";
const appFiles = [
  "./",
  "./index.html",
  "./app.webmanifest",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./1.png",
  "./2.png",
  "./3.png",
  "./4.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(cacheName).then((cache) => cache.addAll(appFiles))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== cacheName).map((key) => caches.delete(key)))
    )
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request);
    })
  );
});
