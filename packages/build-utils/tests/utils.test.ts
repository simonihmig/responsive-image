import { getHeight, type ImageData } from '@responsive-image/core';
import { describe, expect, test } from 'vitest';

import { generateLqipClassName, getAspectRatio } from '../src';

import type { Metadata } from 'sharp';

function imageData(aspectRatio: number): ImageData {
  return {
    imageTypes: ['avif'],
    aspectRatio,
    imageUrlFor: () => '',
  };
}

describe('getAspectRatio', () => {
  test('preserves the exact image ratio', () => {
    // 2 decimal places made a 1084px wide image reserve 638px of height,
    // while the decoded 918x539 image is only 636.45px high. That 1.5px
    // difference shifts everything below the image after it loads.
    expect(getAspectRatio({ width: 918, height: 539 } as Metadata)).toBe(
      918 / 539,
    );
  });

  test('reserves the decoded box for the 800x685 logo at 384px wide', () => {
    const aspectRatio = getAspectRatio({
      width: 800,
      height: 685,
    } as Metadata)!;

    // Before the fix the ratio was rounded to 1.17, so the 384px wide logo
    // reserved 328px instead of the decoded 329px, shifting the page by 1px.
    expect(getHeight({ width: 384, src: imageData(aspectRatio) })).toBe(329);
  });

  test('keeps the box when rounding already matches the image', () => {
    const aspectRatio = getAspectRatio({
      width: 800,
      height: 683,
    } as Metadata)!;

    expect(getHeight({ width: 384, src: imageData(aspectRatio) })).toBe(328);
  });

  test('rounds an exact half tie up', () => {
    // The unrounded ratio makes the derived height exactly 112.5, which
    // getHeight() rounds up to 113. A float approximation must not tip it
    // down to 112 and change the reserved height by a pixel.
    const aspectRatio = getAspectRatio({
      width: 800,
      height: 600,
    } as Metadata)!;

    expect(getHeight({ width: 150, src: imageData(aspectRatio) })).toBe(113);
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
