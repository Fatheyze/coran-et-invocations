/* Service worker : met l'app en cache pour qu'elle marche hors ligne.
   Change VERSION à chaque mise à jour des fichiers. */
const VERSION = 'iqra-v35';
const SONS = 'iqra-sons'; // les enregistrements ne changent pas : ce cache survit aux mises à jour
const CORE = ['./', 'index.html', 'app.css', 'app.js', 'data.js', 'store.js', 'config.js', 'account.js', 'audio.js', 'coran.js', 'vocab-data.js', 'vocab.js', 'vocab.css', 'coran/sourates.js', 'gram-data.js', 'grammaire.js', 'grammaire.css', 'phrases-data.js', 'phrases.js', 'phrases.css', 'traduction-data.js', 'traduction.js', 'traduction.css', 'onboarding.js', 'onboarding.css', 'mot-du-jour.js', 'mot-du-jour.css', 'alphabet-formes.js', 'alphabet-formes.css', 'decoupe.js', 'decoupe.css', 'coran-quiz.js', 'coran-quiz.css', 'manifest.webmanifest', 'survie.js', 'survie.css', 'revision.js', 'revision.css', 'methode-data.js', 'methode.js', 'methode.css', 'cours-data.js', 'cours.js', 'cours.css', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== SONS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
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
  if (/\/audio\/(homme|femme)\//.test(url.pathname)) { e.respondWith(sonEnCache(req)); return; }
  // Fichiers de l'app : réseau d'abord (pour les mises à jour), cache si hors ligne
  e.respondWith(fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match('index.html'))));
});

// Enregistrements : cache d'abord. Safari demande les sons par morceaux (en-tête Range), on lui répond en 206.
async function sonEnCache(req) {
  const c = await caches.open(SONS);
  let res = await c.match(req.url);
  if (!res) {
    res = await fetch(req.url);
    if (res.status !== 200) return res;
    await c.put(req.url, res.clone()).catch(() => {}); // plus de place : on joue quand même le son
  }
  const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range') || '');
  if (!m) return res;
  const buf = await res.arrayBuffer(), debut = +m[1], fin = m[2] ? Math.min(+m[2], buf.byteLength - 1) : buf.byteLength - 1;
  if (debut >= buf.byteLength) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + buf.byteLength } });
  return new Response(buf.slice(debut, fin + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Length': fin - debut + 1, 'Content-Range': `bytes ${debut}-${fin}/${buf.byteLength}` } });
}
