/* Offline működés: hálózat előbb, ha nincs (vagy lassú), akkor a tárolt példány. */
const C='teendoim-v1',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('teendoim-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!='GET'||!r.url.startsWith(self.registration.scope))return;
  const key=r.mode=='navigate'?'./':r;
  const net=fetch(r).then(async a=>{if(a.ok)await (await caches.open(C)).put(key,a.clone());return a});
  e.waitUntil(net.catch(()=>{}));
  const old=()=>caches.open(C).then(c=>c.match(key));
  e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,2500))]).catch(async()=>await old()||net));
});
