'use strict';
// Phase 18 (Part H), starting equipment, releases 18a and 18b: the checks of units 18.1-18.7 and 18.11-18.15, one section per unit. Each unit's
// own harness (<unit>/qa/*-harness.cjs) runs its section and pins its check ids (<unit>/qa/expected-checks.json).
//   node <unit harness> [sheet.html]     default: the Phase 0 build
// Opens the sheet from disk and makes a character the player's way: the Clan & School pickers with Apply Family and
// Apply School (flow.cjs), or the creation wizard; or imports kakita-old.json (a Kakita Bushi made on the live sheet
// before Phase 18) through the sheet's own Import. Phone 390 x 844 and laptop 1440 x 1000. Read only: writes nothing
// to the tree. Each unit's checks need only the units before it, so they pass on its own stage of the chain.
const L = require('./lib.cjs');
const F = require('./flow.cjs');
const {chromium, settle, wait, tab, mode, open} = L;

const T = (p, fn, arg) => p.evaluate(fn, arg);
const has = (p, tag) => T(p, t => !!(window.__L5R_TEST__[t] && window.__L5R_TEST__[t].installed), tag);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const names = list => list.map(x => x.name);
const checkLines = p => T(p, () => [...document.querySelectorAll('#validationReport .vr-row')].map(r => r.innerText.replace(/\s+/g, ' ').trim()));
const noErrors = (check, id, p) => check(id, p.errors.length === 0 && p.dialogs.length === 0, {e: p.errors, d: p.dialogs});
// Applies a School from whichever Clan (or Minor Clan) lists it (no Family), as a player picking it by hand would.
async function applyAnywhere(p, school) {
  const clan = await T(p, s => { const sel = document.getElementById('cfs_clan'), minor = document.getElementById('cfs_minorClan');
    const listed = () => [...document.getElementById('cfs_school').options].some(x => x.value === s);
    for (const o of [...sel.options]) { sel.value = o.value; sel.dispatchEvent(new Event('change', {bubbles: true}));
      if (listed()) return o.value;
      if (o.value === 'Minor Clan') for (const m of [...minor.options]) { minor.value = m.value; minor.dispatchEvent(new Event('change', {bubbles: true})); if (listed()) return m.value; } }
    return null; }, school);
  if (!clan) throw new Error('no Clan lists ' + school);
  await F.apply(p, null, null, school);
  return clan;
}

const SECTIONS = {};

// ---------------- 18.1 — The outfit reader ----------------
SECTIONS['18.1'] = async (b, sheet, check) => {
  const {c, p} = await open(b, true, sheet);
  check('OR181-INSTALLED', await has(p, 'OR181'));
  const all = await T(p, () => {
    const S = window.__L5R_TEST__, R = S.OR181, seen = new Set(), rows = [];
    const walk = v => { if (!v || typeof v !== 'object') return; if (Array.isArray(v)) { v.forEach(walk); return; }
      if (typeof v.name === 'string' && typeof v.outfit === 'string') { const k = v.name + '|' + v.outfit; if (!seen.has(k)) { seen.add(k); rows.push(v); } return; }
      Object.keys(v).forEach(k => walk(v[k])); };
    ['SCHOOL_LIBRARY', 'MINOR_CLAN_SCHOOL_LIBRARY', 'BROTHERHOOD_SCHOOL_LIBRARY', 'MISSING_BASIC_SCHOOL_DATA'].forEach(k => walk(S[k]));
    const kinds = {}, gear = [];
    rows.forEach(s => R.readOutfit(s.outfit).forEach(x => { kinds[x.kind] = (kinds[x.kind] || 0) + 1;
      if (x.kind === 'item' && /weapon|knife|knives|bow|armou?r|katana|wakizashi|daisho|spear|polearm|yari|\bjo\b|\bbo\b|shuriken|tsubute|fan|kama|tanto|ninja/i.test(x.line)) gear.push(s.name + ': ' + x.line); }));
    return {schools: rows.length, kinds, gear};
  });
  check('OR181-EVERY-SCHOOL-READ', all.schools === 105 && same(all.kinds, {choice: 93, item: 261, weapons: 110, koku: 82, armour: 16, zeni: 22}), all);
  check('OR181-NO-GEAR-LEFT-AS-ITEM', same(all.gear, ['Kakita Artisan [Artisan]: Fan']) || same(all.gear, ['Kakita Artisan: Fan']), all.gear);
  const r = await T(p, () => {
    const R = window.__L5R_TEST__.OR181;
    const w = line => { const x = R.read(line); return {kind: x.kind, w: (x.weapons || []).map(v => [v.key, v.name, v.notes || '']), arrows: x.arrows || 0}; };
    const ch = line => { const x = R.read(line); return x.choice ? {count: x.choice.count, skills: x.choice.skills, other: x.choice.other,
      fixed: x.choice.fixed.map(f => f.label), pool: R.pool(x.choice).map(g => g.skill)} : null; };
    const pick = (line, v) => { const x = R.pick(R.read(line).choice, v); return x ? {w: x.weapons.map(v => [v.key, v.name]), arrows: x.arrows || 0, armour: x.armour || null} : null; };
    const lib = window.__L5R_TEST__.WEAPON_LIBRARY;
    const any = R.read('any 1 weapon').choice;
    return {
      daisho: [w('Daisho'), w('daisho')], knife: w('Knife'), bow: [w('Bow and 20 arrows'), w('Bow')], magari: w('spear (magari-yari)'),
      nage: w('ten nage-yari'), pairJo: [ch('Bo (or pair of jo)'), pick('Bo (or pair of jo)', 'f:1')], twoKnives: [ch('any 1 weapon (or 2 Knives)'), pick('any 1 weapon (or 2 Knives)', 'f:0')],
      any: ch('any 1 weapon'), anyTotal: R.pool(any).reduce((n, g) => n + g.weapons.length, 0), libTotal: lib.filter(x => x.name !== 'Unarmed').length,
      anyHasUnarmed: R.pool(any).some(g => g.weapons.includes('Unarmed')),
      two: [ch('any 2 weapons'), ch('two other weapons')], spear: ch('any Spear'), heavyFan: ch('Heavy Weapon or War Fan'), shuriken: ch('6 Shuriken or Tsubute'),
      armour: R.read('Light Armor'), armourChoices: ['Light or Heavy Armor', 'Riding or Heavy Armor', 'Ashigaru or Light Armor'].map(l => R.read(l).choice.fixed.map(f => [f.label, f.armour && f.armour.tn, f.armour && f.armour.red])),
      money: [R.read('10 koku'), R.read('2 zeni'), R.read('Sturdy Clothing')].map(x => [x.kind, x.n === undefined ? null : x.n]),
      picks: [pick('any 1 weapon', 'w:Naginata'), pick('any 1 weapon', 'w:Unarmed'), pick('any Spear', 'w:Katana'), pick('any 1 weapon', 'o:Ono of my father'),
        pick('any Spear', 'o:Ono'), pick('Light or Heavy Armor', 'f:1')]
    };
  });
  check('OR181-DAISHO-TWO-SWORDS', r.daisho.every(x => x.kind === 'weapons' && same(x.w, [['Katana', 'Katana', ''], ['Wakizashi', 'Wakizashi', '']])), r.daisho);
  check('OR181-KNIFE-IS-TANTO', same(r.knife.w, [['Tanto', 'Tanto', '']]), r.knife);
  check('OR181-BOW-IS-YUMI-ARROWS-COUNTED', same(r.bow[0].w, [['Yumi', 'Yumi', '']]) && r.bow[0].arrows === 20 && same(r.bow[1].w, [['Yumi', 'Yumi', '']]) && r.bow[1].arrows === 0, r.bow);
  check('OR181-MAGARI-YARI-AS-YARI', same(r.magari.w, [['Yari', 'Magari-yari', '']]), r.magari);
  check('OR181-COUNT-IN-NOTES', same(r.nage.w, [['Nage-yari', 'Nage-yari', '10 carried']]), r.nage);
  check('OR181-PAIRS-AS-TWO', same(r.pairJo[0].fixed, ['Bo', 'Two Jo']) && same(r.pairJo[1].w, [['Jo', 'Jo'], ['Jo', 'Jo']]) &&
    same(r.twoKnives[0].fixed, ['Two Knives (Tanto)']) && r.twoKnives[0].other && same(r.twoKnives[1].w, [['Tanto', 'Tanto'], ['Tanto', 'Tanto']]), [r.pairJo, r.twoKnives]);
  check('OR181-ANY-WEAPON-EVERY-WEAPON', r.any.count === 1 && r.any.skills === null && r.any.other === true && r.anyTotal === r.libTotal && !r.anyHasUnarmed && r.anyTotal > 40,
    {any: r.any, n: r.anyTotal, lib: r.libTotal});
  check('OR181-TWO-PICKS', r.two.every(x => x.count === 2 && x.skills === null && x.other), r.two);
  check('OR181-NARROW-KINDS', same(r.spear.skills, ['Spears']) && same(r.spear.pool, ['Spears']) && !r.spear.other &&
    same(r.heavyFan.skills, ['Heavy Weapons']) && same(r.heavyFan.fixed, ['War Fan (Tessen)']) && same(r.shuriken.fixed, ['Shuriken (6 carried)', 'Tsubute (6 carried)']), [r.spear, r.heavyFan, r.shuriken]);
  check('OR181-ARMOUR-BOOK-NUMBERS', r.armour.kind === 'armour' && r.armour.armour.name === 'Light Armor' && r.armour.armour.tn === 5 && r.armour.armour.red === 3 &&
    same(r.armourChoices, [[['Light Armor', 5, 3], ['Heavy Armor', 10, 5]], [['Riding Armor', 4, 4], ['Heavy Armor', 10, 5]], [['Ashigaru Armor', 3, 1], ['Light Armor', 5, 3]]]), [r.armour, r.armourChoices]);
  check('OR181-MONEY-AND-ITEMS', same(r.money, [['koku', 10], ['zeni', 2], ['item', null]]), r.money);
  check('OR181-PICKS', same(r.picks[0].w, [['Naginata', 'Naginata']]) && r.picks[1] === null && r.picks[2] === null && same(r.picks[3].w, [['', 'Ono of my father']]) &&
    r.picks[4] === null && r.picks[5].armour && r.picks[5].armour.name === 'Heavy Armor', r.picks);
  noErrors(check, 'OR181-NO-ERRORS', p);
  await c.close();
};

