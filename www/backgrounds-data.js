// Editable section backgrounds.
//
// Every page carries one or more <video class="section-video"> backdrops, each
// with a poster still. The owner can replace either from the admin; this file
// holds the store, the image compressor and the code that applies an override
// on a public page.
//
// WHY POSTERS AND VIDEOS ARE STORED DIFFERENTLY
// A poster is compressed to a few hundred KB and kept in localStorage, the same
// way partner logos are. A video cannot be: the bundled clips are 300-400 KB
// each, and base64 inflates them by a third, against a ~5 MB cap shared with
// posts, team photos and logos. Overflowing that cap does not fail loudly, it
// breaks saving everywhere else. So a replacement video is uploaded to Supabase
// Storage and only its URL is kept here.

var ZOWARD_BG_KEY = 'zoward_backgrounds';

// Backgrounds that ship with the site, exported from the admin's "Export for
// live site" button and pasted in here. Without this, a background chosen in
// the admin lives in that one browser's localStorage and no visitor ever sees
// it -- the same trap posts had before ZOWARD_DEFAULT_POSTS existed.
// Keys are "<page>|<target>", exactly as zowardBgKey builds them.
var ZOWARD_DEFAULT_BACKGROUNDS = {};

// Width is generous because this still is what a phone or a slow connection
// shows instead of the video; quality steps down until it fits the budget.
var ZOWARD_BG_MAX_PX = 1600;
var ZOWARD_BG_TARGET = 220 * 1024;

// Every backdrop on the site, so the admin can list them without crawling pages.
var ZOWARD_BACKGROUNDS = [
  { page: 'index.html',         id: 'role-video',    label: "Zoward's Role",        where: 'Homepage',              fallback: 'images/principle-bg.jpg' },
  { page: 'index.html',         id: 'closing-video', label: 'Closing quote band',   where: 'Homepage',              fallback: 'images/closing-bg.jpg' },
  { page: 'founders.html',      id: 'cta-video',     label: 'Call-to-action band',  where: 'Meet Our Team', fallback: 'images/closing-bg.jpg' },
  { page: 'guidelines.html',    id: 'cta-video',     label: 'Call-to-action band',  where: 'Recognition Guidelines', fallback: 'images/closing-bg.jpg' },
  { page: 'partners.html',      id: 'cta-video',     label: 'Call-to-action band',  where: 'Our Partners', fallback: 'images/closing-bg.jpg' },
  { page: 'partnerships.html',  id: 'cta-video',     label: 'Call-to-action band',  where: 'Partnerships', fallback: 'images/closing-bg.jpg' },
  { page: 'recipients.html',    id: 'cta-video',     label: 'Call-to-action band',  where: 'Award Recipients', fallback: 'images/closing-bg.jpg' },
  { page: 'registration.html',  id: 'cta-video',     label: 'Call-to-action band',  where: 'Registration', fallback: 'images/closing-bg.jpg' }
];

function zowardBgKey(page, id) { return page + '|' + id; }

