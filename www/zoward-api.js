// ---------------------------------------------------------------------------
// Talks to Supabase over plain HTTP. No SDK, no third-party script on the page.
//
// Everything here degrades: if Supabase is not configured in site-config.js the
// calls fall back to the browser-storage behaviour the site had before, so the
// pages keep working offline and during local design work.
//
// Which parts are real security:
//   The row-level security policies in 5-backend/01-schema.sql are. They run in
//   the database, so a role that may not read applications genuinely cannot,
//   whatever the browser sends. The role checks in this file are only there to
//   decide which tabs to draw.
// ---------------------------------------------------------------------------

var ZOWARD_TOKEN_KEY = 'zoward_auth_tokens';

var ZOWARD_SUPABASE_OVERRIDE_KEY = 'zoward_supabase_override';

/* Connection details come from site-config.js. The admin's Connection tab can also
   hold a pair in this browser, so the whole chain can be tried before the file is
   edited. The override never reaches a visitor: their browser has only the file. */
function zowardSupabaseOverride() {
  try {
    var raw = localStorage.getItem(ZOWARD_SUPABASE_OVERRIDE_KEY);
    var o = raw ? JSON.parse(raw) : null;
    return (o && o.url && o.anonKey) ? o : null;
  } catch (e) { return null; }
}

function zowardSetSupabaseOverride(url, anonKey) {
  try {
    if (!url || !anonKey) { localStorage.removeItem(ZOWARD_SUPABASE_OVERRIDE_KEY); return true; }
    localStorage.setItem(ZOWARD_SUPABASE_OVERRIDE_KEY,
      JSON.stringify({ url: String(url).trim().replace(/\/+$/, ''), anonKey: String(anonKey).trim() }));
    return true;
  } catch (e) { return false; }
}

function zowardApiConfig() {
  var c = zowardSupabaseOverride() || (window.ZOWARD_SITE || {}).supabase || {};
  var ok = !!(c.url && c.anonKey);
  return { url: (c.url || '').replace(/\/+$/, ''), anonKey: c.anonKey || '', enabled: ok };
}

function zowardApiEnabled() { return zowardApiConfig().enabled; }

// --- tokens ----------------------------------------------------------------

function zowardSaveTokens(t) {
  try { localStorage.setItem(ZOWARD_TOKEN_KEY, JSON.stringify(t)); } catch (e) {}
}
function zowardReadTokens() {
  try {
    var raw = localStorage.getItem(ZOWARD_TOKEN_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}
function zowardClearTokens() {
  try { localStorage.removeItem(ZOWARD_TOKEN_KEY); } catch (e) {}
}

function zowardTokenExpired(t) {
  return !t || !t.expires_at || (Date.now() / 1000) > (t.expires_at - 60);
}

// --- low level -------------------------------------------------------------

function zowardApiFetch(path, options) {
  var cfg = zowardApiConfig();
  options = options || {};
  var headers = {
    'apikey': cfg.anonKey,
    'Content-Type': 'application/json'
  };
  if (options.anonOnly) {
    // Applicant-facing calls are deliberately anonymous. Without this, a stale or
    // expired admin token left in this browser would be sent instead of the anon key
    // and the applicant's submission would fail with a permission error.
    headers['Authorization'] = 'Bearer ' + cfg.anonKey;
  } else {
    var tokens = zowardReadTokens();
    headers['Authorization'] = 'Bearer ' + ((tokens && tokens.access_token) || cfg.anonKey);
  }
  Object.keys(options.headers || {}).forEach(function (k) { headers[k] = options.headers[k]; });

  return fetch(cfg.url + path, {
    method: options.method || 'GET',
    headers: headers,
    body: options.body ? JSON.stringify(options.body) : undefined
  }).then(function (res) {
    if (res.status === 204) { return { ok: true, data: null, status: 204 }; }
    return res.text().then(function (text) {
      var data = null;
      try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
      return { ok: res.ok, status: res.status, data: data };
    });
  });
}

// Refreshes a stale token once, then runs the request.
function zowardWithSession(run) {
  var tokens = zowardReadTokens();
  if (!zowardTokenExpired(tokens)) { return run(); }
  if (!tokens || !tokens.refresh_token) { return run(); }
  var cfg = zowardApiConfig();
  return fetch(cfg.url + '/auth/v1/token?grant_type=refresh_token', {
    method: 'POST',
    headers: { 'apikey': cfg.anonKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh_token: tokens.refresh_token })
  }).then(function (res) { return res.ok ? res.json() : null; })
    .then(function (json) {
      if (json && json.access_token) {
        json.expires_at = Math.floor(Date.now() / 1000) + (json.expires_in || 3600);
        zowardSaveTokens(json);
      } else {
        zowardClearTokens();
      }
      return run();
    })
    .catch(function () { return run(); });
}

// --- auth ------------------------------------------------------------------

// Resolves to { ok, profile } or { ok:false, error }.
function zowardSignIn(email, password) {
  var cfg = zowardApiConfig();
  return fetch(cfg.url + '/auth/v1/token?grant_type=password', {
    method: 'POST',
    headers: { 'apikey': cfg.anonKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: email, password: password })
  }).then(function (res) {
    return res.json().then(function (json) { return { res: res, json: json }; });
  }).then(function (r) {
    if (!r.res.ok || !r.json.access_token) {
      return { ok: false, error: (r.json && (r.json.error_description || r.json.msg)) || 'Those details were not accepted.' };
    }
    r.json.expires_at = Math.floor(Date.now() / 1000) + (r.json.expires_in || 3600);
    zowardSaveTokens(r.json);
    return zowardLoadProfile();
  }).catch(function () {
    return { ok: false, error: 'Could not reach the server. Check the connection and try again.' };
  });
}

