/* Lookout offline shell. Bump VERSION whenever index.html changes: the browser only updates a worker whose bytes differ.
   - Same-origin page navigations are served from this release's own cache (cache-first, query previews included); nothing else is cached.
   - Weather/Kp and every other request go straight to the network, untouched.
   - Install fetches the whole shell fresh and fails (keeping the old release) if anything is wrong. No skipWaiting/clients.claim: a running
     page is never swapped under itself; the new release takes over when every Lookout tab has closed (next launch).
   - Old caches of this app are deleted only after this release activates. */
const VERSION = 'p1-09a-51', PREFIX = 'lookout-shell-', CACHE = PREFIX + VERSION;

self.addEventListener('install', e => e.waitUntil((async () => {
  const r = await fetch(new Request('./index.html', { cache: 'reload' }));
  if (!r.ok) throw new Error('shell fetch failed: ' + r.status);
  const c = await caches.open(CACHE);
  await c.put('./index.html', r.clone()); await c.put('./', r);
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(PREFIX) && k !== CACHE) await caches.delete(k);
})()));

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || req.mode !== 'navigate' || url.origin !== location.origin) return;
  const scope = new URL('./', location.href).pathname;
  if (url.pathname !== scope && url.pathname !== scope + 'index.html') return;                     // only Lookout's own page
  e.respondWith((async () => {
    const c = await caches.open(CACHE), hit = await c.match(url.pathname === scope ? './' : './index.html', { ignoreSearch: true });
    if (hit) return hit;                                                                            // query previews reuse the shell read-only
    return fetch(req);                                                                              // cache evicted: fall back to the network, store nothing
  })());
});
