#!/usr/bin/env python3
"""Render the system reference from the authored copy plus the token data.
Outputs: docs/REFERENCE.md, docs/figma-pages.json, dist/system.json. Run after build.py and build_foundations.py."""
import json, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import build as B
import build_foundations as F
import reference_content as C

ROOT = pathlib.Path(__file__).resolve().parent.parent
OD = dict

def classes():
    m = json.loads((ROOT / "dist/tailwind-classes.json").read_text())
    out = {}
    for c, t in m.items(): out.setdefault(t, []).append(c)
    return out

def colour_tokens():
    cl = classes(); out = []
    for n, d in B.S.items():
        out.append(OD(figma=n.replace(".", "/"), css="var(" + B.cssname(n) + ")", tailwind=cl.get(n, []),
                      light=B.resolve(n, "light"), dark=B.resolve(n, "dark"), usage=d["usage"]))
    return out

def group_rows():
    toks = colour_tokens(); groups = OD()
    for t in toks: groups.setdefault(t["figma"].split("/")[0], []).append(t)
    rows = []
    order = ["bg", "text", "border", "icon", "action", "feedback", "brand", "level", "programme", "data", "shadow"]
    for g, ts in sorted(groups.items(), key=lambda kv: order.index(kv[0])):
        ex = ", ".join(c for t in ts[:2] for c in t["tailwind"][:1]) or "(none)"
        rows.append([g + "/*", str(len(ts)), C.GROUP_NOTES.get(g, ""), ex])
    return rows

def pagemap():
    rows = [[p["figma"], C.PURPOSE[p["id"]]] for p in C.PAGES]
    return rows

def expand(block):
    k = block[0]
    if k == "products": return ("table", ["Product", "What it is"], [list(x) for x in C.PRODUCTS])
    if k == "layers": return ("table", ["Layer", "What it holds"], [list(x) for x in block[1]])
    if k == "pagemap": return ("table", ["Page", "What it is for"], pagemap())
    if k == "colourgroups": return ("table", ["Group", "Tokens", "Use", "Example classes"], group_rows())
    return block

def md_table(cols, rows):
    L = ["| " + " | ".join(cols) + " |", "|" + "---|" * len(cols)]
    for r in rows: L.append("| " + " | ".join(str(x).replace("|", "/").replace("\n", " ") for x in r) + " |")
    return "\n".join(L)

def md_block(b):
    k = b[0]
    if k == "h": return f"## {b[1]}\n"
    if k == "p": return b[1] + "\n"
    if k == "note": return "> " + b[1] + "\n"
    if k == "ul": return "\n".join("- " + x for x in b[1]) + "\n"
    if k == "ol": return "\n".join(f"{i}. {x}" for i, x in enumerate(b[1], 1)) + "\n"
    if k == "code": return "```css\n" + b[1] + "\n```\n"
    if k == "table": return md_table(b[1], b[2]) + "\n"
    raise ValueError(k)

