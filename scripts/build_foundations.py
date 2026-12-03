#!/usr/bin/env python3
"""
Foundations build: typography, spacing, sizing, radius, border width, elevation, motion, z-index.

Run AFTER scripts/build.py (it imports the colour data from it):
    python3 scripts/build.py && python3 scripts/build_foundations.py

Code names follow Tailwind v4's theme namespaces (--text-*, --font-*, --leading-*, --tracking-*,
--spacing-*, --radius-*, --shadow-*, --ease-*, --breakpoint-*, --container-*) so utilities such as
text-lg, p-inset-md, rounded-control, shadow-2 and ease-standard exist without extra config.
Outputs: tokens/foundations.json (DTCG), dist/foundations.css, dist/tailwind.css, dist/foundations.ts,
dist/figma-foundations.json, dist/kendo-bridge-foundations.css, FOUNDATIONS.md.
Exits 1 if any foundations check fails.
"""
import json, sys, pathlib
from collections import OrderedDict as OD

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import build as B

ROOT = B.ROOT
REM = 16

def rem(px):
    if px == 0: return "0"
    v = px / REM
    return (f"{v:.4f}".rstrip("0").rstrip(".")) + "rem"

# ---------------------------------------------------------------------------
# Tier 1 — scales (raw values, never used directly in product code)
# ---------------------------------------------------------------------------
FAMILY = OD(
    sans='"Myriad Pro", "Noto Sans", ui-sans-serif, system-ui, sans-serif',
    mono='"Source Code Pro", ui-monospace, "Cascadia Code", Menlo, Consolas, monospace')
FIGMA_FAMILY = OD(sans="Source Sans 3", mono="IBM Plex Mono")   # stand-ins until Myriad Pro / Source Code Pro are installed
FIGMA_STYLE = OD(normal="Regular", semibold="SemiBold", bold="Bold")  # Myriad Pro names this style "Semibold"
FONT_SIZE = OD(xs=12, sm=14, base=16, lg=18, xl=20, **{"2xl": 24, "3xl": 30, "4xl": 36, "5xl": 48})
FONT_WEIGHT = OD(normal=400, semibold=600, bold=700)
# Line heights are whole pixel values on the 4px grid (not ratios): fractional line boxes (e.g. 14 x 1.3 = 18.2) blur baselines and hint badly.
# Multiples of 4 stay aligned with the spacing scale and give whole-pixel half-leading. Names are the pixel value.
LEADING = OD((k, int(k)) for k in ["16", "20", "24", "28", "32", "40", "44", "60"])
TRACKING = OD(tight=-0.01, normal=0, wide=0.02, wider=0.06)  # em
SPACE = OD((k, k) for k in [])  # filled below
SPACE_STEPS = ["0", "1", "2", "3", "4", "5", "6", "8", "10", "11", "12", "16", "20", "24"]
SPACE_PX = {s: float(s) * 4 for s in SPACE_STEPS}
RADIUS = OD(none=0, xs=2, sm=4, md=8, lg=12, xl=16, full=9999)
BORDER_W = OD(none=0, thin=1, medium=2, thick=4)
BREAKPOINT = OD(sm=640, md=768, lg=1024, xl=1280, **{"2xl": 1536})
DURATION = OD(fast=100, base=200, slow=300, slower=500)
EASE = OD(standard=(0.4, 0, 0.2, 1), enter=(0, 0, 0.2, 1), exit=(0.4, 0, 1, 1))
Z = OD(base=0, sticky=1020, dropdown=1030, overlay=1040, modal=1050, popover=1060, tooltip=1070, toast=1080)
MEASURE = OD(narrow="45ch", default="66ch", wide="75ch")

# Elevation: geometry here, colour from the colour tokens shadow.key / shadow.ambient (mode-aware)
EMPHASIS = OD([("strong", ("SemiBold", "type/emphasis/strong")), ("italic", ("Italic", "type/emphasis/italic")), ("strong-italic", ("SemiBold Italic", "type/emphasis/strong-italic"))])
EMPHASIS_BASES = OD([("Default", "body"), ("Large", "body-lg"), ("Small", "body-sm")])
ELEVATION = OD([
    ("1", dict(use="Cards and raised panels.", layers=[(0, 1, 2, "key", 0), (0, 0, 1, "ambient", 0), (0, 0, 0, "edge", 1)])),
    ("2", dict(use="Menus, dropdowns, popovers.", layers=[(0, 2, 6, "key", 0), (0, 0, 2, "ambient", 0), (0, 0, 0, "edge", 1)])),
    ("3", dict(use="Drawers and side panels.", layers=[(0, 6, 16, "key", 0), (0, 0, 3, "ambient", 0), (0, 0, 0, "edge", 1)])),
    ("4", dict(use="Dialogs and toasts.", layers=[(0, 12, 32, "key", 0), (0, 0, 4, "ambient", 0), (0, 0, 0, "edge", 1)])),
])

# ---------------------------------------------------------------------------
# Tier 2 — semantic. What product code uses.
# ---------------------------------------------------------------------------
def steps(a, b): return [a, b]
INSET = OD(xs="1", sm="2", md="4", lg="6", xl="8")       # padding inside containers
STACK = OD(xs="1", sm="2", md="3", lg="4", xl="6")        # gap between related items
SECTION = OD(sm="8", md="12", lg="16")                    # gap between page sections
CONTROL = OD(sm="8", md="10", lg="12")                    # control heights 32 / 40 / 48
ICON = OD(xs="3", sm="4", md="5", lg="6", xl="8")         # 12 / 16 / 20 / 24 / 32
TARGET = OD(min="6", comfortable="11")                    # 24 (WCAG 2.5.8 AA) / 44 (2.5.5 AAA)
SEM_RADIUS = OD(control="sm", surface="md", overlay="lg", pill="full")
SEM_BORDER = OD(default="thin", strong="medium")
# Layout: page grid and shell measures. Gutter and margin are space steps; the sizes are whole pixels on the 4px grid.
LAYOUT_COLUMNS = OD(sm=4, md=8, lg=12)                    # columns below 768px / 768-1023px / 1024px and up
LAYOUT_GUTTER = OD(sm="4", lg="6")                        # 16 / 24
LAYOUT_MARGIN = OD(sm="4", md="6", lg="8")                # 16 / 24 / 32 page margin
LAYOUT_SIZE = OD([("header-height", 64), ("toolbar-height", 56), ("sidebar-width", 280), ("content-max-width", 1280), ("toc-width", 200), ("article-width", 640), ("related-width", 240)])
FOCUS = OD(ring_width="medium", ring_offset="medium")     # 2px outline, 2px offset: a stroke measure (border-width/medium), not a layout space
# Navigation size: one set of Nav item measures, four modes. M is the default and equals the unmodified nav (it is the first mode in Figma, so every
# existing instance keeps its size); S, L and XL are opt-in through data-nav-size on any container. Each value is a semantic token ("group/key") or a whole-pixel size.
# Text size and line height stay with the type roles (a text style cannot be overridden by a mode), so the nav label does not change with the mode.
NAV_MODES = ["M", "S", "L", "XL"]
NAV_SIZE = OD([
    ("item-height",    OD(M="control/md", S="control/sm", L="control/lg", XL=56)),
    ("item-padding-x", OD(M="inset/sm",   S="inset/sm",   L="stack/md",   XL="inset/md")),
    ("item-gap",       OD(M="stack/sm",   S="stack/sm",   L="stack/md",   XL="stack/md")),
    ("item-icon-size", OD(M="icon/md",    S="icon/sm",    L="icon/lg",    XL="icon/lg")),
])
NAV_GROUPS = dict(inset=INSET, stack=STACK, control=CONTROL, icon=ICON)
def nav_px(ref): return float(ref) if isinstance(ref, int) else SPACE_PX[NAV_GROUPS[ref.split("/")[0]][ref.split("/")[1]]]
def nav_css(ref): return pxval(ref) if isinstance(ref, int) else "var(--spacing-%s-%s)" % tuple(ref.split("/"))

