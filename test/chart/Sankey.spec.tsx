import React from 'react';
import { afterEach, describe, expect, it, Mock, vi } from 'vitest';
import { fireEvent, render } from '@testing-library/react';
import { Sankey, SankeyLinkProps, SankeyNodeProps, Tooltip, XAxis, YAxis, LabelList } from '../../src';
import { computeData } from '../../src/chart/Sankey';
import { exampleSankeyData } from '../_data';
import { useChartHeight, useChartWidth, useViewBox } from '../../src/context/chartLayoutContext';
import { useAppSelector } from '../../src/state/hooks';
import { assertNotNull } from '../helper/assertNotNull';
import {
  sankeyLinkMouseHoverTooltipSelector,
  sankeyNodeMouseHoverTooltipSelector,
} from '../component/Tooltip/tooltipMouseHoverSelectors';
import { getTooltip, showTooltip } from '../component/Tooltip/tooltipTestHelpers';

import { useClipPathId } from '../../src/container/ClipPathProvider';
import { expectLastCalledWith } from '../helper/expectLastCalledWith';
import { TooltipInteractionState } from '../../src/state/tooltipSlice';

const readSvgNumber = (element: Element, attribute: string): number => Number(element.getAttribute(attribute));

const getCubicPoint = (start: number, control1: number, control2: number, end: number, t: number): number => {
  const inverseT = 1 - t;
  return inverseT ** 3 * start + 3 * inverseT ** 2 * t * control1 + 3 * inverseT * t ** 2 * control2 + t ** 3 * end;
};

const getLinkYAtX = (path: Element, x: number): number => {
  const coordinates = path
    .getAttribute('d')
    ?.match(/-?\d+(?:\.\d+)?/g)
    ?.map(Number);

  if (coordinates == null) {
    throw new Error('Expected Sankey link path to have coordinates');
  }

  if (coordinates.length < 8) {
    throw new Error(`Expected Sankey link path to have at least 8 coordinates, got ${coordinates.length}`);
  }

  const [sourceX, sourceY, sourceControlX, sourceControlY, targetControlX, targetControlY, targetX, targetY] =
    coordinates;
  let minT = 0;
  let maxT = 1;

  for (let i = 0; i < 30; i++) {
    const middleT = (minT + maxT) / 2;
    const middleX = getCubicPoint(sourceX, sourceControlX, targetControlX, targetX, middleT);

    if (middleX < x) {
      minT = middleT;
    } else {
      maxT = middleT;
    }
  }

  const t = (minT + maxT) / 2;
  return getCubicPoint(sourceY, sourceControlY, targetControlY, targetY, t);
};

