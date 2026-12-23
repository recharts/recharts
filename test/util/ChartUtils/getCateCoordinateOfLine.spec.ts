import { describe, it, expect } from 'vitest';
import { getCateCoordinateOfLine } from '../../../src/util/ChartUtils';
import { RechartsScale } from '../../../src/util/scale/RechartsScale';

// @ts-expect-error incomplete mock data
const mockScale: RechartsScale = { map: (v: number) => v * 2 };

describe('getCateCoordinateOfLine', () => {
  describe('numerical axis', () => {
    it('should return null when passed empty params', () => {
      // @ts-expect-error incomplete mock data
      const actual = getCateCoordinateOfLine({
        axis: { scale: mockScale },
      });
      expect(actual).toBeNull();
    });

    it('should return scaled value', () => {
      // @ts-expect-error incomplete mock data
      const actual = getCateCoordinateOfLine({
        axis: { scale: mockScale },
        entry: { x: 1 },
        dataKey: 'x',
      });
      expect(actual).toBe(2);
    });

    it('should use axis.dataKey if the root dataKey is undefined', () => {
      // @ts-expect-error incomplete mock data
      const actual = getCateCoordinateOfLine({
        axis: { scale: mockScale, dataKey: 'x' },
        entry: { x: 1 },
      });
      expect(actual).toBe(2);
    });

    it('should use root dataKey if two dataKeys are defined', () => {
      // @ts-expect-error incomplete mock data
      const actual = getCateCoordinateOfLine({
        axis: { scale: mockScale, dataKey: 'x' },
        entry: { x: 1, y: 3 },
        dataKey: 'y',
      });
      expect(actual).toBe(6);
    });
  });

  describe('category axis', () => {
    it('should return null if there are no ticks', () => {
      // @ts-expect-error incomplete mock data
      const actual = getCateCoordinateOfLine({
        axis: { type: 'category', scale: mockScale },
        ticks: [],
      });
      expect(actual).toBeNull();
    });

    it('should return first tick coordinate with half of bandSize added, if axis.dataKey is undefined', () => {
      // @ts-expect-error incomplete mock data
      const actual = getCateCoordinateOfLine({
        axis: { type: 'category', scale: mockScale },
        bandSize: 2,
        index: 0,
        ticks: [{ coordinate: 8, index: 0, value: 'foo' }],
      });
      expect(actual).toBe(9);
    });

    it('should follow axis.dataKey -> ticks.value -> tick.coordinate and return that', () => {
      // @ts-expect-error incomplete mock data
      const actual = getCateCoordinateOfLine({
        axis: { type: 'category', dataKey: 'foo', scale: mockScale },
        bandSize: 4,
        entry: { foo: 'bar' },
        ticks: [
          { coordinate: 8, index: 0, value: 'foo' },
          { coordinate: 16, index: 1, value: 'bar' },
        ],
      });
      expect(actual).toBe(18);
    });

    const categoryAxis = {
      type: 'category',
      dataKey: 'name',
      allowDuplicatedCategory: true,
      scale: mockScale,
    } as const;

    describe('when an earlier entry has no category', () => {
      const ticks = [
        { coordinate: 8, index: 0, value: 'A' },
        { coordinate: 16, index: 1, value: 'C' },
      ];

      it('should return the tick of the entry category, not the tick at the entry index', () => {
        const actual = getCateCoordinateOfLine({
          axis: categoryAxis,
          bandSize: 4,
          entry: { name: 'C' },
          index: 2,
          ticks,
        });
        expect(actual).toBe(18);
      });

      it('should return null for the entry without a category', () => {
        const entryWithoutCategory: { name?: string; value: number } = { value: 20 };
        const actual = getCateCoordinateOfLine({
          axis: categoryAxis,
          bandSize: 4,
          entry: entryWithoutCategory,
          index: 1,
          ticks,
        });
        expect(actual).toBeNull();
      });
    });

    it('should return the tick at the entry index when categories repeat', () => {
      const actual = getCateCoordinateOfLine({
        axis: categoryAxis,
        bandSize: 4,
        entry: { name: 'A' },
        index: 1,
        ticks: [
          { coordinate: 8, index: 0, value: 'A' },
          { coordinate: 16, index: 1, value: 'A' },
        ],
      });
      expect(actual).toBe(18);
    });

    it('should match distinct Date instances by timestamp and prefer the first matching tick', () => {
      const t1 = Date.UTC(2026, 0, 1);
      const t2 = Date.UTC(2026, 0, 2);
      const ticks = [
        { coordinate: 10, index: 0, value: new Date(t1) },
        { coordinate: 20, index: 1, value: new Date(t2) },
        { coordinate: 30, index: 2, value: new Date(t2) },
      ];
      const actual = getCateCoordinateOfLine({
        axis: categoryAxis,
        bandSize: 4,
        entry: { name: new Date(t2) },
        index: 0,
        ticks,
      });
      expect(actual).toBe(22);
    });

    it('should not match NaN categories or distinct invalid Date instances', () => {
      const invalidDateTick = new Date('invalid');
      const ticks = [
        { coordinate: 10, index: 0, value: Number.NaN },
        { coordinate: 20, index: 1, value: invalidDateTick },
      ];
      expect(
        getCateCoordinateOfLine({
          axis: categoryAxis,
          bandSize: 4,
          entry: { name: Number.NaN },
          index: 0,
          ticks,
        }),
      ).toBeNull();
      expect(
        getCateCoordinateOfLine({
          axis: categoryAxis,
          bandSize: 4,
          entry: { name: new Date('invalid') },
          index: 0,
          ticks,
        }),
      ).toBeNull();
      // Exact reference match for invalid Date still matches via === / Map identity.
      expect(
        getCateCoordinateOfLine({
          axis: categoryAxis,
          bandSize: 4,
          entry: { name: invalidDateTick },
          index: 0,
          ticks,
        }),
      ).toBe(22);
    });

    it('should preserve first-match semantics when falling back across duplicate ticks', () => {
      const ticks = [
        { coordinate: 10, index: 0, value: 'A' },
        { coordinate: 20, index: 1, value: 'B' },
        { coordinate: 30, index: 2, value: 'B' },
      ];
      const actual = getCateCoordinateOfLine({
        axis: categoryAxis,
        bandSize: 4,
        entry: { name: 'B' },
        index: 0,
        ticks,
      });
      expect(actual).toBe(22);
    });
  });
});
