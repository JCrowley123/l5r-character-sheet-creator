'use strict';
// Phase 18 (Part H): walks release 18b revision 1's device re-check steps on a stage build and prints what the screen
// shows, so each check is worded from the screen (as rehearse-18b.cjs does for the round). The test character is the
// round's own file, imported as the owner imports it. Stages: 9 (18.12), 10 (18.13), 11 (18.14), 13 (18.16).
// Run: sh run.sh rehearse-18b-r1.cjs <9|10|11|13> <stage build> [laptop|narrow]
const path = require('path');
const L = require('./lib.cjs');
const n = Number(process.argv[2]), sheet = process.argv[3], how = process.argv[4] || 'phone', phone = how === 'phone';
const FILE = path.join(__dirname, '..', 'device', 'P18b Kakita Aiko (made on release 18a).json');
const T = (p, fn, arg) => p.evaluate(fn, arg);
const show = (k, v) => console.log('== ' + k + '\n' + (typeof v === 'string' ? v : JSON.stringify(v, null, 1)));
const owned = p => T(p, () => [...document.querySelectorAll('#oe175Owned .oe175-own')].map(r => r.innerText.replace(/\n+/g, ' / ')));
const close = async p => { await T(p, () => { const S = window.__L5R_TEST__; if (typeof S.closeStanceInfo === 'function') S.closeStanceInfo(); else document.getElementById('stanceInfoOverlay').style.display = 'none'; }); await L.wait(200); };
const rowButton = (p, list, name, label) => p.locator(list + ' .ar177-own').filter({hasText: name}).first().locator('button', {hasText: label}).first().click();
// Lines of an element as broken on screen.
const lines = (p, sel) => T(p, s => { const e = document.querySelector(s); if (!e) return ['(none: ' + s + ')'];
  const r = document.createRange(), out = []; let top = null, cur = '';
  const walk = node => { if (node.nodeType === 3) { for (let i = 0; i < node.length; i++) { r.setStart(node, i); r.setEnd(node, i + 1); const b = r.getClientRects()[0]; if (!b) continue;
      if (top !== null && b.top > top + 3) { out.push(cur); cur = ''; } if (top === null || b.top > top + 3) top = b.top; cur += node.data[i]; } } else node.childNodes.forEach(walk); };
  walk(e); out.push(cur); return out.map(x => x.split(String.fromCharCode(160)).join(' ').trim()); }, sel);
const box = (p, sel) => T(p, s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
  return {tag: e.tagName, left: Math.round(r.left), top: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), sh: e.scrollHeight, ch: e.clientHeight,
    font: cs.fontSize + ' ' + cs.fontWeight, color: cs.color, align: cs.textAlign, value: e.value !== undefined ? e.value : undefined}; }, sel);
const rows = (p, list) => T(p, l => [...document.querySelectorAll(l + ' .ar177-own')].map(r => { const nm = r.querySelector('.oe175-nm'), bs = [...r.querySelectorAll('button')];
  const rr = r.getBoundingClientRect(), nr = nm.getBoundingClientRect();
  return {name: nm.firstChild.textContent.trim(), h: Math.round(rr.height), nameBottom: Math.round(nr.bottom), buttons: bs.map(b => { const x = b.getBoundingClientRect(); return b.textContent + '@' + Math.round(x.left) + ',' + Math.round(x.top) + ' w' + Math.round(x.width); })}; }), list);
