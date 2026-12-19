import { useZoom } from 'recharts';
import type { Interaction } from './scenarios.tsx';

function find(selector: string): Element {
  const element = document.querySelector(selector);
  if (element == null) {
    throw new Error(`The chart has no ${selector}.`);
  }
  return element;
}

function fireMouse(target: EventTarget, type: string, clientX: number, clientY: number): void {
  target.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, clientX, clientY, view: window }));
}

/** Positions that go back and forth and never repeat the one before: 1, -2, 3, -4, ... */
const alternate = (step: number): number => (step % 2 === 0 ? -step : step);

/** Moves the mouse over the plot, so the Tooltip, its cursor and the active dots follow. */
export const hover: Interaction = {
  step: index => {
    const chart = find('.recharts-wrapper');
    const { left, top, width, height } = chart.getBoundingClientRect();
    fireMouse(chart, 'mousemove', left + width * (0.5 + 0.02 * alternate(index % 15)), top + height / 2);
  },
};

/** Moves the mouse from symbol to symbol. The Tooltip of a Scatter follows its symbols, not the plot. */
export const hoverSymbols: Interaction = {
  step: index => {
    const symbols = document.querySelectorAll('.recharts-scatter-symbol');
    const symbol = symbols[(index * 97) % symbols.length];
    if (symbol == null) {
      throw new Error('The chart has no symbols.');
    }
    const { left, top } = symbol.getBoundingClientRect();
    // React derives mouseenter from mouseover.
    fireMouse(symbol, 'mouseover', left, top);
  },
};

const DRAG_START = 400;

/** Drags the selection of a Brush to the side. The chart has to start with a part of the data selected. */
export const dragBrush: Interaction = {
  prepare: () => fireMouse(find('.recharts-brush-slide'), 'mousedown', DRAG_START, 0),
  step: index => fireMouse(window, 'mousemove', DRAG_START + 4 * alternate(index), 0),
};

let setViewport: ReturnType<typeof useZoom>['setViewport'] | null = null;

/** Put it in the chart of a scenario that uses `panZoomed`. */
export function ZoomHandle(): null {
  ({ setViewport } = useZoom());
  return null;
}

function zoomTo(start: number): void {
  if (setViewport == null) {
    throw new Error('The chart has no ZoomHandle.');
  }
  setViewport({ x: { start, end: start + 0.1 } });
}

/** Zooms in to a tenth of the data and pans. */
export const panZoomed: Interaction = {
  prepare: () => zoomTo(0.45),
  step: index => zoomTo(0.45 + 0.004 * alternate(index)),
};
