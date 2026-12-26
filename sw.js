// __VERSIONE__ e __FILE__ sono riempiti dalla build
const APP = 'app-5170fd6380', FILE = ["./","./app.css","./app.js","./archivo-500.woff2","./archivo-700.woff2","./london-180.png","./london-192.png","./london-512.png","./manifest.webmanifest","./maplibre-worker.mjs","./pdf.min.mjs","./pdf.worker.min.mjs","./vie.json"];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(APP);
  await Promise.all(FILE.map(async f => { const r = await fetch(f, { cache: 'reload' }); if (!r.ok) throw new Error(f); await c.put(f, r); }));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('app-') && k !== APP) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/mappa/') || u.pathname.endsWith('contenuti.enc.json')) return;
  e.respondWith((async () => {
    const c = await caches.open(APP);
    const r = await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true });
    return r || fetch(e.request);
  })());
});
