/* Pulse — service worker minimal : app shell hors-ligne */
const VERSION = 'pulse-v17-2';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;

  // Navigation : réseau d'abord (pour recevoir les mises à jour), cache en secours
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  // Assets : cache d'abord
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok && new URL(req.url).origin === location.origin) {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put(req, copy));
      }
      return res;
    }).catch(() => hit))
  );
});

/* ---------- Notifications push ----------
   Regle Apple : chaque push DOIT produire une notification visible, sinon Safari
   revoque l'abonnement. On affiche donc toujours quelque chose, meme en cas d'erreur. */
self.addEventListener('push', (event) => {
  let d = {};
  try { d = event.data ? event.data.json() : {}; }
  catch (e) { d = { body: event.data ? event.data.text() : '' }; }

  const titre = d.title || 'Pulse';
  const options = {
    body: d.body || 'Ta journee t attend.',
    icon: d.icon || './icons/icon-192.png',
    badge: './icons/icon-192.png',
    tag: d.tag || 'pulse',
    renotify: !!d.tag,
    lang: d.lang || 'fr',
    dir: d.lang === 'ar' ? 'rtl' : 'ltr',
    requireInteraction: false,
    data: { url: d.url || './' }
  };

  event.waitUntil(
    self.registration.showNotification(titre, options).catch(() => {
      /* repli : une notification minimale est mieux que rien (iOS) */
      return self.registration.showNotification('Pulse', { body: 'Nouveau rappel', data: { url: './' } });
    })
  );
});

/* Clic sur la notification : on rouvre l'app sur la bonne vue */
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const cible = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if ('focus' in c) { c.postMessage({ pulse: 'open', url: cible }); return c.focus(); }
      }
      if (self.clients.openWindow) return self.clients.openWindow(cible);
    })
  );
});
