#!/usr/bin/env python3
"""Map the legacy token export (light theme) to the new colour tokens.

Mapping is by ROLE (token name and usage pattern). The export contains aliases only,
not hex values, so colours are NOT compared. Every row carries a match level:
  Direct       same role, same meaning
  Approximate  same role, but the new set has fewer tiers or states, or the value will differ
  Gap          a role exists in the old set and is needed, but has no good new token yet
  None         no equivalent in the new set (use a primitive or drop)
"""
import re, csv, json, sys
from pathlib import Path

SRC = Path(sys.argv[1])
OUT = Path(sys.argv[2]); OUT.mkdir(exist_ok=True, parents=True)

rows = []
for ln in SRC.read_text().splitlines():
    m = re.match(r"\s*'([^']+)':\s*'var\(--([^)]+)\)'", ln)
    if m: rows.append((m.group(1), m.group(2)))

STATES = ("hover", "active", "disabled", "subtle")
NOSTATE = "No hover/pressed state token in the new set; use the base token."

def state_of(key):
    for s in STATES:
        if key.endswith("-" + s): return s
    return ""

def fam(f):  # feedback family name
    return {"danger": "error", "success": "success", "warning": "warning"}[f]

def text_map(f, tier, st):
    if f == "base":
        if tier in ("secondary", "subtle"): n = "text/subtle"
        else: n = "text/default"
        if st == "disabled": return "text/disabled", "Direct", ""
        if st in ("hover", "active"): return n, "Approximate", NOSTATE
        lvl = "Approximate" if tier in ("secondary", "subtle", "tertiary") else "Direct"
        note = "Old set has three text tiers (primary, secondary/subtle, tertiary); new set has text/default and text/subtle." if lvl == "Approximate" else ""
        return n, lvl, note
    if f == "brand":
        if st == "hover": return "text/link-hover", "Approximate", "Use for link-style text. text/brand is the static brand-coloured text."
        if st == "active": return "text/link-pressed", "Approximate", "Use for link-style text."
        if st == "disabled": return "text/disabled", "Approximate", ""
        return "text/brand", "Direct", "For links use text/link (and underline links in running text)."
    if f in ("danger", "success", "warning"):
        if st == "disabled": return "text/disabled", "Approximate", ""
        return f"feedback/{fam(f)}/text", "Gap", f"Valid on feedback/{fam(f)}/bg only. There is no general-purpose {fam(f)} text token for neutral surfaces (and none for hover/pressed); a text/{fam(f)} token would close this."
    return None, "None", "Overlay text colours are not in the new set. Use base/white or base/black, or the alpha primitives, directly."

def surface_map(f, tier, st):
    if f == "base":
        n = {"primary": "bg/default", "secondary": "bg/subtle", "tertiary": "bg/muted"}[tier]
        if st in ("hover", "active"): return "bg/hover", "Approximate", "New set has one hover tone (bg/hover) and no pressed tone."
        if st == "disabled": return ("bg/muted" if tier != "primary" else "bg/subtle"), "Approximate", "No disabled surface token; nearest neutral surface."
        return n, "Direct" if tier != "tertiary" else "Approximate", "" if tier != "tertiary" else "Old tertiary base surface is the lightest tint; new bg/muted is the darkest of three."
    if f == "brand":
        if st == "disabled": return "action/disabled/bg", "Approximate", ""
        if tier == "primary":
            return "brand/bg-strong", ("Direct" if not st else "Approximate"), (NOSTATE if st else "")
        if st in ("hover", "active"): return "brand/bg-subtle", "Approximate", "No hover/pressed brand surface; brand/bg-subtle is the nearest step."
        return "brand/bg-faint", "Direct", ""
    if f in ("danger", "success", "warning"):
        if st == "disabled": return "action/disabled/bg", "Approximate", ""
        return f"feedback/{fam(f)}/bg", ("Direct" if not st else "Approximate"), ("Old set has primary, secondary and tertiary surfaces; new set has one." if not st else NOSTATE)
    return None, "None", "Translucent overlay surfaces are not in the new set. bg/overlay is the modal scrim only. Use the alpha primitives (alpha/white-a*, alpha/black-a*) directly, or ask for a semantic overlay token."

