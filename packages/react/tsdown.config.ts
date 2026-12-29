import { defineConfig } from 'tsdown';

export default defineConfig([
  // With just a single config, rolldown would emit dist/index.js having the CSS import
  // and a re-export from ./responsive-image.js. Importing that in a consuming app seems
  // to rewrite that to a direct import of ./responsive-image.js, bypassing the CSS import.
  // Declaring responsive-image.css as a sideEffect does not help either.
  // We only have this special setup in the react package, see https://responsive-image.dev/frameworks/react#separate-stylesheet-and-javascript-imports
  {
    entry: {
      index: './src/index.ts',
    },
    platform: 'neutral',
    dts: true,
    css: {
      inject: true,
      splitting: true,
    },
  },
  {
    entry: {
      'responsive-image': './src/responsive-image.tsx',
      'responsive-image.css': './src/responsive-image.css',
    },
    platform: 'neutral',
    dts: true,
    css: {
      splitting: true,
    },
  },
]);
