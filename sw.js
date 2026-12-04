/* App Hub — offline shell. Bump CACHE only when a shell file changes.
   apps.js is fetched network-first, so adding an app to apps.js shows up
   without touching this file. */
var CACHE = 'apphub-v4';
var SHELL = [
    './',
    './index.html',
    './style.css',
    './app.js',
    './apps.js',
    './manifest.webmanifest',
    './icon-192.png',
    './icon-512.png'
];

self.addEventListener('install', function (event) {
    event.waitUntil(caches.open(CACHE).then(function (cache) {
        return cache.addAll(SHELL);
    }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (event) {
    event.waitUntil(caches.keys().then(function (keys) {
        /* Only touch App Hub's own caches: this origin also holds kanz-fatiha
           and the wird downloads, and those must never be wiped from here. */
        return Promise.all(keys.filter(function (k) {
            return k.indexOf('apphub-') === 0 && k !== CACHE;
        }).map(function (k) {
            return caches.delete(k);
        }));
    }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (event) {
    var req = event.request;
    if (req.method !== 'GET') return;
    var url = new URL(req.url);
    if (url.origin !== self.location.origin) return;

    if (url.pathname.endsWith('/apps.js')) {
        event.respondWith(fetch(req).then(function (res) {
            var copy = res.clone();
            caches.open(CACHE).then(function (c) { c.put(req, copy); });
            return res;
        }).catch(function () {
            return caches.match(req);
        }));
        return;
    }

    event.respondWith(caches.match(req).then(function (hit) {
        return hit || fetch(req).then(function (res) {
            if (res && res.ok && url.origin === self.location.origin) {
                var copy = res.clone();
                caches.open(CACHE).then(function (c) { c.put(req, copy); });
            }
            return res;
        });
    }).catch(function () {
        if (req.mode === 'navigate') return caches.match('./index.html');
    }));
});
