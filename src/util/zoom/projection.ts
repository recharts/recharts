import { ZoomDimension } from '../../state/zoomSlice';

/**
 * How zoom moves pixel positions along one dimension: `zoomed = scale * unzoomed + offset`.
 *
 * Zoom stretches and shifts an axis range, and every scale (linear, log, time, band, point) places a
 * value at `range[0] + f(value) * (range[1] - range[0])`. So a zoomed pixel position is always the
 * same affine function of its un-zoomed position, whatever the scale or the data.
 */
export type AxisProjection = {
  readonly scale: number;
  readonly offset: number;
};

/** The {@link AxisProjection} of each dimension of a cartesian chart. */
export type ZoomProjection = {
  readonly x: AxisProjection;
  readonly y: AxisProjection;
};

const IDENTITY_AXIS: AxisProjection = { scale: 1, offset: 0 };

/** The projection of an un-zoomed chart: every position stays where it is. */
export const IDENTITY_PROJECTION: ZoomProjection = { x: IDENTITY_AXIS, y: IDENTITY_AXIS };

function isIdentityAxis(projection: AxisProjection): boolean {
  return projection.scale === 1 && projection.offset === 0;
}

export function isIdentityProjection(projection: ZoomProjection): boolean {
  return isIdentityAxis(projection.x) && isIdentityAxis(projection.y);
}

/**
 * The projection that maps the un-zoomed range `from` onto the zoomed range `to`. Identity when
 * either range is missing or degenerate.
 */
export function axisProjectionBetween(
  from: readonly [number, number] | undefined,
  to: readonly [number, number] | undefined,
): AxisProjection {
  if (from == null || to == null) {
    return IDENTITY_AXIS;
  }
  const fromSpan = from[1] - from[0];
  if (fromSpan === 0 || (from[0] === to[0] && from[1] === to[1])) {
    return IDENTITY_AXIS;
  }
  const scale = (to[1] - to[0]) / fromSpan;
  const offset = to[0] - scale * from[0];
  if (!Number.isFinite(scale) || !Number.isFinite(offset)) {
    return IDENTITY_AXIS;
  }
  return { scale, offset };
}

function invertAxis(projection: AxisProjection): AxisProjection {
  if (isIdentityAxis(projection)) {
    return projection;
  }
  return { scale: 1 / projection.scale, offset: -projection.offset / projection.scale };
}

/** The projection that undoes `projection`: from zoomed pixel positions back to un-zoomed ones. */
export function invertProjection(projection: ZoomProjection): ZoomProjection {
  if (isIdentityProjection(projection)) {
    return projection;
  }
  return { x: invertAxis(projection.x), y: invertAxis(projection.y) };
}

/** Moves a pixel position along `dimension`. */
export function projectPosition(projection: ZoomProjection, dimension: ZoomDimension, position: number): number {
  const { scale, offset } = projection[dimension];
  return scale * position + offset;
}

/** Same as {@link projectPosition}, passing `null` and `undefined` through. */
export function projectNullablePosition<T extends number | null | undefined>(
  projection: ZoomProjection,
  dimension: ZoomDimension,
  position: T,
): T | number {
  return position == null ? position : projectPosition(projection, dimension, position);
}

/** Resizes a pixel length (a width or a height) along `dimension`. Lengths do not move, they only stretch. */
export function projectLength(projection: ZoomProjection, dimension: ZoomDimension, length: number): number {
  return projection[dimension].scale * length;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (value == null || typeof value !== 'object') {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function numbersClose(a: number, b: number): boolean {
  if (a === b) {
    return true;
  }
  // Positions that went through a projection and back carry floating point noise.
  return Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(a), Math.abs(b));
}

/**
 * Records that `a` and `b` are being compared, and tells whether they already were. Tracking the pairs
 * ends the recursion on cyclic data, such as a payload that refers to itself: a pair met again is
 * assumed equal, and any difference shows up where it was first met.
 */
function alreadyComparing(a: object, b: object, comparing: Map<object, Set<object>>): boolean {
  const seen = comparing.get(a);
  if (seen == null) {
    comparing.set(a, new Set([b]));
    return false;
  }
  if (seen.has(b)) {
    return true;
  }
  seen.add(b);
  return false;
}

function geometriesEqualTracked(a: unknown, b: unknown, comparing: Map<object, Set<object>>): boolean {
  if (a === b) {
    return true;
  }
  if (typeof a === 'number' && typeof b === 'number') {
    return numbersClose(a, b);
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    return (
      alreadyComparing(a, b, comparing) ||
      (a.length === b.length && a.every((item, index) => geometriesEqualTracked(item, b[index], comparing)))
    );
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const keys = Object.keys(a);
    return (
      alreadyComparing(a, b, comparing) ||
      (keys.length === Object.keys(b).length &&
        keys.every(
          key => Object.prototype.hasOwnProperty.call(b, key) && geometriesEqualTracked(a[key], b[key], comparing),
        ))
    );
  }
  return false;
}

/**
 * Whether two geometries are the same, up to the floating point noise of a projection round trip.
 * Arrays and plain objects are compared field by field, numbers with a tolerance, and everything else
 * (class instances, functions) by reference. Cyclic data is fine.
 */
export function geometriesEqual(a: unknown, b: unknown): boolean {
  return geometriesEqualTracked(a, b, new Map());
}
