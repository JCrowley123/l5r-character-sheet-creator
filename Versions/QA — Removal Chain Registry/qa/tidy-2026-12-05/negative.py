"""Negative proofs for test-chain.py's two checks as corrected on 5 December 2026: CHAIN is patched in memory
(nothing on disk changes) and each patched check must fail; the unpatched ones must pass.

    python3 qa/tidy-2026-12-05/negative.py qa/test-chain.py
"""
import importlib.util, os, sys, unittest
from pathlib import Path
T = Path(sys.argv[1])
spec = importlib.util.spec_from_file_location("tc", T); tc = importlib.util.module_from_spec(spec); spec.loader.exec_module(tc)
C = tc.C
ORIG = C.CHAIN
def run(name, chain, test):
    C.CHAIN = chain
    r = unittest.TextTestRunner(stream=open(os.devnull, 'w'), verbosity=0).run(tc.Registry(test))
    C.CHAIN = ORIG
    msg = (r.failures or r.errors or [(None, '')])[0][1].strip().splitlines()[-1][:220]
    print(('FAILS as wanted' if not r.wasSuccessful() else 'PASSES (wrong)'), '|', name, '|', msg)
names = [r.folder for r in ORIG]
drop = lambda f: tuple(r for r in ORIG if r.folder != f)
# 1. a two-file release that never registered: its fragments are stray again
run('Template PDF Export unregistered', drop('BUGFIX — Template PDF Export'), 'test_no_unregistered_sheet_fragment_after_the_chain_starts')
run('B06.1 unregistered', drop("PART H — Phase 15 Implementation/Release 15b/B06.1 — The Clan Picker in Line and the Badges' Ring i"), 'test_no_unregistered_sheet_fragment_after_the_chain_starts')
# 2. two releases in the 209 lane swapped
i, j = names.index('PART H — Phase 15 Implementation/Release 15b/B10 — Old Spell Names Kept for Search Only'), names.index('PART H — Phase 15 Implementation/Release 15b/B11 — Blackmail on Four Different People')
sw = list(ORIG); sw[i], sw[j] = sw[j], sw[i]
run('B10 and B11 swapped', tuple(sw), 'test_fragments_follow_the_manifest_order')
# 3. a marker that its own remover does not remove
bad = list(ORIG); k = names.index('BUGFIX — Campaign Wound Multipliers'); bad[k] = C.Release(bad[k].folder, fragment='src/sheet/209.9999999999974-bugfix-compact-points-logic.js')
run('marker not in its own remover', tuple(bad), 'test_no_unregistered_sheet_fragment_after_the_chain_starts')
# 4. control: unpatched passes
for t in ('test_no_unregistered_sheet_fragment_after_the_chain_starts', 'test_fragments_follow_the_manifest_order'):
    C.CHAIN = ORIG; r = unittest.TextTestRunner(stream=open(os.devnull, 'w'), verbosity=0).run(tc.Registry(t)); print('control', t, 'passes' if r.wasSuccessful() else 'FAILS')
# 5. the registry's own variant: the Import fix not registered
run('Import File Picker Filter unregistered (verify-variants case)', drop('BUGFIX — Import File Picker Filter'), 'test_no_unregistered_sheet_fragment_after_the_chain_starts')
