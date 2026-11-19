"""Exposes the Figma toggles and icon swaps the first-pass components hid.
INSTANCE_SWAP props become icon-name inputs (string, a ds-icon name); BOOLEAN toggles become boolean inputs.
Defaults reproduce the Figma defaults, so the audit is unchanged; toggled-on states render with ds-icon."""
IC = ('IconComponent', '../app/icon')

def _r(t, old, new):
    if new in t: return t   # EXTRA entries are shared between module copies; patching is idempotent
    assert old in t, old
    return t.replace(old, new, 1)

def apply(R):
    def add_imp(s):
        if IC not in s['imports']: s['imports'] = list(s['imports']) + [IC]
    def swap(s, **c): s['content'] = [x for x in s.get('content', []) if x[0] not in c] + [(k, 'string', repr(v).replace("'", '"'), d) for k, (v, d) in c.items()]

    s = R['Button']; add_imp(s); s['skip'] = []
    swap(s, icon=('plus', 'Icon name for the leading icon (Figma "Icon" swap). Shown when Leading icon is on.'),
            trailingGlyph=('chevron-right', 'Icon name for the trailing icon (Figma "Trailing glyph" swap). Shown when Trailing icon is on.'))
    s['template'] = _r(s['template'], '>{{ label }}</button>', "><ds-icon *ngIf=\"leadingIcon\" [name]=\"icon\" [size]=\"s === 'small' ? 'sm' : 'md'\" />{{ label }}<ds-icon *ngIf=\"trailingIcon\" [name]=\"trailingGlyph\" [size]=\"s === 'small' ? 'sm' : 'md'\" /></button>")

    s = R['Icon button']; swap(s, icon=('ellipsis', 'Icon name (Figma "Icon" swap).'))
    s['template'] = _r(s['template'], '<ds-icon name="ellipsis" />', '<ds-icon [name]="icon" />')

    s = R['Link']; swap(s, trailingGlyph=('external-link', 'Icon name for the trailing icon (Figma "Trailing glyph" swap).'))
    s['template'] = _r(s['template'], 'name="external-link"', '[name]="trailingGlyph"')

    s = R['Text input']; s['skip'] = []
    swap(s, leadingIcon=('search', 'Icon name for the leading icon (Figma "Leading icon" swap). Shown when Show leading icon is on.'),
            trailingIcon=('x', 'Icon name for the trailing icon (Figma "Trailing icon" swap). Shown when Show trailing icon is on.'))
    t = s['template']
    inp = '<input kendoTextBox id="f" aria-describedby="d" [placeholder]="placeholder" [value]="value" [disabled]="disabled" [readonly]="readonly" [attr.aria-invalid]="error ? true : null" />'
    wrapped = ('<div *ngIf="showLeadingIcon || showTrailingIcon; else plainInput" class="ds-field__iconbox" [class.has-lead]="showLeadingIcon" [class.has-trail]="showTrailingIcon">'
               '<ds-icon *ngIf="showLeadingIcon" class="ds-field__lead" size="lg" [name]="leadingIcon" /><input kendoTextBox id="f" aria-describedby="d" [placeholder]="placeholder" [value]="value" [disabled]="disabled" [readonly]="readonly" [attr.aria-invalid]="error ? true : null" />'
               '<ds-icon *ngIf="showTrailingIcon" class="ds-field__trail" size="lg" [name]="trailingIcon" /></div><ng-template #plainInput>' + inp + '</ng-template>')
    s['template'] = _r(t, inp, wrapped)

    s = R['Badge']; add_imp(s); s['skip'] = []
    swap(s, leadingGlyph=('tag', 'Icon name for the leading icon (Figma "Leading glyph" swap).'), trailingGlyph=('external-link', 'Icon name for the trailing icon (Figma "Trailing glyph" swap).'))
    s['template'] = '<span class="ds-badge" [attr.data-tone]="tone"><ds-icon *ngIf="leadingIcon" [name]="leadingGlyph" size="sm" />{{ label }}<ds-icon *ngIf="trailingIcon" [name]="trailingGlyph" size="sm" /></span>'

    s = R['Badge link']; s['skip'] = []
    swap(s, leadingGlyph=('tag', 'Icon name for the leading icon (Figma "Leading glyph" swap).'), trailingGlyph=('external-link', 'Icon name for the trailing icon (Figma "Trailing glyph" swap).'))
    s['template'] = _r(s['template'], '<span class="ds-badge__label">{{ label }}</span><ds-icon name="external-link" size="sm" />',
        '<ds-icon *ngIf="leadingIcon" [name]="leadingGlyph" size="sm" /><span class="ds-badge__label">{{ label }}</span><ds-icon *ngIf="trailingIcon" [name]="trailingGlyph" size="sm" />')

    s = R['Tab']; add_imp(s); s['skip'] = []
    swap(s, menuIcon=('chevron-down', 'Icon name for the menu icon (Figma "Menu icon" swap). Shown when Has menu is on.'))
    s['template'] = _r(s['template'], '{{ label }}</span>', '{{ label }}<ds-icon *ngIf="hasMenu" class="ds-tab1__menu" [name]="menuIcon" size="sm" /></span>')

    s = R['Nav item']; swap(s, iconName=('list', 'Icon name (Figma "Icon" swap). Shown when Show icon is on.'))
    s['template'] = _r(s['template'], 'name="list"', '[name]="iconName"')

    s = R['Menu item']; swap(s, iconName=('pencil', 'Icon name (Figma "Icon" swap). Shown when Show icon is on.'))
    s['template'] = _r(s['template'], 'name="pencil"', '[name]="iconName"')

    # ---- toggles and slots --------------------------------------------------------------------------------------
    # Slots (Figma TEXT props described as "Slot: ...") are Angular content projection with the sample content as fallback.
    s = R['Form panel']
    t = s['template']; a = '<div class="ds-form-panel__field"><label class="ds-field__label" for="fp1">'; b = '<div class="ds-form-panel__actions">'
    i, j = t.index(a), t.index(b)
    s['template'] = _r(t, t[i:j], '<ng-content select="[dsFields]">' + t[i:j] + '</ng-content>')

    s = R['Page content']
    s['template'] = _r(s['template'], '<div class="ds-pc__inner" [class.is-wide]="wide"></div>', '<div class="ds-pc__inner" [class.is-wide]="wide"><ng-content /></div>')

    s = R['Modal']; s['skip'] = ['Body']
    s['template'] = _r(s['template'], '<p class="ds-mdl__body">{{ body }}</p>', '<div class="ds-mdl__body"><ng-content>{{ body }}</ng-content></div>')

    s = R['Resource group card']
    t = s['template']; a = '<div *ngIf="open" class="ds-rgc2__list">'; i = t.index(a); j = t.index('</div></section>')
    s['template'] = _r(t, t[i:j + 6], '<div *ngIf="open" class="ds-rgc2__list"><ng-content select="[dsList]">' + t[i + len(a):j] + '</ng-content></div>')

    s = R['Page header']; s['skip'] = []
    t = s['template']
    t = _r(t, '<nav class="ds-bc" aria-label="Breadcrumb">', '<nav *ngIf="showBreadcrumb" class="ds-bc" aria-label="Breadcrumb">')
    t = _r(t, '<h1>{{ title }}</h1>', '<div *ngIf="showStatusTag; else plainTitle" class="ds-ph__titlerow"><h1>{{ title }}</h1><span class="ds-badge" data-tone="neutral">Draft</span></div><ng-template #plainTitle><h1>{{ title }}</h1></ng-template>')
    t = _r(t, '<div *ngIf="action" class="ds-ph__actions"><button kendoButton type="button" themeColor="primary">Button</button></div>',
        '<div *ngIf="showActions && (action || showSecondaryAction)" class="ds-ph__actions"><button *ngIf="showSecondaryAction" kendoButton type="button" themeColor="base" fillMode="outline">{{ secondaryActionLabel }}</button><button *ngIf="action" kendoButton type="button" themeColor="primary">{{ actionLabel }}</button></div>')
    s['template'] = t

    s = R['Pagination']; s['skip'] = ['Page link titles']   # Figma authoring note, not a runtime prop
    s['template'] = _r(s['template'], '<p class="ds-pagination__summary">{{ summary }}</p>', '<span *ngIf="showPageSize" class="ds-pagination__size">Items per page<span class="ds-pagination__sizectl"><span>25</span><ds-icon name="chevron-down" size="md" /></span></span><p class="ds-pagination__summary">{{ summary }}</p>')

    s = R['Sidebar']; s['skip'] = []
    s['template'] = _r(s['template'], '<a *ngIf="footer" class="ds-sb__item ds-sb__footer"', '<span *ngIf="showSpacer" class="ds-sb__spacer"></span><a *ngIf="footer" class="ds-sb__item ds-sb__footer"')

    s = R['Accordion']; s['skip'] = []
    s['template'] = _r(s['template'], '<p class="ds-acc__body">{{ body }}</p></details>', '<p class="ds-acc__body">{{ body }}</p><a *ngIf="showAction" class="ds-acc__action" href="#" (click)="$event.preventDefault()">Download all</a></details>')

    s = R['Resource card']; s['skip'] = []
    s['template'] = _r(s['template'], '<span class="ds-rcard__tags">', '<span *ngIf="showTags" class="ds-rcard__tags">')

    s = R['Criterion sections']
    s['template'] = _r(s['template'], '<div class="ds-ct"><button', '<div class="ds-ct" [class.is-stacked]="stacked"><button')
    s['props'] = _r(s['props'], '{ open:', "{ stacked: a.Layout === 'Stacked', open:")

    s = R['Table of contents']
    s['props'] = _r(s['props'], '{ heading:', "{ expandedOn: a.Expanded === 'Yes', heading:")
    s['template'] = _r(s['template'], '<ds-icon *ngIf="inline" name="chevron-up" size="lg" />', '<ds-icon *ngIf="inline" [name]="expandedOn ? \'chevron-up\' : \'chevron-down\'" size="lg" />')
    s['template'] = _r(s['template'], '<ul><li *ngFor', '<ul *ngIf="expandedOn"><li *ngFor')

    s = R['Menu link']; s['text_defaults'] = {'Label': 'Menu link'}
    s['props'] = _r(s['props'], "label: 'Menu link'", 'label: a.Label')

    # ---- content inputs: lists and labels agents need to supply -------------------------------------------------
    def cont(s, name, ty, default, doc):
        s['content'] = [x for x in s.get('content', []) if x[0] != name] + [(name, ty, default, doc)]

    s = R['Select']; cont(s, 'options', 'string[]', 'ITEMS', 'The options in the list.')
    s['props'] = _r(s['props'], 'items: ITEMS', 'items: this.options')

    s = R['Radio group']; cont(s, 'options', 'string[]', 'OPTS', 'The radio options, in order. The first is selected.'); cont(s, 'errorMessage', 'string', '"Select how the candidate will sit the paper"', 'Message shown in the Error state.')
    s['props'] = _r(s['props'], 'opts: OPTS', 'opts: this.options')
    s['template'] = _r(s['template'], '>Select how the candidate will sit the paper<', '>{{ errorMessage }}<')

    s = R['Checkbox group']; cont(s, 'options', 'string[]', 'OPTS', 'The checkbox options, in order.'); cont(s, 'legend', 'string', '"Which subjects do you teach?"', 'Group legend.'); cont(s, 'hint', 'string', '"Select all that apply."', 'Hint under the legend.'); cont(s, 'errorMessage', 'string', '"Choose at least one subject"', 'Message shown in the Error state.')
    s['props'] = _r(s['props'], 'opts: OPTS', 'opts: this.options')
    t = s['template']; t = _r(t, '>Which subjects do you teach?<', '>{{ legend }}<'); t = _r(t, '>Select all that apply.<', '>{{ hint }}<'); s['template'] = _r(t, '>Choose at least one subject<', '>{{ errorMessage }}<')

    s = R['Footer']; cont(s, 'linkGroups', '{ h: string; l: string[] }[]', 'GROUPS', 'Link groups: heading (h) and links (l).')
    s['props'] = _r(s['props'], 'groups: GROUPS', 'groups: this.linkGroups')

    s = R['Summary list']; cont(s, 'summaryRows', 'string[][]', 'ROWS', 'Rows of [term, description].')
    s['props'] = _r(s['props'], 'rows: ROWS', 'rows: this.summaryRows')

    s = R['Link list']; cont(s, 'heading', 'string', '"Heading"', 'List heading.'); cont(s, 'links', 'string[] | null', 'null', 'Links; when null the Rows property decides how many sample links show.')
    s['props'] = _r(s['props'], 'items: Array.from', 'items: this.links ?? Array.from')
    s['template'] = _r(s['template'], '>Heading</p>', '>{{ heading }}</p>')

    s = R['Breadcrumb']; cont(s, 'ancestors', 'string[] | null', 'null', 'Labels between Home and the current page; when null the Levels property decides how many sample levels show.')
    s['props'] = _r(s['props'], 'mids: a.Levels', 'mids: this.ancestors ?? a.Levels')

    s = R['Account menu']; cont(s, 'userName', 'string', '"Alex Morgan"', 'Signed-in user name.'); cont(s, 'userDetail', 'string', '"alex.morgan@example.org"', 'Detail line under the name (email or role).')
    t = s['template']; t = _r(t, '>Alex Morgan<', '>{{ userName }}<'); s['template'] = _r(t, '>alex.morgan@example.org<', '>{{ userDetail }}<')

    s = R['Menu']
    cont(s, 'items', '{ label: string; icon: string; destructive?: boolean; divider?: boolean }[]',
         "[{ label: 'Edit details', icon: 'pencil' }, { label: 'Duplicate', icon: 'copy' }, { label: 'Share', icon: 'share-2' }, { label: 'Delete course', icon: 'trash-2', destructive: true, divider: true }]", 'Items of the action menu (Kind = Action). A divider is drawn above any item with divider: true.')
    t = s['template']
    if 'let m of items' not in t:
        i = t.index('<button type="button" role="menuitem" class="ds-mn__item">'); j = t.index('</div><div class="ds-mn" role="menu" aria-label="Sort by"')
        s['template'] = _r(t, t[i:j], '<ng-container *ngFor="let m of items"><div *ngIf="m.divider" class="ds-mn__divider" role="separator"></div><button type="button" role="menuitem" class="ds-mn__item" [class.is-destructive]="m.destructive"><ds-icon [name]="m.icon" /><span class="ds-mn__label">{{ m.label }}</span></button></ng-container>')

    # ---- content inputs for the remaining hard-coded components (defaults equal the Figma sample content) ----------
    s = R['Mega menu']
    cont(s, 'categories', 'string[][]', 'CATS', 'Category rows as [label, icon name].')
    cont(s, 'topResources', 'string[]', "['Getting started guide', 'Glossary of terms', 'Programme overview']", 'Links in the Top resources panel.')
    cont(s, 'programmes', 'string[]', "['Primary Years Programme', 'Diploma Programme', 'Career-related Programme']", 'Links in the programme switcher.')
    s['props'] = _r(s['props'], 'cats: CATS', 'cats: this.categories')
    t = s['template']
    t = _r(t, '<a class="ds-mg__row" href="#" (click)="$event.preventDefault()">Getting started guide</a><a class="ds-mg__row" href="#" (click)="$event.preventDefault()">Glossary of terms</a><a class="ds-mg__row" href="#" (click)="$event.preventDefault()">Programme overview</a>',
           '<a *ngFor="let r of topResources" class="ds-mg__row" href="#" (click)="$event.preventDefault()">{{ r }}</a>')
    s['template'] = _r(t, '<a class="ds-mg__sw" href="#" (click)="$event.preventDefault()">Primary Years Programme</a><a class="ds-mg__sw" href="#" (click)="$event.preventDefault()">Diploma Programme</a><a class="ds-mg__sw" href="#" (click)="$event.preventDefault()">Career-related Programme</a>',
           '<a *ngFor="let p of programmes" class="ds-mg__sw" href="#" (click)="$event.preventDefault()">{{ p }}</a>')

    s = R['Page shell']
    cont(s, 'productName', 'string', '"Product name"', 'Product name in the header.'); cont(s, 'userName', 'string', '"Marker 4417"', 'Signed-in user label in the header.')
    t = s['template']; t = _r(t, '>Product name<', '>{{ productName }}<'); s['template'] = _r(t, '>Marker 4417<', '>{{ userName }}<')

    s = R['Search modal']
    cont(s, 'placeholder', 'string', '"Search…"', 'Placeholder in the search field.'); cont(s, 'emptyTitle', 'string', '"No results for “parking permit”"', 'Heading in the No results state.'); cont(s, 'emptyBody', 'string', '"Check the spelling, try fewer or different words, or browse the handbook sections."', 'Body text in the No results state.')
    t = s['template']; t = _r(t, '>Search…<', '>{{ placeholder }}<'); t = _r(t, '>No results for “parking permit”<', '>{{ emptyTitle }}<'); s['template'] = _r(t, '>Check the spelling, try fewer or different words, or browse the handbook sections.<', '>{{ emptyBody }}<')

    s = R['Toolbar']
    cont(s, 'filterLabel', 'string', '"Filter"', 'Filter button label.'); cont(s, 'exportLabel', 'string', '"Export"', 'Export button label.'); cont(s, 'primaryLabel', 'string', '"Add candidate"', 'Primary action label.'); cont(s, 'selectedLabel', 'string', '"3 selected"', 'Selection count text in the Selection variant.')
    t = s['template']; t = _r(t, '/>Filter</button>', '/>{{ filterLabel }}</button>'); t = _r(t, '/>Export</button>', '/>{{ exportLabel }}</button>'); t = _r(t, '/>Add candidate</button>', '/>{{ primaryLabel }}</button>'); s['template'] = _r(t, '>3 selected<', '>{{ selectedLabel }}<')

    s = R['Sidebar']
    cont(s, 'eyebrow', 'string', '"Assessment"', 'Group heading above the items.'); cont(s, 'itemLabels', 'string[]', "['Dashboard', 'Scripts', 'Candidates', 'Reports', 'Settings']", 'Labels of the five items, in order.'); cont(s, 'helpLabel', 'string', '"Help"', 'Footer item label.')
    t = s['template']; t = _r(t, '>Assessment</p>', '>{{ eyebrow }}</p>')
    for n, lab in enumerate(['Dashboard', 'Scripts', 'Candidates', 'Reports', 'Settings']): t = _r(t, '/>%s</a>' % lab, '/>{{ itemLabels[%d] }}</a>' % n)
    s['template'] = _r(t, '/>Help</a>', '/>{{ helpLabel }}</a>')

    s = R['Footer']
    cont(s, 'copyright', 'string', '"© 2026 Organisation name. All rights reserved."', 'Copyright line.'); cont(s, 'legalLinks', 'string[]', "['Privacy', 'Accessibility statement', 'Cookies']", 'Legal links on the bottom row.')
    t = s['template']; t = _r(t, '>© 2026 Organisation name. All rights reserved.<', '>{{ copyright }}<')
    s['template'] = _r(t, '<a href="#" (click)="$event.preventDefault()">Privacy</a><a href="#" (click)="$event.preventDefault()">Accessibility statement</a><a href="#" (click)="$event.preventDefault()">Cookies</a>', '<a *ngFor="let l of legalLinks" href="#" (click)="$event.preventDefault()">{{ l }}</a>')

    s = R['Alert']
    cont(s, 'heading', 'string | null', 'null', 'Heading text. When null the Variant decides it (Information, Saved, ...). Set it for a service notice such as "Planned maintenance this weekend".')
    s['props'] = _r(s['props'], 'title: TITLE[a.Variant]', 'title: this.heading ?? TITLE[a.Variant]')

    s = R['Page header']
    cont(s, 'trail', 'string[]', "['Section', 'Current page']", 'Breadcrumb labels after Home; the last is the current page.')
    cont(s, 'actionLabel', 'string', '"Button"', 'Primary action label.'); cont(s, 'secondaryActionLabel', 'string', '"Secondary action"', 'Secondary action label.')
    cont(s, 'reviewedText', 'string', '"Last reviewed 14 November 2026"', 'Last reviewed line.')
    t = s['template']
    t = _r(t, '<li class="ds-bc__item"><ds-icon name="chevron-right" size="lg" /><a href="#" (click)="$event.preventDefault()">Section</a></li><li class="ds-bc__item"><ds-icon name="chevron-right" size="lg" /><span aria-current="page">Current page</span></li>',
           '<li *ngFor="let c of trail; let last = last" class="ds-bc__item"><ds-icon name="chevron-right" size="lg" /><span *ngIf="last; else crumb" aria-current="page">{{ c }}</span><ng-template #crumb><a href="#" (click)="$event.preventDefault()">{{ c }}</a></ng-template></li>')
    t = _r(t, '>Last reviewed 14 November 2026<', '>{{ reviewedText }}<'); t = _r(t, '>Secondary action</button>', '>{{ secondaryActionLabel }}</button>')
    s['template'] = _r(t, 'themeColor="primary">Button</button>', 'themeColor="primary">{{ actionLabel }}</button>')

    s = R['Select']; s['skip'] = []   # Show label is exposed: false hides the label visually but keeps it for assistive technology
    cont(s, 'selected', 'string | null', 'null', 'The selected option. When null, Value=Filled selects the first option and Value=Empty selects none.')
    s['outputs'] = [o for o in s.get('outputs', []) if o[0] != 'selectedChange'] + [('selectedChange', 'string', 'The user chose an option.')]
    s['props'] = _r(s['props'], "value: a.Value === 'Filled' ? 'Option one' : null, empty: a.Value !== 'Filled'", "value: a.Value === 'Filled' ? (this.selected ?? this.options[0]) : this.selected, empty: !(a.Value === 'Filled' || this.selected)")
    t = s['template']; t = _r(t, '[valuePrimitive]="true"', '[valuePrimitive]="true" (valueChange)="selectedChange.emit($event)"')
    t = _r(t, '<div class="ds-field__label-row">', '<div class="ds-field__label-row" [class.ds-sr-only]="!showLabel">')
    s['template'] = _r(t, '<p id="d" class="ds-field__help">', '<p *ngIf="showHelpText" id="d" class="ds-field__help">')

    # ---- toggled-on stories (audited against Figma: tools/figma-audit/manifest.json) -------------------------------
    for comp, stories in TOGGLE_STORIES.items():
        st = R[comp].setdefault('stories', {})
        for key, over in stories.items(): st.setdefault(key, over)

