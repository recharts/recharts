import * as React from 'react';
import {
  ComponentType,
  MouseEvent,
  ReactElement,
  ReactNode,
  SVGProps,
  TouchEvent,
  TouchEventHandler,
  useCallback,
  useMemo,
  useState,
} from 'react';
import { maxBy, sumBy } from 'es-toolkit';
import get from 'es-toolkit/compat/get';
import { clsx } from '../util/clsx';
import { Surface } from '../container/Surface';
import { AllZIndexPortals } from '../zIndex/ZIndexPortal';
import { Layer } from '../container/Layer';
import { Props as RectangleProps, Rectangle } from '../shape/Rectangle';
import { getValueByDataKey } from '../util/ChartUtils';
import {
  Coordinate,
  DataKey,
  EventThrottlingProps,
  Margin,
  Percent,
  SankeyLink,
  SankeyNode,
  TrapezoidViewBox,
} from '../util/types';
import { ReportChartMargin, ReportChartSize, useChartHeight, useChartWidth } from '../context/chartLayoutContext';
import { TooltipPortalContext } from '../context/tooltipPortalContext';
import { RechartsWrapper } from './RechartsWrapper';
import { CategoricalChartFunc } from './types';
import {
  CartesianLabelListContextProvider,
  CartesianLabelListEntry,
  ImplicitLabelListType,
  LabelList,
  LabelListFromLabelProp,
  Props as LabelListProps,
} from '../component/LabelList';
import { RechartsStoreProvider } from '../state/RechartsStoreProvider';
import { useAppDispatch } from '../state/hooks';
import {
  mouseLeaveItem,
  setActiveClickItemIndex,
  setActiveMouseOverItemIndex,
  TooltipIndex,
  TooltipPayloadConfiguration,
  TooltipPayloadSearcher,
} from '../state/tooltipSlice';
import { SetTooltipEntrySettings } from '../state/SetTooltipEntrySettings';
import { ChartOptions } from '../state/optionsSlice';
import { ReportEventSettings } from '../state/ReportEventSettings';
import { SetComputedData } from '../context/chartDataContext';
import {
  SVGPropsNoEvents,
  svgPropertiesNoEvents,
  svgPropertiesNoEventsFromUnknown,
} from '../util/svgPropertiesNoEvents';
import { RequiresDefaultProps, resolveDefaultProps } from '../util/resolveDefaultProps';
import { isPositiveNumber } from '../util/isWellBehavedNumber';
import { isNotNil, noop } from '../util/DataUtils';
import { WithIdRequired } from '../util/useUniqueId';
import { RegisterGraphicalItemId } from '../context/RegisterGraphicalItemId';
import { GraphicalItemId } from '../state/graphicalItemsSlice';
import { initialEventSettingsState } from '../state/eventSettingsSlice';
import { ColorGraphicalItemStyle, ColorStyles2D, getColorGraphicalItems } from '../theme/themeFill';
import { useRechartsTheme } from '../theme/RechartsThemeContext';
import { getOwnStyles, hasOwnColors, withoutColors } from '../theme/dataEntryStyles';
import { RechartsFill, RechartsFillDefinitionProps } from '../fill/RechartsFill';
import { readEntryFill, useThemeFillObjects } from '../fill/fillDefinitions';

const interpolationGenerator = (a: number, b: number) => {
  const ka = +a;
  const kb = b - ka;
  return (animationElapsedTime: number) => ka + kb * animationElapsedTime;
};

const centerY = (node: SankeyNode) => node.y + node.dy / 2;

const cubicValue = (start: number, control1: number, control2: number, end: number, t: number): number => {
  const inverseT = 1 - t;
  return inverseT ** 3 * start + 3 * inverseT ** 2 * t * control1 + 3 * inverseT * t ** 2 * control2 + t ** 3 * end;
};

// TODO why is this not reading dataKey?
const getValue = (entry: LinkDataItem | SankeyNode | undefined): number => (entry && entry.value) || 0;

const getSumOfIds = (links: ReadonlyArray<LinkDataItem>, ids: number[]): number =>
  ids.reduce((result, id) => result + getValue(links[id]), 0);

const getSumWithWeightedSource = (
  tree: ReadonlyArray<SankeyNode>,
  links: ReadonlyArray<LinkDataItemDy>,
  ids: number[],
) =>
  ids.reduce((result, id) => {
    const link = links[id];
    if (link == null) {
      return result;
    }
    const sourceNode = tree[link.source];
    if (sourceNode == null) {
      return result;
    }

    return result + centerY(sourceNode) * getValue(links[id]);
  }, 0);

const getSumWithWeightedTarget = (
  tree: ReadonlyArray<SankeyNode>,
  links: ReadonlyArray<LinkDataItemDy>,
  ids: ReadonlyArray<number>,
): number =>
  ids.reduce((result: number, id: number) => {
    const link = links[id];
    if (link == null) {
      return result;
    }
    const targetNode = tree[link.target];
    if (targetNode == null) {
      return result;
    }

    return result + centerY(targetNode) * getValue(links[id]);
  }, 0);

const ascendingY = (a: { y: number }, b: { y: number }) => a.y - b.y;

type NodeAdjacency = {
  sourceNodes: number[];
  sourceLinks: number[];
  targetNodes: number[];
  targetLinks: number[];
};

/**
 * For every node, finds the links that point to it and the links that leave it, in one pass over the links.
 * The indexes in each list are in the same order as the links. Links with a missing or out of range end are skipped.
 *
 * @param links all links
 * @param nodeCount number of nodes
 * @returns adjacency of each node, by node index
 */
const getAdjacencyOfNodes = (links: ReadonlyArray<LinkDataItem>, nodeCount: number): NodeAdjacency[] => {
  const result: NodeAdjacency[] = [];
  for (let id = 0; id < nodeCount; id++) {
    result.push({ sourceNodes: [], sourceLinks: [], targetNodes: [], targetLinks: [] });
  }
  const isNodeIndex = (value: unknown): value is number =>
    typeof value === 'number' && Number.isInteger(value) && value >= 0 && value < nodeCount;

  for (let i = 0, len = links.length; i < len; i++) {
    const link = links[i];
    if (link == null) {
      continue;
    }
    const { source, target } = link;
    /*
     * A link with one end outside the nodes is skipped on both ends. Recording the valid end alone
     * would give that node a phantom source, so it would no longer count as a root of the layout.
     */
    if (!isNodeIndex(source) || !isNodeIndex(target)) {
      continue;
    }

    const sourceAdjacency = result[source];
    sourceAdjacency?.targetNodes.push(target);
    sourceAdjacency?.targetLinks.push(i);

    const targetAdjacency = result[target];
    targetAdjacency?.sourceNodes.push(source);
    targetAdjacency?.sourceLinks.push(i);
  }

  return result;
};

const updateDepthOfTargets = (tree: SankeyNode[], curNode: SankeyNode, onPath: Set<SankeyNode> = new Set()): void => {
  const { targetNodes } = curNode;

  /*
   * `onPath` holds the nodes on the current recursion path, so a link that points back to one of them
   * is skipped instead of followed. Depth is the longest path to a node, so it grows on every trip
   * around a cycle and the `newDepth > target.depth` guard below stays true forever: without this the
   * recursion has no fixed point and exhausts the call stack.
   *
   * This tracks the current path and not every node already seen, because a node in a directed acyclic
   * graph is legitimately reached again by a longer route, and that is the route whose depth wins.
   */
  onPath.add(curNode);

  for (let i = 0, len = targetNodes.length; i < len; i++) {
    const targetNode = targetNodes[i];
    if (targetNode == null) {
      continue;
    }
    const target = tree[targetNode];

    if (target && !onPath.has(target)) {
      const newDepth = curNode.depth + 1;
      /*
       * Only recurse when the depth grows. Depth is the longest path to a node, so once it stops increasing
       * the subtree is already up to date; without this guard every path through the graph is walked
       * separately, which explodes combinatorially on dense graphs.
       */
      if (newDepth > target.depth) {
        target.depth = newDepth;
        updateDepthOfTargets(tree, target, onPath);
      }
    }
  }

  onPath.delete(curNode);
};

