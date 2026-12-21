/* Service worker minimal : sert uniquement à afficher les rappels (notifications).
   Pas de cache ni d'interception des requêtes : l'application se charge toujours depuis le réseau. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    const c = cs.find(x => 'focus' in x);
    return c ? c.focus() : self.clients.openWindow(self.registration.scope);
  }));
});
