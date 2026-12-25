/**
 * Writes component groups and production chart examples to bundlewatch-bundles/ for BundleWatch.
 * The groups exclude dependencies and are not minified. The examples use the app bundle settings.
 *
 * Prerequisites: build the es6 output first:
 *   npm run build-es6
 *
 * Usage:
 *   node scripts/bundlewatch-bundles.ts
 */
import fs from 'node:fs';
import path from 'node:path';
import { buildExampleBundles, getTrackedExampleFiles, writeExampleBundles } from './example-bundles.ts';
import {
  CARTESIAN_COMPONENT_NAMES,
  getCombinedChunkCode,
  packageRoot,
  POLAR_COMPONENT_NAMES,
  treeshake,
} from './treeshaking.ts';

const bundlewatchDirectory = path.join(packageRoot, 'bundlewatch-bundles');

const treeshakingBundles: ReadonlyArray<{ name: string; components: ReadonlyArray<string> }> = [
  { name: 'cartesian', components: CARTESIAN_COMPONENT_NAMES },
  { name: 'polar', components: POLAR_COMPONENT_NAMES },
  { name: 'treemap', components: ['Treemap'] },
  { name: 'sunburst', components: ['SunburstChart'] },
  { name: 'sankey', components: ['Sankey'] },
];

async function main(): Promise<void> {
  fs.mkdirSync(bundlewatchDirectory, { recursive: true });
  for (const { name, components } of treeshakingBundles) {
    const code = getCombinedChunkCode(await treeshake([...components], { rechartsBuild: 'es6' }));
    fs.writeFileSync(path.join(bundlewatchDirectory, `treeshaking-${name}.js`), code);
    console.log(`Generated tree-shaking bundle ${name} (${Buffer.byteLength(code, 'utf-8')} bytes)`);
  }

  const examples = getTrackedExampleFiles([
    'LineChart/TinyLineChart.tsx',
    'LineChart/SimpleLineChart.tsx',
    'RadarChart/SpecifiedDomainRadarChart.tsx',
  ]);
  writeExampleBundles(await buildExampleBundles(examples), bundlewatchDirectory);
}

main().catch(error => {
  console.error('Error while generating BundleWatch bundles:', error);
  process.exit(1);
});
