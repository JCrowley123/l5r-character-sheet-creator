  // ============ PART H PHASE 17.10 — RANGED IN THE LIST ============
  // Phase 17 (step 3 after Phase 15, the Combat tab), unit 17.10, approved by the owner on 12 December 2026 (the step 3
  // board, round 1 card 11): a ranged weapon's line in the Actions card says what it shoots and what is left.
  //   "Bow · Willow Leaf · 20 left · range asked when you attack": the arrow the bow is loaded with (Feature 6 (Part C)'s
  //   own record), or else the one kind the Equipment list holds, and how many; with several kinds and none loaded, the
  //   total ("35 arrows, 2 kinds"); with no arrows tracked, "Bow · range asked when you attack". A thrown or other
  //   ranged weapon reads "Ranged" in place of "Bow".
  //   In the Full Attack stance the line is greyed, its buttons off, with the reason "Full Attack: no ranged attacks this
  //   round" (Feature 2 (Part C)'s rule), so the refusal shows before the attack rather than as an alert after it. Which
  //   weapons count as ranged is the sheet's own isRangedWeapon().
  // DEPENDS ON unit 17.1 (AC171): a weapon decorator of its Actions card. Without 17.1 it installs nothing. No
  // stylesheet: the greyed line is unit 17.1's own ac171-off look.
  const RANGED_IN_LIST_ENABLED = true;

  const RG1710 = (function(){
    const api = {installed: false};
    api.entry = function(tr){
      const key = tr ? tr.querySelector('.wp-key') : null;
      return (key && typeof findWeapon === 'function') ? findWeapon(key.value) : null;
    };
    api.ranged = function(tr){ const e = api.entry(tr); return !!e && typeof isRangedWeapon === 'function' && isRangedWeapon(e); };
    // The kinds of arrow the Equipment list holds any of, by Feature 6 (Part C)'s own reading of a row's name.
    api.kinds = function(){
      const out = [];
      if(typeof arrowFromEquipLabel !== 'function') return out;
      document.querySelectorAll('#equipBody tr').forEach(function(tr){
        const n = tr.querySelector('.eq-name'), q = tr.querySelector('.eq-qty');
        const a = n ? arrowFromEquipLabel(n.value) : null;
        if(a && (parseInt(q && q.value, 10) || 0) > 0 && out.indexOf(a.name) === -1) out.push(a.name);
      });
      return out;
    };
    api.sub = function(tr){
      const e = api.entry(tr);
      const bow = !!e && typeof weaponUsesAmmo === 'function' && weaponUsesAmmo(e);
      const bits = [bow ? 'Bow' : 'Ranged'];
      if(bow && typeof ammoTrackingActive === 'function' && ammoTrackingActive(tr) && typeof getArrowQuantity === 'function'){
        // The arrow the bow is loaded with; else the one kind the Equipment list holds; else the total of every kind.
        const loaded = typeof getRowArrowType === 'function' ? getRowArrowType(tr) : null;
        const kinds = api.kinds();
        const arrow = loaded || (kinds.length === 1 ? kinds[0] : null);
        if(arrow) bits.push(arrow, getArrowQuantity(arrow) + ' left');
        else if(kinds.length > 1) bits.push(kinds.reduce(function(n, k){ return n + getArrowQuantity(k); }, 0) + ' arrows, ' + kinds.length + ' kinds');
      }
      bits.push('range asked when you attack');
      return bits.join(' · ');
    };
    api.decorate = function(spec, tr){
      if(!api.ranged(tr)) return;
      spec.sub = api.sub(tr);
      if(typeof getCurrentStance === 'function' && getCurrentStance() === 'Full Attack'){
        spec.why = 'Full Attack: no ranged attacks this round';
        spec.sub = '';
        spec.cls = (spec.cls || '') + ' ac171-off';
        (spec.buttons || []).forEach(function(b){ b.disabled = true; });
      }
    };
    api.install = function(){
      if(api.installed || RANGED_IN_LIST_ENABLED !== true || typeof AC171 !== 'object' || !AC171 || AC171.installed !== true) return false;
      AC171.weaponDecorators.push(api.decorate);
      // Arrows change in the Equipment list and when an attack looses one; the line follows both.
      const eq = document.getElementById('equipTable');
      if(eq){
        eq.addEventListener('input', function(){ AC171.schedule(); });
        eq.addEventListener('change', function(){ AC171.schedule(); });
      }
      if(typeof performWeaponAttack === 'function'){
        const previousAttack = performWeaponAttack;
        performWeaponAttack = async function(){
          const rolled = await previousAttack.apply(this, arguments);
          AC171.schedule();
          return rolled;
        };
      }
      document.body.classList.add('rg1710-on');
      api.installed = true;
      AC171.signature = '';
      AC171.render();
      return true;
    };
    return api;
  })();

  if(RANGED_IN_LIST_ENABLED) RG1710.install();
  // ============ END PART H PHASE 17.10 RG1710 ============
