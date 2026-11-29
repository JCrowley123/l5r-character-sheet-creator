  // ============ PART H PHASE 15.2.10.3 — LUCK WITHOUT ITS I ============
  // Phase 15, Release 15b, unit B18.3 (one name per button job, round 3). The owner's device round, 27 November 2026,
  // on the card about the lines that name Reset: "I think we can remove the "i" tool tip from lucky as I don't think
  // there is any extra information that it provides"; the round-3 card "Luck's i goes" approved as shown on
  // 29 November 2026. Luck's i was drawn by Phase 4.54's decorator (Part I) for any control whose hover line explains
  // it, and Luck's Reset has one ("Restore Luck to its per-session maximum"), so the i's window only said that again.
  // This unit marks Luck's Reset as already considered (that decorator's own "skip") before the decorator runs, so the
  // i is never drawn, and takes away one a decorator drew before this unit was installed. The Reset keeps its word, its
  // hover line on a laptop, its spoken name and what it does. Every other i is unchanged: Kharmic Tie's and Dark
  // Paragon's say how the Advantage works. Nothing is saved, and there is no stylesheet: this unit draws nothing.
  const LUCK_WITHOUT_I_ENABLED = true;

  const LI15 = (function(){
    const api = {installed: false, parts: {}};
    // Luck's pips-and-Reset group and its Reset (Phase 4.5's Luck row, Part I).
    api.GROUP = '.adv-config-luck-controls';
    api.RESET = api.GROUP + ' .adv-config-reset-session';
    api.enabled = function(){
      return LUCK_WITHOUT_I_ENABLED === true && typeof R454 === 'object' && !!R454 && typeof R454.decorate === 'function';
    };
    // Every Luck Reset in scope (scope itself included) is marked considered; an i already drawn for it, inside the
    // Reset or beside it in its group (where Release 15a's one-information-pattern unit moves it), is taken away.
    api.mark = function(scope){
      if(!scope || !scope.querySelectorAll) return 0;
      const resets = Array.prototype.slice.call(scope.querySelectorAll(api.RESET));
      if(scope.matches && scope.matches(api.RESET)) resets.push(scope);
      let changed = 0;
      resets.forEach(function(reset){
        if(reset.dataset.uxInfo !== 'skip'){ reset.dataset.uxInfo = 'skip'; changed++; }
        const group = reset.closest(api.GROUP) || reset;
        Array.prototype.forEach.call(group.querySelectorAll('.adv-config-info'), function(i){ i.remove(); changed++; });
      });
      return changed;
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      // Outermost, installed after every earlier layer's wrapper: the mark is made before any of them draws an i.
      const previous = R454.decorate;
      R454.decorate = function(scope){
        try { api.mark(scope); } catch(e){}
        return previous.apply(this, arguments);
      };
      api.parts.decorate = true;
      api.mark(document);
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(LUCK_WITHOUT_I_ENABLED) LI15.install();
  // ============ END PART H PHASE 15.2.10.3 LI15 ============
