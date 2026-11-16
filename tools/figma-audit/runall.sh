#!/bin/bash
cd "$(dirname "$0")"
for t in light dark; do for p in 0 1 2 3; do python3 domrun.py $t $p 4 dom_${t}_$p.json & done; done; wait
python3 - <<'PY'
import json,glob
for t in ('light','dark'):
    d={}
    for f in glob.glob(f'dom_{t}_?.json'): d.update(json.load(open(f)))
    json.dump(d,open(f'dom_{t}.json','w'))
PY
python3 compare.py
python3 - <<'PY'
import json
from collections import defaultdict,Counter
r=json.load(open('report.json'))
m={e['id']:e for e in json.load(open('manifest.json'))}
byc=defaultdict(Counter); tot=Counter()
for t in r:
  for sid,ls in r[t].items():
    for l in ls: byc[m[sid]['component']][l.split(' ')[0]]+=1; tot[l.split(' ')[0]]+=1
print(dict(tot)); print(sum(tot.values()),'total in',len(byc),'components')
for c,v in sorted(byc.items(), key=lambda x:-sum(x[1].values())): print(f"{sum(v.values()):4d} {c:22s} {dict(v)}")
PY
python3 - <<'PY'
import json,sys
r=json.load(open('report.json'))
for sid,ls in list(r['light'].items())[:12]:
  print('DIFF',sid,[l[:150] for l in ls[:3]])
n=sum(len(v) for t in r.values() for v in t.values())
print('FIDELITY', 'PASS: every story matches Figma' if n==0 else f'FAIL: {n} stories differ from Figma')
sys.exit(1 if n else 0)
PY
