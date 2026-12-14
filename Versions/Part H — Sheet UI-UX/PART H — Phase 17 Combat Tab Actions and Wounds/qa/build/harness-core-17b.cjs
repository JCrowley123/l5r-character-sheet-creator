'use strict';
// Phase 17 (Part H), the Combat tab, release 17b: the checks of units 17.11-17.14, one section per unit, in the shape of
// release 17a's harness-core.cjs (kept as it was qualified). Each unit's own harness (<unit>/qa/*-harness.cjs) runs its
// section and pins its check ids (<unit>/qa/expected-checks.json).
//   node <unit harness> [sheet.html]     default: the Phase 0 build
// Opens the sheet from disk with the step 3 board's Mirumoto Kenji (mirumoto.json: Earth 2, so 38 Wounds in all;
// Stamina 3, Insight Rank 1; Void Ring 2; Light Armor, Reduction 3) or the dense test character (Release 15a A03's Kuni
// Shugenja, a caster) through the sheet's own Import; phone 390 x 844 and laptop 1440 x 1000. Read only: writes nothing
// to the tree. Checks wait for the thing itself. Where a check reads another 17b unit's work, it asks the seam whether
// that unit is in the build and expects accordingly, so each unit's checks pass with the later units removed.
const L = require('./lib.cjs');
const {fs, chromium, settle, tab, mode, open} = L;

const T = (p, fn, arg) => p.evaluate(fn, arg);
const has = (p, tag) => T(p, t => !!(window.__L5R_TEST__[t] && window.__L5R_TEST__[t].installed), tag);
const until = (p, fn, arg, ms) => p.waitForFunction(fn, arg, {timeout: ms || 10000}).then(() => true, () => false);
const overlayOn = p => T(p, () => getComputedStyle(document.getElementById('stanceInfoOverlay')).display !== 'none');
const waitInfo = p => until(p, () => getComputedStyle(document.getElementById('stanceInfoOverlay')).display !== 'none');
const waitInfoGone = p => until(p, () => getComputedStyle(document.getElementById('stanceInfoOverlay')).display === 'none');
const closeInfo = async p => { await T(p, () => { const x = document.getElementById('stanceInfoClose'); if (x) x.click(); }); await waitInfoGone(p); };
const text = (p, sel) => T(p, s => { const e = document.querySelector(s); return e ? e.innerText.replace(/\s+/g, ' ').trim() : null; }, sel);
const wounds = p => T(p, () => parseInt(document.getElementById('f_woundsTaken').value, 10) || 0);
const voidPts = p => T(p, () => parseInt(document.getElementById('void_current').value, 10) || 0);
const setWounds = (p, n) => T(p, n => window.__L5R_TEST__.WD1711.write(n), n);
const setVoid = (p, n) => T(p, n => { const T = window.__L5R_TEST__; document.getElementById('void_current').value = String(n); T.renderVoidPips(); T.renderVoidPanel(); }, n);
const fight = async (p, on) => {
  await T(p, on => { const t = document.getElementById('combatActiveToggle'); if (t.checked !== on) t.click(); }, on);
  return until(p, on => document.getElementById('isCombatActive').value === (on ? '1' : '0'), on);
};
// The Wounds window: open on a tab, type, press its button; waits for the window to close.
const takeOpen = async p => { await p.click('#wd1711OpenTake'); return waitInfo(p); };
const take = async (p, n, voidToo) => {
  await takeOpen(p);
  if (voidToo) await T(p, () => { const v = document.getElementById('wd1711Void'); if (!v.checked) v.click(); });
  await p.fill('#wd1711Damage', String(n)); await settle(p);
  await p.click('#wd1711Take'); return waitInfoGone(p);
};
const heal = async (p, n) => { await p.click('#wd1711OpenHeal'); await waitInfo(p); await p.fill('#wd1711Heal', String(n)); await settle(p); await p.click('#wd1711HealGo'); return waitInfoGone(p); };
const openLog = async p => {
  await takeOpen(p);
  await p.click('.wd1711-tab[data-tab="log"]');
  await p.locator('#stanceInfoBody #wl1712Log').waitFor({state: 'visible'});
};
const logRows = p => T(p, () => [...document.querySelectorAll('#stanceInfoBody #wl1712Log:not([hidden]) .wl1712-row')].map(r => ({t: r.querySelector('.wl1712-t').textContent, undo: !!r.querySelector('#wl1712Undo')})));
const ledger = p => T(p, () => JSON.parse(document.getElementById('combatRoundLedger').value || '{}'));
const importFixture = async (p, key, patch) => {
  const fx = L.fixtureFile(key, patch);
  await p.locator('#fileImport').setInputFiles(fx.file);
  const ok = await until(p, n => document.getElementById('f_name').value === n, fx.name);
  fs.unlinkSync(fx.file); await settle(p); return ok;
};
const noErrors = (check, id, p) => check(id, p.errors.length === 0 && p.dialogs.length === 0, {e: p.errors, d: p.dialogs});

const SECTIONS = {};

