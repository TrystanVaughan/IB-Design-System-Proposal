#!/usr/bin/env python3
"""Generate standalone Angular components (angular-starter/src/app/ds/) from dist/system.json + the
hand-written template registry in build_stories.py / stories_extra.py.

One component per system.json entry: selector ds-<name>, class Ds<Name>, one typed @Input() per Figma
property (camelCased). Storybook stories (build_stories.py) and the IA renderer both use these, so the
code a story shows is the code an app uses. Run after build.py:  python3 scripts/build_components.py
"""
import json, os, re
from control_flow import to_control_flow
from build_stories import REGISTRY, INTERACTION, ROOT, js

OUT = os.path.join(ROOT, 'angular-starter', 'src', 'app', 'ds')

def camel(k):
    w = re.findall(r'[A-Za-z0-9]+', k)
    return w[0].lower() + ''.join(x.capitalize() for x in w[1:])
def kebab(n): return re.sub(r'[^a-z0-9]+', '-', n.lower()).strip('-')
def pascal(n): return ''.join(x.capitalize() for x in re.findall(r'[A-Za-z0-9]+', n))

def split_top(s, sep=','):
    out, depth, cur, q = [], 0, '', None
    for ch in s:
        if q:
            cur += ch
            if ch == q: q = None
            continue
        if ch in '\'"`': q = ch; cur += ch; continue
        if ch in '([{': depth += 1
        elif ch in ')]}': depth -= 1
        if ch == sep and depth == 0: out.append(cur); cur = ''
        else: cur += ch
    if cur.strip(): out.append(cur)
    return out

def inputs_for(c, spec):
    """[(figma name, input name, ts type, default literal)] in Figma order."""
    skip = set(spec.get('skip', [])); res = []
    for k, p in c['props'].items():
        if p['type'] == 'INSTANCE_SWAP' or k in skip: continue
        if p['type'] == 'VARIANT':
            opts = [o for o in p['options'] if (o not in INTERACTION or o in spec.get('keep', {}).get(k, [])) and o not in spec.get('drop', {}).get(k, [])]
            if not opts: continue
            d = spec.get('defaults', {}).get(k, p['default'] if p['default'] in opts else opts[0])
            res.append((k, camel(k), ' | '.join(js(o) for o in opts), js(d)))
        elif p['type'] == 'BOOLEAN': res.append((k, camel(k), 'boolean', js(bool(p['default']))))
        else: res.append((k, camel(k), 'string', js(spec.get('text_defaults', {}).get(k, p['default']))))
    return res

def uid_fix(t):
    t = t.replace('id="f"', '[id]="uid + \'-f\'"').replace('for="f"', '[attr.for]="uid + \'-f\'"')
    t = t.replace('id="d"', '[id]="uid + \'-d\'"').replace('aria-describedby="d"', '[attr.aria-describedby]="uid + \'-d\'"')
    return t

def rename_in_bindings(t, old, new):
    """Rename a bare identifier inside Angular bindings only ({{ }}, [x]=, *x=, (x)=)."""
    rx = re.compile(r"(?<![\w.$'\"-])" + re.escape(old) + r"(?![\w'\"-])")
    t = re.sub(r"\{\{(.*?)\}\}", lambda m: '{{' + rx.sub(new, m.group(1)) + '}}', t)
    return re.sub(r'((?:\[[^\]\s]+\]|\*\w+|\([^)\s]+\))=")([^"]*)"', lambda m: m.group(1) + rx.sub(new, m.group(2)) + '"', t)

ACTION_CLASSES = ('ds-acc__action', 'ds-alert__action', 'ds-tc__action')   # these look like links but do something: real buttons
TAG = re.compile(r'<(/?)([A-Za-z][\w-]*)((?:[^>"\']|"[^"]*"|\'[^\']*\')*?)(/?)>')
VOID = {'br', 'img', 'input', 'hr', 'meta', 'link'}

