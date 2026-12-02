#!/usr/bin/env python3
"""Gate for changing a component's status (Experimental, Stable, Deprecated).

Compares scripts/components_manifest.py (via dist/system.json) with a base ref and checks every component whose status changed.
Run by .github/workflows/promotion.yml on pull requests. Exit 1 on a failed gate.

  Experimental -> Stable   shipped in a released version (CHANGELOG), no breaking change to it since, every Figma State has an audited story,
                           a Code Connect template, a purpose and accessibility note, and no open bug naming it (when `gh` is available).
  new component            must start Experimental.
  -> Deprecated            needs `replaced_by` and `removal_version` in the manifest.

The measurable gates are here; the human gates (feedback window, maintainer sign-off) are in the promotion pull request template."""
import json, os, re, subprocess, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
def kebab(n): return re.sub(r'[^a-z0-9]+', '-', n.lower()).strip('-')

def load_base(ref):
    try: return {c['name']: c for c in json.loads(subprocess.check_output(['git', 'show', f'{ref}:dist/system.json'], cwd=ROOT, text=True))['components']}
    except subprocess.CalledProcessError: return None

def changelog_sections():
    secs, cur = {}, None
    for line in open(os.path.join(ROOT, 'CHANGELOG.md')):
        m = re.match(r'## (.+)', line)
        if m: cur = m.group(1).strip(); secs[cur] = []
        elif cur: secs[cur].append(line)
    return secs

def check_stable(c, secs, audit):
    n, errs = c['name'], []
    name_re = re.compile(r'\b' + re.escape(n) + r'\b', re.I)
    released = [k for k in secs if re.match(r'\d+\.\d+\.\d+', k)]
    if not any(name_re.search(''.join(secs[k])) for k in released):
        errs.append('has not shipped in a released version: it is not named in any numbered CHANGELOG section')
    for k, body in secs.items():
        if not re.match(r'\d+\.\d+\.\d+|Unreleased', k): continue
        for line in body:
            if name_re.search(line) and re.search(r'\b(breaking|renamed|removed)\b', line, re.I) and not re.search(r'\bnew\b', line, re.I):
                errs.append(f'a breaking change to it is recorded in "{k}": it must go a full release without one'); break
    states = (c['props'].get('State') or {}).get('options', [])
    done = {e['props'].get('State') for e in audit if e['component'] == n}
    miss = [s for s in states if s not in done and s not in c.get('exempt_states', {})]
    if miss: errs.append('Figma State(s) with no audited story: ' + ', '.join(miss) + ' (add the story, or give the reason in exempt_states in the manifest)')
    if not os.path.exists(os.path.join(ROOT, 'code-connect', kebab(n) + '.figma.ts')): errs.append('no Code Connect template')
    if not os.path.exists(os.path.join(ROOT, 'angular-starter/src/stories', kebab(n) + '.stories.ts')): errs.append('no Storybook story file')
    if not c.get('purpose') or not c.get('a11y'): errs.append('purpose or accessibility note is empty')
    try:
        out = subprocess.run(['gh', 'issue', 'list', '--label', 'bug', '--state', 'open', '--search', f'"{n}" in:title', '--json', 'number,title'], cwd=ROOT, capture_output=True, text=True, timeout=30)
        if out.returncode == 0:
            bugs = [i for i in json.loads(out.stdout or '[]') if name_re.search(i['title'])]
            if bugs: errs.append('open bug(s): ' + ', '.join('#%d' % i['number'] for i in bugs))
    except (FileNotFoundError, subprocess.TimeoutExpired, ValueError): print(f'  note: could not check open bugs for {n} (gh unavailable)')
    return errs

def main():
    ref = sys.argv[sys.argv.index('--base') + 1] if '--base' in sys.argv else 'origin/main'
    base = load_base(ref)
    now = {c['name']: c for c in json.load(open(os.path.join(ROOT, 'dist/system.json')))['components']}
    if base is None: print(f'no dist/system.json at {ref}: nothing to compare'); return 0
    secs, audit = changelog_sections(), json.load(open(os.path.join(ROOT, 'tools/figma-audit/manifest.json')))
    failed = 0
    for n, c in now.items():
        before = (base.get(n) or {}).get('maturity'); after = c['maturity']
        if before == after: continue
        errs = []
        if before is None and after != 'Experimental': errs.append('a new component must start Experimental')
        if after == 'Stable' and before == 'Experimental': errs += check_stable(c, secs, audit)
        if after == 'Deprecated':
            errs += [f'Deprecated needs `{k}` in the manifest' for k in ('replaced_by', 'removal_version') if not c.get(k)]
        print(f'{n}: {before or "new"} -> {after}: ' + ('ok' if not errs else 'FAIL'))
        for e in errs: print('  -', e)
        failed += bool(errs)
    if failed: print('\npromotion gate FAILED'); return 1
    print('promotion gate ok (no status change, or every change passed)'); return 0

if __name__ == '__main__': sys.exit(main())
