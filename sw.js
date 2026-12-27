// __VERSIONE__ e __FILE__ sono riempiti dalla build
const APP = 'app-557b1141f2', FILE = ["./","./app.css","./app.js","./archivo-500.woff2","./archivo-700.woff2","./london-180.png","./london-192.png","./london-512.png","./manifest.webmanifest","./maplibre-worker.mjs","./pdf.min.mjs","./pdf.worker.min.mjs","./vie.json","./foto/abbey-road-f58f9b.jpg","./foto/aereo-fd6550.jpg","./foto/battersea-167a15.jpg","./foto/big-ben-2979e1.jpg","./foto/borough-market-708f7c.jpg","./foto/brick-lane-da01c2.jpg","./foto/british-library-33ebc5.jpg","./foto/british-museum-611eb3.jpg","./foto/buckingham-a52f36.jpg","./foto/bus-12-e0d3a6.jpg","./foto/camden-market-a328eb.jpg","./foto/carnaby-0342e0.jpg","./foto/cena-9ded03.jpg","./foto/chinatown-739522.jpg","./foto/covent-garden-fa717f.jpg","./foto/greenwich-126177.jpg","./foto/hyde-park-77deac.jpg","./foto/leadenhall-d257db.jpg","./foto/leake-street-d1dee9.jpg","./foto/london-eye-fed678.jpg","./foto/maltby-039e68.jpg","./foto/metro-a824f4.jpg","./foto/millennium-bridge-9ce237.jpg","./foto/natale-4fd141.jpg","./foto/natural-history-587474.jpg","./foto/neals-yard-7516c9.jpg","./foto/oggi-f919df.jpg","./foto/parliament-hill-68e8a5.jpg","./foto/piccadilly-216c58.jpg","./foto/portobello-f6f186.jpg","./foto/pub-de659e.jpg","./foto/pullman-05644d.jpg","./foto/sky-garden-48c4ac.jpg","./foto/spitalfields-091733.jpg","./foto/st-katharine-9c132c.jpg","./foto/st-paul-53be40.jpg","./foto/tate-modern-4cd8ee.jpg","./foto/telefono-e6ffc8.jpg","./foto/terrazza-leadenhall-225fc6.jpg","./foto/tower-bridge-6ec373.jpg","./foto/tower-of-london-d71dc5.jpg","./foto/tower-pier-ab017e.jpg","./foto/trafalgar-58cc3c.jpg","./foto/vam-13a170.jpg","./foto/westminster-abbey-65cb0c.jpg","./foto/southbank-979b50.jpg","./foto/skyline-4e9d0a.jpg","./foto/notting-hill-8a7217.jpg","./foto/outernet-6ea84b.jpg"];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(APP);
  await Promise.all(FILE.map(async f => { const r = (f.startsWith('./foto/') && await caches.match(new URL(f, location.href).href)) || await fetch(f, { cache: 'reload' }); if (!r.ok) throw new Error(f); await c.put(f, r); }));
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
