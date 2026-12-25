import type { ComponentType, MouseEvent, ReactNode, TouchEvent } from 'react';
import { useContext, useLayoutEffect } from 'react';
import { useSyncExternalStore } from 'use-sync-external-store/shim';
import { RechartsReduxContext } from '../state/RechartsReduxContext';
import type { AxisId } from '../state/cartesianAxisSlice';
import type { OnBrushUpdate } from '../context/brushUpdateContext';

/*
 * A Brush always edits the zoom viewport. Without `ZoomAndPan` it selects whole data points; with it,
 * it moves smoothly between them. The code for the smooth editing is only needed by charts with
 * `ZoomAndPan`, so the Brush does not import it. Instead every chart has a registry, which starts empty, and `ZoomAndPan` registers the
 * viewport editor while it is mounted. The Brush draws the same parts in both modes; only where
 * they are and what dragging them does comes from the editor.
 */

export type BrushTravellerId = 'startX' | 'endX';

export type BrushPointerEvent = MouseEvent<SVGGElement> | TouchEvent<SVGGElement>;

/**
 * Where the Brush draws its window over the zoom viewport, and the handlers that change it. The
 * `startX` traveller is always the one with the lower pixel position: in zoom mode the travellers
 * cannot be dragged past each other.
 */
export type BrushZoomWindow = {
  /** Pixel position of the left edge of the `startX` traveller. */
  startX: number;
  /** Pixel position of the left edge of the `endX` traveller. */
  endX: number;
  /** The visible data index at the `startX` traveller. */
  startIndex: number;
  /** The visible data index at the `endX` traveller. */
  endIndex: number;
  /** Whether a drag of the slide or of a traveller is in progress. */
  isDragging: boolean;
  onSlideDragStart: (event: BrushPointerEvent) => void;
  travellerDragStartHandlers: Record<BrushTravellerId, (event: BrushPointerEvent) => void>;
  onTravellerMoveKeyboard: (direction: -1 | 1, id: BrushTravellerId) => void;
};

export type BrushZoomEditorProps = {
  /** Left edge of the Brush, in pixels. */
  x: number;
  /** Width of the Brush, in pixels. */
  width: number;
  travellerWidth: number;
  /** Number of data points shown in the Brush. */
  dataLength: number;
  /** How far the Brush may zoom in, as a zoom factor. */
  maxZoom: number;
  /** The XAxis whose data and direction the Brush follows. */
  xAxisId: AxisId;
  /**
   * The data indexes to show. The viewport moves to them when the Brush mounts and whenever they
   * change to indexes other than the ones the Brush already shows.
   */
  startIndex?: number;
  endIndex?: number;
  /** An arrow key moves a traveller to the next data index that is a multiple of `gap`, or to the last one. */
  gap: number;
  /** Called with the first and the last visible data index whenever they change, whatever moved the viewport. */
  onChange?: OnBrushUpdate;
  /** Called with the first and the last visible data index when a drag of the slide or of a traveller ends. */
  onDragEnd?: OnBrushUpdate;
  children: (brushWindow: BrushZoomWindow) => ReactNode;
};

/** A registered viewport editor, and the zoom limit and the XAxis of the control that registered it. */
export type BrushZoomRegistration = {
  readonly Editor: ComponentType<BrushZoomEditorProps>;
  readonly maxZoom: number;
  readonly xAxisId: AxisId;
};

/** The viewport editors of one chart. The one registered last is used. */
export type BrushZoomRegistry = {
  readonly get: () => BrushZoomRegistration | null;
  readonly register: (id: string, registration: BrushZoomRegistration) => void;
  readonly unregister: (id: string) => void;
  readonly subscribe: (onChange: () => void) => () => void;
};

export function createBrushZoomRegistry(): BrushZoomRegistry {
  const registrations = new Map<string, BrushZoomRegistration>();
  let current: BrushZoomRegistration | null = null;
  const listeners = new Set<() => void>();
  const update = () => {
    const all = Array.from(registrations.values());
    const next = all[all.length - 1] ?? null;
    if (next !== current) {
      current = next;
      listeners.forEach(listener => listener());
    }
  };
  return {
    get: () => current,
    register: (id, registration) => {
      // Setting an id that is already registered keeps its place, so the one registered last still wins.
      registrations.set(id, registration);
      update();
    },
    unregister: id => {
      registrations.delete(id);
      update();
    },
    subscribe: onChange => {
      listeners.add(onChange);
      return () => {
        listeners.delete(onChange);
      };
    },
  };
}

/** Outside of a chart nothing zooms, and nothing can register. */
const noRegistry: BrushZoomRegistry = {
  get: () => null,
  register: () => {},
  unregister: () => {},
  subscribe: () => () => {},
};

/*
 * One registry per chart, kept with the chart's store rather than in a provider: a provider would be
 * in every chart, while this module is only imported by `Brush` and `ZoomAndPan`. The Brush
 * panorama shares the store, and so the registry, of the chart it previews.
 */
const registries = new WeakMap<object, BrushZoomRegistry>();

/** The viewport editors of the chart. Reading it in an effect tells what is registered now, not in the last render. */
export function useBrushZoomRegistry(): BrushZoomRegistry {
  const context = useContext(RechartsReduxContext);
  if (context == null) {
    return noRegistry;
  }
  let registry = registries.get(context.store);
  if (registry == null) {
    registry = createBrushZoomRegistry();
    registries.set(context.store, registry);
  }
  return registry;
}

/** The viewport editor of the chart, or `null` when the Brush selects whole data points. */
export function useBrushZoomRegistration(): BrushZoomRegistration | null {
  const registry = useBrushZoomRegistry();
  return useSyncExternalStore(registry.subscribe, registry.get, registry.get);
}

/**
 * Makes the Brush of the chart edit the zoom viewport for as long as the calling component is
 * mounted and not `inert`. Pass `inert` on the Brush panorama and on charts that cannot zoom.
 */
export function useRegisterBrushZoom(id: string, registration: BrushZoomRegistration, inert: boolean): void {
  const registry = useBrushZoomRegistry();
  const { Editor, maxZoom, xAxisId } = registration;
  /*
   * Two effects, so that a change of the settings updates the registration without removing it first.
   * Removing it would move this control after the ones that mounted later, and the Brush would follow it.
   */
  useLayoutEffect(() => {
    if (inert) {
      return undefined;
    }
    return () => registry.unregister(id);
  }, [registry, id, inert]);
  useLayoutEffect(() => {
    if (!inert) {
      registry.register(id, { Editor, maxZoom, xAxisId });
    }
  }, [registry, id, Editor, maxZoom, xAxisId, inert]);
}
