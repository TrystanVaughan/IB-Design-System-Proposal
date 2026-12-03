"""Code for the Marketplace product components. Read by scripts/build_product_components.py.

Each entry says how one component in the Marketplace Figma page (a component set or a component) becomes an Angular
component, a Storybook story and a Code Connect template. The names, the purpose and the status come from product.json.
The CSS uses only tokens: core tokens and product tokens (var(--product-marketplace-...)). Never write a raw colour here.

props: Figma properties, as (Figma name, input name, kind, default, options). kind is text, variant or boolean.
content: inputs with no Figma property, as (input name, TypeScript type, default, note).
stories: (story name, inputs) for Storybook."""

TYPE = lambda n: f"font: var(--type-{n}-weight) var(--type-{n}-size)/var(--type-{n}-leading) var(--type-{n}-family); letter-spacing: var(--type-{n}-tracking);"
CARD_STATES = """
.__C__:hover, .__C__.is-hover { border-color: var(--color-border-interactive); box-shadow: 0 2px 6px var(--color-shadow-key), 0 0 2px var(--color-shadow-ambient); }
.__C__:focus-within, .__C__.is-focus { border: 2px solid var(--color-border-focus); box-shadow: none; }
"""
LOGO = """<div class="__LOGO__">@if (logoSrc) {<img [src]="logoSrc" alt="" />} @else {<span class="ds-mk-logo" aria-hidden="true"></span>}</div>"""
LINK = """<a class="ds-link" [attr.href]="href || '#'" (click)="href || $event.preventDefault()">{{ actionLabel }}</a>"""

