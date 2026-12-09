/**
 * Example bundles
 *
 * Builds selected website examples the way an app would ship them: the published es6 build of recharts,
 * its dependencies included, production mode, tree-shaken and minified.
 * Most examples of one chart type bundle nearly the same code, so only a few per chart type are tracked:
 * a minimal one with just the chart and its series, and a typical one with axes, grid, tooltip and legend.
 * React, react-dom and the example's website-only imports are left out, so the sizes are what recharts costs.
 *
 * Prerequisites: build the es6 output first:
 *   npm run build-es6
 *
 * Usage:
 *   node scripts/example-bundles.ts
 *   node scripts/example-bundles.ts --out example-bundles
 *   node scripts/example-bundles.ts www/src/docs/exampleComponents/LineChart/BiaxialLineChart.tsx
 *
 * Without file arguments it builds the tracked examples; with them, any example or other file.
 *
 * With --out, each minified bundle is written to <dir>/<Folder>-<Example>.js.
 */
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { decode } from '@jridgewell/sourcemap-codec';
import {
  formatBundleSize,
  minifyBundleWithSourceMap,
  packageRoot,
  treeshake,
  type MinifiedSourceMap,
  type TreeshakeOptions,
} from './treeshaking.ts';

const currentFile = fileURLToPath(import.meta.url);
export const exampleComponentsDirectory = path.join(packageRoot, 'www', 'src', 'docs', 'exampleComponents');

export const appBundleOptions: TreeshakeOptions = {
  bundleDependencies: true,
  rechartsBuild: 'es6',
  production: true,
  onlyRecharts: true,
};

export type ExampleBundle = {
  /** Example path relative to the examples folder, with `-` instead of `/` and without extension. */
  readonly name: string;
  readonly file: string;
  readonly code: string;
  readonly minifiedBytes: number;
  readonly gzipBytes: number;
  /**
   * Minified bytes of each bundled module, keyed by its path: `src/...` for recharts
   * (the es6 build mirrors src), `node_modules/<package>/...` for dependencies, `entry/www/...` for the example.
   * They add up to `minifiedBytes`. See {@link getMinifiedModuleSizes}.
   */
  readonly modules: Readonly<Record<string, number>>;
};

/**
 * The examples whose bundle sizes are tracked, relative to the examples folder.
 * The bundle report (scripts/bundle-report.ts) matches examples by name, so a renamed one shows as removed and added.
 */
export const TRACKED_EXAMPLES: ReadonlyArray<string> = [
  // Line only
  'LineChart/TinyLineChart.tsx',
  // Axes, grid, tooltip, legend
  'LineChart/SimpleLineChart.tsx',
  // Brush, synchronised charts and ZoomAndPan
  'LineChart/SynchronizedLineChart.tsx',
  'AreaChart/AreaChartNavExample.tsx',
  'AreaChart/SimpleAreaChart.tsx',
  'BarChart/TinyBarChart.tsx',
  'BarChart/SimpleBarChart.tsx',
  'ComposedChart/ComposedChartNavExample.tsx',
  'ComposedChart/LineBarAreaComposedChart.tsx',
  'ScatterChart/ScatterChartNavExample.tsx',
  'ScatterChart/ScatterChartExample.tsx',
  'PieChart/PieChartWithPaddingAngle.tsx',
  'PieChart/NightingaleChart.tsx',
  'RadarChart/RadarChartNavExample.tsx',
  'RadarChart/SpecifiedDomainRadarChart.tsx',
  'RadialBarChart/RadialBarChartNavExample.tsx',
  'RadialBarChart/WindRoseChart.tsx',
  'FunnelChart/FunnelChartExample.tsx',
  'TreeMap/SimpleTreemap.tsx',
  'TreeMap/NestedTreemap.tsx',
  'SunburstChart/SunburstChartNavExample.tsx',
  'SunburstChart/SunburstChartExample.tsx',
  'Sankey/SankeyCustomNodeExample.tsx',
];

export function getTrackedExampleFiles(examples: ReadonlyArray<string> = TRACKED_EXAMPLES): string[] {
  return examples.map(example => path.join(exampleComponentsDirectory, ...example.split('/')));
}

export function getExampleBundleName(file: string): string {
  return path
    .relative(exampleComponentsDirectory, file)
    .replace(/\.tsx$/, '')
    .split(path.sep)
    .join('-');
}

