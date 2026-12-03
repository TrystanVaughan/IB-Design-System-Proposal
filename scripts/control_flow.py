"""Turn Angular structural directives in a template string into built-in control flow.

  *ngIf="c"                 ->  @if (c) { ... }
  *ngIf="c; else name"      ->  @if (c) { ... } @else { <the ng-template #name content> }
  *ngFor="let x of xs; let i = index"  ->  @for (x of xs; track $index; let i = $index) { ... }
  [ngSwitch] / *ngSwitchCase / *ngSwitchDefault  ->  @switch / @case / @default

It handles the forms that the component templates use and raises an error for any other form, so a new form
is never skipped silently. Used by build_components.py."""
import re

VOID = {'input', 'img', 'br', 'hr', 'meta', 'link', 'source', 'col', 'area', 'base', 'embed', 'track', 'wbr'}
TAG = re.compile(r'<(/?)([A-Za-z][\w-]*)((?:[^>"\']|"[^"]*"|\'[^\']*\')*?)(/?)>')
ATTR = re.compile(r'\s(\*ngIf|\*ngFor|\*ngSwitchCase|\*ngSwitchDefault|\[ngSwitch\])(?:="([^"]*)")?')
LOOP_VARS = {'index': '$index', 'first': '$first', 'last': '$last', 'even': '$even', 'odd': '$odd', 'count': '$count'}


class Node:
    def __init__(self, tag, attrs, selfclose):
        self.tag, self.attrs, self.selfclose, self.kids = tag, attrs, selfclose, []   # kids: str or Node


def parse(t):
    root = Node(None, '', False); stack = [root]; pos = 0
    for m in TAG.finditer(t):
        if m.start() > pos: stack[-1].kids.append(t[pos:m.start()])
        pos = m.end(); close, tag, attrs, slash = m.groups()
        if close:
            if stack[-1].tag != tag: raise ValueError(f'control_flow: closing </{tag}> does not match <{stack[-1].tag}>')
            stack.pop()
        else:
            n = Node(tag, attrs, bool(slash) or tag in VOID); stack[-1].kids.append(n)
            if not n.selfclose: stack.append(n)
    if len(stack) != 1: raise ValueError(f'control_flow: <{stack[-1].tag}> is not closed')
    if pos < len(t): root.kids.append(t[pos:])
    return root


def directives(n):
    found = {m.group(1): m.group(2) for m in ATTR.finditer(' ' + n.attrs)}
    rest = ATTR.sub('', ' ' + n.attrs)[1:] if found else n.attrs
    return found, rest


def loop_header(expr):
    parts = [p.strip() for p in expr.split(';')]
    m = re.fullmatch(r'let (\w+) of (.+)', parts[0], re.S)
    if not m: raise ValueError(f'control_flow: unsupported *ngFor "{expr}"')
    extra = []
    for p in parts[1:]:
        mm = re.fullmatch(r'let (\w+) = (\w+)', p)
        if not mm or mm.group(2) not in LOOP_VARS: raise ValueError(f'control_flow: unsupported *ngFor part "{p}"')
        extra.append(f'let {mm.group(1)} = {LOOP_VARS[mm.group(2)]}')
    return f'{m.group(1)} of {m.group(2)}; track $index' + ''.join('; ' + e for e in extra)


def render(n, siblings, used):
    if isinstance(n, str): return n
    found, rest = directives(n)
    unknown = set(found) - {'*ngIf', '*ngFor', '*ngSwitchCase', '*ngSwitchDefault', '[ngSwitch]'}
    if unknown: raise ValueError(f'control_flow: {unknown}')
    kids = n.kids
    if '[ngSwitch]' in found:
        cases = []
        for k in kids:
            if isinstance(k, str):
                if k.strip(): raise ValueError('control_flow: text inside [ngSwitch]')
                continue
            f, _ = directives(k)
            if '*ngSwitchCase' in f: cases.append(f'@case ({f["*ngSwitchCase"]}) {{{render_plain(k, kids, used)}}}')
            elif '*ngSwitchDefault' in f: cases.append(f'@default {{{render_plain(k, kids, used)}}}')
            else: raise ValueError('control_flow: an element inside [ngSwitch] has no case')
        inner = f'@switch ({found["[ngSwitch]"]}) {{{"".join(cases)}}}'
    else:
        inner = ''.join(render(k, kids, used) for k in kids)
    if n.tag == 'ng-template' and ' #' in ' ' + rest:
        name = re.search(r'#(\w+)', rest).group(1)
        if name in used: return ''
        return f'<{n.tag}{rest}>{inner}</{n.tag}>'   # a template nothing uses: kept as it was
    if n.tag == 'ng-container' and not rest.strip():
        body = inner
    elif n.selfclose:
        body = f'<{n.tag}{rest}{"" if n.tag in VOID else " /"}>'
    else:
        body = f'<{n.tag}{rest}>{inner}</{n.tag}>'
    if '*ngFor' in found: body = f'@for ({loop_header(found["*ngFor"])}) {{{body}}}'
    if '*ngIf' in found:
        cond, els = (found['*ngIf'].split(';', 1) + [None])[:2] if ';' in found['*ngIf'] else (found['*ngIf'], None)
        out = f'@if ({cond.strip()}) {{{body}}}'
        if els is not None:
            m = re.fullmatch(r'\s*else\s+(\w+)\s*', els)
            if not m: raise ValueError(f'control_flow: unsupported *ngIf part "{els}"')
            tpl = next((s for s in siblings if isinstance(s, Node) and s.tag == 'ng-template' and re.search(r'#' + m.group(1) + r'\b', s.attrs)), None)
            if tpl is None: raise ValueError(f'control_flow: no <ng-template #{m.group(1)}> beside the *ngIf')
            used.add(m.group(1))
            out += '@else {' + ''.join(render(k, tpl.kids, used) for k in tpl.kids) + '}'
        return out
    return body


def render_plain(n, siblings, used):
    """A switch case element: the case directive is dropped, the element itself is kept (or unwrapped for ng-container)."""
    found, rest = directives(n)
    inner = ''.join(render(k, n.kids, used) for k in n.kids)
    if n.tag == 'ng-container' and not rest.strip(): return inner
    return f'<{n.tag}{rest}>{inner}</{n.tag}>' if not n.selfclose else f'<{n.tag}{rest}{"" if n.tag in VOID else " /"}>'


def to_control_flow(t):
    if not re.search(r'\*ng(If|For|SwitchCase|SwitchDefault)|\[ngSwitch\]', t): return t
    root = parse(t); used = set()
    def names(n):
        for k in n.kids:
            if isinstance(k, Node):
                f, _ = directives(k)
                m = re.search(r'else\s+(\w+)', f.get('*ngIf') or '')
                if m: used.add(m.group(1))
                names(k)
    names(root)
    out = ''.join(render(k, root.kids, used) for k in root.kids)
    if re.search(r'\*ng(If|For|SwitchCase|SwitchDefault)|\[ngSwitch\]', out): raise ValueError('control_flow: a directive was left in the template')
    return out
