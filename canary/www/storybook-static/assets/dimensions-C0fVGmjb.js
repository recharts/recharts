import{u as n,j as e}from"./index-DMSrsh1Z.js";import{M as o,C as h}from"./blocks-B-INARTl.js";import{C as d,W as s}from"./dimensions.stories-CBgppDl0.js";import"./iframe-C1pyCcch.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DdM3JE5G.js";import"./index-6DTGJq-f.js";import"./index-Dv59JsV_.js";import"./ChartSizeDimensions-CZ6zVWkr.js";import"./zIndexSlice-C1Rae6p_.js";import"./resolveDefaultProps-B9BYL8n2.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DTYrOhyA.js";import"./ComposedChart-hvl3RjCO.js";import"./RechartsWrapper-Db61tT9C.js";import"./axisSelectors-DmJv5GRZ.js";import"./polarAxisSelectors-CJHjZ6_1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BgGxxXYf.js";import"./index-ewBaUhQx.js";import"./renderedTicksSlice-DSXOejuw.js";import"./index-mEALMvEY.js";import"./fillDefinitions-PVivm0Ye.js";import"./CartesianChart-D_dG8ovf.js";import"./chartDataContext-1Yfghd8A.js";import"./CategoricalChart-wnpAiOSE.js";import"./Page-Cj8EiXz7.js";import"./Line-CHDuXIua.js";import"./getRadiusAndStrokeWidthFromDot-BPQzf5Li.js";import"./Layer-5cMTCIQJ.js";import"./Curve-CONY8P7G.js";import"./types-DaZ4GUcu.js";import"./step-DabfiJD7.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CSft-vj7.js";import"./dataEntryStyles-D53-tWl_.js";import"./Label-D3sKffMs.js";import"./Text-DjKep7uN.js";import"./ZIndexLayer-6aXinCzo.js";import"./ActivePoints-htw3t2Vk.js";import"./Dot-DUFuEupD.js";import"./activeStyles-cmFRM3YF.js";import"./useAnimationId-DVsXdOj1.js";import"./Symbols-DRQa9dOI.js";import"./symbol-BqThsJOl.js";import"./ErrorBarContext-DOVXvIf5.js";import"./SetGraphicalItem-Bg0pJjJC.js";import"./ActiveShapeUtils-CyGHN45S.js";import"./useEffectiveDataKey-D04ka6FV.js";import"./XAxis-DbGKR5lJ.js";import"./CartesianAxis-C6DwUoyV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-VH3un6KO.js";import"./Legend-BoEXGDgE.js";import"./getUniqPayload-R27AfW-j.js";import"./uniqBy-BRNjVREl.js";import"./iteratee-CCe2yW3b.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
