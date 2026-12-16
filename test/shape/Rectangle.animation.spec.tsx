import React from 'react';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { act } from '@testing-library/react';
import { Rectangle, Surface } from '../../src';
import { createSelectorTestCase } from '../helper/createSelectorTestCase';
import { trim } from '../helper/trim';
import { mockGetTotalLength, restoreMockGetTotalLength } from '../helper/mockGetTotalLength';
import { assertNotNull } from '../helper/assertNotNull';
import { MockAnimationManager } from '../animation/MockProgressAnimationManager';

function getFirstRect(container: Element) {
  const rects = container.querySelectorAll('.recharts-rectangle');
  expect(rects).toHaveLength(1);
  const rect = rects[0];
  assertNotNull(rect);
  return rect;
}

function getRectPath(container: Element) {
  assertNotNull(container);
  const rect = getFirstRect(container);
  expect(rect).toHaveAttribute('d');
  return trim(rect.getAttribute('d'));
}

function getStyle(container: Element): string | null {
  assertNotNull(container);
  const rect = getFirstRect(container);
  expect(rect).toHaveAttribute('style');
  return rect.getAttribute('style');
}

const expectedPathBeforeWidthChange =
  'M 50,54 A 4,4,0,0,1,54,50 L 126,50 A 4,4,0,0,1,130,54 L 130,146 A 4,4,0,0,1,126,150 L 54,150 A 4,4,0,0,1,50,146 Z';

const expectedPathAfterWidthChange =
  'M 50,54 A 4,4,0,0,1,54,50 L 146,50 A 4,4,0,0,1,150,54 L 150,146 A 4,4,0,0,1,146,150 L 54,150 A 4,4,0,0,1,50,146 Z';

async function expectPathDoesNotAnimate(container: HTMLElement, animationManager: MockAnimationManager) {
  const initialPath = getRectPath(container);
  expect(initialPath).toBe(expectedPathBeforeWidthChange);
  expect(getRectPath(container)).toBe(initialPath);

  await animationManager.setAnimationProgress(0.1);
  expect(getRectPath(container)).toBe(initialPath);

  await animationManager.setAnimationProgress(0.5);
  expect(getRectPath(container)).toBe(initialPath);

  await animationManager.setAnimationProgress(1);
  expect(getRectPath(container)).toBe(initialPath);
}

async function expectAnimatedPath(
  container: HTMLElement,
  animationManager: MockAnimationManager,
): Promise<ReadonlyArray<string>> {
  const initialPath = getRectPath(container);
  assertNotNull(initialPath);

  const allPaths: string[] = [];
  allPaths.push(initialPath);

  for (let i = 0.1; i <= 1; i += 0.3) {
    // eslint-disable-next-line no-await-in-loop
    await animationManager.setAnimationProgress(i);
    const currentPath = getRectPath(container);
    assertNotNull(currentPath);
    // expect(allPaths).not.toContain(currentPath);
    allPaths.push(currentPath);
  }

  await animationManager.completeAnimation();
  const finalPath = getRectPath(container);
  // expect(finalPath).toBe(expectedPathAfterWidthChange);
  expect(allPaths[allPaths.length - 1]).toEqual(finalPath);

  return allPaths;
}

function expectNoStrokeDasharray(container: Element) {
  const rect = getFirstRect(container);
  const style = rect.getAttribute('style');
  expect(style).toBe(null);
}

async function expectAnimatedStrokeDasharray(container: HTMLElement, animationManager: MockAnimationManager) {
  const initialStyle = getStyle(container);

  const allStyles: Array<string | null> = [];
  allStyles.push(initialStyle);

  await animationManager.setAnimationProgress(0.1);
  const currentStyle = getStyle(container);
  allStyles.push(currentStyle);

  return allStyles;
}

function RectangleTestCase({
  isAnimationActive,
  isUpdateAnimationActive,
  children,
}: {
  isAnimationActive: boolean;
  isUpdateAnimationActive: boolean;
  children: React.ReactNode;
}) {
  const [width, setWidth] = React.useState(80);
  return (
    <>
      <button type="button" onClick={() => setWidth(w => (w === 100 ? 80 : 100))}>
        Change width
      </button>
      <Surface width={400} height={400}>
        <Rectangle
          x={50}
          y={50}
          width={width}
          height={100}
          radius={4}
          fill="#ff7300"
          isAnimationActive={isAnimationActive}
          isUpdateAnimationActive={isUpdateAnimationActive}
        />
        {children}
      </Surface>
    </>
  );
}

