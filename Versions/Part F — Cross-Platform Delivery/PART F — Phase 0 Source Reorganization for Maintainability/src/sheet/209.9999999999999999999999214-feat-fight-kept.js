  // ============ PART H PHASE 17.14 — YOUR FIGHT KEPT ============
  // Phase 17 (step 3 after Phase 15, the Combat tab: actions and wounds), release 17b, unit 17.14, approved by the owner
  // on 12 December 2026 (the step 3 board, round 1 card 18): a fight survives the app closing or the page reloading.
  //   While In a fight is ticked, or while the wound log (unit 17.12) has lines, the save carries the fight under its
  //   own key: the Round, the stance, Full Defense's bonus, the Void spent this Round (the Round's ledger), the Void
  //   effects waiting for a roll, In a fight, the wound log and the Raises called for the latest attack (unit 17.8).
  //   The sheet's own autosave (Phase 11, Part K) writes it as you play, so reopening the character brings the fight
  //   back, with "Your fight was kept" and a ✕ at the top of the Combat page. It goes away on ✕, when the fight ends,
  //   or when another character is opened.
  //   A save without the key starts out of combat, with a fresh Round and stance. Nothing else in the save
  //   changes, so no save-format step is needed: the key is simply absent from an older save.
  // Trunk only: the Round and stance state of Part C (prerequisite P1, Features 2 and 4). Soft: unit 17.12 (WL1712)
  // for the wound log, unit 17.8 (RA178) for the called Raises; without either, the rest is still kept.
  const FIGHT_KEPT_ENABLED = true;

  const FK1714 = (function(){
    const api = {installed: false, KEY: 'fight1714', VERSION: 1, banner: null, restored: null};
    const $ = function(id){ return document.getElementById(id); };
    const int = function(v){ const n = parseInt(v, 10); return Number.isFinite(n) ? n : 0; };
    api.enabled = function(){
      return FIGHT_KEPT_ENABLED === true && typeof collectData === 'function' && typeof applyData === 'function' &&
        typeof isCombatActive === 'function' && typeof getCombatRound === 'function' && typeof getRoundLedger === 'function' &&
        typeof getCurrentStance === 'function' && !!$('combatRoundNumber') && !!$('combatRoundLedger') && !!$('combatStance');
    };
    api.log = function(){ return (typeof WL1712 === 'object' && WL1712 && WL1712.installed === true) ? WL1712 : null; };
    api.raises = function(){ return (typeof RA178 === 'object' && RA178 && RA178.installed === true) ? RA178 : null; };

    // ---- What is kept ----
    api.state = function(){
      const log = api.log(), ra = api.raises();
      const entries = log ? log.entries.slice() : [];
      const active = isCombatActive();
      if(!active && !entries.length) return null;
      const s = {v: api.VERSION, active: active, round: getCombatRound(), stance: getCurrentStance(), ledger: getRoundLedger(),
        fdBonus: int(($('fullDefenseBonus') || {}).value), fdRound: int(($('fullDefenseRound') || {}).value),
        pending: String(($('voidPendingEffects') || {}).value || '{}'), init: String(($('voidInitSkirmish') || {}).value || '0')};
      if(entries.length) s.log = JSON.parse(JSON.stringify(entries));
      const called = ra && ra.last && ra.last.raises;
      if(active && called && called.total) s.raises = JSON.parse(JSON.stringify(called));
      return s;
    };
    api.valid = function(s){
      return !!s && typeof s === 'object' && s.v === api.VERSION && typeof s.active === 'boolean';
    };
    const redraw = function(){
      if(typeof renderCombatRoundUI === 'function') renderCombatRoundUI();
      if(typeof renderStanceTiles === 'function') renderStanceTiles();
      if(typeof renderVoidPanel === 'function') renderVoidPanel();
      if(typeof recalcAll === 'function') recalcAll();
    };
    // These fields belong to the page. Never let the next character save the previous fight.
    api.clearFight = function(){
      if(typeof setCombatActive === 'function') setCombatActive(false);
      if(typeof resetCombatRound === 'function') resetCombatRound();
      $('combatStance').value = 'Attack';
      if($('fullDefenseBonus')) $('fullDefenseBonus').value = '0';
      if($('fullDefenseRound')) $('fullDefenseRound').value = '0';
      if($('voidPendingEffects')) $('voidPendingEffects').value = '{}';
      if($('voidInitSkirmish')) $('voidInitSkirmish').value = '0';
      const ra = api.raises();
      if(ra) ra.last = null;
      redraw();
    };
    // Puts a kept fight back. A kept wound log alone (no fight) brings back the log only.
    api.restore = function(s){
      const log = api.log(), ra = api.raises();
      if(log && Array.isArray(s.log)) log.load(s.log);
      if(!s.active || !Number.isInteger(s.round) || s.round < 1 || typeof STANCE_LIBRARY === 'undefined' ||
         !STANCE_LIBRARY.some(function(x){ return x.name === s.stance; })) return false;
      $('combatRoundNumber').value = String(Math.max(1, int(s.round) || 1));
      $('combatRoundLedger').value = JSON.stringify(s.ledger && typeof s.ledger === 'object' ? s.ledger : {});
      $('combatStance').value = s.stance;
      if($('fullDefenseBonus')) $('fullDefenseBonus').value = String(Math.max(0, int(s.fdBonus)));
      if($('fullDefenseRound')) $('fullDefenseRound').value = String(Math.max(0, int(s.fdRound)));
      if($('voidPendingEffects')){
        let pending = '{}';
        try { const o = JSON.parse(s.pending || '{}'); if(o && typeof o === 'object') pending = JSON.stringify(o); } catch(e){ /* kept as none */ }
        $('voidPendingEffects').value = pending;
      }
      if($('voidInitSkirmish')) $('voidInitSkirmish').value = String(Math.max(0, int(s.init)));
      if(typeof setCombatActive === 'function') setCombatActive(true); else $('isCombatActive').value = '1';
      if(ra) ra.last = (s.raises && typeof s.raises === 'object') ? {context: null, raises: s.raises} : null;
      redraw();
      return true;
    };
    // The banner's second line: what came back, in the order the card names them.
    api.said = function(s){
      const bits = ['Round ' + Math.max(1, int(s.round) || 1), (s.stance || 'Attack') + ' stance'];
      if(s.stance === 'Full Defense' && int(s.fdBonus) && int(s.fdRound) === int(s.round)) bits.push('Full Defense’s +' + int(s.fdBonus));
      const spent = s.ledger && s.ledger[String(s.round)];
      if(spent && spent.void !== undefined) bits.push('the Void you spent this Round');
      if(s.raises && s.raises.total) bits.push('the Raises you called');
      if(Array.isArray(s.log) && s.log.length) bits.push('the wound log');
      const last = bits.pop();
      return bits.join(', ') + ' and ' + last + '.';
    };

    // ---- The banner ----
    api.build = function(){
      const b = document.createElement('div');
      b.className = 'fk1714-banner print-hide';
      b.id = 'fk1714Kept';
      b.setAttribute('role', 'status');
      b.hidden = true;
      const text = document.createElement('div');
      text.className = 'fk1714-text';
      const head = document.createElement('b');
      head.textContent = 'Your fight was kept';
      const line = document.createElement('span');
      line.className = 'fk1714-line';
      text.append(head, line);
      const x = document.createElement('button');
      x.type = 'button';
      x.className = 'fk1714-x';
      x.id = 'fk1714Close';
      x.setAttribute('aria-label', 'Close: your fight was kept');
      x.textContent = '✕';
      x.addEventListener('click', function(){ api.hide(); });
      b.append(text, x);
      api.banner = b;
    };
    api.place = function(){
      const h = document.querySelector('.car-page[data-tab-label="Combat"]:not([data-clone]) .section h2');
      if(h && api.banner && h.nextElementSibling !== api.banner) h.after(api.banner);
      return !!h;
    };
    api.show = function(s){
      if(!api.banner || !api.place()) return;
      api.banner.querySelector('.fk1714-line').textContent = api.said(s);
      api.banner.hidden = false;
    };
    api.hide = function(){ if(api.banner) api.banner.hidden = true; api.restored = null; };

    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      api.build();
      api.place();
      document.body.classList.add('fk1714-on');
      api.installed = true;
      const previousCollect = collectData;
      collectData = function(){
        const data = previousCollect.apply(this, arguments);
        if(data && typeof data === 'object'){
          const s = api.state();
          if(s) data[api.KEY] = s; else delete data[api.KEY];
        }
        return data;
      };
      const previousApply = applyData;
      applyData = function(data){
        const result = previousApply.apply(this, arguments);
        if(result !== false){
          api.hide();
          const s = data && data[api.KEY];
          if(api.valid(s) && api.restore(s)){ api.restored = s; api.show(s); }
          else api.clearFight();
        }
        return result;
      };
      const previousReset = resetToBaseline;
      resetToBaseline = function(){
        const result = previousReset.apply(this, arguments);
        if(result !== false){ api.hide(); api.clearFight(); }
        return result;
      };
      // The fight ending (In a fight unticked) takes the banner with it.
      if(typeof setCombatActive === 'function'){
        const previousActive = setCombatActive;
        setCombatActive = function(on){
          const result = previousActive.apply(this, arguments);
          if(!on) api.hide();
          return result;
        };
      }
      return true;
    };
    return api;
  })();
  if(FIGHT_KEPT_ENABLED) FK1714.install();
  // ============ END PART H PHASE 17.14 FK1714 ============
