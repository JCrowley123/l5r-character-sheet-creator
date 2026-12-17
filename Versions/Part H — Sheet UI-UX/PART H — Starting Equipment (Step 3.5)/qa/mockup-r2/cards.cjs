'use strict';
// Step 3.5 round 2 (one weapons list), board pictures. The owner's note after release 18a's device round (17 December
// 2026): one weapons list, + Add Weapon opening a window like Add armour (search by name and type), and the i on each
// weapon. Read-only towards the application: the 18a build is opened from its file in the project's test browser
// (phone, 390 x 844); nothing is written back.
// "Now" pictures are the sheet as it is. "After" pictures are drawn in that same page, in the sheet's own materials:
// the info window (populateInfoOverlay) with unit 17.7's armour window classes (ar177-win, ar177-field, ar177-choice),
// unit 17.5's own rows and buttons (OE175.button), and the weapon window the Weapons card's own i opens. The blue
// outline marks the place that changes.
//   sh run.sh cards.cjs <pictures folder>
const C = require('./common.cjs'); const {fs, path, chromium, settle, wait, tab, mode, open} = C;
const OUT = process.argv[2] || path.join(__dirname, 'pics');
fs.mkdirSync(OUT, {recursive: true});
const facts = {sha: C.sha, bytes: C.bytes, captured: new Date().toISOString(), shots: {}};
const RING = 'outline:3px solid #1d4fd6;outline-offset:2px;border-radius:6px';
// A picture of one or more elements. The sheet scrolls inside its carousel page, not the document, so a tall card is
// pictured in a phone window made tall for the picture (same width, 390), then the window goes back to 844.
async function shotPage(p, name, sels, pad) {
  pad = pad || 8;
  await p.setViewportSize({width: 390, height: 2400}); await settle(p);
  const box = await p.evaluate(([sels, pad]) => { const es = sels.map(s => document.querySelector(s)).filter(Boolean); if (!es.length) return null;
    es[0].scrollIntoView({block: 'start'}); const rs = es.map(e => e.getBoundingClientRect());
    const x = Math.max(0, Math.min(...rs.map(r => r.left)) - pad), y = Math.max(0, Math.min(...rs.map(r => r.top)) - pad);
    return {x, y, width: Math.min(innerWidth - x, Math.max(...rs.map(r => r.right)) + pad - x), height: Math.min(innerHeight - y, Math.max(...rs.map(r => r.bottom)) + pad - y)}; }, [sels, pad]);
  if (!box) throw new Error('no elements ' + sels.join(' '));
  await settle(p); await p.screenshot({path: path.join(OUT, name + '.png'), clip: box}); facts.shots[name] = {sels, box};
  await p.setViewportSize({width: 390, height: 844}); await settle(p);
}
async function view(p, name) { await settle(p); await p.screenshot({path: path.join(OUT, name + '.png')}); facts.shots[name] = {viewport: true}; }
async function hideFloating(p, on) {
  await p.evaluate(on => { document.querySelectorAll('body *').forEach(e => { if (e.closest('dialog') || e.closest('#stanceInfoOverlay') || e.closest('#appConfirmOverlay')) return; const cs = getComputedStyle(e);
    if (on && (cs.position === 'fixed' || cs.position === 'sticky') && !e.dataset.mockHidden) { e.dataset.mockHidden = '1'; e.style.visibility = 'hidden'; }
    if (!on && e.dataset.mockHidden) { delete e.dataset.mockHidden; e.style.visibility = ''; } }); }, on);
}
const confirmIf = async p => { await wait(300); const ok = p.locator('#appConfirmOk'); if (await ok.isVisible().catch(() => false)) { await ok.click(); await wait(300); } };
const pick = async (p, id, label) => { const v = await p.evaluate(([id, label]) => { const s = document.getElementById(id); const o = [...s.options].find(o => o.textContent.trim() === label || o.value === label); return o ? o.value : null; }, [id, label]); if (v === null) throw new Error('no option ' + label + ' in ' + id); await p.selectOption('#' + id, v); await wait(300); };
const closeWin = p => p.evaluate(() => { if (typeof window.__L5R_TEST__.closeStanceInfo === 'function') window.__L5R_TEST__.closeStanceInfo(); else document.getElementById('stanceInfoOverlay').style.display = 'none'; });
const unring = p => p.evaluate(() => document.querySelectorAll('[data-mock-ring]').forEach(e => { e.style.outline = ''; delete e.dataset.mockRing; }));
const ring = (p, sels) => p.evaluate(([sels, ring]) => sels.forEach(s => { const e = document.querySelector(s); if (e) { e.style.cssText += ';' + ring; e.dataset.mockRing = '1'; } }), [sels, RING]);

