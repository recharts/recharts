import * as React from 'react';
import { act } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { createSelectorTestCase, rechartsTestRender } from '../helper/createSelectorTestCase';
import { Bar, BarChart, BarStack, matchByDataKey, RechartsThemeProvider, XAxis, YAxis } from '../../src';
import { getAllBars } from '../helper/expectBars';
import { PageData } from '../_data';
import { inflateRadius, useBarStackClipPathUrl, useStackId } from '../../src/cartesian/BarStack';
import { expectLastCalledWith } from '../helper/expectLastCalledWith';
import { assertNotNull } from '../helper/assertNotNull';

type ExpectedClipRect = {
  x: number;
  y: number;
  width: number;
  height: number;
  radius: string;
};

function expectBarStackClipRects(container: Element, expectedRects: ReadonlyArray<ExpectedClipRect>) {
  assertNotNull(container);
  const clipRects = container.querySelectorAll('[id^="recharts-bar-stack-clip-path"] path.recharts-rectangle');
  expect(clipRects).toHaveLength(expectedRects.length);
  clipRects.forEach((clipRect, index) => {
    const expected = expectedRects[index];
    expect(Number(clipRect.getAttribute('x')), `x of clip rect ${index}`).toBeCloseTo(expected.x, 4);
    expect(Number(clipRect.getAttribute('y')), `y of clip rect ${index}`).toBeCloseTo(expected.y, 4);
    expect(Number(clipRect.getAttribute('width')), `width of clip rect ${index}`).toBeCloseTo(expected.width, 4);
    expect(Number(clipRect.getAttribute('height')), `height of clip rect ${index}`).toBeCloseTo(expected.height, 4);
    expect(clipRect.getAttribute('radius'), `radius of clip rect ${index}`).toBe(expected.radius);
  });
}

/*
 * Union of the `uv` + `pv` stack rectangles in a 200x200 BarChart with PageData.
 * Same numbers as in test/state/selectors/barStackSelectors.spec.tsx.
 */
const stackRects200x200 = [
  { x: 8.166666666666668, y: 141.8, width: 11, height: 53.19999999999999 },
  { x: 39.833333333333336, y: 102.52699999999999, width: 11, height: 92.47300000000001 },
  { x: 71.50000000000001, y: 162.738, width: 11, height: 32.262 },
  { x: 103.16666666666667, y: 5, width: 11, height: 190 },
  { x: 134.83333333333334, y: 115.466, width: 11, height: 79.534 },
  { x: 166.5, y: 100.209, width: 11, height: 94.791 },
] as const;

