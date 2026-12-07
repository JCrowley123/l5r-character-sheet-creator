  // ============ PART H PHASE 15.2.21 — SCREEN INSTRUCTIONS STAY ON SCREEN ============
  // Phase 15, Release 15b, unit B12.3 (group 5, the browser print). The owner, 7 December 2026, approved card
  // "b12hints" as drawn: six sentences that only say how to use the screen leave the paper. The Void card's "Click a
  // filled circle…", Identity's "Purchase the Multiple Schools Advantage to enable this.", the Initiative line's
  // "Roll Initiative, or type the total you rolled.", a custom weapon's "Custom weapon — rolls whatever you type…",
  // and the two notes on Hotei's Curse about its Void button. Rules text stays (each Ring's "Ring = lower of its two
  // traits (auto)", Hotei's own line). Paper only: this fragment marks the page (body.si21-on) and, for the print,
  // the Initiative sentence; the unit's stylesheet (1168-print-no-screen-hints.css) takes the six off. The screen is
  // unchanged. Nothing is saved.
  const PRINT_WITHOUT_SCREEN_HINTS_ENABLED = true;

  const SI21 = (function(){
    const api = {installed: false};
    api.enabled = function(){ return PRINT_WITHOUT_SCREEN_HINTS_ENABLED === true && !!document.body; };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      document.body.classList.add('si21-on');
      api.installed = true;
      return true;
    };
    // The Initiative line's sentence is an instruction only while no score is set: with a score, the same element holds
    // the score's arithmetic, which is the character's own and prints. So it is marked for the print alone, by its words.
    api.UNSET = 'Roll Initiative, or type the total you rolled.';
    api.mark = function(){
      if(!api.installed) return;
      document.querySelectorAll('.is4535-detail').forEach(function(el){
        el.classList.toggle('si21-hint', el.textContent.trim() === api.UNSET);
      });
    };
    api.unmark = function(){
      document.querySelectorAll('.si21-hint').forEach(function(el){ el.classList.remove('si21-hint'); });
    };
    return api;
  })();
  if(PRINT_WITHOUT_SCREEN_HINTS_ENABLED) SI21.install();
  if(PRINT_WITHOUT_SCREEN_HINTS_ENABLED && SI21.installed){
    // UI hook: the browser's print events (Export to PDF's print path goes through window.print() and fires them too).
    window.addEventListener('beforeprint', SI21.mark);
    window.addEventListener('afterprint', SI21.unmark);
    // A browser that announces printing only through the print media query is followed there as well.
    if(window.matchMedia){
      const si21Print = window.matchMedia('print');
      const si21Change = function(event){ if(event.matches) SI21.mark(); else SI21.unmark(); };
      if(si21Print.addEventListener) si21Print.addEventListener('change', si21Change);
      else if(si21Print.addListener) si21Print.addListener(si21Change);
    }
  }
  // ============ END PART H PHASE 15.2.21 SI21 ============
