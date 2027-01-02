import React, { ReactNode } from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  Brush,
  Line,
  LineChart,
  useYAxisDomain,
  useZoom,
  XAxis,
  YAxis,
  ZoomAndPan,
  ZoomAnnouncements,
  ZoomKeyboard,
  ZoomPointer,
  ZoomTouch,
  ZoomWheel,
} from '../../../src';
import type { UseZoomResult, ZoomViewport } from '../../../src';
import { assertNotNull } from '../../helper/assertNotNull';

/*
 * `ZoomAndPan` is only a shortcut for the components that it renders. Every test here runs the same steps
 * with both, and expects the same result.
 */

const data = Array.from({ length: 50 }, (_, i) => ({ name: `#${i}`, value: i }));

type SharedProps = { maxZoom?: number; xAxisId?: string };

const announce = ({ x }: Required<ZoomViewport>) => `${x.start.toFixed(2)} to ${x.end.toFixed(2)}`;

const setups: ReadonlyArray<[name: string, renderZoom: (props?: SharedProps) => ReactNode]> = [
  ['ZoomAndPan', props => <ZoomAndPan {...props} announce={announce} />],
  [
    'separate components',
    props => (
      <>
        <ZoomWheel {...props} />
        <ZoomPointer {...props} />
        <ZoomKeyboard {...props} />
        <ZoomTouch {...props} />
        <ZoomAnnouncements announce={announce} />
      </>
    ),
  ],
];

const gestures: ReadonlyArray<[name: string, gesture: ReactNode]> = [
  ['ZoomWheel', <ZoomWheel key="wheel" maxZoom={4} />],
  ['ZoomPointer', <ZoomPointer key="pointer" maxZoom={4} />],
  ['ZoomKeyboard', <ZoomKeyboard key="keyboard" maxZoom={4} />],
  ['ZoomTouch', <ZoomTouch key="touch" maxZoom={4} />],
];

function renderChart(children: ReactNode) {
  let zoom: UseZoomResult | undefined, yDomain: ReturnType<typeof useYAxisDomain>;
  function Probe(): null {
    zoom = useZoom();
    yDomain = useYAxisDomain();
    return null;
  }
  const { container } = render(
    <LineChart width={400} height={300} data={data}>
      <XAxis dataKey="name" />
      <XAxis xAxisId="reversed" dataKey="name" reversed orientation="top" />
      <YAxis />
      <Line dataKey="value" isAnimationActive={false} />
      <Line xAxisId="reversed" dataKey="value" isAnimationActive={false} />
      {children}
      <Probe />
    </LineChart>,
  );
  const readZoom = () => {
    assertNotNull(zoom);
    return zoom;
  };
  return {
    container,
    viewport: () => readZoom().viewport,
    yDomain: () => yDomain,
    zoomTo: (start: number, end: number) => act(() => readZoom().setViewport({ x: { start, end } })),
    /** Moves the right traveller of the Brush to the left until it stops. */
    narrowBrush: () => {
      const traveller = container.querySelectorAll('.recharts-brush-traveller')[1];
      assertNotNull(traveller);
      data.forEach(() => fireEvent.keyDown(traveller, { key: 'ArrowLeft' }));
    },
  };
}

