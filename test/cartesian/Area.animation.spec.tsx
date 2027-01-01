import React, { ReactNode, useState } from 'react';
import { beforeEach, describe, expect, it } from 'vitest';
import { act } from '@testing-library/react';
import { createSelectorTestCase } from '../helper/createSelectorTestCase';
import { Area, AreaChart, AreaRevealShape, CartesianLayout, Legend, XAxis, YAxis } from '../../src';
import type { AnimationInterpolateFn, AreaPointItem, AreaProps, AreaRevealShapeProps } from '../../src';
import { PageData } from '../_data';
import { mockSequenceOfGetBoundingClientRect } from '../helper/mockGetBoundingClientRect';
import { expectAreaCurve, ExpectedArea } from '../helper/expectAreaCurve';
import { assertNotNull } from '../helper/assertNotNull';
import { ExpectedLabel, expectLabels } from '../helper/expectLabel';
import { MockAnimationManager } from '../animation/MockProgressAnimationManager';

function d(points: string): ExpectedArea {
  // Helper to build the expected area path string
  return { d: points };
}

function getAreaCurve(container: Element): Element {
  const curve = container.querySelector('.recharts-area-curve');
  assertNotNull(curve);
  return curve;
}

function getAreaCurveD(container: Element): string | null {
  return getAreaCurve(container).getAttribute('d');
}

function getAreaCurveDs(container: Element): ReadonlyArray<string> {
  return Array.from(container.querySelectorAll('.recharts-area-curve')).map(curve => curve.getAttribute('d') ?? '');
}

function extractPathCoordinates(path: string): ReadonlyArray<number> {
  return Array.from(path.matchAll(/-?\d+(?:\.\d+)?/g), match => Number(match[0]));
}

function expectPathToInterpolateLinearly(
  actualPath: string,
  startPath: string,
  endPath: string,
  animationElapsedTime: number,
): void {
  const actual = extractPathCoordinates(actualPath);
  const start = extractPathCoordinates(startPath);
  const end = extractPathCoordinates(endPath);

  expect(actual).toHaveLength(start.length);
  expect(start).toHaveLength(end.length);

  actual.forEach((value, index) => {
    const expectedValue = start[index] + (end[index] - start[index]) * animationElapsedTime;
    const difference = Math.abs(value - expectedValue);
    if (difference > 0.0005) {
      throw new Error(
        JSON.stringify({
          index,
          value,
          expectedValue,
          startValue: start[index],
          endValue: end[index],
          actualPath,
          startPath,
          endPath,
        }),
      );
    }
  });
}

const expectedUvLabels: ReadonlyArray<ExpectedLabel> = [
  {
    height: '0',
    offset: '5',
    textContent: '400',
    width: '0',
    x: '5',
    y: '5',
  },
  {
    height: '0',
    offset: '5',
    textContent: '300',
    width: '0',
    x: '23',
    y: '27.5',
  },
  {
    height: '0',
    offset: '5',
    textContent: '300',
    width: '0',
    x: '41',
    y: '27.5',
  },
  {
    height: '0',
    offset: '5',
    textContent: '200',
    width: '0',
    x: '59',
    y: '50',
  },
  {
    height: '0',
    offset: '5',
    textContent: '278',
    width: '0',
    x: '77',
    y: '32.45',
  },
  {
    height: '0',
    offset: '5',
    textContent: '189',
    width: '0',
    x: '95',
    y: '52.475',
  },
];

const expectedPvLabels: ReadonlyArray<ExpectedLabel> = [
  {
    height: '0',
    offset: '5',
    textContent: '2400',
    width: '0',
    x: '5',
    y: '73.4',
  },
  {
    height: '0',
    offset: '5',
    textContent: '4567',
    width: '0',
    x: '23',
    y: '53.897000000000006',
  },
  {
    height: '0',
    offset: '5',
    textContent: '1398',
    width: '0',
    x: '41',
    y: '82.41799999999999',
  },
  {
    height: '0',
    offset: '5',
    textContent: '9800',
    width: '0',
    x: '59',
    y: '6.8000000000000025',
  },
  {
    height: '0',
    offset: '5',
    textContent: '3908',
    width: '0',
    x: '77',
    y: '59.827999999999996',
  },
  {
    height: '0',
    offset: '5',
    textContent: '4800',
    width: '0',
    x: '95',
    y: '51.8',
  },
];

/*
 * Will assert that the area curve does not change during the animation.
 */
async function expectAreaCurveDoesNotChange(container: Element, animationManager: MockAnimationManager) {
  const initialPath = getAreaCurve(container).getAttribute('d');

  await animationManager.setAnimationProgress(0.1);
  expect(getAreaCurveD(container)).toBe(initialPath);

  await animationManager.setAnimationProgress(0.9);
  expect(getAreaCurveD(container)).toBe(initialPath);

  await animationManager.completeAnimation();
  expect(getAreaCurveD(container)).toBe(initialPath);
}

