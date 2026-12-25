import { vi } from 'vitest';
import { assertNotNull } from './assertNotNull';
import { getMockDomRect } from './mockGetBoundingClientRect';

/**
 * Makes the chart look as if it had CSS `transform: scale(scale)`: the wrapper keeps its layout size,
 * but covers `scale` times that on screen. jsdom has no layout, so the layout size is the same for every chart.
 */
export function mockChartScale(container: Element, scale: number): void {
  const wrapper = container.querySelector<HTMLElement>('.recharts-wrapper');
  assertNotNull(wrapper);
  const width = 400;
  const height = 300;
  vi.spyOn(wrapper, 'getBoundingClientRect').mockReturnValue(
    getMockDomRect({ width: width * scale, height: height * scale }),
  );
  Object.defineProperty(wrapper, 'offsetWidth', { configurable: true, value: width });
  Object.defineProperty(wrapper, 'offsetHeight', { configurable: true, value: height });
}
