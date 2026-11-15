import type { Preview } from '@storybook/angular';
import '@angular/localize/init';

const preview: Preview = {
  // One switch for Light and Dark, the same data-theme the system uses.
  globalTypes: {
    theme: { description: 'Theme', toolbar: { title: 'Theme', items: ['light', 'dark'], dynamicTitle: true } },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (story, ctx) => {
      document.documentElement.setAttribute('data-theme', ctx.globals['theme']);
      return story();
    },
  ],
  parameters: { a11y: { test: 'error' } },
};
export default preview;
