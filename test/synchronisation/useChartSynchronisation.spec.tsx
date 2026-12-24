import { describe, it, expect, vi, Mock, beforeEach } from 'vitest';
import React from 'react';
import { act, queryByText, render } from '@testing-library/react';
import { eventCenter, TOOLTIP_SYNC_EVENT } from '../../src/util/Events';
import { createSelectorTestCase } from '../helper/createSelectorTestCase';
import { Bar, BarChart, Brush, Line, LineChart, Tooltip, XAxis } from '../../src';
import { PageData } from '../_data';
import { setSyncInteraction } from '../../src/state/tooltipSlice';
import { selectSyncId } from '../../src/state/selectors/rootPropsSelectors';
import { hideTooltip, showTooltip } from '../component/Tooltip/tooltipTestHelpers';
import { barChartMouseHoverTooltipSelector } from '../component/Tooltip/tooltipMouseHoverSelectors';
import { mockGetBoundingClientRect } from '../helper/mockGetBoundingClientRect';
import { expectLastCalledWith } from '../helper/expectLastCalledWith';

describe('useTooltipChartSynchronisation', () => {
  let eventSpy: Mock<(...args: any[]) => any>;

  beforeEach(() => {
    eventSpy = vi.fn();
    eventCenter.on(TOOLTIP_SYNC_EVENT, eventSpy);
    mockGetBoundingClientRect({ width: 100, height: 100 });
  });

  describe('when syncId is set and Tooltip is present', () => {
    const viewBox = {
      height: 390,
      width: 790,
      x: 5,
      y: 5,
    };

    const renderTestCase = createSelectorTestCase(({ children }) => (
      <BarChart width={800} height={400} data={PageData} syncId="my-sync-id">
        <Bar dataKey="uv" />
        <Tooltip />
        {children}
      </BarChart>
    ));

    it('should select syncId from the state', () => {
      const { spy } = renderTestCase(selectSyncId);
      expectLastCalledWith(spy, 'my-sync-id');
    });

    it('should send one sync event on the initial render', () => {
      renderTestCase();
      expect(eventSpy).toHaveBeenCalledTimes(1);
      expect(eventSpy).toHaveBeenLastCalledWith(
        'my-sync-id',
        setSyncInteraction({
          active: false,
          coordinate: undefined,
          dataKey: undefined,
          index: null,
          label: undefined,
          sourceViewBox: viewBox,
          graphicalItemId: undefined,
        }),
        expect.any(Symbol),
      );
    });

    it('should send a sync event after mouse move, and another after mouse leave', () => {
      const { container } = renderTestCase();
      eventSpy.mockClear();
      showTooltip(container, barChartMouseHoverTooltipSelector);
      expect(eventSpy).toHaveBeenCalledTimes(1);
      expect(eventSpy).toHaveBeenLastCalledWith(
        'my-sync-id',
        setSyncInteraction({
          active: true,
          coordinate: {
            x: 202.5,
            y: 200,
          },
          dataKey: undefined, // unsure if this is used for anything at all
          index: '1',
          label: '1',
          sourceViewBox: viewBox,
          graphicalItemId: undefined,
        }),
        expect.any(Symbol),
      );

      hideTooltip(container, barChartMouseHoverTooltipSelector);
      expect(eventSpy).toHaveBeenCalledTimes(2);
      expect(eventSpy).toHaveBeenLastCalledWith(
        'my-sync-id',
        setSyncInteraction({
          active: false,
          coordinate: {
            x: 202.5,
            y: 200,
          },
          dataKey: undefined,
          index: null,
          label: undefined,
          sourceViewBox: viewBox,
          graphicalItemId: undefined,
        }),
        expect.any(Symbol),
      );
    });
  });

  describe('with XAxis and dataKey', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <BarChart width={800} height={400} data={PageData} syncId="my-sync-id">
        <Bar dataKey="uv" />
        <XAxis dataKey="name" />
        <Tooltip />
        {children}
      </BarChart>
    ));

    it('should send the XAxis label as activeLabel', () => {
      const { container } = renderTestCase();
      eventSpy.mockClear();
      showTooltip(container, barChartMouseHoverTooltipSelector);
      expect(eventSpy).toHaveBeenCalledTimes(1);
      expect(eventSpy).toHaveBeenLastCalledWith(
        'my-sync-id',
        setSyncInteraction({
          active: true,
          coordinate: {
            x: 202.5,
            y: 200,
          },
          dataKey: undefined,
          index: '1',
          label: 'Page B',
          sourceViewBox: {
            height: 360,
            width: 790,
            x: 5,
            y: 5,
          },
          graphicalItemId: undefined,
        }),
        expect.any(Symbol),
      );
    });
  });

  describe('when syncId is set but Tooltip is not present', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <BarChart width={800} height={400} data={PageData} syncId="my-sync-id">
        <Bar dataKey="uv" />
        {children}
      </BarChart>
    ));

    it('should select syncId from the state', () => {
      const { spy } = renderTestCase(selectSyncId);
      expectLastCalledWith(spy, 'my-sync-id');
    });

    it('should not send any sync events', () => {
      renderTestCase();
      expect(eventSpy).not.toHaveBeenCalled();
    });
  });

  describe('when syncId is not set and Tooltip is not present', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <BarChart width={800} height={400} data={PageData}>
        <Bar dataKey="uv" />
        {children}
      </BarChart>
    ));

    it('should select syncId from the state', () => {
      const { spy } = renderTestCase(selectSyncId);
      expectLastCalledWith(spy, undefined);
    });

    it('should not send any sync events', () => {
      renderTestCase();
      expect(eventSpy).not.toHaveBeenCalled();
    });
  });

  describe('when syncId is not set but Tooltip is present', () => {
    const renderTestCase = createSelectorTestCase(({ children }) => (
      <BarChart width={800} height={400} data={PageData}>
        <Bar dataKey="uv" />
        <Tooltip />
        {children}
      </BarChart>
    ));

    it('should select syncId from the state', () => {
      const { spy } = renderTestCase(selectSyncId);
      expectLastCalledWith(spy, undefined);
    });

    it('should not send any sync events', () => {
      renderTestCase();
      expect(eventSpy).not.toHaveBeenCalled();
    });
  });
});

