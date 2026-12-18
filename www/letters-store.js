/* Zoward - motivation letters held in this browser.
   Used when the site has no database yet. A PDF is far too big for localStorage
   (5 MB of quota shared with posts and images), so letters go to IndexedDB, which
   holds far more and stores the file itself rather than a base64 copy of it.

   With Supabase connected this file is not used: letters live in the private
   Storage bucket and the admin fetches them with a signed link. */

var ZOWARD_LETTER_DB = 'zoward-letters';
var ZOWARD_LETTER_STORE = 'letters';

function zowardLetterDb() {
  return new Promise(function (resolve, reject) {
    if (!window.indexedDB) {
      reject(new Error('This browser cannot store files locally.'));
      return;
    }
    var req;
    try {
      req = indexedDB.open(ZOWARD_LETTER_DB, 1);
    } catch (e) {
      reject(new Error('Local file storage is blocked in this browser.'));
      return;
    }
    req.onupgradeneeded = function () {
      var db = req.result;
      if (!db.objectStoreNames.contains(ZOWARD_LETTER_STORE)) {
        db.createObjectStore(ZOWARD_LETTER_STORE, { keyPath: 'ref' });
      }
    };
    req.onsuccess = function () { resolve(req.result); };
    req.onerror = function () { reject(req.error || new Error('Local file storage is unavailable.')); };
    req.onblocked = function () { reject(new Error('Local file storage is busy in another tab.')); };
  });
}

function zowardLetterPut(ref, file) {
  if (!ref || !file) { return Promise.resolve(false); }
  return zowardLetterDb().then(function (db) {
    return new Promise(function (resolve, reject) {
      var tx = db.transaction(ZOWARD_LETTER_STORE, 'readwrite');
      tx.objectStore(ZOWARD_LETTER_STORE).put({
        ref: ref,
        name: file.name || 'motivation-letter.pdf',
        size: file.size || 0,
        type: file.type || 'application/pdf',
        saved: new Date().toISOString(),
        blob: file
      });
      tx.oncomplete = function () { resolve(true); };
      tx.onerror = function () { reject(tx.error || new Error('The letter could not be stored.')); };
      tx.onabort = function () { reject(tx.error || new Error('Storing the letter was cancelled.')); };
    });
  });
}

function zowardLetterGet(ref) {
  return zowardLetterDb().then(function (db) {
    return new Promise(function (resolve, reject) {
      var tx = db.transaction(ZOWARD_LETTER_STORE, 'readonly');
      var q = tx.objectStore(ZOWARD_LETTER_STORE).get(ref);
      q.onsuccess = function () { resolve(q.result || null); };
      q.onerror = function () { reject(q.error || new Error('The letter could not be read.')); };
    });
  });
}

function zowardLetterDelete(ref) {
  return zowardLetterDb().then(function (db) {
    return new Promise(function (resolve) {
      var tx = db.transaction(ZOWARD_LETTER_STORE, 'readwrite');
      tx.objectStore(ZOWARD_LETTER_STORE).delete(ref);
      tx.oncomplete = function () { resolve(true); };
      tx.onerror = function () { resolve(false); };
    });
  }).catch(function () { return false; });
}

/* Hand a stored letter to the browser as a download. */
function zowardLetterDownload(record, fallbackName) {
  var url = URL.createObjectURL(record.blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = record.name || fallbackName || 'motivation-letter.pdf';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  // revoke late: Safari cancels the download if the URL dies too soon
  setTimeout(function () { URL.revokeObjectURL(url); }, 20000);
}

// Every letter held in this browser, with its size. Used by the admin to show
// what the letters actually occupy and to find ones whose application has gone:
// deleting an application removes its letter, but a letter can still be left
// behind by a delete that failed part way, or by a record removed before that
// clean-up existed. Those are pure waste and nothing else will ever free them.
function zowardLetterList() {
  return zowardLetterDb().then(function (db) {
    return new Promise(function (resolve, reject) {
      var tx = db.transaction(ZOWARD_LETTER_STORE, 'readonly');
      var req = tx.objectStore(ZOWARD_LETTER_STORE).getAll();
      req.onsuccess = function () {
        resolve((req.result || []).map(function (row) {
          var f = row.file || row.blob;
          return {
            ref: row.ref,
            name: (f && f.name) || row.name || '',
            bytes: (f && f.size) || row.size || 0
          };
        }));
      };
      req.onerror = function () { reject(req.error); };
    });
  }).catch(function () { return []; });
}
