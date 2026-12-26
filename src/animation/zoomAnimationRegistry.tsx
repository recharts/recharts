import * as React from 'react';
import { createContext, ReactNode, useContext, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useSyncExternalStore } from 'use-sync-external-store/shim';
import { useAppSelector } from '../state/hooks';
import type { RechartsRootState } from '../state/store';
import { useIsPanorama } from '../context/PanoramaContext';
import type { AxisId } from '../state/cartesianAxisSlice';
import { IDENTITY_PROJECTION, ZoomProjection } from '../util/zoom/projection';
import { LineLengths, unzoomedLineLengths } from '../cartesian/lineLengths';
import { noop } from '../util/DataUtils';
import type { AnimationInterpolateFn } from './AnimatedItems';
import type { CartesianLayout, CartesianTickItem } from '../util/types';
import type { GetTicksInput, LabelSizeCache } from '../cartesian/getTicks';

/*
 * Animated cartesian series (Line, Area, Bar, Scatter) keep animating smoothly while the chart zooms:
 * they animate in un-zoomed positions and project every frame through the zoom. The code that does
 * that is only needed by charts that can zoom, so it is not imported here. Instead every chart has a
 * registry, which starts with functions that do nothing zoom-related, and `ZoomAndPan` and `useZoom`
 * register the zoom-aware functions when they mount.
 *
 * The series always call the same hooks, which only swap the plain functions they call, so the order
 * of React hooks stays the same when zoom is mounted later or conditionally.
 */

/**
 * Moves every pixel position of a series geometry with a {@link ZoomProjection}. It must be the
 * exact inverse of itself under the inverse projection: project, then project with the inverse,
 * gives back the same geometry.
 */
export type GeometryProjector<Geometry> = (geometry: Geometry, projection: ZoomProjection) => Geometry;

/** Moves the pixel positions of a list of animation items with a {@link ZoomProjection}. */
export type ItemsProjector<Item> = (items: ReadonlyArray<Item>, projection: ZoomProjection) => ReadonlyArray<Item>;

/**
 * Whether two un-zoomed geometries show the same items, so that a change between them needs no
 * animation. By default they are compared with `geometriesEqual`, which is handed in as `equal` and
 * works when the projector moves every pixel field of the geometry. A series with fields that do not
 * follow the zoom (a fixed bar size, a gap in pixels) compares the data behind its items instead.
 */
export type SameItems<Geometry> = (
  previous: Geometry,
  next: Geometry,
  equal: (a: unknown, b: unknown) => boolean,
) => boolean;

export type ZoomAwareAnimation<Geometry> = {
  /**
   * Pass to the animation instead of the series' own animation input. It stays the same across a
   * change that only zooms, so zooming neither starts a new animation nor restarts a running one.
   */
  animationInput: unknown;
  /** The geometry in un-zoomed positions. Animate this, and keep it in the previous-frame refs. */
  geometry: Geometry;
  /**
   * Turns an animation frame of the un-zoomed geometry into what to render. A final frame
   * (`animationElapsedTime >= 1`) that reached the target geometry renders the series' own zoomed
   * geometry as it is, so a chart at rest renders exactly what its scales compute. Any other frame,
   * such as the output of a custom interpolator, is projected.
   */
  toZoomed: (frame: Geometry, animationElapsedTime: number) => Geometry;
};

/**
 * What a series remembers of the render React last committed, for the next step to build on. Both
 * the plain and the zoom-aware step write it, so a series keeps its animation when the zoom-aware
 * functions are registered while it is mounted.
 */
export type ZoomAnimationMemory<Geometry> = {
  readonly projection: ZoomProjection;
  /** The animation input the series passed in. */
  readonly rawInput: unknown;
  /** The animation input handed on to the animation, which outlives zoom-only changes of `rawInput`. */
  readonly stableInput: unknown;
  readonly geometry: Geometry;
  /** What the zoom-aware step reuses between renders while its inputs stay the same. */
  readonly cache?: ZoomAnimationCache<Geometry>;
};

