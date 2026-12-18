// Shared post data helpers for Zoward News & Updates
// Used by news.html, post.html. blog-admin.html has its own copy (kept in sync manually)
// since it also needs save/delete logic this file doesn't provide.

var ZOWARD_STORAGE_KEY = 'zoward_news_posts';

var ZOWARD_DEFAULT_POSTS = [
  { id: 1, title: 'Zoward opens nominations for 2026', category: 'Announcements', status: 'Published', date: 'July 20, 2026', excerpt: "Applications open across all four recognition areas ahead of this year's Award Ceremony.", content: "Zoward has officially opened nominations for its 2026 recognition cycle. Innovators, institutions, and investors across the four core recognition areas, Innovation & Business Impact, Economic & Industry Impact, Organizational & Institutional Impact, and Investment & Capital Impact, are invited to submit their work for review.\n\nThe nomination window stays open ahead of this year's Award Ceremony, where recognized impact creators will be formally honored on the Zoward stage. Submissions are assessed against Zoward's core principle that excellence is demonstrated through meaningful outcomes, with evidence supporting claimed achievements.\n\nZoward's recognition team will review submissions on a rolling basis, with shortlists announced in the weeks leading up to the ceremony.", image: 'images/news-nominations.svg', video: '', audio: '' },
  { id: 2, title: 'Inside Organizational & Institutional Impact', category: 'Impact Stories', status: 'Published', date: 'July 12, 2026', excerpt: 'What sets institutional-grade impact apart, and how it is evaluated.', content: "Organizational & Institutional Impact is one of Zoward's four core recognition areas, built to recognize institutions whose operations, programs, initiatives, and institutional contributions generate meaningful economic, technological, or community outcomes.\n\nUnlike individual recognition tracks, this area looks at systemic outcomes: how an institution's operations, programs, and initiatives translate into economic, technological, or community impact. Assessors look past visibility and activity, asking instead what the results are and what evidence supports them.\n\nInstitutions recognized in this area become visible and discoverable to Zoward's wider ecosystem of innovators, institutions, and investors, opening pathways to collaboration, partnership, and investment.", image: 'images/news-institutional.svg', video: '', audio: '' },
  { id: 3, title: 'Zoward welcomes new government partners', category: 'Partner News', status: 'Draft', date: 'July 05, 2026', excerpt: 'Expanding the credibility infrastructure across East Africa.', content: "Zoward is expanding its network of government partnerships across East Africa, strengthening the credibility infrastructure that connects recognized impact creators with institutional and public-sector opportunities.\n\nThese partnerships form part of Zoward's wider ecosystem of innovators, institutions, and investors, and are aimed at making recognized impact more discoverable to the people and institutions positioned to support it.\n\nMore details on specific partner announcements will follow as agreements are finalized.", image: 'images/news-government-partners.svg', video: '', audio: '' }
];

function zowardLoadPosts() {
  try {
    var raw = localStorage.getItem(ZOWARD_STORAGE_KEY);
    if (raw) { return JSON.parse(raw); }
  } catch (e) {
    return null; // signals storage unavailable
  }
  return ZOWARD_DEFAULT_POSTS.slice();
}

function zowardEscapeHtml(str) {
  var div = document.createElement('div');
  div.textContent = str || '';
  return div.innerHTML;
}

// Turns "July 20, 2026" into "Jul 20"
function zowardShortDate(dateStr) {
  try {
    var d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  } catch (e) {
    return dateStr;
  }
}

function zowardReadTime(post) {
  var text = (post.content || post.excerpt || '');
  var words = text.trim().split(/\s+/).filter(Boolean).length;
  var minutes = Math.max(2, Math.round(words / 180));
  return minutes + ' min read';
}

// ---------------------------------------------------------------------------
// Media + rich content rendering, shared by news.html, post.html and the admin
// ---------------------------------------------------------------------------

