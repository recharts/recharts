This is a development guide.
If you want to know the guidelines we follow then read [CONTRIBUTING.md](CONTRIBUTING.md).

# Setup development environment

```sh
git clone https://github.com/recharts/recharts.git
cd recharts
npm install # the right Node version can be found in .nvmrc file
```

**Note for Windows users:** `npm install` may fail because `@codecov/bundle-analyzer` is only supported on Linux/Darwin. If that happens, run `npm install --force` to continue the setup.

# Linting and types

You may also want to enable ESLint and Prettier configuration in your favourite IDE.

```sh
npm run lint
npm run check-types
```

## Import restrictions

The project enforces that all imports from `recharts` must use the public API entry point. Imports from internal paths like `recharts/types/*` or `recharts/src/*` are not allowed and will fail the linter.

**Good:**

```typescript
import { TooltipIndex, DataKey, BarRectangleItem } from 'recharts';
```

**Bad:**

```typescript
import { TooltipIndex } from 'recharts/types/state/tooltipSlice'; // ❌ Will fail lint
import { DataKey } from 'recharts/src/util/types'; // ❌ Will fail lint
```

This ensures that consumers of the library only depend on stable, public APIs.

# Automated testing

## Running unit tests

Most unit tests are in the `test` directory, some others are in `www/test`.

Run all tests:

```sh
npm run test
```

Run a specific test file:

```sh
npm run test -- path/to/TestFile.spec.tsx
```

## Running mutation tests

Mutation tests may take several hours to complete.
You may want to first open `./stryker.config.mjs` and set the `mutate` property to a specific file or directory
that you want to test. That may take 5-10 minutes to run.

Mutation tests do not run in CI.

```sh
npm run test-mutation
```

## Storybook

To run the Storybook UI:

```sh
npm run storybook
```

and then browse to http://localhost:6006.

While the storybook is running:

```sh
npm run test-storybook
```

## Run visual regression tests (using playwright)

The VR tests use Playwright's component testing model with stories and a Vite gallery:
https://playwright.dev/docs/test-components.
The JSX for each scenario lives in a `*.story.tsx` file next to the spec, and the spec mounts it
by story id with the `mountStory` fixture. See `test-vr/README.md` for details.
The Playwright mount page at `/gallery/index.html` is intentionally blank until a test calls
`window.mount`; it is not a human-facing story index.

VR specs import `testWithThemes` from `test-vr/tests/fixtures`. Each test runs
in legacy, light, and dark projects for Chromium, Firefox, and WebKit. Do not
pass a Recharts theme through story props or test titles. Use
`testWithThemes.use({ rechartsThemes: [...] })` or
`@recharts-theme-legacy`, `@recharts-theme-light`, and
`@recharts-theme-dark` tags for intentional exceptions. These selectors control
the Recharts theme only; Playwright's `colorScheme` remains the independent
`prefers-color-scheme` setting.

### Prerequisites

Playwright tests are running inside Docker. You will need to have Docker installed and running.
See https://docs.docker.com/get-started/get-docker/. You do not need Docker account or login.

You only need to do this once.

### Build the Docker image

This takes two or three minutes to complete.
You will need to re-build every time you make a change to dependencies in `package.json`.

```sh
npm run test-vr:prepare
```

### Run the tests

Now, the usual loop. Write a new test, run it, fix it, repeat.

```sh
npm run test-vr
```

To run one spec or one project while developing:

```sh
npm run test-vr -- test-vr/tests/ThemeVariants.spec-vr.tsx
npm run test-vr -- --project=chromium-dark --grep="LineChart"
```

Alternatively, the UI playwright mode is available as well:

```sh
npm run test-vr:ui
```

This starts Playwright UI on http://localhost:8080 and keeps the Vite gallery server available on
port 3100. While the command is running, use http://localhost:3100/gallery/preview.html to browse
and click through the stories manually. The preview page mounts each selected story with its
default props in isolated legacy, light, and dark panels. Both gallery HTML pages use the shared
`gallery/entry.tsx`, and preview iframes load `/gallery/index.html` so they exercise the same mount
path as Playwright. Do not expect `/gallery/index.html` to display a navigation page.

