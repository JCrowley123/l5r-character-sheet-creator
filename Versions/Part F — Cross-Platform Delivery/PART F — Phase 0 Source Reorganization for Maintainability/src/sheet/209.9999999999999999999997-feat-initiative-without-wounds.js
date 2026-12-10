  // ============ PART H PHASE 16.7 — WOUNDS LEAVE INITIATIVE ALONE ============
  // Phase 16 (step 2 after Phase 15, the stats header), unit 16.7: the owner's answer to the combat groundwork audit's
  // question 2 (9 December 2026, option 1; audit row I02). Wound penalties raise TNs (Core pp.81-82); the owner's house
  // rule takes them off roll totals instead. An Initiative roll has no TN, so its total no longer loses the penalty.
  // Every other roll keeps the penalty exactly as before, and the Initiative roll's other modifiers are unchanged.
  // How: the pre-roll registry's "wounds" seat (Feature 3 (Part C), priority 40) is registered again under the same
  // id and priority, with a function that gives nothing for an Initiative roll and hands every other roll to the
  // function the seat held before. registerPreRollModifier() replaces by id, so the registry keeps its seven seats
  // (the baseline of Phase 1.5 (Part G)). Taking this unit out leaves the original seat as Feature 3 registered it.
  const INITIATIVE_WITHOUT_WOUNDS_ENABLED = true;

  const WI167 = (function(){
    const api = {installed: false, previous: null};
    api.enabled = function(){
      return INITIATIVE_WITHOUT_WOUNDS_ENABLED === true && typeof registerPreRollModifier === 'function' &&
        typeof ROLL_KINDS === 'object' && !!ROLL_KINDS && typeof PREROLL_MODIFIER_REGISTRY !== 'undefined' &&
        PREROLL_MODIFIER_REGISTRY.some(function(m){ return m.id === 'wounds'; });
    };
    api.applies = function(ctx){ return !(ctx && ctx.kind === ROLL_KINDS.INITIATIVE); };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      const seat = PREROLL_MODIFIER_REGISTRY.find(function(m){ return m.id === 'wounds'; });
      const previous = seat.fn;
      api.previous = previous;
      registerPreRollModifier('wounds', seat.priority, function wi167WoundModifiers(ctx){
        if(!api.applies(ctx)) return null;
        return previous.apply(this, arguments);
      });
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(INITIATIVE_WITHOUT_WOUNDS_ENABLED) WI167.install();
  // ============ END PART H PHASE 16.7 WI167 ============
