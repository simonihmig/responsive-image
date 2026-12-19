import type { Locator, Page } from '@playwright/test';

export async function delayImageLoading(page: Page): Promise<{
  load: () => void;
  waitForRequest: () => Promise<void>;
}> {
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  let markRequest!: () => void;
  const requestStarted = new Promise<void>((resolve) => {
    markRequest = resolve;
  });

  await page.route('**/*.{png,jpg,webp,avif}', async (route) => {
    markRequest();
    await gate;
    await route.continue();
  });

  return {
    load() {
      release();
    },
    waitForRequest() {
      return requestStarted;
    },
  };
}
export function getImage(
  locator: Locator,
  isShadowDom: boolean,
): { img: Locator; picture: Locator } {
  const img = isShadowDom ? locator.locator('img') : locator;
  const picture = isShadowDom
    ? locator.locator('picture')
    : locator.page().locator('picture').filter({ has: img });

  return { img, picture };
}
