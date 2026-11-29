import{u as n,j as e}from"./index-AVrc9i75.js";import{M as o,C as h}from"./blocks-zuH78_E4.js";import{C as d,W as s}from"./dimensions.stories-D4nllXE6.js";import"./iframe-DfSnZvuz.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BMXxWAp8.js";import"./index-CzLjO5NR.js";import"./index-CGWrVlCd.js";import"./ChartSizeDimensions-DrVp8zpX.js";import"./zIndexSlice-DurhdZTT.js";import"./resolveDefaultProps-Dvw24XjR.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BieXJFIZ.js";import"./ComposedChart-BFs9fa_1.js";import"./RechartsWrapper-CJ2HrhZ4.js";import"./axisSelectors-D5wubfzI.js";import"./polarAxisSelectors-C0Yk5CNd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Q01JIjvs.js";import"./index-CcJVkiYx.js";import"./renderedTicksSlice-VvBzwVKH.js";import"./index-B9mWq4io.js";import"./fillDefinitions-X7OEgOmG.js";import"./CartesianChart-DzAxZRQI.js";import"./chartDataContext-C7yJWCEM.js";import"./CategoricalChart-BCsSt40e.js";import"./Page-Cj8EiXz7.js";import"./Line-C-Qrs3iR.js";import"./getRadiusAndStrokeWidthFromDot-_TrPRMVh.js";import"./Layer-B-unh7Kl.js";import"./Curve-BO_C5kan.js";import"./types-Dn5bkPEL.js";import"./step-DVr4hcMm.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Dvfl961h.js";import"./Label-3pb1MKpo.js";import"./Text-BE5iEJF9.js";import"./ZIndexLayer-DtkhB6nX.js";import"./ActivePoints-CKTK2rKr.js";import"./Dot-DurokvX_.js";import"./activeStyles-CyR7j75i.js";import"./useAnimationId-7U84hqlj.js";import"./Symbols-CYYvGMRm.js";import"./symbol-5uIg1SL5.js";import"./ErrorBarContext-BhdHzI23.js";import"./SetGraphicalItem-Bhb7bUO5.js";import"./ActiveShapeUtils-D-aCjSw5.js";import"./useEffectiveDataKey-W_yl2y27.js";import"./XAxis-OD8l1KYP.js";import"./CartesianAxis-CBlfC8_C.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-DLWMwNMW.js";import"./Legend-BXicRdoM.js";import"./getUniqPayload-BBJdxyrj.js";import"./uniqBy-WG6Jcx-m.js";import"./iteratee-CokmgVZA.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
