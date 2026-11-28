// Offline cache for Aishwarya Bill. Bump VERSION when files change.
const VERSION = 'ab-v1.0.0';
const FILES = ['./','index.html','style.css','app.js','config.js','manifest.webmanifest',
  'vendor/xlsx.core.min.js','vendor/firebase-app-compat.js','vendor/firebase-auth-compat.js','vendor/firebase-firestore-compat.js',
  'fonts/nsd-devanagari-400.woff2','fonts/nsd-devanagari-700.woff2','fonts/nsd-latin-400.woff2','fonts/nsd-latin-700.woff2',
  'icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // Firebase traffic goes straight to the network
  // network first for the page and code (so updates arrive), cache first for the rest
  const fresh = /\/$|\.html$|app\.js$|config\.js$|style\.css$/.test(u.pathname);
  if (fresh) {
    e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(VERSION).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request, {ignoreSearch:true}).then(r => r || caches.match('index.html'))));
  } else {
    e.respondWith(caches.match(e.request, {ignoreSearch:true}).then(r => r || fetch(e.request)));
  }
});
