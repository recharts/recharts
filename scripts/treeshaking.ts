import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { rollup, type OutputChunk, type OutputAsset } from 'rollup';
import { minify } from 'terser';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import { babel } from '@rollup/plugin-babel';
import commonjs from '@rollup/plugin-commonjs';

const currentFile = fileURLToPath(import.meta.url);
/**
 * The recharts checkout to bundle: this repository, unless the `RECHARTS_PACKAGE_ROOT` environment variable
 * names another one. `scripts/bundle-report.ts` uses it to measure a checkout of the base branch with this code.
 * The path is resolved through symlinks because rollup reports module ids that way.
 */
export const packageRoot = fs.realpathSync(
  process.env.RECHARTS_PACKAGE_ROOT ?? path.resolve(path.dirname(currentFile), '..'),
);
const srcEntry = path.join(packageRoot, 'src', 'index.ts');
const es6Directory = path.join(packageRoot, 'es6');
const es6Entry = path.join(es6Directory, 'index.js');

function isExecutedAsScript(): boolean {
  const scriptPath = process.argv[1];
  return scriptPath != null && currentFile === path.resolve(scriptPath);
}

export type TreeshakeOptions = {
  readonly bundleDependencies?: boolean;
  /**
   * Which recharts build to bundle. `src` (the default) compiles the TypeScript sources,
   * `es6` uses the built es6 folder, which is what apps get from the published package.
   */
  readonly rechartsBuild?: 'src' | 'es6';
  /**
   * Replace `process.env.NODE_ENV` with `"production"`, like app bundlers do in production builds,
   * so that development-only code can be removed.
   */
  readonly production?: boolean;
  /**
   * Leave out imports that only the bundled file makes and recharts does not, such as
   * website helpers or packages the example uses next to recharts.
   * Only applies when bundling a file instead of a list of components.
   */
  readonly onlyRecharts?: boolean;
  /**
   * Generate a source map for each chunk, so that {@link minifyBundleWithSourceMap} can tell
   * which module each minified byte comes from.
   */
  readonly sourcemap?: boolean;
};

function getPackagePathPattern(packageName: string): RegExp {
  const escapedPackageName = packageName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`^${escapedPackageName}(?:/.*)?$`);
}

function getExternalPackagePatterns(options: TreeshakeOptions = {}): RegExp[] {
  const packageJson = JSON.parse(fs.readFileSync(path.join(packageRoot, 'package.json'), 'utf-8'));
  const deps: string[] = Object.keys(packageJson.dependencies ?? {});
  const peerDeps: string[] = Object.keys(packageJson.peerDependencies ?? {});
  const alwaysExternal = ['@recharts/devtools'];
  const externalPackages = options.bundleDependencies
    ? [...peerDeps, ...alwaysExternal]
    : [...deps, ...peerDeps, ...alwaysExternal];

  return externalPackages.map(getPackagePathPattern);
}

function isInsideDirectory(filePath: string, directory: string): boolean {
  return filePath.startsWith(directory + path.sep);
}

/**
 * Returns the rollup `external` function.
 * With `onlyRecharts`, a file outside the recharts package (an example) keeps only its imports of recharts
 * and of files next to it; its other imports belong to the app, not to recharts.
 */
function getExternals(
  options: TreeshakeOptions,
  bundledFile: string | undefined,
): (source: string, importer: string | undefined) => boolean {
  const patterns = getExternalPackagePatterns(options);
  const ownDirectory = bundledFile == null ? undefined : path.dirname(bundledFile);
  // node_modules can be a symlink to another checkout's, see `scripts/bundle-report.ts`.
  const nodeModulesDirectory = fs.realpathSync(path.join(packageRoot, 'node_modules'));
  const rechartsDirectories = [path.join(packageRoot, 'src'), es6Directory, nodeModulesDirectory];

  return (source, importer) => {
    if (patterns.some(pattern => pattern.test(source))) {
      return true;
    }
    if (!options.onlyRecharts || ownDirectory == null || importer == null || source === 'recharts') {
      return false;
    }
    const importerPath = importer.startsWith('file://') ? fileURLToPath(importer) : importer;
    if (rechartsDirectories.some(directory => isInsideDirectory(importerPath, directory))) {
      return false;
    }
    // Rollup asks with the import as written and again with its resolved path;
    // the temporary entry imports the bundled file by its URL.
    if (source.startsWith('.') || source.startsWith('file://') || path.isAbsolute(source)) {
      const target = source.startsWith('file://')
        ? fileURLToPath(source)
        : path.resolve(path.dirname(importerPath), source);
      const isRechartsFile = rechartsDirectories.some(directory => isInsideDirectory(target, directory));
      return !isRechartsFile && !isInsideDirectory(target, ownDirectory);
    }
    return true;
  };
}

