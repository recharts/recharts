import * as React from 'react';
import { describe, it, expect } from 'vitest';
import { Bar, BarChart, BarStack, ComposedChart, Line, XAxis, YAxis } from '../../src';
import { rechartsTestRender } from '../helper/createSelectorTestCase';
import { getAllBarPaths } from '../helper/expectBars';

const data = [
  { a: 20, b: 30, c: 10 },
  { a: 20, b: 0, c: 10 },
  { a: 0, b: 30, c: 10 },
];

function renderChart(gap: number | undefined, layout: 'horizontal' | 'vertical' = 'horizontal', reversed = false) {
  return (
    <BarChart width={300} height={300} data={data} layout={layout}>
      <XAxis type={layout === 'vertical' ? 'number' : 'category'} reversed={reversed} hide />
      <YAxis type={layout === 'horizontal' ? 'number' : 'category'} reversed={reversed} hide />
      <BarStack gap={gap}>
        <Bar dataKey="a" fill="red" isAnimationActive={false} />
        <Bar dataKey="b" fill="blue" isAnimationActive={false} />
        <Bar dataKey="c" fill="green" isAnimationActive={false} />
      </BarStack>
    </BarChart>
  );
}

function getGeometry(container: Element) {
  return Array.from(getAllBarPaths(container), path => ({
    x: Number(path.getAttribute('x')),
    y: Number(path.getAttribute('y')),
    width: Number(path.getAttribute('width')),
    height: Number(path.getAttribute('height')),
  }));
}

