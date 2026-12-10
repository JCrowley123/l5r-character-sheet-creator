'use strict';
// Phase 16 (Part H), the stats header: the checks of units 16.1-16.8, one section per unit. Each unit's own harness
// (<unit>/qa/*-harness.cjs) runs its section and pins its check ids (<unit>/qa/expected-checks.json).
//   node <unit harness> [sheet.html]     default: the Phase 0 build
// Opens the sheet from disk with the dense test character (Release 15a A03's fixture, a Kuni Shugenja) through the
// sheet's own Import; phone 390 x 844 and laptop 1440 x 1000. Read only: writes nothing to the tree.
// A check marked "guard" must pass with the unit removed as well (qa/build/without-each.py).
const L = require('./lib.cjs');
const {fs, path, chromium, settle, wait, tab, mode, open} = L;

const T = p => p.evaluate(() => Object.keys(window.__L5R_TEST__ || {}));
const clearStatus = p => p.evaluate(() => { const s = document.getElementById('statusMsg'); if (s) s.textContent = ''; });
const setWounds = (p, n) => p.evaluate(n => { const e = document.getElementById('f_woundsTaken'); e.value = String(n);
  e.dispatchEvent(new Event('input', {bubbles: true})); e.dispatchEvent(new Event('change', {bubbles: true})); }, n);
const fight = (p, on) => p.evaluate(on => { const t = document.getElementById('combatActiveToggle'); if (t.checked !== on) t.click(); }, on);
const cell = (p, stat) => p.evaluate(s => { const c = document.querySelector('.sh161-s[data-stat="' + s + '"]');
  return c ? {text: c.innerText.replace(/\s+/g, ' ').trim(), hidden: c.hidden, shown: c.getClientRects().length > 0} : null; }, stat);
const box = (p, sel) => p.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect();
  return {x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height), right: Math.round(b.right), bottom: Math.round(b.bottom)}; }, sel);
