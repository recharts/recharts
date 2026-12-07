import React, { ReactNode, useState } from 'react';
import { afterAll, describe, it, expect, beforeAll, beforeEach, vi } from 'vitest';
import { act, fireEvent, render } from '@testing-library/react';
import { createSelectorTestCase } from '../helper/createSelectorTestCase';
import {
  ComposedChart,
  Legend,
  Line,
  LineChart,
  LineDrawShape,
  LineDrawShapeProps,
  LineProps,
  Scatter,
  XAxis,
  YAxis,
} from '../../src';
import * as matchBy from '../../src/animation/matchBy';
import { PageData } from '../_data';
import { mockGetTotalLength, restoreMockGetTotalLength } from '../helper/mockGetTotalLength';
import { ExpectedLabel, expectLabels } from '../helper/expectLabel';
import { mockGetBoundingClientRect, mockSequenceOfGetBoundingClientRect } from '../helper/mockGetBoundingClientRect';
import { mockHTMLElementProperty } from '../helper/mockHTMLElementProperty';
import { expectDots } from '../helper/expectDots';
import { expectLines } from '../helper/expectLine';
import { MockAnimationManager } from '../animation/MockProgressAnimationManager';
import { assertNotNull } from '../helper/assertNotNull';

function getLine(container: HTMLElement) {
  const line = container.querySelector('.recharts-line-curve');
  assertNotNull(line);
  return line;
}

