import { afterEach, expect, test } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

import type { Lever } from '../../../../src/components/Shared/levers/Levers';
import { createActionLever, Levers } from '../../../../src/components/Shared/levers/Levers';

type State = {
  value: number;
};

const state: State = { value: 0 };
const onChange = () => {};

function renderLevers(levers: ReadonlyArray<Lever<State>>) {
  return render(<Levers levers={levers} onChange={onChange} defaultState={state} state={state} />);
}

afterEach(cleanup);

test('does not render a description column when no lever has a description', () => {
  const lever = createActionLever<State>({
    key: 'action',
    buttonLabel: 'Run',
    onClick: () => ({}),
  });

  renderLevers([lever]);

  expect(within(screen.getByRole('row')).getAllByRole('cell')).toHaveLength(2);
});

test('renders a description column for all levers when a description is provided', () => {
  const leverWithDescription = createActionLever<State>({
    key: 'action',
    description: 'Run this action to update the chart.',
    buttonLabel: 'Run',
    onClick: () => ({}),
  });
  const leverWithoutDescription = createActionLever<State>({
    key: 'other-action',
    buttonLabel: 'Run',
    onClick: () => ({}),
  });

  renderLevers([leverWithDescription, leverWithoutDescription]);

  const rows = screen.getAllByRole('row');
  expect(rows).toHaveLength(2);
  rows.forEach(row => expect(within(row).getAllByRole('cell')).toHaveLength(3));
  expect(screen.getByText('Run this action to update the chart.')).toBeInTheDocument();
});