const getNodesTree = (
  { nodes, links }: SankeyData,
  width: number,
  nodeWidth: number,
  align: 'left' | 'justify',
): { tree: SankeyNode[]; maxDepth: number } => {
  const adjacencyOfNodes = getAdjacencyOfNodes(links, nodes.length);
  const tree = nodes.map((entry: SankeyNode, index: number) => {
    const result = adjacencyOfNodes[index] ?? { sourceNodes: [], sourceLinks: [], targetNodes: [], targetLinks: [] };

    return {
      ...entry,
      ...result,
      value: Math.max(getSumOfIds(links, result.sourceLinks), getSumOfIds(links, result.targetLinks)),
      depth: 0,
    };
  });

  for (let i = 0, len = tree.length; i < len; i++) {
    const node = tree[i];

    if (node != null && !node.sourceNodes.length) {
      updateDepthOfTargets(tree, node);
    }
  }
  const maxDepth = maxBy(tree, (entry: SankeyNode) => entry.depth)?.depth ?? 0;

  if (maxDepth >= 1) {
    const childWidth = (width - nodeWidth) / maxDepth;
    for (let i = 0, len = tree.length; i < len; i++) {
      const node = tree[i];
      if (node == null) {
        continue;
      }

      if (!node.targetNodes.length) {
        if (align === 'justify') {
          node.depth = maxDepth;
        }
      }
      node.x = node.depth * childWidth;
      node.dx = nodeWidth;
    }
  }

  return { tree, maxDepth };
};

const getDepthTree = (tree: SankeyNode[]): SankeyNode[][] => {
  const result: SankeyNode[][] = [];

  for (let i = 0, len = tree.length; i < len; i++) {
    const node = tree[i];
    if (node == null) {
      continue;
    }

    if (!result[node.depth]) {
      result[node.depth] = [];
    }

    result[node.depth]?.push(node);
  }

  return result;
};

type LinkDataItemDy = LinkDataItem & { dy: number; sy?: number; ty?: number };

/**
 * @since 3.11
 * @public
 */
export type SankeyVerticalAlign = 'justify' | 'top';

const updateYOfTree = (
  depthTree: SankeyNode[][],
  height: number,
  nodePadding: number,
  links: LinkDataItem[],
  verticalAlign: SankeyVerticalAlign,
): Array<LinkDataItemDy> => {
  let yRatio: number = Math.min(
    ...depthTree.map(nodes => {
      const value = sumBy(nodes, getValue);
      return value === 0 ? Infinity : (height - (nodes.length - 1) * nodePadding) / value;
    }),
  );
  if (yRatio === Infinity) {
    yRatio = 0;
  }

  for (let d = 0, maxDepth = depthTree.length; d < maxDepth; d++) {
    const nodes = depthTree[d];
    if (nodes == null) {
      continue;
    }

    if (verticalAlign === 'top') {
      let currentY = 0;
      for (let i = 0, len = nodes.length; i < len; i++) {
        const node = nodes[i];
        if (node == null) {
          continue;
        }

        node.dy = node.value * yRatio;
        node.y = currentY;
        currentY += node.dy + nodePadding;
      }
    } else {
      for (let i = 0, len = nodes.length; i < len; i++) {
        const node = nodes[i];
        if (node == null) {
          continue;
        }

        node.y = i;
        node.dy = node.value * yRatio;
      }
    }
  }

  return links.map((link: LinkDataItem): LinkDataItemDy => ({ ...link, dy: getValue(link) * yRatio }));
};

const resolveCollisions = (depthTree: SankeyNode[][], height: number, nodePadding: number, sort = true) => {
  for (let i = 0, len = depthTree.length; i < len; i++) {
    const nodes = depthTree[i];
    if (nodes == null) {
      continue;
    }
    const n = nodes.length;

    // Sort by the value of y
    if (sort) {
      nodes.sort(ascendingY);
    }

    let y0 = 0;
    for (let j = 0; j < n; j++) {
      const node = nodes[j];
      if (node == null) {
        continue;
      }
      const dy = y0 - node.y;

      if (dy > 0) {
        node.y += dy;
      }

      y0 = node.y + node.dy + nodePadding;
    }

    y0 = height + nodePadding;
    for (let j = n - 1; j >= 0; j--) {
      const node = nodes[j];
      if (node == null) {
        continue;
      }
      const dy = node.y + node.dy + nodePadding - y0;

      if (dy > 0) {
        node.y -= dy;
        y0 = node.y;
      } else {
        break;
      }
    }
  }
};

const relaxLeftToRight = (
  tree: ReadonlyArray<SankeyNode>,
  depthTree: SankeyNode[][],
  links: ReadonlyArray<LinkDataItemDy>,
  alpha: number,
) => {
  for (let i = 0, maxDepth = depthTree.length; i < maxDepth; i++) {
    const nodes = depthTree[i];
    if (nodes == null) {
      continue;
    }

    for (let j = 0, len = nodes.length; j < len; j++) {
      const node = nodes[j];
      if (node == null) {
        continue;
      }

      if (node.sourceLinks.length) {
        const sourceSum = getSumOfIds(links, node.sourceLinks);
        const weightedSum = getSumWithWeightedSource(tree, links, node.sourceLinks);
        const y = sourceSum === 0 ? centerY(node) : weightedSum / sourceSum;

        node.y += (y - centerY(node)) * alpha;
      }
    }
  }
};

const relaxRightToLeft = (
  tree: ReadonlyArray<SankeyNode>,
  /*
   * depthTree array is modified by this method!
   */
  depthTree: SankeyNode[][],
  links: ReadonlyArray<LinkDataItemDy>,
  alpha: number,
) => {
  for (let i = depthTree.length - 1; i >= 0; i--) {
    const nodes = depthTree[i];
    if (nodes == null) {
      continue;
    }

    for (let j = 0, len = nodes.length; j < len; j++) {
      const node = nodes[j];
      if (node == null) {
        continue;
      }

      if (node.targetLinks.length) {
        const targetSum = getSumOfIds(links, node.targetLinks);
        const weightedSum = getSumWithWeightedTarget(tree, links, node.targetLinks);
        const y = targetSum === 0 ? centerY(node) : weightedSum / targetSum;

        node.y += (y - centerY(node)) * alpha;
      }
    }
  }
};

const updateYOfLinks = (tree: SankeyNode[], links: LinkDataItemDy[]): void => {
  for (let i = 0, len = tree.length; i < len; i++) {
    const node = tree[i];
    if (node == null) {
      continue;
    }
    let sy = 0;
    let ty = 0;

    node.targetLinks.sort((a, b) => {
      const targetA = links[a]?.target;
      const targetB = links[b]?.target;
      if (targetA == null || targetB == null) {
        return 0;
      }
      const yA = tree[targetA]?.y;
      const yB = tree[targetB]?.y;
      if (yA == null || yB == null) {
        return 0;
      }
      return yA - yB;
    });
    node.sourceLinks.sort((a, b) => {
      const sourceA = links[a]?.source;
      const sourceB = links[b]?.source;
      if (sourceA == null || sourceB == null) {
        return 0;
      }
      const yA = tree[sourceA]?.y;
      const yB = tree[sourceB]?.y;
      if (yA == null || yB == null) {
        return 0;
      }
      return yA - yB;
    });

    for (let j = 0, tLen = node.targetLinks.length; j < tLen; j++) {
      const targetLink = node.targetLinks[j];
      if (targetLink == null) {
        continue;
      }
      const link = links[targetLink];

      if (link) {
        link.sy = sy;
        sy += link.dy;
      }
    }

    for (let j = 0, sLen = node.sourceLinks.length; j < sLen; j++) {
      const sourceLink = node.sourceLinks[j];
      if (sourceLink == null) {
        continue;
      }
      const link = links[sourceLink];

      if (link) {
        link.ty = ty;
        ty += link.dy;
      }
    }
  }
};

const getLinkYAtX = (sourceNode: SankeyNode, targetNode: SankeyNode, link: LinkDataItemDy, x: number): number => {
  const sourceX = sourceNode.x + sourceNode.dx;
  const targetX = targetNode.x;
  const progress = targetX === sourceX ? 0 : (x - sourceX) / (targetX - sourceX);
  const boundedProgress = Math.min(Math.max(progress, 0), 1);
  const sourceY = sourceNode.y + (link.sy ?? 0) + link.dy / 2;
  const targetY = targetNode.y + (link.ty ?? 0) + link.dy / 2;

  return cubicValue(sourceY, sourceY, targetY, targetY, boundedProgress);
};

