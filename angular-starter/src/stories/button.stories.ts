import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { ButtonComponent } from '@progress/kendo-angular-buttons';

// Generated from dist/system.json (Button, figma_node 78:365). Figma Variant, Size and Label
// map to Kendo inputs; the table below is the whole mapping.
const VARIANT = {
  Primary: { themeColor: 'primary', fillMode: 'solid' },
  Secondary: { themeColor: 'base', fillMode: 'outline' },
  Tertiary: { themeColor: 'base', fillMode: 'flat' },
  Destructive: { themeColor: 'error', fillMode: 'solid' },
} as const;
const SIZE = { SM: 'small', MD: 'medium', LG: 'large' } as const;

interface Args { variant: keyof typeof VARIANT; size: keyof typeof SIZE; label: string; disabled: boolean }

const meta: Meta<Args> = {
  title: 'Actions/Button',
  component: ButtonComponent,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [ButtonComponent] })],
  parameters: {
    design: { type: 'figma', url: 'https://www.figma.com/design/UGZuKne5bQ3y78xC8TP6am/Colour-Tokens-v0.2--Proposal?node-id=78-365' },
    docs: { description: { component: 'Trigger an action. One Primary per surface. Figma node 78:365, Tailwind classes bg-action-primary text-on-primary h-control-md px-inset-md rounded-control, Kendo kendo-button.' } },
  },
  argTypes: {
    variant: { control: 'inline-radio', options: Object.keys(VARIANT) },
    size: { control: 'inline-radio', options: Object.keys(SIZE) },
    label: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: { variant: 'Primary', size: 'MD', label: 'Button', disabled: false },
  render: (a) => ({
    props: { v: VARIANT[a.variant], s: SIZE[a.size], label: a.label, disabled: a.disabled },
    template: `<button kendoButton type="button" [themeColor]="v.themeColor" [fillMode]="v.fillMode" [size]="s" [disabled]="disabled">{{ label }}</button>`,
  }),
};
export default meta;
type Story = StoryObj<Args>;

export const Primary: Story = {};
export const Secondary: Story = { args: { variant: 'Secondary' } };
export const Tertiary: Story = { args: { variant: 'Tertiary' } };
export const Destructive: Story = { args: { variant: 'Destructive' } };
export const Disabled: Story = { args: { disabled: true } };
