const V = 'v1';
const CACHE = [
  '/', '/index.html', '/manifest.json', '/ruslan_akhmerov.vcf',
  '/foto/photo.jpg', '/foto/airusia-icon.png', '/foto/airusy-pxp.png'
];

self.addEventListener('install', e =>
  e.waitUntil(caches.open(V).then(c => c.addAll(CACHE)).then(() => self.skipWaiting()))
);
self.addEventListener('activate', e =>
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== V).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()))
);
self.addEventListener('fetch', e =>
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).catch(() => caches.match('/index.html'))))
);
