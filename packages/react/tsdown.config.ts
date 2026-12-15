import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: {
    index: './src/index.ts',
    'responsive-image': './src/responsive-image.tsx',
    'responsive-image.css': './src/responsive-image.css',
  },
  platform: 'neutral',
  dts: true,
  css: {
    inject: true,
    splitting: true,
  },
});
