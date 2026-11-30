import{u as n,j as e}from"./index-C_XE-AEn.js";import{M as o,C as h}from"./blocks-CxdoOZ64.js";import{C as d,W as s}from"./dimensions.stories-C4S2Gy3W.js";import"./iframe-B4yh2FVs.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Cju0Bgk5.js";import"./index-CTDQp-o3.js";import"./index-zz9ICnW3.js";import"./ChartSizeDimensions-BgBB-CaB.js";import"./zIndexSlice-DPAduVPK.js";import"./resolveDefaultProps-DUFt5jwo.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-C8j-R-QU.js";import"./ComposedChart-DJe9V403.js";import"./RechartsWrapper-DAZ0AKJC.js";import"./axisSelectors-D1v0TlAL.js";import"./polarAxisSelectors-Vc_o3rPc.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CbNldee1.js";import"./index-D0qX2dpI.js";import"./renderedTicksSlice-ByQNEs7U.js";import"./index-WAeiQzN4.js";import"./fillDefinitions-DKzCkUjs.js";import"./CartesianChart-DJw9V3Z_.js";import"./chartDataContext-CnnCxC6r.js";import"./CategoricalChart-CK-fUtCL.js";import"./Page-Cj8EiXz7.js";import"./Line-r_Ls25Tr.js";import"./getRadiusAndStrokeWidthFromDot-2bpdQjDD.js";import"./Layer-B4HJyDhX.js";import"./Curve-DS008VMl.js";import"./types-DN-y5iUS.js";import"./step-BPg95oj7.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Ct8xIiWc.js";import"./Label-BXmCYCHN.js";import"./Text-BIIgAYof.js";import"./ZIndexLayer-CSyJzwDR.js";import"./ActivePoints-CFh2V9aS.js";import"./Dot-C4vc7wkh.js";import"./activeStyles-DU539XNG.js";import"./useAnimationId-DERU0F1l.js";import"./Symbols-CZjAFS7h.js";import"./symbol-CEcHBDzR.js";import"./ErrorBarContext-PoHEGpB4.js";import"./SetGraphicalItem-DxF7v8_o.js";import"./ActiveShapeUtils-Baoqfb9F.js";import"./useEffectiveDataKey-CjPbl6iy.js";import"./XAxis-DHrzZyZA.js";import"./CartesianAxis-CEqW0X3z.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./YAxis-Cp2tf7lh.js";import"./Legend-C_X7ykxm.js";import"./getUniqPayload-Dpyhhe72.js";import"./uniqBy-63pQvn3y.js";import"./iteratee-ByEXbTZm.js";import"./isArguments-yB-y1yaH.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
