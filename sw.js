const CACHE_NAME = 'echo-hydra-icon-v68';
const ASSETS = ['index.html', 'manifest.json', 'sw.js', 'icon.png', 'icon-192.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.mode === 'navigate' || (req.url && req.url.endsWith('index.html'))) {
    e.respondWith(
      fetch(req, { cache: 'no-store' })
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
          return res;
        })
        .catch(() => caches.open(CACHE_NAME).then(cache => cache.match(req) || cache.match('index.html')))
    );
    return;
  }
  e.respondWith(
    caches.open(CACHE_NAME).then(cache =>
      cache.match(req).then(res => res || fetch(req))
    )
  );
});