def extras(pid):
    """Auto-generated tables appended to a page in the Markdown."""
    L = []
    if pid == "tokens":
        rows = [[t["figma"], t["css"], ", ".join(t["tailwind"]) or "-", t["light"], t["dark"], t["usage"]] for t in colour_tokens()]
        L += ["## All colour tokens\n", md_table(["Figma", "CSS", "Tailwind", "Light", "Dark", "Use"], rows) + "\n"]
    if pid == "type":
        rows = [[F.role_title(r[0]), f"type-{r[0]}", f"{F.FONT_SIZE[r[1]]}px / {F.LEADING[r[2]]}px", F.FONT_WEIGHT[r[3]], f"{F.TRACKING[r[5]]:g}em", r[6]] for r in F.ROLES]
        L += [md_table(["Figma style", "Class", "Size / line height", "Weight", "Tracking", "Use"], rows) + "\n"]
    if pid == "space":
        def grp(name, m, prefix):
            fam = "size" if name in ("control", "icon", "target") else "space"   # Figma variable family
            return [[f"{fam}/{name}/{k}", f"--spacing-{name}-{k}", f"{prefix}-{name}-{k}", f"{int(F.SPACE_PX[v])}px"] for k, v in m.items()]
        rows = grp("inset", F.INSET, "p") + grp("stack", F.STACK, "gap") + grp("section", F.SECTION, "py") + grp("control", F.CONTROL, "h") + grp("icon", F.ICON, "size") + grp("target", F.TARGET, "min-h")
        L += ["## Tokens\n", md_table(["Figma", "CSS", "Tailwind", "Value"], rows) + "\n"]
        lay = [[f"layout/columns/{k}", f"--layout-columns-{k}", "-", f"{n} columns"] for k, n in F.LAYOUT_COLUMNS.items()]
        lay += [[f"layout/gutter/{k}", f"--layout-gutter-{k}", f"gap-(--layout-gutter-{k})", f"{int(F.SPACE_PX[v])}px"] for k, v in F.LAYOUT_GUTTER.items()]
        lay += [[f"layout/margin/{k}", f"--layout-margin-{k}", f"px-(--layout-margin-{k})", f"{int(F.SPACE_PX[v])}px"] for k, v in F.LAYOUT_MARGIN.items()]
        lay += [[f"layout/{k}", f"--layout-{k}", f"w-(--layout-{k})", f"{px}px"] for k, px in F.LAYOUT_SIZE.items()]
        L += ["## Layout tokens\n", md_table(["Figma", "CSS", "Tailwind", "Value"], lay) + "\n"]
        r2 = [[f"radius/{k}", f"--radius-{k}", f"rounded-{k}", f"{F.RADIUS[v]}px" if F.RADIUS[v] < 9999 else "pill"] for k, v in F.SEM_RADIUS.items()]
        r2 += [[f"border-width/{k}", f"--border-width-{k}", f"border-(length:--border-width-{k})", f"{F.BORDER_W[v]}px"] for k, v in F.SEM_BORDER.items()]
        r2 += [["Elevation/" + k, f"--shadow-{k}", f"shadow-{k}", e["use"]] for k, e in F.ELEVATION.items()]
        L += [md_table(["Figma", "CSS", "Tailwind", "Value or use"], r2) + "\n"]
    if pid == "motion":
        rows = [[f"--duration-{k}", f"{v}ms"] for k, v in F.DURATION.items()] + [[f"--ease-{k}", "cubic-bezier(" + ", ".join(f"{x:g}" for x in v) + ")"] for k, v in F.EASE.items()]
        rows += [[f"--z-{k}", str(v)] for k, v in F.Z.items()] + [[f"--breakpoint-{k}", f"{v}px"] for k, v in F.BREAKPOINT.items()] + [[f"--container-measure-{k}", v] for k, v in F.MEASURE.items()]
        L += [md_table(["Token", "Value"], rows) + "\n"]
    return L

import components_manifest as C_ICONS  # icon names live beside the manifest

def token_exists(name, system):
    """Resolve a Figma-style token name (bg/default, space/inset/md, size/control/md) against system.json data."""
    parts = name.split("/")
    if any(c["figma"] == name for c in system["colour"]): return True
    g = parts[0]
    if g == "space" and len(parts) == 3: return parts[2] in system["space"].get(parts[1], {})
    if g == "size" and len(parts) == 3:
        grp = {"control": "control_height", "icon": "icon", "target": "target"}.get(parts[1])
        return bool(grp) and parts[2] in system["space"][grp]
    if g == "radius" and len(parts) == 2: return parts[1] in system["radius"]
    if g == "nav" and len(parts) == 3 and parts[1] == "item": return ("item-" + parts[2]) in system["nav_size"]["tokens"]
    if g == "layout":
        lay = system["layout"]
        if len(parts) == 3: return parts[2] in lay.get(parts[1], {}) and isinstance(lay[parts[1]], dict)
        if len(parts) == 2: return parts[1] in lay.get("size", {})
    return False

def components_manifest(system):
    import components_manifest as M
    styles = {t["style"] for t in system["type"]} | {e["style"] for e in system["emphasis"]}
    errs = []
    for c in M.COMPONENTS:
        for t in c["tokens"]:
            if not token_exists(t, system): errs.append(f"{c['name']}: unknown token {t}")
        for t in c["text_styles"]:
            if t not in styles: errs.append(f"{c['name']}: unknown text style {t}")
        for k, v in c["props"].items():
            if v["type"] == "VARIANT" and v["default"] not in v["options"]: errs.append(f"{c['name']}.{k}: default not in options")
    if errs: raise SystemExit("component manifest invalid:\n  " + "\n  ".join(errs))
    return [OD(**c) for c in M.COMPONENTS]

