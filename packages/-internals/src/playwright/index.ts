import { test, expect } from '@playwright/test';

import { delayImageLoading, getImage } from './helpers';

interface TestOptions {
  isShadowDom?: boolean;
}

export function runTests({ isShadowDom = false }: TestOptions = {}): void {
  const sizes = [640, 750, 828, 1080, 1200, 1920, 2048, 3840];
  const imageTypes = [
    ['jpeg', 'jpg'],
    ['webp', 'webp'],
  ];

  test.describe('responsive layout', () => {
    // screenshots suffer from some flakiness, see https://github.com/simonihmig/responsive-image/issues/1391
    test.describe.configure({ retries: 5 });

    test('responsive layout', async ({ page }) => {
      // Fit the whole responsive image in the viewport and align it to whole
      // pixels so the element screenshot has stable dimensions.
      await page.setViewportSize({ width: 1280, height: 1000 });
      await page.goto('/');

      const { img, picture } = getImage(
        page.locator('[data-test-local-image="responsive"]'),
        isShadowDom,
      );

      await expect(img).toHaveClass(/ri-responsive/);
      await expect(img).toHaveAttribute(
        'src',
        /assets\/aurora-\d+w([-.][a-zA-Z0-9-_]+)?\.jpg/,
      );
      await img.scrollIntoViewIfNeeded();
      await expect(img).toHaveJSProperty('complete', true);
      await img.evaluate((el) => {
        const rect = el.getBoundingClientRect();
        el.style.transform = `translate(${Math.round(rect.x) - rect.x}px, ${Math.round(rect.y) - rect.y}px)`;
      });
      await expect(img).toHaveScreenshot('responsive-layout-1.png', {
        timeout: 20_000,
      });

      for (const [type, ext] of imageTypes) {
        for (const size of sizes) {
          await expect(
            picture.locator(`source[type="image/${type}"]`),
            `has ${type} with a width of ${size}`,
          ).toHaveAttribute(
            'srcset',
            new RegExp(
              `/assets/aurora-${size}w([-.][a-zA-Z0-9-_]+)?.${ext} ${size}w`,
            ),
          );
        }
      }
    });
  });

  test.describe('layout stability', () => {
    test('responsive image does not resize after loading', async ({ page }) => {
      const { load, waitForRequest } = await delayImageLoading(page);
      await page.goto('/');

      const { img } = getImage(
        page.locator('[data-test-local-image="responsive"]'),
        isShadowDom,
      );
      await img.scrollIntoViewIfNeeded();
      await waitForRequest();
      const getSize = () =>
        img.evaluate((el) => {
          const rect = el.getBoundingClientRect();
          return { width: rect.width, height: rect.height };
        });
      const before = await getSize();
      expect(before.width).toBeGreaterThan(0);
      expect(before.height).toBeGreaterThan(0);

      load();
      await expect(img).toHaveJSProperty('complete', true);

      const after = await getSize();
      expect(Math.abs(after.width - before.width)).toBeLessThan(1);
      expect(Math.abs(after.height - before.height)).toBeLessThan(1);
    });

    test('applies content-visibility only to fixed images', async ({
      page,
    }) => {
      await page.goto('/');

      const responsive = getImage(
        page.locator('[data-test-local-image="responsive"]'),
        isShadowDom,
      ).img;
      const fixed = getImage(
        page.locator('[data-test-local-image="fixed"]'),
        isShadowDom,
      ).img;

      await expect(responsive).toHaveCSS('content-visibility', 'visible');
      await expect(fixed).toHaveCSS('content-visibility', 'auto');
    });
  });

  test.describe('fixed layout', () => {
    test('fixed layout', async ({ page }) => {
      await page.goto('/');

      const { img, picture } = getImage(
        page.locator('[data-test-local-image="fixed"]'),
        isShadowDom,
      );

      await expect(img).toHaveClass(/ri-fixed/);
      await expect(img).toHaveAttribute(
        'src',
        /assets\/aurora-\d+w([-.][a-zA-Z0-9-_]+)?\.jpg/,
      );
      await expect(img).toHaveAttribute('width', '320');
      await expect(img).toHaveAttribute('height', '214');
      await expect(img).toHaveScreenshot('fixed-layout-1.png');

      for (const [type, ext] of imageTypes) {
        await expect(
          picture.locator(`source[type="image/${type}"]`),
          `has ${type} with a width of 1x`,
        ).toHaveAttribute(
          'srcset',
          new RegExp(`/assets/aurora-640w([-.][a-zA-Z0-9-_]+)?.${ext} 1x`),
        );

        await expect(
          picture.locator(`source[type="image/${type}"]`),
          `has ${type} with a width of 2x`,
        ).toHaveAttribute(
          'srcset',
          new RegExp(`/assets/aurora-640w([-.][a-zA-Z0-9-_]+)?.${ext} 2x`),
        );
      }
    });

    test('fixed layout w/ aspect', async ({ page }) => {
      await page.goto('/');

      const { img, picture } = getImage(
        page.locator('[data-test-local-image="fixed,aspect"]'),
        isShadowDom,
      );

      await expect(img).toHaveClass(/ri-fixed/);
      await expect(img).toHaveAttribute(
        'src',
        /assets\/aurora-\d+w([-.][a-zA-Z0-9-_]+)?\.jpg/,
      );
      await expect(img).toHaveAttribute('width', '320');
      await expect(img).toHaveAttribute('height', '480');
      await expect(img).toHaveScreenshot('fixed-layout-w-aspect-1.png');

      for (const [type, ext] of imageTypes) {
        await expect(
          picture.locator(`source[type="image/${type}"]`),
          `has ${type} with a width of 1x`,
        ).toHaveAttribute(
          'srcset',
          new RegExp(`/assets/aurora-640w([-.][a-zA-Z0-9-_]+)?.${ext} 1x`),
        );

        await expect(
          picture.locator(`source[type="image/${type}"]`),
          `has ${type} with a width of 2x`,
        ).toHaveAttribute(
          'srcset',
          new RegExp(`/assets/aurora-640w([-.][a-zA-Z0-9-_]+)?.${ext} 2x`),
        );
      }
    });
  });

  test.describe('LQIP', () => {
    let loadImages: () => void;

    test.beforeEach(async ({ page }) => {
      const { load } = await delayImageLoading(page);
      loadImages = load;
    });

    test('color', async ({ page }) => {
      await page.goto('/');

      const { img, picture } = getImage(
        page.locator('[data-test-local-image="fixed,lqip-color"]'),
        isShadowDom,
      );

      await expect(img).toHaveJSProperty('complete', false);
      await expect(img).toHaveScreenshot();

      await expect(img).toHaveClass(/ri-fixed/);
      await expect(img).toHaveAttribute(
        'src',
        /assets\/aurora-\d+w([-.][a-zA-Z0-9-_]+)?\.jpg/,
      );

      for (const [type, ext] of imageTypes) {
        await expect(
          picture.locator(`source[type="image/${type}"]`),
          `has ${type} with a width of 1x`,
        ).toHaveAttribute(
          'srcset',
          new RegExp(`/assets/aurora-640w([-.][a-zA-Z0-9-_]+)?.${ext} 1x`),
        );

        await expect(
          picture.locator(`source[type="image/${type}"]`),
          `has ${type} with a width of 2x`,
        ).toHaveAttribute(
          'srcset',
          new RegExp(`/assets/aurora-640w([-.][a-zA-Z0-9-_]+)?.${ext} 2x`),
        );
      }

      loadImages();

      await expect(img).toHaveJSProperty('complete', true);
      await expect(img).toHaveScreenshot();
    });

    test('inline', async ({ page }) => {
      await page.goto('/');

      const { img, picture } = getImage(
        page.locator('[data-test-local-image="fixed,lqip-inline"]'),
        isShadowDom,
      );

      await expect(img).toHaveJSProperty('complete', false);
      await expect(img).toHaveScreenshot();

      await expect(img).toHaveClass(/ri-fixed/);
      await expect(img).toHaveAttribute(
        'src',
        /assets\/aurora-\d+w([-.][a-zA-Z0-9-_]+)?\.jpg/,
      );

      for (const [type, ext] of imageTypes) {
        await expect(
          picture.locator(`source[type="image/${type}"]`),
          `has ${type} with a width of 1x`,
        ).toHaveAttribute(
          'srcset',
          new RegExp(`/assets/aurora-640w([-.][a-zA-Z0-9-_]+)?.${ext} 1x`),
        );

        await expect(
          picture.locator(`source[type="image/${type}"]`),
          `has ${type} with a width of 2x`,
        ).toHaveAttribute(
          'srcset',
          new RegExp(`/assets/aurora-640w([-.][a-zA-Z0-9-_]+)?.${ext} 2x`),
        );
      }

      loadImages();

      await expect(img).toHaveJSProperty('complete', true);
      await expect(img).toHaveScreenshot();
    });

    test('blurhash', async ({ page }) => {
      await page.goto('/');

      const { img, picture } = getImage(
        page.locator('[data-test-local-image="fixed,lqip-blurhash"]'),
        isShadowDom,
      );

      await expect(img).toHaveJSProperty('complete', false);
      await expect(img).toHaveScreenshot();

      await expect(img).toHaveClass(/ri-fixed/);
      await expect(img).toHaveAttribute(
        'src',
        /assets\/aurora-\d+w([-.][a-zA-Z0-9-_]+)?\.jpg/,
      );
      // Blurhash encoding seems to suffer from some indeterminism based on external factors, causing test flakiness.
      // See https://github.com/woltapp/blurhash/issues/196.
      // Therefore not comparing with exact expected result.
      await expect(img).toHaveAttribute('data-ri-lqip', /^bh:5:3:.{34}$/);

      for (const [type, ext] of imageTypes) {
        await expect(
          picture.locator(`source[type="image/${type}"]`),
          `has ${type} with a width of 1x`,
        ).toHaveAttribute(
          'srcset',
          new RegExp(`/assets/aurora-640w([-.][a-zA-Z0-9-_]+)?.${ext} 1x`),
        );

        await expect(
          picture.locator(`source[type="image/${type}"]`),
          `has ${type} with a width of 2x`,
        ).toHaveAttribute(
          'srcset',
          new RegExp(`/assets/aurora-640w([-.][a-zA-Z0-9-_]+)?.${ext} 2x`),
        );
      }

      loadImages();

      await expect(img).toHaveJSProperty('complete', true);
      await expect(img).toHaveScreenshot();
    });

    test('thumbhash', async ({ page }) => {
      await page.goto('/', { waitUntil: 'commit' });

      const { img, picture } = getImage(
        page.locator('[data-test-local-image="fixed,lqip-thumbhash"]'),
        isShadowDom,
      );

      await expect(img).toHaveJSProperty('complete', false);
      await expect(img).toHaveScreenshot();

      await expect(img).toHaveClass(/ri-fixed/);
      await expect(img).toHaveAttribute(
        'src',
        /assets\/aurora-\d+w([-.][a-zA-Z0-9-_]+)?\.jpg/,
      );
      await expect(img).toHaveAttribute(
        'data-ri-lqip',
        'th:jJcFFYI1fIWHe4dweXlYeUaAmWj3',
      );

      for (const [type, ext] of imageTypes) {
        await expect(
          picture.locator(`source[type="image/${type}"]`),
          `has ${type} with a width of 1x`,
        ).toHaveAttribute(
          'srcset',
          new RegExp(`/assets/aurora-640w([-.][a-zA-Z0-9-_]+)?.${ext} 1x`),
        );

        await expect(
          picture.locator(`source[type="image/${type}"]`),
          `has ${type} with a width of 2x`,
        ).toHaveAttribute(
          'srcset',
          new RegExp(`/assets/aurora-640w([-.][a-zA-Z0-9-_]+)?.${ext} 2x`),
        );
      }

      loadImages();

      await expect(img).toHaveJSProperty('complete', true);
      await expect(img).toHaveScreenshot();
    });
  });
}
