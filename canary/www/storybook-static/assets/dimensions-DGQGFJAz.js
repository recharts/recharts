import{u as n,j as e}from"./index-CUpBYZwn.js";import{M as o,C as h}from"./blocks-DHZYD3sf.js";import{C as d,W as s}from"./dimensions.stories-C4YeZ5Xg.js";import"./iframe-BOQ4TPPn.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Bzyb_NHg.js";import"./index-BrEPFNzL.js";import"./index-BAyqBD0R.js";import"./ChartSizeDimensions-B5m3ldw-.js";import"./zIndexSlice-BTa5LeHk.js";import"./resolveDefaultProps-DUBwQStk.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BjkwW_iT.js";import"./ComposedChart-DL54wuyB.js";import"./RechartsWrapper-D-zyLTwy.js";import"./axisSelectors-nnGwhWra.js";import"./polarAxisSelectors-6r38Ws7A.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-WBXXbIn7.js";import"./index-DEeDddOa.js";import"./renderedTicksSlice-Bz85f47y.js";import"./index-Cc2LeP19.js";import"./fillDefinitions-0CZ5pJHy.js";import"./CartesianChart-B_jRyQVD.js";import"./chartDataContext-DJEvXhDS.js";import"./CategoricalChart-BnjRqHud.js";import"./Page-Cj8EiXz7.js";import"./Line-Dx7rbyon.js";import"./getRadiusAndStrokeWidthFromDot-4nd-Z2td.js";import"./Layer-JDHvRsHA.js";import"./Curve-CYPirR0z.js";import"./types-BLm7htka.js";import"./step-yhVUcxTD.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DVEVFpEb.js";import"./dataEntryStyles-Bq0CGuel.js";import"./Label-Ck8stOM6.js";import"./Text-G7hz2re4.js";import"./ZIndexLayer-srvUwcH0.js";import"./ActivePoints-k3Jt7pc6.js";import"./Dot-BJc3hKeT.js";import"./activeStyles-iQSuByAb.js";import"./useAnimationId-CoUkvj67.js";import"./Symbols-D97IrPCq.js";import"./symbol-IQWT26E8.js";import"./ErrorBarContext-BKBLU3lK.js";import"./SetGraphicalItem-BZDS-5ZE.js";import"./ActiveShapeUtils-BxPwYRdg.js";import"./useEffectiveDataKey-1POVgpGG.js";import"./XAxis-CGSzTTtO.js";import"./CartesianAxis-BHotDXJL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-DFNOkMwb.js";import"./Legend-Bz5Rae_w.js";import"./getUniqPayload-BASfHyHM.js";import"./uniqBy-B1WFxggm.js";import"./iteratee-BuGllaNP.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
