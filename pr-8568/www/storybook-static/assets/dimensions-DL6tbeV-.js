import{u as n,j as e}from"./index-9dMqy0f1.js";import{M as o,C as h}from"./blocks-Df4gHYVf.js";import{C as d,W as s}from"./dimensions.stories-9cbVw3A6.js";import"./iframe-DEas6fpS.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BLOJjINQ.js";import"./index-CRUbp58Y.js";import"./index-8YEN9l83.js";import"./ChartSizeDimensions-Bjpg74E0.js";import"./zIndexSlice-MWESn9F9.js";import"./resolveDefaultProps-F8NpnDfT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CLvJL74a.js";import"./ComposedChart-DIa4SVq8.js";import"./RechartsWrapper-JMLvsWU7.js";import"./axisSelectors-NbZ0EkNE.js";import"./polarAxisSelectors-BgFespJI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C6GwJ24H.js";import"./renderedTicksSlice-DEEW7Ay9.js";import"./index-BcSQZI0w.js";import"./fillDefinitions-DtE_sLjz.js";import"./CartesianChart-Bj8A3B_5.js";import"./chartDataContext-DXdFnmu9.js";import"./CategoricalChart-DOA4oiwv.js";import"./Page-Cj8EiXz7.js";import"./Line-BRCYlnSd.js";import"./getRadiusAndStrokeWidthFromDot-C6zsxAyz.js";import"./Layer-CSqO-U2P.js";import"./Curve-DDMZ7kik.js";import"./types-BYe0rVIi.js";import"./step-3CULmV0h.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BAJiujkJ.js";import"./dataEntryStyles-E0swztJE.js";import"./Label-CH3KyuvF.js";import"./Text-BeNLb5cx.js";import"./ZIndexLayer-ndpfW6su.js";import"./ActivePoints-DHif6F6Q.js";import"./Dot-0GNSiwda.js";import"./activeStyles-yW4FInR4.js";import"./Symbols-Gur_Howp.js";import"./symbol-C5vU9y1j.js";import"./ErrorBarContext-OQb7SVK3.js";import"./SetGraphicalItem-BLCQsxdG.js";import"./ActiveShapeUtils-BA4f5oTZ.js";import"./useEffectiveDataKey-9KXZzITw.js";import"./XAxis-xQGCAZMi.js";import"./CartesianAxis-BiopOSfW.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CpP_0VCQ.js";import"./Legend-Bo4-XDWR.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