# Type roles: (name, size, leading, weight, family, tracking, use)
ROLES = [
    ("display",   "5xl",  "60",   "bold",     "sans", "tight",  "Large numerals and page-level headlines, e.g. a result or score."),
    ("heading-1", "4xl",  "44",   "bold",     "sans", "tight",  "Page title."),
    ("heading-2", "3xl",  "40",    "semibold", "sans", "tight",  "Major section title."),
    ("heading-3", "2xl",  "32",    "semibold", "sans", "normal", "Subsection title."),
    ("heading-4", "xl",   "28",    "semibold", "sans", "normal", "Card and panel title."),
    ("heading-5", "lg",   "24",    "semibold", "sans", "normal", "Minor heading inside a panel."),
    ("body-lg",   "lg",   "28", "normal",   "sans", "normal", "Long-form reading: question stems, passages, instructions."),
    ("body",      "base", "24",  "normal",   "sans", "normal", "Default text."),
    ("body-sm",   "sm",   "20",  "normal",   "sans", "normal", "Secondary text and dense tables."),
    ("list",      "base", "24",  "normal",   "sans", "normal", "Bulleted list items. Body metrics with the marker inside the text column (not hanging) and 8px (space/stack/sm) between items."),
    ("list-numbered", "base", "24", "normal", "sans", "normal", "Numbered list items for steps in order or ranked items; use List/Bulleted when order does not matter. Same metrics as list; the number replaces the bullet and is set in text/default. One idea per item, and nest at most one level."),
    ("caption",   "xs",   "20",  "normal",   "sans", "wide",   "Footnotes, timestamps, helper text. Smallest size in the system."),
    ("label",     "sm",   "20",    "semibold", "sans", "normal", "Buttons, form labels, tabs, menu items."),
    ("label-sm",  "xs",   "16",    "semibold", "sans", "wide",   "Badges, chips and table column headings."),
    ("code",      "sm",   "20",  "normal",   "mono", "normal", "Code, identifiers, fixed-width data."),
    ("link",      "base", "24",  "normal",   "sans", "normal", "Text links in body copy and standalone. Always underlined (colour alone is not enough, WCAG 1.4.1). Colour with text/link."),
    ("link-sm",   "sm",   "20",  "normal",   "sans", "normal", "Text links inside dense UI such as tables and helper text. Always underlined. Colour with text/link."),
    ("overline",  "xs",   "16",    "semibold", "sans", "wider",  "Short uppercase eyebrow above a heading or group. A few words only; never for sentences or for scripts without letter case."),
]
EXTRA = {"link": dict(decoration="underline"), "link-sm": dict(decoration="underline"), "overline": dict(case="uppercase")}
LINK_UNDERLINE = dict(offset="0.2em", thickness="1px", offset_px=2, thickness_px=1)
FIGMA_STYLE_NAME = {"link": "Link/Default", "link-sm": "Link/Small", "overline": "Overline", "display": "Display", "heading-1": "Heading/1", "heading-2": "Heading/2", "heading-3": "Heading/3", "heading-4": "Heading/4",
    "heading-5": "Heading/5", "list": "List/Bulleted", "list-numbered": "List/Numbered", "body-lg": "Body/Large", "body": "Body/Default", "body-sm": "Body/Small", "caption": "Caption",
    "label": "Label/Default", "label-sm": "Label/Small", "code": "Code"}
def role_title(n): return FIGMA_STYLE_NAME[n]
SCRIPTS_TALL = ["ar", "fa", "ur", "hi", "bn", "ta", "te", "th", "km"]  # scripts with tall ascenders/marks

# ---------------------------------------------------------------------------
# Emitters
# ---------------------------------------------------------------------------
def v(name): return f"var(--{name})"
def pxval(p): return f"{int(p)}px" if float(p).is_integer() else f"{p}px"
def cubic(e): return "cubic-bezier(" + ", ".join(f"{x:g}" for x in e) + ")"

def shadow_css(layers):
    return ", ".join((f"{x}px {y}px {b}px {sp}px var(--color-shadow-{c})" if sp else f"{x}px {y}px {b}px var(--color-shadow-{c})").replace("0px ", "0 ") for x, y, b, c, sp in layers)

def font_shorthand(r):
    _, size, lead, weight, fam, _, _ = r
    return f"var(--font-weight-{weight}) var(--text-{size})/var(--line-height-{lead}) var(--font-{fam})"

