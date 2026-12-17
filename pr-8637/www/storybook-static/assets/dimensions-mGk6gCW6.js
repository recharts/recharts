import{u as n,j as e}from"./index-DbcxVguV.js";import{M as o,C as h}from"./blocks-C9Pwyicu.js";import{C as d,W as s}from"./dimensions.stories-DFVMndgI.js";import"./iframe-DKfWmdvi.js";import"./preload-helper-Dp1pzeXC.js";import"./index-ZcXpjde9.js";import"./index-I412K3th.js";import"./index-C63ad0el.js";import"./ChartSizeDimensions-BvIXyj0w.js";import"./zIndexSlice-CUnOPIRJ.js";import"./resolveDefaultProps-CFn7k3XP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C5UdRQZV.js";import"./ComposedChart-DUa7ZDmI.js";import"./RechartsWrapper-oqs0oavw.js";import"./axisSelectors-C4CzJMJd.js";import"./polarAxisSelectors-Da2PlsFL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CE7KIYsb.js";import"./renderedTicksSlice-mH_Zw1GV.js";import"./index-rCATuMua.js";import"./fillDefinitions-CsyY_oWS.js";import"./CartesianChart-J913Km0a.js";import"./chartDataContext-BhQBiokU.js";import"./CategoricalChart-tBHSxtRi.js";import"./Page-Cj8EiXz7.js";import"./Line-CI4dgESP.js";import"./getMaxDotSize-CR1lofSn.js";import"./dataEntryStyles-CR5HIZll.js";import"./Label-D1XJ3xSM.js";import"./Text-BwZhCItz.js";import"./ZIndexLayer-MTGwGPCS.js";import"./Layer-C6bs_452.js";import"./Curve-DqzSm646.js";import"./types-Cgzs9cHB.js";import"./step-CQp5LIta.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B6Q34_4G.js";import"./ActivePoints-B86yFLkm.js";import"./Dot-BS0eHM4I.js";import"./Symbols-C1S2L5Mr.js";import"./symbol-tV7NdfiL.js";import"./activeStyles-DW24g7M-.js";import"./ErrorBarContext-1Qh_3AfZ.js";import"./SetGraphicalItem-BQ-reODA.js";import"./ActiveShapeUtils-BU1RAlvM.js";import"./useEffectiveDataKey-CCQv9qAq.js";import"./XAxis-BvkJAfc3.js";import"./CartesianAxis-DtKFrelA.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CjiGBGGD.js";import"./Legend-BLXMrb4p.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