function zowardLoadProfile() {
  return zowardApiFetch('/rest/v1/profiles?select=id,email,full_name,role&limit=1')
    .then(function (r) {
      if (!r.ok || !r.data || !r.data.length) {
        zowardClearTokens();
        return { ok: false, error: 'That account has no admin profile yet. An owner needs to add one.' };
      }
      var p = r.data[0];
      return { ok: true, profile: { username: p.email, name: p.full_name || p.email, role: p.role } };
    });
}

function zowardSignOut() {
  var tokens = zowardReadTokens();
  zowardClearTokens();
  if (!tokens || !tokens.access_token) { return Promise.resolve(); }
  var cfg = zowardApiConfig();
  return fetch(cfg.url + '/auth/v1/logout', {
    method: 'POST',
    headers: { 'apikey': cfg.anonKey, 'Authorization': 'Bearer ' + tokens.access_token }
  }).catch(function () {});
}

// Returns the signed-in profile without asking for a password, or null.
function zowardRestoreSession() {
  var tokens = zowardReadTokens();
  if (!tokens) { return Promise.resolve(null); }
  return zowardWithSession(function () {
    return zowardLoadProfile().then(function (r) { return r.ok ? r.profile : null; });
  });
}

// --- applications ----------------------------------------------------------

function zowardApiCreateApplication(payload, ref) {
  var row = {
    ref: ref,
    status: 'New',
    first_name: payload.firstName, last_name: payload.lastName,
    email: payload.email, phone: payload.phone,
    organization: payload.organization, role_title: payload.role,
    city: payload.city, country: payload.country,
    area: payload.area, joining_as: payload.joiningAs,
    letter_path: payload.letterPath || ''
  };
  return zowardApiFetch('/rest/v1/applications', {
    method: 'POST',
    anonOnly: true,
    // return=minimal matters: asking for the row back would need read permission,
    // which applicants do not have, and the insert would be refused.
    headers: { 'Prefer': 'return=minimal' },
    body: row
  });
}

function zowardApiListApplications() {
  return zowardWithSession(function () {
    return zowardApiFetch('/rest/v1/applications?select=*&order=submitted_at.desc');
  }).then(function (r) {
    if (!r.ok || !Array.isArray(r.data)) { return null; }
    return r.data.map(zowardRowToApplication);
  });
}

function zowardRowToApplication(row) {
  return {
    id: row.id, ref: row.ref, submitted: row.submitted_at, status: row.status,
    firstName: row.first_name, lastName: row.last_name, email: row.email, phone: row.phone,
    organization: row.organization, role: row.role_title, city: row.city, country: row.country,
    area: row.area, joiningAs: row.joining_as, notes: row.notes || '',
    letterPath: row.letter_path || ''
  };
}

function zowardApiUpdateApplication(ref, changes) {
  return zowardWithSession(function () {
    return zowardApiFetch('/rest/v1/applications?ref=eq.' + encodeURIComponent(ref), {
      method: 'PATCH',
      headers: { 'Prefer': 'return=minimal' },
      body: changes
    });
  });
}

function zowardApiDeleteApplication(ref) {
  return zowardWithSession(function () {
    return zowardApiFetch('/rest/v1/applications?ref=eq.' + encodeURIComponent(ref), {
      method: 'DELETE', headers: { 'Prefer': 'return=minimal' }
    });
  });
}

