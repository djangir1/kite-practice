/* page first from the device, then a newer page is fetched for next time */
const CORE = 'kite-core', FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CORE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.includes('/voice/')) return e.respondWith(caches.open('kite-voice').then(c => c.match(r)).then(x => x || fetch(r)));
  const key = r.mode === 'navigate' ? './' : r;
  e.respondWith(caches.open(CORE).then(async c => { const old = await c.match(key), fresh = fetch(r).then(x => { if (x.ok) c.put(key, x.clone()); return x; }); if (old) { e.waitUntil(fresh.catch(() => { })); return old; } return fresh; }));
});
