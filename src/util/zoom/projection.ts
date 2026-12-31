import type { ZoomDimension } from '../../state/zoomSlice';

/*
 * How zoom moves pixel positions, and the little of it that every cartesian series needs to move its
 * geometry. The maths that compute a projection, invert it and compare projected geometries are in
 * `projectionMath.ts`, which only the zoom controls bundle.
 */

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

export const IDENTITY_AXIS: AxisProjection = { scale: 1, offset: 0 };

/** The projection of an un-zoomed chart: every position stays where it is. */
export const IDENTITY_PROJECTION: ZoomProjection = { x: IDENTITY_AXIS, y: IDENTITY_AXIS };

export function isIdentityAxis(projection: AxisProjection): boolean {
  return projection.scale === 1 && projection.offset === 0;
}

export function isIdentityProjection(projection: ZoomProjection): boolean {
  return isIdentityAxis(projection.x) && isIdentityAxis(projection.y);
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
