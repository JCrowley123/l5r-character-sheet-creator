/* =============================================================================
   L5R CHARACTER SHEET — SERVICE WORKER

   Makes the deployed sheet work with no network after the first visit, and
   picks up a new deployment the next time the app is opened online.

   BUILD_ID below is rewritten at build time with a sha256 over EVERY published
   file -- the page, the manifest and all four icons. That matters more than it
   looks: a browser only reinstalls a service worker when the FILE ITSELF
   changes. Without a per-build value in here, every deploy would ship a
   byte-identical sw.js, the browser would decide nothing had changed, and
   installed apps would serve the old cached sheet forever.

   It hashed only index.html at first, which held for changes to the sheet and
   silently failed for anything else. Replacing an icon changes no HTML, so the
   id stood still, the worker was never reinstalled, this cache was never
   renamed -- and since icons are served cache-first from it, installed apps
   kept the old icon with nothing reporting a fault. Hashing everything
   published closes that.

   CACHING STRATEGY

   The app is one self-contained HTML file, so there is no dependency graph to
   be clever about.

     navigations   stale-while-revalidate. Serve the cached sheet instantly,
                   fetch a fresh copy in the background, and let the next open
                   pick it up. This is what the roadmap asks for in as many
                   words -- "a new deployment is picked up the next time the
                   installed app is opened while online" -- and it never makes
                   the player wait on a phone signal to see their character.

     fonts         cache-first. Google Fonts files are immutable and
                   cross-origin; once cached the sheet looks right offline
                   rather than falling back to system serif.

     everything    cache-first, falling back to network. Icons and the manifest
     else         change only when the build does, and the build changes the
                   cache name.

   skipWaiting() IS called, after testing proved the alternative broken.

   The usual advice is to omit it, so a new worker waits rather than seizing
   control of a running page and serving it a mix of two builds. That advice
   assumes an app of many files, where v1's HTML can request v2's chunks. This
   app is one self-contained file with everything inlined, so there is no
   second asset to mismatch and the risk it guards against does not exist.

   What does exist without it: the new worker installs, moves to 'waiting', and
   stays there for as long as any client is still controlled by the old one. A
   reload does not release that client. qa/update-harness.js caught exactly
   this -- the worker sat in 'waiting' across three reloads while the app went
   on serving the old build. Nobody sees an error; updates simply stop arriving.

   clients.claim() on activate then makes the new worker take over the open page
   immediately, and is also what lets the very first visit work offline without
   a manual reload.

   Character data is untouched. It lives in localStorage exactly as before --
   this worker caches the application, never the player's characters.
   ============================================================================= */

'use strict';

const BUILD_ID = '1b6a0809bad1f735';           // rewritten by build/build_pwa.py
const CACHE = 'l5r-sheet-' + BUILD_ID;

/* The page is the ONLY thing needed to work offline. Everything is inlined into
   it, so once this one file is cached the app runs with no network.

   The icons and manifest are deliberately NOT here. The manifest is read once at
   install time and the icons are fetched by the OS for the home screen -- none
   of them is needed to open the sheet, so making activation wait on them only
   delays the moment offline starts working. They get cached opportunistically by
   the fetch handler instead. */
const SHELL = './index.html';

const SECONDARY = [
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
];

const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];
// BUGFIX SWREDIRECT BEGIN redirect-helper
/* A response that reached us through a redirect cannot be used to answer a page
   load: Safari refuses it ("Response served by service worker has redirections")
   and Chromium turns it into a network error. Cloudflare Pages redirects
   /index.html to /, so the page fetched in activate below is always one. Copying
   the body into a fresh Response drops the redirected flag and keeps everything
   else. Measured on an iPhone on 24 September 2026, reproduced in Chromium. */
const SW_REDIRECT_FIX_ENABLED = true;
async function servable(res) {
  if (!SW_REDIRECT_FIX_ENABLED || !res || !res.redirected) return res;
  return new Response(await res.blob(), {
    status: res.status, statusText: res.statusText, headers: res.headers,
  });
}
// END SWREDIRECT redirect-helper
// PART F PHASE 0.6.1 BEGIN newest-first-helper
/* Newest version first (FT-32). An open asks the server for sw.js, which carries
   the build id, within CHECK_LIMIT_MS. A different id is a newer release: the open
   then takes the page fetch already under way, within NEW_PAGE_LIMIT_MS, instead
   of the saved copy. The same id, no answer in time, offline, or an error: the
   saved copy, as before. */
const NEWEST_FIRST_ENABLED = true;
const CHECK_LIMIT_MS = 2000;
const NEW_PAGE_LIMIT_MS = 8000;
function within(promise, ms) {
  if (!Number.isFinite(ms)) return promise;
  return Promise.race([promise, new Promise((resolve) => setTimeout(() => resolve(null), ms))]);
}
async function serverBuildId() {
  try {
    const res = await fetch('./sw.js', { cache: 'no-store' });
    if (!res || !res.ok) return null;
    const m = /^const BUILD_ID = '([0-9a-f]+)';/m.exec(await res.text());
    return m ? m[1] : null;
  } catch (e) {
    return null;
  }
}
// The newer page for this open, or null to answer from the saved copy.
async function newerPage(fresh) {
  const id = await within(serverBuildId(), CHECK_LIMIT_MS);
  if (!id || id === BUILD_ID) return null;
  const res = await within(fresh, NEW_PAGE_LIMIT_MS);
  // A page load never arrives redirected: navigations fetch with redirect 'manual'.
  return res && res.ok ? res : null;
}
// END NEWEST061 newest-first-helper

