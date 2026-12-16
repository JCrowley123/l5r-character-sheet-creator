#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Phase 0.7.1 (Part F) -- every check this unit can run without an Android device, in one go.

    python3 qa/run-checks.py

  1. check_unit.py: the website untouched (by hash), only the unit's files changed, the wiring,
     LF only, and the removal proof with its five spoilt copies (30 checks);
  2. export-harness.js in four modes against the page the APK ships (dist/index.html, built by
     step 1): start, after and inert must pass in full; none (no page half) must fail exactly the
     pinned hand-off checks;
  3. the four deliberate faults in variants.json, each of which must fail exactly its pinned checks.

Needs Node with Playwright (NODE_PATH, PLAYWRIGHT_BROWSERS_PATH; see the unit's README). Prints one
line per run and a final verdict; exit 0 only when every run gives exactly what is pinned.
"""

import json
import os
import re
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
UNIT = os.path.dirname(HERE)
PART_F = os.path.dirname(UNIT)
REPO = os.path.dirname(os.path.dirname(PART_F))
SHIM = os.path.join(PART_F, "PART F — Phase 0.7 Native Android App",
                    "app", "android", "app", "src", "main", "res", "raw", "l5r_file_export.js")
HARNESS = os.path.join(HERE, "export-harness.js")


def run_harness(page, shim, mode):
    proc = subprocess.run(["node", HARNESS, page, shim, mode], cwd=REPO, capture_output=True,
                          text=True, encoding="utf-8")
    out = proc.stdout + proc.stderr
    ran = re.findall(r"^(PASS|FAIL) (\S+)", out, re.M)
    return proc.returncode, [name for verdict, name in ran if verdict == "FAIL"], len(ran), out


def main():
    pins = json.load(open(os.path.join(HERE, "variants.json"), encoding="utf-8"))
    ok_all = True

    unit = subprocess.run([sys.executable, os.path.join(HERE, "check_unit.py")], cwd=REPO,
                          capture_output=True, text=True, encoding="utf-8")
    last = unit.stdout.strip().splitlines()[-1] if unit.stdout.strip() else "(no output)"
    print("%-28s %s" % ("unit checks", last))
    if unit.returncode != 0:
        ok_all = False
        print("\n".join(l for l in unit.stdout.splitlines() if l.startswith("FAIL")))

    page = os.path.join(REPO, *pins["page"].split("/"))
    for mode, want in pins["modes"].items():
        code, fails, ran, out = run_harness(page, SHIM, mode)
        good = ran == want["checks"] and sorted(fails) == sorted(want["fails"])
        print("%-28s %d/%d passed, %d failing as pinned: %s" % ("harness " + mode, ran - len(fails), ran,
              len(want["fails"]), "OK" if good else "MISMATCH"))
        if not good:
            ok_all = False
            print("  ran %d (pinned %d); unexpected fails %s; pinned but passed %s" % (
                ran, want["checks"], sorted(set(fails) - set(want["fails"])), sorted(set(want["fails"]) - set(fails))))
            print(out[-1500:])

    shim_text = open(SHIM, encoding="utf-8").read()
    with tempfile.TemporaryDirectory(prefix="p071-variants-") as tmp:
        for name, v in pins["variants"].items():
            if shim_text.count(v["find"]) != 1:
                print("%-28s cannot be made: its text is not in the page half once" % ("variant " + name))
                ok_all = False
                continue
            path = os.path.join(tmp, name + ".js")
            with open(path, "w", encoding="utf-8", newline="\n") as fh:
                fh.write(shim_text.replace(v["find"], v["replace"]))
            code, fails, ran, out = run_harness(page, path, "start")
            good = ran == 34 and sorted(fails) == sorted(v["fails"])
            print("%-28s %d/%d passed, %d failing as pinned: %s" % ("variant " + name, ran - len(fails), ran,
                  len(v["fails"]), "OK" if good else "MISMATCH"))
            if not good:
                ok_all = False
                print("  unexpected fails %s; pinned but passed %s" % (
                    sorted(set(fails) - set(v["fails"])), sorted(set(v["fails"]) - set(fails))))

    print("ALL CHECKS AS PINNED" if ok_all else "CHECKS FAILED")
    return 0 if ok_all else 1


if __name__ == "__main__":
    sys.exit(main())
