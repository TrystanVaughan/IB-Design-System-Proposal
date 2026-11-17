#!/usr/bin/env python3
"""Generate Storybook stories from dist/system.json.

Controls come from each component's Figma properties (VARIANT, BOOLEAN, TEXT); the Figma node
becomes the story's design link; purpose and a11y become the docs text. Only the Kendo template
and the Figma-to-Kendo value maps are written by hand (REGISTRY below).
Run after build.py:  python3 scripts/build_stories.py
"""
import json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'angular-starter', 'src', 'stories')
FIGMA = 'https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/Colour-Tokens-v0.2--Proposal?node-id='
INTERACTION = {'Hover', 'Pressed', 'Focus', 'Open'}  # shown in Figma, driven by the pointer or keyboard, not by a control

FIELD = '''<div class="ds-field">
      <div class="ds-field__label-row"><label class="ds-field__label" for="f">{{ label }}</label><span *ngIf="showOptional" class="ds-field__optional">(optional)</span></div>
      %CONTROL%
      <p *ngIf="!error" id="d" class="ds-field__help">{{ helpText }}</p>
      <p *ngIf="error" id="d" class="ds-field__error"><ds-icon name="circle-alert" size="sm" />{{ errorMessage }}</p>
    </div>'''

FIELD_BOTH = FIELD.replace('<p *ngIf="!error" id="d" class="ds-field__help">','<p id="d" class="ds-field__help">')  # Figma's Select shows the help text and the error message together

