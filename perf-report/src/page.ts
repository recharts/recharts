import type { InteractionName } from './interactions.ts';

/** What the page offers to scripts/perf-report.ts, which calls it from the outside, through the browser. */
export type PerfPage = {
  /** Ids of all stories in the gallery. Loads every one of them. */
  readonly listStories: () => Promise<ReadonlyArray<string>>;
  /** Downloads and runs the module of a story, so that this does not count as rendering. */
  readonly load: (story: string) => Promise<void>;
  /** Renders a story for the first time. */
  readonly mount: (story: string, props: Record<string, unknown>) => Promise<void>;
  /** Gets an interaction ready. */
  readonly prepare: (interaction: InteractionName) => Promise<void>;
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
