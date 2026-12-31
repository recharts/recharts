import EventEmitter from 'eventemitter3';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { TooltipSyncState } from '../state/tooltipSlice';
import type { ValueAxisFit, ZoomState } from '../state/zoomSlice';
import type { ZoomAnimation } from '../animation/zoomAnimationRegistry';

const eventCenter: EventEmitter<EventTypes> = new EventEmitter();

export { eventCenter };

export const TOOLTIP_SYNC_EVENT = 'recharts.syncEvent.tooltip';

export const ZOOM_SYNC_EVENT = 'recharts.syncEvent.zoom';

export const ZOOM_SYNC_REQUEST_EVENT = 'recharts.syncEvent.zoomRequest';

export type ZoomSyncArguments = [
  syncId: number | string,
  data: ZoomState | null,
  emitter: symbol,
  /**
   * How the sending chart fits its value axis to the visible data, so that the receiving charts can
   * fit theirs the same way without bundling the code themselves.
   */
  valueAxisFit: ValueAxisFit | null,
  /** How the series of the sending chart animate through zoom, shared for the same reason. */
  animation: ZoomAnimation | null,
];

interface EventTypes {
  [TOOLTIP_SYNC_EVENT](syncId: number | string, data: PayloadAction<TooltipSyncState>, emitter: symbol): void;
  [ZOOM_SYNC_EVENT](...args: ZoomSyncArguments): void;
  /**
   * A chart that starts listening asks for the `Brush` selection it missed. Charts with the same
   * `syncId` that show one answer by calling `reply`, which only the asking chart gets.
   */
  [ZOOM_SYNC_REQUEST_EVENT](syncId: number | string, reply: (...args: ZoomSyncArguments) => void): void;
}