self.addEventListener('install', (event) => {
  // Nothing is downloaded here, on purpose.
  //
  // The obvious shape is to precache in install and let waitUntil hold
  // activation until it finishes. Measured, that was the worst of both: the
  // worker stayed inactive for the whole download, so during the several
  // seconds it took on a phone, NOTHING was cached and the app was not offline
  // capable -- and the download itself raced the page's own, so the browser
  // could not revalidate and pulled the full 1.4MB a second time.
  //
  // Activating immediately and fetching afterwards fixes both. The worker is
  // live in milliseconds, and by the time it fetches, the page's own request has
  // completed and populated the HTTP cache, so the fetch can revalidate into a
  // 304 instead of re-downloading the sheet.
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(
      names
        .filter((n) => n.startsWith('l5r-sheet-') && n !== CACHE)
        .map((n) => caches.delete(n))
    );
    await self.clients.claim();

    const cache = await caches.open(CACHE);

    // The page first: it is the only thing needed to run offline.
    // No { cache: 'reload' } -- that option forcibly bypasses the HTTP cache,
    // which is exactly what turns this into a second full download.
    try {
      const res = await fetch(SHELL);
      if (res && res.ok) {
        await cache.put(SHELL, res.clone());
        await cache.put('./', res.clone());     // bare navigations to the root
      }
    } catch (e) {
      /* Offline at activation. The fetch handler caches the page on the first
         successful navigation instead, so this recovers on the next visit. */
    }
    // BUGFIX SWREDIRECT BEGIN activate-clean
    // Store the page without its redirected flag, so the cache never holds a copy
    // that cannot answer a page load.
    if (SW_REDIRECT_FIX_ENABLED) {
      for (const key of [SHELL, './']) {
        try {
          const stored = await cache.match(key);
          if (stored && stored.redirected) await cache.put(key, await servable(stored));
        } catch (e) { /* the serve-time copy below still covers it */ }
      }
    }
    // END SWREDIRECT activate-clean

    // Announce as soon as the SHEET is cached -- that is the moment the app
    // genuinely survives losing signal. Waiting for the icons would delay the
    // message past the thing it is reporting.
    const clients = await self.clients.matchAll({ includeUncontrolled: true });
    for (const c of clients) c.postMessage({ type: 'l5r-offline-ready' });

    // Secondary assets last. Nothing here is needed to run the sheet, and a
    // failure must never matter.
    await Promise.all(SECONDARY.map(async (url) => {
      try {
        const res = await fetch(url);
        if (res && res.ok) await cache.put(url, res.clone());
      } catch (e) { /* not required */ }
    }));
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // ---- navigations: stale-while-revalidate -------------------------------
  if (req.mode === 'navigate') {
    // Kick the revalidation off and hand it to waitUntil SYNCHRONOUSLY, while
    // the event is still active. Calling event.waitUntil() after an await --
    // as an earlier version did -- can throw InvalidStateError, because by then
    // the event may already have been dispatched.
    const fresh = (async () => {
      try {
        const res = await fetch(req);
        if (res && res.ok) {
          const cache = await caches.open(CACHE);
          await cache.put('./index.html', res.clone());
        }
        return res;
      } catch (e) {
        return null;
      }
    })();
    event.waitUntil(fresh);

    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = (await cache.match('./index.html')) || (await cache.match('./'));
      // PART F PHASE 0.6.1 BEGIN newest-first
      // A newer release on the server answers this open instead of the saved copy.
      if (NEWEST_FIRST_ENABLED && cached) {
        const newer = await newerPage(fresh);
        if (newer) return newer;
      }
      // END NEWEST061 newest-first
      // BUGFIX SWREDIRECT BEGIN serve-clean
      // Whatever put it there, a redirected copy is never handed to a page load.
      if (SW_REDIRECT_FIX_ENABLED && cached && cached.redirected) return servable(cached);
      // END SWREDIRECT serve-clean

      if (cached) {
        return cached;                 // instant; `fresh` updates the cache behind it
      }
      // Nothing cached yet -- first visit, or the cache was evicted.
      return (await fresh) || new Response(
        '<!doctype html><meta charset="utf-8">' +
        '<title>L5R Sheet — offline</title>' +
        '<body style="font-family:Georgia,serif;background:#efe7d4;color:#2a2420;' +
        'padding:2rem;line-height:1.5">' +
        '<h1 style="color:#a3332a">Offline, and nothing cached yet</h1>' +
        '<p>The sheet needs one visit with a connection before it can work ' +
        'offline. Reconnect and open it once, then it will be available ' +
        'without a network.</p>',
        { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
      );
    })());
    return;
  }

  // ---- fonts: cache-first, cross-origin ----------------------------------
  if (FONT_HOSTS.includes(url.hostname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(req);
      if (cached) return cached;
      try {
        const res = await fetch(req);
        // Cross-origin responses without CORS are opaque. They still serve
        // correctly for stylesheets and font files, so cache them anyway.
        if (res && (res.ok || res.type === 'opaque')) await cache.put(req, res.clone());
        return res;
      } catch (e) {
        // No network and not cached: the sheet's font stacks all end in a
        // generic family, so it falls back to system serif and stays readable.
        return Response.error();
      }
    })());
    return;
  }

  // ---- same-origin assets: cache-first ------------------------------------
  if (url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(req);
      if (cached) return cached;
      try {
        const res = await fetch(req);
        if (res && res.ok) await cache.put(req, res.clone());
        return res;
      } catch (e) {
        return Response.error();
      }
    })());
  }
});
