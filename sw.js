const CACHE_NAME = 'stt-app-v1';
const ASSETS = ['./', './index.html', './manifest.json'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || e.request.url.includes('generativelanguage.googleapis.com')) return;
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});