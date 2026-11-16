"""Kendo dialogs vs the Figma Dialog (480, 24 padding, 1px edge) and Modal (560, footer rule) anatomy.
Expected numbers are the Figma truth in tools/figma-audit/f0.json (Dialog|destructive, Modal|md): positions relative to the
dialog's outer box, so a 1px edge is included for Dialog. Serve dist/angular-starter/browser on 8770 first."""
from playwright.sync_api import sync_playwright
J = """(()=>{const d=document.querySelector('.k-dialog');const o=d.getBoundingClientRect();
const r=e=>{const b=e.getBoundingClientRect();return [b.x-o.x,b.y-o.y,b.width,b.height].map(v=>Math.round(v*10)/10)};
const q=s=>d.querySelector(s);const cs=(e,p)=>getComputedStyle(e)[p];
const t=q('.k-dialog-title'), i=q('.k-dialog-titlebar-action .k-svg-icon, .k-dialog-titlebar-action .k-icon'), c=q('.k-dialog-content > *'),
 a=q('.k-dialog-actions'), b1=q('.k-dialog-actions .k-button:nth-child(1)'), b2=q('.k-dialog-actions .k-button:nth-child(2)');
return {size:[o.width,o.height].map(Math.round), title:[r(t)[0],Math.round((r(t)[1]+(r(t)[3]-parseFloat(cs(t,'lineHeight')))/2)*10)/10,cs(t,'fontSize'),cs(t,'fontWeight'),cs(t,'lineHeight')], icon:r(i), body:[r(c)[0],r(c)[1]], actions:[r(a)[1],cs(a,'borderTopWidth')],
 b1:[r(b1)[1],r(b1)[3]], b2:[r(b2)[1],r(b2)[3]], gap:Math.round((r(b2)[0]-(r(b1)[0]+r(b1)[2]))*10)/10, rightPad:Math.round((o.width-(r(b2)[0]+r(b2)[2]))*10)/10, radius:cs(d,'borderRadius')}})()"""
res = []
def check(n, c, d=''):
    res.append(bool(c)); print(('PASS ' if c else 'FAIL ') + n + (f'  [{d}]' if d and not c else ''))
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1280, 'height': 900}); pg.goto('http://127.0.0.1:8770/index.html'); pg.wait_for_timeout(800)
    trig = 'a[aria-label^="Actions for Fractions"]'
    pg.click(trig); pg.wait_for_timeout(250)
    for _ in range(5): pg.keyboard.press('ArrowDown')
    pg.keyboard.press('Enter'); pg.wait_for_timeout(400)
    m = pg.evaluate(J); print(m)
    check('Dialog is 480 wide, 12px radius', m['size'][0] == 480 and m['radius'] == '12px', m['size'])
    check('Dialog title 24/600/32 at 25,25', m['title'] == [25, 25, '24px', '600', '32px'], m['title'])
    check('Dialog close icon 20x20 at 425,35', m['icon'] == [425, 35, 20, 20], m['icon'])
    check('Dialog body starts at 25,81', m['body'] == [25, 81], m['body'])
    check('Dialog buttons at y145, 40 high, 12 gap, 25 from the right edge', m['b1'] == [145, 40] and m['b2'] == [145, 40] and m['gap'] == 12 and m['rightPad'] == 25, (m['b1'], m['gap'], m['rightPad']))
    check('Dialog has no footer rule', m['actions'][1] == '0px', m['actions'])
    pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
    pg.click(trig); pg.wait_for_timeout(250); pg.keyboard.press('ArrowDown'); pg.keyboard.press('Enter'); pg.wait_for_timeout(400)
    m = pg.evaluate(J); print(m)
    check('Modal is 560 wide, 12px radius', m['size'][0] == 560 and m['radius'] == '12px', m['size'])
    check('Modal title 20/600/28 at 24,22', m['title'] == [24, 22, '20px', '600', '28px'], m['title'])
    check('Modal close icon 20x20 at 506,26', m['icon'] == [506, 26, 20, 20], m['icon'])
    check('Modal body starts at 24,88', m['body'] == [24, 88], m['body'])
    check('Modal footer rule at y(height-73), buttons 16 below it, 8 gap, 24 from the right', m['actions'] == [m['size'][1] - 73, '1px'] and m['b1'][0] == m['size'][1] - 56 and m['gap'] == 8 and m['rightPad'] == 24, (m['actions'], m['b1'], m['gap'], m['rightPad']))
    pg.click('.k-dialog-actions .k-button >> nth=0'); pg.wait_for_timeout(300)
    SJ = J.replace("const t=q('.k-dialog-title')","const t=q('.k-dialog-title')")  # reuse helper scope
    SEARCH = '''(()=>{const d=document.querySelector('.k-dialog');const o=d.getBoundingClientRect();const R=e=>{const b=e.getBoundingClientRect();return [b.x-o.x,b.y-o.y,b.width,b.height].map(v=>Math.round(v*10)/10)};const q=s=>d.querySelector(s);const g=s=>{const e=q(s);return e&&R(e)};
    return {size:[o.width,o.height],head:g('.ds-sm__head'),field:g('.ds-sm__field'),close:g('.ds-sm__close'),group:g('.ds-sm__group'),rowicon:g('.ds-sm__row ds-icon'),rowt:g('.ds-sm__t'),pill:g('.ds-pill'),hints:g('.ds-sm__hints'),eicon:g('.ds-sm__empty ds-icon'),etitle:g('.ds-sm__etitle'),ebody:g('.ds-sm__ebody'),ebtn:g('.ds-sm__empty .k-button')}})()'''
    pg.click('button:has-text("Search") >> nth=0'); pg.wait_for_timeout(300); pg.keyboard.type('forces'); pg.wait_for_timeout(200)
    m = pg.evaluate(SEARCH); print(m)
    check('Search is 640 wide, header 73 high with the field at 24,16 (515x40)', m['size'][0] == 640 and m['head'] == [0, 0, 640, 73] and m['field'] == [24, 16, 515, 40], (m['head'], m['field']))
    check('Search Close at x567', m['close'][0] == 567, m['close'])
    check('Search group label at y89, row icon 32,118, row text x68, type pill ends at 608', m['group'][1] == 89 and m['rowicon'][:2] == [32, 118] and m['rowt'][0] == 68 and round(m['pill'][0] + m['pill'][2]) == 608, (m['group'], m['rowicon'], m['pill']))
    check('Search hints bar is 36 high at the bottom', m['hints'][3] == 36 and m['hints'][1] + 36 == m['size'][1], m['hints'])
    pg.fill('#q', 'zzzz'); pg.wait_for_timeout(200); m = pg.evaluate(SEARCH); print(m)
    check('Search no-results is 397 high, icon 137, title 181, body 221, button 257', m['size'][1] == 397 and m['eicon'][1] == 137 and m['etitle'][1] == 181 and m['ebody'][1] == 221 and m['ebtn'][1] == 257 and m['ebtn'][3] == 40, (m['size'], m['eicon'], m['etitle'], m['ebody'], m['ebtn']))
    b.close()
print(f'{sum(res)} of {len(res)} checks passed')
