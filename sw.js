// Réseau d'abord, cache en secours : l'appli s'ouvre aussi sans connexion.
const V = 'chasseur-2';
const SHELL = ['./', 'app.js', 'concours.json', 'manifest.webmanifest', 'fonts/gabarito-latin-wght-normal.woff2', 'fonts/figtree-latin-wght-normal.woff2', 'icons/icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('chasseur-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const key = e.request.mode === 'navigate' && u.pathname === new URL('./', location).pathname ? './' : u.pathname;
  e.respondWith((async () => {
    const c = await caches.open(V), hit = await c.match(key);
    const net = fetch(e.request.url, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(key, r.clone()); return r; });
    if (!hit) return net;
    e.waitUntil(net.catch(() => {}));
    return Promise.race([net.then(r => r.ok ? r : hit).catch(() => hit), new Promise(r => setTimeout(() => r(hit), 2500))]);
  })());
});
