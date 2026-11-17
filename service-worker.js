/**
 * Service Worker - Market Viewer
 * Proporciona soporte sin conexión (offline) y caché de recursos estáticos para la PWA.
 */
const NOMBRE_CACHE = 'market-viewer-v2';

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

// Instalación del Service Worker y precaché de recursos esenciales
self.addEventListener('install', eventoInstalacion => {
  eventoInstalacion.waitUntil(
    caches.open(NOMBRE_CACHE).then(cacheAbierta => {
      return cacheAbierta.addAll(RECURSOS_ESTATICOS).catch(errorCache => {
        console.warn('Fallo parcial al almacenar recursos en caché:', errorCache);
      });
    })
  );
  self.skipWaiting();
});

// Activación y limpieza de versiones antiguas de caché
self.addEventListener('activate', eventoActivacion => {
  eventoActivacion.waitUntil(
    caches.keys().then(clavesCache => {
      return Promise.all(
        clavesCache.map(clave => {
          if (clave !== NOMBRE_CACHE) {
            return caches.delete(clave);
          }
        })
      );
    })
  );
  return self.clients.claim();
});

// Intercepción de solicitudes de red
self.addEventListener('fetch', eventoPeticion => {
  if (eventoPeticion.request.method !== 'GET') {
    return;
  }

  const urlPeticion = new URL(eventoPeticion.request.url);

  // Ignorar peticiones a orígenes cruzados (como TradingView o Binance)
  if (urlPeticion.origin !== location.origin) {
    return;
  }

  // Responder desde caché si es un recurso estático o realizar fetch
  if (RECURSOS_ESTATICOS.includes(urlPeticion.pathname) || urlPeticion.pathname === '/') {
    eventoPeticion.respondWith(
      caches.match(eventoPeticion.request).then(respuestaEnCache => {
        return respuestaEnCache || fetch(eventoPeticion.request).then(respuestaRed => {
          const clonParaCache = respuestaRed.clone();
          caches.open(NOMBRE_CACHE).then(cacheAbierta => {
            cacheAbierta.put(eventoPeticion.request, clonParaCache);
          });
          return respuestaRed;
        });
      })
    );
  } else {
    eventoPeticion.respondWith(fetch(eventoPeticion.request));
  }
});
