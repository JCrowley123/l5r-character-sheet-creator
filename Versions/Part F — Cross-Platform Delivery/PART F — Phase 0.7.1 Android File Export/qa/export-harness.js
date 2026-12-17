// Phase 0.7.1 (Part F): the Android file export's page half, checked in the test browser.
//
//   node export-harness.js <page.html> <l5r_file_export.js> [start|after|none|inert] [old|new]
//
// Loads the real page the app ships (dist/index.html) in Chromium, made to look like Android's web
// view (no Web Share, a touch screen), with a stand-in for the app's half
// (window.L5RAndroidFileExport) that records each file it is handed and answers as Android would.
// Then presses the sheet's real buttons: the ⋯ menu's Export JSON, a Characters row's Export JSON,
// Print / Export PDF's Save PDF and Open PDF to print, and a row's Export to PDF.
//
//   start  the page's half runs before the page's own scripts (as on current web views)   all pass
//   after  it runs once the page has loaded (the fallback for older web views)            all pass
//   none   no page half: the fault as the player saw it; the hand-off checks must FAIL
//   inert  the page half with no app half (as on the website): it must change nothing    all pass
//
// The web view (default old):
//   old    no save picker, as on BlueStacks' Pie and Nougat
//   new    a save picker of its own that ends at once as cancelled, as Android 13's web view (158)
//          did in the app (BlueStacks, 16 December 2026): Save PDF said "Cancelled." with no Save
//          screen, because the sheet tries that picker first
//
// The oracle for each file is the page's own data (collectData, the saved characters, the
// file names its own functions make), never the code under test.
'use strict';
const { chromium } = require('playwright');
const { pathToFileURL } = require('url');
const path = require('path');
const fs = require('fs');

const pagePath = path.resolve(process.argv[2] || '');
const shimPath = path.resolve(process.argv[3] || '');
const mode = process.argv[4] || 'start';
const webview = process.argv[5] || 'old';
if (!fs.existsSync(pagePath) || !fs.existsSync(shimPath)) {
  console.error('usage: node export-harness.js <page.html> <l5r_file_export.js> [start|after|none|inert] [old|new]');
  process.exit(2);
}
if (!['start', 'after', 'none', 'inert'].includes(mode)) { console.error('unknown mode ' + mode); process.exit(2); }
if (!['old', 'new'].includes(webview)) { console.error('unknown web view ' + webview); process.exit(2); }
const shim = fs.readFileSync(shimPath, 'utf8');

const results = [];
function check(id, got, want = true) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  results.push({ id, ok });
  console.log((ok ? 'PASS ' : 'FAIL ') + id + (ok ? '' : '  got ' + JSON.stringify(got) + '  expected ' + JSON.stringify(want)));
}

// Android's web view: no Web Share; no save picker (old) or one that gives up at once (new).
// Set before anything else runs. window.__webviewPicker keeps the web view's own, to tell it apart.
const WEBVIEW = `(() => {
  try { delete Navigator.prototype.share; } catch (e) {}
  try { delete Navigator.prototype.canShare; } catch (e) {}
  try { delete window.showSaveFilePicker; delete Window.prototype.showSaveFilePicker; } catch (e) {}
  if (${JSON.stringify(webview)} === 'new') {
    const picker = function showSaveFilePicker() {
      return Promise.reject(new DOMException('The user aborted a request.', 'AbortError'));
    };
    Object.defineProperty(window, 'showSaveFilePicker', { value: picker, configurable: true, writable: true, enumerable: true });
    Object.defineProperty(window, '__webviewPicker', { value: picker });
  }
})();`;

// The stand-in for FileExportPlugin.java. window.__fake.mode decides Android's answer.
const FAKE_APP = `(() => {
  const fake = window.__fake = { mode: 'saved', calls: [] };
  function answer(id) {
    const outcome = fake.mode === 'error' ? 'error' : fake.mode;
    setTimeout(() => {
      const seam = window.__L5R_ANDROID_EXPORT__;
      if (seam) seam.settle(id, outcome, outcome === 'error' ? 'The file could not be saved there. Try another folder.' : null);
    }, 30);
  }
  window.L5RAndroidFileExport = {
    version() { return '0.7.1'; },
    save(id, name, mime, data) { fake.calls.push({ method: 'save', id, name, mime, data }); answer(id); },
    print(id, name, data) { fake.calls.push({ method: 'print', id, name, mime: 'application/pdf', data }); if (fake.mode !== 'cancelled') answer(id); }
  };
})();`;

function decode(call) { return call ? Buffer.from(call.data, 'base64') : Buffer.alloc(0); }
function isPdf(buf) { return buf.length > 100 && buf.slice(0, 5).toString('latin1') === '%PDF-' && buf.slice(-1024).toString('latin1').includes('%%EOF'); }

