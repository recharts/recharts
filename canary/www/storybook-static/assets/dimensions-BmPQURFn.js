import{u as n,j as e}from"./index-Bxj6p7F8.js";import{M as o,C as h}from"./blocks-DXR7xRt_.js";import{C as d,W as s}from"./dimensions.stories-BPa7ojCR.js";import"./iframe-BVdCKZku.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DYdmZDxk.js";import"./index-yKtNWIn0.js";import"./index-DKIp_5IQ.js";import"./ChartSizeDimensions-0vI2UaCp.js";import"./zIndexSlice-CO_nUGIK.js";import"./resolveDefaultProps-DfkkG09j.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Bb6Ef8LR.js";import"./ComposedChart-Br3ZJgm_.js";import"./RechartsWrapper-BUovC0-P.js";import"./axisSelectors-Z4cUWYO0.js";import"./polarAxisSelectors-BUFR-vLK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DqgpFQsL.js";import"./index-Crdy0MWb.js";import"./renderedTicksSlice-DiBQlYUc.js";import"./index-D_uLUPvZ.js";import"./fillDefinitions-Dx6wMrnC.js";import"./CartesianChart-DmCkMRy0.js";import"./chartDataContext-Bd8LXhAI.js";import"./CategoricalChart-BESKUr_9.js";import"./Page-Cj8EiXz7.js";import"./Line-Bhuf6k5K.js";import"./getRadiusAndStrokeWidthFromDot-B8gow6a8.js";import"./Layer-DHDG8iMv.js";import"./Curve-CooBaIS8.js";import"./types-DuXLGCKG.js";import"./step-jyEXphYK.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DF9RBbWp.js";import"./dataEntryStyles-CSLewjLV.js";import"./Label-8YutG7Ne.js";import"./Text-BiT9ta0t.js";import"./ZIndexLayer-BZxW5GlQ.js";import"./ActivePoints-D4HYifTh.js";import"./Dot-CPVm8YRx.js";import"./activeStyles-BRIpv1V1.js";import"./useAnimationId-BpQP448V.js";import"./Symbols-B4DK3xWc.js";import"./symbol-DYkFeodC.js";import"./ErrorBarContext-C-stj6gC.js";import"./SetGraphicalItem-BnfWv_oH.js";import"./ActiveShapeUtils-BQSjjBpt.js";import"./useEffectiveDataKey-CEZsmprs.js";import"./XAxis-BQYu94fT.js";import"./CartesianAxis-OccumB9-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./YAxis-C7kcKkvu.js";import"./Legend-CEVGHS9P.js";import"./getUniqPayload-B8eSWIhI.js";import"./uniqBy-WvJ8tWQK.js";import"./iteratee-Dz2VyGVo.js";import"./isArguments-D_mRQkS-.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
