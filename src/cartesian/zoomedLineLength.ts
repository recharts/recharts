import { IDENTITY_PROJECTION, isIdentityProjection, projectPosition, ZoomProjection } from '../util/zoom/projection';
import { isWellBehavedNumber } from '../util/isWellBehavedNumber';

type NullablePoint = { readonly x?: number | null; readonly y?: number | null };

/**
 * Lengths along a Line's path, before zoom and as rendered. A Line draws itself in by revealing a
 * growing length of its path. Counting that length on the un-zoomed path keeps the drawn part ending
 * at the same place in the data however the chart is zoomed in the meantime.
 */
export type LineLengths = {
  /** The length of the path before zoom. */
  readonly unzoomed: number;
  /** The length of the path as it renders now. */
  readonly zoomed: number;
  /** The length along the rendered path that ends where `unzoomedLength` ends on the un-zoomed path. */
  readonly toZoomed: (unzoomedLength: number) => number;
};

/** The lengths of a path that is not zoomed: both are the measured length. */
export function unzoomedLineLengths(totalLength: number): LineLengths {
  return { unzoomed: totalLength, zoomed: totalLength, toZoomed: length => length };
}

type Coordinate = { x: number; y: number };

/**
 * The straight legs that a Line draws from one point to the next, as vectors. A step Line draws
 * horizontal and vertical legs; any other Line is counted as one straight leg per pair of points,
 * which a curve follows closely. Every leg lies along the same direction at any zoom, so zoom only
 * stretches each one.
 */
function legs(from: Coordinate, to: Coordinate, type: unknown): ReadonlyArray<Coordinate> {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  switch (type) {
    case 'stepBefore':
      return [
        { x: 0, y: dy },
        { x: dx, y: 0 },
      ];
    case 'stepAfter':
      return [
        { x: dx, y: 0 },
        { x: 0, y: dy },
      ];
    case 'step':
      return [
        { x: dx / 2, y: 0 },
        { x: 0, y: dy },
        { x: dx / 2, y: 0 },
      ];
    default:
      return [{ x: dx, y: dy }];
  }
}

/**
 * The length of the legs of the line through the points, cumulative at the end of every leg. A gap
 * (a point without a finite position) breaks the line unless `connectNulls` is on. Every projection gives
 * the same legs in the same order, so the cumulative lengths line up index by index.
 */
function cumulativeLegs(
  points: ReadonlyArray<NullablePoint>,
  projection: ZoomProjection,
  type: unknown,
  connectNulls: boolean,
): ReadonlyArray<number> {
  const cumulative: number[] = [0];
  let previous: Coordinate | null = null;
  let total = 0;
  points.forEach(point => {
    // The same points that Curve leaves out of the path: one without a finite position is a gap.
    if (!isWellBehavedNumber(point.x) || !isWellBehavedNumber(point.y)) {
      if (!connectNulls) {
        previous = null;
      }
      return;
    }
    const current = { x: projectPosition(projection, 'x', point.x), y: projectPosition(projection, 'y', point.y) };
    if (previous != null) {
      legs(previous, current, type).forEach(leg => {
        total += Math.hypot(leg.x, leg.y);
        cumulative.push(total);
      });
    }
    previous = current;
  });
  return cumulative;
}

/**
 * The lengths of a zoomed Line's path.
 *
 * Zoom stretches each dimension by its own factor, so it lengthens flat stretches of a line more than
 * steep ones: the same length along the path ends at a different place in the data before and after a
 * zoom. This maps lengths leg by leg (see {@link legs}): the zoomed path and the un-zoomed path pass
 * through the same places at the ends of the legs, and in proportion along each leg.
 *
 * @param measuredLength the length of the path in the DOM, which renders `points` under `renderedProjection`.
 *   The DOM still holds the previous render while rendering, so this is not always the current projection.
 * @param points the un-zoomed points of the Line
 * @param renderedProjection the zoom that the measured path was rendered with
 * @param projection the zoom that the Line renders with now
 * @param type the Line's curve type
 * @param connectNulls whether the Line connects across points without a position
 */
export function zoomedLineLengths(
  measuredLength: number,
  points: ReadonlyArray<NullablePoint>,
  renderedProjection: ZoomProjection,
  projection: ZoomProjection,
  type: unknown,
  connectNulls: boolean,
): LineLengths {
  if (measuredLength <= 0 || (isIdentityProjection(projection) && isIdentityProjection(renderedProjection))) {
    // Not zoomed, or not measured yet: there is nothing to convert.
    return unzoomedLineLengths(measuredLength);
  }
  const unzoomedLegs = cumulativeLegs(points, IDENTITY_PROJECTION, type, connectNulls);
  const renderedLegs = cumulativeLegs(points, renderedProjection, type, connectNulls);
  const zoomedLegs = cumulativeLegs(points, projection, type, connectNulls);
  const unzoomedTotal = unzoomedLegs[unzoomedLegs.length - 1] ?? 0;
  const renderedTotal = renderedLegs[renderedLegs.length - 1] ?? 0;
  const zoomedTotal = zoomedLegs[zoomedLegs.length - 1] ?? 0;
  if (unzoomedTotal <= 0 || renderedTotal <= 0 || zoomedTotal <= 0) {
    return unzoomedLineLengths(measuredLength);
  }

  // A curve is a little longer than its legs, by about the same factor at any zoom.
  const unzoomed = (measuredLength * unzoomedTotal) / renderedTotal;
  const zoomed = (measuredLength * zoomedTotal) / renderedTotal;

  const toZoomed = (unzoomedLength: number): number => {
    const legLength = (unzoomedLength / unzoomed) * unzoomedTotal;
    let index = 1;
    while (index < unzoomedLegs.length - 1 && (unzoomedLegs[index] ?? 0) < legLength) {
      index++;
    }
    const legStart = unzoomedLegs[index - 1] ?? 0;
    const legEnd = unzoomedLegs[index] ?? legStart;
    const fraction = legEnd > legStart ? (legLength - legStart) / (legEnd - legStart) : 0;
    const zoomedStart = zoomedLegs[index - 1] ?? 0;
    const zoomedEnd = zoomedLegs[index] ?? zoomedStart;
    return ((zoomedStart + fraction * (zoomedEnd - zoomedStart)) / zoomedTotal) * zoomed;
  };

  return { unzoomed, zoomed, toZoomed };
}
