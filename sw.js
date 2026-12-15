/* Service worker for the installable / offline app (GitHub Pages only — never registered inside Claude).
   - App shell (page, leaflets): network first, so updates show at once; cached copy when offline.
   - lib/ and icons: cache first (they rarely change; bump VERSION when they do).
   - data/: stale-while-revalidate — opens instantly from the cached copy, then refreshes it in the background.
   - Google Fonts: stale-while-revalidate, so the typeface also works offline.
   Bump VERSION whenever SHELL or lib/ files change. */
const VERSION = 'rx-2026-12-15a';
const SHELL = ['./', 'index.html', 'handouts.js', 'handouts2.js', 'handouts-auto.js', 'flags.js', 'practice.js', 'manifest.webmanifest',
  'i18n/fr.js', 'i18n/zh.js', 'i18n/pa.js', 'i18n/ta.js', 'i18n/ar.js', 'i18n/tl.js', 'i18n/ur.js', 'i18n/es.js',
  'lib/qrcode.js', 'lib/html2canvas.min.js', 'lib/jspdf.umd.min.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];
const DATA = ['data/products.json', 'data/odb.json', 'data/shortages.json', 'data/alerts.json'];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(SHELL);
    // Data is big; a failure here must not block installing the app.
    await Promise.all(DATA.map(u => c.add(u).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('rx-') && k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

async function networkFirst(req, fallbackUrl) {
  const c = await caches.open(VERSION);
  try {
    const r = await Promise.race([fetch(req), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 5000))]);
    if (r && r.ok) { c.put(fallbackUrl || req, r.clone()); return r; }
    if (r) { const hit = await c.match(fallbackUrl || req, { ignoreSearch: true }); return hit || r; }
  } catch (e) { /* offline or slow: use the cache */ }
  const hit = await c.match(fallbackUrl || req, { ignoreSearch: true });
  return hit || new Response('Offline and not cached yet.', { status: 503, headers: { 'Content-Type': 'text/plain' } });
}

async function staleWhileRevalidate(e, cacheName) {
  const c = await caches.open(cacheName);
  const hit = await c.match(e.request);
  const net = fetch(e.request).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(e.request, r.clone()); return r; })
    .catch(() => null);
  if (hit) { e.waitUntil(net); return hit; }
  return (await net) || new Response('', { status: 504 });
}

async function cacheFirst(req) {
  const c = await caches.open(VERSION);
  const hit = await c.match(req, { ignoreSearch: true });
  if (hit) return hit;
  const r = await fetch(req);
  if (r.ok) c.put(req, r.clone());
  return r;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (FONT_HOSTS.includes(url.hostname)) { e.respondWith(staleWhileRevalidate(e, 'rx-fonts')); return; }
  if (url.origin !== self.location.origin) return;
  const scope = new URL(self.registration.scope);
  const path = url.pathname.slice(scope.pathname.length);
  if (req.mode === 'navigate') { e.respondWith(networkFirst(req, new URL('./', scope).href)); return; }
  if (path.startsWith('data/')) { e.respondWith(staleWhileRevalidate(e, VERSION)); return; }
  if (path.startsWith('lib/') || path.startsWith('icons/')) { e.respondWith(cacheFirst(req)); return; }
  e.respondWith(networkFirst(req));
});
