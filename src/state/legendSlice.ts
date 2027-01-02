import { createSlice, current, PayloadAction, prepareAutoBatched, Reducer } from '@reduxjs/toolkit';
import { castDraft } from './castDraft';
import { LayoutType, Size } from '../util/types';
import { HorizontalAlignmentType, LegendPayload, VerticalAlignmentType } from '../component/DefaultLegendContent';
import { CartesianPosition } from '../cartesian/getCartesianPosition';

export type LegendSettings = {
  layout: LayoutType;
  align: HorizontalAlignmentType;
  verticalAlign: VerticalAlignmentType;
  position?: CartesianPosition;
  offset?: number;
};

/**
 * One Legend element, as the rest of the chart sees it.
 */
export type LegendRegistration = {
  settings: LegendSettings;
  /**
   * Measured size of the Legend. Zero until it is measured, and always zero for a Legend that renders inside a portal
   * or inside the plot area.
   */
  size: Size;
};

/**
 * The properties inside this state update independently of each other and quite often.
 * When selecting, never select the whole state because you are going to get
 * unnecessary re-renders. Select only the properties you need.
 *
 * This is why this state type is not exported - don't use it directly.
 */
type LegendState = {
  /**
   * All Legends in the chart, by their ID. One chart can have several, each with its own settings and size.
   */
  legends: Readonly<Record<string, LegendRegistration>>;
  /**
   * This is a 2D array of LegendPayloads. The first dimension is for each graphical item.
   * Some items may have multiple legend items, so the second dimension is for each legend item.
   */
  payload: ReadonlyArray<ReadonlyArray<LegendPayload>>;
};

const initialState: LegendState = {
  legends: {},
  payload: [],
};

const legendSlice = createSlice({
  name: 'legend',
  initialState,
  reducers: {
    setLegend(state, action: PayloadAction<LegendRegistration & { id: string }>) {
      const { id, settings, size } = action.payload;
      state.legends[id] = { settings, size };
    },
    removeLegend(state, action: PayloadAction<string>) {
      delete state.legends[action.payload];
    },
    addLegendPayload: {
      reducer(state, action: PayloadAction<ReadonlyArray<LegendPayload>>) {
        state.payload.push(castDraft(action.payload));
      },
      prepare: prepareAutoBatched<ReadonlyArray<LegendPayload>>(),
    },
    replaceLegendPayload: {
      reducer(
        state,
        action: PayloadAction<{
          prev: ReadonlyArray<LegendPayload>;
          next: ReadonlyArray<LegendPayload>;
        }>,
      ) {
        const { prev, next } = action.payload;
        const index = current(state).payload.indexOf(castDraft(prev));
        if (index > -1) {
          state.payload[index] = castDraft(next);
        }
      },
      prepare: prepareAutoBatched<{
        prev: ReadonlyArray<LegendPayload>;
        next: ReadonlyArray<LegendPayload>;
      }>(),
    },
    removeLegendPayload: {
      reducer(state, action: PayloadAction<ReadonlyArray<LegendPayload>>) {
        const index = current(state).payload.indexOf(castDraft(action.payload));
        if (index > -1) {
          state.payload.splice(index, 1);
        }
      },
      prepare: prepareAutoBatched<ReadonlyArray<LegendPayload>>(),
    },
  },
});

export const { setLegend, removeLegend, addLegendPayload, replaceLegendPayload, removeLegendPayload } =
  legendSlice.actions;

export const legendReducer: Reducer<LegendState> = legendSlice.reducer;
