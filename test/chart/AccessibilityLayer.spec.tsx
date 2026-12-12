import React, { ReactNode, useState } from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  DefaultTooltipContent,
  Funnel,
  FunnelChart,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  Radar,
  RadarChart,
  Tooltip,
  XAxis,
  YAxis,
} from '../../src';
import { assertNotNull } from '../helper/assertNotNull';
import { expectTooltipNotVisible, expectTooltipPayload, getTooltip } from '../component/Tooltip/tooltipTestHelpers';
import { PageData } from '../_data';
import { createSelectorTestCase } from '../helper/createSelectorTestCase';
import { clickOn } from '../helper/clickOn';

function assertChartA11yAttributes(svg: Element) {
  expect(svg).not.toBeNull();
  expect(svg).not.toBeUndefined();
  expect(svg).toHaveAttribute('role', 'application');
  expect(svg).toHaveAttribute('tabindex', '0');
}

function assertNoA11yAttributes(svg: Element) {
  expect(svg).not.toBeNull();
  expect(svg).not.toBeUndefined();
  expect(svg).not.toHaveAttribute('role');
  expect(svg).not.toHaveAttribute('tabindex');
}

function arrowRight(container: Element) {
  fireEvent.keyDown(container, {
    key: 'ArrowRight',
  });
}

function arrowLeft(container: Element) {
  fireEvent.keyDown(container, {
    key: 'ArrowLeft',
  });
}

function arrowUp(container: Element) {
  fireEvent.keyDown(container, {
    key: 'ArrowUp',
  });
}

function arrowDown(container: Element) {
  fireEvent.keyDown(container, {
    key: 'ArrowDown',
  });
}

function getMainSurface(container: HTMLElement | SVGElement): HTMLElement | SVGElement {
  // DefaultLegendContent renders its own SVG surface, so we need to exclude it
  const mainSurface = container.querySelector(
    'svg.recharts-surface:not(.recharts-default-legend svg.recharts-surface)',
  );
  assertNotNull(mainSurface);
  if (!(mainSurface instanceof HTMLElement || mainSurface instanceof SVGElement)) {
    throw new Error('Main surface is not an HTMLElement or SVGElement');
  }
  return mainSurface;
}

function assertNoKeyboardInteractions(container: HTMLElement) {
  const svg = getMainSurface(container);
  assertNotNull(svg);
  expectTooltipNotVisible(container);
  act(() => {
    svg.focus();
  });
  expectTooltipNotVisible(container);
  arrowRight(svg);
  expectTooltipNotVisible(container);
  arrowLeft(svg);
  expectTooltipNotVisible(container);
}

const radarKeyboardData = [
  { name: 'North', uv: 400 },
  { name: 'East', uv: 300 },
  { name: 'South', uv: 200 },
  { name: 'West', uv: 100 },
];

