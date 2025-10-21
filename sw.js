// ------------ 4-PROGRAMACIÓN PRINCIPAL DE SERVICE WORKERS ---------------------
// Asignar nombre y versión de cache
const CACHE_NAME = 'v1_cache_Ada_Mless_PWA';
// Ficheros a cachear en la App, aquí defines qué archivos se guardarán en la caché del navegador 
// para que tu aplicación funcione sin conexión (offline).
var urlsToCache = [
    './',                    // la raíz (index.html)
    './Index.html',          // archivo principal
    './manifest.json',       // manifiesto de la app
    './css/styles.css',     // estilos
    './sw.js'           // script principal
];
//Evento de instalación: cachear archivos
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Archivos en caché correctamente');
                return cache.addAll(urlsToCache);
            })
            .catch(err => console.log('Error al cachear', err))
    );
});
//✅Siempre usa rutas relativas (./archivo.html, ./css/style.css), 
// no absolutas (http://...).

//✅Cada vez que actualices archivos importantes, cambia la versión del 
// caché (v2_cache_...) para que el navegador descargue la nueva versión.