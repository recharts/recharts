import{u as n,j as e}from"./index-Dh17Xk1E.js";import{M as o,C as h}from"./blocks-D0f9cB-K.js";import{C as d,W as s}from"./dimensions.stories-Y2M68UuQ.js";import"./iframe-BKzJYq-W.js";import"./preload-helper-Dp1pzeXC.js";import"./index-D7HQxCHJ.js";import"./index-C7W1XrGO.js";import"./index-By8azwus.js";import"./ChartSizeDimensions-ESqEZzif.js";import"./zIndexSlice-Bo2HlutJ.js";import"./resolveDefaultProps-BIMyMRju.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-yiTYEzfK.js";import"./ComposedChart-CRxZ08KA.js";import"./RechartsWrapper-BoOoUR1N.js";import"./axisSelectors-x0CyuCal.js";import"./polarAxisSelectors-7yx9JnvI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DNmHDIPB.js";import"./index-5_1aJCaG.js";import"./renderedTicksSlice-Csxlh0gh.js";import"./index-Dh4j0vFA.js";import"./fillDefinitions-DqvVngQI.js";import"./CartesianChart-DMI0DzFd.js";import"./chartDataContext-N59Z5MLt.js";import"./CategoricalChart-DrhCS5wr.js";import"./Page-Cj8EiXz7.js";import"./Line-DH57QIqM.js";import"./getRadiusAndStrokeWidthFromDot-Cj3SnPsy.js";import"./Layer-BNqmXayE.js";import"./Curve-Bwe5Djvl.js";import"./types-XdbnUFTu.js";import"./step-BvoKZ1li.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-DmU12emx.js";import"./Label-p7DKmrZY.js";import"./Text-CoT8R03C.js";import"./ZIndexLayer-Coegzvj5.js";import"./ActivePoints-BQbBwss1.js";import"./Dot-vEdTa1kF.js";import"./activeStyles-CPucStiH.js";import"./useAnimationId-a5POhm6p.js";import"./Symbols-CMYGifwq.js";import"./symbol-BXQMNO4w.js";import"./ErrorBarContext-jN8iwbKI.js";import"./SetGraphicalItem-m30VPtuY.js";import"./ActiveShapeUtils-GEJkyR7D.js";import"./useEffectiveDataKey-Dt60_L_z.js";import"./XAxis-ClXglpUg.js";import"./CartesianAxis-DAmhCyYu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-CGcK6Uqy.js";import"./Legend-4IwMUSmd.js";import"./getUniqPayload-ClZJbInU.js";import"./uniqBy-DGnWOrvI.js";import"./iteratee-CHfn29vD.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
