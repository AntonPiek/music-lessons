const C='lessons-v1',F=['./','manifest.webmanifest','lexend.woff2','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lessons-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Serve the saved copy at once and refresh it in the background.
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;const key=r.mode==='navigate'?'./':r;
e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(key),net=fetch(r).then(x=>{if(x.ok&&!x.redirected)c.put(key,x.clone());return x});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
