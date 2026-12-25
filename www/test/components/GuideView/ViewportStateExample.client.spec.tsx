import { afterEach, describe, expect, test } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import ViewportStateExample from '../../../src/components/GuideView/ZoomAndPan/ViewportStateExample';

function renderWithUrl(search: string) {
  window.history.replaceState(null, '', `/${search}`);
  return render(<ViewportStateExample />);
}

afterEach(() => {
  cleanup();
  window.history.replaceState(null, '', '/');
});

describe('ViewportStateExample', () => {
  test.each([
    ['?zoom=0.2-0.6', 'x: 0.20 to 0.60'],
    ['?zoom=0-1', 'x: 0.00 to 1.00'],
  ])('starts with the range in %s', (search, expected) => {
    renderWithUrl(search);

    expect(screen.getByRole('status')).toHaveTextContent(expected);
  });

  test.each([
    '',
    '?zoom=',
    '?zoom=0.2',
    '?zoom=-0.2-0.6',
    '?zoom=-0.6',
    '?zoom=0.2-',
    '?zoom=0.2-0.6-extra',
    '?zoom=0.2-0.6-0.8',
    '?zoom=a-b',
    '?zoom=0.6-0.2',
    '?zoom=0.2-1.5',
  ])('starts with the last quarter when the URL has no valid range: "%s"', search => {
    renderWithUrl(search);

    expect(screen.getByRole('status')).toHaveTextContent('x: 0.75 to 1.00');
  });
});
