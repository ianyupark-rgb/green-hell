// Green Hell without internet: everything the game needs is in this folder. It is saved on the phone the first time the game is
// opened, and played from there ever after. A new version (another name below) is fetched in the background when there is
// internet, all of it or none, and played from the next start
const NAME = 'green-hell-12.4.2-d968ad9a', FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(NAME);
  await Promise.all(FILES.map(async f => { const r = await fetch(new Request(f, { cache: 'reload' })); if (!r.ok) throw new Error(f + ' ' + r.status); const b = await r.blob(); if (f === './' && !(await b.text()).includes(NAME)) throw new Error('the page is of another version'); await c.put(f, new Response(b, { headers: { 'Content-Type': r.headers.get('Content-Type') || '' } })); })); // (a copy of its own: a page that came by way of a redirect can't be served again)
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('green-hell') && k !== NAME) await caches.delete(k); await self.clients.claim(); for (const c of await self.clients.matchAll({ type: 'window' })) c.postMessage({ build: NAME }); })()));
self.addEventListener('message', e => { if (e.data === 'build' && e.source) e.source.postMessage({ build: NAME }); }); // (which version is this? A page that is still an older one then says that a new one is ready)
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET' || new URL(q.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(NAME), key = q.mode === 'navigate' ? './' : q, r = await c.match(key, { ignoreSearch: true }); if (r) return r;
    const n = await fetch(q); if (n.ok && !n.redirected && q.mode === 'navigate') e.waitUntil(c.put('./', n.clone())); return n; // (the phone cleared the saved copy: saved again)
  })());
});
