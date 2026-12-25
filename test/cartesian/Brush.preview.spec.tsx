import React from 'react';
import { act, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Area, AreaChart, Bar, BarChart, Brush, ComposedChart, Line, LineChart, ReferenceLine, YAxis } from '../../src';
import * as lineModule from '../../src/cartesian/Line';
import * as areaModule from '../../src/cartesian/Area';
import { selectVisibleDataIndexes } from '../../src/state/selectors/visibleDataSelectors';
import { createSelectorTestCase, rechartsTestRender } from '../helper/createSelectorTestCase';
import { assertNotNull } from '../helper/assertNotNull';
import { expectLastCalledWith } from '../helper/expectLastCalledWith';

describe.each(['Line', 'Area'] as const)('Brush %s preview calculations', series => {
  it('keeps the preview path and full-history calculations stable while the brush selection changes', () => {
    const compute = series === 'Line' ? vi.spyOn(lineModule, 'computeLinePoints') : vi.spyOn(areaModule, 'computeArea');
    const Series = series === 'Line' ? Line : Area;
    const data = Array.from({ length: 30 }, (_, index) => ({ value: (index % 7) + 1 }));
    const renderTestCase = createSelectorTestCase(function ControlledChart({ children }) {
      const [range, setRange] = React.useState({ startIndex: 0, endIndex: data.length - 1 });
      return (
        <ComposedChart width={600} height={300} data={data}>
          <Series dataKey="value" dot={false} isAnimationActive={false} />
          <Brush {...range} onChange={setRange} x={100} y={250} width={400} height={40}>
            <ComposedChart>
              <Series dataKey="value" dot={false} isAnimationActive={false} />
            </ComposedChart>
          </Brush>
          {children}
        </ComposedChart>
      );
    });
    const { container, spy } = renderTestCase(selectVisibleDataIndexes);
    const preview = container.querySelector('.recharts-brush .recharts-curve');
    const slider = container.querySelector('.recharts-brush-traveller');
    assertNotNull(preview);
    assertNotNull(slider);
    const initialPath = preview.getAttribute('d');
    expect(initialPath).toBeTruthy();
    compute.mockClear();

    fireEvent.mouseDown(slider, { clientX: 100 });
    for (let step = 1; step <= 20; step++) {
      fireEvent.mouseMove(slider, { clientX: 100 + step * 10 });
      act(() => vi.runOnlyPendingTimers());
      expect(container.querySelector('.recharts-brush .recharts-curve')?.getAttribute('d')).toBe(initialPath);
    }
    fireEvent.mouseUp(slider);
    act(() => vi.runOnlyPendingTimers());

    expectLastCalledWith(spy, { startIndex: 15, endIndex: 29 });
    // The Brush zooms the main chart instead of slicing its data: whatever is recomputed, it uses all the data.
    // It recomputes once per mouse move, and never for the preview.
    expect(compute.mock.calls.length).toBeLessThanOrEqual(20);
    compute.mock.calls.forEach(([input]) => {
      expect(input.displayedData).toEqual(data);
    });
  });
});

