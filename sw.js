// сохраняет приложение на телефоне: сеть в первую очередь, без сети - из памяти
const C='risovalnya-1',F=['./','manifest.json','icon-180.png','icon-512.png','f-cyrillic-400.woff2','f-cyrillic-700.woff2','f-latin-400.woff2','f-latin-700.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('risovalnya-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.location.origin))return;
 if(new URL(q.url).pathname.startsWith('/chitalochka'))return;
 if(new URL(q.url).pathname.startsWith('/chitalochka'))return;
 if(new URL(q.url).pathname.startsWith('/chitalochka'))return;
 if(new URL(q.url).pathname.startsWith('/chitalochka'))return;
 if(new URL(q.url).pathname.startsWith('/chitalochka'))return;
 if(new URL(q.url).pathname.startsWith('/chitalochka'))return;
 if(new URL(q.url).pathname.startsWith('/chitalochka'))return;
 e.respondWith(fetch(q).then(r=>{if(r.ok&&!r.redirected){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r}).catch(async()=>await caches.match(q)||(q.mode==='navigate'?caches.match('./'):Response.error())))});
