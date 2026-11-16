import re
P='/home/claude/colour-tokens/scripts/stories_extra.py'
def replace_entry(name,new):
    s=open(P).read()
    m=re.search(r"^  '"+re.escape(name)+r"': dict\(.*?(?=^  '[^']+': dict\(|^\}\)|^\}\n|^LINKS|\Z)",s,flags=re.S|re.M)
    assert m, name
    s=s[:m.start()]+new.rstrip('\n')+'\n'+s[m.end():]
    open(P,'w').write(s)