const resolveNodeLinkCollisions = (
  tree: SankeyNode[],
  depthTree: SankeyNode[][],
  links: LinkDataItemDy[],
  height: number,
  nodePadding: number,
) => {
  const depthByNode = new Map<SankeyNode, number>();

  for (let depth = 0; depth < depthTree.length; depth++) {
    const nodes = depthTree[depth];
    if (nodes == null) {
      continue;
    }

    for (const node of nodes) {
      depthByNode.set(node, depth);
    }
  }

  for (let depth = 0; depth < depthTree.length; depth++) {
    const nodes = depthTree[depth];
    if (nodes == null || nodes.length === 0) {
      continue;
    }

    const depthX = nodes[0] == null ? undefined : nodes[0].x + nodes[0].dx / 2;
    if (depthX == null) {
      continue;
    }

    const fixedObstacles = links.flatMap(link => {
      const sourceNode = tree[link.source];
      const targetNode = tree[link.target];
      if (sourceNode == null || targetNode == null) {
        return [];
      }

      const sourceDepth = depthByNode.get(sourceNode);
      const targetDepth = depthByNode.get(targetNode);
      if (sourceDepth == null || targetDepth == null) {
        return [];
      }

      if (depth <= Math.min(sourceDepth, targetDepth) || depth >= Math.max(sourceDepth, targetDepth)) {
        return [];
      }

      const y = getLinkYAtX(sourceNode, targetNode, link, depthX) - link.dy / 2;
      return [{ y, dy: link.dy, fixed: true as const }];
    });

    const containedNodeObstacles = fixedObstacles.filter(obstacle =>
      nodes.some(node => node.y >= obstacle.y && node.y + node.dy <= obstacle.y + obstacle.dy),
    );

    if (containedNodeObstacles.length === 0) {
      continue;
    }

    type CollisionItem = { node: SankeyNode; fixed: false } | { y: number; dy: number; fixed: true };
    const getItemY = (item: CollisionItem): number => (item.fixed ? item.y : item.node.y);
    const getItemHeight = (item: CollisionItem): number => (item.fixed ? item.dy : item.node.dy);
    let items: CollisionItem[] = [
      ...nodes.map(node => ({ node, fixed: false as const })),
      ...containedNodeObstacles,
    ].sort((a, b) => getItemY(a) - getItemY(b));

    let nextY = 0;
    for (const item of items) {
      if (item.fixed) {
        nextY = Math.max(nextY, item.y + item.dy + nodePadding);
        continue;
      }

      if (item.node.y < nextY) {
        item.node.y = nextY;
      }
      nextY = item.node.y + item.node.dy + nodePadding;
    }

    items = items.sort((a, b) => getItemY(a) - getItemY(b));

    let previousY = height + nodePadding;
    for (let i = items.length - 1; i >= 0; i--) {
      const item = items[i];
      if (item == null) {
        continue;
      }

      if (item.fixed) {
        previousY = Math.min(previousY, item.y - nodePadding);
        continue;
      }

      // This backward pass only keeps moved nodes within the chart bounds.
      // It intentionally does not iterate again against fixed obstacles above,
      // because this fix is scoped to the fully-contained skipped-depth case.
      const dy = item.node.y + getItemHeight(item) + nodePadding - previousY;
      if (dy > 0) {
        item.node.y -= dy;
      }
      previousY = item.node.y;
    }
  }
};

export const computeData = ({
  data,
  width,
  height,
  iterations,
  nodeWidth,
  nodePadding,
  sort,
  verticalAlign,
  align,
}: {
  data: SankeyData;
  width: number;
  height: number;
  iterations: number;
  nodeWidth: number;
  nodePadding: number;
  sort: boolean;
  verticalAlign: SankeyVerticalAlign;
  align: 'left' | 'justify';
}): {
  nodes: ReadonlyArray<SankeyNode>;
  links: ReadonlyArray<SankeyLink>;
} => {
  const { links } = data;
  const { tree } = getNodesTree(data, width, nodeWidth, align);
  const depthTree = getDepthTree(tree);
  const linksWithDy: Array<LinkDataItemDy> = updateYOfTree(depthTree, height, nodePadding, links, verticalAlign);

  resolveCollisions(depthTree, height, nodePadding, sort);

  if (verticalAlign === 'justify') {
    let alpha = 1;
    for (let i = 1; i <= iterations; i++) {
      relaxRightToLeft(tree, depthTree, linksWithDy, (alpha *= 0.99));

      resolveCollisions(depthTree, height, nodePadding, sort);

      relaxLeftToRight(tree, depthTree, linksWithDy, alpha);

      resolveCollisions(depthTree, height, nodePadding, sort);
    }
  }

  updateYOfLinks(tree, linksWithDy);
  resolveNodeLinkCollisions(tree, depthTree, linksWithDy, height, nodePadding);
  updateYOfLinks(tree, linksWithDy);

  // @ts-expect-error updateYOfLinks modifies the links array to add sy and ty in place
  const newLinks: ReadonlyArray<SankeyLink> = linksWithDy;

  return { nodes: tree, links: newLinks };
};

const getNodeCoordinateOfTooltip = (item: NodeProps) => {
  return { x: +item.x + +item.width / 2, y: +item.y + +item.height / 2 };
};

const getLinkCoordinateOfTooltip = (item: LinkProps): Coordinate | undefined => {
  return 'sourceX' in item
    ? {
        x: (item.sourceX + item.targetX) / 2,
        y: (item.sourceY + item.targetY) / 2,
      }
    : undefined;
};

type SankeyTooltipPayload = { payload: SankeyNode | SankeyLink; name: unknown; value: unknown; color?: string };

/**
 * Returns true if the value is a color that paints something, as opposed to a missing color or `none`.
 * @param value fill or stroke
 */
function isPaint(value: unknown): value is string {
  return typeof value === 'string' && value !== 'none';
}

type PaintedProps = { fill?: unknown; stroke?: unknown; style?: unknown };

/**
 * Returns the color that a node or link is actually painted with.
 * Inline `style` wins over the presentation attribute, same as in the browser.
 * @param props resolved props of a node or link
 * @param key which paint to read
 * @returns the color, or undefined if the shape is not painted with a color
 */
function getRenderedPaint(props: PaintedProps | undefined, key: 'fill' | 'stroke'): string | undefined {
  if (props == null) {
    return undefined;
  }
  const { style } = props;
  const fromStyle: unknown = style != null && typeof style === 'object' ? Reflect.get(style, key) : undefined;
  if (fromStyle != null) {
    return isPaint(fromStyle) ? fromStyle : undefined;
  }
  const fromAttribute = props[key];
  return isPaint(fromAttribute) ? fromAttribute : undefined;
}

const getPayloadOfTooltip = (
  item: { payload: SankeyNode | SankeyLink } & PaintedProps,
  type: SankeyElementType,
  nameKey: DataKey<SankeyLink | SankeyNode, string> | undefined,
): SankeyTooltipPayload | undefined => {
  const { payload } = item;
  if (type === 'node') {
    return {
      payload,
      name: getValueByDataKey(payload, nameKey, ''),
      value: getValueByDataKey(payload, 'value'),
      color: getRenderedPaint(item, 'fill'),
    };
  }
  if ('source' in payload && payload.source && payload.target) {
    // @ts-expect-error we're sending number indexes as source and target, but getValueByDataKey expects objects
    const sourceName = getValueByDataKey(payload.source, nameKey, '');
    // @ts-expect-error we're sending number indexes as source and target, but getValueByDataKey expects objects
    const targetName = getValueByDataKey(payload.target, nameKey, '');

    return {
      payload,
      name: `${sourceName} - ${targetName}`,
      value: getValueByDataKey(payload, 'value'),
      color: getRenderedPaint(item, 'stroke'),
    };
  }

  return undefined;
};