// ---------------- 18.2 — Ashigaru and Riding armour ----------------
SECTIONS['18.2'] = async (b, sheet, check) => {
  const {c, p} = await open(b, true, sheet);
  await F.closeList(p);
  check('AT182-INSTALLED', await has(p, 'AT182'));
  const t = await T(p, () => { const A = window.__L5R_TEST__.AR177; const k = n => A.TYPES[n] ? [A.TYPES[n].tn, A.TYPES[n].red] : null;
    return {types: Object.keys(A.TYPES), n: ['Light', 'Heavy', 'Ashigaru', 'Riding'].map(k), of: [[3, 1], [4, 4], [5, 3], [10, 5], [7, 2]].map(x => A.typeOf(x[0], x[1]))}; });
  check('AT182-BOOK-NUMBERS', same(t.n, [[5, 3], [10, 5], [3, 1], [4, 4]]) && t.types.includes('Other'), t);
  check('AT182-TYPED-NUMBERS-READ', same(t.of, ['Ashigaru', 'Riding', 'Light', 'Heavy', 'Other']), t.of);
  await mode(p, 'management'); await tab(p, 'Equipment');
  await T(p, () => window.__L5R_TEST__.AR177.edit(-1)); await wait(250);
  const e = await T(p, () => { const s = document.querySelector('#stanceInfoBody select.ar177-type'); const body = document.getElementById('stanceInfoBody');
    s.value = 'Riding'; s.dispatchEvent(new Event('change'));
    const tn = document.querySelector('#stanceInfoBody .ar177-tn'), red = document.querySelector('#stanceInfoBody .ar177-red');
    return {opts: [...s.options].map(o => o.value), tn: tn.value, red: red.value, locked: tn.disabled && red.disabled, text: body.textContent}; });
  check('AT182-EDIT-OFFERS-BOTH', same(e.opts, ['Light', 'Heavy', 'Ashigaru', 'Riding', 'Other']) && e.tn === '4' && e.red === '4' && e.locked &&
    /Light, Heavy, Ashigaru and Riding use the book/.test(e.text), e);
  await T(p, () => { document.querySelector('#stanceInfoBody .ar177-name').value = 'Riding Armor'; document.querySelector('#stanceInfoBody .ar177-save').click(); }); await wait(300);
  const w = await T(p, () => { const S = window.__L5R_TEST__, A = S.AR177; const v = id => document.getElementById(id).value;
    const m = ctx => S.getPreRollModifiers(ctx).filter(x => /armour/i.test(x.label)).map(x => x.label + ' ' + x.totalDelta);
    return {state: JSON.parse(JSON.stringify(A.state)), fields: [v('f_armorName'), v('f_armorTN'), v('f_armorRed')],
      ag: m({kind: S.ROLL_KINDS.SKILL, skillName: 'Athletics', traitName: 'Agility'}), atk: m({kind: S.ROLL_KINDS.ATTACK, skillName: 'Kenjutsu', traitName: 'Agility'}),
      dmg: m({kind: S.ROLL_KINDS.DAMAGE, skillName: 'Kenjutsu', traitName: 'Agility'}), aw: m({kind: S.ROLL_KINDS.SKILL, skillName: 'Etiquette', traitName: 'Awareness'})}; });
  check('AT182-RIDING-WORN-WRITES', w.state.owned.length === 1 && w.state.owned[0].type === 'Riding' && w.state.worn === 0 && same(w.fields, ['Riding Armor', '4', '4']), w);
  check('AT182-RIDING-COUNTS-AS-HEAVY', same(w.ag, ['Riding armour -5']) && same(w.atk, ['Riding armour -5']) && !w.dmg.length && !w.aw.length, w);
  const a = await T(p, () => { const S = window.__L5R_TEST__, A = S.AR177; A.put(-1, {name: 'Ashigaru Armor', type: 'Ashigaru', tn: 3, red: 1});
    const i = A.state.owned.findIndex(x => x.type === 'Ashigaru'); A.state.worn = i; A.save(); A.writeFields(); S.recalcAll();
    const m = ctx => S.getPreRollModifiers(ctx).filter(x => /armour/i.test(x.label)).map(x => x.label);
    const data = JSON.parse(JSON.stringify(S.collectData())); S.applyData(data);
    return {fields: ['f_armorTN', 'f_armorRed'].map(id => document.getElementById(id).value), mods: m({kind: S.ROLL_KINDS.SKILL, skillName: 'Athletics', traitName: 'Agility'}),
      reload: A.state.owned.map(x => x.type + ' ' + x.tn + '/' + x.red), worn: A.worn() && A.worn().type}; });
  check('AT182-ASHIGARU-NO-RULE', same(a.fields, ['3', '1']) && !a.mods.length, a);
  check('AT182-RELOAD-KEEPS', same(a.reload, ['Riding 4/4', 'Ashigaru 3/1']) && a.worn === 'Ashigaru', a);
  noErrors(check, 'AT182-NO-ERRORS', p);
  await c.close();
};

// ---------------- 18.3 — The outfit where it belongs ----------------
SECTIONS['18.3'] = async (b, sheet, check) => {
  {
    const {c, p} = await open(b, true, sheet);
    await F.closeList(p);
    check('OP183-INSTALLED', await has(p, 'OP183'));
    await F.apply(p, 'Crane', 'Kakita', 'Kakita Bushi');
    const statusNow = await T(p, () => document.getElementById('statusMsg').textContent);
    const s = await F.state(p);
    check('OP183-WEAPONS-OWNED-NOT-EQUIPPED', same(s.weapons.map(w => [w.name, w.skill, w.on]), [['Katana', 'Kenjutsu', '0'], ['Wakizashi', 'Kenjutsu', '0']]), s.weapons);
    check('OP183-ARMOUR-OWNED-NOT-WORN', same(s.armour, {owned: [{name: 'Light Armor', type: 'Light', tn: 5, red: 3}], worn: -1}), s.armour);
    check('OP183-KOKU-IN-KOKU', s.koku === '10' && s.zeni === '0', [s.koku, s.zeni]);
    check('OP183-REST-IN-BELONGINGS', same(s.items.map(i => [i.name, i.qty, i.notes, i.school]), [['Sturdy Clothing', '1', 'Starting outfit', 'Kakita Bushi'],
      ['any 1 weapon', '1', 'Starting outfit', 'Kakita Bushi'], ['Traveling Pack', '1', 'Starting outfit', 'Kakita Bushi']]), s.items);
    check('OP183-STATUS-SAYS-WHERE', /outfit placed: 2 weapons, 1 armour, 10 koku, 3 lines in Belongings \(1 choice still open\)\.$/.test(statusNow) && !/outfit items added/.test(statusNow), statusNow);
    const rec = JSON.parse(s.receipt || 'null');
    check('OP183-RECEIPT', !!rec && rec.v === 1 && rec.school === 'Kakita Bushi' && same(rec.lines.map(l => l.line), ['Light Armor', 'Daisho', '10 koku']) && rec.lines[2].koku === 10, rec);
    await tab(p, 'Equipment');
    const eq = await T(p, () => ({equipped: document.getElementById('oe175Equipped').innerText.replace(/\s+/g, ' '), owned: document.getElementById('oe175Owned').innerText.replace(/\s+/g, ' '),
      armour: document.getElementById('ar177Armour').innerText.replace(/\s+/g, ' ')}));
    check('OP183-SHOWN-ON-EQUIPMENT', /Katana/.test(eq.owned) && /Wakizashi/.test(eq.owned) && /Light Armor/.test(eq.armour) && !/Katana/.test(eq.equipped), eq);
    // Koku the player already had stays; another School takes back exactly what this one gave.
    await T(p, () => { const k = document.getElementById('f_koku'); k.value = '13'; k.dispatchEvent(new Event('input', {bubbles: true})); });
    await F.apply(p, null, null, 'Daidoji Iron Warrior [Bushi]');
    const s2 = await F.state(p);
    check('OP183-ANOTHER-SCHOOL-TAKES-BACK', same(names(s2.weapons), ['Katana', 'Wakizashi']) && s2.armour.owned.length === 0 && s2.koku === '13' &&
      same(s2.items.map(i => i.name), ['Light or Heavy Armor', 'Sturdy Clothing', 'Heavy Weapon or Polearm', 'Traveling Pack']) && JSON.parse(s2.receipt).school === 'Daidoji Iron Warrior [Bushi]', s2);
    const re = await T(p, () => { const S = window.__L5R_TEST__; const d = JSON.parse(JSON.stringify(S.collectData())); const kept = d.fields.f_outfit183;
      S.applyData(d); const after = document.getElementById('f_outfit183').value;
      const old = JSON.parse(JSON.stringify(d)); delete old.fields.f_outfit183; S.applyData(old);
      return {kept: !!kept && kept === after, older: document.getElementById('f_outfit183').value}; });
    check('OP183-SAVED-AND-OPENED', re.kept && re.older === '', re);
    // A Hida Bushi's +1 Stamina makes Apply School's recalculation write a status of its own before Apply School's
    // message: the summary still takes the message's place (found in the device-round rehearsal, 17 December 2026).
    await F.apply(p, 'Crab', null, 'Hida Bushi');
    const hida = await T(p, () => document.getElementById('statusMsg').textContent);
    check('OP183-STATUS-AFTER-RECALC', /^Applied Hida Bushi: .*outfit placed: 2 weapons, 3 koku, 4 lines in Belongings \(2 choices still open\)\.$/.test(hida) && !/outfit items added/.test(hida), hida);
    noErrors(check, 'OP183-PHONE-NO-ERRORS', p);
    await c.close();
  }
  {
    const {c, p} = await open(b, false, sheet);
    await F.closeList(p);
    await applyAnywhere(p, 'Tsuruchi Archer [Bushi]');
    const s = await F.state(p);
    check('OP183-BOW-AND-ARROWS', same(s.weapons.map(w => [w.name, w.skill, w.on]), [['Yumi', 'Kyujutsu', '0'], ['Wakizashi', 'Kenjutsu', '0']]) &&
      s.items.some(i => i.name === 'Arrow — Willow Leaf' && i.qty === '20' && i.school === 'Tsuruchi Archer [Bushi]') && s.koku === '10' &&
      s.items.some(i => i.name === 'Ashigaru or Light Armor'), s);
    await applyAnywhere(p, 'Mantis Brawler [Bushi]');
    const m = await F.state(p);
    check('OP183-TWO-PICKS-TWO-LINES', same(m.items.map(i => i.name), ['Rugged Clothing', 'any 2 weapons (1 of 2)', 'any 2 weapons (2 of 2)', 'Traveling Pack']) &&
      same(names(m.weapons), ['Kama', 'Tanto']) && m.koku === '4' && !m.items.some(i => /^Arrow/.test(i.name)), m);
    const z = await T(p, () => { const S = window.__L5R_TEST__, O = S.OP183; const school = O.school();
      document.getElementById('equipBody').appendChild(S.makeEquipRow({name: '2 zeni', qty: 1, notes: 'Starting outfit', schoolGranted: school}));
      const before = document.getElementById('f_zeni').value; const moved = O.route(school);
      return {before, moved, after: document.getElementById('f_zeni').value, row: [...document.querySelectorAll('#equipBody .eq-name')].some(n => n.value === '2 zeni')}; });
    check('OP183-ZENI-IN-ZENI', z.before === '0' && z.moved === 1 && z.after === '2' && !z.row, z);
    noErrors(check, 'OP183-LAPTOP-NO-ERRORS', p);
    await c.close();
  }
};

