/* Zoward - partner logos.
   Shared by partnerships.html (public honeycomb) and blog-admin.html (management).
   Storage mirrors founders-data.js: localStorage in browser-only mode, Supabase when configured. */

var ZOWARD_PARTNERS_KEY = 'zoward_partners';
var ZOWARD_LOGO_MAX_PX = 320;          /* longest edge of a stored logo */
var ZOWARD_LOGO_TARGET = 120 * 1024;   /* ~120 KB per logo keeps the 5 MB quota usable */

/* No partners are shipped by default. Zoward adds its own from the admin page. */
var ZOWARD_DEFAULT_PARTNERS = [];

function zowardLoadPartners() {
  try {
    var raw = localStorage.getItem(ZOWARD_PARTNERS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function zowardSavePartners(partners) {
  try {
    localStorage.setItem(ZOWARD_PARTNERS_KEY, JSON.stringify(partners));
    return true;
  } catch (e) {
    return false;
  }
}

function zowardPartnerInitials(name) {
  var parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

/* Downscale a logo before storing it. PNG is kept so transparent logos stay transparent;
   if the PNG is too heavy the image is re-encoded as JPEG on a white background. */
function zowardCompressLogo(file, cb) {
  var reader = new FileReader();
  reader.onload = function (ev) {
    var img = new Image();
    img.onload = function () {
      var scale = Math.min(1, ZOWARD_LOGO_MAX_PX / Math.max(img.width, img.height));
      var w = Math.max(1, Math.round(img.width * scale));
      var h = Math.max(1, Math.round(img.height * scale));

      var canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      var ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);

      var out = canvas.toDataURL('image/png');
      if (out.length * 0.75 > ZOWARD_LOGO_TARGET) {
        ctx.globalCompositeOperation = 'destination-over';
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        var q = 0.9;
        do {
          out = canvas.toDataURL('image/jpeg', q);
          q -= 0.1;
        } while (out.length * 0.75 > ZOWARD_LOGO_TARGET && q > 0.3);
      }
      cb(null, out);
    };
    img.onerror = function () { cb(new Error('That file could not be read as an image.')); };
    img.src = ev.target.result;
  };
  reader.onerror = function () { cb(new Error('That file could not be read.')); };
  reader.readAsDataURL(file);
}

/* Split a list into honeycomb rows that alternate long, short, long...
   so the tiles nest instead of sitting in a plain grid. */
function zowardHoneycombRows(items, perRow) {
  if (perRow < 2) perRow = 2;
  var rows = [], i = 0, long = true;
  while (i < items.length) {
    var n = long ? perRow : perRow - 1;
    rows.push(items.slice(i, i + n));
    i += n;
    long = !long;
  }
  return rows;
}

/* How wide a honeycomb should be for this many logos at this viewport. */
function zowardHoneycombWidth(count, maxPerRow) {
  var natural = Math.ceil(Math.sqrt(count * 1.6));
  return Math.max(2, Math.min(maxPerRow, natural));
}
