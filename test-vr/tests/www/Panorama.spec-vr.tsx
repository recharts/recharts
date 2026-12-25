import { expect, testWithThemes } from '../fixtures';

testWithThemes('Brush with a panorama', async ({ mountStory }) => {
  const component = await mountStory('www/Panorama/Panorama');
  await expect(component).toHaveScreenshot();
});

testWithThemes('Brush panorama with a different series', async ({ mountStory }) => {
  const component = await mountStory('www/Panorama/DifferentSeries');
  await expect(component).toHaveScreenshot();
});

testWithThemes('Brush panorama with downsampled data', async ({ mountStory }) => {
  const component = await mountStory('www/Panorama/Downsampled');
  await expect(component).toHaveScreenshot();
});
