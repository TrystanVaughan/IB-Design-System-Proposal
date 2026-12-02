import json, os
from playwright.sync_api import sync_playwright
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','dist')+os.sep   # repo dist/
K='file:///home/claude/work/kendo-spike/node_modules/@progress/kendo-theme-default/dist/default-main.css'
tpl=open('harness.html').read()
def make(name,bridge,found):
    h=tpl.replace('KENDO',K).replace('TOKENS','file://'+D+'tokens.css').replace('FOUND','file://'+D+'foundations.css')
    b=''
    if bridge: b+=f'<link rel="stylesheet" href="file://{D}kendo-bridge.css">'
    if found: b+=f'<link rel="stylesheet" href="file://{D}kendo-bridge-foundations.css">'
    open(name+'.html','w').write(h.replace('BRIDGE',b)); return name
cfgs=[('base',0,0),('bridge',1,0),('bridge-f',1,1)]
res={}
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files'])
    for n,b,f in cfgs:
        make(n,b,f)
        for th in ['light','dark']:
            pg=br.new_page(viewport={'width':1100,'height':900})
            pg.goto(f'file:///home/claude/work/kendo-harness/{n}.html')
            pg.evaluate(f"document.documentElement.dataset.theme='{th}'")
            pg.wait_for_timeout(300)
            pg.screenshot(path=f'{n}-{th}.png',full_page=True)
            res[f'{n}-{th}']=pg.evaluate("""()=>{const out={};document.querySelectorAll('body *').forEach(e=>{const s=getComputedStyle(e);
              for(const k of ['color','backgroundColor','borderTopColor']){const v=s[k];if(v&&!v.includes('0, 0, 0, 0'))out[v]=(out[v]||0)+1}});return out}""")
            pg.close()
json.dump(res,open('colours.json','w'))
tok=open(D+'tokens.css').read()
