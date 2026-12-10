  // ============ PART H PHASE 16.3 — QUICK ACCESS GOES ============
  // Phase 16 (step 2 after Phase 15, the stats header), unit 16.3, approved by the owner on 10 December 2026 (the step
  // 2 board, round 1 card 4): the header shows on every page what Quick Access showed behind a button (Wounds, Armor
  // TN, Initiative, Void, Spell slots), so Quick Access's floating button and its panel leave the screen. The floating
  // dice stays where it is, bottom right.
  // Quick Access itself (Phase 2 (Part H), 206-feat-quick-access-sidebar.js) is not edited: it still builds and
  // refreshes its panel, and the features that write into the panel still do; this unit only hides the button and
  // the panel and closes the panel if it was open. It installs only while the header (unit 16.1, SH161) is
  // installed, so taking the header out (or switching it off) brings Quick Access back by itself.
  // What lived only in the panel, and where it is now, is listed in this unit's ROLLBACK.md.
  const QUICK_ACCESS_GONE_ENABLED = true;

  const QG163 = (function(){
    const api = {installed: false};
    api.enabled = function(){
      return QUICK_ACCESS_GONE_ENABLED === true && typeof SH161 === 'object' && !!SH161 && SH161.installed === true;
    };
    api.hidden = function(){
      const button = document.getElementById('quickAccessToggleBtn');
      const panel = document.getElementById('quickAccessPanel');
      const gone = function(el){ return !el || el.getClientRects().length === 0; };
      return gone(button) && gone(panel);
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      if(typeof isQuickAccessPanelOpen === 'function' && typeof closeQuickAccessPanel === 'function' && isQuickAccessPanelOpen()){
        closeQuickAccessPanel();
      }
      document.body.classList.add('qg163-on');
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(QUICK_ACCESS_GONE_ENABLED) QG163.install();
  // ============ END PART H PHASE 16.3 QG163 ============
