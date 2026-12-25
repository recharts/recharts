import { createSlice, current, Draft, PayloadAction, Reducer } from '@reduxjs/toolkit';
import { castDraft } from './castDraft';
import { AxisId } from './cartesianAxisSlice';
import { IfOverflow } from '../util/IfOverflow';
import { ReferenceLineSegment } from '../cartesian/ReferenceLine';
import type { ReferenceElementGeometry } from '../context/referenceElementContext';
import type { TooltipTrigger } from '../chart/types';
import type { Coordinate, RelativePointer, TooltipEventType } from '../util/types';
import type { AppDispatch, RechartsRootState } from './store';
import type { TooltipPayload, TooltipPayloadEntry } from './tooltipSlice';

export type ReferenceElementSettings = {
  yAxisId: AxisId;
  xAxisId: AxisId;
  ifOverflow: IfOverflow;
};

export type ReferenceDotSettings = ReferenceElementSettings & {
  x: unknown;
  y: unknown;
  r: number;
};

export type ReferenceAreaSettings = ReferenceElementSettings & {
  x1: unknown;
  x2: unknown;
  y1: unknown;
  y2: unknown;
};

export type ReferenceLineSettings = ReferenceElementSettings & {
  x: unknown;
  y: unknown;
  segment: ReferenceLineSegment | undefined;
};

export type ReferenceTooltipSettings = {
  geometry: ReferenceElementGeometry;
  entry: TooltipPayloadEntry;
};

export type ActiveReferenceTooltips = {
  entries: TooltipPayload;
  /**
   * Set if the pointer is on a reference element but not on data. This has priority over data that the keyboard,
   * another chart or `defaultIndex` selected, as pointing at data has.
   */
  coordinate: Coordinate | undefined;
};

export type ReferenceTooltipPointer = {
  coordinate: Coordinate;
  /** The elements that a click selected. As clicked data, they stay selected when the chart changes. */
  clickedIds?: ReadonlyArray<string>;
};

/**
 * What the `ReferenceTooltip`s of a chart register: their state, and the code that updates and reads it, so that only
 * charts with a `ReferenceTooltip` bundle that code.
 */
export type ReferenceTooltips = {
  settings: Readonly<Record<string, ReferenceTooltipSettings>>;
  /** The last position of the mouse or the finger, and the last click. */
  pointer: Readonly<Partial<Record<TooltipTrigger, ReferenceTooltipPointer>>>;
  trackPointer: (
    storeApi: { getState: () => RechartsRootState; dispatch: AppDispatch },
    trigger: TooltipTrigger,
    chartPointer: RelativePointer | undefined,
    isAwayFromData?: boolean,
  ) => void;
  trackItemClick: (storeApi: { getState: () => RechartsRootState; dispatch: AppDispatch }) => void;
  selectActive: (
    state: RechartsRootState,
    tooltipEventType: TooltipEventType | undefined,
    trigger: TooltipTrigger,
    isDataShown: boolean,
  ) => ActiveReferenceTooltips;
};

type ReferenceElementState = {
  dots: ReadonlyArray<ReferenceDotSettings>;
  areas: ReadonlyArray<ReferenceAreaSettings>;
  lines: ReadonlyArray<ReferenceLineSettings>;
  tooltips: ReferenceTooltips | null;
};

const initialState: ReferenceElementState = {
  dots: [],
  areas: [],
  lines: [],
  tooltips: null,
};

export const referenceElementsSlice = createSlice({
  name: 'referenceElements',
  initialState,
  reducers: {
    addDot: (state: Draft<ReferenceElementState>, action: PayloadAction<ReferenceDotSettings>) => {
      state.dots.push(action.payload);
    },
    removeDot: (state: Draft<ReferenceElementState>, action: PayloadAction<ReferenceDotSettings>) => {
      const index = current(state).dots.findIndex(dot => dot === action.payload);
      if (index !== -1) {
        state.dots.splice(index, 1);
      }
    },
    addArea: (state: Draft<ReferenceElementState>, action: PayloadAction<ReferenceAreaSettings>) => {
      state.areas.push(action.payload);
    },
    removeArea: (state: Draft<ReferenceElementState>, action: PayloadAction<ReferenceAreaSettings>) => {
      const index = current(state).areas.findIndex(area => area === action.payload);
      if (index !== -1) {
        state.areas.splice(index, 1);
      }
    },
    addLine: (state: Draft<ReferenceElementState>, action: PayloadAction<ReferenceLineSettings>) => {
      state.lines.push(castDraft(action.payload));
    },
    removeLine: (state: Draft<ReferenceElementState>, action: PayloadAction<ReferenceLineSettings>) => {
      const index = current(state).lines.findIndex(line => line === action.payload);
      if (index !== -1) {
        state.lines.splice(index, 1);
      }
    },
    setReferenceTooltips: (state: Draft<ReferenceElementState>, action: PayloadAction<ReferenceTooltips | null>) => {
      state.tooltips = castDraft(action.payload);
    },
  },
});

export const { addDot, removeDot, addArea, removeArea, addLine, removeLine, setReferenceTooltips } =
  referenceElementsSlice.actions;

export const referenceElementsReducer: Reducer<ReferenceElementState> = referenceElementsSlice.reducer;
