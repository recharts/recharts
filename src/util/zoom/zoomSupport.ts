/*
 * Charts whose drawing does not follow the x/y viewport: polar and standalone charts have no
 * cartesian axis whose range zoom could stretch, and nothing transforms their SVG.
 *
 * This is listed by chart name on purpose. Cartesian charts commonly omit visible axes while still
 * using implicit x/y scales, so an empty axis registry does not mean that a chart cannot zoom.
 */
const chartsWithoutZoom: ReadonlySet<string> = new Set([
  'FunnelChart',
  'PieChart',
  'RadarChart',
  'RadialBarChart',
  'Sankey',
  'Sunburst',
  'Treemap',
]);

/**
 * Whether zoom and pan apply to a chart. On a chart where they do not, zoom stays inert: no gesture
 * claims input and the viewport stays full, so nothing reports or positions a zoom that is not drawn.
 */
export function isZoomSupported(chartName: string): boolean {
  return !chartsWithoutZoom.has(chartName);
}
