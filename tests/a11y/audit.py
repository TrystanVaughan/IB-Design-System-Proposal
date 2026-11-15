import json,sys
from playwright.sync_api import sync_playwright
AXE=open('node_modules/axe-core/axe.min.js').read()
NL='http://127.0.0.1:8765/index.html'
ROUTES=['#/welcome','#/dashboard','#/catalogue','#/course/c1','#/course/c1/lesson/c1-l5','#/course/c1/quiz','#/course/c8/quiz/results','#/progress','#/certificate/c8','#/community','#/community/thread/t1','#/lead/courses','#/lead/create','#/lead/analytics','#/settings','#/page/about','#/nothing/here']
TARGETS=[('F',  'http://127.0.0.1:8772/index.html', ['']),('NG', 'http://127.0.0.1:8770/index.html', ['']),('NL', NL, ROUTES)]
SPACING="*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}"
res=[]
def axe(page):
    page.evaluate(AXE)
    r=page.evaluate("axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}}).then(r=>r.violations.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length,help:v.help,ex:v.nodes.slice(0,2).map(n=>n.target.join(' '))})))")
    return r
def overflow(page):
    return page.evaluate("()=>({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth})")
def clipped(page):
    return page.evaluate("""()=>[...document.querySelectorAll('body *')].filter(e=>{const s=getComputedStyle(e);return (s.overflow==='hidden'||s.overflowY==='hidden')&&e.scrollHeight>e.clientHeight+2&&e.clientHeight>0&&e.textContent.trim().length>0&&s.display!=='inline'}).slice(0,5).map(e=>e.tagName+'.'+(e.className||'').toString().slice(0,40))""")
def seed(ctx,page):
    page.goto(NL); page.reload()
    page.evaluate("()=>{const k='northlight-learning.v1';const s=JSON.parse(localStorage.getItem(k));s.onboarded=true;s.role='lead';localStorage.setItem(k,JSON.stringify(s))}")
with sync_playwright() as p:
    b=p.chromium.launch()
    for name,base,routes in TARGETS:
        for mode in ['light','dark','w640','w320','rtl','spacing','forced','text200']:
            vp={'width':1280,'height':900}
            if mode=='w640': vp={'width':640,'height':900}
            if mode=='w320': vp={'width':320,'height':800}
            ctx=b.new_context(viewport=vp,color_scheme='dark' if mode=='dark' else 'light',forced_colors='active' if mode=='forced' else None,reduced_motion='reduce')
            page=ctx.new_page(); errs=[]
            page.on('pageerror',lambda e:errs.append(str(e)))
            page.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'license' not in m.text.lower() else None)
            if name=='NL': seed(ctx,page)
            for r in routes:
                (page.goto(base+'#/page/help'),page.reload()) if name=='NL' else None
                page.goto(base+r); page.wait_for_timeout(350)
                if mode=='rtl': page.evaluate("document.documentElement.setAttribute('dir','rtl')"); page.wait_for_timeout(100)
                if mode=='text200': page.add_style_tag(content='html{font-size:200%!important}'); page.wait_for_timeout(150)
                if mode=='spacing': page.add_style_tag(content=SPACING); page.wait_for_timeout(100)
                if mode=='dark': page.evaluate("document.documentElement.setAttribute('data-theme','dark')"); page.wait_for_timeout(150)
                row={'t':name,'route':r or '/','mode':mode,'overflow':overflow(page)}
                if mode in('light','dark'): row['axe']=axe(page)
                if mode=='text200': page.add_style_tag(content='html{font-size:200%!important}'); page.wait_for_timeout(150)
                if mode=='spacing': row['clipped']=clipped(page)
                if mode in('rtl','forced','w320') and (r in('','#/dashboard','#/catalogue','#/course/c1')):
                    page.screenshot(path=f'shots/{name}_{mode}_{(r or "home").replace("#/","").replace("/","-")}.png')
                res.append(row)
            if errs: res.append({'t':name,'mode':mode,'errors':errs[:5]})
            ctx.close()
    b.close()
json.dump(res,open('results.json','w'))
print(len(res))
