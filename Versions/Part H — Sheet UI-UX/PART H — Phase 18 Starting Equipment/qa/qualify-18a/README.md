# Starting equipment release 18a qualification

**Set up 17 December 2026** on the owner's word ("Yes, qualify 18a"), after the device round (70 of 70 Pass, all
seven units Accept). Going live is a separate word from the owner.

## Build and test lists

The frozen candidate is the final 18a build on `claude/step3-5-starting-equipment-cdf32e`, 18,282,670 bytes,
SHA-256 `451c53e4f37b445cbb22ed4a513d8f279c26d0d23581435feb0b8931b0aa06ee`. It is the build the six device
previews served, before the deployment header. The rollback target is Phase 17 (release 17b) as live, 18,211,009
bytes, SHA-256 `bc6fff009a98606b7344d031ab0482c1d742de28fca744156c556c58d168ebdf`.

The scripts are Phase 17's 17b qualification ([its README](../../../PART H — Phase 17 Combat Tab Actions and Wounds/qa/qualify-17b/README.md))
with this release's constants. The only new script is `removal-final.py`, which runs Phase 18's own
`qa/build/chain.py` and also requires `stages.json` to come out byte for byte as the device round used it. The two
full passes require a successful five-stage record, the unchanged candidate and a single-use lock. Each pass uses a
new folder and verifies its build and rollback in temporary copies.

| Test set | Count checked before launch | Independent check |
|---|---|---|
| [18a](candidate-list.json) | 8,457 in 269 files | The seven new files (16, 9, 16, 19, 8, 11, 7 = 86) followed by 17b's 262 files and 8,371 checks, in 17b's order |
| [Restored 17b](retained-list.json) | 8,371 in 262 files | Exactly 17b's candidate list, file for file and argument for argument |
| Fourfold CPU slowdown | 242 files | 17b's 235 plus the seven new files. Phases 16 and 17 keep all twenty-four unit harnesses by name, and the three older wizard harnesses below are named too (they were already picked) |

The older suite on this build gave 8,371 of 8,371 in 262 files (`../build/older-suite-451c53e4.log`). Each of the
100 candidate and 93 retained entries in `changedHarnesses` occurs once in its list. Beyond 17b's 90, both pin the
three older wizard harnesses made conditional on unit 18.4 at their full counts: Phase 11.2.1's step list (32),
Phase 11.2.2's (52) and Release 15a A01's (31). Before launch those three were run on 17b as live itself, built by
removing the seven units in a scratch copy (`bc6fff00` exactly): 31/31, 32/32 and 52/52
([logs](pre-run-older-wizard-bc6fff00/)). They had been measured on stage 3 before, not on 17b as live.

The [fourteen negative tests](VARIANT-PINS.md) require exact failure lists. The [dependency pins](dependencies-pins.json)
cover all seven units, comparing every reported line and the exit code. Units 18.1, 18.3, 18.4 and 18.5 reported
20, 42, 3 and 4 lines outside their own blocks, every one a later unit's use declared in both ROLLBACK files: 18.1 is
read by 18.3, 18.4, 18.6 and 18.7; 18.3 by 18.4, 18.5, 18.6 and 18.7; 18.4 by 18.5; 18.5 by 18.6. The other three
reported none. The trial run of the removal stage passed (`pre-run-removal-trial.log`), and the trial registry test
passed all 11 tests (`pre-run-registry-trial.log`).

## Chain 1

Not yet launched.
