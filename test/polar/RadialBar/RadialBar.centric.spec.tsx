import React, { ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import {
  PolarAngleAxis,
  Radar,
  RadarChart,
  RadarPoint,
  RadialBar,
  RadialBarChart,
  RadialBarSectorProps,
  Tooltip,
} from '../../../src';
import { mockGetBoundingClientRect } from '../../helper/mockGetBoundingClientRect';
import { expectTooltipPayload, showTooltipOnCoordinate } from '../../component/Tooltip/tooltipTestHelpers';
import { assertNotNull } from '../../helper/assertNotNull';

const data = [
  { name: 'A', deg: 0, v: 10 },
  { name: 'B', deg: 90, v: 30 },
  { name: 'C', deg: 180, v: 20 },
  { name: 'D', deg: 270, v: 27 },
];

const ranges = [
  { startAngle: 0, endAngle: 360 },
  { startAngle: 90, endAngle: -270 },
  { startAngle: 180, endAngle: 0 },
  { startAngle: 0, endAngle: 180 },
];

type Range = (typeof ranges)[number];
type Angles = { startAngle: number; endAngle: number };

function renderRadialBarChart({ startAngle, endAngle }: Range, axes: ReactNode) {
  const bars = new Map<string, Angles>();
  const { container } = render(
    <RadialBarChart
      width={400}
      height={400}
      data={data}
      layout="centric"
      startAngle={startAngle}
      endAngle={endAngle}
      innerRadius={0}
      outerRadius={150}
    >
      {axes}
      <RadialBar
        dataKey="v"
        isAnimationActive={false}
        shape={(props: RadialBarSectorProps) => {
          bars.set(props.payload.name, { startAngle: props.startAngle, endAngle: props.endAngle });
          return <g />;
        }}
      />
      <Tooltip />
    </RadialBarChart>,
  );
  return { container, bars };
}

/** Each bar must be inside its own quarter of the range, counted from startAngle. */
function expectBarsInSlots(bars: Map<string, Angles>, { startAngle, endAngle }: Range, names: ReadonlyArray<string>) {
  const slot = (endAngle - startAngle) / names.length;
  expect(bars.size).toBe(names.length);
  names.forEach((name, index) => {
    const bar = bars.get(name);
    assertNotNull(bar);
    const bounds = [startAngle + index * slot, startAngle + (index + 1) * slot];
    [bar.startAngle, bar.endAngle].forEach(angle => {
      expect.soft(angle, `bar ${name}`).toBeGreaterThanOrEqual(Math.min(...bounds) - 0.001);
      expect.soft(angle, `bar ${name}`).toBeLessThanOrEqual(Math.max(...bounds) + 0.001);
    });
  });
}

function hover(container: Element, angle: number, radius: number) {
  const radian = (angle * Math.PI) / 180;
  showTooltipOnCoordinate(container, '.recharts-wrapper', {
    clientX: 200 + radius * Math.cos(radian),
    clientY: 200 - radius * Math.sin(radian),
  });
}

function expectTooltipToFollowBars(container: Element, bars: Map<string, Angles>) {
  data.forEach(({ name, v }) => {
    const bar = bars.get(name);
    assertNotNull(bar);
    [0.05, 0.5, 0.95].forEach(fraction => {
      hover(container, bar.startAngle + fraction * (bar.endAngle - bar.startAngle), 60);
      expectTooltipPayload(container, name, [`v : ${v}`]);
    });
  });
}

const names = data.map(row => row.name);

describe('RadialBar with layout="centric"', () => {
  beforeEach(() => {
    mockGetBoundingClientRect({ width: 400, height: 400 });
    vi.useFakeTimers();
  });

  describe.each(ranges)('from $startAngle to $endAngle', range => {
    const axis = <PolarAngleAxis dataKey="name" type="category" />;

    it('should draw each bar in its own slot', () => {
      const { bars } = renderRadialBarChart(range, axis);
      expectBarsInSlots(bars, range, names);
    });

    it('should show the hovered bar in the tooltip', () => {
      const { container, bars } = renderRadialBarChart(range, axis);
      expectTooltipToFollowBars(container, bars);
    });

    it('should start from the end of the range when the angle axis is reversed', () => {
      const { container, bars } = renderRadialBarChart(
        range,
        <PolarAngleAxis dataKey="name" type="category" reversed />,
      );
      expectBarsInSlots(bars, range, [...names].reverse());
      expectTooltipToFollowBars(container, bars);
    });
  });

  it('should draw each bar in its own slot without any axes', () => {
    const range = { startAngle: 180, endAngle: 0 };
    const { bars } = renderRadialBarChart(range, null);
    expectBarsInSlots(bars, range, names);
  });

  it.each(ranges)('should draw all bars when the axis lists only some ticks, from $startAngle to $endAngle', range => {
    const { bars } = renderRadialBarChart(
      range,
      // @ts-expect-error the types ask for tick objects, but a category axis takes its values as ticks too
      <PolarAngleAxis dataKey="name" type="category" ticks={['A', 'C']} />,
    );
    expectBarsInSlots(bars, range, names);
  });

  it('should keep the bars of a numeric angle axis centred on their value', () => {
    const { container, bars } = renderRadialBarChart(
      { startAngle: 0, endAngle: 360 },
      <PolarAngleAxis dataKey="deg" type="number" domain={[0, 360]} niceTicks="none" />,
    );
    data.forEach(({ name, deg, v }) => {
      const bar = bars.get(name);
      assertNotNull(bar);
      expect((bar.startAngle + bar.endAngle) / 2).toBeCloseTo(deg, 5);
      hover(container, deg, 60);
      expectTooltipPayload(container, String(deg), [`v : ${v}`]);
    });
  });

  it('should draw the cursor through the middle of the default bar', () => {
    const { container } = render(
      <RadialBarChart width={400} height={400} data={data} layout="centric" startAngle={180} endAngle={0}>
        <RadialBar dataKey="v" isAnimationActive={false} />
        <Tooltip defaultIndex={0} />
      </RadialBarChart>,
    );
    const path = container.querySelector('.recharts-tooltip-cursor')?.getAttribute('d');
    assertNotNull(path);
    const [x, y] = (path.match(/-?[\d.]+/g) ?? []).map(Number).slice(-2);
    assertNotNull(x);
    assertNotNull(y);
    expect((Math.atan2(200 - y, x - 200) * 180) / Math.PI).toBeCloseTo(157.5, 1);
  });
});

describe('RadarChart tooltip', () => {
  beforeEach(() => {
    mockGetBoundingClientRect({ width: 400, height: 400 });
    vi.useFakeTimers();
  });

  function expectTooltipToFollowPoints({ startAngle, endAngle }: Range, others: ReactNode, rows: number) {
    let points: ReadonlyArray<RadarPoint> = [];
    const { container } = render(
      <RadarChart width={400} height={400} data={data} startAngle={startAngle} endAngle={endAngle}>
        <PolarAngleAxis dataKey="name" />
        <Radar
          dataKey="v"
          isAnimationActive={false}
          shape={(props: { points: ReadonlyArray<RadarPoint> }) => {
            points = props.points;
            return <g />;
          }}
        />
        {others}
        <Tooltip />
      </RadarChart>,
    );
    expect(points).toHaveLength(data.length);
    data.forEach(({ name, v }, index) => {
      const point = points[index];
      assertNotNull(point);
      assertNotNull(point.x);
      assertNotNull(point.y);
      showTooltipOnCoordinate(container, '.recharts-wrapper', { clientX: point.x, clientY: point.y });
      expectTooltipPayload(container, name, Array(rows).fill(`v : ${v}`));
    });
  }

  it.each(ranges)('should keep following the label angles, from $startAngle to $endAngle', range => {
    expectTooltipToFollowPoints(range, null, 1);
  });

  const fullCircle = { startAngle: 0, endAngle: 360 };

  it('should ignore a hidden RadialBar', () => {
    expectTooltipToFollowPoints(fullCircle, <RadialBar dataKey="v" hide />, 1);
  });

  it('should ignore a RadialBar of another angle axis', () => {
    expectTooltipToFollowPoints(
      fullCircle,
      <>
        <PolarAngleAxis angleAxisId="other" dataKey="name" />
        <RadialBar dataKey="v" angleAxisId="other" isAnimationActive={false} />
      </>,
      2,
    );
  });

  it('should follow the Radar points when a RadialBar shares the axis', () => {
    expectTooltipToFollowPoints(fullCircle, <RadialBar dataKey="v" isAnimationActive={false} />, 2);
  });
});
