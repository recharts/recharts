/*
 * The perf report's data and the logic that compares two sides.
 * Shared by scripts/perf-report.ts and its unit test, so it must not import anything from Node or the DOM.
 */

/** One run of a scenario on a fresh page. */
export type PerfSample = {
  /** CPU milliseconds of the main thread until the chart has rendered for the first time. */
  readonly mountMs: number;
  /** CPU milliseconds per step of the interaction; null when the scenario only mounts. */
  readonly stepMs: number | null;
  /** SVG elements in the document at the end. The same in every run, unlike the times. */
  readonly elements: number;
};

/** All runs of one scenario on one side, or why it could not run there. */
export type PerfResult = { readonly samples: ReadonlyArray<PerfSample> } | { readonly error: string };

export type PerfScenarioReport = {
  /** Id of the story and what is done with it, e.g. `perf/LargeData/LargeBar hover`. */
  readonly name: string;
  /** The `points` prop of the story; null when it got no props. */
  readonly points: number | null;
  readonly head: PerfResult;
  readonly base: PerfResult | null;
};

export type PerfReport = {
  readonly schemaVersion: 1;
  readonly generatedAt: string;
  readonly browser: string;
  readonly head: { readonly sha: string; readonly label: string };
  readonly base: { readonly sha: string; readonly label: string } | null;
  readonly scenarios: ReadonlyArray<PerfScenarioReport>;
};

export type PerfMetric = keyof PerfSample;

export const PERF_METRICS: ReadonlyArray<PerfMetric> = ['mountMs', 'stepMs', 'elements'];

const METRIC_NAMES: Readonly<Record<PerfMetric, string>> = {
  mountMs: 'first render',
  stepMs: 'per step',
  elements: 'elements',
};

/** A smaller change in time than this is never called a change, however steady the runs were. */
export const MIN_CHANGE_PERCENT = 10;

/**
 * Two sides that are equally fast can still end up with runs that do not overlap, by chance: one time in three
 * with two runs each, one in 35 with four, one in 126 with five. With fewer runs than this, times get no verdict.
 */
export const MIN_RUNS_FOR_VERDICT = 4;

export type PerfVerdict = 'slower' | 'faster' | 'more' | 'fewer' | 'same' | 'unknown';

export type PerfComparison = {
  readonly scenario: string;
  readonly points: number | null;
  readonly metric: PerfMetric;
  readonly base: number | null;
  readonly head: number | null;
  readonly changePercent: number | null;
  readonly verdict: PerfVerdict;
};

export function median(values: ReadonlyArray<number>): number | null {
  const sorted = [...values].sort((a, b) => a - b);
  const upper = sorted[Math.floor(sorted.length / 2)];
  const lower = sorted[Math.floor((sorted.length - 1) / 2)];
  return upper == null || lower == null ? null : (lower + upper) / 2;
}

function getValues(result: PerfResult | null, metric: PerfMetric): number[] {
  if (result == null || 'error' in result) {
    return [];
  }
  return result.samples.map(sample => sample[metric]).filter(value => value != null);
}

/**
 * Times are noisy, so they only count as changed when the medians are at least `MIN_CHANGE_PERCENT` apart
 * and every run of one side was slower than every run of the other. Element counts are exact.
 */
function getVerdict(
  metric: PerfMetric,
  base: ReadonlyArray<number>,
  head: ReadonlyArray<number>,
  changePercent: number | null,
): PerfVerdict {
  const baseMedian = median(base);
  const headMedian = median(head);
  if (baseMedian == null || headMedian == null) {
    return 'unknown';
  }
  if (metric === 'elements') {
    // Compared directly, because there is no percentage when the base has none.
    if (headMedian === baseMedian) {
      return 'same';
    }
    return headMedian > baseMedian ? 'more' : 'fewer';
  }
  if (changePercent == null) {
    return 'unknown';
  }
  if (Math.min(base.length, head.length) < MIN_RUNS_FOR_VERDICT) {
    return 'unknown';
  }
  if (changePercent >= MIN_CHANGE_PERCENT && Math.min(...head) > Math.max(...base)) {
    return 'slower';
  }
  if (changePercent <= -MIN_CHANGE_PERCENT && Math.max(...head) < Math.min(...base)) {
    return 'faster';
  }
  return 'same';
}

export function compareScenario(scenario: PerfScenarioReport): PerfComparison[] {
  return PERF_METRICS.flatMap(metric => {
    const baseValues = getValues(scenario.base, metric);
    const headValues = getValues(scenario.head, metric);
    const base = median(baseValues);
    const head = median(headValues);
    if (base == null && head == null) {
      return [];
    }
    const changePercent = base == null || head == null || base === 0 ? null : ((head - base) / base) * 100;
    return [
      {
        scenario: scenario.name,
        points: scenario.points,
        metric,
        base,
        head,
        changePercent,
        verdict: getVerdict(metric, baseValues, headValues, changePercent),
      },
    ];
  });
}

export function formatValue(metric: PerfMetric, value: number | null): string {
  if (value == null) {
    return '';
  }
  return metric === 'elements' ? String(value) : `${value.toFixed(1)} ms`;
}

export function formatChange(percent: number | null): string {
  if (percent == null) {
    return '';
  }
  const rounded = Math.round(percent);
  if (rounded === 0) {
    return '0%';
  }
  return `${rounded > 0 ? '+' : '−'}${Math.abs(rounded)}%`;
}

export function getMetricName(metric: PerfMetric): string {
  return METRIC_NAMES[metric];
}

/** A scenario with its amount of data, for messages. */
function describeScenario({ name, points }: PerfScenarioReport): string {
  return points == null ? name : `${name} (${points} points)`;
}

/** What a scenario failed with, for each side that it failed on. */
export function getErrors(report: PerfReport): string[] {
  return report.scenarios.flatMap(scenario => {
    const { head, base } = scenario;
    return [
      ...('error' in head ? [`${describeScenario(scenario)} on ${report.head.label}: ${head.error}`] : []),
      ...(base != null && 'error' in base
        ? [`${describeScenario(scenario)} on ${report.base?.label}: ${base.error}`]
        : []),
    ];
  });
}

export function renderMarkdownSummary(report: PerfReport): string {
  const rows = report.scenarios.flatMap(compareScenario);
  const errors = getErrors(report);
  const baseLabel = report.base?.label;
  const header = ['Scenario', 'Points', 'Metric', ...(baseLabel == null ? [] : [baseLabel]), report.head.label];
  const columns = baseLabel == null ? header : [...header, 'Change', ''];
  const lines = rows.map(row => {
    const cells = [row.scenario, row.points == null ? '' : String(row.points), getMetricName(row.metric)];
    if (baseLabel != null) {
      cells.push(formatValue(row.metric, row.base));
    }
    cells.push(formatValue(row.metric, row.head));
    if (baseLabel != null) {
      const isChanged = row.verdict !== 'same' && row.verdict !== 'unknown';
      cells.push(formatChange(row.changePercent), isChanged ? `**${row.verdict}**` : '');
    }
    return `| ${cells.join(' | ')} |`;
  });
  return [
    '### Performance',
    '',
    `CPU time of the main thread, median of the runs, in ${report.browser}. ` +
      `A time is marked only when it changed by ${MIN_CHANGE_PERCENT}% or more and the runs of both sides do not overlap.`,
    '',
    `| ${columns.join(' | ')} |`,
    `|${columns.map(() => ' --- |').join('')}`,
    ...lines,
    ...(errors.length === 0 ? [] : ['', 'Could not run:', '', ...errors.map(error => `- ${error}`)]),
    '',
  ].join('\n');
}
