import{u as n,j as e}from"./index-BW2xp-0Q.js";import{M as o,C as h}from"./blocks-BTlJ6H5_.js";import{C as d,W as s}from"./dimensions.stories-BJiLnatG.js";import"./iframe-J-4ClwUK.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CbKDgKtz.js";import"./index-BFuodRwZ.js";import"./index-nZGcz6aJ.js";import"./ChartSizeDimensions-B5gMH60O.js";import"./zIndexSlice-CwQiaR1h.js";import"./resolveDefaultProps-BHoOmbHV.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CiCnDurc.js";import"./ComposedChart-C14mJkwv.js";import"./RechartsWrapper-ClKPYD9d.js";import"./axisSelectors-rqmL79Ja.js";import"./polarAxisSelectors-BRhxoweP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DnGYl3-d.js";import"./index-DMuN7CeT.js";import"./renderedTicksSlice-DYsXI6TU.js";import"./index-Mp1ixcps.js";import"./fillDefinitions-DittcQS6.js";import"./CartesianChart-BNl7-oj0.js";import"./chartDataContext-4D53O55z.js";import"./CategoricalChart-Beg5OUx2.js";import"./Page-Cj8EiXz7.js";import"./Line-BCSoQPRR.js";import"./getRadiusAndStrokeWidthFromDot-BDEV-IOS.js";import"./Layer-DF09xhci.js";import"./Curve-DkmJn-Z8.js";import"./types-BKREQDDY.js";import"./step-D7E9c9EN.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-COt1_hxB.js";import"./Label-CUC5p2EF.js";import"./Text-DFqO7OcH.js";import"./ZIndexLayer-BV1Nibj0.js";import"./ActivePoints-C2yR9GH0.js";import"./Dot-DV__w91_.js";import"./activeStyles-Blu-GUwl.js";import"./useAnimationId-tnbpkSUI.js";import"./Symbols-D-RXn51K.js";import"./symbol-DSD_Ky-L.js";import"./ErrorBarContext-DUdysckz.js";import"./SetGraphicalItem-BqTmdPxr.js";import"./ActiveShapeUtils-u4IpRhOO.js";import"./useEffectiveDataKey-4cKohzl0.js";import"./XAxis-B7bGP9Fi.js";import"./CartesianAxis-LS60JqxQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-pz4IXaY3.js";import"./Legend-DmtuN4r9.js";import"./getUniqPayload-DB9qf7jq.js";import"./uniqBy-BL73bwSZ.js";import"./iteratee-BMVN8-xH.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
`,e.jsxs(i.h1,{id:"usechartwidth-usechartheight",children:[e.jsx(i.code,{children:"useChartWidth"}),", ",e.jsx(i.code,{children:"useChartHeight"})]}),`
`,e.jsxs(i.p,{children:["The ",e.jsx(i.code,{children:"useChartWidth"})," hook returns the width of the chart in pixels. ",e.jsx(i.code,{children:"useChartHeight"})," returns the height of the chart in pixels."]}),`
`,e.jsxs(i.p,{children:["If you are using chart with hardcoded ",e.jsx(i.code,{children:"width"})," and ",e.jsx(i.code,{children:"height"}),` props, then the width returned will be the same
as the `,e.jsx(i.code,{children:"width"})," and ",e.jsx(i.code,{children:"height"})," prop on the main chart element."]}),`
`,e.jsxs(i.p,{children:["If you are using a chart with a ",e.jsx(i.code,{children:"ResponsiveContainer"}),`, the width and height will be the size of the chart
as the ResponsiveContainer has decided it would be.`]}),`
`,e.jsxs(i.p,{children:["If the chart has any axes or legend, the ",e.jsx(i.code,{children:"width"})," and ",e.jsx(i.code,{children:"height"}),` will be the size of the chart
including the axes and legend.`]}),`
`,e.jsx(i.p,{children:`The dimensions do not scale, meaning as user zoom in and out, the width/height number will not change
as the chart gets visually larger or smaller.`}),`
`,e.jsx(h,{of:s,layout:"padded"}),`
`,e.jsx(i.h2,{id:"parent-component",children:"Parent Component"}),`
`,e.jsx(i.p,{children:"The hooks can be used within any chart:"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<AreaChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<BarChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<ComposedChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<FunnelChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<LineChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<PieChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<RadarChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<RadialBarChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<Sankey/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<ScatterChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<SunburstChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<Treemap/>"})}),`
`]})]})}function me(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{me as default};
