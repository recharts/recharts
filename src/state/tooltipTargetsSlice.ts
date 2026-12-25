import { createSlice, PayloadAction, Reducer } from '@reduxjs/toolkit';
import { castDraft } from './castDraft';
import type { TooltipTarget } from '../context/tooltipTargetContext';
import type { TooltipTrigger } from '../chart/types';
import type { Coordinate, RelativePointer, TooltipEventType } from '../util/types';
import type { AppDispatch, RechartsRootState } from './store';
import type { TooltipPayload, TooltipPayloadEntry } from './tooltipSlice';

export type TooltipTargetSettings = {
  target: TooltipTarget;
  entry: TooltipPayloadEntry;
};

export type ActiveTooltipTargets = {
  entries: TooltipPayload;
  /**
   * Set if the pointer is on a shape with an entry but not on data. This has priority over data that the keyboard,
   * another chart or `defaultIndex` selected, as pointing at data has.
   */
  coordinate: Coordinate | undefined;
};

export type TooltipTargetPointer = {
  coordinate: Coordinate;
  /** The entries of the shapes at this position. */
  ids: ReadonlyArray<string>;
};

/**
 * The shapes that have a `TooltipEntry`, and the code that updates and reads this state, so that only charts with a
 * `TooltipEntry` bundle that code.
 */
export type TooltipTargets = {
  settings: Readonly<Record<string, TooltipTargetSettings>>;
  /** The last position of the mouse or the finger, and the last click. */
  pointer: Readonly<Partial<Record<TooltipTrigger, TooltipTargetPointer>>>;
  trackPointer: (
    storeApi: { getState: () => RechartsRootState; dispatch: AppDispatch },
    trigger: TooltipTrigger,
    chartPointer: RelativePointer | undefined,
    isAwayFromData?: boolean,
  ) => void;
  /** `touchedElement` is the element where the touch started, if the finger is still there. */
  trackTouchedItem: (
    storeApi: { getState: () => RechartsRootState; dispatch: AppDispatch },
    chartPointer: RelativePointer | undefined,
    touchedElement: Element | undefined,
  ) => void;
  trackItemClick: (storeApi: { getState: () => RechartsRootState; dispatch: AppDispatch }) => void;
  trackShape: (
    storeApi: { getState: () => RechartsRootState | undefined; dispatch: AppDispatch },
    target: TooltipTarget,
  ) => void;
  selectActive: (
    state: RechartsRootState,
    tooltipEventType: TooltipEventType | undefined,
    trigger: TooltipTrigger,
    isDataShown: boolean,
  ) => ActiveTooltipTargets;
};

const tooltipTargetsSlice = createSlice({
  name: 'tooltipTargets',
  initialState: (): TooltipTargets | null => null,
  reducers: {
    setTooltipTargets: (_state, action: PayloadAction<TooltipTargets | null>) => castDraft(action.payload),
  },
});

export const { setTooltipTargets } = tooltipTargetsSlice.actions;

export const tooltipTargetsReducer: Reducer<TooltipTargets | null> = tooltipTargetsSlice.reducer;
