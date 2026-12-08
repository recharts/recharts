import { useState, type ReactNode } from 'react';
import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import type { ZoomAndPanProps } from 'recharts';
import ConfiguredExample from '../../../src/components/GuideView/ZoomAndPan/ConfiguredExample';
import configuredExampleLevers from '../../../src/components/GuideView/ZoomAndPan/ConfiguredExampleLevers';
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
  };
});

vi.mock('@recharts/devtools', () => ({
  generateMockData: () => [],
  RechartsDevtools: () => null,
}));

function LeversWithState({ initialState }: { initialState: ZoomAndPanProps }) {
  const [state, setState] = useState(initialState);
  return (
    <>
      <Levers state={state} defaultState={initialState} onChange={setState} levers={configuredExampleLevers} />
      <output data-testid="zoom-state">{JSON.stringify({ axis: state.axis, maxZoom: state.maxZoom })}</output>
    </>
  );
}

afterEach(() => {
  cleanup();
  chartRendered.mockClear();
  gestureRendered.mockClear();
});

test('passes every prop to ZoomAndPan and none to the chart', () => {
  render(<ConfiguredExample axis="y" maxZoom={8} wheel={wheelBindings} />);

  expect(gestureRendered.mock.lastCall?.[0]).toMatchObject({ axis: 'y', maxZoom: 8, wheel: { zoom: [] } });
  expect(chartRendered.mock.lastCall?.[0]).not.toHaveProperty('axis');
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
  fireEvent.change(screen.getByLabelText('axis'), { target: { value: 'x' } });
  expect(screen.getByTestId('zoom-state')).toHaveTextContent('{"axis":"x","maxZoom":8}');
});

const emptyState = {};

test('uses the example defaults for omitted props', () => {
  render(<LeversWithState initialState={emptyState} />);

  expect(screen.getByLabelText('axis')).toHaveValue('xy');
  expect(screen.getByLabelText('wheel')).toBeChecked();
  expect(screen.getByLabelText('pointer')).toBeChecked();
  expect(screen.getByLabelText('maxZoom')).toHaveValue('25');
});
