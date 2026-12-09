'use strict';
// Diagnosis only: F141's ten keystrokes at 4x; per keystroke the handler time and the time until after the next frame.
// node pace.js <sheet.html> <repeats>
const path = require('path'); const {chromium} = require('playwright'); const {pathToFileURL} = require('url');
const [file, repeats] = [process.argv[2], Number(process.argv[3] || 20)];
(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({viewport:{width:390, height:844}, isMobile:true, hasTouch:true});
  const page = await context.newPage();
  await page.goto(pathToFileURL(path.resolve(file)).href);
  await page.waitForFunction(() => window.__L5R_TEST__ && window.__L5R_TEST__.CL11 && window.__L5R_TEST__.CL11.ready && document.getElementById('pm128More'), null, {timeout:60000});
  if (await page.$('#ab113Bar')) await page.click('#ab113Bar [data-section="search"]'); else { await page.click('#pm128More'); await page.click('#s14MenuItem'); }
  await page.waitForFunction(() => !document.getElementById('cl11View').hidden && document.querySelector('.s14-page'));
  const cdp = await context.newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', {rate:4});
  const seqs = [];
  for (let r = 0; r < repeats; r++) seqs.push(await page.evaluate(async () => {
    const P = window.__L5R_TEST__.SEARCHPAGE14, F = window.__L5R_TEST__.FACETPAGE141, out = [];
    const frame = () => new Promise(res => requestAnimationFrame(() => setTimeout(res, 0)));
    for (const [c, f, v] of [['spells', 'element', 'Fire'], ['techniques', 'rank', '2']]) {
      await P.open({category:c, text:''}); F.set(f, v); await frame();
      const input = document.getElementById('s14Input');
      for (const t of ['t', 'th', 'the', 'a', '']) { const s = performance.now(); input.value = t;
        input.dispatchEvent(new Event('input', {bubbles:true})); const h = performance.now() - s;
        await frame(); out.push([h, performance.now() - s]); } }
    return out; }));
  await cdp.send('Emulation.setCPUThrottlingRate', {rate:1});
  const med = a => { const s = [...a].sort((x, y) => x - y); return Math.round(s[Math.floor(s.length / 2)] * 10) / 10; };
  const sum = a => a.reduce((x, y) => x + y, 0);
  console.log(path.basename(file).padEnd(26), 'handler: median max', String(med(seqs.map(s => Math.max(...s.map(x => x[0]))))).padStart(5),
    ' median total', String(med(seqs.map(s => sum(s.map(x => x[0]))))).padStart(6), ' over 50:', seqs.filter(s => Math.max(...s.map(x => x[0])) >= 50).length,
    '| to-frame: median max', String(med(seqs.map(s => Math.max(...s.map(x => x[1]))))).padStart(5), ' median total', String(med(seqs.map(s => sum(s.map(x => x[1]))))).padStart(6));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
