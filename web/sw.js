// hushlock — Service Worker: das Offline-Modul des Tool-Rahmens (Kit kit/widgets/tool-sw.js).
// Die drei Zeilen hier gehören hushlock: CACHE ist der Inhalts-Hash, FILE nennt Release und
// SHA-256 von index.html (LF), womit „Version prüfen“ die gespeicherte Kopie vergleicht. Beide werden
// NICHT von Hand gesetzt (`npm run hushlock:stamp`; `npm run test:hushlock-core` prüft sie). Der Rumpf
// darunter kommt per `node scripts/tool-frame-sync.mjs` aus dem Kit — dort ändern, nicht hier.
const CACHE = 'hushlock-95867e51';
const FILE = { release: '2026.12.19.4', sha256: 'df9e5f1e9cdc768b84010e443082a4971675177ad2db8dce94f916a3ad2f6ad2' };
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png'];
// WIDGET tool-sw v1 · body
/* Cache-first for the tool's own files: after the first visit the tool opens without internet.
   Nothing else is fetched on its own, nothing is sent; only the browser checks this file for a
   new version now and then, which downloads the tool itself.
   Updates follow the choice in ⚙ → Updates. A service worker cannot read localStorage, so the
   page leaves the choice in Cache Storage (PREFS). "Only when I agree": a new version refuses
   to install until the person accepts exactly that version, so new code never runs unasked,
   not even after the app was closed (a waiting worker would take over on the next start). */
const SLUG = CACHE.replace(/-[0-9a-f]+$/, '');
const PREFS = `a2p-prefs-${SLUG}`;
const PREF = (key) => `/__a2p/${key}`;   // same URL for page and worker
const OWN = new RegExp('^' + SLUG + '-[0-9a-f]+$');   // slugs are [a-z0-9-]

async function pref(key) {
  try { const r = await (await caches.open(PREFS)).match(PREF(key)); return r ? await r.text() : ''; } catch { return ''; }
}
async function tell(msg) {
  for (const c of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) c.postMessage(msg);
}

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const update = !!self.registration.active;   // the very first install is never held
    if (update && await pref('mode') !== 'auto' && await pref('accept') !== CACHE) {
      await tell({ a2p: 'held', version: CACHE });
      throw new Error(`${CACHE} waits for the person (⚙ → Updates)`);
    }
    // Past the browser cache: it may keep a file for hours (the site's icons: 4), and an old one
    // stored here would stay until the next version.
    await (await caches.open(CACHE)).addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    // Only this tool's older versions: all tools share one origin and so one Cache Storage.
    for (const k of await caches.keys()) if (k !== CACHE && OWN.test(k)) await caches.delete(k);
    await self.clients.claim();
  })());
});

/* Share target: the tool's manifest (share_target, POST multipart, files param "files") sends
   what was shared in the share sheet (Android) to ./?share-target. It is answered here, on the
   device: kept in Cache Storage (PREFS, /__a2p/shared…), and the tool opens with ?shared=1; the
   page reads it once and deletes it (A2P.onShare). While this worker is in charge the POST never
   reaches the server; only without it (deleted, mid-switch) the browser would send it there. */
async function receiveShare(r) {
  try {
    const form = await r.formData();
    const c = await caches.open(PREFS);
    for (const k of await c.keys()) if (new URL(k.url).pathname.startsWith(PREF('shared'))) await c.delete(k);
    const files = [];
    for (const f of form.getAll('files')) {
      if (typeof f === 'string') continue;
      const key = PREF(`shared-${files.length}`);
      await c.put(key, new Response(f));
      files.push({ key, name: f.name, type: f.type });
    }
    const s = (k) => String(form.get(k) || '');
    await c.put(PREF('shared'), new Response(JSON.stringify({ title: s('title'), text: s('text'), url: s('url'), files })));
  } catch { /* nothing usable: the tool simply opens */ }
  return Response.redirect(new URL('./?shared=1', self.registration.scope).href, 303);
}

self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method === 'POST' && new URL(r.url).searchParams.has('share-target')) { e.respondWith(receiveShare(r)); return; }
  if (r.method !== 'GET') return;
  e.respondWith((async () => {
    // A page address with ?lang=… is the same page: it opens from the cache offline, too.
    const hit = await (await caches.open(CACHE)).match(r, { ignoreSearch: r.mode === 'navigate' });
    return hit || fetch(r);
  })());
});

/* Two fixed questions from the page, nothing else is read from it: which version is in charge, and
   what its page should be (only a tool with releases knows: FILE, the line above the body). */
self.addEventListener('message', (e) => {
  if (!e.data || !e.ports[0]) return;
  if (e.data.a2p === 'version') e.ports[0].postMessage(CACHE);
  if (e.data.a2p === 'file') e.ports[0].postMessage(typeof FILE === 'undefined' ? null : { cache: CACHE, release: FILE.release, sha256: FILE.sha256 });
});
// /WIDGET tool-sw
