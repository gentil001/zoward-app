// ---------------------------------------------------------------------------
// Ecosystem applications: one shared store for the registration wizard, which
// writes them, and the admin page, which reads and works through them.
//
// NOTE ON SCOPE: this keeps applications in the browser's local storage, which
// means an application is only visible in the browser it was submitted from.
// Applications sent from an applicant's own device cannot reach the admin's
// browser until Zoward has a backend to post them to. Everything below is
// written so that swapping localStorage for a real API is a small change:
// zowardLoadApplications / zowardSaveApplications are the only two places that
// touch storage.
// ---------------------------------------------------------------------------

var ZOWARD_APPLICATIONS_KEY = 'zoward_applications';
var ZOWARD_APPLICATION_STATUSES = ['New', 'Under review', 'Shortlisted', 'Accepted', 'Declined'];

function zowardLoadApplications() {
  try {
    var raw = localStorage.getItem(ZOWARD_APPLICATIONS_KEY);
    if (raw) { return JSON.parse(raw); }
  } catch (e) { /* storage blocked, e.g. some browsers on file:// pages */ }
  return [];
}

function zowardSaveApplications(list) {
  try {
    localStorage.setItem(ZOWARD_APPLICATIONS_KEY, JSON.stringify(list));
    return true;
  } catch (e) {
    return false;
  }
}

function zowardApplicationReference() {
  // ZWD-YYMM-#### — readable, sortable by month, and unlikely to collide
  var now = new Date();
  var yy = String(now.getFullYear()).slice(2);
  var mm = ('0' + (now.getMonth() + 1)).slice(-2);
  var n = Math.floor(1000 + Math.random() * 9000);
  return 'ZWD-' + yy + mm + '-' + n;
}

// Accepts the fields the wizard collects and files a complete record.
function zowardAddApplication(data) {
  var list = zowardLoadApplications();
  var record = {
    ref: zowardApplicationReference(),
    submitted: new Date().toISOString(),
    status: 'New',
    firstName: (data.firstName || '').trim(),
    lastName: (data.lastName || '').trim(),
    email: (data.email || '').trim(),
    phone: (data.phone || '').trim(),
    organization: (data.organization || '').trim(),
    role: (data.role || '').trim(),
    city: (data.city || '').trim(),
    country: (data.country || '').trim(),
    area: (data.area || '').trim(),
    joiningAs: (data.joiningAs || '').trim(),
    /* the PDF itself goes to the form inbox or to Storage, never into localStorage:
       a 5 MB file would blow the browser's quota on the first application */
    letterName: (data.letterName || '').trim(),
    letterPath: data.letterPath || '',
    notes: ''
  };
  list.unshift(record);
  var ok = zowardSaveApplications(list);
  return ok ? record : null;
}

function zowardApplicantName(a) {
  return [a.firstName, a.lastName].filter(Boolean).join(' ') || '(no name given)';
}

function zowardApplicationDate(a) {
  var d = new Date(a.submitted);
  if (isNaN(d)) { return '—'; }
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

// Counts per value of one field, ordered biggest first.
function zowardCountBy(list, field) {
  var counts = {};
  list.forEach(function (a) {
    var k = (a[field] || '').trim() || 'Not specified';
    counts[k] = (counts[k] || 0) + 1;
  });
  return Object.keys(counts)
    .map(function (k) { return { label: k, count: counts[k] }; })
    .sort(function (x, y) { return y.count - x.count; });
}
