import React from 'react';
import { Selector } from '@reduxjs/toolkit';
import { describe, expect, it } from 'vitest';
import {
  Brush,
  Line,
  LineChart,
  ReferenceArea,
  ReferenceDot,
  ReferenceLine,
  useXAxisDomain,
  useYAxisDomain,
  XAxis,
  YAxis,
} from '../../src';
import { ReactHook, createSelectorTestCase } from '../helper/createSelectorTestCase';
import { expectLastCalledWith } from '../helper/expectLastCalledWith';
import { RechartsRootState } from '../../src/state/store';
import { selectTooltipAxisDomain } from '../../src/state/selectors/tooltipSelectors';

const data = Array.from({ length: 20 }, (_, index) => ({ name: `#${index}`, value: index }));

function Chart({
  preview,
  main = null,
  numericX = false,
  children,
}: {
  preview?: React.ReactNode;
  main?: React.ReactNode;
  numericX?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <LineChart width={600} height={300} data={data}>
      {numericX ? <XAxis type="number" dataKey="value" /> : <XAxis dataKey="name" />}
      <YAxis />
      <Line dataKey="value" isAnimationActive={false} />
      {main}
      <Brush height={60}>{preview}</Brush>
      {children}
    </LineChart>
  );
}

type ChartOptions = { main?: React.ReactNode; numericX?: boolean; wrapPreview?: boolean };

function measure<T>(
  selector: ReactHook<T> | Selector<RechartsRootState, T, never>,
  preview: React.ReactNode,
  { main = null, numericX = false, wrapPreview = true }: ChartOptions = {},
) {
  const content = wrapPreview ? (
    <LineChart>
      {preview}
      <Line dataKey="value" isAnimationActive={false} />
    </LineChart>
  ) : (
    preview
  );
  const renderTestCase = createSelectorTestCase(({ children }) => (
    <Chart preview={content} main={main} numericX={numericX}>
      {children}
    </Chart>
  ));
  return renderTestCase(selector);
}

function mainYAxisTicks(container: HTMLElement): Array<string | null> {
  return Array.from(container.querySelectorAll('.recharts-yAxis-tick-labels .recharts-cartesian-axis-tick-value')).map(
    tick => tick.textContent,
  );
}

const extendDomainElements = [
  [
    'ReferenceLine',
    <ReferenceLine key="line" y={500} ifOverflow="extendDomain" />,
    [0, 500],
    ['0', '150', '300', '450', '600'],
  ],
  [
    'ReferenceArea',
    <ReferenceArea key="area" y1={0} y2={700} ifOverflow="extendDomain" />,
    [0, 700],
    ['0', '200', '400', '600', '800'],
  ],
  [
    'ReferenceDot',
    <ReferenceDot key="dot" x="#5" y={900} ifOverflow="extendDomain" />,
    [0, 900],
    ['0', '250', '500', '750', '1000'],
  ],
] as const;

describe('reference elements inside the Brush panorama', () => {
  describe.each(extendDomainElements)(
    'with %s and ifOverflow="extendDomain"',
    (_name, element, extendedDomain, extendedTicks) => {
      it('does not extend the main Y domain when wrapped in a preview chart', () => {
        const baseline = measure(useYAxisDomain, null);
        expectLastCalledWith(baseline.spy, [0, 19]);
        const baselineTicks = mainYAxisTicks(baseline.container);
        expect(baselineTicks).toEqual(['0', '5', '10', '15', '20']);
        const actual = measure(useYAxisDomain, element);
        expectLastCalledWith(actual.spy, [0, 19]);
        expect(mainYAxisTicks(actual.container)).toEqual(baselineTicks);
      });

      it('does not extend the main Y domain as a direct Brush child', () => {
        const baseline = measure(useYAxisDomain, null, { wrapPreview: false });
        expectLastCalledWith(baseline.spy, [0, 19]);
        const baselineTicks = mainYAxisTicks(baseline.container);
        expect(baselineTicks).toEqual(['0', '5', '10', '15', '20']);
        const actual = measure(useYAxisDomain, element, { wrapPreview: false });
        expectLastCalledWith(actual.spy, [0, 19]);
        expect(mainYAxisTicks(actual.container)).toEqual(baselineTicks);
      });

      it('still extends the main Y domain when placed in the main chart', () => {
        const actual = measure(useYAxisDomain, null, { main: element });
        expectLastCalledWith(actual.spy, extendedDomain);
        expect(mainYAxisTicks(actual.container)).toEqual(extendedTicks);
      });
    },
  );

  it('does not extend the main X domain with a preview ReferenceLine', () => {
    const baseline = measure(useXAxisDomain, null, { numericX: true });
    expectLastCalledWith(baseline.spy, [0, 19]);
    const preview = measure(useXAxisDomain, <ReferenceLine x={500} ifOverflow="extendDomain" />, { numericX: true });
    expectLastCalledWith(preview.spy, [0, 19]);
    const main = measure(useXAxisDomain, null, {
      numericX: true,
      main: <ReferenceLine x={500} ifOverflow="extendDomain" />,
    });
    expectLastCalledWith(main.spy, [0, 500]);
  });

  it('keeps the tooltip axis domain free of preview reference elements', () => {
    const preview = measure(
      state => selectTooltipAxisDomain(state),
      <ReferenceLine x={500} ifOverflow="extendDomain" />,
      { numericX: true },
    );
    expectLastCalledWith(preview.spy, [0, 19]);
  });

  it('does not register preview reference elements in the chart store', () => {
    const preview = (
      <LineChart>
        <ReferenceLine y={500} ifOverflow="extendDomain" />
        <ReferenceArea y1={0} y2={700} ifOverflow="extendDomain" />
        <ReferenceDot x="#5" y={900} ifOverflow="extendDomain" />
        <Line dataKey="value" isAnimationActive={false} />
      </LineChart>
    );
    const previewOnly = measure(state => state.referenceElements, preview, { wrapPreview: false });
    expectLastCalledWith(previewOnly.spy, { dots: [], areas: [], lines: [] });

    const withMain = measure(state => state.referenceElements, preview, {
      wrapPreview: false,
      main: <ReferenceLine y={10} />,
    });
    expectLastCalledWith(withMain.spy, {
      dots: [],
      areas: [],
      lines: [{ xAxisId: 0, yAxisId: 0, ifOverflow: 'discard', x: undefined, y: 10, segment: undefined }],
    });
  });

  it.each([
    ['ReferenceLine', <ReferenceLine key="line" y={10} />, '.recharts-reference-line-line'],
    ['ReferenceArea', <ReferenceArea key="area" y1={2} y2={8} />, '.recharts-reference-area-rect'],
    ['ReferenceDot', <ReferenceDot key="dot" x="#5" y={10} />, '.recharts-reference-dot-dot'],
  ] as const)('still draws %s inside the preview', (_name, element, selector) => {
    const { container } = measure(useYAxisDomain, element);
    expect(container.querySelectorAll(`.recharts-brush ${selector}`)).toHaveLength(1);
  });
});