def theme_vars(tailwind=False):
    """Name -> value, in output order. Shared by foundations.css and tailwind.css."""
    d = OD()
    d["--font-sans"] = FAMILY["sans"]; d["--font-mono"] = FAMILY["mono"]
    for k, px in FONT_SIZE.items(): d[f"--text-{k}"] = rem(px)
    for k, w in FONT_WEIGHT.items(): d[f"--font-weight-{k}"] = str(w)
    for k, l in LEADING.items(): d[f"--line-height-{k}"] = rem(l)
    for k, t in TRACKING.items(): d[f"--tracking-{k}"] = f"{t:g}em" if t else "0em"
    d["--spacing"] = "0.25rem"
    for k, s in INSET.items(): d[f"--spacing-inset-{k}"] = f"calc(var(--spacing) * {s})"
    for k, s in STACK.items(): d[f"--spacing-stack-{k}"] = f"calc(var(--spacing) * {s})"
    for k, s in SECTION.items(): d[f"--spacing-section-{k}"] = f"calc(var(--spacing) * {s})"
    for k, s in CONTROL.items(): d[f"--spacing-control-{k}"] = f"calc(var(--spacing) * {s})"
    for k, s in ICON.items(): d[f"--spacing-icon-{k}"] = f"calc(var(--spacing) * {s})"
    for k, s in TARGET.items(): d[f"--spacing-target-{k}"] = f"calc(var(--spacing) * {s})"
    for k, px in RADIUS.items(): d[f"--radius-{k}"] = pxval(px)
    for k, r in SEM_RADIUS.items(): d[f"--radius-{k}"] = v(f"radius-{r}")
    for k, px in BORDER_W.items(): d[f"--border-width-{k}"] = pxval(px)
    for k, r in SEM_BORDER.items(): d[f"--border-width-{k}"] = v(f"border-width-{r}")
    d["--focus-ring-width"] = v("border-width-medium")
    d["--focus-ring-offset"] = "var(--border-width-medium)"
    for k, e in ELEVATION.items(): d[f"--shadow-{k}"] = shadow_css(e["layers"])
    for k, ms in DURATION.items(): d[f"--duration-{k}"] = f"{ms}ms"
    for k, e in EASE.items(): d[f"--ease-{k}"] = cubic(e)
    for k, z in Z.items(): d[f"--z-{k}"] = str(z)
    for k, px in BREAKPOINT.items(): d[f"--breakpoint-{k}"] = rem(px)
    for k, m in MEASURE.items(): d[f"--container-measure-{k}"] = m
    for k in ("toc", "article", "related"): d[f"--container-{k}"] = f"var(--layout-{k}-width)"   # max-w-article, w-toc, max-w-related
    for k, n in LAYOUT_COLUMNS.items(): d[f"--layout-columns-{k}"] = str(n)
    for k, s_ in LAYOUT_GUTTER.items(): d[f"--layout-gutter-{k}"] = f"calc(var(--spacing) * {s_})"
    for k, s_ in LAYOUT_MARGIN.items(): d[f"--layout-margin-{k}"] = f"calc(var(--spacing) * {s_})"
    for k, px in LAYOUT_SIZE.items(): d[f"--layout-{k}"] = pxval(px)
    for k, m in NAV_SIZE.items(): d[f"--nav-{k}"] = nav_css(m["M"])   # M, the default mode
    return d

def role_vars():
    """Per-role custom properties (the code twin of the Figma type/<role>/* variables)."""
    d = OD()
    for r in ROLES:
        n = r[0]
        d[f"--type-{n}-family"] = v(f"font-{r[4]}")
        d[f"--type-{n}-weight"] = v(f"font-weight-{r[3]}")
        d[f"--type-{n}-size"] = v(f"text-{r[1]}")
        d[f"--type-{n}-leading"] = v(f"line-height-{r[2]}")
        d[f"--type-{n}-tracking"] = v(f"tracking-{r[5]}")
    d["--link-underline-offset"] = LINK_UNDERLINE["offset"]
    d["--link-underline-thickness"] = LINK_UNDERLINE["thickness"]
    return d

def role_decls(r, tw=False):
    n = r[0]
    L = [f"font: var(--type-{n}-weight) var(--type-{n}-size)/var(--type-{n}-leading) var(--type-{n}-family);",
         f"letter-spacing: var(--type-{n}-tracking);"]
    if tw: L.append(f"font-weight: var(--tw-font-weight, var(--type-{n}-weight));")  # lets font-semibold / font-bold override a type role
    ex = EXTRA.get(n, {})
    if ex.get("decoration"):
        L += ["text-decoration-line: underline;", "text-decoration-thickness: var(--link-underline-thickness);", "text-underline-offset: var(--link-underline-offset);"]
    if ex.get("case"): L.append(f"text-transform: {ex['case']};")
    return L

REDUCED = """@media (prefers-reduced-motion: reduce) {
  :root {
    --duration-fast: 0.01ms;
    --duration-base: 0.01ms;
    --duration-slow: 0.01ms;
    --duration-slower: 0.01ms;
  }
  /* Everything else that moves, including third-party components, stops too. */
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
    scroll-behavior: auto !important;
  }
}"""
FORCED = """/* Windows High Contrast and other forced-colours modes remove background colours. Keep filled shapes visible. */
@media (forced-colors: active) {
  /* The fill is the empty element; labels and the track (which holds the fill) keep the system colours. */
  [role="progressbar"] :empty {
    forced-color-adjust: none;
    background-color: Highlight;
  }
  [class*="bg-action-"] {
    border: var(--border-width-medium, 2px) solid ButtonText;
  }
}"""
def tall_px(r):
    """Tall-script line height: at least 1.5 x (large) or 1.7 x (small) the size and 1.15 x the Latin value, rounded up to the 4px grid."""
    import math
    x = max(FONT_SIZE[r[1]] * (1.5 if FONT_SIZE[r[1]] >= 24 else 1.7), LEADING[r[2]] * 1.15)
    return int(math.ceil(x / 4) * 4)
def lang_css():
    L = [":lang(" + "), :lang(".join(SCRIPTS_TALL) + ") {",
         "  /* Scripts with tall marks need more line height than Latin. Wide tracking breaks joined and cursive scripts. */",
         "  --tracking-tight: 0em;", "  --tracking-wide: 0em;", "  --tracking-wider: 0em;"]
    for r in ROLES:
        L.append(f"  --type-{r[0]}-leading: {rem(tall_px(r))};")
        if TRACKING[r[5]]: L.append(f"  --type-{r[0]}-tracking: 0em;")
    L.append("}")
    return "\n".join(L)

def foundations_css():
    L = ["/* Foundations tokens (type, space, size, radius, border, elevation, motion, z-index).",
         " * GENERATED by scripts/build_foundations.py. Do not edit by hand.",
         " * Load after tokens.css (elevation uses --color-shadow-key, --color-shadow-ambient and --color-shadow-edge).",
         " * Names follow Tailwind v4 theme namespaces. Tailwind projects use tailwind.css instead. */", ":root {"]
    for k, val in theme_vars().items(): L.append(f"  {k}: {val};")
    L += ["}", "", ":root {", *[f"  {k}: {val};" for k, val in role_vars().items()], "}", "", REDUCED, "", FORCED, "", lang_css(), "", "/* Type roles. Use these, not raw sizes. */"]
    for r in ROLES:
        L += [f".type-{r[0]} {{", *["  " + x for x in role_decls(r)], "}"]
    L += ["", nav_mode_css()]
    L += ["", "/* Reserve the scrollbar's space so the page does not shift sideways when a long page gets a scrollbar. */", "html {", "  scrollbar-gutter: stable;", "}",
          "", "/* Focus ring for custom controls (Kendo draws its own). Meets WCAG 2.4.13. */",
          ":focus-visible {", "  outline: var(--focus-ring-width) solid var(--color-border-focus);",
          "  outline-offset: var(--focus-ring-offset);", "}", ""]
    return "\n".join(L)