REGISTRY = {
  'Button': dict(imports=[('ButtonComponent', '@progress/kendo-angular-buttons')],
    maps='''const VARIANT: Record<string, any> = { Primary: { themeColor: 'primary', fillMode: 'solid' }, Secondary: { themeColor: 'base', fillMode: 'outline' }, Tertiary: { themeColor: 'base', fillMode: 'flat' }, Destructive: { themeColor: 'error', fillMode: 'solid' } };
const SIZE: Record<string, any> = { SM: 'small', MD: 'medium', LG: 'large' };''',
    props='{ v: VARIANT[a.Variant], s: SIZE[a.Size], label: a.Label, disabled: a.State === \'Disabled\' }',
    template='<button kendoButton type="button" [themeColor]="v.themeColor" [fillMode]="v.fillMode" [size]="s" [disabled]="disabled">{{ label }}</button>',
    stories={'Primary': {}, 'Secondary': {'Variant': 'Secondary'}, 'Tertiary': {'Variant': 'Tertiary'}, 'Destructive': {'Variant': 'Destructive'}, 'Disabled': {'State': 'Disabled'}}, skip=['Leading icon', 'Trailing icon'], defaults={'Size': 'MD'}),
  'Icon button': dict(imports=[('ButtonComponent', '@progress/kendo-angular-buttons'), ('IconComponent', '../app/icon')],
    maps='''const VARIANT: Record<string, any> = { Primary: { themeColor: 'primary', fillMode: 'solid' }, Secondary: { themeColor: 'base', fillMode: 'outline' }, Tertiary: { themeColor: 'base', fillMode: 'flat' } };
const SIZE: Record<string, any> = { SM: 'small', MD: 'medium', LG: 'large' };''',
    props='{ v: VARIANT[a.Variant], s: SIZE[a.Size], disabled: a.State === \'Disabled\' }',
    template='<button kendoButton type="button" aria-label="Search" [themeColor]="v.themeColor" [fillMode]="v.fillMode" [size]="s" [disabled]="disabled"><ds-icon name="ellipsis" /></button>',
    stories={'Primary': {}, 'Secondary': {'Variant': 'Secondary'}, 'Tertiary': {'Variant': 'Tertiary'}, 'Disabled': {'State': 'Disabled'}}, defaults={'Size': 'MD'}),
  'Text input': dict(imports=[('TextBoxDirective', '@progress/kendo-angular-inputs'), ('IconComponent', '../app/icon')], skip=['Show leading icon', 'Show trailing icon'],
    maps="", props="{ label: a.Label, helpText: a['Help text'], errorMessage: a['Error message'], showOptional: a['Show optional'], placeholder: a.Placeholder, value: a.Value === 'Filled' ? a['Entered text'] : '', disabled: a.State === 'Disabled', readonly: a.State === 'Read-only', error: a.State === 'Error' }",
    template=FIELD.replace('%CONTROL%', '<input kendoTextBox id="f" aria-describedby="d" [placeholder]="placeholder" [value]="value" [disabled]="disabled" [readonly]="readonly" [attr.aria-invalid]="error ? true : null" />'),
    stories={'Default': {}, 'Filled': {'Value': 'Filled'}, 'Error': {'State': 'Error', 'Value': 'Filled'}, 'Disabled': {'State': 'Disabled'}, 'ReadOnly': {'State': 'Read-only', 'Value': 'Filled'}}),
  'Textarea': dict(imports=[('TextAreaDirective', '@progress/kendo-angular-inputs'), ('IconComponent', '../app/icon')],
    maps="", props="{ label: a.Label, helpText: a['Help text'], errorMessage: a['Error message'], showOptional: a['Show optional'], placeholder: a.Placeholder, value: a.Value === 'Filled' ? a['Entered text'] : '', disabled: a.State === 'Disabled', readonly: a.State === 'Read-only', error: a.State === 'Error' }",
    template=FIELD.replace('%CONTROL%', '<textarea kendoTextArea id="f" rows="3" aria-describedby="d" [placeholder]="placeholder" [value]="value" [disabled]="disabled" [readonly]="readonly" [attr.aria-invalid]="error ? true : null"></textarea>'),
    stories={'Default': {}, 'Filled': {'Value': 'Filled'}, 'Error': {'State': 'Error', 'Value': 'Filled'}, 'Disabled': {'State': 'Disabled'}}),
  'Mark entry': dict(imports=[('TextBoxDirective', '@progress/kendo-angular-inputs'), ('IconComponent', '../app/icon')],
    maps="", props="{ label: a.Label, helpText: a['Help text'], errorMessage: a['Error message'], showOptional: a['Show optional'], maxMarks: a['Max marks'], value: a.Value === 'Filled' ? a.Mark : '', disabled: a.State === 'Disabled', error: a.State === 'Error' }",
    template=FIELD.replace('%CONTROL%', '<div class="ds-mark"><input kendoTextBox class="ds-mark__input" id="f" inputmode="numeric" autocomplete="off" aria-describedby="d" placeholder="–" [value]="value" [disabled]="disabled" [attr.aria-invalid]="error ? true : null" /><span class="ds-mark__out">out of {{ maxMarks }}</span></div>'),
    stories={'Default': {}, 'Filled': {'Value': 'Filled'}, 'Error': {'State': 'Error', 'Value': 'Filled'}, 'Disabled': {'State': 'Disabled'}}),
  'Checkbox': dict(imports=[('CheckBoxDirective', '@progress/kendo-angular-inputs')],
    maps="", props="{ label: a.Label, checked: a.Checked === 'On', indeterminate: a.Checked === 'Mixed', disabled: a.State === 'Disabled', error: a.State === 'Error' }",
    template='<div class="ds-choice-row"><input kendoCheckBox type="checkbox" id="f" [checked]="checked" [indeterminate]="indeterminate" [disabled]="disabled" [attr.aria-invalid]="error ? true : null" /><label for="f" class="ds-choice-label">{{ label }}</label></div>',
    stories={'Off': {}, 'On': {'Checked': 'On'}, 'Mixed': {'Checked': 'Mixed'}, 'Disabled': {'State': 'Disabled'}, 'Error': {'State': 'Error'}}),
  'Radio': dict(imports=[('RadioButtonDirective', '@progress/kendo-angular-inputs')],
    maps="", props="{ label: a.Label, checked: a.Selected === 'On', disabled: a.State === 'Disabled', error: a.State === 'Error' }",
    template='<div class="ds-choice-row"><input kendoRadioButton type="radio" name="r" id="f" [checked]="checked" [disabled]="disabled" [attr.aria-invalid]="error ? true : null" /><label for="f" class="ds-choice-label">{{ label }}</label></div>',
    stories={'Off': {}, 'On': {'Selected': 'On'}, 'Disabled': {'State': 'Disabled'}, 'Error': {'State': 'Error'}}),
  'Switch': dict(imports=[('SwitchComponent', '@progress/kendo-angular-inputs')],
    maps="", props="{ label: a.Label, on: a.On === 'On', disabled: a.State === 'Disabled' }",
    template='<div class="ds-choice-row"><kendo-switch [attr.aria-label]="label" [checked]="on" [disabled]="disabled" /><span class="ds-choice-label">{{ label }}</span></div>',
    stories={'Off': {}, 'On': {'On': 'On'}, 'Disabled': {'State': 'Disabled'}}),
  'Badge': dict(imports=[('ChipComponent', '@progress/kendo-angular-buttons')], skip=['Leading icon', 'Trailing icon'],
    maps="const TONE: Record<string, any> = { Neutral: 'base', Info: 'info', Success: 'success', Warning: 'warning', Error: 'error', PYP: 'primary', MYP: 'primary', DP: 'primary', CP: 'primary' };",
    props="{ tone: TONE[a.Variant], label: a.Variant }",
    template='<kendo-chip [label]="label" [themeColor]="tone" fillMode="solid" size="small" />',
    stories={'Neutral': {}, 'Info': {'Variant': 'Info'}, 'Success': {'Variant': 'Success'}, 'Warning': {'Variant': 'Warning'}, 'Error': {'Variant': 'Error'}}),
  'Progress': dict(imports=[],
    maps="", props="{ label: a.Label, value: +a.Value, showValue: a['Show value'], ok: a.Status === 'Success' }",
    template='<div class="ds-progress" role="progressbar" [attr.aria-valuenow]="value" aria-valuemin="0" aria-valuemax="100" aria-labelledby="pl"><div class="ds-progress__head"><span id="pl">{{ label }}</span><span *ngIf="showValue" class="ds-progress__value">{{ value }}%</span></div><div class="ds-progress__track"><div class="ds-progress__fill" [class.is-ok]="ok" [style.width.%]="value"></div></div></div>',
    stories={'Half': {'Value': '50'}, 'Complete': {'Value': '100', 'Status': 'Success'}, 'Empty': {'Value': '0'}}),
  'Skeleton': dict(imports=[],
    maps="", props="{ shape: a.Shape }",
    template='<div class="ds-skel" [class.ds-skel--line]="shape === \'Line\'" [class.ds-skel--block]="shape === \'Block\'" [class.ds-skel--card]="shape === \'Card\'" aria-hidden="true"><span *ngIf="shape === \'Card\'" class="ds-skel__title"></span><span *ngIf="shape === \'Card\'" class="ds-skel__line"></span></div>',
    stories={'Line': {}, 'Block': {'Shape': 'Block'}, 'Card': {'Shape': 'Card'}}),
  'Card': dict(imports=[('CardComponent', '@progress/kendo-angular-layout'), ('CardBodyComponent', '@progress/kendo-angular-layout')],
    maps="",
    props="{ eyebrow: a.Eyebrow, title: a.Title, body: a.Body, raised: a.Variant === 'Raised', selected: a.Variant === 'Selected' }",
    template='<kendo-card class="ds-card" [class.ds-card--raised]="raised" [class.ds-card--selected]="selected"><p class="ds-card__eyebrow">{{ eyebrow }}</p><h3 class="ds-card__title">{{ title }}</h3><p class="ds-card__body">{{ body }}</p></kendo-card>',
    stories={'Outlined': {}, 'Raised': {'Variant': 'Raised'}, 'Selected': {'Variant': 'Selected'}}),
  'Accordion': dict(imports=[('ExpansionPanelComponent', '@progress/kendo-angular-layout')], skip=['Show action'],
    maps="const TONE: Record<string, string> = { Default: 'var(--color-bg-default)', Muted: 'var(--color-bg-muted)', Warm: 'var(--color-bg-warm)' };",
    props="{ title: a.Title, subtitle: a['Show subtitle'] ? a.Subtitle : '', body: a.Body, expanded: a.Open === 'On', bg: TONE[a.Tone] }",
    template='<kendo-expansionpanel style="width:25rem" [title]="title" [subtitle]="subtitle" [expanded]="expanded" [style.background]="bg"><p style="margin:0;color:var(--color-text-default)">{{ body }}</p></kendo-expansionpanel>',
    stories={'Closed': {}, 'Open': {'Open': 'On'}, 'Muted': {'Open': 'On', 'Tone': 'Muted'}, 'Warm': {'Open': 'On', 'Tone': 'Warm'}}),
  'Breadcrumb': dict(imports=[('BreadCrumbComponent', '@progress/kendo-angular-navigation')],
    maps="const ALL = ['Home', 'Programmes', 'Primary Years', 'Planning', 'Unit plans', 'Current page'];",
    props="{ items: (a.Levels === 'Collapsed' ? ALL : ALL.slice(0, +a.Levels - 1).concat([a['Current page']])).map((t: string) => ({ text: t, title: t })), width: a.Levels === 'Collapsed' ? '20rem' : 'auto' }",
    template='<kendo-breadcrumb [items]="items" [style.width]="width" collapseMode="auto" />',
    stories={'ThreeLevels': {'Levels': '3'}, 'FourLevels': {'Levels': '4'}, 'Collapsed': {'Levels': 'Collapsed'}}),
  'Select': dict(imports=[('DropDownListComponent', '@progress/kendo-angular-dropdowns'), ('IconComponent', '../app/icon')], skip=['Show label', 'Show help text'], drop={'State': ['Read-only']},
    maps="const ITEMS = ['Option one', 'Option two', 'Option three'];",
    props="{ label: a.Label, helpText: a['Help text'], errorMessage: a['Error message'], showOptional: a['Show optional'], items: ITEMS, value: a.Value === 'Filled' ? 'Option one' : null, empty: a.Value !== 'Filled', disabled: a.State === 'Disabled', error: a.State === 'Error', size: a.Size === 'Small' ? 'small' : 'medium' }",
    template=FIELD_BOTH.replace('%CONTROL%', '<kendo-dropdownlist [data]="items" [value]="value" defaultItem="Choose an option" [valuePrimitive]="true" [disabled]="disabled" [size]="size" [attr.aria-label]="label" [class.k-invalid]="error" [class.is-empty]="empty" aria-describedby="d" />'),
    stories={'Empty': {}, 'Filled': {'Value': 'Filled'}, 'Error': {'State': 'Error'}, 'Disabled': {'State': 'Disabled'}, 'Small': {'Size': 'Small', 'Value': 'Filled'}}),
  'Tab': dict(imports=[('TabStripComponent', '@progress/kendo-angular-layout'), ('TabStripTabComponent', '@progress/kendo-angular-layout'), ('TabContentDirective', '@progress/kendo-angular-layout')], skip=['Has menu'], drop={'State': ['Default', 'Disabled']},
    maps="",
    props="{ label: a.Label, sel: a.Selected === 'On' ? 0 : 1 }",
    template='<kendo-tabstrip style="width:28rem"><kendo-tabstrip-tab [title]="label" [selected]="sel === 0"><ng-template kendoTabContent><p style="margin:0">Content for the first tab.</p></ng-template></kendo-tabstrip-tab><kendo-tabstrip-tab title="Resources" [selected]="sel === 1"><ng-template kendoTabContent><p style="margin:0">Content for the second tab.</p></ng-template></kendo-tabstrip-tab><kendo-tabstrip-tab title="History"><ng-template kendoTabContent><p style="margin:0">Content for the third tab.</p></ng-template></kendo-tabstrip-tab></kendo-tabstrip>',
    stories={'FirstSelected': {'Selected': 'On'}, 'SecondSelected': {'Selected': 'Off'}}),
  'Pagination': dict(imports=[('ButtonComponent', '@progress/kendo-angular-buttons'), ('IconComponent', '../app/icon')], skip=['Page link titles', 'Show page size'],
    maps="""const ITEMS: Record<string, any[]> = { Start: [1, 2, 3, '…', 12], Middle: [1, '…', 4, 5, 6, '…', 12], End: [1, '…', 10, 11, 12] };
const CURRENT: Record<string, number> = { Start: 1, Middle: 5, End: 12 };""",
    props="{ kind: a.Variant, summary: a.Summary, items: ITEMS[a.Position], current: CURRENT[a.Position], atStart: a.Position === 'Start', atEnd: a.Position === 'End' }",
    template="""<nav aria-label="Pagination" class="ds-pagination" [class.ds-pagination--document]="kind === 'Document'">
      <ng-container *ngIf="kind !== 'Document'">
        <p class="ds-pagination__summary">{{ summary }}</p>
        <button kendoButton type="button" class="ds-page-nav" size="small" fillMode="outline" aria-label="Previous page" [disabled]="atStart"><ds-icon name="chevron-left" size="sm" /></button>
        <ng-container *ngIf="kind === 'Pages'">
          <ng-container *ngFor="let p of items">
            <span *ngIf="p === '…'" class="ds-page-ellipsis" aria-hidden="true">…</span>
            <button *ngIf="p !== '…'" type="button" class="ds-page-item" [attr.aria-current]="p === current ? 'page' : null" [attr.aria-label]="'Page ' + p">{{ p }}</button>
          </ng-container>
        </ng-container>
        <button kendoButton type="button" class="ds-page-nav" size="small" fillMode="outline" aria-label="Next page" [disabled]="atEnd"><ds-icon name="chevron-right" size="sm" /></button>
      </ng-container>
      <ng-container *ngIf="kind === 'Document'">
        <a *ngIf="!atStart" href="#" class="ds-page-link" rel="prev"><span class="ds-page-link__dir"><ds-icon name="chevron-left" />Previous</span><span class="ds-page-link__title">Section 2: Planning your answer</span></a>
        <a *ngIf="!atEnd" href="#" class="ds-page-link ds-page-link--next" rel="next"><span class="ds-page-link__dir">Next<ds-icon name="chevron-right" /></span><span class="ds-page-link__title">Section 4: Checking your work</span></a>
      </ng-container>
    </nav>""",
    stories={'Compact': {'Variant': 'Compact', 'Position': 'Start'}, 'CompactMiddle': {'Variant': 'Compact', 'Position': 'Middle'}, 'CompactEnd': {'Variant': 'Compact', 'Position': 'End'}, 'PagesStart': {'Variant': 'Pages', 'Position': 'Start'}, 'Pages': {'Variant': 'Pages', 'Position': 'Middle'}, 'PagesEnd': {'Variant': 'Pages', 'Position': 'End'}, 'Document': {'Variant': 'Document', 'Position': 'Middle'}, 'DocumentStart': {'Variant': 'Document', 'Position': 'Start'}, 'DocumentEnd': {'Variant': 'Document', 'Position': 'End'}}),
  'Dialog': dict(imports=[('DialogComponent', '@progress/kendo-angular-dialog'), ('DialogActionsComponent', '@progress/kendo-angular-dialog'), ('ButtonComponent', '@progress/kendo-angular-buttons')],
    maps="",
    props="{ tone: a.Type === 'Destructive' ? 'error' : 'primary', title: a.Type === 'Destructive' ? 'Delete these marks?' : 'Submit your marks?', body: a.Type === 'Destructive' ? 'This permanently removes the marks. This cannot be undone.' : 'Marks cannot be changed after you submit them.', action: a.Type === 'Destructive' ? 'Delete' : 'Submit' }",
    template='<kendo-dialog class="ds-dialog" [title]="title" [width]="480"><p style="margin:0">{{ body }}</p><kendo-dialog-actions layout="end"><button kendoButton type="button" fillMode="outline">Cancel</button><button kendoButton type="button" [themeColor]="tone">{{ action }}</button></kendo-dialog-actions></kendo-dialog>',
    stories={'Default': {}, 'Destructive': {'Type': 'Destructive'}}),
  'Modal': dict(imports=[('DialogComponent', '@progress/kendo-angular-dialog'), ('DialogActionsComponent', '@progress/kendo-angular-dialog'), ('ButtonComponent', '@progress/kendo-angular-buttons')],
    maps="const WIDTH: Record<string, number> = { SM: 400, MD: 560, LG: 720, Sheet: 375 };",
    props="{ title: a.Title, body: 'Changes apply to every course you are enrolled on. You can change them again at any time.', footer: a['Show footer'], width: WIDTH[a.Size] }",
    template='<kendo-dialog class="ds-modal" [title]="title" [width]="width"><p style="margin:0">{{ body }}</p><kendo-dialog-actions *ngIf="footer" layout="end"><button kendoButton type="button" fillMode="outline">Cancel</button><button kendoButton type="button" themeColor="primary">Save changes</button></kendo-dialog-actions></kendo-dialog>',
    stories={'MD': {'Size': 'MD'}, 'SM': {'Size': 'SM'}, 'LG': {'Size': 'LG'}, 'Sheet': {'Size': 'Sheet'}, 'NoFooter': {'Show footer': False}}),
  'Alert': dict(imports=[('NotificationComponent', '@progress/kendo-angular-notification'), ('IconComponent', '../app/icon')],
    maps="const STYLE: Record<string, string> = { Info: 'info', Success: 'success', Warning: 'warning', Error: 'error' };\nconst GLYPH: Record<string, string> = { Info: 'info', Success: 'circle-check', Warning: 'triangle-alert', Error: 'circle-alert' };\nconst TITLE: Record<string, string> = { Info: 'Information', Success: 'Success', Warning: 'Check before you continue', Error: 'There is a problem' };",
    props="{ type: { style: STYLE[a.Variant] as any, icon: false }, glyph: GLYPH[a.Variant], title: TITLE[a.Variant], message: a.Message, closable: a.Dismissible, action: a.Action }",
    template='<ng-template #t><div class="ds-alert__row"><ds-icon class="ds-alert__icon" [name]="glyph" size="md" /><div class="ds-alert__text"><strong class="ds-alert__title">{{ title }}</strong><span class="ds-alert__message">{{ message }}</span><a *ngIf="action" href="#" class="ds-alert__action" (click)="$event.preventDefault()">Review the details</a></div><button *ngIf="closable" type="button" class="ds-alert__close" aria-label="Close"><ds-icon name="x" size="sm" /></button></div></ng-template><kendo-notification [templateRef]="t" [type]="type" [closable]="false" [hideAfter]="0" [notificationRole]="type.style === \'error\' ? \'alert\' : \'status\'" notificationLabel="Notification" />',
    stories={'Info': {'Variant': 'Info'}, 'Success': {'Variant': 'Success'}, 'Warning': {'Variant': 'Warning'}, 'Error': {'Variant': 'Error'}, 'WithAction': {'Action': True}}),
}

