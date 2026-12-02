import{u as n,j as e}from"./index-BU_DcN11.js";import{M as o,C as h}from"./blocks-D-eUGrbb.js";import{C as d,W as s}from"./dimensions.stories-BpwqEb6C.js";import"./iframe-Ci7fIxTq.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Do0BB5dj.js";import"./index-CLPTl5Fh.js";import"./index-BW12FFlL.js";import"./ChartSizeDimensions-B_Qp3cQA.js";import"./zIndexSlice-CYNvekQq.js";import"./resolveDefaultProps-Dtnaj5Ih.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CBe3F4L0.js";import"./ComposedChart-DgYLHG9s.js";import"./RechartsWrapper-C_8syDAU.js";import"./axisSelectors-DJW2bLVP.js";import"./polarAxisSelectors-B_K-RsL-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DoU6mfz_.js";import"./index-DRSwwpe0.js";import"./renderedTicksSlice-B59zXgNl.js";import"./index-BecRH1aD.js";import"./fillDefinitions-D_wQjOqF.js";import"./CartesianChart-tzYybs0q.js";import"./chartDataContext-0GYN-Vld.js";import"./CategoricalChart-D-LeNM4t.js";import"./Page-Cj8EiXz7.js";import"./Line-CUG0Zcgq.js";import"./getRadiusAndStrokeWidthFromDot-C476XuPi.js";import"./Layer-bJvDZT-a.js";import"./Curve-C7wIREAW.js";import"./types-CA6XBQnJ.js";import"./step-bcryI1f-.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DP6gRdA9.js";import"./dataEntryStyles-D9YwH6sM.js";import"./Label-hftUR_om.js";import"./Text-C2OEIonf.js";import"./ZIndexLayer-DzQeQLJT.js";import"./ActivePoints-QvLvbE2L.js";import"./Dot-yQefiGhu.js";import"./activeStyles-Bt3nODt3.js";import"./useAnimationId-6uIGqk-u.js";import"./Symbols-83CmWoMh.js";import"./symbol-C-AS8PIG.js";import"./ErrorBarContext-CTad6QQl.js";import"./SetGraphicalItem-BrDFDDMX.js";import"./ActiveShapeUtils-D6jtIfaa.js";import"./useEffectiveDataKey-Cz-ai00Z.js";import"./XAxis-DJt_Ekm-.js";import"./CartesianAxis-De5ZquE4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-WBxINV4G.js";import"./Legend-DSw1I5by.js";import"./getUniqPayload-CaGpyYu8.js";import"./uniqBy-CQb218Mc.js";import"./iteratee-CNReGfXF.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
