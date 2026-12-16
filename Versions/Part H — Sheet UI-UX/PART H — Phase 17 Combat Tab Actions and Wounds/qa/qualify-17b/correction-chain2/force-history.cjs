/* Release 17b qualification, the Unlucky check's correction (16 December 2026): a test-only preload.
 * Every page a harness opens gets an init script chosen by L5R_FORCE_HISTORY. No harness, check or app code changes.
 *   (empty)       nothing forced: History, Phase 7.1 (Part J), takes its first look whenever it happens to
 *   reset         History takes its first look straight after each reset (before Unlucky is added)
 *   modal         History takes its first look while the Unlucky rank window is open (chain 1's failure)
 *   double-spend  fault: one GM invoke spends two Unlucky uses
 *   extra-change  fault: one GM invoke also raises the Honor points
 * In every mode the page prints, at each GM invoke and before it acts, how many History lines are already held
 * (the `before` the check compares against); this preload forwards those lines to the harness's output.
 * Load it with --require after the suite's own preloads; never put it in the suite.
 */
'use strict';
const {chromium} = require('playwright');
const mode = process.env.L5R_FORCE_HISTORY || '';
const script = m => {
  const say = text => console.log('L5R-FORCE ' + text);
  const install = () => {
    const T = window.__L5R_TEST__;
    if (!T || !T.AL71 || !T.R457 || !document.body) return false;
    const invokeOf = event => event.target && event.target.closest && event.target.closest('.unlucky-invoke');
    document.addEventListener('click', event => {
      if (invokeOf(event)) say('mode=' + (m || 'natural') + ' history-lines-before-invoke=' + T.AL71.entries().length);
    }, true);
    if (m === 'reset') {
      const previous = T.resetToBaseline;
      T.resetToBaseline = function () { const out = previous.apply(this, arguments); T.AL71.check(); say('first look at reset'); return out; };
    } else if (m === 'modal') {
      new MutationObserver(() => {
        const input = document.querySelector('#advConfigGrid input[type=number]');
        if (input && !input.__l5rLooked) {
          input.__l5rLooked = true;
          T.AL71.check();
          say('look in rank window, lines=' + T.AL71.entries().length);
        }
      }).observe(document.body, {childList: true, subtree: true});
    } else if (m === 'double-spend' || m === 'extra-change') {
      document.addEventListener('click', event => {
        if (!invokeOf(event)) return;
        if (m === 'double-spend') {
          const entry = T.R457.entries()[0];
          if (entry) { T.R457.setRemaining(entry.div, entry.effect.remaining - 1); say('fault: second use spent'); }
        } else {
          const honor = document.getElementById('f_honorPts');
          if (honor) { honor.value = String((Number(honor.value) || 0) + 1); say('fault: Honor points raised'); }
        }
      });
    }
    return true;
  };
  const timer = setInterval(() => { if (install()) clearInterval(timer); }, 10);
};
// Playwright's browser.newPage makes its page through browser.newContext, so both patches below see the same page:
// it is marked so the script and the console forwarding go on once (a first run without the mark put them on twice).
async function addScript(page) {
  if (page.__l5rForced) return;
  page.__l5rForced = true;
  page.on('console', message => { const text = message.text(); if (text.startsWith('L5R-FORCE ')) console.log(text); });
  await page.addInitScript(script, mode);
}
function patchContext(context) {
  if (context.__l5rForced) return context;
  context.__l5rForced = true;
  const newPage = context.newPage.bind(context);
  context.newPage = async (...args) => { const page = await newPage(...args); await addScript(page); return page; };
  return context;
}
const launch = chromium.launch.bind(chromium);
chromium.launch = async (...args) => {
  const browser = await launch(...args);
  const newContext = browser.newContext.bind(browser), newPage = browser.newPage.bind(browser);
  browser.newContext = async (...a) => patchContext(await newContext(...a));
  browser.newPage = async (...a) => { const page = await newPage(...a); await addScript(page); return page; };
  return browser;
};
