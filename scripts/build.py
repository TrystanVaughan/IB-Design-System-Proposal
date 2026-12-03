#!/usr/bin/env python3
"""
Colour token build.

Single source of truth for the colour system. Run:
    python3 scripts/build.py
It writes the DTCG source files in tokens/ and every platform output in dist/,
then checks each declared pairing against WCAG 2.2 and fails (exit 1) if any
text pairing drops below 4.5:1 (AA) or any non-text pairing below 3:1.
7:1 (AAA) for text is a safety margin: CONTRAST.md and the build output list each pairing under it, but they do not fail the build.
"""
import json, sys, pathlib
from collections import OrderedDict as OD

ROOT = pathlib.Path(__file__).resolve().parent.parent
THEMES = ("light", "dark")

# ---------------------------------------------------------------------------
# Tier 1 — primitives. Raw values only, never used directly in product code.
# status: "foundation" = in the agreed foundations sheet
#         "corrected"  = in foundations but hex label was wrong; value taken
#                        from the swatch (needs owner sign-off)
#         "extended"   = used in the reference components but missing from
#                        the foundations (needs adding or remapping)
# ---------------------------------------------------------------------------
P = OD()
def prim(group, step, hexv, status="foundation", note=""):
    P.setdefault(group, OD())[step] = dict(value=hexv.upper(), status=status, note=note)

for s, v in [("10","#FAFAFA"),("20","#F2F2F2"),("40","#C7C7C7"),("60","#515151"),("80","#333333"),("100","#171717")]:
    prim("gray", s, v)
for s, v in [("10","#F3FBFE"),("20","#D0F0FB"),("40","#A1E2F7"),("60","#2ED1FF"),("80","#0158A9"),("100","#004A8D"),("dark","#010E2B")]:
    prim("blue", s, v)
prim("blue", "110", "#02205F")
for s, v in [("10","#FFDEDE"),("20","#FBBFBF"),("40","#FF8A8A"),("60","#FA5A5A"),("80","#E93333"),("100","#B40808"),("110","#911212"),("dark","#3D0000")]:
    prim("red", s, v)
prim("red", "120", "#650707")
for s, v in [("10","#E9F2D8"),("20","#E3EDCE"),("40","#D4E5B4"),("60","#BED690"),("80","#A3C06B"),("100","#90AE57"),("110","#454D35"),("dark","#243108")]:
    prim("green", s, v)
prim("green", "120", "#1B2E1B", note="Dark-mode success surface: a cooler green so success does not read olive on black.")
for s, v in [("10","#FFF9EE"),("20","#FFF5D4"),("40","#FDD8A0"),("60","#FCC066"),("80","#F7B550"),("100","#EDA63B"),("110","#764906"),("dark","#4C2E00")]:
    prim("amber", s, v)
prim("gray", "30", "#E0E0E0", "extended", "Soft divider and card edge: between gray/20 and gray/40. Decorative only.")
prim("gray", "70", "#424242", "extended", "Dark-mode soft divider, between gray/80 and gray/60.")
prim("azure", "10", "#F3F6FC", "extended", "Action blue at 5% on white: hover surface.")
prim("azure", "20", "#E6ECFA", "extended", "Action blue at 10% on white: selected and pressed surface.")
prim("azure", "50", "#82A1E5", "extended", "Action blue at 50% on white: soft hover edge. Decorative only.")
for _s, _v in (("20","#CCDBE8"),("40","#99B7D1"),("60","#6692BB"),("80","#336EA4")):
    prim("brand-tint", _s, _v, "extended", "Brand blue (blue/100) at 20/40/60/80% on white: the level ramp.")
prim("gray", "50", "#808080", note="Mid gray: 3:1+ against every surface in both modes.")
prim("blue", "70", "#4F91F2", note="Dark-mode brand category colour for charts.")
for i, v in enumerate(["#DBF3FF","#9ADBFE","#4EC0FF","#089BE5","#0177BC","#1F5587","#283648","#121B28"], 1):
    prim("data-blue", str(i), v, note="Sequential data ramp, even lightness steps (OKLCH).")
