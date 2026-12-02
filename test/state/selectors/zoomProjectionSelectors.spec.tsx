import React, { ReactNode, useState } from 'react';
import { act } from '@testing-library/react';
import { setGlobalDevModeChecks } from 'reselect';
import { describe, expect, it, vi } from 'vitest';
import { Line, LineChart } from '../../../src';
import { selectZoomProjection } from '../../../src/state/selectors/zoomProjectionSelectors';
import { useAppDispatch } from '../../../src/state/hooks';
import { setZoom, ZoomState } from '../../../src/state/zoomSlice';
import { IDENTITY_PROJECTION } from '../../../src/util/zoom/projection';
import { FULL_VIEWPORT } from '../../../src/util/zoom/viewport';
import { RechartsRootState } from '../../../src/state/store';
import { PageData } from '../../_data';
import { createSelectorTestCase } from '../../helper/createSelectorTestCase';
import { assertNotNull } from '../../helper/assertNotNull';

let dispatchZoom: (zoom: ZoomState) => void = () => {};

function ZoomDispatcher(): null {
  const dispatch = useAppDispatch();
  dispatchZoom = next => dispatch(setZoom(next));
  return null;
}

function applyZoom(state: ZoomState): void {
  act(() => {
    dispatchZoom(state);
    vi.runOnlyPendingTimers();
  });
}

// A 100x100 chart without visible axes: the plot spans 5 to 95 on both dimensions.
function TestCase({ children }: { children: ReactNode }) {
  const [secondSeries, setSecondSeries] = useState(false);
  return (
    <div>
      <button type="button" onClick={() => setSecondSeries(true)}>
        Add a series
      </button>
      <LineChart data={PageData} width={100} height={100}>
        <Line dataKey="uv" isAnimationActive={false} />
        {secondSeries && <Line dataKey="amt" isAnimationActive={false} />}
        <ZoomDispatcher />
        {children}
      </LineChart>
    </div>
  );
}

const renderTestCase = createSelectorTestCase(TestCase);

const mainChart = (state: RechartsRootState) => selectZoomProjection(state, 0, 0, false);
const panorama = (state: RechartsRootState) => selectZoomProjection(state, 0, 0, true);

describe('selectZoomProjection', () => {
  it('is the identity when the chart is not zoomed', () => {
    const { spy } = renderTestCase(mainChart);
    expect(spy).toHaveBeenLastCalledWith(IDENTITY_PROJECTION);
  });

  it('maps un-zoomed to zoomed positions on each dimension', () => {
    const { spy } = renderTestCase(mainChart);

    applyZoom({ x: { startRatio: 0.25, endRatio: 0.75 }, y: FULL_VIEWPORT });
    expect(spy).toHaveBeenLastCalledWith({ x: { scale: 2, offset: -50 }, y: { scale: 1, offset: 0 } });

    applyZoom({ x: FULL_VIEWPORT, y: FULL_VIEWPORT });
    expect(spy).toHaveBeenLastCalledWith(IDENTITY_PROJECTION);
  });

  it('passes Reselect development checks when an axis is zoomed', () => {
    // Exercise the check even if an earlier chart was first drawn without zoom.
    setGlobalDevModeChecks({ inputStabilityCheck: 'always' });
    try {
      const { spy } = renderTestCase(mainChart);
      applyZoom({ x: { startRatio: 0.25, endRatio: 0.75 }, y: FULL_VIEWPORT });
      expect(spy.mock.lastCall?.[0].x.scale).toBe(2);
    } finally {
      setGlobalDevModeChecks({ inputStabilityCheck: 'once' });
    }
  });

  it('is the identity on the Brush panorama, which never zooms', () => {
    const { spy } = renderTestCase(panorama);
    applyZoom({ x: { startRatio: 0.25, endRatio: 0.75 }, y: FULL_VIEWPORT });
    expect(spy).toHaveBeenLastCalledWith(IDENTITY_PROJECTION);
  });

  it('returns the same object until the zoom changes, so animated series are not disturbed', () => {
    const { spy, container } = renderTestCase(state => state);
    applyZoom({ x: { startRatio: 0.25, endRatio: 0.75 }, y: FULL_VIEWPORT });
    const zoomedState = spy.mock.lastCall?.[0];
    assertNotNull(zoomedState);

    // a second series changes the chart state, but neither the axis ranges nor the zoom
    act(() => {
      container.querySelector('button')?.click();
      vi.runOnlyPendingTimers();
    });
    const laterState = spy.mock.lastCall?.[0];
    assertNotNull(laterState);

    expect(laterState).not.toBe(zoomedState);
    expect(mainChart(laterState)).toBe(mainChart(zoomedState));
  });
});