// Pulls the id out of the YouTube / Vimeo URL shapes people actually paste.
function zowardVideoSource(url) {
  var u = (url || '').trim();
  if (!u) { return null; }
  var yt = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  if (yt) { return { kind: 'embed', src: 'https://www.youtube-nocookie.com/embed/' + yt[1], title: 'YouTube video player' }; }
  var vm = u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) { return { kind: 'embed', src: 'https://player.vimeo.com/video/' + vm[1], title: 'Vimeo video player' }; }
  return { kind: 'file', src: u };
}

function zowardVideoHtml(url) {
  var v = zowardVideoSource(url);
  if (!v) { return ''; }
  if (v.kind === 'embed') {
    return '<div class="media-frame media-frame--video">' +
      '<iframe src="' + zowardEscapeAttr(v.src) + '" title="' + zowardEscapeAttr(v.title) + '" loading="lazy" ' +
      'allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>';
  }
  return '<div class="media-frame media-frame--video">' +
    '<video src="' + zowardEscapeAttr(v.src) + '" controls preload="metadata" playsinline></video></div>';
}

function zowardAudioHtml(url) {
  var u = (url || '').trim();
  if (!u) { return ''; }
  return '<figure class="media-audio"><audio src="' + zowardEscapeAttr(u) + '" controls preload="metadata"></audio></figure>';
}

