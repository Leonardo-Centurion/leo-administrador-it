// Este archivo reemplaza al "service worker" de una app vieja que estuvo
// publicada antes en esta misma dirección. Borra su memoria guardada y se
// desinstala, para que el navegador muestre la página actual.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((c) => c.navigate(c.url));
  })());
});
