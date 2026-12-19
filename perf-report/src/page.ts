/** What the page offers to scripts/perf-report.ts, which calls it from the outside, through the browser. */
export type PerfPage = {
  readonly list: () => ReadonlyArray<string>;
  /** Renders the chart of a scenario for the first time. */
  readonly mount: (scenario: string, points: number) => Promise<void>;
  /** Gets the interaction ready. Returns false when the scenario only mounts. */
  readonly prepare: () => Promise<boolean>;
  /**
   * Does the next `count` steps of the interaction. Throws when a step changed nothing in the document:
   * then the scenario does not measure what it says.
   */
  readonly step: (count: number) => Promise<void>;
  readonly countElements: () => number;
};

declare global {
  interface Window {
    perfPage: PerfPage;
  }
}
