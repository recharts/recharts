import { useEffect } from 'react';
import { updateOptions, UpdatableChartOptions } from './rootPropsSlice';
import { useAppDispatch } from './hooks';
import { useIsPanorama } from '../context/PanoramaContext';

export function ReportChartProps(props: UpdatableChartOptions): null {
  const dispatch = useAppDispatch();
  /*
   * A panorama chart inside Brush shares the store of the main chart.
   * The main chart decides on these options, so the panorama must not overwrite them.
   */
  const isPanorama = useIsPanorama();
  useEffect(() => {
    if (!isPanorama) {
      dispatch(updateOptions(props));
    }
  }, [dispatch, props, isPanorama]);
  return null;
}
