import { appendOffsetOfLegend, getSpaceForLegends } from '../../../src/util/ChartUtils';
import { OffsetHorizontal, OffsetVertical, Size } from '../../../src/util/types';
import { LegendSettings } from '../../../src/state/legendSlice';

const emptyOffset: OffsetVertical & OffsetHorizontal = {
  top: 1,
  right: 2,
  bottom: 9,
  left: 5,
};

describe('appendOffsetOfLegend', () => {
  it('should add extra space for a vertical legend', () => {
    const settings: LegendSettings = {
      verticalAlign: 'bottom',
      layout: 'vertical',
      align: 'left',
    };
    const size: Size = {
      width: 100,
      height: 200,
    };
    const result = appendOffsetOfLegend(emptyOffset, settings, size);
    expect(result).toEqual({
      ...emptyOffset,
      left: 105,
    });
  });

  it('should add extra space for a horizontal legend, middle aligned', () => {
    const settings: LegendSettings = {
      layout: 'horizontal',
      verticalAlign: 'middle',
      align: 'left',
    };
    const size: Size = {
      width: 100,
      height: 200,
    };
    const result = appendOffsetOfLegend(emptyOffset, settings, size);
    expect(result).toEqual({
      ...emptyOffset,
      left: 105,
    });
  });

  it('should not modify the original offset that was passed as an argument', () => {
    const clone: OffsetVertical & OffsetHorizontal = { ...emptyOffset };
    const settings: LegendSettings = {
      layout: 'horizontal',
      verticalAlign: 'middle',
      align: 'left',
    };
    const size: Size = {
      width: 100,
      height: 200,
    };
    appendOffsetOfLegend(emptyOffset, settings, size);

    expect(emptyOffset).toEqual(clone);
  });

  it('should add extra space for a horizontal legend', () => {
    const settings: LegendSettings = {
      align: 'left',
      layout: 'horizontal',
      verticalAlign: 'bottom',
    };
    const size: Size = {
      width: 100,
      height: 200,
    };
    const result = appendOffsetOfLegend(emptyOffset, settings, size);
    expect(result).toEqual({ ...emptyOffset, bottom: 209 });
  });

  it('should add extra space for a vertical legend, center aligned', () => {
    const settings: LegendSettings = {
      align: 'center',
      layout: 'vertical',
      verticalAlign: 'bottom',
    };
    const size: Size = {
      width: 100,
      height: 200,
    };
    const result = appendOffsetOfLegend(emptyOffset, settings, size);
    expect(result).toEqual({ ...emptyOffset, bottom: 209 });
  });

  it('should do nothing for vertical legend with align: center', () => {
    const settings: LegendSettings = {
      align: 'center',
      layout: 'vertical',
      verticalAlign: 'middle',
    };
    const size: Size = {
      width: 100,
      height: 200,
    };
    const result = appendOffsetOfLegend(emptyOffset, settings, size);
    expect(result).toEqual(emptyOffset);
  });

  it('should add space for horizontal legend with verticalAlign: middle and align:left', () => {
    const settings: LegendSettings = {
      align: 'left',
      layout: 'horizontal',
      verticalAlign: 'middle',
    };
    const size: Size = {
      width: 100,
      height: 200,
    };

    const result = appendOffsetOfLegend(emptyOffset, settings, size);
    expect(result).toEqual({ ...emptyOffset, left: 105 });
  });

  it('should reserve chart space for an outside position-based legend', () => {
    const settings: LegendSettings = {
      align: 'center',
      layout: 'horizontal',
      verticalAlign: 'bottom',
      position: 'bottom',
      offset: 30,
    };
    const size: Size = {
      width: 100,
      height: 200,
    };

    expect(appendOffsetOfLegend(emptyOffset, settings, size)).toEqual({ ...emptyOffset, bottom: 239 });
  });
});

describe('getSpaceForLegends', () => {
  const noSpace: OffsetVertical & OffsetHorizontal = { top: 0, right: 0, bottom: 0, left: 0 };
  const top: LegendSettings = { layout: 'horizontal', align: 'center', verticalAlign: 'top' };
  const bottom: LegendSettings = { layout: 'horizontal', align: 'center', verticalAlign: 'bottom' };
  const right: LegendSettings = { layout: 'vertical', align: 'right', verticalAlign: 'middle' };

  it('should not need any space when there are no legends', () => {
    expect(getSpaceForLegends([])).toEqual(noSpace);
  });

  it('should add space on every side that has a legend', () => {
    const result = getSpaceForLegends([
      { settings: top, size: { width: 100, height: 20 } },
      { settings: bottom, size: { width: 100, height: 30 } },
      { settings: right, size: { width: 40, height: 50 } },
    ]);
    expect(result).toEqual({ top: 20, right: 40, bottom: 30, left: 0 });
  });

  it('should add space for the largest legend if several are on the same side, in any order', () => {
    const small = { settings: bottom, size: { width: 100, height: 10 } };
    const large = { settings: bottom, size: { width: 100, height: 30 } };
    expect(getSpaceForLegends([small, large])).toEqual({ ...noSpace, bottom: 30 });
    expect(getSpaceForLegends([large, small])).toEqual({ ...noSpace, bottom: 30 });
  });

  it('should keep a negative legend offset', () => {
    const legend = { settings: { ...top, position: 'top' as const, offset: -15 }, size: { width: 100, height: 10 } };
    expect(getSpaceForLegends([legend])).toEqual({ ...noSpace, top: -5 });
  });

  it('should count a legend that needs exactly zero space, when another one on the same side needs less', () => {
    const size: Size = { width: 100, height: 10 };
    const zero = { settings: { ...top, position: 'top' as const, offset: -10 }, size };
    const negative = { settings: { ...top, position: 'top' as const, offset: -15 }, size };
    expect(getSpaceForLegends([zero, negative])).toEqual(noSpace);
    expect(getSpaceForLegends([negative, zero])).toEqual(noSpace);
  });

  it('should not need any space for legends inside of the plot area', () => {
    const inside = {
      settings: { ...top, position: 'insideTop' as const, offset: 5 },
      size: { width: 100, height: 10 },
    };
    const middle: LegendSettings = { layout: 'horizontal', align: 'center', verticalAlign: 'middle' };
    expect(getSpaceForLegends([inside, { settings: middle, size: { width: 100, height: 10 } }])).toEqual(noSpace);
  });
});
