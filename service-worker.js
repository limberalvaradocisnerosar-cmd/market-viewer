/**
 * Service Worker - Gráfico Simple BTC
 * Estrategia de caché y soporte sin conexión para la PWA.
 */
const NOMBRE_CACHE = 'grafico-simple-btc-v5';

const RECURSOS_ESTATICOS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/css/variables.css',
  '/css/botones.css',
  '/css/styles.css',
  '/js/configuracion.js',
  '/js/servicios-api.js',
  '/js/gestor-grafico.js',
  '/js/interfaz-usuario.js',
  '/js/app.js'
];

self.addEventListener('install', evento => {
  evento.waitUntil(
    caches.open(NOMBRE_CACHE).then(cache => {
      return cache.addAll(RECURSOS_ESTATICOS).catch(err => {
        console.warn('Fallo parcial al almacenar caché:', err);
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', evento => {
  evento.waitUntil(
    caches.keys().then(claves => {
      return Promise.all(
        claves.map(clave => {
          if (clave !== NOMBRE_CACHE) {
            return caches.delete(clave);
          }
        })
      );
    })
  );
  return self.clients.claim();
});

self.addEventListener('fetch', evento => {
  if (evento.request.method !== 'GET') {
    return;
  }

  const url = new URL(evento.request.url);

  // No interceptar llamadas a APIs externas
  if (url.origin !== location.origin) {
    return;
  }

  if (RECURSOS_ESTATICOS.includes(url.pathname) || url.pathname === '/') {
    evento.respondWith(
      caches.match(evento.request).then(respuestaCache => {
        return respuestaCache || fetch(evento.request).then(respuestaRed => {
          const clon = respuestaRed.clone();
          caches.open(NOMBRE_CACHE).then(cache => cache.put(evento.request, clon));
          return respuestaRed;
        });
      })
    );
  } else {
    evento.respondWith(fetch(evento.request));
  }
});