describe.each(setups)('zoom with %s', (_name, renderZoom) => {
  it('keeps the value axis at the domain of all the data next to a Brush', () => {
    const { zoomTo, yDomain } = renderChart(
      <>
        {renderZoom()}
        <Brush />
      </>,
    );
    zoomTo(0.2, 0.6);
    expect(yDomain()).toEqual([0, 49]);
  });

  it.each(['before', 'after'])('limits a Brush to maxZoom, when rendered %s it', order => {
    const { narrowBrush, viewport } = renderChart(
      <>
        {order === 'before' && renderZoom({ maxZoom: 4 })}
        <Brush />
        {order === 'after' && renderZoom({ maxZoom: 4 })}
      </>,
    );
    narrowBrush();
    expect(viewport().x.end - viewport().x.start).toBeCloseTo(0.25);
  });

  it.each(['zoom first', 'brush first'])('makes a Brush follow a named axis, when rendered %s it', order => {
    let zoom: UseZoomResult | undefined;
    function Probe(): null {
      zoom = useZoom();
      return null;
    }
    render(
      <LineChart width={400} height={300} data={[0, 1, 2, 3, 100].map(x => ({ x, uv: x }))}>
        <XAxis dataKey="uv" />
        <XAxis xAxisId="value" dataKey="x" type="number" domain={[0, 100]} />
        <Line dataKey="uv" isAnimationActive={false} />
        <Line xAxisId="value" dataKey="uv" isAnimationActive={false} />
        {order === 'zoom first' && renderZoom({ xAxisId: 'value' })}
        <Brush startIndex={3} />
        {order === 'brush first' && renderZoom({ xAxisId: 'value' })}
        <Probe />
      </LineChart>,
    );
    assertNotNull(zoom);
    expect(zoom.viewport.x.start).toBeCloseTo(0.03);
  });

  it('makes a Brush follow the direction of xAxisId', () => {
    const { container, viewport } = renderChart(
      <>
        {renderZoom({ xAxisId: 'reversed' })}
        <Brush />
      </>,
    );
    const rightTraveller = container.querySelectorAll('.recharts-brush-traveller')[1];
    assertNotNull(rightTraveller);
    fireEvent.keyDown(rightTraveller, { key: 'ArrowLeft' });
    expect(viewport().x.start).toBeGreaterThan(0);
    expect(viewport().x.end).toBe(1);
  });

  it('zooms the same with the wheel', () => {
    const { container, viewport } = renderChart(renderZoom());
    const wrapper = container.querySelector('.recharts-wrapper');
    assertNotNull(wrapper);
    fireEvent.wheel(wrapper, { deltaY: -100, clientX: 200, clientY: 150, ctrlKey: true });
    expect(viewport().x.end - viewport().x.start).toBeCloseTo(1 / 1.15);
  });

  describe('announcements', () => {
    beforeEach(() => {
      vi.useFakeTimers();
      return () => {
        vi.useRealTimers();
      };
    });

    it('announces the viewport', () => {
      const { container, zoomTo } = renderChart(renderZoom());
      zoomTo(0.2, 0.6);
      act(() => {
        vi.advanceTimersByTime(500);
      });
      expect(container.querySelectorAll('[aria-live="polite"]')).toHaveLength(1);
      expect(container.querySelector('[aria-live="polite"]')).toHaveTextContent('0.20 to 0.60');
    });
  });
});

describe('one zoom gesture next to a Brush', () => {
  it.each(gestures)('%s keeps the value axis and limits the Brush', (_name, gesture) => {
    const { zoomTo, yDomain, narrowBrush, viewport } = renderChart(
      <>
        {gesture}
        <Brush />
      </>,
    );
    zoomTo(0.2, 0.6);
    expect(yDomain()).toEqual([0, 49]);
    narrowBrush();
    expect(viewport().x.end - viewport().x.start).toBeCloseTo(0.25);
  });

  it.each(['wheel first', 'keyboard first'] as const)(
    'follows the default axis when separate gestures name different axes, with the %s',
    order => {
      let zoom: UseZoomResult | undefined;
      function Probe(): null {
        zoom = useZoom();
        return null;
      }
      render(
        <LineChart width={400} height={300} data={[0, 1, 2, 3, 100].map(x => ({ x, uv: x }))}>
          <XAxis dataKey="uv" />
          <XAxis xAxisId="value" dataKey="x" type="number" domain={[0, 100]} />
          <Line dataKey="uv" isAnimationActive={false} />
          <Line xAxisId="value" dataKey="uv" isAnimationActive={false} />
          {order === 'wheel first' ? (
            <>
              <ZoomWheel />
              <ZoomKeyboard xAxisId="value" />
            </>
          ) : (
            <>
              <ZoomKeyboard xAxisId="value" />
              <ZoomWheel />
            </>
          )}
          <Brush startIndex={3} />
          <Probe />
        </LineChart>,
      );
      assertNotNull(zoom);
      expect(zoom.viewport.x.start).toBeCloseTo(0.75);
    },
  );

  it('ZoomAnnouncements alone, or ZoomAndPan without gestures, leaves the Brush as it is', () => {
    const domains = [
      null,
      <ZoomAnnouncements key="announcements" announce={announce} />,
      <ZoomAndPan key="zoom" wheel={false} pointer={false} keyboard={false} touch={false} />,
    ].map(zoom => {
      const { zoomTo, yDomain } = renderChart(
        <>
          {zoom}
          <Brush />
        </>,
      );
      zoomTo(0.2, 0.6);
      return yDomain();
    });
    expect(domains).toEqual([
      [0, 29],
      [0, 29],
      [0, 29],
    ]);
  });
});
