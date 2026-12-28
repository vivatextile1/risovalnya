// сохраняет приложение на телефоне: сеть в первую очередь, без сети - из памяти
const C='chitalochka-2',F=['./','data.js','stickers.js','pet.js','manifest.json','icon-180.png','icon-512.png','n-cyr.woff2','n-lat.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('risovalnya-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.location.origin))return;
 if(new URL(q.url).pathname.startsWith('/chitalochka'))return;
 if(new URL(q.url).pathname.startsWith('/chitalochka'))return;
 if(new URL(q.url).pathname.startsWith('/chitalochka'))return;
 if(new URL(q.url).pathname.startsWith('/chitalochka'))return;
 if(new URL(q.url).pathname.startsWith('/chitalochka'))return;
 if(new URL(q.url).pathname.startsWith('/chitalochka'))return;
 e.respondWith(fetch(q).then(r=>{if(r.ok&&!r.redirected){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r}).catch(async()=>await (await caches.open(C)).match(q)||(q.mode==='navigate'?(await caches.open(C)).match('./'):Response.error())))});
