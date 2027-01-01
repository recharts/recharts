import * as React from 'react';
import { PureComponent, ReactNode, useCallback, useMemo, useState } from 'react';
import { omit } from 'es-toolkit';
import get from 'es-toolkit/compat/get';

import { Layer } from '../container/Layer';
import { Surface } from '../container/Surface';
import { Polygon } from '../shape/Polygon';
import { Rectangle } from '../shape/Rectangle';
import { getValueByDataKey } from '../util/ChartUtils';
import { COLOR_PANEL } from '../util/Constants';
import { isNan, noop } from '../util/DataUtils';
import { getStringSize } from '../util/DOMUtils';
import {
  AnimationDuration,
  EasingInput,
  Coordinate,
  DataConsumer,
  DataKey,
  EventThrottlingProps,
  Margin,
  NoInferDataPoint,
  Percent,
  RectanglePosition,
} from '../util/types';
import { ReportChartMargin, useChartHeight, useChartWidth } from '../context/chartLayoutContext';
import { TooltipPortalContext } from '../context/tooltipPortalContext';
import { RechartsWrapper } from './RechartsWrapper';
import {
  setActiveClickItemIndex,
  setActiveMouseOverItemIndex,
  TooltipIndex,
  TooltipPayloadConfiguration,
  TooltipPayloadSearcher,
} from '../state/tooltipSlice';
import { SetTooltipEntrySettings } from '../state/SetTooltipEntrySettings';
import { ChartOptions } from '../state/optionsSlice';
import { RechartsStoreProvider } from '../state/RechartsStoreProvider';
import { ReportEventSettings } from '../state/ReportEventSettings';
import { useAppDispatch } from '../state/hooks';
import { AppDispatch } from '../state/store';
import { isPositiveNumber } from '../util/isWellBehavedNumber';
import { SetMeasuredElement, useElementSize } from '../util/useElementSize';
import { svgPropertiesNoEvents } from '../util/svgPropertiesNoEvents';
import { CSSTransitionAnimate, extractCssEasing } from '../animation/CSSTransitionAnimate';
import { RequiresDefaultProps, resolveDefaultProps } from '../util/resolveDefaultProps';
import { RegisterGraphicalItemId } from '../context/RegisterGraphicalItemId';
import { GraphicalItemId } from '../state/graphicalItemsSlice';
import { initialEventSettingsState } from '../state/eventSettingsSlice';
import { GraphicalItemStyle, RechartsTheme } from '../theme/RechartsTheme';
import { useBackwardsCompatibleTheme } from '../theme/useBackwardsCompatibleTheme';
import { hasOwnColors } from '../theme/dataEntryStyles';
import { getEffectivePageBackground } from '../theme/pageBackground';
import {
  CartesianLabelListContextProvider,
  CartesianLabelListEntry,
  ImplicitLabelListType,
  LabelList,
  LabelListFromLabelProp,
} from '../component/LabelList';
import { AllZIndexPortals } from '../zIndex/ZIndexPortal';
import { DataLabelColorsContextProvider, DataLabelThemeContextProvider } from '../theme/labelTheme';
import { RechartsFill } from '../fill/RechartsFill';
import { readEntryFill, splitFill } from '../fill/fillDefinitions';

const NODE_VALUE_KEY = 'value';

/**
 * This is what end users defines as `data` on Treemap.
 */
export interface TreemapDataType {
  children?: ReadonlyArray<TreemapDataType>;

  [key: string]: unknown;
}

/**
 * This is what is returned from `squarify`, the final treemap data structure
 * that gets rendered and is stored in
 * @since 3.6
 * @public
 */
export interface TreemapNode {
  children: ReadonlyArray<TreemapNode> | null;
  value: number;
  depth: number;
  index: number;
  x: number;
  y: number;
  width: number;
  height: number;
  name: string;
  tooltipIndex: TooltipIndex;
  root?: TreemapNode;

  [k: string]: unknown;
}

function isTreemapNode(value: unknown): value is TreemapNode {
  return (
    value != null &&
    typeof value === 'object' &&
    'x' in value &&
    'y' in value &&
    'width' in value &&
    'height' in value &&
    typeof value.x === 'number' &&
    typeof value.y === 'number' &&
    typeof value.width === 'number' &&
    typeof value.height === 'number'
  );
}

export const treemapPayloadSearcher: TooltipPayloadSearcher = (
  data: unknown,
  activeIndex: TooltipIndex,
): TreemapNode | undefined => {
  if (!data || !activeIndex) {
    return undefined;
  }
  return get(data, activeIndex);
};

export const addToTreemapNodeIndex = (
  indexInChildrenArr: number,
  activeTooltipIndexSoFar: TooltipIndex | undefined = '',
): TooltipIndex => {
  return `${activeTooltipIndexSoFar}children[${indexInChildrenArr}]`;
};

const options: ChartOptions = {
  chartName: 'Treemap',
  defaultTooltipEventType: 'item',
  validateTooltipEventTypes: ['item'],
  tooltipPayloadSearcher: treemapPayloadSearcher,
  eventEmitter: undefined,
};

const NEST_INDEX_MIN_HEIGHT = 30;
const NEST_INDEX_MARGIN_TOP = 8;

// An inline svg leaves a gap for text descenders below it, which would push the breadcrumbs out of the chart.
const nestSurfaceStyle: React.CSSProperties = { display: 'block' };

/**
 * The breadcrumbs of a nest Treemap are drawn below the tiles, inside of the chart height.
 * They can wrap to more lines, or render tall custom content, and then they need more than the minimum.
 */
const getTreemapRenderHeight = (height: number, type: Props['type'], nestIndexHeight: number): number => {
  if (type === 'nest') {
    const reservedHeight = Math.max(NEST_INDEX_MIN_HEIGHT, Math.ceil(nestIndexHeight + NEST_INDEX_MARGIN_TOP));
    return Math.max(height - reservedHeight, 0);
  }

  return height;
};

export const computeNode = <DataPointType extends TreemapDataType, DataValueType>({
  depth,
  node,
  index,
  dataKey,
  nameKey,
  nestedActiveTooltipIndex,
}: {
  depth: number;
  node: TreemapNode;
  index: number;
  dataKey: DataKey<DataPointType, DataValueType>;
  nameKey: DataKey<DataPointType, DataValueType>;
  nestedActiveTooltipIndex: TooltipIndex | undefined;
}): TreemapNode => {
  const currentTooltipIndex = depth === 0 ? '' : addToTreemapNodeIndex(index, nestedActiveTooltipIndex);
  const { children } = node;
  const childDepth = depth + 1;
  const computedChildren =
    children && children.length
      ? children.map((child: TreemapNode, i: number) =>
          computeNode({
            depth: childDepth,
            node: child,
            index: i,
            dataKey,
            nameKey,
            nestedActiveTooltipIndex: currentTooltipIndex,
          }),
        )
      : null;
  let nodeValue: number;

  if (computedChildren && computedChildren.length) {
    nodeValue = computedChildren.reduce((result: number, child: TreemapNode) => result + child.value, 0);
  } else {
    // TODO need to verify dataKey
    const rawNodeValue = node[dataKey as string];
    const numericValue = typeof rawNodeValue === 'number' ? rawNodeValue : 0;
    nodeValue = isNan(numericValue) || numericValue <= 0 ? 0 : numericValue;
  }

  return {
    ...node,
    children: computedChildren,
    // @ts-expect-error getValueByDataKey does not validate the output type
    name: getValueByDataKey(node, nameKey, ''),
    [NODE_VALUE_KEY]: nodeValue,
    depth,
    index,
    tooltipIndex: currentTooltipIndex,
  };
};