describe('useBrushChartSynchronisation', () => {
  const flushRaf = () => {
    act(() => {
      vi.runOnlyPendingTimers();
    });
  };

  beforeEach(() => {
    mockGetBoundingClientRect({ width: 100, height: 100 });
  });

  it('should synchronise initial Brush startIndex and endIndex to a sibling chart mounted later', () => {
    const StaggeredCharts = ({ showSecond }: { showSecond: boolean }) => (
      <>
        <LineChart width={600} height={300} data={PageData} syncId="brush-initial-sync">
          <XAxis dataKey="name" />
          <Line dataKey="uv" isAnimationActive={false} />
          <Brush dataKey="name" startIndex={2} endIndex={4} />
        </LineChart>
        {showSecond && (
          <LineChart width={600} height={300} data={PageData} syncId="brush-initial-sync">
            <XAxis dataKey="name" />
            <Line dataKey="uv" isAnimationActive={false} />
          </LineChart>
        )}
      </>
    );

    const { container, rerender } = render(<StaggeredCharts showSecond={false} />);
    flushRaf();
    rerender(<StaggeredCharts showSecond />);
    flushRaf();

    const wrappers = container.querySelectorAll<HTMLElement>('.recharts-wrapper');
    expect(wrappers).toHaveLength(2);
    const secondChart = wrappers[1];
    expect(secondChart).toBeDefined();
    if (secondChart == null) {
      throw new Error('Expected second chart wrapper to be rendered');
    }

    expect(queryByText(secondChart, 'Page A')).not.toBeInTheDocument();
    expect(queryByText(secondChart, 'Page B')).not.toBeInTheDocument();
    expect(queryByText(secondChart, 'Page C')).toBeInTheDocument();
    expect(queryByText(secondChart, 'Page E')).toBeInTheDocument();
    expect(queryByText(secondChart, 'Page F')).not.toBeInTheDocument();
  });

  it('should clear cached Brush sync state when the source chart unmounts', () => {
    const { unmount } = render(
      <LineChart width={600} height={300} data={PageData} syncId="brush-cleanup-sync">
        <XAxis dataKey="name" />
        <Line dataKey="uv" isAnimationActive={false} />
        <Brush dataKey="name" startIndex={2} endIndex={4} />
      </LineChart>,
    );
    flushRaf();
    unmount();

    const { container } = render(
      <LineChart width={600} height={300} data={PageData} syncId="brush-cleanup-sync">
        <XAxis dataKey="name" />
        <Line dataKey="uv" isAnimationActive={false} />
      </LineChart>,
    );
    flushRaf();

    const chart = container.querySelector<HTMLElement>('.recharts-wrapper');
    expect(chart).not.toBeNull();
    if (chart == null) {
      throw new Error('Expected chart wrapper to be rendered');
    }

    expect(queryByText(chart, 'Page A')).toBeInTheDocument();
    expect(queryByText(chart, 'Page F')).toBeInTheDocument();
  });

  it('should preserve the surviving Brush cached range when the latest Brush unmounts', () => {
    const MultiBrushCharts = ({
      showSecondBrush,
      showThirdChart,
    }: {
      showSecondBrush: boolean;
      showThirdChart: boolean;
    }) => (
      <>
        <LineChart width={600} height={300} data={PageData} syncId="brush-multi-unmount-sync">
          <XAxis dataKey="name" />
          <Line dataKey="uv" isAnimationActive={false} />
          <Brush dataKey="name" startIndex={2} endIndex={4} />
        </LineChart>
        {showSecondBrush && (
          <LineChart width={600} height={300} data={PageData} syncId="brush-multi-unmount-sync">
            <XAxis dataKey="name" />
            <Line dataKey="uv" isAnimationActive={false} />
            <Brush dataKey="name" startIndex={2} endIndex={4} />
          </LineChart>
        )}
        {showThirdChart && (
          <LineChart width={600} height={300} data={PageData} syncId="brush-multi-unmount-sync">
            <XAxis dataKey="name" />
            <Line dataKey="uv" isAnimationActive={false} />
          </LineChart>
        )}
      </>
    );

    const { container, rerender } = render(<MultiBrushCharts showSecondBrush showThirdChart={false} />);
    flushRaf();
    rerender(<MultiBrushCharts showSecondBrush={false} showThirdChart={false} />);
    flushRaf();
    rerender(<MultiBrushCharts showSecondBrush={false} showThirdChart />);
    flushRaf();

    const wrappers = container.querySelectorAll<HTMLElement>('.recharts-wrapper');
    expect(wrappers).toHaveLength(2);
    const lateChart = wrappers[1];
    expect(lateChart).toBeDefined();
    if (lateChart == null) {
      throw new Error('Expected late-mounting chart wrapper to be rendered');
    }

    expect(queryByText(lateChart, 'Page A')).not.toBeInTheDocument();
    expect(queryByText(lateChart, 'Page B')).not.toBeInTheDocument();
    expect(queryByText(lateChart, 'Page C')).toBeInTheDocument();
    expect(queryByText(lateChart, 'Page E')).toBeInTheDocument();
    expect(queryByText(lateChart, 'Page F')).not.toBeInTheDocument();
  });

  it('should preserve the cached range when one of two Brushes in the same chart unmounts', () => {
    const SharedEmitterCharts = ({
      showSecondBrush,
      showLateChart,
    }: {
      showSecondBrush: boolean;
      showLateChart: boolean;
    }) => (
      <>
        <LineChart width={600} height={300} data={PageData} syncId="brush-shared-emitter-sync">
          <XAxis dataKey="name" />
          <Line dataKey="uv" isAnimationActive={false} />
          <Brush dataKey="name" startIndex={2} endIndex={4} />
          {showSecondBrush && <Brush dataKey="name" startIndex={2} endIndex={4} />}
        </LineChart>
        {showLateChart && (
          <LineChart width={600} height={300} data={PageData} syncId="brush-shared-emitter-sync">
            <XAxis dataKey="name" />
            <Line dataKey="uv" isAnimationActive={false} />
          </LineChart>
        )}
      </>
    );

    const { container, rerender } = render(<SharedEmitterCharts showSecondBrush showLateChart={false} />);
    flushRaf();
    rerender(<SharedEmitterCharts showSecondBrush={false} showLateChart={false} />);
    flushRaf();
    rerender(<SharedEmitterCharts showSecondBrush={false} showLateChart />);
    flushRaf();

    const wrappers = container.querySelectorAll<HTMLElement>('.recharts-wrapper');
    expect(wrappers).toHaveLength(2);
    const lateChart = wrappers[1];
    expect(lateChart).toBeDefined();
    if (lateChart == null) {
      throw new Error('Expected late-mounting chart wrapper to be rendered');
    }

    expect(queryByText(lateChart, 'Page A')).not.toBeInTheDocument();
    expect(queryByText(lateChart, 'Page B')).not.toBeInTheDocument();
    expect(queryByText(lateChart, 'Page C')).toBeInTheDocument();
    expect(queryByText(lateChart, 'Page E')).toBeInTheDocument();
    expect(queryByText(lateChart, 'Page F')).not.toBeInTheDocument();
  });

  it('should reapply the cached Brush range when a late chart receives its data after mount', () => {
    const DeferredDataCharts = ({ lateChartData }: { lateChartData: typeof PageData | undefined }) => (
      <>
        <LineChart width={600} height={300} data={PageData} syncId="brush-deferred-data-sync">
          <XAxis dataKey="name" />
          <Line dataKey="uv" isAnimationActive={false} />
          <Brush dataKey="name" startIndex={2} endIndex={4} />
        </LineChart>
        <LineChart width={600} height={300} data={lateChartData} syncId="brush-deferred-data-sync">
          <XAxis dataKey="name" />
          <Line dataKey="uv" isAnimationActive={false} />
        </LineChart>
      </>
    );

    const { container, rerender } = render(<DeferredDataCharts lateChartData={undefined} />);
    flushRaf();
    rerender(<DeferredDataCharts lateChartData={PageData} />);
    flushRaf();

    const wrappers = container.querySelectorAll<HTMLElement>('.recharts-wrapper');
    expect(wrappers).toHaveLength(2);
    const lateChart = wrappers[1];
    expect(lateChart).toBeDefined();
    if (lateChart == null) {
      throw new Error('Expected late chart wrapper to be rendered');
    }

    expect(queryByText(lateChart, 'Page A')).not.toBeInTheDocument();
    expect(queryByText(lateChart, 'Page B')).not.toBeInTheDocument();
    expect(queryByText(lateChart, 'Page C')).toBeInTheDocument();
    expect(queryByText(lateChart, 'Page E')).toBeInTheDocument();
    expect(queryByText(lateChart, 'Page F')).not.toBeInTheDocument();
  });

  it('should not replay a cached sibling range over a controlled Brush when chart data changes', () => {
    const ControlledBrushCharts = ({ chartData }: { chartData: typeof PageData }) => (
      <>
        <LineChart width={600} height={300} data={chartData} syncId="brush-controlled-data-sync">
          <XAxis dataKey="name" />
          <Line dataKey="uv" isAnimationActive={false} />
          <Brush dataKey="name" startIndex={2} endIndex={4} />
        </LineChart>
        <LineChart width={600} height={300} data={PageData} syncId="brush-controlled-data-sync">
          <XAxis dataKey="name" />
          <Line dataKey="uv" isAnimationActive={false} />
          <Brush dataKey="name" startIndex={0} endIndex={5} />
        </LineChart>
      </>
    );

    const { container, rerender } = render(<ControlledBrushCharts chartData={PageData} />);
    flushRaf();
    rerender(<ControlledBrushCharts chartData={[...PageData]} />);
    flushRaf();

    const wrappers = container.querySelectorAll<HTMLElement>('.recharts-wrapper');
    expect(wrappers).toHaveLength(2);
    const controlledChart = wrappers[0];
    expect(controlledChart).toBeDefined();
    if (controlledChart == null) {
      throw new Error('Expected controlled chart wrapper to be rendered');
    }

    expect(queryByText(controlledChart, 'Page A')).not.toBeInTheDocument();
    expect(queryByText(controlledChart, 'Page B')).not.toBeInTheDocument();
    expect(queryByText(controlledChart, 'Page C')).toBeInTheDocument();
    expect(queryByText(controlledChart, 'Page E')).toBeInTheDocument();
    expect(queryByText(controlledChart, 'Page F')).not.toBeInTheDocument();
  });

  it('should replay only the uncontrolled endpoint when a controlled Brush sets only startIndex', () => {
    const PartiallyControlledBrushCharts = ({ chartData }: { chartData: typeof PageData }) => (
      <>
        <LineChart width={600} height={300} data={chartData} syncId="brush-partially-controlled-sync">
          <XAxis dataKey="name" />
          <Line dataKey="uv" isAnimationActive={false} />
          <Brush dataKey="name" startIndex={2} />
        </LineChart>
        <LineChart width={600} height={300} data={PageData} syncId="brush-partially-controlled-sync">
          <XAxis dataKey="name" />
          <Line dataKey="uv" isAnimationActive={false} />
          <Brush dataKey="name" startIndex={0} endIndex={4} />
        </LineChart>
      </>
    );

    const { container, rerender } = render(<PartiallyControlledBrushCharts chartData={PageData} />);
    flushRaf();
    rerender(<PartiallyControlledBrushCharts chartData={[...PageData]} />);
    flushRaf();

    const wrappers = container.querySelectorAll<HTMLElement>('.recharts-wrapper');
    expect(wrappers).toHaveLength(2);
    const controlledChart = wrappers[0];
    expect(controlledChart).toBeDefined();
    if (controlledChart == null) {
      throw new Error('Expected controlled chart wrapper to be rendered');
    }

    expect(queryByText(controlledChart, 'Page A')).not.toBeInTheDocument();
    expect(queryByText(controlledChart, 'Page B')).not.toBeInTheDocument();
    expect(queryByText(controlledChart, 'Page C')).toBeInTheDocument();
    expect(queryByText(controlledChart, 'Page E')).toBeInTheDocument();
    expect(queryByText(controlledChart, 'Page F')).not.toBeInTheDocument();
  });

  it('should not replay an uncontrolled endpoint that would invert a partially controlled Brush range', () => {
    const InvertedRangeBrushCharts = ({ chartData }: { chartData: typeof PageData }) => (
      <>
        <LineChart width={600} height={300} data={chartData} syncId="brush-inverted-range-sync">
          <XAxis dataKey="name" />
          <Line dataKey="uv" isAnimationActive={false} />
          <Brush dataKey="name" startIndex={4} />
        </LineChart>
        <LineChart width={600} height={300} data={PageData} syncId="brush-inverted-range-sync">
          <XAxis dataKey="name" />
          <Line dataKey="uv" isAnimationActive={false} />
          <Brush dataKey="name" startIndex={0} endIndex={2} />
        </LineChart>
      </>
    );

    const { container, rerender } = render(<InvertedRangeBrushCharts chartData={PageData} />);
    flushRaf();
    rerender(<InvertedRangeBrushCharts chartData={[...PageData]} />);
    flushRaf();

    const wrappers = container.querySelectorAll<HTMLElement>('.recharts-wrapper');
    expect(wrappers).toHaveLength(2);
    const controlledChart = wrappers[0];
    expect(controlledChart).toBeDefined();
    if (controlledChart == null) {
      throw new Error('Expected controlled chart wrapper to be rendered');
    }

    expect(queryByText(controlledChart, 'Page A')).not.toBeInTheDocument();
    expect(queryByText(controlledChart, 'Page C')).not.toBeInTheDocument();
    expect(queryByText(controlledChart, 'Page E')).toBeInTheDocument();
    expect(queryByText(controlledChart, 'Page F')).toBeInTheDocument();
  });
});
