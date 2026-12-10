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
