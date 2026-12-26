import { useContext, useEffect } from 'react';
import { isEqual } from 'es-toolkit';
import type { ValueType } from './DefaultTooltipContent';
import { useIsPanorama } from '../context/PanoramaContext';
import { TooltipTargetContext } from '../context/tooltipTargetContext';
import { useAppDispatch, useAppStateReader } from '../state/hooks';
import { removeTooltipTarget, setTooltipTarget, trackShape } from '../state/tooltipTargets';
import { useUniqueId } from '../util/useUniqueId';

/**
 * @since 3.12
 * @public
 */
export type TooltipEntryProps = {
  /**
   * The value of data. An array of two values is shown as a range.
   */
  value: ValueType;
  /**
   * The name of data.
   * This option will be used in tooltip to represent this shape.
   * If no value was set to this option, the value of data will be used alone.
   */
  name?: string | number;
  /**
   * The unit of data. This option will be used in tooltip.
   */
  unit?: string | number;
  /**
   * The text color of the entry in the tooltip.
   */
  color?: string;
};

/**
 * Adds an entry to the {@link Tooltip} of the chart while the pointer is on the shape that contains it.
 * If the Tooltip also shows data there, its `itemSorter` puts all the entries in order.
 * In a custom Tooltip `content`, these entries have no `dataKey` and no `payload`.
 *
 * Place it inside a {@link ReferenceLine}, a {@link ReferenceArea} or a {@link ReferenceDot}.
 *
 * @example
 * <ReferenceLine y={100}>
 *   <TooltipEntry name="Target" value={100} unit=" ms" />
 * </ReferenceLine>
 *
 * @consumes TooltipTargetContext
 * @since 3.12
 * @public
 */
export function TooltipEntry({ name, value, unit, color }: TooltipEntryProps): null {
  const id = useUniqueId('recharts-tooltip-entry');
  const dispatch = useAppDispatch();
  const readState = useAppStateReader();
  const isPanorama = useIsPanorama();
  const target = useContext(TooltipTargetContext);

  useEffect(() => {
    const state = readState();
    if (state == null || target == null || isPanorama) {
      return;
    }
    const settings = { target, entry: { name, value, unit, color, graphicalItemId: id } };
    const previousSettings = state.tooltipTargets?.settings[id];
    // An inline array `value` is new on every render of the parent, and must not render the Tooltip again each time
    if (!isEqual(previousSettings, settings)) {
      dispatch(setTooltipTarget(state, id, settings));
    }
    if (previousSettings?.target !== target) {
      trackShape({ dispatch, getState: readState }, target);
    }
  }, [dispatch, readState, id, isPanorama, target, name, value, unit, color]);

  useEffect(
    () => () => {
      const tooltipTargets = readState()?.tooltipTargets;
      if (tooltipTargets?.settings[id] != null) {
        dispatch(removeTooltipTarget(tooltipTargets, id));
      }
    },
    [dispatch, readState, id],
  );

  return null;
}
