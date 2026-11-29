import{u as n,j as e}from"./index-Bgr6rR3W.js";import{M as o,C as h}from"./blocks-BuLnYDcJ.js";import{C as d,W as s}from"./dimensions.stories-CTzAzXfR.js";import"./iframe-DVtU0N0E.js";import"./preload-helper-Dp1pzeXC.js";import"./index-D1RFq_Cz.js";import"./index-BpUdN7xy.js";import"./index-SEgGOxdc.js";import"./ChartSizeDimensions-CmAkQTjc.js";import"./zIndexSlice-BK7d0DpW.js";import"./resolveDefaultProps-n2izV-fN.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DLRu6B22.js";import"./ComposedChart-DDHt6zrf.js";import"./RechartsWrapper-DwftD5Dh.js";import"./axisSelectors-mY6oKJUw.js";import"./polarAxisSelectors-C0J0ynjw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-shtQwRm1.js";import"./index-C99k9CkK.js";import"./renderedTicksSlice-x4VcD6RQ.js";import"./index-Cm-iD8rG.js";import"./fillDefinitions-B2u_letr.js";import"./CartesianChart-CTw6XB28.js";import"./chartDataContext--iOCIHT8.js";import"./CategoricalChart-jvisCXas.js";import"./Page-Cj8EiXz7.js";import"./Line-B_BZF9Od.js";import"./getRadiusAndStrokeWidthFromDot-BWBDMcBl.js";import"./Layer-CGG1RLmj.js";import"./Curve-B001YDgo.js";import"./types-BGil_Wxb.js";import"./step-DTegPhCu.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-BUgymvcQ.js";import"./Label-CeiAtsZo.js";import"./Text-CwD9qAIi.js";import"./ZIndexLayer-CB56HWwt.js";import"./ActivePoints-_m87o-Qk.js";import"./Dot-C2qqxyVq.js";import"./activeStyles-DxJh8bvb.js";import"./useAnimationId-KA_PVeZZ.js";import"./Symbols-cB012Emw.js";import"./symbol-BukDrgRs.js";import"./ErrorBarContext-D2en7b6S.js";import"./SetGraphicalItem-CFz_Ld5z.js";import"./ActiveShapeUtils-Wvw6u__J.js";import"./useEffectiveDataKey-Dxumv4aj.js";import"./XAxis-Dq-K3ovz.js";import"./CartesianAxis-COHsW-qB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-C7__K7Cx.js";import"./Legend-CAhheVWD.js";import"./getUniqPayload-8J-MzOez.js";import"./uniqBy-CBFhfsOj.js";import"./iteratee-B6mRCVqg.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
