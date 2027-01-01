import { useLayoutEffect, useRef } from 'react';
import { AxisId } from '../state/cartesianAxisSlice';
import { AngleAxisSettings, RadiusAxisSettings } from '../state/polarAxisSlice';

type TickSettings = Pick<AngleAxisSettings & RadiusAxisSettings, 'tick' | 'tickFormatter'>;

/**
 * The ticks come from the store, which is one render behind the props.
 * In that render they still belong to the previous `tick` and `tickFormatter`, so this hook returns the previous ones.
 *
 * Axes can share an ID, and the store has only the settings of the last one. So every axis remembers its own,
 * and uses the store only if its ID is new: then the ticks come from another axis too.
 *
 * @param axisId ID of this axis
 * @param props tick and tickFormatter of this axis
 * @param settingsInStore settings that the store has for this ID
 * @returns tick and tickFormatter that fit the ticks in the store; undefined if the store does not have this axis,
 * because then it has only default ticks
 */
export function useTickSettings(
  axisId: AxisId,
  { tick, tickFormatter }: TickSettings,
  settingsInStore: TickSettings | undefined,
): TickSettings | undefined {
  const previousRef = useRef<(TickSettings & { axisId: AxisId }) | null>(null);

  useLayoutEffect(() => {
    previousRef.current = { axisId, tick, tickFormatter };
  });

  if (settingsInStore == null) {
    return undefined;
  }
  return previousRef.current?.axisId === axisId ? previousRef.current : settingsInStore;
}
