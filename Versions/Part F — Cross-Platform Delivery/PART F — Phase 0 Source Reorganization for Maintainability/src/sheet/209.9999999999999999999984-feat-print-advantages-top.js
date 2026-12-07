  // ============ PART H PHASE 15.2.22 — ADVANTAGES BESIDE DISADVANTAGES ============
  // Phase 15, Release 15b, unit B12.4 (group 5, the browser print). The owner, 7 December 2026, approved card
  // "b12adv" as drawn: on paper Advantages start at the top of their column, beside Disadvantages (today they start
  // far below it). Paper only: this fragment marks the page (body.at22-on) and the unit's stylesheet
  // (1169-print-advantages-top.css) sets the two columns at the top. The screen is unchanged. Nothing is saved.
  const PRINT_ADVANTAGES_AT_TOP_ENABLED = true;

  const AT22 = (function(){
    const api = {installed: false};
    api.enabled = function(){ return PRINT_ADVANTAGES_AT_TOP_ENABLED === true && !!document.body; };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      document.body.classList.add('at22-on');
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(PRINT_ADVANTAGES_AT_TOP_ENABLED) AT22.install();
  // ============ END PART H PHASE 15.2.22 AT22 ============
