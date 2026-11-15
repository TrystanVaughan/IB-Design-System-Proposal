// Optional: build platform outputs with Style Dictionary v4 instead of (or as well as) scripts/build.py.
// Tested with style-dictionary@4.2.0. Run: node style-dictionary.config.mjs
import StyleDictionary from 'style-dictionary';

for (const theme of ['light', 'dark']) {
  const sd = new StyleDictionary({
    source: ['tokens/primitives.json', `tokens/semantic.${theme}.json`],
    platforms: {
      css: {
        transformGroup: 'css',
        buildPath: 'build/',
        files: [{
          destination: `${theme}.css`,
          format: 'css/variables',
          options: {
            outputReferences: true,
            selector: theme === 'light' ? ':root, [data-theme="light"]' : '[data-theme="dark"]',
          },
        }],
      },
    },
  });
  await sd.buildAllPlatforms();
}
