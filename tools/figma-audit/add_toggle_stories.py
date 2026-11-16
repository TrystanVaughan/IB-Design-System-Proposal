"""Adds the TOGGLE_STORIES (scripts/stories_icons.py) to manifest.json, with every property spelled out, and writes chunks_toggles.json for extract.js."""
import json, os, sys, re
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '..', 'scripts'))
from stories_icons import TOGGLE_STORIES
m = json.load(open(HERE + '/manifest.json')); have = {e['id'] for e in m}; chunks = {}
for comp, stories in TOGGLE_STORIES.items():
    base = next(e for e in m if e['component'] == comp)
    for key, over in stories.items():
        sid = base['id'].split('--')[0] + '--' + key.lower()
        props = dict(base['props']); props.update(over)
        if sid not in have: m.append({'id': sid, 'component': comp, 'node': base['node'], 'story': key, 'props': props})
        chunks.setdefault(comp, {'n': base['node'], 'c': comp, 's': []})['s'].append([key.lower(), props])
json.dump(m, open(HERE + '/manifest.json', 'w'), indent=1)
json.dump(list(chunks.values()), open(HERE + '/chunks_toggles.json', 'w'))
print(len(m), 'manifest entries')
