import{u as n,j as e}from"./index-8bTd6qyO.js";import{M as o,C as h}from"./blocks-CYp4z64r.js";import{C as d,W as s}from"./dimensions.stories-C-bR8rLP.js";import"./iframe-DCqZv1mD.js";import"./preload-helper-Dp1pzeXC.js";import"./index-reVhAdyc.js";import"./index-BOGTtfKZ.js";import"./index-zWwYEWBT.js";import"./ChartSizeDimensions-CXLv1Qwg.js";import"./zIndexSlice-BPWzJXJX.js";import"./resolveDefaultProps-Cw-HJkfr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CmZ0AFo5.js";import"./ComposedChart-CWbEelkK.js";import"./RechartsWrapper-BQNZxPYn.js";import"./axisSelectors-DKexpeJ7.js";import"./polarAxisSelectors-CpEVGqXV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-6R_yrG4V.js";import"./renderedTicksSlice-BANnQDmg.js";import"./index-CtZMxFN8.js";import"./fillDefinitions-BnjcrpeN.js";import"./CartesianChart-BUH98T-d.js";import"./chartDataContext-BeR8GONO.js";import"./CategoricalChart-DWgdSHRZ.js";import"./Page-Cj8EiXz7.js";import"./Line-C4prqDLR.js";import"./getRadiusAndStrokeWidthFromDot-CHg4B1bG.js";import"./Layer-CV1i_0xO.js";import"./Curve-DZOStwG4.js";import"./types-Co7EsoIu.js";import"./step-DYHKVKI8.js";import"./path-BBMZd4YL.js";import"./useAnimationId-5g03nuKF.js";import"./dataEntryStyles-B28XA2Pl.js";import"./Label-CxDFKGX8.js";import"./Text-CWx3oqgm.js";import"./ZIndexLayer-Cd5_NVAu.js";import"./ActivePoints-Coymzo1Z.js";import"./Dot-CTVFj-yc.js";import"./activeStyles-C3Ys_DtN.js";import"./Symbols-qf58aiGA.js";import"./symbol-C7834vGa.js";import"./ErrorBarContext-DFd1DZv5.js";import"./SetGraphicalItem-1aEDOQvH.js";import"./ActiveShapeUtils-BUHVyGDh.js";import"./useEffectiveDataKey-Dfbbjg3P.js";import"./XAxis-D1dDev4d.js";import"./CartesianAxis-DARtbG8i.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-Dz_QcYJL.js";import"./Legend-DynqDC0t.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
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
