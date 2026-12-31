import React from 'react';
import { fireEvent } from '@testing-library/react';
import { beforeEach, describe, expect, it, Mock, vi } from 'vitest';
import { Customized, SunburstChart, SunburstData, Tooltip } from '../../src';
import { exampleSunburstData } from '../_data';
import { getPieSectorAngles } from '../helper/expectPieSectors';
import { useChartHeight, useChartWidth, useViewBox } from '../../src/context/chartLayoutContext';
import { useAppSelector } from '../../src/state/hooks';
import { sunburstChartMouseHoverTooltipSelector } from '../component/Tooltip/tooltipMouseHoverSelectors';
import { assertNotNull } from '../helper/assertNotNull';

import { useClipPathId } from '../../src/container/ClipPathProvider';
import { rechartsTestRender } from '../helper/createSelectorTestCase';
import { userEventSetup } from '../helper/userEventSetup';
import { expectLastCalledWith } from '../helper/expectLastCalledWith';
import { TooltipInteractionState } from '../../src/state/tooltipSlice';
import { mockGetBoundingClientRect } from '../helper/mockGetBoundingClientRect';
import {
  expectTooltipCoordinate,
  expectTooltipNotVisible,
  expectTooltipPayload,
} from '../component/Tooltip/tooltipTestHelpers';

