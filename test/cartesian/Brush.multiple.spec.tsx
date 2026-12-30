import React, { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { Bar, Brush, ComposedChart, Line, Scatter } from '../../src';
import { useAppSelector } from '../../src/state/hooks';
import { selectChartOffsetInternal } from '../../src/state/selectors/selectChartOffsetInternal';
import { assertNotNull } from '../helper/assertNotNull';

const data = [
  { name: 'a', small: 1, large: 100 },
  { name: 'b', small: 2, large: 200 },
  { name: 'c', small: 4, large: 400 },
];

const margin = { top: 0, right: 0, bottom: 0, left: 0 };

const chart = (children: ReactNode) => (
  <ComposedChart width={400} height={300} data={data} margin={margin}>
    {children}
  </ComposedChart>
);

function getBrush(container: Element, className: string): Element {
  const brush = container.querySelector(`.recharts-brush.${className}`);
  assertNotNull(brush);
  return brush;
}

function getAttributes(element: Element | null, names: ReadonlyArray<string>) {
  assertNotNull(element);
  return Object.fromEntries(names.map(name => [name, element.getAttribute(name)]));
}

const getBackground = (brush: Element) =>
  getAttributes(brush.querySelector(':scope > rect'), ['x', 'y', 'width', 'height']);

const getPreview = (brush: Element) =>
  getAttributes(brush.querySelector(':scope > svg'), ['x', 'y', 'width', 'height']);

const getLinePath = (brush: Element) => brush.querySelector('.recharts-line-curve')?.getAttribute('d');

describe('multiple Brushes in one chart', () => {
  it('should render each Brush at its own place and size', () => {
    const { container } = render(
      chart(
        <>
          <Brush className="first" x={10} y={20} width={300} height={30} />
          <Brush className="second" x={50} y={200} width={200} height={50} />
        </>,
      ),
    );

    expect(getBackground(getBrush(container, 'first'))).toEqual({ x: '10', y: '20', width: '300', height: '30' });
    expect(getBackground(getBrush(container, 'second'))).toEqual({ x: '50', y: '200', width: '200', height: '50' });
  });

  it('should give each preview the size, padding and data of its own Brush', () => {
    const first = (
      <Brush className="first" x={10} y={20} width={300} height={30} padding={{ top: 5, right: 5, bottom: 5, left: 5 }}>
        <Line dataKey="small" isAnimationActive={false} />
      </Brush>
    );
    const second = (
      <Brush className="second" x={50} y={200} width={200} height={50}>
        <Line dataKey="large" isAnimationActive={false} />
      </Brush>
    );
    const { container } = render(
      chart(
        <>
          {first}
          {second}
        </>,
      ),
    );

    const firstBrush = getBrush(container, 'first');
    const secondBrush = getBrush(container, 'second');
    expect(getPreview(firstBrush)).toEqual({ x: '10', y: '20', width: '300', height: '30' });
    expect(getPreview(secondBrush)).toEqual({ x: '50', y: '200', width: '200', height: '50' });
    // Both lines use the full height of their own preview: neither the size nor the domain leaks between them.
    expect(getLinePath(firstBrush)).toBe('M5,20L150,15L295,5');
    expect(getLinePath(secondBrush)).toBe('M1,37L100,25L199,1');
  });

  it('should draw every item inside of its own preview', () => {
    const { container } = render(
      chart(
        <>
          <Brush className="first" y={20} height={30}>
            <Bar dataKey="small" isAnimationActive={false} />
          </Brush>
          <Brush className="second" y={200} height={50}>
            <Bar dataKey="large" isAnimationActive={false} />
            <Scatter dataKey="small" isAnimationActive={false} />
          </Brush>
        </>,
      ),
    );

    const firstBrush = getBrush(container, 'first');
    const secondBrush = getBrush(container, 'second');
    expect(firstBrush.querySelectorAll('.recharts-bar-rectangle')).toHaveLength(3);
    expect(firstBrush.querySelectorAll('.recharts-scatter-symbol')).toHaveLength(0);
    expect(secondBrush.querySelectorAll('.recharts-bar-rectangle')).toHaveLength(3);
    expect(secondBrush.querySelectorAll('.recharts-scatter-symbol')).toHaveLength(3);
  });

  it('should leave the other Brush as it was when one is removed', () => {
    const twoBrushes = (showFirst: boolean, showSecond: boolean) =>
      chart(
        <>
          {showFirst && (
            <Brush className="first" key="first" y={20} height={30}>
              <Line dataKey="small" isAnimationActive={false} />
            </Brush>
          )}
          {showSecond && (
            <Brush className="second" key="second" y={200} height={50}>
              <Line dataKey="large" isAnimationActive={false} />
            </Brush>
          )}
        </>,
      );
    const { container, rerender } = render(twoBrushes(true, true));
    const describeBrush = (className: string) => {
      const brush = getBrush(container, className);
      return { background: getBackground(brush), preview: getPreview(brush), line: getLinePath(brush) };
    };
    const first = describeBrush('first');
    const second = describeBrush('second');
    expect(first.line).toEqual(expect.any(String));
    expect(second.line).toEqual(expect.any(String));

    rerender(twoBrushes(true, false));
    expect(container.querySelectorAll('.recharts-brush')).toHaveLength(1);
    expect(describeBrush('first')).toEqual(first);

    rerender(twoBrushes(true, true));
    rerender(twoBrushes(false, true));
    expect(container.querySelectorAll('.recharts-brush')).toHaveLength(1);
    expect(describeBrush('second')).toEqual(second);
  });

  it('should reserve space for every Brush', () => {
    let plotHeight: number | undefined;
    const PlotHeight = (): null => {
      plotHeight = useAppSelector(selectChartOffsetInternal)?.height;
      return null;
    };
    const withBrushes = (brushes: ReactNode) =>
      chart(
        <>
          <PlotHeight />
          {brushes}
        </>,
      );
    const { rerender } = render(withBrushes(null));
    expect(plotHeight).toBe(300);
    rerender(withBrushes(<Brush key="1" height={30} />));
    expect(plotHeight).toBe(270);
    rerender(withBrushes([<Brush key="1" height={30} />, <Brush key="2" height={50} />]));
    expect(plotHeight).toBe(220);
    rerender(withBrushes(<Brush key="2" height={50} />));
    expect(plotHeight).toBe(250);
  });
});
