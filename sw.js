const CACHE_NAME = 'mnu-pharmacy-v181';
const PDF_CACHE = 'mnu-pdfs-v5';
const CDN_HOSTS = new Set();

// Ultra-slim instant-boot App Shell precache (crisp vector UI icons — zero raster icon overhead!)
const CORE_PRECACHE = [
  './',
  './manifest.json?v=181',
  './styles.css?v=181',
  './js/fx-engine.js?v=181',
  './js/app.js?v=181',
  './fonts/unbounded-latin.woff2',
  './fonts/onest-latin.woff2',
  './fonts/atkinson-400.woff2',
  './fonts/atkinson-700.woff2',
  './fonts/plex-arabic-400.woff2',
  './fonts/plex-arabic-500.woff2',
  './fonts/plex-arabic-600.woff2',
  './fonts/plex-arabic-700.woff2',
  './favicon-32.png?v=181',
  './assets/mnu-logo.webp?v=181'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.allSettled(
        CORE_PRECACHE.map((url) =>
          fetch(url, { cache: 'no-cache' })
            .then((res) => (res && res.status === 200 && !res.redirected ? cache.put(url, res) : null))
            .catch(() => null)
        )
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    Promise.all([
      // Purge all old shell caches
      caches.keys().then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_NAME && k !== PDF_CACHE).map((k) => caches.delete(k))
      )),
      // Migrate & reclaim any legacy /js/pdfjs/ entries stored inside persistent PDF_CACHE
      caches.open(PDF_CACHE).then((pdfCache) =>
        pdfCache.keys().then((reqs) => Promise.all(
          reqs.filter((r) => new URL(r.url).pathname.includes('/js/pdfjs/')).map((r) => pdfCache.delete(r))
        ))
      ).catch(() => null)
    ]).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (data.type === 'PURGE_SHELL_CACHE') {
    event.waitUntil(
      caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== PDF_CACHE).map((k) => caches.delete(k))))
    );
  } else if (data.type === 'PURGE_ALL_CACHES') {
    event.waitUntil(caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k)))));
  }
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);

  // Fonts CDN: Stale-While-Revalidate
  if (CDN_HOSTS.has(url.hostname)) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(event.request).then((cached) => {
          const net = fetch(event.request).then((res) => {
            if (res && (res.status === 200 || res.type === 'opaque')) cache.put(event.request, res.clone());
            return res;
          }).catch(() => cached || Response.error());
          return cached || net;
        })
      )
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Never cache HTTP Range partial requests directly (avoids 206 cache errors)
  if (event.request.headers.has('range')) {
    event.respondWith(fetch(event.request));
    return;
  }

  // Persistent Cache-First strictly for lecture PDFs (0ms repeat open & offline slides)
  // Versioned /js/pdfjs/?v=... files are handled below inside CACHE_NAME so old builds purge cleanly on deploy!
  if (url.pathname.includes('/pdfs/')) {
    event.respondWith(
      caches.open(PDF_CACHE).then((cache) =>
        cache.match(event.request, { ignoreSearch: false }).then((cached) => {
          if (cached) return cached;
          return fetch(event.request).then((res) => {
            const ct = (res && res.headers ? (res.headers.get('content-type') || '').toLowerCase() : '');
            if (res && res.status === 200 && ct.includes('application/pdf')) cache.put(event.request, res.clone());
            return res;
          }).catch(() => cached || Response.error());
        })
      )
    );
    return;
  }

  // Always network-fresh for version check and SW script
  if (url.pathname.endsWith('/version.json') || url.pathname.endsWith('/sw.js')) {
    event.respondWith(
      fetch(event.request, { cache: 'no-store' }).catch(() => new Response('{}', {
        status: 503,
        headers: { 'Content-Type': 'application/json' }
      }))
    );
    return;
  }

  // Immutable versioned assets (?v=..., including /js/pdfjs/?v=...) & self-hosted /fonts/: Cache-First for instant 0ms load
  if (url.searchParams.has('v') || url.pathname.includes('/fonts/')) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(event.request).then((cached) => cached || fetch(event.request).then((res) => {
          if (res && res.status === 200) cache.put(event.request, res.clone());
          return res;
        }).catch(() => cached || Response.error()))
      )
    );
    return;
  }

  // HTML navigation: INSTANT Cache-First (0ms PWA open!) + silent background network refresh!
  // Eliminates the blank/black screen wait on installed mobile PWAs; version.json handles seamless auto-updates.
  const isNav = event.request.mode === 'navigate' || (event.request.headers.get('accept') || '').includes('text/html');
  if (isNav) {
    const forceFresh = url.searchParams.has('update') || url.searchParams.has('r');
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) => {
        const netPromise = fetch(event.request, { cache: forceFresh ? 'no-store' : 'no-cache' })
          .then((res) => {
            if (res && res.status === 200 && !res.redirected) {
              cache.put('./', res.clone());
            }
            return res;
          });

        if (forceFresh) {
          return netPromise.catch(() => cache.match('./'));
        }

        return cache.match('./').then((cached) => {
          if (cached) {
            event.waitUntil(netPromise.catch(() => null));
            return cached;
          }
          return netPromise.catch(() => cache.match('./'));
        });
      })
    );
    return;
  }

  // Other unversioned assets: Cache-First with background refresh
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(event.request).then((cached) => {
        const net = fetch(event.request).then((res) => {
          if (res && res.status === 200) cache.put(event.request, res.clone());
          return res;
        }).catch(() => cached || Response.error());
        return cached || net;
      })
    )
  );
});
