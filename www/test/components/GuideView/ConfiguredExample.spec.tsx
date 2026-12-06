import { useState, type ReactNode } from 'react';
import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import type { CartesianZoomProps, ZoomAndPanProps } from 'recharts';
import ConfiguredExample from '../../../src/components/GuideView/ZoomAndPan/ConfiguredExample';
import configuredExampleLevers from '../../../src/components/GuideView/ZoomAndPan/ConfiguredExampleLevers';
import { Levers } from '../../../src/components/Shared/levers/Levers';

const chartRendered = vi.hoisted(() => vi.fn<(props: CartesianZoomProps) => void>());
const gestureRendered = vi.hoisted(() => vi.fn<(props: ZoomAndPanProps) => void>());
const viewport = { x: { start: 0.25, end: 0.75 } };
const initialViewport = { y: { start: 0.1, end: 0.9 } };
const zoomLimits = { minZoom: 2, maxZoom: 8 };
const wheelBindings = { zoom: [] };
const controlState = {
  zoomLimits: { minZoom: 2, maxZoom: 4 },
  wheel: wheelBindings,
  pointer: { select: [] },
  keyboard: { reset: [] },
  touch: { doubleTap: [] },
};
const partialControlState = { zoomLimits: { minZoom: 3 } };

vi.mock('recharts', () => {
  const Empty = () => null;
  return {
    CartesianGrid: Empty,
    Line: Empty,
    LineChart: (props: CartesianZoomProps & { children?: ReactNode }) => {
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

function LeversWithState({ initialState }: { initialState: CartesianZoomProps & ZoomAndPanProps }) {
  const [state, setState] = useState(initialState);
  return (
    <>
      <Levers state={state} defaultState={initialState} onChange={setState} levers={configuredExampleLevers} />
      <output data-testid="zoom-limits">{JSON.stringify(state.zoomLimits)}</output>
    </>
  );
}

afterEach(() => {
  cleanup();
  chartRendered.mockClear();
  gestureRendered.mockClear();
});

test('passes chart zoom props to the chart and gesture props to ZoomAndPan', () => {
  const onZoomViewportChange = vi.fn();

  render(
    <ConfiguredExample
      zoomAxis="x"
      zoomViewport={viewport}
      defaultZoomViewport={initialViewport}
      onZoomViewportChange={onZoomViewportChange}
      zoomLimits={zoomLimits}
      axis="y"
      wheel={wheelBindings}
    />,
  );

  expect(chartRendered.mock.lastCall?.[0]).toMatchObject({
    zoomAxis: 'x',
    zoomViewport: viewport,
    defaultZoomViewport: initialViewport,
    onZoomViewportChange,
    zoomLimits,
  });
  expect(gestureRendered.mock.lastCall?.[0]).toMatchObject({ axis: 'y', wheel: { zoom: [] } });
  expect(gestureRendered.mock.lastCall?.[0]).not.toHaveProperty('zoomViewport');
  expect(gestureRendered.mock.lastCall?.[0]).not.toHaveProperty('zoomLimits');
});

test('updates nested zoom limits and keeps their bounds ordered', () => {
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
  fireEvent.change(screen.getByLabelText('zoomLimits.minZoom (chart)'), { target: { value: '8' } });
  expect(screen.getByTestId('zoom-limits')).toHaveTextContent('{"minZoom":8,"maxZoom":8}');
  fireEvent.change(screen.getByLabelText('zoomLimits.maxZoom (chart)'), { target: { value: '3' } });
  expect(screen.getByTestId('zoom-limits')).toHaveTextContent('{"minZoom":3,"maxZoom":3}');
});

test('uses the example defaults for omitted props and partial zoom limits', () => {
  render(<LeversWithState initialState={partialControlState} />);

  expect(screen.getByLabelText('zoomAxis (chart)')).toHaveValue('xy');
  expect(screen.getByLabelText('wheel')).toBeChecked();
  expect(screen.getByLabelText('pointer')).toBeChecked();
  expect(screen.getByLabelText('zoomLimits.maxZoom (chart)')).toHaveValue('25');
  fireEvent.change(screen.getByLabelText('zoomLimits.maxZoom (chart)'), { target: { value: '2' } });
  expect(screen.getByTestId('zoom-limits')).toHaveTextContent('{"minZoom":2,"maxZoom":2}');
});
