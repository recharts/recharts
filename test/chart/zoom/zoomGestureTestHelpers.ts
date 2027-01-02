import { Mock, vi } from 'vitest';
import { PointerRegion, ZoomGestureApi } from '../../../src/chart/zoom/ZoomGestureApi';
import { defaultZoomPointerBindings, ZoomPointerBindings } from '../../../src/chart/zoom/pointerGesture';

/** The default pointer bindings with some actions replaced. */
export function pointerBindings(overrides: Partial<ZoomPointerBindings> = {}): ZoomPointerBindings {
  return { ...defaultZoomPointerBindings, ...overrides };
}

/**
 * The mocked plot area spans this many client pixels from the client origin, so a client coordinate
 * maps to a plot fraction by dividing by it. Keeps the expected values in the gesture specs readable.
 */
export const PLOT_SIZE = 100;

/** Every {@link ZoomGestureApi} method replaced by a mock, so specs can both stub and assert on them. */
export type MockZoomApi = {
  [K in keyof ZoomGestureApi]: ZoomGestureApi[K] extends (...args: infer A) => infer R
    ? Mock<(...args: A) => R>
    : ZoomGestureApi[K];
};

const clampToPlot = (value: number): number => Math.min(Math.max(value, 0), PLOT_SIZE);

/**
 * A {@link ZoomGestureApi} whose element is attached to the document (so events bubble to `window`)
 * and whose geometry is a square plot at the client origin. `y` fractions are flipped to follow the
 * data direction, matching the real controller.
 */
export function createMockZoomApi(): MockZoomApi {
  const element = document.createElement('div');
  document.body.appendChild(element);

  return {
    element,
    getOffset: vi.fn(() => ({ left: 0, top: 0, width: PLOT_SIZE, height: PLOT_SIZE })),
    chartPixels: vi.fn((clientX: number, clientY: number) => ({ x: clientX, y: clientY })),
    plotFractions: vi.fn((clientX: number, clientY: number) => ({
      x: clampToPlot(clientX) / PLOT_SIZE,
      y: 1 - clampToPlot(clientY) / PLOT_SIZE,
    })),
    plotPixels: vi.fn((clientX: number, clientY: number) => ({
      x: clampToPlot(clientX),
      y: clampToPlot(clientY),
    })),
    pointerRegion: vi.fn((): PointerRegion => 'plot'),
    brushAxis: vi.fn((): ReturnType<ZoomGestureApi['brushAxis']> => ({ region: 'xAxis', panRight: 1 })),
    zoomBy: vi.fn(() => true),
    panBy: vi.fn(() => true),
    selectionToViewport: vi.fn(() => ({ start: 0.25, end: 0.75 })),
    setAxisViewport: vi.fn(),
    reset: vi.fn(),
    refreshPointer: vi.fn(),
    clearPointerTooltip: vi.fn(),
    setSelection: vi.fn(),
  };
}

export function cleanupMockZoomApi(api: MockZoomApi): void {
  api.element.remove();
}

/** A mouse pointer event, by default with the primary button pressed, as during a press and a drag. */
export function pointerEvent(type: string, init: PointerEventInit = {}): PointerEvent {
  return new PointerEvent(type, {
    bubbles: true,
    cancelable: true,
    pointerId: 1,
    pointerType: 'mouse',
    buttons: 1,
    ...init,
  });
}

export function wheelEvent(init: WheelEventInit = {}): WheelEvent {
  return new WheelEvent('wheel', { bubbles: true, cancelable: true, ...init });
}

type TouchPoint = { clientX: number; clientY: number; touchType?: 'stylus' };

/**
 * A touch event carrying the given fingers in `touches`, all of them changed by default. jsdom has no `Touch` constructor, so the
 * fingers are plain points, which is all the touch gesture reads from them.
 */
export function touchEvent(
  type: 'touchstart' | 'touchmove' | 'touchend' | 'touchcancel',
  touches: ReadonlyArray<TouchPoint>,
  changedTouches: ReadonlyArray<TouchPoint> = touches,
): TouchEvent {
  const event = new Event(type, { bubbles: true, cancelable: true });
  Object.defineProperty(event, 'touches', { value: touches });
  Object.defineProperty(event, 'changedTouches', { value: changedTouches });
  // @ts-expect-error the gesture reads only the TouchEvent fields defined above
  return event;
}

export function keyboardEvent(init: KeyboardEventInit = {}): KeyboardEvent {
  return new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init });
}
