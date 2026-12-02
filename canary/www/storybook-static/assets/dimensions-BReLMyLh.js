import{u as n,j as e}from"./index-DT2zH_Qa.js";import{M as o,C as h}from"./blocks-Rs2VsBql.js";import{C as d,W as s}from"./dimensions.stories-CaN9mPql.js";import"./iframe-DnN01vHc.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CRLHPUw_.js";import"./index-WyVMRx0Y.js";import"./index-xOGwNEHP.js";import"./ChartSizeDimensions-BJcMJ2yt.js";import"./zIndexSlice-D3gpD6xF.js";import"./resolveDefaultProps-2-1xizbL.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CBFVjLl1.js";import"./ComposedChart-BfQziRmW.js";import"./RechartsWrapper-BbuTxQX8.js";import"./axisSelectors-DpQnCAUq.js";import"./polarAxisSelectors-zoqiljhg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ybp5vOgC.js";import"./index-Bnm2rnhY.js";import"./renderedTicksSlice-BvHNMF1d.js";import"./index-DLIDaOxd.js";import"./fillDefinitions-C0LRStqN.js";import"./CartesianChart-CHcM0AC2.js";import"./chartDataContext-D4VkcqMK.js";import"./CategoricalChart-CQNXG4-L.js";import"./Page-Cj8EiXz7.js";import"./Line-DfM9iJb-.js";import"./getRadiusAndStrokeWidthFromDot-N5XKQDiv.js";import"./Layer-fXjnh_Ub.js";import"./Curve-BmHcgOdA.js";import"./types-Bvjo7pxI.js";import"./step-DJu0bsI1.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DqDXUaqz.js";import"./dataEntryStyles-BhtlkZv_.js";import"./Label-COanspfY.js";import"./Text-BPiyzv8j.js";import"./ZIndexLayer-Ds3u7zzC.js";import"./ActivePoints-BfwfRezb.js";import"./Dot-BU6jvBmj.js";import"./activeStyles-BXhwpEv0.js";import"./useAnimationId-C-g0fPcj.js";import"./Symbols-DmX81-Ik.js";import"./symbol-Nws3EsZ-.js";import"./ErrorBarContext-F5L9pXiP.js";import"./SetGraphicalItem-CMH2Wye7.js";import"./ActiveShapeUtils-D91j7FjT.js";import"./useEffectiveDataKey-CksSMp8A.js";import"./XAxis-CcvuoObq.js";import"./CartesianAxis-kYj2IwRr.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-zYcGWT-X.js";import"./Legend-UPEVJ6-h.js";import"./getUniqPayload-D7E7GSLd.js";import"./uniqBy-sczlkksm.js";import"./iteratee-C-FaSwGt.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
