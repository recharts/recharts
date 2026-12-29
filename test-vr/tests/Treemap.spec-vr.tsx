import { expect, testWithThemes } from './fixtures';

testWithThemes('simple treemap', async ({ mountStory }) => {
  const component = await mountStory('Treemap/SimpleTreemap');
  await expect(component).toHaveScreenshot();
});

testWithThemes('nested treemap', async ({ mountStory }) => {
  const component = await mountStory('Treemap/NestedTreemap');
  await expect(component).toHaveScreenshot();
});

testWithThemes('custom aspect ratio', async ({ mountStory }) => {
  const component = await mountStory('Treemap/CustomAspectRatio');
  await expect(component).toHaveScreenshot();
});

testWithThemes('custom content', async ({ mountStory }) => {
  const component = await mountStory('Treemap/CustomTreemapContent');
  await expect(component).toHaveScreenshot();
});

testWithThemes('nested treemap keeps breadcrumbs on several lines inside of the chart', async ({ mountStory }) => {
  const component = await mountStory('Treemap/NestedTreemapWithWrappedBreadcrumbs');
  const breadcrumbs = component.locator('.recharts-treemap-nest-index-box');
  const firstTile = component.locator('.recharts-treemap-depth-1').first();
  await firstTile.click();
  await expect(breadcrumbs).toHaveCount(2);
  await firstTile.click();
  await expect(breadcrumbs).toHaveCount(3);
  await firstTile.click();
  await expect(breadcrumbs).toHaveCount(4);

  await expect
    .poll(async () => {
      const chart = await component.boundingBox();
      const wrapper = await component.locator('.recharts-treemap-nest-index-wrapper').boundingBox();
      return chart != null && wrapper != null && wrapper.y + wrapper.height <= chart.y + chart.height;
    })
    .toBe(true);
  await expect(component).toHaveScreenshot();
});
