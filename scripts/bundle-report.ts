/**
 * Bundle report
 *
 * Measures the tracked example bundles (see scripts/example-bundles.ts) on two sides, the head and the base,
 * and writes the data for the report app in bundle-report/ and a markdown summary for the PR comment.
 * By default the head is this checkout, uncommitted changes included, and the base is where it forked from main.
 *
 * A commit is checked out into a temporary git worktree, built, and measured with this checkout's
 * measuring code, so that both sides are measured the same way even when the code that measures them changed.
 * The worktree shares this checkout's node_modules when both have the same package-lock.json,
 * otherwise it installs its own. Measurements of commits are cached in node_modules/.cache/bundle-report.
 * Each side measures its own copy of the examples, so an example that a commit does not have is left out.
 *
 * Usage:
 *   npm run bundle-report                                compare with where this branch forked from origin/main
 *   npm run bundle-report -- --base <ref>                compare with any commit
 *   npm run bundle-report -- --base <ref> --head <ref>   compare two commits, ignoring this checkout
 *   npm run bundle-report -- --no-base                   only measure this checkout
 *   npm run bundle-report:dev                            view the report
 *
 * <ref> is anything git understands: a commit hash, a branch, a tag such as v3.11.0.
 *
 * Options:
 *   --skip-build         use the existing es6 build of this checkout instead of rebuilding it
 *   --head-sha <sha>     commit to show for this checkout, default HEAD. CI passes the PR's head commit,
 *                        because it measures a merge commit that nobody knows
 *   --head-label <text>  name of the head in the report, default "this branch",
 *                        or its package.json version and commit with --head
 *   --base-label <text>  name of the base in the report, default "main",
 *                        or its package.json version and commit with --base
 *   --report-url <url>   where the report is published, linked from the summary
 *   --source-url <url>   the PR or commit the report is about, linked from the report
 *   --out <dir>          output folder, default bundle-report/data
 *
 * Output: <out>/report.json for the app and <out>/summary.md for the PR comment.
 */
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import ts from 'typescript';
import {
  compareSnapshots,
  formatBytes,
  formatDelta,
  formatPercent,
  getDelta,
  getDeltaPercent,
  renderMarkdownSummary,
  type BundleMeasurement,
  type BundleReport,
  type BundleSnapshot,
} from '../bundle-report/src/report.ts';

const currentFile = fileURLToPath(import.meta.url);
const repoRoot = path.resolve(path.dirname(currentFile), '..');
const cacheDirectory = path.join(repoRoot, 'node_modules', '.cache', 'bundle-report');

/**
 * The files that decide how bundles are measured. A change to any of them invalidates cached measurements.
 * So does a change to package-lock.json, which pins rollup and terser, both of which the measurement runs from this checkout.
 */
const MEASURING_CODE = [
  'scripts/treeshaking.ts',
  'scripts/example-bundles.ts',
  'scripts/bundle-report.ts',
  'package-lock.json',
];

function run(command: string, args: ReadonlyArray<string>, cwd: string, env?: NodeJS.ProcessEnv): void {
  console.log(`$ ${command} ${args.join(' ')}${cwd === repoRoot ? '' : `  (in ${cwd})`}`);
  execFileSync(command, args, { cwd, stdio: 'inherit', env: env ?? process.env });
}

function git(args: ReadonlyArray<string>): string {
  return execFileSync('git', args, { cwd: repoRoot, encoding: 'utf-8' }).trim();
}

function tryGit(args: ReadonlyArray<string>): string | null {
  try {
    return git(args);
  } catch {
    return null;
  }
}

function readVersion(packageJson: string | null): string | undefined {
  if (packageJson == null) {
    return undefined;
  }
  const { version } = JSON.parse(packageJson);
  return typeof version === 'string' ? version : undefined;
}

const EXAMPLE_BUNDLES_FILE = 'scripts/example-bundles.ts';

/**
 * Reads the `TRACKED_EXAMPLES` list from the source of scripts/example-bundles.ts, without running it,
 * so that it works for any commit. Commits from before the list existed track nothing.
 */
/** Looks through type-only wrappers such as `as const`, `satisfies` and parentheses. */
function unwrapExpression(expression: ts.Expression | undefined): ts.Expression | undefined {
  let current = expression;
  while (
    current != null &&
    (ts.isParenthesizedExpression(current) ||
      ts.isAsExpression(current) ||
      ts.isSatisfiesExpression(current) ||
      ts.isTypeAssertionExpression(current))
  ) {
    current = current.expression;
  }
  return current;
}

