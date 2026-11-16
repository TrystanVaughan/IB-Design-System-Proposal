const CH = __CHUNK__;
const vars = await figma.variables.getLocalVariablesAsync('COLOR');
const byId = {}; vars.forEach(v => byId[v.id] = v);
const hex = c => '#' + [c.r, c.g, c.b].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('');
const tok = p => { if (!p || p.visible === false) return null; if (p.type !== 'SOLID') return p.type; const b = p.boundVariables && p.boundVariables.color; const v = b && byId[b.id]; const o = p.opacity === undefined || p.opacity === 1 ? '' : '@' + Math.round(p.opacity * 100); return (v ? v.name : hex(p.color)) + o; };
const r = n => Math.round(n * 2) / 2;
const pg = figma.root.children.find(p => p.name.startsWith('08')); await pg.loadAsync();
const out = {};
for (const comp of CH) {
  const set = await figma.getNodeByIdAsync(comp.n);
  const defs = set.type === 'COMPONENT_SET' ? set.componentPropertyDefinitions : null;
  for (const [sid, diff] of comp.s) {
    let inst = null;
    try {
      let variant = set;
      if (set.type === 'COMPONENT_SET') {
        const want = {}; for (const [k, d] of Object.entries(defs)) if (d.type === 'VARIANT') want[k] = diff[k] !== undefined ? diff[k] : d.defaultValue;
        variant = set.children.find(c => Object.entries(want).every(([k, v]) => c.variantProperties && c.variantProperties[k] === v));
        if (!variant) { out[comp.c + '|' + sid] = ['NO VARIANT ' + JSON.stringify(want)]; continue; }
      }
      inst = variant.createInstance(); pg.appendChild(inst); inst.x = -99999; inst.y = -99999;
      const ip = inst.componentProperties, set2 = {};
      for (const [k, v] of Object.entries(ip)) { const base = k.split('#')[0]; if ((v.type === 'BOOLEAN' || v.type === 'TEXT') && diff[base] !== undefined) set2[k] = diff[base]; }
      if (Object.keys(set2).length) inst.setProperties(set2);
      const root = inst.absoluteBoundingBox; const L = [];
      L.push('R ' + r(root.width) + ' ' + r(root.height));
      const walk = (n, d) => {
        if (n.visible === false || n.opacity === 0) return;
        const bb = n.absoluteBoundingBox; if (!bb) return;
        const x = r(bb.x - root.x), y = r(bb.y - root.y), w = r(bb.width), h = r(bb.height);
        const isIcon = /^Icon\b|^Icon\//.test(n.name) && n.type === 'INSTANCE' && d > 0;
        if (n.type === 'TEXT') {
          if (!n.characters) return;
          const f = n.fills !== figma.mixed && n.fills[0] ? tok(n.fills[0]) : '?';
          const lh = n.lineHeight && n.lineHeight.unit === 'PIXELS' ? n.lineHeight.value : (n.lineHeight && n.lineHeight.unit === 'PERCENT' ? n.lineHeight.value * n.fontSize / 100 : 'A');
          const ls = n.letterSpacing && n.letterSpacing.value ? n.letterSpacing.unit + n.letterSpacing.value : 0;
          L.push(['T', x, y, w, h, n.fontSize, n.fontWeight, lh, ls, n.textCase === 'ORIGINAL' ? '' : n.textCase, n.textDecoration === 'NONE' ? '' : n.textDecoration, f, JSON.stringify(n.characters)].join(' '));
          return;
        }
        if (isIcon) {
          const v = n.findOne(c => c.type === 'VECTOR' || c.type === 'BOOLEAN_OPERATION' || c.type === 'ELLIPSE' || c.type === 'RECTANGLE' || c.type === 'LINE');
          let t = '';
          if (v) { const s = v.strokes && v.strokes[0] ? 'S:' + tok(v.strokes[0]) : ''; const fl = v.fills !== figma.mixed && v.fills && v.fills[0] ? 'F:' + tok(v.fills[0]) : ''; t = s + ' ' + fl; }
          L.push(['I', x, y, w, h, n.name.replace(/\s+/g, '_'), t].join(' ')); return;
        }
        const fl = n.fills !== figma.mixed && n.fills && n.fills.length ? tok(n.fills[n.fills.length - 1]) : null;
        const st = n.strokes && n.strokes.length ? tok(n.strokes[0]) : null;
        let rad = 0; if ('cornerRadius' in n) rad = n.cornerRadius === figma.mixed ? [n.topLeftRadius, n.topRightRadius, n.bottomRightRadius, n.bottomLeftRadius].join(',') : n.cornerRadius;
        const sw = st ? (n.strokeWeight === figma.mixed ? [n.strokeTopWeight, n.strokeRightWeight, n.strokeBottomWeight, n.strokeLeftWeight].join(',') : n.strokeWeight) : 0;
        const ef = n.effects && n.effects.filter(e => e.visible !== false).map(e => e.type[0] + (e.type.includes('SHADOW') ? [e.offset.x, e.offset.y, e.radius, e.spread || 0].join(',') : '')).join(';');
        if (fl || st || ef) L.push(['F', x, y, w, h, rad, sw, fl || '-', st || '-', n.opacity < 1 ? r(n.opacity * 100) : '', ef || '', n.name.replace(/\s+/g, '_')].join(' '));
        if ('children' in n) for (const c of n.children) walk(c, d + 1);
      };
      walk(inst, 0);
      out[comp.c + '|' + sid] = L;
    } catch (e) { out[comp.c + '|' + sid] = ['ERR ' + e.message]; }
    finally { if (inst) inst.remove(); }
  }
}
return out;
