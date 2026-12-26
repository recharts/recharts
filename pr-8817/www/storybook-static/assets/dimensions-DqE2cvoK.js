import{u as n,j as e}from"./index-CCwEXl_j.js";import{M as o,C as h}from"./blocks-Di-HdxMl.js";import{C as d,W as s}from"./dimensions.stories-pPIFLrWC.js";import"./iframe-D_xwhJzd.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DF7njhfL.js";import"./index-ChbpWzcJ.js";import"./index-4guEvfL3.js";import"./ChartSizeDimensions-BWFCXxYW.js";import"./zIndexSlice-Ml2sXxYI.js";import"./resolveDefaultProps-Cy1AR6N7.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-zjbI3I_d.js";import"./ComposedChart-OBEogDZe.js";import"./RechartsWrapper-Xb-iTo0V.js";import"./axisSelectors-DBQKGx0e.js";import"./polarAxisSelectors-DLEEf3Ov.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CJO0VnDb.js";import"./renderedTicksSlice-A4YODRGJ.js";import"./index-D83UqydG.js";import"./fillDefinitions-CfL5MHbr.js";import"./CartesianChart-CLqxz7cY.js";import"./chartDataContext-2rYW_uzN.js";import"./CategoricalChart-CBiA3Cr0.js";import"./Page-Cj8EiXz7.js";import"./Line-CdifuSf3.js";import"./once-Cymp7K-m.js";import"./Layer-CqN2o7Ll.js";import"./Curve-uWLH52dE.js";import"./types-BLT8LD7A.js";import"./step-B56NuEQy.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CtgwYyWb.js";import"./useAnimationId-CgLdiVlg.js";import"./dataEntryStyles-WEzBXRAe.js";import"./Label-BrUGeWUJ.js";import"./Text-DhsVUAgr.js";import"./ZIndexLayer-Dtr-4hTx.js";import"./ActivePoints-CUvGEfw5.js";import"./Dot-D2hES-7K.js";import"./Symbols-B_8xAZov.js";import"./symbol-CCgNOUat.js";import"./activeStyles-CvmS7B6P.js";import"./ErrorBarContext-Dg7Uvc1r.js";import"./SetGraphicalItem-C3UNZxN3.js";import"./useIsDotOffScreen-CfOG-BJ4.js";import"./ActiveShapeUtils-CPkJ6ndH.js";import"./useEffectiveDataKey-Ducxumi9.js";import"./XAxis-DJ2j8wc6.js";import"./CartesianAxis-BTIV8mMa.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-BlylEHsc.js";import"./Legend-C-kWNkxg.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
