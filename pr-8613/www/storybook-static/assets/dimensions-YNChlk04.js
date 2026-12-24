import{u as n,j as e}from"./index-lrEtLOVD.js";import{M as o,C as h}from"./blocks-DjlxZ6nA.js";import{C as d,W as s}from"./dimensions.stories-Cw8GN8rG.js";import"./iframe-WHuGg4QS.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DIgoQJns.js";import"./index-C_-PsupT.js";import"./index-tCeSwZ6b.js";import"./ChartSizeDimensions-BHWA-Wio.js";import"./zIndexSlice-D_tiV5-q.js";import"./resolveDefaultProps-C_XtR5Fr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BlbjF4vA.js";import"./ComposedChart-Bmzj4sDX.js";import"./RechartsWrapper-66mheBVT.js";import"./axisSelectors-DR0ruiCM.js";import"./polarAxisSelectors-CsReARWv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DchZkuYb.js";import"./renderedTicksSlice-B3f4i-om.js";import"./index-Biqn7XbZ.js";import"./fillDefinitions-NNrE-bMk.js";import"./CartesianChart-DQ9Vbg-y.js";import"./chartDataContext-D9Re66ut.js";import"./CategoricalChart-C8vhlpJ5.js";import"./Page-Cj8EiXz7.js";import"./Line-CjmyGR72.js";import"./useIsDotOffScreen-DkzDFgzh.js";import"./dataEntryStyles-Y8LDjCDH.js";import"./Label-5zU7Azc_.js";import"./Text-CSLmthBY.js";import"./ZIndexLayer-aR06lx_A.js";import"./Layer-wrJxqWuL.js";import"./Curve-BXxi5ige.js";import"./types-Dbzjnqxx.js";import"./step-C0eLNTWA.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CLVDFogi.js";import"./ActivePoints-CpqEpX4d.js";import"./Dot-DASRVJFR.js";import"./Symbols-Cu2xwjUW.js";import"./symbol-B8H-kT6z.js";import"./activeStyles-Ch2bUICg.js";import"./ErrorBarContext-Ba8M9mAz.js";import"./SetGraphicalItem-FS42cE3p.js";import"./ActiveShapeUtils-DVaixMwW.js";import"./useEffectiveDataKey-JsGbYMSw.js";import"./XAxis-BP9aWlR5.js";import"./CartesianAxis-DSG24zdT.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-5fPQZa04.js";import"./Legend-ZnUC2Wqg.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
