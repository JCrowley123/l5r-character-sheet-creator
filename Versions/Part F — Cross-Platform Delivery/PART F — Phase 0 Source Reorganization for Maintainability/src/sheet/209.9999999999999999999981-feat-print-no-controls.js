  // ============ PART H PHASE 15.2.19 — NO BUTTONS ON PAPER ============
  // Phase 15, Release 15b, unit B12.1 (group 5, the browser print). The owner, 7 December 2026, on card
  // "b12controls": "Change it", with the note "I Think it be that non of the buttons are printed, unless it is a
  // picker for example missing limb", then "Value only" when asked how a picker prints. So on paper no button
  // prints (Choose…, Change, the i's, Add koku, Resist Lord Moon, Cast, ?, the weapon's eye, the badges' i), the
  // Void and spell-slot circles still print (they are for a pen), the Affinity and Deficiency badges still print
  // (they are values), and a picker prints its value with no arrow; a picker with nothing chosen prints as an empty
  // line. Paper only: this fragment marks the page (body.pc19-on) and the unit's stylesheet
  // (1166-print-no-controls.css) does the rest. The screen is unchanged. Nothing is saved.
  const PRINT_WITHOUT_CONTROLS_ENABLED = true;

  const PC19 = (function(){
    const api = {installed: false};
    api.enabled = function(){ return PRINT_WITHOUT_CONTROLS_ENABLED === true && !!document.body; };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      document.body.classList.add('pc19-on');
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(PRINT_WITHOUT_CONTROLS_ENABLED) PC19.install();
  // ============ END PART H PHASE 15.2.19 PC19 ============