def fill_map(f, tier, st):
    if f == "brand":
        if tier == "primary":
            return {"": ("action/primary/bg", "Direct", ""), "hover": ("action/primary/bg-hover", "Direct", ""), "active": ("action/primary/bg-pressed", "Direct", ""),
                    "disabled": ("action/disabled/bg", "Direct", ""), "subtle": (None, "None", "No 'subtle' fill state in the new set.")}[st]
        if tier == "secondary":
            if st == "disabled": return "action/disabled/bg", "Approximate", ""
            if st == "subtle": return None, "None", "No 'subtle' fill state in the new set."
            return "brand/bg", "Approximate", "No secondary button fill in the new set; brand/bg is the nearest brand mid tone." + ("" if not st else " " + NOSTATE)
        if st == "disabled": return "action/disabled/bg", "Approximate", ""
        if st == "subtle": return None, "None", "No 'subtle' fill state in the new set."
        return ("brand/bg-faint" if st == "" else "brand/bg-subtle"), "Approximate", "Light brand fill."
    if f == "danger":
        if tier == "primary":
            m = {"": ("action/destructive/bg", "Direct", ""), "hover": ("action/destructive/bg-hover", "Direct", ""), "active": ("action/destructive/bg-pressed", "Direct", ""),
                 "disabled": ("action/disabled/bg", "Direct", ""), "subtle": (None, "None", "No 'subtle' fill state in the new set.")}
            return m[st]
        if tier == "secondary": return None, "None", "No secondary destructive fill in the new set."
        if st == "disabled": return "action/disabled/bg", "Approximate", ""
        if st == "subtle": return None, "None", "No 'subtle' fill state in the new set."
        return "feedback/error/bg", "Approximate", "Light error fill." + ("" if not st else " " + NOSTATE)
    if f in ("success", "warning"):
        if tier == "tertiary":
            if st == "disabled": return "action/disabled/bg", "Approximate", ""
            if st == "subtle": return None, "None", "No 'subtle' fill state in the new set."
            return f"feedback/{f}/bg", "Approximate", "Light fill." + ("" if not st else " " + NOSTATE)
        return None, "None", f"No solid {f} fill in the new set (there is no {f} button)."
    if f == "base":
        if tier == "tertiary":
            if st == "disabled": return "action/disabled/bg", "Approximate", ""
            if st == "subtle": return None, "None", "No 'subtle' fill state in the new set."
            return "bg/muted", "Approximate", "Light neutral fill." + ("" if not st else " " + NOSTATE)
        return None, "None", "Solid neutral fills (dark or mid gray) are not in the new set. Use gray/100 or gray/50 only if a component needs one."
    return None, "None", "Translucent overlay fills are not in the new set. Use the alpha primitives directly."

def border_map(f, tier, st):
    if f == "base":
        if st == "disabled": return "border/disabled", "Direct", ""
        n = "border/interactive" if tier == "primary" else "border/default"
        note = "Old value is about 1.8:1 on white, below the 3:1 needed for control boundaries; border/interactive is 7.9:1. If the border is purely decorative, border/default is the closest colour." if tier == "primary" else ""
        if st in ("hover", "active"): return n, "Approximate", NOSTATE
        return n, "Approximate", note
    if f == "brand":
        if st == "disabled": return "border/disabled", "Approximate", ""
        return "brand/border", "Approximate", "Brand border is decorative; use border/focus for focus rings and border/selected for selected items." + ("" if not st else " " + NOSTATE)
    if f in ("danger", "success", "warning"):
        if st == "disabled": return "border/disabled", "Approximate", ""
        return f"feedback/{fam(f)}/border", ("Direct" if (tier == "primary" and not st) else "Approximate"), ("" if (tier == "primary" and not st) else "Old set has primary and secondary borders; new set has one." if not st else NOSTATE)
    return None, "None", "Translucent overlay borders are not in the new set. Use the alpha primitives directly."

