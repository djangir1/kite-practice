/* Opens the app from the device. It never looks for a newer version: that happens only when a grown-up presses Update in the app.
   Keep this file the same in every release, so that a browser that re-reads it finds nothing new. */
const CORE = 'kite-core', FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CORE).then(async c => { if (!await c.match('./')) await c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))); return self.skipWaiting(); })));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin) return;
  const page = r.mode === 'navigate' && u.pathname === new URL('./', self.registration.scope).pathname;
  e.respondWith(caches.open(u.pathname.includes('/voice/') ? 'kite-voice' : CORE).then(c => c.match(page ? './' : r)).then(x => x || fetch(r)));
});
