import { render } from '@testing-library/react';
import { ResponsiveContainer } from 'recharts';
import { expect, test } from 'vitest';
import CompactAxisTicks from '../../../src/components/GuideView/AxisTicks/CompactAxisTicks';

test('formats thousands and millions on the numeric X axis', () => {
  const { container } = render(
    <ResponsiveContainer width={700} height={400}>
      <CompactAxisTicks />
    </ResponsiveContainer>,
  );

  const labels = container.querySelectorAll('.recharts-xAxis-tick-labels text');
  expect(Array.from(labels, label => label.textContent)).toEqual(['0', '600K', '1.2M', '1.8M', '2.4M']);
});
