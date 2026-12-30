import * as React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import '@testing-library/jest-dom';
import { describe, expect, it } from 'vitest';
import { DataAttributes } from '../../../src/components/GuideView/DataAttributes';

describe('Data attributes guide', () => {
  it('documents every data-recharts attribute and whether it is public or private', () => {
    render(
      <MemoryRouter>
        <DataAttributes />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Data attributes' })).toBeInTheDocument();
    [
      'data-recharts-plot-overlay',
      'data-recharts-zoom-interaction-island',
      'data-recharts-item-index',
      'data-recharts-item-id',
    ].forEach(attribute => {
      expect(screen.getAllByText(attribute).length).toBeGreaterThan(0);
    });
    expect(screen.getAllByText('public behavior hook')).toHaveLength(2);
    expect(screen.getAllByText('private DOM implementation detail')).toHaveLength(2);
  });
});
