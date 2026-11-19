#!/usr/bin/env python3
"""Rewrites raw border-radius lengths in the hand-written CSS to the radius scale tokens, where the value is exactly equal.
Idempotent; values do not change, only their source of truth. Run lint_css.py afterwards."""
import re, os
P = os.path.join(os.path.dirname(__file__), '..', 'angular-starter', 'src', 'styles.css')
SCALE = {'2': 'xs', '4': 'sm', '8': 'md', '12': 'lg', '16': 'xl', '9999': 'full'}
def fix(m):
    prop, val = m.group(1), m.group(2)
    return prop + re.sub(r'(?<![\w.-])(\d+)px', lambda n: f'var(--radius-{SCALE[n.group(1)]})' if n.group(1) in SCALE else n.group(0), val)
s = open(P).read()
out = re.sub(r'(border(?:-[a-z]+){0,2}-radius:\s*)([^;}]*)', fix, s)
open(P, 'w').write(out)
print(sum(1 for a, b in zip(s.split('\n'), out.split('\n')) if a != b), 'lines changed')
