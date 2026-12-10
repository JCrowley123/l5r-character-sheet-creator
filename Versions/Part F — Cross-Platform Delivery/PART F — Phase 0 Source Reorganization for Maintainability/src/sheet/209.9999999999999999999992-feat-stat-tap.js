  // ============ PART H PHASE 16.2 — TAP A STAT TO REACH ITS CARD ============
  // Phase 16 (step 2 after Phase 15, the stats header), unit 16.2, approved by the owner on 10 December 2026 (the step
  // 2 board, round 1 card 3): each stat in the header is a button that opens the card it comes from.
  //   Wounds → the Combat page's Wounds. Armor TN and Initiative → the Combat page's Armor & TN, opened.
  //   Void → the Rings & Traits page's Void card. Spell slots → the Spell Slots page.
  // The page turns with the carousel's own goToTab(); once it has settled, the card is scrolled to the top of its page
  // and its heading takes focus for that moment, as every Phase 15 button that opens another page does (the owner's
  // rule, Phase 15.1.25 (Part H)): tabindex -1 given back when it loses focus, no ring drawn, no phone keyboard.
  // DEPENDS ON unit 16.1 (SH161: the header and its cells). Without it this unit installs nothing.
  const STAT_TAP_ENABLED = true;

  const TS162 = (function(){
    const api = {installed: false, moves: 0, last: null};
    api.ROUTES = {
      wounds: {page: 'Combat', card: '.wound-section', heading: '.wound-section > label', to: 'Wounds on the Combat page'},
      armor: {page: 'Combat', card: '#armorTnDetails', heading: '#armorTnDetails > summary', open: '#armorTnDetails',
        to: 'Armor & TN on the Combat page'},
      initiative: {page: 'Combat', card: '#armorTnDetails', heading: '#armorTnDetails > summary', open: '#armorTnDetails',
        to: 'Armor & TN on the Combat page'},
      void: {page: 'Rings & Traits', card: '.ring-card[data-ring-key="void"]', heading: '.ring-card[data-ring-key="void"] .void-pts-row > label',
        to: 'the Void card on Rings & Traits'},
      slots: {page: 'Spell Slots', card: '#spellSlotsSection', heading: '#spellSlotsSection > h2', to: 'the Spell Slots page'}
    };
    api.enabled = function(){
      return STAT_TAP_ENABLED === true && typeof SH161 === 'object' && !!SH161 && SH161.installed === true && !!SH161.cells;
    };
    const frames = function(){ return new Promise(function(resolve){ requestAnimationFrame(function(){ requestAnimationFrame(resolve); }); }); };
    const drawn = function(el){ return !!el && el.getClientRects().length > 0; };
    // The nearest box that scrolls up and down (the carousel page).
    api.scroller = function(el){
      for(let n = el && el.parentElement; n && n !== document.body; n = n.parentElement){
        const oy = getComputedStyle(n).overflowY;
        if((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight) return n;
      }
      return null;
    };
    api.focusHeading = function(heading){
      if(!heading) return false;
      const had = heading.getAttribute('tabindex');
      if(had === null && heading.tagName !== 'SUMMARY') heading.setAttribute('tabindex', '-1');
      heading.setAttribute('data-ts162-target', '');
      heading.addEventListener('blur', function(){
        heading.removeAttribute('data-ts162-target');
        if(had === null && heading.tagName !== 'SUMMARY') heading.removeAttribute('tabindex');
      }, {once: true});
      heading.focus({preventScroll: true});
      return document.activeElement === heading;
    };
    api.go = async function(key){
      const route = api.ROUTES[key];
      const carousel = window.__L5R_CAROUSEL__;
      if(!route || !carousel || typeof carousel.goToTab !== 'function') return false;
      if(route.open){ const d = document.querySelector(route.open); if(d && !d.open) d.open = true; }
      carousel.goToTab(route.page);
      if(typeof carousel.whenSettled === 'function') await carousel.whenSettled();
      await frames();
      const card = document.querySelector(route.card);
      if(!drawn(card)) return false;
      const box = api.scroller(card);
      if(box){
        const top = box.scrollTop + card.getBoundingClientRect().top - box.getBoundingClientRect().top - 8;
        box.scrollTop = Math.max(0, top);
      }
      await frames();
      const heading = document.querySelector(route.heading);
      const moved = api.focusHeading(drawn(heading) ? heading : card);
      api.last = {key: key, page: route.page, focused: moved};
      if(moved) api.moves++;
      return moved;
    };
    api.decorate = function(){
      Object.keys(api.ROUTES).forEach(function(key){
        const cell = SH161.cells[key];
        if(!cell || cell.dataset.ts162) return;
        cell.dataset.ts162 = key;
        cell.setAttribute('role', 'button');
        cell.setAttribute('tabindex', '0');
        cell.setAttribute('aria-description', 'Opens ' + api.ROUTES[key].to);
        cell.addEventListener('click', function(){ api.go(key); });
        cell.addEventListener('keydown', function(e){
          if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); api.go(key); }
        });
      });
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      api.decorate();
      document.body.classList.add('ts162-on');
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(STAT_TAP_ENABLED) TS162.install();
  // ============ END PART H PHASE 16.2 TS162 ============
