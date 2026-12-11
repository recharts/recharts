/*
 * The bundle report's data and the logic that compares two measurements.
 * Shared by scripts/bundle-report.ts (which measures and writes the PR comment) and the report app,
 * so it must not import anything from Node or the DOM.
 */

export type BundleMeasurement = {
  /** Example path relative to the examples folder, with `-` instead of `/`, e.g. `BarChart-SimpleBarChart`. */
  readonly name: string;
  /** Repository-relative path of the example file. */
  readonly file: string;
  readonly minifiedBytes: number;
  readonly gzipBytes: number;
  /** Minified bytes of each module, keyed by path. They add up to `minifiedBytes`. See `ExampleBundle.modules` in scripts/example-bundles.ts. */
  readonly modules: Readonly<Record<string, number>>;
};

export type BundleSnapshot = {
  /** Git commit the snapshot was measured from. Local runs can have uncommitted changes on top of it. */
  readonly sha: string;
  /** Human-readable name of what was measured, e.g. `main` or `PR #123`. */
  readonly label: string;
  /** The `version` in the measured package.json. */
  readonly version?: string;
  readonly generatedAt: string;
  readonly bundles: ReadonlyArray<BundleMeasurement>;
};

export type BundleReport = {
  readonly schemaVersion: 1;
  readonly head: BundleSnapshot;
  /** What the head is compared with; null on main, which has nothing to compare with. */
  readonly base: BundleSnapshot | null;
  /** Where the report is published, if it is. */
  readonly reportUrl?: string;
  /** Link to the pull request or commit the report is about. */
  readonly sourceUrl?: string;
};

export type SizeMetric = 'gzipBytes' | 'minifiedBytes';

export type BundleStatus = 'added' | 'removed' | 'bigger' | 'smaller' | 'unchanged';

export type BundleComparison = {
  readonly name: string;
  readonly file: string;
  readonly head: BundleMeasurement | null;
  readonly base: BundleMeasurement | null;
};

export type ModuleChange = {
  readonly path: string;
  readonly base: number;
  readonly head: number;
  readonly delta: number;
};

export function compareSnapshots(head: BundleSnapshot, base: BundleSnapshot | null): BundleComparison[] {
  const baseByName = new Map((base?.bundles ?? []).map(bundle => [bundle.name, bundle]));
  const rows: BundleComparison[] = head.bundles.map(bundle => ({
    name: bundle.name,
    file: bundle.file,
    head: bundle,
    base: baseByName.get(bundle.name) ?? null,
  }));
  const headNames = new Set(head.bundles.map(bundle => bundle.name));
  for (const bundle of base?.bundles ?? []) {
    if (!headNames.has(bundle.name)) {
      rows.push({ name: bundle.name, file: bundle.file, head: null, base: bundle });
    }
  }
  return rows;
}

export function getSize(bundle: BundleMeasurement | null, metric: SizeMetric): number | null {
  return bundle == null ? null : bundle[metric];
}

/** Change from base to head; null when either side is missing. */
export function getDelta(row: BundleComparison, metric: SizeMetric): number | null {
  if (row.head == null || row.base == null) {
    return null;
  }
  return row.head[metric] - row.base[metric];
}

export function getDeltaPercent(row: BundleComparison, metric: SizeMetric): number | null {
  const delta = getDelta(row, metric);
  if (delta == null || row.base == null || row.base[metric] === 0) {
    return null;
  }
  return (delta / row.base[metric]) * 100;
}

export function getStatus(row: BundleComparison, metric: SizeMetric): BundleStatus {
  if (row.base == null) {
    return 'added';
  }
  if (row.head == null) {
    return 'removed';
  }
  const delta = row.head[metric] - row.base[metric];
  if (delta > 0) {
    return 'bigger';
  }
  if (delta < 0) {
    return 'smaller';
  }
  return 'unchanged';
}

/** Modules whose size differs between base and head, biggest change first. */
export function getModuleChanges(row: BundleComparison): ModuleChange[] {
  const baseModules = row.base?.modules ?? {};
  const headModules = row.head?.modules ?? {};
  const paths = new Set([...Object.keys(baseModules), ...Object.keys(headModules)]);
  const changes: ModuleChange[] = [];
  for (const path of paths) {
    const base = baseModules[path] ?? 0;
    const head = headModules[path] ?? 0;
    if (base !== head) {
      changes.push({ path, base, head, delta: head - base });
    }
  }
  return changes.sort(
    (left, right) => Math.abs(right.delta) - Math.abs(left.delta) || left.path.localeCompare(right.path),
  );
}

