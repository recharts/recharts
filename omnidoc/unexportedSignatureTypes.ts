import type { TypeId } from './readPublicSignatures';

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
export const signatureTypesGrandfatheredWithoutExport: ReadonlyArray<TypeId> = [
  'animation/easing#EasingFunction',
  'animation/easing#NamedBezier',
  'animation/timeoutController#CallbackType',
  'cartesian/Bar#BarEvents',
  'cartesian/Bar#BarRectangleType',
  'cartesian/Brush#TravellerProps',
  'cartesian/CartesianAxis#CartesianAxisRef',
  'cartesian/CartesianAxis#TickFormatter',
  'cartesian/CartesianGrid#LineItemProps',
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
  'component/Label#PolarLabelPosition',
  'component/Legend#LegendItemSorter',
  'polar/Pie#PieSvgAttributes',
  'polar/RadialBar#InternalRadialBarProps',
  'shape/Symbols#InnerSymbolsProp',
  'state/graphicalItemsSlice#GraphicalItemId',
  'theme/RechartsTheme#GraphicalItemStyle',
  'theme/RechartsTheme#LabelTheme',
  'theme/RechartsTheme#Styles1D',
  'theme/RechartsTheme#Styles2D',
  'theme/RechartsTheme#TextStyles',
  'util/payload/getUniqPayload#UniqueFunc',
  'util/typedDataKey#TypedDataKey',
  'util/types#AllowInDimension',
  'util/types#AnimationDuration',
  'util/types#CartesianChartProps',
  'util/types#CartesianViewBoxRequired',
  'util/types#ChartOffsetInternal',
  'util/types#DotSymbolOption',
  'util/types#HTMLElementTarget',
  'util/types#NullableCoordinate',
  'util/types#Percent',
  'util/types#PolarChartProps',
  'util/types#PolarViewBoxRequired',
  'util/types#SankeyLink',
  'util/types#ScaleType',
  'util/types#SVGElementTarget',
  'util/types#TrapezoidViewBox',
  'util/useElementOffset#ElementOffset',
  'zIndex/ZIndexLayer#ZIndexLayerProps',
];

/**
 * Types that public declarations mention, and that we decided not to export. Every entry needs a reason.
 */
export const signatureTypesInternalOnPurpose: Readonly<Record<TypeId, string>> = {
  'container/Layer#LayerProps': 'Part of the public `LayerProps`, which has the same name and adds the SVG attributes.',
  'shape/Curve#CurveProps': 'Part of the public `CurveProps`, which has the same name and adds the SVG attributes.',
  'shape/Dot#DotProps': 'Part of the public `DotProps`, which has the same name and adds the SVG attributes.',
  'state/tooltipSlice#TooltipPayloadEntry':
    'Shorthand for the public `TooltipPayloadEntry` with its type parameters filled in.',
  'util/types#NoInferDataPoint':
    'Type inference helper. It resolves to the data point type that the user has provided.',
};
