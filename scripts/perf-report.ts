/**
 * Perf report
 *
 * Measures how much CPU time charts take to render and to interact with, in a real browser, on two sides:
 * the head and the base. By default the head is this checkout, uncommitted changes included, and the base is
 * where it forked from main. The charts are stories of the visual regression gallery in test-vr/.
 * Which of them are measured, and what is done with them, is in perf-report/src/scenarios.ts.
 *
 * Times depend on the computer and on what else it is doing, so both sides are always measured in the same
 * run, taking turns, and only their difference means something. Both run the stories of this checkout.
 *
 * Usage:
 *   npm run perf-report                                  compare with where this branch forked from origin/main
 *   npm run perf-report -- --filter bar                  only the scenarios with "bar" in their name
 *   npm run perf-report -- --filter zoom,brush           several filters: a scenario has to match one of them
 *   npm run perf-report -- --points 500,5000             other amounts of data, default 2000
 *   npm run perf-report -- --story Treemap               any stories of the gallery with "Treemap" in their id
 *   npm run perf-report -- --story Treemap --interaction hover
 *   npm run perf-report -- --base <ref>                  compare with any commit
 *   npm run perf-report -- --base <ref> --head <ref>     compare two commits, ignoring the src of this checkout
 *   npm run perf-report -- --no-base                     only measure this checkout
 *
 * <ref> is anything git understands: a commit hash, a branch, a tag such as v3.11.0.
 *
 * Options:
 *   --interaction <name>   what to do with the stories that --story finds: none (default), hover, brush or pan
 *   --repeats <n>   runs per scenario and side, default 5. More runs are more reliable, fewer than 4 give no verdict
 *   --skip-build    use the existing es6 build of this checkout instead of rebuilding it
 *   --out <dir>     output folder, default perf-report/data
 *
 * Output: <out>/report.json with every run, and <out>/summary.md. Exits with an error when a scenario fails
 * on the head, but never because it got slower.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { chromium, type Browser, type Page } from 'playwright';
import { build, type Plugin } from 'vite';
import { interactions, type InteractionName } from '../perf-report/src/interactions.ts';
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
import { scenarios, type Scenario } from '../perf-report/src/scenarios.ts';
import { describeCommit, git, repoRoot, resolveCommit, resolveDefaultBase, run, withBuiltCommit } from './checkouts.ts';

const sourceDirectory = path.join(repoRoot, 'perf-report', 'src');
const cacheDirectory = path.join(repoRoot, 'node_modules', '.cache', 'perf-report');

const DEFAULT_POINTS = 2000;
const DEFAULT_REPEATS = '5';

/** Steps that are not measured, so that the browser has compiled the code that runs in the measured ones. */
const WARM_UP_STEPS = 4;
const MEASURED_STEPS = 10;

type Side = { readonly sha: string; readonly label: string; readonly pageDirectory: string };

/** Nothing listens here: `openPage` answers the requests from the files of one side. */
const PAGE_ORIGIN = 'http://perf-report.test';

/**
 * Stories import Recharts from `recharts`, or from `src` directly. This sends both to the es6 build in `packageRoot`,
 * so that the stories of this checkout run with the Recharts of either side.
 */
function resolveRechartsFrom(packageRoot: string): Plugin {
  const sourceRoot = path.join(repoRoot, 'src');
  const buildRoot = path.join(packageRoot, 'es6');
  const missingModule = '\0missing-in-recharts';
  return {
    name: 'resolve-recharts-from',
    enforce: 'pre',
    resolveId(source, importer) {
      if (source === 'recharts') {
        return path.join(buildRoot, 'index.js');
      }
      if (importer == null || !source.startsWith('.')) {
        return null;
      }
      const target = path.resolve(path.dirname(importer), source);
      if (target !== sourceRoot && !target.startsWith(sourceRoot + path.sep)) {
        return null;
      }
      const modulePath = path.join(buildRoot, path.relative(sourceRoot, target)).replace(/\.tsx?$/, '');
      const candidates = [`${modulePath}.js`, path.join(modulePath, 'index.js')];
      // An older base can miss a module. Only the stories that need it fail then, see shimMissingExports.
      return candidates.find(candidate => fs.existsSync(candidate)) ?? missingModule;
    },
    load: id => (id === missingModule ? 'export {}' : null),
  };
}

