/* Zoward - the ecosystem directory.

   Who Zoward has recognised, and who stands alongside them: innovators,
   institutions, investors and partners. This is the opposite of a social feed.
   Nothing here is posted by members; every entry is put there by Zoward, which is
   what makes it worth reading on a recognition platform.

   Nothing ships by default. An empty directory says it is empty, because inventing
   members to make a page look busy is the one thing a credibility platform cannot
   do. Storage mirrors partners-data.js: localStorage in browser-only mode,
   Supabase when it is configured. */

var ZOWARD_DIRECTORY_KEY = 'zoward_directory';

/* The three audience types the Ecosystem menu has always named, plus partners,
   who are listed alongside them rather than recognised. */
var ZOWARD_DIR_KINDS = [
  { id: 'innovator',   en: 'Innovators',   fr: 'Innovateurs' },
  { id: 'institution', en: 'Institutions', fr: 'Institutions' },
  { id: 'investor',    en: 'Investors',    fr: 'Investisseurs' },
  { id: 'partner',     en: 'Partners',     fr: 'Partenaires' }
];

/* The same four areas the registration form offers, so an entry can be filtered by
   the area it was recognised under without a second vocabulary to keep in step. */
var ZOWARD_DIR_AREAS = [
  'Innovation & Business Impact',
  'Economic & Industry Impact',
  'Organizational & Institutional Impact',
  'Investment & Capital Impact'
];

var ZOWARD_DEFAULT_DIRECTORY = [];

function zowardLoadDirectory() {
  try {
    var raw = localStorage.getItem(ZOWARD_DIRECTORY_KEY);
    if (!raw) { return ZOWARD_DEFAULT_DIRECTORY.slice(); }
    var list = JSON.parse(raw);
    return Object.prototype.toString.call(list) === '[object Array]' ? list : [];
  } catch (e) {
    return ZOWARD_DEFAULT_DIRECTORY.slice();
  }
}

function zowardSaveDirectory(list) {
  try {
    localStorage.setItem(ZOWARD_DIRECTORY_KEY, JSON.stringify(list || []));
    return true;
  } catch (e) {
    return false;
  }
}

/* Only published entries are ever shown. A draft is somewhere to prepare an entry
   before a recognition is announced. */
function zowardDirectoryPublished() {
  return zowardLoadDirectory().filter(function (e) {
    return e && e.status === 'published' && e.name;
  });
}

function zowardDirKindLabel(id, lang) {
  for (var i = 0; i < ZOWARD_DIR_KINDS.length; i++) {
    if (ZOWARD_DIR_KINDS[i].id === id) {
      return lang === 'fr' ? ZOWARD_DIR_KINDS[i].fr : ZOWARD_DIR_KINDS[i].en;
    }
  }
  return id || '';
}

/* Initials stand in for a logo, the same way the partner honeycomb does it, so an
   entry never needs an image before it can be listed. */
function zowardDirInitials(name) {
  var parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) { return '?'; }
  if (parts.length === 1) { return parts[0].slice(0, 2).toUpperCase(); }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function zowardDirEscape(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/* Only a real, plain web address is ever turned into a link. Anything else is
   dropped rather than shown, so a mistyped entry cannot become a javascript: link. */
function zowardDirLink(url) {
  var u = String(url || '').trim();
  if (!u) { return ''; }
  // Anything carrying a scheme of its own must be http or https. Without this a
  // value like javascript:… just gets https:// stuck on the front and passes.
  if (/^[a-z][a-z0-9+-]*:/i.test(u) && !/^https?:\/\//i.test(u)) { return ''; }
  if (!/^https?:\/\//i.test(u)) { u = 'https://' + u; }
  // and it has to look like a real host, so a typo does not become a dead link
  return /^https?:\/\/[a-z0-9-]+(\.[a-z0-9-]+)+(:\d+)?([\/?#][^\s"'<>]*)?$/i.test(u) ? u : '';
}

function zowardDirMatches(entry, q, kind, area) {
  if (kind && entry.kind !== kind) { return false; }
  if (area && entry.area !== area) { return false; }
  if (!q) { return true; }
  var hay = [entry.name, entry.country, entry.area, entry.blurb, entry.blurbFr,
             entry.recognisedFor, entry.recognisedForFr].join(' ').toLowerCase();
  return hay.indexOf(q.toLowerCase()) !== -1;
}
