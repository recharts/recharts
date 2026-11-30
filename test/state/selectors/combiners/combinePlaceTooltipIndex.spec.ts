import { describe, expect, it } from 'vitest';
import {
  combinePlaceTooltipIndex,
  isTooltipCoordinateInPlotArea,
} from '../../../../src/state/selectors/combiners/combinePlaceTooltipIndex';
import { ChartOffsetInternal, TickItem } from '../../../../src/util/types';

const offset: ChartOffsetInternal = {
  top: 10,
  bottom: 10,
  left: 50,
  right: 10,
  width: 200,
  height: 100,
  brushBottom: 0,
};

describe('isTooltipCoordinateInPlotArea', () => {
  it.each(['horizontal', 'vertical'] as const)('checks both axes in a %s layout', layout => {
    expect(isTooltipCoordinateInPlotArea({ x: 50, y: 10 }, layout, offset)).toBe(true);
    expect(isTooltipCoordinateInPlotArea({ x: 250, y: 110 }, layout, offset)).toBe(true);
    expect(isTooltipCoordinateInPlotArea({ x: 49, y: 60 }, layout, offset)).toBe(false);
    expect(isTooltipCoordinateInPlotArea({ x: 251, y: 60 }, layout, offset)).toBe(false);
    expect(isTooltipCoordinateInPlotArea({ x: 150, y: 9 }, layout, offset)).toBe(false);
    expect(isTooltipCoordinateInPlotArea({ x: 150, y: 111 }, layout, offset)).toBe(false);
  });

  it('treats a missing coordinate and polar layouts as inside', () => {
    expect(isTooltipCoordinateInPlotArea(undefined, 'horizontal', offset)).toBe(true);
    expect(isTooltipCoordinateInPlotArea({ x: -100, y: -100 }, 'centric', offset)).toBe(true);
  });
});

describe('combinePlaceTooltipIndex', () => {
  const ticks: ReadonlyArray<TickItem> = [
    { coordinate: 0, value: 'A', index: 0, offset: 0 },
    { coordinate: 100, value: 'B', index: 1, offset: 0 },
  ];

  it('places nothing while the chart is not zoomed, with one shared function', () => {
    const place = combinePlaceTooltipIndex(300, 120, 'horizontal', offset, ticks, [], undefined, false);

    expect(place('0')).toBeUndefined();
    expect(combinePlaceTooltipIndex(300, 120, 'horizontal', offset, ticks, [], undefined, false)).toBe(place);
  });

  it('places each index from the zoomed ticks while zoomed', () => {
    const place = combinePlaceTooltipIndex(300, 120, 'horizontal', offset, ticks, [], undefined, true);

    expect(place('0')).toEqual({ inView: false, coordinate: { x: 0, y: 65 } });
    expect(place('1')).toEqual({ inView: true, coordinate: { x: 100, y: 65 } });
  });
});
