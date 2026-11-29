import{u as n,j as e}from"./index-DDEpRUKL.js";import{M as o,C as h}from"./blocks-DlwtrZp8.js";import{C as d,W as s}from"./dimensions.stories-RLjbNTec.js";import"./iframe-BKNwyRz1.js";import"./preload-helper-Dp1pzeXC.js";import"./index-D55xDFRp.js";import"./index-CTS12npi.js";import"./index-nC1g_A_K.js";import"./ChartSizeDimensions-C7jHvU_j.js";import"./zIndexSlice-DBCEuj4g.js";import"./resolveDefaultProps-BqXEabyw.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BjF9AVep.js";import"./ComposedChart-GvOhY8Xn.js";import"./RechartsWrapper-CYXZ2H5A.js";import"./axisSelectors-p6opHVsf.js";import"./polarAxisSelectors-C2gMbriF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-7jLS-yAQ.js";import"./index-Bwn5-ZKK.js";import"./renderedTicksSlice-DFXPQfOi.js";import"./index-NhLAgtPO.js";import"./fillDefinitions-BqF_cGSG.js";import"./CartesianChart-Dd4SZbBn.js";import"./chartDataContext-hGfXx8ib.js";import"./CategoricalChart-DM_u-VM6.js";import"./Page-Cj8EiXz7.js";import"./Line-BzXPrwkp.js";import"./getRadiusAndStrokeWidthFromDot-ZQyRHtzo.js";import"./Layer-S0rO_c0F.js";import"./Curve-Bq8sKjt8.js";import"./types-BBIyyuW7.js";import"./step-BRyEjh7S.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-B96qHywY.js";import"./Label-C5AhTAAW.js";import"./Text-BXkIwJg5.js";import"./ZIndexLayer-CX6LPgwO.js";import"./ActivePoints-Bm0t3xLm.js";import"./Dot-DnA2uoor.js";import"./activeStyles-IvZPkK2U.js";import"./useAnimationId-BKnbz0bc.js";import"./Symbols-Dh3uD-g1.js";import"./symbol-DHsdVpe-.js";import"./ErrorBarContext-D4GAo7aT.js";import"./SetGraphicalItem-DJ0CX63a.js";import"./ActiveShapeUtils-Df3neebv.js";import"./useEffectiveDataKey-C52Ip2_p.js";import"./XAxis-BskcsgPv.js";import"./CartesianAxis-ADf9ujB2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-D5bwNxR9.js";import"./Legend-Ccph5acp.js";import"./getUniqPayload-B6IEktG1.js";import"./uniqBy-BuWqSx17.js";import"./iteratee-CJd6089Q.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
