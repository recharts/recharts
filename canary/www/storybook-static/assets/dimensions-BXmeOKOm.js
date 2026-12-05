import{u as n,j as e}from"./index-ByWH0n8g.js";import{M as o,C as h}from"./blocks-Bpv5Kmb9.js";import{C as d,W as s}from"./dimensions.stories-Dtm7FhG9.js";import"./iframe-BtJt4our.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DB9ZmJxt.js";import"./index-DMs1urvs.js";import"./index-DwKh4NHq.js";import"./ChartSizeDimensions-eYa2GMmq.js";import"./zIndexSlice-CnSe_5jk.js";import"./resolveDefaultProps-PyxNW1eH.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DEo4jN-X.js";import"./ComposedChart-Kg0ZXkfh.js";import"./RechartsWrapper-D-XzwAxn.js";import"./axisSelectors-BYozEhWd.js";import"./polarAxisSelectors-68NMU0e0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C52VdYLs.js";import"./index-CwlQ9Gwi.js";import"./renderedTicksSlice-DqIhkxIT.js";import"./index-BJFLQaGc.js";import"./fillDefinitions-BBoWknUI.js";import"./CartesianChart-BuwSyikS.js";import"./chartDataContext-DK2bnUX_.js";import"./CategoricalChart-CqJYAys7.js";import"./Page-Cj8EiXz7.js";import"./Line-CedNnGhe.js";import"./getRadiusAndStrokeWidthFromDot-DvGCe3c-.js";import"./Layer-BMwMRa-6.js";import"./Curve-CAivigMe.js";import"./types-BuUAZwO7.js";import"./step-BLQl1dAk.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-C9GJPFpm.js";import"./dataEntryStyles-DURJlRUN.js";import"./Label-C9sw7ilR.js";import"./Text-gx4ATcmq.js";import"./ZIndexLayer-DO17hReO.js";import"./ActivePoints-DiGapYhu.js";import"./Dot-9063gEvp.js";import"./activeStyles-ZcCoRK7M.js";import"./useAnimationId-CbsIDU41.js";import"./Symbols-ksIsBYuj.js";import"./symbol-Dd-rEJuO.js";import"./ErrorBarContext-VvqjBw1u.js";import"./SetGraphicalItem-DVtO0v3B.js";import"./ActiveShapeUtils-BDgL5gJi.js";import"./useEffectiveDataKey-B_tV3pjU.js";import"./XAxis-Cj4flwiW.js";import"./CartesianAxis-WDBMpXkL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-BjUAualo.js";import"./Legend-HSCgcM33.js";import"./getUniqPayload-znYUHvWi.js";import"./uniqBy-B96A2VjN.js";import"./iteratee-DEHOkfV2.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
`]})]})}function xe(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{xe as default};
