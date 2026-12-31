import * as React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import '@testing-library/jest-dom';
import { describe, expect, it } from 'vitest';
import { DataAttributes } from '../../../src/components/GuideView/DataAttributes';

describe('Data attributes guide', () => {
  it('documents the public data-recharts attributes', () => {
    render(
      <MemoryRouter>
        <DataAttributes />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Data attributes' })).toBeInTheDocument();
    [
      ['data-recharts-plot-overlay', 'public behavior hook'],
      ['data-recharts-zoom-interaction-island', 'public behavior hook'],
    ].forEach(([attribute, status]) => {
      expect(screen.getByRole('row', { name: new RegExp(`^${attribute} ${status}`) })).toBeInTheDocument();
    });
  });
});
