import{u as n,j as e}from"./index-Cl9zx0C6.js";import{M as o,C as h}from"./blocks-6tVFHHQl.js";import{C as d,W as s}from"./dimensions.stories-C1XWGaSL.js";import"./iframe-bB0cDTBL.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CHO8p4-G.js";import"./index-CWtCAmdX.js";import"./index-D8txxe3A.js";import"./ChartSizeDimensions-oN_pOolk.js";import"./zIndexSlice-DqbCFDXz.js";import"./resolveDefaultProps-DoG-0kKT.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DhncJqI1.js";import"./ComposedChart-ChizXbWF.js";import"./RechartsWrapper-DKF0IyS0.js";import"./axisSelectors-DAJSnSeY.js";import"./polarAxisSelectors-C2Grm3A1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DuzC7WEz.js";import"./index-B2eoqpMC.js";import"./renderedTicksSlice-BECU31Wn.js";import"./index-BPvqFQtx.js";import"./fillDefinitions-DmEKbtFd.js";import"./CartesianChart-EQ03atCx.js";import"./chartDataContext-v2ZKgwDn.js";import"./CategoricalChart-BPcSteSz.js";import"./Page-Cj8EiXz7.js";import"./Line-DECmdK1-.js";import"./getRadiusAndStrokeWidthFromDot-CZ0mE4Rp.js";import"./Layer-DcmsiV0T.js";import"./Curve-BbwucfUY.js";import"./types-2sSXk3IX.js";import"./step-C2YdJwIy.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-B5TcromY.js";import"./Label-CxyjnMJs.js";import"./Text-VDNWFpGD.js";import"./ZIndexLayer-vJw3oKKK.js";import"./ActivePoints-C2sG0br_.js";import"./Dot-C22xynF5.js";import"./activeStyles-DTgxlq63.js";import"./useAnimationId-ByOqcYdd.js";import"./Symbols-Bmuy6sQw.js";import"./symbol-DJVxO0G5.js";import"./ErrorBarContext-hRXcl-UW.js";import"./SetGraphicalItem-D8saqWML.js";import"./ActiveShapeUtils-BlQiRRa5.js";import"./useEffectiveDataKey-B4n_7t5x.js";import"./XAxis-Dl1ifIq_.js";import"./CartesianAxis-VLF3XgcJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-CsyQIgoD.js";import"./Legend-o-l1r3zD.js";import"./getUniqPayload-DhpLyKeb.js";import"./uniqBy-T_eM-QO9.js";import"./iteratee-VEStcReI.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
