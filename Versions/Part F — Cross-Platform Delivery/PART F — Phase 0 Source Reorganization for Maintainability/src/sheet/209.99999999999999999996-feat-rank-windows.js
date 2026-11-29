  // ============ PART H PHASE 15.2.10.4 — ONE LOOK FOR RANK WINDOWS ============
  // Phase 15, Release 15b, unit B18.4 (one name per button job, round 3). The owner's device round, 27 November 2026:
  // "I have noticed when picking unlucky the rank is not the same picker as any other rank picker"; the round-3 cards
  // approved as shown on 29 November 2026: "Unlucky's rank window looks like the other rank windows", "Elemental
  // Imbalance's Rank step looks the same" and "The empty bar goes from the other Disadvantage windows".
  // A Disadvantage's Rank asked in Phase 4.5.2's window (Part I: Unlucky, and Elemental Imbalance's first step) takes
  // the look of Wealthy's and Perceived Honor's windows, the other Rank windows with no top Rank: the heading "Choose a
  // Rank", "<name> — choose how many Ranks.", the label over the box, and for Unlucky a note in the sheet's own words
  // (its catalogue line, Core p.162). The box itself is kept (its id, its number, the caret), so what is read, checked
  // and saved is unchanged; Elemental Imbalance's second step is left as it is. That window's message box is hidden while
  // it is empty (this unit's stylesheet, 1158-rank-windows.css); a message such as "Enter a whole number of 1 or
  // greater." still shows. The window is redrawn after Phase 4.5.2 draws it, every time it draws it. Nothing is saved.
  const RANK_WINDOWS_ALIKE_ENABLED = true;

  const RW15 = (function(){
    const api = {installed: false, parts: {}, drawn: 0};
    api.TITLE = 'Choose a Rank';
    api.prompt = function(name){ return name + ' — choose how many Ranks.'; };
    // The Rank windows the owner approved, with their words. A Rank asked there for any other entry takes the same
    // look with its own label and no note.
    api.ENTRIES = {
      'Unlucky': {label: 'Rank — 2 XP per rank',
        note: 'Once per session for each Rank, the GM may force a reroll of one of your rolls, keeping the second result.'},
      'Elemental Imbalance': {label: 'Rank — 2 XP per rank', note: ''},
    };
    const own = Object.prototype.hasOwnProperty;
    const $ = function(id){ return document.getElementById(id); };
    api.enabled = function(){
      return RANK_WINDOWS_ALIKE_ENABLED === true && !!document.body && typeof D45 === 'object' && !!D45 &&
        typeof D45.renderModal === 'function' && typeof D45.modalState === 'function';
    };
    // The open window's step, when it asks for a Rank as a whole number.
    api.rankStep = function(){
      const state = D45.modalState();
      if(!state || !state.fields || state.fields[state.index] !== 'rank') return null;
      const grid = $('advConfigGrid');
      const input = grid && grid.querySelector('input[type="number"][data-d45-field="rank"]');
      return input ? {name: String(state.name || ''), grid: grid, input: input} : null;
    };
    api.redraw = function(){
      const step = api.rankStep();
      if(!step) return false;
      const words = own.call(api.ENTRIES, step.name) ? api.ENTRIES[step.name] : null;
      const holder = step.input.closest('label');
      const ownLabel = holder ? Array.prototype.filter.call(holder.childNodes, function(n){ return n.nodeType === 3; })
        .map(function(n){ return n.nodeValue; }).join('').trim() : '';
      const focused = document.activeElement === step.input;
      $('advConfigTitle').textContent = api.TITLE;
      $('advConfigSubtitle').textContent = api.prompt(step.name);
      const label = document.createElement('label');
      label.className = 'rw15-rank-label';
      label.htmlFor = step.input.id;
      label.textContent = words ? words.label : ownLabel;
      step.input.classList.add('rw15-rank-input');
      step.grid.textContent = '';
      step.grid.append(label, step.input);
      if(words && words.note) $('advConfigNote').textContent = words.note;
      if(focused) step.input.focus({preventScroll: true});
      api.drawn++;
      return true;
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      // Outermost, installed after every earlier layer: the window is redrawn after it has been drawn.
      const previous = D45.renderModal;
      D45.renderModal = function(){
        const out = previous.apply(this, arguments);
        try { api.redraw(); } catch(e){}
        return out;
      };
      api.parts.window = true;
      document.body.classList.add('rw15-on');
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(RANK_WINDOWS_ALIKE_ENABLED) RW15.install();
  // ============ END PART H PHASE 15.2.10.4 RW15 ============