/** What the zoom-aware step reuses from the previous one while its inputs stay the same. */
export type ZoomAnimationCache<Geometry> = {
  readonly zoomedGeometry: Geometry;
  readonly projection: ZoomProjection;
  readonly project: GeometryProjector<Geometry>;
  /** `zoomedGeometry` brought back to un-zoomed positions. */
  readonly unzoomedGeometry: Geometry;
  readonly geometry: Geometry;
  readonly toZoomed: (frame: Geometry, animationElapsedTime: number) => Geometry;
};

export type ZoomAnimationStep<Geometry> = {
  readonly animation: ZoomAwareAnimation<Geometry>;
  readonly memory: ZoomAnimationMemory<Geometry>;
};

/** Where an element of a series is drawn. Leave out `x` or `y` to not skip elements along that dimension. */
export type OffScreenBox = {
  readonly x?: number | null;
  readonly y?: number | null;
  readonly width?: number;
  readonly height?: number;
  /** How far the element reaches in every direction from the box, or from the point when it has no size. */
  readonly reach?: number;
  /** Where the element gets its SVG props from, such as its series and its data entry. They can move it. */
  readonly styles?: ReadonlyArray<unknown>;
};

/**
 * Whether an element that a series draws is too far outside of the zoomed plot area to be seen.
 *
 * @param shapes the options of the user that can draw this element, such as `shape` and `activeBar`.
 * They can make it draw outside of the box.
 */
export type IsOffScreen = (box: OffScreenBox, ...shapes: ReadonlyArray<unknown>) => boolean;

/** Chooses which of the ticks to show, so that their labels do not overlap. */
export type ChooseTicks = (
  input: GetTicksInput,
  fontSize?: string,
  letterSpacing?: string,
) => ReadonlyArray<CartesianTickItem>;

/** How a zoomed axis chooses which ticks to show. They replace `getTicks`. */
export type TickChoosers = {
  readonly chooseAxisTicks: ChooseTicks;
  /** The same ticks, but including those that the axis leaves out because their label does not fit in the chart. */
  readonly chooseGridTicks: ChooseTicks;
};

type AxisSelector<T, Args extends ReadonlyArray<unknown> = []> = (
  state: RechartsRootState,
  axisType: 'xAxis' | 'yAxis',
  axisId: AxisId,
  isPanorama: boolean,
  ...args: Args
) => T;

/**
 * The functions that animated series call to animate through zoom. See `zoomAwareAnimation` for the
 * real ones, and {@link noZoomAnimation} for the defaults.
 */
export type ZoomAnimation = {
  /** The projection of the current zoom for a series drawn on the given axes. */
  readonly selectProjection: (
    state: RechartsRootState,
    xAxisId: AxisId,
    yAxisId: AxisId,
    isPanorama: boolean,
  ) => ZoomProjection;
  readonly step: <Geometry>(
    previous: ZoomAnimationMemory<Geometry> | null,
    zoomedGeometry: Geometry,
    animationInput: unknown,
    projection: ZoomProjection,
    project: GeometryProjector<Geometry>,
    sameItems: SameItems<Geometry> | undefined,
  ) => ZoomAnimationStep<Geometry>;
  readonly interpolator: <Item, Layout extends CartesianLayout>(
    interpolate: AnimationInterpolateFn<Item, Layout>,
    defaultInterpolate: AnimationInterpolateFn<Item, Layout> | undefined,
    projection: ZoomProjection,
    projectItems: ItemsProjector<Item>,
  ) => AnimationInterpolateFn<Item, Layout>;
  /**
   * The lengths of a Line's path that its draw-in animation counts in. See `zoomedLineLengths` for
   * what the arguments are.
   */
  readonly lineLengths: (
    measuredLength: number,
    points: ReadonlyArray<{ readonly x?: number | null; readonly y?: number | null }>,
    renderedProjection: ZoomProjection,
    projection: ZoomProjection,
    type: unknown,
    connectNulls: boolean,
  ) => LineLengths;
  /** Finds the elements that a series on the given axes can skip, or `undefined` when it draws all of them. */
  readonly selectIsOffScreen: (
    state: RechartsRootState,
    xAxisId: AxisId,
    yAxisId: AxisId,
    isPanorama: boolean,
  ) => IsOffScreen | undefined;
  /**
   * All ticks of an axis, for `selectTickChoosers` to choose from. Without it, an axis selects its visible ticks.
   * There is no default here, because it would bundle the axis selectors with components that do not need them.
   */
  readonly selectTicks?: AxisSelector<ReadonlyArray<CartesianTickItem> | undefined>;
  /** Replaces the way an axis and its grid choose ticks, or `undefined` to keep it. */
  readonly selectTickChoosers: AxisSelector<TickChoosers | undefined, [sizeCache: LabelSizeCache]>;
};

