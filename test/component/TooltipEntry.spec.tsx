import React, { ReactNode, useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent } from '@testing-library/react';
import {
  Bar,
  BarChart,
  Brush,
  Line,
  LineChart,
  ReferenceArea,
  ReferenceDot,
  ReferenceLine,
  TooltipEntry,
  Scatter,
  ScatterChart,
  Tooltip,
  TooltipProps,
  XAxis,
  YAxis,
} from '../../src';
import { useAppSelector } from '../../src/state/hooks';
import { rechartsTestRender } from '../helper/createSelectorTestCase';
import { mockGetBoundingClientRect } from '../helper/mockGetBoundingClientRect';
import { assertNotNull } from '../helper/assertNotNull';
import { expectTooltipCoordinate, expectTooltipNotVisible, expectTooltipPayload } from './Tooltip/tooltipTestHelpers';

const data = [
  { x: 0, y: 20 },
  { x: 50, y: 60 },
  { x: 100, y: 40 },
];

/** The plot area of each chart is 400 by 400 pixels and starts at 0, 0, so one unit of each axis is 4 pixels. */
const chartProps = { width: 400, height: 400, data, margin: { top: 0, right: 0, bottom: 0, left: 0 } };
const axes = (
  <>
    <XAxis dataKey="x" type="number" domain={[0, 100]} hide />
    <YAxis dataKey="y" type="number" domain={[0, 100]} hide />
  </>
);

/** jsdom has no layout. The tests in test-vr cover which shapes the browser finds. */
function mockElementsFromPoint() {
  const isBetween = (value: number, start: number, end: number) => value >= start - 0.5 && value <= end + 0.5;
  document.elementsFromPoint = (x, y) =>
    Array.from(
      document.querySelectorAll(
        '.recharts-reference-line-line, .recharts-reference-area-rect, .recharts-reference-dot-dot',
      ),
    ).filter(shape => {
      const [x1 = 0, x2 = 0, y1 = 0, y2 = 0, left = 0, width = 0, top = 0, height = 0, cx = 0, cy = 0, r = 0] = [
        'x1',
        'x2',
        'y1',
        'y2',
        'x',
        'width',
        'y',
        'height',
        'cx',
        'cy',
        'r',
      ].map(name => Number(shape.getAttribute(name)));
      if (shape.tagName === 'line') {
        return isBetween(x, x1, x2) && isBetween(y, y1, y2);
      }
      return shape.tagName === 'circle'
        ? Math.hypot(x - cx, y - cy) <= r
        : isBetween(x, left, left + width) && isBetween(y, top, top + height);
    });
  document.elementFromPoint = (x, y) =>
    document.elementsFromPoint(x, y)[0] ?? document.querySelector('.recharts-surface');
}

function renderChart(chart: ReactNode) {
  const { container, rerender } = rechartsTestRender(chart);
  const wrapper = container.querySelector('.recharts-wrapper');
  assertNotNull(wrapper);
  const fire = (event: 'mouseMove' | 'click', clientX: number, clientY: number) => {
    fireEvent[event](wrapper, { clientX, clientY });
    act(() => {
      vi.runOnlyPendingTimers();
    });
  };
  const touch = (...touches: ReadonlyArray<{ clientX: number; clientY: number }>) => {
    const touched = document.elementFromPoint(touches[0].clientX, touches[0].clientY);
    assertNotNull(touched);
    fireEvent.touchStart(touched, { touches });
    fireEvent.touchMove(touched, { touches });
    act(() => {
      vi.runOnlyPendingTimers();
    });
  };
  /** The mouse goes to the second Scatter point, clicks it, and leaves it again. */
  const clickPoint = () => {
    const point = container.querySelectorAll('.recharts-scatter-symbol')[1];
    assertNotNull(point);
    fireEvent.mouseEnter(point);
    fireEvent.click(point, { clientX: 200, clientY: 160 });
    fireEvent.mouseLeave(point);
  };
  return { container, wrapper, fire, touch, clickPoint, rerender };
}

