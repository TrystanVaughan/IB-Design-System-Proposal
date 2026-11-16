"""Extra REGISTRY entries: components built from plain markup (the system.json 'kendo' field says so)
plus a few Kendo-backed ones. Classes live in angular-starter/src/styles.css (ds-* block)."""
ICON = ('IconComponent', '../app/icon')
KB = '@progress/kendo-angular-buttons'

EXTRA = {
  'Link': dict(imports=[ICON], skip=['Trailing glyph'],
    maps="", props="{ small: a.Size === 'Small', label: a.Label, ext: a['Trailing icon'], disabled: a.State === 'Disabled' }",
    template='<a class="ds-link" [class.ds-link--sm]="small" [attr.aria-disabled]="disabled ? true : null" [attr.href]="disabled ? null : \'#\'" (click)="$event.preventDefault()">{{ label }}<ds-icon *ngIf="ext" name="external-link" size="sm" /></a>',
    stories={'Default': {}, 'Small': {'Size': 'Small'}, 'External': {'Trailing icon': True}, 'Disabled': {'State': 'Disabled'}}),
  'Tooltip': dict(imports=[], maps="", props="{ text: a.Text }",
    template='<span class="ds-tooltip" role="tooltip">{{ text }}</span>', stories={'Default': {}}),
  'Status': dict(imports=[], maps="const TONE: Record<string, string> = { Neutral: 'default', Info: 'info', Success: 'success', Warning: 'warning', Error: 'error' };",
    props="{ tone: TONE[a.Variant], label: a.Label }",
    template='<span class="ds-status"><span class="ds-status__dot" [style.background]="\'var(--color-icon-\' + tone + \')\'"></span>{{ label }}</span>',
    stories={'Neutral': {}, 'Info': {'Variant': 'Info'}, 'Success': {'Variant': 'Success'}, 'Warning': {'Variant': 'Warning'}, 'Error': {'Variant': 'Error'}}),
  'Callout': dict(imports=[ICON], maps="const ICONS: Record<string, string> = { 'Key point': 'check', Example: 'list', Definition: 'graduation-cap', Caution: 'triangle-alert' }; const TITLES: Record<string, string> = { 'Key point': 'Key point', Example: 'Worked example', Definition: 'Definition', Caution: 'Common mistake' };",
    props="{ kind: a.Variant, title: TITLES[a.Variant], body: a.Body, icon: a['Show icon'] ? ICONS[a.Variant] : null, tone: String(a.Variant).toLowerCase().replace(' ', '-') }",
    template='<aside class="ds-callout" [class.ds-callout--example]="tone === \'example\'" [class.ds-callout--definition]="tone === \'definition\'" [class.ds-callout--caution]="tone === \'caution\'"><div class="ds-callout__head"><ds-icon *ngIf="icon" [name]="icon" size="lg" /><p class="ds-callout__title">{{ title }}</p></div><p class="ds-callout__body">{{ body }}</p></aside>',
    stories={'Key point': {}, 'Example': {'Variant': 'Example'}, 'Definition': {'Variant': 'Definition'}, 'Caution': {'Variant': 'Caution'}}),
  'Stat': dict(imports=[ICON], maps="const TREND: Record<string, string> = { None: '', Up: 'Up 4.2% on last series', Down: 'Down 1.8% on last series' };",
    props="{ label: a.Label, value: a.Value, trend: TREND[a.Trend], dir: a.Trend }",
    template='<div class="ds-stat"><span class="ds-stat__label">{{ label }}</span><span class="ds-stat__value">{{ value }}</span><span *ngIf="trend" class="ds-stat__trend" [class.is-down]="dir === \'Down\'"><ds-icon [name]="dir === \'Up\' ? \'chevron-up\' : \'chevron\'" size="sm" />{{ trend }}</span></div>',
    stories={'None': {}, 'Up': {'Trend': 'Up'}, 'Down': {'Trend': 'Down'}}),
  'Empty state': dict(imports=[ICON, ('ButtonComponent', KB)], maps="",
    props="{ title: a.Title, body: a.Body, icon: a['Show icon'], action: a['Show action'] }",
    template='<div class="ds-empty"><ds-icon *ngIf="icon" name="search" size="xl" /><h3 class="ds-empty__title">{{ title }}</h3><p class="ds-empty__body">{{ body }}</p><button *ngIf="action" kendoButton type="button" themeColor="base" fillMode="outline">Button</button></div>',
    stories={'Default': {}, 'No action': {'Show action': False}}),
  'Section heading': dict(imports=[], maps="", props="{ title: a.Title, link: a.Link === 'On' }",
    template='<div class="ds-section-heading"><h2>{{ title }}</h2><a *ngIf="link" class="ds-link" href="#" (click)="$event.preventDefault()">View all {{ title.toLowerCase() }}</a></div>',
    stories={'With link': {}, 'Title only': {'Link': 'Off'}}),
  'Search field': dict(imports=[ICON], drop={'State': ['Default', 'Filled', 'Disabled']}, skip=[], maps="",
    props="{ small: a.Size === 'Small', text: a.State === 'Filled' ? 'marking scheme' : a.Text, placeholder: a.Text, shortcut: a['Show shortcut'] ? a.Shortcut : null, filled: a.State === 'Filled', disabled: a.State === 'Disabled' }",
    template='<label class="ds-search" [class.ds-search--sm]="small" [class.ds-search--disabled]="disabled"><ds-icon name="search" size="lg" /><input type="search" [placeholder]="placeholder" [value]="filled ? text : \'\'" [disabled]="disabled" aria-label="Search" /><kbd *ngIf="shortcut" class="ds-search__kbd">{{ shortcut }}</kbd></label>',
    stories={'Default': {}, 'Small': {'Size': 'Small'}, 'No shortcut': {'Show shortcut': False}}),
  'Nav item': dict(imports=[ICON], drop={'State': ['Default', 'Selected', 'Disabled']}, skip=['Icon'], maps="",
    props="{ style: a.Style, label: a.Label, icon: a['Show icon'], count: a['Show count'] ? a.Count : null, chevron: a['Show chevron'] }",
    template='<a class="ds-nav-item" [class.ds-nav-item--pill]="style === \'Pill\'" [class.ds-nav-item--menu]="style === \'Menu\'" href="#" (click)="$event.preventDefault()"><ds-icon *ngIf="icon" name="list" /><span class="ds-nav-item__label">{{ label }}</span><span *ngIf="count" class="ds-nav-item__count">{{ count }}</span><ds-icon *ngIf="chevron" name="chevron-right" size="md" /></a>',
    stories={'Bar': {}, 'Pill': {'Style': 'Pill'}, 'Menu': {'Style': 'Menu', 'Show chevron': True}, 'With count': {'Show count': True}}),
  'Number stepper': dict(imports=[ICON, ('ButtonComponent', KB)], drop={'State': ['Focus']}, maps="",
    props="{ value: a.Value, disabled: a.State === 'Disabled', error: a.State === 'Error' }",
    template='<div class="ds-stepper" [class.ds-stepper--error]="error" [class.ds-stepper--disabled]="disabled"><button kendoButton type="button" fillMode="outline" aria-label="Decrease" [disabled]="disabled"><ds-icon name="minus" /></button><input type="text" inputmode="numeric" [value]="value" [disabled]="disabled" [attr.aria-invalid]="error ? true : null" aria-label="Quantity" /><button kendoButton type="button" fillMode="outline" aria-label="Increase" [disabled]="disabled"><ds-icon name="plus" /></button></div>',
    stories={'Default': {}, 'Error': {'State': 'Error'}, 'Disabled': {'State': 'Disabled'}}),
  'Step indicator': dict(imports=[], maps="", props="{ step: +a.Step, steps: 3 }",
    template='<div class="ds-stepindicator" role="progressbar" aria-label="Progress" aria-valuemin="1" [attr.aria-valuemax]="steps" [attr.aria-valuenow]="step" [attr.aria-valuetext]="\'Step \' + step + \' of \' + steps"><span class="ds-stepindicator__label">Step {{ step }} of {{ steps }}</span><div class="ds-stepindicator__track"><div class="ds-stepindicator__fill" [style.width]="\'calc((100% + 2px) * \' + step / steps + \')\'"></div></div></div>',
    stories={'Step 1': {}, 'Step 2': {'Step': '2'}, 'Step 3': {'Step': '3'}}),
  'Segmented control': dict(imports=[('ButtonGroupComponent', KB), ('ButtonComponent', KB), ICON], maps="const LABELS = ['Automatic', 'Manual', 'Custom', 'Other'];",
    props="{ items: LABELS.slice(0, +a.Options), sel: 0 }",
    template='<kendo-buttongroup selection="single" class="ds-seg"><button kendoButton *ngFor="let l of items; let i = index" [toggleable]="true" [selected]="i === sel"><ds-icon *ngIf="i === sel" name="check" size="sm" />{{ l }}</button></kendo-buttongroup>',
    stories={'Two': {'Options': '2'}, 'Three': {'Options': '3'}, 'Four': {'Options': '4'}}),
  'Option': dict(imports=[ICON], drop={'State': ['Hover', 'Focus']}, maps="",
    props="{ label: 'Option', selected: a.State === 'Selected', disabled: a.State === 'Disabled' }",
    template='<div class="ds-ol ds-ol--bare" role="listbox" aria-label="Options"><div class="ds-ol__opt" role="option" [attr.aria-selected]="selected" [attr.aria-disabled]="disabled ? true : null" [class.is-selected]="selected" [class.is-disabled]="disabled"><span class="ds-ol__label">{{ label }}</span><ds-icon *ngIf="selected" name="check" size="sm" /></div></div>',
    stories={'Default': {}, 'Selected': {'State': 'Selected'}, 'Disabled': {'State': 'Disabled'}}),
  'Menu item': dict(imports=[ICON], drop={'State': ['Hover', 'Focus']}, skip=['Icon'], maps="",
    props="{ label: a.Label, icon: a['Show icon'], destructive: a.Kind === 'Destructive', disabled: a.State === 'Disabled', selected: a.State === 'Selected' }",
    template='<div class="ds-mn ds-mn--bare" role="menu"><button type="button" role="menuitem" class="ds-mn__item" [class.is-destructive]="destructive" [class.is-selected]="selected" [disabled]="disabled"><ds-icon *ngIf="icon" name="pencil" /><span class="ds-mn__label">{{ label }}</span><ds-icon *ngIf="selected" name="check" size="sm" /></button></div>',
    stories={'Default': {}, 'Destructive': {'Kind': 'Destructive'}, 'Disabled': {'State': 'Disabled'}}),
  'Toc item': dict(imports=[], drop={'State': ['Hover', 'Focus']}, maps="",
    props="{ label: a.Label, level: +a.Level, current: a.State === 'Current' }",
    template='<a class="ds-toc2__row" [class.is-l2]="level === 2" [class.is-current]="current" [attr.aria-current]="current ? \'location\' : null" href="#" (click)="$event.preventDefault()">{{ label }}</a>',
    stories={'Level 1': {}, 'Level 2': {'Level': '2'}, 'Current': {'State': 'Current'}}),
  'Table note': dict(imports=[], maps="", props="{ text: a.Text }",
    template='<p class="ds-tn">{{ text }}</p>', stories={'Default': {}}),
  'Error summary': dict(imports=[ICON], maps="const ALL = ['Enter a first name', 'Choose at least one subject', 'Enter a date in the format 12 3 2026'];",
    props="{ links: ALL.slice(0, +a.Links) }",
    template='<div class="ds-error-summary" role="alert" tabindex="-1"><ds-icon name="circle-alert" /><div class="ds-error-summary__body"><h2>There is a problem</h2><ul><li *ngFor="let l of links"><a href="#" (click)="$event.preventDefault()">{{ l }}</a></li></ul></div></div>',
    stories={'One': {'Links': '1'}, 'Two': {'Links': '2'}, 'Three': {'Links': '3'}}),
  'File attachment row': dict(imports=[], maps="", props="{ name: a['File name'], error: a.State === 'Error' }",
    template='<div class="ds-file-row" [class.is-error]="error"><div class="ds-file-row__text"><span class="ds-file-row__name">{{ name }}</span><span class="ds-file-row__meta">{{ error ? \'This file is too large. Upload a file under 10 MB.\' : \'PDF, 240 KB\' }}</span></div><button type="button" class="ds-file-row__remove">Remove</button></div>',
    stories={'Default': {}, 'Error': {'State': 'Error'}}),
  'Radio group': dict(imports=[('RadioButtonDirective', '@progress/kendo-angular-inputs')], maps="const OPTS = ['On paper', 'On screen', 'With a reader'];",
    props="{ legend: a.Legend, hint: a.Hint, error: a.State === 'Error', opts: OPTS }",
    template='<fieldset class="ds-group"><legend class="ds-group__legend">{{ legend }}</legend><p class="ds-group__hint">{{ hint }}</p><p *ngIf="error" class="ds-group__error">Select how the candidate will sit the paper</p><label *ngFor="let o of opts; let i = index" class="ds-choice-row"><input type="radio" kendoRadioButton name="r" [checked]="i === 0" /><span class="ds-choice-label">{{ o }}</span></label></fieldset>',
    stories={'Default': {}, 'Error': {'State': 'Error'}}),
  'Checkbox group': dict(imports=[('CheckBoxDirective', '@progress/kendo-angular-inputs')], maps="const OPTS = ['Mathematics', 'Sciences', 'Languages'];",
    props="{ error: a.State === 'Error', opts: OPTS }",
    template='<fieldset class="ds-group"><legend class="ds-group__legend">Which subjects do you teach?</legend><p class="ds-group__hint">Select all that apply.</p><p *ngIf="error" class="ds-group__error">Choose at least one subject</p><label *ngFor="let o of opts" class="ds-choice-row"><input type="checkbox" kendoCheckBox [attr.aria-invalid]="error ? true : null" /><span class="ds-choice-label">{{ o }}</span></label></fieldset>',
    stories={'Default': {}, 'Error': {'State': 'Error'}}),
  'Date input': dict(imports=[('TextBoxDirective', '@progress/kendo-angular-inputs')], maps="",
    props="{ legend: a.Legend, hint: a.Hint }",
    template='<fieldset class="ds-group ds-group--date"><legend class="ds-group__legend">{{ legend }}</legend><p class="ds-group__hint">{{ hint }}</p><div class="ds-date"><label class="ds-date__part">Day<input kendoTextBox inputmode="numeric" style="width:72px" /></label><label class="ds-date__part">Month<input kendoTextBox inputmode="numeric" style="width:72px" /></label><label class="ds-date__part">Year<input kendoTextBox inputmode="numeric" style="width:112px" /></label></div></fieldset>',
    stories={'Default': {}}),
  'Clarifications': dict(imports=[ICON], maps="", props="{ title: a.Title, body: a.Body, open: a.State !== 'Collapsed', note: a.State === 'Note', expanded: a.State === 'Expanded' }",
    template='<section class="ds-clar" [class.is-expanded]="expanded"><div class="ds-clar__head"><h3 class="ds-clar__title">{{ title }}</h3><ds-icon *ngIf="!note" [name]="expanded ? \'x\' : \'chevron-down\'" size="lg" /></div><p *ngIf="open" class="ds-clar__body">{{ body }}</p></section>',
    stories={'Note': {}, 'Collapsed': {'State': 'Collapsed'}, 'Expanded': {'State': 'Expanded'}}),
}

