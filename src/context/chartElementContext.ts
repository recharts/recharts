import { createContext, useCallback, useContext } from 'react';

export type ChartElementSubscriber = (element: HTMLDivElement | null) => void;

export type ChartElementHost = {
  getElement: () => HTMLDivElement | null;
  subscribe: (listener: ChartElementSubscriber) => () => void;
};

export type MutableChartElementHost = ChartElementHost & {
  setElement: (element: HTMLDivElement | null) => void;
};

export function createChartElementHost(): MutableChartElementHost {
  let current: HTMLDivElement | null = null;
  const listeners = new Set<ChartElementSubscriber>();

  return {
    getElement: () => current,
    setElement: element => {
      if (current === element) {
        return;
      }
      current = element;
      listeners.forEach(listener => listener(element));
    },
    subscribe: listener => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

export const ChartElementContext = createContext<ChartElementHost | null>(null);

export const useChartElementHost = (): ChartElementHost | null => useContext(ChartElementContext);

/**
 * Returns a function that measures the horizontal CSS `transform: scale` of the chart: how many screen
 * pixels one chart pixel covers. Divide a distance the pointer moved by it to get chart pixels.
 *
 * It measures when called, so call it in event handlers: the scale can change without a render.
 */
export function useGetChartScaleX(): () => number {
  const host = useChartElementHost();
  return useCallback(() => {
    const element = host?.getElement();
    if (element == null || element.offsetWidth <= 0) {
      return 1;
    }
    const scaleX = element.getBoundingClientRect().width / element.offsetWidth;
    return scaleX > 0 ? scaleX : 1;
  }, [host]);
}
