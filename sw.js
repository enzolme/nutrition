// Garde l'app utilisable hors connexion, en prenant toujours la dernière version quand il y a du réseau.
const CACHE = 'nutrition-v26';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './html5-qrcode.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const old = (await caches.keys()).filter(k => k.startsWith('nutrition-') && k !== CACHE);
    await Promise.all(old.map(k => caches.delete(k)));
    await self.clients.claim();
    // Mise à jour : on recharge la page ouverte pour afficher tout de suite la nouvelle version.
    if (old.length) for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => {});
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Les pierres de Micros ne changent pas : téléchargées une fois, gardées d'une version à l'autre. Changer le nom du cache si on les refait.
  if (new URL(req.url).pathname.includes('/pierres/')) {
    e.respondWith(caches.open('pierres-v1').then(async c => {
      const old = await c.match(req.url); if (old) return old;
      const res = await fetch(req.url); if (res.ok) c.put(req.url, res.clone()); return res;
    }));
    return;
  }
  e.respondWith(
    // no-cache : on revérifie auprès du serveur, sinon GitHub laisse servir l'ancienne version 10 minutes.
    fetch(req.url, { cache: 'no-cache' })
      .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res; })
      .catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
  );
});