const filterRect = (node: TreemapNode): RectanglePosition => ({
  x: node.x,
  y: node.y,
  width: node.width,
  height: node.height,
});

const insetRect = (rect: RectanglePosition, nodeInset: number): RectanglePosition => {
  if (!Number.isFinite(nodeInset) || nodeInset <= 0) {
    return rect;
  }

  const clampedPadding = Math.min(nodeInset, rect.width / 2, rect.height / 2);

  return {
    x: rect.x + clampedPadding,
    y: rect.y + clampedPadding,
    width: Math.max(rect.width - clampedPadding * 2, 0),
    height: Math.max(rect.height - clampedPadding * 2, 0),
  };
};

const applyGapToChildren = (
  children: ReadonlyArray<TreemapNodeWithArea>,
  parentRect: RectanglePosition,
  nodeGap: number,
): ReadonlyArray<TreemapNodeWithArea> => {
  if (!Number.isFinite(nodeGap) || nodeGap <= 0) {
    return children;
  }

  const halfGap = nodeGap / 2;
  const parentRight = parentRect.x + parentRect.width;
  const parentBottom = parentRect.y + parentRect.height;

  return children.map(child => {
    const childRight = child.x + child.width;
    const childBottom = child.y + child.height;
    const leftInset = child.x > parentRect.x ? halfGap : 0;
    const rightInset = childRight < parentRight ? halfGap : 0;
    const topInset = child.y > parentRect.y ? halfGap : 0;
    const bottomInset = childBottom < parentBottom ? halfGap : 0;

    return {
      ...child,
      x: child.x + leftInset,
      y: child.y + topInset,
      width: Math.max(child.width - leftInset - rightInset, 0),
      height: Math.max(child.height - topInset - bottomInset, 0),
    };
  });
};

type TreemapNodeWithArea = TreemapNode & { area: number };

// Compute the area for each child based on value & scale.
const getAreaOfChildren = (
  children: ReadonlyArray<TreemapNode>,
  areaValueRatio: number,
): ReadonlyArray<TreemapNodeWithArea> => {
  const ratio = areaValueRatio < 0 ? 0 : areaValueRatio;

  return children.map((child: TreemapNode) => {
    const area = child[NODE_VALUE_KEY] * ratio;

    return {
      ...child,
      area: isNan(area) || area <= 0 ? 0 : area,
    };
  });
};

// Computes the score for the specified row, as the worst aspect ratio.
const getWorstScore = (row: AreaArray<TreemapNodeWithArea>, parentSize: number, aspectRatio: number): number => {
  const parentArea = parentSize * parentSize;
  const rowArea = row.area * row.area;
  const { min, max } = row.reduce(
    (result: { min: number; max: number }, child: TreemapNodeWithArea) => ({
      min: Math.min(result.min, child.area),
      max: Math.max(result.max, child.area),
    }),
    { min: Infinity, max: 0 },
  );

  return rowArea
    ? Math.max((parentArea * max * aspectRatio) / rowArea, rowArea / (parentArea * min * aspectRatio))
    : Infinity;
};

const horizontalPosition = (
  row: AreaArray<TreemapNodeWithArea>,
  parentSize: number,
  parentRect: RectanglePosition,
  isFlush: boolean,
): RectanglePosition => {
  let rowHeight = parentSize ? Math.round(row.area / parentSize) : 0;

  if (isFlush || rowHeight > parentRect.height) {
    rowHeight = parentRect.height;
  }

  let curX = parentRect.x;
  let child;
  for (let i = 0, len = row.length; i < len; i++) {
    child = row[i];
    if (child == null) {
      continue;
    }
    child.x = curX;
    child.y = parentRect.y;
    child.height = rowHeight;
    child.width = Math.min(rowHeight ? Math.round(child.area / rowHeight) : 0, parentRect.x + parentRect.width - curX);
    curX += child.width;
  }
  // add the remain x to the last one of row
  if (child != null) {
    child.width += parentRect.x + parentRect.width - curX;
  }

  return {
    ...parentRect,
    y: parentRect.y + rowHeight,
    height: parentRect.height - rowHeight,
  };
};

const verticalPosition = (
  row: AreaArray<TreemapNodeWithArea>,
  parentSize: number,
  parentRect: RectanglePosition,
  isFlush: boolean,
): RectanglePosition => {
  let rowWidth = parentSize ? Math.round(row.area / parentSize) : 0;

  if (isFlush || rowWidth > parentRect.width) {
    rowWidth = parentRect.width;
  }

  let curY = parentRect.y;
  let child;
  for (let i = 0, len = row.length; i < len; i++) {
    child = row[i];
    if (child == null) {
      continue;
    }
    child.x = parentRect.x;
    child.y = curY;
    child.width = rowWidth;
    child.height = Math.min(rowWidth ? Math.round(child.area / rowWidth) : 0, parentRect.y + parentRect.height - curY);
    curY += child.height;
  }
  if (child) {
    child.height += parentRect.y + parentRect.height - curY;
  }

  return {
    ...parentRect,
    x: parentRect.x + rowWidth,
    width: parentRect.width - rowWidth,
  };
};

const position = (
  row: AreaArray<TreemapNodeWithArea>,
  parentSize: number,
  parentRect: RectanglePosition,
  isFlush: boolean,
): RectanglePosition => {
  if (parentSize === parentRect.width) {
    return horizontalPosition(row, parentSize, parentRect, isFlush);
  }

  return verticalPosition(row, parentSize, parentRect, isFlush);
};

type AreaArray<T> = Array<T> & { area: number };

// Recursively arranges the specified node's children into squarified rows.
const squarify = (node: TreemapNode, aspectRatio: number, nodeInset: number, nodeGap: number): TreemapNode => {
  const { children } = node;

  if (children && children.length) {
    const layoutRect: RectanglePosition = insetRect(filterRect(node), nodeInset);
    let rect: RectanglePosition = layoutRect;
    // @ts-expect-error we can't create an array with static property on a single line so typescript will complain.
    const row: AreaArray<TreemapNodeWithArea> = [];
    let best = Infinity; // the best row score so far
    let child, score; // the current row score
    let size = Math.min(rect.width, rect.height); // initial orientation
    const scaleChildren = getAreaOfChildren(children, (rect.width * rect.height) / node[NODE_VALUE_KEY]);
    const tempChildren = scaleChildren.slice();

    // why are we setting static properties on an array?
    row.area = 0;

    while (tempChildren.length > 0) {
      [child] = tempChildren;
      if (child == null) {
        continue;
      }
      // row first
      row.push(child);
      row.area += child.area;

      score = getWorstScore(row, size, aspectRatio);
      if (score <= best) {
        // continue with this orientation
        tempChildren.shift();
        best = score;
      } else {
        // abort, and try a different orientation
        row.area -= row.pop()?.area ?? 0;
        rect = position(row, size, rect, false);
        size = Math.min(rect.width, rect.height);
        row.length = row.area = 0;
        best = Infinity;
      }
    }

    if (row.length) {
      rect = position(row, size, rect, true);
      row.length = row.area = 0;
    }

    const childrenWithGaps = applyGapToChildren(scaleChildren, layoutRect, nodeGap);

    return {
      ...node,
      children: childrenWithGaps.map(c => squarify(c, aspectRatio, nodeInset, nodeGap)),
    };
  }

  return node;
};

/**
 * @since 3.7
 * @public
 */
export type TreemapContentType = ReactNode | ((props: TreemapNode) => React.ReactElement);

/**
 * @public
 */
