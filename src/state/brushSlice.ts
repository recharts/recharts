import { createSlice, PayloadAction, Reducer } from '@reduxjs/toolkit';
import { Padding } from '../util/types';
import type { PanoramaId } from '../context/PanoramaContext';
import { DEFAULT_BRUSH_THICKNESS } from '../cartesian/getBrushDefaultSize';
import { isNumber } from '../util/DataUtils';

/**
 * Brush geometry properties may be undefined when not explicitly set by the user,
 * in which case they are computed from the chart's offsets, margins, and defaults.
 */
export type BrushSettings = {
  x: number | undefined;
  y: number | undefined;
  width: number | undefined;
  height: number | undefined;
  padding: Padding;
};

const emptyBrushSettings: BrushSettings = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  padding: { top: 0, right: 0, bottom: 0, left: 0 },
};

type BrushRegistration = { id: string; settings: BrushSettings };
const initialState: BrushRegistration[] = [];

export const brushSlice = createSlice({
  name: 'brush',
  initialState,
  reducers: {
    setBrushSettings(
      state: BrushRegistration[],
      { payload: { id, settings } }: PayloadAction<{ id: string; settings: BrushSettings | null }>,
    ): BrushRegistration[] {
      const remaining = state.filter(brush => brush.id !== id);
      return settings == null ? remaining : [...remaining, { id, settings }];
    },
  },
});

export const { setBrushSettings } = brushSlice.actions;

type BrushState = { brush: ReadonlyArray<BrushRegistration> };

export const selectBrushSettings = ({ brush }: BrushState, brushId: PanoramaId): BrushSettings =>
  brush.find(({ id }) => id === brushId)?.settings ?? emptyBrushSettings;

/**
 * The height of all Brushes in the chart together.
 */
export const selectTotalBrushHeight = ({ brush }: BrushState): number =>
  brush.reduce(
    (total, { settings }) => total + (isNumber(settings.height) ? settings.height : DEFAULT_BRUSH_THICKNESS),
    0,
  );

export const brushReducer: Reducer<BrushRegistration[]> = brushSlice.reducer;
