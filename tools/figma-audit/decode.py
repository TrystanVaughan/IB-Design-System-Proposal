import os as _os
HERE=_os.path.dirname(_os.path.abspath(__file__)); REPO=_os.path.abspath(_os.path.join(HERE,'..','..'))
import json,re
def load():
    m=json.load(open(HERE+'/manifest.json'))
    F={}
    f0=json.load(open(HERE+'/f0.json'))
    for k,v in f0.items(): F[k]=v
    for fn in ('f1','f2','f3'):
        for comp,o in json.load(open(f'{HERE}/{fn}.json')).items():
            base=o['L']; F[f"{comp}|{o['b']}"]=base
            for sid,d in o['d'].items():
                xs=list(d['x']); L=[]
                rm=list(d['x'])
                for l in base:
                    if l in rm: rm.remove(l)
                    else: L.append(l)
                full=L+d['a']; full.sort(key=lambda l: 0 if l.startswith('R ') else 1)
                F[f"{comp}|{sid}"]=full
    for k,v in json.load(open(HERE+'/f4.json')).items(): F[k]=v
    import glob
    for fn in sorted(glob.glob(HERE+'/fx_*.json')):
        for k,v in json.load(open(fn)).items():
            c,_,n=k.partition('|'); F[c+'|'+slug(n)]=v   # keys may be story names or slugs
    return m,F
def slug(s): return re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
if __name__=='__main__':
    m,F=load(); hit=0; miss=[]
    for e in m:
        ks=[f"{e['component']}|{x}" for x in (slug(e['story']), e['id'].split('--')[-1])]
        k=next((k for k in ks if k in F),None)
        if k: hit+=1
        else: miss.append((e['component'],e['story'],e['id']))
    print(hit,len(m)); 
    from collections import Counter
    print(Counter(c for c,_,_ in miss)); print(list(F)[:5])
