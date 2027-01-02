import { describe, it, expect } from 'vitest';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import {
  treeshake,
  getBundleSize,
  getBundleSizeReport,
  getModuleGraph,
  findComponentsInBundle,
  CHART_COMPONENT_NAMES,
  CARTESIAN_COMPONENT_NAMES,
  POLAR_COMPONENT_NAMES,
  formatBundleSize,
  getReductionPercent,
  matchComponentNamesInBundle,
  type ModuleGraphNode,
} from './treeshaking';
import { treeshakingGroups } from './treeshaking-groups';
import { findMatchingModules, findShortestPaths } from './trace-bundle.ts';
import { ProjectDocReader } from '../omnidoc/readProject';
import {
  appBundleOptions,
  buildExampleBundle,
  exampleComponentsDirectory,
  getExampleBundleName,
  getTrackedExampleFiles,
  UNATTRIBUTED_MODULE_KEY,
} from './example-bundles.ts';

const es6EntryPath = path.resolve(__dirname, '..', 'es6', 'index.js');
const es6EntryExists = existsSync(es6EntryPath);

describe.skipIf(!es6EntryExists)('unused selector factories', () => {
  it('drops unused selector factories when consuming a plain axis selector', async () => {
    const directory = mkdtempSync(path.join(tmpdir(), 'recharts-selector-'));
    const entry = path.join(directory, 'entry.js');
    const selectorModule = path.resolve(__dirname, '..', 'es6', 'state', 'selectors', 'axisSelectors.js');
    try {
      writeFileSync(entry, `export { selectHasBar } from ${JSON.stringify(selectorModule)};`);
      const graph = await getModuleGraph(entry, {
        rechartsBuild: 'es6',
        bundleDependencies: true,
        production: true,
      });
      const bundled = graph.filter(node => node.renderedLength > 0).map(node => node.id);
      expect(bundled).toContain(selectorModule);
      expect(bundled.filter(id => id.includes(`${path.sep}node_modules${path.sep}reselect${path.sep}`))).toEqual([]);
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  }, 60_000);
});

describe.skipIf(!es6EntryExists)('tree-shaking groups', () => {
  const projectReader = new ProjectDocReader();
  const allExportedSymbols = projectReader.getAllRuntimeExportedNames();
  const allStableSymbols = allExportedSymbols.filter(symbol => projectReader.isStable(symbol));
  for (const componentName of allStableSymbols) {
    // If we don't have an explicit known issue for this component, we expect it to be the only tracked component in its bundle.
    const knownExpectedBundle = new Set(treeshakingGroups[componentName] ?? [componentName]);
    // In case the component itself is missing from the known expected bundle, add it.
    knownExpectedBundle.add(componentName);

    const testFn = async () => {
      const bundledCodeOutput = await treeshake(componentName);
      const allBundledComponents = findComponentsInBundle(bundledCodeOutput, allStableSymbols);
      expect(
        allBundledComponents,
        `Importing ${componentName} bundled different components than it should have. Diff: [${Array.from(allBundledComponents.symmetricDifference(knownExpectedBundle)).join(', ')}]`,
      ).toEqual(knownExpectedBundle);
    };

    it(`${componentName}`, testFn, 30_000);
  }
});

describe.skipIf(!es6EntryExists)('tree-shaking: bundle sizes', () => {
  it('cartesian components bundle size', async () => {
    const output = await treeshake([...CARTESIAN_COMPONENT_NAMES]);
    const size = getBundleSize(output);
    expect(size).toBeGreaterThan(0);

    console.log(`Cartesian components bundle size: ${size} bytes`);
  }, 60_000);

  it('polar components bundle size', async () => {
    const output = await treeshake([...POLAR_COMPONENT_NAMES]);
    const size = getBundleSize(output);
    expect(size).toBeGreaterThan(0);

    console.log(`Polar components bundle size: ${size} bytes`);
  }, 60_000);

  it('Treemap bundle size', async () => {
    const output = await treeshake('Treemap');
    const size = getBundleSize(output);
    expect(size).toBeGreaterThan(0);

    console.log(`Treemap bundle size: ${size} bytes`);
  }, 60_000);

  it('SunburstChart bundle size', async () => {
    const output = await treeshake('SunburstChart');
    const size = getBundleSize(output);
    expect(size).toBeGreaterThan(0);

    console.log(`SunburstChart bundle size: ${size} bytes`);
  }, 60_000);

  it('Sankey bundle size', async () => {
    const output = await treeshake('Sankey');
    const size = getBundleSize(output);
    expect(size).toBeGreaterThan(0);

    console.log(`Sankey bundle size: ${size} bytes`);
  }, 60_000);

  it('chart components bundle size', async () => {
    const output = await treeshake([...CHART_COMPONENT_NAMES]);
    const size = getBundleSize(output);
    expect(size).toBeGreaterThan(0);

    console.log(`Chart components bundle size: ${size} bytes`);
  }, 60_000);

  it('returns bundle size report with es6 baseline, tree-shaken, minified and gzip stages', async () => {
    const report = await getBundleSizeReport('Area');
    expect(report.components).toEqual(['Area']);
    expect(report.stages).toHaveLength(4);

    const [es6Folder, treeShaken, minified, minifiedGzip] = report.stages;
    expect(es6Folder.stage).toBe('es6-folder');
    expect(treeShaken.stage).toBe('tree-shaken');
    expect(minified.stage).toBe('minified');
    expect(minifiedGzip.stage).toBe('minified+gzip');
    expect(es6Folder.bytes).toBeGreaterThan(0);
    expect(treeShaken.bytes).toBeGreaterThan(0);
    expect(minified.bytes).toBeGreaterThan(0);
    expect(minifiedGzip.bytes).toBeGreaterThan(0);
    expect(treeShaken.bytes).toBeLessThanOrEqual(es6Folder.bytes);
    expect(minified.bytes).toBeLessThanOrEqual(es6Folder.bytes);
    expect(minifiedGzip.bytes).toBeLessThanOrEqual(minified.bytes);
    expect(treeShaken.reductionFromBaselinePercent).toBeGreaterThan(0);
    expect(minified.reductionFromBaselinePercent).toBeGreaterThan(0);
    expect(minifiedGzip.reductionFromBaselinePercent).toBeGreaterThan(minified.reductionFromBaselinePercent);
  }, 60_000);
});

const srcDirectory = path.resolve(__dirname, '..', 'src');

/**
 * Returns the src-relative paths of zoom modules that contribute code to a tree-shaken bundle of the given components.
 * A module counts as a zoom module when its path mentions zoom.
 */
async function getBundledZoomModules(components: ReadonlyArray<string>): Promise<string[]> {
  const graph = await getModuleGraph([...components]);
  return graph
    .filter(node => node.renderedLength > 0 && node.id.startsWith(srcDirectory + path.sep))
    .map(node => path.relative(srcDirectory, node.id).split(path.sep).join('/'))
    .filter(relativePath => /zoom/i.test(relativePath))
    .sort();
}

/*
 * Zoom is opt-in: a chart that never imports ZoomAndPan or useZoom should not bundle the zoom code.
 * See https://github.com/recharts/recharts/issues/8510
 *
 * The lists below are the zoom modules that charts without zoom still bundle. They are compared exactly,
 * so a change that drops a module from a bundle must also drop it from the list, and the lists only shrink.
 * What is left is the small core of zoom that every chart needs: the zoom state and its selectors, the
 * viewport math that axis selectors apply to the axis range, and in cartesian charts the registry through
 * which zoom controls make series animate through zoom.
 */
const zoomModulesInChartsWithoutZoom: Record<string, ReadonlyArray<string>> = {
  'LineChart, Line, XAxis, YAxis': [
    'animation/zoomAnimationRegistry.tsx',
    'state/selectors/zoomSelectors.ts',
    'state/zoomSlice.ts',
    'util/zoom/projection.ts',
    'util/zoom/viewport.ts',
    'util/zoom/zoomSupport.ts',
  ],
  'BarChart, Bar, XAxis, YAxis': [
    'animation/zoomAnimationRegistry.tsx',
    'state/selectors/zoomSelectors.ts',
    'state/zoomSlice.ts',
    'util/zoom/projection.ts',
    'util/zoom/viewport.ts',
    'util/zoom/zoomSupport.ts',
  ],
  'PieChart, Pie': [
    'state/selectors/zoomSelectors.ts',
    'state/zoomSlice.ts',
    'util/zoom/viewport.ts',
    'util/zoom/zoomSupport.ts',
  ],
};

describe('tree-shaking: zoom is opt-in', () => {
  for (const [componentList, expectedZoomModules] of Object.entries(zoomModulesInChartsWithoutZoom)) {
    it(`${componentList} bundles only the expected zoom modules`, async () => {
      const bundledZoomModules = await getBundledZoomModules(componentList.split(', '));
      expect(
        bundledZoomModules,
        'The zoom modules bundled without zoom changed. If a module is no longer bundled, remove it from the list. ' +
          'If a new one is bundled, make sure it is reachable only from ZoomAndPan or useZoom.',
      ).toEqual(expectedZoomModules);
    }, 60_000);
  }

  it('bundles the zoom code when ZoomAndPan is imported', async () => {
    const bundledZoomModules = await getBundledZoomModules(['LineChart', 'Line', 'XAxis', 'YAxis', 'ZoomAndPan']);
    expect(bundledZoomModules).toEqual(
      expect.arrayContaining([
        'animation/zoomAwareAnimation.ts',
        'cartesian/zoomedLineLength.ts',
        'chart/zoom/ZoomAndPan.tsx',
        'chart/zoom/wheelGesture.ts',
        'state/selectors/zoomOffScreenSelectors.ts',
        'state/selectors/zoomProjectionSelectors.ts',
        'util/zoom/projectionMath.ts',
        'util/zoom/viewportMath.ts',
        'util/zoom/zoomActions.ts',
      ]),
    );
  }, 60_000);

  /*
   * ZoomAndPan bundles every gesture, also those its props switch off. Each gesture component bundles only
   * its own gesture, and a Brush, which changes the viewport itself, bundles none.
   */
  const gestureModules = [
    'chart/zoom/wheelGesture.ts',
    'chart/zoom/pointerGesture.ts',
    'chart/zoom/doubleClickGesture.ts',
    'chart/zoom/keyboardGesture.ts',
    'chart/zoom/touchGesture.ts',
  ];
  const gestureModulesByComponent: Record<string, ReadonlyArray<string>> = {
    ZoomWheel: ['chart/zoom/wheelGesture.ts'],
    ZoomPointer: ['chart/zoom/pointerGesture.ts', 'chart/zoom/doubleClickGesture.ts'],
    ZoomKeyboard: ['chart/zoom/keyboardGesture.ts'],
    ZoomTouch: ['chart/zoom/touchGesture.ts'],
    Brush: [],
  };
  for (const [component, expectedGestureModules] of Object.entries(gestureModulesByComponent)) {
    it(`${component} bundles no gestures but its own`, async () => {
      const bundledZoomModules = await getBundledZoomModules(['LineChart', 'Line', 'XAxis', 'YAxis', component]);
      expect(bundledZoomModules.filter(module => gestureModules.includes(module)).sort()).toEqual(
        [...expectedGestureModules].sort(),
      );
      expect(bundledZoomModules).toEqual(
        expect.arrayContaining(['animation/zoomAwareAnimation.ts', 'cartesian/zoomedLineLength.ts']),
      );
    }, 60_000);
  }

  it('ZoomAnnouncements bundles no gestures', async () => {
    const bundledZoomModules = await getBundledZoomModules([
      'LineChart',
      'Line',
      'XAxis',
      'YAxis',
      'ZoomAnnouncements',
    ]);
    expect(bundledZoomModules).toContain('chart/zoom/ZoomAnnouncements.tsx');
    expect(bundledZoomModules.filter(module => gestureModules.includes(module))).toEqual([]);
  });

  it('bundles the merged gesture settings only when a zoom hook reads them', async () => {
    const bundledZoomModules = await getBundledZoomModules(['LineChart', 'Line', 'XAxis', 'YAxis', 'useZoomGestures']);
    expect(bundledZoomModules).toContain('chart/zoom/zoomGestureSelectors.ts');
  }, 60_000);

  it('bundles the visible data range only with the hook or the Brush that reads it', async () => {
    const chart = ['LineChart', 'Line', 'XAxis', 'YAxis'];
    const visibleDataModule = 'util/zoom/dataIndexViewport.ts';
    expect(await getBundledZoomModules([...chart, 'useVisibleDataRange'])).toContain(visibleDataModule);
    expect(await getBundledZoomModules([...chart, 'Brush'])).toContain(visibleDataModule);
    expect(await getBundledZoomModules([...chart, 'useZoom', 'ZoomAndPan'])).not.toContain(visibleDataModule);
  }, 60_000);

  it('bundles the zoom-aware animation when useZoom is imported', async () => {
    const bundledZoomModules = await getBundledZoomModules(['LineChart', 'Line', 'XAxis', 'YAxis', 'useZoom']);
    expect(bundledZoomModules).toEqual(
      expect.arrayContaining(['animation/zoomAwareAnimation.ts', 'cartesian/zoomedLineLength.ts']),
    );
  }, 60_000);
});

describe('example bundles', () => {
  it('tracks examples that exist, each with a unique name', () => {
    const files = getTrackedExampleFiles();
    expect(files.filter(file => !existsSync(file))).toEqual([]);
    expect(new Set(files.map(getExampleBundleName)).size).toBe(files.length);
    expect(getExampleBundleName(path.join(exampleComponentsDirectory, 'LineChart', 'SimpleLineChart.tsx'))).toBe(
      'LineChart-SimpleLineChart',
    );
  });
});

describe.skipIf(!es6EntryExists)('example bundles integration', () => {
  const example = path.join(exampleComponentsDirectory, 'BarChart', 'AnimatedBarTimeSeriesExample.tsx');

  it('bundles the example, the es6 build and its dependencies, but not the website helpers', async () => {
    const graph = await getModuleGraph(example, appBundleOptions);
    const renderedIds = graph.filter(node => node.renderedLength > 0).map(node => node.id);
    const websiteDirectory = path.resolve(__dirname, '..', 'www', 'src');

    expect(renderedIds).toContain(example);
    expect(renderedIds.some(id => id.startsWith(path.resolve(__dirname, '..', 'es6') + path.sep))).toBe(true);
    expect(renderedIds.some(id => id.includes(`${path.sep}node_modules${path.sep}d3-scale${path.sep}`))).toBe(true);
    expect(renderedIds.filter(id => id.startsWith(websiteDirectory + path.sep) && id !== example)).toEqual([]);
    expect(renderedIds.some(id => id.startsWith(srcDirectory + path.sep))).toBe(false);
  }, 60_000);

  it('builds in production mode and minifies', async () => {
    const bundle = await buildExampleBundle(example);
    expect(bundle.name).toBe('BarChart-AnimatedBarTimeSeriesExample');
    expect(bundle.code).not.toContain('process.env.NODE_ENV');
    expect(bundle.gzipBytes).toBeGreaterThan(0);
    expect(bundle.gzipBytes).toBeLessThan(bundle.minifiedBytes);

    const unminified = getBundleSize(await treeshake(example, appBundleOptions));
    expect(bundle.minifiedBytes).toBeLessThan(unminified);
  }, 60_000);

  it('splits the minified bundle into modules that add up to its size', async () => {
    const bundle = await buildExampleBundle(example);
    const keys = Object.keys(bundle.modules);

    expect(Object.values(bundle.modules).reduce((sum, size) => sum + size, 0)).toBe(bundle.minifiedBytes);
    expect(keys).toContain('entry/www/src/docs/exampleComponents/BarChart/AnimatedBarTimeSeriesExample.tsx');
    expect(keys).toContain('src/cartesian/Bar.js');
    expect(keys.some(key => key.startsWith('node_modules/d3-scale/'))).toBe(true);
    // Everything else maps to a file; only rollup and terser glue is left over.
    expect(keys.filter(key => key.startsWith('local/'))).toEqual([]);
    expect(bundle.modules[UNATTRIBUTED_MODULE_KEY] ?? 0).toBeLessThan(bundle.minifiedBytes * 0.01);
  }, 60_000);
});

describe('bundle size formatting', () => {
  it('formats bytes into human readable units', () => {
    expect(formatBundleSize(512)).toBe('512 B');
    expect(formatBundleSize(1024)).toBe('1.00 KB');
    expect(formatBundleSize(1024 * 1024)).toBe('1.00 MB');
  });

  it('calculates reduction percentage', () => {
    expect(getReductionPercent(1000, 650)).toBe(35);
    expect(getReductionPercent(0, 100)).toBe(0);
  });
});

describe('matchComponentNamesInBundle', () => {
  it('should return matched component names in the bundle', () => {
    const code = `
    var Foo = 12345;
    const Bar = () => {};
    class Baz {};
    function Zoo() {}
    var NotLookingForMe = true;
    var foo = 'case sensitive'
    var FooPrefix = 'should not match Foo'
    `;
    const foundComponents = matchComponentNamesInBundle(code, ['LineChart', 'Foo', 'Bar', 'Baz', 'Zoo', 'NotInCode']);
    expect(foundComponents).toEqual(new Set(['Foo', 'Bar', 'Baz', 'Zoo']));
  });
});

describe('trace-bundle helpers', () => {
  it('prefers exact component module matches over broader path matches', () => {
    const graph: ReadonlyArray<ModuleGraphNode> = [
      { id: '/repo/src/index.ts', importedIds: [], importers: [], renderedLength: 0 },
      { id: '/repo/src/cartesian/Area.tsx', importedIds: [], importers: [], renderedLength: 10 },
      { id: '/repo/src/cartesian/ReferenceArea.tsx', importedIds: [], importers: [], renderedLength: 10 },
    ];

    expect(findMatchingModules(graph, 'Area').map(node => node.id)).toEqual(['/repo/src/cartesian/Area.tsx']);
  });

  it('returns only shortest import paths', () => {
    const graph: ReadonlyArray<ModuleGraphNode> = [
      { id: 'Area', importedIds: ['ActiveShapeUtils', 'LongHop'], importers: [], renderedLength: 1 },
      { id: 'ActiveShapeUtils', importedIds: ['Rectangle'], importers: ['Area'], renderedLength: 1 },
      { id: 'LongHop', importedIds: ['AnotherHop'], importers: ['Area'], renderedLength: 1 },
      { id: 'AnotherHop', importedIds: ['Rectangle'], importers: ['LongHop'], renderedLength: 1 },
      { id: 'Rectangle', importedIds: [], importers: ['ActiveShapeUtils', 'AnotherHop'], renderedLength: 1 },
    ];

    const nodeById = new Map(graph.map(node => [node.id, node]));

    expect(findShortestPaths('Area', 'Rectangle', nodeById, 8)).toEqual([['Area', 'ActiveShapeUtils', 'Rectangle']]);
  });
});

describe.skipIf(!es6EntryExists)('trace-bundle integration', () => {
  it('finds the path from the requested component module instead of the package entry', async () => {
    const graph = await getModuleGraph('Area');
    const area = findMatchingModules(graph, 'Area');
    const dot = findMatchingModules(graph, 'Dot');
    const nodeById = new Map(graph.map(node => [node.id, node]));

    expect(area).toHaveLength(1);
    expect(dot).toHaveLength(1);
    expect(findShortestPaths(area[0].id, dot[0].id, nodeById, 8)).toEqual([
      [
        path.resolve(__dirname, '..', 'src', 'cartesian', 'Area.tsx'),
        path.resolve(__dirname, '..', 'src', 'component', 'Dots.tsx'),
        path.resolve(__dirname, '..', 'src', 'shape', 'Dot.tsx'),
      ],
      [
        path.resolve(__dirname, '..', 'src', 'cartesian', 'Area.tsx'),
        path.resolve(__dirname, '..', 'src', 'component', 'ActivePoints.tsx'),
        path.resolve(__dirname, '..', 'src', 'shape', 'Dot.tsx'),
      ],
    ]);
  }, 30_000);
});