// --- posts -----------------------------------------------------------------

function zowardRowToPost(row) {
  return {
    id: row.id, title: row.title, category: row.category, status: row.status,
    date: row.published_on
      ? new Date(row.published_on + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' })
      : '',
    excerpt: row.excerpt || '', content: row.content || '',
    image: row.image || '', video: row.video || '', audio: row.audio || ''
  };
}

function zowardPostToRow(p) {
  var iso = '';
  var d = new Date(p.date);
  if (!isNaN(d)) { iso = d.toISOString().slice(0, 10); }
  return {
    title: p.title, category: p.category, status: p.status,
    published_on: iso || null, excerpt: p.excerpt, content: p.content,
    image: p.image, video: p.video, audio: p.audio
  };
}

// Published posts only — this is what the public pages call.
function zowardApiListPublishedPosts() {
  return zowardApiFetch('/rest/v1/posts?select=*&status=eq.Published&order=published_on.desc')
    .then(function (r) {
      if (!r.ok || !Array.isArray(r.data)) { return null; }
      return r.data.map(zowardRowToPost);
    }).catch(function () { return null; });
}

// Everything, drafts included — the admin calls this.
function zowardApiListAllPosts() {
  return zowardWithSession(function () {
    return zowardApiFetch('/rest/v1/posts?select=*&order=published_on.desc');
  }).then(function (r) {
    if (!r.ok || !Array.isArray(r.data)) { return null; }
    return r.data.map(zowardRowToPost);
  }).catch(function () { return null; });
}

function zowardApiSavePost(post) {
  var row = zowardPostToRow(post);
  return zowardWithSession(function () {
    if (post.id) {
      return zowardApiFetch('/rest/v1/posts?id=eq.' + encodeURIComponent(post.id), {
        method: 'PATCH', headers: { 'Prefer': 'return=representation' }, body: row
      });
    }
    return zowardApiFetch('/rest/v1/posts', {
      method: 'POST', headers: { 'Prefer': 'return=representation' }, body: row
    });
  });
}

function zowardApiDeletePost(id) {
  return zowardWithSession(function () {
    return zowardApiFetch('/rest/v1/posts?id=eq.' + encodeURIComponent(id), {
      method: 'DELETE', headers: { 'Prefer': 'return=minimal' }
    });
  });
}

// --- admins ----------------------------------------------------------------

function zowardApiListProfiles() {
  return zowardWithSession(function () {
    return zowardApiFetch('/rest/v1/profiles?select=id,email,full_name,role,created_at&order=created_at.asc');
  }).then(function (r) { return (r.ok && Array.isArray(r.data)) ? r.data : null; });
}

function zowardApiSetProfileRole(id, role) {
  return zowardWithSession(function () {
    return zowardApiFetch('/rest/v1/profiles?id=eq.' + encodeURIComponent(id), {
      method: 'PATCH', headers: { 'Prefer': 'return=minimal' }, body: { role: role }
    });
  });
}

// --- partners --------------------------------------------------------------

function zowardRowToPartner(row) {
  return {
    id: row.id,
    name: row.name || '',
    url: row.url || '',
    logo: row.logo || '',
    sort: typeof row.sort_order === 'number' ? row.sort_order : 0
  };
}

function zowardPartnerToRow(p) {
  return { name: p.name || '', url: p.url || '', logo: p.logo || '', sort_order: p.sort || 0 };
}

// Public — anyone can read the logo wall.
function zowardApiListPartners() {
  return zowardApiFetch('/rest/v1/partners?select=*&order=sort_order.asc')
    .then(function (r) {
      if (!r.ok || !Array.isArray(r.data)) { return null; }
      return r.data.map(zowardRowToPartner);
    }).catch(function () { return null; });
}

function zowardApiSavePartner(partner) {
  var row = zowardPartnerToRow(partner);
  return zowardWithSession(function () {
    if (partner.id) {
      return zowardApiFetch('/rest/v1/partners?id=eq.' + encodeURIComponent(partner.id), {
        method: 'PATCH', headers: { 'Prefer': 'return=representation' }, body: row
      });
    }
    return zowardApiFetch('/rest/v1/partners', {
      method: 'POST', headers: { 'Prefer': 'return=representation' }, body: row
    });
  });
}

function zowardApiDeletePartner(id) {
  return zowardWithSession(function () {
    return zowardApiFetch('/rest/v1/partners?id=eq.' + encodeURIComponent(id), {
      method: 'DELETE', headers: { 'Prefer': 'return=minimal' }
    });
  });
}

// --- page content ----------------------------------------------------------
// One row holds the whole override map. Edits are infrequent and always saved as a
// set, so a single document avoids partial-write states between fields.

function zowardApiLoadContent() {
  return zowardApiFetch('/rest/v1/content?select=data&id=eq.1')
    .then(function (r) {
      if (!r.ok || !Array.isArray(r.data) || !r.data.length) { return null; }
      return r.data[0].data || {};
    }).catch(function () { return null; });
}

function zowardApiSaveContent(map) {
  return zowardWithSession(function () {
    return zowardApiFetch('/rest/v1/content', {
      method: 'POST',
      headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' },
      body: { id: 1, data: map, updated_at: new Date().toISOString() }
    });
  });
}

// --- motivation letters ----------------------------------------------------
// Stored in a private Storage bucket, not in the table: a PDF in a JSON column
// would bloat every read of the applications list.

function zowardApiUploadLetter(ref, file) {
  if (!file) { return Promise.resolve({ ok: true, path: '' }); }
  var cfg = (window.ZOWARD_SITE && window.ZOWARD_SITE.supabase) || {};
  var path = ref + '/motivation-letter.pdf';
  return fetch(cfg.url + '/storage/v1/object/applications/' + encodeURI(path), {
    method: 'POST',
    headers: {
      'apikey': cfg.anonKey,
      'Authorization': 'Bearer ' + cfg.anonKey,
      'Content-Type': 'application/pdf',
      'x-upsert': 'false'
    },
    body: file
  }).then(function (res) {
    return { ok: res.ok, status: res.status, path: res.ok ? path : '' };
  }).catch(function () {
    return { ok: false, status: 0, path: '' };
  });
}

// Admins read letters through a short-lived signed URL, so the bucket stays private.
function zowardApiLetterUrl(path, seconds) {
  var cfg = (window.ZOWARD_SITE && window.ZOWARD_SITE.supabase) || {};
  return zowardWithSession(function () {
    var tokens = zowardReadTokens();
    return fetch(cfg.url + '/storage/v1/object/sign/applications/' + encodeURI(path), {
      method: 'POST',
      headers: {
        'apikey': cfg.anonKey,
        'Authorization': 'Bearer ' + ((tokens && tokens.access_token) || cfg.anonKey),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ expiresIn: seconds || 300 })
    }).then(function (r) { return r.ok ? r.json() : null; });
  }).then(function (j) {
    return j && j.signedURL ? cfg.url + '/storage/v1' + j.signedURL : null;
  }).catch(function () { return null; });
}


