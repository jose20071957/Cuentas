// Guarda la app en el aparato para que funcione sin internet. Los datos NO pasan por aquí.
const CACHE = "cuentas-papa-v51";
const ARCHIVOS = ["./", "index.html", "manifest.json", "icono-192.png", "icono-512.png", "icono-180.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  if (new URL(e.request.url).origin !== location.origin) return;   // Google Drive y demás: no se guardan aquí
  e.respondWith(fetch(e.request.url,{cache:"no-cache"}).then(r => { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
