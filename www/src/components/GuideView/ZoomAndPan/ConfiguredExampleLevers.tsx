import type { CartesianZoomProps, ZoomAndPanProps, ZoomAxis } from 'recharts';
import type { Lever } from '../../Shared/levers/Levers.tsx';
import { createCheckboxLever, createRangeLever, createSelectLever } from '../../Shared/levers/Levers.tsx';
import { configuredExampleDefaultState } from './ConfiguredExample.tsx';

type ConfiguredExampleProps = ZoomAndPanProps & CartesianZoomProps;

type LegacyConfiguredExampleState = ConfiguredExampleProps & {
  minZoom?: number;
  maxZoom?: number;
  /** Renamed to `keyboardPanStep`. */
  panStep?: number;
};

export function migrateConfiguredExampleState(legacy: LegacyConfiguredExampleState): ConfiguredExampleProps {
  const hasLimits = 'minZoom' in legacy || 'maxZoom' in legacy;
  if (!hasLimits && !('panStep' in legacy)) {
    return legacy;
  }
  const { minZoom, maxZoom, panStep, ...current } = legacy;
  return {
    ...current,
    ...(typeof panStep === 'number' && current.keyboardPanStep == null ? { keyboardPanStep: panStep } : {}),
    ...(hasLimits
      ? {
          zoomLimits: {
            ...(typeof minZoom === 'number' ? { minZoom } : {}),
            ...(typeof maxZoom === 'number' ? { maxZoom } : {}),
            ...current.zoomLimits,
          },
        }
      : {}),
  };
}

const configuredExampleLevers = [
  createSelectLever<ConfiguredExampleProps, ZoomAxis>({
    key: 'zoomAxis',
    label: 'zoomAxis (chart)',
    options: [
      { value: 'xy', label: 'xy (both axes, default)' },
      { value: 'x', label: 'x only' },
      { value: 'y', label: 'y only' },
    ],
    description: 'Chart prop: which dimensions of the viewport can change',
    getValue: state => state.zoomAxis ?? configuredExampleDefaultState.zoomAxis,
    onChange: (zoomAxis, state) => ({ ...state, zoomAxis }),
  }),
  createCheckboxLever<ConfiguredExampleProps>({
    key: 'wheel',
    label: 'wheel',
    description: 'Ctrl/Cmd + wheel and trackpad pinch zoom. Shift + wheel pans.',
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
  createCheckboxLever<ConfiguredExampleProps>({
    key: 'axisInteractions',
    label: 'axisInteractions',
    description: 'Wheel, drag and pinch over the axis bands change only that axis.',
    getValue: state => state.axisInteractions ?? configuredExampleDefaultState.axisInteractions,
    onChange: (axisInteractions, state) => ({ ...state, axisInteractions }),
  }),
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
    key: 'minZoom',
    label: 'zoomLimits.minZoom (chart)',
    min: 1,
    max: 10,
    step: 1,
    description: (
      <>
        Furthest zoom-out. <code>1</code> shows the full data; <code>2</code> stops at half of it. Resetting returns to
        this window.
      </>
    ),
    getValue: state => state.zoomLimits?.minZoom ?? configuredExampleDefaultState.zoomLimits.minZoom,
    onChange: (minZoom, state) => ({
      ...state,
      zoomLimits: {
        ...state.zoomLimits,
        minZoom,
        maxZoom: Math.max(state.zoomLimits?.maxZoom ?? configuredExampleDefaultState.zoomLimits.maxZoom, minZoom),
      },
    }),
    formatValue: value => ` (furthest out: ${value}×)`,
  }),
  createRangeLever<ConfiguredExampleProps>({
    key: 'maxZoom',
    label: 'zoomLimits.maxZoom (chart)',
    min: 1,
    max: 50,
    step: 1,
    description: (
      <>
        How far in gestures can zoom. <code>25</code> shows a 25th of the data.
      </>
    ),
    getValue: state => state.zoomLimits?.maxZoom ?? configuredExampleDefaultState.zoomLimits.maxZoom,
    onChange: (maxZoom, state) => ({
      ...state,
      zoomLimits: {
        ...state.zoomLimits,
        maxZoom,
        minZoom: Math.min(state.zoomLimits?.minZoom ?? configuredExampleDefaultState.zoomLimits.minZoom, maxZoom),
      },
    }),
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
