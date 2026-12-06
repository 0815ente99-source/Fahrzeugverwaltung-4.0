// Fuhrpark Cloud Only v53: no offline cache and no local database access.
self.addEventListener('install', event => { self.skipWaiting(); });
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(key => caches.delete(key)));
    const clients = await self.clients.matchAll({type:'window', includeUncontrolled:true});
    await Promise.all(clients.map(client => client.navigate(client.url).catch(()=>{})));
    await self.registration.unregister();
  })());
});