export const sankeyPayloadSearcher: TooltipPayloadSearcher = (
  _: unknown,
  activeIndex: TooltipIndex,
  computedData?: unknown,
  nameKey?,
): SankeyTooltipPayload | undefined => {
  if (activeIndex == null || typeof activeIndex !== 'string') {
    return undefined;
  }
  if (computedData == null || typeof computedData !== 'object') {
    return undefined;
  }
  const splitIndex = activeIndex.split('-');
  const [targetType, index] = splitIndex;
  const item = get(computedData, `${targetType}s[${index}]`);
  if (item) {
    // @ts-expect-error nameKey type does not match SankeyElementType
    const payload = getPayloadOfTooltip(item, targetType as SankeyElementType, nameKey);
    return payload;
  }
  return undefined;
};

const options: ChartOptions = {
  chartName: 'Sankey',
  defaultTooltipEventType: 'item',
  validateTooltipEventTypes: ['item'],
  tooltipPayloadSearcher: sankeyPayloadSearcher,
  eventEmitter: undefined,
};

const SetSankeyTooltipEntrySettings = React.memo(
  ({
    dataKey,
    nameKey,
    stroke,
    strokeWidth,
    fill,
    name,
    data,
    id,
  }: Pick<InternalSankeyProps, 'dataKey' | 'nameKey' | 'stroke' | 'strokeWidth' | 'fill' | 'name' | 'data' | 'id'>) => {
    const tooltipEntrySettings: TooltipPayloadConfiguration = {
      dataDefinedOnItem: data,
      getPosition: noop,
      settings: {
        stroke,
        strokeWidth,
        fill,
        dataKey,
        name,
        nameKey,
        hide: false,
        type: undefined,
        color: fill,
        unit: '',
        graphicalItemId: id,
      },
    };
    return <SetTooltipEntrySettings tooltipEntrySettings={tooltipEntrySettings} />;
  },
);

/**
 * A link in the Sankey data.
 *
 * Valid SVG properties such as `stroke`, `strokeDasharray`, `opacity` or `className` are spread on the link path.
 * `id` and `d` are not, because ids must be unique and Sankey computes the path itself.
 * With a theme, a link that defines its own `fill` or `stroke` ignores the theme colors.
 */
interface LinkDataItem
  extends ColorStyles2D, Omit<SVGPropsNoEvents<SVGProps<SVGPathElement>>, keyof ColorStyles2D | 'id' | 'target' | 'd'> {
  source: number;
  target: number;
  value: number;
}

/**
 * @since 3.7
 * @public
 */
export interface NodeProps extends Omit<SVGProps<SVGRectElement>, 'height' | 'width'> {
  height: number;
  width: number;
  payload: SankeyNode;
  index: number;
  x: number;
  y: number;
}

/**
 * @since 3.7
 * @public
 */
export interface LinkProps extends SVGProps<SVGPathElement> {
  sourceX: number;
  targetX: number;
  sourceY: number;
  targetY: number;
  sourceControlX: number;
  targetControlX: number;
  sourceRelativeY: number;
  targetRelativeY: number;
  linkWidth: number;
  index: number;
  // payload is SankeyLink except source and target are now Node objects instead of numbers
  payload: Omit<SankeyLink, 'source' | 'target'> & { source: SankeyNode; target: SankeyNode };
}

/**
 * @since 3.7
 * @public
 */
export interface SankeyData {
  nodes: any[];
  links: LinkDataItem[];
}

// TODO: improve types - NodeOptions uses SankeyNode, LinkOptions uses LinkProps. Standardize.
/**
 * @since 3.7
 * @public
 */
export type SankeyNodeOptions =
  ReactElement<SVGProps<SVGRectElement>> | ((props: NodeProps) => ReactNode) | RectangleProps;

/**
 * @since 3.11
 * @public
 */
export type SankeyLinkOptions =
  ReactElement<SVGProps<SVGPathElement>> | ((props: LinkProps) => ReactNode) | SVGProps<SVGPathElement>;

interface SankeyProps extends EventThrottlingProps {
  /**
   * Name represents each sector in the tooltip.
   * This allows you to extract the name from the data:
   *
   * - `string`: the name of the field in the data object;
   * - `number`: the index of the field in the data;
   * - `function`: a function that receives the data object and returns the name.
   *
   * @defaultValue name
   */
  nameKey?: DataKey<any>;
  /**
   * dataKey prop in Sankey defines which key in the link objects represents the value of the link _in Tooltip only_.
   *
   * Unlike other charts where dataKey is used to extract values from the data array, in Sankey charts,
   * the value of each link is directly taken from the 'value' property of the link objects.
   *
   * @default 'value'
   */
  dataKey?: DataKey<any>;
  /**
   * The width of chart container.
   * Can be a number or a percent string like "100%".
   *
   * @see {@link https://recharts.github.io/en-US/guide/sizes/ Chart sizing guide}
   */
  width?: number | Percent;
  /**
   * The height of chart container.
   * Can be a number or a percent string like "100%".
   *
   * @see {@link https://recharts.github.io/en-US/guide/sizes/ Chart sizing guide}
   */
  height?: number | Percent;
  /**
   * The source data, including the array of nodes, and the relationships, represented by links.
   *
   * Note that Sankey requires a specific data structure.
   * Each node should have a unique index in the nodes array, and each link should reference these nodes by their indices.
   * This is different from other chart types in Recharts, which accept arbitrary data.
   *
   * @example
   * nodes: [
   *   { name: 'Visit' },
   *   { name: 'Direct-Favourite' },
   *   { name: 'Page-Click' },
   *   { name: 'Detail-Favourite' },
   *   { name: 'Lost' },
   * ],
   * links: [
   *   { source: 0, target: 1, value: 3728.3 },
   *   { source: 0, target: 2, value: 354170 },
   *   { source: 2, target: 3, value: 62429 },
   *   { source: 2, target: 4, value: 291741 },
   * ],
   */
  data: SankeyData;
  /**
   * The padding between the nodes
   * @default 10
   */
  nodePadding?: number;
  /**
   * The width of node
   * @default 10
   */
  nodeWidth?: number;
  /**
   * The curvature of width
   * @default 0.5
   */
  linkCurvature?: number;
  /**
   * The number of the iterations between the links
   * @default 32
   */
  iterations?: number;
  /**
   * If set an object, the option is the configuration of nodes.
   * If set a React element, the option is the custom react element of drawing the nodes.
   *
   * @example <Sankey node={MyCustomComponent} />
   * @example <Sankey node={{stroke: #77c878, strokeWidth: 2}} />
   */
  node?: SankeyNodeOptions;
  /**
   * Renders one label for each node. Options:
   * - `true`: renders default labels with the node name;
   * - `false`: no labels are rendered;
   * - `object`: the props of LabelList component;
   * - `ReactElement`: a custom SVG label element, such as `<text>` or `<g>`.
   *   HTML elements such as `<div>` are not valid inside the chart SVG and may trigger React DOM warnings.
   * - `function`: a render function of custom label.
   *
   * @defaultValue false
   *
   * @example <Sankey label />
   * @example <Sankey label={{ position: 'right', fill: '#333' }} />
   * @example <Sankey><LabelList position="inside" /></Sankey>
   */
  label?: ImplicitLabelListType;
  /**
   * If set an object, the option is the configuration of links.
   * If set a React element, the option is the custom react element of drawing the links.
   *
   * @example <Sankey link={MyCustomComponent} />
   * @example <Sankey link={{ fill: #77c878 }} />
   */
  link?: SankeyLinkOptions;
  style?: React.CSSProperties;
  className?: string;
  children?: ReactNode;
  /**
   * Turn on accessibility support for keyboard-only and screen reader users.
   *
   * @defaultValue true
   */
  accessibilityLayer?: boolean;
  title?: string;
  desc?: string;
  /**
   * Empty space around the container.
   *
   * @defaultValue {"top":5,"right":5,"bottom":5,"left":5}
   */
  margin?: Partial<Margin>;
  /**
   * The customized event handler of click on the area in this group
   */
  onClick?: (item: NodeProps | LinkProps, type: SankeyElementType, e: MouseEvent<SVGGraphicsElement>) => void;
  /**
   * The customized event handler of mouseenter on the area in this group
   */
  onMouseEnter?: (item: NodeProps | LinkProps, type: SankeyElementType, e: MouseEvent<SVGGraphicsElement>) => void;
  /**
   * The customized event handler of mouseleave on the area in this group
   */
  onMouseLeave?: (item: NodeProps | LinkProps, type: SankeyElementType, e: MouseEvent<SVGGraphicsElement>) => void;
  /**
   * Whether to sort the nodes on the y axis, or to display them as user-defined.
   * @default true
   */
  sort?: boolean;
  /**
   * Controls the vertical spacing of nodes within a depth. 'justify' distributes nodes evenly and balances link paths, while 'top' positions the group starting from the top edge of the chart.
   * @default 'justify'
   */
  verticalAlign?: SankeyVerticalAlign;
  /**
   * If set to 'justify', the start nodes will be aligned to the left edge of the chart and the end nodes will be aligned to the right edge of the chart. If set to 'left', the start nodes will be aligned to the left edge of the chart.
   * @default 'justify'
   */
  align?: 'left' | 'justify';
  /**
   * The customized event handler of touchstart on the chart wrapper.
   */
  onTouchStart?: TouchEventHandler<HTMLDivElement>;
  /**
   * The customized event handler of touchmove on the chart wrapper.
   */
  onTouchMove?: TouchEventHandler<HTMLDivElement>;
  /**
   * The customized event handler of touchend on the chart wrapper.
   */
  onTouchEnd?: TouchEventHandler<HTMLDivElement>;
}