function getRechartsEntry(options: TreeshakeOptions): string {
  return options.rechartsBuild === 'es6' ? es6Entry : srcEntry;
}

const productionModePlugin = {
  name: 'production-mode',
  transform(code: string) {
    if (!code.includes('process.env.NODE_ENV')) {
      return null;
    }
    return { code: code.replaceAll('process.env.NODE_ENV', '"production"'), map: null };
  },
};

const resolveDirectoryIndexPlugin = {
  name: 'resolve-directory-index',
  resolveId(moduleId: string, importer: string | undefined) {
    if (importer != null && moduleId.startsWith('.')) {
      const resolved = path.resolve(path.dirname(importer), moduleId);
      if (fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()) {
        const indexFiles = ['index.js', 'index.ts', 'index.tsx', 'index.jsx'];
        for (const file of indexFiles) {
          const indexFile = path.join(resolved, file);
          if (fs.existsSync(indexFile)) {
            return indexFile;
          }
        }
      }
    }
    return null;
  },
};

type TmpEntry = {
  readonly tmpFile: string;
  /** Absolute path of the bundled file, when bundling a file instead of a list of components. */
  readonly bundledFile: string | undefined;
  readonly cleanup: () => void;
};

function createTmpEntry(componentsOrFile: string | string[], rechartsEntry: string): TmpEntry {
  const firstArg = Array.isArray(componentsOrFile) ? componentsOrFile[0] : componentsOrFile;
  const isFile =
    typeof firstArg === 'string' &&
    (firstArg.endsWith('.ts') || firstArg.endsWith('.tsx') || firstArg.endsWith('.js') || firstArg.endsWith('.jsx'));

  let source = '';
  let bundledFile: string | undefined;
  if (isFile) {
    const absolutePath = path.resolve(process.cwd(), firstArg);
    bundledFile = absolutePath;
    source = `import * as Bundle from ${JSON.stringify(pathToFileURL(absolutePath).href)};\nexport const used = Bundle;\n`;
  } else {
    const componentList = Array.isArray(componentsOrFile) ? componentsOrFile : [componentsOrFile];
    const importList = componentList.join(', ');
    source = `import { ${importList} } from ${JSON.stringify(pathToFileURL(rechartsEntry).href)};\nexport const used = { ${importList} };\n`;
  }

  const tmpFile = path.join(
    os.tmpdir(),
    `recharts-treeshake-entry-${Date.now()}-${Math.random().toString(36).slice(2)}.ts`,
  );
  fs.writeFileSync(tmpFile, source);
  return { tmpFile, bundledFile, cleanup: () => fs.unlinkSync(tmpFile) };
}

type RawNode = { importedIds: ReadonlyArray<string>; importers: ReadonlyArray<string> };

type BundleBuildResult = {
  readonly output: ReadonlyArray<OutputChunk | OutputAsset>;
  readonly graphByModuleId?: ReadonlyMap<string, RawNode>;
};

