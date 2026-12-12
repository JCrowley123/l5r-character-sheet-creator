'use strict';
// Step 3 after Phase 15 (the Combat tab) board, round 2: the Rest button with a campfire icon (the owner's note on
// round 1's card 16: "the rest button needs an icon with it", D&D Beyond's line-art campfire as the reference). The
// icon is our own drawing, in the sheet's ink, with the stroke weight of the header's Armor TN shield. Read-only, as
// cards.cjs: the live sheet opened from its file, Mirumoto Kenji imported through its own Import.
// Usage: sh run.sh cards2.cjs <out folder>
const C = require('./common.cjs'); const {fs, path, chromium, sha, bytes, settle, wait, tab, mode, open} = C;
const out = path.resolve(process.argv[2]); fs.mkdirSync(out, {recursive: true});
const R = {source_sha256: sha, bytes, captured_utc: new Date().toISOString(), measured: {}, pictures: [], errors: []};
const MIRU = path.join(__dirname, 's3-mirumoto.json');
const FIRE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M12 2.8c1.9 2.5 4.2 4.4 4.2 7.4A4.2 4.2 0 0 1 12 14.4a4.2 4.2 0 0 1-4.2-4c0-1.7.8-2.8 1.9-3.9.2 1.4.9 2.2 1.8 2.5-.4-2.3 0-4.3.5-6.2Z"/>' +
  '<path d="M12 14.4c-1.1 0-1.8-.8-1.8-1.8 0-1 .8-1.7 1.8-2.6 1 .9 1.8 1.6 1.8 2.6 0 1-.7 1.8-1.8 1.8Z"/>' +
  '<path d="M3.8 21 20.2 16.6M3.8 16.6 20.2 21"/></svg>';
async function shot(p, name, sel) { const r = await p.evaluate(s => { const e = document.querySelector(s).getBoundingClientRect(); return {x: e.x, y: e.y, w: e.width, h: e.height}; }, sel);
  await p.screenshot({path: path.join(out, name + '.png'), clip: {x: r.x, y: r.y, width: r.w, height: r.h}}); R.pictures.push(name); }
async function load(b, phone) {
  const o = await open(b, phone, null); const p = o.p; p.on('pageerror', e => R.errors.push(String(e)));
  await p.locator('#fileImport').setInputFiles(MIRU); await p.waitForFunction(() => document.getElementById('f_name').value === 'Mirumoto Kenji'); await wait(500);
  await p.evaluate(() => { const t = document.querySelector('#carTopbar .toolbar'); if (t) t.style.display = 'none'; });
  await mode(p, 'play'); await tab(p, 'Combat'); return o;
}
// The Rest button: a copy of Manage's own button (its class, border and type), with the icon before the word.
async function rest(p, phone, dis) {
  return p.evaluate(({FIRE, phone, dis}) => { document.querySelectorAll('.s3-rest').forEach(e => e.remove());
    const m = [...document.querySelectorAll('#carTopbar button')].find(x => /^\s*manage\s*$/i.test(x.textContent));
    const r = m.cloneNode(false); r.removeAttribute('id'); r.className = (m.className || '') + ' s3-rest'; r.disabled = !!dis;
    r.innerHTML = FIRE + '<span>Rest</span>';
    r.style.cssText = 'display:inline-flex;align-items:center;gap:6px;padding-left:10px;padding-right:12px;' + (phone ? 'justify-self:end;align-self:center;grid-column:3;' : 'margin-left:16px;align-self:center;flex:none;') + (dis ? 'opacity:.45;' : '');
    (phone ? document.querySelector('#sh161Header .sh161-stats') : document.querySelector('#sh161Header .sh161-band')).appendChild(r);
    const b = r.getBoundingClientRect(), s = r.querySelector('svg').getBoundingClientRect(), v = document.querySelector('[data-stat="void"]').getBoundingClientRect();
    return {w: Math.round(b.width), h: Math.round(b.height), icon: Math.round(s.width), right: Math.round(b.right), vw: innerWidth, sameRowAsVoid: Math.abs(b.y + b.height / 2 - (v.y + v.height / 2)) < 20,
      color: getComputedStyle(r).color, iconColor: getComputedStyle(r.querySelector('svg')).color}; }, {FIRE, phone, dis});
}
(async () => {
  const b = await chromium.launch();
  {
    const {c, p} = await load(b, true);
    R.measured.phone = await rest(p, true, false); await settle(p); await shot(p, 'r2-rest-phone', '#carTopbar');
    await p.evaluate(() => document.getElementById('combatActiveToggle').click()); await wait(300);
    R.measured.phoneFight = await rest(p, true, true); await settle(p); await shot(p, 'r2-rest-phone-fight', '#carTopbar');
    // The Rest window's title carries the same icon.
    await p.evaluate(FIRE => { const o = document.createElement('div'); o.className = 'roll-modal-overlay'; o.style.display = 'flex';
      o.innerHTML = `<div class="roll-modal" style="max-width:360px"><div class="roll-modal-head"><div><h3 style="display:flex;align-items:center;gap:8px">${FIRE.replace('width="18" height="18"', 'width="24" height="24"')}<span>Rest</span></h3><div class="notation">Nothing is spent until you press Rest</div></div><button type="button" class="rm-btn">✕</button></div></div>`;
      document.body.appendChild(o); }, FIRE); await settle(p); await shot(p, 'r2-rest-window', '.roll-modal-overlay:last-child .roll-modal');
    await c.close();
  }
  {
    const {c, p} = await load(b, false);
    R.measured.laptop = await rest(p, false, false); await settle(p); await shot(p, 'r2-rest-laptop', '#carTopbar');
    await c.close();
  }
  await b.close();
  fs.writeFileSync(path.join(out, 'cards2.json'), JSON.stringify(R, null, 1));
  console.log(JSON.stringify(R.measured), R.errors.length, R.pictures.join(' '));
})().catch(e => { console.error(e); process.exit(1); });
