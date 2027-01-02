import { describe, expect, it } from 'vitest';
import { combineAllBarPositions } from '../../../../src/state/selectors/combiners/combineAllBarPositions';
import { SizeList } from '../../../../src/state/selectors/barSelectors';

/**
 * Regression coverage for the rounding fix in `getBarPositions`
 * (combineAllBarPositions.ts) that resolves issue #6115:
 * Bar and Scatter X coordinates were misaligned because bar positions
 * were computed via bitwise truncation (`>> 0`) while Scatter centres
 * were computed in floating point. Replacing `>> 0` with `Math.round()`
 * minimises the residual sub-pixel error.
 */
describe('combineAllBarPositions', () => {
  /**
   * The else-branch (no explicit barSize set by user) used to do
   *   `if (originalSize > 1) originalSize >>= 0;`
   * which truncates fractional bar widths. After the fix this is
   * `originalSize = Math.round(originalSize)`.
   *
   * For the issue's repro: bandSize=91, barCategoryGap='10%', single bar.
   *   - barCategoryGap => offset = 9.1
   *   - originalSize = (91 - 18.2) / 1 = 72.8  -> Math.round -> 73
   *   - bar centre = offset + originalSize/2 = 9.1 + 36.5 = 45.6
   *   - Scatter centre = bandSize / 2 = 45.5
   *   - alignment error: 0.1px (was 0.4px with truncation)
   */
  it('rounds fractional originalSize instead of truncating (issue #6115)', () => {
    const sizeList: SizeList = [{ stackId: undefined, dataKeys: ['uv'], barSize: undefined }];
    const positions = combineAllBarPositions(sizeList, undefined, 0, '10%', 91, 91, undefined);
    expect(positions).toBeDefined();
    expect(positions).toHaveLength(1);
    // Math.round(72.8) === 73, NOT 72 (which is what `>> 0` produced).
    expect(positions![0].position.size).toBe(73);
  });

  it('rounds the centring offset of user-specified barSizes instead of truncating', () => {
    // if-branch: barSize set by user.
    // bandSize=91, two bars with barSize=20 each, no gap.
    // sum = 40, (bandSize - sum) / 2 = 25.5  -> Math.round -> 26 (was 25 via `>> 0`)
    const sizeList: SizeList = [
      { stackId: undefined, dataKeys: ['a'], barSize: 20 },
      { stackId: undefined, dataKeys: ['b'], barSize: 20 },
    ];
    const positions = combineAllBarPositions(sizeList, undefined, 0, 0, 91, 91, undefined);
    expect(positions).toBeDefined();
    expect(positions).toHaveLength(2);
    expect(positions![0].position.offset).toBe(26);
  });

  it('does not round originalSize when it is <= 1 (preserves sub-pixel bars)', () => {
    // The conditional `if (originalSize > 1) ...` only rounds when there is
    // room to round to. Tiny computed sizes stay fractional.
    const sizeList: SizeList = Array.from({ length: 20 }, (_, i) => ({
      stackId: undefined,
      dataKeys: [`d${i}`],
      barSize: undefined,
    }));
    const positions = combineAllBarPositions(sizeList, undefined, 0, 0, 10, 10, undefined);
    expect(positions).toBeDefined();
    // 10px / 20 bars = 0.5 each -> stays fractional.
    expect(positions![0].position.size).toBeCloseTo(0.5, 5);
  });

  it('returns undefined for an empty size list', () => {
    expect(combineAllBarPositions([], undefined, 0, 0, 100, 100, undefined)).toBeUndefined();
  });

  /**
   * Issue #2774: when `maxBarSize` clamps the computed width, each bar used to keep
   * the stride of the *unclamped* layout and was centred inside its own original
   * slot, so the visible gap grew to `barGap + (originalSize - size)`.
   *
   * bandSize=400, barCategoryGap='10%' => offset = 40, barGap = 1, two bars:
   *   - originalSize = Math.round((400 - 80 - 1) / 2) = 160
   *   - size = min(160, maxBarSize=80) = 80
   * The clamped pair is now centred as a group, so the bars sit `barGap` apart.
   */
  it('keeps the requested barGap when maxBarSize clamps the bar width (issue #2774)', () => {
    const sizeList: SizeList = [
      { stackId: undefined, dataKeys: ['uv'], barSize: undefined },
      { stackId: undefined, dataKeys: ['pv'], barSize: undefined },
    ];
    const positions = combineAllBarPositions(sizeList, 80, 1, '10%', 400, 400, undefined);
    expect(positions).toBeDefined();
    // Was [{ offset: 80, size: 80 }, { offset: 241, size: 80 }] - an 81px gap for barGap={1}.
    expect(positions!.map(p => p.position)).toEqual([
      { offset: 120, size: 80 },
      { offset: 201, size: 80 },
    ]);
  });

  it('leaves positions untouched when maxBarSize is larger than the computed size', () => {
    // size === originalSize, so the group-centring term is 0 and the layout is
    // byte-identical to the pre-#2774 behaviour.
    const sizeList: SizeList = [
      { stackId: undefined, dataKeys: ['uv'], barSize: undefined },
      { stackId: undefined, dataKeys: ['pv'], barSize: undefined },
    ];
    const clamped = combineAllBarPositions(sizeList, 1000, 1, '10%', 400, 400, undefined);
    const unclamped = combineAllBarPositions(sizeList, undefined, 1, '10%', 400, 400, undefined);
    expect(clamped!.map(p => p.position)).toEqual(unclamped!.map(p => p.position));
    expect(clamped!.map(p => p.position)).toEqual([
      { offset: 40, size: 160 },
      { offset: 201, size: 160 },
    ]);
  });

  describe('when only some bars have barSize', () => {
    const sized = { stackId: undefined, dataKeys: ['uv'], barSize: 20 };
    const unsized = { stackId: undefined, dataKeys: ['pv'], barSize: undefined };
    const getPositions = (sizeList: SizeList, maxBarSize?: number) =>
      combineAllBarPositions(sizeList, maxBarSize, 4, '10%', 100, 100, undefined)?.map(p => p.position);

    it('should give the remaining space to the bar without barSize, regardless of order', () => {
      expect(getPositions([sized, unsized])).toEqual([
        { offset: 10, size: 20 },
        { offset: 34, size: 56 },
      ]);
      expect(getPositions([unsized, sized])).toEqual([
        { offset: 10, size: 56 },
        { offset: 70, size: 20 },
      ]);
    });

    it('should apply maxBarSize to the bar without barSize', () => {
      expect(getPositions([sized, unsized], 30)).toEqual([
        { offset: 23, size: 20 },
        { offset: 47, size: 30 },
      ]);
    });

    it('should return the same positions for every bar when only one has maxBarSize', () => {
      const sizeList: SizeList = [{ ...sized, maxBarSize: 30 }, unsized];
      const forEachBar = [30, undefined].map(childMaxBarSize =>
        combineAllBarPositions(sizeList, undefined, 4, '10%', 100, 100, childMaxBarSize)?.map(p => p.position),
      );
      const expected = [
        { offset: 10, size: 20 },
        { offset: 34, size: 56 },
      ];
      expect(forEachBar).toEqual([expected, expected]);
    });

    it('should prefer the maxBarSize of the bar over the one of the chart', () => {
      expect(getPositions([sized, { ...unsized, maxBarSize: 40 }], 30)).toEqual([
        { offset: 18, size: 20 },
        { offset: 42, size: 40 },
      ]);
    });

    it('should size a bar with an infinite barSize like a bar without barSize', () => {
      expect(getPositions([sized, { ...unsized, barSize: Infinity }])).toEqual(getPositions([sized, unsized]));
    });

    it('should keep all bars visible when barSize leaves no free space', () => {
      expect(getPositions([{ ...sized, barSize: 100 }, unsized])).toEqual([
        { offset: 5, size: 45 },
        { offset: 50, size: 45 },
      ]);
    });
  });
});
