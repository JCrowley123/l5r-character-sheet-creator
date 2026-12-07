  // ============ PART H PHASE 15.2.18 — THE RINGS ROW FITS THE PAGE ============
  // Phase 15, Release 15b, unit B12 (group 5, the browser print). The owner, 7 December 2026, approved card
  // "b12rings" as drawn: on paper the five Ring cards share the Rings box equally and the print is back at full size.
  // Today the row needs 763 px of the 703 px an A4 page holds, so the browser shrinks the whole print to 93.5% and
  // Earth is still cut off at the edge of the paper. Paper only: this fragment marks the page (body.rf18-on) and the
  // unit's stylesheet (1165-print-rings-fit.css) draws the row. The screen is unchanged. Nothing is saved.
  const PRINT_RINGS_FIT_ENABLED = true;

  const RF18 = (function(){
    const api = {installed: false};
    api.enabled = function(){ return PRINT_RINGS_FIT_ENABLED === true && !!document.body; };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      document.body.classList.add('rf18-on');
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(PRINT_RINGS_FIT_ENABLED) RF18.install();
  // ============ END PART H PHASE 15.2.18 RF18 ============
