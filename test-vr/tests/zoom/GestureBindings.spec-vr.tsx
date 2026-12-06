import { expect, testWithThemes } from '../fixtures';

testWithThemes('configured wheel and keyboard inputs work in a browser', async ({ mountStory, page }) => {
  const component = await mountStory('zoom/GestureBindings/GestureBindings');
  const plot = await component.locator('.recharts-cartesian-grid').boundingBox();
  expect(plot).not.toBeNull();
  if (plot == null) {
    return;
  }
  const viewport = component.getByTestId('viewport-start');
  const start = async () => Number.parseFloat(await viewport.innerText());
  await page.mouse.move(plot.x + plot.width / 2, plot.y + plot.height / 2);
  await page.mouse.wheel(0, 100);
  await expect.poll(start).toBeCloseTo(0.375, 3);

  await component.locator('.recharts-surface').focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(start).toBeCloseTo(0.4, 3);
});

testWithThemes('configured click and mouse double-click inputs work in a browser', async ({ mountStory, page }) => {
  const component = await mountStory('zoom/GestureBindings/GestureBindings');
  const plot = await component.locator('.recharts-cartesian-grid').boundingBox();
  expect(plot).not.toBeNull();
  if (plot == null) {
    return;
  }
  const viewport = component.getByTestId('viewport-start');
  const start = async () => Number.parseFloat(await viewport.innerText());
  const x = plot.x + plot.width / 2;
  const y = plot.y + plot.height / 2;
  await page.keyboard.down('Alt');
  await page.mouse.click(x, y);
  await page.keyboard.up('Alt');
  await expect.poll(start).toBeCloseTo(0.375, 3);

  await page.mouse.dblclick(x, y);
  await expect.poll(start).toBe(0);
});

testWithThemes.describe('touch bindings', () => {
  testWithThemes.use({ hasTouch: true });

  testWithThemes('zooms on a configured double-tap', async ({ mountStory, page }) => {
    const component = await mountStory('zoom/GestureBindings/GestureBindings');
    const plot = await component.locator('.recharts-cartesian-grid').boundingBox();
    expect(plot).not.toBeNull();
    if (plot == null) {
      return;
    }
    const viewport = component.getByTestId('viewport-start');
    const start = async () => Number.parseFloat(await viewport.innerText());
    const x = plot.x + plot.width / 2;
    const y = plot.y + plot.height / 2;
    await page.clock.setFixedTime(new Date('2024-01-01T00:00:00Z'));
    await page.touchscreen.tap(x, y);
    await page.touchscreen.tap(x, y);
    await expect.poll(start).toBeCloseTo(0.375, 3);
  });
});
