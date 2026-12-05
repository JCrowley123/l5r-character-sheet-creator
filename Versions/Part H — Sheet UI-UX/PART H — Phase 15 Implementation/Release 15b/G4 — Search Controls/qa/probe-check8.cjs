'use strict';
// Release 15b group 4: probe for the owner's check-8 comment (5 December 2026): where do the results open after typing in the
// bar's box, and does the box keep the letters? Typed one key at a time (B19's harness fills the box in one go).
//   node probe-check8.cjs <sheet.html> [ms between keys, default 30]
const path = require('path'), {pathToFileURL} = require('url');
const {chromium} = require('playwright');
const sheet = path.resolve(process.argv[2]);
const DELAY = Number(process.argv[3] || 30);
const settle = page => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));
const wait = ms => new Promise(r => setTimeout(r, ms));
function install() {
  const T = () => window.__L5R_TEST__;
  const H = {};
  H.scroller = () => { for (let n = document.querySelector('.s14-page').parentElement; n; n = n.parentElement) { const y = getComputedStyle(n).overflowY; if (y === 'auto' || y === 'scroll') return n; } return null; };
  H.where = () => { const sc = H.scroller(); const st = T().SEARCHPAGE14.state();
    const rows = [...document.querySelectorAll('.s14-row .s14-name')].filter(n => { const r = n.getBoundingClientRect(), s = sc.getBoundingClientRect(); return r.bottom > s.top + 60 && r.top < s.bottom; }).slice(0, 3).map(n => n.textContent);
    return {state: {category: st.category, text: st.text, detailId: st.detailId}, scrollTop: Math.round(sc.scrollTop), max: sc.scrollHeight - sc.clientHeight, firstVisible: rows}; };
  H.click = name => { const b = [...document.querySelectorAll('.s14-row')].find(x => x.querySelector('.s14-name').textContent === name); if (!b) return false; b.click(); return true; };
  H.scrollBy = async (dy, steps) => { const sc = H.scroller(); for (let i = 0; i < steps; i++) { sc.scrollTop += dy / steps; await new Promise(r => setTimeout(r, 60)); } };
  window.P8 = H;
}
(async () => {
  const browser = await chromium.launch();
  for (const [name, opts] of [['PHONE', {viewport: {width: 375, height: 812}, isMobile: true, hasTouch: true}], ['LAPTOP', {viewport: {width: 1440, height: 1000}}]]) {
    const context = await browser.newContext(opts);
    await context.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort('blockedbyclient'));
    const page = await context.newPage();
    await page.goto(pathToFileURL(sheet).href, {waitUntil: 'domcontentloaded'});
    await page.waitForFunction(() => window.__L5R_TEST__ && window.__L5R_TEST__.CL11 && window.__L5R_TEST__.CL11.ready);
    await page.waitForFunction(() => !document.getElementById('l5rSplash'));
    await page.evaluate(install);
    const active = () => page.evaluate(() => { const a = document.activeElement; return a ? (a.id || a.tagName + '.' + String(a.className).split(' ')[0]) + (a.id === 's14Input' ? '=' + a.value : '') : null; });
    const type = async text => { await page.locator('#s14Input').click(); for (const ch of text) { await page.keyboard.type(ch); await wait(DELAY); console.log('   after', JSON.stringify(ch), 'focus', await active()); } await settle(page); await wait(600); };
    const fresh = async (category) => { await page.evaluate(c => window.__L5R_TEST__.SEARCHPAGE14.open({category: c, text: ''}), category); await settle(page); await wait(500); };
    // A: the owner's case. Schools, scroll down, open Kakita Bushi, read down the entry, type "fire".
    await fresh('schools');
    await page.evaluate(() => window.P8.scrollBy(2500, 10)); await wait(400);
    const opened = await page.evaluate(() => window.P8.click('Kakita Bushi')); await settle(page); await wait(500);
    await page.evaluate(() => window.P8.scrollBy(500, 5)); await wait(400);
    const inEntry = await page.evaluate(() => window.P8.where());
    await type('fire');
    console.log(name, 'A entry -> results', JSON.stringify({opened, inEntry, after: await page.evaluate(() => window.P8.where())}));
    // B: typing in the bar while well down a list.
    await fresh('schools');
    await page.evaluate(() => window.P8.scrollBy(2500, 10)); await wait(400);
    const inList = await page.evaluate(() => window.P8.where());
    await type('fire');
    console.log(name, 'B list -> results', JSON.stringify({inList, after: await page.evaluate(() => window.P8.where())}));
    // C: control, from Search's start at its top.
    await fresh(null);
    await type('fire');
    console.log(name, 'C start -> results', JSON.stringify(await page.evaluate(() => window.P8.where())));
    await context.close();
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
