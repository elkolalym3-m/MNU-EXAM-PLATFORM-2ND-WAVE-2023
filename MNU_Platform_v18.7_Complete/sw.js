const CACHE_NAME = 'mnu-pharmacy-v116';
const PDF_CACHE = 'mnu-pdfs-v4';
const CDN_HOSTS = new Set();

// Slim, high-priority App Shell precache (~580 KB -> fast SW install & zero 4G congestion)
// Heavy optional assets (512px icons, pdf-reader, PDF.js runtime, completed subjects) cache on first use inside CACHE_NAME.
const CORE_PRECACHE = [
  './',
  './index.html',
  './manifest.json',
  './styles.css?v=116',
  './js/fx-engine.js?v=116',
  './js/app.js?v=116',
  './favicon-32.png?v=116',
  './assets/mnu-logo.webp?v=116',
  './assets/clinical-pharmacy-practice.webp?v=116',
  './assets/exam-schedule.webp?v=116',
  './assets/medical-microbiology.webp?v=116',
  './assets/pharmacology-3.webp?v=116',
  './assets/medicinal-chemistry-1.webp?v=116',
  './assets/phytotherapy.webp?v=116',
  './assets/food-analysis.webp?v=116',
  './assets/advanced-drug-delivery.webp?v=116',
  './assets/final-exam.webp?v=116',
  './assets/doctor-bank.webp?v=116',
  './assets/my-mistakes.webp?v=116',
  './fonts/plus-jakarta-sans-latin.woff2',
  './fonts/cinzel-latin.woff2',
  './fonts/cairo-arabic.woff2',
  './fonts/cairo-latin.woff2',
  './data/clinical-pharmacy-practice.js?v=116'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.allSettled(
        CORE_PRECACHE.map((url) =>
          fetch(url, { cache: 'no-cache' })
            .then((res) => (res && res.status === 200 ? cache.put(url, res) : null))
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
            if (res && res.status === 200) cache.put(event.request, res.clone());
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

  // Immutable versioned assets (?v=..., including /js/pdfjs/?v=...): Cache-First for instant 0ms load
  if (url.searchParams.has('v')) {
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

  // HTML navigation: Network-First with ultra-fast 450ms timeout fallback to cache
  // Guarantees BOTH zero-flash updates on Wi-Fi/4G AND instant <450ms launch for installed PWAs even on slow campus data!
  const isNav = event.request.mode === 'navigate' || (event.request.headers.get('accept') || '').includes('text/html');
  if (isNav) {
    const forceFresh = url.searchParams.has('update') || url.searchParams.has('r');
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) => {
        const netPromise = fetch(event.request, { cache: forceFresh ? 'no-store' : 'no-cache' })
          .then((res) => {
            if (res && res.status === 200) {
              cache.put('./index.html', res.clone());
            }
            return res;
          });

        if (forceFresh) {
          return netPromise.catch(() => cache.match('./index.html').then((r) => r || cache.match('./')));
        }

        return cache.match('./index.html').then((cached) => {
          if (!cached) {
            return netPromise.catch(() => cache.match('./'));
          }
          // Race network against a brisk 450ms cap; if offline, rejects in <2ms -> instant cached shell & animated logo!
          let timerId;
          const timeoutPromise = new Promise((resolve) => {
            timerId = setTimeout(() => resolve(cached), 450);
          });
          event.waitUntil(netPromise.catch(() => null));
          return Promise.race([
            netPromise.then((res) => { clearTimeout(timerId); return res && res.status === 200 ? res : cached; })
              .catch(() => { clearTimeout(timerId); return cached; }),
            timeoutPromise
          ]);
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
