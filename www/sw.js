const name='zhiyu-v1'
const files=['./','index.html','style.css?v=1.0.3','lake.png','icon.png','app.webmanifest','app.js?v=1.0.3','cards.json','sql.js','sql-asm.js']
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('zhiyu-')&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{
 if(e.request.mode==='navigate' && e.request.url.startsWith(self.registration.scope)){
  e.respondWith(fetch(e.request).catch(()=>caches.match('./index.html')))
  return
 }
 if(e.request.url.startsWith(self.registration.scope))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))
}