describe('Brush preview without a chart element', () => {
  const data = Array.from({ length: 30 }, (_, index) => ({ x: (index % 7) + 1, y: (index % 5) + 2 }));

  const chart = (preview: React.ReactNode) => (
    <ComposedChart width={600} height={300} data={data}>
      <Line dataKey="x" isAnimationActive={false} />
      <Brush height={60}>{preview}</Brush>
    </ComposedChart>
  );

  function getShapes(container: Element, selector: string) {
    return Array.from(container.querySelectorAll(selector), element => element.outerHTML)
      .map(html => html.replace(/ id="[^"]*"/g, ''))
      .map(html => html.replace(/recharts[-\w]*-?\d+/g, 'recharts-id'));
  }

  function getPreviewShapes(preview: React.ReactNode) {
    const { container } = rechartsTestRender(chart(preview));
    return getShapes(container, '.recharts-brush :is(path, line, rect.recharts-rectangle):is([d], [y1])');
  }

  const line = <Line key="line" dataKey="x" dot={false} isAnimationActive={false} />;
  const otherLine = <Line key="other" dataKey="y" dot={false} isAnimationActive={false} />;

  it.each([
    ['two Lines', LineChart, [line, otherLine]],
    ['an Area', AreaChart, [<Area key="area" dataKey="x" dot={false} isAnimationActive={false} />]],
    ['a Bar', BarChart, [<Bar key="bar" dataKey="x" isAnimationActive={false} />]],
    [
      'a YAxis and a ReferenceLine',
      LineChart,
      [<YAxis key="y" hide domain={[0, 20]} />, line, <ReferenceLine key="r" y={3} />],
    ],
  ] as const)('draws %s the same as inside a chart element', (_name, Chart, items) => {
    const wrapped = getPreviewShapes(<Chart>{items}</Chart>);
    const bare = getPreviewShapes(items);

    expect(wrapped.length).toBeGreaterThan(0);
    expect(bare).toEqual(wrapped);
  });

  it('draws items from a custom component', () => {
    const Preview = () => (
      <>
        {line}
        {otherLine}
      </>
    );
    const { container } = rechartsTestRender(chart(<Preview />));

    expect(container.querySelectorAll('.recharts-brush .recharts-line-curve')).toHaveLength(2);
  });

  it.each([
    ['a bare item', line],
    ['a chart element', <LineChart key="chart">{line}</LineChart>],
  ])('renders a single surface for %s', (_name, preview) => {
    const { container } = rechartsTestRender(chart(preview));

    expect(container.querySelectorAll('.recharts-brush svg.recharts-surface')).toHaveLength(1);
  });

  it.each([undefined, null, false])('renders no surface when children is %s', preview => {
    const { container } = rechartsTestRender(chart(preview));

    expect(container.querySelector('.recharts-brush')).not.toBeNull();
    expect(container.querySelector('.recharts-brush svg.recharts-surface')).toBeNull();
  });

  it('does not change the main chart', () => {
    // The Brush surface is nested in the main one, so this skips everything drawn inside the preview
    const getMainChartPaths = (container: Element) =>
      Array.from(container.querySelectorAll('.recharts-line-curve'))
        .filter(curve => curve.closest('.recharts-brush') == null)
        .map(curve => curve.getAttribute('d'));
    const withoutPreview = getMainChartPaths(rechartsTestRender(chart(null)).container);

    const { container } = rechartsTestRender(chart(<Line dataKey="y" isAnimationActive={false} />));

    expect(withoutPreview).toHaveLength(1);
    expect(getMainChartPaths(container)).toEqual(withoutPreview);
  });

  it.each([
    ['a bare item', line],
    ['a chart element', <LineChart key="chart">{line}</LineChart>],
  ])('positions the surface of %s together with the brush when dy is set', (_name, preview) => {
    const { container } = rechartsTestRender(
      <ComposedChart width={600} height={300} data={data}>
        <Brush x={10} y={50} dy={30} width={500} height={60}>
          {preview}
        </Brush>
      </ComposedChart>,
    );
    const brush = container.querySelector('.recharts-brush');
    assertNotNull(brush);

    expect(brush.querySelector('svg.recharts-surface')).toHaveAttribute('y', '80');
    expect(brush.querySelector('svg.recharts-surface')).toHaveAttribute('x', '10');
    expect(brush.querySelector(':scope > rect')).toHaveAttribute('y', '80');
  });

  it('removes the preview when children are removed', () => {
    const { container, rerender } = rechartsTestRender(chart(line));
    expect(container.querySelector('.recharts-brush .recharts-line-curve')).not.toBeNull();

    rerender(chart(null));

    expect(container.querySelector('.recharts-brush .recharts-line-curve')).toBeNull();
  });
});