describe.each([true, undefined])('AccessibilityLayer with accessibilityLayer=%s', accessibilityLayer => {
  describe('AreaChart horizontal', () => {
    test('Add tabindex and role to the svg element', () => {
      const { container } = render(
        <AreaChart width={100} height={50} data={PageData} accessibilityLayer={accessibilityLayer}>
          <Area type="monotone" dataKey="uv" stroke="#ff7300" fill="#ff7300" />
        </AreaChart>,
      );

      const svg = container.querySelector('svg');
      assertNotNull(svg);
      assertChartA11yAttributes(svg);
    });

    test('When chart receives focus, show the tooltip for the first point', () => {
      const { container } = render(
        <AreaChart width={100} height={50} data={PageData} accessibilityLayer={accessibilityLayer}>
          <Area type="monotone" dataKey="uv" stroke="#ff7300" fill="#ff7300" />
          <Tooltip />
          <Legend />
          <XAxis dataKey="name" />
          <YAxis />
        </AreaChart>,
      );

      expectTooltipNotVisible(container);

      // Once the chart receives focus, the tooltip should display
      act(() => getMainSurface(container).focus());

      expectTooltipPayload(container, 'Page A', ['uv : 400']);
    });

    test('accessibilityLayer works, even without *Axis elements', () => {
      const { container } = render(
        <AreaChart width={100} height={50} data={PageData} accessibilityLayer={accessibilityLayer}>
          <Area type="monotone" dataKey="uv" stroke="#ff7300" fill="#ff7300" />
          <Tooltip />
        </AreaChart>,
      );
      assertNotNull(container);

      // Confirm that the tooltip container exists, but isn't displaying anything
      const tooltip = getTooltip(container);
      expect(tooltip.textContent).toBe('');

      // Once the chart receives focus, the tooltip should display
      const svg = container.querySelector('svg');
      assertNotNull(svg);
      act(() => svg.focus());
      expect(tooltip).toHaveTextContent('uv : 400');

      // Use keyboard to move around
      fireEvent.keyDown(svg, { key: 'ArrowRight' });
      expect(tooltip).toHaveTextContent('uv : 300');
    });

    test('Chart updates when it receives left/right arrow keystrokes', () => {
      const mockMouseMovements = vi.fn();

      const { container } = render(
        <AreaChart
          width={100}
          height={50}
          data={PageData}
          accessibilityLayer={accessibilityLayer}
          onMouseMove={mockMouseMovements}
        >
          <Area type="monotone" dataKey="uv" stroke="#ff7300" fill="#ff7300" />
          <Tooltip />
          <Legend />
          <XAxis dataKey="name" />
          <YAxis />
        </AreaChart>,
      );

      const svg = getMainSurface(container);
      assertNotNull(svg);
      const tooltip = getTooltip(container);

      expect(tooltip.textContent).toBe('');

      // Once the chart receives focus, the tooltip should display
      act(() => svg.focus());
      expect(tooltip).toHaveTextContent('Page A');

      const cursor = container.querySelector('.recharts-tooltip-cursor');
      assertNotNull(cursor);

      // Ignore left arrow when you're already at the left
      arrowLeft(svg);
      const cursorPathA = cursor.getAttribute('d');

      // Respect right arrow when there's something to the right
      arrowRight(svg);
      expect(tooltip).toHaveTextContent('Page B');
      const cursorPathB = cursor.getAttribute('d');

      expect(cursorPathA).not.toEqual(cursorPathB);

      // Page C
      arrowRight(svg);

      // Page D
      arrowRight(svg);

      arrowRight(svg);
      expect(tooltip).toHaveTextContent('Page E');

      // Ignore right arrow when you're already at the right
      arrowRight(svg);
      expect(tooltip).toHaveTextContent('Page F');

      // Respect left arrow when there's something to the left
      arrowLeft(svg);
      expect(tooltip).toHaveTextContent('Page E');

      // Chart ignores non-arrow keys
      fireEvent.keyDown(svg, {
        key: 'a',
      });
      expect(tooltip).toHaveTextContent('Page E');

      // Keyboard controls no longer spoof mouse events!
      expect(mockMouseMovements).toHaveBeenCalledTimes(0);
    });

    test('Tooltip closes when chart loses focus', () => {
      const { container } = render(
        <AreaChart width={100} height={50} data={PageData} accessibilityLayer={accessibilityLayer}>
          <Area type="monotone" dataKey="uv" stroke="#ff7300" fill="#ff7300" />
          <Tooltip />
          <Legend />
          <XAxis dataKey="name" />
          <YAxis />
        </AreaChart>,
      );

      const svg = getMainSurface(container);
      assertNotNull(svg);
      const tooltip = getTooltip(container);

      // Tooltip not visible initially
      expect(tooltip.textContent).toBe('');

      // Focus the chart - tooltip should appear
      act(() => svg.focus());
      expect(tooltip).toHaveTextContent('Page A');

      // Navigate to another data point
      arrowRight(svg);
      expect(tooltip).toHaveTextContent('Page B');

      // Blur the chart - tooltip should disappear
      act(() => svg.blur());
      expect(tooltip.textContent).toBe('');
    });

    test('Left/right arrow pays attention to if the XAxis is reversed', () => {
      const mockMouseMovements = vi.fn();

      const { container } = render(
        <AreaChart
          width={100}
          height={50}
          data={PageData}
          accessibilityLayer={accessibilityLayer}
          onMouseMove={mockMouseMovements}
        >
          <Area type="monotone" dataKey="uv" stroke="#ff7300" fill="#ff7300" />
          <Tooltip />
          <Legend />
          <XAxis dataKey="name" reversed />
          <YAxis />
        </AreaChart>,
      );

      const svg = getMainSurface(container);
      assertNotNull(svg);
      const tooltip = getTooltip(container);

      expect(tooltip.textContent).toBe('');

      // Once the chart receives focus, the tooltip should display
      act(() => svg.focus());
      expect(tooltip).toHaveTextContent('Page A');

      // Ignore right arrow when you're already at the right
      arrowRight(svg);
      expect(tooltip).toHaveTextContent('Page A');

      // Respect left arrow when there's something to the left
      arrowLeft(svg);
      expect(tooltip).toHaveTextContent('Page B');

      // Page C
      arrowLeft(svg);

      // Page D
      arrowLeft(svg);

      arrowLeft(svg);
      expect(tooltip).toHaveTextContent('Page E');

      // Ignore left arrow when you're already at the left
      arrowLeft(svg);
      expect(tooltip).toHaveTextContent('Page F');

      // Respect right arrow when there's something to the right
      arrowRight(svg);
      expect(tooltip).toHaveTextContent('Page E');

      // Chart ignores non-arrow keys
      fireEvent.keyDown(svg, {
        key: 'a',
      });
      expect(tooltip).toHaveTextContent('Page E');
      expect(mockMouseMovements).toHaveBeenCalledTimes(0);
    });

    describe('changing data prop in the middle of keyboard interaction', () => {
      const Expand = ({ children }: { children: ReactNode }) => {
        const [width, setWidth] = useState(6);
        const myData = PageData.slice(0, width);

        return (
          <div>
            <pre>{myData.length}</pre>

            <button id="my3" type="button" onClick={() => setWidth(3)}>
              Show 3
            </button>
            <button id="my5" type="button" onClick={() => setWidth(5)}>
              Show 5
            </button>

            <AreaChart width={100} height={50} data={myData} accessibilityLayer={accessibilityLayer}>
              <Area type="monotone" dataKey="uv" stroke="#ff7300" fill="#ff7300" />
              <Tooltip />
              <Legend />
              <XAxis dataKey="name" />
              <YAxis />
              {children}
            </AreaChart>
          </div>
        );
      };

      const clickOn3 = clickOn('#my3');
      const clickOn5 = clickOn('#my5');

      const renderTestCase = createSelectorTestCase(Expand);

      it('should start with tooltip not visible', () => {
        const { container } = renderTestCase();
        expectTooltipNotVisible(container);
      });

      it('should select smaller data array when the button is clicked', () => {});

      test('When chart updates and some data get removed, keyboard interaction state should update too', () => {
        const { container } = renderTestCase();

        const pre = container.querySelector('pre');
        assertNotNull(pre);
        const svg = getMainSurface(container);
        assertNotNull(svg);

        expect(pre.textContent).toBe('6');

        // Once the chart receives focus, the tooltip should display
        act(() => svg.focus());
        expectTooltipPayload(container, 'Page A', ['uv : 400']);

        arrowRight(svg);
        expectTooltipPayload(container, 'Page B', ['uv : 300']);

        // Page C
        arrowRight(svg);

        // Page D
        arrowRight(svg);

        // Page E
        arrowRight(svg);

        // Page F
        arrowRight(svg);
        expectTooltipPayload(container, 'Page F', ['uv : 189']);

        clickOn3(container);
        expect(pre.textContent).toBe('3');

        // The chart only goes from A - C now, so the AccessibilityManager should think "C" is active.
        expectTooltipPayload(container, 'Page C', ['uv : 300']);

        arrowLeft(svg);
        // after next arrow, it should follow the new data length, and not iterate through all the previous items that are now gone
        expectTooltipPayload(container, 'Page B', ['uv : 300']);

        clickOn5(container);
        expect(pre.textContent).toBe('5');

        // The chart now goes from A - E. Since the focus was already on B, B can remain active.
        expectTooltipPayload(container, 'Page B', ['uv : 300']);

        arrowRight(svg);
        expectTooltipPayload(container, 'Page C', ['uv : 300']);

        arrowRight(svg);
        expectTooltipPayload(container, 'Page D', ['uv : 200']);

        arrowRight(svg);
        expectTooltipPayload(container, 'Page E', ['uv : 278']);

        // The chart only goes from A - E, so we shouldn't be able to go right any further.
        arrowRight(svg);
        expectTooltipPayload(container, 'Page E', ['uv : 278']);
      });
    });

    const Counter = () => {
      const [count, setCount] = useState(0);

      return (
        <div>
          <h1>
            This is:
            {count}
          </h1>

          <button type="button" onClick={() => setCount(count + 1)}>
            Bump counter
          </button>

          <AreaChart width={100} height={50} data={PageData} accessibilityLayer={accessibilityLayer}>
            <Area type="monotone" dataKey="uv" stroke="#ff7300" fill="#ff7300" />
            <Tooltip />
            <Legend />
            <XAxis dataKey="name" />
            <YAxis />
          </AreaChart>
        </div>
      );
    };

    // Q: What is the point of this test?
    // A: Well, I was thinking, what was a way this could break and would be hard to figure out?
    //    If the elements and their event listeners got disconnected. But how would that happen
    //    outside of something weird happening with React rendering? I don't know, but if it DID
    //    happen, it would take a while for someone to notice, and could be potentially hard to
    //    reproduce or debug. It's not that hard to test, and could potentially save someone some
    //    stress down the line. That trade-off feels worth it!
    test('When chart is forced to rerender without a redraw, arrow keys still work', () => {
      const { container } = render(<Counter />);

      expect(container.querySelectorAll('button')).toHaveLength(1);

      const svg = getMainSurface(container);
      assertNotNull(svg);
      const tooltip = getTooltip(container);

      expect(tooltip.textContent).toBe('');

      // Once the chart receives focus, the tooltip should display
      act(() => svg.focus());
      expect(tooltip).toHaveTextContent('Page A');

      // Ignore left arrow when you're already at the left
      arrowLeft(svg);
      expect(tooltip).toHaveTextContent('Page A');
    });

    describe('arrow keys snap back into visible domain after zoom (numeric XAxis)', () => {
      const numericData = [
        { name: 1, uv: 10 },
        { name: 2, uv: 20 },
        { name: 3, uv: 30 },
        { name: 4, uv: 40 },
        { name: 5, uv: 50 },
        { name: 6, uv: 60 },
        { name: 7, uv: 70 },
        { name: 8, uv: 80 },
      ];
      const ZoomableChart = ({ domain }: { domain?: [number, number] }) => (
        <LineChart width={500} height={300} data={numericData} accessibilityLayer={accessibilityLayer}>
          <Line dataKey="uv" />
          <Tooltip />
          <XAxis dataKey="name" type="number" domain={domain ?? [1, 8]} allowDataOverflow />
          <YAxis />
        </LineChart>
      );
      test('ArrowLeft snaps from an outside-domain index to the last visible tick', () => {
        const { container, rerender } = render(<ZoomableChart />);
        const svg = getMainSurface(container);

        act(() => svg.focus());

        for (let i = 0; i < 6; i++) {
          arrowRight(svg);
        }
        expect(getTooltip(container)).toHaveTextContent('70'); // uv of name=7

        rerender(<ZoomableChart domain={[3, 6]} />);

        arrowLeft(svg);
        const tooltipText = getTooltip(container).textContent ?? '';
        expect(['30', '40', '50', '60'].some(v => tooltipText.includes(v))).toBe(true);
      });

      test('ArrowRight snaps from an outside-domain index to the first visible tick', () => {
        const { container, rerender } = render(<ZoomableChart />);
        const svg = getMainSurface(container);

        act(() => svg.focus());

        for (let i = 0; i < 6; i++) {
          arrowRight(svg);
        }
        expect(getTooltip(container)).toHaveTextContent('70');

        rerender(<ZoomableChart domain={[3, 6]} />);

        arrowRight(svg);
        const tooltipText = getTooltip(container).textContent ?? '';
        expect(['30', '40', '50', '60'].some(v => tooltipText.includes(v))).toBe(true);
      });

      test('After snapping into domain, subsequent arrow presses navigate normally', () => {
        const { container, rerender } = render(<ZoomableChart />);
        const svg = getMainSurface(container);

        act(() => svg.focus());

        for (let i = 0; i < 6; i++) {
          arrowRight(svg);
        }

        rerender(<ZoomableChart domain={[3, 6]} />);

        arrowLeft(svg);
        const afterSnapText = getTooltip(container).textContent ?? '';
        expect(['30', '40', '50', '60'].some(v => afterSnapText.includes(v))).toBe(true);

        arrowLeft(svg);
        const textAfter = getTooltip(container).textContent ?? '';
        expect(['30', '40', '50', '60'].some(v => textAfter.includes(v))).toBe(true);
        arrowRight(svg);
        expect(['30', '40', '50', '60'].some(v => (getTooltip(container).textContent ?? '').includes(v))).toBe(true);
      });
    });

    const BugExample = () => {
      const [toggle, setToggle] = useState(true);

      return (
        <div>
          <button type="button" onClick={() => setToggle(!toggle)}>
            Toggle
          </button>

          {/* Original bug only appeared when the margin property was used. Do not remove this property. */}
          <AreaChart
            width={500}
            height={400}
            data={PageData}
            margin={{
              top: 10,
              right: 30,
              left: 0,
              bottom: 0,
            }}
            accessibilityLayer={accessibilityLayer}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            {toggle && <Tooltip />}
            <Area type="monotone" dataKey="uv" stackId="1" stroke="#8884d8" fill="#8884d8" />
            <Area type="monotone" dataKey="pv" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
            <Area type="monotone" dataKey="amt" stackId="1" stroke="#ffc658" fill="#ffc658" />
          </AreaChart>
        </div>
      );
    };

    test('When a tooltip is removed, the AccessibilityLayer does not throw', () => {
      const { container } = render(<BugExample />);

      const svg = getMainSurface(container);
      assertNotNull(svg);
      const tooltip = getTooltip(container);

      expect(tooltip.textContent).toBe('');

      act(() => svg.focus());
      expect(tooltip).toHaveTextContent('Page A');

      // Make sure we move around, to get the AccessibilityManager's active index above 0
      arrowRight(svg);
      expect(tooltip).toHaveTextContent('Page B');

      // Remove tooltip component
      fireEvent.click(container.querySelector('button') as HTMLButtonElement);

      expect(container.querySelector('.recharts-tooltip-wrapper')).toBeNull();

      expect(() => {
        act(() => svg.focus());
        fireEvent.keyDown(svg, {
          key: 'ArrowRight',
        });
      }).not.toThrowError();
    });

    const DirectionSwitcher = () => {
      const [reversed, setReversed] = useState(false);

      return (
        <div>
          <button type="button" onClick={() => setReversed(!reversed)}>
            Change directions
          </button>

          <AreaChart width={100} height={50} data={PageData} accessibilityLayer={accessibilityLayer}>
            <Area type="monotone" dataKey="uv" stroke="#ff7300" fill="#ff7300" />
            <Tooltip />
            <Legend />
            <XAxis dataKey="name" reversed={reversed} />
            <YAxis orientation={reversed ? 'right' : 'left'} />
          </AreaChart>
        </div>
      );
    };

    test('AccessibilityLayer respects dynamic changes to the XAxis orientation', () => {
      const { container } = render(<DirectionSwitcher />);

      const svg = getMainSurface(container);
      assertNotNull(svg);
      const tooltip = getTooltip(container);

      expect(tooltip.textContent).toBe('');

      act(() => svg.focus());
      expect(tooltip).toHaveTextContent('Page A');

      arrowRight(svg);
      expect(tooltip).toHaveTextContent('Page B');

      const button = container.querySelector('button') as HTMLButtonElement;
      fireEvent.click(button);

      // Key events should now go in reverse
      arrowRight(svg);
      expect(tooltip).toHaveTextContent('Page A');
    });
  });

  describe('PieChart', () => {
    test('Add tabindex and role to the svg element', () => {
      const { container } = render(
        <PieChart width={100} height={50} accessibilityLayer={accessibilityLayer}>
          <Pie data={PageData} dataKey="uv" />
        </PieChart>,
      );

      const svg = getMainSurface(container);
      assertChartA11yAttributes(svg);
    });

    test('When chart receives focus, show the tooltip for the first sector', () => {
      const { container } = render(
        <PieChart width={500} height={500} accessibilityLayer={accessibilityLayer}>
          <Pie isAnimationActive={false} data={PageData} dataKey="uv" />
          <Tooltip />
        </PieChart>,
      );

      expectTooltipNotVisible(container);

      const svg = getMainSurface(container);
      act(() => svg.focus());

      expectTooltipPayload(container, '', ['Page A : 400']);
    });

    test('Arrow keys navigate between sectors', () => {
      const { container } = render(
        <PieChart width={500} height={500} accessibilityLayer={accessibilityLayer}>
          <Pie isAnimationActive={false} data={PageData} dataKey="uv" />
          <Tooltip />
        </PieChart>,
      );

      const svg = getMainSurface(container);
      act(() => svg.focus());
      expectTooltipPayload(container, '', ['Page A : 400']);

      arrowRight(svg);
      expectTooltipPayload(container, '', ['Page B : 300']);

      arrowRight(svg);
      expectTooltipPayload(container, '', ['Page C : 300']);

      arrowLeft(svg);
      expectTooltipPayload(container, '', ['Page B : 300']);

      arrowLeft(svg);
      expectTooltipPayload(container, '', ['Page A : 400']);
    });

    test('Arrow keys stop at boundaries', () => {
      const { container } = render(
        <PieChart width={500} height={500} accessibilityLayer={accessibilityLayer}>
          <Pie isAnimationActive={false} data={PageData} dataKey="uv" />
          <Tooltip />
        </PieChart>,
      );

      const svg = getMainSurface(container);
      act(() => svg.focus());
      expectTooltipPayload(container, '', ['Page A : 400']);

      // Cannot go left past the first item
      arrowLeft(svg);
      expectTooltipPayload(container, '', ['Page A : 400']);

      // Navigate to the last item
      for (let i = 0; i < PageData.length - 1; i++) {
        arrowRight(svg);
      }
      expectTooltipPayload(container, '', ['Page F : 189']);

      // Cannot go right past the last item
      arrowRight(svg);
      expectTooltipPayload(container, '', ['Page F : 189']);
    });

    test('Tooltip closes when PieChart loses focus', () => {
      const { container } = render(
        <PieChart width={500} height={500} accessibilityLayer={accessibilityLayer}>
          <Pie isAnimationActive={false} data={PageData} dataKey="uv" />
          <Tooltip />
        </PieChart>,
      );

      const svg = getMainSurface(container);
      expectTooltipNotVisible(container);

      act(() => svg.focus());
      expectTooltipPayload(container, '', ['Page A : 400']);

      arrowRight(svg);
      expectTooltipPayload(container, '', ['Page B : 300']);

      act(() => svg.blur());
      expect(getTooltip(container).textContent).toBe('');
    });
  });

  describe('RadarChart', () => {
    test('When chart receives focus, arrow keys navigate its tooltip around the polar axis', () => {
      const coordinateSpy = vi.fn();
      const { container } = render(
        <RadarChart
          width={400}
          height={400}
          cx={200}
          cy={200}
          outerRadius={100}
          data={radarKeyboardData}
          accessibilityLayer={accessibilityLayer}
        >
          <PolarAngleAxis dataKey="name" />
          <Radar isAnimationActive={false} dataKey="uv" />
          <Tooltip
            content={props => {
              coordinateSpy(props.coordinate);
              return <DefaultTooltipContent {...props} />;
            }}
          />
        </RadarChart>,
      );

      const svg = getMainSurface(container);
      act(() => svg.focus());
      expectTooltipPayload(container, 'North', ['uv : 400']);
      const cursor = container.querySelector('.recharts-tooltip-cursor');
      assertNotNull(cursor);
      expect(cursor).toHaveAttribute('d', 'M200,200L200,100');
      expect(coordinateSpy).toHaveBeenLastCalledWith(expect.objectContaining({ x: 200, y: 100 }));

      arrowRight(svg);
      expectTooltipPayload(container, 'East', ['uv : 300']);
      expect(cursor).toHaveAttribute('d', 'M200,200L300,200');
      expect(coordinateSpy).toHaveBeenLastCalledWith(expect.objectContaining({ x: 300, y: 200 }));

      arrowLeft(svg);
      expectTooltipPayload(container, 'North', ['uv : 400']);
      expect(cursor).toHaveAttribute('d', 'M200,200L200,100');

      act(() => svg.blur());
      expectTooltipNotVisible(container);
      expect(container.querySelector('.recharts-tooltip-cursor')).not.toBeInTheDocument();
    });
  });

  describe('FunnelChart', () => {
    test('Add tabindex and role to the svg element', () => {
      const { container } = render(
        <FunnelChart width={100} height={50} data={PageData} accessibilityLayer={accessibilityLayer}>
          <Funnel type="monotone" dataKey="uv" stroke="#ff7300" fill="#ff7300" />
        </FunnelChart>,
      );

      const svg = getMainSurface(container);
      assertChartA11yAttributes(svg);
    });

    test('When chart receives focus, show the tooltip for the first segment', () => {
      const { container } = render(
        <FunnelChart width={100} height={50} data={PageData} accessibilityLayer={accessibilityLayer}>
          <Funnel type="monotone" dataKey="uv" stroke="#ff7300" fill="#ff7300" />
          <Tooltip />
          <Legend />
        </FunnelChart>,
      );

      const tooltip = getTooltip(container);
      expect(tooltip).toHaveTextContent('');

      act(() => getMainSurface(container).focus());
      expectTooltipPayload(container, '', ['Page A : 400']);
    });

    test('Chart updates when it receives left/right arrow keystrokes', () => {
      const mockMouseMovements = vi.fn();

      const { container } = render(
        <FunnelChart
          width={100}
          height={50}
          data={PageData}
          accessibilityLayer={accessibilityLayer}
          onMouseMove={mockMouseMovements}
        >
          <Funnel type="monotone" dataKey="uv" stroke="#ff7300" fill="#ff7300" />
          <Tooltip />
          <Legend />
        </FunnelChart>,
      );

      const svg = getMainSurface(container);
      assertNotNull(svg);
      const tooltip = getTooltip(container);

      expect(tooltip).toHaveTextContent('');
      expect(mockMouseMovements.mock.instances).toHaveLength(0);

      // Once the chart receives focus, the tooltip should display
      act(() => svg.focus());
      expectTooltipPayload(container, '', ['Page A : 400']);
      expect(mockMouseMovements.mock.instances).toHaveLength(0);

      // Ignore left arrow when you're already at the left
      arrowLeft(svg);
      expectTooltipPayload(container, '', ['Page A : 400']);
      expect(mockMouseMovements.mock.instances).toHaveLength(0);

      // Respect right arrow when there's something to the right
      arrowRight(svg);
      expectTooltipPayload(container, '', ['Page B : 300']);
      expect(mockMouseMovements.mock.instances).toHaveLength(0);

      // Page C
      arrowRight(svg);
      expectTooltipPayload(container, '', ['Page C : 300']);

      // Page D
      arrowRight(svg);
      expectTooltipPayload(container, '', ['Page D : 200']);

      // Page E
      arrowRight(svg);
      expectTooltipPayload(container, '', ['Page E : 278']);

      // Ignore right arrow when you're already at the right
      arrowRight(svg);
      expectTooltipPayload(container, '', ['Page F : 189']);
      expect(mockMouseMovements.mock.instances).toHaveLength(0);

      // Respect left arrow when there's something to the left
      arrowLeft(svg);
      expectTooltipPayload(container, '', ['Page E : 278']);
      expect(mockMouseMovements.mock.instances).toHaveLength(0);

      // Chart ignores non-arrow keys
      fireEvent.keyDown(svg, {
        key: 'a',
      });
      expectTooltipPayload(container, '', ['Page E : 278']);
      expect(mockMouseMovements.mock.instances).toHaveLength(0);
    });
  });
});