prim("base", "black", "#000000"); prim("base", "white", "#FFFFFF")
prim("link", "base", "#0543CB")
# Programme sub-brands
prim("pyp", "base", "#FFD200"); prim("pyp", "light", "#FFF3BC"); prim("pyp", "dark", "#3C3202")
prim("myp", "base", "#F05133"); prim("myp", "light", "#FFE1DA")
prim("myp", "dark", "#500D00")
prim("cp", "base", "#652D89");  prim("cp", "light", "#F0DEF9")
prim("cp", "dark", "#26003E")
prim("dp", "base", "#00B5CC");  prim("dp", "light", "#D6FAFF")
prim("dp", "dark", "#003137")
prim("amber", "mid", "#B6770B", note="Warning chart mark on light surfaces (3:1+); separates from red under colour-blindness.")
prim("dp",  "mid", "#0092A5", note="Chart mark on light surfaces (3:1+). Same hue as dp/base.")
prim("cp",  "mid", "#A36BCB", note="Chart mark on dark surfaces (3:1+). Same hue as cp/base.")

# Keep each ramp in light -> dark order (extended steps slot in between)
_k = lambda s: int(s) if s.isdigit() else {"base": 0, "light": 1, "mid": 2, "dark": 200}.get(s, 0)
for _g in P: P[_g] = OD(sorted(P[_g].items(), key=lambda kv: _k(kv[0])))

# Alpha overlays (compositing colour kept explicit in the name)
ALPHA = OD()
for base, rgb in (("black", (0,0,0)), ("white", (255,255,255))):
    for a in (0, 8, 16, 20, 40, 60, 80, 100):
        ALPHA[f"{base}-a{a}"] = dict(rgb=rgb, a=a/100)

def pv(ref):
    """Resolve 'gray.100' or 'alpha.black-a60' to a CSS value."""
    g, s = ref.split(".", 1)
    if g == "alpha":
        x = ALPHA[s]; r, gg, b = x["rgb"]
        return f"rgba({r}, {gg}, {b}, {x['a']:g})"
    return P[g][s]["value"]

def primvar(ref):
    g, s = ref.split(".", 1)
    return f"--color-{g}-{s}" if g != "alpha" else f"--color-{s}"

# ---------------------------------------------------------------------------
# Tier 2 — semantic tokens. What product code uses. (light, dark, usage, proposed?)
# ---------------------------------------------------------------------------
S = OD()
def sem(name, light, dark, usage, proposed=False):
    S[name] = dict(light=light, dark=dark, usage=usage, proposed=proposed)

# Backgrounds (three surface levels, as in the reference columns)
sem("bg.default", "base.white", "base.black", "Page / app canvas.")
sem("bg.subtle",  "gray.10", "gray.100", "Secondary surface: cards, panels, table stripes.")
sem("bg.muted",   "gray.20", "gray.80",  "Tertiary surface: wells, sidebars, grouped areas.")
sem("bg.overlay", "alpha.black-a60", "alpha.black-a80", "Scrim behind modals and drawers.")
sem("bg.inverse", "gray.100", "base.white", "Inverted surface for small overlays such as tooltips. Pair with text.inverse.")
sem("shadow.key", "alpha.black-a16", "alpha.black-a80", "Main (offset) layer of elevation shadows. Used by the elevation tokens, not directly.")
sem("shadow.edge", "alpha.black-a0", "gray.50", "1px outline layer of elevation shadows. Invisible in Light, where the shadow does the work; a visible edge in Dark, where black shadows cannot be seen. Used by the elevation tokens, not directly.")
sem("shadow.ambient", "alpha.black-a8", "alpha.black-a60", "Soft ambient layer of elevation shadows. Used by the elevation tokens, not directly.")

# Content-release additions (tints of existing brand and action blues; amber surface)
sem("border.soft", "gray.30", "gray.70", "Dividers and card edges that should be quiet. Decorative: controls still use border/interactive.", True)
sem("bg.action-faint", "azure.10", "blue.dark", "Hover surface for cards and rows that are links.", True)
sem("bg.action-subtle", "azure.20", "blue.110", "Selected or pressed surface for cards and rows that are links.", True)
sem("border.action-soft", "azure.50", "link.base", "Hover edge of a card or row that is a link. Decorative; the surface change and shadow carry the state.", True)
sem("bg.warm", "amber.10", "amber.dark", "Warm panel surface for notes and grouped lists. Pair with text/default.", True)
for _i, (_l, _d) in enumerate((("brand-tint.20","data-blue.7"),("brand-tint.40","data-blue.6"),("brand-tint.60","data-blue.5"),("brand-tint.80","data-blue.4"),("blue.100","blue.60")), 1):
    sem(f"level.{_i}", _l, _d, f"Level {_i} of 5 on a ramp from light to strong, for chips that rise with a score band. Decorative: write the level as text.", True)

