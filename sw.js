const VERSION='1.0.0-1798380166686',PREFIX='moneydad-rebalance-',CACHE=PREFIX+VERSION;
self.addEventListener('install',event=>event.waitUntil((async()=>{const r=await fetch(new URL('precache.json',self.registration.scope),{cache:'no-store'});const files=await r.json();const cache=await caches.open(CACHE);await cache.addAll(files.map(path=>new URL(path,self.registration.scope).href))})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',event=>{const request=event.request,url=new URL(request.url);if(request.method!=='GET'||url.origin!==location.origin||url.pathname.includes('/api/'))return;
 if(request.mode==='navigate')event.respondWith(fetch(request).catch(()=>caches.match(new URL('index.html',self.registration.scope).href)));
 else event.respondWith(caches.match(request).then(cached=>cached||fetch(request)));
});
