import{u as n,j as e}from"./index-DD0dXZHe.js";import{M as o,C as h}from"./blocks-CPQMFSx-.js";import{C as d,W as s}from"./dimensions.stories-BKqpApht.js";import"./iframe-DNdzrKhj.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CtmSW5oF.js";import"./index-Dl4SQqYe.js";import"./index-u37dUSfL.js";import"./ChartSizeDimensions-D9ytZBno.js";import"./zIndexSlice-CNA4Gl1E.js";import"./resolveDefaultProps-ZBCpq4pS.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CccEhPY9.js";import"./ComposedChart-DnedOfaS.js";import"./RechartsWrapper-DPwkkq3y.js";import"./axisSelectors-CPFKrqYT.js";import"./polarAxisSelectors-yECe7OPR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DJ6oKgXZ.js";import"./index-Bi7ONOiL.js";import"./renderedTicksSlice-DBDvl52h.js";import"./index-m3GXB2ul.js";import"./fillDefinitions-Bn21y1w3.js";import"./CartesianChart-Cvnw6_Vf.js";import"./chartDataContext-DWQWeNzh.js";import"./CategoricalChart-ocXCtci7.js";import"./Page-Cj8EiXz7.js";import"./Line-Ofd1Sjbw.js";import"./getRadiusAndStrokeWidthFromDot-JlvH6XA_.js";import"./Layer-ByTosTyH.js";import"./Curve-D4u3Dzo2.js";import"./types-BMsdP9lx.js";import"./step-yYlK3nU1.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-CaNaJw-k.js";import"./Label-DuS4YMnA.js";import"./Text-DJP2phQE.js";import"./ZIndexLayer-Bbmz5G9-.js";import"./ActivePoints-DqtK8ntG.js";import"./Dot-Dez7eKFb.js";import"./activeStyles-7CchiulH.js";import"./useAnimationId-5T8XxMA-.js";import"./Symbols-CXaQTq_Q.js";import"./symbol-BXn1GNAo.js";import"./ErrorBarContext-x4651Olv.js";import"./SetGraphicalItem-C1Tm2U8t.js";import"./ActiveShapeUtils-DQTSFVxb.js";import"./useEffectiveDataKey-BldcjAv0.js";import"./XAxis-C6LV7B6p.js";import"./CartesianAxis-B5qa9Wyb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-hYjckEXQ.js";import"./Legend-C1F30AEh.js";import"./getUniqPayload-QI8U57lV.js";import"./uniqBy-Bvvr7_uB.js";import"./iteratee-DVHGosLD.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
