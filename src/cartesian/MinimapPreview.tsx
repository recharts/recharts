import * as React from 'react';
import { ReactNode, useLayoutEffect, useMemo } from 'react';
import { Surface } from '../container/Surface';
import { ChartDataContextProvider } from '../context/chartDataContext';
import { PanoramaContextReset } from '../context/PanoramaContext';
import { AllZIndexPortals } from '../zIndex/ZIndexPortal';
import { RechartsStoreProvider } from '../state/RechartsStoreProvider';
import { useAppDispatch, useAppSelector } from '../state/hooks';
import { setChartData } from '../state/chartDataSlice';
import { setChartSize, setLayout, setMargin } from '../state/layoutSlice';
import { updateOptions, UpdatableChartOptions } from '../state/rootPropsSlice';
import {
  addXAxis,
  addYAxis,
  AxisId,
  removeXAxis,
  removeYAxis,
  XAxisSettings,
  YAxisSettings,
} from '../state/cartesianAxisSlice';
import type { ChartData } from '../state/chartDataSlice';
import type { ChartOptions } from '../state/optionsSlice';
import type { LayoutType, Padding } from '../util/types';

type PreviewSnapshot = {
  layoutType: LayoutType;
  chartData: ChartData | undefined;
  rootProps: UpdatableChartOptions;
  options: ChartOptions;
  xAxes: Record<AxisId, XAxisSettings>;
  yAxes: Record<AxisId, YAxisSettings>;
  width: number;
  height: number;
  padding: Padding;
};

function hideXAxis(axis: XAxisSettings): XAxisSettings {
  return { ...axis, hide: true, height: 0 };
}

function hideYAxis(axis: YAxisSettings): YAxisSettings {
  return { ...axis, hide: true, width: 0 };
}

function MinimapPreviewSync({ snapshot }: { snapshot: PreviewSnapshot }): null {
  const dispatch = useAppDispatch();
  const { layoutType, chartData, rootProps, xAxes, yAxes, width, height, padding } = snapshot;

  useLayoutEffect(() => {
    dispatch(setLayout(layoutType));
    dispatch(setChartSize({ width, height }));
    dispatch(
      setMargin({
        top: padding.top,
        right: padding.right,
        bottom: padding.bottom,
        left: padding.left,
      }),
    );
  }, [dispatch, layoutType, width, height, padding]);

  useLayoutEffect(() => {
    dispatch(setChartData(chartData));
  }, [dispatch, chartData]);

  useLayoutEffect(() => {
    dispatch(updateOptions({ ...rootProps, syncId: undefined }));
  }, [dispatch, rootProps]);

  useLayoutEffect(() => {
    const addedX = Object.values(xAxes).map(hideXAxis);
    for (const axis of addedX) {
      dispatch(addXAxis(axis));
    }
    return () => {
      for (const axis of addedX) {
        dispatch(removeXAxis(axis));
      }
    };
  }, [dispatch, xAxes]);

  useLayoutEffect(() => {
    const addedY = Object.values(yAxes).map(hideYAxis);
    for (const axis of addedY) {
      dispatch(addYAxis(axis));
    }
    return () => {
      for (const axis of addedY) {
        dispatch(removeYAxis(axis));
      }
    };
  }, [dispatch, yAxes]);

  return null;
}

/**
 * Renders {@link Minimap} preview children inside an isolated Recharts store with the parent
 * chart's data, layout, and hidden axis settings. This gives each Minimap its own preview bounds
 * and unzoomed scales, allowing multiple Minimaps (e.g. `axis="x"` and `axis="y"`) in one chart.
 */
export function MinimapPreview({
  x,
  y,
  width,
  height,
  padding,
  children,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  padding: Padding;
  children: ReactNode;
}) {
  const layoutType = useAppSelector(state => state.layout.layoutType) ?? 'horizontal';
  const chartData = useAppSelector(state => state.chartData.chartData);
  const rootProps = useAppSelector(state => state.rootProps);
  const options = useAppSelector(state => state.options);
  const xAxes = useAppSelector(state => state.cartesianAxis.xAxis);
  const yAxes = useAppSelector(state => state.cartesianAxis.yAxis);

  const snapshot = useMemo<PreviewSnapshot | undefined>(() => {
    if (rootProps == null || options == null || xAxes == null || yAxes == null) {
      return undefined;
    }
    return {
      layoutType,
      chartData,
      rootProps,
      options: { ...options, eventEmitter: undefined },
      xAxes,
      yAxes,
      width,
      height,
      padding,
    };
  }, [layoutType, chartData, rootProps, options, xAxes, yAxes, width, height, padding]);

  const preloadedState = useMemo(() => {
    if (snapshot == null) {
      return undefined;
    }
    const hiddenXAxes: Record<AxisId, XAxisSettings> = {};
    for (const [id, axis] of Object.entries(snapshot.xAxes)) {
      hiddenXAxes[id] = hideXAxis(axis);
    }
    const hiddenYAxes: Record<AxisId, YAxisSettings> = {};
    for (const [id, axis] of Object.entries(snapshot.yAxes)) {
      hiddenYAxes[id] = hideYAxis(axis);
    }
    return {
      options: snapshot.options,
      layout: {
        layoutType: snapshot.layoutType,
        width: snapshot.width,
        height: snapshot.height,
        margin: {
          top: snapshot.padding.top,
          right: snapshot.padding.right,
          bottom: snapshot.padding.bottom,
          left: snapshot.padding.left,
        },
        scale: 1,
      },
      chartData: {
        chartData: snapshot.chartData,
        computedData: undefined,
      },
      cartesianAxis: {
        xAxis: hiddenXAxes,
        yAxis: hiddenYAxes,
        zAxis: {},
      },
    };
    // Initial store seed only; subsequent updates flow through MinimapPreviewSync.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (snapshot == null || width <= 0 || height <= 0) {
    return null;
  }

  return (
    <PanoramaContextReset>
      <RechartsStoreProvider preloadedState={preloadedState} reduxStoreName="MinimapPreview">
        <ChartDataContextProvider chartData={snapshot.chartData} />
        <MinimapPreviewSync snapshot={snapshot} />
        <Surface width={width} height={height} x={x} y={y}>
          <AllZIndexPortals isPanorama={false}>{children}</AllZIndexPortals>
        </Surface>
      </RechartsStoreProvider>
    </PanoramaContextReset>
  );
}