export function formatBytes(bytes: number): string {
  const absolute = Math.abs(bytes);
  if (absolute < 1024) {
    return `${bytes} B`;
  }
  return `${(bytes / 1024).toFixed(2)} KB`;
}

export function formatDelta(bytes: number | null): string {
  if (bytes == null) {
    return '';
  }
  if (bytes === 0) {
    return '0 B';
  }
  return `${bytes > 0 ? '+' : '−'}${formatBytes(Math.abs(bytes))}`;
}

export function formatPercent(percent: number | null): string {
  if (percent == null) {
    return '';
  }
  if (percent === 0) {
    return '0%';
  }
  const rounded = Math.abs(percent) < 0.01 ? '<0.01' : Math.abs(percent).toFixed(2);
  return `${percent > 0 ? '+' : '−'}${rounded}%`;
}

export function shortSha(sha: string): string {
  return sha.slice(0, 7);
}

/**
 * The URL if it is safe to link to, otherwise undefined. A report downloaded from a fork's CI run
 * can contain anything, such as a `javascript:` URL, which would run in the page that shows the link.
 */
export function getWebUrl(url: unknown): string | undefined {
  return typeof url === 'string' && /^https?:\/\//i.test(url) ? url : undefined;
}

/** Marks the PR comment, so that later runs update it instead of adding another one. */
export const COMMENT_MARKER = '<!-- recharts-bundle-size-report -->';

function escapeMarkdown(text: string): string {
  return text.replace(/[|`*_[\]<>]/g, character => `\\${character}`);
}

function markdownRow(row: BundleComparison): string {
  const base = getSize(row.base, 'gzipBytes');
  const head = getSize(row.head, 'gzipBytes');
  const status = getStatus(row, 'gzipBytes');
  let change: string;
  if (status === 'added') {
    change = 'new';
  } else if (status === 'removed') {
    change = 'removed';
  } else {
    const delta = getDelta(row, 'gzipBytes');
    change = delta === 0 ? '—' : `**${formatDelta(delta)}** (${formatPercent(getDeltaPercent(row, 'gzipBytes'))})`;
  }
  return `| ${escapeMarkdown(row.name)} | ${base == null ? '' : formatBytes(base)} | ${head == null ? '' : formatBytes(head)} | ${change} |`;
}

/** The label and the short hash, which labels of commits already contain. */
function describeSnapshot(snapshot: BundleSnapshot): string {
  const sha = shortSha(snapshot.sha);
  return snapshot.label.includes(sha)
    ? escapeMarkdown(snapshot.label)
    : `\`${sha}\` (${escapeMarkdown(snapshot.label)})`;
}

/** The PR comment and job summary, in GitHub-flavored markdown. */
export function renderMarkdownSummary(report: BundleReport): string {
  const rows = compareSnapshots(report.head, report.base);
  const lines: string[] = [COMMENT_MARKER, '### Bundle size', ''];
  const link = report.reportUrl == null ? '' : ` [Open the full report](${report.reportUrl}).`;

  if (report.base == null) {
    lines.push(
      `Minified and gzipped sizes of ${rows.length} example bundles at \`${shortSha(report.head.sha)}\`.${link}`,
      '',
      '| Bundle | Size |',
      '| --- | ---: |',
      ...rows.map(row => `| ${escapeMarkdown(row.name)} | ${formatBytes(row.head?.gzipBytes ?? 0)} |`),
    );
    return `${lines.join('\n')}\n`;
  }

  const counts: Record<BundleStatus, number> = { added: 0, removed: 0, bigger: 0, smaller: 0, unchanged: 0 };
  rows.forEach(row => {
    counts[getStatus(row, 'gzipBytes')] += 1;
  });
  const changed = rows
    .filter(row => getStatus(row, 'gzipBytes') !== 'unchanged')
    .sort((left, right) => Math.abs(getDelta(right, 'gzipBytes') ?? 0) - Math.abs(getDelta(left, 'gzipBytes') ?? 0));

  const parts = [
    counts.bigger > 0 ? `${counts.bigger} bigger` : null,
    counts.smaller > 0 ? `${counts.smaller} smaller` : null,
    counts.added > 0 ? `${counts.added} new` : null,
    counts.removed > 0 ? `${counts.removed} removed` : null,
    counts.unchanged > 0 ? `${counts.unchanged} unchanged` : null,
  ].filter(part => part != null);

  lines.push(
    `From ${describeSnapshot(report.base)} (before) to ${describeSnapshot(report.head)} (after): ${parts.join(', ')}. Sizes are minified and gzipped.${link}`,
    '',
  );

  const tableHeader = [
    `| Bundle | ${escapeMarkdown(report.base.label)} (before) | ${escapeMarkdown(report.head.label)} (after) | Change |`,
    '| --- | ---: | ---: | ---: |',
  ];

  if (changed.length > 0) {
    lines.push(...tableHeader, ...changed.map(markdownRow), '');
  } else {
    lines.push('No bundle changed size.', '');
  }

  lines.push(
    `<details><summary>All ${rows.length} bundles</summary>`,
    '',
    ...tableHeader,
    ...rows.map(markdownRow),
    '',
    '</details>',
  );
  return `${lines.join('\n')}\n`;
}

/** What is known about a fork's pull request from GitHub itself, as opposed to from the report its CI run made. */
export type ForkPullRequest = {
  /** `owner/name` of the repository the pull request is against. */
  readonly repository: string;
  readonly number: number;
  readonly headSha: string;
  readonly baseRef: string;
  /** The workflow run that measured the bundles, and its artifact with the report. */
  readonly runId: number;
  readonly artifactId: number;
};

const MAX_BUNDLES = 200;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value != null && !Array.isArray(value);
}

function parseSize(value: unknown): number {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 0) {
    throw new Error('A bundle size is not a non-negative integer.');
  }
  return value;
}

