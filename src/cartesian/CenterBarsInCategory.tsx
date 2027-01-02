import { useEffect } from 'react';
import { weakMapMemoize } from 'reselect';
import { useIsPanorama } from '../context/PanoramaContext';
import { addCategoryBarLayout, removeCategoryBarLayout } from '../state/graphicalItemsSlice';
import { useAppDispatch } from '../state/hooks';
import { combineCategoryBarOffsets } from '../state/selectors/combiners/combineCategoryBarOffsets';

// Bars on the same axes share the layout, including when their maximum sizes differ.
const layout = weakMapMemoize(combineCategoryBarOffsets);

/**
 * Centers the bars present at each category tick. Missing and null values leave no gap.
 * A recorded zero keeps its slot. A stack takes one slot if any member has a value.
 *
 * Place this component inside a BarChart or ComposedChart to enable centering for the chart.
 * Brush previews follow the main chart. Placing this component only in a preview has no effect.
 * @public
 * @since 3.12
 * @see {@link https://recharts.github.io/en-US/guide/barAlignment/ Bar Alignment Guide}
 */
export function CenterBarsInCategory(): null {
  const dispatch = useAppDispatch();
  const isPanorama = useIsPanorama();

  useEffect(() => {
    // A Brush preview shares the main chart's store and must not change its layout.
    if (isPanorama) {
      return undefined;
    }

    dispatch(addCategoryBarLayout(layout));
    return () => {
      dispatch(removeCategoryBarLayout());
    };
  }, [dispatch, isPanorama]);

  return null;
}
