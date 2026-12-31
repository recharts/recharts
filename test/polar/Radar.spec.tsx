import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';

import { expect, it, vi } from 'vitest';
import {
  DefaultZIndexes,
  InternalRadarProps,
  LabelList,
  LabelProps,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  RadarPoint,
  RadarProps,
  RechartsThemeProvider,
} from '../../src';
import { useAppSelector } from '../../src/state/hooks';
import { selectPolarItemsSettings } from '../../src/state/selectors/polarSelectors';
import { exampleRadarData } from '../_data';
import { expectRadarPolygons, getRadarDots } from '../helper/expectRadarPolygons';
import { RadarSettings } from '../../src/state/types/RadarSettings';
import { userEventSetup } from '../helper/userEventSetup';
import { assertNotNull } from '../helper/assertNotNull';
import { expectLastCalledWith } from '../helper/expectLastCalledWith';
import { createSelectorTestCase } from '../helper/createSelectorTestCase';
import { selectRadiusAxis } from '../../src/state/selectors/polarAxisSelectors';
import { selectPolarAngleAxisTicks } from '../../src/state/selectors/polarScaleSelectors';
import { selectRadarPoints } from '../../src/state/selectors/radarSelectors';
import { selectTooltipAxisTicks } from '../../src/state/selectors/tooltipSelectors';
import { defaultAxisId } from '../../src/state/cartesianAxisSlice';

type Point = { x?: number | string; y?: number | string };
const CustomizedShape = ({ points }: { points: Point[] }) => {
  const d = (points || []).reduce(
    (result, entry, index) => result + (index ? `L${entry.x},${entry.y}` : `M${entry.x},${entry.y}`),
    '',
  );

  return <path d={d} data-testid="customized-shape" />;
};

const CustomizedLabel = () => {
  return <text data-testid="customized-label">test</text>;
};

const CustomizedDot = ({ x, y }: Point) => <circle cx={x} cy={y} r={10} data-testid="customized-dot" />;

