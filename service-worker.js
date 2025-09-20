const CACHE_NAME = 'notas-pwa-v1';
const ARCHIVOS_A_CACHEAR = [
  '/',
  '/index.html',
  '/styles.css',
  '/app.js',
  '/manifest.json'
];
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(ARCHIVOS_A_CACHEAR);
      })
  );
});
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then(respuesta => {
        return respuesta || fetch(event.request);
      })
  );
});
// (Opcional) Limpieza de cachés antiguas al activar
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
    ))
  );
});
