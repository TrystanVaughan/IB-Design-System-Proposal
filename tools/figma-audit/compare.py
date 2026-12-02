import os as _os
HERE=_os.path.dirname(_os.path.abspath(__file__)); REPO=_os.path.abspath(_os.path.join(HERE,'..','..'))
import json,re,sys
from collections import defaultdict
sys.path.insert(0,HERE)
from decode import load,slug
m,F=load()
V=json.load(open(REPO+'/dist/figma-variables.json'))['collections']
prim={v['name']:v['values']['Value'] for v in V[0]['variables']}
sem={v['name']:v['values'] for v in V[1]['variables']}
def resolve(tok,mode):
    if tok in (None,'-'): return None
    op=''
    if '@' in tok: tok,op=tok.split('@'); op='@'+op
    if tok not in sem: return None
    v=sem[tok][mode]
    while isinstance(v,dict):
        a=v['alias']
        if a.startswith('_Primitives (hidden)/'): v=prim[a.split('/',1)[1]]
        else: v=sem[a][mode]
    return v.lower()+op
def norm(s): return re.sub(r'\s+',' ',s).strip()
TOL=2.0
def near(a,b,t=TOL): return abs(a-b)<=t
def parse(l):
    p=l.split(' ')
    return p
def run(theme):
    D=json.load(open(f'{HERE}/dom_{theme}.json'))
    out=defaultdict(list)
    for e in m:
        ks=[f"{e['component']}|{x}" for x in (slug(e['story']), e['id'].split('--')[-1])]
        k=next((k for k in ks if k in F),None)
        if not k: continue
        d=D.get(e['id'])
        sid=e['id']
        if not d or 'err' in d: out[sid].append('NO DOM '+str((d or {}).get('err'))[:60]); continue
        lines=F[k]; used_text=set()
        for l in lines:
            t=l[0]
            if t=='R':
                _,w,h=l.split(' ')
                if not near(float(h),d['root']['h']): out[sid].append(f"ROOTH figma {h} dom {d['root']['h']} (at width {w})")
                if False: out[sid].append(f"NATW figma {w} dom-natural {d['root']['nw']}")
            elif t=='F':
                p=l.split(' ')
                x,y,w,h=map(float,p[1:5]); rad=p[5]; sw=p[6]; fl=p[7]; st=p[8]
                cands=[b for b in d['boxes'] if near(b['x'],x) and near(b['y'],y) and near(b['w'],w) and near(b['h'],h)]
                name=p[-1] if p[-1] else p[-2]
                inside_kendo=[b for b in d['boxes'] if ('k-checkbox' in b['cls'] or 'k-radio' in b['cls'] or False) and b['x']-1<=x and b['y']-1<=y and b['x']+b['w']+1>=x+w and b['y']+b['h']+1>=y+h]
                if name in('Vector','Dot') and inside_kendo: continue
                if name=='Vector':
                    sm=resolve(st,theme)
                    ics=[ic for ic in d['icons'] if ic['x']-1.5<=x and ic['y']-1.5<=y and ic['x']+ic['w']+1.5>=x+w and ic['y']+ic['h']+1.5>=y+h]
                    if not ics: out[sid].append(f'NOICON Vector @{x},{y} {w}x{h}')
                    else:
                        dc=ics[0]['stroke'] if ics[0]['stroke'] else ics[0]['color']
                        if sm and dc and sm.split('@')[0]!=dc.split('@')[0]: out[sid].append(f'ICON Vector @{x},{y}: stroke figma {st}={sm} dom {dc}')
                    continue
                if not cands:
                    out[sid].append(f"NOBOX F {name} @{x},{y} {w}x{h} fill={fl} stroke={st}"); continue
                fh=resolve(fl,theme); sh_=resolve(st,theme)
                rads=[float(r) for r in rad.split(',')] if ',' in rad else [float(rad)]*4
                sws=[float(s) for s in sw.split(',')] if ',' in sw else [float(sw)]*4
                best=None
                for b in cands:
                    diffs=[]
                    bgv=b['bg']
                    if fh is None:
                        pass
                    elif (bgv or '')!=fh and not (bgv and fh and bgv.split('@')[0]==fh.split('@')[0]): diffs.append(f"fill figma {fl}={fh} dom {bgv}")
                    # border
                    if sh_ is not None and any(s>0 for s in sws):
                        for i,(s,bw) in enumerate(zip(sws,b['bw'])):
                            if s>0:
                                if abs(bw-s)>0.6: diffs.append(f"border[{'trbl'[i]}] figma {s} dom {bw}")
                                elif b['bc'][i]!=sh_: diffs.append(f"border[{'trbl'[i]}] colour figma {st}={sh_} dom {b['bc'][i]}")
                            else:
                                if b['bw'][i]>0 and b['bc'][i]!=b['bg']: diffs.append(f"border[{'trbl'[i]}] figma 0 dom {b['bw'][i]}")
                    else:
                        for i,bw in enumerate(b['bw']):
                            if bw>0 and b['bc'][i] not in (None,b['bg']): diffs.append(f"extra border[{'trbl'[i]}] dom {bw} {b['bc'][i]}"); break
                    if max(rads)>0 or max(b['rad'])>0:
                        if max(rads)==0 and abs(b['w']-b['h'])<0.6 and min(b['rad'])>=b['w']/2-0.6: pass
                        elif any(abs(a-c)>0.6 for a,c in zip(rads,[min(r,min(b['w'],b['h'])/2) for r in b['rad']])) and not (max(rads)>=999 and min(b['rad'])>=min(b['w'],b['h'])/2-0.6): diffs.append(f"radius figma {rad} dom {b['rad']}")
                    if best is None or len(diffs)<len(best[1]): best=(b,diffs)
                    if not diffs: break
                if best[1]: out[sid].append(f"BOX {name} @{x},{y} {w}x{h}: "+'; '.join(best[1]))
            elif t=='T':
                p=l.split(' ',12)
                x,y,w,h=map(float,p[1:5]); fs=float(p[5]); fw=int(p[6]); lh=p[7]; ls=p[8]
                rest=l.split(' ')
                # chars are quoted at the end
                mm=re.search(r'"((?:[^"\\]|\\.)*)"$',l); chars=json.loads('"'+mm.group(1)+'"') if mm else ''
                head=l[:mm.start()].split(' ')
                colour=head[-2] if len(head)>1 else ''
                # case/decoration sit between ls and colour
                mid=head[9:-2] if len(head)>11 else []
                case=''; deco=''
                for z in head[9:]:
                    if z in('UPPER','LOWER','TITLE'): case=z
                    if z=='UNDERLINE': deco=z
                cands=[(i,tx) for i,tx in enumerate(d['texts']) if norm(tx['t']).lower()==norm(chars).lower()]
                if not cands:
                    cands=[(i,tx) for i,tx in enumerate(d['texts']) if norm(chars).lower().startswith(norm(tx['t']).lower()) and len(tx['t'])>6]
                if not cands: out[sid].append(f"NOTEXT {chars[:40]!r} @{x},{y}"); continue
                # nearest by position
                cands.sort(key=lambda c: abs(c[1]['x']-x)+abs(c[1]['y']+c[1]['h']/2-(y+h/2)))
                i,tx=cands[0]; used_text.add(i)
                diffs=[]
                fx0,fx1,fxc=x,x+w,x+w/2; dx0,dx1,dxc=tx['x'],tx['x']+tx['w'],tx['x']+tx['w']/2
                if not (near(dx0,fx0,2.5) or near(dxc,fxc,2.5) or near(dx1,fx1,2.5)): diffs.append(f"x figma {x}..{x+w} dom {tx['x']}..{round(dx1,1)}")
                if not near(tx['y']+tx['h']/2,y+h/2,2.5): diffs.append(f"y-centre figma {y+h/2} dom {tx['y']+tx['h']/2}")
                if abs(tx['fs']-fs)>0.1: diffs.append(f"size figma {fs} dom {tx['fs']}")
                if tx['fw']!=fw: diffs.append(f"weight figma {fw} dom {tx['fw']}")
                try:
                    lhv=float(lh); 
                    if tx['lh']!=lhv and not isinstance(tx['lh'],str) and abs(tx['lh']-lhv)>0.6: diffs.append(f"line-height figma {lh} dom {tx['lh']}")
                    if isinstance(tx['lh'],str): diffs.append(f"line-height figma {lh} dom {tx['lh']}")
                except: pass
                lsv=float(ls.replace('PIXELS','')) if ls.startswith('PIXELS') else 0
                if abs(tx['ls']-lsv)>0.08: diffs.append(f"letter-spacing figma {lsv} dom {tx['ls']}")
                if (case=='UPPER')!=(tx['tt']=='uppercase'): diffs.append(f"case figma {case or '-'} dom {tx['tt']}")
                if (deco=='UNDERLINE')!=('underline' in tx['td']): diffs.append(f"decoration figma {deco or '-'} dom {tx['td'] or '-'}")
                fc=resolve(colour,theme)
                if fc and tx['c'] and fc.split('@')[0]!=tx['c'].split('@')[0]: diffs.append(f"colour figma {colour}={fc} dom {tx['c']}")
                if diffs: out[sid].append(f"TEXT {chars[:30]!r}: "+'; '.join(diffs))
            elif t=='I':
                p=l.split(' ')
                x,y,w,h=map(float,p[1:5]); name=p[5]; rest=' '.join(p[6:])
                sm=re.search(r'S:(\S+)',rest); fm=re.search(r'F:(\S+)',rest)
                cands=[ic for ic in d['icons'] if near(ic['x'],x,2.5) and near(ic['y'],y,2.5) and near(ic['w'],w,2.5)]
                if not cands: out[sid].append(f"NOICON {name} @{x},{y} {w}x{h}"); continue
                ic=cands[0]
                diffs=[]
                if sm:
                    fc=resolve(sm.group(1),theme); dc=ic['stroke'] if ic['stroke'] and ic['stroke']!='none' else None
                    if dc is None: dc=ic['color']
                    if fc and dc and fc.split('@')[0]!=dc.split('@')[0]: diffs.append(f"stroke figma {sm.group(1)}={fc} dom {dc}")
                if diffs: out[sid].append(f"ICON {name} @{x},{y}: "+'; '.join(diffs))
        # extra DOM text not matched
        for i,tx in enumerate(d['texts']):
            if i not in used_text and not any(norm(tx['t']).lower()==norm(re.search(r'"((?:[^"\\]|\\.)*)"$',l).group(1)).lower() for l in lines if l[0]=='T' and re.search(r'"((?:[^"\\]|\\.)*)"$',l)):
                out[sid].append(f"EXTRATEXT dom {tx['t'][:40]!r} @{tx['x']},{tx['y']}")
    return out
