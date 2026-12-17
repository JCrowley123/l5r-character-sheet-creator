'use strict';
// Phase 18 (Part H), starting equipment, release 18a: the checks of units 18.1-18.7, one section per unit. Each unit's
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