describe('<Sankey />', () => {
  it('renders 48 nodes in simple SankeyChart', () => {
    const { container } = render(<Sankey width={1000} height={500} data={exampleSankeyData} />);

    expect(container.querySelectorAll('.recharts-sankey-node')).toHaveLength(48);
  });

  it('renders 68 links in simple SankeyChart', () => {
    const { container } = render(<Sankey width={1000} height={500} data={exampleSankeyData} />);

    expect(container.querySelectorAll('.recharts-sankey-link')).toHaveLength(68);
  });

  describe('accessibility', () => {
    it('should add tabindex and role to the svg element by default', () => {
      const { container } = render(<Sankey width={1000} height={500} data={exampleSankeyData} />);

      const svg = container.querySelector('svg');
      assertNotNull(svg);
      expect(svg).toHaveAttribute('role', 'application');
      expect(svg).toHaveAttribute('tabindex', '0');
    });

    it('should not add tabindex and role to the svg element when accessibilityLayer=false', () => {
      const { container } = render(
        <Sankey width={1000} height={500} data={exampleSankeyData} accessibilityLayer={false} />,
      );

      const svg = container.querySelector('svg');
      assertNotNull(svg);
      expect(svg).not.toHaveAttribute('role');
      expect(svg).not.toHaveAttribute('tabindex');
    });

    it('should prefer explicit role and tabIndex over the accessibilityLayer defaults', () => {
      const { container } = render(
        <Sankey width={1000} height={500} data={exampleSankeyData} role="img" tabIndex={-1} />,
      );

      const svg = container.querySelector('svg');
      assertNotNull(svg);
      expect(svg).toHaveAttribute('role', 'img');
      expect(svg).toHaveAttribute('tabindex', '-1');
    });

    it('should set title and description correctly', () => {
      const { container } = render(
        <Sankey width={1000} height={500} data={exampleSankeyData} title="Sankey title" desc="Sankey description" />,
      );

      expect(container.querySelector('title')).toHaveTextContent('Sankey title');
      expect(container.querySelector('desc')).toHaveTextContent('Sankey description');
    });
  });

  it('re-renders links and nodes when data changes', () => {
    const { container, rerender } = render(<Sankey width={1000} height={500} data={exampleSankeyData} />);

    expect(container.querySelectorAll('.recharts-sankey-node')).toHaveLength(48);
    expect(container.querySelectorAll('.recharts-sankey-link')).toHaveLength(68);

    const nextData = {
      nodes: [...exampleSankeyData.nodes, { name: 'New Node' }],
      links: [...exampleSankeyData.links, { source: 2, target: exampleSankeyData.nodes.length, value: 100.0 }],
    };

    rerender(<Sankey width={1000} height={500} data={nextData} />);

    expect(container.querySelectorAll('.recharts-sankey-node')).toHaveLength(49);
    expect(container.querySelectorAll('.recharts-sankey-link')).toHaveLength(69);
  });

  describe('Sankey layout context', () => {
    it('should provide viewBox, but not clipPathId', () => {
      const clipPathSpy = vi.fn();
      const viewBoxSpy = vi.fn();
      const Comp = (): null => {
        clipPathSpy(useClipPathId());
        viewBoxSpy(useViewBox());
        return null;
      };
      render(
        <Sankey width={1000} height={500} data={exampleSankeyData}>
          <Comp />
        </Sankey>,
      );
      expect(clipPathSpy).toHaveBeenLastCalledWith(undefined);
      expect(viewBoxSpy).toHaveBeenLastCalledWith({ x: 5, y: 5, width: 990, height: 490 });
      expect(viewBoxSpy).toHaveBeenCalledTimes(1);
    });

    it('should set width and height in context', () => {
      const widthSpy = vi.fn();
      const heightSpy = vi.fn();
      const Comp = (): null => {
        widthSpy(useChartWidth());
        heightSpy(useChartHeight());
        return null;
      };
      render(
        <Sankey width={100} height={50} data={exampleSankeyData}>
          <Comp />
        </Sankey>,
      );
      expect(widthSpy).toHaveBeenLastCalledWith(100);
      expect(heightSpy).toHaveBeenLastCalledWith(50);
      expect(widthSpy).toHaveBeenCalledTimes(1);
      expect(heightSpy).toHaveBeenCalledTimes(1);
    });

    it('should not throw if axes are provided - they are not an allowed child anyway', () => {
      expect(() =>
        render(
          <Sankey width={1000} height={500} data={exampleSankeyData}>
            <XAxis dataKey="number" type="number" />
            <YAxis type="category" dataKey="name" />
          </Sankey>,
        ),
      ).not.toThrow();
    });
  });

  describe('with Tooltip trigger=hover', () => {
    it('should display Tooltip on mouse enter on Link and hide it on mouse leave', () => {
      const { container } = render(
        <Sankey width={1000} height={500} data={exampleSankeyData}>
          <XAxis dataKey="number" type="number" />
          <YAxis type="category" dataKey="name" />
          <Tooltip trigger="hover" />
        </Sankey>,
      );

      const tooltip = getTooltip(container);
      expect(tooltip).not.toBeVisible();

      const tooltipTriggerElement = showTooltip(container, sankeyLinkMouseHoverTooltipSelector);

      expect(tooltip).toBeVisible();

      fireEvent.mouseOut(tooltipTriggerElement);

      expect(tooltip).not.toBeVisible();
    });

    it('should display Tooltip on mouse enter on a Node and hide it on mouse leave', () => {
      const { container } = render(
        <Sankey width={1000} height={500} data={exampleSankeyData}>
          <XAxis dataKey="number" type="number" />
          <YAxis type="category" dataKey="name" />
          <Tooltip trigger="hover" />
        </Sankey>,
      );

      const tooltip = getTooltip(container);
      expect(tooltip).not.toBeVisible();

      const tooltipTriggerElement = showTooltip(container, sankeyNodeMouseHoverTooltipSelector);

      expect(tooltip).toBeVisible();

      fireEvent.mouseOut(tooltipTriggerElement);

      expect(tooltip).not.toBeVisible();
    });

    it('should not display Tooltip when clicking on a Link', () => {
      const { container } = render(
        <Sankey width={1000} height={500} data={exampleSankeyData}>
          <XAxis dataKey="number" type="number" />
          <YAxis type="category" dataKey="name" />
          <Tooltip trigger="hover" />
        </Sankey>,
      );

      const tooltip = getTooltip(container);
      const tooltipTriggerElement = container.querySelector(sankeyLinkMouseHoverTooltipSelector);
      assertNotNull(tooltipTriggerElement);
      expect(tooltip).not.toBeVisible();

      fireEvent.click(tooltipTriggerElement);

      expect(tooltip).not.toBeVisible();
    });

    it('should not display Tooltip when clicking on a Node', () => {
      const { container } = render(
        <Sankey width={1000} height={500} data={exampleSankeyData}>
          <XAxis dataKey="number" type="number" />
          <YAxis type="category" dataKey="name" />
          <Tooltip trigger="hover" />
        </Sankey>,
      );

      const tooltip = getTooltip(container);
      const tooltipTriggerElement = container.querySelector(sankeyNodeMouseHoverTooltipSelector);
      assertNotNull(tooltipTriggerElement);
      expect(tooltip).not.toBeVisible();

      fireEvent.click(tooltipTriggerElement);

      expect(tooltip).not.toBeVisible();
    });
  });

  describe('with Tooltip trigger=click', () => {
    it('should display Tooltip on mouse click on Link and keep it on second click', () => {
      const { container } = render(
        <Sankey width={1000} height={500} data={exampleSankeyData}>
          <XAxis dataKey="number" type="number" />
          <YAxis type="category" dataKey="name" />
          <Tooltip trigger="click" />
        </Sankey>,
      );

      const tooltip = getTooltip(container);
      expect(tooltip).not.toBeVisible();

      const tooltipTriggerElement = container.querySelector(sankeyLinkMouseHoverTooltipSelector);
      assertNotNull(tooltipTriggerElement);
      fireEvent.click(tooltipTriggerElement);

      expect(tooltip).toBeVisible();

      fireEvent.click(tooltipTriggerElement);

      expect(tooltip).toBeVisible();
    });

    it('should display Tooltip on mouse enter on a Node and keep it on mouse leave', () => {
      const { container } = render(
        <Sankey width={1000} height={500} data={exampleSankeyData}>
          <XAxis dataKey="number" type="number" />
          <YAxis type="category" dataKey="name" />
          <Tooltip trigger="click" />
        </Sankey>,
      );

      const tooltip = getTooltip(container);
      expect(tooltip).not.toBeVisible();

      const tooltipTriggerElement = container.querySelector(sankeyNodeMouseHoverTooltipSelector);
      assertNotNull(tooltipTriggerElement);
      fireEvent.click(tooltipTriggerElement);

      expect(tooltip).toBeVisible();

      fireEvent.click(tooltipTriggerElement);

      expect(tooltip).toBeVisible();
    });

    it('should do nothing on hover over Link or Node', () => {
      const { container } = render(
        <Sankey width={1000} height={500} data={exampleSankeyData}>
          <XAxis dataKey="number" type="number" />
          <YAxis type="category" dataKey="name" />
          <Tooltip trigger="click" />
        </Sankey>,
      );

      const tooltip = getTooltip(container);
      showTooltip(container, sankeyLinkMouseHoverTooltipSelector);
      showTooltip(container, sankeyNodeMouseHoverTooltipSelector);
      expect(tooltip).not.toBeVisible();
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
      const { container } = render(
        <Sankey width={1000} height={500} data={exampleSankeyData}>
          <XAxis dataKey="number" type="number" />
          <YAxis type="category" dataKey="name" />
          <Comp />
        </Sankey>,
      );
      expectLastCalledWith(tooltipStateSpy, {
        click: {
          active: false,
          index: null,
          dataKey: undefined,
          coordinate: undefined,
          graphicalItemId: undefined,
        },
        hover: {
          active: false,
          index: null,
          dataKey: undefined,
          coordinate: undefined,
          graphicalItemId: undefined,
        },
      });
      expect(tooltipStateSpy).toHaveBeenCalledTimes(1);

      const tooltipTriggerElement = container.querySelector(sankeyLinkMouseHoverTooltipSelector);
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
          index: 'link-0',
          dataKey: 'value',
          coordinate: {
            x: 80,
            y: 142.14339872499383,
          },
          graphicalItemId: expect.stringMatching(/^recharts-sankey-.+/),
        },
      });
      expect(tooltipStateSpy).toHaveBeenCalledTimes(2);

      fireEvent.click(tooltipTriggerElement);

      expectLastCalledWith(tooltipStateSpy, {
        click: {
          active: true,
          coordinate: {
            x: 80,
            y: 142.14339872499383,
          },
          dataKey: 'value',
          index: 'link-0',
          graphicalItemId: expect.stringMatching(/^recharts-sankey-.+/),
        },
        hover: {
          active: true,
          index: 'link-0',
          dataKey: 'value',
          coordinate: {
            x: 80,
            y: 142.14339872499383,
          },
          graphicalItemId: expect.stringMatching(/^recharts-sankey-.+/),
        },
      });
      expect(tooltipStateSpy).toHaveBeenCalledTimes(3);

      fireEvent.mouseLeave(tooltipTriggerElement);

      expectLastCalledWith(tooltipStateSpy, {
        click: {
          active: true,
          coordinate: {
            x: 80,
            y: 142.14339872499383,
          },
          dataKey: 'value',
          index: 'link-0',
          graphicalItemId: expect.stringMatching(/^recharts-sankey-.+/),
        },
        hover: {
          active: false,
          index: 'link-0',
          dataKey: 'value',
          coordinate: {
            x: 80,
            y: 142.14339872499383,
          },
          graphicalItemId: expect.stringMatching(/^recharts-sankey-.+/),
        },
      });
      expect(tooltipStateSpy).toHaveBeenCalledTimes(4);
    });

    it('should start with tooltip inactive, and activate it on hover and click on a node', () => {
      const tooltipStateSpy: Mock<
        (state: { click: TooltipInteractionState; hover: TooltipInteractionState } | undefined) => void
      > = vi.fn();
      const Comp = (): null => {
        tooltipStateSpy(useAppSelector(state => state.tooltip.itemInteraction));
        return null;
      };
      const { container } = render(
        <Sankey width={1000} height={500} data={exampleSankeyData}>
          <XAxis dataKey="number" type="number" />
          <YAxis type="category" dataKey="name" />
          <Comp />
        </Sankey>,
      );
      expectLastCalledWith(tooltipStateSpy, {
        click: {
          active: false,
          index: null,
          dataKey: undefined,
          coordinate: undefined,
          graphicalItemId: undefined,
        },
        hover: {
          active: false,
          index: null,
          dataKey: undefined,
          coordinate: undefined,
          graphicalItemId: undefined,
        },
      });
      expect(tooltipStateSpy).toHaveBeenCalledTimes(1);

      const tooltipTriggerElement = container.querySelector(sankeyNodeMouseHoverTooltipSelector);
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
          index: 'node-0',
          dataKey: 'value',
          coordinate: {
            x: 10,
            y: 139.51593144373072,
          },
          graphicalItemId: expect.stringMatching(/^recharts-sankey-.+/),
        },
      });
      expect(tooltipStateSpy).toHaveBeenCalledTimes(2);

      fireEvent.click(tooltipTriggerElement);

      expectLastCalledWith(tooltipStateSpy, {
        click: {
          active: true,
          coordinate: {
            x: 10,
            y: 139.51593144373072,
          },
          dataKey: 'value',
          index: 'node-0',
          graphicalItemId: expect.stringMatching(/^recharts-sankey-.+/),
        },
        hover: {
          active: true,
          coordinate: {
            x: 10,
            y: 139.51593144373072,
          },
          dataKey: 'value',
          index: 'node-0',
          graphicalItemId: expect.stringMatching(/^recharts-sankey-.+/),
        },
      });
      expect(tooltipStateSpy).toHaveBeenCalledTimes(3);

      fireEvent.mouseLeave(tooltipTriggerElement);

      expectLastCalledWith(tooltipStateSpy, {
        click: {
          active: true,
          coordinate: {
            x: 10,
            y: 139.51593144373072,
          },
          dataKey: 'value',
          index: 'node-0',
          graphicalItemId: expect.stringMatching(/^recharts-sankey-.+/),
        },
        hover: {
          active: false,
          index: 'node-0',
          dataKey: 'value',
          coordinate: {
            x: 10,
            y: 139.51593144373072,
          },
          graphicalItemId: expect.stringMatching(/^recharts-sankey-.+/),
        },
      });
      expect(tooltipStateSpy).toHaveBeenCalledTimes(4);
    });
  });

  describe('events', () => {
    it('should call onClick handler on links', () => {
      const onClick = vi.fn();
      const { container } = render(<Sankey width={1000} height={500} data={exampleSankeyData} onClick={onClick} />);

      const link = container.querySelector(sankeyLinkMouseHoverTooltipSelector);
      assertNotNull(link);

      fireEvent.click(link, { clientX: 200, clientY: 200 });
      expect(onClick).toHaveBeenCalledTimes(1);
      const expectedLinkProps: SankeyLinkProps = {
        index: 0,
        linkWidth: 13.172337974085991,
        payload: {
          dy: 13.172337974085991,
          source: {
            depth: 0,
            dx: 10,
            dy: 13.172337974085991,
            name: 'Agricultural waste',
            sourceLinks: [],
            sourceNodes: [],
            targetLinks: [0],
            targetNodes: [1],
            value: 124.729,
            x: 0,
            y: 127.92976245668771,
          },
          sy: 0,
          target: {
            depth: 1,
            dx: 10,
            dy: 41.07345963305562,
            name: 'Bio-conversion',
            sourceLinks: [65, 0, 51, 44],
            sourceNodes: [0, 34, 39, 45],
            targetLinks: [2, 3, 4, 1],
            targetNodes: [2, 3, 4, 5],
            value: 388.925,
            x: 140,
            y: 113.96304660380619,
          },
          ty: 19.221650415407733,
          value: 124.729,
        },
        sourceControlX: 80,
        sourceRelativeY: 0,
        sourceX: 15,
        sourceY: 139.51593144373072,
        targetControlX: 80,
        targetRelativeY: 19.221650415407733,
        targetX: 145,
        targetY: 144.77086600625694,
      };
      expectLastCalledWith(onClick, expectedLinkProps, 'link', expect.objectContaining({ type: 'click' }));
    });

    it('should call onClick handler on nodes', () => {
      const onClick = vi.fn();
      const { container } = render(<Sankey width={1000} height={500} data={exampleSankeyData} onClick={onClick} />);

      const node = container.querySelector(sankeyNodeMouseHoverTooltipSelector);
      assertNotNull(node);

      fireEvent.click(node, { clientX: 200, clientY: 200 });
      expect(onClick).toHaveBeenCalledTimes(1);
      const expectedNodeProps: SankeyNodeProps = {
        height: 13.172337974085991,
        index: 0,
        // valid SVG props from the node data entry are spread on the node
        name: 'Agricultural waste',
        payload: {
          depth: 0,
          dx: 10,
          dy: 13.172337974085991,
          name: 'Agricultural waste',
          sourceLinks: [],
          sourceNodes: [],
          targetLinks: [0],
          targetNodes: [1],
          value: 124.729,
          x: 0,
          y: 127.92976245668771,
        },
        width: 10,
        x: 5,
        y: 132.9297624566877,
      };
      expectLastCalledWith(onClick, expectedNodeProps, 'node', expect.objectContaining({ type: 'click' }));
    });

    it('should call onMouseEnter and onMouseLeave handlers on links', () => {
      const onMouseEnter = vi.fn();
      const onMouseLeave = vi.fn();
      const { container } = render(
        <Sankey
          width={1000}
          height={500}
          data={exampleSankeyData}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        />,
      );

      const link = container.querySelector(sankeyLinkMouseHoverTooltipSelector);
      assertNotNull(link);

      fireEvent.mouseEnter(link, { clientX: 200, clientY: 200 });
      expect(onMouseEnter).toHaveBeenCalledTimes(1);
      const expectedLinkProps: SankeyLinkProps = {
        sourceX: 15,
        targetX: 145,
        sourceY: 139.51593144373072,
        targetY: 144.77086600625694,
        sourceControlX: 80,
        targetControlX: 80,
        sourceRelativeY: 0,
        targetRelativeY: 19.221650415407733,
        linkWidth: 13.172337974085991,
        index: 0,
        payload: {
          source: {
            name: 'Agricultural waste',
            sourceNodes: [],
            sourceLinks: [],
            targetLinks: [0],
            targetNodes: [1],
            value: 124.729,
            depth: 0,
            x: 0,
            dx: 10,
            y: 127.92976245668771,
            dy: 13.172337974085991,
          },
          target: {
            name: 'Bio-conversion',
            sourceNodes: [0, 34, 39, 45],
            sourceLinks: [65, 0, 51, 44],
            targetLinks: [2, 3, 4, 1],
            targetNodes: [2, 3, 4, 5],
            value: 388.925,
            depth: 1,
            x: 140,
            dx: 10,
            y: 113.96304660380619,
            dy: 41.07345963305562,
          },
          value: 124.729,
          dy: 13.172337974085991,
          sy: 0,
          ty: 19.221650415407733,
        },
      };
      expectLastCalledWith(onMouseEnter, expectedLinkProps, 'link', expect.objectContaining({ type: 'mouseenter' }));

      fireEvent.mouseLeave(link);
      expect(onMouseLeave).toHaveBeenCalledTimes(1);
      expectLastCalledWith(onMouseLeave, expectedLinkProps, 'link', expect.objectContaining({ type: 'mouseleave' }));
    });

    it('should do nothing onMouseMove on links', () => {
      // looks like a bug or missed feature - why have enter + leave but no move?
      const onMouseMove = vi.fn();
      const { container } = render(
        <Sankey width={1000} height={500} data={exampleSankeyData} onMouseMove={onMouseMove} />,
      );

      const link = container.querySelector(sankeyLinkMouseHoverTooltipSelector);
      assertNotNull(link);

      fireEvent.mouseMove(link, { clientX: 200, clientY: 200 });
      expect(onMouseMove).toHaveBeenCalledTimes(0);
    });

    it('should call onMouseEnter and onMouseLeave handlers on nodes', () => {
      const onMouseEnter = vi.fn();
      const onMouseLeave = vi.fn();
      const { container } = render(
        <Sankey
          width={1000}
          height={500}
          data={exampleSankeyData}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        />,
      );

      const node = container.querySelector(sankeyNodeMouseHoverTooltipSelector);
      assertNotNull(node);

      fireEvent.mouseEnter(node, { clientX: 200, clientY: 200 });
      expect(onMouseEnter).toHaveBeenCalledTimes(1);
      const expectedNodeProps: SankeyNodeProps = {
        height: 13.172337974085991,
        index: 0,
        // valid SVG props from the node data entry are spread on the node
        name: 'Agricultural waste',
        payload: {
          name: 'Agricultural waste',
          sourceNodes: [],
          sourceLinks: [],
          targetLinks: [0],
          targetNodes: [1],
          value: 124.729,
          depth: 0,
          x: 0,
          dx: 10,
          y: 127.92976245668771,
          dy: 13.172337974085991,
        },
        width: 10,
        x: 5,
        y: 132.9297624566877,
      };
      expectLastCalledWith(onMouseEnter, expectedNodeProps, 'node', expect.objectContaining({ type: 'mouseenter' }));

      fireEvent.mouseLeave(node);
      expect(onMouseLeave).toHaveBeenCalledTimes(1);
      expectLastCalledWith(onMouseLeave, expectedNodeProps, 'node', expect.objectContaining({ type: 'mouseleave' }));
    });

    it('should do nothing onMouseMove on nodes', () => {
      // looks like a bug or missed feature - why have enter + leave but no move?
      const onMouseMove = vi.fn();
      const { container } = render(
        <Sankey width={1000} height={500} data={exampleSankeyData} onMouseMove={onMouseMove} />,
      );

      const node = container.querySelector(sankeyNodeMouseHoverTooltipSelector);
      assertNotNull(node);

      fireEvent.mouseMove(node, { clientX: 200, clientY: 200 });
      expect(onMouseMove).toHaveBeenCalledTimes(0);
    });

    it('should call onTouchStart, onTouchMove and onTouchEnd on links', () => {
      const onTouchStart = vi.fn();
      const onTouchMove = vi.fn();
      const onTouchEnd = vi.fn();
      const { container } = render(
        <Sankey
          className="sankey-touch-handlers-links"
          width={1000}
          height={500}
          data={exampleSankeyData}
          throttledEvents={[]}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        />,
      );

      const link = container.querySelector(sankeyLinkMouseHoverTooltipSelector);
      assertNotNull(link);

      fireEvent.touchStart(link, { touches: [{ clientX: 200, clientY: 200 }] });
      expect(onTouchStart).toHaveBeenCalledTimes(1);

      fireEvent.touchMove(link, { touches: [{ clientX: 200, clientY: 200 }] });
      expect(onTouchMove).toHaveBeenCalledTimes(1);

      fireEvent.touchEnd(link, { changedTouches: [{ clientX: 200, clientY: 200 }] });
      expect(onTouchEnd).toHaveBeenCalledTimes(1);
    });

    it('should call onTouchStart, onTouchMove and onTouchEnd on nodes', () => {
      const onTouchStart = vi.fn();
      const onTouchMove = vi.fn();
      const onTouchEnd = vi.fn();
      const { container } = render(
        <Sankey
          className="sankey-touch-handlers-nodes"
          width={1000}
          height={500}
          data={exampleSankeyData}
          throttledEvents={[]}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        />,
      );

      const node = container.querySelector(sankeyNodeMouseHoverTooltipSelector);
      assertNotNull(node);

      fireEvent.touchStart(node, { touches: [{ clientX: 200, clientY: 200 }] });
      expect(onTouchStart).toHaveBeenCalledTimes(1);

      fireEvent.touchMove(node, { touches: [{ clientX: 200, clientY: 200 }] });
      expect(onTouchMove).toHaveBeenCalledTimes(1);

      fireEvent.touchEnd(node, { changedTouches: [{ clientX: 200, clientY: 200 }] });
      expect(onTouchEnd).toHaveBeenCalledTimes(1);
    });
  });

  describe('with Tooltip on touch', () => {
    const originalElementFromPoint = document.elementFromPoint;

    afterEach(() => {
      document.elementFromPoint = originalElementFromPoint;
    });

    it('should display Tooltip when touching a Link', () => {
      const { container } = render(
        <Sankey
          className="sankey-touch-tooltip-link"
          width={1000}
          height={500}
          data={exampleSankeyData}
          throttledEvents={[]}
        >
          <Tooltip />
        </Sankey>,
      );

      const tooltip = getTooltip(container);
      expect(tooltip).not.toBeVisible();

      const link = container.querySelector(sankeyLinkMouseHoverTooltipSelector);
      assertNotNull(link);

      // jsdom has no layout, so pretend the finger lands on the rendered link element,
      // which carries the data attributes the touch middleware reads.
      document.elementFromPoint = () => link;

      fireEvent.touchMove(link, { touches: [{ clientX: 200, clientY: 200 }] });

      expect(tooltip).toBeVisible();
    });

    it('should display Tooltip when the finger lands on a nested descendant of a custom Link renderer', () => {
      // A custom renderer can drop the cloned props (or return a fragment), so the
      // element under the finger carries no item attributes; the item's Layer does.
      const { container } = render(
        <Sankey
          className="sankey-touch-tooltip-custom-link"
          width={1000}
          height={500}
          data={exampleSankeyData}
          throttledEvents={[]}
          link={() => (
            <g className="custom-link-no-props">
              <path className="custom-link-inner" d="M0,0 L10,10" />
            </g>
          )}
        >
          <Tooltip />
        </Sankey>,
      );

      const tooltip = getTooltip(container);
      expect(tooltip).not.toBeVisible();

      const inner = container.querySelector('.custom-link-inner');
      assertNotNull(inner);
      expect(inner.getAttribute('data-recharts-item-index')).toBeNull();

      document.elementFromPoint = () => inner;

      fireEvent.touchMove(inner, { touches: [{ clientX: 200, clientY: 200 }] });

      expect(tooltip).toBeVisible();
    });

    it('should display Tooltip when touching a Node', () => {
      const { container } = render(
        <Sankey
          className="sankey-touch-tooltip-node"
          width={1000}
          height={500}
          data={exampleSankeyData}
          throttledEvents={[]}
        >
          <Tooltip />
        </Sankey>,
      );

      const tooltip = getTooltip(container);
      expect(tooltip).not.toBeVisible();

      const node = container.querySelector(sankeyNodeMouseHoverTooltipSelector);
      assertNotNull(node);

      document.elementFromPoint = () => node;

      fireEvent.touchMove(node, { touches: [{ clientX: 200, clientY: 200 }] });

      expect(tooltip).toBeVisible();
      // The first node in the example data is 'Agricultural waste'; a node tooltip
      // carries the node name and value, not the link source/target pair.
      expect(tooltip).toHaveTextContent('Agricultural waste');
      expect(tooltip).not.toHaveTextContent('Bio-conversion');
    });
  });

  it('should not crash when custom node and link render functions return null', () => {
    const { container } = render(
      <Sankey
        className="sankey-null-content"
        width={400}
        height={400}
        data={exampleSankeyData}
        node={() => null}
        link={() => null}
      />,
    );

    expect(container.querySelector('.sankey-null-content')).toBeTruthy();
  });

  it('should not produce NaN node positions or link widths when all link values are 0', () => {
    const zeroData = {
      nodes: [{ name: 'A' }, { name: 'B' }, { name: 'C' }],
      links: [
        { source: 0, target: 1, value: 0 },
        { source: 1, target: 2, value: 0 },
      ],
    };

    const { container } = render(<Sankey width={500} height={300} data={zeroData} />);

    // Rectangle component drops 0-height rectangles, so no nodes render
    const nodes = container.querySelectorAll('.recharts-sankey-node');
    expect(nodes.length).toBe(0);

    const links = container.querySelectorAll('.recharts-sankey-link');
    expect(links.length).toBeGreaterThan(0);

    links.forEach(link => {
      const path = link.querySelector('path') || link; // Sometimes the element itself is the path
      const d = path.getAttribute('d');
      const strokeWidth = path.getAttribute('stroke-width');

      expect(d).not.toContain('NaN');
      expect(Number.isFinite(Number(strokeWidth))).toBe(true);
    });
  });

  it('should not squash positive nodes to 0 height if one depth level has all 0 values', () => {
    const mixedData = {
      nodes: [{ name: 'A' }, { name: 'B' }, { name: 'C' }, { name: 'D' }],
      links: [
        { source: 0, target: 1, value: 100 },
        { source: 0, target: 2, value: 0 },
        { source: 2, target: 3, value: 0 },
      ],
    };

    const { container } = render(<Sankey width={500} height={300} data={mixedData} />);

    const nodes = container.querySelectorAll('.recharts-sankey-node');
    // A and B should render because they have >0 values.
    // C and D have 0 values, so they get 0 height and do not render.
    expect(nodes.length).toBe(2);
  });

  it('should keep intermediate nodes out of links that skip over their depth', () => {
    const overlappingData = {
      nodes: [
        { name: 'Consumption bought' },
        { name: 'Total consumption' },
        { name: 'Total production' },
        { name: 'Consumed production' },
        { name: 'Passive surplus' },
        { name: 'Unused production' },
      ],
      links: [
        { source: 0, target: 1, value: 797.44 },
        { source: 2, target: 3, value: 39.73 },
        { source: 3, target: 1, value: 39.73 },
        { source: 2, target: 4, value: 1.95 },
        { source: 4, target: 5, value: 1.95 },
      ],
    };

    const { container } = render(<Sankey width={760} height={420} data={overlappingData} />);

    const nodes = Array.from(container.querySelectorAll('.recharts-sankey-node'));
    const link = container.querySelector('.recharts-sankey-link');

    assertNotNull(link);

    for (const node of [nodes[3], nodes[4]]) {
      assertNotNull(node);

      const nodeX = readSvgNumber(node, 'x');
      const nodeY = readSvgNumber(node, 'y');
      const nodeWidth = readSvgNumber(node, 'width');
      const nodeHeight = readSvgNumber(node, 'height');
      const linkY = getLinkYAtX(link, nodeX + nodeWidth / 2);
      const linkWidth = readSvgNumber(link, 'stroke-width');
      const isAboveLink = nodeY + nodeHeight <= linkY - linkWidth / 2;
      const isBelowLink = nodeY >= linkY + linkWidth / 2;

      expect(
        isAboveLink || isBelowLink,
        JSON.stringify({ nodeY, nodeHeight, linkY, linkWidth, nodeBottom: nodeY + nodeHeight }),
      ).toBe(true);
    }
  });

  describe('layout of large, heavily branching graphs', () => {
    const computeOptions = {
      width: 1000,
      height: 500,
      iterations: 32,
      nodeWidth: 10,
      nodePadding: 10,
      sort: true,
      verticalAlign: 'justify',
      align: 'justify',
    } as const;

    type ChainLink = { source: number; target: number; value: number };
    type BranchingChain = { nodes: Array<{ name: string }>; links: ChainLink[]; segments: number };

    /**
     * Builds a chain where every node branches into two nodes that immediately merge back into the
     * next node. The graph stays small (a few nodes per segment), but the number of distinct paths
     * from the first node to the last grows as `2 ** segments`.
     *
     * The default of 28 segments makes the path count large enough to exercise the layout on a
     * densely branching graph. The chosen `segments` is returned so callers can assert on it
     * without repeating the number.
     */
    const makeBranchingChainData = (segments = 28): BranchingChain => {
      const nodes: Array<{ name: string }> = [{ name: 'entry-0' }];
      const links: ChainLink[] = [];
      let entry = 0;

      for (let i = 0; i < segments; i++) {
        const top = nodes.push({ name: `top-${i}` }) - 1;
        const bottom = nodes.push({ name: `bottom-${i}` }) - 1;
        const next = nodes.push({ name: `entry-${i + 1}` }) - 1;

        links.push({ source: entry, target: top, value: 1 });
        links.push({ source: entry, target: bottom, value: 1 });
        links.push({ source: top, target: next, value: 1 });
        links.push({ source: bottom, target: next, value: 1 });

        entry = next;
      }

      return { nodes, links, segments };
    };

    it('assigns depth as the longest path from a source, even when nodes skip layers', () => {
      // 0 -> 1 -> 2, plus a shortcut 0 -> 2.
      // Node 2 must take the longer path (depth 2), not the shortcut.
      const data = {
        nodes: [{ name: 'a' }, { name: 'b' }, { name: 'c' }],
        links: [
          { source: 0, target: 1, value: 1 },
          { source: 1, target: 2, value: 1 },
          { source: 0, target: 2, value: 1 },
        ],
      };

      const { nodes } = computeData({ data, ...computeOptions });

      expect(nodes.map(node => node.depth)).toEqual([0, 1, 2]);
    });

    it('computes the layout in linear time for a heavily branching graph', () => {
      const { segments, ...data } = makeBranchingChainData();

      const { nodes } = computeData({ data, ...computeOptions });

      expect(nodes).toHaveLength(data.nodes.length);
      // Each segment contributes two layers of depth (entry -> top/bottom -> next entry).
      expect(Math.max(...nodes.map(node => node.depth))).toBe(segments * 2);
    });

    it('renders a heavily branching graph without freezing the main thread', () => {
      const { nodes, links } = makeBranchingChainData();

      const { container } = render(<Sankey width={1000} height={500} data={{ nodes, links }} />);

      expect(container.querySelectorAll('.recharts-sankey-node')).toHaveLength(nodes.length);
      expect(container.querySelectorAll('.recharts-sankey-link')).toHaveLength(links.length);
    });
  });

  describe('layout of graphs with links to missing nodes', () => {
    const computeOptions = {
      width: 1000,
      height: 500,
      iterations: 0,
      nodeWidth: 10,
      nodePadding: 10,
      sort: true,
      verticalAlign: 'justify',
      align: 'justify',
    } as const;

    /**
     * Node `a` is the only real root. If the link from the missing node 99 were kept on `a`'s side,
     * `a` would have a source, no node would be a root and every node would stay at depth 0.
     */
    it('ignores a link whose source is not a node', () => {
      const data = {
        nodes: [{ name: 'a' }, { name: 'b' }],
        links: [
          { source: 99, target: 0, value: 5 },
          { source: 0, target: 1, value: 10 },
        ],
      };

      const { nodes } = computeData({ data, ...computeOptions });

      expect(nodes.map(node => node.depth)).toEqual([0, 1]);
      expect(nodes.map(node => node.sourceLinks)).toEqual([[], [1]]);
      expect(nodes.map(node => node.targetLinks)).toEqual([[1], []]);
      expect(nodes[0]?.x).toBeLessThan(nodes[1]?.x ?? 0);
    });

    it('ignores a link whose target is not a node', () => {
      const data = {
        nodes: [{ name: 'a' }, { name: 'b' }],
        links: [
          { source: 0, target: 1, value: 10 },
          { source: 1, target: -1, value: 5 },
        ],
      };

      const { nodes } = computeData({ data, ...computeOptions });

      expect(nodes.map(node => node.depth)).toEqual([0, 1]);
      expect(nodes.map(node => node.sourceNodes)).toEqual([[], [0]]);
      expect(nodes.map(node => node.targetNodes)).toEqual([[1], []]);
    });
  });

  describe('parallel links with the same value', () => {
    const nodes = [{ name: 'a' }, { name: 'b' }, { name: 'c' }];
    const withParallelLinks = {
      nodes,
      links: [
        { source: 0, target: 1, value: 10 },
        { source: 0, target: 1, value: 10 },
        { source: 0, target: 2, value: 5 },
      ],
    };
    const withoutParallelLinks = {
      nodes,
      links: [{ source: 0, target: 2, value: 5 }],
    };

    it('renders every link and removes them all when the data changes', () => {
      const { container, rerender } = render(<Sankey width={400} height={300} data={withParallelLinks} />);
      expect(container.querySelectorAll('.recharts-sankey-link')).toHaveLength(3);

      rerender(<Sankey width={400} height={300} data={withoutParallelLinks} />);
      expect(container.querySelectorAll('.recharts-sankey-link')).toHaveLength(1);

      rerender(<Sankey width={400} height={300} data={withParallelLinks} />);
      expect(container.querySelectorAll('.recharts-sankey-link')).toHaveLength(3);
    });
  });

  describe('layout of graphs that contain a cycle', () => {
    const computeOptions = {
      width: 1000,
      height: 500,
      iterations: 32,
      nodeWidth: 10,
      nodePadding: 10,
      sort: true,
      verticalAlign: 'justify',
      align: 'justify',
    } as const;

    const nodes = [{ name: 'a' }, { name: 'b' }, { name: 'c' }];

    /**
     * A link that points back to a node already on the path is ordinary flow data: a category that
     * returns to an earlier stage, or to itself. Depth is the longest path to a node, so it grows on
     * every trip around a cycle and the recursion has no fixed point.
     */
    it('computes the layout for a back edge instead of exhausting the call stack', () => {
      const data = {
        nodes,
        links: [
          { source: 0, target: 1, value: 10 },
          { source: 1, target: 2, value: 10 },
          { source: 2, target: 1, value: 5 },
        ],
      };

      expect(() => computeData({ data, ...computeOptions })).not.toThrow();
      expect(computeData({ data, ...computeOptions }).nodes).toHaveLength(nodes.length);
    });

    it('computes the layout for a self referencing node', () => {
      const data = {
        nodes,
        links: [
          { source: 0, target: 1, value: 10 },
          { source: 1, target: 1, value: 5 },
        ],
      };

      expect(() => computeData({ data, ...computeOptions })).not.toThrow();
      expect(computeData({ data, ...computeOptions }).nodes).toHaveLength(nodes.length);
    });

    it('renders a graph with a back edge', () => {
      const links = [
        { source: 0, target: 1, value: 10 },
        { source: 1, target: 2, value: 10 },
        { source: 2, target: 1, value: 5 },
      ];

      const { container } = render(<Sankey width={1000} height={500} data={{ nodes, links }} />);

      expect(container.querySelectorAll('.recharts-sankey-node')).toHaveLength(nodes.length);
      expect(container.querySelectorAll('.recharts-sankey-link')).toHaveLength(links.length);
    });

    /**
     * `onPath` is cleared as the recursion unwinds, so a node that is no longer an ancestor can be
     * entered again by a longer route. Node `d` is reached first at depth 2 through `b`, then at
     * depth 3 through `c` and `e`, and depth is the longest path, so 3 wins. A guard that tracked
     * every node already seen instead of the current path would keep the first answer.
     */
    it('uses the longer acyclic path when a target is revisited', () => {
      const data = {
        nodes: [{ name: 'a' }, { name: 'b' }, { name: 'c' }, { name: 'd' }, { name: 'e' }],
        links: [
          { source: 0, target: 1, value: 10 },
          { source: 1, target: 3, value: 10 },
          { source: 0, target: 2, value: 10 },
          { source: 2, target: 4, value: 10 },
          { source: 4, target: 3, value: 10 },
        ],
      };

      expect(computeData({ data, ...computeOptions }).nodes.map(node => node.depth)).toEqual([0, 1, 1, 3, 2]);
    });

    it('gives an acyclic graph the same depths as before', () => {
      const data = {
        nodes,
        links: [
          { source: 0, target: 1, value: 10 },
          { source: 1, target: 2, value: 10 },
        ],
      };

      expect(computeData({ data, ...computeOptions }).nodes.map(node => node.depth)).toEqual([0, 1, 2]);
    });
  });

  describe('node labels', () => {
    const labelData = {
      nodes: [{ name: 'a' }, { name: 'b' }, { name: 'c' }],
      links: [
        { source: 0, target: 1, value: 10 },
        { source: 1, target: 2, value: 10 },
      ],
    };

    it('renders no labels by default', () => {
      const { container } = render(<Sankey width={500} height={300} data={labelData} />);

      expect(container.querySelectorAll('.recharts-label')).toHaveLength(0);
    });

    it('renders one label per node with label=true, showing the node name', () => {
      const { container } = render(<Sankey width={500} height={300} data={labelData} label />);

      const labels = container.querySelectorAll('.recharts-label');
      expect(labels).toHaveLength(3);
      expect(Array.from(labels).map(label => label.textContent)).toEqual(['a', 'b', 'c']);
    });

    it('renders no labels with label=false', () => {
      const { container } = render(<Sankey width={500} height={300} data={labelData} label={false} />);

      expect(container.querySelectorAll('.recharts-label')).toHaveLength(0);
    });

    it('passes the label object as props of the implicit LabelList', () => {
      const { container } = render(
        <Sankey width={500} height={300} data={labelData} label={{ position: 'right', fill: 'red' }} />,
      );

      const labels = container.querySelectorAll('.recharts-label');
      expect(labels).toHaveLength(3);
      for (const label of labels) {
        expect(label).toHaveAttribute('fill', 'red');
      }
    });

    it('uses a label function as the content of the implicit LabelList', () => {
      const { container } = render(
        <Sankey
          width={500}
          height={300}
          data={labelData}
          label={props => <text className="custom-sankey-label">{String(props.value)}</text>}
        />,
      );

      const labels = container.querySelectorAll('.custom-sankey-label');
      expect(labels).toHaveLength(3);
      expect(Array.from(labels).map(label => label.textContent)).toEqual(['a', 'b', 'c']);
    });

    it('renders LabelList as a child of Sankey', () => {
      const { container } = render(
        <Sankey width={500} height={300} data={labelData}>
          <LabelList className="sankey-node-label" />
        </Sankey>,
      );

      const labels = container.querySelectorAll('.sankey-node-label');
      expect(labels).toHaveLength(3);
      expect(Array.from(labels).map(label => label.textContent)).toEqual(['a', 'b', 'c']);
    });

    it('reads the label value with nameKey, the same accessor as the tooltip', () => {
      const data = {
        nodes: [
          { name: 'a', id: 'first' },
          { name: 'b', id: 'second' },
          { name: 'c', id: 'third' },
        ],
        links: [
          { source: 0, target: 1, value: 10 },
          { source: 1, target: 2, value: 10 },
        ],
      };
      const { container } = render(
        <Sankey width={500} height={300} data={data} nameKey="id" label={{ position: 'inside' }} />,
      );

      const labels = container.querySelectorAll('.recharts-label');
      expect(labels).toHaveLength(3);
      expect(Array.from(labels).map(label => label.textContent)).toEqual(['first', 'second', 'third']);
    });

    it('positions each label at its node rectangle', () => {
      const { container } = render(<Sankey width={500} height={300} data={labelData} label />);

      const nodes = container.querySelectorAll('.recharts-sankey-node');
      const labels = container.querySelectorAll('.recharts-label');
      expect(nodes).toHaveLength(3);
      expect(labels).toHaveLength(3);
      /*
       * The default label position is the center of the view box, so each label
       * sits at the center of its own node rectangle.
       */
      for (let i = 0; i < 3; i++) {
        const expectedCenterX: number = readSvgNumber(nodes[i], 'x') + readSvgNumber(nodes[i], 'width') / 2;
        const expectedCenterY: number = readSvgNumber(nodes[i], 'y') + readSvgNumber(nodes[i], 'height') / 2;
        /*
         * The default position is the center of the view box, and the label renders
         * that resolved point directly onto its text element.
         */
        expect(readSvgNumber(labels[i], 'x')).toBeCloseTo(expectedCenterX);
        expect(readSvgNumber(labels[i], 'y')).toBeCloseTo(expectedCenterY);
      }
    });

    it('inherits the node fill in the label when the label sets no fill', () => {
      const { container } = render(<Sankey width={500} height={300} data={labelData} node={{ fill: 'blue' }} label />);

      const labels = container.querySelectorAll('.recharts-label');
      expect(labels).toHaveLength(3);
      for (const label of labels) {
        expect(label).toHaveAttribute('fill', 'blue');
      }
    });

    it('prefers the explicit label fill over the node fill', () => {
      const { container } = render(
        <Sankey width={500} height={300} data={labelData} node={{ fill: 'blue' }} label={{ fill: 'green' }} />,
      );

      const labels = container.querySelectorAll('.recharts-label');
      expect(labels).toHaveLength(3);
      for (const label of labels) {
        expect(label).toHaveAttribute('fill', 'green');
      }
    });

    it('inherits the fill the node is drawn with, when the node sets no fill of its own', () => {
      /*
       * A node without a fill of its own is drawn with the default fill, and the label has to be drawn
       * with the same color, otherwise it does not read on the node.
       */
      const { container } = render(<Sankey width={500} height={300} data={labelData} label />);

      const nodes = container.querySelectorAll('.recharts-sankey-node');
      const labels = container.querySelectorAll('.recharts-label');
      expect(nodes).toHaveLength(3);
      expect(labels).toHaveLength(3);
      for (let i = 0; i < 3; i++) {
        const nodeFill = nodes[i].getAttribute('fill');
        expect(nodeFill).not.toBeNull();
        expect(labels[i]).toHaveAttribute('fill', nodeFill);
      }
    });

    it('inherits the fill from the style of the node, because the style wins over the fill attribute', () => {
      const { container } = render(
        <Sankey width={500} height={300} data={labelData} node={{ style: { fill: 'red' } }} label />,
      );

      const labels = container.querySelectorAll('.recharts-label');
      expect(labels).toHaveLength(3);
      for (const label of labels) {
        expect(label).toHaveAttribute('fill', 'red');
      }
    });

    it('does not let the labels intercept the pointer events of the node underneath', () => {
      /*
       * A node label sits on the node rectangle, and the labels are drawn in a layer on top of the
       * nodes. Without this the label would swallow the hover and the click of the node it belongs to.
       */
      const { container } = render(<Sankey width={500} height={300} data={labelData} label />);

      const labels = container.querySelectorAll('.recharts-label');
      expect(labels).toHaveLength(3);
      for (const label of labels) {
        expect(label).toHaveAttribute('pointer-events', 'none');
      }
    });

    it('does not let the labels of a LabelList child intercept the pointer events of the node underneath', () => {
      const { container } = render(
        <Sankey width={500} height={300} data={labelData}>
          <LabelList className="sankey-node-label" />
        </Sankey>,
      );

      const labels = container.querySelectorAll('.sankey-node-label');
      expect(labels).toHaveLength(3);
      for (const label of labels) {
        expect(label).toHaveAttribute('pointer-events', 'none');
      }
    });

    it('keeps an explicit pointer events of a LabelList child', () => {
      const { container } = render(
        <Sankey width={500} height={300} data={labelData}>
          <LabelList className="sankey-node-label" pointerEvents="auto" />
        </Sankey>,
      );

      const labels = container.querySelectorAll('.sankey-node-label');
      expect(labels).toHaveLength(3);
      for (const label of labels) {
        expect(label).toHaveAttribute('pointer-events', 'auto');
      }
    });

    it('passes the pointer events of the label to a custom label content', () => {
      /*
       * A custom content decides for itself what it renders, so it has to be told that the label must
       * not intercept the pointer events of the node underneath.
       */
      const contents: Array<{ pointerEvents?: string | number }> = [];
      render(
        <Sankey
          width={500}
          height={300}
          data={labelData}
          label={props => {
            contents.push(props);
            return <text className="custom-sankey-label">{String(props.value)}</text>;
          }}
        />,
      );

      expect(contents).toHaveLength(3);
      for (const content of contents) {
        expect(content.pointerEvents).toBe('none');
      }
    });
  });
});
