import{u as n,j as e}from"./index-nbE_dBNg.js";import{M as o,C as h}from"./blocks-Ln4VY9HW.js";import{C as d,W as s}from"./dimensions.stories-BeUv4Vfj.js";import"./iframe-CyvoaI2f.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DbPkahKc.js";import"./index-CEkrjN3B.js";import"./index-CQdWwqEM.js";import"./ChartSizeDimensions-CQqqFIMI.js";import"./zIndexSlice-CGdKvN4K.js";import"./resolveDefaultProps-B3P8KgWf.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BqO2-zUB.js";import"./ComposedChart-Bwf12E9s.js";import"./RechartsWrapper-Ivm-EEpG.js";import"./axisSelectors-BEIGaEfo.js";import"./polarAxisSelectors-BngJLi7e.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CnODAJH8.js";import"./index-DkLM7zWQ.js";import"./renderedTicksSlice-DBzrDIdk.js";import"./index-BH-KSbeg.js";import"./fillDefinitions-2Zv1ZAWC.js";import"./CartesianChart-Blj9tGXq.js";import"./chartDataContext-DFHOgXkE.js";import"./CategoricalChart-C9EtXMgw.js";import"./Page-Cj8EiXz7.js";import"./Line-Zkx-cl-1.js";import"./getRadiusAndStrokeWidthFromDot-COXdcGAE.js";import"./Layer-CYobZGeM.js";import"./Curve-DMVxi_K9.js";import"./types-BBMl7UTi.js";import"./step-9SMXsRB3.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-BFDD8TpH.js";import"./Label-CkoehWAX.js";import"./Text-C43DqgnQ.js";import"./ZIndexLayer-C9S8FOQB.js";import"./ActivePoints-Bm7v5H0r.js";import"./Dot-MpT8XidL.js";import"./activeStyles-zCSCKdVv.js";import"./useAnimationId-B-7ZAcIp.js";import"./Symbols-DkFMCqQM.js";import"./symbol-DiVMVHG8.js";import"./ErrorBarContext-DbtUG1lq.js";import"./SetGraphicalItem-gL808_3Y.js";import"./ActiveShapeUtils-BJVSDH9z.js";import"./useEffectiveDataKey-RWOyBAqL.js";import"./XAxis-O1fRNMI6.js";import"./CartesianAxis-_1UlOf_k.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-vhqD3-qA.js";import"./Legend-lRO9KLaH.js";import"./getUniqPayload-BLwZu9Pi.js";import"./uniqBy-CXaoZRw4.js";import"./iteratee-CFhSzKlO.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
