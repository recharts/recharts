This is a development guide.
If you want to know the guidelines we follow then read [CONTRIBUTING.md](CONTRIBUTING.md).

# Setup development environment

```sh
git clone https://github.com/recharts/recharts.git
cd recharts
npm install # the right Node version can be found in .nvmrc file
```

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
npm run bundle-report
npm run bundle-report:dev
```

The first command compares your branch with `main`, the second shows the result at http://localhost:3200.
The report measures selected website examples the way an app would ship them: the es6 build with its
dependencies, in production mode, tree-shaken and minified. For each example it shows the minified and gzipped
size on both sides, and which modules grew, shrank, appeared or disappeared.

It rebuilds your es6 output, checks out the commit where your branch forked from `origin/main` into a temporary
git worktree, builds it, and measures both with your branch's measuring code. The measurement of `main` is
cached, so later runs against the same commit skip it. `--base <ref>` compares with another commit,
`--no-base` only measures your branch, and `--skip-build` uses your existing es6 build.

To compare any two commits, branches or tags, leaving your checkout out, pass both:

```sh
npm run bundle-report -- --base v3.11.0 --head v3.11.3
```

Both are then built in temporary worktrees and named by their package.json version and short hash.
Each side measures its own copy of the tracked examples, so an example that a commit does not have is left out.
The tracked examples are listed in `TRACKED_EXAMPLES` in `scripts/example-bundles.ts`.

```sh
npm run example-bundles
```

This prints the sizes of the tracked examples on your checkout only, without comparing.
Pass example paths to measure other examples, and `--out <dir>` to keep the minified files.

```sh
node scripts/treeshaking.ts Line XAxis YAxis
node scripts/treeshaking.ts path/to/file.tsx
```

This bundles components, or any file, without their dependencies and prints the size at each stage,
from the whole es6 folder down to minified and gzipped.

## In CI

- The "Treeshaking Test" job runs `npm run test-treeshaking`.
- The "Bundle size" job runs `npm run bundle-report`. On a pull request it compares the PR with `main`
  (the first parent of the PR's merge commit). On `main` it only measures, as there is nothing to compare with.
  Its summary is in the job summary, and for PRs also in a PR comment that later pushes update.
  The report is published to GitHub Pages, see [Staging environment](#staging-environment).
  Reports of PRs from forks are not published. Their comment, posted by the
  "Bundle report comment for forks" workflow after the whole CI run, says how to download the report
  and view it locally.
- BundleWatch checks the tree-shaken component groups and three production examples (a minimal line chart,
  a line chart with axes, grid, tooltip and legend, and a radar chart with polar axes and grid). The example limits
  in `.bundlewatch.config.json` apply after minification and gzip, using the dependencies in the lockfile.
  To check them locally, run `npm run build-es6`, `npm run build-umd`, then `npm run bundlewatch -- --no-compare`.

# Measuring performance

```sh
npm run perf-report
```

This compares how much CPU time charts take on your branch and on `main`, in a real browser. The charts are
stories of the visual regression gallery in `test-vr`. It renders each one, and then hovers, pans or drags the Brush.
For each chart it shows:

- **first render**: CPU time of the main thread until the chart is there.
- **per step**: CPU time of one step of the interaction, such as one mouse move.
- **elements**: how many SVG elements the chart has at the end. Unlike the times, this is exact and the same on every computer.

It builds your branch and the commit where it forked from `origin/main`, the same way as `npm run bundle-report`,
and both run in the same session, taking turns. The build of `main` is cached, the times never are: they depend on the
computer and on what else it is doing, so only compare times from the same run. Close other busy programs first.

The whole suite takes about two minutes. While you work on something, measure less:

```sh
npm run perf-report -- --filter bar
npm run perf-report -- --filter zoom,brush --points 500,5000
```

`--filter` searches the listed scenarios. `--story` searches all stories of the gallery instead, so you can measure any
chart that has a visual regression test. It measures only the first render, unless you pass `--interaction hover`, `hoverPlot`, `brush` or `pan`:

```sh
npm run perf-report -- --story Treemap
npm run perf-report -- --story www/Panorama --interaction hover
```

`--base <ref>` compares with another commit, `--base <ref> --head <ref>` compares any two, `--no-base` only measures your
branch, `--skip-build` uses your existing es6 build, and `--repeats <n>` changes how many times each chart runs.
All runs are in `perf-report/data/report.json`, and `perf-report/data/summary.md` is a table to paste in a PR.

The browser is the Chromium that belongs to the installed Playwright, or your Chrome if that is missing.
To install the former, run `npx playwright install chromium`. Unlike the visual regression tests, this does not need Docker:
fonts and anti-aliasing do not matter here, and both sides always run in the same browser.

## Reading the result

A time is called slower or faster only when the median changed by 10% or more and every run of one side was slower than
every run of the other. With fewer than four `--repeats` there is no verdict on times, because then this happens by chance.
More `--repeats` make the medians steadier, but a change below 10% never gets a verdict: compare the medians yourself.
Times of one or two milliseconds vary the most. To check that a change is real, run it again with the same `--filter`.

The report never fails because something got slower. It exits with an error only when a scenario cannot run on your branch.
It does not run in CI.

## Adding a scenario

Add one when you measure something that the suite does not cover yet, instead of writing a script that you throw away.
A scenario is a story and an interaction, listed in `perf-report/src/scenarios.ts`.

Use an existing story if there is one. Most stories have only a few data points, which is fine for measuring the first render,
but hides costs that grow with the data. For those, add a story to `test-vr/tests/perf/`:

- Take the amount of data from a `points` prop, with a default. `--points` sets it.
- Import Recharts from `recharts`. Both sides run the same story, and a base that does not have the feature yet is
  reported as "could not run" for that story only.
- Set `isAnimationActive={false}` on the series. How many frames an animation takes depends on the computer.
- Use the same data every time: no random numbers, no current time.
- It does not need a spec or a screenshot. It does show up in the gallery preview.

Interactions are in `perf-report/src/interactions.ts`. They only send DOM events, so that they work with any story.
Every step has to change something in the chart. The report fails the scenario if a step changes nothing, because then it
measures nothing.

Every listed scenario makes the whole suite slower for everyone. List one if it runs code that the others do not, and
leave the rest to `--story`.

Then run it with `--filter`, and check that your branch against itself shows no change: commit, and use
`--base HEAD --head HEAD`.

## Keeping an improvement

Times cannot fail a build reliably, but counts can. When a change makes a chart render fewer elements, render less often or
calculate less often, also add a unit test in `test` that checks the count.
To count selector calls, use the `spy` that `createSelectorTestCase` in `test/helper/createSelectorTestCase.tsx` returns.

# Manual testing

## recharts.github.io local run

To manually test Recharts in a real application environment, you can use the `www` directory which contains the source code
for the Recharts documentation website https://recharts.github.io.

You can add a new example and commit it too! This is the place for demos of features and use cases,
see [Adding examples](#adding-examples).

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

## Adding examples

Add demos of features and use cases to the website, in `www/src/docs/exampleComponents/<Component>/`.
[`.agents/skills/example/SKILL.md`](.agents/skills/example/SKILL.md) describes how to write one, and works
both as a skill for coding agents and as a guide for people. Pull requests from forks can add examples
and their visual regression tests without any secrets or third-party quota.

## Storybook

**Storybook is deprecated and will be removed. Do not add new stories**, add a website example instead.
It is a separate framework to maintain, its visual tests run in the Chromatic cloud, which limits how many
snapshots we can take each month, and they do not run on pull requests from forks.

Existing stories still run in CI, so update them when your change breaks one. To run them locally:

```sh
npm run storybook
```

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
- `storybook` - deprecated Storybook stories and config, see [Storybook](#storybook). Do not add to it
- `scripts` - helper scripts for development and releases
- `bundle-report` - the app that shows the bundle size report
- `perf-report` - which stories of `test-vr` the performance report measures, and how it interacts with them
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

## Types

We use TypeScript for type safety. Some rules to follow:

- Never use `any` type. Implicit or explicit.
- Prefer `unknown` over `any`. Refine the type.
- Type your function parameters and return values explicitly, do not rely on implicit any or inference. Exceptions are React components and trivial functions where the types are obvious.
- Do not use `as` type assertions, ever. The only exception is `as const`.
- Do not use `!` non-null assertions. Check for `null` and `undefined` instead.

ESLint enforces `any`, `as`, and `!` in all TypeScript files. Older code still has many of these; they are listed
in `eslint-suppressions.json` so that lint passes. This file is a ratchet:

- New violations fail lint. Do not add them to the suppressions file; CI checks that the number of suppressions never grows.
- When you fix a suppressed violation, lint fails until you update the file: `npm run lint -- --prune-suppressions`.

The same ratchet applies to `cloneElement` (rule `recharts/no-clone-element`). Do not clone elements;
render a new element with explicit props instead.

# Staging environment

Recharts publishes the website and VR test results automatically on every merge in staging environment:

- https://recharts.github.io/recharts/canary/www/ : website preview of what it will look like once published
- https://recharts.github.io/recharts/canary/vr-gallery/preview.html : Playwright gallery, source for visual regression tests
- https://recharts.github.io/recharts/canary/vr-tests/ : Playwright test report
- https://recharts.github.io/recharts/canary/bundle-size/ : bundle sizes of the tracked examples

Pull requests from this repository get the same under `pr-<number>/`, where the bundle size report compares
the PR with `main`. The PR comments link to them.
