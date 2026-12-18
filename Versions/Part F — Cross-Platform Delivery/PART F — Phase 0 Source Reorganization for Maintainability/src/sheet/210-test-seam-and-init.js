  // ---------- PART B: QA test seam ----------
  // The whole sheet lives inside one IIFE, so nothing above is reachable from the console.
  // This single export exists so the Part B / Part C automated test harnesses can call the
  // pure functions directly and assert on their return values. It is READ-ONLY tooling:
  // it exposes existing functions and the static libraries, adds no behaviour, and no
  // production code path on the sheet reads window.__L5R_TEST__. Deleting this one block
  // fully removes the seam without affecting anything else.
  window.__L5R_TEST__ = {
    // static reference data
    WEAPON_LIBRARY, ARROW_LIBRARY, SKILL_LIBRARY, DEFAULT_ARROW, WEAPON_SKILL_ORDER,
    // lookups
    findWeapon, findArrow, findSkill, getCharacterSkillRank,
    // pure structured-mastery helpers (Phase 2)
    getStructuredMastery, getDamageBonus, getExplosionThreshold, getReductionModifier,
    getLegacyMasteryBonus,
    // Part B pure calculation
    getWeaponAttackDice, getWeaponDamageDice,
    // dice (engine + Part B sibling), exposed for distribution assertions only
    applyTenDiceRule, formatRollNotation, rollDicePool, rollWeaponDicePool, rollExplodingD10At,
    // row factory + orchestration (makeSkillRow is exposed so a harness can build the real
    // Skill rows that getCharacterSkillRank reads, rather than faking the markup)
    makeSkillRow, buildWeaponQuickAdd,
    makeWeaponRow, refreshWeaponRow, refreshAllWeaponRows, applyWeaponLibraryLink,
    resolveWeaponContext, rollWeaponAttack, rollWeaponDamage,
    // save/load
    // NB: the sheet's load-side entry point is applyData(), not loadData().
    collectData, applyData, clearAllRows, resetToBaseline, recalcAll,
    SHEET_SCHEMA_VERSION,
    // ---- PART E FEATURE 1: monks & Kiho ----
    KIHO_LIBRARY, KIHO_BAN_BY_DISADVANTAGE, BROTHERHOOD_SCHOOL_LIBRARY,
    KIHO_RULES_TEXT,
    isBrotherhood, schoolsForPicker, findAnySchoolLibraryEntry, ALL_SCHOOL_TECHNIQUES,
    kihoVoidExemption, activeSchoolIsBrotherhood, MONK_CREATION,
    characterCasterLock, findSchoolLibraryEntry, schoolCasterCategory,
    pickStartingHonor, pickSpecialisation, setPickModalText,
    monkSpecialisation, renderMonkFieldNotes,
    MONK_OUTFIT, DISADV_LIBRARY,
    ALTERNATE_PATH_LIBRARY, SCHOOL_NAME_ALIASES, resolveSchoolName, allSchoolEntries,
    getPathTaken, savePathTaken, findPath, pathAtRank, pathsTaken,
    pathClauseMatches, pathAvailableFor, pathsAvailableAt,
    pathRequirementsUnmet, pathNarrativeRequirements, assertPathSchoolsResolve,
    hasAdvantageNamed, hasSkillEmphasis, getTraitValueByName, renderPathPicker,
    kihoEntitlement, kihoOffer, kihoFreePickAllows, kihoRows, kihoRowIsFree,
    cumulativeMonkShugenjaRank, monkKihoElement, renderKihoGrantNote,
    KIHO_DEFAULT_STARTING, KIHO_DEFAULT_GRANT_PER_RANK, KIHO_FREE_TAG,
    applyUnlockedTechniquesToList,
    getSchoolApplied, saveSchoolApplied, revertSchoolApplied, grantFreeTraitBonus,
    renderAppliedSchoolAffinity,
    techniqueDescription, TECH_DESCRIPTIONS, unlockTechniques,
    kihoAcquisition, kihoEligibility, kihoExclusions, kihoSchoolRank,
    hasFriendOfTheBrotherhood,
    techQuickAddOptionsHTML, refreshTechQuickAddOptions,
    // ---- PART C FEATURE 8: Mirumoto Bushi Rank 1 ----
    MIRUMOTO_SCHOOL, MIRUMOTO_R1_TECHNIQUE,
    MIRUMOTO_MAIN_WEAPON, MIRUMOTO_OFF_WEAPON,
    isMirumotoSchoolName, getMirumotoRank, mirumotoRowWeapon, mirumotoRowIs,
    getMirumotoPair, mirumotoTechniqueName,
    getMirumotoPenaltyWaiver, getMirumotoArmorTNBonus,
    mirumotoNoteBits, mirumotoInfoLines,
    getSchoolsList, saveSchoolsList,
    // ---- PART C FEATURE 7: dual-wielding & off-hand penalties ----
    OFF_HAND_RULES, HAND_VALUES, DEFAULT_HAND, normaliseHand,
    getRowHand, setRowHand, weaponRows, getDualWieldPair, isDualWieldActive,
    getOffHandRow, getOffHandExemptRank, skillExemptsOffHand, offHandMasteryAudit,
    OFF_HAND_TECHNIQUE_PATTERNS, getDualWieldTechniqueExemption,
    weaponSizeForRow, offHandPenaltyForSize, getOffHandPenalty, getMainHandPenalty,
    getDualWieldArmorTNBonus, offHandPreRollModifiers,
    promptAttackHand, attachOffHandFollowUp, performWeaponAttack,
    updateHandSelector, handednessNoteBits, makeEntry,
    // ---- PART C FEATURE 6: ammo tracking ----
    ARROW_ICONS, ARROW_EQUIP_PREFIX, arrowIcon,
    arrowEquipLabel, arrowFromEquipLabel, arrowEquipNotes, arrowTooltip,
    arrowEquipRows, getArrowQuantity, anyArrowEquipRows,
    addArrowToEquipment, spendArrow, pruneEmptyArrowRows,
    getLastArrowUsed, setLastArrowUsed, clearLastArrowUsed,
    weaponUsesAmmo, getRowArrowType, setRowArrowType, getSelectedArrowForRow,
    ammoTrackingActive, arrowPreRollModifiers, attachArrowDamageBreakdown,
    promptArrowSelection, renderArrowsPicker, openArrowsPicker, closeArrowsPicker,
    makeEquipRow, refreshEquipRow, refreshAllEquipRows,
    // ---- PART C FEATURE 4: void automation ----
    VOID_SPEND_LIBRARY, VOID_EFFECT_VALUES, findVoidOption,
    getVoidPending, setVoidPending, clearVoidPending,
    armOneRollVoidPending, clearOneRollVoidPending,
    isCombatActive, setCombatActive, getVoidPoints, consumeVoidPoint,
    canSpendVoid, spendVoid, applyVoidDamageReduction,
    getVoidArmorTNBonus, getVoidInitiativeBonus, clearVoidSkirmishEffects,
    voidPreRollModifiers, consumeVoidOneRollEffects, renderVoidPanel,
    renderVoidPips,
    // ---- PART C FEATURE 3: wound penalties ----
    WOUND_PENALTIES, WOUND_LEVELS, getCurrentWoundLevelName, getWoundPenalty,
    woundPreRollModifiers, computeWoundThresholds, renderWounds,
    // ---- PART H PHASE 1.6: wound severity bar ----
    formatWoundPenalty, showWoundInfoModal, WOUND_SEVERITY,
    // ---- PART C FEATURE 2: stance system ----
    STANCE_LIBRARY, DEFAULT_STANCE, STANCE_ICONS, findStance,
    getCurrentStance, setCurrentStance, renderStanceTiles, showStanceInfo, closeStanceInfo,
    getStanceArmorTNBonus, getStanceInitiativeBonus, stancePreRollModifiers,
    // ---- PART H PHASE 1.6: combat-tab formula info (reuses the stance-info overlay) ----
    populateInfoOverlay, showCombatFormulaInfo,
    centerWasLastRound, centerBonusAvailable, consumeCenterBonus, consumeCenterBonusIfApplied,
    getFullDefenseBonus, setFullDefenseBonus, clearFullDefenseBonus, rollFullDefenseDeclaration,
    getRingValueByName,
    // ---- BUGFIX: school free-rank reconstruction ----
    schoolGrantedRankForSkill, inferSchoolFreeFloor, skillCost, skillCumulative,
    // ---- PART C FEATURE 1: range & range penalties ----
    RANGED_WEAPON_SKILLS, RANGE_RULES, isRangedWeapon, weaponListedRange,
    calculateRangePenalty, validateRangeAttack, getRangeModifiers, promptWeaponRange,
    // ---- PART C P1: combat round context ----
    COMBAT_ROUND_DEFAULTS, getCombatRound, setCombatRound, getRoundLedger, saveRoundLedger,
    getRoundSpend, hasSpentThisRound, recordRoundSpend, clearRoundSpend,
    advanceCombatRound, resetCombatRound, renderCombatRoundUI,
    // ---- PART C P2: pre-roll modifier pipeline ----
    PREROLL_MODIFIER_REGISTRY, ROLL_KINDS, registerPreRollModifier, unregisterPreRollModifier,
    makeRollContext, getPreRollModifiers, applyPreRollModifiers, rollWithModifiers,
    attachRollModifierBreakdown,
    // ---- PART C FEATURE 0: Emphasis re-roll ----
    EMPHASIS_REQUIRE_SELECTION, EMPHASIS_MATCH_STRATEGY,
    normaliseEmphasisName, getOwnedEmphases, findMatchingEmphasis, emphasisLibraryAudit,
    skillRollEmphasisContext, weaponAttackEmphasisContext,
    rerollEmphasisDice, emphasisRollOneDie,
    attachEmphasisReroll, applyTopNKeepSuggestion,
    isEmphasisRerollUsed, setEmphasisRerollUsed,
    updateRollKeepState, relevantEmphOptions, getEmphValues,
    rollSkill, rollNotation, performSpellCastRoll,
    renderAllSpellSlots,
  };

  // ---------- Optional feature seams (removable independently of everything above) ----------
  // Each of these three phases ships as exactly one new fragment file plus small guarded hooks
  // into the shared files above -- see each phase's own ROLLBACK.md. Exporting their functions
  // as inline shorthand properties of the literal above (as this file did before) would mean
  // that deleting one phase's fragment file, without also editing this file in the same commit,
  // throws a ReferenceError while building window.__L5R_TEST__ itself -- which would take the
  // whole seam, and everything in init() below (which runs right after), down with it. Adding
  // them here instead, behind the same typeof guard every call site into these phases already
  // uses (110-modals-trackers.js, and the matching guarded calls in init() below), means a
  // removal that forgets this file is inert instead of fatal: the seam keys for the removed
  // phase are simply absent, exactly as if that phase had never been built.
  //
  // Each block's marker sits ABOVE its own `if`, not inside it, so the whole block -- guard
  // line included -- is attributable to one phase. qa/feature-dependencies.py reads these
  // markers to decide which references a phase's own surgical removal already covers; a marker
  // one line lower would leave the guard line itself attributed to the phase above.

  // ---- PART H PHASE 1: UI/UX foundations ----
  if (typeof scrollToTop === 'function') {
    Object.assign(window.__L5R_TEST__, {
      getActiveCarPage, scrollToTop, updateScrollTopVisibility, initScrollToTop,
    });
  }

  // ---- PART H PHASE 2: Quick-Access Sidebar ----
  if (typeof renderQuickAccessPanel === 'function') {
    Object.assign(window.__L5R_TEST__, {
      renderQuickAccessPanel, isQuickAccessPanelOpen, openQuickAccessPanel,
      closeQuickAccessPanel, toggleQuickAccessPanel, initQuickAccessPanel, publishTopbarHeight,
    });
  }

  // ---- PART H PHASE 9: Clan-themed look ----
  if (typeof applyClanTheme === 'function') {
    Object.assign(window.__L5R_TEST__, {
      applyClanTheme, getAppliedClanKey, CLAN_THEME_PALETTE,
    });
  }

  // ---- PART G PHASE 3: Smart Roll Preview ----
  if (typeof showRollPreview === 'function') {
    Object.assign(window.__L5R_TEST__, {
      showRollPreview, rollPreviewGate, buildRollModifierRows, ROLL_PREVIEW_ENABLED,
      ROLL_PREVIEW_VOID_KEYS,
    });
  }

  // ---- PART G PHASE 4: "Explain This Roll" ----
  if (typeof buildRollBasePoolRows === 'function') {
    Object.assign(window.__L5R_TEST__, {
      buildRollBasePoolRows, ROLL_BREAKDOWN_ENABLED,
    });
  }

  // ---- PART J PHASE 5: Character Creation Linting ----
  // Every rule function is exported individually, not just the aggregate: the harness builds a
  // character that trips exactly one rule and asserts that rule alone, which is what keeps a
  // check from passing because some other rule happened to fire.
  if (typeof validateCharacter === 'function') {
    Object.assign(window.__L5R_TEST__, {
      validateCharacter, renderValidationReport, CHARACTER_VALIDATOR_ENABLED,
      CHARACTER_VALIDATOR_RULES,
      ruleCasterLockConflict, ruleBushiSpellViolation, ruleMissingSchoolSkills,
      ruleSchoolChoiceSlots, ruleXpOverspend, ruleXpUnspent, ruleTraitRange,
      ruleTraitBelowFreeFloor, ruleSchoolRankOverInsight,
      validatorConcreteSkills, validatorChoiceSlots, validatorSchoolEntries,
    });
  }

  // ---- PART J PHASE 8: Casting Diagnostics ("Why can't I cast this?") ----
  // The registry's register/unregister pair is exported because it is this phase's EXTENSION
  // POINT, not just its internals: Phase 6 (Part G) will register a contributor through it, and
  // the harness proves that path works before Phase 6 exists to use it. Each rule is exported
  // individually for the same reason Phase 5's are -- so a check can assert one rule alone.
  if (typeof getCastingDiagnostics === 'function') {
    Object.assign(window.__L5R_TEST__, {
      getCastingDiagnostics, makeCastingContext, diagnoseCastability,
      CASTING_DIAGNOSTICS_ENABLED, CASTING_DIAGNOSTIC_REGISTRY,
      registerCastingDiagnostic, unregisterCastingDiagnostic, castingSuppression,
      castingRuleSchoolRestriction, castingRuleRankTooLow, castingRuleDeficiencyLockout,
      castingRuleMissingScroll, castingRuleNotMemorised, castingRuleWrongElement,
      castingRuleNoSlots,
      openCastingDiagnostics, closeCastingDiagnostics, refreshAllCastingDiagnosticButtons,
    });
  }

  // ---- PART I PHASE 4.5: Modal-Configured Advantages/Disadvantages ----
  // resolveAdvDisadvEffect is exported because it is the phase's pure core -- a check can hand
  // it a name and a picked value and read back the effect without a character sheet existing at
  // all. advConfigTraitXpDiscount is the one number recalcAll() actually consumes, so it is
  // asserted directly rather than only through the XP total it feeds. Added by a guarded
  // Object.assign after the main literal, per CLAUDE.md: a bare reference inside that literal
  // would throw while CONSTRUCTING the seam if this fragment were deleted, taking the whole
  // seam and init() with it.
 if (typeof resolveAdvDisadvEffect === 'function') {
   Object.assign(window.__L5R_TEST__, {
     ADV_CONFIG_ENABLED, ADV_CONFIG_ROLL_EFFECTS_ENABLED, advConfigRollModifiers,
     ADV_DISADV_CONFIG_SCHEMA, advConfigSchemaFor, advConfigOptionsFor,
     normalizeAdvName, readAdvConfig, writeAdvConfig, resolveAdvDisadvEffect,
     activeAdvConfigEffects, advConfigTraitXpDiscount, refreshAllAdvConfigControls,
     openAdvConfigModal, closeAdvConfigModal, confirmAdvConfigModal,
   });
 }

  // PART I PHASE 4.5 - completion-pass seams. Each submodule is guarded individually, so a
  // surgical removal of the especially isolated Kharmic Tie or Sacred Weapon layer leaves the
  // base seam and the app initialisation healthy rather than constructing a dead reference.
  if (typeof resolveExtendedAdvConfigEffect === 'function') {
    Object.assign(window.__L5R_TEST__, {
      ADV_CONFIG_EXTENDED_ENABLED, ADV_CONFIG_GENTRY_OPTIONS,
      isExtendedAdvConfigComplete, resolveExtendedAdvConfigEffect,
      advConfigSummaryForEffect, openExtendedAdvConfigModal,
      confirmExtendedAdvConfigModal, closeExtendedAdvConfigModal,
      newAdvConfigSourceId, advConfigExtendedRollModifiers,
    });
  }
  if (typeof advConfigKharmicEntries === 'function') {
    Object.assign(window.__L5R_TEST__, {
      ADV_CONFIG_KHARMIC_TIE_ENABLED, advConfigKharmicEntries,
      advConfigKharmicSetRemaining, resetAdvConfigKharmicTie,
      advConfigKharmicPreviewHtml, advConfigKharmicPreviewToggle,
      advConfigKharmicPreviewCommit, advConfigKharmicRollModifiers,
    });
  }
  if (typeof advConfigLuckEntries === 'function') {
    Object.assign(window.__L5R_TEST__, {
      ADV_CONFIG_SESSION_RESOURCES_ENABLED, advConfigLuckEntries,
      advConfigLuckSetRemaining, resetAdvConfigLuck,
      renderAdvConfigSessionResources, advConfigLuckRerollResult,
      onAdvConfigRollResult,
    });
  }
  if (typeof ensureAdvConfigSacredWeapon === 'function') {
    Object.assign(window.__L5R_TEST__, {
      ADV_CONFIG_SACRED_WEAPON_ENABLED, ADV_CONFIG_SACRED_WEAPON_PROFILES,
      advConfigSacredWeaponProfileForClan, advConfigSacredWeaponProfileById,
      ensureAdvConfigSacredWeapon, advConfigSacredWeaponEntryForRow,
      removeAdvConfigOwnedEquipment,
    });
  }

  // PART I FEATURE 4.53 BEGIN repairs-seam
  // Configuration repairs (209.89-feat-adv-config-repairs.js). Guarded and assigned after the
  // main literal for the same reason every 4.5 seam above is: a bare reference to a deleted
  // fragment's identifier inside the literal would throw while the seam object is being
  // CONSTRUCTED, taking init() down with it.
  if (typeof R453 === 'object' && R453) {
    Object.assign(window.__L5R_TEST__, {
      ADV_CONFIG_REPAIRS_ENABLED, R453,
    });
  }
  // END REPAIRS453 repairs-seam
  // PART I FEATURE 4.54 BEGIN ux-seam
  // Configuration UX pass (209.9-feat-adv-config-ux.js). Guarded and assigned after the main
  // literal for the same reason every 4.5 seam above is.
  if (typeof R454 === 'object' && R454) {
    Object.assign(window.__L5R_TEST__, {
      ADV_CONFIG_UX_ENABLED, R454,
    });
  }
  // END UX454 ux-seam
  // PART I FEATURE 4.55 BEGIN eligibility-seam
  // Eligibility gates + Great Potential skill validation (209.91-feat-adv-eligibility-gates.js).
  // Guarded and assigned after the main literal for the same reason every 4.5 seam above is.
  if (typeof R455 === 'object' && R455) {
    Object.assign(window.__L5R_TEST__, {
      ADV_ELIGIBILITY_GATES_ENABLED, R455,
    });
  }
  // END GATES455 eligibility-seam
  // PART I FEATURE 4.56 BEGIN rank-entries-seam
  // Perceived Honor and Wealthy rank handlers (209.92-feat-adv-rank-entries.js). Guarded and
  // assigned after the main literal for the same reason every 4.5 seam above is.
  if (typeof R456 === 'object' && R456) {
    Object.assign(window.__L5R_TEST__, {
      ADV_RANK_ENTRIES_ENABLED, R456,
    });
  }
  // END RANKS456 rank-entries-seam
  // PART I FEATURE 4.5.13 BEGIN named-advantages-seam
  // Guarded post-literal assignment; this release can be removed without aborting init.
  if (typeof N4513 === 'object' && N4513) {
    Object.assign(window.__L5R_TEST__, { ADV_NAMED_ENTRIES_ENABLED, N4513 });
  }
  // END NAMED4513 named-advantages-seam
  // PART I FEATURE 4.5.14 BEGIN court-servant-seam
  // Guarded post-literal assignment; this release can be removed without aborting init.
  if (typeof CS4514 === 'object' && CS4514) {
    Object.assign(window.__L5R_TEST__, { ADV_COURT_SERVANT_ENABLED, CS4514 });
  }
  // END CS4514 court-servant-seam
  // PART I FEATURE 4.5.15 BEGIN roll-declarations-seam
  // Guarded post-literal assignment; this release can be removed without aborting init.
  if (typeof RD4515 === 'object' && RD4515) {
    Object.assign(window.__L5R_TEST__, { ROLL_DECLARATIONS_ENABLED, RD4515 });
  }
  // END DECL4515 roll-declarations-seam
  // PART I FEATURE 4.5.16 BEGIN heart-vengeance-seam
  // Guarded post-literal assignment; this release can be removed without aborting init.
  if (typeof HV4516 === 'object' && HV4516) {
    Object.assign(window.__L5R_TEST__, { ADV_HEART_VENGEANCE_ENABLED, HV4516 });
  }
  // END HV4516 heart-vengeance-seam
  // PART I FEATURE 4.5.17 BEGIN wealthy-grant-seam
  // Guarded post-literal assignment; this release can be removed without aborting init.
  if (typeof W4517 === 'object' && W4517) {
    Object.assign(window.__L5R_TEST__, { ADV_WEALTHY_GRANT_ENABLED, W4517 });
  }
  // END W4517 wealthy-grant-seam
  // PART I FEATURE 4.5.18 BEGIN paragon-seam
  // Guarded post-literal assignment; this release can be removed without aborting init.
  if (typeof P4518 === 'object' && P4518) {
    Object.assign(window.__L5R_TEST__, { ADV_PARAGON_ENABLED, P4518 });
  }
  // END P4518 paragon-seam
  // PART I FEATURE 4.5.19 BEGIN soul-artistry-seam
  // Guarded post-literal assignment; this release can be removed without aborting init.
  if (typeof SA4519 === 'object' && SA4519) {
    Object.assign(window.__L5R_TEST__, { ADV_SOUL_ARTISTRY_ENABLED, SA4519 });
  }
  // END SA4519 soul-artistry-seam
  // PART I FEATURE 4.5.20 BEGIN void-versatility-seam
  // Guarded post-literal assignment; this release can be removed without aborting init.
  if (typeof VV4520 === 'object' && VV4520) {
    Object.assign(window.__L5R_TEST__, { ADV_VOID_VERSATILITY_ENABLED, VV4520 });
  }
  // END VV4520 void-versatility-seam
  // PART I FEATURE 4.5.21 BEGIN fortune-blessing-seam
  // Guarded post-literal assignment; this release can be removed without aborting init.
  if (typeof FB4521 === 'object' && FB4521) {
    Object.assign(window.__L5R_TEST__, { ADV_FORTUNE_BLESSING_ENABLED, FB4521 });
  }
  // END FB4521 fortune-blessing-seam
  // PART I FEATURE 4.5.22 BEGIN naishou-citizen-seam
  // Guarded post-literal assignment; this release can be removed without aborting init.
  if (typeof NC4522 === 'object' && NC4522) {
    Object.assign(window.__L5R_TEST__, { ADV_NAISHOU_CITIZEN_ENABLED, NC4522 });
  }
  // END NC4522 naishou-citizen-seam
  // PART I FEATURE 4.5.23 BEGIN dark-paragon-seam
  // Guarded post-literal assignment; this release can be removed without aborting init.
  if (typeof DP4523 === 'object' && DP4523) {
    Object.assign(window.__L5R_TEST__, { ADV_DARK_PARAGON_ENABLED, DP4523 });
  }
  // END DP4523 dark-paragon-seam
  // PART I FEATURE 4.5.24 BEGIN spirit-realms-seam
  // Guarded post-literal assignment; this release can be removed without aborting init.
  if (typeof TR4524 === 'object' && TR4524) {
    Object.assign(window.__L5R_TEST__, { ADV_SPIRIT_REALMS_ENABLED, TR4524 });
  }
  // END TR4524 spirit-realms-seam
  // PART I FEATURE 4.57 BEGIN unlucky-seam
  // Unlucky (209.93-feat-disadv-unlucky.js). Guarded and assigned after the main literal for the
  // same reason every 4.5 seam above is. showRollResult is exported here too: it is the dice
  // engine's own function, and a harness cannot drive an Unlucky reroll without it.
  if (typeof R457 === 'object' && R457) {
    Object.assign(window.__L5R_TEST__, {
      DISADV_UNLUCKY_ENABLED, R457, showRollResult,
    });
  }
  // END UNLUCKY457 unlucky-seam
  // PART I FEATURE 4.58 BEGIN dependant-wrath-seam
  // Dependant (D02) and Wrath of the Kami (D07), 209.94-feat-disadv-dependant-wrath.js. Guarded
  // and assigned after the main literal for the same reason every 4.5 seam above is.
  if (typeof R458 === 'object' && R458) {
    Object.assign(window.__L5R_TEST__, {
      DISADV_DEPENDANT_WRATH_ENABLED, R458,
    });
  }
  // END AGREED458 dependant-wrath-seam
  // PART I FEATURE 4.59 BEGIN doubt-seam
  // Doubt (209.95-feat-disadv-doubt.js). Guarded and assigned after the main literal for the same
  // reason every 4.5 seam above is. ROLL_KINDS and getPreRollModifiers are exported here too:
  // a harness cannot prove the damage exclusion without building a real damage context.
  if (typeof R459 === 'object' && R459) {
    Object.assign(window.__L5R_TEST__, {
      DISADV_DOUBT_ENABLED, R459,
    });
  }
  // END DOUBT459 doubt-seam
  // PART I FEATURE 4.5.10 BEGIN realm-seam
  // Cursed by the Realm (209.96-feat-disadv-realm.js). Guarded and assigned after the main literal
  // for the same reason every 4.5 seam above is. ADV_LIBRARY is exported here too: Yomi's branch
  // reads the character's ancestral entries, and only DISADV_LIBRARY was on the seam before, so a
  // harness could not check the Advantage half of that claim at all.
  if (typeof R4510 === 'object' && R4510) {
    Object.assign(window.__L5R_TEST__, {
      DISADV_REALM_ENABLED, R4510, ADV_LIBRARY,
    });
  }
  // END REALM4510 realm-seam
  // PART I FEATURE 4.5.11 BEGIN fortune-seam
  // Guarded Object.assign AFTER the main object literal, never inline shorthand inside it: a bare
  // reference to an undeclared identifier there throws while CONSTRUCTING the seam, taking the
  // whole seam and all of init() with it. DISADV_LIBRARY is exported here because this entry is a
  // Disadvantage and its catalogue row (name, cat, cost) is the oracle its own checks read --
  // Feature 4.5.10 exported ADV_LIBRARY for the same reason, and the Disadvantage side was the
  // half still missing.
  if (typeof F4511 === 'object' && F4511) {
    Object.assign(window.__L5R_TEST__, {
      DISADV_FORTUNE_ENABLED, F4511, DISADV_LIBRARY,
    });
  }
  // END FORTUNE4511 fortune-seam
  // PART I FEATURE 4.5.12 BEGIN bishamon-seam
  // Guarded Object.assign AFTER the main object literal, for the reason 4.5.11's block above
  // gives. getWeaponDamageDice is already exported by the trunk, so this phase's checks read the
  // REAL damage maths rather than anything it owns -- the oracle rule in CLAUDE.md.
  if (typeof F4512 === 'object' && F4512) {
    Object.assign(window.__L5R_TEST__, {
      DISADV_BISHAMON_ENABLED, F4512,
    });
  }
  // END BISHAMON4512 bishamon-seam
  // BUGFIX MASTERYRANK BEGIN mastery-label-seam
  // Guarded Object.assign AFTER the main object literal, for the reason 4.5.11's and 4.5.12's
  // blocks above give: a bare reference to an undeclared identifier inside the literal throws
  // while CONSTRUCTING the seam, taking the whole seam and all of init() with it.
  //
  // getWeaponDamageDice is already exported by the trunk, so this fix's checks read the REAL
  // breakdown rather than anything it owns -- the oracle rule in CLAUDE.md. The three pure
  // helpers are exported as well so the threshold arithmetic can be checked directly, including
  // the supersede rule for explosion thresholds, which no shipped skill exercises today.
  if(typeof masteryRankLabelRewrite === 'function'){
    Object.assign(window.__L5R_TEST__, {
      MASTERY_RANK_LABEL_FIX_ENABLED,
      masteryRankLabelRewrite, masteryContributingRanks, masteryExplosionRanks, masteryRankPhrase,
    });
  }
  // END MASTERYRANK mastery-label-seam
  // BUGFIX NEGMOD BEGIN negmod-seam
  // Guarded Object.assign AFTER the main object literal, for the reason the blocks above give:
  // a bare reference to an undeclared identifier inside the literal throws while CONSTRUCTING
  // the seam, taking the whole seam and all of init() with it.
  //
  // Both helpers are pure, so the sign and wording rules can be checked directly -- but the
  // suite drives REAL rolls for the two rendered strings rather than trusting these, because a
  // helper that is correct and never reached would satisfy a check that only asked the helper.
  if(typeof rollTotalModNote === 'function'){
    Object.assign(window.__L5R_TEST__, {
      NEGATIVE_ROLL_MOD_DISPLAY_FIX_ENABLED, signedRollMod, rollTotalModNote,
    });
  }
  // END NEGMOD negmod-seam
  // BUGFIX SPELLSLOT BEGIN spell-slot-seam
  // Guarded post-literal assignment, as every seam block above, so removing the fragment can
  // never abort init().
  if(typeof SSA992 === 'object' && SSA992){
    Object.assign(window.__L5R_TEST__, {
      SPELL_SLOT_ACCOUNTING_FIX_ENABLED, SPELL_SLOT_REFUND_ENABLED, BONUS_PIP_GUARD_ENABLED,
      SSA992, ssaBonusPipTap,
    });
  }
  // END SPELLSLOT spell-slot-seam
  // PART K PHASE 11 BEGIN characters-seam
  // Guarded post-literal assignment, as every seam block above, so removing the fragment can
  // never abort init().
  if(typeof CL11 === 'object' && CL11){
    Object.assign(window.__L5R_TEST__, {
      CHARACTERS_LIST_ENABLED, CHARACTERS_AUTOSAVE_ENABLED, CHARACTERS_SHARE_ENABLED,
      CL11, initCharactersList,
    });
  }
  // END CHARLIST11 characters-seam
  // PART K PHASE 11.2 BEGIN wizard-seam
  // Guarded post-literal assignment, as every seam block above, so removing the fragment can
  // never abort init().
  if(typeof CW112 === 'object' && CW112){
    Object.assign(window.__L5R_TEST__, { CREATION_WIZARD_ENABLED, CW112 });
  }
  // END WIZARD112 wizard-seam
  // PART K PHASE 11.2.1 BEGIN wizard2-seam
  // Guarded post-literal assignment, as every seam block above, so removing the fragment can
  // never abort init().
  if(typeof CW1121 === 'object' && CW1121){
    Object.assign(window.__L5R_TEST__, { WIZARD_SKILLS_ADV_ENABLED, CW1121 });
  }
  // END WIZARD1121 wizard2-seam
  // PART K PHASE 11.2.2 BEGIN wizard3-seam
  // Guarded post-literal assignment, as every seam block above, so removing the fragment can
  // never abort init(). SPELL_LIBRARY (trunk) was not on the seam; the Spells step's checks
  // need it to name the spells they add.
  if(typeof CW1122 === 'object' && CW1122){
    Object.assign(window.__L5R_TEST__, { WIZARD_FREE_CHOICES_ENABLED, CW1122, SPELL_LIBRARY });
  }
  // END WIZARD1122 wizard3-seam
  // PART K PHASE 11.2.3 BEGIN wizard4-seam
  // Guarded post-literal assignment, as every seam block above, so removing the fragment can
  // never abort init().
  if(typeof CW1123 === 'object' && CW1123){
    Object.assign(window.__L5R_TEST__, { WIZARD_STARTING_SPELLS_ENABLED, CW1123 });
  }
  // END WIZARD1123 wizard4-seam
  // PART K PHASE 11.2.4 BEGIN wizard5-seam
  // Guarded post-literal assignment, as every seam block above, so removing the fragment can
  // never abort init().
  if(typeof CW1124 === 'object' && CW1124){
    Object.assign(window.__L5R_TEST__, { WIZARD_STARTING_SPELLS_ALL_ENABLED, CW1124 });
  }
  // END WIZARD1124 wizard5-seam
  // BUGFIX IMPORTFILTER BEGIN import-filter-seam
  // Guarded post-literal assignment, as every seam block above, so removing the fragment can
  // never abort init().
  if(typeof IMPORT_FILE_FILTER === 'object' && IMPORT_FILE_FILTER){
    Object.assign(window.__L5R_TEST__, { IMPORT_FILE_FILTER_FIX_ENABLED, IMPORT_FILE_FILTER });
  }
  // END IMPORTFILTER import-filter-seam
  // BUGFIX SCHOOLSKILLROWS BEGIN school-skill-rows-seam
  if (typeof SCHOOL_SKILL_ROWS === 'object' && SCHOOL_SKILL_ROWS) {
    Object.assign(window.__L5R_TEST__, { SCHOOL_SKILL_ROWS_FIX_ENABLED, SCHOOL_SKILL_ROWS,
      hasSchoolSkillOverlap, schoolConcreteSkillNames });
  }
  // END SCHOOLSKILLROWS school-skill-rows-seam
  // PART K PHASE 12 BEGIN modes-seam
  if (typeof MODES12 === 'object' && MODES12) {
    Object.assign(window.__L5R_TEST__, { MODES12_ENABLED, MODES12 });
  }
  // END MODES12 modes-seam
  // PART K PHASE 12.1 BEGIN modes-clan-school-seam
  if (typeof MODES121 === 'object' && MODES121) {
    Object.assign(window.__L5R_TEST__, { MODES121_ENABLED, MODES121 });
  }
  // END MODES121 modes-clan-school-seam
  // PART K PHASE 12.2 BEGIN modes-identity-seam
  if (typeof MODES122 === 'object' && MODES122) {
    Object.assign(window.__L5R_TEST__, { MODES122_ENABLED, MODES122 });
  }
  // END MODES122 modes-identity-seam
  // PART K PHASE 12.3 BEGIN modes-rings-traits-seam
  if (typeof MODES123 === 'object' && MODES123) {
    Object.assign(window.__L5R_TEST__, { MODES123_ENABLED, MODES123 });
  }
  // END MODES123 modes-rings-traits-seam
  // PART K PHASE 12.4 BEGIN modes-skills-seam
  if (typeof MODES124 === 'object' && MODES124) {
    Object.assign(window.__L5R_TEST__, { MODES124_ENABLED, MODES124 });
  }
  // END MODES124 modes-skills-seam
  // PART K PHASE 12.6 BEGIN modes-techniques-seam
  if (typeof MODES126 === 'object' && MODES126) {
    Object.assign(window.__L5R_TEST__, { MODES126_ENABLED, MODES126 });
  }
  // END MODES126 modes-techniques-seam
  // PART K PHASE 12.5 BEGIN modes-advantages-seam
  if (typeof MODES125 === 'object' && MODES125) {
    Object.assign(window.__L5R_TEST__, { MODES125_ENABLED, MODES125 });
  }
  // END MODES125 modes-advantages-seam
  // BUGFIX DEPTYPE BEGIN dependant-typing-seam
  if(typeof DEPTYPE === 'object' && DEPTYPE){
    Object.assign(window.__L5R_TEST__, { DEPENDANT_TYPING_ENABLED, DEPTYPE });
  }
  // END DEPTYPE dependant-typing-seam
  // PART K PHASE 12.7 BEGIN modes-combat-seam
  if (typeof MODES127 === 'object' && MODES127) {
    Object.assign(window.__L5R_TEST__, { MODES127_ENABLED, MODES127 });
  }
  // END MODES127 modes-combat-seam
  // PART K PHASE 12.8 BEGIN modes-toolbar-seam
  if (typeof MODES128 === 'object' && MODES128) {
    Object.assign(window.__L5R_TEST__, { MODES128_ENABLED, MODES128 });
  }
  // END MODES128 modes-toolbar-seam
  // PART J PHASE 7 BEGIN save-format-seam
  if (typeof VersionManager === 'object' && VersionManager) {
    Object.assign(window.__L5R_TEST__, { SAVE_FORMAT_ENABLED, VersionManager });
  }
  // END VERSION7 save-format-seam
  // PART I PHASE 4.8 BEGIN ancestors-seam
  if (typeof ANC48 === 'object' && ANC48) {
    Object.assign(window.__L5R_TEST__, { ANCESTORS_ENABLED, ANC48 });
  }
  // END ANCESTORS48 ancestors-seam
  // PART I PHASE 4.6 BEGIN alternate-paths-seam
  if (typeof AP46 === 'object' && AP46) {
    Object.assign(window.__L5R_TEST__, { ALTERNATE_PATHS_ENABLED, AP46,
      effectiveSchoolRankForElement, effectiveSchoolRankForSpell });
  }
  // END PATHS46 alternate-paths-seam
  // BUGFIX TECHNAMES BEGIN technique-names-seam
  if (typeof TECHNAMES === 'object' && TECHNAMES) {
    Object.assign(window.__L5R_TEST__, { TECHNAMES_ENABLED, TECHNAMES });
  }
  // END TECHNAMES technique-names-seam
  // PART G PHASE 6 BEGIN technique-text-seam
  if (typeof TECHTEXT6 === 'object' && TECHTEXT6) {
    Object.assign(window.__L5R_TEST__, { TECHTEXT6_ENABLED, TECHTEXT6 });
  }
  // END TECHTEXT6 technique-text-seam
  // PART I FEATURE 4.5.25 BEGIN clan-prices-seam
  if (typeof CP4525 === 'object' && CP4525) {
    Object.assign(window.__L5R_TEST__, { ADV_CLAN_PRICES_ENABLED, CP4525 });
  }
  // END CP4525 clan-prices-seam
  // BUGFIX RANKZERO BEGIN rank-zero-seam
  if (typeof RANKZERO === 'object' && RANKZERO) {
    Object.assign(window.__L5R_TEST__, { RANKZERO_ENABLED, RANKZERO });
  }
  // END RANKZERO rank-zero-seam
  // PART I FEATURE 4.5.26 BEGIN dice-entries-seam
  if (typeof DICE4526 === 'object' && DICE4526) {
    Object.assign(window.__L5R_TEST__, { DICE_ENTRIES_ENABLED, DICE4526 });
  }
  // END DICE4526 dice-entries-seam
  // PART I PHASE 4.7 BEGIN advanced-schools-seam
  if (typeof AS47 === 'object' && AS47) {
    Object.assign(window.__L5R_TEST__, { ADVANCED_SCHOOLS_ENABLED, ADVANCED_SCHOOL_LIBRARY, AS47,
      addAdvancedSchoolToCharacter, addSchoolToCharacter, computeCappedActiveRank, refreshMultipleSchoolsUI, characterCasterLock });
  }
  // END AS47 advanced-schools-seam
  // PART I PHASE 4.7.1 BEGIN supplemental-advanced-schools-seam
  if (typeof SUP47 === 'object' && SUP47) {
    Object.assign(window.__L5R_TEST__, { SUP47, SUPPLEMENTAL_ADVANCED_SCHOOLS_ENABLED, SUPPLEMENTAL_ADVANCED_SCHOOL_DATA });
  }
  // END SUP47 supplemental-advanced-schools-seam
  // PART I PHASE 4.7.2 BEGIN missing-basic-schools-seam
  if (typeof BASIC47 === 'object' && BASIC47) {
    Object.assign(window.__L5R_TEST__, { BASIC47, MISSING_BASIC_SCHOOLS_ENABLED, MISSING_BASIC_SCHOOL_DATA });
  }
  // END BASIC47 missing-basic-schools-seam
  // BUGFIX PG47 BEGIN minor-defender-paragon-seam
  if (typeof PG47 === 'object' && PG47) {
    Object.assign(window.__L5R_TEST__, { PG47, PARAGON_GATE_ENABLED });
  }
  // END PG47 minor-defender-paragon-seam
  // PART I FEATURE 4.5.27 BEGIN situational-entries-seam
  if (typeof SIT4527 === 'object' && SIT4527) {
    Object.assign(window.__L5R_TEST__, { SITUATIONAL_ENTRIES_ENABLED, SIT4527 });
  }
  // END SIT4527 situational-entries-seam
  // PART I FEATURE 4.5.28 BEGIN situational-buttons-seam
  if (typeof SIT4528 === 'object' && SIT4528) {
    Object.assign(window.__L5R_TEST__, { SITUATIONAL_BUTTONS_ENABLED, SIT4528 });
  }
  // END SIT4528 situational-buttons-seam
  // PART I FEATURE 4.5.29 BEGIN wound-entries-seam
  if (typeof WND4529 === 'object' && WND4529) {
    Object.assign(window.__L5R_TEST__, { WOUND_ENTRIES_ENABLED, WND4529 });
  }
  // END WND4529 wound-entries-seam
  // PART I FEATURE 4.5.30 BEGIN automatic-entries-seam
  if (typeof AUTO4530 === 'object' && AUTO4530) {
    Object.assign(window.__L5R_TEST__, { AUTOMATIC_ENTRIES_ENABLED, AUTO4530 });
  }
  // END AUTO4530 automatic-entries-seam
  // PART I FEATURE 4.5.31 BEGIN checks-conditions-seam
  if (typeof CHK4531 === 'object' && CHK4531) {
    Object.assign(window.__L5R_TEST__, { CHECKS_CONDITIONS_ENABLED, CHK4531 });
  }
  // END CHK4531 checks-conditions-seam
  // PART I FEATURE 4.5.32 BEGIN damage-sessions-xp-seam
  if (typeof DSX4532 === 'object' && DSX4532) {
    Object.assign(window.__L5R_TEST__, { DAMAGE_SESSIONS_XP_ENABLED, DSX4532 });
  }
  // END DSX4532 damage-sessions-xp-seam
  // PART K PHASE 14 BEGIN search-seam
  if (typeof SEARCH14 === 'object' && SEARCH14) {
    Object.assign(window.__L5R_TEST__, { SEARCH_ENABLED, SEARCH14, KATA_LIBRARY, FAMILY_LIBRARY, MINOR_CLAN_LIBRARY,
      SCHOOL_LIBRARY, MINOR_CLAN_SCHOOL_LIBRARY });
  }
  if (typeof SEARCHPAGE14 === 'object' && SEARCHPAGE14) {
    Object.assign(window.__L5R_TEST__, { SEARCH_PAGE_ENABLED, SEARCHPAGE14 });
  }
  // END SEARCH14 search-seam
  // PART I FEATURE 4.5.33 BEGIN void-initiative-entries-seam
  if (typeof VI4533 === 'object' && VI4533) {
    Object.assign(window.__L5R_TEST__, { VOID_INITIATIVE_ENTRIES_ENABLED, VI4533 });
    // For Touch of the Void's check: two spends in one go, as an Ancestor's price and a Void tick on one roll make.
    if (typeof consumeVoidPoint === 'function') window.__L5R_TEST__.consumeVoidPoint = consumeVoidPoint;
  }
  // END VI4533 void-initiative-entries-seam
  // PART I FEATURE 4.5.34 BEGIN blind-armor-note-seam
  if (typeof BL4534 === 'object' && BL4534) {
    Object.assign(window.__L5R_TEST__, { BLIND_ARMOR_NOTE_ENABLED, BL4534 });
  }
  // END BL4534 blind-armor-note-seam
  // PART I FEATURE 4.5.35 BEGIN initiative-score-seam
  if (typeof IS4535 === 'object' && IS4535) {
    Object.assign(window.__L5R_TEST__, { INITIATIVE_SCORE_ENABLED, IS4535, IS4535UI });
  }
  // END IS4535 initiative-score-seam
  // PART K PHASE 11.3 BEGIN app-bar-seam
  if (typeof AB113 === 'object' && AB113) {
    Object.assign(window.__L5R_TEST__, { APP_NAV_ENABLED, AB113 });
  }
  if (typeof APPBAR113 === 'object' && APPBAR113) {
    Object.assign(window.__L5R_TEST__, { APP_BAR_ENABLED, APP_BAR_POSITION, APPBAR113 });
  }
  // END AB113 app-bar-seam
  // PART K PHASE 14.1 BEGIN search-facets-seam
  if (typeof FACETS141 === 'object' && FACETS141) {
    Object.assign(window.__L5R_TEST__, { SEARCH_FACETS_ENABLED, FACETS141 });
  }
  if (typeof FACETPAGE141 === 'object' && FACETPAGE141) {
    Object.assign(window.__L5R_TEST__, { SEARCH_FACET_PAGE_ENABLED, FACETPAGE141 });
  }
  // END FACETS141 search-facets-seam
  // BUGFIX PRINTRINGS BEGIN printed-ring-layers-seam
  if(typeof PRINTRINGS !== 'undefined') Object.assign(window.__L5R_TEST__, {PRINTRINGS, PRINTED_RING_LAYERS_ENABLED});
  // END PRINTRINGS printed-ring-layers-seam
  // PART K PHASE 11.1 BEGIN export-pdf-seam
  if(typeof PDF111 !== 'undefined') Object.assign(window.__L5R_TEST__, {PDF111, EXPORT_PDF_ENABLED});
  // END PDF111 export-pdf-seam
  // BUGFIX SKILLTRAITS BEGIN skill-traits-seam
  if(typeof SKILL_TRAITS_FIX_ENABLED !== 'undefined'){
    Object.assign(window.__L5R_TEST__, {SKILL_TRAITS_FIX_ENABLED, SKILL_TRAITS, SKILL_TRAITS_UI,
      makeSkillRow, showSkillInfoModal});
  }
  // END SKILLTRAITS skill-traits-seam
  // PART K PHASE 14.2 BEGIN search-references-seam
  if(typeof SEARCHREF142 !== 'undefined') Object.assign(window.__L5R_TEST__, {SEARCHREF142, SEARCH_REFERENCES_ENABLED});
  // END SEARCHREF142 search-references-seam
  // BUGFIX SEARCHFOCUS BEGIN search-focus-seam
  if(typeof SEARCHFOCUS !== 'undefined') Object.assign(window.__L5R_TEST__, {SEARCHFOCUS, SEARCH_FOCUS_FIX_ENABLED});
  // END SEARCHFOCUS search-focus-seam
  // BUGFIX PRINTWEAPONS BEGIN printed-weapon-text-seam
  if(typeof PRINTWEAPONS !== 'undefined') Object.assign(window.__L5R_TEST__, {PRINTWEAPONS, PRINTED_WEAPON_TEXT_ENABLED});
  // END PRINTWEAPONS printed-weapon-text-seam
  // PART K PHASE 14.3.1 BEGIN search-references-143-seam
  if(typeof SEARCHREF143 !== 'undefined') Object.assign(window.__L5R_TEST__, {SEARCHREF143, SEARCH_REFERENCES_143_ENABLED});
  // END SEARCHREF143 search-references-143-seam
  // BUGFIX SEARCHSPEED BEGIN search-speed-seam
  if(typeof SEARCHSPEED !== 'undefined') Object.assign(window.__L5R_TEST__, {SEARCHSPEED, SEARCH_SPEED_FIX_ENABLED});
  // END SEARCHSPEED search-speed-seam
  // BUGFIX PRINTCOPIES BEGIN print-copies-seam
  if(typeof PRINTCOPIES !== 'undefined') Object.assign(window.__L5R_TEST__, {PRINTCOPIES, PRINT_COPIES_FIX_ENABLED});
  // END PRINTCOPIES print-copies-seam
  // BUGFIX SCREENFOCUS BEGIN screen-focus-seam
  if(typeof SCREENFOCUS !== 'undefined') Object.assign(window.__L5R_TEST__, {SCREENFOCUS, SCREEN_FOCUS_FIX_ENABLED});
  // END SCREENFOCUS screen-focus-seam
  // BUGFIX WEAPONCOLS BEGIN printed-weapon-columns-seam
  if(typeof PRINTWEAPONCOLS !== 'undefined') Object.assign(window.__L5R_TEST__, {PRINTWEAPONCOLS, PRINTED_WEAPON_COLUMNS_ENABLED});
  // END WEAPONCOLS printed-weapon-columns-seam
  // BUGFIX SKILLSEQUIP BEGIN printed-skills-equipment-seam
  if(typeof PRINTSKILLSEQUIP !== 'undefined') Object.assign(window.__L5R_TEST__, {PRINTSKILLSEQUIP, PRINTED_SKILLS_EQUIPMENT_ENABLED});
  // END SKILLSEQUIP printed-skills-equipment-seam
  // PART K PHASE 14.3.2 BEGIN search-references-1432-seam
  if(typeof SCHOOLREF1432 !== 'undefined') Object.assign(window.__L5R_TEST__, {SCHOOLREF1432, SEARCH_REFERENCES_1432_ENABLED});
  // END SCHOOLREF1432 search-references-1432-seam
  // PART H PHASE 9.1 BEGIN school-flavour-seam
  if(typeof SCHOOLLORE9 !== 'undefined') Object.assign(window.__L5R_TEST__, {SCHOOLLORE9, SCHOOL_FLAVOUR_ENABLED});
  // END SCHOOLLORE9 school-flavour-seam
  // BUGFIX SPELLNAMES BEGIN spell-names-seam
  if(typeof SPELLNAMES !== 'undefined') Object.assign(window.__L5R_TEST__, {SPELLNAMES, SPELL_NAMES_FIX_ENABLED, hasSpellScroll});
  // END SPELLNAMES spell-names-seam
  // BUGFIX GIFTIH BEGIN gift-ih-seam
  if(typeof GIFTIH !== 'undefined') Object.assign(window.__L5R_TEST__, {GIFTIH,
    GIFT_IH_FIX_ENABLED: typeof GIFT_IH_FIX_ENABLED !== 'undefined' ? GIFT_IH_FIX_ENABLED : undefined});
  // END GIFTIH gift-ih-seam
  // PART I PHASE 4.5.36 BEGIN weakness-hotei-seam
  if(typeof WEAK4536 !== 'undefined') Object.assign(window.__L5R_TEST__, {WEAK4536, HOTEI4536,
    WEAKNESS_HOTEI_ENABLED: typeof WEAKNESS_HOTEI_ENABLED !== 'undefined' ? WEAKNESS_HOTEI_ENABLED : undefined});
  // END WEAK4536 weakness-hotei-seam
  // PART K PHASE 13 BEGIN library-seam
  if (typeof LIB13 === 'object' && LIB13) Object.assign(window.__L5R_TEST__, { LIBRARY_ENABLED, LIB13 });
  if (typeof LIBPAGE13 === 'object' && LIBPAGE13) Object.assign(window.__L5R_TEST__, { LIBRARY_PAGE_ENABLED, LIBPAGE13 });
  // END LIB13 library-seam
  // BUGFIX CFSSYNC BEGIN cfssync-seam
  if(typeof CFSSYNC !== 'undefined') Object.assign(window.__L5R_TEST__, {CFSSYNC,
    CFS_SYNC_ENABLED: typeof CFS_SYNC_ENABLED !== 'undefined' ? CFS_SYNC_ENABLED : undefined,
    CFS_APPLY_GUARD_ENABLED: typeof CFS_APPLY_GUARD_ENABLED !== 'undefined' ? CFS_APPLY_GUARD_ENABLED : undefined});
  // END CFSSYNC cfssync-seam
  // PART I PHASE 4.5.37 BEGIN supplement-seam
  if(typeof SUPP4537 === 'object' && SUPP4537) Object.assign(window.__L5R_TEST__, {SUPP4537, SUPPLEMENT_ENTRIES_ENABLED,
    SUPPLEMENT_ADVANTAGES, SUPPLEMENT_DISADVANTAGES, SUPPLEMENT_REFERENCE_ENTRIES});
  // END SUPP4537 supplement-seam
  // PART I PHASE 4.5.38 BEGIN supplement-choices-seam
  if(typeof SUPP4538 === 'object' && SUPP4538) Object.assign(window.__L5R_TEST__, {SUPP4538, SUPPLEMENT_CHOICES_ENABLED});
  // END SUPP4538 supplement-choices-seam
  // PART I PHASE 4.5.39 BEGIN skill-pickers-seam
  if(typeof SUPP4539 === 'object' && SUPP4539) Object.assign(window.__L5R_TEST__, {SUPP4539, SUPPLEMENT_SKILL_PICKERS_ENABLED});
  // END SUPP4539 skill-pickers-seam
  // PART I PHASE 4.5.40 BEGIN identity-outfit-seam
  if(typeof SUPP4540 === 'object' && SUPP4540) Object.assign(window.__L5R_TEST__, {SUPP4540, SUPPLEMENT_IDENTITY_OUTFIT_ENABLED});
  // END SUPP4540 identity-outfit-seam
  // PART I PHASE 4.5.41 BEGIN shifting-enemy-seam
  if(typeof SUPP4541 === 'object' && SUPP4541) Object.assign(window.__L5R_TEST__, {SUPP4541, SUPPLEMENT_SHIFTING_ENEMY_ENABLED});
  // END SUPP4541 shifting-enemy-seam
  // PART I PHASE 4.5.42 BEGIN printed-heirlooms-seam
  if(typeof INH4542 === 'object' && INH4542) Object.assign(window.__L5R_TEST__, {INH4542, INHERITANCE_PRINTED_HEIRLOOMS_ENABLED});
  // END INH4542 printed-heirlooms-seam
  // BUGFIX CFSCANCEL BEGIN cfscancel-seam
  if(typeof CFSCANCEL === 'object' && CFSCANCEL) Object.assign(window.__L5R_TEST__, {CFSCANCEL, CFS_CANCEL_ENABLED});
  // END CFSCANCEL cfscancel-seam
  // BUGFIX YOMIANC BEGIN yomianc-seam
  if(typeof YOMIANC === 'object' && YOMIANC) Object.assign(window.__L5R_TEST__, {YOMIANC, YOMI_ANCESTOR_ENABLED});
  // END YOMIANC yomianc-seam
  // BUGFIX RPTOP BEGIN rptop-seam
  if(typeof RPTOP === 'object' && RPTOP) Object.assign(window.__L5R_TEST__, {RPTOP, ROLL_PREVIEW_TOP_ENABLED});
  // END RPTOP rptop-seam
  // BUGFIX INITDICE BEGIN initdice-seam
  if(typeof INITDICE === 'object' && INITDICE) Object.assign(window.__L5R_TEST__, {INITDICE, TYPED_INITIATIVE_DICE_ENABLED});
  // END INITDICE initdice-seam
  // BUGFIX VOIDWHY BEGIN voidwhy-seam
  if(typeof VOIDWHY === 'object' && VOIDWHY) Object.assign(window.__L5R_TEST__, {VOIDWHY, VOID_REASONS_ENABLED});
  // END VOIDWHY voidwhy-seam
  // BUGFIX RP7 BEGIN social-seam
  if(typeof RP7 === 'object' && RP7) Object.assign(window.__L5R_TEST__, {RP7, RP7Logic, SOCIAL_RANK_POINTS_ENABLED});
  // END RP7 social-seam
  // BUGFIX TA7 BEGIN taint-seam
  if(typeof TA7 === 'object' && TA7) Object.assign(window.__L5R_TEST__, {TA7, TA7Logic, TAINT_POINTS_ENABLED});
  // END TA7 taint-seam
  // BUGFIX SC7 BEGIN scion-seam
  if(typeof SC7 === 'object' && SC7) Object.assign(window.__L5R_TEST__, {SC7, SC7Logic, IMPERIAL_SCION_STATUS_ENABLED});
  // END SC7 scion-seam
  // BUGFIX HR7 BEGIN honour-seam
  if(typeof HR7 === 'object' && HR7) Object.assign(window.__L5R_TEST__, {HR7, HR7Logic, HONOUR_RESISTANCE_ENABLED});
  // END HR7 honour-seam
  // BUGFIX PX7 BEGIN pdf-seam
  if(typeof PX7 === 'object' && PX7) Object.assign(window.__L5R_TEST__, {PX7, PX7Logic, PX7Writer, PX7Dependencies, TEMPLATE_PDF_ENABLED});
  // END PX7 pdf-seam
  // BUGFIX WM7 BEGIN wound-seam
  if(typeof WM7 === 'object' && WM7) Object.assign(window.__L5R_TEST__, {WM7, WM7Logic, CAMPAIGN_WOUNDS_ENABLED});
  // END WM7 wound-seam
  // BUGFIX WP7 BEGIN preview-seam
  if(typeof WP7 === 'object') Object.assign(window.__L5R_TEST__, {WP7,WP7Logic,WOUND_SETTINGS_PREVIEW_ENABLED});
  // END WP7 preview-seam
  // BUGFIX VR7 BEGIN void-raise-seam
  if(typeof VR7 === 'object') Object.assign(window.__L5R_TEST__, {VR7, VR7Logic, VOID_RAISE_INITIATIVE_ENABLED});
  // END VR7 void-raise-seam
  // BUGFIX HT7 BEGIN hotei-seam
  if(typeof HT7 === 'object') Object.assign(window.__L5R_TEST__, {HT7, HT7Logic, HOTEI_AUTOMATIC_ENABLED});
  // END HT7 hotei-seam
  // BUGFIX SL7 BEGIN skill-list-seam
  if(typeof SL7 === 'object') Object.assign(window.__L5R_TEST__, {SL7, SL7Logic, SKILL_LIST_HIDES_HELD_ENABLED});
  // END SL7 skill-list-seam
  // BUGFIX GI7 BEGIN gender-seam
  if(typeof GI7 === 'object') Object.assign(window.__L5R_TEST__, {GI7, GI7Ui, GI7Logic, GENDER_IDENTITY_ENABLED});
  // END GI7 gender-seam
  // BUGFIX AP7 BEGIN pointer-seam
  if(typeof AP7 === 'object') Object.assign(window.__L5R_TEST__, {AP7, AP7Logic, SCHOOL_POINTER_ENABLED});
  // END AP7 pointer-seam
  // BUGFIX WR7 BEGIN remove-seam
  if(typeof WR7 === 'object') Object.assign(window.__L5R_TEST__, {WR7, WR7Logic, WIZARD_SKILL_REMOVE_ENABLED});
  // END WR7 remove-seam
  // BUGFIX JR7 BEGIN jurojin-seam
  if(typeof JR7 === 'object') Object.assign(window.__L5R_TEST__, {JR7, JR7Logic, JUROJIN_REMINDER_ENABLED});
  // END JR7 jurojin-seam
  // BUGFIX AG7 BEGIN gifts-seam
  if(typeof AG7 === 'object') Object.assign(window.__L5R_TEST__, {AG7, AG7Ui, AG7Logic, ANCESTOR_GIFTS_ENABLED});
  // END AG7 gifts-seam
  // BUGFIX GP7 BEGIN list-gender-seam
  if(typeof GP7 === 'object') Object.assign(window.__L5R_TEST__, {GP7, SCHOOL_LIST_GENDER_ENABLED});
  // END GP7 list-gender-seam
  // BUGFIX GR7 BEGIN gift-refund-seam
  if(typeof GR7 === 'object') Object.assign(window.__L5R_TEST__, {GR7, GIFT_CANCEL_REFUND_ENABLED});
  // END GR7 gift-refund-seam
  // BUGFIX SR7 BEGIN set-rules-seam
  if(typeof SR7 === 'object') Object.assign(window.__L5R_TEST__, {SR7, SR7Logic, SET_RULES_ENABLED});
  // END SR7 set-rules-seam
  // BUGFIX SH7 BEGIN station-seam
  if(typeof SH7 === 'object') Object.assign(window.__L5R_TEST__, {SH7, STATION_REFERENCE_ENABLED});
  // END SH7 station-seam
  // BUGFIX BK7 BEGIN blackmail-seam
  if(typeof BK7 === 'object') Object.assign(window.__L5R_TEST__, {BK7, BK7Logic, INSTIGATOR_BLACKMAIL_ENABLED});
  // END BK7 blackmail-seam
  // BUGFIX LM7 BEGIN moon-seam
  if(typeof LM7 === 'object') Object.assign(window.__L5R_TEST__, {LM7, LM7Logic, MOON_CURSE_ENABLED});
  // END LM7 moon-seam
  // BUGFIX RC7 BEGIN cap-seam
  if(typeof RC7 === 'object') Object.assign(window.__L5R_TEST__, {RC7, RC7Logic, CREATION_CAP_ENABLED});
  // END RC7 cap-seam
  // BUGFIX EQ7 BEGIN quiver-seam
  if(typeof EQ7 === 'object') Object.assign(window.__L5R_TEST__, {EQ7, EQ7Logic, EMPTY_QUIVER_ENABLED});
  // END EQ7 quiver-seam
  // BUGFIX SS7 BEGIN scrolls-seam
  if(typeof SS7 === 'object') Object.assign(window.__L5R_TEST__, {SS7, SS7Logic, STARTING_SCROLLS_ENABLED});
  // END SS7 scrolls-seam
  // BUGFIX RF7 BEGIN refund-seam
  if(typeof RF7 === 'object') Object.assign(window.__L5R_TEST__, {RF7, RF7Logic, PREVIEW_REFUND_ENABLED});
  // END RF7 refund-seam
  // PART J PHASE 7.1 BEGIN audit-seam
  if(typeof AL71 === 'object') Object.assign(window.__L5R_TEST__, {AL71, AL71Logic, AUDIT_LOG_ENABLED});
  // END AUDIT71 audit-seam
  // BUGFIX QC7 BEGIN quiver-cancel-seam
  if(typeof QC7 === 'object') Object.assign(window.__L5R_TEST__, {QC7, QC7Logic, EMPTY_QUIVER_CANCEL_ENABLED});
  // END QC7 quiver-cancel-seam
  // BUGFIX MR7 BEGIN moon-label-seam
  if(typeof MR7 === 'object') Object.assign(window.__L5R_TEST__, {MR7, MR7Logic, MOON_RESIST_LABEL_ENABLED});
  // END MR7 moon-label-seam
  // BUGFIX XW8 BEGIN overspend-warns-seam
  if(typeof XW8 === 'object') Object.assign(window.__L5R_TEST__, {XW8, XW8Logic, WIZARD_OVERSPEND_WARNS_ENABLED});
  // END XW8 overspend-warns-seam
  // BUGFIX AU8 BEGIN undone-change-seam
  if(typeof AU8 === 'object') Object.assign(window.__L5R_TEST__, {AU8, AU8Logic, UNDONE_CHANGE_CLEAN_ENABLED});
  // END AU8 undone-change-seam
  // BUGFIX OL8 BEGIN one-line-seam
  if(typeof OL8 === 'object') Object.assign(window.__L5R_TEST__, {OL8, OVERSPEND_ONE_LINE_ENABLED});
  // END OL8 one-line-seam
  // PART K PHASE 11.2.5 BEGIN school-choices-seam
  if(typeof SC8 === 'object') Object.assign(window.__L5R_TEST__, {SC8, SC8Logic, SCHOOL_CHOICES_ENABLED});
  // END SC8 school-choices-seam
  // BUGFIX OC8 BEGIN older-choice-seam
  if(typeof OC8 === 'object') Object.assign(window.__L5R_TEST__, {OC8});
  // END OC8 older-choice-seam
  // PART K PHASE 11.2.6 BEGIN rank-spells-seam
  if(typeof RS8 === 'object') Object.assign(window.__L5R_TEST__, {RS8, RS8Rules, RANK_SPELL_CHOICES_ENABLED});
  // END RS8 rank-spells-seam
  // BUGFIX FC8 BEGIN free-choice-seam
  if(typeof FC8 === 'object') Object.assign(window.__L5R_TEST__, {FC8, FC8Logic, FREE_CHOICE_OPEN_ONLY_ENABLED});
  // END FC8 free-choice-seam
  // BUGFIX CE7 BEGIN editing-seam
  if(typeof CE7 === 'object') Object.assign(window.__L5R_TEST__, {CE7,CE7Logic,CHARACTERISTIC_EDITING_ENABLED});
  // END CE7 editing-seam
  // BUGFIX CP7 BEGIN compact-seam
  if(typeof CP7 === 'object' && CP7) Object.assign(window.__L5R_TEST__, {CP7, CP7Logic, COMPACT_POINTS_ENABLED});
  // END CP7 compact-seam
  // BUGFIX PF7 BEGIN fit-seam
  if(typeof PF7Writer === 'object' && PF7Writer) Object.assign(window.__L5R_TEST__, {PF7Logic, PF7Writer, PDF_LAYOUT_REFINEMENTS_ENABLED});
  // END PF7 fit-seam
  // BUGFIX PDA7 BEGIN appendix-seam
  if(typeof PDA7 === 'object' && PDA7) Object.assign(window.__L5R_TEST__, {PDA7, PDA7Logic});
  // END PDA7 appendix-seam
  // BUGFIX PS7 BEGIN save-seam
  if(typeof PS7 === 'object' && PS7) Object.assign(window.__L5R_TEST__, {PS7, PS7Logic});
  // END PS7 save-seam
  // PART H PHASE 15.1.1 BEGIN review-reminder-seam
  if(typeof RR15 === 'object' && RR15) Object.assign(window.__L5R_TEST__, {RR15, RR15Logic, REVIEW_ONE_REMINDER_ENABLED});
  // END RR15 review-reminder-seam
  // PART H PHASE 15.1.2 BEGIN floating-strip-seam
  if(typeof FC15 === 'object' && FC15) Object.assign(window.__L5R_TEST__, {FC15, FLOATING_STRIP_ENABLED});
  // END FC15 floating-strip-seam
  // PART H PHASE 15.1.3 BEGIN compact-skills-seam
  if(typeof CS15 === 'object' && CS15) Object.assign(window.__L5R_TEST__, {CS15, COMPACT_SKILL_CARDS_ENABLED});
  // END CS15 compact-skills-seam
  // PART H PHASE 15.1.4 BEGIN info-pattern-seam
  if(typeof IP15 === 'object' && IP15) Object.assign(window.__L5R_TEST__, {IP15, ONE_INFO_PATTERN_ENABLED});
  // END IP15 info-pattern-seam
  // PART H PHASE 15.1.15 BEGIN court-badges-seam
  if(typeof CB15 === 'object' && CB15) Object.assign(window.__L5R_TEST__, {CB15, COURT_BADGES_ENABLED});
  // END CB15 court-badges-seam
  // PART H PHASE 15.1.16 BEGIN picker-bottom-info-seam
  if(typeof BI15 === 'object' && BI15) Object.assign(window.__L5R_TEST__, {BI15, PICKER_BOTTOM_INFO_REMOVED_ENABLED});
  // END BI15 picker-bottom-info-seam
  // PART H PHASE 15.1.3.1 BEGIN skill-masteries-seam
  if(typeof SM15 === 'object' && SM15) Object.assign(window.__L5R_TEST__, {SM15, SKILL_MASTERIES_ENABLED});
  // END SM15 skill-masteries-seam
  // PART H PHASE 15.1.5 BEGIN limb-picker-seam
  if(typeof LP15 === 'object' && LP15) Object.assign(window.__L5R_TEST__, {LP15, LIMB_PICKER_ENABLED});
  // END LP15 limb-picker-seam
  // PART H PHASE 15.1.6 BEGIN grant-actions-seam
  if(typeof GA15 === 'object' && GA15) Object.assign(window.__L5R_TEST__, {GA15, GRANT_ACTIONS_ENABLED});
  // END GA15 grant-actions-seam
  // PART H PHASE 15.1.7 BEGIN moon-row-seam
  if(typeof MR15 === 'object' && MR15) Object.assign(window.__L5R_TEST__, {MR15, MOON_ROW_ENABLED});
  // END MR15 moon-row-seam
  // PART H PHASE 15.1.11 BEGIN text-edges-seam
  if(typeof TE15 === 'object' && TE15) Object.assign(window.__L5R_TEST__, {TE15, TEXT_EDGES_ENABLED});
  // END TE15 text-edges-seam
  // PART H PHASE 15.1.4.1 BEGIN inline-rules-seam
  if(typeof IR15 === 'object' && IR15) Object.assign(window.__L5R_TEST__, {IR15, INLINE_RULES_ENABLED});
  // END IR15 inline-rules-seam
  // PART H PHASE 15.1.21 BEGIN spell-review-layout-seam
  if(typeof SR15 === 'object' && SR15) Object.assign(window.__L5R_TEST__, {SR15, SPELL_REVIEW_LAYOUT_ENABLED});
  // END SR15 spell-review-layout-seam
  // PART H PHASE 15.1.22 BEGIN spell-name-line-seam
  if(typeof SN15 === 'object' && SN15) Object.assign(window.__L5R_TEST__, {SN15, SPELL_NAME_LINE_ENABLED});
  // END SN15 spell-name-line-seam
  // PART H PHASE 15.1.23 BEGIN spell-remove-corner-seam
  if(typeof SX15 === 'object' && SX15) Object.assign(window.__L5R_TEST__, {SX15, SPELL_REMOVE_CORNER_ENABLED});
  // END SX15 spell-remove-corner-seam
  // PART H PHASE 15.1.24 BEGIN phone-text-entry-seam
  if(typeof TX15 === 'object' && TX15) Object.assign(window.__L5R_TEST__, {TX15, PHONE_TEXT_ENTRY_ENABLED});
  // END TX15 phone-text-entry-seam
  // PART H PHASE 15.1.25 BEGIN cross-page-focus-seam
  if(typeof CP15 === 'object' && CP15) Object.assign(window.__L5R_TEST__, {CP15, CROSS_PAGE_FOCUS_ENABLED});
  // END CP15 cross-page-focus-seam
  // PART H PHASE 15.1.26 BEGIN keyboard-page-ring-seam
  if(typeof KR15 === 'object' && KR15) Object.assign(window.__L5R_TEST__, {KR15, KEYBOARD_PAGE_RING_ENABLED});
  // END KR15 keyboard-page-ring-seam
  // PART H PHASE 15.1.27 BEGIN splash-fill-seam
  if(typeof window.SF15 === 'object' && window.SF15) Object.assign(window.__L5R_TEST__, {SF15: window.SF15});
  // END SF15 splash-fill-seam
  // PART H PHASE 15.1.28 BEGIN yogo-given-spells-seam
  if(typeof YG15 === 'object' && YG15) Object.assign(window.__L5R_TEST__, {YG15, YOGO_GIVEN_SPELLS_ENABLED});
  // END YG15 yogo-given-spells-seam
  // PART H PHASE 15.1.29 BEGIN given-spells-on-opening-seam
  if(typeof GS15 === 'object' && GS15) Object.assign(window.__L5R_TEST__, {GS15, GIVEN_SPELLS_ON_OPENING_ENABLED});
  // END GS15 given-spells-on-opening-seam
  // PART H PHASE 15.1.30 BEGIN automatic-entry-controls-seam
  if(typeof AX15 === 'object' && AX15) Object.assign(window.__L5R_TEST__, {AX15, AUTOMATIC_ENTRY_CONTROLS_ENABLED});
  // END AX15 automatic-entry-controls-seam
  // PART H PHASE 15.1.31 BEGIN quick-tap-undo-seam
  if(typeof QT15 === 'object' && QT15) Object.assign(window.__L5R_TEST__, {QT15, QUICK_TAP_UNDO_ENABLED});
  // END QT15 quick-tap-undo-seam
  // PART H PHASE 15.1.33 BEGIN void-spend-undo-seam
  if(typeof VU15 === 'object' && VU15) Object.assign(window.__L5R_TEST__, {VU15, VOID_SPEND_UNDO_ENABLED});
  // END VU15 void-spend-undo-seam
  // PART H PHASE 15.1.34 BEGIN skill-trait-choice-seam
  if(typeof TC15 === 'object' && TC15) Object.assign(window.__L5R_TEST__, {TC15, SKILL_TRAIT_CHOICE_ENABLED});
  // END TC15 skill-trait-choice-seam
  // PART H PHASE 15.1.35 BEGIN damage-row-fit-seam
  if(typeof DR15 === 'object' && DR15) Object.assign(window.__L5R_TEST__, {DR15, DAMAGE_ROW_FIT_ENABLED});
  // END DR15 damage-row-fit-seam
  // PART H PHASE 15.2.1 BEGIN net-wound-penalty-seam
  if(typeof WP15 === 'object' && WP15) Object.assign(window.__L5R_TEST__, {WP15, NET_WOUND_PENALTY_ENABLED});
  // END WP15 net-wound-penalty-seam
  // PART H PHASE 15.2.3 BEGIN armor-tn-breakdown-seam
  if(typeof AT15 === 'object' && AT15) Object.assign(window.__L5R_TEST__, {AT15, ARMOR_TN_BREAKDOWN_ENABLED});
  // END AT15 armor-tn-breakdown-seam
  // PART H PHASE 15.2.4 BEGIN jigoku-total-first-seam
  if(typeof JK15 === 'object' && JK15) Object.assign(window.__L5R_TEST__, {JK15, JIGOKU_TOTAL_FIRST_ENABLED});
  // END JK15 jigoku-total-first-seam
  // PART H PHASE 15.2.5 BEGIN kharmic-tie-row-seam
  if(typeof KT15 === 'object' && KT15) Object.assign(window.__L5R_TEST__, {KT15, KHARMIC_TIE_ROW_ENABLED});
  // END KT15 kharmic-tie-row-seam
  // PART H PHASE 15.2.6 BEGIN check-button-names-seam
  if(typeof CN15 === 'object' && CN15) Object.assign(window.__L5R_TEST__, {CN15, CHECK_BUTTON_NAMES_ENABLED});
  // END CN15 check-button-names-seam
  // PART H PHASE 15.2.7 BEGIN lead-an-ally-seam
  if(typeof LA15 === 'object' && LA15) Object.assign(window.__L5R_TEST__, {LA15, LEAD_AN_ALLY_ENABLED});
  // END LA15 lead-an-ally-seam
  // PART H PHASE 15.2.8 BEGIN remain-in-control-seam
  if(typeof RC15 === 'object' && RC15) Object.assign(window.__L5R_TEST__, {RC15, REMAIN_IN_CONTROL_ENABLED});
  // END RC15 remain-in-control-seam
  // PART H PHASE 15.2.9 BEGIN picker-traits-seam
  if(typeof SKP15 === 'object' && SKP15) Object.assign(window.__L5R_TEST__, {SKP15, PICKER_TRAITS_FINAL_ENABLED});
  // END SKP15 picker-traits-seam
  // PART H PHASE 15.2.10 BEGIN button-names-seam
  if(typeof BN15 === 'object' && BN15) Object.assign(window.__L5R_TEST__, {BN15, ONE_NAME_PER_JOB_ENABLED});
  // END BN15 button-names-seam
  // PART H PHASE 15.2.10.1 BEGIN reset-size-seam
  if(typeof RS15 === 'object' && RS15) Object.assign(window.__L5R_TEST__, {RS15, RESET_ONE_SIZE_ENABLED});
  // END RS15 reset-size-seam
  // PART H PHASE 15.2.10.2 BEGIN info-row-end-seam
  if(typeof IE15 === 'object' && IE15) Object.assign(window.__L5R_TEST__, {IE15, INFO_AT_ROW_END_ENABLED});
  // END IE15 info-row-end-seam
  // PART H PHASE 15.2.10.3 BEGIN luck-without-i-seam
  if(typeof LI15 === 'object' && LI15) Object.assign(window.__L5R_TEST__, {LI15, LUCK_WITHOUT_I_ENABLED});
  // END LI15 luck-without-i-seam
  // PART H PHASE 15.2.10.4 BEGIN rank-windows-seam
  if(typeof RW15 === 'object' && RW15) Object.assign(window.__L5R_TEST__, {RW15, RANK_WINDOWS_ALIKE_ENABLED});
  // END RW15 rank-windows-seam
  // PART H PHASE 15.2.11 BEGIN school-one-line-seam
  if(typeof SL15 === 'object' && SL15) Object.assign(window.__L5R_TEST__, {SL15, SCHOOL_ONE_LINE_ENABLED});
  // END SL15 school-one-line-seam
  // PART H PHASE 15.2.12 BEGIN old-spell-names-seam
  if(typeof FN15 === 'object' && FN15) Object.assign(window.__L5R_TEST__, {FN15, OLD_SPELL_NAMES_HIDDEN_ENABLED});
  // END FN15 old-spell-names-seam
  // PART H PHASE 15.2.13 BEGIN blackmail-four-people-seam
  if(typeof IB15 === 'object' && IB15) Object.assign(window.__L5R_TEST__, {IB15, BLACKMAIL_FOUR_PEOPLE_ENABLED});
  // END IB15 blackmail-four-people-seam
  // PART H PHASE 15.2.13.1 BEGIN counted-requirements-seam
  if(typeof RQ15 === 'object' && RQ15) Object.assign(window.__L5R_TEST__, {RQ15, COUNTED_REQUIREMENTS_ENABLED});
  // END RQ15 counted-requirements-seam
  // PART H PHASE 15.2.14 BEGIN page-range-link-seam
  if(typeof PR15 === 'object' && PR15) Object.assign(window.__L5R_TEST__, {PR15, PAGE_RANGE_LINK_ENABLED});
  // END PR15 page-range-link-seam
  // PART H PHASE 15.2.11.1 BEGIN clan-line-badge-ring-seam
  if(typeof LR15 === 'object' && LR15) Object.assign(window.__L5R_TEST__, {LR15, CLAN_LINE_BADGE_RING_ENABLED});
  // END LR15 clan-line-badge-ring-seam
  // PART H PHASE 15.2.15 BEGIN search-bar-seam
  if(typeof SB15 === 'object' && SB15) Object.assign(window.__L5R_TEST__, {SB15, SEARCH_BAR_ENABLED});
  // END SB15 search-bar-seam
  // PART H PHASE 15.2.16 BEGIN search-bar-filters-seam
  if(typeof SBF16 === 'object' && SBF16) Object.assign(window.__L5R_TEST__, {SBF16, SEARCH_BAR_FILTERS_ENABLED});
  // END SBF16 search-bar-filters-seam
  // PART H PHASE 15.2.17 BEGIN more-filters-seam
  if(typeof MF17 === 'object' && MF17) Object.assign(window.__L5R_TEST__, {MF17, MORE_FILTERS_ENABLED});
  // END MF17 more-filters-seam
  // PART H PHASE 15.2.17.1 BEGIN clans-or-families-seam
  if(typeof CF171 === 'object' && CF171) Object.assign(window.__L5R_TEST__, {CF171, CLANS_OR_FAMILIES_ENABLED});
  // END CF171 clans-or-families-seam
  // PART H PHASE 15.2.18 BEGIN print-rings-fit-seam
  if(typeof RF18 === 'object' && RF18) Object.assign(window.__L5R_TEST__, {RF18, PRINT_RINGS_FIT_ENABLED});
  // END RF18 print-rings-fit-seam
  // PART H PHASE 15.2.19 BEGIN print-no-controls-seam
  if(typeof PC19 === 'object' && PC19) Object.assign(window.__L5R_TEST__, {PC19, PRINT_WITHOUT_CONTROLS_ENABLED});
  // END PC19 print-no-controls-seam
  // PART H PHASE 15.2.20 BEGIN print-no-roll-column-seam
  if(typeof RC20 === 'object' && RC20) Object.assign(window.__L5R_TEST__, {RC20, PRINT_WITHOUT_ROLL_COLUMN_ENABLED});
  // END RC20 print-no-roll-column-seam
  // PART H PHASE 15.2.21 BEGIN print-no-screen-hints-seam
  if(typeof SI21 === 'object' && SI21) Object.assign(window.__L5R_TEST__, {SI21, PRINT_WITHOUT_SCREEN_HINTS_ENABLED});
  // END SI21 print-no-screen-hints-seam
  // PART H PHASE 15.2.22 BEGIN print-advantages-top-seam
  if(typeof AT22 === 'object' && AT22) Object.assign(window.__L5R_TEST__, {AT22, PRINT_ADVANTAGES_AT_TOP_ENABLED});
  // END AT22 print-advantages-top-seam
  // PART H PHASE 15.2.23 BEGIN print-sections-run-on-seam
  if(typeof RO23 === 'object' && RO23) Object.assign(window.__L5R_TEST__, {RO23, PRINT_SECTIONS_RUN_ON_ENABLED});
  // END RO23 print-sections-run-on-seam
  // PART H PHASE 15.2.24 BEGIN print-no-empty-panels-seam
  if(typeof EP24 === 'object' && EP24) Object.assign(window.__L5R_TEST__, {EP24, PRINT_WITHOUT_EMPTY_PANELS_ENABLED});
  // END EP24 print-no-empty-panels-seam
  // PART H PHASE 15.2.25 BEGIN no-footer-seam
  if(typeof FT25 === 'object' && FT25) Object.assign(window.__L5R_TEST__, {FT25, FOOTER_REMOVED_ENABLED});
  // END FT25 no-footer-seam
  // PART H PHASE 15.2.26 BEGIN no-tab-bar-mon-seam
  if(typeof TM26 === 'object' && TM26) Object.assign(window.__L5R_TEST__, {TM26, TAB_BAR_MON_REMOVED_ENABLED});
  // END TM26 no-tab-bar-mon-seam
  // PART H PHASE 15.2.15.1 BEGIN keeps-pace-seam
  if(typeof KP151 === 'object' && KP151) Object.assign(window.__L5R_TEST__, {KP151, SEARCH_KEEPS_PACE_ENABLED});
  // END KP151 keeps-pace-seam
  // PART H PHASE 16.1 BEGIN stats-header-seam
  if(typeof SH161 === 'object' && SH161) Object.assign(window.__L5R_TEST__, {SH161, STATS_HEADER_ENABLED});
  // END SH161 stats-header-seam
  // PART H PHASE 16.2 BEGIN stat-tap-seam
  if(typeof TS162 === 'object' && TS162) Object.assign(window.__L5R_TEST__, {TS162, STAT_TAP_ENABLED});
  // END TS162 stat-tap-seam
  // PART H PHASE 16.3 BEGIN quick-access-goes-seam
  if(typeof QG163 === 'object' && QG163) Object.assign(window.__L5R_TEST__, {QG163, QUICK_ACCESS_GONE_ENABLED});
  // END QG163 quick-access-goes-seam
  // PART H PHASE 16.4 BEGIN fight-line-seam
  if(typeof IF164 === 'object' && IF164) Object.assign(window.__L5R_TEST__, {IF164, FIGHT_LINE_ENABLED});
  // END IF164 fight-line-seam
  // PART H PHASE 16.5 BEGIN combat-i-end-seam
  if(typeof CE165 === 'object' && CE165) Object.assign(window.__L5R_TEST__, {CE165, COMBAT_I_AT_END_ENABLED});
  // END CE165 combat-i-end-seam
  // PART H PHASE 16.6 BEGIN one-stance-i-seam
  if(typeof SI166 === 'object' && SI166) Object.assign(window.__L5R_TEST__, {SI166, ONE_STANCE_I_ENABLED});
  // END SI166 one-stance-i-seam
  // PART H PHASE 16.7 BEGIN initiative-without-wounds-seam
  if(typeof WI167 === 'object' && WI167) Object.assign(window.__L5R_TEST__, {WI167, INITIATIVE_WITHOUT_WOUNDS_ENABLED});
  // END WI167 initiative-without-wounds-seam
  // PART H PHASE 16.8 BEGIN initiative-bonuses-seam
  if(typeof IB168 === 'object' && IB168) Object.assign(window.__L5R_TEST__, {IB168, INITIATIVE_BONUSES_ENABLED});
  // END IB168 initiative-bonuses-seam
  // PART H PHASE 16.10 BEGIN save-in-menu-seam
  if(typeof SV1610 === 'object' && SV1610) Object.assign(window.__L5R_TEST__, {SV1610, SAVE_IN_MENU_ENABLED});
  // A test page's load through this seam ends the blank first sheet, as a real load does: the seam keeps the applyData
  // that existed before this unit wrapped it during init() (qualification correction, 11 December 2026).
  if(typeof SV1610 === 'object' && SV1610 && typeof window.__L5R_TEST__.applyData === 'function'){
    const sv1610SeamApply = window.__L5R_TEST__.applyData;
    window.__L5R_TEST__.applyData = function(){ SV1610.fresh = false; clearTimeout(SV1610.timer); return sv1610SeamApply.apply(this, arguments); };
  }
  // END SV1610 save-in-menu-seam
  // PART H PHASE 16.9 BEGIN character-picture-seam
  if(typeof CP169 === 'object' && CP169) Object.assign(window.__L5R_TEST__, {CP169, CHARACTER_PICTURE_ENABLED});
  // END CP169 character-picture-seam
  // PART H PHASE 17.1 BEGIN actions-card-seam
  if(typeof AC171 === 'object' && AC171) Object.assign(window.__L5R_TEST__, {AC171, ACTIONS_CARD_ENABLED});
  // END AC171 actions-card-seam
  // PART H PHASE 17.2 BEGIN spells-in-list-seam
  if(typeof SP172 === 'object' && SP172) Object.assign(window.__L5R_TEST__, {SP172, SPELLS_IN_LIST_ENABLED});
  // END SP172 spells-in-list-seam
  // PART H PHASE 17.3 BEGIN kata-kiho-in-list-seam
  if(typeof KK173 === 'object' && KK173) Object.assign(window.__L5R_TEST__, {KK173, KATA_KIHO_IN_LIST_ENABLED});
  // END KK173 kata-kiho-in-list-seam
  // PART H PHASE 17.4 BEGIN move-in-list-seam
  if(typeof MV174 === 'object' && MV174) Object.assign(window.__L5R_TEST__, {MV174, MOVE_IN_LIST_ENABLED});
  // END MV174 move-in-list-seam
  // PART H PHASE 17.5 BEGIN owned-equipped-seam
  if(typeof OE175 === 'object' && OE175) Object.assign(window.__L5R_TEST__, {OE175, OWNED_EQUIPPED_ENABLED});
  // END OE175 owned-equipped-seam
  // PART H PHASE 17.6 BEGIN hand-slots-seam
  if(typeof HS176 === 'object' && HS176) Object.assign(window.__L5R_TEST__, {HS176, HAND_SLOTS_ENABLED});
  // END HS176 hand-slots-seam
  // PART H PHASE 17.7 BEGIN armour-type-seam
  if(typeof AR177 === 'object' && AR177) Object.assign(window.__L5R_TEST__, {AR177, ARMOUR_TYPE_ENABLED});
  // END AR177 armour-type-seam
  // PART H PHASE 17.8 BEGIN raises-seam
  if(typeof RA178 === 'object' && RA178) Object.assign(window.__L5R_TEST__, {RA178, RAISES_ENABLED});
  // END RA178 raises-seam
  // PART H PHASE 17.9 BEGIN hit-or-miss-seam
  if(typeof HM179 === 'object' && HM179) Object.assign(window.__L5R_TEST__, {HM179, HIT_OR_MISS_ENABLED});
  // END HM179 hit-or-miss-seam
  // PART H PHASE 17.10 BEGIN ranged-in-list-seam
  if(typeof RG1710 === 'object' && RG1710) Object.assign(window.__L5R_TEST__, {RG1710, RANGED_IN_LIST_ENABLED});
  // END RG1710 ranged-in-list-seam
  // PART H PHASE 17.11 BEGIN wounds-window-seam
  if(typeof WD1711 === 'object' && WD1711) Object.assign(window.__L5R_TEST__, {WD1711, WOUNDS_WINDOW_ENABLED});
  // END WD1711 wounds-window-seam
  // PART H PHASE 17.12 BEGIN wound-log-seam
  if(typeof WL1712 === 'object' && WL1712) Object.assign(window.__L5R_TEST__, {WL1712, WOUND_LOG_ENABLED});
  // END WL1712 wound-log-seam
  // PART H PHASE 17.13 BEGIN rest-seam
  if(typeof RS1713 === 'object' && RS1713) Object.assign(window.__L5R_TEST__, {RS1713, REST_ENABLED});
  // END RS1713 rest-seam
  // PART H PHASE 17.14 BEGIN fight-kept-seam
  if(typeof FK1714 === 'object' && FK1714) Object.assign(window.__L5R_TEST__, {FK1714, FIGHT_KEPT_ENABLED});
  // END FK1714 fight-kept-seam
  // PART H PHASE 18.1 BEGIN outfit-reader-seam
  if(typeof OR181 === 'object' && OR181) Object.assign(window.__L5R_TEST__, {OR181, OUTFIT_READER_ENABLED});
  // END OR181 outfit-reader-seam
  // PART H PHASE 18.2 BEGIN more-armour-types-seam
  if(typeof AT182 === 'object' && AT182) Object.assign(window.__L5R_TEST__, {AT182, MORE_ARMOUR_TYPES_ENABLED});
  // END AT182 more-armour-types-seam
  // PART H PHASE 18.3 BEGIN outfit-placed-seam
  if(typeof OP183 === 'object' && OP183) Object.assign(window.__L5R_TEST__, {OP183, OUTFIT_PLACED_ENABLED});
  // END OP183 outfit-placed-seam
  // PART H PHASE 18.4 BEGIN wizard-outfit-seam
  if(typeof WO184 === 'object' && WO184) Object.assign(window.__L5R_TEST__, {WO184, WIZARD_OUTFIT_ENABLED});
  // END WO184 wizard-outfit-seam
  // PART H PHASE 18.5 BEGIN outfit-choices-seam
  if(typeof OC185 === 'object' && OC185) Object.assign(window.__L5R_TEST__, {OC185, OUTFIT_CHOICES_ENABLED});
  // END OC185 outfit-choices-seam
  // PART H PHASE 18.6 BEGIN sort-outfit-seam
  if(typeof SO186 === 'object' && SO186) Object.assign(window.__L5R_TEST__, {SO186, SORT_OUTFIT_ENABLED});
  // END SO186 sort-outfit-seam
  // PART H PHASE 18.7 BEGIN survivor-outfit-seam
  if(typeof RS187 === 'object' && RS187) Object.assign(window.__L5R_TEST__, {RS187, SURVIVOR_OUTFIT_ENABLED});
  // END RS187 survivor-outfit-seam
  // PART H PHASE 18.11 BEGIN add-weapon-window-seam
  if(typeof AW1811 === 'object' && AW1811) Object.assign(window.__L5R_TEST__, {AW1811, ADD_WEAPON_WINDOW_ENABLED});
  // END AW1811 add-weapon-window-seam
  // PART H PHASE 18.12 BEGIN own-weapon-seam
  if(typeof OW1812 === 'object' && OW1812) Object.assign(window.__L5R_TEST__, {OW1812, OWN_WEAPON_ENABLED});
  // END OW1812 own-weapon-seam
  // PART H PHASE 18.13 BEGIN weapon-facts-seam
  if(typeof WF1813 === 'object' && WF1813) Object.assign(window.__L5R_TEST__, {WF1813, WEAPON_FACTS_ENABLED});
  // END WF1813 weapon-facts-seam
  // PART H PHASE 18.14 BEGIN edit-weapon-seam
  if(typeof EW1814 === 'object' && EW1814) Object.assign(window.__L5R_TEST__, {EW1814, EDIT_WEAPON_ENABLED});
  // END EW1814 edit-weapon-seam
  // PART H PHASE 18.15 BEGIN one-weapon-list-seam
  if(typeof WL1815 === 'object' && WL1815) Object.assign(window.__L5R_TEST__, {WL1815, ONE_WEAPON_LIST_ENABLED});
  // END WL1815 one-weapon-list-seam
  // PART H PHASE 18.16 BEGIN buttons-beside-seam
  if(typeof BB1816 === 'object' && BB1816) Object.assign(window.__L5R_TEST__, {BB1816, BUTTONS_BESIDE_ENABLED});
  // END BB1816 buttons-beside-seam
  // ---------- Init ----------
  (async function init(){
    resetToBaseline();
    // PART C FEATURE 2 - stance tiles + rules modal.
    renderStanceTiles();
    // PART C FEATURE 6 - Add Arrows picker, and a first decoration pass over Equipment.
    document.getElementById('addArrows').addEventListener('click', openArrowsPicker);
    document.getElementById('arrowsPickerClose').addEventListener('click', closeArrowsPicker);
    document.getElementById('arrowsPickerOverlay').addEventListener('click', e=>{
      if(e.target.id === 'arrowsPickerOverlay') closeArrowsPicker();
    });
    refreshAllEquipRows();
    // PART C FEATURE 4 - Void spend panel.
    renderVoidPanel();
    document.getElementById('combatActiveToggle').addEventListener('change', e=>{
      setCombatActive(e.target.checked); recalcAll();
    });
    document.getElementById('voidDamageApply').addEventListener('click', ()=>{
      const res = applyVoidDamageReduction(document.getElementById('voidDamageInput').value);
      if(res) toggleVoidDamageRow(false);
    });
    document.getElementById('voidDamageCancel').addEventListener('click', ()=>toggleVoidDamageRow(false));
    document.getElementById('stanceInfoClose').addEventListener('click', closeStanceInfo);
    document.getElementById('stanceInfoOverlay').addEventListener('click', e=>{
      if(e.target.id==='stanceInfoOverlay') closeStanceInfo();
    });
    // PART H PHASE 1.6: the two Combat-tab formula info buttons, opening through the same
    // stance-info overlay (see showCombatFormulaInfo in 180-feat-stances.js). Both buttons
    // live inside a <summary>, so the click must be stopped before it bubbles -- otherwise
    // opening the formula popup would also toggle the details section open or closed, the
    // same guard renderStanceTiles() already uses for its own info buttons.
    document.getElementById('combatTnInfoBtn').addEventListener('click', e=>{
      e.stopPropagation(); e.preventDefault(); showCombatFormulaInfo('tn');
    });
    document.getElementById('combatAttackInfoBtn').addEventListener('click', e=>{
      e.stopPropagation(); e.preventDefault(); showCombatFormulaInfo('attack');
    });
    document.addEventListener('keydown', e=>{
      if(e.key==='Escape' && document.getElementById('stanceInfoOverlay').style.display==='flex'){
        closeStanceInfo();
      }
    });
    // PART H PHASE 1 - scroll-to-top button (205-feat-ui-foundations.js). Guarded, like the
    // seam export above, so removing this phase's fragment without also touching this file
    // leaves init() intact instead of throwing here and aborting everything after it.
    if (typeof initScrollToTop === 'function') initScrollToTop();
    // PART H PHASE 2 - Quick-Access panel toggle (206-feat-quick-access-sidebar.js). Guarded
    // for the same reason.
    if (typeof initQuickAccessPanel === 'function') initQuickAccessPanel();
    // PART H PHASE 9 - Clan-themed look (207-feat-clan-theming.js). recalcAll() (called by
    // resetToBaseline() above, and by applyData() on every character load) already re-applies
    // this on its own, but an explicit call here means the very first paint is correct too,
    // before anything else has triggered a recalc. Guarded for the same reason as the two above.
    if (typeof applyClanTheme === 'function') applyClanTheme();
    // PART J PHASE 8 - Casting Diagnostics (209.7-feat-casting-diagnostics.js): wires the
    // modal's close controls and paints the first pass of castability badges. Guarded for the
    // same reason as the three above.
    if (typeof initCastingDiagnostics === 'function') initCastingDiagnostics();
    // PART I PHASE 4.5 - Modal-configured Advantages/Disadvantages (209.8-feat-adv-config.js):
    // wires the picker modal's confirm/cancel controls and paints the first pass of per-entry
    // configuration controls. Guarded for the same reason as the three above.
    if (typeof initAdvConfig === 'function') initAdvConfig();
    await refreshCharSelect();
    // PART K PHASE 11 BEGIN characters-init
    // The Characters screen (209.993-feat-characters-list.js) needs the reset sheet and the
    // filled picker above. Guarded for the same reason as the calls above.
    if (typeof initCharactersList === 'function') await initCharactersList();
    // END CHARLIST11 characters-init
    // PART F PHASE 0.6.2 BEGIN splash-ready
    // UI hook: the splash screen (10-swipe-tab-shell.html, block splash-logic) leaves now.
    document.dispatchEvent(new Event('l5r-sheet-ready'));
    // END SPLASH062 splash-ready
  })();

})();
