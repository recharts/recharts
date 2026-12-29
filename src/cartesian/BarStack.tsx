import * as React from 'react';
import { ComponentType, createContext, ReactNode, useContext, useMemo } from 'react';
import { getNormalizedStackId, NormalizedStackId, StackId } from '../util/ChartUtils';
import { useUniqueId } from '../util/useUniqueId';
import { resolveDefaultProps } from '../util/resolveDefaultProps';
import { useAppSelector } from '../state/hooks';
import { inflateRectangle, selectMaxStrokeWidthOfStack, selectStackRects } from '../state/selectors/barStackSelectors';
import { selectStackIndexesOfBar } from '../state/selectors/barSelectors';
import { GraphicalItemId } from '../state/graphicalItemsSlice';
import { useIsPanorama } from '../context/PanoramaContext';
import { Layer, Props as LayerProps } from '../container/Layer';
import { Rectangle, RectRadius } from '../shape/Rectangle';
import { propsAreEqual } from '../util/propsAreEqual';

/**
 * @since 3.6
 * @public
 */
export type BarStackProps = {
  /**
   * When two Bars have the same axisId and same stackId, then the two Bars are stacked in the chart.
   * This prop sets the stack ID for all Bar components inside this BarStack component.
   * If undefined, a unique id will be generated automatically.
   *
   * When both BarStack and individual Bar components have stackId defined,
   * the BarStack's stackId wins, and the individual Bar's stackId is ignored.
   */
  stackId?: StackId;
  /**
   * Radius applies only once to all bars inside of this stack group,
   * as if they were one huge bar.
   * Meaning that if you have three bars stacked together, and you set
   * radius to 10, only the outer corners of the entire stack will be rounded: the middle bars will have square corners.
   *
   * Unless! The edge bars are smaller than the radius value, in which case the bars at the edge get a lot of radius
   * and the middle one gets a little bit of radius.
   *
   * You may want to combine this with setting individual Bar components' radius to their own values for best effect.
   * `Bar.radius` prop will round corners of individual bars, while `BarStack.radius` will round corners of the entire stack.
   *
   * If you provide a single number, it applies to all four corners.
   * If you provide an array of four numbers, they apply to top-left, top-right, bottom-right, bottom-left corners respectively.
   *
   * @defaultValue 0
   */
  radius?: RectRadius;
  children?: ReactNode;
};

export type BarStackSettings = {
  stackId: NormalizedStackId;
  radius: RectRadius;
  /**
   * Bars read this selector from the context instead of importing it,
   * so that charts without BarStack do not have it in their bundle.
   */
  selectStackIndexes: typeof selectStackIndexesOfBar;
};

const BarStackContext = createContext<BarStackSettings | undefined>(undefined);

/**
 * Hook to resolve the stack ID for a Bar component.
 * If a stack ID is provided via props, it is used directly.
 * Otherwise, this will read stack ID from BarStack context if available.
 * If both are undefined, it returns undefined.
 * @param childStackId
 */
export const useStackId = (childStackId: StackId | undefined): NormalizedStackId | undefined => {
  const stackSettings = useContext(BarStackContext);
  if (stackSettings != null) {
    return stackSettings.stackId;
  }
  if (childStackId == null) {
    return undefined;
  }
  return getNormalizedStackId(childStackId);
};

export const defaultBarStackProps = {
  radius: 0,
} as const satisfies Partial<BarStackProps>;

const getClipPathId = (stackId: NormalizedStackId, index: number): string => {
  return `recharts-bar-stack-clip-path-${stackId}-${index}`;
};

export const useBarStackClipPathUrl = (index: number): string | undefined => {
  const barStackContext = useContext(BarStackContext);
  if (barStackContext == null) {
    return undefined;
  }
  const { stackId } = barStackContext;
  return `url(#${getClipPathId(stackId, index)})`;
};

/**
 * For each data entry of the Bar, returns the index to pass to BarStackClipLayer.
 * Returns undefined outside of BarStack.
 */
export const useBarStackIndexes = (barId: GraphicalItemId): ReadonlyArray<number> | undefined => {
  const barStackContext = useContext(BarStackContext);
  const isPanorama = useIsPanorama();
  return useAppSelector(state => barStackContext?.selectStackIndexes(state, barId, isPanorama));
};

export const BarStackClipLayer = ({ index, ...rest }: LayerProps & { index: number }) => {
  const clipPathUrl = useBarStackClipPathUrl(index);
  return <Layer className="recharts-bar-stack-layer" clipPath={clipPathUrl} {...rest} />;
};

/**
 * Grows every rounded corner by the given amount: a stroked rounded rectangle with corner radius `r`
 * has a natural outer contour of radius `r + strokeWidth / 2`.
 * Square corners stay square, matching the miter join of a stroked corner.
 */
export const inflateRadius = (radius: RectRadius, inflation: number): RectRadius => {
  if (inflation === 0) {
    return radius;
  }
  const inflateCorner = (corner: number): number => (corner > 0 ? corner + inflation : corner);
  if (typeof radius === 'number') {
    return inflateCorner(radius);
  }
  return [inflateCorner(radius[0]), inflateCorner(radius[1]), inflateCorner(radius[2]), inflateCorner(radius[3])];
};

/**
 * This React component will render a clipPath that the individual bars in the stack will reference
 * to achieve rounded corners for the entire stack.
 */
const BarStackClipPath = ({ stackId, radius }: { stackId: NormalizedStackId; radius: RectRadius }) => {
  const isPanorama = useIsPanorama();
  const positions = useAppSelector(state => selectStackRects(state, stackId, isPanorama));
  const maxStrokeWidth = useAppSelector(state => selectMaxStrokeWidthOfStack(state, stackId, isPanorama));
  if (positions == null || positions.length === 0) {
    return null;
  }
  /*
   * SVG strokes are centered on the shape outline so half of the stroke is painted outside the shape.
   * A clip path of the exact stack size would clip that outer half away.
   */
  const inflation = maxStrokeWidth == null ? 0 : maxStrokeWidth / 2;
  const clipRadius = inflateRadius(radius, inflation);
  /*
   * Render one clipPath per rectangle in the stack.
   * Each rectangle corresponds to one stack of bars.
   */
  return (
    <defs>
      {positions.map((pos, index) => {
        if (pos == null) {
          return null;
        }
        const clipPathId = getClipPathId(stackId, index);
        const inflatedPos = inflateRectangle(pos, inflation);
        return (
          <clipPath key={clipPathId} id={clipPathId}>
            <Rectangle
              isAnimationActive={false}
              isUpdateAnimationActive={false}
              x={inflatedPos.x}
              y={inflatedPos.y}
              width={inflatedPos.width}
              height={inflatedPos.height}
              radius={clipRadius}
            />
          </clipPath>
        );
      })}
    </defs>
  );
};

const BarStackImpl = (props: BarStackProps) => {
  const resolvedStackId = useUniqueId('recharts-bar-stack', getNormalizedStackId(props.stackId));
  const { children, radius } = resolveDefaultProps(props, defaultBarStackProps);

  const context: BarStackSettings = useMemo(
    (): BarStackSettings => ({ stackId: resolvedStackId, radius, selectStackIndexes: selectStackIndexesOfBar }),
    [resolvedStackId, radius],
  );
  return (
    <BarStackContext.Provider value={context}>
      <BarStackClipPath stackId={resolvedStackId} radius={radius} />
      {children}
    </BarStackContext.Provider>
  );
};

/**
 * @provides BarStackContext
 * @since 3.6
 * @public
 */
export const BarStack: ComponentType<BarStackProps> = React.memo(BarStackImpl, propsAreEqual);