# Text
sem("text.default",  "gray.100",  "base.white", "Body copy and headings on any bg.*.")
sem("text.subtle",   "gray.60",   "gray.40",    "Secondary copy, captions, helper text on any bg.*.")
sem("text.disabled", "gray.50",   "gray.50",    "Text in disabled controls. Deliberately lighter than text.subtle so disabled reads as disabled; still 3:1+ so it stays legible (inactive controls are exempt from WCAG 1.4.3).")
sem("text.inverse",  "base.white","gray.100",   "Text on an inverted (opposite-mode) surface.")
sem("text.on-action","base.white","base.white", "Label on action.destructive.* fills only. On action.primary.* fills use text.on-primary (navy in Dark).")
sem("text.link",        "link.base", "blue.40",  "Inline links, link-style buttons.")
sem("text.link-hover",  "blue.100",  "blue.20", "Link hover.")
sem("text.link-pressed","blue.100",  "blue.20",  "Link active/pressed.")
sem("text.error",        "red.110",   "red.20",   "Error message text on neutral surfaces (the page, a card, a panel), for example under a field. On feedback.error.bg use feedback.error.text. Always pair with an icon or a prefix, never colour alone.")
sem("text.brand",    "blue.100",  "blue.60",    "Brand-coloured text and icons on any bg.*.")

# Borders
sem("border.subtle",      "gray.20", "gray.80", "Dividers and decorative separators (no contrast requirement).")
sem("border.default",     "gray.40", "gray.60", "Card and container outlines (decorative; below 3:1, not for inputs).")
sem("border.interactive", "gray.60", "gray.40", "Boundaries of inputs, checkboxes, selects: meets 3:1 non-text contrast.")
sem("border.disabled",    "gray.40", "gray.60", "Outline of disabled controls.")
sem("border.focus",       "link.base", "blue.60", "Focus ring (2px+ outline with offset).")

# Actions
sem("action.primary.bg",          "link.base", "blue.40", "Primary button fill. Dark uses a light blue so the button stands out from the black page (3:1+) and takes a dark label.")
sem("action.primary.bg-hover",    "blue.100",  "blue.20",   "Primary button hover (Dark goes lighter).")
sem("action.primary.bg-pressed",  "blue.110",  "blue.60",  "Primary button active/pressed.")
sem("action.primary.border-pressed", "blue.100", "blue.20", "Primary pressed outline (separates the pressed fill from the surface).")
sem("text.on-primary","base.white","blue.dark","Label on action.primary.* fills. White in Light, dark navy in Dark (the Dark fills are light). Destructive buttons still use text.on-action.")
sem("action.destructive.bg",         "red.100", "red.100", "Destructive button fill.")
sem("action.destructive.bg-hover",   "red.110","red.110","Destructive hover.")
sem("action.destructive.bg-pressed", "red.120", "red.120", "Destructive active/pressed.")
sem("action.disabled.bg",     "gray.20", "gray.80", "Disabled button fill (any variant).")
sem("action.disabled.text",   "gray.50", "gray.50", "Disabled button label and icon. 3:1+ on action.disabled.bg; lighter than enabled text on purpose.")
sem("action.disabled.border", "gray.40", "gray.60", "Disabled button outline.")

# Feedback (paired surface + text)
for k, (lb, lt, lbd, db, dt, dbd, desc) in {
    "error":   ("red.10",   "red.110",   "red.110",   "red.dark",   "red.10",   "red.100",   "Error messages, invalid fields."),
    "success": ("green.10", "green.110", "green.110", "green.120", "green.10", "green.100", "Success confirmations."),
    "warning": ("amber.20", "amber.110", "amber.110", "amber.dark", "amber.10", "amber.100", "Warnings and cautions."),
}.items():
    sem(f"feedback.{k}.bg",     lb,  db,  f"{desc} Surface.")
    sem(f"feedback.{k}.text",   lt,  dt,  f"Text and icon on feedback.{k}.bg.")
    sem(f"feedback.{k}.border", lbd, dbd, f"Outline of feedback.{k} surfaces.")
sem("feedback.info.bg",     "blue.10",  "blue.dark", "Neutral information. Surface.")
sem("feedback.info.text",   "blue.100", "blue.40",   "Text and icon on feedback.info.bg.")
sem("feedback.info.border", "blue.100", "blue.60",   "Outline of feedback.info surfaces.")

