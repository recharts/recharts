import{u as n,j as e}from"./index-Daiho9VM.js";import{M as o,C as h}from"./blocks-DZbbuDZX.js";import{C as d,W as s}from"./dimensions.stories-Ck95IIgN.js";import"./iframe-DuznBmXJ.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DE5G51e7.js";import"./index-CFs1FYJA.js";import"./index-DCq1LPDV.js";import"./ChartSizeDimensions-BGTRlSFO.js";import"./zIndexSlice-B-VWaANw.js";import"./resolveDefaultProps-68bRFYiJ.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DhVK2rcn.js";import"./ComposedChart-RcifMlrl.js";import"./RechartsWrapper-C3GwGo3I.js";import"./axisSelectors-budk_OOT.js";import"./polarAxisSelectors-DsN9xP2F.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bt6_Dju8.js";import"./index-4KvPY20m.js";import"./renderedTicksSlice-DjS0P7KU.js";import"./index-CAhOL3hk.js";import"./fillDefinitions-O6icsZAM.js";import"./CartesianChart-DuHmtPqk.js";import"./chartDataContext-D6VqC7vo.js";import"./CategoricalChart-DdlgMLPk.js";import"./Page-Cj8EiXz7.js";import"./Line-CJuIW4mn.js";import"./getRadiusAndStrokeWidthFromDot-BcjN-XXZ.js";import"./Layer-CzUgFq5Z.js";import"./Curve-C6NOWXmM.js";import"./types-DFQDuy-C.js";import"./step-D_-2enQl.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Cu7w789F.js";import"./useAnimationId-BTUCrktk.js";import"./dataEntryStyles-DuJMscG2.js";import"./Label-ReAE7ceX.js";import"./Text-6KLHsc08.js";import"./ZIndexLayer-C5glvk57.js";import"./ActivePoints-BUqKyT8q.js";import"./Dot-CFW_ly3O.js";import"./activeStyles-Dn_EGORr.js";import"./Symbols-DwBLtkmY.js";import"./symbol-3pC7BsIl.js";import"./ErrorBarContext-u4EHRW61.js";import"./SetGraphicalItem-CB9WC7S7.js";import"./ActiveShapeUtils-DuHfxl2_.js";import"./useEffectiveDataKey-CRNkNcSV.js";import"./XAxis-B4EWql2F.js";import"./CartesianAxis-DPUPk0N8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-CelIgwHj.js";import"./Legend-CmXbp7iI.js";import"./getUniqPayload-Bd8t25fp.js";import"./uniqBy-CjNYg6hB.js";import"./iteratee-DabBRMdD.js";import"./isArguments-DjVbbG0R.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
