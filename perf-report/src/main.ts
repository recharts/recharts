import { initializeMountGallery, listStories, resolveStory } from '../../test-vr/gallery/main';
import { interactions, type Interaction } from './interactions.ts';
import './page.ts';

const maybeRoot = document.getElementById('root');
if (maybeRoot == null) {
  throw new Error('The page must contain an element with id "root".');
}
const root: HTMLElement = maybeRoot;
// The stories render the same way as in the visual regression tests.
initializeMountGallery(root);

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

let interaction: Interaction | null = null;
let stepIndex = 0;

window.perfPage = {
  listStories,
  load: async story => {
    await resolveStory(story);
  },
  mount: async (story, props) => {
    await window.mount({ story, props });
    await settle();
    if (root.childElementCount === 0) {
      throw new Error('The story rendered nothing.');
    }
  },
  prepare: async name => {
    interaction = interactions[name];
    interaction?.prepare?.();
    await settle();
  },
  step: async count => {
    if (interaction == null) {
      throw new Error('There is no interaction.');
    }
    let changes = 0;
    const observer = new MutationObserver(records => {
      changes += records.length;
    });
    observer.observe(root, { subtree: true, childList: true, attributes: true, characterData: true });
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
  countElements: () => root.querySelectorAll('svg *').length,
};