(async () => {
  const b = await L.chromium.launch();
  try {
    const {c, p} = await L.open(b, phone, sheet);
    if (how === 'narrow') await p.setViewportSize({width: 700, height: 900});
    await p.locator('#fileImport').setInputFiles(FILE);
    await p.waitForFunction(() => document.getElementById('f_name').value === 'P18b Kakita Aiko'); await L.wait(500);
    await T(p, () => { const o = document.getElementById('cl11Overlay') || document.querySelector('.cl11-screen'); if (o && getComputedStyle(o).display !== 'none' && window.__L5R_TEST__.CL11.close) window.__L5R_TEST__.CL11.close(); });
    await L.mode(p, 'play'); await L.tab(p, 'Equipment');
    show('owned at start (' + how + ', ' + p.viewportSize().width + ' px)', await owned(p));
    const add = async () => { await T(p, () => document.getElementById('oe175Owned').scrollIntoView({block: 'center'})); await p.locator('#oe175Owned .oe175-add').click(); await L.wait(400); };
    if (n === 9) {
      await add(); await p.locator('#stanceInfoBody .ow1812-other').click(); await L.wait(300);
      show('notes box, empty', await box(p, '#stanceInfoBody .ow1812-notes'));
      await p.locator('#stanceInfoBody .ar177-save').click(); await L.wait(200);
      show('message', await box(p, '#stanceInfoBody .ow1812-need')); show('message text', await T(p, () => document.querySelector('#stanceInfoBody .ow1812-need').textContent));
      show('save button', await box(p, '#stanceInfoBody .ar177-save')); show('focus', await T(p, () => document.activeElement.className));
      await p.fill('.ow1812-name', 'Grandfather’s Tessen'); await L.wait(200); show('message after typing a name', await T(p, () => { const e = document.querySelector('#stanceInfoBody .ow1812-need'); return e ? JSON.stringify(e.textContent) + ' shown ' + (e.getClientRects().length > 0) : 'gone'; }));
      const note = 'A war fan of iron ribs, handed down from my grandfather; it turns a blade aside and is carried into court where swords may not go.';
      await p.locator('.ow1812-notes').click(); await p.keyboard.type(note); await L.wait(200); show('notes after a long note', await box(p, '#stanceInfoBody .ow1812-notes'));
      show('notes lines', await lines(p, '#stanceInfoBody .ow1812-notes').catch(() => 'n/a'));
      await p.keyboard.press('Enter'); await p.keyboard.type(' More.'); await L.wait(100); show('after Enter + " More."', await T(p, () => document.querySelector('.ow1812-notes').value.slice(-40)));
      await p.selectOption('.ow1812-skill', 'Jiujutsu'); await p.fill('.ow1812-attack', '4k2'); await p.fill('.ow1812-damage', '2k1'); await p.selectOption('.ow1812-size', 'Small');
      await p.locator('#stanceInfoBody .ar177-save').click(); await L.wait(400); show('owned after Tessen', await owned(p));
      show('tessen notes in the card', await T(p, () => [...document.querySelectorAll('#weaponsBody tr')].map(t => (t.querySelector('.wp-name') || {}).value + ' | ' + ((t.querySelector('.wp-notes') || {}).value || '')).filter(x => /Tessen/.test(x))));
    }
    if (n === 10) {
      await add(); await p.fill('.aw1811-search', 'yumi'); await L.wait(200); await p.locator('#stanceInfoBody .aw1811-choice', {hasText: 'Yumi'}).first().click(); await L.wait(400); await close(p);
      show('rows', await owned(p));
      for (const w of ['Katana', 'Wakizashi', 'Yumi']) {
        const i = await T(p, w => [...document.querySelectorAll('#oe175Owned .oe175-own')].findIndex(r => r.querySelector('.oe175-nm').firstChild.textContent.trim() === w), w);
        show(w + ' lines', await lines(p, `#oe175Owned .oe175-own:nth-of-type(${i + 1}) .oe175-nm > small`).catch(e => String(e)));
        show(w + ' small box', await box(p, `#oe175Owned .oe175-own:nth-of-type(${i + 1}) .oe175-nm > small`));
      }
      show('all small lines', await T(p, () => [...document.querySelectorAll('#oe175Owned .oe175-own .oe175-nm > small')].map(s => s.className + ' ' + s.getBoundingClientRect().width.toFixed(0))));
      if (!(await T(p, () => { const i = document.getElementById('combatAttackInfoBtn'); return !!i && i.getClientRects().length > 0; }))) { await T(p, () => { const d = document.getElementById('weaponsDetails'); if (d) d.open = true; }); await L.wait(200); }
      await T(p, () => document.getElementById('combatAttackInfoBtn').scrollIntoView({block: 'center'})); await p.locator('#combatAttackInfoBtn').click(); await L.wait(300);
      show('attack & damage window', await T(p, () => document.getElementById('stanceInfoBody').innerText.replace(/\n+/g, ' / ').slice(-700))); await close(p);
    }
    if (n === 11) {
      await rowButton(p, '#oe175Owned', 'Katana', 'Edit'); await L.wait(300);
      show('edit notes', await box(p, '#stanceInfoBody .ew1814-notes'));
      show('window', await T(p, () => { const m = document.querySelector('#stanceInfoOverlay .stance-info-modal, #stanceInfoOverlay > div') || document.getElementById('stanceInfoOverlay'); const r = m.getBoundingClientRect();
        const s = document.querySelector('#stanceInfoBody .ar177-save').getBoundingClientRect(); return {top: Math.round(r.top), bottom: Math.round(r.bottom), inner: innerHeight, saveBottom: Math.round(s.bottom), cls: m.className}; }));
      show('close control', await T(p, () => [...document.querySelectorAll('#stanceInfoOverlay button')].map(b => (b.id || b.className) + ':' + JSON.stringify(b.textContent.trim() || b.getAttribute('aria-label'))).slice(0, 6)));
      await p.locator('.ew1814-notes').click(); await p.keyboard.press('End'); await p.keyboard.press('Enter'); await L.wait(100);
      show('after Enter', await T(p, () => { const e = document.querySelector('.ew1814-notes'); return {len: e.value.length, nl: e.value.includes('\n')}; }));
      await p.fill('.ew1814-notes', 'Short'); await L.wait(150); show('after "Short"', await box(p, '#stanceInfoBody .ew1814-notes'));
      await close(p); await rowButton(p, '#oe175Owned', 'Katana', 'Edit'); await L.wait(300); show('notes after closing without Save', await T(p, () => document.querySelector('.ew1814-notes').value.slice(0, 80)));
      await p.fill('.ew1814-notes', 'My grandfather’s blade.'); await p.locator('#stanceInfoBody .ar177-save').click(); await L.wait(400);
      await rowButton(p, '#oe175Owned', 'Katana', 'Edit'); await L.wait(300); show('notes after Save', await box(p, '#stanceInfoBody .ew1814-notes')); await close(p);
    }
    if (n === 13) {
      await add(); await p.fill('.aw1811-search', 'yumi'); await L.wait(200); await p.locator('#stanceInfoBody .aw1811-choice', {hasText: 'Yumi'}).first().click(); await L.wait(400); await close(p);
      show('weapons rows', await rows(p, '#oe175Owned')); show('armour rows', await rows(p, '#ar177Armour'));
      show('armour line', await lines(p, '#ar177Armour .ar177-own .oe175-nm > small'));
      show('yumi line', await T(p, () => { const r = [...document.querySelectorAll('#oe175Owned .oe175-own')].find(r => /Yumi/.test(r.textContent)); return r.querySelector('.oe175-nm > small').innerText; }));
      await rowButton(p, '#oe175Owned', 'Katana', 'Equip'); await L.wait(400);
      const q = await T(p, () => { const o = document.getElementById('hs176Overlay'); return !!o && getComputedStyle(o).display !== 'none'; });
      if (q) { show('hand question', await T(p, () => document.getElementById('hs176Overlay').innerText.replace(/\n+/g, ' / '))); await p.locator('#hs176Overlay button', {hasText: /main/i}).first().click().catch(() => {}); await L.wait(300); }
      await rowButton(p, '#ar177Armour', 'Light', 'Wear'); await L.wait(400);
      show('weapons rows after Equip', await rows(p, '#oe175Owned')); show('armour rows after Wear', await rows(p, '#ar177Armour'));
      show('armour line after Wear', await lines(p, '#ar177Armour .ar177-own .oe175-nm > small'));
      show('armour row text', await T(p, () => document.querySelector('#ar177Armour .ar177-own').innerText.replace(/\n+/g, ' / ')));
      await rowButton(p, '#oe175Owned', 'Wakizashi', 'Remove'); await L.wait(300); show('remove asks', await T(p, () => (document.getElementById('appConfirmMsg') || {}).textContent)); await p.click('#appConfirmCancel'); await L.wait(300);
    }
    console.log('errors', p.errors, 'dialogs', p.dialogs);
    await c.close();
  } catch (e) { console.log('ERROR', e && e.stack || e); }
  await b.close();
})();
