// Service worker: rende l'app disponibile offline.
// Quando modifichi un file dell'app, aumenta VERSION: il telefono scaricherà la nuova versione
// e l'app mostrerà il pulsante "Aggiorna".
const VERSION = 'palestra-v2';
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'fonts.css',
  'Barlow-400.woff2', 'Barlow-500.woff2', 'Barlow-600.woff2', 'Barlow-700.woff2',
  'BarlowCondensed-600.woff2', 'BarlowCondensed-700.woff2', 'BarlowCondensed-800.woff2',
  'icon.svg', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'
];

self.addEventListener('install', e => {
  // Salva un file alla volta: se uno manca, gli altri funzionano lo stesso.
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {})))));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });

// Prima la copia salvata (velocissimo e offline), altrimenti la rete.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => req.mode === 'navigate' ? caches.match('index.html') : Response.error()))
  );
});

// Tocco sulla notifica "Recupero finito": riapre l'app.
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const c = list.find(w => 'focus' in w);
    return c ? c.focus() : self.clients.openWindow('./');
  }));
});