function parseTrackedExamples(source: string | null): string[] {
  if (source == null) {
    return [];
  }
  // Parse rather than search the text, so that comments and formatting inside the list cannot cut it short.
  const sourceFile = ts.createSourceFile(EXAMPLE_BUNDLES_FILE, source, ts.ScriptTarget.Latest);
  for (const statement of sourceFile.statements) {
    if (ts.isVariableStatement(statement)) {
      for (const declaration of statement.declarationList.declarations) {
        const initializer = unwrapExpression(declaration.initializer);
        if (
          ts.isIdentifier(declaration.name) &&
          declaration.name.text === 'TRACKED_EXAMPLES' &&
          initializer != null &&
          ts.isArrayLiteralExpression(initializer)
        ) {
          return initializer.elements.filter(ts.isStringLiteralLike).map(element => element.text);
        }
      }
    }
  }
  return [];
}

/**
 * Measures the checkout that `RECHARTS_PACKAGE_ROOT` points at (this one by default).
 * Runs in its own process because scripts/treeshaking.ts reads that variable when it loads.
 */
async function measure(outputFile: string, label: string, sha: string, examples: ReadonlyArray<string>): Promise<void> {
  const { getTrackedExampleFiles, buildExampleBundles } = await import('./example-bundles.ts');
  const { packageRoot } = await import('./treeshaking.ts');
  if (!fs.existsSync(path.join(packageRoot, 'es6', 'index.js'))) {
    throw new Error(`${packageRoot} has no es6 build. Run npm run build-es6 there first.`);
  }
  const files = getTrackedExampleFiles(examples).filter(file => {
    const exists = fs.existsSync(file);
    if (!exists) {
      console.log(`Skipping ${path.relative(packageRoot, file)}: not in ${label}.`);
    }
    return exists;
  });
  if (files.length === 0) {
    throw new Error(`${label} has none of the tracked examples, so there is nothing to measure.`);
  }
  const bundles = await buildExampleBundles(files);
  const snapshot: BundleSnapshot = {
    sha,
    label,
    version: readVersion(fs.readFileSync(path.join(packageRoot, 'package.json'), 'utf-8')),
    generatedAt: new Date().toISOString(),
    bundles: bundles.map((bundle): BundleMeasurement => ({
      name: bundle.name,
      file: path.relative(packageRoot, bundle.file).split(path.sep).join('/'),
      minifiedBytes: bundle.minifiedBytes,
      gzipBytes: bundle.gzipBytes,
      modules: bundle.modules,
    })),
  };
  fs.mkdirSync(path.dirname(outputFile), { recursive: true });
  fs.writeFileSync(outputFile, JSON.stringify(snapshot));
  console.log(`Measured ${snapshot.bundles.length} bundles of ${label}.`);
}

/** A name for a commit: its package.json version, which many commits share, and its short hash. */
function describeCommit(sha: string): string {
  const version = readVersion(tryGit(['show', `${sha}:package.json`]));
  return version == null ? sha.slice(0, 7) : `${version} (${sha.slice(0, 7)})`;
}

function measureCheckout(
  packageRoot: string,
  outputFile: string,
  label: string,
  sha: string,
  examples: ReadonlyArray<string>,
): BundleSnapshot {
  const args = ['measure', '--out', outputFile, '--label', label, '--sha', sha, '--examples', JSON.stringify(examples)];
  run(process.execPath, [currentFile, ...args], repoRoot, {
    ...process.env,
    RECHARTS_PACKAGE_ROOT: packageRoot,
  });
  return JSON.parse(fs.readFileSync(outputFile, 'utf-8'));
}

function getMeasurementHash(examples: ReadonlyArray<string>): string {
  const hash = crypto.createHash('sha256');
  MEASURING_CODE.forEach(file => hash.update(fs.readFileSync(path.join(repoRoot, file))));
  hash.update(process.version);
  hash.update(JSON.stringify(examples));
  return hash.digest('hex').slice(0, 12);
}

function resolveDefaultBase(): string {
  const mergeBase = tryGit(['merge-base', 'HEAD', 'origin/main']) ?? tryGit(['merge-base', 'HEAD', 'main']);
  if (mergeBase == null) {
    throw new Error('Cannot find where this branch forked from main. Pass --base <ref> or --no-base.');
  }
  return mergeBase;
}

function measureCommit(sha: string, label: string, examples: ReadonlyArray<string>): BundleSnapshot {
  const cacheFile = path.join(cacheDirectory, `${sha}-${getMeasurementHash(examples)}.json`);
  if (fs.existsSync(cacheFile)) {
    console.log(`Using the cached measurement of ${label} (${sha.slice(0, 7)}).`);
    const cached: BundleSnapshot = JSON.parse(fs.readFileSync(cacheFile, 'utf-8'));
    return { ...cached, label };
  }

  const worktree = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'recharts-bundle-')));
  try {
    run('git', ['worktree', 'add', '--detach', worktree, sha], repoRoot);
    const commitPackageLock = tryGit(['show', `${sha}:package-lock.json`]);
    const ownPackageLock = fs.readFileSync(path.join(repoRoot, 'package-lock.json'), 'utf-8').trim();
    if (commitPackageLock === ownPackageLock) {
      console.log(`${label} has the same package-lock.json; sharing node_modules.`);
      fs.symlinkSync(path.join(repoRoot, 'node_modules'), path.join(worktree, 'node_modules'), 'dir');
    } else {
      console.log(`${label} has a different package-lock.json; installing its dependencies.`);
      run('npm', ['ci', '--ignore-scripts', '--no-audit', '--no-fund'], worktree);
    }
    run('npm', ['run', 'build-es6'], worktree);
    return measureCheckout(worktree, cacheFile, label, sha, examples);
  } finally {
    tryGit(['worktree', 'remove', '--force', worktree]);
    fs.rmSync(worktree, { recursive: true, force: true });
  }
}

