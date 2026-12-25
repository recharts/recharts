/*
 * The bundle report app. Shows bundle-report/data/report.json, written by scripts/bundle-report.ts.
 *
 *   npm run bundle-report        measure
 *   npm run bundle-report:dev    view at http://localhost:3200
 *   npm run bundle-report:build  build a static site with the data into bundle-report/dist
 */
import path from 'node:path';
import { defineConfig } from 'vite';

const repoRoot = path.join(__dirname, '..');

export default defineConfig({
  base: './',
  root: __dirname,
  publicDir: path.join(__dirname, 'data'),
  build: {
    emptyOutDir: true,
    outDir: path.join(__dirname, 'dist'),
    // A report page, not an app: Recharts and React in one chunk are fine.
    chunkSizeWarningLimit: 1024,
  },
  cacheDir: path.join(repoRoot, 'node_modules/.vite-bundle-report'),
  resolve: {
    alias: {
      /*
       * The charts use this checkout's Recharts sources, so each PR's report is drawn by that PR's Recharts.
       */
      recharts: path.join(repoRoot, 'src'),
      react: path.join(repoRoot, 'node_modules/react'),
      'react-dom': path.join(repoRoot, 'node_modules/react-dom'),
      'react-is': path.join(repoRoot, 'node_modules/react-is'),
    },
  },
  server: {
    port: 3200,
  },
});
