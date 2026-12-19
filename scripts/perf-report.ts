/**
 * Perf report
 *
 * Measures how much CPU time charts take to render and to interact with, in a real browser, on two sides:
 * the head and the base. By default the head is this checkout, uncommitted changes included, and the base is
 * where it forked from main. The charts and interactions are in perf-report/src/scenarios.tsx.
 *
 * Times depend on the computer and on what else it is doing, so both sides are always measured in the same
 * run, taking turns, and only their difference means something. Both run the scenarios of this checkout.
 *
 * Usage:
 *   npm run perf-report                                  compare with where this branch forked from origin/main
 *   npm run perf-report -- --filter bar                  only the scenarios with "bar" in their name
 *   npm run perf-report -- --filter zoom,brush           several filters: a scenario has to match one of them
 *   npm run perf-report -- --points 500,5000             other amounts of data, default 2000
 *   npm run perf-report -- --base <ref>                  compare with any commit
 *   npm run perf-report -- --base <ref> --head <ref>     compare two commits, ignoring the src of this checkout
 *   npm run perf-report -- --no-base                     only measure this checkout
 *
 * <ref> is anything git understands: a commit hash, a branch, a tag such as v3.11.0.
 *
 * Options:
 *   --repeats <n>   runs per scenario and side, default 5. More runs find smaller changes
 *   --skip-build    use the existing es6 build of this checkout instead of rebuilding it
 *   --out <dir>     output folder, default perf-report/data
 *
 * Output: <out>/report.json with every run, and <out>/summary.md. Exits with an error when a scenario fails
 * on the head, but never because it got slower.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { chromium, type Browser } from 'playwright';
import { build } from 'vite';
import '../perf-report/src/page.ts';
import {
  compareScenario,
  formatChange,
  formatValue,
  getErrors,
  getMetricName,
  renderMarkdownSummary,
  type PerfReport,
  type PerfResult,
  type PerfSample,
  type PerfScenarioReport,
} from '../perf-report/src/report.ts';
import { describeCommit, git, repoRoot, resolveCommit, resolveDefaultBase, run, withBuiltCommit } from './checkouts.ts';

const pageDirectory = path.join(repoRoot, 'perf-report', 'src');
const cacheDirectory = path.join(repoRoot, 'node_modules', '.cache', 'perf-report');

const DEFAULT_POINTS = '2000';
const DEFAULT_REPEATS = '5';

/** Steps that are not measured, so that the browser has compiled the code that runs in the measured ones. */
const WARM_UP_STEPS = 4;
const MEASURED_STEPS = 10;

type Side = { readonly sha: string; readonly label: string; readonly pageFile: string };

/** Bundles the scenarios with the es6 build in `packageRoot`, the way an app would ship them. */
async function buildPage(packageRoot: string, outputDirectory: string): Promise<string> {
  const rechartsEntry = path.join(packageRoot, 'es6', 'index.js');
  if (!fs.existsSync(rechartsEntry)) {
    throw new Error(`${packageRoot} has no es6 build. Run npm run build-es6 there first.`);
  }
  await build({
    root: pageDirectory,
    configFile: false,
    logLevel: 'error',
    mode: 'production',
    resolve: {
      alias: { recharts: rechartsEntry },
      // A commit with its own node_modules must not bring a second React.
      dedupe: ['react', 'react-dom'],
    },
    build: {
      outDir: outputDirectory,
      emptyOutDir: true,
      rollupOptions: {
        input: path.join(pageDirectory, 'main.tsx'),
        // An older base can miss an export. Only the scenarios that use it fail then, not the whole bundle.
        shimMissingExports: true,
        output: { format: 'iife', entryFileNames: 'page.js' },
      },
    },
  });
  const pageFile = path.join(outputDirectory, 'index.html');
  fs.writeFileSync(
    pageFile,
    '<!doctype html><html lang="en"><body style="margin:0"><script src="page.js"></script></body></html>',
  );
  return pageFile;
}

/** Everything in this checkout that goes into the page of another commit. */
function getPageHash(): string {
  const hash = crypto.createHash('sha256');
  const pageFiles = fs.readdirSync(pageDirectory).map(file => path.join(pageDirectory, file));
  [...pageFiles, path.join(repoRoot, 'scripts', 'perf-report.ts'), path.join(repoRoot, 'package-lock.json')]
    .sort()
    .forEach(file => hash.update(fs.readFileSync(file)));
  return hash.digest('hex').slice(0, 12);
}

