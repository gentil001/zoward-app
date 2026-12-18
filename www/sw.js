/* Zoward service worker — makes the site work with no connection.
 *
 * The two lines below are rewritten by build-live.py on every build: the
 * version is a hash of the files it lists, so a cache is only thrown away when
 * something in it actually changed, and a visitor who has the app installed
 * picks up a new build instead of being stuck on the first one they saw.
 *
 * Editing this file by hand is fine. Editing the two generated lines is not:
 * the next build overwrites them.
 */

var ZOWARD_VERSION = 'e36a7d4e2846';
var ZOWARD_SHELL = [
  'analytics.js',
  'applications-data.js',
  'assistant-data.js',
  'assistant.css',
  'assistant.js',
  'backgrounds-data.js',
  'cms.js',
  'directory-data.js',
  'ecosystem.html',
  'fonts.css',
  'fonts/public-sans-latin-400-normal.woff2',
  'fonts/public-sans-latin-500-normal.woff2',
  'fonts/public-sans-latin-600-normal.woff2',
  'fonts/public-sans-latin-700-normal.woff2',
  'fonts/public-sans-latin-800-normal.woff2',
  'fonts/source-serif-4-latin-500-normal.woff2',
  'fonts/source-serif-4-latin-600-normal.woff2',
  'fonts/source-serif-4-latin-700-normal.woff2',
  'founders-data.js',
  'founders.html',
  'guidelines.html',
  'i18n.js',
  'images/apple-touch-icon.png',
  'images/closing-bg.jpg',
  'images/emblem-guidelines.svg',
  'images/emblem-partnerships.svg',
  'images/emblem-recipients.svg',
  'images/emblem-registration.svg',
  'images/emblem-team.svg',
  'images/favicon-16.png',
  'images/favicon-32.png',
  'images/favicon.ico',
  'images/icon-192.png',
  'images/icon-512.png',
  'images/icon-innovators.svg',
  'images/icon-institutions.svg',
  'images/icon-investors.svg',
  'images/icon-maskable-512.png',
  'images/news-government-partners.svg',
  'images/news-institutional.svg',
  'images/news-nominations.svg',
  'images/principle-bg.jpg',
  'images/program-award-ceremony.jpg',
  'images/program-conferences-summits.jpg',
  'images/program-other-programs.jpg',
  'images/zoneclic-icon.png',
  'images/zoward-logo-light.png',
  'images/zoward-logo.png',
  'images/zoward-seal.png',
  'index.html',
  'letters-store.js',
  'news.html',
  'offline.html',
  'page.html',
  'pages-data.js',
  'partners-data.js',
  'partners.html',
  'partnerships.html',
  'post.html',
  'posts-data.js',
  'pwa.js',
  'recipients.html',
  'registration.html',
  'search-index.js',
  'site-config.js',
  'site.css',
  'site.webmanifest',
  'social-data.js',
  'zoward-api.js'
];

var SHELL_CACHE = 'zoward-shell-' + ZOWARD_VERSION;
var RUNTIME_CACHE = 'zoward-runtime-' + ZOWARD_VERSION;
var OFFLINE_URL = 'offline.html';

// Backdrop clips are served with range requests and are the one thing on the
// site designed to be skippable: they already load with preload="none" and
// fall back to a still image. Caching megabytes of video onto someone's phone
// to show a background would be a poor trade, so these bypass the worker.
function isMedia(url) {
  return /\.(mp4|webm|mov|m4v)(\?|$)/i.test(url);
}

function isHTML(request) {
  return request.mode === 'navigate' ||
         (request.headers.get('accept') || '').indexOf('text/html') > -1;
}

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(function (cache) {
      // addAll fails the whole install if any single file 404s, which would
      // leave the visitor with no offline support at all. Each file is added
      // on its own so one missing asset cannot take the rest down.
      return Promise.all(ZOWARD_SHELL.map(function (url) {
        return cache.add(new Request(url, { cache: 'reload' }))['catch'](function () {
          return null;
        });
      }));
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        var mine = key.indexOf('zoward-') === 0;
        var current = (key === SHELL_CACHE || key === RUNTIME_CACHE);
        return (mine && !current) ? caches['delete'](key) : null;
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

// The page asks for this once the visitor accepts a new version, so the wait
// is theirs to end rather than a reload happening under their hands.
self.addEventListener('message', function (event) {
  if (event.data === 'zoward-skip-waiting') { self.skipWaiting(); }
});

self.addEventListener('fetch', function (event) {
  var request = event.request;

  if (request.method !== 'GET') { return; }

  var url;
  try { url = new URL(request.url); } catch (e) { return; }

  // Anything on another host (a connector, an uploaded clip) is left alone.
  if (url.origin !== self.location.origin) { return; }
  if (isMedia(url.pathname)) { return; }

  // Pages come from the network first, so a visitor who is online reads the
  // current page rather than whatever was cached on their last visit.
  if (isHTML(request)) {
    event.respondWith(
      fetch(request).then(function (response) {
        var copy = response.clone();
        caches.open(RUNTIME_CACHE).then(function (c) { c.put(request, copy); });
        return response;
      })['catch'](function () {
        return caches.match(request).then(function (hit) {
          return hit || caches.match(OFFLINE_URL).then(function (page) {
            return page || new Response(
              '<h1>Offline</h1><p>This page has not been opened on this device yet.</p>',
              { headers: { 'Content-Type': 'text/html; charset=utf-8' }, status: 503 });
          });
        });
      })
    );
    return;
  }

  // Everything else — styles, scripts, fonts, images — is answered from the
  // cache straight away and refreshed in the background. The cache name
  // carries the build hash, so a new build never serves yesterday's file.
  event.respondWith(
    caches.match(request).then(function (hit) {
      var network = fetch(request).then(function (response) {
        if (response && response.status === 200 && response.type === 'basic') {
          var copy = response.clone();
          caches.open(RUNTIME_CACHE).then(function (c) { c.put(request, copy); });
        }
        return response;
      })['catch'](function () {
        return hit || Response.error();
      });
      return hit || network;
    })
  );
});
