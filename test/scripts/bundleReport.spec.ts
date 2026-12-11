import { describe, expect, it } from 'vitest';
import {
  compareSnapshots,
  COMMENT_MARKER,
  formatDelta,
  formatPercent,
  getDelta,
  getDeltaPercent,
  getModuleChanges,
  getStatus,
  getWebUrl,
  renderForkComment,
  renderMarkdownSummary,
  type BundleMeasurement,
  type BundleSnapshot,
} from '../../bundle-report/src/report';

function bundle(name: string, gzipBytes: number, modules: Record<string, number> = {}): BundleMeasurement {
  return { name, file: `www/${name}.tsx`, minifiedBytes: gzipBytes * 3, gzipBytes, modules };
}

function snapshot(label: string, sha: string, bundles: BundleMeasurement[]): BundleSnapshot {
  return { label, sha, generatedAt: '2026-12-09T00:00:00.000Z', bundles };
}

describe('compareSnapshots', () => {
  it('pairs bundles by name and keeps bundles that exist on one side only', () => {
    const head = snapshot('PR #1', 'aaaaaaaaaa', [bundle('Bar', 100), bundle('New', 50)]);
    const base = snapshot('main', 'bbbbbbbbbb', [bundle('Old', 70), bundle('Bar', 90)]);

    const rows = compareSnapshots(head, base);

    expect(rows.map(row => [row.name, row.base?.gzipBytes ?? null, row.head?.gzipBytes ?? null])).toEqual([
      ['Bar', 90, 100],
      ['New', null, 50],
      ['Old', 70, null],
    ]);
    expect(rows.map(row => getStatus(row, 'gzipBytes'))).toEqual(['bigger', 'added', 'removed']);
    const [changed, added] = rows;
    if (changed == null || added == null) {
      throw new Error('Expected two rows');
    }
    expect(getDelta(changed, 'gzipBytes')).toBe(10);
    expect(getDeltaPercent(changed, 'gzipBytes')).toBeCloseTo(11.11, 2);
    expect(getDelta(added, 'gzipBytes')).toBeNull();
  });

  it('has no base side without a base snapshot', () => {
    const rows = compareSnapshots(snapshot('main', 'aaaaaaa', [bundle('Bar', 100)]), null);
    expect(rows).toHaveLength(1);
    expect(rows[0]?.base).toBeNull();
  });
});

describe('getModuleChanges', () => {
  it('lists changed, added and removed modules, biggest change first', () => {
    const [row] = compareSnapshots(
      snapshot('PR', 'a', [bundle('Bar', 1, { 'src/a.js': 100, 'src/b.js': 50, 'src/new.js': 10 })]),
      snapshot('main', 'b', [bundle('Bar', 1, { 'src/a.js': 100, 'src/b.js': 80, 'src/gone.js': 500 })]),
    );

    if (row == null) {
      throw new Error('Expected a row');
    }
    expect(getModuleChanges(row)).toEqual([
      { path: 'src/gone.js', base: 500, head: 0, delta: -500 },
      { path: 'src/b.js', base: 80, head: 50, delta: -30 },
      { path: 'src/new.js', base: 0, head: 10, delta: 10 },
    ]);
  });
});

describe('formatting', () => {
  it('signs changes', () => {
    expect(formatDelta(2048)).toBe('+2.00 KB');
    expect(formatDelta(-12)).toBe('−12 B');
    expect(formatDelta(0)).toBe('0 B');
    expect(formatPercent(1.234)).toBe('+1.23%');
    expect(formatPercent(-0.001)).toBe('−<0.01%');
  });
});

