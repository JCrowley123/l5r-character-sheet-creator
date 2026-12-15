// Standalone diagnosis only. Uses new, disposable browser contexts and local HTML.
// In one case the first-save timer reads the sheet between selecting Unlucky and confirming rank 4.
// In the other the first History read follows the addition. The roll is real in both.
'use strict';
const {chromium} = require('playwright');
const {pathToFileURL} = require('node:url');
const path = require('node:path'), fs = require('node:fs'), crypto = require('node:crypto');
const assert = require('node:assert/strict');

async function observe(browser, html, early) {
  const page = await browser.newPage({viewport:{width:375, height:812}});
  await page.goto(pathToFileURL(path.resolve(html)).href);
  await page.waitForFunction(() => window.__L5R_TEST__?.SV1610?.installed);
  // For the timer case, request and confirm a preceding configuration by a trusted click.
  if (early) {
    await page.evaluate(() => {
      const pick = document.querySelector('#disadvQuickAdd');
      pick.value = 'Unlucky';
      pick.dispatchEvent(new Event('change', {bubbles:true}));
    });
    await page.fill('#advConfigGrid input[type=number]', '3');
    await page.click('#advConfigConfirm');
  }
  const pending = await page.evaluate(() => {
    const T = window.__L5R_TEST__;
    T.resetToBaseline();
    T.recalcAll();
    const read = T.AL71.read;
    window.observedReads = [];
    T.AL71.read = function(...args) {
      const data = read.apply(this, args);
      window.observedReads.push({disadvantages:data.lists.Disadvantage, stack:new Error().stack.split('\n').slice(2,17).map(s=>s.trim().split(' (')[0]).filter(s=>!s.includes('file:'))});
      return data;
    };
    return T.SV1610.timer !== null;
  });
  await page.evaluate(() => {
    const T = window.__L5R_TEST__;
    const pick = document.querySelector('#disadvQuickAdd');
    pick.value = 'Unlucky';
    pick.dispatchEvent(new Event('change', {bubbles:true}));
    const rank = document.querySelector('#advConfigGrid input[type=number]');
    rank.value = '4';
    rank.dispatchEvent(new Event('input', {bubbles:true}));
  });
  if (early) {
    assert(pending);
    await page.waitForFunction(() => window.observedReads.length && window.__L5R_TEST__.SV1610.timer === null);
  }
  const result = await page.evaluate(() => {
    const T = window.__L5R_TEST__;
    document.querySelector('#advConfigConfirm').click();
    const snapshot = () => JSON.parse(JSON.stringify(T.collectData()));
    const before = snapshot();
    T.showRollResult('History order probe', T.rollDicePool(4,2,true));
    document.querySelector('.unlucky-invoke').click();
    const after = snapshot();
    const changed = [];
    function compare(a,b,p) {
      if (JSON.stringify(a)===JSON.stringify(b)) return;
      if (a && b && typeof a==='object' && typeof b==='object' && Array.isArray(a)===Array.isArray(b)) {
        for(const k of new Set([...Object.keys(a), ...Object.keys(b)])) compare(a[k],b[k],p+'/'+k);
      } else changed.push(p);
    }
    compare(before,after,'');
    return {firstRead:window.observedReads[0], before:before.auditLog ?? null, after:after.auditLog,
            remaining:after.disadv[0].config.remaining, changed};
  });
  await page.close();
  return {pendingAtReset:pending,...result};
}

(async()=>{
  const browser=await chromium.launch();
  try {
    const out=[];
    for (const html of process.argv.slice(2)){
      const sha256=crypto.createHash('sha256').update(fs.readFileSync(html)).digest('hex');
      const cases=[];
      for (const early of [false,true]) cases.push(await observe(browser,html,early));
      out.push({sha256,cases});
    }
    console.log(JSON.stringify(out,null,2));
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
