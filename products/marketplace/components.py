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
LINK_SM = """<a class="ds-link ds-link--sm" [attr.href]="href || '#'" (click)="href || $event.preventDefault()">{{ actionLabel }}</a>"""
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

 dict(
  name="School comment", figma_node="935:5436", group="Comments",
  props=[("School", "school", "text", "[School name]", None),
         ("Role", "role", "text", "[Role]", None),
         ("Comment", "comment", "text", "[Comment from the school, in its own words.]", None)],
  content=[("programme", "string", '"DP"', "The IB programme the comment is about: PYP, MYP, DP or CP."),
           ("actionLabel", "string", '"Report this comment"', "The words of the link under the comment."),
           ("href", "string", '""', "Where the link goes.")],
  template="""<article class="ds-mk-sc"><h3 class="ds-mk-sc__school">{{ school }}</h3><div class="ds-mk-sc__meta"><span class="ds-mk-sc__role">{{ role }}</span><span class="ds-badge" [attr.data-tone]="programme.toLowerCase()">{{ programme }}</span></div><p class="ds-mk-sc__comment">{{ comment }}</p>""" + LINK_SM + """</article>""",
  css="""
.ds-mk-sc { box-sizing: border-box; width: 374px; display: flex; flex-direction: column; gap: 12px; padding: 20px; border: 1px solid var(--color-border-soft); border-radius: var(--radius-md); background: var(--color-bg-default); }
.ds-mk-sc__school { margin: 0; color: var(--color-text-default); font: 600 var(--type-body-sm-size)/var(--type-body-sm-leading) var(--type-body-sm-family); }
.ds-mk-sc__meta { display: flex; align-items: center; gap: 8px; }
.ds-mk-sc__role { color: var(--color-text-subtle); """ + TYPE("body-sm") + """ }
.ds-mk-sc__comment { margin: 0; color: var(--color-text-default); """ + TYPE("body") + """ }
""",
  stories=[("Default", {}), ("Primary years", {"programme": "PYP"})]),

 dict(
  name="Comment list footer", figma_node="935:4605", group="Comments",
  props=[("Count", "count", "text", "Showing 3 of 8 comments, newest first", None),
         ("State", "state", "variant", "More to show", ["More to show", "Loading", "All shown", "Did not load"]),
         ("Width", "width", "variant", "Wide", ["Wide", "Narrow"])],
  content=[("moreLabel", "string", '"Show 3 more comments"', "The words on the button when there is more to show."),
           ("loadingLabel", "string", '"Loading comments"', "The words on the button while it loads."),
           ("errorText", "string", '"More comments did not load."', "The message when loading failed."),
           ("retryLabel", "string", '"Try again"', "The words on the button after a failure.")],
  outputs=[("more", "void", "The person pressed the button to show more comments, or to try again.")],
  template="""<div class="ds-mk-clf" [class.is-narrow]="width === 'Narrow'">
@switch (state) {
@case ('More to show') {<ds-button variant="Secondary" size="MD" [label]="moreLabel" (click)="more.emit()" />}
@case ('Loading') {<ds-button variant="Secondary" size="MD" state="Disabled" [label]="loadingLabel" />}
@case ('Did not load') {<span class="ds-mk-clf__text" role="alert">{{ errorText }}</span><ds-button variant="Secondary" size="MD" [label]="retryLabel" (click)="more.emit()" />}
}
<span class="ds-mk-clf__text" [attr.aria-live]="'polite'">{{ count }}</span></div>""",
  imports=[("DsButton", "../../ds/button")],
  css="""
.ds-mk-clf { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
.ds-mk-clf.is-narrow { flex-direction: column; align-items: flex-start; gap: 12px; }
.ds-mk-clf__text { color: var(--color-text-subtle); """ + TYPE("body-sm") + """ }
""",
  stories=[("More to show", {}), ("Loading", {"state": "Loading"}), ("All shown", {"state": "All shown", "count": "Showing all 8 comments, newest first"}), ("Did not load", {"state": "Did not load"}), ("Narrow", {"width": "Narrow"})]),

 dict(
  name="Video embed", figma_node="935:1121", group="Partner page",
  props=[("State", "state", "variant", "Before play", ["Before play", "Player loaded"]),
         ("Width", "width", "variant", "Wide", ["Wide", "Narrow"])],
  content=[("heading", "string", '"Product demo"', "The heading above the video."),
           ("playLabel", "string", '"Play video"', "The words on the play button."),
           ("notice", "string", '"Playing loads content from [video service], which may set cookies."', "The notice about the video service."),
           ("caption", "string", '"[Video title] · [length] minutes"', "The video title and length."),
           ("transcriptLabel", "string", '"Read the transcript"', "The words of the transcript link."),
           ("transcriptHref", "string", '""', "Where the transcript link goes.")],
  outputs=[("play", "void", "The person pressed the play button. Load the third-party player now, not before.")],
  template="""<section class="ds-mk-ve" [class.is-narrow]="width === 'Narrow'"><h3 class="ds-mk-ve__heading">{{ heading }}</h3>
<div class="ds-mk-ve__poster">@if (state === 'Before play') {<ds-button variant="Secondary" size="MD" [leadingIcon]="true" icon="play" [label]="playLabel" (click)="play.emit()" /><p class="ds-mk-ve__notice">{{ notice }}</p>} @else {<ng-content />}</div>
<p class="ds-mk-ve__caption">{{ caption }}</p><a class="ds-link ds-link--sm" [attr.href]="transcriptHref || '#'" (click)="transcriptHref || $event.preventDefault()">{{ transcriptLabel }}</a></section>""",
  imports=[("DsButton", "../../ds/button")],
  css="""
.ds-mk-ve { box-sizing: border-box; width: 776px; display: flex; flex-direction: column; gap: 12px; }
.ds-mk-ve.is-narrow { width: 342px; }
.ds-mk-ve__heading { margin: 0; color: var(--color-text-default); font: 600 24px/32px var(--type-body-family); }
.ds-mk-ve__poster { box-sizing: border-box; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; height: 437px; padding: 0 24px; border: 1px solid var(--color-border-soft); border-radius: var(--radius-md); background: var(--color-bg-subtle); }
.ds-mk-ve.is-narrow .ds-mk-ve__poster { height: 192px; }
.ds-mk-ve__notice { margin: 0; text-align: center; color: var(--color-text-subtle); """ + TYPE("body-sm") + """ }
.ds-mk-ve__caption { margin: 0; color: var(--color-text-default); """ + TYPE("body-sm") + """ }
""",
  stories=[("Before play", {}), ("Narrow", {"width": "Narrow"})]),

 dict(
  name="Partner form embed", figma_node="935:2043", group="Partner page",
  props=[("State", "state", "variant", "Before load", ["Before load", "Loaded", "Did not load"]),
         ("Width", "width", "variant", "Wide", ["Wide", "Narrow"])],
  content=[("heading", "string", '"Book a demo"', "The heading above the form."),
           ("provider", "string", '"Provided by Aspen (example). What you send goes to the partner, not to the IB."', "Who provides the form and who gets the answers."),
           ("notice", "string", '"Showing the form contacts [form service], which may set cookies."', "The notice about the form service."),
           ("showLabel", "string", '"Show the form"', "The words on the button that loads the form."),
           ("errorTitle", "string", '"The form didn’t load"', "The title of the message when loading failed."),
           ("errorText", "string", '"Try again, or contact the partner through its website."', "The message when loading failed."),
           ("retryLabel", "string", '"Try again"', "The words on the retry button."),
           ("siteLabel", "string", '"Visit the partner’s website instead"', "The words of the link to the partner site."),
           ("siteHref", "string", '""', "Where the link to the partner site goes.")],
  outputs=[("load", "void", "The person pressed the button to show the form or to try again. Load the third-party form now, not before.")],
  template="""<section class="ds-mk-pf" [class.is-narrow]="width === 'Narrow'"><h3 class="ds-mk-pf__heading">{{ heading }}</h3><p class="ds-mk-pf__provider">{{ provider }}</p>
<div class="ds-mk-pf__embed">
@switch (state) {
@case ('Before load') {<p class="ds-mk-pf__notice">{{ notice }}</p><ds-button variant="Secondary" size="MD" [label]="showLabel" (click)="load.emit()" />}
@case ('Loaded') {<ng-content />}
@case ('Did not load') {<ds-alert variant="Error" [heading]="errorTitle" [message]="errorText" [dismissible]="false" /><ds-button variant="Secondary" size="MD" [label]="retryLabel" (click)="load.emit()" />}
}
<a class="ds-link ds-link--sm" [attr.href]="siteHref || '#'" (click)="siteHref || $event.preventDefault()">{{ siteLabel }}</a></div></section>""",
  imports=[("DsButton", "../../ds/button"), ("DsAlert", "../../ds/alert")],
  css="""
.ds-mk-pf { box-sizing: border-box; width: 776px; display: flex; flex-direction: column; gap: 12px; }
.ds-mk-pf.is-narrow { width: 342px; }
.ds-mk-pf__heading { margin: 0; color: var(--color-text-default); font: 600 24px/32px var(--type-body-family); }
.ds-mk-pf__provider { margin: 0; color: var(--color-text-subtle); """ + TYPE("body-sm") + """ }
.ds-mk-pf__embed { box-sizing: border-box; display: flex; flex-direction: column; align-items: flex-start; gap: 16px; padding: 24px; border: 1px solid var(--color-border-soft); border-radius: var(--radius-md); }
.ds-mk-pf__notice { margin: 0; color: var(--color-text-default); """ + TYPE("body") + """ }
""",
  stories=[("Before load", {}), ("Did not load", {"state": "Did not load"}), ("Narrow", {"width": "Narrow"})]),

 dict(
  name="School comments", figma_node="935:3938", group="Comments",
  props=[("Rating", "rating", "boolean", True, None),
         ("State", "state", "variant", "With comments", ["With comments", "None yet", "Writing", "Sent", "Expanded"]),
         ("Width", "width", "variant", "Wide", ["Wide", "Medium", "Narrow"])],
  content=[("comments", "{ school: string; role: string; comment: string; programme: string }[]", '[{ school: "Northfield School (example)", role: "DP coordinator", comment: "DP", programme: "Setting up classes took our team an afternoon, and sharing unit plans between departments is now much easier. We would like more control over how reports are exported." }, { school: "Harbour Academy (example)", role: "MYP coordinator", comment: "MYP", programme: "Teachers picked it up quickly after a short training session. Support replied promptly when we had trouble importing class lists." }, { school: "Hillside College (example)", role: "PYP coordinator", comment: "PYP", programme: "Useful for planning, although some resources we wanted were not yet available in our teaching language." }]', "The comments to show. Give three, or six when expanded."),
           ("heading", "string", '"School comments (8)"', "The heading. It holds the number of comments."),
           ("note", "string", '"From signed-in school staff. The IB checks each comment before it appears here."', "The note under the heading."),
           ("score", "string", '"86%"', "The school satisfaction score."),
           ("scoreLabel", "string", '"satisfied"', "The word after the score."),
           ("scoreSource", "string", '"[Where the score comes from and how it is measured]"', "Where the score comes from."),
           ("writeLabel", "string", '"Add a comment"', "The words on the button that opens the comment form."),
           ("emptyText", "string", '"No comments yet. If your school uses this partner, yours could be the first."', "The text when there are no comments."),
           ("formLabel", "string", '"Your comment"', "The label of the comment box."),
           ("sendLabel", "string", '"Send for review"', "The words on the send button."),
           ("cancelLabel", "string", '"Cancel"', "The words on the cancel button."),
           ("sentTitle", "string", '"Your comment is with the IB"', "The title of the message after a comment is sent."),
           ("sentText", "string", '"It will appear here once it has been checked."', "The message after a comment is sent."),
           ("formHelp", "string", '"Shown with your school name and role. Don’t include student names. Up to 300 characters."', "The help text under the comment box."),
           ("formPlaceholder", "string", '"What has your school found useful, or difficult?"', "The placeholder in the comment box."),
           ("moreLabel", "string", '"Show 3 more comments"', "The words on the button that shows more comments."),
           ("footerCount", "string", '"Showing 3 of 8 comments, newest first"', "The count text in the footer.")],
  outputs=[("write", "void", "The person pressed the button to write a comment."),
           ("send", "void", "The person pressed the send button."),
           ("cancel", "void", "The person pressed the cancel button."),
           ("more", "void", "The person asked for more comments.")],
  template="""<section class="ds-mk-scs" [class.is-medium]="width === 'Medium'" [class.is-narrow]="width === 'Narrow'">
<header class="ds-mk-scs__header"><div class="ds-mk-scs__title"><div class="ds-mk-scs__head"><h3 class="ds-mk-scs__heading">{{ state === 'None yet' ? 'School comments' : heading }}</h3><p class="ds-mk-scs__note">{{ note }}</p></div>
@if (rating && state !== 'None yet') {<ds-marketplace-heading-score [score]="score" [label]="scoreLabel" [sourceLine]="scoreSource" [layout]="width === 'Wide' ? 'Beside heading' : 'Under heading'" />}</div>
@if (state !== 'Writing' && state !== 'Sent') {<ds-button variant="Secondary" size="MD" [label]="writeLabel" (click)="write.emit()" />}</header>
@switch (state) {
@case ('None yet') {<p class="ds-mk-scs__empty">{{ emptyText }}</p>}
@case ('Writing') {<div class="ds-mk-scs__form"><ds-textarea [label]="formLabel" [helpText]="formHelp" [placeholder]="formPlaceholder" /><div class="ds-mk-scs__actions"><ds-button variant="Secondary" size="MD" [label]="sendLabel" (click)="send.emit()" /><ds-button variant="Tertiary" size="MD" [label]="cancelLabel" (click)="cancel.emit()" /></div></div>}
@default {@if (state === 'Sent') {<ds-alert variant="Success" [heading]="sentTitle" [message]="sentText" [dismissible]="false" />}
<div class="ds-mk-scs__list">@for (c of comments; track $index) {<ds-marketplace-school-comment [school]="c.school" [role]="c.role" [comment]="c.comment" [programme]="c.programme" />}</div>
<ds-marketplace-comment-list-footer [count]="footerCount" [moreLabel]="moreLabel" [width]="width === 'Wide' ? 'Wide' : 'Narrow'" (more)="more.emit()" />}
}</section>""".replace("__NOTE__", ""),
  imports=[("DsButton", "../../ds/button"), ("DsAlert", "../../ds/alert"), ("DsTextarea", "../../ds/textarea"),
           ("DsMarketplaceHeadingScore", "./heading-score"), ("DsMarketplaceSchoolComment", "./school-comment"),
           ("DsMarketplaceCommentListFooter", "./comment-list-footer")],
  css="""
.ds-mk-scs { box-sizing: border-box; width: 1216px; display: flex; flex-direction: column; gap: 24px; padding: 32px; border: 1px solid var(--color-border-soft); border-radius: var(--radius-md); background: var(--color-bg-subtle); }
.ds-mk-scs.is-medium { width: 720px; }
.ds-mk-scs.is-narrow { width: 358px; padding: 16px; gap: 16px; }
.ds-mk-scs__header { display: flex; align-items: flex-start; justify-content: space-between; gap: 24px; }
.ds-mk-scs__title { display: flex; align-items: flex-start; gap: 24px; flex: 1; min-width: 0; }
.ds-mk-scs__head { display: flex; flex-direction: column; gap: 4px; flex: 0 1 466px; min-width: 0; }
.ds-mk-scs__heading { margin: 0; color: var(--color-text-default); font: 600 24px/32px var(--type-body-family); }
.ds-mk-scs__note { margin: 0; color: var(--color-text-subtle); """ + TYPE("body-sm") + """ }
.ds-mk-scs.is-medium .ds-mk-scs__header, .ds-mk-scs.is-narrow .ds-mk-scs__header { flex-direction: column; gap: 16px; }
.ds-mk-scs.is-narrow .ds-mk-scs__header { gap: 12px; }
.ds-mk-scs.is-medium .ds-mk-scs__title, .ds-mk-scs.is-narrow .ds-mk-scs__title { flex-direction: column; align-self: stretch; gap: 12px; }
.ds-mk-scs.is-medium .ds-mk-scs__head, .ds-mk-scs.is-narrow .ds-mk-scs__head { flex: none; align-self: stretch; }
.ds-mk-scs .ds-mk-hs.is-under { width: auto; align-self: stretch; }
.ds-mk-scs__list { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.ds-mk-scs.is-medium .ds-mk-scs__list { grid-template-columns: 1fr; gap: 16px; }
.ds-mk-scs.is-narrow .ds-mk-scs__list { grid-template-columns: 1fr; gap: 12px; }
.ds-mk-scs__list .ds-mk-sc { width: auto; }
.ds-mk-scs__empty { margin: 0; padding: 24px; border: 1px solid var(--color-border-soft); border-radius: var(--radius-md); background: var(--color-bg-default); color: var(--color-text-default); """ + TYPE("body") + """ }
.ds-mk-scs__form { box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; padding: 24px; border: 1px solid var(--color-border-soft); border-radius: var(--radius-md); background: var(--color-bg-default); }
.ds-mk-scs__actions { display: flex; gap: 12px; }
""",
  stories=[("With comments", {}), ("None yet", {"state": "None yet"}), ("Writing", {"state": "Writing"}), ("Sent", {"state": "Sent"}), ("Expanded", {"state": "Expanded", "comments": [{"school": "Northfield School (example)", "role": "DP coordinator", "comment": "Setting up classes took our team an afternoon, and sharing unit plans between departments is now much easier. We would like more control over how reports are exported.", "programme": "DP"}, {"school": "Harbour Academy (example)", "role": "MYP coordinator", "comment": "Teachers picked it up quickly after a short training session. Support replied promptly when we had trouble importing class lists.", "programme": "MYP"}, {"school": "Hillside College (example)", "role": "PYP coordinator", "comment": "Useful for planning, although some resources we wanted were not yet available in our teaching language.", "programme": "PYP"}, {"school": "Riverside International School (example)", "role": "CP coordinator", "comment": "The reporting tools save us time at the end of term. Setting up accounts for new staff could be simpler.", "programme": "CP"}, {"school": "Meadowbank School (example)", "role": "DP coordinator", "comment": "Students found it straightforward. We would welcome more training material for teachers who join partway through the year.", "programme": "DP"}, {"school": "Lakeside Academy (example)", "role": "MYP coordinator", "comment": "It fits well with how we already plan. The phone view is harder to use than the desktop one.", "programme": "MYP"}], "moreLabel": "Show 2 more comments", "footerCount": "Showing 6 of 8 comments, newest first"}), ("Medium", {"width": "Medium"}), ("Narrow", {"width": "Narrow"})]),
]