/** Bundles the gallery with the es6 build in `packageRoot`, the way an app would ship it. */
async function buildPage(packageRoot: string, outputDirectory: string): Promise<string> {
  if (!fs.existsSync(path.join(packageRoot, 'es6', 'index.js'))) {
    throw new Error(`${packageRoot} has no es6 build. Run npm run build-es6 there first.`);
  }
  // Vite prefers this over its `mode`, both for picking the build of React and for compiling JSX. Without it,
  // a NODE_ENV from the outside could end up in a cached page, and the other side would run another React.
  process.env.NODE_ENV = 'production';
  // Built elsewhere and moved at the end, so that an interrupted build never looks like a finished one.
  const temporaryDirectory = `${outputDirectory}.building-${process.pid}`;
  await build({
    root: sourceDirectory,
    configFile: false,
    logLevel: 'error',
    mode: 'production',
    plugins: [resolveRechartsFrom(packageRoot)],
    resolve: {
      // A commit with its own node_modules must not bring a second React.
      dedupe: ['react', 'react-dom', 'react-is'],
    },
    build: {
      outDir: temporaryDirectory,
      emptyOutDir: true,
      chunkSizeWarningLimit: Infinity,
      rollupOptions: {
        // An older base can miss an export. Only the stories that use it fail then, not the whole bundle.
        shimMissingExports: true,
      },
    },
  });
  fs.rmSync(outputDirectory, { recursive: true, force: true });
  fs.renameSync(temporaryDirectory, outputDirectory);
  return outputDirectory;
}

function getFiles(directory: string): string[] {
  return fs
    .readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => path.join(entry.parentPath, entry.name));
}

/** Changes whenever something in this checkout changes that goes into the page of another commit. */
function getPageHash(): string {
  const hash = crypto.createHash('sha256');
  [
    ...getFiles(sourceDirectory),
    ...getFiles(path.join(repoRoot, 'test-vr', 'gallery')),
    ...getFiles(path.join(repoRoot, 'test-vr', 'tests')),
    // Stories also show website examples and share their data with Storybook and the unit tests.
    ...getFiles(path.join(repoRoot, 'www', 'src')),
    ...getFiles(path.join(repoRoot, 'storybook', 'stories', 'data')),
    path.join(repoRoot, 'test', '_data.ts'),
    path.join(repoRoot, 'scripts', 'perf-report.ts'),
    path.join(repoRoot, 'package-lock.json'),
  ]
    .sort()
    .forEach(file => hash.update(file).update(fs.readFileSync(file)));
  return hash.digest('hex').slice(0, 12);
}

/** For the page of this checkout. Every run has its own, so that a second run cannot replace what the first one measures. */
function createTemporaryDirectory(): string {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'recharts-perf-'));
  process.on('exit', () => fs.rmSync(directory, { recursive: true, force: true }));
  return directory;
}

