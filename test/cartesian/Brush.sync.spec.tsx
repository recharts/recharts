import React from 'react';
import { describe, expect, it } from 'vitest';
import { act, fireEvent, render } from '@testing-library/react';
import { Brush, Line, LineChart, XAxis } from '../../src';
import { assertNotNull } from '../helper/assertNotNull';

const data = Array.from({ length: 10 }, (_, i) => ({ name: `point ${i}`, uv: i }));

function ChartWithBrush({ syncId }: { syncId: string }) {
  return (
    <LineChart width={500} height={200} data={data} syncId={syncId}>
      <XAxis dataKey="name" />
      <Line dataKey="uv" isAnimationActive={false} />
      <Brush />
    </LineChart>
  );
}

function renderTwoCharts(firstSyncId: string, secondSyncId: string): [Element, Element] {
  const { container } = render(
    <>
      <ChartWithBrush syncId={firstSyncId} />
      <ChartWithBrush syncId={secondSyncId} />
    </>,
  );
  const [first, second] = container.querySelectorAll('.recharts-wrapper');
  assertNotNull(first);
  assertNotNull(second);
  return [first, second];
}

function getTravellers(chart: Element): [Element, Element] {
  const [start, end] = chart.querySelectorAll('.recharts-brush-traveller');
  assertNotNull(start);
  assertNotNull(end);
  return [start, end];
}

function getTravellerPositions(chart: Element): ReadonlyArray<number> {
  return getTravellers(chart).map(traveller => {
    const rect = traveller.querySelector('rect');
    assertNotNull(rect);
    return Number(rect.getAttribute('x'));
  });
}

function dragWithMouse(traveller: Element, distance: number) {
  fireEvent.mouseDown(traveller, { button: 0, pageX: 0, clientX: 0 });
  fireEvent.mouseMove(window, { buttons: 1, pageX: distance, clientX: distance });
  fireEvent.mouseUp(window);
}

function moveWithKeyboard(traveller: Element, distance: number) {
  act(() => {
    if (traveller instanceof SVGElement) {
      traveller.focus();
    }
  });
  fireEvent.keyDown(traveller, { key: distance > 0 ? 'ArrowRight' : 'ArrowLeft' });
  act(() => {
    if (traveller instanceof SVGElement) {
      traveller.blur();
    }
  });
}

// https://github.com/recharts/recharts/issues/3027
describe('Brush in charts with the same syncId', () => {
  describe.each([
    { input: 'mouse', move: dragWithMouse },
    { input: 'keyboard', move: moveWithKeyboard },
  ])('when moved with the $input', ({ move }) => {
    it('moves the travellers of the other Brush', () => {
      const [first, second] = renderTwoCharts('shared', 'shared');
      const [initialStart, initialEnd] = getTravellerPositions(second);

      move(getTravellers(first)[0], 100);

      const [start, end] = getTravellerPositions(first);
      expect(start).toBeGreaterThan(initialStart);
      expect(end).toBe(initialEnd);
      expect(getTravellerPositions(second)).toEqual([start, end]);
    });

    it('moves the travellers of a Brush that the user has moved before', () => {
      const [first, second] = renderTwoCharts('shared', 'shared');
      move(getTravellers(first)[0], 100);
      const [startAfterFirstMove, endAfterFirstMove] = getTravellerPositions(first);

      move(getTravellers(second)[0], 100);
      move(getTravellers(second)[1], -100);

      const [start, end] = getTravellerPositions(second);
      expect(start).toBeGreaterThan(startAfterFirstMove);
      expect(end).toBeLessThan(endAfterFirstMove);
      expect(getTravellerPositions(first)).toEqual([start, end]);
    });

    it('does not move the travellers of a Brush with a different syncId', () => {
      const [first, second] = renderTwoCharts('one', 'two');
      const initial = getTravellerPositions(second);

      move(getTravellers(first)[0], 100);

      expect(getTravellerPositions(first)).not.toEqual(initial);
      expect(getTravellerPositions(second)).toEqual(initial);
    });
  });
});
