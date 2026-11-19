// Hand-written (not generated): the working set of tabs. The visual spec of a single tab is the generated `Tab` story.
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { DsTabPanel, DsTabs } from '../app/tabs';

const meta: Meta<DsTabs> = {
  title: 'Navigation/Tabs',
  component: DsTabs,
  decorators: [moduleMetadata({ imports: [DsTabs, DsTabPanel] })],
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'A set of tabs: one panel shows at a time. Built on the Kendo TabStrip, so Left and Right arrows move between tabs, Home and End jump to the first and last, and each tab is tied to its panel with aria-controls. The generated Tab component is the visual spec of one tab.' } } },
};
export default meta;
type Story = StoryObj<DsTabs>;

const render = (selected: number) => ({
  props: { selected },
  template: `<div style="width:32rem"><ds-tabs label="Resource views" [selected]="selected">
    <ds-tab-panel label="Overview"><p style="margin:16px 0 0">An overview of the resource.</p></ds-tab-panel>
    <ds-tab-panel label="Resources"><p style="margin:16px 0 0">Guides and worksheets for this series.</p></ds-tab-panel>
    <ds-tab-panel label="History"><p style="margin:16px 0 0">Changes to this resource over time.</p></ds-tab-panel>
  </ds-tabs></div>`,
});
export const Default: Story = { render: () => render(0) };
export const SecondSelected: Story = { name: 'SecondSelected', render: () => render(1) };