export interface Props<DataPointType extends TreemapDataType = TreemapDataType, DataValueType = any>
  extends DataConsumer<DataPointType, DataValueType>, EventThrottlingProps {
  /**
   * The width of chart container.
   * Can be a number or a percent string like "100%".
   */
  width?: number | Percent;

  /**
   * The height of chart container.
   * Can be a number or a percent string like "100%".
   */
  height?: number | Percent;

  /**
   * The source data. Each element should be an object.
   * The properties of each object represent the values of different data dimensions.
   *
   * Use the `dataKey` prop to specify which properties to use.
   *
   * If the `children` property is present on an element, it will be treated as a nested treemap.
   */
  data?: ReadonlyArray<DataPointType>;

  /**
   * @deprecated unused prop, doesn't do anything, use `key` instead
   */
  animationId?: number;

  style?: React.CSSProperties;

  /**
   * The treemap will try to keep every single rectangle's aspect ratio near the aspectRatio given.
   * @default 1.618033988749895
   */
  aspectRatio?: number;

  /**
   * The inset between a parent node and its child nodes.
   *
   * Insets a parent node's available area before laying out its children.
   * This creates space between a parent boundary and its child nodes.
   * @default 0
   * @since 3.9
   */
  nodeInset?: number;

  /**
   * The gap between the nodes.
   *
   * Adds spacing between sibling nodes at the same depth level.
   * This does not inset children from their parent boundary.
   * @default 0
   * @since 3.9
   */
  nodeGap?: number;

  /**
   * If set to a React element, the option is the customized React element of rendering the content.
   * Use an SVG element or component, such as `<text>` or `<g>`.
   * HTML elements such as `<div>` are not valid inside the chart SVG and may trigger React DOM warnings.
   * If set to a function, the function will be called to render the content.
   */
  content?: TreemapContentType;

  /**
   * Renders one label for each tile, through the shared LabelList.
   * Options:
   * - `true` or undefined: renders the node names on the tiles where they fit;
   * - `false`: no labels are rendered;
   * - object: the props of LabelList component;
   * - ReactElement: a custom SVG label element, such as `<text>` or `<g>`;
   * - function: a render function of custom label.
   *
   * `<LabelList>` children render in addition to these labels. Set `label={false}` to show only the children.
   * The node names are not drawn when `content` renders the tiles.
   */
  label?: ImplicitLabelListType;

  /**
   * The fill of the tiles: a color, or a {@link RechartsFill} object with an SVG definition,
   * such as a pattern or a gradient. A node in the data can set its own `fill` the same way.
   * If the fill object has no `color`, the definition gets the color the tile would have without it.
   *
   * @example <Treemap fill={{ definition: pattern(patterns.diagonal) }} />
   */
  fill?: string | RechartsFill;

  stroke?: string;

  className?: string;

  /**
   * Name represents each sector in the tooltip.
   * This allows you to extract the name from the data:
   *
   * - `string`: the name of the field in the data object;
   * - `number`: the index of the field in the data;
   * - `function`: a function that receives the data object and returns the name.
   *
   * @defaultValue 'name'
   */
  nameKey?: DataKey<DataPointType, DataValueType>;

  /**
   * Decides how to extract the value of this Treemap from the data:
   * - `string`: the name of the field in the data object;
   * - `number`: the index of the field in the data;
   * - `function`: a function that receives the data object and returns the value of this Treemap.
   *
   * @defaultValue 'value'
   */
  dataKey?: DataKey<NoInferDataPoint<DataPointType>, DataValueType>;

  children?: ReactNode;

  /**
   * The type of treemap to render.
   *
   * - 'flat': Renders the entire treemap at once, with all leaf nodes visible.
   * - 'nest': Renders an interactive, nested treemap. Clicking on a parent node will "zoom in" to show its children,
   *   and a breadcrumb navigation will be displayed to allow navigating back up the hierarchy.
   *
   * @default 'flat'
   */
  type?: 'flat' | 'nest';

  colorPanel?: ReadonlyArray<string>;

  // customize nest index content
  nestIndexContent?: React.ReactElement | ((item: TreemapNode, i: number) => ReactNode);

  /**
   * The customized event handler of animation start
   */
  onAnimationStart?: () => void;

  /**
   * The customized event handler of animation end
   */
  onAnimationEnd?: () => void;

  onMouseEnter?: (node: TreemapNode, e: React.MouseEvent<SVGGraphicsElement>) => void;

  onMouseLeave?: (node: TreemapNode, e: React.MouseEvent<SVGGraphicsElement>) => void;

  onClick?: (node: TreemapNode) => void;

  /**
   * If set false, animation of treemap will be disabled.
   * If set "auto", the animation will be disabled in SSR and will respect the user's prefers-reduced-motion system preference for accessibility.
   * @default 'auto'
   */
  isAnimationActive?: boolean | 'auto';

  isUpdateAnimationActive?: boolean | 'auto';

  /**
   * Specifies when the animation should begin, the unit of this option is ms.
   * @default 0
   */
  animationBegin?: number;

  /**
   * Specifies the duration of animation, the unit of this option is ms.
   * @default 1500
   */
  animationDuration?: AnimationDuration;

  /**
   * The type of easing function.
   * @default 'linear'
   */
  animationEasing?: EasingInput;

  id?: string;
}

interface State {
  isAnimationFinished: boolean;
  formatRoot: TreemapNode | null;
  currentRoot: TreemapNode | undefined;
  nestIndex: Array<TreemapNode>;
  prevData?: ReadonlyArray<TreemapDataType>;
  prevType?: 'flat' | 'nest';
  prevWidth?: number;
  prevHeight?: number;
  prevNestIndexHeight: number;
  prevDataKey: DataKey<any>;
  prevAspectRatio: number;
  prevNodeInset: number;
  prevNodeGap: number;
}

export const defaultTreeMapProps = {
  aspectRatio: 0.5 * (1 + Math.sqrt(5)),
  nodeInset: 0,
  nodeGap: 0,
  dataKey: 'value',
  nameKey: 'name',
  type: 'flat',
  isAnimationActive: 'auto',
  isUpdateAnimationActive: 'auto',
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: 'linear',
  ...initialEventSettingsState,
} as const satisfies Partial<Props>;

const defaultState: State = {
  isAnimationFinished: false,
  formatRoot: null,
  currentRoot: undefined,
  nestIndex: [],
  prevNestIndexHeight: 0,
  prevAspectRatio: defaultTreeMapProps.aspectRatio,
  prevNodeInset: defaultTreeMapProps.nodeInset,
  prevNodeGap: defaultTreeMapProps.nodeGap,
  prevDataKey: defaultTreeMapProps.dataKey,
};

type ContentItemProps = {
  id: GraphicalItemId;
  content: TreemapContentType;
  nodeProps: TreemapNode;
  /**
   * True if the data node or the Treemap props define their own colors. Such nodes ignore the theme colors.
   * This is computed from the data node and the Treemap props separately
   * because nodeProps merge both and also include layout fields.
   */
  nodeHasOwnColors: boolean;
  /**
   * Index of the top-level tile that this node belongs to.
   * Undefined for the root node.
   */
  branchIndex: number | undefined;
  type: string;
  colorPanel: ReadonlyArray<string> | undefined;
  /**
   * Undefined when there is no theme at all, which is when the legacy styles apply.
   */
  themeGraphicalItems: ReadonlyArray<GraphicalItemStyle> | undefined;
  /**
   * The color behind the chart, used for the tile outlines.
   */
  themePageBackground: string | undefined;
  dataKey: DataKey<any>;
  onClick?: (e: React.MouseEvent<SVGPathElement, MouseEvent>) => void;
  onMouseEnter?: (e: React.MouseEvent<SVGPathElement, MouseEvent>) => void;
  onMouseLeave?: (e: React.MouseEvent<SVGPathElement, MouseEvent>) => void;
};