# Icons (non-text; 3:1 required, 7:1 aimed)
sem("icon.default", "gray.60",   "gray.40",   "Standalone icons and icons beside body text.")
sem("icon.brand",   "blue.100",  "blue.60",   "Brand-coloured icons.")
sem("icon.success", "green.110", "green.100", "Success icons. Always pair with a label or shape, never colour alone.")
sem("icon.error",   "red.110",   "red.40",    "Error icons. Always pair with a label or shape, never colour alone.")
sem("icon.warning", "amber.110", "amber.100", "Warning icons. Always pair with a label or shape, never colour alone.")
sem("icon.info",    "blue.100",  "blue.60",   "Info icons. Always pair with a label or shape, never colour alone.")
sem("icon.on-action","base.white","base.white","Icon on action.destructive.* fills only. Icons on action.primary.* fills use icon.on-primary.")
sem("icon.on-primary","base.white","blue.dark","Icon on action.primary.* fills.")
sem("icon.disabled", "gray.50",   "gray.50",   "Disabled icon. Same value as text.disabled and action.disabled.text.")

# Reading, states, editorial
sem("text.body",      "gray.100", "gray.10",  "Long-form body copy. Off-white in dark mode to reduce glare on thin strokes (CJK, Arabic, Devanagari).")
sem("bg.hover",       "gray.20",  "gray.80",  "Row and list-item hover.")
sem("bg.selected",    "blue.10",  "blue.dark","Selected row, item or cell.")
sem("border.selected","blue.100","blue.60",  "Outline or edge marker of a selected item.")
sem("border.strong",  "gray.50",  "gray.50",  "Meaningful non-text lines (3:1+ on every surface): chart axes, separators that carry structure.")
sem("bg.highlight",   "amber.20", "amber.dark","Highlighted / marked text in running copy.")
sem("bg.code",        "gray.20",  "gray.80",  "Code and maths blocks, inline code.")

# Data visualisation (all marks 3:1+ against every bg.* in their mode)
sem("data.axis",     "gray.50", "gray.50", "Chart axes and baselines.")
sem("data.gridline", "gray.20", "gray.80", "Chart gridlines (decorative).")
sem("data.label",    "gray.60", "gray.40", "Axis labels, legends, data labels.")
sem("data.outline",  "gray.60", "gray.40", "Outline for every chart mark (bars, areas, points, legend swatches), 1px. One colour for all series so marks stay consistent and each mark meets 3:1 against the surface even when its fill does not (e.g. PYP yellow).")
sem("data.status.positive", "blue.80",   "blue.70",   "Positive / on-track marks. Blue, not green, so it stays distinct from negative for colour-blind users.")
sem("data.status.negative", "red.100",   "red.40",    "Negative / at-risk marks.")
sem("data.status.warning",  "amber.mid", "amber.60",  "Warning marks.")
sem("data.status.neutral",  "gray.50",   "gray.50",   "Neutral or no-change marks.")
for i, (l, d) in enumerate([("blue.80","blue.70"),("myp.base","myp.base"),("cp.base","cp.mid"),("dp.mid","dp.base"),("pyp.base","pyp.base"),("gray.50","gray.50")], 1):
    sem(f"data.category.{i}", l, d, f"Categorical series {i}. Use in order; pair with direct labels or patterns.")
for k, (l, d) in {"pyp":("pyp.base","pyp.base"),"myp":("myp.base","myp.base"),"dp":("dp.mid","dp.base"),"cp":("cp.base","cp.mid")}.items():
    sem(f"data.programme.{k}", l, d, f"{k.upper()} series in charts.")
for i in range(1, 9):
    sem(f"data.seq.{i}", f"data-blue.{i}", f"data-blue.{9-i}", f"Sequential scale step {i} of 8 (low to high). Reverses in dark mode so high values stay prominent.")

# Brand
sem("brand.bg-strong",      "blue.100", "blue.100", "Strongest brand fill: headers, hero bands.")
sem("brand.bg",             "blue.80",  "blue.80",  "Standard brand fill.")
sem("brand.bg-subtle",      "blue.20",  "blue.110", "Tinted brand surface.")
sem("brand.bg-faint",       "blue.10",  "blue.dark","Faintest brand surface. With brand/text-on-subtle, brand/border and brand/accent, the org-wide equivalent of programme/*.")
sem("brand.border",         "blue.100", "blue.100", "Outline of brand surfaces (decorative). Org-wide equivalent of programme/*/border.")
sem("brand.accent",         "blue.100", "blue.60",  "Brand identity colour for decorative use: rules, stripes, quote bars. Org-wide equivalent of programme/*/accent.")
sem("brand.text-on-strong", "base.white","base.white","Text on brand.bg-strong and brand.bg.")
sem("brand.border-focus",  "base.white","base.white","Focus ring on brand.bg-strong, where border/focus is under 2:1 in Light (1.1:1). Use on the Utility bar and any control on a brand strip.")
sem("brand.text-on-subtle", "blue.100", "base.white","Text on brand.bg-subtle and brand.bg-faint.")