COMPONENTS = [
 dict(
  name="Directory card", figma_node="935:315", group="Directory",
  props=[("Name", "name", "text", "Partner name", None),
         ("Description", "description", "text", "One or two lines on what this partner offers IB schools.", None),
         ("State", "state", "variant", "Default", ["Default", "Hover", "Focus"])],
  content=[("relationships", "string[]", '["In cooperation", "Verified ecosystem"]', "How the partner relates to the IB, one tag each."),
           ("programmes", "string[]", '["PYP", "MYP", "DP", "CP"]', "IB programmes the partner supports: PYP, MYP, DP or CP."),
           ("actionLabel", "string", '"View details"', "Text of the link at the bottom."),
           ("href", "string", '""', "Where the link goes."),
           ("logoSrc", "string", '""', "Address of the partner logo. Empty shows a plain placeholder.")],
  template="""<article class="ds-mk-card" [class.is-hover]="state === 'Hover'" [class.is-focus]="state === 'Focus'">
""" + LOGO.replace("__LOGO__", "ds-mk-card__logo") + """
<div class="ds-mk-card__body"><h3 class="ds-mk-card__name">{{ name }}</h3>
@if (relationships.length) {<div class="ds-mk-card__tags">@for (r of relationships; track r) {<span class="ds-badge" data-tone="info">{{ r }}</span>}</div>}
<p class="ds-mk-card__desc">{{ description }}</p>
@if (programmes.length) {<div class="ds-mk-card__progs">@for (p of programmes; track p) {<span class="ds-badge" [attr.data-tone]="p.toLowerCase()">{{ p }}</span>}</div>}
<div class="ds-mk-card__action">""" + LINK + """</div></div></article>""",
  css="""
.ds-mk-card { box-sizing: border-box; width: 288px; padding: 1px; display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--color-border-default); border-radius: var(--radius-md); background: var(--color-bg-default); }
""" + CARD_STATES.replace("__C__", "ds-mk-card") + """
.ds-mk-card__logo { box-sizing: border-box; height: 128px; display: flex; align-items: center; justify-content: center; border-bottom: 1px solid var(--color-border-soft); background: var(--product-marketplace-illustration-paper); }
.ds-mk-card__logo img { max-width: 200px; max-height: 100px; object-fit: contain; }
.ds-mk-logo { display: block; width: 200px; height: 100px; border-radius: var(--radius-sm); background: var(--product-marketplace-illustration-paper); }
.ds-mk-card__body { display: flex; flex-direction: column; gap: 8px; padding: 12px; }
.ds-mk-card__name { margin: 0; color: var(--color-text-default); """ + TYPE("heading-5") + """ }
.ds-mk-card__tags, .ds-mk-card__progs { display: flex; flex-wrap: wrap; gap: 4px; }
.ds-mk-card__progs { gap: 6px; }
.ds-mk-card__desc { margin: 0; min-height: 40px; color: var(--color-text-subtle); """ + TYPE("body-sm") + """ }
.ds-mk-card__action { display: flex; justify-content: flex-end; }
""",
  stories=[("Default", {}), ("Hover", {"state": "Hover"}), ("Focus", {"state": "Focus"}),
           ("No relationship", {"relationships": []}), ("One programme", {"programmes": ["DP"]})]),

 dict(
  name="Directory row", figma_node="935:566", group="Directory",
  props=[("Name", "name", "text", "Partner name", None),
         ("Relationship", "relationship", "text", "In cooperation", None),
         ("State", "state", "variant", "Default", ["Default", "Hover", "Focus"])],
  content=[("programmes", "string[]", '["PYP", "MYP", "DP", "CP"]', "IB programmes the partner supports: PYP, MYP, DP or CP."),
           ("logoSrc", "string", '""', "Address of the partner logo. Empty shows a plain placeholder.")],
  template="""<article class="ds-mk-row" [class.is-hover]="state === 'Hover'" [class.is-focus]="state === 'Focus'">
""" + LOGO.replace("__LOGO__", "ds-mk-row__logo") + """
<div class="ds-mk-row__body"><h3 class="ds-mk-row__name">{{ name }}</h3><p class="ds-mk-row__rel">{{ relationship }}</p>
@if (programmes.length) {<div class="ds-mk-row__progs">@for (p of programmes; track p) {<span class="ds-badge" [attr.data-tone]="p.toLowerCase()">{{ p }}</span>}</div>}</div></article>""",
  css="""
.ds-mk-row { box-sizing: border-box; width: 358px; display: flex; align-items: center; gap: 12px; padding: 12px; border: 1px solid var(--color-border-soft); border-radius: var(--radius-md); background: var(--color-bg-default); }
""" + CARD_STATES.replace("__C__", "ds-mk-row") + """
.ds-mk-row__logo { flex: none; width: 112px; height: 72px; display: flex; align-items: center; justify-content: center; }
.ds-mk-row__logo img { max-width: 112px; max-height: 56px; object-fit: contain; }
.ds-mk-row__logo .ds-mk-logo { width: 112px; height: 56px; }
.ds-mk-row__body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.ds-mk-row__name { margin: 0; color: var(--color-text-default); """ + TYPE("heading-5") + """ }
.ds-mk-row__rel { margin: 0; color: var(--color-text-subtle); """ + TYPE("body-sm") + """ }
.ds-mk-row__progs { display: flex; flex-wrap: wrap; gap: 6px; }
""",
  stories=[("Default", {}), ("Hover", {"state": "Hover"}), ("Focus", {"state": "Focus"}), ("Two programmes", {"programmes": ["PYP", "DP"]})]),

 dict(
  name="Filter group header", figma_node="935:705", group="Directory",
  props=[("Title", "title", "text", "Group name", None),
         ("Open", "open", "variant", "Off", ["Off", "On"]),
         ("State", "state", "variant", "Default", ["Default", "Focus", "Hover"])],
  content=[],
  outputs=[("openChange", "boolean", "The header was pressed. The value is the new open state.")],
  template="""<button type="button" class="ds-mk-fgh" [class.is-hover]="state === 'Hover'" [class.is-focus]="state === 'Focus'" [attr.aria-expanded]="open === 'On'" (click)="openChange.emit(open !== 'On')"><span class="ds-mk-fgh__title">{{ title }}</span><ds-icon [name]="open === 'On' ? 'chevron-up' : 'chevron-down'" size="md" /></button>""",
  imports=[("IconComponent", "../../icon")],
  css="""
.ds-mk-fgh { box-sizing: border-box; width: 280px; height: 48px; display: flex; align-items: center; gap: 8px; margin: 0; padding: 0; border: 0; background: transparent; color: var(--color-text-default); text-align: start; cursor: pointer; """ + TYPE("label") + """ }
.ds-mk-fgh__title { flex: 1; min-width: 0; }
.ds-mk-fgh ds-icon { flex: none; color: var(--color-icon-default); }
.ds-mk-fgh:hover, .ds-mk-fgh.is-hover { background: var(--color-bg-hover); }
.ds-mk-fgh:focus-visible, .ds-mk-fgh.is-focus { outline: 2px solid var(--color-border-focus); outline-offset: 2px; }
""",
  stories=[("Closed", {}), ("Open", {"open": "On"}), ("Hover", {"state": "Hover"}), ("Focus", {"state": "Focus"})]),

 dict(
  name="Heading score", figma_node="935:4646", group="Partner page",
  props=[("Score", "score", "text", "86%", None),
         ("Label", "label", "text", "satisfied", None),
         ("Source line", "sourceLine", "text", "[Where the score comes from and how it is measured]", None),
         ("Layout", "layout", "variant", "Beside heading", ["Beside heading", "Under heading"])],
  content=[],
  template="""<div class="ds-mk-hs" [class.is-under]="layout === 'Under heading'"><p class="ds-mk-hs__score"><span class="ds-mk-hs__num">{{ score }}</span><span class="ds-mk-hs__label">{{ label }}</span></p><p class="ds-mk-hs__source">{{ sourceLine }}</p></div>""",
  css="""
.ds-mk-hs { box-sizing: border-box; display: inline-flex; flex-direction: column; gap: 4px; padding-inline-start: 24px; border-inline-start: 1px solid var(--color-border-soft); }
.ds-mk-hs.is-under { width: 324px; padding: 12px 0; border-inline-start: 0; border-block: 1px solid var(--color-border-soft); }
.ds-mk-hs__score { margin: 0; display: flex; align-items: baseline; gap: 8px; }
.ds-mk-hs__num { color: var(--color-text-default); """ + TYPE("heading-3") + """ }
.ds-mk-hs__label { color: var(--color-text-subtle); """ + TYPE("body") + """ }
.ds-mk-hs__source { margin: 0; color: var(--color-text-subtle); """ + TYPE("body-sm") + """ }
""",
  stories=[("Beside heading", {}), ("Under heading", {"layout": "Under heading"})]),

 dict(
  name="Section links", figma_node="935:5164", group="Page furniture",
  props=[("Width", "width", "variant", "Medium", ["Medium", "Narrow"])],
  content=[("links", "{ label: string; href: string; selected?: boolean }[]",
            '[{ label: "Partners", href: "#" }, { label: "How listing works", href: "#" }, { label: "Join", href: "#" }]',
            "The links, in order. Mark the page you are on with selected: true.")],
  template="""<nav class="ds-mk-sl" [class.is-narrow]="width === 'Narrow'" aria-label="Sections">@for (l of links; track l.label) {<a class="ds-mk-sl__link" [class.is-selected]="l.selected" [attr.href]="l.href || '#'" [attr.aria-current]="l.selected ? 'page' : null">{{ l.label }}</a>}</nav>""",
  css="""
.ds-mk-sl { box-sizing: border-box; width: 768px; height: 48px; display: flex; padding-inline-start: 8px; padding-bottom: 1px; border-bottom: 1px solid var(--color-border-default); background: var(--color-bg-default); }
.ds-mk-sl.is-narrow { width: 390px; padding-inline-start: 0; }
.ds-mk-sl__link { box-sizing: border-box; display: flex; align-items: center; justify-content: center; padding: 8px 16px; border-bottom: 1px solid var(--color-border-subtle); color: var(--color-text-subtle); text-decoration: none; """ + TYPE("label") + """ }
.ds-mk-sl__link:hover { color: var(--color-text-default); }
.ds-mk-sl__link.is-selected { border-bottom: 4px solid var(--color-action-primary-bg); color: var(--color-text-default); }
.ds-mk-sl__link:focus-visible { outline: 2px solid var(--color-border-focus); outline-offset: -2px; }
""",
  stories=[("Medium", {}), ("Narrow", {"width": "Narrow"}), ("Selected link", {"links": [{"label": "Partners", "href": "#", "selected": True}, {"label": "How listing works", "href": "#"}, {"label": "Join", "href": "#"}]})]),

 dict(
  name="Licence list", figma_node="935:5339", group="Partner page", props=[],
  content=[("heading", "string", '"Licences"', "The heading above the list."),
           ("items", "{ title: string; text: string }[]",
            '[{ title: "Licensed to use IB content", text: "[What this licence covers]" }, { title: "Candidate registration", text: "[What this licence covers]" }, { title: "[Further licence type]", text: "[What this licence covers]" }]',
            "One entry for each licence the partner holds.")],
  template="""<section class="ds-mk-lic"><h3 class="ds-mk-lic__heading">{{ heading }}</h3><ul class="ds-mk-lic__list">@for (i of items; track i.title) {<li class="ds-mk-lic__item"><ds-icon name="check" size="md" /><div class="ds-mk-lic__text"><strong class="ds-mk-lic__title">{{ i.title }}</strong><span class="ds-mk-lic__what">{{ i.text }}</span></div></li>}</ul></section>""",
  imports=[("IconComponent", "../../icon")],
  css="""
.ds-mk-lic { width: 376px; }
.ds-mk-lic__heading { margin: 0; color: var(--color-text-default); """ + TYPE("heading-5") + """ }
.ds-mk-lic__list { margin: 0; padding: 0; list-style: none; }
.ds-mk-lic__item { box-sizing: border-box; display: flex; gap: 12px; padding: 12px 0; border-bottom: 1px solid var(--color-border-soft); }
.ds-mk-lic__item ds-icon { flex: none; color: var(--color-icon-default); }
.ds-mk-lic__text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.ds-mk-lic__title { color: var(--color-text-default); font: 600 var(--type-body-sm-size)/var(--type-body-sm-leading) var(--type-body-sm-family); }
.ds-mk-lic__what { color: var(--color-text-subtle); """ + TYPE("body-sm") + """ }
""",
  stories=[("Default", {}), ("One licence", {"items": [{"title": "Licensed to use IB content", "text": "[What this licence covers]"}]})]),

 dict(
  name="Policy links", figma_node="935:5403", group="Partner page", props=[],
  content=[("heading", "string", '"Policies"', "The heading above the list."),
           ("links", "{ label: string; href: string }[]",
            '[{ label: "Data protection (GDPR)", href: "#" }, { label: "Safeguarding", href: "#" }, { label: "Use of AI", href: "#" }, { label: "Accessibility", href: "#" }]',
            "The partner's policy pages. They open on the partner's website."),
           ("note", "string", '"Published by the partner. Links open on its website."', "A line under the list.")],
  template="""<section class="ds-mk-pol"><h3 class="ds-mk-pol__heading">{{ heading }}</h3><ul class="ds-mk-pol__list">@for (l of links; track l.label) {<li class="ds-mk-pol__item"><a class="ds-link" [attr.href]="l.href || '#'" (click)="l.href || $event.preventDefault()">{{ l.label }}</a></li>}</ul>@if (note) {<p class="ds-mk-pol__note">{{ note }}</p>}</section>""",
  css="""
.ds-mk-pol { width: 376px; }
.ds-mk-pol__heading { margin: 0; color: var(--color-text-default); """ + TYPE("heading-5") + """ }
.ds-mk-pol__list { margin: 0; padding: 0; list-style: none; }
.ds-mk-pol__item { box-sizing: border-box; display: flex; padding: 12px 0; border-bottom: 1px solid var(--color-border-soft); }
.ds-mk-pol__note { margin: 0; padding-top: 12px; color: var(--color-text-subtle); """ + TYPE("body-sm") + """ }
""",
  stories=[("Default", {}), ("No note", {"note": ""})]),
]
