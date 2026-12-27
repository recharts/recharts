import { describe, expect, it } from 'vitest';
import { CartesianPosition } from '../../src/cartesian/getCartesianPosition';
import { BrushAxis, DEFAULT_BRUSH_THICKNESS, getBrushDefaultSize } from '../../src/cartesian/getBrushDefaultSize';
import { Size } from '../../src/util/types';

describe('getBrushDefaultSize', () => {
  const plotSize: Size = { width: 400, height: 200 };
  const chartSize: Size = { width: 600, height: 320 };
  const offset = 15;

  const tableCases: ReadonlyArray<{
    label: string;
    axis: BrushAxis;
    position: CartesianPosition | undefined;
    expected: Size;
  }> = [
    // axis="x"
    { label: 'not set (x)', axis: 'x', position: undefined, expected: { width: 400, height: DEFAULT_BRUSH_THICKNESS } },
    { label: 'top (x)', axis: 'x', position: 'top', expected: { width: 400, height: DEFAULT_BRUSH_THICKNESS } },
    { label: 'bottom (x)', axis: 'x', position: 'bottom', expected: { width: 400, height: DEFAULT_BRUSH_THICKNESS } },
    { label: 'left (x)', axis: 'x', position: 'left', expected: { width: 150, height: DEFAULT_BRUSH_THICKNESS } },
    { label: 'right (x)', axis: 'x', position: 'right', expected: { width: 150, height: DEFAULT_BRUSH_THICKNESS } },
    {
      label: 'insideTop (x)',
      axis: 'x',
      position: 'insideTop',
      expected: { width: 370, height: DEFAULT_BRUSH_THICKNESS },
    },
    {
      label: 'insideBottom (x)',
      axis: 'x',
      position: 'insideBottom',
      expected: { width: 370, height: DEFAULT_BRUSH_THICKNESS },
    },
    {
      label: 'insideLeft (x)',
      axis: 'x',
      position: 'insideLeft',
      expected: { width: 200, height: DEFAULT_BRUSH_THICKNESS },
    },
    {
      label: 'insideRight (x)',
      axis: 'x',
      position: 'insideRight',
      expected: { width: 200, height: DEFAULT_BRUSH_THICKNESS },
    },
    { label: 'center (x)', axis: 'x', position: 'center', expected: { width: 400, height: DEFAULT_BRUSH_THICKNESS } },
    {
      label: 'insideTopLeft (x)',
      axis: 'x',
      position: 'insideTopLeft',
      expected: { width: 200, height: DEFAULT_BRUSH_THICKNESS },
    },
    {
      label: 'insideTopRight (x)',
      axis: 'x',
      position: 'insideTopRight',
      expected: { width: 200, height: DEFAULT_BRUSH_THICKNESS },
    },
    {
      label: 'insideBottomLeft (x)',
      axis: 'x',
      position: 'insideBottomLeft',
      expected: { width: 200, height: DEFAULT_BRUSH_THICKNESS },
    },
    {
      label: 'insideBottomRight (x)',
      axis: 'x',
      position: 'insideBottomRight',
      expected: { width: 200, height: DEFAULT_BRUSH_THICKNESS },
    },
    {
      label: '{ x, y } numeric (x)',
      axis: 'x',
      position: { x: 10, y: 20 },
      expected: { width: 200, height: DEFAULT_BRUSH_THICKNESS },
    },
    {
      label: '{ x, y } percent (x)',
      axis: 'x',
      position: { x: '10%', y: '20%' },
      expected: { width: 200, height: DEFAULT_BRUSH_THICKNESS },
    },

    // axis="y"
    { label: 'not set (y)', axis: 'y', position: undefined, expected: { width: DEFAULT_BRUSH_THICKNESS, height: 200 } },
    { label: 'top (y)', axis: 'y', position: 'top', expected: { width: DEFAULT_BRUSH_THICKNESS, height: 80 } },
    { label: 'bottom (y)', axis: 'y', position: 'bottom', expected: { width: DEFAULT_BRUSH_THICKNESS, height: 80 } },
    { label: 'left (y)', axis: 'y', position: 'left', expected: { width: DEFAULT_BRUSH_THICKNESS, height: 200 } },
    { label: 'right (y)', axis: 'y', position: 'right', expected: { width: DEFAULT_BRUSH_THICKNESS, height: 200 } },
    {
      label: 'insideTop (y)',
      axis: 'y',
      position: 'insideTop',
      expected: { width: DEFAULT_BRUSH_THICKNESS, height: 100 },
    },
    {
      label: 'insideBottom (y)',
      axis: 'y',
      position: 'insideBottom',
      expected: { width: DEFAULT_BRUSH_THICKNESS, height: 100 },
    },
    {
      label: 'insideLeft (y)',
      axis: 'y',
      position: 'insideLeft',
      expected: { width: DEFAULT_BRUSH_THICKNESS, height: 170 },
    },
    {
      label: 'insideRight (y)',
      axis: 'y',
      position: 'insideRight',
      expected: { width: DEFAULT_BRUSH_THICKNESS, height: 170 },
    },
    { label: 'center (y)', axis: 'y', position: 'center', expected: { width: DEFAULT_BRUSH_THICKNESS, height: 200 } },
    {
      label: 'insideTopLeft (y)',
      axis: 'y',
      position: 'insideTopLeft',
      expected: { width: DEFAULT_BRUSH_THICKNESS, height: 100 },
    },
    {
      label: 'insideTopRight (y)',
      axis: 'y',
      position: 'insideTopRight',
      expected: { width: DEFAULT_BRUSH_THICKNESS, height: 100 },
    },
    {
      label: 'insideBottomLeft (y)',
      axis: 'y',
      position: 'insideBottomLeft',
      expected: { width: DEFAULT_BRUSH_THICKNESS, height: 100 },
    },
    {
      label: 'insideBottomRight (y)',
      axis: 'y',
      position: 'insideBottomRight',
      expected: { width: DEFAULT_BRUSH_THICKNESS, height: 100 },
    },
    {
      label: '{ x, y } numeric (y)',
      axis: 'y',
      position: { x: 10, y: 20 },
      expected: { width: DEFAULT_BRUSH_THICKNESS, height: 100 },
    },
    {
      label: '{ x, y } percent (y)',
      axis: 'y',
      position: { x: '10%', y: '20%' },
      expected: { width: DEFAULT_BRUSH_THICKNESS, height: 100 },
    },
  ];

  it.each(tableCases)('computes default size for $label', ({ axis, position, expected }) => {
    expect(
      getBrushDefaultSize({
        axis,
        position,
        offset,
        plotSize,
        chartSize,
      }),
    ).toEqual(expected);
  });

  it('defaults axis to "x" and offset to 0 when omitted', () => {
    expect(getBrushDefaultSize({ plotSize, chartSize })).toEqual({
      width: 400,
      height: DEFAULT_BRUSH_THICKNESS,
    });
    expect(getBrushDefaultSize({ position: 'insideTop', plotSize, chartSize })).toEqual({
      width: 400,
      height: DEFAULT_BRUSH_THICKNESS,
    });
    expect(getBrushDefaultSize({ axis: 'y', position: 'insideLeft', plotSize, chartSize })).toEqual({
      width: DEFAULT_BRUSH_THICKNESS,
      height: 200,
    });
  });

  it('clamps inset length to 0 when 2 * offset exceeds plot size', () => {
    expect(
      getBrushDefaultSize({
        axis: 'x',
        position: 'insideTop',
        offset: 250,
        plotSize,
        chartSize,
      }),
    ).toEqual({ width: 0, height: DEFAULT_BRUSH_THICKNESS });

    expect(
      getBrushDefaultSize({
        axis: 'y',
        position: 'insideRight',
        offset: 150,
        plotSize,
        chartSize,
      }),
    ).toEqual({ width: DEFAULT_BRUSH_THICKNESS, height: 0 });
  });

  it('lets explicit width and height win with literal horizontal/vertical meaning for both axes', () => {
    expect(
      getBrushDefaultSize({
        axis: 'x',
        position: 'insideTopLeft',
        offset,
        plotSize,
        chartSize,
        width: 123,
      }),
    ).toEqual({ width: 123, height: DEFAULT_BRUSH_THICKNESS });

    expect(
      getBrushDefaultSize({
        axis: 'x',
        position: 'insideTopLeft',
        offset,
        plotSize,
        chartSize,
        height: 24,
      }),
    ).toEqual({ width: 200, height: 24 });

    expect(
      getBrushDefaultSize({
        axis: 'y',
        position: 'insideBottomRight',
        offset,
        plotSize,
        chartSize,
        width: 56,
      }),
    ).toEqual({ width: 56, height: 100 });

    expect(
      getBrushDefaultSize({
        axis: 'y',
        position: 'insideBottomRight',
        offset,
        plotSize,
        chartSize,
        height: 145,
      }),
    ).toEqual({ width: DEFAULT_BRUSH_THICKNESS, height: 145 });

    expect(
      getBrushDefaultSize({
        axis: 'y',
        position: 'top',
        offset,
        plotSize,
        chartSize,
        width: 0,
        height: 0,
      }),
    ).toEqual({ width: 0, height: 0 });
  });

  it('clamps negative plotSize or chartSize inputs to 0 and falls back on NaN overrides', () => {
    expect(
      getBrushDefaultSize({
        axis: 'x',
        position: 'left',
        plotSize: { width: -20, height: -10 },
        chartSize: { width: -40, height: -30 },
      }),
    ).toEqual({ width: 0, height: DEFAULT_BRUSH_THICKNESS });

    expect(
      getBrushDefaultSize({
        axis: 'y',
        position: 'top',
        plotSize: { width: -20, height: -10 },
        chartSize: { width: -40, height: -30 },
      }),
    ).toEqual({ width: DEFAULT_BRUSH_THICKNESS, height: 0 });

    expect(
      getBrushDefaultSize({
        axis: 'x',
        position: 'bottom',
        plotSize,
        chartSize,
        width: Number.NaN,
        height: Number.NaN,
      }),
    ).toEqual({ width: 400, height: DEFAULT_BRUSH_THICKNESS });
  });
});
