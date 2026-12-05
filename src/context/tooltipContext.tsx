import * as React from 'react';
import { Coordinate, DataKey } from '../util/types';
import { useAppDispatch, useAppStateReader } from '../state/hooks';
import {
  mouseLeaveItem,
  setActiveClickItemIndex,
  setActiveMouseOverItemIndex,
  TooltipPayload,
} from '../state/tooltipSlice';
import { selectIsClosestTooltipEventType } from '../state/selectors/selectTooltipEventType';
import { RechartsRootState } from '../state/store';

/**
 * Some graphical items choose to provide more information to the tooltip
 * and some do not.
 */
export type TooltipTriggerInfo = {
  tooltipPayload?: TooltipPayload;
  tooltipPosition?: Coordinate;
};

export type MouseEnterLeaveEvent<T, E extends SVGElement = SVGElement> = (
  data: T,
  index: number,
  event: React.MouseEvent<E>,
) => void;

/**
 * With the 'closest' tooltip event type, the chart activates the data point closest to the pointer,
 * so the item under the pointer does not activate itself.
 */
function isClosestTooltipEventType(readState: () => RechartsRootState | undefined): boolean {
  const state = readState();
  return state != null && selectIsClosestTooltipEventType(state);
}

export const useMouseEnterItemDispatch = <T extends TooltipTriggerInfo, E extends SVGElement = SVGElement>(
  onMouseEnterFromProps: MouseEnterLeaveEvent<T, E> | undefined,
  dataKey: DataKey<any> | undefined,
  graphicalItemId: string,
) => {
  const dispatch = useAppDispatch();
  const readState = useAppStateReader();
  return (data: T, index: number) => (event: React.MouseEvent<E>) => {
    onMouseEnterFromProps?.(data, index, event);
    if (isClosestTooltipEventType(readState)) {
      return;
    }
    dispatch(
      setActiveMouseOverItemIndex({
        activeIndex: String(index),
        activeDataKey: dataKey,
        activeCoordinate: data.tooltipPosition,
        activeGraphicalItemId: graphicalItemId,
      }),
    );
  };
};

export const useMouseLeaveItemDispatch = <T extends TooltipTriggerInfo, E extends SVGElement = SVGElement>(
  onMouseLeaveFromProps: undefined | MouseEnterLeaveEvent<T, E>,
) => {
  const dispatch = useAppDispatch();
  const readState = useAppStateReader();
  return (data: T, index: number) => (event: React.MouseEvent<E>) => {
    onMouseLeaveFromProps?.(data, index, event);
    if (isClosestTooltipEventType(readState)) {
      return;
    }
    dispatch(mouseLeaveItem());
  };
};

export const useMouseClickItemDispatch = <T extends TooltipTriggerInfo, E extends SVGElement = SVGElement>(
  onMouseClickFromProps: MouseEnterLeaveEvent<T, E> | undefined,
  dataKey: DataKey<any> | undefined,
  graphicalItemId: string,
) => {
  const dispatch = useAppDispatch();
  const readState = useAppStateReader();
  return (data: T, index: number) => (event: React.MouseEvent<E>) => {
    onMouseClickFromProps?.(data, index, event);
    if (isClosestTooltipEventType(readState)) {
      return;
    }
    dispatch(
      setActiveClickItemIndex({
        activeIndex: String(index),
        activeDataKey: dataKey,
        activeCoordinate: data.tooltipPosition,
        activeGraphicalItemId: graphicalItemId,
      }),
    );
  };
};
