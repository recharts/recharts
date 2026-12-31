import React from 'react';
import { render } from '@testing-library/react';
import { Cell, Funnel, FunnelChart, FunnelProps, FunnelTrapezoidItem, LabelList, Legend, Tooltip } from '../../src';
import { showTooltip } from '../component/Tooltip/tooltipTestHelpers';
import { funnelChartMouseHoverTooltipSelector } from '../component/Tooltip/tooltipMouseHoverSelectors';
import { computeFunnelTrapezoids } from '../../src/cartesian/Funnel';
import { createSelectorTestCase } from '../helper/createSelectorTestCase';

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

  describe('neck dimensions', () => {
    const stages = [{ value: 122 }, { value: 14 }, { value: 7 }];
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <FunnelChart width={410} height={310} data={stages}>
        <Funnel dataKey="value" neckWidth="25%" neckHeight={80} isAnimationActive={false} />
        {children}
      </FunnelChart>
    ));

    it('joins a wide neck to the body without making smaller stages flare out', () => {
      const { container } = renderTestCase();
      const paths = container.querySelectorAll('.recharts-trapezoid');
      expect(Array.from(paths, path => path.getAttribute('d'))).toEqual([
        'M 5,5L 405,5L 255,115L 155,115L 5,5 Z',
        'M 155,115L 255,115L 255,225L 155,225L 155,115 Z',
        'M 155,225L 255,225L 255,305L 155,305L 155,225 Z',
      ]);
    });

    const settings = {
      dataKey: 'value',
      nameKey: 'name',
      displayedData: [{ value: 100 }, { value: 75 }, { value: 50 }],
      offset: { left: 10, top: 20, width: 400, height: 300, right: 10, bottom: 20, brushBottom: 0 },
      customWidth: '50%',
      graphicalItemId: 'test-funnel',
    };

    it('keeps zero-valued stages at zero width with a custom neck', () => {
      const trapezoids = computeFunnelTrapezoids({
        ...settings,
        displayedData: [{ value: 0 }, { value: 0 }],
        neckWidth: '25%',
        neckHeight: '30%',
      });

      expect(trapezoids).toHaveLength(2);
      expect(trapezoids[0]).toMatchObject({ y: 20, height: 210, tooltipPosition: { x: 10, y: 125 } });
      expect(trapezoids[1]).toMatchObject({ y: 230, height: 90, tooltipPosition: { x: 10, y: 275 } });
      trapezoids.forEach(stage => {
        expect(stage).toMatchObject({ x: 10, upperWidth: 0, lowerWidth: 0, width: 0 });
        expect(Object.values(stage.labelViewBox).every(Number.isFinite)).toBe(true);
      });
    });

    it('updates each neck dimension independently and restores the default shape without remounting', () => {
      const chart = (props: Pick<FunnelProps, 'neckWidth' | 'neckHeight'>) => (
        <FunnelChart width={410} height={310} data={settings.displayedData}>
          <Funnel dataKey="value" isAnimationActive={false} {...props} />
        </FunnelChart>
      );
      const { container, rerender } = render(chart({ neckWidth: '25%', neckHeight: 60 }));
      const neck = container.querySelectorAll('.recharts-trapezoid')[2];
      expect(neck).toHaveAttribute('d', 'M 155,245L 255,245L 255,305L 155,305L 155,245 Z');

      rerender(chart({ neckWidth: '40%', neckHeight: 60 }));
      expect(neck).toHaveAttribute('d', 'M 125,245L 285,245L 285,305L 125,305L 125,245 Z');

      rerender(chart({ neckWidth: '40%', neckHeight: 120 }));
      expect(neck).toHaveAttribute('d', 'M 125,185L 285,185L 285,305L 125,305L 125,185 Z');

      rerender(chart({}));
      expect(container.querySelectorAll('.recharts-trapezoid')[2]).toBe(neck);
      expect(neck).toHaveAttribute('d', 'M 105,205L 305,205L 205,305L 205,305L 105,205 Z');
    });

    it('uses the last data entry for the neck and preserves the original tooltip value', () => {
      const trapezoids = computeFunnelTrapezoids({
        ...settings,
        displayedData: [{ value: 100 }, { value: 50, neckWidth: '50', neckHeight: '80' }],
        neckWidth: 90,
        neckHeight: 100,
      });
      expect(trapezoids[0]).toMatchObject({ upperWidth: 200, lowerWidth: 50, height: 220 });
      expect(trapezoids[1]).toMatchObject({
        x: 85,
        y: 240,
        upperWidth: 50,
        lowerWidth: 50,
        height: 80,
        tooltipPayload: [{ value: 50 }],
        tooltipPosition: { x: 110, y: 280 },
      });
    });

    it('preserves the y offset of a reversed stage when no neck is configured', () => {
      const trapezoids = computeFunnelTrapezoids({
        ...settings,
        displayedData: [{ value: 100, y: 30 }, { value: 50 }],
        reversed: true,
      });

      expect(trapezoids[0]).toMatchObject({ y: 180, labelViewBox: { y: 180 }, tooltipPosition: { y: 255 } });
    });

    it('mirrors the neck, labels and tooltip positions with a reversed funnel', () => {
      const trapezoids = computeFunnelTrapezoids({
        ...settings,
        neckWidth: '20%',
        neckHeight: '40%',
        reversed: true,
      });
      expect(trapezoids.map(item => item.labelViewBox)).toEqual([
        { x: 35, y: 230, width: 200, upperWidth: 150, lowerWidth: 200, height: 90 },
        { x: 90, y: 140, width: 150, upperWidth: 40, lowerWidth: 150, height: 90 },
        { x: 90, y: 20, width: 40, upperWidth: 40, lowerWidth: 40, height: 120 },
      ]);
      expect(trapezoids.map(item => item.tooltipPosition.y)).toEqual([275, 185, 80]);
    });

    it('keeps equal heights when only the width is configured', () => {
      const trapezoids = computeFunnelTrapezoids({ ...settings, neckWidth: 60 });
      expect(trapezoids[2]).toMatchObject({ upperWidth: 60, lowerWidth: 60, y: 220, height: 100 });
    });

    it('uses the final data value for the width when only the height is configured', () => {
      const trapezoids = computeFunnelTrapezoids({ ...settings, neckHeight: 60 });
      expect(trapezoids[2]).toMatchObject({ upperWidth: 100, lowerWidth: 100, y: 260, height: 60 });
    });

    it('keeps a single stage within the available width and height', () => {
      const trapezoids = computeFunnelTrapezoids({
        ...settings,
        displayedData: [{ value: 10 }],
        neckWidth: '125%',
        neckHeight: 80,
      });
      expect(trapezoids[0]).toMatchObject({ x: 10, y: 20, upperWidth: 200, lowerWidth: 200, height: 300 });
    });

    it('keeps all stages visible when the neck would take up the entire plot', () => {
      const trapezoids = computeFunnelTrapezoids({ ...settings, neckHeight: '100%' });
      expect(trapezoids.map(item => item.height)).toEqual([100, 100, 100]);
    });

    it('keeps data keyed by height separate from the computed stage heights', () => {
      const props = { ...settings, dataKey: 'height', displayedData: [{ height: 10 }, { height: 5 }] };
      const reversed = computeFunnelTrapezoids({ ...props, reversed: true });
      expect(reversed[0]).toMatchObject({ height: 150, y: 170 });
      const withNeck = computeFunnelTrapezoids({ ...props, neckHeight: 60 });
      expect(withNeck[0]).toMatchObject({ height: 240, y: 20, val: 10 });
      expect(withNeck[1]).toMatchObject({ height: 60, y: 260, val: 5 });
    });

    it.each(['triangle', 'rectangle'] as const)('ignores invalid dimensions with lastShapeType=%s', lastShapeType => {
      const props = { ...settings, lastShapeType };
      expect(computeFunnelTrapezoids({ ...props, neckWidth: 'invalid', neckHeight: -20 })).toEqual(
        computeFunnelTrapezoids(props),
      );
    });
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
});