/** Only the page is cached, never the times: those have to come from the same run as the other side. */
async function getCommitPage(sha: string, label: string): Promise<string> {
  const outputDirectory = path.join(cacheDirectory, `${sha}-${getPageHash()}`);
  if (fs.existsSync(outputDirectory)) {
    console.log(`Using the cached build of ${label} (${sha.slice(0, 7)}).`);
    return outputDirectory;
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

async function openPage(browser: Browser, side: Side): Promise<Page> {
  const page = await browser.newPage({
    viewport: { width: 900, height: 600 },
    // Like the visual regression tests: turns off animations, unless a story asks for them. They would spread the
    // cost of a change over many frames, and how many depends on the speed of the computer.
    reducedMotion: 'reduce',
  });
  await page.route(`${PAGE_ORIGIN}/**`, route =>
    route.fulfill({ path: path.join(side.pageDirectory, new URL(route.request().url()).pathname) }),
  );
  await page.goto(`${PAGE_ORIGIN}/index.html`);
  return page;
}

async function measureOnce(
  browser: Browser,
  side: Side,
  { story, interaction }: Scenario,
  points: number | null,
): Promise<PerfSample> {
  const page = await openPage(browser, side);
  const pageErrors: Error[] = [];
  page.on('pageerror', error => pageErrors.push(error));
  try {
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

    await page.evaluate(id => window.perfPage.load(id), story);
    const beforeMount = await readCpuTime();
    await page.evaluate(([id, props]) => window.perfPage.mount(id, props), [
      story,
      points == null ? {} : { points },
    ] as const);
    const mountMs = (await readCpuTime()) - beforeMount;

    let stepMs: number | null = null;
    if (interaction !== 'none') {
      await page.evaluate(name => window.perfPage.prepare(name), interaction);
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

function getScenarioName({ story, interaction }: Scenario): string {
  return interaction === 'none' ? story : `${story} ${interaction}`;
}

async function measureScenario(
  browser: Browser,
  head: Side,
  base: Side | null,
  scenario: Scenario,
  points: number | null,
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
          samples.get(side)?.push(await measureOnce(browser, side, scenario, points));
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
  return {
    name: getScenarioName(scenario),
    points,
    head: getResult(head),
    base: base == null ? null : getResult(base),
  };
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

function isInteractionName(name: string): name is InteractionName {
  return Object.hasOwn(interactions, name);
}

/** Finds the listed scenarios that match, or any stories of the gallery. */
async function selectScenarios(
  browser: Browser,
  head: Side,
  filter: string | undefined,
  story: string | undefined,
  interaction: InteractionName,
): Promise<ReadonlyArray<Scenario>> {
  const matches = (text: string, search: string | undefined): boolean =>
    search == null || search.split(',').some(part => text.toLowerCase().includes(part.toLowerCase()));

  if (story == null) {
    const selected = scenarios.filter(scenario => matches(getScenarioName(scenario), filter));
    if (selected.length === 0) {
      throw new Error(`No scenario matches "${filter}". There are:\n${scenarios.map(getScenarioName).join('\n')}`);
    }
    return selected;
  }
  const page = await openPage(browser, head);
  const stories = await page.evaluate(() => window.perfPage.listStories());
  await page.close();
  const selected = stories.filter(id => matches(id, story));
  if (selected.length === 0) {
    throw new Error(`No story in test-vr/tests matches "${story}".`);
  }
  return selected.map(id => ({ story: id, interaction }));
}

function printComparison(report: PerfReport): void {
  console.table(
    report.scenarios.flatMap(compareScenario).map(row => ({
      scenario: row.scenario,
      points: row.points ?? '',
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
      story: { type: 'string' },
      interaction: { type: 'string' },
      points: { type: 'string' },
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
  if (values.filter != null && values.story != null) {
    throw new Error(
      'Pass either --filter, which searches the listed scenarios, or --story, which searches all stories.',
    );
  }
  if (values.interaction != null && values.story == null) {
    throw new Error('--interaction is about --story. The listed scenarios have their own.');
  }
  const interaction = values.interaction ?? 'none';
  if (!isInteractionName(interaction)) {
    throw new Error(`There is no interaction "${interaction}", only ${Object.keys(interactions).join(', ')}.`);
  }
  // Most stories have their own data and no `points` prop.
  const defaultPoints = values.story == null ? [DEFAULT_POINTS] : [null];
  const pointCounts = values.points == null ? defaultPoints : parsePositiveIntegers('points', values.points);
  const [repeats, ...moreRepeats] = parsePositiveIntegers('repeats', values.repeats);
  if (repeats == null || moreRepeats.length > 0) {
    throw new Error('--repeats needs one number.');
  }
  const outputDirectory = path.resolve(values.out ?? path.join(repoRoot, 'perf-report', 'data'));

  const getCommitSide = async (ref: string, label?: string): Promise<Side> => {
    const sha = resolveCommit(ref);
    const sideLabel = label ?? describeCommit(sha);
    return { sha, label: sideLabel, pageDirectory: await getCommitPage(sha, sideLabel) };
  };

  let head: Side;
  if (values.head != null) {
    head = await getCommitSide(values.head, 'head');
  } else {
    if (!values['skip-build']) {
      run('npm', ['run', 'build-es6'], repoRoot);
    }
    const pageDirectory = await buildPage(repoRoot, createTemporaryDirectory());
    head = { sha: git(['rev-parse', 'HEAD']), label: 'this branch', pageDirectory };
  }
  let base: Side | null = null;
  if (!values['no-base']) {
    base = values.base == null ? await getCommitSide(resolveDefaultBase(), 'main') : await getCommitSide(values.base);
  }

  const browser = await launchBrowser();
  const scenarioReports: PerfScenarioReport[] = [];
  const browserName = `${browser.browserType().name()} ${browser.version()}`;
  try {
    const selected = await selectScenarios(browser, head, values.filter, values.story, interaction);
    for (const points of pointCounts) {
      for (const scenario of selected) {
        console.log(`Measuring ${getScenarioName(scenario)}${points == null ? '' : ` with ${points} points`}...`);
        // `listStories` gives such an id to a module that failed to load on the head. The base has no story with that id,
        // so running it there would report a failure that is not real.
        const isFailedModule = scenario.story.endsWith('/*');
        scenarioReports.push(
          await measureScenario(browser, head, isFailedModule ? null : base, scenario, points, repeats),
        );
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