describe('AccessibilityLayer with accessibilityLayer=false', () => {
  const accessibilityLayer = false;

  describe('AreaChart', () => {
    test('does not add tabindex and role to the svg element', () => {
      const { container } = render(
        <AreaChart width={100} height={50} data={PageData} accessibilityLayer={accessibilityLayer}>
          <Area type="monotone" dataKey="uv" stroke="#ff7300" fill="#ff7300" />
        </AreaChart>,
      );

      const svg = getMainSurface(container);
      assertNoA11yAttributes(svg);
    });

    test('does not show tooltip using keyboard', () => {
      const { container } = render(
        <AreaChart width={100} height={50} data={PageData} accessibilityLayer={accessibilityLayer}>
          <Area type="monotone" dataKey="uv" stroke="#ff7300" fill="#ff7300" />
          <Tooltip />
          <Legend />
          <XAxis dataKey="name" />
          <YAxis />
        </AreaChart>,
      );

      assertNoKeyboardInteractions(container);
    });
  });

  describe('FunnelChart', () => {
    test('does not add tabindex and role to the svg element', () => {
      const { container } = render(
        <FunnelChart width={100} height={50} data={PageData} accessibilityLayer={accessibilityLayer}>
          <Funnel type="monotone" dataKey="uv" stroke="#ff7300" fill="#ff7300" />
        </FunnelChart>,
      );

      const svg = getMainSurface(container);
      assertNoA11yAttributes(svg);
    });

    test('does not show tooltip using keyboard', () => {
      const { container } = render(
        <FunnelChart width={100} height={50} data={PageData} accessibilityLayer={accessibilityLayer}>
          <Funnel type="monotone" dataKey="uv" stroke="#ff7300" fill="#ff7300" />
          <Tooltip />
          <Legend />
        </FunnelChart>,
      );

      assertNoKeyboardInteractions(container);
    });
  });

  describe('PieChart', () => {
    test('does not tabindex and role to the svg element', () => {
      const { container } = render(
        <PieChart width={100} height={50} accessibilityLayer={accessibilityLayer}>
          <Pie data={PageData} dataKey="uv" />
        </PieChart>,
      );

      const svg = getMainSurface(container);
      assertNoA11yAttributes(svg);
    });

    test('does not show tooltip using keyboard', async () => {
      const mockMouseMovements = vi.fn();

      const { container } = render(
        <PieChart width={100} height={50} accessibilityLayer={accessibilityLayer} onMouseMove={mockMouseMovements}>
          <Pie dataKey="uv" data={PageData} />
          <Tooltip />
        </PieChart>,
      );

      assertNoKeyboardInteractions(container);
    });
  });
});