// ---------------- 18.4 — The outfit step in the wizard ----------------
SECTIONS['18.4'] = async (b, sheet, check) => {
  for (const dev of ['phone', 'laptop']) {
    const D = dev.toUpperCase();
    const {c, p} = await open(b, dev === 'phone', sheet);
    check(`WO184-${D}-INSTALLED`, await has(p, 'WO184'));
    const w = await F.wizardTo(p, 'Kakita Aiko', 'Crane', 'Kakita', 'Kakita Bushi');
    const titles = await T(p, () => window.__L5R_TEST__.CW112.steps.map(s => s.title));
    check(`WO184-${D}-JUST-BEFORE-REVIEW`, titles[titles.length - 1] === 'Review' && titles[titles.length - 2] === 'Outfit' && titles.filter(t => t === 'Outfit').length === 1, titles);
    const reached = await F.wizardStep(p, w, 'Outfit');
    const v = await T(p, () => { const body = document.getElementById('cw112Body'); const sel = body.querySelector('.wo184-select');
      return {subs: [...body.querySelectorAll('.cw112-sub')].map(h => h.textContent), slots: [...body.querySelectorAll('.wo184-slot')].map(s => s.dataset.line),
        first: sel && sel.options[0].textContent, groups: sel ? [...sel.querySelectorAll('optgroup')].map(g => g.label) : [], last: sel && sel.options[sel.options.length - 1].textContent,
        list: [...body.querySelectorAll('.wo184-list li')].map(li => li.textContent), notes: [...body.querySelectorAll('.cw112-note')].map(n => n.textContent),
        later: !!body.querySelector('.wo184-later'), wide: document.documentElement.scrollWidth > innerWidth + 1,
        fits: [...body.querySelectorAll('.wo184-slot, .wo184-select')].every(e => e.getBoundingClientRect().right <= body.getBoundingClientRect().right + 1)}; });
    check(`WO184-${D}-TO-CHOOSE`, reached === 'Outfit' && same(v.subs, ['To choose', 'Already on your sheet']) && same(v.slots, ['any 1 weapon']) && v.first === 'Choose…' &&
      v.groups.length === 12 && v.groups[0] === 'Kenjutsu' && !v.groups.includes('Jiujutsu') && v.last === 'Something else…' && v.later, v);
    check(`WO184-${D}-ALREADY-ON-SHEET`, same(v.list, ['Weapons you own: Katana, Wakizashi', 'Armour you own: Light Armor', 'Koku: 10', 'Belongings: Sturdy Clothing, Traveling Pack']) &&
      v.notes.includes('Nothing is equipped yet: choose what you hold and wear on the Equipment page.'), v);
    check(`WO184-${D}-FITS`, !v.wide && v.fits, v);
    await w.next(); await settle(p);
    const n = await T(p, () => ({title: document.getElementById('cw112Title').textContent, next: document.getElementById('cw112Next').textContent,
      box: (document.getElementById('cw1122Open') || {}).textContent || ''}));
    check(`WO184-${D}-NEXT-ASKS-ONCE`, n.title === 'Outfit' && /Leave for later/.test(n.next) && /Still to choose: any 1 weapon/.test(n.box), n);
    if (dev === 'phone') {
      await p.selectOption('#cw112Body .wo184-select', 'w:Naginata'); await wait(300);
      const a = await T(p, () => { const body = document.getElementById('cw112Body'); return {done: (body.querySelector('.cw112-done') || {}).textContent || '',
        list: [...body.querySelectorAll('.wo184-list li')].map(li => li.textContent)}; });
      const s = await F.state(p);
      check('WO184-PHONE-PICK-PLACES', a.done === 'Nothing to choose: your whole outfit is on your sheet.' && a.list[0] === 'Weapons you own: Katana, Wakizashi, Naginata' &&
        same(s.weapons.map(x => [x.name, x.on]), [['Katana', '0'], ['Wakizashi', '0'], ['Naginata', '0']]) && !s.items.some(i => i.name === 'any 1 weapon'), {a, s});
      await w.next(); await settle(p);
      const r = await T(p, () => ({title: document.getElementById('cw112Title').textContent, text: document.getElementById('cw112Body').innerText}));
      check('WO184-PHONE-REVIEW-NOTHING-OPEN', r.title === 'Review' && /Skills/.test(r.text) && !/any 1 weapon/.test(r.text), r);
    } else {
      await p.selectOption('#cw112Body .wo184-select', 'o:'); await settle(p);
      await p.fill('#cw112Body .wo184-other-name', 'Ono of my father'); await p.click('#cw112Body .wo184-other-add'); await wait(300);
      const s = await F.state(p);
      check('WO184-LAPTOP-SOMETHING-ELSE', s.weapons.some(x => x.name === 'Ono of my father' && x.on === '0') && !s.items.some(i => i.name === 'any 1 weapon'), s.weapons);
    }
    noErrors(check, `WO184-${D}-NO-ERRORS`, p);
    await c.close();
  }
  // Leave for later: the line says so, Review lists it, and Choose now brings the box back.
  const {c, p} = await open(b, true, sheet);
  const w = await F.wizardTo(p, 'Kakita Aiko', 'Crane', 'Kakita', 'Kakita Bushi');
  await F.wizardStep(p, w, 'Outfit');
  await p.click('#cw112Body .wo184-later'); await wait(250);
  const left = await T(p, () => { const body = document.getElementById('cw112Body'); return {left: (body.querySelector('.wo184-left') || {}).textContent || '', select: !!body.querySelector('.wo184-select')}; });
  await w.next(); await settle(p);
  const r = await T(p, () => ({title: document.getElementById('cw112Title').textContent, text: document.getElementById('cw112Body').innerText}));
  check('WO184-LEAVE-FOR-LATER', /Left for later: the character check on Identity reminds you\./.test(left.left) && /Choose now/.test(left.left) && !left.select &&
    r.title === 'Review' && /Outfit: any 1 weapon\s+Still to choose/.test(r.text), {left, r});
  noErrors(check, 'WO184-LATER-NO-ERRORS', p);
  await c.close();
};

// ---------------- 18.5 — Outfit choices in the check ----------------
SECTIONS['18.5'] = async (b, sheet, check) => {
  const {c, p} = await open(b, true, sheet);
  await F.closeList(p);
  check('OC185-INSTALLED', await has(p, 'OC185'));
  await F.apply(p, 'Crane', 'Kakita', 'Kakita Bushi');
  await tab(p, 'Identity');
  const line = (await checkLines(p)).filter(t => /outfit choice/.test(t));
  check('OC185-CHECK-NAMES-IT', line.length === 1 && /Kakita Bushi: 1 outfit choice still open/.test(line[0]) && /Still to choose: any 1 weapon\./.test(line[0]) && /choose outfit$/i.test(line[0]), line);
  await mode(p, 'play');
  const play = await T(p, () => ({buttons: document.querySelectorAll('.oc185-open').length, line: [...document.querySelectorAll('#validationReport .vr-row')].some(r => /outfit choice/.test(r.textContent))}));
  check('OC185-PLAY-LINE-NO-BUTTON', play.buttons === 0 && play.line, play);
  await mode(p, 'management');
  await p.locator('.oc185-open').click(); await p.waitForSelector('#oc185Dialog[open]');
  const d = await T(p, () => { const dl = document.getElementById('oc185Dialog'); return {title: dl.querySelector('h2').textContent, slots: [...dl.querySelectorAll('.wo184-slot')].map(s => s.dataset.line),
    later: !!dl.querySelector('.wo184-later'), modal: dl.matches(':modal'), wide: dl.getBoundingClientRect().right <= innerWidth}; });
  check('OC185-WINDOW', d.title === 'Kakita Bushi — outfit' && same(d.slots, ['any 1 weapon']) && !d.later && d.modal && d.wide, d);
  await p.selectOption('#oc185Body .wo184-select', 'o:'); await p.fill('#oc185Body .wo184-other-name', 'Ono of my father'); await p.click('#oc185Body .wo184-other-add'); await wait(300);
  const inside = await T(p, () => document.getElementById('oc185Body').textContent);
  await p.click('#oc185Done'); await wait(300);
  const after = await T(p, () => ({open: !!document.getElementById('oc185Dialog'), focus: document.activeElement && document.activeElement.id,
    lines: [...document.querySelectorAll('#validationReport .vr-row')].filter(r => /outfit choice/.test(r.textContent)).length}));
  const s = await F.state(p);
  check('OC185-CHOSEN-PLACED', inside === 'Every outfit choice is made.' && !after.open && after.lines === 0 && s.weapons.some(w => w.name === 'Ono of my father' && w.on === '0') &&
    !s.items.some(i => i.name === 'any 1 weapon'), {inside, after, w: s.weapons});
  // While the wizard is open its Review lists the choice; the check leaves it out.
  const wiz = await T(p, () => { const S = window.__L5R_TEST__; const O = S.OP183; const tr = S.makeEquipRow({name: 'any 1 weapon', qty: 1, notes: 'Starting outfit', schoolGranted: O.school()});
    document.getElementById('equipBody').appendChild(tr); const out = S.validateCharacter().findings.filter(f => f.id === 'outfit-choices').length;
    const was = S.CW112.isOpen; S.CW112.isOpen = () => true; const during = S.validateCharacter().findings.filter(f => f.id === 'outfit-choices').length; S.CW112.isOpen = was;
    return {out, during}; });
  check('OC185-NOT-WHILE-WIZARD', wiz.out === 1 && wiz.during === 0, wiz);
  noErrors(check, 'OC185-NO-ERRORS', p);
  await c.close();
  // The wizard finished with the choice left for later: the check names it at once, with no other change to the sheet
  // (found in the device-round rehearsal, 17 December 2026: the check had been drawn while the wizard was open).
  {
    const {c, p} = await open(b, true, sheet);
    const w = await F.wizardTo(p, 'P18 Kakita Aiko', 'Crane', 'Kakita', 'Kakita Bushi');
    await F.wizardStep(p, w, 'Review'); await p.click('#cw112Next'); await wait(500);
    await mode(p, 'management'); await tab(p, 'Identity');
    const after = (await checkLines(p)).filter(t => /outfit choice/.test(t));
    check('OC185-AFTER-WIZARD', after.length === 1 && /Kakita Bushi: 1 outfit choice still open/.test(after[0]) && /choose outfit$/i.test(after[0]), after);
    await c.close();
  }
};

