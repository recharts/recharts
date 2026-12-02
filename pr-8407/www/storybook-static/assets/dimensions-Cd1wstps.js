import{u as n,j as e}from"./index-DlSd31Ql.js";import{M as o,C as h}from"./blocks-RB7AkeMc.js";import{C as d,W as s}from"./dimensions.stories-DHIYQQXz.js";import"./iframe-r--bDPJ2.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Bp5Qp2ML.js";import"./index-DtsV3PRW.js";import"./index-Bu5Lw8A9.js";import"./ChartSizeDimensions-BWmdNWHf.js";import"./zIndexSlice-B3ObGt2H.js";import"./resolveDefaultProps-BxcP_ky4.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CGCMMJxh.js";import"./ComposedChart-Cw81qeWK.js";import"./RechartsWrapper-CRJ2A0Sp.js";import"./axisSelectors-YQqJNKaN.js";import"./polarAxisSelectors-CMlwLlPo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Piu_jCyK.js";import"./index-BWu0RBmb.js";import"./renderedTicksSlice-DIWC58ia.js";import"./index-BZulcp9X.js";import"./fillDefinitions-5yyCAOjU.js";import"./CartesianChart-BBVeq3T6.js";import"./chartDataContext-b821UKde.js";import"./CategoricalChart-DhuCZcJ7.js";import"./Page-Cj8EiXz7.js";import"./Line-CuwZ_2fE.js";import"./getRadiusAndStrokeWidthFromDot-B8siwge8.js";import"./Layer-DfuWr1iD.js";import"./Curve-D4Rf30fJ.js";import"./types-IWjbOrOV.js";import"./step-DtpMbXeB.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DZl4BTPF.js";import"./dataEntryStyles-3ko2a2x7.js";import"./Label-Ar-4jN84.js";import"./Text-B2uogxMW.js";import"./ZIndexLayer-BwPsiDqz.js";import"./ActivePoints-O32Qcm1_.js";import"./Dot-C9p2lR3z.js";import"./activeStyles-sXci804n.js";import"./useAnimationId-DjxDXZV3.js";import"./Symbols-DCUMNzSW.js";import"./symbol-BCNj-S4D.js";import"./ErrorBarContext-C7aYmSOV.js";import"./SetGraphicalItem-C-dzTAS1.js";import"./ActiveShapeUtils-CmzttNgz.js";import"./useEffectiveDataKey-BuGj1WyN.js";import"./XAxis-BfJIFYQR.js";import"./CartesianAxis-Whd8aKHC.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-CpB0Hw3T.js";import"./Legend-Dz6WYuQM.js";import"./getUniqPayload-D5D8U6Nh.js";import"./uniqBy-BlX3gXP0.js";import"./iteratee-nmyMk7al.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
