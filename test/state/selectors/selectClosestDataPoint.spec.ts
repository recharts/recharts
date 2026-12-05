import { describe, expect, it } from 'vitest';
import { combineClosestDataPoint } from '../../../src/state/selectors/selectClosestDataPoint';
import { TooltipEntrySettings, TooltipPayloadConfiguration } from '../../../src/state/tooltipSlice';
import type { ChartOffsetInternal, Coordinate } from '../../../src/util/types';

const offset: ChartOffsetInternal = {
  top: 0,
  left: 0,
  width: 200,
  height: 200,
  bottom: 0,
  right: 0,
  brushBottom: 0,
};

function configuration(
  graphicalItemId: string,
  dataPointPositions: ReadonlyArray<Coordinate | undefined> | undefined,
  settings: Partial<TooltipEntrySettings> = {},
): TooltipPayloadConfiguration {
  return {
    dataDefinedOnItem: undefined,
    getPosition: () => undefined,
    dataPointPositions,
    settings: { dataKey: `${graphicalItemId}-key`, nameKey: undefined, graphicalItemId, ...settings },
  };
}

describe('combineClosestDataPoint', () => {
  it('returns the closest point across all graphical items', () => {
    const closestPosition = { x: 105, y: 52 };
    const result = combineClosestDataPoint(
      [
        configuration('a', [
          { x: 10, y: 10 },
          { x: 100, y: 40 },
        ]),
        configuration('b', [{ x: 50, y: 50 }, closestPosition]),
      ],
      { relativeX: 100, relativeY: 50 },
      24,
      'horizontal',
      offset,
    );

    expect(result).toEqual({
      activeIndex: '1',
      activeDataKey: 'b-key',
      activeCoordinate: closestPosition,
      activeGraphicalItemId: 'b',
    });
    expect(result?.activeCoordinate).toBe(closestPosition);
  });

  it('returns undefined when no point is within the activation radius', () => {
    const configurations = [configuration('a', [{ x: 100, y: 100 }])];

    expect(combineClosestDataPoint(configurations, { relativeX: 125, relativeY: 100 }, 24, 'horizontal', offset)).toBe(
      undefined,
    );
    expect(
      combineClosestDataPoint(configurations, { relativeX: 124, relativeY: 100 }, 24, 'horizontal', offset)
        ?.activeIndex,
    ).toBe('0');
  });

  it('prefers the point drawn later when two points are equally close', () => {
    const result = combineClosestDataPoint(
      [configuration('a', [{ x: 90, y: 100 }]), configuration('b', [{ x: 110, y: 100 }])],
      { relativeX: 100, relativeY: 100 },
      24,
      'horizontal',
      offset,
    );

    expect(result?.activeGraphicalItemId).toBe('b');
  });

  it('skips points that are not drawn, items without positions, hidden items and items hidden from the tooltip', () => {
    const result = combineClosestDataPoint(
      [
        configuration('no-positions', undefined),
        configuration('hidden', [{ x: 100, y: 100 }], { hide: true }),
        configuration('no-tooltip', [{ x: 100, y: 100 }], { type: 'none' }),
        configuration('visible', [undefined, { x: 110, y: 100 }]),
      ],
      { relativeX: 100, relativeY: 100 },
      24,
      'horizontal',
      offset,
    );

    expect(result).toEqual({
      activeIndex: '1',
      activeDataKey: 'visible-key',
      activeCoordinate: { x: 110, y: 100 },
      activeGraphicalItemId: 'visible',
    });
  });

  it('skips points outside the plot area', () => {
    const result = combineClosestDataPoint(
      [
        configuration('a', [
          { x: 205, y: 100 },
          { x: 180, y: 100 },
        ]),
      ],
      { relativeX: 200, relativeY: 100 },
      24,
      'horizontal',
      offset,
    );

    expect(result?.activeIndex).toBe('1');
  });
});
