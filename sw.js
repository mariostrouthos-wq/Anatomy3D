/* Service worker: η εφαρμογή δουλεύει χωρίς ίντερνετ μετά την πρώτη φόρτωση. */
const VERSION = 'anatomy3d-v149';
// Τα αρχεία κώδικα έχουν ?v=… στο index.html· άλλαξέ το και εδώ (AV) σε κάθε έκδοση.
const AV = '149';
const CORE = ['./', './index.html', './manifest.webmanifest',
  ...['js/ui-el.js', 'js/regions.js', 'js/muscles.js', 'js/blood.js', 'js/app.js', 'js/ref.js', 'js/sources.js', 'js/review.js', 'js/clinic.js', 'js/sheet.js', 'js/lodw.js', 'css/app.css', 'css/sheet.css'].map(f => './' + f + '?v=' + AV),
  './css/fonts.css?v=1', ...['three.module.js', 'addons/controls/OrbitControls.js', 'addons/renderers/CSS2DRenderer.js', 'addons/environments/RoomEnvironment.js', 'addons/libs/meshopt_decoder.module.js'].map(f => './js/vendor/three-0.170.0/' + f), './js/vendor/three-mesh-bvh-0.8.3/index.module.js',
  './anatomy2.json', './anatomy2.bin', './js/vendor/meshopt_simplifier.js?v=1',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
// Τα αρχεία γλώσσας (i18n/*.js) αποθηκεύονται όταν ζητηθούν (cache-first παρακάτω).
// Τα όργανα κατεβαίνουν όταν τα ανοίξει ο χρήστης· τα κρατάμε στο παρασκήνιο για offline.
const LATER = ['./s.html', './js/vendor/fflate.js?v=1', './js/vendor/qrcode.js?v=1', './rehab/vid.js?v=1', './rehab/vidmap.js?v=1', './ao2.bin', './organs.json', './organs.bin', './extra.json', './extra.bin'];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(CORE);
    self.skipWaiting();
    // όχι await: δεν καθυστερούμε την εγκατάσταση για τα 1,5 MB των οργάνων
    Promise.all(LATER.map(u => c.add(u).catch(() => {})));
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Η σελίδα: πρώτα δίκτυο (για ενημερώσεις), αλλιώς η αποθηκευμένη.
  if (req.mode === 'navigate') {
    // οι σελίδες ενσωμάτωσης ζητούνται πάντα από το δίκτυο
    if (/\/embed(-code)?(\.html)?$/.test(url.pathname)) return;
    // το φύλλο του ασθενή (s.html) είναι άλλη σελίδα: δεν αποθηκεύεται στη θέση του index.html
    const page = /\/s(\.html)?$/.test(url.pathname) ? './s.html' : './index.html';
    e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(VERSION).then(c => c.put(page, cp)); return r; })
      .catch(async () => (await caches.match(req, {ignoreSearch: true})) || caches.match(page)));
    return;
  }
  // Δεδομένα, εικονίδια, βιβλιοθήκες, γραμματοσειρές: πρώτα η μνήμη, αλλιώς δίκτυο και αποθήκευση.
  e.respondWith((async () => {
    // Κώδικας (.js/.css) με ?v=: ταιριάζει μόνο η ίδια έκδοση, ώστε νέα σελίδα να μη πάρει παλιό κώδικα.
    const code = /\.(js|css)$/.test(url.pathname) && url.search;
    const hit = await caches.match(req, {ignoreSearch: !code});
    if (hit) return hit;
    const r = await fetch(req);
    if (r.ok) { const cp = r.clone(); caches.open(VERSION).then(c => c.put(req, cp)); }
    return r;
  })());
});