LINKS = "const LINKS = ['Marking guidance', 'Past papers', 'Subject reports', 'Specimen papers', 'Teacher support', 'Contact us', 'Events', 'News', 'Policies', 'Glossary'];"
EXTRA.update({
  'Badge link': dict(imports=[ICON], drop={'State': ['Default', 'Hover', 'Pressed', 'Focus']}, skip=['Leading icon', 'Trailing icon', 'Leading glyph', 'Trailing glyph'], maps="const TONE: Record<string, string> = { Neutral: 'neutral', Success: 'success', Error: 'error', DP: 'dp' };\nconst TEXT: Record<string, string> = { Neutral: 'Draft', Success: 'Marked', Error: 'Overdue', DP: 'DP' };",
    props="{ tone: TONE[a.Variant], label: TEXT[a.Variant] }",
    template='<a class="ds-badge ds-badge--link" [attr.data-tone]="tone" href="#" (click)="$event.preventDefault()"><span class="ds-badge__label">{{ label }}</span><ds-icon name="external-link" size="sm" /></a>',
    stories={'Neutral': {}, 'Success': {'Variant': 'Success'}, 'Error': {'Variant': 'Error'}, 'DP': {'Variant': 'DP'}}),
  'Record card': dict(imports=[ICON], maps="", props="{ title: a.Title, selected: a.State === 'Selected', rows: [[a['Label 1'], a['Value 1']], [a['Label 2'], a['Value 2']], [a['Label 3'], a['Value 3']]] }",
    template='<article class="ds-rc" [class.is-selected]="selected"><header class="ds-rc__head"><ds-icon *ngIf="selected" name="check" size="lg" /><h3 class="ds-rc__title">{{ title }}</h3><span class="ds-pill">Marked</span></header><dl class="ds-rc__rows"><ng-container *ngFor="let r of rows"><dt>{{ r[0] }}</dt><dd>{{ r[1] }}</dd></ng-container></dl></article>',
    stories={'Default': {}, 'Selected': {'State': 'Selected'}}),
  'Nav card': dict(imports=[ICON], drop={'State': ['Hover', 'Pressed', 'Focus']}, maps="", props="{ title: a.Title, desc: a.Description }",
    template='<a class="ds-nc" href="#" (click)="$event.preventDefault()"><span class="ds-nc__title">{{ title }}</span><ds-icon name="chevron-right" size="lg" /><span class="ds-nc__desc">{{ desc }}</span></a>',
    stories={'Default': {}}),
  'Course card': dict(imports=[('ButtonComponent', KB)], drop={'State': ['Hover', 'Focus']}, maps="",
    props="{ title: a.Title, meta: a.Meta, progress: a['Show progress'], action: a['Show action'], selected: a.State === 'Selected' }",
    template='<article class="ds-course" [class.is-selected]="selected"><div class="ds-course__text"><h3 class="ds-course__title">{{ title }}</h3><p class="ds-course__meta">{{ meta }}</p></div><div *ngIf="progress" class="ds-course__prog" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100" aria-label="Course progress"><div class="ds-course__prog-head"><span>Progress</span><span class="ds-course__pct">50%</span></div><div class="ds-progress__track"><div class="ds-progress__fill" style="width:50%"></div></div></div><button *ngIf="action" kendoButton type="button" themeColor="primary">Continue</button></article>',
    stories={'Default': {}, 'Selected': {'State': 'Selected'}, 'Minimal': {'Show progress': False, 'Show action': False}}),
  'Resource card': dict(imports=[ICON], drop={'State': ['Hover', 'Focus']}, skip=['Show tags'], maps="",
    props="{ title: a.Title, desc: a.Description, isNew: a['Show new tag'], type: a['Show type tag'], file: a['Show file info'] ? a['File info'] : null }",
    template='<a class="ds-rcard" href="#" (click)="$event.preventDefault()"><span class="ds-rcard__title">{{ title }}</span><span class="ds-rcard__desc">{{ desc }}</span><span *ngIf="file" class="ds-rcard__file">{{ file }}</span><span class="ds-rcard__tags"><span *ngIf="type" class="ds-pill ds-pill--link">Workshop<ds-icon name="external-link" class="ds-pill__icon" /></span><span *ngIf="isNew" class="ds-pill ds-pill--ok">New</span></span></a>',
    stories={'Default': {}, 'New with file info': {'Show new tag': True, 'Show file info': True}}),
  'Menu link': dict(imports=[], drop={'State': ['Hover', 'Focus', 'Pressed']}, maps="", props="{ label: 'Menu link', strong: a.Style === 'Strong', disabled: a.State === 'Disabled' }",
    template='<a class="ds-ml" [class.is-strong]="strong" [attr.aria-disabled]="disabled ? true : null" [attr.href]="disabled ? null : \'#\'" (click)="$event.preventDefault()">{{ label }}</a>',
    stories={'Standard': {}, 'Strong': {'Style': 'Strong'}, 'Disabled': {'State': 'Disabled'}}),
  'Link list': dict(imports=[], maps="", props="{ items: Array.from({ length: +a.Rows - 1 }, (_, i) => 'Link ' + (i + 2)) }",
    template='<div class="ds-ll"><p class="ds-ll__heading">Heading</p><ul><li *ngFor="let l of items"><a href="#" (click)="$event.preventDefault()">{{ l }}</a></li></ul></div>',
    stories={'Three': {'Rows': '3'}, 'Six': {'Rows': '6'}, 'Ten': {'Rows': '10'}}),
  'Link group': dict(imports=[], maps="", props="{ items: ['Overview', 'Guidance', 'Examples', 'Resources', 'Support', 'Contact'].slice(0, +a.Links), heading: a.Heading === 'Yes', title: a['Heading text'] }",
    template='<nav class="ds-link-group" aria-label="Link group"><h3 *ngIf="heading" class="ds-link-group__heading">{{ title }}</h3><ul class="ds-link-list"><li *ngFor="let l of items"><a class="ds-link" href="#" (click)="$event.preventDefault()">{{ l }}</a></li></ul></nav>',
    stories={'With heading': {}, 'No heading': {'Heading': 'No'}}),
  'Category list': dict(imports=[ICON], maps="const CATS = [['Overview', 'graduation-cap'], ['Teaching', 'award'], ['Assessment', 'list'], ['Support', 'user'], ['Training', 'users'], ['Resources', 'check'], ['Community', 'triangle-alert']];",
    props="{ items: CATS.slice(0, +a.Count), cur: a.Current === 'None' ? 0 : +a.Current }",
    template='<ul class="ds-cl"><li *ngFor="let c of items; let i = index"><a href="#" class="ds-cl__row" [class.is-current]="i + 1 === cur" [attr.aria-current]="i + 1 === cur ? \'page\' : null" (click)="$event.preventDefault()"><ds-icon [name]="c[1]" size="md" /><span class="ds-cl__text">{{ c[0] }}</span><ds-icon name="chevron-right" size="md" /></a></li></ul>',
    stories={'None current': {}, 'Second current': {'Current': '2'}, 'Seven': {'Count': '7', 'Current': '3'}}),
  'Table header cell': dict(imports=[ICON], skip=[], maps="", props="{ label: a.Label, sort: a.Sort, align: a.Align.toLowerCase(), icon: a['Show sort icon'] }",
    template='<table class="ds-th1"><thead><tr><th scope="col" [style.text-align]="align" [attr.aria-sort]="sort === \'None\' ? null : sort.toLowerCase()"><span class="ds-th1__in" [class.is-right]="align === \'right\'" [class.is-sorted]="sort !== \'None\'">{{ label }}<ds-icon *ngIf="icon" size="sm" [name]="sort === \'Ascending\' ? \'chevron-up\' : sort === \'Descending\' ? \'chevron-down\' : \'arrow-up-down\'" /></span></th></tr></thead></table>',
    stories={'Unsorted': {}, 'Ascending': {'Sort': 'Ascending'}, 'Descending': {'Sort': 'Descending'}, 'Right aligned': {'Align': 'Right'}}),
  'Utility bar': dict(imports=[], maps="", props="{ links: [a['Link 1'], a['Link 2'], a['Link 3'], a['Link 4'], a['Link 5']] }",
    template='<nav class="ds-utility" aria-label="Utility"><a *ngFor="let l of links" href="#" (click)="$event.preventDefault()">{{ l }}</a></nav>', stories={'Default': {}}),
  'Toolbar': dict(imports=[('ButtonComponent', KB), ICON], maps="", props="{ selection: a.Variant === 'Selection' }",
    template='<div class="ds-tb" role="toolbar" aria-label="Table actions" [class.is-selection]="selection"><ng-container *ngIf="!selection"><button kendoButton type="button" fillMode="flat" size="small"><ds-icon name="funnel" size="sm" />Filter</button><button kendoButton type="button" fillMode="flat" size="small"><ds-icon name="download" size="sm" />Export</button><span class="ds-tb__spacer"></span><button kendoButton type="button" themeColor="primary" size="small"><ds-icon name="plus" size="sm" />Add candidate</button></ng-container><ng-container *ngIf="selection"><span class="ds-tb__count">3 selected</span><button kendoButton type="button" fillMode="flat" size="small">Clear selection</button><span class="ds-tb__spacer"></span><button kendoButton type="button" fillMode="outline" size="small"><ds-icon name="download" size="sm" />Download</button><button kendoButton type="button" themeColor="error" size="small"><ds-icon name="trash-2" size="sm" />Delete</button></ng-container></div>',
    stories={'Default': {}, 'Selection': {'Variant': 'Selection'}}),
  'Menu': dict(imports=[ICON], maps="", props="{ selectable: a.Kind === 'Selectable' }",
    template='<div class="ds-mn" role="menu" *ngIf="!selectable"><button type="button" role="menuitem" class="ds-mn__item"><ds-icon name="pencil" /><span class="ds-mn__label">Edit details</span></button><button type="button" role="menuitem" class="ds-mn__item"><ds-icon name="copy" /><span class="ds-mn__label">Duplicate</span></button><button type="button" role="menuitem" class="ds-mn__item"><ds-icon name="share-2" /><span class="ds-mn__label">Share</span></button><div class="ds-mn__divider" role="separator"></div><button type="button" role="menuitem" class="ds-mn__item is-destructive"><ds-icon name="trash-2" /><span class="ds-mn__label">Delete course</span></button></div><div class="ds-mn" role="menu" aria-label="Sort by" *ngIf="selectable"><p class="ds-mn__heading">Sort by</p><button type="button" role="menuitemradio" aria-checked="true" class="ds-mn__item is-selected"><span class="ds-mn__label">Title A to Z</span><ds-icon name="check" size="sm" /></button><button type="button" role="menuitemradio" aria-checked="false" class="ds-mn__item"><span class="ds-mn__label">Date added</span></button><button type="button" role="menuitemradio" aria-checked="false" class="ds-mn__item"><span class="ds-mn__label">Most popular</span></button></div>',
    stories={'Actions': {}, 'Selectable': {'Kind': 'Selectable'}}),
  'Option list': dict(imports=[ICON], maps="const OPTS = ['Mathematics', 'Welsh', 'Science', 'Music'];", props="{ opts: OPTS }",
    template='<div class="ds-ol" role="listbox" aria-label="Subjects"><div *ngFor="let o of opts; let i = index" class="ds-ol__opt" role="option" [attr.aria-selected]="i === 1" [attr.aria-disabled]="i === 3 ? true : null" [class.is-selected]="i === 1" [class.is-disabled]="i === 3"><span class="ds-ol__label">{{ o }}</span><ds-icon *ngIf="i === 1" name="check" size="sm" /></div></div>',
    stories={'Default': {}}),
  'Summary list': dict(imports=[], maps="const ROWS = [['Candidate', 'Candidate 1042'], ['Arrangement', '25% extra time'], ['Reason', 'Documented processing difficulty']];", props="{ mobile: a.Breakpoint === 'Mobile', rows: ROWS }",
    template='<dl class="ds-sl" [class.ds-sl--mobile]="mobile"><div *ngFor="let r of rows" class="ds-sl__row"><dt>{{ r[0] }}</dt><dd>{{ r[1] }}</dd><dd class="ds-sl__action"><a href="#" (click)="$event.preventDefault()">Change</a></dd></div></dl>',
    stories={'Desktop': {}, 'Mobile': {'Breakpoint': 'Mobile'}}),
  'Table of contents': dict(imports=[ICON], maps="const TOC = [{ t: 'Overview', l: 1 }, { t: 'Aims of the course', l: 2 }, { t: 'Assessment', l: 1, cur: true }, { t: 'Marking criteria', l: 2 }, { t: 'Grade descriptors', l: 2 }, { t: 'Further reading', l: 1 }];", props="{ heading: a.Heading, inline: a.Layout === 'Inline', items: TOC }",
    template='<nav class="ds-toc2" [class.is-inline]="inline" aria-label="Table of contents"><div class="ds-toc2__head"><h2>{{ heading }}</h2><ds-icon *ngIf="inline" name="chevron-up" size="lg" /></div><ul><li *ngFor="let t of items"><a href="#" class="ds-toc2__row" [class.is-l2]="t.l === 2" [class.is-current]="t.cur" [attr.aria-current]="t.cur ? \'location\' : null" (click)="$event.preventDefault()">{{ t.t }}</a></li></ul></nav>',
    stories={'Sidebar': {}, 'Inline': {'Layout': 'Inline'}}),
  'Page header': dict(imports=[('ButtonComponent', KB), ICON], skip=['Show breadcrumb', 'Show status tag', 'Show secondary action', 'Show actions'], maps="",
    props="{ title: a.Title, intro: a['Show intro'] ? a.Intro : null, reviewed: a['Show last reviewed'], action: a['Show action'] }",
    template='<header class="ds-ph"><div class="ds-ph__block"><nav class="ds-bc" aria-label="Breadcrumb"><ol><li><a href="#" aria-label="Home" (click)="$event.preventDefault()"><ds-icon name="house" size="lg" /></a></li><li class="ds-bc__item"><ds-icon name="chevron-right" size="lg" /><a href="#" (click)="$event.preventDefault()">Section</a></li><li class="ds-bc__item"><ds-icon name="chevron-right" size="lg" /><span aria-current="page">Current page</span></li></ol></nav><h1>{{ title }}</h1><p *ngIf="intro" class="ds-ph__intro">{{ intro }}</p><p *ngIf="reviewed" class="ds-ph__meta">Last reviewed 14 November 2026</p></div><div *ngIf="action" class="ds-ph__actions"><button kendoButton type="button" themeColor="primary">Button</button></div></header>',
    stories={'Default': {}, 'Title only': {'Show intro': False, 'Show last reviewed': False, 'Show action': False}}),
  'Footer': dict(imports=[], maps="const GROUPS = [{ h: 'About', l: ['Our approach', 'Governance', 'Careers'] }, { h: 'Support', l: ['Help centre', 'Contact us', 'Accessibility help'] }, { h: 'Resources', l: ['Guidance', 'Publications', 'Training'] }];", props="{ wide: a.Layout === 'Wide', groups: GROUPS }",
    template='<footer class="ds-footer" [class.ds-footer--narrow]="!wide"><div class="ds-footer__groups"><nav *ngFor="let g of groups" [attr.aria-label]="g.h"><h3>{{ g.h }}</h3><ul><li *ngFor="let l of g.l"><a href="#" (click)="$event.preventDefault()">{{ l }}</a></li></ul></nav></div><div class="ds-footer__divider"></div><div class="ds-footer__legal"><span class="ds-footer__id"><span class="ds-footer__mark" aria-hidden="true"></span><span class="ds-footer__copy">© 2026 Organisation name. All rights reserved.</span></span><span class="ds-footer__legal-links"><a href="#" (click)="$event.preventDefault()">Privacy</a><a href="#" (click)="$event.preventDefault()">Accessibility statement</a><a href="#" (click)="$event.preventDefault()">Cookies</a></span></div></footer>',
    stories={'Wide': {}, 'Narrow': {'Layout': 'Narrow'}}),
  'Sidebar': dict(imports=[ICON], skip=['Show spacer'], maps="", props="{ i3: a['Show item 3'], i4: a['Show item 4'], i5: a['Show item 5'], footer: a['Show footer item'] }",
    template='<nav class="ds-sb" aria-label="Sidebar"><p class="ds-sb__eyebrow">Assessment</p><a class="ds-sb__item is-current" href="#" aria-current="page" (click)="$event.preventDefault()"><ds-icon name="layout-dashboard" />Dashboard</a><a class="ds-sb__item" href="#" (click)="$event.preventDefault()"><ds-icon name="file-text" />Scripts</a><a *ngIf="i3" class="ds-sb__item" href="#" (click)="$event.preventDefault()"><ds-icon name="users" />Candidates</a><a *ngIf="i4" class="ds-sb__item" href="#" (click)="$event.preventDefault()"><ds-icon name="chart-column" />Reports</a><a *ngIf="i5" class="ds-sb__item is-disabled" aria-disabled="true" href="#" (click)="$event.preventDefault()"><ds-icon name="settings" />Settings</a><a *ngIf="footer" class="ds-sb__item ds-sb__footer" href="#" (click)="$event.preventDefault()"><ds-icon name="circle-help" />Help</a></nav>',
    stories={'Default': {}, 'Short': {'Show item 3': False, 'Show item 4': False, 'Show item 5': False}}),
  'App header': dict(imports=[ICON, ('ButtonComponent', KB)], skip=['Menu button'], keep={'Name state': ['Open']}, maps="", props="{ name: a['Product name'], user: a['Show user name'], util: a['Show utility bar'], tabsOn: a['Show section tabs'], menu: a['Name opens menu'], open: a['Name state'] === 'Open' }",
    content=[('navItems', '{ label: string; current?: boolean }[]', "[{ label: 'Teaching' }, { label: 'Professional learning' }, { label: 'School resources', current: true }]", 'Educator: the links beside the name. Pass [] for none; they are optional.'),
             ('sectionTabs', '{ label: string; current?: boolean }[]', "[{ label: 'Curriculum resources' }, { label: 'Professional learning', current: true }, { label: 'Support' }]", 'Programme: the section tabs under the utility bar. Pass [] for none; they are optional.'),
             ('utilityLinks', 'string[]', "['Main site', 'News', 'Events', 'Support', 'Contact us']", 'Programme: links in the Utility bar. Pass [] to drop the bar.'),
             ('userLabel', 'string', "'Marker 4417'", 'Assessment: the signed-in user shown beside the account icon.')],
    template="""<header class="ds-ahw">
      <div *ngIf="variant === 'Programme' && util && utilityLinks.length" class="ds-ah__util"><nav aria-label="Utility"><a *ngFor="let l of utilityLinks" href="#" (click)="$event.preventDefault()">{{ l }}</a></nav></div>
      <div class="ds-ah" [class.is-assessment]="variant === 'Assessment'" [class.is-programme]="variant === 'Programme'">
        <button *ngIf="variant === 'Programme' && menu; else plainName" type="button" class="ds-ah__namebtn" [class.is-open]="open" [attr.aria-expanded]="open"><span class="ds-ah__mark" aria-hidden="true"></span><strong class="ds-ah__name">{{ name }}</strong><ds-icon [name]="open ? 'chevron-up' : 'chevron-down'" size="md" /></button>
        <ng-template #plainName><span class="ds-ah__mark" aria-hidden="true"></span><strong class="ds-ah__name">{{ name }}</strong></ng-template>
        <nav *ngIf="variant === 'Educator' && tabsOn && navItems.length" class="ds-ah__nav" aria-label="Primary"><a *ngFor="let n of navItems" href="#" [attr.aria-current]="n.current ? 'page' : null" (click)="$event.preventDefault()">{{ n.label }}</a></nav>
        <nav *ngIf="variant === 'Programme' && tabsOn && sectionTabs.length" class="ds-ah__tabs" aria-label="Sections"><a *ngFor="let t of sectionTabs" href="#" class="ds-ah__tab" [class.is-current]="t.current && !open" [attr.aria-current]="t.current && !open ? 'page' : null" (click)="$event.preventDefault()">{{ t.label }}</a></nav>
        <span class="ds-ah__spacer"></span>
        <ng-container *ngIf="variant === 'Educator'"><button kendoButton fillMode="flat" type="button" aria-label="Search" class="ds-ah__search"><ds-icon name="search" /></button><button *ngIf="user" kendoButton type="button" themeColor="primary">Sign in</button></ng-container>
        <span *ngIf="variant === 'Assessment' && user" class="ds-ah__user">{{ userLabel }}</span>
        <ds-icon *ngIf="variant === 'Assessment'" name="user" size="md" />
        <button *ngIf="variant === 'Programme'" kendoButton fillMode="flat" type="button" aria-label="Account" class="ds-ah__acct"><ds-icon name="user" size="md" /></button>
      </div></header>""",
    stories={'Educator': {'Show utility bar': False}, 'Assessment': {'Variant': 'Assessment'}, 'Programme': {'Variant': 'Programme'},
             'Programme menu': {'Variant': 'Programme', 'Name opens menu': True}, 'Programme menu open': {'Variant': 'Programme', 'Name opens menu': True, 'Name state': 'Open'},
             'Programme without tabs': {'Variant': 'Programme', 'Show section tabs': False}, 'Programme without utility bar': {'Variant': 'Programme', 'Show utility bar': False},
             'Programme minimal': {'Variant': 'Programme', 'Show utility bar': False, 'Show section tabs': False}}),
  'Segment': dict(imports=[ICON], drop={'State': ['Hover', 'Focus']}, maps="", props="{ label: a.Label, on: a.Selected === 'On' }",
    template='<button type="button" class="ds-segment" [class.is-on]="on" [attr.aria-pressed]="on"><ds-icon *ngIf="on" name="check" size="sm" />{{ label }}</button>',
    stories={'Off': {}, 'On': {'Selected': 'On'}}),
  'Form panel': dict(imports=[('TextBoxDirective', '@progress/kendo-angular-inputs'), ('ButtonComponent', KB)], skip=['Fields'], maps="", props="{ title: a.Title }",
    template='<form class="ds-form-panel"><h2>{{ title }}</h2><div class="ds-form-panel__field"><label class="ds-field__label" for="fp1">First name</label><input kendoTextBox id="fp1" placeholder="Placeholder" /><p class="ds-field__help">Help text</p></div><div class="ds-form-panel__field"><label class="ds-field__label" for="fp2">Last name</label><input kendoTextBox id="fp2" placeholder="Placeholder" /><p class="ds-field__help">Help text</p></div><div class="ds-form-panel__actions"><button kendoButton type="button" themeColor="primary">Save</button><button kendoButton type="button" themeColor="base" fillMode="flat">Cancel</button></div></form>',
    stories={'Default': {}}),
})