function rectangleTestCase({
  isAnimationActive,
  isUpdateAnimationActive,
}: {
  isAnimationActive: boolean;
  isUpdateAnimationActive: boolean;
}) {
  return createSelectorTestCase(({ children }) => (
    <RectangleTestCase isUpdateAnimationActive={isUpdateAnimationActive} isAnimationActive={isAnimationActive}>
      {children}
    </RectangleTestCase>
  ));
}

async function prime(container: HTMLElement) {
  const button = container.querySelector('button');
  assertNotNull(button);
  act(() => button.click());
}

describe('Rectangle animation', () => {
  beforeAll(() => {
    mockGetTotalLength(1234);
  });

  afterAll(() => {
    restoreMockGetTotalLength();
  });

  describe.each([{ isAnimationActive: false, isUpdateAnimationActive: false }])(
    'isAnimationActive=$isAnimationActive, isUpdateAnimationActive=$isUpdateAnimationActive',
    params => {
      const renderTestCase = rectangleTestCase(params);

      describe('initial render', () => {
        it('should render the rectangle without initial animation', () => {
          const { animationManager } = renderTestCase();
          expect(animationManager.isAnimating()).toBe(false);
        });

        it('should render rectangle path without initial animation', () => {
          const { container } = renderTestCase();
          expect(getRectPath(container)).toBe(expectedPathBeforeWidthChange);
        });

        it('should not add stroke-dasharray style', () => {
          const { container } = renderTestCase();
          expectNoStrokeDasharray(container);
        });
      });

      describe('when width changes', () => {
        it('should not animate anything', async () => {
          const { container, animationManager } = renderTestCase();
          await prime(container);
          expect(animationManager.isAnimating()).toBe(false);
        });

        it('should change the rectangle path immediately', async () => {
          const { container } = renderTestCase();
          await prime(container);
          expect(getRectPath(container)).toBe(expectedPathAfterWidthChange);
        });

        it('should not add stroke-dasharray style', async () => {
          const { container } = renderTestCase();
          await prime(container);
          expectNoStrokeDasharray(container);
        });
      });
    },
  );

  describe.each([{ isAnimationActive: false, isUpdateAnimationActive: true }])(
    'isAnimationActive=$isAnimationActive, isUpdateAnimationActive=$isUpdateAnimationActive',
    params => {
      const renderTestCase = rectangleTestCase(params);

      describe('initial render', () => {
        it('should render the rectangle without animation', () => {
          const { animationManager } = renderTestCase();
          expect(animationManager.isAnimating()).toBe(false);
        });

        it('should render rectangle path without initial animation', () => {
          const { container } = renderTestCase();
          expect(getRectPath(container)).toBe(expectedPathBeforeWidthChange);
        });

        it('should not animate stroke-dasharray property', () => {
          const { container } = renderTestCase();
          expect(getStyle(container)).toEqual('stroke-dasharray: 1234px 1234px;');
        });
      });

      describe('when width changes', () => {
        it('should animate', async () => {
          const { container, animationManager } = renderTestCase();
          await prime(container);
          expect(animationManager.isAnimating()).toBe(true);
        });

        it('should animate the rectangle path', async () => {
          const { container, animationManager } = renderTestCase();
          await prime(container);
          expect(await expectAnimatedPath(container, animationManager)).toEqual([
            'M 50,54 A 4,4,0,0,1,54,50 L 126,50 A 4,4,0,0,1,130,54 L 130,146 A 4,4,0,0,1,126,150 L 54,150 A 4,4,0,0,1,50,146 Z',
            'M 50,54 A 4,4,0,0,1,54,50 L 127.8959,50 A 4,4,0,0,1,131.8959,54 L 131.8959,146 A 4,4,0,0,1,127.8959,150 L 54,150 A 4,4,0,0,1,50,146 Z',
            'M 50,54 A 4,4,0,0,1,54,50 L 139.6508,50 A 4,4,0,0,1,143.6508,54 L 143.6508,146 A 4,4,0,0,1,139.6508,150 L 54,150 A 4,4,0,0,1,50,146 Z',
            'M 50,54 A 4,4,0,0,1,54,50 L 144.8153,50 A 4,4,0,0,1,148.8153,54 L 148.8153,146 A 4,4,0,0,1,144.8153,150 L 54,150 A 4,4,0,0,1,50,146 Z',
            'M 50,54 A 4,4,0,0,1,54,50 L 146,50 A 4,4,0,0,1,150,54 L 150,146 A 4,4,0,0,1,146,150 L 54,150 A 4,4,0,0,1,50,146 Z',
          ]);
        });

        it('should not animate stroke-dasharray property', () => {
          const { container } = renderTestCase();
          expect(getStyle(container)).toEqual('stroke-dasharray: 1234px 1234px;');
        });
      });

      describe('when only radius changes', () => {
        function RadiusTestCase({
          children,
          x = 50,
          y = 50,
          width = 80,
          height = 100,
        }: {
          children: React.ReactNode;
          x?: number;
          y?: number;
          width?: number;
          height?: number;
        }) {
          const [radius, setRadius] = React.useState(4);
          return (
            <>
              <button type="button" onClick={() => setRadius(r => (r === 4 ? 10 : 4))}>
                Change radius
              </button>
              <Surface width={400} height={400}>
                <Rectangle
                  x={x}
                  y={y}
                  width={width}
                  height={height}
                  radius={radius}
                  fill="#ff7300"
                  isAnimationActive={false}
                  isUpdateAnimationActive
                />
                {children}
              </Surface>
            </>
          );
        }

        const renderRadiusTestCase = createSelectorTestCase(({ children }) => (
          <RadiusTestCase>{children}</RadiusTestCase>
        ));

        it('should update the path immediately without starting an animation', async () => {
          const { container, animationManager } = renderRadiusTestCase();
          expect(animationManager.isAnimating()).toBe(false);

          await prime(container);
          expect(animationManager.isAnimating()).toBe(false);
          expect(getRectPath(container)).toBe(
            'M 50,60 A 10,10,0,0,1,60,50 L 120,50 A 10,10,0,0,1,130,60 L 130,140 A 10,10,0,0,1,120,150 L 60,150 A 10,10,0,0,1,50,140 Z',
          );
        });

        it('should update the path immediately without starting an animation when the geometry is fractional', async () => {
          const renderFractionalRadiusTestCase = createSelectorTestCase(({ children }) => (
            <RadiusTestCase x={50.123456} y={50.654321} width={80.123456} height={100.987654}>
              {children}
            </RadiusTestCase>
          ));
          const { container, animationManager } = renderFractionalRadiusTestCase();
          expect(animationManager.isAnimating()).toBe(false);

          const initialPath = getRectPath(container);

          await prime(container);
          /*
           * The animation frame values are rounded to four decimals, so a fractional geometry must not
           * be mistaken for a geometry change - otherwise a radius-only update starts a no-op animation.
           */
          expect(animationManager.isAnimating()).toBe(false);
          expect(getRectPath(container)).not.toBe(initialPath);
        });
      });

      describe('when an unrelated prop changes during a geometry animation', () => {
        function UnrelatedPropTestCase({ children }: { children: React.ReactNode }) {
          const [width, setWidth] = React.useState(80);
          const [fill, setFill] = React.useState('#ff7300');
          return (
            <>
              <button type="button" onClick={() => setWidth(w => (w === 100 ? 80 : 100))}>
                Change width
              </button>
              <button type="button" onClick={() => setFill(f => (f === '#ff7300' ? '#0000ff' : '#ff7300'))}>
                Change fill
              </button>
              <Surface width={400} height={400}>
                <Rectangle
                  x={50}
                  y={50}
                  width={width}
                  height={100}
                  radius={4}
                  fill={fill}
                  isAnimationActive={false}
                  isUpdateAnimationActive
                />
                {children}
              </Surface>
            </>
          );
        }

        const renderUnrelatedPropTestCase = createSelectorTestCase(({ children }) => (
          <UnrelatedPropTestCase>{children}</UnrelatedPropTestCase>
        ));

        it('should keep animating instead of jumping to the target', async () => {
          const { container, animationManager } = renderUnrelatedPropTestCase();
          await prime(container);
          expect(animationManager.isAnimating()).toBe(true);

          await animationManager.setAnimationProgress(0.5);
          const pathBeforeUnrelatedRender = getRectPath(container);
          expect(pathBeforeUnrelatedRender).not.toBe(expectedPathAfterWidthChange);

          const changeFillButton = container.querySelectorAll('button')[1];
          assertNotNull(changeFillButton);
          act(() => changeFillButton.click());

          // the unrelated render must not switch the animation off, nor rebase its start
          expect(animationManager.isAnimating()).toBe(true);
          expect(getRectPath(container)).toBe(pathBeforeUnrelatedRender);

          await animationManager.setAnimationProgress(0.75);
          expect(getRectPath(container)).not.toBe(expectedPathAfterWidthChange);

          await animationManager.completeAnimation();
          expect(getRectPath(container)).toBe(expectedPathAfterWidthChange);
        });

        it('should stop animating unrelated renders once the geometry animation is over', async () => {
          const { container, animationManager } = renderUnrelatedPropTestCase();
          await prime(container);
          await animationManager.completeAnimation();
          expect(getRectPath(container)).toBe(expectedPathAfterWidthChange);

          const changeFillButton = container.querySelectorAll('button')[1];
          assertNotNull(changeFillButton);
          act(() => changeFillButton.click());

          expect(animationManager.isAnimating()).toBe(false);
          expect(getRectPath(container)).toBe(expectedPathAfterWidthChange);
        });

        /*
         * `radius` is part of the animation id, so changing it mid-animation remounts JavascriptAnimate.
         * The geometry transition must survive that remount instead of snapping to its target.
         */
        const expectedPathAfterWidthAndRadiusChange =
          'M 50,60 A 10,10,0,0,1,60,50 L 140,50 A 10,10,0,0,1,150,60 L 150,140 A 10,10,0,0,1,140,150 L 60,150 A 10,10,0,0,1,50,140 Z';

        function RadiusWhileAnimatingTestCase({ children }: { children: React.ReactNode }) {
          const [width, setWidth] = React.useState(80);
          const [radius, setRadius] = React.useState(4);
          return (
            <>
              <button type="button" onClick={() => setWidth(w => (w === 100 ? 80 : 100))}>
                Change width
              </button>
              <button type="button" onClick={() => setRadius(r => (r === 4 ? 10 : 4))}>
                Change radius
              </button>
              <Surface width={400} height={400}>
                <Rectangle
                  x={50}
                  y={50}
                  width={width}
                  height={100}
                  radius={radius}
                  fill="#ff7300"
                  isAnimationActive={false}
                  isUpdateAnimationActive
                />
                {children}
              </Surface>
            </>
          );
        }

        const renderRadiusWhileAnimatingTestCase = createSelectorTestCase(({ children }) => (
          <RadiusWhileAnimatingTestCase>{children}</RadiusWhileAnimatingTestCase>
        ));

        it('should keep animating the geometry when radius changes mid-animation', async () => {
          const { container, animationManager } = renderRadiusWhileAnimatingTestCase();
          await prime(container);
          expect(animationManager.isAnimating()).toBe(true);
          await animationManager.setAnimationProgress(0.5);

          const changeRadiusButton = container.querySelectorAll('button')[1];
          assertNotNull(changeRadiusButton);
          act(() => changeRadiusButton.click());

          expect(animationManager.isAnimating()).toBe(true);
          expect(getRectPath(container)).not.toBe(expectedPathAfterWidthAndRadiusChange);

          await animationManager.completeAnimation();
          expect(getRectPath(container)).toBe(expectedPathAfterWidthAndRadiusChange);

          // and a radius-only update once everything is settled stays inactive
          act(() => changeRadiusButton.click());
          expect(animationManager.isAnimating()).toBe(false);
          expect(getRectPath(container)).toBe(expectedPathAfterWidthChange);
        });
      });
    },
  );

  describe('when the geometry changes by less than the rendered precision during a geometry animation', () => {
    function SubPrecisionWidthTestCase({ children }: { children: React.ReactNode }) {
      const [width, setWidth] = React.useState(80);
      return (
        <>
          <button type="button" onClick={() => setWidth(w => (w === 100 ? 80 : 100))}>
            Change width
          </button>
          <button type="button" onClick={() => setWidth(w => (w === 100 ? 100.000001 : 80.000001))}>
            Jitter width
          </button>
          <Surface width={400} height={400}>
            <Rectangle
              x={50}
              y={50}
              width={width}
              height={100}
              radius={4}
              fill="#ff7300"
              isAnimationActive={false}
              isUpdateAnimationActive
            />
            {children}
          </Surface>
        </>
      );
    }

    const renderSubPrecisionWidthTestCase = createSelectorTestCase(({ children }) => (
      <SubPrecisionWidthTestCase>{children}</SubPrecisionWidthTestCase>
    ));

    it('should not remount or jump the animation', async () => {
      const { container, animationManager } = renderSubPrecisionWidthTestCase();
      await prime(container);
      expect(animationManager.isAnimating()).toBe(true);
      await animationManager.setAnimationProgress(0.5);
      const pathHalfway = getRectPath(container);
      expect(pathHalfway).not.toBe(expectedPathBeforeWidthChange);
      const halfwayElement = getFirstRect(container);
      halfwayElement.setAttribute('data-halfway', 'true');

      const jitterButton = container.querySelectorAll('button')[1];
      assertNotNull(jitterButton);
      act(() => jitterButton.click());

      /*
       * The new width differs in the seventh decimal only, so it rounds to the same four decimals and
       * must not produce a new animation id - that would remount JavascriptAnimate and restart the
       * timeline. Keeping the same path element proves the animation was not remounted, and keeping
       * the same path proves the start geometry was not rebased to the painted frame.
       */
      expect(container.querySelector('[data-halfway]')).not.toBeNull();
      expect(getRectPath(container)).toBe(pathHalfway);
      expect(animationManager.isAnimating()).toBe(true);

      await animationManager.completeAnimation();
      expect(getRectPath(container)).toBe(expectedPathAfterWidthChange);
    });
  });

  describe('when the animation duration changes after a transition', () => {
    function DurationChangeTestCase({ children }: { children: React.ReactNode }) {
      const [width, setWidth] = React.useState(80);
      const [duration, setDuration] = React.useState(1000);
      return (
        <>
          <button type="button" onClick={() => setWidth(w => (w === 100 ? 80 : 100))}>
            Change width
          </button>
          <button type="button" onClick={() => setDuration(d => (d === 1000 ? 500 : 1000))}>
            Change duration
          </button>
          <Surface width={400} height={400}>
            <Rectangle
              x={50}
              y={50}
              width={width}
              height={100}
              radius={4}
              fill="#ff7300"
              animationDuration={duration}
              isAnimationActive
              isUpdateAnimationActive
            />
            {children}
          </Surface>
        </>
      );
    }

    const renderDurationChangeTestCase = createSelectorTestCase(({ children }) => (
      <DurationChangeTestCase>{children}</DurationChangeTestCase>
    ));

    it('should keep painting the target instead of replaying the transition', async () => {
      const { container, animationManager } = renderDurationChangeTestCase();
      await prime(container);
      await animationManager.completeAnimation();
      expect(getRectPath(container)).toBe(expectedPathAfterWidthChange);

      const changeDurationButton = container.querySelectorAll('button')[1];
      assertNotNull(changeDurationButton);
      act(() => changeDurationButton.click());

      /*
       * A new duration restarts the JavascriptAnimate controller, which publishes progress 0. The
       * timeline must then start from the frame painted at that point, not from the origin captured
       * when the transition began.
       */
      await animationManager.setAnimationProgress(0);
      expect(getRectPath(container)).toBe(expectedPathAfterWidthChange);
      await animationManager.completeAnimation();
      expect(getRectPath(container)).toBe(expectedPathAfterWidthChange);
    });

    it('should continue from the painted frame when the duration changes mid-transition', async () => {
      const { container, animationManager } = renderDurationChangeTestCase();
      await prime(container);
      await animationManager.setAnimationProgress(0.5);
      const pathHalfway = getRectPath(container);
      expect(pathHalfway).not.toBe(expectedPathBeforeWidthChange);
      expect(pathHalfway).not.toBe(expectedPathAfterWidthChange);

      const changeDurationButton = container.querySelectorAll('button')[1];
      assertNotNull(changeDurationButton);
      act(() => changeDurationButton.click());

      /*
       * JavascriptAnimate still renders its retained progress on the render that changes the
       * duration, then restarts the controller at progress 0. Both frames must paint the frame that
       * was visible before the change, without jumping to an interpolated width in between.
       */
      expect(getRectPath(container)).toBe(pathHalfway);
      await animationManager.setAnimationProgress(0);
      expect(getRectPath(container)).toBe(pathHalfway);

      await animationManager.completeAnimation();
      expect(getRectPath(container)).toBe(expectedPathAfterWidthChange);
    });
  });

  describe('when a height transition to zero stops being exactly zero mid-animation', () => {
    function ShrinkNudgeTestCase({ children }: { children: React.ReactNode }) {
      const [height, setHeight] = React.useState(50);
      return (
        <>
          <button type="button" onClick={() => setHeight(h => (h === 50 ? 0 : 50))}>
            Shrink height
          </button>
          <button type="button" onClick={() => setHeight(0.00001)}>
            Nudge height
          </button>
          <Surface width={400} height={400}>
            <Rectangle
              x={50}
              y={50}
              width={80}
              height={height}
              radius={4}
              fill="#ff7300"
              isAnimationActive={false}
              isUpdateAnimationActive
            />
            {children}
          </Surface>
        </>
      );
    }

    const renderShrinkNudgeTestCase = createSelectorTestCase(({ children }) => (
      <ShrinkNudgeTestCase>{children}</ShrinkNudgeTestCase>
    ));

    it('should not jump back to the original height when the end handler is removed', async () => {
      const { container, animationManager } = renderShrinkNudgeTestCase();
      const initialPath = getRectPath(container);
      await prime(container);
      expect(animationManager.isAnimating()).toBe(true);
      await animationManager.setAnimationProgress(0.5);
      const pathHalfway = getRectPath(container);
      expect(pathHalfway).not.toBe(initialPath);

      const nudgeButton = container.querySelectorAll('button')[1];
      assertNotNull(nudgeButton);
      act(() => nudgeButton.click());

      /*
       * `height={0.00001}` rounds to zero for the animation id but no longer counts as a zero
       * dimension, so the onAnimationEnd prop changes and JavascriptAnimate restarts its controller.
       * The progress-zero frame must start from the painted frame, not from the original height 50.
       */
      expect(getRectPath(container)).toBe(pathHalfway);
      await animationManager.setAnimationProgress(0);
      expect(getRectPath(container)).toBe(pathHalfway);

      await animationManager.completeAnimation();
      expect(getRectPath(container)).not.toBe(initialPath);
      expect(animationManager.isAnimating()).toBe(false);
    });
  });

  describe('when update animations are disabled during a geometry animation', () => {
    function ToggleUpdateAnimationTestCase({ children }: { children: React.ReactNode }) {
      const [width, setWidth] = React.useState(80);
      const [isUpdateAnimationActive, setIsUpdateAnimationActive] = React.useState(true);
      return (
        <>
          <button type="button" onClick={() => setWidth(w => (w === 100 ? 80 : 100))}>
            Change width
          </button>
          <button type="button" onClick={() => setIsUpdateAnimationActive(active => !active)}>
            Toggle update animation
          </button>
          <Surface width={400} height={400}>
            <Rectangle
              x={50}
              y={50}
              width={width}
              height={100}
              radius={4}
              fill="#ff7300"
              isAnimationActive={false}
              isUpdateAnimationActive={isUpdateAnimationActive}
            />
            {children}
          </Surface>
        </>
      );
    }

    const renderToggleUpdateAnimationTestCase = createSelectorTestCase(({ children }) => (
      <ToggleUpdateAnimationTestCase>{children}</ToggleUpdateAnimationTestCase>
    ));

    it('should not replay the transition from a stale frame when update animations come back', async () => {
      const { container, animationManager } = renderToggleUpdateAnimationTestCase();
      await prime(container);
      expect(animationManager.isAnimating()).toBe(true);
      await animationManager.setAnimationProgress(0.5);
      expect(getRectPath(container)).not.toBe(expectedPathAfterWidthChange);

      const toggleButton = container.querySelectorAll('button')[1];
      assertNotNull(toggleButton);
      act(() => toggleButton.click());

      // update animations are off, so the target geometry is painted directly
      expect(animationManager.isAnimating()).toBe(false);
      expect(getRectPath(container)).toBe(expectedPathAfterWidthChange);

      act(() => toggleButton.click());

      // and turning them back on must not resume from the stale intermediate frame
      expect(animationManager.isAnimating()).toBe(false);
      expect(getRectPath(container)).toBe(expectedPathAfterWidthChange);
    });
  });

  describe.each([{ isAnimationActive: true, isUpdateAnimationActive: false }])(
    'isAnimationActive=$isAnimationActive, isUpdateAnimationActive=$isUpdateAnimationActive',
    params => {
      const renderTestCase = rectangleTestCase(params);

      describe('initial render', () => {
        it('should render the rectangle without animation', () => {
          const { animationManager } = renderTestCase();
          // this is weird - the isAnimationActive is true! but there is no animation
          expect(animationManager.isAnimating()).toBe(false);
        });

        it('should render rectangle path without initial animation', () => {
          const { container } = renderTestCase();
          expect(getRectPath(container)).toBe(expectedPathBeforeWidthChange);
        });

        it('should not add stroke-dasharray style', () => {
          const { container } = renderTestCase();
          expectNoStrokeDasharray(container);
        });
      });

      describe('when width changes', () => {
        it('should not animate anything', async () => {
          const { container, animationManager } = renderTestCase();
          await prime(container);
          expect(animationManager.isAnimating()).toBe(false);
        });

        it('should change the rectangle path immediately', async () => {
          const { container } = renderTestCase();
          await prime(container);
          expect(getRectPath(container)).toBe(expectedPathAfterWidthChange);
        });

        it('should not add stroke-dasharray style', async () => {
          const { container } = renderTestCase();
          await prime(container);
          expectNoStrokeDasharray(container);
        });
      });
    },
  );

  describe.each([{ isAnimationActive: true, isUpdateAnimationActive: true }])(
    'isAnimationActive=$isAnimationActive, isUpdateAnimationActive=$isUpdateAnimationActive',
    params => {
      const renderTestCase = rectangleTestCase(params);

      describe('initial render', () => {
        it('should render the rectangle with animation', () => {
          const { animationManager } = renderTestCase();
          expect(animationManager.isAnimating()).toBe(true);
        });

        it('should render rectangle path, and do not change the path during the animation', async () => {
          const { container, animationManager } = renderTestCase();
          await expectPathDoesNotAnimate(container, animationManager);
        });

        it('should animate stroke-dasharray', async () => {
          const { container, animationManager } = renderTestCase();
          expect(await expectAnimatedStrokeDasharray(container, animationManager)).toEqual([
            'stroke-dasharray: 0px 1234px;',
            'stroke-dasharray: 1234px 1234px; transition: stroke-dasharray 1500ms;',
          ]);
        });
      });

      describe('when width changes', () => {
        it('should animate', async () => {
          const { container, animationManager } = renderTestCase();
          await prime(container);
          expect(animationManager.isAnimating()).toBe(true);
        });

        it('should animate the rectangle path', async () => {
          const { container, animationManager } = renderTestCase();
          await prime(container);
          // animation when the rectangle width increases
          expect(await expectAnimatedPath(container, animationManager)).toEqual([
            'M 50,54 A 4,4,0,0,1,54,50 L 126,50 A 4,4,0,0,1,130,54 L 130,146 A 4,4,0,0,1,126,150 L 54,150 A 4,4,0,0,1,50,146 Z',
            'M 50,54 A 4,4,0,0,1,54,50 L 127.8959,50 A 4,4,0,0,1,131.8959,54 L 131.8959,146 A 4,4,0,0,1,127.8959,150 L 54,150 A 4,4,0,0,1,50,146 Z',
            'M 50,54 A 4,4,0,0,1,54,50 L 139.6508,50 A 4,4,0,0,1,143.6508,54 L 143.6508,146 A 4,4,0,0,1,139.6508,150 L 54,150 A 4,4,0,0,1,50,146 Z',
            'M 50,54 A 4,4,0,0,1,54,50 L 144.8153,50 A 4,4,0,0,1,148.8153,54 L 148.8153,146 A 4,4,0,0,1,144.8153,150 L 54,150 A 4,4,0,0,1,50,146 Z',
            'M 50,54 A 4,4,0,0,1,54,50 L 146,50 A 4,4,0,0,1,150,54 L 150,146 A 4,4,0,0,1,146,150 L 54,150 A 4,4,0,0,1,50,146 Z',
          ]);
          await prime(container);
          // animation when the rectangle width decreases
          expect(await expectAnimatedPath(container, animationManager)).toEqual([
            'M 50,54 A 4,4,0,0,1,54,50 L 146,50 A 4,4,0,0,1,150,54 L 150,146 A 4,4,0,0,1,146,150 L 54,150 A 4,4,0,0,1,50,146 Z',
            'M 50,54 A 4,4,0,0,1,54,50 L 144.1041,50 A 4,4,0,0,1,148.1041,54 L 148.1041,146 A 4,4,0,0,1,144.1041,150 L 54,150 A 4,4,0,0,1,50,146 Z',
            'M 50,54 A 4,4,0,0,1,54,50 L 132.3492,50 A 4,4,0,0,1,136.3492,54 L 136.3492,146 A 4,4,0,0,1,132.3492,150 L 54,150 A 4,4,0,0,1,50,146 Z',
            'M 50,54 A 4,4,0,0,1,54,50 L 127.1847,50 A 4,4,0,0,1,131.1847,54 L 131.1847,146 A 4,4,0,0,1,127.1847,150 L 54,150 A 4,4,0,0,1,50,146 Z',
            'M 50,54 A 4,4,0,0,1,54,50 L 126,50 A 4,4,0,0,1,130,54 L 130,146 A 4,4,0,0,1,126,150 L 54,150 A 4,4,0,0,1,50,146 Z',
          ]);
        });

        it('should animate stroke-dasharray', async () => {
          const { container, animationManager } = renderTestCase();
          await prime(container);
          expect(await expectAnimatedStrokeDasharray(container, animationManager)).toEqual([
            'stroke-dasharray: 0px 1234px;',
            'stroke-dasharray: 1234px 1234px; transition: stroke-dasharray 1500ms;',
          ]);
        });
      });
    },
  );

  describe('when the height changes to zero', () => {
    function HeightTestCase({
      startHeight,
      isAnimationActive = true,
      isUpdateAnimationActive,
      children,
    }: {
      startHeight: number;
      isAnimationActive?: boolean;
      isUpdateAnimationActive: boolean;
      children: React.ReactNode;
    }) {
      const [height, setHeight] = React.useState(startHeight);
      return (
        <>
          <button type="button" onClick={() => setHeight(h => (h === 0 ? 100 : 0))}>
            Change height
          </button>
          <Surface width={400} height={400}>
            <Rectangle
              x={50}
              y={50}
              width={80}
              height={height}
              radius={0}
              fill="#ff7300"
              isAnimationActive={isAnimationActive}
              isUpdateAnimationActive={isUpdateAnimationActive}
            />
            {children}
          </Surface>
        </>
      );
    }

    function heightTestCase({
      startHeight,
      isAnimationActive = true,
      isUpdateAnimationActive,
    }: {
      startHeight: number;
      isAnimationActive?: boolean;
      isUpdateAnimationActive: boolean;
    }) {
      return createSelectorTestCase(({ children }) => (
        <HeightTestCase
          startHeight={startHeight}
          isAnimationActive={isAnimationActive}
          isUpdateAnimationActive={isUpdateAnimationActive}
        >
          {children}
        </HeightTestCase>
      ));
    }

    function countRectangles(container: Element): number {
      return container.querySelectorAll('.recharts-rectangle').length;
    }

    /*
     * The test case renders with radius={0}, so the path is always
     * "M 50,50 h 80 v {height} h -80 Z" and the height is the argument of the v command.
     */
    function getRectHeight(container: Element): number {
      const path = getRectPath(container);
      assertNotNull(path);
      const match = /v ([\d.-]+)/.exec(path);
      assertNotNull(match);
      return Number(match[1]);
    }

    it('should keep the rectangle rendered so that it can animate out', async () => {
      const renderTestCase = heightTestCase({ startHeight: 100, isUpdateAnimationActive: true });
      const { container } = renderTestCase();
      expect(countRectangles(container)).toBe(1);

      await prime(container);
      expect(countRectangles(container)).toBe(1);
    });

    it('should shrink the height through the animation and unmount the rectangle at the end', async () => {
      const renderTestCase = heightTestCase({ startHeight: 100, isUpdateAnimationActive: true });
      const { container, animationManager } = renderTestCase();
      expect(getRectHeight(container)).toBe(100);

      await prime(container);

      const heights: Array<number> = [getRectHeight(container)];
      for (const progress of [0.25, 0.5, 0.75]) {
        // eslint-disable-next-line no-await-in-loop
        await animationManager.setAnimationProgress(progress);
        heights.push(getRectHeight(container));
      }

      // the rectangle shrinks frame by frame instead of snapping straight to zero
      const [firstHeight, ...laterHeights] = heights;
      expect(firstHeight).toBe(100);
      laterHeights.forEach((currentHeight, index) => {
        expect(currentHeight).toBeLessThan(heights[index]);
        expect(currentHeight).toBeGreaterThanOrEqual(0);
      });
      expect(countRectangles(container)).toBe(1);

      // and it is gone once the animation is over
      await animationManager.completeAnimation();
      expect(countRectangles(container)).toBe(0);
    });

    it('should remove the rectangle immediately when isUpdateAnimationActive is false', async () => {
      const renderTestCase = heightTestCase({ startHeight: 100, isUpdateAnimationActive: false });
      const { container } = renderTestCase();
      expect(countRectangles(container)).toBe(1);

      await prime(container);
      expect(countRectangles(container)).toBe(0);
    });

    it('should render nothing when the height is zero on the initial render', () => {
      const renderTestCase = heightTestCase({ startHeight: 0, isUpdateAnimationActive: true });
      const { container } = renderTestCase();
      expect(countRectangles(container)).toBe(0);
    });

    it('should shrink to zero and unmount when isAnimationActive is false and isUpdateAnimationActive is true', async () => {
      const renderTestCase = heightTestCase({
        startHeight: 100,
        isAnimationActive: false,
        isUpdateAnimationActive: true,
      });
      const { container, animationManager } = renderTestCase();
      expect(animationManager.isAnimating()).toBe(false);
      expect(getRectHeight(container)).toBe(100);

      await prime(container);
      expect(animationManager.isAnimating()).toBe(true);
      await animationManager.setAnimationProgress(0.5);
      expect(getRectHeight(container)).toBeLessThan(100);
      expect(getRectHeight(container)).toBeGreaterThan(0);

      await animationManager.completeAnimation();
      expect(countRectangles(container)).toBe(0);
    });
  });
});
