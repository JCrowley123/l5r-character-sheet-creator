  // ============ PART H PHASE 16.5 — THE COMBAT I'S AT THE END OF THEIR HEADINGS ============
  // Phase 16 (step 2 after Phase 15, the stats header), unit 16.5, approved by the owner on 10 December 2026 (the step
  // 2 board, round 1 card 6): on the Combat page, the i on the "Armor & TN" and "Weapons" headings moves from beside
  // the words to the right-hand end of the heading, where every other card's i sits. Layout only: the buttons, their
  // names and what they open are unchanged. The stylesheet (1178-combat-i-end.css) does the work; this fragment is
  // the unit's switch and seam.
  const COMBAT_I_AT_END_ENABLED = true;

  const CE165 = (function(){
    const api = {installed: false};
    api.BUTTONS = ['combatTnInfoBtn', 'combatAttackInfoBtn'];
    api.enabled = function(){ return COMBAT_I_AT_END_ENABLED === true && !!document.body; };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      document.body.classList.add('ce165-on');
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(COMBAT_I_AT_END_ENABLED) CE165.install();
  // ============ END PART H PHASE 16.5 CE165 ============
