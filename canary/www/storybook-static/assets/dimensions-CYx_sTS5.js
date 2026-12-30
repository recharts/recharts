import{u as n,j as e}from"./index-Cs8Peu0L.js";import{M as o,C as h}from"./blocks-DS--PO1y.js";import{C as d,W as s}from"./dimensions.stories-BtAL8qvI.js";import"./iframe-Cw3eybZn.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CcCCrg1D.js";import"./index-CaPxOSck.js";import"./index-Dq9WxAOQ.js";import"./ChartSizeDimensions-Ct2gg0I0.js";import"./zIndexSlice-BqufBBMC.js";import"./resolveDefaultProps-eD9d_170.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-x5Uhypwh.js";import"./ComposedChart-JxBMNoGw.js";import"./RechartsWrapper-k9Ug3D7N.js";import"./axisSelectors-CvTRqI8b.js";import"./viewport-C883Fu3Q.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BDSK_wQe.js";import"./renderedTicksSlice-BD5zssVB.js";import"./index-CWK_WZLH.js";import"./fillDefinitions-DPc3l0F2.js";import"./CartesianChart-Dsxb_vDz.js";import"./chartDataContext-CO4wxn87.js";import"./CategoricalChart-CNIdgEch.js";import"./Page-Cj8EiXz7.js";import"./Line-DLll9n0X.js";import"./once-Cymp7K-m.js";import"./Layer-Dw04Jrgs.js";import"./Curve-BIIQxB4Y.js";import"./types-9uaMAelZ.js";import"./step-DzjUA3xx.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-PlOo1snV.js";import"./useAnimationId-DVwRepP6.js";import"./dataEntryStyles-Bv2j5Q8v.js";import"./Label-Gi8qd8Vk.js";import"./Text-FYLtAcn7.js";import"./ZIndexLayer-DfdbYqAs.js";import"./ActivePoints-DXb2Z3pw.js";import"./Dot-ChwgvZNQ.js";import"./Symbols-B0oPPxr9.js";import"./symbol-CLJ2Wd0A.js";import"./activeStyles-CoWeZqrH.js";import"./ErrorBarContext-Bj9eFZXy.js";import"./SetGraphicalItem-B1zXnIAx.js";import"./useIsDotOffScreen-DfkYo9Kz.js";import"./ActiveShapeUtils-B38x4-An.js";import"./useEffectiveDataKey-CbwlG9FR.js";import"./XAxis-BM9mfYuA.js";import"./CartesianAxis-CrMEmYHy.js";import"./tags-1ets24TJ.js";import"./getTicks-CTflX2oY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-Bj91qzSQ.js";import"./Legend-CJaJ1J51.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