async function sheet(b) {
  const {c, p} = await open(b, true, null);
  await p.evaluate(() => { const v = document.getElementById('cl11View'); if (v && getComputedStyle(v).display !== 'none' && window.__L5R_TEST__.CL11.close) window.__L5R_TEST__.CL11.close(); });
  await mode(p, 'management'); await tab(p, 'Clan & School');
  await pick(p, 'cfs_clan', 'Crane'); await pick(p, 'cfs_family', 'Kakita'); await p.click('#cfs_applyFamily'); await confirmIf(p);
  await pick(p, 'cfs_school', 'Kakita Bushi'); await p.click('#cfs_applySchool'); await confirmIf(p);
  await p.evaluate(() => { const e = document.getElementById('f_name'); e.value = 'Kakita Aiko'; e.dispatchEvent(new Event('input', {bubbles: true})); window.__L5R_TEST__.recalcAll(); });
  await tab(p, 'Equipment');
  // Kakita Aiko as 18a leaves her (Katana, Wakizashi, Light Armor), with the outfit's weapon chosen (Naginata) and the
  // Katana in her main hand.
  facts.start = await p.evaluate(async () => { const T = window.__L5R_TEST__;
    const s = document.getElementById('weaponQuickAdd'); s.value = 'Naginata'; s.dispatchEvent(new Event('change', {bubbles: true}));
    const kat = [...document.querySelectorAll('#weaponsBody tr')].find(t => t.querySelector('.wp-name').value === 'Katana'); if (kat) T.OE175.equip(kat);
    T.recalcAll(); await new Promise(r => setTimeout(r, 300)); T.OE175.render();
    return [...document.querySelectorAll('#weaponsBody tr')].map(t => [t.querySelector('.wp-name').value, t.dataset.oe175]); });
  // The weapon list as the quick add groups it (Skill, then each weapon's dice and size), for the window's list.
  facts.groups = await p.evaluate(() => [...document.querySelectorAll('#weaponQuickAdd optgroup')].map(g => ({skill: g.label, weapons: [...g.querySelectorAll('option')].map(o => o.textContent.trim())})));
  facts.cards = await p.evaluate(() => [...document.querySelectorAll('.car-page[data-tab-label="Equipment"]:not([data-clone]) .oe175-card, .car-page[data-tab-label="Equipment"]:not([data-clone]) #weaponsDetails')].map(e => e.id));
  await hideFloating(p, true);

  // ---- Card 1: one weapons list ----
  // Now: Equipment as it opens today, the Weapons card closed under Armour you own (unit 17.5 closes it).
  await ring(p, ['#weaponsDetails']);
  await shotPage(p, 'n1-equipment', ['#oe175Owned', '#ar177Armour', '#weaponsDetails'], 6);
  await unring(p);
  // After: the card off the screen; its i (Attack & Damage formula) beside the Weapons you own heading.
  await p.evaluate(() => { const card = document.getElementById('weaponsDetails'); card.dataset.mockGone = '1'; card.style.display = 'none';
    const head = document.querySelector('#oe175Owned .oe175-head'); const i = document.getElementById('combatAttackInfoBtn').cloneNode(true); i.id = 'mockFormulaI';
    head.style.display = 'flex'; head.style.alignItems = 'center'; head.style.justifyContent = 'space-between'; head.appendChild(i); });
  await ring(p, ['#oe175Owned']);
  await shotPage(p, 'a1-equipment', ['#oe175Owned', '#ar177Armour'], 6);
  await unring(p);
  const formulaI = on => p.evaluate(on => { const i = document.getElementById('mockFormulaI'); if (i) i.style.display = on ? '' : 'none'; }, on);
  await formulaI(false);

  // ---- Card 2: + Add Weapon opens a window ----
  await p.evaluate(() => { const card = document.getElementById('weaponsDetails'); card.style.display = ''; });
  await p.evaluate(() => window.__L5R_TEST__.OE175.addWeapon()); await wait(700);
  await ring(p, ['#weaponQuickAdd']);
  await view(p, 'n2-add-now');
  await unring(p);
  await p.evaluate(() => { const card = document.getElementById('weaponsDetails'); card.open = false; card.style.display = 'none'; document.getElementById('oe175Owned').scrollIntoView({block: 'start'}); });
  const drawAdd = (skill, search) => p.evaluate(([groups, skill, search]) => {
    const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
    const T = window.__L5R_TEST__;
    (T.populateInfoOverlay || window.populateInfoOverlay)('Add weapon', 'Weapons you own', 'Choose a weapon to add it to Weapons you own. It starts owned, not equipped.');
    const body = document.getElementById('stanceInfoBody'); const box = el('div', 'ar177-win'); box.id = 'mockAddWin';
    const row = (label, input) => { const r = el('label', 'ar177-field'); r.appendChild(el('span', '', label)); r.appendChild(input); box.appendChild(r); return input; };
    const q = row('Search', el('input')); q.type = 'search'; q.placeholder = 'Weapon name'; q.value = search;
    const s = row('Skill', el('select')); ['All Skills'].concat(groups.map(g => g.skill)).forEach(t => { const o = el('option', '', t); s.appendChild(o); }); s.value = skill;
    const list = el('div'); list.style.cssText = 'display:flex;flex-direction:column;gap:6px;margin-top:4px';
    groups.filter(g => skill === 'All Skills' || g.skill === skill).forEach(g => g.weapons.forEach(w => {
      const m = /^(.*) \((.*), (Small|Medium|Large)\)$/.exec(w); const name = m ? m[1] : w;
      if (search && !name.toLowerCase().includes(search.toLowerCase())) return;
      const b = el('button', 'ghost ar177-choice', name); b.type = 'button'; b.appendChild(el('small', '', [g.skill, m ? m[3] : '', m ? m[2] : ''].filter(Boolean).join(' · '))); list.appendChild(b); }));
    const other = el('button', 'ghost ar177-choice', 'Something else…'); other.type = 'button'; other.appendChild(el('small', '', 'A weapon of your own: you give its Skill, dice and size'));
    list.appendChild(other); box.appendChild(list); body.prepend(box);
    return list.children.length; }, [facts.groups, skill, search]);
  facts.kenjutsuCount = await drawAdd('Kenjutsu', '');
  await view(p, 'a2-add-window');
  await closeWin(p);
  facts.searchCount = await drawAdd('All Skills', 'yari');
  await view(p, 'a2-add-search');
  await closeWin(p);

  // ---- Card 3: Something else, a weapon of your own ----
  // Now: today a weapon of your own is a blank row in the Weapons card, typed in.
  facts.custom = await p.evaluate(async () => { const card = document.getElementById('weaponsDetails'); card.style.display = ''; card.open = true;
    document.getElementById('addWeapon').click(); await new Promise(r => setTimeout(r, 200));
    const tr = [...document.querySelectorAll('#weaponsBody tr')].pop(); tr.id = 'mockCustomRow';
    const set = (sel, v, ev) => { const e = tr.querySelector(sel); e.value = v; e.dispatchEvent(new Event(ev || 'input', {bubbles: true})); };
    set('.wp-name', 'Grandfather’s blade', 'change'); set('.wp-skill', 'Kenjutsu', 'change'); set('.wp-roll', '6k3'); set('.wp-dmg', '5k2'); set('.wp-size', 'Medium', 'change'); set('.wp-notes', 'Heirloom, from the Kakita forge', 'change');
    await new Promise(r => setTimeout(r, 300)); tr.scrollIntoView({block: 'center'});
    return tr.textContent.replace(/\s+/g, ' ').trim().slice(0, 200); });
  await ring(p, ['#mockCustomRow']);
  await shotPage(p, 'n3-custom-row', ['#mockCustomRow'], 6);
  await unring(p);
  await p.evaluate(() => { const tr = document.getElementById('mockCustomRow'); tr.remove(); window.__L5R_TEST__.recalcAll(); const card = document.getElementById('weaponsDetails'); card.open = false; card.style.display = 'none'; document.getElementById('oe175Owned').scrollIntoView({block: 'start'}); });
  // After: Something else… opens the same window's form, as Add armour's Other does.
  const drawForm = (title, sub, text, v, withRemove, autoTip) => p.evaluate(([title, sub, text, v, withRemove, autoTip, skills]) => {
    const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
    const T = window.__L5R_TEST__;
    (T.populateInfoOverlay || window.populateInfoOverlay)(title, sub, text);
    const body = document.getElementById('stanceInfoBody'); const box = el('div', 'ar177-win'); box.id = 'mockFormWin';
    const row = (label, input) => { const r = el('label', 'ar177-field'); r.appendChild(el('span', '', label)); r.appendChild(input); box.appendChild(r); return input; };
    const t = (label, val, ph) => { const i = row(label, el('input')); i.type = 'text'; i.value = val; if (ph) i.placeholder = ph; return i; };
    t('Name', v.name);
    const s = row('Skill', el('select')); skills.forEach(k => s.appendChild(el('option', '', k))); s.value = v.skill;
    t('Attack', v.attack, autoTip ? v.attackAuto : ''); t('Damage', v.damage, autoTip ? v.damageAuto : '');
    const z = row('Size', el('select')); ['Small', 'Medium', 'Large'].forEach(k => z.appendChild(el('option', '', k))); z.value = v.size;
    t('Notes', v.notes);
    const acts = el('div', 'ar177-acts'); const ok = el('button', 'ghost ar177-save', 'Save'); ok.type = 'button'; acts.appendChild(ok);
    if (withRemove) { const rm = el('button', 'ghost ar177-remove', 'Remove'); rm.type = 'button'; acts.appendChild(rm); }
    box.appendChild(acts); body.prepend(box); return true; }, [title, sub, text, v, withRemove, autoTip, facts.groups.map(g => g.skill)]);
  await drawForm('Add weapon', 'A weapon of your own', 'A weapon of your own rolls the Attack and Damage you give it, as today.',
    {name: 'Grandfather’s blade', skill: 'Kenjutsu', attack: '6k3', damage: '5k2', size: 'Medium', notes: 'Heirloom, from the Kakita forge'}, false, false);
  await view(p, 'a3-own-form');
  await closeWin(p);

  // ---- Card 4: the i on each weapon ----
  await ring(p, ['#oe175Owned .oe175-list']);
  await shotPage(p, 'n4-owned', ['#oe175Owned'], 6);
  await unring(p);
  await formulaI(true);
  await p.evaluate(() => { document.querySelectorAll('#oe175Owned .oe175-own').forEach(row => { const nm = row.querySelector('.oe175-nm'); const i = document.getElementById('combatAttackInfoBtn').cloneNode(true);
    i.removeAttribute('id'); i.classList.add('mockRowI'); i.style.marginLeft = '6px'; i.style.verticalAlign = 'middle'; nm.insertBefore(i, nm.childNodes[1] || null); }); });
  await ring(p, ['#oe175Owned .oe175-list']);
  await shotPage(p, 'a4-owned-i', ['#oe175Owned'], 6);
  await unring(p);
  // What the i opens: the window the Weapons card's own i opens today (the sheet's showWeaponInfoModal).
  await p.evaluate(() => { const card = document.getElementById('weaponsDetails'); card.style.display = ''; card.open = true;
    const tr = [...document.querySelectorAll('#weaponsBody tr')].find(t => t.querySelector('.wp-name').value === 'Katana'); tr.id = 'mockKatanaRow'; });
  await p.locator('#mockKatanaRow .wp-info-btn').click(); await wait(500);
  await p.evaluate(() => { const card = document.getElementById('weaponsDetails'); card.open = false; card.style.display = 'none'; });
  facts.info = await p.evaluate(() => { const m = document.getElementById('appConfirmOverlay'); return m && getComputedStyle(m).display !== 'none' ? m.textContent.replace(/\s+/g, ' ').trim().slice(0, 400) : null; });
  await view(p, 'a4-i-window');
  await p.evaluate(() => { const ok = document.getElementById('appConfirmOk'); if (ok) ok.click(); });
  await wait(300);

  // ---- Card 5: Edit ----
  await p.evaluate(() => { const card = document.getElementById('weaponsDetails'); card.style.display = ''; card.open = true;
    const tr = [...document.querySelectorAll('#weaponsBody tr')].find(t => t.querySelector('.wp-name').value === 'Katana'); tr.id = 'mockKatanaRow'; tr.scrollIntoView({block: 'center'}); });
  facts.katana = await p.evaluate(() => { const tr = document.getElementById('mockKatanaRow'); const v = s => { const e = tr.querySelector(s); return e ? (e.value || e.placeholder || '') : ''; };
    return {skill: v('.wp-skill'), roll: v('.wp-roll'), dmg: v('.wp-dmg'), size: v('.wp-size'), notes: v('.wp-notes')}; });
  await ring(p, ['#mockKatanaRow']);
  await shotPage(p, 'n5-row', ['#mockKatanaRow'], 6);
  await unring(p);
  await p.evaluate(() => { const card = document.getElementById('weaponsDetails'); card.open = false; card.style.display = 'none'; });
  // After: the row's buttons on a line under the name, as Armour you own's rows (Edit, Equip or Unequip, Remove).
  await p.evaluate(() => { document.querySelectorAll('#oe175Owned .oe175-own').forEach(row => { const btns = [...row.querySelectorAll(':scope > button')];
    const line = document.createElement('div'); line.className = 'ar177-btns'; const T = window.__L5R_TEST__;
    const name = row.querySelector('.oe175-nm').firstChild.textContent;
    line.appendChild(T.OE175.button('Edit', () => {}, 'Edit ' + name)); btns.forEach(b => line.appendChild(b)); row.appendChild(line); row.classList.add('ar177-own'); }); });
  await ring(p, ['#oe175Owned .oe175-list']);
  await shotPage(p, 'a5-owned-edit', ['#oe175Owned'], 6);
  await unring(p);
  facts.rowAfter = await p.evaluate(() => [...document.querySelectorAll('#oe175Owned .oe175-own')].map(r => r.textContent.replace(/\s+/g, ' ').trim()));
  await drawForm('Edit weapon', 'Katana', 'Attack and Damage left empty are worked out by the sheet, as today; a number you type is used instead.',
    {name: 'Katana', skill: facts.katana.skill || 'Kenjutsu', attack: '', damage: '', attackAuto: facts.katana.roll, damageAuto: facts.katana.dmg, size: facts.katana.size || 'Medium', notes: facts.katana.notes}, true, true);
  await view(p, 'a5-edit-window');
  await closeWin(p);
  facts.sheetErrors = p.errors; facts.dialogs = p.dialogs;
  await c.close();
}

(async () => {
  const b = await chromium.launch();
  try { await sheet(b); } catch (e) { facts.sheetFailure = String(e && e.stack || e); }
  await b.close();
  fs.writeFileSync(path.join(__dirname, 'cards.json'), JSON.stringify(facts, null, 1) + '\n');
  console.log(JSON.stringify({sheetFailure: facts.sheetFailure, shots: Object.keys(facts.shots), start: facts.start, cards: facts.cards, kenjutsu: facts.kenjutsuCount, search: facts.searchCount,
    custom: facts.custom, katana: facts.katana, info: facts.info, rowAfter: facts.rowAfter, errors: facts.sheetErrors, dialogs: facts.dialogs}, null, 0).slice(0, 3000));
})();
