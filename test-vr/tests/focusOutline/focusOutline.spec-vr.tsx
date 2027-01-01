import { expect, testWithThemes } from '../fixtures';

testWithThemes.use({ hasTouch: true });
testWithThemes.skip(
  ({ browserName }) => browserName !== 'chromium',
  'Only Chromium draws its default outline on SVG elements that are focused with a pointer',
);

testWithThemes('clicking a chart shows no outline until a key is pressed', async ({ mountStory, page }) => {
  const chart = await mountStory('focusOutline/focusOutline/BarChartWithBrush');
  const surface = chart.locator('svg.recharts-surface');

  await chart.click({ position: { x: 295, y: 5 } });
  await expect(surface).toBeFocused();
  await expect(surface).toHaveCSS('outline-style', 'none');

  await page.keyboard.press('ArrowRight');
  await expect(surface).toHaveCSS('outline-style', 'auto');
});

testWithThemes('tapping a chart shows no outline', async ({ mountStory }) => {
  const chart = await mountStory('focusOutline/focusOutline/BarChartWithBrush');
  const surface = chart.locator('svg.recharts-surface');

  await chart.tap({ position: { x: 295, y: 5 } });
  await expect(surface).toBeFocused();
  await expect(surface).toHaveCSS('outline-style', 'none');
});

testWithThemes('keyboard focus shows the outline, also after a click', async ({ mountStory, page }) => {
  const chart = await mountStory('focusOutline/focusOutline/BarChartWithBrush');
  const surface = chart.locator('svg.recharts-surface');

  await page.keyboard.press('Tab');
  await expect(surface).toBeFocused();
  await expect(surface).toHaveCSS('outline-style', 'auto');

  await surface.blur();
  await chart.click({ position: { x: 295, y: 5 } });
  await expect(surface).toBeFocused();

  // Move the focus to the brush, and back again
  await page.keyboard.press('Tab');
  await expect(surface).not.toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(surface).toBeFocused();
  await expect(surface).toHaveCSS('outline-style', 'auto');
});

testWithThemes('clicking a pie slice or a brush handle shows no outline', async ({ mountStory }) => {
  const pieChart = await mountStory('focusOutline/focusOutline/SimplePieChart');
  const slice = pieChart.locator('.recharts-pie-sector path').first();
  await slice.click();
  await expect(slice).toBeFocused();
  await expect(slice).toHaveCSS('outline-style', 'none');

  const barChart = await mountStory('focusOutline/focusOutline/BarChartWithBrush');
  const brushHandle = barChart.locator('.recharts-brush-traveller').first();
  await brushHandle.click();
  await expect(brushHandle).toBeFocused();
  await expect(brushHandle).toHaveCSS('outline-style', 'none');
});

testWithThemes('pressing an arrow key on a clicked brush handle shows the outline', async ({ mountStory, page }) => {
  const chart = await mountStory('focusOutline/focusOutline/BarChartWithBrush');
  const brushHandle = chart.locator('.recharts-brush-traveller').first();

  await brushHandle.click();
  await expect(brushHandle).toHaveCSS('outline-style', 'none');

  // The brush handle stops the propagation of the arrow keys that move it
  await page.keyboard.press('ArrowRight');
  await expect(brushHandle).toBeFocused();
  await expect(brushHandle).toHaveCSS('outline-style', 'auto');
});

testWithThemes('clicking a chart keeps an outline that comes from the application', async ({ mountStory, page }) => {
  const chart = await mountStory('focusOutline/focusOutline/BarChartWithBrush');
  const surface = chart.locator('svg.recharts-surface');
  await page.addStyleTag({ content: 'svg:focus { outline: 2px auto red; }' });

  await chart.click({ position: { x: 295, y: 5 } });
  await expect(surface).toBeFocused();
  await expect(surface).toHaveCSS('outline-style', 'auto');
  await expect(surface).toHaveCSS('outline-width', '2px');
});

testWithThemes(
  'pressing a key keeps `outline: none` that the application sets after a click',
  async ({ mountStory, page }) => {
    const chart = await mountStory('focusOutline/focusOutline/BarChartWithBrush');
    const surface = chart.locator('svg.recharts-surface');

    await chart.click({ position: { x: 295, y: 5 } });
    await expect(surface).toHaveCSS('outline-style', 'none');
    await surface.evaluate(element => element.style.setProperty('outline', 'none'));

    await page.keyboard.press('ArrowRight');
    await expect(surface).toBeFocused();
    await expect(surface).toHaveCSS('outline-style', 'none');
  },
);

testWithThemes(
  'an application can keep an outline that looks like the default one with !important',
  async ({ mountStory, page }) => {
    const chart = await mountStory('focusOutline/focusOutline/BarChartWithBrush');
    const surface = chart.locator('svg.recharts-surface');
    await page.addStyleTag({ content: 'svg:focus { outline: -webkit-focus-ring-color auto 5px !important; }' });

    await chart.click({ position: { x: 295, y: 5 } });
    await expect(surface).toBeFocused();
    await expect(surface).toHaveCSS('outline-style', 'auto');
  },
);
