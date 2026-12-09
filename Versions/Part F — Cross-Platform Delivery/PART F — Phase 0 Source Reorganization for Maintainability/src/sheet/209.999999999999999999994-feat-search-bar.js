  // ============ PART H PHASE 15.2.15 — SEARCH'S BAR AT THE TOP ============
  // Phase 15, Release 15b, unit B19, from the owner's device-round comment of 1 December 2026 ("when in search
  // navigating needs to be updated ... a static navigation bar at the top, where the search, back and an added home
  // button sit"). Approved on group 3's round-3 board, 3 December 2026 (card "s14nav2", "Approve"), after the owner's
  // round-2 note asked for the bar to hide while scrolling and to leave no gap the list shows through.
  // Search (Phase 14, Part K) gets one bar at its top holding "‹ Back", the search box and "Home". "‹ Back" goes one
  // step up (an entry to its list, at the place left; a category to all categories; a search to Search's start);
  // "Home" goes to Search's start. The page's own "‹ All categories" and the entry's "‹ Back" are hidden on screen,
  // their jobs taken by the bar (each is still the one that acts: the bar's Back presses it). On Search's start the bar
  // holds the search box alone. The search box shows in an entry too, and typing in it leaves the entry for the
  // results. The bar stays at the top while Search scrolls, flush with the panel's top and side edges (it reaches past
  // the panel's padding), slides away while scrolling down and comes back on any scroll up, at the top, after any page
  // change, and whenever one of its controls has focus. Runs after every draw of the page (an outermost wrap of
  // SEARCHPAGE14.render). Nothing is saved.
  // Revision 1 (6 December 2026), from the owner's check-8 comment and card (all three answers as recommended):
  // typing in the box opens the results at their top, and from an entry every letter goes in and the list's
  // filters are kept.
  const SEARCH_BAR_ENABLED = true;

  const SB15 = (function(){
    const api = {installed: false, hidden: 0, shown: 0};
    let root = null, bar = null, back = null, home = null, scroller = null, last = 0, quietUntil = 0;
    const watched = typeof WeakSet === 'function' ? new WeakSet() : null;
    api.enabled = function(){
      return SEARCH_BAR_ENABLED === true && !!document.body && typeof SEARCHPAGE14 === 'object' && !!SEARCHPAGE14 &&
        typeof SEARCHPAGE14.render === 'function' && typeof SEARCHPAGE14.state === 'function' && typeof SEARCHPAGE14.open === 'function';
    };
    const q = function(sel){ return root ? root.querySelector(sel) : null; };
    const now = function(){ return (typeof performance === 'object' && performance.now) ? performance.now() : Date.now(); };
    function findScroller(){
      for(let n = root && root.parentElement; n; n = n.parentElement){
        const y = getComputedStyle(n).overflowY;
        if(y === 'auto' || y === 'scroll') return n;
      }
      return null;
    }
    function button(text, job, label){
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb15-btn';
      b.dataset.sb15 = job;
      b.textContent = text;
      if(label) b.setAttribute('aria-label', label);
      return b;
    }
    api.show = function(){ if(bar && bar.classList.contains('sb15-away')){ bar.classList.remove('sb15-away'); api.shown++; } };
    api.hide = function(){ if(bar && !bar.classList.contains('sb15-away')){ bar.classList.add('sb15-away'); api.hidden++; } };
    // One step up: an entry to its list (the entry's own Back, which keeps the list's place), a category to all
    // categories (the page's own "All categories"), a search to Search's start.
    // Back from an entry pressed in the bar: focus is first put on the entry's heading, as if the entry's own Back had
    // been pressed, so the page returns focus as it does then (to the entry's result). Where focus would be left on
    // nothing (no result is left, the case where the page fell back to its own "All categories"), it goes to the
    // bar's Back, which now does that job. Never the search box: that opens the iPhone keyboard.
    api.back = function(){
      const st = SEARCHPAGE14.state();
      if(st.detailId){
        const b = q('.s14-detail [data-s14="back"]');
        if(b){
          const fromBar = !!bar && bar.contains(document.activeElement), h = q('.s14-detail h3');
          if(fromBar && h) h.focus({preventScroll: true});
          b.click();
          const a = document.activeElement;
          if(fromBar && back && !back.hidden && (!a || a === document.body || !a.getClientRects().length)) back.focus({preventScroll: true});
          return 'entry';
        }
      }
      if(st.category){ const u = q('[data-s14="up"]'); if(u){ u.click(); return 'category'; } }
      if(st.text) return api.home();
      return null;
    };
    // Search's start, at its top (after open() has finished: showing the Search tab restores the last list's place).
    api.home = function(){
      return Promise.resolve(SEARCHPAGE14.open({category: null, text: ''})).then(function(out){
        if(scroller) scroller.scrollTop = 0;
        return out;
      });
    };
    function onScroll(){
      if(!bar || !root || !root.getClientRects().length || !scroller) return;
      const y = scroller.scrollTop, d = y - last;
      last = y;
      if(now() < quietUntil || y < 80 || bar.contains(document.activeElement)){ api.show(); return; }
      if(d > 4) api.hide();
      else if(d < -4) api.show();
    }
    // The bar reaches past the panel's padding on every side (no strip above it, no margin beside it), and takes the
    // background of whatever Search is drawn on.
    function fit(){
      if(!bar || !scroller || !root.getClientRects().length) return;
      const ps = getComputedStyle(scroller), pr = scroller.getBoundingClientRect(), gr = root.getBoundingClientRect();
      const left = Math.max(0, gr.left - pr.left - parseFloat(ps.borderLeftWidth || 0));
      const right = Math.max(0, pr.right - gr.right - parseFloat(ps.borderRightWidth || 0) - (scroller.offsetWidth - scroller.clientWidth - parseFloat(ps.borderLeftWidth || 0) - parseFloat(ps.borderRightWidth || 0)));
      bar.style.setProperty('--sb15-top', (parseFloat(ps.paddingTop) || 0) + 'px');
      bar.style.setProperty('--sb15-left', left + 'px');
      bar.style.setProperty('--sb15-right', right + 'px');
      for(let a = scroller; a; a = a.parentElement){
        const bg = getComputedStyle(a).backgroundColor;
        if(bg && bg !== 'transparent' && bg !== 'rgba(0, 0, 0, 0)'){ bar.style.setProperty('--sb15-bg', bg); break; }
      }
    }
    function build(){
      root = document.querySelector('.s14-page');
      const input = q('[data-s14="input"]');
      if(!root || !input) return false;
      if(!bar || !root.contains(bar)){
        bar = document.createElement('div');
        bar.className = 'sb15-bar print-hide';
        bar.id = 'sb15Bar';
        bar.setAttribute('role', 'navigation');
        bar.setAttribute('aria-label', 'Search');
        back = button('‹ Back', 'back', 'Back');
        home = button('Home', 'home', null);
        back.addEventListener('click', function(){ api.back(); });
        home.addEventListener('click', function(e){
          const keyboard = e.detail === 0;
          Promise.resolve(api.home()).then(function(){ const i = q('[data-s14="input"]'); if(keyboard && i) i.focus({preventScroll: true}); });
        });
        bar.addEventListener('focusin', function(){ api.show(); });
        input.parentNode.insertBefore(bar, input);
        bar.append(back, input, home);
        // Typing in the box from an entry leaves the entry first, through the entry's own Back (revision 1). In an
        // entry Phase 14 hides its box, and its own input listener draws the page before this unit's sync shows the
        // box again, so the browser took focus off the box after the first letter. This listener, capturing on the
        // bar, runs before Phase 14's listener on the box, so the results are drawn with no entry open and the box
        // never hides. The entry's Back keeps the list's filters, as typing on the list does (the owner's answer:
        // "Keep the filters"). Closing redraws the box with the old words, so the typed text and caret are put back.
        bar.addEventListener('input', function(e){
          if(e.target !== input || !SEARCHPAGE14.state().detailId) return;
          const b = q('.s14-detail [data-s14="back"]');
          if(!b) return;
          const v = input.value, s = input.selectionStart, t = input.selectionEnd;
          b.click();
          if(input.value !== v){ input.value = v; try { input.setSelectionRange(s, t); } catch(x){} }
        }, true);
        // Typing in the box opens the results at their top (revision 1): neither Phase 14's listener nor its open()
        // scrolls, so the results opened wherever Search had been scrolled. Where an entry is still open (one with no
        // Back), it is left through open() as before, and the top is set again once open() has finished, because
        // showing the Search tab restores the list's place.
        input.addEventListener('input', function(){
          const st = SEARCHPAGE14.state();
          const top = function(){ if(scroller) scroller.scrollTop = 0; };
          if(st.detailId) Promise.resolve(SEARCHPAGE14.open({category: st.category, text: input.value})).then(top);
          // PART H PHASE 15.2.15.1 BEGIN keeps-pace-top
          // Release 15b B19.1: the results are moved to their top only when they are not there already.
          if(!st.detailId && typeof KP151 === 'object' && KP151 && KP151.toTop(scroller)) return;
          // END KP151 keeps-pace-top // PART H PHASE 15.2.15 (continued)
          top();
        });
      } else if(input.parentNode !== bar){
        bar.insertBefore(input, home);
      }
      const s = findScroller();
      if(s && s !== scroller){ scroller = s; last = s.scrollTop; }
      if(scroller && watched && !watched.has(scroller)){
        watched.add(scroller);
        scroller.addEventListener('scroll', onScroll, {passive: true});
        if(typeof ResizeObserver === 'function') new ResizeObserver(function(){ try { fit(); } catch(e){} }).observe(scroller);
      }
      return true;
    }
    // After every draw of Search's page: the bar's buttons for this place, the box shown, the moved controls hidden.
    api.sync = function(){
      if(!build()) return false;
      const st = SEARCHPAGE14.state();
      const start = !st.detailId && !st.text && !st.category;
      back.hidden = start;
      home.hidden = start;
      const input = q('[data-s14="input"]');
      if(input) input.hidden = false;
      root.querySelectorAll('[data-s14="up"], .s14-detail [data-s14="back"]').forEach(function(b){ b.classList.add('sb15-moved'); });
      quietUntil = now() + 400;
      // A page change shows the bar at once, without the slide: a tap on it then never lands while it is moving.
      if(bar.classList.contains('sb15-away')){
        bar.classList.add('sb15-instant');
        api.show();
        void bar.offsetWidth;
        bar.classList.remove('sb15-instant');
      }
      fit();
      return true;
    };
    // PART H PHASE 15.2.15.1 BEGIN keeps-pace-measure
    // Release 15b B19.1: the panel found is kept while it is still in the page and still holds Search's page, and
    // during a draw the bar is measured at the next frame unless the bar, Search's page or the panel is new. Measuring
    // outside a draw (the panel resized, hidden or shown) is at once, as before, and the next draw then measures at once
    // too and looks for the panel again.
    (function(){
      const walk = findScroller, measure = fit, draw = api.sync;
      let walkedFor = null, measured = [], drawing = false;
      const on = function(){ return typeof KP151 === 'object' && !!KP151 && KP151.on(); };
      findScroller = function(){
        if(on() && scroller && root && root === walkedFor && scroller.isConnected && scroller.contains(root)) return scroller;
        walkedFor = root;
        return walk();
      };
      fit = function(){
        const now = [bar, root, scroller];
        if(drawing && on() && now.every(function(x, i){ return x === measured[i]; })){ KP151.deferFit(measure); return; }
        if(!drawing) walkedFor = null;
        measured = drawing ? now : [];
        return measure();
      };
      api.sync = function(){
        drawing = true;
        try { return draw.apply(this, arguments); } finally { drawing = false; }
      };
    })();
    // END KP151 keeps-pace-measure // PART H PHASE 15.2.15 (continued)
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      // UI hook: outermost, so the bar is put right after every earlier layer has drawn Search's page.
      const previous = SEARCHPAGE14.render;
      SEARCHPAGE14.render = function(){
        const out = previous.apply(this, arguments);
        try { api.sync(); } catch(e){}
        return out;
      };
      document.body.classList.add('sb15-on');
      api.installed = true;
      try { api.sync(); } catch(e){}
      return true;
    };
    return api;
  })();
  if(SEARCH_BAR_ENABLED) SB15.install();
  // ============ END PART H PHASE 15.2.15 SB15 ============
