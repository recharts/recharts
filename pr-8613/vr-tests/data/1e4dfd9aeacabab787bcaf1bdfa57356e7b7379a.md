# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/www/Panorama.spec-vr.tsx >> Brush panorama with downsampled data
- Location: test-vr/tests/www/Panorama.spec-vr.tsx:13:1

# Error details

```
Error: expect(locator).toHaveScreenshot(expected) failed

Locator: locator('#root').locator(':scope > *').first()
  198 pixels (ratio 0.01 of all image pixels) are different.

Call log:
  - Expect "toHaveScreenshot" locator('#root').locator(':scope > *').first() with timeout 10000ms
    - verifying given screenshot expectation
  - waiting for locator('#root').locator(':scope > *').first()
    - locator resolved to <div width="100%" class="recharts-wrapper">…</div>
  - taking element screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - attempting scroll into view action
    - waiting for element to be stable
  - 198 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - waiting for locator('#root').locator(':scope > *').first()
    - locator resolved to <div width="100%" class="recharts-wrapper">…</div>
  - taking element screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - attempting scroll into view action
    - waiting for element to be stable
  - captured a stable screenshot
  - 198 pixels (ratio 0.01 of all image pixels) are different.

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - application [ref=e4]:
    - generic [ref=e9]:
      - 'slider "Min value: Iter: 100, Max value: Iter: 200" [ref=e17]'
      - 'slider "Min value: Iter: 100, Max value: Iter: 200" [ref=e19]'
    - generic [ref=e32]:
      - generic [ref=e33]:
        - generic [ref=e34]: "Iter: 108"
        - generic [ref=e36]: "Iter: 119"
        - generic [ref=e38]: "Iter: 130"
        - generic [ref=e40]: "Iter: 141"
        - generic [ref=e42]: "Iter: 152"
        - generic [ref=e44]: "Iter: 163"
        - generic [ref=e46]: "Iter: 174"
        - generic [ref=e48]: "Iter: 185"
        - generic [ref=e50]: "Iter: 200"
      - generic [ref=e52]:
        - generic [ref=e53]: "0"
        - generic [ref=e55]: "75"
        - generic [ref=e57]: "150"
        - generic [ref=e59]: "225"
        - generic [ref=e61]: "300"
  - generic [aria-hidden] [ref=e63]: "0"
```

# Test source

```ts
  1  | import { expect, testWithThemes } from '../fixtures';
  2  | 
  3  | testWithThemes('Brush with a panorama', async ({ mountStory }) => {
  4  |   const component = await mountStory('www/Panorama/Panorama');
  5  |   await expect(component).toHaveScreenshot();
  6  | });
  7  | 
  8  | testWithThemes('Brush panorama with a different series', async ({ mountStory }) => {
  9  |   const component = await mountStory('www/Panorama/DifferentSeries');
  10 |   await expect(component).toHaveScreenshot();
  11 | });
  12 | 
  13 | testWithThemes('Brush panorama with downsampled data', async ({ mountStory }) => {
  14 |   const component = await mountStory('www/Panorama/Downsampled');
> 15 |   await expect(component).toHaveScreenshot();
     |                           ^ Error: expect(locator).toHaveScreenshot(expected) failed
  16 | });
  17 | 
```