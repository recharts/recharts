import { expect, testWithThemes } from './fixtures';

testWithThemes('BarStack rounds each stack when Bars list categories in a different order', async ({ mountStory }) => {
  const component = await mountStory('BarStack.ownData/BarStackWithOwnDataInDifferentOrder');
  await expect(component).toHaveScreenshot();
});

testWithThemes(
  'vertical BarStack rounds each stack when Bars list categories in a different order',
  async ({ mountStory }) => {
    const component = await mountStory('BarStack.ownData/VerticalBarStackWithOwnDataInDifferentOrder');
    await expect(component).toHaveScreenshot();
  },
);
