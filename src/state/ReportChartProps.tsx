import { useEffect } from 'react';
import { updateOptions, UpdatableChartOptions } from './rootPropsSlice';
import { useAppDispatch } from './hooks';
import { useIsPanorama } from '../context/PanoramaContext';

export function ReportChartProps(props: UpdatableChartOptions): null {
  const dispatch = useAppDispatch();
  /*
   * A panorama chart inside Brush shares the store of the main chart,
   * so it must not overwrite the main chart's props.
   */
  const isPanorama = useIsPanorama();
  useEffect(() => {
    if (!isPanorama) {
      dispatch(updateOptions(props));
    }
  }, [dispatch, isPanorama, props]);
  return null;
}