type TileStyles = {
  fill: string | undefined;
  stroke: string | undefined;
  strokeWidth: number | string | undefined;
};

/**
 * Nested tiles are painted clear so the colored depth-1 branch shows through.
 * Tooltip text cannot use this value: it would be invisible.
 */
const TRANSPARENT_NESTED_TILE_FILL = 'rgba(255,255,255,0)';

/**
 * Resolves the default styles of a single tile.
 * Explicit props and styles defined in data are applied later, on top of these.
 */
function getTileStyles({
  nodeProps,
  nodeHasOwnColors,
  branchIndex,
  colorPanel,
  themeGraphicalItems,
  themePageBackground,
}: {
  nodeProps: { depth: number; index: number };
  nodeHasOwnColors: boolean;
  branchIndex: number | undefined;
  colorPanel: ReadonlyArray<string> | undefined;
  themeGraphicalItems: ReadonlyArray<GraphicalItemStyle> | undefined;
  themePageBackground: string | undefined;
}): TileStyles {
  const colors = colorPanel || COLOR_PANEL;
  const legacyFill = nodeProps.depth < 2 ? colors[nodeProps.index % colors.length] : TRANSPARENT_NESTED_TILE_FILL;
  if (themeGraphicalItems == null) {
    return { fill: legacyFill, stroke: '#fff', strokeWidth: undefined };
  }
  const fillFromColorPanel = colorPanel == null ? undefined : legacyFill;
  if (nodeHasOwnColors) {
    /*
     * A node that brings its own colors in data, or in the Treemap props, ignores the theme colors,
     * so that its colors are not mixed with the theme colors. The theme only gives tiles their colors.
     */
    return { fill: fillFromColorPanel, stroke: undefined, strokeWidth: undefined };
  }
  if (branchIndex == null) {
    /*
     * The root node spans the whole chart, below all the other tiles.
     * Leaving it unpainted lets nodeGap and nodeInset show the chart background.
     */
    return { fill: fillFromColorPanel ?? 'none', stroke: 'none', strokeWidth: undefined };
  }
  /*
   * Top-level siblings get different colors, and nested tiles inherit the color of their branch.
   * Tiles of the same color are then told apart by their outline.
   * The outline has the color of the background, so that the tiles appear separated by gaps,
   * and every tile edge has the same contrast as the tile fill against the background.
   */
  const branchStyle = themeGraphicalItems[branchIndex % themeGraphicalItems.length];
  return {
    fill: fillFromColorPanel ?? splitFill(branchStyle?.fill).color,
    stroke: themePageBackground ?? branchStyle?.stroke,
    strokeWidth: undefined,
  };
}

/**
 * One label-list entry per tile: the tile rectangle is the viewBox and the node name is the value.
 */
interface TreemapLabelListEntry extends CartesianLabelListEntry {
  payload: TreemapNode;
  /**
   * Index of the top-level tile that this node belongs to. The theme label style is picked by this index,
   * the same way as the tile color.
   */
  branchIndex: number;
  /**
   * True if the node or the Treemap props define their own colors, which turns off the theme.
   */
  ignoresTheme: boolean;
  tileStroke: string | undefined;
  /**
   * Ties the label to its tile in the DOM, the same way as the tile rectangle.
   */
  'data-recharts-item-index': TooltipIndex;
}

/**
 * Provides the label entries and the label theme of the tiles, the same way as Pie, Funnel and Sankey do.
 * Uses only the existing label contexts.
 */
function TreemapLabelListProvider({
  entries,
  graphicalItems,
  children,
}: {
  entries: ReadonlyArray<TreemapLabelListEntry>;
  graphicalItems: ReadonlyArray<GraphicalItemStyle> | undefined;
  children: ReactNode;
}) {
  const resolveLabelTheme = useCallback(
    (index: number) => {
      const entry = entries[index];
      if (entry == null || entry.ignoresTheme || graphicalItems == null || graphicalItems.length === 0) {
        return undefined;
      }
      return graphicalItems[entry.branchIndex % graphicalItems.length]?.label;
    },
    [entries, graphicalItems],
  );
  const colors = useMemo(
    () => ({
      hasFilledShapes: true,
      getShapeColors: (index: number) => ({ fill: entries[index]?.fill, stroke: entries[index]?.tileStroke }),
    }),
    [entries],
  );

  return (
    <DataLabelThemeContextProvider value={resolveLabelTheme}>
      <DataLabelColorsContextProvider value={colors}>
        <CartesianLabelListContextProvider value={entries}>{children}</CartesianLabelListContextProvider>
      </DataLabelColorsContextProvider>
    </DataLabelThemeContextProvider>
  );
}

/**
 * The node name fits in the tile, with the same rule the previous built-in label used.
 */
function isDefaultLabelVisible(entry: TreemapLabelListEntry): boolean {
  const { width, height, name } = entry.payload;
  if (width <= 20 || height <= 20) {
    return false;
  }
  const size = getStringSize(name);
  return size.width < width && size.height < height;
}

/**
 * The default node name of one tile.
 * It renders inline (zIndex 0) in the layer of its tile, where the built-in text was before,
 * so it keeps the paint order, the animation and the events of the tile.
 * It does not take pointer events, so hover, click and touch reach the tile underneath.
 */
function TreemapDefaultLabel({
  entry,
  graphicalItems,
  typography,
}: {
  entry: TreemapLabelListEntry;
  graphicalItems: ReadonlyArray<GraphicalItemStyle> | undefined;
  typography: React.CSSProperties | undefined;
}) {
  const entries = useMemo(() => [entry], [entry]);
  const hasThemeColors = graphicalItems != null && graphicalItems.length > 0;
  return (
    <TreemapLabelListProvider entries={entries} graphicalItems={graphicalItems}>
      <LabelList
        zIndex={0}
        position="insideLeft"
        offset={8}
        fontSize={typography?.fontSize ?? 14}
        fill={hasThemeColors ? undefined : (typography?.fill ?? typography?.color ?? '#000')}
        pointerEvents="none"
      />
    </TreemapLabelListProvider>
  );
}

/**
 * The small arrow at the left edge of a parent tile in nest mode.
 */
function TreemapNestArrow({ x, y, height }: { x: number; y: number; height: number }) {
  const points: ReadonlyArray<Coordinate> = useMemo(
    () => [
      { x: x + 2, y: y + height / 2 },
      { x: x + 6, y: y + height / 2 + 3 },
      { x: x + 2, y: y + height / 2 + 6 },
    ],
    [x, y, height],
  );
  return <Polygon points={points} />;
}

