// Zoward site analytics — the collector half.
//
// Records a page view, a site search, or a question put to the assistant, and
// sends it to Supabase. Reading the figures back is staff-only; this file only
// ever writes.
//
// WHAT IT DOES NOT COLLECT
// No cookie, no IP address, no fingerprint, no cross-site identifier, nothing
// that identifies a person. A "visit" is a random id held in sessionStorage,
// which the browser throws away when the tab closes, so the number means
// sessions rather than people — the admin labels it that way rather than
// claiming "unique visitors", which this cannot honestly measure.
//
// Referrers are reduced to a bare hostname before sending. A full referrer URL
// can carry someone's search terms or a private link in its query string.
//
// WITHOUT A BACKEND IT DOES NOTHING AT ALL. It does not fall back to counting
// in localStorage: that would count only the admin's own browser and present it
// as site traffic.

(function () {
  'use strict';

  // Read site-config.js directly rather than through zoward-api.js: the API
  // module is only loaded on the five pages that talk to the backend, and a
  // page view has to be countable everywhere.
  function conf() {
    try {
      if (typeof zowardApiConfig === 'function') {
        var c = zowardApiConfig();
        if (c && c.url && c.anonKey) { return c; }
      }
    } catch (e) { /* fall through */ }
    var s = (window.ZOWARD_SITE || {}).supabase || {};
    return { url: (s.url || '').replace(/\/+$/, ''), anonKey: s.anonKey || '' };
  }

  function configured() {
    var c = conf();
    return !!(c.url && c.anonKey);
  }

  // Session id: random, short-lived, and never written to localStorage.
  function sessionId() {
    try {
      var k = 'zw_sid';
      var v = sessionStorage.getItem(k);
      if (!v) {
        v = (Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
        sessionStorage.setItem(k, v);
      }
      return v;
    } catch (e) {
      return '';           // storage blocked: the row still counts as a view
    }
  }

  function deviceClass() {
    var w = window.innerWidth || 0;
    if (w && w < 768) { return 'phone'; }
    if (w && w < 1024) { return 'tablet'; }
    return 'desktop';
  }

  // Hostname only. Internal navigation is not a referrer worth recording.
  function referrerHost() {
    try {
      if (!document.referrer) { return ''; }
      var h = new URL(document.referrer).hostname;
      return (h === location.hostname) ? '' : h;
    } catch (e) {
      return '';
    }
  }

  function send(row) {
    if (!configured()) { return; }
    var cfg = conf();
    var body = JSON.stringify([row]);
    var url = cfg.url + '/rest/v1/analytics_events';
    var headers = {
      'Content-Type': 'application/json',
      'apikey': cfg.anonKey,
      'Authorization': 'Bearer ' + cfg.anonKey,
      // asking for the row back would need read permission, which anon does not have
      'Prefer': 'return=minimal'
    };
    try {
      fetch(url, { method: 'POST', headers: headers, body: body, keepalive: true })
        .catch(function () { /* analytics must never surface an error to a visitor */ });
    } catch (e) { /* ignore */ }
  }

  /* Every custom page is served by page.html, so the file name alone would report
     them all as one line in the traffic figures. The slug is appended for those,
     and only the slug: no other query parameter is recorded. */
  function pagePath() {
    var file = location.pathname.split('/').pop() || 'index.html';
    if (file !== 'page.html') return file;
    var slug = '';
    try { slug = new URLSearchParams(location.search).get('p') || ''; } catch (e) {}
    return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) ? 'page.html?p=' + slug : file;
  }

  function base(kind) {
    return {
      kind: kind,
      path: pagePath(),
      session_id: sessionId(),
      device: deviceClass(),
      lang: (document.documentElement.lang === 'fr') ? 'fr' : 'en'
    };
  }

  // Page view, once per page load.
  function trackView() {
    var row = base('view');
    row.referrer = referrerHost();
    send(row);
  }

  // Called by the community search box.
  window.zowardTrackSearch = function (q) {
    q = (q || '').trim();
    if (!q) { return; }
    var row = base('search');
    row.query = q.slice(0, 200);
    send(row);
  };

  // Called by the assistant. `answered` records whether the knowledge base had
  // a real answer, which is what turns this list into a to-do list.
  window.zowardTrackAsk = function (q, answered) {
    q = (q || '').trim();
    if (!q) { return; }
    var row = base('ask');
    row.query = q.slice(0, 300);
    row.answered = !!answered;
    send(row);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', trackView);
  } else {
    trackView();
  }
})();
