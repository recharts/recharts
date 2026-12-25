import Decimal from 'decimal.js-light';
import type { NiceTicksAlgorithm } from '../../state/cartesianAxisSlice';
import { getAdaptiveStep, getSnap125Step } from './getNiceTickValues';

export type AlignableAxis = {
  min: number;
  max: number;
  tickCount: number;
  reversed: boolean;
  allowDecimals: boolean;
  niceTicks: NiceTicksAlgorithm;
};

/** How far the domain reaches from zero towards the start and the end of the axis range. Negative if it stops short. */
function getExtent({ min, max, reversed }: AlignableAxis): { before: number; after: number } {
  return reversed ? { before: max, after: -min } : { before: -min, after: max };
}

// If all values of an axis are zero, then its ticks go from zero upwards
const isZeroAtStart = ({ min, max, reversed }: AlignableAxis): boolean =>
  reversed ? max === 0 && min < 0 : min === 0 && max >= 0;

const isZeroAtEnd = (axis: AlignableAxis): boolean => isZeroAtStart({ ...axis, reversed: !axis.reversed });

const getRoughStep = (extent: number, stepCount: number): number => (extent > 0 ? extent / stepCount : 0);

/**
 * Ticks that put zero at the same position on every axis, in the order of `axes`.
 *
 * Every axis gets the same number of steps before and after zero, so all the other ticks line up too. Of all the ways
 * to split the steps, this takes the one that stretches the domains the least. The squares are there so that it does
 * not stretch one axis a lot to keep the others small.
 *
 * Returns undefined if no axis needs to change, which is when zero is already at the same end of all of them.
 */
export function getZeroAlignedTicks(
  axes: ReadonlyArray<AlignableAxis>,
): ReadonlyArray<ReadonlyArray<number>> | undefined {
  if (axes.length < 2 || axes.every(isZeroAtStart) || axes.every(isZeroAtEnd)) {
    return undefined;
  }

  const extents = axes.map(getExtent);
  const stepCount = Math.ceil(Math.max(3, ...axes.map(axis => axis.tickCount))) - 1;
  const hasBefore = extents.some(({ before }) => before > 0);
  const hasAfter = extents.some(({ after }) => after > 0);
  const oneSidedSplit = hasBefore ? stepCount : 0;
  const [firstSplit, lastSplit] = hasBefore && hasAfter ? [1, stepCount - 1] : [oneSidedSplit, oneSidedSplit];
  let best = { stretch: Infinity, stepsBefore: 0, steps: new Array<Decimal>() };

  for (let stepsBefore = firstSplit; stepsBefore <= lastSplit; stepsBefore++) {
    let stretch = 0;
    const steps = axes.map(({ allowDecimals, niceTicks }, i) => {
      const { before = 0, after = 0 } = extents[i] ?? {};
      const roughStep = Math.max(getRoughStep(before, stepsBefore), getRoughStep(after, stepCount - stepsBefore));
      if (roughStep === 0) {
        return new Decimal(1);
      }
      const getStep = niceTicks === 'snap125' ? getSnap125Step : getAdaptiveStep;
      const step = getStep(new Decimal(roughStep), allowDecimals, 0);
      stretch += (step.toNumber() / (Math.max(before, 0) + Math.max(after, 0))) ** 2;
      return step;
    });
    if (stepsBefore === firstSplit || stretch < best.stretch) {
      best = { stretch, stepsBefore, steps };
    }
  }

  return best.steps.map((step, i) => {
    const firstStep = axes[i]?.reversed ? best.stepsBefore - stepCount : -best.stepsBefore;
    return Array.from({ length: stepCount + 1 }, (_, tick) => step.mul(firstStep + tick).toNumber());
  });
}
