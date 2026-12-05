import{u as n,j as e}from"./index-C62ZS0OP.js";import{M as o,C as h}from"./blocks-5xJNRCHh.js";import{C as d,W as s}from"./dimensions.stories-D1QycMUd.js";import"./iframe-BSTtRxJK.js";import"./preload-helper-Dp1pzeXC.js";import"./index-9y9gPcP9.js";import"./index-C-7w-_xv.js";import"./index-L1W3Bqd8.js";import"./ChartSizeDimensions-CgYP-qu8.js";import"./zIndexSlice-CV15-643.js";import"./resolveDefaultProps-Bsg2pl_i.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-dzKSh3dW.js";import"./ComposedChart-CG4FTi7b.js";import"./RechartsWrapper-DfSP7r7W.js";import"./axisSelectors-3Y9VAkH9.js";import"./polarAxisSelectors-BOQhpO9C.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Cql3Bal8.js";import"./index-B0mLPMVb.js";import"./renderedTicksSlice-Bm4h7iVn.js";import"./index-CdLu5d9M.js";import"./fillDefinitions-ByXbX5oz.js";import"./CartesianChart-DCNX332J.js";import"./chartDataContext-ClipXWr2.js";import"./CategoricalChart-DFf3XETw.js";import"./Page-Cj8EiXz7.js";import"./Line-C_hGo77f.js";import"./getRadiusAndStrokeWidthFromDot-DjnlMfqc.js";import"./Layer-e2Tqphby.js";import"./Curve-ac8Ef68o.js";import"./types-DCKKfpGp.js";import"./step-BiKxeMql.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CTVB9evx.js";import"./dataEntryStyles-D3QP5I66.js";import"./Label-PQu3kGKW.js";import"./Text-CJFKIGoI.js";import"./ZIndexLayer-DhjW89O3.js";import"./ActivePoints-BZylIgzc.js";import"./Dot-Ci0Wr1QO.js";import"./activeStyles-CWGQmOoE.js";import"./useAnimationId-DyDxsaAA.js";import"./Symbols-D47VVVWf.js";import"./symbol-Dxz2XT-Q.js";import"./ErrorBarContext-xj57Mlmk.js";import"./SetGraphicalItem-CrB0Z35Q.js";import"./ActiveShapeUtils-B2Wv0zhq.js";import"./useEffectiveDataKey-DCsLLHan.js";import"./XAxis-DhuSp2wQ.js";import"./CartesianAxis-C_HUNIWl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-CJE9mxMX.js";import"./Legend-AVw0Gq4g.js";import"./getUniqPayload-DfMO1QYw.js";import"./uniqBy-BGBiWBv6.js";import"./iteratee-CZjYdynw.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