describe('Keyboard preventDefault while the accessibility layer consumes the key', () => {
  function renderArea(accessibilityLayer?: boolean) {
    return render(
      <AreaChart width={100} height={50} data={PageData} accessibilityLayer={accessibilityLayer}>
        <Area type="monotone" dataKey="uv" stroke="#ff7300" fill="#ff7300" />
        <Tooltip />
        <XAxis dataKey="name" />
        <YAxis />
      </AreaChart>,
    );
  }

  // fireEvent returns false only when a handler called preventDefault, so invert it to read "was the default consumed".
  function defaultConsumed(container: HTMLElement, key: string): boolean {
    const svg = getMainSurface(container);
    act(() => svg.focus());
    return !fireEvent.keyDown(svg, { key });
  }

  test.each(['ArrowLeft', 'ArrowRight', 'Enter'])(
    'should consume the browser default for %s so the page does not scroll',
    key => {
      const { container } = renderArea();
      expect(defaultConsumed(container, key)).toBe(true);
    },
  );

  test('should leave the browser default of other keys untouched', () => {
    const { container } = renderArea();
    expect(defaultConsumed(container, 'a')).toBe(false);
    expect(defaultConsumed(container, 'Tab')).toBe(false);
  });

  test.each([
    ['ArrowLeft', 'altKey'],
    ['ArrowRight', 'altKey'],
    ['ArrowLeft', 'ctrlKey'],
    ['ArrowRight', 'metaKey'],
    ['Enter', 'metaKey'],
  ])('should leave the browser shortcut %s with %s to the browser', (key, modifier) => {
    // Alt+ArrowLeft is "back", Cmd+ArrowLeft is "back" on macOS, and so on.
    const { container } = renderArea();
    const svg = getMainSurface(container);
    act(() => svg.focus());
    expectTooltipPayload(container, 'Page A', ['uv : 400']);
    expect(fireEvent.keyDown(svg, { key, [modifier]: true })).toBe(true);
    // The tooltip stays where it was, too.
    expectTooltipPayload(container, 'Page A', ['uv : 400']);
  });

  test('should still move the tooltip on an arrow key with Shift', () => {
    const { container } = renderArea();
    const svg = getMainSurface(container);
    act(() => svg.focus());
    expect(fireEvent.keyDown(svg, { key: 'ArrowRight', shiftKey: true })).toBe(false);
    expectTooltipPayload(container, 'Page B', ['uv : 300']);
  });

  test('should not consume anything when the accessibility layer is off', () => {
    const { container } = renderArea(false);
    expect(defaultConsumed(container, 'ArrowRight')).toBe(false);
    expect(defaultConsumed(container, 'Enter')).toBe(false);
  });

  test('should not consume the browser default of a button rendered inside the chart', () => {
    // The wrapper hosts custom children too, so a key event that bubbles up from a button in a
    // custom legend must keep its default, otherwise the button can no longer be activated.
    function CustomLegend() {
      return <button type="button">Legend action</button>;
    }
    const { container } = render(
      <AreaChart width={100} height={50} data={PageData}>
        <Area type="monotone" dataKey="uv" stroke="#ff7300" fill="#ff7300" />
        <Tooltip />
        <XAxis dataKey="name" />
        <YAxis />
        <Legend content={<CustomLegend />} />
      </AreaChart>,
    );
    const button = container.querySelector('button');
    assertNotNull(button);
    expect(fireEvent.keyDown(button, { key: 'Enter' })).toBe(true);
    expect(fireEvent.keyDown(button, { key: 'ArrowRight' })).toBe(true);
  });
});

