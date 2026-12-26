import{u as n,j as e}from"./index-CLS2HBnd.js";import{M as o,C as h}from"./blocks-CRhMrjen.js";import{C as d,W as s}from"./dimensions.stories-ilnskoI0.js";import"./iframe-B_T8oiap.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Ds1L3icu.js";import"./index-DSyMctSv.js";import"./index-BZqANZam.js";import"./ChartSizeDimensions-C01MEuxT.js";import"./zIndexSlice-Cy51zyhH.js";import"./resolveDefaultProps-5JyEowAG.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BTn8A5Ow.js";import"./ComposedChart-DFQasZck.js";import"./RechartsWrapper-DqM8jpqb.js";import"./axisSelectors-DtdxGdo6.js";import"./polarAxisSelectors-BNFU40U4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BQ2I9uWl.js";import"./renderedTicksSlice-4WQ_SjJJ.js";import"./index-DpEyy-uS.js";import"./fillDefinitions-9HCqSvbr.js";import"./CartesianChart-DKJsM8RO.js";import"./chartDataContext-irrMg7K6.js";import"./CategoricalChart-CjYPGDut.js";import"./Page-Cj8EiXz7.js";import"./Line-DLeinRib.js";import"./once-Cymp7K-m.js";import"./Layer-Beb9BqRQ.js";import"./Curve-B5s91Vh3.js";import"./types-DRV8myEZ.js";import"./step-BmiPDFOy.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B6XmN604.js";import"./dataEntryStyles-DTUFyOWQ.js";import"./Label-Dy4mTb6g.js";import"./Text-DpWcIPGL.js";import"./ZIndexLayer-DtTSTPym.js";import"./ActivePoints-Bz1b0uV4.js";import"./Dot-fKixnhvk.js";import"./Symbols-Ga-fGo6S.js";import"./symbol-DjzGOr6K.js";import"./activeStyles-Da8bm1yp.js";import"./ErrorBarContext-BkvMHWYA.js";import"./SetGraphicalItem-DjjVh0Lw.js";import"./useIsDotOffScreen-j97FCFZB.js";import"./ActiveShapeUtils-DrF1q3pd.js";import"./useEffectiveDataKey-BcGwRxK3.js";import"./XAxis-CI0scMAn.js";import"./CartesianAxis-C0mhQSHX.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-BF7lj1V_.js";import"./Legend-mVtbqBqC.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
`]})]})}function pe(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{pe as default};
