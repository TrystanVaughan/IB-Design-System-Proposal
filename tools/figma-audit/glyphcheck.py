import os as _os
HERE=_os.path.dirname(_os.path.abspath(__file__)); REPO=_os.path.abspath(_os.path.join(HERE,'..','..'))
import json,sys
G=json.load(open(HERE+'/glyphs.json'))
man=json.load(open(HERE+'/manifest.json'))
comp={e['id']:e['component'] for e in man}
d=json.load(open(HERE+'/dom_light.json'))
seen={}; bad=[]
for sid,e in d.items():
    c=comp[sid]; allowed=set(G.get(c,[]))
    for i in e.get('icons',[]):
        g=i.get('glyph')
        if g is None: continue
        seen.setdefault(c,set()).add(g)
        if allowed and g not in allowed: bad.append((sid,g,sorted(allowed)))
        if not allowed: bad.append((sid,g,'NO ICONS IN FIGMA'))
for b in bad[:60]: print('BAD',b)
print(len(bad),'bad;', 'components with unseen glyphs:')
for c,gs in G.items():
    miss=set(gs)-seen.get(c,set())
    if miss: print('  ',c,sorted(miss))
