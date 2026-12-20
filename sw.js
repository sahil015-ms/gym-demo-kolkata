const V = 'v-b9818bc3';   // ship_app stamps a new value here on every deploy, so browsers always pick up the new version
const SHELL = ['/', '/offline.html', '/style.css', '/app.js', '/manifest.webmanifest', '/icons/icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => Promise.allSettled(SHELL.map(u => c.add(u)))).then(() => self.skipWaiting())));
// A NEW version replaced an older one: drop the old caches and reload open pages ONCE, so the visitor sees the new site at once.
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(async k => {
  const old = k.filter(x => x !== V);
  await Promise.all(old.map(x => caches.delete(x)));
  await self.clients.claim();
  if (old.length) (await self.clients.matchAll({ type: 'window' })).forEach(c => c.navigate(c.url));
})));
// NETWORK FIRST: online visitors always get the latest files; the cache is only the offline fallback.
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  e.respondWith(fetch(u.href, { cache: 'no-cache', credentials: 'same-origin' }).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(V).then(ch => ch.put(e.request, c)); }
    return r;
  }).catch(() => caches.match(e.request).then(r => r || (e.request.mode === 'navigate' ? caches.match('/offline.html') : undefined))));
});
