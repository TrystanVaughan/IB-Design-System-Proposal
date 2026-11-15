#!/usr/bin/env python3
"""Generate planning artefacts from one JSON spec: an information architecture (IA) map and journey maps.

    python3 scripts/planmaps.py plan.json out/            # writes ia-map.html, journey-map.html, ia-map.mmd, planning.md
    python3 scripts/planmaps.py --example > plan.json     # prints an example spec

The HTML files are self-contained: the system's tokens (dist/tokens.css and dist/foundations.css) are inlined, so
they follow Light, Dark and the OS setting like any page built on the system. Nothing is hard-coded.
Spec shape: see docs/PLANNING.md.
"""
import json, sys, html, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
TYPES = {"section": "Section", "page": "Page", "modal": "Modal or overlay", "external": "External site", "step": "Step"}
FEEL = {1: "Frustrated", 2: "Uneasy", 3: "Neutral", 4: "Comfortable", 5: "Delighted"}


def esc(s): return html.escape(str(s), quote=True)


def css():
    base = (ROOT / "dist/tokens.css").read_text() + "\n" + (ROOT / "dist/foundations.css").read_text()
    base = re.sub(r"@import[^;]*;", "", base)
    return base + """
html{scrollbar-gutter:stable}
body{margin:0;background:var(--color-bg-default);color:var(--color-text-default);font:var(--type-body-weight) var(--type-body-size)/var(--type-body-leading) var(--type-body-family)}
main{max-width:var(--layout-content-max-width,1280px);margin:0 auto;padding:var(--spacing-section-md) var(--layout-margin-lg,32px)}
h1{font:var(--type-heading-1-weight) var(--type-heading-1-size)/var(--type-heading-1-leading) var(--type-heading-1-family);margin:0 0 var(--spacing-stack-md)}
h2{font:var(--type-heading-3-weight) var(--type-heading-3-size)/var(--type-heading-3-leading) var(--type-heading-3-family);margin:var(--spacing-section-md) 0 var(--spacing-stack-md)}
h3{font:var(--type-heading-5-weight) var(--type-heading-5-size)/var(--type-heading-5-leading) var(--type-heading-5-family);margin:0}
.sub{color:var(--color-text-subtle)}
.cap{font:var(--type-caption-weight) var(--type-caption-size)/var(--type-caption-leading) var(--type-caption-family);color:var(--color-text-subtle)}
.tree,.tree ul{list-style:none;margin:0;padding:0}
.tree ul{margin-inline-start:var(--spacing-inset-lg);padding-inline-start:var(--spacing-inset-lg);border-inline-start:1px solid var(--color-border-default)}
.tree li{margin:var(--spacing-stack-sm) 0}
.node{display:flex;flex-wrap:wrap;gap:var(--spacing-stack-sm);align-items:baseline;border:1px solid var(--color-border-default);border-radius:var(--radius-surface);background:var(--color-bg-default);padding:var(--spacing-inset-sm) var(--spacing-inset-md)}
.node.section{background:var(--color-bg-subtle);border-color:var(--color-border-interactive)}
.node.modal{border-style:dashed}.node.external{border-style:dotted}
.route{font-family:var(--font-mono,monospace);color:var(--color-text-subtle);font-size:var(--text-xs)}
.pill{display:inline-block;border:1px solid var(--color-border-default);border-radius:var(--radius-pill);padding:0 var(--spacing-inset-sm);font:var(--type-label-weight) var(--type-label-size-sm,12px)/20px var(--type-label-family);background:var(--color-bg-subtle)}
.legend{display:flex;gap:var(--spacing-stack-lg);flex-wrap:wrap;margin:var(--spacing-stack-md) 0}
table{border-collapse:collapse;width:100%;table-layout:fixed}
th,td{border:1px solid var(--color-border-default);padding:var(--spacing-inset-sm) var(--spacing-inset-md);vertical-align:top;text-align:start}
th{background:var(--color-bg-subtle);font:var(--type-label-weight) var(--type-label-size)/var(--type-label-leading) var(--type-label-family)}
th[scope=row]{width:9rem}
td ul{margin:0;padding-inline-start:var(--spacing-inset-lg)}
.curve{width:100%;height:120px;display:block}
.curve line{stroke:var(--color-border-subtle)}.curve polyline{fill:none;stroke:var(--color-action-primary-bg);stroke-width:3}.curve circle{fill:var(--color-bg-default);stroke:var(--color-action-primary-bg);stroke-width:3}
.pain{color:var(--color-text-error)}
@media(max-width:900px){.scroll{overflow-x:auto}table{min-width:900px}}
@media print{body{background:#fff}}
"""


