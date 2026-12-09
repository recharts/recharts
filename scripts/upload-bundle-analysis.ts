/**
 * Uploads bundle size reports to Codecov, which tracks each named bundle over time and comments on PRs.
 *
 * - recharts/bundle-cjs, -es6, -umd: the whole build folders.
 * - recharts/bundle-treeshaking-*: groups of components, tree-shaken, dependencies left out, not minified.
 *   They are also copied to bundlewatch-bundles/ for BundleWatch.
 * - recharts/examples: selected website examples, a few per chart type, built like an app would ship them:
 *   dependencies included, production mode, minified. Each example is one asset of the bundle,
 *   so Codecov shows each one's size.
 *
 * Prerequisites: build the library first:
 *   npm run build
 *
 * Usage:
 *   node scripts/upload-bundle-analysis.ts
 *   node scripts/upload-bundle-analysis.ts --dry-run
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createAndUploadReport } from '@codecov/bundle-analyzer';
import { CARTESIAN_COMPONENT_NAMES, getCombinedChunkCode, POLAR_COMPONENT_NAMES, treeshake } from './treeshaking.ts';
import { buildExampleBundles, writeExampleBundles } from './example-bundles.ts';

const currentFile = fileURLToPath(import.meta.url);
const packageRoot = path.resolve(path.dirname(currentFile), '..');
const bundlewatchDirectory = path.join(packageRoot, 'bundlewatch-bundles');
const dryRun = process.argv.includes('--dry-run');

async function uploadBundleAnalysis(directory: string, bundleName: string): Promise<void> {
  const coreOptions = {
    dryRun,
    uploadToken: process.env.CODECOV_TOKEN,
    retryCount: 3,
    apiUrl: 'https://api.codecov.io',
    bundleName,
    enableBundleAnalysis: true,
    debug: !dryRun,
  };

  const bundleAnalyzerOptions = {
    ignorePatterns: ['*.map', '*.html', '*.txt'],
    normalizeAssetsPattern: '[name]-[hash].js',
  };

  try {
    await createAndUploadReport([directory], coreOptions, bundleAnalyzerOptions);
    console.log(`Report for ${bundleName} ${dryRun ? 'generated (dry run)' : 'uploaded'}.`);
  } catch (error) {
    // A failed upload must not fail the build.
    console.error(`Failed to generate or upload the report for ${bundleName}:`, error);
  }
}

async function withTemporaryDirectory(callback: (directory: string) => Promise<void>): Promise<void> {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'recharts-bundle-analysis-'));
  try {
    await callback(directory);
  } finally {
    fs.rmSync(directory, { recursive: true });
  }
}

const treeshakingBundles: ReadonlyArray<{ name: string; components: ReadonlyArray<string> }> = [
  { name: 'cartesian', components: CARTESIAN_COMPONENT_NAMES },
  { name: 'polar', components: POLAR_COMPONENT_NAMES },
  { name: 'treemap', components: ['Treemap'] },
  { name: 'sunburst', components: ['SunburstChart'] },
  { name: 'sankey', components: ['Sankey'] },
];

async function uploadTreeshakingBundle(name: string, components: ReadonlyArray<string>): Promise<void> {
  const code = getCombinedChunkCode(await treeshake([...components], { rechartsBuild: 'es6' }));
  fs.mkdirSync(bundlewatchDirectory, { recursive: true });
  fs.writeFileSync(path.join(bundlewatchDirectory, `treeshaking-${name}.js`), code);
  console.log(`Generated tree-shaking bundle ${name} (${Buffer.byteLength(code, 'utf-8')} bytes)`);

  await withTemporaryDirectory(async directory => {
    fs.writeFileSync(path.join(directory, 'bundle.js'), code);
    await uploadBundleAnalysis(directory, `recharts/bundle-treeshaking-${name}`);
  });
}

async function uploadExampleBundles(): Promise<void> {
  const bundles = await buildExampleBundles();
  console.log(`Built ${bundles.length} example bundles.`);
  await withTemporaryDirectory(async directory => {
    writeExampleBundles(bundles, directory);
    await uploadBundleAnalysis(directory, 'recharts/examples');
  });
}

async function main(): Promise<void> {
  await uploadBundleAnalysis(path.join(packageRoot, 'lib'), 'recharts/bundle-cjs');
  await uploadBundleAnalysis(path.join(packageRoot, 'es6'), 'recharts/bundle-es6');
  await uploadBundleAnalysis(path.join(packageRoot, 'umd'), 'recharts/bundle-umd');
  for (const { name, components } of treeshakingBundles) {
    await uploadTreeshakingBundle(name, components);
  }
  await uploadExampleBundles();
}

main().catch(error => {
  console.error('Error while uploading bundle analysis:', error);
  process.exit(1);
});
