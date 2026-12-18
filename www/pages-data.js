/* Zoward - custom pages.

   The site is a set of static HTML files, so the admin running in a browser cannot
   write a new .html onto the host. A custom page is therefore a record, and one
   generic file (page.html) renders whichever record the ?p= slug asks for.

   That means:
     - adding a page is saving a record, deleting it is removing one
     - the URL of a custom page is page.html?p=<slug>
     - the nine hand-built pages are NOT records and cannot be deleted here; they are
       edited in place by cms.js, which is a different mechanism entirely

   This file is loaded on every public page so that links to published pages appear
   in the footer. Only page.html uses the rendering half. */

var ZOWARD_PAGES_KEY = 'zoward_custom_pages';

/* Where a page's link is offered in the footer. 'none' keeps a page reachable by
   its URL but unlisted, which is what you want for a page still being written or
   one you link to from somewhere else yourself. */
var ZOWARD_PAGE_SLOTS = [
  { id: 'none',     label: 'Not listed anywhere' },
  { id: 'explore',  label: 'Footer - Explore' },
  { id: 'involved', label: 'Footer - Get Involved' },
  { id: 'legal',    label: 'Footer - bottom row (Privacy, Terms)' }
];

/* The built-in pages. Listed so the admin can show them, and so a new slug cannot
   be confused with one of them. They are files, not records, and are never deletable. */
var ZOWARD_BUILTIN_PAGES = [
  { file: 'index.html',        label: 'Home' },
  { file: 'guidelines.html',   label: 'Recognition Guidelines' },
  { file: 'recipients.html',   label: 'Recipients' },
  { file: 'partnerships.html', label: 'Partnership Opportunities' },
  { file: 'partners.html',     label: 'Our Partners' },
  { file: 'founders.html',     label: 'Meet the Team' },
  { file: 'news.html',         label: 'News & Updates' },
  { file: 'registration.html', label: 'Registration' },
  { file: 'ecosystem.html',    label: 'Ecosystem Directory' }
];

function zowardPageEscape(s){
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/* A slug becomes part of a URL, so it is kept to lowercase letters, digits and
   single hyphens. Anything else is dropped rather than escaped, which keeps the
   address readable and leaves nothing to interpret. */
function zowardSlugify(text){
  var s = String(text || '').toLowerCase();
  // strip accents so "Confidentialité" becomes "confidentialite", not "confidentialit"
  if(s.normalize){ s = s.normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  return s.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
}

function zowardSlugValid(slug){
  return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(String(slug || ''));
}

function zowardLoadPages(){
  var raw = null;
  try { raw = localStorage.getItem(ZOWARD_PAGES_KEY); } catch (e) { return []; }
  if(!raw) return [];
  try {
    var list = JSON.parse(raw);
    return Object.prototype.toString.call(list) === '[object Array]' ? list : [];
  } catch (e) { return []; }
}

function zowardSavePages(list){
  try {
    localStorage.setItem(ZOWARD_PAGES_KEY, JSON.stringify(list || []));
    return true;
  } catch (e) { return false; }
}

function zowardFindPage(slug){
  var list = zowardLoadPages();
  for(var i = 0; i < list.length; i++){
    if(list[i] && list[i].slug === slug) return list[i];
  }
  return null;
}

function zowardPageUrl(slug){
  return 'page.html?p=' + encodeURIComponent(slug);
}

/* Published pages only. A draft is reachable by its URL so it can be checked, but
   it is never linked from the footer. */
function zowardPublishedPages(slot){
  return zowardLoadPages().filter(function(p){
    return p && p.status === 'published' && (!slot || p.nav === slot);
  });
}

function zowardPageTitle(page, lang){
  if(lang === 'fr' && page.titleFr) return page.titleFr;
  return page.title || page.slug;
}

/* ---- footer links on every page ---- */

/* Explore and Get Involved already hold real links, so published pages are added
   to them. The bottom row is different: its Privacy Policy and Terms of Use links
   have never pointed anywhere. Once any page is published into that row it takes
   the row over completely, which replaces those dead links instead of sitting
   beside them. With no legal page published the row is left exactly as it is. */
function zowardRenderPageLinks(ev){
  var lang = 'en';
  if(ev && ev.detail && ev.detail.lang){
    lang = ev.detail.lang;
  } else {
    try { lang = localStorage.getItem('zoward_lang') === 'fr' ? 'fr' : 'en'; } catch (e) {}
  }

  ['explore', 'involved'].forEach(function(slot){
    var ul = document.getElementById('footer-' + slot);
    if(!ul) return;
    ul.querySelectorAll('[data-page-link]').forEach(function(li){ li.remove(); });
    zowardPublishedPages(slot).forEach(function(p){
      var li = document.createElement('li');
      li.setAttribute('data-page-link', '');
      li.innerHTML = '<a href="' + zowardPageEscape(zowardPageUrl(p.slug)) + '">' +
                     zowardPageEscape(zowardPageTitle(p, lang)) + '</a>';
      ul.appendChild(li);
    });
  });

  var legal = document.getElementById('footer-legal');
  if(!legal) return;
  var pages = zowardPublishedPages('legal');
  if(!pages.length) return;
  legal.innerHTML = pages.map(function(p){
    return '<a href="' + zowardPageEscape(zowardPageUrl(p.slug)) + '">' +
           zowardPageEscape(zowardPageTitle(p, lang)) + '</a>';
  }).join('');
}

if(typeof document !== 'undefined'){
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', zowardRenderPageLinks);
  } else {
    zowardRenderPageLinks();
  }
  document.addEventListener('zoward:lang', zowardRenderPageLinks);
}
