import{u as n,j as e}from"./index-BxmX4BnW.js";import{M as o,C as h}from"./blocks-TPMwj7W4.js";import{C as d,W as s}from"./dimensions.stories-DF2RUNHv.js";import"./iframe-DCEFe9RD.js";import"./preload-helper-Dp1pzeXC.js";import"./index-C1wvelz1.js";import"./index-aLo4InKV.js";import"./index-CoBLRkhD.js";import"./ChartSizeDimensions-DxSL8e3l.js";import"./zIndexSlice-BTJnuKlh.js";import"./resolveDefaultProps-BCJCHL4U.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-C2CGH8IU.js";import"./ComposedChart-CKh0S26y.js";import"./RechartsWrapper-Bx6m789_.js";import"./axisSelectors-ASFTPRoA.js";import"./polarAxisSelectors-B1VmFZi2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C46jlwvg.js";import"./index-Mq8agWn6.js";import"./renderedTicksSlice-D91fE4R5.js";import"./index-CqeH6OiF.js";import"./fillDefinitions-DLGVR6nu.js";import"./CartesianChart-D9GKGATX.js";import"./chartDataContext-DAWe3a3F.js";import"./CategoricalChart-JPwozMpJ.js";import"./Page-Cj8EiXz7.js";import"./Line-Ddx2qC7x.js";import"./getRadiusAndStrokeWidthFromDot-Ca6Od5P0.js";import"./Layer-B8xs5iP8.js";import"./Curve-DqruI23d.js";import"./types-B_wT6B8A.js";import"./step--DuUXDhh.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-lOL7NVkJ.js";import"./Label-2yaQ3wf-.js";import"./Text-JRGh9dBB.js";import"./ZIndexLayer-h_LpJE1w.js";import"./ActivePoints-Dgmg1MDI.js";import"./Dot-BOjD-lCu.js";import"./activeStyles-DBmZ4PcW.js";import"./useAnimationId-CIU2VcQU.js";import"./Symbols-oKkoNcZl.js";import"./symbol-lgpNUWhc.js";import"./ErrorBarContext-CZ9dHGO8.js";import"./SetGraphicalItem-9--k9baN.js";import"./ActiveShapeUtils-DZCKH5FD.js";import"./useEffectiveDataKey-B-c66m59.js";import"./XAxis-Dh01aYO6.js";import"./CartesianAxis-r3vUqIgQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-i6QZatNN.js";import"./Legend-BNU0RAvZ.js";import"./getUniqPayload-BFoXKcmg.js";import"./uniqBy-DI99KRwV.js";import"./iteratee-Bh9sbruO.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
