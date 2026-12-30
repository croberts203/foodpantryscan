// Newest version when online, saved copy when offline.
const CACHE = 'pantry-39', FILES = ["./", "foods.js", "recipes2.js", "recipes.js", "nutrition.js", "pics.js", "photos.js", "pages.js", "how-long/map.js", "instead-of/map.js", "app.js", "zxing.min.js", "manifest.webmanifest", "icon-192.png", "privacy.html"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache:'reload'}))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('pantry-') && x !== CACHE).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || new URL(e.request.url).pathname.startsWith('/ai/')) return;
  e.respondWith(fetch(e.request, {cache:'no-cache'}).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put(e.request, c))); } return r; }).catch(() => caches.match(e.request, {ignoreSearch:true}))); });
