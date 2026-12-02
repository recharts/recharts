import{u as n,j as e}from"./index-D6toWelQ.js";import{M as o,C as h}from"./blocks-D34EgmrE.js";import{C as d,W as s}from"./dimensions.stories-BV5G7iiz.js";import"./iframe-CF5XyI75.js";import"./preload-helper-Dp1pzeXC.js";import"./index-NFvLwr7T.js";import"./index-BLYVAxgf.js";import"./index-DcMF2teG.js";import"./ChartSizeDimensions-D8HfN8SG.js";import"./zIndexSlice-CfrmGIeL.js";import"./resolveDefaultProps-BMsIP2S6.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-ESRbyCM1.js";import"./ComposedChart-BMI9ZzT8.js";import"./RechartsWrapper-C0TwWZGX.js";import"./axisSelectors-DOx5VTS_.js";import"./polarAxisSelectors-DaPeXlce.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CWBo5wWc.js";import"./index-BbzB167O.js";import"./renderedTicksSlice-CYd15fzz.js";import"./index-Drn2wu1D.js";import"./fillDefinitions-kwwI7QDD.js";import"./CartesianChart-TKw9U7KK.js";import"./chartDataContext-Obn8tbtj.js";import"./CategoricalChart-U2CAnpjK.js";import"./Page-Cj8EiXz7.js";import"./Line-Nc4_tYHJ.js";import"./getRadiusAndStrokeWidthFromDot-DvGNgLrk.js";import"./Layer-hnVGZR9e.js";import"./Curve-CGQPy5Gc.js";import"./types-V6DEH4uW.js";import"./step-CxESgOY9.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Bad01wV9.js";import"./dataEntryStyles-C0Sjrwtk.js";import"./Label-CBzxLBfr.js";import"./Text-D55MujJ5.js";import"./ZIndexLayer-Bqnx97DK.js";import"./ActivePoints-C7IX_AFy.js";import"./Dot-UuY9XIID.js";import"./activeStyles-BfQERbuF.js";import"./useAnimationId-CLkGj-D_.js";import"./Symbols-ChKPAoQT.js";import"./symbol-Du9i6XtK.js";import"./ErrorBarContext-GcG1XJAv.js";import"./SetGraphicalItem-UwIJEjn1.js";import"./ActiveShapeUtils-CivWTDfY.js";import"./useEffectiveDataKey-BVjkEsr5.js";import"./XAxis-Djp9JdQn.js";import"./CartesianAxis-DA0p1iMB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-DMkJDIGQ.js";import"./Legend-Cwb02spn.js";import"./getUniqPayload-BZf4-rEy.js";import"./uniqBy-eJ7v-S1q.js";import"./iteratee-CN3kJSjZ.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
