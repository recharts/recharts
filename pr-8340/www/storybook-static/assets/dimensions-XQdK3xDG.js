import{u as n,j as e}from"./index-Brg4vzlE.js";import{M as o,C as h}from"./blocks-BniNdHkl.js";import{C as d,W as s}from"./dimensions.stories-DbdJ30VK.js";import"./iframe-BFYJs7_m.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CDrwZtNP.js";import"./index-ClzpYuwm.js";import"./index-CmkCJwKJ.js";import"./ChartSizeDimensions-as0cEfPB.js";import"./zIndexSlice-CmpLA5XD.js";import"./resolveDefaultProps-DDQ-H3t_.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Cz48utl5.js";import"./ComposedChart-B5mTb_t6.js";import"./RechartsWrapper-R6Nsloj4.js";import"./axisSelectors-CJT5Kt-p.js";import"./polarAxisSelectors-mhK5QntG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-s0n6BGcV.js";import"./index-Df-UvbfW.js";import"./renderedTicksSlice-CGWrR1OZ.js";import"./index-ByEVpRNE.js";import"./fillDefinitions-BjEpJ2cR.js";import"./CartesianChart-DAhSPgbw.js";import"./chartDataContext-oWU6GDvP.js";import"./CategoricalChart-BYR3S7U4.js";import"./Page-Cj8EiXz7.js";import"./Line-CwLSqenL.js";import"./getRadiusAndStrokeWidthFromDot-VsZPJFDL.js";import"./Layer-huD2PsLK.js";import"./Curve-BcvmLWNI.js";import"./types-DFkTuOES.js";import"./step-DwbBRlZK.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-C_Xb_LhH.js";import"./Label-BjXA11F8.js";import"./Text-V9kfNSxU.js";import"./ZIndexLayer-CkdCCA1g.js";import"./ActivePoints-DRm8ajfA.js";import"./Dot-BJzMEB-4.js";import"./activeStyles-Db50eKfR.js";import"./useAnimationId-ClqpbCbW.js";import"./Symbols-ASSD5zA5.js";import"./symbol-CvPmmeSJ.js";import"./ErrorBarContext-DS5dH7Ug.js";import"./SetGraphicalItem-BAeOOAN7.js";import"./ActiveShapeUtils-BY3HalOU.js";import"./useEffectiveDataKey-rNzBPVVN.js";import"./XAxis-CCnRfWgP.js";import"./CartesianAxis-C7gYA77s.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-BrEcTmCW.js";import"./Legend-BFowlZ9M.js";import"./getUniqPayload-DUOrqE_I.js";import"./uniqBy-D59cO64u.js";import"./iteratee-g0z7AesN.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
