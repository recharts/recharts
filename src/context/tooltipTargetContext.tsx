import * as React from 'react';
import { createContext, ReactNode, RefObject, useEffect, useMemo } from 'react';
import { useAppDispatch, useAppStateReader } from '../state/hooks';

/** A shape that is smaller than this many pixels is hard to point at. */
export const THIN_SHAPE_SIZE = 10;

/** The shape that an entry of the Tooltip belongs to. */
export type TooltipTarget = {
  getElement: () => Element | null;
  /** The shape also reacts this many pixels of the screen around it. */
  tolerance: number;
};

export const TooltipTargetContext = createContext<TooltipTarget | null>(null);

export const TooltipTargetProvider = ({
  elementRef,
  tolerance,
  children,
}: {
  elementRef: RefObject<Element>;
  tolerance: number;
  children: ReactNode;
}) => {
  const dispatch = useAppDispatch();
  const readState = useAppStateReader();
  const target = useMemo(() => ({ getElement: () => elementRef.current, tolerance }), [elementRef, tolerance]);
  // Runs after each render, because the shape may have moved to a pointer that stays, or away from it
  useEffect(() => {
    readState()?.tooltipTargets?.trackShape({ dispatch, getState: readState }, target);
  });
  return <TooltipTargetContext.Provider value={target}>{children}</TooltipTargetContext.Provider>;
};
