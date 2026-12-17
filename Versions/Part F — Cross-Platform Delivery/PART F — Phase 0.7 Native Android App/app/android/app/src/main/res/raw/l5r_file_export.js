/* ============ PART F PHASE 0.7.1: ANDROID FILE EXPORT (the page's half) ============
 *
 * Run inside the Android app's page by FileExportPlugin.java. The website never loads it: the
 * app ships the website's page byte for byte (Phase 0.7's rule), and this script is added by the
 * app beside the page, not written into it.
 *
 * Android's web view cannot hand a file to the phone. It has no Web Share and nowhere for a
 * download to go, so the sheet's exports did nothing in the app. Older web views have no save
 * picker either; newer ones have one the app cannot serve, which is hidden here (see 0. below).
 * The sheet hands out files in three ways. Each is caught here and passed to the app
 * (window.L5RAndroidFileExport), which opens Android's own screens, as the owner chose on
 * 16 December 2026:
 *
 *   1. navigator.share({files}): the sheet's share-aware exports, Export JSON on a touch screen
 *      (the Characters list, Phase 11 (Part K)) and Save PDF (the PS7 bugfix). Supplied only where
 *      the web view has none, for one JSON or PDF file. Opens Android's Save screen.
 *   2. A download link (<a download href="blob:...">): the sheet's plain download, Export JSON
 *      without a touch screen and Save PDF's last resort. Opens Android's Save screen.
 *   3. window.open on a PDF the page made: "Open PDF to print". Opens Android's print screen.
 *
 * Everything else passes straight through. Without the app's half this script does nothing, and
 * it may run more than once (the app runs it when the page appears and again when it has loaded).
 * Written for older web views too: no arrow functions, no optional chaining.
 */
