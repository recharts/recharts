---
name: example
description: Create new example charts for Recharts documentation website. Use for any new demo or showcase, including when asked for a Storybook story (Storybook is deprecated)
---

# What is an example?

Example is a JSX component that renders a chart. It is used in guides, API documentation and the website's Examples pages to demonstrate how to use Recharts features.

Website examples replace Storybook stories, which are deprecated. Do not add new files to `storybook/`.

# Structure of an example

Recharts example is a single file. This file is meant to work as a standalone component, that demonstrates a specific feature of Recharts.
It must not import any internal Recharts components or utilities, but only use the public API of Recharts. Meaning: only imports directly from `recharts` package are allowed.

We inject certain dependencies by default, these are also allowed:

- 'react'
- 'react-dom'
- 'react-is'
- '@recharts/devtools'

The example file must export a single React component as default export.

Here is an example of a valid example file. Real example will use more Recharts components and features, but this is just to show the structure of the file and how to use the injected dependencies.:

```tsx
import { generateMockData, MockDataType, RechartsDevtools } from '@recharts/devtools';
import { Area, AreaChart, createHorizontalChart, XAxis, YAxis } from 'recharts';

const lengthOfData = 10;
const seed = 123; // we use seed instead of truly random data so that we have consistent data across renders and we can run VR tests
const data = generateMockData(lengthOfData, seed);

const Typed = createHorizontalChart<MockDataType, string, number>()({ AreaChart, Area, XAxis, YAxis });

export default function Example() {
  return (
    <Typed.AreaChart width={400} height={400} data={data}>
      <Typed.XAxis dataKey="label" />
      <Typed.YAxis />
      <Typed.Area dataKey="y" />
      <RechartsDevtools />
      {/* ... more components */}
    </Typed.AreaChart>
  );
}
```

# `@recharts/devtools` helpers

