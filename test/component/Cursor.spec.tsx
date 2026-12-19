import React from 'react';
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import {
  Bar,
  BarChart,
  ComposedChart,
  Line,
  LineChart,
  RadialBar,
  RadialBarChart,
  Tooltip,
  XAxis,
  YAxis,
} from '../../src';
import { Cursor, CursorConnectedProps, CursorInternal, CursorProps } from '../../src/component/Cursor';
import { assertNotNull } from '../helper/assertNotNull';
import { RechartsRootState } from '../../src/state/store';
import { RechartsStoreProvider } from '../../src/state/RechartsStoreProvider';
import { arrayTooltipSearcher } from '../../src/state/optionsSlice';
import { produceState } from '../helper/produceState';
import { emptyOffset } from '../helper/offsetHelpers';
import { TooltipPayload } from '../../src/state/tooltipSlice';

const defaultProps: CursorProps = {
  cursor: true,
  tooltipEventType: 'axis',
  coordinate: undefined,
  payload: [],
  index: '0',
};

const baseCoord = {
  x: 0,
  y: 0,
};

const connectedProps: CursorConnectedProps = {
  chartName: '',
  layout: 'vertical',
  offset: emptyOffset,
  tooltipAxisBandSize: 0,
  tooltipAxisScaleType: undefined,
  ...defaultProps,
};

const preloadedState: Partial<RechartsRootState> = {
  options: {
    chartName: 'LineChart',
    tooltipPayloadSearcher: arrayTooltipSearcher,
    eventEmitter: undefined,
    defaultTooltipEventType: 'axis',
  },
};

const preloadedRadialState: Partial<RechartsRootState> = produceState(draft => {
  draft.layout.layoutType = 'radial';
  draft.layout.margin = { top: 11, right: 22, bottom: 33, left: 4 };
  draft.tooltip.itemInteraction.hover.active = true;
});

