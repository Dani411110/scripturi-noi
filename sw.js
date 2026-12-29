// Numele nu începe cu „scripturi-”: pagina V3, de pe același domeniu, șterge cache-urile cu acel început.
const C="texte-noi-94b7d97a1b";
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.add(new Request("./",{cache:"reload"}))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("texte-noi-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.mode!=="navigate")return;e.respondWith(Promise.race([fetch(e.request,{cache:"no-cache"}),new Promise((_,x)=>setTimeout(()=>x(new Error("lent")),4000))]).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put("./",k)))}return r}).catch(()=>caches.match("./").then(r=>r||fetch(e.request))))});