/** The Tooltip of a ScatterChart shows data only on a point, so elsewhere it shows only the reference elements. */
const scatterChart = (children: ReactNode, tooltip: TooltipProps = {}, syncId?: string) => (
  <ScatterChart {...chartProps} syncId={syncId}>
    {axes}
    <Scatter isAnimationActive={false} />
    <Tooltip isAnimationActive={false} {...tooltip} />
    {children}
  </ScatterChart>
);

const lineChart = (children: ReactNode) => (
  <LineChart {...chartProps}>
    {axes}
    <Line dataKey="y" isAnimationActive={false} />
    <Tooltip isAnimationActive={false} />
    {children}
  </LineChart>
);

const target = (
  <ReferenceLine y={50}>
    <TooltipEntry name="Target" value={50} unit=" ms" color="red" />
  </ReferenceLine>
);

describe('TooltipEntry', () => {
  beforeEach(() => {
    mockGetBoundingClientRect({ width: 10, height: 10 });
    mockElementsFromPoint();
  });

  afterEach(() => {
    Reflect.deleteProperty(document, 'elementsFromPoint');
    Reflect.deleteProperty(document, 'elementFromPoint');
  });

  it('should show the entry while the pointer is on a ReferenceLine', () => {
    const { container, wrapper, fire } = renderChart(scatterChart(target));
    expectTooltipNotVisible(container);

    fire('mouseMove', 100, 200);
    expectTooltipPayload(container, '', ['Target : 50 ms']);
    expectTooltipCoordinate(container, { x: 110, y: 210 });

    fire('mouseMove', 100, 230);
    expectTooltipNotVisible(container);

    fire('mouseMove', 100, 200);
    fireEvent.mouseLeave(wrapper);
    expectTooltipNotVisible(container);
  });

  it('should show the entry of a ReferenceArea and of a ReferenceDot', () => {
    const { container, fire } = renderChart(
      scatterChart(
        <>
          <ReferenceArea x1={10} x2={30} y1={60} y2={80}>
            <TooltipEntry name="Downtime" value={[10, 30]} />
          </ReferenceArea>
          <ReferenceDot x={75} y={25} r={40}>
            <TooltipEntry name="Release" value="v2" />
          </ReferenceDot>
        </>,
      ),
    );

    fire('mouseMove', 110, 120);
    expectTooltipPayload(container, '', ['Downtime : 10 ~ 30']);

    fire('mouseMove', 130, 120);
    expectTooltipNotVisible(container);

    fire('mouseMove', 335, 300);
    expectTooltipPayload(container, '', ['Release : v2']);

    fire('mouseMove', 335, 335);
    expectTooltipNotVisible(container);
  });

  it('should show all reference elements at the pointer, until they unmount', () => {
    const zone = (
      <ReferenceArea y1={40} y2={60}>
        <TooltipEntry name="Zone" value="40 to 60" />
      </ReferenceArea>
    );
    const { container, fire, rerender } = renderChart(
      scatterChart(
        <>
          {zone}
          {target}
        </>,
      ),
    );
    fire('mouseMove', 100, 200);
    expectTooltipPayload(container, '', ['Target : 50 ms', 'Zone : 40 to 60']);

    rerender(scatterChart(<>{zone}</>));
    expectTooltipPayload(container, '', ['Zone : 40 to 60']);

    rerender(scatterChart(null));
    expectTooltipNotVisible(container);
    fire('mouseMove', 100, 300);
    rerender(scatterChart(zone));
    expectTooltipNotVisible(container);
  });

  it('should follow a change of the reference element while the pointer stays', () => {
    const lineAt = (y: number, name: string) =>
      scatterChart(
        <ReferenceLine y={y}>
          <TooltipEntry name={name} value={y} />
        </ReferenceLine>,
      );
    const { container, fire, rerender } = renderChart(lineAt(50, 'Target'));
    fire('mouseMove', 100, 200);
    expectTooltipPayload(container, '', ['Target : 50']);

    rerender(lineAt(50, 'Limit'));
    expectTooltipPayload(container, '', ['Limit : 50']);

    rerender(lineAt(80, 'Limit'));
    expectTooltipNotVisible(container);
  });

  it('should show an entry that is added while the pointer stays', () => {
    let showEntry = () => {};
    const LateEntry = () => {
      const [isShown, setIsShown] = useState(false);
      showEntry = () => setIsShown(true);
      return isShown && <TooltipEntry name="Late" value={1} />;
    };
    const { container, fire } = renderChart(
      scatterChart(
        <>
          {target}
          <ReferenceLine y={50}>
            <LateEntry />
          </ReferenceLine>
        </>,
      ),
    );
    fire('mouseMove', 100, 200);
    expectTooltipPayload(container, '', ['Target : 50 ms']);

    act(() => showEntry());
    expectTooltipPayload(container, '', ['Late : 1', 'Target : 50 ms']);
  });

  it('should keep the order of entries without a name while the pointer moves', () => {
    mockGetBoundingClientRect({ width: 400, height: 400, right: 400, bottom: 400 });
    const { container, fire } = renderChart(
      scatterChart(
        <>
          <ReferenceLine y={50}>
            <TooltipEntry value="line" />
          </ReferenceLine>
          <ReferenceArea y1={40} y2={60}>
            <TooltipEntry value="area" />
          </ReferenceArea>
        </>,
      ),
    );

    fire('mouseMove', 100, 200);
    expectTooltipPayload(container, '', ['line', 'area']);

    fire('mouseMove', 100, 202);
    expectTooltipPayload(container, '', ['line', 'area']);
  });

  it('should ask the browser only once for all the reference elements', () => {
    const { fire } = renderChart(
      scatterChart(
        <>
          {target}
          {target}
          {target}
        </>,
      ),
    );
    const elementsFromPoint = vi.spyOn(document, 'elementsFromPoint');
    fire('mouseMove', 100, 300);
    expect(elementsFromPoint).toHaveBeenCalledTimes(1);
  });

  it('should show no cursor at a reference element outside of the plot area', () => {
    const { container, fire } = renderChart(
      <LineChart {...chartProps} margin={{ top: 100, right: 0, bottom: 0, left: 0 }}>
        {axes}
        <Line dataKey="y" isAnimationActive={false} />
        <Tooltip isAnimationActive={false} />
        <ReferenceLine y={110} ifOverflow="visible">
          <TooltipEntry name="Visible" value={110} />
        </ReferenceLine>
      </LineChart>,
    );

    fire('mouseMove', 200, 101);
    expectTooltipPayload(container, '50', ['y : 60']);
    expect(container.querySelector('.recharts-tooltip-cursor')).toBeInTheDocument();

    fire('mouseMove', 200, 70);
    expectTooltipPayload(container, '', ['Visible : 110']);
    expect(container.querySelector('.recharts-tooltip-cursor')).not.toBeInTheDocument();
  });

  it('should sort the entry by name among the data that the Tooltip shows at the same place', () => {
    const { container, fire } = renderChart(lineChart(target));

    fire('mouseMove', 190, 300);
    expectTooltipPayload(container, '50', ['y : 60']);

    fire('mouseMove', 190, 200);
    expectTooltipPayload(container, '50', ['Target : 50 ms', 'y : 60']);
    expectTooltipCoordinate(container, { x: 210, y: 210 });
  });

  it('should follow the pointer if the data there is outside of the domain', () => {
    const { container, fire } = renderChart(
      <LineChart {...chartProps} data={[{ x: 200, y: 50 }]}>
        <XAxis dataKey="x" type="number" domain={[0, 100]} allowDataOverflow hide />
        <YAxis dataKey="y" type="number" domain={[0, 100]} hide />
        <Line dataKey="y" isAnimationActive={false} />
        <Tooltip isAnimationActive={false} />
        {target}
      </LineChart>,
    );
    fire('mouseMove', 100, 200);
    expectTooltipPayload(container, '', ['Target : 50 ms']);
    expectTooltipCoordinate(container, { x: 110, y: 210 });
  });

  it('should have priority over the data of defaultIndex', () => {
    const { container, fire } = renderChart(scatterChart(target, { defaultIndex: 1 }));
    expectTooltipPayload(container, '', ['x : 50', 'y : 60']);

    fire('mouseMove', 100, 200);
    expectTooltipPayload(container, '', ['Target : 50 ms']);
    expectTooltipCoordinate(container, { x: 110, y: 210 });
  });

  it('should hide the data in a synchronized chart while the Tooltip shows only the reference element', () => {
    const { container, fire } = renderChart(
      <>
        {scatterChart(target, { defaultIndex: 1 }, 'sync')}
        {scatterChart(null, {}, 'sync')}
      </>,
    );
    const synchronizedChart = container.querySelectorAll('.recharts-wrapper')[1];
    expectTooltipPayload(synchronizedChart, '', ['x : 50', 'y : 60']);

    fire('mouseMove', 100, 200);
    expectTooltipNotVisible(synchronizedChart);
  });

  it('should react to one finger but not to two', () => {
    const { container, touch } = renderChart(scatterChart(target));

    touch({ clientX: 100, clientY: 200 }, { clientX: 300, clientY: 200 });
    expectTooltipNotVisible(container);

    touch({ clientX: 100, clientY: 200 });
    expectTooltipPayload(container, '', ['Target : 50 ms']);
  });

  it('should stay when a second finger touches the chart, as data does', () => {
    const { container, wrapper, touch } = renderChart(lineChart(target));
    touch({ clientX: 190, clientY: 200 });
    fireEvent.touchStart(wrapper, {
      touches: [
        { clientX: 190, clientY: 200 },
        { clientX: 300, clientY: 300 },
      ],
    });
    expectTooltipPayload(container, '50', ['Target : 50 ms', 'y : 60']);
  });

  it('should add the entry to the data under the finger', () => {
    const { container, touch } = renderChart(lineChart(target));

    touch({ clientX: 190, clientY: 300 });
    expectTooltipPayload(container, '50', ['y : 60']);

    touch({ clientX: 190, clientY: 200 });
    expectTooltipPayload(container, '50', ['Target : 50 ms', 'y : 60']);
  });

  it('should replace the data of a tapped point when a finger touches the reference element', () => {
    const { container, touch } = renderChart(scatterChart(target));
    fireEvent.mouseEnter(container.querySelectorAll('.recharts-scatter-symbol')[1]);
    expectTooltipPayload(container, '', ['x : 50', 'y : 60']);

    touch({ clientX: 100, clientY: 200 });
    expectTooltipPayload(container, '', ['Target : 50 ms']);

    touch({ clientX: 100, clientY: 300 });
    expectTooltipNotVisible(container);
  });

  it('should replace the data of a tapped point when a finger touches a ReferenceLine without an entry', () => {
    const { container, touch } = renderChart(
      scatterChart(
        <>
          <ReferenceLine y={50} />
          {target}
        </>,
      ),
    );
    fireEvent.mouseEnter(container.querySelectorAll('.recharts-scatter-symbol')[1]);

    touch({ clientX: 100, clientY: 200 });
    expectTooltipPayload(container, '', ['Target : 50 ms']);
  });

  it('should keep the data of a tapped point until the finger moves away from that point', () => {
    const { container } = renderChart(
      scatterChart(
        <ReferenceLine y={60}>
          <TooltipEntry name="Limit" value={60} />
        </ReferenceLine>,
      ),
    );
    const point = container.querySelectorAll('.recharts-scatter-symbol')[1];
    assertNotNull(point);
    const moveFinger = (clientX: number) => {
      fireEvent.touchMove(point, { touches: [{ clientX, clientY: 160 }] });
      act(() => {
        vi.runOnlyPendingTimers();
      });
    };
    const elementFromPoint = vi.spyOn(document, 'elementFromPoint').mockReturnValue(point);
    fireEvent.mouseEnter(point);
    moveFinger(200);
    expectTooltipPayload(container, '', ['Limit : 60', 'x : 50', 'y : 60']);

    elementFromPoint.mockRestore();
    moveFinger(300);
    expectTooltipPayload(container, '', ['Limit : 60']);
  });

  it('should keep the data of a tapped bar that has an activeBar', () => {
    const { container } = renderChart(
      <BarChart {...chartProps}>
        <XAxis dataKey="x" hide />
        <YAxis domain={[0, 100]} hide />
        <Bar dataKey="y" activeBar isAnimationActive={false} />
        <Tooltip shared={false} isAnimationActive={false} />
        {target}
      </BarChart>,
    );
    fireEvent.mouseEnter(container.querySelectorAll('.recharts-bar-rectangle')[1]);
    const activeBar = container.querySelector('.recharts-zIndex-layer_1000 path');
    assertNotNull(activeBar);
    vi.spyOn(document, 'elementFromPoint').mockReturnValue(activeBar);
    fireEvent.touchMove(activeBar, { touches: [{ clientX: 200, clientY: 200 }] });
    act(() => {
      vi.runOnlyPendingTimers();
    });
    expectTooltipPayload(container, '', ['Target : 50 ms', 'y : 60']);
  });

  it('should replace the data that the keyboard selected before a finger taps the reference element', () => {
    const { container, touch } = renderChart(scatterChart(target));
    const surface = container.querySelector('.recharts-surface');
    assertNotNull(surface);
    fireEvent.focus(surface);
    expectTooltipPayload(container, '', ['x : 0', 'y : 20']);

    touch({ clientX: 100, clientY: 200 });
    expectTooltipPayload(container, '', ['Target : 50 ms']);

    touch({ clientX: 100, clientY: 300 });
    expectTooltipNotVisible(container);
  });

  it('should wait for a click if the Tooltip has trigger="click"', () => {
    const { container, fire } = renderChart(scatterChart(target, { trigger: 'click' }));

    fire('mouseMove', 100, 200);
    expectTooltipNotVisible(container);

    fire('click', 100, 200);
    expectTooltipPayload(container, '', ['Target : 50 ms']);

    fire('click', 100, 300);
    expectTooltipNotVisible(container);
  });

  it('should keep the clicked reference element when the chart changes', () => {
    const limit = (y: number) => (
      <ReferenceLine y={y}>
        <TooltipEntry name="Limit" value={y} />
      </ReferenceLine>
    );
    const { container, fire, rerender } = renderChart(scatterChart(limit(50), { trigger: 'click' }));
    fire('click', 100, 200);
    rerender(scatterChart(limit(80), { trigger: 'click' }));
    expectTooltipPayload(container, '', ['Limit : 80']);

    fire('click', 100, 300);
    rerender(scatterChart(limit(25), { trigger: 'click' }));
    expectTooltipNotVisible(container);
  });

  it('should replace the data that was clicked before the reference element', () => {
    const { container, fire, clickPoint } = renderChart(scatterChart(target, { trigger: 'click' }));
    clickPoint();
    expectTooltipPayload(container, '', ['x : 50', 'y : 60']);

    fire('click', 100, 200);
    expectTooltipPayload(container, '', ['Target : 50 ms']);
    expectTooltipCoordinate(container, { x: 110, y: 210 });

    fire('click', 100, 300);
    expectTooltipNotVisible(container);
  });

  it('should show both the clicked data and the reference element under it', () => {
    const { container } = renderChart(
      scatterChart(
        <ReferenceLine y={60}>
          <TooltipEntry name="Limit" value={60} />
        </ReferenceLine>,
        { trigger: 'click' },
      ),
    );
    fireEvent.click(container.querySelectorAll('.recharts-scatter-symbol')[1], { clientX: 200, clientY: 160 });
    expectTooltipPayload(container, '', ['Limit : 60', 'x : 50', 'y : 60']);
  });

  it('should replace the clicked reference element with the data of an item that stops the click', () => {
    const { container, fire, clickPoint } = renderChart(
      <ScatterChart {...chartProps}>
        {axes}
        <Scatter isAnimationActive={false} onClick={(_point, _index, e) => e.stopPropagation()} />
        <Tooltip isAnimationActive={false} trigger="click" />
        {target}
      </ScatterChart>,
    );
    fire('click', 100, 200);
    expectTooltipPayload(container, '', ['Target : 50 ms']);

    clickPoint();
    expectTooltipPayload(container, '', ['x : 50', 'y : 60']);
  });

  it('should replace the last data of a Tooltip that has active={true}', () => {
    const { container, wrapper, fire, clickPoint } = renderChart(scatterChart(target, { active: true }));
    clickPoint();
    fire('mouseMove', 100, 200);
    expectTooltipPayload(container, '', ['Target : 50 ms']);

    fireEvent.mouseLeave(wrapper);
    expectTooltipPayload(container, '', ['x : 50', 'y : 60']);
  });

  it('should stay hidden and not render if the Tooltip has active={false}', () => {
    const content = vi.fn();
    const { container, fire } = renderChart(scatterChart(target, { active: false, content }));
    content.mockClear();
    fire('mouseMove', 100, 200);
    expectTooltipNotVisible(container);
    expect(content).not.toHaveBeenCalled();
  });

  it('should not react in the panorama of a Brush', () => {
    const { container, fire } = renderChart(
      lineChart(
        <Brush height={40}>
          <LineChart>
            <Line dataKey="y" isAnimationActive={false} />
            {target}
          </LineChart>
        </Brush>,
      ),
    );
    for (let y = 0; y <= 400; y += 5) {
      fire('mouseMove', 200, y);
      expect(container).not.toHaveTextContent('Target');
    }
  });

  it('should hide while the pointer is on a Brush over the reference element', () => {
    const { container, fire } = renderChart(
      lineChart(
        <>
          {target}
          <Brush y={160} height={40} />
        </>,
      ),
    );
    fire('mouseMove', 100, 180);
    expectTooltipPayload(container, '0', ['Target : 50 ms', 'y : 20']);

    const brush = container.querySelector('.recharts-brush');
    assertNotNull(brush);
    fireEvent.mouseMove(brush, { clientX: 100, clientY: 180 });
    expectTooltipNotVisible(container);
  });

  it('should do nothing outside of a reference element', () => {
    const { container, fire } = renderChart(scatterChart(<TooltipEntry value={1} />));
    fire('mouseMove', 100, 200);
    expectTooltipNotVisible(container);
  });

  it('should give the entry to a custom Tooltip content', () => {
    const content = vi.fn();
    const { fire, rerender } = renderChart(scatterChart(target, { content }));
    fire('mouseMove', 100, 200);
    expect(content.mock.lastCall?.[0]).toMatchObject({
      active: true,
      coordinate: { x: 100, y: 200 },
      payload: [{ name: 'Target', value: 50, unit: ' ms', color: 'red', graphicalItemId: expect.any(String) }],
    });

    content.mockClear();
    rerender(scatterChart(target, { content, trigger: 'click' }));
    expect(content).toHaveBeenCalled();
    expect(content.mock.calls.map(([props]) => props.active)).not.toContain(true);
  });

  it('should give the position of data without a value to a custom Tooltip content', () => {
    const content = vi.fn();
    const { fire } = renderChart(
      <LineChart
        {...chartProps}
        data={[{ x: 0, y: 20 }, { x: 50 }]}
        margin={{ top: 100, right: 0, bottom: 0, left: 0 }}
      >
        {axes}
        <Line dataKey="y" isAnimationActive={false} />
        <Tooltip isAnimationActive={false} content={content} />
        <ReferenceLine y={110} ifOverflow="visible">
          <TooltipEntry value={110} />
        </ReferenceLine>
      </LineChart>,
    );
    fire('mouseMove', 10, 70);
    expect(content.mock.lastCall?.[0].coordinate).toEqual({ x: 10, y: 70 });

    fire('mouseMove', 200, 300);
    expect(content.mock.lastCall?.[0]).toMatchObject({ active: true, label: 50, coordinate: { x: 200, y: 300 } });
  });

  it('should not give the index of hidden data to a custom Tooltip content', () => {
    const content = vi.fn();
    const { fire } = renderChart(scatterChart(target, { content, defaultIndex: 1 }));
    expect(content.mock.lastCall?.[0]).toMatchObject({ active: true, activeIndex: '1' });

    fire('mouseMove', 100, 200);
    expect(content.mock.lastCall?.[0]).toMatchObject({ active: true, activeIndex: null });
  });

  it('should hide the Tooltip where it is, so that it does not come back from the corner of the chart', () => {
    const { container, fire } = renderChart(scatterChart(target));
    fire('mouseMove', 100, 200);
    fire('mouseMove', 100, 300);
    expectTooltipNotVisible(container);
    expect(container.querySelector('.recharts-tooltip-wrapper')).toHaveStyle({ transform: 'translate(110px, 210px)' });
  });

  it('should hide the Tooltip at the reference element and not at the data that it showed before', () => {
    const { container, fire, clickPoint, rerender } = renderChart(scatterChart(target));
    const wrapper = container.querySelector('.recharts-tooltip-wrapper');
    clickPoint();
    expect(wrapper).toHaveStyle({ transform: 'translate(210px, 170px)' });

    fire('mouseMove', 100, 200);
    fire('mouseMove', 100, 300);
    expectTooltipNotVisible(container);
    expect(wrapper).toHaveStyle({ transform: 'translate(110px, 210px)' });

    fire('mouseMove', 300, 200);
    rerender(scatterChart(null));
    expectTooltipNotVisible(container);
    expect(wrapper).toHaveStyle({ transform: 'translate(310px, 210px)' });

    clickPoint();
    expectTooltipNotVisible(container);
    expect(wrapper).toHaveStyle({ transform: 'translate(210px, 170px)' });
  });

  it('should not render the Tooltip while the pointer moves on a reference element that waits for a click', () => {
    const content = vi.fn();
    const { fire } = renderChart(scatterChart(target, { content, trigger: 'click' }));
    content.mockClear();
    fire('mouseMove', 100, 200);
    fire('mouseMove', 110, 200);
    expect(content).not.toHaveBeenCalled();
  });

  it('should not render the Tooltip while the pointer moves next to the reference element', () => {
    const content = vi.fn();
    const { container, fire } = renderChart(scatterChart(target, { content }));
    fire('mouseMove', 100, 300);

    content.mockClear();
    fire('mouseMove', 110, 310);
    expect(content).not.toHaveBeenCalled();

    fireEvent.mouseEnter(container.querySelectorAll('.recharts-scatter-symbol')[1]);
    expect(content).toHaveBeenCalled();

    content.mockClear();
    fire('mouseMove', 200, 160);
    expect(content).not.toHaveBeenCalled();
  });

  it('should store the pointer only in a chart with a TooltipEntry', () => {
    const storeSpy = vi.fn();
    const StoreReader = () => {
      storeSpy(useAppSelector(state => state.tooltipTargets));
      return null;
    };
    const { fire, rerender } = renderChart(
      lineChart(
        <>
          {target}
          <StoreReader />
        </>,
      ),
    );
    fire('mouseMove', 200, 200);
    expect(storeSpy.mock.lastCall?.[0].pointer.hover.coordinate).toEqual({ x: 200, y: 200 });

    rerender(
      lineChart(
        <>
          <ReferenceLine y={50} />
          <StoreReader />
        </>,
      ),
    );
    fire('mouseMove', 210, 200);
    fire('click', 210, 200);
    expect(storeSpy).toHaveBeenLastCalledWith(null);
  });
});
