import { describe, expect, it } from 'vitest';
import {
  combinePlaceTooltipIndex,
  isTooltipCoordinateInPlotArea,
} from '../../../../src/state/selectors/combiners/combinePlaceTooltipIndex';
import { ChartOffsetInternal, TickItem } from '../../../../src/util/types';
import { TooltipPayloadConfiguration } from '../../../../src/state/tooltipSlice';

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
  it.each(['horizontal', 'vertical'] as const)('checks both axes of an own position in a %s layout', layout => {
    expect(isTooltipCoordinateInPlotArea({ x: 50, y: 10 }, layout, offset, true)).toBe(true);
    expect(isTooltipCoordinateInPlotArea({ x: 250, y: 110 }, layout, offset, true)).toBe(true);
    expect(isTooltipCoordinateInPlotArea({ x: 49, y: 60 }, layout, offset, true)).toBe(false);
    expect(isTooltipCoordinateInPlotArea({ x: 251, y: 60 }, layout, offset, true)).toBe(false);
    expect(isTooltipCoordinateInPlotArea({ x: 150, y: 9 }, layout, offset, true)).toBe(false);
    expect(isTooltipCoordinateInPlotArea({ x: 150, y: 111 }, layout, offset, true)).toBe(false);
  });

  it('checks only the tooltip axis without an own position', () => {
    expect(isTooltipCoordinateInPlotArea({ x: 150, y: 500 }, 'horizontal', offset, false)).toBe(true);
    expect(isTooltipCoordinateInPlotArea({ x: 49, y: 60 }, 'horizontal', offset, false)).toBe(false);
    expect(isTooltipCoordinateInPlotArea({ x: 500, y: 60 }, 'vertical', offset, false)).toBe(true);
    expect(isTooltipCoordinateInPlotArea({ x: 150, y: 111 }, 'vertical', offset, false)).toBe(false);
  });

  it('treats a missing coordinate and polar layouts as inside', () => {
    expect(isTooltipCoordinateInPlotArea(undefined, 'horizontal', offset, true)).toBe(true);
    expect(isTooltipCoordinateInPlotArea({ x: -100, y: -100 }, 'centric', offset, true)).toBe(true);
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

  it('checks both axes for an item that places its own points', () => {
    const scatterLike: ReadonlyArray<TooltipPayloadConfiguration> = [
      {
        dataDefinedOnItem: [],
        getPosition: () => ({ x: 100, y: 500 }),
        settings: { dataKey: 'y', nameKey: undefined, name: 'y', graphicalItemId: 'scatter' },
      },
    ];
    const place = combinePlaceTooltipIndex(300, 120, 'horizontal', offset, ticks, scatterLike, undefined, true);

    expect(place('1')).toEqual({ inView: false, coordinate: { x: 100, y: 500 } });
  });

  it("keeps a pointer's position across the tooltip axis", () => {
    const place = combinePlaceTooltipIndex(300, 120, 'horizontal', offset, ticks, [], undefined, true);

    expect(place('1', { x: 7, y: 30 })).toEqual({ inView: true, coordinate: { x: 100, y: 30 } });
  });

  it("keeps a pointer's position across a vertical tooltip axis", () => {
    const verticalTicks: ReadonlyArray<TickItem> = [{ coordinate: 50, value: 'A', index: 0, offset: 0 }];
    const place = combinePlaceTooltipIndex(300, 120, 'vertical', offset, verticalTicks, [], undefined, true);

    expect(place('0', { x: 70, y: 7 })).toEqual({ inView: true, coordinate: { x: 70, y: 50 } });
  });

  it('keeps the own position of a point over a pointer', () => {
    const scatterLike: ReadonlyArray<TooltipPayloadConfiguration> = [
      {
        dataDefinedOnItem: [],
        getPosition: () => ({ x: 100, y: 40 }),
        settings: { dataKey: 'y', nameKey: undefined, name: 'y', graphicalItemId: 'scatter' },
      },
    ];
    const place = combinePlaceTooltipIndex(300, 120, 'horizontal', offset, ticks, scatterLike, undefined, true);

    expect(place('1', { x: 7, y: 30 })).toEqual({ inView: true, coordinate: { x: 100, y: 40 } });
  });

  it('places nothing it cannot place, with or without a pointer', () => {
    const place = combinePlaceTooltipIndex(300, 120, 'horizontal', offset, ticks, [], undefined, true);

    expect(place('9', { x: 7, y: 30 })).toEqual({ inView: true, coordinate: undefined });
  });
});
