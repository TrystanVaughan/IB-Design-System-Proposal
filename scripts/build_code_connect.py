#!/usr/bin/env python3
"""Generate Figma Code Connect templates (parserless .figma.ts) for every ds-* component.

Reads scripts/components_manifest.py (Figma node + property types) and the generated Angular components
(input names and their TypeScript unions), and writes code-connect/<slug>.figma.ts. Each template maps the Figma
properties that have a matching input to that input; options the code does not offer are left out of the mapping.
Publishing needs the Figma file published as a library: `npx figma connect publish` (Organization or Enterprise plan).
"""
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import components_manifest as M
FILE = 'UGZuKne5bQ3y78xC8TP6am'
DS = os.path.join(ROOT, 'angular-starter', 'src', 'app', 'ds')
OUT = os.path.join(ROOT, 'code-connect')
os.makedirs(OUT, exist_ok=True)
PRODUCTS = [d for d in os.listdir(os.path.join(ROOT, 'products'))] if os.path.isdir(os.path.join(ROOT, 'products')) else []
for f in os.listdir(OUT):
    if f.endswith('.figma.ts') and not any(f.startswith(d + '-') for d in PRODUCTS): os.remove(os.path.join(OUT, f))   # product templates come from build_product_components.py
def slug(n): return re.sub(r'[^a-z0-9]+', '-', n.lower()).strip('-')
INPUT = re.compile(r'/\*\* Figma property "(.+?)"\. \*/\s*@Input\(\) (\w+): (.+?) = ', re.S)
count = 0
for c in M.COMPONENTS:
    s = slug(c['name']); path = os.path.join(DS, s + '.ts')
    if not os.path.exists(path): print('skip (no component file):', c['name']); continue
    src = open(path).read()
    cls = re.search(r'export class (\w+)', src).group(1); sel = re.search(r"selector: '([^']+)'", src).group(1)
    lines, attrs = [], []
    for fig, name, ty in INPUT.findall(src):
        p = c['props'].get(fig)
        if not p: continue
        v = re.sub(r'\W', '_', name)
        if p['type'] == 'VARIANT':
            opts = re.findall(r'"([^"]+)"', ty)
            if len(opts) < 2: continue
            figma_opts = p.get('options') or opts
            if set(figma_opts) - set(opts):
                # Some Figma values are real CSS states (Hover, Focus, Pressed), not inputs. Map them to nothing and leave the attribute out.
                mp = ', '.join(f"{json.dumps(o)}: {json.dumps(o if o in opts else '')}" for o in figma_opts)
                lines.append(f"const {v} = instance.getEnum({json.dumps(fig)}, {{ {mp} }})"); attrs.append(f"${{{v} ? '{name}=\"' + {v} + '\"' : ''}}")
            else:
                mp = ', '.join(f"{json.dumps(o)}: {json.dumps(o)}" for o in opts)
                lines.append(f"const {v} = instance.getEnum({json.dumps(fig)}, {{ {mp} }})"); attrs.append(f'{name}="${{{v}}}"')
        elif p['type'] == 'BOOLEAN':
            lines.append(f"const {v} = instance.getBoolean({json.dumps(fig)})"); attrs.append(f'[{name}]="${{{v}}}"')
        elif p['type'] == 'TEXT':
            lines.append(f"const {v} = instance.getString({json.dumps(fig)})"); attrs.append(f'{name}="${{{v}}}"')
    body = ' '.join(attrs)
    node = c['figma_node'].replace(':', '-')
    code = f"""// url=https://www.figma.com/design/{FILE}/IB-Design-System-Proposal?node-id={node}
// source=https://github.com/TrystanVaughan/IB-Design-System-Proposal/blob/main/angular-starter/src/app/ds/{s}.ts
// component={cls}
import figma from 'figma'
const instance = figma.selectedInstance
{chr(10).join(lines)}

export default {{
  example: figma.code`<{sel} {body} />`,
  imports: ["import {{ {cls} }} from './ds/{s}'"],
  id: {json.dumps(s)},
  metadata: {{ nestable: true }},
}}
"""
    open(os.path.join(OUT, s + '.figma.ts'), 'w').write(code); count += 1
json.dump({"codeConnect": {"include": ["code-connect/**/*.figma.ts"]}}, open(os.path.join(ROOT, 'figma.config.json'), 'w'), indent=2)
json.dump({"compilerOptions": {"types": ["@figma/code-connect/figma-types"], "strict": True, "noEmit": True}}, open(os.path.join(OUT, 'tsconfig.json'), 'w'), indent=2)
print('wrote', count, 'templates to code-connect/')
