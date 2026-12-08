/* Diagnosis only, not a qualification stage: times the exact keystroke sequence of Phase 14.1's (Part K)
 * F141-UI-KEYSTROKE-UNDER-50MS (facets-harness.js, lines 337-349) and prints every keystroke's milliseconds, so two builds
 * can be compared by number rather than by pass or fail. Same page setup as that harness (390 x 844, touch), same 4x CPU
 * throttle, same ten keystrokes. Builds are taken in turn, one browser at a time.
 * node keystroke-probe.js <rounds> <repeats per page> <label>=<sheet.html> [<label>=<sheet.html> ...]
 */
'use strict';
const path = require('path');
const {chromium} = require('playwright');
const {pathToFileURL} = require('url');

const [rounds, repeats] = [Number(process.argv[2]), Number(process.argv[3])];
const builds = process.argv.slice(4).map(a => { const i = a.indexOf('='); return {label:a.slice(0, i), file:a.slice(i + 1)}; });
const out = Object.fromEntries(builds.map(b => [b.label, []]));

async function measureOnce(file, label) {
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({viewport:{width:390, height:844}, isMobile:true, hasTouch:true});
    const page = await context.newPage();
    await page.goto(pathToFileURL(path.resolve(file)).href);
    await page.waitForFunction(() => window.__L5R_TEST__ && window.__L5R_TEST__.CL11 && window.__L5R_TEST__.CL11.ready &&
      document.getElementById('pm128More'), null, {timeout:60000});
    // A label ending '!nohas' takes out, in the page, every @media print rule whose selector uses :has() (diagnosis only).
    if (label.endsWith('!nohas')) console.error(label, 'print :has() rules removed:', await page.evaluate(() => {
      let n = 0;
      for (const sheet of document.styleSheets) { let rules; try { rules = sheet.cssRules; } catch (e) { continue; }
        for (const m of [...rules]) if (m instanceof CSSMediaRule && /print/.test(m.media.mediaText))
          for (let i = m.cssRules.length - 1; i >= 0; i--) if (/:has\(/.test(m.cssRules[i].cssText)) { m.deleteRule(i); n++; } }
      return n; }));
    if (await page.$('#ab113Bar')) await page.click('#ab113Bar [data-section="search"]');
    else { await page.click('#pm128More'); await page.click('#s14MenuItem'); }
    await page.waitForFunction(() => !document.getElementById('cl11View').hidden && document.querySelector('.s14-page'));
    const cdp = await context.newCDPSession(page);
    const sequences = [];
    for (let r = 0; r < repeats; r++) {
      await cdp.send('Emulation.setCPUThrottlingRate', {rate:4});
      sequences.push(await page.evaluate(async () => {
        const P = window.__L5R_TEST__.SEARCHPAGE14, F = window.__L5R_TEST__.FACETPAGE141, times = [];
        for (const [c, f, v] of [['spells', 'element', 'Fire'], ['techniques', 'rank', '2']]) {
          await P.open({category:c, text:''}); F.set(f, v);
          const input = document.getElementById('s14Input');
          for (const t of ['t', 'th', 'the', 'a', '']) { const s = performance.now(); input.value = t;
            input.dispatchEvent(new Event('input', {bubbles:true})); times.push(performance.now() - s); }
        }
        return times;
      }));
      await cdp.send('Emulation.setCPUThrottlingRate', {rate:1});
    }
    return sequences;
  } finally { await browser.close(); }
}

(async () => {
  for (let round = 0; round < rounds; round++)
    for (const b of builds) out[b.label].push(...await measureOnce(b.file, b.label));
  const r1 = x => Math.round(x * 10) / 10;
  for (const b of builds) {
    const seqs = out[b.label], maxes = seqs.map(s => Math.max(...s)).sort((a, c) => a - c);
    const all = seqs.flat().sort((a, c) => a - c), med = a => a[Math.floor(a.length / 2)];
    console.log(JSON.stringify({build:b.label, sequences:seqs.length, over50:maxes.filter(m => m >= 50).length,
      maxPerSequence:maxes.map(r1), medianSequenceTotal:r1(med(seqs.map(q => q.reduce((a, c) => a + c, 0)).sort((a, c) => a - c))), medianKeystroke:r1(med(all)), medianOfMaxes:r1(med(maxes)),
      perKeystrokeMedian:seqs[0].map((_, i) => r1(med(seqs.map(s => s[i]).sort((a, c) => a - c))))}));
  }
})().catch(e => { console.error(e); process.exit(1); });