// ---------------- 18.6 — Sort my outfit ----------------
SECTIONS['18.6'] = async (b, sheet, check) => {
  {
    const {c, p} = await open(b, true, sheet, 'kakitaOld');
    check('SO186-INSTALLED', await has(p, 'SO186'));
    await mode(p, 'management'); await tab(p, 'Identity');
    const line = (await checkLines(p)).filter(t => /plain lines/.test(t));
    check('SO186-CHECK-OFFERS', line.length === 1 && /Your starting outfit is in Belongings as plain lines/.test(line[0]) &&
      /Sort it: weapons into Weapons you own, armour into Armour you own, koku into Koku\./.test(line[0]) && /sort my outfit$/i.test(line[0]), line);
    // One reminder: while Sort my outfit is offered, unit 18.5's "outfit choice still open" line waits.
    const choiceLines = (await checkLines(p)).filter(t => /outfit choice/.test(t));
    check('SO186-ONE-REMINDER', choiceLines.length === 0, choiceLines);
    await mode(p, 'play');
    const play = await T(p, () => document.querySelectorAll('.so186-open').length);
    await mode(p, 'management');
    check('SO186-MANAGE-ONLY', play === 0 && await T(p, () => document.querySelectorAll('.so186-open').length) === 1, play);
    await p.click('.so186-open'); await p.waitForSelector('#so186Dialog[open]');
    const win = await T(p, () => { const dl = document.getElementById('so186Dialog');
      return {title: dl.querySelector('h2').textContent, boxes: [...dl.querySelectorAll('.cw1121-slot')].map(b => ({line: b.querySelector('.cw1121-slot-label').textContent,
        ticks: [...b.querySelectorAll('label.so186-tick')].map(l => [l.textContent.trim(), l.querySelector('input').checked]), select: (b.querySelector('select') || {}).value,
        text: b.textContent})), fits: dl.getBoundingClientRect().right <= innerWidth && dl.scrollWidth <= dl.clientWidth + 1}; });
    check('SO186-WINDOW-SHOWS-WHERE', win.title === 'Sort your starting outfit' && same(win.boxes.map(x => x.line), ['Light Armor', 'Daisho', '10 koku', 'any 1 weapon', 'Sturdy Clothing, Traveling Pack']) &&
      same(win.boxes[0].ticks, [['Move to Armour you own', true]]) && same(win.boxes[1].ticks, [['Move to Weapons you own as a Katana and a Wakizashi', true]]) &&
      same(win.boxes[2].ticks, [['Add 10 to your Koku (now 0)', true], ['Already in my Koku', false]]) && win.boxes[3].select === '' && /Stay in Belongings/.test(win.boxes[4].text) && win.fits, win);
    await p.click('#so186Cancel'); await wait(250);
    const s0 = await F.state(p);
    check('SO186-CANCEL-CHANGES-NOTHING', s0.items.length === 6 && s0.weapons.length === 0 && s0.armour.owned.length === 0 && s0.koku === '0' && s0.receipt === '', s0);
    await p.click('.so186-open'); await p.waitForSelector('#so186Dialog[open]');
    await p.selectOption('#so186Body .so186-select', 'w:Bo');
    await p.click('#so186Done'); await wait(300);
    const s = await F.state(p);
    const left = (await checkLines(p)).filter(t => /plain lines|outfit choice/.test(t));
    check('SO186-DONE-SORTS', same(s.weapons.map(w => [w.name, w.on]), [['Katana', '0'], ['Wakizashi', '0'], ['Bo', '0']]) && same(s.armour, {owned: [{name: 'Light Armor', type: 'Light', tn: 5, red: 3}], worn: -1}) &&
      s.koku === '10' && same(s.items.map(i => i.name), ['Sturdy Clothing', 'Traveling Pack']) && left.length === 0 && JSON.parse(s.receipt).lines.length === 4, {s, left});
    noErrors(check, 'SO186-NO-ERRORS', p);
    await c.close();
  }
  {
    // A player who already added the Katana and the koku by hand: the Katana is not added twice, the koku not counted twice.
    const {c, p} = await open(b, false, sheet, 'kakitaOld');
    await mode(p, 'management'); await tab(p, 'Equipment');
    await T(p, () => { const q = document.getElementById('weaponQuickAdd'); q.value = 'Katana'; q.dispatchEvent(new Event('change', {bubbles: true}));
      const k = document.getElementById('f_koku'); k.value = '10'; k.dispatchEvent(new Event('input', {bubbles: true})); window.__L5R_TEST__.recalcAll(); });
    await tab(p, 'Identity');
    await p.click('.so186-open'); await p.waitForSelector('#so186Dialog[open]');
    const win = await T(p, () => [...document.querySelectorAll('#so186Dialog .cw1121-slot')].map(b => b.innerText.replace(/\s+/g, ' ').trim()));
    await T(p, () => { const box = [...document.querySelectorAll('#so186Dialog .so186-line')].find(b => b.dataset.line === 'Light Armor'); box.querySelector('.so186-move').checked = false; });
    await p.click('#so186Done'); await wait(300);
    const s = await F.state(p);
    check('SO186-ALREADY-OWNED-NOT-TWICE', /Move to Weapons you own as a Wakizashi/i.test(win[1]) && /Already owned: Katana\./.test(win[1]) &&
      same(names(s.weapons), ['Katana', 'Wakizashi']) && s.koku === '10' && s.items.some(i => i.name === 'Light Armor') && s.armour.owned.length === 0, {win, s});
    noErrors(check, 'SO186-LAPTOP-NO-ERRORS', p);
    await c.close();
  }
  {
    // Sorted with the choice left for later: the Sort line goes, and unit 18.5's line (when it is in) names the choice.
    const {c, p} = await open(b, true, sheet, 'kakitaOld');
    await mode(p, 'management'); await tab(p, 'Identity');
    await p.click('.so186-open'); await p.waitForSelector('#so186Dialog[open]');
    await p.click('#so186Done'); await wait(300);
    const has185 = await T(p, () => !!(window.__L5R_TEST__.OC185 && window.__L5R_TEST__.OC185.installed));
    const lines = (await checkLines(p)).filter(t => /plain lines|outfit choice/.test(t));
    check('SO186-THEN-THE-CHOICE', has185 ? (lines.length === 1 && /Kakita Bushi: 1 outfit choice still open/.test(lines[0]) && /choose outfit$/i.test(lines[0])) : lines.length === 0, {has185, lines});
    await c.close();
  }
};

// ---------------- 18.7 — Ruined City Survivor follows the outfit ----------------
SECTIONS['18.7'] = async (b, sheet, check) => {
  const {c, p} = await open(b, true, sheet);
  await F.closeList(p);
  check('RS187-INSTALLED', await has(p, 'RS187'));
  await F.apply(p, 'Crane', 'Kakita', 'Kakita Bushi');
  await T(p, () => { const S = window.__L5R_TEST__; const tr = [...document.querySelectorAll('#equipBody tr')].find(t => t.querySelector('.eq-name').value === 'any 1 weapon');
    S.OP183.choose(tr, 'w:Naginata'); });
  // The Disadvantage through the sheet's own picker and configuration window (Feature 4.5.40, Part I).
  await mode(p, 'management');
  const opts = await T(p, () => { const s = document.getElementById('disadvQuickAdd'); s.value = 'Ruined City Survivor'; s.dispatchEvent(new Event('change'));
    return [...document.querySelectorAll('#advConfigGrid input[name="d45-choice"]')].map(i => [i.value, i.closest('label') ? i.closest('label').textContent.trim() : '']); });
  check('RS187-EVERY-LINE-OFFERED', same(opts.map(o => o[0]), ['Light Armor', 'Sturdy Clothing', 'Daisho', 'any 1 weapon', 'Traveling Pack']) && /any 1 weapon: Naginata/.test(opts[3][1]), opts);
  const pickIt = v => T(p, v => { const i = [...document.querySelectorAll('#advConfigGrid input[name="d45-choice"]')].find(x => x.value === v); i.checked = true; window.__L5R_TEST__.confirmAdvConfigModal(); }, v);
  await pickIt('Daisho'); await pickIt('Light Armor'); await wait(300);
  const lost = await F.state(p);
  check('RS187-LOST-WHEREVER-THEY-WENT', same(names(lost.weapons), ['Naginata']) && lost.armour.owned.length === 0 && lost.koku === '0' &&
    same(lost.items.map(i => [i.name, i.qty]), [['Sturdy Clothing', '1'], ['Traveling Pack', '1']]), lost);
  const re = await T(p, () => { const S = window.__L5R_TEST__; const d = [...document.querySelectorAll('#disadvList .entry')].find(e => e.querySelector('.en-name').value === 'Ruined City Survivor');
    const cfg = S.readAdvConfig(d); const data = JSON.parse(JSON.stringify(S.collectData())); S.applyData(data); S.recalcAll();
    const d2 = [...document.querySelectorAll('#disadvList .entry')].find(e => e.querySelector('.en-name').value === 'Ruined City Survivor');
    return {value: cfg.value, marked: cfg.marked.map(m => m.name), cost: Number(d2.querySelector('.en-cost').value), still: S.readAdvConfig(d2).marked.length}; });
  check('RS187-SAVED-AND-OPENED', re.value === 'Daisho and Light Armor' && same(re.marked, ['Daisho', 'Light Armor', '10 koku']) && re.cost === 4 && re.still === 3, re);
  // Choosing again puts the first two back and takes the new ones: a Belongings line is marked Missing, as before.
  await T(p, () => { const S = window.__L5R_TEST__; S.openAdvConfigModal([...document.querySelectorAll('#disadvList .entry')].find(e => e.querySelector('.en-name').value === 'Ruined City Survivor')); });
  await pickIt('any 1 weapon'); await pickIt('Sturdy Clothing'); await wait(300);
  const again = await F.state(p);
  check('RS187-CHANGE-PUTS-BACK', same(names(again.weapons), ['Katana', 'Wakizashi']) && again.armour.owned.length === 1 && again.armour.worn === -1 && again.koku === '0' &&
    same(again.items.map(i => [i.name, i.qty, i.notes]), [['Sturdy Clothing', '0', 'Missing (Ruined City Survivor)'], ['Traveling Pack', '1', 'Starting outfit']]), again);
  // Money earned since stays when another School is applied: the lost koku is not taken back a second time.
  await T(p, () => { const k = document.getElementById('f_koku'); k.value = '7'; k.dispatchEvent(new Event('input', {bubbles: true})); });
  const back = await T(p, () => { const S = window.__L5R_TEST__; const r = JSON.parse(document.getElementById('f_outfit183').value);
    r.lines.slice().reverse().forEach(S.OP183.takeBack); return {koku: document.getElementById('f_koku').value, w: [...document.querySelectorAll('#weaponsBody .wp-name')].map(n => n.value)}; });
  check('RS187-LOST-NOT-TAKEN-TWICE', back.koku === '7' && same(back.w, []), back);
  noErrors(check, 'RS187-NO-ERRORS', p);
  await c.close();
};

