import { selectZoomProjection } from '../state/selectors/zoomProjectionSelectors';
import { selectIsOffScreen } from '../state/selectors/zoomOffScreenSelectors';
import { isIdentityProjection, ZoomProjection } from '../util/zoom/projection';
import { geometriesEqual, invertProjection } from '../util/zoom/projectionMath';
import { zoomedLineLengths } from '../cartesian/zoomedLineLength';
import { selectAllTicksOfAxis, selectTickChoosers } from '../cartesian/zoomedTicks';
import { AnimationItem } from './matchBy';
import type { AnimationInterpolateFn } from './AnimatedItems';
import type { CartesianLayout } from '../util/types';
import type {
  GeometryProjector,
  ItemsProjector,
  SameItems,
  ZoomAnimation,
  ZoomAnimationCache,
  ZoomAnimationMemory,
  ZoomAnimationStep,
} from './zoomAnimationRegistry';

/*
 * The zoom-aware animation of cartesian series: see `useZoomAwareAnimation` for what it does. Zoom
 * controls register it with `useRegisterZoomAnimation`, so only charts that can zoom bundle it.
 */

const sameGeometries = <Geometry>(previous: Geometry, next: Geometry, equal: (a: unknown, b: unknown) => boolean) =>
  equal(previous, next);

const keepFrame = <Geometry>(frame: Geometry): Geometry => frame;

function makeToZoomed<Geometry>(
  zoomedGeometry: Geometry,
  geometry: Geometry,
  projection: ZoomProjection,
  project: GeometryProjector<Geometry>,
): ZoomAnimationCache<Geometry>['toZoomed'] {
  if (isIdentityProjection(projection)) {
    return keepFrame;
  }
  return (frame, animationElapsedTime) => {
    if (animationElapsedTime >= 1 && geometriesEqual(frame, geometry)) {
      return zoomedGeometry;
    }
    return project(frame, projection);
  };
}

function zoomAwareStep<Geometry>(
  previous: ZoomAnimationMemory<Geometry> | null,
  zoomedGeometry: Geometry,
  animationInput: unknown,
  projection: ZoomProjection,
  project: GeometryProjector<Geometry>,
  sameItems: SameItems<Geometry> = sameGeometries,
  isStatic: boolean = false,
): ZoomAnimationStep<Geometry> {
  if (isStatic) {
    // A zoom keeps the animation input, also when it moves the value axis: a new one would mount every element again.
    const staticInput =
      previous != null && (previous.rawInput === animationInput || previous.projection !== projection)
        ? previous.stableInput
        : animationInput;
    return {
      animation: { animationInput: staticInput, geometry: zoomedGeometry, toZoomed: keepFrame },
      memory: {
        projection,
        rawInput: animationInput,
        stableInput: staticInput,
        geometry: zoomedGeometry,
        isStatic,
      },
    };
  }

  const cache = previous?.cache;
  const sameInputs =
    cache != null &&
    cache.zoomedGeometry === zoomedGeometry &&
    cache.projection === projection &&
    cache.project === project;

  let unzoomedGeometry: Geometry;
  if (sameInputs) {
    unzoomedGeometry = cache.unzoomedGeometry;
  } else if (isIdentityProjection(projection)) {
    unzoomedGeometry = zoomedGeometry;
  } else {
    unzoomedGeometry = project(zoomedGeometry, invertProjection(projection));
  }

  let stableInput = animationInput;
  let geometry = unzoomedGeometry;
  if (previous?.isStatic && !isIdentityProjection(previous.projection)) {
    /*
     * The animation was just switched on, and the items it would start from are zoomed. With the same input,
     * the series first renders its final frame, and starts the next animation from there.
     */
    stableInput = previous.stableInput;
  } else if (previous != null && previous.rawInput === animationInput && previous.projection === projection) {
    // Nothing changed.
    stableInput = previous.stableInput;
    geometry = previous.geometry;
  } else if (
    previous != null &&
    previous.projection !== projection &&
    sameItems(previous.geometry, unzoomedGeometry, geometriesEqual)
  ) {
    /*
     * Only the zoom changed: carry on with the same animation, towards the new geometry. That differs
     * from the previous one only in floating point noise and in fields that do not follow the zoom, such
     * as a fixed bar size.
     */
    stableInput = previous.stableInput;
  }

  const toZoomed =
    sameInputs && cache.geometry === geometry
      ? cache.toZoomed
      : makeToZoomed(zoomedGeometry, geometry, projection, project);

  const nextCache: ZoomAnimationCache<Geometry> = {
    zoomedGeometry,
    projection,
    project,
    unzoomedGeometry,
    geometry,
    toZoomed,
  };
  return {
    animation: { animationInput: stableInput, geometry, toZoomed },
    memory: { projection, rawInput: animationInput, stableInput, geometry, cache: nextCache },
  };
}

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

function zoomAwareInterpolator<Item, Layout extends CartesianLayout>(
  interpolate: AnimationInterpolateFn<Item, Layout>,
  defaultInterpolate: AnimationInterpolateFn<Item, Layout> | undefined,
  projection: ZoomProjection,
  projectItems: ItemsProjector<Item>,
): AnimationInterpolateFn<Item, Layout> {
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
}

/**
 * The zoom-aware functions for animated cartesian series. Register them with
 * `useRegisterZoomAnimation`.
 */
export const zoomAwareAnimation: ZoomAnimation = {
  selectProjection: selectZoomProjection,
  step: zoomAwareStep,
  interpolator: zoomAwareInterpolator,
  lineLengths: zoomedLineLengths,
  selectIsOffScreen,
  selectTicks: selectAllTicksOfAxis,
  selectTickChoosers,
};
