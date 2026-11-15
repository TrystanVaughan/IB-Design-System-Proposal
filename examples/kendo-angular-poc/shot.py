from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg=b.new_page(viewport={'width':900,'height':1000}); errs=[]
    pg.on('console',lambda m: errs.append(m.text[:140]) if m.type in('error','warning') else None)
    pg.goto('http://localhost:4300/'); pg.wait_for_timeout(1500); pg.evaluate("()=>{document.querySelectorAll('body div').forEach(e=>{if(/license key/i.test(e.textContent)&&!e.querySelector('kendo-grid')&&!e.closest('app-root')){let t=e;while(t.parentElement&&t.parentElement!==document.body)t=t.parentElement;t.remove()}})}")
    for th in ['light','dark']:
        pg.evaluate(f"document.documentElement.dataset.theme='{th}'")
        pg.click('kendo-dropdownlist'); pg.wait_for_timeout(500)
        pop=pg.evaluate("()=>{const e=document.querySelector('.k-popup');if(!e)return null;const c=e.closest('.k-animation-container');const s=getComputedStyle(c||e);return {z:s.zIndex,pos:s.position,bg:getComputedStyle(e).backgroundColor}}")
        pg.screenshot(path=f'ng-{th}-popup.png'); pg.keyboard.press('Escape')
        pg.focus('kendo-textbox input'); pg.keyboard.press('Tab'); pg.wait_for_timeout(200)
        ring=pg.evaluate("()=>{const e=document.activeElement;const s=getComputedStyle(e);return [e.className.slice(0,40),s.outline,s.boxShadow.slice(0,80)]}")
        pg.click('text=Open dialog'); pg.wait_for_timeout(500)
        dz=pg.evaluate("()=>{const w=document.querySelector('.k-window');return w?getComputedStyle(w).zIndex+' / overlay '+getComputedStyle(document.querySelector('.k-overlay')).zIndex:null}")
        pg.screenshot(path=f'ng-{th}-dialog.png'); pg.evaluate("()=>document.querySelector('.k-actions button').click()"); pg.wait_for_timeout(300)
        print(th,'popup',pop,'| focus',ring,'| dialog z',dz)
    print([e for e in errs][:5])
