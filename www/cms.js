/* Zoward - site content overrides.
   Loaded on every public page. Two jobs:
     1. apply saved edits (text EN/FR, image src + alt, link href) on page load
     2. in ?cms=edit, let the admin page drive editing over postMessage

   Elements are keyed by their position in the markup, not by their text, so an edit
   survives re-wording. Every override also stores the original markup it replaced; if
   that no longer matches, the override is skipped rather than applied to the wrong
   element. That makes a stale edit visible as "not applied" instead of silently wrong. */

var ZOWARD_CONTENT_KEY = 'zoward_content';

var ZowardCms = (function () {
  'use strict';

  /* Containers whose contents come from another part of the admin (posts, partners,
     team) or from the visitor. Their text is not page copy, so it is not editable here. */
  var SKIP_SEL = '[data-cms-skip],script,style,noscript,.lang-toggle,' +
                 '#partner-grid,#partner-empty,#news-hero-grid,#news-list-view,#post-wrap,' +
                 '#founder-grid-container,#feed-list,#projects-list,#updates-list,' +
                 '#requests-list,#suggestions-list,#summary-list,#contacts-list,' +
                 '#about-help-list,#focus-choice-grid';

  var BLOCK = 'h1,h2,h3,h4,h5,h6,p,li,blockquote,figcaption,label,td,th,button';
  var LOOSE = 'a,span';

  var store = {};
  var lang = 'en';
  var editing = false;
  var selectedEl = null;

  function pageScope() {
    var f = (location.pathname.split('/').pop() || 'index.html').split('?')[0];
    return f || 'index.html';
  }

  function pathOf(el, root) {
    var segs = [];
    while (el && el !== root && el.parentNode) {
      var parent = el.parentNode;
      var idx = 0;
      for (var c = parent.firstElementChild; c; c = c.nextElementSibling) {
        if (c === el) { break; }
        if (c.tagName === el.tagName) { idx++; }
      }
      segs.unshift(el.tagName.toLowerCase() + '[' + idx + ']');
      el = parent;
    }
    return segs.join('/');
  }

  function skipped(el) {
    return !!el.closest(SKIP_SEL);
  }

  /* The editable unit is the innermost block that holds text. A paragraph containing a
     link stays one unit (its inline markup is edited with it); the link's destination is
     edited separately. */
  function textTargets(root) {
    var out = [];
    var blocks = root.querySelectorAll(BLOCK);
    for (var i = 0; i < blocks.length; i++) {
      var el = blocks[i];
      if (skipped(el)) { continue; }
      if (el.querySelector(BLOCK)) { continue; }
      if (!el.textContent.trim()) { continue; }
      out.push(el);
    }
    var loose = root.querySelectorAll(LOOSE);
    for (var j = 0; j < loose.length; j++) {
      var le = loose[j];
      if (skipped(le)) { continue; }
      if (le.closest(BLOCK)) { continue; }
      if (le.querySelector(BLOCK + ',' + LOOSE)) { continue; }
      if (!le.textContent.trim()) { continue; }
      out.push(le);
    }
    return out;
  }

  /* The words inside an element, as a list. Editing these leaves every tag, link and
     style span exactly where it was, so an edit can never destroy markup. */
  function textNodesOf(el) {
    var out = [];
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      if (!n.data.trim()) { continue; }
      if (n.parentElement && n.parentElement.closest('script,style')) { continue; }
      out.push(n);
    }
    return out;
  }

  function collect() {
    var items = [];
    var regions = [
      { root: document.querySelector('header'), scope: 'site' },
      { root: document.querySelector('footer'), scope: 'site' },
      { root: document.body, scope: pageScope() }
    ];

    regions.forEach(function (region) {
      if (!region.root) { return; }
      var inPageBody = region.scope !== 'site';

      textTargets(region.root).forEach(function (el) {
        /* header and footer are shared across pages, so they are keyed once under
           "site" and edited in one place rather than per page */
        if (inPageBody && (el.closest('header') || el.closest('footer'))) { return; }
        items.push({
          kind: 'text',
          el: el,
          key: 't|' + region.scope + '|' + pathOf(el, region.root)
        });
      });

      var imgs = region.root.querySelectorAll('img');
      for (var i = 0; i < imgs.length; i++) {
        if (skipped(imgs[i])) { continue; }
        if (inPageBody && (imgs[i].closest('header') || imgs[i].closest('footer'))) { continue; }
        items.push({
          kind: 'image',
          el: imgs[i],
          key: 'i|' + region.scope + '|' + pathOf(imgs[i], region.root)
        });
      }

      var links = region.root.querySelectorAll('a[href]');
      for (var j = 0; j < links.length; j++) {
        if (skipped(links[j])) { continue; }
        if (inPageBody && (links[j].closest('header') || links[j].closest('footer'))) { continue; }
        items.push({
          kind: 'link',
          el: links[j],
          key: 'h|' + region.scope + '|' + pathOf(links[j], region.root)
        });
      }
    });

    return items;
  }

  var items = [];

  function originalOf(item) {
    if (item.kind === 'text') { return item.el.innerHTML.trim(); }
    if (item.kind === 'image') { return item.el.getAttribute('src') || ''; }
    return item.el.getAttribute('href') || '';
  }

  function applyOne(item, entry) {
    var el = item.el;
    if (item.kind === 'text') {
      var nodes = item.nodes || (item.nodes = textNodesOf(el));
      var en = entry.parts_en || [];
      var fr = entry.parts_fr || [];
      for (var i = 0; i < nodes.length; i++) {
        var v = (lang === 'fr' && fr[i]) ? fr[i] : en[i];
        if (typeof v === 'string' && v.length) { nodes[i].data = v; }
      }
      el.setAttribute('data-no-i18n', '');   /* CMS now owns both languages here */
    } else if (item.kind === 'image') {
      if (entry.src) { el.setAttribute('src', entry.src); }
      var alt = (lang === 'fr' && entry.alt_fr) ? entry.alt_fr : entry.alt_en;
      if (typeof alt === 'string') {
        el.setAttribute('alt', alt);
        el.setAttribute('data-no-i18n', '');
      }
    } else if (entry.href) {
      el.setAttribute('href', entry.href);
    }
    if (entry.color && COLOR_OK.test(entry.color)) { el.style.color = entry.color; }
  }

  function applyAll() {
    items.forEach(function (item) {
      var entry = store[item.key];
      if (!entry) { return; }
      if (!item.live) {
        /* first application: refuse if the page no longer holds what was edited */
        if (entry.orig !== undefined && entry.orig !== originalOf(item)) { return; }
        item.live = entry;
      }
      applyOne(item, item.live);
    });
  }

  function readLocal() {
    try {
      var raw = localStorage.getItem(ZOWARD_CONTENT_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  }

  function writeLocal(data) {
    try {
      localStorage.setItem(ZOWARD_CONTENT_KEY, JSON.stringify(data));
      return true;
    } catch (e) { return false; }
  }

  // --- edit mode -----------------------------------------------------------

  function editStyles() {
    var s = document.createElement('style');
    s.textContent =
      '[data-cms-hit]{outline:1px dashed rgba(36,28,111,.45);outline-offset:3px;cursor:pointer;}' +
      '[data-cms-hit]:hover{outline:2px solid #C9A84C;background:rgba(201,168,76,.12);}' +
      '[data-cms-hit][data-cms-sel]{outline:2px solid #241C6F;background:rgba(36,28,111,.1);}' +
      'img[data-cms-hit]{outline-offset:0;}';
    document.head.appendChild(s);
  }

  function labelFor(item) {
    if (item.kind === 'image') { return 'Image'; }
    if (item.kind === 'link') { return 'Link: ' + item.el.textContent.trim().slice(0, 40); }
    return item.el.tagName.toLowerCase() + ': ' + item.el.textContent.trim().slice(0, 60);
  }

  function send(msg) {
    if (window.parent && window.parent !== window) { window.parent.postMessage(msg, '*'); }
  }

  /* Only a plain colour value is ever written to an element's style. The store
     lives in localStorage, so it is treated as untrusted input like anything else. */
  var COLOR_OK = /^(#[0-9a-f]{3}|#[0-9a-f]{4}|#[0-9a-f]{6}|#[0-9a-f]{8}|rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\)|rgba\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*(0|1|0?\.\d+)\s*\))$/i;

  function hexOf(cssColor) {
    var m = /^rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)/i.exec(String(cssColor || ''));
    if (!m) { return ''; }
    return '#' + [m[1], m[2], m[3]].map(function (v) {
      return ('0' + (+v).toString(16)).slice(-2);
    }).join('');
  }

  /* The colour behind the text, for the contrast reading the admin shows. Walks up
     until something actually paints, since most elements are transparent. */
  /* What is behind the text, for the contrast reading the admin shows. Walks up
     until something actually paints, since most elements are transparent.
     `uncertain` means there is no single colour back there to measure against: a
     gradient, a still or a video. Reporting the colour underneath one of those
     would give a number nobody can see, so the admin says so instead. */
  function backdropOf(el) {
    var n = el;
    while (n && n.nodeType === 1) {
      var cs = window.getComputedStyle(n);
      if (cs.backgroundImage && cs.backgroundImage !== 'none') {
        return { hex: '', uncertain: true };
      }
      if (n.classList && n.classList.contains('has-video')) {
        return { hex: '', uncertain: true };
      }
      var bg = cs.backgroundColor;
      if (bg && !/^rgba\(0,\s*0,\s*0,\s*0\)$/.test(bg.replace(/\s/g, '')) && bg !== 'transparent') {
        return { hex: hexOf(bg), uncertain: false };
      }
      n = n.parentElement;
    }
    return { hex: '#ffffff', uncertain: false };
  }

  /* Hands the admin a copy of this page's wording so it can be duplicated into a
     page that is editable. What comes back is the text, headings and lists; the
     layout itself belongs to the file and stays there. Decoration is dropped here
     rather than in the admin, because only this page knows what is decoration. */
  function grabContent() {
    var box = document.createElement('div');
    Array.prototype.forEach.call(document.body.children, function (el) {
      var t = el.tagName;
      if (t === 'HEADER' || t === 'FOOTER' || t === 'SCRIPT' || t === 'STYLE' ||
          t === 'NOSCRIPT' || t === 'CANVAS' || t === 'DIALOG') { return; }
      if (/skip-link|zw-assist/.test(String(el.className || ''))) { return; }
      box.appendChild(el.cloneNode(true));
    });
    box.querySelectorAll(
      'video, canvas, svg, iframe, form, input, select, textarea, button, ' +
      '.section-video-scrim, .section-art, .zw-assist, [hidden]'
    ).forEach(function (n) { if (n.parentNode) { n.parentNode.removeChild(n); } });
    return box.innerHTML;
  }

  function select(item) {
    /* Read the colours first. Marking the element as selected gives it the
       editing highlight, and measuring after that reports the highlight instead
       of the page's own colours. */
    var colorNow = hexOf(window.getComputedStyle(item.el).color);
    var back = backdropOf(item.el);

    if (selectedEl) { selectedEl.removeAttribute('data-cms-sel'); }
    selectedEl = item.el;
    selectedEl.setAttribute('data-cms-sel', '');
    var entry = store[item.key] || {};

    /* a link inside a paragraph or list item is not separately clickable, so its
       destination is offered alongside the text it sits in */
    var nested = [];
    if (item.kind === 'text') {
      items.forEach(function (other) {
        if (other.kind !== 'link' || other.el === item.el) { return; }
        if (!item.el.contains(other.el)) { return; }
        var oe = store[other.key] || {};
        nested.push({
          key: other.key,
          label: other.el.textContent.trim().slice(0, 40) || '(no text)',
          href: oe.href || other.el.getAttribute('href') || '',
          orig: other.el.getAttribute('href') || ''
        });
      });
    }

    send({
      zoward: 'select',
      links: nested,
      key: item.key,
      kind: item.kind,
      color: entry.color || '',
      colorNow: colorNow,
      backdrop: back.hex,
      backdropUnknown: back.uncertain,
      label: labelFor(item),
      orig: originalOf(item),
      parts: item.kind === 'text' ? textNodesOf(item.el).map(function (n, i) {
        return {
          original: n.data.trim(),
          en: (entry.parts_en && entry.parts_en[i] !== undefined) ? entry.parts_en[i] : n.data.trim(),
          fr: (entry.parts_fr && entry.parts_fr[i]) || ''
        };
      }) : [],
      src: entry.src || (item.kind === 'image' ? item.el.getAttribute('src') : ''),
      alt_en: entry.alt_en !== undefined ? entry.alt_en : (item.kind === 'image' ? (item.el.getAttribute('alt') || '') : ''),
      alt_fr: entry.alt_fr || '',
      href: entry.href || (item.kind === 'link' ? item.el.getAttribute('href') : ''),
      overridden: !!store[item.key]
    });
  }

  function startEditing() {
    editing = true;
    editStyles();
    document.documentElement.setAttribute('data-cms-editing', '');

    items.forEach(function (item) {
      /* a link that sits inside an editable paragraph is reachable through that
         paragraph, so only standalone links get their own hit area */
      if (item.kind === 'link' && item.el.closest(BLOCK) &&
          item.el.parentElement && item.el.parentElement.closest(BLOCK)) { return; }
      item.el.setAttribute('data-cms-hit', '');
      item.el.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        select(item);
      }, true);
    });

    send({ zoward: 'ready', count: items.length, scope: pageScope() });
  }

  function findItem(key) {
    for (var i = 0; i < items.length; i++) { if (items[i].key === key) { return items[i]; } }
    return null;
  }

  function onMessage(e) {
    var d = e.data;
    if (d && d.zoward === 'page-grab') {
      var h = document.querySelector('h1') || document.querySelector('h2');
      send({ zoward: 'page-content', html: grabContent(),
             title: h ? h.textContent.trim().slice(0, 80) : '' });
      return;
    }
    if (!d || d.zoward !== 'apply') { return; }
    var item = findItem(d.key);
    if (!item) { return; }
    if (d.entry) {
      store[d.key] = d.entry;
      item.live = d.entry;
      applyOne(item, d.entry);
    } else {
      delete store[d.key];
      item.live = null;
      location.reload();   /* cleanest way back to the original markup */
    }
  }

  // --- boot ----------------------------------------------------------------

  function boot() {
    items = collect();
    store = readLocal();
    lang = document.documentElement.getAttribute('lang') === 'fr' ? 'fr' : 'en';
    applyAll();

    document.addEventListener('zoward:lang', function (ev) {
      lang = (ev.detail && ev.detail.lang === 'fr') ? 'fr' : 'en';
      items.forEach(function (item) { if (item.live) { applyOne(item, item.live); } });
    });

    /* edit mode only runs inside the admin's preview frame, so adding ?cms=edit to a
       live URL does nothing for a visitor */
    if (/[?&]cms=edit/.test(location.search) && window.parent && window.parent !== window) {
      window.addEventListener('message', onMessage);
      startEditing();
    }

    /* shared copy from the database wins over this browser's copy */
    if (typeof zowardApiEnabled === 'function' && zowardApiEnabled() &&
        typeof zowardApiLoadContent === 'function') {
      zowardApiLoadContent().then(function (remote) {
        if (!remote) { return; }
        store = remote;
        items.forEach(function (item) { item.live = null; });
        applyAll();
      }).catch(function () { /* keep the local copy */ });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  return {
    all: function () { return store; },
    save: function (data) { store = data; return writeLocal(data); },
    read: readLocal
  };
})();
