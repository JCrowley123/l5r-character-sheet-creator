# 17.8 — Raises Before the Roll

Phase 17 (Part H), the Combat tab (step 3 after Phase 15), unit 17.8: approved by the owner on 12 December 2026 (the step 3 board, round 3 card 1).
Release: 17a (actions). Marker `PART H PHASE 17.8`, switch `RAISES_ENABLED`.

## What the player sees

A weapon attack's roll window gains a Raises section: "N of M called · your Void Ring is M". Knockdown (2, or 4 against four legs), Feint (2), Called Shot (Limb 1, Hand or foot 2, Head 3, Eye 4), Increased Damage (+1k0 to +Void k0), Disarm (3) and Extra Attack (5), each with its cost; a move that does not fit is greyed with "Needs N Raises; you can call M". The total shows −5 a Raise.

## How it is built

One provider registered with Feature 4.5.15's (Part I) declaration registry (`RD4515.register('raises', …)`), so its ticks are fresh each roll, disarmed on Cancel, never on damage, and reach the dice through the adv-config seat (the registry stays at seven seats). Its own section is drawn by wrapping `rd4515PreviewHtml()` (and the registry's plain list hides it). The called Raises are kept on the roll context (`context.raises178`) and in `RA178.last` for 17.9.

## Checks

`qa/raises-harness.cjs` (13 checks, pinned in `qa/expected-checks.json`), phone 390 × 844 on the Mirumoto Kenji (Void 2). Run with the QA
environment (Versions/CLAUDE.md): `node "qa/raises-harness.cjs" [sheet.html]`. Checks marked `// guard` in
`../qa/build/harness-core.cjs` must also pass with the unit removed.

Removal proof, the device round and qualification follow the grouped QA process and are recorded in the phase README
when run.
