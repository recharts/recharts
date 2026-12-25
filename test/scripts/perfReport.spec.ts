import { describe, expect, it } from 'vitest';
import {
  compareScenario,
  getErrors,
  median,
  renderMarkdownSummary,
  type PerfReport,
  type PerfResult,
  type PerfScenarioReport,
} from '../../perf-report/src/report';

function steps(stepTimes: ReadonlyArray<number | null>, elements = 10): PerfResult {
  return { samples: stepTimes.map(stepMs => ({ mountMs: 100, stepMs, elements })) };
}

function scenario(base: PerfResult | null, head: PerfResult): PerfScenarioReport {
  return { name: 'bar/zoom', points: 2000, base, head };
}

function report(scenarios: ReadonlyArray<PerfScenarioReport>, hasBase = true): PerfReport {
  return {
    schemaVersion: 1,
    generatedAt: '2026-12-19T00:00:00.000Z',
    browser: 'chromium 1',
    head: { sha: 'aaaaaaaaaa', label: 'this branch' },
    base: hasBase ? { sha: 'bbbbbbbbbb', label: 'main' } : null,
    scenarios,
  };
}

function getStepVerdict(base: PerfResult | null, head: PerfResult) {
  return compareScenario(scenario(base, head)).find(row => row.metric === 'stepMs')?.verdict;
}

describe('median', () => {
  it('takes the middle value, or the average of the two middle ones', () => {
    expect(median([30, 1, 2])).toBe(2);
    expect(median([4, 1, 2, 30])).toBe(3);
    expect(median([])).toBe(null);
  });
});

describe('compareScenario', () => {
  it('compares the medians', () => {
    const rows = compareScenario(scenario(steps([10, 11, 90]), steps([22, 21, 23])));

    expect(rows.map(row => [row.metric, row.base, row.head, row.changePercent])).toEqual([
      ['mountMs', 100, 100, 0],
      ['stepMs', 11, 22, 100],
      ['elements', 10, 10, 0],
    ]);
  });

  it('calls a time changed when the runs of both sides do not overlap', () => {
    expect(getStepVerdict(steps([10, 11, 12, 13]), steps([20, 21, 22, 23]))).toBe('slower');
    expect(getStepVerdict(steps([20, 21, 22, 23]), steps([10, 11, 12, 13]))).toBe('faster');
  });

  it('does not call a time changed when the runs overlap', () => {
    expect(getStepVerdict(steps([10, 11, 12, 21]), steps([20, 21, 22, 23]))).toBe('same');
  });

  it('has no verdict on times with too few runs, because they can differ by chance', () => {
    expect(getStepVerdict(steps([10, 11, 12]), steps([20, 21, 22]))).toBe('unknown');
  });

  it('does not call a small change in time a change', () => {
    expect(getStepVerdict(steps([10, 10, 10, 10]), steps([10.5, 10.5, 10.5, 10.5]))).toBe('same');
  });

  it('reports any change in the number of elements', () => {
    const getVerdict = (base: number, head: number) =>
      compareScenario(scenario(steps([1], base), steps([1], head))).find(row => row.metric === 'elements')?.verdict;

    expect(getVerdict(1000, 1001)).toBe('more');
    expect(getVerdict(1000, 999)).toBe('fewer');
    expect(getVerdict(1000, 1000)).toBe('same');
    expect(getVerdict(0, 0)).toBe('same');
    expect(getVerdict(0, 5)).toBe('more');
  });

  it('leaves out the step when the scenario only mounts', () => {
    const rows = compareScenario(scenario(steps([null]), steps([null])));

    expect(rows.map(row => row.metric)).toEqual(['mountMs', 'elements']);
  });

  it('has no verdict when one side could not run', () => {
    expect(getStepVerdict({ error: 'useZoom is not a function' }, steps([10]))).toBe('unknown');
    expect(getStepVerdict(null, steps([10]))).toBe('unknown');
  });
});

describe('getErrors', () => {
  it('names the side that failed', () => {
    expect(getErrors(report([scenario({ error: 'no zoom' }, steps([10]))]))).toEqual([
      'bar/zoom (2000 points) on main: no zoom',
    ]);
  });
});

describe('renderMarkdownSummary', () => {
  it('shows both sides and marks changes', () => {
    const summary = renderMarkdownSummary(
      report([scenario(steps([10, 10, 10, 10], 500), steps([20, 20, 20, 20], 500))]),
    );

    expect(summary).toContain('| Scenario | Points | Metric | main | this branch | Change |  |');
    expect(summary).toContain('| bar/zoom | 2000 | per step | 10.0 ms | 20.0 ms | +100% | **slower** |');
    expect(summary).toContain('| bar/zoom | 2000 | elements | 500 | 500 | 0% |  |');
    expect(summary).not.toContain('Could not run');
  });

  it('shows one side when there is nothing to compare with', () => {
    const summary = renderMarkdownSummary(report([scenario(null, steps([20]))], false));

    expect(summary).toContain('| Scenario | Points | Metric | this branch |');
    expect(summary).toContain('| bar/zoom | 2000 | per step | 20.0 ms |');
  });

  it('leaves the points empty when the story has its own data', () => {
    const summary = renderMarkdownSummary(report([{ ...scenario(steps([10]), steps([10])), points: null }]));

    expect(summary).toContain('| bar/zoom |  | per step |');
  });

  it('lists what could not run', () => {
    const summary = renderMarkdownSummary(report([scenario({ error: 'no zoom' }, steps([10]))]));

    expect(summary).toContain('- bar/zoom (2000 points) on main: no zoom');
  });
});
