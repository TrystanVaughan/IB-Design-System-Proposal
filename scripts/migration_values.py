#!/usr/bin/env python3
"""Resolve old tokens to hex (light theme) and compare with the mapped new token (Light mode)."""
import re, json, math, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from ok import hex2rgb, s2l, lum
ROOT = Path(__file__).resolve().parent.parent
prims = dict(re.findall(r"--([a-z0-9-]+):\s*(#[0-9a-fA-F]{6})", (ROOT/"migration/legacy-primitives-export.css").read_text()))
alias = dict((k, v) for k, v in re.findall(r"'([^']+)':\s*'var\(--([^)]+)\)'", (ROOT/"migration/legacy-light-theme-export.css").read_text()))
def old_hex(key, seen=()):
    n = key
    while True:
        if n in prims: return prims[n].lower()
        if n in alias and n not in seen:
            seen += (n,); n = alias[n]; continue
        return None
# new tokens, Light
P = json.load(open(ROOT/"tokens/primitives.json")); SL = json.load(open(ROOT/"tokens/semantic.light.json"))
def flat(d, pre=""):
    for k, v in d.items():
        if isinstance(v, dict) and "$value" in v: yield pre+k, v["$value"]
        elif isinstance(v, dict): yield from flat(v, pre+k+"/")
newp = {k: v for k, v in flat(P)}; news = {k: v for k, v in flat(SL)}
def new_hex(tok):
    if not tok: return None
    key = tok if tok.startswith("color/") else "color/" + tok
    v = news.get(key) or newp.get(key)
    while isinstance(v, str) and v.startswith("{"):
        k = v[1:-1].replace(".", "/"); v = newp.get(k) or news.get(k)
    if isinstance(v, str) and v.startswith("#"): return v.lower()
    return None
def lab(h):
    r, g, b = [s2l(x) for x in hex2rgb(h)]
    l = 0.4122214708*r+0.5363325363*g+0.0514459929*b; m = 0.2119034982*r+0.6806995451*g+0.1073969566*b; s = 0.0883024619*r+0.2817188376*g+0.6299787005*b
    l, m, s = [x**(1/3) for x in (l, m, s)]
    return (0.2104542553*l+0.7936177850*m-0.0040720468*s, 1.9779984951*l-2.4285922050*m+0.4505937099*s, 0.0259040371*l+0.7827717662*m-0.8086757660*s)
def dE(a, b): return math.dist(lab(a), lab(b))
def cr(a, b):
    x, y = lum(a), lum(b); return (max(x, y)+.05)/(min(x, y)+.05)
if __name__ == "__main__":
    rows = json.load(open(ROOT/"migration/migration-map.json"))
    undefined = sorted({v for k, v in alias.items() if old_hex(k) is None})
    print("unresolved old tokens:", undefined)
    print("new tokens unresolved:", [r["new"] for r in rows if r["new"] and not new_hex(r["new"])][:5])
    import collections
    bucket = collections.Counter()
    out = []
    for r in rows:
        oh = old_hex(r["old"]); nh = new_hex(r["new"])
        d = dE(oh, nh) if oh and nh else None
        r["old_hex"], r["new_hex"], r["dE"] = oh, nh, d
        out.append(r)
    json.dump(out, open("/tmp/mm_vals.json", "w"))
    for sec in ["Text", "Background surface", "Background fill", "Border", "Utility", "Palette (theme-*)"]:
        rs = [r for r in out if r["section"] == sec and r["dE"] is not None]
        print(sec, len(rs), "median dE %.3f" % sorted(r["dE"] for r in rs)[len(rs)//2], "dE>0.10:", sum(1 for r in rs if r["dE"] > 0.10), "dE<0.03:", sum(1 for r in rs if r["dE"] < 0.03))