// ---------------- 17.11 — The Wounds window ----------------
SECTIONS['17.11'] = async (b, sheet, check, is) => {
  const {c, p} = await open(b, true, sheet, 'mirumoto'); await mode(p, 'play'); await tab(p, 'Combat');
  check('WD1711-INSTALLED', await has(p, 'WD1711'));
  const btns = await T(p, () => ['wd1711OpenTake', 'wd1711OpenHeal'].map(id => { const e = document.getElementById(id); if (!e) return null; const r = e.getBoundingClientRect();
    return {t: e.textContent.trim(), h: Math.round(r.height), inWounds: !!e.closest('.wound-section'), shown: e.getClientRects().length > 0}; }));
  check('WD1711-TWO-BUTTONS', !!btns[0] && !!btns[1] && btns[0].t === 'Take damage' && btns[1].t === 'Heal' && btns.every(x => x.h >= 44 && x.inWounds && x.shown), btns);
  await takeOpen(p);
  const w0 = await T(p, () => ({title: document.getElementById('stanceInfoTitle').textContent, sub: document.getElementById('stanceInfoRing').textContent,
    on: (document.querySelector('.wd1711-tab.wd1711-on') || {}).textContent}));
  is('WD1711-TABS', await T(p, () => [...document.querySelectorAll('.wd1711-tab')].map(b => b.textContent)),
    await has(p, 'WL1712') ? ['Take damage', 'Heal', 'Log'] : ['Take damage', 'Heal']);
  check('WD1711-TAKE-WINDOW', w0.title === 'Wounds' && w0.sub === '0 of 38 · Healthy' && w0.on === 'Take damage', w0);
  await p.fill('#wd1711Damage', '12'); await settle(p);
  const w1 = await T(p, () => ({calc: document.querySelector('.wd1711-calc').textContent, go: document.getElementById('wd1711Take').textContent}));
  check('WD1711-REDUCTION-OFF', /− Reduction 3 = 9 Wounds/.test(w1.calc) && w1.go === 'Take 9 Wounds', w1);
  await p.click('#wd1711Take');
  is('WD1711-TAKE-APPLIES', [await waitInfoGone(p), await wounds(p), await T(p, () => window.__L5R_TEST__.WD1711.last.text)], [true, 9, 'took 9 (12 − Reduction 3)']);
  // A Void Point: 10 fewer, one Void Point spent.
  await takeOpen(p); await T(p, () => document.getElementById('wd1711Void').click()); await p.fill('#wd1711Damage', '25'); await settle(p);
  const w2 = await T(p, () => ({calc: document.querySelector('.wd1711-calc').textContent, go: document.getElementById('wd1711Take').textContent,
    after: (document.querySelector('.wd1711-lv.wd1711-after') || {}).textContent || ''}));
  check('WD1711-VOID-OFFERED', /− Reduction 3 − Void 10 = 12 Wounds/.test(w2.calc) && w2.go === 'Take 12 Wounds' && /Hurt/.test(w2.after), w2);
  await p.click('#wd1711Take'); await waitInfoGone(p);
  is('WD1711-VOID-SPENT', [await wounds(p), await voidPts(p), await T(p, () => window.__L5R_TEST__.WD1711.last.text)], [21, 1, 'took 12 (25 − Reduction 3 − Void 10)']);
  await takeOpen(p); await p.fill('#wd1711Damage', '40'); await settle(p);
  const kill = await T(p, () => (document.querySelector('.wd1711-kill') || {}).textContent || '');
  check('WD1711-KILL-LINE', /takes you past 38 Wounds: it would kill you/.test(kill), kill);
  await closeInfo(p);
  is('WD1711-CLOSE-SPENDS-NOTHING', [await wounds(p), await voidPts(p)], [21, 1]);
  await T(p, () => window.__L5R_TEST__.WD1711.revert(window.__L5R_TEST__.WD1711.last)); await settle(p);
  is('WD1711-REVERT-GIVES-VOID-BACK', [await wounds(p), await voidPts(p)], [9, 2]);
  // In a fight: the Void card's "Reduce damage" opens the window with Void ticked; one Void spend a Round.
  await fight(p, true);
  await p.locator('#voidSpendButtons button[data-void="damage"]').click(); await waitInfo(p);
  const v1 = await T(p, () => ({tick: document.getElementById('wd1711Void').checked, row: getComputedStyle(document.getElementById('voidDamageRow')).display}));
  check('WD1711-VOID-CARD-OPENS', v1.tick && v1.row === 'none', v1);
  await p.fill('#wd1711Damage', '15'); await settle(p); await p.click('#wd1711Take'); await waitInfoGone(p);
  await takeOpen(p);
  const v2 = await T(p, () => ({dis: document.getElementById('wd1711Void').disabled, sub: (document.querySelector('.wd1711-void small') || {}).textContent || ''}));
  check('WD1711-VOID-ONCE-A-ROUND', v2.dis && v2.sub.length > 0, v2);
  await closeInfo(p); await fight(p, false);
  // Heal, with a night's rest one tap away.
  const before = await wounds(p);
  await p.click('#wd1711OpenHeal'); await waitInfo(p);
  const night = await text(p, '.wd1711-night');
  check('WD1711-NIGHT-LINE', /Heals 7 \(2 × Stamina 3 \+ Insight Rank 1\)/.test(night || ''), night);
  await p.fill('#wd1711Heal', '4'); await settle(p);
  is('WD1711-HEAL-BUTTON', await T(p, () => document.getElementById('wd1711HealGo').textContent), 'Heal 4 Wounds');
  await p.click('#wd1711HealGo'); await waitInfoGone(p);
  is('WD1711-HEAL', await wounds(p), before - 4);
  // The header's Wounds opens the window over the page you are on.
  await tab(p, 'Skills');
  await p.locator('.sh161-s[data-stat="wounds"]').click(); await waitInfo(p);
  const h = await T(p, () => ({t: document.getElementById('stanceInfoTitle').textContent, page: window.__L5R_CAROUSEL__.getActiveTab().label}));
  is('WD1711-HEADER-OPENS-HERE', h, {t: 'Wounds', page: 'Skills'});
  await closeInfo(p);
  noErrors(check, 'WD1711-NO-ERRORS', p); // guard
  await c.close();
  const lap = await open(b, false, sheet, 'mirumoto'); await mode(lap.p, 'play'); await tab(lap.p, 'Combat');
  await take(lap.p, 12);
  is('WD1711-LAPTOP', [await wounds(lap.p), lap.p.errors.length], [9, 0]);
  await lap.c.close();
};

