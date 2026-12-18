#!/usr/bin/env python3
"""The one shared list of releases whose removal fixtures strip later work first.

A release's live removal fixture copies the live Phase 0 tree to a scratch folder and removes the
release from it, expecting the rebuild to hash to that release's own restore point. Anything built
AFTER the release sits in the same tree, so it has to come off first: newest first, each by its own
remover. Until 25 September 2026 every fixture carried its own hand-kept list of those later
releases (LATER_STAGES / LATER_FIXES), and every new release had to be added to every earlier list
-- 14 files in 8 folders by the Import File Picker Filter fix. A list that was missed failed
silently: Phase 11's live fixture failed from 11.2 until 11.2.3 and nobody noticed.

Now a new release adds ONE entry to CHAIN below, at the end, and every earlier fixture picks it up.

    strip_later(tree, after="<this release's folder name>")

removes, newest first, every release in CHAIN built after `after` that is still present in `tree`.
A folder that is not in CHAIN is an error, never an empty list, so a release that forgets to
register itself fails its own fixture loudly.

Stdlib only. Never touches the live tree itself: each release's own remover already refuses it.
"""

from __future__ import annotations

import subprocess
import sys
from dataclasses import dataclass
from pathlib import Path


@dataclass(frozen=True)
class Release:
    """One release in build order.

    folder       -- the release's own folder name under Versions/ (it may sit inside a wrapper).
    fragment     -- a Phase 0 source file the release adds; present while that file exists.
    absent_text  -- (Phase 0 source file, text) for a release with no fragment of its own; present
                    while the file LACKS the text (the text the release deleted).
    present_text -- (Phase 0 source file, text) for a release with no fragment that adds marked
                    blocks to a shared file; present while the file HAS the text (its own marker).
    """
    folder: str
    fragment: str | None = None
    absent_text: tuple[str, str] | None = None
    present_text: tuple[str, str] | None = None

    @property
    def kind(self) -> str:
        return "fragment" if self.fragment else "text"


