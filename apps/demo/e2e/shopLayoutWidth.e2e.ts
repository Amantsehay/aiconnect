// The bookshop page fits the window at every width: between 641px and 859px wide, the shop's single column grew to
// the width of the shelf and the page scrolled sideways, with the last book cut off at the right edge.

import { expect, test } from '@playwright/test';

const FORMS = ['page', 'panel', 'popup', 'inline', 'search'];
const WIDTHS = [641, 700, 768, 859];

for (const form of FORMS) {
  for (const width of WIDTHS) {
    test(`the bookshop with the ${form} module does not scroll sideways at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(`/?module=${form}`);
      await expect(page.locator('.shop-main')).toBeVisible();
      const widths = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
      }));
      expect(widths.scroll).toBeLessThanOrEqual(widths.client);
    });
  }
}
