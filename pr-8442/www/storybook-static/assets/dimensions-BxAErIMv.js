import{u as n,j as e}from"./index-BMnNcFCi.js";import{M as o,C as h}from"./blocks-BmOerkJ0.js";import{C as d,W as s}from"./dimensions.stories-_LAp2AjT.js";import"./iframe-0HjqKS0h.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DzF81kah.js";import"./index-4sGUrK4U.js";import"./index-BOTxGnpf.js";import"./ChartSizeDimensions-brsK2Wjf.js";import"./zIndexSlice-BQ_O_RFp.js";import"./resolveDefaultProps-JXHKzV3B.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-VxZ48yk8.js";import"./ComposedChart-BZ_C8qcL.js";import"./RechartsWrapper-CzPgv8Af.js";import"./axisSelectors-BQDi_nlt.js";import"./polarAxisSelectors-BJakT1U2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BxfhH3Mf.js";import"./index--l-DTrnD.js";import"./renderedTicksSlice-CuiZab8b.js";import"./index-CPKGKlXX.js";import"./fillDefinitions-CNopHVpq.js";import"./CartesianChart-BCdBlz16.js";import"./chartDataContext-BdttoquR.js";import"./CategoricalChart-D-pVtzT6.js";import"./Page-Cj8EiXz7.js";import"./Line-EaYx4ZIY.js";import"./getRadiusAndStrokeWidthFromDot-iQ7ohJrC.js";import"./Layer-DlCWLBL8.js";import"./Curve-Bkh1c3J3.js";import"./types-BrIIi7bn.js";import"./step-Bxn-Y1yq.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-RqSGrh4F.js";import"./dataEntryStyles-B-GBRQrf.js";import"./Label-DJa2TODg.js";import"./Text-ZGCOILcP.js";import"./ZIndexLayer-zhe-uwUK.js";import"./ActivePoints-QJcoyZwE.js";import"./Dot-FRNkTLJ_.js";import"./activeStyles-Cwl1MzXv.js";import"./useAnimationId-CF__9mLW.js";import"./Symbols-BLnjTlNm.js";import"./symbol-K5Zdsukl.js";import"./ErrorBarContext-Chwmbz4I.js";import"./SetGraphicalItem-BpSORNfa.js";import"./ActiveShapeUtils-DNOOZcRR.js";import"./useEffectiveDataKey-Ctim1ENV.js";import"./XAxis-BQ7FkAZq.js";import"./CartesianAxis-DiOXKMNG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-DtBtO1iP.js";import"./Legend-BtGPITLn.js";import"./getUniqPayload-CeqoaP8o.js";import"./uniqBy-BUOzp5Tf.js";import"./iteratee-gT87PB07.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
