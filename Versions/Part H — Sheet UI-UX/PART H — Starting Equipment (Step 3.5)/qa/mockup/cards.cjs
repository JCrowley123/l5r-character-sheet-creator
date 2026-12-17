'use strict';
// Step 3.5 after Phase 15 (starting equipment), round 1 board pictures. Read-only towards the application: the live
// sheet is opened from its file in the project's test browser (phone, 390 x 844); nothing is written back.
// "Now" pictures are the live sheet as it is. "After" pictures are drawn in that same page, in the sheet's own
// materials: the wizard's own step and slot classes, the character check's own row, Phase 17's own Equipment cards
// filled through their own functions (OE175.equip, AR177.put) and the Weapons card's own quick add, and the School
// choices window (Phase 11.2.5, Part K) with its body replaced. The blue outline marks the place that changes.
//   sh run.sh cards.cjs <pictures folder>
const C = require('./common.cjs'); const {fs, path, chromium, settle, wait, tab, mode, open} = C;
const OUT = process.argv[2] || path.join(__dirname, 'pics');
fs.mkdirSync(OUT, {recursive: true});
const facts = {sha: C.sha, bytes: C.bytes, captured: new Date().toISOString(), shots: {}};
const RING = 'outline:3px solid #1d4fd6;outline-offset:2px;border-radius:6px';
async function shot(p, name, sel, pad) {
  const box = await p.evaluate(([s, pad]) => { const e = typeof s === 'string' ? document.querySelector(s) : null; if (!e) return null;
    e.scrollIntoView({block: 'start'}); const r = e.getBoundingClientRect();
    return {x: Math.max(0, r.x - pad), y: Math.max(0, r.y - pad), width: Math.min(innerWidth, r.width + 2 * pad), height: Math.min(innerHeight - Math.max(0, r.y - pad), r.height + 2 * pad)}; }, [sel, pad || 8]);
  if (!box) throw new Error('no element ' + sel);
  await settle(p);
  const file = path.join(OUT, name + '.png');
  await p.screenshot({path: file, clip: box});
  facts.shots[name] = {sel, box};
}
async function shotMany(p, name, sels, pad) {
  const box = await p.evaluate(([sels, pad]) => { const es = sels.map(s => document.querySelector(s)).filter(Boolean); if (!es.length) return null;
    es[0].scrollIntoView({block: 'start'}); const rs = es.map(e => e.getBoundingClientRect());
    const x = Math.max(0, Math.min(...rs.map(r => r.x)) - pad), y = Math.max(0, Math.min(...rs.map(r => r.y)) - pad);
    return {x, y, width: Math.min(innerWidth - x, Math.max(...rs.map(r => r.right)) + pad - x), height: Math.min(innerHeight - y, Math.max(...rs.map(r => r.bottom)) + pad - y)}; }, [sels, pad || 8]);
  if (!box) throw new Error('no elements ' + sels.join(' '));
  await settle(p); await p.screenshot({path: path.join(OUT, name + '.png'), clip: box}); facts.shots[name] = {sels, box};
}
async function hideFloating(p, on) {
  await p.evaluate(on => { document.querySelectorAll('body *').forEach(e => { if (e.closest('dialog')) return; const cs = getComputedStyle(e);
    if (on && (cs.position === 'fixed' || cs.position === 'sticky') && !e.dataset.mockHidden) { e.dataset.mockHidden = '1'; e.style.visibility = 'hidden'; }
    if (!on && e.dataset.mockHidden) { delete e.dataset.mockHidden; e.style.visibility = ''; } }); }, on);
}
async function view(p, name) { await settle(p); await p.screenshot({path: path.join(OUT, name + '.png')}); facts.shots[name] = {viewport: true}; }
const confirmIf = async p => { await wait(300); const ok = p.locator('#appConfirmOk'); if (await ok.isVisible().catch(() => false)) { await ok.click(); await wait(300); } };
const pick = async (p, id, label) => { const v = await p.evaluate(([id, label]) => { const s = document.getElementById(id); const o = [...s.options].find(o => o.textContent.trim() === label || o.value === label); return o ? o.value : null; }, [id, label]); if (v === null) throw new Error('no option ' + label + ' in ' + id); await p.selectOption('#' + id, v); await wait(300); };