const selectNoProjection = (): ZoomProjection => IDENTITY_PROJECTION;

function keepFrame<Geometry>(frame: Geometry): Geometry {
  return frame;
}

/**
 * The functions of a chart without zoom controls: series animate the geometry they render, as if
 * zoom did not exist. Such a chart is zoomed only by another chart with the same `syncId`, and then
 * its series animate each zoom change.
 */
export const noZoomAnimation: ZoomAnimation = {
  selectProjection: selectNoProjection,
  step: (_previous, zoomedGeometry, animationInput) => ({
    animation: { animationInput, geometry: zoomedGeometry, toZoomed: keepFrame },
    memory: {
      projection: IDENTITY_PROJECTION,
      rawInput: animationInput,
      stableInput: animationInput,
      geometry: zoomedGeometry,
    },
  }),
  interpolator: interpolate => interpolate,
  lineLengths: unzoomedLineLengths,
  selectIsOffScreen: noop,
  selectTickChoosers: noop,
};

/** The zoom animation functions of one chart, and the way to replace them. */
export type ZoomAnimationRegistry = {
  readonly get: () => ZoomAnimation;
  readonly register: (zoomAnimation: ZoomAnimation) => void;
  readonly subscribe: (onChange: () => void) => () => void;
};

/**
 * Creates the registry of one chart. Registering is permanent for the life of the chart, and
 * registering the same functions again changes nothing, so any number of zoom controls can
 * register, mount and unmount.
 */