// --- connection check ------------------------------------------------------
// Each step is reported separately so a half-finished setup says which half.

function zowardApiDiagnose() {
  var cfg = zowardApiConfig();
  var out = { url: cfg.url, steps: [] };

  function step(name, ok, detail) { out.steps.push({ name: name, ok: ok, detail: detail || '' }); }

  if (!cfg.enabled) {
    step('Connection details', false, 'No project URL and anon key yet.');
    return Promise.resolve(out);
  }
  step('Connection details', true, cfg.url);

  var head = { 'apikey': cfg.anonKey, 'Authorization': 'Bearer ' + cfg.anonKey };

  return fetch(cfg.url + '/rest/v1/', { headers: head })
    .then(function (r) {
      var reachable = r.ok || r.status === 404;   // 404 still proves the host answered
      step('Project reachable', reachable,
           reachable ? 'The project answered.' : 'HTTP ' + r.status);
      return fetch(cfg.url + '/rest/v1/applications?select=ref&limit=1', { headers: head });
    })
    .then(function (r) {
      // 200 or an RLS refusal both prove the table exists; 404 means the SQL never ran
      if (r.status === 404) { step('Tables created', false, 'Run 01-schema.sql in the SQL editor.'); }
      else { step('Tables created', true, 'applications table found.'); }
      // a throwaway row proves anonymous applicants may submit
      return fetch(cfg.url + '/rest/v1/applications', {
        method: 'POST',
        headers: {
          'apikey': cfg.anonKey, 'Authorization': 'Bearer ' + cfg.anonKey,
          'Content-Type': 'application/json', 'Prefer': 'return=minimal'
        },
        body: JSON.stringify({
          ref: 'ZWD-TEST-' + Math.floor(Math.random() * 9000 + 1000),
          status: 'New', first_name: 'Connection', last_name: 'Test',
          email: 'test@example.org', organization: 'Connection test',
          area: 'Innovation & Business Impact', joining_as: 'Innovator'
        })
      });
    })
    .then(function (r) {
      step('Applicants can submit', r.ok,
           r.ok ? 'A test application was accepted \u2014 delete it in the Applications tab.'
                : 'Refused with HTTP ' + r.status + '. Check the applications_public_insert policy.');
      return fetch(cfg.url + '/storage/v1/object/list/applications', {
        method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, head),
        body: JSON.stringify({ prefix: '', limit: 1 })
      }).catch(function () { return { status: 0 }; });
    })
    .then(function (r) {
      // a private bucket refuses anonymous listing, which is the correct answer
      var exists = r.status === 200 || r.status === 400 || r.status === 403 || r.status === 401;
      step('Letter storage ready', exists,
           exists ? 'The applications bucket is there and is not public.'
                  : 'Bucket missing \u2014 re-run 01-schema.sql.');
      return out;
    })
    .catch(function (e) {
      step('Project reachable', false, 'Could not reach the project. Check the URL.');
      return out;
    });
}