// ================ Release 18b: one weapons list (units 18.11-18.15) ================
// A Kakita Bushi made the player's way (Apply Family, Apply School): Katana and Wakizashi owned, not equipped.
async function kakita(b, sheet, phone) {
  const {c, p} = await open(b, phone !== false, sheet);
  await F.closeList(p);
  await F.apply(p, 'Crane', 'Kakita', 'Kakita Bushi');
  await tab(p, 'Equipment');
  return {c, p};
}
const NB = ' ';
const ownRows = p => T(p, () => [...document.querySelectorAll('#oe175Owned .oe175-list > .oe175-own')].map(r => ({
  name: r.querySelector('.oe175-nm').firstChild.textContent, sub: (r.querySelector('.oe175-nm > small') || {}).textContent || '',
  buttons: [...r.querySelectorAll('button')].map(x => x.textContent), cls: r.className})));
const winOpen = p => T(p, () => { const o = document.getElementById('stanceInfoOverlay');
  return {shown: !!o && getComputedStyle(o).display !== 'none', title: document.getElementById('stanceInfoTitle').textContent, sub: document.getElementById('stanceInfoRing').textContent}; });
const closeWin = async p => { await T(p, () => { if (typeof window.__L5R_TEST__.closeStanceInfo === 'function') window.__L5R_TEST__.closeStanceInfo(); else document.getElementById('stanceInfoOverlay').style.display = 'none'; }); await wait(150); };
const weaponData = p => T(p, () => JSON.parse(JSON.stringify(window.__L5R_TEST__.collectData().weapons)));
const rowOf = (p, name) => T(p, n => { const tr = [...document.querySelectorAll('#weaponsBody tr')].find(t => t.querySelector('.wp-name').value === n); if (!tr) return null;
  const v = s => (tr.querySelector(s) || {}).value; return {name: v('.wp-name'), key: v('.wp-key'), skill: v('.wp-skill'), roll: v('.wp-roll'), dmg: v('.wp-dmg'), size: v('.wp-size'), notes: v('.wp-notes'),
    manualAttack: tr.dataset.manualAttack, manualDamage: tr.dataset.manualDamage, on: tr.dataset.oe175}; }, name);
const setAgility = (p, n) => T(p, n => { const e = document.getElementById('trait_agility'); e.value = String(n); e.dispatchEvent(new Event('input', {bubbles: true})); e.dispatchEvent(new Event('change', {bubbles: true})); window.__L5R_TEST__.recalcAll(); }, n);
// The lines of an element's text as the screen breaks them (no-break spaces read as spaces), at its own width or a set one.
const screenLines = (p, sel, width) => T(p, ([sel, width]) => { const el = typeof sel === 'string' ? document.querySelector(sel) : null; if (!el) return null;
  if (width) el.style.width = width + 'px';
  const lines = []; let top = null, cur = ''; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) for (let i = 0; i < n.length; i++) { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1); const q = r.getClientRects()[0];
    if (q && top !== null && q.top > top + 4) { lines.push(cur); cur = ''; } if (q && (top === null || q.top > top + 4)) top = q.top; cur += n.data[i]; }
  lines.push(cur); if (width) el.style.width = '';
  return lines.map(l => l.split(String.fromCharCode(160)).join(' ').trim()).filter(Boolean); }, [sel, width || 0]);
const openAdd = async p => { await p.evaluate(() => document.getElementById('oe175Owned').scrollIntoView({block: 'center'})); await p.locator('#oe175Owned .oe175-add').click(); await wait(300); };
const fits = p => T(p, () => { const body = document.getElementById('stanceInfoBody'), box = body.getBoundingClientRect();
  const out = [...body.querySelectorAll('button, input, select')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > box.right + 1 || r.left < box.left - 1); }).length;
  return {out, scroll: body.scrollWidth <= body.clientWidth + 1, page: document.documentElement.scrollWidth <= window.innerWidth}; });

// ---------------- 18.11 — The Add weapon window ----------------
SECTIONS['18.11'] = async (b, sheet, check) => {
  for (const phone of [true, false]) {
    const {c, p} = await kakita(b, sheet, phone);
    const tag = phone ? '' : '-LAPTOP';
    if (phone) check('AW1811-INSTALLED', await has(p, 'AW1811'));
    await openAdd(p);
    const w = await winOpen(p);
    const card = await T(p, () => ({open: document.getElementById('weaponsDetails').open, win: !!document.getElementById('aw1811Win')}));
    check('AW1811-OPENS-WINDOW' + tag, w.shown && w.title === 'Add weapon' && w.sub === 'Weapons you own' && card.win && card.open === false, {w, card});
    const f = await fits(p);
    check('AW1811-FITS' + tag, f.out === 0 && f.scroll && f.page, f);
    if (phone) {
      const all = await T(p, () => { const q = document.getElementById('weaponQuickAdd');
        return {list: [...document.querySelectorAll('#aw1811Win .aw1811-choice')].map(x => x.dataset.weapon),
          quick: [...q.querySelectorAll('option')].map(o => o.value).filter(Boolean),
          skills: [...document.querySelectorAll('#aw1811Win .aw1811-skill option')].map(o => o.value),
          groups: [...q.querySelectorAll('optgroup')].map(g => g.label),
          subs: Object.fromEntries([...document.querySelectorAll('#aw1811Win .aw1811-choice')].filter(x => ['Katana', 'Yumi', 'Blowgun'].includes(x.dataset.weapon)).map(x => [x.dataset.weapon, x.querySelector('small').textContent])),
          lib: window.__L5R_TEST__.WEAPON_LIBRARY ? window.__L5R_TEST__.WEAPON_LIBRARY.length : null}; });
      check('AW1811-EVERY-WEAPON-IN-ORDER', all.list.length > 40 && same(all.list, all.quick), {n: all.list.length, q: all.quick.length});
      check('AW1811-SKILL-LIST', same(all.skills, ['All Skills'].concat(all.groups)) && all.groups.length === 13, all.skills);
      check('AW1811-EACH-WEAPON-SAYS', same(all.subs, {Katana: 'Kenjutsu · Medium · 3k2', Yumi: 'Kyujutsu · Large · Str 3, Arrow', Blowgun: 'Ninjutsu · Medium · 0k0'}), all.subs);
      await p.selectOption('#aw1811Win .aw1811-skill', 'Kenjutsu'); await wait(150);
      const ken = await T(p, () => [...document.querySelectorAll('#aw1811Win .aw1811-choice')].map(x => x.dataset.weapon));
      await p.fill('#aw1811Win .aw1811-search', 'DACHI'); await wait(150);
      const both = await T(p, () => [...document.querySelectorAll('#aw1811Win .aw1811-choice')].map(x => x.dataset.weapon));
      await p.selectOption('#aw1811Win .aw1811-skill', 'All Skills'); await p.fill('#aw1811Win .aw1811-search', '  yari '); await wait(150);
      const yari = await T(p, () => [...document.querySelectorAll('#aw1811Win .aw1811-choice')].map(x => x.dataset.weapon));
      await p.fill('#aw1811Win .aw1811-search', 'zzz'); await wait(150);
      const none = await T(p, () => ({n: document.querySelectorAll('#aw1811Win .aw1811-choice').length, note: (document.querySelector('#aw1811Win .aw1811-none') || {}).textContent}));
      check('AW1811-SKILL-NARROWS', same(ken, ['Katana', 'Ninja-to', 'No-dachi', 'Parangu', 'Scimitar', 'Wakizashi']), ken);
      check('AW1811-SEARCH-ANY-PART', same(both, ['No-dachi']) && same(yari, ['Nage-yari', 'Yari']), {both, yari});
      check('AW1811-NOTHING-MATCHES', none.n === 0 && none.note === 'No weapon in the list matches.', none);
      await p.fill('#aw1811Win .aw1811-search', 'yari'); await wait(150);
      await p.locator('#aw1811Win .aw1811-choice[data-weapon="Yari"]').click(); await wait(400);
      const after = {w: await winOpen(p), row: await rowOf(p, 'Yari'), status: await T(p, () => document.getElementById('statusMsg').textContent), own: await ownRows(p)};
      check('AW1811-ADDS-OWNED-NOT-EQUIPPED', !after.w.shown && !!after.row && after.row.key === 'Yari' && after.row.skill === 'Spears' && after.row.size === 'Large' && after.row.on === '0' &&
        after.own.map(r => r.name).join() === 'Katana,Wakizashi,Yari' && /Added Yari\.$/.test(after.status), after);
      // The same row the Weapons card's own quick add makes.
      await T(p, () => { const q = document.getElementById('weaponQuickAdd'); q.value = 'Yari'; q.dispatchEvent(new Event('change', {bubbles: true})); }); await wait(300);
      const d = await weaponData(p);
      check('AW1811-SAME-AS-QUICK-ADD', d.length === 4 && same(d[2], d[3]), d.slice(2));
      await T(p, () => window.__L5R_TEST__.OE175.addWeapon()); await wait(200);
      const viaApi = await winOpen(p);
      check('AW1811-ADD-WEAPON-OPENS-IT', viaApi.shown && viaApi.title === 'Add weapon' && !!(await T(p, () => document.getElementById('aw1811Win'))), viaApi);
      await closeWin(p);
    }
    noErrors(check, 'AW1811-NO-ERRORS' + tag, p);
    await c.close();
  }
};

