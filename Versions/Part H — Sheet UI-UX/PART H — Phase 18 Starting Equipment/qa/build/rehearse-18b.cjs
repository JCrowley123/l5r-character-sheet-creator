'use strict';
// Phase 18 (Part H): walks release 18b's device checklist steps on a stage build and prints what the screen shows, so
// each check is worded from the screen (as rehearse.cjs does for 18a). Stage 7 is release 18a as live, the "compared
// with" of 18.11. Run: sh run.sh rehearse-18b.cjs <stage 7..12> <stage build> [laptop]
const L = require('./lib.cjs'), F = require('./flow.cjs');
const n = Number(process.argv[2]), sheet = process.argv[3], phone = process.argv[4] !== 'laptop';
const T = (p, fn, arg) => p.evaluate(fn, arg);
const txt = (p, sel) => T(p, s => { const e = document.querySelector(s); return e ? e.innerText.replace(/\n+/g, ' / ') : '(none: ' + s + ')'; }, sel);
const show = (k, v) => console.log('== ' + k + '\n' + (typeof v === 'string' ? v : JSON.stringify(v, null, 1)));
const shown = (p, sel) => T(p, s => { const e = document.querySelector(s); return !!e && e.getClientRects().length > 0 && getComputedStyle(e).display !== 'none'; }, sel);
const owned = p => T(p, () => [...document.querySelectorAll('#oe175Owned .oe175-own')].map(r => r.innerText.replace(/\n+/g, ' / ')));
const win = p => T(p, () => ({title: document.getElementById('stanceInfoTitle').textContent, sub: document.getElementById('stanceInfoRing').textContent,
  body: document.getElementById('stanceInfoBody').innerText.replace(/\n+/g, ' / ')}));
