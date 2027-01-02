/**
 * @fileOverview https://github.com/recharts/recharts/issues/3264
 */
import { expect, testWithThemes } from './fixtures';

testWithThemes('Pie draws the focus indicator along the focused slice', async ({ mountStory }) => {
  const component = await mountStory('Pie.3264/DonutWithFocusableSlices');
  await component.locator('.recharts-pie-sector').nth(1).focus();
  await expect(component).toHaveScreenshot();
});
