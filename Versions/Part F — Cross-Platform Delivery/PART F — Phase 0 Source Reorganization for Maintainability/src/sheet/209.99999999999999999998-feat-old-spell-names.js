  // ============ PART H PHASE 15.2.12 — OLD SPELL NAMES KEPT FOR SEARCH ONLY ============
  // Phase 15, Release 15b, unit B10 (the audit's "Remove old-name tags but retain search aliases"). Approved as shown on
  // the group 3 board, 30 November 2026: "'Formerly …' goes from Search; the old names still find the spell".
  // Search's result rows and entries stop showing a renamed Spell's "Formerly <old name>" tag (the Spell Names fix adds
  // it for Fill with Emptiness and Enticing Dance of the Flame). The tag stays in the record, so the old name is still a
  // search word: typing it finds the Spell, ranked as before, and every reader of the record is unchanged. Only what
  // Search's page shows is trimmed, after each draw of the page (an outermost wrap of SEARCHPAGE14.render, Phase 14,
  // Part K). Saves, scrolls and the renaming itself are untouched. Nothing is saved.
  const OLD_SPELL_NAMES_HIDDEN_ENABLED = true;

  const FN15 = (function(){
    const api = {installed: false, trimmed: 0};
    api.PREFIX = 'Formerly ';
    api.enabled = function(){
      return OLD_SPELL_NAMES_HIDDEN_ENABLED === true && !!document.body && typeof SEARCHPAGE14 === 'object' && !!SEARCHPAGE14 &&
        typeof SEARCHPAGE14.render === 'function';
    };
    // A meta line without its "Formerly …" parts, or null when it has none:
    // "Spell · Void · Mastery 4 · Formerly Fill the Emptiness" -> "Spell · Void · Mastery 4".
    api.trim = function(text){
      const parts = String(text == null ? '' : text).split(' · ');
      const kept = parts.filter(function(p){ return p.indexOf(api.PREFIX) !== 0; });
      return kept.length === parts.length ? null : kept.join(' · ');
    };
    // The result rows' and the entry's meta lines, wherever Search's page draws them (its list, a category's list).
    api.sweep = function(root){
      let n = 0;
      (root || document).querySelectorAll('.s14-meta, .s14-detail-meta').forEach(function(el){
        const t = api.trim(el.textContent);
        if(t !== null){ el.textContent = t; n++; }
      });
      api.trimmed += n;
      return n;
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      // UI hook: outermost, installed after every earlier layer's wrap, so the trim runs after the whole page is drawn.
      const previous = SEARCHPAGE14.render;
      SEARCHPAGE14.render = function(){
        const out = previous.apply(this, arguments);
        try { api.sweep(); } catch(e){}
        return out;
      };
      document.body.classList.add('fn15-on');
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(OLD_SPELL_NAMES_HIDDEN_ENABLED) FN15.install();
  // ============ END PART H PHASE 15.2.12 FN15 ============
