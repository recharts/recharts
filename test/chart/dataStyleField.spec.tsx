import React, { CSSProperties, ReactElement } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render } from '@testing-library/react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Funnel,
  FunnelChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  Sankey,
  Scatter,
  ScatterChart,
  SunburstChart,
  Treemap,
  XAxis,
  YAxis,
} from '../../src';
import { assertNotNull } from '../helper/assertNotNull';

/*
 * A data entry may have its own field called `style` that is not a CSS style, for example the style of a beer.
 * React throws when the `style` prop is a string, so the chart must not pass it to the SVG shapes.
 */
type Extra = { style?: string | CSSProperties };

type Beer = Extra & { name: string; sold: number; price: number };

const beers = (extra: Extra): Beer[] => [
  { name: 'Stout', sold: 40, price: 5, ...extra },
  { name: 'Lager', sold: 30, price: 4, ...extra },
  { name: 'Porter', sold: 20, price: 6, ...extra },
];

type SankeyLinkData = { source: number; target: number; value: number };

// The type of a Sankey link allows only a CSS `style`, but data from a server can still have a string there.
const sankeyLink = (target: number, value: number, extra: Extra): SankeyLinkData => ({
  source: 0,
  target,
  value,
  ...extra,
});

type ChartCase = {
  chartName: string;
  shapeSelector: string;
  renderChart: (extra: Extra) => ReactElement;
};

const chartCases: ReadonlyArray<ChartCase> = [
  {
    chartName: 'Line',
    shapeSelector: '.recharts-line-dot',
    renderChart: extra => (
      <LineChart width={500} height={500} data={beers(extra)}>
        <Line dataKey="sold" isAnimationActive={false} />
      </LineChart>
    ),
  },
  {
    chartName: 'Area',
    shapeSelector: '.recharts-area-dot',
    renderChart: extra => (
      <AreaChart width={500} height={500} data={beers(extra)}>
        <Area dataKey="sold" dot isAnimationActive={false} />
      </AreaChart>
    ),
  },
  {
    chartName: 'Radar',
    shapeSelector: '.recharts-radar-dot',
    renderChart: extra => (
      <RadarChart width={500} height={500} data={beers(extra)}>
        <Radar dataKey="sold" dot isAnimationActive={false} />
      </RadarChart>
    ),
  },
  {
    chartName: 'Bar',
    shapeSelector: '.recharts-bar-rectangle path',
    renderChart: extra => (
      <BarChart width={500} height={500} data={beers(extra)}>
        <Bar dataKey="sold" isAnimationActive={false} />
      </BarChart>
    ),
  },
  {
    chartName: 'Scatter',
    shapeSelector: '.recharts-scatter-symbol path',
    renderChart: extra => (
      <ScatterChart width={500} height={500}>
        <XAxis type="number" dataKey="price" />
        <YAxis type="number" dataKey="sold" />
        <Scatter data={beers(extra)} isAnimationActive={false} />
      </ScatterChart>
    ),
  },
  {
    chartName: 'Pie',
    shapeSelector: '.recharts-pie-sector path',
    renderChart: extra => (
      <PieChart width={500} height={500}>
        <Pie data={beers(extra)} dataKey="sold" isAnimationActive={false} />
      </PieChart>
    ),
  },
  {
    chartName: 'RadialBar',
    shapeSelector: '.recharts-radial-bar-sector',
    renderChart: extra => (
      <RadialBarChart width={500} height={500} data={beers(extra)}>
        <RadialBar dataKey="sold" isAnimationActive={false} />
      </RadialBarChart>
    ),
  },
  {
    chartName: 'Funnel',
    shapeSelector: '.recharts-funnel-trapezoid path',
    renderChart: extra => (
      <FunnelChart width={500} height={500}>
        <Funnel data={beers(extra)} dataKey="sold" isAnimationActive={false} />
      </FunnelChart>
    ),
  },
  {
    chartName: 'Treemap',
    shapeSelector: '.recharts-treemap-depth-1 path',
    renderChart: extra => (
      <Treemap width={500} height={500} data={beers(extra)} dataKey="sold" isAnimationActive={false} />
    ),
  },
  {
    chartName: 'Treemap with isUpdateAnimationActive={false}',
    shapeSelector: '.recharts-treemap-depth-1 path',
    renderChart: extra => (
      <Treemap width={500} height={500} data={beers(extra)} dataKey="sold" isUpdateAnimationActive={false} />
    ),
  },
  {
    chartName: 'SunburstChart',
    shapeSelector: '.recharts-sector',
    renderChart: extra => (
      <SunburstChart
        width={500}
        height={500}
        dataKey="sold"
        data={{ name: 'Beers', sold: 90, children: beers(extra) }}
      />
    ),
  },
  {
    chartName: 'Sankey',
    shapeSelector: '.recharts-sankey-node path, .recharts-sankey-link',
    renderChart: extra => (
      <Sankey
        width={500}
        height={500}
        data={{
          nodes: beers(extra),
          links: [sankeyLink(1, 10, extra), sankeyLink(2, 20, extra)],
        }}
      />
    ),
  },
];

function getShapeGeometry(container: HTMLElement, selector: string): ReadonlyArray<ReadonlyArray<string | null>> {
  return Array.from(container.querySelectorAll(selector), shape =>
    ['d', 'cx', 'cy', 'r'].map(attribute => shape.getAttribute(attribute)),
  );
}

describe('data entries with a field called style', () => {
  it.each(chartCases)(
    '$chartName draws the same shapes when style is a string',
    ({ renderChart, shapeSelector }: ChartCase) => {
      const plain = render(renderChart({}));
      const expected = getShapeGeometry(plain.container, shapeSelector);
      expect(expected.length).toBeGreaterThan(0);
      plain.unmount();

      const { container } = render(renderChart({ style: 'dark' }));
      expect(getShapeGeometry(container, shapeSelector)).toEqual(expected);
    },
  );

  it.each(chartCases.filter(({ chartName }) => chartName === 'Line' || chartName === 'Bar'))(
    '$chartName still puts a style object on its shapes',
    ({ renderChart, shapeSelector }: ChartCase) => {
      const { container } = render(renderChart({ style: { opacity: 0.5 } }));
      const shapes = container.querySelectorAll(shapeSelector);
      expect(shapes.length).toBeGreaterThan(0);
      shapes.forEach(shape => expect(shape.getAttribute('style')).toContain('opacity: 0.5'));
    },
  );

  it('keeps the style string in the data passed to event handlers', () => {
    const onClick = vi.fn();
    const { container } = render(
      <BarChart width={500} height={500} data={beers({ style: 'dark' })}>
        <Bar dataKey="sold" isAnimationActive={false} onClick={onClick} />
      </BarChart>,
    );

    const bar = container.querySelector('.recharts-bar-rectangle path');
    assertNotNull(bar);
    fireEvent.click(bar);

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onClick.mock.calls[0][0].payload.style).toBe('dark');
  });
});
