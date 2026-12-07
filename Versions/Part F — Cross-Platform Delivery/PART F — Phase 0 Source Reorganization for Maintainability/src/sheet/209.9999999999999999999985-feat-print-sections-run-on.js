  // ============ PART H PHASE 15.2.23 — SECTIONS RUN ON ============
  // Phase 15, Release 15b, unit B12.5 (group 5, the browser print). The owner, 7 December 2026, approved card
  // "b12flow" as drawn: a section may run on to the next page instead of jumping whole to a new one, but one thing is
  // never split: an entry or table row, a Ring card or the Rings row, the Honour, Glory, Status and Taint boxes, a
  // Combat panel, a spell-slot row, the Void Points, a field and its label; and no heading is left alone at the foot of
  // a page. Paper only: this fragment marks the page (body.ro23-on) and the unit's stylesheet
  // (1170-print-sections-run-on.css) sets the breaks. The screen is unchanged. Nothing is saved.
  const PRINT_SECTIONS_RUN_ON_ENABLED = true;

  const RO23 = (function(){
    const api = {installed: false};
    api.enabled = function(){ return PRINT_SECTIONS_RUN_ON_ENABLED === true && !!document.body; };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      document.body.classList.add('ro23-on');
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(PRINT_SECTIONS_RUN_ON_ENABLED) RO23.install();
  // ============ END PART H PHASE 15.2.23 RO23 ============
