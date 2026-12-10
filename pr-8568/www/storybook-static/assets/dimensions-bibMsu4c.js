import{u as n,j as e}from"./index-BdUTzknD.js";import{M as o,C as h}from"./blocks-CO5frozn.js";import{C as d,W as s}from"./dimensions.stories-Do5tnuvi.js";import"./iframe-Cd3IroW9.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BOCrBFrL.js";import"./index-BW7oQl1N.js";import"./index-DZxnSg28.js";import"./ChartSizeDimensions-VUvR3zS7.js";import"./zIndexSlice-OZxzAI_J.js";import"./resolveDefaultProps-CcL6yZxX.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-lNLGqcr8.js";import"./ComposedChart-fylfHklR.js";import"./RechartsWrapper-DaX_7MM9.js";import"./axisSelectors-u_sVkHV_.js";import"./polarAxisSelectors-g-1zm_33.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dt8EMGkE.js";import"./renderedTicksSlice-6F3og6JS.js";import"./index-ClVqSlcH.js";import"./fillDefinitions-BDm50gdl.js";import"./CartesianChart-_rWp_ydX.js";import"./chartDataContext-DK--kmsR.js";import"./CategoricalChart-B0rBY0ia.js";import"./Page-Cj8EiXz7.js";import"./Line-CkEcbMTV.js";import"./getRadiusAndStrokeWidthFromDot-DaJ6kJd8.js";import"./Layer-DamsfFTk.js";import"./Curve-BQLeCiFH.js";import"./types-C8Y1cOWE.js";import"./step-Bs9WPUpt.js";import"./path-BBMZd4YL.js";import"./useAnimationId-7Vq5ZJlr.js";import"./dataEntryStyles-CRFM24Zt.js";import"./Label-Cug3oAzD.js";import"./Text-CkAAoveM.js";import"./ZIndexLayer-Cr808BZS.js";import"./ActivePoints-GT-v0H2V.js";import"./Dot-CzR2eqHT.js";import"./activeStyles-BFEJh4cd.js";import"./Symbols-yKhT1X01.js";import"./symbol-Ae2PjjvW.js";import"./ErrorBarContext-BLltJtYD.js";import"./SetGraphicalItem-fm-Wa8PA.js";import"./ActiveShapeUtils-C1FUChjw.js";import"./useEffectiveDataKey-CQFZ5wVa.js";import"./XAxis-DHbE7yYL.js";import"./CartesianAxis--kyVUkLs.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-DtR5Nbwm.js";import"./Legend-CWbqqTjJ.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