// ---------------- 17.12 — The wound log ----------------
SECTIONS['17.12'] = async (b, sheet, check, is) => {
  const {c, p} = await open(b, true, sheet, 'mirumoto'); await mode(p, 'play'); await tab(p, 'Combat');
  check('WL1712-INSTALLED', await has(p, 'WL1712'));
  await openLog(p);
  is('WL1712-IN-WINDOW', await T(p, () => {
    const box = document.querySelector('#stanceInfoBody .wd1711-pane[data-pane="log"]');
    return [box.id, box.hidden, !!document.querySelector('.wound-section #wl1712Log, .wound-section #wl1712Adjust'),
      box.lastElementChild.firstChild.textContent, box.lastElementChild.querySelector('button').textContent];
  }), ['wl1712Log', false, false, 'Correct the total', 'Adjust total']);
  const s0 = await T(p, () => ({ctl: getComputedStyle(document.querySelector('.wound-section .wound-controls')).display, log: document.getElementById('wl1712Log').innerText.replace(/\s+/g, ' ').trim()}));
  check('WL1712-REPLACES-SLIDER', s0.ctl === 'none' && /Wound log/i.test(s0.log) && /Adjust total/.test(s0.log) && /No Wounds logged yet\./.test(s0.log), s0);
  await closeInfo(p);
  await take(p, 12); await take(p, 8); await openLog(p);
  const r1 = await logRows(p);
  is('WL1712-LINES-NEWEST-FIRST', r1.map(r => r.t), ['took 5 (8 − Reduction 3) → Nicked', 'took 9 (12 − Reduction 3) → Healthy']);
  is('WL1712-UNDO-LATEST-ONLY', [r1.map(r => r.undo), await text(p, '#wl1712Log .wl1712-note')], [[true, false], 'Only the latest entry can be undone.']);
  await p.click('#wl1712Undo'); await settle(p);
  is('WL1712-UNDO', [await wounds(p), (await logRows(p)).map(r => r.t)], [9, ['took 9 (12 − Reduction 3) → Healthy']]);
  await closeInfo(p); await fight(p, true);
  await take(p, 25, true); await openLog(p);
  const r2 = await logRows(p);
  is('WL1712-ROUND-AND-VOID', r2[0] && r2[0].t, 'Round 1 · took 12 (25 − Reduction 3 − Void 10) → Hurt');
  is('WL1712-VOID-NOTED', [await voidPts(p), ((await ledger(p))['1'] || {}).void], [1, 'damage']);
  await p.click('#wl1712Undo'); await settle(p);
  is('WL1712-UNDO-GIVES-VOID-BACK', [await wounds(p), await voidPts(p), ((await ledger(p))['1'] || {}).void], [9, 2, undefined]);
  await closeInfo(p); await fight(p, false); await openLog(p);
  // Adjust total: today's controls, logged as one line on Done.
  await p.click('#wl1712Adjust'); await settle(p);
  const a1 = await T(p, () => ({ctl: getComputedStyle(document.querySelector('#wl1712Log .wound-controls')).display, link: document.getElementById('wl1712Adjust').textContent}));
  check('WL1712-ADJUST-OPENS', a1.ctl !== 'none' && a1.link === 'Done', a1);
  await p.click('#woundStepUp'); await p.click('#woundStepUp'); await settle(p);
  await p.click('#wl1712Adjust'); await settle(p);
  const a2 = await T(p, () => ({ctl: getComputedStyle(document.querySelector('.wound-section .wound-controls')).display, link: document.getElementById('wl1712Adjust').textContent}));
  is('WL1712-ADJUST-LOGGED', [await wounds(p), (await logRows(p))[0].t, a2], [11, 'total set to 11 (was 9) → Nicked', {ctl: 'none', link: 'Adjust total'}]);
  is('WL1712-ONE-CORRECTION', [(await logRows(p)).length, await text(p, '#stanceInfoRing')], [2, '11 OF 38 · NICKED']);
  // Switching straight to Heal must use the corrected total, even though the window opened at 9.
  await p.click('.wd1711-tab[data-tab="heal"]'); await p.fill('#wd1711Heal', '99');
  is('WL1712-HEAL-UPDATED', await text(p, '#wd1711HealGo'), 'HEAL 11 WOUNDS');
  await closeInfo(p);
  // Back to no Wounds: the log keeps only the line that brought you there; the next Wound starts a new log.
  await heal(p, 99); await openLog(p);
  is('WL1712-CLEARS-AT-NO-WOUNDS', [await wounds(p), (await logRows(p)).map(r => r.t)], [0, ['healed 11 (all your Wounds) → Healthy']]);
  await closeInfo(p); await take(p, 5); await openLog(p);
  is('WL1712-NEW-LOG', (await logRows(p)).map(r => r.t), ['took 2 (5 − Reduction 3) → Healthy']);
  await closeInfo(p);
  for (let i = 0; i < 11; i++) await take(p, 4);
  await openLog(p);
  is('WL1712-KEEPS-TEN', (await logRows(p)).length, 10);
  await p.click('#wl1712Adjust'); await p.click('#woundStepUp'); await closeInfo(p);
  is('WL1712-CLOSE-RETURNS-CONTROLS', await T(p, () => [document.querySelectorAll('#f_woundsTaken').length,
    document.querySelector('.wound-section #f_woundsTaken').value, !!document.getElementById('wl1712Log')]), [1, '14', false]);
  await T(p, () => window.__L5R_TEST__.WD1711.open('log'));
  is('WL1712-CLOSE-LOGGED', (await logRows(p))[0].t, 'total set to 14 (was 13) → Nicked');
  await p.click('#wl1712Undo'); await p.click('.wd1711-tab[data-tab="take"]'); await p.fill('#wd1711Damage', '4');
  await p.click('#wd1711Take'); await waitInfoGone(p);
  is('WL1712-UNDO-THEN-TAKE', await wounds(p), 14);
  // Opening another character clears the log (a save without a kept fight).
  const imported = await importFixture(p, 'mirumoto', d => { d.fields.f_name = 'Another character'; });
  await mode(p, 'play'); await tab(p, 'Combat'); await openLog(p);
  is('WL1712-OPEN-ANOTHER-CLEARS', [imported, (await logRows(p)).length, await text(p, '#wl1712Log .wl1712-note')], [true, 0, 'No Wounds logged yet.']);
  // Print keeps the sheet's own wound controls and leaves the log off the page.
  await p.emulateMedia({media: 'print'});
  const pr = await T(p, () => ({ctl: getComputedStyle(document.querySelector('.wound-section .wound-controls')).display, log: getComputedStyle(document.getElementById('wl1712Log')).display}));
  await p.emulateMedia({media: 'screen'});
  check('WL1712-PRINT', pr.ctl !== 'none' && pr.log === 'none', pr);
  noErrors(check, 'WL1712-NO-ERRORS', p); // guard
  await c.close();

  // Merely looking at the controls must not mark a saved character as edited.
  const saved = await open(b, false, sheet, 'mirumoto');
  await T(saved.p, () => document.getElementById('btnSave').click());
  await saved.p.waitForFunction(() => !!document.getElementById('charSelect').value);
  await mode(saved.p, 'play'); await tab(saved.p, 'Combat'); await openLog(saved.p);
  const before = await T(saved.p, async () => {
    const C = window.__L5R_TEST__.CL11; await C.flush(); return {text: C.snapshot(), writes: C.writes};
  });
  const unchanged = () => T(saved.p, async old => {
    const C = window.__L5R_TEST__.CL11;
    await C.flush();
    return [C.snapshot() === old.text, C.writes - old.writes];
  }, before);
  await saved.p.click('#wl1712Adjust');
  const during = await unchanged();
  await saved.p.click('#wl1712Adjust'); await closeInfo(saved.p);
  is('WL1712-NO-EMPTY-SAVE', [during, await unchanged(), saved.p.errors, saved.p.dialogs], [[true, 0], [true, 0], [], []]);
  await saved.c.close();
};