const choices = p => T(p, () => [...document.querySelectorAll('#stanceInfoBody .aw1811-choice, #stanceInfoBody .ow1812-other')].map(b => b.innerText.replace(/\n+/g, ' — ')));
const close = async p => { await T(p, () => { const S = window.__L5R_TEST__; if (typeof S.closeStanceInfo === 'function') S.closeStanceInfo(); else document.getElementById('stanceInfoOverlay').style.display = 'none'; }); await L.wait(200); };
const status = p => T(p, () => (document.getElementById('statusMsg') || {}).textContent || '');
const add = async p => { await L.tab(p, 'Equipment'); await T(p, () => document.getElementById('oe175Owned').scrollIntoView({block: 'center'})); await p.locator('#oe175Owned .oe175-add').click(); await L.wait(400); };
const rowButton = (p, name, label) => p.locator('#oe175Owned .oe175-own').filter({hasText: name}).first().locator('button', {hasText: label}).first().click();
const confirmText = p => T(p, () => { const o = document.getElementById('appConfirmMsg'); return o ? o.textContent : '(no confirm)'; });
const combat = async p => { await L.tab(p, 'Combat'); return T(p, () => [...document.querySelectorAll('#ac171Actions .ac171-row')].slice(0, 8).map(r => r.innerText.replace(/\s+/g, ' ').trim())); };
(async () => {
  const b = await L.chromium.launch();
  try {
    const {c, p} = await L.open(b, phone, sheet);
    await F.closeList(p);
    await F.apply(p, 'Crane', 'Kakita', 'Kakita Bushi');
    await L.mode(p, 'play'); await L.tab(p, 'Equipment');
    show('owned at start', await owned(p));
    show('weapons card on screen', await shown(p, '#weaponsDetails'));
    if (n === 7) {
      await add(p); show('after + Add Weapon (18a)', await owned(p));
      show('weapons card rows', await T(p, () => [...document.querySelectorAll('#weaponsBody tr')].map(t => t.querySelector('.wp-name').value || '(blank)')));
    }
    if (n >= 8) {
      await add(p); show('window', await win(p)); const all = await choices(p); show('choices ' + all.length, all.slice(0, 6).concat(['…'], all.slice(-3)));
      show('skill options', await T(p, () => [...document.querySelectorAll('.aw1811-skill option')].map(o => o.textContent)));
      show('fits', await T(p, () => ({page: document.documentElement.scrollWidth <= window.innerWidth, body: (b => b.scrollWidth <= b.clientWidth + 1)(document.getElementById('stanceInfoBody'))})));
      await p.selectOption('.aw1811-skill', 'Kenjutsu'); await L.wait(200); show('Kenjutsu', await choices(p));
      await p.selectOption('.aw1811-skill', {index: 0}); await p.fill('.aw1811-search', 'yari'); await L.wait(200); show('search yari', await choices(p));
      await p.fill('.aw1811-search', 'zzz'); await L.wait(200); show('search zzz', await txt(p, '#stanceInfoBody .aw1811-list'));
      await p.fill('.aw1811-search', 'yumi'); await L.wait(200); show('search yumi', await choices(p));
      await p.locator('#stanceInfoBody .aw1811-choice', {hasText: 'Yumi'}).first().click(); await L.wait(400);
      show('window open after choosing', await shown(p, '#stanceInfoOverlay')); show('status', await status(p)); show('owned after Yumi', await owned(p));
      await close(p);
    }
    if (n >= 9) {
      await add(p); await p.locator('#stanceInfoBody .ow1812-other').click(); await L.wait(300); show('own form', await win(p));
      show('own skills', await T(p, () => [...document.querySelectorAll('.ow1812-skill option')].map(o => o.textContent).slice(0, 40)));
      show('own sizes', await T(p, () => [...document.querySelectorAll('.ow1812-size option')].map(o => o.textContent + (o.selected ? ' (selected)' : ''))));
      await p.locator('#stanceInfoBody .ar177-save').click(); await L.wait(200); show('save without name', await txt(p, '#stanceInfoBody .ow1812-need'));
      await p.fill('.ow1812-name', 'Grandfather’s Tessen'); await p.selectOption('.ow1812-skill', 'Jiujutsu').catch(e => show('no Jiujutsu', String(e).slice(0, 120)));
      await p.fill('.ow1812-attack', '4k2'); await p.fill('.ow1812-damage', '2k1'); await p.selectOption('.ow1812-size', 'Small');
      await p.locator('#stanceInfoBody .ar177-save').click(); await L.wait(400); show('status', await status(p)); show('owned after Tessen', await owned(p));
      await rowButton(p, 'Tessen', 'Equip'); await L.wait(400); const q = await T(p, () => document.getElementById('hs176Overlay') && getComputedStyle(document.getElementById('hs176Overlay')).display !== 'none');
      show('hand question after Equip', q ? await txt(p, '#hs176Overlay') : 'none');
      if (q) { await p.locator('#hs176Overlay button', {hasText: /main/i}).first().click().catch(() => {}); await L.wait(300); }
      show('combat rows', await combat(p)); await L.tab(p, 'Equipment');
    }
    if (n >= 10) {
      show('rows', await owned(p));
      show('i on any own row', await T(p, () => document.querySelectorAll('#oe175Owned .oe175-own .info-btn, #oe175Owned .oe175-own [aria-label$=" information"]').length));
      const where = await T(p, () => { const i = document.getElementById('combatAttackInfoBtn'); return i ? i.parentElement.id || i.parentElement.className || i.parentElement.tagName : 'none'; });
      show('attack i parent', where);
      if (!(await shown(p, '#combatAttackInfoBtn'))) { await T(p, () => { const d = document.getElementById('weaponsDetails'); if (d) d.open = true; }); await L.wait(200); }
      await T(p, () => document.getElementById('combatAttackInfoBtn').scrollIntoView({block: 'center'}));
      await p.locator('#combatAttackInfoBtn').click(); await L.wait(300); show('attack & damage window', await win(p)); await close(p);
      await L.mode(p, 'management'); await L.tab(p, 'Rings & Traits');
      show('agility before', await T(p, () => document.getElementById('trait_agility').value));
      await T(p, () => { const e = document.getElementById('trait_agility'); e.value = String(Number(e.value) + 1); e.dispatchEvent(new Event('input', {bubbles: true})); e.dispatchEvent(new Event('change', {bubbles: true})); });
      await L.wait(300); await L.mode(p, 'play'); await L.tab(p, 'Equipment'); show('rows after Agility +1', await owned(p));
    }
    if (n >= 11) {
      await rowButton(p, 'Katana', 'Edit'); await L.wait(300); show('edit katana', await win(p));
      show('edit fields', await T(p, () => ['name', 'skill', 'attack', 'damage', 'size', 'notes'].map(k => { const e = document.querySelector('.ew1814-' + k); return k + '=' + (e ? JSON.stringify(e.value) + (e.placeholder ? ' ph ' + JSON.stringify(e.placeholder) : '') : 'none'); })));
      await p.fill('.ew1814-attack', '7k3'); await p.locator('#stanceInfoBody .ar177-save').click(); await L.wait(400); show('status', await status(p)); show('rows after 7k3', await owned(p));
      await rowButton(p, 'Katana', 'Edit'); await L.wait(300); await p.fill('.ew1814-attack', ''); await p.locator('#stanceInfoBody .ar177-save').click(); await L.wait(400); show('rows after clearing', await owned(p));
      await rowButton(p, 'Katana', 'Edit'); await L.wait(300); await p.fill('.ew1814-name', 'Grandfather’s Katana'); await p.locator('#stanceInfoBody .ar177-save').click(); await L.wait(400); show('rows after rename', await owned(p));
      await rowButton(p, 'Grandfather', 'Edit'); await L.wait(300); await p.locator('#stanceInfoBody .ar177-remove').click(); await L.wait(300); show('remove in edit asks', await confirmText(p));
      await p.click('#appConfirmCancel'); await L.wait(300); show('rows after cancel', await owned(p)); await close(p);
    }
    if (n === 12) {
      show('page text', await txt(p, '.car-page[data-tab-label="Equipment"]:not([data-clone])'));
      await p.locator('#combatAttackInfoBtn').click(); await L.wait(300); show('attack & damage window', await win(p)); await close(p);
      await rowButton(p, 'Wakizashi', 'Remove'); await L.wait(300); show('remove asks', await confirmText(p)); await p.click('#appConfirmCancel'); await L.wait(300);
      await p.emulateMedia({media: 'print'}); await L.wait(300); show('print: weapons card shown', await shown(p, '#weaponsDetails'));
      show('print: weapons table rows', await T(p, () => [...document.querySelectorAll('#weaponsBody tr')].map(t => t.querySelector('.wp-name').value)));
      await p.emulateMedia({media: 'screen'}); await L.wait(200);
    }
    console.log('errors', p.errors, 'dialogs', p.dialogs);
    await c.close();
  } catch (e) { console.log('ERROR', e && e.stack || e); }
  await b.close();
})();
