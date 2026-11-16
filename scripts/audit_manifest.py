#!/usr/bin/env python3
"""Emit /tmp/figma_audit/manifest.json: every story with its full Figma property set.
Each entry: storybook id, component, figma set node, Figma props (variants/booleans/text) as rendered."""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_stories as bs, build_components as bc
ROOT = bs.ROOT
d = json.load(open(os.path.join(ROOT, 'dist', 'system.json')))
by = {c['name']: c for c in d['components']}
def sbid(group, name, story):
    s = lambda x: re.sub(r'[^a-z0-9]+', '-', x.lower()).strip('-')
    return f"{s(group)}-{s(name)}--{s(story)}"
out = []
for name, spec in bs.REGISTRY.items():
    c = by[name]
    ins = {f: dflt for f, n, t, dflt in bc.inputs_for(c, spec)}
    for story, a in spec['stories'].items():
        props = {}
        for k, p in c['props'].items():
            if p['type'] == 'INSTANCE_SWAP': continue
            if k in a: v = a[k]
            elif k in ins: v = json.loads(ins[k])
            else: v = p['default']
            props[k] = v
        out.append(dict(id=sbid(c['group'], name, bs.ident(story) if False else story), component=name, node=c['figma_node'], story=story, props=props))
json.dump(out, open('/tmp/figma_audit/manifest.json', 'w'))
print(len(out), 'stories', len({o['component'] for o in out}), 'components')