function getRollupPlugins(options: TreeshakeOptions = {}, graphByModuleId?: Map<string, RawNode>) {
  return [
    {
      name: 'recharts-alias',
      resolveId(source: string) {
        if (source === 'recharts') {
          return getRechartsEntry(options);
        }
        if (source.startsWith('file://')) {
          return fileURLToPath(source);
        }
        return null;
      },
    },
    nodeResolve({
      extensions: ['.mjs', '.js', '.jsx', '.json', '.node', '.ts', '.tsx'],
      moduleDirectories: ['node_modules'],
      exportConditions: ['import', 'module', 'browser', 'default'],
    }),
    options.bundleDependencies ? commonjs() : null,
    options.production ? productionModePlugin : null,
    babel({
      babelHelpers: 'bundled',
      extensions: ['.js', '.jsx', '.ts', '.tsx'],
      // The es6 build and the dependencies are already compiled; skipping them makes the build much faster.
      exclude: options.rechartsBuild === 'es6' ? [`${es6Directory}/**`, '**/node_modules/**'] : undefined,
      presets: [
        ['@babel/preset-env', { targets: { node: 'current' } }],
        ['@babel/preset-react', { runtime: 'automatic' }],
        '@babel/preset-typescript',
      ],
    }),
    resolveDirectoryIndexPlugin,
    graphByModuleId == null
      ? null
      : {
          name: 'capture-module-graph',
          buildEnd() {
            for (const id of this.getModuleIds()) {
              const info = this.getModuleInfo(id);
              if (info != null) {
                graphByModuleId.set(id, {
                  importedIds: info.importedIds,
                  importers: info.importers,
                });
              }
            }
          },
        },
  ].filter(plugin => plugin != null);
}

async function buildBundle(
  components: string | string[],
  options: TreeshakeOptions = {},
  graphByModuleId?: Map<string, RawNode>,
): Promise<BundleBuildResult> {
  const { tmpFile, bundledFile, cleanup } = createTmpEntry(components, getRechartsEntry(options));
  try {
    const bundle = await rollup({
      input: tmpFile,
      external: getExternals(options, bundledFile),
      treeshake: {
        moduleSideEffects: false,
      },
      logLevel: 'silent',
      plugins: getRollupPlugins(options, graphByModuleId),
    });
    const output = await bundle.generate({ format: 'esm', sourcemap: options.sourcemap === true });
    await bundle.close();
    return {
      output: output.output,
      graphByModuleId,
    };
  } finally {
    cleanup();
  }
}

/**
 * Bundle one or more recharts components using rollup with aggressive tree-shaking.
 * Returns the rollup output chunks/assets.
 */
export async function treeshake(
  components: string | string[],
  options: TreeshakeOptions = {},
): Promise<(OutputChunk | OutputAsset)[]> {
  const { output } = await buildBundle(components, options);
  return [...output];
}

/**
 * Information about a single module in the bundle dependency graph.
 */
export type ModuleGraphNode = {
  /** Absolute file path of the module. */
  readonly id: string;
  /** IDs of modules this module imports. */
  readonly importedIds: ReadonlyArray<string>;
  /** IDs of modules that import this module. */
  readonly importers: ReadonlyArray<string>;
  /**
   * Bytes contributed to the output after tree-shaking.
   * 0 means the module was imported but fully tree-shaken away.
   */
  readonly renderedLength: number;
};

/**
 * Build a tree-shaken bundle for the given components and return the full module
 * dependency graph together with per-module rendered sizes.
 *
 * Useful for debugging why a component pulls in unexpected modules.
 */
export async function getModuleGraph(
  components: string | string[],
  options: TreeshakeOptions = {},
): Promise<ModuleGraphNode[]> {
  const graphByModuleId = new Map<string, RawNode>();
  const { output } = await buildBundle(components, options, graphByModuleId);

  const renderedLengths = new Map<string, number>();
  for (const chunkOrAsset of output) {
    if (chunkOrAsset.type === 'chunk') {
      for (const [id, mod] of Object.entries(chunkOrAsset.modules)) {
        renderedLengths.set(id, mod.renderedLength);
      }
    }
  }

  return Array.from(graphByModuleId.entries()).map(([id, { importedIds, importers }]) => ({
    id,
    importedIds,
    importers,
    renderedLength: renderedLengths.get(id) ?? 0,
  }));
}

/**
 * Calculate total byte size of all chunks in a rollup output.
 */
export function getBundleSize(output: ReadonlyArray<OutputChunk | OutputAsset>): number {
  return output.reduce((total, chunkOrAsset) => {
    if (chunkOrAsset.type === 'chunk') {
      return total + Buffer.byteLength(chunkOrAsset.code, 'utf-8');
    }
    return total;
  }, 0);
}

export function getCombinedChunkCode(output: ReadonlyArray<OutputChunk | OutputAsset>): string {
  return output
    .filter((c): c is OutputChunk => c.type === 'chunk')
    .map(c => c.code)
    .join('\n');
}