/** Only the page is cached, never the times: those have to come from the same run as the other side. */
async function getCommitPage(sha: string, label: string): Promise<string> {
  const outputDirectory = path.join(cacheDirectory, `${sha}-${getPageHash()}`);
  // It is written last, so it exists only when the rest does.
  const cachedPage = path.join(outputDirectory, 'index.html');
  if (fs.existsSync(cachedPage)) {
    console.log(`Using the cached build of ${label} (${sha.slice(0, 7)}).`);
    return cachedPage;
  }
  return withBuiltCommit(sha, label, packageRoot => buildPage(packageRoot, outputDirectory));
}

async function launchBrowser(): Promise<Browser> {
  const options = {
    // Do not wait for the display: steps follow each other as fast as they are done.
    args: ['--disable-frame-rate-limit', '--disable-gpu-vsync'],
  };
  if (fs.existsSync(chromium.executablePath())) {
    return chromium.launch(options);
  }
  try {
    return await chromium.launch({ ...options, channel: 'chrome' });
  } catch (error) {
    throw new Error('Found neither the Chromium of Playwright nor Chrome. Run npx playwright install chromium.', {
      cause: error,
    });
  }
}

async function measureOnce(browser: Browser, side: Side, scenario: string, points: number): Promise<PerfSample> {
  const page = await browser.newPage({ viewport: { width: 900, height: 600 } });
  const pageErrors: Error[] = [];
  page.on('pageerror', error => pageErrors.push(error));
  try {
    await page.goto(pathToFileURL(side.pageFile).href);
    const devTools = await page.context().newCDPSession(page);
    await devTools.send('Performance.enable');
    /** The CPU time that the main thread of the page has used so far, in milliseconds. */
    const readCpuTime = async (): Promise<number> => {
      const { metrics } = await devTools.send('Performance.getMetrics');
      const taskDuration = metrics.find(({ name }) => name === 'TaskDuration');
      if (taskDuration == null) {
        throw new Error('The browser does not report TaskDuration.');
      }
      return taskDuration.value * 1000;
    };

    const beforeMount = await readCpuTime();
    await page.evaluate(([name, count]) => window.perfPage.mount(name, count), [scenario, points] as const);
    const mountMs = (await readCpuTime()) - beforeMount;

    let stepMs: number | null = null;
    if (await page.evaluate(() => window.perfPage.prepare())) {
      await page.evaluate(count => window.perfPage.step(count), WARM_UP_STEPS);
      // Otherwise the garbage of the first render is collected during some of the steps.
      await devTools.send('HeapProfiler.collectGarbage');
      const beforeSteps = await readCpuTime();
      await page.evaluate(count => window.perfPage.step(count), MEASURED_STEPS);
      stepMs = ((await readCpuTime()) - beforeSteps) / MEASURED_STEPS;
    }
    const elements = await page.evaluate(() => window.perfPage.countElements());
    if (pageErrors[0] != null) {
      throw pageErrors[0];
    }
    return { mountMs, stepMs, elements };
  } catch (error) {
    // An error from the chart says more than what went wrong because of it.
    throw pageErrors[0] ?? error;
  } finally {
    await page.close();
  }
}

/** The first line, without the prefix that Playwright adds. */
function describeError(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  return (message.split('\n')[0] ?? '').replace(/^page\.evaluate: (Error: )?/, '');
}

async function measureScenario(
  browser: Browser,
  head: Side,
  base: Side | null,
  name: string,
  points: number,
  repeats: number,
): Promise<PerfScenarioReport> {
  const sides = base == null ? [head] : [base, head];
  const samples = new Map<Side, PerfSample[]>(sides.map(side => [side, []]));
  const errors = new Map<Side, string>();
  for (let repeat = 0; repeat < repeats; repeat++) {
    // Take turns, and take turns in who goes first, so that a computer that gets slower hits both sides the same.
    for (const side of repeat % 2 === 0 ? sides : [...sides].reverse()) {
      if (!errors.has(side)) {
        try {
          samples.get(side)?.push(await measureOnce(browser, side, name, points));
        } catch (error) {
          errors.set(side, describeError(error));
        }
      }
    }
  }
  const getResult = (side: Side): PerfResult => {
    const error = errors.get(side);
    return error == null ? { samples: samples.get(side) ?? [] } : { error };
  };
  return { name, points, head: getResult(head), base: base == null ? null : getResult(base) };
}

function parsePositiveIntegers(option: string, value: string): number[] {
  return value.split(',').map(part => {
    const number = Number(part);
    if (!Number.isInteger(number) || number <= 0) {
      throw new Error(`--${option} needs whole numbers above 0, got "${value}".`);
    }
    return number;
  });
}

