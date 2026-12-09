  // ============ PART H PHASE 15.2.15.1 — SEARCH KEEPS UP WITH TYPING ============
  // Phase 15, Release 15b, unit B19.1: the Search keystroke-speed fix, step 1 of the order agreed after Phase 15
  // (9 December 2026). Phase 14.1's (Part K) check that the slowest filtered keystroke takes under 50 ms at 4x CPU sat
  // at its limit late in its harness; the check is unchanged. Search does less work for each letter typed, and nothing
  // on screen changes:
  // - Search's bar (B19) stops making the browser lay the page out in the middle of each letter. After every draw it
  //   looked for its scrolling panel again, measured the panel's padding and colour, and moved the results to their
  //   top even when they were there already; each of those made the browser lay the page out there and then. Now the
  //   panel found is kept while it still holds Search's page; during a draw, the measuring waits for the next frame
  //   (once per frame, however many letters arrive) unless the bar, the page or the panel is new; and the results are
  //   moved to their top only when they are not there already, which is checked again at the next frame.
  // - With a filter chosen, the results are drawn once, not twice. Search's page (Phase 14, Part K) drew its list, and
  //   the filters page (Phase 14.1, Part K) at once cleared it and drew it again from the filtered results. Search's
  //   page now leaves the list to the filters page whenever a filter is chosen; if the filters page then does not draw
  //   it after all, Search's page draws it as before.
  // The unit's code is this fragment and marked blocks in those three fragments, which load before it. KP151 is
  // declared with var: their blocks ask for it by typeof, and a const declared later in the same script throws when
  // asked before it has run, where a var reads as absent (before this loads, each block does what it did before).
  // Interface: KP151.on(), .atFrame(key, job), .deferFit(measure), .leaveList(yes), .takeList(), .drewAgain(),
  // .toTop(panel), and counters. Nothing is saved.
  const SEARCH_KEEPS_PACE_ENABLED = true;

  var KP151 = (function(){
    const api = {listsLeft: 0, listsDrawnAgain: 0, framesRun: 0, fitsDeferred: 0, topsMoved: 0, topsKept: 0, topsChecked: 0};
    const jobs = new Map();
    const known = typeof WeakMap === 'function' ? new WeakMap() : null;
    let frame = 0, leave = false;
    api.on = function(){ return SEARCH_KEEPS_PACE_ENABLED === true; };
    // Work for the next frame: each job asked for since the last frame runs once, just before the frame is drawn, when
    // the browser lays the page out anyway.
    api.atFrame = function(key, job){
      jobs.set(key, job);
      if(frame) return;
      const next = typeof requestAnimationFrame === 'function' ? requestAnimationFrame : function(f){ return setTimeout(f, 16); };
      frame = next(function(){
        frame = 0;
        api.framesRun++;
        const run = Array.from(jobs.values());
        jobs.clear();
        run.forEach(function(j){ try { j(); } catch(e){} });
      });
    };
    // The bar's measuring, put off to the next frame.
    api.deferFit = function(measure){ api.fitsDeferred++; api.atFrame('fit', measure); };
    // Search's list, left to the filters page for one draw: set before the draw, taken (and cleared) by Search's page.
    api.leaveList = function(yes){ leave = !!yes; };
    api.takeList = function(){ const was = leave; leave = false; if(was) api.listsLeft++; return was; };
    api.drewAgain = function(){ api.listsDrawnAgain++; };
    // Search's results to their top. Where the panel is already there, as its own scroll events last reported, nothing
    // is moved now and the next frame checks it; otherwise it is moved now, as before. True when handled here.
    api.toTop = function(panel){
      if(!api.on() || !panel || !known) return false;
      if(!known.has(panel)){
        known.set(panel, null);
        panel.addEventListener('scroll', function(){ known.set(panel, panel.scrollTop); }, {passive: true});
      }
      if(known.get(panel) === 0){
        api.topsKept++;
        api.atFrame('top', function(){
          api.topsChecked++;
          if(panel.scrollTop !== 0){ panel.scrollTop = 0; known.set(panel, 0); }
        });
        return true;
      }
      api.topsMoved++;
      panel.scrollTop = 0;
      known.set(panel, 0);
      return true;
    };
    return api;
  })();
  // ============ END PART H PHASE 15.2.15.1 KP151 ============