function toModuleKey(moduleId: string): string {
  const file = moduleId.replace(/[?#].*$/, '');
  const nodeModulesSegment = `${path.sep}node_modules${path.sep}`;
  const nodeModulesIndex = file.lastIndexOf(nodeModulesSegment);
  if (nodeModulesIndex !== -1) {
    // Dependencies can live in another checkout's node_modules, see scripts/bundle-report.ts.
    return `node_modules/${file
      .slice(nodeModulesIndex + nodeModulesSegment.length)
      .split(path.sep)
      .join('/')}`;
  }
  const relativePath = path.relative(packageRoot, file).split(path.sep).join('/');
  if (relativePath.startsWith('es6/')) {
    return `src/${relativePath.slice('es6/'.length)}`;
  }
  if (relativePath.startsWith('src/')) {
    return relativePath;
  }
  if (relativePath.startsWith('www/')) {
    return `entry/${relativePath}`;
  }
  return `local/${relativePath}`;
}

/** Minified code that the source map ties to no module: what rollup and terser add around the modules. */
export const UNATTRIBUTED_MODULE_KEY = '(other)';

function toModuleKeyFromSource(source: string | null | undefined): string {
  if (source == null || source.startsWith('\0') || source.includes('recharts-treeshake-entry-')) {
    return UNATTRIBUTED_MODULE_KEY;
  }
  // Rollup names sources relative to the working directory, as the bundle has no output file.
  return toModuleKey(path.resolve(process.cwd(), source));
}

/**
 * Splits the minified bundle into modules: every piece of minified code counts for the module that the source map
 * says it comes from, so the sizes add up to the size of the minified bundle.
 * Gzipped sizes cannot be split like this, because gzip compresses each piece by referring back to earlier ones.
 */
export function getMinifiedModuleSizes(code: string, map: MinifiedSourceMap): Record<string, number> {
  const keys = map.sources.map(toModuleKeyFromSource);
  const modules: Record<string, number> = {};
  const add = (key: string, text: string) => {
    if (text.length > 0) {
      modules[key] = (modules[key] ?? 0) + Buffer.byteLength(text, 'utf-8');
    }
  };
  const lines = code.split('\n');
  const decoded = decode(map.mappings);
  lines.forEach((line, lineIndex) => {
    const segments = decoded[lineIndex] ?? [];
    add(UNATTRIBUTED_MODULE_KEY, line.slice(0, segments[0]?.[0] ?? line.length));
    segments.forEach((segment, segmentIndex) => {
      const end = segments[segmentIndex + 1]?.[0] ?? line.length;
      const key = segment.length > 1 ? (keys[segment[1] ?? -1] ?? UNATTRIBUTED_MODULE_KEY) : UNATTRIBUTED_MODULE_KEY;
      add(key, line.slice(segment[0], end));
    });
    if (lineIndex < lines.length - 1) {
      add(UNATTRIBUTED_MODULE_KEY, '\n');
    }
  });
  return modules;
}

export async function buildExampleBundle(
  file: string,
  options: TreeshakeOptions = appBundleOptions,
): Promise<ExampleBundle> {
  const output = await treeshake(file, { ...options, sourcemap: true });
  const { code, map } = await minifyBundleWithSourceMap(output);
  return {
    name: getExampleBundleName(file),
    file,
    code,
    minifiedBytes: Buffer.byteLength(code, 'utf-8'),
    gzipBytes: gzipSync(code).byteLength,
    modules: getMinifiedModuleSizes(code, map),
  };
}

/**
 * Builds the bundles a few at a time. Every build starts from scratch: sharing rollup's module cache
 * between builds saves little time and changes the output slightly, which would show up as size noise.
 */
export async function buildExampleBundles(
  files: ReadonlyArray<string> = getTrackedExampleFiles(),
  concurrency = 4,
): Promise<ExampleBundle[]> {
  const bundles: ExampleBundle[] = new Array(files.length);
  let next = 0;
  const worker = async () => {
    while (next < files.length) {
      const index = next;
      next += 1;

      bundles[index] = await buildExampleBundle(files[index]);
    }
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, files.length) }, worker));
  return bundles;
}

export function writeExampleBundles(bundles: ReadonlyArray<ExampleBundle>, outputDirectory: string): void {
  fs.mkdirSync(outputDirectory, { recursive: true });
  for (const bundle of bundles) {
    fs.writeFileSync(path.join(outputDirectory, `${bundle.name}.js`), bundle.code);
  }
}

function isExecutedAsScript(): boolean {
  const scriptPath = process.argv[1];
  return scriptPath != null && currentFile === path.resolve(scriptPath);
}

if (isExecutedAsScript()) {
  const args = process.argv.slice(2);
  const outIndex = args.indexOf('--out');
  const outputDirectory = outIndex === -1 ? undefined : args[outIndex + 1];
  if (outIndex !== -1 && outputDirectory == null) {
    console.error('--out needs a directory.');
    process.exit(1);
  }
  const fileArgs = outIndex === -1 ? args : args.filter((_, index) => index !== outIndex && index !== outIndex + 1);
  const files =
    fileArgs.length > 0 ? fileArgs.map(file => path.resolve(process.cwd(), file)) : getTrackedExampleFiles();

  buildExampleBundles(files)
    .then(bundles => {
      console.table(
        bundles.map(bundle => ({
          example: bundle.name,
          minified: formatBundleSize(bundle.minifiedBytes),
          'minified+gzip': formatBundleSize(bundle.gzipBytes),
        })),
      );
      if (outputDirectory != null) {
        writeExampleBundles(bundles, path.resolve(process.cwd(), outputDirectory));
        console.log(`Wrote ${bundles.length} bundles to ${outputDirectory}`);
      }
    })
    .catch(error => {
      console.error('Error while building example bundles:', error);
      process.exit(1);
    });
}
