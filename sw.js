// Hält das leere Programm bereit, damit es auch ohne Internet startet. Neues aus dem Netz geht vor.
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('stammbaum').then(c=>c.addAll(['./','symbol-180.png','app.webmanifest'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(a=>{if(a.ok){const k=a.clone();e.waitUntil(caches.open('stammbaum').then(c=>c.put(e.request,k)))}return a}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
