import{u as n,j as e}from"./index-DeZwpYkW.js";import{M as o,C as h}from"./blocks-u_SkDV30.js";import{C as d,W as s}from"./dimensions.stories-BB5eKvAI.js";import"./iframe-n0R-qo-k.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DovuSZad.js";import"./index-DBYOdsOo.js";import"./index-nsvysoJC.js";import"./ChartSizeDimensions-BrzZgCm6.js";import"./zIndexSlice-DpQccXB6.js";import"./resolveDefaultProps-bhGDHkDr.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Cyt0sBUq.js";import"./ComposedChart-C-SHYm07.js";import"./RechartsWrapper-BhpwyTwf.js";import"./axisSelectors-Bue7I1_Q.js";import"./polarAxisSelectors-0QLi92rR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DQYEoo1I.js";import"./index-DSWLQMKT.js";import"./renderedTicksSlice-CKYYXoWn.js";import"./index-BMVSfiYa.js";import"./fillDefinitions-BtsnS8ms.js";import"./CartesianChart-BruVIgE7.js";import"./chartDataContext-Br7Eh2Fh.js";import"./CategoricalChart-BqNqwvPR.js";import"./Page-Cj8EiXz7.js";import"./Line-CoaD5qcu.js";import"./getRadiusAndStrokeWidthFromDot-QTL7Cm8O.js";import"./Layer-BVRvFnRe.js";import"./Curve-D5BiVvLl.js";import"./types-C0Qdcf98.js";import"./step-C2f_oTK1.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Bgi3VO3M.js";import"./dataEntryStyles-B2F577YS.js";import"./Label-BEkyf6a2.js";import"./Text-BYUE-jL5.js";import"./ZIndexLayer-B2KKnoXD.js";import"./ActivePoints-Dl6lfxRR.js";import"./Dot-m4jtuD0J.js";import"./activeStyles-DRXeQ7Ns.js";import"./useAnimationId-B4Tn4_vD.js";import"./Symbols-ZVrgrskp.js";import"./symbol-fCs5Sno8.js";import"./ErrorBarContext-D3nQt_w3.js";import"./SetGraphicalItem-CcSWAGPM.js";import"./ActiveShapeUtils-EWh2NXLU.js";import"./useEffectiveDataKey-OLYrfqyN.js";import"./XAxis-Dk9-8pzu.js";import"./CartesianAxis-CCgIoqS3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-SMYAPNBo.js";import"./Legend-moKOCAAY.js";import"./getUniqPayload-C4qpFTPH.js";import"./uniqBy-C9hM4Chc.js";import"./iteratee-D13Y98hF.js";import"./isArguments-vyF_Ms_Q.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
