  // ============ PART H PHASE 15.2.13.1 — EVERY COUNTED REQUIREMENT IN SEARCH ============
  // Phase 15, Release 15b, unit B11.1 (the same job as B11, sheet-wide). Approved on the group 3 board, 30 November 2026:
  // "Search names what the picker counts for 13 more Advanced Schools and 10 Paths", "Approve, as its own unit (B11.1)".
  // For 13 Advanced Schools and 10 Alternate Paths, the School picker's check counts a requirement that Search's
  // Requirements leave out (read on 30 November from the sheet's own checks on a blank character). Search's entry adds
  // the check's own words to its Requirements, as the board's table showed them; where the entry has no Requirements
  // row, the row appears before "Also required" or "Note". Each entry keeps its citation. Who can join, and the checks
  // themselves, are untouched; only the entry Search shows changes (an outermost wrap of SEARCH14.get, Phase 14, Part K).
  // The words are this unit's own table, as approved. Nothing is saved.
  const COUNTED_REQUIREMENTS_ENABLED = true;

  const RQ15 = (function(){
    const api = {installed: false, applied: 0};
    // Search record (category, name) -> the words added to its Requirements.
    api.ENTRIES = {
      "advanced:The Lion's Pride": '4 different Weapon Skills at Rank 3',
      'advanced:Storm Riders': 'Elemental Blessing (Water) (Advantage)',
      'advanced:Elemental Guard': 'a chosen Element (Air, Earth, Fire or Water) with its Ring at 6, and casting Mastery Level 4 spells of it',
      'advanced:Minor Clan Defender': 'a Weapon Skill at Rank 5; membership in a Minor Clan; Paragon with a chosen and confirmed Bushido tenet',
      'advanced:Imperial Scion': 'membership in an Imperial family; Status Rank 4',
      'advanced:The Dark Paragons': 'any Trait at 5',
      'advanced:Berserkers (Chitatachikkan)': 'a Weapon Skill or Jiujutsu at Rank 5',
      'advanced:Disciples of Sun Tao': '2 different Weapon Skills at Rank 4; Battle (Mass Combat / Mass Battle) 4',
      'advanced:Children of Doji': 'an Artisan or Perform Skill at Rank 4',
      'advanced:Kakita Master Artisan': 'a chosen art at Rank 8, with Great Potential in it; Kakita Artisan training, or Crane membership with Prodigy',
      'advanced:Tamori Master of the Mountain': 'one Ring at 4 and two other Rings at 3',
      'advanced:Akodo Tactical Master': 'Games: Shogi or Games: Go at Rank 4; Battle (Mass Combat / Mass Battle) 5',
      'advanced:Asako Inquisitors': 'two non-Void Rings at 3; casting Mastery Level 4 spells, or the Phoenix Sacred Weapon (Inquisitor’s Strike)',
      'paths:Asahina Fetishist [Shugenja]': 'one Craft or Artisan Skill at Rank 3',
      'paths:Tamori Warrior Priest [Shugenja]': 'one Weapon Skill at Rank 3',
      'paths:Yoritomo Sculptors [Artisan]': 'Artisan: Sculpture or Craft: Sculpture 4',
      'paths:Asahina Fire Sculptors [Shugenja/Artisan]': 'Artisan (Sculpture) 2',
      'paths:Tortoise Guard [Bushi]': 'one Weapon Skill at Rank 4',
      'paths:Tortoise Killer [Bushi]': 'two Weapon Skills at Rank 4',
      'paths:Kitsune Artisan': 'one Artisan or Craft Skill at Rank 3',
      'paths:Water Hammer Smith': 'one Craft Skill at Rank 3',
      'paths:Scorpion Weaponmaster [Bushi]': 'three Weapon Skills at Rank 2',
      'paths:Imperial Observer [Courtier]': 'Battle 4 or Lore: War 4',
    };
    api.BEFORE = ['Also required', 'Note', 'On this sheet'];
    const own = Object.prototype.hasOwnProperty;
    api.enabled = function(){
      return COUNTED_REQUIREMENTS_ENABLED === true && !!document.body && typeof SEARCH14 === 'object' && !!SEARCH14 &&
        typeof SEARCH14.get === 'function';
    };
    // A copy of a record as Search gives it, with the approved words in its Requirements; any other record unchanged.
    api.apply = function(rec){
      const key = rec && rec.category + ':' + rec.name;
      if(!rec || !own.call(api.ENTRIES, key) || !Array.isArray(rec.fields)) return rec;
      const words = api.ENTRIES[key];
      const row = rec.fields.find(function(f){ return f && f.label === 'Requirements'; });
      if(row){
        if(row.value.indexOf(words) < 0){ row.value = row.value ? row.value + '; ' + words : words; api.applied++; }
        return rec;
      }
      let at = rec.fields.findIndex(function(f){ return f && api.BEFORE.indexOf(f.label) >= 0; });
      if(at < 0) at = rec.fields.length;
      rec.fields.splice(at, 0, {label: 'Requirements', value: words});
      api.applied++;
      return rec;
    };
    api.install = function(){
      if(api.installed || !api.enabled()) return false;
      // UI hook: Search's entry page reads each record through SEARCH14.get, which returns a fresh copy each time.
      const previous = SEARCH14.get;
      SEARCH14.get = function(){ return api.apply(previous.apply(this, arguments)); };
      document.body.classList.add('rq15-on');
      api.installed = true;
      return true;
    };
    return api;
  })();
  if(COUNTED_REQUIREMENTS_ENABLED) RQ15.install();
  // ============ END PART H PHASE 15.2.13.1 RQ15 ============
