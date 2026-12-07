"""Fail-closed preflight for Release 15b group 5, B12 to B12.6, B13 and B13.1 (behaviour tier, as group 4: the print
layout and the tab bar). Group 4's file with this group's comments. The group removal, the pinned negative variants,
the dependency check, then the 4x CPU screen. No full-suite discovery. Does not launch or retry full QA."""
from pathlib import Path
import ctypes, datetime, hashlib, json, os, subprocess, sys

Q=Path(__file__).resolve().parent
V=next(d for d in Q.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file())
P=V/'Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability'
PH=Q
PREFIX=(Q/'qualified-sha256.txt').read_text().strip()[:8]
# Release 15b group 5 (G6's chain: removal, variants, dependencies, then the 4x CPU screen). One chain for this candidate; a failed stage is kept
# and investigated, never re-run.
# 7 December 2026: the first chain stopped at removal-final (106/107; B12.1's PC-UNCHOSEN-EMPTY-LINE) and is kept as
# qualification-<prefix>.json. After the owner-approved correction ("Yes, go ahead") and its scoped proof, this
# continuation runs every stage once more, recorded separately; the kept failure and the proof must be exactly as left.
ATTEMPT='-unchosen'
_kept=json.loads((Q/('qualification-'+(Q/'qualified-sha256.txt').read_text().strip()[:8]+'.json')).read_bytes())
assert _kept['passed'] is False and [s['exit'] for s in _kept['stages']]==[1]
assert json.loads((Q/'unchosen-validation/summary.json').read_bytes())['passed'] is True
_ch=json.loads((Q/'unchosen-change.json').read_bytes())
assert hashlib.sha256((Q.parents[2]/_ch['harness']).read_bytes()).hexdigest()==_ch['new_harness_sha256']
LOCK='full-launched.txt'
STATE=Q/('qualification-'+PREFIX+ATTEMPT+'.json')
assert not (Q/LOCK).exists(), 'The full run is single-use.'
assert not STATE.exists(), 'One qualification chain only; retain and investigate failures.'
FROZEN=(Q/'qualified-sha256.txt').read_text().strip()
os.environ.update(PYTHONUTF8='1', NODE_PATH='C:/Users/jcrow/l5r-qa-tools/node_modules', PLAYWRIGHT_BROWSERS_PATH='C:/Users/jcrow/l5r-qa-tools/ms-playwright')
os.environ.pop('NODE_OPTIONS', None)  # Use the pinned QA-tools Chromium, not the old Chrome shim.
state={'started_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'sha256':FROZEN,'stages':[]}
def save(): STATE.write_bytes((json.dumps(state,indent=2)+'\n').encode())
def run(label,args,cwd=None):
    assert hashlib.sha256((P/'l5r-character-sheet.html').read_bytes()).hexdigest()==FROZEN
    stage={'label':label,'started_utc':datetime.datetime.now(datetime.timezone.utc).isoformat()}
    state['stages'].append(stage);save()
    with (Q/(label+'-'+PREFIX+ATTEMPT+'.log')).open('xb') as log:
        result=subprocess.run(args,cwd=cwd,stdout=log,stderr=subprocess.STDOUT)
    stage.update(exit=result.returncode,finished_utc=datetime.datetime.now(datetime.timezone.utc).isoformat());save()
    assert result.returncode==0,label+' failed; later stages were not started'
    print(label+' passed',flush=True)
assert ctypes.windll.kernel32.SetThreadExecutionState(0x80000003)
try:
    power=(ctypes.c_byte*12)()
    assert ctypes.windll.kernel32.GetSystemPowerStatus(ctypes.byref(power)) and power[0]==1,'Mains power required'
    run('removal-final',[sys.executable,'-B',str(Q/'test-removal-group.py')])
    run('variants-final',[sys.executable,'-B',str(Q/'verify-variants.py')])
    run('dependencies',[sys.executable,'-B',str(Q/'dependencies.py')],str(P))
    run('under-load-final',[sys.executable,'-B',str(Q/'run-under-load.py'),'under-load-final-'+PREFIX,'4'])
    state['passed']=True
except Exception as e:
    state.update(passed=False,error=str(e));raise
finally:
    state['finished_utc']=datetime.datetime.now(datetime.timezone.utc).isoformat();save()
    ctypes.windll.kernel32.SetThreadExecutionState(0x80000000)
