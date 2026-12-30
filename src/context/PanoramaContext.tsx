import * as React from 'react';
import { createContext, ReactNode, useContext } from 'react';

/**
 * Says which chart something belongs to: the ID of the Brush whose panorama it is in,
 * or `false` in the main chart. Every Brush has its own panorama, with its own size, axes and items.
 */
export type PanoramaId = string | false;

const PanoramaContext = createContext<PanoramaId>(false);

export const usePanoramaId = (): PanoramaId => useContext(PanoramaContext);

export const useIsPanorama = (): boolean => usePanoramaId() !== false;

export const PanoramaContextProvider = ({ brushId, children }: { brushId: string; children: ReactNode }) => (
  <PanoramaContext.Provider value={brushId}>{children}</PanoramaContext.Provider>
);

export const PanoramaContextReset = ({ children }: { children: ReactNode }) => (
  <PanoramaContext.Provider value={null}>{children}</PanoramaContext.Provider>
);
