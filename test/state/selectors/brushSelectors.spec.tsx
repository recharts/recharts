import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { useAppSelector } from '../../../src/state/hooks';
import { BarChart, Brush, Customized } from '../../../src';
import { selectBrushDimensions } from '../../../src/state/selectors/brushSelectors';
import { selectTotalBrushHeight } from '../../../src/state/brushSlice';
import { shouldReturnFromInitialState, shouldReturnUndefinedOutOfContext } from '../../helper/selectorTestHelpers';

describe('selectTotalBrushHeight', () => {
  shouldReturnUndefinedOutOfContext(selectTotalBrushHeight);
  shouldReturnFromInitialState(selectTotalBrushHeight, 0);

  it('should return brush height if set', () => {
    const heightSpy = vi.fn();
    const Comp = (): null => {
      const height = useAppSelector(selectTotalBrushHeight);
      heightSpy(height);
      return null;
    };
    render(
      <BarChart width={100} height={100}>
        <Brush height={7} />
        <Customized component={<Comp />} />
      </BarChart>,
    );
    expect(heightSpy).toHaveBeenLastCalledWith(7);
    expect(heightSpy).toHaveBeenCalledTimes(2);
  });

  it('should default brush height to 40 when height prop is omitted', () => {
    const heightSpy = vi.fn();
    const Comp = (): null => {
      const height = useAppSelector(selectTotalBrushHeight);
      heightSpy(height);
      return null;
    };
    render(
      <BarChart width={100} height={100}>
        <Brush />
        <Customized component={<Comp />} />
      </BarChart>,
    );
    expect(heightSpy).toHaveBeenLastCalledWith(40);
    expect(heightSpy).toHaveBeenCalledTimes(2);
  });

  it('should revert brush height and dimensions to 0 when Brush unmounts', () => {
    const heightSpy = vi.fn();
    const dimensionsSpy = vi.fn();
    const Comp = (): null => {
      heightSpy(useAppSelector(selectTotalBrushHeight));
      dimensionsSpy(useAppSelector(state => selectBrushDimensions(state, state.brush[0]?.id ?? false)));
      return null;
    };
    const { rerender } = render(
      <BarChart width={200} height={120}>
        <Brush />
        <Customized component={<Comp />} />
      </BarChart>,
    );
    expect(heightSpy).toHaveBeenLastCalledWith(40);
    expect(dimensionsSpy).toHaveBeenLastCalledWith(
      expect.objectContaining({
        width: 190,
        height: 40,
      }),
    );

    rerender(
      <BarChart width={200} height={120}>
        <Customized component={<Comp />} />
      </BarChart>,
    );
    expect(heightSpy).toHaveBeenLastCalledWith(0);
    expect(dimensionsSpy).toHaveBeenLastCalledWith({
      x: 0,
      y: 0,
      width: 0,
      height: 0,
    });
  });
});