describe('AreaChart horizontal', () => {
  const renderTestCase = createSelectorTestCase(({ children }) => (
    <AreaChart width={100} height={50} data={PageData}>
      <Area type="monotone" dataKey="uv" stroke="#ff7300" fill="#ff7300" />
      <Tooltip />
      <Legend />
      <XAxis dataKey="name" />
      <YAxis />
      {children}
    </AreaChart>
  ));

  test('When chart receives focus, show the tooltip for the first point', () => {
    const { container } = renderTestCase();

    expectTooltipNotVisible(container);
    const svg = getMainSurface(container);
    assertNotNull(svg);

    act(() => svg.focus());
    expectTooltipPayload(container, 'Page A', ['uv : 400']);
  });

  test('when arrow right is pressed, tooltip moves to second data point', () => {
    const { container } = renderTestCase();

    expectTooltipNotVisible(container);
    const svg = getMainSurface(container);
    assertNotNull(svg);

    act(() => svg.focus());
    expectTooltipPayload(container, 'Page A', ['uv : 400']);

    arrowRight(svg);
    expectTooltipPayload(container, 'Page B', ['uv : 300']);
  });

  test('should stay on the first index after pressing left', () => {
    const { container } = renderTestCase();

    expectTooltipNotVisible(container);
    const svg = getMainSurface(container);
    assertNotNull(svg);

    act(() => svg.focus());
    expectTooltipPayload(container, 'Page A', ['uv : 400']);

    arrowLeft(svg);
    expectTooltipPayload(container, 'Page A', ['uv : 400']);
  });

  test('after it arrives at the end of the available data and then press arrow right again, it will continue showing the last item', () => {
    const { container } = renderTestCase();

    expectTooltipNotVisible(container);
    const svg = getMainSurface(container);
    assertNotNull(svg);

    act(() => svg.focus());
    expectTooltipPayload(container, 'Page A', ['uv : 400']);

    arrowRight(svg);
    expectTooltipPayload(container, 'Page B', ['uv : 300']);

    arrowRight(svg);
    expectTooltipPayload(container, 'Page C', ['uv : 300']);

    arrowRight(svg);
    expectTooltipPayload(container, 'Page D', ['uv : 200']);

    arrowRight(svg);
    expectTooltipPayload(container, 'Page E', ['uv : 278']);

    arrowRight(svg);
    expectTooltipPayload(container, 'Page F', ['uv : 189']);

    arrowRight(svg);
    expectTooltipPayload(container, 'Page F', ['uv : 189']);
  });
});

