import { createContext, useContext } from 'react';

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
