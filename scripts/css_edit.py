"""Small helper for the Figma parity pass: drop rules from styles.css by selector regex, then append new CSS."""
import re,sys
P='/home/claude/colour-tokens/angular-starter/src/styles.css'
def split_rules(css):
    out=[];i=0;n=len(css);start=0;depth=0
    while i<n:
        if css.startswith('/*',i):
            j=css.index('*/',i)+2
            if depth==0: out.append(('c',css[start:j])); start=j
            i=j; continue
        ch=css[i]
        if ch=='{': depth+=1
        elif ch=='}':
            depth-=1
            if depth==0: out.append(('r',css[start:i+1])); start=i+1
        i+=1
    if start<n: out.append(('c',css[start:]))
    return out
def drop(css,pattern):
    """remove top-level rules whose selector list has any selector matching regex pattern (anchored at selector start)."""
    rx=re.compile(pattern); res=[]; removed=0
    for kind,txt in split_rules(css):
        if kind=='r' and not txt.lstrip().startswith('@'):
            sel=txt.split('{',1)[0].strip()
            sels=[s.strip() for s in sel.split(',')]
            keep=[s for s in sels if not rx.match(s)]
            if len(keep)==0: removed+=1; continue
            if len(keep)<len(sels): txt=txt.replace(sel,', '.join(keep),1)
        res.append(txt)
    return ''.join(res),removed
def apply(drop_patterns,new_css,marker):
    css=open(P).read()
    css=re.sub(r'\n?/\* ===== '+re.escape(marker)+r' ===== \*/.*?/\* ===== end '+re.escape(marker)+r' ===== \*/\n?','\n',css,flags=re.S)
    tot=0
    for pat in drop_patterns:
        css,r=drop(css,pat); tot+=r
    css=css.rstrip()+f'\n\n/* ===== {marker} ===== */\n{new_css.strip()}\n/* ===== end {marker} ===== */\n'
    open(P,'w').write(css); print('removed',tot,'old rules; appended',marker)
