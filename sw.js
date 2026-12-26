// Bewaart de app op het toestel, zodat hij ook zonder internet opent.
const C='polaroid-13',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  const net=()=>fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r});
  // Pagina: eerst internet (nieuwste versie), anders de bewaarde. Rest: eerst bewaard.
  e.respondWith(e.request.mode==='navigate'?net().catch(()=>caches.match('index.html')):caches.match(e.request).then(m=>m||net()))});