function printComparison(report: BundleReport): void {
  console.table(
    compareSnapshots(report.head, report.base).map(row => ({
      bundle: row.name,
      ...(report.base == null ? {} : { [report.base.label]: row.base == null ? '' : formatBytes(row.base.gzipBytes) }),
      [report.head.label]: row.head == null ? '' : formatBytes(row.head.gzipBytes),
      ...(report.base == null
        ? {}
        : {
            change: formatDelta(getDelta(row, 'gzipBytes')),
            '%': formatPercent(getDeltaPercent(row, 'gzipBytes')),
          }),
    })),
  );
}

async function main(): Promise<void> {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      base: { type: 'string' },
      head: { type: 'string' },
      'no-base': { type: 'boolean', default: false },
      'skip-build': { type: 'boolean', default: false },
      'head-sha': { type: 'string' },
      'head-label': { type: 'string' },
      'base-label': { type: 'string' },
      'report-url': { type: 'string' },
      'source-url': { type: 'string' },
      out: { type: 'string' },
      // Used by the internal `measure` command.
      label: { type: 'string' },
      sha: { type: 'string' },
      examples: { type: 'string' },
    },
  });

  if (positionals[0] === 'measure') {
    if (values.out == null || values.label == null || values.sha == null || values.examples == null) {
      throw new Error('measure needs --out, --label, --sha and --examples.');
    }
    await measure(path.resolve(values.out), values.label, values.sha, JSON.parse(values.examples));
    return;
  }
  if (positionals.length > 0) {
    throw new Error(`Unknown command ${positionals[0]}.`);
  }
  if (values.base != null && values['no-base']) {
    throw new Error('Pass either --base or --no-base, not both.');
  }
  if (values.head != null && (values['head-sha'] != null || values['skip-build'])) {
    throw new Error('--head-sha and --skip-build are about this checkout, which --head leaves out.');
  }

  const outputDirectory = path.resolve(values.out ?? path.join(repoRoot, 'bundle-report', 'data'));
  const resolveCommit = (ref: string) => git(['rev-parse', '--verify', `${ref}^{commit}`]);
  const baseSha = values['no-base'] ? null : resolveCommit(values.base ?? resolveDefaultBase());
  const baseLabel = values['base-label'] ?? (values.base == null || baseSha == null ? 'main' : describeCommit(baseSha));

  const headRefSha = values.head == null ? null : resolveCommit(values.head);
  // Both sides measure every example that this checkout, the base or the head tracks, each skipping the ones it does
  // not have. Otherwise an example tracked on one side only would show as added or removed although it exists on both.
  const examples = [
    ...new Set([
      ...parseTrackedExamples(fs.readFileSync(path.join(repoRoot, EXAMPLE_BUNDLES_FILE), 'utf-8')),
      ...[baseSha, headRefSha].flatMap(sha =>
        sha == null ? [] : parseTrackedExamples(tryGit(['show', `${sha}:${EXAMPLE_BUNDLES_FILE}`])),
      ),
    ]),
  ].sort();

  let head: BundleSnapshot;
  if (headRefSha != null) {
    head = measureCommit(headRefSha, values['head-label'] ?? describeCommit(headRefSha), examples);
  } else {
    if (!values['skip-build']) {
      run('npm', ['run', 'build-es6'], repoRoot);
    }
    const headSha = values['head-sha'] ?? git(['rev-parse', 'HEAD']);
    head = measureCheckout(
      repoRoot,
      path.join(cacheDirectory, 'head.json'),
      values['head-label'] ?? 'this branch',
      headSha,
      examples,
    );
  }
  const base = baseSha == null ? null : measureCommit(baseSha, baseLabel, examples);

  const report: BundleReport = {
    schemaVersion: 1,
    head,
    base,
    reportUrl: values['report-url'],
    sourceUrl: values['source-url'],
  };
  fs.mkdirSync(outputDirectory, { recursive: true });
  fs.writeFileSync(path.join(outputDirectory, 'report.json'), JSON.stringify(report));
  fs.writeFileSync(path.join(outputDirectory, 'summary.md'), renderMarkdownSummary(report));

  printComparison(report);
  const relativeOutput = path.relative(process.cwd(), outputDirectory) || '.';
  console.log(`Wrote ${relativeOutput}/report.json and ${relativeOutput}/summary.md.`);
  console.log('View the report with: npm run bundle-report:dev');
}

main().catch(error => {
  console.error('Bundle report failed:', error);
  process.exit(1);
});
