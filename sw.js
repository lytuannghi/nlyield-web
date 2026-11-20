// NLYield Service Worker v34 — Institutional Financial Physics Supercomputer
const CACHE_NAME = 'nlyield-cache-v34';
const CORE_ASSETS = [
  './',
  './index.html',
  './privacy.html',
  './terms.html',
  './style.css?v=5.0.0',
  './app.js?v=5.0.0',
  './manifest.json',
  './icon.svg',
  './vietqr.jpg',
  './og-image.png',
  './intel.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        CORE_ASSETS.map((url) =>
          cache.add(url).catch((err) => console.log('SW precache notice for:', url, err))
        )
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((k) => {
          if (k !== CACHE_NAME) return caches.delete(k);
        })
      );
    })
  );
  self.clients.claim();
});

// Network-First with Offline Cache Fallback (Ensures users always get instant updates)
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;

  // Let live pricing APIs pass through with graceful fallback
  if (e.request.url.includes('open.er-api.com') || e.request.url.includes('coingecko.com') || e.request.url.includes('binance.com')) {
    return;
  }

  e.respondWith(
    fetch(e.request)
      .then((networkRes) => {
        if (networkRes && networkRes.status === 200) {
          const resClone = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, resClone));
        }
        return networkRes;
      })
      .catch(() => {
        return caches.match(e.request).then((cached) => {
          if (cached) return cached;
          if (e.request.headers.get('accept') && e.request.headers.get('accept').includes('text/html')) {
            return caches.match('./index.html');
          }
        });
      })
  );
});