# Story key -> Figma property overrides. Mirrored in tools/figma-audit/manifest.json (add_toggle_stories.py).
TOGGLE_STORIES = {
    'Button': {'WithLeadingIcon': {'Size': 'MD', 'Leading icon': True}, 'WithTrailingIcon': {'Size': 'MD', 'Trailing icon': True}},
    'Text input': {'WithLeadingIcon': {'Show leading icon': True}, 'WithTrailingIcon': {'Show trailing icon': True}},
    'Badge': {'WithLeadingIcon': {'Variant': 'Info', 'Leading icon': True}, 'WithTrailingIcon': {'Variant': 'Info', 'Trailing icon': True}},
    'Badge link': {'WithLeadingIcon': {'Variant': 'Neutral', 'Leading icon': True}},
    'Select': {'NoLabel': {'Show label': False}},
    'Tab': {'WithMenu': {'Selected': 'On', 'Has menu': True}},
    'Page header': {'WithStatusTag': {'Show status tag': True}, 'WithSecondaryAction': {'Show secondary action': True}, 'NoBreadcrumb': {'Show breadcrumb': False}},
    'Pagination': {'WithPageSize': {'Variant': 'Pages', 'Position': 'Start', 'Show page size': True}},
    'Sidebar': {'NoSpacer': {'Show spacer': False}},
    'Accordion': {'WithAction': {'Open': 'On', 'Show action': True}},
    'Resource card': {'NoTags': {'Show tags': False}},
}
