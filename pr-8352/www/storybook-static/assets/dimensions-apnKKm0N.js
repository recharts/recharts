import{u as n,j as e}from"./index-B6EpMXuR.js";import{M as o,C as h}from"./blocks-CxRm0IKP.js";import{C as d,W as s}from"./dimensions.stories-wKK90q9W.js";import"./iframe-BteyQLLi.js";import"./preload-helper-Dp1pzeXC.js";import"./index-NV8ISt1_.js";import"./index-CU3k8B4e.js";import"./index-BNQl_BkX.js";import"./ChartSizeDimensions-LiCl7vaC.js";import"./zIndexSlice-KkKnL4AF.js";import"./resolveDefaultProps-CbVM120X.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BC0Iet69.js";import"./ComposedChart-BQLPms4-.js";import"./RechartsWrapper-BCVUJ1Ld.js";import"./axisSelectors-tZD1Fyiq.js";import"./polarAxisSelectors-B3E7nJYn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CnlF9MPc.js";import"./index-D9Ez1F5t.js";import"./renderedTicksSlice-Ct3kA9Qg.js";import"./index-YGGrwK1E.js";import"./fillDefinitions-CIZnlsdk.js";import"./CartesianChart-DYNP8xwX.js";import"./chartDataContext-CSE6SNDv.js";import"./CategoricalChart-DfH_srEx.js";import"./Page-Cj8EiXz7.js";import"./Line-B13rlBzo.js";import"./getRadiusAndStrokeWidthFromDot-BaDWOdjl.js";import"./Layer-DXDxu31H.js";import"./Curve-CowvgeZo.js";import"./types-By-Hwpik.js";import"./step-DUam-rx5.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-BLtxkzVI.js";import"./Label-5uPbcXt-.js";import"./Text-iIQ8Wuz4.js";import"./ZIndexLayer-Bn2Wo9Nw.js";import"./ActivePoints-DaztyPz_.js";import"./Dot-C2HTeGKo.js";import"./activeStyles-wYrn7Ry-.js";import"./useAnimationId-dPNz-GFJ.js";import"./Symbols-B46MYTU-.js";import"./symbol-jJ_GinOz.js";import"./ErrorBarContext-BHAo7Qxr.js";import"./SetGraphicalItem-FW-A9RqM.js";import"./ActiveShapeUtils-CH6Io4qj.js";import"./useEffectiveDataKey-clWi7gnw.js";import"./XAxis-CcICTY-P.js";import"./CartesianAxis-Bv-19Z8H.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-DCTgviED.js";import"./Legend-D8UPWho7.js";import"./getUniqPayload-B7EsTKt1.js";import"./uniqBy-Cg9MyJi1.js";import"./iteratee-DPMDLG9T.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