# Programmes (sub-brands)
PROG = OD(pyp="Primary Years Programme", myp="Middle Years Programme", dp="Diploma Programme", cp="Career-related Programme")
for k, label in PROG.items():
    sem(f"programme.{k}.bg",     f"{k}.light", f"{k}.dark", f"{label} surface: tags, badges, section bands.")
    sem(f"programme.{k}.text",   "gray.100",   "base.white", f"Text on programme.{k}.bg.")
    sem(f"programme.{k}.border", f"{k}.base",  f"{k}.base", f"Outline of programme.{k} surfaces (decorative).")
    sem(f"programme.{k}.accent", f"{k}.base",  f"{k}.base", "Identity colour for decorative use only (stripes, rules). Not for text or meaningful icons.")

# ---------------------------------------------------------------------------
# Contrast contract: (fg, bg, kind) — kind 'text' needs 4.5:1 (AA; 7:1 AAA is the aim), 'ui' needs 3:1
# ---------------------------------------------------------------------------
BGS = ["bg.default", "bg.subtle", "bg.muted"]
PAIRS = []
for fg in ["text.default","text.subtle","text.link","text.link-hover","text.link-pressed","text.brand","text.error"]:
    for bg in BGS: PAIRS.append((fg, bg, "text"))
for bg in BGS:
    PAIRS.append(("border.interactive", bg, "ui"))
    PAIRS.append(("border.focus", bg, "ui"))
for b in ["action.destructive.bg","action.destructive.bg-hover","action.destructive.bg-pressed"]:
    PAIRS.append(("text.on-action", b, "text"))
for b in ["action.primary.bg","action.primary.bg-hover","action.primary.bg-pressed"]:
    PAIRS.append(("text.on-primary", b, "text"))
PAIRS.append(("action.disabled.text", "action.disabled.bg", "disabled"))
PAIRS.append(("icon.disabled", "action.disabled.bg", "disabled"))
for b in ["action.destructive.bg","action.destructive.bg-hover","action.destructive.bg-pressed"]:
    PAIRS.append(("icon.on-action", b, "icon"))
for b in ["action.primary.bg","action.primary.bg-hover","action.primary.bg-pressed"]:
    PAIRS.append(("icon.on-primary", b, "icon"))
for srf in ["bg.default","bg.subtle"]:
    PAIRS.append(("action.primary.bg", srf, "ui"))
for bg in BGS:
    PAIRS.append(("text.body", bg, "text"))
    PAIRS.append(("border.strong", bg, "ui"))
    for d in ["data.axis","data.status.positive","data.status.negative","data.status.warning","data.status.neutral"] + [f"data.category.{i}" for i in (1,2,3,4,6)] + [f"data.programme.{k}" for k in ["myp","dp","cp"]] :
        PAIRS.append((d, bg, "ui"))
for bg in BGS:
    PAIRS.append(("data.programme.pyp", bg, "outlined")); PAIRS.append(("data.category.5", bg, "outlined"))
    PAIRS.append(("data.outline", bg, "ui"))
    for ic in ["default","brand","success","error","warning","info"]: PAIRS.append((f"icon.{ic}", bg, "icon"))
    PAIRS.append(("text.disabled", bg, "disabled"))
PAIRS += [("text.default","bg.warm","text"),("text.default","bg.action-faint","text"),("text.default","bg.action-subtle","text"),("text.default","bg.highlight","text"),("text.default","bg.selected","text"),("text.default","bg.hover","text"),("text.default","bg.code","text"),("data.label","bg.default","text"),("text.inverse","bg.inverse","text")]
for k in ["error","success","warning","info"]:
    PAIRS.append((f"feedback.{k}.text", f"feedback.{k}.bg", "text"))
    PAIRS.append((f"icon.{k}", f"feedback.{k}.bg", "icon"))
PAIRS += [("brand.border-focus","brand.bg-strong","ui"),("brand.text-on-strong","brand.bg-strong","text"),("brand.text-on-strong","brand.bg","text"),
          ("brand.text-on-subtle","brand.bg-subtle","text"),("brand.text-on-subtle","brand.bg-faint","text")]