from stories_extra import EXTRA
REGISTRY.update(EXTRA)
import stories_icons; stories_icons.apply(REGISTRY)

def ident(n): return re.sub(r'[^A-Za-z0-9]', '', n.title())
def js(v): return json.dumps(v)

def render(c, spec):
    import build_components as bc   # imported late: it imports REGISTRY from this module
    ins = bc.inputs_for(c, spec); fig2in = {f: n for f, n, _, _ in ins}
    arg_types, args = [], []
    for fig, nm, ty, d in ins:
        p = c['props'][fig]
        if p['type'] == 'VARIANT':
            opts = [o.strip('"') for o in ty.split(' | ')]
            arg_types.append(f"{nm}: {{ control: 'inline-radio', options: {js(opts)} }}")
        elif p['type'] == 'BOOLEAN': arg_types.append(f"{nm}: {{ control: 'boolean' }}")
        else: arg_types.append(f"{nm}: {{ control: 'text' }}")
        args.append(f"{nm}: {d}")
    cls = 'Ds' + bc.pascal(c['name']); fn = bc.kebab(c['name'])
    desc = (c['purpose'] + ' Accessibility: ' + c['a11y']).replace('`', "'")
    def conv(a): return {fig2in[k]: v for k, v in a.items() if k in fig2in}
    stories = ''.join(f"export const {ident(n)}: Story = {{ name: {js(n)}, args: {js(conv(a))} }};\n" for n, a in spec['stories'].items())
    return f"""// Generated by scripts/build_stories.py from dist/system.json ({c['name']}, figma_node {c['figma_node']}). Do not edit by hand.
// The story renders the generated component src/app/ds/{fn}.ts, the same one the IA renderer uses.
import type {{ Meta, StoryObj }} from '@storybook/angular';
import {{ {cls} }} from '../app/ds/{fn}';

const meta: Meta<{cls}> = {{
  title: '{c['group']}/{c['name']}',
  component: {cls},
  tags: ['autodocs'],
  parameters: {{
    design: {{ type: 'figma', url: '{FIGMA}{c['figma_node'].replace(':', '-')}' }},
    docs: {{ description: {{ component: {js(desc + ' Tailwind: ' + c['tailwind'] + '. Kendo: ' + c['kendo'] + '.')} }} }},
  }},
  argTypes: {{ {', '.join(arg_types)} }},
  args: {{ {', '.join(args)} }},
}};
export default meta;
type Story = StoryObj<{cls}>;

{stories}"""

def main():
    d = json.load(open(os.path.join(ROOT, 'dist', 'system.json')))
    by = {c['name']: c for c in d['components']}
    os.makedirs(OUT, exist_ok=True)
    for f in os.listdir(OUT):
        fp = os.path.join(OUT, f)
        if f.endswith('.stories.ts') and open(fp).readline().startswith('// Generated'): os.remove(fp)   # hand-written stories (ia-pages) stay
    for name, spec in REGISTRY.items():
        c = by[name]
        fn = re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-') + '.stories.ts'
        open(os.path.join(OUT, fn), 'w').write(render(c, spec))
    print(f'wrote {len(REGISTRY)} stories to {OUT}')

if __name__ == '__main__': main()
