import { useContext, useEffect } from 'react';
import { isEqual } from 'es-toolkit';
import type { ValueType } from '../component/DefaultTooltipContent';
import { useIsPanorama } from '../context/PanoramaContext';
import { ReferenceElementContext } from '../context/referenceElementContext';
import { useAppDispatch, useAppStateReader } from '../state/hooks';
import { removeReferenceTooltip, setReferenceTooltip } from '../state/referenceTooltips';
import { useUniqueId } from '../util/useUniqueId';

/**
 * @since 3.12
 * @public
 */
export type ReferenceTooltipProps = {
  /**
   * The value of data. An array of two values is shown as a range.
   */
  value: ValueType;
  /**
   * The name of data.
   * This option will be used in tooltip to represent this reference element.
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
 * Adds an entry to the {@link Tooltip} of the chart while the pointer is on the reference element.
 * If the Tooltip also shows data there, its `itemSorter` puts all the entries in order.
 * In a custom Tooltip `content`, these entries have no `dataKey` and no `payload`.
 *
 * Place it inside a {@link ReferenceLine}, a {@link ReferenceArea} or a {@link ReferenceDot}.
 *
 * @example
 * <ReferenceLine y={100}>
 *   <ReferenceTooltip name="Target" value={100} unit=" ms" />
 * </ReferenceLine>
 *
 * @consumes ReferenceElementContext
 * @since 3.12
 * @public
 */
export function ReferenceTooltip({ name, value, unit, color }: ReferenceTooltipProps): null {
  const id = useUniqueId('recharts-reference-tooltip');
  const dispatch = useAppDispatch();
  const readState = useAppStateReader();
  const isPanorama = useIsPanorama();
  const geometry = useContext(ReferenceElementContext);

  useEffect(() => {
    const state = readState();
    if (state == null || geometry == null || isPanorama) {
      return;
    }
    const settings = { geometry, entry: { name, value, unit, color, graphicalItemId: id } };
    // An inline array `value` is new on every render of the parent, and must not render the Tooltip again each time
    if (!isEqual(state.referenceElements.tooltips?.settings[id], settings)) {
      dispatch(setReferenceTooltip(state, id, settings));
    }
  }, [dispatch, readState, id, isPanorama, geometry, name, value, unit, color]);

  useEffect(
    () => () => {
      const tooltips = readState()?.referenceElements.tooltips;
      if (tooltips?.settings[id] != null) {
        dispatch(removeReferenceTooltip(tooltips, id));
      }
    },
    [dispatch, readState, id],
  );

  return null;
}
