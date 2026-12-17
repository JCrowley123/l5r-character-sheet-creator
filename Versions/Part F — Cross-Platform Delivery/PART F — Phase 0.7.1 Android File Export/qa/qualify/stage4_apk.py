"""Phase 0.7.1 qualification, stage 4 (17 December 2026, Claude): the APK the device round accepted is the candidate's.

    python qa/qualify/stage4_apk.py <accepted.apk> <earlier.apk>

Checks, as pinned in qa/qualify/README.md:
  1. the page half inside the APK (found by its header line) equals the candidate's l5r_file_export.js;
  2. assets/public/ holds exactly the files of a fresh build_android.py build (app/www/), byte for byte, plus
     Capacitor's two empty stubs cordova.js and cordova_plugins.js;
  3. the permissions named in its AndroidManifest.xml are the same set as the earlier APK's;
  4. the signing certificate(s) in its APK Signing Block (v2/v3) equal the earlier APK's.
Exit code 0 only when all four hold. Reads the APKs; changes nothing but app/www/ (rebuilt, ignored by git).
"""
import hashlib, os, re, struct, subprocess, sys, zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
UNIT = os.path.dirname(os.path.dirname(HERE))
PART_F = os.path.dirname(UNIT)
P07 = os.path.join(PART_F, "PART F — Phase 0.7 Native Android App")
SCRIPT = os.path.join(P07, "app", "android", "app", "src", "main", "res", "raw", "l5r_file_export.js")
WWW = os.path.join(P07, "app", "www")
HEADER = b"ANDROID FILE EXPORT (the page's half)"
STUBS = {"cordova.js", "cordova_plugins.js"}

results = []


def check(name, ok, detail=""):
    results.append(ok)
    print(("PASS " if ok else "FAIL ") + name + (": " + detail if detail else ""))


def sha(b):
    return hashlib.sha256(b).hexdigest()


def lp(buf, off):
    n = struct.unpack_from("<I", buf, off)[0]
    return buf[off + 4:off + 4 + n], off + 4 + n


def signing_certs(path):
    data = open(path, "rb").read()
    eocd = data.rfind(b"PK\x05\x06")
    cd_off = struct.unpack_from("<I", data, eocd + 16)[0]
    if data[cd_off - 16:cd_off] != b"APK Sig Block 42":
        return {}
    size = struct.unpack_from("<Q", data, cd_off - 24)[0]
    start = cd_off - (size + 8)
    pos, end = start + 8, cd_off - 24
    certs = {}
    while pos < end:
        plen, pid = struct.unpack_from("<QI", data, pos)
        value = data[pos + 12:pos + 8 + plen]
        pos += 8 + plen
        scheme = {0x7109871a: "v2", 0xf05368c0: "v3"}.get(pid)
        if not scheme:
            continue
        signers, _ = lp(value, 0)
        o = 0
        while o < len(signers):
            signer, o = lp(signers, o)
            signed, _ = lp(signer, 0)
            _digests, p = lp(signed, 0)
            certseq, _ = lp(signed, p)
            q = 0
            while q < len(certseq):
                der, q = lp(certseq, q)
                certs.setdefault(sha(der), set()).add(scheme)
    return certs


def permissions(z):
    raw = z.read("AndroidManifest.xml")
    text = raw.decode("utf-16-le", "ignore") + "\n" + raw.decode("latin-1")
    return sorted(set(re.findall(r"[A-Za-z0-9_.]+\.permission\.[A-Z0-9_]+", text)))


def main():
    accepted, earlier = sys.argv[1], sys.argv[2]
    print("accepted APK %s (%d bytes, SHA-256 %s)" % (accepted, os.path.getsize(accepted), sha(open(accepted, "rb").read())))
    print("earlier APK  %s (%d bytes)" % (earlier, os.path.getsize(earlier)))
    za, ze = zipfile.ZipFile(accepted), zipfile.ZipFile(earlier)

    # 1. the page half
    script = open(SCRIPT, "rb").read()
    found = [n for n in za.namelist() if n.startswith("res/") and HEADER in za.read(n)]
    same = [n for n in found if za.read(n) == script]
    check("STAGE4-PAGE-HALF", len(found) == 1 and same == found,
          "found %s, candidate's file SHA-256 %s" % (found, sha(script)))

    # 2. assets/public against a fresh build
    build = subprocess.run([sys.executable, os.path.join(P07, "build", "build_android.py")], capture_output=True, text=True)
    print("build_android.py exit code %d" % build.returncode)
    www = {}
    for base, _d, names in os.walk(WWW):
        for n in names:
            full = os.path.join(base, n)
            www[os.path.relpath(full, WWW).replace(os.sep, "/")] = open(full, "rb").read()
    apk = {n[len("assets/public/"):]: za.read(n) for n in za.namelist()
           if n.startswith("assets/public/") and not n.endswith("/")}
    missing = sorted(set(www) - set(apk))
    extra = sorted(set(apk) - set(www))
    differ = sorted(n for n in set(www) & set(apk) if www[n] != apk[n])
    stubs_ok = set(extra) == STUBS and all(apk[n] == b"" for n in STUBS)
    for n in sorted(www):
        print("  www %-34s %10d  %s" % (n, len(www[n]), sha(www[n])[:16]))
    check("STAGE4-WEB-FILES", build.returncode == 0 and bool(www) and not missing and not differ and stubs_ok,
          "%d files equal; missing %s; differ %s; extra %s" % (len(set(www) & set(apk)) - len(differ), missing, differ, extra))

    # 3. permissions
    pa, pe = permissions(za), permissions(ze)
    print("  permissions, accepted: %s" % pa)
    print("  permissions, earlier:  %s" % pe)
    check("STAGE4-PERMISSIONS-UNCHANGED", pa == pe)

    # 4. signing certificate
    ca, ce = signing_certs(accepted), signing_certs(earlier)
    for h, s in sorted(ca.items()):
        print("  certificate, accepted: %s (%s)" % (h, ", ".join(sorted(s))))
    for h, s in sorted(ce.items()):
        print("  certificate, earlier:  %s (%s)" % (h, ", ".join(sorted(s))))
    check("STAGE4-SAME-SIGNING-CERTIFICATE", bool(ca) and set(ca) == set(ce))

    ok = all(results)
    print("Stage 4: %s (%d/%d)" % ("PASSED" if ok else "FAILED", sum(results), len(results)))
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
