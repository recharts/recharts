import React, { ComponentProps } from 'react';
import { render } from '@testing-library/react';
import { Cell, Funnel, FunnelChart, FunnelProps, FunnelTrapezoidItem, LabelList, Legend, Tooltip } from '../../src';
import { showTooltip } from '../component/Tooltip/tooltipTestHelpers';
import { funnelChartMouseHoverTooltipSelector } from '../component/Tooltip/tooltipMouseHoverSelectors';
import { computeFunnelTrapezoids } from '../../src/cartesian/Funnel';

const data = [
  { value: 100, name: '展现' },
  { value: 80, name: '点击' },
  { value: 50, name: '访问' },
  { value: 40, name: '咨询' },
  { value: 26, name: '订单' },
];

describe('<Funnel />', () => {
  it('Render 5 Trapezoid in a simple funnel', () => {
    const { container } = render(
      <FunnelChart width={500} height={500}>
        <Funnel dataKey="value" data={data} />
      </FunnelChart>,
    );

    expect(container.getElementsByClassName('recharts-funnel-trapezoid')).toHaveLength(data.length);
  });

  it('Render 5 Trapezoid with animation in a simple funnel', () => {
    const { container } = render(
      <FunnelChart width={500} height={500}>
        <Funnel dataKey="value" data={data} isAnimationActive />
      </FunnelChart>,
    );

    expect(container.getElementsByClassName('recharts-funnel-trapezoid')).toHaveLength(data.length);
  });

  it('Can render in a custom component', () => {
    const CustomFunnel = (props: FunnelProps) => {
      return <Funnel {...props} />;
    };

    const { container } = render(
      <FunnelChart width={500} height={500}>
        <CustomFunnel dataKey="value" data={data} isAnimationActive />
      </FunnelChart>,
    );

    expect(container.getElementsByClassName('recharts-funnel-trapezoid')).toHaveLength(data.length);
  });

  it("Don't render any Trapezoid when data is empty", () => {
    const { container } = render(
      <FunnelChart width={500} height={500}>
        <Funnel dataKey="value" data={[]} />
      </FunnelChart>,
    );

    expect(container.getElementsByClassName('recharts-funnel-trapezoid')).toHaveLength(0);
  });

  it("Don't render any Trapezoid when set hide", () => {
    const { container } = render(
      <FunnelChart width={500} height={500}>
        <Funnel dataKey="value" data={data} hide />
      </FunnelChart>,
    );

    expect(container.getElementsByClassName('recharts-funnel-trapezoid')).toHaveLength(0);
  });

  it('keeps the Legend entries of a hidden Funnel', () => {
    const { container } = render(
      <FunnelChart width={500} height={500}>
        <Funnel dataKey="value" nameKey="name" data={data} hide isAnimationActive={false} />
        <Legend />
      </FunnelChart>,
    );

    expect(container.getElementsByClassName('recharts-funnel-trapezoid')).toHaveLength(0);
    expect(container.querySelectorAll('.recharts-legend-item')).toHaveLength(data.length);
  });

  it('marks the Legend entries of a hidden Funnel as inactive', () => {
    const { container } = render(
      <FunnelChart width={500} height={500}>
        <Funnel dataKey="value" nameKey="name" data={data} hide isAnimationActive={false} />
        <Legend inactiveColor="yellow" />
      </FunnelChart>,
    );

    const legendItems = container.querySelectorAll('.recharts-legend-item');
    expect(legendItems).toHaveLength(data.length);
    legendItems.forEach((legendItem, i) => {
      expect.soft(legendItem.getAttribute('class')).toBe(`recharts-legend-item legend-item-${i} inactive`);
      expect.soft(legendItem.querySelector('.recharts-legend-icon')?.getAttribute('fill')).toBe('yellow');
    });
  });

  it('active shape in simple funnel', () => {
    const { container, debug } = render(
      <FunnelChart width={500} height={500}>
        <Funnel
          dataKey="value"
          data={data}
          isAnimationActive={false}
          activeShape={(payload: FunnelTrapezoidItem) => (
            <rect
              className="custom-active-shape"
              x={payload.x}
              y={payload.y}
              height={payload.height}
              width={payload.upperWidth}
              fill="red"
              strokeWidth="4"
              stroke="#fff"
            />
          )}
        >
          {data.map(entry => (
            <Cell key={entry.name} />
          ))}
        </Funnel>
      </FunnelChart>,
    );

    expect(container.querySelectorAll('.custom-active-shape')).toHaveLength(0);

    showTooltip(container, funnelChartMouseHoverTooltipSelector, debug);

    expect(container.querySelectorAll('.custom-active-shape')).toHaveLength(1);

    expect(container.getElementsByClassName('recharts-funnel-trapezoid')).toHaveLength(data.length);
  });

  it('should render active shape for the Tooltip defaultIndex', () => {
    const { container } = render(
      <FunnelChart width={500} height={500}>
        <Funnel dataKey="value" data={data} isAnimationActive={false} activeShape={{ fill: 'red' }} />
        <Tooltip defaultIndex={1} />
      </FunnelChart>,
    );

    const trapezoids = container.querySelectorAll('.recharts-funnel-trapezoid');
    expect(trapezoids).toHaveLength(data.length);
    const activeShapes = container.querySelectorAll('.recharts-active-shape');
    expect(activeShapes).toHaveLength(1);
    expect(trapezoids[1].contains(activeShapes[0])).toBe(true);
    expect(activeShapes[0].querySelector('.recharts-trapezoid')).toHaveAttribute('fill', 'red');
  });

  it('should not render active shape for the Tooltip defaultIndex when activeShape is not set', () => {
    const { container } = render(
      <FunnelChart width={500} height={500}>
        <Funnel dataKey="value" data={data} isAnimationActive={false} />
        <Tooltip defaultIndex={1} />
      </FunnelChart>,
    );

    expect(container.querySelectorAll('.recharts-active-shape')).toHaveLength(0);
  });

  it('Renders funnel custom cell in simple FunnelChart', () => {
    const { container } = render(
      <FunnelChart width={500} height={300}>
        <Funnel dataKey="value" data={data} isAnimationActive={false}>
          {data.map(entry => (
            <Cell key={entry.name} className="custom-cell" />
          ))}
        </Funnel>
      </FunnelChart>,
    );

    expect(container.getElementsByClassName('recharts-funnel-trapezoid')).toHaveLength(data.length);
  });

  it('Renders funnel custom label in simple FunnelChart', () => {
    const { container } = render(
      <FunnelChart width={500} height={300}>
        <Funnel dataKey="value" data={data} isAnimationActive={false}>
          <LabelList position="right" fill="#000" stroke="#000" dataKey="name" className="custom-label" />
        </Funnel>
      </FunnelChart>,
    );

    expect(container.getElementsByClassName('recharts-funnel-trapezoid')).toHaveLength(data.length);
    expect(container.querySelectorAll('.custom-label')).toHaveLength(data.length);
  });

  it('should assert the differences between a normal and reversed Funnel', () => {
    const { container, rerender } = render(
      <FunnelChart width={500} height={300}>
        <Funnel dataKey="value" data={data} isAnimationActive={false} />
      </FunnelChart>,
    );

    expect(container.getElementsByClassName('recharts-funnel-trapezoid')).toHaveLength(data.length);
    const firstTrapezoid = container.getElementsByClassName('recharts-trapezoid')[0];
    expect(firstTrapezoid.getAttribute('x')).toEqual('5');
    expect(firstTrapezoid.getAttribute('y')).toEqual('5');

    rerender(
      <FunnelChart width={500} height={300}>
        {/* add the reversed prop */}
        <Funnel dataKey="value" data={data} isAnimationActive={false} reversed />
      </FunnelChart>,
    );

    expect(container.getElementsByClassName('recharts-funnel-trapezoid')).toHaveLength(data.length);
    const firstTrapezoidReversed = container.getElementsByClassName('recharts-trapezoid')[0];
    expect(firstTrapezoidReversed.getAttribute('x')).toEqual('54');
    expect(firstTrapezoidReversed.getAttribute('y')).toEqual('237');
  });

  it('should not produce NaN when all data values are 0', () => {
    const zeroData = [
      { value: 0, name: 'A' },
      { value: 0, name: 'B' },
      { value: 0, name: 'C' },
    ];
    const offset = { left: 10, top: 20, width: 400, height: 300, right: 10, bottom: 10, brushBottom: 0 };

    const trapezoids = computeFunnelTrapezoids({
      dataKey: 'value',
      nameKey: 'name',
      displayedData: zeroData,
      tooltipType: undefined,
      lastShapeType: 'triangle',
      reversed: false,
      offset,
      customWidth: undefined,
      graphicalItemId: 'test-funnel',
    });

    expect(trapezoids).toHaveLength(zeroData.length);

    trapezoids.forEach(trapezoid => {
      expect(trapezoid.x).toBe(offset.left);
      expect(trapezoid.upperWidth).toBe(0);
      expect(trapezoid.lowerWidth).toBe(0);
      expect(Number.isFinite(trapezoid.x)).toBe(true);
      expect(Number.isFinite(trapezoid.y)).toBe(true);
      expect(Number.isFinite(trapezoid.upperWidth)).toBe(true);
      expect(Number.isFinite(trapezoid.lowerWidth)).toBe(true);
      expect(Number.isFinite(trapezoid.height)).toBe(true);
    });
  });

  it('should give the stage above a null value a lowerWidth of 0', () => {
    const offset = { left: 10, top: 20, width: 400, height: 300, right: 10, bottom: 10, brushBottom: 0 };

    const trapezoids = computeFunnelTrapezoids({
      dataKey: 'value',
      nameKey: 'name',
      displayedData: [
        { value: 100, name: 'A' },
        { value: null, name: 'B' },
        { value: 50, name: 'C' },
      ],
      tooltipType: undefined,
      lastShapeType: 'triangle',
      reversed: false,
      offset,
      customWidth: undefined,
      graphicalItemId: 'test-funnel',
    });

    expect(trapezoids.map(({ upperWidth, lowerWidth }) => ({ upperWidth, lowerWidth }))).toEqual([
      { upperWidth: 400, lowerWidth: 0 },
      { upperWidth: 0, lowerWidth: 200 },
      { upperWidth: 200, lowerWidth: 0 },
    ]);
  });

  it('should draw the stage above a null value', () => {
    const nullData = [
      { value: 100, name: 'A' },
      { value: null, name: 'B' },
      { value: 50, name: 'C' },
    ];
    const { container } = render(
      <FunnelChart width={500} height={500}>
        <Funnel dataKey="value" data={nullData} isAnimationActive={false} />
      </FunnelChart>,
    );

    const paths = container.querySelectorAll('.recharts-funnel-trapezoid path');
    expect(paths).toHaveLength(3);
    paths.forEach(path => {
      expect(path.getAttribute('d')).not.toContain('NaN');
    });
  });

  describe('with numeric strings in the data', () => {
    const numbers = [
      { name: 'Visits', value: 1200.5 },
      { name: 'Carts', value: 960 },
      { name: 'Orders', value: 240 },
    ];
    const strings = [
      { name: 'Visits', value: '1200.50' },
      { name: 'Carts', value: '960.00' },
      { name: 'Orders', value: '240.00' },
    ];

    type FunnelData = ReadonlyArray<{ name: string; value: number | string | null }>;

    const renderFunnel = (stages: FunnelData, props: Partial<ComponentProps<typeof Funnel>> = {}) =>
      render(
        <FunnelChart width={500} height={500}>
          <Funnel dataKey="value" data={stages} isAnimationActive={false} {...props} />
          <Tooltip defaultIndex={0} />
        </FunnelChart>,
      ).container;

    const getPaths = (container: Element) =>
      Array.from(container.querySelectorAll('.recharts-funnel-trapezoid path')).map(path => path.getAttribute('d'));

    it.each([
      { name: 'the default props', props: {} },
      { name: 'reversed', props: { reversed: true } },
      { name: 'lastShapeType="rectangle"', props: { lastShapeType: 'rectangle' } },
    ] as const)('should draw the same stages as with numbers, with $name', ({ props }) => {
      const paths = getPaths(renderFunnel(strings, props));
      expect(paths).toHaveLength(3);
      expect(paths).toEqual(getPaths(renderFunnel(numbers, props)));
    });

    it.each([0, 1, 2])('should draw the same stages when only the value at index %i is a string', index => {
      const mixed = numbers.map((entry, i) => (i === index ? { ...entry, value: String(entry.value) } : entry));
      expect(getPaths(renderFunnel(mixed))).toEqual(getPaths(renderFunnel(numbers)));
    });

    it('should pass the string from the data to a custom shape', () => {
      const shape = vi.fn((_props: FunnelTrapezoidItem) => <path />);
      renderFunnel(strings, { shape });
      const item = shape.mock.calls[0]?.[0];
      expect(item?.val).toBe('1200.50');
      expect(item?.tooltipPayload[0]?.value).toBe('1200.50');
    });

    it('should draw a string that is not a number the same as a missing value', () => {
      const withValue = (value: string | null) => [
        { name: 'A', value: 100 },
        { name: 'B', value },
        { name: 'C', value: 50 },
      ];
      const paths = getPaths(renderFunnel(withValue('N/A')));
      expect(paths).toHaveLength(3);
      expect(paths).toEqual(getPaths(renderFunnel(withValue(null))));
    });
  });
});
