import type { Meta, StoryObj } from '@storybook/angular';
import { IaPage } from '../app/ia/ia-page';
import { IA_PAGES } from '../app/ia/pages';

const meta: Meta<IaPage> = {
  title: 'Pages/IA pages',
  component: IaPage,
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Pages assembled from IA files (ia/pages/*.json): only component names, Figma properties and layout. Validated against dist/system.json by scripts/validate_ia.py.' } } },
};
export default meta;
type Story = StoryObj<IaPage>;

export const ResourceLibrary: Story = { name: 'Resource library', args: { page: IA_PAGES['resource-library'] } };
