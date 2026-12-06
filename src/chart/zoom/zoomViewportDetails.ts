import { createSelector } from '@reduxjs/toolkit';
import { getValueByDataKey } from '../../util/ChartUtils';
import type { BaseCartesianAxis } from '../../state/cartesianAxisSlice';
import type { RechartsRootState } from '../../state/store';
import {
  selectAxisInverseScale,
  selectAxisRangeWithReverse,
  selectAxisScale,
  selectCartesianGraphicalItemsData,
} from '../../state/selectors/axisSelectors';
import { selectAllXAxes, selectAllYAxes } from '../../state/selectors/selectAllAxes';
import { ZoomAxisDetails, ZoomViewport, ZoomViewportDetails } from '../../util/zoom/viewport';

export const EMPTY_ZOOM_VIEWPORT_DETAILS: ZoomViewportDetails = { xAxes: [], yAxes: [] };

function numericValue(value: unknown): number | undefined {
  if (value instanceof Date) {
    const timestamp = value.getTime();
    return Number.isFinite(timestamp) ? timestamp : undefined;
  }
  if (typeof value !== 'number' && typeof value !== 'string') {
    return undefined;
  }
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : undefined;
}

function sameCategory(a: unknown, b: unknown): boolean {
  if (a instanceof Date && b instanceof Date) {
    return a.getTime() === b.getTime();
  }
  return Object.is(a, b);
}

function isValueInVisibleDomain(value: unknown, domain: ReadonlyArray<unknown>, isDiscrete: boolean): boolean {
  if (isDiscrete) {
    return domain.some(category => sameCategory(value, category));
  }
  if (domain.length !== 2) {
    return false;
  }
  const valueNumber = numericValue(value);
  const first = numericValue(domain[0]);
  const second = numericValue(domain[1]);
  return (
    valueNumber != null &&
    first != null &&
    second != null &&
    valueNumber >= Math.min(first, second) &&
    valueNumber <= Math.max(first, second)
  );
}

function chartDataIndexRange(
  state: RechartsRootState,
  axisType: 'xAxis' | 'yAxis',
  axis: BaseCartesianAxis,
  domain: ReadonlyArray<unknown> | undefined,
  isDiscrete: boolean,
): ZoomAxisDetails['indexRange'] {
  const { chartData, dataStartIndex, dataEndIndex } = state.chartData;
  if (
    domain == null ||
    chartData == null ||
    chartData.length === 0 ||
    selectCartesianGraphicalItemsData(state, axisType, axis.id).length > 0
  ) {
    return undefined;
  }
  const data = chartData.slice(dataStartIndex, dataEndIndex + 1);
  if (data.length === 0) {
    return undefined;
  }
  const visibleRows = data.map((entry, localIndex) => {
    let value: unknown;
    if (axis.dataKey != null) {
      value = getValueByDataKey(entry, axis.dataKey);
    } else if (axis.type === 'category') {
      value = localIndex;
    }
    return value != null && isValueInVisibleDomain(value, domain, isDiscrete);
  });
  const first = visibleRows.indexOf(true);
  if (first < 0) {
    return undefined;
  }
  const last = visibleRows.lastIndexOf(true);
  if (visibleRows.slice(first, last + 1).some(isVisible => !isVisible)) {
    return undefined;
  }
  return { startIndex: dataStartIndex + first, endIndex: dataStartIndex + last };
}

function axisDetails(state: RechartsRootState, axisType: 'xAxis' | 'yAxis', axis: BaseCartesianAxis): ZoomAxisDetails {
  const scale = selectAxisScale(state, axisType, axis.id, false);
  const range = selectAxisRangeWithReverse(state, axisType, axis.id, false);
  let domain: ReadonlyArray<unknown> | undefined;
  let isDiscrete = axis.type === 'category';

  if (scale != null && range != null) {
    const bandwidth = scale.bandwidth?.();
    isDiscrete ||= bandwidth != null;
    if (isDiscrete) {
      const rangeStart = Math.min(range[0], range[1]);
      const rangeEnd = Math.max(range[0], range[1]);
      const bandWidth = bandwidth ?? 0;
      domain = scale.domain().filter(value => {
        const bandStart = scale.map(value);
        if (bandStart == null || !Number.isFinite(bandStart)) {
          return false;
        }
        if (bandWidth === 0) {
          return bandStart >= rangeStart && bandStart <= rangeEnd;
        }
        const bandEnd = bandStart + bandWidth;
        return Math.max(bandStart, bandEnd) > rangeStart && Math.min(bandStart, bandEnd) < rangeEnd;
      });
    } else {
      const inverse = selectAxisInverseScale(state, axisType, axis.id, false);
      if (inverse != null) {
        const start = inverse(range[0]);
        const end = inverse(range[1]);
        if (start != null && end != null) {
          domain = [start, end];
        }
      }
    }
  }

  return {
    axisId: axis.id,
    domain,
    indexRange: chartDataIndexRange(state, axisType, axis, domain, isDiscrete),
  };
}

function detailsForState(state: RechartsRootState): ZoomViewportDetails {
  return {
    xAxes: selectAllXAxes(state).map(axis => axisDetails(state, 'xAxis', axis)),
    yAxes: selectAllYAxes(state).map(axis => axisDetails(state, 'yAxis', axis)),
  };
}

/**
 * Calculates axis domains using the given viewport without dispatching it to the chart store.
 */
export function getZoomViewportDetails(state: RechartsRootState, viewport?: ZoomViewport): ZoomViewportDetails {
  if (viewport == null) {
    return detailsForState(state);
  }
  return detailsForState({
    ...state,
    zoom: {
      x: viewport.x ?? state.zoom.x,
      y: viewport.y ?? state.zoom.y,
    },
  });
}

/**
 * Selector form of {@link getZoomViewportDetails}, used by selector tests and chart consumers.
 */
export const selectZoomViewportDetails: (state: RechartsRootState) => ZoomViewportDetails = createSelector(
  (state: RechartsRootState) => state,
  detailsForState,
);
