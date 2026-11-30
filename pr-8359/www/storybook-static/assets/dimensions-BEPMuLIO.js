import{u as n,j as e}from"./index-DrD88uAA.js";import{M as o,C as h}from"./blocks-Bhzp4sQu.js";import{C as d,W as s}from"./dimensions.stories-CSz0oD8J.js";import"./iframe-BEvvgW77.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DO96BVV9.js";import"./index-BJpzC8Ql.js";import"./index-5Yw0zaPq.js";import"./ChartSizeDimensions-rMhWl_O0.js";import"./zIndexSlice-C7DadGjn.js";import"./resolveDefaultProps-GJAS_6lV.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BClGuuwJ.js";import"./ComposedChart-CuvHFAPN.js";import"./RechartsWrapper-DD1Un3lm.js";import"./axisSelectors-y3MwpLwA.js";import"./polarAxisSelectors-COoCAs89.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-vwmZnifg.js";import"./index-CwhWBEZx.js";import"./renderedTicksSlice-YvEDv1OQ.js";import"./index-CIVU0P08.js";import"./fillDefinitions-CUgJClzH.js";import"./CartesianChart-DzTcOtgV.js";import"./chartDataContext-DEyqtYhC.js";import"./CategoricalChart-CPSZi1o4.js";import"./Page-Cj8EiXz7.js";import"./Line-CY2PFNuB.js";import"./getRadiusAndStrokeWidthFromDot-B216TZO3.js";import"./Layer-BMvuTKBf.js";import"./Curve-BX-_E85U.js";import"./types-BJGsOevm.js";import"./step-Cvn-97Az.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BxOgVJxF.js";import"./dataEntryStyles-FOLRUB_1.js";import"./Label-CSayUAcR.js";import"./Text-BD-3gfAx.js";import"./ZIndexLayer-NLzQr2jY.js";import"./ActivePoints-DBwTyqIf.js";import"./Dot-BYoIbX10.js";import"./activeStyles-CmeOjfp6.js";import"./useAnimationId-qKZc1l-V.js";import"./Symbols-0KjMUvbw.js";import"./symbol-Cz9g06jV.js";import"./ErrorBarContext-BcWZYT20.js";import"./SetGraphicalItem-C-OxU9Zn.js";import"./ActiveShapeUtils-B7MT0h-b.js";import"./useEffectiveDataKey-C7L66YM4.js";import"./XAxis-HZzVxfoX.js";import"./CartesianAxis-CZ0nu7PW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-CeTM1DzN.js";import"./Legend-DkvMsJQv.js";import"./getUniqPayload-q3_1OYB5.js";import"./uniqBy-B-pV2tJf.js";import"./iteratee-CQc4Whex.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