def nav_mode_css():
    L = ["/* Navigation size. M is the default; set data-nav-size=\"s\", \"l\" or \"xl\" on any container to resize the Nav items inside it. */"]
    for mode in NAV_MODES[1:]:
        L += [f'[data-nav-size="{mode.lower()}"] {{', *[f"  --nav-{k}: {nav_css(m[mode])};" for k, m in NAV_SIZE.items()], "}"]
    return "\n".join(L)

NS_UTIL = OD(bg="bg", fg="text", bd="border")
def color_utils():
    """Token name -> [(namespace, key)]. Utility = NS_UTIL[ns] + '-' + key, so the class never repeats the property word
    (bg-default, text-subtle, border-focus, bg-feedback-error, text-feedback-error)."""
    out = OD(); seen = {}
    for name in B.S:
        parts = name.split("."); g = parts[0]; res = []
        if g == "shadow": pass
        elif g in ("bg", "text", "border", "icon"):
            rest = "-".join(parts[1:])
            res = [({"bg": "bg", "text": "fg", "border": "bd", "icon": "fg"}[g], ("icon-" + rest) if g == "icon" else rest)]
        elif g == "data":
            res = [(ns, "-".join(parts)) for ns in ("bg", "fg", "bd")]
        else:
            leaf = parts[-1]; path = "-".join(parts[:-1]) if len(parts) > 2 else parts[0]
            for pre, ns in (("bg", "bg"), ("text", "fg"), ("border", "bd"), ("accent", None)):
                if leaf.startswith(pre):
                    suf = leaf[len(pre):]
                    res = [(ns, path + suf)] if ns else [("bg", path + "-accent"), ("bd", path + "-accent")]
                    break
        for ns, key in res:
            assert (ns, key) not in seen, ("duplicate colour utility", ns, key, name, seen[(ns, key)])
            seen[(ns, key)] = name
        if name in ("action.primary.bg", "action.destructive.bg"):  # a filled action colour is also used as a border, e.g. the selected Tab bar
            res = res + [("bd", res[0][1])]
        out[name] = res
    return out

def tailwind_css():
    """Tailwind v4 theme: semantic colours only (no default palette, no primitives as utilities)."""
    L = ["/* Tailwind v4 theme — GENERATED by scripts/build_foundations.py. Do not edit by hand.",
         " * Usage in your entry CSS:",
         " *   @import \"tailwindcss\";",
         " *   @import \"./tailwind.css\";",
         " * Removes Tailwind's default palette and scales so only these tokens produce utilities.",
         " * Colour classes name the token without repeating the property: bg-default, text-subtle, border-interactive, bg-feedback-error, text-feedback-error. See dist/tailwind-classes.json. Opacity modifiers (bg-default/50) are not supported; use a token.",
         " * Dark mode: colours follow the OS (prefers-color-scheme) unless the page sets data-theme=\"light\" or \"dark\" on <html>, which always wins. No script is needed for OS-following.",
         " * Colour utilities exist for background (bg-*), text and icons (text-*), and for every border form: border-*, border-x/y/t/r/b/l/s/e-*, outline-*, ring-*, divide-*, decoration-*. Also bg-transparent, border-transparent and text-transparent.",
         " * Primitives are defined below as plain variables (no utilities) and must not be used in components. */",
         "", "/* Tier 1: colour primitives (not registered as theme values, so no utilities are generated). */", ":root {"]
    for g, st in B.P.items():
        for s, d in st.items(): L.append(f"  --primitive-{g}-{s}: {d['value']};")
    for k in B.ALPHA: L.append(f"  --primitive-{k}: {B.pv('alpha.' + k)};")
    L += ["}", ""]
    pr = lambda ref: "var(--primitive-" + (ref.split(".", 1)[1] if ref.startswith("alpha.") else ref.replace(".", "-")) + ")"
    L += ["@custom-variant dark (&:where([data-theme=\"dark\"], [data-theme=\"dark\"] *));", "",
          "@theme {", "  --color-*: initial;", "  --text-*: initial;", "  --font-weight-*: initial;", "  --leading-*: initial;",
          "  --tracking-*: initial;", "  --radius-*: initial;", "  --shadow-*: initial;", "  --ease-*: initial;", "  --blur-*: initial;",
          "  --inset-shadow-*: initial;", "  --drop-shadow-*: initial;"]
    for ns in NS_UTIL: L.append(f"  --{ns}-*: initial;")
    for k, val in theme_vars().items():
        if k.startswith("--z-") or k.startswith("--layout-") or k.startswith("--nav-") or k.startswith("--duration-") or k.startswith("--border-width") or k.startswith("--focus-"):
            continue  # plain variables below; Tailwind has no theme namespace for these
        L.append(f"  {k}: {val};")
    L += ["}", "",
          "/* Colour: canonical --color-* variables live in :root and [data-theme=dark] (below), so a mode switch is a variable swap.",
          " * They are NOT in @theme, so Tailwind does not make bg-bg-default style utilities. Instead each token is exposed in a",
          " * per-property namespace (--bg-*, --fg-*, --bd-*) and three functional utilities read from it. */",
          "@theme inline {"]
    for n, res in color_utils().items():
        for ns, key in res: L.append(f"  --{ns}-{key}: var({B.cssname(n)});")
    L += ["  --bg-transparent: transparent;", "  --bd-transparent: transparent;", "  --fg-transparent: transparent;"]
    L += ["}", "", "@utility bg-* { background-color: --value(--bg-*); }", "@utility text-* { color: --value(--fg-*); }", "@utility border-* { border-color: --value(--bd-*); }",
          *[f"@utility border-{sd}-* {{ {prop}: --value(--bd-*); }}" for sd, prop in (("x", "border-inline-color"), ("y", "border-block-color"), ("t", "border-top-color"), ("r", "border-right-color"), ("b", "border-bottom-color"), ("l", "border-left-color"), ("s", "border-inline-start-color"), ("e", "border-inline-end-color"))],
          "@utility outline-* { outline-color: --value(--bd-*); }", "@utility accent-* { accent-color: --value(--bg-*); }", "@utility bg-icon-* { background-color: --value(--fg-icon-*); }", "@utility border-icon-* { border-color: --value(--fg-icon-*); }", "@utility ring-* { --tw-ring-color: --value(--bd-*); }", "@utility divide-* { & > :not(:last-child) { border-color: --value(--bd-*); } }", "@utility decoration-* { text-decoration-color: --value(--fg-*); }", *[f"@utility z-{n} {{ z-index: var(--z-{n}); }}" for n in ("base", "sticky", "dropdown", "overlay", "modal", "popover", "tooltip", "toast")], "",
          "/* Variables with no Tailwind theme namespace. Use as z-(--z-modal), duration-(--duration-base), border-(length:--border-width-default). */",
          ":root {"]
    for k, val in theme_vars().items():
        if k.startswith("--z-") or k.startswith("--layout-") or k.startswith("--nav-") or k.startswith("--duration-") or k.startswith("--border-width") or k.startswith("--focus-"):
            L.append(f"  {k}: {val};")
    L += [f"  {k}: {val};" for k, val in role_vars().items()]
    L += [f"  {B.cssname(n)}: {pr(d['light'])};" for n, d in B.S.items()]
    L += ["  color-scheme: light;", "}", ""]
    dk = [f"  {B.cssname(n)}: {pr(d['dark'])};" for n, d in B.S.items()]
    L += ['[data-theme="dark"] {', "  color-scheme: dark;"] + dk + ["}", "",
          "@media (prefers-color-scheme: dark) {", '  :root:not([data-theme="light"]) {', "    color-scheme: dark;"] + ["  " + x for x in dk] + ["  }", "}", "",
          REDUCED, "", FORCED, "", lang_css(), "", "/* Type roles as utilities: class=\"type-body-lg\". */"]
    for r in ROLES:
        L += [f"@utility type-{r[0]} {{", *["  " + x for x in role_decls(r, tw=True)], "}"]
    L += ["", nav_mode_css()]
    L += ["", "@layer base {", "  html {", "    scrollbar-gutter: stable;", "  }", "  :focus-visible {", "    outline: var(--focus-ring-width) solid var(--color-border-focus);",
          "    outline-offset: var(--focus-ring-offset);", "  }", "}", ""]
    return "\n".join(L)

