'use strict';
// Scratch check (not a record): at rest, is the active page's left edge on the carousel track's left edge?
const path = require('path'), {pathToFileURL} = require('url');
const {chromium} = require('playwright');
const sheet = path.resolve(process.argv[2]);
(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
  await context.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort('blockedbyclient'));
  const page = await context.newPage();
  await page.goto(pathToFileURL(sheet).href, {waitUntil: 'domcontentloaded'});
  await page.waitForFunction(() => window.__L5R_TEST__ && window.__L5R_TEST__.CL11 && window.__L5R_TEST__.CL11.ready);
  await page.waitForFunction(() => !document.getElementById('l5rSplash'));
  for (const l of ['Skills', 'Clan & School', 'Adv & Disadv', 'Identity']) {
    await page.evaluate(async l => { const C = window.__L5R_CAROUSEL__; C.goToTab(l); await C.whenSettled(); }, l);
    await new Promise(r => setTimeout(r, 1500));
    console.log(l, JSON.stringify(await page.evaluate(() => { const t = document.getElementById('carTrack'), p = window.__L5R_CAROUSEL__.getActiveTab().panel;
      return {panelLeft: p.getBoundingClientRect().left, trackLeft: t.getBoundingClientRect().left, scrollLeft: t.scrollLeft, w: t.clientWidth,
              parentIsTrack: p.parentElement === t, label: window.__L5R_CAROUSEL__.getActiveTab().label}; })));
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