def solid_border(name):
    return {"brand": ("brand/border", "Approximate", ""), "base": ("border/strong", "Approximate", ""),
            "danger": ("feedback/error/border", "Approximate", ""), "success": ("feedback/success/border", "Approximate", ""),
            "warning": ("feedback/warning/border", "Approximate", "")}[name]

# ---- theme palette (aliases to primitives): nearest primitive by order within a ramp. Values not compared. ----
RAMP = {
    "brand": {100: "blue/10", 200: "blue/20", 300: "blue/20", 400: "blue/40", 500: "blue/60", 600: "blue/60", 700: "blue/70", 800: "blue/80", 900: "blue/80", 1000: "blue/100", 1300: "blue/110"},
    "base": {50: "gray/10", 100: "gray/10", 200: "gray/20", 300: "gray/40", 400: "gray/40", 500: "gray/50", 600: "gray/50", 700: "gray/60", 800: "gray/60", 900: "gray/80", 1000: "gray/100", 1300: "gray/100"},
    "success": {100: "green/10", 200: "green/20", 300: "green/40", 400: "green/60", 500: "green/80", 600: "green/80", 700: "green/100", 800: "green/100", 900: "green/110", 1000: "green/110", 1300: "green/dark"},
    "warning": {100: "amber/10", 200: "amber/20", 300: "amber/40", 400: "amber/60", 500: "amber/80", 600: "amber/80", 700: "amber/100", 800: "amber/mid", 900: "amber/110", 1000: "amber/110", 1300: "amber/dark"},
    "danger": {100: "red/10", 200: "red/20", 300: "red/40", 400: "red/60", 500: "red/80", 600: "red/80", 700: "red/100", 800: "red/110", 900: "red/110", 1000: "red/120", 1300: "red/dark"},
}
ALPHA = {25: "a20", 50: "a20", 100: "a20", 200: "a20", 300: "a40", 400: "a40", 500: "a60", 600: "a60", 700: "a80", 800: "a80", 900: "a100", 950: "a100"}

import migration_values as V
FAMILY = {"brand": ["blue/"], "base": ["gray/", "base/white"], "success": ["green/"], "warning": ["amber/"], "danger": ["red/"]}
def nearest_prim(g, hexv):
    cands = [k for k in V.newp if any(k[6:].startswith(f) for f in FAMILY[g]) and V.new_hex(k)]
    return min(cands, key=lambda k: V.dE(hexv, V.new_hex(k)))
def theme_map(key):
    m = re.match(r"theme-(brand|base|success|warning|danger)-(\d+)$", key)
    if m:
        g, n = m.group(1), int(m.group(2))
        oh = V.old_hex(key)
        if not oh:
            return f"color/{RAMP[g][n]}", "Approximate", "Old value undefined: the primitives export has no --light-gray-50. Matched by position in the ramp."
        k = nearest_prim(g, oh); d = V.dE(oh, V.new_hex(k))
        return k, ("Direct" if d < 0.02 else "Approximate"), "Nearest new primitive by colour. Components should use the semantic tokens; do not bind to primitives directly."
    m = re.match(r"theme-overlay-(white|black)-(\d+)$", key)
    if m:
        return f"color/alpha/{m.group(1)}-{ALPHA[int(m.group(2))]}", "Approximate", "Old overlay scale has 12 steps; new alpha primitives have 6 (a0 to a100). Nearest step shown. Not a semantic token."
    if key == "theme-utility-white": return "color/base/white", "Direct", ""
    if key == "theme-utility-black": return "color/base/black", "Direct", ""
    if key == "theme-utility-transparent": return "color/alpha/black-a0", "Direct", "Old primitive is exported as #ffffff (opaque white), which looks like an export error. Use the CSS keyword transparent."
    return None, "None", ""

