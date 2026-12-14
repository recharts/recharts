# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/theme/TextTheme.spec-vr.tsx >> Text theme
- Location: test-vr/tests/theme/TextTheme.spec-vr.tsx:3:1

# Error details

```
Error: expect(locator).toHaveScreenshot(expected) failed

Locator: locator('#root').locator(':scope > *').first()
  147 pixels (ratio 0.01 of all image pixels) are different.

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
  - 147 pixels (ratio 0.01 of all image pixels) are different.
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
  - 147 pixels (ratio 0.01 of all image pixels) are different.

```

# Page snapshot

```yaml
- generic [ref=f248e3]:
  - generic [ref=f248e4]:
    - heading "Default text" [level=2] [ref=f248e5]
    - img [ref=f248e6]:
      - generic [ref=f248e7]: Default text
      - generic [ref=f248e8]: Explicit style
  - generic [ref=f248e9]:
    - heading "Text with custom theme" [level=2] [ref=f248e10]
    - img [ref=f248e11]:
      - generic [ref=f248e12]: Default text
      - generic [ref=f248e13]: Explicit style
  - generic [ref=f248e14]:
    - heading "Text with emptyTheme" [level=2] [ref=f248e15]
    - img [ref=f248e16]:
      - generic [ref=f248e17]: Default text
      - generic [ref=f248e18]: Explicit style
```

# Test source

```ts
  1 | import { expect, testWithThemes } from '../fixtures';
  2 | 
  3 | testWithThemes('Text theme', async ({ mountStory }) => {
  4 |   const component = await mountStory('theme/TextTheme/TextThemeExamples');
> 5 |   await expect(component).toHaveScreenshot();
    |                           ^ Error: expect(locator).toHaveScreenshot(expected) failed
  6 | });
  7 | 
```