const shown = (p, sel) => p.evaluate(s => { const e = document.querySelector(s); return !!e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden'; }, sel);
const topbarH = p => p.evaluate(() => Math.round(document.getElementById('carTopbar').getBoundingClientRect().height));

const SECTIONS = {};

// ---------------- 16.1 — Your stats under your name ----------------
SECTIONS['16.1'] = async (b, sheet, check) => {
  for (const dev of ['phone', 'laptop']) {
    const D = dev.toUpperCase();
    const {c, p} = await open(b, dev === 'phone', sheet, 'dense'); await mode(p, 'play'); await clearStatus(p); await tab(p, 'Skills');
    check(`SH161-${D}-INSTALLED`, await p.evaluate(() => !!(window.__L5R_TEST__.SH161 && window.__L5R_TEST__.SH161.installed) && document.body.classList.contains('sh161-on')));
    const cells = await p.evaluate(() => [...document.querySelectorAll('#sh161Header .sh161-s')].filter(e => e.getClientRects().length).map(e => {
      const r = e.getBoundingClientRect(); return {stat: e.dataset.stat, x: Math.round(r.x), y: Math.round(r.y), fits: e.scrollWidth <= e.clientWidth + 1}; }));
    check(`SH161-${D}-FIVE-STATS`, cells.map(x => x.stat).join() === 'wounds,armor,initiative,void,slots' && cells.every(x => x.fits), cells);
    const vals = await p.evaluate(() => {
      const q = s => document.querySelector('.sh161-s[data-stat="' + s + '"]');
      const t = (s, sel) => (q(s).querySelector(sel || '.sh161-v') || {}).textContent;
      const T = window.__L5R_TEST__;
      return {wounds: t('wounds', '.sh161-level'), level: typeof T.getCurrentWoundLevelName === 'function' ? T.getCurrentWoundLevelName() : document.getElementById('woundSummaryLine').textContent.split(' — ')[0],
        armor: t('armor', '.sh161-tn'), tn: document.getElementById('f_currentTN').value, ini: t('initiative'), fi: document.getElementById('f_initiative').value,
        voidNum: t('void', '.sh161-num'), voidPts: document.getElementById('void_current').value + '/' + document.getElementById('ring_void').value,
        pips: q('void').querySelectorAll('.sh161-pips b').length, cardPips: document.querySelectorAll('#voidPips .void-pip').length,
        slots: t('slots', '.sh161-num')};
    });
    check(`SH161-${D}-VALUES`, vals.wounds === vals.level && vals.armor === vals.tn && vals.ini === vals.fi && vals.voidNum.indexOf(vals.voidPts) === 0 &&
      vals.pips === vals.cardPips && /^\d+ \/ \d+$/.test(vals.slots || ''), vals);
    if (dev === 'phone') {
      const nb = await box(p, '#headerName'), sv = await box(p, '#btnSave'), hd = await box(p, '#sh161Header'), tb = await box(p, '#carTopbar .titlebar');
      const ell = await p.evaluate(() => { const h = document.getElementById('headerName'); const s = getComputedStyle(h); return s.whiteSpace === 'nowrap' && s.textOverflow === 'ellipsis'; });
      check('SH161-PHONE-NAME-ONE-LINE', ell && Math.abs((nb.y + nb.h / 2) - (sv.y + sv.h / 2)) <= 8 && nb.h <= 30, {nb, sv});
      check('SH161-PHONE-UNDER-NAME-ROW', hd && tb && hd.y >= tb.bottom - 1, {hd, tb});
      const rows = [...new Set(cells.map(x => x.y))];
      check('SH161-PHONE-TWO-ROWS', rows.length === 2 && cells.slice(0, 3).every(x => x.y === cells[0].y) && cells[3].y === cells[4].y && cells[3].y > cells[0].y, cells);
      const h = await topbarH(p);
      check('SH161-PHONE-HEIGHT', h <= 144, h);
    } else {
      const inRow = await p.evaluate(() => { const w = document.getElementById('sh161Header'); const tb = document.querySelector('#carTopbar .titlebar');
        return w.parentElement === tb && w.previousElementSibling === document.getElementById('headerName').parentElement; });
      const nb = await box(p, '#headerName'), hd = await box(p, '#sh161Header'), sv = await box(p, '#pm128Actions');
      check('SH161-LAPTOP-IN-NAME-ROW', inRow && hd.x > nb.right && hd.right < sv.x, {nb, hd, sv});
      const h = await topbarH(p);
      check('SH161-LAPTOP-HEIGHT', h <= 98, h);
    }
    await setWounds(p, 20); await wait(250);
    const hurt = await p.evaluate(() => { const v = document.querySelector('.sh161-s[data-stat="wounds"] .sh161-v');
      const segs = [...document.querySelectorAll('.sh161-track .sh161-seg')].map(s => s.className.replace('sh161-seg ', ''));
      const bar = [...document.querySelectorAll('#woundBar .wound-seg')].map(s => (/sev-\w+/.exec(s.className) || [''])[0] + (s.classList.contains('current') ? ' current' : ''));
      return {text: v.textContent, cls: v.classList.contains('sh161-hurt'), color: getComputedStyle(v).color, segs, bar}; });
    check(`SH161-${D}-HURT-RED`, hurt.text === 'Hurt' && hurt.cls && hurt.color === 'rgb(143, 46, 36)', hurt);
    check(`SH161-${D}-TRACK-COPIES-BAR`, hurt.segs.length === 8 && hurt.segs.join('|') === hurt.bar.join('|'), hurt);
    await tab(p, 'Rings & Traits');
    await p.evaluate(() => { const f = document.querySelector('#voidPips .void-pip.filled'); if (f) f.click(); }); await wait(250);
    const after = await p.evaluate(() => ({num: document.querySelector('.sh161-s[data-stat="void"] .sh161-num').textContent,
      want: document.getElementById('void_current').value + '/' + document.getElementById('ring_void').value,
      off: document.querySelectorAll('.sh161-s[data-stat="void"] .sh161-pips b.off').length, cardOff: document.querySelectorAll('#voidPips .void-pip:not(.filled)').length}));
    check(`SH161-${D}-VOID-FOLLOWS`, after.num.indexOf(after.want) === 0 && after.off === after.cardOff && after.off >= 1, after);
    check(`SH161-${D}-NO-SIDEWAYS-SCROLL`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    if (dev === 'laptop') {
      await p.emulateMedia({media: 'print'});
      check('SH161-PRINT-HIDDEN', !(await shown(p, '#sh161Header')));
      await p.emulateMedia({media: 'screen'});
    }
    check(`SH161-${D}-NO-ERRORS`, p.errors.length === 0, p.errors);
    await c.close();
  }
  // A character who is not a caster: a new, blank sheet.
  const {c, p} = await open(b, true, sheet, null);
  await p.evaluate(() => { const o = document.getElementById('cl11Overlay') || document.querySelector('.cl11-overlay'); if (o && window.__L5R_TEST__.CL11 && window.__L5R_TEST__.CL11.close) window.__L5R_TEST__.CL11.close(); });
  const slots = await cell(p, 'slots');
  check('SH161-SLOTS-CASTERS-ONLY', !!slots && slots.hidden === true && !slots.shown, slots);
  await c.close();
};

// ---------------- 16.2 — Tap a stat to reach its card ----------------
SECTIONS['16.2'] = async (b, sheet, check) => {
  for (const dev of ['phone', 'laptop']) {
    const D = dev.toUpperCase();
    const {c, p} = await open(b, dev === 'phone', sheet, 'dense'); await mode(p, 'play'); await clearStatus(p);
    const roles = await p.evaluate(() => [...document.querySelectorAll('#sh161Header .sh161-s')].map(e => e.getAttribute('role') + ':' + e.tabIndex));
    check(`TS162-${D}-BUTTONS`, roles.length === 5 && roles.every(r => r === 'button:0'), roles);
    const routes = [['VOID', 'void', 'Rings & Traits', 'Void Points'], ['WOUNDS', 'wounds', 'Combat', 'Wounds'], ['ARMOR', 'armor', 'Combat', 'Armor'],
      ['INITIATIVE', 'initiative', 'Combat', 'Armor'], ['SLOTS', 'slots', 'Spell Slots', 'Spell Slots']];
    for (const [id, stat, page, focus] of routes) {
      await tab(p, 'Skills');
      await p.evaluate(() => { const d = document.getElementById('armorTnDetails'); if (d) d.open = false; if (document.activeElement) document.activeElement.blur(); });
      await p.locator(`.sh161-s[data-stat="${stat}"]`).click();
      await p.waitForFunction(pg => window.__L5R_CAROUSEL__.getActiveTab().label === pg, page, {timeout: 6000}).catch(() => {});
      await p.waitForFunction(() => document.activeElement && document.activeElement !== document.body && !document.activeElement.closest('#sh161Header'), null, {timeout: 6000}).catch(() => {});
      const r = await p.evaluate(() => { const a = document.activeElement; const t = window.__L5R_CAROUSEL__.getActiveTab();
        const ab = a.getBoundingClientRect(), pb = t.panel.getBoundingClientRect();
        return {tab: t.label, focus: (a.textContent || '').trim().slice(0, 30), inView: ab.top >= pb.top - 1 && ab.bottom <= pb.bottom + 1,
          open: document.getElementById('armorTnDetails').open, outline: getComputedStyle(a).outlineStyle}; });
      const ok = r.tab === page && r.focus.indexOf(focus) === 0 && r.inView && r.outline === 'none' && (stat === 'armor' || stat === 'initiative' ? r.open : true);
      check(`TS162-${D}-${id}`, ok, r);
    }
    await tab(p, 'Skills');
    await p.focus('.sh161-s[data-stat="void"]'); await p.keyboard.press('Enter');
    await p.waitForFunction(() => window.__L5R_CAROUSEL__.getActiveTab().label === 'Rings & Traits', null, {timeout: 6000}).catch(() => {});
    check(`TS162-${D}-KEYBOARD`, await p.evaluate(() => window.__L5R_CAROUSEL__.getActiveTab().label === 'Rings & Traits'));
    check(`TS162-${D}-NO-ERRORS`, p.errors.length === 0, p.errors);
    await c.close();
  }
};

// ---------------- 16.3 — Quick Access goes ----------------
SECTIONS['16.3'] = async (b, sheet, check) => {
  for (const dev of ['phone', 'laptop']) {
    const D = dev.toUpperCase();
    const {c, p} = await open(b, dev === 'phone', sheet, 'dense'); await mode(p, 'play');
    check(`QG163-${D}-BUTTON-GONE`, await p.evaluate(() => !!document.getElementById('quickAccessToggleBtn')) && !(await shown(p, '#quickAccessToggleBtn')));
    await p.evaluate(() => { if (typeof window.__L5R_TEST__.openQuickAccessPanel === 'function') window.__L5R_TEST__.openQuickAccessPanel();
      else { const b = document.getElementById('quickAccessToggleBtn'); if (b) b.click(); } }); await wait(200);
    check(`QG163-${D}-PANEL-GONE`, await p.evaluate(() => !!document.getElementById('quickAccessPanel')) && !(await shown(p, '#quickAccessPanel')));
    check(`QG163-${D}-DICE-STAYS`, await shown(p, '#floatingDiceBtn'));
    await setWounds(p, 20); await wait(250);
    const same = await p.evaluate(() => { const q = id => (document.getElementById(id) || {}).textContent || '';
      const h = s => (document.querySelector('.sh161-s[data-stat="' + s + '"] .sh161-v') || {}).textContent || '';
      return {qaWounds: q('qaWoundsValue'), hWounds: h('wounds'), qaTN: q('qaArmorTNValue'), hTN: h('armor'), qaIni: q('qaInitiativeValue'), hIni: h('initiative')}; });
    check(`QG163-${D}-HEADER-SHOWS-THE-SAME`, same.qaWounds.indexOf(same.hWounds) === 0 && same.qaTN.indexOf(same.hTN) === 0 && same.qaIni.indexOf(same.hIni) === 0 &&
      await shown(p, '#sh161Header'), same);
    check(`QG163-${D}-NO-ERRORS`, p.errors.length === 0, p.errors);
    await c.close();
  }
};

// ---------------- 16.4 — In a fight ----------------
SECTIONS['16.4'] = async (b, sheet, check) => {
  for (const dev of ['phone', 'laptop']) {
    const D = dev.toUpperCase();
    const {c, p} = await open(b, dev === 'phone', sheet, 'dense'); await mode(p, 'play'); await clearStatus(p);
    const h0 = await topbarH(p);
    check(`IF164-${D}-NOT-IN-A-FIGHT`, await p.evaluate(() => !!document.querySelector('.if164-fight')) && !(await shown(p, '.if164-fight')));
    await tab(p, 'Combat'); await fight(p, true); await wait(250);
    const on = await p.evaluate(() => (document.querySelector('.if164-fight') || {}).innerText || '');
    check(`IF164-${D}-IN-A-FIGHT`, await shown(p, '.if164-fight') && /^in a fight · round 1 · attack stance$/i.test(on.replace(/\s+/g, ' ').trim()), on);
    await p.evaluate(() => window.__L5R_TEST__.setCurrentStance('fullDefense', {silent: true})); await wait(200);
    await p.evaluate(() => document.getElementById('btnNextRound').click()); await wait(250);
    const later = await p.evaluate(() => document.querySelector('.if164-fight').innerText.replace(/\s+/g, ' ').trim());
    check(`IF164-${D}-FOLLOWS-ROUND-AND-STANCE`, /^in a fight · round 2 · full defense stance$/i.test(later), later);
    await clearStatus(p);
    const h1 = await topbarH(p);
    check(`IF164-${D}-ONE-LINE-TALLER`, h1 - h0 >= 14 && h1 - h0 <= (dev === 'phone' ? 30 : 34), {h0, h1});
    if (dev === 'laptop') {
      const r = await p.evaluate(() => { const l = document.querySelector('.if164-fight'); const s = document.querySelector('#sh161Header .sh161-stats');
        return {just: getComputedStyle(l).justifyContent, under: l.getBoundingClientRect().top >= s.getBoundingClientRect().bottom - 1}; });
      check('IF164-LAPTOP-CENTRED-UNDER-STATS', r.just === 'center' && r.under, r);
    }
    await fight(p, false); await wait(250);
    check(`IF164-${D}-GONE-AFTER-THE-FIGHT`, !(await shown(p, '.if164-fight')));
    check(`IF164-${D}-NO-ERRORS`, p.errors.length === 0, p.errors);
    await c.close();
  }
};

// ---------------- 16.5 — The Combat i's at the end of their headings ----------------
SECTIONS['16.5'] = async (b, sheet, check) => {
  for (const dev of ['phone', 'laptop']) {
    const D = dev.toUpperCase();
    const {c, p} = await open(b, dev === 'phone', sheet, 'dense'); await mode(p, 'play'); await tab(p, 'Combat');
    for (const [id, btn, det] of [['TN', 'combatTnInfoBtn', 'armorTnDetails'], ['ATTACK', 'combatAttackInfoBtn', 'weaponsDetails']]) {
      const r = await p.evaluate(([btn, det]) => { const i = document.getElementById(btn), s = document.querySelector('#' + det + ' > summary');
        const a = i.getBoundingClientRect(), z = s.getBoundingClientRect(), pad = parseFloat(getComputedStyle(s).paddingRight) || 0;
        return {gap: Math.round(z.right - pad - a.right), shown: a.width > 0}; }, [btn, det]);
      check(`CE165-${D}-${id}-I-AT-END`, r.shown && Math.abs(r.gap) <= 2, r);
    }
    const before = await p.evaluate(() => document.getElementById('armorTnDetails').open);
    await p.evaluate(() => document.getElementById('combatTnInfoBtn').scrollIntoView({block: 'center'}));
    await p.locator('#combatTnInfoBtn').click(); await wait(200);
    const r = await p.evaluate(() => ({win: document.getElementById('stanceInfoOverlay').style.display === 'flex', title: document.getElementById('stanceInfoTitle').textContent,
      open: document.getElementById('armorTnDetails').open}));
    check(`CE165-${D}-I-STILL-OPENS-ITS-WINDOW`, r.win && /TN/.test(r.title) && r.open === before, r);
    await p.evaluate(() => document.getElementById('stanceInfoClose').click());
    check(`CE165-${D}-NO-ERRORS`, p.errors.length === 0, p.errors);
    await c.close();
  }
};

// ---------------- 16.6 — One stance i ----------------
SECTIONS['16.6'] = async (b, sheet, check) => {
  for (const dev of ['phone', 'laptop']) {
    const D = dev.toUpperCase();
    const {c, p} = await open(b, dev === 'phone', sheet, 'dense'); await mode(p, 'play'); await tab(p, 'Combat');
    await p.evaluate(() => { const s = document.getElementById('stanceDetails'); s.open = true; s.scrollIntoView({block: 'center'}); }); await wait(150);
    const r = await p.evaluate(() => { const s = document.querySelector('#stanceDetails > summary'); const is = [...s.querySelectorAll('button')].filter(e => e.getClientRects().length);
      const i = is[0]; const a = i && i.getBoundingClientRect(), z = s.getBoundingClientRect(), pad = parseFloat(getComputedStyle(s).paddingRight) || 0;
      return {count: is.length, name: i && i.getAttribute('aria-label'), title: i && i.getAttribute('title'), gap: i ? Math.round(z.right - pad - a.right) : null,
        ring: i && i.classList.contains('bn15-i')}; });
    check(`SI166-${D}-ONE-I-ON-THE-HEADING`, r.count === 1 && r.name === 'Stance information' && r.title === null && Math.abs(r.gap) <= 2, r);
    check(`SI166-${D}-NO-I-UNDER-THE-TILES`, await p.evaluate(() => { const t = [...document.querySelectorAll('#stanceTiles .stance-info-btn')];
      return t.length === 5 && t.every(e => e.getClientRects().length === 0); }));
    await p.evaluate(() => window.__L5R_TEST__.setCurrentStance('defense', {silent: true})); await wait(150);
    await p.evaluate(() => { const s = document.getElementById('stanceDetails'); s.open = true; });
    await p.locator('#stanceDetails > summary button:visible').first().click(); await wait(250);
    const w = await p.evaluate(() => ({shown: document.getElementById('stanceInfoOverlay').style.display === 'flex', title: document.getElementById('stanceInfoTitle').textContent,
      sub: document.getElementById('stanceInfoRing').textContent,
      items: [...document.querySelectorAll('#stanceInfoBody .si166-stance h4')].map(h => h.firstChild.textContent),
      current: [...document.querySelectorAll('#stanceInfoBody .si166-current')].map(e => e.dataset.stance), now: (document.querySelector('.si166-now') || {}).textContent,
      open: document.getElementById('stanceDetails').open}));
    const lib = await p.evaluate(() => window.__L5R_TEST__.STANCE_LIBRARY.map(s => s.name + ' · Ring of ' + s.ring));
    check(`SI166-${D}-WINDOW-LISTS-ALL-FIVE`, w.shown && w.title === 'Stances' && w.items.join('|') === lib.join('|') && w.open === true, {w, lib});
    check(`SI166-${D}-CURRENT-MARKED`, w.current.join() === 'defense' && w.now === 'Your stance now' && w.sub === 'Your stance now: Defense', w);
    await p.evaluate(() => document.getElementById('stanceInfoClose').click());
    await p.locator('#combatTnInfoBtn').click(); await wait(200);
    check(`SI166-${D}-OTHER-WINDOWS-PLAIN`, await p.evaluate(() => { const b = document.getElementById('stanceInfoBody');
      return !b.classList.contains('si166-list') && !b.querySelector('.si166-stance') && /Base TN/.test(b.textContent); }));
    await p.evaluate(() => document.getElementById('stanceInfoClose').click());
    check(`SI166-${D}-NO-ERRORS`, p.errors.length === 0, p.errors);
    await c.close();
  }
};

// ---------------- 16.7 — Wounds leave Initiative alone ----------------
SECTIONS['16.7'] = async (b, sheet, check) => {
  const {c, p} = await open(b, true, sheet, 'dense'); await mode(p, 'play');
  await setWounds(p, 20); await wait(250);
  const r = await p.evaluate(() => { const T = window.__L5R_TEST__, K = T.ROLL_KINDS;
    const w = kind => T.getPreRollModifiers(T.makeRollContext(kind, {traitValue: 3, insightRank: 2, skillName: 'Kenjutsu', traitName: 'Agility'})).filter(m => m.source === 'wounds').map(m => m.totalDelta);
    return {level: document.getElementById('woundSummaryLine').textContent, ini: w(K.INITIATIVE), skill: w(K.SKILL), trait: w(K.TRAIT), attack: w(K.ATTACK), damage: w(K.DAMAGE),
      seats: T.PREROLL_MODIFIER_REGISTRY.map(m => m.id + ':' + m.priority).join(',')}; });
  check('WI167-INITIATIVE-WITHOUT-WOUNDS', r.ini.length === 0, r);
  check('WI167-SKILL-KEEPS-WOUNDS', r.skill.length === 1 && r.skill[0] === -10, r);
  check('WI167-TRAIT-KEEPS-WOUNDS', r.trait.length === 1 && r.trait[0] === -10, r);
  check('WI167-ATTACK-KEEPS-WOUNDS', r.attack.length === 1 && r.attack[0] === -10, r);
  check('WI167-DAMAGE-UNCHANGED', r.damage.length === 0, r); // guard
  check('WI167-SEVEN-SEATS', r.seats.split(',').length === 7 && r.seats.indexOf('wounds:40') !== -1, r); // guard
  check('WI167-NO-ERRORS', p.errors.length === 0, p.errors); // guard
  await c.close();
};

// ---------------- 16.8 — Always-on Initiative bonuses ----------------
SECTIONS['16.8'] = async (b, sheet, check) => {
  const {c, p} = await open(b, true, sheet, 'dense'); await mode(p, 'manage');
  const base = await p.evaluate(() => ({fi: document.getElementById('f_initiative').value, line: !!document.getElementById('ib168Line') && !document.getElementById('ib168Line').hidden}));
  check('IB168-NONE-FOR-THIS-CHARACTER', !base.line && /^\d+k\d+( \+\d+)?$/.test(base.fi), base); // guard
  // Set the character up: a School list, and Skill rows renamed in place (the dense character has many Skills).
  const setup = (schools, skills) => p.evaluate(([schools, skills]) => {
    document.getElementById('f_schoolsData').value = JSON.stringify(schools.map(n => ({name: n, frozen: false, frozenRank: null, floorRank: 1, anchorInsightRank: 0})));
    const rows = [...document.querySelectorAll('#skillsBody tr')].filter(tr => tr.querySelector('.sk-name') && tr.querySelector('.sk-rank'));
    Object.keys(skills).forEach((name, i) => { const tr = rows[rows.length - 1 - i]; tr.querySelector('.sk-name').value = name; tr.querySelector('.sk-rank').value = String(skills[name]); });
    window.__L5R_TEST__.recalcAll();
  }, [schools, skills]);
  const ini = () => p.evaluate(() => { const T = window.__L5R_TEST__;
    return T.getPreRollModifiers(T.makeRollContext(T.ROLL_KINDS.INITIATIVE, {traitValue: 3, insightRank: 2})).filter(m => /^ib168-|^polearms$/.test(m.source))
      .map(m => ({s: m.source, r: m.rolledDelta, k: m.keptDelta, t: m.totalDelta, label: m.label, note: m.note})); });
  await setup(['Kakita Bushi'], {Iaijutsu: 3});
  let m = await ini();
  check('IB168-KAKITA', m.length === 1 && m[0].s === 'ib168-kakita' && m[0].t === 6 && /twice your Iaijutsu Rank \(3\), Core p\.109/.test(m[0].note), m);
  const disp = await p.evaluate(() => ({fi: document.getElementById('f_initiative').value, line: (document.getElementById('ib168Line') || {}).textContent || '',
    hdr: (document.querySelector('.sh161-s[data-stat="initiative"] .sh161-v') || {}).textContent}));
  check('IB168-COMBAT-CARD-AND-LINE', /\+\d+$/.test(disp.fi) && disp.fi !== base.fi && /^Always on: Kakita Bushi Technique \+6 \(/.test(disp.line), disp);
  check('IB168-HEADER-SHOWS-IT', disp.hdr === disp.fi, disp);
  await setup(['Bayushi Bushi'], {});
  m = await ini(); check('IB168-BAYUSHI', m.length === 1 && m[0].r === 1 && m[0].k === 1 && m[0].t === 0, m);
  await setup(['Tsuruchi Archer [Bushi]'], {});
  m = await ini(); check('IB168-TSURUCHI', m.length === 1 && m[0].t === 3 && /Core p\.122/.test(m[0].note), m);
  await setup(['Hiruma Scout [Bushi]'], {Stealth: 2});
  m = await ini(); check('IB168-HIRUMA-SCOUT', m.length === 1 && m[0].t === 2 && /not when you are surprised/.test(m[0].note), m);
  await setup(['Utaku Mounted Infantry [Bushi]'], {});
  m = await ini(); check('IB168-UTAKU', m.length === 1 && m[0].r === 1 && m[0].k === 0, m);
  await setup(['Kuni Shugenja'], {Battle: 4});
  m = await ini(); const four = m.length;
  await setup(['Kuni Shugenja'], {Battle: 5});
  m = await ini(); check('IB168-BATTLE-RANK-5', four === 0 && m.length === 1 && m[0].t === 5 && /in a skirmish/.test(m[0].note), {four, m});
  // Polearms: Rank 3, a polearm in the Weapons list, Round 1 only.
  await setup(['Kuni Shugenja'], {Polearms: 3});
  const noPole = (await ini()).length;
  const added = await p.evaluate(() => { const T = window.__L5R_TEST__; const sel = document.getElementById('addWeaponPreset') || document.querySelector('select[id*="eapon"][id*="dd"]');
    if (typeof T.addWeaponRow === 'function') { T.addWeaponRow({name: 'Nagamaki', key: 'Nagamaki', skill: 'Polearms', dmgRoll: 2, dmgKeep: 3}); }
    const rows = [...document.querySelectorAll('#weaponsBody tr .wp-skill-name')]; if (rows.length && !rows.some(e => e.value === 'Polearms')) rows[0].value = 'Polearms';
    T.recalcAll(); return [...document.querySelectorAll('#weaponsBody tr .wp-skill-name')].some(e => e.value === 'Polearms'); });
  m = await ini();
  check('IB168-POLEARMS-ROUND-1', noPole === 0 && added && m.length === 1 && m[0].s === 'polearms' && m[0].t === 5, {noPole, added, m});
  const src = await p.evaluate(() => window.__L5R_TEST__.IS4535 ? window.__L5R_TEST__.IS4535.SOURCES.polearms : null);
  await p.evaluate(() => document.getElementById('btnNextRound').click()); await wait(200);
  m = await ini();
  check('IB168-POLEARMS-NOT-AFTER-ROUND-1', m.length === 0 && src === 'Polearms mastery', {m, src});
  const others = await p.evaluate(() => { const T = window.__L5R_TEST__;
    return ['SKILL', 'TRAIT', 'ATTACK', 'DAMAGE'].map(k => T.getPreRollModifiers(T.makeRollContext(T.ROLL_KINDS[k], {skillName: 'Iaijutsu', traitName: 'Reflexes', traitValue: 3})).filter(x => /^ib168-|^polearms$/.test(x.source)).length); });
  await setup(['Kakita Bushi'], {Iaijutsu: 3});
  const others2 = await p.evaluate(() => { const T = window.__L5R_TEST__;
    return ['SKILL', 'TRAIT', 'ATTACK', 'DAMAGE'].map(k => T.getPreRollModifiers(T.makeRollContext(T.ROLL_KINDS[k], {skillName: 'Iaijutsu', traitName: 'Reflexes', traitValue: 3})).filter(x => /^ib168-|^polearms$/.test(x.source)).length); });
  check('IB168-ONLY-INITIATIVE-ROLLS', others.concat(others2).every(n => n === 0) && (await ini()).length === 1, {others, others2});
  check('IB168-SEVEN-SEATS', await p.evaluate(() => window.__L5R_TEST__.PREROLL_MODIFIER_REGISTRY.length === 7)); // guard
  check('IB168-NO-ERRORS', p.errors.length === 0, p.errors); // guard
  await c.close();
};

async function run(unitId, expectedFile, sheet) {
  const expected = JSON.parse(fs.readFileSync(expectedFile, 'utf8'));
  const {check, done} = L.checker(expected.checks);
  const info = L.sheetInfo(sheet || L.BUILD);
  console.log(`Phase 16 (Part H) ${unitId}: ${info.file} ${info.sha256} ${info.bytes}`);
  const b = await chromium.launch();
  try { await SECTIONS[unitId](b, info.file, check); }
  catch (e) { console.log('FAIL HARNESS-ERROR ' + String(e && e.stack || e).slice(0, 600)); }
  finally { await b.close(); }
  done();
}
module.exports = {run, SECTIONS};