def new_css(n):
    if n and n.startswith("color/alpha/"): return "--color-" + n[len("color/alpha/"):]
    return "--color-" + n.replace("/", "-") if n and not n.startswith("color/") else ("--color-" + n[6:].replace("/", "-") if n else "")

out = []
for key, val in rows:
    st = state_of(key)
    section, new, lvl, note = "", None, "None", ""
    if key.startswith("theme-"):
        section = "Palette (theme-*)"
        new, lvl, note = theme_map(key)
    else:
        parts = key.split("-")
        cat = parts[1]
        if cat == "text":
            section = "Text"
            m = re.match(r"context-text-(base|brand|danger|success|warning|overlay-white|overlay-black)(?:-(primary|secondary|tertiary|subtle))?-", key)
            f, tier = m.group(1), (m.group(2) or "")
            new, lvl, note = text_map(f, tier, st)
        elif cat == "background":
            m = re.match(r"context-background-(surface|fill|utility)-([a-z-]+?)(?:-(primary|secondary|tertiary|base))?-bg-", key) or re.match(r"context-background-(utility)-(bg)", key)
            kind = m.group(1)
            if kind == "utility":
                section = "Utility"
                util = {"context-background-utility-bg-transparent": (None, "None", "Use the CSS keyword transparent or alpha/black-a0."),
                        "context-background-utility-bg-white": ("color/base/white", "Approximate", "Page background is bg/default (white in Light). Use bg/default for page surfaces."),
                        "context-background-utility-bg-dark-gray": ("color/gray/100", "Approximate", "A fixed dark surface; no semantic token (bg/default is dark gray only in Dark mode).")}
                new, lvl, note = util[key]
            elif kind == "fill" and m.group(2) == "solid":
                section = "Background fill"
                t = parts[-1]
                if key.endswith("additional"):
                    new, lvl, note = None, "None", "Broken reference in the export: points at context-border-additional-primary-border-additional-primary, which is not defined."
                elif t == "brand": new, lvl, note = "brand/bg-strong", "Approximate", ""
                elif t == "danger": new, lvl, note = "action/destructive/bg-pressed", "Approximate", "Darkest destructive tone (red/120)."
                else: new, lvl, note = None, "None", f"No solid {t} fill in the new set."
            else:
                f = m.group(2); tier = m.group(3) or ""
                f = re.sub(r"-(primary|secondary|tertiary)$", "", f)
                if kind == "surface":
                    section = "Background surface"
                    new, lvl, note = surface_map(f, tier, st)
                else:
                    section = "Background fill"
                    new, lvl, note = fill_map(f, tier, st)
        elif cat == "border":
            section = "Border"
            if key.startswith("context-border-solid-"):
                new, lvl, note = solid_border(parts[-2])
            elif key.startswith("context-border-utility-"):
                nm = parts[-1]
                new, lvl, note = ({"transparent": (None, "None", "Use the CSS keyword transparent."),
                                   "white": ("color/base/white", "Direct", ""), "black": ("color/base/black", "Direct", "")}[nm])
            else:
                m = re.match(r"context-border-(base|brand|danger|success|warning|overlay-white|overlay-black)-(primary|secondary)-", key)
                new, lvl, note = border_map(m.group(1), m.group(2), st)
    if new and not new.startswith("color/"):
        pass
    out.append(dict(old=key, old_css="--" + key, resolves_to="--" + val, section=section,
                    new=new or "", new_css=(new_css(new) if new else ""), match=lvl, note=note))