function ContentItem({
  content,
  nodeProps,
  nodeHasOwnColors,
  branchIndex,
  type,
  colorPanel,
  themeGraphicalItems,
  themePageBackground,
  onMouseEnter,
  onMouseLeave,
  onClick,
}: ContentItemProps): React.ReactElement {
  if (React.isValidElement(content)) {
    return (
      <Layer onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} onClick={onClick}>
        {React.cloneElement(content, nodeProps)}
      </Layer>
    );
  }
  if (typeof content === 'function') {
    return (
      <Layer onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} onClick={onClick}>
        {content(nodeProps)}
      </Layer>
    );
  }
  // optimize default shape
  const { x, y, width, height } = nodeProps;
  const { fill, stroke, strokeWidth } = getTileStyles({
    nodeProps,
    nodeHasOwnColors,
    branchIndex,
    colorPanel,
    themeGraphicalItems,
    themePageBackground,
  });

  let arrow = null;
  if (width > 10 && height > 10 && nodeProps.children && type === 'nest' && nodeProps.depth > 0) {
    arrow = <TreemapNestArrow x={x} y={y} height={height} />;
  }

  /*
   * A fill object from the node, from the Treemap, or from the theme branch paints through its definition,
   * in the color the tile has without it.
   */
  const nodeFill = readEntryFill(nodeProps);
  const branchDefinition =
    !nodeHasOwnColors && branchIndex != null && themeGraphicalItems != null && themeGraphicalItems.length > 0
      ? splitFill(themeGraphicalItems[branchIndex % themeGraphicalItems.length]?.fill).fillObject?.definition
      : undefined;
  const definition = nodeFill.fillObject?.definition ?? branchDefinition;
  const fillObject: RechartsFill | undefined =
    definition == null ? undefined : { color: nodeFill.color ?? fill, definition };

  return (
    <g>
      <Rectangle
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        {...omit(nodeProps, ['children', 'id'])}
        {...(fillObject == null ? undefined : { fill: fillObject })}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onClick={onClick}
        data-recharts-item-index={nodeProps.tooltipIndex}
      />
      {arrow}
    </g>
  );
}

function ContentItemWithEvents(props: ContentItemProps) {
  const dispatch = useAppDispatch();
  const activeCoordinate: Coordinate = {
    x: props.nodeProps.x + props.nodeProps.width / 2,
    y: props.nodeProps.y + props.nodeProps.height / 2,
  };

  const onMouseEnter = () => {
    dispatch(
      setActiveMouseOverItemIndex({
        activeIndex: props.nodeProps.tooltipIndex,
        activeDataKey: props.dataKey,
        activeCoordinate,
        activeGraphicalItemId: props.id,
      }),
    );
  };
  const onMouseLeave = () => {
    // clearing state on mouseLeaveItem causes re-rendering issues
    // we don't actually want to do this for TreeMap - we clear state when we leave the entire chart instead
  };
  const onClick = () => {
    dispatch(
      setActiveClickItemIndex({
        activeIndex: props.nodeProps.tooltipIndex,
        activeDataKey: props.dataKey,
        activeCoordinate,
        activeGraphicalItemId: props.id,
      }),
    );
  };
  return <ContentItem {...props} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} onClick={onClick} />;
}

type TreemapTooltipNode = {
  depth: number;
  index: number;
  tooltipIndex: TooltipIndex;
  [key: string]: unknown;
};

type TreemapTooltipColorSource = {
  /**
   * Explicit `<Treemap fill>`. This is not the theme fallback: a theme color is chosen per node.
   */
  fill: string | undefined;
  stroke: string | undefined;
  colorPanel: ReadonlyArray<string> | undefined;
  themeGraphicalItems: ReadonlyArray<GraphicalItemStyle> | undefined;
};

function isTreemapTooltipNode(value: unknown): value is TreemapTooltipNode {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  if (!('depth' in value) || !('index' in value) || !('tooltipIndex' in value)) {
    return false;
  }
  return (
    typeof value.depth === 'number' &&
    typeof value.index === 'number' &&
    (typeof value.tooltipIndex === 'string' || value.tooltipIndex === null)
  );
}

function readStringField(entry: object, key: string): string | undefined {
  const descriptor = Object.getOwnPropertyDescriptor(entry, key);
  if (descriptor == null || typeof descriptor.value !== 'string') {
    return undefined;
  }
  return descriptor.value;
}

/**
 * Top-level tile index this node belongs to. Nested nodes inherit that branch, the same way `renderNode` does.
 */
function getBranchIndex(tooltipIndex: TooltipIndex, depth: number, index: number): number | undefined {
  if (depth < 1) {
    return undefined;
  }
  if (tooltipIndex == null || tooltipIndex === '') {
    return depth === 1 ? index : undefined;
  }
  const match = /^children\[(\d+)\]/.exec(tooltipIndex);
  const rawIndex = match?.[1];
  if (rawIndex == null) {
    return undefined;
  }
  const branchIndex = Number(rawIndex);
  return Number.isInteger(branchIndex) ? branchIndex : undefined;
}

/**
 * Fill of the painted depth-1 tile this node belongs to.
 * A nested tile is drawn transparent over that ancestor, so this is the color the user sees.
 * An explicit color panel wins. With no color panel, the theme's branch fill does,
 * and the built-in panel covers a chart that has neither.
 */
function getVisibleBranchFill(branchIndex: number, source: TreemapTooltipColorSource): string | undefined {
  if (source.colorPanel == null) {
    const themeItems = source.themeGraphicalItems;
    if (themeItems != null && themeItems.length > 0) {
      const themeFill = splitFill(themeItems[branchIndex % themeItems.length]?.fill).color;
      if (themeFill != null) {
        return themeFill;
      }
    }
  }
  const colors = source.colorPanel || COLOR_PANEL;
  if (colors.length === 0) {
    return undefined;
  }
  return colors[branchIndex % colors.length];
}

/**
 * The fill `ContentItem` paints on the default rectangle.
 * A data `fill` wins, then the Treemap `fill`, then the color panel or the theme.
 * A nested tile's own fill is transparent, so the tooltip uses the visible ancestor color instead.
 */
function getRenderedTreemapFill(node: TreemapTooltipNode, source: TreemapTooltipColorSource): string | undefined {
  const dataFill = readEntryFill(node).color;
  if (dataFill != null) {
    return dataFill;
  }
  if (source.fill != null) {
    return source.fill;
  }
  const branchIndex = getBranchIndex(node.tooltipIndex, node.depth, node.index);
  const renderedFill = getTileStyles({
    nodeProps: { depth: node.depth, index: node.index },
    nodeHasOwnColors: hasOwnColors(node) || hasOwnColors(source),
    branchIndex,
    colorPanel: source.colorPanel,
    themeGraphicalItems: source.themeGraphicalItems,
    themePageBackground: undefined,
  }).fill;
  if (renderedFill === TRANSPARENT_NESTED_TILE_FILL && branchIndex != null) {
    const visibleFill = getVisibleBranchFill(branchIndex, source);
    return visibleFill === TRANSPARENT_NESTED_TILE_FILL ? undefined : visibleFill;
  }
  return renderedFill;
}

/**
 * Tooltip swatch for the active node.
 * When no fill was resolved — a stroke-only node under a theme, which renders with the SVG default —
 * keep the previous datum `color` / `fill` / `stroke` fallback. That open question is unchanged.
 * https://github.com/recharts/recharts/issues/7980
 */
function getTreemapTooltipColor(entry: unknown, source: TreemapTooltipColorSource): string | undefined {
  if (!isTreemapTooltipNode(entry)) {
    return undefined;
  }
  const renderedFill = getRenderedTreemapFill(entry, source);
  if (renderedFill != null) {
    return renderedFill;
  }
  return readStringField(entry, 'color') ?? readStringField(entry, 'fill') ?? readStringField(entry, 'stroke');
}

