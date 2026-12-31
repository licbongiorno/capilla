// Service Worker de Capilla Santa Ana — cachea el sitio para uso offline básico.
// Subí el número de versión cada vez que quieras forzar que los visitantes
// descarten el caché viejo y tomen los archivos nuevos.
const CACHE_VERSION = 'capilla-sa-v14';

const PRECACHE_URLS = [
    '/',
    '/index.html',
    '/offline.html',
    '/manifest.json',
    '/icono.png',
    '/icon-192.png',
    '/profundiza/index.html',
    '/ayudanos/index.html',
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_VERSION)
            .then((cache) => cache.addAll(PRECACHE_URLS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((names) => Promise.all(
                names.filter((name) => name !== CACHE_VERSION).map((name) => caches.delete(name))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;

    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;
    // Los videos de la intro se piden por partes: que los maneje el navegador
    if (url.pathname.startsWith('/assets/intro/')) return;

    // Páginas HTML: red primero (contenido siempre fresco), caché como respaldo offline
    if (req.mode === 'navigate' || req.headers.get('accept')?.includes('text/html')) {
        event.respondWith(
            fetch(req)
                .then((res) => {
                    const clone = res.clone();
                    caches.open(CACHE_VERSION).then((cache) => cache.put(req, clone));
                    return res;
                })
                .catch(() => caches.match(req).then((cached) => cached || caches.match('/offline.html')))
        );
        return;
    }

    // Assets estáticos (css, js, imágenes, fuentes): se sirve el caché al instante
    // y en segundo plano se pide la versión nueva (stale-while-revalidate), así
    // los cambios del sitio llegan a quien ya lo visitó sin tener que subir la versión.
    event.respondWith(
        caches.open(CACHE_VERSION).then((cache) =>
            cache.match(req).then((cached) => {
                const network = fetch(req).then((res) => {
                    if (res.ok) cache.put(req, res.clone());
                    return res;
                }).catch(() => cached);
                if (cached) {
                    event.waitUntil(network.catch(() => {}));
                    return cached;
                }
                return network;
            })
        )
    );
});
