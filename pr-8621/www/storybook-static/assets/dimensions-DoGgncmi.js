import{u as n,j as e}from"./index-CkDEQbr6.js";import{M as o,C as h}from"./blocks-BiJqOlZB.js";import{C as d,W as s}from"./dimensions.stories-DNSH_MnY.js";import"./iframe-waYstEXg.js";import"./preload-helper-Dp1pzeXC.js";import"./index-B4b51wDW.js";import"./index-Be8TkfKk.js";import"./index-CITzaAdH.js";import"./ChartSizeDimensions-ByJHKIVL.js";import"./zIndexSlice-Cg7RkfjY.js";import"./resolveDefaultProps-DGtBEcc2.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BQbhknH3.js";import"./ComposedChart-CXvyFLtc.js";import"./RechartsWrapper-B1cRRYq5.js";import"./axisSelectors-EtV1gDv4.js";import"./polarAxisSelectors-dFKw_FJs.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DSYReN4Z.js";import"./renderedTicksSlice-DBLOL_G6.js";import"./index-D48AMY0a.js";import"./fillDefinitions-z8Qkkta7.js";import"./CartesianChart-Do2D8CEs.js";import"./chartDataContext-BG2tlQEF.js";import"./CategoricalChart-Bu5QJiZ2.js";import"./Page-Cj8EiXz7.js";import"./Line-DYBMxjQF.js";import"./getRadiusAndStrokeWidthFromDot-C6uwgQyS.js";import"./Layer-kSCIXuZ-.js";import"./Curve-BwrDRDHF.js";import"./types-Cx17Dba3.js";import"./step-BK_psWeP.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DeOBBF48.js";import"./dataEntryStyles-CHyEIxDG.js";import"./Label-hZTMP7Mq.js";import"./Text-CAO28t_v.js";import"./ZIndexLayer-fcorl5lK.js";import"./ActivePoints-Bacagvu1.js";import"./Dot-ERLpMv1_.js";import"./activeStyles-BYEnSOKt.js";import"./Symbols-darAED-G.js";import"./symbol-XwuXsJx8.js";import"./ErrorBarContext-BZiLkHlI.js";import"./SetGraphicalItem-CaKiSH4X.js";import"./ActiveShapeUtils-CO0Xit8Z.js";import"./useEffectiveDataKey-BIU0XAep.js";import"./XAxis-C6EQQslI.js";import"./CartesianAxis-Cv4OadU-.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-D8rOr60v.js";import"./Legend-DS3iyiei.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
