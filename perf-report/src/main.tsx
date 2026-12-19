import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import './page.ts';
import { Interaction, makeData, scenarios } from './scenarios.tsx';

/** Resolves after the next frame has been painted. */
function nextFrame(): Promise<void> {
  return new Promise(resolve => {
    requestAnimationFrame(() => {
      const channel = new MessageChannel();
      channel.port1.onmessage = () => resolve();
      channel.port2.postMessage(null);
    });
  });
}

/** Recharts can batch store updates until the next frame, and then renders once more. */
async function settle(): Promise<void> {
  await nextFrame();
  await nextFrame();
  await nextFrame();
}

const container = document.createElement('div');
document.body.append(container);

let interaction: Interaction | undefined;
let stepIndex = 0;

window.perfPage = {
  list: () => scenarios.map(({ name }) => name),
  mount: async (name, points) => {
    const scenario = scenarios.find(candidate => candidate.name === name);
    if (scenario == null) {
      throw new Error(`There is no scenario ${name}.`);
    }
    interaction = scenario.interaction;
    flushSync(() => createRoot(container).render(scenario.render(makeData(points))));
    await settle();
    if (container.querySelector('.recharts-surface') == null) {
      throw new Error('The chart did not render.');
    }
  },
  prepare: async () => {
    interaction?.prepare?.();
    await settle();
    return interaction != null;
  },
  step: async count => {
    if (interaction == null) {
      throw new Error('The scenario has no interaction.');
    }
    let changes = 0;
    const observer = new MutationObserver(records => {
      changes += records.length;
    });
    observer.observe(container, { subtree: true, childList: true, attributes: true, characterData: true });
    for (let i = 0; i < count; i++) {
      changes = 0;
      stepIndex += 1;
      interaction.step(stepIndex);
      // One step after another, the way a user moves.
      // eslint-disable-next-line no-await-in-loop
      await settle();
      if (changes === 0) {
        throw new Error(`Step ${stepIndex} changed nothing in the chart.`);
      }
    }
    observer.disconnect();
  },
  countElements: () => container.querySelectorAll('svg *').length,
};