/**
 * @since 3.7
 * @public
 */
export type Props = Omit<SVGProps<SVGSVGElement>, keyof SankeyProps> & SankeyProps;

/**
 * @since 3.8
 * @public
 */
export type SankeyElementType = 'node' | 'link';

/**
 * Link styles used when there is no theme. A themed Sankey does not use these at all.
 */
const legacyLinkStyles = { stroke: '#333', strokeOpacity: '0.2' } as const;

/**
 * Node styles used when there is no theme. A themed Sankey does not use these at all.
 */
const legacyNodeStyles = { fill: '#0088fe', fillOpacity: '0.8' } as const;

/**
 * @param option the `link` prop
 * @param props resolved props of the link
 * @param hasTheme true if a theme is active, in which case the legacy styles are not applied
 */
function renderLinkItem(option: SankeyLinkOptions | undefined, props: LinkProps, hasTheme: boolean) {
  if (React.isValidElement(option)) {
    return React.cloneElement(option, props);
  }
  if (typeof option === 'function') {
    return option(props);
  }

  const { sourceX, sourceY, sourceControlX, targetX, targetY, targetControlX, linkWidth, className, ...others } = props;

  return (
    <path
      d={`
          M${sourceX},${sourceY}
          C${sourceControlX},${sourceY} ${targetControlX},${targetY} ${targetX},${targetY}
        `}
      fill="none"
      {...(hasTheme ? undefined : legacyLinkStyles)}
      strokeWidth={linkWidth}
      {...svgPropertiesNoEvents(others)}
      className={clsx('recharts-sankey-link', className)}
    />
  );
}

const buildLinkProps = ({
  link,
  nodes,
  left,
  top,
  i,
  linkContent,
  linkCurvature,
  themeStyles,
  ownStyles,
}: {
  link: SankeyLink;
  nodes: ReadonlyArray<SankeyNode>;
  top: number;
  left: number;
  linkContent: SankeyLinkOptions | undefined;
  i: number;
  linkCurvature: number;
  /**
   * Styles from the theme. Explicit props from `linkContent` override these.
   */
  themeStyles: ColorStyles2D;
  /**
   * SVG props defined in the link data entry. These override everything else.
   */
  ownStyles: EntrySvgProps;
}): LinkProps | undefined => {
  const { sy: sourceRelativeY, ty: targetRelativeY, dy: linkWidth } = link;
  const sourceNode = nodes[link.source];
  const targetNode = nodes[link.target];
  if (sourceNode == null || targetNode == null) {
    return undefined;
  }
  const sourceX = sourceNode.x + sourceNode.dx + left;
  const targetX = targetNode.x + left;
  const interpolationFunc = interpolationGenerator(sourceX, targetX);
  const sourceControlX = interpolationFunc(linkCurvature);
  const targetControlX = interpolationFunc(1 - linkCurvature);
  const sourceY = sourceNode.y + sourceRelativeY + linkWidth / 2 + top;
  const targetY = targetNode.y + targetRelativeY + linkWidth / 2 + top;

  // The geometry comes last, so that `targetX` and `targetY`, which are also valid SVG attributes, can't move the link.
  // @ts-expect-error linkContent is passing in unknown props
  const linkProps: LinkProps = {
    ...themeStyles,
    ...svgPropertiesNoEventsFromUnknown(linkContent),
    ...ownStyles,
    sourceX,
    targetX,
    sourceY,
    targetY,
    sourceControlX,
    targetControlX,
    sourceRelativeY,
    targetRelativeY,
    linkWidth,
    index: i,
    payload: { ...link, source: sourceNode, target: targetNode },
  };

  return linkProps;
};

function SankeyLinkElement({
  graphicalItemId,
  props,
  i,
  linkContent,
  onMouseEnter,
  onMouseLeave,
  onClick,
  dataKey,
}: {
  graphicalItemId: GraphicalItemId;
  props: LinkProps;
  i: number;
  linkContent: SankeyLinkOptions | undefined;
  onMouseEnter: (linkProps: LinkProps, e: MouseEvent<SVGGraphicsElement>) => void;
  onMouseLeave: (linkProps: LinkProps, e: MouseEvent<SVGGraphicsElement>) => void;
  onClick: (linkProps: LinkProps, e: MouseEvent<SVGGraphicsElement>) => void;
  dataKey: DataKey<any>;
}) {
  const activeCoordinate = getLinkCoordinateOfTooltip(props);
  const activeIndex = `link-${i}`;
  const hasTheme = useRechartsTheme() != null;

  const dispatch = useAppDispatch();

  const events = {
    onMouseEnter: (e: MouseEvent<SVGGraphicsElement>) => {
      dispatch(
        setActiveMouseOverItemIndex({
          activeIndex,
          activeDataKey: dataKey,
          activeCoordinate,
          activeGraphicalItemId: graphicalItemId,
        }),
      );
      onMouseEnter(props, e);
    },
    onMouseLeave: (e: MouseEvent<SVGGraphicsElement>) => {
      dispatch(mouseLeaveItem());
      onMouseLeave(props, e);
    },
    onClick: (e: MouseEvent<SVGGraphicsElement>) => {
      dispatch(
        setActiveClickItemIndex({
          activeIndex,
          activeDataKey: dataKey,
          activeCoordinate,
          activeGraphicalItemId: graphicalItemId,
        }),
      );
      onClick(props, e);
    },
  };

  const item = renderLinkItem(linkContent, props, hasTheme);
  return (
    <Layer {...events} data-recharts-item-index={`link-${i}`} data-recharts-item-id={graphicalItemId}>
      {item}
    </Layer>
  );
}

function AllSankeyLinkElements({
  graphicalItemId,
  modifiedLinks,
  links,
  linkContent,
  onMouseEnter,
  onMouseLeave,
  onClick,
  dataKey,
}: {
  graphicalItemId: GraphicalItemId;
  modifiedLinks: ReadonlyArray<LinkProps>;
  links: ReadonlyArray<SankeyLink>;
  linkContent: SankeyLinkOptions | undefined;
  onMouseEnter: (linkProps: LinkProps, e: MouseEvent<SVGGraphicsElement>) => void;
  onMouseLeave: (linkProps: LinkProps, e: MouseEvent<SVGGraphicsElement>) => void;
  onClick: (linkProps: LinkProps, e: MouseEvent<SVGGraphicsElement>) => void;
  dataKey: DataKey<any>;
}) {
  return (
    <Layer className="recharts-sankey-links" key="recharts-sankey-links">
      {links.map((link: SankeyLink, i: number) => {
        const linkProps = modifiedLinks[i];
        if (linkProps == null) {
          return null;
        }
        return (
          <SankeyLinkElement
            graphicalItemId={graphicalItemId}
            key={`link-${link.source}-${link.target}-${link.value}-${i}`}
            props={linkProps}
            linkContent={linkContent}
            i={i}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            onClick={onClick}
            dataKey={dataKey}
          />
        );
      })}
    </Layer>
  );
}

