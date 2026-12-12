import { useEffect, useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, LabelList, Legend, Tooltip, XAxis, YAxis, autoPalette } from 'recharts';
import BundleSizeTreemap from '../../www/src/docs/exampleComponents/TreeMap/BundleSizeTreemap';
import BundleSizeSunburst from '../../www/src/docs/exampleComponents/SunburstChart/BundleSizeSunburst';
import {
  compareSnapshots,
  formatBytes,
  formatDelta,
  formatPercent,
  getDelta,
  getDeltaPercent,
  getModuleChanges,
  getSize,
  getStatus,
  getWebUrl,
  shortSha,
  type BundleComparison,
  type BundleReport,
  type BundleSnapshot,
  type BundleStatus,
  type SizeMetric,
} from './report.ts';
import { toVisualizationEntry } from './visualizationEntry.ts';

type LoadState =
  | { readonly status: 'loading' }
  | { readonly status: 'error' }
  | { readonly status: 'ready'; readonly report: BundleReport };

const METRICS: ReadonlyArray<SizeMetric> = ['gzipBytes', 'minifiedBytes'];

const metricLabels: Record<SizeMetric, string> = {
  gzipBytes: 'Minified + gzip',
  minifiedBytes: 'Minified',
};

/* Status colors for growth and shrinkage. Each also has a word next to it, so color is never the only cue. */
const biggerColor = autoPalette[6];
const smallerColor = autoPalette[7];

const statusLabels: Record<BundleStatus, string> = {
  added: 'new',
  removed: 'removed',
  bigger: 'bigger',
  smaller: 'smaller',
  unchanged: 'unchanged',
};

const BAR_ROW_HEIGHT = 26;
const CATEGORY_AXIS_WIDTH = 230;
const VALUE_AXIS_HEIGHT = 56;
const DATA_LABEL_FONT_SIZE = 11;
const CHART_MARGIN = { top: 0, left: 24, right: 24, bottom: 0 };
/** Data labels are text, so they wear the text color, not the color of their series. */
const DATA_LABEL_COLOR = 'var(--color-text-muted)';

/** Tick steps in bytes that read as round numbers in B and KB. */
const BYTE_TICK_STEPS = [64, 128, 256, 512, 1024, 2048, 5120, 10240, 20480, 40960, 102400];

/**
 * Ticks for a value axis of bytes, on round numbers of B or KB. The axis reaches a little past the longest bar,
 * so that the data label at the end of the bar fits.
 */
function getByteTicks(values: ReadonlyArray<number>): number[] {
  const low = Math.min(0, ...values) * 1.2;
  const high = Math.max(0, ...values) * 1.2;
  const step = BYTE_TICK_STEPS.find(candidate => (high - low) / candidate <= 7) ?? 102400;
  const ticks: number[] = [];
  for (let tick = Math.floor(low / step) * step; tick <= Math.ceil(high / step) * step; tick += step) {
    ticks.push(tick);
  }
  return ticks;
}

function getTickDomain(ticks: ReadonlyArray<number>): [number, number] {
  return [ticks[0] ?? 0, ticks[ticks.length - 1] ?? 0];
}

const bundleAxisLabel = { value: 'Example bundle', angle: -90, position: 'left' as const, offset: 4 };

function valueAxisLabel(value: string) {
  return { value, position: 'insideBottom' as const, offset: 6 };
}

function formatLabelBytes(value: unknown): string {
  return value == null ? '' : formatBytes(Number(value));
}

function formatLabelDelta(value: unknown): string {
  return value == null ? '' : formatDelta(Number(value));
}

/** Axis ticks need less precision than the tooltip and the table. */
function formatAxisBytes(bytes: number): string {
  if (Math.abs(bytes) < 1024) {
    return formatDelta(Math.round(bytes)).replace('+', '');
  }
  const kilobytes = (Math.abs(bytes) / 1024).toFixed(1).replace(/\.0$/, '');
  return `${bytes < 0 ? '−' : ''}${kilobytes} KB`;
}

/*
 * Every comparison goes from the base (before) to the head (after): a change is after minus before.
 * The page says so wherever it shows the two sides, because labels such as two versions do not tell the order.
 */
function beforeLabel(report: BundleReport): string {
  return `${report.base?.label ?? ''} (before)`;
}

function afterLabel(report: BundleReport): string {
  return report.base == null ? report.head.label : `${report.head.label} (after)`;
}

/** Axis label: the example's name without the chart type folder, which the example name repeats anyway. */
function shortBundleName(name: string): string {
  const separator = name.indexOf('-');
  return separator === -1 ? name : name.slice(separator + 1);
}