const SetTreemapTooltipEntrySettings = React.memo(
  ({
    dataKey,
    nameKey,
    stroke,
    fill,
    colorPanel,
    themeGraphicalItems,
    formatRoot,
    id,
  }: Pick<InternalTreemapProps, 'dataKey' | 'nameKey' | 'stroke' | 'colorPanel' | 'id'> & {
    /**
     * The color of the Treemap `fill`.
     */
    fill: string | undefined;
    themeGraphicalItems: ReadonlyArray<GraphicalItemStyle> | undefined;
    /**
     * The tree that is rendered. Its `tooltipIndex` and `depth` match the hovered tile, also after zooming in.
     */
    formatRoot: TreemapNode | null;
  }) => {
    /*
     * `fill` and `stroke` here are the explicit Treemap props. The first theme color stays the series
     * fallback for a node that resolved no fill of its own; per-node colors come from `getEntryColor`.
     */
    const seriesFill = fill ?? splitFill(themeGraphicalItems?.[0]?.fill).color;
    const seriesStroke = stroke ?? themeGraphicalItems?.[0]?.stroke;
    const colorSource: TreemapTooltipColorSource = {
      fill,
      stroke,
      colorPanel,
      themeGraphicalItems,
    };
    const tooltipEntrySettings: TooltipPayloadConfiguration = {
      dataDefinedOnItem: formatRoot,
      getPosition: noop, // TODO I think Treemap has the capability of computing positions and supporting defaultIndex? Except it doesn't yet
      /*
       * Without a theme, keep the legacy tooltip color: the datum colors, then the Treemap `fill`.
       * Legacy nested tiles are transparent, so their rendered fill would make the tooltip text invisible.
       */
      ...(themeGraphicalItems == null
        ? {}
        : { getEntryColor: (entry: unknown) => getTreemapTooltipColor(entry, colorSource) }),
      settings: {
        stroke: seriesStroke,
        strokeWidth: undefined,
        fill: seriesFill,
        dataKey,
        nameKey,
        name: undefined, // Each TreemapNode has its own name
        hide: false,
        type: undefined,
        color: seriesFill,
        unit: '',
        graphicalItemId: id,
      },
    };
    return <SetTooltipEntrySettings tooltipEntrySettings={tooltipEntrySettings} />;
  },
);

// Why is margin not a treemap prop? No clue. Probably it should be
const defaultTreemapMargin: Margin = {
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
};

function TreemapItem({
  content,
  nodeProps,
  nodeHasOwnColors,
  branchIndex,
  isLeaf,
  treemapProps,
  onNestClick,
  defaultLabelEntry,
}: {
  content: TreemapContentType;
  nodeProps: TreemapNode;
  nodeHasOwnColors: boolean;
  branchIndex: number | undefined;
  isLeaf: boolean;
  treemapProps: InternalTreemapProps;
  onNestClick: (node: TreemapNode) => void;
  /**
   * The default name of the node, undefined if it is not shown.
   * It renders in the layer of the tile, where the built-in text was before.
   */
  defaultLabelEntry: TreemapLabelListEntry | undefined;
}): ReactNode {
  const {
    id,
    isAnimationActive,
    animationBegin,
    animationDuration,
    animationEasing,
    isUpdateAnimationActive,
    type,
    colorPanel,
    dataKey,
    onAnimationStart,
    onAnimationEnd,
    onMouseEnter: onMouseEnterFromProps,
    onClick: onItemClickFromProps,
    onMouseLeave: onMouseLeaveFromProps,
    themeGraphicalItems,
    themePageBackground,
    typography,
  } = treemapProps;
  const { width, height, x, y } = nodeProps;
  const translateX = -x - width;
  const translateY = 0;

  const onMouseEnter = (e: React.MouseEvent<SVGGraphicsElement>) => {
    if ((isLeaf || type === 'nest') && typeof onMouseEnterFromProps === 'function') {
      onMouseEnterFromProps(nodeProps, e);
    }
  };

  const onMouseLeave = (e: React.MouseEvent<SVGGraphicsElement>) => {
    if ((isLeaf || type === 'nest') && typeof onMouseLeaveFromProps === 'function') {
      onMouseLeaveFromProps(nodeProps, e);
    }
  };

  const onClick = () => {
    if (type === 'nest' && nodeProps.depth > 0) {
      onNestClick(nodeProps);
    }
    if ((isLeaf || type === 'nest') && typeof onItemClickFromProps === 'function') {
      onItemClickFromProps(nodeProps);
    }
  };

  const handleAnimationEnd = useCallback(() => {
    if (typeof onAnimationEnd === 'function') {
      onAnimationEnd();
    }
  }, [onAnimationEnd]);

  const handleAnimationStart = useCallback(() => {
    if (typeof onAnimationStart === 'function') {
      onAnimationStart();
    }
  }, [onAnimationStart]);

  return (
    <CSSTransitionAnimate
      animationId={`treemap-${nodeProps.tooltipIndex}`}
      from={`translate(${translateX}px, ${translateY}px)`}
      to="translate(0, 0)"
      attributeName="transform"
      begin={animationBegin}
      easing={extractCssEasing(animationEasing)}
      isActive={isAnimationActive}
      duration={animationDuration}
      onAnimationStart={handleAnimationStart}
      onAnimationEnd={handleAnimationEnd}
    >
      {style => (
        <Layer
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          onClick={onClick}
          style={{ ...style, transformOrigin: `${x} ${y}` }}
        >
          <ContentItemWithEvents
            id={id}
            content={content}
            dataKey={dataKey}
            nodeProps={{
              ...nodeProps,
              isAnimationActive,
              isUpdateAnimationActive: !isUpdateAnimationActive,
              width,
              height,
              x,
              y,
            }}
            nodeHasOwnColors={nodeHasOwnColors}
            branchIndex={branchIndex}
            type={type}
            colorPanel={colorPanel}
            themeGraphicalItems={themeGraphicalItems}
            themePageBackground={themePageBackground}
          />
          {defaultLabelEntry && (
            <TreemapDefaultLabel
              entry={defaultLabelEntry}
              graphicalItems={themeGraphicalItems}
              typography={typography}
            />
          )}
        </Layer>
      )}
    </CSSTransitionAnimate>
  );
}

type InternalTreemapProps = RequiresDefaultProps<Props, typeof defaultTreeMapProps> & {
  width: number;
  height: number;
  /**
   * Measured height of the breadcrumbs, without margin. 0 before the first measurement.
   */
  nestIndexHeight: number;
  nestIndexRef: SetMeasuredElement;
  dispatch: AppDispatch;
  id: GraphicalItemId;
  themeGraphicalItems: ReadonlyArray<GraphicalItemStyle> | undefined;
  themePageBackground: string | undefined;
  typography?: React.CSSProperties;
};

class TreemapWithState extends PureComponent<InternalTreemapProps, State> {
  static displayName = 'Treemap';

  state = {
    ...defaultState,
  };

  static getDerivedStateFromProps(nextProps: InternalTreemapProps, prevState: State): State | null {
    if (
      nextProps.data !== prevState.prevData ||
      nextProps.type !== prevState.prevType ||
      nextProps.width !== prevState.prevWidth ||
      nextProps.height !== prevState.prevHeight ||
      nextProps.dataKey !== prevState.prevDataKey ||
      nextProps.aspectRatio !== prevState.prevAspectRatio ||
      nextProps.nodeInset !== prevState.prevNodeInset ||
      nextProps.nodeGap !== prevState.prevNodeGap
    ) {
      const root: TreemapNode = computeNode({
        depth: 0,
        node: {
          // @ts-expect-error missing properties
          children: nextProps.data,
          x: 0,
          y: 0,
          width: nextProps.width,
          height: getTreemapRenderHeight(nextProps.height, nextProps.type, nextProps.nestIndexHeight),
        },
        index: 0,
        dataKey: nextProps.dataKey,
        nameKey: nextProps.nameKey,
      });
      const formatRoot: TreemapNode = squarify(root, nextProps.aspectRatio, nextProps.nodeInset, nextProps.nodeGap);

      return {
        ...prevState,
        formatRoot,
        currentRoot: root,
        nestIndex: [root],
        prevAspectRatio: nextProps.aspectRatio,
        prevData: nextProps.data,
        prevWidth: nextProps.width,
        prevHeight: nextProps.height,
        prevNestIndexHeight: nextProps.nestIndexHeight,
        prevDataKey: nextProps.dataKey,
        prevType: nextProps.type,
        prevNodeInset: nextProps.nodeInset,
        prevNodeGap: nextProps.nodeGap,
      };
    }

    if (nextProps.nestIndexHeight !== prevState.prevNestIndexHeight) {
      // Opening a group can make the breadcrumbs taller, so this must not go back to the top level.
      const { formatRoot, nestIndex } = prevState;
      const height = getTreemapRenderHeight(nextProps.height, nextProps.type, nextProps.nestIndexHeight);
      return {
        ...prevState,
        // The first breadcrumb is the whole chart. The others keep the size of the tile that was clicked.
        nestIndex: nestIndex.map((node, i) => (i === 0 ? { ...node, height } : node)),
        formatRoot:
          formatRoot == null || formatRoot.height === height
            ? formatRoot
            : squarify({ ...formatRoot, height }, nextProps.aspectRatio, nextProps.nodeInset, nextProps.nodeGap),
        prevNestIndexHeight: nextProps.nestIndexHeight,
      };
    }

    return null;
  }