describe('<Radar />', () => {
  describe('in simple chart with implicit axes', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <RadarChart width={500} height={500} data={exampleRadarData}>
        <Radar dataKey="value" isAnimationActive={false} />
        {children}
      </RadarChart>
    ));

    it('should select radial axis settings', () => {
      const { spy } = renderTestCase(state => selectRadiusAxis(state, defaultAxisId));
      expectLastCalledWith(spy, {
        allowDataOverflow: false,
        allowDecimals: false,
        allowDuplicatedCategory: true,
        dataKey: undefined,
        domain: undefined,
        id: 0,
        includeHidden: false,
        name: undefined,
        reversed: false,
        niceTicks: 'auto',
        scale: 'auto',
        tick: true,
        tickCount: 5,
        ticks: undefined,
        type: 'number',
        unit: undefined,
      });
    });

    it('should render a polygon', () => {
      const { container } = renderTestCase();

      expectRadarPolygons(container, [
        {
          d: 'M250,167.68L313.7527,186.2473L445.804,250L319.2965,319.2965L250,419.344L159.9146,340.0854L100.06,250L199.4136,199.4136L250,167.68Z',
          fill: null,
          fillOpacity: null,
        },
      ]);
    });
  });

  describe.each([
    {
      direction: 'clockwise',
      startAngle: 90,
      endAngle: -270,
      expectedAngles: [90, 45, 0, -45, -90, -135, -180, -225],
      expectedPolygon:
        'M250,167.68L313.7527,186.2473L445.804,250L319.2965,319.2965L250,419.344L159.9146,340.0854L100.06,250L199.4136,199.4136L250,167.68Z',
    },
    {
      direction: 'counter-clockwise',
      startAngle: -270,
      endAngle: 90,
      expectedAngles: [-270, -225, -180, -135, -90, -45, 0, 45],
      expectedPolygon:
        'M250,167.68L186.2473,186.2473L54.196,250L180.7035,319.2965L250,419.344L340.0854,340.0854L399.94,250L300.5864,199.4136L250,167.68Z',
    },
  ])('in a chart rotating $direction', ({ startAngle, endAngle, expectedAngles, expectedPolygon }) => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <RadarChart width={500} height={500} data={exampleRadarData} startAngle={startAngle} endAngle={endAngle}>
        <PolarAngleAxis dataKey="name" />
        <Radar dataKey="value" id="radar-value" isAnimationActive={false} />
        {children}
      </RadarChart>
    ));

    it('should put every point on the angle axis tick that carries the same category', () => {
      const ticks = renderTestCase(state => selectPolarAngleAxisTicks(state, 'angleAxis', defaultAxisId, false)).spy
        .mock.lastCall?.[0];
      const radarPoints = renderTestCase(state =>
        selectRadarPoints(state, defaultAxisId, defaultAxisId, false, 'radar-value'),
      ).spy.mock.lastCall?.[0];
      assertNotNull(ticks);
      assertNotNull(radarPoints);

      const expected = exampleRadarData.map((entry, index) => [entry.name, expectedAngles[index]]);
      expect(ticks.map(tick => [tick.value, tick.coordinate])).toEqual(expected);
      expect(radarPoints.points.map(point => [point.name, point.angle])).toEqual(expected);
    });

    it('should put the first category on startAngle', () => {
      const ticks = renderTestCase(state => selectPolarAngleAxisTicks(state, 'angleAxis', defaultAxisId, false)).spy
        .mock.lastCall?.[0];
      assertNotNull(ticks);

      expect(ticks[0]?.coordinate).toBe(startAngle);
    });

    it('should render a polygon', () => {
      const { container } = renderTestCase();

      expectRadarPolygons(container, [{ d: expectedPolygon, fill: null, fillOpacity: null }]);
    });
  });

  describe('with a reversed angle axis', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <RadarChart width={500} height={500} data={exampleRadarData}>
        <PolarAngleAxis dataKey="name" reversed />
        <Radar dataKey="value" isAnimationActive={false} />
        {children}
      </RadarChart>
    ));

    it('should give the tooltip the same ticks as the angle axis', () => {
      const axisTicks = renderTestCase(state => selectPolarAngleAxisTicks(state, 'angleAxis', defaultAxisId, false)).spy
        .mock.lastCall?.[0];
      const tooltipTicks = renderTestCase(selectTooltipAxisTicks).spy.mock.lastCall?.[0];
      assertNotNull(axisTicks);
      assertNotNull(tooltipTicks);

      const expected = exampleRadarData.map((entry, index) => [
        entry.name,
        [-270, -225, -180, -135, -90, -45, 0, 45][index],
      ]);
      expect(axisTicks.map(tick => [tick.value, tick.coordinate])).toEqual(expected);
      expect(tooltipTicks.map(tick => [tick.value, tick.coordinate])).toEqual(expected);
    });
  });

  it('should render Radar in a custom component', () => {
    const CustomRadar = (props: RadarProps) => {
      return <Radar {...props} />;
    };

    const { container } = render(
      <RadarChart width={500} height={500} data={exampleRadarData}>
        <CustomRadar dataKey="value" isAnimationActive={false} />
      </RadarChart>,
    );

    expectRadarPolygons(container, [
      {
        d: 'M250,167.68L313.7527,186.2473L445.804,250L319.2965,319.2965L250,419.344L159.9146,340.0854L100.06,250L199.4136,199.4136L250,167.68Z',
        fill: null,
        fillOpacity: null,
      },
    ]);
  });

  it('Render customized shape when shape is set to be a function', () => {
    render(
      <RadarChart width={500} height={500} data={exampleRadarData}>
        <Radar dataKey="value" isAnimationActive={false} shape={CustomizedShape} />
      </RadarChart>,
    );

    expect(screen.getAllByTestId('customized-shape')).toHaveLength(1);
  });

  it('Render customized shape when shape is set to be a element', () => {
    render(
      <RadarChart width={500} height={500} data={exampleRadarData}>
        <Radar dataKey="value" isAnimationActive={false} shape={props => <CustomizedShape {...props} />} />
      </RadarChart>,
    );

    expect(screen.getAllByTestId('customized-shape')).toHaveLength(1);
  });

  it('does not pass dotFill to a custom shape function', () => {
    const receivedProps: Array<{ dotFill?: string }> = [];
    const CustomShape = (props: { dotFill?: string }) => {
      receivedProps.push(props);
      return <path data-testid="customized-shape" data-dot-fill={props.dotFill} />;
    };

    const { container } = render(
      <RechartsThemeProvider value={{ graphicalItems: [{ fill: 'purple', stroke: 'teal' }] }}>
        <RadarChart width={500} height={500} data={exampleRadarData}>
          <Radar dataKey="value" dot isAnimationActive={false} shape={CustomShape} />
        </RadarChart>
      </RechartsThemeProvider>,
    );

    expect(receivedProps).not.toHaveLength(0);
    receivedProps.forEach(props => {
      expect(props).not.toHaveProperty('dotFill');
    });
    expect(screen.getByTestId('customized-shape')).not.toHaveAttribute('data-dot-fill');
    const dots = container.querySelectorAll('.recharts-radar-dot');
    expect(dots).not.toHaveLength(0);
    dots.forEach(dot => {
      expect(dot).toHaveAttribute('fill', 'teal');
    });
  });

  it('does not pass dotFill to a custom shape element', () => {
    const receivedProps: Array<{ dotFill?: string }> = [];
    const CustomShape = (props: { dotFill?: string }) => {
      receivedProps.push(props);
      return <path data-testid="customized-shape" data-dot-fill={props.dotFill} />;
    };

    render(
      <RechartsThemeProvider value={{ graphicalItems: [{ fill: 'purple', stroke: 'teal' }] }}>
        <RadarChart width={500} height={500} data={exampleRadarData}>
          <Radar dataKey="value" dot isAnimationActive={false} shape={<CustomShape />} />
        </RadarChart>
      </RechartsThemeProvider>,
    );

    expect(receivedProps).not.toHaveLength(0);
    receivedProps.forEach(props => {
      expect(props).not.toHaveProperty('dotFill');
    });
    expect(screen.getByTestId('customized-shape')).not.toHaveAttribute('data-dot-fill');
  });

  it('Render customized label when label is set to be a function', () => {
    render(
      <RadarChart width={500} height={500} data={exampleRadarData}>
        <Radar dataKey="value" isAnimationActive={false} label={CustomizedLabel} />
      </RadarChart>,
    );

    expect(screen.getAllByTestId('customized-label')).toHaveLength(exampleRadarData.length);
  });

  it('Render customized label when label is set to be a react element', () => {
    render(
      <RadarChart width={500} height={500} data={exampleRadarData}>
        <Radar dataKey="value" isAnimationActive={false} label={<CustomizedLabel />} />
      </RadarChart>,
    );

    expect(screen.getAllByTestId('customized-label')).toHaveLength(exampleRadarData.length);
  });

  it('Render customized dot when dot is set to be a function', () => {
    render(
      <RadarChart width={500} height={500} data={exampleRadarData}>
        <Radar dataKey="value" isAnimationActive={false} dot={CustomizedDot} />
      </RadarChart>,
    );

    expect(screen.getAllByTestId('customized-dot')).toHaveLength(exampleRadarData.length);
  });

  it('Render customized dot when dot is set to be a react element', () => {
    render(
      <RadarChart width={500} height={500} data={exampleRadarData}>
        <Radar dataKey="value" isAnimationActive={false} dot={props => <CustomizedDot {...props} />} />
      </RadarChart>,
    );

    expect(screen.getAllByTestId('customized-dot')).toHaveLength(exampleRadarData.length);
  });

  it("Don't render polygon when data is empty", () => {
    const { container } = render(
      <RadarChart width={500} height={500} data={[]}>
        <Radar dataKey="value" isAnimationActive={false} />
      </RadarChart>,
    );

    expect(container.querySelectorAll('.recharts-radar-polygon')).toHaveLength(0);
  });

  describe('events', () => {
    const points: RadarPoint[] = [
      {
        x: 250,
        y: 167.68,
        name: 0,
        value: 420,
        cx: 250,
        cy: 250,
        radius: 82.32,
        angle: 90,
        payload: {
          name: 'iPhone 3GS',
          value: 420,
          half: 210,
        },
      },
      {
        x: 313.75274739177917,
        y: 186.2472526082209,
        name: 1,
        value: 460,
        cx: 250,
        cy: 250,
        radius: 90.16000000000001,
        angle: 45,
        payload: {
          name: 'iPhone 4',
          value: 460,
          half: 230,
        },
      },
      {
        x: 445.804,
        y: 250,
        name: 2,
        value: 999,
        cx: 250,
        cy: 250,
        radius: 195.804,
        angle: 0,
        payload: {
          name: 'iPhone 4s',
          value: 999,
          half: 500,
        },
      },
      {
        x: 319.29646455628165,
        y: 319.29646455628165,
        name: 3,
        value: 500,
        cx: 250,
        cy: 250,
        radius: 98,
        angle: -45,
        payload: {
          name: 'iPhone 5',
          value: 500,
          half: 250,
        },
      },
      {
        x: 250,
        y: 419.344,
        name: 4,
        value: 864,
        cx: 250,
        cy: 250,
        radius: 169.344,
        angle: -90,
        payload: {
          name: 'iPhone 5s',
          value: 864,
          half: 432,
        },
      },
      {
        x: 159.91459607683385,
        y: 340.08540392316615,
        name: 5,
        value: 650,
        cx: 250,
        cy: 250,
        radius: 127.4,
        angle: -135,
        payload: {
          name: 'iPhone 6',
          value: 650,
          half: 325,
        },
      },
      {
        x: 100.06,
        y: 250.00000000000003,
        name: 6,
        value: 765,
        cx: 250,
        cy: 250,
        radius: 149.94,
        angle: -180,
        payload: {
          name: 'iPhone 6s',
          value: 765,
          half: 383,
        },
      },
      {
        x: 199.41358087391438,
        y: 199.41358087391438,
        name: 7,
        value: 365,
        cx: 250,
        cy: 250,
        radius: 71.53999999999999,
        angle: -225,
        payload: {
          name: 'iPhone 5se',
          value: 365,
          half: 183,
        },
      },
    ];

    it('should fire onClick event when clicking on the radar polygon', async () => {
      const user = userEventSetup();
      const handleClick = vi.fn();
      const { container } = render(
        <RadarChart width={500} height={500} data={exampleRadarData}>
          <Radar dataKey="value" isAnimationActive={false} onClick={handleClick} />
        </RadarChart>,
      );

      const polygon = container.querySelector('.recharts-polygon');
      assertNotNull(polygon);
      await user.click(polygon);
      expect(handleClick).toHaveBeenCalledTimes(1);
      // no special data here, just the original event
      expectLastCalledWith(handleClick, expect.objectContaining({ type: 'click' }));
    });

    it('should fire onMouseEnter and onMouseLeave events when mouse enters and leaves the radar polygon', async () => {
      const user = userEventSetup();
      const handleMouseEnter = vi.fn();
      const handleMouseLeave = vi.fn();

      const { container } = render(
        <RadarChart width={500} height={500} data={exampleRadarData}>
          <Radar
            dataKey="value"
            isAnimationActive={false}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          />
        </RadarChart>,
      );

      const polygon = container.querySelector('.recharts-polygon');
      assertNotNull(polygon);
      await user.hover(polygon);
      expect(handleMouseEnter).toHaveBeenCalledTimes(1);

      const expectedRadarProps: InternalRadarProps = {
        activeDot: true,
        angleAxisId: 0,
        animationBegin: 0,
        animationDuration: 1500,
        animationEasing: 'ease',
        animationMatchBy: 'index',
        animationInterpolateFn: expect.any(Function),
        baseLinePoints: [],
        dataKey: 'value',
        dot: false,
        hide: false,
        id: expect.stringMatching(/^recharts-radar-.*/),
        isAnimationActive: false,
        isRange: false,
        label: false,
        legendType: 'rect',
        onMouseEnter: handleMouseEnter,
        onMouseLeave: handleMouseLeave,
        points,
        radiusAxisId: 0,
        zIndex: DefaultZIndexes.area,
      };
      expectLastCalledWith(handleMouseEnter, expectedRadarProps, expect.any(Object));

      await user.unhover(polygon);
      expect(handleMouseLeave).toHaveBeenCalledTimes(1);
      expectLastCalledWith(handleMouseLeave, expectedRadarProps, expect.any(Object));
    });

    it('should fire onMouseOver and onMouseMove events', async () => {
      const user = userEventSetup();
      const handleMouseOver = vi.fn();
      const handleMouseMove = vi.fn();
      const handleMouseOut = vi.fn();

      const { container } = render(
        <RadarChart width={500} height={500} data={exampleRadarData}>
          <Radar
            dataKey="value"
            isAnimationActive={false}
            onMouseOver={handleMouseOver}
            onMouseMove={handleMouseMove}
            onMouseOut={handleMouseOut}
          />
        </RadarChart>,
      );

      const polygon = container.querySelector('.recharts-polygon');
      assertNotNull(polygon);
      await user.hover(polygon);
      expect(handleMouseOver).toHaveBeenCalledTimes(1);
      expectLastCalledWith(handleMouseOver, expect.any(Object));
      expect(handleMouseMove).toHaveBeenCalledTimes(1);
      expectLastCalledWith(handleMouseMove, expect.any(Object));

      fireEvent.mouseMove(polygon, { clientX: 200, clientY: 200 });
      expect(handleMouseMove).toHaveBeenCalledTimes(2);

      await user.unhover(polygon);
      expect(handleMouseOut).toHaveBeenCalledTimes(1);
    });

    it('should fire onTouchMove and onTouchEnd events when touching the radar polygon', async () => {
      const handleTouchMove = vi.fn();
      const handleTouchEnd = vi.fn();

      const { container } = render(
        <RadarChart width={500} height={500} data={exampleRadarData}>
          <Radar dataKey="value" isAnimationActive={false} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd} />
        </RadarChart>,
      );

      const polygon = container.querySelector('.recharts-polygon');
      assertNotNull(polygon);
      fireEvent.touchMove(polygon, { touches: [{ clientX: 200, clientY: 200 }] });
      expect(handleTouchMove).toHaveBeenCalledTimes(1);
      expectLastCalledWith(handleTouchMove, expect.objectContaining({ type: 'touchmove' }));

      fireEvent.touchEnd(polygon);
      expect(handleTouchEnd).toHaveBeenCalledTimes(1);
      expectLastCalledWith(handleTouchEnd, expect.objectContaining({ type: 'touchend' }));
    });
  });

  describe('null values', () => {
    const data = [
      { subject: 'Math', score: 80, range: [20, 80] },
      { subject: 'Physics', score: 60, range: [30, 60] },
      { subject: 'History', score: null, range: [null, 50] },
      { subject: 'Art', score: 70, range: [40, 70] },
    ];

    function renderRadar(props: Partial<RadarProps>) {
      return render(
        <RadarChart width={400} height={400} data={data}>
          <PolarAngleAxis dataKey="subject" />
          <PolarRadiusAxis domain={[0, 100]} />
          <Radar dataKey="score" dot isAnimationActive={false} {...props} />
        </RadarChart>,
      );
    }

    it('should leave a gap at a null value instead of drawing it at the center', () => {
      const { container } = renderRadar({ connectNulls: false });

      expectRadarPolygons(container, [{ d: 'M200,75.2L293.6,200M90.8,200L200,75.2', fill: 'none', fillOpacity: null }]);
      expect(getRadarDots(container)).toHaveLength(3);
    });

    it('should join the points around a null value when connectNulls is set', () => {
      const { container } = renderRadar({ connectNulls: true });

      expectRadarPolygons(container, [{ d: 'M200,75.2L293.6,200L90.8,200L200,75.2Z', fill: null, fillOpacity: null }]);
      expect(getRadarDots(container)).toHaveLength(3);
    });

    it('should leave a gap in the base line at a null low value of a range', () => {
      const { container } = renderRadar({ dataKey: 'range' });

      const path = container.querySelector('.recharts-radar-polygon .recharts-polygon path');
      assertNotNull(path);
      expect(path.getAttribute('d')).toBe(
        'M200,75.2L293.6,200L200,278L90.8,200L200,75.2L137.6,200M246.8,200L200,168.8L137.6,200',
      );
    });

    it('should not write NaN into the DOM for a null value with labels', () => {
      const { container } = renderRadar({ label: true });

      expect(container.innerHTML).not.toContain('NaN');
    });

    it('should not call a custom label for a null value', () => {
      const label = vi.fn(({ x, y, value }: LabelProps) => (
        <text className="custom-label" x={x} y={y}>
          {value}
        </text>
      ));
      const { container } = renderRadar({ label });

      expect(label.mock.calls.map(([{ value }]) => value)).toEqual([80, 60, 70]);
      expect(container.querySelectorAll('.custom-label')).toHaveLength(3);
      expect(container.innerHTML).not.toContain('NaN');
    });

    it('should keep the data index of the labels after a null value', () => {
      const { container } = renderRadar({
        children: (
          <LabelList dataKey="subject" content={({ index, value }) => <text data-index={index}>{value}</text>} />
        ),
      });

      const labels = Array.from(container.querySelectorAll('.recharts-label-list text'));
      expect(labels.map(label => [label.getAttribute('data-index'), label.textContent])).toEqual([
        ['0', 'Math'],
        ['1', 'Physics'],
        ['3', 'Art'],
      ]);
    });
  });

  describe('state integration', () => {
    it('should report its settings to Redux state, and remove it when removed from DOM', () => {
      const polarItemsSpy = vi.fn();
      const Comp = (): null => {
        polarItemsSpy(useAppSelector(state => selectPolarItemsSettings(state, 'angleAxis', 0)));
        return null;
      };
      const { rerender } = render(
        <RadarChart width={100} height={100} data={exampleRadarData}>
          <Radar dataKey="value" />
          <Comp />
        </RadarChart>,
      );

      const expectedPolarItemsSettings: RadarSettings = {
        id: expect.stringMatching('radar-'),
        type: 'radar',
        angleAxisId: 0,
        data: undefined,
        dataKey: 'value',
        hide: false,
        radiusAxisId: 0,
      };
      expect(polarItemsSpy).toHaveBeenLastCalledWith([expectedPolarItemsSettings]);
      expect(polarItemsSpy).toHaveBeenCalledTimes(2);

      rerender(
        <RadarChart width={100} height={100} data={exampleRadarData}>
          <Comp />
        </RadarChart>,
      );

      expect(polarItemsSpy).toHaveBeenLastCalledWith([]);
      expect(polarItemsSpy).toHaveBeenCalledTimes(4);
    });
  });
});
