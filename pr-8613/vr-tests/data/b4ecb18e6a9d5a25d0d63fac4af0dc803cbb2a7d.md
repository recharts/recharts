# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/www/Panorama.spec-vr.tsx >> Brush with a panorama
- Location: test-vr/tests/www/Panorama.spec-vr.tsx:3:1

# Error details

```
Error: expect(locator).toHaveScreenshot(expected) failed

Locator: locator('#root').locator(':scope > *').first()
  424 pixels (ratio 0.01 of all image pixels) are different.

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
  - 424 pixels (ratio 0.01 of all image pixels) are different.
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
  - 424 pixels (ratio 0.01 of all image pixels) are different.

```

# Page snapshot

```yaml
- generic [active] [ref=f368e1]:
  - generic [ref=f368e3]:
    - list [ref=f368e5]:
      - listitem [ref=f368e6]:
        - img "x legend icon" [ref=f368e7]
        - text: x
      - listitem [ref=f368e9]:
        - img "y legend icon" [ref=f368e10]
        - text: "y"
    - application [ref=f368e12]:
      - generic [ref=f368e33]:
        - 'slider "Min value: Iter: 10, Max value: Iter: 30" [ref=f368e44]'
        - 'slider "Min value: Iter: 10, Max value: Iter: 30" [ref=f368e48]'
      - generic [ref=f368e221]:
        - generic [ref=f368e222]:
          - generic [ref=f368e223]: "Iter: 11"
          - generic [ref=f368e225]: "Iter: 13"
          - generic [ref=f368e227]: "Iter: 15"
          - generic [ref=f368e229]: "Iter: 17"
          - generic [ref=f368e231]: "Iter: 19"
          - generic [ref=f368e233]: "Iter: 21"
          - generic [ref=f368e235]: "Iter: 23"
          - generic [ref=f368e237]: "Iter: 25"
          - generic [ref=f368e239]: "Iter: 27"
          - generic [ref=f368e241]: "Iter: 30"
        - generic [ref=f368e243]:
          - generic [ref=f368e244]: "0"
          - generic [ref=f368e246]: "200"
          - generic [ref=f368e248]: "400"
          - generic [ref=f368e250]: "600"
          - generic [ref=f368e252]: "800"
  - generic [aria-hidden] [ref=f368e254]: "0"
```

# Test source

```ts
  1  | import { expect, testWithThemes } from '../fixtures';
  2  | 
  3  | testWithThemes('Brush with a panorama', async ({ mountStory }) => {
  4  |   const component = await mountStory('www/Panorama/Panorama');
> 5  |   await expect(component).toHaveScreenshot();
     |                           ^ Error: expect(locator).toHaveScreenshot(expected) failed
  6  | });
  7  | 
  8  | testWithThemes('Brush panorama with a different series', async ({ mountStory }) => {
  9  |   const component = await mountStory('www/Panorama/DifferentSeries');
  10 |   await expect(component).toHaveScreenshot();
  11 | });
  12 | 
  13 | testWithThemes('Brush panorama with downsampled data', async ({ mountStory }) => {
  14 |   const component = await mountStory('www/Panorama/Downsampled');
  15 |   await expect(component).toHaveScreenshot();
  16 | });
  17 | 
```