  handleClick = (node: TreemapNode) => {
    const { onClick, type } = this.props;
    if (type === 'nest' && node.children) {
      const { width, height, nestIndexHeight, dataKey, nameKey, aspectRatio, nodeInset, nodeGap } = this.props;
      const root = computeNode({
        depth: 0,
        node: { ...node, x: 0, y: 0, width, height: getTreemapRenderHeight(height, type, nestIndexHeight) },
        index: 0,
        dataKey,
        nameKey,
        // with Treemap nesting, should this continue nesting the index or start from empty string?
        nestedActiveTooltipIndex: node.tooltipIndex,
      });

      const formatRoot = squarify(root, aspectRatio, nodeInset, nodeGap);

      const { nestIndex } = this.state;
      nestIndex.push(node);

      this.setState({
        formatRoot,
        currentRoot: root,
        nestIndex,
      });
    }
    if (onClick) {
      onClick(node);
    }
  };

  handleNestIndex(node: TreemapNode, i: number) {
    let { nestIndex } = this.state;
    const { width, height, nestIndexHeight, dataKey, nameKey, aspectRatio, nodeInset, nodeGap, type } = this.props;
    const root = computeNode({
      depth: 0,
      node: { ...node, x: 0, y: 0, width, height: getTreemapRenderHeight(height, type, nestIndexHeight) },
      index: 0,
      dataKey,
      nameKey,
      // with Treemap nesting, should this continue nesting the index or start from empty string?
      nestedActiveTooltipIndex: node.tooltipIndex,
    });

    const formatRoot = squarify(root, aspectRatio, nodeInset, nodeGap);

    nestIndex = nestIndex.slice(0, i + 1);
    this.setState({
      formatRoot,
      currentRoot: node,
      nestIndex,
    });
  }

  /**
   * @param root parent of the node
   * @param node the node to render
   * @param parentBranchIndex index of the top-level tile that the parent belongs to, undefined if the parent is the root
   * @param defaultLabels the default label entries, by the tooltip index of their node
   */
  renderNode(
    root: TreemapNode,
    node: TreemapNode,
    parentBranchIndex: number | undefined,
    defaultLabels: ReadonlyMap<TooltipIndex, TreemapLabelListEntry>,
  ): ReactNode {
    const { content, type } = this.props;
    const nodeProps = { ...svgPropertiesNoEvents(this.props), ...node, root };
    const isLeaf = !node.children || !node.children.length;
    const branchIndex = node.depth === 0 ? undefined : (parentBranchIndex ?? node.index);

    const { currentRoot } = this.state;
    const isCurrentRootChild = (currentRoot?.children || []).filter(
      (item: TreemapNode) => item.depth === node.depth && item.name === node.name,
    );

    if (!isCurrentRootChild.length && root.depth && type === 'nest') {
      return null;
    }

    return (
      <Layer
        key={`recharts-treemap-node-${nodeProps.x}-${nodeProps.y}-${nodeProps.name}`}
        className={`recharts-treemap-depth-${node.depth}`}
      >
        <TreemapItem
          isLeaf={isLeaf}
          content={content}
          nodeProps={nodeProps}
          nodeHasOwnColors={hasOwnColors(node) || hasOwnColors(this.props)}
          branchIndex={branchIndex}
          treemapProps={this.props}
          onNestClick={this.handleClick}
          defaultLabelEntry={defaultLabels.get(node.tooltipIndex)}
        />
        {node.children && node.children.length
          ? node.children.map((child: TreemapNode) => this.renderNode(node, child, branchIndex, defaultLabels))
          : null}
      </Layer>
    );
  }

  renderAllNodes(defaultLabels: ReadonlyMap<TooltipIndex, TreemapLabelListEntry>): ReactNode {
    const { formatRoot } = this.state;

    if (!formatRoot) {
      return null;
    }

    return this.renderNode(formatRoot, formatRoot, undefined, defaultLabels);
  }

  /**
   * One entry per rendered tile, without the root.
   * In the nest mode, only the children of the current root are rendered, so only they get labels.
   */
  getLabelListEntries(): ReadonlyArray<TreemapLabelListEntry> {
    const { formatRoot } = this.state;
    const { type, colorPanel, themeGraphicalItems, themePageBackground } = this.props;
    const entries: TreemapLabelListEntry[] = [];
    const chartAttributes = svgPropertiesNoEvents(this.props);
    const chartHasOwnColors = hasOwnColors(this.props);

    const visitNode = (root: TreemapNode, node: TreemapNode, branchIndex: number): void => {
      const nodeProps = { ...chartAttributes, ...node, root };
      const nodeHasOwnColors = chartHasOwnColors || hasOwnColors(node);
      const tileStyles = getTileStyles({
        nodeProps,
        nodeHasOwnColors,
        branchIndex,
        colorPanel,
        themeGraphicalItems,
        themePageBackground,
      });
      // the label is drawn on top of the color the tile is drawn with
      const { style } = nodeProps;
      const styleFill = style != null && typeof style === 'object' && 'fill' in style ? style.fill : undefined;
      const styleStroke = style != null && typeof style === 'object' && 'stroke' in style ? style.stroke : undefined;
      const fill = styleFill ?? readEntryFill(nodeProps).color ?? tileStyles.fill;
      const stroke = styleStroke ?? ('stroke' in nodeProps ? nodeProps.stroke : tileStyles.stroke);
      const viewBox = { ...filterRect(node), upperWidth: node.width, lowerWidth: node.width };

      entries.push({
        ...viewBox,
        viewBox,
        value: node.name,
        payload: node,
        fill: typeof fill === 'string' ? fill : undefined,
        tileStroke: typeof stroke === 'string' ? stroke : undefined,
        branchIndex,
        ignoresTheme: nodeHasOwnColors,
        'data-recharts-item-index': node.tooltipIndex,
      });

      if (type !== 'nest') {
        node.children?.forEach(child => visitNode(node, child, branchIndex));
      }
    };

    if (formatRoot != null) {
      formatRoot.children?.forEach(node => visitNode(formatRoot, node, node.index));
    }
    return entries;
  }

