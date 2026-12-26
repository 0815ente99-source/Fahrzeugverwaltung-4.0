const CACHE='fuhrpark-cloud-test-v59-offline-queue';
const ASSETS=['./','./index.html','./manifest.webmanifest','./apple-touch-icon-v58.png','./icon-192-v58-iosfix.png','./icon-512-v58-iosfix.png','./favicon-v58.png'];

self.addEventListener('install',event=>{
  event.waitUntil(
    caches.open(CACHE)
      .then(cache=>cache.addAll(ASSETS))
      .then(()=>self.skipWaiting())
  );
});

self.addEventListener('activate',event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(key=>key.startsWith('fuhrpark-cloud-test-')&&key!==CACHE).map(key=>caches.delete(key))))
      .then(()=>self.clients.claim())
  );
});

// Wichtig: Supabase/API-Aufrufe und alle fremden Domains grundsätzlich NICHT cachen.
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET') return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin) return;

  const isAppAsset=ASSETS.some(asset=>{
    const assetUrl=new URL(asset,self.location.href);
    return url.href===assetUrl.href;
  });

  if(request.mode==='navigate'){
    event.respondWith(
      fetch(request).then(response=>{
        const copy=response.clone();
        caches.open(CACHE).then(cache=>cache.put('./index.html',copy));
        return response;
      }).catch(()=>caches.match('./index.html'))
    );
    return;
  }

  if(isAppAsset){
    event.respondWith(
      caches.match(request).then(cached=>cached||fetch(request).then(response=>{
        if(response.ok){
          const copy=response.clone();
          caches.open(CACHE).then(cache=>cache.put(request,copy));
        }
        return response;
      }))
    );
  }
});

self.addEventListener('notificationclick',event=>{
  event.notification.close();
  event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(clients=>{
    for(const client of clients){if('focus' in client)return client.focus();}
    if(self.clients.openWindow)return self.clients.openWindow('./');
  }));
});

// Keine Hintergrundprüfung von Fahrzeugterminen: Fuhrparkdaten werden nicht lokal gespeichert.
// Periodic background sync is intentionally disabled in Cloud-only mode.
self.addEventListener('periodicsync',event=>{if(event.tag==='fuhrpark-appointment-check')event.waitUntil(checkStoredAppointments().catch(err=>console.warn('Fuhrpark-Hintergrundprüfung fehlgeschlagen',err)));});
