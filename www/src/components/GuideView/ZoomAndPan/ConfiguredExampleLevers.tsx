import type { CartesianZoomProps, ZoomAndPanProps, ZoomAxis } from 'recharts';
import type { Lever } from '../../Shared/levers/Levers.tsx';
import { createCheckboxLever, createRangeLever, createSelectLever } from '../../Shared/levers/Levers.tsx';
import { configuredExampleDefaultState } from './ConfiguredExample.tsx';

type ConfiguredExampleProps = ZoomAndPanProps & CartesianZoomProps;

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
  createSelectLever<ConfiguredExampleProps, NonNullable<ZoomAndPanProps['plainWheel']>>({
    key: 'plainWheel',
    label: 'plainWheel',
    options: [
      { value: 'page', label: 'page (scroll the page, default)' },
      { value: 'zoom', label: 'zoom' },
      { value: 'pan', label: 'pan (trackpad: two-finger drag pans)' },
    ],
    description: 'What the wheel, or a two-finger drag, does without Ctrl, Cmd or Shift.',
    getValue: state => state.plainWheel ?? configuredExampleDefaultState.plainWheel,
    onChange: (plainWheel, state) => ({ ...state, plainWheel }),
  }),
  createCheckboxLever<ConfiguredExampleProps>({
    key: 'pan',
    label: 'pan',
    description: 'Drag the plot to pan',
    getValue: state => state.pan ?? configuredExampleDefaultState.pan,
    onChange: (pan, state) => ({ ...state, pan }),
  }),
  createCheckboxLever<ConfiguredExampleProps>({
    key: 'dragToZoom',
    label: 'dragToZoom',
    description: (
      <>
        Draw a region to zoom into it. With <code>pan</code> on, hold Shift; with <code>pan</code> off, a plain drag
        does it.
      </>
    ),
    getValue: state => state.dragToZoom ?? configuredExampleDefaultState.dragToZoom,
    onChange: (dragToZoom, state) => ({ ...state, dragToZoom }),
  }),
  createCheckboxLever<ConfiguredExampleProps>({
    key: 'axisInteractions',
    label: 'axisInteractions',
    description: 'Wheel, drag and pinch over the axis bands change only that axis.',
    getValue: state => state.axisInteractions ?? configuredExampleDefaultState.axisInteractions,
    onChange: (axisInteractions, state) => ({ ...state, axisInteractions }),
  }),
  createCheckboxLever<ConfiguredExampleProps>({
    key: 'doubleClickReset',
    label: 'doubleClickReset',
    description: 'Double-click and double-tap reset the view.',
    getValue: state => state.doubleClickReset ?? configuredExampleDefaultState.doubleClickReset,
    onChange: (doubleClickReset, state) => ({ ...state, doubleClickReset }),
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
  createSelectLever<ConfiguredExampleProps, NonNullable<ZoomAndPanProps['touchDrag']>>({
    key: 'touchDrag',
    label: 'touchDrag',
    options: [
      { value: 'tooltip', label: 'tooltip (leave one-finger drag to the page)' },
      { value: 'pan', label: 'pan (one-finger drag pans)' },
    ],
    description: (
      <>
        What a one-finger drag on the plot does: <code>tooltip</code> leaves it to the tooltip and page scrolling;{' '}
        <code>pan</code> pans.
      </>
    ),
    getValue: state => state.touchDrag ?? configuredExampleDefaultState.touchDrag,
    onChange: (touchDrag, state) => ({ ...state, touchDrag }),
  }),
  createSelectLever<ConfiguredExampleProps, NonNullable<ZoomAndPanProps['touchDoubleTapDrag']>>({
    key: 'touchDoubleTapDrag',
    label: 'touchDoubleTapDrag',
    options: [
      { value: 'zoom', label: 'zoom (drag up and down)' },
      { value: 'select', label: 'select (draw a region)' },
    ],
    description: (
      <>
        What double-tap then drag does: <code>zoom</code> zooms by dragging up and down; <code>select</code> draws a
        region.
      </>
    ),
    getValue: state => state.touchDoubleTapDrag ?? configuredExampleDefaultState.touchDoubleTapDrag,
    onChange: (touchDoubleTapDrag, state) => ({ ...state, touchDoubleTapDrag }),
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
    key: 'panStep',
    label: 'panStep',
    min: 0.02,
    max: 0.5,
    step: 0.02,
    description: 'Fraction of the visible window panned per Shift + arrow press.',
    getValue: state => state.panStep ?? configuredExampleDefaultState.panStep,
    onChange: (panStep, state) => ({ ...state, panStep }),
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