// ---------------- 18.12 — A weapon of your own ----------------
SECTIONS['18.12'] = async (b, sheet, check) => {
  const {c, p} = await kakita(b, sheet);
  check('OW1812-INSTALLED', await has(p, 'OW1812'));
  await openAdd(p);
  const foot = await T(p, () => { const last = document.querySelector('#aw1811Win .aw1811-list > :last-child');
    return {cls: last.className, text: last.firstChild.textContent, sub: last.querySelector('small').textContent}; });
  await p.fill('#aw1811Win .aw1811-search', 'zzz'); await wait(150);
  const footNone = await T(p, () => [...document.querySelectorAll('#aw1811Win .aw1811-list > *')].map(x => x.className.split(' ').pop()));
  check('OW1812-AT-THE-FOOT', /ow1812-other/.test(foot.cls) && foot.text === 'Something else…' && foot.sub === 'A weapon of your own: you give its Skill, dice and size' &&
    same(footNone, ['aw1811-none', 'ow1812-other']), {foot, footNone});
  await p.locator('#aw1811Win .ow1812-other').click(); await wait(250);
  const form = await T(p, () => ({title: document.getElementById('stanceInfoTitle').textContent, sub: document.getElementById('stanceInfoRing').textContent,
    labels: [...document.querySelectorAll('#ow1812Win .ar177-field > span')].map(x => x.textContent),
    skills: [...document.querySelectorAll('#ow1812Win .ow1812-skill option')].map(o => o.value),
    groups: [...document.querySelectorAll('#weaponQuickAdd optgroup')].map(g => g.label),
    sizes: [...document.querySelectorAll('#ow1812Win .ow1812-size option')].map(o => o.value), size: document.querySelector('#ow1812Win .ow1812-size').value,
    buttons: [...document.querySelectorAll('#ow1812Win button')].map(x => x.textContent)}));
  check('OW1812-FORM', form.title === 'Add weapon' && form.sub === 'A weapon of your own' && same(form.labels, ['Name', 'Skill', 'Attack', 'Damage', 'Size', 'Notes']) &&
    same(form.skills, form.groups) && same(form.sizes, ['Small', 'Medium', 'Large']) && form.size === 'Medium' && same(form.buttons, ['Save']), form);
  const before = (await weaponData(p)).length;
  await p.locator('#ow1812Win .ar177-save').click(); await wait(200);
  const need = await T(p, () => ({win: !!document.getElementById('ow1812Win'), need: !document.querySelector('#ow1812Win .ow1812-need').hidden}));
  check('OW1812-NEEDS-A-NAME', need.win && need.need && (await weaponData(p)).length === before, need);
  // Revision 1 (board card 1): centred above Save, 15 px, semibold, the wizard's maroon; the cursor in Name.
  const ms = await T(p, () => { const n = document.querySelector('#ow1812Win .ow1812-need'), cs = getComputedStyle(n), r = document.createRange(); r.selectNodeContents(n);
    const t = r.getBoundingClientRect(), box = document.getElementById('ow1812Win').getBoundingClientRect(), save = document.querySelector('#ow1812Win .ar177-save').getBoundingClientRect();
    return {size: cs.fontSize, weight: cs.fontWeight, color: cs.color, align: cs.textAlign, mid: Math.round((t.left + t.right) / 2 - (box.left + box.right) / 2), above: t.bottom <= save.top,
      focus: !!document.activeElement && document.activeElement.classList.contains('ow1812-name')}; });
  check('OW1812-NAME-MESSAGE-STANDS-OUT', ms.size === '15px' && ms.weight === '600' && ms.color === 'rgb(124, 38, 32)' && ms.align === 'center' && Math.abs(ms.mid) <= 2 && ms.above && ms.focus, ms);
  // Revision 1 (board card 3): Notes wraps and grows to show the whole note, and keeps it one line of text.
  const NOTE = 'A gift from my grandfather on my gempukku; it has never been drawn in anger, and I mean to keep it that way.';
  const nb = () => T(p, () => { const x = document.querySelector('#ow1812Win .ow1812-notes'); return {tag: x.tagName, h: Math.round(x.getBoundingClientRect().height), sh: x.scrollHeight, ch: x.clientHeight, v: x.value}; });
  const n0 = await nb();
  await p.fill('#ow1812Win .ow1812-notes', NOTE); await wait(100); const n1 = await nb();
  await p.locator('#ow1812Win .ow1812-notes').press('End'); await p.locator('#ow1812Win .ow1812-notes').press('Enter'); await wait(50); const n2 = await nb();
  await p.fill('#ow1812Win .ow1812-notes', 'one\ntwo'); await wait(50); const n3 = await nb();
  check('OW1812-NOTES-GROWS', n0.tag === 'TEXTAREA' && n0.h <= 46 && n1.h > 80 && n1.sh <= n1.ch + 1 && n1.v === NOTE && n2.v === NOTE && n3.v === 'one two' && n3.h <= 46, {n0, n1, n2, n3});
  await p.fill('#ow1812Win .ow1812-name', "Grandfather's no-dachi"); await p.selectOption('#ow1812Win .ow1812-skill', 'Kenjutsu');
  await p.fill('#ow1812Win .ow1812-attack', '6k3'); await p.fill('#ow1812Win .ow1812-damage', '5k2'); await p.selectOption('#ow1812Win .ow1812-size', 'Large');
  await p.fill('#ow1812Win .ow1812-notes', 'Forged by the Kakita'); await p.locator('#ow1812Win .ar177-save').click(); await wait(400);
  const row = await rowOf(p, "Grandfather's no-dachi");
  const st = await T(p, () => document.getElementById('statusMsg').textContent);
  check('OW1812-ADDS-OWNED-NOT-EQUIPPED', !!row && same(row, {name: "Grandfather's no-dachi", key: '', skill: 'Kenjutsu', roll: '6k3', dmg: '5k2', size: 'Large', notes: 'Forged by the Kakita',
    manualAttack: '1', manualDamage: '1', on: '0'}) && !(await winOpen(p)).shown && /Added Grandfather's no-dachi\.$/.test(st), {row, st});
  await setAgility(p, 5); await wait(200);
  const kept = await rowOf(p, "Grandfather's no-dachi"), kat = await rowOf(p, 'Katana');
  check('OW1812-ROLLS-WHAT-YOU-GAVE', kept.roll === '6k3' && kept.dmg === '5k2' && kat.roll === '6k5', {kept, kat});
  const re = await T(p, () => { const S = window.__L5R_TEST__; const d = JSON.parse(JSON.stringify(S.collectData())); S.applyData(d);
    const tr = [...document.querySelectorAll('#weaponsBody tr')].find(t => t.querySelector('.wp-name').value === "Grandfather's no-dachi");
    return tr ? [tr.querySelector('.wp-key').value, tr.querySelector('.wp-roll').value, tr.querySelector('.wp-dmg').value, tr.dataset.manualAttack, tr.dataset.manualDamage, tr.dataset.oe175] : null; });
  check('OW1812-SAVED-AND-OPENED', same(re, ['', '6k3', '5k2', '1', '1', '0']), re);
  noErrors(check, 'OW1812-NO-ERRORS', p);
  await c.close();
};

// ---------------- 18.13 — Each weapon's facts on its row ----------------
SECTIONS['18.13'] = async (b, sheet, check) => {
  const {c, p} = await kakita(b, sheet);
  check('WF1813-INSTALLED', await has(p, 'WF1813'));
  const r1 = await ownRows(p);
  const plain = s => s.split(NB).join(' ');
  check('WF1813-ATTACK-AND-DAMAGE-ON-THE-ROW', same(r1.map(r => plain(r.sub)), ['Kenjutsu · Attack 4k3 · Damage 5k2 · Medium', 'Kenjutsu · Attack 4k3 · Damage 4k2 · Range 20 ft · Medium']), r1);
  // Revision 1 (board card 2): each fact one piece kept whole, its "·" joined on; plain spaces only between pieces.
  const pieces = await T(p, () => [...document.querySelectorAll('#oe175Owned .oe175-list > .oe175-own')].map(r => [...r.querySelectorAll('.oe175-nm > small .wf1813-fact')].map(x => [x.textContent, getComputedStyle(x).display])));
  check('WF1813-EACH-FACT-KEPT-WHOLE', same(pieces[1].map(x => x[0]), ['Kenjutsu' + NB + '·', 'Attack' + NB + '4k3' + NB + '·', 'Damage' + NB + '4k2' + NB + '·', 'Range' + NB + '20' + NB + 'ft' + NB + '·', 'Medium']) &&
    pieces.every(r => r.length > 2 && r.every(x => x[1] === 'inline-block' && !x[0].includes(' '))), pieces);
  check('WF1813-NO-I-ON-THE-ROWS', !(await T(p, () => document.querySelector('#oe175Owned .oe175-list .sk-info-btn, #oe175Owned .oe175-list .wp-info-btn'))), null);
  await setAgility(p, 4); await wait(250);
  const r2 = await ownRows(p), kat = await rowOf(p, 'Katana');
  check('WF1813-FOLLOWS-THE-SHEET', plain(r2[0].sub) === 'Kenjutsu · Attack ' + kat.roll + ' · Damage ' + kat.dmg + ' · Medium' && kat.roll === '5k4', {r2: r2[0].sub, kat});
  // A bow (its arrow and range), a weapon with no damage dice, and a weapon of your own.
  await T(p, () => { const q = document.getElementById('weaponQuickAdd'); for (const n of ['Yumi', 'Blowgun', 'Naginata']) { q.value = n; q.dispatchEvent(new Event('change', {bubbles: true})); }
    const S = window.__L5R_TEST__; document.getElementById('weaponsBody').appendChild(S.makeWeaponRow({key: '', name: 'Heirloom blade', skill: 'Kenjutsu', size: 'Medium', roll: '', dmg: '4k2', manualAttack: false, manualDamage: true}));
    S.refreshAllWeaponRows(); S.recalcAll(); }); await wait(300);
  const r3 = await ownRows(p), yumi = await rowOf(p, 'Yumi'), blow = await rowOf(p, 'Blowgun'), nag = await rowOf(p, 'Naginata');
  const sub = n => plain((r3.find(r => r.name === n) || {}).sub || '');
  check('WF1813-A-BOW', sub('Yumi') === 'Kyujutsu · Attack ' + yumi.roll + ' · Damage ' + yumi.dmg + ' (Willow Leaf) · Range 250 ft · Large', {s: sub('Yumi'), yumi});
  check('WF1813-NO-DAMAGE-DICE', blow.dmg === '' && sub('Blowgun') === 'Ninjutsu · Attack ' + blow.roll + ' · Damage flat · Medium' &&
    sub('Naginata') === 'Polearms · Attack ' + nag.roll + ' · Damage ' + nag.dmg + ' · Large' && !!blow.roll && !!nag.dmg, [sub('Blowgun'), sub('Naginata'), blow, nag]);
  check('WF1813-YOUR-OWN-AS-TYPED', sub('Heirloom blade') === 'Kenjutsu · Damage 4k2 · Medium', sub('Heirloom blade'));
  // Revision 1 (device round check 13): in a column as narrow as 18.13 alone gives it on the iPhone (148 px beside Equip
  // and Remove), a fact moves to the next line whole; one wider than the column breaks only before its bracket; no line
  // starts with a "·" or a ")".
  const yi = r3.findIndex(r => r.name === 'Yumi') + 1;
  const narrow = await screenLines(p, '#oe175Owned .oe175-list > .oe175-own:nth-child(' + yi + ') .oe175-nm > small', 148);
  const all = [];
  for (let i = 1; i <= r3.length; i++) all.push(await screenLines(p, '#oe175Owned .oe175-list > .oe175-own:nth-child(' + i + ') .oe175-nm > small', 148));
  check('WF1813-NARROW-COLUMN', same(narrow, ['Kyujutsu · Attack ' + yumi.roll + ' ·', 'Damage ' + yumi.dmg, '(Willow Leaf) ·', 'Range 250 ft · Large']) &&
    all.every(ls => ls.every(l => !/^[·)]/.test(l))), {narrow, all});
  await T(p, () => window.__L5R_TEST__.OE175.handsWindow()); await wait(200);
  const hw = await T(p, () => [...document.querySelectorAll('#stanceInfoBody .oe175-hw .oe175-own .oe175-nm > small:not(.oe175-why)')].map(x => x.textContent));
  check('WF1813-HANDS-WINDOW-SAME-LINE', same(hw.slice(0, 2).map(plain), [plain(r3[0].sub), plain(r3[1].sub)]), hw);
  await closeWin(p);
  await T(p, () => document.getElementById('combatAttackInfoBtn').click()); await wait(250);
  const fw = await T(p, () => { const body = document.getElementById('stanceInfoBody'), box = document.getElementById('wf1813Rules');
    return {title: document.getElementById('stanceInfoTitle').textContent, first: body.firstChild && body.firstChild.nodeType === 3 ? body.firstChild.textContent.slice(0, 30) : '',
      last: body.lastElementChild === box, head: box && box.querySelector('.wf1813-head').textContent,
      names: box ? [...box.querySelectorAll('.wf1813-name')].map(x => x.textContent) : [], texts: box ? [...box.querySelectorAll('.wf1813-text')].map(x => x.textContent.length) : []}; });
  check('WF1813-OWN-RULES-AFTER-THE-SUMS', fw.title === 'Attack & Damage' && fw.first === 'Attack = Weapon Skill Rank + T' && fw.last && fw.head === 'Your weapons’ own rules' &&
    same(fw.names, ['Katana', 'Wakizashi', 'Yumi', 'Blowgun']) && fw.texts.every(n => n > 10), fw);
  await closeWin(p);
  await T(p, () => window.__L5R_TEST__.showCombatFormulaInfo('tn')); await wait(150);
  check('WF1813-TN-WINDOW-UNCHANGED', !(await T(p, () => document.getElementById('wf1813Rules'))), null);
  await closeWin(p);
  await T(p, () => { for (const tr of [...document.querySelectorAll('#weaponsBody tr')]) if (tr.querySelector('.wp-name').value !== 'Naginata') tr.remove(); window.__L5R_TEST__.recalcAll(); });
  await T(p, () => document.getElementById('combatAttackInfoBtn').click()); await wait(200);
  check('WF1813-NO-RULES-NO-LIST', !(await T(p, () => document.getElementById('wf1813Rules'))) && (await winOpen(p)).title === 'Attack & Damage', null);
  await closeWin(p);
  noErrors(check, 'WF1813-NO-ERRORS', p);
  await c.close();
};

