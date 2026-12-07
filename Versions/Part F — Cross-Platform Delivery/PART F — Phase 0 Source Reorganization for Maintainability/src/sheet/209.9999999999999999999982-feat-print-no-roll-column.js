  // ============ PART H PHASE 15.2.20 — NO ROLL COLUMN ON PAPER ============
  // Phase 15, Release 15b, unit B12.2 (group 5, the browser print). The owner, 7 December 2026, approved card
  // "b12roll" as drawn: the Skills table's Roll column leaves the paper. Its die is a screen button the print already
  // leaves off, so on paper the column is a heading over empty cells; without it the other columns take its width.
  // Paper only: this fragment marks the page (body.rc20-on) and the unit's stylesheet
  // (1167-print-no-roll-column.css) takes the column off. The screen is unchanged. Nothing is saved.
  const PRINT_WITHOUT_ROLL_COLUMN_ENABLED = true;

  const RC20 = (function(){
    const api = {installed: false};
    api.enabled = function(){ return PRINT_WITHOUT_ROLL_COLUMN_ENABLED === true && !!document.body; };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      document.body.classList.add('rc20-on');
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(PRINT_WITHOUT_ROLL_COLUMN_ENABLED) RC20.install();
  // ============ END PART H PHASE 15.2.20 RC20 ============
