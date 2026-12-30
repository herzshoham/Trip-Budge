const C="trip-v1";
const FILES=["./","index.html","manifest.webmanifest","apple-touch-icon.png","icon-192.png"];
self.addEventListener("install",e=>{self.skipWaiting();
  e.waitUntil(caches.open(C).then(c=>Promise.allSettled(FILES.map(f=>c.add(f)))))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
// network first, cached copy when offline
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{
    if(res.ok){const copy=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,copy)))}
    return res;
  }).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||Response.error())));
});
