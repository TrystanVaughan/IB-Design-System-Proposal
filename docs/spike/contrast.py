from playwright.sync_api import sync_playwright
JS="""()=>{
const cv=document.createElement('canvas');cv.width=cv.height=1;const cx=cv.getContext('2d',{willReadFrequently:true});const P=c=>{cx.clearRect(0,0,1,1);cx.fillStyle='#000';cx.fillStyle=c;cx.fillRect(0,0,1,1);const d=cx.getImageData(0,0,1,1).data;return {r:d[0],g:d[1],b:d[2],a:/(^rgba?\\(.*,\\s*0\\)$)|transparent/.test(c)?0:1}};
const L=c=>{const f=x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)};return .2126*f(c.r)+.7152*f(c.g)+.0722*f(c.b)};
const bg=e=>{let layers=[];while(e){const c=P(getComputedStyle(e).backgroundColor);if(c.a>0){layers.push(c);if(c.a>=1)break}e=e.parentElement}
 let base={r:255,g:255,b:255,a:1};if(!layers.length||layers[layers.length-1].a<1)layers.push(base);
 let out=layers.pop();while(layers.length){const t=layers.pop();out={r:t.r*t.a+out.r*(1-t.a),g:t.g*t.a+out.g*(1-t.a),b:t.b*t.a+out.b*(1-t.a),a:1}}return out};
const res=[];
document.querySelectorAll('body *').forEach(e=>{const t=[...e.childNodes].filter(n=>n.nodeType==3&&n.textContent.trim()).map(n=>n.textContent.trim()).join(' ')||(e.tagName=='INPUT'&&e.value?e.value:'');
 if(!t||e.disabled)return;const s=getComputedStyle(e);const fg=P(s.color);const b=bg(e);
 const l1=L(fg),l2=L(b);const cr=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);
 res.push([t.slice(0,20),e.className.toString().split(' ').slice(0,3).join('.'),+cr.toFixed(2)])});return res}"""
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files'])
    for th in ['light','dark']:
        pg=br.new_page(); pg.goto('file:///home/claude/work/kendo-harness/bridge-f.html'); pg.evaluate(f"document.documentElement.dataset.theme='{th}'")
        r=pg.evaluate(JS); bad=[x for x in r if x[2]<4.5]
        print(th,len(r),'checked',len(bad),'below 4.5'); [print('  ',x) for x in bad]