# In the order the releases were BUILT (oldest first). Add a new release at the END.
CHAIN: tuple[Release, ...] = (
    Release("PART K — Phase 11 Characters List and Save Model",
            fragment="src/sheet/209.993-feat-characters-list.js"),
    Release("PART K — Phase 11.2 Creation Wizard",
            fragment="src/sheet/209.994-feat-creation-wizard.js"),
    Release("PART K — Phase 11.2.1 Wizard Skills and Advantages",
            fragment="src/sheet/209.995-feat-wizard-skills-advantages.js"),
    Release("PART K — Phase 11.2.2 Wizard Free Choices Spells and Kiho",
            fragment="src/sheet/209.996-feat-wizard-free-choices.js"),
    Release("PART K — Phase 11.2.3 Wizard Starting Spells",
            fragment="src/sheet/209.997-feat-wizard-starting-spells.js"),
    Release("BUGFIX — Kitsune Shugenja Listed Under Mantis",
            absent_text=("src/sheet/060-lib-schools.js", "Kitsune Shugenja [Mantis]")),
    Release("PART K — Phase 11.2.4 Wizard Starting Spells for Every School",
            fragment="src/sheet/209.998-feat-wizard-starting-spells-all.js"),
    Release("BUGFIX — Import File Picker Filter",
            fragment="src/sheet/209.999-bugfix-import-file-filter.js"),
    Release("BUGFIX — Apply School Skill Rows",
            fragment="src/sheet/209.9995-bugfix-school-skill-rows.js"),
    Release("PART K — Phase 12 Play and Management Modes",
            fragment="src/sheet/209.9996-feat-play-management-modes.js"),
    Release("PART K — Phase 12.1 Play Mode Clan and School",
            fragment="src/sheet/209.9997-feat-modes-clan-school.js"),
    Release("PART K — Phase 12.2 Play Mode Identity",
            fragment="src/sheet/209.9998-feat-modes-identity.js"),
    Release("PART K — Phase 12.3 Play Mode Rings and Traits",
            fragment="src/sheet/209.9999-feat-modes-rings-traits.js"),
    Release("PART K — Phase 12.4 Play Mode Skills",
            fragment="src/sheet/209.99991-feat-modes-skills.js"),
    Release("PART K — Phase 12.6 Play Mode Techniques",
            fragment="src/sheet/209.99992-feat-modes-techniques.js"),
    Release("PART K — Phase 12.5 Play Mode Advantages and Disadvantages",
            fragment="src/sheet/209.99993-feat-modes-advantages.js"),
    Release("BUGFIX — Dependant Inline Typing",
            fragment="src/sheet/209.99994-bugfix-dependant-typing.js"),
    Release("PART K — Phase 12.7 Play Mode Combat",
            fragment="src/sheet/209.99995-feat-modes-combat.js"),
    Release("PART K — Phase 12.8 Play Mode Toolbar",
            fragment="src/sheet/209.99996-feat-modes-toolbar.js"),
    Release("PART J — Phase 7 Save Format and Migration",
            fragment="src/sheet/209.99997-feat-save-format.js"),
    Release("PART I — Phase 4.8 Ancestors",
            fragment="src/sheet/209.99998-feat-ancestors.js"),
    Release("BUGFIX — Manage Button Clipping",
            fragment="src/sheet/209.99999-bugfix-manage-toggle.js"),
    Release("BUGFIX — Multiple Schools Keep Earlier Techniques",
            fragment="src/sheet/209.999991-bugfix-multiple-schools-techniques.js"),
    Release("BUGFIX — Ancestor Corrections (Void Offer, Info Button, Clan Picker)",
            fragment="src/sheet/209.999992-bugfix-ancestor-corrections.js"),
    Release("PART I — Phase 4.6 Alternate Paths",
            fragment="src/sheet/209.999993-feat-alternate-paths.js"),
    Release("BUGFIX — Technique Name Clashes",
            fragment="src/sheet/209.999994-bugfix-technique-name-clashes.js"),
    Release("PART G — Phase 6 School Technique Text",
            fragment="src/sheet/209.999995-feat-school-technique-text.js"),
    Release("PART I — Phase 4.5.25 Clan and School Prices",
            fragment="src/sheet/209.999996-feat-adv-clan-prices.js"),
    Release('BUGFIX — Rank 0 Skill Rolls Explode',
            fragment='src/sheet/209.999997-bugfix-rank-zero.js'),
    Release('PART I — Phase 4.5.26 Dice Rolling Entries',
            fragment='src/sheet/209.999998-feat-dice-entries.js'),
    Release('PART I — Phase 4.7 Advanced Schools',
            fragment='src/sheet/209.999999-feat-advanced-schools.js'),
    Release("PART I — Phase 4.7.1 Supplemental Advanced Schools",
            fragment="src/sheet/209.9999991-feat-advanced-schools-supplemental.js"),
    Release("PART I — Phase 4.7.2 Missing Basic Schools",
            fragment="src/sheet/209.9999992-feat-missing-basic-schools.js"),
    Release("BUGFIX — Minor Clan Defender Paragon Gate",
            fragment="src/sheet/209.9999993-bugfix-minor-defender-paragon.js"),
    Release("PART I — Phase 4.5.27 Situational Roll Entries",
            fragment="src/sheet/209.9999994-feat-situational-entries.js"),
    Release("PART I — Phase 4.5.28 Situational Entry Buttons and Gates",
            fragment="src/sheet/209.9999995-feat-situational-buttons.js"),
    Release("PART I — Phase 4.5.29 Wound Entries",
            fragment="src/sheet/209.9999996-feat-wound-entries.js"),
    Release("PART I — Phase 4.5.30 Automatic Roll Entries",
            fragment="src/sheet/209.9999997-feat-automatic-entries.js"),
    Release("PART I — Phase 4.5.31 Checks and Conditions",
            fragment="src/sheet/209.9999998-feat-checks-conditions.js"),
    Release("PART I — Phase 4.5.32 Damage, Sessions and XP",
            fragment="src/sheet/209.9999999-feat-damage-sessions-xp.js"),
    Release("PART K — Phase 14 Search",
            fragment="src/sheet/209.99999991-feat-search-index.js"),
    Release("PART I — Phase 4.5.33 Void and Initiative Entries",
            fragment="src/sheet/209.99999993-feat-void-initiative-entries.js"),
    Release("PART I — Phase 4.5.34 Blind Armor TN Note",
            fragment="src/sheet/209.99999994-feat-blind-armor-note.js"),
    Release("BUGFIX — Characters Screen Top Bar",
            fragment="src/sheet/209.99999995-bugfix-characters-top-bar.js"),
    Release("PART I — Phase 4.5.35 Initiative Score",
            fragment="src/sheet/209.99999996-feat-initiative-score.js"),
    Release("PART K — Phase 11.3 App Bar",
            fragment="src/sheet/209.99999998-feat-app-bar.js"),
    Release("PART K — Phase 14.1 Search Facets",
            fragment="src/sheet/209.99999999-feat-search-facets.js"),
    Release("BUGFIX — Printed Sheet Ring Layers",
            fragment="src/sheet/209.999999992-bugfix-printed-ring-layers.js"),
    Release("PART K — Phase 11.1 Export to PDF",
            fragment="src/sheet/209.999999993-feat-export-pdf.js"),
    Release("BUGFIX — Skill Traits",
            fragment="src/sheet/209.999999994-bugfix-skill-traits.js"),
    Release("PART K — Phase 14.2 Kata and Kiho References",
            fragment="src/sheet/209.999999995-feat-search-references.js"),
    Release("BUGFIX — Search Focus on Close",
            fragment="src/sheet/209.999999996-bugfix-search-focus.js"),
    Release("BUGFIX — Printed Weapon Text",
            fragment="src/sheet/209.999999997-bugfix-printed-weapon-text.js"),
    Release("PART K — Phase 14.3a Skill, Weapon and Spell References",
            fragment="src/sheet/209.999999998-feat-skill-weapon-spell-references.js"),
    Release("BUGFIX — Search Keystroke Speed",
            fragment="src/sheet/209.999999999-bugfix-search-keystroke-speed.js"),
    Release("BUGFIX — Print Copies Cleanup",
            fragment="src/sheet/209.9999999991-bugfix-print-copies-cleanup.js"),
    Release("BUGFIX — Screen Focus from the App Bar",
            fragment="src/sheet/209.9999999992-bugfix-screen-focus.js"),
    Release("BUGFIX — Carousel Settles on Its Destination",
            present_text=("src/layer/10-carousel.js", "// BUGFIX CARDEST BEGIN destination-state")),
    Release("BUGFIX — Printed Weapon Columns",
            fragment="src/sheet/209.9999999993-bugfix-printed-weapon-columns.js"),
    Release("BUGFIX — Carousel Keeps Its Page on Rotation",
            present_text=("src/layer/10-carousel.js", "// BUGFIX CARROT BEGIN rotation-state")),
    Release("BUGFIX — Printed Skills and Equipment Tables",
            fragment="src/sheet/209.9999999994-bugfix-printed-skills-equipment.js"),
    Release("PART K — Phase 14.3b School, Technique, Clan and Family References",
            fragment="src/sheet/209.9999999995-feat-school-clan-references.js"),
    Release("PART H — Phase 9.1 School Flavour Text",
            fragment="src/sheet/209.9999999996-feat-school-flavour.js"),
    Release("BUGFIX — Spell Names Match the Books",
            fragment="src/sheet/209.9999999997-bugfix-spell-names.js"),
    Release("BUGFIX — Gift of the Lady per School and Imperial Histories Volumes",
            fragment="src/sheet/209.9999999998-bugfix-gift-of-the-lady.js"),
    Release("PART I — Phase 4.5.36 Weakness and the Curse of Hotei",
            fragment="src/sheet/209.9999999999-feat-weakness-hotei.js"),
    Release("PART K — Phase 13 Library",
            fragment="src/sheet/209.99999999991-feat-library.js"),
    Release("BUGFIX — Clan and School Pickers Follow the Character",
            fragment="src/sheet/209.99999999993-bugfix-clan-school-sync.js"),
    # Its CSS fragment sits inside the page's styles, early in the manifest, so it is found by its marker instead.
    Release("PART F — Phase 0.6.2 Splash Screen",
            present_text=("src/markup/10-swipe-tab-shell.html", "<!-- PART F PHASE 0.6.2 BEGIN splash-design -->")),
    Release("BUGFIX — Printed Emphases Without the Web Fonts",
            present_text=("build/manifest.json", "src/css/59.9999894-bugfix-printed-emphases-fonts.css")),
    Release("PART I — Phase 4.5.37 Supplement Advantages and Disadvantages",
            fragment="src/sheet/209.99999999994-feat-supplement-entries.js"),
    Release("PART I — Phase 4.5.38 Supplement Price Choices",
            fragment="src/sheet/209.99999999995-feat-supplement-choices.js"),
    Release("PART I — Phase 4.5.39 Supplement Skill Pickers",
            fragment="src/sheet/209.99999999996-feat-supplement-skill-pickers.js"),
    Release("PART I — Phase 4.5.40 Supplement Identity and Outfit",
            fragment="src/sheet/209.99999999997-feat-supplement-identity-outfit.js"),
    Release("PART I — Phase 4.5.41 A Changing Sworn Enemy",
            fragment="src/sheet/209.99999999998-feat-supplement-shifting-enemy.js"),
    Release("PART I — Phase 4.5.42 Inheritance and the Printed Heirlooms",
            fragment="src/sheet/209.99999999999-feat-inheritance-printed-heirlooms.js"),
    Release("BUGFIX — Clan and School Pickers After Cancel",
            fragment="src/sheet/209.999999999991-bugfix-cfs-cancel.js"),
    Release("BUGFIX — Yomi Sees the Ancestor",
            fragment="src/sheet/209.999999999992-bugfix-yomi-ancestor.js"),
    Release("BUGFIX — Roll Preview Opens at the Top",
            fragment="src/sheet/209.999999999993-bugfix-roll-preview-top.js"),
    Release("BUGFIX — Typed Initiative Is the Dice",
            fragment="src/sheet/209.999999999994-bugfix-typed-initiative.js"),
    Release("BUGFIX — Void Card Reasons on a Phone",
            fragment="src/sheet/209.999999999995-bugfix-void-reasons.js"),
    Release("BUGFIX — Social Rank and Points",
            fragment="src/sheet/209.999999999996-bugfix-rank-points-logic.js"),
    Release("BUGFIX — Taint Points and Growth",
            fragment="src/sheet/209.9999999999962-bugfix-taint-logic.js"),
    Release("BUGFIX — Imperial Scion Shared Status",
            fragment="src/sheet/209.9999999999964-bugfix-scion-logic.js"),
    Release("BUGFIX — Honour Resistance Bonus",
            fragment="src/sheet/209.9999999999966-bugfix-honour-logic.js"),
    Release("BUGFIX — Template PDF Export",
            fragment="src/sheet/209.9999999999968-feat-pdf-deps.js"),
    Release("BUGFIX — Campaign Wound Multipliers",
            fragment="src/sheet/105-bugfix-campaign-wounds-logic.js"),
    Release("BUGFIX — Compact Characteristic Controls",
            fragment="src/sheet/209.9999999999974-bugfix-compact-points-logic.js"),
    Release("BUGFIX — PDF Field Fit and Rules",
            fragment="src/sheet/209.9999999999976-bugfix-pdf-fit-logic.js"),
    Release("BUGFIX — Optional PDF Details Appendix",
            fragment="src/sheet/209.9999999999978-bugfix-pdf-appendix-logic.js"),
    Release("BUGFIX — PDF Save and Print Workflow",
            fragment="src/sheet/209.9999999999980-bugfix-pdf-save-logic.js"),
    Release("BUGFIX — Characteristic Card Editing",
            fragment="src/sheet/209.9999999999982-bugfix-card-editing-logic.js"),
    Release("BUGFIX — Wound Settings Preview",
            fragment="src/sheet/209.9999999999984-bugfix-wound-preview-logic.js"),
    Release("BUGFIX — Void Raise Not on Initiative",
            fragment="src/sheet/209.9999999999986-bugfix-void-raise-logic.js"),
    Release("BUGFIX — Hotei Where the Sheet Spends Void",
            fragment="src/sheet/209.9999999999987-bugfix-hotei-auto-logic.js"),
    Release("BUGFIX — Skill List Hides Held Skills",
            fragment="src/sheet/209.9999999999989-bugfix-skill-list-logic.js"),
    Release("BUGFIX — Gender From Identity and the Wizard",
            fragment="src/sheet/209.9999999999991-bugfix-gender-logic.js"),
    Release("BUGFIX — Advanced Schools Pointer",
            fragment="src/sheet/209.9999999999993-bugfix-school-pointer-logic.js"),
    Release("BUGFIX — Wizard Skill Remove",
            fragment="src/sheet/209.9999999999995-bugfix-wizard-remove-logic.js"),
    Release("BUGFIX — Jurojin Reminder Steps",
            fragment="src/sheet/209.9999999999997-bugfix-jurojin-reminder.js"),
    Release("BUGFIX — Ancestor Gifts Used and Favour",
            fragment="src/sheet/209.9999999999998-bugfix-ancestor-gifts-logic.js"),
    Release("BUGFIX — School List Gender Tick",
            fragment="src/sheet/209.99999999999991-bugfix-school-list-gender.js"),
    Release("BUGFIX — Gift Cancel Refunds the Spell Slot",
            fragment="src/sheet/209.99999999999992-bugfix-gift-cancel-refund.js"),
    Release("BUGFIX — Compact Advanced Schools Button",
            fragment="src/css/59.9999999982-bugfix-compact-school-button.css"),
    Release("BUGFIX — Advantage Set Rules",
            fragment="src/sheet/209.99999999999993-bugfix-set-rules-logic.js"),
    Release("BUGFIX — Station and Shapeshifter Reference Entries",
            fragment="src/sheet/209.99999999999995-bugfix-station-reference.js"),
    Release("BUGFIX — Instigator Blackmail Count",
            fragment="src/sheet/209.99999999999996-bugfix-instigator-blackmail.js"),
    Release("BUGFIX — Moon Curse Full Moon",
            fragment="src/sheet/209.99999999999997-bugfix-moon-curse.js"),
    Release("BUGFIX — Creation Cap of Four",
            fragment="src/sheet/209.99999999999998-bugfix-creation-cap.js"),
    Release("BUGFIX — Empty Quiver Rolls On",
            fragment="src/sheet/209.99999999999999-bugfix-empty-quiver.js"),
    Release("BUGFIX — Starting Spells Are Scrolls",
            fragment="src/sheet/209.999999999999991-bugfix-starting-scrolls.js"),
    Release("BUGFIX — After-Preview Refund",
            fragment="src/sheet/209.999999999999992-bugfix-preview-refund.js"),
    Release("PART J — Phase 7.1 Audit Log",
            fragment="src/sheet/209.999999999999993-feat-audit-log.js"),
    Release("BUGFIX — Empty Quiver Cancels",
            fragment="src/sheet/209.999999999999994-bugfix-quiver-cancel.js"),
    Release("BUGFIX — Moon Resist Label",
            fragment="src/sheet/209.999999999999995-bugfix-moon-resist-label.js"),
    Release("BUGFIX — Wizard Overspend Warns",
            fragment="src/sheet/209.999999999999996-bugfix-wizard-overspend-warns.js"),
    Release("BUGFIX — Undone Change Not Unsaved Work",
            fragment="src/sheet/209.999999999999997-bugfix-undone-change-unsaved.js"),
    Release("BUGFIX — Overspend One Line",
            fragment="src/sheet/209.999999999999998-bugfix-overspend-one-line.js"),
    Release("BUGFIX — Free Choice Note Clears",
            fragment="src/sheet/209.999999999999999-bugfix-free-choice-note.js"),
    Release("PART K — Phase 11.2.5 School Choices from the Character Check",
            fragment="src/sheet/209.9999999999999991-feat-school-choices.js"),
    Release("BUGFIX — Older School Choices",
            fragment="src/sheet/209.9999999999999992-bugfix-older-school-choices.js"),
    Release("PART K — Phase 11.2.6 Rank Advancement Spell Choices",
            fragment="src/sheet/209.9999999999999993-feat-rank-spell-choices.js"),
    # Phase 15's units sit three folders down (umbrella / release group / finding); release_dir() resolves the
    # relative path through its one-wrapper glob.
    Release("PART H — Phase 15 Implementation/Release 15a/A01 — One Reminder per School Choice",
            fragment="src/sheet/209.9999999999999995-feat-review-one-reminder.js"),
    Release("PART H — Phase 15 Implementation/Release 15a/A02 — Floating Controls Above the Tabs",
            fragment="src/sheet/209.9999999999999996-feat-floating-strip.js"),
    Release("PART H — Phase 15 Implementation/Release 15a/A03 — Top-Aligned Columns and Compact Skill Cards",
            fragment="src/sheet/209.9999999999999997-feat-compact-skill-cards.js"),
    Release("PART H — Phase 15 Implementation/Release 15a/A04 — One Information Pattern",
            fragment="src/sheet/209.9999999999999998-feat-one-info-pattern.js"),
    Release("PART H — Phase 15 Implementation/Release 15a/A15 — Court Badges",
            fragment="src/sheet/209.9999999999999999-feat-court-badges.js"),
    Release("PART H — Phase 15 Implementation/Release 15a/A16 — No Bottom i in the Seven Pickers",
            fragment="src/sheet/209.99999999999999991-feat-picker-bottom-info.js"),
    Release("PART H — Phase 15 Implementation/Release 15a/A03.1 — Masteries in the Skill Information",
            fragment="src/sheet/209.99999999999999992-feat-skill-masteries.js"),
    Release("PART H — Phase 15 Implementation/Release 15a/A05 — Missing Limb Picker",
            fragment="src/sheet/209.99999999999999993-feat-limb-picker.js"),
    Release("PART H — Phase 15 Implementation/Release 15a/A06 — Grant Actions and Their State",
            fragment="src/sheet/209.99999999999999994-feat-grant-actions.js"),
    Release("PART H — Phase 15 Implementation/Release 15a/A07 — The Moon Row",
            fragment="src/sheet/209.99999999999999995-feat-moon-row.js"),
    Release("PART H — Phase 15 Implementation/Release 15a/A11 — Explanatory Text Gaps and One Left Edge",
            fragment="src/sheet/209.99999999999999996-feat-text-edges.js"),
    Release("PART H — Phase 15 Implementation/Release 15a/A04.1 — One Way to Show Choices in Pickers",
            fragment="src/sheet/209.99999999999999997-feat-inline-rules.js"),
    # Group G3: the three 8b.1 follow-ups (their folders keep the finding identifiers).
    Release("PART H — Phase 15 Implementation/Release 15a/8b.1-UI-01 — Starting-Spell Review and Its Actions",
            fragment="src/sheet/209.99999999999999998-feat-spell-review-layout.js"),
    Release("PART H — Phase 15 Implementation/Release 15a/8b.1-UI-02 — Readable Spell Name and School Tag",
            fragment="src/sheet/209.99999999999999999-feat-spell-name-line.js"),
    Release("PART H — Phase 15 Implementation/Release 15a/8b.1-UI-03 — Remove Apart from Memorised",
            fragment="src/sheet/209.999999999999999991-feat-spell-remove-corner.js"),
    # Group G4: touch, focus and startup.
    Release("PART H — Phase 15 Implementation/Release 15a/A09 — Phone Text Entry and Repeated Taps",
            fragment="src/sheet/209.999999999999999992-feat-phone-text-entry.js"),
    Release("PART H — Phase 15 Implementation/Release 15a/A10 — Cross-Page Actions Move Focus",
            fragment="src/sheet/209.999999999999999993-feat-cross-page-focus.js"),
    Release("PART H — Phase 15 Implementation/Release 15a/A10.1 — The Page Ring Only for the Keyboard",
            fragment="src/sheet/209.999999999999999994-feat-keyboard-page-ring.js"),
    Release("PART H — Phase 15 Implementation/Release 15a/A17 — The Splash Fills the Screen",
            fragment="src/css/1145-splash-fill.css"),
    # The automatic-entries group (the owner's rule of 11 November 2026).
    Release("PART H — Phase 15 Implementation/Release 15a/AE1 — Sense for the Yogo Wardmaster",
            fragment="src/sheet/209.999999999999999995-feat-yogo-given-spells.js"),
    Release("PART H — Phase 15 Implementation/Release 15a/AE2 — Given Spells Credited on Opening",
            fragment="src/sheet/209.999999999999999996-feat-given-spells-on-opening.js"),
    Release("PART H — Phase 15 Implementation/Release 15a/AE3 — No XP Box or Remove on Automatic Entries",
            fragment="src/sheet/209.999999999999999997-feat-automatic-entry-controls.js"),
    # Group G5: undo and the roll preview.
    Release("PART H — Phase 15 Implementation/Release 15a/A08 — One Undo for Quick Taps",
            fragment="src/sheet/209.999999999999999998-feat-quick-tap-undo.js"),
    # Group G6: new functions.
    Release("PART H — Phase 15 Implementation/Release 15a/A19 — Undo the Last Void Spend",
            fragment="src/sheet/209.999999999999999999-feat-void-spend-undo.js"),
    Release("PART H — Phase 15 Implementation/Release 15a/A20 — A Trait for One Skill Roll",
            fragment="src/sheet/209.9999999999999999991-feat-skill-trait-choice.js"),
    Release("PART H — Phase 15 Implementation/Release 15a/A19.1 — The Damage Row Fits a Phone",
            fragment="src/sheet/209.9999999999999999992-feat-damage-row-fit.js"),
    # Release 15b, group 1: totals and their breakdowns.
    Release("PART H — Phase 15 Implementation/Release 15b/A14 — One Net Wound Penalty",
            fragment="src/sheet/209.9999999999999999993-feat-net-wound-penalty.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B04 — One Armor TN Breakdown",
            fragment="src/sheet/209.9999999999999999994-feat-armor-tn-breakdown.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B14 — Jigoku's Total, Then Its Arithmetic",
            fragment="src/sheet/209.9999999999999999995-feat-jigoku-total-first.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B17 — One Row for Kharmic Tie",
            fragment="src/sheet/209.9999999999999999996-feat-kharmic-tie-row.js"),
    # Release 15b, group 2: action labels and wording.
    Release("PART H — Phase 15 Implementation/Release 15b/B01 — Check Buttons Named for What They Do",
            fragment="src/sheet/209.9999999999999999997-feat-check-button-names.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B03 — Lead an Ally",
            fragment="src/sheet/209.9999999999999999998-feat-lead-an-ally.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B05 — You Remain in Control",
            fragment="src/sheet/209.9999999999999999999-feat-remain-in-control.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B09 — Skill Picker Traits from the Final List",
            fragment="src/sheet/209.99999999999999999991-feat-picker-traits.js"),
    # Release 15b, B18: one name per button job.
    Release("PART H — Phase 15 Implementation/Release 15b/B18 — One Name per Button Job",
            fragment="src/sheet/209.99999999999999999992-feat-button-names.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B18.1 — One Size for Reset",
            fragment="src/sheet/209.99999999999999999993-feat-reset-size.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B18.2 — The i at the End of Its Row",
            fragment="src/sheet/209.99999999999999999994-feat-info-row-end.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B18.3 — Luck Without Its i",
            fragment="src/sheet/209.99999999999999999995-feat-luck-without-i.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B18.4 — One Look for Rank Windows",
            fragment="src/sheet/209.99999999999999999996-feat-rank-windows.js"),
    # Release 15b, group 3: reference text.
    Release("PART H — Phase 15 Implementation/Release 15b/B06 — The School in One Line",
            fragment="src/sheet/209.99999999999999999997-feat-school-one-line.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B10 — Old Spell Names Kept for Search Only",
            fragment="src/sheet/209.99999999999999999998-feat-old-spell-names.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B11 — Blackmail on Four Different People",
            fragment="src/sheet/209.99999999999999999999-feat-blackmail-four-people.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B11.1 — Every Counted Requirement in Search",
            fragment="src/sheet/209.999999999999999999991-feat-counted-requirements.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B16 — One Link for a Page Range",
            fragment="src/sheet/209.999999999999999999992-feat-page-range-link.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B06.1 — The Clan Picker in Line and the Badges' Ring i",
            fragment="src/sheet/209.999999999999999999993-feat-clan-line-badge-ring.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B19 — Search's Bar at the Top",
            fragment="src/sheet/209.999999999999999999994-feat-search-bar.js"),
    # Release 15b, group 4: Search's controls (B19, above, finished in it).
    Release("PART H — Phase 15 Implementation/Release 15b/B07 — Filters in Search's Bar",
            fragment="src/sheet/209.999999999999999999995-feat-search-bar-filters.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B08 — More Filters",
            fragment="src/sheet/209.999999999999999999996-feat-more-filters.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B08.1 — Clans or Families",
            fragment="src/sheet/209.999999999999999999997-feat-clans-or-families.js"),
    # Release 15b, group 5: the browser print (B12, seven units) and the colophon (B13, two units).
    Release("PART H — Phase 15 Implementation/Release 15b/B12 — The Rings Row Fits the Page",
            fragment="src/sheet/209.999999999999999999998-feat-print-rings-fit.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B12.1 — No Buttons on Paper",
            fragment="src/sheet/209.9999999999999999999981-feat-print-no-controls.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B12.2 — No Roll Column on Paper",
            fragment="src/sheet/209.9999999999999999999982-feat-print-no-roll-column.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B12.3 — Screen Instructions Stay on Screen",
            fragment="src/sheet/209.9999999999999999999983-feat-print-no-screen-hints.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B12.4 — Advantages Beside Disadvantages",
            fragment="src/sheet/209.9999999999999999999984-feat-print-advantages-top.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B12.5 — Sections Run On",
            fragment="src/sheet/209.9999999999999999999985-feat-print-sections-run-on.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B12.6 — No Empty Panels on Paper",
            fragment="src/sheet/209.9999999999999999999986-feat-print-no-empty-panels.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B13 — The Footer Goes",
            fragment="src/sheet/209.9999999999999999999987-feat-no-footer.js"),
    Release("PART H — Phase 15 Implementation/Release 15b/B13.1 — The Mon Leaves the Tab Bar",
            fragment="src/sheet/209.9999999999999999999988-feat-no-tab-bar-mon.js"),
    # Step 1 after Phase 15: the Search keystroke-speed fix.
    Release("PART H — Phase 15 Implementation/Release 15b/B19.1 — Search Keeps Up with Typing",
            fragment="src/sheet/209.9999999999999999999989-feat-search-keeps-pace.js"),
    # Step 2 after Phase 15: Phase 16 (Part H), the stats header, release 16a. 16.2, 16.3 and 16.4 depend on 16.1.
    Release("PART H — Phase 16 Stats Header/16.1 — Your Stats Under Your Name",
            fragment="src/sheet/209.9999999999999999999991-feat-stats-header.js"),
    Release("PART H — Phase 16 Stats Header/16.2 — Tap a Stat to Reach Its Card",
            fragment="src/sheet/209.9999999999999999999992-feat-stat-tap.js"),
    Release("PART H — Phase 16 Stats Header/16.3 — Quick Access Goes",
            fragment="src/sheet/209.9999999999999999999993-feat-quick-access-goes.js"),
    Release("PART H — Phase 16 Stats Header/16.4 — In a Fight",
            fragment="src/sheet/209.9999999999999999999994-feat-fight-line.js"),
    Release("PART H — Phase 16 Stats Header/16.5 — The Combat i's at the End of Their Headings",
            fragment="src/sheet/209.9999999999999999999995-feat-combat-i-end.js"),
    Release("PART H — Phase 16 Stats Header/16.6 — One Stance i",
            fragment="src/sheet/209.9999999999999999999996-feat-one-stance-i.js"),
    Release("PART H — Phase 16 Stats Header/16.7 — Wounds Leave Initiative Alone",
            fragment="src/sheet/209.9999999999999999999997-feat-initiative-without-wounds.js"),
    Release("PART H — Phase 16 Stats Header/16.8 — Always-On Initiative Bonuses",
            fragment="src/sheet/209.9999999999999999999998-feat-initiative-bonuses.js"),
    Release("PART H — Phase 16 Stats Header/16.10 — Save in the Menu",
            fragment="src/sheet/209.9999999999999999999999-feat-save-in-menu.js"),
    Release("PART H — Phase 16 Stats Header/16.9 — The Character Picture",
            fragment="src/sheet/209.99999999999999999999991-feat-character-picture.js"),
    # Step 3 after Phase 15: Phase 17 (Part H), the Combat tab, release 17a. 17.2-17.5 and 17.10 depend on 17.1; 17.6 and
    # 17.7 on 17.5; 17.8 on Feature 4.5.15 (Part I).
    Release("PART H — Phase 17 Combat Tab Actions and Wounds/17.1 — The Actions Card",
            fragment="src/sheet/209.9999999999999999999999201-feat-actions-card.js"),
    Release("PART H — Phase 17 Combat Tab Actions and Wounds/17.2 — Spells in the List",
            fragment="src/sheet/209.9999999999999999999999202-feat-spells-in-list.js"),
    Release("PART H — Phase 17 Combat Tab Actions and Wounds/17.3 — Kata and Kiho in the List",
            fragment="src/sheet/209.9999999999999999999999203-feat-kata-kiho-in-list.js"),
    Release("PART H — Phase 17 Combat Tab Actions and Wounds/17.4 — Move",
            fragment="src/sheet/209.9999999999999999999999204-feat-move-in-list.js"),
    Release("PART H — Phase 17 Combat Tab Actions and Wounds/17.5 — Owned and Equipped",
            fragment="src/sheet/209.9999999999999999999999205-feat-owned-equipped.js"),
    Release("PART H — Phase 17 Combat Tab Actions and Wounds/17.6 — Hand Slots",
            fragment="src/sheet/209.9999999999999999999999206-feat-hand-slots.js"),
    Release("PART H — Phase 17 Combat Tab Actions and Wounds/17.7 — Armour With a Type",
            fragment="src/sheet/209.9999999999999999999999207-feat-armour-type.js"),
    Release("PART H — Phase 17 Combat Tab Actions and Wounds/17.8 — Raises Before the Roll",
            fragment="src/sheet/209.9999999999999999999999208-feat-raises.js"),
    Release("PART H — Phase 17 Combat Tab Actions and Wounds/17.9 — Hit or Miss",
            fragment="src/sheet/209.9999999999999999999999209-feat-hit-or-miss.js"),
    Release("PART H — Phase 17 Combat Tab Actions and Wounds/17.10 — Ranged in the List",
            fragment="src/sheet/209.9999999999999999999999210-feat-ranged-in-list.js"),
    # Phase 17 (Part H), release 17b: 17.12 and 17.13 depend on 17.11; 17.13 on 16.1 (Part H) too; 17.14 uses 17.12 and
    # 17.8 softly.
    Release("PART H — Phase 17 Combat Tab Actions and Wounds/17.11 — The Wounds Window",
            fragment="src/sheet/209.9999999999999999999999211-feat-wounds-window.js"),
    Release("PART H — Phase 17 Combat Tab Actions and Wounds/17.12 — The Wound Log",
            fragment="src/sheet/209.9999999999999999999999212-feat-wound-log.js"),
    Release("PART H — Phase 17 Combat Tab Actions and Wounds/17.13 — Rest",
            fragment="src/sheet/209.9999999999999999999999213-feat-rest.js"),
    Release("PART H — Phase 17 Combat Tab Actions and Wounds/17.14 — The Fight Kept",
            fragment="src/sheet/209.9999999999999999999999214-feat-fight-kept.js"),
    # Phase 18 (Part H), starting equipment, release 18a: 18.2 depends on 17.7; 18.3 on 18.1, 17.5 and 17.7; 18.4 on 18.3
    # and Phase 11.2 (Part K); 18.5 on 18.4, Phase 5 (Part J) and Phase 12 (Part K); 18.6 on 18.3 and the same two;
    # 18.7 on 18.3 and Feature 4.5.40 (Part I). Newest first, so each comes off before what it needs.
    Release("PART H — Phase 18 Starting Equipment/18.1 — The Outfit Reader",
            fragment="src/sheet/209.9999999999999999999999301-feat-outfit-reader.js"),
    Release("PART H — Phase 18 Starting Equipment/18.2 — Ashigaru and Riding Armour",
            fragment="src/sheet/209.9999999999999999999999302-feat-more-armour-types.js"),
    Release("PART H — Phase 18 Starting Equipment/18.3 — The Outfit Where It Belongs",
            fragment="src/sheet/209.9999999999999999999999303-feat-outfit-placed.js"),
    Release("PART H — Phase 18 Starting Equipment/18.4 — The Outfit Step in the Wizard",
            fragment="src/sheet/209.9999999999999999999999304-feat-wizard-outfit.js"),
    Release("PART H — Phase 18 Starting Equipment/18.5 — Outfit Choices in the Check",
            fragment="src/sheet/209.9999999999999999999999305-feat-outfit-choices.js"),
    Release("PART H — Phase 18 Starting Equipment/18.6 — Sort My Outfit",
            fragment="src/sheet/209.9999999999999999999999306-feat-sort-outfit.js"),
    Release("PART H — Phase 18 Starting Equipment/18.7 — Ruined City Survivor Follows the Outfit",
            fragment="src/sheet/209.9999999999999999999999307-feat-survivor-outfit.js"),
    # Phase 18 (Part H), release 18b (one weapons list): 18.11, 18.13 and 18.14 depend on 17.5 (and 18.11 and 18.14 on
    # 17.7 for their look); 18.12 on 18.11; 18.15 on 18.11 and 18.14.
    Release("PART H — Phase 18 Starting Equipment/18.11 — The Add Weapon Window",
            fragment="src/sheet/209.9999999999999999999999311-feat-add-weapon-window.js"),
    Release("PART H — Phase 18 Starting Equipment/18.12 — A Weapon of Your Own",
            fragment="src/sheet/209.9999999999999999999999312-feat-own-weapon.js"),
    Release("PART H — Phase 18 Starting Equipment/18.13 — Each Weapon's Facts on Its Row",
            fragment="src/sheet/209.9999999999999999999999313-feat-weapon-facts.js"),
    Release("PART H — Phase 18 Starting Equipment/18.14 — Edit on Each Weapon",
            fragment="src/sheet/209.9999999999999999999999314-feat-edit-weapon.js"),
    Release("PART H — Phase 18 Starting Equipment/18.15 — One Weapons List",
            fragment="src/sheet/209.9999999999999999999999315-feat-one-weapon-list.js"),
    # 18.16 (release 18b's revision, the buttons beside the name on wider screens) depends on 17.7 and 17.5, and on 18.14
    # for its look on the weapons' rows.
    Release("PART H — Phase 18 Starting Equipment/18.16 — Buttons Beside the Name on Wider Screens",
            fragment="src/sheet/209.9999999999999999999999316-feat-buttons-beside.js"),
)


