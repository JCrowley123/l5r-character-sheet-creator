  // ============ PART H PHASE 15.2.11.1 — THE CLAN PICKER IN LINE, AND THE BADGES' RING I ============
  // Phase 15, Release 15b, unit B06.1: B06's revision after the owner's device round (1 December 2026, B06 "Revise").
  // Approved on group 3's round-2 board, 3 December 2026: "In Manage, the Clan picker lines up with Family and School"
  // and "The Affinity and Deficiency badges end in the agreed ring i", each "Approve", no note.
  // 1. On screen, the Clan & School card's three pickers line up at the top in Manage. Their row lined its cells up at
  //    the bottom (the carousel's rule for every grid), and Family and School each have an Apply button under them, so
  //    the Clan picker sat lower on a laptop. This unit's stylesheet alone does it, for that one row.
  // 2. Each Affinity and Deficiency badge (050's renderAppliedSchoolAffinity) ends in a written circled-letter i, drawn
  //    as a capital in the badge's capitals. Revision 1 (round-4 board, 3 December 2026, "Approve: no i on the badges"):
  //    on screen the character is hidden by this unit's stylesheet, so each badge is its words alone; the character
  //    stays in the badge, hidden from screen readers here too, so the badge is read "Affinity Earth". The whole badge
  //    is still the button that opens its window. The badges are drawn again on every recalculation,
  //    so the mark is put back each time (a MutationObserver on the badges' box, child list only: it writes only the
  //    new badges' attributes, so it cannot feed itself). A tap on a badge does what it did. Nothing is saved.
  const CLAN_LINE_BADGE_RING_ENABLED = true;

  const LR15 = (function(){
    const api = {installed: false, marked: 0};
    const $ = function(id){ return document.getElementById(id); };
    api.enabled = function(){
      return CLAN_LINE_BADGE_RING_ENABLED === true && !!document.body && !!$('cfsSection') && !!$('cfs_appliedAffinity');
    };
    // Marks each badge's circled character for the stylesheet (hidden on screen) and takes it out of the badge's spoken name.
    api.mark = function(){
      let n = 0;
      const box = $('cfs_appliedAffinity');
      if(!box) return 0;
      box.querySelectorAll('.school-affinity-badge .badge-hint').forEach(function(h){
        if(h.classList.contains('lr15-ring')) return;
        h.classList.add('lr15-ring');
        h.setAttribute('aria-hidden', 'true');
        n++;
      });
      api.marked += n;
      return n;
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      api.mark();
      // UI hook: 050's renderAppliedSchoolAffinity() replaces the badges (innerHTML) on every recalculation.
      if(typeof MutationObserver === 'function'){
        new MutationObserver(function(){ try { api.mark(); } catch(e){} }).observe($('cfs_appliedAffinity'), {childList: true});
      }
      document.body.classList.add('lr15-on');
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(CLAN_LINE_BADGE_RING_ENABLED) LR15.install();
  // ============ END PART H PHASE 15.2.11.1 LR15 ============
