/**
 * Dreamscape Live — Service Worker
 * Minimal shell caching for PWA icons & hashed production bundles.
 * Navigation requests pass through natively so displays and broadcast sources
 * never get stuck behind a stale HTML cache.
 */

const BUILD_VERSION = 'v1.12152026.2121';
const SHELL_CACHE = `dreamscape-live-shell-${BUILD_VERSION}`;

const SHELL_ASSETS = [
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/icon.svg',
  './apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) =>
      Promise.allSettled(
        SHELL_ASSETS.map(async (asset) => {
          try {
            const res = await fetch(asset, { cache: 'no-cache', credentials: 'same-origin' });
            if (res && res.ok && res.status === 200 && !res.redirected) {
              await cache.put(asset, res);
            }
          } catch (_err) {
            // Never fail installation on transient asset fetch errors
          }
        })
      )
    )
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== SHELL_CACHE).map((k) => caches.delete(k))
        )
      )
      .then(() => clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) {
    return;
  }

  if (event.request.mode === 'navigate') {
    return;
  }

  const scopePath = new URL(self.registration.scope).pathname.replace(/\/$/, '');
  const relPath =
    scopePath && url.pathname.startsWith(scopePath)
      ? url.pathname.slice(scopePath.length) || '/'
      : url.pathname;

  if (
    relPath === '/version.json' ||
    relPath === '/sw.js' ||
    relPath === '/manifest.json' ||
    relPath === '/style.css' ||
    relPath.startsWith('/src/') ||
    relPath.startsWith('/vendor/') ||
    relPath.startsWith('/@')
  ) {
    return;
  }

  if (
    relPath.startsWith('/assets/') ||
    relPath.startsWith('/icons/') ||
    relPath === '/apple-touch-icon.png'
  ) {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (
            networkResponse &&
            networkResponse.ok &&
            networkResponse.status === 200 &&
            !networkResponse.redirected
          ) {
            const contentType = networkResponse.headers.get('content-type') || '';
            if (!contentType.includes('text/html')) {
              const responseToCache = networkResponse.clone();
              caches.open(SHELL_CACHE).then((cache) => {
                cache.put(event.request, responseToCache).catch(() => {});
              });
            }
          }
          return networkResponse;
        })
        .catch(() => caches.match(event.request))
    );
  }
});