  // render nest treemap
  renderNestIndex(): React.ReactElement {
    const { nameKey, nestIndexContent, nestIndexRef } = this.props;
    const { nestIndex } = this.state;

    return (
      <div
        ref={nestIndexRef}
        className="recharts-treemap-nest-index-wrapper"
        style={{ marginTop: `${NEST_INDEX_MARGIN_TOP}px`, textAlign: 'center' }}
      >
        {nestIndex.map((item: TreemapNode, i: number) => {
          // TODO need to verify nameKey type
          const rawName = typeof nameKey === 'function' ? item.name : get(item, nameKey as string, 'root');
          const name: string = typeof rawName === 'string' || typeof rawName === 'number' ? String(rawName) : 'root';
          let content: ReactNode;
          if (React.isValidElement(nestIndexContent)) {
            // the cloned content is ignored at all times - let's remove it?
            content = React.cloneElement(nestIndexContent, item, i);
          }
          if (typeof nestIndexContent === 'function') {
            content = nestIndexContent(item, i);
          } else {
            content = name;
          }

          return (
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
            <div
              onClick={this.handleNestIndex.bind(this, item, i)}
              key={`nest-index-${i}-${name}`}
              className="recharts-treemap-nest-index-box"
              style={{
                cursor: 'pointer',
                display: 'inline-block',
                padding: '0 7px',
                ...(this.props.themeGraphicalItems == null && { background: '#000', color: '#fff' }),
                marginRight: '3px',
                ...this.props.typography,
              }}
            >
              {content}
            </div>
          );
        })}
      </div>
    );
  }

  handleTouchMove = (e: React.TouchEvent<SVGElement>) => {
    const touchEvent = e.touches[0];
    if (touchEvent == null) {
      return;
    }
    const target = e.currentTarget.ownerDocument.elementFromPoint?.(touchEvent.clientX, touchEvent.clientY);
    if (!target || !target.getAttribute || this.state.formatRoot == null) {
      return;
    }
    const itemIndex = target.getAttribute('data-recharts-item-index');
    const activeNode: unknown = treemapPayloadSearcher(this.state.formatRoot, itemIndex);
    if (!isTreemapNode(activeNode)) {
      return;
    }

    const { dataKey, dispatch } = this.props;

    const activeCoordinate = {
      x: activeNode.x + activeNode.width / 2,
      y: activeNode.y + activeNode.height / 2,
    };

    // Treemap does not support onTouchMove prop, but it could
    // onTouchMove?.(activeNode, Number(itemIndex), e);
    dispatch(
      setActiveMouseOverItemIndex({
        activeIndex: itemIndex,
        activeDataKey: dataKey,
        activeCoordinate,
        activeGraphicalItemId: this.props.id,
      }),
    );
  };

  render() {
    const { width, height, nestIndexHeight, className, style, children, type, fill, ...others } = this.props;
    // the surface keeps the plain color, which elements without a fill of their own inherit
    const attrs = svgPropertiesNoEvents({ ...others, fill: splitFill(fill).color });
    const { label, content, themeGraphicalItems } = this.props;
    const labelEntries = this.getLabelListEntries();
    const hasCustomContent = React.isValidElement(content) || typeof content === 'function';
    const showDefaultLabels = (label == null || label === true) && !hasCustomContent;
    const defaultLabels: ReadonlyMap<TooltipIndex, TreemapLabelListEntry> = new Map(
      showDefaultLabels
        ? labelEntries
            .filter(isDefaultLabelVisible)
            .map((entry): [TooltipIndex, TreemapLabelListEntry] => [entry.payload.tooltipIndex, entry])
        : [],
    );

    return (
      <>
        <SetTreemapTooltipEntrySettings
          dataKey={this.props.dataKey}
          nameKey={this.props.nameKey}
          stroke={this.props.stroke}
          fill={splitFill(this.props.fill).color}
          colorPanel={this.props.colorPanel}
          themeGraphicalItems={this.props.themeGraphicalItems}
          formatRoot={this.state.formatRoot}
          id={this.props.id}
        />
        <Surface
          {...attrs}
          width={width}
          height={getTreemapRenderHeight(height, type, nestIndexHeight)}
          style={type === 'nest' ? nestSurfaceStyle : undefined}
          onTouchMove={this.handleTouchMove}
        >
          <AllZIndexPortals isPanorama={false}>
            {this.renderAllNodes(defaultLabels)}
            <TreemapLabelListProvider entries={labelEntries} graphicalItems={themeGraphicalItems}>
              <LabelListFromLabelProp label={label === true ? undefined : label} pointerEvents="none" />
              {children}
            </TreemapLabelListProvider>
          </AllZIndexPortals>
        </Surface>
        {type === 'nest' && this.renderNestIndex()}
      </>
    );
  }
}

function TreemapDispatchInject(
  props: RequiresDefaultProps<Props, typeof defaultTreeMapProps> &
    Pick<InternalTreemapProps, 'themeGraphicalItems' | 'themePageBackground' | 'typography'>,
) {
  const dispatch = useAppDispatch();
  const width = useChartWidth();
  const height = useChartHeight();
  const [nestIndexSize, nestIndexRef] = useElementSize({
    box: 'border-box',
    initialSize: { width: 0, height: 0 },
    observe: true,
  });
  if (!isPositiveNumber(width) || !isPositiveNumber(height)) {
    return null;
  }
  const { id: externalId } = props;
  return (
    <RegisterGraphicalItemId id={externalId} type="treemap">
      {id => (
        <TreemapWithState
          {...props}
          id={id}
          width={width}
          height={height}
          nestIndexHeight={nestIndexSize.height}
          nestIndexRef={nestIndexRef}
          dispatch={dispatch}
        />
      )}
    </RegisterGraphicalItemId>
  );
}

type TreemapThemeSlice = Partial<Pick<RechartsTheme, 'graphicalItems' | 'typography' | 'pageBackground'>>;

/**
 * The Treemap chart is used to visualize hierarchical data using nested rectangles.
 *
 * @consumes ResponsiveContainerContext
 * @consumes RechartsThemeContext
 * @provides TooltipEntrySettings
 * @public
 */
export function Treemap(outsideProps: Props) {
  const theme = useBackwardsCompatibleTheme<TreemapThemeSlice>(
    (rechartsTheme: RechartsTheme) => ({
      graphicalItems: rechartsTheme.graphicalItems,
      pageBackground: getEffectivePageBackground(rechartsTheme),
      typography: rechartsTheme.typography,
    }),
    {},
    undefined,
  );
  const props = resolveDefaultProps(outsideProps, defaultTreeMapProps);
  const { className, style, width, height, throttleDelay, throttledEvents } = props;

  const [tooltipPortal, setTooltipPortal] = useState<HTMLElement | null>(null);

  return (
    <RechartsStoreProvider preloadedState={{ options }} reduxStoreName={props.className ?? 'Treemap'}>
      <ReportChartMargin margin={defaultTreemapMargin} />
      <ReportEventSettings throttleDelay={throttleDelay} throttledEvents={throttledEvents} />
      <RechartsWrapper
        dispatchTouchEvents={false}
        className={className}
        style={style}
        width={width}
        height={height}
        /*
         * Treemap has a bug where it doesn't include strokeWidth in its dimension calculation
         * which makes the actual chart exactly {strokeWidth} larger than asked for.
         * It's not a huge deal usually, but it makes the responsive option cycle infinitely.
         */
        responsive={false}
        ref={(node: HTMLDivElement) => {
          if (tooltipPortal == null && node != null) {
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
        onTouchStart={undefined}
        onTouchMove={undefined}
        onTouchEnd={undefined}
      >
        <TooltipPortalContext.Provider value={tooltipPortal}>
          <TreemapDispatchInject
            {...props}
            themeGraphicalItems={theme?.graphicalItems}
            themePageBackground={theme?.pageBackground}
            typography={theme?.typography}
          />
        </TooltipPortalContext.Provider>
      </RechartsWrapper>
    </RechartsStoreProvider>
  );
}