If you want to record new snapshots or update the old ones, you can run:

```sh
npm run test-vr:update
```

For a targeted migration, update only the affected spec and project set:

```sh
npm run test-vr:update -- test-vr/tests/ThemeVariants.spec-vr.tsx
npm run test-vr:update -- --project=chromium-light --grep="LineChart"
```

Each test gets a legacy snapshot named after the browser project (for example
`chromium`) plus light and dark snapshots from the `-light` and `-dark`
projects. Commit intentional files created in `test-vr/__snapshots__`; do not
commit `test-results` or `playwright-report`.

### See VR test results

Open http://localhost:9323 in your browser to see the results of the tests.
The CLI will tell you to run a "show-report" which is not necessary because there is already a Docker container running
in the background and serving the report. Just open the URL in your browser.

CI runs all nine configured projects: `chromium`, `firefox`, `webkit`, and the
`-light` and `-dark` project for each browser.

# Bundle size and tree-shaking

Apps import a few components from Recharts, and their bundler drops the rest. How much is dropped
depends on how the modules import each other, so a single new import in shared code can add
kilobytes to every chart. These tools bundle with rollup and measure what is left.

Build the es6 output first, and again after changing `src`:

```sh
npm run build-es6
```

## Tree-shaking tests

```sh
npm run test-treeshaking
```

For every stable export, this bundles the export alone and checks which other exports end up in the bundle.
`scripts/treeshaking-groups/<Name>.ts` lists the exports that are currently expected next to `<Name>`;
an export without a file there should bundle only itself. The zoom tests in `scripts/treeshaking.test.ts`
list the zoom modules that charts without zoom still bundle.

Without the `es6` folder the per-export tests are skipped instead of failing, so check that they ran.

When a test fails because a bundle gained something, find out why before changing an expected list.
Update the list only when the new content is intended, and shorten lists whenever a fix removes something.

## Finding why something is bundled

```sh
npm run trace-bundle -- --from Area --to Pie
```

This prints how much of the second module ends up in the bundle of the first, and the shortest import
chains between them. A module can be imported and still be removed completely; the output says so.
`--to` also matches part of a path, such as `--to polar`.

## Measuring size

```sh
npm run example-bundles
```

This builds selected website examples the way an app would ship them: the es6 build with its dependencies,
in production mode, tree-shaken and minified. It prints the minified and gzipped size of each.
To check a change, run it on `main` and on your branch, running `npm run build-es6` before each, and compare.
Pass example paths to measure other examples, and `--out <dir>` to keep the minified files.
The tracked examples are listed in `TRACKED_EXAMPLES` in `scripts/example-bundles.ts`.

```sh
node scripts/treeshaking.ts Line XAxis YAxis
node scripts/treeshaking.ts path/to/file.tsx
```

This bundles components, or any file, without their dependencies and prints the size at each stage,
from the whole es6 folder down to minified and gzipped.

## In CI

- The "Treeshaking Test" job runs `npm run test-treeshaking`.
- The "Bundle size" job uploads to Codecov, which keeps the history and comments on pull requests:
  - the `lib`, `es6` and `umd` folders
  - tree-shaken groups of components
  - the tracked examples as the `recharts/examples` bundle, one file per example
- BundleWatch checks the tree-shaken groups against size limits in `.bundlewatch.config.json`.

# Manual testing

## recharts.github.io local run

To manually test Recharts in a real application environment, you can use the `www` directory which contains the source code
for the Recharts documentation website https://recharts.github.io.

You can add a new example and commit it too!

To run the website locally in dev mode with hot-reloading:

```sh
npm run start -w www
```

When running locally, the website pulls the Recharts library from the local filesystem.

When you make changes to the Recharts source code, you need to re-build it for the changes to be reflected in the website:

```sh
npm run build
```

In production build, the website pulls recharts from npm registry.

## Storybook

You can also use Storybook for manual testing of individual components.

```sh
npm run storybook
```

When adding new stories, mind that all stories here are also used for automated visual regression tests,
using Chromatic cloud infrastructure.

Chromatic are very generous and free for open source projects,
however we already have so many stories that we hit the limit for open source plan in some months.

