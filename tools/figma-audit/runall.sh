#!/bin/bash
cd /tmp/figma_audit
for t in light dark; do for p in 0 1 2 3; do python3 domrun.py $t $p 4 dom_${t}_$p.json & done; done; wait
python3 - <<'PY'
import json,glob
for t in ('light','dark'):
    d={}
    for f in glob.glob(f'/tmp/figma_audit/dom_{t}_?.json'): d.update(json.load(open(f)))
    json.dump(d,open(f'/tmp/figma_audit/dom_{t}.json','w'))
PY
python3 compare.py
python3 - <<'PY'
import json
from collections import defaultdict,Counter
r=json.load(open('/tmp/figma_audit/report.json'))
m={e['id']:e for e in json.load(open('/tmp/figma_audit/manifest.json'))}
byc=defaultdict(Counter); tot=Counter()
for t in r:
  for sid,ls in r[t].items():
    for l in ls: byc[m[sid]['component']][l.split(' ')[0]]+=1; tot[l.split(' ')[0]]+=1
print(dict(tot)); print(sum(tot.values()),'total in',len(byc),'components')
for c,v in sorted(byc.items(), key=lambda x:-sum(x[1].values())): print(f"{sum(v.values()):4d} {c:22s} {dict(v)}")
PY