// ---------- The wizard (Kakita Aiko) ----------
async function wizard(b) {
  const {c, p} = await open(b, true, null);
  const next = async () => { await p.waitForFunction(() => !document.getElementById('cw112Next').disabled); await p.click('#cw112Next'); };
  const title = () => p.evaluate(() => document.getElementById('cw112Title').textContent);
  const card = async text => { await p.locator('#cw112Body .cw112-card').filter({has: p.locator('.cw112-card-title', {hasText: new RegExp('^' + text + '$')})}).first().click(); };
  await p.evaluate(() => document.getElementById('cl11Toolbar').click());
  await p.click('#cl11Create'); await p.waitForFunction(() => !document.getElementById('cw112View').hidden);
  await p.fill('#cw112Name', 'Kakita Aiko'); await next();
  await card('Crane'); await next(); await card('Kakita'); await next(); await card('Kakita Bushi');
  await p.waitForFunction(s => window.__L5R_TEST__.CW112.appliedSchool() === s && !window.__L5R_TEST__.CW112.busy, 'Kakita Bushi');
  await wait(400);
  // Now, card 1: the School step, where the outfit is a line of text today.
  const outfitLine = await p.evaluate(ring => { const all = [...document.querySelectorAll('#cw112Body *')].filter(e => e.children.length === 0 && /Light Armor, Sturdy Clothing, Daisho/.test(e.textContent));
    const e = all[0]; if (!e) return null; const host = e.previousElementSibling ? e.parentElement : e; e.style.cssText += ';' + ring; if (e.previousElementSibling) e.previousElementSibling.style.cssText += ';' + ring; e.scrollIntoView({block: 'center'}); return e.textContent; }, RING);
  facts.wizardOutfitLine = outfitLine;
  await view(p, 'n1-wizard-school');
  facts.steps = await p.evaluate(() => window.__L5R_TEST__.CW112.steps.map(s => s.title));
  // To the Skills step: its slot is the shape the Outfit step's pickers reuse.
  for (let i = 0; i < 6 && (await title()) !== 'Skills'; i++) await next();
  const slot = await p.evaluate(() => { const s = document.querySelector('.cw1121-slot'); return s ? s.outerHTML : ''; });
  facts.slotHtml = slot.length;
  // After, card 1: the Outfit step, drawn in the wizard's own step (title, intro, slots, notes).
  await p.evaluate(([ring]) => {
    const body = document.getElementById('cw112Body');
    document.getElementById('cw112Title').textContent = 'Outfit';
    const prog = document.querySelector('#cw112View .cw112-progress'); if (prog) prog.textContent = 'New character · Step 8 of 9';
    const intro = document.querySelector('#cw112View .cw112-intro'); if (intro) intro.textContent = 'Your School’s outfit. Choose what it lets you choose; everything else is already on your sheet.';
    const slotProto = document.querySelector('.cw1121-slot');
    const mk = (label, opts, later) => {
      const s = slotProto ? slotProto.cloneNode(false) : document.createElement('div'); s.className = 'cw1121-slot'; s.innerHTML = '';
      const l = document.createElement('p'); l.className = 'cw1121-slot-label'; l.textContent = label; s.appendChild(l);
      const sel = document.createElement('select'); sel.className = 'cw1121-select'; opts.forEach(o => { const op = document.createElement('option'); op.textContent = o; sel.appendChild(op); }); s.appendChild(sel);
      if (later) { const b = document.createElement('button'); b.type = 'button'; b.className = 'ghost'; b.textContent = 'Leave for later'; b.style.marginTop = '6px'; s.appendChild(b); }
      return s; };
    body.innerHTML = '';
    const h = t => { const e = document.createElement('p'); e.className = 'cw112-sub'; e.textContent = t; e.style.fontWeight = '600'; return e; };
    const choose = document.createElement('div'); choose.style.cssText = ring + ';padding:6px';
    choose.appendChild(h('To choose'));
    choose.appendChild(mk('any 1 weapon', ['— choose a weapon —'], true));
    body.appendChild(choose);
    body.appendChild(h('Already on your sheet'));
    const rows = [['Weapons you own', 'Katana and Wakizashi (your Daisho)'], ['Armour you own', 'Light Armor, worn'], ['Koku', '10'], ['Belongings', 'Sturdy Clothing, Traveling Pack']];
    const ul = document.createElement('ul'); ul.style.cssText = 'padding-left:18px;margin:4px 0;display:flex;flex-direction:column;gap:4px';
    rows.forEach(r => { const li = document.createElement('li'); const b = document.createElement('b'); b.textContent = r[0] + ': '; li.appendChild(b); li.appendChild(document.createTextNode(r[1])); ul.appendChild(li); });
    body.appendChild(ul);
    const note = document.createElement('p'); note.className = 'cw112-note'; note.textContent = 'A choice left for later stays in the character check on Identity, to choose in Manage.'; body.appendChild(note);
    document.getElementById('cw112View').scrollTop = 0; body.scrollIntoView({block: 'start'});
  }, [RING]);
  await view(p, 'a1-wizard-outfit');
  facts.wizardErrors = p.errors;
  await c.close();
}

