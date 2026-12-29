/* LorFab Photos service worker v131: precache leggera.
   HTML network-first; asset versionati, WebP e font cache-first;
   JS/CSS/JSON senza versione network-first.
   Mai in cache: Brevo, Behold, Umami e altri domini esterni. */
const CACHE = 'lorfab-v131';
const SHELL = ['/', '/en/', '/bundle.css?v=131', '/plugin.js?v=131',
  '/manifest.webmanifest', '/assets/logo-lorfab.webp',
  '/hero/petra-720.webp', '/icons/icon-192.png',
  '/icons/icon-512.png', '/assets/bandiera-lodi.svg'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => Promise.all(SHELL.map((u) =>
      c.add(u).catch(() => null))))
    .then(() => self.skipWaiting()));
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
  if (url.origin !== self.location.origin) return;
  const isHtml = req.mode === 'navigate' ||
    (req.headers.get('accept') || '').includes('text/html');
  const versionato = url.searchParams.has('v');
  const statico = /\.(?:webp|woff2?|png|jpe?g|svg|ico)$/
    .test(url.pathname);
  if (isHtml || (!versionato && /\.(?:js|css|json)$/
      .test(url.pathname))) {
    e.respondWith(fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy));
      return res;
    }).catch(() => caches.match(req).then((hit) => hit ||
      caches.match(url.pathname.startsWith('/en/') ? '/en/' : '/'))));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit ||
    fetch(req).then((res) => {
      if (res.ok && (versionato || statico)) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    })));
});
