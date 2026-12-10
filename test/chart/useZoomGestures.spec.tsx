import * as React from 'react';
import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import {
  zoomBindingsX,
  zoomBindingsY,
  Line,
  LineChart,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  ZoomAndPan,
  useZoomGestures,
} from '../../src';
import { defaultZoomWheelBindings } from '../../src/chart/zoom/wheelGesture';
import { defaultZoomPointerBindings } from '../../src/chart/zoom/pointerGesture';
import { defaultZoomKeyboardBindings } from '../../src/chart/zoom/keyboardGesture';
import { defaultZoomTouchBindings } from '../../src/chart/zoom/touchGesture';
import type { ZoomAndPanProps, ZoomGestureSettings } from '../../src';

const data = Array.from({ length: 20 }, (_, i) => ({ name: `#${i}`, uv: 1000 + i * 50 }));

let gestures: ZoomGestureSettings | undefined;

function Capture() {
  gestures = useZoomGestures();
  return null;
}

function chart(zoom: ZoomAndPanProps | null) {
  return (
    <LineChart width={400} height={300} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Line dataKey="uv" isAnimationActive={false} />
      {zoom != null && <ZoomAndPan {...zoom} />}
      <Capture />
    </LineChart>
  );
}

const noGestures: ZoomGestureSettings = { wheel: null, pointer: null, keyboard: null, touch: null };

describe('useZoomGestures', () => {
  it('returns undefined outside a chart', () => {
    render(<Capture />);
    expect(gestures).toBeUndefined();
  });

  it('reports no gestures on a chart without ZoomAndPan', () => {
    render(chart(null));
    expect(gestures).toEqual(noGestures);
  });

  it('reports every installed gesture with its settings and the bindings in effect', () => {
    const wheel = { ...defaultZoomWheelBindings, zoom: [{ modifiers: ['Alt'] }] } as const;
    render(chart({ wheel, zoomFactor: 2, axisInteractions: false, maxZoom: 10 }));

    expect(gestures).toEqual({
      wheel: { maxZoom: 10, regions: ['plot'], zoomFactor: 2, panStep: 0.0015, bindings: wheel },
      pointer: { maxZoom: 10, regions: ['plot'], zoomFactor: 2, bindings: defaultZoomPointerBindings },
      keyboard: {
        maxZoom: 10,
        zoomFactor: 2,
        panStep: 0.1,
        bindings: defaultZoomKeyboardBindings,
        ariaKeyShortcuts: 'Plus = - _ 0 Shift+ArrowLeft Shift+ArrowRight Shift+ArrowUp Shift+ArrowDown',
      },
      touch: {
        maxZoom: 10,
        regions: ['plot'],
        pinchThreshold: 12,
        zoomFactor: 2,
        bindings: defaultZoomTouchBindings,
      },
    });
  });

  it('follows gestures being switched off and ZoomAndPan unmounting', () => {
    const { rerender } = render(chart({}));
    expect(gestures?.touch).not.toBeNull();

    rerender(chart({ touch: false, keyboard: false }));
    expect(gestures?.touch).toBeNull();
    expect(gestures?.keyboard).toBeNull();
    expect(gestures?.wheel).not.toBeNull();

    rerender(chart(null));
    expect(gestures).toEqual(noGestures);
  });

  it('reports the bindings of each gesture, with their axes, from different ZoomAndPan', () => {
    render(
      <LineChart width={400} height={300} data={data}>
        <Line dataKey="uv" isAnimationActive={false} />
        <ZoomAndPan {...zoomBindingsX} keyboard={false} />
        <ZoomAndPan {...zoomBindingsY} wheel={false} pointer={false} touch={false} />
        <Capture />
      </LineChart>,
    );
    expect(gestures?.wheel?.bindings).toBe(zoomBindingsX.wheel);
    expect(gestures?.keyboard?.bindings).toBe(zoomBindingsY.keyboard);
    expect(gestures?.keyboard?.ariaKeyShortcuts).toBe('Plus = - _ 0 Shift+ArrowUp Shift+ArrowDown');
  });

  it('settles when the component that reads it also renders ZoomAndPan with new binding objects', () => {
    let renders = 0;
    function ZoomWithGestureList() {
      renders += 1;
      gestures = useZoomGestures();
      // A new bindings object on every render, as inline props are.
      return <ZoomAndPan wheel={{ ...defaultZoomWheelBindings, zoom: [{ modifiers: ['Alt'] }] }} />;
    }
    render(
      <LineChart width={400} height={300} data={data}>
        <Line dataKey="uv" isAnimationActive={false} />
        <ZoomWithGestureList />
      </LineChart>,
    );

    expect(gestures?.wheel?.bindings).toEqual({ ...defaultZoomWheelBindings, zoom: [{ modifiers: ['Alt'] }] });
    expect(renders).toBeLessThan(10);
  });

  it('reports no gestures on a chart that cannot be zoomed', () => {
    render(
      <PieChart width={400} height={300}>
        <Pie data={data} dataKey="uv" isAnimationActive={false} />
        <ZoomAndPan />
        <Capture />
      </PieChart>,
    );
    expect(gestures).toEqual(noGestures);
  });
});
