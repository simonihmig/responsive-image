import { ember } from '@nullvoxpopuli/ember-rolldown';
import { defineConfig } from 'tsdown';

export default defineConfig({
  plugins: [ember()],
  entry: ['./src/index.ts'],
  platform: 'neutral',
  exports: {
    packageJson: false,
    customExports: {
      './addon-main.js': './addon-main.cjs',
    },
  },
  dts: true,
  css: {
    inject: true,
    splitting: true,
  },
});
