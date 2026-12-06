import{u as n,j as e}from"./index-CXW8nfWZ.js";import{M as o,C as h}from"./blocks-ByECrhLk.js";import{C as d,W as s}from"./dimensions.stories-aieBxNsi.js";import"./iframe-BAckiTda.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CgTADvBe.js";import"./index-DV-H2wQv.js";import"./index-blGy-L0b.js";import"./ChartSizeDimensions-B8Z8bQgB.js";import"./zIndexSlice-DOqIufn7.js";import"./resolveDefaultProps-WqViQFR_.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-LAPAyUXX.js";import"./ComposedChart-0hWRpe80.js";import"./RechartsWrapper-BH2cVUyB.js";import"./axisSelectors-B3ylXVVk.js";import"./polarAxisSelectors-DEb0SWw8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-pAgp6x_N.js";import"./index-CKDHvBaB.js";import"./renderedTicksSlice-DAVTJXnS.js";import"./index-DPoXaP3G.js";import"./fillDefinitions-BZfr1IQP.js";import"./CartesianChart-C9ZI-Hfs.js";import"./chartDataContext-C0X2dBp9.js";import"./CategoricalChart-9X-Hfb3f.js";import"./Page-Cj8EiXz7.js";import"./Line-Bz2h0_2b.js";import"./getRadiusAndStrokeWidthFromDot-9Y1NkBtK.js";import"./Layer-Ce-q_0cF.js";import"./Curve-Cqd3BgyI.js";import"./types-CY4_E38V.js";import"./step-DJo2zI0j.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-7rDsfFb1.js";import"./dataEntryStyles-D7iE0KeG.js";import"./Label-DRp-kao9.js";import"./Text-CM3OYNiJ.js";import"./ZIndexLayer-DEzqFT7w.js";import"./ActivePoints-sKK9X9cN.js";import"./Dot-BzqnOjAe.js";import"./activeStyles-BnxkXxtt.js";import"./useAnimationId-BbRg3YYd.js";import"./Symbols-BgQr43qa.js";import"./symbol-QjAZZsrO.js";import"./ErrorBarContext-CdhdEXI3.js";import"./SetGraphicalItem-3EsDPb3m.js";import"./ActiveShapeUtils-Bio7WX5t.js";import"./useEffectiveDataKey-BSDEqaq8.js";import"./XAxis-BsL85Y-h.js";import"./CartesianAxis-CJWeujrp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-XEDccWB-.js";import"./Legend-B5-7_P_x.js";import"./getUniqPayload-CX29cw49.js";import"./uniqBy-CDoX1GYJ.js";import"./iteratee-C-8NhxiV.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
