import type { ZoomAxis } from 'recharts';
import type { Lever } from '../../Shared/levers/Levers.tsx';
import { createCheckboxLever, createRangeLever, createSelectLever } from '../../Shared/levers/Levers.tsx';
import { type ZoomConfigControls } from './ConfiguredExample.tsx';

const configuredExampleLevers = [
  createSelectLever<ZoomConfigControls, ZoomAxis>({
    key: 'zoomAxis',
    label: 'zoomAxis (chart)',
    options: [
      { value: 'xy', label: 'xy (both axes, default)' },
      { value: 'x', label: 'x only' },
      { value: 'y', label: 'y only' },
    ],
    description: 'Chart prop: which dimensions of the viewport can change',
    getValue: state => state.zoomAxis,
    onChange: (zoomAxis, state) => ({ ...state, zoomAxis }),
  }),
  createCheckboxLever<ZoomConfigControls>({
    key: 'wheel',
    label: 'wheel',
    description: 'Ctrl/Cmd + wheel and trackpad pinch zoom. Shift + wheel pans.',
    getValue: state => state.wheel,
    onChange: (wheel, state) => ({ ...state, wheel }),
  }),
  createSelectLever<ZoomConfigControls, ZoomConfigControls['plainWheel']>({
    key: 'plainWheel',
    label: 'plainWheel',
    options: [
      { value: 'page', label: 'page (scroll the page, default)' },
      { value: 'zoom', label: 'zoom' },
      { value: 'pan', label: 'pan (trackpad: two-finger drag pans)' },
    ],
    description: 'What the wheel, or a two-finger drag, does without Ctrl, Cmd or Shift.',
    getValue: state => state.plainWheel,
    onChange: (plainWheel, state) => ({ ...state, plainWheel }),
  }),
  createCheckboxLever<ZoomConfigControls>({
    key: 'pan',
    label: 'pan',
    description: 'Drag the plot to pan',
    getValue: state => state.pan,
    onChange: (pan, state) => ({ ...state, pan }),
  }),
  createCheckboxLever<ZoomConfigControls>({
    key: 'dragToZoom',
    label: 'dragToZoom',
    description: (
      <>
        Draw a region to zoom into it. With <code>pan</code> on, hold Shift; with <code>pan</code> off, a plain drag
        does it.
      </>
    ),
    getValue: state => state.dragToZoom,
    onChange: (dragToZoom, state) => ({ ...state, dragToZoom }),
  }),
  createCheckboxLever<ZoomConfigControls>({
    key: 'axisInteractions',
    label: 'axisInteractions',
    description: 'Wheel, drag and pinch over the axis bands change only that axis.',
    getValue: state => state.axisInteractions,
    onChange: (axisInteractions, state) => ({ ...state, axisInteractions }),
  }),
  createCheckboxLever<ZoomConfigControls>({
    key: 'doubleClickReset',
    label: 'doubleClickReset',
    description: 'Double-click and double-tap reset the view.',
    getValue: state => state.doubleClickReset,
    onChange: (doubleClickReset, state) => ({ ...state, doubleClickReset }),
  }),
  createCheckboxLever<ZoomConfigControls>({
    key: 'keyboard',
    label: 'keyboard',
    description: (
      <>
        <code>+</code> / <code>-</code> zoom, <code>Shift</code> + arrow keys pan, <code>0</code> resets while the chart
        has focus.
      </>
    ),
    getValue: state => state.keyboard,
    onChange: (keyboard, state) => ({ ...state, keyboard }),
  }),
  createCheckboxLever<ZoomConfigControls>({
    key: 'touch',
    label: 'touch',
    description: 'Pinch, two-finger pan, double-tap and double-tap-drag.',
    getValue: state => state.touch,
    onChange: (touch, state) => ({ ...state, touch }),
  }),
  createSelectLever<ZoomConfigControls, ZoomConfigControls['touchDrag']>({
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
    getValue: state => state.touchDrag,
    onChange: (touchDrag, state) => ({ ...state, touchDrag }),
  }),
  createSelectLever<ZoomConfigControls, ZoomConfigControls['touchDoubleTapDrag']>({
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
    getValue: state => state.touchDoubleTapDrag,
    onChange: (touchDoubleTapDrag, state) => ({ ...state, touchDoubleTapDrag }),
  }),
  createRangeLever<ZoomConfigControls>({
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
    getValue: state => state.minZoom,
    onChange: (minZoom, state) => ({ ...state, minZoom, maxZoom: Math.max(state.maxZoom, minZoom) }),
    formatValue: value => ` (furthest out: ${value}×)`,
  }),
  createRangeLever<ZoomConfigControls>({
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
    getValue: state => state.maxZoom,
    onChange: (maxZoom, state) => ({ ...state, maxZoom, minZoom: Math.min(state.minZoom, maxZoom) }),
    formatValue: value => ` (deepest in: ${value}×)`,
  }),
  createRangeLever<ZoomConfigControls>({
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
    getValue: state => state.zoomFactor,
    onChange: (zoomFactor, state) => ({ ...state, zoomFactor }),
    formatValue: value => ` (${Math.round((value - 1) * 100)}% per notch)`,
  }),
  createRangeLever<ZoomConfigControls>({
    key: 'panStep',
    label: 'panStep',
    min: 0.02,
    max: 0.5,
    step: 0.02,
    description: 'Fraction of the visible window panned per Shift + arrow press.',
    getValue: state => state.panStep,
    onChange: (panStep, state) => ({ ...state, panStep }),
    formatValue: value => ` (${Math.round(value * 100)}% per key press)`,
  }),
  createRangeLever<ZoomConfigControls>({
    key: 'pinchThreshold',
    label: 'pinchThreshold',
    min: 0,
    max: 40,
    step: 2,
    description: 'Finger spread in pixels before a pinch starts zooming.',
    getValue: state => state.pinchThreshold,
    onChange: (pinchThreshold, state) => ({ ...state, pinchThreshold }),
    formatValue: value => ` (${value}px)`,
  }),
] satisfies ReadonlyArray<Lever<ZoomConfigControls>>;

export default configuredExampleLevers;
