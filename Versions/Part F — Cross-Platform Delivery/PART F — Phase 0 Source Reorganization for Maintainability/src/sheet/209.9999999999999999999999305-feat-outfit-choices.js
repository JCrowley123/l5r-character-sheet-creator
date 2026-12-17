  // ============ PART H PHASE 18.5 — OUTFIT CHOICES IN THE CHECK ============
  // Phase 18 (step 3.5 after Phase 15, starting equipment), unit 18.5, from the owner's answer to the step 3.5 board
  // (17 December 2026, card 4): a choice left for later is named by the character check on Identity, and in Manage
  // mode its line has Choose outfit, which opens the wizard's own choice boxes (unit 18.4) in a window, as Phase
  // 11.2.5's (Part K) Choose School Skills does. In Play the line is there without the button. While the wizard is
  // open the check leaves it out: the wizard's Review lists it already. When the wizard closes (Finish or Leave), the
  // check is drawn again, so the line is there at once (CW112.close, by property).
  // DEPENDS ON units 18.4 (WO184.slot) and 18.3 (OP183), on Phase 5's (Part J) check (CHARACTER_VALIDATOR_RULES,
  // validationFinding, renderValidationReport) and Phase 12's (Part K) modes (MODES12). Without them it installs
  // nothing.
  const OUTFIT_CHOICES_ENABLED = true;

  const OC185 = (function(){
    const api = {installed: false, dialog: null, school: '', returnFocus: null};
    const $ = function(id){ return document.getElementById(id); };
    api.enabled = function(){
      return OUTFIT_CHOICES_ENABLED === true && typeof WO184 === 'object' && !!WO184 && WO184.installed === true &&
        typeof OP183 === 'object' && !!OP183 && OP183.installed === true &&
        typeof CHARACTER_VALIDATOR_RULES !== 'undefined' && Array.isArray(CHARACTER_VALIDATOR_RULES) &&
        typeof validationFinding === 'function' && typeof renderValidationReport === 'function' &&
        typeof MODES12 === 'object' && !!MODES12 && typeof MODES12.set === 'function';
    };
    const wizardOpen = function(){ return typeof CW112 === 'object' && !!CW112 && typeof CW112.isOpen === 'function' && CW112.isOpen(); };
    const el = function(tag, cls, text){
      const e = document.createElement(tag);
      if(cls) e.className = cls;
      if(text !== undefined) e.textContent = text;
      return e;
    };
    api.findings = function(){
      if(wizardOpen()) return [];
      const school = OP183.school();
      if(!school) return [];
      const lines = OP183.openChoices(school).map(OP183.rowName);
      if(!lines.length) return [];
      const f = validationFinding('outfit-choices', 'info',
        school + ': ' + lines.length + ' outfit choice' + (lines.length === 1 ? '' : 's') + ' still open',
        'Still to choose: ' + lines.join(' · ') + '.');
      f.oc185School = school;
      return [f];
    };
    api.decorate = function(){
      const host = $('validationReport');
      if(!host) return;
      host.querySelectorAll('.oc185-open').forEach(function(b){ b.remove(); });
      if(MODES12.isPlay() || wizardOpen() || typeof validateCharacter !== 'function') return;
      const findings = validateCharacter().findings;
      Array.from(host.querySelectorAll('.vr-row')).forEach(function(row, index){
        const f = findings[index];
        if(!f || !f.oc185School) return;
        const button = el('button', 'ghost oc185-open', 'Choose outfit');
        button.type = 'button';
        button.dataset.school = f.oc185School;
        button.addEventListener('click', function(){ api.open(f.oc185School); });
        const text = row.querySelector('.vr-text') || row;
        text.appendChild(button);
      });
    };
    api.render = function(){
      if(!api.dialog) return;
      const body = $('oc185Body');
      body.textContent = '';
      const open = OP183.openChoices(api.school);
      if(!open.length){ body.appendChild(el('p', 'cw112-done', 'Every outfit choice is made.')); return; }
      open.forEach(function(tr){ body.appendChild(WO184.slot(tr, api.school, function(){ api.render(); }, false)); });
    };
    api.close = function(){
      if(!api.dialog) return;
      const dialog = api.dialog;
      api.dialog = null; api.school = '';
      if(dialog.open) dialog.close();
      dialog.remove();
      if(typeof recalcAll === 'function') recalcAll();
      if(api.returnFocus && api.returnFocus.isConnected) api.returnFocus.focus();
      api.returnFocus = null;
    };
    api.open = function(school){
      if(!api.enabled() || MODES12.isPlay() || wizardOpen() || !school) return false;
      api.close();
      api.school = school;
      api.returnFocus = document.activeElement;
      const dialog = el('dialog', 'oc185-dialog');
      dialog.id = 'oc185Dialog';
      dialog.setAttribute('aria-labelledby', 'oc185Title');
      const title = el('h2', '', school + ' — outfit');
      title.id = 'oc185Title';
      const intro = el('p', 'cw112-note', 'Choose now or leave a choice for later. What you choose goes where it belongs: a weapon into Weapons you own, armour into Armour you own.');
      const body = el('div');
      body.id = 'oc185Body';
      const done = el('button', '', 'Done');
      done.type = 'button';
      done.id = 'oc185Done';
      done.addEventListener('click', api.close);
      dialog.addEventListener('cancel', function(e){ e.preventDefault(); api.close(); });
      dialog.append(title, intro, body, done);
      document.body.appendChild(dialog);
      api.dialog = dialog;
      if(typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
      api.render();
      return true;
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      // Looked up at each run, so a later unit can wrap OC185.findings by property (unit 18.6 does).
      CHARACTER_VALIDATOR_RULES.push({id: 'outfit-choices', fn: function(){ return api.findings(); }});
      const previousReport = renderValidationReport;
      renderValidationReport = function(){ const result = previousReport.apply(this, arguments); api.decorate(); return result; };
      const previousSet = MODES12.set;
      MODES12.set = function(){ const result = previousSet.apply(this, arguments); if(MODES12.isPlay()) api.close(); api.decorate(); return result; };
      if(typeof CW112 === 'object' && CW112 && typeof CW112.close === 'function'){
        const previousClose = CW112.close;
        CW112.close = function(){ const result = previousClose.apply(this, arguments); renderValidationReport(); return result; };
      }
      document.body.classList.add('oc185-on');
      api.installed = true;
      return true;
    };
    return api;
  })();

  if(OUTFIT_CHOICES_ENABLED) OC185.install();
  // ============ END PART H PHASE 18.5 OC185 ============
