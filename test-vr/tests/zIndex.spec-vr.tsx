import type { BrushOverPlot } from './zIndex.story';
import { expect, testWithThemes } from './fixtures';

testWithThemes('bar and line without z-index', async ({ mountStory }) => {
  const component = await mountStory('zIndex/BarAndLineWithoutZIndex');
  await expect(component).toHaveScreenshot();
});

testWithThemes('brush with a preview over the plot, above the data', async ({ mountStory }) => {
  const component = await mountStory<typeof BrushOverPlot>('zIndex/BrushOverPlot', { zIndex: 1500 });
  await expect(component).toHaveScreenshot();
});