function getDotsX(container: Element) {
  return Array.from(container.querySelectorAll<SVGCircleElement>('circle.recharts-dot')).map(
    dot => dot.getAttribute('cx') || '',
  );
}

function getDotsY(container: Element) {
  return Array.from(container.querySelectorAll<SVGCircleElement>('circle.recharts-dot')).map(
    dot => dot.getAttribute('cy') || '',
  );
}

/*
 * When animating area dots in horizontal layout chart,
 * the Y coordinates of the dots should change,
 * but the X coordinates should remain the same.
 */
async function animatedHorizontalDots(
  container: Element,
  animationManager: MockAnimationManager,
): Promise<ReadonlyArray<string>> {
  const initialDotsX: ReadonlyArray<string> = getDotsX(container);
  // the Y coordinates of the dots should not change during the animation
  const initialDotsY: ReadonlyArray<string> = getDotsY(container);

  await animationManager.setAnimationProgress(0.1);
  const dotsX1 = getDotsX(container);
  expect(dotsX1).toEqual(initialDotsX);
  const dotsY1 = getDotsY(container);
  expect(dotsY1).not.toEqual(initialDotsY);

  await animationManager.setAnimationProgress(0.9);
  const dotsX2 = getDotsX(container);
  expect(dotsX2).toEqual(initialDotsX);
  const dotsY2 = getDotsY(container);
  expect(dotsY2).not.toEqual(dotsY1);

  await animationManager.setAnimationProgress(1);
  const dotsX3 = getDotsX(container);
  expect(dotsX3).toEqual(initialDotsX);
  const dotsY3 = getDotsY(container);
  expect(dotsY3).not.toEqual(dotsY2);

  await animationManager.completeAnimation();
  const finalXDots = getDotsX(container);
  expect(finalXDots).toEqual(initialDotsX);
  const finalYDots = getDotsY(container);
  expect(finalYDots).toEqual(dotsY3);

  return [initialDotsX.join(','), dotsY1.join(','), dotsY2.join(','), dotsY3.join(',')];
}

async function expectLabelsHideDuringAnimation(container: Element, animationManager: MockAnimationManager) {
  await animationManager.setAnimationProgress(0.1);
  expectLabels(container, []);

  await animationManager.setAnimationProgress(0.9);
  expectLabels(container, []);

  await animationManager.completeAnimation();
}

function getClipPathRect(container: Element) {
  const clipPathRect = container.querySelector('.recharts-area clipPath rect');
  assertNotNull(clipPathRect);
  return clipPathRect;
}

async function horizontalClipPathAnimation(
  container: Element,
  animationManager: MockAnimationManager,
): Promise<ReadonlyArray<string>> {
  const clipPathRect = getClipPathRect(container);
  const x = clipPathRect.getAttribute('x');
  const y = clipPathRect.getAttribute('y');
  const width1 = clipPathRect.getAttribute('width');
  assertNotNull(width1);
  const height = clipPathRect.getAttribute('height');

  await animationManager.setAnimationProgress(0.1);
  // all properties except width should remain the same
  expect(clipPathRect).toHaveAttribute('x', x);
  expect(clipPathRect).toHaveAttribute('y', y);
  expect(clipPathRect).toHaveAttribute('height', height);
  // width should grow
  const width2 = clipPathRect.getAttribute('width');
  assertNotNull(width2);
  expect(parseFloat(width2)).toBeGreaterThan(parseFloat(width1));

  await animationManager.setAnimationProgress(0.2);
  expect(clipPathRect).toHaveAttribute('x', x);
  expect(clipPathRect).toHaveAttribute('y', y);
  expect(clipPathRect).toHaveAttribute('height', height);
  const width3 = clipPathRect.getAttribute('width');
  assertNotNull(width3);
  expect(parseFloat(width3)).toBeGreaterThan(parseFloat(width2));

  await animationManager.setAnimationProgress(1);
  expect(clipPathRect).toHaveAttribute('x', x);
  expect(clipPathRect).toHaveAttribute('y', y);
  expect(clipPathRect).toHaveAttribute('height', height);
  const width4 = clipPathRect.getAttribute('width');
  assertNotNull(width4);
  expect(parseFloat(width4)).toBeGreaterThan(parseFloat(width3));

  await animationManager.completeAnimation();
  expect(clipPathRect).toHaveAttribute('x', x);
  expect(clipPathRect).toHaveAttribute('y', y);
  expect(clipPathRect).toHaveAttribute('height', height);
  expect(clipPathRect).toHaveAttribute('width', width4);

  return [width1, width2, width3, width4];
}

function assertClipPathNotPresent(container: Element) {
  const clipPath = container.querySelector('.recharts-area clipPath');
  expect(clipPath).toBeNull();
}

