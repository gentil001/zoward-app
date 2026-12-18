// Shared leadership/founders data helpers for Zoward
// Used by founders.html and blog-admin.html (Leadership Team tab)
//
// One store holds both groups. A record's `group` is 'leadership' or 'advisory';
// records saved before the advisory board existed have no group field at all, so
// zowardGroupOf() treats a missing value as leadership rather than dropping the
// person from the page.

var ZOWARD_FOUNDERS_KEY = 'zoward_founders';

var ZOWARD_DEFAULT_FOUNDERS = [
  { id: 1, name: 'Gentil Stroblanris', title: 'Founder & CEO', group: 'leadership', blurb: 'Sets the vision, strategic direction, and global positioning of Zoward as a whole.', photo: '', linkedin: '#', zoneclic: '#', x: '#' },
  { id: 2, name: 'Audrey Zagabe', title: 'COO', group: 'leadership', blurb: 'Leads operations, business development, and partnership execution across the platform.', photo: '', linkedin: '#', zoneclic: '#', x: '#' },
  { id: 3, name: 'Isaac Cibembe', title: 'CSO', group: 'leadership', blurb: 'Directs strategy, creative direction, and brand across every Zoward touchpoint.', photo: '', linkedin: '#', zoneclic: '#', x: '#' },
  { id: 4, name: 'Karen Basikani', title: 'CFO', group: 'leadership', blurb: 'Oversees financial strategy, sustainability, and institutional accountability for the platform.', photo: '', linkedin: '#', zoneclic: '#', x: '#' },
  { id: 5, name: 'Richard Bengantundu', title: 'CMO', group: 'leadership', blurb: 'Leads marketing, visibility, and outward-facing communication across all Zoward markets and channels.', photo: '', linkedin: '#', zoneclic: '#', x: '#' }
];

var ZOWARD_GROUPS = [
  { id: 'leadership', label: 'Leadership Team' },
  { id: 'advisory',   label: 'Advisory Board' }
];

function zowardGroupOf(person) {
  return (person && person.group) === 'advisory' ? 'advisory' : 'leadership';
}

function zowardMembersIn(list, group) {
  return (list || []).filter(function (p) { return zowardGroupOf(p) === group; });
}

function zowardGroupLabel(id) {
  for (var i = 0; i < ZOWARD_GROUPS.length; i++) {
    if (ZOWARD_GROUPS[i].id === id) { return ZOWARD_GROUPS[i].label; }
  }
  return ZOWARD_GROUPS[0].label;
}

function zowardLoadFounders() {
  try {
    var raw = localStorage.getItem(ZOWARD_FOUNDERS_KEY);
    if (raw) { return JSON.parse(raw); }
  } catch (e) {
    return null; // signals storage unavailable
  }
  return ZOWARD_DEFAULT_FOUNDERS.slice();
}

function zowardSaveFounders(founders) {
  try {
    localStorage.setItem(ZOWARD_FOUNDERS_KEY, JSON.stringify(founders));
    return true;
  } catch (e) {
    return false;
  }
}

function zowardInitials(name) {
  return (name || '').split(' ').map(function(w){ return w[0]; }).join('').slice(0, 2).toUpperCase();
}