// ---------- The sheet (Kakita Bushi applied by hand) ----------
async function sheet(b) {
  const {c, p} = await open(b, true, null);
  await p.evaluate(() => { const v = document.getElementById('cl11View'); if (v && getComputedStyle(v).display !== 'none' && window.__L5R_TEST__.CL11.close) window.__L5R_TEST__.CL11.close(); });
  await mode(p, 'management'); await tab(p, 'Clan & School');
  await pick(p, 'cfs_clan', 'Crane'); await pick(p, 'cfs_family', 'Kakita'); await p.click('#cfs_applyFamily'); await confirmIf(p);
  await pick(p, 'cfs_school', 'Kakita Bushi'); await p.click('#cfs_applySchool'); await confirmIf(p);
  await p.evaluate(() => { const e = document.getElementById('f_name'); e.value = 'Kakita Aiko'; e.dispatchEvent(new Event('input', {bubbles: true})); window.__L5R_TEST__.recalcAll(); });
  facts.itemsNow = await p.evaluate(() => [...document.querySelectorAll('#equipBody tr')].map(t => [t.querySelector('.eq-name').value, t.querySelector('.eq-qty').value, t.querySelector('.eq-notes').value]));
  facts.kokuNow = await p.evaluate(() => document.getElementById('f_koku').value);
  // Now, card 4: the character check's open Skill choice, with its Manage button.
  await tab(p, 'Identity');
  await p.evaluate(() => { if (typeof window.__L5R_TEST__.renderValidationReport === 'function') window.__L5R_TEST__.renderValidationReport(); });
  await wait(300);
  facts.checkRows = await p.evaluate(() => [...document.querySelectorAll('#validationReport .vr-row')].map(r => r.textContent.trim().slice(0, 160)));
  const sc8Row = '#validationReport .vr-row:has(.sc8-open)';
  await p.evaluate(([s, ring]) => { const r = document.querySelector(s); if (r) r.style.cssText += ';' + ring; }, [sc8Row, RING]);
  await shot(p, 'n4-check-skill', sc8Row, 40);
  // After, card 4: the same row's shape for an open outfit choice.
  await p.evaluate(([s, ring]) => { const r = document.querySelector(s); r.style.outline = ''; const n = r.cloneNode(true); n.id = 'mockOutfitRow';
    const t = n.querySelector('.vr-text'); const btn = n.querySelector('.sc8-open');
    const strong = t.querySelector('strong,b,.vr-title');
    t.textContent = ''; const ti = document.createElement('strong'); ti.textContent = 'Kakita Bushi: 1 outfit choice still open'; t.appendChild(ti);
    t.appendChild(document.createElement('br')); t.appendChild(document.createTextNode('Still to choose: any 1 weapon. Choose it as this School’s outfit in Manage.'));
    btn.textContent = 'Choose outfit'; t.appendChild(btn); n.style.cssText += ';' + ring; r.after(n); }, [sc8Row, RING]);
  await shot(p, 'a4-check-outfit', '#mockOutfitRow', 40);
  await p.evaluate(() => { const n = document.getElementById('mockOutfitRow'); if (n) n.remove(); });
  // Now, cards 5, 7 and 8: Equipment today. The outfit is all in Belongings; nothing owned; Koku empty.
  await tab(p, 'Equipment');
  const ids = await p.evaluate(() => { const T = window.__L5R_TEST__; const eq = document.getElementById('equipTable'); const host = eq && eq.parentElement; if (host) host.id = 'mockItems';
    const k = document.getElementById('f_koku'); const kh = k && k.closest('.grid'); if (kh) kh.id = 'mockMoney';
    return {items: host ? host.id : null, money: kh ? kh.id : null}; });
  const CARDS = ['#oe175Equipped', '#oe175Owned', '#ar177Armour'];
  facts.equipIds = ids;
  const ringRows = names => p.evaluate(([names, ring]) => { document.querySelectorAll('#equipBody tr').forEach(t => { t.style.outline = ''; if (names.includes(t.querySelector('.eq-name').value)) t.style.cssText += ';' + ring.replace('border-radius:6px', ''); }); }, [names, RING]);
  await hideFloating(p, true);
  await ringRows(['Light Armor', 'Daisho', 'any 1 weapon']);
  await shot(p, 'n5-items', '#' + ids.items, 6);
  await shotMany(p, 'n5-owned', CARDS, 6);
  await shotMany(p, 'n6-equipped', ['#oe175Equipped'], 6);
  await shotMany(p, 'n7-owned', ['#oe175Owned'], 6);
  await ringRows(['Daisho']); await shot(p, 'n7-items', '#' + ids.items, 6);
  await ringRows(['10 koku']);
  await shot(p, 'n8-items', '#' + ids.items, 6);
  await p.evaluate(ring => { const k = document.getElementById('f_koku'); k.style.cssText += ';' + ring; }, RING);
  await shot(p, 'n8-money', '#' + ids.money, 10);
  // Card 15 Now and After: the older character's window, drawn in Phase 11.2.5's School choices window.
  await ringRows([]); await hideFloating(p, false);
  await p.evaluate(() => { document.getElementById('f_koku').style.outline = ''; });
  await tab(p, 'Identity');
  await p.evaluate(() => { const b = document.querySelector('#validationReport .sc8-open'); if (b) b.click(); });
  await p.waitForSelector('#sc8Dialog[open]');
  await p.evaluate(() => {
    document.getElementById('sc8Title').textContent = 'Sort your starting outfit';
    [...document.querySelectorAll('#sc8Dialog p')].filter(x => !x.closest('#sc8Body')).forEach(x => x.remove());
    const body = document.getElementById('sc8Body'); body.textContent = '';
    const intro = document.createElement('p'); intro.className = 'cw112-note'; intro.textContent = 'Your School’s outfit is in Belongings as plain lines. Each line below shows where it belongs. Nothing changes until you press Done.'; body.appendChild(intro);
    const row = (label, html) => { const d = document.createElement('div'); d.className = 'cw1121-slot'; const l = document.createElement('p'); l.className = 'cw1121-slot-label'; l.textContent = label; d.appendChild(l);
      const w = document.createElement('div'); w.innerHTML = html; d.appendChild(w); body.appendChild(d); };
    row('Light Armor', '<label><input type="checkbox" checked> Move to Armour you own, and wear it</label>');
    row('Daisho', '<label><input type="checkbox" checked> Move to Weapons you own as a Katana and a Wakizashi</label>');
    row('any 1 weapon', '<select class="cw1121-select"><option>— choose a weapon —</option></select> <button type="button" class="ghost">Leave for later</button>');
    row('10 koku', '<label><input type="radio" name="mk" checked> Add 10 to your Koku (now 0)</label><br><label><input type="radio" name="mk"> Already in my Koku</label>');
    row('Sturdy Clothing, Traveling Pack', '<span>Stay in Belongings</span>');
  });
  await wait(200);
  await shot(p, 'a15-sort-window', '#sc8Dialog', 4);
  await p.evaluate(() => { const d = document.getElementById('sc8Done'); if (d) d.click(); });
  await wait(300);
  // After, cards 5, 6, 7 and 8: what the outfit would put where, done with the sheet's own functions.
  await tab(p, 'Equipment');
  facts.after = await p.evaluate(async () => { const T = window.__L5R_TEST__;
    [...document.querySelectorAll('#equipBody tr')].forEach(t => { if (['Light Armor', 'Daisho', 'any 1 weapon', '10 koku'].includes(t.querySelector('.eq-name').value)) t.remove(); });
    const add = n => { const s = document.getElementById('weaponQuickAdd'); s.value = n; s.dispatchEvent(new Event('change', {bubbles: true})); };
    add('Katana'); add('Wakizashi');
    const kat = [...document.querySelectorAll('#weaponsBody tr')].find(t => t.querySelector('.wp-name').value === 'Katana'); if (kat) T.OE175.equip(kat);
    T.AR177.put(-1, {name: 'Light Armor', type: 'Light'});
    const k = document.getElementById('f_koku'); k.value = '10'; k.dispatchEvent(new Event('input', {bubbles: true}));
    T.recalcAll(); await new Promise(r => setTimeout(r, 300));
    return {weapons: [...document.querySelectorAll('#weaponsBody tr')].map(t => [t.querySelector('.wp-name').value, t.dataset.oe175]), armour: T.AR177.state, tn: document.getElementById('f_currentTN') ? document.getElementById('f_currentTN').value : null,
      items: [...document.querySelectorAll('#equipBody tr')].map(t => t.querySelector('.eq-name').value)}; });
  const ringOnly = sels => p.evaluate(([sels, ring]) => { ['#oe175Equipped', '#oe175Owned', '#ar177Armour'].forEach(s => { const e = document.querySelector(s); if (e) e.style.outline = ''; });
    sels.forEach(s => { const e = document.querySelector(s); if (e) e.style.cssText += ';' + ring; }); }, [sels, RING]);
  await p.evaluate(() => window.__L5R_TEST__.OE175.render()); await hideFloating(p, true);
  await ringOnly(['#oe175Owned', '#ar177Armour']); await shotMany(p, 'a5-owned', ['#oe175Owned', '#ar177Armour'], 6);
  await ringOnly(['#oe175Owned']); await shotMany(p, 'a7-owned', ['#oe175Owned'], 6);
  await ringOnly(['#oe175Equipped']); await shotMany(p, 'a6-equipped', ['#oe175Equipped'], 6);
  await ringOnly([]);
  await shot(p, 'a5-items', '#' + ids.items, 6);
  await p.evaluate(ring => { const k = document.getElementById('f_koku'); k.style.cssText += ';' + ring; }, RING);
  await shot(p, 'a8-money', '#' + ids.money, 10);
  facts.sheetErrors = p.errors; facts.dialogs = p.dialogs;
  await c.close();
}

(async () => {
  const b = await chromium.launch();
  try { await wizard(b); } catch (e) { facts.wizardFailure = String(e && e.stack || e); }
  try { await sheet(b); } catch (e) { facts.sheetFailure = String(e && e.stack || e); }
  await b.close();
  fs.writeFileSync(path.join(__dirname, 'cards.json'), JSON.stringify(facts, null, 1) + '\n');
  console.log(JSON.stringify({wizardFailure: facts.wizardFailure, sheetFailure: facts.sheetFailure, shots: Object.keys(facts.shots), equipIds: facts.equipIds, after: facts.after, items: facts.itemsNow, koku: facts.kokuNow, steps: facts.steps, errors: [facts.wizardErrors, facts.sheetErrors]}, null, 0).slice(0, 3000));
})();