class ChainError(Exception):
    pass


def versions_dir() -> Path:
    """Versions/, found by walking up to the folder holding the ledger -- never by counting
    parents, so a wrapper folder added later does not move it."""
    for directory in Path(__file__).resolve().parents:
        if (directory / "BUILD-LEDGER.md").is_file() and (directory / "CLAUDE.md").is_file():
            return directory
    raise ChainError("cannot find Versions/ (no BUILD-LEDGER.md and CLAUDE.md above this file)")


def release_dir(folder: str) -> Path:
    """A release's folder, directly under Versions/ or one wrapper level down."""
    root = versions_dir()
    found = [p for p in [root / folder, *root.glob(f"*/{folder}")] if p.is_dir()]
    if len(found) != 1:
        raise ChainError(f"expected exactly one folder named {folder!r} under Versions/, found {len(found)}")
    return found[0]


def index_of(folder: str) -> int:
    names = [r.folder for r in CHAIN]
    if folder not in names:
        raise ChainError(f"{folder!r} is not in the removal chain; add it to CHAIN in {Path(__file__).name}")
    return names.index(folder)


def later_than(folder: str) -> tuple[Release, ...]:
    """Every release built after `folder`, oldest first."""
    return CHAIN[index_of(folder) + 1:]


def is_present(release: Release, tree: Path) -> bool:
    if release.fragment:
        return (tree / release.fragment).is_file()
    if release.present_text:
        source, text = release.present_text
        return text in (tree / source).read_text(encoding="utf-8")
    source, text = release.absent_text
    return text not in (tree / source).read_text(encoding="utf-8")


def strip_later(tree: Path, after: str, *, fixes: bool = True) -> list[str]:
    """Remove every release built after `after` from the scratch copy `tree`, newest first, each by
    its own qa/remove-phase.py. With fixes=False only releases that add a fragment are removed
    (a text-only fix such as the Kitsune removal is left applied). Returns the folders removed."""
    removed = []
    for release in reversed(later_than(after)):
        if release.kind == "text" and not fixes:
            continue
        if is_present(release, tree):
            remover = release_dir(release.folder) / "qa" / "remove-phase.py"
            subprocess.run([sys.executable, str(remover), str(tree)], check=True, capture_output=True)
            removed.append(release.folder)
    return removed


if __name__ == "__main__":
    for number, release in enumerate(CHAIN, 1):
        marker = release.fragment or (f"{release.absent_text[0]} lacks {release.absent_text[1]!r}" if release.absent_text
                                      else f"{release.present_text[0]} has {release.present_text[1]!r}")
        print(f"{number:2d}. {release.folder}\n    {marker}")