def dtcg():
    def dim(px): return pxval(px) if px else "0px"
    out = OD()
    out["font"] = OD(family=OD((k, OD([("$type", "fontFamily"), ("$value", [x.strip().strip('"') for x in f.split(",")])])) for k, f in FAMILY.items()),
                     size=OD((k, OD([("$type", "dimension"), ("$value", dim(px))])) for k, px in FONT_SIZE.items()),
                     weight=OD((k, OD([("$type", "fontWeight"), ("$value", w)])) for k, w in FONT_WEIGHT.items()))
    out["line-height"] = OD((k, OD([("$type", "dimension"), ("$value", f"{l}px")])) for k, l in LEADING.items())
    out["tracking"] = OD((k, OD([("$type", "dimension"), ("$value", f"{t:g}em")])) for k, t in TRACKING.items())
    out["space"] = OD((s, OD([("$type", "dimension"), ("$value", dim(SPACE_PX[s]))])) for s in SPACE_STEPS)
    sem = OD()
    for grp, m in (("inset", INSET), ("stack", STACK), ("section", SECTION), ("control", CONTROL), ("icon", ICON), ("target", TARGET)):
        sem[grp] = OD((k, OD([("$type", "dimension"), ("$value", "{space.%s}" % s)])) for k, s in m.items())
    out["size"] = sem
    out["layout"] = OD(columns=OD((k, OD([("$type", "number"), ("$value", n)])) for k, n in LAYOUT_COLUMNS.items()),
                       gutter=OD((k, OD([("$type", "dimension"), ("$value", "{space.%s}" % x)])) for k, x in LAYOUT_GUTTER.items()),
                       margin=OD((k, OD([("$type", "dimension"), ("$value", "{space.%s}" % x)])) for k, x in LAYOUT_MARGIN.items()),
                       **{k: OD([("$type", "dimension"), ("$value", dim(px))]) for k, px in LAYOUT_SIZE.items()})
    ref = lambda r: pxval(r) if isinstance(r, int) else "{size.%s.%s}" % tuple(r.split("/"))
    out["nav"] = OD((k, OD([("$type", "dimension"), ("$value", ref(m["M"])),
        ("$extensions", {"org.modes": OD((md, ref(m[md])) for md in NAV_MODES[1:]), "org.default-mode": "M"})])) for k, m in NAV_SIZE.items())
    out["radius"] = OD(**{k: OD([("$type", "dimension"), ("$value", dim(px))]) for k, px in RADIUS.items()},
                       **{k: OD([("$type", "dimension"), ("$value", "{radius.%s}" % r)]) for k, r in SEM_RADIUS.items()})
    out["border-width"] = OD(**{k: OD([("$type", "dimension"), ("$value", dim(px))]) for k, px in BORDER_W.items()},
                             **{k: OD([("$type", "dimension"), ("$value", "{border-width.%s}" % r)]) for k, r in SEM_BORDER.items()})
    out["focus"] = OD([("ring-width", OD([("$type", "dimension"), ("$value", "{border-width.medium}")])),
                       ("ring-offset", OD([("$type", "dimension"), ("$value", dim(2))]))])
    out["elevation"] = OD((k, OD([("$type", "shadow"), ("$description", e["use"]),
        ("$value", [OD(offsetX=f"{x}px", offsetY=f"{y}px", blur=f"{b}px", spread=f"{sp}px", color="{color.shadow.%s}" % c) for x, y, b, c, sp in e["layers"]])]))
        for k, e in ELEVATION.items())
    out["duration"] = OD((k, OD([("$type", "duration"), ("$value", f"{ms}ms")])) for k, ms in DURATION.items())
    out["ease"] = OD((k, OD([("$type", "cubicBezier"), ("$value", list(e))])) for k, e in EASE.items())
    out["z"] = OD((k, OD([("$type", "number"), ("$value", z)])) for k, z in Z.items())
    out["breakpoint"] = OD((k, OD([("$type", "dimension"), ("$value", dim(px))])) for k, px in BREAKPOINT.items())
    out["type"] = OD((r[0], OD([("$type", "typography"), ("$description", r[6]), ("$value", OD(
        fontFamily="{font.family.%s}" % r[4], fontSize="{font.size.%s}" % r[1], fontWeight="{font.weight.%s}" % r[3],
        lineHeight="{line-height.%s}" % r[2], letterSpacing="{tracking.%s}" % r[5])), *([("$extensions", {"org.type": EXTRA[r[0]]})] if r[0] in EXTRA else [])])) for r in ROLES)
    return out

def ts():
    flat = OD((k[2:].replace("-", "_"), val) for k, val in theme_vars().items())
    camel = lambda s: "".join(p if i == 0 else p.capitalize() for i, p in enumerate(s.split("_")))
    body = ",\n".join(f"  {camel(k)}: {json.dumps(val)}" for k, val in flat.items())
    roles = json.dumps(OD((r[0], OD(size=r[1], leading=r[2], weight=r[3], family=r[4], tracking=r[5], use=r[6])) for r in ROLES), indent=2)
    bp = json.dumps(OD((k, px) for k, px in BREAKPOINT.items()))
    return ("// Foundations tokens — GENERATED by scripts/build_foundations.py. Do not edit by hand.\n"
            f"export const foundations = {{\n{body},\n}} as const;\n\n"
            f"export const typeRoles = {roles} as const;\n\n"
            f"export const breakpointsPx = {bp} as const;\n")

