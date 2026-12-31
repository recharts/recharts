import{u as n,j as e}from"./index-DfOQxo6w.js";import{M as o,C as h}from"./blocks-CkYazTEt.js";import{C as d,W as s}from"./dimensions.stories-Cftg8RW-.js";import"./iframe-BfRGPKLQ.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CFllRAwO.js";import"./index-B9s4mQUi.js";import"./index-DlYgn_1-.js";import"./ChartSizeDimensions-BWbDHNnl.js";import"./zIndexSlice-Bu-NM4GC.js";import"./resolveDefaultProps-C_Lgy1ay.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CEzmXQei.js";import"./ComposedChart-RDb-Hb1F.js";import"./RechartsWrapper-BqMTOqeH.js";import"./axisSelectors-Bsx-xvtO.js";import"./viewport-2fOOKqPt.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DSQj_q8-.js";import"./renderedTicksSlice-CNB3-SbT.js";import"./index-CWVZVKct.js";import"./fillDefinitions-Bmb-EJ1V.js";import"./CartesianChart-CjUVrEYX.js";import"./chartDataContext-CBqoVFju.js";import"./CategoricalChart-DQONQlFO.js";import"./Page-Cj8EiXz7.js";import"./Line-PQSy_jin.js";import"./once-Cymp7K-m.js";import"./Layer-Bz2xmqrs.js";import"./Curve-Cn5AZNM2.js";import"./types-DyXSNauQ.js";import"./step-CNfiRDhP.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-BRqCAX8H.js";import"./useAnimationId-CtIpsBFP.js";import"./dataEntryStyles-DQgJ28as.js";import"./Label-C8AXV86s.js";import"./Text-BHdSde-d.js";import"./ZIndexLayer-CRyqotxg.js";import"./ActivePoints-ETSTJXvS.js";import"./Dot-B0VqCr6n.js";import"./Symbols-7X4rGx3n.js";import"./symbol-Ryv2FHI8.js";import"./activeStyles-BihZL2yT.js";import"./ErrorBarContext-thBd6akJ.js";import"./SetGraphicalItem-kgAWV5vp.js";import"./useIsDotOffScreen-DhF9gnq8.js";import"./ActiveShapeUtils-D08k6JDk.js";import"./useEffectiveDataKey-B4YVjAgl.js";import"./XAxis-TuDhkEOP.js";import"./CartesianAxis-AdejfTf9.js";import"./tags-1ets24TJ.js";import"./getTicks-BwWk7RBL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-C7vXWeFp.js";import"./Legend-DlgxLZmQ.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
