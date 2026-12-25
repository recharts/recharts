import * as React from 'react';
import { createContext, ReactNode, useMemo } from 'react';

/** Where a reference element is on the chart, in pixels. */
export type ReferenceElementGeometry = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  /** Undefined for a rectangle. A line and a dot cover all points that are this near to their (zero length) segment. */
  radius: number | undefined;
  isClipped: boolean;
};

export const ReferenceElementContext = createContext<ReferenceElementGeometry | null>(null);

export const ReferenceElementContextProvider = ({
  x1,
  y1,
  x2,
  y2,
  radius,
  isClipped,
  children,
}: ReferenceElementGeometry & { children: ReactNode }) => {
  const geometry = useMemo(() => ({ x1, y1, x2, y2, radius, isClipped }), [x1, y1, x2, y2, radius, isClipped]);
  return <ReferenceElementContext.Provider value={geometry}>{children}</ReferenceElementContext.Provider>;
};
