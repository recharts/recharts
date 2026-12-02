import { describe, expect, it } from 'vitest';
import { isZoomSupported } from '../../../src/util/zoom/zoomSupport';

describe('isZoomSupported', () => {
  it.each(['AreaChart', 'BarChart', 'ComposedChart', 'LineChart', 'ScatterChart'])('is true for %s', chartName => {
    expect(isZoomSupported(chartName)).toBe(true);
  });

  it.each(['FunnelChart', 'PieChart', 'RadarChart', 'RadialBarChart', 'Sankey', 'Sunburst', 'Treemap'])(
    'is false for %s',
    chartName => {
      expect(isZoomSupported(chartName)).toBe(false);
    },
  );
});
