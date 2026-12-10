import { useEffect, memo } from 'react';
import { useAppDispatch } from './hooks';
import { setEventSettings } from './eventSettingsSlice';
import { propsAreEqual } from '../util/propsAreEqual';
import { EventThrottlingProps } from '../util/types';
import { useIsPanorama } from '../context/PanoramaContext';

const ReportEventSettingsImpl = (props: EventThrottlingProps) => {
  const dispatch = useAppDispatch();
  // A panorama chart inside Brush shares the store of the main chart, and must not overwrite its settings.
  const isPanorama = useIsPanorama();

  useEffect(() => {
    if (!isPanorama) {
      dispatch(setEventSettings(props));
    }
  }, [dispatch, props, isPanorama]);

  return null;
};

export const ReportEventSettings = memo(ReportEventSettingsImpl, propsAreEqual);
