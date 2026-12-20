/* Shape & Tone: service worker. It saves the app on the phone so it also works offline.
   After you upload a new version of the app, change the number in CACHE (v1 -> v2). */
var CACHE = 'shape-tone-v1';
var FILES = ['./', 'index.html', 'manifest.json', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(FILES.map(function (f) { return c.add(f).catch(function () {}); }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {            // the page itself: newest version if online, saved copy if not
    e.respondWith(
      new Promise(function (resolve) {
        var done = false;
        var timer = setTimeout(function () {
          caches.match('index.html', { ignoreSearch: true }).then(function (hit) { if (hit && !done) { done = true; resolve(hit); } });
        }, 3500);
        fetch(req).then(function (res) {
          clearTimeout(timer);
          if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put('index.html', copy); }); }
          if (!done) { done = true; resolve(res); }
        }).catch(function () {
          clearTimeout(timer);
          caches.match('index.html', { ignoreSearch: true }).then(function (hit) {
            if (!done) { done = true; resolve(hit || new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } })); }
          });
        });
      })
    );
    return;
  }

  e.respondWith(                            // everything else: saved copy first, then the network
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      return hit || fetch(req).then(function (res) {
        if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
        return res;
      });
    })
  );
});
