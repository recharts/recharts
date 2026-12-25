import React, { ReactNode } from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  defaultZoomKeyboardBindings,
  defaultZoomPointerBindings,
  defaultZoomTouchBindings,
  defaultZoomWheelBindings,
  Line,
  LineChart,
  Pie,
  PieChart,
  zoomBindingsX,
  ZoomAndPan,
  ZoomKeyboard,
  ZoomPointer,
  ZoomTouch,
  ZoomWheel,
} from '../../../src';
import { useAppStateReader } from '../../../src/state/hooks';
import { RechartsRootState } from '../../../src/state/store';
import { selectZoomGestureSettings } from '../../../src/chart/zoom/zoomGestureSelectors';
import { assertNotNull } from '../../helper/assertNotNull';

const data = Array.from({ length: 10 }, (_, i) => ({ name: `#${i}`, value: i * 10 }));

function StateReader({ onState }: { onState: (read: () => RechartsRootState | undefined) => void }): null {
  onState(useAppStateReader());
  return null;
}

function renderChart(children: ReactNode) {
  let readState: () => RechartsRootState | undefined = () => undefined;
  const { container } = render(
    <LineChart width={400} height={300} data={data}>
      <Line dataKey="value" isAnimationActive={false} />
      {children}
      <StateReader
        onState={read => {
          readState = read;
        }}
      />
    </LineChart>,
  );
  const wrapper = container.querySelector<HTMLElement>('.recharts-wrapper');
  const surface = container.querySelector<SVGSVGElement>('svg.recharts-surface');
  assertNotNull(wrapper);
  assertNotNull(surface);
  const state = () => readState();
  const gestures = () => {
    const current = state();
    return current == null ? undefined : selectZoomGestureSettings(current);
  };
  return { container, wrapper, surface, state, gestures };
}

describe('zoom gesture components', () => {
  it('ZoomWheel installs only the wheel gesture, with the defaults of ZoomAndPan', () => {
    const { wrapper, state, gestures } = renderChart(<ZoomWheel />);

    expect(gestures()).toEqual({
      wheel: {
        maxZoom: 25,
        regions: ['plot', 'xAxis', 'yAxis'],
        zoomFactor: 1.15,
        panStep: 0.0015,
        bindings: defaultZoomWheelBindings,
      },
      pointer: null,
      keyboard: null,
      touch: null,
    });

    fireEvent.wheel(wrapper, { deltaY: -100, clientX: 230, clientY: 135, ctrlKey: true });
    expect(state()?.zoom.viewport.x).not.toEqual({ start: 0, end: 1 });
  });

  it('ZoomPointer installs only the pointer gesture', () => {
    const { gestures } = renderChart(<ZoomPointer axisInteractions={false} zoomFactor={2} />);

    expect(gestures()).toEqual({
      wheel: null,
      pointer: { maxZoom: 25, regions: ['plot'], zoomFactor: 2, bindings: defaultZoomPointerBindings },
      keyboard: null,
      touch: null,
    });
  });

  it('ZoomKeyboard installs only the keyboard gesture, and zooms on +', () => {
    const { surface, state, gestures } = renderChart(<ZoomKeyboard maxZoom={4} panStep={0.2} />);

    expect(gestures()).toEqual({
      wheel: null,
      pointer: null,
      keyboard: expect.objectContaining({
        maxZoom: 4,
        zoomFactor: 1.15,
        panStep: 0.2,
        bindings: defaultZoomKeyboardBindings,
      }),
      touch: null,
    });

    act(() => surface.focus());
    fireEvent.keyDown(surface, { key: '+' });
    expect(state()?.zoom.viewport.x).not.toEqual({ start: 0, end: 1 });
  });

  it('ZoomTouch installs only the touch gesture', () => {
    const { gestures } = renderChart(<ZoomTouch pinchThreshold={20} />);

    expect(gestures()).toEqual({
      wheel: null,
      pointer: null,
      keyboard: null,
      touch: {
        maxZoom: 25,
        regions: ['plot', 'xAxis', 'yAxis'],
        pinchThreshold: 20,
        zoomFactor: 1.15,
        bindings: defaultZoomTouchBindings,
      },
    });
  });

  it('together register the same settings as ZoomAndPan', () => {
    const fromZoomAndPan = renderChart(<ZoomAndPan {...zoomBindingsX} maxZoom={8} />).gestures();
    const fromComponents = renderChart(
      <>
        <ZoomWheel bindings={zoomBindingsX.wheel} maxZoom={8} />
        <ZoomPointer bindings={zoomBindingsX.pointer} maxZoom={8} />
        <ZoomKeyboard bindings={zoomBindingsX.keyboard} maxZoom={8} />
        <ZoomTouch bindings={zoomBindingsX.touch} maxZoom={8} />
      </>,
    ).gestures();

    expect(fromComponents).toEqual(fromZoomAndPan);
  });

  it('do nothing on a chart that cannot zoom', () => {
    let readState: () => RechartsRootState | undefined = () => undefined;
    render(
      <PieChart width={400} height={400}>
        <Pie data={data} dataKey="value" isAnimationActive={false} />
        <ZoomWheel />
        <ZoomPointer />
        <ZoomKeyboard />
        <ZoomTouch />
        <StateReader
          onState={read => {
            readState = read;
          }}
        />
      </PieChart>,
    );
    const state = readState();
    assertNotNull(state);

    expect(selectZoomGestureSettings(state)).toEqual({ wheel: null, pointer: null, keyboard: null, touch: null });
  });
});
