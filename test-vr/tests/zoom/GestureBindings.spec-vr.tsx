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

  await page.mouse.click(x, y);
  await page.mouse.down({ clickCount: 2 });
  await page.mouse.move(x + 2, y + 1);
  await page.mouse.up({ clickCount: 2 });
  await expect.poll(start).toBe(0);
});

testWithThemes('an unbound drag does not trigger a configured click', async ({ mountStory, page }) => {
  const component = await mountStory('zoom/GestureBindings/GestureBindings');
  const plot = await component.locator('.recharts-cartesian-grid').boundingBox();
  expect(plot).not.toBeNull();
  if (plot == null) {
    return;
  }
  await component.evaluate(element => {
    element.addEventListener('click', () => element.setAttribute('data-drag-click', 'received'), { once: true });
  });
  const x = plot.x + plot.width / 2;
  const y = plot.y + plot.height / 2;
  await page.keyboard.down('Alt');
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 12, y);
  await page.mouse.up();
  await page.keyboard.up('Alt');

  await expect(component).toHaveAttribute('data-drag-click', 'received');
  await expect(component.getByTestId('viewport-start')).toHaveText('0.25');
});

testWithThemes.describe('touch bindings', () => {
  testWithThemes.use({ hasTouch: true });

  testWithThemes('does not run a mouse click binding for a touch tap', async ({ mountStory, page }) => {
    const component = await mountStory('zoom/GestureBindings/GestureBindings');
    const plot = await component.locator('.recharts-cartesian-grid').boundingBox();
    expect(plot).not.toBeNull();
    if (plot == null) {
      return;
    }
    await component.evaluate(element => {
      element.addEventListener('click', () => element.setAttribute('data-touch-click', 'received'), { once: true });
    });
    await page.keyboard.down('Alt');
    await page.touchscreen.tap(plot.x + plot.width / 2, plot.y + plot.height / 2);

    await expect(component).toHaveAttribute('data-touch-click', 'received');
    await expect(component.getByTestId('viewport-start')).toHaveText('0.25');
    await page.mouse.click(plot.x + plot.width / 2, plot.y + plot.height / 2);
    await page.keyboard.up('Alt');
    await expect(component.getByTestId('viewport-start')).toHaveText('0.375');
  });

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