def figma_json():
    """Everything the Figma build needs, in one place."""
    return OD(
        collection_names=OD(primitives="_Primitives (hidden)", colour="Colour", scale="_Scale (hidden)", foundations="Foundations", nav_size="Navigation Size"),
        collections=OD(
            scale=OD(
                font_family=FIGMA_FAMILY, font_style=FIGMA_STYLE,
                font_size=OD(FONT_SIZE), font_weight=OD(FONT_WEIGHT),
                space=OD((s, SPACE_PX[s]) for s in SPACE_STEPS), radius=OD(RADIUS), border_width=OD(BORDER_W)),
            semantic=OD(
                inset=OD((k, "space/" + s) for k, s in INSET.items()), stack=OD((k, "space/" + s) for k, s in STACK.items()),
                section=OD((k, "space/" + s) for k, s in SECTION.items()), control=OD((k, "space/" + s) for k, s in CONTROL.items()),
                icon=OD((k, "space/" + s) for k, s in ICON.items()), target=OD((k, "space/" + s) for k, s in TARGET.items()),
                layout=OD(columns=OD(LAYOUT_COLUMNS), gutter=OD((k, "space/" + x) for k, x in LAYOUT_GUTTER.items()),
                          margin=OD((k, "space/" + x) for k, x in LAYOUT_MARGIN.items()), size=OD(LAYOUT_SIZE)),
                radius=OD((k, "radius/" + r) for k, r in SEM_RADIUS.items()), border_width=OD((k, "border-width/" + r) for k, r in SEM_BORDER.items()),
                focus=OD([("ring-width", "border-width/medium"), ("ring-offset", "border-width/medium")]))),
        nav_size=OD(collection="Navigation Size", modes=NAV_MODES, default_mode="M",
                    variables=OD(("nav/" + k.replace("item-", "item/"), OD((md, ("size/" + m[md]) if isinstance(m[md], str) else m[md]) for md in NAV_MODES)) for k, m in NAV_SIZE.items())),
        text_styles=[OD(name=role_title(r[0]), role=r[0], size=r[1], size_px=FONT_SIZE[r[1]], weight=r[3], family=r[4],
                        leading=r[2], leading_ratio=round(LEADING[r[2]] / FONT_SIZE[r[1]], 3), tracking_em=TRACKING[r[5]], use=r[6],
                        leading_px=LEADING[r[2]], tracking_px=round(FONT_SIZE[r[1]] * TRACKING[r[5]], 3),
                        decoration=EXTRA.get(r[0], {}).get("decoration"), text_case=EXTRA.get(r[0], {}).get("case")) for r in ROLES],
        emphasis_styles=[OD(name=f"Emphasis/{k.replace('-', ' ').capitalize()}/{lab}", based_on=role_title(role), font_style=fs, variable=var) for k, (fs, var) in EMPHASIS.items() for lab, role in EMPHASIS_BASES.items()],
        link_underline=OD(offset_px=LINK_UNDERLINE["offset_px"], thickness_px=LINK_UNDERLINE["thickness_px"]),
        effect_styles=[OD(name="Elevation/" + k, use=e["use"], layers=[OD(x=x, y=y, blur=b, spread=sp, colour="shadow/" + c) for x, y, b, c, sp in e["layers"] if c != "edge"])
                       for k, e in ELEVATION.items()])

def kendo_sizing_css():
    L = ["/* Kendo UI control sizing — GENERATED by scripts/build_foundations.py. OPTIONAL.",
         " * Kendo sizes controls from padding plus line-height (md renders about 34px). This sets a floor",
         " * from the control-size tokens (32 / 40 / 48) so Kendo matches the Figma components.",
         " * Load AFTER kendo-bridge-foundations.css. Remove it to fall back to Kendo's own sizing. */"]
    for sz in ("sm", "md", "lg"):
        L.append(f".k-button-{sz}, .k-input-{sz}, .k-picker-{sz} {{ min-height: var(--spacing-control-{sz}); }}")
    L.append(".k-picker .k-input-button, .k-input .k-input-button { min-height: 0; } /* buttons inside inputs fill the field, not exceed it */")
    return "\n".join(L) + "\n"

def kendo_layers_css():
    return """/* Kendo UI layering — GENERATED by scripts/build_foundations.py. OPTIONAL.
 * Kendo hard-codes z-index (popups 601, overlays 10000, windows and dialogs 11500+), some of it inline,
 * so variables cannot reach it. !important is deliberate. Maps Kendo layers onto the --z-* scale so
 * app chrome (sticky 1020) cannot cover a Kendo popup, and popups opened from a dialog sit above it.
 * Load AFTER the Kendo theme. */
.k-overlay { z-index: var(--z-overlay) !important; }
.k-window, .k-dialog-wrapper { z-index: var(--z-modal) !important; }
.k-animation-container, .k-popup { z-index: var(--z-popover) !important; }
.k-notification-container, .k-notification-group { z-index: var(--z-toast) !important; }
"""

def kendo_css():
    L = ["/* Kendo UI bridge for foundations — GENERATED by scripts/build_foundations.py.",
         " * UNTESTED against a Kendo install. Key names are from Kendo Themes' custom-property system (v7+);",
         " * verify against your @progress/kendo-theme-* version before relying on it. Load AFTER the Kendo theme CSS. */", ":root {",
         "  --kendo-font-family: var(--font-sans);", "  --kendo-font-family-monospace: var(--font-mono);",
         "  --kendo-font-size: var(--text-base);", "  --kendo-font-size-xs: var(--text-xs);", "  --kendo-font-size-sm: var(--text-sm);",
         "  --kendo-font-size-md: var(--text-base);", "  --kendo-font-size-lg: var(--text-lg);", "  --kendo-font-size-xl: var(--text-xl);",
         "  --kendo-line-height: var(--line-height-24);", "  --kendo-font-weight: var(--font-weight-normal);",
         "  --kendo-font-weight-bold: var(--font-weight-semibold);",
         "  --kendo-border-radius-sm: var(--radius-sm);", "  --kendo-border-radius-md: var(--radius-sm);", "  --kendo-border-radius-lg: var(--radius-md);",
         "  --kendo-border-radius-xl: var(--radius-lg);",
         "  --kendo-font-family-sans: var(--font-sans);", "  --kendo-font-family-sans-serif: var(--font-sans);",
         "  --kendo-spacing-base: var(--spacing);", "  --kendo-border-radius-base: var(--radius-sm);",
         "  --kendo-border-radius-xxl: var(--radius-lg);", "  --kendo-border-radius-xxxl: var(--radius-xl);",
         "  --kendo-border-radius-full: var(--radius-full);"]
    for i in range(1, 7): L.append(f"  --kendo-spacing-{i}: calc(var(--spacing) * {i});")
    for i in (8, 10, 12): L.append(f"  --kendo-spacing-{i}: calc(var(--spacing) * {i});")
    for i, k in enumerate(ELEVATION, 1): L.append(f"  --kendo-elevation-{i}: var(--shadow-{k});")
    L += ["}", ""]
    return "\n".join(L)

