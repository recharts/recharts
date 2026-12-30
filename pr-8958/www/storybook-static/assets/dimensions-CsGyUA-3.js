import{u as n,j as e}from"./index-D63090cm.js";import{M as o,C as h}from"./blocks-CPEWXa_f.js";import{C as d,W as s}from"./dimensions.stories-C26QtULE.js";import"./iframe-auXR4YzP.js";import"./preload-helper-Dp1pzeXC.js";import"./index-VPSClfb1.js";import"./index-CFmQqpNa.js";import"./index-CeEPVDC9.js";import"./ChartSizeDimensions-Czcwp5_T.js";import"./zIndexSlice-CHAetBia.js";import"./resolveDefaultProps-6COrQjaM.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-v3gkT-v4.js";import"./ComposedChart-CGPKOiBV.js";import"./RechartsWrapper-D39kkzLW.js";import"./axisSelectors-CcYUX65p.js";import"./viewport-M-h5nENo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-W6F4OKnk.js";import"./renderedTicksSlice-BmRLP5w0.js";import"./index-CK0Ht6o1.js";import"./fillDefinitions-DAMZGpSb.js";import"./CartesianChart-CdF_ywGg.js";import"./chartDataContext-DylaOL_l.js";import"./CategoricalChart-C2-e91Ap.js";import"./Page-Cj8EiXz7.js";import"./Line-tGD0g3DE.js";import"./once-Cymp7K-m.js";import"./Layer-D7bWOPhD.js";import"./Curve-D4mRL6zg.js";import"./types-QICOF_m5.js";import"./step-BQWbkbYf.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-I5vOce1y.js";import"./useAnimationId-BNGtkx4Y.js";import"./dataEntryStyles-qHQFC4qn.js";import"./Label-NAkkogpG.js";import"./Text-D8RkAfdg.js";import"./ZIndexLayer-OUQx5bkT.js";import"./ActivePoints-L9CL9P41.js";import"./Dot-DKScA_NM.js";import"./Symbols-BHgDqPeY.js";import"./symbol-Cm3VUJbW.js";import"./activeStyles-DXHG9YjK.js";import"./ErrorBarContext-DRl_SsMP.js";import"./SetGraphicalItem-DTBpBcEU.js";import"./useIsDotOffScreen-Bw_9X6N7.js";import"./ActiveShapeUtils-ZRfVLTjB.js";import"./useEffectiveDataKey-BRLSm5u_.js";import"./XAxis-C0HqGmYN.js";import"./CartesianAxis-CWwETadd.js";import"./tags-1ets24TJ.js";import"./getTicks-92KtG4Hg.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-2ZRuqLrn.js";import"./Legend-BtFjTq2B.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