describe('BarStack gap', () => {
  it('matches stacked rows when the two bars order categories differently', () => {
    const chart = (gap: number) => (
      <BarChart width={300} height={300}>
        <XAxis dataKey="month" allowDuplicatedCategory={false} hide />
        <YAxis hide />
        <BarStack gap={gap}>
          <Bar
            dataKey="a"
            data={[
              { month: 'Jan', a: 20 },
              { month: 'Feb', a: 40 },
            ]}
            isAnimationActive={false}
          />
          <Bar
            dataKey="b"
            data={[
              { month: 'Feb', b: 10 },
              { month: 'Jan', b: 10 },
            ]}
            isAnimationActive={false}
          />
        </BarStack>
      </BarChart>
    );
    const { container, rerender } = rechartsTestRender(chart(0));
    const original = getGeometry(container);
    expect(original).toHaveLength(4);
    rerender(chart(4));
    expect(getGeometry(container)).toEqual(
      original.map((rect, index) => (index < 2 ? rect : { ...rect, height: rect.height - 4 })),
    );
  });

  it.each(['horizontal', 'vertical'] as const)('adds a gap in the %s layout', layout => {
    const { container, rerender } = rechartsTestRender(renderChart(undefined, layout));
    const original = getGeometry(container);
    expect(original).toHaveLength(7);
    rerender(renderChart(4, layout));
    const spaced = getGeometry(container);
    expect(spaced).toHaveLength(original.length);

    const firstVisibleSegments = [0, 1, 3];
    const expected = original.map((rect, index) => {
      if (firstVisibleSegments.includes(index)) {
        return rect;
      }
      return layout === 'horizontal'
        ? { ...rect, height: rect.height - 4 }
        : { ...rect, x: rect.x + 4, width: rect.width - 4 };
    });
    expect(spaced).toEqual(expected);

    rerender(renderChart(0, layout));
    expect(getGeometry(container)).toEqual(original);
  });

  it.each(['horizontal', 'vertical'] as const)(
    'applies a one-pixel gap only to stacked bars in a %s ComposedChart',
    layout => {
      const chart = (gap: number) => (
        <ComposedChart
          width={300}
          height={300}
          data={[
            { a: 20, b: 30, c: 15, trend: 40 },
            { a: 30, b: 20, c: 25, trend: 35 },
          ]}
          layout={layout}
        >
          <XAxis type={layout === 'vertical' ? 'number' : 'category'} hide />
          <YAxis type={layout === 'horizontal' ? 'number' : 'category'} hide />
          <BarStack gap={gap}>
            <Bar dataKey="a" radius={4} isAnimationActive={false} />
            <Bar dataKey="b" radius={4} isAnimationActive={false} />
          </BarStack>
          <Bar dataKey="c" isAnimationActive={false} />
          <Line dataKey="trend" isAnimationActive={false} />
        </ComposedChart>
      );
      const { container, rerender } = rechartsTestRender(chart(0));
      const original = getGeometry(container);
      expect(original).toHaveLength(6);
      const line = container.querySelector('.recharts-line-curve')?.getAttribute('d');
      expect(line).toBeTruthy();

      rerender(chart(1));
      const expected = original.map((rect, index) => {
        if (index !== 2 && index !== 3) {
          return rect;
        }
        return layout === 'horizontal'
          ? { ...rect, height: rect.height - 1 }
          : { ...rect, x: rect.x + 1, width: rect.width - 1 };
      });
      expect(getGeometry(container)).toEqual(expected);
      expect(container.querySelector('.recharts-line-curve')?.getAttribute('d')).toBe(line);
      expect(getAllBarPaths(container)[2].getAttribute('radius')).toBe('4');
    },
  );
  it('preserves the outer edge on a reversed numeric axis', () => {
    const { container, rerender } = rechartsTestRender(renderChart(0, 'vertical', true));
    const original = getGeometry(container);
    rerender(renderChart(4, 'vertical', true));
    const spaced = getGeometry(container);
    expect(spaced[2]).toEqual({ ...original[2], x: original[2].x - 4, width: original[2].width + 4 });
  });

  it('keeps very short segments visible', () => {
    const { container, rerender } = rechartsTestRender(renderChart(0));
    const original = getGeometry(container);
    rerender(renderChart(1000));
    const spaced = getGeometry(container);
    expect(spaced).toHaveLength(original.length);
    expect(spaced[2].height).toBeCloseTo(original[2].height / 2);
  });

  it.each(['horizontal', 'vertical'] as const)('adds a gap for tiny positive values in the %s layout', layout => {
    const chart = (gap: number) => (
      <BarChart width={300} height={300} data={[{ a: 1e-170, b: 1e-170 }]} layout={layout}>
        <XAxis type={layout === 'vertical' ? 'number' : 'category'} domain={[0, 2e-170]} hide />
        <YAxis type={layout === 'horizontal' ? 'number' : 'category'} domain={[0, 2e-170]} hide />
        <BarStack gap={gap}>
          <Bar dataKey="a" isAnimationActive={false} />
          <Bar dataKey="b" isAnimationActive={false} />
        </BarStack>
      </BarChart>
    );
    const { container, rerender } = rechartsTestRender(chart(0));
    const original = getGeometry(container);
    const dimension = layout === 'horizontal' ? 'height' : 'width';
    expect(original).toHaveLength(2);
    expect(original[1][dimension]).toBeGreaterThan(4);

    rerender(chart(4));
    const spaced = getGeometry(container);
    expect(spaced[0]).toEqual(original[0]);
    expect(spaced[1][dimension]).toBeCloseTo(original[1][dimension] - 4);
  });

  it.each(['horizontal', 'vertical'] as const)('preserves minPointSize in the %s layout', layout => {
    const chart = (gap: number) => (
      <BarChart width={300} height={300} data={[{ a: 80, b: 1, c: 5 }]} layout={layout}>
        <XAxis type={layout === 'vertical' ? 'number' : 'category'} domain={[0, 100]} hide />
        <YAxis type={layout === 'horizontal' ? 'number' : 'category'} domain={[0, 100]} hide />
        <BarStack gap={gap}>
          <Bar dataKey="a" isAnimationActive={false} />
          <Bar dataKey="b" minPointSize={10} isAnimationActive={false} />
          <Bar dataKey="c" minPointSize={10} isAnimationActive={false} />
        </BarStack>
      </BarChart>
    );
    const { container, rerender } = rechartsTestRender(chart(0));
    const original = getGeometry(container);
    const dimension = layout === 'horizontal' ? 'height' : 'width';
    expect(original[1][dimension]).toBeCloseTo(10);
    expect(original[2][dimension]).toBeGreaterThan(10);
    expect(original[2][dimension]).toBeLessThan(16);

    rerender(chart(6));
    const spaced = getGeometry(container);
    expect(spaced[0]).toEqual(original[0]);
    expect(spaced[1]).toEqual(original[1]);
    expect(spaced[2][dimension]).toBeCloseTo(10);
  });
  it('does not separate positive and negative stacks at zero', () => {
    const chart = (gap: number) => (
      <BarChart width={300} height={300} data={[{ a: -20, b: 30, c: -10 }]} stackOffset="sign">
        <BarStack gap={gap}>
          <Bar dataKey="a" isAnimationActive={false} />
          <Bar dataKey="b" isAnimationActive={false} />
          <Bar dataKey="c" isAnimationActive={false} />
        </BarStack>
      </BarChart>
    );
    const { container, rerender } = rechartsTestRender(chart(0));
    const original = getGeometry(container);
    rerender(chart(4));
    expect(getGeometry(container)).toEqual([
      original[0],
      original[1],
      { ...original[2], height: original[2].height + 4 },
    ]);
  });
});
