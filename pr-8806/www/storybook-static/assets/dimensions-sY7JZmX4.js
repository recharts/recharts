import{u as n,j as e}from"./index-DSw6ml98.js";import{M as o,C as h}from"./blocks-BupzswA3.js";import{C as d,W as s}from"./dimensions.stories-CHegDN0X.js";import"./iframe-B2HJRddD.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CseYzCRu.js";import"./index-D-m82wu1.js";import"./index-BVy85YJh.js";import"./ChartSizeDimensions-BMF5Jc2s.js";import"./zIndexSlice-BaUi1N5-.js";import"./resolveDefaultProps-BS3ZAdix.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C7x_AV8W.js";import"./ComposedChart-CP7XWQ6j.js";import"./RechartsWrapper-CVNXst8d.js";import"./axisSelectors-CYfWtbxo.js";import"./viewport-BR2qIgvI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DFYGoxIb.js";import"./renderedTicksSlice-BF-iAQRM.js";import"./index-BnPLln7N.js";import"./fillDefinitions-BObgRjHo.js";import"./CartesianChart-BsiGU-Nt.js";import"./chartDataContext-BjuNNiYj.js";import"./CategoricalChart-BG80yA2q.js";import"./Page-Cj8EiXz7.js";import"./Line-Cdd627uB.js";import"./once-Cymp7K-m.js";import"./Layer-CuyqkztB.js";import"./Curve-CV3cOgPE.js";import"./types-BBa64_5b.js";import"./step-DnrBZ0Gg.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-B6uDAL3A.js";import"./useAnimationId-BXhMw-h2.js";import"./dataEntryStyles-Bq4YsdUc.js";import"./Label-CWY2AxTa.js";import"./Text-C-LL-jo3.js";import"./ZIndexLayer-CS0glqdE.js";import"./ActivePoints-DZesdbuF.js";import"./Dot-BBjDSE2c.js";import"./Symbols-BQZ7jrZF.js";import"./symbol-C7q6345V.js";import"./activeStyles-CQ6_CYjI.js";import"./ErrorBarContext-Bn7QRHyp.js";import"./SetGraphicalItem-BF6VcePp.js";import"./useIsDotOffScreen-D8ZvS_Uk.js";import"./ActiveShapeUtils-CtXZC9FN.js";import"./useEffectiveDataKey-B7PWYqvQ.js";import"./XAxis-Cf11qEV7.js";import"./CartesianAxis-BTDKKWJR.js";import"./tags-1ets24TJ.js";import"./getTicks-B3Uyjiqj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-DoVP4P03.js";import"./Legend-Cqlz_rr7.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
