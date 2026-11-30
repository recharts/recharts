import{u as n,j as e}from"./index-D4A-Ovji.js";import{M as o,C as h}from"./blocks-BZy045lh.js";import{C as d,W as s}from"./dimensions.stories-B_6rwo_-.js";import"./iframe-CRVzBHIe.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BlrGY79x.js";import"./index-Do4luDP2.js";import"./index-Bdu0HKMr.js";import"./ChartSizeDimensions-DxxK-wHc.js";import"./zIndexSlice-DYV5QE0E.js";import"./resolveDefaultProps-Co53MPaT.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BcjMS105.js";import"./ComposedChart-BEYJ9xwK.js";import"./RechartsWrapper-dSfXBTip.js";import"./axisSelectors-CjgwW6n_.js";import"./polarAxisSelectors-b45e8n48.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CkB1qrzk.js";import"./index-CwtZ9VWt.js";import"./renderedTicksSlice-p328axix.js";import"./index-7KCWF8db.js";import"./fillDefinitions-BK060FQf.js";import"./CartesianChart-Ckv4jqoR.js";import"./chartDataContext-BCoYy4AC.js";import"./CategoricalChart-q8FG1kgl.js";import"./Page-Cj8EiXz7.js";import"./Line-BF_q-1c9.js";import"./getRadiusAndStrokeWidthFromDot-BXgjnFOw.js";import"./Layer-rlRP3_wE.js";import"./Curve-DFS1Lp1r.js";import"./types-eRWEAc-i.js";import"./step-C3J_itjJ.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-CzZb3Rgb.js";import"./Label-Mi0dpLkI.js";import"./Text-DE-pSbUC.js";import"./ZIndexLayer-ZKIw38Jh.js";import"./ActivePoints-BJhASpgC.js";import"./Dot-Tu9zuQuN.js";import"./activeStyles-BeiT-ThU.js";import"./useAnimationId-BHht8feP.js";import"./Symbols-HA8-aPzu.js";import"./symbol-DTg4GWSM.js";import"./ErrorBarContext-CFrU88TG.js";import"./SetGraphicalItem-2-IyUkBS.js";import"./ActiveShapeUtils-DUvmWm-n.js";import"./useEffectiveDataKey-DM4THRn0.js";import"./XAxis-Dqj6BWpc.js";import"./CartesianAxis-DYHaeUos.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-D8BAYk9w.js";import"./Legend-CHYpNIMm.js";import"./getUniqPayload-CpnlQU_a.js";import"./uniqBy-DLzmFNob.js";import"./iteratee-Bhd00t-_.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