for k in PROG: PAIRS.append((f"programme.{k}.text", f"programme.{k}.bg", "text"))
# Known exceptions: reported in CONTRAST.md but do not fail the build.
EXCEPTIONS = set()
TARGET = {"text": 7.0, "ui": 3.0, "icon": 7.0, "disabled": 3.0, "outlined": 3.0}   # aim (7:1 is the AAA safety margin; missing it does not fail the build)
FLOOR  = {"text": 4.5, "ui": 3.0, "icon": 3.0, "disabled": 3.0, "outlined": 1.0}   # required (outlined marks rely on data.outline)

def lum(hexv):
    c = [int(hexv[i:i+2], 16)/255 for i in (1, 3, 5)]
    c = [v/12.92 if v <= 0.04045 else ((v+0.055)/1.055)**2.4 for v in c]
    return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2]
def ratio(a, b):
    a, b = lum(a), lum(b); return (max(a, b)+.05)/(min(a, b)+.05)
def resolve(name, theme): return pv(S[name][theme])

# ---------------------------------------------------------------------------
# Emitters
# ---------------------------------------------------------------------------
def cssname(sem_name): return "--color-" + sem_name.replace(".", "-")

def dtcg_primitives():
    out = OD(color=OD())
    for g, steps in P.items():
        out["color"][g] = OD()
        for s, d in steps.items():
            t = OD([("$type", "color"), ("$value", d["value"])])
            if d["status"] != "foundation":
                t["$description"] = d["note"]
                t["$extensions"] = {"org.status": d["status"]}
            out["color"][g][s] = t
    out["color"]["alpha"] = OD((k, OD([("$type","color"), ("$value", pv("alpha."+k))])) for k in ALPHA)
    return out

def dtcg_semantic(theme):
    out = OD(color=OD())
    for n, d in S.items():
        node = out["color"]
        parts = n.split(".")
        for p in parts[:-1]: node = node.setdefault(p, OD())
        g, s = d[theme].split(".", 1)
        t = OD([("$type","color"), ("$value", "{color.%s.%s}" % (g, s)), ("$description", d["usage"])])
        if d["proposed"]: t["$extensions"] = {"org.status": "proposed"}
        node[parts[-1]] = t
    return out

def css():
    L = ["/* Colour tokens — GENERATED by scripts/build.py. Do not edit by hand. */", "",
         "/* Tier 1: primitives. Do not use in components; reference semantic tokens instead. */", ":root {"]
    for g, steps in P.items():
        for s, d in steps.items():
            L.append(f"  --color-{g}-{s}: {d['value']};" + ("  /* " + d['status'] + " */" if d['status'] != 'foundation' else ""))
    for k in ALPHA: L.append(f"  --color-{k}: {pv('alpha.'+k)};")
    L.append("}")
    def block(theme):
        return [f"  {cssname(n)}: var({primvar(d[theme])});" for n, d in S.items()]
    L += ["", "/* Tier 2: semantic tokens — light (default) */", ":root,", '[data-theme="light"] {', "  color-scheme: light;"] + block("light") + ["}"]
    L += ["", "/* Tier 2: semantic tokens — dark (explicit) */", '[data-theme="dark"] {', "  color-scheme: dark;"] + block("dark") + ["}"]
    L += ["", "/* Tier 2: semantic tokens — dark (follow OS unless the app forces light) */",
          "@media (prefers-color-scheme: dark) {", '  :root:not([data-theme="light"]) {', "    color-scheme: dark;"] + ["  " + l for l in block("dark")] + ["  }", "}", ""]
    return "\n".join(L)

def scss():
    L = ["// Colour tokens — GENERATED by scripts/build.py. Do not edit by hand.",
         "// SCSS variables point at the CSS custom properties so theming stays runtime-switchable.", ""]
    for n in S: L.append(f"${'color-' + n.replace('.', '-')}: var({cssname(n)});")
    L += ["", "// Raw values per theme, for build-time needs (e.g. Kendo $kendo-colors maps, email templates)."]
    for theme in THEMES:
        L.append(f"$color-tokens-{theme}: (")
        for n in S: L.append(f"  '{n.replace('.', '-')}': {resolve(n, theme)},")
        L.append(");")
    return "\n".join(L) + "\n"

