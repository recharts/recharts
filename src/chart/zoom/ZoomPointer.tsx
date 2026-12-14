import * as React from 'react';
import { CSSProperties, useMemo, useRef } from 'react';
import { resolveDefaultProps } from '../../util/resolveDefaultProps';
import { DEFAULT_MAX_ZOOM, DEFAULT_ZOOM_FACTOR } from '../../util/zoom/zoomActions';
import type { ZoomViewport } from '../../util/zoom/viewport';
import { useZoomGesture, useZoomGestureRegistration } from './useZoomApi';
import {
  defaultZoomPointerBindings,
  installPointerGesture,
  PointerGestureConfig,
  PointerGestureState,
  ZoomPointerBindings,
} from './pointerGesture';
import { DoubleClickGestureConfig, installDoubleClickGesture } from './doubleClickGesture';
import { doubleClickGestureConfig, pointerGestureConfig } from './zoomGestureConfigs';
import type { ZoomPointerGestureSettings } from './zoomGestureSettings';
import { SelectionOverlay } from './SelectionOverlay';
import { gestureRegions, useZoomGestureEnabled } from './zoomGestureComponent';

/**
 * Props for {@link ZoomPointer}.
 *
 * @experimental
 * @public
 */
export type ZoomPointerProps = {
  /**
   * How far these gestures zoom in, as a zoom factor: `25` shows a 25th of the axis. A viewport
   * already zoomed in deeper, for example by `useZoom` with a higher limit, is not pulled back out.
   * @defaultValue 25
   */
  maxZoom?: number;
  /**
   * The multiplier of one wheel notch, keyboard step, or click or double-tap zoom: `1.15` zooms in
   * by 15%. Smaller wheel deltas, as from a trackpad, zoom proportionally less. It does not change
   * the default of `useZoom().zoomIn()`. @defaultValue 1.15
   */
  zoomFactor?: number;
  /**
   * Gestures on the axis bands around the plot: wheel over an axis zooms only that axis, and a drag
   * on an axis pans only that axis. @defaultValue true
   */
  axisInteractions?: boolean;
  /**
   * The bindings of every action of this gesture; an empty list disables that action. Defaults to
   * `defaultZoomPointerBindings`.
   */
  bindings?: ZoomPointerBindings;
  /**
   * Called with the selected window when a selection ends, from a mouse or pen drag bound to
   * `select` or a touch double-tap-drag bound to `select`. When it is set, the chart reports the
   * selection here instead of zooming into it.
   */
  onSelect?: (selection: ZoomViewport) => void;
  /** Class added to the drag selection rectangle, next to the stable `recharts-zoom-selection` class. */
  selectionClassName?: string;
  /** Inline style of the drag selection rectangle. It wins over the theme. */
  selectionStyle?: CSSProperties;
};

/**
 * The defaults of {@link ZoomPointer}.
 */
export const zoomPointerDefaultProps = {
  maxZoom: DEFAULT_MAX_ZOOM,
  zoomFactor: DEFAULT_ZOOM_FACTOR,
  axisInteractions: true,
  bindings: defaultZoomPointerBindings,
} as const satisfies Partial<ZoomPointerProps>;

function PointerGesture({
  settings,
  config,
  doubleClickConfig,
  className,
  style,
}: {
  settings: ZoomPointerGestureSettings;
  config: PointerGestureConfig;
  doubleClickConfig: DoubleClickGestureConfig;
  className: string | undefined;
  style: CSSProperties | undefined;
}) {
  const selection = useZoomGesture(installPointerGesture, config);
  useZoomGestureRegistration('pointer', settings);
  useZoomGesture(installDoubleClickGesture, doubleClickConfig);
  return <SelectionOverlay selection={selection} className={className} style={style} />;
}

/**
 * Mouse and pen zoom and pan for a cartesian chart: drag, click and double-click, and nothing else.
 * Add it as a child of the chart. It is the pointer gesture of {@link ZoomAndPan} on its own: use it
 * instead of `ZoomAndPan` to bundle only the gestures your chart uses, next to `ZoomWheel`,
 * `ZoomKeyboard` or `ZoomTouch`.
 *
 * By default a drag pans, Shift + drag zooms into the dragged rectangle, and a double-click resets.
 *
 * Unlike `ZoomAndPan`, it does not turn a `Brush` into an overview of the zoom viewport.
 *
 * @experimental
 * @public
 */
export function ZoomPointer(outsideProps: ZoomPointerProps) {
  const props = resolveDefaultProps(outsideProps, zoomPointerDefaultProps);
  const { maxZoom, zoomFactor, axisInteractions, bindings, onSelect } = props;
  const enabled = useZoomGestureEnabled();
  // shared by the drag and the double-click, which must tell a double-click from the end of a drag
  const pointerState = useRef<PointerGestureState>({ lastPointer: null, dragged: false }).current;
  const settings = useMemo(
    (): ZoomPointerGestureSettings => ({
      maxZoom,
      regions: gestureRegions(axisInteractions),
      zoomFactor,
      bindings,
    }),
    [maxZoom, axisInteractions, zoomFactor, bindings],
  );
  const config = useMemo(
    () => pointerGestureConfig(settings, pointerState, onSelect),
    [settings, pointerState, onSelect],
  );
  const doubleClickConfig = useMemo(() => doubleClickGestureConfig(settings, pointerState), [settings, pointerState]);
  if (!enabled) {
    return null;
  }
  return (
    <PointerGesture
      settings={settings}
      config={config}
      doubleClickConfig={doubleClickConfig}
      className={props.selectionClassName}
      style={props.selectionStyle}
    />
  );
}