async function newPage(browser, touch) {
  const context = await browser.newContext(touch
    ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }
    : { viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  page.__errors = [];
  page.on('pageerror', e => page.__errors.push(String(e)));
  await page.addInitScript(WEBVIEW);
  if (mode !== 'inert') await page.addInitScript(FAKE_APP);
  if (mode === 'start' || mode === 'inert') await page.addInitScript(shim);
  return { context, page };
}

async function load(page, seed) {
  const url = pathToFileURL(pagePath).href;
  await page.goto(url);
  await page.waitForFunction(() => window.__L5R_TEST__ && window.__L5R_TEST__.CL11 && window.__L5R_TEST__.CL11.ready);
  if (seed) {
    await page.evaluate(() => {
      const T = window.__L5R_TEST__, base = T.collectData();
      const make = (id, name) => { const s = JSON.parse(JSON.stringify(base)); s.fields.f_name = name; localStorage.setItem('l5r-sheet:local:l5r-char:' + id, JSON.stringify(s)); };
      make('save-a', 'Sairyū'); make('save-b', 'Other');
      localStorage.setItem('l5r-sheet:local:l5r-char-index', JSON.stringify([{ id: 'save-a', name: 'Sairyū' }, { id: 'save-b', name: 'Other' }]));
    });
    await page.reload();
    await page.waitForFunction(() => window.__L5R_TEST__ && window.__L5R_TEST__.CL11 && window.__L5R_TEST__.CL11.ready);
  }
  if (mode === 'after') await page.evaluate(shim);
  await page.evaluate(async () => { await window.__L5R_TEST__.CL11.openCharacter('save-a'); window.__L5R_TEST__.CL11.close(); });
}

const calls = page => page.evaluate(() => window.__fake ? window.__fake.calls.slice() : []);
const setMode = (page, m) => page.evaluate(m => { if (window.__fake) window.__fake.mode = m; }, m);
const status = page => page.evaluate(() => document.getElementById('statusMsg').textContent);
const ps7Status = page => page.evaluate(() => { const s = document.getElementById('ps7-status'); return s ? s.textContent : null; });
async function waitCalls(page, n) {
  try { await page.waitForFunction(n => window.__fake && window.__fake.calls.length >= n, n, { timeout: 4000 }); } catch (e) { /* counted by the check */ }
  await page.waitForTimeout(150);   // let Android's answer (30 ms) reach the sheet's message
  return calls(page);
}
// Presses something and returns only the hand-offs that press caused (at least n are waited for).
async function act(page, n, press) {
  const before = (await calls(page)).length;
  await press();
  const all = await waitCalls(page, before + n);
  return all.slice(before);
}
async function menuExport(page) {
  await page.click('#pm128More');
  await page.click('#btnExport');
}
async function openPdfWindow(page, viaList) {
  if (viaList) {
    await page.click('#ab113Bar .ab113-item[data-section="characters"]');
    const row = page.locator('.cl11-row[data-id="save-a"]');
    await row.locator('.cl11-more').click();
    await row.locator('.pdf111-export').click();
  } else {
    await page.click('#pm128More');
    await page.click('#btnPrint');
  }
  await page.waitForSelector('#ps7-dialog');
  await page.fill('#ps7-name', 'Chosen name');
  await page.click('#ps7-prepare');
  await page.waitForSelector('#ps7-save:not([hidden])', { timeout: 30000 });
}
async function closePdfWindow(page) {
  if (await page.locator('#ps7-close').count()) await page.click('#ps7-close');
}

(async () => {
  const browser = await chromium.launch();
  try {
    // ---------- A touch screen, as on an Android phone ----------
    {
      const { context, page } = await newPage(browser, true);
      await load(page, true);
      const env = await page.evaluate(() => ({
        coarse: matchMedia('(pointer: coarse)').matches,
        picker: typeof window.showSaveFilePicker,
        webviewsPicker: window.showSaveFilePicker === window.__webviewPicker,
        seam: window.__L5R_ANDROID_EXPORT__ ? window.__L5R_ANDROID_EXPORT__.version : null,
        seamPicker: window.__L5R_ANDROID_EXPORT__ ? window.__L5R_ANDROID_EXPORT__.picker : null,
        share: typeof navigator.share,
        inPage: document.documentElement.outerHTML.includes('L5RAndroidFileExport')
      }));
      check('AX-ENV-TOUCH', env.coarse);
      // The page sees no save picker in the app; on the website (inert) the web view keeps its own.
      if (mode === 'inert') {
        check('AX-INERT-PICKER-UNTOUCHED', [env.picker, env.webviewsPicker], [webview === 'new' ? 'function' : 'undefined', true]);
      } else {
        check('AX-ENV-NO-PICKER', env.picker, 'undefined');
      }
      check('AX-PAGE-HAS-NO-ANDROID-CODE', env.inPage, false);

      if (mode === 'inert') {
        // The website's case: the page half present, no app half. Nothing may change.
        const inert = await page.evaluate(() => ({
          seam: typeof window.__L5R_ANDROID_EXPORT__,
          share: typeof navigator.share,
          canShare: typeof navigator.canShare,
          create: URL.createObjectURL.toString().includes('[native code]'),
          revoke: URL.revokeObjectURL.toString().includes('[native code]'),
          open: window.open.toString().includes('[native code]')
        }));
        check('AX-INERT-NO-SEAM', inert.seam, 'undefined');
        check('AX-INERT-SHARE-UNTOUCHED', [inert.share, inert.canShare], ['undefined', 'undefined']);
        check('AX-INERT-URL-UNTOUCHED', [inert.create, inert.revoke], [true, true]);
        check('AX-INERT-OPEN-UNTOUCHED', inert.open);
        await menuExport(page);
        await page.waitForTimeout(300);
        check('AX-INERT-EXPORT-AS-BEFORE', await status(page), 'Exported JSON.');
        check('AX-NO-PAGE-ERRORS', page.__errors, []);
        await context.close();
        return;
      }

      check('AX-SEAM', env.seam, mode === 'none' ? null : '0.7.1');
      check('AX-SEAM-PICKER', env.seamPicker, mode === 'none' ? null : (webview === 'new' ? 'hidden' : 'none'));
      check('AX-SHARE-SUPPLIED', env.share, mode === 'none' ? 'undefined' : 'function');

      // 1. The ⋯ menu's Export JSON: the share-aware path, saved.
      const expectedName = await page.evaluate(() => window.__L5R_TEST__.CL11.fileName(window.__L5R_TEST__.collectData()));
      let got = await act(page, 1, () => menuExport(page));
      const json1 = got[0];
      check('AX-MENU-JSON-HANDED', got.length === 1 && json1.method === 'save' && json1.mime === 'application/json');
      check('AX-MENU-JSON-NAME', json1 && json1.name, expectedName);
      const sameAsSheet = json1 ? await page.evaluate(text => {
        const got = JSON.parse(text), want = window.__L5R_TEST__.collectData();
        return JSON.stringify(got) === JSON.stringify(want);
      }, decode(json1).toString('utf8')) : false;
      check('AX-MENU-JSON-IS-THE-CHARACTER', sameAsSheet);
      check('AX-MENU-JSON-MESSAGE', await status(page), 'Exported "' + expectedName + '".');

      // 2. Cancelled on the Save screen.
      await setMode(page, 'cancelled');
      got = await act(page, 1, () => menuExport(page));
      check('AX-MENU-JSON-CANCEL-HANDED', got.length === 1 && got[0].method === 'save');
      check('AX-MENU-JSON-CANCEL-MESSAGE', await status(page), 'Export cancelled.');

      // 3. Android could not write it: the sheet falls back to its plain download, which comes
      //    back here as a second Save screen (with the sheet's own file name for downloads).
      await setMode(page, 'error');
      const downloadName = await page.evaluate(() => {
        const d = window.__L5R_TEST__.collectData();
        return window.__L5R_TEST__.VersionManager ? window.__L5R_TEST__.VersionManager.fileName(d) : null;
      });
      got = await act(page, 2, () => menuExport(page));
      check('AX-MENU-JSON-ERROR-RETRIES-AS-DOWNLOAD', got.length === 2 && got[1].method === 'save' &&
        got[1].name === downloadName && decode(got[1]).equals(decode(got[0])));
      await setMode(page, 'saved');

      // 4. A Characters row's Export JSON: a character that is not open, from its saved copy.
      got = await act(page, 1, async () => {
        await page.click('#ab113Bar .ab113-item[data-section="characters"]');
        const rowB = page.locator('.cl11-row[data-id="save-b"]');
        await rowB.locator('.cl11-more').click();
        await rowB.locator('[data-act="export"]').click();
      });
      const rowCall = got[0];
      const rowWant = await page.evaluate(() => {
        const saved = JSON.parse(localStorage.getItem('l5r-sheet:local:l5r-char:save-b'));
        return { name: window.__L5R_TEST__.CL11.fileName(saved), name2: saved.fields.f_name };
      });
      check('AX-ROW-JSON-HANDED', got.length === 1 && rowCall.method === 'save' && rowCall.mime === 'application/json');
      check('AX-ROW-JSON-NAME', rowCall && rowCall.name, rowWant.name);
      check('AX-ROW-JSON-IS-THAT-CHARACTER', rowCall ? JSON.parse(decode(rowCall).toString('utf8')).fields.f_name : null, rowWant.name2);
      await page.evaluate(() => window.__L5R_TEST__.CL11.close());

      // 5. Print / Export PDF, then Save PDF.
      await openPdfWindow(page, false);
      got = await act(page, 1, () => page.click('#ps7-save'));
      const pdf = got[0];
      check('AX-PDF-SAVE-HANDED', got.length === 1 && pdf.method === 'save' && pdf.mime === 'application/pdf');
      check('AX-PDF-SAVE-NAME', pdf && pdf.name, 'Chosen name.pdf');
      check('AX-PDF-SAVE-IS-A-PDF', isPdf(decode(pdf)));
      check('AX-PDF-SAVE-MESSAGE', await ps7Status(page), 'PDF shared or saved.');

      // 6. Save PDF cancelled on the Save screen.
      await setMode(page, 'cancelled');
      got = await act(page, 1, () => page.click('#ps7-save'));
      check('AX-PDF-SAVE-CANCEL-MESSAGE', await ps7Status(page), 'Cancelled. Your PDF is ready when you need it.');
      await setMode(page, 'saved');

      // 7. Open PDF to print: the print screen, with the PDF and the typed name.
      const pagesBefore = context.pages().length;
      got = await act(page, 1, () => page.click('#ps7-preview'));
      const printCall = got[0];
      check('AX-PRINT-HANDED', got.length === 1 && printCall.method === 'print');
      check('AX-PRINT-NAME', printCall && printCall.name, 'Chosen name.pdf');
      check('AX-PRINT-IS-A-PDF', isPdf(decode(printCall)));
      check('AX-PRINT-NO-NEW-WINDOW', context.pages().length, pagesBefore);
      check('AX-PRINT-MESSAGE', await ps7Status(page), 'PDF opened. Use the PDF viewer’s Print command.');
      await closePdfWindow(page);

      // 8. A Characters row's Export to PDF reaches the same window and the same Save screen.
      await openPdfWindow(page, true);
      got = await act(page, 1, () => page.click('#ps7-save'));
      check('AX-ROW-PDF-HANDED', got.length === 1 && got[0].method === 'save' && got[0].mime === 'application/pdf' && isPdf(decode(got[0])));
      await closePdfWindow(page);

      // 9. Nothing else was handed over in all, and the page half installs itself once.
      check('AX-CALL-COUNT', (await calls(page)).length, 9);
      if (mode !== 'none') {
        await page.evaluate(code => { (0, eval)(code); }, shim);   // run again, as the app may
        got = await act(page, 1, () => menuExport(page));
        await page.waitForTimeout(300);
        check('AX-RUNS-TWICE-HANDS-ONCE', (await calls(page)).length, 10);
      } else {
        check('AX-RUNS-TWICE-HANDS-ONCE', 'no page half', 10);
      }
      check('AX-NO-PAGE-ERRORS', page.__errors, []);
      await context.close();
    }

    // ---------- A mouse, not a touch screen (a tablet with a keyboard, a Chromebook) ----------
    {
      const { context, page } = await newPage(browser, false);
      await load(page, true);
      const want = await page.evaluate(() => {
        const d = window.__L5R_TEST__.collectData();
        return { coarse: matchMedia('(pointer: coarse)').matches, name: window.__L5R_TEST__.VersionManager.fileName(d) };
      });
      check('AX-MOUSE-ENV', want.coarse, false);
      const c = await act(page, 1, () => menuExport(page));
      check('AX-MOUSE-JSON-DOWNLOAD-HANDED', c.length === 1 && c[0].method === 'save' && c[0].mime === 'application/json');
      check('AX-MOUSE-JSON-NAME', c[0] && c[0].name, want.name);
      const same = c[0] ? await page.evaluate(text => JSON.stringify(JSON.parse(text)) === JSON.stringify(window.__L5R_TEST__.collectData()), decode(c[0]).toString('utf8')) : false;
      check('AX-MOUSE-JSON-IS-THE-CHARACTER', same);
      check('AX-MOUSE-NO-PAGE-ERRORS', page.__errors, []);
      await context.close();
    }
  } finally {
    await browser.close();
  }
})().then(() => {
  const passed = results.filter(r => r.ok).length;
  const expected = mode === 'inert' ? 9 : 35;
  console.log(`${passed}/${results.length} checks passed (mode ${mode}, ${webview} web view)`);
  if (results.length !== expected) console.log(`expected ${expected} checks, ran ${results.length}`);
  process.exitCode = passed === results.length && results.length === expected ? 0 : 1;
}).catch(e => { console.error(e); process.exitCode = 1; });