function parseBundle(value: unknown): BundleMeasurement {
  // Names end up in a comment, so nothing that could make a link, a mention or HTML out of them.
  if (!isRecord(value) || typeof value.name !== 'string' || !/^[\w.-]{1,100}$/.test(value.name)) {
    throw new Error('A bundle has no valid name.');
  }
  return {
    name: value.name,
    file: '',
    minifiedBytes: parseSize(value.minifiedBytes),
    gzipBytes: parseSize(value.gzipBytes),
    modules: {},
  };
}

function parseSnapshot(value: unknown, label: string, sha: unknown): BundleSnapshot {
  if (!isRecord(value) || !Array.isArray(value.bundles) || value.bundles.length > MAX_BUNDLES) {
    throw new Error(`The report has no valid list of bundles for ${label}.`);
  }
  if (typeof sha !== 'string' || !/^[0-9a-f]{40}$/.test(sha)) {
    throw new Error(`The report has no valid commit hash for ${label}.`);
  }
  return { label, sha, generatedAt: '', bundles: value.bundles.map(parseBundle) };
}

/**
 * The PR comment for a pull request from a fork, whose report is not published.
 *
 * The fork's CI run made the report, so it can contain anything. This runs with permission to comment,
 * so it takes only sizes, bundle names and the base commit hash from the report, after checking them.
 */
export function renderForkComment(untrustedReport: unknown, pullRequest: ForkPullRequest): string {
  if (!isRecord(untrustedReport) || untrustedReport.schemaVersion !== 1) {
    throw new Error('Not a bundle report of a known version.');
  }
  const { head, base } = untrustedReport;
  const { repository, number, headSha, baseRef, runId, artifactId } = pullRequest;
  const summary = renderMarkdownSummary({
    schemaVersion: 1,
    head: parseSnapshot(head, `PR #${number}`, headSha),
    base: base == null ? null : parseSnapshot(base, baseRef, isRecord(base) ? base.sha : undefined),
  });
  const artifactUrl = `https://github.com/${repository}/actions/runs/${runId}/artifacts/${artifactId}`;

  return `${summary}
Reports of pull requests from forks are not published. To see the full report, [download it](${artifactUrl}), or run this in your Recharts checkout:

\`\`\`sh
dir=$(mktemp -d)
gh run download ${runId} --repo ${repository} --name bundle-report --dir "$dir"
mkdir -p bundle-report/data
cp "$dir/report.json" bundle-report/data/
npm run bundle-report:dev
\`\`\`

Then open http://localhost:3200. The download expires after 14 days.
`;
}
