import { expect, testWithThemes } from '../fixtures';

testWithThemes('zoom selection over bars and a line', async ({ mountStory }) => {
  const component = await mountStory('zoom/SelectionOverlay/SelectionOverData');
  await expect(component).toHaveScreenshot();
});

testWithThemes('zoom selection while dragging', async ({ mountStory, page }) => {
  const component = await mountStory('zoom/SelectionOverlay/SelectionWhileDragging');
  const plot = await component.locator('.recharts-cartesian-grid').boundingBox();
  expect(plot).not.toBeNull();
  if (plot == null) {
    return;
  }
  const y = plot.y + plot.height / 2;
  await page.mouse.move(plot.x + plot.width * 0.3, y);
  await page.mouse.down();
  await page.mouse.move(plot.x + plot.width * 0.7, y + 20, { steps: 5 });

  await expect(component.locator('.recharts-zoom-selection')).toBeVisible();
  await expect(component).toHaveScreenshot();
  await page.mouse.up();
});
