  // ============ PART H PHASE 16.10 — Phase 16, unit 16.10: Save in the ⋯ menu ============
  // The owner's answers on the device-round fixes board (10 December 2026, cards 2 and 3):
  //   - Save leaves the header for the top of the ⋯ menu, on phones and laptops alike, so a long name has room beside
  //     the buttons (with 16.1's shrink to fit, about 26 letters on a phone). Phase 12.8 (Part K), the owner's choice of
  //     30 September, had put it in the header; this revises that. The button is MOVED, not rebuilt, so its id, its
  //     listeners and every wrapper on saveCharacter() keep working.
  //   - A first blank sheet saves itself: with no characters saved at all, a person's first change to the blank sheet
  //     (nothing loaded or imported over it since it opened) saves it as a new character, one autosave delay later, as
  //     Create New Character would. From then on Phase 11's (Part K) autosave follows it like any other.
  //   - The 記 seal stamps on every save: a pressed Save already stamps (the trunk's saveCharacter()); autosave's writes
  //     now stamp too, so a person can see that the sheet saved itself.
  // Only a person's own change counts (event.isTrusted): code that changes the sheet never starts a save.
  // Depends on Phase 12.8 (Part K) (MODES128's menu) and Phase 11 (Part K) (CL11's autosave and its toolbar hook), both
  // declared in their ROLLBACK.md files and this unit's. Without either it installs nothing.
  const SAVE_IN_MENU_ENABLED = true;

  const SV1610 = (function(){
    const api = {installed: false, fresh: true, timer: null, firstSaves: 0, stamps: 0};
    api.enabled = function(){ return SAVE_IN_MENU_ENABLED === true; };
    api.ready = function(){
      return typeof MODES128 === 'object' && !!MODES128 && typeof MODES128.menu === 'function' && !!MODES128.menu() &&
        !!document.getElementById('btnSave') && typeof CL11 === 'object' && !!CL11 && CL11.ready === true;
    };
    // Save at the top of the menu, drawn and announced like the menu's other items (they are "ghost" buttons; in the
    // header Save was the one filled button). No stylesheet of its own, deliberately: the menu's rules already apply.
    api.move = function(){
      const save = document.getElementById('btnSave'), menu = MODES128.menu();
      if(!save || !menu) return false;
      if(menu.firstElementChild !== save) menu.insertBefore(save, menu.firstElementChild);
      save.setAttribute('role', 'menuitem');
      save.classList.add('ghost', 'pm128-item', 'sv1610-item');
      return true;
    };
    // ---- A first blank sheet saves itself ----
    api.noteEdit = function(e){
      if(!api.installed || !e.isTrusted || !api.fresh || currentId) return;
      if(CL11.view && CL11.view.contains(e.target)) return;
      clearTimeout(api.timer);
      api.timer = setTimeout(api.check, CL11.AUTOSAVE_DELAY);
    };
    api.check = async function(){
      api.timer = null;
      if(!api.installed || !api.fresh || currentId || CL11.blank === null || CL11.snapshot() === CL11.blank) return false;
      const list = await getIndex();
      if(list.length || currentId) return false;
      // The seal's stamp says it saved, so the trunk's "Saved …" message is held back for this one save: whatever the
      // status line shows (say, "Applied …" from the change that started this save) is left exactly as it was. Any
      // other message, a failed save's included, still shows.
      const previousStatus = setStatus;
      const quiet = function(msg){
        if(typeof msg === 'string' && msg.indexOf('Saved "') === 0) return;
        return previousStatus.apply(this, arguments);
      };
      setStatus = quiet;
      try { await saveCharacter(true); }
      finally { if(setStatus === quiet) setStatus = previousStatus; }
      if(!currentId) return false;   // the save failed; saveCharacter() has already said why
      api.firstSaves += 1;
      return true;
    };
    // ---- Installing ----
    api.install = function(){
      if(api.installed || !api.enabled() || !api.ready()) return false;
      if(!api.move()) return false;
      document.body.classList.add('sv1610-on');
      ['input', 'change', 'click', 'contextmenu'].forEach(function(type){ document.addEventListener(type, api.noteEdit, true); });
      // Anything loaded or imported over the sheet means it is no longer the blank first sheet; a reset makes it blank
      // again (the last character deleted, or the picker's "New / unsaved").
      const previousApply = applyData;
      applyData = function(){ api.fresh = false; clearTimeout(api.timer); return previousApply.apply(this, arguments); };
      const previousReset = resetToBaseline;
      resetToBaseline = function(){ const result = previousReset.apply(this, arguments); api.fresh = true; return result; };
      // Autosave's writes stamp the seal, as a pressed Save does.
      const previousWrite = CL11.write;
      CL11.write = async function(){
        const ok = await previousWrite.apply(this, arguments);
        if(ok && api.installed && typeof stampSeal === 'function'){ api.stamps += 1; stampSeal(); }
        return ok;
      };
      api.installed = true;
      return true;
    };
    return api;
  })();
  // Installed once Phase 12.8 (Part K) has built its menu, which it does inside Phase 11's (Part K) toolbar hook.
  if(SAVE_IN_MENU_ENABLED && typeof CL11 === 'object' && CL11 && typeof CL11.addToolbarButton === 'function'){
    const sv1610PreviousAdd = CL11.addToolbarButton;
    CL11.addToolbarButton = function(){
      const result = sv1610PreviousAdd.apply(this, arguments);
      SV1610.install();
      return result;
    };
  }
  // ============ END PART H PHASE 16.10 SV1610 ============