describe('Line animation', () => {
  beforeEach(() => {
    mockSequenceOfGetBoundingClientRect([
      { width: 0, height: 0, left: 0, top: 50 },
      { width: 50, height: 50, left: 0, top: 50 },
    ]);
  });

  beforeAll(() => {
    mockGetTotalLength(100);
  });

  afterAll(() => {
    restoreMockGetTotalLength();
  });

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

  describe('with isAnimationActive={false}', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <LineChart data={PageData} width={100} height={100}>
        <Line dataKey="uv" isAnimationActive={false} label />
        {children}
      </LineChart>
    ));

    it('should never hide the line', () => {
      const visibilities: unknown[] = [];
      function RecordingShape(props: LineDrawShapeProps) {
        const element = LineDrawShape(props);
        assertNotNull(element);
        visibilities.push(element.props.visibility);
        return element;
      }
      const { container } = createSelectorTestCase(({ children }) => (
        <LineChart data={PageData} width={100} height={100}>
          {/* eslint-disable-next-line react/jsx-no-bind */}
          <Line dataKey="uv" isAnimationActive={false} shape={RecordingShape} />
          {children}
        </LineChart>
      ))();

      expect(visibilities.length).toBeGreaterThan(0);
      expect(visibilities.every(v => v === undefined)).toBe(true);
      expect(getLine(container)).not.toHaveAttribute('visibility');
    });

    it('should render the line without stroke-dasharray', () => {
      const { container } = renderTestCase();

      const line = getLine(container);
      expect(line).toBeInTheDocument();
      // the path is fully rendered
      expect(line).toHaveAttribute('d', 'M5,5L23,27.5L41,27.5L59,50L77,32.45L95,52.475');
      // the line never receives stroke-dasharray, so it is fully visible straight away
      expect(line).not.toHaveAttribute('stroke-dasharray');
    });

    it('should render all the dots without animation', () => {
      const { container } = renderTestCase();

      expectDots(container, [
        {
          cx: '5',
          cy: '5',
        },
        {
          cx: '23',
          cy: '27.5',
        },
        {
          cx: '41',
          cy: '27.5',
        },
        {
          cx: '59',
          cy: '50',
        },
        {
          cx: '77',
          cy: '32.45',
        },
        {
          cx: '95',
          cy: '52.475',
        },
      ]);
    });

    it('should render all labels without animation', () => {
      const { container } = renderTestCase();

      expectLabels(container, expectedUvLabels);
    });
  });

  describe('with simple props', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <LineChart data={PageData} width={100} height={100}>
        <Line dataKey="uv" animationEasing="linear" label />
        {children}
      </LineChart>
    ));

    it('should start the line with fully generated path but 0 stroke-dasharray', () => {
      const { container } = renderTestCase();

      const line = getLine(container);
      expect(line).toBeInTheDocument();
      // the path is fully rendered
      expect(line).toHaveAttribute('d', 'M5,5L23,27.5L41,27.5L59,50L77,32.45L95,52.475');
      // but the strokeDasharray is 0px (dash) - 100px (gap) so the line is not visible
      expect(line).toHaveAttribute('stroke-dasharray', '0px 100px');
    });

    it('should hide the line on its first render, before its path can be measured', () => {
      const renders: Array<{ visibility: unknown; strokeDasharray: unknown }> = [];
      // LineDrawShape has no hooks, so calling it here shows what each of its renders returned
      function RecordingShape(props: LineDrawShapeProps) {
        const element = LineDrawShape(props);
        assertNotNull(element);
        renders.push({ visibility: element.props.visibility, strokeDasharray: element.props.strokeDasharray });
        return element;
      }
      const { container } = createSelectorTestCase(({ children }) => (
        <LineChart data={PageData} width={100} height={100}>
          {/* eslint-disable-next-line react/jsx-no-bind */}
          <Line dataKey="uv" animationEasing="linear" shape={RecordingShape} />
          {children}
        </LineChart>
      ))();

      // first render: the path is not in the DOM and cannot be measured, so no dasharray can mask it
      // (an unmeasured length of 0 gives "0px 0px", which SVG draws as a solid line): it must be hidden
      expect(renders[0]?.visibility).toBe('hidden');
      // once the path is measured, the dasharray hides the undrawn part and the line is not hidden any more
      expect(renders.at(-1)).toEqual({ visibility: undefined, strokeDasharray: '0px 100px' });
      expect(getLine(container)).not.toHaveAttribute('visibility');
    });

    it('should animate line left-to-right by continually extending the stroke-dasharray', async () => {
      const { container, animationManager } = renderTestCase();

      await animationManager.setAnimationProgress(0.1);

      const line = getLine(container);
      // after travelling 10% of the path, the stroke-dasharray should be 10px visible with a totalLength gap
      expect(line).toHaveAttribute('stroke-dasharray', '10px 100px');

      await animationManager.setAnimationProgress(0.2);

      // after travelling 20% of the path, the stroke-dasharray should be 20px visible with a totalLength gap
      expect(line).toHaveAttribute('stroke-dasharray', '20px 100px');

      await animationManager.setAnimationProgress(1);
      // after the line is fully visible, stroke-dasharray is removed (no need to mask anything)
      expect(line).not.toHaveAttribute('stroke-dasharray');

      await animationManager.completeAnimation();
      // After the animation is completed, stroke-dasharray should remain absent.
      expect(line).not.toHaveAttribute('stroke-dasharray');
    });

    it('should remove the stroke-dasharray when the animation is completed', async () => {
      const { container, animationManager } = renderTestCase();

      await animationManager.setAnimationProgress(1);

      const line = getLine(container);
      expect(line).not.toHaveAttribute('stroke-dasharray');
    });

    it('should render all the dots without animation', () => {
      const { container } = renderTestCase();

      expectDots(container, [
        {
          cx: '5',
          cy: '5',
        },
        {
          cx: '23',
          cy: '27.5',
        },
        {
          cx: '41',
          cy: '27.5',
        },
        {
          cx: '59',
          cy: '50',
        },
        {
          cx: '77',
          cy: '32.45',
        },
        {
          cx: '95',
          cy: '52.475',
        },
      ]);
    });

    it('should hide all labels until the animation is completed', async () => {
      const { container, animationManager } = renderTestCase();

      /*
       * ... the very first tick, the first render, no labels
       */
      expectLabels(container, []);

      // but after the first tick, all labels are hidden
      await animationManager.setAnimationProgress(0.1);

      expectLabels(container, []);

      // just before the end, still hidden
      await animationManager.setAnimationProgress(0.9);
      expectLabels(container, []);

      // and after the animation is completed, all labels pop up all at once
      await animationManager.completeAnimation();
      expectLabels(container, expectedUvLabels);
    });

    it('should not move the path itself during the animation', async () => {
      const { container, animationManager } = renderTestCase();

      const line = getLine(container);
      expect(line).toBeInTheDocument();
      // the path is fully rendered
      const initialPath = line.getAttribute('d');
      expect(initialPath).toBe('M5,5L23,27.5L41,27.5L59,50L77,32.45L95,52.475');
      expect(line.getAttribute('d')).toBe(initialPath);

      // the path should not move during the animation

      await animationManager.setAnimationProgress(0.1);
      expect(line.getAttribute('d')).toBe(initialPath);

      await animationManager.setAnimationProgress(0.9);
      expect(line.getAttribute('d')).toBe(initialPath);

      await animationManager.completeAnimation();
      expect(line.getAttribute('d')).toBe(initialPath);
    });
  });

  describe('in ComposedChart with sparse best-fit line data', () => {
    const data = [
      { index: 10000, red: 1643, blue: 790 },
      { index: 1666, red: 182, blue: 42 },
      { index: 625, red: 56, blue: 11 },
      { index: 300, redLine: 0 },
      { index: 10000, redLine: 1522 },
      { index: 600, blueLine: 0 },
      { index: 10000, blueLine: 678 },
    ];

    const renderTestCase = createSelectorTestCase(({ children }) => (
      <ComposedChart data={data} width={100} height={100}>
        <XAxis dataKey="index" type="number" />
        <YAxis type="number" />
        <Scatter name="red" dataKey="red" fill="red" />
        <Scatter name="blue" dataKey="blue" fill="blue" />
        <Line
          dataKey="blueLine"
          stroke="blue"
          dot={false}
          activeDot={false}
          legendType="none"
          animationEasing="linear"
        />
        <Line dataKey="redLine" stroke="red" dot={false} activeDot={false} legendType="none" animationEasing="linear" />
        {children}
      </ComposedChart>
    ));

    function getAnimatedLines(container: HTMLElement) {
      return Array.from(container.querySelectorAll<SVGPathElement>('.recharts-line-curve'));
    }

    it('should keep the sparse line path present while stroke-dasharray grows during the entrance animation', async () => {
      const { container, animationManager } = renderTestCase();

      const linesAtStart = getAnimatedLines(container);
      expect(linesAtStart).toHaveLength(2);
      expect(linesAtStart[0]).toHaveAttribute('d');
      expect(linesAtStart[0]?.getAttribute('d')).not.toBe('');
      expect(linesAtStart[0]).toHaveAttribute('stroke-dasharray', '0px 100px');

      await animationManager.setAnimationProgress(0.5);

      const linesMidAnimation = getAnimatedLines(container);
      expect(linesMidAnimation).toHaveLength(2);
      expect(linesMidAnimation[0]).toHaveAttribute('d');
      expect(linesMidAnimation[0]?.getAttribute('d')).not.toBe('');
      expect(linesMidAnimation[0]).toHaveAttribute('stroke-dasharray', '50px 100px');
    });
  });

  describe('with stroke-dasharray prop', () => {
    describe('with isAnimationActive={false}', () => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <LineChart data={PageData} width={100} height={100}>
          <Line dataKey="uv" strokeDasharray="5 5" isAnimationActive={false} />
          {children}
        </LineChart>
      ));

      it('should render the line with stroke-dasharray', () => {
        const { container } = renderTestCase();

        const line = getLine(container);
        expect(line).toBeInTheDocument();
        // the path is fully rendered
        expect(line).toHaveAttribute('d', 'M5,5L23,27.5L41,27.5L59,50L77,32.45L95,52.475');
        // the line has stroke-dasharray set to 5 5
        expect(line).toHaveAttribute('stroke-dasharray', '5 5');
      });
    });

    describe('with isAnimationActive={true}', () => {
      const renderTestCase = createSelectorTestCase(({ children }) => (
        <LineChart data={PageData} width={100} height={100}>
          <Line dataKey="uv" animationEasing="linear" strokeDasharray="7 3" />
          {children}
        </LineChart>
      ));

      it('should start the line with fully generated path but 0 stroke-dasharray', () => {
        const { container } = renderTestCase();

        const line = getLine(container);
        expect(line).toBeInTheDocument();
        // the path is fully rendered
        expect(line).toHaveAttribute('d', 'M5,5L23,27.5L41,27.5L59,50L77,32.45L95,52.475');
        // but the strokeDasharray is 0 so the line is not visible
        expect(line).toHaveAttribute('stroke-dasharray', '0px, 100px');
      });

      it('should animate line left-to-right by continually extending the stroke-dasharray', async () => {
        const { container, animationManager } = renderTestCase();

        await animationManager.setAnimationProgress(0.1);

        const line = getLine(container);
        // after travelling 10% of the path, the stroke-dasharray should be 10px visible with a totalLength gap
        // but as the line grows, it leaves behind the 7,3 dashed stroke as instructed by the prop
        expect(line).toHaveAttribute('stroke-dasharray', '7px, 3px, 0px, 100px');

        await animationManager.setAnimationProgress(0.2);

        // after travelling 20% of the path, the stroke-dasharray should be 20px visible with a totalLength gap
        expect(line).toHaveAttribute('stroke-dasharray', '7px, 3px, 7px, 3px, 0px, 100px');

        await animationManager.setAnimationProgress(1);
        // after the line is fully visible, stroke-dasharray reverts to the user-provided value
        expect(line).toHaveAttribute('stroke-dasharray', '7 3');

        await animationManager.completeAnimation();
        // After the animation is completed, stroke-dasharray is the user-provided value.
        expect(line).toHaveAttribute('stroke-dasharray', '7 3');
      });

      it('should preserve single-value dash gaps during animation', async () => {
        const renderSingleDash = createSelectorTestCase(({ children }) => (
          <LineChart data={PageData} width={100} height={100}>
            <Line dataKey="uv" animationEasing="linear" strokeDasharray="5" />
            {children}
          </LineChart>
        ));
        const { container, animationManager } = renderSingleDash();

        await animationManager.setAnimationProgress(0.1);

        const line = getLine(container);
        expect(line).toHaveAttribute('stroke-dasharray', '5px, 5px, 0px, 100px');
      });
    });
  });

  describe('with <Legend /> sibling', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <LineChart data={PageData} width={100} height={100}>
        <Legend />
        <Line dataKey="uv" animationEasing="linear" label />
        {children}
      </LineChart>
    ));

    it('should not move the path during the animation', async () => {
      const { container, animationManager } = renderTestCase();

      const line = getLine(container);
      expect(line).toBeInTheDocument();
      // the path is fully rendered
      const initialPath = line.getAttribute('d');
      expect(initialPath).toBe('M5,5L23,15L41,15L59,25L77,17.2L95,26.1');
      expect(line.getAttribute('d')).toBe(initialPath);

      // the path should not move during the animation but unfortunately it does
      await animationManager.setAnimationProgress(0.1);
      expect(line.getAttribute('d')).toBe(initialPath);

      await animationManager.setAnimationProgress(0.9);
      expect(line.getAttribute('d')).toBe(initialPath);

      await animationManager.completeAnimation();
      expect(line.getAttribute('d')).toBe(initialPath);
    });
  });

  describe('in responsive charts that receive size after mount', () => {
    let resizeObserverCallback: (entries: ResizeObserverEntry[]) => void;

    beforeEach(() => {
      mockGetBoundingClientRect({ width: 0, height: 0 });
      vi.stubGlobal(
        'ResizeObserver',
        vi.fn(function ResizeObserverMock(cb) {
          resizeObserverCallback = cb;
          return {
            observe: vi.fn(),
            unobserve: vi.fn(),
            disconnect: vi.fn(),
          };
        }),
      );
    });

    const renderTestCase = createSelectorTestCase(({ children }) => (
      <LineChart responsive data={PageData}>
        <Line dataKey="uv" animationEasing="linear" />
        {children}
      </LineChart>
    ));

    it('should keep revealing the line after a late resize instead of staying fully hidden until animation end', async () => {
      const { container, animationManager } = renderTestCase();

      act(() => {
        // The chart reads its size from the DOM, the entry only tells it to measure again
        mockHTMLElementProperty('clientWidth', 500);
        mockHTMLElementProperty('clientHeight', 400);
        resizeObserverCallback([] as ResizeObserverEntry[]);
        vi.runOnlyPendingTimers();
      });

      const line = getLine(container);
      expect(line).toHaveAttribute('stroke-dasharray');

      await animationManager.setAnimationProgress(0.5);
      expect(line).toHaveAttribute('stroke-dasharray', '50px 100px');

      await animationManager.completeAnimation();
      expect(line).not.toHaveAttribute('stroke-dasharray');
    });

    it('should keep revealing sparse best-fit lines in responsive ComposedChart after a late resize', async () => {
      const data = [
        { index: 10000, red: 1643, blue: 790 },
        { index: 1666, red: 182, blue: 42 },
        { index: 625, red: 56, blue: 11 },
        { index: 300, redLine: 0 },
        { index: 10000, redLine: 1522 },
        { index: 600, blueLine: 0 },
        { index: 10000, blueLine: 678 },
      ];

      const renderResponsiveComposed = createSelectorTestCase(({ children }) => (
        <ComposedChart responsive data={data}>
          <Legend />
          <XAxis dataKey="index" type="number" />
          <YAxis type="number" width="auto" />
          <Scatter name="red" dataKey="red" fill="red" />
          <Scatter name="blue" dataKey="blue" fill="blue" />
          <Line
            dataKey="blueLine"
            stroke="blue"
            dot={false}
            activeDot={false}
            legendType="none"
            animationEasing="linear"
          />
          <Line
            dataKey="redLine"
            stroke="red"
            dot={false}
            activeDot={false}
            legendType="none"
            animationEasing="linear"
          />
          {children}
        </ComposedChart>
      ));

      const { container, animationManager } = renderResponsiveComposed();

      act(() => {
        // The chart reads its size from the DOM, the entry only tells it to measure again
        mockHTMLElementProperty('clientWidth', 500);
        mockHTMLElementProperty('clientHeight', 400);
        resizeObserverCallback([] as ResizeObserverEntry[]);
        vi.runOnlyPendingTimers();
      });

      const lines1 = Array.from(container.querySelectorAll<SVGPathElement>('.recharts-line-curve'));
      expect(lines1).toHaveLength(2);
      expect(lines1[0]).toHaveAttribute('stroke-dasharray');

      const lines2 = Array.from(container.querySelectorAll<SVGPathElement>('.recharts-line-curve'));
      await animationManager.setAnimationProgress(0.5);
      expect(lines2[0]).toHaveAttribute('stroke-dasharray', '50px 100px');
      expect(lines2[1]).toHaveAttribute('stroke-dasharray', '50px 100px');
    });
  });

  describe('when layout changes during the entrance animation', () => {
    const BaseChart = ({ children }: { children: ReactNode }) => (
      <LineChart data={PageData} width={100} height={100}>
        <Line dataKey="uv" animationEasing="linear" />
        {children}
      </LineChart>
    );

    const ChartWithLegend = ({ children }: { children: ReactNode }) => (
      <LineChart data={PageData} width={100} height={100}>
        <Legend />
        <Line dataKey="uv" animationEasing="linear" />
        {children}
      </LineChart>
    );

    const ChartWithAutoYAxis = ({ children }: { children: ReactNode }) => (
      <LineChart data={PageData} width={100} height={100}>
        <YAxis width="auto" />
        <Line dataKey="uv" animationEasing="linear" />
        {children}
      </LineChart>
    );

    const renderTestCase = createSelectorTestCase(BaseChart);

    it('should not reset the visible stroke length when Legend is added mid-animation', async () => {
      const { container, animationManager, rerender } = renderTestCase();

      await animationManager.setAnimationProgress(0.5);
      expect(getLine(container)).toHaveAttribute('stroke-dasharray', '50px 100px');

      rerender(ChartWithLegend);
      expect(getLine(container)).toHaveAttribute('stroke-dasharray', '0px 100px');
    });

    it('should not reset the visible stroke length when YAxis width="auto" is added mid-animation', async () => {
      const { container, animationManager, rerender } = renderTestCase();

      await animationManager.setAnimationProgress(0.5);
      expect(getLine(container)).toHaveAttribute('stroke-dasharray', '50px 100px');

      rerender(ChartWithAutoYAxis);
      expect(getLine(container)).toHaveAttribute('stroke-dasharray', '0px 100px');
    });
  });

  describe('with <YAxis width="auto" /> sibling', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <LineChart data={PageData} width={100} height={100}>
        <YAxis width="auto" />
        <Line dataKey="uv" animationEasing="linear" label />
        {children}
      </LineChart>
    ));

    it('should not move the path during the animation', async () => {
      const { container, animationManager } = renderTestCase();

      const line = getLine(container);
      expect(line).toBeInTheDocument();
      // the path is fully rendered
      const initialPath = line.getAttribute('d');
      expect(initialPath).toBe('M63,5L69.4,27.5L75.8,27.5L82.2,50L88.6,32.45L95,52.475');
      expect(line.getAttribute('d')).toBe(initialPath);

      // the path should not move during the animation
      await animationManager.setAnimationProgress(0.1);
      expect(line.getAttribute('d')).toBe(initialPath);

      await animationManager.setAnimationProgress(0.9);
      expect(line.getAttribute('d')).toBe(initialPath);

      await animationManager.completeAnimation();
      expect(line.getAttribute('d')).toBe(initialPath);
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
          <LineChart data={PageData} width={100} height={100}>
            <Line dataKey={dataKey} animationEasing="linear" label />
            {children}
          </LineChart>
        </div>
      );
    };

    const renderTestCase = createSelectorTestCase(MyTestCase);

    describe('interrupting the initial animation', () => {
      async function prime(container: HTMLElement, animationManager: MockAnimationManager) {
        /*
         * In this test, we wait for the initial animation to start, but not to complete.
         * We interrupt it by changing the dataKey prop, in the middle.
         */
        await animationManager.setAnimationProgress(0.3);

        // change the dataKey prop
        const button = container.querySelector('button');
        assertNotNull(button);
        expect(button).toBeInTheDocument();
        act(() => {
          button.click();
        });

        // now the chart is ready for assertions
      }

      it('should continue growing the line where it left off', async () => {
        const { container, animationManager } = renderTestCase();
        await prime(container, animationManager);

        /*
         * During priming we have progressed the animation to 30% of the path,
         * so the stroke-dasharray should be 30px visible with a totalLength gap.
         */
        expect(getLine(container)).toHaveAttribute('stroke-dasharray', '30px 100px');

        /*
         * Now, the line should continue growing from where it left off. Previously it was 30% of the path, so 30px visible with a totalLength gap.
         * Even though a new animation is started, it should not reset the stroke-dasharray
         * and it should continue growing from the most recent length.
         */
        await animationManager.setAnimationProgress(0.1);
        expect(getLine(container)).toHaveAttribute('stroke-dasharray', '40px 100px');

        await animationManager.setAnimationProgress(0.2);
        expect(getLine(container)).toHaveAttribute('stroke-dasharray', '50px 100px');

        await animationManager.setAnimationProgress(0.3);
        expect(getLine(container)).toHaveAttribute('stroke-dasharray', '60px 100px');

        // Because the animation had a head start, it will arrive to full length quicker than the initial animation would.
        await animationManager.setAnimationProgress(0.7);
        expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

        await animationManager.completeAnimation();
        expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');
      });

      it('should hide labels during the animation', async () => {
        const { container, animationManager } = renderTestCase();

        // Chart starts with UV dataKey, but animation is running so labels are hidden
        expectLabels(container, []);

        await prime(container, animationManager);

        /*
         * The labels should still be hidden! and indeed they are
         */
        expectLabels(container, []);
        await animationManager.setAnimationProgress(0.2);
        // the labels should be hidden by now because the animation is in progress
        expectLabels(container, []);

        await animationManager.setAnimationProgress(0.5);
        // the labels should still be hidden
        expectLabels(container, []);

        await animationManager.setAnimationProgress(1);
        // the labels should still be hidden
        expectLabels(container, []);

        await animationManager.completeAnimation();

        // after the animation is completed, the labels should appear again
        expectLabels(container, expectedPvLabels);
      });

      it('should animate the line path', async () => {
        const { container, animationManager } = renderTestCase();

        await prime(container, animationManager);

        const initialPath = 'M5,5L23,27.5L41,27.5L59,50L77,32.45L95,52.475';
        /*
         * Immediately after clicking the button, line should receive new dataKey, but path should be the same
         * and then animate to the new path slowly.
         */
        expect(getLine(container).getAttribute('d')).toBe(initialPath);

        // path changes little by little as the animation progresses
        await animationManager.setAnimationProgress(0.2);
        expect(getLine(container).getAttribute('d')).toBe('M5,18.68L23,32.779L41,38.484L59,41.36L77,37.926L95,52.34');
        expect(getLine(container).getAttribute('d')).not.toBe(initialPath);

        await animationManager.setAnimationProgress(0.5);
        expect(getLine(container).getAttribute('d')).toBe('M5,39.2L23,40.699L41,54.959L59,28.4L77,46.139L95,52.138');

        await animationManager.setAnimationProgress(1);
        expect(getLine(container).getAttribute('d')).toBe('M5,73.4L23,53.897L41,82.418L59,6.8L77,59.828L95,51.8');

        // path should not change after the animation is completed
        await animationManager.completeAnimation();
        expect(getLine(container).getAttribute('d')).toBe('M5,73.4L23,53.897L41,82.418L59,6.8L77,59.828L95,51.8');
      });

      it('should animate the dots', async () => {
        const { container, animationManager } = renderTestCase();

        await prime(container, animationManager);

        // dots should be at the UV position initially
        expectDots(container, [
          { cx: '5', cy: '5' },
          { cx: '23', cy: '27.5' },
          { cx: '41', cy: '27.5' },
          { cx: '59', cy: '50' },
          { cx: '77', cy: '32.45' },
          { cx: '95', cy: '52.475' },
        ]);

        // dots should animate to the new position
        await animationManager.setAnimationProgress(0.2);
        expectDots(container, [
          { cx: '5', cy: '18.68' },
          { cx: '23', cy: '32.7794' },
          { cx: '41', cy: '38.4836' },
          { cx: '59', cy: '41.36' },
          { cx: '77', cy: '37.9256' },
          { cx: '95', cy: '52.34' },
        ]);

        await animationManager.setAnimationProgress(0.5);
        expectDots(container, [
          { cx: '5', cy: '39.2' },
          { cx: '23', cy: '40.6985' },
          { cx: '41', cy: '54.959' },
          { cx: '59', cy: '28.4' },
          { cx: '77', cy: '46.139' },
          { cx: '95', cy: '52.1375' },
        ]);

        await animationManager.setAnimationProgress(1);
        const finalDotPositions = [
          {
            cx: '5',
            cy: '73.4',
          },
          {
            cx: '23',
            cy: '53.897000000000006',
          },
          {
            cx: '41',
            cy: '82.41799999999999',
          },
          {
            cx: '59',
            cy: '6.8000000000000025',
          },
          {
            cx: '77',
            cy: '59.827999999999996',
          },
          {
            cx: '95',
            cy: '51.8',
          },
        ];
        expectDots(container, finalDotPositions);

        // dots should not change after the animation is completed
        await animationManager.completeAnimation();
        expectDots(container, finalDotPositions);
      });
    });

    describe('when the initial animation ends with its final frame and onAnimationEnd in one render', () => {
      it('should not mask the line again when the data changes', async () => {
        const { container, animationManager } = renderTestCase();
        await animationManager.setAnimationProgress(0.9);
        expect(getLine(container)).toHaveAttribute('stroke-dasharray', '90px 100px');

        // what the browser does: the final frame and the end of the animation in one batch
        await animationManager.finishAnimationInOneFrame();
        expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

        const button = container.querySelector('button');
        assertNotNull(button);
        act(() => {
          button.click();
        });

        // the line was fully drawn: the new animation must not draw it in again from 90px
        expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');
        await animationManager.setAnimationProgress(0.5);
        expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');
      });
    });

    describe('interaction after initial animation completes', () => {
      async function prime(container: HTMLElement, animationManager: MockAnimationManager) {
        // The test begins initially with the UV dataKey, so we need to run the animation to completion.
        await animationManager.completeAnimation();

        // change the dataKey prop
        const button = container.querySelector('button');
        assertNotNull(button);
        expect(button).toBeInTheDocument();
        act(() => {
          button.click();
        });

        // now the chart is ready for assertions
      }

      it('should keep the whole line visible during the animation', async () => {
        const { container, animationManager } = renderTestCase();
        await prime(container, animationManager);

        // Once the line is fully visible, stroke-dasharray is removed entirely
        expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

        await animationManager.setAnimationProgress(0.1);
        expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

        await animationManager.setAnimationProgress(0.5);
        expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

        await animationManager.setAnimationProgress(1);
        expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

        await animationManager.completeAnimation();
        expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');
      });

      it('should hide labels during the animation', async () => {
        const { container, animationManager } = renderTestCase();

        await prime(container, animationManager);

        /*
         * The labels should still be hidden!
         */
        expectLabels(container, []);
        await animationManager.setAnimationProgress(0.2);
        // the labels should be hidden by now because the animation is in progress
        expectLabels(container, []);

        await animationManager.setAnimationProgress(0.5);
        // the labels should still be hidden
        expectLabels(container, []);

        await animationManager.setAnimationProgress(1);
        // the labels should still be hidden
        expectLabels(container, []);

        await animationManager.completeAnimation();

        // after the animation is completed, the labels should appear again
        expectLabels(container, expectedPvLabels);
      });

      it('should animate the line path', async () => {
        const { container, animationManager } = renderTestCase();

        await prime(container, animationManager);

        const initialPath = 'M5,5L23,27.5L41,27.5L59,50L77,32.45L95,52.475';
        /*
         * Immediately after clicking the button, line should receive new dataKey, but path should be the same
         * and then animate to the new path slowly.
         */
        expect(getLine(container).getAttribute('d')).toBe(initialPath);

        // path changes little by little as the animation progresses
        await animationManager.setAnimationProgress(0.2);
        expect(getLine(container).getAttribute('d')).toBe('M5,18.68L23,32.779L41,38.484L59,41.36L77,37.926L95,52.34');
        expect(getLine(container).getAttribute('d')).not.toBe(initialPath);

        await animationManager.setAnimationProgress(0.5);
        expect(getLine(container).getAttribute('d')).toBe('M5,39.2L23,40.699L41,54.959L59,28.4L77,46.139L95,52.138');

        await animationManager.setAnimationProgress(1);
        expect(getLine(container).getAttribute('d')).toBe('M5,73.4L23,53.897L41,82.418L59,6.8L77,59.828L95,51.8');

        // path should not change after the animation is completed
        await animationManager.completeAnimation();
        expect(getLine(container).getAttribute('d')).toBe('M5,73.4L23,53.897L41,82.418L59,6.8L77,59.828L95,51.8');
      });

      it('should animate the dots', async () => {
        const { container, animationManager } = renderTestCase();

        await prime(container, animationManager);

        // dots should be at the UV position initially
        expectDots(container, [
          { cx: '5', cy: '5' },
          { cx: '23', cy: '27.5' },
          { cx: '41', cy: '27.5' },
          { cx: '59', cy: '50' },
          { cx: '77', cy: '32.45' },
          { cx: '95', cy: '52.475' },
        ]);

        // dots should animate to the new position
        await animationManager.setAnimationProgress(0.2);
        expectDots(container, [
          { cx: '5', cy: '18.68' },
          { cx: '23', cy: '32.7794' },
          { cx: '41', cy: '38.4836' },
          { cx: '59', cy: '41.36' },
          { cx: '77', cy: '37.9256' },
          { cx: '95', cy: '52.34' },
        ]);

        await animationManager.setAnimationProgress(0.5);
        expectDots(container, [
          { cx: '5', cy: '39.2' },
          { cx: '23', cy: '40.6985' },
          { cx: '41', cy: '54.959' },
          { cx: '59', cy: '28.4' },
          { cx: '77', cy: '46.139' },
          { cx: '95', cy: '52.1375' },
        ]);

        await animationManager.setAnimationProgress(1);
        const finalDotPositions = [
          {
            cx: '5',
            cy: '73.4',
          },
          {
            cx: '23',
            cy: '53.897000000000006',
          },
          {
            cx: '41',
            cy: '82.41799999999999',
          },
          {
            cx: '59',
            cy: '6.8000000000000025',
          },
          {
            cx: '77',
            cy: '59.827999999999996',
          },
          {
            cx: '95',
            cy: '51.8',
          },
        ];
        expectDots(container, finalDotPositions);

        // dots should not change after the animation is completed
        await animationManager.completeAnimation();
        expectDots(container, finalDotPositions);
      });
    });
  });

  describe('when the Line has a key prop to force re-animation', () => {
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
          <LineChart data={PageData} width={100} height={100}>
            {/* Thanks to the key prop, React will force re-render.
             * This effectively makes it so that the Line always does the initial animation
             * even if it has already been rendered before.
             */}
            <Line dataKey={dataKey} animationEasing="linear" label key={dataKey} />
            {children}
          </LineChart>
        </div>
      );
    };

    const renderTestCase = createSelectorTestCase(MyTestCase);

    async function prime(container: HTMLElement, animationManager: MockAnimationManager) {
      // The test begins initially with the UV dataKey, so we need to run the animation to completion.
      await animationManager.completeAnimation();

      // change the dataKey prop
      const button = container.querySelector('button');
      assertNotNull(button);
      expect(button).toBeInTheDocument();
      act(() => {
        button.click();
      });

      // now the chart is ready for assertions
    }

    it('should animate the line length from 0 to full length', async () => {
      const { container, animationManager } = renderTestCase();
      await prime(container, animationManager);

      const initialPath = 'M5,73.4L23,53.897L41,82.418L59,6.8L77,59.828L95,51.8';
      /*
       * Immediately after clicking the button, line should receive new dataKey, but thanks to the key prop,
       * this renders the "appear" animation from 0 to full length.
       */
      expect(getLine(container).getAttribute('d')).toBe(initialPath);
      // stroke-dasharray should be 0px, 0px because the animation is not started yet
      expect(getLine(container)).toHaveAttribute('stroke-dasharray', '0px 100px');

      // path changes little by little as the animation progresses
      await animationManager.setAnimationProgress(0.2);
      expect(getLine(container).getAttribute('d')).toBe(initialPath);
      expect(getLine(container)).toHaveAttribute('stroke-dasharray', '20px 100px');

      await animationManager.setAnimationProgress(0.5);
      expect(getLine(container).getAttribute('d')).toBe(initialPath);
      expect(getLine(container)).toHaveAttribute('stroke-dasharray', '50px 100px');

      await animationManager.setAnimationProgress(1);
      expect(getLine(container).getAttribute('d')).toBe(initialPath);
      expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

      // path should not change after the animation is completed
      await animationManager.completeAnimation();
      expect(getLine(container).getAttribute('d')).toBe(initialPath);
      expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');
    });
  });

  describe('tests that change data array', () => {
    type DataType = Array<{
      name: string;
      val: number;
    }>;
    const uvData: DataType = PageData.map(d => ({ name: d.name, val: d.uv }));
    const pvData: DataType = PageData.map(d => ({ name: d.name, val: d.pv }));

    const MyTestCase = ({ children }: { children: ReactNode }) => {
      const [data, setData] = useState(uvData);
      const changeData = () => {
        setData(prevData => {
          // switch between uv and pv data
          if (prevData === uvData) {
            return pvData;
          }
          return uvData;
        });
      };
      return (
        <div>
          <button type="button" onClick={changeData}>
            Add data
          </button>
          <LineChart data={data} width={100} height={100}>
            <Line dataKey="val" animationEasing="linear" label />
            {children}
          </LineChart>
        </div>
      );
    };

    const renderTestCase = createSelectorTestCase(MyTestCase);

    describe('interrupting the initial animation', () => {
      async function prime(container: HTMLElement, animationManager: MockAnimationManager) {
        /*
         * In this test, we wait for the initial animation to start, but not to complete.
         * We interrupt it by changing the data array, in the middle.
         */
        await animationManager.setAnimationProgress(0.3);

        // change the data array
        const button = container.querySelector('button');
        assertNotNull(button);
        expect(button).toBeInTheDocument();
        act(() => {
          button.click();
        });

        // now the chart is ready for assertions
      }

      it('should continue growing the line where it left off', async () => {
        const { container, animationManager } = renderTestCase();
        await prime(container, animationManager);

        /*
         * The path had arrived at 30% of the path, so it should be 30px visible with a totalLength gap
         * before the next animation starts.
         */
        expect(getLine(container)).toHaveAttribute('stroke-dasharray', '30px 100px');

        /*
         * Now, the line should continue growing from where it left off. Previously it was 30% of the path, so 30px visible with a totalLength gap.
         * Even though a new animation is started, it should not reset the stroke-dasharray
         * and it should continue growing from the most recent length.
         */
        await animationManager.setAnimationProgress(0.1);
        expect(getLine(container)).toHaveAttribute('stroke-dasharray', '40px 100px');

        await animationManager.setAnimationProgress(0.2);
        expect(getLine(container)).toHaveAttribute('stroke-dasharray', '50px 100px');

        await animationManager.setAnimationProgress(0.3);
        expect(getLine(container)).toHaveAttribute('stroke-dasharray', '60px 100px');

        // Because the animation had a head start, it will arrive to full length quicker than the initial animation would.
        await animationManager.setAnimationProgress(0.7);
        expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

        await animationManager.completeAnimation();
        expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');
      });

      it('should hide labels during the animation', async () => {
        const { container, animationManager } = renderTestCase();

        await prime(container, animationManager);

        /*
         * The labels should still be hidden!
         */
        expectLabels(container, []);
        await animationManager.setAnimationProgress(0.2);
        // the labels should be hidden by now because the animation is in progress
        expectLabels(container, []);

        await animationManager.setAnimationProgress(0.5);
        // the labels should still be hidden
        expectLabels(container, []);

        await animationManager.setAnimationProgress(1);
        // the labels should still be hidden
        expectLabels(container, []);

        await animationManager.completeAnimation();

        // after the animation is completed, the labels should appear again
        expectLabels(container, expectedPvLabels);
      });
    });

    describe('interaction after initial animation completes', () => {
      async function prime(container: HTMLElement, animationManager: MockAnimationManager) {
        // The test begins initially with the UV dataKey, so we need to run the animation to completion.
        await animationManager.completeAnimation();

        // change the data array
        const button = container.querySelector('button');
        assertNotNull(button);
        expect(button).toBeInTheDocument();
        act(() => {
          button.click();
        });

        // now the chart is ready for assertions
      }

      it('should keep the whole line visible during the animation', async () => {
        const { container, animationManager } = renderTestCase();
        await prime(container, animationManager);

        // Once the line is fully visible, stroke-dasharray is removed entirely
        expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

        await animationManager.setAnimationProgress(0.1);
        expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

        await animationManager.setAnimationProgress(0.5);
        expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

        await animationManager.setAnimationProgress(1);
        expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

        await animationManager.completeAnimation();
        expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');
      });

      it('should hide labels during the animation', async () => {
        const { container, animationManager } = renderTestCase();

        await prime(container, animationManager);

        /*
         * The labels should still be hidden!
         */
        expectLabels(container, []);

        await animationManager.setAnimationProgress(0.2);
        // the labels should be hidden by now because the animation is in progress
        expectLabels(container, []);

        await animationManager.setAnimationProgress(0.5);
        // the labels should still be hidden
        expectLabels(container, []);

        await animationManager.setAnimationProgress(1);
        // the labels should still be hidden
        expectLabels(container, []);

        await animationManager.completeAnimation();

        // after the animation is completed, the labels should appear again, this time at the new position
        expectLabels(container, expectedPvLabels);
      });

      it('should animate the line path', async () => {
        const { container, animationManager } = renderTestCase();

        await prime(container, animationManager);

        const initialPath = 'M5,5L23,27.5L41,27.5L59,50L77,32.45L95,52.475';
        /*
         * Immediately after clicking the button, line should receive new data, but path should be the same
         * and then animate to the new path slowly.
         */
        expect(getLine(container).getAttribute('d')).toBe(initialPath);

        // path changes little by little as the animation progresses
        await animationManager.setAnimationProgress(0.2);
        expect(getLine(container).getAttribute('d')).toBe('M5,18.68L23,32.779L41,38.484L59,41.36L77,37.926L95,52.34');
        expect(getLine(container).getAttribute('d')).not.toBe(initialPath);

        await animationManager.setAnimationProgress(0.5);
        expect(getLine(container).getAttribute('d')).toBe('M5,39.2L23,40.699L41,54.959L59,28.4L77,46.139L95,52.138');

        await animationManager.setAnimationProgress(1);
        expect(getLine(container).getAttribute('d')).toBe('M5,73.4L23,53.897L41,82.418L59,6.8L77,59.828L95,51.8');

        // path should not change after the animation is completed
        await animationManager.completeAnimation();
        expect(getLine(container).getAttribute('d')).toBe('M5,73.4L23,53.897L41,82.418L59,6.8L77,59.828L95,51.8');
      });

      it('should animate the dots', async () => {
        const { container, animationManager } = renderTestCase();

        await prime(container, animationManager);

        // dots should be at the UV position initially
        expectDots(container, [
          { cx: '5', cy: '5' },
          { cx: '23', cy: '27.5' },
          { cx: '41', cy: '27.5' },
          { cx: '59', cy: '50' },
          { cx: '77', cy: '32.45' },
          { cx: '95', cy: '52.475' },
        ]);

        // dots should animate to the new position
        await animationManager.setAnimationProgress(0.2);
        expectDots(container, [
          { cx: '5', cy: '18.68' },
          { cx: '23', cy: '32.7794' },
          { cx: '41', cy: '38.4836' },
          { cx: '59', cy: '41.36' },
          { cx: '77', cy: '37.9256' },
          { cx: '95', cy: '52.34' },
        ]);

        await animationManager.setAnimationProgress(0.5);
        expectDots(container, [
          { cx: '5', cy: '39.2' },
          { cx: '23', cy: '40.6985' },
          { cx: '41', cy: '54.959' },
          { cx: '59', cy: '28.4' },
          { cx: '77', cy: '46.139' },
          { cx: '95', cy: '52.1375' },
        ]);

        await animationManager.setAnimationProgress(1);
        const finalDotPositions = [
          { cx: '5', cy: '73.4' },
          { cx: '23', cy: '53.897000000000006' },
          { cx: '41', cy: '82.41799999999999' },
          { cx: '59', cy: '6.8000000000000025' },
          { cx: '77', cy: '59.827999999999996' },
          { cx: '95', cy: '51.8' },
        ];
        expectDots(container, finalDotPositions);

        // dots should not change after the animation is completed
        await animationManager.completeAnimation();
        expectDots(container, finalDotPositions);
      });
    });
  });

  describe('tests that add more elements to the data array', () => {
    const data1 = PageData.slice(0, 2);
    const data2 = PageData.slice(0, 4);

    const renderTestCase = createSelectorTestCase(({ children }) => {
      const [data, setData] = useState(data1);
      const addMoreData = () => {
        setData(prevData => {
          if (prevData === data1) {
            return data2;
          }
          return data1;
        });
      };
      return (
        <div>
          <button type="button" onClick={addMoreData}>
            Add more data
          </button>
          <LineChart data={data} width={100} height={100}>
            <Line dataKey="uv" animationEasing="linear" label />
            {children}
          </LineChart>
        </div>
      );
    });

    async function prime(container: HTMLElement, animationManager: MockAnimationManager) {
      // The test begins initially with the first data array, so we need to run the animation to completion.
      await animationManager.completeAnimation();

      // change the data array
      const button = container.querySelector('button');
      assertNotNull(button);
      expect(button).toBeInTheDocument();
      act(() => {
        button.click();
      });

      // now the chart is ready for assertions
    }

    it('should keep the whole line visible during the animation', async () => {
      const { container, animationManager } = renderTestCase();
      await prime(container, animationManager);

      // Once the line is fully visible, stroke-dasharray is removed entirely
      expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

      await animationManager.setAnimationProgress(0.1);
      expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

      await animationManager.setAnimationProgress(0.5);
      expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

      await animationManager.setAnimationProgress(1);
      expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

      await animationManager.completeAnimation();
      expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');
    });

    it('should hide labels during the animation', async () => {
      const { container, animationManager } = renderTestCase();

      await prime(container, animationManager);

      /*
       * The labels should still be hidden!
       */
      expectLabels(container, []);

      await animationManager.setAnimationProgress(0.2);
      // the labels should be hidden by now because the animation is in progress
      expectLabels(container, []);

      await animationManager.setAnimationProgress(0.5);
      // the labels should still be hidden
      expectLabels(container, []);

      await animationManager.setAnimationProgress(1);
      // the labels should still be hidden
      expectLabels(container, []);

      await animationManager.completeAnimation();

      // after the animation is completed, the labels should appear again, this time at the new position
      expectLabels(container, [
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
          x: '35',
          y: '27.5',
        },
        {
          height: '0',
          offset: '5',
          textContent: '300',
          width: '0',
          x: '65',
          y: '27.5',
        },
        {
          height: '0',
          offset: '5',
          textContent: '200',
          width: '0',
          x: '95',
          y: '50',
        },
      ]);
    });

    it('should animate the line path', async () => {
      const { container, animationManager } = renderTestCase();

      await prime(container, animationManager);

      const initialPath = 'M5,5L5,5L95,27.5L95,27.5';
      /*
       * Immediately after clicking the button, line should receive new data, but path should be the same
       * and then animate to the new path slowly.
       */
      expect(getLine(container).getAttribute('d')).toBe(initialPath);

      // path changes little by little as the animation progresses
      await animationManager.setAnimationProgress(0.2);
      expect(getLine(container).getAttribute('d')).toBe('M5,5L11,9.5L89,27.5L95,32');
      expect(getLine(container).getAttribute('d')).not.toBe(initialPath);

      await animationManager.setAnimationProgress(0.5);
      expect(getLine(container).getAttribute('d')).toBe('M5,5L20,16.25L80,27.5L95,38.75');

      await animationManager.setAnimationProgress(1);
      expect(getLine(container).getAttribute('d')).toBe('M5,5L35,27.5L65,27.5L95,50');

      // path should not change after the animation is completed
      await animationManager.completeAnimation();
      expect(getLine(container).getAttribute('d')).toBe('M5,5L35,27.5L65,27.5L95,50');
    });

    it('should add more dots and animate them', async () => {
      const { container, animationManager } = renderTestCase();

      // at the beginning, there are only 2 dots because the source data has only 2 elements
      expectDots(container, [
        {
          cx: '5',
          cy: '5',
        },
        {
          cx: '95',
          cy: '27.5',
        },
      ]);

      await prime(container, animationManager);

      /*
       * After animation begins, two new dots appear.
       * They begin at the same position as the nearest previous, but they animate to the new position.
       */
      expectDots(container, [
        {
          cx: '5',
          cy: '5',
        },
        {
          cx: '5',
          cy: '5',
        },
        {
          cx: '95',
          cy: '27.5',
        },
        {
          cx: '95',
          cy: '27.5',
        },
      ]);

      // dots should animate to the new position
      await animationManager.setAnimationProgress(0.2);
      expectDots(container, [
        {
          cx: '5',
          cy: '5',
        },
        {
          cx: '11',
          cy: '9.5',
        },
        {
          cx: '89',
          cy: '27.5',
        },
        {
          cx: '95',
          cy: '32',
        },
      ]);

      await animationManager.setAnimationProgress(0.5);
      expectDots(container, [
        {
          cx: '5',
          cy: '5',
        },
        {
          cx: '20',
          cy: '16.25',
        },
        {
          cx: '80',
          cy: '27.5',
        },
        {
          cx: '95',
          cy: '38.75',
        },
      ]);

      await animationManager.setAnimationProgress(1);
      const finalDotPositions = [
        {
          cx: '5',
          cy: '5',
        },
        {
          cx: '35',
          cy: '27.5',
        },
        {
          cx: '65',
          cy: '27.5',
        },
        {
          cx: '95',
          cy: '50',
        },
      ];
      expectDots(container, finalDotPositions);

      // dots should not change after the animation is completed
      await animationManager.completeAnimation();
      expectDots(container, finalDotPositions);
    });
  });

  describe('when totalLength increases after initial animation completes (issue #7207)', () => {
    // In real browsers, adding more data points or widening the chart increases the
    // totalLength of the SVG path. The default mockGetTotalLength(100) mock hides this
    // scenario because all paths return the same constant length.
    // This test overrides the mock mid-test to simulate a totalLength increase.
    let mockTotalLength = 100;

    beforeEach(() => {
      // Use a closure variable so we can change the returned value mid-test.
      // @ts-expect-error - patching SVGElement prototype in tests
      SVGElement.prototype.getTotalLength = () => mockTotalLength;
    });

    afterEach(() => {
      mockTotalLength = 100;
      // @ts-expect-error - patching SVGElement prototype in tests
      SVGElement.prototype.getTotalLength = () => 100;
    });

    const data1 = PageData.slice(0, 2); // fewer data points → shorter SVG path
    const data2 = PageData.slice(0, 4); // more data points → longer SVG path

    const renderTestCase = createSelectorTestCase(({ children }) => {
      const [data, setData] = useState(data1);
      const addMoreData = () => {
        setData(prevData => (prevData === data1 ? data2 : data1));
      };
      return (
        <div>
          <button type="button" onClick={addMoreData}>
            Add more data
          </button>
          <LineChart data={data} width={100} height={100}>
            <Line dataKey="uv" animationEasing="linear" />
            {children}
          </LineChart>
        </div>
      );
    });

    it('should keep the whole line visible when totalLength increases after data changes', async () => {
      // Start with a shorter path (fewer data points, totalLength = 50)
      mockTotalLength = 50;

      const { container, animationManager } = renderTestCase();

      // Complete the initial animation so the line is fully visible (50px out of 50px)
      await animationManager.completeAnimation();
      expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

      // Simulate switching to a longer path (e.g., more data points or a wider chart)
      mockTotalLength = 100;

      const button = container.querySelector('button');
      assertNotNull(button);
      act(() => {
        button.click();
      });

      /*
       * The line was fully visible before (50px out of 50px = 100%).
       * After data changes to a longer path (totalLength = 100px), the line should
       * remain fully visible — stroke-dasharray should stay absent.
       *
       * Bug (issue #7207): the animation would start at '50px 100px' (only 50% visible)
       * because longestAnimatedLengthRef stored the previous absolute path length (50px).
       * The fix uses useAnimatedLineLength hook which tracks "reached full" state
       * and returns null (no dasharray) once the line has been fully visible.
       */
      expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

      await animationManager.setAnimationProgress(0.5);
      expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

      await animationManager.completeAnimation();
      expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');
    });
  });

  describe('when totalLength grows during the transition animation', () => {
    // In real browsers, the SVG path length (totalLength) can grow mid-animation.
    // This happens, for example, with matchAppend: new data points immediately appear
    // at their final positions at t=0, making the path immediately longer than the old one.
    // As t progresses, totalLength stays large, but startingPoint is still the old absolute
    // pixel count — causing curLength/totalLength to shrink ("line shrinks" visual bug).
    //
    // Reproduction: MatchingStrategiesExample.tsx — Line shrinks on dataset swap.
    let mockTotalLength = 100;

    beforeEach(() => {
      // @ts-expect-error - patching SVGElement prototype in tests
      SVGElement.prototype.getTotalLength = () => mockTotalLength;
    });

    afterEach(() => {
      mockTotalLength = 100;
      // @ts-expect-error - patching SVGElement prototype in tests
      SVGElement.prototype.getTotalLength = () => 100;
    });

    const data1 = PageData.slice(0, 2);
    const data2 = PageData.slice(0, 4);

    const renderTestCase = createSelectorTestCase(({ children }) => {
      const [data, setData] = useState(data1);
      const addMoreData = () => {
        setData(prevData => (prevData === data1 ? data2 : data1));
      };
      return (
        <div>
          <button type="button" onClick={addMoreData}>
            Add more data
          </button>
          <LineChart data={data} width={100} height={100}>
            <Line dataKey="uv" animationEasing="linear" />
            {children}
          </LineChart>
        </div>
      );
    });

    it('should keep the whole line visible when totalLength grows during animation', async () => {
      const { container, animationManager } = renderTestCase();

      // Complete initial animation — line is fully visible
      await animationManager.completeAnimation();
      expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

      // Change data, triggering a new path animation
      const button = container.querySelector('button');
      assertNotNull(button);
      act(() => {
        button.click();
      });

      // Immediately after data change: still fully visible (no dasharray)
      expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

      // Now simulate the path GROWING during the transition animation.
      // This happens in real browsers when, e.g., matchAppend places new points at
      // their final positions immediately, making the SVG path instantly longer.
      mockTotalLength = 200;
      await animationManager.setAnimationProgress(0.1);

      /*
       * The line was fully visible before (proportion reached 1.0), so it should
       * remain fully visible regardless of how totalLength changes.
       * The useAnimatedLineLength hook returns null once reachedFull is set,
       * so no stroke-dasharray is applied.
       */
      expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');

      await animationManager.completeAnimation();
      expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');
    });
  });

  describe('when the line element hides during the animation', () => {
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
          <LineChart data={PageData} width={100} height={100}>
            <Line dataKey="uv" animationEasing="linear" label hide={!isVisible} />
            {children}
          </LineChart>
        </div>
      );
    });

    it('should not crash when the line hides during the animation', async () => {
      const { container, animationManager } = renderTestCase();

      // start the initial animation but do not complete it
      await animationManager.setAnimationProgress(0.3);

      // hide the line element
      const button = container.querySelector('button');
      assertNotNull(button);
      expect(button).toBeInTheDocument();
      act(() => {
        button.click();
      });

      // the chart should not crash and should not throw any errors
      expectLines(container, []);
    });

    it('should restart the animation from the beginning when the line element appears again', async () => {
      const { container, animationManager } = renderTestCase();

      // start the initial animation but do not complete it
      await animationManager.setAnimationProgress(0.3);

      // hide the line element
      const button = container.querySelector('button');
      assertNotNull(button);
      expect(button).toBeInTheDocument();
      act(() => {
        button.click();
      });

      expectLines(container, []);

      // show the line element again
      act(() => {
        button.click();
      });

      // the animation should restart from the beginning
      expect(getLine(container)).toHaveAttribute('stroke-dasharray', '0px 100px');
      expect(getLine(container).getAttribute('d')).toBe('M5,5L23,27.5L41,27.5L59,50L77,32.45L95,52.475');

      await animationManager.setAnimationProgress(0.3);
      // the line should be partially visible again
      expect(getLine(container)).toHaveAttribute('stroke-dasharray', '30px 100px');

      // complete the animation
      await animationManager.completeAnimation();

      // now the chart should show the full line
      expectLines(container, [{ d: 'M5,5L23,27.5L41,27.5L59,50L77,32.45L95,52.475' }]);
    });
  });

  describe('when strokeWidth changes during the animation (issue #6044)', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => {
      const [strokeWidth, setStrokeWidth] = useState(1);
      const changeStrokeWidth = () => {
        setStrokeWidth(prev => (prev === 1 ? 5 : 1));
      };
      return (
        <div>
          <button type="button" onClick={changeStrokeWidth}>
            Change strokeWidth
          </button>
          <LineChart data={PageData} width={100} height={100}>
            <Line dataKey="uv" strokeWidth={strokeWidth} animationEasing="linear" />
            {children}
          </LineChart>
        </div>
      );
    });

    it('should continue animation from current position when strokeWidth changes', async () => {
      const { container, animationManager } = renderTestCase();

      // start the initial animation and progress to 30%
      await animationManager.setAnimationProgress(0.3);

      // verify the line is partially visible at 30%
      expect(getLine(container)).toHaveAttribute('stroke-dasharray', '30px 100px');

      // change the strokeWidth while animation is in progress
      const button = container.querySelector('button');
      assertNotNull(button);
      expect(button).toBeInTheDocument();
      act(() => {
        button.click();
      });

      // the animation should continue from 30%, not restart from 0
      expect(getLine(container)).toHaveAttribute('stroke-dasharray', '30px 100px');

      // continue animation to 60%
      await animationManager.setAnimationProgress(0.6);

      // the line should be at 60%, not at 30% (which would indicate a restart)
      expect(getLine(container)).toHaveAttribute('stroke-dasharray', '60px 100px');

      // complete the animation
      await animationManager.completeAnimation();

      // the full line should be visible
      expectLines(container, [{ d: 'M5,5L23,27.5L41,27.5L59,50L77,32.45L95,52.475' }]);
      expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');
    });

    it('should not reset animation progress when strokeWidth changes multiple times', async () => {
      const { container, animationManager } = renderTestCase();

      // start the initial animation and progress to 40%
      await animationManager.setAnimationProgress(0.4);
      expect(getLine(container)).toHaveAttribute('stroke-dasharray', '40px 100px');

      // change strokeWidth first time
      const button = container.querySelector('button');
      assertNotNull(button);
      act(() => {
        button.click();
      });

      // animation should still be at 40%
      expect(getLine(container)).toHaveAttribute('stroke-dasharray', '40px 100px');

      // progress to 70%
      await animationManager.setAnimationProgress(0.7);
      expect(getLine(container)).toHaveAttribute('stroke-dasharray', '70px 100px');

      // change strokeWidth second time
      act(() => {
        button.click();
      });

      // animation should still be at 70%, not reset to 40% or 0%
      expect(getLine(container)).toHaveAttribute('stroke-dasharray', '70px 100px');

      // complete the animation
      await animationManager.completeAnimation();
      expectLines(container, [{ d: 'M5,5L23,27.5L41,27.5L59,50L77,32.45L95,52.475' }]);
    });
  });

  describe('shape prop', () => {
    function CustomLineShape(props: { animationElapsedTime?: number; isAnimating?: boolean; isEntrance?: boolean }) {
      return (
        <path
          className="custom-line-shape"
          data-t={props.animationElapsedTime}
          data-is-animating={String(props.isAnimating)}
          data-is-entrance={String(props.isEntrance)}
        />
      );
    }

    const renderShapeTestCase = createSelectorTestCase(({ children }: { children?: ReactNode }) => (
      <LineChart width={100} height={100} data={PageData}>
        {/* eslint-disable-next-line react/jsx-no-bind */}
        <Line dataKey="uv" animationEasing="linear" shape={CustomLineShape} />
        {children}
      </LineChart>
    ));

    function lineChart(data: typeof PageData, props: Partial<LineProps> = {}) {
      return (
        <LineChart width={400} height={200} data={data}>
          <Line dataKey="uv" isAnimationActive={false} {...props} />
        </LineChart>
      );
    }

    it('keeps the disabled shape mounted and bypasses point matching across data updates', () => {
      const match = vi.spyOn(matchBy, 'matchAnimationItems');
      const shapeProps = { shape: <CustomLineShape /> };
      const { container, rerender } = render(lineChart(PageData, shapeProps));
      const shape = container.querySelector('.custom-line-shape');
      expect(shape).toHaveAttribute('data-t', '1');
      expect(shape).toHaveAttribute('data-is-animating', 'false');
      rerender(lineChart(PageData.slice(1), shapeProps));
      expect(container.querySelector('.custom-line-shape')).toBe(shape);
      expect(match).not.toHaveBeenCalled();

      const interpolate = vi.fn<NonNullable<LineProps['animationInterpolateFn']>>(() => []);
      rerender(lineChart(PageData, { ...shapeProps, animationInterpolateFn: interpolate }));
      expect(interpolate).toHaveBeenLastCalledWith(expect.any(Array), 1, 'horizontal');
      expect(container.querySelector('.custom-line-shape')).toBeNull();
      rerender(lineChart(PageData, { ...shapeProps, isAnimationActive: true }));
      expect(container.querySelector('.custom-line-shape')).toHaveAttribute('data-t', '0');
      rerender(lineChart(PageData, shapeProps));
      expect(container.querySelector('.custom-line-shape')).toHaveAttribute('data-t', '1');
    });

    it('preserves custom shape and dot state across animation toggles', () => {
      function Counter({ testId }: { testId: string }) {
        const [count, setCount] = useState(0);
        return <g data-testid={testId} data-count={count} onClick={() => setCount(count + 1)} />;
      }
      const chart = (isAnimationActive: LineProps['isAnimationActive']) =>
        lineChart(PageData, { isAnimationActive, shape: <Counter testId="shape" />, dot: <Counter testId="dot" /> });
      vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() }));
      const { getByTestId, getAllByTestId, rerender } = render(chart(false));
      fireEvent.click(getByTestId('shape'));
      fireEvent.click(getAllByTestId('dot')[0]);

      for (const mode of [true, false, 'auto', false] as const) {
        rerender(chart(mode));
        expect(getByTestId('shape')).toHaveAttribute('data-count', '1');
        expect(getAllByTestId('dot')[0]).toHaveAttribute('data-count', '1');
      }
    });

    it('preserves custom dot state when interpolation copies its payload on every frame', async () => {
      function SelectableDot({ payload }: { payload?: { name: string; progress: number } }) {
        const [selected, setSelected] = useState(false);
        return (
          <circle
            data-name={payload?.name}
            data-progress={payload?.progress}
            data-selected={selected}
            onClick={() => setSelected(true)}
          />
        );
      }
      const interpolate: NonNullable<LineProps['animationInterpolateFn']> = (items, progress) =>
        (items ?? []).flatMap(item =>
          item.status === 'removed' ? [] : [{ ...item.next, payload: { ...item.next.payload, progress } }],
        );
      const renderChart = createSelectorTestCase(() =>
        lineChart(PageData, {
          isAnimationActive: true,
          animationEasing: 'linear',
          animationInterpolateFn: interpolate,
          dot: <SelectableDot />,
        }),
      );
      const { container, animationManager } = renderChart();
      await animationManager.setAnimationProgress(0.25);
      const dot = container.querySelector('[data-name="Page A"]');
      assertNotNull(dot);
      fireEvent.click(dot);
      await animationManager.setAnimationProgress(0.75);
      expect(container.querySelector('[data-name="Page A"]')).toBe(dot);
      expect(Number(dot.getAttribute('data-progress'))).toBeCloseTo(0.75);
      expect(dot).toHaveAttribute('data-selected', 'true');
    });

    it('uses the match key when a custom frame selects a different observation for the same slot', async () => {
      const interpolate: NonNullable<LineProps['animationInterpolateFn']> = (items, progress) =>
        (items ?? [])
          .slice(progress < 0.5 ? 0 : 1)
          .flatMap(item => (item.status === 'removed' ? [] : [{ ...item.next, payload: { ...item.next.payload } }]));
      const renderChart = createSelectorTestCase(() =>
        lineChart(PageData, {
          isAnimationActive: true,
          animationEasing: 'linear',
          animationMatchBy: matchBy.matchByDataKey('name'),
          animationInterpolateFn: interpolate,
          dot: <circle data-testid="custom-dot" />,
        }),
      );
      const { container, animationManager } = renderChart();
      await animationManager.setAnimationProgress(0.25);
      const first = container.querySelector('[data-testid="custom-dot"]');
      assertNotNull(first);
      await animationManager.setAnimationProgress(0.75);
      const next = container.querySelector('[data-testid="custom-dot"]');
      assertNotNull(next);
      expect(next).not.toBe(first);
    });

    it('does not transfer custom dot state to the next observation when the window moves', () => {
      function SelectableDot({ payload }: { payload?: (typeof PageData)[number] }) {
        const [selected, setSelected] = useState(false);
        return <circle data-testid={payload?.name} data-selected={selected} onClick={() => setSelected(true)} />;
      }
      const chart = (data: typeof PageData) => lineChart(data, { dot: <SelectableDot /> });
      const { getByTestId, rerender } = render(chart(PageData));
      fireEvent.click(getByTestId('Page A'));
      expect(getByTestId('Page A')).toHaveAttribute('data-selected', 'true');
      rerender(chart(PageData.slice(1)));
      expect(getByTestId('Page B')).toHaveAttribute('data-selected', 'false');
    });

    it('treats the first visible shape as an entrance after an empty static frame', () => {
      const interpolate: NonNullable<LineProps['animationInterpolateFn']> = items =>
        (items ?? []).flatMap(item => (item.status !== 'removed' && item.next.value >= 300 ? [item.next] : []));
      const chart = (data: typeof PageData, isAnimationActive: boolean) =>
        lineChart(data, { isAnimationActive, animationInterpolateFn: interpolate, shape: <CustomLineShape /> });
      const { container, rerender } = render(chart(PageData.slice(3), false));
      expect(container.querySelector('.custom-line-shape')).toBeNull();
      rerender(chart(PageData, true));
      expect(container.querySelector('.custom-line-shape')).toHaveAttribute('data-is-entrance', 'true');

      rerender(chart(PageData, false));
      rerender(chart(PageData.slice(3), false));
      expect(container.querySelector('.custom-line-shape')).toBeNull();
      rerender(chart(PageData, true));
      expect(container.querySelector('.custom-line-shape')).toHaveAttribute('data-is-entrance', 'false');
    });

    it('keeps Line children mounted and restores labels when animation is interrupted', () => {
      vi.stubGlobal('matchMedia', () => ({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }));
      const chart = (isAnimationActive: LineProps['isAnimationActive']) =>
        lineChart(PageData, { isAnimationActive, label: true, children: <g data-testid="line-child" /> });
      const { container, getByTestId, rerender } = render(chart(false));
      const child = getByTestId('line-child');
      expect(container.querySelectorAll('.recharts-label')).toHaveLength(PageData.length);

      rerender(chart(true));
      expect(getByTestId('line-child')).toBe(child);
      expect(container.querySelectorAll('.recharts-label')).toHaveLength(0);

      rerender(chart(false));
      expect(getByTestId('line-child')).toBe(child);
      expect(container.querySelectorAll('.recharts-label')).toHaveLength(PageData.length);

      rerender(chart('auto'));
      expect(getByTestId('line-child')).toBe(child);
      expect(container.querySelectorAll('.recharts-label')).toHaveLength(PageData.length);
    });

    it('starts animation from the last path drawn while disabled', () => {
      const chart = (data: typeof PageData, isAnimationActive: boolean) =>
        lineChart(data, { isAnimationActive, animationBegin: 600 });
      const { container, rerender } = render(chart(PageData, false));
      const initialPath = getLine(container).getAttribute('d');
      rerender(chart(PageData.slice(1), false));
      const latest = PageData.slice(2);
      rerender(chart(latest, false));
      const visiblePath = getLine(container).getAttribute('d');
      expect(visiblePath).not.toBe(initialPath);

      rerender(chart(latest.slice().reverse(), true));
      expect(getLine(container)).toHaveAttribute('d', visiblePath);
      expect(getLine(container)).not.toHaveAttribute('stroke-dasharray');
    });

    it('passes the last static interpolation result to the next animation', () => {
      const interpolate = vi.fn<NonNullable<LineProps['animationInterpolateFn']>>((items, t) =>
        (items ?? []).flatMap(item => (item.status === 'removed' ? [] : [{ ...item.next, y: t * 10 }])),
      );
      const chart = (data: typeof PageData, isAnimationActive: boolean) =>
        lineChart(data, { isAnimationActive, animationInterpolateFn: interpolate });
      const { rerender } = render(chart(PageData, false));
      rerender(chart(PageData.slice(1), false));
      const latest = PageData.slice(2);
      rerender(chart(latest, false));
      interpolate.mockClear();
      rerender(chart(latest, true));

      const [items, t] = interpolate.mock.calls[0];
      expect(t).toBe(0);
      expect(items).toEqual(
        latest.map(payload => ({
          status: 'matched',
          prev: expect.objectContaining({ payload, y: 10 }),
          next: expect.objectContaining({ payload }),
        })),
      );
    });

    it('skips path length measurements while animation is disabled', () => {
      const { container, rerender } = render(lineChart(PageData));
      const path = container.querySelector<SVGPathElement>('.recharts-line-curve');
      assertNotNull(path);
      const measure = vi.spyOn(path, 'getTotalLength');
      rerender(lineChart(PageData.slice(1)));
      rerender(lineChart(PageData.slice(2)));
      expect(measure).not.toHaveBeenCalled();
    });

    it('should render custom shape instead of default Curve', async () => {
      const { container, animationManager } = renderShapeTestCase();
      await animationManager.completeAnimation();

      const customShapes = container.querySelectorAll('.custom-line-shape');
      expect(customShapes.length).toBeGreaterThan(0);
    });

    it('should pass animationElapsedTime, isAnimating, isEntrance props to custom shape during animation', async () => {
      const { container, animationManager } = renderShapeTestCase();

      await animationManager.setAnimationProgress(0.5);
      const shape = container.querySelector('.custom-line-shape');
      assertNotNull(shape);
      expect(shape.getAttribute('data-t')).toBe('0.5');
      expect(shape.getAttribute('data-is-animating')).toBe('true');
      expect(shape.getAttribute('data-is-entrance')).toBe('true');
    });

    it('should skip strokeDasharray entrance animation when custom shape is provided', async () => {
      const { container, animationManager } = renderShapeTestCase();

      await animationManager.setAnimationProgress(0.5);
      const shape = container.querySelector('.custom-line-shape');
      assertNotNull(shape);
      // When custom shape is provided, strokeDasharray should not be set
      expect(shape.getAttribute('stroke-dasharray')).toBeNull();
    });

    it('should have isAnimating=true on the very first render to prevent flash of wrong content', () => {
      const { container } = renderShapeTestCase();

      // On the first synchronous render, before any useEffect fires,
      // the shape should already know animation is pending.
      const shape = container.querySelector('.custom-line-shape');
      assertNotNull(shape);
      expect(shape.getAttribute('data-is-animating')).toBe('true');
      expect(shape.getAttribute('data-is-entrance')).toBe('true');
      expect(shape.getAttribute('data-t')).toBe('0');
    });
  });
});
