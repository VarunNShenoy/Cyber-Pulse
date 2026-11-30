/* Cyber Pulse service worker
   - App shell: cache-first (versioned; bump VERSION to refresh)
   - feeds.json: network-first, falls back to last cached copy when offline
   - Navigations: fall back to offline.html if nothing is cached
*/

const VERSION = "v1";
const SHELL_CACHE = `cyberpulse-shell-${VERSION}`;
const DATA_CACHE = `cyberpulse-data-${VERSION}`;

const SHELL_FILES = [
    "./",
    "index.html",
    "style.css",
    "script.js",
    "pwa.js",
    "offline.html",
    "manifest.webmanifest",
    "icons/icon-192.png",
    "icons/icon-512.png",
    "icons/apple-touch-icon.png",
    "icons/favicon-32.png"
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(SHELL_CACHE)
            .then((cache) => cache.addAll(SHELL_FILES))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(
                keys
                    .filter((k) => k.startsWith("cyberpulse-") && k !== SHELL_CACHE && k !== DATA_CACHE)
                    .map((k) => caches.delete(k))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", (event) => {
    const request = event.request;
    if (request.method !== "GET") return;

    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;

    // News data: network-first so users get fresh articles, cache as offline fallback
    if (url.pathname.endsWith("/feeds.json")) {
        event.respondWith(networkFirst(request));
        return;
    }

    // Page navigations: cached shell, else network, else offline page
    if (request.mode === "navigate") {
        event.respondWith(
            caches.match("index.html")
                .then((cached) => cached || fetch(request))
                .catch(() => caches.match("offline.html"))
        );
        return;
    }

    // Static assets: cache-first, then network (and store)
    event.respondWith(
        caches.match(request).then((cached) => {
            if (cached) return cached;
            return fetch(request).then((response) => {
                if (response.ok) {
                    const copy = response.clone();
                    caches.open(SHELL_CACHE).then((cache) => cache.put(request, copy));
                }
                return response;
            });
        })
    );
});

async function networkFirst(request) {
    const cache = await caches.open(DATA_CACHE);
    try {
        const response = await fetch(request, { cache: "no-cache" });
        if (response.ok) cache.put(request, response.clone());
        return response;
    } catch (err) {
        const cached = await cache.match(request);
        if (cached) return cached;
        throw err;
    }
}
