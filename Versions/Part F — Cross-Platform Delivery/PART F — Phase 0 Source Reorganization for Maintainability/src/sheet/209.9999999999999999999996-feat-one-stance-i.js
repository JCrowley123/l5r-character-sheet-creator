  // ============ PART H PHASE 16.6 — ONE STANCE I ============
  // Phase 16 (step 2 after Phase 15, the stats header), unit 16.6, approved by the owner on 10 December 2026 (the step
  // 2 board, round 1 card 7): the Stance card's five i's (one under each stance tile) become one i at the right-hand
  // end of the "Stance" heading, drawn like the other Combat headings' i. It opens one window listing all five
  // stances, in the sheet's own order and words (its stance library), with the stance you are in marked.
  // The window is the sheet's own stance window (#stanceInfoOverlay, filled by populateInfoOverlay()); this unit adds
  // the five stances' headings and paragraphs to its body after filling it. The five tile i's stay in the page,
  // hidden by the stylesheet (1179-one-stance-i.css), so the trunk's tile code is unchanged.
  const ONE_STANCE_I_ENABLED = true;

  const SI166 = (function(){
    const api = {installed: false, button: null, opened: 0};
    api.enabled = function(){
      return ONE_STANCE_I_ENABLED === true && !!document.querySelector('#stanceDetails > summary') &&
        !!document.getElementById('combatTnInfoBtn') && typeof populateInfoOverlay === 'function' &&
        typeof STANCE_LIBRARY !== 'undefined' && Array.isArray(STANCE_LIBRARY);
    };
    // The window: every stance's name and Ring, then its rules; the current stance says so.
    api.show = function(){
      const current = (typeof getCurrentStance === 'function') ? getCurrentStance() : '';
      populateInfoOverlay('Stances', 'Your stance now: ' + (current || 'Attack'), '');
      const body = document.getElementById('stanceInfoBody');
      if(!body) return false;
      body.textContent = '';
      body.classList.add('si166-list');
      STANCE_LIBRARY.forEach(function(s){
        const item = document.createElement('section');
        item.className = 'si166-stance' + (s.name === current ? ' si166-current' : '');
        item.dataset.stance = s.key;
        const h = document.createElement('h4');
        h.textContent = s.name + ' · Ring of ' + s.ring;
        if(s.name === current){
          const mark = document.createElement('span');
          mark.className = 'si166-now';
          mark.textContent = 'Your stance now';
          h.appendChild(mark);
        }
        const p = document.createElement('p');
        p.textContent = s.desc;
        item.append(h, p);
        body.appendChild(item);
      });
      // The window opens at the stance you are in (its list scrolls when it is taller than the window).
      body.scrollTop = 0;
      const mine = body.querySelector('.si166-current');
      if(mine && mine.previousElementSibling){
        body.scrollTop = Math.max(0, mine.getBoundingClientRect().top - body.getBoundingClientRect().top);
      }
      api.opened++;
      return true;
    };
    // The next window opened through populateInfoOverlay() (a formula i, say) is plain text again.
    api.unlist = function(){
      const body = document.getElementById('stanceInfoBody');
      if(body) body.classList.remove('si166-list');
    };
    api.build = function(){
      const summary = document.querySelector('#stanceDetails > summary');
      const proto = document.getElementById('combatTnInfoBtn');
      const button = proto.cloneNode(true);
      button.id = 'si166StanceInfo';
      button.removeAttribute('title');
      // No text of its own: the heading still reads "Stance" (other layers find the panel by its words). The glyph is
      // drawn by Release 15b B18's ring i where that is in, otherwise by this unit's stylesheet.
      button.textContent = '';
      button.classList.add('si166-i');
      button.setAttribute('aria-label', 'Stance information');
      button.addEventListener('click', function(e){
        e.stopPropagation(); e.preventDefault();
        api.show();
      });
      summary.appendChild(button);
      api.button = button;
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      api.build();
      const previous = populateInfoOverlay;
      populateInfoOverlay = function(){
        api.unlist();
        return previous.apply(this, arguments);
      };
      document.body.classList.add('si166-on');
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(ONE_STANCE_I_ENABLED) SI166.install();
  // ============ END PART H PHASE 16.6 SI166 ============