def link_up(tpl):
    """Turn the demo `<a href="#">` placeholders into real links. A link inside an *ngFor takes its target from the item's `href`;
    any other link takes it from the `hrefs` input, in template order. Actions become buttons. Returns (template, flags)."""
    out, pos, stack, static, flags = [], 0, [], 0, set()
    pending_close = []   # stack markers for <a> converted to <button>
    for m in TAG.finditer(tpl):
        closing, tag, attrs, selfclose = m.groups()
        out.append(tpl[pos:m.start()]); pos = m.end(); raw = m.group(0)
        if closing:
            if stack and stack[-1][0] == tag:
                stack.pop()
                if tag == 'a' and pending_close and pending_close[-1]:
                    raw = '</button>'
                if tag == 'a' and pending_close: pending_close.pop()
            out.append(raw); continue
        loop = re.search(r'\*ngFor="let (\w+) of', attrs)
        if tag == 'a' and 'href="#"' in attrs:
            is_action = any(c in attrs for c in ACTION_CLASSES)
            var = loop.group(1) if loop else next((v for _, v in reversed(stack) if v), None)
            new = attrs
            if is_action:
                new = new.replace(' href="#"', '').replace('href="#" ', '')
                if '$event.preventDefault()' in new:
                    new = re.sub(r'\(click\)="\$event\.preventDefault\(\)"', '(click)="actionClick.emit()"', new)
                    flags.add('action')
                else:
                    new = new.replace('(click)="$event.preventDefault(); ', '(click)="')
                raw = '<button type="button"' + new + '>'
            else:
                if var: bind, arg = f'[attr.href]="linkHref({var})"', f'linkHref({var})'; flags.add('item')
                else: bind, arg = f"[attr.href]=\"hrefs[{static}] || '#'\"", f'hrefs[{static}]'; static += 1; flags.add('static')
                new = new.replace(' href="#"', ' ' + bind).replace('href="#" ', bind + ' ')
                if '(click)="$event.preventDefault()"' in new:
                    new = new.replace('(click)="$event.preventDefault()"', f'(click)="followLink($event, {arg})"'); flags.add('click')
                raw = '<a' + new + '>'
            pending_close.append(is_action)
            stack.append(('a', var)); out.append(raw); continue
        if tag == 'a': pending_close.append(False)
        if not selfclose and tag not in VOID: stack.append((tag, loop.group(1) if loop else (stack[-1][1] if stack else None)))
        out.append(raw)
    out.append(tpl[pos:])
    return ''.join(out), flags, static

def label_up(tpl, comp):
    """Fixed English `aria-label`s become translatable inputs: `labelXxx = $localize`..``. Returns (template, member lines, [(id, text)])."""
    members, msgs, seen = [], [], {}
    def sub(m):
        text = m.group(1)
        if text not in seen:
            words = re.findall(r'[A-Za-z0-9]+', text)
            nm = 'label' + ''.join(w[:1].upper() + w[1:] for w in words)
            mid = f"ds.{kebab(comp)}.{'-'.join(w.lower() for w in words)}"
            seen[text] = nm; msgs.append((mid, text))
            members.append(f"  /** Accessible name \"{text}\". Translatable: set it, or provide a translation file. */\n  @Input() {nm}: string = $localize`:@@{mid}:{text}`;")
        return f'[attr.aria-label]="{seen[text]}"'
    return re.sub(r'aria-label="([A-Za-z][^"{}\']*)"', sub, tpl), members, msgs

MESSAGES = []

