  // ============ PART H PHASE 17.13 — REST ============
  // Phase 17 (step 3 after Phase 15, the Combat tab: actions and wounds), release 17b, unit 17.13, approved by the owner
  // on 12 December 2026 (the step 3 board, round 1 cards 16 and 17, and round 2's icon): a Rest button in the header,
  // drawn like Manage, with a small campfire before the word (our own drawing: a flame over two crossed logs, 18 px, in
  // the ink and line weight of the header's Armor TN shield; also in the Rest window's title). Phone: the stats grid's
  // third column, on Void's row. Laptop: after the stats.
  //   The Rest window lists each change before anything happens. A night (8 hours): Wounds heal 2 x Stamina + Insight
  //   Rank (Core p.84; Quick Healer counts Stamina two higher, Core p.152), Void Points back to the Void Ring (Core p.78),
  //   and every used spell slot back, the shared Bonus slots included (slots are a day's casting, Core p.163). Uses once a
  //   session (Luck and the like) keep their own Reset buttons. A short rest (4 hours) only with Touch of the Spirit
  //   Realms (Yume-do), Core p.155: Void Points only (Feature 4.5.24 (Part I), TR4524, soft). Undo straight afterwards,
  //   in the window; with unit 17.12 the rest is also a line in the wound log, whose Undo puts all of it back.
  //   Greyed while In a fight is ticked (question 4 part 1); tapping it then says why, under the header.
  // DEPENDS ON unit 17.11 (WD1711: the Wounds change, the night's rest, revert) and unit 16.1 (Part H) (SH161: the
  // header). Without either this unit installs nothing.
  const REST_ENABLED = true;

  const RS1713 = (function(){
    const api = {installed: false, button: null, why: null, whyTimer: null, last: null, opened: 0};
    const $ = function(id){ return document.getElementById(id); };
    const int = function(v){ const n = parseInt(v, 10); return Number.isFinite(n) ? n : 0; };
    api.ICON = '<svg class="rs1713-fire" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 2.8c1.9 2.5 4.2 4.4 4.2 7.4A4.2 4.2 0 0 1 12 14.4a4.2 4.2 0 0 1-4.2-4c0-1.7.8-2.8 1.9-3.9.2 1.4.9 2.2 1.8 2.5-.4-2.3 0-4.3.5-6.2Z"/>' +
      '<path d="M12 14.4c-1.1 0-1.8-.8-1.8-1.8 0-1 .8-1.7 1.8-2.6 1 .9 1.8 1.6 1.8 2.6 0 1-.7 1.8-1.8 1.8Z"/>' +
      '<path d="M3.8 21 20.2 16.6M3.8 16.6 20.2 21"/></svg>';
    api.WHY = 'Rest waits until the fight ends: untick In a fight first.';
    api.enabled = function(){
      return REST_ENABLED === true && typeof WD1711 === 'object' && !!WD1711 && WD1711.installed === true &&
        typeof SH161 === 'object' && !!SH161 && SH161.installed === true && !!SH161.stats && !!SH161.band && !!SH161.wrap;
    };
    api.inFight = function(){ return typeof isCombatActive === 'function' && isCombatActive(); };
    api.yumedo = function(){ return typeof TR4524 === 'object' && !!TR4524 && typeof TR4524.first === 'function' && !!TR4524.first('Yume-do'); };

    // ---- What a rest brings back ----
    api.elements = function(){ return (typeof SPELL_ELEMENTS !== 'undefined' ? SPELL_ELEMENTS : []).map(function(e){ return e.key; }).filter(function(k){ return !!$('spell_used_' + k); }); };
    api.snapshot = function(){
      const s = {void: int(($('void_current') || {}).value), used: {}, bonus: int(($('spell_bonus_used_shared') || {}).value), visual: {}};
      api.elements().forEach(function(k){ s.used[k] = int($('spell_used_' + k).value); const v = $('spell_bonus_used_visual_' + k); s.visual[k] = v ? int(v.value) : 0; });
      return s;
    };
    api.voidRing = function(){ return Math.max(1, Math.min(10, int(($('ring_void') || {}).value || '1'))); };
    api.caster = function(){
      const cell = SH161.cells && SH161.cells.slots;
      return !!cell && !cell.hidden;
    };
    api.plan = function(kind){
      const s = api.snapshot(), ring = api.voidRing(), taken = WD1711.taken();
      const night = WD1711.night();
      const heal = kind === 'night' ? Math.min(taken, night.amount) : 0;
      const slots = api.elements().map(function(k){
        const max = Math.max(0, Math.min(10, int(($('ring_' + k) || {}).value)));
        return {key: k, name: k.charAt(0).toUpperCase() + k.slice(1), max: max, left: Math.max(0, max - s.used[k])};
      }).filter(function(x){ return x.left < x.max; });
      const bonusLeft = Math.max(0, ring - s.bonus);
      return {kind: kind, before: s, ring: ring, taken: taken, night: night, heal: heal, after: taken - heal, slots: slots,
        bonus: s.bonus > 0 ? {left: bonusLeft, max: ring} : null};
    };
    api.apply = function(plan){
      const pts = $('void_current');
      if(pts){ pts.value = String(plan.ring); if(typeof renderVoidPips === 'function') renderVoidPips(); }
      if(plan.kind === 'night'){
        api.elements().forEach(function(k){ $('spell_used_' + k).value = '0'; const v = $('spell_bonus_used_visual_' + k); if(v) v.value = '0'; });
        const b = $('spell_bonus_used_shared'); if(b) b.value = '0';
        if(typeof renderAllSpellSlots === 'function') renderAllSpellSlots();
      }
      if(typeof renderVoidPanel === 'function') renderVoidPanel();
      let entry = null;
      if(plan.heal > 0){
        entry = WD1711.change(plan.taken - plan.heal, {kind: 'rest', text: 'a night’s rest: healed ' + plan.heal, restore: plan.before});
      } else if(typeof recalcAll === 'function') recalcAll();
      api.last = {plan: plan, entry: entry};
      return api.last;
    };
    // Puts back what a rest changed: its Void Points and spell slots (and, through WD1711.revert, its Wounds).
    api.restore = function(s){
      if(!s) return;
      const pts = $('void_current');
      if(pts && Number.isFinite(s.void)){ pts.value = String(s.void); if(typeof renderVoidPips === 'function') renderVoidPips(); }
      api.elements().forEach(function(k){
        if(s.used && Number.isFinite(s.used[k])) $('spell_used_' + k).value = String(s.used[k]);
        const v = $('spell_bonus_used_visual_' + k); if(v && s.visual && Number.isFinite(s.visual[k])) v.value = String(s.visual[k]);
      });
      const b = $('spell_bonus_used_shared'); if(b && Number.isFinite(s.bonus)) b.value = String(s.bonus);
      if(typeof renderAllSpellSlots === 'function') renderAllSpellSlots();
      if(typeof renderVoidPanel === 'function') renderVoidPanel();
    };
    api.undo = function(){
      const last = api.last;
      if(!last) return false;
      api.last = null;
      if(last.entry) WD1711.revert(last.entry);
      else { api.restore(last.plan.before); if(typeof recalcAll === 'function') recalcAll(); }
      return true;
    };

    // ---- The window ----
    const el = function(tag, cls, text){ const e = document.createElement(tag); if(cls) e.className = cls; if(text !== undefined) e.textContent = text; return e; };
    const close = function(){ if(typeof closeStanceInfo === 'function') closeStanceInfo(); };
    const line = function(k, v){ const d = el('div', 'rs1713-line'); d.append(el('span', 'rs1713-k', k), el('span', 'rs1713-v', v)); return d; };
    api.title = function(){
      const t = $('stanceInfoTitle');
      if(!t) return;
      t.textContent = '';
      t.classList.add('rs1713-title');
      const holder = el('span', 'rs1713-ticon'); holder.innerHTML = api.ICON.replace('width="18" height="18"', 'width="24" height="24"');
      t.append(holder.firstChild, el('span', '', 'Rest'));
    };
    const refill = function(left, max){ return left + ' of ' + max + ' left → ' + max + ' of ' + max; };
    const voidText = function(p){
      return p.before.void < p.ring ? refill(p.before.void, p.ring) + (p.kind === 'short' ? ' (Yume-do)' : '')
        : 'Already full (' + p.ring + ' of ' + p.ring + ')';
    };
    const slotText = function(p){
      const bits = p.slots.map(function(x){ return x.name + ' ' + refill(x.left, x.max); });
      if(p.bonus) bits.push('Bonus ' + refill(p.bonus.left, p.bonus.max));
      if(!bits.length) return 'All full';
      return bits.join(' · ') + (bits.length < api.elements().length + 1 ? ' · the others are already full' : '');
    };
    api.pane = function(kind){
      const p = api.plan(kind);
      const pane = el('div', 'rs1713-pane');
      pane.dataset.pane = kind;
      if(kind === 'night'){
        pane.appendChild(line('Wounds', p.taken ? 'Heals ' + p.heal + ' (' + p.night.how + '): ' + p.taken + ' → ' + p.after + ', ' +
          WD1711.levelName(p.taken) + ' → ' + WD1711.levelName(p.after) : 'No Wounds to heal'));
      }
      pane.appendChild(line('Void Points', voidText(p)));
      if(kind === 'night' && (api.caster() || p.slots.length || p.bonus)){
        pane.appendChild(line('Spell slots', slotText(p)));
      }
      if(kind === 'night') pane.appendChild(line('Not reset', 'Uses once a session (Luck, for example) keep their own Reset buttons'));
      else pane.appendChild(line('Not changed', 'Wounds and spell slots wait for a night’s rest'));
      const two = el('div', 'rs1713-two');
      const cancel = el('button', 'ghost rs1713-cancel', 'Cancel'); cancel.type = 'button';
      cancel.addEventListener('click', close);
      const go = el('button', 'ghost rs1713-go', kind === 'night' ? 'Rest 8 hours' : 'Rest 4 hours'); go.type = 'button';
      go.id = kind === 'night' ? 'rs1713Night' : 'rs1713Short';
      go.addEventListener('click', function(){ api.done(api.apply(api.plan(kind))); });
      two.append(cancel, go);
      pane.appendChild(two);
      pane.appendChild(el('p', 'rs1713-note', 'You can undo a rest straight afterwards.'));
      return pane;
    };
    // After a rest: what it did, with Undo.
    api.done = function(last){
      const body = $('stanceInfoBody'), p = last.plan;
      const sub = $('stanceInfoRing'); if(sub) sub.textContent = p.kind === 'night' ? 'A night’s rest (8 hours)' : 'A short rest (4 hours)';
      const win = el('div', 'rs1713-win rs1713-done');
      const bits = [];
      if(p.heal) bits.push('healed ' + p.heal + (p.heal === 1 ? ' Wound' : ' Wounds'));
      bits.push('Void Points ' + voidText(p));
      if(p.kind === 'night' && (p.slots.length || p.bonus)) bits.push('Spell slots ' + slotText(p));
      win.appendChild(el('p', 'rs1713-said', 'Rested: ' + bits.join(' · ') + '.'));
      const two = el('div', 'rs1713-two');
      const undo = el('button', 'ghost rs1713-undo', 'Undo rest'); undo.type = 'button'; undo.id = 'rs1713Undo';
      undo.addEventListener('click', function(){ api.undo(); close(); if(typeof setStatus === 'function') setStatus('Rest undone.'); });
      const ok = el('button', 'ghost rs1713-close', 'Close'); ok.type = 'button';
      ok.addEventListener('click', close);
      two.append(undo, ok);
      win.appendChild(two);
      body.textContent = '';
      body.appendChild(win);
      if(typeof setStatus === 'function') setStatus('Rested: ' + bits.join(', ') + '.');
    };
    api.open = function(tab){
      if(typeof populateInfoOverlay !== 'function' || !$('stanceInfoBody')) return false;
      populateInfoOverlay('Rest', 'Nothing is spent until you press Rest', '');
      api.title();
      const body = $('stanceInfoBody');
      const win = el('div', 'rs1713-win');
      const kinds = api.yumedo() ? [['night', 'A night · 8 hours'], ['short', 'Short · 4 hours']] : [['night', 'A night · 8 hours']];
      if(kinds.length > 1){
        const tabs = el('div', 'rs1713-tabs');
        kinds.forEach(function(k){
          const b = el('button', 'ghost rs1713-tab', k[1]); b.type = 'button'; b.dataset.tab = k[0];
          b.addEventListener('click', function(){ api.show(win, k[0]); });
          tabs.appendChild(b);
        });
        win.appendChild(tabs);
      }
      kinds.forEach(function(k){ win.appendChild(api.pane(k[0])); });
      body.textContent = '';
      body.appendChild(win);
      api.show(win, tab === 'short' && kinds.length > 1 ? 'short' : 'night');
      api.opened++;
      return true;
    };
    api.show = function(win, kind){
      win.querySelectorAll('.rs1713-tab').forEach(function(b){ const on = b.dataset.tab === kind; b.classList.toggle('rs1713-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      win.querySelectorAll('.rs1713-pane').forEach(function(p){ p.hidden = p.dataset.pane !== kind; });
    };
    // The button: in a fight it only says why.
    api.press = function(){
      if(api.inFight()){ api.say(); return false; }
      api.hush();
      return api.open('night');
    };
    api.say = function(){
      if(!api.why) return;
      api.why.hidden = false;
      clearTimeout(api.whyTimer);
      api.whyTimer = setTimeout(api.hush, 8000);
    };
    api.hush = function(){ clearTimeout(api.whyTimer); if(api.why) api.why.hidden = true; };

    // ---- The header ----
    api.build = function(){
      const b = el('button', 'ghost rs1713-btn print-hide');
      b.type = 'button';
      b.id = 'rs1713Rest';
      b.innerHTML = api.ICON + '<span>Rest</span>';
      b.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); api.press(); });
      api.button = b;
      const why = el('p', 'rs1713-why', api.WHY);
      why.id = 'rs1713Why';
      why.setAttribute('role', 'status');
      why.hidden = true;
      api.why = why;
    };
    api.place = function(){
      const b = api.button;
      if(!b) return;
      const phone = typeof SH161.phone === 'function' && SH161.phone();
      const host = phone ? SH161.stats : SH161.band;
      if(b.parentElement !== host || (!phone && b.previousElementSibling !== SH161.stats)){
        if(phone) host.appendChild(b); else SH161.stats.after(b);
      }
      b.classList.toggle('rs1713-in-grid', phone);
      if(api.why.parentElement !== SH161.wrap || api.why !== SH161.wrap.lastElementChild) SH161.wrap.appendChild(api.why);
    };
    api.render = function(){
      if(!api.button) return;
      api.place();
      const fight = api.inFight();
      api.button.classList.toggle('rs1713-off', fight);
      api.button.setAttribute('aria-disabled', fight ? 'true' : 'false');
      api.button.setAttribute('aria-label', fight ? 'Rest: waits until the fight ends' : 'Rest');
      if(!fight) api.hush();
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      api.build();
      document.body.classList.add('rs1713-on');
      api.installed = true;
      SH161.onRender.push(api.render);
      // The Wounds window's night's rest line points here.
      WD1711.nightLinks.push(function(txt){
        txt.appendChild(document.createTextNode(' and brings back Void Points and spell slots: '));
        const a = el('button', 'rs1713-link', 'Rest ›'); a.type = 'button'; a.id = 'rs1713FromHeal';
        a.addEventListener('click', function(){ close(); api.press(); });
        txt.appendChild(a);
      });
      // A rest in the wound log is taken back whole: its Void Points and spell slots too.
      WD1711.reverters.rest = function(entry){ api.restore(entry.restore); if(api.last && api.last.entry && api.last.entry.before === entry.before && api.last.entry.after === entry.after) api.last = null; };
      if(window.matchMedia){
        const mq = window.matchMedia(SH161.PHONE);
        if(typeof mq.addEventListener === 'function') mq.addEventListener('change', api.render);
        else if(typeof mq.addListener === 'function') mq.addListener(api.render);
      }
      api.render();
      return true;
    };
    return api;
  })();
  if(REST_ENABLED) RS1713.install();
  // ============ END PART H PHASE 17.13 RS1713 ============
