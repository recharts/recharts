import { createSlice, PayloadAction, Reducer } from '@reduxjs/toolkit';
import { Padding } from '../util/types';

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
export const selectBrushSettings = ({ brush }: { brush: ReadonlyArray<BrushRegistration> }): BrushSettings =>
  brush[brush.length - 1]?.settings ?? emptyBrushSettings;

export const brushReducer: Reducer<BrushRegistration[]> = brushSlice.reducer;