function zowardEscapeAttr(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;').replace(/"/g, '&quot;')
    .replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// The composer saves HTML. Older posts are plain text with blank lines between
// paragraphs. Anything that isn't on the whitelist below is dropped, so a post
// can never introduce script or event handlers into a public page.
var ZOWARD_ALLOWED_TAGS = {
  P:1, BR:1, STRONG:1, B:1, EM:1, I:1, U:1, S:1, UL:1, OL:1, LI:1,
  H2:1, H3:1, H4:1, BLOCKQUOTE:1, PRE:1, CODE:1, HR:1, A:1, FIGURE:1, FIGCAPTION:1,
  IMG:1, VIDEO:1, AUDIO:1, IFRAME:1, DIV:1, SPAN:1
};
var ZOWARD_ALLOWED_ATTRS = {
  A: ['href', 'title'],
  IMG: ['src', 'alt'],
  VIDEO: ['src', 'controls', 'preload', 'playsinline'],
  AUDIO: ['src', 'controls', 'preload'],
  IFRAME: ['src', 'title', 'loading', 'allow', 'allowfullscreen'],
  DIV: ['class'],
  FIGURE: ['class'],
  SPAN: ['class']
};
var ZOWARD_ALLOWED_IFRAME = /^https:\/\/(?:www\.)?(?:youtube-nocookie\.com|youtube\.com|player\.vimeo\.com)\//;

/* Text colour is the only thing allowed through the style attribute, and only as a
   plain colour value. A whole style attribute is not safe to keep: it can fetch a
   remote image (which leaks who opened the page), or lay an element over the rest
   of the page. So the attribute is rebuilt from scratch, holding at most a colour
   that matches this pattern, and dropped entirely otherwise. */
var ZOWARD_COLOR_OK = /^(#[0-9a-f]{3}|#[0-9a-f]{4}|#[0-9a-f]{6}|#[0-9a-f]{8}|rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\)|rgba\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*(0|1|0?\.\d+)\s*\))$/i;
var ZOWARD_COLOR_TAGS = { SPAN:1, P:1, H2:1, H3:1, H4:1, LI:1, A:1, STRONG:1, EM:1, U:1, BLOCKQUOTE:1, DIV:1, FIGCAPTION:1 };

function zowardColorOf(styleText){
  var m = /(^|;)\s*color\s*:\s*([^;]+)/i.exec(String(styleText || ''));
  if (!m) { return ''; }
  var v = m[2].trim().replace(/\s+/g, ' ');
  return ZOWARD_COLOR_OK.test(v) ? v : '';
}

function zowardSafeUrl(value, allowData) {
  var v = String(value || '').trim();
  if (/^(https?:|mailto:|#|\/|\.\/|\.\.\/)/i.test(v)) { return v; }
  if (allowData && /^data:(image|video|audio)\//i.test(v)) { return v; }
  if (/^[\w./-]+$/.test(v)) { return v; }   // relative path such as images/x.svg
  return '';
}

// Elements whose *contents* must go with them. Unwrapping these is unsafe:
// the browser parses their innards under different rules, so text that looked
// inert on the first parse can come back as live markup on the second.
var ZOWARD_DROP_WHOLE = {
  SCRIPT:1, STYLE:1, NOSCRIPT:1, TEMPLATE:1, XMP:1, PLAINTEXT:1,
  SVG:1, MATH:1, FRAME:1, FRAMESET:1, OBJECT:1, EMBED:1, APPLET:1, BASE:1, LINK:1, META:1
};

// Walks the live tree. Nodes promoted out of a disallowed parent are examined
// too: the previous version snapshotted childNodes first, so a payload nested
// inside a stripped tag was moved up and never cleaned.
function zowardCleanNode(node) {
  var child = node.firstChild;
  while (child) {
    var next = child.nextSibling;

    if (child.nodeType === 3) { child = next; continue; }          // text is fine
    if (child.nodeType === 8) { node.removeChild(child); child = next; continue; } // comments out

    if (child.nodeType !== 1 || ZOWARD_DROP_WHOLE[child.tagName]) {
      node.removeChild(child);                                     // contents go too
      child = next;
      continue;
    }

    if (!ZOWARD_ALLOWED_TAGS[child.tagName]) {
      var first = child.firstChild;
      while (child.firstChild) { node.insertBefore(child.firstChild, child); }
      node.removeChild(child);
      child = first || next;                                       // re-examine what moved up
      continue;
    }

    var keep = ZOWARD_ALLOWED_ATTRS[child.tagName] || [];
    // read the colour before the attribute is thrown away with everything else
    var colour = ZOWARD_COLOR_TAGS[child.tagName] ? zowardColorOf(child.getAttribute('style')) : '';
    Array.prototype.slice.call(child.attributes).forEach(function (attr) {
      var n = attr.name.toLowerCase();
      // belt and braces: never keep an event handler even if an allowlist slips
      if (keep.indexOf(attr.name) === -1 || n.indexOf('on') === 0) {
        child.removeAttribute(attr.name);
      }
    });
    if (colour) { child.setAttribute('style', 'color: ' + colour); }

    if (child.tagName === 'A') {
      var href = zowardSafeUrl(child.getAttribute('href'));
      if (href) { child.setAttribute('href', href); child.setAttribute('rel', 'noopener noreferrer'); child.setAttribute('target', '_blank'); }
      else { child.removeAttribute('href'); }
    }
    if (child.tagName === 'IMG' || child.tagName === 'VIDEO' || child.tagName === 'AUDIO') {
      var src = zowardSafeUrl(child.getAttribute('src'), true);
      if (src) { child.setAttribute('src', src); }
      else { node.removeChild(child); child = next; continue; }
    }
    if (child.tagName === 'IFRAME') {
      var isrc = String(child.getAttribute('src') || '');
      if (!ZOWARD_ALLOWED_IFRAME.test(isrc)) { node.removeChild(child); child = next; continue; }
    }

    zowardCleanNode(child);
    child = next;
  }
}

function zowardSanitizeHtml(html) {
  // The result is handed back as a string and re-parsed by whoever inserts it.
  // A single pass is not enough: serialising a cleaned tree can produce markup
  // that parses differently the second time (mutation XSS). Clean repeatedly
  // until the output stops changing, which is the only state that is safe to
  // insert.
  var current = String(html || '');
  for (var pass = 0; pass < 4; pass++) {
    var holder = document.createElement('div');
    holder.innerHTML = current;
    zowardCleanNode(holder);
    var out = holder.innerHTML;
    if (out === current) { return out; }
    current = out;
  }
  // Did not settle in four passes: refuse to emit markup we cannot vouch for.
  var plain = document.createElement('div');
  plain.innerHTML = current;
  return zowardEscapeHtml(plain.textContent || '');
}

// True when the stored content came from the rich composer rather than a textarea.
function zowardIsRich(content) {
  return /<(p|h2|h3|h4|ul|ol|li|blockquote|pre|figure|div|img|br|strong|em)\b/i.test(content || '');
}

function zowardContentHtml(post) {
  var text = post.content && post.content.trim() ? post.content : (post.excerpt || '');
  if (zowardIsRich(text)) { return zowardSanitizeHtml(text); }
  return text.split(/\n+/).filter(Boolean).map(function (para) {
    return '<p>' + zowardEscapeHtml(para) + '</p>';
  }).join('');
}

// ---------------------------------------------------------------------------
// Uploads and storage budget
//
// Everything a post carries is kept in localStorage, which browsers cap at
// roughly 5 MB for the whole origin. A single phone photo is larger than that
// once base64-encoded, so an uploaded image has to be resized before it is
// stored or the save fails and the post is lost.
// ---------------------------------------------------------------------------

var ZOWARD_IMAGE_MAX_DIM = 1600;   // plenty for a full-width cover
var ZOWARD_IMAGE_QUALITY = 0.82;
var ZOWARD_STORAGE_BUDGET = 4.5 * 1024 * 1024;

// Draws the picture onto a canvas and hands back a JPEG data URL small enough to
// store. One cover should not eat the whole budget, so if the first encode is still
// over target the image is stepped down and re-encoded until it fits.
var ZOWARD_IMAGE_TARGET = 420 * 1024;   // characters of data URI, not bytes on disk

function zowardCompressImage(file, done) {
  if (!file || file.type.indexOf('image/') !== 0) { done(null); return; }
  var reader = new FileReader();
  reader.onload = function (ev) {
    var original = ev.target.result;
    var img = new Image();
    img.onload = function () {
      var best = null;
      var dim = ZOWARD_IMAGE_MAX_DIM;
      var quality = ZOWARD_IMAGE_QUALITY;
      for (var attempt = 0; attempt < 6; attempt++) {
        var out = zowardDrawToJpeg(img, dim, quality);
        if (!out) { break; }
        best = out;
        if (out.length <= ZOWARD_IMAGE_TARGET) { break; }
        dim = Math.round(dim * 0.78);
        quality = Math.max(0.55, quality - 0.07);
      }
      if (!best) { done(original); return; }
      done(best.length < original.length ? best : original);
    };
    img.onerror = function () { done(original); };
    img.src = original;
  };
  reader.onerror = function () { done(null); };
  reader.readAsDataURL(file);
}

function zowardDrawToJpeg(img, maxDim, quality) {
  var w = img.naturalWidth, h = img.naturalHeight;
  var scale = Math.min(1, maxDim / Math.max(w, h));
  var cw = Math.max(1, Math.round(w * scale)), ch = Math.max(1, Math.round(h * scale));
  try {
    var canvas = document.createElement('canvas');
    canvas.width = cw; canvas.height = ch;
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff';            // JPEG has no alpha; avoids black edges on PNGs
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, 0, 0, cw, ch);
    return canvas.toDataURL('image/jpeg', quality);
  } catch (e) {
    return null;
  }
}

function zowardFormatBytes(n) {
  if (n < 1024) { return n + ' B'; }
  if (n < 1048576) { return (n / 1024).toFixed(0) + ' KB'; }
  return (n / 1048576).toFixed(1) + ' MB';
}

// How much of the origin's storage this site is already using.
function zowardStorageUsed() {
  var total = 0;
  try {
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      total += k.length + (localStorage.getItem(k) || '').length;
    }
  } catch (e) { return 0; }
  return total * 2;   // localStorage counts UTF-16 code units
}

// Writes a key and says plainly whether it worked, so callers can stop and tell
// the user rather than carrying on as though the data were safe.
function zowardTryStore(key, value) {
  var payload = JSON.stringify(value);
  try {
    localStorage.setItem(key, payload);
    return { ok: true, bytes: payload.length * 2 };
  } catch (e) {
    var quota = e && (e.name === 'QuotaExceededError' ||
                      e.name === 'NS_ERROR_DOM_QUOTA_REACHED' || e.code === 22);
    return { ok: false, quota: !!quota, bytes: payload.length * 2, error: e };
  }
}