// ---------------- 18.14 — Edit on each weapon ----------------
SECTIONS['18.14'] = async (b, sheet, check) => {
  const {c, p} = await kakita(b, sheet);
  check('EW1814-INSTALLED', await has(p, 'EW1814'));
  await T(p, () => { const S = window.__L5R_TEST__, tr = document.querySelector('#weaponsBody tr'); S.OE175.equip(tr); }); await wait(250);
  const rows = await T(p, () => [...document.querySelectorAll('#oe175Owned .oe175-list > .oe175-own')].map(r => ({cls: r.className,
    line: r.lastElementChild.className, btns: [...r.lastElementChild.querySelectorAll('button')].map(x => x.textContent), loose: [...r.children].filter(x => x.tagName === 'BUTTON').length})));
  check('EW1814-BUTTONS-UNDER-THE-NAME', rows.length === 2 && rows.every(r => /ar177-own/.test(r.cls) && /ar177-btns/.test(r.line) && r.loose === 0) &&
    same(rows[0].btns, ['Edit', 'Unequip', 'Remove']) && same(rows[1].btns, ['Edit', 'Equip', 'Remove']), rows);
  const edit = async i => { await p.locator('#oe175Owned .oe175-list > .oe175-own').nth(i).locator('.ew1814-btns button').first().click(); await wait(250); };
  const form = () => T(p, () => Object.fromEntries([...document.querySelectorAll('#ew1814Win .ar177-field')].map(f => { const x = f.querySelector('input, select, textarea'); return [f.querySelector('span').textContent, x.value + (x.placeholder ? '|' + x.placeholder : '')]; })));
  const fill = (cls, v) => p.fill('#ew1814Win .' + cls, v);
  const save = async () => { await p.locator('#ew1814Win .ar177-save').click(); await wait(350); };
  await edit(0);
  const f0 = await form(), w0 = await winOpen(p);
  check('EW1814-FORM', w0.title === 'Edit weapon' && w0.sub === 'Katana' && same(Object.keys(f0), ['Name', 'Skill', 'Attack', 'Damage', 'Size', 'Notes']) &&
    f0.Name === 'Katana|Weapon name' && f0.Skill === 'Kenjutsu' && f0.Attack === '|4k3' && f0.Damage === '|5k2' && f0.Size === 'Medium' &&
    same(await T(p, () => [...document.querySelectorAll('#ew1814Win .ar177-acts button')].map(x => x.textContent)), ['Save', 'Remove']), {f0, w0});
  // Revision 1 (board card 3): Notes wraps and grows to show the Katana's whole note; the window still fits the screen.
  const nt = await T(p, () => { const x = document.querySelector('#ew1814Win .ew1814-notes'), m = document.querySelector('#stanceInfoOverlay .roll-modal').getBoundingClientRect();
    const tr = document.querySelector('#weaponsBody tr');
    return {tag: x.tagName, h: Math.round(x.getBoundingClientRect().height), sh: x.scrollHeight, ch: x.clientHeight, same: x.value === tr.querySelector('.wp-notes').value, len: x.value.length,
      fits: m.top >= 0 && m.bottom <= window.innerHeight}; });
  check('EW1814-NOTES-SHOWS-ALL', nt.tag === 'TEXTAREA' && nt.len > 60 && nt.same && nt.h > 80 && nt.sh <= nt.ch + 1 && nt.fits, nt);
  const d0 = await weaponData(p);
  await save();
  check('EW1814-NOTHING-CHANGED-NOTHING-MOVES', same(await weaponData(p), d0), null);
  await edit(0);
  const nbox = '#ew1814Win .ew1814-notes';
  await p.locator(nbox).press('End'); await p.locator(nbox).press('Enter'); await wait(50);
  const kept = await T(p, s => document.querySelector(s).value, nbox);
  await p.fill(nbox, 'Short'); await wait(50);
  const short = await T(p, s => Math.round(document.querySelector(s).getBoundingClientRect().height), nbox);
  await closeWin(p);
  check('EW1814-NOTES-ONE-LINE-AND-SHRINKS', kept === (await rowOf(p, 'Katana')).notes && short <= 46 && same(await weaponData(p), d0), {kept, short});
  await edit(0); await fill('ew1814-attack', '6k3'); await save();
  const typed = await rowOf(p, 'Katana');
  await setAgility(p, 4); await wait(200);
  const typed2 = await rowOf(p, 'Katana'), sub1 = (await ownRows(p))[0].sub.split(NB).join(' ');
  check('EW1814-TYPED-IS-USED', typed.roll === '6k3' && typed.manualAttack === '1' && typed2.roll === '6k3' && /Attack 6k3/.test(sub1), {typed, typed2, sub1});
  await edit(0);
  const f1 = await form();
  await fill('ew1814-attack', ''); await save();
  const back = await rowOf(p, 'Katana');
  check('EW1814-EMPTY-IS-WORKED-OUT', f1.Attack === '6k3|5k4' && back.roll === '5k4' && back.manualAttack === '0', {f1, back});
  await edit(0); await fill('ew1814-name', "Grandfather's Katana"); await save();
  const named = await rowOf(p, "Grandfather's Katana");
  await setAgility(p, 3); await wait(200);
  const named2 = await rowOf(p, "Grandfather's Katana");
  check('EW1814-RENAMED-STAYS-THE-WEAPON', !!named && named.key === 'Katana' && named.skill === 'Kenjutsu' && named.roll === '5k4' && named2.roll === '4k3' && named2.dmg === '5k2' &&
    (await ownRows(p))[0].name === "Grandfather's Katana", {named, named2});
  await edit(1); await fill('ew1814-name', 'Tanto'); await save();
  const tanto = await rowOf(p, 'Tanto');
  check('EW1814-A-LIST-NAME-IS-THAT-WEAPON', !!tanto && tanto.key === 'Tanto' && tanto.skill === 'Knives' && tanto.size === 'Small', tanto);
  await T(p, () => { const S = window.__L5R_TEST__; document.getElementById('weaponsBody').appendChild(S.makeWeaponRow({key: '', name: 'Heirloom blade', skill: 'Kenjutsu', size: 'Medium', roll: '3k2', dmg: '4k2', manualAttack: true, manualDamage: true}));
    S.refreshAllWeaponRows(); S.recalcAll(); }); await wait(300);
  await edit(2);
  const f2 = await form(), t2 = await T(p, () => document.getElementById('stanceInfoBody').textContent);
  await fill('ew1814-damage', '5k3'); await save();
  const own = await rowOf(p, 'Heirloom blade');
  check('EW1814-YOUR-OWN-WEAPON', f2.Attack === '3k2' && f2.Damage === '4k2' && /A weapon of your own rolls the Attack and Damage you give it, as today\./.test(t2) &&
    own.dmg === '5k3' && own.manualDamage === '1' && own.key === '', {f2, own});
  await edit(2); await p.locator('#ew1814Win .ar177-remove').click(); await wait(250);
  const ask = await T(p, () => document.getElementById('appConfirmMsg').textContent);
  await p.locator('#appConfirmCancel').click(); await wait(250);
  const stays = !!(await rowOf(p, 'Heirloom blade'));
  await edit(2); await p.locator('#ew1814Win .ar177-remove').click(); await wait(250); await p.locator('#appConfirmOk').click(); await wait(350);
  check('EW1814-REMOVE-ASKS-FIRST', /^Remove Heirloom blade\?/.test(ask) && stays && !(await rowOf(p, 'Heirloom blade')) && (await ownRows(p)).length === 2, {ask, stays});
  const re = await T(p, () => { const S = window.__L5R_TEST__; const d = JSON.parse(JSON.stringify(S.collectData())); S.applyData(d);
    return [...document.querySelectorAll('#weaponsBody tr')].map(t => [t.querySelector('.wp-name').value, t.querySelector('.wp-key').value, t.querySelector('.wp-roll').value]); });
  check('EW1814-SAVED-AND-OPENED', same(re, [["Grandfather's Katana", 'Katana', '4k3'], ['Tanto', 'Tanto', re[1] && re[1][2]]]) && /k/.test(re[1][2]), re);
  noErrors(check, 'EW1814-NO-ERRORS', p);
  await c.close();
};

