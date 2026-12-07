  // ============ PART H PHASE 15.2.26 — THE MON LEAVES THE TAB BAR ============
  // Phase 15, Release 15b, unit B13.1 (group 5, the colophon). The owner, 7 December 2026, approved card "b13mon"
  // and, with About left out, chose "Both just go": the small Clan mon in the middle of the tab bar (it moved with
  // the tabs) leaves the screen and is shown nowhere else. The pages' large mon watermark stays. The paper already
  // leaves it off. This fragment marks the page (body.tm26-on) and the unit's stylesheet (1173-no-tab-bar-mon.css)
  // takes it off. Nothing is saved.
  const TAB_BAR_MON_REMOVED_ENABLED = true;

  const TM26 = (function(){
    const api = {installed: false};
    api.enabled = function(){ return TAB_BAR_MON_REMOVED_ENABLED === true && !!document.body; };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      document.body.classList.add('tm26-on');
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(TAB_BAR_MON_REMOVED_ENABLED) TM26.install();
  // ============ END PART H PHASE 15.2.26 TM26 ============
