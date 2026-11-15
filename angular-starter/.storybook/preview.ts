import { applicationConfig, type Preview } from '@storybook/angular';
import { provideAnimations } from '@angular/platform-browser/animations';
import '@angular/localize/init';

const preview: Preview = {
  // One switch for Light and Dark, the same data-theme the system uses.
  globalTypes: {
    theme: { description: 'Theme', toolbar: { title: 'Theme', items: ['light', 'dark'], dynamicTitle: true } },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    applicationConfig({ providers: [provideAnimations()] }), // Kendo popups and panels inject AnimationBuilder, as in the app
    (story, ctx) => {
      document.documentElement.setAttribute('data-theme', ctx.globals['theme']);
      return story();
    },
  ],
  parameters: { a11y: { test: 'error' } },
};
export default preview;
