import * as React from 'react';
import { forwardRef } from 'react';
import { RootSurface } from '../container/RootSurface';
import { RechartsWrapper } from './RechartsWrapper';
import { ClipPathProvider } from '../container/ClipPathProvider';
import { CartesianChartProps } from '../util/types';
import { svgPropertiesNoEvents } from '../util/svgPropertiesNoEvents';
import { ReportChartSize } from '../context/chartLayoutContext';
import { useIsPanorama } from '../context/PanoramaContext';

export const CategoricalChart = forwardRef<SVGSVGElement, CartesianChartProps>((props: CartesianChartProps, ref) => {
  const { width, height, responsive, children, className, style, compact, title, desc, ...others } = props;
  const attrs = svgPropertiesNoEvents(others);
  const isPanorama = useIsPanorama();

  /*
   * The "compact" mode is used as the panorama within Brush.
   * Brush passes `compact` to its child, but a chart wrapped in a custom component does not receive it,
   * so a chart inside the panorama is always compact: the HTML wrapper cannot render inside the SVG.
   * Because `compact` is a public prop, let's assume that it can render outside of Brush too.
   */
  if (compact || isPanorama) {
    return (
      <>
        <ReportChartSize width={width} height={height} />
        <RootSurface otherAttributes={attrs} title={title} desc={desc}>
          {children}
        </RootSurface>
      </>
    );
  }

  return (
    <RechartsWrapper
      className={className}
      style={style}
      width={width}
      height={height}
      responsive={responsive ?? false}
      onClick={props.onClick}
      onMouseLeave={props.onMouseLeave}
      onMouseEnter={props.onMouseEnter}
      onMouseMove={props.onMouseMove}
      onMouseDown={props.onMouseDown}
      onMouseUp={props.onMouseUp}
      onContextMenu={props.onContextMenu}
      onDoubleClick={props.onDoubleClick}
      onTouchStart={props.onTouchStart}
      onTouchMove={props.onTouchMove}
      onTouchEnd={props.onTouchEnd}
    >
      <RootSurface otherAttributes={attrs} title={title} desc={desc} ref={ref}>
        <ClipPathProvider>{children}</ClipPathProvider>
      </RootSurface>
    </RechartsWrapper>
  );
});