def page(title, body):
    return f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(title)}</title><style>{css()}</style></head><body><main>{body}</main></body></html>"""


def ia_tree(nodes):
    kids = {}
    for n in nodes: kids.setdefault(n.get("parent"), []).append(n)

    def li(n):
        roles = "".join(f'<span class="pill">{esc(r)}</span>' for r in n.get("roles", []))
        comps = f'<span class="cap">{esc(", ".join(n["components"]))}</span>' if n.get("components") else ""
        route = f'<span class="route">{esc(n["route"])}</span>' if n.get("route") else ""
        t = n.get("type", "page")
        sub = "".join(li(c) for c in kids.get(n["id"], []))
        return (f'<li id="{esc(n["id"])}"><div class="node {esc(t)}"><h3>{esc(n["title"])}</h3>{route}{roles}'
                f'<span class="cap">{esc(TYPES.get(t, t))}</span>{comps}'
                f'{"<span class=cap>" + esc(n["note"]) + "</span>" if n.get("note") else ""}</div>'
                f'{"<ul>" + sub + "</ul>" if sub else ""}</li>')
    return '<ul class="tree">' + "".join(li(n) for n in kids.get(None, [])) + "</ul>"


def ia_html(spec):
    nodes = spec["ia"]["nodes"]
    n_pages = sum(1 for n in nodes if n.get("type", "page") == "page")
    legend = '<div class="legend">' + "".join(f'<span class="cap"><span class="pill">{esc(v)}</span></span>' for v in TYPES.values()) + \
             '<span class="cap">Solid box: page · grey: section · dashed: modal or overlay · dotted: external site</span></div>'
    body = (f'<h1>{esc(spec["title"])}: information architecture</h1>'
            f'<p class="sub">{len(nodes)} nodes, {n_pages} pages. Routes in monospace, roles as pills, components under each title.</p>' + legend + ia_tree(nodes))
    return page(spec["title"] + " IA map", body)


def curve(stages):
    w, h = 1000, 120
    n = len(stages); xs = [int((i + .5) * w / n) for i in range(n)]
    ys = [int(h - 14 - (s.get("feeling", 3) - 1) / 4 * (h - 28)) for s in stages]
    lines = "".join(f'<line x1="0" x2="{w}" y1="{int(h-14-i/4*(h-28))}" y2="{int(h-14-i/4*(h-28))}"/>' for i in range(5))
    pts = " ".join(f"{x},{y}" for x, y in zip(xs, ys))
    dots = "".join(f'<circle cx="{x}" cy="{y}" r="6"><title>{esc(FEEL.get(s.get("feeling", 3), ""))}</title></circle>' for x, y, s in zip(xs, ys, stages))
    return f'<svg class="curve" viewBox="0 0 {w} {h}" role="img" aria-label="Emotion curve across the stages: ' + \
           "; ".join(f'{esc(s["name"])} {esc(FEEL.get(s.get("feeling", 3), ""))}' for s in stages) + f'" preserveAspectRatio="none">{lines}<polyline points="{pts}"/>{dots}</svg>'


def journey_html(spec):
    out = [f'<h1>{esc(spec["title"])}: journey maps</h1>']
    for j in spec.get("journeys", []):
        st = j["stages"]
        def row(label, fn):
            return f'<tr><th scope="row">{esc(label)}</th>' + "".join(f"<td>{fn(s)}</td>" for s in st) + "</tr>"
        ul = lambda items, cls="": ("<ul>" + "".join(f'<li class="{cls}">{esc(i)}</li>' for i in items) + "</ul>") if items else ""
        tp = lambda s: ("<ul>" + "".join(f'<li>{esc(t["label"])}' + (f' <span class="cap">({esc(", ".join(t["components"]))})</span>' if t.get("components") else "") + "</li>" for t in s.get("touchpoints", [])) + "</ul>") if s.get("touchpoints") else ""
        out.append(f'<h2>{esc(j["name"])}</h2><p class="sub">Persona: {esc(j.get("persona",""))}. Goal: {esc(j.get("goal",""))}</p>')
        out.append('<div class="scroll"><table><thead><tr><th scope="col"></th>' + "".join(f'<th scope="col">{i+1}. {esc(s["name"])}</th>' for i, s in enumerate(st)) + "</tr></thead><tbody>")
        out.append(row("Stage goal", lambda s: esc(s.get("goal", ""))))
        out.append(row("Doing", lambda s: ul(s.get("actions", []))))
        out.append(row("Touchpoints and components", tp))
        out.append(row("Thinking", lambda s: esc(s.get("thinking", ""))))
        out.append('<tr><th scope="row">Feeling</th><td colspan="%d">%s</td></tr>' % (len(st), curve(st)))
        out.append(row("Pain points", lambda s: ul(s.get("pain", []), "pain")))
        out.append(row("Opportunities", lambda s: ul(s.get("opportunities", []))))
        out.append("</tbody></table></div>")
    return page(spec["title"] + " journey maps", "".join(out))


def mermaid(spec):
    nodes = spec["ia"]["nodes"]
    L = ["flowchart TD"]
    for n in nodes:
        label = n["title"].replace('"', "'") + (f"<br/>{n['route']}" if n.get("route") else "")
        shape = {"section": '(["%s"])', "modal": '{{"%s"}}', "external": '[/"%s"/]'}.get(n.get("type", "page"), '["%s"]')
        L.append(f'  {n["id"].replace("-", "_")}{shape % label}')
    for n in nodes:
        if n.get("parent"): L.append(f'  {n["parent"].replace("-", "_")} --> {n["id"].replace("-", "_")}')
    for j in spec.get("journeys", []):
        prev = None
        for s in j["stages"]:
            for t in s.get("touchpoints", []):
                if t.get("ref"):
                    if prev and prev != t["ref"]: L.append(f'  {prev.replace("-", "_")} -.-> {t["ref"].replace("-", "_")}')
                    prev = t["ref"]
    return "\n".join(L) + "\n"


def markdown(spec):
    M = [f'# {spec["title"]}: planning', "", "## Information architecture", ""]
    kids = {}
    for n in spec["ia"]["nodes"]: kids.setdefault(n.get("parent"), []).append(n)
    def walk(p, d):
        for n in kids.get(p, []):
            M.append("  " * d + f'- **{n["title"]}**' + (f' `{n["route"]}`' if n.get("route") else "") + (f' ({", ".join(n["roles"])})' if n.get("roles") else "") + (f' — {", ".join(n["components"])}' if n.get("components") else ""))
            walk(n["id"], d + 1)
    walk(None, 0)
    for j in spec.get("journeys", []):
        M += ["", f'## Journey: {j["name"]}', "", f'Persona: {j.get("persona","")}. Goal: {j.get("goal","")}', ""]
        for i, s in enumerate(j["stages"], 1):
            M.append(f'{i}. **{s["name"]}** ({FEEL.get(s.get("feeling",3),"")}): ' + "; ".join(t["label"] for t in s.get("touchpoints", [])))
            for k in ("pain", "opportunities"):
                for x in s.get(k, []): M.append(f"   - {k[:-1] if k=='pain' else 'opportunity'}: {x}")
    return "\n".join(M) + "\n"


EXAMPLE = {"title": "Example learning platform", "ia": {"nodes": [
    {"id": "home", "title": "Dashboard", "route": "#/dashboard", "type": "page", "roles": ["Educator"], "components": ["Page header", "Resource card", "Progress"]},
    {"id": "cat", "title": "Catalogue", "route": "#/catalogue", "type": "section", "roles": ["Educator"], "parent": "home"},
    {"id": "course", "title": "Course detail", "route": "#/course/:id", "parent": "cat", "components": ["Breadcrumb", "Accordion"]},
    {"id": "search", "title": "Search", "type": "modal", "parent": "cat", "components": ["Search modal"]},
    {"id": "moodle", "title": "Practice activity", "type": "external", "parent": "course", "components": ["External content"]}]},
    "journeys": [{"name": "Find and start a course", "persona": "Educator", "goal": "Start a relevant course",
                  "stages": [{"name": "Find", "goal": "Locate a course", "actions": ["Search", "Filter"], "touchpoints": [{"label": "Catalogue", "ref": "cat", "components": ["Search field", "Pagination"]}], "thinking": "Is this relevant?", "feeling": 3, "pain": ["Too many results"], "opportunities": ["Saved filters"]},
                             {"name": "Decide", "goal": "Judge fit", "actions": ["Read outcomes"], "touchpoints": [{"label": "Course detail", "ref": "course", "components": ["Accordion"]}], "thinking": "Will it help my class?", "feeling": 4},
                             {"name": "Start", "goal": "Begin", "actions": ["Enrol"], "touchpoints": [{"label": "Practice activity", "ref": "moodle", "components": ["External content"]}], "thinking": "Where did it open?", "feeling": 2, "pain": ["Leaves the site"], "opportunities": ["Say so before the click"]}]}]}

if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "--example":
        print(json.dumps(EXAMPLE, indent=2)); sys.exit()
    if len(sys.argv) < 3: sys.exit(__doc__)
    spec = json.load(open(sys.argv[1])); out = pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
    (out / "ia-map.html").write_text(ia_html(spec)); (out / "journey-map.html").write_text(journey_html(spec))
    (out / "ia-map.mmd").write_text(mermaid(spec)); (out / "planning.md").write_text(markdown(spec))
    print("wrote", ", ".join(p.name for p in sorted(out.iterdir())))
