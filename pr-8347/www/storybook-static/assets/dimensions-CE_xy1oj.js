import{u as n,j as e}from"./index-XraKqbcA.js";import{M as o,C as h}from"./blocks-BHmrsTs-.js";import{C as d,W as s}from"./dimensions.stories-DKXqLITf.js";import"./iframe-CFL1Fk_k.js";import"./preload-helper-Dp1pzeXC.js";import"./index-umABQ3jW.js";import"./index-DYNevy27.js";import"./index-D5ZgDqdF.js";import"./ChartSizeDimensions-OMsM2AMB.js";import"./zIndexSlice-CKDljKzV.js";import"./resolveDefaultProps-pJMTNBpQ.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-D7zLpPx8.js";import"./ComposedChart-DH7LKnrH.js";import"./RechartsWrapper-hBUULpd3.js";import"./axisSelectors-EXuw7N60.js";import"./polarAxisSelectors-D8wCBJqu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-G5N0c8Eh.js";import"./index-DsV4D07u.js";import"./renderedTicksSlice-DRmGFd_F.js";import"./index-CkQf8W9S.js";import"./fillDefinitions-CTBzd_r0.js";import"./CartesianChart-BuNe7cZ9.js";import"./chartDataContext-DgwAglyD.js";import"./CategoricalChart-Dbzz1PT7.js";import"./Page-Cj8EiXz7.js";import"./Line-SEu_K-Df.js";import"./getRadiusAndStrokeWidthFromDot--YIywLIo.js";import"./Layer-B8X62ydZ.js";import"./Curve-Dzvz9fcR.js";import"./types-Dm5MiaO6.js";import"./step-bdsSRhdc.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Dx0Jw4_O.js";import"./Label-BrSQqCox.js";import"./Text-tFf-f9ZE.js";import"./ZIndexLayer-BGFxr7P5.js";import"./ActivePoints-RgQRp8pv.js";import"./Dot-DHBJ3ppt.js";import"./activeStyles-BFjvthGj.js";import"./useAnimationId-C0oYzXNE.js";import"./Symbols-D-dFz4bt.js";import"./symbol-Dl68kvaC.js";import"./ErrorBarContext-D28u5R7_.js";import"./SetGraphicalItem-DeWBjRiH.js";import"./ActiveShapeUtils-FNrt3Wim.js";import"./useEffectiveDataKey-CGEhBy_z.js";import"./XAxis-C1xkCw7X.js";import"./CartesianAxis-Brq-Yqlg.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-Uz8-gB7r.js";import"./Legend-DV2kZwNd.js";import"./getUniqPayload-Dw8EAe8f.js";import"./uniqBy-CiL90nVr.js";import"./iteratee-g6FGlWKN.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