async function animatedPath(container: HTMLElement, animationManager: MockAnimationManager) {
  const d1 = getAreaCurveD(container);

  await animationManager.setAnimationProgress(0.1);
  const d2 = getAreaCurveD(container);
  expect(d2).not.toBe(d1);

  await animationManager.setAnimationProgress(0.9);
  const d3 = getAreaCurveD(container);
  expect(d3).not.toBe(d2);

  await animationManager.setAnimationProgress(1);
  const d4 = getAreaCurveD(container);
  expect(d4).not.toBe(d3);

  await animationManager.completeAnimation();
  const finalD = getAreaCurveD(container);
  expect(finalD).toBe(d4);

  return [d1, d2, d3, d4];
}

describe('Area animation', () => {
  beforeEach(() => {
    mockSequenceOfGetBoundingClientRect([
      { width: 0, height: 0, left: 0, top: 50 },
      { width: 50, height: 50, left: 0, top: 50 },
    ]);
  });

  describe('with isAnimationActive={false}', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <AreaChart data={PageData} width={100} height={100}>
        <Area dataKey="uv" isAnimationActive={false} />
        {children}
      </AreaChart>
    ));

    it('should render the area without animation', () => {
      const { container } = renderTestCase();
      expectAreaCurve(container, [d('M5,5L23,27.5L41,27.5L59,50L77,32.45L95,52.475')]);
    });
  });

  describe('initial animation with simple props', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <AreaChart data={PageData} width={100} height={100}>
        <Area dataKey="uv" animationEasing="linear" label />
        {children}
      </AreaChart>
    ));

    it('should start the area with fully generated path and do not change it during the animation', () => {
      const { container, animationManager } = renderTestCase();
      return expectAreaCurveDoesNotChange(container, animationManager);
    });

    it('should animate area left-to-right by extending a clip path', async () => {
      const { container, animationManager } = renderTestCase();

      expect(await horizontalClipPathAnimation(container, animationManager)).toEqual([
        '0',
        '9.000000000000002',
        '18',
        '90',
      ]);
    });

    it('should hide labels during the animation', async () => {
      const { container, animationManager } = renderTestCase();

      expectLabels(container, []);
      await expectLabelsHideDuringAnimation(container, animationManager);
      // after animation is done, labels should render
      expectLabels(container, expectedUvLabels);
    });
  });

  describe('when changing dataKey prop', () => {
    const MyTestCase = ({ children }: { children: ReactNode }) => {
      const [dataKey, setDataKey] = useState('uv');
      const changeDataKey = () => {
        setDataKey(prev => (prev === 'uv' ? 'pv' : 'uv'));
      };
      return (
        <div>
          <button type="button" onClick={changeDataKey}>
            Change dataKey
          </button>
          <AreaChart data={PageData} width={100} height={100}>
            <Area dataKey={dataKey} animationEasing="linear" dot label />
            {children}
          </AreaChart>
        </div>
      );
    };

    const renderTestCase = createSelectorTestCase(MyTestCase);

    describe('when interrupting the initial animation', () => {
      async function prime(container: HTMLElement, animationManager: MockAnimationManager) {
        await animationManager.setAnimationProgress(0.3);
        const button = container.querySelector('button');
        assertNotNull(button);
        expect(button).toBeInTheDocument();
        act(() => {
          button.click();
        });
      }

      it('should continue growing the clipPath rect where it left off', async () => {
        const { container, animationManager } = renderTestCase();
        await prime(container, animationManager);
        expect(getClipPathRect(container)).toHaveAttribute('width', '27');
        expect(await horizontalClipPathAnimation(container, animationManager)).toEqual(['27', '36', '45', '90']);
      });

      it('should not hide the area again when the next data change comes after the entrance', async () => {
        const { container, animationManager } = renderTestCase();
        await prime(container, animationManager);
        await animationManager.completeAnimation();
        const button = container.querySelector('button');
        assertNotNull(button);
        act(() => {
          button.click();
        });
        await animationManager.setAnimationProgress(0.1);
        expect(animationManager.isAnimating()).toBe(true);
        expect(container.querySelector('.recharts-area clipPath rect')).toBeNull();
      });

      it('should hide labels during the animation', async () => {
        const { container, animationManager } = renderTestCase();
        await prime(container, animationManager);
        await expectLabelsHideDuringAnimation(container, animationManager);
        expectLabels(container, expectedPvLabels);
      });

      it('should animate the area path', async () => {
        const { container, animationManager } = renderTestCase();
        await prime(container, animationManager);

        expect(await animatedPath(container, animationManager)).toEqual([
          'M5,5L23,27.5L41,27.5L59,50L77,32.45L95,52.475',
          'M5,11.84L23,30.14L41,32.992L59,45.68L77,35.188L95,52.408',
          'M5,66.56L23,51.257L41,76.926L59,11.12L77,57.09L95,51.868',
          'M5,73.4L23,53.897L41,82.418L59,6.8L77,59.828L95,51.8',
        ]);
      });

      it('should animate the dots', async () => {
        const { container, animationManager } = renderTestCase();
        await prime(container, animationManager);

        expect(await animatedHorizontalDots(container, animationManager)).toEqual([
          '5,23,41,59,77,95',
          '11.84,30.1397,32.9918,45.68,35.1878,52.4075',
          '66.56,51.2573,76.9262,11.12,57.0902,51.8675',
          '73.4,53.897000000000006,82.41799999999999,6.8000000000000025,59.827999999999996,51.8',
        ]);
      });
    });

    describe('when changing dataKey after the initial animation completed', () => {
      async function prime(container: HTMLElement, animationManager: MockAnimationManager) {
        await animationManager.completeAnimation();
        const button = container.querySelector('button');
        assertNotNull(button);
        expect(button).toBeInTheDocument();
        act(() => {
          button.click();
        });
      }

      it('should not modify the clip path when changing dataKey', async () => {
        const { container, animationManager } = renderTestCase();
        await prime(container, animationManager);

        assertClipPathNotPresent(container);
      });

      it('should animate the area path', async () => {
        const { container, animationManager } = renderTestCase();
        await prime(container, animationManager);

        expect(await animatedPath(container, animationManager)).toEqual([
          'M5,5L23,27.5L41,27.5L59,50L77,32.45L95,52.475',
          'M5,11.84L23,30.14L41,32.992L59,45.68L77,35.188L95,52.408',
          'M5,66.56L23,51.257L41,76.926L59,11.12L77,57.09L95,51.868',
          'M5,73.4L23,53.897L41,82.418L59,6.8L77,59.828L95,51.8',
        ]);
      });
    });
  });

  describe('when the Area has a key prop to force re-animation', () => {
    const MyTestCase = ({ children }: { children: ReactNode }) => {
      const [dataKey, setDataKey] = useState('uv');
      const changeDataKey = () => {
        setDataKey(prev => (prev === 'uv' ? 'pv' : 'uv'));
      };
      return (
        <div>
          <button type="button" onClick={changeDataKey}>
            Change dataKey
          </button>
          <AreaChart data={PageData} width={100} height={100}>
            <Area dataKey={dataKey} animationEasing="linear" key={dataKey} />
            {children}
          </AreaChart>
        </div>
      );
    };

    const renderTestCase = createSelectorTestCase(MyTestCase);

    async function prime(container: HTMLElement, animationManager: MockAnimationManager) {
      await animationManager.completeAnimation();
      const button = container.querySelector('button');
      assertNotNull(button);
      expect(button).toBeInTheDocument();
      act(() => {
        button.click();
      });
    }

    it('should not change the area path', async () => {
      const { container, animationManager } = renderTestCase();
      await prime(container, animationManager);

      return expectAreaCurveDoesNotChange(container, animationManager);
    });

    it('should animate clip path from the beginning', async () => {
      const { container, animationManager } = renderTestCase();
      await prime(container, animationManager);

      expect(await horizontalClipPathAnimation(container, animationManager)).toEqual([
        '0',
        '9.000000000000002',
        '18',
        '90',
      ]);
    });
  });

  describe('when the area element hides during the animation', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => {
      const [isVisible, setIsVisible] = useState(true);
      const toggleVisibility = () => {
        setIsVisible(prev => !prev);
      };
      return (
        <div>
          <button type="button" onClick={toggleVisibility}>
            Toggle visibility
          </button>
          <AreaChart data={PageData} width={100} height={100}>
            <Area dataKey="uv" animationEasing="linear" hide={!isVisible} />
            {children}
          </AreaChart>
        </div>
      );
    });

    async function prime(container: HTMLElement, animationManager: MockAnimationManager) {
      await animationManager.setAnimationProgress(0.3);
      const button = container.querySelector('button');
      assertNotNull(button);
      expect(button).toBeInTheDocument();
      act(() => {
        button.click();
      });

      expectAreaCurve(container, []);

      act(() => {
        button.click();
      });
    }

    it.fails('should not start any animations when the area element appears again', async () => {
      /*
       * There is a bug in Area where if the area element is displayed again after being hidden using the `hide` prop,
       * the area path will be animated from the beginning,
       * but the old points and new points are identical, so the path will not change.
       * Visually it looks like the area is not animated at all.
       */
      const { container, animationManager } = renderTestCase();
      await prime(container, animationManager);

      expect(animationManager.isAnimating()).toBe(false);
    });
  });

  describe('when changing animationDuration after the entrance', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => {
      const [duration, setDuration] = useState(1500);
      return (
        <div>
          <button type="button" onClick={() => setDuration(500)}>
            Change duration
          </button>
          <AreaChart data={PageData} width={100} height={100}>
            <Area dataKey="uv" animationEasing="linear" animationDuration={duration} />
            {children}
          </AreaChart>
        </div>
      );
    });

    it('should keep the whole area visible', async () => {
      const { container, animationManager } = renderTestCase();
      await animationManager.completeAnimation();
      const button = container.querySelector('button');
      assertNotNull(button);
      act(() => {
        button.click();
      });
      await animationManager.setAnimationProgress(0.1);
      expect(animationManager.isAnimating()).toBe(true);
      expect(container.querySelector('.recharts-area clipPath rect')).toBeNull();
    });
  });

  describe('reveal of the default shape', () => {
    const renderTestCase = (
      areaProps: Pick<AreaProps<unknown, number>, 'shape' | 'animationEasing'>,
      datasets = [PageData, [...PageData]],
    ) => {
      const { container, animationManager } = createSelectorTestCase(({ children }) => {
        const [step, setStep] = useState(0);
        return (
          <div>
            <button type="button" onClick={() => setStep(step + 1)}>
              Change data
            </button>
            <AreaChart data={datasets[step]} width={100} height={100}>
              <Area dataKey="uv" animationEasing="linear" {...areaProps} />
              {children}
            </AreaChart>
          </div>
        );
      })();
      const changeData = () => {
        const button = container.querySelector('button');
        assertNotNull(button);
        act(() => {
          button.click();
        });
      };
      const getRevealedWidth = () => {
        const width = container.querySelector('.recharts-area clipPath rect')?.getAttribute('width');
        return width == null ? null : Number(width);
      };
      return { animationManager, changeData, getRevealedWidth };
    };

    it.each([{ shape: undefined }, { shape: true }, { shape: { strokeWidth: 2 } }, { shape: AreaRevealShape }])(
      'should continue when interrupted, with shape=$shape',
      async ({ shape }) => {
        const { animationManager, changeData, getRevealedWidth } = renderTestCase({ shape });
        await animationManager.setAnimationProgress(0.3);
        changeData();
        await animationManager.setAnimationProgress(0.1);
        expect(getRevealedWidth()).toBeCloseTo(36);
      },
    );

    it('should not start when interrupted, if the shape turns isEntrance off', async () => {
      const WithoutEntrance = (props: AreaRevealShapeProps) => <AreaRevealShape {...props} isEntrance={false} />;
      const { animationManager, changeData, getRevealedWidth } = renderTestCase({ shape: WithoutEntrance });
      await animationManager.setAnimationProgress(0.3);
      changeData();
      await animationManager.setAnimationProgress(0.1);
      expect(getRevealedWidth()).toBeNull();
    });

    it('should follow the elapsed time on every update, if the shape turns isEntrance on', async () => {
      const { animationManager, changeData, getRevealedWidth } = renderTestCase({
        shape: <AreaRevealShape isEntrance />,
      });
      await animationManager.completeAnimation();
      changeData();
      await animationManager.setAnimationProgress(0.5);
      expect(getRevealedWidth()).toBeCloseTo(45);
    });

    it('should follow an easing that goes above 1 and back', async () => {
      const animationEasing = (t: number) => (t < 0.5 ? t * 3 : 0.9);
      const { animationManager, getRevealedWidth } = renderTestCase({ animationEasing });
      await animationManager.setAnimationProgress(0.4);
      expect(getRevealedWidth()).toBeCloseTo(108);
      await animationManager.setAnimationProgress(0.6);
      expect(getRevealedWidth()).toBeCloseTo(81);
    });

    it('should not hide the area again when an easing goes above 1 and back after an interruption', async () => {
      const animationEasing = (t: number) => (t < 0.5 ? t * 3 : 0.9);
      const { animationManager, changeData, getRevealedWidth } = renderTestCase({ animationEasing });
      await animationManager.setAnimationProgress(0.01);
      changeData();
      await animationManager.setAnimationProgress(0.1);
      expect(getRevealedWidth()).toBeCloseTo(29.7);
      await animationManager.setAnimationProgress(0.4);
      expect(getRevealedWidth()).toBeCloseTo(90);
      await animationManager.setAnimationProgress(0.6);
      expect(getRevealedWidth()).toBeNull();
    });

    it('should not continue after an animation that ended without the shape', async () => {
      // an Area with one point does not render its shape
      const datasets = [PageData, PageData.slice(0, 1), PageData];
      const { animationManager, changeData, getRevealedWidth } = renderTestCase({}, datasets);
      await animationManager.setAnimationProgress(0.3);
      changeData();
      await animationManager.completeAnimation();
      changeData();
      await animationManager.setAnimationProgress(0.1);
      expect(getRevealedWidth()).toBeNull();
    });
  });

  describe('with <Legend /> sibling', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <AreaChart data={PageData} width={100} height={100}>
        <Legend />
        <Area dataKey="uv" animationEasing="linear" />
        {children}
      </AreaChart>
    ));

    it('should not move the area path during the animation', async () => {
      const { container, animationManager } = renderTestCase();

      return expectAreaCurveDoesNotChange(container, animationManager);
    });
  });

  describe('with <YAxis width="auto" /> sibling', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <AreaChart data={PageData} width={100} height={100}>
        <YAxis width="auto" />
        <Area dataKey="uv" animationEasing="linear" />
        {children}
      </AreaChart>
    ));

    it('should not move the area path during the animation', async () => {
      const { container, animationManager } = renderTestCase();

      return expectAreaCurveDoesNotChange(container, animationManager);
    });
  });

  describe('shape prop', () => {
    function CustomShape(props: { animationElapsedTime?: number; isAnimating?: boolean; isEntrance?: boolean }) {
      return (
        <path
          className="custom-area-shape"
          data-t={props.animationElapsedTime}
          data-is-animating={String(props.isAnimating)}
          data-is-entrance={String(props.isEntrance)}
        />
      );
    }

    const renderShapeTestCase = createSelectorTestCase(({ children }: { children?: ReactNode }) => (
      <AreaChart width={100} height={100} data={PageData}>
        {/* eslint-disable-next-line react/jsx-no-bind */}
        <Area dataKey="uv" animationEasing="linear" shape={CustomShape} />
        {children}
      </AreaChart>
    ));

    it('should render custom shape instead of default Curve', async () => {
      const { container, animationManager } = renderShapeTestCase();
      await animationManager.completeAnimation();

      const customShapes = container.querySelectorAll('.custom-area-shape');
      expect(customShapes.length).toBeGreaterThan(0);
    });

    it('should pass isEntrance=false to custom shape when new data interrupts the entrance', async () => {
      const { container, animationManager } = createSelectorTestCase(({ children }) => {
        const [data, setData] = useState(PageData);
        return (
          <div>
            <button type="button" onClick={() => setData([...PageData])}>
              Change data
            </button>
            <AreaChart width={100} height={100} data={data}>
              {/* eslint-disable-next-line react/jsx-no-bind */}
              <Area dataKey="uv" animationEasing="linear" shape={CustomShape} />
              {children}
            </AreaChart>
          </div>
        );
      })();
      await animationManager.setAnimationProgress(0.3);
      const button = container.querySelector('button');
      assertNotNull(button);
      act(() => {
        button.click();
      });
      await animationManager.setAnimationProgress(0.1);

      const shape = container.querySelector('.custom-area-shape');
      expect(shape).toHaveAttribute('data-is-animating', 'true');
      expect(shape).toHaveAttribute('data-is-entrance', 'false');
    });

    it('should pass animationElapsedTime, isAnimating, isEntrance props to custom shape', async () => {
      const { container, animationManager } = renderShapeTestCase();

      // During entrance animation
      await animationManager.setAnimationProgress(0.5);
      const shapeDuringAnimation = container.querySelector('.custom-area-shape');
      assertNotNull(shapeDuringAnimation);
      expect(shapeDuringAnimation.getAttribute('data-t')).toBe('0.5');
      expect(shapeDuringAnimation.getAttribute('data-is-animating')).toBe('true');
      expect(shapeDuringAnimation.getAttribute('data-is-entrance')).toBe('true');

      // After animation completes, isEntrance becomes false because previous items are now stored
      await animationManager.completeAnimation();
      const shapeAfterAnimation = container.querySelector('.custom-area-shape');
      assertNotNull(shapeAfterAnimation);
      expect(shapeAfterAnimation.getAttribute('data-t')).toBe('1');
      expect(shapeAfterAnimation.getAttribute('data-is-animating')).toBe('false');
      expect(shapeAfterAnimation.getAttribute('data-is-entrance')).toBe('false');
    });

    it('should skip clipPath entrance animation when custom shape is provided', async () => {
      const { container, animationManager } = renderShapeTestCase();

      await animationManager.setAnimationProgress(0.5);
      assertClipPathNotPresent(container);

      await animationManager.completeAnimation();
      assertClipPathNotPresent(container);
    });

    it('should have isAnimating=true on the very first render to prevent flash of wrong content', () => {
      const { container } = renderShapeTestCase();

      const shape = container.querySelector('.custom-area-shape');
      assertNotNull(shape);
      expect(shape.getAttribute('data-is-animating')).toBe('true');
      expect(shape.getAttribute('data-is-entrance')).toBe('true');
      expect(shape.getAttribute('data-t')).toBe('0');
    });
  });

  describe('range baseline with custom animationInterpolateFn', () => {
    const rangeData = [
      { name: 'Page A', range: [120, 400] },
      { name: 'Page B', range: [160, 300] },
      { name: 'Page C', range: [80, 240] },
    ];

    const collapseToBottom: AnimationInterpolateFn<AreaPointItem, CartesianLayout> = (items, animationElapsedTime) => {
      if (items == null) {
        return [];
      }
      if (animationElapsedTime === 1) {
        return items.flatMap(item => (item.status === 'removed' ? [] : [item.next]));
      }
      return items.flatMap(item => (item.status === 'removed' ? [] : [{ ...item.next, y: 100 }]));
    };

    const renderTestCase = createSelectorTestCase(({ children }) => (
      <AreaChart data={rangeData} width={100} height={100}>
        <Area
          type="linear"
          dataKey="range"
          stroke="#8884d8"
          fill="#8884d8"
          fillOpacity={0.2}
          animationEasing="linear"
          animationInterpolateFn={collapseToBottom}
        />
        {children}
      </AreaChart>
    ));

    it('should animate the range baseline with the same custom entrance interpolation as the main curve', async () => {
      const { container, animationManager } = renderTestCase();

      await animationManager.setAnimationProgress(0.5);
      const curvesDuringAnimation = getAreaCurveDs(container);
      expect(curvesDuringAnimation).toHaveLength(2);
      expect(curvesDuringAnimation[0]).toBe(curvesDuringAnimation[1]);

      await animationManager.completeAnimation();
      const curvesAfterAnimation = getAreaCurveDs(container);
      expect(curvesAfterAnimation).toHaveLength(2);
      expect(curvesAfterAnimation[0]).not.toBe(curvesAfterAnimation[1]);
    });
  });

  describe('interrupting a range data swap animation', () => {
    const rangeDataA = [
      { name: 'Page A', range: [120, 400] },
      { name: 'Page B', range: [160, 300] },
      { name: 'Page C', range: [80, 240] },
    ];

    const rangeDataB = [
      { name: 'Page A', range: [60, 220] },
      { name: 'Page B', range: [220, 420] },
      { name: 'Page C', range: [140, 360] },
    ];

    const MyTestCase = ({ children }: { children: ReactNode }) => {
      const [data, setData] = useState(rangeDataA);

      return (
        <div>
          <button type="button" onClick={() => setData(prev => (prev === rangeDataA ? rangeDataB : rangeDataA))}>
            Swap dataset
          </button>
          <AreaChart data={data} width={100} height={100}>
            <Area
              type="linear"
              dataKey="range"
              stroke="#8884d8"
              fill="#8884d8"
              fillOpacity={0.2}
              animationEasing="linear"
            />
            {children}
          </AreaChart>
        </div>
      );
    };

    const renderTestCase = createSelectorTestCase(MyTestCase);

    async function prime(container: HTMLElement, animationManager: MockAnimationManager) {
      await animationManager.completeAnimation();
      const button = container.querySelector('button');
      assertNotNull(button);
      act(() => {
        button.click();
      });
      await animationManager.setAnimationProgress(0.4);
      return button;
    }

    it('should preserve the in-flight range paths when an update is interrupted', async () => {
      const { container, animationManager } = renderTestCase();
      const button = await prime(container, animationManager);

      const frameBeforeInterruption = getAreaCurveDs(container);

      act(() => {
        button.click();
      });

      expect(getAreaCurveDs(container)).toEqual(frameBeforeInterruption);
    });

    it('should continue the interrupted range swap from the current geometry on the next tick', async () => {
      const { container, animationManager } = renderTestCase();

      await animationManager.completeAnimation();
      const finalRangeDataA = getAreaCurveDs(container);

      const button = container.querySelector('button');
      assertNotNull(button);
      act(() => {
        button.click();
      });
      await animationManager.setAnimationProgress(0.4);

      const frameBeforeInterruption = getAreaCurveDs(container);

      act(() => {
        button.click();
      });

      await animationManager.setAnimationProgress(0.1);
      const frameAfterRestart = getAreaCurveDs(container);

      expect(frameAfterRestart).toHaveLength(frameBeforeInterruption.length);
      expect(finalRangeDataA).toHaveLength(frameBeforeInterruption.length);

      frameAfterRestart.forEach((path, index) => {
        expectPathToInterpolateLinearly(path, frameBeforeInterruption[index], finalRangeDataA[index], 0.1);
      });
    });
  });

  describe('interrupting the website range area example with default animation', () => {
    const dataA = [
      { name: 'Jan', range: [800, 2600] as [number, number] },
      { name: 'Feb', range: [1100, 3300] as [number, number] },
      { name: 'Mar', range: [900, 2800] as [number, number] },
      { name: 'Apr', range: [1400, 3900] as [number, number] },
      { name: 'May', range: [1200, 3500] as [number, number] },
      { name: 'Jun', range: [1600, 5000] as [number, number] },
    ];

    const dataB = [
      { name: 'Jan', range: [400, 1800] as [number, number] },
      { name: 'Feb', range: [1500, 4200] as [number, number] },
      { name: 'Mar', range: [700, 2100] as [number, number] },
      { name: 'Apr', range: [1800, 4700] as [number, number] },
      { name: 'May', range: [1000, 2400] as [number, number] },
      { name: 'Jun', range: [2200, 5000] as [number, number] },
    ];

    const MyTestCase = ({ children }: { children: ReactNode }) => {
      const [data, setData] = useState(dataA);

      return (
        <div>
          <button type="button" onClick={() => setData(prev => (prev === dataA ? dataB : dataA))}>
            Swap dataset
          </button>
          <AreaChart data={data} width={100} height={100}>
            <XAxis dataKey="name" />
            <YAxis domain={[0, 5200]} />
            <Area
              type="linear"
              dataKey="range"
              stroke="#8884d8"
              fill="#8884d8"
              fillOpacity={0.2}
              animationEasing="linear"
            />
            <Area
              type="linear"
              dataKey={entry => entry.range[1] * 2}
              baseValue="dataMax"
              stroke="#84d888"
              fill="#84d888"
              fillOpacity={0.2}
              animationEasing="linear"
            />
            {children}
          </AreaChart>
        </div>
      );
    };

    const renderTestCase = createSelectorTestCase(MyTestCase);

    it('should continue the example update from the in-flight geometry on interruption', async () => {
      const { container, animationManager } = renderTestCase();

      await animationManager.completeAnimation();
      const finalDataA = getAreaCurveDs(container);

      const button = container.querySelector('button');
      assertNotNull(button);
      act(() => {
        button.click();
      });
      await animationManager.setAnimationProgress(0.4);

      const frameBeforeInterruption = getAreaCurveDs(container);

      act(() => {
        button.click();
      });

      await animationManager.setAnimationProgress(0.1);
      const frameAfterRestart = getAreaCurveDs(container);

      expect(frameAfterRestart).toHaveLength(frameBeforeInterruption.length);
      expect(finalDataA).toHaveLength(frameBeforeInterruption.length);

      frameAfterRestart.forEach((path, index) => {
        expectPathToInterpolateLinearly(path, frameBeforeInterruption[index], finalDataA[index], 0.1);
      });
    });
  });

  describe('interrupting the scalar-baseline area from the website example', () => {
    const dataA = [
      { name: 'Jan', range: [800, 2600] as [number, number] },
      { name: 'Feb', range: [1100, 3300] as [number, number] },
      { name: 'Mar', range: [900, 2800] as [number, number] },
      { name: 'Apr', range: [1400, 3900] as [number, number] },
      { name: 'May', range: [1200, 3500] as [number, number] },
      { name: 'Jun', range: [1600, 5000] as [number, number] },
    ];

    const dataB = [
      { name: 'Jan', range: [400, 1800] as [number, number] },
      { name: 'Feb', range: [1500, 4200] as [number, number] },
      { name: 'Mar', range: [700, 2100] as [number, number] },
      { name: 'Apr', range: [1800, 4700] as [number, number] },
      { name: 'May', range: [1000, 2400] as [number, number] },
      { name: 'Jun', range: [2200, 5000] as [number, number] },
    ];

    const MyTestCase = ({ children }: { children: ReactNode }) => {
      const [data, setData] = useState(dataA);

      return (
        <div>
          <button type="button" onClick={() => setData(prev => (prev === dataA ? dataB : dataA))}>
            Swap dataset
          </button>
          <AreaChart data={data} width={100} height={100}>
            <XAxis dataKey="name" />
            <YAxis domain={[0, 5200]} />
            <Area
              type="linear"
              dataKey={entry => entry.range[1] * 2}
              baseValue="dataMax"
              stroke="#84d888"
              fill="#84d888"
              fillOpacity={0.2}
              animationEasing="linear"
            />
            {children}
          </AreaChart>
        </div>
      );
    };

    const renderTestCase = createSelectorTestCase(MyTestCase);

    it('should continue the scalar-baseline area from the in-flight geometry on interruption', async () => {
      const { container, animationManager } = renderTestCase();

      await animationManager.completeAnimation();
      const finalDataA = getAreaCurveDs(container);

      const button = container.querySelector('button');
      assertNotNull(button);
      act(() => {
        button.click();
      });
      await animationManager.setAnimationProgress(0.4);

      const frameBeforeInterruption = getAreaCurveDs(container);

      act(() => {
        button.click();
      });

      await animationManager.setAnimationProgress(0.1);
      const frameAfterRestart = getAreaCurveDs(container);

      expect(frameAfterRestart).toHaveLength(frameBeforeInterruption.length);
      expect(finalDataA).toHaveLength(frameBeforeInterruption.length);

      frameAfterRestart.forEach((path, index) => {
        expectPathToInterpolateLinearly(path, frameBeforeInterruption[index], finalDataA[index], 0.1);
      });
    });
  });
});
