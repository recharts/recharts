import EventEmitter from 'eventemitter3';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { TooltipSyncState } from '../state/tooltipSlice';
import type { ValueAxisFit, ZoomState } from '../state/zoomSlice';

const eventCenter: EventEmitter<EventTypes> = new EventEmitter();

export { eventCenter };

export const TOOLTIP_SYNC_EVENT = 'recharts.syncEvent.tooltip';

export const ZOOM_SYNC_EVENT = 'recharts.syncEvent.zoom';

interface EventTypes {
  [TOOLTIP_SYNC_EVENT](syncId: number | string, data: PayloadAction<TooltipSyncState>, emitter: symbol): void;
  /**
   * `valueAxisFit` is how the sending chart fits its value axis to the visible data, so that the
   * receiving charts can fit theirs the same way without bundling the code themselves.
   */
  [ZOOM_SYNC_EVENT](
    syncId: number | string,
    data: ZoomState | null,
    emitter: symbol,
    valueAxisFit: ValueAxisFit | null,
  ): void;
}
