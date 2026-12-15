// BébéSync service worker - offline app shell
const CACHE = 'bebesync-v81';
const ASSETS = [
  '.',
  'index.html',
  'manifest.webmanifest',
  'assets/batia.jpg',
  'firebase-config.js',
  'app-config.js',
  'sync.bundle.js',
  'sync-ui.js',
  'content.js',
  'export.js',
  'push.js',
  'quick.js',
  'sleep.js',
  'vitamins.js',
  'meds.js',
  'trial.js',
  'tip.js',
  'admin-entry.js',
  'photo.js',
  'notify.html',
  'premium-ui.js',
  'reviews.js',
  'price.js',
  'promo.js',
  'migrate.js',
  'car.js',
  'icons/logo.svg',
  'icons/logo.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      /* Tell every open tab a new version took over, so it reloads once and never
         keeps running old JS against new HTML. */
      .then(() => self.clients.matchAll({ type: 'window', includeUncontrolled: true }))
      .then((list) => { list.forEach((c) => c.postMessage({ type: 'bb-update', v: 26 })); })
  );
});

/* v72: network-first, but give up after 4s so a weak connection falls back to the cached copy */
let slowUntil = 0; /* after one timeout, serve cached copies instantly for 2 minutes so a dead link does not cost 4s per file */
function tmo(p, ms) { if (!ms) return p; p.catch(() => {}); return Promise.race([p, new Promise((_, rj) => setTimeout(() => { slowUntil = Date.now() + 120000; rj(new Error('timeout')); }, ms))]); }
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const u = event.request.url;
  if (u.includes('firestore.googleapis.com') || u.includes('identitytoolkit.googleapis.com') || u.includes('securetoken.googleapis.com') || (u.includes('firebase') && new URL(u).origin !== location.origin)) return; /* v72: firebase-config.js is our own file and must work offline */
  if (u.includes('tip.json')) return;
  /* v76: only the app shell (/ or index.html) uses the shell cache. admin.html, notify.html etc. must load as themselves. */
  const navPath = new URL(u).pathname;
  const isShell = navPath.endsWith('/') || navPath.endsWith('/index.html');
  if (event.request.mode === 'navigate' && isShell) {
    if (Date.now() < slowUntil && !u.includes('/lp/')) { event.respondWith(caches.match('index.html').then((c) => c || fetch(event.request))); return; }
    event.respondWith(tmo(fetch(event.request, { cache: 'no-cache' }).then((r) => { if (u.includes('/lp/')) return r; const c = r.clone(); caches.open(CACHE).then((x) => x.put('index.html', c)); return r; }), u.includes('/lp/') ? 0 : 4000).catch(() => caches.match('index.html')));
    return;
  }
  /* v26: same-origin files are network-first and bypass the browser HTTP cache (GitHub Pages
     caches for 10 minutes), so an update lands on the next open. The cache is the offline fallback. */
  const sameOrigin = new URL(event.request.url).origin === location.origin;
  if (Date.now() < slowUntil) {
    event.respondWith(caches.match(event.request, { ignoreSearch: true }).then((cached) => cached || fetch(event.request)));
    return;
  }
  event.respondWith(
    tmo(fetch(event.request, sameOrigin ? { cache: 'no-cache' } : undefined).then((response) => {
      if (response.ok && sameOrigin) {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(event.request, copy));
      }
      return response;
    }), sameOrigin ? 4000 : 0).catch(() => caches.match(event.request, { ignoreSearch: true }).then((cached) => cached || (event.request.mode === 'navigate' ? caches.match('index.html') : undefined)))
  );
});

self.addEventListener('push', (event) => {
  let m = {};
  try { m = event.data ? event.data.json() : {}; } catch (e) { m = {}; }
  const title = m.title || 'BébéSync';
  event.waitUntil(self.registration.showNotification(title, {
    body: m.body || '', dir: m.dir || 'auto', lang: m.lang || '',
    icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', data: { url: './' }
  }));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) { if ('focus' in c) return c.focus(); }
    return self.clients.openWindow('./');
  }));
});