describe('renderMarkdownSummary', () => {
  it('lists the changed bundles first and all bundles in a collapsed table', () => {
    const markdown = renderMarkdownSummary({
      schemaVersion: 1,
      head: snapshot('PR #7', '1234567890', [bundle('Bar', 2048), bundle('Pie', 1000)]),
      base: snapshot('main', 'abcdef0123', [bundle('Bar', 1024), bundle('Pie', 1000)]),
      reportUrl: 'https://example.com/report/',
    });

    expect(markdown).toBe(`${COMMENT_MARKER}
### Bundle size

From \`abcdef0\` (main) (before) to \`1234567\` (PR #7) (after): 1 bigger, 1 unchanged. Sizes are minified and gzipped. [Open the full report](https://example.com/report/).

| Bundle | main (before) | PR #7 (after) | Change |
| --- | ---: | ---: | ---: |
| Bar | 1.00 KB | 2.00 KB | **+1.00 KB** (+100.00%) |

<details><summary>All 2 bundles</summary>

| Bundle | main (before) | PR #7 (after) | Change |
| --- | ---: | ---: | ---: |
| Bar | 1.00 KB | 2.00 KB | **+1.00 KB** (+100.00%) |
| Pie | 1000 B | 1000 B | — |

</details>
`);
  });

  it('says when nothing changed', () => {
    const markdown = renderMarkdownSummary({
      schemaVersion: 1,
      head: snapshot('PR #7', '1234567890', [bundle('Bar', 100)]),
      base: snapshot('main', 'abcdef0123', [bundle('Bar', 100)]),
    });
    expect(markdown).toContain('No bundle changed size.');
    expect(markdown).not.toContain('Open the full report');
  });

  it('lists sizes without comparing when there is no base', () => {
    const markdown = renderMarkdownSummary({
      schemaVersion: 1,
      head: snapshot('main', '1234567890', [bundle('Bar', 100)]),
      base: null,
    });
    expect(markdown).toContain('Minified and gzipped sizes of 1 example bundles at `1234567`.');
    expect(markdown).toContain('| Bar | 100 B |');
  });
});

describe('getWebUrl', () => {
  it('keeps web URLs', () => {
    expect(getWebUrl('https://github.com/recharts/recharts/pull/1')).toBe(
      'https://github.com/recharts/recharts/pull/1',
    );
  });

  // eslint-disable-next-line no-script-url -- the URL that must be rejected
  it.each(['javascript:alert(1)', ' JavaScript:alert(1)', 'data:text/html,hi', '//example.com', undefined, 1])(
    'rejects %s',
    url => {
      expect(getWebUrl(url)).toBeUndefined();
    },
  );
});

describe('renderForkComment', () => {
  const pullRequest = {
    repository: 'recharts/recharts',
    number: 12,
    headSha: 'a'.repeat(40),
    baseRef: 'main',
    runId: 345,
    artifactId: 678,
  };
  const report = {
    schemaVersion: 1,
    head: snapshot('PR #12', 'c'.repeat(40), [bundle('Bar', 2048)]),
    base: snapshot('main', 'b'.repeat(40), [bundle('Bar', 1024)]),
  };

  it('shows the size change and how to get the report', () => {
    const comment = renderForkComment(report, pullRequest);

    expect(comment.startsWith(COMMENT_MARKER)).toBe(true);
    expect(comment).toContain('| Bar | 1.00 KB | 2.00 KB | **+1.00 KB** (+100.00%) |');
    expect(comment).toContain('(https://github.com/recharts/recharts/actions/runs/345/artifacts/678)');
    expect(comment).toContain('gh run download 345 --repo recharts/recharts --name bundle-report');
  });

  it('takes no text or links from the report', () => {
    const comment = renderForkComment(
      {
        ...report,
        head: { ...report.head, label: '@someone', sha: '[click](https://example.com)' },
        base: { ...report.base, label: '<img src=x>' },
        reportUrl: 'https://example.com/report',
        sourceUrl: 'https://example.com/source',
      },
      pullRequest,
    );

    expect(comment).not.toContain('example.com');
    expect(comment).not.toContain('@someone');
    expect(comment).not.toContain('<img');
    expect(comment).toContain('`aaaaaaa` (PR #12)');
  });

  it.each([
    ['a name with a link', { ...report, head: snapshot('x', 'c', [bundle('[a](https://example.com)', 1)]) }],
    ['a name with a mention', { ...report, head: snapshot('x', 'c', [bundle('@someone', 1)]) }],
    ['a size that is text', { ...report, head: { bundles: [{ name: 'Bar', minifiedBytes: 1, gzipBytes: '1' }] } }],
    ['a base hash that is text', { ...report, base: { ...report.base, sha: '@someone' } }],
    ['an unknown version', { ...report, schemaVersion: 2 }],
  ])('rejects %s', (_, untrustedReport) => {
    expect(() => renderForkComment(untrustedReport, pullRequest)).toThrow(Error);
  });
});
