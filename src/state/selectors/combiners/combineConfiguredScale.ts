import * as d3Scales from 'victory-vendor/d3-scale';
import { BaseCartesianAxis } from '../../cartesianAxisSlice';
import {
  CategoricalDomain,
  CategoricalDomainItem,
  D3ScaleType,
  NumberDomain,
  RechartsScaleType,
} from '../../../util/types';
import { CustomScaleDefinition } from '../../../util/scale/CustomScaleDefinition';
import { AxisRange } from '../axisSelectors';
import { upperFirst } from '../../../util/DataUtils';
import { isWellBehavedNumber } from '../../../util/isWellBehavedNumber';

const d3ScaleByName: ReadonlyMap<string, unknown> = new Map(Object.entries(d3Scales));

function getD3ScaleFromType<Domain extends CategoricalDomainItem = CategoricalDomainItem>(
  realScaleType: D3ScaleType | RechartsScaleType,
): CustomScaleDefinition<Domain> | undefined {
  const directScale = d3ScaleByName.get(realScaleType);
  if (typeof directScale === 'function') {
    return directScale();
  }
  const prefixedScale = d3ScaleByName.get(`scale${upperFirst(realScaleType)}`);
  if (typeof prefixedScale === 'function') {
    return prefixedScale();
  }
  return undefined;
}

/**
 * Continuous scales (linear, log, time...) use only as many values from the domain as there are in the range, which is two.
 * The domain of a category axis has all the categories in it, so everything after the second one
 * would end up outside of the chart. So here we only keep the smallest and the largest category.
 */
function combineDomainOfScale<Domain extends CategoricalDomainItem>(
  scale: CustomScaleDefinition<Domain>,
  axisDomain: ReadonlyArray<Domain>,
): ReadonlyArray<Domain> {
  const isContinuous = scale.invert != null && scale.bandwidth == null;
  if (!isContinuous || axisDomain.length <= 2) {
    return axisDomain;
  }
  let min: Domain | undefined, max: Domain | undefined;
  for (const value of axisDomain) {
    if (isWellBehavedNumber(Number(value))) {
      if (min === undefined || Number(value) < Number(min)) {
        min = value;
      }
      if (max === undefined || Number(value) > Number(max)) {
        max = value;
      }
    }
  }
  if (min === undefined || max === undefined) {
    return axisDomain;
  }
  // Categories render in the order of the data, so descending data make a descending axis
  const isDescending = axisDomain[0] === max && axisDomain[axisDomain.length - 1] === min;
  return isDescending ? [max, min] : [min, max];
}

/**
 * Converts external scale definition into internal RechartsScale definition.
 * @param scale custom function scale - if you have the `string` from outside, use `combineRealScaleType` first which will validate it and return RechartsScaleType or undefined
 * @param axisDomain
 * @param axisRange
 */
export function combineConfiguredScaleInternal(
  scale:
    CustomScaleDefinition | CustomScaleDefinition<string> | CustomScaleDefinition<number> | CustomScaleDefinition<Date>,
  axisDomain: ReadonlyArray<CategoricalDomainItem>,
  axisRange: AxisRange,
): CustomScaleDefinition;
export function combineConfiguredScaleInternal(
  scale: D3ScaleType | RechartsScaleType,
  axisDomain: ReadonlyArray<CategoricalDomainItem>,
  axisRange: AxisRange,
): CustomScaleDefinition;
export function combineConfiguredScaleInternal(
  scale: D3ScaleType | RechartsScaleType | undefined,
  axisDomain: ReadonlyArray<CategoricalDomainItem>,
  axisRange: AxisRange,
): CustomScaleDefinition | undefined;
export function combineConfiguredScaleInternal(
  scale: undefined,
  axisDomain: ReadonlyArray<CategoricalDomainItem>,
  axisRange: AxisRange,
): undefined;
export function combineConfiguredScaleInternal<Domain extends CategoricalDomainItem = CategoricalDomainItem>(
  scale: D3ScaleType | RechartsScaleType | CustomScaleDefinition<Domain> | undefined,
  axisDomain: ReadonlyArray<Domain>,
  axisRange: AxisRange,
): CustomScaleDefinition<Domain> | undefined;
export function combineConfiguredScaleInternal<Domain extends CategoricalDomainItem = CategoricalDomainItem>(
  scale: D3ScaleType | RechartsScaleType | CustomScaleDefinition<Domain> | undefined,
  axisDomain: ReadonlyArray<Domain>,
  axisRange: AxisRange,
): CustomScaleDefinition<Domain> | undefined {
  if (typeof scale === 'function') {
    return scale.copy().domain(combineDomainOfScale(scale, axisDomain)).range(axisRange);
  }
  if (scale == null) {
    return undefined;
  }
  const d3ScaleFunction: CustomScaleDefinition<Domain> | undefined = getD3ScaleFromType(scale);
  if (d3ScaleFunction == null) {
    return undefined;
  }
  d3ScaleFunction.domain(combineDomainOfScale(d3ScaleFunction, axisDomain)).range(axisRange);
  return d3ScaleFunction;
}

export function combineConfiguredScale(
  axis: BaseCartesianAxis,
  realScaleType: D3ScaleType | RechartsScaleType | undefined,
  axisDomain: NumberDomain | CategoricalDomain | undefined,
  axisRange: AxisRange | undefined,
): CustomScaleDefinition | undefined {
  if (axisDomain == null || axisRange == null) {
    return undefined;
  }
  if (typeof axis.scale === 'function') {
    return combineConfiguredScaleInternal(axis.scale, axisDomain, axisRange);
  }
  return combineConfiguredScaleInternal(realScaleType, axisDomain, axisRange);
}
