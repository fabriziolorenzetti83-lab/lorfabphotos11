/* LorFab Photos service worker v40: app-shell + pagine visitate offline.
   HTML network-first, asset statici cache-first.
   Mai in cache: Brevo, Behold, Umami e altri domini esterni. */
const CACHE = 'lorfab-v121';
const SHELL = ['/', '/index.html', '/en/destinations.html', '/destinazioni.html', '/en/explore.html', '/esplora.html', '/fonts/saira-stencil-one.woff2', '/fonts/lorfab-display.woff2', '/giochi.js', '/giochi.css', '/en/games.html', '/giochi.html', '/en/stories.html', '/storie.html', '/en/instagram.html', '/instagram.html', '/esperienza.js', '/esperienza.css', '/en/experience.html', '/esperienza.html', '/en/', '/en/index.html', '/style.css',
  '/plugin.css', '/plugin.js', '/manifest.webmanifest',
  '/assets/logo-lorfab.webp', '/icons/icon-192.png', '/icons/icon-512.png',
  '/icons/icon-maskable-512.png', '/icons/apple-touch-icon.png',
  '/flags/it.png', '/flags/gb.png', '/assets/bandiera-lodi.svg'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // esterni: rete, mai cache
  const isCode = /\.(?:js|css|json)$/.test(url.pathname);
  const isHtml = req.mode === 'navigate' ||
    (req.headers.get('accept') || '').includes('text/html');
  if (isHtml || isCode) {
    e.respondWith(fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy));
      return res;
    }).catch(() => caches.match(req).then((hit) => hit ||
      caches.match(url.pathname.startsWith('/en/') ? '/en/index.html' : '/index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  })));
});
