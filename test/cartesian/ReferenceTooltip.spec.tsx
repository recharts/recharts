import React, { ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent } from '@testing-library/react';
import {
  Brush,
  Line,
  LineChart,
  ReferenceArea,
  ReferenceDot,
  ReferenceLine,
  ReferenceTooltip,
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
import {
  expectTooltipCoordinate,
  expectTooltipNotVisible,
  expectTooltipPayload,
} from '../component/Tooltip/tooltipTestHelpers';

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
    fireEvent.touchStart(wrapper, { touches });
    fireEvent.touchMove(wrapper, { touches });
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
    <ReferenceTooltip name="Target" value={50} unit=" ms" color="red" />
  </ReferenceLine>
);

describe('ReferenceTooltip', () => {
  beforeEach(() => {
    mockGetBoundingClientRect({ width: 10, height: 10 });
  });

  it('should show the entry while the pointer is on a ReferenceLine', () => {
    const { container, wrapper, fire } = renderChart(scatterChart(target));
    expectTooltipNotVisible(container);

    fire('mouseMove', 100, 203);
    expectTooltipPayload(container, '', ['Target : 50 ms']);
    expectTooltipCoordinate(container, { x: 110, y: 213 });

    fire('mouseMove', 100, 230);
    expectTooltipNotVisible(container);

    fire('mouseMove', 100, 200);
    fireEvent.mouseLeave(wrapper);
    expectTooltipNotVisible(container);
  });

  it('should follow a segment and neither its bounding box nor the line beyond its ends', () => {
    const { container, fire } = renderChart(
      scatterChart(
        <ReferenceLine
          segment={[
            { x: 20, y: 20 },
            { x: 80, y: 80 },
          ]}
        >
          <ReferenceTooltip name="Trend" value="up" />
        </ReferenceLine>,
      ),
    );

    fire('mouseMove', 100, 300);
    expectTooltipPayload(container, '', ['Trend : up']);

    fire('mouseMove', 100, 100);
    expectTooltipNotVisible(container);

    fire('mouseMove', 40, 360);
    expectTooltipNotVisible(container);

    fire('mouseMove', 360, 40);
    expectTooltipNotVisible(container);
  });

  it('should show the entry of a ReferenceArea and of a ReferenceDot', () => {
    const { container, fire } = renderChart(
      scatterChart(
        <>
          <ReferenceArea x1={10} x2={30} y1={60} y2={80}>
            <ReferenceTooltip name="Downtime" value={[10, 30]} />
          </ReferenceArea>
          <ReferenceDot x={75} y={25} r={40}>
            <ReferenceTooltip name="Release" value="v2" />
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
        <ReferenceTooltip name="Zone" value="40 to 60" />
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
          <ReferenceTooltip name={name} value={y} />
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

  it('should react outside of the plot area only if the reference element is visible there', () => {
    const { container, fire } = renderChart(
      <LineChart {...chartProps} margin={{ top: 100, right: 0, bottom: 0, left: 0 }}>
        {axes}
        <Line dataKey="y" isAnimationActive={false} />
        <Tooltip isAnimationActive={false} />
        <ReferenceLine y={110} ifOverflow="visible" strokeWidth={30}>
          <ReferenceTooltip name="Visible" value={110} />
        </ReferenceLine>
        <ReferenceLine y={101} ifOverflow="hidden">
          <ReferenceTooltip name="Hidden" value={101} />
        </ReferenceLine>
        <ReferenceArea x1={80} x2={100} y1={90} y2={120} ifOverflow="hidden">
          <ReferenceTooltip name="Clipped area" value={90} />
        </ReferenceArea>
        <ReferenceDot x={0} y={100} r={40} ifOverflow="hidden">
          <ReferenceTooltip name="Clipped dot" value={100} />
        </ReferenceDot>
      </LineChart>,
    );

    fire('mouseMove', 200, 101);
    expectTooltipPayload(container, '50', ['y : 60']);
    expect(container.querySelector('.recharts-tooltip-cursor')).toBeInTheDocument();

    fire('mouseMove', 200, 98);
    expectTooltipNotVisible(container);

    fire('mouseMove', 390, 105);
    expectTooltipPayload(container, '100', ['Clipped area : 90', 'y : 40']);
    fire('mouseMove', 390, 98);
    expectTooltipNotVisible(container);

    fire('mouseMove', 10, 105);
    expectTooltipPayload(container, '0', ['Clipped dot : 100', 'y : 20']);
    fire('mouseMove', 10, 98);
    expectTooltipNotVisible(container);

    fire('mouseMove', 200, 82);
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

  it('should add the entry to the data under the finger', () => {
    const { container, touch } = renderChart(lineChart(target));

    touch({ clientX: 190, clientY: 300 });
    expectTooltipPayload(container, '50', ['y : 60']);

    touch({ clientX: 190, clientY: 200 });
    expectTooltipPayload(container, '50', ['Target : 50 ms', 'y : 60']);
  });

  it('should replace the data of a tapped point when the finger moves to the reference element', () => {
    const { container, touch } = renderChart(scatterChart(target));
    fireEvent.mouseEnter(container.querySelectorAll('.recharts-scatter-symbol')[1]);
    expectTooltipPayload(container, '', ['x : 50', 'y : 60']);

    touch({ clientX: 100, clientY: 200 });
    expectTooltipPayload(container, '', ['Target : 50 ms']);

    touch({ clientX: 100, clientY: 300 });
    expectTooltipNotVisible(container);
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
      <ReferenceLine y={y} ifOverflow="hidden">
        <ReferenceTooltip name="Limit" value={y} />
      </ReferenceLine>
    );
    const { container, fire, rerender } = renderChart(scatterChart(limit(50), { trigger: 'click' }));
    fire('click', 100, 200);
    rerender(scatterChart(limit(80), { trigger: 'click' }));
    expectTooltipPayload(container, '', ['Limit : 80']);

    rerender(scatterChart(limit(150), { trigger: 'click' }));
    expectTooltipNotVisible(container);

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
          <ReferenceTooltip name="Limit" value={60} />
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

  it('should do nothing outside of a reference element', () => {
    const { container, fire } = renderChart(scatterChart(<ReferenceTooltip value={1} />));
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
          <ReferenceTooltip value={110} />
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

  it('should store the pointer only in a chart with a ReferenceTooltip', () => {
    const storeSpy = vi.fn();
    const StoreReader = () => {
      storeSpy(useAppSelector(state => state.referenceElements.tooltips));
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