/**
 * The fill the node is actually rendered with.
 *
 * `renderNodeItem` puts the legacy default fill on the rectangle first and spreads the node props over
 * it, so an explicit `fill` wins over the default. An inline `style.fill` wins over the `fill`
 * attribute in the CSS cascade, so it wins over both.
 *
 * @param nodeProps resolved props of the node
 * @param hasTheme true if a theme is active, in which case the legacy styles are not applied
 * @returns the fill of the rendered node, undefined when the node has no fill of its own
 */
function getRenderedNodeFill(nodeProps: NodeProps, hasTheme: boolean): string | undefined {
  const styleFill: unknown = nodeProps.style?.fill;
  if (typeof styleFill === 'string') {
    return styleFill;
  }
  if (typeof nodeProps.fill === 'string') {
    return nodeProps.fill;
  }
  if (!hasTheme) {
    return legacyNodeStyles.fill;
  }
  return undefined;
}

/**
 * @param option the `node` prop
 * @param props resolved props of the node
 * @param hasTheme true if a theme is active, in which case the legacy styles are not applied
 */
/**
 * @param option the `node` prop
 * @param props resolved props of the node
 * @param hasTheme true if a theme is active, in which case the legacy styles are not applied
 * @param fillDefinition the fill definition of the node, if it paints with one. It gets the color of the node.
 */
function renderNodeItem(
  option: SankeyNodeOptions | undefined,
  props: NodeProps,
  hasTheme: boolean,
  fillDefinition: ComponentType<RechartsFillDefinitionProps> | undefined,
) {
  if (React.isValidElement(option)) {
    return React.cloneElement(option, props);
  }
  if (typeof option === 'function') {
    return option(props);
  }

  return (
    // @ts-expect-error recharts radius is not compatible with SVG radius
    <Rectangle
      {...(hasTheme ? undefined : legacyNodeStyles)}
      {...svgPropertiesNoEvents(props)}
      {...(fillDefinition == null
        ? undefined
        : { fill: { color: getRenderedNodeFill(props, hasTheme), definition: fillDefinition } })}
      className={clsx('recharts-sankey-node', props.className)}
    />
  );
}

const buildNodeProps = ({
  node,
  nodeContent,
  top,
  left,
  i,
  themeStyles,
  ownStyles,
}: {
  node: SankeyNode;
  nodeContent: SankeyNodeOptions | undefined;
  top: number;
  left: number;
  i: number;
  /**
   * Styles from the theme. Explicit props from `nodeContent` override these.
   */
  themeStyles: ColorStyles2D;
  /**
   * SVG props defined in the node data entry. These override everything else, except the position and size.
   */
  ownStyles: EntrySvgProps;
}) => {
  const { x, y, dx, dy } = node;
  // @ts-expect-error nodeContent is passing in unknown props
  const nodeProps: NodeProps = {
    ...themeStyles,
    ...svgPropertiesNoEventsFromUnknown(nodeContent),
    ...ownStyles,
    x: x + left,
    y: y + top,
    width: dx,
    height: dy,
    index: i,
    payload: node,
  };
  return nodeProps;
};

function NodeElement({
  graphicalItemId,
  props,
  fillDefinition,
  nodeContent,
  i,
  onMouseEnter,
  onMouseLeave,
  onClick,
  dataKey,
}: {
  graphicalItemId: GraphicalItemId;
  props: NodeProps;
  fillDefinition: ComponentType<RechartsFillDefinitionProps> | undefined;
  nodeContent: SankeyNodeOptions | undefined;
  i: number;
  onMouseEnter: (nodeProps: NodeProps, e: MouseEvent<SVGGraphicsElement>) => void;
  onMouseLeave: (nodeProps: NodeProps, e: MouseEvent<SVGGraphicsElement>) => void;
  onClick: (nodeProps: NodeProps, e: MouseEvent<SVGGraphicsElement>) => void;
  dataKey: DataKey<any>;
}) {
  const dispatch = useAppDispatch();

  const activeCoordinate = getNodeCoordinateOfTooltip(props);
  const activeIndex = `node-${i}`;
  const hasTheme = useRechartsTheme() != null;

  const events = {
    onMouseEnter: (e: MouseEvent<SVGGraphicsElement>) => {
      dispatch(
        setActiveMouseOverItemIndex({
          activeIndex,
          activeDataKey: dataKey,
          activeCoordinate,
          activeGraphicalItemId: graphicalItemId,
        }),
      );
      onMouseEnter(props, e);
    },
    onMouseLeave: (e: MouseEvent<SVGGraphicsElement>) => {
      dispatch(mouseLeaveItem());
      onMouseLeave(props, e);
    },
    onClick: (e: MouseEvent<SVGGraphicsElement>) => {
      dispatch(
        setActiveClickItemIndex({
          activeIndex,
          activeDataKey: dataKey,
          activeCoordinate,
          activeGraphicalItemId: graphicalItemId,
        }),
      );
      onClick(props, e);
    },
  };

  const item = renderNodeItem(nodeContent, props, hasTheme, fillDefinition);
  return (
    <Layer {...events} data-recharts-item-index={`node-${i}`} data-recharts-item-id={graphicalItemId}>
      {item}
    </Layer>
  );
}

/**
 * Publishes one cartesian label-list entry per node so that `LabelList`,
 * and the implicit `label` prop, can draw node labels like in other charts.
 *
 * The entry value is the node name read through `nameKey`, so labels honor the
 * same accessor as the tooltip. The entry fill is the fill the node renders with,
 * so a label without an explicit fill inherits the color of its node.
 */
function SankeyLabelListProvider({
  nodes,
  nameKey,
  children,
}: {
  nodes: ReadonlyArray<NodeProps>;
  nameKey: Props['nameKey'];
  children: ReactNode;
}) {
  const hasTheme = useRechartsTheme() != null;
  /*
   * A label that is drawn on top of a node swallows the hover and the click of that node, so the labels
   * of a Sankey do not take pointer events. A user that sets `pointerEvents` on a `LabelList` keeps
   * their own value.
   */
  const childrenWithPointerEvents = React.Children.map(children, child => {
    if (!React.isValidElement<LabelListProps>(child) || child.type !== LabelList) {
      return child;
    }
    return React.cloneElement(child, { pointerEvents: child.props.pointerEvents ?? 'none' });
  });
  const labelListEntries: ReadonlyArray<CartesianLabelListEntry> = useMemo(
    () =>
      nodes.map((nodeProps): CartesianLabelListEntry => {
        const viewBox: TrapezoidViewBox = {
          x: nodeProps.x,
          y: nodeProps.y,
          width: nodeProps.width,
          lowerWidth: nodeProps.width,
          upperWidth: nodeProps.width,
          height: nodeProps.height,
        };
        return {
          ...viewBox,
          // @ts-expect-error the same accessor the tooltip reads, but the node union does not accept a plain string dataKey
          value: getValueByDataKey(nodeProps.payload, nameKey, ''),
          payload: nodeProps.payload,
          parentViewBox: undefined,
          viewBox,
          fill: getRenderedNodeFill(nodeProps, hasTheme),
        };
      }),
    [nodes, nameKey, hasTheme],
  );

  return (
    <CartesianLabelListContextProvider value={labelListEntries}>
      {childrenWithPointerEvents}
    </CartesianLabelListContextProvider>
  );
}

function AllNodeElements({
  graphicalItemId,
  modifiedNodes,
  nodeFillDefinitions,
  nodeContent,
  onMouseEnter,
  onMouseLeave,
  onClick,
  dataKey,
}: {
  graphicalItemId: GraphicalItemId;
  modifiedNodes: ReadonlyArray<NodeProps>;
  /**
   * The fill definition of each node, by index.
   */
  nodeFillDefinitions: ReadonlyArray<ComponentType<RechartsFillDefinitionProps> | undefined>;
  nodeContent: SankeyNodeOptions | undefined;
  onMouseEnter: (nodeProps: NodeProps, e: MouseEvent<SVGGraphicsElement>) => void;
  onMouseLeave: (nodeProps: NodeProps, e: MouseEvent<SVGGraphicsElement>) => void;
  onClick: (nodeProps: NodeProps, e: MouseEvent<SVGGraphicsElement>) => void;
  dataKey: DataKey<any>;
}) {
  return (
    <Layer className="recharts-sankey-nodes" key="recharts-sankey-nodes">
      {modifiedNodes.map((modifiedNode, i) => {
        return (
          <NodeElement
            graphicalItemId={graphicalItemId}
            key={`node-${modifiedNode.index}-${modifiedNode.x}-${modifiedNode.y}`}
            props={modifiedNode}
            fillDefinition={nodeFillDefinitions[i]}
            nodeContent={nodeContent}
            i={i}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            onClick={onClick}
            dataKey={dataKey}
          />
        );
      })}
    </Layer>
  );
}

