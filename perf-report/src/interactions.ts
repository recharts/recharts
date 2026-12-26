/**
 * What a user does with a chart. Interactions only send DOM events, so they work with any story.
 * Every step has to change something in the document.
 */
export type Interaction = {
  /** Runs once, after the first render, and is not measured. */
  readonly prepare?: () => void;
  /** @param index counts the steps from 1 */
  readonly step: (index: number) => void;
};

function find(selector: string): Element {
  const element = document.querySelector(selector);
  if (element == null) {
    throw new Error(`The story has no ${selector}.`);
  }
  return element;
}

function fireMouse(target: EventTarget, type: string, clientX: number, clientY: number): void {
  target.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, clientX, clientY, view: window }));
}

/** Goes back and forth and never repeats the position before: 1, -2, 3, -4, ... */
const alternate = (step: number): number => (step % 2 === 0 ? -step : step);

/** Moves the mouse over the plot. For a Scatter in ComposedChart, where the Tooltip follows the axis and not the symbols. */
const hoverPlot: Interaction = {
  step: index => {
    const chart = find('.recharts-wrapper');
    const { left, top, width, height } = chart.getBoundingClientRect();
    // Jumps between the halves of the chart, so that even with a few points every step reaches another one.
    const x = (index % 2 === 0 ? 0.2 : 0.7) + 0.01 * (index % 15);
    fireMouse(chart, 'mousemove', left + width * x, top + height / 2);
  },
};

/** Moves the mouse over the chart, so the Tooltip, its cursor and the active dots follow. */
const hover: Interaction = {
  step: index => {
    const symbols = document.querySelectorAll('.recharts-scatter-symbol');
    const symbol = symbols[index % symbols.length];
    if (symbol != null) {
      // The Tooltip of a Scatter follows its symbols, not the plot. React derives mouseenter from mouseover.
      const { left, top } = symbol.getBoundingClientRect();
      fireMouse(symbol, 'mouseover', left, top);
      return;
    }
    hoverPlot.step(index);
  },
};

const DRAG_START = 400;

/** Drags the selection of a Brush to the side. The story has to start with a part of the data selected. */
const brush: Interaction = {
  prepare: () => fireMouse(find('.recharts-brush-slide'), 'mousedown', DRAG_START, 0),
  step: index => fireMouse(window, 'mousemove', DRAG_START + 4 * alternate(index), 0),
};

/** Each one zooms in by 15%, so together they leave about a tenth of the data visible. */
const ZOOM_IN_EVENTS = 16;

function fireWheel(init: WheelEventInit): void {
  const chart = find('.recharts-wrapper');
  const { left, top, width, height } = chart.getBoundingClientRect();
  chart.dispatchEvent(
    new WheelEvent('wheel', {
      bubbles: true,
      cancelable: true,
      clientX: left + width / 2,
      clientY: top + height / 2,
      ...init,
    }),
  );
}

/** Zooms in with the wheel and pans, with the default gestures of ZoomAndPan. */
const pan: Interaction = {
  prepare: () => {
    for (let i = 0; i < ZOOM_IN_EVENTS; i++) {
      fireWheel({ ctrlKey: true, deltaY: -100 });
    }
  },
  step: index => fireWheel({ shiftKey: true, deltaY: 10 * alternate(index) }),
};

export const interactions = { hover, hoverPlot, brush, pan, none: null } as const satisfies Record<
  string,
  Interaction | null
>;

export type InteractionName = keyof typeof interactions;
