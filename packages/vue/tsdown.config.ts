import { defineConfig } from 'tsdown';
import vue from 'unplugin-vue/rolldown';

export default defineConfig({
  plugins: [vue({ isProduction: true })],
  entry: ['./src/index.ts'],
  tsconfig: './tsconfig.publish.json',
  platform: 'neutral',
  exports: {
    packageJson: false,
  },
  dts: true,
  css: {
    inject: true,
    splitting: true,
  },
});
