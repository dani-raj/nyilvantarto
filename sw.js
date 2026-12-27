// Offline működés: az alkalmazás fájljait az eszköz helyben eltárolja.
// Adatot nem küld sehova – csak a saját programfájlokat gyorsítótárazza.
const CACHE = 'lili-vagyon-v1';
const FILES = ['./', './index.html', './vagyonnyilvantarto.html', './manifest.webmanifest', './apple-touch-icon.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Először a helyi példányt adja (azonnal, internet nélkül is), a háttérben frissít, ha van net.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (new URL(req.url).pathname.includes('/utazas/')) return; // az utazási oldal mindig a hálózatról jön, ne régi példány
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: true });
    const net = fetch(req).then(res => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});