// ---------------- 18.15 — One weapons list ----------------
SECTIONS['18.15'] = async (b, sheet, check) => {
  for (const phone of [true, false]) {
    const {c, p} = await kakita(b, sheet, phone);
    const tag = phone ? '' : '-LAPTOP';
    if (phone) check('WL1815-INSTALLED', await has(p, 'WL1815'));
    const card = await T(p, () => { const d = document.getElementById('weaponsDetails');
      return {display: getComputedStyle(d).display, inPage: document.body.contains(d), rows: document.querySelectorAll('#weaponsBody tr').length,
        own: document.querySelectorAll('#oe175Owned .oe175-list > .oe175-own').length, scroll: document.documentElement.scrollWidth <= window.innerWidth}; });
    check('WL1815-ONE-LIST-ON-SCREEN' + tag, card.display === 'none' && card.inPage && card.rows === 2 && card.own === 2 && card.scroll, card);
    const i = await T(p, () => { const b = document.getElementById('combatAttackInfoBtn'), head = document.querySelector('#oe175Owned > .oe175-head');
      const r = b.getBoundingClientRect(), h = head.getBoundingClientRect();
      return {inHead: b.parentElement === head, end: Math.abs(r.right - h.right) <= 1, mid: r.top >= h.top - 1 && r.bottom <= h.bottom + 1, text: head.firstChild.textContent,
        label: b.getAttribute('aria-label'), title: b.getAttribute('title')}; });
    check('WL1815-I-ON-WEAPONS-YOU-OWN' + tag, i.inHead && i.end && i.mid && i.text === 'Weapons you own' && i.label === 'Attack & Damage information', i);
    if (phone) {
      await p.evaluate(() => document.getElementById('oe175Owned').scrollIntoView({block: 'center'}));
      await p.locator('#combatAttackInfoBtn').click(); await wait(250);
      const w = await winOpen(p);
      check('WL1815-I-OPENS-THE-SAME-WINDOW', w.shown && w.title === 'Attack & Damage' && w.sub === 'Weapons' && !!(await T(p, () => document.getElementById('wf1813Rules'))), w);
      const said = await T(p, () => document.getElementById('stanceInfoBody').firstChild.nodeValue);
      check('WL1815-WINDOW-SAYS-ONE-LIST', !/dropdown|typing over/.test(said) && said.startsWith('Attack = Weapon Skill Rank + Trait, keep Trait.') &&
        said.endsWith("A weapon added with + Add Weapon fills its DR, Size and Skill automatically; a number typed in Edit's Attack or Damage box is rolled exactly as typed."), said);
      await closeWin(p);
      await p.locator('#oe175Owned .oe175-list > .oe175-own').first().locator('button', {hasText: 'Remove'}).click(); await wait(250);
      const ask = await T(p, () => document.getElementById('appConfirmMsg').textContent);
      await p.locator('#appConfirmCancel').click(); await wait(200);
      check('WL1815-REMOVE-SAYS-ONE-LIST', ask === 'Remove Katana? It leaves Weapons you own.' && !!(await rowOf(p, 'Katana')), ask);
      await p.emulateMedia({media: 'print'});
      const pr = await T(p, () => getComputedStyle(document.getElementById('weaponsDetails')).display);
      await p.emulateMedia({media: 'screen'});
      check('WL1815-PRINT-KEEPS-THE-CARD', pr !== 'none', pr);
    }
    noErrors(check, 'WL1815-NO-ERRORS' + tag, p);
    await c.close();
  }
};

// ---------------- 18.16 — Buttons beside the name on wider screens ----------------
SECTIONS['18.16'] = async (b, sheet, check) => {
  const rowsOf = p => T(p, () => [...document.querySelectorAll('#oe175Owned .oe175-list > .oe175-own, #ar177Armour .ar177-own')].map(r => {
    const nm = r.querySelector('.oe175-nm'), bx = r.querySelector('.ar177-btns'), rr = r.getBoundingClientRect(), n = nm.getBoundingClientRect(), bb = bx ? bx.getBoundingClientRect() : null;
    return {list: r.closest('#ar177Armour') ? 'armour' : 'weapons', name: nm.firstChild.textContent, h: Math.round(rr.height),
      beside: !!bb && bb.left >= n.right - 1 && bb.top < n.bottom, under: !!bb && bb.top >= n.bottom - 1, inside: !!bb && bb.right <= rr.right + 1 && bb.left >= rr.left - 1,
      btns: bx ? [...bx.querySelectorAll('button')].map(x => { const q = x.getBoundingClientRect(); return [x.textContent, Math.round(q.left), Math.round(q.width)]; }) : []}; }));
  for (const view of ['phone', 'laptop', 'ipad']) {
    const {c, p} = await kakita(b, sheet, view === 'phone');
    if (view === 'ipad') { await p.setViewportSize({width: 768, height: 1024}); await wait(300); }
    if (view === 'phone') check('BB1816-INSTALLED', await has(p, 'BB1816'));
    // Three weapons (a Yumi added) with the Katana equipped, and the outfit's Light Armor.
    await T(p, () => { const S = window.__L5R_TEST__, q = document.getElementById('weaponQuickAdd'); q.value = 'Yumi'; q.dispatchEvent(new Event('change', {bubbles: true}));
      S.OE175.equip(document.querySelector('#weaponsBody tr')); }); await wait(400);
    const rows = await rowsOf(p), page = await T(p, () => document.documentElement.scrollWidth <= window.innerWidth);
    const lists = rows.map(r => r.list + ':' + r.name).join();
    if (view === 'phone') {
      check('BB1816-PHONE-BUTTONS-UNDER', lists === 'weapons:Katana,weapons:Wakizashi,weapons:Yumi,armour:Light Armor' && rows.every(r => r.under && r.inside) && page, rows);
      const facts = await T(p, () => { const s = document.querySelector('#ar177Armour .ar177-own .oe175-nm > small');
        return {cls: s.className, pieces: [...s.querySelectorAll('.bb1816-fact')].map(x => [x.textContent, getComputedStyle(x).display]), text: s.textContent.split(String.fromCharCode(160)).join(' ')}; });
      const lines = await screenLines(p, '#ar177Armour .ar177-own .oe175-nm > small');
      check('BB1816-ARMOUR-FACTS-WHOLE', facts.text === 'Light armour · +5 Armor TN · Reduction 3 · Athletics and Stealth TN +5' && facts.pieces.length === 4 && facts.pieces.every(x => x[1] === 'inline-block') &&
        same(lines, ['Light armour · +5 Armor TN · Reduction 3 ·', 'Athletics and Stealth TN +5']), {facts, lines});
      await T(p, () => window.__L5R_TEST__.AR177.wear(0)); await wait(300);
      const worn = await T(p, () => { const r = document.querySelector('#ar177Armour .ar177-own'); return {badge: (r.querySelector('.oe175-badge') || {}).textContent, n: r.querySelectorAll('.oe175-nm > small .bb1816-fact').length}; });
      check('BB1816-ARMOUR-REDRAWN', worn.badge === 'Worn' && worn.n === 4, worn);
    } else {
      const tag = view === 'laptop' ? 'LAPTOP' : 'IPAD';
      check('BB1816-' + tag + '-BUTTONS-BESIDE', lists === 'weapons:Katana,weapons:Wakizashi,weapons:Yumi,armour:Light Armor' && rows.every(r => r.beside && r.inside && r.btns.length === 3) && page &&
        (view === 'ipad' || rows.every(r => r.h <= 60)), rows);
      if (view === 'laptop') {
        const cols = [0, 1, 2].map(i => new Set(rows.map(r => r.btns[i][1])).size), widths = new Set(rows.flatMap(r => r.btns.map(x => x[2])));
        check('BB1816-LAPTOP-BUTTONS-IN-COLUMNS', cols.every(n => n === 1) && widths.size === 1 && [...widths][0] >= 88 &&
          same(rows.map(r => r.btns.map(x => x[0]).join('/')), ['Edit/Unequip/Remove', 'Edit/Equip/Remove', 'Edit/Equip/Remove', 'Edit/Wear/Remove']), {cols, widths: [...widths], rows});
      }
    }
    noErrors(check, 'BB1816-NO-ERRORS-' + view.toUpperCase(), p);
    await c.close();
  }
};

async function run(unitId, expectedFile, sheet) {
  const expected = JSON.parse(L.fs.readFileSync(expectedFile, 'utf8'));
  const {check, done} = L.checker(expected.checks);
  const info = L.sheetInfo(sheet || L.BUILD);
  console.log(`Phase 18 (Part H) ${unitId}: ${info.file} ${info.sha256} ${info.bytes}`);
  const b = await chromium.launch();
  try { await SECTIONS[unitId](b, info.file, check); }
  catch (e) { console.log('FAIL HARNESS-ERROR ' + String(e && e.stack || e).slice(0, 600)); }
  finally { await b.close(); }
  done();
}
module.exports = {run, SECTIONS};