describe('<Sunburst />', () => {
  it('renders each sector in order under the correct category', () => {
    const { container } = rechartsTestRender(<SunburstChart width={500} height={500} data={exampleSunburstData} />);

    const sectors = container.querySelectorAll('.recharts-sector');

    expect(sectors[0]).toHaveAttribute('fill', '#264653');
    expect(sectors[1]).toHaveAttribute('fill', '#264653');
    expect(sectors[2]).toHaveAttribute('fill', '#2a9d8f');
    expect(sectors[3]).toHaveAttribute('fill', '#2a9d8f');
    expect(sectors[4]).toHaveAttribute('fill', '#e9c46a');
  });

  it('fires callbacks upon hover and click events', async () => {
    const user = userEventSetup();
    const onMouseEnter = vi.fn();
    const onMouseLeave = vi.fn();
    const onClick = vi.fn();

    const { container } = rechartsTestRender(
      <SunburstChart
        width={500}
        height={500}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        data={exampleSunburstData}
      />,
    );
    const sector = container.querySelectorAll('.recharts-sector')[0];

    await user.hover(sector);
    expect(onMouseEnter).toHaveBeenCalled();
    expectLastCalledWith(
      onMouseEnter,
      {
        name: 'Child1',
        fill: '#264653',
        value: 30,
        children: [
          {
            name: 'third child',
            value: 10,
          },
        ],
        tooltipIndex: '[0]',
      },
      expect.any(Object),
    );

    await user.unhover(sector);
    expect(onMouseLeave).toHaveBeenCalled();
    expectLastCalledWith(
      onMouseLeave,
      {
        name: 'Child1',
        fill: '#264653',
        value: 30,
        children: [
          {
            name: 'third child',
            value: 10,
          },
        ],
        tooltipIndex: '[0]',
      },
      expect.any(Object),
    );

    await user.click(sector);
    expect(onClick).toHaveBeenCalled();
    // click doesn't add the original event, not sure why?
    expectLastCalledWith(onClick, {
      name: 'Child1',
      fill: '#264653',
      value: 30,
      children: [
        {
          name: 'third child',
          value: 10,
        },
      ],
      tooltipIndex: '[0]',
    });
  });

  describe('startAngle and endAngle', () => {
    const halvesData = {
      name: 'Root',
      value: 100,
      children: [
        { name: 'A', value: 50 },
        { name: 'B', value: 50 },
      ],
    };

    it.each([
      {
        startAngle: 0,
        endAngle: 360,
        expected: [
          { startAngle: 0, endAngle: 180 },
          { startAngle: 180, endAngle: 0 },
        ],
      },
      {
        startAngle: 90,
        endAngle: 270,
        expected: [
          { startAngle: 90, endAngle: 180 },
          { startAngle: 180, endAngle: 270 },
        ],
      },
      {
        startAngle: 180,
        endAngle: 360,
        expected: [
          { startAngle: 180, endAngle: 270 },
          { startAngle: 270, endAngle: 0 },
        ],
      },
      {
        startAngle: 90,
        endAngle: -270,
        expected: [
          { startAngle: 90, endAngle: 270 },
          { startAngle: 270, endAngle: 90 },
        ],
      },
    ])(
      'should fit the sectors between startAngle=$startAngle and endAngle=$endAngle',
      ({ startAngle, endAngle, expected }) => {
        const { container } = rechartsTestRender(
          <SunburstChart width={500} height={500} data={halvesData} startAngle={startAngle} endAngle={endAngle} />,
        );

        const sectors = Array.from(container.querySelectorAll('.recharts-sector'));

        expect(getPieSectorAngles(sectors)).toEqual(expected);
      },
    );
  });

  it('does not call touch event callbacks', async () => {
    const onTouchMove = vi.fn();
    const onTouchEnd = vi.fn();

    const { container } = rechartsTestRender(
      <SunburstChart
        width={500}
        height={500}
        // @ts-expect-error typescript is correct here - indeed SunburstChart does not fire touch events
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        data={exampleSunburstData}
      />,
    );
    const sector = container.querySelectorAll('.recharts-sector')[0];

    fireEvent.touchMove(sector, { touches: [{ clientX: 200, clientY: 200 }] });
    expect(onTouchMove).not.toHaveBeenCalled();
  });

  describe('SunburstChart layout context', () => {
    it('should provide viewBox but not clipPathId', () => {
      const clipPathSpy = vi.fn();
      const viewBoxSpy = vi.fn();
      const Comp = (): null => {
        clipPathSpy(useClipPathId());
        viewBoxSpy(useViewBox());
        return null;
      };
      rechartsTestRender(
        <SunburstChart width={100} height={50} data={exampleSunburstData}>
          <Customized component={<Comp />} />
        </SunburstChart>,
      );

      expect(clipPathSpy).toHaveBeenLastCalledWith(undefined);
      expect(viewBoxSpy).toHaveBeenLastCalledWith({ x: 0, y: 0, width: 100, height: 50 });
      expect(viewBoxSpy).toHaveBeenCalledTimes(2);
    });

    it('should set width and height in context', () => {
      const widthSpy = vi.fn();
      const heightSpy = vi.fn();
      const Comp = (): null => {
        widthSpy(useChartWidth());
        heightSpy(useChartHeight());
        return null;
      };
      rechartsTestRender(
        <SunburstChart width={100} height={50} data={exampleSunburstData}>
          <Customized component={<Comp />} />
        </SunburstChart>,
      );
      expect(widthSpy).toHaveBeenLastCalledWith(100);
      expect(heightSpy).toHaveBeenLastCalledWith(50);
      expect(widthSpy).toHaveBeenCalledTimes(2);
      expect(heightSpy).toHaveBeenCalledTimes(2);
    });
  });

  describe('tooltip state', () => {
    it('should start with tooltip inactive, and activate it on hover and click on a link', () => {
      const tooltipStateSpy: Mock<
        (state: { click: TooltipInteractionState; hover: TooltipInteractionState } | undefined) => void
      > = vi.fn();
      const Comp = (): null => {
        tooltipStateSpy(useAppSelector(state => state.tooltip.itemInteraction));
        return null;
      };
      const { container } = rechartsTestRender(
        <SunburstChart width={1000} height={500} data={exampleSunburstData}>
          <Customized component={<Comp />} />
        </SunburstChart>,
      );
      expect(tooltipStateSpy).toHaveBeenLastCalledWith({
        click: {
          active: false,
          index: null,
          dataKey: undefined,
          coordinate: undefined,
        },
        hover: {
          active: false,
          index: null,
          dataKey: undefined,
          coordinate: undefined,
        },
      });
      expect(tooltipStateSpy).toHaveBeenCalledTimes(1);

      const tooltipTriggerElement = container.querySelector(sunburstChartMouseHoverTooltipSelector);
      assertNotNull(tooltipTriggerElement);

      fireEvent.mouseOver(tooltipTriggerElement, { clientX: 200, clientY: 200 });

      expectLastCalledWith(tooltipStateSpy, {
        click: {
          active: false,
          index: null,
          dataKey: undefined,
          coordinate: undefined,
          graphicalItemId: undefined,
        },
        hover: {
          active: true,
          index: '[0]',
          dataKey: 'value',
          graphicalItemId: expect.stringMatching(/^recharts-sunburst-.+/),
          coordinate: {
            x: expect.closeTo(548.98, 2),
            y: expect.closeTo(182.58, 2),
          },
        },
      });
      expect(tooltipStateSpy).toHaveBeenCalledTimes(2);

      fireEvent.click(tooltipTriggerElement);

      expectLastCalledWith(tooltipStateSpy, {
        click: {
          active: true,
          coordinate: {
            x: expect.closeTo(548.98, 2),
            y: expect.closeTo(182.58, 2),
          },
          dataKey: 'value',
          index: '[0]',
          graphicalItemId: expect.stringMatching(/^recharts-sunburst-.+/),
        },
        hover: {
          active: true,
          coordinate: {
            x: expect.closeTo(548.98, 2),
            y: expect.closeTo(182.58, 2),
          },
          dataKey: 'value',
          index: '[0]',
          graphicalItemId: expect.stringMatching(/^recharts-sunburst-.+/),
        },
      });
      expect(tooltipStateSpy).toHaveBeenCalledTimes(3);

      fireEvent.mouseLeave(tooltipTriggerElement);

      expectLastCalledWith(tooltipStateSpy, {
        click: {
          active: true,
          coordinate: {
            x: expect.closeTo(548.98, 2),
            y: expect.closeTo(182.58, 2),
          },
          dataKey: 'value',
          index: '[0]',
          graphicalItemId: expect.stringMatching(/^recharts-sunburst-.+/),
        },
        hover: {
          active: false,
          index: '[0]',
          dataKey: 'value',
          coordinate: {
            x: expect.closeTo(548.98, 2),
            y: expect.closeTo(182.58, 2),
          },
          graphicalItemId: expect.stringMatching(/^recharts-sunburst-.+/),
        },
      });
      expect(tooltipStateSpy).toHaveBeenCalledTimes(4);
    });
  });

  describe('tooltip coordinate resolved from defaultIndex', () => {
    /*
     * jsdom reports a zero-sized tooltip which Tooltip reads as "do not show me",
     * so the bounding rect has to be mocked before the tooltip is expected to be visible.
     */
    beforeEach(() => {
      mockGetBoundingClientRect({ width: 10, height: 10 });
    });

    it('should show the tooltip at the sector position when defaultIndex is the tooltip index of a first ring node', () => {
      const { container } = rechartsTestRender(
        <SunburstChart width={400} height={400} data={exampleSunburstData}>
          <Tooltip defaultIndex="[0]" />
        </SunburstChart>,
      );

      expectTooltipPayload(container, '', ['Child1 : 30']);
      /*
       * The chart is 400x400 so cx, cy are 200, 200. The first ring node covers 30 % of the circle
       * from angle 0, so its middle is at 54 degrees. The ring thickness is (200 - 50) / 3 = 50,
       * so the coordinate is 50 + 50 / 2 = 75 away from the center, plus the tooltip offset of 10.
       */
      expectTooltipCoordinate(container, { x: 254.08, y: 149.32 });
    });

    it('should show the tooltip at the sector position when defaultIndex is the tooltip index of a nested node', () => {
      const { container } = rechartsTestRender(
        <SunburstChart width={400} height={400} data={exampleSunburstData}>
          <Tooltip defaultIndex="[0]children[0]" />
        </SunburstChart>,
      );

      expectTooltipPayload(container, '', ['third child : 10']);
      // The second ring starts at 50 + 50 + 2 so its middle is 127 away from the center. The node covers 0 to 36 degrees.
      expectTooltipCoordinate(container, { x: 330.78, y: 170.75 });
    });

    it('should show the tooltip in the middle of the rendered sector when the chart sweeps more than a full circle', () => {
      const { container } = rechartsTestRender(
        <SunburstChart
          width={400}
          height={400}
          startAngle={0}
          endAngle={540}
          data={{ name: 'Root', value: 100, children: [{ name: 'A', value: 100 }] }}
        >
          <Tooltip defaultIndex="[0]" />
        </SunburstChart>,
      );

      // Sector stops after a full circle, so its middle is at 180 degrees and not at 270. The ring is 75 thick, so 87.5 from the center.
      expectTooltipCoordinate(container, { x: 122.5, y: 210 });
    });

    it('should not show the tooltip when defaultIndex does not match any node', () => {
      const { container } = rechartsTestRender(
        <SunburstChart width={400} height={400} data={exampleSunburstData}>
          <Tooltip defaultIndex="[9]" />
        </SunburstChart>,
      );

      expectTooltipNotVisible(container);
    });
  });

  describe('with repeated node names', () => {
    const duplicateNameData: SunburstData = {
      name: 'Root',
      value: 100,
      children: [
        {
          name: 'A',
          value: 50,
          children: [{ name: 'shared', value: 25 }],
        },
        {
          name: 'B',
          value: 50,
          children: [{ name: 'shared', value: 25 }],
        },
      ],
    };

    /*
     * Sectors are rendered depth first, so these are: A, A/shared, B, B/shared.
     * Two of them are named `shared` which used to collide both in the React key and in
     * the map of tooltip positions.
     */
    it('should render each sector with its own key and give each of them its own coordinate', () => {
      const coordinateSpy: Mock<(coordinate: TooltipInteractionState['coordinate']) => void> = vi.fn();
      const Comp = (): null => {
        coordinateSpy(useAppSelector(state => state.tooltip.itemInteraction.hover.coordinate));
        return null;
      };
      const { container } = rechartsTestRender(
        <SunburstChart width={400} height={400} data={duplicateNameData}>
          <Customized component={<Comp />} />
        </SunburstChart>,
      );

      const sectors = container.querySelectorAll('.recharts-sector');
      expect(sectors).toHaveLength(4);

      const hoverCoordinates: TooltipInteractionState['coordinate'][] = [];
      sectors.forEach(sector => {
        fireEvent.mouseEnter(sector);
        expectLastCalledWith(coordinateSpy, expect.anything());
        hoverCoordinates.push(coordinateSpy.mock.lastCall?.[0]);
      });

      // A covers the upper half of the first ring, A/shared the first quarter of the second ring
      expect(hoverCoordinates[0]).toEqual({ x: expect.closeTo(200), y: expect.closeTo(125) });
      expect(hoverCoordinates[1]).toEqual({ x: expect.closeTo(289.8), y: expect.closeTo(110.2) });
      /*
       * B and B/shared are half a circle away which is where the two `shared` sectors used to
       * collapse onto the same position.
       */
      expect(hoverCoordinates[3]).not.toEqual(hoverCoordinates[1]);
      expect(new Set(hoverCoordinates.map(coordinate => `${coordinate?.x},${coordinate?.y}`)).size).toBe(4);
    });
  });

  describe('nodes without a value', () => {
    const valuesOnLeavesOnly: SunburstData = {
      name: 'Root',
      children: [
        {
          name: 'A',
          children: [
            { name: 'A1', value: 30 },
            { name: 'A2', value: 10 },
          ],
        },
        { name: 'B', value: 40 },
        { name: 'C', value: 20 },
      ],
    };

    const innerNodeWithoutValue: SunburstData = { ...valuesOnLeavesOnly, value: 100 };

    // Sectors are rendered depth first: A, A1, A2, B, C
    const expectedAngles = [
      { startAngle: 0, endAngle: 144 },
      { startAngle: 0, endAngle: 108 },
      { startAngle: 108, endAngle: 144 },
      { startAngle: 144, endAngle: 288 },
      { startAngle: 288, endAngle: 0 },
    ];

    it.each([
      { description: 'the root', data: valuesOnLeavesOnly },
      { description: 'an inner node', data: innerNodeWithoutValue },
    ])('should size the sector by the sum of its children when $description has no value', ({ data }) => {
      const { container } = rechartsTestRender(<SunburstChart width={400} height={400} data={data} />);

      const sectors = Array.from(container.querySelectorAll('.recharts-sector'));

      expect(sectors).toHaveLength(5);
      sectors.forEach(sector => expect(sector.getAttribute('d')).not.toContain('NaN'));
      expect(getPieSectorAngles(sectors)).toEqual(expectedAngles);
    });

    it('should size the sectors by the sum of the children when the root value is NaN', () => {
      const { container } = rechartsTestRender(
        <SunburstChart width={400} height={400} data={{ ...valuesOnLeavesOnly, value: NaN }} />,
      );

      const sectors = Array.from(container.querySelectorAll('.recharts-sector'));

      expect(sectors).toHaveLength(5);
      expect(getPieSectorAngles(sectors)).toEqual(expectedAngles);
    });

    const leavesWithoutFiniteValue: ReadonlyArray<{ description: string; leaf: SunburstData }> = [
      { description: 'without a value', leaf: { name: 'B' } },
      { description: 'with a value of NaN', leaf: { name: 'B', value: NaN } },
      { description: 'with a value of Infinity', leaf: { name: 'B', value: Infinity } },
      // @ts-expect-error data from an untyped source can hold a string that is not a number
      { description: 'with a value that is not a number', leaf: { name: 'B', value: 'abc' } },
    ];

    it.each(leavesWithoutFiniteValue)(
      'should draw no sector for a leaf $description and keep its later siblings in place',
      ({ leaf }) => {
        const data: SunburstData = {
          name: 'Root',
          value: 100,
          children: [{ name: 'A', value: 40 }, leaf, { name: 'C', value: 60 }],
        };
        const { container } = rechartsTestRender(<SunburstChart width={400} height={400} data={data} />);

        const sectors = Array.from(container.querySelectorAll('.recharts-sector'));

        expect(sectors).toHaveLength(2);
        sectors.forEach(sector => expect(sector.getAttribute('d')).not.toContain('NaN'));
        expect(getPieSectorAngles(sectors)).toEqual([
          { startAngle: 0, endAngle: 144 },
          { startAngle: 144, endAngle: 0 },
        ]);
      },
    );

    it.each([
      {
        description: 'the root value is 0',
        data: {
          name: 'Root',
          value: 0,
          children: [
            { name: 'A', value: 0 },
            { name: 'B', value: 0 },
          ],
        },
      },
      {
        description: 'the root has no value and all its children are 0',
        data: {
          name: 'Root',
          children: [
            { name: 'A', value: 0 },
            { name: 'B', value: 0 },
          ],
        },
      },
    ])('should render no sectors when $description', ({ data }) => {
      const { container } = rechartsTestRender(<SunburstChart width={400} height={400} data={data} />);

      expect(container.querySelectorAll('.recharts-sector')).toHaveLength(0);
    });

    it('should show the sum of the children in the label of a node without a value', () => {
      const { container } = rechartsTestRender(<SunburstChart width={400} height={400} data={valuesOnLeavesOnly} />);

      const labels = Array.from(container.querySelectorAll('.recharts-label-list text'));

      expect(labels.map(label => label.textContent)).toEqual(['40', '30', '10', '40', '20']);
    });

    it('should show the sum of the children in the tooltip of a node without a value', () => {
      mockGetBoundingClientRect({ width: 10, height: 10 });
      const { container } = rechartsTestRender(
        <SunburstChart width={400} height={400} data={valuesOnLeavesOnly}>
          <Tooltip defaultIndex="[0]" />
        </SunburstChart>,
      );

      expectTooltipPayload(container, '', ['A : 40']);
    });

    it('should pass the sum of the children to the event handlers of a node without a value', async () => {
      const user = userEventSetup();
      const onMouseEnter = vi.fn();
      const onMouseLeave = vi.fn();
      const onClick = vi.fn();
      const { container } = rechartsTestRender(
        <SunburstChart
          width={400}
          height={400}
          data={valuesOnLeavesOnly}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          onClick={onClick}
        />,
      );
      const expectedNode = {
        name: 'A',
        value: 40,
        children: [
          { name: 'A1', value: 30 },
          { name: 'A2', value: 10 },
        ],
        tooltipIndex: '[0]',
      };
      const sector = container.querySelectorAll('.recharts-sector')[0];

      await user.hover(sector);
      expectLastCalledWith(onMouseEnter, expectedNode, expect.any(Object));
      await user.unhover(sector);
      expectLastCalledWith(onMouseLeave, expectedNode, expect.any(Object));
      await user.click(sector);
      expectLastCalledWith(onClick, expectedNode);
    });

    it('should not change the data', async () => {
      const user = userEventSetup();
      const data: SunburstData = {
        name: 'Root',
        value: NaN,
        children: [
          { name: 'A', children: [{ name: 'A1', value: 30 }, { name: 'A2' }] },
          { name: 'B', value: 40 },
        ],
      };
      const copy = structuredClone(data);
      const { container } = rechartsTestRender(
        <SunburstChart width={400} height={400} data={data}>
          <Tooltip />
        </SunburstChart>,
      );

      await user.hover(container.querySelectorAll('.recharts-sector')[0]);

      expect(data).toEqual(copy);
    });
  });
});