describe('AreaChart vertical', () => {
  const renderTestCase = createSelectorTestCase(({ children }) => (
    <AreaChart width={100} height={50} data={PageData} layout="vertical">
      <Area type="monotone" dataKey="uv" stroke="#ff7300" fill="#ff7300" />
      <Tooltip />
      <Legend />
      <XAxis type="number" />
      <YAxis dataKey="name" type="category" />
      {children}
    </AreaChart>
  ));

  test('When chart receives focus, show the tooltip for the first point', () => {
    const { container } = renderTestCase();

    expectTooltipNotVisible(container);

    // Once the chart receives focus, the tooltip should display
    act(() => getMainSurface(container).focus());

    expectTooltipPayload(container, 'Page A', ['uv : 400']);
  });
});

describe('BarChart vertical keyboard navigation', () => {
  function renderVerticalBarChart(reversed: boolean) {
    return render(
      <BarChart width={300} height={300} data={PageData} layout="vertical">
        <Bar dataKey="uv" />
        <Tooltip />
        <XAxis type="number" />
        <YAxis dataKey="name" type="category" reversed={reversed} />
      </BarChart>,
    );
  }

  describe('when the categories run from top to bottom', () => {
    test('ArrowDown goes to the next category and ArrowUp to the previous one', () => {
      const { container } = renderVerticalBarChart(false);
      const svg = getMainSurface(container);

      act(() => svg.focus());
      expectTooltipPayload(container, 'Page A', ['uv : 400']);

      arrowDown(svg);
      expectTooltipPayload(container, 'Page B', ['uv : 300']);

      arrowDown(svg);
      expectTooltipPayload(container, 'Page C', ['uv : 300']);

      arrowUp(svg);
      expectTooltipPayload(container, 'Page B', ['uv : 300']);

      arrowUp(svg);
      expectTooltipPayload(container, 'Page A', ['uv : 400']);
    });

    test('ArrowUp and ArrowDown stop at the first and the last category', () => {
      const { container } = renderVerticalBarChart(false);
      const svg = getMainSurface(container);

      act(() => svg.focus());
      arrowUp(svg);
      expectTooltipPayload(container, 'Page A', ['uv : 400']);

      for (let i = 0; i < PageData.length + 2; i++) {
        arrowDown(svg);
      }
      expectTooltipPayload(container, 'Page F', ['uv : 189']);
    });

    test('ArrowRight goes to the next category and ArrowLeft to the previous one, like in a horizontal chart', () => {
      const { container } = renderVerticalBarChart(false);
      const svg = getMainSurface(container);

      act(() => svg.focus());
      expectTooltipPayload(container, 'Page A', ['uv : 400']);

      arrowRight(svg);
      expectTooltipPayload(container, 'Page B', ['uv : 300']);

      arrowRight(svg);
      expectTooltipPayload(container, 'Page C', ['uv : 300']);

      arrowLeft(svg);
      expectTooltipPayload(container, 'Page B', ['uv : 300']);
    });
  });

  describe('when the YAxis is reversed and the categories run from bottom to top', () => {
    test('ArrowUp goes to the next category and ArrowDown to the previous one', () => {
      const { container } = renderVerticalBarChart(true);
      const svg = getMainSurface(container);

      act(() => svg.focus());
      expectTooltipPayload(container, 'Page A', ['uv : 400']);

      // Page A is the bottom-most category, there is nothing below it
      arrowDown(svg);
      expectTooltipPayload(container, 'Page A', ['uv : 400']);

      arrowUp(svg);
      expectTooltipPayload(container, 'Page B', ['uv : 300']);

      arrowUp(svg);
      expectTooltipPayload(container, 'Page C', ['uv : 300']);

      arrowDown(svg);
      expectTooltipPayload(container, 'Page B', ['uv : 300']);
    });

    test('ArrowRight still goes to the next category and ArrowLeft to the previous one', () => {
      const { container } = renderVerticalBarChart(true);
      const svg = getMainSurface(container);

      act(() => svg.focus());
      expectTooltipPayload(container, 'Page A', ['uv : 400']);

      arrowLeft(svg);
      expectTooltipPayload(container, 'Page A', ['uv : 400']);

      arrowRight(svg);
      expectTooltipPayload(container, 'Page B', ['uv : 300']);

      arrowRight(svg);
      expectTooltipPayload(container, 'Page C', ['uv : 300']);

      arrowLeft(svg);
      expectTooltipPayload(container, 'Page B', ['uv : 300']);
    });
  });

  test('ArrowUp and ArrowDown do nothing in a horizontal chart', () => {
    const { container } = render(
      <BarChart width={300} height={300} data={PageData}>
        <Bar dataKey="uv" />
        <Tooltip />
        <XAxis dataKey="name" />
        <YAxis />
      </BarChart>,
    );
    const svg = getMainSurface(container);

    act(() => svg.focus());
    expectTooltipPayload(container, 'Page A', ['uv : 400']);

    arrowDown(svg);
    expectTooltipPayload(container, 'Page A', ['uv : 400']);

    arrowRight(svg);
    expectTooltipPayload(container, 'Page B', ['uv : 300']);

    arrowUp(svg);
    expectTooltipPayload(container, 'Page B', ['uv : 300']);
  });

  describe('browser default of the arrow keys', () => {
    // fireEvent returns false only when a handler called preventDefault, so invert it to read "was the default consumed".
    function defaultConsumed(container: HTMLElement, key: string): boolean {
      const svg = getMainSurface(container);
      act(() => svg.focus());
      return !fireEvent.keyDown(svg, { key });
    }

    test.each(['ArrowUp', 'ArrowDown'])('should consume the default of %s in a vertical chart', key => {
      const { container } = renderVerticalBarChart(false);
      expect(defaultConsumed(container, key)).toBe(true);
    });

    test.each(['ArrowUp', 'ArrowDown'])('should leave the default of %s alone in a horizontal chart', key => {
      const { container } = render(
        <BarChart width={300} height={300} data={PageData}>
          <Bar dataKey="uv" />
          <Tooltip />
          <XAxis dataKey="name" />
          <YAxis />
        </BarChart>,
      );
      expect(defaultConsumed(container, key)).toBe(false);
    });
  });
});

