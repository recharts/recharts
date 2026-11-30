import React from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { describe, expect, it } from 'vitest';
import { Line, LineChart, Tooltip, XAxis, YAxis } from '../../../src';
import { useAppStateReader } from '../../../src/state/hooks';
import { RechartsRootState, createRechartsStore } from '../../../src/state/store';
import { ZoomAxis } from '../../../src/state/zoomSlice';
import { selectKeyboardShortcuts } from '../../../src/state/selectors/zoomSelectors';
import { RechartsReduxContext } from '../../../src/state/RechartsReduxContext';
import { useKeyboardGesture } from '../../../src/chart/zoom/keyboardGesture';
import { assertNotNull } from '../../helper/assertNotNull';
import { expectTooltipPayload } from '../../component/Tooltip/tooltipTestHelpers';

const data = [
  { name: 'A', value: 10 },
  { name: 'B', value: 20 },
  { name: 'C', value: 30 },
  { name: 'D', value: 40 },
];

function KeyboardGesture({
  axis,
  onState,
}: {
  axis: ZoomAxis;
  onState: (read: () => RechartsRootState | undefined) => void;
}): null {
  useKeyboardGesture({ axis, step: 2, panStep: 0.5 });
  onState(useAppStateReader());
  return null;
}

function renderChart({ axis = 'x', withGesture = true }: { axis?: ZoomAxis; withGesture?: boolean } = {}) {
  let readState: () => RechartsRootState | undefined = () => undefined;
  const chart = (showGesture: boolean, gestureAxis: ZoomAxis) => (
    <LineChart width={320} height={240} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Line dataKey="value" isAnimationActive={false} />
      {showGesture ? (
        <KeyboardGesture
          axis={gestureAxis}
          onState={read => {
            readState = read;
          }}
        />
      ) : null}
    </LineChart>
  );
  const renderResult = render(chart(withGesture, axis));
  const surface = renderResult.container.querySelector<SVGSVGElement>('svg.recharts-surface');
  assertNotNull(surface);
  return {
    ...renderResult,
    surface,
    zoom: () => readState()?.zoom,
    rerenderChart: (next: { axis?: ZoomAxis; withGesture?: boolean }) =>
      renderResult.rerender(chart(next.withGesture ?? true, next.axis ?? 'x')),
  };
}

describe('keyboard gesture in a chart', () => {
  it('pans on Shift + arrow without also moving the keyboard tooltip', () => {
    const { container, surface, zoom } = renderChart();
    act(() => surface.focus());
    expectTooltipPayload(container, 'A', ['value : 10']);

    fireEvent.keyDown(surface, { key: '+' });
    expect(zoom()?.x).toEqual({ startRatio: 0.25, endRatio: 0.75 });

    fireEvent.keyDown(surface, { key: 'ArrowRight', shiftKey: true });
    expect(zoom()?.x).toEqual({ startRatio: 0.5, endRatio: 1 });
    expectTooltipPayload(container, 'A', ['value : 10']);
  });

  it('leaves plain arrows to the accessibility layer', () => {
    const { container, surface, zoom } = renderChart();
    act(() => surface.focus());
    fireEvent.keyDown(surface, { key: '+' });

    fireEvent.keyDown(surface, { key: 'ArrowRight' });
    expect(zoom()?.x).toEqual({ startRatio: 0.25, endRatio: 0.75 });
    expectTooltipPayload(container, 'B', ['value : 20']);
  });

  describe('aria-keyshortcuts', () => {
    it('lists exactly the installed gesture shortcuts for axis x', () => {
      const { surface } = renderChart({ axis: 'x' });
      expect(surface.getAttribute('aria-keyshortcuts')).toBe('Plus = - _ 0 Shift+ArrowLeft Shift+ArrowRight');
    });

    it('lists all pan keys for axis xy', () => {
      const { surface } = renderChart({ axis: 'xy' });
      expect(surface.getAttribute('aria-keyshortcuts')).toBe(
        'Plus = - _ 0 Shift+ArrowLeft Shift+ArrowRight Shift+ArrowUp Shift+ArrowDown',
      );
    });

    it('omits the attribute when the gesture is not installed', () => {
      const { surface } = renderChart({ withGesture: false });
      expect(surface.getAttribute('aria-keyshortcuts')).toBeNull();
    });

    it('removes the attribute when the gesture unmounts', () => {
      const { container, rerenderChart } = renderChart({ axis: 'x' });
      const getSurface = () => container.querySelector('svg.recharts-surface');
      expect(getSurface()?.getAttribute('aria-keyshortcuts')).toBe('Plus = - _ 0 Shift+ArrowLeft Shift+ArrowRight');

      rerenderChart({ withGesture: false });
      expect(getSurface()?.getAttribute('aria-keyshortcuts')).toBeNull();
    });

    it('does not register shortcuts when there is no chart element to install on', () => {
      const store = createRechartsStore();
      function OrphanGesture(): null {
        useKeyboardGesture({ axis: 'x', step: 2, panStep: 0.5 });
        return null;
      }

      // The plain react-redux <Provider> uses the default ReactReduxContext, which Recharts
      // never reads: useAppDispatch would return a no-op and this assertion would pass even if
      // the hook registered shortcuts. Supply the RechartsReduxContext so the hook dispatches
      // into this store for real.
      render(
        // @ts-expect-error React-Redux types demand that the context internal value is not null, but we have that as default.
        <Provider context={RechartsReduxContext} store={store}>
          <OrphanGesture />
        </Provider>,
      );

      expect(selectKeyboardShortcuts(store.getState())).toBeNull();
    });
  });
});
