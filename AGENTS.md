This is Recharts repository. Recharts is a React-based charting library.
The goal is to provide a simple, declarative, and composable way to build charts.
We value consistency, usability, and performance. Accessibility is important.

We do not solve internationalization. Do not hardcode any strings or formatting choices in the library code,
we expect the users of Recharts to provide localized strings as desired.

Read ./DEVELOPING.md for instructions how to develop this project.

Read ./CONTRIBUTING.md for guidelines on contributing to this project.

Install dependencies with `npm ci` from the repository root only. Never run `npm ci` or `npm install`
inside `www`: it is an npm workspace, and installing from there prunes the root `node_modules`.

The website in `www` consumes the built library. On a fresh checkout or worktree, run `npm run build`
once before running website tests or type checks (`npm run test-website`, `npm run check-types-website`),
otherwise they fail with unrelated errors.

When running unit tests, prefer to run a single test file:

```shell
npm run test -- path/to/TestFile.spec.tsx
```

If you run all tests at once using `npm test`, it may take a long time to complete.
Only do that when you want to verify that everything is working correctly.

To measure unit test coverage, use `npm run test-coverage` (not `vitest --coverage` directly: the
config needs the `unit:*` projects). Pass test files to scope the run, and read the result for the
source file you care about. The HTML report and `coverage-final.json` (per-statement hit counts)
are written to `coverage/`.

```shell
npm run test-coverage -- test/cartesian/Brush.spec.tsx
```

This project has a thorough pre-push git hook (build, test, check-types, lint) that can take around
5 minutes to complete. When running `git push`, allow a timeout of up to 10 minutes.

This project has a long history. You may observe some inconsistencies in coding style.
When making changes, prefer current best practices as described in CONTRIBUTING.md,
and try to improve the code style where possible and where relevant to the current task.
Do not attempt to fix too much at once, or when it is not related to the current changes.

Do not focus too much on fitting the existing style, if it is not ideal.

## Examples and demos: website, not Storybook

Storybook (the `storybook` folder) is being phased out and will be removed. Do not add new stories
or other new files to it. To demonstrate a feature or a use case, add an example to the website in
`www` and follow `.agents/skills/example/SKILL.md`. For visual regression coverage, use `test-vr`.

Fixing or updating existing stories is fine when a change breaks them.

## Bundle size and tree-shaking

Recharts is often one of the largest parts of an app's JavaScript, and users have asked for
smaller bundles for years (https://github.com/recharts/recharts/issues/2174). Even the smallest
chart costs about 85–97 KB minified and gzipped today. Treat every increase as a cost that needs
a reason, and prefer changes that make bundles smaller.

- Keep optional features opt-in. Code for a feature should be reachable only from the component
  or hook that turns it on, never from the chart, store, selectors or other code that every chart
  runs. Zoom is the model: charts without `ZoomAndPan` or `useZoom` bundle only its small core
  (https://github.com/recharts/recharts/issues/8510).
- `package.json` declares `"sideEffects": false`, so bundlers drop any module that nothing imports
  by name. Do not rely on code that runs on import, such as registering something or patching a global.
- Before adding a dependency or importing more of one, check how much it adds to a bundle.
- Check bundles whenever a change adds an import to shared code, adds a dependency, or adds a
  component or feature. Read "Bundle size and tree-shaking" in DEVELOPING.md for how.
- When `npm run test-treeshaking` fails because a bundle gained something, find the import chain
  and fix it. Change `scripts/treeshaking-groups/` only when the new content is intended, and say
  why in the PR. Lists that track known leftovers, like the zoom lists in
  `scripts/treeshaking.test.ts`, may only get shorter.
- Run `npm run build-es6` first: most tree-shaking tests skip themselves without the es6 build, and
  `npm run example-bundles` measures it, so rebuild it after changing `src`.

## Performance

Read "Measuring performance" in DEVELOPING.md before measuring or optimizing anything.

- Measure with `npm run perf-report`, which compares your branch with `main` in a real browser. Do not time charts in
  unit tests: jsdom does no layout or painting.
- Run it when a change can affect how much charts render or calculate: selectors, the store, rendering of
  series, axes or tooltips, zoom, Brush. Use `--filter` while you work. Put the rows that changed in the PR description,
  and say so if something got slower.
- It measures stories of the visual regression gallery. `--story <text>` measures any of them, listed or not.
- If nothing covers what you need to measure, add a story to `test-vr/tests/perf/`, list it in
  `perf-report/src/scenarios.ts`, and commit both with your change. Do not write throwaway benchmark scripts: the next
  person has to be able to repeat your measurement.
- If the suite itself cannot measure something, extend it, in `perf-report/` or `scripts/perf-report.ts`.
- Times are noisy and never fail a build. When you make something faster, also add a unit test that counts
  what got less, such as rendered elements, renders or selector calls, so that it stays that way.
- Never quote absolute times as a result. Only the difference between two sides of the same run means something.
- Do not run builds, tests or a second report while it measures.

## Visual regression tests

Read `test-vr/README.md` and `.agents/skills/vr-test/SKILL.md` before adding or
changing Playwright visual-regression tests. Specs use `testWithThemes`
from `test-vr/tests/fixtures`, which automatically renders legacy, light, and
dark Recharts theme variants. Do not expose theme selection through story
props, theme-specific test titles, or custom screenshot names.

Keep `prefers-color-scheme` (`colorScheme`) separate from Recharts theme
selection, and use the documented fixture options or `@recharts-theme-*` tags
for intentional exceptions; do not create a central exclusion list.

Run visual-regression tests and update screenshots through Docker only. Do not
commit generated `test-results` or `playwright-report` output.
