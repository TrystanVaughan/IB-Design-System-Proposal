import json,sys
R=json.load(open('report.json'))
pref=sys.argv[1]; lim=int(sys.argv[2]) if len(sys.argv)>2 else 12
for sid in R['light']:
    if sid.startswith(pref):
        print(sid)
        for l in R['light'][sid][:lim]: print('   L',l[:260])
        dk=[l for l in R['dark'].get(sid,[]) if l not in R['light'][sid]]
        for l in dk[:4]: print('   D',l[:260])
