"""Fail-closed preflight for Phase 18 (Part H), starting equipment, release 18b (with revision 1): the removal chain (Phase 18's
own qa/build/chain.py through removal-final.py: each of the thirteen units off, newest first, every stage recorded against
stages.json, so the six 18b units off = 18a as live (451c53e4) and all thirteen off = 17b as live, byte for byte, and
stages.json unchanged),
the removal-chain registry's own test, the pinned negative variants, the dependency check, then the 4x CPU screen.
Release 18a's procedure. No full-suite discovery. Does not launch or retry full QA."""
from pathlib import Path
import ctypes, datetime, hashlib, json, os, subprocess, sys

Q=Path(__file__).resolve().parent
V=next(d for d in Q.parents if (d / 'BUILD-LEDGER.md').is_file() and (d / 'CLAUDE.md').is_file())
P=V/'Part F — Cross-Platform Delivery/PART F — Phase 0 Source Reorganization for Maintainability'
PREFIX=(Q/'qualified-sha256.txt').read_text().strip()[:8]
# Phase 18: Phase 17's chain (removal, the registry's own test, variants, dependencies, then the 4x CPU screen). One chain
# per owner-approved correction; a failed stage is kept and investigated, never re-run. Every record carries the build's
# prefix and the chain's number (qualified-chain.txt), from chain 1.
CHAIN=(Q/'qualified-chain.txt').read_text().strip()
assert CHAIN.isdigit() and int(CHAIN)>=1
TAG=PREFIX+'-chain'+CHAIN
# Release 18b: every chain has its own lock, from chain 1 (18a's chain 2 onwards).
LOCK='full-launched-'+TAG+'.txt'
STATE=Q/('qualification-'+TAG+'.json')
assert not (Q/LOCK).exists(), 'The full run is single-use.'
assert not STATE.exists(), 'One qualification chain only; retain and investigate failures.'
FROZEN=(Q/'qualified-sha256.txt').read_text().strip()
os.environ.update(PYTHONUTF8='1', NODE_PATH='C:/Users/jcrow/l5r-qa-tools/node_modules', PLAYWRIGHT_BROWSERS_PATH='C:/Users/jcrow/l5r-qa-tools/ms-playwright')
os.environ.pop('NODE_OPTIONS', None)  # Use the pinned QA-tools Chromium, not the old Chrome shim.
state={'started_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'sha256':FROZEN,'chain':int(CHAIN),'stages':[]}
def save(): STATE.write_bytes((json.dumps(state,indent=2)+'\n').encode())
def run(label,args,cwd=None):
    assert hashlib.sha256((P/'l5r-character-sheet.html').read_bytes()).hexdigest()==FROZEN
    stage={'label':label,'started_utc':datetime.datetime.now(datetime.timezone.utc).isoformat()}
    state['stages'].append(stage);save()
    with (Q/(label+'-'+TAG+'.log')).open('xb') as log:
        result=subprocess.run(args,cwd=cwd,stdout=log,stderr=subprocess.STDOUT)
    stage.update(exit=result.returncode,finished_utc=datetime.datetime.now(datetime.timezone.utc).isoformat());save()
    assert result.returncode==0,label+' failed; later stages were not started'
    print(label+' passed',flush=True)
assert ctypes.windll.kernel32.SetThreadExecutionState(0x80000003)
try:
    power=(ctypes.c_byte*12)()
    assert ctypes.windll.kernel32.GetSystemPowerStatus(ctypes.byref(power)) and power[0]==1,'Mains power required'
    run('removal-final',[sys.executable,'-B',str(Q/'removal-final.py')],str(Q.parent/'build'))
    run('chain-final',[sys.executable,'-B',str(V/'QA — Removal Chain Registry/qa/test-chain.py')])
    run('variants-final',[sys.executable,'-B',str(Q/'verify-variants.py')])
    run('dependencies',[sys.executable,'-B',str(Q/'dependencies.py')],str(P))
    run('under-load-final',[sys.executable,'-B',str(Q/'run-under-load.py'),'under-load-final-'+TAG,'4'])
    state['passed']=True
except Exception as e:
    state.update(passed=False,error=str(e));raise
finally:
    state['finished_utc']=datetime.datetime.now(datetime.timezone.utc).isoformat();save()
    ctypes.windll.kernel32.SetThreadExecutionState(0x80000000)