function useReport(): LoadState {
  const [state, setState] = useState<LoadState>({ status: 'loading' });
  useEffect(() => {
    // Revalidate every time: the file is replaced on each run, and GitHub Pages caches it for minutes.
    fetch('./report.json', { cache: 'no-cache' })
      .then(response => {
        if (!response.ok) {
          throw new Error(response.statusText);
        }
        return response.json();
      })
      .then((report: BundleReport) => setState({ status: 'ready', report }))
      .catch(() => setState({ status: 'error' }));
  }, []);
  return state;
}

function useSelectedBundle(rows: ReadonlyArray<BundleComparison>): [string | undefined, (name: string) => void] {
  const readHash = () => {
    try {
      return decodeURIComponent(window.location.hash.slice(1)) || undefined;
    } catch {
      // A malformed link, such as #%E0: fall back to the first bundle.
      return undefined;
    }
  };
  const [selected, setSelected] = useState<string | undefined>(readHash);
  useEffect(() => {
    // A pasted or edited link changes only the hash, which does not reload the page.
    const onHashChange = () => setSelected(readHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  const select = (name: string) => {
    setSelected(name);
    window.history.replaceState(null, '', `#${encodeURIComponent(name)}`);
  };
  const exists = rows.some(row => row.name === selected);
  return [exists ? selected : rows[0]?.name, select];
}

function formatSize(bytes: number | null): string {
  return bytes == null ? '–' : formatBytes(bytes);
}

function StatusBadge({ status }: { readonly status: BundleStatus }) {
  return <span className={`badge badge-${status}`}>{statusLabels[status]}</span>;
}

function SummaryCards({
  report,
  rows,
  metric,
}: {
  readonly report: BundleReport;
  readonly rows: ReadonlyArray<BundleComparison>;
  readonly metric: SizeMetric;
}) {
  if (report.base == null) {
    const sizes = rows.map(row => getSize(row.head, metric) ?? 0);
    return (
      <div className="cards">
        <div className="card">
          <span className="card-label">Bundles</span>
          <span className="card-value">{rows.length}</span>
        </div>
        <div className="card">
          <span className="card-label">Smallest</span>
          <span className="card-value">{formatBytes(Math.min(...sizes))}</span>
        </div>
        <div className="card">
          <span className="card-label">Largest</span>
          <span className="card-value">{formatBytes(Math.max(...sizes))}</span>
        </div>
      </div>
    );
  }
  const counts = { bigger: 0, smaller: 0, unchanged: 0, added: 0, removed: 0 };
  rows.forEach(row => {
    counts[getStatus(row, metric)] += 1;
  });
  const deltas = rows.map(row => getDelta(row, metric) ?? 0);
  const largestIncrease = Math.max(0, ...deltas);
  const largestDecrease = Math.min(0, ...deltas);
  return (
    <div className="cards">
      <div className="card">
        <span className="card-label">Bigger in {report.head.label}</span>
        <span className="card-value">{counts.bigger}</span>
        <span className="card-detail">
          {largestIncrease === 0 ? '\u00a0' : `largest ${formatDelta(largestIncrease)}`}
        </span>
      </div>
      <div className="card">
        <span className="card-label">Smaller in {report.head.label}</span>
        <span className="card-value">{counts.smaller}</span>
        <span className="card-detail">
          {largestDecrease === 0 ? '\u00a0' : `largest ${formatDelta(largestDecrease)}`}
        </span>
      </div>
      <div className="card">
        <span className="card-label">Unchanged</span>
        <span className="card-value">{counts.unchanged}</span>
        <span className="card-detail">of {rows.length} bundles</span>
      </div>
      {counts.added + counts.removed > 0 ? (
        <div className="card">
          <span className="card-label">New / removed</span>
          <span className="card-value">
            {counts.added} / {counts.removed}
          </span>
        </div>
      ) : null}
    </div>
  );
}

function SizeChart({
  report,
  rows,
  metric,
  onSelect,
}: {
  readonly report: BundleReport;
  readonly rows: ReadonlyArray<BundleComparison>;
  readonly metric: SizeMetric;
  readonly onSelect: (name: string) => void;
}) {
  const data = rows.map(row => ({ name: row.name, base: getSize(row.base, metric), head: getSize(row.head, metric) }));
  const barCount = report.base == null ? 1 : 2;
  const ticks = getByteTicks(data.flatMap(row => [row.base ?? 0, row.head ?? 0]));
  return (
    <BarChart
      layout="vertical"
      data={data}
      responsive
      style={{ width: '100%', height: rows.length * BAR_ROW_HEIGHT * barCount * 0.75 + 100 }}
      margin={CHART_MARGIN}
      barGap={2}
    >
      <CartesianGrid horizontal={false} />
      <XAxis
        type="number"
        domain={getTickDomain(ticks)}
        ticks={ticks}
        tickFormatter={value => formatAxisBytes(Number(value))}
        height={VALUE_AXIS_HEIGHT}
        label={valueAxisLabel(`${metricLabels[metric]} size`)}
      />
      <YAxis
        type="category"
        dataKey="name"
        width={CATEGORY_AXIS_WIDTH}
        interval={0}
        tickFormatter={shortBundleName}
        label={bundleAxisLabel}
      />
      <Tooltip formatter={value => formatBytes(Number(value))} />
      {report.base == null ? null : (
        <Bar
          dataKey="base"
          name={beforeLabel(report)}
          radius={[0, 4, 4, 0]}
          onClick={(_, index) => onSelect(data[index]?.name ?? '')}
          cursor="pointer"
        >
          <LabelList
            position="right"
            fontSize={DATA_LABEL_FONT_SIZE}
            fill={DATA_LABEL_COLOR}
            formatter={formatLabelBytes}
          />
        </Bar>
      )}
      <Bar
        dataKey="head"
        name={afterLabel(report)}
        radius={[0, 4, 4, 0]}
        onClick={(_, index) => onSelect(data[index]?.name ?? '')}
        cursor="pointer"
      >
        <LabelList
          position="right"
          fontSize={DATA_LABEL_FONT_SIZE}
          fill={DATA_LABEL_COLOR}
          formatter={formatLabelBytes}
        />
      </Bar>
      {/* One series needs no legend: the heading names it. */}
      {report.base == null ? null : <Legend position="top" />}
    </BarChart>
  );
}

function ChangeChart({
  report,
  rows,
  metric,
  onSelect,
}: {
  readonly report: BundleReport;
  readonly rows: ReadonlyArray<BundleComparison>;
  readonly metric: SizeMetric;
  readonly onSelect: (name: string) => void;
}) {
  const data = rows
    .map(row => ({ name: row.name, delta: getDelta(row, metric) ?? 0, percent: getDeltaPercent(row, metric) }))
    .filter(row => row.delta !== 0)
    .sort((left, right) => Math.abs(right.delta) - Math.abs(left.delta))
    .map(row => ({
      ...row,
      bigger: row.delta > 0 ? row.delta : null,
      smaller: row.delta < 0 ? row.delta : null,
    }));
  if (data.length === 0) {
    return <p className="empty">No bundle changed size.</p>;
  }
  const ticks = getByteTicks(data.map(row => row.delta));
  return (
    <BarChart
      layout="vertical"
      data={data}
      responsive
      style={{ width: '100%', height: data.length * BAR_ROW_HEIGHT + 100 }}
      margin={CHART_MARGIN}
      stackOffset="sign"
    >
      <CartesianGrid horizontal={false} />
      <XAxis
        type="number"
        domain={getTickDomain(ticks)}
        ticks={ticks}
        tickFormatter={value => formatAxisBytes(Number(value))}
        height={VALUE_AXIS_HEIGHT}
        label={valueAxisLabel(`Change in ${metricLabels[metric].toLowerCase()} size (after − before)`)}
      />
      <YAxis
        type="category"
        dataKey="name"
        width={CATEGORY_AXIS_WIDTH}
        interval={0}
        tickFormatter={shortBundleName}
        label={bundleAxisLabel}
      />
      <Tooltip
        formatter={(value, _name, item) => `${formatDelta(Number(value))} (${formatPercent(item.payload.percent)})`}
      />
      <Bar
        dataKey="bigger"
        name={`Bigger in ${report.head.label}`}
        stackId="change"
        fill={biggerColor}
        radius={[0, 4, 4, 0]}
        onClick={(_, index) => onSelect(data[index]?.name ?? '')}
        cursor="pointer"
      >
        <LabelList
          position="right"
          fontSize={DATA_LABEL_FONT_SIZE}
          fill={DATA_LABEL_COLOR}
          formatter={formatLabelDelta}
        />
      </Bar>
      <Bar
        dataKey="smaller"
        name={`Smaller in ${report.head.label}`}
        stackId="change"
        fill={smallerColor}
        radius={[4, 0, 0, 4]}
        onClick={(_, index) => onSelect(data[index]?.name ?? '')}
        cursor="pointer"
      >
        {/* "right" is the outer end of a bar in both directions: the left end of a negative one. */}
        <LabelList
          position="right"
          fontSize={DATA_LABEL_FONT_SIZE}
          fill={DATA_LABEL_COLOR}
          formatter={formatLabelDelta}
        />
      </Bar>
      <Legend position="top" />
    </BarChart>
  );
}

function BundleTable({
  report,
  rows,
  metric,
  selected,
  onSelect,
}: {
  readonly report: BundleReport;
  readonly rows: ReadonlyArray<BundleComparison>;
  readonly metric: SizeMetric;
  readonly selected: string | undefined;
  readonly onSelect: (name: string) => void;
}) {
  const compare = report.base != null;
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Bundle</th>
            {compare ? <th className="number">{beforeLabel(report)}</th> : null}
            <th className="number">{afterLabel(report)}</th>
            {compare ? (
              <>
                <th className="number">Change (after − before)</th>
                <th className="number">%</th>
                <th>Status</th>
              </>
            ) : null}
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row.name} className={row.name === selected ? 'selected' : undefined}>
              <td>
                <button type="button" className="link" onClick={() => onSelect(row.name)}>
                  {row.name}
                </button>
              </td>
              {compare ? <td className="number">{formatSize(getSize(row.base, metric))}</td> : null}
              <td className="number">{formatSize(getSize(row.head, metric))}</td>
              {compare ? (
                <>
                  <td className="number">{formatDelta(getDelta(row, metric))}</td>
                  <td className="number">{formatPercent(getDeltaPercent(row, metric))}</td>
                  <td>
                    <StatusBadge status={getStatus(row, metric)} />
                  </td>
                </>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ModuleChanges({ report, row }: { readonly report: BundleReport; readonly row: BundleComparison }) {
  const changes = useMemo(() => getModuleChanges(row), [row]);
  const [showAll, setShowAll] = useState(false);
  if (changes.length === 0) {
    return <p className="empty">No module changed size.</p>;
  }
  const visible = showAll ? changes : changes.slice(0, 20);
  return (
    <>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Module</th>
              <th className="number">{beforeLabel(report)}</th>
              <th className="number">{afterLabel(report)}</th>
              <th className="number">Change (after − before)</th>
            </tr>
          </thead>
          <tbody>
            {visible.map(change => (
              <tr key={change.path}>
                <td>
                  <code>{change.path}</code>
                  {change.base === 0 ? <StatusBadge status="added" /> : null}
                  {change.head === 0 ? <StatusBadge status="removed" /> : null}
                </td>
                <td className="number">{change.base === 0 ? '–' : formatBytes(change.base)}</td>
                <td className="number">{change.head === 0 ? '–' : formatBytes(change.head)}</td>
                <td className="number">{formatDelta(change.delta)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {changes.length > visible.length ? (
        <button type="button" className="secondary" onClick={() => setShowAll(true)}>
          Show all {changes.length} modules
        </button>
      ) : null}
    </>
  );
}

function BundleDetail({ report, row }: { readonly report: BundleReport; readonly row: BundleComparison }) {
  const [side, setSide] = useState<'head' | 'base'>('head');
  const snapshot = side === 'base' && report.base != null ? report.base : report.head;
  const measurement = (side === 'base' ? row.base : row.head) ?? row.head ?? row.base;
  const entry = useMemo(
    () => (measurement == null ? null : toVisualizationEntry(measurement, snapshot.generatedAt)),
    [measurement, snapshot.generatedAt],
  );
  return (
    <section className="panel" id="detail">
      <div className="panel-header">
        <div>
          <h2>{row.name}</h2>
          <p className="muted">
            <code>{row.file}</code>
          </p>
        </div>
        {report.base != null && row.base != null && row.head != null ? (
          <div className="segmented" role="group" aria-label="Which build to break down">
            <button type="button" aria-pressed={side === 'base'} onClick={() => setSide('base')}>
              {beforeLabel(report)}
            </button>
            <button type="button" aria-pressed={side === 'head'} onClick={() => setSide('head')}>
              {afterLabel(report)}
            </button>
          </div>
        ) : null}
      </div>
      {report.base != null ? (
        <>
          <h3>Modules that changed</h3>
          <p className="muted">
            Minified bytes of each module, from the bundle&apos;s source map. They add up to the bundle&apos;s minified
            size. Gzipped sizes cannot be split by module, because gzip compresses each part by referring back to
            earlier ones. (other) is code that rollup and terser add around the modules.
          </p>
          <ModuleChanges report={report} row={row} />
        </>
      ) : null}
      {entry == null ? null : (
        <>
          <h3>What is in the bundle</h3>
          <p className="muted">
            Minified bytes of each module. Drawn by the website&apos;s bundle size examples, rendered with this
            checkout&apos;s Recharts.
          </p>
          <div className="breakdown">
            <BundleSizeTreemap key={`treemap-${row.name}-${side}`} entry={entry} />
            <BundleSizeSunburst key={`sunburst-${row.name}-${side}`} entry={entry} />
          </div>
        </>
      )}
    </section>
  );
}

/** The package.json version, unless the label already says it. */
function versionNote(snapshot: BundleSnapshot): string {
  return snapshot.version == null || snapshot.label.includes(snapshot.version) ? '' : ` (version ${snapshot.version})`;
}

function CommitLink({ report }: { readonly report: BundleReport }) {
  const sha = <code>{shortSha(report.head.sha)}</code>;
  const url = getWebUrl(report.sourceUrl);
  return url == null ? sha : <a href={url}>{sha}</a>;
}

function Header({ report }: { readonly report: BundleReport }) {
  const title =
    report.base == null
      ? `Bundle size of ${report.head.label}`
      : `Bundle size: ${report.base.label} → ${report.head.label}`;
  return (
    <header>
      <h1>{title}</h1>
      {report.base == null ? (
        <p className="muted">
          <CommitLink report={report} />
          {versionNote(report.head)} · measured {new Date(report.head.generatedAt).toLocaleString()}
        </p>
      ) : (
        <>
          <dl className="direction">
            <div>
              <dt>Before</dt>
              <dd>
                {report.base.label}
                {report.base.label.includes(shortSha(report.base.sha)) ? null : (
                  <>
                    {' '}
                    <code>{shortSha(report.base.sha)}</code>
                  </>
                )}
                {versionNote(report.base)}
              </dd>
            </div>
            <div>
              <dt>After</dt>
              <dd>
                {report.head.label}
                {getWebUrl(report.sourceUrl) == null && report.head.label.includes(shortSha(report.head.sha)) ? null : (
                  <>
                    {' '}
                    <CommitLink report={report} />
                  </>
                )}
                {versionNote(report.head)}
              </dd>
            </div>
          </dl>
          <p className="muted">
            Every change is after minus before: “bigger” means bigger in {report.head.label} than in {report.base.label}
            . Measured {new Date(report.head.generatedAt).toLocaleString()}.
          </p>
        </>
      )}
      <p className="muted">
        Each bundle is a website example built like an app ships it: production mode, tree-shaken, minified, with
        Recharts&apos; dependencies but without React.
      </p>
    </header>
  );
}

function Report({ report }: { readonly report: BundleReport }) {
  const rows = useMemo(() => compareSnapshots(report.head, report.base), [report]);
  const [metric, setMetric] = useState<SizeMetric>('gzipBytes');
  const [selected, select] = useSelectedBundle(rows);
  const selectedRow = rows.find(row => row.name === selected);
  const selectAndScroll = (name: string) => {
    select(name);
    requestAnimationFrame(() => document.getElementById('detail')?.scrollIntoView({ behavior: 'smooth' }));
  };

  return (
    <main>
      <Header report={report} />
      <div className="toolbar">
        <div className="segmented" role="group" aria-label="Size">
          {METRICS.map(key => (
            <button key={key} type="button" aria-pressed={metric === key} onClick={() => setMetric(key)}>
              {metricLabels[key]}
            </button>
          ))}
        </div>
      </div>
      <SummaryCards report={report} rows={rows} metric={metric} />
      {report.base == null ? null : (
        <section className="panel">
          <h2>
            Change per bundle, from {report.base.label} to {report.head.label}
          </h2>
          <ChangeChart report={report} rows={rows} metric={metric} onSelect={selectAndScroll} />
        </section>
      )}
      <section className="panel">
        <h2>Size per bundle</h2>
        <SizeChart report={report} rows={rows} metric={metric} onSelect={selectAndScroll} />
      </section>
      <section className="panel">
        <h2>All bundles</h2>
        <BundleTable report={report} rows={rows} metric={metric} selected={selected} onSelect={selectAndScroll} />
      </section>
      {selectedRow == null ? null : <BundleDetail report={report} row={selectedRow} />}
    </main>
  );
}

export function App() {
  const state = useReport();
  if (state.status === 'loading') {
    return <main className="message">Loading…</main>;
  }
  if (state.status === 'error') {
    return (
      <main className="message">
        <h1>No report found</h1>
        <p>
          Run <code>npm run bundle-report</code> to measure the bundles, then reload.
        </p>
      </main>
    );
  }
  return <Report report={state.report} />;
}
