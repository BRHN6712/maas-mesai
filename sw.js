const CACHE_NAME = 'salary-tracker-v1';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

// Service Worker Kurulumu (Install Event)
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Static assets cached successfully.');
        return cache.addAll(ASSETS);
      })
      .then(() => self.skipWaiting())
  );
});

// Service Worker Aktivasyonu (Activate Event)
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            console.log('Clearing old cache:', cache);
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// İstekleri Yakalama (Fetch Event)
self.addEventListener('fetch', (event) => {
  // Yalnızca aynı kök dizindeki (origin) istekleri önbelleğe al
  if (event.request.url.startsWith(self.location.origin)) {
    event.respondWith(
      caches.match(event.request)
        .then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }
          return fetch(event.request).then((response) => {
            // Geçerli bir yanıt aldığımızdan emin olalım
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }
            // Yanıtı klonlayıp önbelleğe ekleyelim
            const responseToCache = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
            return response;
          });
        })
    );
  }
});