# ---------------------------------------------------------------------------
# Checks
# ---------------------------------------------------------------------------
def checks():
    res = []
    def chk(name, ok, detail=""): res.append((name, bool(ok), detail))
    asc = lambda xs: all(a < b for a, b in zip(xs, xs[1:]))
    chk("font sizes ascend", asc(list(FONT_SIZE.values())))
    chk("smallest font size is 12px or more", min(FONT_SIZE.values()) >= 12)
    chk("body text is 16px", FONT_SIZE["base"] == 16)
    chk("leadings ascend", asc(list(LEADING.values())))
    chk("every line height is a multiple of 4px", all(isinstance(l, int) and l % 4 == 0 for l in LEADING.values()))
    chk("tall-script line heights are multiples of 4px", all(tall_px(r) % 4 == 0 for r in ROLES))
    chk("reading and dense-text roles keep 1.4 or more", all(LEADING[r[2]] / FONT_SIZE[r[1]] >= 1.4 for r in ROLES if r[0] in ("body", "body-lg", "body-sm", "caption", "link", "link-sm", "code")))
    chk("body, body-lg, caption and link keep 1.5 or more", all(LEADING[r[2]] / FONT_SIZE[r[1]] >= 1.5 for r in ROLES if r[0] in ("body", "body-lg", "caption", "link")))
    chk("every role is at least 1.2 line height", all(LEADING[r[2]] / FONT_SIZE[r[1]] >= 1.2 for r in ROLES))
    chk("single-line labels leave 4px or more beyond the glyph (size x leading)", all(LEADING[r[2]] >= FONT_SIZE[r[1]] + 3 for r in ROLES), "label roles")
    hs = [FONT_SIZE[r[1]] for r in ROLES if r[0].startswith("heading")]
    chk("heading sizes never increase", all(a >= b for a, b in zip(hs, hs[1:])))
    chk("heading-1 to heading-4 are distinct sizes", len(set(hs[:4])) == 4)
    chk("spacing steps ascend", asc([SPACE_PX[s] for s in SPACE_STEPS if s != "0"]))
    chk("every spacing step is a multiple of 4px", all(SPACE_PX[s] % 4 == 0 for s in SPACE_STEPS))
    sem_px = [SPACE_PX[v] for m in (INSET, STACK, SECTION, CONTROL, ICON, TARGET) for v in m.values()]
    chk("every semantic space, size, icon and target value is a multiple of 4px", all(x % 4 == 0 for x in sem_px))
    chk("breakpoints are multiples of 4px", all(b % 4 == 0 for b in BREAKPOINT.values()))
    ref = lambda m: [SPACE_PX[x] for x in m.values()]
    chk("semantic spacing resolves to scale steps", all(x in SPACE_PX for m in (INSET, STACK, SECTION, CONTROL, ICON, TARGET) for x in m.values()))
    chk("inset, stack, section scales ascend", all(asc(ref(m)) for m in (INSET, STACK, SECTION)))
    chk("control heights ascend", asc(ref(CONTROL)))
    chk("every control is at least 24px (WCAG 2.5.8 AA)", min(ref(CONTROL)) >= 24)
    chk("target-min is 24px and comfortable is 44px (WCAG 2.5.8 / 2.5.5)", SPACE_PX[TARGET["min"]] == 24 and SPACE_PX[TARGET["comfortable"]] == 44)
    chk("largest control is at least 44px", max(ref(CONTROL)) >= 44)
    chk("radius scale ascends", asc([v for k, v in RADIUS.items() if k != "full"]))
    chk("semantic radii resolve", all(r in RADIUS for r in SEM_RADIUS.values()))
    chk("border widths ascend", asc(list(BORDER_W.values())))
    chk("focus ring is 2px or more (WCAG 2.4.13)", BORDER_W[FOCUS["ring_width"]] >= 2)
    chk("focus ring colour token exists", "border.focus" in B.S)
    chk("shadow colour tokens exist", all(k in B.S for k in ("shadow.key","shadow.ambient","shadow.edge")))
    chk("elevation blur ascends", asc([max(l[2] for l in e["layers"]) for e in ELEVATION.values()]))
    chk("durations ascend", asc(list(DURATION.values())))
    chk("longest duration is 500ms or less", max(DURATION.values()) <= 500)
    chk("z-index ascends", asc(list(Z.values())))
    chk("breakpoints ascend", asc(list(BREAKPOINT.values())))
    chk("layout columns ascend and are 4, 8 or 12", asc(list(LAYOUT_COLUMNS.values())) and set(LAYOUT_COLUMNS.values()) <= {4, 8, 12})
    chk("gutters and margins resolve to scale steps and ascend", all(x in SPACE_PX for m in (LAYOUT_GUTTER, LAYOUT_MARGIN) for x in m.values()) and asc([SPACE_PX[x] for x in LAYOUT_GUTTER.values()]) and asc([SPACE_PX[x] for x in LAYOUT_MARGIN.values()]))
    chk("layout sizes are on the 4px grid", all(px % 4 == 0 for px in LAYOUT_SIZE.values()))
    chk("content max width equals the xl breakpoint", LAYOUT_SIZE["content-max-width"] == BREAKPOINT["xl"])
    chk("header and toolbar are at least 44px tall", LAYOUT_SIZE["header-height"] >= 44 and LAYOUT_SIZE["toolbar-height"] >= 44)
    npx = {md: [nav_px(m[md]) for m in NAV_SIZE.values()] for md in NAV_MODES}
    heights = {md: nav_px(NAV_SIZE["item-height"][md]) for md in NAV_MODES}
    chk("nav size: M is the default (first) mode and equals the unmodified nav (40px item, 8px padding, 8px gap, 20px icon)", NAV_MODES[0] == "M" and npx["M"] == [40, 8, 8, 20])
    chk("nav size: item height ascends S, M, L, XL", asc([heights[m] for m in ("S", "M", "L", "XL")]))
    chk("nav size: every item is at least 24px tall (WCAG 2.5.8 AA)", min(heights.values()) >= 24)
    chk("nav size (AAA margin, not required): the L and XL items reach 44px (2.5.5)", heights["L"] >= 44 and heights["XL"] >= 44)
    chk("nav size: every value is on the 4px grid", all(x % 4 == 0 for v in npx.values() for x in v))
    chk("nav size: icon plus 8px fits inside the item height in every mode", all(npx[m][3] + 8 <= heights[m] for m in NAV_MODES))
    chk("nav size: every mode defines every variable", all(set(m) == set(NAV_MODES) for m in NAV_SIZE.values()))
    chk("nav size: modes are emitted in both outputs", all('data-nav-size="xl"' in f() for f in (foundations_css, tailwind_css)))
    chk("reduced-motion block is emitted", "prefers-reduced-motion" in foundations_css())
    chk("forced-colours block is emitted in both outputs", "forced-colors: active" in foundations_css() and "forced-colors: active" in tailwind_css())
    chk("links are always underlined (WCAG 1.4.1)", all(EXTRA.get(r[0], {}).get("decoration") == "underline" for r in ROLES if r[0].startswith("link")))
    chk("overline is 12px or more and spaced at 0.05em or more", all(FONT_SIZE[r[1]] >= 12 and TRACKING[r[5]] >= 0.05 for r in ROLES if EXTRA.get(r[0], {}).get("case") == "uppercase"))
    chk("uppercase is only used by overline", [r[0] for r in ROLES if EXTRA.get(r[0], {}).get("case")] == ["overline"])
    chk("link underline is 1px or more", LINK_UNDERLINE["thickness_px"] >= 1)
    chk("every role has a tall-script line height", all(tall_px(r) >= LEADING[r[2]] for r in ROLES))
    chk("roles use only defined tokens", all(r[1] in FONT_SIZE and r[2] in LEADING and r[3] in FONT_WEIGHT and r[4] in FAMILY and r[5] in TRACKING for r in ROLES))
    return res

