import{u as n,j as e}from"./index-cZbun4mF.js";import{M as o,C as h}from"./blocks-CJCc-G4n.js";import{C as d,W as s}from"./dimensions.stories-DSwesUNS.js";import"./iframe-DPZ7261C.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CT0T4gGu.js";import"./index-BCqedBB7.js";import"./index-BisMcsd8.js";import"./ChartSizeDimensions-BFZJE7T9.js";import"./zIndexSlice-ClFFxSep.js";import"./resolveDefaultProps-BOEiL9p7.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm--FsaCbQU.js";import"./ComposedChart-DuBLGpjy.js";import"./RechartsWrapper-IMUyoUwK.js";import"./axisSelectors-BQFU3JT-.js";import"./polarAxisSelectors-Cqh-s8Iu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-WUUfLezB.js";import"./index-GE5QqDRN.js";import"./renderedTicksSlice-D5JQ6VCZ.js";import"./index-CmBUTU9N.js";import"./fillDefinitions-Dd2L0aeX.js";import"./CartesianChart-Bi0rwh2F.js";import"./chartDataContext-DDwGmNwY.js";import"./CategoricalChart-B9BbZpj4.js";import"./Page-Cj8EiXz7.js";import"./Line-CimQw_Oe.js";import"./getRadiusAndStrokeWidthFromDot-w9Tv3oRj.js";import"./Layer-CXWtDzVy.js";import"./Curve-B1-h177o.js";import"./types-D3v6C0vl.js";import"./step-jECMUAh0.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Cgw3cHkN.js";import"./Label-BatKWQrk.js";import"./Text-Btx8V-bM.js";import"./ZIndexLayer-zor8vGua.js";import"./ActivePoints-COg1rymg.js";import"./Dot-DrclzESb.js";import"./activeStyles-Cn-22yhV.js";import"./useAnimationId-CQOQthIh.js";import"./Symbols-MDDijgHC.js";import"./symbol-D2mk9cTO.js";import"./ErrorBarContext-BtmpYc33.js";import"./SetGraphicalItem-DQWw8R5Y.js";import"./ActiveShapeUtils-BfwQrST3.js";import"./useEffectiveDataKey-BDd8J9w0.js";import"./XAxis-5hOOxY2A.js";import"./CartesianAxis-r5rq4IJl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-CKS82LtM.js";import"./Legend-P6-dduCl.js";import"./getUniqPayload-m4tQddR4.js";import"./uniqBy-CcTGGd3v.js";import"./iteratee-BVkydvKX.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
