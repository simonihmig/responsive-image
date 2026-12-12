import { describe, expect, test } from 'vitest';

import { generateLqipClassName, getAspectRatio } from '../src';

import type { Metadata } from 'sharp';

describe('getAspectRatio', () => {
  test('preserves the exact image ratio', () => {
    // 2 decimal places made a 1084px wide image reserve 638px of height,
    // while the decoded 918x539 image is only 636.45px high. That 1.5px
    // difference shifts everything below the image after it loads.
    expect(getAspectRatio({ width: 918, height: 539 } as Metadata)).toBe(
      918 / 539,
    );
  });
});

describe('generateLqipClassName', () => {
  test('it generates unique class names', () => {
    expect(generateLqipClassName('foo')).toBe('ri-dyn-acbd18db');
    expect(generateLqipClassName('bar')).toBe('ri-dyn-37b51d19');
    expect(generateLqipClassName('baz')).toBe('ri-dyn-73feffa4');

    expect(generateLqipClassName('foo')).toBe('ri-dyn-acbd18db');
    expect(generateLqipClassName('bar')).toBe('ri-dyn-37b51d19');
    expect(generateLqipClassName('baz')).toBe('ri-dyn-73feffa4');
  });
});