function getDirectorySizeInBytes(directoryPath: string): number {
  return fs.readdirSync(directoryPath, { withFileTypes: true }).reduce((total, directoryEntry) => {
    const entryPath = path.join(directoryPath, directoryEntry.name);
    if (directoryEntry.isDirectory()) {
      return total + getDirectorySizeInBytes(entryPath);
    }
    if (directoryEntry.isFile()) {
      return total + fs.statSync(entryPath).size;
    }
    return total;
  }, 0);
}

export function formatBundleSize(sizeInBytes: number): string {
  if (sizeInBytes < 1024) {
    return `${sizeInBytes} B`;
  }

  const units = ['KB', 'MB', 'GB', 'TB'];
  let value = sizeInBytes;
  let unitIndex = -1;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }

  return `${value.toFixed(2)} ${units[unitIndex]}`;
}

export function getReductionPercent(baselineSizeInBytes: number, reducedSizeInBytes: number): number {
  if (baselineSizeInBytes <= 0) {
    return 0;
  }

  return Number((((baselineSizeInBytes - reducedSizeInBytes) / baselineSizeInBytes) * 100).toFixed(2));
}

export type BundleSizeStage = {
  readonly stage: 'es6-folder' | 'tree-shaken' | 'minified' | 'minified+gzip';
  readonly bytes: number;
  readonly humanReadableSize: string;
  readonly reductionFromBaselinePercent: number;
};

export type BundleSizeReport = {
  readonly components: ReadonlyArray<string>;
  readonly stages: ReadonlyArray<BundleSizeStage>;
};

const minifyOptions = {
  module: true,
  compress: true,
  mangle: true,
  format: { comments: false },
} as const;

async function minifyCode(code: string): Promise<string> {
  const minifiedResult = await minify(code, minifyOptions);

  if (minifiedResult.code == null) {
    throw new Error('Failed to minify tree-shaken bundle.');
  }
  return minifiedResult.code;
}

export type MinifiedSourceMap = {
  /** The modules, as rollup names them in the chunk's source map. */
  readonly sources: ReadonlyArray<string | null>;
  /** VLQ-encoded mappings from the minified code to the modules. */
  readonly mappings: string;
};

/**
 * Minifies a bundle like {@link minifyBundle}, and returns a source map from the minified code to the modules.
 * The bundle must be built with the `sourcemap` option, and be a single chunk.
 */
export async function minifyBundleWithSourceMap(
  output: ReadonlyArray<OutputChunk | OutputAsset>,
): Promise<{ code: string; map: MinifiedSourceMap }> {
  const chunks = output.filter((c): c is OutputChunk => c.type === 'chunk');
  const [chunk] = chunks;
  if (chunk == null || chunks.length > 1) {
    throw new Error(`Expected one chunk to minify with a source map, got ${chunks.length}.`);
  }
  if (chunk.map == null) {
    throw new Error('The bundle has no source map. Build it with the sourcemap option.');
  }
  const minifiedResult = await minify(chunk.code, {
    ...minifyOptions,
    sourceMap: { content: JSON.stringify(chunk.map), asObject: true },
  });
  const { code, map } = minifiedResult;
  if (code == null || map == null || typeof map === 'string') {
    throw new Error('Failed to minify tree-shaken bundle.');
  }
  return { code, map: { sources: map.sources, mappings: map.mappings } };
}

/**
 * Minify all chunks of a rollup output into one piece of code, the way an app's production build would.
 */
export function minifyBundle(output: ReadonlyArray<OutputChunk | OutputAsset>): Promise<string> {
  return minifyCode(getCombinedChunkCode(output));
}

