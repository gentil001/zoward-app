// Shared social-link data and icons for Zoward.
// Used by every public page (footer "Follow Us"), founders.html (per-member links)
// and blog-admin.html (Social Links tab + Leadership Team tab).
//
// Two separate things live here:
//   1. the site-wide footer list, stored under ZOWARD_SOCIAL_KEY
//   2. helpers for a person's own links, which are stored inside their record
//      in founders-data.js
// Both draw their icons from the one platform registry below, so adding a
// platform here makes it available in both places at once.

var ZOWARD_SOCIAL_KEY = 'zoward_social';

// inner SVG markup, drawn on a 24x24 viewBox, currentColor so it inherits
var ZOWARD_SOCIAL_PLATFORMS = [
  { id: 'linkedin', label: 'LinkedIn',
    svg: '<path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zm7 0h3.8v2.05h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V23h-4v-6.6c0-1.57-.03-3.6-2.2-3.6-2.2 0-2.53 1.72-2.53 3.48V23h-4V8z"/>' },
  { id: 'x', label: 'X',
    svg: '<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H15.98l-5.594-7.313-6.4 7.313H.68l7.73-8.835L.174 2.25H7.5l5.05 6.67 5.694-6.67Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z"/>' },
  { id: 'instagram', label: 'Instagram',
    svg: '<path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.26.07 1.64.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.26.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.9 5.9 0 0 0-2.13 1.38A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13a5.9 5.9 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84ZM12 16a4 4 0 1 1 4-4 4 4 0 0 1-4 4Zm7.85-10.41a1.44 1.44 0 1 1-1.44-1.44 1.44 1.44 0 0 1 1.44 1.44Z"/>' },
  { id: 'facebook', label: 'Facebook',
    svg: '<path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z"/>' },
  { id: 'youtube', label: 'YouTube',
    svg: '<path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.08 0 12 0 12s0 3.92.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z"/>' },
  { id: 'tiktok', label: 'TikTok',
    svg: '<path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 1 1 .77-5.06v-3.1a5.67 5.67 0 1 0 4.91 5.62V9.01a7.35 7.35 0 0 0 4.29 1.38V7.3a4.29 4.29 0 0 1-3.23-1.48Z"/>' },
  { id: 'whatsapp', label: 'WhatsApp',
    svg: '<path d="M.06 24l1.69-6.16a11.87 11.87 0 1 1 4.3 4.2L.06 24ZM6.32 20.2l.37.22a9.86 9.86 0 1 0-3.4-3.33l.24.38-1 3.64 3.79-.91Zm11.4-5.1c-.15-.25-.54-.4-1.13-.69-.59-.3-3.47-1.71-4.01-1.9-.54-.2-.93-.3-1.32.29-.39.59-1.52 1.9-1.86 2.29-.34.39-.69.44-1.27.15a8.03 8.03 0 0 1-4.02-3.51c-.3-.52 0-.8.26-1.09.23-.26.51-.68.77-1.02.25-.34.33-.59.5-.98.17-.4.08-.74-.04-1.03-.12-.3-1.1-2.65-1.5-3.63-.4-.95-.8-.82-1.1-.84l-.93-.02c-.32 0-.84.12-1.28.61C1.5 4.2.26 5.36.26 7.71c0 2.35 1.71 4.62 1.95 4.94.24.3 3.37 5.14 8.16 7.2 4.79 2.07 4.79 1.38 5.65 1.3.86-.08 2.78-1.14 3.17-2.24.4-1.1.4-2.04.28-2.24Z"/>' },
  { id: 'threads', label: 'Threads',
    svg: '<path d="M16.75 11.13a7.6 7.6 0 0 0-.3-.14c-.17-3.25-1.95-5.11-4.93-5.13h-.04c-1.79 0-3.27.76-4.19 2.15l1.64 1.13c.68-1.04 1.76-1.26 2.55-1.26h.03c.98 0 1.72.29 2.2.85.35.4.58.97.7 1.68a12.6 12.6 0 0 0-2.84-.14c-2.86.17-4.7 1.84-4.58 4.17.06 1.18.65 2.2 1.66 2.86.85.56 1.95.84 3.09.78 1.5-.08 2.68-.65 3.5-1.7.63-.79 1.02-1.82 1.2-3.11.72.44 1.26 1.01 1.56 1.7.5 1.18.53 3.11-1.05 4.69-1.38 1.38-3.04 1.98-5.56 2-2.79-.02-4.9-.92-6.27-2.66C4.84 17.4 4.18 15.1 4.16 12c.02-3.1.68-5.4 1.96-7 1.37-1.74 3.48-2.64 6.27-2.66 2.81.02 4.96.92 6.39 2.68.7.86 1.23 1.95 1.58 3.21l1.93-.51c-.42-1.56-1.09-2.9-2-4.02C18.46 1.46 15.78.3 12.4.28h-.01C9.01.3 6.36 1.47 4.6 3.75 3.03 5.78 2.22 8.6 2.2 12v.01c.02 3.4.83 6.22 2.4 8.24 1.76 2.28 4.41 3.45 7.79 3.47h.01c3.01-.02 5.13-.81 6.88-2.56 2.29-2.28 2.22-5.15 1.47-6.9-.54-1.26-1.57-2.28-2.98-2.95Zm-4.8 5.1c-1.26.07-2.57-.5-2.63-1.68-.05-.88.62-1.86 2.7-1.98l.5-.01c.76 0 1.47.07 2.12.21-.24 3.02-1.66 3.4-2.7 3.46Z"/>' },
  { id: 'website', label: 'Website',
    svg: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.93 6h-2.95a15.6 15.6 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.93 8ZM12 4.04c.67.97 1.2 2.05 1.57 3.96h-3.14c.37-1.91.9-2.99 1.57-3.96ZM4.26 14a8.1 8.1 0 0 1 0-4h3.38a16.5 16.5 0 0 0 0 4H4.26Zm.81 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.99 7.99 0 0 1 5.07 16Zm2.95-8H5.07a7.99 7.99 0 0 1 4.33-3.56A15.6 15.6 0 0 0 8.02 8ZM12 19.96c-.67-.97-1.2-2.05-1.57-3.96h3.14c-.37 1.91-.9 2.99-1.57 3.96ZM14.34 14H9.66a14.7 14.7 0 0 1 0-4h4.68a14.7 14.7 0 0 1 0 4Zm.26 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a7.99 7.99 0 0 1-4.33 3.56ZM16.36 14a16.5 16.5 0 0 0 0-4h3.38a8.1 8.1 0 0 1 0 4h-3.38Z"/>' },
  { id: 'email', label: 'Email',
    svg: '<path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4.24-8 4.76-8-4.76V6l8 4.76L20 6v2.24Z"/>' }
];

// zoneClic is drawn from its own image file rather than an SVG path, so it is
// handled separately wherever icons are rendered.
var ZOWARD_ZONECLIC = { id: 'zoneclic', label: 'zoneClic' };

function zowardSocialPlatform(id) {
  for (var i = 0; i < ZOWARD_SOCIAL_PLATFORMS.length; i++) {
    if (ZOWARD_SOCIAL_PLATFORMS[i].id === id) { return ZOWARD_SOCIAL_PLATFORMS[i]; }
  }
  if (id === 'zoneclic') { return ZOWARD_ZONECLIC; }
  return null;
}

function zowardSocialLabel(id) {
  var p = zowardSocialPlatform(id);
  return p ? p.label : 'Link';
}

// Returns the icon markup for a platform. zoneClic and anything unrecognised
// fall back to something sensible rather than rendering an empty button.
function zowardSocialIconHtml(id) {
  if (id === 'zoneclic') {
    return '<span class="founder-zoneclic-icon" role="img" aria-label="zoneClic"></span>';
  }
  var p = zowardSocialPlatform(id);
  var inner = p && p.svg ? p.svg : zowardSocialPlatform('website').svg;
  return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + inner + '</svg>';
}

// An address typed without a scheme still has to produce a working link.
function zowardSocialHref(url, platform) {
  var u = (url || '').trim();
  if (!u || u === '#') { return ''; }
  if (platform === 'email') {
    return u.indexOf('mailto:') === 0 ? u : 'mailto:' + u;
  }
  if (/^(https?:|mailto:|tel:)/i.test(u)) { return u; }
  return 'https://' + u.replace(/^\/+/, '');
}

var ZOWARD_DEFAULT_SOCIAL = [
  { id: 1, platform: 'linkedin',  label: 'LinkedIn',  url: '' },
  { id: 2, platform: 'instagram', label: 'Instagram', url: '' }
];

function zowardLoadSocial() {
  try {
    var raw = localStorage.getItem(ZOWARD_SOCIAL_KEY);
    if (raw) { return JSON.parse(raw); }
  } catch (e) {
    return null; // storage unavailable
  }
  return ZOWARD_DEFAULT_SOCIAL.slice();
}

function zowardSaveSocial(list) {
  try {
    localStorage.setItem(ZOWARD_SOCIAL_KEY, JSON.stringify(list));
    return true;
  } catch (e) {
    return false;
  }
}

// A person's links, whichever shape their record is in. Records written before
// this file existed carry fixed linkedin/zoneclic/x fields instead of a list.
function zowardMemberSocials(person) {
  if (!person) { return []; }
  if (Object.prototype.toString.call(person.socials) === '[object Array]') {
    return person.socials.filter(function (s) {
      return s && s.platform && zowardSocialHref(s.url, s.platform);
    });
  }
  var out = [];
  ['linkedin', 'zoneclic', 'x'].forEach(function (key) {
    var v = person[key];
    if (v && v !== '#') { out.push({ platform: key, url: v }); }
  });
  return out;
}

// Renders the footer "Follow Us" list on every public page. The Contact line is
// part of the page, not the stored list, so it survives an empty social list.
function zowardRenderFooterSocial() {
  var list = document.getElementById('footer-social');
  if (!list) { return; }

  // Only take the list over once the admin has actually saved something. Before
  // that there is nothing to show, and replacing the page's own LinkedIn and
  // Instagram entries with an empty list would quietly delete them.
  var saved = null;
  try {
    saved = localStorage.getItem(ZOWARD_SOCIAL_KEY);
  } catch (e) {
    return;                         // storage blocked: leave the page's own list
  }
  if (!saved) { return; }

  var items;
  try {
    items = JSON.parse(saved);
  } catch (e) {
    return;                         // unreadable: leave the page's own list
  }
  if (!items) { return; }

  // From here the stored list wins, even when it is empty: that means the admin
  // deliberately removed every link, and the page's own entries must go too.
  var fallbacks = list.querySelectorAll('[data-social-fallback]');
  for (var i = 0; i < fallbacks.length; i++) {
    fallbacks[i].parentNode.removeChild(fallbacks[i]);
  }
  var anchor = list.firstChild;
  items.forEach(function (item) {
    var href = zowardSocialHref(item.url, item.platform);
    if (!href) { return; }
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = href;
    a.textContent = item.label || zowardSocialLabel(item.platform);
    if (item.platform !== 'email') {
      a.target = '_blank';
      a.rel = 'noopener';
    }
    li.appendChild(a);
    list.insertBefore(li, anchor);
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', zowardRenderFooterSocial);
  } else {
    zowardRenderFooterSocial();
  }
}
