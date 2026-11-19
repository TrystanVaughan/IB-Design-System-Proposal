(W) => {
  const cv = document.createElement('canvas'); cv.width = cv.height = 1; const cx = cv.getContext('2d', { willReadFrequently: true });
  const hex = s => { if (!s || s === 'none' || s === 'transparent') return null; cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = s; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; if (d[3] === 0) return null; const h = '#' + [d[0], d[1], d[2]].map(x => x.toString(16).padStart(2, '0')).join(''); return d[3] < 255 ? h + '@' + Math.round(d[3] / 2.55) : h; };
  const r1 = n => Math.round(n * 2) / 2;
  let rootEl = document.querySelector('#storybook-root') || document.body;
  let el = rootEl.firstElementChild;
  while (el && ['contents', 'inline'].includes(getComputedStyle(el).display) && el.firstElementChild) el = el.firstElementChild;
  if (!el) return { err: 'no root' };
  const sw0 = el.style.width; el.style.width = 'max-content'; const nat = el.getBoundingClientRect(); const natW = r1(nat.width), natH = r1(nat.height); el.style.width = W ? W + 'px' : sw0;
  const rb = el.getBoundingClientRect();
  const rel = b => ({ x: r1(b.left - rb.left), y: r1(b.top - rb.top), w: r1(b.width), h: r1(b.height) });
  const out = { root: { w: r1(rb.width), h: r1(rb.height), nw: natW, nh: natH, tag: el.tagName.toLowerCase() }, boxes: [], texts: [], icons: [] };
  const all = [el, ...el.querySelectorAll('*')];
  for (const e of all) {
    const cs = getComputedStyle(e);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    { const dt = e.closest('details:not([open])'); if (dt && e !== dt && !e.closest('summary')) continue; }
    const b = e.getBoundingClientRect();
    const tag = e.tagName.toLowerCase();
    { const ps = getComputedStyle(e, '::after'); const mi = ps.maskImage && ps.maskImage !== 'none' ? ps.maskImage : ps.webkitMaskImage;
      if (mi && mi !== 'none' && ps.opacity !== '0' && ps.display !== 'none' && parseFloat(ps.width) > 0) {   // icon drawn as a CSS mask (Select chevron)
        const w = parseFloat(ps.width), h = parseFloat(ps.height), r0 = rel(b); out.icons.push({ ...r0, x: r1(r0.x + (r0.w - w) / 2), y: r1(r0.y + (r0.h - h) / 2), w: r1(w), h: r1(h), stroke: hex(ps.backgroundColor), fill: null, color: hex(ps.backgroundColor), sw: '', cls: 'mask-icon', glyph: null }); } }
    if (tag === 'svg' || e.closest('svg') && tag !== 'svg') {
      if (tag === 'svg') {
        const p = e.querySelector('path,circle,rect,line,polyline,polygon');
        const pc = p ? getComputedStyle(p) : cs;
        out.icons.push({ ...rel(b), stroke: hex(pc.stroke) , fill: hex(pc.fill), color: hex(cs.color), sw: pc.strokeWidth, cls: (e.getAttribute('class') || '') + ' ' + (e.parentElement ? e.parentElement.className : ''), glyph: e.getAttribute('data-icon') || null });
      }
      continue;
    }
    if (b.width === 0 && b.height === 0) continue;
    const bw = [cs.borderTopWidth, cs.borderRightWidth, cs.borderBottomWidth, cs.borderLeftWidth].map(parseFloat);
    const bc = [cs.borderTopColor, cs.borderRightColor, cs.borderBottomColor, cs.borderLeftColor].map(hex);
    const bs = [cs.borderTopStyle, cs.borderRightStyle, cs.borderBottomStyle, cs.borderLeftStyle];
    out.boxes.push({ ...rel(b), tag, cls: (e.getAttribute('class') || '').slice(0, 60), bg: hex(cs.backgroundColor), bw: bw.map((w, i) => bs[i] === 'none' ? 0 : w), bc, rad: [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].map(parseFloat), sh: cs.boxShadow === 'none' ? '' : cs.boxShadow, op: cs.opacity, img: cs.backgroundImage !== 'none' });
    if ((tag === 'input' && !['checkbox','radio','button','submit','range'].includes(e.type)) || tag === 'textarea') {
      const txt = e.value || e.getAttribute('placeholder') || '';
      if (txt) { const pc = e.value ? cs : getComputedStyle(e, '::placeholder'); const rr0 = rel(b); if (tag === 'input') { const l = parseFloat(cs.borderLeftWidth) + parseFloat(cs.paddingLeft), r = parseFloat(cs.borderRightWidth) + parseFloat(cs.paddingRight); rr0.x = r1(rr0.x + l); rr0.w = r1(rr0.w - l - r); } if (tag === 'textarea') { rr0.x = r1(rr0.x + parseFloat(cs.borderLeftWidth) + parseFloat(cs.paddingLeft)); rr0.y = r1(rr0.y + parseFloat(cs.borderTopWidth) + parseFloat(cs.paddingTop)); rr0.h = parseFloat(cs.lineHeight) || rr0.h; } out.texts.push({ ...rr0, t: txt, fs: parseFloat(cs.fontSize), fw: +cs.fontWeight, lh: parseFloat(cs.lineHeight) || cs.lineHeight, ls: parseFloat(cs.letterSpacing) || 0, tt: cs.textTransform, td: '', c: hex(pc.color), input: 1 }); }
    }
  }
  const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = tw.nextNode())) {
    const t = n.textContent.replace(/\s+/g, ' ').trim();
    if (!t) continue;
    const pe = n.parentElement; if (!pe || pe.closest('svg,script,style,.ds-sr-only')) continue;   // visually hidden text is for assistive technology, not the picture
    const cs = getComputedStyle(pe);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    { const dt = pe.closest('details:not([open])'); if (dt && !pe.closest('summary')) continue; }
    const rg = document.createRange(); rg.selectNodeContents(n);
    const rr = rg.getBoundingClientRect(); if (!rr.width && !rr.height) continue;
    if ((cs.position === 'absolute' && cs.clip !== 'auto') || (rr.width <= 2 && rr.height <= 2) || cs.clipPath !== 'none' && cs.position === 'absolute') continue;
    let td = ''; for (let a = pe; a && a !== el.parentElement; a = a.parentElement) { const d = getComputedStyle(a).textDecorationLine; if (d && d !== 'none') { td = d; break; } }
    out.texts.push({ ...rel(rr), t, fs: parseFloat(cs.fontSize), fw: +cs.fontWeight, lh: parseFloat(cs.lineHeight) || cs.lineHeight, ls: parseFloat(cs.letterSpacing) || 0, tt: cs.textTransform, td, c: hex(cs.color), ff: cs.fontFamily.split(',')[0] });
  }
  return out;
}