describe('BarStack', () => {
  it.each(['horizontal', 'vertical'] as const)(
    'does not clip an exiting %s bar to the category that took its data index',
    async layout => {
      const base = [
        { month: 'Jan', sales: 10 },
        { month: 'Feb', sales: 10 },
        { month: 'Mar', sales: 10 },
      ];
      const data = [
        { month: 'Jan', sales: 15, fill: 'orange' },
        { month: 'Mar', sales: 5, fill: 'teal' },
      ];
      const renderTestCase = createSelectorTestCase(() => {
        const [sales, setSales] = React.useState(data);
        return (
          <>
            <button type="button" onClick={() => setSales(data.slice(1))}>
              Remove January
            </button>
            <BarChart width={300} height={300} layout={layout}>
              {layout === 'horizontal' ? (
                <XAxis dataKey="month" allowDuplicatedCategory={false} />
              ) : (
                <XAxis type="number" domain={[0, 30]} />
              )}
              {layout === 'horizontal' ? (
                <YAxis domain={[0, 30]} />
              ) : (
                <YAxis type="category" dataKey="month" allowDuplicatedCategory={false} />
              )}
              <BarStack radius={8}>
                <Bar data={base} dataKey="sales" isAnimationActive={false} />
                <Bar data={sales} dataKey="sales" isAnimationActive animationMatchBy={matchByDataKey('month')} />
              </BarStack>
            </BarChart>
          </>
        );
      });
      const { container, animationManager } = renderTestCase();
      await animationManager.completeAnimation();
      const button = container.querySelector('button');
      assertNotNull(button);
      act(() => button.click());
      await animationManager.setAnimationProgress(0.5);

      const exiting = container.querySelector('path[fill="orange"]');
      assertNotNull(exiting);
      const dimension = layout === 'horizontal' ? 'height' : 'width';
      expect(Number(exiting.getAttribute(dimension))).toBeGreaterThan(0);
      expect(exiting.closest('.recharts-bar-rectangle')).not.toHaveAttribute('clip-path');
      const clips = container.querySelectorAll('[id^="recharts-bar-stack-clip-path"]');
      expect(container.querySelector('path[fill="teal"]')?.closest('.recharts-bar-rectangle')).toHaveAttribute(
        'clip-path',
        `url(#${clips[2].id})`,
      );
      await animationManager.completeAnimation();
      expect(container.querySelector('path[fill="orange"]')).toBeNull();
    },
  );

  it.each(['horizontal', 'vertical'] as const)(
    'clips each %s stack by category when Bars have their own data in different orders',
    layout => {
      const online = [
        { month: 'Jan', sales: 40 },
        { month: 'Feb', sales: 30 },
        { month: 'Mar', sales: 20 },
      ];
      const inStore = [
        { month: 'Mar', sales: 25 },
        { month: 'Jan', sales: 20 },
      ];
      const { container } = rechartsTestRender(
        <BarChart width={300} height={300} layout={layout} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
          {layout === 'horizontal' ? (
            <XAxis dataKey="month" allowDuplicatedCategory={false} hide />
          ) : (
            <XAxis type="number" domain={[0, 100]} hide />
          )}
          {layout === 'horizontal' ? (
            <YAxis domain={[0, 100]} hide />
          ) : (
            <YAxis type="category" dataKey="month" allowDuplicatedCategory={false} hide />
          )}
          <BarStack radius={20}>
            <Bar data={online} dataKey="sales" isAnimationActive={false} />
            <Bar data={inStore} dataKey="sales" isAnimationActive={false} />
          </BarStack>
        </BarChart>,
      );

      const clips = container.querySelectorAll('[id^="recharts-bar-stack-clip-path"]');
      expect(clips).toHaveLength(3);
      const dimension = layout === 'horizontal' ? 'height' : 'width';
      // At 3 pixels per unit, the three stacks total 60, 30 and 45 units.
      expect(Array.from(clips, clip => Number(clip.querySelector('path')?.getAttribute(dimension)))).toEqual([
        180, 90, 135,
      ]);
      expect(Array.from(getAllBars(container), bar => bar.getAttribute('clip-path'))).toEqual(
        [0, 1, 2, 2, 0].map(row => `url(#${clips[row].id})`),
      );
    },
  );

  describe('when stackId is provided explicitly', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <BarChart width={100} height={100} data={PageData}>
        <BarStack stackId="custom-stack" radius={50}>
          <Bar dataKey="uv" />
          <Bar dataKey="pv" />
          {children}
        </BarStack>
      </BarChart>
    ));

    it('should expose stackId prop via a hook', () => {
      const { spy } = renderTestCase(() => useStackId(undefined));
      expectLastCalledWith(spy, 'custom-stack');
    });

    it('should prefer context stackId over child', () => {
      const { spy } = renderTestCase(() => useStackId('child-stack'));
      expectLastCalledWith(spy, 'custom-stack');
    });

    it('should return clip path URL from a hook', () => {
      const { spy } = renderTestCase(() => useBarStackClipPathUrl(7));
      expectLastCalledWith(spy, 'url(#recharts-bar-stack-clip-path-custom-stack-7)');
    });
  });

  describe('when stackId is autogenerated', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <BarChart width={100} height={100} data={PageData}>
        <BarStack radius={50}>
          <Bar dataKey="uv" />
          <Bar dataKey="pv" />
          {children}
        </BarStack>
      </BarChart>
    ));

    it('should expose stackId prop via a hook', () => {
      const { spy } = renderTestCase(() => useStackId(undefined));
      const expectedStackIdPrefix = 'recharts-bar-stack-';
      expectLastCalledWith(spy, expect.stringContaining(expectedStackIdPrefix));
    });

    it('should prefer context stackId over child', () => {
      const { spy } = renderTestCase(() => useStackId('child-stack'));
      const expectedStackIdPrefix = 'recharts-bar-stack-';
      expectLastCalledWith(spy, expect.stringContaining(expectedStackIdPrefix));
    });

    it('should return clip path URL from a hook', () => {
      const { spy } = renderTestCase(() => useBarStackClipPathUrl(7));
      const expectedStackIdPrefix = 'url(#recharts-bar-stack-clip-path-';
      expectLastCalledWith(spy, expect.stringContaining(expectedStackIdPrefix));
    });
  });

  describe('clipPath when bars have a stroke', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <BarChart width={200} height={200} data={PageData}>
        <BarStack stackId="stroked-stack" radius={8}>
          <Bar dataKey="uv" strokeWidth={6} isAnimationActive={false} />
          <Bar dataKey="pv" strokeWidth={4} isAnimationActive={false} />
          {children}
        </BarStack>
        <Bar dataKey="amt" isAnimationActive={false} />
      </BarChart>
    ));

    it('should expand the clip path by half of the largest strokeWidth so the stroke is not clipped', () => {
      const { container } = renderTestCase();
      /*
       * Half of an SVG stroke is painted outside the shape, so the clip path
       * must grow by half of the largest strokeWidth in the stack: 6 / 2 = 3.
       */
      expectBarStackClipRects(
        container,
        stackRects200x200.map(rect => ({
          x: rect.x - 3,
          y: rect.y - 3,
          width: rect.width + 6,
          height: rect.height + 6,
          radius: '11',
        })),
      );
    });
  });

  describe('clipPath when bars have no stroke', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <BarChart width={200} height={200} data={PageData}>
        <BarStack stackId="unstroked-stack" radius={8}>
          <Bar dataKey="uv" isAnimationActive={false} />
          <Bar dataKey="pv" isAnimationActive={false} />
          {children}
        </BarStack>
        <Bar dataKey="amt" isAnimationActive={false} />
      </BarChart>
    ));

    it('should clip exactly on the union of the stack rectangles', () => {
      const { container } = renderTestCase();
      expectBarStackClipRects(
        container,
        stackRects200x200.map(rect => ({ ...rect, radius: '8' })),
      );
    });
  });

  describe('clipPath when strokeWidth comes from theme', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <RechartsThemeProvider
        value={{
          graphicalItems: [{ strokeWidth: 6 }],
        }}
      >
        <BarChart width={200} height={200} data={PageData}>
          <BarStack stackId="themed-stack" radius={8}>
            <Bar dataKey="uv" isAnimationActive={false} />
            <Bar dataKey="pv" isAnimationActive={false} />
            {children}
          </BarStack>
          <Bar dataKey="amt" isAnimationActive={false} />
        </BarChart>
      </RechartsThemeProvider>
    ));

    it('should expand the clip path by half of the largest theme strokeWidth so the stroke is not clipped', () => {
      const { container } = renderTestCase();
      /*
       * The theme sets strokeWidth 6 for every Bar, so the clip path
       * must grow by half of it: 6 / 2 = 3 in every direction.
       */
      expectBarStackClipRects(
        container,
        stackRects200x200.map(rect => ({
          x: rect.x - 3,
          y: rect.y - 3,
          width: rect.width + 6,
          height: rect.height + 6,
          radius: '11',
        })),
      );
    });
  });

  describe('inflateRadius', () => {
    it('should return the same radius when inflation is 0', () => {
      expect(inflateRadius(8, 0)).toBe(8);
      const corners: [number, number, number, number] = [1, 2, 3, 4];
      expect(inflateRadius(corners, 0)).toBe(corners);
    });

    it('should grow a numeric radius', () => {
      expect(inflateRadius(8, 3)).toBe(11);
    });

    it('should keep a zero radius square', () => {
      expect(inflateRadius(0, 3)).toBe(0);
    });

    it('should grow only the rounded corners of an array radius', () => {
      expect(inflateRadius([8, 0, 4, 0], 3)).toEqual([11, 0, 7, 0]);
    });
  });

  describe('in chart without BarStack', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <BarChart width={100} height={100} data={PageData}>
        <Bar dataKey="uv" />
        <Bar dataKey="pv" />
        {children}
      </BarChart>
    ));

    it('should return undefined stackId from a hook', () => {
      const { spy } = renderTestCase(() => useStackId(undefined));
      expectLastCalledWith(spy, undefined);
    });

    it('should return child stackId from a hook', () => {
      const { spy } = renderTestCase(() => useStackId('child-stack'));
      expectLastCalledWith(spy, 'child-stack');
    });

    it('should return undefined clip path URL from a hook', () => {
      const { spy } = renderTestCase(() => useBarStackClipPathUrl(7));
      expectLastCalledWith(spy, undefined);
    });
  });
});