// ---------------------------------------------------------------------------
// Assistant: asks the deployed Edge Function, which holds the model key.
// There is deliberately no model key in this file or anywhere else the browser
// can read. Without a configured Supabase project this reports unavailable and
// the widget falls back to its knowledge base plus the team's email.
// ---------------------------------------------------------------------------
function zowardApiAssistantAsk(question, history, lang) {
  var cfg = zowardApiConfig();
  return fetch(cfg.url + '/functions/v1/assistant', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + cfg.anonKey,
      'apikey': cfg.anonKey
    },
    body: JSON.stringify({ question: question, history: history || [], lang: lang || 'en' })
  }).then(function (res) {
    if (!res.ok) { return null; }
    return res.json().then(function (data) { return (data && data.reply) || null; });
  });
}

// The widget asks this before showing a thinking state, so a site with no
// backend never waits on a request that cannot succeed.
zowardApiAssistantAsk.available = function () {
  try {
    var cfg = zowardApiConfig();
    return !!(cfg && cfg.url && cfg.anonKey);
  } catch (e) {
    return false;
  }
};

// ---------------------------------------------------------------------------
// Analytics, read side. Staff only: the RLS policy lets anon insert but never
// select, so this needs a signed-in session and fails closed without one.
// ---------------------------------------------------------------------------
function zowardApiAnalytics(days) {
  var cfg = zowardApiConfig();
  var since = new Date(Date.now() - (days || 30) * 86400000).toISOString();
  var url = cfg.url + '/rest/v1/analytics_events' +
            '?select=kind,path,session_id,referrer,device,lang,query,answered,created_at' +
            '&created_at=gte.' + encodeURIComponent(since) +
            '&order=created_at.desc&limit=10000';
  return zowardApiFetch(url, { method: 'GET' }).then(function (res) {
    if (!res.ok) { return null; }
    return res.json();
  });
}

zowardApiAnalytics.available = function () {
  try {
    var cfg = zowardApiConfig();
    return !!(cfg && cfg.url && cfg.anonKey);
  } catch (e) {
    return false;
  }
};

// ---------------------------------------------------------------------------
// Background video upload. Owner-only by policy; a non-owner's upload is
// refused by the database, not merely hidden in the interface.
// ---------------------------------------------------------------------------
function zowardApiUploadBackground(file, onDone) {
  var cfg = zowardApiConfig();
  var tokens = zowardReadTokens();
  if (!tokens || !tokens.access_token) { onDone(null, 'Sign in again before uploading.'); return; }

  var ext = (file.name.split('.').pop() || 'mp4').toLowerCase().replace(/[^a-z0-9]/g, '');
  var path = 'bg-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.' + ext;

  fetch(cfg.url + '/storage/v1/object/backgrounds/' + path, {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer ' + tokens.access_token,
      'apikey': cfg.anonKey,
      'Content-Type': file.type || 'application/octet-stream',
      'x-upsert': 'false'
    },
    body: file
  }).then(function (res) {
    if (!res.ok) {
      return res.text().then(function (t) {
        onDone(null, res.status === 403
          ? 'The database refused that upload. Only the owner can change backgrounds.'
          : ('Upload failed (' + res.status + ').'));
      });
    }
    onDone(cfg.url + '/storage/v1/object/public/backgrounds/' + path, null);
  }).catch(function () { onDone(null, 'Could not reach storage.'); });
}

zowardApiUploadBackground.available = function () {
  try {
    var cfg = zowardApiConfig();
    return !!(cfg && cfg.url && cfg.anonKey);
  } catch (e) { return false; }
};
