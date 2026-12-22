import type {
  BundleVisualizationEntry,
  BundleVisualizationNode,
} from '../../www/src/docs/exampleComponents/_bundleSize/types.ts';
import { formatBytes, type BundleMeasurement } from './report.ts';

type MutableNode = {
  name: string;
  fullPath: string;
  value: number;
  children?: MutableNode[];
};

function insertModule(root: MutableNode, modulePath: string, size: number): void {
  const segments = modulePath.split('/');
  let current = root;
  segments.forEach((segment, index) => {
    current.children ??= [];
    let child = current.children.find(candidate => candidate.name === segment);
    if (child == null) {
      child = { name: segment, fullPath: segments.slice(0, index + 1).join('/'), value: 0 };
      current.children.push(child);
    }
    child.value += size;
    current = child;
  });
}

/**
 * Turns a measured bundle into the data that the website's bundle size Treemap and Sunburst examples show.
 */
export function toVisualizationEntry(bundle: BundleMeasurement, generatedAt: string): BundleVisualizationEntry {
  const root: MutableNode = { name: 'bundle', fullPath: 'bundle', value: 0, children: [] };
  for (const [modulePath, size] of Object.entries(bundle.modules)) {
    root.value += size;
    insertModule(root, modulePath, size);
  }
  const tree: BundleVisualizationNode = root;
  return {
    examplePath: bundle.file,
    totalSize: root.value,
    totalSizeLabel: formatBytes(root.value),
    totalSizeTitle: 'Minified total',
    moduleCount: Object.keys(bundle.modules).length,
    generatedAt,
    stages: [
      {
        stage: 'minified',
        bytes: bundle.minifiedBytes,
        humanReadableSize: formatBytes(bundle.minifiedBytes),
        reductionFromBaselinePercent: 0,
      },
      {
        stage: 'minified+gzip',
        bytes: bundle.gzipBytes,
        humanReadableSize: formatBytes(bundle.gzipBytes),
        reductionFromBaselinePercent: 0,
      },
    ],
    tree,
  };
}
