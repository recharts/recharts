import { useCallback, useLayoutEffect, useMemo, useRef } from 'react';
import { useAppSelector } from '../state/hooks';
import { useIsPanorama } from '../context/PanoramaContext';
import { AxisId } from '../state/cartesianAxisSlice';
import { selectZoomProjection } from '../state/selectors/zoomProjectionSelectors';
import {
  geometriesEqual,
  IDENTITY_PROJECTION,
  invertProjection,
  isIdentityProjection,
  ZoomProjection,
} from '../util/zoom/projection';
import { AnimationInterpolateFn } from './AnimatedItems';
import { AnimationItem } from './matchBy';
import { CartesianLayout } from '../util/types';

/**
 * Moves every pixel position of a series geometry with a {@link ZoomProjection}. It must be the
 * exact inverse of itself under {@link invertProjection}: project, then project with the inverse,
 * gives back the same geometry.
 */
export type GeometryProjector<Geometry> = (geometry: Geometry, projection: ZoomProjection) => Geometry;

/**
 * Whether two un-zoomed geometries show the same items, so that a change between them needs no
 * animation. Defaults to {@link geometriesEqual}, which works when the projector moves every pixel
 * field of the geometry. A series with fields that do not follow the zoom (a fixed bar size, a gap in
 * pixels) compares the data behind its items instead.
 */
export type SameItems<Geometry> = (previous: Geometry, next: Geometry) => boolean;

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

type Previous<Geometry> = {
  projection: ZoomProjection;
  /** The animation input the series passed in. */
  rawInput: unknown;
  /** The animation input handed on to the animation, which outlives zoom-only changes of `rawInput`. */
  stableInput: unknown;
  geometry: Geometry;
};

/**
 * The projection of the current zoom for a series on the given axes. The identity on the Brush
 * panorama, which never zooms.
 */
export function useZoomProjection(xAxisId: AxisId, yAxisId: AxisId): ZoomProjection {
  const isPanorama = useIsPanorama();
  return useAppSelector(state => selectZoomProjection(state, xAxisId, yAxisId, isPanorama)) ?? IDENTITY_PROJECTION;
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
 * When the chart is not zoomed this is a no-op: everything is passed through unchanged.
 */
export function useZoomAwareAnimation<Geometry>(
  zoomedGeometry: Geometry,
  animationInput: unknown,
  projection: ZoomProjection,
  project: GeometryProjector<Geometry>,
  sameItems: SameItems<Geometry> = geometriesEqual,
): ZoomAwareAnimation<Geometry> {
  const computedGeometry = useMemo(
    () => (isIdentityProjection(projection) ? zoomedGeometry : project(zoomedGeometry, invertProjection(projection))),
    [zoomedGeometry, projection, project],
  );

  const previousRef = useRef<Previous<Geometry> | null>(null);
  const previous = previousRef.current;
  let stableInput = animationInput;
  let geometry = computedGeometry;
  if (previous != null && previous.rawInput === animationInput && previous.projection === projection) {
    // Nothing changed.
    stableInput = previous.stableInput;
    geometry = previous.geometry;
  } else if (previous != null && previous.projection !== projection && sameItems(previous.geometry, computedGeometry)) {
    /*
     * Only the zoom changed: carry on with the same animation. Keep the very same geometry when it is
     * equal, or else animate towards the new one, which differs only in fields that do not follow the
     * zoom, such as a fixed bar size.
     */
    stableInput = previous.stableInput;
    geometry = geometriesEqual(previous.geometry, computedGeometry) ? previous.geometry : computedGeometry;
  }

  // Remember only what React commits: a render that is thrown away must not change the next one.
  const current: Previous<Geometry> = { projection, rawInput: animationInput, stableInput, geometry };
  useLayoutEffect(() => {
    previousRef.current = current;
  });

  const toZoomed = useCallback(
    (frame: Geometry, animationElapsedTime: number): Geometry => {
      if (isIdentityProjection(projection)) {
        return frame;
      }
      if (animationElapsedTime >= 1 && geometriesEqual(frame, geometry)) {
        return zoomedGeometry;
      }
      return project(frame, projection);
    },
    [projection, project, zoomedGeometry, geometry],
  );

  return { animationInput: stableInput, geometry, toZoomed };
}

/** Moves the pixel positions of a list of animation items with a {@link ZoomProjection}. */
export type ItemsProjector<Item> = (items: ReadonlyArray<Item>, projection: ZoomProjection) => ReadonlyArray<Item>;

function projectAnimationItem<Item>(item: AnimationItem<Item>, projectOne: (item: Item) => Item): AnimationItem<Item> {
  switch (item.status) {
    case 'matched':
      return { status: 'matched', prev: projectOne(item.prev), next: projectOne(item.next) };
    case 'added':
      return { status: 'added', next: projectOne(item.next) };
    default:
      return { status: 'removed', prev: projectOne(item.prev) };
  }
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
  return useMemo(() => {
    if (isIdentityProjection(projection) || (defaultInterpolate != null && interpolate === defaultInterpolate)) {
      return interpolate;
    }
    const inverse = invertProjection(projection);
    const projectOne = (item: Item): Item => projectItems([item], projection)[0] ?? item;
    return (items, animationElapsedTime, layout) =>
      projectItems(
        interpolate(
          items == null ? null : items.map(item => projectAnimationItem(item, projectOne)),
          animationElapsedTime,
          layout,
        ),
        inverse,
      );
  }, [interpolate, defaultInterpolate, projection, projectItems]);
}
