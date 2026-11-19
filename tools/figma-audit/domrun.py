import os as _os
HERE=_os.path.dirname(_os.path.abspath(__file__)); REPO=_os.path.abspath(_os.path.join(HERE,'..','..'))
import http.server, socketserver, threading, sys, json
from functools import partial
from playwright.sync_api import sync_playwright
SB=REPO+'/angular-starter/dist/storybook'
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=socketserver.ThreadingTCPServer(('127.0.0.1',0),partial(Q,directory=SB)); port=srv.server_address[1]
threading.Thread(target=srv.serve_forever,daemon=True).start()
theme, part, nparts, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
ids=[m['id'] for m in json.load(open(HERE+'/manifest.json'))]
ids=ids[part::nparts]
js=open(HERE+'/domx.js').read()
import sys; sys.path.insert(0,HERE)
from decode import load,slug
m_,F_=load()
W={}
for e in m_:
    for x in (slug(e['story']), e['id'].split('--')[-1]):
        k=e['component']+'|'+x
        if k in F_:
            W[e['id']]=float(F_[k][0].split(' ')[1]); break
res={}
with sync_playwright() as p:
    b=p.chromium.launch(args=['--font-render-hinting=none','--disable-lcd-text']); pg=b.new_page(viewport={'width':1400,'height':900})
    for sid in ids:
      for attempt in (1, 2):   # parallel browsers can time out under load; one retry
        try:
            pg.goto(f'http://127.0.0.1:{port}/iframe.html?id={sid}&viewMode=story&globals=theme:{theme}')
            pg.add_style_tag(content='html:root{--font-sans:"Source Sans 3",sans-serif !important}')   # the audit always measures the Figma file's font, never an installed Myriad Pro
            pg.wait_for_selector('#storybook-root > *', timeout=15000); pg.evaluate('document.fonts.ready.then(()=>1)'); pg.wait_for_function("[...document.querySelectorAll('#storybook-root ds-icon, #storybook-root .ds-icon')].every(e=>e.querySelector('svg'))", timeout=5000); pg.wait_for_timeout(1500)
            res[sid]=pg.evaluate(js, W.get(sid))
            if pg.evaluate('''[...document.fonts].some(f => f.family.replace(/"/g, '') === 'Source Sans 3' && f.status === 'loaded')'''): break
            res[sid]={'err':'Source Sans 3 not loaded'}
        except Exception as e: res[sid]={'err':str(e)[:200]}
    b.close()
json.dump(res,open(out,'w'))
