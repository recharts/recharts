import type { ZoomWheelBindings } from './wheelGesture';
import { defaultZoomWheelBindings } from './wheelGesture';
import type { ZoomPointerBindings } from './pointerGesture';
import { defaultZoomPointerBindings } from './pointerGesture';
import type { ZoomKeyboardBindings } from './keyboardGesture';
import { defaultZoomKeyboardBindings } from './keyboardGesture';
import type { ZoomTouchBindings } from './touchGesture';
import { defaultZoomTouchBindings } from './touchGesture';

type ZoomBindingPreset = {
  wheel: ZoomWheelBindings;
  pointer: ZoomPointerBindings;
  keyboard: ZoomKeyboardBindings;
  touch: ZoomTouchBindings;
};

/**
 * The default bindings of every {@link ZoomAndPan} gesture, which zoom and pan both dimensions.
 * Spread it into `ZoomAndPan`, or spread one of its gestures to change some of its bindings.
 *
 * @experimental
 * @public
 */
export const zoomBindingsXY = {
  wheel: defaultZoomWheelBindings,
  pointer: defaultZoomPointerBindings,
  keyboard: defaultZoomKeyboardBindings,
  touch: defaultZoomTouchBindings,
} as const satisfies ZoomBindingPreset;

/**
 * Bindings for every {@link ZoomAndPan} gesture that zoom and pan only the x dimension: the defaults,
 * with `axis: 'x'` on every binding and without the bindings that would only pan y. Spread it into
 * `ZoomAndPan`: `<ZoomAndPan {...zoomBindingsX} />`.
 *
 * @experimental
 * @public
 */
export const zoomBindingsX = {
  wheel: {
    zoom: [
      { modifiers: ['Control'], axis: 'x' },
      { modifiers: ['Meta'], axis: 'x' },
    ],
    pan: [{ modifiers: ['Shift'], axis: 'x' }],
  },
  pointer: {
    pan: [{ kind: 'drag', axis: 'x' }],
    select: [{ kind: 'drag', modifiers: ['Shift'], axis: 'x' }],
    zoomIn: [],
    zoomOut: [],
    reset: [{ kind: 'dblclick', axis: 'x' }],
  },
  keyboard: {
    zoomIn: [
      { key: '+', axis: 'x' },
      { key: '+', modifiers: ['Shift'], ariaKey: null, axis: 'x' },
      { key: '=', axis: 'x' },
      { key: '=', modifiers: ['Shift'], ariaKey: null, axis: 'x' },
    ],
    zoomOut: [
      { key: '-', axis: 'x' },
      { key: '-', modifiers: ['Shift'], ariaKey: null, axis: 'x' },
      { key: '_', axis: 'x' },
      { key: '_', modifiers: ['Shift'], ariaKey: null, axis: 'x' },
    ],
    reset: [
      { key: '0', axis: 'x' },
      { key: '0', modifiers: ['Shift'], ariaKey: null, axis: 'x' },
    ],
    panLeft: [{ key: 'ArrowLeft', modifiers: ['Shift'] }],
    panRight: [{ key: 'ArrowRight', modifiers: ['Shift'] }],
    panUp: [],
    panDown: [],
  },
  touch: {
    zoom: [
      { kind: 'twoFingers', axis: 'x' },
      { kind: 'doubleTapDrag', axis: 'x' },
    ],
    pan: [
      { kind: 'twoFingers', axis: 'x' },
      { kind: 'oneFingerDrag', regions: ['xAxis', 'yAxis'], axis: 'x' },
    ],
    select: [],
    zoomIn: [],
    zoomOut: [],
    reset: [{ kind: 'doubleTap', axis: 'x' }],
  },
} as const satisfies ZoomBindingPreset;

/**
 * Bindings for every {@link ZoomAndPan} gesture that zoom and pan only the y dimension: the defaults,
 * with `axis: 'y'` on every binding and without the bindings that would only pan x. Shift + wheel
 * pans y. Spread it into `ZoomAndPan`: `<ZoomAndPan {...zoomBindingsY} />`.
 *
 * @experimental
 * @public
 */
export const zoomBindingsY = {
  wheel: {
    zoom: [
      { modifiers: ['Control'], axis: 'y' },
      { modifiers: ['Meta'], axis: 'y' },
    ],
    pan: [{ modifiers: ['Shift'], axis: 'y' }],
  },
  pointer: {
    pan: [{ kind: 'drag', axis: 'y' }],
    select: [{ kind: 'drag', modifiers: ['Shift'], axis: 'y' }],
    zoomIn: [],
    zoomOut: [],
    reset: [{ kind: 'dblclick', axis: 'y' }],
  },
  keyboard: {
    zoomIn: [
      { key: '+', axis: 'y' },
      { key: '+', modifiers: ['Shift'], ariaKey: null, axis: 'y' },
      { key: '=', axis: 'y' },
      { key: '=', modifiers: ['Shift'], ariaKey: null, axis: 'y' },
    ],
    zoomOut: [
      { key: '-', axis: 'y' },
      { key: '-', modifiers: ['Shift'], ariaKey: null, axis: 'y' },
      { key: '_', axis: 'y' },
      { key: '_', modifiers: ['Shift'], ariaKey: null, axis: 'y' },
    ],
    reset: [
      { key: '0', axis: 'y' },
      { key: '0', modifiers: ['Shift'], ariaKey: null, axis: 'y' },
    ],
    panLeft: [],
    panRight: [],
    panUp: [{ key: 'ArrowUp', modifiers: ['Shift'] }],
    panDown: [{ key: 'ArrowDown', modifiers: ['Shift'] }],
  },
  touch: {
    zoom: [
      { kind: 'twoFingers', axis: 'y' },
      { kind: 'doubleTapDrag', axis: 'y' },
    ],
    pan: [
      { kind: 'twoFingers', axis: 'y' },
      { kind: 'oneFingerDrag', regions: ['xAxis', 'yAxis'], axis: 'y' },
    ],
    select: [],
    zoomIn: [],
    zoomOut: [],
    reset: [{ kind: 'doubleTap', axis: 'y' }],
  },
} as const satisfies ZoomBindingPreset;