def emit(c, spec):
    ins = inputs_for(c, spec); names = {i[1] for i in ins}
    members = []
    for fig, nm, ty, d in ins:
        members.append(f"  /** Figma property \"{fig}\". */\n  @Input() {nm}: {ty} = {d};")
    for nm, ty, d, doc in spec.get('content', []):
        members.append(f"  /** {doc} */\n  @Input() {nm}: {ty} = {d};")
    for nm, ty, doc in spec.get('outputs', []):
        members.append(f"  /** {doc} */\n  @Output() {nm} = new EventEmitter<{ty}>();")
    for line in spec.get('class_members', []): members.append(line)
    members.append("  /** Figma property names, as the hand-written view mappings read them. */\n  protected get a(): any {\n    return { " + ', '.join(f"{js(f)}: this.{n}" for f, n, _, _ in ins) + " };\n  }")
    body = spec['props'].strip()
    assert body.startswith('{') and body.endswith('}'), c['name']
    template = spec['template']
    for item in split_top(body[1:-1]):
        key, expr = item.split(':', 1); key, expr = key.strip(), expr.strip()
        if key in names:
            if re.fullmatch(r"a\.(\w+)|a\['[^']+'\]", expr): continue   # same value as the input of that name
            template = rename_in_bindings(template, key, key + 'View'); key = key + 'View'   # internal view field; the input keeps its Figma name
        members.append(f"  protected get {key}() {{ const a = this.a; return {expr}; }}")
    imps = ''.join(f"import {{ {n} }} from '{m.replace('../app/', '../')}';\n" for n, m in spec['imports'])
    cls = 'Ds' + pascal(c['name']); sel = 'ds-' + kebab(c['name'])
    tpl, lflags, nstatic = link_up(uid_fix(template))
    if 'uid' in tpl: members.append("  protected readonly uid = 'ds' + ++uidCount;")   # only components that give an element an id need one
    tpl, lmembers, lmsgs = label_up(tpl, c['name']); members.extend(lmembers); MESSAGES.extend(lmsgs)
    tpl = to_control_flow(tpl)   # @if, @for and @switch, not *ngIf, *ngFor and [ngSwitch]
    if nstatic: members.append("  /** Link targets in template order (the first link on the component first). A link left empty does nothing until you give it one. */\n  @Input() hrefs: string[] = [];")
    if lflags & {'static', 'item', 'click'}: members.append("  /** A link was followed; the value is its href, or undefined for a link with no target. */\n  @Output() linkClick = new EventEmitter<string | undefined>();\n  protected linkHref(item: any): string { return (item && item.href) || '#'; }\n  protected followLink(e: Event, href?: string) { const real = !!href && href !== '#'; if (!real) e.preventDefault(); this.linkClick.emit(real ? href : undefined); }")
    if 'action' in lflags: members.append("  /** The action beside the text was pressed. */\n  @Output() actionClick = new EventEmitter<void>();")
    common = [n for n, tag in (('NgIf', '*ngIf'), ('NgFor', '*ngFor'), ('NgSwitch', '[ngSwitch]'), ('NgSwitchCase', '*ngSwitchCase'), ('NgSwitchDefault', '*ngSwitchDefault')) if tag in tpl]   # only what the template uses (NG8113)
    use = ', '.join(common + [n for n, _ in spec['imports']])
    return cls, f"""// Generated by scripts/build_components.py from dist/system.json ({c['name']}, figma_node {c['figma_node']}). Do not edit by hand.
import {{ ChangeDetectionStrategy, Component, EventEmitter, Input, Output }} from '@angular/core';
{('import { ' + ', '.join(common) + " } from '@angular/common';\n") if common else ''}{imps}
{spec['maps']}

{'let uidCount = 0;' + chr(10) if 'protected readonly uid' in ''.join(members) else ''}
/** {c['purpose'].replace('*/', '')} */
@Component({{
  selector: '{sel}',
  imports: [{use}],
  host: {{ style: 'display: contents' }},
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: {js(tpl)},
}})
export class {cls} {{
{chr(10).join(members)}
}}
"""

def main():
    d = json.load(open(os.path.join(ROOT, 'dist', 'system.json')))
    by = {c['name']: c for c in d['components']}
    os.makedirs(OUT, exist_ok=True)
    for f in os.listdir(OUT): os.remove(os.path.join(OUT, f))
    idx, reg = [], []
    for name, spec in REGISTRY.items():
        cls, code = emit(by[name], spec); fn = kebab(name)
        open(os.path.join(OUT, fn + '.ts'), 'w').write(code)
        idx.append(f"export {{ {cls} }} from './{fn}';"); reg.append((name, cls, fn, {f: n for f, n, _, _ in inputs_for(by[name], spec)}))
    open(os.path.join(OUT, 'index.ts'), 'w').write('// Generated. One standalone component per design-system component.\n' + '\n'.join(idx) + '\n')
    imp = '\n'.join(f"import {{ {c} }} from './{f}';" for _, c, f, _ in reg)
    open(os.path.join(OUT, 'registry.ts'), 'w').write(f"// Generated. Figma component name -> Angular component, used by the IA renderer.\nimport type {{ Type }} from '@angular/core';\n{imp}\n\nexport interface DsEntry {{ type: Type<unknown>; inputs: Record<string, string> }}\n\n/** Figma component name -> component class and Figma property name -> @Input() name. */\nexport const DS_COMPONENTS: Record<string, DsEntry> = {{\n" + ',\n'.join(f"  {js(n)}: {{ type: {c}, inputs: {js(m)} }}" for n, c, _, m in reg) + "\n};\n")
    print(f'wrote {len(reg)} components to {OUT}')
    import messages_xlf; messages_xlf.write(MESSAGES)

if __name__ == '__main__': main()
