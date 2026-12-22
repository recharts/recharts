import{u as n,j as e}from"./index-CVUpmpOQ.js";import{M as o,C as h}from"./blocks-33qRuyFs.js";import{C as d,W as s}from"./dimensions.stories-DRN1_Gw0.js";import"./iframe-CK6J3DkB.js";import"./preload-helper-Dp1pzeXC.js";import"./index-C2Hxn2WF.js";import"./index-DFIOV45B.js";import"./index-Coc82TAL.js";import"./ChartSizeDimensions-xJI7OVGO.js";import"./zIndexSlice-CDU2g-J8.js";import"./resolveDefaultProps-Bvi7PCRd.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-r6Bt4QIf.js";import"./ComposedChart-CFkq0t6m.js";import"./RechartsWrapper-8mHwza0p.js";import"./axisSelectors-NPoY8o7t.js";import"./polarAxisSelectors-Dyb3PDap.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D6oCB_qg.js";import"./renderedTicksSlice-D34KxqIF.js";import"./index-B2e2fhts.js";import"./fillDefinitions-nOnxqWQt.js";import"./CartesianChart-xeQb9qNC.js";import"./chartDataContext-YbukMX8X.js";import"./CategoricalChart-K7Dl-cVC.js";import"./Page-Cj8EiXz7.js";import"./Line-BjIR0UOT.js";import"./getMaxDotSize-D4L4hzEw.js";import"./dataEntryStyles-SS_MKm9G.js";import"./Label-CEQH-NTy.js";import"./Text-D9xnruMQ.js";import"./ZIndexLayer-NTSiUcO9.js";import"./Layer--cx2b8LL.js";import"./Curve-BqtPLZcQ.js";import"./types-T1FRzLLj.js";import"./step-DmmuLl7n.js";import"./path-BBMZd4YL.js";import"./useAnimationId-k-btf-5V.js";import"./ActivePoints-GYfdK5mO.js";import"./Dot-BBheJR0U.js";import"./Symbols-Edskb8L2.js";import"./symbol-DsHcTQ77.js";import"./activeStyles-D5flR2ro.js";import"./ErrorBarContext-DlLQUbhU.js";import"./SetGraphicalItem-B9_5dUVx.js";import"./ActiveShapeUtils-Dg70uLyi.js";import"./useEffectiveDataKey-B39MIBbM.js";import"./XAxis-Dq_2p1Sm.js";import"./CartesianAxis--W5N3-WJ.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CL_ooGzj.js";import"./Legend-CETrytKR.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
