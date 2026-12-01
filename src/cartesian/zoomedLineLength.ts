import { IDENTITY_PROJECTION, isIdentityProjection, projectPosition, ZoomProjection } from '../util/zoom/projection';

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

/**
 * The length of the polyline through the points, cumulative at every drawn point. A gap (a point
 * without a position) breaks the line unless `connectNulls` is on.
 */
function cumulativeChords(
  points: ReadonlyArray<NullablePoint>,
  projection: ZoomProjection,
  connectNulls: boolean,
): ReadonlyArray<number> {
  const cumulative: number[] = [];
  let previous: { x: number; y: number } | null = null;
  let total = 0;
  points.forEach(point => {
    if (point.x == null || point.y == null) {
      if (!connectNulls) {
        previous = null;
      }
      return;
    }
    const current = { x: projectPosition(projection, 'x', point.x), y: projectPosition(projection, 'y', point.y) };
    if (previous != null) {
      total += Math.hypot(current.x - previous.x, current.y - previous.y);
    }
    cumulative.push(total);
    previous = current;
  });
  return cumulative;
}

/**
 * The lengths of a zoomed Line's path.
 *
 * Zoom stretches each dimension by its own factor, so it lengthens flat stretches of a line more than
 * steep ones: the same length along the path ends at a different place in the data before and after a
 * zoom. This maps lengths through the data points, where the zoomed path and the un-zoomed path pass
 * through the same places, and in proportion within the stretch between two points.
 *
 * @param measuredLength the length of the path in the DOM, which renders `points` under `renderedProjection`.
 *   The DOM still holds the previous render while rendering, so this is not always the current projection.
 * @param points the un-zoomed points of the Line
 * @param renderedProjection the zoom that the measured path was rendered with
 * @param projection the zoom that the Line renders with now
 * @param connectNulls whether the Line connects across points without a position
 */
export function zoomedLineLengths(
  measuredLength: number,
  points: ReadonlyArray<NullablePoint>,
  renderedProjection: ZoomProjection,
  projection: ZoomProjection,
  connectNulls: boolean,
): LineLengths {
  if (isIdentityProjection(projection) && isIdentityProjection(renderedProjection)) {
    return unzoomedLineLengths(measuredLength);
  }
  const unzoomedChords = cumulativeChords(points, IDENTITY_PROJECTION, connectNulls);
  const renderedChords = cumulativeChords(points, renderedProjection, connectNulls);
  const zoomedChords = cumulativeChords(points, projection, connectNulls);
  const unzoomedTotal = unzoomedChords[unzoomedChords.length - 1] ?? 0;
  const renderedTotal = renderedChords[renderedChords.length - 1] ?? 0;
  const zoomedTotal = zoomedChords[zoomedChords.length - 1] ?? 0;
  if (unzoomedTotal <= 0 || renderedTotal <= 0 || zoomedTotal <= 0) {
    return unzoomedLineLengths(measuredLength);
  }

  // A curve is a little longer than the polyline through its points, by about the same factor at any zoom.
  const unzoomed = (measuredLength * unzoomedTotal) / renderedTotal;
  const zoomed = (measuredLength * zoomedTotal) / renderedTotal;

  const toZoomed = (unzoomedLength: number): number => {
    const chordLength = (unzoomedLength / unzoomed) * unzoomedTotal;
    let index = 1;
    while (index < unzoomedChords.length - 1 && (unzoomedChords[index] ?? 0) < chordLength) {
      index++;
    }
    const segmentStart = unzoomedChords[index - 1] ?? 0;
    const segmentEnd = unzoomedChords[index] ?? segmentStart;
    const fraction = segmentEnd > segmentStart ? (chordLength - segmentStart) / (segmentEnd - segmentStart) : 0;
    const zoomedStart = zoomedChords[index - 1] ?? 0;
    const zoomedEnd = zoomedChords[index] ?? zoomedStart;
    return ((zoomedStart + fraction * (zoomedEnd - zoomedStart)) / zoomedTotal) * zoomed;
  };

  return { unzoomed, zoomed, toZoomed };
}