EXTRA.update({
  'Table row': dict(imports=[], maps="", props="{ kind: a.Row, cells: ['Candidate', 'Component', 'Marks', 'Status'] }",
    template="""<table class="ds-tr1" [class.is-hover]="kind === 'Hover'" [class.is-selected]="kind === 'Selected'" [class.is-header]="kind === 'Header'"><colgroup><col style="width:184px"><col style="width:184px"><col style="width:184px"><col style="width:200px"></colgroup><thead *ngIf="kind === 'Header'"><tr><th *ngFor="let c of cells" scope="col">{{ c }}</th></tr></thead><tbody *ngIf="kind !== 'Header'"><tr><td>A. Okafor</td><td>Paper 2</td><td>68</td><td>Marked</td></tr></tbody></table>""",
    stories={'Header': {'Row': 'Header'}, 'Body': {'Row': 'Body'}, 'Selected': {'Row': 'Selected'}}),
  'Table cell': dict(imports=[ICON], skip=[], maps="", props="{ type: a.Type, align: a.Align.toLowerCase(), text: a.Text, heading: a.Heading, primary: a.Primary, secondary: a.Secondary }",
    template="""<table class="ds-tc" [attr.data-type]="type"><tbody><tr><th *ngIf="type === 'Row header'" scope="row" [style.text-align]="align">{{ heading }}</th><td *ngIf="type !== 'Row header'" [style.text-align]="align"><ng-container [ngSwitch]="type"><ng-container *ngSwitchCase="'Two line'"><div class="ds-tc__primary">{{ primary }}</div><div class="ds-tc__secondary">{{ secondary }}</div></ng-container><span *ngSwitchCase="'Status'" class="ds-tc__status"><span class="ds-tc__dot"></span>Status</span><a *ngSwitchCase="'Action'" class="ds-tc__action" href="#" aria-label="View" (click)="$event.preventDefault()"><ds-icon name="eye" size="sm" /></a><span *ngSwitchCase="'Empty'" class="ds-tc__secondary" aria-label="No value">—</span><ng-container *ngSwitchDefault>{{ text }}</ng-container></ng-container></td></tr></tbody></table>""",
    stories={'Text': {}, 'Two line': {'Type': 'Two line'}, 'Status': {'Type': 'Status'}, 'Action': {'Type': 'Action'}, 'Row header': {'Type': 'Row header'}, 'Right aligned': {'Align': 'Right'}}),
  'Table group header': dict(imports=[], maps="", props="{ label: a.Label }",
    template="""<table class="ds-trow" style="width:20rem"><tbody><tr class="ds-tgroup"><th scope="colgroup" colspan="1">{{ label }}</th></tr></tbody></table>""", stories={'Default': {}}),
  'Table empty': dict(imports=[ICON, ('ButtonComponent', KB)], maps="", props="{ title: a.Title, message: a.Message, action: a.Action }",
    template="""<div class="ds-te"><ds-icon name="files" size="xl" /><h3>{{ title }}</h3><p>{{ message }}</p><button *ngIf="action" kendoButton type="button" fillMode="outline">Clear filters</button></div>""",
    stories={'Default': {}, 'No action': {'Action': False}}),
  'Page item': dict(imports=[], drop={'State': ['Hover', 'Focus']}, maps="", props="{ label: a.Label, current: a.Current === 'On' }",
    template="""<button type="button" class="ds-page-item" [attr.aria-current]="current ? 'page' : null">{{ label }}</button>""",
    stories={'Default': {}, 'Current': {'Current': 'On'}}),
  'Page link': dict(imports=[ICON], drop={'State': ['Hover', 'Focus']}, maps="", props="{ prev: a.Direction === 'Previous', title: a.Title }",
    template="""<a href="#" class="ds-page-link" [class.ds-page-link--next]="!prev" (click)="$event.preventDefault()"><span class="ds-page-link__dir"><ds-icon *ngIf="prev" name="chevron-left" size="lg" />{{ prev ? 'Previous' : 'Next' }}<ds-icon *ngIf="!prev" name="chevron-right" size="lg" /></span><span class="ds-page-link__title">{{ title }}</span></a>""",
    stories={'Previous': {}, 'Next': {'Direction': 'Next'}}),
  'Account menu': dict(imports=[ICON], maps="", props="{}",
    template="""<div class="ds-menu ds-account" role="menu"><div class="ds-account__who"><span class="ds-account__name">Alex Morgan</span><span class="ds-account__detail">alex.morgan@example.org</span></div><hr><button type="button" role="menuitem" class="ds-menu-item"><ds-icon name="user" />Your profile</button><button type="button" role="menuitem" class="ds-menu-item"><ds-icon name="settings" />Settings</button><hr><button type="button" role="menuitem" class="ds-menu-item"><ds-icon name="log-out" />Sign out</button></div>""",
    stories={'Default': {}}),
  'Resource list': dict(imports=[ICON], maps="", props="{ title: a.Title, items: ['Getting started guide', 'Glossary of terms', 'Programme overview'] }",
    template="""<nav class="ds-rl" [attr.aria-label]="title"><div class="ds-rl__title"><ds-icon name="award" size="lg" />{{ title }}</div><a *ngFor="let i of items" class="ds-rl__row" href="#" (click)="$event.preventDefault()">{{ i }}</a></nav>""",
    stories={'Panel': {}}),
  'Media': dict(imports=[ICON], maps="const RATIO: Record<string, string> = { '16:9': '16 / 9', '4:3': '4 / 3', '1:1': '1 / 1' };",
    props="{ ratio: RATIO[a.Aspect], caption: a['Show caption'] ? a.Caption : null, credit: a['Show credit'] ? a.Credit : null, video: a.Type === 'Video' }",
    template="""<figure class="ds-media"><div class="ds-media__frame" [style.aspect-ratio]="ratio" role="img" [attr.aria-label]="video ? 'Video placeholder' : 'Image placeholder'"><ds-icon *ngIf="!video" name="image" class="ds-media__glyph" /><span *ngIf="video" class="ds-media__play"><ds-icon name="play" size="md" /></span><span *ngIf="video" class="ds-media__dur">4:12</span></div><figcaption *ngIf="caption || credit"><span *ngIf="caption">{{ caption }}</span><span *ngIf="credit" class="ds-media__credit">{{ credit }}</span></figcaption></figure>""",
    stories={'Image 16:9': {}, 'Image 4:3': {'Aspect': '4:3'}, 'Image 1:1': {'Aspect': '1:1'}, 'Video': {'Type': 'Video'}, 'With credit': {'Show credit': True}}),
  'External content': dict(imports=[ICON, ('ButtonComponent', KB)], maps="", props="{ frame: a.Style === 'Frame' }",
    template='<div class="ds-ec"><div class="ds-ec__head"><ds-icon name="external-link" size="lg" /><span>Interactive activity · hosted on moodle.example.org</span></div><div class="ds-ec__body"><h3>Practice marking: three scripts</h3><p>Mark each script, then compare with the examiner commentary. This activity opens on another site and your result is saved there.</p><div *ngIf="frame" class="ds-ec__embed" role="img" aria-label="Embedded activity placeholder"><span>The activity loads here. If it does not, use the link below.</span></div><button kendoButton type="button" fillMode="outline" class="ds-ec__open">Open activity in a new tab</button><span class="ds-ec__note">Opens moodle.example.org in a new tab. You will leave this site, and need to sign in there.</span></div></div>',
    stories={'Link card': {}, 'Frame': {'Style': 'Frame'}}),
  'Resource preview': dict(imports=[ICON], maps="const META: any = { 'Document page': ['PDF', 'Page 1 of 12 · 2.4 MB'], 'Text excerpt': ['Guide', 'Reading time 6 min'], 'No preview': ['Slides', '18 slides · 6.1 MB'] };", props="{ kind: a.Kind, meta: META[a.Kind] }",
    template='<div class="ds-rp"><div class="ds-rp__surface" [class.is-centred]="kind === \'No preview\'"><ng-container [ngSwitch]="kind"><ng-container *ngSwitchCase="\'Text excerpt\'"><div class="ds-rp__excerpt"><h3>Marking with confidence</h3><p>Read the whole response before you award any marks. Then return to each part of the answer and compare it with the indicative content in the mark scheme. Award a mark only where the response shows the point clearly; do not reward points that are implied but not stated. When two descriptors seem to fit, choose the one that matches the most important evidence in the answer, and record the reason in the comment box so a moderator can follow it.</p><span class="ds-rp__more">…</span></div></ng-container><ng-container *ngSwitchCase="\'No preview\'"><div class="ds-rp__nopreview"><ds-icon name="file" size="xl" /><h3>No preview available</h3><p>This kind of file cannot be previewed. Open the resource to read it.</p></div></ng-container><ng-container *ngSwitchDefault><div class="ds-rp__page"><ds-icon name="file" size="xl" /><span>First page image goes here</span></div></ng-container></ng-container></div><div class="ds-rp__meta"><span class="ds-rp__badge">{{ meta[0] }}</span><span>{{ meta[1] }}</span></div></div>',
    stories={'Document page': {}, 'Text excerpt': {'Kind': 'Text excerpt'}, 'No preview': {'Kind': 'No preview'}}),
  'Search modal': dict(imports=[ICON, ('ButtonComponent', KB)], maps="", props="{ state: a.State, mobile: a.Breakpoint === 'Mobile' }",
    template="""<div class="ds-sm" role="dialog" aria-modal="false" aria-label="Search" [class.is-mobile]="mobile" [class.is-recent]="state === 'Recent'">
      <div class="ds-sm__head"><div class="ds-sm__field"><ds-icon name="search" size="lg" /><span class="ds-sm__q">Search…</span><kbd *ngIf="state === 'Recent'" class="ds-search__kbd">⌘K</kbd><ds-icon *ngIf="state !== 'Recent'" class="ds-sm__clear" name="x" size="lg" /></div><button type="button" class="ds-sm__close">Close</button></div>
      <div *ngIf="state === 'Recent'" class="ds-sm__body">
        <h3 class="ds-sm__group">Recent searches</h3>
        <div class="ds-sm__row"><ds-icon name="search" size="lg" /><span class="ds-sm__t">exam day</span></div>
        <div class="ds-sm__row"><ds-icon name="search" size="lg" /><span class="ds-sm__t">access arrangements</span></div>
        <h3 class="ds-sm__group">Suggested</h3>
        <div class="ds-sm__row"><ds-icon name="file-text" size="lg" /><span class="ds-sm__t">Marking with confidence</span><span class="ds-pill">Course</span></div>
        <div class="ds-sm__row"><ds-icon name="file-text" size="lg" /><span class="ds-sm__t">Centre administration handbook</span><span class="ds-pill">Guide</span></div>
      </div>
      <div *ngIf="state === 'Results'" class="ds-sm__body">
        <h3 class="ds-sm__group">Courses</h3>
        <div class="ds-sm__row"><ds-icon name="file-text" size="lg" /><span class="ds-sm__t">Marking with confidence</span><span class="ds-pill">Course</span></div>
        <div class="ds-sm__row"><ds-icon name="file-text" size="lg" /><span class="ds-sm__t">Marking moderation: sampling</span><span class="ds-pill">Course</span></div>
        <h3 class="ds-sm__group">Guides and pages</h3>
        <div class="ds-sm__row"><ds-icon name="file-text" size="lg" /><span class="ds-sm__t">Exam day checklist</span><span class="ds-pill">Guide</span></div>
        <div class="ds-sm__row"><ds-icon name="file-text" size="lg" /><span class="ds-sm__t">Key dates and deadlines</span><span class="ds-pill">Page</span></div>
        <div class="ds-sm__row ds-sm__row--all"><ds-icon name="search" size="lg" /><span class="ds-sm__t">View all 24 results for “marking”</span></div>
      </div>
      <div *ngIf="state === 'No results'" class="ds-sm__empty"><ds-icon name="search" size="xl" /><h3 class="ds-sm__etitle">No results for “parking permit”</h3><p class="ds-sm__ebody">Check the spelling, try fewer or different words, or browse the handbook sections.</p><button kendoButton type="button" fillMode="outline">Button</button></div>
      <div *ngIf="!mobile" class="ds-sm__hints">Enter to open · Arrow keys to move · Esc to close</div>
    </div>""",
    stories={'Recent': {'State': 'Recent'}, 'Results': {'State': 'Results'}, 'No results': {'State': 'No results'}, 'Mobile': {'State': 'Recent', 'Breakpoint': 'Mobile'}}),
  'Resource group card': dict(imports=[ICON], drop={'State': ['Hover', 'Focus']}, maps="", props="{ title: a.Title, desc: a['Show description'] ? a.Description : null, header: a['Show header'], open: a.Expanded === 'Yes' }",
    template="""<section class="ds-rgc2"><button type="button" class="ds-rgc2__head" [attr.aria-expanded]="open"><span class="ds-rgc2__text"><span class="ds-rgc2__title">{{ title }}</span><span *ngIf="desc" class="ds-rgc2__desc">{{ desc }}</span></span><ds-icon name="chevron-down" size="lg" [style.transform]="open ? 'rotate(180deg)' : 'none'" /></button><div *ngIf="open" class="ds-rgc2__list"><h4 class="ds-rgc2__heading">Heading</h4><a class="ds-rgc2__row" href="#" (click)="$event.preventDefault()">Link 2</a><a class="ds-rgc2__row" href="#" (click)="$event.preventDefault()">Link 3</a><a class="ds-rgc2__row" href="#" (click)="$event.preventDefault()">Link 4</a></div></section>""",
    stories={'Collapsed': {}, 'Expanded': {'Expanded': 'Yes'}}),
  'Criteria table': dict(imports=[ICON], maps="""const ROWS = [
  { n: 1, l: '0', s: 'The work does not reach a standard described by any of the descriptors below.', t: 'The work does not reach a standard described by any of the descriptors below.' },
  { n: 2, l: '1–2', s: 'Identifies a technique or textual meaning.', t: 'Identifies a technique or textual meaning.' },
  { n: 3, l: '3–4', s: 'Analyses by describing the meaning of techniques and identifying an implication for the text or audience, using some appropriate evidence.', t: 'Analyses by describing the meaning of techniques and identifying an implication for the task, using some appropriate evidence.' },
  { n: 4, l: '5–6', s: 'Analyses by explaining the meaning of techniques and describing implications for the text or audience, using appropriate evidence.', t: 'Analyses by explaining the meaning of techniques and describing implications for the task, using appropriate evidence.' },
  { n: 5, l: '7–8', s: 'Analyses by explaining the meaning of the technique and discussing a range of implications for the text or audience, using appropriate evidence.', t: 'Analyses by explaining the meaning of the technique and discussing a range of implications for the task, using appropriate evidence.' },
];""",
    props="{ two: a.Columns === 'Two', stacked: a.Layout === 'Stacked', open: a.Expanded === 'Yes', q: a.Question, crit: a.Criterion, rows: ROWS }",
    template="""<div class="ds-ct" [class.is-stacked]="stacked"><button type="button" class="ds-ct__row" [attr.aria-expanded]="open"><strong>{{ q }}</strong><span>{{ crit }}</span><ds-icon [name]="open ? 'chevron-up' : 'chevron-down'" size="lg" /></button><table *ngIf="open" class="ds-ct__table"><thead><tr><th scope="col" class="ds-ct__lvl">Level</th><th scope="col"><span class="ds-ct__vd" aria-hidden="true"></span>Subject criteria</th><th *ngIf="two" scope="col"><span class="ds-ct__vd" aria-hidden="true"></span>Task criteria</th></tr></thead><tbody><ng-container *ngFor="let r of rows"><tr class="ds-ct__hr" aria-hidden="true"><td [attr.colspan]="two ? 3 : 2"></td></tr><tr><th scope="row" class="ds-ct__lvl"><span class="ds-ct__badge" [style.border-color]="'var(--color-level-' + r.n + ')'">{{ r.l }}</span></th><td><span class="ds-ct__vd" aria-hidden="true"></span>{{ r.s }}</td><td *ngIf="two"><span class="ds-ct__vd" aria-hidden="true"></span>{{ r.t }}</td></tr></ng-container></tbody></table></div>""",
    stories={'One column': {}, 'Two columns': {'Columns': 'Two'}, 'Stacked': {'Layout': 'Stacked'}, 'Collapsed': {'Expanded': 'No'}}),
  'Criterion sections': dict(imports=[ICON], maps="const MORE: string[] = ['', '\\n\\nCapable: Link ideas with connecting words.\\n\\nProficient: Plan and adjust the order of ideas for clarity.', '\\n\\nCapable: Present on a topic they know well.\\n\\nProficient: Give a short, reasoned talk.', '\\n\\nThinking: Structure an argument.\\n\\nSelf-management: Plan and rehearse.'];",
    props="{ open: a.Expanded === 'Yes', q: a.Question, crit: a.Criterion, sections: [[a['Heading 1'], a['Body 1'] + MORE[0]], [a['Heading 2'], a['Body 2'] + MORE[1]], [a['Heading 3'], a['Body 3'] + MORE[2]], [a['Heading 4'], a['Body 4'] + MORE[3]]] }",
    template="""<div class="ds-ct"><button type="button" class="ds-ct__row" [attr.aria-expanded]="open"><strong>{{ q }}</strong><span>{{ crit }}</span><ds-icon [name]="open ? 'chevron-up' : 'chevron-down'" size="lg" /></button><div *ngIf="open" class="ds-ct__sections"><section *ngFor="let s of sections"><h3>{{ s[0] }}</h3><p>{{ s[1] }}</p></section></div></div>""",
    stories={'Expanded': {}, 'Collapsed': {'Expanded': 'No'}}),
  'Page content': dict(imports=[], skip=['Content'], maps="", props="{ wide: a.Width === 'Wide', mobile: a.Breakpoint === 'Mobile' }",
    template="""<div class="ds-pc" [class.is-mobile]="mobile"><div class="ds-pc__inner" [class.is-wide]="wide"></div></div>""",
    stories={'Reading': {}, 'Wide': {'Width': 'Wide'}, 'Mobile': {'Breakpoint': 'Mobile'}}),
  'Page shell': dict(imports=[ICON, ('ButtonComponent', KB)], maps="", props="{ bp: a.Breakpoint }",
    template="""<div class="ds-sh" [attr.data-bp]="bp" role="region" aria-label="Page shell">
      <header class="ds-sh__head"><ds-icon *ngIf="bp !== 'Desktop'" class="ds-sh__menu" name="menu" size="md" /><span class="ds-sh__mark"></span><span class="ds-sh__name">Product name</span><span *ngIf="bp !== 'Mobile'" class="ds-sh__user">Marker 4417</span><ds-icon class="ds-sh__acct" name="user" size="md" /></header>
      <div class="ds-sh__body">
        <nav *ngIf="bp === 'Desktop'" class="ds-sh__side" aria-label="Primary"><span class="ds-sh__group">Assessment</span><a class="ds-sh__item is-current" href="#" aria-current="page" (click)="$event.preventDefault()"><ds-icon name="layout-dashboard" size="md" />Dashboard</a><a class="ds-sh__item" href="#" (click)="$event.preventDefault()"><ds-icon name="file-text" size="md" />Scripts</a><a class="ds-sh__item" href="#" (click)="$event.preventDefault()"><ds-icon name="users" size="md" />Candidates</a><a class="ds-sh__item" href="#" (click)="$event.preventDefault()"><ds-icon name="chart-column" size="md" />Reports</a><a class="ds-sh__item is-disabled" href="#" aria-disabled="true" (click)="$event.preventDefault()"><ds-icon name="settings" size="md" />Settings</a><a class="ds-sh__item ds-sh__item--end" href="#" (click)="$event.preventDefault()"><ds-icon name="circle-help" size="md" />Help</a></nav>
        <main class="ds-sh__main"><h1>Candidates</h1>
          <div *ngIf="bp !== 'Mobile'" class="ds-tb" role="toolbar" aria-label="Candidate actions"><button kendoButton type="button" fillMode="flat" size="small"><ds-icon name="funnel" size="sm" />Filter</button><button kendoButton type="button" fillMode="flat" size="small"><ds-icon name="download" size="sm" />Export</button><span class="ds-tb__spacer"></span><button kendoButton type="button" themeColor="primary" size="small"><ds-icon name="plus" size="sm" />Add candidate</button></div>
          <button *ngIf="bp === 'Mobile'" kendoButton type="button" themeColor="primary" class="ds-sh__cta">Add candidate</button>
          <div class="ds-sh__stats"><div class="ds-stat"><span class="ds-stat__label">Scripts marked</span><span class="ds-stat__value">12,480</span></div><div *ngIf="bp !== 'Mobile'" class="ds-stat"><span class="ds-stat__label">Scripts marked</span><span class="ds-stat__value">12,480</span><span class="ds-stat__trend"><ds-icon name="chevron-up" size="sm" />Up 4.2% on last series</span></div><div *ngIf="bp === 'Desktop'" class="ds-stat"><span class="ds-stat__label">Scripts marked</span><span class="ds-stat__value">12,480</span><span class="ds-stat__trend"><ds-icon name="chevron-up" size="sm" />Up 4.2% on last series</span></div></div>
        </main>
      </div>
    </div>""",
    stories={'Desktop': {}, 'Tablet': {'Breakpoint': 'Tablet'}, 'Mobile': {'Breakpoint': 'Mobile'}}),
  'Mega menu': dict(imports=[ICON], maps="const CATS = [['Overview', 'graduation-cap'], ['Teaching', 'award'], ['Assessment', 'list'], ['Support', 'user'], ['Training', 'users']];",
    props="{ layout: a.Layout, narrow: a.Layout === 'Narrow', wide: a.Layout === 'Wide', title: a['Menu title'], cat: a['Category title'], l1: a['Show list 1'], l2: a['Show list 2'], l3: a['Show list 3'], top: a['Show top resources'], sw: a['Show programme switcher'], cats: CATS }",
    template="""<div class="ds-mgw" [attr.data-layout]="layout"><div class="ds-mg" [attr.data-layout]="layout" role="navigation" aria-label="Mega menu">
      <div *ngIf="narrow" class="ds-mg__head"><span class="ds-mg__title">{{ title }}</span><button type="button" class="ds-mg__x" aria-label="Close menu"><ds-icon name="x" size="md" /></button></div>
      <div class="ds-mg__panels">
        <div class="ds-mg__side">
          <ul class="ds-mg__cats"><li *ngFor="let c of cats; let i = index"><a href="#" class="ds-mg__cat" [class.is-current]="i === 0 && !narrow" (click)="$event.preventDefault()"><ds-icon [name]="c[1]" size="md" /><span>{{ i === 0 ? cat : c[0] }}</span><ds-icon name="chevron-right" size="md" /></a></li></ul>
        </div>
        <div *ngIf="!narrow" class="ds-mg__links">
          <div *ngIf="l1" class="ds-mg__col"><a class="ds-mg__h" href="#" (click)="$event.preventDefault()">Introduction</a><a class="ds-mg__h" href="#" (click)="$event.preventDefault()">Planning</a><a class="ds-mg__h" href="#" (click)="$event.preventDefault()">Core ideas</a><a class="ds-mg__h" href="#" (click)="$event.preventDefault()">Wellbeing</a></div>
          <div *ngIf="l2" class="ds-mg__col"><div class="ds-mg__group"><h3 class="ds-mg__h">Programme guidance</h3><a *ngFor="let r of ['Approaches', 'Inquiry', 'Contexts', 'Concepts', 'Community', 'Barriers', 'Collaboration', 'Assessment']" class="ds-mg__row" href="#" (click)="$event.preventDefault()">{{ r }}</a></div></div>
          <div *ngIf="l3" class="ds-mg__col"><div class="ds-mg__group"><h3 class="ds-mg__h">Policies</h3><a *ngFor="let r of ['Integrity', 'Access', 'Assessment', 'Inclusion', 'Language']" class="ds-mg__row" href="#" (click)="$event.preventDefault()">{{ r }}</a></div></div>
        </div>
        <nav *ngIf="top" class="ds-mg__res" aria-label="Top resources"><div class="ds-mg__rt"><ds-icon name="award" size="lg" /><span>Top resources</span></div><a class="ds-mg__row" href="#" (click)="$event.preventDefault()">Getting started guide</a><a class="ds-mg__row" href="#" (click)="$event.preventDefault()">Glossary of terms</a><a class="ds-mg__row" href="#" (click)="$event.preventDefault()">Programme overview</a></nav>
      </div>
      <div *ngIf="sw" class="ds-mg__switch"><span class="ds-mg__swl">Switch programme</span><a class="ds-mg__sw" href="#" (click)="$event.preventDefault()">Primary Years Programme</a><a class="ds-mg__sw" href="#" (click)="$event.preventDefault()">Diploma Programme</a><a class="ds-mg__sw" href="#" (click)="$event.preventDefault()">Career-related Programme</a></div>
    </div></div>""",
    stories={'Wide': {}, 'Medium': {'Layout': 'Medium'}, 'Narrow': {'Layout': 'Narrow'}}),
  'Breadcrumb': dict(imports=[ICON], maps="", outputs=[('showMore', 'void', 'Collapsed: the ellipsis button was pressed; reveal the hidden levels.')], props="{ mids: a.Levels === 'Collapsed' ? ['…', 'Section'] : Array.from({ length: +a.Levels - 1 }, () => 'Section'), cur: a['Current page'] }",
    template='<nav class="ds-bc" aria-label="Breadcrumb"><ol><li><a href="#" aria-label="Home" (click)="$event.preventDefault()"><ds-icon name="home" size="lg" /></a></li><li *ngFor="let m of mids" class="ds-bc__item"><ds-icon name="chevron-right" size="lg" /><button *ngIf="m === \'…\'; else lnk" type="button" class="ds-bc__more" aria-label="Show more levels" (click)="showMore.emit()">…</button><ng-template #lnk><a href="#" (click)="$event.preventDefault()">{{ m }}</a></ng-template></li><li class="ds-bc__item"><ds-icon name="chevron-right" size="lg" /><span aria-current="page">{{ cur }}</span></li></ol></nav>',
    stories={'ThreeLevels': {'Levels': '3'}, 'FourLevels': {'Levels': '4'}, 'Collapsed': {'Levels': 'Collapsed'}}),
  'Badge': dict(imports=[], skip=['Leading icon', 'Trailing icon'],
    maps="const TONE: Record<string, string> = { Neutral: 'neutral', Info: 'info', Success: 'success', Warning: 'warning', Error: 'error', PYP: 'pyp', MYP: 'myp', DP: 'dp', CP: 'cp' };\nconst TEXT: Record<string, string> = { Neutral: 'Draft', Info: 'In review', Success: 'Marked', Warning: 'Moderation due', Error: 'Overdue', PYP: 'PYP', MYP: 'MYP', DP: 'DP', CP: 'CP' };",
    props="{ tone: TONE[a.Variant], label: TEXT[a.Variant] }",
    template='<span class="ds-badge" [attr.data-tone]="tone">{{ label }}</span>',
    stories={'Neutral': {}, 'Info': {'Variant': 'Info'}, 'Success': {'Variant': 'Success'}, 'Warning': {'Variant': 'Warning'}, 'Error': {'Variant': 'Error'}}),
  'Pagination': dict(imports=[('ButtonComponent', KB), ICON], skip=['Page link titles', 'Show page size'],
    maps="const ITEMS: Record<string, any[]> = { Start: [1, 2, 3, '…', 12], Middle: [1, '…', 4, 5, 6, '…', 12], End: [1, '…', 10, 11, 12] };\nconst CURRENT: Record<string, number> = { Start: 1, Middle: 5, End: 12 };",
    props="{ kind: a.Variant, summary: a.Summary, items: ITEMS[a.Position], current: CURRENT[a.Position], atStart: a.Position === 'Start', atEnd: a.Position === 'End' }",
    template='<nav aria-label="Pagination" class="ds-pagination" [class.ds-pagination--document]="kind === \'Document\'"><ng-container *ngIf="kind !== \'Document\'"><p class="ds-pagination__summary">{{ summary }}</p><button kendoButton type="button" class="ds-page-nav" size="small" fillMode="outline" aria-label="Previous page" [disabled]="atStart"><ds-icon name="chevron-left" size="sm" /></button><ng-container *ngIf="kind === \'Pages\'"><ng-container *ngFor="let p of items"><span *ngIf="p === \'…\'" class="ds-page-ellipsis" aria-hidden="true">…</span><button *ngIf="p !== \'…\'" type="button" class="ds-page-item" [attr.aria-current]="p === current ? \'page\' : null" [attr.aria-label]="\'Page \' + p">{{ p }}</button></ng-container></ng-container><button kendoButton type="button" class="ds-page-nav" size="small" fillMode="outline" aria-label="Next page" [disabled]="atEnd"><ds-icon name="chevron-right" size="sm" /></button></ng-container><ng-container *ngIf="kind === \'Document\'"><a *ngIf="!atStart" href="#" class="ds-page-link" rel="prev" (click)="$event.preventDefault()"><span class="ds-page-link__dir"><ds-icon name="chevron-left" size="lg" /><span>Previous</span></span><span class="ds-page-link__title">Section 2: Planning your answer</span></a><a *ngIf="!atEnd" href="#" class="ds-page-link ds-page-link--next" rel="next" (click)="$event.preventDefault()"><span class="ds-page-link__dir"><span>Next</span><ds-icon name="chevron-right" size="lg" /></span><span class="ds-page-link__title">Section 4: Checking your work</span></a></ng-container></nav>',
    stories={'Compact': {'Variant': 'Compact', 'Position': 'Start'}, 'CompactMiddle': {'Variant': 'Compact', 'Position': 'Middle'}, 'CompactEnd': {'Variant': 'Compact', 'Position': 'End'}, 'PagesStart': {'Variant': 'Pages', 'Position': 'Start'}, 'Pages': {'Variant': 'Pages', 'Position': 'Middle'}, 'PagesEnd': {'Variant': 'Pages', 'Position': 'End'}, 'Document': {'Variant': 'Document', 'Position': 'Middle'}, 'DocumentStart': {'Variant': 'Document', 'Position': 'Start'}, 'DocumentEnd': {'Variant': 'Document', 'Position': 'End'}}),
  'Tab': dict(imports=[], skip=['Has menu'], drop={'State': ['Default', 'Disabled']},
    maps="", props="{ label: a.Label, sel: a.Selected === 'On' }",
    template='<div class="k-tabstrip ds-tab1" [class.is-active]="sel"><ul class="k-tabstrip-items k-reset" role="tablist"><li class="k-item k-tabstrip-item" role="tab" [class.k-active]="sel" [attr.aria-selected]="sel"><span class="k-link">{{ label }}</span></li></ul></div>',
    stories={'FirstSelected': {'Selected': 'On'}, 'SecondSelected': {'Selected': 'Off'}}),
  'Accordion': dict(imports=[ICON], skip=['Show action'],
    maps="const TONE: Record<string, string> = { Default: 'var(--color-bg-default)', Muted: 'var(--color-bg-muted)', Warm: 'var(--color-bg-warm)' };",
    props="{ title: a.Title, subtitle: a['Show subtitle'] ? a.Subtitle : '', body: a.Body, expanded: a.Open === 'On', bg: TONE[a.Tone] }",
    template="""<details class="ds-acc" [attr.open]="expanded ? '' : null" [style.background]="bg"><summary><span class="ds-acc__text"><span class="ds-acc__title">{{ title }}</span><span *ngIf="subtitle" class="ds-acc__sub">{{ subtitle }}</span></span><ds-icon name="chevron-down" size="lg" /></summary><p class="ds-acc__body">{{ body }}</p></details>""",
    stories={'Closed': {}, 'Open': {'Open': 'On'}, 'Muted': {'Open': 'On', 'Tone': 'Muted'}, 'Warm': {'Open': 'On', 'Tone': 'Warm'}}),
  'Dialog': dict(imports=[ICON, ('ButtonComponent', KB)], maps="",
    props="{ destructive: a.Type === 'Destructive', title: a.Type === 'Destructive' ? 'Delete this response?' : 'Submit your marks?', body: a.Type === 'Destructive' ? 'This permanently removes the candidate response and its marks. This cannot be undone.' : 'Marks cannot be changed after you submit. Check each question before you continue.', action: a.Type === 'Destructive' ? 'Delete' : 'Submit' }",
    template='<div class="ds-dlg" role="dialog" aria-modal="false" aria-labelledby="ds-dlg-t"><h2 class="ds-dlg__title" id="ds-dlg-t">{{ title }}</h2><button type="button" class="ds-dlg__close" aria-label="Close"><ds-icon name="x" size="md" /></button><p class="ds-dlg__body">{{ body }}</p><div class="ds-dlg__actions"><button kendoButton type="button" fillMode="outline">Cancel</button><button kendoButton type="button" [themeColor]="destructive ? \'error\' : \'primary\'">{{ action }}</button></div></div>',
    stories={'Default': {}, 'Destructive': {'Type': 'Destructive'}}),
  'Modal': dict(imports=[ICON, ('ButtonComponent', KB)], maps="const WIDTH: Record<string, number> = { SM: 400, MD: 560, LG: 720, Sheet: 375 };",
    props="{ title: a.Title, body: 'Changes apply to every course you are enrolled on. You can change them again at any time.', footer: a['Show footer'], width: WIDTH[a.Size], sheet: a.Size === 'Sheet' }",
    template='<div class="ds-mdl" role="dialog" aria-modal="false" aria-labelledby="ds-mdl-t" [class.is-sheet]="sheet" [style.width.px]="width"><h2 class="ds-mdl__title" id="ds-mdl-t">{{ title }}</h2><button type="button" class="ds-mdl__close" aria-label="Close"><ds-icon name="x" size="md" /></button><p class="ds-mdl__body">{{ body }}</p><div *ngIf="footer" class="ds-mdl__footer"><ng-container *ngIf="!sheet"><button kendoButton type="button" fillMode="outline">Cancel</button><button kendoButton type="button" themeColor="primary">Save changes</button></ng-container><ng-container *ngIf="sheet"><button kendoButton type="button" themeColor="primary">Save changes</button><button kendoButton type="button" fillMode="outline">Cancel</button></ng-container></div></div>',
    stories={'MD': {'Size': 'MD'}, 'SM': {'Size': 'SM'}, 'LG': {'Size': 'LG'}, 'Sheet': {'Size': 'Sheet'}, 'NoFooter': {'Size': 'SM', 'Show footer': False}}),
})
