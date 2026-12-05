import{u as n,j as e}from"./index-DMcSc-_n.js";import{M as o,C as h}from"./blocks-DbpwMWrQ.js";import{C as d,W as s}from"./dimensions.stories-DdkCsxF4.js";import"./iframe-SyaU68yF.js";import"./preload-helper-Dp1pzeXC.js";import"./index-lQ9q5kLV.js";import"./index-DFqMgF5o.js";import"./index-B1y26Eso.js";import"./ChartSizeDimensions-jGE2B4Jx.js";import"./zIndexSlice-CtNrcv30.js";import"./resolveDefaultProps-DYYilsNf.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-nqqMFDeZ.js";import"./ComposedChart-BMcDrbCd.js";import"./RechartsWrapper-DPkCh3vb.js";import"./axisSelectors-ByZTXujw.js";import"./polarAxisSelectors-Cz3KeMLo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ClxiSEd_.js";import"./index-Br2H4P_V.js";import"./renderedTicksSlice-EYL9Ghnn.js";import"./index-CzPF9jRb.js";import"./fillDefinitions-1PXV3F2C.js";import"./CartesianChart-BiMwy-Vl.js";import"./chartDataContext-Dh0kMZfM.js";import"./CategoricalChart-C747QVri.js";import"./Page-Cj8EiXz7.js";import"./Line-DXASgygX.js";import"./getRadiusAndStrokeWidthFromDot--GsJJWGX.js";import"./Layer-D8iz9DIZ.js";import"./Curve-CtL_P7_u.js";import"./types-jx6leKxW.js";import"./step-CZIiDLUI.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-D_zuSfcx.js";import"./dataEntryStyles-DKZoePGl.js";import"./Label-BPPfrLQK.js";import"./Text-Cmeu-ARR.js";import"./ZIndexLayer-BUXhgq2j.js";import"./ActivePoints-D3gGI0mI.js";import"./Dot-DRcnzIEh.js";import"./activeStyles-C0ZUBH63.js";import"./useAnimationId-CWdFf4Aj.js";import"./Symbols-GbjClDzx.js";import"./symbol-C1dSnPg6.js";import"./ErrorBarContext-BBt92v7D.js";import"./SetGraphicalItem-BMNCtgNE.js";import"./ActiveShapeUtils-CsRWPNO5.js";import"./useEffectiveDataKey-CkNkDFTM.js";import"./XAxis-CLZvhB6l.js";import"./CartesianAxis-D3oS1Rpw.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-d41tlXcG.js";import"./Legend-DGxMkxUC.js";import"./getUniqPayload-C45f9rXS.js";import"./uniqBy-uEPuJ8Zf.js";import"./iteratee-pXtvU3LM.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
