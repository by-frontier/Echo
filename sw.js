const CACHE_NAME = 'echo-hydra-icon-v8';
const ASSETS = ['index.html', 'manifest.json', 'sw.js', 'icon.png', 'icon-192.png', 'icon-dan.png', 'icon-noc.png', 'logo-dan.png', 'logo-noc.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});