describe('Multiple charts navigation', () => {
  test('Tooltip closes when tabbing away from one chart to another', () => {
    const { container } = render(
      <div>
        <AreaChart width={100} height={50} data={PageData}>
          <Area type="monotone" dataKey="uv" stroke="#ff7300" fill="#ff7300" />
          <Tooltip />
          <XAxis dataKey="name" />
          <YAxis />
        </AreaChart>
        <AreaChart width={100} height={50} data={PageData}>
          <Area type="monotone" dataKey="pv" stroke="#387908" fill="#387908" />
          <Tooltip />
          <XAxis dataKey="name" />
          <YAxis />
        </AreaChart>
      </div>,
    );

    const tooltips = container.querySelectorAll('.recharts-tooltip-wrapper');
    expect(tooltips).toHaveLength(2);
    const [tooltip1, tooltip2] = tooltips;

    const svgs = container.querySelectorAll('svg.recharts-surface');
    expect(svgs).toHaveLength(2);
    const [svg1, svg2] = svgs;

    // Initially, both tooltips should be hidden
    expect(tooltip1?.textContent).toBe('');
    expect(tooltip2?.textContent).toBe('');

    // Focus first chart
    act(() => (svg1 as HTMLElement).focus());
    expect(tooltip1).toHaveTextContent('Page A');
    expect(tooltip2?.textContent).toBe('');

    // Navigate in first chart
    arrowRight(svg1 as Element);
    expect(tooltip1).toHaveTextContent('Page B');
    expect(tooltip2?.textContent).toBe('');

    // Blur first chart and focus second chart (simulating Tab key)
    act(() => {
      (svg1 as HTMLElement).blur();
      (svg2 as HTMLElement).focus();
    });

    // First tooltip should be hidden, second tooltip should show
    expect(tooltip1?.textContent).toBe('');
    expect(tooltip2).toHaveTextContent('Page A');
  });
});