export async function getBundleSizeReportFromOutput(
  components: string | string[],
  output: ReadonlyArray<OutputChunk | OutputAsset>,
  options: TreeshakeOptions = {},
): Promise<BundleSizeReport> {
  const normalizedComponents = Array.isArray(components) ? components : [components];
  const es6FolderBytes = getDirectorySizeInBytes(es6Directory);
  const treeShakenBytes = getBundleSize(output);
  const treeShakenCode = getCombinedChunkCode(output);
  const reductionBaselineBytes = options.bundleDependencies ? treeShakenBytes : es6FolderBytes;

  const minifiedCode = await minifyCode(treeShakenCode);
  const minifiedBytes = Buffer.byteLength(minifiedCode, 'utf-8');
  const minifiedGzipBytes = gzipSync(minifiedCode).byteLength;

  return {
    components: normalizedComponents,
    stages: [
      {
        stage: 'es6-folder',
        bytes: es6FolderBytes,
        humanReadableSize: formatBundleSize(es6FolderBytes),
        reductionFromBaselinePercent: 0,
      },
      {
        stage: 'tree-shaken',
        bytes: treeShakenBytes,
        humanReadableSize: formatBundleSize(treeShakenBytes),
        reductionFromBaselinePercent: getReductionPercent(reductionBaselineBytes, treeShakenBytes),
      },
      {
        stage: 'minified',
        bytes: minifiedBytes,
        humanReadableSize: formatBundleSize(minifiedBytes),
        reductionFromBaselinePercent: getReductionPercent(reductionBaselineBytes, minifiedBytes),
      },
      {
        stage: 'minified+gzip',
        bytes: minifiedGzipBytes,
        humanReadableSize: formatBundleSize(minifiedGzipBytes),
        reductionFromBaselinePercent: getReductionPercent(reductionBaselineBytes, minifiedGzipBytes),
      },
    ],
  };
}

export async function getBundleSizeReport(
  components: string | string[],
  options: TreeshakeOptions = {},
): Promise<BundleSizeReport> {
  const normalizedComponents = Array.isArray(components) ? components : [components];
  const output = await treeshake(normalizedComponents, options);
  return getBundleSizeReportFromOutput(normalizedComponents, output, options);
}

export function matchComponentNamesInBundle(sourceCode: string, componentNames: ReadonlyArray<string>): Set<string> {
  return new Set(
    componentNames.filter(name => {
      return (
        new RegExp(`var ${name} `).test(sourceCode) ||
        new RegExp(`const ${name} `).test(sourceCode) ||
        new RegExp(`function ${name}\\(`).test(sourceCode) ||
        new RegExp(`class ${name}\\s+{`).test(sourceCode)
      );
    }),
  );
}

/**
 * Check which component names from the given list appear as definitions in the bundle output.
 * A component is considered "present" when its function/class/variable definition is found in the code.
 */
export function findComponentsInBundle(
  output: (OutputChunk | OutputAsset)[],
  componentNames: ReadonlyArray<string>,
): Set<string> {
  return matchComponentNamesInBundle(getCombinedChunkCode(output), componentNames);
}

/**
 * Chart container component names.
 */
export const CHART_COMPONENT_NAMES = [
  'LineChart',
  'BarChart',
  'AreaChart',
  'ScatterChart',
  'PieChart',
  'RadarChart',
  'RadialBarChart',
  'ComposedChart',
  'FunnelChart',
  'SunburstChart',
  'Treemap',
  'Sankey',
] as const;

/**
 * Cartesian series/axis/reference component names.
 */
export const CARTESIAN_COMPONENT_NAMES = [
  'Line',
  'Area',
  'Bar',
  'BarStack',
  'Scatter',
  'XAxis',
  'YAxis',
  'ZAxis',
  'ErrorBar',
  'Brush',
  'ReferenceLine',
  'ReferenceDot',
  'ReferenceArea',
  'ReferenceTooltip',
  'CartesianAxis',
  'CartesianGrid',
  'Funnel',
] as const;

/**
 * Polar series/axis component names.
 */
export const POLAR_COMPONENT_NAMES = [
  'Pie',
  'Radar',
  'RadialBar',
  'PolarGrid',
  'PolarAngleAxis',
  'PolarRadiusAxis',
] as const;

/**
 * All major visual component names used for tree-shaking checks.
 */
export const ALL_TRACKED_COMPONENT_NAMES: string[] = [
  ...CHART_COMPONENT_NAMES,
  ...CARTESIAN_COMPONENT_NAMES,
  ...POLAR_COMPONENT_NAMES,
];

// when called as the first argument of node, we read the array of component names or file paths from the command line
if (isExecutedAsScript()) {
  const args = process.argv.slice(2);
  // If the first argument is a file path, pass it directly. Otherwise, pass the array of components.
  const input = args.length === 1 && /\.(tsx?|jsx?)$/.test(args[0]) ? args[0] : args;
  getBundleSizeReport(input)
    .then(report => {
      console.table(report.stages);
    })
    .catch(error => {
      console.error('Error during treeshaking:', error);
      process.exit(1);
    });
}
