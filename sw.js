// Service worker mínimo: permite instalar como app. Não guarda dados do painel (sempre online).
const CACHE = 'gprima-comercial-v1';
const ARQUIVOS = ['./', './index.html', './manifest.webmanifest', './icones/icone-192.png', './icones/icone-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return; // painel do Google: sempre direto da rede
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
