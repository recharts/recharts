import { useState, type ReactNode } from 'react';
import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import type { ZoomAndPanProps } from 'recharts';
import ConfiguredExample, {
  type ConfiguredExampleProps,
} from '../../../src/components/GuideView/ZoomAndPan/ConfiguredExample';
import configuredExampleLevers, {
  migrateConfiguredExampleState,
} from '../../../src/components/GuideView/ZoomAndPan/ConfiguredExampleLevers';
import { Levers } from '../../../src/components/Shared/levers/Levers';

const chartRendered = vi.hoisted(() => vi.fn<(props: object) => void>());
const gestureRendered = vi.hoisted(() => vi.fn<(props: ZoomAndPanProps) => void>());
const wheelBindings = { zoom: [] };
const controlState = {
  maxZoom: 4,
  wheel: wheelBindings,
  pointer: { select: [] },
  keyboard: { reset: [] },
  touch: { doubleTap: [] },
};

vi.mock('recharts', () => {
  const Empty = () => null;
  return {
    CartesianGrid: Empty,
    Line: Empty,
    LineChart: (props: { children?: ReactNode }) => {
      chartRendered(props);
      return props.children;
    },
    Tooltip: Empty,
    XAxis: Empty,
    YAxis: Empty,
    ZoomAndPan: (props: ZoomAndPanProps) => {
      gestureRendered(props);
      return null;
    },
    zoomBindingsXY: { wheel: 'xy wheel', pointer: 'xy pointer', keyboard: 'xy keyboard', touch: 'xy touch' },
    zoomBindingsX: { wheel: 'x wheel', pointer: 'x pointer', keyboard: 'x keyboard', touch: 'x touch' },
    zoomBindingsY: { wheel: 'y wheel', pointer: 'y pointer', keyboard: 'y keyboard', touch: 'y touch' },
  };
});

vi.mock('@recharts/devtools', () => ({
  generateMockData: () => [],
  RechartsDevtools: () => null,
}));

function LeversWithState({ initialState }: { initialState: ConfiguredExampleProps }) {
  const [state, setState] = useState(initialState);
  return (
    <>
      <Levers state={state} defaultState={initialState} onChange={setState} levers={configuredExampleLevers} />
      <output data-testid="zoom-state">{JSON.stringify({ preset: state.preset, maxZoom: state.maxZoom })}</output>
      <output data-testid="regions">{JSON.stringify(state.regions)}</output>
    </>
  );
}

afterEach(() => {
  cleanup();
  chartRendered.mockClear();
  gestureRendered.mockClear();
});

test('passes the options and the preset bindings of the gestures that are on to ZoomAndPan', () => {
  render(<ConfiguredExample preset="y" maxZoom={8} wheel={wheelBindings} touch={false} />);

  expect(gestureRendered.mock.lastCall?.[0]).toMatchObject({
    maxZoom: 8,
    wheel: { zoom: [] },
    pointer: 'y pointer',
    keyboard: 'y keyboard',
    touch: false,
  });
  expect(gestureRendered.mock.lastCall?.[0]).not.toHaveProperty('preset');
  expect(chartRendered.mock.lastCall?.[0]).not.toHaveProperty('maxZoom');
});

test('updates the gesture switches, axis and maxZoom', () => {
  render(<LeversWithState initialState={controlState} />);

  expect(screen.getByLabelText('wheel')).toBeChecked();
  expect(screen.getByLabelText('pointer')).toBeChecked();
  expect(screen.getByLabelText('keyboard')).toBeChecked();
  expect(screen.getByLabelText('touch')).toBeChecked();
  fireEvent.click(screen.getByLabelText('wheel'));
  expect(screen.getByLabelText('wheel')).not.toBeChecked();
  fireEvent.click(screen.getByLabelText('wheel'));
  expect(screen.getByLabelText('wheel')).toBeChecked();
  fireEvent.click(screen.getByLabelText('pointer'));
  expect(screen.getByLabelText('pointer')).not.toBeChecked();
  fireEvent.click(screen.getByLabelText('pointer'));
  expect(screen.getByLabelText('pointer')).toBeChecked();
  expect(screen.getByLabelText('maxZoom')).toHaveValue('4');
  fireEvent.change(screen.getByLabelText('maxZoom'), { target: { value: '8' } });
  fireEvent.change(screen.getByLabelText('bindings preset'), { target: { value: 'x' } });
  expect(screen.getByTestId('zoom-state')).toHaveTextContent('{"preset":"x","maxZoom":8}');
});

const emptyState = {};

test('uses the example defaults for omitted props', () => {
  render(<LeversWithState initialState={emptyState} />);

  expect(screen.getByLabelText('bindings preset')).toHaveValue('xy');
  expect(screen.getByLabelText('wheel')).toBeChecked();
  expect(screen.getByLabelText('pointer')).toBeChecked();
  expect(screen.getByLabelText('maxZoom')).toHaveValue('25');
});

test('switches each region on and off, and keeps their order', () => {
  render(<LeversWithState initialState={emptyState} />);

  expect(screen.getByLabelText('regions: plot')).toBeChecked();
  expect(screen.getByLabelText('regions: xAxis')).toBeChecked();
  expect(screen.getByLabelText('regions: yAxis')).toBeChecked();
  fireEvent.click(screen.getByLabelText('regions: plot'));
  expect(screen.getByTestId('regions')).toHaveTextContent('["xAxis","yAxis"]');
  fireEvent.click(screen.getByLabelText('regions: xAxis'));
  expect(screen.getByTestId('regions')).toHaveTextContent('["yAxis"]');
  fireEvent.click(screen.getByLabelText('regions: plot'));
  expect(screen.getByTestId('regions')).toHaveTextContent('["plot","yAxis"]');
});

test.each([
  [{ axisInteractions: false }, { regions: ['plot'] }],
  [{ axisInteractions: true }, {}],
])('migrates the saved state %j to regions', (saved, expected) => {
  expect(migrateConfiguredExampleState(saved)).toEqual(expected);
});
