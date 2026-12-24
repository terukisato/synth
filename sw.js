/* Lets the installed app open without a connection.
   The page itself comes from the network when there is one, so a new version shows up the next
   time the app is opened; with no connection, or a very slow one, the saved copy is used. */
const CACHE = 'shiosai-v1';
const PAGE = './';
const FILES = [PAGE, './manifest.json', './icon-192.png', './icon-512.png'];
const PATIENCE = 3000;           // ms to wait for the network before opening the saved copy

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('shiosai-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Fetch a file and keep a copy of it for next time. */
async function fetchAndSave(request, key) {
  const response = await fetch(request);
  if (response.ok) await (await caches.open(CACHE)).put(key, response.clone());
  return response;
}

self.addEventListener('fetch', e => {
  const { request } = e, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin) return;
  const page = request.mode === 'navigate';
  if (page && url.pathname !== new URL(PAGE, location).pathname && !url.pathname.endsWith('/index.html')) return;
  const key = page ? PAGE : request;
  const network = fetchAndSave(request, key);
  e.waitUntil(network.catch(() => {}));
  e.respondWith((async () => {
    const saved = await caches.match(key);
    if (!saved) return network;
    if (!page) return saved;
    const slow = new Promise(done => setTimeout(done, PATIENCE, saved));
    return Promise.race([network.catch(() => saved), slow]);
  })());
});
