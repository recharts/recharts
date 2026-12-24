import { shallowEqual } from 'react-redux';
import { lruMemoize } from 'reselect';
import type { AxisId, TickAligner } from '../cartesianAxisSlice';
import type { RechartsRootState } from '../store';
import { selectChartLayout } from '../../context/chartLayoutContext';
import { isWellFormedNumberDomain } from '../../util/isDomainSpecifiedByUser';
import { AlignableAxis, getZeroAlignedTicks } from '../../util/scale/getZeroAlignedTicks';
import { selectAxisDomain, selectRealScaleType, selectRenderableAxisSettings } from './axisSelectors';

function selectAlignableAxis(
  state: RechartsRootState,
  axisType: 'xAxis' | 'yAxis',
  axisId: AxisId,
  isPanorama: boolean,
): AlignableAxis | undefined {
  const settings = selectRenderableAxisSettings(state, axisType, axisId);
  const { type, tickCount, niceTicks, allowDecimals, allowDataOverflow, reversed } = settings;
  const domain = selectAxisDomain(state, axisType, axisId, isPanorama);
  if (
    type !== 'number' ||
    selectRealScaleType(state, axisType, axisId) !== 'linear' ||
    niceTicks === 'none' ||
    allowDataOverflow ||
    !tickCount ||
    !isWellFormedNumberDomain(domain)
  ) {
    return undefined;
  }
  return { min: domain[0], max: domain[1], tickCount, reversed, allowDecimals, niceTicks };
}

const areAxesEqual = (a: ReadonlyArray<AlignableAxis>, b: ReadonlyArray<AlignableAxis>): boolean =>
  a.length === b.length && a.every((axis, i) => shallowEqual(axis, b[i]));

/** Aligns the axes with the given IDs. If undefined, then it aligns all axes in the direction of the values. */
export function createZeroAligner(axisIds: ReadonlyArray<AxisId> | undefined): TickAligner {
  const alignChart = lruMemoize(getZeroAlignedTicks, areAxesEqual);
  const alignPanorama = lruMemoize(getZeroAlignedTicks, areAxesEqual);

  return (state, axisType, axisId, isPanorama) => {
    const valueAxisType = selectChartLayout(state) === 'vertical' ? 'xAxis' : 'yAxis';
    if (axisType !== valueAxisType) {
      return undefined;
    }
    const ids = axisIds ?? Object.values(state.cartesianAxis[valueAxisType]).map(({ id }) => id);
    if (!ids.includes(axisId)) {
      return undefined;
    }
    const axes = new Map<AxisId, AlignableAxis>();
    ids.forEach(id => {
      const axis = selectAlignableAxis(state, valueAxisType, id, isPanorama);
      if (axis != null) {
        axes.set(id, axis);
      }
    });
    const alignTicks = isPanorama ? alignPanorama : alignChart;
    return alignTicks([...axes.values()])?.[[...axes.keys()].indexOf(axisId)];
  };
}
