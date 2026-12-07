  // ============ PART H PHASE 15.2.25 — THE FOOTER GOES ============
  // Phase 15, Release 15b, unit B13 (group 5, the colophon). The owner, 7 December 2026, approved card "b13footer"
  // and, on card "b13about", left About out and chose "Both just go": the footer at the end of the Background page
  // (the advice to use Export JSON and an old build line) leaves the screen and the paper. Nothing takes its place. This
  // fragment marks the page (body.ft25-on) and the unit's stylesheet (1172-no-footer.css) takes the footer off,
  // both copies (the Background page's own and the carousel's). Nothing is saved.
  const FOOTER_REMOVED_ENABLED = true;

  const FT25 = (function(){
    const api = {installed: false};
    api.enabled = function(){ return FOOTER_REMOVED_ENABLED === true && !!document.body; };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      document.body.classList.add('ft25-on');
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(FOOTER_REMOVED_ENABLED) FT25.install();
  // ============ END PART H PHASE 15.2.25 FT25 ============
