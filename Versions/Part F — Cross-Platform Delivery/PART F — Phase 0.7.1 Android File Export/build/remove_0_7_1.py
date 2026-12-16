#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Phase 0.7.1 (Part F) -- remove the Android file export, surgically.

    python3 build/remove_0_7_1.py            say what would be removed, change nothing
    python3 build/remove_0_7_1.py --apply    remove it from Phase 0.7's folder
    python3 build/remove_0_7_1.py --check    remove it from a scratch copy and prove the result is
                                             Phase 0.7 exactly as it stood before this unit (git
                                             commit BASE below), file for file and byte for byte
    python3 build/remove_0_7_1.py --check --mutate NAME
                                             the same proof on a scratch copy deliberately spoilt
                                             first (see MUTATIONS), to show the proof can fail

What it removes, all inside "PART F — Phase 0.7 Native Android App/":

  app/android/app/src/main/java/com/jcrowley/l5rcharactercreator/FileExportPlugin.java   (the unit's file)
  app/android/app/src/main/res/raw/l5r_file_export.js                                    (the unit's file)
  app/android/app/src/main/res/raw/                                                      (if left empty)
  MainActivity.java: the one block from "PART F PHASE 0.7.1 BEGIN" to "END PART F PHASE 0.7.1"
  ROLLBACK.md: the one section between the same two markers (the dependency note)

and one outside it, in "Versions/BUGFIX — PDF Save and Print Workflow/":

  ROLLBACK.md: the one section between the same two markers (the read-only dependency on its
  dialog's file-name box, declared there as the project's rules ask)

It asserts as it goes, so the proof fails loudly rather than passing by luck:
  - each of the unit's own files opens with this unit's marker;
  - each marked block is found exactly once and carries no other phase's marker;
  - MainActivity.java without its block has the same Java tokens as originals/MainActivity.java,
    and is then written back byte for byte from that copy (the block's removal leaves "{\\n}" where
    the original had "{}"; Java reads the two the same);
  - ROLLBACK.md without its section is byte-identical to originals/Phase-0.7-ROLLBACK.md;
  - the PDF fix's ROLLBACK.md without its section is byte-identical to originals/PDF-Save-ROLLBACK.md.

After --apply, delete this unit's own folder ("PART F — Phase 0.7.1 Android File Export/") as well.
Stdlib only.
"""

import os
import re
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
UNIT = os.path.dirname(HERE)
PART_F = os.path.dirname(UNIT)
REPO = os.path.dirname(os.path.dirname(PART_F))
P07_NAME = "PART F — Phase 0.7 Native Android App"
P07 = os.path.join(PART_F, P07_NAME)
ORIGINALS = os.path.join(UNIT, "originals")

# Phase 0.7 as it stood before this unit: main at the start of step 3.4.
BASE = "cfec2496"

MAIN_REL = "app/android/app/src/main"
PKG_REL = MAIN_REL + "/java/com/jcrowley/l5rcharactercreator"
PLUGIN_REL = PKG_REL + "/FileExportPlugin.java"
SCRIPT_REL = MAIN_REL + "/res/raw/l5r_file_export.js"
RAW_REL = MAIN_REL + "/res/raw"
ACTIVITY_REL = PKG_REL + "/MainActivity.java"
ROLLBACK_REL = "ROLLBACK.md"

# The one file outside Phase 0.7 that carries a section of this unit's: the PDF save fix's ROLLBACK.
PDF_FIX_NAME = "BUGFIX — PDF Save and Print Workflow"
PDF_FIX = os.path.join(REPO, "Versions", PDF_FIX_NAME)
PDF_NOTE_REL = "ROLLBACK.md"
PDF_PREFIX = "pdf:"   # marks a MUTATIONS path as the PDF fix's rather than Phase 0.7's

MARK = "PART F PHASE 0.7.1"
ANY_MARK = re.compile(r"PART\s+[A-Z]\s+PHASE\s+[0-9][0-9.]*", re.I)


# Test-only: ways to spoil the scratch copy before the proof, each of which it must catch.
MUTATIONS = {
    # a line of someone else's in MainActivity.java, outside this unit's block
    "stray-line": (ACTIVITY_REL, "public class MainActivity extends BridgeActivity {",
                   "public class MainActivity extends BridgeActivity {\n    private int stray;"),
    # another phase's marker inside this unit's block
    "foreign-marker": (ACTIVITY_REL, "    // END PART F PHASE 0.7.1",
                       "    // PART F PHASE 0.8 BEGIN someone-else\n    // END PART F PHASE 0.7.1"),
    # a change to another Phase 0.7 file
    "other-file": ("app/capacitor.config.json", '"appName": "L5R Sheet"', '"appName": "L5R Sheet!"'),
    # a file of this unit left behind (only its marker removed, so it is not recognised as the unit's)
    "unmarked-file": (PLUGIN_REL, "// ============ PART F PHASE 0.7.1: ANDROID FILE EXPORT ============",
                      "// ============ ANDROID FILE EXPORT ============"),
    # a change to the PDF fix's ROLLBACK.md outside this unit's section
    "pdf-note-edited": (PDF_PREFIX + PDF_NOTE_REL, "Remove this layer before Template PDF Export.",
                        "Remove this layer after Template PDF Export."),
}


class RemovalError(Exception):
    pass


def read(path):
    with open(path, "rb") as fh:
        return fh.read()


def write(path, data):
    with open(path, "wb") as fh:
        fh.write(data)


def own_file(root, rel):
    path = os.path.join(root, *rel.split("/"))
    if not os.path.isfile(path):
        raise RemovalError("missing: " + rel)
    head = read(path)[:400].decode("utf-8", "replace")
    if MARK + ":" not in head:
        raise RemovalError("%s does not open with this unit's marker; refusing to delete it" % rel)
    return path


def cut_block(text, begin_re, end_re, what):
    """Remove exactly one marked block (whole lines, markers included) and return the rest."""
    lines = text.splitlines(keepends=True)
    begins = [i for i, line in enumerate(lines) if re.search(begin_re, line)]
    ends = [i for i, line in enumerate(lines) if re.search(end_re, line)]
    if len(begins) != 1 or len(ends) != 1 or ends[0] < begins[0]:
        raise RemovalError("%s: expected one %s block, found %d begin and %d end markers"
                           % (what, MARK, len(begins), len(ends)))
    block = lines[begins[0]:ends[0] + 1]
    for line in block:
        for found in ANY_MARK.findall(line):
            if re.sub(r"\s+", " ", found.upper()) != MARK:
                raise RemovalError("%s: the block carries another phase's marker (%s)" % (what, found))
    return "".join(lines[:begins[0]] + lines[ends[0] + 1:]), "".join(block)


def java_tokens(text):
    text = re.sub(r"/\*.*?\*/", " ", text, flags=re.S)
    text = re.sub(r"//[^\n]*", " ", text)
    return re.findall(r"[A-Za-z_][A-Za-z0-9_]*|\S", text)


def plan(root, pdf_root=PDF_FIX):
    """Everything the removal will do, computed without changing anything.

    root is Phase 0.7's folder and pdf_root the PDF save fix's (or scratch copies of them)."""
    steps = []
    plugin = own_file(root, PLUGIN_REL)
    script = own_file(root, SCRIPT_REL)
    steps.append(("delete", plugin, None))
    steps.append(("delete", script, None))

    activity = os.path.join(root, *ACTIVITY_REL.split("/"))
    text = read(activity).decode("utf-8")
    rest, block = cut_block(text, r"//\s*PART F PHASE 0\.7\.1 BEGIN\b", r"//\s*END PART F PHASE 0\.7\.1\b",
                            "MainActivity.java")
    original = read(os.path.join(ORIGINALS, "MainActivity.java"))
    if java_tokens(rest) != java_tokens(original.decode("utf-8")):
        raise RemovalError("MainActivity.java without its block is not Phase 0.7's MainActivity "
                           "(something else changed in it; remove by hand and compare)")
    steps.append(("restore", activity, original))

    rollback = os.path.join(root, ROLLBACK_REL)
    text = read(rollback).decode("utf-8")
    rest, block = cut_block(text, r"<!--\s*PART F PHASE 0\.7\.1 BEGIN\b", r"<!--\s*END PART F PHASE 0\.7\.1\b",
                            "ROLLBACK.md")
    original_rb = read(os.path.join(ORIGINALS, "Phase-0.7-ROLLBACK.md"))
    if rest.encode("utf-8") != original_rb:
        raise RemovalError("Phase 0.7's ROLLBACK.md without its section differs from the copy in originals/")
    steps.append(("restore", rollback, original_rb))

    pdf_note = os.path.join(pdf_root, PDF_NOTE_REL)
    text = read(pdf_note).decode("utf-8")
    rest, block = cut_block(text, r"<!--\s*PART F PHASE 0\.7\.1 BEGIN\b", r"<!--\s*END PART F PHASE 0\.7\.1\b",
                            "the PDF fix's ROLLBACK.md")
    original_pdf = read(os.path.join(ORIGINALS, "PDF-Save-ROLLBACK.md"))
    if rest.encode("utf-8") != original_pdf:
        raise RemovalError("the PDF fix's ROLLBACK.md without its section differs from the copy in originals/")
    steps.append(("restore", pdf_note, original_pdf))
    return steps


def apply(steps, root):
    for action, path, data in steps:
        if action == "delete":
            os.remove(path)
        else:
            write(path, data)
    raw = os.path.join(root, *RAW_REL.split("/"))
    if os.path.isdir(raw) and not os.listdir(raw):
        os.rmdir(raw)


def git(*args):
    return subprocess.run(["git", "-c", "core.quotepath=false"] + list(args), cwd=REPO,
                          capture_output=True, check=True).stdout


def check(mutation=None):
    """Remove the unit from a scratch copy of Phase 0.7 and compare it with Phase 0.7 at BASE."""
    prefix = os.path.relpath(P07, REPO).replace(os.sep, "/")
    scratch = tempfile.mkdtemp(prefix="p071-removal-")
    try:
        copy = os.path.join(scratch, "p07")
        pdf_copy = os.path.join(scratch, "pdf")
        os.makedirs(pdf_copy)
        shutil.copyfile(os.path.join(PDF_FIX, PDF_NOTE_REL), os.path.join(pdf_copy, PDF_NOTE_REL))
        # Phase 0.7's files as the repository knows them now (tracked, or new and not ignored), so
        # that ignored build output (node_modules, www, Gradle's build folders) plays no part.
        listed_now = git("ls-files", "-z", "--cached", "--others", "--exclude-standard", "--", prefix + "/")
        now = sorted(set(p[len(prefix) + 1:] for p in listed_now.decode("utf-8").split("\0") if p))
        for rel in now:
            src = os.path.join(P07, *rel.split("/"))
            if not os.path.isfile(src):
                continue   # tracked but deleted in the working tree: absent from the copy too
            dst = os.path.join(copy, *rel.split("/"))
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            shutil.copyfile(src, dst)
        if mutation:
            rel, old, new = MUTATIONS[mutation]
            if rel.startswith(PDF_PREFIX):
                target = os.path.join(pdf_copy, *rel[len(PDF_PREFIX):].split("/"))
            else:
                target = os.path.join(copy, *rel.split("/"))
            text = read(target).decode("utf-8")
            if text.count(old) != 1:
                raise RemovalError("mutation %s does not apply" % mutation)
            write(target, text.replace(old, new).encode("utf-8"))
            print("mutation  : %s (%s)" % (mutation, rel))
        try:
            steps = plan(copy, pdf_copy)
        except RemovalError as error:
            print("REMOVAL-CHECK FAILED: %s" % error)
            return 1
        apply(steps, copy)

        # Phase 0.7's tracked files at BASE, and the files left in the scratch copy.
        listed = git("ls-tree", "-r", "--name-only", "-z", BASE, "--", prefix + "/").decode("utf-8")
        want = sorted(p[len(prefix) + 1:] for p in listed.split("\0") if p)
        have = []
        for base, dirs, files in os.walk(copy):
            for name in files:
                have.append(os.path.relpath(os.path.join(base, name), copy).replace(os.sep, "/"))
        have = sorted(have)
        problems = []
        extra = sorted(set(have) - set(want))
        missing = sorted(set(want) - set(have))
        problems += ["left behind: " + p for p in extra]
        problems += ["missing: " + p for p in missing]
        same = 0
        for rel in sorted(set(want) & set(have)):
            if git("show", "%s:%s/%s" % (BASE, prefix, rel)) == read(os.path.join(copy, *rel.split("/"))):
                same += 1
            else:
                problems.append("differs from %s: %s" % (BASE, rel))
        pdf_base = git("show", "%s:Versions/%s/%s" % (BASE, PDF_FIX_NAME, PDF_NOTE_REL))
        pdf_same = pdf_base == read(os.path.join(pdf_copy, PDF_NOTE_REL))
        if not pdf_same:
            problems.append("differs from %s: %s/%s" % (BASE, PDF_FIX_NAME, PDF_NOTE_REL))
        print("removal proof against Phase 0.7 at %s" % BASE)
        def short(p):
            return os.path.relpath(p, scratch).replace(os.sep, "/").replace("p07/", "", 1).split("/")[-1] \
                if not p.startswith(pdf_copy) else "the PDF fix's ROLLBACK.md"
        print("  removed   : %s" % ", ".join(short(p) for a, p, _ in steps if a == "delete"))
        print("  restored  : %s" % ", ".join(short(p) for a, p, _ in steps if a == "restore"))
        print("  files     : %d at %s, %d after removal, %d byte-identical" % (len(want), BASE, len(have), same))
        print("  PDF fix   : ROLLBACK.md %s" % ("byte-identical" if pdf_same else "DIFFERS"))
        for p in problems:
            print("  PROBLEM   : " + p)
        if problems:
            print("REMOVAL-CHECK FAILED")
            return 1
        print("REMOVAL-CHECK PASSED: Phase 0.7.1 off gives back Phase 0.7 and the PDF fix's ROLLBACK exactly")
        return 0
    finally:
        shutil.rmtree(scratch, ignore_errors=True)


def main():
    try:
        if "--check" in sys.argv:
            mutation = sys.argv[sys.argv.index("--mutate") + 1] if "--mutate" in sys.argv else None
            if mutation is not None and mutation not in MUTATIONS:
                print("unknown mutation %s; known: %s" % (mutation, ", ".join(sorted(MUTATIONS))))
                return 2
            return check(mutation)
        steps = plan(P07)
        for action, path, _ in steps:
            print("%-8s %s" % (action, os.path.relpath(path, REPO)))
        if "--apply" not in sys.argv:
            print("\n(dry run: nothing changed; --apply to remove, --check to prove it in a scratch copy)")
            return 0
        apply(steps, P07)
        print("\nPhase 0.7.1 removed from Phase 0.7's folder and the PDF fix's ROLLBACK. Now delete:\n  %s" % UNIT)
        return 0
    except RemovalError as error:
        print("REFUSED: %s" % error)
        return 1


if __name__ == "__main__":
    sys.exit(main())
