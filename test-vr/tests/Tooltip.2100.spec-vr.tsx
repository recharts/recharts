/**
 * @fileOverview https://github.com/recharts/recharts/issues/2100
 */
import type { Locator, Page } from '@playwright/test';
import { expect, testWithThemes } from './fixtures';

testWithThemes.use({ hasTouch: true, isMobile: true, viewport: { width: 360, height: 800 } });
testWithThemes.skip(({ browserName }) => browserName !== 'chromium', 'Swipes with the Chrome DevTools Protocol');

/**
 * Moves one finger over the chart, starting near its center, and lifts it.
 *
 * @param page the page with the chart
 * @param chart the chart to swipe on
 * @param distance how far the finger moves, in pixels
 * @param distance.x horizontal distance
 * @param distance.y vertical distance
 */
async function swipe(page: Page, chart: Locator, distance: { x: number; y: number }): Promise<void> {
  const box = await chart.boundingBox();
  if (box == null) {
    throw new Error('The chart is not visible');
  }
  const start = { x: box.x + box.width / 2 - 30, y: box.y + box.height / 2 + 20 };
  const steps = 6;
  const client = await page.context().newCDPSession(page);
  await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [start] });
  for (let i = 1; i <= steps; i++) {
    const touchPoints = [{ x: start.x + (distance.x * i) / steps, y: start.y + (distance.y * i) / steps }];
    // eslint-disable-next-line no-await-in-loop -- a finger moves one step after another
    await client.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints });
  }
  await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await client.detach();
}

for (const story of ['LineChartWithTooltip', 'PieChartWithTooltip', 'TreemapWithTooltip']) {
  testWithThemes(`${story} closes the tooltip on a touch outside after a swipe`, async ({ mountStory, page }) => {
    const chart = await mountStory(`Tooltip.2100/${story}`);
    const tooltip = chart.locator('.recharts-tooltip-wrapper');
    await expect(tooltip).toBeHidden();

    await swipe(page, chart, { x: 40, y: 0 });
    await expect(tooltip).toBeVisible();

    await page.touchscreen.tap(180, 600);
    await expect(tooltip).toBeHidden();

    await swipe(page, chart, { x: 40, y: 0 });
    await expect(tooltip).toBeVisible();
  });
}

testWithThemes('closes the tooltip on a touch outside after scrolling the page', async ({ mountStory, page }) => {
  const chart = await mountStory('Tooltip.2100/LineChartWithTooltip');
  const tooltip = chart.locator('.recharts-tooltip-wrapper');
  await page.evaluate(() => {
    document.body.style.minHeight = '3000px';
  });

  await swipe(page, chart, { x: 0, y: -90 });
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  await expect(tooltip).toBeVisible();

  await page.touchscreen.tap(180, 600);
  await expect(tooltip).toBeHidden();
});
