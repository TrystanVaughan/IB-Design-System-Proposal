import http.server, socketserver, threading, sys, json
from functools import partial
from playwright.sync_api import sync_playwright
SB='/home/claude/colour-tokens/angular-starter/dist/storybook'
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=socketserver.ThreadingTCPServer(('127.0.0.1',0),partial(Q,directory=SB)); port=srv.server_address[1]
threading.Thread(target=srv.serve_forever,daemon=True).start()
theme, part, nparts, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
ids=[m['id'] for m in json.load(open('/tmp/figma_audit/manifest.json'))]
ids=ids[part::nparts]
js=open('/tmp/figma_audit/domx.js').read()
import sys; sys.path.insert(0,'/tmp/figma_audit')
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
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1240,'height':900})
    for sid in ids:
        try:
            pg.goto(f'http://127.0.0.1:{port}/iframe.html?id={sid}&viewMode=story&globals=theme:{theme}')
            pg.wait_for_selector('#storybook-root > *', timeout=15000); pg.wait_for_timeout(700)
            res[sid]=pg.evaluate(js, W.get(sid))
        except Exception as e: res[sid]={'err':str(e)[:200]}
    b.close()
json.dump(res,open(out,'w'))
