import { createSlice, PayloadAction, Reducer } from '@reduxjs/toolkit';
import { castDraft } from './castDraft';
import { AxisId, BaseCartesianAxis, TicksSettings } from './cartesianAxisSlice';
import { TickFormatter } from '../cartesian/CartesianAxis';

/**
 * Properties shared between angle and radius axes
 */
type PolarAxisSettings = BaseCartesianAxis &
  TicksSettings & {
    tickFormatter?: TickFormatter;
  };

export type RadiusAxisSettings = PolarAxisSettings;

export type AngleAxisSettings = PolarAxisSettings;

type PolarAxisState = {
  radiusAxis: Record<AxisId, RadiusAxisSettings>;
  angleAxis: Record<AxisId, AngleAxisSettings>;
};

const initialState: PolarAxisState = {
  radiusAxis: {},
  angleAxis: {},
};

const polarAxisSlice = createSlice({
  name: 'polarAxis',
  initialState,
  reducers: {
    /** Also replaces the settings if there already is an axis with the same ID. */
    addRadiusAxis(state, action: PayloadAction<RadiusAxisSettings>) {
      state.radiusAxis[action.payload.id] = castDraft(action.payload);
    },
    removeRadiusAxis(state, action: PayloadAction<AxisId>) {
      delete state.radiusAxis[action.payload];
    },
    /** Also replaces the settings if there already is an axis with the same ID. */
    addAngleAxis(state, action: PayloadAction<AngleAxisSettings>) {
      state.angleAxis[action.payload.id] = castDraft(action.payload);
    },
    removeAngleAxis(state, action: PayloadAction<AxisId>) {
      delete state.angleAxis[action.payload];
    },
  },
});

export const { addRadiusAxis, removeRadiusAxis, addAngleAxis, removeAngleAxis } = polarAxisSlice.actions;

export const polarAxisReducer: Reducer<PolarAxisState> = polarAxisSlice.reducer;