(function () {
  'use strict';

  var BRIDGE_NAME = 'L5RAndroidFileExport';
  var SEAM_NAME = '__L5R_ANDROID_EXPORT__';
  if (window[SEAM_NAME]) return;
  var bridge = window[BRIDGE_NAME];
  if (!bridge || typeof bridge.save !== 'function' || typeof bridge.print !== 'function') return;

  // The seam: what was handed to the app, and the app's way back in (settle).
  var api = { version: '0.7.1', log: [], pending: {}, serial: 0, share: false };
  window[SEAM_NAME] = api;

  var KINDS = { 'application/json': true, 'application/pdf': true };

  function typeOf(blob) {
    var type = String((blob && blob.type) || '').split(';')[0].trim().toLowerCase();
    return KINDS[type] ? type : null;
  }

  function isBlob(value) {
    return typeof Blob === 'function' && value instanceof Blob;
  }

  function toBase64(blob) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () {
        var url = String(reader.result || '');
        var comma = url.indexOf(',');
        resolve(comma >= 0 ? url.slice(comma + 1) : '');
      };
      reader.onerror = function () {
        reject(reader.error || new Error('The file could not be read.'));
      };
      reader.readAsDataURL(blob);
    });
  }

  function abortError() {
    try {
      return new DOMException('The save was cancelled.', 'AbortError');
    } catch (e) {
      var error = new Error('The save was cancelled.');
      error.name = 'AbortError';
      return error;
    }
  }

  // Hands one file to the app. Resolves once Android has saved it (or the print screen is open);
  // rejects with an AbortError when the player cancels, and with an Error otherwise.
  function hand(method, blob, name, type) {
    var entry = { method: method, name: name, type: type, size: blob.size, outcome: 'pending' };
    api.log.push(entry);
    return toBase64(blob).then(function (data) {
      return new Promise(function (resolve, reject) {
        var id = 'f' + (++api.serial);
        api.pending[id] = { resolve: resolve, reject: reject, entry: entry };
        try {
          if (method === 'print') bridge.print(id, name, data);
          else bridge.save(id, name, type, data);
        } catch (error) {
          delete api.pending[id];
          entry.outcome = 'error';
          reject(error);
        }
      });
    }, function (error) {
      entry.outcome = 'error';
      throw error;
    });
  }

  // Called by the app (FileExportPlugin.settle) when Android has answered: 'saved', 'printing',
  // 'cancelled', or anything else for a failure, with a message.
  api.settle = function (id, outcome, detail) {
    var waiting = api.pending[id];
    if (!waiting) return false;
    delete api.pending[id];
    waiting.entry.outcome = outcome;
    if (outcome === 'saved' || outcome === 'printing') waiting.resolve(outcome);
    else if (outcome === 'cancelled') waiting.reject(abortError());
    else waiting.reject(new Error(detail || 'The file could not be saved.'));
    return true;
  };

  // ---- 0. The web view's own save picker, hidden ----
  // Newer web views have a save picker of their own (showSaveFilePicker; found on Android 13's,
  // version 158, in BlueStacks on 16 December 2026). The sheet's Save PDF tries it before anything
  // else, but the app cannot serve it: Capacitor answers every file request with an "open a file"
  // picker, and there it ended at once as cancelled, with no Save screen ("Cancelled. Your PDF is
  // ready when you need it."). Hidden in the app only, so Save PDF takes the share path below to
  // Android's Save screen, as on web views that have no picker. The website keeps it: without the
  // app's half this script stops above. api.picker says what was found: none, hidden or kept.
  var hadPicker = typeof window.showSaveFilePicker === 'function';
  if (hadPicker) {
    try {
      define(window, 'showSaveFilePicker', undefined);
    } catch (e) {
      try { window.showSaveFilePicker = undefined; } catch (e2) { /* left as it is */ }
    }
  }
  api.picker = !hadPicker ? 'none' : (typeof window.showSaveFilePicker === 'function' ? 'kept' : 'hidden');

  // ---- 1. Web Share, for one JSON or PDF file ----
  function oneFile(data) {
    var files = data && data.files;
    if (!files || files.length !== 1 || !isBlob(files[0])) return null;
    return typeOf(files[0]) ? files[0] : null;
  }

  function define(target, key, value) {
    Object.defineProperty(target, key, { value: value, configurable: true, writable: true, enumerable: true });
  }

  // Never replaces a real one: a web view that gains Web Share keeps its own.
  if (typeof navigator.share !== 'function') {
    define(navigator, 'canShare', function canShare(data) {
      return !!oneFile(data);
    });
    define(navigator, 'share', function share(data) {
      var file = oneFile(data);
      if (!file) return Promise.reject(new TypeError('This app can save one JSON or PDF file at a time.'));
      return hand('save', file, file.name || 'file', typeOf(file)).then(function () { return undefined; });
    });
    api.share = true;
  }

  // ---- 2. Download links to a file the page made ----
  // The page lets an Export JSON link's address go straight after the click, so each JSON or PDF
  // file is kept from the moment the page makes its address until the page lets it go.
  var made = new Map();
  var createObjectURL = URL.createObjectURL;
  var revokeObjectURL = URL.revokeObjectURL;

  URL.createObjectURL = function (object) {
    var url = createObjectURL.apply(URL, arguments);
    try {
      if (isBlob(object) && typeOf(object)) made.set(url, object);
    } catch (e) { /* never in the page's way */ }
    return url;
  };
  URL.revokeObjectURL = function (url) {
    made.delete(url);
    return revokeObjectURL.apply(URL, arguments);
  };

  window.addEventListener('click', function (event) {
    var target = event.target;
    var link = target && typeof target.closest === 'function' ? target.closest('a[download]') : null;
    if (!link) return;
    var blob = made.get(link.href) || made.get(link.getAttribute('href'));
    if (!blob) return;
    event.preventDefault();
    hand('save', blob, link.getAttribute('download') || 'file', typeOf(blob)).then(null, function () {});
  }, true);

  // ---- 3. "Open PDF to print" ----
  // The name typed in the "Export or print PDF" window (the PS7 bugfix's #ps7-name), which the print
  // screen offers when it saves a PDF. Read, never changed; without it, a plain name.
  function printName() {
    var field = document.getElementById('ps7-name');
    var name = field && typeof field.value === 'string' ? field.value.trim() : '';
    name = name.replace(/\.pdf$/i, '');
    return (name || 'Character sheet') + '.pdf';
  }

  var open = window.open;
  window.open = function (url) {
    var blob = typeof url === 'string' ? made.get(url) : null;
    if (!blob || typeOf(blob) !== 'application/pdf') return open.apply(window, arguments);
    hand('print', blob, printName(), 'application/pdf').then(null, function () {});
    // The sheet only checks that a window came back; the print screen is Android's own.
    return { closed: false, opener: null, focus: function () {}, close: function () { this.closed = true; } };
  };
})();