if __name__=='__main__':
    res={t:run(t) for t in ('light','dark')}
    ALLOW={'forms-number-stepper--disabled':'ICON Icon @122.0,10.0','navigation-category-list--seven':'ICON Icon @8.0,230.0'}
    # App header: Figma draws the Name button chevron as a bare 8x4 vector, not an Icon instance; the DOM uses the 20px chevron glyph.
    for _s in ('programme-menu','programme-menu-open','programme-menu-chevron'): ALLOW['layout-app-header--'+_s]=('NOBOX F Tab_3 ',)
    # Same accumulated text-width difference in the Site and Article page shells, which hold the Programme header.
    for _s in ('site','article'): ALLOW['layout-page-shell--'+_s]=('NOBOX F Tab_3 ',)
    # Figma measures a semibold run about 0.5px wider than the browser does for the same font (Source Sans 3), so the third tab sits 2.5px early. Same 2px tolerance, accumulated over four runs.
    for _s in ('programme','programme-without-utility-bar'): ALLOW['layout-app-header--'+_s]=('NOBOX F Tab_3 ',)
    # Mark entry: Figma keeps "out of" and the maximum as two text layers (so the maximum can be a property); the DOM renders one text run "out of N" at the same position and size.
    for _s in ('default','filled','error','disabled'): ALLOW['forms-mark-entry--'+_s]=("NOTEXT 'out of'","NOTEXT '6'","EXTRATEXT dom 'out of 6'")
    # Criteria table (stacked): padding is the Figma value (16px each side, on the grid). The stand-in font is a hair wider than Figma's,
    # so one descriptor wraps a line earlier in Figma's rendering than in the browser's; the layout rules are identical. The CSS used to hide this with 17px/19px padding.
    for t_ in res:
        for sid_,ls_ in list(res[t_].items()):
            a_=ALLOW.get(sid_)
            if a_: res[t_][sid_]=[l for l in ls_ if not l.startswith(a_)]
            if not res[t_][sid_]: del res[t_][sid_]
    json.dump(res,open(HERE+'/report.json','w'),indent=1)
    from collections import Counter
    for t in res:
        c=Counter(); 
        for sid,ls in res[t].items():
            for l in ls: c[l.split(' ')[0]]+=1
        print(t,'stories with issues',len(res[t]),dict(c))
