import { useCallback, useEffect, useState } from 'react';
import { useAppSelector } from '../../state/hooks';
import { selectInstalledZoomGestures } from '../../state/selectors/zoomSelectors';
import { useZoomApi } from './useZoomApi';
import type { AxisId } from '../../state/cartesianAxisSlice';
import { DEFAULT_MAX_ZOOM } from '../../util/zoom/zoomActions';
import { ZoomGestureSettings } from './zoomGestureSettings';
import { ZoomGestureGeometry, ZoomGestureMatch } from './zoomGestureStep';
import { wheelGestureStep } from './wheelGesture';
import { createPointerGestureMachine, PointerGestureState } from './pointerGesture';
import { doubleClickGestureStep } from './doubleClickGesture';
import { keyboardGestureStep } from './keyboardGesture';
import { createTouchGestureMachine } from './touchGesture';
import { doubleClickGestureConfig, pointerGestureConfig } from './zoomGestureConfigs';

export type { ZoomGestureMatch };

// Guards by shape rather than `instanceof`, which fails for events from other windows.
function isWheelEvent(event: Event): event is WheelEvent {
  return event.type === 'wheel' && 'deltaY' in event;
}

function isMouseEvent(event: Event): event is MouseEvent {
  return 'button' in event && 'clientX' in event;
}

function isKeyboardEvent(event: Event): event is KeyboardEvent {
  return 'key' in event;
}

type ZoomGestureMatcher = {
  /** Returns the bindings `event` matches, and advances the gestures in progress. */
  match: (
    event: Event,
    gestures: ZoomGestureSettings,
    geometry: ZoomGestureGeometry,
    claimed?: boolean,
  ) => ReadonlyArray<ZoomGestureMatch>;
  /**
   * Forgets the gestures in progress of every gesture that is not installed, as uninstalling it
   * does, so a gesture installed again starts fresh.
   */
  forgetUninstalled: (gestures: ZoomGestureSettings) => void;
};

/**
 * Replays input events through the decisions of the zoom gestures, with state of its own, and
 * returns the bindings each event matched. Changes nothing on the chart.
 */
export function createZoomGestureMatcher(): ZoomGestureMatcher {
  let pointer = createPointerGestureMachine();
  let touch = createTouchGestureMachine();
  // Shared by the pointer and click decisions, like the installed gestures share theirs.
  let pointerState: PointerGestureState = { lastPointer: null, dragged: false };

  const forgetUninstalled = (gestures: ZoomGestureSettings): void => {
    if (gestures.pointer == null) {
      pointer = createPointerGestureMachine();
      pointerState = { lastPointer: null, dragged: false };
    }
    if (gestures.touch == null) {
      touch = createTouchGestureMachine();
    }
  };

  const match = (
    event: Event,
    gestures: ZoomGestureSettings,
    geometry: ZoomGestureGeometry,
    claimed = false,
  ): ReadonlyArray<ZoomGestureMatch> => {
    forgetUninstalled(gestures);
    const matches: ZoomGestureMatch[] = [];
    if (gestures.wheel != null && isWheelEvent(event)) {
      matches.push(...wheelGestureStep(event, gestures.wheel, geometry).matches);
    }
    if (gestures.pointer != null) {
      const config = pointerGestureConfig(gestures.pointer, pointerState);
      const step = pointer.step(event, config, geometry);
      if (claimed && step.matches.length > 0) {
        pointer.rejectDrag();
      }
      matches.push(...step.matches);
      if (isMouseEvent(event)) {
        const clickConfig = doubleClickGestureConfig(gestures.pointer, pointerState);
        matches.push(...doubleClickGestureStep(event, clickConfig, geometry).matches);
      }
    }
    if (gestures.keyboard != null && isKeyboardEvent(event)) {
      matches.push(...keyboardGestureStep(event, gestures.keyboard, geometry).matches);
    }
    if (gestures.touch != null) {
      matches.push(...touch.step(event, gestures.touch, geometry, claimed).matches);
    }
    return matches;
  };

  return { match, forgetUninstalled };
}

const noSelection = () => {};
const defaultMaxZoom = () => DEFAULT_MAX_ZOOM;

/**
 * Returns a function that tells which `ZoomAndPan` bindings an input event matches, such as
 * `'wheel.zoom'` for Ctrl + wheel or `'touch.twoFingers.zoom'` for a pinch. It runs the same
 * decisions as the installed gestures, with the chart's current gesture settings and geometry, and
 * changes nothing on the chart. Use it in developer tools to explain what an input does.
 *
 * Gestures such as drags, pinches and double-taps span several events, so the returned function
 * keeps state of its own: pass it every input event the chart receives, in order, including the
 * pointer events of a drag that leaves the chart, and before the chart handles them (listen in the
 * capture phase): the keyboard gesture ignores keys whose default is already prevented, and the
 * chart prevents the default of the keys it handles.
 *
 * A match does not necessarily change the viewport: a zoom may already be at its limit, for
 * example. Without `ZoomAndPan`, or before the chart is rendered, nothing matches.
 *
 * This hook must be used within a chart context (inside a `<LineChart>`, `<BarChart>`, etc.).
 *
 * The returned function changes when the gesture settings do. The state it keeps survives that,
 * except that switching a gesture off forgets its gestures in progress, as the chart does.
 *
 * @param options.xAxisId The id of the XAxis the gestures follow, as passed to `ZoomAndPan`. Defaults to `0`.
 * @param options.yAxisId The id of the YAxis the gestures follow, as passed to `ZoomAndPan`. Defaults to `0`.
 * @returns A function from an input event to the bindings it matched.
 * @experimental
 * @public
 */
export function useZoomGestureMatcher({ xAxisId = 0, yAxisId = 0 }: { xAxisId?: AxisId; yAxisId?: AxisId } = {}): (
  event: Event,
) => ReadonlyArray<ZoomGestureMatch> {
  // The matcher only reads the geometry of the api and never zooms, so the limit is unused.
  const api = useZoomApi(noSelection, defaultMaxZoom, { xAxisId, yAxisId });
  const registrations = useAppSelector(selectInstalledZoomGestures);
  const [matchers] = useState(() => new Map<string, ZoomGestureMatcher>());

  useEffect(() => {
    const installed = new Set(registrations?.map(({ id }) => id));
    matchers.forEach((_, id) => {
      if (!installed.has(id)) {
        matchers.delete(id);
      }
    });
  }, [registrations, matchers]);

  return useCallback(
    (event: Event): ReadonlyArray<ZoomGestureMatch> => {
      if (api == null || registrations == null) {
        return [];
      }
      let first: ReadonlyArray<ZoomGestureMatch> = [];
      // Even a rejected drag must track the press so the following click is ignored.
      for (const { id, gestures } of registrations) {
        let matcher = matchers.get(id);
        if (matcher == null) {
          matcher = createZoomGestureMatcher();
          matchers.set(id, matcher);
        }
        const matches = matcher.match(event, gestures, api, first.length > 0);
        if (first.length === 0) {
          first = matches;
        }
      }
      return first;
    },
    [api, registrations, matchers],
  );
}