def ts():
    def tree(theme):
        root = OD()
        for n in S:
            node = root; parts = n.split(".")
            for p in parts[:-1]: node = node.setdefault(p, OD())
            node[parts[-1]] = resolve(n, theme)
        return root
    def camel(o):
        if isinstance(o, dict):
            return OD((k.split("-")[0] + "".join(w.title() for w in k.split("-")[1:]), camel(v)) for k, v in o.items())
        return o
    cssvars = OD()
    for n in S:
        node = cssvars; parts = n.split(".")
        for p in parts[:-1]: node = node.setdefault(p, OD())
        node[parts[-1]] = f"var({cssname(n)})"
    return ("// Colour tokens — GENERATED by scripts/build.py. Do not edit by hand.\n\n"
            "/** Theme-aware references. Use these in components (Angular styles, canvas fallbacks resolved at runtime). */\n"
            f"export const color = {json.dumps(camel(cssvars), indent=2)} as const;\n\n"
            "/** Resolved hex values per theme, for contexts without CSS variables (charts, PDFs, canvas). */\n"
            f"export const colorValues = {{\n  light: {json.dumps(camel(tree('light')), indent=2)},\n  dark: {json.dumps(camel(tree('dark')), indent=2)},\n}} as const;\n\n"
            "export type Theme = keyof typeof colorValues;\n")

KENDO = OD([
 ("app-surface","bg.default"),("on-app-surface","text.default"),("subtle","text.subtle"),
 ("surface","bg.subtle"),("surface-alt","bg.default"),("border","border.default"),("border-alt","border.interactive"),
 ("base","bg.muted"),("on-base","text.default"),
 ("primary","action.primary.bg"),("primary-hover","action.primary.bg-hover"),("primary-active","action.primary.bg-pressed"),
 ("on-primary","text.on-primary"),("primary-subtle","brand.bg-faint"),("primary-on-subtle","brand.text-on-subtle"),("primary-on-surface","text.link"),
 ("error","action.destructive.bg"),("error-hover","action.destructive.bg-hover"),("error-active","action.destructive.bg-pressed"),("on-error","text.on-action"),
 ("error-subtle","feedback.error.bg"),("error-on-subtle","feedback.error.text"),("error-on-surface","feedback.error.border"),
 ("success-subtle","feedback.success.bg"),("success-on-subtle","feedback.success.text"),
 ("warning-subtle","feedback.warning.bg"),("warning-on-subtle","feedback.warning.text"),
 ("info-subtle","feedback.info.bg"),("info-on-subtle","feedback.info.text"),
    # Roots added after the v0.5 spike: Kendo derives hover/active/subtle/on-* from these by CSS relative colour.
    ("success","feedback.success.border"),("warning","feedback.warning.border"),("info","feedback.info.border"),
    ("secondary","text.subtle"),("tertiary","brand.accent"),("inverse","bg.inverse"),
    ("series","data.category.1"),("series-a","data.category.1"),("series-b","data.category.2"),("series-c","data.category.3"),("series-d","data.category.4"),("series-e","data.category.5"),("series-f","data.category.6"),
])
def kendo():
    L = ["/* Kendo UI bridge — GENERATED by scripts/build.py.",
         " * Points Kendo Themes' --kendo-color-* custom properties at the semantic tokens, so Kendo",
         " * components follow light/dark automatically. Load AFTER the Kendo theme CSS.",
         " * Verify key names against your installed @progress/kendo-theme-* version (colour system v7+). */",
         ":root {"]
    for k, n in KENDO.items(): L.append(f"  --kendo-color-{k}: var({cssname(n)});")
    L.append("}")
    return "\n".join(L) + "\n"

def figma_vars():
    """Flat collection export: name uses '/' so Figma groups it; aliases preserved."""
    coll = OD(collections=[
        OD(name="_Primitives (hidden)", modes=["Value"], variables=[
            OD(name=f"{g}/{s}", type="COLOR", values={"Value": d["value"]}) for g, steps in P.items() for s, d in steps.items()]),
        OD(name="Semantic", modes=list(THEMES), variables=[
            OD(name=n.replace(".", "/"), type="COLOR", description=d["usage"],
               values={t: {"alias": "_Primitives (hidden)/" + d[t].replace(".", "/")} for t in THEMES}) for n, d in S.items() if not d[THEMES[0]].startswith("alpha")]),
    ])
    return coll

def ds_tokens():
    """List-shaped tokens for the design-system reference page."""
    toks = []
    for g, steps in P.items():
        for s, d in steps.items():
            u = {"foundation": "Primitive.", "corrected": "Primitive (CORRECTED from swatch). ", "extended": "Primitive (EXTENDED, not yet in foundations). "}[d["status"]]
            toks.append(OD(name=f"{g}-{s}", value=d["value"], usage=(u + d["note"]).strip() + " Do not use directly in components."))
    for n, d in S.items():
        def val(t):
            r = d[t]
            return pv(r) if r.startswith("alpha") else "{%s}" % r.replace(".", "-")
        toks.append(OD(name=n.replace(".", "-"), value=OD(light=val("light"), dark=val("dark")),
                       usage=("PROPOSED. " if d["proposed"] else "") + d["usage"] + f" CSS: var({cssname(n)})."))
    return toks

