const CACHE='excretory-m8-312da3de20';
const ASSETS=["./","./index.html","./manifest.webmanifest","./assets/styles.86269bdb5f.css","./assets/three.9274bbcec8.min.js","./assets/app.b27ad2b488.js","./assets/head.8bc5454af4.bin","./assets/icon.svg"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(xs=>Promise.all(xs.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r;})));});
