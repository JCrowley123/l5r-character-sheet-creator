  // ============ PART H PHASE 15.2.24 — NO EMPTY PANELS ON PAPER ============
  // Phase 15, Release 15b, unit B12.6 (group 5, the browser print). The owner, 7 December 2026, approved card
  // "b12empty" as drawn: the Combat page's Stance and Void panels leave the paper. Everything in them is a screen
  // control the print already leaves off, so on paper each is a title over an empty box. A panel that ever holds
  // something that prints is kept. Paper only: this fragment marks the page (body.ep24-on) and the unit's
  // stylesheet (1171-print-no-empty-panels.css) takes them off. The screen is unchanged. Nothing is saved.
  const PRINT_WITHOUT_EMPTY_PANELS_ENABLED = true;

  const EP24 = (function(){
    const api = {installed: false};
    api.enabled = function(){ return PRINT_WITHOUT_EMPTY_PANELS_ENABLED === true && !!document.body; };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      document.body.classList.add('ep24-on');
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(PRINT_WITHOUT_EMPTY_PANELS_ENABLED) EP24.install();
  // ============ END PART H PHASE 15.2.24 EP24 ============
