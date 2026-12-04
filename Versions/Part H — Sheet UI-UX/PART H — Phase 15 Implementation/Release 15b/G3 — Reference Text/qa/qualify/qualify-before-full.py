"""Fail-closed preflight for Release 15b group 3 (B06, B10, B11, B11.1, B16, B06.1 revision 1; screen-only tier: no 4x CPU
screen). B10, B11, B11.1 and B16 wrap synchronously (Search's render and record, the Library's citations): the words and
links are set as a row, a record or an entry is drawn. B06 and B06.1 each have MutationObservers of their own, as B09 has:
their callbacks are microtasks that redraw the School line and mark the badges after the sheet's own redraw, with no timer,
animation frame or network wait (recorded in HANDOVER.md). Stages: the group's removal proof (with the "15a removed,
group kept" stage, the owner's decision 3) and the dependency check. Does not launch or retry full QA. The B18 group's
qualify-before-full.py with this group's docstring and attempt name; the stages are the same."""
from pathlib import Path
import ctypes, datetime, hashlib, json, os, subprocess, sys

Q=Path(__file__).resolve().parent
V=next(d for d in Q.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file())
P=V/'Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability'
PREFIX=(Q/'qualified-sha256.txt').read_text().strip()[:8]
# One chain for this candidate; a failed stage is kept and investigated, never re-run.
ATTEMPT=''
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
    run('dependencies',[sys.executable,'-B',str(Q/'dependencies.py')],str(P))
    state['passed']=True
except Exception as e:
    state.update(passed=False,error=str(e));raise
finally:
    state['finished_utc']=datetime.datetime.now(datetime.timezone.utc).isoformat();save()
    ctypes.windll.kernel32.SetThreadExecutionState(0x80000000)
