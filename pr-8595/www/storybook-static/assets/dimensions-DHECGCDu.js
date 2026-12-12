import{u as n,j as e}from"./index-3frGrQFv.js";import{M as o,C as h}from"./blocks-B3mjTo-C.js";import{C as d,W as s}from"./dimensions.stories-7ljBkEeC.js";import"./iframe-270o8fRF.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Cg4DUcLA.js";import"./index-DMBuWWFU.js";import"./index-BIWZ481s.js";import"./ChartSizeDimensions-DHKUPrSv.js";import"./zIndexSlice-8CmFnx-v.js";import"./resolveDefaultProps-CjLv_mo_.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C_Za_naH.js";import"./ComposedChart-Kx7WYrZw.js";import"./RechartsWrapper-BDP0j2r9.js";import"./axisSelectors-BHb8LXr8.js";import"./polarAxisSelectors-BOeLI5I6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DZg1f8yJ.js";import"./renderedTicksSlice-C_BJymPs.js";import"./index-EjjQEn7K.js";import"./fillDefinitions-eQ9outAy.js";import"./CartesianChart-COOEt3_X.js";import"./chartDataContext-CENL9rBJ.js";import"./CategoricalChart-BN00J4LX.js";import"./Page-Cj8EiXz7.js";import"./Line-CI13aGSE.js";import"./getRadiusAndStrokeWidthFromDot-DZ_eFgeD.js";import"./Layer-WXMbdtW-.js";import"./Curve-D1aCEeY5.js";import"./types-DLlGyLV-.js";import"./step-ZL33dU4W.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D-_tUqe3.js";import"./dataEntryStyles-dMse4r3n.js";import"./Label-DOzauIyW.js";import"./Text-DPdZ8_YB.js";import"./ZIndexLayer-BgdQOZcl.js";import"./ActivePoints-B7RhNNEd.js";import"./Dot-DpvaiEt1.js";import"./activeStyles-DczMtoVN.js";import"./Symbols-BZQVX96D.js";import"./symbol-BKW1wqsQ.js";import"./ErrorBarContext-B37ddQSZ.js";import"./SetGraphicalItem-Cjw1vAFu.js";import"./ActiveShapeUtils-iMnBXZ_G.js";import"./useEffectiveDataKey-Buclxaca.js";import"./XAxis-DJFDqFXl.js";import"./CartesianAxis-D43J3HTu.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-C_g3Bt-s.js";import"./Legend-CSNbKgRV.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
