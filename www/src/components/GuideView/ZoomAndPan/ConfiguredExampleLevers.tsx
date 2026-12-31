import type { ZoomAxis, ChartRegion } from 'recharts';
import type { Lever } from '../../Shared/levers/Levers.tsx';
import { createCheckboxLever, createRangeLever, createSelectLever } from '../../Shared/levers/Levers.tsx';
import { configuredExampleDefaultState, type ConfiguredExampleProps } from './ConfiguredExample.tsx';

/**
 * Control state saved by earlier versions of this page. The axis and zoom limits used to be chart
 * props, and the axis is now chosen with a preset of bindings.
 */
type LegacyConfiguredExampleState = ConfiguredExampleProps & {
  zoomAxis?: ZoomAxis;
  axis?: ZoomAxis;
  zoomLimits?: { minZoom?: number; maxZoom?: number };
  minZoom?: number;
  /** Renamed to `keyboardPanStep`. */
  panStep?: number;
  /** Replaced by `regions`. */
  axisInteractions?: boolean;
};

export function migrateConfiguredExampleState(legacy: LegacyConfiguredExampleState): ConfiguredExampleProps {
  if (!(
    'zoomAxis' in legacy ||
    'axis' in legacy ||
    'zoomLimits' in legacy ||
    'minZoom' in legacy ||
    'panStep' in legacy ||
    'axisInteractions' in legacy
  )) {
    return legacy;
  }
  const { zoomAxis, axis, zoomLimits, minZoom, panStep, axisInteractions, ...current } = legacy;
  const maxZoom = zoomLimits?.maxZoom ?? current.maxZoom;
  const preset = current.preset ?? axis ?? zoomAxis;
  return {
    ...current,
    ...(preset != null ? { preset } : {}),
    ...(typeof maxZoom === 'number' ? { maxZoom } : {}),
    ...(typeof panStep === 'number' && current.keyboardPanStep == null ? { keyboardPanStep: panStep } : {}),
    ...(axisInteractions === false && current.regions == null ? { regions: ['plot'] } : {}),
  };
}

/** The example has no Brush, so it has no control for the `'brush'` region. */
type ExampleRegion = Exclude<ChartRegion, 'brush'>;

const regionDescriptions: Record<ExampleRegion, string> = {
  plot: 'Wheel, drag, click and touch over the plot.',
  xAxis: 'The same over the x axis, changing only x.',
  yAxis: 'The same over the y axis, changing only y.',
};

function createRegionLever(region: ExampleRegion): Lever<ConfiguredExampleProps> {
  return createCheckboxLever<ConfiguredExampleProps>({
    key: `regions-${region}`,
    label: `regions: ${region}`,
    description: regionDescriptions[region],
    getValue: state => (state.regions ?? configuredExampleDefaultState.regions).includes(region),
    onChange: (checked, state) => {
      const current = state.regions ?? configuredExampleDefaultState.regions;
      return {
        ...state,
        regions: configuredExampleDefaultState.regions.filter(r => (r === region ? checked : current.includes(r))),
      };
    },
  });
}

const configuredExampleLevers = [
  createSelectLever<ConfiguredExampleProps, ZoomAxis>({
    key: 'preset',
    label: 'bindings preset',
    options: [
      { value: 'xy', label: 'zoomBindingsXY (both axes, default)' },
      { value: 'x', label: 'zoomBindingsX (x only)' },
      { value: 'y', label: 'zoomBindingsY (y only)' },
    ],
    description: 'The bindings of the gestures that are on, which decide the dimensions they change',
    getValue: state => state.preset ?? configuredExampleDefaultState.preset,
    onChange: (preset, state) => ({ ...state, preset }),
  }),
  createCheckboxLever<ConfiguredExampleProps>({
    key: 'wheel',
    label: 'wheel',
    description: 'Ctrl/Cmd + wheel and trackpad pinch zoom. Shift + wheel pans x; Ctrl/Cmd + Shift + wheel pans y.',
    getValue: state => state.wheel !== false,
    onChange: (wheel, state) => ({ ...state, wheel }),
  }),
  createCheckboxLever<ConfiguredExampleProps>({
    key: 'pointer',
    label: 'pointer',
    description: 'Mouse and pen dragging, selection, and double-click reset.',
    getValue: state => state.pointer !== false,
    onChange: (pointer, state) => ({ ...state, pointer }),
  }),
  createRegionLever('plot'),
  createRegionLever('xAxis'),
  createRegionLever('yAxis'),
  createCheckboxLever<ConfiguredExampleProps>({
    key: 'keyboard',
    label: 'keyboard',
    description: (
      <>
        <code>+</code> / <code>-</code> zoom, <code>Shift</code> + arrow keys pan, <code>0</code> resets while the chart
        has focus.
      </>
    ),
    getValue: state => state.keyboard !== false,
    onChange: (keyboard, state) => ({ ...state, keyboard }),
  }),
  createCheckboxLever<ConfiguredExampleProps>({
    key: 'touch',
    label: 'touch',
    description: 'Pinch, two-finger pan, double-tap and double-tap-drag.',
    getValue: state => state.touch !== false,
    onChange: (touch, state) => ({ ...state, touch }),
  }),
  createRangeLever<ConfiguredExampleProps>({
    key: 'maxZoom',
    label: 'maxZoom',
    min: 1,
    max: 50,
    step: 1,
    description: (
      <>
        How far in gestures can zoom. <code>25</code> shows a 25th of the data.
      </>
    ),
    getValue: state => state.maxZoom ?? configuredExampleDefaultState.maxZoom,
    onChange: (maxZoom, state) => ({ ...state, maxZoom }),
    formatValue: value => ` (deepest in: ${value}×)`,
  }),
  createRangeLever<ConfiguredExampleProps>({
    key: 'zoomFactor',
    label: 'zoomFactor',
    min: 1.05,
    max: 2,
    step: 0.05,
    description: (
      <>
        Zoom factor per wheel notch and keyboard zoom press. <code>1.15</code> zooms in by 15%.
      </>
    ),
    getValue: state => state.zoomFactor ?? configuredExampleDefaultState.zoomFactor,
    onChange: (zoomFactor, state) => ({ ...state, zoomFactor }),
    formatValue: value => ` (${Math.round((value - 1) * 100)}% per notch)`,
  }),
  createRangeLever<ConfiguredExampleProps>({
    key: 'keyboardPanStep',
    label: 'keyboardPanStep',
    min: 0.02,
    max: 0.5,
    step: 0.02,
    description: 'Fraction of the visible window panned per Shift + arrow press.',
    getValue: state => state.keyboardPanStep ?? configuredExampleDefaultState.keyboardPanStep,
    onChange: (keyboardPanStep, state) => ({ ...state, keyboardPanStep }),
    formatValue: value => ` (${Math.round(value * 100)}% per key press)`,
  }),
  createRangeLever<ConfiguredExampleProps>({
    key: 'pinchThreshold',
    label: 'pinchThreshold',
    min: 0,
    max: 40,
    step: 2,
    description: 'Finger spread in pixels before a pinch starts zooming.',
    getValue: state => state.pinchThreshold ?? configuredExampleDefaultState.pinchThreshold,
    onChange: (pinchThreshold, state) => ({ ...state, pinchThreshold }),
    formatValue: value => ` (${value}px)`,
  }),
] satisfies ReadonlyArray<Lever<ConfiguredExampleProps>>;

export default configuredExampleLevers;
