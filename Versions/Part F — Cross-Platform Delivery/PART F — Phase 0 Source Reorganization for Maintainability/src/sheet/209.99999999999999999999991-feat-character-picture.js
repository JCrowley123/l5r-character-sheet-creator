  // ============ PART H PHASE 16.9 — Phase 16, unit 16.9: the character picture ============
  // The step 2 board, round 2 card 3, with the owner's two points (10 December 2026): the picture is RING-FENCED (its
  // own fragment, stylesheet, switch and save key; the header knows nothing about it) and SHOWN ONLY ONCE CHOSEN. With
  // no picture, Play shows 16.1's header exactly as approved; Manage shows a dashed "Add picture" frame in the place the
  // picture takes: on a phone at the left of the stats (54 px square, beside the two stat lines, so the header is no
  // taller), on a laptop inside the name's block, before the name (42 px, in the room of the sheet's fixed subtitle under the name, which gives way
  // while the picture or the frame shows, so the header keeps its height and its lines at every width: the owner's
  // answer of 10 December 2026). The frame is drawn in the 記 seal's colour.
  // Manage: tap the frame to choose a picture, tap the picture to choose another, or its × to remove it. The picture is
  // cut to a square (a tall picture keeps its upper part, where a face usually is) and saved small, 160 px as a JPEG,
  // under its own key in the character's save, `characterPicture`, written only when a picture is chosen. A save with no
  // picture is therefore exactly what it was before this unit; Export JSON carries the picture with the rest.
  // Depends on unit 16.1 (Phase 16, Part H): it goes into that unit's header, and installs nothing without it. Soft
  // uses: Phase 12 (Part K) for Play and Manage (without it the sheet is always in Manage), Phase 11 (Part K) to autosave
  // a change of picture, unit 16.10 so a first blank sheet saves itself when its first change is a picture. All
  // declared in this unit's ROLLBACK.md.
  const CHARACTER_PICTURE_ENABLED = true;

  const CP169 = (function(){
    const api = {installed: false, data: '', el: null, frame: null, img: null, remove: null, file: null, busy: false,
      chosen: 0, removed: 0, unreadable: 0};
    api.KEY = 'characterPicture';
    api.SIZE = 160;                 // px, square; three times the phone's 54 px, so it stays sharp on a phone's screen
    api.QUALITY = 0.85;
    api.MAX_CHARS = 200000;         // a 160 px JPEG is about 8 to 20 thousand; anything far larger is not ours
    api.TALL_KEEP = 0.25;           // a tall picture is cut a quarter of the way down, not from its middle
    api.enabled = function(){ return CHARACTER_PICTURE_ENABLED === true; };
    api.ready = function(){ return typeof SH161 === 'object' && !!SH161 && SH161.installed === true && !!SH161.band; };
    api.play = function(){ return !!document.body && document.body.classList.contains('pm12-play'); };
    api.valid = function(v){
      return typeof v === 'string' && v.length <= api.MAX_CHARS && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/.test(v);
    };

    // ---- Drawing ----
    api.build = function(){
      const el = document.createElement('div');
      el.className = 'cp169 print-hide';
      el.id = 'cp169Picture';
      const frame = document.createElement('button');
      frame.type = 'button';
      frame.className = 'cp169-frame';
      const img = document.createElement('img');
      img.className = 'cp169-img';
      img.alt = '';
      const add = document.createElement('span');
      add.className = 'cp169-add';
      add.setAttribute('aria-hidden', 'true');
      add.innerHTML = '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">' +
        '<circle cx="20" cy="14" r="7"/><path d="M6.5 35c1.6-7.4 7.1-11.5 13.5-11.5S31.9 27.6 33.5 35"/></svg>' +
        '<span>Add picture</span>';
      frame.appendChild(img);
      frame.appendChild(add);
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'cp169-remove';
      remove.setAttribute('aria-label', 'Remove the picture');
      remove.textContent = '×';
      const file = document.createElement('input');
      file.type = 'file';
      file.accept = 'image/*';
      file.id = 'cp169File';     // not "f_…": the trunk saves every f_ element's value, and a file input has none to keep
      // Hidden by the stylesheet rather than display:none, which some phones' browsers will not open a picker for.
      file.tabIndex = -1;
      el.appendChild(frame);
      el.appendChild(remove);
      el.appendChild(file);
      frame.addEventListener('click', function(){ if(!api.play()) file.click(); });
      remove.addEventListener('click', api.askRemove);
      file.addEventListener('change', api.picked);
      api.el = el; api.frame = frame; api.img = img; api.remove = remove; api.file = file;
      return el;
    };
    // Phone: first in 16.1's band, at the left of the stats. Laptop: before the name.
    api.place = function(){
      const el = api.el;
      if(!el || !api.ready()) return;
      const phone = SH161.phone();
      if(phone){
        const band = SH161.band;
        if(band.firstElementChild !== el) band.insertBefore(el, band.firstElementChild);
      } else {
        // Inside the name's block, just before the name (this unit's stylesheet lays it over the block's left edge).
        const n = document.getElementById('headerName'), name = n && n.parentElement;
        if(name && n.previousElementSibling !== el) name.insertBefore(el, n);
      }
      el.classList.toggle('cp169-phone', phone);
      el.classList.toggle('cp169-laptop', !phone);
    };
    api.render = function(){
      if(!api.installed) return;
      const has = !!api.data, play = api.play();
      api.el.classList.toggle('cp169-has', has);
      if(has){ if(api.img.getAttribute('src') !== api.data) api.img.src = api.data; }
      else api.img.removeAttribute('src');
      api.frame.setAttribute('aria-label', has ? (play ? 'Picture of your character' : 'Choose another picture of your character')
        : 'Add a picture of your character');
      api.frame.tabIndex = play ? -1 : 0;
      api.place();
      api.centreName();
    };
    // ---- The name beside the picture (laptop layout) ----
    // While the picture or the frame shows, this unit's stylesheet hides the subtitle under the name but keeps its room,
    // lays the picture over the block's left edge, and moves the name right to clear it and down by --cp169-name-shift:
    // half the room the subtitle keeps (its height and top margin), so the name sits level with the picture's middle.
    // Measured here because the subtitle's height depends on the font; set on the name's block and read only by this
    // unit's stylesheet. A name longer than the room beside the picture is cut at the block's edge; --cp169-name-fade
    // then fades its last 18 px (and is 0 otherwise, so a name that fits is never faded). Neither changes any size, so
    // the observers below cannot feed each other.
    api.FADE = 18;
    api.centreName = function(){
      const n = document.getElementById('headerName'), block = n && n.parentElement;
      if(!block) return;
      const set = function(name, value){ if(block.style.getPropertyValue(name) !== value) block.style.setProperty(name, value); };
      const shift = Math.max(0, (block.getBoundingClientRect().height - n.getBoundingClientRect().height) / 2);
      set('--cp169-name-shift', (Math.round(shift * 100) / 100) + 'px');
      let cut = false;
      if(api.el && api.el.parentElement === block && n.firstChild){
        const range = document.createRange(); range.selectNodeContents(n);
        cut = range.getBoundingClientRect().right > block.getBoundingClientRect().right + 0.5;
      }
      set('--cp169-name-fade', cut ? api.FADE + 'px' : '0px');
    };

    // ---- Choosing and removing ----
    // Cut to a square and drawn at 160 px on white (a see-through PNG would otherwise turn black as a JPEG).
    api.shrink = function(file){
      return new Promise(function(resolve, reject){
        const url = URL.createObjectURL(file), img = new Image();
        img.onload = function(){
          try {
            const w = img.naturalWidth, h = img.naturalHeight;
            if(!w || !h) throw new Error('empty picture');
            const side = Math.min(w, h), sx = (w - side) / 2, sy = h > w ? (h - side) * api.TALL_KEEP : (h - side) / 2;
            const c = document.createElement('canvas');
            c.width = c.height = api.SIZE;
            const g = c.getContext('2d');
            g.fillStyle = '#fff';
            g.fillRect(0, 0, api.SIZE, api.SIZE);
            g.imageSmoothingQuality = 'high';
            g.drawImage(img, sx, sy, side, side, 0, 0, api.SIZE, api.SIZE);
            resolve(c.toDataURL('image/jpeg', api.QUALITY));
          } catch(e){ reject(e); }
          finally { URL.revokeObjectURL(url); }
        };
        img.onerror = function(){ URL.revokeObjectURL(url); reject(new Error('unreadable picture')); };
        img.src = url;
      });
    };
    api.picked = function(){
      const f = api.file.files && api.file.files[0];
      api.file.value = '';     // so choosing the same file again still counts as a change
      if(!f) return Promise.resolve(false);
      api.busy = true;
      return api.shrink(f).then(function(data){
        if(!api.valid(data)) throw new Error('picture too large');
        api.chosen += 1;
        api.set(data);
        return true;
      }).catch(function(){
        api.unreadable += 1;
        if(typeof setStatus === 'function') setStatus('That picture could not be read. Try a JPEG or PNG.');
        return false;
      }).finally(function(){ api.busy = false; });
    };
    api.askRemove = function(){
      if(api.play() || !api.data) return Promise.resolve(false);
      return appConfirm('Remove the picture of your character?', 'Remove', 'ghost').then(function(yes){
        if(!yes) return false;
        api.removed += 1;
        api.set('');
        return true;
      });
    };
    // A person's change of picture is saved as any change is: Phase 11's (Part K) autosave for a saved character, or,
    // on a first blank sheet, unit 16.10's own first save, armed the way that unit arms it after a person's change.
    api.set = function(data){
      api.data = data;
      api.render();
      if(typeof CL11 === 'object' && CL11 && typeof CL11.schedule === 'function') CL11.schedule();
      if(typeof SV1610 === 'object' && SV1610 && SV1610.installed && SV1610.fresh && !currentId &&
         typeof SV1610.check === 'function' && typeof CL11 === 'object' && CL11){
        clearTimeout(SV1610.timer);
        SV1610.timer = setTimeout(SV1610.check, CL11.AUTOSAVE_DELAY);
      }
    };

    // ---- Installing ----
    api.install = function(){
      if(api.installed || !api.enabled() || !api.ready()) return false;
      api.build();
      document.body.classList.add('cp169-on');
      api.installed = true;
      // Saved under its own key, and only when there is a picture.
      const previousCollect = collectData;
      collectData = function(){
        const data = previousCollect.apply(this, arguments);
        if(api.data && data && typeof data === 'object') data[api.KEY] = api.data;
        return data;
      };
      // Loading a character shows its picture, or none; a save from before this unit has none.
      const previousApply = applyData;
      applyData = function(data){
        const result = previousApply.apply(this, arguments);
        if(result !== false){
          const v = data && data[api.KEY];
          api.data = api.valid(v) ? v : '';
          api.render();
        }
        return result;
      };
      const previousReset = resetToBaseline;
      resetToBaseline = function(){
        const result = previousReset.apply(this, arguments);
        api.data = '';
        api.render();
        return result;
      };
      // Play and Manage change what the frame says, and whether it can be tapped.
      if(typeof MODES12 === 'object' && MODES12 && typeof MODES12.set === 'function'){
        const previousSet = MODES12.set;
        MODES12.set = function(){ const result = previousSet.apply(this, arguments); api.render(); return result; };
      }
      if(window.matchMedia){
        const mq = window.matchMedia(SH161.PHONE);
        if(typeof mq.addEventListener === 'function') mq.addEventListener('change', api.place);
        else if(typeof mq.addListener === 'function') mq.addListener(api.place);
      }
      // The name's size changes when it is renamed or refitted, and the subtitle's when the fonts arrive; a rename can
      // also change whether the name is cut beside the picture without changing any size.
      const name = document.getElementById('headerName');
      if(typeof ResizeObserver === 'function' && name){
        api.nameWatch = new ResizeObserver(function(){ api.centreName(); });
        api.nameWatch.observe(name);
        api.nameWatch.observe(name.parentElement);
      }
      if(typeof MutationObserver === 'function' && name){
        api.nameText = new MutationObserver(function(){ api.centreName(); });
        api.nameText.observe(name, {childList: true, characterData: true, subtree: true});
      }
      if(document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ api.centreName(); }).catch(function(){});
      api.render();
      return true;
    };
    return api;
  })();
  if(CHARACTER_PICTURE_ENABLED) CP169.install();
  // ============ END PART H PHASE 16.9 CP169 ============
