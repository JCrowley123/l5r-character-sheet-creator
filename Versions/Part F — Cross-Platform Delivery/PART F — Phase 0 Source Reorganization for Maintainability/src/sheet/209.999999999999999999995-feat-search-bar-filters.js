  // ============ PART H PHASE 15.2.16 — FILTERS IN SEARCH'S BAR ============
  // Phase 15, Release 15b, unit B07, as the owner answered group 4's board on 5 December 2026: B19's bar is B07's
  // answer, with one addition from B07, card "b07filters" ("Search’s bar gets a Filters button that opens the list’s
  // filters", Approve); "↑ Top" was left out. In a result list that has filters, Search's bar (B19, SB15) holds
  // "Filters" between the search box and "Home". Tapping it opens that list's own filters (Phase 14.1's #s141Bar, the
  // same selects with the same counts, moved, not copied) under the bar's row; tapping it again, Escape, or any change
  // of page closes them and puts the filters back in their place at the top of the list. While a filter is on, the
  // button says how many ("Filters · 1"). Not in an entry, on Search's start, or in a list without filters.
  // Hard dependency on B19 (its bar, #sb15Bar, and its Home button); without it this unit does nothing.
  const SEARCH_BAR_FILTERS_ENABLED = true;

  const SBF16 = (function(){
    const api = { installed: false, opened: 0, closed: 0 };
    let button = null, drop = null, open = false, place = null;

    api.enabled = function(){
      return SEARCH_BAR_FILTERS_ENABLED && typeof SEARCHPAGE14 === 'object' && !!SEARCHPAGE14 && SEARCHPAGE14.enabled() &&
        typeof SB15 === 'object' && !!SB15 && typeof FACETPAGE141 === 'object' && !!FACETPAGE141 && FACETPAGE141.enabled();
    };
    api.isOpen = function(){ return open; };
    function bar(){ return document.getElementById('sb15Bar'); }
    function filters(){ return document.getElementById('s141Bar'); }
    // The place in Search's state the filters belong to: a category list (no entry open).
    function key(){
      const st = SEARCHPAGE14.state();
      return st.detailId ? null : (st.category || null);
    }
    function active(){
      try { return Object.keys(FACETPAGE141.filters()).length; } catch(e){ return 0; }
    }
    // The filters back at the top of the list, right after the category line, where Phase 14.1 put them.
    function putBack(){
      const f = filters(), page = document.querySelector('.s14-page');
      const crumb = page && page.querySelector('[data-s14="crumb"]');
      if(f && crumb && f.parentNode !== crumb.parentNode) crumb.parentNode.insertBefore(f, crumb.nextSibling);
    }
    api.close = function(){
      const b = bar();
      if(open){ open = false; api.closed++; }
      putBack();
      if(drop) drop.hidden = true;
      if(b) b.classList.remove('sbf16-open');
      if(button) button.setAttribute('aria-expanded', 'false');
    };
    api.open = function(){
      const b = bar(), f = filters();
      if(!b || !f || f.hidden || !button || button.hidden) return false;
      // The list does not move: the bar's stylesheet gives the filters' row the same space above it as at the list's top.
      drop.appendChild(f);
      drop.hidden = false;
      b.classList.add('sbf16-open');
      button.setAttribute('aria-expanded', 'true');
      if(!open){ open = true; api.opened++; }
      SB15.show();
      return true;
    };
    api.toggle = function(){ return open ? (api.close(), false) : api.open(); };

    function build(){
      const b = bar();
      if(!b) return false;
      if(!button || !b.contains(button)){
        button = document.createElement('button');
        button.type = 'button';
        button.id = 'sbf16Filters';
        button.className = 'sbf16-filters';
        button.dataset.sbf16 = 'filters';
        button.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-controls', 'sbf16Drop');
        button.addEventListener('click', function(){ api.toggle(); });
        button.addEventListener('keydown', function(e){
          if(e.key === 'Escape' && open){ e.stopPropagation(); api.close(); }
        });
        drop = document.createElement('div');
        drop.id = 'sbf16Drop';
        drop.className = 'sbf16-drop';
        drop.hidden = true;
        drop.addEventListener('keydown', function(e){
          if(e.key === 'Escape'){ e.stopPropagation(); api.close(); if(button) button.focus({ preventScroll: true }); }
        });
        b.appendChild(drop);
      }
      const home = b.querySelector('[data-sb15="home"]');
      if(home && button.nextSibling !== home) b.insertBefore(button, home);
      if(drop.parentNode !== b || b.lastChild !== drop) b.appendChild(drop);
      return true;
    }

    // After every draw of Search's page (outermost, after B19 has placed its bar).
    api.sync = function(){
      if(!build()) return false;
      const f = filters(), k = key();
      const show = !!k && !!f && !f.hidden;
      if(place !== k || !show) api.close();
      place = k;
      button.hidden = !show;
      const n = show ? active() : 0;
      button.textContent = n ? 'Filters · ' + n : 'Filters';
      button.setAttribute('aria-label', n ? 'Filters, ' + n + ' on' : 'Filters');
      return true;
    };

    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      // UI hook: outermost, so B19's bar is in place before the button is.
      const previous = SEARCHPAGE14.render;
      SEARCHPAGE14.render = function(){
        const out = previous.apply(this, arguments);
        try { api.sync(); } catch(e){}
        return out;
      };
      api.installed = true;
      try { api.sync(); } catch(e){}
      return true;
    };
    return api;
  })();
  if(SEARCH_BAR_FILTERS_ENABLED) SBF16.install();
  // ============ END PART H PHASE 15.2.16 SBF16 ============
