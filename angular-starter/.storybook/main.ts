import type { StorybookConfig } from '@storybook/angular';
import webpack from 'webpack';

const config: StorybookConfig = {
  stories: ['../src/stories/**/*.stories.ts'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-designs'],
  framework: { name: '@storybook/angular', options: {} },
  // Angular 22 reads the ngServerMode flag at bootstrap; the webpack builder does not define it.
  webpackFinal: async (cfg) => {
    cfg.plugins = [...(cfg.plugins ?? []), new webpack.DefinePlugin({ ngServerMode: false })];
    return cfg;
  },
};
export default config;
