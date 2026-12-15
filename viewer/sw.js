// EQAA Viewer service worker: หน้าเว็บดึงจากเน็ตก่อน ไม่มีเน็ตใช้ฉบับที่เก็บไว้
const CACHE='eqaa-viewer-gh-v2';
const CORE=['./','./index.html','./manifest.webmanifest','../icon-192.png','../icon-512.png','../apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith('eqaa-viewer')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const u=new URL(req.url);
 const ok=u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!ok||u.pathname.endsWith('/data.json'))return;
 const fresh=req.mode==='navigate'||/\.html$|\/$/.test(u.pathname);
 if(fresh){e.respondWith(fetch(req).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(req,c));return r}).catch(()=>caches.match(req,{ignoreSearch:true})));return}
 e.respondWith(caches.match(req).then(h=>h||fetch(req).then(r=>{if(r&&(r.ok||r.type==='opaque')){const c=r.clone();caches.open(CACHE).then(x=>x.put(req,c))}return r})))});
