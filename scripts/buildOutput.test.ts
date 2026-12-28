import { existsSync, readFileSync } from 'fs';
import { describe, it, expect } from 'vitest';
import { globSync } from 'glob';
import { Project, ts } from 'ts-morph';

import packageJson from '../package.json';

/**
 * If you see this test failing it means the build output has changed.
 *
 * If that is intentional - for example, you added a new file, or a new Chart type, all good!
 * Change the test and run build again.
 * If the test failure is in snapshots, then update the snapshots by running this command:
 *
 *    npm run test-build-output -- --update
 *
 * If you did not expect the output to change, then consider going back and review your changes.
 * We do not want to npm publish too many files, or not enough files.
 */
describe('expected folder structure', () => {
  describe('package.json', () => {
    it('should include output files', () => {
      expect(packageJson.files).toHaveLength(5);
      expect(packageJson.files).toContain('*.md');
      expect(packageJson.files).toContain('types');
      expect(packageJson.files).toContain('es6');
      expect(packageJson.files).toContain('umd');
      expect(packageJson.files).toContain('lib');
    });

    it('should point to a main file', () => {
      expect(packageJson.main).toEqual('lib/index.js');
      expect(existsSync(`./${packageJson.main}`)).toBe(true);
    });

    it('should point to a main module file', () => {
      expect(packageJson.module).toEqual('es6/index.js');
      expect(existsSync(`./${packageJson.module}`)).toBe(true);
    });

    it('should point to a jsnext:main file', () => {
      expect(packageJson['jsnext:main']).toEqual('es6/index.js');
      expect(existsSync(`./${packageJson['jsnext:main']}`)).toBe(true);
    });

    it('should point to a types file', () => {
      expect(packageJson.types).toEqual('types/index.d.ts');
      expect(existsSync(`./${packageJson.types}`)).toBe(true);
    });
  });

  async function checkFolderOutput(folder: string, snapshot: string) {
    return expect(globSync(folder, { dot: true, platform: 'linux' }).sort()).toMatchFileSnapshot(
      `./snapshots/${snapshot}.txt`,
    );
  }

  describe('types folder output', () => {
    it('should have expected files and no more', async () => {
      await checkFolderOutput('types/**/*', 'typesFiles');
    });

    it('accepts optional data and dataKey forwarded with exactOptionalPropertyTypes', () => {
      const project = new Project({
        compilerOptions: {
          strict: true,
          exactOptionalPropertyTypes: true,
          skipLibCheck: true,
          module: ts.ModuleKind.NodeNext,
        },
      });
      const consumer = project.createSourceFile(
        'consumer.ts',
        `
          import type { AreaProps, FunnelProps, LineProps } from './types/index';

          type Point = { value: number };
          declare const props: { data?: Point[]; dataKey?: 'value' };
          const line: LineProps<Point, number> = { data: props.data, dataKey: props.dataKey };
          const area: AreaProps<Point, number> = { data: props.data, dataKey: props.dataKey };

          const funnel: FunnelProps<Point, number> = { dataKey: 'value' };
          // @ts-expect-error Funnel requires a defined dataKey.
          const invalidFunnel: FunnelProps<Point, number> = { dataKey: undefined };

          // @ts-expect-error dataKey must still select a property of Point.
          const invalid: LineProps<Point, number> = { dataKey: 'missing' };
        `,
      );

      expect(consumer.getPreEmitDiagnostics().map(diagnostic => diagnostic.getMessageText())).toEqual([]);
    });

    it('should not import undeclared redux, redux-thunk, or immer packages in declaration files', () => {
      const dtsFiles = globSync('types/**/*.d.ts', { platform: 'linux' });
      expect(dtsFiles.length).toBeGreaterThan(0);

      const offendingFiles = dtsFiles.filter(file => {
        const content = readFileSync(file, 'utf8');
        return /from ['"](?:redux(?:-thunk)?|immer)['"]|import\(['"](?:redux(?:-thunk)?|immer)['"]\)/.test(content);
      });

      expect(offendingFiles).toEqual([]);
    });
  });

  describe('es6 folder output', () => {
    it('should have expected files and no more', async () => {
      await checkFolderOutput('es6/**/*', 'es6Files');
    });

    it('should not import immer at runtime', () => {
      const jsFiles = globSync('es6/**/*.js', { platform: 'linux' });
      expect(jsFiles.length).toBeGreaterThan(0);

      const offendingFiles = jsFiles.filter(file => {
        const content = readFileSync(file, 'utf8');
        return /from ['"]immer['"]/.test(content);
      });

      expect(offendingFiles).toEqual([]);
    });

    it('should preserve process.env.NODE_ENV instead of hardcoding the build target', () => {
      const logUtils = readFileSync('es6/util/LogUtils.js', 'utf8');
      const globalUtil = readFileSync('es6/util/Global.js', 'utf8');
      const store = readFileSync('es6/state/store.js', 'utf8');

      expect(logUtils).toContain('process.env.NODE_ENV');
      expect(globalUtil).toContain('process.env.NODE_ENV');
      expect(store).toContain('process.env.NODE_ENV');
    });
  });

  describe('markdown files output', () => {
    it('should have expected files and no more', async () => {
      await checkFolderOutput('*.md', 'markdownFiles');
    });
  });

  describe('umd folder output', () => {
    it('should have expected files and no more', async () => {
      await checkFolderOutput('umd/**/*', 'umdFiles');
    });

    it('should inline process.env.NODE_ENV in the UMD bundle', () => {
      const umdBundle = readFileSync('umd/Recharts.js', 'utf8');
      expect(umdBundle).not.toContain('process.env.NODE_ENV');
    });
  });

  describe('lib folder output', () => {
    it('should have expected files and no more', async () => {
      await checkFolderOutput('lib/**/*', 'libFiles');
    });

    it('should not require immer at runtime', () => {
      const jsFiles = globSync('lib/**/*.js', { platform: 'linux' });
      expect(jsFiles.length).toBeGreaterThan(0);

      const offendingFiles = jsFiles.filter(file => {
        const content = readFileSync(file, 'utf8');
        return /require\(['"]immer['"]\)/.test(content);
      });

      expect(offendingFiles).toEqual([]);
    });

    it('should preserve process.env.NODE_ENV instead of hardcoding the build target', () => {
      const logUtils = readFileSync('lib/util/LogUtils.js', 'utf8');
      const globalUtil = readFileSync('lib/util/Global.js', 'utf8');
      const store = readFileSync('lib/state/store.js', 'utf8');

      expect(logUtils).toContain('process.env.NODE_ENV');
      expect(globalUtil).toContain('process.env.NODE_ENV');
      expect(store).toContain('process.env.NODE_ENV');
    });
  });
});
