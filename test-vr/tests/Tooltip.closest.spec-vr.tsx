import type { Locator } from '@playwright/test';
import { expect, testWithThemes } from './fixtures';

/**
 * A position inside `component`, `offsetX` pixels to the right of the center of `point`.
 */
async function positionNextTo(component: Locator, point: Locator, offsetX: number): Promise<{ x: number; y: number }> {
  const componentBox = await component.boundingBox();
  const pointBox = await point.boundingBox();
  if (componentBox == null || pointBox == null) {
    throw new Error('Expected the chart and the point to be visible');
  }
  return {
    x: pointBox.x + pointBox.width / 2 - componentBox.x + offsetX,
    y: pointBox.y + pointBox.height / 2 - componentBox.y,
  };
}

testWithThemes('LineChart with closest Tooltip shows the line nearest to the pointer', async ({ mountStory }) => {
  const component = await mountStory('Tooltip.closest/LineChartWithClosestTooltip');
  const pvDot = component.locator('.recharts-line-dots').nth(1).locator('.recharts-line-dot').nth(2);

  await component.hover({ position: await positionNextTo(component, pvDot, 8) });

  await expect(component.locator('.recharts-tooltip-item')).toHaveText(['pv : 967']);
  await expect(component.locator('.recharts-active-dot')).toHaveCount(1);
  await expect(component).toHaveScreenshot();
});

testWithThemes.describe('touch', () => {
  testWithThemes.use({ hasTouch: true, isMobile: true, viewport: { width: 360, height: 800 } });
  testWithThemes.skip(({ browserName }) => browserName !== 'chromium', 'Taps are emulated in Chromium only');

  testWithThemes('ScatterChart with closest Tooltip shows a point tapped next to', async ({ mountStory }) => {
    const component = await mountStory('Tooltip.closest/ScatterChartWithClosestTooltip');
    const tooltip = component.locator('.recharts-tooltip-wrapper');
    const point = component.locator('.recharts-scatter').nth(0).locator('.recharts-scatter-symbol').nth(1);

    // next to the point, not on it
    await component.tap({ position: await positionNextTo(component, point, 12) });

    await expect(tooltip).toBeVisible();
    await expect(tooltip.locator('.recharts-tooltip-item')).toHaveText(['x : 20', 'y : 30']);
  });
});
