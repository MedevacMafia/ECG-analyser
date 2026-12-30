'use strict';
// Cache ONLY static ECG Analyzer application assets. Never cache uploads, reports,
// user data, arbitrary URLs, or requests belonging to FlightChart or another app.
const VERSION = '3.3-waveform-research.1';
const SCOPE = new URL(self.registration.scope);
const PREFIX = 'offline-ecg-analyzer:' + SCOPE.href + ':';
const CACHE_NAME = PREFIX + VERSION;
const APP_FILES = [
  'index.html', 'manifest.json', 'pwa.js',
  'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'
].map(file => new URL(file, SCOPE).href);
const APP_INDEX = APP_FILES[0];
const KNOWN_ASSETS = new Set(APP_FILES);

async function cacheApplication() {
  const cache = await caches.open(CACHE_NAME);
  // Atomic addAll: installation fails if any of the app files is unavailable.
  await cache.addAll(APP_FILES.map(url => new Request(url, { cache: 'reload' })));
}
async function cacheIsComplete() {
  const cache = await caches.open(CACHE_NAME);
  const hits = await Promise.all(APP_FILES.map(url => cache.match(url)));
  return hits.every(Boolean);
}

self.addEventListener('install', event => {
  event.waitUntil(cacheApplication());
  // Do not skipWaiting: finish the current session before updating the app.
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== SCOPE.origin) return;
  const isAppNavigation = req.mode === 'navigate' &&
    (url.pathname === SCOPE.pathname || url.pathname === new URL(APP_INDEX).pathname);
  const canonicalURL = isAppNavigation ? APP_INDEX : url.href;
  // No general runtime cache. Only exact, known application assets are handled.
  if (!isAppNavigation && !KNOWN_ASSETS.has(canonicalURL)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const hit = await cache.match(canonicalURL);
    if (hit) return hit;
    try {
      const response = await fetch(new Request(canonicalURL, { cache: 'reload' }));
      if (response.ok) await cache.put(canonicalURL, response.clone());
      return response;
    } catch {
      return new Response('Offline app files are unavailable. Reconnect and open the ECG Analyzer online, then verify the offline cache before use.', {
        status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
  })());
});

self.addEventListener('message', event => {
  if (!event.ports || !event.ports[0]) return;
  const port = event.ports[0];
  const type = event.data && event.data.type;
  if (type !== 'ECG_CACHE_STATUS' && type !== 'ECG_CACHE_REPAIR') return;
  event.waitUntil((async () => {
    try {
      if (type === 'ECG_CACHE_REPAIR') await cacheApplication();
      port.postMessage({ ready: await cacheIsComplete(), version: VERSION });
    } catch {
      port.postMessage({ ready: false, version: VERSION });
    }
  })());
});
