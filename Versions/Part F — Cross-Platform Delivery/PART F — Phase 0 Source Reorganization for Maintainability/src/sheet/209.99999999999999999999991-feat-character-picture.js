  // ============ PART H PHASE 16.9 — Phase 16, unit 16.9: the character picture ============
  // The step 2 board, round 2 card 3, with the owner's two points (10 December 2026): the picture is RING-FENCED (its
  // own fragment, stylesheet, switch and save key; the header knows nothing about it) and SHOWN ONLY ONCE CHOSEN. With
  // no picture, Play shows 16.1's header exactly as approved; Manage shows a dashed "Add picture" frame in the place the
  // picture takes: on a phone at the left of the stats (54 px square, beside the two stat lines, so the header is no
  // taller), on a laptop inside the name's block, before the name (42 px, in the room of the sheet's fixed subtitle under the name, which gives way
  // while the picture or the frame shows, so the header keeps its height and its lines at every width: the owner's
  // answer of 10 December 2026). The frame is drawn in the 記 seal's colour.
  // Manage: tap the frame to choose a picture, tap the picture to choose another, or its × to remove it. A chosen photo
  // first opens in a frame step: move and zoom it behind a square with guide lines, then OK or Cancel (the owner's
  // answer, 10 December 2026; it starts where a tall picture keeps its upper part). Play: tap the picture to see it
  // large in the middle of the screen. The framed square is saved at 600 px as a JPEG,
  // under its own key in the character's save, `characterPicture`, written only when a picture is chosen. A save with no
  // picture is therefore exactly what it was before this unit; Export JSON carries the picture with the rest.
  // Depends on unit 16.1 (Phase 16, Part H): it goes into that unit's header, and installs nothing without it. Soft
  // uses: Phase 12 (Part K) for Play and Manage (without it the sheet is always in Manage), Phase 11 (Part K) to autosave
  // a change of picture, unit 16.10 so a first blank sheet saves itself when its first change is a picture. All
  // declared in this unit's ROLLBACK.md.
  const CHARACTER_PICTURE_ENABLED = true;

  const CP169 = (function(){
    const api = {installed: false, data: '', el: null, frame: null, img: null, remove: null, file: null, busy: false,
      chosen: 0, removed: 0, unreadable: 0, cancelled: 0, viewed: 0, cropEl: null, cropState: null, viewEl: null,
      keyHandler: null, lastRect: null};
    api.KEY = 'characterPicture';
    api.SIZE = 600;                 // px, square; sharp when shown large on a phone (the owner's answer, 10 December 2026)
    api.QUALITY = 0.82;
    api.MAX_CHARS = 400000;         // a 600 px photo JPEG is about 50 to 150 thousand; anything far larger is not ours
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
      frame.addEventListener('click', function(){ if(api.play()){ if(api.data) api.view(); } else file.click(); });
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
      api.frame.setAttribute('aria-label', has ? (play ? 'Show the picture of your character larger' : 'Choose another picture of your character')
        : 'Add a picture of your character');
      api.frame.tabIndex = play && !has ? -1 : 0;
      if(api.viewEl && (!has || !play)) api.closeView();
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
    // A chosen photo first opens in the frame step below; OK keeps the framed square, drawn at 600 px on white (a
    // see-through PNG would otherwise turn black as a JPEG); Cancel leaves the sheet as it was.
    api.open = function(file){
      return new Promise(function(resolve, reject){
        const url = URL.createObjectURL(file), img = new Image();
        img.onload = function(){
          if(!img.naturalWidth || !img.naturalHeight){ URL.revokeObjectURL(url); reject(new Error('empty picture')); return; }
          resolve({img: img, url: url});
        };
        img.onerror = function(){ URL.revokeObjectURL(url); reject(new Error('unreadable picture')); };
        img.src = url;
      });
    };
    // Where the frame starts, and the square choosing cut before the frame step: the middle of a wide photo, and a
    // quarter of the way down a tall one.
    api.startRect = function(w, h){
      const side = Math.min(w, h);
      return {sx: (w - side) / 2, sy: h > w ? (h - side) * api.TALL_KEEP : (h - side) / 2, side: side};
    };
    api.cut = function(img, r){
      const c = document.createElement('canvas');
      c.width = c.height = api.SIZE;
      const g = c.getContext('2d');
      g.fillStyle = '#fff';
      g.fillRect(0, 0, api.SIZE, api.SIZE);
      g.imageSmoothingQuality = 'high';
      g.drawImage(img, r.sx, r.sy, r.side, r.side, 0, 0, api.SIZE, api.SIZE);
      // A very busy photo is saved a little more compressed rather than refused.
      let data = '';
      for(const q of [api.QUALITY, 0.7, 0.58, 0.46]){ data = c.toDataURL('image/jpeg', q); if(data.length <= api.MAX_CHARS) break; }
      return data;
    };
    // The starting square, without the frame step (used by this unit's checks).
    api.shrink = function(file){
      return api.open(file).then(function(o){
        try { return api.cut(o.img, api.startRect(o.img.naturalWidth, o.img.naturalHeight)); }
        finally { URL.revokeObjectURL(o.url); }
      });
    };
    api.picked = function(){
      const f = api.file.files && api.file.files[0];
      api.file.value = '';     // so choosing the same file again still counts as a change
      if(!f || api.cropEl) return Promise.resolve(false);
      api.busy = true;
      let url = '';
      return api.open(f).then(function(o){
        url = o.url;
        return api.frameStep(o.img).then(function(rect){
          if(!rect) return false;
          const data = api.cut(o.img, rect);
          if(!api.valid(data)) throw new Error('picture too large');
          api.chosen += 1;
          api.set(data);
          return true;
        });
      }).catch(function(){
        api.unreadable += 1;
        if(typeof setStatus === 'function') setStatus('That picture could not be read. Try a JPEG or PNG.');
        return false;
      }).finally(function(){ if(url) URL.revokeObjectURL(url); api.busy = false; });
    };

    // ---- The frame step (Manage), the owner's answer of 10 December 2026 ----
    // The chosen photo opens behind a square window with guide lines at the thirds. Drag (or the arrow keys) moves it;
    // pinch, the mouse wheel or the slider zooms it. The photo always covers the square, so there is never an empty edge
    // to save. Only the framed square is kept; to frame it again, choose the photo again (the owner's answer).
    api.ZOOM_MAX = 4;
    api.rectOf = function(st){
      const d = st.k0 * st.z, side = Math.min(st.w, st.h, st.S / d);
      return {sx: Math.min(st.w - side, Math.max(0, -st.ox / d)), sy: Math.min(st.h - side, Math.max(0, -st.oy / d)), side: side};
    };
    api.frameStep = function(img){
      return new Promise(function(resolve){
        const w = img.naturalWidth, h = img.naturalHeight;
        const coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
        const win = document.createElement('div');
        win.className = 'cp169-crop print-hide';
        win.setAttribute('role', 'dialog');
        win.setAttribute('aria-modal', 'true');
        win.setAttribute('aria-labelledby', 'cp169CropTitle');
        win.innerHTML = '<div class="cp169-crop-title" id="cp169CropTitle">Frame your picture</div>' +
          '<div class="cp169-crop-stage" tabindex="0" aria-label="The photo: drag it, or use the arrow keys, to move it">' +
          '<img class="cp169-crop-img" alt="" draggable="false"><div class="cp169-crop-square"></div></div>' +
          '<div class="cp169-crop-hint">' + (coarse ? 'Drag to move · pinch or slide to zoom' : 'Drag to move · scroll or slide to zoom') + '</div>' +
          '<input class="cp169-crop-zoom" type="range" min="1" max="' + api.ZOOM_MAX + '" step="0.01" value="1" aria-label="Zoom">' +
          '<div class="cp169-crop-buttons"><button type="button" class="cp169-crop-cancel">Cancel</button>' +
          '<button type="button" class="cp169-crop-ok">OK</button></div>';
        const stage = win.querySelector('.cp169-crop-stage'), pic = win.querySelector('.cp169-crop-img'),
          square = win.querySelector('.cp169-crop-square'), zoom = win.querySelector('.cp169-crop-zoom');
        pic.src = img.src;
        document.body.appendChild(win);
        const st = api.cropState = {w: w, h: h, S: 0, k0: 0, z: 1, ox: 0, oy: 0};
        const draw = function(){
          const d = st.k0 * st.z;
          st.ox = Math.min(0, Math.max(st.S - w * d, st.ox));
          st.oy = Math.min(0, Math.max(st.S - h * d, st.oy));
          pic.style.width = (w * d) + 'px';
          pic.style.height = (h * d) + 'px';
          pic.style.transform = 'translate(' + (square.offsetLeft + st.ox) + 'px,' + (square.offsetTop + st.oy) + 'px)';
          if(Number(zoom.value) !== st.z) zoom.value = String(st.z);
        };
        // Zooms while holding one point of the square still (its middle unless given), in the square's own pixels.
        const zoomTo = function(z, px, py){
          z = Math.min(api.ZOOM_MAX, Math.max(1, z));
          if(px === undefined){ px = st.S / 2; py = st.S / 2; }
          st.ox = px - (px - st.ox) * z / st.z;
          st.oy = py - (py - st.oy) * z / st.z;
          st.z = z;
          draw();
        };
        // The square's size comes from the stylesheet; on a resize the same part of the photo stays in it.
        const measure = function(){
          const S = square.offsetWidth;
          if(!S) return;
          const r = st.S ? api.rectOf(st) : api.startRect(w, h);
          st.S = S;
          st.k0 = S / Math.min(w, h);
          st.z = Math.min(api.ZOOM_MAX, Math.max(1, Math.min(w, h) / r.side));
          const d = st.k0 * st.z;
          st.ox = -r.sx * d;
          st.oy = -r.sy * d;
          draw();
        };
        const pts = new Map();
        let last = null;
        const local = function(e){ const b = square.getBoundingClientRect(); return {x: e.clientX - b.left, y: e.clientY - b.top}; };
        const spread = function(){
          const p = Array.from(pts.values());
          return p.length < 2 ? null : {d: Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y), x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2};
        };
        stage.addEventListener('pointerdown', function(e){
          pts.set(e.pointerId, local(e));
          last = spread();
          try { stage.setPointerCapture(e.pointerId); } catch(_){}
          e.preventDefault();
        });
        stage.addEventListener('pointermove', function(e){
          if(!pts.has(e.pointerId)) return;
          const before = pts.get(e.pointerId), now = local(e);
          pts.set(e.pointerId, now);
          if(pts.size === 1){ st.ox += now.x - before.x; st.oy += now.y - before.y; draw(); }
          else {
            const s = spread();
            if(last && s && last.d > 0){ st.ox += s.x - last.x; st.oy += s.y - last.y; zoomTo(st.z * s.d / last.d, s.x, s.y); }
            last = s;
          }
          e.preventDefault();
        });
        const up = function(e){ pts.delete(e.pointerId); last = spread(); };
        stage.addEventListener('pointerup', up);
        stage.addEventListener('pointercancel', up);
        stage.addEventListener('wheel', function(e){
          e.preventDefault();
          const p = local(e);
          zoomTo(st.z * Math.exp(-e.deltaY / 400), p.x, p.y);
        }, {passive: false});
        stage.addEventListener('keydown', function(e){
          const step = e.shiftKey ? 40 : 10;
          const m = {ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step]}[e.key];
          if(!m) return;
          e.preventDefault();
          st.ox += m[0];
          st.oy += m[1];
          draw();
        });
        zoom.addEventListener('input', function(){ zoomTo(Number(zoom.value)); });
        const onResize = function(){ measure(); };
        window.addEventListener('resize', onResize);
        const done = function(rect){
          window.removeEventListener('resize', onResize);
          api.keys(null);
          win.remove();
          api.cropEl = null;
          api.cropState = null;
          api.lastRect = rect;
          if(api.frame && typeof api.frame.focus === 'function') api.frame.focus({preventScroll: true});
          resolve(rect);
        };
        const cancel = function(){ api.cancelled += 1; done(null); };
        win.querySelector('.cp169-crop-cancel').addEventListener('click', cancel);
        win.querySelector('.cp169-crop-ok').addEventListener('click', function(){ done(api.rectOf(st)); });
        api.keys(cancel);
        api.cropEl = win;
        measure();
        win.querySelector('.cp169-crop-ok').focus({preventScroll: true});
      });
    };

    // ---- Seeing it larger (Play), the owner's answer of 10 December 2026 ----
    // In Play a tap on the picture shows it large in the middle of the screen, over a darkened sheet; a tap anywhere,
    // the × or Esc closes it. In Manage a tap still chooses another picture.
    api.view = function(){
      if(!api.installed || !api.data || api.viewEl || !api.play()) return false;
      const n = document.getElementById('headerName'), who = n ? n.textContent.trim() : '';
      const scrim = document.createElement('div');
      scrim.className = 'cp169-view print-hide';
      scrim.setAttribute('role', 'dialog');
      scrim.setAttribute('aria-modal', 'true');
      scrim.setAttribute('aria-label', who ? 'Picture of ' + who : 'Picture of your character');
      const box = document.createElement('div');
      box.className = 'cp169-view-box';
      const big = document.createElement('img');
      big.className = 'cp169-view-img';
      big.alt = '';
      big.src = api.data;
      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'cp169-view-close';
      close.setAttribute('aria-label', 'Close');
      close.textContent = '×';
      box.appendChild(big);
      box.appendChild(close);
      scrim.appendChild(box);
      if(who){
        const cap = document.createElement('div');
        cap.className = 'cp169-view-name';
        cap.textContent = who;
        scrim.appendChild(cap);
      }
      scrim.addEventListener('click', function(){ api.closeView(); });
      document.body.appendChild(scrim);
      api.viewEl = scrim;
      api.viewed += 1;
      api.keys(api.closeView);
      close.focus({preventScroll: true});
      return true;
    };
    api.closeView = function(){
      const el = api.viewEl;
      if(!el) return false;
      api.viewEl = null;
      api.keys(null);
      el.remove();
      if(api.frame && api.play() && typeof api.frame.focus === 'function') api.frame.focus({preventScroll: true});
      return true;
    };
    // While one of this unit's windows is open, Esc closes it and no other part of the sheet sees the key.
    api.keys = function(onEscape){
      if(api.keyHandler){ document.removeEventListener('keydown', api.keyHandler, true); api.keyHandler = null; }
      if(!onEscape) return;
      api.keyHandler = function(e){ if(e.key === 'Escape'){ e.preventDefault(); e.stopPropagation(); onEscape(); } };
      document.addEventListener('keydown', api.keyHandler, true);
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