function zowardLoadBackgrounds() {
  try {
    var raw = localStorage.getItem(ZOWARD_BG_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return null;                       // storage blocked
  }
}

// What a page should actually show: the shipped defaults, with any override
// made in this browser on top. The admin edits the overrides alone, so
// zowardLoadBackgrounds stays the raw store and "Undo my change" still falls
// back to whatever the site ships rather than to the last thing saved here.
function zowardEffectiveBackgrounds() {
  var stored = zowardLoadBackgrounds();
  var out = {};
  var defaults = (typeof ZOWARD_DEFAULT_BACKGROUNDS === 'object' && ZOWARD_DEFAULT_BACKGROUNDS) || {};
  Object.keys(defaults).forEach(function (k) { out[k] = defaults[k]; });
  if (stored) { Object.keys(stored).forEach(function (k) { out[k] = stored[k]; }); }
  return out;
}

function zowardSaveBackgrounds(map) {
  try {
    localStorage.setItem(ZOWARD_BG_KEY, JSON.stringify(map));
    return true;
  } catch (e) {
    return false;                      // quota: the caller tells the user
  }
}

// Scales down and steps quality until the result fits the budget. JPEG rather
// than PNG: a poster is a photograph and never needs transparency.
function zowardCompressPoster(file, done) {
  var reader = new FileReader();
  reader.onload = function () {
    var img = new Image();
    img.onload = function () {
      var w = img.width, h = img.height;
      if (w > ZOWARD_BG_MAX_PX) { h = Math.round(h * ZOWARD_BG_MAX_PX / w); w = ZOWARD_BG_MAX_PX; }
      var c = document.createElement('canvas');
      c.width = w; c.height = h;
      var ctx = c.getContext('2d');
      ctx.fillStyle = '#161049';                 // no transparent gaps behind the copy
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      var q = 0.82, out = c.toDataURL('image/jpeg', q);
      while (out.length > ZOWARD_BG_TARGET && q > 0.4) {
        q -= 0.08;
        out = c.toDataURL('image/jpeg', q);
      }
      done(out.length > ZOWARD_BG_TARGET ? null : out, Math.round(out.length / 1024));
    };
    img.onerror = function () { done(null, 0); };
    img.src = reader.result;
  };
  reader.onerror = function () { done(null, 0); };
  reader.readAsDataURL(file);
}

// Gives a section a backdrop it did not ship with: the video layer, the scrim
// that keeps text readable over moving footage, and the positioning classes the
// stylesheet expects. Mirrors the markup the hand-built bands already use.
function zowardAttachBackground(section, entry) {
  if (!section || section.querySelector(':scope > video.section-video')) { return null; }

  section.classList.add('has-video');
  // A dark section needs the indigo scrim; a light one needs the pale scrim,
  // which is the default. Guessing wrong makes the text unreadable, so go by
  // the classes the page already uses rather than by sampling colour.
  var dark = /navy|quote-section|cta-band/.test(section.className) ||
             /navy|quote|closing|cta/.test(section.id || '');
  if (dark) { section.classList.add('has-video--dark'); }

  var v = document.createElement('video');
  v.className = 'section-video';
  v.id = 'bg-' + (section.id || Math.random().toString(36).slice(2, 7));
  v.muted = true; v.loop = true; v.playsInline = true;
  v.setAttribute('preload', 'none');
  v.setAttribute('aria-hidden', 'true');
  v.setAttribute('tabindex', '-1');
  if (entry.poster) { v.setAttribute('poster', entry.poster); }

  var scrim = document.createElement('div');
  scrim.className = 'section-video-scrim';

  section.insertBefore(scrim, section.firstChild);
  section.insertBefore(v, section.firstChild);

  // Whatever the section's own children are, they must sit above the backdrop.
  // Only a child that is still statically positioned needs lifting: go by the
  // computed position, not the inline one. Several bands hold a decorative canvas
  // that the stylesheet places with position:absolute and no inline style of its
  // own, so writing 'relative' onto it would drop it into the flow and push the
  // real content down by the full height of the section.
  Array.prototype.forEach.call(section.children, function (c) {
    if (c === v || c === scrim || c.style.zIndex) { return; }
    if (window.getComputedStyle(c).position === 'static') { c.style.position = 'relative'; }
    c.style.zIndex = '2';
  });
  return v;
}

// Takes a backdrop out of a section entirely: the video, the scrim, the
// positioning classes and the inline stacking that was added with them. The
// section is left as it would look with no background at all.
function zowardDetachBackground(section) {
  if (!section) { return; }
  var v = section.querySelector(':scope > video.section-video');
  var scrim = section.querySelector(':scope > .section-video-scrim');
  if (v) { section.removeChild(v); }
  if (scrim) { section.removeChild(scrim); }
  section.classList.remove('has-video', 'has-video--dark');
  Array.prototype.forEach.call(section.children, function (c) {
    // only the stacking this file set inline; anything from the stylesheet stays
    if (c.style && c.style.zIndex === '2') { c.style.zIndex = ''; c.style.position = ''; }
  });
}

function zowardSetVideoSource(v, url, type) {
  while (v.firstChild) { v.removeChild(v.firstChild); }
  if (url) {
    var src = document.createElement('source');
    src.setAttribute('src', url);
    src.setAttribute('type', type || 'video/mp4');
    v.appendChild(src);
  }
  try { v.load(); } catch (e) { /* ignore */ }
}

// Applies any override to the backdrops on the page currently open. Keys are
// either a video element's id, or "sec:<id>" for a section being given a
// backdrop it did not have.
function zowardApplyBackgrounds(mapOverride) {
  var map = mapOverride || zowardEffectiveBackgrounds();
  if (!map) { return; }
  var page = location.pathname.split('/').pop() || 'index.html';

  Object.keys(map).forEach(function (k) {
    if (k.indexOf(page + '|') !== 0) { return; }
    var target = k.slice(page.length + 1);
    var entry = map[k] || {};
    var v;

    var section;
    if (target.indexOf('sec:') === 0) {
      section = document.getElementById(target.slice(4));
      if (!section) { return; }
      if (entry.off) { zowardDetachBackground(section); return; }
      v = section.querySelector(':scope > video.section-video') || zowardAttachBackground(section, entry);
      if (!v) { return; }
    } else {
      v = document.getElementById(target);
      if (!v) { return; }
      if (entry.off) { zowardDetachBackground(v.closest('section, .cta-band, .quote-section') || v.parentNode); return; }
    }

    if (entry.poster) { v.setAttribute('poster', entry.poster); }
    if (entry.video) { zowardSetVideoSource(v, entry.video, entry.videoType); }
  });
}

// Every section the admin could attach a backdrop to, reported to the preview's
// parent so the Pages tab can list them without parsing HTML itself.
// Taken before any override is applied. Afterwards a deleted backdrop no
// longer exists in the DOM, so a list built then would drop the section and
// leave no way to put it back.
var zowardSectionSnapshot = null;

function zowardSectionsOnPage() {
  if (zowardSectionSnapshot) { return zowardSectionSnapshot; }
  return zowardScanSections();
}

function zowardScanSections() {
  var page = location.pathname.split('/').pop() || 'index.html';
  var out = [];
  Array.prototype.forEach.call(document.querySelectorAll('section, .cta-band, .quote-section'), function (sec) {
    var v = sec.querySelector(':scope > video.section-video');
    if (!v && !sec.id) { return; }           // nothing stable to key on
    var heading = sec.querySelector('h1, h2, h3');
    var label = (heading && heading.textContent.trim().slice(0, 44)) ||
                (sec.id ? sec.id.replace(/-/g, ' ') : 'Section');
    out.push({
      page: page,
      target: v ? v.id : ('sec:' + sec.id),
      label: label,
      hasVideo: !!v,
      shipsWith: !!v,                 // true if the page itself provides one
      poster: v ? (v.getAttribute('poster') || '') : ''
    });
  });
  return out;
}

if (typeof window !== 'undefined') {
  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!d || d.zoward !== 'bg-query') { return; }
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ zoward: 'bg-sections', sections: zowardSectionsOnPage() }, '*');
    }
  });
  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!d || d.zoward !== 'bg-apply') { return; }
    zowardApplyBackgrounds(d.map || null);
  });
}

function zowardBackgroundsInit() {
  zowardSectionSnapshot = zowardScanSections();   // snapshot first, then change things
  zowardApplyBackgrounds();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', zowardBackgroundsInit);
  } else {
    zowardBackgroundsInit();
  }
}