def report():
    rows, fails = [], []
    for fg, bg, kind in PAIRS:
        for t in THEMES:
            r = ratio(resolve(fg, t), resolve(bg, t))
            ok = r >= FLOOR[kind]
            rows.append((fg, bg, t, resolve(fg, t), resolve(bg, t), r, kind, ok))
            if not ok and (fg, t) not in EXCEPTIONS: fails.append(rows[-1])
    L = ["# Contrast report", "", "GENERATED by scripts/build.py. Required: text 4.5:1 (WCAG 2.2 AA, 1.4.3), non-text UI 3:1 (1.4.11). Aim: text 7:1 (AAA, 1.4.6) for robustness across dense and non-Latin scripts.", "",
         "| Foreground | Background | Theme | Fg | Bg | Ratio | Target | Result |", "|---|---|---|---|---|---|---|---|"]
    for fg, bg, t, a, b, r, kind, ok in rows:
        flag = "AAA" if r >= TARGET[kind] else ("AA only" if ok else ("known exception" if (fg, t) in EXCEPTIONS else "**FAIL**"))
        if kind in ("ui", "disabled") and ok: flag = "pass"
        if kind == "outlined": flag = "pass" if r >= 3 else "relies on data.outline"
        if kind == "icon": flag = "AAA" if r >= 7 else "pass (3:1)"
        if kind in ("text", "icon") and r >= TARGET[kind] and r < TARGET[kind] * 1.02: flag = "AAA (tight)" if kind == "text" else "pass (tight)"
        L.append(f"| `{fg}` | `{bg}` | {t} | {a} | {b} | {r:.2f} | {TARGET[kind]:g}:1 | {flag} |")
    return "\n".join(L) + "\n", fails, rows

def cvd_report():
    import itertools
    sys.path.insert(0, str(ROOT / "scripts"))
    from cvd import dE
    names = ["data.status.positive", "data.status.negative", "data.status.warning", "data.status.neutral"]
    L = ["", "## Status colours under colour-vision deficiency", "",
         "Smallest OKLab difference between any two status colours, simulated (Machado et al. 2009, full severity). Target 0.10 or more.", "",
         "| Theme | Normal | Protan | Deutan | Tritan |", "|---|---|---|---|---|"]
    worst = []
    for t in THEMES:
        row = []
        for m in ["normal", "protan", "deutan", "tritan"]:
            v = min(dE(resolve(a, t), resolve(b, t), m) for a, b in itertools.combinations(names, 2))
            row.append(v); worst.append((v, t, m))
        L.append(f"| {t} | " + " | ".join(f"{v:.3f}" for v in row) + " |")
    return "\n".join(L) + "\n", min(worst)

def main():
    w = lambda p, s: (ROOT / p).write_text(s if isinstance(s, str) else json.dumps(s, indent=2) + "\n")
    w("tokens/primitives.json", dtcg_primitives())
    w("tokens/semantic.light.json", dtcg_semantic("light"))
    w("tokens/semantic.dark.json", dtcg_semantic("dark"))
    w("dist/tokens.css", css())
    w("dist/_tokens.scss", scss())
    w("dist/tokens.ts", ts())
    w("dist/kendo-bridge.css", kendo())
    w("dist/figma-variables.json", figma_vars())
    w("dist/design-system-tokens.json", ds_tokens())
    rep, fails, rows = report()
    cv, cvw = cvd_report()
    w("CONTRAST.md", rep + cv)
    print(f"status CVD min dE {cvw[0]:.3f} ({cvw[1]}, {cvw[2]})")
    tight = [r for r in rows if r[7] and r[5] < TARGET[r[6]] * 1.02]
    below = [r for r in rows if r[7] and r[5] < TARGET[r[6]]]
    for f in below: print("AA-only", f[0], "on", f[1], f[2], round(f[5], 2))
    print(f"{sum(len(v) for v in P.values())} primitives, {len(ALPHA)} alpha, {len(S)} semantic, {len(rows)} contrast checks, {len(fails)} failures, {len(tight)} tight")
    for f in fails: print("FAIL", f)
    for f in tight: print("tight", f[0], "on", f[1], f[2], round(f[5], 2))
    sys.exit(1 if fails else 0)

if __name__ == "__main__":
    main()