export function createZoomAnimationRegistry(): ZoomAnimationRegistry {
  let current = noZoomAnimation;
  const listeners = new Set<() => void>();
  return {
    get: () => current,
    register: zoomAnimation => {
      if (zoomAnimation === current) {
        return;
      }
      current = zoomAnimation;
      listeners.forEach(listener => listener());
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
const noRegistry: ZoomAnimationRegistry = {
  get: () => noZoomAnimation,
  register: () => {},
  subscribe: () => () => {},
};

export const ZoomAnimationRegistryContext = createContext<ZoomAnimationRegistry>(noRegistry);

/**
 * Gives a cartesian chart its own registry. Like the store, the Brush panorama shares the one of the
 * chart it previews.
 */
export function ZoomAnimationRegistryProvider({ children }: { children: ReactNode }) {
  const isPanorama = useIsPanorama();
  const registryRef = useRef<ZoomAnimationRegistry | null>(null);
  if (isPanorama) {
    return children;
  }
  if (registryRef.current == null) {
    registryRef.current = createZoomAnimationRegistry();
  }
  return (
    <ZoomAnimationRegistryContext.Provider value={registryRef.current}>
      {children}
    </ZoomAnimationRegistryContext.Provider>
  );
}

/** The zoom animation functions of the chart: the zoom-aware ones once a zoom control registered them. */
export function useZoomAnimation(): ZoomAnimation {
  const registry = useContext(ZoomAnimationRegistryContext);
  return useSyncExternalStore(registry.subscribe, registry.get, registry.get);
}

/**
 * Makes the series of the chart animate through zoom, for as long as the chart lives. Zoom controls
 * call it, so that only charts that import one bundle the zoom-aware animation.
 */
export function useRegisterZoomAnimation(zoomAnimation: ZoomAnimation): void {
  const registry = useContext(ZoomAnimationRegistryContext);
  /*
   * A layout effect, so a viewport set in a layout effect on mount (the way to start zoomed) is drawn
   * by series that already animate through zoom.
   */
  useLayoutEffect(() => {
    registry.register(zoomAnimation);
  }, [registry, zoomAnimation]);
}

/**
 * The projection of the current zoom for a series on the given axes. The identity on the Brush
 * panorama, which never zooms, and on a chart without zoom controls.
 */
export function useZoomProjection(xAxisId: AxisId, yAxisId: AxisId): ZoomProjection {
  const { selectProjection } = useZoomAnimation();
  const isPanorama = useIsPanorama();
  return useAppSelector(state => selectProjection(state, xAxisId, yAxisId, isPanorama)) ?? IDENTITY_PROJECTION;
}

/**
 * Zoom stretches a series past the plot area, where its clip path hides it. A series of many elements
 * renders much faster when it skips those: call this with the position an element renders at, also during
 * an animation, and render nothing when it returns `true`.
 *
 * Skip only the rendering. The animation, labels, Tooltip and indexes all count on the whole list of items.
 *
 * @returns `undefined` when there is nothing to skip
 */
export function useIsOffScreen(xAxisId: AxisId, yAxisId: AxisId): IsOffScreen | undefined {
  const { selectIsOffScreen } = useZoomAnimation();
  const isPanorama = useIsPanorama();
  return useAppSelector(state => selectIsOffScreen(state, xAxisId, yAxisId, isPanorama));
}

/**
 * Makes the ticks of a zoomed axis, and the lines of its grid, move with the data when the chart pans.
 *
 * @returns `undefined` when the axis is not zoomed: then choose ticks with `getTicks`
 */
export function useTickChoosers(
  axisType: 'xAxis' | 'yAxis' | undefined,
  axisId: AxisId | undefined,
): TickChoosers | undefined {
  const { selectTickChoosers } = useZoomAnimation();
  // Measuring labels is slow, so remember their sizes for as long as the component lives.
  const [sizeCache] = useState((): LabelSizeCache => new Map());
  const isPanorama = useIsPanorama();
  return useAppSelector(state =>
    axisType == null || axisId == null ? undefined : selectTickChoosers(state, axisType, axisId, isPanorama, sizeCache),
  );
}

/**
 * Lets an animated series animate in un-zoomed positions and render every frame through the zoom.
 *
 * Zoom changes the pixel positions of every item, and series start a new animation whenever their
 * positions change, so without this each zoom or pan step would start an animation, and a zoom
 * during a running animation would restart it from wherever it was. Instead:
 * - the geometry is brought back to un-zoomed positions, where a pure zoom changes nothing,
 * - a change that only zooms keeps the previous animation input, so the animation is not restarted,
 * - each frame is projected with the current zoom, so a running animation keeps its timing and
 *   follows the zoom as it moves.
 *
 * When the chart is not zoomed, or has no zoom controls, everything is passed through unchanged.
 */
export function useZoomAwareAnimation<Geometry>(
  zoomedGeometry: Geometry,
  animationInput: unknown,
  projection: ZoomProjection,
  project: GeometryProjector<Geometry>,
  sameItems?: SameItems<Geometry>,
): ZoomAwareAnimation<Geometry> {
  const { step } = useZoomAnimation();
  const previousRef = useRef<ZoomAnimationMemory<Geometry> | null>(null);
  const { animation, memory } = step(
    previousRef.current,
    zoomedGeometry,
    animationInput,
    projection,
    project,
    sameItems,
  );
  // Remember only what React commits: a render that is thrown away must not change the next one.
  useLayoutEffect(() => {
    previousRef.current = memory;
  });
  return animation;
}

/**
 * Keeps a custom `animationInterpolateFn` working in pixels while the series animates in un-zoomed
 * positions (see {@link useZoomAwareAnimation}): it receives the items where they render, and what it
 * returns is brought back to un-zoomed positions, so that projecting the frame renders it as returned.
 * The series' default interpolator, when given, is passed through, which saves the round trip on every
 * frame. Give it only when it interpolates every projected field linearly, so that the zoom does not
 * change its result; otherwise pass `undefined`.
 */
export function useZoomAwareInterpolator<Item, Layout extends CartesianLayout>(
  interpolate: AnimationInterpolateFn<Item, Layout>,
  defaultInterpolate: AnimationInterpolateFn<Item, Layout> | undefined,
  projection: ZoomProjection,
  projectItems: ItemsProjector<Item>,
): AnimationInterpolateFn<Item, Layout> {
  const { interpolator } = useZoomAnimation();
  return useMemo(
    () => interpolator(interpolate, defaultInterpolate, projection, projectItems),
    [interpolator, interpolate, defaultInterpolate, projection, projectItems],
  );
}
