#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Phase 0.7.1 (Part F) -- the unit's own checks that need no browser and no Android device.

    python3 qa/check_unit.py

  - the website is untouched: its sources, its built page and the page the APK ships, by hash;
  - only this unit's four files changed in Phase 0.7, and nothing else in the repository's
    delivery chain (the workflow, the manifest, the build scripts); outside Part F, only the PDF
    save fix's ROLLBACK.md, which declares the one thing of that fix's the unit reads;
  - the unit is wired as declared: marker, switch, registration name, the names the two halves use
    to find each other, and the page listener handed to the bridge after Capacitor has built it
    (checked to fail on the code of 1.0.1008, which did nothing on a device for that reason);
  - Open PDF to print says so, in an Android message, when the phone cannot print (checked to fail
    on the code of 1.0.1010, which said "PDF opened." with nothing opened on Android 13);
  - its files are LF only;
  - the removal proof passes, and fails on each spoilt copy.

Exit 0 when every check passes. Stdlib only.
"""

import hashlib
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
UNIT = os.path.dirname(HERE)
PART_F = os.path.dirname(UNIT)
REPO = os.path.dirname(os.path.dirname(PART_F))
P0 = os.path.join(PART_F, "PART F — Phase 0 Source Reorganization for Maintainability")
P05 = os.path.join(PART_F, "PART F — Phase 0.5 Hosting & Deployment Pipeline")
P06 = os.path.join(PART_F, "PART F — Phase 0.6 Installable Web App")
P07 = os.path.join(PART_F, "PART F — Phase 0.7 Native Android App")
PDF_FIX = os.path.join(REPO, "Versions", "BUGFIX — PDF Save and Print Workflow")

BASE = "cfec2496"
# The live website (16 December 2026, main 98176f0c): the application and the page Cloudflare serves.
LIVE_APPLICATION = "bc6fff009a98606b7344d031ab0482c1d742de28fca744156c556c58d168ebdf"
LIVE_PAGE = "aad8e06e7826a86bd06a587d09ae8f51fe746de6ba45110365ab439152e31f0d"

PKG = "app/android/app/src/main/java/com/jcrowley/l5rcharactercreator"
ACTIVITY = PKG + "/MainActivity.java"
PLUGIN = PKG + "/FileExportPlugin.java"
SCRIPT = "app/android/app/src/main/res/raw/l5r_file_export.js"
MARK = "PART F PHASE 0.7.1"

results = []


def check(name, ok, detail=""):
    results.append(bool(ok))
    print(("PASS " if ok else "FAIL ") + name + ("" if ok or not detail else "  " + detail))


def rel07(rel):
    return os.path.join(P07, *rel.split("/"))


def text(path):
    with open(path, "r", encoding="utf-8", newline="") as fh:
        return fh.read()


def sha(path):
    with open(path, "rb") as fh:
        return hashlib.sha256(fh.read()).hexdigest()


def git(*args):
    return subprocess.run(["git", "-c", "core.quotepath=false"] + list(args), cwd=REPO,
                          capture_output=True, text=True, encoding="utf-8").stdout


def repo_rel(path):
    return os.path.relpath(path, REPO).replace(os.sep, "/")


def method_body(source, signature):
    """The text of one method, from its signature to the closing brace at the same indent."""
    start = source.find(signature)
    if start < 0:
        return None
    end = source.find("\n    }\n", start)
    return source[start:end] if end >= 0 else None


def listener_wiring_ok(plugin):
    """The page listener must reach the bridge AFTER Capacitor has built it. Capacitor 8.5.1 loads
    plugins inside the Bridge constructor and Bridge.Builder.create() then replaces the listener list
    (setWebViewListeners), so a listener added in load() is dropped: 1.0.1008 did nothing on a device
    because of it (16 December 2026). It must be added in handleOnStart, once."""
    load = method_body(plugin, "public void load() {")
    start = method_body(plugin, "protected void handleOnStart() {")
    return bool(load and start) and "addWebViewListener(" not in load and \
        "addWebViewListener(pageListener)" in start and "listening" in start


def print_failure_ok(plugin):
    """Open PDF to print on a phone that cannot print must say so. PrintManager.print() returns no
    print job there (BlueStacks' Android 13 logs "Feature android.software.print not available"),
    which 1.0.1010 took for a print screen opened; and the sheet has already written its own
    message by then, so Android says it, in a Toast (the owner's choice, 16 December 2026)."""
    body = method_body(plugin, "private void startPrint(")
    helper = method_body(plugin, "private void cannotPrint(")
    return bool(body and helper) and "PrintJob job = printManager.print(" in body and \
        "if (job == null)" in body and body.count("cannotPrint(") >= 3 and \
        "settle(id, \"error\"" not in body and \
        "Toast.makeText(" in helper and "settle(id, \"error\", message)" in helper


def main():
    py = sys.executable

    # ---- The website is untouched ----
    changed_web = git("diff", "--name-only", BASE, "--", repo_rel(P0), repo_rel(P05), repo_rel(P06), "build.py").split()
    untracked_web = git("ls-files", "--others", "--exclude-standard", "--", repo_rel(P0), repo_rel(P05), repo_rel(P06)).split()
    check("UX-WEB-SOURCES-UNTOUCHED", not changed_web and not untracked_web, " ".join(changed_web + untracked_web))

    app_page = os.path.join(P0, "l5r-character-sheet.html")
    check("UX-APPLICATION-IS-LIVE", sha(app_page) == LIVE_APPLICATION, sha(app_page))

    # Phase 0.7's own staging: builds the site (build.py) and stages the page the APK carries.
    stage = subprocess.run([py, os.path.join(P07, "build", "build_android.py")], cwd=REPO,
                           capture_output=True, text=True, encoding="utf-8")
    staged = os.path.join(P07, "app", "www", "index.html")
    check("UX-APK-PAGE-STAGED", stage.returncode == 0 and os.path.isfile(staged), (stage.stderr or "")[-300:])
    check("UX-APK-PAGE-IS-THE-LIVE-PAGE", os.path.isfile(staged) and sha(staged) == LIVE_PAGE,
          sha(staged) if os.path.isfile(staged) else "missing")
    check("UX-SITE-PAGE-IS-THE-LIVE-PAGE", sha(os.path.join(REPO, "dist", "index.html")) == LIVE_PAGE)
    carries = [p for p in (app_page, staged, os.path.join(REPO, "dist", "index.html"))
               if os.path.isfile(p) and ("L5RAndroidFileExport" in text(p) or "__L5R_ANDROID_EXPORT__" in text(p))]
    check("UX-PAGES-CARRY-NO-ANDROID-CODE", not carries, " ".join(carries))

    # ---- Only this unit's files changed in Phase 0.7; the delivery chain is untouched ----
    tracked = sorted(git("diff", "--name-status", BASE, "--", repo_rel(P07)).strip().splitlines())
    untracked = sorted(git("ls-files", "--others", "--exclude-standard", "--", repo_rel(P07)).split("\n"))
    untracked = [u for u in untracked if u]
    prefix = repo_rel(P07) + "/"
    got = sorted([line.split("\t")[0] + " " + line.split("\t")[-1][len(prefix):] for line in tracked if line] +
                 ["A " + u[len(prefix):] for u in untracked])
    # Committed new files show as A in the diff; uncommitted ones as untracked (A here too).
    want = sorted(["M " + ACTIVITY, "M ROLLBACK.md", "A " + PLUGIN, "A " + SCRIPT])
    check("UX-ONLY-THE-UNITS-FILES-IN-PHASE-0.7", got == want, "got %s" % got)
    for path in (".github/workflows/android.yml",
                 repo_rel(rel07("app/android/app/src/main/AndroidManifest.xml")),
                 repo_rel(rel07("build/ci_build_apk.sh")),
                 repo_rel(rel07("app/package.json"))):
        name = os.path.basename(path)
        check("UX-UNTOUCHED " + name, git("diff", "--name-only", BASE, "--", path).strip() == "")
    pdf_changed = sorted(git("diff", "--name-status", BASE, "--", repo_rel(PDF_FIX)).strip().splitlines() +
                         ["?? " + u for u in git("ls-files", "--others", "--exclude-standard", "--",
                                                 repo_rel(PDF_FIX)).split("\n") if u])
    check("UX-PDF-FIX-ONLY-ITS-ROLLBACK-NOTE", pdf_changed == ["M\t" + repo_rel(PDF_FIX) + "/ROLLBACK.md"],
          "got %s" % pdf_changed)
    manifest = text(rel07("app/android/app/src/main/AndroidManifest.xml"))
    check("UX-NO-NEW-PERMISSION", re.findall(r'uses-permission android:name="([^"]+)"', manifest) ==
          ["android.permission.INTERNET"])

    # ---- Wired as declared ----
    activity = text(rel07(ACTIVITY))
    plugin = text(rel07(PLUGIN))
    script = text(rel07(SCRIPT))
    begins = re.findall(r"// PART F PHASE 0\.7\.1 BEGIN [\w-]+", activity)
    ends = re.findall(r"// END PART F PHASE 0\.7\.1", activity)
    check("UX-ACTIVITY-ONE-MARKED-BLOCK", len(begins) == 1 and len(ends) == 1)
    block = activity[activity.find(begins[0]) if begins else 0: activity.find(ends[0]) + len(ends[0]) if ends else 0]
    reg = re.search(r'Class\.forName\("([\w.]+)"\)', block)
    cls = re.search(r"^package ([\w.]+);.*?public class (\w+) extends Plugin", plugin, re.S | re.M)
    check("UX-REGISTERED-BY-ITS-NAME", bool(reg and cls) and reg.group(1) == cls.group(1) + "." + cls.group(2),
          "%s vs %s" % (reg and reg.group(1), cls and cls.groups()))
    check("UX-REGISTERED-BEFORE-THE-BRIDGE", block.find("registerPlugin(") >= 0 and
          block.find("registerPlugin(") < block.find("super.onCreate(savedInstanceState)"))
    check("UX-OWN-FILES-MARKED", plugin.lstrip().startswith("// ============ " + MARK + ":") and
          script.lstrip().startswith("/* ============ " + MARK + ":"))
    check("UX-SWITCH", plugin.count("static final boolean FILE_EXPORT_ENABLED = true;") == 1 and
          "if (!FILE_EXPORT_ENABLED) return;" in plugin)
    jb = re.search(r'BRIDGE_NAME = "(\w+)"', plugin)
    sb = re.search(r"var BRIDGE_NAME = '(\w+)'", script)
    check("UX-BRIDGE-NAME-AGREES", bool(jb and sb) and jb.group(1) == sb.group(1))
    seam = re.search(r"var SEAM_NAME = '(\w+)'", script)
    check("UX-SEAM-NAME-AGREES", bool(seam) and ("window." + seam.group(1) + ".settle(") in plugin)
    jv = re.search(r'VERSION = "([\d.]+)"', plugin)
    sv = re.search(r"version: '([\d.]+)'", script)
    check("UX-VERSION-AGREES", bool(jv and sv) and jv.group(1) == sv.group(1) == "0.7.1")
    check("UX-SCRIPT-RESOURCE-NAME", "R.raw." + os.path.splitext(os.path.basename(SCRIPT))[0] in plugin)
    check("UX-OUTCOMES-AGREE", all(('"%s"' % o) in plugin for o in ("saved", "printing", "cancelled", "error")) and
          all(("'%s'" % o) in script for o in ("saved", "printing", "cancelled")))
    check("UX-PAGE-LISTENER-AFTER-THE-BRIDGE", listener_wiring_ok(plugin))
    # The same check on the code 1.0.1008 was built from (cc448957), which failed on a device: it must fail.
    built_1008 = git("show", "cc448957:" + repo_rel(rel07(PLUGIN)))
    check("UX-PAGE-LISTENER-CHECK-CATCHES-1.0.1008", "addWebViewListener(" in built_1008 and
          not listener_wiring_ok(built_1008))
    check("UX-PRINT-SAYS-WHEN-IT-CANNOT", print_failure_ok(plugin))
    # The same check on the code 1.0.1010 was built from (aed79006), which said "PDF opened." with
    # nothing opened on BlueStacks' Android 13: it must fail.
    built_1010 = git("show", "aed79006:" + repo_rel(rel07(PLUGIN)))
    check("UX-PRINT-CHECK-CATCHES-1.0.1010", "printManager.print(" in built_1010 and
          not print_failure_ok(built_1010))

    # ---- LF only ----
    files = [rel07(ACTIVITY), rel07(PLUGIN), rel07(SCRIPT), rel07("ROLLBACK.md"), os.path.join(PDF_FIX, "ROLLBACK.md")]
    for base, _dirs, names in os.walk(UNIT):
        files += [os.path.join(base, n) for n in names if not n.endswith((".png", ".log"))]
    crlf = [repo_rel(f) for f in files if b"\r" in open(f, "rb").read()]
    check("UX-LF-ONLY", not crlf, " ".join(crlf))

    # ---- The removal proof, and that it can fail ----
    remover = os.path.join(UNIT, "build", "remove_0_7_1.py")
    clean = subprocess.run([py, remover, "--check"], cwd=REPO, capture_output=True, text=True, encoding="utf-8")
    check("UX-REMOVAL-GIVES-BACK-PHASE-0.7", clean.returncode == 0 and "REMOVAL-CHECK PASSED" in clean.stdout,
          clean.stdout[-400:])
    for mutation in ("stray-line", "foreign-marker", "other-file", "unmarked-file", "pdf-note-edited"):
        spoilt = subprocess.run([py, remover, "--check", "--mutate", mutation], cwd=REPO,
                                capture_output=True, text=True, encoding="utf-8")
        check("UX-REMOVAL-CATCHES " + mutation, spoilt.returncode == 1 and "REMOVAL-CHECK FAILED" in spoilt.stdout,
              spoilt.stdout[-300:])

    passed = sum(results)
    print("%d/%d checks passed" % (passed, len(results)))
    return 0 if passed == len(results) == 34 else 1


if __name__ == "__main__":
    sys.exit(main())