def main():
    pages = []; md = ["# Design system reference", "", "GENERATED by `scripts/build_reference.py` from `scripts/reference_content.py` and the token data. Do not edit by hand.", ""]
    for p in C.PAGES:
        blocks = [expand(b) for b in p["blocks"]]
        pages.append(OD(id=p["id"], num=p["num"], figma=p["figma"], title=p["title"], eyebrow=p["eyebrow"], lede=p["lede"], blocks=[list(b) for b in blocks]))
        md += [f"# {p['num']} · {p['title']}", "", p["lede"], ""]
        for b in blocks: md.append(md_block(b))
        md += extras(p["id"])
    (ROOT / "docs").mkdir(exist_ok=True)
    (ROOT / "docs/REFERENCE.md").write_text("\n".join(md) + "\n")
    (ROOT / "docs/figma-pages.json").write_text(json.dumps(pages, indent=1) + "\n")
    system = OD(version="0.5-draft", products=[OD(name=n, about=a) for n, a in C.PRODUCTS],
                naming="Figma names use slashes, CSS uses dashes, Tailwind classes name the token without repeating the property.",
                rules=[b for b in C.PAGES[0]["blocks"] if b[0] == "ol"][0][1],
                colour=colour_tokens(),
                type=[OD(style=F.role_title(r[0]), class_=f"type-{r[0]}", size_px=F.FONT_SIZE[r[1]], line_height_px=F.LEADING[r[2]],
                         weight=F.FONT_WEIGHT[r[3]], tracking_em=F.TRACKING[r[5]], use=r[6]) for r in F.ROLES],
                space=OD(base_px=4, inset=OD((k, int(F.SPACE_PX[v])) for k, v in F.INSET.items()), stack=OD((k, int(F.SPACE_PX[v])) for k, v in F.STACK.items()),
                         section=OD((k, int(F.SPACE_PX[v])) for k, v in F.SECTION.items()), control_height=OD((k, int(F.SPACE_PX[v])) for k, v in F.CONTROL.items()),
                         icon=OD((k, int(F.SPACE_PX[v])) for k, v in F.ICON.items()), target=OD((k, int(F.SPACE_PX[v])) for k, v in F.TARGET.items())),
                layout=OD(columns=OD(F.LAYOUT_COLUMNS), gutter=OD((k, int(F.SPACE_PX[v])) for k, v in F.LAYOUT_GUTTER.items()),
                          margin=OD((k, int(F.SPACE_PX[v])) for k, v in F.LAYOUT_MARGIN.items()), size=OD(F.LAYOUT_SIZE)),
                nav_size=OD(modes=F.NAV_MODES, default="M", attribute="data-nav-size", tokens=OD((k, OD((md, int(F.nav_px(m[md]))) for md in F.NAV_MODES)) for k, m in F.NAV_SIZE.items())),
                radius=OD((k, F.RADIUS[v]) for k, v in F.SEM_RADIUS.items()), border_width=OD((k, F.BORDER_W[v]) for k, v in F.SEM_BORDER.items()),
                emphasis=[OD(style=f"Emphasis/{k.replace('-', ' ').capitalize()}/{lab}", font_style=fs, based_on=F.role_title(role), note="Inline: same size and line height as the base style; only weight or slant changes.")
                          for k, (fs, _v) in F.EMPHASIS.items() for lab, role in F.EMPHASIS_BASES.items()],
                icons=OD(set="Lucide, curated", size_px=24, stroke_px=2, naming="Icon/<name>", names=C_ICONS.NAMES, use="Place with an instance swap property; never one variant per icon."),
                elevation=OD((k, e["use"]) for k, e in F.ELEVATION.items()),
                motion=OD(duration_ms=OD(F.DURATION), z_index=OD(F.Z), breakpoint_px=OD(F.BREAKPOINT), measure=OD(F.MEASURE)))
    comps = components_manifest(system)
    system["components"] = comps
    md += ["# Component manifest", "", "GENERATED from scripts/components_manifest.py and checked against the token data. One entry per Figma component set; the same data is in dist/system.json under components.", "",
           "| Component | Group | Status | Properties | Kendo | Tailwind |", "|---|---|---|---|---|---|"]
    for c in comps:
        md.append(f"| {c['name']} | {c['group']} | {c['maturity']} | " + "; ".join(f"{k} ({v['type'].lower().replace('instance_swap','swap')}" + (": " + ", ".join(v['options']) if v.get('options') else "") + ")" for k, v in c["props"].items()) + f" | {c['kendo']} | {c['tailwind'] or '-'} |")
    (ROOT / "docs/REFERENCE.md").write_text("\n".join(md) + "\n")
    (ROOT / "dist/system.json").write_text(json.dumps(system, indent=1).replace('"class_"', '"class"') + "\n")
    print(f"{len(pages)} pages, {len(system['colour'])} colour tokens, REFERENCE.md {len(chr(10).join(md))} chars")

if __name__ == "__main__":
    main()
