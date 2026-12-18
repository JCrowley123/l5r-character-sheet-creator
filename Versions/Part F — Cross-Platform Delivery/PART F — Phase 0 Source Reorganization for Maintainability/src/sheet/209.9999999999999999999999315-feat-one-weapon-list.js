  // ============ PART H PHASE 18.15 — ONE WEAPONS LIST ============
  // Phase 18 (step 3.5 after Phase 15, starting equipment), release 18b, unit 18.15, from the owner's answer to the
  // round 2 board (17 December 2026, card 1: one weapons list): on screen the Equipment page keeps one list of weapons,
  // Weapons you own. The Weapons card that unit 17.5 moved under it (its quick add, its table and its own + Add Weapon)
  // is no longer drawn on screen: adding is unit 18.11's window, a weapon of your own unit 18.12's, and changing one
  // unit 18.14's Edit. The card stays in the page, so saves, Export, the PDF and the printed sheet are as before.
  // The Attack & Damage i, which sat on the Weapons card's heading, moves to the end of the Weapons you own heading,
  // where it does exactly what it did. Its window's last sentence told the player to pick from the card's dropdown and
  // type over its boxes, neither now on screen; it says instead where those are now (+ Add Weapon, and Edit's boxes).
  // Remove now says the weapon leaves Weapons you own (no second card to name).
  // Hooks: the i moved by element (its own click listener goes with it), OE175.askRemove by property, and
  // showCombatFormulaInfo (as Phase 16's Armor TN breakdown and unit 18.13 already rebind it).
  // DEPENDS ON units 18.11 (AW1811) and 18.14 (EW1814): without a way to add and change weapons it installs nothing,
  // and on unit 17.5 (OE175), Phase 17 (Part H).
  const ONE_WEAPON_LIST_ENABLED = true;

  const WL1815 = (function(){
    const api = {installed: false};
    api.enabled = function(){
      return ONE_WEAPON_LIST_ENABLED === true && typeof OE175 === 'object' && !!OE175 && OE175.installed === true &&
        typeof showCombatFormulaInfo === 'function' &&
        !!OE175.owned && typeof AW1811 === 'object' && !!AW1811 && AW1811.installed === true &&
        typeof EW1814 === 'object' && !!EW1814 && EW1814.installed === true && !!document.getElementById('weaponsDetails');
    };
    // The sentence the card's Attack & Damage window ends with, and what it says with one list.
    api.CARD_SENTENCE = 'Pick a weapon from the dropdown to fill its DR, Size and Skill automatically; typing over the Attack or Damage box switches that row to manual and rolls exactly what you typed.';
    api.LIST_SENTENCE = 'A weapon added with + Add Weapon fills its DR, Size and Skill automatically; a number typed in Edit\'s Attack or Damage box is rolled exactly as typed.';
    api.reword = function(){
      const body = document.getElementById('stanceInfoBody');
      const node = body && body.firstChild;
      if(!node || node.nodeType !== 3 || node.nodeValue.indexOf(api.CARD_SENTENCE) < 0) return false;
      node.nodeValue = node.nodeValue.replace(api.CARD_SENTENCE, api.LIST_SENTENCE);
      return true;
    };
    api.askRemove = async function(tr){
      if(!tr) return false;
      const name = OE175.name(tr);
      const ok = (typeof appConfirm === 'function')
        ? await appConfirm('Remove ' + name + '? It leaves Weapons you own.', 'Remove', 'danger') : true;
      if(!ok || !tr.isConnected) return false;
      const x = tr.querySelector('.rm-btn');
      if(x) x.click();
      else { tr.remove(); if(typeof recalcAll === 'function') recalcAll(); }
      OE175.render();
      return true;
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      const head = OE175.owned.querySelector('.oe175-head');
      const i = document.getElementById('combatAttackInfoBtn');
      if(head && i){
        head.classList.add('wl1815-head');
        head.appendChild(i);
      }
      api.previousAskRemove = OE175.askRemove;
      OE175.askRemove = api.askRemove;
      const previousFormula = showCombatFormulaInfo;
      showCombatFormulaInfo = function(which){
        const result = previousFormula.apply(this, arguments);
        if(which === 'attack') api.reword();
        return result;
      };
      document.body.classList.add('wl1815-on');
      api.installed = true;
      OE175.signature = '';
      OE175.render();
      return true;
    };
    return api;
  })();

  if(ONE_WEAPON_LIST_ENABLED) WL1815.install();
  // ============ END PART H PHASE 18.15 WL1815 ============