[`@recharts/devtools`](https://github.com/recharts/devtools) has convenience helpers for writing examples and tests:

- `generateMockData(length, seed)` - returns reproducible data with the keys `label`, `x`, `y` and `z`, so you
  don't have to hardcode data. Its item type is `MockDataType`. Optional but recommended.
- `generateMockMarketData(length, seed)` - reproducible `time`, `open`, `close`, `low` and `high` values for financial charts.
- `RechartsDevtools` - child component for debugging. Strongly recommended for every chart.

# Type safety

For cartesian charts, prefer `createHorizontalChart` or `createVerticalChart` from `recharts`. Pick the one that
matches the chart `layout`, give it the data type and the category and value types, and pass it the components
you use. The components it returns check `data` and `dataKey` against your data type, so typos fail the type check.

```tsx
// layout="vertical": the XAxis holds numbers, the YAxis holds categories
const Typed = createVerticalChart<MockDataType, string, number>()({ BarChart, Bar, XAxis, YAxis });
```

The generics are always in the order data, category, value, whichever axis shows them.
See the [TypeScript guide](https://recharts.github.io/en-US/guide/typescript/) and, for a complete file,
`www/src/docs/exampleComponents/AreaChart/SimpleAreaChart.tsx`.

# Using the example

Once you have created an example, you can use it in guides and API documentation.
A typical use is to provide the example as a prop to `CodeEditorWithPreview` component. This standardized editor handles rendering the example, showing the source code, and couple other things.

```tsx
// the relative paths may differ based on where your guide is located
import { CodeEditorWithPreview } from '../../CodeEditorWithPreview.tsx';
import PieChartDefaultIndex from './PieChartDefaultIndex.tsx';
import PieChartDefaultIndexSource from './PieChartDefaultIndex.tsx?raw';

// code omitted for clarity ...
<CodeEditorWithPreview
  Component={PieChartDefaultIndex}
  sourceCode={PieChartDefaultIndexSource}
  stackBlitzTitle="Recharts PieChart Default Index Example"
/>;
```

## Listing on the Examples pages

To show an example on the website's `/examples` pages, put it in `www/src/docs/exampleComponents/<Component>/`
and add an entry with its `name`, `Component` and `sourceCode` (imported with `?raw`) to the registry file of that
folder, which is `index.ts` or `index.tsx`. Use the existing one, do not create a second one.

A folder shows up only if it is listed in `allExamples` in `www/src/docs/exampleComponents/index.ts`. If yours is
not there yet, add it. This applies to new folders and also to some existing ones, such as `ErrorBar`.

# Controls / levers (optional)

Controls are a feature of the `CodeEditorWithPreview` component that allows you to change the props of the example component dynamically. This is useful for demonstrating how different props affect the chart.

The preferred implementation is **not** to export a separate `Controls` component. Instead, export:

- `defaultControlsState` - the initial serializable state object
- `levers` - an array of lever definitions

The example component should accept that state object as props (usually `Partial<T>` merged with the defaults inside the example).

Typical shape:

```tsx
import type { Lever } from '../../Shared/levers/Levers.tsx';
import { animationDurationLever } from '../../Shared/levers/gallery/animationDurationLever.tsx';
import { replayAnimationLever } from '../../Shared/levers/gallery/replayAnimationLever.tsx';

type ControlsState = {
  animationDuration: number;
  replayKey: number;
};

export const defaultControlsState: ControlsState = {
  animationDuration: 600,
  replayKey: 0,
};

export const levers = [
  replayAnimationLever<ControlsState>(),
  animationDurationLever<ControlsState>(),
] satisfies ReadonlyArray<Lever<ControlsState>>;
```

Then pass them to `CodeEditorWithPreview`:

```tsx
<CodeEditorWithPreview
  Component={MyExample}
  sourceCode={MyExampleSource}
  defaultControlsState={defaultControlsState}
  levers={levers}
  stackBlitzTitle="Recharts example"
  defaultTool="controls"
/>
```

Prefer the predefined gallery levers in `www/src/components/Shared/levers/gallery/` when possible. If a control is likely to be reused by multiple examples, add it to the gallery instead of creating ad-hoc UI in one file.

Keep control state **serializable**. Store simple keys such as `'index' | 'append'` or `'a' | 'b'`, then map those values to runtime functions or datasets inside the example component.

Levers are optional, and not every example needs to have them.

# Theming

The docs website wraps every example in a `RechartsThemeProvider`, so examples render in the site's light and dark themes.
Leave out hardcoded colors (`stroke`, `fill`, and similar) unless the example is specifically about custom colors,
so that the chart picks up the theme colors.

# Visual Regression Testing

We strongly recommend creating a VR test for every new example.
Read `.agents/skills/vr-test/SKILL.md` for the full VR setup; this section only covers what is specific to website examples.

Website example VR tests live in `test-vr/tests/www/`. Each test has two parts:

1. A story in `test-vr/tests/www/<Component>Examples.story.tsx` that renders the example. Add to the existing story file for the component if there is one.
2. A spec in the matching `test-vr/tests/www/<Component>Examples.spec-vr.tsx` that mounts the story by its id.

```tsx
// test-vr/tests/www/<Component>Examples.story.tsx
import MyExampleComponent from '../../../www/src/docs/exampleComponents/<Component>/MyExample';

export const MyExample = () => <MyExampleComponent />;
```

```tsx
// test-vr/tests/www/<Component>Examples.spec-vr.tsx
import { expect, testWithThemes } from '../fixtures';

testWithThemes('MyExample', async ({ mountStory }) => {
  const component = await mountStory('www/<Component>Examples/MyExample');
  await expect(component).toHaveScreenshot();
});
```

### Key notes for creating VR tests:

- **Story id**: the story file path under `test-vr/tests/` without `.story.tsx`, followed by the export name, e.g. `www/SunburstChartExamples/SunburstChartExample`.
- **Keep JSX in the story file**: the spec mounts by story id; do not render JSX or declare components in the spec.
- **Themes**: new specs use `testWithThemes`, which renders the legacy, light, and dark variants automatically. Do not add theme props to stories, theme names to test titles, or custom screenshot names.
- **Props**: if your example accepts props (like levers or controls state), forward them from the story and pass them as the second argument of `mountStory`, exactly as `CodeEditorWithPreview` would:

```tsx
// story
export const MyExample = (props: React.ComponentProps<typeof MyExampleComponent>) => <MyExampleComponent {...props} />;

// spec
import type { MyExample } from './<Component>Examples.story';

testWithThemes('MyExample with index', async ({ mountStory }) => {
  const component = await mountStory<typeof MyExample>('www/<Component>Examples/MyExample', { defaultIndex: 2 });
  await expect(component).toHaveScreenshot();
});
```

- **Generating screenshots**: run and update VR tests through Docker only, for example `npm run test-vr:update -- test-vr/tests/www/<Component>Examples.spec-vr.tsx`. See the vr-test skill for details. Commit the new baselines in `test-vr/__snapshots__`, but not `test-results` or `playwright-report` output.
