# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/www/TreemapApiExamples.spec-vr.tsx >> BundleSizeTreemap
- Location: test-vr/tests/www/TreemapApiExamples.spec-vr.tsx:24:1

# Error details

```
Error: expect(locator).toHaveScreenshot(expected) failed

Locator: locator('#root').locator(':scope > *').first()
  222 pixels (ratio 0.01 of all image pixels) are different.

Call log:
  - Expect "toHaveScreenshot" locator('#root').locator(':scope > *').first() with timeout 10000ms
    - verifying given screenshot expectation
  - waiting for locator('#root').locator(':scope > *').first()
    - locator resolved to <div>…</div>
  - taking element screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - attempting scroll into view action
    - waiting for element to be stable
  - 222 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - waiting for locator('#root').locator(':scope > *').first()
    - locator resolved to <div>…</div>
  - taking element screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - attempting scroll into view action
    - waiting for element to be stable
  - captured a stable screenshot
  - 222 pixels (ratio 0.01 of all image pixels) are different.

```

# Page snapshot

```yaml
- generic [ref=f180e3]:
  - generic [ref=f180e4]:
    - generic [ref=f180e5]:
      - strong [ref=f180e6]: Measured entry
      - code [ref=f180e8]: www/src/views/IndexView/IndexLineChart.tsx
    - generic [ref=f180e9]:
      - strong [ref=f180e10]: Tree-shaken total
      - generic [ref=f180e11]: 9.50 KB
    - generic [ref=f180e12]:
      - strong [ref=f180e13]: Minified + gzip
      - generic [ref=f180e14]: 3.00 KB
  - img [ref=f180e16]:
    - generic [ref=f180e17]:
      - generic [ref=f180e18]: 9.50 KB
      - generic [ref=f180e22]: recharts4.50 KB
      - generic [ref=f180e27]: redux2.25 KB
      - generic [ref=f180e32]: victory-vendor1.75 KB
      - generic [ref=f180e37]: example1.00 KB
```

# Test source

```ts
  1  | import type { BundleSizeTreemap } from './TreemapApiExamples.story';
  2  | import { expect, testWithThemes } from '../fixtures';
  3  | 
  4  | testWithThemes('TreeMapNavExample', async ({ mountStory }) => {
  5  |   const component = await mountStory('www/TreemapApiExamples/TreeMapNavExample');
  6  |   await expect(component).toHaveScreenshot();
  7  | });
  8  | 
  9  | testWithThemes('CustomContentTreemap', async ({ mountStory }) => {
  10 |   const component = await mountStory('www/TreemapApiExamples/CustomContentTreemap');
  11 |   await expect(component).toHaveScreenshot();
  12 | });
  13 | 
  14 | testWithThemes('SimpleTreemap', async ({ mountStory }) => {
  15 |   const component = await mountStory('www/TreemapApiExamples/SimpleTreemap');
  16 |   await expect(component).toHaveScreenshot();
  17 | });
  18 | 
  19 | testWithThemes('TreemapWithPaddingAndGaps', async ({ mountStory }) => {
  20 |   const component = await mountStory('www/TreemapApiExamples/TreemapWithPaddingAndGaps');
  21 |   await expect(component).toHaveScreenshot();
  22 | });
  23 | 
  24 | testWithThemes('BundleSizeTreemap', async ({ mountStory }) => {
  25 |   const component = await mountStory<typeof BundleSizeTreemap>('www/TreemapApiExamples/BundleSizeTreemap', {
  26 |     forceFallbackData: true,
  27 |   });
> 28 |   await expect(component).toHaveScreenshot();
     |                           ^ Error: expect(locator).toHaveScreenshot(expected) failed
  29 | });
  30 | 
```