// ---------------- 17.13 — Rest ----------------
SECTIONS['17.13'] = async (b, sheet, check, is) => {
  const place = p => T(p, () => { const r = document.getElementById('rs1713Rest'); if (!r) return null; const q = r.getBoundingClientRect();
    const v = document.querySelector('.sh161-s[data-stat="void"]').getBoundingClientRect(); const s = r.querySelector('svg').getBoundingClientRect();
    const shield = document.querySelector('#sh161Header .sh161-shield svg');
    return {parent: r.parentElement.className, prev: (r.previousElementSibling || {}).className || '', w: Math.round(q.width), h: Math.round(q.height), right: Math.round(q.right), vw: innerWidth,
      rowOfVoid: Math.abs(q.top + q.height / 2 - (v.top + v.height / 2)) < 20, icon: Math.round(s.width), label: r.textContent.trim(), ghost: r.classList.contains('ghost'),
      sameInk: !!shield && getComputedStyle(r.querySelector('svg')).color === getComputedStyle(shield).color}; });
  const {c, p} = await open(b, true, sheet, 'mirumoto'); await mode(p, 'play'); await tab(p, 'Combat');
  check('RS1713-INSTALLED', await has(p, 'RS1713'));
  const ph = await place(p);
  check('RS1713-PHONE-PLACE', !!ph && /sh161-stats/.test(ph.parent) && ph.rowOfVoid && ph.right <= ph.vw - 8 && ph.h >= 34 && ph.h <= 40, ph);
  check('RS1713-DRAWN-LIKE-MANAGE', !!ph && ph.ghost && ph.icon === 18 && ph.label === 'Rest' && ph.sameInk, ph);
  await setWounds(p, 11); await setVoid(p, 0);
  await p.click('#rs1713Rest'); await waitInfo(p);
  const w = await T(p, () => ({t: document.getElementById('stanceInfoTitle').textContent, icon: (document.querySelector('#stanceInfoTitle svg') || {getAttribute: () => null}).getAttribute('width'),
    sub: document.getElementById('stanceInfoRing').textContent, body: document.getElementById('stanceInfoBody').innerText.replace(/\s+/g, ' '), tabs: document.querySelectorAll('.rs1713-tab').length}));
  check('RS1713-WINDOW', w.t === 'Rest' && w.icon === '24' && w.sub === 'Nothing is spent until you press Rest' && w.tabs === 0, w);
  check('RS1713-SAYS-WHAT-COMES-BACK', /Heals 7 \(2 × Stamina 3 \+ Insight Rank 1\): 11 → 4, Nicked → Healthy/.test(w.body) && /0 of 2 left → 2 of 2/.test(w.body) &&
    /Uses once a session \(Luck, for example\) keep their own Reset buttons/.test(w.body) && /You can undo a rest straight afterwards\./.test(w.body), w.body);
  await T(p, () => document.querySelector('.rs1713-cancel').click()); await waitInfoGone(p);
  is('RS1713-CANCEL-SPENDS-NOTHING', [await wounds(p), await voidPts(p)], [11, 0]);
  await p.click('#rs1713Rest'); await waitInfo(p); await p.click('#rs1713Night'); await settle(p);
  is('RS1713-NIGHT', [await wounds(p), await voidPts(p), await text(p, '.rs1713-said')], [4, 2, 'Rested: healed 7 Wounds · Void Points 0 of 2 left → 2 of 2.']);
  const log = await has(p, 'WL1712');
  await p.click('#rs1713Undo'); await waitInfoGone(p);
  is('RS1713-UNDO', [await wounds(p), await voidPts(p)], [11, 0]);
  if (log) { await p.click('#rs1713Rest'); await waitInfo(p); await p.click('#rs1713Night'); await settle(p); await closeInfo(p); await openLog(p); }
  is('RS1713-IN-THE-LOG', log ? ((await logRows(p))[0] || {}).t : null, log ? 'a night’s rest: healed 7 → Healthy' : null);
  if (log) { await p.click('#wl1712Undo'); await settle(p); await closeInfo(p); }
  is('RS1713-LOG-UNDO-PUTS-ALL-BACK', log ? [await wounds(p), await voidPts(p)] : null, log ? [11, 0] : null);
  // From the Wounds window's night's rest line.
  await p.click('#wd1711OpenHeal'); await waitInfo(p);
  const link = await T(p, () => !!document.getElementById('rs1713FromHeal'));
  if (link) { await p.click('#rs1713FromHeal'); await until(p, () => document.getElementById('stanceInfoTitle').textContent === 'Rest'); }
  is('RS1713-FROM-HEAL', [link, await T(p, () => document.getElementById('stanceInfoTitle').textContent)], [true, 'Rest']);
  await closeInfo(p);
  // In a fight: greyed, and a tap says why.
  await fight(p, true);
  const g = await until(p, () => { const r = document.getElementById('rs1713Rest'); return r.getAttribute('aria-disabled') === 'true' && parseFloat(getComputedStyle(r).opacity) < 0.5; });
  check('RS1713-GREYED-IN-A-FIGHT', g);
  await p.click('#rs1713Rest', {force: true}); await settle(p);
  const why = await T(p, () => { const e = document.getElementById('rs1713Why'); return e && !e.hidden && e.getClientRects().length ? e.textContent : null; });
  is('RS1713-SAYS-WHY', [await overlayOn(p), why], [false, 'Rest waits until the fight ends: untick In a fight first.']);
  await fight(p, false);
  check('RS1713-FIGHT-OVER', await until(p, () => document.getElementById('rs1713Rest').getAttribute('aria-disabled') === 'false' && document.getElementById('rs1713Why').hidden));
  // Short rest (4 hours) only with Touch of the Spirit Realms (Yume-do): Void Points only.
  await T(p, () => { const S = window.__L5R_TEST__; const d = S.collectData();
    d.adv = (d.adv || []).concat([{name: 'Touch of the Spirit Realms', cost: '5', desc: '', config: {type: 'spiritRealmTouch', revision: 1, realm: 'Yume-do', value: 'Yume-do'}}]);
    S.applyData(d); S.recalcAll(); });
  await tab(p, 'Combat'); await setWounds(p, 11); await setVoid(p, 0);
  await p.click('#rs1713Rest'); await waitInfo(p);
  const tabs = await T(p, () => [...document.querySelectorAll('.rs1713-tab')].map(x => x.textContent));
  is('RS1713-SHORT-WITH-YUMEDO', tabs, ['A night · 8 hours', 'Short · 4 hours']);
  await T(p, () => document.querySelector('.rs1713-tab[data-tab="short"]').click()); await settle(p);
  const sh = await text(p, '.rs1713-pane[data-pane="short"]');
  check('RS1713-SHORT-SAYS', /0 of 2 left → 2 of 2 \(Yume-do\)/.test(sh || '') && /Wounds and spell slots wait for a night’s rest/.test(sh || '') && !/Heals/.test(sh || ''), sh);
  await p.click('#rs1713Short'); await settle(p);
  is('RS1713-SHORT-VOID-ONLY', [await wounds(p), await voidPts(p)], [11, 2]);
  await closeInfo(p);
  noErrors(check, 'RS1713-NO-ERRORS', p); // guard
  await c.close();
  // Laptop: after the stats.
  const lap = await open(b, false, sheet, 'mirumoto');
  const lp = await place(lap.p);
  check('RS1713-LAPTOP-PLACE', !!lp && /sh161-band/.test(lp.parent) && /sh161-stats/.test(lp.prev) && lp.h >= 34 && lp.h <= 40, lp);
  await lap.c.close();
  // A caster: every used spell slot back, the shared Bonus slots too; Undo puts them back.
  const d = await open(b, true, sheet, 'dense'); await mode(d.p, 'play'); await tab(d.p, 'Combat');
  const slots = () => T(d.p, () => ({fire: document.getElementById('spell_used_fire').value, bonus: document.getElementById('spell_bonus_used_shared').value}));
  await T(d.p, () => { document.getElementById('spell_used_fire').value = '2'; document.getElementById('spell_bonus_used_shared').value = '1'; window.__L5R_TEST__.renderAllSpellSlots(); });
  await d.p.click('#rs1713Rest'); await waitInfo(d.p);
  const sl = await text(d.p, '.rs1713-pane[data-pane="night"]');
  check('RS1713-SPELL-SLOTS-LISTED', /SPELL SLOTS|Spell slots/.test(sl || '') && /Fire 1 of 3 left → 3 of 3 · Bonus 2 of 3 left → 3 of 3 · the others are already full/.test(sl || ''), sl);
  await d.p.click('#rs1713Night'); await settle(d.p);
  is('RS1713-SLOTS-SUMMARY', await text(d.p, '.rs1713-said'),
    'Rested: Void Points Already full (3 of 3) · Spell slots Fire 1 of 3 left → 3 of 3 · Bonus 2 of 3 left → 3 of 3 · the others are already full.');
  is('RS1713-SPELL-SLOTS-BACK', await slots(), {fire: '0', bonus: '0'});
  await d.p.click('#rs1713Undo'); await waitInfoGone(d.p);
  is('RS1713-UNDO-SLOTS', await slots(), {fire: '2', bonus: '1'});
  await T(d.p, () => {
    document.getElementById('spell_used_fire').value = '0';
    document.getElementById('spell_bonus_used_shared').value = '0';
    document.getElementById('spell_used_air').value = '2';
    window.__L5R_TEST__.renderAllSpellSlots();
  });
  await setVoid(d.p, 2);
  await d.p.click('#rs1713Rest'); await waitInfo(d.p);
  is('RS1713-AIR-AND-VOID', await T(d.p, () => [...document.querySelectorAll('.rs1713-pane[data-pane="night"] .rs1713-v')].slice(1, 3).map(e => e.textContent)),
    ['2 of 3 left → 3 of 3', 'Air 0 of 2 left → 2 of 2 · the others are already full']);
  await d.c.close();
};

