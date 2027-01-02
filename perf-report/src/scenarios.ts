import type { InteractionName } from './interactions.ts';

export type Scenario = {
  /** Id of a story in test-vr/tests, the same as `mountStory` takes. */
  readonly story: string;
  /** `none` measures only the first render. Every scenario measures that. */
  readonly interaction: InteractionName;
};

/**
 * What `npm run perf-report` measures when nobody asks for other stories.
 * See "Measuring performance" in DEVELOPING.md.
 */
export const scenarios: ReadonlyArray<Scenario> = [
  { story: 'perf/LargeData/LargeLine', interaction: 'hover' },
  { story: 'perf/LargeData/LargeLineWithTooltipEntry', interaction: 'hover' },
  { story: 'perf/LargeData/LargeBar', interaction: 'hover' },
  { story: 'perf/LargeData/LargeBarWithActiveBar', interaction: 'hover' },
  { story: 'perf/LargeData/LargeScatter', interaction: 'hover' },
  { story: 'perf/LargeData/LargeScatterWithAxisTooltip', interaction: 'hoverPlot' },
  { story: 'perf/LargeData/LargeLineWithBrush', interaction: 'brush' },
  { story: 'perf/LargeData/LargeLineWithDotsAndBrush', interaction: 'brush' },
  { story: 'perf/LargeData/LargeBarWithBrush', interaction: 'brush' },
  { story: 'perf/LargeData/LargeStackedBarWithBrush', interaction: 'brush' },
  { story: 'perf/LargeData/LargeScatterWithBrush', interaction: 'brush' },
  { story: 'perf/LargeData/LargeLineWithDotsAndZoom', interaction: 'pan' },
  { story: 'perf/LargeData/LargeLineWithErrorBarsAndZoom', interaction: 'pan' },
  { story: 'perf/LargeData/LargeAreaWithZoom', interaction: 'pan' },
  { story: 'perf/LargeData/LargeBarWithZoom', interaction: 'pan' },
  { story: 'perf/LargeData/LargeScatterWithZoom', interaction: 'pan' },
  { story: 'perf/LargeData/LargeAnimatedLineWithZoom', interaction: 'pan' },
  { story: 'perf/LargeData/LargeAnimatedAreaWithZoom', interaction: 'pan' },
  { story: 'perf/LargeData/LargeAnimatedBarWithZoom', interaction: 'pan' },
  { story: 'perf/LargeData/LargeAnimatedScatterWithZoom', interaction: 'pan' },
];
