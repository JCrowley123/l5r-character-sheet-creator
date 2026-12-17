// Loads the built sheet and dumps every School-like entry with an outfit, plus the weapon library and armour types.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
(async () => {
  const html = process.argv[2];
  const out = process.argv[3];
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(String(e)));
  await page.goto('file:///' + html.replace(/\\/g, '/'));
  await page.waitForFunction(() => window.__L5R_TEST__ && typeof window.__L5R_TEST__ === 'object');
  const data = await page.evaluate(() => {
    const T = window.__L5R_TEST__;
    const seen = new Set();
    const schools = [];
    const walk = (v, where, depth) => {
      if (!v || typeof v !== 'object' || depth > 4 || seen.has(v)) return;
      seen.add(v);
      if (Array.isArray(v)) { v.forEach((x, i) => walk(x, where + '[' + i + ']', depth + 1)); return; }
      if (typeof v.name === 'string' && Object.prototype.hasOwnProperty.call(v, 'outfit')) {
        schools.push({ where, name: v.name, outfit: v.outfit, source: v.source || '' });
      }
      Object.keys(v).forEach(k => { try { walk(v[k], where + '.' + k, depth + 1); } catch (e) {} });
    };
    Object.keys(T).forEach(k => { try { walk(T[k], k, 0); } catch (e) {} });
    const weapons = (T.WEAPON_LIBRARY || []).map(w => ({ name: w.name, skill: w.skill, size: w.size, dr: w.dr, cat: w.category || w.cat || '', keywords: w.keywords || '' }));
    const arrows = (T.ARROW_LIBRARY || []).map(a => a.name);
    const ar = T.AR177 ? T.AR177.TYPES : null;
    return { schools, weapons, arrows, ar, seamKeys: Object.keys(T).length };
  });
  data.pageErrors = errs;
  fs.writeFileSync(out, JSON.stringify(data, null, 2));
  console.log('schools', data.schools.length, 'weapons', data.weapons.length, 'errors', errs.length);
  await browser.close();
})();
