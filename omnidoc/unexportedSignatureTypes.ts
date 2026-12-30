import type { DeclarationId } from './readPublicSignatures';

/**
 * If a public function, hook, component or type mentions another type by name, then that type is public too,
 * and must be exported from src/index.ts. See `public-signature-types.spec.ts`.
 *
 * The types listed here predate that rule and are grandfathered in.
 *
 * This list must never grow. When a new public declaration mentions an internal type, export that type.
 *
 * Feel free to shrink it though! Export the type from src/index.ts, then delete it from this list.
 */
export const signatureTypesGrandfatheredWithoutExport: ReadonlyArray<DeclarationId> = [
  'animation/AnimationHandle#AnimationState',
  'animation/AnimationHandle#AnimationStateCallback',
  'animation/easing#EasingFunction',
  'animation/easing#NamedBezier',
  'animation/timeoutController#CallbackType',
  'cartesian/Bar#BarMouseEvent',
  'cartesian/Bar#BarRectangleType',
  'cartesian/Brush#BrushTickFormatter',
  'cartesian/Brush#TravellerProps',
  'cartesian/CartesianAxis#CartesianAxisRef',
  'cartesian/CartesianAxis#TickFormatter',
  'cartesian/CartesianGrid#AxisPropsForCartesianGridTicksGeneration',
  'cartesian/CartesianGrid#HorizontalCoordinatesGenerator',
  'cartesian/CartesianGrid#LineItemProps',
  'cartesian/CartesianGrid#VerticalCoordinatesGenerator',
  'cartesian/Funnel#FunnelTrapezoidPayload',
  'cartesian/getCartesianPosition#CartesianLabelPosition',
  'cartesian/ReferenceArea#ReferenceCoordinateValue',
  'cartesian/ReferenceDot#ReferenceCoordinateValue',
  'cartesian/ReferenceLine#ReferenceCoordinateValue',
  'chart/Sankey#LinkDataItem',
  'chart/Treemap#TreemapDataType',
  'component/Customized#Comp',
  'component/DefaultLegendContent#Formatter',
  'component/DefaultTooltipContent#Formatter',
  'component/DefaultTooltipContent#NameType',
  'component/DefaultTooltipContent#TooltipType',
  'component/Dots#DotPoint',
  'component/Label#LabelFormatter',
  'component/Label#PolarLabelPosition',
  'component/LabelList#CartesianLabelListEntry',
  'component/LabelList#PolarLabelListEntry',
  'component/Legend#LegendItemSorter',
  'component/Text#TextHaloProps',
  'context/brushUpdateContext#OnBrushUpdate',
  'polar/Pie#PieEvents',
  'polar/Pie#PieSvgAttributes',
  'polar/Radar#PropsWithDefaults',
  'polar/RadialBar#RadialBarBackground',
  'shape/Curve#CurveMouseEventHandler',
  'shape/Symbols#InnerSymbolsProp',
  'state/chartDataSlice#ChartData',
  'state/graphicalItemsSlice#GraphicalItemId',
  'theme/dataEntryStyles#UnthemedColors',
  'theme/RechartsTheme#GraphicalItemStyle',
  'theme/RechartsTheme#LabelTheme',
  'theme/RechartsTheme#Styles1D',
  'theme/RechartsTheme#Styles2D',
  'theme/RechartsTheme#TextStyles',
  'theme/themeFill#ColorStyles2D',
  'util/payload/getUniqPayload#UniqueFunc',
  'util/svgPropertiesAndEvents#SVGElementPropsAndEventsType',
  'util/svgPropertiesNoEvents#DataAttributeKeyType',
  'util/svgPropertiesNoEvents#SVGElementPropKeysType',
  'util/typedDataKey#TypedDataKey',
  'util/types#AdaptChildAnimationEventHandler',
  'util/types#AdaptChildClipboardEventHandler',
  'util/types#AdaptChildCompositionEventHandler',
  'util/types#AdaptChildDragEventHandler',
  'util/types#AdaptChildFocusEventHandler',
  'util/types#AdaptChildFormEventHandler',
  'util/types#AdaptChildKeyboardEventHandler',
  'util/types#AdaptChildMouseEventHandler',
  'util/types#AdaptChildPointerEventHandler',
  'util/types#AdaptChildReactEventHandler',
  'util/types#AdaptChildTouchEventHandler',
  'util/types#AdaptChildTransitionEventHandler',
  'util/types#AdaptChildUIEventHandler',
  'util/types#AdaptChildWheelEventHandler',
  'util/types#AllowInDimension',
  'util/types#AnimationDuration',
  'util/types#AnimationEventHandler',
  'util/types#AxisTick',
  'util/types#CartesianChartProps',
  'util/types#CartesianViewBoxRequired',
  'util/types#ChartOffsetInternal',
  'util/types#ClipboardEventHandler',
  'util/types#CompositionEventHandler',
  'util/types#DotSymbolOption',
  'util/types#DragEventHandler',
  'util/types#FocusEventHandler',
  'util/types#FormEventHandler',
  'util/types#HTMLElementTarget',
  'util/types#KeyboardEventHandler',
  'util/types#NullableCoordinate',
  'util/types#Percent',
  'util/types#PointerEventHandler',
  'util/types#PolarChartProps',
  'util/types#PolarViewBoxRequired',
  'util/types#ReactEventHandler',
  'util/types#RechartsMouseEventHandler',
  'util/types#SankeyLink',
  'util/types#ScaleType',
  'util/types#ShapeAnimationProps',
  'util/types#SVGElementTarget',
  'util/types#TooltipType',
  'util/types#TouchEventHandler',
  'util/types#TransitionEventHandler',
  'util/types#TrapezoidViewBox',
  'util/types#UIEventHandler',
  'util/types#WheelEventHandler',
  'util/useElementOffset#ElementOffset',
  'util/useUniqueId#WithoutId',
  'zIndex/ZIndexLayer#ZIndexable',
  'zIndex/ZIndexLayer#ZIndexLayerProps',
];

/**
 * Types that public declarations mention, and that we decided not to export. Every entry needs a reason.
 */
export const signatureTypesNotExportedOnPurpose: Readonly<Record<DeclarationId, string>> = {
  'container/Layer#LayerProps': 'Part of the public `LayerProps`, which has the same name and adds the SVG attributes.',
  'shape/Dot#DotProps': 'Part of the public `DotProps`, which has the same name and adds the SVG attributes.',
  'state/tooltipSlice#TooltipPayloadEntry':
    'Shorthand for the public `TooltipPayloadEntry` with its type parameters filled in.',
  'util/types#NoInferDataPoint':
    'Type inference helper. It resolves to the data point type that the user has provided.',
};

/**
 * Declarations marked `@internal` that the public API already mentions by name.
 * They predate the rule that it must not, and are grandfathered in. See `internal-tag.spec.ts`.
 *
 * This list must never grow. When a public declaration mentions something internal, change that declaration.
 */
export const internalDeclarationsGrandfatheredInSignatures: ReadonlyArray<DeclarationId> = [
  'cartesian/Bar#BarEvents',
  'polar/RadialBar#InternalRadialBarProps',
  'shape/Curve#CurveProps',
];