GROUPS = {"Text": ["text/default","text/subtle","text/disabled","text/brand","text/link","text/link-hover","text/link-pressed","text/on-action","text/inverse","feedback/error/text","feedback/success/text","feedback/warning/text"],
 "Background surface": ["bg/default","bg/subtle","bg/muted","bg/hover","bg/selected","brand/bg-strong","brand/bg","brand/bg-subtle","brand/bg-faint","feedback/error/bg","feedback/success/bg","feedback/warning/bg","action/disabled/bg"],
 "Background fill": ["action/primary/bg","action/primary/bg-hover","action/primary/bg-pressed","action/destructive/bg","action/destructive/bg-hover","action/destructive/bg-pressed","action/disabled/bg","brand/bg-strong","brand/bg","brand/bg-subtle","brand/bg-faint","bg/muted","bg/subtle","feedback/error/bg","feedback/success/bg","feedback/warning/bg"],
 "Border": ["border/subtle","border/default","border/interactive","border/disabled","border/focus","border/selected","border/strong","brand/border","feedback/error/border","feedback/success/border","feedback/warning/border","action/disabled/border"]}
def label(d):
    return "" if d is None else ("Same" if d < 0.02 else "Close" if d < 0.06 else "Different" if d < 0.15 else "Large")
for r in out:
    flat = "overlay" in r["old"]
    oh = None if flat else V.old_hex(r["old"])
    nh = V.new_hex(r["new"]) if r["new"] else None
    d = V.dE(oh, nh) if (oh and nh) else None
    r.update(old_hex=oh or "", new_hex=nh or "", dE=round(d, 3) if d is not None else None, change=label(d))
    extra = ""
    if not flat and not oh and r["section"] != "Palette (theme-*)" and "additional" not in r["old"]:
        extra = "Old colour unresolved: it references --light-gray-50, which is not defined in the primitives export."
    elif d is not None and d >= 0.06 and r["section"] in GROUPS:
        cands = [c for c in GROUPS[r["section"]] if "disabled" not in c]
        best = min(cands, key=lambda c: V.dE(oh, V.new_hex(c)) if V.new_hex(c) else 9)
        if best != r["new"] and V.dE(oh, V.new_hex(best)) <= 0.03 and best not in r["note"]:
            extra = f"Same colour as {best}."
    if extra: r["note"] = (r["note"] + " " + extra).strip()

order = ["Text", "Background surface", "Background fill", "Border", "Utility", "Palette (theme-*)"]
out.sort(key=lambda r: (order.index(r["section"]), r["old"]))

with open(OUT / "migration-map.csv", "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["Section", "Old token", "Old CSS variable", "Old resolves to", "Old colour (light)", "New token", "New CSS variable", "New colour (Light)", "Colour change", "OKLab dE", "Match", "Note"])
    for r in out: w.writerow([r["section"], r["old"], r["old_css"], r["resolves_to"], r["old_hex"], r["new"], r["new_css"], r["new_hex"], r["change"], "" if r["dE"] is None else r["dE"], r["match"], r["note"]])
json.dump(out, open(OUT / "migration-map.json", "w"), indent=1)

# compat stylesheet: old variable names pointing at the new tokens (Direct and Approximate only, semantic only)
L = ["/* GENERATED by scripts/migration_map.py. Legacy variable names mapped to the new tokens, to keep old code working while it is migrated.",
     "   Direct and Approximate matches only. Gap and None rows are left out on purpose: they need a decision, not an alias.",
     "   Approximate rows will not look identical: review them. Delete this file when migration is complete. */", ":root {"]
for r in out:
    if r["match"] in ("Direct", "Approximate") and r["new_css"] and r["section"] != "Palette (theme-*)":
        L.append(f"  {r['old_css']}: var({r['new_css']});  /* {r['match']} */")
L.append("}")
(OUT / "legacy-aliases.css").write_text("\n".join(L) + "\n")

from collections import Counter
c = Counter(r["match"] for r in out)
cs = Counter((r["section"], r["match"]) for r in out)
print(len(out), dict(c))
for s in order: print(s, {m: cs[(s, m)] for m in ("Direct", "Approximate", "Gap", "None") if cs[(s, m)]})
