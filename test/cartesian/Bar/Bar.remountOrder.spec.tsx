import React, { useState } from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent } from '@testing-library/react';
import { renderWithStrictMode } from '../../helper/renderWithStrictMode';
import { Bar, BarChart, BarStack, XAxis, YAxis, ZIndexLayer } from '../../../src';

const data = [
  { name: 'x', a: 1, b: 2, c: 3 },
  { name: 'y', a: 2, b: 3, c: 1 },
];

function getBarRectsByFill(
  container: HTMLElement,
  fill: string,
): Array<{ x: number; y: number; width: number; height: number }> {
  const paths = Array.from(container.querySelectorAll(`path.recharts-rectangle[fill="${fill}"]`));
  return paths.map(el => ({
    x: Number(el.getAttribute('x')),
    y: Number(el.getAttribute('y')),
    width: Number(el.getAttribute('width')),
    height: Number(el.getAttribute('height')),
  }));
}

describe('Bar conditional unmount and remount order (#8830)', () => {
  it('keeps original group order when the first Bar is removed and rendered again', () => {
    function GroupedChart() {
      const [showA, setShowA] = useState(true);
      return (
        <>
          <button type="button" onClick={() => setShowA(v => !v)}>
            Toggle a
          </button>
          <BarChart width={400} height={200} data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            {showA && <Bar dataKey="a" fill="red" isAnimationActive={false} />}
            <Bar dataKey="b" fill="green" isAnimationActive={false} />
            <Bar dataKey="c" fill="blue" isAnimationActive={false} />
          </BarChart>
        </>
      );
    }

    const { container, getByRole } = renderWithStrictMode(<GroupedChart />);
    const button = getByRole('button', { name: 'Toggle a' });

    const initialRed = getBarRectsByFill(container, 'red');
    const initialGreen = getBarRectsByFill(container, 'green');
    const initialBlue = getBarRectsByFill(container, 'blue');
    expect(initialRed).toHaveLength(2);
    expect(initialRed[0].x).toBeLessThan(initialGreen[0].x);
    expect(initialGreen[0].x).toBeLessThan(initialBlue[0].x);

    // Unmount Bar a
    fireEvent.click(button);
    expect(getBarRectsByFill(container, 'red')).toHaveLength(0);
    expect(getBarRectsByFill(container, 'green')).toHaveLength(2);
    expect(getBarRectsByFill(container, 'blue')).toHaveLength(2);

    // Remount Bar a
    fireEvent.click(button);
    const remountedRed = getBarRectsByFill(container, 'red');
    const remountedGreen = getBarRectsByFill(container, 'green');
    const remountedBlue = getBarRectsByFill(container, 'blue');

    expect(remountedRed).toHaveLength(2);
    expect(remountedRed[0].x).toBeLessThan(remountedGreen[0].x);
    expect(remountedGreen[0].x).toBeLessThan(remountedBlue[0].x);
    expect(remountedRed[0].x).toBeCloseTo(initialRed[0].x, 4);
    expect(remountedGreen[0].x).toBeCloseTo(initialGreen[0].x, 4);
    expect(remountedBlue[0].x).toBeCloseTo(initialBlue[0].x, 4);
  });

  it('keeps original group order when a middle Bar is removed and rendered again', () => {
    function MiddleBarChart() {
      const [showB, setShowB] = useState(true);
      return (
        <>
          <button type="button" onClick={() => setShowB(v => !v)}>
            Toggle b
          </button>
          <BarChart width={400} height={200} data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Bar dataKey="a" fill="red" isAnimationActive={false} />
            {showB && <Bar dataKey="b" fill="green" isAnimationActive={false} />}
            <Bar dataKey="c" fill="blue" isAnimationActive={false} />
          </BarChart>
        </>
      );
    }

    const { container, getByRole } = renderWithStrictMode(<MiddleBarChart />);
    const button = getByRole('button', { name: 'Toggle b' });

    const initialRed = getBarRectsByFill(container, 'red');
    const initialGreen = getBarRectsByFill(container, 'green');
    const initialBlue = getBarRectsByFill(container, 'blue');

    fireEvent.click(button);
    expect(getBarRectsByFill(container, 'green')).toHaveLength(0);

    fireEvent.click(button);
    const remountedRed = getBarRectsByFill(container, 'red');
    const remountedGreen = getBarRectsByFill(container, 'green');
    const remountedBlue = getBarRectsByFill(container, 'blue');

    expect(remountedRed[0].x).toBeLessThan(remountedGreen[0].x);
    expect(remountedGreen[0].x).toBeLessThan(remountedBlue[0].x);
    expect(remountedRed[0].x).toBeCloseTo(initialRed[0].x, 4);
    expect(remountedGreen[0].x).toBeCloseTo(initialGreen[0].x, 4);
    expect(remountedBlue[0].x).toBeCloseTo(initialBlue[0].x, 4);
  });

  it('places a Bar mounted after initial render in its JSX order', () => {
    function InitiallyHiddenBarChart() {
      const [showA, setShowA] = useState(false);
      return (
        <>
          <button type="button" onClick={() => setShowA(true)}>
            Show a
          </button>
          <BarChart width={400} height={200} data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            {showA && <Bar dataKey="a" fill="red" isAnimationActive={false} />}
            <Bar dataKey="b" fill="green" isAnimationActive={false} />
            <Bar dataKey="c" fill="blue" isAnimationActive={false} />
          </BarChart>
        </>
      );
    }

    const { container, getByRole } = renderWithStrictMode(<InitiallyHiddenBarChart />);
    expect(getBarRectsByFill(container, 'red')).toHaveLength(0);

    fireEvent.click(getByRole('button', { name: 'Show a' }));
    const red = getBarRectsByFill(container, 'red');
    const green = getBarRectsByFill(container, 'green');
    const blue = getBarRectsByFill(container, 'blue');

    expect(red).toHaveLength(2);
    expect(red[0].x).toBeLessThan(green[0].x);
    expect(green[0].x).toBeLessThan(blue[0].x);
  });

  it('keeps original stack order when a stacked Bar (stackId) is removed and rendered again', () => {
    function StackedChart() {
      const [showA, setShowA] = useState(true);
      return (
        <>
          <button type="button" onClick={() => setShowA(v => !v)}>
            Toggle a
          </button>
          <BarChart width={400} height={200} data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            {showA && <Bar dataKey="a" stackId="s" fill="red" isAnimationActive={false} />}
            <Bar dataKey="b" stackId="s" fill="green" isAnimationActive={false} />
            <Bar dataKey="c" stackId="s" fill="blue" isAnimationActive={false} />
          </BarChart>
        </>
      );
    }

    const { container, getByRole } = renderWithStrictMode(<StackedChart />);
    const button = getByRole('button', { name: 'Toggle a' });

    // In SVG y increases downward: bottom bar (red) has largest y, top bar (blue) has smallest y
    const initialRed = getBarRectsByFill(container, 'red');
    const initialGreen = getBarRectsByFill(container, 'green');
    const initialBlue = getBarRectsByFill(container, 'blue');
    expect(initialRed[0].y).toBeGreaterThan(initialGreen[0].y);
    expect(initialGreen[0].y).toBeGreaterThan(initialBlue[0].y);

    fireEvent.click(button);
    expect(getBarRectsByFill(container, 'red')).toHaveLength(0);

    fireEvent.click(button);
    const remountedRed = getBarRectsByFill(container, 'red');
    const remountedGreen = getBarRectsByFill(container, 'green');
    const remountedBlue = getBarRectsByFill(container, 'blue');

    expect(remountedRed[0].y).toBeGreaterThan(remountedGreen[0].y);
    expect(remountedGreen[0].y).toBeGreaterThan(remountedBlue[0].y);
    expect(remountedRed[0].y).toBeCloseTo(initialRed[0].y, 4);
    expect(remountedGreen[0].y).toBeCloseTo(initialGreen[0].y, 4);
    expect(remountedBlue[0].y).toBeCloseTo(initialBlue[0].y, 4);
  });

  it('keeps original stack order inside BarStack when a Bar is removed and rendered again', () => {
    function BarStackChart() {
      const [showA, setShowA] = useState(true);
      return (
        <>
          <button type="button" onClick={() => setShowA(v => !v)}>
            Toggle a
          </button>
          <BarChart width={400} height={200} data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <BarStack stackId="s">
              {showA && <Bar dataKey="a" fill="red" isAnimationActive={false} />}
              <Bar dataKey="b" fill="green" isAnimationActive={false} />
              <Bar dataKey="c" fill="blue" isAnimationActive={false} />
            </BarStack>
          </BarChart>
        </>
      );
    }

    const { container, getByRole } = renderWithStrictMode(<BarStackChart />);
    const button = getByRole('button', { name: 'Toggle a' });

    const initialRed = getBarRectsByFill(container, 'red');
    const initialGreen = getBarRectsByFill(container, 'green');
    const initialBlue = getBarRectsByFill(container, 'blue');

    fireEvent.click(button);
    fireEvent.click(button);

    const remountedRed = getBarRectsByFill(container, 'red');
    const remountedGreen = getBarRectsByFill(container, 'green');
    const remountedBlue = getBarRectsByFill(container, 'blue');

    expect(remountedRed[0].y).toBeGreaterThan(remountedGreen[0].y);
    expect(remountedGreen[0].y).toBeGreaterThan(remountedBlue[0].y);
    expect(remountedRed[0].y).toBeCloseTo(initialRed[0].y, 4);
    expect(remountedGreen[0].y).toBeCloseTo(initialGreen[0].y, 4);
    expect(remountedBlue[0].y).toBeCloseTo(initialBlue[0].y, 4);
  });

  it('keeps original group order in vertical layout when a Bar is removed and rendered again', () => {
    function VerticalGroupedChart() {
      const [showA, setShowA] = useState(true);
      return (
        <>
          <button type="button" onClick={() => setShowA(v => !v)}>
            Toggle a
          </button>
          <BarChart width={400} height={200} layout="vertical" data={data}>
            <XAxis type="number" />
            <YAxis type="category" dataKey="name" />
            {showA && <Bar dataKey="a" fill="red" isAnimationActive={false} />}
            <Bar dataKey="b" fill="green" isAnimationActive={false} />
            <Bar dataKey="c" fill="blue" isAnimationActive={false} />
          </BarChart>
        </>
      );
    }

    const { container, getByRole } = renderWithStrictMode(<VerticalGroupedChart />);
    const button = getByRole('button', { name: 'Toggle a' });

    const initialRed = getBarRectsByFill(container, 'red');
    const initialGreen = getBarRectsByFill(container, 'green');
    const initialBlue = getBarRectsByFill(container, 'blue');
    expect(initialRed[0].y).toBeLessThan(initialGreen[0].y);
    expect(initialGreen[0].y).toBeLessThan(initialBlue[0].y);

    fireEvent.click(button);
    fireEvent.click(button);

    const remountedRed = getBarRectsByFill(container, 'red');
    const remountedGreen = getBarRectsByFill(container, 'green');
    const remountedBlue = getBarRectsByFill(container, 'blue');

    expect(remountedRed[0].y).toBeLessThan(remountedGreen[0].y);
    expect(remountedGreen[0].y).toBeLessThan(remountedBlue[0].y);
    expect(remountedRed[0].y).toBeCloseTo(initialRed[0].y, 4);
    expect(remountedGreen[0].y).toBeCloseTo(initialGreen[0].y, 4);
    expect(remountedBlue[0].y).toBeCloseTo(initialBlue[0].y, 4);
  });

  it('keeps a Bar in a ZIndexLayer before a later Bar that is removed and rendered again', () => {
    function ZIndexChart() {
      const [showB, setShowB] = useState(true);
      return (
        <>
          <button type="button" onClick={() => setShowB(v => !v)}>
            Toggle b
          </button>
          <BarChart width={400} height={200} data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <ZIndexLayer zIndex={100}>
              <Bar dataKey="a" fill="red" isAnimationActive={false} />
            </ZIndexLayer>
            {showB && <Bar dataKey="b" fill="green" isAnimationActive={false} />}
          </BarChart>
        </>
      );
    }

    const { container, getByRole } = renderWithStrictMode(<ZIndexChart />);
    const button = getByRole('button', { name: 'Toggle b' });
    fireEvent.click(button);
    expect(getBarRectsByFill(container, 'green')).toHaveLength(0);
    fireEvent.click(button);

    const red = getBarRectsByFill(container, 'red');
    const green = getBarRectsByFill(container, 'green');
    expect(red).toHaveLength(2);
    expect(green).toHaveLength(2);
    expect(red[0].x).toBeLessThan(green[0].x);
  });
});
