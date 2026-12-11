import React, { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { Brush, Line, LineChart, Scatter, ScatterChart, XAxis, YAxis, ZAxis } from '../../src';
import { expectYAxisTicks } from '../helper/expectAxisTicks';
import { assertNotNull } from '../helper/assertNotNull';

const data = [
  { name: 'a', v: 10 },
  { name: 'b', v: 20 },
  { name: 'c', v: 30 },
];

const mainYTicks = [
  { textContent: '0', x: '57', y: '225' },
  { textContent: '8', x: '57', y: '170' },
  { textContent: '16', x: '57', y: '115' },
  { textContent: '24', x: '57', y: '60' },
  { textContent: '32', x: '57', y: '5' },
];

function Chart({ preview }: { preview: ReactNode }) {
  return (
    <LineChart width={400} height={300} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Line dataKey="v" isAnimationActive={false} />
      <Brush height={40}>{preview}</Brush>
    </LineChart>
  );
}

function getMainLinePath(container: Element): string | null {
  const path = Array.from(container.querySelectorAll('.recharts-line-curve')).find(
    el => el.closest('.recharts-brush') == null,
  );
  assertNotNull(path);
  return path.getAttribute('d');
}

function getPreviewLinePath(container: Element): string | null {
  const path = container.querySelector('.recharts-brush .recharts-line-curve');
  assertNotNull(path);
  return path.getAttribute('d');
}

function getBrushPosition(container: Element) {
  const rect = container.querySelector('.recharts-brush > rect');
  assertNotNull(rect);
  return ['x', 'y', 'width', 'height'].map(attribute => rect.getAttribute(attribute));
}

describe('axes inside the Brush panorama', () => {
  function renderBaseline() {
    const { container } = render(
      <Chart
        preview={
          <LineChart>
            <Line dataKey="v" />
          </LineChart>
        }
      />,
    );
    return {
      mainLine: getMainLinePath(container),
      brush: getBrushPosition(container),
    };
  }

  it.each([
    ['hidden Y axis', <YAxis key="axis" hide />],
    ['hidden X axis', <XAxis key="axis" hide />],
    ['Y axis with a domain', <YAxis key="axis" domain={[0, 1000]} />],
    ['Y axis on the other side', <YAxis key="axis" orientation="right" width={100} />],
    ['X axis on the other side', <XAxis key="axis" orientation="top" height={100} />],
    ['Y axis with an ID the main chart does not have', <YAxis key="axis" yAxisId="preview" />],
    ['X axis with an ID the main chart does not have', <XAxis key="axis" xAxisId="preview" />],
  ])('does not change the main chart: %s', (_name, axis) => {
    const baseline = renderBaseline();
    const { container } = render(
      <Chart
        preview={
          <LineChart>
            {axis}
            <Line dataKey="v" />
          </LineChart>
        }
      />,
    );

    expectYAxisTicks(container, mainYTicks);
    expect(getMainLinePath(container)).toEqual(baseline.mainLine);
    expect(getBrushPosition(container)).toEqual(baseline.brush);
  });

  it('does not draw the axes', () => {
    const { container } = render(
      <Chart
        preview={
          <LineChart>
            <XAxis dataKey="name" />
            <YAxis />
            <Line dataKey="v" />
          </LineChart>
        }
      />,
    );

    expect(container.querySelectorAll('.recharts-brush .recharts-cartesian-axis')).toHaveLength(0);
  });

  it('applies the axis settings to the preview', () => {
    const { container } = render(
      <Chart
        preview={
          <LineChart>
            <YAxis domain={[0, 1000]} />
            <Line dataKey="v" isAnimationActive={false} />
          </LineChart>
        }
      />,
    );

    // The brush is 40px high with 1px padding, so 10 out of 1000 sits just above the bottom edge
    expect(getPreviewLinePath(container)).toMatch(/^M1,38\.62L/);
  });

  it('uses the main axis settings when the panorama has no axis of its own', () => {
    const { container } = render(
      <LineChart width={400} height={300} data={data}>
        <YAxis domain={[0, 1000]} />
        <Line dataKey="v" isAnimationActive={false} />
        <Brush height={40}>
          <LineChart>
            <Line dataKey="v" isAnimationActive={false} />
          </LineChart>
        </Brush>
      </LineChart>,
    );

    expect(getPreviewLinePath(container)).toMatch(/^M1,38\.62L/);
  });

  it('restores the preview and keeps the main axes when the panorama axis is removed', () => {
    const preview = (showAxis: boolean) => (
      <Chart
        preview={
          <LineChart>
            {showAxis && <YAxis domain={[0, 1000]} />}
            <Line dataKey="v" isAnimationActive={false} />
          </LineChart>
        }
      />
    );
    const { container, rerender } = render(preview(false));
    const previewWithoutAxis = getPreviewLinePath(container);

    rerender(preview(true));
    expect(getPreviewLinePath(container)).not.toEqual(previewWithoutAxis);
    expectYAxisTicks(container, mainYTicks);

    rerender(preview(false));
    expect(getPreviewLinePath(container)).toEqual(previewWithoutAxis);
    expectYAxisTicks(container, mainYTicks);
  });

  it('keeps the main axes when the whole panorama is removed', () => {
    const preview = (
      <LineChart>
        <XAxis hide />
        <YAxis hide />
      </LineChart>
    );
    const { container, rerender } = render(<Chart preview={preview} />);

    rerender(<Chart preview={null} />);

    expectYAxisTicks(container, mainYTicks);
  });

  it('follows updates to the main chart', () => {
    const preview = (
      <LineChart>
        <Line dataKey="v" isAnimationActive={false} />
      </LineChart>
    );
    const chart = (domain: [number, number]) => (
      <LineChart width={400} height={300} data={data}>
        <YAxis domain={domain} />
        <Brush height={40}>{preview}</Brush>
      </LineChart>
    );
    const { container, rerender } = render(chart([0, 100]));
    const before = getPreviewLinePath(container);

    rerender(chart([0, 1000]));

    expect(getPreviewLinePath(container)).not.toEqual(before);
  });

  it('keeps a panorama ZAxis away from the main chart', () => {
    const points = [
      { x: 1, y: 1, z: 1 },
      { x: 2, y: 2, z: 2 },
    ];
    const { container } = render(
      <ScatterChart width={400} height={300} data={points}>
        <XAxis dataKey="x" type="number" />
        <YAxis dataKey="y" />
        <ZAxis dataKey="z" range={[100, 100]} />
        <Scatter isAnimationActive={false} />
        <Brush height={40}>
          <ScatterChart>
            <ZAxis dataKey="z" range={[4, 4]} />
            <Scatter isAnimationActive={false} />
          </ScatterChart>
        </Brush>
      </ScatterChart>,
    );

    const symbols = Array.from(container.querySelectorAll('.recharts-symbols'));
    const widthsOf = (inBrush: boolean) =>
      symbols.filter(s => (s.closest('.recharts-brush') != null) === inBrush).map(s => s.getAttribute('width'));

    const main = widthsOf(false);
    const preview = widthsOf(true);
    expect(main).toHaveLength(2);
    expect(preview).toHaveLength(2);
    expect(Number(main[0])).toBeGreaterThan(Number(preview[0]));
  });
});
