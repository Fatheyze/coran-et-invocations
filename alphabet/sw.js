/* Service worker : met l'app en cache pour qu'elle marche hors ligne.
   Change VERSION à chaque mise à jour des fichiers. */
const VERSION = 'iqra-v29';
const CORE = ['./', 'index.html', 'app.css', 'app.js', 'data.js', 'store.js', 'config.js', 'account.js', 'audio.js', 'coran.js', 'vocab-data.js', 'vocab.js', 'vocab.css', 'coran/sourates.js', 'gram-data.js', 'grammaire.js', 'grammaire.css', 'phrases-data.js', 'phrases.js', 'phrases.css', 'traduction-data.js', 'traduction.js', 'traduction.css', 'onboarding.js', 'onboarding.css', 'mot-du-jour.js', 'mot-du-jour.css', 'alphabet-formes.js', 'alphabet-formes.css', 'decoupe.js', 'decoupe.css', 'coran-quiz.js', 'coran-quiz.css', 'carrousel.js', 'carrousel.css', 'manifest.webmanifest', 'survie.js', 'survie.css', 'entrainement.js', 'entrainement.css', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Polices Google : cache d'abord
  if (url.host.includes('fonts.googleapis.com') || url.host.includes('fonts.gstatic.com')) {
    e.respondWith(caches.open(VERSION).then(c => c.match(req).then(hit => hit || fetch(req).then(res => { c.put(req, res.clone()); return res; }))));
    return;
  }
  if (url.origin !== location.origin) return;
  // Fichiers de l'app : réseau d'abord (pour les mises à jour), cache si hors ligne
  e.respondWith(fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match('index.html'))));
});