/**
 * Stroke opacity of links that take their color from the theme.
 *
 * Links are painted in the color of their source node, so that a flow keeps its color
 * from one end to the other. They are drawn with reduced opacity so that the nodes stand out,
 * and so that overlapping links stay see-through.
 */
export const THEMED_LINK_STROKE_OPACITY = 0.4;

/**
 * SVG props read from a node or link data entry.
 */
type EntrySvgProps = Partial<Record<string, unknown>>;

type ResolvedStyles = {
  /**
   * Styles from the theme. Explicit props override these.
   */
  themeStyles: ColorStyles2D;
  /**
   * SVG props from the data entry. These override the explicit props.
   */
  ownStyles: EntrySvgProps;
};

type ResolvedNodeStyles = ResolvedStyles & {
  /**
   * The fill definition of the node: from its data entry, from the `node` prop, or from the theme.
   */
  fillDefinition: ComponentType<RechartsFillDefinitionProps> | undefined;
};

/**
 * Reads the SVG props that a node or link data entry applies to its shape.
 *
 * - `id` is removed, because ids must be unique on the page and the data entry is not the only place they could come from.
 * - `target` is removed, because in a link it is the index of the target node, not the SVG `target` attribute.
 * - `d` is removed, because Sankey computes the link path. Node position and size are set after these props for the same reason.
 * @param entry entry from `data.nodes` or `data.links`
 */
function getEntrySvgProps(entry: unknown): EntrySvgProps {
  const { id, target, d, ...svgProps } = svgPropertiesNoEventsFromUnknown(entry) ?? {};
  const result: EntrySvgProps = {};
  // Skip null and undefined, so that `{ stroke: undefined }` keeps the stroke from props, the theme or the defaults.
  for (const key in svgProps) {
    if (Object.prototype.hasOwnProperty.call(svgProps, key)) {
      const value: unknown = key === 'fill' ? readEntryFill(entry).color : Reflect.get(svgProps, key);
      // a fill object counts by its color; it paints through its definition
      if (value != null) {
        result[key] = value;
      }
    }
  }
  return result;
}

/**
 * Resolves the theme and data styles of a single node.
 *
 * Valid SVG props from the data entry are always spread on the node, with or without a theme.
 *
 * With a theme, nodes take the theme colors by their index in `data.nodes`,
 * so that a node keeps its color when the layout or sorting changes.
 * A node whose data entry or `node` prop defines its own `fill` or `stroke` drops the theme fill and stroke together,
 * and keeps the other theme styles.
 * @param themeGraphicalItems graphicalItems of the active theme, or undefined if there is no theme
 * @param themeFillObjects the fill object of each theme entry, from {@link useThemeFillObjects}
 * @param dataNode entry from `data.nodes`
 * @param index index of the node in `data.nodes`
 * @param nodeContent the `node` prop
 */
function resolveNodeStyles(
  themeGraphicalItems: ReadonlyArray<ColorGraphicalItemStyle> | undefined,
  themeFillObjects: ReadonlyArray<RechartsFill | undefined>,
  dataNode: unknown,
  index: number,
  nodeContent: SankeyNodeOptions | undefined,
): ResolvedNodeStyles {
  const ownStyles = getEntrySvgProps(dataNode);
  const ownFillDefinition =
    readEntryFill(dataNode).fillObject?.definition ?? readEntryFill(nodeContent).fillObject?.definition;
  if (themeGraphicalItems == null) {
    return { themeStyles: {}, ownStyles, fillDefinition: ownFillDefinition };
  }
  const themeItem =
    themeGraphicalItems.length === 0 ? undefined : themeGraphicalItems[index % themeGraphicalItems.length];
  const hasExplicitColors = hasOwnColors(ownStyles) || hasOwnColors(svgPropertiesNoEventsFromUnknown(nodeContent));
  // Styles without a color of their own merge with the theme.
  return {
    themeStyles: getOwnStyles(hasExplicitColors ? withoutColors(themeItem) : themeItem),
    ownStyles,
    fillDefinition:
      ownFillDefinition ??
      (hasExplicitColors || themeFillObjects.length === 0
        ? undefined
        : themeFillObjects[index % themeFillObjects.length]?.definition),
  };
}

/**
 * Resolves the theme and data styles of a single link.
 *
 * Valid SVG props from the data entry are always spread on the link, with or without a theme.
 *
 * With a theme, links take the color of their source node, including colors from explicit props and from data,
 * and draw it with {@link THEMED_LINK_STROKE_OPACITY}. Explicit `link` props override these field by field,
 * so `link={{ stroke: 'red' }}` keeps the see-through links.
 * A link whose data entry defines its own `fill` or `stroke` drops the theme color, and keeps the theme opacity.
 * @param themeGraphicalItems graphicalItems of the active theme, or undefined if there is no theme
 * @param dataLink entry from `data.links`
 * @param sourceNodeProps resolved props of the source node
 */
function resolveLinkStyles(
  themeGraphicalItems: ReadonlyArray<ColorGraphicalItemStyle> | undefined,
  dataLink: unknown,
  sourceNodeProps: NodeProps | undefined,
): ResolvedStyles {
  const ownStyles = getEntrySvgProps(dataLink);
  if (themeGraphicalItems == null) {
    return { themeStyles: {}, ownStyles };
  }
  if (hasOwnColors(ownStyles)) {
    return { themeStyles: { strokeOpacity: THEMED_LINK_STROKE_OPACITY }, ownStyles };
  }
  const sourceColor = getRenderedPaint(sourceNodeProps, 'fill') ?? getRenderedPaint(sourceNodeProps, 'stroke');
  if (sourceColor == null) {
    return { themeStyles: {}, ownStyles };
  }
  return {
    themeStyles: { stroke: sourceColor, strokeOpacity: THEMED_LINK_STROKE_OPACITY },
    ownStyles,
  };
}

export const sankeyDefaultProps = {
  accessibilityLayer: true,
  align: 'justify',
  dataKey: 'value',
  iterations: 32,
  label: false,
  linkCurvature: 0.5,
  margin: { top: 5, right: 5, bottom: 5, left: 5 },
  nameKey: 'name',
  nodePadding: 10,
  nodeWidth: 10,
  sort: true,
  verticalAlign: 'justify',
  ...initialEventSettingsState,
} as const satisfies Partial<Props>;

type PropsWithResolvedDefaults = RequiresDefaultProps<Props, typeof sankeyDefaultProps>;

type InternalSankeyProps = WithIdRequired<PropsWithResolvedDefaults>;

