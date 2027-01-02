import type { CustomBandScaleExample } from './BarAlign.story';
import { expect, testWithThemes } from '../fixtures';

testWithThemes('CustomBandScaleExample', async ({ mountStory }) => {
  const component = await mountStory<typeof CustomBandScaleExample>('www/BarAlign/CustomBandScaleExample', {
    align: 0.2,
    barGap: 0.2,
    barCategoryGap: 0.1,
    paddingInner: 0.2,
    paddingOuter: 0.2,
  });
  await expect(component).toHaveScreenshot();
});

testWithThemes('CustomBandScaleExample - left aligned', async ({ mountStory }) => {
  const component = await mountStory<typeof CustomBandScaleExample>('www/BarAlign/CustomBandScaleExample', {
    align: 0.1,
    barGap: 0.01,
    barCategoryGap: 0.01,
    paddingInner: 0,
    paddingOuter: 10,
  });
  await expect(component).toHaveScreenshot();
});

testWithThemes('WorkLogExample', async ({ mountStory }) => {
  const component = await mountStory('www/BarAlign/WorkLogExample');
  await expect(component).toHaveScreenshot();
});
