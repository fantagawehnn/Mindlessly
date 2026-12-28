const F=["./", "index.html", "manifest.json", "icon.png", "icon192.png", "maskable.png", "lib/YoungSerif-OFL.txt", "lib/pdf.worker.min.mjs", "lib/jszip.min.js", "lib/InstrumentSans-Regular.ttf", "lib/InstrumentSans-Bold.ttf", "lib/InstrumentSans-OFL.txt", "lib/YoungSerif-Regular.ttf", "lib/pdf.min.mjs"],V='mindlessly-v8';
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V&&n!=='ocr').map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
if(/jsdelivr\.net|projectnaptha\.com/.test(u.host))e.respondWith(caches.open('ocr').then(async c=>(await c.match(e.request))||fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r})));
else if(u.origin===location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
