import React, { ReactElement } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render } from '@testing-library/react';
import {
  Bar,
  BarChart,
  Funnel,
  FunnelChart,
  Pie,
  PieChart,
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

type Entry = { name: string; value: number; size: number; key?: string; ref?: string };

const data: ReadonlyArray<Entry> = [
  { name: 'A', value: 10, size: 4 },
  { name: 'B', value: 30, size: 8 },
];

/*
 * React reserves `key` and `ref`. The rows share the same key here, to check that it does not replace the keys that
 * Recharts sets. Console errors fail the tests, so React warnings about a spread or duplicate `key` do too.
 */
const dataWithKeyAndRef = data.map((entry): Entry => ({ ...entry, key: 'order', ref: `INV-${entry.name}` }));

const size = { width: 300, height: 200 };

const CustomTile = ({ name }: { name?: string }) => <text>{name}</text>;

const charts: ReadonlyArray<{ name: string; renderChart: (entries: ReadonlyArray<Entry>) => ReactElement }> = [
  {
    name: 'Bar',
    renderChart: entries => (
      <BarChart {...size} data={entries}>
        <Bar dataKey="value" background label isAnimationActive={false} />
      </BarChart>
    ),
  },
  {
    name: 'Bar with activeBar',
    renderChart: entries => (
      <BarChart {...size} data={entries}>
        <Bar dataKey="value" activeBar isAnimationActive={false} />
      </BarChart>
    ),
  },
  {
    name: 'Scatter',
    renderChart: entries => (
      <ScatterChart {...size}>
        <XAxis type="number" dataKey="size" />
        <YAxis dataKey="value" />
        <Scatter data={entries} label isAnimationActive={false} />
      </ScatterChart>
    ),
  },
  {
    name: 'Pie',
    renderChart: entries => (
      <PieChart {...size}>
        <Pie data={entries} dataKey="value" label isAnimationActive={false} />
      </PieChart>
    ),
  },
  {
    name: 'RadialBar',
    renderChart: entries => (
      <RadialBarChart {...size} data={entries}>
        <RadialBar dataKey="value" background label isAnimationActive={false} />
      </RadialBarChart>
    ),
  },
  {
    name: 'Funnel',
    renderChart: entries => (
      <FunnelChart {...size}>
        <Funnel data={entries} dataKey="value" isAnimationActive={false} />
      </FunnelChart>
    ),
  },
  {
    name: 'Treemap',
    renderChart: entries => <Treemap {...size} data={entries} isAnimationActive={false} />,
  },
  {
    name: 'Treemap with a content element',
    renderChart: entries => <Treemap {...size} data={entries} content={<CustomTile />} isAnimationActive={false} />,
  },
  {
    name: 'SunburstChart',
    renderChart: entries => <SunburstChart {...size} data={{ name: 'root', children: [...entries] }} />,
  },
  {
    name: 'Sankey nodes',
    renderChart: entries => (
      <Sankey
        {...size}
        data={{
          nodes: entries.map(({ value, size: _size, ...node }) => node),
          links: [{ source: 0, target: 1, value: 3 }],
        }}
      />
    ),
  },
  {
    name: 'Sankey links',
    renderChart: ([entry]) => (
      <Sankey
        {...size}
        data={{ nodes: [{ name: 'A' }, { name: 'B' }], links: [{ ...entry, source: 0, target: 1, value: 3 }] }}
      />
    ),
  },
];

function getShapes(chart: ReactElement): ReadonlyArray<string | null> {
  const { container, unmount } = render(chart);
  const shapes = Array.from(container.querySelectorAll('path, text')).map(element =>
    [element.tagName, element.getAttribute('d'), element.getAttribute('transform'), element.textContent].join(' '),
  );
  unmount();
  return shapes;
}

describe('data entries with fields called key and ref', () => {
  it.each(charts)('should not change how $name renders', ({ renderChart }) => {
    const expected = getShapes(renderChart(data));
    expect(expected.length).toBeGreaterThan(0);
    expect(getShapes(renderChart(dataWithKeyAndRef))).toEqual(expected);
  });

  it('should keep both fields in the event handlers', () => {
    const onClick = vi.fn();
    const { container } = render(
      <BarChart {...size} data={dataWithKeyAndRef}>
        <Bar dataKey="value" onClick={onClick} isAnimationActive={false} />
      </BarChart>,
    );
    const bar = container.querySelector('.recharts-bar-rectangle');
    assertNotNull(bar);
    fireEvent.click(bar);

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onClick.mock.calls[0]?.[0]).toMatchObject({ key: 'order', ref: 'INV-A', payload: dataWithKeyAndRef[0] });
  });
});