function SankeyImpl(props: InternalSankeyProps) {
  const { className, style, children, id, ...others } = props;
  const {
    link,
    dataKey,
    node,
    label,
    nameKey,
    onMouseEnter,
    onMouseLeave,
    onClick,
    data,
    iterations,
    nodeWidth,
    nodePadding,
    sort,
    linkCurvature,
    margin,
    verticalAlign,
    align,
    accessibilityLayer,
    title,
    desc,
  } = props;

  const attrs = svgPropertiesNoEvents(others);

  let tabIndex: number | undefined, role: string | undefined;

  if (typeof attrs.tabIndex === 'number') {
    tabIndex = attrs.tabIndex;
  } else {
    tabIndex = accessibilityLayer ? 0 : undefined;
  }

  if (typeof attrs.role === 'string') {
    role = attrs.role;
  } else {
    role = accessibilityLayer ? 'application' : undefined;
  }

  const width = useChartWidth();
  const height = useChartHeight();
  const themeGraphicalItems = getColorGraphicalItems(useRechartsTheme()?.graphicalItems);
  const themeFillObjects = useThemeFillObjects();

  const { links, modifiedLinks, modifiedNodes, nodeFillDefinitions } = useMemo(() => {
    if (!data || !width || !height || width <= 0 || height <= 0) {
      return { nodes: [], links: [], modifiedLinks: [], modifiedNodes: [], nodeFillDefinitions: [] };
    }
    const contentWidth = width - (margin.left ?? 0) - (margin.right ?? 0);
    const contentHeight = height - (margin.top ?? 0) - (margin.bottom ?? 0);
    const computed = computeData({
      data,
      width: contentWidth,
      height: contentHeight,
      iterations,
      nodeWidth,
      nodePadding,
      sort,
      verticalAlign,
      align,
    });

    const top = margin.top || 0;
    const left = margin.left || 0;
    const newNodeFillDefinitions: Array<ComponentType<RechartsFillDefinitionProps> | undefined> = [];
    const newModifiedNodes = computed.nodes.map((n, i) => {
      const { themeStyles, ownStyles, fillDefinition } = resolveNodeStyles(
        themeGraphicalItems,
        themeFillObjects,
        data.nodes[i],
        i,
        node,
      );
      newNodeFillDefinitions.push(fillDefinition);
      return buildNodeProps({
        node: n,
        nodeContent: node,
        i,
        top,
        left,
        themeStyles,
        ownStyles,
      });
    });

    const newModifiedLinks = computed.links
      .map((l, i) => {
        const { themeStyles, ownStyles } = resolveLinkStyles(
          themeGraphicalItems,
          data.links[i],
          newModifiedNodes[l.source],
        );
        return buildLinkProps({
          link: l,
          nodes: computed.nodes,
          i,
          top,
          left,
          linkContent: link,
          linkCurvature,
          themeStyles,
          ownStyles,
        });
      })
      .filter(isNotNil);

    return {
      nodes: computed.nodes,
      links: computed.links,
      modifiedLinks: newModifiedLinks,
      modifiedNodes: newModifiedNodes,
      nodeFillDefinitions: newNodeFillDefinitions,
    };
  }, [
    data,
    width,
    height,
    margin,
    iterations,
    nodeWidth,
    nodePadding,
    sort,
    link,
    node,
    linkCurvature,
    align,
    verticalAlign,
    themeGraphicalItems,
    themeFillObjects,
  ]);

  const handleMouseEnter = useCallback(
    (item: NodeProps | LinkProps, type: SankeyElementType, e: MouseEvent<SVGGraphicsElement>) => {
      if (onMouseEnter) {
        onMouseEnter(item, type, e);
      }
    },
    [onMouseEnter],
  );

  const handleMouseLeave = useCallback(
    (item: NodeProps | LinkProps, type: SankeyElementType, e: MouseEvent<SVGGraphicsElement>) => {
      if (onMouseLeave) {
        onMouseLeave(item, type, e);
      }
    },
    [onMouseLeave],
  );

  const handleClick = useCallback(
    (item: NodeProps | LinkProps, type: SankeyElementType, e: MouseEvent<SVGGraphicsElement>) => {
      if (onClick) {
        onClick(item, type, e);
      }
    },
    [onClick],
  );

  if (!isPositiveNumber(width) || !isPositiveNumber(height) || !data || !data.links || !data.nodes) {
    return null;
  }

  return (
    <>
      <SetComputedData computedData={{ links: modifiedLinks, nodes: modifiedNodes }} />
      <Surface {...attrs} title={title} desc={desc} role={role} tabIndex={tabIndex} width={width} height={height}>
        <AllZIndexPortals isPanorama={false}>
          <SankeyLabelListProvider nodes={modifiedNodes} nameKey={nameKey}>
            {children}
            <AllSankeyLinkElements
              graphicalItemId={id}
              links={links}
              modifiedLinks={modifiedLinks}
              linkContent={link}
              dataKey={dataKey}
              onMouseEnter={(linkProps: LinkProps, e: MouseEvent<SVGGraphicsElement>) =>
                handleMouseEnter(linkProps, 'link', e)
              }
              onMouseLeave={(linkProps: LinkProps, e: MouseEvent<SVGGraphicsElement>) =>
                handleMouseLeave(linkProps, 'link', e)
              }
              onClick={(linkProps: LinkProps, e: MouseEvent<SVGGraphicsElement>) => handleClick(linkProps, 'link', e)}
            />
            <AllNodeElements
              graphicalItemId={id}
              modifiedNodes={modifiedNodes}
              nodeFillDefinitions={nodeFillDefinitions}
              nodeContent={node}
              dataKey={dataKey}
              onMouseEnter={(nodeProps: NodeProps, e: MouseEvent<SVGGraphicsElement>) =>
                handleMouseEnter(nodeProps, 'node', e)
              }
              onMouseLeave={(nodeProps: NodeProps, e: MouseEvent<SVGGraphicsElement>) =>
                handleMouseLeave(nodeProps, 'node', e)
              }
              onClick={(nodeProps: NodeProps, e: MouseEvent<SVGGraphicsElement>) => handleClick(nodeProps, 'node', e)}
            />
            <LabelListFromLabelProp label={label} pointerEvents="none" />
          </SankeyLabelListProvider>
        </AllZIndexPortals>
      </Surface>
    </>
  );
}

/**
 * Sankey's public props type touch handlers as plain React touch handlers on the chart
 * wrapper div, while RechartsWrapper dispatches them with (nextState, event).
 * Adapt so user handlers receive just the event, matching the documented props type.
 */
function adaptTouchHandler(
  handler: TouchEventHandler<HTMLDivElement> | undefined,
): CategoricalChartFunc<TouchEvent<SVGGraphicsElement>> | undefined {
  if (handler == null) {
    return undefined;
  }
  return (_nextState, event) => {
    // @ts-expect-error RechartsWrapper dispatches a TouchEvent typed as SVGGraphicsElement, though it attaches these handlers to the chart's root HTMLDivElement (pre-existing inconsistency)
    handler(event);
  };
}

/**
 * Flow diagram in which the width of the arrows is proportional to the flow rate.
 * It is typically used to visualize energy or material or cost transfers between processes.
 *
 * @consumes ResponsiveContainerContext
 * @provides TooltipEntrySettings
 * @public
 */
export function Sankey(outsideProps: Props) {
  const props: PropsWithResolvedDefaults = resolveDefaultProps(outsideProps, sankeyDefaultProps);
  const {
    width,
    height,
    style,
    className,
    id: externalId,
    throttleDelay,
    throttledEvents,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
  } = props;
  const [tooltipPortal, setTooltipPortal] = useState<HTMLElement | null>(null);

  return (
    <RechartsStoreProvider preloadedState={{ options }} reduxStoreName={className ?? 'Sankey'}>
      <ReportChartSize width={width} height={height} />
      <ReportChartMargin margin={props.margin} />
      <ReportEventSettings throttleDelay={throttleDelay} throttledEvents={throttledEvents} />

      <RechartsWrapper
        className={className}
        style={style}
        width={width}
        height={height}
        /*
         * Sankey, same as Treemap, suffers from overfilling the container
         * and causing infinite render loops where the chart keeps growing.
         */
        responsive={false}
        ref={(node: HTMLDivElement | null) => {
          if (node && !tooltipPortal) {
            setTooltipPortal(node);
          }
        }}
        onMouseEnter={undefined}
        onMouseLeave={undefined}
        onClick={undefined}
        onMouseMove={undefined}
        onMouseDown={undefined}
        onMouseUp={undefined}
        onContextMenu={undefined}
        onDoubleClick={undefined}
        onTouchStart={adaptTouchHandler(onTouchStart)}
        onTouchMove={adaptTouchHandler(onTouchMove)}
        onTouchEnd={adaptTouchHandler(onTouchEnd)}
      >
        <TooltipPortalContext.Provider value={tooltipPortal}>
          <RegisterGraphicalItemId id={externalId} type="sankey">
            {id => (
              <>
                <SetSankeyTooltipEntrySettings
                  dataKey={props.dataKey}
                  nameKey={props.nameKey}
                  stroke={props.stroke}
                  strokeWidth={props.strokeWidth}
                  fill={props.fill}
                  name={props.name}
                  data={props.data}
                  id={id}
                />
                <SankeyImpl {...props} id={id} />
              </>
            )}
          </RegisterGraphicalItemId>
        </TooltipPortalContext.Provider>
      </RechartsWrapper>
    </RechartsStoreProvider>
  );
}

Sankey.displayName = 'Sankey';
