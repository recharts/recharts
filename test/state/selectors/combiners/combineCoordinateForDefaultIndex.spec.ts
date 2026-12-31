import { describe, it, expect } from 'vitest';
import { combineCoordinateForDefaultIndex } from '../../../../src/state/selectors/combiners/combineCoordinateForDefaultIndex';
import type { ChartOffsetInternal, PolarViewBoxRequired, TickItem } from '../../../../src/util/types';

const offset: ChartOffsetInternal = {
  top: 10,
  left: 20,
  width: 400,
  height: 260,
  bottom: 0,
  right: 0,
  brushBottom: 0,
};

const polarViewBox: PolarViewBoxRequired = {
  cx: 200,
  cy: 130,
  innerRadius: 10,
  outerRadius: 100,
  startAngle: 0,
  endAngle: 180,
  clockWise: false,
};

const radialTick: TickItem = {
  coordinate: 55,
  index: 0,
  value: 55,
};

const radialTick2: TickItem = {
  coordinate: 80,
  index: 1,
  value: 80,
};

describe('combineCoordinateForDefaultIndex', () => {
  it('returns a PolarCoordinate for radial layout when polarViewBox is available', () => {
    const result = combineCoordinateForDefaultIndex(
      400,
      260,
      'radial',
      offset,
      [radialTick, radialTick2],
      '0',
      [],
      polarViewBox,
    );

    expect(result).toEqual({
      angle: 90,
      cx: 200,
      cy: 130,
      innerRadius: 10,
      outerRadius: 100,
      startAngle: 0,
      endAngle: 180,
      radius: 55,
      clockWise: false,
      x: 200,
      y: 30,
    });
  });

  it('falls back to Cartesian coordinate for radial layout when polarViewBox is missing', () => {
    const result = combineCoordinateForDefaultIndex(
      400,
      260,
      'radial',
      offset,
      [radialTick, radialTick2],
      '0',
      [],
      undefined,
    );

    expect(result).toEqual({ x: 210, y: 55 });
  });

  it('returns Cartesian coordinate for vertical layout', () => {
    const result = combineCoordinateForDefaultIndex(
      400,
      260,
      'vertical',
      offset,
      [radialTick, radialTick2],
      '0',
      [],
      undefined,
    );

    expect(result).toEqual({ x: 210, y: 55 });
  });

  it('matches tick by tick.index when earlier rows are omitted from tooltipTicks', () => {
    const sparseTicks: ReadonlyArray<TickItem> = [
      { coordinate: 10, index: 0, value: 0 },
      { coordinate: 110, index: 1, value: 1 },
      { coordinate: 310, index: 3, value: 3 },
      { coordinate: 410, index: 4, value: 4 },
    ];

    expect(combineCoordinateForDefaultIndex(400, 260, 'horizontal', offset, sparseTicks, '3', [], undefined)).toEqual({
      x: 310,
      y: 135,
    });
    expect(combineCoordinateForDefaultIndex(400, 260, 'horizontal', offset, sparseTicks, '4', [], undefined)).toEqual({
      x: 410,
      y: 135,
    });
    expect(
      combineCoordinateForDefaultIndex(400, 260, 'horizontal', offset, sparseTicks, '2', [], undefined),
    ).toBeUndefined();
  });
});
