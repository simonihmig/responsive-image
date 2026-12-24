import { resolveConfig } from 'vite';
import { describe, expect, test } from 'vitest';

import { responsiveImage } from '../src';

describe('config', () => {
  test('pre-bundles @responsive-image/core', async () => {
    const config = await resolveConfig(
      {
        configFile: false,
        logLevel: 'silent',
        optimizeDeps: {
          include: ['existing-dep'],
        },
        plugins: [responsiveImage()],
      },
      'serve',
    );

    expect(config.optimizeDeps.include).toEqual(
      expect.arrayContaining(['existing-dep', '@responsive-image/core']),
    );
  });
});
