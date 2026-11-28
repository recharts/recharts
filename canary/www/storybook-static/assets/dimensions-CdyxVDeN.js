import{u as n,j as e}from"./index-qXHmN6HZ.js";import{M as o,C as h}from"./blocks-Cgq3PpFF.js";import{C as d,W as s}from"./dimensions.stories-DulhNiLW.js";import"./iframe-CEOcKmGw.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BhfBOJlX.js";import"./index-B4GxfADJ.js";import"./index-B3ZQyVBm.js";import"./ChartSizeDimensions-CXEpt66Y.js";import"./zIndexSlice-CiEef8XQ.js";import"./resolveDefaultProps-DYr_xqfR.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DC-2ZmEE.js";import"./ComposedChart-J85IyTIf.js";import"./RechartsWrapper-BhJ1CvlL.js";import"./axisSelectors-CJM_8ex7.js";import"./polarAxisSelectors-DzXEN5ID.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C6Ieh2d1.js";import"./index-hUnwMjRM.js";import"./renderedTicksSlice-Cm6rCEUi.js";import"./index-BUv9-mmF.js";import"./fillDefinitions-Dv-gC2h3.js";import"./CartesianChart-Cviz3rby.js";import"./chartDataContext-s_ipfXiv.js";import"./CategoricalChart-B3nyurDN.js";import"./Page-Cj8EiXz7.js";import"./Line-CoBlTWiJ.js";import"./getRadiusAndStrokeWidthFromDot-vYQw6F4M.js";import"./Layer-CilNGxkP.js";import"./Curve-B0hLVS70.js";import"./types-zV1beHdF.js";import"./step-BYzj8C4b.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-ByiL-qaM.js";import"./Label-117eeUsO.js";import"./Text-DjdyS2vT.js";import"./ZIndexLayer-HS0bB4v1.js";import"./ActivePoints-bOiEw6ra.js";import"./Dot-DbijbEhZ.js";import"./activeStyles-B6KbGipm.js";import"./useAnimationId-CQ4Nd2U5.js";import"./Symbols-DY5sZ9R9.js";import"./symbol-DSNnbMmd.js";import"./ErrorBarContext-B1CZAmJd.js";import"./SetGraphicalItem-C7zOwGOP.js";import"./ActiveShapeUtils-DIYH2Axb.js";import"./useEffectiveDataKey-C51dosGN.js";import"./XAxis-B26ovWKq.js";import"./CartesianAxis-C2htIN8U.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-CKsx6WO7.js";import"./Legend-C_fjZ0mZ.js";import"./getUniqPayload-BEwHOinF.js";import"./uniqBy-vBZdTYNH.js";import"./iteratee-CEWZ8Fz3.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
