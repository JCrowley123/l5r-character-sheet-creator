'use strict';
// Phase 17 (Part H), the Combat tab, release 17a: the checks of units 17.1-17.10, one section per unit. Each unit's own
// harness (<unit>/qa/*-harness.cjs) runs its section and pins its check ids (<unit>/qa/expected-checks.json).
//   node <unit harness> [sheet.html]     default: the Phase 0 build
// Opens the sheet from disk with the step 3 board's Mirumoto Kenji (mirumoto.json: Katana, Wakizashi, Yumi, Light Armor)
// or the dense test character (Release 15a A03's Kuni Shugenja, Blind, with spells) through the sheet's own Import;
// phone 390 x 844 and laptop 1440 x 1000. Read only: writes nothing to the tree. Checks wait for the thing itself.
// Where a check reads another Phase 17 unit's work, it asks the seam whether that unit is in the build and expects
// accordingly, so each unit's checks pass with the later units removed (the chain's stages).
const L = require('./lib.cjs');
const {fs, chromium, settle, wait, tab, mode, open} = L;

const has = (p, tag) => p.evaluate(t => !!(window.__L5R_TEST__[t] && window.__L5R_TEST__[t].installed), tag);
const shown = (p, sel) => p.evaluate(s => { const e = document.querySelector(s); return !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden'; }, sel);
const rowsOf = (p, group) => p.evaluate(g => [...document.querySelectorAll('#ac171Actions .ac171-rows[data-group="' + g + '"] .ac171-row')].map(r => ({
  name: (r.querySelector('.ac171-nm') || {}).firstChild ? r.querySelector('.ac171-nm').firstChild.textContent.trim() : '',
  text: r.innerText.replace(/\s+/g, ' ').trim(), off: r.classList.contains('ac171-off'), cls: r.className,
  buttons: [...r.querySelectorAll('button')].map(b => ({l: (b.querySelector('span') || {}).textContent || '', v: (b.querySelector('b') || {}).textContent || '', dis: b.disabled}))})), group);
const overlayOn = (p, id) => p.evaluate(i => { const o = document.getElementById(i); return !!o && getComputedStyle(o).display !== 'none'; }, id);
const waitOverlay = (p, id) => p.waitForFunction(i => { const o = document.getElementById(i); return !!o && getComputedStyle(o).display !== 'none'; }, id, {timeout: 10000}).then(() => true, () => false);
const closeInfo = p => p.evaluate(() => { const o = document.getElementById('stanceInfoOverlay'); if (o) o.style.display = 'none'; });
const T = (p, fn, arg) => p.evaluate(fn, arg);
// Holds only the Katana when the hand units are in the build, so an attack opens without the "which hand" question.
const katanaOnly = p => T(p, () => { const S = window.__L5R_TEST__;
  if (S.OE175 && S.OE175.installed) S.OE175.rows().forEach(tr => { if (S.OE175.name(tr) !== 'Katana') S.OE175.unequip(tr); });
  else document.querySelectorAll('#weaponsBody tr').forEach(tr => { if (tr.querySelector('.wp-name').value !== 'Katana') tr.remove(); });
  if (typeof S.recalcAll === 'function') S.recalcAll(); });
const openAttack = async p => {
  await T(p, () => { const tr = [...document.querySelectorAll('#weaponsBody tr')].find(t => t.querySelector('.wp-name').value === 'Katana'); window.__L5R_TEST__.rollWeaponAttack(tr).catch(() => {}); });
  return waitOverlay(p, 'rollPreviewOverlay');
};
// The Actions card's top line: In a fight, the round, Next Round and Reset on one row (revision 1 of 17.1).
const topRow = p => T(p, () => { const r = ['#ac171Actions .ac171-turn .ac171-fight', '#combatRoundLabel', '#btnNextRound', '#btnResetRounds'].map(s => document.querySelector(s).getBoundingClientRect());
  const mid = r.map(x => x.top + x.height / 2);
  return {w: innerWidth, one: Math.max(...mid) - Math.min(...mid) < 6, h: Math.round(r[2].height), font: getComputedStyle(document.getElementById('btnNextRound')).fontSize,
    round: document.getElementById('combatRoundLabel').textContent}; });
const asRound10 = p => T(p, () => { const l = document.getElementById('combatRoundLabel'); l.dataset.p17was = l.textContent; l.textContent = 'Round 10'; });
const roundBack = p => T(p, () => { const l = document.getElementById('combatRoundLabel'); if (l.dataset.p17was) l.textContent = l.dataset.p17was; });
// The sheet's own confirm window (appConfirm): shown, its message, and an answer.
const confirmOn = p => T(p, () => { const o = document.getElementById('appConfirmOverlay'); return !!o && getComputedStyle(o).display !== 'none' ? document.getElementById('appConfirmMsg').textContent : ''; });
const rollGo = async p => { await p.click('#rollPreviewGo'); return waitOverlay(p, 'rollModalOverlay'); };
const closeRoll = p => T(p, () => { const x = document.getElementById('rollModalClose'); if (x) x.click(); });

const SECTIONS = {};

// ---------------- 17.1 — The Actions card ----------------
SECTIONS['17.1'] = async (b, sheet, check) => {
  for (const dev of ['phone', 'laptop']) {
    const D = dev.toUpperCase();
    const {c, p} = await open(b, dev === 'phone', sheet, 'mirumoto'); await mode(p, 'play'); await tab(p, 'Combat');
    check(`AC171-${D}-INSTALLED`, await has(p, 'AC171') && await T(p, () => document.body.classList.contains('ac171-on')));
    const place = await T(p, () => { const a = document.getElementById('ac171Actions'), at = document.getElementById('armorTnDetails');
      return {after: !!a && !!at && at.nextElementSibling === a, open: !!a && a.open, voidHidden: getComputedStyle(document.getElementById('voidDetails')).display === 'none'}; });
    check(`AC171-${D}-SECOND-UNDER-ARMOR`, place.after && place.open && place.voidHidden, place);
    const top = await T(p, () => { const t = document.querySelector('#ac171Actions .ac171-turn'), e = document.querySelector('#ac171Actions .ac171-this');
      return {toggle: !!t && !!t.querySelector('#combatActiveToggle'), round: !!t && !!t.querySelector('.combat-round-box'), text: t ? t.textContent.replace(/\s+/g, ' ') : '',
        each: e ? e.textContent : '', i: !!e && !!e.querySelector('#ac171Info')}; });
    check(`AC171-${D}-TURN-LINE`, top.toggle && top.round && /In a fight/.test(top.text) && top.each === 'This turn: 1 Complex action, or 2 Simple, and any Free actions' && top.i, top);
    const groups = await T(p, () => [...document.querySelectorAll('#ac171Actions .ac171-grp')].map(g => g.textContent.replace(/\s+/g, ' ').trim()));
    check(`AC171-${D}-THREE-GROUPS`, groups.length === 3 && /Complex actions.*one a turn/i.test(groups[0]) && /Simple actions.*two a turn/i.test(groups[1]) &&
      /Free actions.*each once a Round/i.test(groups[2]), groups);
    const cx = await rowsOf(p, 'complex');
    const kat = cx.find(r => r.name === 'Katana');
    check(`AC171-${D}-WEAPON-ROW`, !!kat && kat.buttons.length === 2 && kat.buttons[0].l === 'Attack' && kat.buttons[0].v === '6k3' && kat.buttons[1].l === 'Damage' && kat.buttons[1].v === '6k2', cx.slice(0, 3));
    check(`AC171-${D}-USE-A-SKILL`, cx.some(r => r.name === 'Use a Skill'), cx.map(r => r.name));
    const sm = await rowsOf(p, 'simple');
    check(`AC171-${D}-SIMPLE-ROWS`, sm.some(r => r.name === 'Draw or put away a weapon') && sm.some(r => r.name === 'Guard someone'), sm.map(r => r.name));
    check(`AC171-${D}-VOID-IN-FREE`, await T(p, () => { const f = document.querySelector('#ac171Actions .ac171-rows[data-group="free"]'), v = f && f.previousElementSibling;
      return !!v && v.classList.contains('ac171-void') && !!v.querySelector('#voidSpendButtons') && v.previousElementSibling.classList.contains('ac171-g-free'); }));
    const fit = await T(p, () => { const a = document.getElementById('ac171Actions'); return a.scrollWidth <= a.clientWidth + 1; });
    check(`AC171-${D}-FITS`, fit);
    // Revision 1: the top line is one row on a phone (390, and 360 at "Round 10"); Next Round keeps its height. Laptop as built.
    const t0 = await topRow(p); await asRound10(p); await settle(p); const t10 = await topRow(p);
    if (dev === 'phone') {
      check('AC171-PHONE-TOP-ONE-ROW', t0.one && t10.one && t0.h >= 28 && parseFloat(t0.font) < 12.48, {t0, t10});
      await p.setViewportSize({width: 360, height: 844}); await settle(p); const t360 = await topRow(p);
      await p.setViewportSize({width: 390, height: 844}); await settle(p);
      check('AC171-TOP-ONE-ROW-360', t360.one && t360.w === 360 && t360.h >= 28 && parseFloat(t360.font) >= 10, t360);
    } else check('AC171-LAPTOP-TOP-FULL-SIZE', t0.one && t10.one && t0.font === '12.48px', {t0, t10});
    await roundBack(p);
    if (dev === 'phone') {
      await p.click('#ac171Info'); const on = await waitOverlay(p, 'stanceInfoOverlay');
      const info = await T(p, () => document.getElementById('stanceInfoOverlay').innerText.replace(/\s+/g, ' '));
      check('AC171-INFO-KINDS', on && /Kinds of action/.test(info) && /each one only once a Round/.test(info) && /Core p\.85/.test(info), info.slice(0, 300));
      await closeInfo(p); await settle(p);
      await T(p, () => window.__L5R_TEST__.setCurrentStance('Full Attack')); await wait(200); await settle(p);
      const g = (await rowsOf(p, 'simple')).find(r => r.name === 'Guard someone');
      check('AC171-GUARD-NOT-IN-FULL-ATTACK', !!g && /Not in Full Attack stance/.test(g.text), g);
      await T(p, () => window.__L5R_TEST__.setCurrentStance('Attack')); await wait(200);
      // The Attack button rolls through the sheet's own weapon attack (one weapon held, so no "which hand" question).
      await katanaOnly(p); await settle(p);
      await p.locator('#ac171Actions .ac171-rows[data-group="complex"] .ac171-row').filter({hasText: 'Katana'}).locator('button').first().click();
      const opened = await waitOverlay(p, 'rollPreviewOverlay');
      const sub = await T(p, () => document.getElementById('rollPreviewSubtitle').textContent);
      check('AC171-ATTACK-BUTTON-ROLLS', opened && /Katana/.test(sub), sub);
      await p.click('#rollPreviewCancel'); await wait(200);
      // Revision 1: Use a Skill opens a window over Combat: your Skills with their dice, then the Untrained Skills list.
      const skillBtn = () => p.locator('#ac171Actions .ac171-rows[data-group="complex"] .ac171-row').filter({hasText: 'Use a Skill'}).locator('button');
      const rollRead = () => T(p, () => ({text: document.getElementById('rollPreviewOverlay').innerText.replace(/\s+/g, ' ').slice(0, 240),
        info: getComputedStyle(document.getElementById('stanceInfoOverlay')).display, list: getComputedStyle(document.getElementById('untrainedSkillsModalOverlay')).display,
        tab: window.__L5R_CAROUSEL__.getActiveTab().label}));
      await skillBtn().click();
      const sw = await waitOverlay(p, 'stanceInfoOverlay');
      const win = await T(p, () => { const o = document.getElementById('stanceInfoOverlay');
        return {title: document.getElementById('stanceInfoTitle').textContent, tab: window.__L5R_CAROUSEL__.getActiveTab().label,
          heads: [...o.querySelectorAll('.ac171-win .ac171-grp')].map(h => h.textContent.trim()),
          skills: [...o.querySelectorAll('.ac171-win .ac171-row')].map(r => r.querySelector('.ac171-nm').firstChild.textContent.trim() + ' ' + r.querySelector('button b').textContent),
          chips: o.querySelectorAll('.ac171-untrained .untrained-chip').length, notes: [...o.querySelectorAll('.ac171-wnote')].map(n => n.textContent).join(' | '),
          fits: o.querySelector('.ac171-win').scrollWidth <= o.querySelector('.ac171-win').clientWidth + 1}; });
      check('AC171-SKILL-WINDOW', sw && win.title === 'Use a Skill' && win.tab === 'Combat' && win.heads.join() === 'Your Skills,Untrained' &&
        win.skills.includes('Kenjutsu 6k3') && win.chips > 5 && /10s are not rolled again, and no Raises/.test(win.notes) && win.fits, win);
      await p.locator('#stanceInfoOverlay .ac171-win .ac171-row').filter({hasText: 'Kenjutsu'}).locator('button').click();
      const r1 = await waitOverlay(p, 'rollPreviewOverlay'), rs = await rollRead();
      check('AC171-SKILL-WINDOW-ROLLS', r1 && /Kenjutsu/.test(rs.text) && !/Unskilled/.test(rs.text) && rs.info === 'none' && rs.tab === 'Combat', rs);
      await p.click('#rollPreviewCancel'); await wait(200);
      await skillBtn().click(); await waitOverlay(p, 'stanceInfoOverlay');
      await p.click('#stanceInfoOverlay .ac171-untrained .untrained-chip[data-skill-name="Athletics"]');
      const r2 = await waitOverlay(p, 'rollPreviewOverlay'), us = await rollRead();
      check('AC171-SKILL-UNTRAINED-ROLLS', r2 && /Athletics \(Unskilled\)/.test(us.text) && us.info === 'none' && us.list === 'none' && us.tab === 'Combat', us);
      await p.click('#rollPreviewCancel'); await wait(200);
    }
    check(`AC171-${D}-NO-ERRORS`, p.errors.length === 0 && p.dialogs.length === 0, {e: p.errors, d: p.dialogs}); // guard
    await c.close();
  }
};

// ---------------- 17.2 — Spells in the list ----------------
SECTIONS['17.2'] = async (b, sheet, check) => {
  const {c, p} = await open(b, true, sheet, 'dense'); await mode(p, 'play'); await tab(p, 'Combat');
  check('SP172-INSTALLED', await has(p, 'SP172'));
  const spells = await T(p, () => [...document.querySelectorAll('#techList .entry')].filter(e => e.querySelector('.spell-cast-btn')).map(e => ({name: e.querySelector('.en-name').value, mem: e.dataset.isMemorised === 'true' || e.dataset.isMemorised === '1'})));
  const cx = await rowsOf(p, 'complex');
  const many = spells.length > 5;
  check('SP172-ROWS', spells.length > 0 && (many ? cx.some(r => r.name === 'All spells') : spells.every(s => cx.some(r => r.name === s.name))), {spells: spells.length, rows: cx.map(r => r.name)});
  const first = cx.find(r => /sp172-spell/.test(r.cls));
  check('SP172-SUB-AND-CAST', !!first && /Spell · .+ · Mastery \d · uses a slot|Maho · no spell slot/.test(first.text) && first.buttons.length === 1 && first.buttons[0].v === 'Cast', first);
  check('SP172-BEFORE-SKILL', cx.findIndex(r => r.name === 'Use a Skill') === cx.length - 1 && cx.findIndex(r => /sp172-/.test(r.cls)) > 0, cx.map(r => r.name));
  // Cast presses the entry's own Cast button.
  const pressed = await T(p, name => { const e = [...document.querySelectorAll('#techList .entry')].find(x => x.querySelector('.en-name').value === name);
    window.__sp172 = 0; e.querySelector('.spell-cast-btn').addEventListener('click', ev => { window.__sp172++; ev.stopImmediatePropagation(); ev.preventDefault(); }, {capture: true, once: true});
    const r = [...document.querySelectorAll('#ac171Actions .ac171-row')].find(x => x.querySelector('.ac171-nm') && x.querySelector('.ac171-nm').firstChild.textContent.trim() === name);
    r.querySelector('button').click(); return window.__sp172; }, first ? first.name : '');
  check('SP172-CAST-PRESSES-OWN-BUTTON', pressed === 1, pressed);
  check('SP172-NO-ERRORS', p.errors.length === 0, p.errors); // guard
  await c.close();
};

// ---------------- 17.3 — Kata and Kiho in the list ----------------
SECTIONS['17.3'] = async (b, sheet, check) => {
  const {c, p} = await open(b, true, sheet, 'mirumoto'); await mode(p, 'play'); await tab(p, 'Combat');
  check('KK173-INSTALLED', await has(p, 'KK173'));
  await T(p, () => { const S = window.__L5R_TEST__, list = document.getElementById('techList');
    list.appendChild(S.makeEntry({name: 'Striking as Earth', desc: '[Kata — Earth 3, Schools: Bushi] Your stance holds firm.'}));
    list.appendChild(S.makeEntry({name: 'Way of Water', desc: '[Kiho — Water 3, Internal (Atemi)] Your body flows.'}));
    S.recalcAll(); }); await wait(300); await settle(p);
  const sm = await rowsOf(p, 'simple'), fr = await rowsOf(p, 'free');
  const kata = sm.find(r => r.name === 'Striking as Earth'), kiho = fr.find(r => r.name === 'Way of Water');
  check('KK173-KATA-SIMPLE', !!kata && /Kata · Earth 3/.test(kata.text) && kata.buttons[0].v === 'Activate', kata);
  check('KK173-KIHO-FREE', !!kiho && /Kiho · Water 3 · Internal · part of an attack/.test(kiho.text) && kiho.buttons[0].v === 'Use', kiho);
  await p.locator('#ac171Actions .ac171-row').filter({hasText: 'Striking as Earth'}).locator('button').click(); await waitOverlay(p, 'stanceInfoOverlay');
  const k2 = (await rowsOf(p, 'simple')).find(r => r.name === 'Striking as Earth');
  const text = await T(p, () => document.getElementById('stanceInfoOverlay').innerText);
  check('KK173-ACTIVATE', !!k2 && /kk173-active/.test(k2.cls) && k2.buttons[0].v === 'Active' && /Your active Kata · Earth 3/.test(k2.text) && /Your stance holds firm/.test(text), k2);
  await closeInfo(p);
  await p.locator('#ac171Actions .ac171-row').filter({hasText: 'Way of Water'}).locator('button').click(); await waitOverlay(p, 'stanceInfoOverlay');
  const use = await T(p, () => [...document.querySelectorAll('#stanceInfoOverlay .kk173-way')].map(b => b.innerText.replace(/\s+/g, ' ')));
  check('KK173-KIHO-TWO-WAYS', use.length === 2 && /Void/i.test(use[0]) && /Meditation/i.test(use[1]), use);
  await closeInfo(p);
  // Revision 1: Roll Meditation opens a roll window over Combat: the Skill's own roll with a Rank, an untrained roll without.
  const medRoll = async () => {
    await p.locator('#ac171Actions .ac171-row').filter({hasText: 'Way of Water'}).locator('button').click(); await waitOverlay(p, 'stanceInfoOverlay');
    await p.locator('#stanceInfoOverlay .kk173-way').nth(1).click(); const on = await waitOverlay(p, 'rollPreviewOverlay');
    const r = await T(p, () => ({text: document.getElementById('rollPreviewOverlay').innerText.replace(/\s+/g, ' ').slice(0, 240), tab: window.__L5R_CAROUSEL__.getActiveTab().label}));
    await p.click('#rollPreviewCancel').catch(() => {}); await wait(200); return Object.assign({on}, r); };
  const m1 = await medRoll();
  check('KK173-MEDITATION-RANKED', m1.on && /Meditation/.test(m1.text) && !/Unskilled/.test(m1.text) && m1.tab === 'Combat', m1);
  await T(p, () => { const r = [...document.querySelectorAll('#skillsBody tr')].find(t => (t.querySelector('.sk-name') || {}).value === 'Meditation'); if (r) r.remove(); window.__L5R_TEST__.recalcAll(); }); await wait(200);
  const m2 = await medRoll();
  check('KK173-MEDITATION-UNTRAINED', m2.on && /Meditation \(Unskilled\)/.test(m2.text) && /Void/.test(m2.text) && m2.tab === 'Combat', m2);
  await T(p, () => { const t = document.getElementById('combatActiveToggle'); t.checked = true; t.click(); }); await settle(p);
  check('KK173-FIGHT-END-CLEARS', await T(p, () => window.__L5R_TEST__.KK173.active === ''));
  check('KK173-NO-ERRORS', p.errors.length === 0, p.errors); // guard
  await c.close();
};

// ---------------- 17.4 — Move ----------------
SECTIONS['17.4'] = async (b, sheet, check) => {
  for (const fx of ['mirumoto', 'dense']) {
    const {c, p} = await open(b, true, sheet, fx); await mode(p, 'play'); await tab(p, 'Combat');
    const F = fx.toUpperCase();
    if (fx === 'mirumoto') check('MV174-INSTALLED', await has(p, 'MV174'));
    const w = await T(p, () => +document.getElementById('ring_water').value);
    const dis = await T(p, () => [...document.querySelectorAll('#disadvList .entry .en-name')].map(e => e.value));
    const lame = dis.includes('Lame'), blind = dis.includes('Blind'), small = dis.includes('Small');
    let eff = w; if (lame) eff = Math.min(eff, 1); if (blind) eff = Math.min(eff, w - 2); if (small) eff = Math.min(eff, w - 1); eff = Math.max(0, eff);
    const mv = (await rowsOf(p, 'simple')).find(r => r.name === 'Move');
    check(`MV174-${F}-SIMPLE`, !!mv && mv.text.includes('Up to ' + eff * 10 + ' ft') && mv.text.includes('Water ' + w) && (eff === w || /counted as/.test(mv.text)), {mv, w, eff, dis});
    const fr = (await rowsOf(p, 'free')).find(r => r.name === 'Move');
    check(`MV174-${F}-FREE`, !!fr && fr.text.includes('Up to ' + eff * 5 + ' ft') && fr.text.includes('at most ' + eff * 20 + ' ft a Round'), fr);
    check(`MV174-${F}-NO-ERRORS`, p.errors.length === 0, p.errors); // guard
    await c.close();
  }
};

// ---------------- 17.5 — Owned and equipped ----------------
SECTIONS['17.5'] = async (b, sheet, check) => {
  for (const dev of ['phone', 'laptop']) {
    const D = dev.toUpperCase();
    const {c, p} = await open(b, dev === 'phone', sheet, 'mirumoto'); await mode(p, 'play'); await tab(p, 'Equipment');
    check(`OE175-${D}-INSTALLED`, await has(p, 'OE175'));
    const place = await T(p, () => { const pg = document.querySelector('.car-page[data-tab-label="Equipment"]:not([data-clone])');
      const e = document.getElementById('oe175Equipped'), o = document.getElementById('oe175Owned'), w = document.getElementById('weaponsDetails');
      return {onPage: !!pg && pg.contains(e) && pg.contains(o) && pg.contains(w), order: !!e && e.nextElementSibling === o, wClosed: !!w && !w.open,
        notOnCombat: !document.querySelector('.car-page[data-tab-label="Combat"]:not([data-clone]) #weaponsDetails')}; });
    check(`OE175-${D}-CARDS-ON-EQUIPMENT`, place.onPage && place.order && place.wClosed && place.notOnCombat, place);
    const fit = await T(p, () => ['oe175Equipped', 'oe175Owned'].every(id => { const e = document.getElementById(id); return e.scrollWidth <= e.clientWidth + 1; }));
    check(`OE175-${D}-FITS`, fit);
    if (dev === 'phone') {
      const hs = await has(p, 'HS176');
      // Phase 18 (Part H), units 18.13 and 18.14, declared in their ROLLBACK.md: with 18.13 installed the grey line under
      // each weapon gives its Attack and Damage between the Skill and the size ("Kenjutsu · Attack 6k3 · Damage 6k2 ·
      // Medium"), each "·" joined to the fact before it by a no-break space (18.13's revision 1, 18 December 2026); with
      // 18.14 installed each row's buttons are Edit, then Equip or Unequip, then Remove. Without them the original
      // expectations apply unchanged.
      const wf = await has(p, 'WF1813'), ew = await has(p, 'EW1814');
      const own = await T(p, ew => [...document.querySelectorAll('#oe175Owned .oe175-own')].map(r => { const b = [...r.querySelectorAll('button')];
        return [r.querySelector('.oe175-nm').firstChild.textContent, (r.querySelector('.oe175-badge') || {}).textContent || '',
        (r.querySelector('.oe175-nm small') || {}).textContent || '', ew ? (b[0].textContent === 'Edit' ? b[1].textContent : 'NO-EDIT') : b[0].textContent].join('|'); }), ew);
      const line = (row, skill, size) => { const s = row.split('|')[2]; return wf ? s.startsWith(skill + '\u00a0· Attack') && s.endsWith('\u00a0· ' + size) : s === skill + ' · ' + size; };
      const at = (row, name, badge, eq) => row.split('|')[0] === name && row.split('|')[1] === badge && row.split('|')[3] === eq;
      check('OE175-OWNED-LIST', own.length === 3 && at(own[0], 'Katana', 'Main hand', 'Unequip') && line(own[0], 'Kenjutsu', 'Medium') && own[1].startsWith('Wakizashi|Off hand|') && own[1].endsWith('|Unequip') &&
        (hs ? at(own[2], 'Yumi', '', 'Equip') && line(own[2], 'Kyujutsu', 'Large') : own[2].endsWith('|Unequip')), own);
      check('OE175-REMOVE-ON-EACH-ROW', await T(p, ew => [...document.querySelectorAll('#oe175Owned .oe175-own')].every(r => { const b = [...r.querySelectorAll('button')];
        const rm = b[ew ? 2 : 1];
        return b.length === (ew ? 3 : 2) && (!ew || b[0].textContent === 'Edit') && !!rm && rm.textContent === 'Remove' && rm.getBoundingClientRect().right <= r.getBoundingClientRect().right + 1; }), ew));
      await p.locator('#oe175Owned .oe175-own').filter({hasText: 'Wakizashi'}).locator('button', {hasText: /equip/i}).click(); await wait(300);
      const after = await T(p, () => { const S = window.__L5R_TEST__; return {eq: S.OE175.equipped().map(t => S.OE175.name(t)), dual: S.isDualWieldActive(), saved: S.collectData().weapons.map(w => w.name + ':' + w.equipped)}; });
      check('OE175-UNEQUIP', !after.eq.includes('Wakizashi') && after.dual === false && after.saved.includes('Wakizashi:false'), after);
      await tab(p, 'Combat');
      const cx = (await rowsOf(p, 'complex')).map(r => r.name);
      check('OE175-COMBAT-EQUIPPED-ONLY', cx.includes('Katana') && !cx.includes('Wakizashi'), cx);
      await T(p, () => { const S = window.__L5R_TEST__; S.applyData(S.collectData()); }); await wait(300);
      check('OE175-RELOAD-KEEPS', await T(p, () => { const S = window.__L5R_TEST__; return S.OE175.equipped().every(t => S.OE175.name(t) !== 'Wakizashi') && S.OE175.rows().length === 3; }));
      // A save from before this unit has no flag: every weapon loads equipped (with 17.6 in the build its hand rules then apply).
      const legacy = await T(p, () => { const S = window.__L5R_TEST__; const d = S.collectData(); d.weapons.forEach(w => delete w.equipped); S.applyData(d); return S.OE175.equipped().map(t => S.OE175.name(t)); });
      check('OE175-OLD-SAVE-EQUIPPED', hs ? legacy.join() === 'Katana,Wakizashi' : legacy.join() === 'Katana,Wakizashi,Yumi', legacy);
      await T(p, () => document.getElementById('addWeapon').click()); await wait(300);
      check('OE175-NEW-WEAPON', await T(p, () => { const S = window.__L5R_TEST__; const r = S.OE175.rows(); return r.length === 4 && r[3].dataset.oe175 !== undefined; }));
      // Revision 1: a weapon added is owned only, even with both hands free (+ Add Weapon and the quick add alike).
      const added = await T(p, async () => { const S = window.__L5R_TEST__; S.OE175.rows().forEach(t => S.OE175.unequip(t));
        const q = document.getElementById('weaponQuickAdd'), have = S.OE175.rows().map(t => S.OE175.name(t)), opt = [...q.options].find(o => o.value && !have.includes(o.value));
        q.value = opt.value; q.dispatchEvent(new Event('change', {bubbles: true})); await new Promise(r => setTimeout(r, 300));
        const r = S.OE175.rows(); return {n: r.length, flags: r.slice(3).map(t => t.dataset.oe175), eq: S.OE175.equipped().length,
          names: r.slice(3).map(t => S.OE175.name(t)), saved: S.collectData().weapons.slice(3).map(w => w.equipped)}; });
      check('OE175-NEW-WEAPON-OWNED-ONLY', added.n === 5 && added.flags.join() === '0,0' && added.eq === 0 && added.saved.join() === 'false,false', added);
      // Remove asks first (the sheet's own confirm window), then removes the row as the Weapons card's own button does.
      const qName = added.names[1];
      const rm = () => p.locator('#oe175Owned .oe175-own[data-index="4"]').locator('button', {hasText: 'Remove'}).click();
      await rm(); await wait(250); const asked = await confirmOn(p);
      await p.click('#appConfirmCancel'); await wait(250);
      const kept = await T(p, () => window.__L5R_TEST__.OE175.rows().length);
      check('OE175-REMOVE-ASKS', asked.includes('Remove ' + qName + '?') && kept === 5, {asked, kept});
      await rm(); await wait(250); await p.click('#appConfirmOk'); await wait(400);
      const gone = await T(p, n => { const S = window.__L5R_TEST__; return {rows: S.OE175.rows().map(t => S.OE175.name(t)), saved: S.collectData().weapons.length,
        listed: [...document.querySelectorAll('#oe175Owned .oe175-own .oe175-nm')].some(e => e.firstChild.textContent === n)}; }, qName);
      check('OE175-REMOVE-REMOVES', gone.rows.length === 4 && !gone.rows.includes(qName) && gone.saved === 4 && !gone.listed, gone);
      await T(p, () => { const S = window.__L5R_TEST__; S.OE175.rows().slice(3).forEach(t => t.remove()); S.recalcAll(); const k = S.OE175.rows().find(t => S.OE175.name(t) === 'Katana'); S.OE175.equip(k); }); await wait(300);
      // Hands opens the Hands window over Combat: Put away and Draw, staying on Combat.
      await tab(p, 'Combat'); await p.evaluate(() => window.scrollTo(0, 0));
      await p.locator('#ac171Actions .ac171-row').filter({hasText: 'Draw or put away a weapon'}).locator('button').click();
      const hw = await waitOverlay(p, 'stanceInfoOverlay');
      const hread = () => T(p, () => { const o = document.getElementById('stanceInfoOverlay');
        return {open: getComputedStyle(o).display !== 'none', title: document.getElementById('stanceInfoTitle').textContent, tab: window.__L5R_CAROUSEL__.getActiveTab().label,
          note: (o.querySelector('.oe175-hw .oe175-note') || {}).textContent || '', heads: [...o.querySelectorAll('.oe175-hw .oe175-head')].map(h => h.textContent),
          held: [...o.querySelectorAll('.oe175-hw .oe175-slot')].map(x => x.querySelector('.oe175-k').textContent + '=' + x.querySelector('.oe175-nm').firstChild.textContent + ':' + [...x.querySelectorAll('button')].map(b => b.textContent).join('/')),
          rest: [...o.querySelectorAll('.oe175-hw .oe175-own')].map(r => r.querySelector('.oe175-nm').firstChild.textContent + ':' + r.querySelector('button').textContent + (r.querySelector('button').disabled ? '-off' : ''))}; });
      const h0 = await hread();
      check('OE175-HANDS-WINDOW', hw && h0.title === 'Hands' && h0.tab === 'Combat' && h0.note === 'Medium or large: a Simple action. Small: a Free action.' &&
        h0.heads.join() === 'In your hands,Also yours' && h0.held.includes('Main hand=Katana:Put away') && h0.rest.includes('Wakizashi:Draw'), h0);
      await p.locator('#stanceInfoOverlay .oe175-hw .oe175-slot').filter({hasText: 'Katana'}).locator('button').click(); await wait(300);
      const h1 = await hread(), held1 = await T(p, () => { const S = window.__L5R_TEST__; return S.OE175.equipped().map(t => S.OE175.name(t)); });
      check('OE175-HANDS-PUT-AWAY', h1.open && h1.rest.includes('Katana:Draw') && !h1.held.some(x => /Katana/.test(x)) && !held1.includes('Katana'), {h1, held1});
      await p.locator('#stanceInfoOverlay .oe175-hw .oe175-own').filter({hasText: 'Katana'}).locator('button').click(); await wait(300);
      const h2 = await hread();
      check('OE175-HANDS-DRAW', h2.open && h2.held.includes('Main hand=Katana:Put away') && h2.tab === 'Combat', h2);
      await closeInfo(p);
    }
    check(`OE175-${D}-NO-ERRORS`, p.errors.length === 0 && p.dialogs.length === 0, {e: p.errors, d: p.dialogs}); // guard
    await c.close();
  }
};

// ---------------- 17.6 — Hand slots ----------------
SECTIONS['17.6'] = async (b, sheet, check) => {
  const {c, p} = await open(b, true, sheet, 'mirumoto'); await mode(p, 'play'); await tab(p, 'Equipment');
  check('HS176-INSTALLED', await has(p, 'HS176'));
  const st = () => T(p, () => { const S = window.__L5R_TEST__; return {eq: S.OE175.equipped().map(t => S.OE175.name(t) + ':' + S.getRowHand(t)), dual: S.isDualWieldActive(),
    slots: [...document.querySelectorAll('#oe175Equipped .oe175-slot')].map(s => s.dataset.slot + '=' + s.querySelector('.oe175-nm').firstChild.textContent.trim())}; });
  const s0 = await st();
  check('HS176-LOAD-AS-SAVED', s0.eq.join() === 'Katana:main,Wakizashi:off' && s0.dual === true && s0.slots[0] === 'main=Katana' && s0.slots[1] === 'off=Wakizashi', s0);
  check('HS176-HAND-BOX-HIDDEN', await T(p, () => [...document.querySelectorAll('#weaponsBody .wp-hand-row')].every(e => getComputedStyle(e).display === 'none')));
  await p.locator('#oe175Owned .oe175-own').filter({hasText: 'Yumi'}).locator('button', {hasText: /equip/i}).click(); await wait(300);
  const s1 = await st();
  check('HS176-BOW-TAKES-BOTH', s1.eq.join() === 'Yumi:main' && s1.slots[1] === 'off=Both hands', s1);
  await p.click('#oe175Equipped .oe175-slot[data-slot="off"] button'); await waitOverlay(p, 'stanceInfoOverlay');
  const choices = await T(p, () => [...document.querySelectorAll('.hs176-choice')].map(x => x.firstChild.textContent.trim()));
  check('HS176-OFF-CHOICES', choices.join() === 'Katana,Wakizashi,Empty hand', choices);
  await p.locator('.hs176-choice').filter({hasText: 'Wakizashi'}).click(); await wait(300);
  const s2 = await st();
  check('HS176-OFF-PUTS-BOW-AWAY', s2.eq.join() === 'Wakizashi:off' && s2.slots[0] === 'main=Empty hand', s2);
  await p.locator('#oe175Owned .oe175-own').filter({hasText: 'Katana'}).locator('button', {hasText: /equip/i}).click(); await wait(300);
  check('HS176-EQUIP-FREE-HAND', (await st()).eq.join() === 'Katana:main,Wakizashi:off');
  await T(p, () => document.getElementById('addWeapon').click()); await wait(400);
  const n = await T(p, () => { const S = window.__L5R_TEST__; const r = S.OE175.rows(); return {count: r.length, last: r[r.length - 1].dataset.oe175}; });
  check('HS176-NEW-WEAPON-OWNED-WHEN-FULL', n.count === 4 && n.last === '0', n);
  await T(p, () => { const S = window.__L5R_TEST__; const r = S.OE175.rows(); r[r.length - 1].remove(); }); await wait(300);
  // Both hands full: Equip asks which to replace.
  await T(p, () => { const S = window.__L5R_TEST__; const d = S.collectData(); d.weapons.push(Object.assign({}, d.weapons[1], {name: 'Tanto', hand: 'main', equipped: false})); S.applyData(d); }); await wait(300);
  await p.locator('#oe175Owned .oe175-own').filter({hasText: 'Tanto'}).locator('button', {hasText: /equip/i}).click(); await waitOverlay(p, 'stanceInfoOverlay');
  const ask = await T(p, () => [...document.querySelectorAll('.hs176-choice')].map(x => x.firstChild.textContent + ' ' + x.querySelector('small').textContent));
  check('HS176-FULL-ASKS', ask.join('|') === 'Main hand Puts away Katana|Off hand Puts away Wakizashi', ask);
  await p.click('.hs176-choice[data-choice="off"]'); await wait(300);
  check('HS176-REPLACE-OFF', (await st()).eq.join() === 'Katana:main,Tanto:off');
  // An older save with every weapon in the main hand never starts dual-wielding.
  const leg = await T(p, () => { const S = window.__L5R_TEST__; const d = S.collectData(); d.weapons.forEach(w => { delete w.equipped; w.hand = 'main'; }); S.applyData(d);
    return {eq: S.OE175.equipped().map(t => S.OE175.name(t)), dual: S.isDualWieldActive()}; });
  check('HS176-OLD-SAVE-NO-DUAL', leg.eq.join() === 'Katana' && leg.dual === false, leg);
  // Something that still sets the hidden Hand box holds that weapon in that hand.
  await T(p, () => { const S = window.__L5R_TEST__; const w = S.OE175.rows().find(t => S.OE175.name(t) === 'Wakizashi'); const s = w.querySelector('.wp-hand'); s.value = 'off'; s.dispatchEvent(new Event('change', {bubbles: true})); }); await wait(300);
  const sel = await st();
  check('HS176-HAND-BOX-STILL-WORKS', sel.eq.join() === 'Katana:main,Wakizashi:off' && sel.dual === true, sel);
  // Revision 1: unit 17.5's Hands window shows the two hand slots, and Draw only into a free hand.
  await tab(p, 'Combat');
  const win = () => T(p, () => ({held: [...document.querySelectorAll('#stanceInfoOverlay .oe175-hw .oe175-slot')].map(s => s.dataset.slot + '=' + s.querySelector('.oe175-nm').firstChild.textContent.trim()),
    rest: [...document.querySelectorAll('#stanceInfoOverlay .oe175-hw .oe175-own')].map(r => r.querySelector('.oe175-nm').firstChild.textContent + ':' + (r.querySelector('button').disabled ? 'off' : 'on') + ':' +
      ((r.querySelector('.oe175-why') || {}).textContent || ''))}));
  await T(p, () => window.__L5R_TEST__.AC171.hands()); await waitOverlay(p, 'stanceInfoOverlay');
  const w1 = await win();
  check('HS176-HANDS-WINDOW-SLOTS', w1.held.join() === 'main=Katana,off=Wakizashi', w1);
  check('HS176-DRAW-OFF-WHEN-FULL', w1.rest.includes('Yumi:off:Takes both hands: put away what you hold first') && w1.rest.includes('Tanto:off:Both hands are full: put one away first'), w1);
  await p.click('#stanceInfoOverlay .oe175-hw .oe175-slot[data-slot="off"] button'); await wait(300);
  const w2 = await win();
  check('HS176-DRAW-ON-WHEN-FREE', w2.held.join() === 'main=Katana,off=Empty hand' && w2.rest.includes('Tanto:on:') && w2.rest.includes('Wakizashi:on:') &&
    w2.rest.includes('Yumi:off:Takes both hands: put away what you hold first'), w2);
  await p.locator('#stanceInfoOverlay .oe175-hw .oe175-own').filter({hasText: 'Tanto'}).locator('button').click(); await wait(300);
  check('HS176-DRAW-INTO-FREE-HAND', (await st()).eq.join() === 'Katana:main,Tanto:off' && (await win()).held.join() === 'main=Katana,off=Tanto');
  await p.click('#stanceInfoOverlay .oe175-hw .oe175-slot[data-slot="main"] button'); await wait(300);
  await p.click('#stanceInfoOverlay .oe175-hw .oe175-slot[data-slot="off"] button'); await wait(300);
  await p.locator('#stanceInfoOverlay .oe175-hw .oe175-own').filter({hasText: 'Yumi'}).locator('button').click(); await wait(300);
  const w3 = await win();
  check('HS176-WINDOW-BOW-BOTH-HANDS', w3.held.join() === 'main=Yumi,off=Both hands' && (await st()).eq.join() === 'Yumi:main', w3);
  await closeInfo(p);
  check('HS176-NO-ERRORS', p.errors.length === 0 && p.dialogs.length === 0, {e: p.errors, d: p.dialogs}); // guard
  await c.close();
};

// ---------------- 17.7 — Armour with a type ----------------
SECTIONS['17.7'] = async (b, sheet, check) => {
  const {c, p} = await open(b, true, sheet, 'mirumoto'); await mode(p, 'play'); await tab(p, 'Equipment');
  check('AR177-INSTALLED', await has(p, 'AR177'));
  const st = () => T(p, () => { const S = window.__L5R_TEST__, g = id => document.getElementById(id).value; return {state: S.AR177.state, fields: [g('f_armorName'), g('f_armorTN'), g('f_armorRed')],
    worn: (() => { const w = document.querySelector('#oe175Equipped .oe175-slot[data-slot="worn"]'); if (!w) return ''; const n = w.querySelector('.oe175-nm');
      return n.firstChild.textContent + ' ' + ((n.querySelector('small') || {}).textContent || '') + ' ' + w.querySelector('button').textContent; })()}; });
  const s0 = await st();
  check('AR177-OLD-ARMOUR-WORN', s0.state.owned.length === 1 && s0.state.owned[0].type === 'Light' && s0.state.worn === 0 && s0.worn === 'Light Armor +5 Armor TN · Reduction 3 Change', s0);
  // Phase 18 (Part H), unit 18.16, declared in its ROLLBACK.md: with 18.16 installed the line is drawn fact by fact, each
  // fact's spaces no-break and each "·" joined to the fact before it by a no-break space. Without it, unchanged.
  const bb = await has(p, 'BB1816');
  const ownLine = bb ? ['Light armour', '+5 Armor TN', 'Reduction 3', 'Athletics and Stealth TN +5'].map((f, i, a) => f.split(' ').join('\u00a0') + (i < a.length - 1 ? '\u00a0·' : '')).join(' ')
    : 'Light armour · +5 Armor TN · Reduction 3 · Athletics and Stealth TN +5';
  check('AR177-OWN-LINE', await T(p, w => document.querySelector('#ar177Armour .ar177-own small').textContent === w, ownLine),
    await T(p, () => (document.querySelector('#ar177Armour .ar177-own small') || {}).textContent));
  await p.click('#ar177Armour .add-row-btn'); await waitOverlay(p, 'stanceInfoOverlay');
  await p.fill('.ar177-name', 'Lacquered Plate'); await p.selectOption('.ar177-type', 'Heavy');
  const form = await T(p, () => [document.querySelector('.ar177-tn').value, document.querySelector('.ar177-red').value, document.querySelector('.ar177-tn').disabled]);
  check('AR177-HEAVY-BOOK-NUMBERS', form[0] === '10' && form[1] === '5' && form[2] === true, form);
  await p.click('.ar177-save'); await wait(300);
  await p.locator('#ar177Armour .ar177-own').filter({hasText: 'Lacquered Plate'}).locator('button', {hasText: /wear/i}).click(); await wait(300);
  const s1 = await st();
  check('AR177-WEAR-WRITES-FIELDS', s1.state.worn === 1 && s1.fields.join() === 'Lacquered Plate,10,5', s1);
  const mods = await T(p, () => { const S = window.__L5R_TEST__; const m = c => S.getPreRollModifiers(c).filter(x => /armour/i.test(x.label)).map(x => x.totalDelta);
    return {atk: m({kind: 'attack', skillName: 'Kenjutsu', traitName: 'Agility'}), ref: m({kind: 'skill', skillName: 'Iaijutsu', traitName: 'Reflexes'}), dmg: m({kind: 'damage', skillName: 'Kenjutsu', traitName: 'Agility'}),
      lore: m({kind: 'skill', skillName: 'Lore: History', traitName: 'Intelligence'}), ring: m({kind: 'ring', traitName: 'Agility'})}; });
  check('AR177-HEAVY-TN-RULE', mods.atk.join() === '-5' && mods.ref.join() === '-5' && !mods.dmg.length && !mods.lore.length && !mods.ring.length, mods);
  await p.click('#oe175Equipped .oe175-slot[data-slot="worn"] button'); await waitOverlay(p, 'stanceInfoOverlay');
  await p.click('.ar177-choice[data-choice="a0"]'); await wait(300);
  const lm = await T(p, () => { const S = window.__L5R_TEST__; const m = c => S.getPreRollModifiers(c).filter(x => /armour/i.test(x.label)).map(x => x.totalDelta);
    return {ath: m({kind: 'skill', skillName: 'Athletics', traitName: 'Strength'}), st: m({kind: 'skill', skillName: 'Stealth', traitName: 'Agility'}), atk: m({kind: 'attack', skillName: 'Kenjutsu', traitName: 'Agility'})}; });
  check('AR177-LIGHT-TN-RULE', lm.ath.join() === '-5' && lm.st.join() === '-5' && !lm.atk.length, lm);
  await T(p, () => { const f = document.getElementById('f_armorTN'); f.value = '7'; f.dispatchEvent(new Event('change', {bubbles: true})); }); await wait(200);
  const s2 = await st();
  check('AR177-TYPED-FIELD-UPDATES', s2.state.owned[0].tn === 7 && s2.state.owned[0].type === 'Other', s2.state);
  await T(p, () => { const S = window.__L5R_TEST__; S.applyData(S.collectData()); }); await wait(300);
  const s3 = await st();
  check('AR177-RELOAD-KEEPS', s3.state.owned.length === 2 && s3.state.owned[1].type === 'Heavy' && s3.state.owned[0].tn === 7, s3.state);
  const leg = await T(p, () => { const S = window.__L5R_TEST__; const d = S.collectData(); delete d.fields.f_armour177; d.fields.f_armorName = 'Old Plate'; d.fields.f_armorTN = '10'; d.fields.f_armorRed = '5'; S.applyData(d); return S.AR177.state; });
  check('AR177-OLD-SAVE-HEAVY', leg.owned.length === 1 && leg.owned[0].name === 'Old Plate' && leg.owned[0].type === 'Heavy' && leg.worn === 0, leg);
  await p.locator('#ar177Armour .ar177-own').first().locator('button', {hasText: /take off/i}).click(); await wait(300);
  const off = await st();
  check('AR177-TAKE-OFF', off.fields.join() === ',0,0' && off.state.worn === -1 && off.worn === 'No armour  Change', off);
  // Revision 1: Remove on each row, asking first; the buttons on a line under the name.
  await T(p, () => window.__L5R_TEST__.AR177.put(-1, {name: 'Lacquered Plate', type: 'Heavy'})); await wait(300);
  const lay = await T(p, () => [...document.querySelectorAll('#ar177Armour .ar177-own')].map(r => { const nm = r.querySelector('.oe175-nm').getBoundingClientRect(), bx = r.querySelector('.ar177-btns');
    const bb = bx ? bx.getBoundingClientRect() : null, rr = r.getBoundingClientRect();
    return {btns: bx ? [...bx.querySelectorAll('button')].map(b => b.textContent).join('/') : '', below: !!bb && bb.top >= nm.bottom - 1, wide: nm.width >= rr.width - 2, inside: !!bb && bb.right <= rr.right + 1}; }));
  check('AR177-REMOVE-ON-ROW', lay.length === 2 && lay.every(l => /^Edit\/(Wear|Take off)\/Remove$/.test(l.btns) && l.below && l.wide && l.inside), lay);
  await p.locator('#ar177Armour .ar177-own').filter({hasText: 'Old Plate'}).locator('button', {hasText: /^wear$/i}).click(); await wait(300);
  const rmA = () => p.locator('#ar177Armour .ar177-own').filter({hasText: 'Old Plate'}).locator('button', {hasText: 'Remove'}).click();
  await rmA(); await wait(250); const asked = await confirmOn(p);
  await p.click('#appConfirmCancel'); await wait(250);
  const keptA = await T(p, () => window.__L5R_TEST__.AR177.state.owned.length);
  check('AR177-REMOVE-ASKS', /^Remove Old Plate\? You are wearing it: it is taken off too\.$/.test(asked) && keptA === 2, {asked, keptA});
  await rmA(); await wait(250); await p.click('#appConfirmOk'); await wait(400);
  const rmd = await st();
  check('AR177-REMOVE-WORN-TAKES-OFF', rmd.state.owned.length === 1 && rmd.state.owned[0].name === 'Lacquered Plate' && rmd.state.worn === -1 && rmd.fields.join() === ',0,0', rmd);
  await p.locator('#ar177Armour .ar177-own').filter({hasText: 'Lacquered Plate'}).locator('button', {hasText: 'Edit'}).click(); await waitOverlay(p, 'stanceInfoOverlay');
  await p.click('.ar177-remove'); await wait(250); const askedEdit = await confirmOn(p);
  await p.click('#appConfirmCancel'); await wait(250);
  check('AR177-EDIT-REMOVE-ASKS', askedEdit === 'Remove Lacquered Plate?' && await T(p, () => window.__L5R_TEST__.AR177.state.owned.length === 1), askedEdit);
  check('AR177-NO-ERRORS', p.errors.length === 0 && p.dialogs.length === 0, {e: p.errors, d: p.dialogs}); // guard
  await c.close();
};

// ---------------- 17.8 — Raises before the roll ----------------
SECTIONS['17.8'] = async (b, sheet, check) => {
  const {c, p} = await open(b, true, sheet, 'mirumoto'); await mode(p, 'play'); await tab(p, 'Combat');
  check('RA178-INSTALLED', await has(p, 'RA178') && await T(p, () => window.__L5R_TEST__.RD4515.providerIds().includes('raises')));
  await katanaOnly(p); await wait(200);
  const read = () => T(p, () => ({head: (document.querySelector('.ra178-head') || {}).textContent || '', pool: (document.querySelector('.rp-pool') || {}).textContent || '',
    off: [...document.querySelectorAll('.ra178-mv.ra178-off')].map(m => m.dataset.move), on: [...document.querySelectorAll('[data-rd4515-key^="raises:"]:checked')].map(i => i.dataset.rd4515Key),
    moves: [...document.querySelectorAll('.ra178-mv')].map(m => m.dataset.move), all: document.querySelectorAll('#rollPreviewBody [data-rd4515-key^="raises:"]').length,
    inside: document.querySelectorAll('#rollPreviewBody .ra178-raises [data-rd4515-key^="raises:"]').length}));
  check('RA178-PREVIEW-OPENS', await openAttack(p));
  const r0 = await read();
  check('RA178-SECTION', r0.head === 'Raises0 of 2 called · your Void Ring is 2' && r0.moves.join() === 'knockdown,feint,called,damage,disarm,extra' && r0.inside === r0.all && r0.all > 0, r0);
  check('RA178-TOO-DEAR-GREYED', r0.off.join() === 'disarm,extra', r0.off);
  await p.click('.ra178-mv[data-move="knockdown"] .ra178-s:first-child'); await wait(200);
  const r1 = await read();
  check('RA178-KNOCKDOWN-TAKES-10', r1.on.join() === 'raises:knockdown' && /-10 to total/.test(r1.pool) && /2 of 2 called/.test(r1.head) && r1.off.join() === 'feint,called,damage,disarm,extra', r1);
  check('RA178-FOUR-LEGS-OVER-CAP', await T(p, () => document.querySelector('[data-rd4515-key="raises:knockdown4"]').disabled));
  await p.click('.ra178-mv[data-move="knockdown"] .ra178-s:first-child'); await wait(200);
  await p.click('.ra178-mv[data-move="called"] .ra178-s:nth-child(1)'); await wait(200);
  await p.click('.ra178-mv[data-move="called"] .ra178-s:nth-child(2)'); await wait(200);
  const r2 = await read();
  check('RA178-ONE-PER-MOVE', r2.on.join() === 'raises:called-2', r2.on);
  // Revision 1: a picked Raise reads, in the picked stance tile's own look (its outline, tint, inset ring and name colour).
  const look = await T(p, () => { const c = document.querySelector('.ra178-s.ra178-son'), t = document.querySelector('.stance-tile.selected .stance-tile-btn');
    if (!c || !t) return {c: !!c, t: !!t}; const s = getComputedStyle(c), ts = getComputedStyle(t), n = getComputedStyle(t.querySelector('.stance-name'));
    return {color: s.color, bg: s.backgroundColor, border: s.borderTopColor, shadow: s.boxShadow, weight: s.fontWeight,
      tColor: n.color, tBg: ts.backgroundColor, tBorder: ts.borderTopColor, tShadow: ts.boxShadow}; });
  check('RA178-PICKED-LOOKS-LIKE-STANCE', !!look.color && look.color !== look.bg && look.color === look.tColor && look.bg === look.tBg && look.border === look.tBorder &&
    look.shadow === look.tShadow && Number(look.weight) >= 700, look);
  await p.click('.ra178-mv[data-move="called"] .ra178-s:nth-child(2)'); await wait(200);
  await p.click('.ra178-mv[data-move="damage"] .ra178-s:nth-child(1)'); await wait(200);
  await p.click('.ra178-mv[data-move="called"] .ra178-s:nth-child(1)'); await wait(200);
  check('RA178-ROLLS', await rollGo(p));
  const last = await T(p, () => { const S = window.__L5R_TEST__; return S.RA178.last && {raises: S.RA178.last.raises, onCtx: !!S.RA178.last.context.raises178}; });
  check('RA178-KEPT-ON-CONTEXT', !!last && last.onCtx && last.raises.total === 2 && last.raises.damage === 1 && last.raises.called === 'a limb', last);
  await closeRoll(p); await wait(200);
  // Cancel disarms; the next preview starts fresh.
  check('RA178-REOPEN', await openAttack(p));
  check('RA178-FRESH-EACH-ROLL', (await read()).on.length === 0);
  await p.click('#rollPreviewCancel'); await wait(200);
  // Not offered on a Skill roll.
  await T(p, () => { window.__L5R_TEST__.rollSkill('Athletics', 'Strength', 1).catch(() => {}); }); await waitOverlay(p, 'rollPreviewOverlay');
  check('RA178-NOT-ON-SKILLS', await T(p, () => !document.querySelector('.ra178-raises')));
  await p.click('#rollPreviewCancel'); await wait(200);
  check('RA178-NO-ERRORS', p.errors.length === 0, p.errors); // guard
  await c.close();
};

// ---------------- 17.9 — Hit or miss ----------------
SECTIONS['17.9'] = async (b, sheet, check) => {
  const {c, p} = await open(b, true, sheet, 'mirumoto'); await mode(p, 'play'); await tab(p, 'Combat');
  check('HM179-INSTALLED', await has(p, 'HM179'));
  await katanaOnly(p); await wait(200);
  const ra = await has(p, 'RA178');
  await openAttack(p);
  if (ra) { await p.click('.ra178-mv[data-move="feint"] input'); await wait(200); }
  await rollGo(p); await p.waitForFunction(() => !!document.getElementById('hm179Ask'), null, {timeout: 10000}).catch(() => {});
  const a = await T(p, () => ({total: +document.getElementById('rollTotalDisplay').textContent, sub: (document.querySelector('#rollModalBody .hm179-sub') || {}).textContent || '',
    ask: (document.getElementById('hm179Ask') || {innerText: ''}).innerText.replace(/\s+/g, ' '), tn: !!document.querySelector('.hm179-tn')}));
  check('HM179-ASKS', /What did the GM say\?/i.test(a.ask) && /\bHit\b/i.test(a.ask) && /\bMiss\b/i.test(a.ask) && /Roll damage 6k2/i.test(a.ask), a);
  if (ra) check('HM179-RAISES-LINE', a.sub === (a.total + 10) + ' rolled, −10 for 2 Raises (Feint)' && a.tn, a);
  else check('HM179-RAISES-LINE', a.sub === '' && !a.tn, a);
  await p.fill('.hm179-tn', '0').catch(() => {});
  await p.click('.hm179-hit'); await wait(400);
  const h = await T(p, () => ({title: document.getElementById('rollModalTitle').textContent, n: document.getElementById('rollModalNotation').textContent, total: +document.getElementById('rollTotalDisplay').textContent,
    sub: (document.querySelector('#rollModalBody .hm179-sub') || {}).textContent || ''}));
  const ins = await T(p, () => +document.getElementById('f_insightRank').value);
  const m = /^(\d+) rolled, \+(\d+) for Feint/.exec(h.sub);
  check('HM179-HIT-ROLLS-DAMAGE', /Katana — Damage/.test(h.title) && h.n === '6k2', h);
  // Owner's word, 14 December 2026 (release 17b): the expected Feint is floored at 0, as the sheet floors it. An attack
  // that totals below the TN (here below 0: 8 rolled, −10 for the Raises) adds nothing rather than a negative amount.
  if (ra) check('HM179-FEINT-ADDED', !!m && +m[2] === Math.max(0, Math.min(Math.floor(a.total / 2), ins * 5)) && h.total === +m[1] + +m[2], {h, ins, at: a.total});
  else check('HM179-FEINT-ADDED', h.sub === '', h);
  if (ra && m) {
    await T(p, () => { const d = [...document.querySelectorAll('#rollModalBody .die, #rollModalBody [class*="die"]')].filter(x => x.offsetParent && /^\d+$/.test(x.textContent.trim())); d[d.length - 1].click(); }); await wait(300);
    const f = await T(p, () => ({total: +document.getElementById('rollTotalDisplay').textContent, sub: document.querySelector('#rollModalBody .hm179-sub').textContent}));
    const m2 = /^(\d+) rolled, \+(\d+)/.exec(f.sub);
    check('HM179-FOLLOWS-KEPT-DICE', !!m2 && f.total === +m2[1] + +m2[2], f);
  } else check('HM179-FOLLOWS-KEPT-DICE', true);
  await closeRoll(p); await wait(200);
  await openAttack(p);
  if (ra) { await p.click('.ra178-mv[data-move="damage"] .ra178-s:nth-child(2)'); await wait(200); }
  await rollGo(p); await p.waitForFunction(() => !!document.getElementById('hm179Ask'), null, {timeout: 10000}).catch(() => {});
  await p.click('.hm179-hit'); await wait(400);
  const d = await T(p, () => ({n: document.getElementById('rollModalNotation').textContent, next: (document.getElementById('hm179Next') || {innerText: ''}).innerText}));
  check('HM179-INCREASED-DAMAGE-DICE', ra ? d.n === '8k2' && /Increased Damage: \+2k0 for 2 Raises/.test(d.next) : d.n === '6k2', d);
  check('HM179-DICE-ONE-ROLL-ONLY', await T(p, () => window.__L5R_TEST__.HM179.pending === null));
  await closeRoll(p); await wait(200);
  await openAttack(p); await rollGo(p); await p.waitForFunction(() => !!document.getElementById('hm179Ask'), null, {timeout: 10000}).catch(() => {});
  await p.click('.hm179-miss'); await wait(300);
  check('HM179-MISS-CLOSES', !(await overlayOn(p, 'rollModalOverlay')));
  await T(p, () => { window.__L5R_TEST__.rollSkill('Athletics', 'Strength', 1).catch(() => {}); }); await waitOverlay(p, 'rollPreviewOverlay'); await rollGo(p); await settle(p);
  check('HM179-NOT-ON-SKILLS', await T(p, () => !document.getElementById('hm179Ask')));
  await closeRoll(p);
  check('HM179-NO-ERRORS', p.errors.length === 0, p.errors); // guard
  await c.close();
};

// ---------------- 17.10 — Ranged in the list ----------------
SECTIONS['17.10'] = async (b, sheet, check) => {
  const {c, p} = await open(b, true, sheet, 'mirumoto'); await mode(p, 'play'); await tab(p, 'Combat');
  check('RG1710-INSTALLED', await has(p, 'RG1710'));
  await T(p, () => { const S = window.__L5R_TEST__; const y = [...document.querySelectorAll('#weaponsBody tr')].find(t => t.querySelector('.wp-name').value === 'Yumi');
    if (S.HS176 && S.HS176.installed) S.HS176.place(y, 'main'); else if (S.OE175 && S.OE175.installed) S.OE175.equip(y); }); await wait(300);
  const yumi = async () => (await rowsOf(p, 'complex')).find(r => r.name === 'Yumi');
  const y0 = await yumi();
  check('RG1710-BOW-LINE', !!y0 && /Bow · range asked when you attack/.test(y0.text) && !y0.off, y0);
  await T(p, () => { document.getElementById('addEquip').click(); const tr = document.querySelector('#equipBody tr:last-child');
    const n = tr.querySelector('.eq-name'); n.value = 'Arrows — Willow Leaf'; n.dispatchEvent(new Event('input', {bubbles: true}));
    const q = tr.querySelector('.eq-qty'); q.value = '20'; q.dispatchEvent(new Event('input', {bubbles: true})); }); await wait(400);
  const y1 = await yumi();
  check('RG1710-ARROWS-LEFT', !!y1 && /Bow · Willow Leaf · 20 left · range asked when you attack/.test(y1.text), y1);
  await T(p, () => window.__L5R_TEST__.setCurrentStance('Full Attack')); await wait(400);
  const y2 = await yumi();
  check('RG1710-FULL-ATTACK-GREYED', !!y2 && y2.off && /Full Attack: no ranged attacks this round/.test(y2.text) && y2.buttons.every(x => x.dis), y2);
  const kat = (await rowsOf(p, 'complex')).find(r => r.name === 'Katana');
  check('RG1710-MELEE-UNTOUCHED', !kat || (!kat.off && kat.buttons.every(x => !x.dis)), kat);
  await T(p, () => window.__L5R_TEST__.setCurrentStance('Attack')); await wait(400);
  check('RG1710-BACK-IN-ATTACK', !(await yumi()).off);
  // Revision 1: cancelling the roll window gives the arrow back; a rolled attack still spends it.
  const shoot = async go => {
    await T(p, () => { const y = [...document.querySelectorAll('#weaponsBody tr')].find(t => t.querySelector('.wp-name').value === 'Yumi'); window.__L5R_TEST__.rollWeaponAttack(y).catch(() => {}); });
    for (let i = 0; i < 8 && !(await overlayOn(p, 'rollPreviewOverlay')); i++) {
      await T(p, () => { const ovs = [...document.querySelectorAll('[id$="Overlay"]')].filter(o => getComputedStyle(o).display !== 'none'); const o = ovs[ovs.length - 1]; if (!o) return;
        const bt = [...o.querySelectorAll('button')].filter(x => x.offsetParent && !x.disabled && !/cancel|close|×|✕/i.test(x.textContent) && !/in melee/i.test(x.textContent)); if (bt.length) bt[0].click(); });
      await wait(500); }
    const on = await overlayOn(p, 'rollPreviewOverlay'), mid = await T(p, () => window.__L5R_TEST__.getArrowQuantity('Willow Leaf'));
    if (go) { await rollGo(p); await closeRoll(p); } else await p.click('#rollPreviewCancel');
    await wait(500); await settle(p);
    return {on, mid, after: await T(p, () => window.__L5R_TEST__.getArrowQuantity('Willow Leaf')), line: ((await yumi()) || {}).text || ''}; };
  const a1 = await shoot(false);
  check('RG1710-CANCEL-GIVES-ARROW-BACK', a1.on && a1.mid === 19 && a1.after === 20 && /Willow Leaf · 20 left/.test(a1.line), a1);
  const a2 = await shoot(true);
  check('RG1710-ROLLED-ARROW-SPENT', a2.on && a2.mid === 19 && a2.after === 19 && /Willow Leaf · 19 left/.test(a2.line), a2);
  check('RG1710-NO-ERRORS', p.errors.length === 0 && p.dialogs.length === 0, {e: p.errors, d: p.dialogs}); // guard
  await c.close();
};

async function run(unitId, expectedFile, sheet) {
  const expected = JSON.parse(fs.readFileSync(expectedFile, 'utf8'));
  const {check, done} = L.checker(expected.checks);
  const info = L.sheetInfo(sheet || L.BUILD);
  console.log(`Phase 17 (Part H) ${unitId}: ${info.file} ${info.sha256} ${info.bytes}`);
  const b = await chromium.launch();
  try { await SECTIONS[unitId](b, info.file, check); }
  catch (e) { console.log('FAIL HARNESS-ERROR ' + String(e && e.stack || e).slice(0, 600)); }
  finally { await b.close(); }
  done();
}
module.exports = {run, SECTIONS};
