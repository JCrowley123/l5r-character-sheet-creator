'use strict';
// Step 3.5 round 3 (one card): the weapon's information without an i on every row. The owner's answer to round 2's
// card 4 (18 December 2026): "the i beside each name looks a bit cluttered when you have multiple weapons ... is there an
// alternative?". Round 2's cards.cjs cut to its set-up, card 1's After (the one list, the formula i on its heading) and
// its form helper; then this card. Read-only towards the application: the 18a build opened in the test browser.
//   sh run.sh cards.cjs <pictures folder>
const C = require('./common.cjs'); const {fs, path, chromium, settle, wait, tab, mode, open} = C;
const OUT = process.argv[2] || path.join(__dirname, 'pics');
fs.mkdirSync(OUT, {recursive: true});
const facts = {sha: C.sha, bytes: C.bytes, captured: new Date().toISOString(), shots: {}};
const RING = 'outline:3px solid #1d4fd6;outline-offset:2px;border-radius:6px';
// A picture of one or more elements. The sheet scrolls inside its carousel page, not the document, so a tall card is
// pictured in a phone window made tall for the picture (same width, 390), then the window goes back to 844.
async function shotPage(p, name, sels, pad, width) {
  pad = pad || 8; width = width || 390;
  await p.setViewportSize({width, height: 2600}); await settle(p);
  const box = await p.evaluate(([sels, pad]) => { const es = sels.map(s => document.querySelector(s)).filter(Boolean); if (!es.length) return null;
    es[0].scrollIntoView({block: 'start'}); const rs = es.map(e => e.getBoundingClientRect());
    const x = Math.max(0, Math.min(...rs.map(r => r.left)) - pad), y = Math.max(0, Math.min(...rs.map(r => r.top)) - pad);
    return {x, y, width: Math.min(innerWidth - x, Math.max(...rs.map(r => r.right)) + pad - x), height: Math.min(innerHeight - y, Math.max(...rs.map(r => r.bottom)) + pad - y)}; }, [sels, pad]);
  if (!box) throw new Error('no elements ' + sels.join(' '));
  await settle(p); await p.screenshot({path: path.join(OUT, name + '.png'), clip: box}); facts.shots[name] = {sels, box, width};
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

  // ---- Round 3: the weapon's information without an i on every row ----
  // Each weapon's own window text (appAlert's plain text, pre-line) and the formula i's window, for options B to D.
  facts.windows = {};
  for (const nm of ['Katana', 'Wakizashi', 'Naginata']) {
    await p.evaluate(nm => { const card = document.getElementById('weaponsDetails'); card.style.display = ''; card.open = true;
      document.querySelectorAll('#mockInfoRow').forEach(e => e.removeAttribute('id'));
      const tr = [...document.querySelectorAll('#weaponsBody tr')].find(t => t.querySelector('.wp-name').value === nm); tr.id = 'mockInfoRow'; }, nm);
    await p.locator('#mockInfoRow .wp-info-btn').click(); await wait(400);
    facts.windows[nm] = await p.evaluate(() => document.getElementById('appConfirmMsg').textContent);
    await p.evaluate(() => { const ok = document.getElementById('appConfirmOk'); if (ok) ok.click(); document.getElementById('mockInfoRow').removeAttribute('id');
      const card = document.getElementById('weaponsDetails'); card.open = false; card.style.display = 'none'; }); await wait(300);
  }
  await p.evaluate(() => document.getElementById('combatAttackInfoBtn').click()); await wait(400);
  facts.formulaWindow = await p.evaluate(() => { const o = document.getElementById('stanceInfoOverlay'); const a = document.getElementById('appConfirmOverlay');
    const vis = e => e && getComputedStyle(e).display !== 'none'; return {stance: vis(o) ? o.innerText : null, confirm: vis(a) ? a.innerText : null}; });
  await closeWin(p); await p.evaluate(() => { const ok = document.getElementById('appConfirmOk'); if (ok && getComputedStyle(document.getElementById('appConfirmOverlay')).display !== 'none') ok.click(); }); await wait(300);
  facts.subline = await p.evaluate(() => { const row = document.querySelector('#oe175Owned .oe175-own'); const e = [...row.querySelectorAll('*')].find(e => e.children.length === 0 && e.textContent.includes('·'));
    return e ? {tag: e.tagName, cls: e.className, text: e.textContent} : null; });
  facts.formula = facts.formulaWindow.stance.split('\n').slice(3).join(' ').trim();
  // A weapon's own rule: what its window says after the Damage working (the Katana's Void, the Wakizashi's throw).
  const own = nm => { const paras = facts.windows[nm].split(/\n\s*\n/); const d = paras.findIndex(x => x.startsWith('DAMAGE ROLL')); return paras.slice(d + 1).map(x => x.trim()).filter(Boolean); };
  facts.ownRules = Object.fromEntries(Object.keys(facts.windows).map(nm => [nm, own(nm)]));
  // The heading window (card 1 moved the formula i onto the Weapons you own heading), drawn with the sheet's info window.
  const headWin = (sub, items) => p.evaluate(([sub, text, items]) => { const T = window.__L5R_TEST__; (T.populateInfoOverlay || window.populateInfoOverlay)('Attack & Damage', sub, text);
    const body = document.getElementById('stanceInfoBody'); items.forEach(([h, txt]) => { const hd = document.createElement('p'); hd.style.cssText = 'margin:14px 0 2px;font-weight:600';
      hd.textContent = h; const tx = document.createElement('p'); tx.style.cssText = 'margin:0;white-space:pre-line'; tx.textContent = txt; body.appendChild(hd); body.appendChild(tx); }); }, [sub, facts.formula, items]);
  const rowsWithEdit = async () => p.evaluate(() => document.querySelectorAll('#oe175Owned .oe175-own').forEach(row => { if (row.querySelector('.ar177-btns')) return;
    const btns = [...row.querySelectorAll(':scope > button')]; const line = document.createElement('div'); line.className = 'ar177-btns'; const T = window.__L5R_TEST__;
    const name = row.querySelector('.oe175-nm').firstChild.textContent; line.appendChild(T.OE175.button('Edit', () => {}, 'Edit ' + name)); btns.forEach(b => line.appendChild(b)); row.appendChild(line); row.classList.add('ar177-own'); }));
  await formulaI(true);
  // Rows as round 2 agreed them: Edit, Equip or Unequip and Remove on a line under the name (card 5).
  await rowsWithEdit();
  facts.rows = await p.evaluate(() => [...document.querySelectorAll('#weaponsBody tr')].map(tr => { const v = s => { const e = tr.querySelector(s); return e ? (e.value || e.placeholder || '') : ''; };
    return {name: v('.wp-name'), skill: v('.wp-skill'), roll: v('.wp-roll'), dmg: v('.wp-dmg'), size: v('.wp-size')}; }));
  const list = ['#oe175Owned .oe175-list'];
  if (process.env.LONGPROBE) {
    // Every weapon in the quick-add list, added, read as the table works it out, its window read, then removed.
    const names = facts.groups.flatMap(g => g.weapons.map(w => w.replace(/ \(.*$/, '')));
    facts.all = [];
    for (const nm of names) {
      const r = await p.evaluate(async nm => { const T = window.__L5R_TEST__; const before = document.querySelectorAll('#weaponsBody tr').length;
        const s = document.getElementById('weaponQuickAdd'); const o = [...s.options].find(o => o.textContent.trim().startsWith(nm + ' (') || o.value === nm); if (!o) return {nm, missing: true};
        s.value = o.value; s.dispatchEvent(new Event('change', {bubbles: true})); T.recalcAll(); await new Promise(r => setTimeout(r, 120));
        const rows = [...document.querySelectorAll('#weaponsBody tr')]; if (rows.length === before) return {nm, notAdded: true};
        const tr = rows[rows.length - 1]; tr.id = 'mockProbeRow'; const v = q => { const e = tr.querySelector(q); return e ? (e.value || e.placeholder || '') : ''; };
        return {nm, name: v('.wp-name'), skill: v('.wp-skill'), roll: v('.wp-roll'), dmg: v('.wp-dmg'), size: v('.wp-size')}; }, nm);
      if (!r.missing && !r.notAdded) {
        await p.evaluate(() => { const c = document.getElementById('weaponsDetails'); c.style.display = ''; c.open = true; });
        await p.locator('#mockProbeRow .wp-info-btn').click(); await wait(150);
        r.window = await p.evaluate(() => document.getElementById('appConfirmMsg').textContent);
        await p.evaluate(() => { const ok = document.getElementById('appConfirmOk'); if (ok) ok.click(); const tr = document.getElementById('mockProbeRow');
          const rm = tr.querySelector('.wp-remove, button[title*="Remove"], .row-remove, button.del'); if (rm) rm.click(); else tr.remove(); window.__L5R_TEST__.recalcAll(); }); await wait(150);
        await p.evaluate(() => { const ok = document.getElementById('appConfirmOk'); const ov = document.getElementById('appConfirmOverlay'); if (ok && ov && getComputedStyle(ov).display !== 'none') ok.click(); const tr = document.getElementById('mockProbeRow'); if (tr) tr.remove(); window.__L5R_TEST__.recalcAll(); });
      }
      facts.all.push(r);
    }
    facts.rowsAfter = await p.evaluate(() => document.querySelectorAll('#weaponsBody tr').length);
    fs.writeFileSync(path.join(__dirname, 'probe-long.json'), JSON.stringify(facts, null, 1)); process.exit(0);
  }
  // Now: round 2's card 4, an i beside each weapon.
  await p.evaluate(() => document.querySelectorAll('#oe175Owned .oe175-own').forEach(row => { const nm = row.querySelector('.oe175-nm'); const i = document.getElementById('combatAttackInfoBtn').cloneNode(true);
    i.removeAttribute('id'); i.classList.add('mockRowI'); i.style.marginLeft = '6px'; i.style.verticalAlign = 'middle'; nm.insertBefore(i, nm.childNodes[1] || null); }));
  await ring(p, list); await shotPage(p, 'now-row-i', ['#oe175Owned'], 6); await unring(p);
  await p.evaluate(() => document.querySelectorAll('.mockRowI').forEach(e => e.remove()));
  // A: tap the weapon's name (no i; a dotted underline says it can be tapped); it opens the weapon's window as today.
  await p.evaluate(() => document.querySelectorAll('#oe175Owned .oe175-nm').forEach(nm => { const t = nm.firstChild; const s = document.createElement('span'); s.className = 'mockNameLink';
    s.textContent = t.textContent; s.style.cssText = 'text-decoration:underline dotted;text-underline-offset:3px;cursor:pointer'; nm.replaceChild(s, t); }));
  await ring(p, list); await shotPage(p, 'a-name', ['#oe175Owned'], 6); await unring(p);
  await p.evaluate(() => document.querySelectorAll('.mockNameLink').forEach(s => s.replaceWith(document.createTextNode(s.textContent))));
  await p.evaluate(() => { const card = document.getElementById('weaponsDetails'); card.style.display = ''; card.open = true;
    const tr = [...document.querySelectorAll('#weaponsBody tr')].find(t => t.querySelector('.wp-name').value === 'Katana'); tr.id = 'mockKatanaRow'; });
  await p.locator('#mockKatanaRow .wp-info-btn').click(); await wait(500);
  await p.evaluate(() => { const card = document.getElementById('weaponsDetails'); card.open = false; card.style.display = 'none'; });
  await view(p, 'a-window');
  await p.evaluate(() => { const ok = document.getElementById('appConfirmOk'); if (ok) ok.click(); }); await wait(300);
  // B: Attack and Damage on the row's own second line; the heading's one i also gives each weapon's own rule.
  facts.bLines = await p.evaluate(rows => [...document.querySelectorAll('#oe175Owned .oe175-own')].map(row => { const name = row.querySelector('.oe175-nm').firstChild.textContent.trim();
    const r = rows.find(x => x.name === name); const sm = [...row.querySelectorAll('small')].find(e => e.textContent.includes('\u00b7')); if (!r || !sm) return null;
    sm.dataset.mockWas = sm.textContent; sm.textContent = [r.skill, 'Attack ' + r.roll, 'Damage ' + r.dmg, r.size].join(' \u00b7 '); return sm.textContent; }), facts.rows);
  await ring(p, list); await shotPage(p, 'b-facts', ['#oe175Owned'], 6); await unring(p);
  await headWin('Weapons you own', Object.entries(facts.ownRules).filter(([, r]) => r.length).map(([nm, r]) => [nm, r.join('\n')]));
  await view(p, 'b-window'); await closeWin(p);
  await p.evaluate(() => document.querySelectorAll('small[data-mock-was]').forEach(e => { e.textContent = e.dataset.mockWas; delete e.dataset.mockWas; }));
  // C: no i; the weapon's window sits at the top of its Edit window (Edit is not locked in Play: the Equipment rows are not registered with Phase 12's Play mode).
  await ring(p, ['#oe175Owned .ar177-btns']); await shotPage(p, 'c-rows', ['#oe175Owned'], 6); await unring(p);
  const k = facts.rows.find(r => r.name === 'Katana') || {};
  await drawForm('Edit weapon', 'Katana', facts.windows.Katana, {name: 'Katana', skill: k.skill || 'Kenjutsu', attack: '', damage: '', attackAuto: k.roll, damageAuto: k.dmg, size: k.size || 'Medium', notes: ''}, true, true);
  await p.evaluate(() => { const body = document.getElementById('stanceInfoBody'); const f = document.getElementById('mockFormWin'); if (body && f) { body.appendChild(f);
    [...body.children].filter(e => e !== f).forEach(e => { e.style.whiteSpace = 'pre-line'; }); } });
  await view(p, 'c-edit-window'); await closeWin(p);
  // D: rows as round 2 left them; the heading's one i gives every weapon's whole window.
  await ring(p, ['#mockFormulaI']); await shotPage(p, 'd-heading', ['#oe175Owned'], 6); await unring(p);
  await headWin('Weapons you own', Object.entries(facts.windows).map(([nm, w]) => [nm, w.split('\n').slice(1).join('\n').trim()]));
  await view(p, 'd-window'); await closeWin(p);
  delete facts.formulaWindow;

  // ---- B with longer, more complex weapons (the owner's question, 18 December) ----
  // Five weapons from the sheet's own list chosen by measurement (probe-long.json: the longest lines are Heavy and Chain
  // Weapons; the Lance has the longest rule; the Blowgun has no damage dice; a bow carries an arrow and a range), plus a
  // weapon of your own with a long name, and the Wakizashi equipped as well as the Katana.
  facts.longAdded = await p.evaluate(async names => { const T = window.__L5R_TEST__; const s = document.getElementById('weaponQuickAdd'); const got = [];
    for (const nm of names) { const o = [...s.options].find(o => o.textContent.trim().startsWith(nm + ' (')); if (!o) continue; s.value = o.value; s.dispatchEvent(new Event('change', {bubbles: true})); got.push(nm); await new Promise(r => setTimeout(r, 120)); }
    const card = document.getElementById('weaponsDetails'); card.style.display = ''; card.open = true;
    document.getElementById('addWeapon').click(); await new Promise(r => setTimeout(r, 200));
    const tr = [...document.querySelectorAll('#weaponsBody tr')].pop();
    const set = (sel, v, ev) => { const e = tr.querySelector(sel); e.value = v; e.dispatchEvent(new Event(ev || 'input', {bubbles: true})); };
    set('.wp-name', 'Grandfather’s no-dachi of the Kakita forge', 'change'); set('.wp-skill', 'Kenjutsu', 'change'); set('.wp-roll', '6k3'); set('.wp-dmg', '5k2'); set('.wp-size', 'Large', 'change'); set('.wp-notes', 'Heirloom', 'change');
    card.open = false; card.style.display = 'none';
    const wak = [...document.querySelectorAll('#weaponsBody tr')].find(t => t.querySelector('.wp-name').value === 'Wakizashi'); if (wak) T.OE175.equip(wak);
    T.recalcAll(); await new Promise(r => setTimeout(r, 300)); T.OE175.render(); return got; }, ['Yumi', 'Kusarigama', 'Masakari', 'Blowgun', 'Lance']);
  await confirmIf(p);
  await p.evaluate(() => window.__L5R_TEST__.OE175.render());
  await rowsWithEdit();
  // Each row as the sheet works it out: its window (Attack and Damage headings, range, the arrow it is loaded with, its
  // own rule); a weapon of your own has no window figures, so its typed boxes.
  facts.long = [];
  const n = await p.evaluate(() => document.querySelectorAll('#weaponsBody tr').length);
  for (let i = 0; i < n; i++) {
    const row = await p.evaluate(i => { const tr = document.querySelectorAll('#weaponsBody tr')[i]; document.querySelectorAll('#mockInfoRow').forEach(e => e.removeAttribute('id')); tr.id = 'mockInfoRow';
      const v = q => { const e = tr.querySelector(q); return e ? (e.value || '') : ''; }; return {name: v('.wp-name'), skill: v('.wp-skill'), roll: v('.wp-roll'), dmg: v('.wp-dmg'), size: v('.wp-size')}; }, i);
    await p.evaluate(() => { const c = document.getElementById('weaponsDetails'); c.style.display = ''; c.open = true; });
    await p.locator('#mockInfoRow .wp-info-btn').click(); await wait(250);
    const w = await p.evaluate(() => document.getElementById('appConfirmMsg').textContent);
    await p.evaluate(() => { const ok = document.getElementById('appConfirmOk'); if (ok) ok.click(); const c = document.getElementById('weaponsDetails'); c.open = false; c.style.display = 'none'; }); await wait(200);
    const m = (re) => { const x = w.match(re); return x ? x[1].trim() : ''; };
    const paras = w.split(/\n\s*\n/).map(x => x.trim()); const d = paras.findIndex(x => x.startsWith('DAMAGE ROLL'));
    row.attack = m(/ATTACK ROLL — (\S+)/) || row.roll; const dm = m(/DAMAGE ROLL — (\S+)/);
    row.damage = dm === '—' ? 'flat' : (dm || row.dmg); row.arrow = m(/Loaded with: ([^—\n]+?) —/); row.range = m(/Range: ([^\n]+)/);
    row.rules = d >= 0 ? paras.slice(d + 1).filter(Boolean) : []; row.linked = d >= 0; facts.long.push(row);
  }
  // The lines B draws; a no-break space inside each fact, so a long line wraps between facts, never inside one.
  const NB = ' ', fact = s => s.replace(/ /g, NB);
  const one = r => [r.skill, 'Attack ' + r.attack, 'Damage ' + r.damage + (r.arrow ? ' (' + r.arrow + ')' : ''), r.range ? 'Range ' + r.range : '', r.size].filter(Boolean).map(fact).join(' · ');
  const twoA = r => [r.skill, r.size, r.range ? 'Range ' + r.range : ''].filter(Boolean).map(fact).join(' · ');
  const twoB = r => ['Attack ' + r.attack, 'Damage ' + r.damage + (r.arrow ? ' (' + r.arrow + ')' : '')].map(fact).join(' · ');
  facts.longLines = facts.long.map(r => ({name: r.name, one: one(r).replace(/ /g, ' '), two: [twoA(r), twoB(r)].map(x => x.replace(/ /g, ' '))}));
  const draw = (mode) => p.evaluate(([mode, lines]) => { document.querySelectorAll('.mockLine2').forEach(e => e.remove());
    document.querySelectorAll('#oe175Owned .oe175-own').forEach(row => { const name = row.querySelector('.oe175-nm').firstChild.textContent.trim(); const L = lines.find(x => x.name === name);
      const sm = [...row.querySelectorAll('small')].find(e => e.textContent.includes('·') || e.dataset.mockWas !== undefined); if (!L || !sm) return;
      if (sm.dataset.mockWas === undefined) sm.dataset.mockWas = sm.textContent;
      if (mode === 'one') sm.textContent = L.one; else { sm.textContent = L.twoA; const b = sm.cloneNode(false); b.className = 'mockLine2'; b.removeAttribute('data-mock-was'); b.textContent = L.twoB; b.style.display = 'block'; sm.style.display = 'block'; sm.after(b); } }); },
    [mode, facts.long.map(r => ({name: r.name, one: one(r), twoA: twoA(r), twoB: twoB(r)}))]);
  for (const [mode, w] of [['one', 390], ['one', 360], ['two', 390], ['two', 360]]) {
    await draw(mode); await shotPage(p, `bl-${mode}-${w}`, ['#oe175Owned'], 6, w);
  }
  facts.longRows = await p.evaluate(() => [...document.querySelectorAll('#oe175Owned .oe175-own')].map(r => r.textContent.replace(/\s+/g, ' ').trim()));
  await headWin('Weapons you own', facts.long.filter(r => r.rules.length).map(r => [r.name, r.rules.join('\n')]));
  await view(p, 'bl-window');
  facts.longWindowHeight = await p.evaluate(() => { const b = document.getElementById('stanceInfoBody'); return b ? {scroll: b.scrollHeight, client: b.clientHeight} : null; });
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