// ---------------- 17.14 — Your fight kept ----------------
SECTIONS['17.14'] = async (b, sheet, check, is) => {
  const state = p => T(p, () => ({active: document.getElementById('isCombatActive').value, toggle: document.getElementById('combatActiveToggle').checked,
    round: document.getElementById('combatRoundNumber').value, stance: document.getElementById('combatStance').value,
    tile: (document.querySelector('.stance-tile.selected') || {dataset: {}}).dataset.stance || null}));
  const banner = p => T(p, () => { const e = document.getElementById('fk1714Kept'); if (!e || e.hidden || !e.getClientRects().length) return null;
    const h = document.querySelector('.car-page[data-tab-label="Combat"]:not([data-clone]) .section h2');
    return {head: e.querySelector('b').textContent, line: e.querySelector('.fk1714-line').textContent, afterHeading: !!h && h.nextElementSibling === e}; });
  const {c, p} = await open(b, true, sheet, 'mirumoto');
  check('FK1714-INSTALLED', await has(p, 'FK1714'));
  is('FK1714-NOTHING-OUT-OF-A-FIGHT', await T(p, () => 'fight1714' in window.__L5R_TEST__.collectData()), false);
  await T(p, () => document.getElementById('btnSave').click());
  await until(p, () => !!document.getElementById('charSelect').value);
  const id = await T(p, () => document.getElementById('charSelect').value);
  await mode(p, 'play'); await tab(p, 'Combat');
  await fight(p, true);
  await p.click('#btnNextRound'); await p.click('#btnNextRound');
  await until(p, () => document.getElementById('combatRoundNumber').value === '3');
  await p.locator('.stance-tile-btn[data-stance="defense"]').click();
  await until(p, () => document.getElementById('combatStance').value === 'Defense');
  const log = await has(p, 'WL1712'), wd = await has(p, 'WD1711');
  if (wd) await (async () => { await p.locator('#voidSpendButtons button[data-void="damage"]').click(); await waitInfo(p); await p.fill('#wd1711Damage', '20'); await settle(p); await p.click('#wd1711Take'); await waitInfoGone(p); })();
  else await T(p, () => window.__L5R_TEST__.spendVoid('+1k1'));
  const kept = await T(p, () => window.__L5R_TEST__.collectData().fight1714);
  check('FK1714-SAVED-IN-A-FIGHT', !!kept && kept.active === true && kept.round === 3 && kept.stance === 'Defense' && !!kept.ledger['3'] && kept.ledger['3'].void !== undefined &&
    (log ? Array.isArray(kept.log) && kept.log.length === 1 : !kept.log), kept);
  const was = {state: await state(p), wounds: await wounds(p), void: await voidPts(p), ledger: await ledger(p)};
  // Reload: the page starts fresh; opening the character brings the fight back.
  await T(p, () => window.__L5R_TEST__.CL11.flush());
  await p.reload({waitUntil: 'domcontentloaded'});
  await p.waitForFunction(() => window.__L5R_TEST__?.CL11?.ready, null, {timeout: 60000});
  await p.waitForFunction(() => !document.getElementById('l5rSplash'), null, {timeout: 30000});
  is('FK1714-RELOAD-STARTS-FRESH', await state(p), {active: '0', toggle: false, round: '1', stance: 'Attack', tile: 'attack'});
  await T(p, id => window.__L5R_TEST__.CL11.openCharacter(id), id);
  await until(p, () => document.getElementById('f_name').value === 'Mirumoto Kenji' && document.getElementById('isCombatActive').value === '1');
  await mode(p, 'play'); await tab(p, 'Combat');
  const now = {state: await state(p), wounds: await wounds(p), void: await voidPts(p), ledger: await ledger(p)};
  is('FK1714-FIGHT-BACK', now, was);
  await T(p, () => { window.__fk1714Snap = window.__L5R_TEST__.collectData(); });
  is('FK1714-BANNER', await banner(p), {head: 'Your fight was kept', line: log ? 'Round 3, Defense stance, the Void you spent this Round and the wound log.' : 'Round 3, Defense stance and the Void you spent this Round.', afterHeading: true});
  if (log) await openLog(p);
  is('FK1714-LOG-BACK', log ? (await logRows(p)).map(r => r.t) : null, log ? ['Round 3 · took 7 (20 − Reduction 3 − Void 10) → Healthy'] : null);
  if (log) await closeInfo(p);
  is('FK1714-ROUND-SPEND-HOLDS', await T(p, () => window.__L5R_TEST__.canSpendVoid('+1k1').ok), false);
  await p.click('#fk1714Close'); await settle(p);
  is('FK1714-X-CLOSES', await banner(p), null);
  // The fight ending takes the note with it. (The kept fight is loaded again from a snapshot taken after reopening.)
  const again = async () => { await T(p, () => window.__L5R_TEST__.applyData(window.__fk1714Snap)); return until(p, () => { const e = document.getElementById('fk1714Kept'); return !!e && !e.hidden; }); };
  check('FK1714-SHOWN-AGAIN', await again());
  await fight(p, false);
  is('FK1714-FIGHT-END-HIDES', await banner(p), null);
  // Out of a fight only the wound log is kept, and it brings back no fight.
  const out = await T(p, () => window.__L5R_TEST__.collectData().fight1714 || null);
  check('FK1714-OUT-OF-A-FIGHT', log ? !!out && out.active === false && Array.isArray(out.log) : out === null, out);
  // A save from before this unit (no key) loads as today.
  const oldSave = await importFixture(p, 'mirumoto', d => { d.fields.f_name = 'Earlier Kenji'; });
  await mode(p, 'play'); await tab(p, 'Combat');
  if (log) await openLog(p);
  is('FK1714-OLD-SAVE', [oldSave, await banner(p), log ? (await logRows(p)).length : 0, await T(p, () => document.getElementById('isCombatActive').value)], [true, null, 0, '0']);
  if (log) await closeInfo(p);
  // Starting a new sheet takes the note away.
  await again();
  await T(p, () => window.__L5R_TEST__.resetToBaseline()); await settle(p);
  is('FK1714-RESET-HIDES', await banner(p), null);
  const fresh = async p => [await state(p), await ledger(p), await T(p, () => {
    const S = window.__L5R_TEST__;
    return ['fullDefenseBonus', 'fullDefenseRound', 'voidPendingEffects', 'voidInitSkirmish'].map(k => document.getElementById(k).value)
      .concat([S.RA178?.last ?? null, document.getElementById('fk1714Kept').hidden, 'fight1714' in S.collectData()]);
  })];
  const clean = [{active: '0', toggle: false, round: '1', stance: 'Attack', tile: 'attack'}, {}, ['0', '0', '{}', '0', null, true, false]];
  is('FK1714-RESET-CLEARS', await fresh(p), clean);
  const snap = await T(p, () => window.__fk1714Snap);
  if (log) {
    await again();
    await T(p, data => window.__L5R_TEST__.applyData(data), {...snap, fight1714: out});
    await tab(p, 'Combat'); await openLog(p);
  }
  is('FK1714-LOG-ONLY', log ? [await state(p), await ledger(p), (await logRows(p)).map(r => r.t), await banner(p)] : null,
    log ? [clean[0], {}, ['Round 3 · took 7 (20 − Reduction 3 − Void 10) → Healthy'], null] : null);
  if (log) await closeInfo(p);
  await again();
  await T(p, data => window.__L5R_TEST__.applyData(data), {...snap, fight1714: {v: 1, active: true}});
  is('FK1714-INVALID-CLEARS', await fresh(p), clean);
  noErrors(check, 'FK1714-NO-ERRORS', p); // guard
  await c.close();

  // Device check 32. Save the Kuni first, then give Kenji his own saved fight.
  const other = await open(b, true, sheet, 'dense'), page = other.p;
  const save = async () => {
    await T(page, () => document.getElementById('btnSave').click());
    await until(page, () => !!document.getElementById('charSelect').value);
    await T(page, () => window.__L5R_TEST__.CL11.flush());
    return T(page, () => document.getElementById('charSelect').value);
  };
  const kuni = await save();
  const create = () => T(page, async () => { const S = window.__L5R_TEST__; await S.CL11.createNew(); S.CW112?.close(); });
  await create();
  await T(page, data => window.__L5R_TEST__.applyData(data), snap);
  const kenji = await save();
  const switchTo = async id => {
    await T(page, async id => { const C = window.__L5R_TEST__.CL11; await C.flush(); await C.openCharacter(id); }, id);
    await mode(page, 'play'); await tab(page, 'Combat');
    return T(page, () => document.getElementById('f_name').value);
  };
  is('FK1714-TWO-SAVES', [!!kuni && !!kenji && kuni !== kenji, await state(page)], [true, was.state]);
  is('FK1714-OPEN-KUNI', [await switchTo(kuni), await fresh(page)], [L.FIX.dense.fields.f_name, clean]);
  await save();
  is('FK1714-KUNI-SAVED-CLEAN', await T(page, async id => {
    const C = window.__L5R_TEST__.CL11; await C.load(); const data = C.find(id).data;
    return [data.fields.f_name, 'fight1714' in data];
  }, kuni), [L.FIX.dense.fields.f_name, false]);
  is('FK1714-KENJI-AGAIN', [await switchTo(kenji), await state(page), await ledger(page), await wounds(page), await voidPts(page), (await banner(page))?.head],
    ['Mirumoto Kenji', was.state, was.ledger, was.wounds, was.void, 'Your fight was kept']);
  is('FK1714-KUNI-AGAIN', [await switchTo(kuni), await fresh(page)], [L.FIX.dense.fields.f_name, clean]);
  await switchTo(kenji);
  await create();
  is('FK1714-NEW', await fresh(page), clean);
  noErrors(check, 'FK1714-SWITCH-NO-ERRORS', page);
  await other.c.close();

  // Exercise file Import on an unsaved sheet, with every transient field populated.
  const imp = await open(b, false, sheet);
  await T(imp.p, data => window.__L5R_TEST__.applyData(data), {...snap, fight1714: {...kept, fdBonus: 5, fdRound: 3,
    stance: 'Full Defense', pending: '{"armor":true}', init: '1', raises: {total: 2}}});
  is('FK1714-IMPORT', [await importFixture(imp.p, 'dense'), await fresh(imp.p)], [true, clean]);
  noErrors(check, 'FK1714-IMPORT-NO-ERRORS', imp.p);
  await imp.c.close();
};

async function run(unitId, expectedFile, sheet) {
  const expected = JSON.parse(fs.readFileSync(expectedFile, 'utf8'));
  const {check, done} = L.checker(expected.checks);
  // A check that compares what it got with what it wants (the shared checker takes a yes or no).
  const is = (id, got, want) => check(id, JSON.stringify(got) === JSON.stringify(want), {got, want});
  const info = L.sheetInfo(sheet || L.BUILD);
  console.log(`Phase 17 (Part H) ${unitId}: ${info.file} ${info.sha256} ${info.bytes}`);
  const b = await chromium.launch();
  try { await SECTIONS[unitId](b, info.file, check, is); }
  catch (e) { console.log('FAIL HARNESS-ERROR ' + String(e && e.stack || e).slice(0, 600)); }
  finally { await b.close(); }
  done();
}
module.exports = {run, SECTIONS};
