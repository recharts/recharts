import { expect, testWithThemes } from './fixtures';

const cases: ReadonlyArray<{ story: string; x: number; y: number; items: ReadonlyArray<string> }> = [
  { story: 'ReferenceShapes', x: 50, y: 20, items: [] },
  { story: 'ReferenceShapes', x: 50, y: 80, items: ['moved area'] },
  { story: 'ReferenceShapes', x: 180, y: 60, items: ['wide dot'] },
  { story: 'ReferenceShapes', x: 250, y: 212, items: ['wide line'] },
  { story: 'ReferenceShapes', x: 324, y: 100, items: ['thin line'] },
  { story: 'ReferenceShapes', x: 330, y: 100, items: [] },
  { story: 'ReferenceShapes', x: 320, y: 200, items: ['wide line', 'thin line'] },
  { story: 'ReferenceShapes', x: 62, y: 340, items: ['segment'] },
  { story: 'ReferenceShapes', x: 60, y: 300, items: [] },
  { story: 'ReferenceShapes', x: 175, y: 225, items: [] },
  { story: 'ReferenceShapes', x: 370, y: 360, items: ['custom shape'] },
  { story: 'ReferenceShapes', x: 360, y: 100, items: [] },
  { story: 'ReferenceShapesInScaledChart', x: 214, y: 150, items: ['thin line'] },
  { story: 'ReferenceShapesInScaledChart', x: 217, y: 150, items: [] },
  { story: 'ReferenceShapesInScaledChart', x: 100, y: 103, items: ['small dot'] },
  { story: 'ReferenceShapesInScaledChart', x: 154, y: 150, items: [] },
  { story: 'ReferenceShapesBehindBars', x: 200, y: 350, items: ['y : 25', 'area behind'] },
  { story: 'ReferenceShapesBehindBars', x: 200, y: 110, items: ['y : 25', 'clipped area'] },
  { story: 'ReferenceShapesBehindBars', x: 200, y: 90, items: [] },
  { story: 'ReferenceShapesBehindBars', x: 200, y: 40, items: ['line in the margin'] },
];

cases.forEach(({ story, x, y, items }) => {
  testWithThemes(`${story} show ${items.join(' and ') || 'nothing'} at ${x}, ${y}`, async ({ mountStory, page }) => {
    const chart = await mountStory(`TooltipEntry/${story}`);
    await chart.hover({ position: { x, y }, force: true });
    // The Tooltip appears one frame after the pointer moves, so an empty one must stay empty
    await page.waitForTimeout(100);
    const tooltip = chart.locator('.recharts-tooltip-wrapper');
    await expect(tooltip)[items.length > 0 ? 'toBeVisible' : 'toBeHidden']();
    await expect(tooltip.locator('.recharts-tooltip-item')).toHaveText(items);
  });
});
