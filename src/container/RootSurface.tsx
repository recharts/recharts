import * as React from 'react';
import { forwardRef, ReactNode } from 'react';
import { useChartHeight, useChartWidth } from '../context/chartLayoutContext';
import { useAccessibilityLayer } from '../context/accessibilityContext';
import { useIsPanorama, usePanoramaId } from '../context/PanoramaContext';
import { Surface } from './Surface';
import { useAppSelector } from '../state/hooks';
import { selectBrushDimensions } from '../state/selectors/brushSelectors';
import { selectAriaKeyShortcuts } from '../state/selectors/zoomSelectors';
import { isPositiveNumber } from '../util/isWellBehavedNumber';
import { AllZIndexPortals } from '../zIndex/ZIndexPortal';

type RootSurfaceProps = {
  children: ReactNode;
  title: string | undefined;
  desc: string | undefined;
  otherAttributes: Record<string, unknown> | null;
};

const FULL_WIDTH_AND_HEIGHT = {
  width: '100%',
  height: '100%',
  /*
   * display: block is necessary here because the default for an SVG is display: inline,
   * which in some browsers (Chrome) adds a little bit of extra space above and below the SVG
   * to make space for the descender of letters like "g" and "y". This throws off the height calculation
   * and causes the container to grow indefinitely on each render with responsive=true.
   * Display: block removes that extra space.
   *
   * Interestingly, Firefox does not have this problem, but it doesn't hurt to add the style anyway.
   */
  display: 'block',
};

const MainChartSurface = forwardRef<SVGSVGElement, RootSurfaceProps>((props: RootSurfaceProps, ref) => {
  const width = useChartWidth();
  const height = useChartHeight();
  const hasAccessibilityLayer = useAccessibilityLayer();
  const ariaKeyShortcuts = useAppSelector(selectAriaKeyShortcuts);

  if (!isPositiveNumber(width) || !isPositiveNumber(height)) {
    return null;
  }

  const { children, otherAttributes, title, desc } = props;

  let tabIndex: number | undefined, role: string | undefined;
  /*
   * The representable shortcuts of the installed keyboard zoom gesture. Null means no gesture is
   * installed; an empty string means none of its bindings can be advertised. Neither becomes an
   * aria-keyshortcuts attribute, but the latter still makes the chart focusable.
   */
  const ariaKeyShortcutsAttribute: string | undefined = ariaKeyShortcuts || undefined;

  if (otherAttributes != null) {
    if (typeof otherAttributes.tabIndex === 'number') {
      tabIndex = otherAttributes.tabIndex;
    } else {
      tabIndex = hasAccessibilityLayer || ariaKeyShortcuts != null ? 0 : undefined;
    }

    if (typeof otherAttributes.role === 'string') {
      role = otherAttributes.role;
    } else {
      role = hasAccessibilityLayer ? 'application' : undefined;
    }
  }

  return (
    <Surface
      {...otherAttributes}
      title={title}
      desc={desc}
      role={role}
      tabIndex={tabIndex}
      aria-keyshortcuts={ariaKeyShortcutsAttribute}
      width={width}
      height={height}
      style={FULL_WIDTH_AND_HEIGHT}
      ref={ref}
    >
      {children}
    </Surface>
  );
});

/**
 * @param y overrides the y position from the store, for a Brush that is moved by its `dy` prop
 */
export const BrushPanoramaSurface = ({ children, y: yOverride }: { children: ReactNode; y?: number }) => {
  const panoramaId = usePanoramaId();
  const brushDimensions = useAppSelector(state => selectBrushDimensions(state, panoramaId));

  if (!brushDimensions) {
    return null;
  }

  const { width, height, x } = brushDimensions;
  const y = yOverride ?? brushDimensions.y;

  return (
    <Surface width={width} height={height} x={x} y={y}>
      <AllZIndexPortals isPanorama={panoramaId}>{children}</AllZIndexPortals>
    </Surface>
  );
};

export const RootSurface = forwardRef<SVGSVGElement, RootSurfaceProps>(
  ({ children, ...rest }: RootSurfaceProps, ref) => {
    const isPanorama = useIsPanorama();

    if (isPanorama) {
      // The Brush already provides the surface for everything in its panorama.
      return children;
    }
    return (
      <MainChartSurface ref={ref} {...rest}>
        <AllZIndexPortals isPanorama={false}>{children}</AllZIndexPortals>
      </MainChartSurface>
    );
  },
);
