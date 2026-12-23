import{u as n,j as e}from"./index-DMgOD_NB.js";import{M as o,C as h}from"./blocks-Ckq-kG14.js";import{C as d,W as s}from"./dimensions.stories-DUPCB0Ns.js";import"./iframe-B_nll4Oq.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DqYjmyuI.js";import"./index-C9Hlw0l2.js";import"./index-DRsBtIKv.js";import"./ChartSizeDimensions-D6fR_KBt.js";import"./zIndexSlice-D8szlU2Q.js";import"./resolveDefaultProps-Dj40K6lZ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-juQZlVn5.js";import"./ComposedChart-qqdHvkE_.js";import"./RechartsWrapper-GfX8J1HA.js";import"./axisSelectors-BMr9kRGu.js";import"./polarAxisSelectors-CdjT7y4u.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DEmHmeIX.js";import"./renderedTicksSlice-Cbt5JpjU.js";import"./index-Cj262hKb.js";import"./fillDefinitions-CQ68mGvj.js";import"./CartesianChart-BOfU25Ri.js";import"./chartDataContext-I6j3dPxk.js";import"./CategoricalChart-3TV28ua7.js";import"./Page-Cj8EiXz7.js";import"./Line-QRw0V7xY.js";import"./useIsDotOffScreen-BXk49ZRB.js";import"./dataEntryStyles-QQJKEWRD.js";import"./Label-Dq1ARsxx.js";import"./Text-Dq7UNNQE.js";import"./ZIndexLayer-B5MDS8QK.js";import"./Layer-D8ksJXKW.js";import"./Curve-Dw3-yyaB.js";import"./types-CYRkbHnY.js";import"./step-CzOuqI6B.js";import"./path-BBMZd4YL.js";import"./useAnimationId-C3bOMqlO.js";import"./ActivePoints-BBl-20_x.js";import"./Dot-D_1YJqZz.js";import"./Symbols-D4eA6DeH.js";import"./symbol-X4yqBvyP.js";import"./activeStyles-CwTEgsdT.js";import"./ErrorBarContext-wwbCVxLW.js";import"./SetGraphicalItem-C8H8PW8R.js";import"./ActiveShapeUtils-QlhTl40R.js";import"./useEffectiveDataKey-DOR49qlY.js";import"./XAxis-BQs1kM8N.js";import"./CartesianAxis-CTD1HNya.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-6CRZKymF.js";import"./Legend-DP4vTskV.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
`]})]})}function ae(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{ae as default};