def doc():
    L = ["# Foundations", "", "GENERATED by `scripts/build_foundations.py`. Names follow Tailwind v4 theme namespaces.", ""]
    L += ["## Type scale and roles", "", "| Role | Size | Line height | Weight | Tracking | Use |", "|---|---|---|---|---|---|"]
    for r in ROLES:
        L.append(f"| `type-{r[0]}` | {FONT_SIZE[r[1]]}px (`text-{r[1]}`) | {LEADING[r[2]]}px ({LEADING[r[2]] / FONT_SIZE[r[1]]:.2f}) | {FONT_WEIGHT[r[3]]} | {TRACKING[r[5]]:g}em | {r[6]} |")
    L += ["", "In-text links are always underlined; colour them with `text/link`. Navigation menus (Mega menu, Menu link, Nav item, Tab, Table of contents) are the exception and are never underlined. Overline is the only uppercase style: keep it to a few words, and do not use uppercase for scripts without case (Arabic, Hindi, Thai, CJK) or rely on it for Turkish without a lang attribute.", "", "Typeface: Myriad Pro (Source Sans 3 in Figma until installed). Mono: Source Code Pro (IBM Plex Mono in Figma). Scripts Myriad Pro does not cover fall back to Noto Sans.", ""]
    L += ["## Spacing", "", "Base unit 4px (`--spacing: 0.25rem`). Utilities `p-4`, `gap-2` follow Tailwind's numeric scale.", "",
          "| Token | Steps | Resolves to |", "|---|---|---|"]
    for name, m in (("inset", INSET), ("stack", STACK), ("section", SECTION), ("control", CONTROL), ("icon", ICON), ("target", TARGET)):
        for k, s in m.items(): L.append(f"| `spacing-{name}-{k}` | {s} | {int(SPACE_PX[s])}px |")
    L += ["", "## Layout", "", "| Token | Value |", "|---|---|"]
    for k, n in LAYOUT_COLUMNS.items(): L.append(f"| `layout-columns-{k}` | {n} columns |")
    for k, x in LAYOUT_GUTTER.items(): L.append(f"| `layout-gutter-{k}` | {int(SPACE_PX[x])}px |")
    for k, x in LAYOUT_MARGIN.items(): L.append(f"| `layout-margin-{k}` | {int(SPACE_PX[x])}px |")
    for k, px in LAYOUT_SIZE.items(): L.append(f"| `layout-{k}` | {px}px |")
    L += ["", "## Navigation size", "", "Four modes for the Nav item (Bar, Pill, Menu and Category styles; Compact keeps its own 32px size). M is the default and matches the nav as built, so nothing changes until a mode is chosen. In Figma the modes live in the Navigation Size collection (M first, so it is the default); in code set `data-nav-size=\"s\"`, `\"l\"` or `\"xl\"` on any container. Label text size and line height stay with the type roles.", "",
          "| Token | " + " | ".join(NAV_MODES) + " |", "|---|" + "---|" * len(NAV_MODES)]
    for k, m in NAV_SIZE.items(): L.append(f"| `--nav-{k}` | " + " | ".join(f"{int(nav_px(m[md]))}px" for md in NAV_MODES) + " |")
    L += ["", "## Radius, border, focus", "", "| Token | Value |", "|---|---|"]
    for k, r in SEM_RADIUS.items(): L.append(f"| `radius-{k}` | {RADIUS[r]}px (`radius-{r}`) |")
    for k, r in SEM_BORDER.items(): L.append(f"| `border-width-{k}` | {BORDER_W[r]}px |")
    L.append("| `focus-ring-width` / `focus-ring-offset` | 2px / 2px (stroke measures from border-width/medium, not layout space) |")
    L += ["", "## Elevation", "", "| Token | Use |", "|---|---|"]
    for k, e in ELEVATION.items(): L.append(f"| `shadow-{k}` | {e['use']} |")
    L += ["", "## Motion and layering", "", "Durations: " + ", ".join(f"{k} {ms}ms" for k, ms in DURATION.items()) + ". Easing: standard, enter, exit. Durations drop to ~0 under `prefers-reduced-motion`.", "",
          "Z-index: " + ", ".join(f"{k} {z}" for k, z in Z.items()) + ". Kendo popups use their own z-index; check the stacking order in the spike.", "",
          "## Checks", ""]
    for n, ok, d in checks(): L.append(f"- {'PASS' if ok else 'FAIL'}: {n}")
    return "\n".join(L) + "\n"

def main():
    w = lambda p, s: (ROOT / p).write_text(s if isinstance(s, str) else json.dumps(s, indent=2) + "\n")
    w("tokens/foundations.json", dtcg())
    w("dist/foundations.css", foundations_css())
    w("dist/tailwind.css", tailwind_css())
    w("dist/foundations.ts", ts())
    w("dist/tailwind-classes.json", OD((NS_UTIL[ns] + "-" + k, n) for n, res in color_utils().items() for ns, k in res))
    w("dist/tailwind-class-list.txt", "\n".join(sorted({c for _, res in color_utils().items() for ns, k in res for c in [NS_UTIL[ns] + "-" + k]})) + "\n")
    w("dist/figma-foundations.json", figma_json())
    w("dist/kendo-bridge-foundations.css", kendo_css())
    w("dist/kendo-bridge-sizing.css", kendo_sizing_css())
    w("dist/kendo-bridge-layers.css", kendo_layers_css())
    w("FOUNDATIONS.md", doc())
    res = checks(); bad = [r for r in res if not r[1] and 'AAA margin' not in r[0]]  # an AAA check is reported, never fatal
    print(f"{len(theme_vars())} css variables, {len(ROLES)} type roles, {len(ELEVATION)} elevations, {len(res)} checks, {len(bad)} failures")
    for n, _, d in bad: print("FAIL", n, d)
    sys.exit(1 if bad else 0)

if __name__ == "__main__":
    main()