describe('Cursor', () => {
  describe('Internal component', () => {
    it('should render a custom cursor', () => {
      function MyCustomCursor() {
        return <p>I am a cursor.</p>;
      }
      const props: CursorConnectedProps = {
        ...connectedProps,
        cursor: <MyCustomCursor />,
        coordinate: baseCoord,
      };
      const { getByText } = render(
        <svg width={100} height={100}>
          <CursorInternal {...props} />
        </svg>,
      );
      expect(getByText('I am a cursor.')).toBeVisible();
    });

    it('should render rectangle cursor when the tooltip axis has a band scale', () => {
      const props: CursorConnectedProps = {
        layout: 'horizontal',
        ...defaultProps,
        tooltipAxisBandSize: 1,
        tooltipAxisScaleType: 'band',
        chartName: 'ComposedChart',
        offset: emptyOffset,
        coordinate: baseCoord,
      };
      const { container } = render(
        <svg width={100} height={100}>
          <CursorInternal {...props} />
        </svg>,
      );
      const cursor = container.querySelector('.recharts-rectangle');
      assertNotNull(cursor);
      expect(cursor).toBeVisible();
    });

    it('should render sector cursor for radial layout charts', () => {
      const coordinate = { endAngle: 2, radius: 1, startAngle: 1, x: 0, y: 0 };
      const props: CursorConnectedProps = {
        chartName: '',
        offset: emptyOffset,
        tooltipAxisBandSize: 0,
        tooltipAxisScaleType: 'band',
        ...defaultProps,
        layout: 'radial',
        coordinate: {
          endAngle: 2,
          radius: 1,
          startAngle: 1,
          x: 0,
          y: 0,
        },
      };
      const { container } = render(
        <svg width={100} height={100}>
          <CursorInternal {...props} coordinate={coordinate} zIndex={0} />
        </svg>,
      );
      const cursor = container.querySelector('.recharts-sector');
      assertNotNull(cursor);
      expect(cursor).toBeVisible();
    });

    it.each(['point', 'linear', undefined] as const)(
      'should render curve cursor when the tooltip axis scale is %s',
      tooltipAxisScaleType => {
        const props: CursorConnectedProps = {
          layout: 'horizontal',
          ...defaultProps,
          tooltipAxisBandSize: 0,
          tooltipAxisScaleType,
          chartName: 'BarChart',
          offset: emptyOffset,
          coordinate: baseCoord,
        };
        const { container } = render(
          <svg width={100} height={100}>
            <CursorInternal {...props} />
          </svg>,
        );
        expect(container.querySelector('.recharts-rectangle')).toBeNull();
        assertNotNull(container.querySelector('.recharts-curve'));
      },
    );
  });

  describe('in a rendered chart', () => {
    const data = [
      { name: 'a', value: 10 },
      { name: 'b', value: 20 },
      { name: 'c', value: 30 },
    ];

    function getCursor(container: Element): Element {
      const cursor = container.querySelector('.recharts-tooltip-cursor');
      assertNotNull(cursor);
      return cursor;
    }

    it('should render a band cursor in a BarChart with a categorical axis', () => {
      const { container } = render(
        <BarChart width={300} height={200} data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Bar dataKey="value" />
          <Tooltip defaultIndex={1} />
        </BarChart>,
      );
      expect(getCursor(container)).toHaveClass('recharts-rectangle');
    });

    it('should render a band cursor in a ComposedChart with a Bar', () => {
      const { container } = render(
        <ComposedChart width={300} height={200} data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Bar dataKey="value" />
          <Line dataKey="value" />
          <Tooltip defaultIndex={1} />
        </ComposedChart>,
      );
      const cursor = getCursor(container);
      expect(cursor).toHaveClass('recharts-rectangle');
      expect(Number(cursor.getAttribute('width'))).toBeGreaterThan(0);
    });

    it('should render a band cursor in a vertical ComposedChart with a Bar', () => {
      const { container } = render(
        <ComposedChart width={300} height={200} data={data} layout="vertical">
          <XAxis type="number" />
          <YAxis type="category" dataKey="name" />
          <Bar dataKey="value" />
          <Tooltip defaultIndex={1} />
        </ComposedChart>,
      );
      const cursor = getCursor(container);
      expect(cursor).toHaveClass('recharts-rectangle');
      expect(Number(cursor.getAttribute('height'))).toBeGreaterThan(0);
    });

    it('should render a line cursor in a ComposedChart without a Bar', () => {
      const { container } = render(
        <ComposedChart width={300} height={200} data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Line dataKey="value" />
          <Tooltip defaultIndex={1} />
        </ComposedChart>,
      );
      expect(getCursor(container)).toHaveClass('recharts-curve');
    });

    it('should render a line cursor in a LineChart with a Bar, because its axis has a point scale', () => {
      const { container } = render(
        <LineChart width={300} height={200} data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Bar dataKey="value" />
          <Tooltip defaultIndex={1} />
        </LineChart>,
      );
      expect(getCursor(container)).toHaveClass('recharts-curve');
    });

    it('should render a band cursor in a LineChart whose axis has an explicit band scale', () => {
      const { container } = render(
        <LineChart width={300} height={200} data={data}>
          <XAxis dataKey="name" scale="band" />
          <YAxis />
          <Line dataKey="value" />
          <Tooltip defaultIndex={1} />
        </LineChart>,
      );
      expect(getCursor(container)).toHaveClass('recharts-rectangle');
    });

    it('should render a line cursor in a BarChart with a numerical axis', () => {
      const { container } = render(
        <BarChart
          width={300}
          height={200}
          data={[
            { x: 1, y: 10 },
            { x: 2, y: 20 },
            { x: 3, y: 30 },
          ]}
        >
          <XAxis dataKey="x" type="number" />
          <YAxis />
          <Bar dataKey="y" />
          <Tooltip defaultIndex={1} />
        </BarChart>,
      );
      expect(getCursor(container)).toHaveClass('recharts-curve');
    });

    it('should render a sector cursor in a RadialBarChart', () => {
      const { container } = render(
        <RadialBarChart width={300} height={300} data={data}>
          <RadialBar dataKey="value" />
          <Tooltip defaultIndex={1} />
        </RadialBarChart>,
      );
      expect(getCursor(container)).toHaveClass('recharts-sector');
    });
  });

  describe('Connected component', () => {
    it('should render curve cursor by default', () => {
      const { container } = render(
        <RechartsStoreProvider preloadedState={preloadedState}>
          <svg width={100} height={100}>
            <Cursor {...defaultProps} coordinate={baseCoord} zIndex={0} />
          </svg>
        </RechartsStoreProvider>,
      );
      const cursor = container.querySelector('.recharts-curve');
      assertNotNull(cursor);
      expect(cursor).toBeVisible();
    });

    it('should render a custom cursor', () => {
      function MyCustomCursor() {
        return <p>I am a cursor.</p>;
      }
      const props: CursorProps = {
        ...defaultProps,
        cursor: <MyCustomCursor />,
        coordinate: baseCoord,
      };
      const { getByText } = render(
        <RechartsStoreProvider preloadedState={preloadedState}>
          <svg width={100} height={100}>
            <Cursor {...props} zIndex={0} />
          </svg>
        </RechartsStoreProvider>,
      );
      expect(getByText('I am a cursor.')).toBeVisible();
    });

    it('should render cross cursor for scatter chart', () => {
      const preloadedScatterState: Partial<RechartsRootState> = produceState(draft => {
        draft.options.chartName = 'ScatterChart';
        draft.options.tooltipPayloadSearcher = arrayTooltipSearcher;
        draft.tooltip.itemInteraction.hover.active = true;
      });
      const { container } = render(
        <RechartsStoreProvider preloadedState={preloadedScatterState}>
          <svg width={100} height={100}>
            <Cursor {...defaultProps} coordinate={baseCoord} zIndex={0} />
          </svg>
        </RechartsStoreProvider>,
      );
      const cursor = container.querySelector('.recharts-cross');
      assertNotNull(cursor);
      expect(cursor).toBeVisible();
    });

    it('should render sector cursor for radial layout charts', () => {
      const coordinate = { endAngle: 2, radius: 1, startAngle: 1, x: 0, y: 0 };
      const payload: TooltipPayload = [{ value: 'test', name: 'test', graphicalItemId: 'foo' }];
      const { container } = render(
        <RechartsStoreProvider preloadedState={preloadedRadialState}>
          <svg width={100} height={100}>
            <Cursor {...defaultProps} coordinate={coordinate} payload={payload} zIndex={0} />
          </svg>
        </RechartsStoreProvider>,
      );
      const cursor = container.querySelector('.recharts-sector');
      assertNotNull(cursor);
      expect(cursor).toBeVisible();
    });
  });
});