For this reason, try to keep storybook for high fidelity examples, the ones you want to see published on the website
and in storybook UI. For low fidelity tests, use unit tests or VR tests instead.

## Playwright UI mode

You can also use Playwright in UI mode for manual testing. This opens the Playwright UI where you
can see the tests running and inspect before-and-after snapshots:

```sh
npm run test-vr:ui
```

The same command serves the human-facing story preview at
http://localhost:3100/gallery/preview.html. The Playwright-only mount target at
http://localhost:3100/gallery/index.html remains blank when opened directly.
The preview page renders each selected story in isolated legacy, light, and dark panels.
Theme projects select their variant through the Playwright project
configuration; opening the mount target directly does not preview the project
matrix.

# Releasing new versions

[Releases](https://github.com/recharts/recharts/releases) are automated via GH Actions - when a new release is created
in GH, CI will trigger that:

1. Installs dependencies
2. Runs a build
3. Runs `npm publish` with the appropriate npm dist-tag

GitHub releases are created by maintainers manually.

The GitHub release tag must match the `package.json` version, with a leading `v`.

## Stable releases

For a normal release, use a stable semver version such as `3.8.2`.

1. Run `npm version 3.8.2`
2. Push the version commit and tag
3. Create a GitHub release with tag `v3.8.2` via GitHub UI, and add release notes
4. The publish workflow will release the package to npm

## Alpha and canary releases

For prereleases, use a semver prerelease identifier in `package.json`, for example `3.8.2-alpha.0` or `3.8.2-canary.0`.

1. Update `package.json` to the prerelease version. For example:

```sh
npm version 3.8.2-canary.0
```

2. Push the version commit and tag
3. Create a GitHub prerelease with the matching tag, for example `v3.8.2-alpha.0` or `v3.8.2-canary.0`
4. The publish workflow will derive the npm dist-tag from the prerelease identifier and publish to `alpha` or `canary`, so `latest` stays unchanged

# Folder structure

Source code:

- `src` - source code for Recharts library
- `test` - unit tests
- `test-vr` - visual regression tests (using Playwright)
- `www` - source code for Recharts documentation website recharts.github.io
- `storybook` - Storybook stories for Recharts components, and Storybook config+scaffolding
- `scripts` - helper scripts for development and releases
- `.husky` and `.github` - git hooks and GitHub Actions workflows for CI

Autogenerated code:

Running `npm run build` generates the following folders:

- `lib` - compiled output of Recharts library in CJS format - published to npm
- `es6` - compiled output of Recharts library in ESM format - published to npm
- `umd` - compiled output of Recharts library in UMD format - published to npm
- `types` - generated TypeScript declaration files - published to npm
- `build` - output of `tsc` build - we don't use this for anything at all I think

Running `npm run test-coverage` generates:

- `coverage` - code coverage report

Running `npm run test-mutation` generates:

- `reports` - mutation testing report

Running `npm run omnidoc` generates:

- all `www/src/docs/api/*API.tsx` files - these are later used to generate API reference pages on the website on URL `/docs/api/*`
- all `storybook/stories/API/arg-types/*Args.ts` files - these are later used by Storybook to show props tables for components, and to generate
  controls for props in Storybook UI
- `www/src/docs/api/index.ts` - exports all generated API docs

These generated files are excluded from the repository via `.gitignore` to reduce noise. They are generated automatically during build.
If you need to add a manual file in these directories (e.g. a manual MDX file), you must force add it to git: `git add -f path/to/file`.

If you want to modify any of the autogenerated code, you need to modify the JSDoc comments and/or TypeScript definitions in the appropriate source files in `src` folder,
and then run `npm run omnidoc` to update the generated files.
The `npm run omnidoc` command is also run automatically as part of `npm run build`.

# Staging environment

Recharts publishes the website and VR test results automatically on every merge in staging environment:

- https://recharts.github.io/recharts/canary/www/ : website preview of what it will look like once published
- https://recharts.github.io/recharts/canary/vr-gallery/preview.html : Playwright gallery, source for visual regression tests
- https://recharts.github.io/recharts/canary/vr-tests/ : Playwright test report
