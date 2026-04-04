/* ============================================================
   THE KAFFEE NATION — SERVICE WORKER
   PWA Offline Caching
   ============================================================ */

const CACHE_NAME = 'kaffee-nation-v1.0.1';
const OFFLINE_URL = '/404.html';

const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/404.html',
  '/manifest.json',
  '/branches/sai-chowk.html',
  '/branches/birla-college.html',
  '/branches/ambernath.html',
  '/assets/css/global.css',
  '/assets/css/animations.css',
  '/assets/css/components.css',
  '/assets/css/darkmode.css',
  '/assets/css/branch.css',
  '/assets/js/main.js',
  '/assets/js/animations.js',
  '/assets/js/lightbox.js',
  '/assets/js/darkmode.js',
  '/assets/js/reservation.js',
  '/assets/js/branch.js',
];

// Install
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(STATIC_ASSETS.map(url => {
        return new Request(url, { cache: 'reload' });
      })).catch(err => {
        console.warn('SW: Some assets failed to cache', err);
      });
    })
  );
  self.skipWaiting();
});

// Activate
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          .filter(name => name !== CACHE_NAME)
          .map(name => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

// Fetch
self.addEventListener('fetch', event => {
  const { request } = event;

  // Skip non-GET requests
  if (request.method !== 'GET') return;

  // Skip external requests
  const url = new URL(request.url);
  if (url.origin !== location.origin) return;

  // Strategy: Cache First (HTML), Network First (everything else)
  if (request.headers.get('accept')?.includes('text/html')) {
    event.respondWith(networkFirst(request));
  } else {
    event.respondWith(cacheFirst(request));
  }
});

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    const cache = await caches.open(CACHE_NAME);
    cache.put(request, response.clone());
    return response;
  } catch {
    const cached = await caches.match(request);
    return cached || caches.match(OFFLINE_URL);
  }
}

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    const cache = await caches.open(CACHE_NAME);
    cache.put(request, response.clone());
    return response;
  } catch {
    return new Response('Offline', { status: 503 });
  }
}

// Push notifications (placeholder)
self.addEventListener('push', event => {
  const data = event.data?.json() || {};
  event.waitUntil(
    self.registration.showNotification(data.title || 'The Kaffee Nation', {
      body: data.body || 'A new update from your favourite cafe!',
      icon: '/assets/images/brand/icon-192.png',
      badge: '/assets/images/brand/icon-96.png',
      tag: 'kaffee-nation-notification',
      renotify: true
    })
  );
});