function printComparison(report: PerfReport): void {
  console.table(
    report.scenarios.flatMap(compareScenario).map(row => ({
      scenario: row.scenario,
      points: row.points,
      metric: getMetricName(row.metric),
      ...(report.base == null ? {} : { [report.base.label]: formatValue(row.metric, row.base) }),
      [report.head.label]: formatValue(row.metric, row.head),
      ...(report.base == null
        ? {}
        : { change: formatChange(row.changePercent), verdict: row.verdict === 'same' ? '' : row.verdict }),
    })),
  );
}

async function main(): Promise<void> {
  const { values } = parseArgs({
    options: {
      base: { type: 'string' },
      head: { type: 'string' },
      'no-base': { type: 'boolean', default: false },
      'skip-build': { type: 'boolean', default: false },
      filter: { type: 'string' },
      points: { type: 'string', default: DEFAULT_POINTS },
      repeats: { type: 'string', default: DEFAULT_REPEATS },
      out: { type: 'string' },
    },
  });
  if (values.base != null && values['no-base']) {
    throw new Error('Pass either --base or --no-base, not both.');
  }
  if (values.head != null && values['skip-build']) {
    throw new Error('--skip-build is about this checkout, which --head leaves out.');
  }
  const pointCounts = parsePositiveIntegers('points', values.points);
  const [repeats, ...moreRepeats] = parsePositiveIntegers('repeats', values.repeats);
  if (repeats == null || moreRepeats.length > 0) {
    throw new Error('--repeats needs one number.');
  }
  const filters = values.filter?.split(',');
  const outputDirectory = path.resolve(values.out ?? path.join(repoRoot, 'perf-report', 'data'));

  const getCommitSide = async (ref: string, label?: string): Promise<Side> => {
    const sha = resolveCommit(ref);
    const sideLabel = label ?? describeCommit(sha);
    return { sha, label: sideLabel, pageFile: await getCommitPage(sha, sideLabel) };
  };

  let head: Side;
  if (values.head != null) {
    head = await getCommitSide(values.head, 'head');
  } else {
    if (!values['skip-build']) {
      run('npm', ['run', 'build-es6'], repoRoot);
    }
    const pageFile = await buildPage(repoRoot, path.join(cacheDirectory, 'head'));
    head = { sha: git(['rev-parse', 'HEAD']), label: 'this branch', pageFile };
  }
  let base: Side | null = null;
  if (!values['no-base']) {
    base = values.base == null ? await getCommitSide(resolveDefaultBase(), 'main') : await getCommitSide(values.base);
  }

  const browser = await launchBrowser();
  const scenarioReports: PerfScenarioReport[] = [];
  const browserName = `${browser.browserType().name()} ${browser.version()}`;
  try {
    const listPage = await browser.newPage();
    await listPage.goto(pathToFileURL(head.pageFile).href);
    const allNames = await listPage.evaluate(() => window.perfPage.list());
    await listPage.close();
    const names = allNames.filter(name => filters == null || filters.some(filter => name.includes(filter)));
    if (names.length === 0) {
      throw new Error(`No scenario matches "${values.filter}". There are: ${allNames.join(', ')}.`);
    }
    for (const points of pointCounts) {
      for (const name of names) {
        console.log(`Measuring ${name} with ${points} points...`);
        scenarioReports.push(await measureScenario(browser, head, base, name, points, repeats));
      }
    }
  } finally {
    await browser.close();
  }

  const report: PerfReport = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    browser: browserName,
    head: { sha: head.sha, label: head.label },
    base: base == null ? null : { sha: base.sha, label: base.label },
    scenarios: scenarioReports,
  };
  fs.mkdirSync(outputDirectory, { recursive: true });
  fs.writeFileSync(path.join(outputDirectory, 'report.json'), JSON.stringify(report, null, 2));
  fs.writeFileSync(path.join(outputDirectory, 'summary.md'), renderMarkdownSummary(report));

  printComparison(report);
  getErrors(report).forEach(error => console.error(`Could not run ${error}`));
  const relativeOutput = path.relative(process.cwd(), outputDirectory) || '.';
  console.log(`Wrote ${relativeOutput}/report.json and ${relativeOutput}/summary.md.`);
  if (report.scenarios.some(scenario => 'error' in scenario.head)) {
    process.exitCode = 1;
  }
}

main().catch(error => {
  console.error('Perf report failed:', error);
  process.exit(1);
});
