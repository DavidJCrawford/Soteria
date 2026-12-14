// Offline support: network first for fresh updates, cache fallback when offline.
// Every GitHub Pages site of this account shares one origin, and so one set of caches. Name ours with
// a prefix and only ever delete our own old versions.
const PREFIX = 'soteria-';
const CACHE = PREFIX + 'v5';
const CORE = ['./', 'index.html', 'css/style.css', 'js/app.js', 'js/store.js', 'js/game.js', 'js/learn.js', 'js/recall.js', 'js/sound.js', 'js/skills.js', 'js/certs.js', 'js/cases.js', 'js/util.js', 'js/songs.js', 'js/arcade.js', 'js/cruiser.js', 'js/matrix.js', 'js/device.js', 'js/content/u1-foundations.js', 'js/content/u2-practitioner.js', 'js/content/u3-professional.js', 'js/content/u4-specialist.js', 'js/content/u5-expert.js', 'js/content/recall.js', 'assets/icon.svg', 'assets/icon-180.png', 'assets/icon-192.png', 'assets/icon-512.png', 'assets/favicon-32.png', 'assets/favicon-16.png', 'manifest.webmanifest', 'assets/fonts/inter-latin-wght-normal.woff2', 'assets/fonts/newsreader-latin-opsz-normal.woff2', 'assets/fonts/newsreader-latin-opsz-italic.woff2', 'assets/fonts/ibm-plex-mono-latin-400-normal.woff2', 'assets/fonts/ibm-plex-mono-latin-500-normal.woff2', 'assets/fonts/ibm-plex-mono-latin-600-normal.woff2'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// On a slow network, use the cached copy after this long (patchy Wi-Fi or mobile data). With nothing
// cached yet (the very first visit) it keeps waiting for the network instead.
const NETWORK_WAIT = 4000;

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const req = e.request;
  const cached = () => caches.match(req).then((m) => m || (req.mode === 'navigate' ? caches.match('index.html') : undefined));
  // Revalidate with the server each time so a new release never mixes fresh and stale files.
  const net = fetch(new URL(req.url).origin === location.origin ? req.url : req, { cache: 'no-cache' }).then((res) => {
    // Only keep good answers: a 404 or a server error mid-deploy must not replace a working copy.
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  });
  net.catch(() => {});
  const fresh = net.then((res) => (res.ok ? res : cached().then((m) => m || res)));
  const slow = new Promise((r) => setTimeout(r, NETWORK_WAIT)).then(cached).then((m) => m || fresh);
  e.respondWith(Promise.race([fresh, slow]).catch(() => cached().then((m) => m || Response.error())));
});
